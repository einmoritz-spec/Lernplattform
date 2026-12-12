/* Arbeitsblatt – Editor */
window.ABEditor = (() => {
"use strict";
const { B, KAT, LINEATUR, SYM, FAM_NAME, uid, x: esc, layout, seiteSvg, BRUCH, bruch, ABSTAND } = AB;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const lsGet = (k, d) => { try { const v = localStorage.getItem("gsp." + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem("gsp." + k, JSON.stringify(v)); } catch {} };

const IC = {
  rueck: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
  vor: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>',
  auge: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  teilen: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
  sichern: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  laden: '<svg viewBox="0 0 24 24"><path d="M12 15V4M7 9l5-5 5 5M5 20h14"/></svg>',
  pdf: '<svg viewBox="0 0 24 24"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-6h8v6"/></svg>',
  word: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/><path d="M8.5 12l1.5 6 2-4.5 2 4.5 1.5-6"/></svg>',
  druck: '<svg viewBox="0 0 24 24"><path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><path d="M6 14h12v7H6z"/></svg>',
  leeren: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  hoch: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  runter: '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  kopie: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  muell: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  links: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  rechts: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  wuerfel: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/></svg>',
  frei: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>',
  pfeil: '<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg>',
  alle: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
};

let app = null, doc = null, wahl = null, wahlFrei = null, zeigeLoes = false, geteilt = false;
let L = null, k = 3.2;
const hist = new Map();
let letzterPush = 0, renderGeplant = false, tastenAn = false;
const bibOffen = new Set(lsGet("abBibOffen", []));
let bibZu = lsGet("abBibZu", false), eigZu = lsGet("abEigZu", false);

/* ---------- Verlauf ---------- */
const H = () => { if (!hist.has(doc.id)) hist.set(doc.id, { u: [], r: [] }); return hist.get(doc.id); };
function merken(zusammen) {
  const h = H(), jetzt = Date.now();
  if (zusammen && jetzt - letzterPush < 900) return;
  letzterPush = jetzt;
  h.u.push(JSON.stringify(doc)); if (h.u.length > 120) h.u.shift(); h.r = [];
}
function rueck() { const h = H(); if (!h.u.length) return; h.r.push(JSON.stringify(doc)); ersetze(JSON.parse(h.u.pop())); }
function vor() { const h = H(); if (!h.r.length) return; h.u.push(JSON.stringify(doc)); ersetze(JSON.parse(h.r.pop())); }
function ersetze(neu) { Object.keys(doc).forEach(k => delete doc[k]); Object.assign(doc, neu); if (wahl && !doc.bs.find(b => b.id === wahl)) wahl = null; geaendert(true); }

function geaendert(panel) {
  ABSpeicher.speichere(doc);
  app.zaehler?.();
  planeRender();
  if (panel) zeigeEig();
  leisteZustand();
}
function planeRender() { if (renderGeplant) return; renderGeplant = true; requestAnimationFrame(() => { renderGeplant = false; zeichne(); }); }

/* ---------- Bausteine ---------- */
function neuerBaustein(typ) {
  const def = B[typ];
  const b = { id: uid(), typ, br: "1", ...(def.neu ? JSON.parse(JSON.stringify(def.neu())) : {}) };
  // Voreinstellung der Klassenstufe des Blatts (Zahlenraum usw.)
  const kv = doc?.s?.klasse && AB.klassenVorgabe ? AB.klassenVorgabe(typ, doc.s.klasse) : null;
  if (kv) Object.assign(b, kv);
  if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw;
  if (def.gen) def.gen(b);
  return b;
}
function einfuegen(b, index) {
  merken();
  if (index == null) { const i = doc.bs.findIndex(x => x.id === wahl); index = i < 0 ? doc.bs.length : i + 1; }
  doc.bs.splice(index, 0, b); wahl = b.id; wahlFrei = null;
  geaendert(true);
  requestAnimationFrame(() => requestAnimationFrame(() => $(`.ab-bs[data-id="${b.id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" })));
}
const idx = id => doc.bs.findIndex(b => b.id === id);
function verschiebe(id, d) { const i = idx(id), j = i + d; if (i < 0 || j < 0 || j >= doc.bs.length) return; merken(); [doc.bs[i], doc.bs[j]] = [doc.bs[j], doc.bs[i]]; geaendert(false); }
function dupliziere(id) { const i = idx(id); if (i < 0) return; const b = JSON.parse(JSON.stringify(doc.bs[i])); b.id = uid(); delete b.ref; einfuegen(b, i + 1); }
function entferne(id) { const i = idx(id); if (i < 0) return; merken(); doc.bs.splice(i, 1); wahl = doc.bs[Math.min(i, doc.bs.length - 1)]?.id || null; geaendert(true); }

/* ---------- Grundgerüst ---------- */
async function zeige(a, teil) {
  app = a;
  await ABSpeicher.init();
  await AB.schriftenLaden();
  geteilt = false;
  if (teil?.[0] === "alle") { zeigeBrowser(); return; }
  if (teil?.[0] === "teilen" && teil[1]) { await teilenOeffnen(teil[1]); geteilt = true; }
  else if (teil?.[0] && ABSpeicher.holen(teil[0])) ABSpeicher.setze(teil[0]);
  doc = ABSpeicher.aktuell();
  migrieren(doc);
  if (!geteilt) { doc.geoeffnet = Date.now(); ABSpeicher.speichere(doc); }
  if (wahl && !doc.bs.find(b => b.id === wahl)) wahl = null;
  document.body.classList.toggle("ab-geteilt", geteilt);
  document.body.classList.add("ab-modus");
  app.kopf("");
  baueLeiste();
  const h = app.haupt();
  h.innerHTML = `<div class="ab-editor ${bibZu ? "bib-zu" : ""} ${eigZu ? "eig-zu" : ""}" id="abEditor">
    <aside class="ab-bib" id="abBib"></aside>
    <div class="ab-mitte" id="abMitte"><div class="ab-seiten" id="abSeiten"></div></div>
    <aside class="ab-eig" id="abEig"></aside></div>`;
  baueBib(); zeigeEig(); zeichne();
  binden();
}
function weg() {
  if (tastenAn) { document.removeEventListener("keydown", tasten, true); window.removeEventListener("resize", planeRender); document.removeEventListener("mousemove", kopfMaus); tastenAn = false; }
  document.body.classList.remove("ab-geteilt", "ab-modus", "kopf-zeigen");
}
function migrieren(d) { // ältere Einträge (z, Lineatur „Blatt“) bleiben gültig
  d.frei ||= []; d.s.kopf ||= { name: true, datum: true };
  for (const b of d.bs) if (!b.id) b.id = uid();
}

/* ---------- Unterleiste: Blätter + Werkzeuge ---------- */
function baueLeiste() {
  const zuletzt = ABSpeicher.liste().slice().sort((a, b) => (b.geoeffnet || b.geaendert || 0) - (a.geoeffnet || a.geaendert || 0)).slice(0, 5).sort((a, b) => (a.erstellt || 0) - (b.erstellt || 0));
  const chips = geteilt ? "" : `<a href="#/arbeitsblatt/alle" class="ab-plus ab-alle" data-tip="Alle Blätter">${IC.alle}</a>` + zuletzt.map(d => `<a href="#/arbeitsblatt/${d.id}" class="ul-l ${d.id === doc.id ? "aktiv" : ""}">${esc(d.name || "Arbeitsblatt")}</a>`).join("")
    + `<button class="ab-plus" id="abNeu" data-tip="Neues Blatt">${IC.plus}</button>`;
  const k = (id, ic, tip) => `<button class="ab-ik" id="${id}" data-tip="${tip}">${ic}</button>`;
  app.unterleiste(`${chips}<div class="rechts ab-werkzeuge">
    ${geteilt ? "" : k("abRueck", IC.rueck, "Rückgängig (Strg+Z)") + k("abVor", IC.vor, "Wiederholen (Strg+Y)") + `<span class="ab-trenn"></span>`}
    ${k("abLoes", IC.auge, "Lösungen zeigen")}
    <span class="ab-trenn"></span>
    ${geteilt ? "" : k("abLeeren", IC.leeren, "Blatt leeren") + k("abTeilen", IC.teilen, "Link teilen")}
    ${k("abSichern", IC.sichern, "Als Datei sichern")}${geteilt ? "" : k("abLaden", IC.laden, "Datei laden")}
    <span class="ab-trenn"></span>
    ${k("abWord", IC.word, "Word")}${k("abPdf", IC.pdf, "PDF")}${k("abDruck", IC.druck, "Drucken")}</div>`);
  leisteZustand();
}
function leisteZustand() {
  const h = doc && hist.get(doc.id);
  $("#abRueck")?.classList.toggle("aus", !h?.u.length);
  $("#abVor")?.classList.toggle("aus", !h?.r.length);
  $("#abLoes")?.classList.toggle("an", zeigeLoes);
}

/* ---------- Bibliothek ---------- */
function baueBib() {
  const bib = $("#abBib");
  const gruppen = KAT.map(([k, n]) => [k, n, Object.values(B).filter(d => d.kat === k && !d.versteckt)]).filter(g => g[2].length);
  bib.innerHTML = `<div class="ab-bib-kopf"><div class="ab-bib-suche">${IC.suche}<input type="search" id="abBibSuche" placeholder="Baustein suchen"></div><button class="ab-zuklapp" data-tip="Einklappen">${IC.links}</button></div>
    <button class="ab-aufklapp" data-tip="Bausteine">${IC.rechts}</button>
    <div class="ab-bib-liste">${gruppen.map(([k, n, ds]) => `<div class="ab-kat ${bibOffen.has(k) ? "offen" : ""}" data-kat="${k}"><button class="ab-kat-kopf">${IC.pfeil}${esc(n)}<span>${ds.length}</span></button>
      <div class="ab-kat-inhalt">${ds.map(d => `<button class="ab-bib-el" data-typ="${d.typ}" data-such="${esc((d.name + " " + (d.such || "")).toLowerCase())}"><svg viewBox="0 0 24 24"><path d="${d.ic || "M5 5h14v14H5z"}"/></svg>${esc(d.name)}</button>`).join("")}</div></div>`).join("")}</div>`;
  $("#abBibSuche").oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    $$(".ab-bib-el", bib).forEach(el => el.hidden = q && !el.dataset.such.includes(q));
    $$(".ab-kat", bib).forEach(k => { k.classList.toggle("treffer", !!q); k.hidden = q && !$$(".ab-bib-el:not([hidden])", k).length; });
  };
  bib.onclick = e => {
    const kk = e.target.closest(".ab-kat-kopf");
    if (kk) { const kat = kk.parentElement; kat.classList.toggle("offen"); kat.classList.contains("offen") ? bibOffen.add(kat.dataset.kat) : bibOffen.delete(kat.dataset.kat); lsSet("abBibOffen", [...bibOffen]); return; }
    if (e.target.closest(".ab-zuklapp, .ab-aufklapp")) { bibZu = !bibZu; lsSet("abBibZu", bibZu); $("#abEditor").classList.toggle("bib-zu", bibZu); planeRender(); }
  };
  $$(".ab-bib-el", bib).forEach(el => el.onpointerdown = ev => ziehStart(ev, { neu: el.dataset.typ, el }));
}

/* ---------- Seiten zeichnen ---------- */
function zeichne() {
  if (!doc || !$("#abSeiten")) return;
  L = layout(doc, { loes: zeigeLoes });
  const mitte = $("#abMitte");
  k = Math.max(1.5, Math.min(4.3, (mitte.clientWidth - 56) / L.W));
  const box = $("#abSeiten");
  box.style.setProperty("--k", k);
  const pct = (v, g) => (v / g * 100) + "%";
  box.innerHTML = L.seiten.map(p => `<div class="ab-seite" data-seite="${p.nr}" style="width:${L.W * k}px;height:${L.H * k}px">${seiteSvg(L, p, doc, { id: "e" })}
    ${lochMarken(p)}<div class="ab-treffer">${p.nr === 0 && L.kopf.h ? `<div class="ab-bs ab-kopfwahl ${wahl === "#kopf" ? "gewaehlt" : ""}" data-kopf="1" style="left:${pct(L.m + p.dx, L.W)};top:${pct(L.m + p.dy, L.H)};width:${pct(L.cw, L.W)};height:${pct(L.kopf.h + .5, L.H)}">${wahl === "#kopf" && !geteilt ? `<div class="ab-bs-wz"><span class="ab-bs-name">Kopf</span><button data-k="hoch" data-tip="Linie höher (↑)">${IC.hoch}</button><button data-k="runter" data-tip="Linie tiefer (↓)">${IC.runter}</button><button data-k="linie" data-tip="${doc.s.kopfLinie === false ? "Linie zeigen" : "Linie entfernen (Entf)"}">${doc.s.kopfLinie === false ? IC.plus : IC.muell}</button></div>` : ""}</div>` : ""}${p.stuecke.map(st => {
      const def = B[st.b.typ];
      const h = st.umbruch ? 0 : Math.max(st.h, 4);
      return `<div class="ab-bs ${st.b.id === wahl ? "gewaehlt" : ""} ${st.umbruch ? "umbruch" : ""} ${st.off > 0 ? "fortsetzung" : ""}" data-id="${st.b.id}" style="left:${pct(st.x, L.W)};top:${pct(st.y, L.H)};width:${pct(st.w, L.W)};height:${st.umbruch ? "0" : pct(h, L.H)}">${st.umbruch ? `<span class="ab-umbruch">Seitenumbruch</span>` : ""}
        ${!st.umbruch && !geteilt ? zonenHtml(st) : ""}
        ${!geteilt && !st.off && def?.warnung?.(st.b) ? `<span class="ab-bs-warn">${esc(def.warnung(st.b))}</span>` : ""}
        ${st.b.id === wahl && !st.umbruch && !geteilt ? griffe(st.b) : ""}
        ${st.b.id === wahl && !geteilt && st.r.zieh && st.off + st.h >= st.ganz - .01 ? `<span class="ab-unten" data-tip="Ziehen für mehr oder weniger Zeilen"></span>` : ""}
        ${st.b.id === wahl && !st.off && !geteilt ? `<div class="ab-bs-wz"><span class="ab-bs-name">${esc(def?.name || "")}</span><button data-a="hoch" data-tip="Nach oben (Alt+↑)">${IC.hoch}</button><button data-a="runter" data-tip="Nach unten (Alt+↓)">${IC.runter}</button><button data-a="kopie" data-tip="Duplizieren (Strg+D)">${IC.kopie}</button><button data-a="weg" data-tip="Löschen (Entf)">${IC.muell}</button></div>` : ""}</div>`;
    }).join("")}
    ${(doc.frei || []).filter(f => (f.seite || 0) === p.nr).map(f => `<div class="ab-frei ${f.id === wahlFrei ? "gewaehlt" : ""}" data-frei="${f.id}" style="left:${pct(f.x, L.W)};top:${pct(f.y, L.H)};width:${pct(f.w, L.W)};height:${pct(f.w * (f.ratio || .75), L.H)}"><span class="ab-griff"></span></div>`).join("")}
    </div></div>`).join("") + (doc.bs.length || geteilt ? "" : `<div class="ab-leer-hinweis" style="width:${L.W * k}px">Bausteine links anklicken oder auf das Blatt ziehen.</div>`);
  inlinePos();
}

/* Lochung und Heftrand nur am Bildschirm andeuten (DIN ISO 838: Lochmitte 12 mm vom Rand, 80 mm Abstand) */
function lochMarken(p) {
  if (!p.heftSeite || geteilt) return "";
  const pct = (v, g) => (v / g * 100) + "%", senk = p.heftSeite === "links" || p.heftSeite === "rechts", r = 2.75;
  const loecher = [-40, 40].map(o => senk ? [p.heftSeite === "links" ? 12 : L.W - 12, L.H / 2 + o] : [L.W / 2 + o, p.heftSeite === "oben" ? 12 : L.H - 12]);
  const rand = senk ? `left:${pct(p.heftSeite === "links" ? 0 : L.W - L.heftMass, L.W)};top:0;width:${pct(L.heftMass, L.W)};height:100%` : `top:${pct(p.heftSeite === "oben" ? 0 : L.H - L.heftMass, L.H)};left:0;height:${pct(L.heftMass, L.H)};width:100%`;
  return `<div class="ab-heftrand ${p.heftSeite}" style="${rand}"></div>` + loecher.map(([x, y]) => `<div class="ab-loch" style="left:${pct(x - r, L.W)};top:${pct(y - r, L.H)};width:${pct(2 * r, L.W)};height:${pct(2 * r, L.H)}"></div>`).join("");
}
const zonenHtml = st => (st.r.zonen || []).map((z, i) => {
  const y0 = Math.max(z.y, st.off), y1 = Math.min(z.y + z.h, st.off + st.h);
  if (!(y1 > y0)) return "";
  return `<div class="ab-zone ${z.t}${inline && inline.id === st.b.id && inline.zi === i ? " aktiv" : ""}" data-zi="${i}" style="left:calc(1.5mm + ${r2(z.x * k)}px);top:calc(1.5mm + ${r2((y0 - st.off) * k)}px);width:${r2(z.w * k)}px;height:${r2((y1 - y0) * k)}px"></div>`;
}).join("");
const r2 = n => Math.round(n * 100) / 100;

/* ---------- Breite am Rand ziehen ---------- */
function griffe(b) {
  const pos = b.pos || "links", f = bruch(b);
  const l = pos === "rechts" || pos === "mitte" || f > .999, r = pos !== "rechts" || f > .999;
  return (l ? `<span class="ab-rand links" data-rand="l"></span>` : "") + (r ? `<span class="ab-rand rechts" data-rand="r"></span>` : "");
}
const RASTER = [1, .75, 2 / 3, .5, 1 / 3, .25];
function randZiehen(ev, id, seite) {
  ev.preventDefault(); ev.stopPropagation();
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const bsEl = ev.target.closest(".ab-bs"), seiteEl = ev.target.closest(".ab-seite");
  const sr = seiteEl.getBoundingClientRect(), mm = sr.width / L.W, r = bsEl.getBoundingClientRect();
  const links = (r.left - sr.left) / mm + 1.5, rechts = (r.right - sr.left) / mm - 1.5, mitte = (links + rechts) / 2;
  const pos0 = b.pos || "links", voll = bruch(b) > .999;
  merken();
  const label = document.createElement("div"); label.className = "ab-geist"; document.body.appendChild(label);
  document.body.classList.add("ab-zieht-breite");
  const mv = m => {
    const x = (m.clientX - sr.left) / mm;
    let w;
    if (pos0 === "mitte" && !voll) w = 2 * Math.abs(x - mitte);
    else if (seite === "r") w = x - links;
    else w = rechts - x;
    if (voll) b.pos = seite === "r" ? "links" : "rechts";
    let f = (w + ABSTAND) / (L.cw + ABSTAND);
    const schnapp = RASTER.find(s => Math.abs(s - f) < .018);
    if (schnapp) f = schnapp;
    f = Math.max(.15, Math.min(1, f));
    b.bf = Math.round(f * 1000) / 1000; delete b.br;
    label.textContent = schnapp ? ({ 1: "ganz", .75: "¾", .5: "½", .25: "¼" }[schnapp] || (schnapp > .6 ? "⅔" : "⅓")) : Math.round(f * 100) + " %";
    label.style.left = m.clientX + 14 + "px"; label.style.top = m.clientY + 12 + "px";
    planeRender();
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); label.remove(); document.body.classList.remove("ab-zieht-breite"); geaendert(true); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}

/* ---------- Ziehen (Bibliothek → Blatt, Bausteine umsortieren, freie Bilder) ---------- */
let zieh = null;
function ziehStart(ev, info) {
  if (ev.button > 0) return;
  const sx = ev.clientX, sy = ev.clientY;
  let aktiv = false, geist = null, marke = null, ziel = null;
  const bewegen = m => {
    if (!aktiv) {
      if (Math.hypot(m.clientX - sx, m.clientY - sy) < 6) return;
      if (info.neu && m.pointerType === "touch") return;
      aktiv = true; zieh = info;
      geist = document.createElement("div"); geist.className = "ab-geist";
      geist.textContent = info.neu ? B[info.neu].name : (B[doc.bs.find(b => b.id === info.id)?.typ]?.name || "");
      document.body.appendChild(geist); document.body.classList.add("ab-zieht");
      marke = document.createElement("div"); marke.className = "ab-marke";
    }
    m.preventDefault();
    geist.style.left = m.clientX + 12 + "px"; geist.style.top = m.clientY + 10 + "px";
    ziel = zielBei(m.clientX, m.clientY);
    if (ziel) { ziel.seite.querySelector(".ab-treffer").appendChild(marke); marke.style.top = ziel.y + "px"; marke.hidden = false; }
    else marke.hidden = true;
  };
  const ende = () => {
    document.removeEventListener("pointermove", bewegen); document.removeEventListener("pointerup", ende); document.removeEventListener("pointercancel", ende);
    geist?.remove(); marke?.remove(); document.body.classList.remove("ab-zieht"); zieh = null;
    if (!aktiv) { info.klick?.(); if (info.neu) einfuegen(neuerBaustein(info.neu)); return; }
    if (!ziel) return;
    if (info.neu) einfuegen(neuerBaustein(info.neu), ziel.index);
    else {
      const i = idx(info.id); if (i < 0) return;
      let j = ziel.index; if (j > i) j--;
      if (j === i) return;
      merken(); const [b] = doc.bs.splice(i, 1); doc.bs.splice(j, 0, b); geaendert(false);
    }
  };
  document.addEventListener("pointermove", bewegen); document.addEventListener("pointerup", ende); document.addEventListener("pointercancel", ende);
}
function zielBei(cx, cy) {
  const seiten = $$(".ab-seite");
  let best = null;
  for (const s of seiten) {
    const r = s.getBoundingClientRect();
    if (cx < r.left - 80 || cx > r.right + 80 || cy < r.top - 30 || cy > r.bottom + 30) continue;
    const bs = $$(".ab-bs", s).filter(el => !el.classList.contains("fortsetzung"));
    // Einfügen vor dem ersten Baustein, dessen Mitte unter dem Zeiger liegt
    for (const el of bs) {
      const er = el.getBoundingClientRect();
      if (cy < er.top + er.height / 2) return { seite: s, index: idx(el.dataset.id), y: er.top - r.top - 3 };
    }
    const letzte = bs[bs.length - 1];
    if (letzte) { const er = letzte.getBoundingClientRect(); best = { seite: s, index: idx(letzte.dataset.id) + 1, y: er.bottom - r.top + 2 }; }
    else best = { seite: s, index: doc.bs.length, y: (L.m + (L.seiten[+s.dataset.seite]?.dy || 0) + (s.dataset.seite === "0" && L.kopf.h ? L.kopf.h + 5 : 0)) * k };
    // nach dem letzten Baustein dieser Seite, falls auf der nächsten Seite noch etwas folgt
    const naechste = seiten[seiten.indexOf(s) + 1];
    if (naechste) { const n = $$(".ab-bs", naechste).find(el => !el.classList.contains("fortsetzung")); if (n) best.index = idx(n.dataset.id); }
    return best;
  }
  return null;
}
function freiZiehen(ev, f, modus) {
  ev.preventDefault(); ev.stopPropagation();
  const seite = ev.target.closest(".ab-seite"), r = seite.getBoundingClientRect(), mm = r.width / L.W;
  const sx = ev.clientX, sy = ev.clientY, x0 = f.x, y0 = f.y, w0 = f.w;
  let bewegt = false;
  const el = ev.target.closest(".ab-frei");
  const mv = m => {
    const dx = (m.clientX - sx) / mm, dy = (m.clientY - sy) / mm;
    if (!bewegt && Math.hypot(dx, dy) < 1) return;
    if (!bewegt) { merken(); bewegt = true; }
    if (modus === "groesse") f.w = Math.max(10, Math.min(L.W - f.x, w0 + dx));
    else { f.x = Math.max(-f.w / 2, Math.min(L.W - f.w / 2, x0 + dx)); f.y = Math.max(0, Math.min(L.H - 10, y0 + dy)); }
    el.style.left = f.x / L.W * 100 + "%"; el.style.top = f.y / L.H * 100 + "%"; el.style.width = f.w / L.W * 100 + "%"; el.style.height = f.w * (f.ratio || .75) / L.H * 100 + "%";
    const img = seite.querySelector(`svg image[href="${CSS.escape(f.src)}"]`);
    if (img) { img.setAttribute("x", f.x); img.setAttribute("y", f.y); img.setAttribute("width", f.w); img.setAttribute("height", f.w * (f.ratio || .75)); }
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); if (bewegt) geaendert(false); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}

/* ---------- Eigenschaften ---------- */
function zeigeEig() {
  const box = $("#abEig"); if (!box) return;
  const kopfZeile = (titel, extra = "") => `<div class="ab-eig-kopf"><button class="ab-zuklapp" data-tip="Einklappen">${IC.rechts}</button><h3>${titel}</h3>${extra}</div><button class="ab-aufklapp" data-tip="Eigenschaften">${IC.links}</button>`;
  if (wahlFrei) {
    const f = doc.frei.find(x => x.id === wahlFrei);
    if (!f) { wahlFrei = null; return zeigeEig(); }
    box.innerHTML = kopfZeile("Freies Bild", `<button class="ab-ik klein" data-a="freiweg" data-tip="Löschen">${IC.muell}</button>`) + `<div class="ab-felder">${felder([{ t: "bild", k: "src" }, { t: "zahl", k: "w", l: "Breite (mm)", min: 10, max: 280 }, { t: "an", k: "rahmen", l: "Rahmen" }, { t: "knopf", a: "freiZurueck", l: "In den Textfluss setzen" }], f, "frei")}</div>`;
    bindeFelder(box, f, true);
    return;
  }
  if (wahl === "#kopf") {
    box.innerHTML = kopfZeile("Kopf") + `<div class="ab-felder">${felder([
      { t: "text", k: "titel", l: "Überschrift" },
      { t: "mehr", k: "kopf", l: "Felder", o: [["name", "Name"], ["datum", "Datum"], ["klasse", "Klasse"], ["nr", "Nr."]] },
      { t: "an", k: "kopfLinie", l: "Trennlinie", standard: true },
      { t: "zahl", k: "kopfAbstand", l: "Abstand der Linie (mm)", min: 0, max: 60 },
    ], doc.s, "s")}</div>`;
    bindeFelder(box, doc.s, false);
    return;
  }
  const b = doc.bs.find(x => x.id === wahl);
  if (!b) {
    const s = doc.s;
    box.innerHTML = kopfZeile("Blatt") + `<div class="ab-felder">${felder([
      { t: "text", k: "name", l: "Name des Blatts", ziel: "doc" },
      { t: "wahl", k: "klasse", l: "Klassenstufe", o: [["", "–"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]], std: "" },
      { t: "knopf", a: "klasseAlle", l: "Klassenstufe auf alle Bausteine anwenden", wenn: s => s.klasse },
      { t: "text", k: "ordner", l: "Ordner", platzhalter: "z. B. Herbst, Einmaleins …" },
      { t: "text", k: "titel", l: "Überschrift" },
      { t: "mehr", k: "kopf", l: "Kopfzeile", o: [["name", "Name"], ["datum", "Datum"], ["klasse", "Klasse"], ["nr", "Nr."]] },
      { t: "wahl", k: "schrift", l: "Schrift", o: Object.entries(FAM_NAME).map(([k, v]) => [k, v.replace("Grundschrift mit Grundlinie", "Mit Grundlinie")]) },
      { t: "zahl", k: "groesse", l: "Schriftgröße (pt)", min: 9, max: 28, step: .5 },
      { t: "lin", k: "lin", l: "Lineatur", ohneBlatt: true },
      ...linMassFelder(s),
      { t: "wahl", k: "format", l: "Format", o: [["hoch", "Hochformat"], ["quer", "Querformat"]] },
      { t: "zahl", k: "rand", l: "Rand (mm)", min: 6, max: 30 },
      { t: "an", k: "loch", l: "Lochrand zum Abheften" },
      { t: "wahl", k: "lochSeite", l: "Lochung", o: [["links", "Links"], ["oben", "Oben"]], std: "links", wenn: s => s.loch },
      { t: "zahl", k: "heft", l: "Lochrand (mm)", min: 18, max: 40, std: 25, wenn: s => s.loch },
      { t: "an", k: "duplex", l: "Beidseitig drucken", wenn: s => s.loch },
      { t: "an", k: "nummern", l: "Aufgaben nummerieren" },
      { t: "an", k: "seitenzahl", l: "Seitenzahlen" },
      { t: "mehr", k: "lh", l: "Lesehilfe", o: [["boegen", "Silbenbögen"], ["farbe", "Silben farbig"], ["trenn", "Silbenpunkte"], ["anw", "Auch Anweisungen"]] },
      { t: "wahl", k: "lhVokale", l: "Vokale", o: [["aus", "Aus"], ["punkt", "Punkt"], ["rot", "Rot"], ["rotblau", "Rot/blau"]], std: "aus" },
      { t: "wahl", k: "lhAb", l: "Silbenhilfe ab", o: [["1", "1 Silbe"], ["2", "2 Silben"], ["3", "3 Silben"]], std: "2", wenn: s => s.lh?.boegen || s.lh?.farbe || s.lh?.trenn },
      { t: "knopf", a: "lhKopie", l: "Fassung mit Lesehilfe als neues Blatt" },
      { t: "knopf", a: "blattWeg", l: "Blatt löschen", gefahr: true },
    ], s, "s")}</div>`;
    bindeFelder(box, s, false);
    return;
  }
  const def = B[b.typ];
  const vorne = def.anw !== undefined ? [{ t: "anw" }] : [];
  if (def.stufen) vorne.push({ t: "stufe" });
  const hinten = def.umbruch ? [] : [{ t: "breite" }];
  if (b.typ === "bild") hinten.push({ t: "knopf", a: "freiMachen", l: "Frei auf der Seite platzieren" });
  if (AB.lesehilfeVon?.(doc, {}) ) hinten.push({ t: "an", k: "lhAus", l: "Ohne Lesehilfe" });
  box.innerHTML = kopfZeile(esc(def.name), `<button class="ab-ik klein" data-a="kopie" data-tip="Duplizieren">${IC.kopie}</button><button class="ab-ik klein" data-a="weg" data-tip="Löschen">${IC.muell}</button>`)
    + `<div class="ab-felder">${felder([...vorne, ...def.f.filter(f => !f.t || f.t !== "suche" || app.aufgabenListe), ...hinten], b, "b")}</div>`;
  bindeFelder(box, b, true);
}

/* Eigene Linienabstände für die gewählte Lineatur des Blatts */
function linMassFelder(s) {
  const art = s.lin || "2", m = AB.linStd(art); if (!m) return [];
  const k = x => "lm" + art + x;
  const f = m.ob != null ? [
    { t: "zahl", k: k("ob"), l: "Oberlänge (mm)", min: 1, max: 12, step: .5, std: m.ob },
    { t: "zahl", k: k("mi"), l: "Mittelband (mm)", min: 2, max: 14, step: .5, std: m.mi },
    { t: "zahl", k: k("un"), l: "Unterlänge (mm)", min: 1, max: 12, step: .5, std: m.un },
    { t: "zahl", k: k("ab"), l: "Abstand zwischen den Zeilen (mm)", min: 0, max: 20, step: .5, std: m.ab },
  ] : [{ t: "zahl", k: k("ab"), l: "Linienabstand (mm)", min: 4, max: 25, step: .5, std: m.ab }];
  return [...f, { t: "knopf", a: "linStandard", l: "Standardabstände" }];
}
const SEG_MAX = 6;
const LIVE = new Map(); let liveNr = 0;
const WAHL = new Map(); let wahlNr = 0;
/* „Dachzahl (0 = gemischt)“ → Beschriftung + kleiner Hinweis */
const teileLabel = l => { const m = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(l || ""); return m && m[1] && m[2].length > 4 ? [m[1], m[2]] : [l || "", ""]; };
const liveNeu = (box, d) => $$("[data-live]", box).forEach(el => { const f = LIVE.get(+el.dataset.live); if (f) { el.innerHTML = f(d); el.querySelectorAll("[data-a]").forEach(b => b.onclick = () => box._knopf?.(b)); } });
const LIN_KURZ = { "1": "1", "2": "2", "3": "3", "4": "4", "5": "8 mm", k7: "Karo 7", k5: "Karo 5", "0": "leer" };
/* Kleine maßstäbliche Vorschau einer Lineatur (Ausschnitt 24 × 18 mm, ein System mittig) */
function linBild(v) {
  const l = LINEATUR[v] || LINEATUR["2"], W = 24, H = 18;
  const ln = (y, f, w) => y > -1 && y < H + 1 ? `<line x1="0" x2="${W}" y1="${r(y)}" y2="${r(y)}" stroke="${f}" stroke-width="${w}" vector-effect="non-scaling-stroke"/>` : "";
  const r = n => Math.round(n * 100) / 100;
  let g = "";
  if (l.karo) { for (let x = l.karo / 2; x < W; x += l.karo) g += `<line x1="${x}" x2="${x}" y1="0" y2="${H}" stroke="#b9c4cf" stroke-width="1" vector-effect="non-scaling-stroke"/>`; for (let y = l.karo / 2; y < H; y += l.karo) g += ln(y, "#b9c4cf", 1); }
  else if (l.einfach) { for (let y = H / 2 - l.raster / 2 - l.raster * 2; y < H; y += l.raster) g += ln(y, "#55606c", 1.2); }
  else if (l.sys) {
    const [ob, mi, un] = l.sys, luft = (l.raster - ob - mi - un) / 2, mitte = luft + ob + mi / 2;
    for (let y0 = H / 2 - mitte - l.raster * 2; y0 < H; y0 += l.raster) {
      const yo = y0 + luft, ym = yo + ob, yg = ym + mi, yu = yg + un;
      g += `<rect x="0" y="${r(ym)}" width="${W}" height="${mi}" fill="#fdf1c7"/>` + ln(yo, "#b4bec8", 1) + ln(ym, "#b4bec8", 1) + ln(yg, "#2f3a46", 1.5) + ln(yu, "#a9b4bf", 1);
    }
  }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${g}</svg>`;
}
function felder(liste, d, ziel) {
  return liste.filter(f => !f.wenn || f.wenn(d)).map((f, i) => {
    const id = "abf" + i, [lt, lh] = teileLabel(f.l), lab = f.l ? `<label for="${id}">${esc(lt)}${lh ? `<small class="ab-hint">${esc(lh)}</small>` : ""}</label>` : "";
    const wert = f.ziel === "doc" ? doc[f.k] : d[f.k];
    switch (f.t) {
      case "text": return `<div class="ab-f">${lab}<input type="text" id="${id}" data-k="${f.k}" ${f.ziel ? `data-ziel="${f.ziel}"` : ""} ${f.platzhalter ? `placeholder="${esc(f.platzhalter)}"` : ""} value="${esc(wert ?? "")}"></div>`;
      case "lang": if (f.rich) return `<div class="ab-f">${lab}${richFeld(f.k, wert, f.zeilen || 4, f.gen)}</div>`;
        return `<div class="ab-f">${lab}<textarea id="${id}" data-k="${f.k}" rows="${f.zeilen || 4}" ${f.gen ? "data-gen" : ""}>${esc(wert ?? "")}</textarea></div>`;
      case "zahl": return `<div class="ab-f reihe">${lab}<div class="ab-zahl"><button data-schritt="-1" data-k="${f.k}">−</button><input type="number" id="${id}" data-k="${f.k}" ${f.gen ? "data-gen" : ""} min="${f.min ?? ""}" max="${f.max ?? ""}" step="${f.step || 1}" value="${wert ?? f.std ?? f.min ?? ""}"><button data-schritt="1" data-k="${f.k}">+</button></div></div>`;
      case "an": return `<label class="ab-f ab-schalter"><input type="checkbox" data-k="${f.k}" ${f.gen ? "data-gen" : ""} ${(f.standard ? wert !== false : wert) ? "checked" : ""}><span></span><em>${esc(lt)}${lh ? `<small>${esc(lh)}</small>` : ""}</em></label>`;
      case "wahl": {
        const akt = String(wert ?? f.std), lang = Math.max(...f.o.map(o => o[1].length));
        const breite = f.o.reduce((a, o) => a + o[1].length * 7 + 18, 0);
        if (f.o.length <= SEG_MAX && lang <= 17) {
          const sp = breite <= 262 ? 0 : lang > 10 || f.o.length === 4 ? 2 : 3;
          return `<div class="ab-f">${lab}<div class="ab-seg${sp ? " raster" : ""}" ${sp ? `style="--sp:${sp}"` : ""} data-k="${f.k}" ${f.gen ? "data-gen" : ""}>${f.o.map(([v, n]) => `<button data-v="${esc(v)}" class="${akt === String(v) ? "an" : ""}">${esc(n)}</button>`).join("")}</div></div>`;
        }
        const wid = (WAHL.set(++wahlNr, f), wahlNr), n = f.o.find(o => String(o[0]) === akt)?.[1] ?? "–";
        return `<div class="ab-f">${lab}<button class="ab-katwahl" id="${id}" data-wahl="${wid}" data-k="${f.k}" ${f.ziel ? `data-ziel="${f.ziel}"` : ""} ${f.gen ? "data-gen" : ""}><span>${esc(n)}</span>${IC.pfeil}</button></div>`;
      }
      case "mehr": return `<div class="ab-f">${lab}<div class="ab-seg mehr" data-mehr="${f.k}">${f.o.map(([v, n]) => `<button data-v="${v}" class="${d[f.k]?.[v] ? "an" : ""}">${n}</button>`).join("")}</div></div>`;
      case "lin": {
        const reihe = ["1", "2", "3", "4", "5", "k7", "k5", "0"].filter(v => LINEATUR[v]);
        const kachel = (v, name, tip, an, blatt) => `<button data-v="${v}" class="${an ? "an" : ""}${blatt ? " blatt" : ""}" data-tip="${esc(tip)}">${linBild(blatt ? (doc.s.lin || "2") : v)}<span>${esc(name)}</span></button>`;
        return `<div class="ab-f">${lab}<div class="ab-lin" data-k="${f.k}" style="--sp:${f.ohneBlatt ? 4 : 5}">${f.ohneBlatt ? "" : kachel("", "Blatt", "wie das Blatt", !wert, true)}${reihe.map(v => kachel(v, LIN_KURZ[v] || LINEATUR[v].kurz, LINEATUR[v].name, (wert || "") === v)).join("")}</div></div>`;
      }
      case "wuerfel": return `<div class="ab-f"><button class="knopf ab-wuerfel" data-a="wuerfel">${IC.wuerfel}${esc(f.l || "Neu würfeln")}</button></div>`;
      case "knopf": return `<div class="ab-f"><button class="knopf ${f.gefahr ? "gefahr" : ""}" data-a="${f.a}">${esc(f.l)}</button></div>`;
      case "bild": return `<div class="ab-f ab-bildwahl">${d.src ? `<img src="${esc(d.src)}" alt="">` : ""}<div class="reihe"><button class="knopf" data-a="hochladen">${IC.laden}Hochladen</button><button class="knopf" data-a="galerie">Aus der Galerie</button></div></div>`;
      case "breite": {
        const f = bruch(d);
        return `<div class="ab-f"><label>Breite <small>${Math.round(f * 100)} %</small></label><div class="ab-seg" data-breite>${Object.entries(BRUCH).map(([v, n]) => `<button data-v="${n}" class="${Math.abs(f - n) < .005 ? "an" : ""}">${v === "1" ? "ganz" : v.replace("/", "⁄")}</button>`).join("")}</div></div>`
          + (f < .999 ? `<div class="ab-f"><label>Position</label><div class="ab-seg" data-k="pos">${[["links", "Links"], ["mitte", "Mitte"], ["rechts", "Rechts"]].map(([v, n]) => `<button data-v="${v}" class="${(d.pos || "links") === v ? "an" : ""}">${n}</button>`).join("")}</div></div>` : "");
      }
      case "anw": {
        const def = B[d.typ];
        return `<div class="ab-f">${`<label>${def.anwLang ? "Aufgabe" : "Arbeitsanweisung"}</label>`}${richFeld("anw", d.anw, def.anwLang ? 3 : 2)}
          <div class="ab-anw-reihe"><div class="ab-sym">${Object.entries(SYM).map(([k, s]) => `<button data-sym="${k}" class="${(d.sym || []).includes(k) ? "an" : ""}" data-tip="${esc(s[0])}"><svg viewBox="0 0 ${s[2] || 10} ${s[2] || 10}" style="stroke-width:${s[2] ? 1.55 : .65}"><path d="${s[1]}"/></svg></button>`).join("")}</div>
          <div class="ab-sterne" data-tip="Niveau">${[1, 2, 3].map(n => `<button data-niveau="${n}" class="${(d.niveau || 0) >= n ? "an" : ""}">★</button>`).join("")}</div></div></div>`;
      }
      case "raster": return rasterFeld(d, f);
      case "stufe": return `<div class="ab-f"><label>Schwierigkeit</label><div class="ab-seg" data-stufe>${[["leicht", "Leicht", "★"], ["mittel", "Mittel", "★★"], ["knifflig", "Knifflig", "★★★"]].map(([v, n, st]) => `<button data-v="${v}" class="${d.stufe === v ? "an" : ""}">${n}<small>${st}</small></button>`).join("")}</div></div>`;
      case "katwahl": { const n = (typeof f.o === "function" ? f.o(d) : f.o).flatMap(g => g[1]).find(o => o[0] === wert)?.[1] || "–"; return `<div class="ab-f">${lab}<button class="ab-katwahl" data-katwahl="${f.k}">${esc(n)}${IC.pfeil}</button></div>`; }
      case "suche": return `<div class="ab-f ab-suche-f"><label>${esc(f.l)}</label><input type="search" data-suche placeholder="Aufgaben im Portal suchen"><div class="ab-suchliste"></div></div>`;
      case "eigen": return `<div class="ab-f">${lab}${f.html(d)}</div>`;
      case "info": { const lid = f.live ? (LIVE.set(++liveNr, f.html), liveNr) : 0; return `<div class="ab-f ab-info" ${lid ? `data-live="${lid}"` : ""}>${f.html ? f.html(d) : esc(f.l)}</div>`; }
    }
    return "";
  }).join("");
}
/* Formatierfeld: zeigt fett/kursiv … direkt an, gespeichert wird weiter als Auszeichnung */
const RICH = [["b", "Fett", "Strg+B", "<b>F</b>"], ["i", "Kursiv", "Strg+I", "<i>K</i>"], ["u", "Unterstrichen", "Strg+U", "<u>U</u>"], ["m", "Markieren", "Strg+M", `<span class="mk">M</span>`]];
const zuRichHtml = s => { const runs = AB.parse(String(s || "")); let h = runs.map(r => { if (r.nl) return "<br>"; let t = esc(r.t); if (r.m) t = `<mark>${t}</mark>`; if (r.u) t = `<u>${t}</u>`; if (r.i) t = `<i>${t}</i>`; if (r.b) t = `<b>${t}</b>`; return t; }).join(""); if (h.endsWith("<br>")) h += "<br>"; return h; };
function ausRich(el) {
  const runs = [];
  const lauf = (n, st) => {
    if (n.nodeType === 3) { n.data.replace(/\u00a0/g, " ").split("\n").forEach((t, j) => { if (j) runs.push({ nl: true }); if (t) runs.push({ t, ...st }); }); return; }
    if (n.nodeType !== 1) return;
    const tag = n.tagName;
    if (tag === "BR") { runs.push({ nl: true }); return; }
    const block = /^(DIV|P|LI)$/.test(tag);
    if (block && runs.length && !runs[runs.length - 1].nl) runs.push({ nl: true });
    const z = { ...st }, cs = n.style;
    if (tag === "B" || tag === "STRONG") z.b = true;
    if (tag === "I" || tag === "EM") z.i = true;
    if (tag === "U") z.u = true;
    if (tag === "MARK") z.m = true;
    if (cs.fontWeight) z.b = /bold|[6-9]00/.test(cs.fontWeight);
    if (cs.fontStyle) z.i = cs.fontStyle === "italic";
    if (cs.textDecorationLine || cs.textDecoration) z.u = /underline/.test(cs.textDecorationLine || cs.textDecoration);
    if (cs.backgroundColor) z.m = !/transparent|rgba\(0, 0, 0, 0\)|initial|inherit/.test(cs.backgroundColor);
    n.childNodes.forEach(c => lauf(c, z));
  };
  el.childNodes.forEach(c => lauf(c, {}));
  if (runs.length && runs[runs.length - 1].nl) runs.pop();
  return AB.ausLaeufen(runs);
}
const richFeld = (k, wert, zeilen, gen) => `<div class="ab-richbox"><div class="ab-rich">${RICH.map(([c, n, t, ic]) => `<button data-rich="${c}" data-tip="${n} · ${t}" tabindex="-1">${ic}</button>`).join("")}</div><div class="ab-ce" contenteditable="true" spellcheck="true" data-k="${k}" ${gen ? "data-gen" : ""} style="min-height:${Math.max(2, zeilen) * 1.45 + .9}em">${zuRichHtml(wert)}</div></div>`;
const imMark = () => { let n = getSelection().anchorNode; while (n && !(n.classList?.contains("ab-ce"))) { if (n.nodeType === 1 && (n.tagName === "MARK" || (n.style?.backgroundColor && !/transparent|rgba\(0, 0, 0, 0\)/.test(n.style.backgroundColor)))) return true; n = n.parentNode; } return false; };
function richBefehl(c) {
  document.execCommand("styleWithCSS", false, false);
  if (c === "b") document.execCommand("bold");
  else if (c === "i") document.execCommand("italic");
  else if (c === "u") document.execCommand("underline");
  else if (c === "m") { document.execCommand("styleWithCSS", false, true); document.execCommand("hiliteColor", false, imMark() ? "transparent" : "#fff0a0"); document.execCommand("styleWithCSS", false, false); }
}
const richZustand = box => {
  const ce = document.activeElement?.closest?.(".ab-ce"); if (!ce) return;
  const leiste = ce.parentElement.querySelector(".ab-rich"); if (!leiste) return;
  $$("[data-rich]", leiste).forEach(bt => bt.classList.toggle("an", bt.dataset.rich === "m" ? imMark() : document.queryCommandState({ b: "bold", i: "italic", u: "underline" }[bt.dataset.rich])));
};
document.addEventListener("selectionchange", () => richZustand());
/* Formatierfeld verdrahten (Seitenleiste und direkt auf dem Blatt) */
const plainText = ce => { let t = ""; const lauf = n => { if (n.nodeType === 3) t += n.data; else if (n.tagName === "BR") t += "\n"; else { if (/^(DIV|P)$/.test(n.tagName) && t && !t.endsWith("\n")) t += "\n"; n.childNodes.forEach(lauf); } }; ce.childNodes.forEach(lauf); return t.replace(/\u00a0/g, " ").replace(/\n$/, ""); };
function bindeRich(ce, leiste, aenderung, o = {}) {
  ce.oninput = aenderung;
  ce.onkeydown = e => {
    if (e.key === "Enter") { e.preventDefault(); if (o.einzeilig) { ce.blur(); return; } document.execCommand("insertLineBreak"); return; }
    if (e.key === "Escape" && o.fertig) { e.preventDefault(); e.stopPropagation(); ce.blur(); return; }
    const k = !o.plain && (e.ctrlKey || e.metaKey) && !e.altKey && { b: "b", i: "i", u: "u", m: "m" }[e.key.toLowerCase()];
    if (k) { e.preventDefault(); e.stopPropagation(); richBefehl(k); richZustand(); }
    else if (o.plain && (e.ctrlKey || e.metaKey) && "biu".includes(e.key.toLowerCase())) e.preventDefault();
  };
  ce.onpaste = e => { e.preventDefault(); let t = (e.clipboardData.getData("text/plain") || "").replace(/\r\n?/g, "\n"); if (o.einzeilig) t = t.replace(/\n+/g, " "); document.execCommand("insertText", false, t); };
  ce.ondrop = e => e.preventDefault();
  if (leiste) $$("[data-rich]", leiste).forEach(bt => bt.onmousedown = e => {
    e.preventDefault();
    if (document.activeElement !== ce) { ce.focus(); const r = document.createRange(); r.selectNodeContents(ce); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    richBefehl(bt.dataset.rich); richZustand(); aenderung();
  });
}

/* ---------- Direkt auf dem Blatt: Text bearbeiten, Lineatur wählen, Zeilen ziehen ---------- */
let inline = null;
function stueckMitZone(id, zi) {
  for (const p of L.seiten) for (const st of p.stuecke) { const z = st.r.zonen?.[zi]; if (st.b.id === id && z && z.y + z.h > st.off && z.y < st.off + st.h + .01) return { st, z, seite: p.nr }; }
  return null;
}
function zoneOeffnen(id, zi, pt) {
  const b = doc.bs.find(x => x.id === id), f = stueckMitZone(id, zi); if (!b || !f) return;
  if (f.z.t === "lin") linPop(b, f.z.k, pt);
  else if (f.z.t === "text") textDirekt(b, f.z, zi);
  else if (f.z.t === "feld") feldFokus(f.z.k);
}
/* Feld in der Seitenleiste anspringen, kurz aufleuchten lassen, Textfelder gleich bearbeitbar */
function feldFokus(key) {
  const box = $("#abEig"); if (!box || !key) return;
  const el = $(`.ab-ce[data-k="${key}"], textarea[data-k="${key}"], input[data-k="${key}"]:not([type=checkbox]), [data-katwahl="${key}"], [data-wahl][data-k="${key}"], .ab-seg[data-k="${key}"], [data-mehrliste="${key}"], .ab-lin[data-k="${key}"], input[type=checkbox][data-k="${key}"], .ab-raster [data-zelle]`, box)
    || (key === "zellen" ? $(".ab-raster [data-zelle]", box) : null);
  const f = el?.closest(".ab-f"); if (!f) return;
  f.scrollIntoView({ block: "center", behavior: "smooth" });
  f.classList.remove("ab-blink"); void f.offsetWidth; f.classList.add("ab-blink");
  setTimeout(() => f.classList.remove("ab-blink"), 1300);
  if (el.matches("textarea, input[type=text], input[type=number], .ab-ce, .ab-raster input")) {
    el.focus({ preventScroll: true });
    if (el.matches(".ab-ce")) { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); }
    else if (el.setSelectionRange && el.type !== "number") { const n = el.value.length; el.setSelectionRange(n, n); }
  }
}
function inlineZu() {
  if (!inline) return;
  const i = inline; inline = null; i.el.remove();
  zeichne(); zeigeEig();
}
function inlinePos() {
  if (!inline) return;
  const f = stueckMitZone(inline.id, inline.zi), zEl = $(`.ab-bs[data-id="${inline.id}"] .ab-zone[data-zi="${inline.zi}"]`);
  if (!f || !zEl) { inlineZu(); return; }
  const mitte = $("#abMitte"), mr = mitte.getBoundingClientRect(), r = zEl.getBoundingClientRect(), z = f.z, el = inline.el;
  Object.assign(el.style, { left: r.left - mr.left + mitte.scrollLeft + "px", top: r.top - mr.top + mitte.scrollTop + "px", width: r.width + "px" });
  Object.assign(inline.ce.style, { fontSize: z.size * AB.PT * k + "px", lineHeight: z.lh || 1.45, minHeight: (z.size * AB.PT * (z.lh || 1.45)) * k + "px", textAlign: { mitte: "center", rechts: "right", block: "justify" }[z.align] || "left" });
}
function textDirekt(b, z, zi) {
  inlineZu();
  const el = document.createElement("div"); el.className = "ab-inline";
  const fam = AB.FAM[doc.s.schrift] || "GS";
  el.innerHTML = (z.plain ? "" : `<div class="ab-rich ab-inline-leiste">${RICH.map(([c, n, t, ic]) => `<button data-rich="${c}" data-tip="${n} · ${t}" tabindex="-1">${ic}</button>`).join("")}</div>`)
    + `<div class="ab-ce ab-inline-ce" contenteditable="true" spellcheck="true" style="font-family:${fam},Andika;color:${z.farbe || "#16202b"};background:${z.bg || "#fff"};${z.b ? "font-weight:700;" : ""}">${z.plain ? esc(b[z.k] || "") : zuRichHtml(b[z.k])}</div>`;
  $("#abMitte").appendChild(el);
  const ce = $(".ab-ce", el);
  inline = { id: b.id, zi, el, ce };
  inlinePos();
  bindeRich(ce, $(".ab-rich", el), () => { merken(true); b[z.k] = z.plain ? plainText(ce).replace(z.einzeilig ? /\n/g : /$^/, " ") : ausRich(ce); geaendert(false);
    const pf = $(`#abEig [data-k="${z.k}"]`); if (pf && pf !== document.activeElement) { if (pf.classList.contains("ab-ce")) pf.innerHTML = zuRichHtml(b[z.k]); else pf.value = b[z.k]; } }, { plain: z.plain, einzeilig: z.einzeilig, fertig: true });
  ce.addEventListener("blur", () => setTimeout(() => { if (inline?.ce === ce && document.activeElement !== ce) inlineZu(); }));
  ce.focus();
  const sel = getSelection(), r = document.createRange(); r.selectNodeContents(ce); r.collapse(false); sel.removeAllRanges(); sel.addRange(r);
  richZustand();
}
function linPop(b, key, pt) {
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-linpop";
  const wert = b[key] || "";
  const reihe = ["1", "2", "3", "4", "5", "k7", "k5", "0"].filter(v => LINEATUR[v]);
  const kachel = (v, name, tip, blatt) => `<button data-v="${v}" class="${(wert || "") === v ? "an" : ""}${blatt ? " blatt" : ""}" data-tip="${esc(tip)}">${linBild(blatt ? (doc.s.lin || "2") : v)}<span>${esc(name)}</span></button>`;
  pop.innerHTML = `<div class="ab-lin" style="--sp:5">${kachel("", "Blatt", "wie das Blatt", true)}${reihe.map(v => kachel(v, LIN_KURZ[v], LINEATUR[v].name)).join("")}</div>`;
  document.body.appendChild(pop);
  const w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, pt.x - w / 2)) + "px";
  pop.style.top = (pt.y + 14 + h < innerHeight - 8 ? pt.y + 14 : Math.max(8, pt.y - h - 14)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  pop.onclick = e => { const bt = e.target.closest("button[data-v]"); if (!bt) return; merken(); b[key] = bt.dataset.v; geaendert(true); zu(); };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
}
function untenZiehen(ev, id) {
  ev.preventDefault(); ev.stopPropagation();
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const st = L.seiten.flatMap(p => p.stuecke).find(s => s.b.id === id); const zz = st?.r.zieh; if (!zz) return;
  const lies = () => zz.wert ? zz.wert(b) : +b[zz.k] || 0, schreib = n => zz.setze ? zz.setze(b, n) : (b[zz.k] = n);
  const sy = ev.clientY, start = lies(), stufe = zz.stufe || 1;
  merken();
  const label = document.createElement("div"); label.className = "ab-geist"; document.body.appendChild(label);
  document.body.classList.add("ab-zieht-hoehe");
  const mv = m => {
    const n = Math.max(zz.min, Math.min(zz.max, start + Math.round((m.clientY - sy) / k / zz.schritt) * stufe));
    if (n !== lies()) { schreib(n); planeRender(); }
    label.textContent = `${zz.name}: ${n}`; label.style.left = m.clientX + 14 + "px"; label.style.top = m.clientY + 12 + "px";
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); label.remove(); document.body.classList.remove("ab-zieht-hoehe"); if (zz.genKleiner && lies() < start) B[b.typ].gen?.(b); geaendert(true); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}

function rasterFeld(d, f) {
  const Z = d[f.k] || [[""]], sp = Math.max(...Z.map(r => r.length));
  return `<div class="ab-f"><label>${esc(f.l)} <small>[x] = Lücke mit Lösung</small></label><div class="ab-raster" style="grid-template-columns:repeat(${sp},1fr)">${Z.map((r, ri) => Array.from({ length: sp }, (_, ci) => `<input data-zelle="${ri},${ci}" value="${esc(r[ci] ?? "")}">`).join("")).join("")}</div>
    <div class="reihe ab-raster-knoepfe"><button class="knopf" data-raster="z+">+ Zeile</button><button class="knopf" data-raster="z-">− Zeile</button><button class="knopf" data-raster="s+">+ Spalte</button><button class="knopf" data-raster="s-">− Spalte</button></div></div>`;
}

function bindeFelder(box, d, istBaustein) {
  const def = istBaustein && !wahlFrei ? B[d.typ] : null;
  const ziel = el => el.dataset.ziel === "doc" ? doc : d;
  const nachGen = (el) => { if (def?.gen && (el?.hasAttribute?.("data-gen") || el?.closest?.("[data-gen]"))) def.gen(d); };
  const setze = (el, k, v, zusammen, panelNeu) => { merken(zusammen); ziel(el)[k] = v;
    if (k === "klasse" && !istBaustein && AB.KLASSE_BLATT?.[v]) { Object.assign(doc.s, AB.KLASSE_BLATT[v]); AB.setzeLinEigen(doc.s); }
    if (/^lm/.test(k)) { AB.setzeLinEigen(doc.s); $$(".ab-lin button", box).forEach(bt => { const sv = bt.querySelector("svg"); if (sv) sv.outerHTML = linBild(bt.dataset.v || doc.s.lin || "2"); }); } if (k === "name" && el.dataset.ziel === "doc") baueLeiste(); if (k === "titel" && !istBaustein && !doc.name) doc.name = v; nachGen(el); geaendert(!!panelNeu); if (!panelNeu) liveNeu(box, d); };
  $$("input[type=text][data-k], textarea[data-k]", box).forEach(el => el.oninput = () => setze(el, el.dataset.k, el.value, true, false));
  $$("input[type=number][data-k]", box).forEach(el => el.onchange = el.oninput = () => { const v = parseFloat(el.value); if (isNaN(v)) return; setze(el, el.dataset.k, Math.max(+el.min || -1e9, Math.min(+el.max || 1e9, v)), true, false); });
  $$("[data-schritt]", box).forEach(bt => bt.onclick = () => { const inp = bt.parentElement.querySelector("input"); const st = +inp.step || 1; inp.value = Math.max(+inp.min || -1e9, Math.min(+inp.max || 1e9, (parseFloat(inp.value) || 0) + st * +bt.dataset.schritt)); inp.oninput(); });
  $$("input[type=checkbox][data-k]", box).forEach(el => el.onchange = () => setze(el, el.dataset.k, el.checked, false, true));
  $$("select[data-k]", box).forEach(el => el.onchange = () => setze(el, el.dataset.k, el.value, false, true));
  $$(".ab-lin[data-k]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; setze(seg, seg.dataset.k, bt.dataset.v, false, true); });
  $$(".ab-seg[data-k]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; setze(seg, seg.dataset.k, bt.dataset.v, false, true); });
  $$("[data-mehrliste]", box).forEach(seg => seg.onclick = e => {
    const bt = e.target.closest("button"); if (!bt) return; merken();
    const k = seg.dataset.mehrliste, set = new Set(d[k] || []); set.has(bt.dataset.v) ? set.delete(bt.dataset.v) : set.add(bt.dataset.v);
    if (!set.size) return; d[k] = [...set]; if (def?.gen) def.gen(d); geaendert(true);
  });
  $$(".ab-seg[data-stufe]", box).forEach(seg => seg.onclick = e => {
    const bt = e.target.closest("button"); if (!bt || !def?.stufen) return;
    merken(); const v = bt.dataset.v; Object.assign(d, JSON.parse(JSON.stringify(def.stufen[v]))); d.stufe = v; d.niveau = { leicht: 1, mittel: 2, knifflig: 3 }[v];
    if (def.gen) def.gen(d); geaendert(true);
  });
  $$(".ab-seg[data-breite]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; merken(); d.bf = +bt.dataset.v; delete d.br; geaendert(true); });
  $$(".ab-seg[data-mehr]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; merken(); d[seg.dataset.mehr] = { ...(d[seg.dataset.mehr] || {}), [bt.dataset.v]: !d[seg.dataset.mehr]?.[bt.dataset.v] }; geaendert(true); });
  $$(".ab-sym [data-sym]", box).forEach(bt => bt.onclick = () => { merken(); const s = new Set(d.sym || []); s.has(bt.dataset.sym) ? s.delete(bt.dataset.sym) : s.add(bt.dataset.sym); d.sym = [...s]; geaendert(true); });
  $$(".ab-sterne [data-niveau]", box).forEach(bt => bt.onclick = () => { merken(); const n = +bt.dataset.niveau; d.niveau = d.niveau === n ? n - 1 : n; geaendert(true); });
  $$(".ab-richbox", box).forEach(rb => { const ce = $(".ab-ce", rb); bindeRich(ce, $(".ab-rich", rb), () => setze(ce, ce.dataset.k, ausRich(ce), true, false)); });
  $$("[data-wahl]", box).forEach(bt => bt.onclick = () => {
    const f = WAHL.get(+bt.dataset.wahl); if (!f) return;
    katPopup(bt, [[f.l, f.o.map(([v, n]) => [String(v), n])]], String(ziel(bt)[f.k] ?? f.std ?? ""), v => { const o = f.o.find(x => String(x[0]) === v); setze(bt, f.k, o ? o[0] : v, false, true); }, { flach: true });
  });
  // Themen für Wortschätze (Suchsel, Kreuzworträtsel)
  $$("[data-themen]", box).forEach(bt => {
    bt.onclick = () => themenPopup(bt, d.themen || [], neu => { merken(); d.themen = neu; if (def?.gen) def.gen(d); geaendert(true); });
    if (d.quelle === "themen" && !(d.themen || []).length) setTimeout(() => bt.isConnected && bt.click(), 50);
  });
  // Auswahl mit Kategorien und Suche
  $$("[data-katwahl]", box).forEach(bt => bt.onclick = () => {
    const f = (def?.f || []).find(x => x.k === bt.dataset.katwahl); if (!f) return;
    katPopup(bt, typeof f.o === "function" ? f.o(d) : f.o, d[f.k], v => { merken(); d[f.k] = v; if (f.gen && def.gen) def.gen(d); geaendert(true); });
  });
  // Tabellenraster
  $$("[data-zelle]", box).forEach(inp => inp.oninput = () => { const [r, c] = inp.dataset.zelle.split(",").map(Number); merken(true); d.zellen[r][c] = inp.value; geaendert(false); });
  $$("[data-raster]", box).forEach(bt => bt.onclick = () => {
    merken(); const Z = d.zellen, sp = Math.max(...Z.map(r => r.length)), a = bt.dataset.raster;
    if (a === "z+") Z.push(Array(sp).fill("")); if (a === "z-" && Z.length > 1) Z.pop();
    if (a === "s+") Z.forEach(r => { while (r.length < sp) r.push(""); r.push(""); }); if (a === "s-" && sp > 1) Z.forEach(r => r.length = sp - 1);
    geaendert(true);
  });
  // Aufgabensuche
  const such = $("[data-suche]", box);
  if (such) {
    const liste = $(".ab-suchliste", box);
    such.oninput = async () => {
      const q = such.value.trim().toLowerCase(); if (q.length < 2) { liste.innerHTML = ""; return; }
      const alle = await app.aufgabenListe();
      const w = q.split(/\s+/);
      const tr = alle.filter(a => w.every(x => a.such.includes(x))).slice(0, 40);
      liste.innerHTML = tr.map((a, i) => `<button data-i="${i}"><b>${esc(a.thema)}</b>${esc(AB.ohneAuszeichnung(AB.ausHtml(a.frage))).slice(0, 140)}</button>`).join("") || `<div class="nix">Nichts gefunden.</div>`;
      liste.onclick = e => { const bt = e.target.closest("[data-i]"); if (!bt) return; const a = tr[+bt.dataset.i]; merken(); Object.assign(d, { anw: AB.ausHtml(a.frage), loesung: AB.ausHtml(a.loesung), niveau: a.niveau || 0, ref: a.ref }); geaendert(true); };
    };
  }
  // Knöpfe
  box._knopf = knopf;
  $$("[data-a]", box).forEach(bt => bt.onclick = () => knopf(bt));
  async function knopf(bt) {
    const a = bt.dataset.a;
    if (a === "kopie") dupliziere(d.id);
    else if (a === "weg") entferne(d.id);
    else if (a === "wuerfel") { merken(); delete d.zugSig; def.gen(d); geaendert(true); }
    else if (a === "suchselRi") { merken(); d.ri = [...bt.dataset.v]; def.gen(d); geaendert(true); }
    else if (a === "suchselGroesse") { merken(); d.groesse = +bt.dataset.v; def.gen(d); geaendert(true); }
    else if (a === "hochladen") { const r = await bildHochladen(); if (r) { merken(); Object.assign(d, r); geaendert(true); } }
    else if (a === "galerie") galerie(r => { merken(); Object.assign(d, r); geaendert(true); });
    else if (a === "blattWeg") { if (confirm(`„${doc.name}“ wirklich löschen?`)) { await ABSpeicher.loesche(doc.id); location.hash = "#/arbeitsblatt/" + ABSpeicher.aktuell().id; } }
    else if (a === "freiMachen") {
      merken(); const st = L.seiten.flatMap(p => p.stuecke.map(s => ({ ...s, seite: p.nr }))).find(s => s.b.id === d.id);
      const w = st ? st.w * (d.breite || 60) / 100 : 80;
      const f = { id: uid(), src: d.src, ratio: d.ratio, w, x: st ? st.x + (st.w - w) / 2 : 30, y: st ? st.y : 40, seite: st ? st.seite : 0, rahmen: d.rahmen };
      doc.frei.push(f); doc.bs.splice(idx(d.id), 1); wahl = null; wahlFrei = f.id; geaendert(true);
    }
    else if (a === "freiZurueck") { merken(); doc.frei = doc.frei.filter(x => x.id !== d.id); const b = { ...neuerBaustein("bild"), src: d.src, ratio: d.ratio, rahmen: d.rahmen }; doc.bs.push(b); wahlFrei = null; wahl = b.id; geaendert(true); }
    else if (a === "freiweg") { merken(); doc.frei = doc.frei.filter(x => x.id !== d.id); wahlFrei = null; geaendert(true); }
    else if (a === "klasseAlle") { merken(); for (const b of doc.bs) { const kv = AB.klassenVorgabe?.(b.typ, doc.s.klasse); if (kv) { Object.assign(b, kv); B[b.typ].gen?.(b); } } geaendert(true); }
    else if (a === "lhKopie") {
      const n = JSON.parse(JSON.stringify(doc)); n.name = (doc.name || "Arbeitsblatt") + " (Lesehilfe)";
      n.s.lh = { ...(doc.s.lh || {}) }; if (!n.s.lh.boegen && !n.s.lh.farbe && !n.s.lh.trenn) n.s.lh.boegen = true;
      if (!n.s.lhVokale || n.s.lhVokale === "aus") n.s.lhVokale = "punkt";
      const d2 = await ABSpeicher.neu(n); wahl = null; location.hash = "#/arbeitsblatt/" + d2.id;
    }
    else if (a === "linStandard") { merken(); for (const x of ["ob", "mi", "un", "ab"]) delete doc.s["lm" + (doc.s.lin || "2") + x]; geaendert(true); }
    else if (def?.aktion?.[a]) { merken(); def.aktion[a](d); geaendert(true); }
  }
  $$(".ab-zuklapp, .ab-aufklapp", box).forEach(bt => bt.onclick = () => { eigZu = !eigZu; lsSet("abEigZu", eigZu); $("#abEditor").classList.toggle("eig-zu", eigZu); planeRender(); });
}

/* Mehrfachauswahl der Themen: Gruppen einklappbar (zu), Suche über alles */
function themenPopup(knopf, auswahl, aenderung) {
  $(".ab-pop")?.remove();
  let sel = new Set(auswahl);
  const pop = document.createElement("div"); pop.className = "ab-pop ab-katpop ab-themenpop";
  const zeile = t => `<button class="ab-thema ${sel.has(t.id) ? "an" : ""}" data-id="${t.id}" data-such="${esc((t.name + " " + t.gruppe + " " + t.paare.map(p => p.w).join(" ")).toLowerCase())}"><i></i><span>${esc(t.name)}</span><small>${t.paare.length}</small></button>`;
  const male = () => {
    pop.innerHTML = `<div class="ab-bib-suche">${IC.suche}<input type="search" placeholder="Thema oder Wort suchen"></div><div class="ab-katliste">${AB.WORT.gruppen.map(g => { const n = g.themen.filter(t => sel.has(t.id)).length; return `<div class="ab-kat ${n ? "offen" : ""}"><button class="ab-kat-kopf">${IC.pfeil}${esc(g.name)}<span>${n ? `<b>${n}</b> / ` : ""}${g.themen.length}</span></button><div class="ab-kat-inhalt">${g.themen.map(zeile).join("")}</div></div>`; }).join("")}</div>${sel.size ? `<div class="ab-themen-fuss"><span>${sel.size} ${sel.size === 1 ? "Thema" : "Themen"} · ${new Set([...sel].flatMap(id => AB.WORT.themen[id]?.paare.map(p => p.w) || [])).size} Wörter</span><button data-leer>Leeren</button></div>` : ""}`;
    const inp = $("input", pop);
    inp.oninput = () => { const q = inp.value.trim().toLowerCase(); $$(".ab-thema", pop).forEach(el => el.hidden = q && !el.dataset.such.includes(q)); $$(".ab-kat", pop).forEach(k => { k.classList.toggle("treffer", !!q); k.hidden = q && !$$(".ab-thema:not([hidden])", k).length; }); };
    return inp;
  };
  male();
  document.body.appendChild(pop);
  const platz = () => { const r = knopf.isConnected ? knopf.getBoundingClientRect() : pop.getBoundingClientRect(), ph = Math.min(pop.offsetHeight, innerHeight - 16); pop.style.top = (r.bottom + 4 + ph <= innerHeight - 8 ? r.bottom + 4 : Math.max(8, innerHeight - ph - 8)) + "px"; pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.right - pop.offsetWidth)) + "px"; };
  platz();
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!e.target.closest(".ab-pop")) zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => {
    const kk = e.target.closest(".ab-kat-kopf"); if (kk) { kk.parentElement.classList.toggle("offen"); return; }
    const offen = new Set($$(".ab-kat", pop).map((k, i) => k.classList.contains("offen") ? i : -1)), q = $("input", pop).value;
    if (e.target.closest("[data-leer]")) sel = new Set();
    else { const el = e.target.closest(".ab-thema"); if (!el) return; sel.has(el.dataset.id) ? sel.delete(el.dataset.id) : sel.add(el.dataset.id); }
    const inp = male(); $$(".ab-kat", pop).forEach((k, i) => k.classList.toggle("offen", offen.has(i) || k.classList.contains("offen"))); inp.value = q; inp.oninput();
    aenderung([...sel]);
  };
  $("input", pop).focus();
}
function katPopup(knopf, gruppen, aktuell, fertig, o = {}) {
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-katpop" + (o.flach ? " flach" : "");
  const alle = gruppen.flatMap(g => g[1]), suche = !o.flach || alle.length > 10;
  if (o.flach) pop.style.width = Math.max(knopf.getBoundingClientRect().width, 200) + "px";
  pop.innerHTML = (suche ? `<div class="ab-bib-suche">${IC.suche}<input type="search" placeholder="Suchen"></div>` : "") + (o.flach ? `<div class="ab-katliste">${alle.map(([v, n]) => `<button class="ab-kat-el ${v === aktuell ? "an" : ""}" data-v="${esc(v)}" data-such="${esc(n.toLowerCase())}">${esc(n)}</button>`).join("")}</div>` : "") + (o.flach ? "" : `<div class="ab-katliste">${gruppen.map(([g, os]) => `<div class="ab-kat ${gruppen.length === 1 || os.some(o => o[0] === aktuell) ? "offen" : ""}" data-g="${esc(g)}"><button class="ab-kat-kopf">${IC.pfeil}${esc(g)}<span>${os.length}</span></button><div class="ab-kat-inhalt">${os.map(([v, n]) => `<button class="ab-kat-el ${v === aktuell ? "an" : ""}" data-v="${esc(v)}" data-such="${esc(n.toLowerCase() + " " + g.toLowerCase())}">${esc(n)}</button>`).join("")}</div></div>`).join("")}</div>`);
  document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect();
  const ph = Math.min(pop.offsetHeight, 420);
  pop.style.top = (r.bottom + 4 + ph <= innerHeight - 8 ? r.bottom + 4 : r.top - ph - 4 >= 8 ? r.top - ph - 4 : Math.max(8, innerHeight - ph - 8)) + "px"; pop.style.left = Math.max(8, r.right - pop.offsetWidth) + "px";
  const inp = $("input", pop);
  if (inp) inp.oninput = () => { const q = inp.value.trim().toLowerCase(); $$(".ab-kat-el", pop).forEach(el => el.hidden = q && !el.dataset.such.includes(q)); $$(".ab-kat", pop).forEach(k => { k.classList.toggle("treffer", !!q); k.hidden = q && !$$(".ab-kat-el:not([hidden])", k).length; }); };
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!e.target.closest(".ab-pop")) zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => {
    const kk = e.target.closest(".ab-kat-kopf"); if (kk) { kk.parentElement.classList.toggle("offen"); return; }
    const el = e.target.closest(".ab-kat-el"); if (el) { zu(); fertig(el.dataset.v); }
  };
  if (inp) inp.focus(); $(".ab-kat-el.an", pop)?.scrollIntoView({ block: "nearest" });
}

/* ---------- Bilder ---------- */
function bildMasse(src) {
  return new Promise(ok => {
    const i = new Image();
    i.onload = async () => {
      if (i.naturalWidth && i.naturalHeight && !(src.endsWith(".svg") && i.naturalWidth === 150 && i.naturalHeight === 150)) return ok(i.naturalHeight / i.naturalWidth);
      try { const t = await fetch(src).then(r => r.text()); const m = /viewBox="([\d.\s-]+)"/.exec(t); if (m) { const v = m[1].trim().split(/\s+/).map(Number); return ok(v[3] / v[2]); } } catch {}
      ok(.75);
    };
    i.onerror = () => ok(.75); i.src = src;
  });
}
function bildHochladen() {
  return new Promise(ok => {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
    inp.onchange = () => {
      const f = inp.files[0]; if (!f) return ok(null);
      const fr = new FileReader();
      fr.onload = () => {
        const img = new Image();
        img.onload = () => {
          const max = 1800, s = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          const g = c.getContext("2d");
          const png = f.type === "image/png" || f.type === "image/gif";
          if (!png) { g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); }
          g.drawImage(img, 0, 0, c.width, c.height);
          ok({ src: c.toDataURL(png ? "image/png" : "image/jpeg", .88), ratio: c.height / c.width });
        };
        img.onerror = () => ok(null); img.src = fr.result;
      };
      fr.readAsDataURL(f);
    };
    inp.click();
  });
}
function galerie(fertig) {
  const bilder = app.bilderListe();
  const ov = document.createElement("div"); ov.className = "overlay ab-galerie"; ov.innerHTML = `<div class="ab-gal-box"><div class="ab-gal-kopf">${IC.suche}<input type="search" placeholder="Bilder suchen"></div><div class="ab-gal-raster"></div></div>`;
  document.body.appendChild(ov);
  const raster = $(".ab-gal-raster", ov), inp = $("input", ov);
  const zeigeListe = () => {
    const q = inp.value.trim().toLowerCase();
    const l = bilder.filter(b => !q || b.such.includes(q)).slice(0, 300);
    raster.innerHTML = l.map((b, i) => `<figure data-i="${i}"><img src="${esc(b.src)}" loading="lazy" alt=""><figcaption>${esc(b.titel)}</figcaption></figure>`).join("");
    raster.onclick = async e => { const fg = e.target.closest("figure"); if (!fg) return; const b = l[+fg.dataset.i]; zu(); fertig({ src: b.src, ratio: await bildMasse(b.src) }); };
  };
  const zu = () => { ov.remove(); document.removeEventListener("keydown", esc2, true); };
  const esc2 = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  document.addEventListener("keydown", esc2, true);
  ov.onclick = e => { if (e.target === ov) zu(); };
  inp.oninput = zeigeListe; zeigeListe(); inp.focus();
}

/* ---------- Teilen, Sichern, Laden ---------- */
const b64u = buf => { let s = ""; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const vonB64u = s => { const b = atob(s.replace(/-/g, "+").replace(/_/g, "/")); const a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
async function packen(obj) { const s = new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream("deflate-raw")); return b64u(await new Response(s).arrayBuffer()); }
async function entpacken(t) { const s = new Blob([vonB64u(t)]).stream().pipeThrough(new DecompressionStream("deflate-raw")); return JSON.parse(await new Response(s).text()); }
async function kleinesBild(src) {
  if (!src.startsWith("data:")) return src;
  return new Promise(ok => { const i = new Image(); i.onload = () => { const s = Math.min(1, 520 / Math.max(i.width, i.height)); const c = document.createElement("canvas"); c.width = i.width * s; c.height = i.height * s; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", .6)); }; i.onerror = () => ok(""); i.src = src; });
}
async function teilen() {
  const kopie = JSON.parse(JSON.stringify(doc)); delete kopie.id;
  for (const b of kopie.bs) if (b.src) b.src = await kleinesBild(b.src);
  for (const f of kopie.frei) f.src = await kleinesBild(f.src);
  const url = location.href.split("#")[0] + "#/arbeitsblatt/teilen/" + await packen(kopie);
  try { await navigator.clipboard.writeText(url); meldung("Link kopiert"); } catch { prompt("Link zum Teilen:", url); }
}
async function teilenOeffnen(daten) {
  const schon = ABSpeicher.liste().find(d => d.quelle === daten.slice(0, 64) + daten.length);
  if (schon) { ABSpeicher.setze(schon.id); return; }
  try { const d = await entpacken(daten); d.quelle = daten.slice(0, 64) + daten.length; await ABSpeicher.neu(d); }
  catch { meldung("Der Link ist leider beschädigt."); }
}
function sichern() {
  const blob = new Blob([JSON.stringify({ arbeitsblatt: 1, ...doc }, null, 1)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = dateiname(doc) + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function laden() {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
  inp.onchange = async () => {
    try { const d = JSON.parse(await inp.files[0].text()); if (!d.bs || !d.s) throw 0; delete d.arbeitsblatt; const neu = await ABSpeicher.neu(d); location.hash = "#/arbeitsblatt/" + neu.id; }
    catch { meldung("Diese Datei ist kein Arbeitsblatt."); }
  };
  inp.click();
}
const dateiname = d => (d.s.titel || d.name || "Arbeitsblatt").replace(/[^\p{L}\p{N} _.-]+/gu, "").trim().replace(/\s+/g, " ") || "Arbeitsblatt";
/* bleibt stehen, bis die Arbeit fertig ist (mit Drehkreis) */
function arbeitet(t) {
  const m = document.createElement("div"); m.className = "ab-meldung arbeitet"; m.innerHTML = `<span class="ab-dreh"></span>${esc(t)}`; document.body.appendChild(m);
  return { fertig(t2) { if (t2) { m.classList.remove("arbeitet"); m.textContent = t2; setTimeout(() => m.classList.add("weg"), 1600); setTimeout(() => m.remove(), 2100); } else { m.classList.add("weg"); setTimeout(() => m.remove(), 400); } } };
}
function meldung(t) { const m = document.createElement("div"); m.className = "ab-meldung"; m.textContent = t; document.body.appendChild(m); setTimeout(() => m.classList.add("weg"), 1800); setTimeout(() => m.remove(), 2300); }

/* ---------- Ausgabe-Auswahl (Blatt / mit Lösungen / nur Lösungen) ---------- */
function ausgabeMenue(knopf, fn) {
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop";
  pop.innerHTML = [["blatt", "Arbeitsblatt"], ["beide", "Mit Lösungsblatt"], ["loes", "Nur Lösungen"]].map(([v, n]) => `<button data-v="${v}">${n}</button>`).join("");
  document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect(); pop.style.top = r.bottom + 6 + "px"; pop.style.left = Math.min(innerWidth - 200, r.left - 60) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!e.target.closest(".ab-pop")) zu(); };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
  pop.onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; zu(); fn(b.dataset.v); };
}
function seitenFuer(art) {
  const out = [];
  const L1 = layout(doc, { loes: false }), L2 = art !== "blatt" ? layout(doc, { loes: true }) : null;
  if (art !== "loes") L1.seiten.forEach(p => out.push(seiteSvg(L1, p, doc, { id: "a" })));
  if (L2) L2.seiten.forEach(p => out.push(seiteSvg(L2, p, doc, { id: "l" }).replace("</svg>", `${AB.txt(L2.W - L2.m, L2.m - 4, "Lösung", { fam: "Andika", size: 9, b: true, farbe: AB.FARBE.loes, anchor: "rechts" })}</svg>`)));
  return { svgs: out, W: L1.W, H: L1.H };
}
function drucken(art) {
  const { svgs, W, H } = seitenFuer(art);
  $("#abDruckbox")?.remove(); $("#abDruckStil")?.remove();
  const box = document.createElement("div"); box.id = "abDruckbox"; box.innerHTML = svgs.map(s => `<div class="ab-druckseite">${s}</div>`).join("");
  document.body.appendChild(box);
  const st = document.createElement("style"); st.id = "abDruckStil"; st.textContent = `@page{size:${W === 297 ? "A4 landscape" : "A4"};margin:0} .ab-druckseite svg{width:${W}mm;height:${H}mm}`;
  document.head.appendChild(st);
  document.body.classList.add("ab-druckt");
  const fertig = () => { document.body.classList.remove("ab-druckt"); box.remove(); st.remove(); window.removeEventListener("afterprint", fertig); };
  window.addEventListener("afterprint", fertig);
  setTimeout(() => window.print(), 60);
}
async function exportieren(wie, art) {
  const m = arbeitet(wie === "pdf" ? "PDF wird erstellt …" : "Word-Datei wird erstellt …");
  await new Promise(r => setTimeout(r, 30));
  try {
    await app.ladeSkript("js/blatt/export.js");
    const blob = wie === "pdf" ? await AB.exportPdf(doc, seitenFuer(art)) : await AB.exportWord(doc, art);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = dateiname(doc) + (art === "loes" ? " Lösungen" : "") + (wie === "pdf" ? ".pdf" : ".docx"); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    m.fertig(wie === "pdf" ? "PDF ist fertig." : "Word-Datei ist fertig.");
  } catch (e) { console.error(e); m.fertig(); meldung("Export fehlgeschlagen."); }
}

/* ---------- Neues Blatt / Vorlagen ---------- */
function neuMenue(knopf) {
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop breit";
  pop.innerHTML = `<button data-v="-1">Leeres Blatt</button>${(AB.VORLAGEN || []).map((v, i) => `<button data-v="${i}">${esc(v.name)}<small>${esc(v.kurz || "")}</small></button>`).join("")}`;
  document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect(); pop.style.top = r.bottom + 6 + "px"; pop.style.left = r.left + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!e.target.closest(".ab-pop")) zu(); };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
  pop.onclick = async e => {
    const b = e.target.closest("[data-v]"); if (!b) return; zu();
    const v = AB.VORLAGEN?.[+b.dataset.v];
    const n = ABSpeicher.leer(v ? v.name : "Arbeitsblatt " + (ABSpeicher.liste().length + 1));
    if (v) { Object.assign(n.s, v.s || {}); n.s.titel = v.titel ?? v.name; n.bs = v.bs().map(x => { const bb = { ...neuerBaustein(x.typ), ...x }; if (B[x.typ].gen && !x.ohneGen) B[x.typ].gen(bb); return bb; }); }
    const d = await ABSpeicher.neu(n); wahl = null; location.hash = "#/arbeitsblatt/" + d.id;
  };
}

/* ---------- Ereignisse ---------- */
function binden() {
  const ul = $("#unterleiste");
  ul.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    switch (b.id) {
      case "abNeu": neuMenue(b); break;
      case "abRueck": rueck(); break;
      case "abVor": vor(); break;
      case "abLoes": zeigeLoes = !zeigeLoes; leisteZustand(); zeichne(); break;
      case "abLeeren": if (doc.bs.length && confirm("Alle Bausteine von diesem Blatt entfernen?")) { merken(); doc.bs = []; doc.frei = []; wahl = null; geaendert(true); } break;
      case "abTeilen": teilen(); break;
      case "abSichern": sichern(); break;
      case "abLaden": laden(); break;
      case "abDruck": ausgabeMenue(b, drucken); break;
      case "abPdf": ausgabeMenue(b, art => exportieren("pdf", art)); break;
      case "abWord": ausgabeMenue(b, art => exportieren("word", art)); break;
    }
  };
  const seiten = $("#abSeiten");
  seiten.addEventListener("pointerdown", e => {
    if (geteilt) return;
    const wz = e.target.closest(".ab-bs-wz button");
    if (wz) return;
    const fr = e.target.closest(".ab-frei");
    if (fr) { const f = doc.frei.find(x => x.id === fr.dataset.frei); if (wahlFrei !== f.id) { wahlFrei = f.id; wahl = null; zeigeEig(); $$(".ab-frei").forEach(el => el.classList.toggle("gewaehlt", el.dataset.frei === f.id)); $$(".ab-bs.gewaehlt").forEach(el => el.classList.remove("gewaehlt")); } freiZiehen(e, f, e.target.closest(".ab-griff") ? "groesse" : "ort"); return; }
    const rand = e.target.closest(".ab-rand");
    if (rand) { randZiehen(e, rand.closest(".ab-bs").dataset.id, rand.dataset.rand); return; }
    if (e.target.closest(".ab-kopfwahl")) { if (!e.target.closest(".ab-bs-wz")) { if (wahl !== "#kopf") { wahl = "#kopf"; wahlFrei = null; zeichne(); zeigeEig(); } setTimeout(() => feldFokus("titel")); } return; }
    const unten = e.target.closest(".ab-unten");
    if (unten) { untenZiehen(e, unten.closest(".ab-bs").dataset.id); return; }
    const bs = e.target.closest(".ab-bs");
    if (bs) {
      const id = bs.dataset.id, zEl = e.target.closest(".ab-zone"), zi = zEl ? +zEl.dataset.zi : -1, pt = { x: e.clientX, y: e.clientY };
      ziehStart(e, { id, klick: () => { if (wahl !== id || wahlFrei) { wahl = id; wahlFrei = null; zeichne(); zeigeEig(); } if (zi >= 0) zoneOeffnen(id, zi, pt); } });
      return;
    }
    if (e.target.closest(".ab-seite") || e.target === seiten || e.target.id === "abMitte") { if (wahl || wahlFrei) { wahl = null; wahlFrei = null; zeichne(); zeigeEig(); } }
  });
  seiten.addEventListener("click", e => {
    const kb = e.target.closest(".ab-kopfwahl .ab-bs-wz button");
    if (kb) { kopfAktion(kb.dataset.k); return; }
    const bt = e.target.closest(".ab-bs-wz button"); if (!bt) return;
    const id = bt.closest(".ab-bs").dataset.id, a = bt.dataset.a;
    if (a === "hoch") verschiebe(id, -1); else if (a === "runter") verschiebe(id, 1); else if (a === "kopie") dupliziere(id); else if (a === "weg") entferne(id);
  });
  seiten.addEventListener("dblclick", e => { const bs = e.target.closest(".ab-bs"); if (!bs) return; const f = $("#abEig .ab-ce, #abEig textarea, #abEig input[type=text]"); f?.focus(); if (f?.select) f.select(); else if (f) { const r = document.createRange(); r.selectNodeContents(f); getSelection().removeAllRanges(); getSelection().addRange(r); } });
  $("#abMitte").addEventListener("pointerdown", e => { if (e.target.id === "abMitte" && (wahl || wahlFrei)) { wahl = null; wahlFrei = null; zeichne(); zeigeEig(); } });
  if (!tastenAn) { document.addEventListener("keydown", tasten, true); window.addEventListener("resize", planeRender); document.addEventListener("mousemove", kopfMaus); tastenAn = true; }
}
/* Kopfzeile erscheint nur, wenn die Maus an den oberen Rand geht */
function kopfMaus(e) {
  const b = document.body;
  if (e.clientY <= 8) { if (!b.classList.contains("kopf-zeigen")) b.classList.add("kopf-zeigen"); return; }
  if (b.classList.contains("kopf-zeigen") && !e.target.closest?.("#kopf, .land-menue, .gs-menue") && e.clientY > $("#kopf").getBoundingClientRect().bottom) b.classList.remove("kopf-zeigen");
}
function kopfAktion(a, schritt = 1) {
  merken(a !== "linie");
  const s = doc.s;
  if (a === "linie") s.kopfLinie = s.kopfLinie === false;
  else if (a === "weg") s.kopfLinie = false;
  else s.kopfAbstand = Math.max(0, Math.min(60, (+s.kopfAbstand || 0) + (a === "runter" ? schritt : -schritt)));
  geaendert(true);
}
function tasten(e) {
  if (!$("#abEditor")) return;
  if ($(".overlay:not([hidden])") && !e.target.closest?.(".ab-galerie")) return;
  const imFeld = e.target.matches?.("input, textarea, select, [contenteditable]");
  const strg = e.ctrlKey || e.metaKey;
  if (strg && e.key.toLowerCase() === "p") { e.preventDefault(); e.stopImmediatePropagation(); drucken("blatt"); return; }
  if (geteilt) return;
  if (strg && !imFeld && (e.key.toLowerCase() === "z" && !e.shiftKey)) { e.preventDefault(); e.stopImmediatePropagation(); rueck(); return; }
  if (strg && !imFeld && (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey))) { e.preventDefault(); e.stopImmediatePropagation(); vor(); return; }
  if (e.key === "Escape") { if (imFeld) { e.target.blur(); e.stopImmediatePropagation(); return; } if (wahl || wahlFrei) { e.stopImmediatePropagation(); wahl = null; wahlFrei = null; zeichne(); zeigeEig(); } return; }
  if (imFeld) return;
  if (wahl === "#kopf") {
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); e.stopImmediatePropagation(); kopfAktion("weg"); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); e.stopImmediatePropagation(); kopfAktion(e.key === "ArrowDown" ? "runter" : "hoch", e.shiftKey ? 5 : 1); return; }
  }
  if ((e.key === "Delete" || e.key === "Backspace") && (wahl || wahlFrei)) { e.preventDefault(); e.stopImmediatePropagation(); if (wahl) entferne(wahl); else { merken(); doc.frei = doc.frei.filter(x => x.id !== wahlFrei); wahlFrei = null; geaendert(true); } return; }
  if (strg && e.key.toLowerCase() === "d" && wahl) { e.preventDefault(); e.stopImmediatePropagation(); dupliziere(wahl); return; }
  if ((e.key === "ArrowUp" || e.key === "ArrowDown") && !strg) {
    e.preventDefault(); e.stopImmediatePropagation();
    const d = e.key === "ArrowUp" ? -1 : 1;
    if (e.altKey && wahl) { verschiebe(wahl, d); return; }
    if (!doc.bs.length) return;
    const i = idx(wahl), j = i < 0 ? (d > 0 ? 0 : doc.bs.length - 1) : Math.max(0, Math.min(doc.bs.length - 1, i + d));
    wahl = doc.bs[j].id; wahlFrei = null; zeichne(); zeigeEig();
    $(`.ab-bs[data-id="${wahl}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}

/* ---------- Alle Blätter: Übersicht mit Vorschau, Suche, Filter und Sortierung ---------- */
const FACH = { mathe: "Mathematik", deutsch: "Deutsch", sache: "Sachunterricht" };
function fachVon(d) {
  const n = {}; for (const b of d.bs || []) { const k = B[b.typ]?.kat; if (FACH[k]) n[k] = (n[k] || 0) + 1; }
  const ks = Object.keys(n); return !ks.length ? "" : ks.length === 1 ? ks[0] : "gemischt";
}
const vorschauCache = new Map();
function vorschau(d) {
  const key = d.id + ":" + (d.geaendert || 0);
  if (vorschauCache.has(key)) return vorschauCache.get(key);
  let svg = "";
  try { const Lx = layout(d, { loes: false }); svg = Lx.seiten.length ? seiteSvg(Lx, Lx.seiten[0], d, { id: "v" + d.id }) : ""; } catch (e) { console.error(e); }
  vorschauCache.set(key, svg); return svg;
}
let bAnsicht = lsGet("abAlle", { sort: "geaendert", klasse: "", fach: "", q: "" });
function zeigeBrowser() {
  document.body.classList.remove("ab-modus", "ab-geteilt", "kopf-zeigen");
  app.kopf("");
  const docs = ABSpeicher.liste();
  app.unterleiste(`<a href="#/arbeitsblatt/alle" class="ul-l aktiv">Alle Blätter</a><button class="ab-plus" id="abNeu" data-tip="Neues Blatt">${IC.plus}</button>`);
  const h = app.haupt();
  const seg = (k, o) => `<div class="ab-seg klein" data-filter="${k}">${o.map(([v, n]) => `<button data-v="${v}" class="${(bAnsicht[k] || "") === v ? "an" : ""}">${n}</button>`).join("")}</div>`;
  h.innerHTML = `<div class="ab-alle-seite">
    <div class="ab-alle-leiste">
      <div class="ab-bib-suche">${IC.suche}<input type="search" id="abAlleSuche" placeholder="Blätter suchen" value="${esc(bAnsicht.q || "")}"></div>
      ${seg("klasse", [["", "Alle Klassen"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]])}
      ${seg("fach", [["", "Alle Fächer"], ["mathe", "Mathe"], ["deutsch", "Deutsch"], ["sache", "Sache"], ["gemischt", "Gemischt"]])}
      <select id="abAlleSort"><option value="geaendert">Zuletzt bearbeitet</option><option value="erstellt">Neueste zuerst</option><option value="name">Name</option><option value="klasse">Klassenstufe</option></select>
    </div>
    <div id="abAlleListe"></div></div>`;
  $("#abAlleSort").value = bAnsicht.sort;
  const liste = () => {
    const q = (bAnsicht.q || "").toLowerCase();
    let ds = docs.filter(d => (!bAnsicht.klasse || String(d.s.klasse || "") === bAnsicht.klasse) && (!bAnsicht.fach || fachVon(d) === bAnsicht.fach)
      && (!q || [d.name, d.s.titel, d.s.ordner, ...(d.bs || []).map(b => B[b.typ]?.name)].join(" ").toLowerCase().includes(q)));
    const sort = { geaendert: (a, b) => (b.geaendert || 0) - (a.geaendert || 0), erstellt: (a, b) => (b.erstellt || 0) - (a.erstellt || 0), name: (a, b) => (a.name || "").localeCompare(b.name || "", "de"), klasse: (a, b) => (+a.s.klasse || 9) - (+b.s.klasse || 9) || (a.name || "").localeCompare(b.name || "", "de") }[bAnsicht.sort] || (() => 0);
    ds.sort(sort);
    // nach Ordnern gruppieren; Blätter ohne Ordner zuletzt
    const gruppen = new Map(); for (const d of ds) { const o = (d.s.ordner || "").trim(); if (!gruppen.has(o)) gruppen.set(o, []); gruppen.get(o).push(d); }
    const namen = [...gruppen.keys()].sort((a, b) => !a ? 1 : !b ? -1 : a.localeCompare(b, "de"));
    const datum = t => t ? new Date(t).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: "numeric" }) : "";
    const karte = d => { const f = fachVon(d); return `<div class="ab-karte" data-id="${d.id}"><div class="ab-karte-bild" data-vorschau="${d.id}"></div>
      <div class="ab-karte-text"><b>${esc(d.name || "Arbeitsblatt")}</b><span>${[d.s.klasse ? "Klasse " + d.s.klasse : "", FACH[f] || (f === "gemischt" ? "Gemischt" : ""), datum(d.geaendert)].filter(Boolean).map(esc).join(" · ")}</span></div>
      <div class="ab-karte-wz"><button class="ab-ik klein" data-a="kopie" data-tip="Duplizieren">${IC.kopie}</button><button class="ab-ik klein" data-a="weg" data-tip="Löschen">${IC.muell}</button></div></div>`; };
    $("#abAlleListe").innerHTML = ds.length ? namen.map(n => `${gruppen.size > 1 || n ? `<h3 class="ab-alle-ordner">${esc(n || "Ohne Ordner")}<small>${gruppen.get(n).length}</small></h3>` : ""}<div class="ab-alle-raster">${gruppen.get(n).map(karte).join("")}</div>`).join("")
      : `<div class="ab-alle-leer">Keine Blätter gefunden.</div>`;
    // Vorschauen erst zeichnen, wenn sie sichtbar werden
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const d = ABSpeicher.holen(e.target.dataset.vorschau); if (d) { migrieren(d); e.target.innerHTML = vorschau(d); } }), { rootMargin: "200px" });
    $$("[data-vorschau]").forEach(el => io.observe(el));
  };
  liste();
  const merke = () => lsSet("abAlle", bAnsicht);
  $("#abAlleSuche").oninput = e => { bAnsicht.q = e.target.value; merke(); liste(); };
  $("#abAlleSort").onchange = e => { bAnsicht.sort = e.target.value; merke(); liste(); };
  $$("[data-filter]").forEach(sg => sg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; bAnsicht[sg.dataset.filter] = bt.dataset.v; merke(); $$("button", sg).forEach(x => x.classList.toggle("an", x === bt)); liste(); });
  $("#abAlleListe").onclick = async e => {
    const k = e.target.closest(".ab-karte"); if (!k) return;
    const d = ABSpeicher.holen(k.dataset.id), a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "weg") { if (confirm(`„${d.name}“ wirklich löschen? Das lässt sich nicht rückgängig machen.`)) { await ABSpeicher.loesche(d.id); zeigeBrowser(); } return; }
    if (a === "kopie") { const n = JSON.parse(JSON.stringify(d)); n.name = (d.name || "Arbeitsblatt") + " (Kopie)"; await ABSpeicher.neu(n); zeigeBrowser(); return; }
    location.hash = "#/arbeitsblatt/" + d.id;
  };
  $("#unterleiste").onclick = e => { const b = e.target.closest("#abNeu"); if (b) neuMenue(b); };
}

return { zeige, weg };
})();
