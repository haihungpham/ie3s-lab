/* Editing on the page itself, for signed-in users. The pages mark each text and picture with where it comes from
   (data-e="people/ahmad-hajjar/role", see src/components/ui/Editable.tsx). This file makes them editable and sends the changes to the same server part as
   the admin page, so drafts, approval and all checks are the same. Texts are put in as text, never as markup. */
import { shrink } from "./picture.js";
const API = "/api/cms", HOME = "/admin";
const server = async body => {
  let r; try { r = await fetch(API, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}); } catch { return { error: "No connection. Please check the internet and try again." }; }
  return await r.json().catch(() => ({ error: "The server did not answer properly. Please try again." })).then(j => ({ status: r.status, ...j }));
};
let S = await server(), on = false, busy = false, chip = null;
if (S.user) begin(); else if (!S.error) try { localStorage.removeItem("ie3s-edit"); } catch {}

function begin() {
  const items = new Map(), changed = new Set(), dirty = new Set(), publisher = S.user.can.includes("publish");
  const h = (tag, at = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(at)) k.startsWith("on") ? e.addEventListener(k.slice(2), v) : v !== false && v != null && e.setAttribute(k, v === true ? "" : v); e.append(...kids.filter(x => x || x === 0)); return e; };

  /* ---------- The bar and the questions, apart from the styles of the page ---------- */
  const host = h("div", { id: "ie3s-live" }), root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
