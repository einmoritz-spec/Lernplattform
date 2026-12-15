/* Arbeitsblatt – Baustein-Designer: eigenes Aufgabenformat als Karte mit Teilen gestalten
   Wird erst beim Öffnen geladen (ABEditor.formatOeffnen). Zeichnet mit denselben Funktionen wie das Blatt (AB.teilZeichnen). */
window.ABDesigner = (() => {
"use strict";
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = AB.x, r1 = n => Math.round(n * 10) / 10, uid = AB.uid;
const SNAP = 1.5, VERSATZ = 3;

const ARTNAME = { text: "Text", bild: "Bild", form: "Form", symbol: "Symbol", antwort: "Antwortfeld", ankreuz: "Ankreuzfeld", auswahl: "Auswahl", zeichnen: "Zeichenfeld" };
const ARTIC = {
  text: "M5 6h14M12 6v13M9 19h6",
  bild: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01",
  form: "M4 4h9v9H4zM16.5 11a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z",
  symbol: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
  antwort: "M4 18h16M7 14l2-6 2 6M7.7 12h2.6",
  ankreuz: "M5 5h14v14H5zM8.5 8.5l7 7M15.5 8.5l-7 7",
  auswahl: "M3 12h4M10 12h4M17 12h4M8 12a4 3 0 1 0 8 0 4 3 0 1 0-8 0",
  zeichnen: "M4 4h16v16H4zM8 15l2.5-3 2 2 3.5-4",
};
const GRUPPEN = [["Gestalten", ["text", "bild", "form", "symbol"]], ["Aufgabe", ["antwort", "ankreuz", "auswahl", "zeichnen"]]];
const IC = {
  zurueck: "M15 5l-7 7 7 7", undo: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3", redo: "M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",
  links: "M15 6l-6 6 6 6", rechts: "M9 6l6 6-6 6",
};
const svgP = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;

let F = null, wurzel = null, Z = 6, sel = [], hist = [], zukunft = [], dirty = false, zeile = 0, ablage = null, zug = null;

/* ---------- Format ---------- */
const teilNormal = t => {
  const [w, h] = AB.FORMAT_GROESSE[t.art] || [20, 10];
  return { ...AB.FORMAT_ARTEN[t.art], w, h, x: 0, y: 0, ...t, id: t.id || uid() };
};
function formatLaden(fmt) {
  const roh = fmt ? JSON.parse(JSON.stringify(fmt)) : { spalten: [{ k: "s1", l: "Wort", art: "text" }], karte: { w: 80, h: 50, rahmen: "linie", ton: "grau" } };
  const n = AB.formatNormal({ ...roh, teile: [] });
  delete n.aus;
  n.teile = (roh.teile || []).filter(t => t && AB.FORMAT_ARTEN[t.art]).map(teilNormal);   // Teile nicht in die Karte klemmen: was draußen liegt, wird markiert
  n.v = fmt ? (+fmt.v || 1) : 0;
  return n;
}
const W = () => F.karte.w, H = () => F.karte.h;
const teil = id => F.teile.find(t => t.id === id);
const gewaehlt = () => sel.map(teil).filter(Boolean);
const draussen = t => t.x < -.01 || t.y < -.01 || t.x + t.w > W() + .01 || t.y + t.h > H() + .01;

/* ---------- Rückgängig ---------- */
function merken() { hist.push(JSON.stringify(F)); if (hist.length > 100) hist.shift(); zukunft = []; dirty = true; }
function zurueck() { if (!hist.length) return; zukunft.push(JSON.stringify(F)); F = JSON.parse(hist.pop()); sel = sel.filter(teil); dirty = true; alles(); }
function vor() { if (!zukunft.length) return; hist.push(JSON.stringify(F)); F = JSON.parse(zukunft.pop()); sel = sel.filter(teil); dirty = true; alles(); }

/* ---------- Zeichnen ---------- */
function ctx() {
  const d = window.ABSpeicher?.aktuell?.() || { s: {} };
  return { ...AB.ctxBasis({ s: { schrift: "grundschrift", groesse: 15, lin: "2", ...(d.s || {}) }, bs: [] }), w: W(), editor: true };
}
/* Zeile der Inhaltsliste für die Ansicht; ohne Einträge stehen die Spaltennamen als Platzhalter */
function ansichtsZeile() {
  if (F.items.length) return F.items[Math.min(zeile, F.items.length - 1)];
  return Object.fromEntries(F.spalten.filter(s => s.art === "text" || s.art === "zahl").map(s => [s.k, s.l]));
}
function zeichneKarte() {
  const c = ctx(), it = ansichtsZeile();
  let svg = AB.formatRahmen(F, 1, { farbe: true });
  for (const t of F.teile) { try { svg += AB.teilZeichnen(t, F, it, c, 1, { farbe: true }); } catch (e) { console.warn(e); } }
  const sv = $(".ds-karte", wurzel);
  sv.setAttribute("viewBox", `0 0 ${W()} ${H()}`);
  sv.innerHTML = svg;
}
function zeichneUeber() {
  const ue = $(".ds-ueber", wurzel), einzel = sel.length === 1 ? teil(sel[0]) : null;
  const box = (t) => `left:${t.x * Z}px;top:${t.y * Z}px;width:${Math.max(t.w * Z, 6)}px;height:${Math.max(t.h * Z, 6)}px`;
  ue.innerHTML = F.teile.map(t => `<div class="ds-teil${sel.includes(t.id) ? " an" : ""}${draussen(t) ? " draussen" : ""}" data-tid="${esc(t.id)}" style="${box(t)}"></div>`).join("")
    + (einzel ? `<div class="ds-griffe" style="${box(einzel)}">${["nw", "n", "ne", "e", "se", "s", "sw", "w"].map(g => `<span class="ds-griff" data-griff="${g}"></span>`).join("")}</div>` : "")
    + ["karte-e", "karte-s", "karte-se"].map(g => `<span class="ds-griff ds-kgriff" data-griff="${g}"></span>`).join("");
}
function zoomAnpassen() {
  const fl = $(".ds-flaeche", wurzel); if (!fl) return;
  const r = fl.getBoundingClientRect();
  Z = Math.max(2, Math.min(14, Math.min((r.width - 96) / W(), (r.height - 96) / H())));
  buehne();
}
function buehne() {
  const b = $(".ds-buehne", wurzel);
  b.style.width = W() * Z + "px"; b.style.height = H() * Z + "px";
  b.style.borderRadius = F.karte.rahmen === "ohne" ? "3px" : 2.5 * Z + "px";
  $(".ds-flaeche", wurzel).style.setProperty("--z", Z + "px");
}
function knoepfe() {
  $('[data-ds="undo"]', wurzel).disabled = !hist.length;
  $('[data-ds="redo"]', wurzel).disabled = !zukunft.length;
}
function alles() { buehne(); zeichneKarte(); zeichneUeber(); eigZeichnen(); knoepfe(); }
function nurAnsicht() { zeichneKarte(); zeichneUeber(); knoepfe(); }

/* ---------- Eigenschaften (rechts) ---------- */
const zahlFeld = (k, l, v, o = {}) => `<label class="ds-zahl"><span>${l}</span><input type="number" data-e="${k}" value="${r1(v)}" step="${o.step || .5}" min="${o.min ?? 0}" max="${o.max ?? 400}"></label>`;
function eigZeichnen() {
  const box = $(".ds-eig-inhalt", wurzel), ts = gewaehlt();
  if (!ts.length) {
    box.innerHTML = `<h3>Karte</h3><div class="ds-reihe">${zahlFeld("karte.w", "Breite", W(), { min: 10, max: 186 })}${zahlFeld("karte.h", "Höhe", H(), { min: 6, max: 260 })}</div>`;
  } else if (ts.length === 1) {
    const t = ts[0];
    box.innerHTML = `<h3>${ARTNAME[t.art]}</h3><div class="ds-reihe">${zahlFeld("x", "X", t.x)}${zahlFeld("y", "Y", t.y)}</div><div class="ds-reihe">${zahlFeld("w", "Breite", t.w, { min: 1 })}${zahlFeld("h", "Höhe", t.h)}</div>`;
  } else box.innerHTML = `<h3>${ts.length} Teile</h3>`;
}
function eigBinden() {
  const box = $(".ds-eig-inhalt", wurzel);
  box.addEventListener("focusin", e => { if (e.target.matches("[data-e]")) e.target.dataset.alt = "1"; });
  box.addEventListener("input", e => {
    const el = e.target.closest("[data-e]"); if (!el || el.type !== "number") return;
    const v = parseFloat(el.value); if (!Number.isFinite(v)) return;
    if (el.dataset.alt) { merken(); delete el.dataset.alt; }
    const k = el.dataset.e;
    if (k.startsWith("karte.")) F.karte[k.slice(6)] = Math.max(+el.min, Math.min(+el.max, v));
    else { const t = gewaehlt()[0]; if (t) t[k] = Math.max(k === "w" ? 1 : 0, v); }
    buehne(); nurAnsicht();
  });
}

/* ---------- Auswahl, Hinzufügen, Löschen ---------- */
function waehle(ids) { sel = ids; zeichneUeber(); eigZeichnen(); }
function neuesTeil(art, x, y) {
  const t = teilNormal({ art });
  const text = F.spalten.find(s => s.art === "text"), bild = F.spalten.find(s => s.art === "bild"), rf = F.spalten.find(s => s.art === "rf");
  if (art === "text") t.text = text ? `[${text.l}]` : "Text";
  if (art === "bild" && bild) t.sp = bild.k;
  if (art === "antwort" && text) t.sp = text.k;
  if (art === "ankreuz" && rf) t.sp = rf.k;
  if (art === "auswahl" && text) t.richtig = text.k;
  t.w = Math.min(t.w, W()); t.h = Math.min(t.h, H());
  t.x = x == null ? r1((W() - t.w) / 2) : r1(Math.max(0, Math.min(W() - t.w, x)));
  t.y = y == null ? r1((H() - t.h) / 2) : r1(Math.max(0, Math.min(H() - t.h, y)));
  merken(); F.teile.push(t); sel = [t.id]; alles();
}
function loeschen() { if (!sel.length) return; merken(); F.teile = F.teile.filter(t => !sel.includes(t.id)); sel = []; alles(); }
function kopieren(ausschneiden) { const ts = gewaehlt(); if (!ts.length) return; ablage = JSON.stringify(ts); if (ausschneiden) loeschen(); }
function einfuegen(json = ablage) {
  if (!json) return;
  merken();
  const neu = JSON.parse(json).map(t => ({ ...t, id: uid(), x: r1(Math.min(t.x + VERSATZ, Math.max(0, W() - t.w))), y: r1(Math.min(t.y + VERSATZ, Math.max(0, H() - t.h))) }));
  F.teile.push(...neu); sel = neu.map(t => t.id); ablage = JSON.stringify(neu); alles();
}
function schieben(dx, dy) {
  const ts = gewaehlt(); if (!ts.length) return;
  merken();
  for (const t of ts) { t.x = r1(Math.max(0, Math.min(W() - t.w, t.x + dx))); t.y = r1(Math.max(0, Math.min(H() - t.h, t.y + dy))); }
  nurAnsicht(); eigZeichnen();
}

/* ---------- Einrasten ---------- */
/* Ziele: Kartenkanten und -mitte sowie Kanten/Mitten aller nicht bewegten Teile */
function ziele(achse, ohne) {
  const out = achse === "x" ? [0, W() / 2, W()] : [0, H() / 2, H()];
  for (const t of F.teile) if (!ohne.includes(t.id)) {
    const a = achse === "x" ? t.x : t.y, l = achse === "x" ? t.w : t.h;
    out.push(a, a + l / 2, a + l);
  }
  return out;
}
/* kleinste Verschiebung, mit der eine der Kanten auf ein Ziel fällt (oder null) */
function einrasten(kanten, achse, ohne) {
  let best = null;
  for (const z of ziele(achse, ohne)) for (const k of kanten) { const d = z - k; if (Math.abs(d) <= SNAP && (best == null || Math.abs(d) < Math.abs(best.d))) best = { d, z }; }
  return best;
}
function hilfslinien(lx, ly) {
  const ue = $(".ds-ueber", wurzel);
  $$(".ds-hilfslinie", ue).forEach(l => l.remove());
  if (lx != null) ue.insertAdjacentHTML("beforeend", `<i class="ds-hilfslinie senk" style="left:${lx * Z}px"></i>`);
  if (ly != null) ue.insertAdjacentHTML("beforeend", `<i class="ds-hilfslinie waag" style="top:${ly * Z}px"></i>`);
}

/* ---------- Ziehen auf der Fläche ---------- */
function zugStart(e) {
  if (e.button !== 0) return;
  const kg = e.target.closest(".ds-kgriff"), g = e.target.closest(".ds-griff"), td = e.target.closest(".ds-teil");
  const p0 = { x: e.clientX, y: e.clientY };
  if (kg) { zug = { art: "karte", g: kg.dataset.griff, p0, w0: W(), h0: H(), gemerkt: false }; }
  else if (g) { const t = teil(sel[0]); zug = { art: "groesse", g: g.dataset.griff, p0, t0: { ...t }, gemerkt: false }; }
  else if (td) {
    const id = td.dataset.tid;
    if (e.shiftKey || e.ctrlKey || e.metaKey) { waehle(sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]); return; }
    if (!sel.includes(id)) waehle([id]);
    zug = { art: "schieben", p0, start: gewaehlt().map(t => ({ id: t.id, x: t.x, y: t.y })), gemerkt: false };
  } else if (e.target.closest(".ds-flaeche")) { waehle([]); return; }
  else return;
  e.preventDefault();
  document.addEventListener("pointermove", zugBewegen);
  document.addEventListener("pointerup", zugEnde, { once: true });
}
function zugBewegen(e) {
  if (!zug) return;
  const dx = (e.clientX - zug.p0.x) / Z, dy = (e.clientY - zug.p0.y) / Z, frei = e.altKey;
  if (!zug.gemerkt && (Math.abs(dx) + Math.abs(dy)) * Z > 2) { merken(); zug.gemerkt = true; }
  if (!zug.gemerkt) return;
  let lx = null, ly = null;
  if (zug.art === "schieben") {
    const ids = zug.start.map(s => s.id), ts = zug.start.map(s => teil(s.id));
    const minX = Math.min(...zug.start.map(s => s.x)), minY = Math.min(...zug.start.map(s => s.y));
    const maxX = Math.max(...zug.start.map((s, i) => s.x + ts[i].w)), maxY = Math.max(...zug.start.map((s, i) => s.y + ts[i].h));
    let ddx = Math.max(-minX, Math.min(W() - maxX, dx)), ddy = Math.max(-minY, Math.min(H() - maxY, dy));
    if (!frei) {
      const sx = einrasten([minX + ddx, (minX + maxX) / 2 + ddx, maxX + ddx], "x", ids), sy = einrasten([minY + ddy, (minY + maxY) / 2 + ddy, maxY + ddy], "y", ids);
      if (sx) { ddx += sx.d; lx = sx.z; }
      if (sy) { ddy += sy.d; ly = sy.z; }
    }
    zug.start.forEach((s, i) => { ts[i].x = r1(s.x + ddx); ts[i].y = r1(s.y + ddy); });
  } else if (zug.art === "groesse") {
    const t = teil(sel[0]), a = zug.t0, g = zug.g;
    let x1 = a.x, y1 = a.y, x2 = a.x + a.w, y2 = a.y + a.h;
    if (g.includes("w")) x1 = Math.max(0, Math.min(x2 - 1, a.x + dx));
    if (g.includes("e")) x2 = Math.min(W(), Math.max(x1 + 1, a.x + a.w + dx));
    if (g.includes("n")) y1 = Math.max(0, Math.min(y2 - 1, a.y + dy));
    if (g.includes("s")) y2 = Math.min(H(), Math.max(y1 + 1, a.y + a.h + dy));
    if (!frei) {
      const sx = einrasten([g.includes("w") ? x1 : g.includes("e") ? x2 : NaN], "x", [t.id]), sy = einrasten([g.includes("n") ? y1 : g.includes("s") ? y2 : NaN], "y", [t.id]);
      if (sx) { if (g.includes("w")) x1 += sx.d; else x2 += sx.d; lx = sx.z; }
      if (sy) { if (g.includes("n")) y1 += sy.d; else y2 += sy.d; ly = sy.z; }
    }
    Object.assign(t, { x: r1(x1), y: r1(y1), w: r1(x2 - x1), h: r1(y2 - y1) });
  } else if (zug.art === "karte") {
    if (zug.g !== "karte-s") F.karte.w = Math.max(10, Math.min(186, Math.round((zug.w0 + dx) * 2) / 2));
    if (zug.g !== "karte-e") F.karte.h = Math.max(6, Math.min(260, Math.round((zug.h0 + dy) * 2) / 2));
    buehne();
  }
  nurAnsicht();
  hilfslinien(lx, ly);
}
function zugEnde() {
  document.removeEventListener("pointermove", zugBewegen);
  const war = zug; zug = null;
  hilfslinien(null, null);
  if (war?.gemerkt) { if (war.art === "karte") zoomAnpassen(); alles(); }
}

/* ---------- Teile aus der Leiste ziehen oder anklicken ---------- */
function leisteStart(e) {
  const q = e.target.closest("[data-neu]"); if (!q || e.button !== 0) return;
  e.preventDefault();
  const art = q.dataset.neu, p0 = { x: e.clientX, y: e.clientY };
  let geist = null;
  const bew = ev => {
    if (!geist && Math.hypot(ev.clientX - p0.x, ev.clientY - p0.y) > 4) {
      geist = document.createElement("div"); geist.className = "ds-geist"; geist.innerHTML = svgP(ARTIC[art]) + ARTNAME[art]; document.body.appendChild(geist);
    }
    if (geist) { geist.style.left = ev.clientX + "px"; geist.style.top = ev.clientY + "px"; }
  };
  const ende = ev => {
    document.removeEventListener("pointermove", bew);
    if (!geist) return neuesTeil(art);
    geist.remove();
    const r = $(".ds-buehne", wurzel).getBoundingClientRect();
    if (ev.clientX >= r.left - 20 && ev.clientX <= r.right + 20 && ev.clientY >= r.top - 20 && ev.clientY <= r.bottom + 20) neuesTeil(art, (ev.clientX - r.left) / Z, (ev.clientY - r.top) / Z);
  };
  document.addEventListener("pointermove", bew);
  document.addEventListener("pointerup", ende, { once: true });
}

/* ---------- Tasten ---------- */
function taste(e) {
  if (!wurzel) return;
  const imFeld = e.target.closest?.("input, textarea, select, [contenteditable]");
  const strg = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); if (imFeld) return e.target.blur(); if (sel.length) return waehle([]); return schliessen(); }
  if (imFeld) return;
  let ok = true;
  if (strg && k === "z" && !e.shiftKey) zurueck();
  else if (strg && (k === "y" || (k === "z" && e.shiftKey))) vor();
  else if (strg && k === "a") waehle(F.teile.map(t => t.id));
  else if (strg && k === "c") kopieren(false);
  else if (strg && k === "x") kopieren(true);
  else if (strg && k === "v") einfuegen();
  else if (strg && k === "d") { const ts = gewaehlt(); if (ts.length) einfuegen(JSON.stringify(ts)); }
  else if (!strg && (e.key === "Delete" || e.key === "Backspace")) loeschen();
  else if (!strg && e.key.startsWith("Arrow")) { const s = e.shiftKey ? 5 : 1; schieben(e.key === "ArrowLeft" ? -s : e.key === "ArrowRight" ? s : 0, e.key === "ArrowUp" ? -s : e.key === "ArrowDown" ? s : 0); }
  else ok = false;
  if (ok) { e.preventDefault(); e.stopImmediatePropagation(); }
}

