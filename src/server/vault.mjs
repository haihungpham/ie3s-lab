/* The repository of this website is public. So everything on the branch "cms-drafts" (drafts, users, new pictures) is encrypted
   before it leaves the server, and its file names say nothing. The key is the one in the database, or CMS_SECRET at the web host. */
import { createCipheriv, createDecipheriv, createHmac, hkdfSync, randomBytes } from "node:crypto";
import { Stop } from "./core.mjs";

export function vault(store, secret) {
  const derive = use => Buffer.from(hkdfSync("sha256", secret, "ie3s-lab-cms", use, 32)), key = derive("content"), names = derive("names");
  // Pictures lie one folder deeper, so that reading all texts does not read them too
  const nameOf = path => (path.startsWith("cms/files/") ? "cms/f/x/" : "cms/t/") + createHmac("sha256", names).update(path).digest("hex").slice(0, 40);
  const lock = (path, bytes) => {
    const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", key, iv); c.setAAD(Buffer.from(nameOf(path)));
    const body = Buffer.concat([c.update(`${path}\n`, "utf8"), c.update(bytes), c.final()]); return Buffer.concat([iv, c.getAuthTag(), body]);
  };
  const unlock = (name, bytes) => {
    try {
      const b = Buffer.from(bytes), d = createDecipheriv("aes-256-gcm", key, b.subarray(0, 12)); d.setAAD(Buffer.from(name)); d.setAuthTag(b.subarray(12, 28));
      const all = Buffer.concat([d.update(b.subarray(28)), d.final()]), at = all.indexOf(10); return { path: all.subarray(0, at).toString("utf8"), bytes: all.subarray(at + 1) };
    } catch { throw new Stop(503, "The saved drafts cannot be opened: the key is not the one they were saved with. Please bring back the earlier database or CMS_SECRET."); }
  };
  return {
    async load() {
      const db = await store.load(), drafts = {};
      for (const [name, text] of Object.entries(db.drafts)) if (name.startsWith("cms/t/")) { const x = unlock(name, Buffer.from(text, "base64")); drafts[x.path] = x.bytes.toString("utf8"); }
      return { live: db.live, drafts };
    },
    async commit(where, { add = {}, del = [] }, message) {
      if (where !== "drafts") return store.commit(where, { add, del }, message);
      const locked = Object.entries(add).map(([p, v]) => { const x = lock(p, typeof v === "string" ? Buffer.from(v, "utf8") : v); return [nameOf(p), typeof v === "string" ? x.toString("base64") : new Uint8Array(x)]; });
      return store.commit(where, { add: Object.fromEntries(locked), del: del.map(nameOf) }, "Website admin: draft");
    },
    async file(path) { const name = nameOf(path), bytes = await store.file(name); return bytes && new Uint8Array(unlock(name, bytes).bytes); },
  };
}
