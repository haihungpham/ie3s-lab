/* Keeps the files in the GitHub repository of the website: live files on its main branch, drafts and users on the branch "cms-drafts". */
import { Stop } from "./core.mjs";
export const DRAFTS = "cms-drafts";
const LEVEL = "entries{name object{__typename ... on Blob{text} ... on Tree{entries{name object{__typename ... on Blob{text}}}}}}";
export const Q = {
  load: `query($owner:String!,$name:String!,$d:String!,$cms:String!){repository(owner:$owner,name:$name){id defaultBranchRef{name target{oid}} drafts:ref(qualifiedName:$d){target{oid}} live:object(expression:"HEAD:src/content"){... on Tree{${LEVEL}}} cms:object(expression:$cms){... on Tree{${LEVEL}}}}}`,
  heads: `query($owner:String!,$name:String!,$d:String!){repository(owner:$owner,name:$name){defaultBranchRef{name target{oid}} drafts:ref(qualifiedName:$d){target{oid}}}}`,
  branch: `mutation($id:ID!,$ref:String!,$oid:GitObjectID!){createRef(input:{repositoryId:$id,name:$ref,oid:$oid}){ref{target{oid}}}}`,
  commit: `mutation($input:CreateCommitOnBranchInput!){createCommitOnBranch(input:$input){commit{oid}}}`,
};
/* What this server read last, with the commit it belongs to. A request asks GitHub only for the newest commit of both branches,
   and reads all files again only if one of them moved. So nobody is ever shown, or signed in with, an older state. */
let kept = null;
const copy = k => ({ live: { ...k.live.files }, drafts: { ...k.drafts.files } });
const READ = { live: /^src\/content\/([^/]+\/)?[^/]+$/, drafts: /^cms\/([^/]+\/)?[^/]+$/ };   // the files that load() reads
const base64 = v => Buffer.from(v).toString("base64");

export function github({ token, repo, api = "https://api.github.com" }) {
  const [owner, name] = repo.split("/"), head = { Authorization: `Bearer ${token}`, "User-Agent": "website-admin", "X-GitHub-Api-Version": "2022-11-28" };
  const call = async (url, init) => {
    let r; try { r = await fetch(api + url, { ...init, headers: { ...head, ...init?.headers }, signal: AbortSignal.timeout(20000) }); } catch { throw new Stop(502, "GitHub does not answer. Please try again in a minute."); }
    if (r.status === 401) throw new Stop(502, "GitHub does not accept the key in GITHUB_TOKEN. It may have expired."); if (r.status === 403 || r.status === 429) throw new Stop(502, "GitHub refused this. The key in GITHUB_TOKEN needs Contents: Read and write for this repository."); return r;
  };
  const ask = async (query, variables) => {
    const r = await call("/graphql", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query, variables }) }), j = await r.json().catch(() => ({}));
    if (j.errors?.length) { const e = j.errors[0]; if (e.type === "NOT_FOUND") throw new Stop(502, `The key in GITHUB_TOKEN cannot open the repository ${repo}.`); if (e.type === "FORBIDDEN") throw new Stop(502, "The key in GITHUB_TOKEN needs Contents: Read and write for this repository."); const x = new Stop(502, "GitHub reported a problem: " + String(e.message).slice(0, 200)); x.stale = e.type === "STALE_DATA" || /expected branch to point to/i.test(e.message); throw x; }
    if (!r.ok || !j.data) throw new Stop(502, "GitHub reported a problem. Please try again."); return j.data;
  };
  const v = { owner, name, d: "refs/heads/" + DRAFTS, cms: DRAFTS + ":cms" };
  const flat = (tree, root) => { const out = {}; for (const e of tree?.entries ?? []) { if (typeof e.object?.text === "string") out[`${root}/${e.name}`] = e.object.text; for (const f of e.object?.entries ?? []) if (typeof f.object?.text === "string") out[`${root}/${e.name}/${f.name}`] = f.object.text; } return out; };
  const place = `${api} ${repo} ${token}`;
  const note = r => { heads.live = { name: r.defaultBranchRef.name, oid: r.defaultBranchRef.target.oid }; heads.drafts = r.drafts && { name: DRAFTS, oid: r.drafts.target.oid }; };
  const heads = {};   // the newest commit of each branch, as this request knows it. If someone else saved in between, GitHub refuses and the next turn asks again.
  return {
    async load() {
      const k = kept;
      if (k?.place === place) { const { repository: r } = await ask(Q.heads, v); if (r?.defaultBranchRef && r.drafts) { note(r); if (heads.live.oid === k.live.oid && heads.drafts.oid === k.drafts.oid) return copy(k); } }
      const { repository: r } = await ask(Q.load, v); if (!r?.defaultBranchRef) throw new Stop(502, `The repository ${repo} is empty.`); if (!r.live) throw new Stop(502, `The folder "src/content" is missing in the repository ${repo}.`);
      const b = r.drafts ?? (await ask(Q.branch, { id: r.id, ref: v.d, oid: r.defaultBranchRef.target.oid })).createRef.ref;
      heads.live = { name: r.defaultBranchRef.name, oid: r.defaultBranchRef.target.oid }; heads.drafts = { name: DRAFTS, oid: b.target.oid };
      return copy(kept = { place, live: { oid: heads.live.oid, files: flat(r.live, "src/content") }, drafts: { oid: heads.drafts.oid, files: flat(r.cms, "cms") } });
    },
    async commit(where, { add = {}, del = [] }, message, again = 3) {   // again: how often to try on top of somebody else's change
      for (let turn = 0; ; turn++) {
        if (turn || !heads[where]) note((await ask(Q.heads, v)).repository);
        const branch = heads[where], before = branch.oid;
        try { const done = await ask(Q.commit, { input: { branch: { repositoryNameWithOwner: repo, branchName: branch.name }, expectedHeadOid: branch.oid, message: { headline: message.replace(/\s+/g, " ").slice(0, 200) }, fileChanges: { additions: Object.entries(add).map(([path, x]) => ({ path, contents: base64(x) })), deletions: del.map(path => ({ path })) } } }); branch.oid = done.createCommitOnBranch.commit.oid;
          const k = kept; if (k?.place === place && k[where].oid === before) {   // our own change on top of what is kept: take it over instead of reading everything again
            const files = { ...k[where].files }; for (const p of del) delete files[p]; for (const [p, x] of Object.entries(add)) if (typeof x === "string" && READ[where].test(p)) files[p] = x;
            kept = { ...k, [where]: { oid: branch.oid, files: Object.fromEntries(Object.entries(files).sort((a, b) => a[0] < b[0] ? -1 : 1)) } };
          }
          return done; }
        catch (e) { if (!e.stale || turn >= again) throw e; }
      }
    },
    async file(path) { const r = await call(`/repos/${owner}/${name}/contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${DRAFTS}`, { headers: { Accept: "application/vnd.github.raw+json" } }); if (r.status === 404) return null; if (!r.ok) throw new Stop(502, "GitHub reported a problem. Please try again."); return new Uint8Array(await r.arrayBuffer()); },
  };
}
