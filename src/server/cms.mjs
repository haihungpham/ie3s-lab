/* The door of the admin page: sign-in, sessions and requests. Settings at the web host: CMS_ID, CMS_PASSWORD, GITHUB_TOKEN, and DATABASE_URL (from Neon) or CMS_SECRET. */
import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { act, usersOf, view, Stop } from "./core.mjs";
import { github } from "./github.mjs";
import { vault } from "./vault.mjs";
import { accounts, siteKey } from "./accounts.mjs";
import { storyProblem } from "./story.mjs";

const repoOf = env => env.GITHUB_REPO || (env.VERCEL_GIT_REPO_OWNER && env.VERCEL_GIT_REPO_SLUG ? `${env.VERCEL_GIT_REPO_OWNER}/${env.VERCEL_GIT_REPO_SLUG}` : "");
const storeOf = env => { const repo = repoOf(env); if (!env.GITHUB_TOKEN?.trim() || !/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Stop(503, "This website is not set up yet: GITHUB_TOKEN."); return accounts(vault(github({ token: env.GITHUB_TOKEN.trim(), repo, api: env.GITHUB_API }), env.CMS_SECRET.trim()), env.DATABASE_URL); };

const HOURS = 12, SHORTEST = 12, sha = s => createHash("sha256").update(s).digest(), b64 = s => Buffer.from(s).toString("base64url");
const derive = (password, salt) => new Promise((ok, no) => scrypt(password, salt, 32, { N: 32768, r: 8, p: 1, maxmem: 64e6 }, (e, k) => e ? no(e) : ok(k)));
const hash = async p => { const salt = randomBytes(16); return `${b64(salt)}.${b64(await derive(p, salt))}`; };
const check = async (p, secret) => { const [salt, key] = String(secret).split(".").map(x => Buffer.from(x ?? "", "base64url")); return key?.length === 32 && timingSafeEqual(await derive(p, salt), key); };
const LETTERS = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789", password = () => { let s = ""; while (s.length < 16) { const x = randomBytes(1)[0]; if (x < 220) s += LETTERS[x % 55]; } return s.replace(/(.{4})(?=.)/g, "$1-"); };
const plain = s => s.normalize("NFC").trim();   // a space or line break pasted along with the main password does not count, and accented letters are the same however they were typed
const DUMMY = `${b64(randomBytes(16))}.${b64(randomBytes(32))}`;
const kitFor = env => ({ hash, check, password, storyProblem, code: () => randomBytes(4).toString("hex"), mainId: env.CMS_ID.trim().toLowerCase() });

const tries = new Map();   // failed sign-ins by address, in this server's memory
const blocked = ip => { const t = tries.get(ip); if (t && Date.now() > t.until) { tries.delete(ip); return false; } return (t?.n ?? 0) >= 6; };
const failed = ip => { if (tries.size > 5000) tries.clear(); tries.set(ip, { n: (tries.get(ip)?.n ?? 0) + 1, until: Date.now() + 15 * 60e3 }); };

const reply = (status, body, headers = {}) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", ...headers } });
let known = { at: 0, users: Promise.resolve([]) };   // the list of users, kept for half a minute for requests that only fetch a picture

export async function handle(request, env, store) {
  try {
    const url = new URL(request.url), local = url.protocol === "http:" && /^(localhost|127\.0\.0\.1)$/.test(url.hostname);
    const repo = repoOf(env);
    const missing = ["CMS_ID", "CMS_PASSWORD", ...(store ? [] : [...(env.DATABASE_URL?.trim() ? [] : ["CMS_SECRET"]), "GITHUB_TOKEN"])].filter(k => !env[k]?.trim()); if (!store && !/^[\w.-]+\/[\w.-]+$/.test(repo)) missing.push("GITHUB_REPO");
    if (missing.length) return reply(503, { setup: missing, error: "This admin page is not set up yet." });
    env = { ...env, CMS_PASSWORD: plain(env.CMS_PASSWORD) };
    if (env.CMS_PASSWORD.length < SHORTEST) return reply(503, { setup: ["CMS_PASSWORD"], error: `CMS_PASSWORD needs at least ${SHORTEST} characters.` });
    if (!store) env = { ...env, CMS_SECRET: await siteKey(env) };
    if (!store && env.CMS_SECRET.length < 32) return reply(503, { setup: ["CMS_SECRET"], error: "CMS_SECRET needs at least 32 characters." });
    store ??= storeOf(env);
    const kit = kitFor(env), key = sha(`${env.CMS_PASSWORD}\0${env.CMS_SECRET ?? ""}\0${env.GITHUB_TOKEN ?? ""}`), sign = s => createHmac("sha256", key).update(s).digest("base64url");
    const main = { id: kit.mainId, name: env.CMS_NAME?.trim() || env.CMS_ID.trim(), role: "admin", main: true, secret: "main" }, everyone = users => [main, ...users], mark = u => b64(sha(u.secret)).slice(0, 16);
    const NAME = local ? "ie3s_cms" : "__Host-ie3s_cms", cookie = (v, age) => `${NAME}=${v}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${local ? "" : "; Secure"}`;
    const session = () => { const raw = (request.headers.get("cookie") ?? "").split(/;\s*/).find(x => x.startsWith(NAME + "="))?.slice(NAME.length + 1) ?? "", [body, sig] = raw.split("."); if (!body || !sig) return null; const a = Buffer.from(sig), b = Buffer.from(sign(body)); if (a.length !== b.length || !timingSafeEqual(a, b)) return null; const s = JSON.parse(Buffer.from(body, "base64url")); return s.e > Date.now() ? s : null; };
    const who = (s, users) => { const u = s && everyone(users).find(x => x.id === s.u); return u && mark(u) === s.m ? u : null; }, out = () => reply(401, { error: "Please sign in." }, { "Set-Cookie": cookie("", 0) });
    const s = session();

    if (request.method === "GET") {
      if (!s) return reply(200, { user: null });
      const file = url.searchParams.get("file");
      if (file !== null) {
        if (!/^\/images\/[A-Za-z0-9][A-Za-z0-9._/-]*\.(webp|png|jpg)$/.test(file) || file.includes("..")) return reply(400, { error: "Unknown file" });
        if (Date.now() - known.at > 30e3) { const users = store.load().then(usersOf); known = { at: Date.now(), users }; users.catch(() => { known.at = 0; }); }   // pictures that are asked for together share one answer
        if (!who(s, await known.users)) return out();
        const bytes = await store.file(`cms/files${file}`); if (!bytes) return reply(404, { error: "No such file" });
        return new Response(bytes, { headers: { "Content-Type": { webp: "image/webp", png: "image/png", jpg: "image/jpeg" }[file.split(".").pop()], "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'", "Cache-Control": /-u[0-9a-f]{8}\.\w+$/.test(file) ? "private, max-age=86400, immutable" : "private, max-age=3600" } });
      }
      const db = await store.load(), u = who(s, usersOf(db)); return u ? reply(200, view(db, u, main)) : reply(200, { user: null }, { "Set-Cookie": cookie("", 0) });
    }
    if (request.method !== "POST") return reply(405, { error: "Not allowed" });
    /* Only this website's own pages may send changes */
    let from = ""; try { from = new URL(request.headers.get("origin") ?? "").host; } catch {} if (from !== (request.headers.get("host") ?? url.host) || !(request.headers.get("content-type") ?? "").startsWith("application/json")) return reply(403, { error: "This request did not come from the admin page." });
    const raw = await request.text(); if (raw.length > 4.4e6) return reply(413, { error: "This is too large." });
    let b; try { b = JSON.parse(raw); } catch { return reply(400, { error: "This request is not complete." }); } if (!b || typeof b !== "object") return reply(400, { error: "This request is not complete." });
    if (b.action === "logout") return reply(200, { user: null }, { "Set-Cookie": cookie("", 0) });
    if (b.action === "login") {
      const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local"; if (blocked(ip)) return reply(429, { error: "Too many attempts. Please wait 15 minutes." });
      const id = String(b.id ?? "").trim().toLowerCase(), pass = String(b.password ?? "").slice(0, 200), db = await store.load(); let u;
      if (id === main.id) { await check(pass, DUMMY); u = timingSafeEqual(sha(plain(pass)), sha(env.CMS_PASSWORD)) ? main : null; } else { const x = usersOf(db).find(x => x.id === id); u = await check(pass, x?.secret ?? DUMMY) && x ? x : null; }
      if (!u) { failed(ip); return reply(401, { error: "The ID or the password is not right." }); } tries.delete(ip);
      const body = b64(JSON.stringify({ u: u.id, m: mark(u), e: Date.now() + HOURS * 3600e3 })); return reply(200, view(db, u, main), { "Set-Cookie": cookie(`${body}.${sign(body)}`, HOURS * 3600) });
    }
    if (!s) return out(); const db = await store.load(), u = who(s, usersOf(db)); if (!u) return out();
    const done = await act(store, db, u, b, kit); if (/^user-|^password$/.test(b.action)) known.at = 0;
    return done.signOut ? reply(200, { user: null, done }, { "Set-Cookie": cookie("", 0) }) : reply(200, { ...view(db, u, main), done });
  } catch (e) {
    if (e instanceof Stop) return reply(e.status, { error: e.message, ...e.extra }); console.error(e); return reply(500, { error: "Something went wrong on the server. Please try again." });
  }
}
