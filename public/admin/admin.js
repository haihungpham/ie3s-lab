/* The admin page of the I-E³S Lab website: lists, forms, drafts, approval. Plain JavaScript, no library.
   All text from the content is put in as text, never as markup. */
import { shrink } from "./picture.js";
const server = (async body => {
  let r; try { r = await fetch("/api/cms", body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}); } catch { return { status: 0, error: "No connection. Please check the internet and try again." }; }
  const j = await r.json().catch(() => null); return j ? { status: r.status, ...j } : { status: 404, error: "no-server" };
});
const app = document.getElementById("app"), $ = (s, r = document) => r.querySelector(s);
const ICON = { pencil: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4", up: "M12 15V4M7 9l5-5 5 5M4 16v4h16v-4", undo: "M9 6L4 11l5 5M4 11h10a6 6 0 0 1 0 9h-3", bin: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5", plus: "M12 5v14M5 12h14" };

/* h("div", {class:"x", onclick:f}, "text", node...) makes an element */
function h(tag, at = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(at)) if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k === "style") e.style.cssText = v; else if (k in e && typeof v !== "string") e[k] = v; else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v);
  e.append(...kids.flat(9).filter(x => x !== null && x !== undefined && x !== false)); return e;
}
const icon = n => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "i"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", ICON[n]); s.append(p); return s; };
const logo = () => h("span", { class: "logo" }, h("img", { src: "/ie3s-logo.svg", alt: "", width: "34", height: "34" }), h("b", {}, "I-E³S Lab"));
let S = null, tab = "", E = null, count = 0, find = "", state = "", timer;
const toast = m => { const t = $("#toast"); t.textContent = m; clearTimeout(timer); timer = setTimeout(() => t.textContent = "", 6000); };
const when = s => s ? new Date(s).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
const can = right => S.user.can.includes(right), col = n => S.schema.find(c => c.name === n), fieldsOf = (c, id) => c.files ? c.files.find(f => f.id === id).fields : c.fields;
const img = (p, at) => { const e = h("img", { alt: "", loading: "lazy", ...at, src: p }); e.addEventListener("error", () => { if (e.dataset.again || !/-u[0-9a-f]{8}\.\w+$/.test(p)) { e.style.visibility = "hidden"; return; } e.dataset.again = 1; e.src = "/api/cms?file=" + encodeURIComponent(p); }); return e; };

/* A question in the page. Gives back the button's value, or the text that was typed. */
function ask({ title, text, body, yes = "OK", no = "Cancel", danger, field }) {
  const d = $("#ask"), input = field && h("textarea", { rows: 4, id: "ask-field", "aria-label": field });
  return new Promise(done => {
    const end = v => { d.close(); d.replaceChildren(); done(v); };
    d.replaceChildren(h("h2", {}, title), text ? h("p", {}, text) : null, body, input, h("div", { class: "row" }, no && h("button", { onclick: () => end(null) }, no), h("button", { class: danger ? "no" : "go", onclick: () => end(input ? input.value : true) }, yes)));
    [...d.childNodes].forEach(n => n.nodeType === 3 && n.remove()); d.oncancel = e => { e.preventDefault(); end(null); }; d.showModal();
  });
}
async function send(body, good) {
  document.body.classList.add("busy"); const r = await server(body); document.body.classList.remove("busy");
  if (r.status === 401) { S = null; E = null; gate(r.error); return null; }
  if (r.changed && !body.force) { const go = await ask({ title: "This item changed", text: r.error + " Do you want to go on? The other version is replaced.", yes: "Replace it", no: "Stop here", danger: true }); return go ? send({ ...body, force: true }, good) : null; }
  if (r.error) { await ask({ title: "Not saved", text: r.error, no: "" }); return null; }
  if (r.user) S = r; if (good) toast(good); return r;
}

