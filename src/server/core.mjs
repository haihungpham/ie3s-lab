/* The rules of the admin page: drafts, approval, publishing, checks. It knows nothing about passwords or GitHub.
   A "store" keeps two sets of files: live (the website) and drafts (never on the website). */
import schema from "./schema.mjs";
import { ROLES, RIGHTS, roleOf, can } from "./roles.mjs";

export class Stop extends Error { constructor(status, message, extra) { super(message); this.status = status; this.extra = extra; } }
const ID = /^[a-z0-9][a-z0-9-]{0,89}$/, PICTURE = /^\/images\/[A-Za-z0-9][A-Za-z0-9._/-]*\.(webp|png|jpe?g|svg)$|^https:\/\/images\.unsplash\.com\/[\w?=&%.,~+-]+$/, NEW_PICTURE = /-u[0-9a-f]{8}\.(webp|png|jpg)$/;
const TEXT = 20000, blank = v => v === undefined || v === null || v === "";

const col = name => schema.find(c => c.name === name) ?? (() => { throw new Stop(400, "Unknown section"); })();
const fieldsOf = (c, id) => c.files ? (c.files.find(f => f.id === id) ?? (() => { throw new Stop(404, "Unknown page"); })()).fields : c.fields;
const livePath = (c, id) => `${c.folder}/${id}.json`, draftPath = (c, id) => `cms/drafts/${c.name}--${id}.json`;
const parse = s => { try { return JSON.parse(s); } catch { return null; } };
export const slug = s => String(s ?? "").replace(/[đĐ]/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");

/* ---------- Checks: only known fields, only the right kind of value. strict also asks for the required ones. ---------- */
export function clean(fields, data, strict, errors = [], where = "") {
  const out = {};
  for (const f of fields) {
    const label = where + (f.label ?? f.name); let v = data?.[f.name]; const must = f.required !== false && f.type !== "hidden", bad = m => errors.push(`${label}: ${m}`);
    if (f.type === "boolean") { out[f.name] = v === undefined ? !!f.default : v === true; continue; }
    if (f.type === "list") {
      if (v !== undefined && !Array.isArray(v)) { bad("not a list"); v = []; }
      v = (v ?? []).slice(0, 200); if (!v.length && f.required === false) continue;
      out[f.name] = f.fields ? v.map((x, i) => clean(f.fields, x, strict, errors, `${label} ${i + 1}, `)) : v.map(x => String(x).trim().slice(0, 500)).filter(Boolean); continue;
    }
    if (f.type === "object") { out[f.name] = clean(f.fields, v ?? {}, strict, errors, `${label}, `); continue; }
    if (f.type === "relation" && f.multiple) { out[f.name] = (Array.isArray(v) ? v : []).filter(x => ID.test(x)); continue; }
    if (blank(v)) { if (must && strict) bad("please fill this in"); if (f.type !== "number") out[f.name] = ""; continue; }
    if (f.type === "number") { v = Number(v); if (!Number.isFinite(v) || (f.int && !Number.isInteger(v)) || v < (f.min ?? -1e9) || v > (f.max ?? 1e9)) { bad("not a valid number"); continue; } out[f.name] = v; continue; }
    v = String(v).replace(/\r\n?/g, "\n"); if (v.length > TEXT) { bad("too long"); v = v.slice(0, TEXT); }
    if (f.type !== "markdown") v = v.trim();
    if (f.type === "date" && !(/^\d{4}-\d\d-\d\d$/.test(v) && !isNaN(Date.parse(v)))) { bad("not a valid date"); continue; }
    if (f.type === "select" && !f.options.some(o => (o.value ?? o) === v)) { bad("choose one of the list"); continue; }
    if (f.type === "relation" && !ID.test(v)) { bad("choose one of the list"); continue; }
    if (f.type === "image" && (!PICTURE.test(v) || v.includes(".."))) { bad("not a picture of this website"); continue; }
    if (f.pattern && strict && !new RegExp(f.pattern[0]).test(v)) bad(f.pattern[1]);
    out[f.name] = v;
  }
  return out;
}
const pictures = (v, out = new Set()) => { if (typeof v === "string") { if (PICTURE.test(v) && NEW_PICTURE.test(v)) out.add(v); } else if (v && typeof v === "object") Object.values(v).forEach(x => pictures(x, out)); return out; };
const nameOf = (c, id, d) => c.files ? c.files.find(f => f.id === id).label : d?.title ?? d?.name ?? id;


/* ---------- What the browser gets ---------- */
export function view(db, user, main) {
  const log = parse(db.drafts["cms/log.json"]) ?? {}, items = {};
  for (const c of schema) {
    const ids = new Set(c.files ? c.files.map(f => f.id) : []), pre = `cms/drafts/${c.name}--`;
    if (!c.files) for (const p in db.live) if (p.startsWith(c.folder + "/")) ids.add(p.slice(c.folder.length + 1, -5));
    for (const p in db.drafts) if (p.startsWith(pre)) ids.add(p.slice(pre.length, -5));
    items[c.name] = [...ids].filter(id => ID.test(id)).map(id => ({ id, live: parse(db.live[livePath(c, id)] ?? "null"), draft: (x => x && { ...x, base: undefined })(parse(db.drafts[draftPath(c, id)] ?? "null")), last: log[`${c.name}/${id}`] ?? null })).filter(x => x.live || x.draft);
  }
  return { user: { id: user.id, name: user.name, role: roleOf(user.role).id, label: roleOf(user.role).label, can: roleOf(user.role).can, main: !!user.main }, schema, items, ...(can(user, "users") ? { roles: ROLES, rights: RIGHTS, main: { id: main.id, name: main.name }, users: usersOf(db).map(({ id, name, role, since }) => ({ id, name, role, since })) } : {}) };
}
export const usersOf = db => (parse(db.drafts["cms/users.json"]) ?? []).map(u => ({ ...u, role: roleOf(u.role).id }));

/* ---------- Actions ---------- */
export async function act(store, db, user, b, kit) {
  const may = right => { if (!can(user, right)) throw new Stop(403, `Your role, ${roleOf(user.role).label}, does not include this.`); }, now = new Date().toISOString();
  const json = v => JSON.stringify(v, null, 2) + "\n";
  const save = async (where, change, message) => { await store.commit(where, change, message); for (const p in change.add ?? {}) if (typeof change.add[p] === "string") db[where][p] = change.add[p]; for (const p of change.del ?? []) delete db[where][p]; };

  if (b.action === "user-add" || b.action === "user-role" || b.action === "user-reset" || b.action === "user-remove") {
    may("users"); const users = usersOf(db), id = String(b.id ?? "").trim().toLowerCase(), at = users.findIndex(u => u.id === id);
    if (!/^[a-z0-9][a-z0-9._@-]{1,59}$/.test(id)) throw new Stop(400, "The ID needs 2 to 60 letters or digits, without spaces. An email address also works.");
    if (b.action !== "user-add" && at < 0) throw new Stop(404, "There is no such account any more. Please reload the page.");
    if (id === user.id && b.action !== "user-add") throw new Stop(400, "You cannot change your own account here. Another Admin can do it.");
    if ((b.action === "user-add" || b.action === "user-role") && !ROLES.some(r => r.id === b.role)) throw new Stop(400, "Please choose a role.");
    let password;
    if (b.action === "user-remove") users.splice(at, 1);
    else if (b.action === "user-role") users[at].role = b.role;
    else {
      password = kit.password(); const secret = await kit.hash(password);
      if (b.action === "user-add") {
        if (at >= 0 || id === kit.mainId) throw new Stop(409, "This ID is already in use.");
        const name = String(b.name ?? "").trim().slice(0, 80); if (!name) throw new Stop(400, "Please fill in the name.");
        users.push({ id, name, role: b.role, since: now, secret });
      } else users[at].secret = secret;
    }
    await save("drafts", { add: { "cms/users.json": json(users) } }, `Admin page: ${b.action} ${id}`); return { password };
  }
  if (b.action === "password") {
    if (user.main) throw new Stop(400, "The main password is set at the web host, under CMS_PASSWORD.");
    const users = usersOf(db), me = users.find(u => u.id === user.id); if (!me || !await kit.check(String(b.old ?? ""), me.secret)) throw new Stop(403, "The current password is not right.");
    if (String(b.password ?? "").length < 12) throw new Stop(400, "Please choose at least 12 characters."); if (b.password.length > 200) throw new Stop(400, "This password is too long.");
    me.secret = await kit.hash(b.password); await save("drafts", { add: { "cms/users.json": json(users) } }, `Admin page: new password for ${me.id}`); return { signOut: true };
  }
  const c = col(b.collection);
  if (b.action === "upload") {
    const read = v => { try { return Uint8Array.from(atob(String(v ?? "")), x => x.charCodeAt(0)); } catch { throw new Stop(400, "The picture did not arrive completely."); } }, bytes = read(b.data);
    if (bytes.length > 3e6) throw new Stop(413, "This picture is larger than 3 MB.");
    const kindOf = v => { const is = (o, ...s) => s.every((x, i) => v[o + i] === x); return is(0, 137, 80, 78, 71) ? "png" : is(0, 255, 216, 255) ? "jpg" : is(0, 82, 73, 70, 70) && is(8, 87, 69, 66, 80) ? "webp" : null; }, kind = kindOf(bytes);
    if (!kind) throw new Stop(400, "Please use a JPG, PNG or WebP picture.");
    const folder = (c.files?.find(f => f.id === b.id)?.images ?? c.images).replace(/^public/, ""), path = `${folder}/${slug(String(b.name ?? "").replace(/\.[^.]*$/, "")).slice(0, 40) || "picture"}-u${kit.code()}.${kind}`;
    await store.commit("drafts", { add: { [`cms/files${path}`]: bytes } }, `Admin page: picture ${path}`); return { path };
  }
  let id = b.id; const fresh = blank(id);
  if (fresh) {
    if (b.action !== "save" || c.files) throw new Stop(400, "Nothing to work on"); const d = b.data ?? {};
    const base = slug(d.title || d.name); if (!base) throw new Stop(400, "Please fill in the title or name first.");
    id = base; for (let n = 2; db.live[livePath(c, id)] || db.drafts[draftPath(c, id)]; n++) id = `${base}-${n}`;
  }
  if (!ID.test(id)) throw new Stop(400, "Unknown item");
  const fields = fieldsOf(c, id), lp = livePath(c, id), dp = draftPath(c, id), live = parse(db.live[lp] ?? "null"), draft = parse(db.drafts[dp] ?? "null");
  if (!fresh && !live && !draft) throw new Stop(404, "This item no longer exists.");
  const checked = async (data, strict) => { const errors = [], d = clean(fields, data, strict, errors); if (strict) for (const f of fields) if (f.type === "markdown" && d[f.name]) { const bad = await kit.storyProblem(d[f.name]); if (bad) errors.push(`${f.label}: ${bad}`); } if (errors.length) throw new Stop(422, "Please check: " + errors.slice(0, 5).join("; ") + (errors.length > 5 ? "; ..." : "")); const old = draft?.data ?? live ?? {}; for (const k in old) if (!fields.some(f => f.name === k)) d[k] = old[k]; return d; };
  const need = () => { if (!draft) throw new Stop(409, "There is no draft of this item any more. Please reload the page."); };
  const same = () => { if ((b.seen ?? null) !== (draft?.at ?? null) && !b.force) throw new Stop(409, `${draft ? draft.byName + " saved" : "Someone published or discarded"} this item in the meantime.`, { changed: true }); };

  if (b.action === "save") {
    same(); const d = await checked(b.data, !!b.submit);
    await save("drafts", { add: { [dp]: json({ data: d, state: b.submit ? "review" : "draft", by: user.id, byName: user.name, at: now, base: draft ? draft.base : db.live[lp] ?? null, note: b.submit ? "" : draft?.note ?? "" }) } }, `Draft of ${c.name}: ${nameOf(c, id, d)}`); return { id };
  }
  if (b.action === "return") { may("publish"); need(); same(); await save("drafts", { add: { [dp]: json({ ...draft, state: "draft", note: String(b.note ?? "").trim().slice(0, 1000), noteBy: user.name, at: now }) } }, `Sent back: ${nameOf(c, id, draft.data)}`); return { id }; }
  if (b.action === "discard") { need(); same(); if (draft.by !== user.id) may("publish"); await save("drafts", { del: [dp] }, `Draft discarded: ${nameOf(c, id, draft.data)}`); return { id: live ? id : null }; }
  if (b.action === "publish") {
    may("publish"); need(); same(); const d = await checked(draft.data, true);
    if ((draft.base ?? null) !== (db.live[lp] ?? null) && !b.force) throw new Stop(409, "The published version was changed after this draft was started.", { changed: true });
    const add = { [lp]: json(d) }, del = [dp];
    const there = pictures(Object.values(db.live).map(parse));   // pictures that the website already uses need no second look
    await Promise.all([...pictures(d)].filter(p => !there.has(p)).map(async p => { const bytes = await store.file(`cms/files${p}`); if (bytes) { add["public" + p] = bytes; del.push(`cms/files${p}`); } }));
    await save("live", { add }, `${live ? "Change" : "Add"} ${c.name}: ${nameOf(c, id, d)}`);
    const log = parse(db.drafts["cms/log.json"]) ?? {}; log[`${c.name}/${id}`] = { by: user.name, at: now };
    await save("drafts", { add: { "cms/log.json": json(log) }, del }, `Published: ${nameOf(c, id, d)}`); return { id, published: true };
  }
  if (b.action === "remove") {
    may("remove"); if (c.files) throw new Stop(400, "This page cannot be deleted.");
    if (live) await save("live", { del: [lp] }, `Delete ${c.name}: ${nameOf(c, id, live)}`); if (draft) await save("drafts", { del: [dp] }, `Draft deleted: ${nameOf(c, id, draft.data)}`); return { id: null, published: !!live };
  }
  throw new Stop(400, "Unknown action");
}