:host{all:initial;color-scheme:light}*{box-sizing:border-box}
.bar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:50;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;width:max-content;max-width:calc(100vw - 20px);padding:8px 10px;border-radius:8px;border:1px solid #5d7283;background:#081A29;color:#f7f9fc;box-shadow:0 6px 28px #0006;font:500 14px/1.35 "Be Vietnam Pro",Arial,sans-serif}
.say{padding:0 8px;max-width:420px}button,a{font:inherit;font-weight:600;min-height:38px;padding:7px 12px;border-radius:6px;border:1px solid #5d7283;background:transparent;color:#f7f9fc;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
button:hover,a:hover{border-color:#40BA8D}button:disabled{opacity:.5;cursor:default}.go{background:#40BA8D;border-color:#40BA8D;color:#0b1a30}:focus-visible{outline:3px solid #7FD6B4;outline-offset:2px}
dialog{border:0;border-radius:8px;padding:24px;width:min(92vw,480px);background:#fff;color:#2b2f36;font:400 15px/1.5 "Be Vietnam Pro",Arial,sans-serif}dialog::backdrop{background:#0b1a30a6}h2{margin:0 0 8px;font-size:17px;color:#081A29}p{margin:0 0 12px;white-space:pre-line}
dialog div{display:flex;gap:8px;justify-content:flex-end;margin-top:18px}dialog button{color:#081A29;border-color:#cfdceb}dialog .go{background:#081A29;color:#fff}
.chip{position:absolute;z-index:49;min-height:34px;padding:4px 10px;background:#081A29;font:600 13px/1.3 "Be Vietnam Pro",Arial,sans-serif}[hidden]{display:none!important}@media(pointer:coarse){button,a{min-height:44px}}</style>
<div class="bar" role="region" aria-label="Editing"></div><a class="chip" hidden></a><dialog></dialog>`;
  document.head.append(h("style", {}, `
.ie3s-on [data-live]{outline:1.5px dashed #17714F;outline-offset:3px;border-radius:2px;cursor:text}.ie3s-on [data-live]:hover{outline-style:solid}.ie3s-on [data-live]:focus{outline:2.5px solid #17714F;background:#fff;color:#263B48}
.ie3s-on [data-live=markdown]{white-space:pre-wrap;display:block}.ie3s-on [data-live=image]{cursor:pointer;outline-offset:-3px;outline-width:3px}.ie3s-on [data-dirty]{outline-color:#d98200!important}
.ie3s-on span[data-live]:empty::before{content:"(empty)";opacity:.55}body.ie3s-bar{padding-bottom:84px}`));
  document.body.append(host); document.body.classList.add("ie3s-bar");
  const bar = root.querySelector(".bar"), dialog = root.querySelector("dialog"); chip = root.querySelector(".chip");
  const ask = (title, text, yes, no = "Cancel") => new Promise(done => {
    const end = v => { dialog.close(); done(v); };
    dialog.replaceChildren(h("h2", {}, title), h("p", {}, text), h("div", {}, no && h("button", { onclick: () => end(false) }, no), h("button", { class: "go", onclick: () => end(true) }, yes)));
    dialog.oncancel = e => { e.preventDefault(); end(false); }; dialog.showModal();
  });

  /* ---------- Where a mark leads ---------- */
  const split = ref => { const [c, id, ...path] = ref.split("/"); return { c, id, path, key: `${c}/${id}` }; };
  const found = (c, id) => S.items[c]?.find(x => x.id === id);
  const item = (c, id) => {
    const key = `${c}/${id}`; if (items.has(key)) return items.get(key);
    const x = found(c, id); if (!x) return null;
    const v = { c, id, data: structuredClone(x.draft?.data ?? x.live), seen: x.draft?.at ?? null, draft: x.draft }; items.set(key, v); return v;
  };
  const fieldOf = (c, id, path) => {
    const col = S.schema.find(x => x.name === c); let fields = col?.files ? col.files.find(f => f.id === id)?.fields : col?.fields, f = null;
    for (const p of path) { if (/^\d+$/.test(p)) { if (f?.type !== "list") return null; if (!f.fields) return { type: "string", inList: true }; fields = f.fields; } else { f = fields?.find(x => x.name === p); if (!f) return null; fields = f.fields; } }
    return f;
  };
  const holder = (data, path) => path.slice(0, -1).reduce((o, k) => o?.[k], data);
  const nameOf = v => { const col = S.schema.find(x => x.name === v.c); return col.files ? col.files.find(f => f.id === v.id).label : v.data.title || v.data.name || v.id; };
  const marks = () => document.querySelectorAll("main [data-e], footer [data-e]"), twins = ref => [...marks()].filter(e => e.dataset.e === ref);

  /* ---------- Switching editing on ---------- */
  const showPicture = (e, path) => {
    const img = e.tagName === "IMG" ? e : e.querySelector("img"), now = new URL(img.src || "x:", location.href), shown = now.pathname === "/_next/image" ? now.searchParams.get("url") : now.origin === location.origin ? now.pathname : now.href;
    if (!path || shown === path) return; img.removeAttribute("srcset"); const before = img.src;   // shown again while a picture that was just published is not on the website yet
    img.onerror = () => { img.onerror = () => { img.onerror = null; img.src = before; }; img.src = `${API}?file=${encodeURIComponent(path)}`; }; img.src = path;
  };
  function open() {
    on = true; keep(true); document.documentElement.classList.add("ie3s-on"); prepare(); draw();
    // The website changes pages, tabs and filters without loading a new document, so places that appear later are made ready too
    new MutationObserver(prepare).observe(document.body, { childList: true, subtree: true });
  }
  function prepare() {
    for (const e of marks()) {
      if (e.dataset.live || e.dataset.fixed !== undefined) continue;
      const { c, id, path } = split(e.dataset.e), v = item(c, id), f = v && fieldOf(c, id, path), box = f && holder(v.data, path), k = path.at(-1);
      if (!box || (f.inList && !(k in box)) || !["string", "text", "markdown", "number", "image"].includes(f.type)) { e.dataset.fixed = ""; continue; }
      if (f.type === "markdown" || (f.type === "text" && getComputedStyle(e).whiteSpace.startsWith("pre"))) e.dataset.lines = "";   // here Enter makes a new line
      if (dirty.has(e.dataset.e)) e.dataset.dirty = "";
      e.dataset.live = f.type; e.closest("a")?.setAttribute("draggable", "false");
      if (f.type === "image") { showPicture(e, box[k]); e.title = "Click to replace this picture"; continue; }
      e.textContent = String(box[k] ?? ""); e.contentEditable = "plaintext-only"; if (e.contentEditable !== "plaintext-only") e.contentEditable = "true";
      e.setAttribute("role", "textbox"); e.setAttribute("aria-label", f.label ?? "Text"); e.spellcheck = true;
    }
  }
  const keep = v => { try { v ? sessionStorage.setItem("ie3s-editing", "1") : sessionStorage.removeItem("ie3s-editing"); } catch {} };
  const close = async () => { if (changed.size && !await ask("Leave without saving?", "Your changes on this page are lost.", "Leave", "Stay here")) return; changed.clear(); keep(false); location.reload(); };

  const touch = (e, value) => {
    const { c, id, path, key } = split(e.dataset.e), v = item(c, id); holder(v.data, path)[path.at(-1)] = value; changed.add(key); dirty.add(e.dataset.e);
    for (const t of twins(e.dataset.e)) { t.dataset.dirty = ""; if (t !== e && t.dataset.live && t.dataset.live !== "image") t.textContent = String(value ?? ""); } draw();
  };
  document.addEventListener("input", e => {
    const t = e.target.closest?.("[data-live]"); if (!t || !on) return;
    let v = t.dataset.lines !== undefined ? t.innerText.replace(/\r/g, "") : t.textContent.replace(/\s*\n\s*/g, " "); v = v.replace(/\u00a0/g, " ");
    if (t.dataset.live === "number") v = v.trim() === "" ? null : Number(v); touch(t, v);
  });
  document.addEventListener("keydown", e => {
    const t = on && e.target.closest?.("[data-live]"); if (!t || t.dataset.live === "image") return;
    if (e.key === "Escape" || (e.key === "Enter" && t.dataset.lines === undefined && !e.isComposing)) { e.preventDefault(); t.blur(); }
  });
  document.addEventListener("paste", e => {   // only plain text, also in browsers without "plaintext-only"
    const t = on && e.target.closest?.("[data-live]"); if (!t || t.contentEditable !== "true") return; e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
  });
  /* A click on an editable place edits it, also inside a link. A small button next to it opens the link. */
  document.addEventListener("click", e => {
    if (!on || e.composedPath().includes(host)) return; const t = e.target.closest?.("[data-live]"); if (!t) return;
    if (t.closest("a")) e.preventDefault(); if (t.dataset.live === "image") { e.preventDefault(); if (!busy) choose(t); }
  }, true);
  document.addEventListener("focusin", e => {
    const t = on && e.target.closest?.("[data-live]"), a = t && t.closest("a[href]"); chip.hidden = !a; if (!a) return;
    const r = t.getBoundingClientRect(); chip.href = a.href; chip.textContent = "Open link →"; chip.style.left = `${Math.max(4, r.left + scrollX)}px`; chip.style.top = `${r.bottom + scrollY + 8}px`;
  });
  addEventListener("beforeunload", e => { if (changed.size) e.preventDefault(); });

  /* ---------- Pictures: made smaller here, 1,920 pixels at most, and sent as WebP ---------- */
  function choose(t) {
    const input = h("input", { type: "file", accept: "image/png,image/jpeg,image/webp" });
    input.onchange = async () => {
      const file = input.files[0]; if (!file) return; const { c, id } = split(t.dataset.e); let p; wait("Preparing the picture...");
      try { p = await shrink(file); }
      catch { busy = false; draw(); return void ask("The picture was not added", "This file cannot be read as a picture. Please use a JPG, PNG or WebP file.", "OK", ""); }
      const r = await server({ action: "upload", collection: c, id, name: file.name, data: p.data }); busy = false;
      if (!r.done) { draw(); return void ask("The picture was not added", r.error, "OK", ""); }
      for (const e of twins(t.dataset.e)) { const i = e.tagName === "IMG" ? e : e.querySelector("img"); i.onerror = null; i.removeAttribute("srcset"); i.src = p.url; } touch(t, r.done.path);
    };
    input.click();
  }

  /* ---------- Saving ---------- */
  const wait = text => { busy = true; bar.replaceChildren(h("span", { class: "say", role: "status" }, text)); };
  const call = async body => {
    let r = await server(body);
    if (r.changed && await ask("This item changed", `${r.error} Do you want to go on? The other version is replaced.`, "Replace it", "Stop here")) r = await server({ ...body, force: true });
    else if (r.changed) return null;
    if (r.done) { S = r; return r; }
    await ask("Not saved", r.status === 401 ? "You are signed out. Sign in again on the admin page in another tab, then press the button here once more. Your changes stay on this page." : r.error ?? "Please try again.", "OK", ""); return null;
  };
  async function store(kind) {   // "draft", "review" or "publish"
    document.activeElement?.blur?.(); const todo = [...changed].map(k => items.get(k));
    if (kind === "publish") {
      const others = todo.filter(v => v.draft).map(v => `"${nameOf(v)}" also has an earlier draft by ${v.draft.byName}. It is published with your changes.`);
      if (!await ask("Publish?", [`These go to the website: ${todo.map(nameOf).join(", ")}. They appear after about a minute.`, ...others].join("\n"), "Publish")) return;
    }
    let n = 0; for (const v of todo) {
      wait(`${kind === "publish" ? "Publishing" : "Saving"} ${n + 1} of ${todo.length}...`);
      if (!await call({ action: "save", collection: v.c, id: v.id, data: v.data, seen: v.seen, submit: kind === "review" })) break;
      v.draft = found(v.c, v.id).draft; v.seen = v.draft.at;
      if (kind === "publish") { if (!await call({ action: "publish", collection: v.c, id: v.id, seen: v.seen })) break; v.draft = null; v.seen = null; }
      changed.delete(`${v.c}/${v.id}`); for (const ref of dirty) if (split(ref).key === `${v.c}/${v.id}`) dirty.delete(ref); for (const e of marks()) if (split(e.dataset.e).key === `${v.c}/${v.id}`) delete e.dataset.dirty; n++;
    }
    busy = false; draw(n < todo.length ? `${n} of ${todo.length} saved.` : { draft: "Draft saved. The website has not changed.", review: "Sent for approval.", publish: "Published. The website updates in about a minute." }[kind]);
  }
  function draw(message) {
    if (busy) return; const n = changed.size;
    if (!on) return void bar.replaceChildren(h("button", { class: "go", onclick: open }, "Edit this page"), h("a", { href: HOME }, "Admin"));
    bar.replaceChildren(h("span", { class: "say", role: "status" }, message ?? (n ? `${n} ${n === 1 ? "item" : "items"} changed, not saved` : "Click a text or picture to change it")),
      n ? h("button", { onclick: () => store("draft") }, "Save draft") : "", n ? h("button", { class: "go", onclick: () => store(publisher ? "publish" : "review") }, publisher ? "Publish" : "Send for approval") : "", h("a", { href: HOME, target: "_blank" }, "Admin"), h("button", { onclick: close }, "Stop editing"));
  }
  const wants = new URLSearchParams(location.search).has("edit"); if (wants) history.replaceState(null, "", location.pathname + location.hash);
  let was = false; try { was = !!sessionStorage.getItem("ie3s-editing"); } catch {}
  wants || was ? open() : draw();
}