/* ---------- Sign-in ---------- */
const remember = on => { try { on ? localStorage.setItem("ie3s-edit", "1") : localStorage.removeItem("ie3s-edit"); } catch {} };   // tells the website to offer editing on the page
function gate(message = "") {
  remember(false);
  const id = h("input", { id: "cms-id", name: "username", autocomplete: "username", autocapitalize: "none", spellcheck: "false" }), pw = h("input", { id: "cms-password", name: "password", type: "password", autocomplete: "current-password" }), err = h("p", { class: "err", role: "alert" }, message), go = h("button", { class: "go", type: "submit" }, "Sign in"), show = h("input", { type: "checkbox", onchange: () => { pw.type = show.checked ? "text" : "password"; } });
  app.replaceChildren(h("div", { class: "gate" }, h("div", { class: "pane" }, logo()), h("form", { onsubmit: async e => {
    e.preventDefault(); err.textContent = ""; go.disabled = true; const r = await server({ action: "login", id: id.value, password: pw.value }); go.disabled = false;
    if (r.user) { S = r; start(); } else { err.textContent = r.error; pw.value = ""; pw.focus(); }
  } }, h("h1", {}, "Website admin"), h("div", { class: "f" }, h("label", { for: "cms-id" }, "ID"), id), h("div", { class: "f" }, h("label", { for: "cms-password" }, "Password"), pw), h("div", { class: "f" }, h("label", { class: "tick" }, show, "Show password")), err, go)));
  id.focus();
}
function setup(r) {
  const lines = { CMS_ID: "the ID you want to sign in with", CMS_PASSWORD: "your password, at least 12 characters, used nowhere else", CMS_SECRET: "a long random text that keeps drafts unreadable for others. Keep a copy of it. You can use this one, made just now in your browser: " + [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, "0")).join(""), GITHUB_TOKEN: "the key from GitHub that lets this page save changes", GITHUB_REPO: "account and name of the repository, for example my-name/ie3s-lab" };
  app.replaceChildren(h("main", { class: "in" }, h("h1", {}, r.setup ? "One step is missing" : "The admin page has no server"), h("p", { style: "margin-top:14px" }, r.setup ? r.error + " At your web host (Vercel: Settings > Environment Variables) add:" : "The address /api/cms does not answer. Please deploy the website again."), r.setup ? h("ul", {}, r.setup.map(k => h("li", {}, h("b", {}, k), ": " + lines[k]))) : null, r.setup && h("p", {}, "Then deploy the website again. The steps are in README.md.")));
}