/* ---------- Öffnen und Schließen ---------- */
function geruest() {
  const gruppen = GRUPPEN.map(([n, arten]) => `<div class="ds-gruppe"><h4>${n}</h4>${arten.map(a => `<button class="ds-neu" data-neu="${a}">${svgP(ARTIC[a])}<span>${ARTNAME[a]}</span></button>`).join("")}</div>`).join("");
  return `<div class="ds${innerWidth < 900 ? " links-zu rechts-zu" : ""}" role="dialog" aria-label="Baustein-Designer">
    <header class="ds-kopf">
      <button class="knopf leise" data-ds="zurueck">${svgP(IC.zurueck)}Zurück</button>
      <input class="ds-name" type="text" placeholder="Name des Formats" value="${esc(F.name)}" aria-label="Name des Formats">
      <span class="ds-luft"></span>
      <button class="ab-ik" data-ds="undo" data-tip="Rückgängig (Strg+Z)">${svgP(IC.undo)}</button>
      <button class="ab-ik" data-ds="redo" data-tip="Wiederholen (Strg+Y)">${svgP(IC.redo)}</button>
      <button class="knopf" data-ds="vorschau">Vorschau</button>
      <button class="knopf primaer" data-ds="speichern">Speichern</button>
    </header>
    <aside class="ds-teile"><button class="ds-klapp" data-ds="links" data-tip="Leiste ein-/ausklappen">${svgP(IC.links)}</button><div class="ds-teile-inhalt">${gruppen}</div></aside>
    <main class="ds-flaeche"><div class="ds-buehne"><svg class="ds-karte" xmlns="http://www.w3.org/2000/svg" fill="#16202b" stroke="none"></svg><div class="ds-ueber"></div></div></main>
    <aside class="ds-eig"><button class="ds-klapp" data-ds="rechts" data-tip="Leiste ein-/ausklappen">${svgP(IC.rechts)}</button><div class="ds-eig-inhalt"></div></aside>
    <section class="ds-inhalt"></section>
  </div>`;
}
let groesseRO = null;
function oeffnen(fmt) {
  if (wurzel) schliessen(true);
  F = formatLaden(fmt); sel = []; hist = []; zukunft = []; dirty = false; zeile = 0;
  document.body.insertAdjacentHTML("beforeend", geruest());
  wurzel = $(".ds");
  $(".ds-kopf", wurzel).addEventListener("click", e => {
    const a = e.target.closest("[data-ds]")?.dataset.ds;
    if (a === "zurueck") schliessen();
    else if (a === "undo") zurueck();
    else if (a === "redo") vor();
    else if (a === "vorschau") vorschau?.();
    else if (a === "speichern") speichern?.();
  });
  $(".ds-name", wurzel).addEventListener("input", e => { if (!e.target.dataset.alt) { merken(); e.target.dataset.alt = "1"; knoepfe(); } F.name = e.target.value; });
  $(".ds-name", wurzel).addEventListener("blur", e => delete e.target.dataset.alt);
  wurzel.addEventListener("click", e => {
    const k = e.target.closest(".ds-klapp"); if (!k) return;
    wurzel.classList.toggle(k.dataset.ds === "links" ? "links-zu" : "rechts-zu");
    requestAnimationFrame(zoomAnpassen);
  });
  $(".ds-teile", wurzel).addEventListener("pointerdown", leisteStart);
  $(".ds-flaeche", wurzel).addEventListener("pointerdown", zugStart);
  eigBinden();
  window.addEventListener("keydown", taste, true);
  groesseRO = new ResizeObserver(() => zoomAnpassen()); groesseRO.observe($(".ds-flaeche", wurzel));
  zoomAnpassen(); alles();
}
function schliessen(ohneFrage) {
  if (!wurzel) return;
  if (!ohneFrage && dirty && !confirm("Ungespeicherte Änderungen verwerfen?")) return;
  groesseRO?.disconnect(); window.removeEventListener("keydown", taste, true);
  wurzel.remove(); wurzel = null; F = null;
}
/* werden in den nächsten Schritten belegt (Vorschau, Speichern) */
let vorschau = null, speichern = null;

return {
  oeffnen, schliessen,
  zustand: () => F && JSON.parse(JSON.stringify(F)),
  zoom: () => Z,
  auswahl: () => [...sel],
};
})();
