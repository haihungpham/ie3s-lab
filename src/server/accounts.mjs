/* Keeps the accounts of the admin page in the Neon database, one row each. Vercel adds DATABASE_URL when Neon is connected to the project.
   Without DATABASE_URL the accounts stay where they were: in the encrypted file cms/users.json on the branch "cms-drafts".
   The rest of the server still reads and writes cms/users.json. This store turns that one file into rows and back. */
import { randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { Stop } from "./core.mjs";

const FILE = "cms/users.json";
let ready = null;   // the table is made once in the life of a server
const listOf = text => { try { return JSON.parse(text) ?? []; } catch { return []; } };
const same = (a, b) => a.name === b.name && a.role === b.role && a.secret === b.secret;

export function accounts(store, url) {
  if (!url?.trim()) return store;
  const sql = neon(url.trim());
  const ask = async work => { try { return await work(); } catch (e) { console.error("Accounts database:", e?.message); throw new Stop(502, "The accounts database does not answer. Please try again in a minute."); } };
  const table = () => ready ??= sql`create table if not exists cms_users (id text primary key, name text not null, role text not null, since timestamptz not null default now(), secret text not null)`.catch(e => { ready = null; throw e; });
  const read = async () => { await table(); return (await sql`select id, name, role, since, secret from cms_users order by since, id`).map(u => ({ ...u, since: new Date(u.since).toISOString() })); };
  const insert = u => sql`insert into cms_users (id, name, role, since, secret) values (${u.id}, ${u.name}, ${u.role}, ${u.since ?? new Date().toISOString()}, ${u.secret}) on conflict (id) do nothing returning id`;
  let before = [];   // the rows as this request read them, so that only its own changes are written

  return {
    async load() {
      const [db, rows] = await Promise.all([store.load(), ask(read)]); before = rows;
      const old = listOf(db.drafts[FILE]);
      if (db.drafts[FILE] !== undefined) {   // the first time: take the accounts over from the file, then remove it
        if (old.length) { await ask(() => sql.transaction(old.map(insert))); before = await ask(read); }
        await store.commit("drafts", { del: [FILE] }, "Accounts moved to the database");
      }
      db.drafts[FILE] = JSON.stringify(before); return db;
    },
    async commit(where, change, message) {
      if (where !== "drafts" || change.add?.[FILE] === undefined) return store.commit(where, change, message);
      const { [FILE]: text, ...add } = change.add, next = listOf(text), was = new Map(before.map(u => [u.id, u])), stay = new Set(next.map(u => u.id));
      for (const u of next) {
        const old = was.get(u.id);
        if (!old) { if (!(await ask(() => insert(u))).length) throw new Stop(409, "This ID is already in use."); }
        else if (!same(old, u)) {   // only what this request changed, so that two changes at the same time do not undo each other
          const done = await ask(() => sql`update cms_users set
            name = case when ${u.name !== old.name} then ${u.name} else name end,
            role = case when ${u.role !== old.role} then ${u.role} else role end,
            secret = case when ${u.secret !== old.secret} then ${u.secret} else secret end
            where id = ${u.id} returning id`);
          if (!done.length) throw new Stop(404, "There is no such account any more. Please reload the page.");
        }
      }
      for (const u of before) if (!stay.has(u.id)) await ask(() => sql`delete from cms_users where id = ${u.id}`);
      before = next;
      if (Object.keys(add).length || change.del?.length) return store.commit(where, { ...change, add }, message);
    },
    file: path => store.file(path),
  };
}

/* The website's own key, for drafts and sign-in. It is made once, on the server, and kept in the database, so nobody has to choose or paste one.
   A long enough CMS_SECRET is used as long as the database holds no key. Once it holds one, that key stays in use: drafts are locked with it. */
const LONG = 32;
let own = null;
export async function siteKey(env) {
  const url = env.DATABASE_URL?.trim(), given = env.CMS_SECRET?.trim() ?? ""; if (!url) return given;
  if (own?.url === url && own.given === given) return own.key;
  try {
    const sql = neon(url), read = async () => (await sql`select value from cms_keys where name = 'content'`)[0]?.value;
    await sql`create table if not exists cms_keys (name text primary key, value text not null, since timestamptz not null default now())`;
    let key = await read();
    if (!key && given.length >= LONG) key = given;
    if (!key) { await sql`insert into cms_keys (name, value) values ('content', ${randomBytes(48).toString("base64url")}) on conflict (name) do nothing`; key = await read(); }   // two servers at once: the first one wins, both read it back
    if (!key || key.length < LONG) throw new Error("no usable key in cms_keys");
    own = { url, given, key }; return key;
  } catch (e) { console.error("Key database:", e?.message); throw new Stop(502, "The accounts database does not answer. Please try again in a minute."); }
}
