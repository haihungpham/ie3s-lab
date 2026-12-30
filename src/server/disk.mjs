/* For "npm run dev" on your own computer: drafts are kept in .cms/ and publishing writes into src/content and public. Nothing goes online. */
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";

const root = process.cwd(), drafts = path.join(root, ".cms");
const texts = (dir, top) => {
  const out = {}, walk = q => { const f = path.join(dir, q); if (fs.existsSync(f)) for (const e of fs.readdirSync(f, { withFileTypes: true })) if (e.isDirectory()) walk(`${q}/${e.name}`); else if (e.name.endsWith(".json")) out[`${q}/${e.name}`] = fs.readFileSync(path.join(f, e.name), "utf8"); };
  walk(top); return out;
};
export const disk = {
  load: async () => ({ live: texts(root, "src/content"), drafts: texts(drafts, "cms") }),
  commit: async (where, { add = {}, del = [] }) => {
    const dir = where === "live" ? root : drafts;
    for (const [p, v] of Object.entries(add)) { fs.mkdirSync(path.dirname(path.join(dir, p)), { recursive: true }); fs.writeFileSync(path.join(dir, p), v); }
    for (const p of del) fs.rmSync(path.join(dir, p), { force: true });
  },
  file: async p => { const f = path.join(drafts, p); return fs.existsSync(f) ? fs.readFileSync(f) : null; },
};
export function diskEnv() {
  const env = globalThis.ie3sCms ??= { CMS_ID: process.env.CMS_ID || "admin", CMS_PASSWORD: process.env.CMS_PASSWORD || randomBytes(9).toString("base64url") + "xy", CMS_NAME: "Local administrator" };
  if (!env.said) { env.said = "1"; console.log(`\nWebsite admin on this computer: /admin   ID: ${env.CMS_ID}   Password: ${process.env.CMS_PASSWORD ? "(yours)" : env.CMS_PASSWORD}\n`); }
  return env;
}