/* ---------- Frame ---------- */
const waiting = () => S.schema.flatMap(c => S.items[c.name].filter(x => x.draft).map(x => ({ c, x })));
const tabs = () => [["overview", "Overview"], ...S.schema.map(c => [c.name, c.label]), ...(can("users") ? [["users", "Accounts"]] : [])];
function start() { remember(true); const t = location.hash.slice(1); tab = tabs().some(x => x[0] === t) ? t : "overview"; draw(); }
async function leave() { if (!E?.dirty) return true; if (await ask({ title: "Leave without saving?", text: "Your last changes to this item are lost.", yes: "Leave", no: "Stay here", danger: true })) { E = null; return true; } return false; }
async function open(t) { if (!await leave()) return; E = null; find = state = ""; tab = t; if (location.hash !== "#" + t) history.replaceState(null, "", "#" + t); draw(); scrollTo(0, 0); }
addEventListener("hashchange", () => { const t = location.hash.slice(1); if (S && t !== tab && tabs().some(x => x[0] === t)) open(t); });
addEventListener("beforeunload", e => { if (E?.dirty) e.preventDefault(); });
function draw() {
  const n = waiting().filter(({ x }) => can("publish") ? x.draft.state === "review" : x.draft.by === S.user.id && x.draft.note).length, page = E ? form() : tab === "overview" ? overview() : tab === "users" ? users() : list(col(tab));
  app.replaceChildren(h("header", { class: "top" }, h("div", { class: "in" }, logo(), h("span", { class: "tag" }, "Admin"), h("div", { class: "me" }, h("a", { class: "btn", href: "/?edit", target: "_blank", rel: "noopener" }, "Edit on the website"), h("div", {}, h("b", {}, S.user.name), h("span", { class: "small mute" }, S.user.label)), !S.user.main && h("button", { onclick: password }, "Password"), h("button", { onclick: async () => { if (await leave()) { await server({ action: "logout" }); S = E = null; gate(); } } }, "Sign out")))),
    h("nav", { "aria-label": "Sections" }, h("div", { class: "in" }, tabs().map(([k, l]) => h("a", { href: "#" + k, "aria-current": k === tab ? "page" : null, onclick: e => { e.preventDefault(); open(k); } }, l, k === "overview" && n ? h("i", { "aria-label": n + " waiting" }, String(n)) : null)))), h("main", { class: "in" }, page));
  $("nav [aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

/* ---------- Lists ---------- */
const nameOf = (c, x) => { const d = x.draft?.data ?? x.live; return c.files ? c.files.find(f => f.id === x.id).label : d.title || d.name || x.id; };
const day = d => d ? new Date(d + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
const SUB = { news: d => day(d.date), publications: d => [d.venue, d.year].filter(Boolean).join(", "), people: d => d.role, projects: d => [d.status, d.year].filter(Boolean).join(", "), courses: d => [d.level, d.semester].filter(Boolean).join(", "), positions: d => d.deadline && "Deadline: " + d.deadline, partners: d => d.website };
const thumb = d => d.cover_image || d.logo || d.coverImage || d.image;
const marks = x => [x.live && h("span", { class: "st " + (x.live.show === false ? "off" : "live") }, x.live.show === false ? "Hidden" : "Published"), x.draft && h("span", { class: "st " + x.draft.state }, x.draft.state === "review" ? "Waiting for approval" : x.draft.note ? "Sent back" : x.live ? "New draft" : "Draft")];
const last = x => { const l = x.draft ? { by: x.draft.byName, at: x.draft.at } : x.last; return l ? h("span", { class: "small mute" }, l.by, h("br"), when(l.at)) : h("span", { class: "small mute" }, "First version"); };
const act = (n, label, f, cls = "") => h("button", { class: "icon " + cls, title: label, "aria-label": label, onclick: f }, icon(n));
const publish = async (c, x) => { if (!await ask({ title: "Publish?", text: `"${nameOf(c, x)}" goes to the website. It appears after about a minute.`, yes: "Publish" })) return; if (await send({ action: "publish", collection: c.name, id: x.id, seen: x.draft.at }, "Published. The website updates in about a minute.")) { E = null; draw(); } };
const discard = async (c, x) => { if (!await ask({ title: "Discard this draft?", text: x.live ? "The published version stays as it is." : "The item was never published, so it is gone completely.", yes: "Discard", danger: true })) return; if (await send({ action: "discard", collection: c.name, id: x.id, seen: x.draft.at }, "Draft discarded.")) { E = null; draw(); } };
const remove = async (c, x) => { if (!await ask({ title: "Delete for good?", text: `"${nameOf(c, x)}" is removed from the website. To take it off only for a while, open it and switch off "Show on the website".`, yes: "Delete", danger: true })) return; if (await send({ action: "remove", collection: c.name, id: x.id }, "Deleted.")) { E = null; draw(); } };
const rows = (all, section) => h("table", { class: "list" }, h("thead", {}, h("tr", {}, ["Title", section && "Section", "Status", "Last change", h("span", { class: "small" }, "Actions")].filter(Boolean).map(t => h("th", {}, t)))), h("tbody", {}, all.map(({ c, x }) => {
  const d = x.draft?.data ?? x.live, t = !section && !c.files ? thumb(d) : "";
  return h("tr", {}, h("td", {}, h("div", { class: "who" }, t ? img(t, { class: "th" }) : null, h("div", {}, h("button", { class: "title", onclick: () => edit(c, x) }, nameOf(c, x)), h("span", { class: "sub" }, SUB[c.name]?.(d) ?? "")))), section && h("td", {}, c.label), h("td", {}, marks(x)), h("td", {}, last(x)),
    h("td", {}, h("div", { class: "acts" }, act("pencil", "Edit", () => edit(c, x)), x.draft && can("publish") ? act("up", "Publish", () => publish(c, x)) : null, x.draft && (can("publish") || x.draft.by === S.user.id) ? act("undo", "Discard the draft", () => discard(c, x)) : null, can("remove") && !c.files && !section ? act("bin", "Delete", () => remove(c, x), "no") : null)));
})));
const sort = (c, a, b) => { const k = x => x.draft?.data ?? x.live, A = k(a), B = k(b); return c.name === "news" ? String(B.date).localeCompare(String(A.date)) : c.name === "publications" ? B.year - A.year || (A.order ?? 0) - (B.order ?? 0) : (A.order ?? 0) - (B.order ?? 0); };
function list(c) {
  const all = c.files ? c.files.map(f => S.items[c.name].find(x => x.id === f.id)).filter(Boolean) : [...S.items[c.name]].sort((a, b) => sort(c, a, b)), hold = h("div"), num = h("span", { class: "mute small" });
  const fill = () => { const q = find.trim().toLowerCase(), f = all.filter(x => (!q || JSON.stringify(x.draft?.data ?? x.live).toLowerCase().includes(q) || nameOf(c, x).toLowerCase().includes(q)) && (!state || (state === "live" ? x.live && x.live.show !== false : state === "off" ? x.live?.show === false : x.draft && (state === "draft" || x.draft.state === "review")))); num.textContent = f.length === all.length ? `${all.length} items` : `${f.length} of ${all.length} items`; hold.replaceChildren(f.length ? rows(f.map(x => ({ c, x }))) : h("p", { class: "wait" }, "Nothing matches.")); };
  fill();
  return h("section", {}, h("div", { class: "bar" }, h("h1", {}, c.label), !c.files && h("button", { class: "go", onclick: () => edit(c, null) }, icon("plus"), "Add " + c.one.toLowerCase())), c.about && h("p", { class: "note" }, c.about),
    h("div", { class: "tools" }, h("input", { id: "find", type: "search", placeholder: "Search", "aria-label": "Search", value: find, oninput: e => { find = e.target.value; fill(); } }), h("select", { id: "state", "aria-label": "Status", onchange: e => { state = e.target.value; fill(); } }, [["", "All"], ["live", "Published"], ["draft", "With a draft"], ["review", "Waiting for approval"], ["off", "Hidden"]].map(([v, l]) => h("option", { value: v, selected: v === state }, l))), num), hold);
}
function overview() {
  const w = waiting().sort((a, b) => (b.x.draft.state === "review") - (a.x.draft.state === "review") || b.x.draft.at.localeCompare(a.x.draft.at));
  return h("section", {}, h("div", { class: "bar" }, h("h1", {}, w.length ? "Not on the website yet" : "Everything is published"), ["news", "publications"].map(n => h("button", { onclick: async () => { tab = n; edit(col(n), null); } }, icon("plus"), col(n).one))),
    h("p", { class: "note" }, can("publish") ? "Visitors see a change only after it is published. RAs send their drafts here for approval." : "Save your work as a draft, then send it for approval. A Manager or an Admin publishes it."), w.length ? rows(w, true) : h("p", { class: "wait" }, "There are no drafts. Choose a section above to edit the website."));
}

/* ---------- Accounts ---------- */
const secret = (id, p) => ask({ title: "Password for " + id, body: h("div", {}, h("p", { class: "secret" }, p), h("p", {}, "Give it to this person in a safe way. It is shown only now. They can change it after signing in.")), yes: "Done", no: "" });
function users() {
  const label = r => S.roles.find(x => x.id === r).label, roles = v => S.roles.map(r => h("option", { value: r.id, selected: r.id === v }, r.label));
  const id = h("input", { id: "new-id", autocomplete: "off", autocapitalize: "none" }), name = h("input", { id: "new-name", autocomplete: "off" }), role = h("select", { id: "new-role" }, roles("ra"));
  const add = async () => { const r = await send({ action: "user-add", id: id.value, name: name.value, role: role.value }); if (r) { draw(); secret(id.value.trim().toLowerCase(), r.done.password); } };
  const change = async (u, to) => { const now = S.roles.find(r => r.id === to), list = S.rights.filter(([k]) => now.can.includes(k)).map(([, t]) => t[0].toLowerCase() + t.slice(1)); if (await ask({ title: `Make ${u.name} ${to === "manager" ? "a Manager" : "an " + now.label}?`, text: list.length ? "This role can also: " + list.join("; ") + "." : "This role writes drafts and sends them for approval.", yes: "Change role" })) await send({ action: "user-role", id: u.id, role: to }, `${u.name}: ${now.label}.`); if (S) draw(); };
  const row = (u, mine) => h("tr", {}, h("td", {}, h("b", {}, u.name), u.id === S.user.id && h("span", { class: "mute" }, " (you)")), h("td", {}, u.id), h("td", {}, mine ? label(u.role) : h("select", { class: "role", "aria-label": "Role of " + u.name, onchange: e => change(u, e.target.value) }, roles(u.role))), h("td", {}, h("span", { class: "small mute" }, u.since ? when(u.since) : "Main account")), h("td", {}, mine ? null : h("div", { class: "acts" },
    h("button", { onclick: async () => { if (await ask({ title: "New password?", text: `${u.name} is signed out, and the old password stops working.`, yes: "Make a new one" })) { const r = await send({ action: "user-reset", id: u.id }); if (r) { draw(); secret(u.id, r.done.password); } } } }, "New password"),
    h("button", { class: "no", onclick: async () => { if (await ask({ title: "Remove " + u.name + "?", text: "This person can no longer sign in. Their work stays.", yes: "Remove", danger: true }) && await send({ action: "user-remove", id: u.id }, "Removed.")) draw(); } }, "Remove"))));
  const head = names => h("thead", {}, h("tr", {}, names.map(t => h("th", { scope: "col" }, t))));
  return h("section", {}, h("div", { class: "bar" }, h("h1", {}, "Accounts")), h("p", { class: "note" }, "Everyone who can sign in to this admin page. A new role counts from the person's next click. Nobody but you needs a GitHub account."),
    h("table", { class: "list" }, head(["Name", "ID", "Role", "Added", "Actions"]), h("tbody", {}, row({ ...S.main, role: "admin" }, true), S.users.map(u => row(u, u.id === S.user.id)))),
    h("h2", { style: "margin:36px 0 14px" }, "Add an account"), h("div", { style: "max-width:420px" }, [["new-name", "Name", name], ["new-id", "ID or email address", id], ["new-role", "Role", role]].map(([i, l, e]) => h("div", { class: "f" }, h("label", { for: i }, l), e)), h("button", { class: "go", onclick: add }, "Add account")),
    h("h2", { style: "margin:36px 0 14px" }, "What each role can do"), h("table", { class: "rights" }, head(["", ...S.roles.map(r => r.label)]), h("tbody", {}, [[null, "Write drafts, add pictures, send for approval"], ...S.rights].map(([k, t]) => h("tr", {}, h("th", { scope: "row" }, t), S.roles.map(r => h("td", {}, !k || r.can.includes(k) ? "Yes" : h("span", { class: "mute" }, "No"))))))));
}
async function password() {
  const old = h("input", { id: "pw-old", type: "password", autocomplete: "current-password" }), neu = h("input", { id: "pw-new", type: "password", autocomplete: "new-password" });
  if (!await ask({ title: "Change your password", body: h("div", {}, h("div", { class: "f" }, h("label", { for: "pw-old" }, "Current password"), old), h("div", { class: "f" }, h("label", { for: "pw-new" }, "New password, at least 12 characters"), neu)), yes: "Change" })) return;
  const r = await send({ action: "password", old: old.value, password: neu.value }); if (r) { S = E = null; gate("Your password is changed. Please sign in again."); }
}

/* ---------- Form ---------- */
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const empty = fields => Object.fromEntries(fields.map(f => [f.name, f.type === "object" ? empty(f.fields) : f.type === "list" || f.multiple ? [] : f.type === "boolean" ? !!f.default : f.type === "date" ? today() : f.default ?? (f.type === "number" ? null : "")]));
async function edit(c, x) { if (!await leave()) return; if (c.name !== tab && tab !== "overview") tab = c.name; const fields = x ? fieldsOf(c, x.id) : c.fields; E = { c, id: x?.id ?? null, x, fields, seen: x?.draft?.at ?? null, dirty: false, data: x ? structuredClone(x.draft?.data ?? x.live) : empty(fields) }; if (!x && c.name === "publications") E.data.year = new Date().getFullYear(); draw(); scrollTo(0, 0); }
const PREVIEW = {
  news: d => [d.image && img(d.image), h("p", { class: "small mute", style: "margin:0" }, SUB.news(d)), h("h3", {}, d.title || "Title"), h("p", {}, d.summary)],
  publications: d => [h("h3", {}, d.title || "Title"), h("p", { style: "margin:0" }, d.authors), h("p", { class: "mute" }, SUB.publications(d))],
  people: d => [d.cover_image && img(d.cover_image), h("h3", {}, d.name || "Name"), h("p", { class: "mute" }, d.role), h("p", {}, d.bio)],
  projects: d => [d.coverImage && img(d.coverImage), h("h3", {}, d.title || "Title"), h("p", {}, d.summary)],
  courses: d => [d.image && img(d.image), h("h3", {}, d.title || "Title"), h("p", { class: "mute" }, SUB.courses(d)), h("p", {}, d.description)],
  positions: d => [d.image && img(d.image), h("h3", {}, d.title || "Title"), h("p", { class: "mute" }, SUB.positions(d)), h("p", {}, d.summary)],
  partners: d => [d.logo && img(d.logo), h("p", {}, d.name)],
};
function form() {
  const { c, x, data } = E, P = PREVIEW[c.name], card = P && h("div", { class: "card" }), show = () => card?.replaceChildren(...P(data).filter(Boolean)), touch = () => { E.dirty = true; show(); };
  const store = async submit => { const r = await send({ action: "save", collection: c.name, id: E.id, data, seen: E.seen, submit }, submit ? "Sent for approval." : "Draft saved. The website has not changed."); if (!r) return null; const y = S.items[c.name].find(i => i.id === r.done.id); E = { ...E, id: y.id, x: y, seen: y.draft.at, dirty: false, data: structuredClone(y.draft.data) }; return y; };
  const back = async () => { if (await leave()) { E = null; draw(); } }, mine = x?.draft;
  show();
  const buttons = () => [
    mine && (can("publish") || mine.by === S.user.id) && h("button", { class: "no", onclick: () => discard(c, x) }, "Discard draft"),
    can("publish") && mine?.state === "review" && h("button", { onclick: async () => { const note = await ask({ title: "Send back to " + mine.byName, text: "What should be changed?", field: "What should be changed?", yes: "Send back" }); if (note !== null && await send({ action: "return", collection: c.name, id: x.id, seen: E.seen, note }, "Sent back.")) { E = null; draw(); } } }, "Send back"),
    h("button", { onclick: async () => { if (await store(false)) draw(); } }, "Save draft"),
    can("publish") ? h("button", { class: "go", onclick: async () => { let y = x; if (E.dirty || !y?.draft) y = await store(false); if (y) { draw(); publish(c, y); } } }, "Publish") : h("button", { class: "go", onclick: async () => { if (await store(true)) { E = null; draw(); } } }, "Send for approval")];
  return h("section", {}, h("button", { class: "link", onclick: back }, "‹ Back to the list"), h("div", { class: "bar stick" }, h("h1", {}, x ? nameOf(c, x) : "New: " + c.one.toLowerCase()), x && h("div", {}, marks(x)), buttons()),
    mine?.note && h("div", { class: "note warn" }, h("p", {}, h("b", {}, (mine.noteBy ?? "A Manager") + " asks: "), mine.note)), mine?.state === "review" && h("p", { class: "note" }, `${mine.byName} sent this for approval, ${when(mine.at)}.`), c.about && h("p", { class: "note" }, c.about),
    h("div", { class: "edit" + (P ? "" : " one") }, h("div", {}, E.fields.map(f => field(f, data, touch, c)), h("div", { class: "end" }, buttons())), P && h("aside", {}, h("p", { class: "lab" }, "Preview"), card)));
}
const choices = n => [...S.items[n]].sort((a, b) => nameOf(col(n), a).localeCompare(nameOf(col(n), b)));
const opt = o => typeof o === "object" ? o : { label: o, value: o };
function field(f, d, touch, c) {
  if (f.type === "hidden") return null;
  const id = "f" + ++count, hint = f.hint && h("small", { id: id + "h" }, f.hint), tip = f.hint ? { "aria-describedby": id + "h" } : {}, label = h("label", { for: id }, f.label, f.required === false ? h("span", { class: "mute", style: "font-weight:400" }, " (optional)") : null), set = v => { d[f.name] = v; touch(); }, wrap = (e, cls = "") => h("div", { class: "f " + cls }, label, e, hint);
  if (f.type === "boolean") return h("div", { class: "f" }, h("label", { class: "tick" }, h("input", { type: "checkbox", id, checked: d[f.name] === true, onchange: e => set(e.target.checked), ...tip }), f.label), hint);
  if (f.type === "select" || f.type === "relation" && !f.multiple) {
    const all = f.type === "select" ? f.options.map(opt) : choices(f.collection).map(x => ({ value: x.id, label: nameOf(col(f.collection), x) })), v = d[f.name] ?? "";
    if (v && !all.some(o => o.value === v)) all.push({ value: v, label: v + " (missing)" }); return wrap(h("select", { id, onchange: e => set(e.target.value), ...tip }, !v || f.required === false ? h("option", { value: "", selected: !v }, f.required === false ? "None" : "Please choose") : null, all.map(o => h("option", { value: o.value, selected: o.value === v }, o.label))), "half");
  }
  if (f.type === "relation") { const v = d[f.name] ??= []; return h("fieldset", { class: "f" }, h("legend", {}, f.label), h("div", { class: "many" }, choices(f.collection).map(x => h("label", {}, h("input", { type: "checkbox", checked: v.includes(x.id), onchange: e => { const i = v.indexOf(x.id); e.target.checked ? i < 0 && v.push(x.id) : i >= 0 && v.splice(i, 1); touch(); } }), nameOf(col(f.collection), x)))), hint); }
  if (f.type === "object") return h("details", { class: "box", open: f.collapsed === false }, h("summary", {}, f.label), h("div", {}, hint, f.fields.map(g => field(g, d[f.name] ??= empty(f.fields), touch, c))));
  if (f.type === "list" && !f.fields) return wrap(h("textarea", { id, rows: Math.max(3, (d[f.name] ?? []).length + 1), oninput: e => set(e.target.value.split("\n").map(x => x.trim()).filter(Boolean)), ...tip }, (d[f.name] ?? []).join("\n")));
  if (f.type === "list") {
    const v = d[f.name] ??= [], hold = h("div"), sum = it => (f.summary ?? "{{fields." + f.fields.find(g => g.type !== "hidden").name + "}}").replace(/\{\{fields\.(\w+)\}\}/g, (_, k) => it[k] ?? "").replace(/^: | \(\)$/g, "") || f.label_singular || "New";
    const paint = now => hold.replaceChildren(...v.map((it, i) => { const s = h("summary", {}, sum(it)), move = k => { v.splice(i + k, 0, v.splice(i, 1)[0]); touch(); paint(); };
      return h("details", { class: "box", open: i === now }, s, h("div", {}, f.fields.map(g => field(g, it, () => { s.textContent = sum(it); touch(); }, c)), h("div", { class: "row" }, f.allow_reorder !== false && i > 0 ? h("button", { type: "button", onclick: () => move(-1) }, "Move up") : null, f.allow_reorder !== false && i < v.length - 1 ? h("button", { type: "button", onclick: () => move(1) }, "Move down") : null, f.allow_remove !== false ? h("button", { type: "button", class: "no", onclick: () => { v.splice(i, 1); touch(); paint(); } }, "Remove") : null))); }));
    paint(); return h("fieldset", { class: "f" }, h("legend", {}, f.label), hint, h("div", { style: "height:6px" }), hold, f.allow_add !== false ? h("button", { type: "button", onclick: () => { v.push(empty(f.fields)); touch(); paint(v.length - 1); } }, icon("plus"), "Add " + (f.label_singular ?? "item").toLowerCase()) : null);
  }
  if (f.type === "image") {
    const hold = h("div", { class: "pic" }), file = h("input", { type: "file", id, accept: "image/png,image/jpeg,image/webp", hidden: true, onchange: async e => { const p = e.target.files[0]; e.target.value = ""; if (!p) return; const r = await upload(p, c); if (r) { set(r); paint(); } } });
    const paint = () => hold.replaceChildren(...[d[f.name] ? img(d[f.name]) : null, file, h("button", { type: "button", onclick: () => file.click(), ...tip }, d[f.name] ? "Replace picture" : "Choose picture"), d[f.name] && f.required === false ? h("button", { type: "button", class: "no", onclick: () => { set(""); paint(); } }, "Remove") : null].filter(Boolean)); paint();
    return h("div", { class: "f", role: "group", "aria-label": f.label }, h("span", { class: "lab" }, f.label, f.required === false ? h("span", { class: "mute", style: "font-weight:400" }, " (optional)") : null), hold, hint);
  }
  if (f.type === "text" || f.type === "markdown") {
    const a = h("textarea", { id, rows: f.type === "markdown" ? 12 : 4, oninput: e => set(e.target.value), ...tip }, d[f.name] ?? "");
    const put = (x, y = x, fill = "text") => { const s = a.selectionStart, t = a.value.slice(s, a.selectionEnd) || fill; a.setRangeText(x + t + y, s, a.selectionEnd, "end"); a.focus(); a.setSelectionRange(s + x.length, s + x.length + t.length); set(a.value); };
    return wrap([f.type === "markdown" && h("div", { class: "md", role: "group", "aria-label": "Formatting" }, h("button", { type: "button", onclick: () => put("**") }, "Bold"), h("button", { type: "button", onclick: () => put("*") }, "Italic"), h("button", { type: "button", onclick: () => put("\n### ", "\n", "Heading") }, "Heading"), h("button", { type: "button", onclick: () => put("\n- ", "\n", "Point") }, "List"), h("button", { type: "button", onclick: () => put("[", "](https://)", "link text") }, "Link")), a]);
  }
  return wrap(h("input", { id, type: f.type === "number" ? "number" : f.type === "date" ? "date" : "text", value: String(d[f.name] ?? ""), oninput: e => set(f.type === "number" ? (e.target.value === "" ? null : Number(e.target.value)) : e.target.value), ...tip }), f.type === "string" ? "" : "half");
}
async function upload(file, c) {
  document.body.classList.add("busy"); toast("Preparing the picture...");
  try {
    const { data } = await shrink(file), r = await server({ action: "upload", collection: c.name, id: E.id, name: file.name, data }); document.body.classList.remove("busy");
    if (r.error) { toast(""); await ask({ title: "The picture was not added", text: r.error, no: "" }); return null; } toast("Picture added. Save the draft to keep it."); return r.done.path;
  } catch { document.body.classList.remove("busy"); toast(""); await ask({ title: "The picture was not added", text: "This file cannot be read as a picture. Please use a JPG, PNG or WebP file.", no: "" }); return null; }
}

const first = await server(); if (first.user) { S = first; start(); } else if (first.setup || first.error === "no-server") setup(first); else gate(first.error ?? "");
