/* Arbeitsblatt – Baustein-Designer: eigenes Aufgabenformat als Karte mit Teilen gestalten
   Wird erst beim Öffnen geladen (ABEditor.formatOeffnen). Zeichnet mit denselben Funktionen wie das Blatt (AB.teilZeichnen). */
window.ABDesigner = (() => {
"use strict";
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = AB.x, r1 = n => Math.round(n * 10) / 10, uid = AB.uid;
const SNAP = 1.5, VERSATZ = 3;

const ARTNAME = { text: "Text", bild: "Bild", form: "Form", symbol: "Symbol", antwort: "Antwortfeld", ankreuz: "Ankreuzfeld", auswahl: "Auswahl", zeichnen: "Zeichenfeld", punkt: "Verbindungspunkt" };
const ARTIC = {
  text: "M5 6h14M12 6v13M9 19h6",
  bild: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01",
  form: "M4 4h9v9H4zM16.5 11a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z",
  symbol: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
  antwort: "M4 18h16M7 14l2-6 2 6M7.7 12h2.6",
  ankreuz: "M5 5h14v14H5zM8.5 8.5l7 7M15.5 8.5l-7 7",
  auswahl: "M3 12h4M10 12h4M17 12h4M8 12a4 3 0 1 0 8 0 4 3 0 1 0-8 0",
  zeichnen: "M4 4h16v16H4zM8 15l2.5-3 2 2 3.5-4",
  punkt: "M5 7.5a1.5 1.5 0 1 0 0 .01M19 16.5a1.5 1.5 0 1 0 0 .01M6.5 8l11 8",
};
const GRUPPEN = [["Gestalten", ["text", "bild", "form", "symbol"]], ["Aufgabe", ["antwort", "ankreuz", "auswahl", "zeichnen", "punkt"]]];
const IC = {
  zurueck: "M15 5l-7 7 7 7", undo: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3", redo: "M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",
  links: "M15 6l-6 6 6 6", rechts: "M9 6l6 6-6 6",
};
const svgP = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;

let F = null, wurzel = null, Z = 6, sel = [], hist = [], zukunft = [], dirty = false, zeile = 0, ablage = null, zug = null;

/* ---------- Format ---------- */
const zahlOder = (v, std) => Number.isFinite(+v) && v !== "" && v != null ? +v : std;
const teilNormal = t => {
  const [w, h] = AB.FORMAT_GROESSE[t.art] || [20, 10];
  return { ...AB.FORMAT_ARTEN[t.art], ...t, w: zahlOder(t.w, w), h: zahlOder(t.h, h), x: zahlOder(t.x, 0), y: zahlOder(t.y, 0), id: t.id || uid() };
};
function formatLaden(fmt) {
  const roh = fmt ? JSON.parse(JSON.stringify(fmt)) : { spalten: [{ k: "s1", l: "Wort", art: "text" }], karte: { w: 80, h: 50, rahmen: "linie", ton: "grau" } };
  const n = AB.formatNormal({ ...roh, teile: [] });
  delete n.aus;
  n.teile = (Array.isArray(roh.teile) ? roh.teile : []).filter(t => t && typeof t === "object" && Object.hasOwn(AB.FORMAT_ARTEN, t.art)).map(teilNormal);   // Teile nicht in die Karte klemmen: was draußen liegt, wird markiert
  n.v = fmt ? (+fmt.v || 1) : 0;
  return n;
}
const W = () => F.karte.w, H = () => F.karte.h;
const teil = id => F.teile.find(t => t.id === id);
const gewaehlt = () => sel.map(teil).filter(Boolean);
const draussen = t => t.x < -.01 || t.y < -.01 || t.x + t.w > W() + .01 || t.y + t.h > H() + .01;

/* ---------- Rückgängig ---------- */
function merken() { hist.push(JSON.stringify(F)); if (hist.length > 100) hist.shift(); zukunft = []; dirty = true; }
function zurueck() { if (zug || !hist.length) return; zukunft.push(JSON.stringify(F)); F = JSON.parse(hist.pop()); sel = sel.filter(teil); dirty = true; alles(); inhaltZeichnen(); }
function vor() { if (zug || !zukunft.length) return; hist.push(JSON.stringify(F)); F = JSON.parse(zukunft.pop()); sel = sel.filter(teil); dirty = true; alles(); inhaltZeichnen(); }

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
/* gemischte Teile (Verbinden) zeigen in der Ansicht die nächste Zeile */
function gemischteZeile() {
  if (!F.items.length) return ansichtsZeile();
  const i = Math.min(zeile, F.items.length - 1);
  return F.items[(i + 1) % F.items.length];
}
function zeichneKarte() {
  const c = ctx(), it = ansichtsZeile(), it2 = gemischteZeile();
  let svg = AB.formatRahmen(F, 1, { farbe: true });
  for (const t of F.teile) { try { svg += AB.teilZeichnen(t, F, t.gemischt ? it2 : it, c, 1, { farbe: true }); } catch (e) { console.warn(e); } }
  const sv = $(".ds-karte", wurzel);
  sv.setAttribute("viewBox", `0 0 ${W()} ${H()}`);
  sv.innerHTML = svg;
}
/* Griffe: am Touchgerät bei kleinen Teilen nur die Ecken (sonst überdecken sich die fingergroßen Griffe) */
function griffeFuer(t) {
  const alle = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];
  if (!wurzel.classList.contains("touch")) return alle;
  return alle.filter(g => !((g === "n" || g === "s") && t.w * Z < 80) && !((g === "e" || g === "w") && t.h * Z < 80));
}
/* Ist das Teil kaum größer als zwei Griffe, liegen die Eckgriffe außen – die Mitte bleibt zum Verschieben frei */
function griffeAussen(t) { return wurzel.classList.contains("touch") && Math.min(t.w, t.h) * Z < 48; }
function zeichneUeber() {
  const ue = $(".ds-ueber", wurzel), einzel = sel.length === 1 ? teil(sel[0]) : null;
  const box = (t) => `left:${t.x * Z}px;top:${t.y * Z}px;width:${Math.max(t.w * Z, 6)}px;height:${Math.max(t.h * Z, 6)}px`;
  const c = ctx(), it = ansichtsZeile();
  ue.innerHTML = F.teile.map(t => `<div class="ds-teil${sel.includes(t.id) ? " an" : ""}${draussen(t) ? " draussen" : ""}${t.gemischt ? " gemischt" : ""}${AB.teilUeberlauf?.(t, F, t.gemischt ? gemischteZeile() : it, c) ? " ueberlauf" : ""}" data-tid="${esc(t.id)}" style="${box(t)}"></div>`).join("")
    + (einzel ? `<div class="ds-griffe${griffeAussen(einzel) ? " aussen" : ""}" style="${box(einzel)}">${griffeFuer(einzel).map(g => `<span class="ds-griff" data-griff="${g}"></span>`).join("")}</div>` : "")
    + ["karte-e", "karte-s", "karte-se"].map(g => `<span class="ds-griff ds-kgriff" data-griff="${g}"></span>`).join("");
}
function zoomAnpassen() {
  const fl = $(".ds-flaeche", wurzel); if (!fl) return;
  const r = fl.getBoundingClientRect();
  const rand = istHandy() ? 28 : 96;   // am Handy zählt jeder Millimeter
  Z = Math.max(1.5, Math.min(14, Math.min((r.width - rand) / W(), (r.height - rand) / H())));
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
function alles() { const n = wurzel && $(".ds-name", wurzel); if (n && document.activeElement !== n) n.value = F.name; buehne(); zeichneKarte(); zeichneUeber(); eigZeichnen(); knoepfe(); }
function nurAnsicht() { zeichneKarte(); zeichneUeber(); knoepfe(); }

/* ---------- Eigenschaften (rechts) ---------- */
const zahlFeld = (k, l, v, o = {}) => `<label class="ds-zahl"><span>${l}</span><input type="number" data-e="${k}" value="${r1(v)}" step="${o.step || .5}" min="${o.min ?? 0}" max="${o.max ?? 400}"></label>`;
const feld = (l, inhalt) => `<div class="ds-feld"><span class="ds-lab">${l}</span>${inhalt}</div>`;
const seg = (k, opts, wert, mehr) => `<div class="ds-seg${mehr ? " mehr" : ""}" data-e="${k}">${opts.map(([v, n]) => `<button data-v="${esc(v)}" class="${(mehr ? (wert || []).includes(v) : String(wert) === String(v)) ? "an" : ""}">${n}</button>`).join("")}</div>`;
const schalter = (k, l, an) => `<label class="ds-schalter"><input type="checkbox" data-e="${k}"${an ? " checked" : ""}><span></span>${l}</label>`;
const auswahlFeld = (k, opts, wert) => `<select data-e="${k}">${opts.map(([v, n]) => `<option value="${esc(v)}"${String(wert ?? "") === String(v) ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>`;
const spaltenVon = (...arten) => F.spalten.filter(s0 => arten.includes(s0.art)).map(s0 => [s0.k, s0.l]);
const TOENE = [["grau", "Grau"], ["blau", "Blau"], ["gruen", "Grün"], ["gelb", "Gelb"], ["rosa", "Rosa"]];

function karteFelder() {
  return `<h3>Karte</h3>
    ${feld("Aufgabenstellung", `<div class="ds-anw"><input type="text" data-e="anw" value="${esc(F.anw)}" placeholder="z. B. Schreibe das Wort." autocomplete="off"><div class="ds-vorschlaege" hidden></div></div>`)}
    <div class="ds-reihe">${zahlFeld("karte.w", "Breite", W(), { min: 10, max: 186 })}${zahlFeld("karte.h", "Höhe", H(), { min: 6, max: 260 })}</div>
    ${feld("Rahmen", seg("karte.rahmen", [["ohne", "Ohne"], ["linie", "Linie"], ["strich", "Gestrichelt"], ["flaeche", "Fläche"]], F.karte.rahmen))}
    ${feld("Farbton", `<div class="ds-toene" data-e="karte.ton">${TOENE.map(([v, n]) => `<button data-v="${v}" class="${F.karte.ton === v ? "an" : ""}" data-tip="${n}" style="--f:${AB.FORMAT_TOENE[v][0]};--l:${AB.FORMAT_TOENE[v][1]}"></button>`).join("")}</div>`)}
    ${feld("Wiederholen", seg("wdh", [["eintrag", "Je Eintrag"], ["einmal", "Einmal"]], F.wdh))}`;
}
function teilFelder(t) {
  const lage = `<div class="ds-reihe">${zahlFeld("x", "X", t.x)}${zahlFeld("y", "Y", t.y)}${zahlFeld("w", "Breite", t.w, { min: 1 })}${zahlFeld("h", "Höhe", t.h)}</div>`;
  let art = "";
  if (t.art === "text") art = feld("Text", `<textarea data-e="text" rows="3">${esc(t.text)}</textarea><div class="ds-knoepfe"><button class="knopf" data-a="spalte">Spalte einsetzen</button><button class="knopf" data-a="luecke" data-tip="Markiertes Wort wird zur Lücke">Lücke</button></div>`)
    + feld("Größe", seg("gr", [[".85", "Klein"], ["1", "Normal"], ["1.3", "Groß"], ["1.6", "Sehr groß"]], String(+t.gr || 1)))
    + feld("Ausrichtung", seg("align", [["links", "Links"], ["mitte", "Mitte"], ["rechts", "Rechts"]], t.align)) + schalter("b", "Fett", t.b) + schalter("gemischt", "Gemischt (rechte Seite)", t.gemischt);
  else if (t.art === "bild") art = feld("Bild", auswahlFeld("sp", [...spaltenVon("bild").map(([k, l]) => [k, "Aus Spalte „" + l + "“"]), ["", "Festes Bild"]], t.sp || "")
    + (t.sp ? "" : `<div class="ds-knoepfe">${t.src ? `<img class="ds-bildchen" src="${esc(t.src)}" alt="">` : ""}<button class="knopf" data-a="bildwahl">Bild wählen</button></div>`)) + schalter("gemischt", "Gemischt (rechte Seite)", t.gemischt);
  else if (t.art === "punkt") art = feld("Seite", seg("seite", [["links", "Links"], ["rechts", "Rechts"]], t.seite));
  else if (t.art === "form") art = feld("Form", seg("form", [["rechteck", "Rechteck"], ["kreis", "Kreis"], ["linie", "Linie"], ["pfeil", "Pfeil"]], t.form))
    + feld("Strich", seg("strich", [["voll", "Voll"], ["gestrichelt", "Gestrichelt"]], t.strich)) + schalter("flaeche", "Fläche im Farbton", t.flaeche);
  else if (t.art === "symbol") art = feld("Symbol", `<input type="search" class="ds-symsuche" placeholder="Symbol suchen"><div class="ds-symbole" data-e="name">${Object.entries(AB.SYM).map(([k, v]) => `<button data-v="${k}" class="${t.name === k ? "an" : ""}" data-such="${esc((v[0] + " " + (v[3] || "")).toLowerCase())}" data-tip="${esc(v[0])}"><svg viewBox="0 0 ${v[2] || 24} ${v[2] || 24}"><path d="${v[1]}"/></svg></button>`).join("")}</div>`);
  else if (t.art === "antwort") art = feld("Lösung aus Spalte", auswahlFeld("sp", [["", "–"], ...spaltenVon("text", "zahl")], t.sp))
    + feld("Stil", seg("stil", [["linie", "Linie"], ["kasten", "Kasten"], ["kaestchen", "Kästchen"], ["lineatur", "Lineatur"]], t.stil));
  else if (t.art === "ankreuz") { const rf = spaltenVon("rf"); art = feld("Richtig, wenn angekreuzt", rf.length ? auswahlFeld("sp", [["", "–"], ...rf], t.sp) : `<button class="knopf" data-a="rfNeu">Spalte „Stimmt“ anlegen</button>`); }
  else if (t.art === "auswahl") { const tx = spaltenVon("text", "zahl"); art = feld("Richtig", auswahlFeld("richtig", [["", "–"], ...tx], t.richtig))
    + feld("Falsch", tx.filter(([k]) => k !== t.richtig).length ? seg("falsch", tx.filter(([k]) => k !== t.richtig), t.falsch, true) : `<span class="ds-leise">Weitere Textspalten anlegen</span>`)
    + feld("Anordnung", seg("anordnung", [["neben", "Nebeneinander"], ["unter", "Untereinander"]], t.anordnung)); }
  else if (t.art === "zeichnen") art = schalter("rahmen", "Rahmen", t.rahmen !== false);
  return `<h3>${ARTNAME[t.art]}<span class="ds-h3-knoepfe"><button class="ab-ik" data-a="vorne" data-tip="Nach vorne">${svgP("M12 19V5M6 11l6-6 6 6")}</button><button class="ab-ik" data-a="hinten" data-tip="Nach hinten">${svgP("M12 5v14M6 13l6 6 6-6")}</button><button class="ab-ik" data-a="weg" data-tip="Löschen (Entf)">${svgP("M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3")}</button></span></h3>${art}${lage}`;
}
const AUSRICHTEN = [["l", "Links", "M4 4v16M8 7h10M8 13h6M8 17h12"], ["mh", "Mitte", "M12 4v16M6 7h12M8 12h8M5 17h14"], ["r", "Rechts", "M20 4v16M6 7h10M10 13h6M4 17h12"],
  ["o", "Oben", "M4 4h16M7 8v10M13 8v6M17 8v12"], ["mv", "Mitte", "M4 12h16M7 6v12M12 8v8M17 5v14"], ["u", "Unten", "M4 20h16M7 6v10M13 10v6M17 4v12"]];
function eigZeichnen() {
  const box = $(".ds-eig-inhalt", wurzel), ts = gewaehlt();
  box.innerHTML = !ts.length ? karteFelder() : ts.length === 1 ? teilFelder(ts[0])
    : `<h3>${ts.length} Teile<span class="ds-h3-knoepfe"><button class="ab-ik" data-a="weg" data-tip="Löschen (Entf)">${svgP("M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3")}</button></span></h3>${feld("Ausrichten", `<div class="ds-ausrichten">${AUSRICHTEN.map(([k, n, d]) => `<button class="ab-ik" data-a="al-${k}" data-tip="${n}">${svgP(d)}</button>`).join("")}</div>`)}`;
  wurzel.classList.toggle("einmal", F.wdh === "einmal");
}
/* Wert setzen: Karte, Format oder gewähltes Teil */
function setze(k, v) {
  if (k.startsWith("karte.")) { F.karte[k.slice(6)] = v; return; }
  if (k === "anw" || k === "wdh") { F[k] = v; return; }
  const t = gewaehlt()[0]; if (!t) return;
  if (v === "" && ["sp", "richtig"].includes(k)) delete t[k]; else t[k] = v;
  if (k === "richtig") t.falsch = (t.falsch || []).filter(x => x !== v);
}
let txSel = [0, 0];
function textEinsetzen(fn) {
  const t = gewaehlt()[0]; if (!t || t.art !== "text") return;
  const [a, b] = txSel, alt = String(t.text || ""), neu = fn(alt.slice(0, a), alt.slice(a, b), alt.slice(b));
  if (neu == null) return;
  merken(); t.text = neu.text; nurAnsicht(); eigZeichnen();
  const ta = $('textarea[data-e="text"]', wurzel); if (ta) { ta.focus(); ta.setSelectionRange(neu.pos, neu.pos); txSel = [neu.pos, neu.pos]; }
}
function spaltenWahl(knopf) {
  $(".ds-spaltenwahl")?.remove();
  if (!F.spalten.length) return;
  const r = knopf.getBoundingClientRect(), pop = document.createElement("div");
  pop.className = "ds-spaltenwahl"; pop.style.left = r.left + "px"; pop.style.top = r.bottom + 4 + "px";
  pop.innerHTML = F.spalten.filter(s0 => s0.art !== "bild").map(s0 => `<button data-l="${esc(s0.l)}">${esc(s0.l)}</button>`).join("");
  document.body.appendChild(pop);
  const zu = e => { if (!pop.contains(e.target) && e.target !== knopf) { pop.remove(); document.removeEventListener("pointerdown", zu, true); } };
  setTimeout(() => document.addEventListener("pointerdown", zu, true));
  pop.onclick = e => { const b = e.target.closest("[data-l]"); if (!b) return; pop.remove(); document.removeEventListener("pointerdown", zu, true);
    textEinsetzen((v, m, h) => ({ text: v + "[" + b.dataset.l + "]" + h, pos: v.length + b.dataset.l.length + 2 })); };
}
function ausrichten(k) {
  const ts = gewaehlt(); if (ts.length < 2) return;
  merken();
  const minX = Math.min(...ts.map(t => t.x)), maxX = Math.max(...ts.map(t => t.x + t.w)), minY = Math.min(...ts.map(t => t.y)), maxY = Math.max(...ts.map(t => t.y + t.h));
  for (const t of ts) {
    if (k === "l") t.x = minX; else if (k === "r") t.x = r1(maxX - t.w); else if (k === "mh") t.x = r1((minX + maxX) / 2 - t.w / 2);
    else if (k === "o") t.y = minY; else if (k === "u") t.y = r1(maxY - t.h); else if (k === "mv") t.y = r1((minY + maxY) / 2 - t.h / 2);
  }
  nurAnsicht();
}
function vorschlaege(inp) {
  const box = inp.parentElement.querySelector(".ds-vorschlaege"), q = inp.value.trim().toLowerCase();
  const alle = AB.bekannteSaetze?.() || [];
  const treffer = q.length < 3 ? [] : alle.filter(x => x.toLowerCase().includes(q) && x !== inp.value).slice(0, 8);
  box.hidden = !treffer.length;
  box.innerHTML = treffer.map(x => `<button data-satz="${esc(x)}">${esc(x)}</button>`).join("");
}
function eigBinden() {
  const box = $(".ds-eig-inhalt", wurzel);
  box.addEventListener("focusin", e => { if (e.target.matches("input[data-e], textarea[data-e]")) e.target.dataset.alt = "1"; });
  box.addEventListener("input", e => {
    const el = e.target.closest("[data-e]");
    if (e.target.matches(".ds-symsuche")) { const q = e.target.value.trim().toLowerCase(); $$(".ds-symbole button", box).forEach(b => b.hidden = q && !b.dataset.such.includes(q)); return; }
    if (!el || el.matches("select, [type=checkbox]")) return;
    let v = el.value;
    if (el.type === "number") { v = parseFloat(v); if (!Number.isFinite(v)) return; v = Math.max(+el.min, Math.min(+el.max, v)); if (["w", "h"].includes(el.dataset.e)) v = Math.max(el.dataset.e === "w" ? 1 : 0, v); }
    if (el.dataset.alt) { merken(); delete el.dataset.alt; }
    setze(el.dataset.e, v);
    if (el.dataset.e === "anw") vorschlaege(el);
    if (el.dataset.e === "text") txSel = [el.selectionStart, el.selectionEnd];
    buehne(); nurAnsicht();
  });
  box.addEventListener("change", e => {
    const el = e.target.closest("select[data-e], input[type=checkbox][data-e]"); if (!el) return;
    merken(); setze(el.dataset.e, el.type === "checkbox" ? el.checked : el.value); nurAnsicht(); eigZeichnen();
  });
  const merkeAuswahl = e => { if (e.target.matches?.('textarea[data-e="text"]')) txSel = [e.target.selectionStart, e.target.selectionEnd]; };
  for (const ev of ["select", "keyup", "click", "focusout"]) box.addEventListener(ev, merkeAuswahl);
  box.addEventListener("mousedown", e => { if (e.target.closest("[data-satz]")) e.preventDefault(); });
  box.addEventListener("click", e => {
    const vs = e.target.closest("[data-satz]");
    if (vs) { merken(); F.anw = vs.dataset.satz; eigZeichnen(); return; }
    const sg = e.target.closest("[data-e] [data-v]");
    if (sg) {
      const k = sg.closest("[data-e]").dataset.e, mehr = sg.closest(".mehr");
      merken();
      if (mehr) { const t = gewaehlt()[0], l = new Set(t[k] || []); l.has(sg.dataset.v) ? l.delete(sg.dataset.v) : l.add(sg.dataset.v); t[k] = F.spalten.map(s0 => s0.k).filter(x => l.has(x)); }
      else setze(k, k === "gr" ? +sg.dataset.v : sg.dataset.v);
      if (k === "wdh") inhaltZeichnen();
      return alles();
    }
    const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
    const t = gewaehlt()[0];
    if (a === "luecke") textEinsetzen((v, m, h) => m.trim() ? { text: v + "{" + m + "}" + h, pos: v.length + m.length + 2 } : null);
    else if (a === "spalte") spaltenWahl(e.target.closest("[data-a]"));
    else if (a === "bildwahl") window.ABEditor?.galerie?.(r => { if (!r?.src || !t) return; merken(); t.src = r.src; if (r.bq) t.bq = r.bq; else delete t.bq; alles(); }, true);
    else if (a === "rfNeu") { merken(); const k = neuerSchluessel(); F.spalten.push({ k, l: "Stimmt", art: "rf" }); if (t) t.sp = k; alles(); inhaltZeichnen(); }
    else if (a === "weg") loeschen();
    else if (a === "vorne" || a === "hinten") { if (!t) return; merken(); F.teile = F.teile.filter(x => x !== t); a === "vorne" ? F.teile.push(t) : F.teile.unshift(t); nurAnsicht(); }
    else if (a.startsWith("al-")) ausrichten(a.slice(3));
  });
}

/* ---------- Inhaltsliste (unten): Spalten und Einträge ---------- */
const ARTEN_SP = [["text", "Text"], ["bild", "Bild"], ["zahl", "Zahl"], ["rf", "Richtig/falsch"]];
/* Spaltenschlüssel nie wiederverwenden: alte Inhalte gespeicherter Blätter dürfen nie unter einer neuen Spalte auftauchen */
const neuerSchluessel = () => { let k; do k = "s" + uid(); while (F.spalten.some(s0 => s0.k === k)); return k; };
let listeVorher = null;
function inhaltZeichnen() {
  const box = $(".ds-inhalt", wurzel); if (!box) return;
  box.innerHTML = `<div class="ds-inhalt-kopf"><h3>Inhalte</h3><div class="ds-spalten">${F.spalten.map(s0 => `<div class="ds-spalte"><input type="text" data-spname="${esc(s0.k)}" value="${esc(s0.l)}" aria-label="Spaltenname"><select data-spart="${esc(s0.k)}" aria-label="Art der Spalte">${ARTEN_SP.map(([v, n]) => `<option value="${v}"${s0.art === v ? " selected" : ""}>${n}</option>`).join("")}</select><button data-spweg="${esc(s0.k)}" data-tip="Spalte löschen">×</button></div>`).join("")}<button class="ds-spalte-neu" data-spneu>+ Spalte</button></div><button class="knopf ds-ue-knopf" data-uebernehmen data-tip="Bildersatz oder Wortschatz in die Liste holen">Übernehmen</button></div>
    <div class="ds-inhalt-liste">${AB.fmtListeHtml(F, F.items, { aktiv: F.items.length ? Math.min(zeile, F.items.length - 1) : -1 })}</div>`;
  const liste = $("[data-fmtliste]", box);
  if (!liste) return;
  const vorher = () => { listeVorher = JSON.stringify(F); };
  ["pointerdown", "focusin", "paste"].forEach(ev => liste.addEventListener(ev, vorher, true));
  AB.fmtListeBinden(liste, F, () => ({ liste: F.items, ohne: [] }), struktur => {
    if (listeVorher) { hist.push(listeVorher); if (hist.length > 100) hist.shift(); zukunft = []; dirty = true; listeVorher = null; }
    if (struktur) inhaltZeichnen();
    nurAnsicht();
  }, { galerie: fertig => window.ABEditor?.galerie?.(fertig, true), zeile: r => { zeile = r; $$("tr[data-r]", liste).forEach(tr => tr.classList.toggle("aktiv", +tr.dataset.r === r)); zeichneKarte(); } });
}
function spalteBenutzt(s0) {
  return F.teile.some(t => (t.art === "text" && String(t.text || "").includes("[" + s0.l + "]")) || t.sp === s0.k || t.richtig === s0.k || (t.falsch || []).includes(s0.k));
}
function inhaltBinden() {
  const box = $(".ds-inhalt", wurzel);
  box.addEventListener("focusin", e => { if (e.target.matches("[data-spname]")) e.target.dataset.alt = e.target.value; });
  /* Verlassen des Namensfelds: zeigt immer den gültigen Namen (doppelte oder leere Eingaben werden nicht übernommen) */
  box.addEventListener("focusout", e => { const el = e.target; if (!el.matches?.("[data-spname]")) return; const s0 = F.spalten.find(x => x.k === el.dataset.spname); if (s0) el.value = s0.l; el.classList.remove("fehler"); });
  box.addEventListener("input", e => {
    const el = e.target.closest("input[data-spname]"); if (!el) return;
    const s0 = F.spalten.find(x => x.k === el.dataset.spname); if (!s0) return;
    /* Namen müssen eindeutig sein – [Name] im Text muss genau eine Spalte meinen */
    const doppelt = F.spalten.some(x => x !== s0 && x.l === el.value);
    el.classList.toggle("fehler", doppelt || !el.value);
    if (doppelt || !el.value) return;
    if (el.dataset.alt != null) { merken(); delete el.dataset.alt; }
    const alt = "[" + s0.l + "]", neu = "[" + el.value + "]";
    for (const t of F.teile) if (t.art === "text" && el.value) t.text = String(t.text || "").split(alt).join(neu);
    if (el.value) s0.l = el.value;
    $$("th", box)[F.spalten.indexOf(s0)].textContent = el.value;
    nurAnsicht(); if (gewaehlt().length === 1) eigZeichnen();
  });
  box.addEventListener("change", e => {
    const el = e.target.closest("select[data-spart]"); if (!el) return;
    const s0 = F.spalten.find(x => x.k === el.dataset.spart); if (!s0) return;
    merken(); s0.art = el.value; inhaltZeichnen(); alles();
  });
  box.addEventListener("click", async e => {
    const ue = e.target.closest("[data-uebernehmen]"); if (ue) return uebernahmeZeigen(ue);
    if (e.target.closest("[data-spneu]")) { merken(); let nr = F.spalten.length + 1; while (F.spalten.some(x => x.l === "Spalte " + nr)) nr++; F.spalten.push({ k: neuerSchluessel(), l: "Spalte " + nr, art: "text" }); inhaltZeichnen(); alles(); return; }
    const w = e.target.closest("[data-spweg]"); if (!w) return;
    const s0 = F.spalten.find(x => x.k === w.dataset.spweg); if (!s0) return;
    if (spalteBenutzt(s0) && !await ABFrage.frage({ titel: `Spalte „${s0.l}“ löschen?`, text: "Sie wird von Teilen der Karte benutzt." })) return;
    merken();
    for (const t of F.teile) {
      if (t.art === "text") t.text = String(t.text || "").split("[" + s0.l + "]").join(s0.l);
      if (t.sp === s0.k) delete t.sp;
      if (t.richtig === s0.k) delete t.richtig;
      if (t.falsch) t.falsch = t.falsch.filter(x => x !== s0.k);
    }
    F.spalten = F.spalten.filter(x => x !== s0);
    for (const it of F.items) delete it[s0.k];
    inhaltZeichnen(); alles();
  });
}

/* ---------- Auswahl, Hinzufügen, Löschen ---------- */
function waehle(ids) {
  sel = ids; zeichneUeber(); eigZeichnen();
  if (istHandy()) { if (ids.length) { if (wurzel.dataset.feld !== "inhalt") feldSetzen("eig"); } else if (wurzel.dataset.feld === "eig") feldSetzen(""); }
}
function neuesTeil(art, x, y) {
  $(".ds-start", wurzel)?.remove();   // Startauswahl offen: gilt als „Leer“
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
  if (istHandy()) feldSetzen("eig");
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
  if (!zug || !F) return;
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
  if (!wurzel) { zug = null; return; }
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
  if (!wurzel || $(".ab-frage")) return; // die Rückfrage hat eigene Tasten
  const imFeld = e.target.closest?.("input, textarea, select, [contenteditable]");
  const strg = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation();
    if ($(".ds-uebernahme")) return $(".ds-uebernahme").zu?.();
    if ($(".ds-mehr", wurzel)) return $(".ds-mehr", wurzel).remove();
    if ($(".ds-ablage", wurzel)) return ablageZu(); if ($(".ds-vs-bg", wurzel)) return vorschauZu(); if ($(".ds-spaltenwahl")) return $(".ds-spaltenwahl").remove();
    if (imFeld) return e.target.blur(); if (sel.length) return waehle([]); return schliessen(); }
  if ($(".ds-vs-bg, .ds-ablage, .ds-uebernahme, .ds-start", wurzel)) { if (!(strg && k === "p")) e.stopImmediatePropagation(); return; }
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
  else if (!(strg && k === "p")) e.stopImmediatePropagation();   // Portal-Kürzel (m, f, h, Strg+Pfeil …) nicht an die Seite dahinter
}

/* ---------- Öffnen und Schließen ---------- */
function geruest() {
  const gruppen = GRUPPEN.map(([n, arten]) => `<div class="ds-gruppe"><h4>${n}</h4>${arten.map(a => `<button class="ds-neu" data-neu="${a}" data-tip="${ARTNAME[a]}">${svgP(ARTIC[a])}<span>${ARTNAME[a]}</span></button>`).join("")}</div>`).join("");
  return `<div class="ds" role="dialog" aria-label="Baustein-Designer">
    <header class="ds-kopf">
      <button class="knopf leise" data-ds="zurueck">${svgP(IC.zurueck)}Zurück</button>
      <input class="ds-name" type="text" placeholder="Name des Formats" value="${esc(F.name)}" aria-label="Name des Formats">
      <span class="ds-luft"></span>
      <button class="ab-ik" data-ds="undo" data-tip="Rückgängig (Strg+Z)">${svgP(IC.undo)}</button>
      <button class="ab-ik" data-ds="redo" data-tip="Wiederholen (Strg+Y)">${svgP(IC.redo)}</button>
      <button class="ab-ik" data-ds="sichern" data-tip="Als Datei sichern">${svgP("M12 4v11M7 10l5 5 5-5M5 20h14")}</button>
      <button class="ab-ik" data-ds="laden" data-tip="Datei laden">${svgP("M12 20V9M7 14l5-5 5 5M5 4h14")}</button>
      <button class="knopf" data-ds="vorschau">Vorschau</button>
      <button class="knopf primaer" data-ds="speichern">Speichern</button>
    </header>
    <aside class="ds-teile"><button class="ds-klapp" data-ds="links" data-tip="Leiste ein-/ausklappen">${svgP(IC.links)}</button><div class="ds-teile-inhalt">${gruppen}</div></aside>
    <main class="ds-flaeche"><div class="ds-buehne"><svg class="ds-karte" xmlns="http://www.w3.org/2000/svg" fill="#16202b" stroke="none"></svg><div class="ds-ueber"></div></div></main>
    <aside class="ds-eig"><button class="ds-klapp" data-ds="rechts" data-tip="Leiste ein-/ausklappen">${svgP(IC.rechts)}</button><div class="ds-eig-inhalt"></div></aside>
    <section class="ds-inhalt"></section>
    <nav class="ds-daumen" aria-label="Werkzeuge">
      <button data-daumen="teile">${svgP("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7")}<span>Teile</span></button>
      <button data-daumen="eig">${svgP("M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4")}<span>Eigenschaften</span></button>
      <button data-daumen="inhalt">${svgP("M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14")}<span>Inhalte</span></button>
      <button data-daumen="vorschau">${svgP("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6")}<span>Vorschau</span></button>
      <button data-daumen="mehr">${svgP("M5 12h.01M12 12h.01M19 12h.01")}<span>Mehr</span></button>
    </nav>
  </div>`;
}
/* ---------- Start: leer oder aus einer Vorlage ---------- */
function vorlageSvg(fmt0) {
  /* breite Karten (z. B. ganze Zeile) nur waagerecht auf 100 mm stauchen – sonst wäre die Schrift in der Kachel unlesbar klein */
  const f = AB.formatNormal(fmt0), k = Math.min(1, 100 / f.karte.w);
  if (k < 1) { f.karte.w = 100; f.teile = f.teile.map(t => ({ ...t, x: t.x * k, w: t.w * k })); }
  const c = { ...ctx(), w: f.karte.w };
  const it = Object.fromEntries(f.spalten.filter(s0 => s0.art === "text" || s0.art === "zahl").map(s0 => [s0.k, s0.l]));
  let svg = AB.formatRahmen(f, 1, { farbe: true });
  for (const t of f.teile) { try { svg += t.art === "bild" ? `<rect x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="1.5" fill="#eef0ea"/>` : AB.teilZeichnen(t, f, it, c, 1, { farbe: true }); } catch { } }
  return `<svg viewBox="-1 -1 ${f.karte.w + 2} ${f.karte.h + 2}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}
function startZeigen() {
  const ks = [`<button class="ds-start-k leer" data-vorlage="leer"><span class="ds-start-bild">${svgP("M12 6v12M6 12h12")}</span><b>Leer</b></button>`,
    ...(AB.FORMAT_VORLAGEN || []).map(v => `<button class="ds-start-k" data-vorlage="${v.id}"><span class="ds-start-bild">${vorlageSvg(v.fmt)}</span><b>${esc(v.name)}</b></button>`)];
  $(".ds-flaeche", wurzel).insertAdjacentHTML("beforeend", `<div class="ds-start"><div class="ds-start-raster">${ks.join("")}</div></div>`);
  $(".ds-start", wurzel).addEventListener("click", e => {
    const k = e.target.closest("[data-vorlage]"); if (!k) return;
    const v = (AB.FORMAT_VORLAGEN || []).find(x => x.id === k.dataset.vorlage);
    if (v) { merken(); dirty = false; F = formatLaden(v.fmt); F.id = uid(); F.v = 0; }
    $(".ds-start", wurzel).remove(); zeile = 0;
    zoomAnpassen(); alles(); inhaltZeichnen();
  });
}

/* Größenklassen wie im Editor: Handy ≤ 700 px, Tablet bis 1100 px, Touch bei grobem Zeiger */
function klassenSetzen() {
  if (!wurzel) return;
  const w = innerWidth;
  const warHandy = wurzel.classList.contains("handy"), warTablet = wurzel.classList.contains("tablet");
  wurzel.classList.toggle("handy", w <= 700);
  wurzel.classList.toggle("tablet", w > 700 && w <= 1100);
  wurzel.classList.toggle("touch", matchMedia("(hover: none), (pointer: coarse)").matches);
  // beim Drehen schwebende Menüs schließen – sie hängen an Knöpfen, die es im anderen Aufbau nicht mehr gibt
  if (warHandy !== wurzel.classList.contains("handy") || warTablet !== wurzel.classList.contains("tablet")) { $(".ds-mehr", wurzel)?.remove(); $(".ds-uebernahme", wurzel)?.zu?.(); }
}
let groesseRO = null;
function oeffnen(fmt) {
  if (wurzel) schliessen(true);
  F = formatLaden(fmt); sel = []; hist = []; zukunft = []; dirty = false; zeile = 0;
  document.body.insertAdjacentHTML("beforeend", geruest());
  wurzel = $(".ds");
  klassenSetzen(); addEventListener("resize", klassenSetzen);
  oeffnenBinden();
  oeffnenRest(fmt);
}
function oeffnenBinden() {
  $(".ds-kopf", wurzel).addEventListener("click", e => kopfAktion(e.target.closest("[data-ds]")?.dataset.ds));
  $(".ds-daumen", wurzel).addEventListener("click", e => {
    const d = e.target.closest("[data-daumen]")?.dataset.daumen; if (!d) return;
    if (d === "vorschau") { feldSetzen(""); return vorschau(); }
    if (d === "mehr") return mehrZeigen(e.target.closest("[data-daumen]"));
    feldSetzen(wurzel.dataset.feld === d ? "" : d);
  });
}
function kopfAktion(a) {
  $(".ds-mehr", wurzel)?.remove();
  if (a === "zurueck") schliessen();
    else if (a === "undo") zurueck();
    else if (a === "redo") vor();
    else if (a === "sichern") dateiSichern();
    else if (a === "laden") dateiLaden();
    else if (a === "vorschau") vorschau();
  else if (a === "speichern") speichern();
}
/* ---------- Handy: ein Feld von unten (Teile, Eigenschaften oder Inhalte) ---------- */
const istHandy = () => !!wurzel?.classList.contains("handy");
function feldSetzen(f) {
  if (!wurzel) return;
  if (f) wurzel.dataset.feld = f; else delete wurzel.dataset.feld;
  $$(".ds-daumen [data-daumen]", wurzel).forEach(b => b.classList.toggle("an", b.dataset.daumen === f));
  $(".ds-mehr", wurzel)?.remove();
}
function mehrZeigen(knopf) {
  if ($(".ds-mehr", wurzel)) return $(".ds-mehr", wurzel).remove();
  const r = knopf.getBoundingClientRect();
  wurzel.insertAdjacentHTML("beforeend", `<div class="ds-mehr" style="right:8px;bottom:${innerHeight - r.top + 6}px">
    <button data-ds="redo"${zukunft.length ? "" : " disabled"}>${svgP(IC.redo)}Wiederholen</button>
    <button data-ds="sichern">${svgP("M12 4v11M7 10l5 5 5-5M5 20h14")}Als Datei sichern</button>
    <button data-ds="laden">${svgP("M12 20V9M7 14l5-5 5 5M5 4h14")}Datei laden</button></div>`);
  const m = $(".ds-mehr", wurzel);
  m.addEventListener("click", e => { const a = e.target.closest("[data-ds]")?.dataset.ds; if (a) kopfAktion(a); });
  const aussen = ev => { if (!m.isConnected) return document.removeEventListener("pointerdown", aussen, true); if (!m.contains(ev.target) && !ev.target.closest('[data-daumen="mehr"]')) { m.remove(); document.removeEventListener("pointerdown", aussen, true); } };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
}
function oeffnenRest(fmt) {
  $(".ds-name", wurzel).addEventListener("input", e => { if (!e.target.dataset.alt) { merken(); e.target.dataset.alt = "1"; knoepfe(); } F.name = e.target.value; });
  $(".ds-name", wurzel).addEventListener("blur", e => delete e.target.dataset.alt);
  wurzel.addEventListener("click", e => {
    const k = e.target.closest(".ds-klapp"); if (!k) return;
    wurzel.classList.toggle(k.dataset.ds === "links" ? "links-zu" : "rechts-zu");
    requestAnimationFrame(zoomAnpassen);
  });
  $(".ds-teile", wurzel).addEventListener("pointerdown", leisteStart);
  $(".ds-flaeche", wurzel).addEventListener("pointerdown", zugStart);
  eigBinden(); inhaltBinden(); inhaltZeichnen();
  AB.bekannteSaetze?.();
  window.addEventListener("keydown", taste, true);
  groesseRO = new ResizeObserver(() => zoomAnpassen()); groesseRO.observe($(".ds-flaeche", wurzel));
  zoomAnpassen(); alles();
  if (!fmt) startZeigen();
}
function schliessen(ohneFrage) {
  if (!wurzel) return;
  if (!ohneFrage && dirty) { ABFrage.frage({ titel: "Änderungen verwerfen?", text: "Sie sind noch nicht gespeichert.", ja: "Verwerfen" }).then(ok => { if (ok) schliessen(true); }); return; }
  groesseRO?.disconnect(); window.removeEventListener("keydown", taste, true); removeEventListener("resize", klassenSetzen);
  document.removeEventListener("pointermove", zugBewegen); document.removeEventListener("pointerup", zugEnde); zug = null;
  wurzel.remove(); wurzel = null; F = null;
}
/* ---------- Übernehmen: Bildersätze und Wortschätze in die Inhaltsliste ---------- */
/* Spalte mit diesem Namen und dieser Art suchen, sonst anlegen */
function spalteFuer(l, art) {
  let s0 = F.spalten.find(x => x.l === l && x.art === art);
  if (!s0) { let name = l, n = 2; while (F.spalten.some(x => x.l === name)) name = l + " " + n++; s0 = { k: neuerSchluessel(), l: name, art }; F.spalten.push(s0); }
  return s0.k;
}
function bildsatzUebernehmen(id) {
  const st = AB.bildsaetze?.[id]; if (!st) return;
  merken();
  const kb = spalteFuer("Bild", "bild"), kw = spalteFuer("Wort", "text");
  const ka = st.items.some(i => i.a) ? spalteFuer("Artikel", "text") : null, kz = st.items.some(i => i.z) ? spalteFuer("Wofür", "text") : null;
  for (const i of st.items) {
    const it = { [kb]: st.ordner + i.f + (st.endung || ".webp"), [kw]: i.w || "" };
    if (ka) it[ka] = i.a || ""; if (kz) it[kz] = i.z || "";
    F.items.push(it);
  }
}
function wortschatzUebernehmen(id) {
  const t = AB.WORT?.themen?.[id]; if (!t) return;
  merken();
  const kw = spalteFuer("Wort", "text"), kh = t.paare.some(p => p.h) ? spalteFuer("Hinweis", "text") : null;
  for (const p of t.paare) { const it = { [kw]: p.w }; if (kh) it[kh] = p.h || ""; F.items.push(it); }
}
function uebernahmeZeigen(knopf) {
  if ($(".ds-uebernahme")) return $(".ds-uebernahme").zu?.();
  const satzGr = new Map();
  for (const [id, st] of Object.entries(AB.bildsaetze || {})) { if (AB.bildsatzAus?.(id, st)) continue; const g = st.kat || "Weitere"; if (!satzGr.has(g)) satzGr.set(g, []); satzGr.get(g).push(`<button data-satz="${esc(id)}" data-such="${esc((st.name + " " + g).toLowerCase())}">${esc(st.name)}<small>${st.items.length} Bilder</small></button>`); }
  const wortGr = (AB.WORT?.gruppen || []).map(g => [g.name, g.themen.filter(t => !t.q || !AB.quelleAus?.(t.q)).map(t => `<button data-wort="${esc(t.id)}" data-such="${esc((t.name + " " + g.name).toLowerCase())}">${esc(t.name)}<small>${t.paare.length} Wörter</small></button>`)]);
  const gruppe = ([n, ks]) => `<div class="ds-ue-gruppe"><button class="ds-ue-kopf">${esc(n)}<small>${ks.length}</small></button><div class="ds-ue-inhalt">${ks.join("")}</div></div>`;
  const r = knopf.getBoundingClientRect(), pop = document.createElement("div");
  pop.className = "ds-uebernahme";
  pop.style.right = Math.max(8, innerWidth - r.right) + "px"; pop.style.bottom = Math.max(8, innerHeight - r.top + 6) + "px";
  pop.style.maxHeight = Math.max(160, Math.min(520, r.top - 14)) + "px";   // nie über den oberen Rand hinaus
  pop.innerHTML = `<input type="search" placeholder="Bildersatz oder Wortschatz suchen" aria-label="Suchen"><div class="ds-ue-liste">
    <h4>Bildersätze</h4>${[...satzGr].map(gruppe).join("")}<h4>Wortschätze</h4>${wortGr.map(gruppe).join("")}</div>`;
  wurzel.appendChild(pop);
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!pop.contains(e.target) && !e.target.closest("[data-uebernehmen]")) zu(); };
  pop.zu = zu;
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
  const such = $("input", pop);
  such.addEventListener("input", () => {
    const q = such.value.trim().toLowerCase();
    $$(".ds-ue-gruppe", pop).forEach(g => {
      let n = 0; $$("[data-such]", g).forEach(b => { const ok = !q || b.dataset.such.includes(q); b.hidden = !ok; n += ok; });
      g.hidden = !!q && !n; g.classList.toggle("treffer", !!q && n > 0);
    });
  });
  pop.addEventListener("click", e => {
    const k = e.target.closest(".ds-ue-kopf"); if (k) return k.parentElement.classList.toggle("offen");
    const b = e.target.closest("[data-satz], [data-wort]"); if (!b) return;
    b.dataset.satz ? bildsatzUebernehmen(b.dataset.satz) : wortschatzUebernehmen(b.dataset.wort);
    zu(); inhaltZeichnen(); alles();
  });
  if (matchMedia("(hover: hover)").matches) such.focus();
}

/* ---------- Datei: Format sichern und laden ---------- */
const DATEI_ART = "lernplattform-format";
function dateiSichern() {
  const { v, ...format } = JSON.parse(JSON.stringify(F));
  const blob = new Blob([JSON.stringify({ art: DATEI_ART, version: 1, format }, null, 1)], { type: "application/json" });
  const name = (F.name || "").replace(/[^\p{L}\p{N} ._-]/gu, "").trim() || "Format";
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name + ".format.json";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function dateiLaden() {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
  inp.onchange = async () => {
    const datei = inp.files?.[0]; if (!datei) return;
    let d = null; try { d = JSON.parse(await datei.text()); } catch { }
    if (!d || d.art !== DATEI_ART || !d.format || typeof d.format !== "object") return meldung("Keine Formatdatei");
    let f; try { f = formatLaden(LPPruefen.inhalt(d.format)); } catch { return meldung("Keine Formatdatei"); }
    merken();
    if (AB.formatHolen?.(f.id)) f.id = uid();   // vorhandenes Format nie überschreiben
    f.v = 0; F = f; sel = []; zeile = 0;
    $(".ds-start", wurzel)?.remove();
    $(".ds-name", wurzel).value = F.name;
    zoomAnpassen(); alles(); inhaltZeichnen(); meldung("Geladen");
  };
  inp.click();
}

/* ---------- Vorschau: der Baustein so, wie er auf dem Blatt steht ---------- */
const BREITEN = [["1", "Ganz"], ["0.75", "¾"], ["0.5", "½"], ["0.333", "⅓"], ["0.25", "¼"]];
let vs = { fr: "1", loes: false, lh: false }, vsMass = null;
function blattS() { const d = window.ABSpeicher?.aktuell?.(); return { schrift: "grundschrift", groesse: 15, lin: "2", ...(d?.s || {}) }; }
function vorschauZeichnen() {
  const box = $(".ds-vs-blatt", wurzel); if (!box) return;
  const s0 = blattS(), sDoc = { ...s0, ...(vs.lh ? { lh: { boegen: true, farbe: true, anw: true }, lhAb: "1" } : { lh: null }) };
  const cw = AB.masse(s0).W - 2 * (s0.rand ?? 14), fr = +vs.fr, w = fr === 1 ? cw : (cw + 4) * fr - 4;
  const b = { id: "ds-vorschau", ...AB.formatBaustein(AB.formatNormal(F)), bf: fr };
  const doc = { s: sDoc, bs: [b] }, c = AB.ctxBaustein(AB.ctxBasis(doc, vs.loes), b, w);
  let r = null; try { r = AB.rendere(b, c, 1); } catch (e) { console.warn(e); }
  const fz = AB.formatZeichnen(AB.formatNormal(F), b.items, { ...c, w }, {});
  vsMass = { w, sp: fz.sp, s: fz.s };
  const zv = Math.min(4, (box.clientWidth - 48) / cw), h = Math.max(20, r?.h || 20);
  box.innerHTML = `<div class="ds-vs-seite" style="width:${cw * zv}px"><div class="ds-vs-spalte" style="width:${w * zv}px"></div><svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${cw + 2} ${h + 2}" style="width:${(cw + 2) * zv}px;height:${(h + 2) * zv}px" fill="#16202b" stroke="none">${r?.svg || ""}</svg></div>`;
}
function vorschau() {
  if ($(".ds-vs-bg", wurzel)) return vorschauZu();
  wurzel.insertAdjacentHTML("beforeend", `<div class="ds-vs-bg"><div class="ds-vs" role="dialog" aria-label="Vorschau">
    <div class="ds-vs-kopf"><h3>Vorschau</h3><div class="ds-seg" data-vs="breite">${BREITEN.map(([v, n]) => `<button data-v="${v}" class="${vs.fr === v ? "an" : ""}" data-tip="${v === "1" ? "Ganze Breite" : n + " Breite"}">${n}</button>`).join("")}</div>
      <label class="ds-schalter"><input type="checkbox" data-vs="loes"${vs.loes ? " checked" : ""}><span></span>Lösung</label>
      <label class="ds-schalter"><input type="checkbox" data-vs="lh"${vs.lh ? " checked" : ""}><span></span>Lesehilfe</label>
      <button class="ab-ik" data-vs="zu" data-tip="Schließen (Esc)">${svgP("M6 6l12 12M18 6L6 18")}</button></div>
    <div class="ds-vs-blatt"></div></div></div>`);
  const bg = $(".ds-vs-bg", wurzel);
  bg.addEventListener("click", e => {
    if (e.target === bg || e.target.closest('[data-vs="zu"]')) return vorschauZu();
    const b = e.target.closest('[data-vs="breite"] button'); if (b) { vs.fr = b.dataset.v; $$('[data-vs="breite"] button', bg).forEach(x => x.classList.toggle("an", x === b)); vorschauZeichnen(); }
  });
  bg.addEventListener("change", e => { const k = e.target.dataset.vs; if (k) { vs[k] = e.target.checked; vorschauZeichnen(); } });
  vorschauZeichnen();
}
const vorschauZu = () => $(".ds-vs-bg", wurzel)?.remove();

/* ---------- Speichern: Name, Fach, Bereich, Klasse ---------- */
function bereichOptionen(fach, wert) {
  const ber = window.ABEditor?.bereicheVon?.(fach) || [];
  const w = ber.includes(wert) ? wert : "";
  return [...ber.map(b => [b, b]), ["", "Eigene Formate"]].map(([v, n]) => `<option value="${esc(v)}"${v === w ? " selected" : ""}>${esc(n)}</option>`).join("");
}
function speichern() {
  if ($(".ds-ablage", wurzel)) return ablageZu();
  const faecher = (AB.KAT || []).filter(([k]) => k !== "portal");
  const kn = $('[data-ds="speichern"]', wurzel), r = kn.getBoundingClientRect();
  wurzel.insertAdjacentHTML("beforeend", `<div class="ds-ablage" role="dialog" aria-label="Speichern" style="top:${r.bottom + 8}px;right:${innerWidth - r.right}px">
    <label class="ds-feld"><span class="ds-lab">Name</span><input type="text" data-ab="name" value="${esc(F.name)}" placeholder="Name des Formats"></label>
    <label class="ds-feld"><span class="ds-lab">Fach</span><select data-ab="fach">${faecher.map(([k, n]) => `<option value="${k}"${F.fach === k ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
    <label class="ds-feld"><span class="ds-lab">Bereich</span><select data-ab="bereich">${bereichOptionen(F.fach, F.bereich)}</select></label>
    <div class="ds-feld"><span class="ds-lab">Klasse</span>${seg("kl", [["", "–"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], F.kl).replace('data-e="kl"', 'data-ab="kl"')}</div>
    <button class="knopf primaer" data-ab="ok">Speichern</button></div>`);
  const dlg = $(".ds-ablage", wurzel), name = $('[data-ab="name"]', dlg), ok = $('[data-ab="ok"]', dlg);
  let kl = F.kl;
  const pruefe = () => { ok.disabled = !name.value.trim(); };
  name.addEventListener("input", pruefe); pruefe();
  name.addEventListener("keydown", e => { if (e.key === "Enter" && !ok.disabled) ok.click(); });
  $('[data-ab="fach"]', dlg).addEventListener("change", e => { $('[data-ab="bereich"]', dlg).innerHTML = bereichOptionen(e.target.value, ""); });
  dlg.addEventListener("click", async e => {
    const k = e.target.closest('[data-ab="kl"] button'); if (k) { kl = k.dataset.v; $$('[data-ab="kl"] button', dlg).forEach(x => x.classList.toggle("an", x === k)); return; }
    if (e.target.closest('[data-ab="ok"]') && !ok.disabled) {
      F.name = name.value.trim(); F.fach = $('[data-ab="fach"]', dlg).value; F.bereich = $('[data-ab="bereich"]', dlg).value; F.kl = kl;
      const alt = AB.formatHolen?.(F.id); F.v = (+alt?.v || 0) + 1;
      await ABSpeicher.eigenesSpeichern({ art: "format", ...JSON.parse(JSON.stringify(F)) });
      dirty = false; ablageZu(); $(".ds-name", wurzel).value = F.name;
      window.ABEditor?.bibNeu?.();
      meldung("Gespeichert");
    }
  });
  setTimeout(() => (name.value ? $('[data-ab="ok"]', dlg) : name).focus());
  const aussen = ev => { if (!dlg.isConnected) return document.removeEventListener("pointerdown", aussen, true); if (!dlg.contains(ev.target) && !ev.target.closest('[data-ds="speichern"]')) ablageZu(); };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
}
const ablageZu = () => $(".ds-ablage", wurzel)?.remove();
function meldung(t) {
  const m = document.createElement("div"); m.className = "ds-meldung"; m.textContent = t; wurzel.appendChild(m);
  setTimeout(() => m.classList.add("weg"), 1400); setTimeout(() => m.remove(), 1900);
}

return {
  oeffnen, schliessen,
  zustand: () => F && JSON.parse(JSON.stringify(F)),
  zoom: () => Z,
  auswahl: () => [...sel],
  vorschauMass: () => vsMass,
};
})();
