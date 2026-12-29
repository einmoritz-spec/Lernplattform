/* Arbeitsblatt – Editor */
window.ABEditor = (() => {
"use strict";
const { B, KAT, LINEATUR, SYM, FAM_NAME, uid, x: esc, layout, seiteSvg, BRUCH, bruch, ABSTAND } = AB;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const lsGet = (k, d) => { try { const v = localStorage.getItem("gsp." + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem("gsp." + k, JSON.stringify(v)); } catch {} };

/* Dunkler Modus: nur die Oberfläche (dunkelgrau, Blatt grau); Druck, PDF und Word bleiben weiß */
/* Umschalten und Akzentfarbe gemeinsam mit dem Portal: js/darstellung.js */
GSD.anwenden();
const istDunkel = GSD.istDunkel;
const IC = {
  sonne: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
  mond: '<svg viewBox="0 0 24 24"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>',
  rueck: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
  vor: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>',
  auge: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  augeZu: '<svg viewBox="0 0 24 24"><path d="M3 12s1.4-2.4 4-4.4M10.3 5.2c.6-.1 1.1-.2 1.7-.2 6 0 10 7 10 7s-.9 1.6-2.7 3.4M17.2 17.3C15.7 18.3 14 19 12 19c-6 0-10-7-10-7"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/></svg>',
  teilen: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
  sichern: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  einfuegen: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>',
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
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  ordner: '<svg viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  qr: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><path d="M14 14h2.5v2.5M20.5 14v.01M14 20.5h.01M17.5 20.5h3v-3"/></svg>',
  hochf: '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="1.5"/></svg>',
  querf: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="1.5"/></svg>',
  rand: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8.5 7h7M8.5 10.5h7M8.5 14h7M8.5 17.5h4" stroke-dasharray="1.5 1.6"/></svg>',
  loch: '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="14" height="18" rx="1.5"/><circle cx="9.5" cy="8.5" r="1.3"/><circle cx="9.5" cy="15.5" r="1.3"/></svg>',
  umbruch: '<svg viewBox="0 0 24 24"><path d="M6 3v5h12V3M6 21v-5h12v5"/><path d="M3 12h3M9 12h2M13 12h2M18 12h3"/></svg>',
  seitenzahl: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M10.5 17h3"/></svg>',
  nummer: '<svg viewBox="0 0 24 24"><circle cx="6.5" cy="7" r="2.8"/><circle cx="6.5" cy="17" r="2.8"/><path d="M12 7h8M12 17h8"/></svg>',
  lupe: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/></svg>',
  lupeKlein: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/></svg>',
  breite: '<svg viewBox="0 0 24 24"><path d="M4 5v14M20 5v14M7.5 12h9M10 9.5L7.5 12l2.5 2.5M14 9.5l2.5 2.5-2.5 2.5"/></svg>',
  optionen: '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
  leiste: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M5 7V5h14v2M12 5v14M9 19h6"/></svg>',
  ueberschrift: '<svg viewBox="0 0 24 24"><path d="M6 5v14M16 5v14M6 12h10M19 19v-6l-2 1"/></svg>',
  bild: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-9 8"/></svg>',
  linien: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  tabelle: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/></svg>',
  kategorie: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
  lesehilfe: '<svg viewBox="0 0 24 24"><path d="M3 9h18"/><path d="M4 13c1.5 3 5.5 3 7 0M13 13c1.5 3 5.5 3 7 0"/></svg>',
  vorlage: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h5"/></svg>',
  sterne: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
  mehrfach: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="13" width="7" height="7" rx="1.5"/><path d="M5 15.5l2 2 3.5-4M14.5 6.5l2 2 3.5-4"/></svg>',
  schrift: '<svg viewBox="0 0 24 24"><path d="M4 19L9.5 5h1L16 19M6.3 14h7.4M17 19v-6.5a2.3 2.3 0 0 1 4.5 0V19M17 16h4.5"/></svg>',
};
const LOGO = '<svg viewBox="0 0 32 32" style="stroke:none"><rect width="32" height="32" rx="9" fill="#2d6cdf"/><g transform="rotate(45 16 16)"><rect x="13" y="5" width="6" height="16" rx="1" fill="#fff"/><rect x="13" y="5" width="6" height="3.2" rx="1" fill="#f6c445"/><path d="M13 21h6l-3 5.5z" fill="#fff"/><path d="M15 24.2h2l-1 1.9z" fill="#0f172a"/></g></svg>';

let app = null, doc = null, wahl = null, wahlFrei = null, zeigeLoes = false, geteilt = false;
let L = null, k = 3.2;
const hist = new Map();
let letzterPush = 0, renderGeplant = false, tastenAn = false;
const bibOffen = new Set(lsGet("abBibZuletzt", [])); // nur die zuletzt genutzte Kategorie (mit Oberkategorien) bleibt offen
let bibZu = lsGet("abBibZu", false), eigZu = false;
/* Menüband: aktiver Reiter, Datei-Ansicht, Zoom (0 = Seitenbreite) */
let reiter = lsGet("abReiter", "start"), kontextReiter = false, dateiSeite = null, zoom = lsGet("abZoom", 0);
let restFelder = [], bandPop = null, expArt = lsGet("abExpArt", "blatt");
/* Tablet/Handy: Bausteine und Optionen als Schubladen, Menüband am Handy als aufklappendes Feld */
let bibAuf = false, eigAuf = false, bandAuf = false, menueT = 0;
/* Touch-Geräte: Suchfelder in Auswahllisten nicht automatisch fokussieren, sonst springt die Tastatur auf */
const beruehrung = () => matchMedia("(hover: none), (pointer: coarse)").matches;
const istSchmal = () => innerWidth <= 1100, istHandy = () => innerWidth <= 700;
/* Auf Touch-Geräten bekommt der Editor die echte Gerätebreite (sonst Desktop-Ansicht mit 1280 px) */
const VP_ALT = "width=1280", VP_MOBIL = "width=device-width, initial-scale=1, viewport-fit=cover";
const mobilGeraet = () => screen.width < 1280 || matchMedia("(hover: none)").matches;
/* Neue Touch-Bedienung (Dez. 2026, plan/TOUCH_PLAN.md): abschaltbar im Menü am Blattnamen – dann gilt die alte Bedienung unverändert */
let touchNeu = lsGet("abTouchNeu", true), eigVoll = false, zoomVorTn = null, langDruck = false, letzterTouch = 0, pinch = null;
const tn = () => touchNeu && !geteilt && (beruehrung() || istSchmal());
const tq = () => tn() && !istSchmal() && beruehrung(); // Tablet quer
/* Finger oder Eingabestift (S Pen, Apple Pencil): Auf dem Tablet scrollt auch der Stift beim Wischen, also gilt für ihn dieselbe Bedienung */
const finger = e => e.pointerType === "touch" || (e.pointerType === "pen" && tn());
/* Griffe (Ecken, Ränder, Zeilen, freie Bilder): Es zählt nur der Finger, der den Griff hält. Bricht das Gerät die Berührung ab, gilt das als Loslassen –
   sonst bliebe der Griff am nächsten Finger hängen */
let griffZeiger = null, griffTipp = { el: "", t: 0 };
for (const typ of ["pointermove", "pointerup", "pointercancel"]) window.addEventListener(typ, e => {
  if (griffZeiger === null) return;
  if (e.pointerId !== griffZeiger) { e.stopImmediatePropagation(); return; }
  if (typ === "pointermove") return;
  griffZeiger = null;
  if (typ === "pointercancel") document.dispatchEvent(new PointerEvent("pointerup", { pointerId: e.pointerId, pointerType: e.pointerType, clientX: e.clientX, clientY: e.clientY }));
}, true);
function viewport(mobil) { const m = document.querySelector('meta[name="viewport"]'); if (!m) return; const v = mobil ? VP_MOBIL + (touchNeu ? ", interactive-widget=resizes-content" : "") : VP_ALT; if (m.content !== v) m.content = v; }
function layoutKlassen() {
  const ed = $("#abEditor"); if (!ed) return;
  const schmal = istSchmal(), handy = istHandy(), t = tn();
  if (!schmal) { bibAuf = false; eigAuf = false; bandAuf = false; }
  if (!eigAuf) eigVoll = false;
  ed.classList.toggle("schmal", schmal); ed.classList.toggle("handy", handy);
  ed.classList.toggle("bib-zu", !schmal && bibZu); ed.classList.toggle("eig-zu", !schmal && eigZu);
  ed.classList.toggle("bib-auf", schmal && bibAuf); ed.classList.toggle("eig-auf", schmal && eigAuf);
  ed.classList.toggle("tn", t); ed.classList.toggle("tq", tq()); ed.classList.toggle("eig-voll", t && handy && eigVoll);
  const r = $("#abRahmen"); r?.classList.toggle("schmal", schmal); r?.classList.toggle("handy", handy); r?.classList.toggle("band-auf", handy && bandAuf);
  r?.classList.toggle("tn", t);
  $$("#abDaumen [data-dm]").forEach(b => b.classList.toggle("an", { bib: bibAuf, blatt: bandAuf, loes: zeigeLoes }[b.dataset.dm] || false));
}
function bibUmschalten(an = undefined) {
  if (istSchmal()) { bibAuf = an ?? !bibAuf; if (bibAuf) { eigAuf = false; menueT = Date.now(); bibKatSync(); } }
  else { bibZu = an === undefined ? !bibZu : !an; lsSet("abBibZu", bibZu); }
  layoutKlassen(); planeRender();
}
function eigUmschalten(an = undefined) {
  if (istSchmal()) { eigAuf = an ?? !eigAuf; if (eigAuf) { bibAuf = false; bandAuf = false; menueT = Date.now(); } }
  else { eigZu = an === undefined ? !eigZu : !an; lsSet("abEigZu", eigZu); }
  layoutKlassen(); baueBand(); planeRender();
}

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

/* Klassenübersicht braucht Querformat: allein auf dem Blatt wird es automatisch gesetzt (und zurückgenommen), sonst ein Hinweis */
function bewertungFormat() {
  const bw = doc.bs.filter(b => b.typ === "bewertung"); if (!bw.length || geteilt) return;
  const quer = bw.some(b => b.form === "klasse"), allein = doc.bs.every(b => b.typ === "bewertung" || b.typ === "umbruch");
  if (quer && doc.s.format !== "quer") { if (allein) { doc.s.format = "quer"; doc.s.querAuto = true; } else if (!doc.s.querHinweis) { doc.s.querHinweis = true; meldung("Klassenübersicht: besser Seite → Querformat"); } }
  else if (!quer && doc.s.querAuto && doc.s.format === "quer") { doc.s.format = "hoch"; delete doc.s.querAuto; }
}
function geaendert(panel) {
  bewertungFormat();
  // Format je Aufgabe verwerfen, sobald dieselbe Einstellung für den ganzen Baustein umgestellt wurde
  for (const b of doc.bs) if (b.iv) {
    for (const [i, o] of Object.entries(b.iv)) { for (const [k, w] of Object.entries(o)) if (!Array.isArray(w) || b[k] !== w[1] || b[k] === w[0]) delete o[k]; if (!Object.keys(o).length) delete b.iv[i]; }
    if (!Object.keys(b.iv).length) delete b.iv;
  }
  ABSpeicher.speichere(doc); gespeichert();
  app.zaehler?.();
  planeRender();
  if (panel) { zeigeEig(); bandPop?.neu(); }
  leisteZustand();
}
function planeRender() { if (renderGeplant) return; renderGeplant = true; requestAnimationFrame(() => { renderGeplant = false; zeichne(); }); }

/* ---------- Bausteine ---------- */
function neuerBaustein(typ) {
  const def = B[typ];
  const b = { id: uid(), typ, br: "1", ...(def.neu ? JSON.parse(JSON.stringify(def.neu())) : {}) };
  // Voreinstellung der Klassenstufe des Blatts (Zahlenraum usw.)
  const kv = doc?.s?.klasse && AB.klassenVorgabe ? AB.klassenVorgabe(typ, doc.s.klasse, doc.s.hj) : null;
  if (kv) Object.assign(b, kv);
  if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw;
  if (def.gen) def.gen(b);
  return b;
}
/* eigene Bausteine: gespeicherte Kopie mit neuer Kennung einsetzen */
/* Kategorie auf-/zuklappen; beim Zuklappen schließen sich auch alle Unterkategorien */
function katKlapp(kat, merke) {
  const auf = kat.classList.toggle("offen");
  if (!auf) $$(".ab-kat.offen", kat).forEach(u => { u.classList.remove("offen"); if (merke) merke.delete(u.dataset.kat); });
  if (merke) auf ? merke.add(kat.dataset.kat) : merke.delete(kat.dataset.kat);
}
function bibKatSync() { $$("#abBib .ab-kat").forEach(k => k.classList.toggle("offen", bibOffen.has(k.dataset.kat))); const s = $("#abBibSuche"); if (s?.value) { s.value = ""; s.oninput?.({ target: s }); } $("#abBib .ab-bib-liste")?.scrollTo(0, 0); }
function ausInfo(info) {
  if (info.neu) zuletztMerken(info);
  // zuletzt genutzte Kategorie beim nächsten Öffnen aufgeklappt lassen, alle anderen zu
  if (info.el) { const kats = []; let k = info.el.closest(".ab-kat"); while (k) { kats.push(k.dataset.kat); k = k.parentElement.closest(".ab-kat"); } if (kats.length) { bibOffen.clear(); kats.forEach(x => bibOffen.add(x)); lsSet("abBibZuletzt", kats); } }
  if (info.preset) { const pb = presetBaustein(info.preset); if (pb) return pb; }
  if (info.vor && info.neu) { const b = neuerBaustein(info.neu); try { Object.assign(b, JSON.parse(info.vor)); } catch {} B[info.neu]?.gen?.(b); return b; }
  const e = info.eigen && ABSpeicher.eigene("baustein").find(x => x.id === info.eigen);
  if (!e) return neuerBaustein(info.neu);
  const b = JSON.parse(JSON.stringify(e.daten)); b.id = uid(); delete b.nz; return b;
}
async function bausteinMerken(id) {
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const def = B[b.typ], anw = AB.ausHtml?.(b.anw || "")?.trim() || "";
  const daten = JSON.parse(JSON.stringify(b)); delete daten.id; delete daten.nz; delete daten.ref;
  const name = (def?.name || "Baustein") + (anw ? " – " + (anw.length > 34 ? anw.slice(0, 32) + "…" : anw) : "");
  await ABSpeicher.eigenesSpeichern({ art: "baustein", name, typ: b.typ, daten });
  bibOffen.add("eigene"); baueBib(); meldung("Unter „Meine Bausteine“ gespeichert");
}
async function blattAlsVorlage() {
  const daten = JSON.parse(JSON.stringify(doc)); for (const k of ["id", "erstellt", "geaendert", "geoeffnet", "quelle"]) delete daten[k]; delete daten.s.ordner;
  await ABSpeicher.eigenesSpeichern({ art: "blatt", name: doc.name || "Vorlage", daten });
  meldung("Als Vorlage gespeichert");
}
/* Checklisten und Bewertungsbögen bringen Titel und Namenszeile selbst mit: Blattkopf ausblenden, sonst doppelt */
function kopfFuerBogen(b) {
  /* Steckbriefe: auf einem sonst leeren Blatt Querformat ohne Blattkopf (zwei Steckbriefe pro Seite) */
  const bl = B[b.typ]?.blatt?.(b); if (bl && doc.bs.every(x => x === b || x.typ === "umbruch")) { Object.assign(doc.s, bl); return; }
  if (b.typ !== "bewertung" || !(doc.s.titel || Object.values(doc.s.kopf || {}).some(Boolean))) return;
  doc.s.titel = ""; doc.s.kopf = {}; meldung("Blattkopf ausgeblendet – der Bogen hat einen eigenen");
}
/* Maße einer einzelnen Seite (Hoch- oder Querformat je Abschnitt) */
function L0Seiten() { return L.seiten; }
/* Hoch-/Querformat einer einzelnen Seite (bzw. ihres Abschnitts bis zum nächsten Seitenumbruch) umschalten */
const formatKnopf = p => geteilt || p.lhTeil || p.vorlage ? "" : `<button class="ab-fmt" data-fmtseite="${p.nr}" data-tip="${p.fmt === "quer" ? "Hochformat" : "Querformat"}">${p.fmt === "quer" ? IC.hochf : IC.querf}</button>`
  + (L.seiten.length > 1 ? `<button class="ab-fmt ab-seite-weg" data-seiteweg="${p.nr}" data-tip="Seite löschen">${IC.muell}</button>` : "");
/* ganze Seite löschen: Bausteine, die auf dieser Seite beginnen, freie Elemente der Seite und ein Seitenumbruch */
function seiteLoeschen(nr) {
  const p = L.seiten[nr]; if (!p || L.seiten.length < 2) return;
  const frueher = new Set(L.seiten.slice(0, nr).flatMap(q => q.stuecke.map(st => st.b.id)));
  const weg = new Set(), fest = [];
  for (const st of p.stuecke) { if (st.umbruch || frueher.has(st.b.id)) continue; if (st.b.fest) fest.push(st.b.id); else weg.add(st.b.id); }
  const umEnde = p.stuecke.find(st => st.umbruch), umStart = p.sek && B[doc.bs.find(b => b.id === p.sek)?.typ]?.umbruch ? p.sek : null;
  if (umEnde) weg.add(umEnde.b.id); else if (umStart) weg.add(umStart);
  const freiWeg = (doc.frei || []).filter(f => (f.seite || 0) === nr);
  if (!weg.size && !freiWeg.length) { if (fest.length) meldung("Gesperrte Bausteine – zum Löschen erst entsperren"); return; }
  merken();
  doc.bs = doc.bs.filter(b => !weg.has(b.id));
  if (doc.frei) doc.frei = doc.frei.filter(f => (f.seite || 0) !== nr).map(f => (f.seite || 0) > nr ? { ...f, seite: f.seite - 1 } : f);
  if (weg.has(wahl)) wahl = null;
  geaendert(true); zeigeEig();
  meldung(fest.length ? `Seite gelöscht · ${fest.length} gesperrt${fest.length === 1 ? "er Baustein bleibt" : "e Bausteine bleiben"}` : "Seite gelöscht – Strg+Z macht es rückgängig");
}
function seiteFormat(nr) {
  const p = L.seiten[nr]; if (!p) return;
  const alt = p.fmt || "hoch", neu = alt === "quer" ? "hoch" : "quer";
  merken();
  const start = p.sek ? doc.bs.findIndex(b => b.id === p.sek) : -1;
  // der nächste Abschnitt behält sein bisheriges Format
  const naechst = doc.bs.findIndex((b, i) => i > start && B[b.typ]?.umbruch);
  if (naechst >= 0 && !doc.bs[naechst].fmt) doc.bs[naechst].fmt = alt;
  if (start < 0) doc.s.format = neu; else doc.bs[start].fmt = neu;
  geaendert(true);
}
/* Hoch-/Querformat für den Seitenabschnitt eines Bausteins festlegen (z. B. Anordnung eines Ausschneidebogens) */
function abschnittFormat(b, fmt) {
  const i = idx(b.id); if (i < 0) return;
  let start = -1, alt = doc.s.format === "quer" ? "quer" : "hoch";
  for (let j = 0; j < i; j++) if (B[doc.bs[j].typ]?.umbruch) { start = j; if (doc.bs[j].fmt === "hoch" || doc.bs[j].fmt === "quer") alt = doc.bs[j].fmt; }
  if (alt === fmt) return;
  const naechst = doc.bs.findIndex((x, j) => j > i && B[x.typ]?.umbruch);
  if (naechst >= 0 && !doc.bs[naechst].fmt) doc.bs[naechst].fmt = alt;
  if (start < 0) doc.s.format = fmt; else doc.bs[start].fmt = fmt;
}
function seiteL(p) { return p ? { ...L, W: p.W || L.W, H: p.H || L.H, cw: p.cw || L.cw, unten: p.unten || L.unten } : L; }
function einfuegen(b, index) {
  merken(); if (!START.has(b.id)) START.set(b.id, JSON.stringify(b));
  // freier Platz (+ auf dem Blatt) gewählt: dort einsetzen, passend breit, Aufgabenzahl an den Platz anpassen
  const pz = index == null && !wahl ? platzZiel : null; platzZiel = null;
  // gleicher Baustein neben einen vorhandenen: zusammenführen statt zweiter Aufgabe mit eigener Aufgabenstellung
  const nb = pz?.nachbar && doc.bs.find(x => x.id === pz.nachbar);
  if (nb && nb.typ === b.typ && !nb.fest && zusammenfuehren(nb, b, pz)) { platzZiel = null; wahl = nb.id; wahlFrei = null; geaendert(true); return; }
  /* Bausteine mit eigener Zusammenführung (z. B. Spielanleitungen zum Ausschneiden): neue Karte in den letzten gleichen Baustein */
  if (B[b.typ]?.zusammen && !pz) { const letzter = [...doc.bs].reverse().find(x => x.typ === b.typ && !x.fest); if (letzter && B[b.typ].zusammen(letzter, b)) { wahl = letzter.id; wahlFrei = null; geaendert(true); return; } }
  if (pz) { index = Math.min(pz.index, doc.bs.length); if (pz.bf < .999) { b.bf = pz.bf; delete b.br; delete b.pos; } anPlatzAnpassen(b, pz); }
  if (index == null) { const i = doc.bs.findIndex(x => x.id === wahl); index = i < 0 ? doc.bs.length : i + 1; }
  if (pz?.neuSeite) { doc.bs.splice(index, 0, neuerBaustein("umbruch")); index++; }
  doc.bs.splice(index, 0, b); wahl = b.id; wahlFrei = null;
  // Bilder liegen frei auf der Seite (überall hin verschiebbar); nur bewusst neben eine Aufgabe gesetzt bleiben sie im Ablauf
  if (b.typ === "bild" && !b.frei && !pz?.neben && !(pz && pz.bf < .999)) zuFrei(b);
  kopfFuerBogen(b);
  geaendert(true);
  requestAnimationFrame(() => requestAnimationFrame(() => $(`.ab-bs[data-id="${esc(b.id)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" })));
}
/* Zwei gleiche Bausteine zu einem: die Elemente des neuen kommen hinten an, der Baustein wird um den freien Platz breiter.
   Geht nur bei Bausteinen mit einer Liste von Elementen (items); sonst wird normal eingefügt. */
function zusammenfuehren(nb, b, pz) {
  const def = B[b.typ];
  try { if (def.gen && !Array.isArray(b.items)) def.gen(b); } catch { return false; }
  if (!Array.isArray(nb.items) || !Array.isArray(b.items) || !b.items.length) return false;
  if (b.iv) { nb.iv = nb.iv || {}; for (const [i, o] of Object.entries(b.iv)) nb.iv[+i + nb.items.length] = JSON.parse(JSON.stringify(o)); }
  nb.items = [...nb.items, ...JSON.parse(JSON.stringify(b.items))];
  if (typeof nb.n === "number" || /^\d+$/.test(nb.n ?? "")) nb.n = nb.items.length;
  if (Array.isArray(nb.sicht) && Array.isArray(b.sicht)) nb.sicht = [...nb.sicht, ...b.sicht];
  const bf = Math.min(1, (nb.bf || 1) + pz.bf + .02); if (bf >= .99) delete nb.bf; else nb.bf = Math.round(bf * 1000) / 1000;
  return true;
}
/* ---------- Freie Plätze: dezentes + unter dem letzten Baustein einer Seite und rechts neben schmalen Bausteinen ---------- */
let platzZiel = null, PLAETZE = [];
function plaetzeFinden() {
  const out = []; if (geteilt) return out;
  let lastIdx = -1;
  const MIN_W = L.cw * .2, MIN_H = 22;
  for (const p of L.seiten) {
    const L = seiteL(p);
    const st = p.stuecke.filter(x => !x.umbruch && !x.frei), x0 = L.m + (p.dx || 0), y0 = L.m + (p.dy || 0), rechts = x0 + L.cw;
    // Zeilen dieser Seite (gleiche Oberkante)
    const zeilen = new Map();
    for (const x of st) { const key = Math.round(x.y * 10); if (!zeilen.has(key)) zeilen.set(key, []); zeilen.get(key).push(x); }
    for (const z of zeilen.values()) {
      if (z.some(x => x.off > 0 || x.h < x.ganz - .01 || bruch(x.b) > .999)) continue;
      const pos = z[0].b.pos || "links"; if (pos !== "links") continue;
      const ende = Math.max(...z.map(x => x.x + x.w)), frei = rechts - ende - ABSTAND, h = Math.max(...z.map(x => x.h));
      if (frei < MIN_W || h < 12) continue;
      let bf = (frei + ABSTAND) / (L.cw + ABSTAND); const r = [.75, 2 / 3, .5, 1 / 3, .25].find(v => v <= bf + .005); if (r) bf = r;
      const letzter = z.reduce((a, x) => idx(x.b.id) > idx(a.b.id) ? x : a);
      out.push({ seite: p.nr, x: ende + ABSTAND, y: z[0].y, w: frei, h, bf: Math.round(bf * 1000) / 1000, index: idx(letzter.b.id) + 1, neben: true, nachbar: letzter.b.id });
    }
    continue;   // kein + auf leeren Flächen unter den Bausteinen – nur neben Bausteinen, wo Platz frei ist
    // unten auf der Seite (auch auf leeren Seiten)
    const unten = L.unten + (p.dy || 0), boden = st.length ? Math.max(...st.map(x => x.y + x.h)) : y0 + (p.nr === 0 && L.kopf.h ? L.kopf.h + 5 : 0);
    const frei = unten - boden - ABSTAND;
    const letzter = st.length ? st.reduce((a, x) => idx(x.b.id) > idx(a.b.id) ? x : a) : null;
    if (letzter) lastIdx = Math.max(lastIdx, idx(letzter.b.id));
    if (frei >= MIN_H) out.push({ seite: p.nr, x: x0, y: boden + ABSTAND, w: L.cw, h: frei, bf: 1, index: letzter ? idx(letzter.b.id) + 1 : Math.min(lastIdx + 1, doc.bs.length), neben: false });
    // unter der letzten Seite: neue Seite beginnen
    if (p === L.seiten[L.seiten.length - 1] && st.length) out.push({ seite: p.nr, x: x0, y: L.H, w: L.cw, h: 0, bf: 1, index: doc.bs.length, neben: false, neuSeite: true });
  }
  return out;
}
const platzHtml = p => PLAETZE.map((q, i) => q.seite !== p.nr ? "" : `<button class="ab-platz${platzZiel && platzZiel.nr === i ? " aktiv" : ""}${q.neben ? " neben" : ""}${q.neuSeite ? " neuseite" : ""}" data-platz="${i}" aria-label="Baustein hier einfügen" data-tip="${q.neben ? "Baustein daneben einfügen" : "Baustein hier einfügen"}" style="left:${q.x / L.W * 100}%;top:${q.y / L.H * 100}%;width:${q.w / L.W * 100}%;height:${(q.neuSeite ? 0 : Math.min(q.h, q.neben ? q.h : 60)) / L.H * 100}%"><span>${IC.plus}</span></button>`).join("");
function platzWaehlen(i) {
  const q = PLAETZE[i]; if (!q) return;
  if (platzZiel && platzZiel.nr === i) { platzZiel = null; zeichne(); return; }
  platzZiel = { ...q, nr: i };
  wahl = null; wahlFrei = null; zeigeEig(); zeichne();
  if (istSchmal()) platzPicker();
  else { if (bibZu) bibUmschalten(true); bibKatSync(); const b = $("#abBib"); b?.classList.remove("blink"); void b?.offsetWidth; b?.classList.add("blink"); }
}
/* Auswahl direkt am + : Schnellzugriff, Suche und alle Bausteine (Kategorien zugeklappt) – links geht es genauso */
function platzPicker() {
  $(".ab-platzpop")?.remove();
  const ziel = $(".ab-platz.aktiv span"), liste = $("#abBib .ab-bib-liste"); if (!ziel || !platzZiel || !liste) return;
  const pop = document.createElement("div"); pop.className = "ab-pop ab-platzpop";
  const schnell = $("#abBib .ab-schnell")?.cloneNode(true), kopie = liste.cloneNode(true);
  $$(".ab-kat", kopie).forEach(k => { k.classList.remove("offen", "treffer"); k.hidden = false; });
  $$(".ab-bib-el", kopie).forEach(el => el.hidden = false);
  $$("[data-eigenweg]", kopie).forEach(el => el.remove());
  pop.innerHTML = `<div class="ab-pp-kopf"><div class="ab-bib-suche">${IC.suche}<input type="search" placeholder="Baustein suchen"></div><button class="ab-ik klein" data-pp="zu" data-tip="Abbrechen (Esc)">${IC.zu}</button></div>`;
  if (schnell) { $$(".ab-bib-el", schnell).forEach(el => el.hidden = false); pop.appendChild(schnell); }
  kopie.className = "ab-pp-liste"; pop.appendChild(kopie);
  document.body.appendChild(pop);
  const r = ziel.getBoundingClientRect(), ph = pop.offsetHeight, pw = pop.offsetWidth;
  const seite = ziel.closest(".ab-seite")?.getBoundingClientRect(), mitte = $("#abMitte")?.getBoundingClientRect();
  if (seite && mitte && Math.min(innerWidth, mitte.right) - seite.right >= pw + 24) {
    // rechts neben dem Blatt ist Platz: dort, auf Höhe des markierten Platzes – verdeckt nichts
    pop.style.left = seite.right + 16 + "px";
    const top = Math.max(mitte.top + 8, Math.min(innerHeight - Math.max(ph, 300) - 8, r.top - 24));
    pop.style.top = top + "px"; pop.style.maxHeight = innerHeight - top - 8 + "px";
  } else {
    pop.style.left = Math.max(8, Math.min(innerWidth - pw - 8, r.left + r.width / 2 - pw / 2)) + "px";
    pop.style.top = (r.bottom + 6 + ph <= innerHeight - 8 ? r.bottom + 6 : r.top - ph - 6 >= 8 ? r.top - ph - 6 : Math.max(8, innerHeight - ph - 8)) + "px";
  }
  const inp = $("input", pop);
  inp.oninput = () => {
    const q = inp.value.trim().toLowerCase();
    $$(".ab-pp-liste .ab-bib-el", pop).forEach(el => el.hidden = q && !el.dataset.such.includes(q));
    $$(".ab-pp-liste .ab-kat", pop).forEach(k => { k.classList.toggle("treffer", !!q); k.hidden = q && !$$(".ab-bib-el:not([hidden])", k).length; });
    varSuche(pop, q);
    const sn = $(".ab-schnell", pop); if (sn) sn.hidden = !!q;
  };
  const zu = (abbruch) => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); if (abbruch && platzZiel) { platzZiel = null; zeichne(); } };
  const aussen = e => { if (!e.target.closest(".ab-platzpop")) zu(e.target.closest(".ab-mitte") && !e.target.closest(".ab-platz")); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(true); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => {
    if (e.target.closest('[data-pp="zu"]')) return zu(true);
    const kk = e.target.closest(".ab-kat-kopf"); if (kk) { katKlapp(kk.closest(".ab-kat")); return; }
    const el = e.target.closest(".ab-bib-el"); if (!el) return;
    if (el.dataset.sympop) { zu(false); symbolWahl(null); return; }
    if (el.dataset.samml || el.dataset.satz) { zu(false); sammlungOeffnen(el, inp.value); return; }
    zu(false); einfuegen(ausInfo({ neu: el.dataset.typ, eigen: el.dataset.eigen, preset: el.dataset.preset, vor: el.dataset.vor }));
  };
  if (!beruehrung()) inp.focus({ preventScroll: true });
}
/* Links zeigen, dass gerade für einen markierten Platz gewählt wird */
function bibZiel() {
  const bib = $("#abBib"); if (!bib) return;
  bib.classList.toggle("zielt", !!platzZiel);
  let z = $(".ab-bib-ziel", bib);
  if (!platzZiel || istSchmal()) { z?.remove(); return; }
  if (!z) { z = document.createElement("div"); z.className = "ab-bib-ziel"; $(".ab-bib-kopf", bib)?.after(z); }
  z.innerHTML = `<span>Baustein wählen</span><button data-bz="zu" data-tip="Abbrechen (Esc)">${IC.zu}</button>`;
  z.onclick = e => { if (e.target.closest('[data-bz="zu"]')) { platzZiel = null; zeichne(); } };
}
/* Anzahl der Aufgaben so wählen, dass der Baustein in den freien Platz passt (daneben: bis zur Höhe der Nachbarn auffüllen) */
function anPlatzAnpassen(b, pz) {
  const def = B[b.typ]; if (!def?.f) return;
  const f = def.f.find(x => x.t === "zahl" && ["n", "anzahl"].includes(x.k) && (!x.wenn || x.wenn(b))) || def.f.find(x => x.t === "zahl" && ["z", "zeilen"].includes(x.k) && (!x.wenn || x.wenn(b)));
  if (!f) return;
  const w = pz.bf * (seiteL(L.seiten[pz.seite]).cw + ABSTAND) - ABSTAND, c0 = AB.ctxBasis(doc), min = f.min ?? 1, n0 = +b[f.k] || min;
  const max = Math.min(f.max ?? 40, pz.neben ? Math.max(n0 * 2, n0 + 4) : n0);
  const hoehe = n => { b[f.k] = n; if (f.gen && def.gen) { delete b.buch; def.gen(b); } return AB.rendere(b, AB.ctxBaustein(c0, b, w), 1).h; };
  let n = n0;
  if (hoehe(n) > pz.h) { while (n > min && hoehe(n - 1) > pz.h) n--; if (n > min) n--; }
  else if (pz.neben) while (n < max && hoehe(n + 1) <= pz.h) n++;
  hoehe(n);
}
const idx = id => doc.bs.findIndex(b => b.id === id);
function verschiebe(id, d) { const i = idx(id), j = i + d; if (i < 0 || j < 0 || j >= doc.bs.length) return; merken(); [doc.bs[i], doc.bs[j]] = [doc.bs[j], doc.bs[i]]; geaendert(false); }
function entferneMehr() {
  if (!mehrWas()) return;
  const teile = mehrTeile().map(([id, s]) => [doc.bs.find(b => b.id === id), s]).filter(([b]) => b);
  const betr = [...doc.bs.filter(b => mehr.bs.has(b.id)), ...teile.map(([b]) => b)], fest = betr.filter(b => b.fest).length;
  if (fest === betr.length) { meldung(fest === 1 ? "Gesperrt – zum Löschen erst entsperren" : "Alle gesperrt – zum Löschen erst entsperren"); return; }
  merken();
  if (fest) meldung(`${fest} gesperrte${fest === 1 ? "r Baustein bleibt" : " Bausteine bleiben"}`);
  for (const [b, s] of teile) if (!b.fest) aufgabenRaus(b, s); // vor dem Neuzeichnen: Lage auf dem Blatt wird noch gebraucht
  doc.bs = doc.bs.filter(b => !mehr.bs.has(b.id) || b.fest); if (mehr.bs.has(wahl)) wahl = null; mehr = null; textZiel = null; geaendert(true); zeigeEig();
}
function dupliziere(id) { const i = idx(id); if (i < 0) return; const b = JSON.parse(JSON.stringify(doc.bs[i])); b.id = uid(); delete b.ref; versetzt(b); START.set(b.id, START.get(doc.bs[i].id) || null); einfuegen(b, i + 1); }
/* Kopie eines frei liegenden Elements leicht versetzt, damit sie nicht genau auf dem Original liegt */
function versetzt(b) { if (b.frei) b.frei = { ...b.frei, x: +b.frei.x + 5, y: +b.frei.y + 5 }; }
/* Baustein an seiner jetzigen Stelle aus dem Ablauf lösen (Bilder: so breit wie das Bild selbst) */
function zuFrei(b) {
  const Lx = layout(doc, { loes: false, editor: true });
  for (const p of Lx.seiten) {
    const st = p.stuecke.find(s => s.b.id === b.id && !s.off); if (!st) continue;
    if (b.typ === "bild") {
      const iw = +b.bmm > 0 ? Math.min(st.w, +b.bmm) : st.w * Math.min(100, b.breite || 60) / 100, ix = st.x + (b.align === "links" ? 0 : b.align === "rechts" ? st.w - iw : (st.w - iw) / 2);
      b.frei = { seite: p.orig ?? p.nr, x: Math.round(ix * 100) / 100, y: Math.round(st.y * 100) / 100 }; b.fw = Math.round(iw * 10) / 10; b.breite = 100; b.bmm = 0;
      delete b.bf; delete b.pos; delete b.sk; delete b.nz; b.br = "1";
    } else if (b.typ === "qr") {
      if (+b.sk > 0) b.groesse = Math.round((b.groesse || 28) * b.sk);
      const w = AB.qrMass(b).w, ix = st.x + (b.align === "mitte" ? (st.w - w) / 2 : b.align === "rechts" ? st.w - w : 0);
      b.frei = { seite: p.orig ?? p.nr, x: Math.round(ix * 100) / 100, y: Math.round(st.y * 100) / 100 };
      delete b.bf; delete b.pos; delete b.sk; delete b.nz; b.br = "1";
    } else b.frei = { seite: p.orig ?? p.nr, x: st.x, y: st.y };
    return st;
  }
}
function entferne(id) { const i = idx(id); if (i < 0) return; if (doc.bs[i].fest) { meldung("Gesperrt – zum Löschen erst entsperren"); return; } merken(); doc.bs.splice(i, 1); wahl = doc.bs[Math.min(i, doc.bs.length - 1)]?.id || null; geaendert(true); }

/* ---------- Grundgerüst ---------- */
async function zeige(a, teil) {
  app = a;
  const flaeche = app.haupt(), weggegangen = () => !flaeche.isConnected;   // lädt noch, während schon eine andere Seite offen ist
  await ABSpeicher.init();
  await AB.schriftenLaden(); if (weggegangen()) return;
  geteilt = false; dateiSeite = null;
  // direkt ein neues, leeres Blatt (von der Startseite)
  if (teil?.[0] === "neu" && teil[1]) {
    const n = ABSpeicher.leer("Arbeitsblatt " + (ABSpeicher.liste().length + 1)); klasseVorschlagen(n, true);
    const d = await ABSpeicher.neu(n); wahl = null; if (weggegangen()) return; history.replaceState(null, "", "#/arbeitsblatt/" + d.id); teil = [d.id];
  }
  /* von der Startseite: „#/arbeitsblatt/bausteine“ öffnet das aktuelle Blatt mit dem Baustein-Browser, „#/arbeitsblatt/<id>/drucken“ das Blatt mit „Drucken“ */
  let browserNach = false;
  if (teil?.[0] === "bausteine") { browserNach = true; teil = [ABSpeicher.aktuell()?.id]; history.replaceState(null, "", "#/arbeitsblatt/" + teil[0]); }
  if (teil?.[0] === "alle") dateiSeite = "blaetter";
  else if (teil?.[0] === "neu") dateiSeite = "neu";
  else if (teil?.[0] === "teilen" && teil[1]) { geteilt = await teilenOeffnen(teil[1]); if (weggegangen()) return; if (!geteilt) history.replaceState(null, "", "#/arbeitsblatt/" + ABSpeicher.aktuell().id); }
  else if (teil?.[0] && ABSpeicher.holen(teil[0])) { ABSpeicher.setze(teil[0]); if (teil[1] === "drucken") { dateiSeite = "drucken"; history.replaceState(null, "", "#/arbeitsblatt/" + teil[0]); } }
  /* Adresse zeigt auf ein Blatt, das es nicht (mehr) gibt: sagen, statt still ein anderes zu öffnen und dort weiterzuschreiben */
  if (teil?.[0] && !["alle", "neu", "teilen"].includes(teil[0]) && !ABSpeicher.holen(teil[0])) { blattFehlt(); return; }
  doc = ABSpeicher.aktuell();
  migrieren(doc);
  try { await AB.sprachenBereit(doc); } catch (err) { console.error(err); }
  if (weggegangen()) return;
  if (!geteilt && !dateiSeite) { doc.geoeffnet = Date.now(); ABSpeicher.speichere(doc); }
  if (wahl && !doc.bs.find(b => b.id === wahl)) wahl = null;
  document.body.classList.toggle("ab-geteilt", geteilt);
  document.body.classList.add("ab-modus");
  viewport(mobilGeraet());
  app.kopf(""); app.unterleiste("");
  const h = app.haupt();
  h.innerHTML = `<div class="ab-rahmen" id="abRahmen">
    <div class="ab-kopf" id="abKopf"></div>
    <div class="ab-editor ${bibZu ? "bib-zu" : ""} ${eigZu ? "eig-zu" : ""}" id="abEditor">
    <aside class="ab-bib" id="abBib"></aside>
    <div class="ab-mitte" id="abMitte"><div class="ab-seiten" id="abSeiten"></div></div>
    <aside class="ab-eig" id="abEig"></aside>
    <div class="ab-schleier" id="abSchleier"></div>
    ${geteilt ? "" : `<button class="ab-fab" id="abFab" aria-label="Bausteine">${IC.plus}</button><nav class="ab-daumen" id="abDaumen"></nav>`}
    <div class="ab-zoom" id="abA4"><div class="ab-seitenliste" id="abSeitenListe"></div><button data-z="-" data-tip="Verkleinern">${IC.lupeKlein}</button><button data-z="0" class="ab-zoomwert" data-tip="Auf Seitenbreite">100 %</button><button data-z="+" data-tip="Vergrößern">${IC.lupe}</button><span class="ab-trenn"></span><button data-z="echt" class="ab-z-echt ${echt ? "an" : ""}" data-tip="Blatt in echter Größe (Rechtsklick: Bildschirm einstellen)"><svg viewBox="0 0 24 24"><path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4"/></svg>1:1</button></div></div>
    <div class="ab-datei" id="abDatei" hidden></div></div>`;
  if (tq()) bibZu = true; // Tablet quer: Bausteinliste startet als Symbolspalte
  zoomVorTn = null;
  layoutKlassen();
  baueKopf(); baueBib(); zeigeEig(); zeichne(); baueDaumen();
  { const ed = $("#abEditor"); if (ed) ed.addEventListener("scroll", () => { if (ed.scrollLeft) ed.scrollLeft = 0; }, { passive: true }); }
  binden();
  if (window.ResizeObserver) new ResizeObserver(() => a4Knopf()).observe($("#abMitte"));
  if (dateiSeite) dateiZeigen(dateiSeite);
  if (browserNach) setTimeout(bausteinBrowser);
  /* aus der Portal-Suche: #/arbeitsblatt?baustein=<Eintrag> öffnet den Baustein-Browser an dieser Stelle (eingefügt wird erst beim Antippen) */
  const bz = /[?&]baustein=([^&]+)/.exec(location.hash);
  if (bz && !geteilt) { history.replaceState(history.state, "", "#/arbeitsblatt"); setTimeout(() => bausteinZeigen(decodeURIComponent(bz[1]))); }
  if (planerNach && planerNach.doc === doc.id) { const p = planerNach; planerNach = null; const b = doc.bs.find(x => x.typ === p.typ); if (b) setTimeout(() => planerOeffnen(b.id, p.ansicht)); }
}
let planerNach = null;
function weg() {
  if (tastenAn) { document.removeEventListener("keydown", tasten, true); window.removeEventListener("resize", groesse); tastenAn = false; }
  bandPop?.zu();
  document.body.classList.remove("ab-geteilt", "ab-modus", "kopf-zeigen");
  viewport(false);
}
let groesseVorher = "";
/* Echte Größe: der Browser kennt die tatsächliche Pixeldichte nicht, deshalb einmal pro Gerät mit einer Karte einstellen */
let echt = false, vorEcht = 0;
const KARTE = [85.6, 53.98]; // Bankkarte / Ausweis (ISO/IEC 7810 ID-1)
const mmPxEcht = () => { const e = lsGet("abMmEcht", null); return e?.p ? e.p / (devicePixelRatio || 1) : null; };
function echtUmschalten(an = !echt) {
  if (an && !mmPxEcht()) { kalibrieren(() => echtUmschalten(true)); return; }
  if (an) { if (!echt) vorEcht = zoom; echt = true; zoom = mmPxEcht() / MM_PX; }
  else { echt = false; zoom = vorEcht; }
  zeichne(); a4Knopf(); if (reiter === "ansicht" && !kontextReiter) baueBand();
  if (an) $("#abMitte")?.scrollTo({ left: 0 });
}
/* Seitenübersicht unten beim Zoom (ab zwei Seiten) */
function seitenListe() {
  const box = $("#abSeitenListe"); if (!box || !L) return;
  const n = L.seiten.length;
  box.hidden = n < 2;
  if (n < 2) { box.innerHTML = ""; return; }
  const quer = L.seiten.map(p => p.fmt === "quer" ? 1 : 0).join("");
  if (box.childElementCount !== n || box.dataset.quer !== quer) box.innerHTML = L.seiten.map((p, i) => `<button data-sp="${i}" data-tip="Seite ${i + 1}" class="${p.fmt === "quer" ? "quer" : ""}">${i + 1}</button>`).join("");
  box.dataset.quer = quer;
  seitenAktiv();
}
function seitenAktiv() {
  const box = $("#abSeitenListe"), m = $("#abMitte"); if (!box || box.hidden || !m) return;
  const mitte = m.getBoundingClientRect().top + m.clientHeight / 2; let akt = 0;
  $$(".ab-seite").forEach((el, i) => { if (el.getBoundingClientRect().top < mitte) akt = i; });
  $$("button", box).forEach((b, i) => b.classList.toggle("an", i === akt));
}
function a4Knopf() {
  const b = $("#abA4"); if (!b) return;
  const e = $('[data-z="echt"]', b); if (e) { e.classList.toggle("an", echt); e.dataset.tip = echt ? "Zurück zur normalen Ansicht" : "Blatt in echter Größe (Rechtsklick: Bildschirm einstellen)"; }
  const w = $(".ab-zoomwert", b); if (w) { w.textContent = Math.round(k / MM_PX * 100) + " %"; w.classList.toggle("an", !zoom && !echt); }
  seitenListe();
  const m = $("#abMitte"), r = m?.getBoundingClientRect(); if (!r) return;
  const frei = m.offsetWidth - m.clientWidth; // Scrollleiste
  b.style.right = Math.max(12, innerWidth - r.right + frei + 16) + "px"; b.style.bottom = Math.max(12, innerHeight - r.bottom + 16) + "px";
}
function kalibrieren(fertig) {
  $(".ab-kalib")?.remove();
  let p = mmPxEcht() || MM_PX;
  const ov = document.createElement("div"); ov.className = "overlay ab-kalib";
  ov.innerHTML = `<div class="ab-kalib-box"><b>Bildschirm einstellen</b><p>Halte eine Bankkarte oder deinen Ausweis an den Bildschirm. Stell die Größe so ein, dass die Karte genau in den Rahmen passt.</p>
    <div class="ab-kalib-karte"><div></div></div>
    <div class="ab-kalib-regler"><button data-k="-">−</button><input type="range" min="2" max="12" step=".01"><button data-k="+">+</button></div>
    <div class="ab-kalib-knoepfe"><button class="knopf" data-k="zu">Abbrechen</button><button class="knopf ab-fass-los" data-k="ok">Fertig</button></div></div>`;
  document.body.appendChild(ov);
  const kt = $(".ab-kalib-karte div", ov), inp = $("input", ov);
  const male = () => { kt.style.width = KARTE[0] * p + "px"; kt.style.height = KARTE[1] * p + "px"; kt.style.borderRadius = 3.18 * p + "px"; inp.value = p; };
  male();
  inp.oninput = () => { p = +inp.value; male(); };
  const zu = () => { ov.remove(); document.removeEventListener("keydown", taste, true); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  document.addEventListener("keydown", taste, true);
  ov.onclick = e => {
    const k = e.target.closest("[data-k]")?.dataset.k; if (e.target === ov) return zu(); if (!k) return;
    if (k === "-" || k === "+") { p = Math.max(2, Math.min(12, p + (k === "+" ? .02 : -.02))); male(); }
    else if (k === "zu") zu();
    else { lsSet("abMmEcht", { p: p * (devicePixelRatio || 1) }); zu(); if (echt) { zoom = p / MM_PX; zeichne(); } fertig?.(); }
  };
}
let breiteVorher = innerWidth;
function groesse() {
  if (echt && mmPxEcht()) zoom = mmPxEcht() / MM_PX;
  const art = istHandy() ? "h" : istSchmal() ? "s" : "d";
  if (art !== groesseVorher) { groesseVorher = art; layoutKlassen(); }
  planeRender();
  /* Nur die Höhe geändert (Bildschirmtastatur am Handy/Tablet geht auf oder zu): Einstellungen nicht neu bauen,
     sonst verschwindet das Feld, in das gerade getippt wird, und die Tastatur schließt sofort wieder */
  const nurHoehe = innerWidth === breiteVorher; breiteVorher = innerWidth;
  if (!geteilt && !(nurHoehe && document.activeElement?.closest?.("#abEig"))) zeigeEig();
}
function blattFehlt() {
  app.kopf(""); app.unterleiste("");
  app.haupt().innerHTML = `<div class="ab-fehlt"><h2>Dieses Blatt gibt es nicht mehr.</h2><p>Vielleicht wurde es gelöscht. Gelöschte Blätter liegen eine Zeit lang im Papierkorb.</p><div><button class="knopf primaer" data-z>Zurück</button><a class="knopf" href="#/arbeitsblatt/alle">Alle Blätter</a></div></div>`;
  app.haupt().querySelector("[data-z]").onclick = () => history.length > 1 ? history.back() : (location.hash = "#/");
}
function migrieren(d) { // ältere Einträge (z, Lineatur „Blatt“) bleiben gültig
  d.frei ||= []; d.s.kopf ||= { name: true, datum: true };
  if (AB.fuerUmziehen?.(d)) ABSpeicher.speichere(d);   // „Für wen“ vom Wochenplan aufs Blatt
  for (const b of d.bs) {
    if (!b.id) b.id = uid();
    if (b.typ === "paeckchen" && b.art === "eigene") { b.art = "plus20"; b.eigenAn = true; } // „Eigene Aufgaben“ ist jetzt ein Schalter
    if (b.typ === "bildwort" && typeof b.pos === "object") AB.bildwortPlatz?.(b);
    if (b.typ === "wissen" && b.karte == null && ("thema" in b || "abschluss" in b)) b.typ = "kwl";   // „Weiß ich – will ich wissen“ hieß früher wie die Wissen-Karte
  }
}

/* ---------- Kopf des Editors: eine Leiste fürs ganze Blatt, rechts nur der gewählte Baustein ---------- */
Object.assign(IC, {
  zurueck: '<svg viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4M4.5 4v4.5H9"/></svg>',
  schloss: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  schlossAuf: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/></svg>',
  klasse: '<svg viewBox="0 0 24 24"><path d="M2 9.5L12 5l10 4.5L12 14z"/><path d="M6 11.5v4.5c3.5 2.6 8.5 2.6 12 0v-4.5M22 9.5v5"/></svg>',
  blatt: '<svg viewBox="0 0 24 24"><path d="M6 2.5h8.5l4.5 4.5v14.5H6z"/><path d="M14 2.5V7h5M9 12h7M9 16h5"/></svg>',
  regler: '<svg viewBox="0 0 24 24"><path d="M4 20v-6M4 10V4M12 20v-8M12 8V4M20 20v-4M20 12V4M2 14h4M10 8h4M18 16h4"/></svg>',
  haken: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  mehrP: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
  export: '<svg viewBox="0 0 24 24"><path d="M12 14V3M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v8h14v-8"/></svg>',
  trenner: '<svg viewBox="0 0 24 24"><path d="M3 12h18"/></svg>',
});
const REITER = [];
function baueKopf() {
  const kopf = $("#abKopf"); if (!kopf) return;
  const ik = (id, ic, tip) => `<button class="ab-ik" id="${id}" data-tip="${tip}">${ic}</button>`;
  const dunkelKnopf = () => GSD.knoepfe("ab-ik");
  kopf.innerHTML = `<div class="ab-titel">
    <a href="#/" class="ab-logo" data-tip="Startseite">${LOGO}</a>
    <div class="ab-name"><input id="abName" value="${esc(doc.name || "")}" spellcheck="false" ${geteilt ? "readonly" : ""} aria-label="Name des Blatts">${geteilt ? "" : `<button class="ab-name-pfeil" id="abBlaetter" data-tip="Blätter und Datei">${IC.pfeil}</button>`}</div>
    ${geteilt ? "" : `<div class="ab-leiste" id="abBand"></div>`}
    <div class="ab-titel-rechts">
      ${geteilt ? dunkelKnopf() + ik("abLoes", IC.auge, "Lösungen zeigen") + `<button class="ab-bearbeiten" id="abBearbeiten">${IC.text}<span>Bearbeiten</span></button><span class="ab-trenn"></span>` + ik("abSichern", IC.sichern, "Als Datei sichern") + ik("abWord", IC.word, "Word") + ik("abPdf", IC.pdf, "PDF") + ik("abDruck", IC.druck, "Drucken (Strg+P)")
        : ik("abRueck", IC.rueck, "Rückgängig (Strg+Z)") + ik("abVor", IC.vor, "Wiederholen (Strg+Y)") + ik("abWuerfelAlle", IC.wuerfel, "Alle Aufgaben neu würfeln (Umschalt+R)") + `<button class="ab-ik" data-zettel-neu data-tip="Zettel ankleben (n)" aria-label="Zettel ankleben"><svg viewBox="0 0 24 24"><path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/></svg></button>` + dunkelKnopf()
          + `<button class="ab-export" data-band="export" data-tip="Exportieren, drucken, teilen">${IC.export}<span>Exportieren</span>${IC.pfeil}</button>` + (document.body.classList.contains("nur-ab") ? "" : ik("abSchliessen", IC.zu, "Schließen"))}
    </div></div>`;
  const name = $("#abName");
  const breite = () => name.size = Math.max(4, Math.min(40, (name.value || "").length + 1));
  breite();
  name.oninput = () => { breite(); doc.name = name.value; ABSpeicher.speichere(doc); gespeichert(); const f = $('#abDatei input[data-k="name"]'); if (f) f.value = name.value; };
  name.onkeydown = e => { if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); e.stopPropagation(); name.blur(); } };
  baueBand();
  leisteZustand();
}
let gespT = 0;
function gespeichert() {
  const g = $("#abGesp"); if (!g) return;
  g.classList.remove("blink"); void g.offsetWidth; g.classList.add("blink");
  clearTimeout(gespT); gespT = setTimeout(() => g.classList.remove("blink"), 1300);
}
function leisteZustand() {
  const h = doc && hist.get(doc.id);
  $("#abRueck")?.classList.toggle("aus", !h?.u.length);
  $("#abVor")?.classList.toggle("aus", !h?.r.length);
  $("#abLoes")?.classList.toggle("an", zeigeLoes);
  $$('[data-band="loes"], [data-dm="loes"]').forEach(b => b.classList.toggle("an", zeigeLoes));
  $("#abWuerfelAlle")?.classList.toggle("aus", !doc?.bs.some(b => !b.fest && kannWuerfeln(b)));
}
const selBaustein = () => wahl && wahl !== "#kopf" && !wahlFrei ? doc.bs.find(x => x.id === wahl) || null : null;
const kontextName = () => "";
function baueReiter() {}
function reiterWechseln() { bandPop?.zu(); baueBand(); panelZeigen(); }
const kannWuerfeln = b => !!(B[b.typ]?.gen && B[b.typ].f?.some(f => f.t === "wuerfel"));
AB.genFrei = d => { if (d) delete d.buch; };
function wuerfeln(b) { if (!kannWuerfeln(b)) return false; delete b.zugSig; delete b.tx; delete b.buch; B[b.typ].gen(b); return true; }
function alleWuerfeln(nurIds, teile) {
  const liste = nurIds ? doc.bs.filter(b => nurIds.has(b.id)) : doc.bs.filter(b => !b.fest);
  const tl = [...(teile || [])].map(([id, s]) => [doc.bs.find(b => b.id === id), s]).filter(([b]) => b && kannWuerfeln(b));
  if (!liste.some(kannWuerfeln) && !tl.length) { meldung(nurIds ? "Hier gibt es nichts zu würfeln" : "Keine Aufgaben zum Würfeln"); return; }
  merken(); let n = 0, na = 0; for (const b of liste) if (wuerfeln(b)) n++;
  // einzelne Aufgaben: neu würfeln und nur diese übernehmen – bei Mustern (Entdecken o. Ä.) gehört alles zusammen, dann der ganze Baustein
  for (const [b, s] of tl) {
    if (b.aufbau && b.aufbau !== "zufall" && teilKey(b) !== "packs") { wuerfeln(b); n++; continue; } // einzelne Päckchen dagegen gehen
    if (!teileNeu(b, s)) { wuerfeln(b); n++; continue; }
    na += s.size;
  }
  geaendert(true);
  const fest = nurIds ? 0 : doc.bs.filter(b => b.fest && kannWuerfeln(b)).length;
  meldung(`${[n ? `${n} ${n === 1 ? "Baustein" : "Bausteine"}` : "", na ? `${na} ${na === 1 ? "Aufgabe" : "Aufgaben"}` : ""].filter(Boolean).join(" und ")} neu gewürfelt${fest ? ` · ${fest} gesperrt` : ""}`);
}

/* „Quelle anzeigen“ (Standard: an) und darunter die Quellen der Bilder zum Ändern (bildquellen.js) */
function quellenFelder(b) {
  const st = b.typ && L?.seiten.flatMap(p => p.stuecke).find(x => x.b.id === b.id), l = AB.bq.liste(b, st?.r), fremd = l.filter(x => x.q?.a !== "eigen");
  const eigene = l.filter(x => x.q?.a === "eigen" && !/^data:image\/svg|^bilder\//.test(x.src));   // selbst gemachte Fotos: auch später änderbar
  if (!b.herkunft && !fremd.length && !eigene.length) return [];
  const zeigen = [...fremd, ...eigene], gruppen = new Map();
  for (const x of zeigen) { const t = x.q ? x.q.a === "eigen" ? "Selbst gemacht" : AB.bq.text(x.q) : ""; if (!gruppen.has(t)) gruppen.set(t, []); gruppen.get(t).push(x); }
  const reihe = ([t, xs]) => `<button type="button" class="ab-bq-el${t ? "" : " fehlt"}" data-bqsrc="${zeigen.indexOf(xs[0])}">${/^data:|^bilder\//.test(xs[0].src) ? `<img src="${esc(xs[0].src)}" alt="" loading="lazy">` : ""}<span>${t ? esc(t) : "Quelle fehlt"}${xs.length > 1 ? `<small>${xs.length} Bilder</small>` : ""}</span><em>${t ? "Ändern" : "Eintragen"}</em></button>`;
  const an = !b.herkunftAus;
  return [...(b.herkunft || fremd.length ? [{ t: "an", k: "herkunftAus", l: "Quelle anzeigen", um: true }] : []),
    ...(zeigen.length && an ? [{ t: "eigen", k: "bildquellen", l: zeigen.length > 1 ? "Quellen der Bilder" : "Quelle des Bilds", html: () => `<div class="ab-bq-liste">${[...gruppen].sort((a, c) => !!a[0] - !!c[0]).map(reihe).join("")}</div>`, srcs: zeigen, gruppen }] : [])];
}
/* Quelle erfragen und eintragen; gilt für alle übergebenen Bilder des Bausteins */
async function quelleAendern(b, xs) {
  const q = await ABQuelle.frage({ src: xs[0].src, q: xs[0].q, aendern: true }); if (q === undefined) return false;
  merken(); for (const x of xs) AB.bq.setzen(b, x.src, q); geaendert(true); zeigeEig(); return true;
}

/* Felder der aktuellen Auswahl (Baustein, Kopf oder freies Bild) */
function auswahlFelder() {
  if (wahlFrei) {
    const f = doc.frei.find(x => x.id === wahlFrei); if (!f) return null;
    if (f.sym) return { d: f, istB: true, titel: "Symbol", frei: true, alle: [{ t: "eigen", k: "sym", l: "", html: d => symRasterHtml(d.sym) }] };
    return { d: f, istB: true, titel: "Freies Bild", frei: true, alle: [{ t: "bild", k: "src" }, { t: "zahl", k: "w", l: "Breite (mm)", min: 10, max: 280 }, { t: "an", k: "rahmen", l: "Rahmen" }, ...quellenFelder(f), { t: "knopf", a: "freiZurueck", l: "In den Textfluss setzen" }] };
  }
  if (wahl === "#kopf") return { d: doc.s, istB: false, titel: "Kopf", kopf: true, alle: [
    { t: "an", k: "kopfAn", l: "Kopf anzeigen", standard: true },
    { t: "text", k: "titel", l: "Überschrift" },
    { t: "mehr", k: "kopf", l: "Felder", o: [["name", "Name"], ["datum", "Datum"], ["klasse", "Klasse"], ["nr", "Nr."]] },
    { t: "an", k: "kopfLinie", l: "Trennlinie", standard: true },
    { t: "zahl", k: "kopfAbstand", l: "Abstand (mm)", min: 0, max: 60 }] };
  const b = doc.bs.find(x => x.id === wahl); if (!b) return null;
  const def = B[b.typ];
  const vorne = [];
  if (def.stufen) vorne.push({ t: "stufe" });
  if (hatBeispiel(b)) vorne.push({ t: "an", k: "bsp", l: "Erstes als Beispiel ausfüllen" });
  if (AB.formatNeuer?.(b)) vorne.unshift({ t: "knopf", a: "fmtNeu", l: "Auf neue Fassung aktualisieren" });
  const hinten = def.umbruch || def.druckvorlage || b.typ === "qr" && b.frei ? [] : [{ t: "breite" }];
  if (def.anw !== undefined && (def.anw !== "" || b.anw)) hinten.push({ t: "anw" });
  if ((b.typ === "bild" || b.typ === "qr") && !b.frei) hinten.push({ t: "knopf", a: "freiMachen", l: "Frei auf der Seite platzieren" });
  if (b.frei) hinten.push({ t: "knopf", a: "ablauf", l: "Zurück in den Ablauf" });
  if (AB.lesehilfeVon?.(doc, {}) && !def.druckvorlage) hinten.push({ t: "an", k: "lhAus", l: "Ohne Lesehilfe" });
  hinten.push(...quellenFelder(b));
  // mehrere Teile (Häuser, Quadrate, Mauern …): Teilaufgaben a), b), c) einschaltbar
  // Ein Feld in einer Zeile: „a), b), c)“ Aus | Teil | Reihe | Spalte
  if (teileMoeglich(b)) {
    const st = L?.seiten.flatMap(p => p.stuecke).find(x => x.b.id === b.id);
    let sv = ""; if (st) try { const { tx, ...rest } = b; sv = AB.rendere({ ...rest, id: "teiltest2", teile: true, teileArt: "teil" }, AB.ctxBaustein(AB.ctxBasis(doc), b, st.w), 1).svg; } catch { }
    const m = sv.match(/data-teile-r="(\d+)" data-teile-s="(\d+)"/) || [0, 1, 1];
    const std = b.typ === "paeckchen" ? "spalte" : "teil";
    const o = [["aus", "Aus", "Ohne a), b), c)"], ["teil", +m[1] > 1 || +m[2] > 1 ? "Teil" : "An", "a), b), c) für jedes Teil"], ...(+m[1] > 1 ? [["reihe", "Reihe", "a), b), c) für jede Reihe"]] : []), ...(+m[2] > 1 ? [["spalte", "Spalte", "a), b), c) für jede Spalte"]] : [])];
    vorne.unshift({ t: "wahl", k: "teileWahl", l: "Teilaufgaben", kompakt: true, reihe: true, o, akt: () => b.teile ? (b.teileArt || std) : "aus" });
  }
  // Bausteine mit Schreiblinien, aber ohne eigenes Lineatur-Feld: Feld ergänzen
  if (!def.f.some(f => f.t === "lin") && L?.seiten.some(p => p.stuecke.some(st => st.b.id === b.id && st.r.svg?.includes(`data-lin="${esc(b.id)}"`)))) hinten.unshift({ t: "lin", k: "lin", l: "Lineatur" });
  if (b.typ === "bild" && b.frei) return { d: b, istB: true, titel: def.name, def, alle: [{ t: "bild", k: "src" }, { t: "zahl", k: "fw", l: "Breite (mm)", min: 8, max: 400 },
    { t: "wahl", k: "umfluss", l: "Text", o: [["oben", "Oben und unten"], ["vor", "Vor dem Text"], ["hinter", "Hinter dem Text"]], std: "oben" },
    { t: "text", k: "unter", l: "Bildunterschrift" }, { t: "an", k: "rahmen", l: "Rahmen" }, ...quellenFelder(b), { t: "knopf", a: "ablauf", l: "In den Textfluss setzen" }] };
  return { d: b, istB: true, titel: def.name, def, alle: [...vorne, ...def.f.filter(f => !f.t || f.t !== "suche" || app.aufgabenListe), ...hinten] };
}
/* Teilaufgaben a), b), c) nur anbieten, wenn der Baustein mehrere Teile hat und die Buchstaben sauber daneben passen */
const teileCache = new Map();
function teileMoeglich(b) {
  const st = L?.seiten.flatMap(p => p.stuecke).find(x => x.b.id === b.id); if (!st) return false;
  const { tx, id, ...rest } = b, key = JSON.stringify(rest) + "|" + st.w;
  if (!teileCache.has(key)) { let ja = false; try { const r = AB.rendere({ ...rest, id: "teiltest", teile: true }, AB.ctxBaustein(AB.ctxBasis(doc), b, st.w), 1); ja = /data-teil="1"|data-item="1"/.test(r.svg) && !r.svg.includes("data-teile-nein"); } catch { } teileCache.set(key, ja); if (teileCache.size > 200) teileCache.clear(); }
  return teileCache.get(key);
}
/* Gibt es eine Lösung, die als Beispiel dienen kann? Mit eingeschaltetem Beispiel setzen und nachsehen, ob etwas dazukommt:
   Rote Artikel oder Silben allein sind keine Lösung, da hätte der Schalter keine Wirkung. */
const bspCache = new Map();
function hatBeispiel(b) {
  const def = B[b.typ]; if (!def || def.umbruch || def.ohneBeispiel) return false; if (def.beispiel) return true;
  const { bsp, id, ...rest } = b, key = JSON.stringify(rest);
  if (!bspCache.has(key)) { let ja = false; try { const Lx = layout({ ...doc, bs: [{ ...rest, id: "bsp", bsp: true }], frei: [] }, { loes: false }); ja = Lx.seiten.some(p => p.stuecke.some(st => (st.r.svg || "").includes("data-beispiel"))); } catch {} if (bspCache.size > 200) bspCache.clear(); bspCache.set(key, ja); }
  return bspCache.get(key);
}
/* Zahlenfeld: begrenzte Zahlen als schmaler Schieber in einer Zeile (Name · Schieber · Wert), sonst Plus/Minus */
function zahlFeld(f, id, wert, lab) {
  const v = wert ?? f.std ?? f.min ?? "";
  // große Zahlenräume (z. B. „Zahlen bis“ 10 … 1 000 000): Schieber rastet auf runden Werten ein (10, 20, 50, 100, …)
  if (f.max != null && f.min > 0 && f.max / f.min >= 50) {
    const st = []; for (let e = 0; e < 8; e++) for (const m of [1, 2, 5]) { const x = m * 10 ** e; if (x >= f.min && x <= f.max) st.push(x); }
    if (!st.includes(+v) && +v) { st.push(+v); st.sort((a, b) => a - b); }
    const i = Math.max(0, st.indexOf(+v)), p = st.length > 1 ? i / (st.length - 1) * 100 : 0, name = esc(f.l || "");
    return `<div class="ab-f ab-schieber"><label for="${id}">${name}</label><input type="range" data-sl data-stops="${st.join(",")}" class="ab-range" min="0" max="${st.length - 1}" step="1" value="${i}" style="--p:${p}%" aria-label="${name}"><span class="ab-slw"><input type="number" class="breit" id="${id}" data-k="${f.k}" ${f.gen ? "data-gen" : ""} min="${f.min}" max="${f.max}" step="1" value="${esc(v)}"></span></div>`;
  }
  const sl = f.schieber ?? (f.max != null && f.min != null && f.max > f.min && (f.max - f.min) / (f.step || 1) <= 2000);
  if (!sl) return `<div class="ab-f reihe">${lab}<div class="ab-zahl"><button data-schritt="-1" data-k="${f.k}">−</button><input type="number" id="${id}" data-k="${f.k}" ${f.gen ? "data-gen" : ""} min="${f.min ?? ""}" max="${f.max ?? ""}" step="${f.step || 1}" value="${esc(v)}"><button data-schritt="1" data-k="${f.k}">+</button></div></div>`;
  const p = Math.max(0, Math.min(100, ((+v || 0) - f.min) / (f.max - f.min) * 100)), name = esc((f.l || "").replace(/\s*\(mm\)/, "")), mm = /\(mm\)/.test(f.l || "");
  return `<div class="ab-f ab-schieber"><label for="${id}">${name}</label><input type="range" data-sl class="ab-range" min="${f.min}" max="${f.max}" step="${f.step || 1}" value="${esc(v)}" style="--p:${p}%" aria-label="${name}"><span class="ab-slw"><input type="number" id="${id}" data-k="${f.k}" ${f.gen ? "data-gen" : ""} min="${f.min}" max="${f.max}" step="${f.step || 1}" value="${esc(v)}">${mm ? "<small>mm</small>" : ""}</span></div>`;
}

/* Obere Leiste: Schrift, Format, Lineatur, Klasse, Blatt, Lesehilfe, Fassung, Lösungen */
const lhAktiv = s => !!(s.lh?.boegen || s.lh?.farbe || s.lh?.trenn || (s.lhVokale && s.lhVokale !== "aus"));
function baueBand() {
  const band = $("#abBand"); if (!band) return;
  const s = doc.s, lin = s.lin || "2";
  const st = formatStatus() || {}, aus = !formatZiele() ? "aus" : "";
  const fk = (c, l, ic) => `<button class="ab-fk ${st[c] ? "an" : ""} ${aus}" data-fmt="${c}" data-tip="${l}">${ic}</button>`;
  const kn = (key, ic, l, tip, an, kl = "") => `<button class="ab-k ${an ? "an" : ""} ${kl}" data-band="${key}" data-tip="${tip}">${ic}<span class="ab-k-l">${l}</span>${IC.pfeil}</button>`;
  band.innerHTML = `<span class="ab-trenn"></span>
    <button class="ab-k ab-k-schrift" data-band="schrift" data-tip="Schrift des Blatts">${IC.schrift}<span class="ab-k-l" style="font-family:${AB.FAM[s.schrift] || "GS"},Andika">${esc(FAM_NAME[s.schrift] || "Grundschrift")}</span>${IC.pfeil}</button>
    <button class="ab-k ab-k-gr" data-band="groesse" data-tip="Schriftgröße des Blatts">${String(s.groesse || 15).replace(".", ",")}${IC.pfeil}</button>
    <div class="ab-fmt">${fk("b", "Fett (Strg+B)", "<b>F</b>")}${fk("i", "Kursiv (Strg+I)", "<i>K</i>")}${fk("u", "Unterstrichen (Strg+U)", "<u>U</u>")}${fk("m", "Markieren", '<span class="mk">M</span>')}<button class="ab-farbknopf ${aus}" data-band="farbe" data-tip="Schriftfarbe"><span style="--f:${st.farbe || "#16202b"}">A</span></button>${beruehrung() ? `<button class="ab-fk ${mehrModus ? "an" : ""}" data-band="mehrfach" data-tip="Mehrere markieren">${IC.mehrfach}</button>` : ""}</div>
    <span class="ab-trenn"></span>
    ${kn("lineatur", `<span class="ab-k-lin">${linBild(lin)}</span>`, (/^\d$/.test(lin) ? "Lineatur " : "") + esc(LIN_KURZ[lin] || ""), "Lineatur des Blatts", false, "ab-k-linb")}
    ${(g => kn("klasse", IC.klasse, g?.kl ? `Klasse</span><span class="ab-k-n">${esc(g.kl)}` : s.klasse ? `Klasse</span><span class="ab-k-n">${esc(s.bereich || s.klasse)}` : "Klasse", g?.text ? "Für " + g.text : "Klassenstufe und für wen"))(AB.planGruppeDoc?.(doc))}
    ${kn("blatt", IC.blatt, "Blatt", "Format, Kopf, Rand, Seitenzahlen, Lochrand")}
    <button class="ab-k ab-k-bg${s.bg ? " an" : ""}" data-band="hintergrund" data-tip="Hintergrundfarbe des Blatts"><span class="ab-bg-punkt" style="--bg:${esc(s.bg || "#ffffff")}"></span><span class="ab-k-l">Blattfarbe</span>${IC.pfeil}</button>
    ${kn("lesehilfe", IC.lesehilfe, "Lesehilfe" + (s.sprache && AB.SP?.[s.sprache] ? `</span>${AB.flagge(s.sprache)}<span>` : ""), "Silbenbögen, Silben farbig, Vokale, Sprache", lhAktiv(s) || !!s.sprache)}
    <span class="ab-trenn"></span>
    ${fassungHtml()}
    <button class="ab-schalt2 ${zeigeLoes ? "an" : ""}" data-band="loes" data-tip="Lösungen auf dem Blatt zeigen"><i></i><span class="ab-k-l">Lösungen</span></button>`;
  // zu schmal: erst die Beschriftungen, dann auch den Schriftnamen nur noch als Symbol – nie seitlich scrollen
  const titel = band.parentElement, K = ["k1", "k2", "kn", "kl", "k3", "k4"], passt = () => band.scrollWidth <= band.clientWidth + 1;
  band.classList.remove(...K); titel.classList.remove("zweizeilig");
  if (istHandy()) return;
  const stufen = () => { for (const c of K) { if (passt()) break; band.classList.add(c); } };
  stufen();
  // reicht es immer noch nicht: Leiste in eine eigene zweite Zeile
  if (!passt()) { band.classList.remove(...K); titel.classList.add("zweizeilig"); stufen(); }
}
const FASS = [["leicht", "Leicht"], ["mittel", "Mittel"], ["knifflig", "Knifflig"]];
const basisName = n => (n || "").replace(/\s*\((leicht|mittel|knifflig)\)$/i, "");
function fassungGeschwister() {
  const o = (doc.s.ordner || "").trim(), b = basisName(doc.name), r = {};
  for (const d of ABSpeicher.liste()) if (d.s?.fassung && (d.s.ordner || "").trim() === o && basisName(d.name) === b) r[d.s.fassung] = d.id;
  return r;
}
/* Jahrgangsblätter („Je Jahrgang“): bei Klassenmischung ein Blatt je Jahrgang im selben Ordner – gleiche Mechanik wie die Fassungen.
   Gruppe: s.jgId (Id des Ausgangsblatts), s.jgBereich („1/2“), s.jg („1“, „2“ …) nur auf dem Blatt je Jahrgang. */
const jgListe = () => AB.stufenVon(doc.s.jgBereich || doc.s.bereich);
function jgGeschwister() {
  const r = {}; if (!doc.s.jgId) return r;
  for (const d of ABSpeicher.liste()) if (d.s?.jgId === doc.s.jgId && d.s.jg && !d.s.fassung) r[d.s.jg] = d.id;
  return r;
}
function jgHtml() {
  if (doc.s.bereich && !doc.s.jgId) return `<button class="ab-k ab-k-fass" data-band="jahrgaenge" data-tip="Für jeden Jahrgang ein eigenes Blatt">${IC.klasse}<span class="ab-k-l">Je Jahrgang</span></button>`;
  if (!doc.s.jgId) return "";
  const g = jgGeschwister();
  return `<div class="ab-fassung ab-jg">${jgListe().map(n => `<button data-band="jg:${n}" class="${doc.s.jg === String(n) ? "an" : ""} ${g[n] ? "" : "fehlt"}" data-tip="${doc.s.jg === String(n) ? "Du bearbeitest: Klasse " + n : g[n] ? "Zum Blatt für Klasse " + n : "Blatt für Klasse " + n + " anlegen"}">Kl. ${n}</button>`).join("")}</div>`;
}
async function jgAnlegen(liste) {
  const basis = (doc.name || "Arbeitsblatt").replace(/\s*\(Kl\. [1-4]\)$/, ""), ordner = (doc.s.ordner || "").trim() || basis, g = jgGeschwister();
  const gruppe = doc.s.jgId || doc.id, bereich = doc.s.jgBereich || doc.s.bereich;
  let erste = null;
  for (const v of liste) {
    if (g[v]) { erste ||= g[v]; continue; }
    const n = JSON.parse(JSON.stringify(doc)); delete n.id; delete n.quelle;
    n.name = `${basis} (Kl. ${v})`; Object.assign(n.s, { ordner, jgId: gruppe, jgBereich: bereich, jg: String(v), klasse: String(v) }); delete n.s.bereich; delete n.s.fassung;
    if (AB.KLASSE_BLATT?.[v]) { Object.assign(n.s, AB.KLASSE_BLATT[v]); AB.setzeLinEigen(n.s); }
    for (const b of n.bs) {
      b.id = uid();
      const kv = AB.klassenVorgabe?.(b.typ, String(v), n.s.hj); if (kv) { Object.assign(b, kv); B[b.typ]?.gen?.(b); }
    }
    const d = await ABSpeicher.neu(n); erste ||= d.id;
  }
  if (!doc.s.jgId) { Object.assign(doc.s, { jgId: gruppe, jgBereich: bereich }); if (!(doc.s.ordner || "").trim()) doc.s.ordner = ordner; ABSpeicher.speichere(doc); }
  ABSpeicher.setze(doc.id);
  return erste;
}
async function jgWechseln(v) {
  const g = jgGeschwister();
  if (g[v]) { if (g[v] !== doc.id) location.hash = "#/arbeitsblatt/" + g[v]; return; }
  const id = await jgAnlegen([String(v)]); const n = jgGeschwister()[v] || id; if (n) location.hash = "#/arbeitsblatt/" + n;
}
function fassungHtml() {
  const f = doc.s.fassung, jg = jgHtml();
  if (doc.s.bereich && !doc.s.jgId) return jg;
  if (!f) return jg + `<button class="ab-k ab-k-fass${jg ? " kurz" : ""}" data-band="fassungen" data-tip="Leicht, mittel und knifflig als eigene Blätter">${IC.sterne}<span class="ab-k-l">Fassungen</span>${IC.pfeil}</button>`;
  const g = fassungGeschwister();
  return jg + `<div class="ab-fassung">${FASS.map(([v, n], i) => `<button data-band="fassung:${v}" class="${f === v ? "an" : ""} ${g[v] ? "" : "fehlt"}" data-tip="${f === v ? "Du bearbeitest: " + n : g[v] ? "Zur Fassung „" + n + "“" : "Fassung „" + n + "“ anlegen"}"><span class="ab-st">${"★".repeat(i + 1)}</span><span class="ab-k-l">${n}</span></button>`).join("")}</div>`;
}
async function fassungWechseln(v) {
  const g = fassungGeschwister();
  if (g[v]) { if (g[v] !== doc.id) location.hash = "#/arbeitsblatt/" + g[v]; return; }
  await fassungen([v]);
  const n = fassungGeschwister()[v]; if (n) location.hash = "#/arbeitsblatt/" + n;
}
/* Vorschau der Lesehilfe an einem Beispielwort */
/* „Schmetterling“ in den Blattsprachen – zeigt in der Vorschau, wie die Übersetzung erscheint (darunter oder statt Deutsch) */
const LH_SCHMETTERLING = { en: "Butterfly", uk: "Метелик", ar: "فراشة", tr: "Kelebek", ru: "Бабочка", fa: "پروانه", ps: "پتنګ", ckb: "پەپوولە", kmr: "Pinpinîk", ur: "تتلی", pl: "Motyl", ro: "Fluture" };
const lhHilfenAn = s => lhAktiv(s) || !!s.lh?.anw || !!s.lhSeiten || !!s.sprache;
function lhVorschau() {
  const s = doc.s, lh = AB.lesehilfeVon?.(doc, {}), fam = s.schrift || "GS", sp = s.sprache && AB.SP?.[s.sprache], ue = sp && LH_SCHMETTERLING[s.sprache];
  const nur = ue && !!(s.spracheNur || s.spracheArt === "nur");
  const fremd = (y, size, farbe) => `<text x="40" y="${y}" text-anchor="middle" font-family="${sp.f},sans-serif" font-size="${(size * AB.PT).toFixed(2)}" fill="${farbe}">${esc(ue)}</text>`;
  let svg = "", h = 19;
  if (nur) svg = fremd(12, 18, "#16202b");
  else {
    try { svg = AB.mitLesehilfe(lh, () => AB.txt(40, ue ? 10 : 12, "Schmetterling", { fam, size: 20, anchor: "mitte" })); } catch (e) { svg = ""; }
    if (ue) { svg += fremd(17.6, 10.5, "#6b7785"); h = 20.5; }
  }
  const weg = lhHilfenAn(s) ? `<button class="ab-lh-weg" data-lhweg data-tip="Alle Hilfen entfernen">${IC.leeren}</button>` : "";
  return `<svg viewBox="0 0 80 ${h}" class="ab-lh-bild${ue ? " mitspr" : ""}">${svg}</svg>${weg}`;
}

/* Rechte Spalte: nur der gewählte Baustein */
/* Aufbau und Reihenfolge des Menüs: menue.js. „Aussehen“ braucht man selten: zugeklappt, in der Kopfzeile steht kurz, was eingestellt ist. */
let ausAuf = false, menueReiter = "aufgabe", ansicht = null, ansichtZu = () => {}, menueFuerId = null;
function hinweiseVon(b) {
  const out = [], def = B[b.typ];
  const w = def?.warnung?.(b); if (w) out.push(w);
  const sts = L?.seiten.flatMap(p => p.stuecke.filter(st => st.b.id === b.id)) || [];
  if (sts.some(st => st.neuSeite)) out.push("Passt nicht mehr auf die Seite und beginnt deshalb auf der nächsten.");
  if (sts.length > 1 && !def?.druckvorlage) out.push("Geht über " + sts.length + " Seiten.");
  const r = sts[0]?.r;
  if (r?.eng) out.push("Schmaler geht dieser Baustein nicht sinnvoll – mach ihn breiter.");
  else if (r?.autoSk && r.autoSk < .97) out.push(`Wird auf ${Math.round(r.autoSk * 100)} % verkleinert, damit alles hineinpasst.`);
  return out;
}
function abweichungen(b) {
  const s = doc.s, out = [];
  if (b.fam && b.fam !== s.schrift) out.push(["fam", "Schrift: " + (FAM_NAME[b.fam] || b.fam), true]);
  if (b.fs && Math.abs(b.fs - 1) > .001) out.push(["fs", "Größe: " + String(Math.round((s.groesse || 15) * b.fs * 2) / 2).replace(".", ",") + " pt", true]);
  if (b.lin && b.lin !== (s.lin || "2") && B[b.typ]?.f.some(f => f.t === "lin" && f.k === "lin")) out.push(["lin", "Lineatur: " + (LIN_KURZ[b.lin] || b.lin), true]);
  if (b.lhAus) out.push(["lhAus", "Ohne Lesehilfe", false]);
  return out;
}
function abwAktion(art, k, b) {
  const s = doc.s; merken();
  if (art === "alle") {
    if (k === "fam") { s.schrift = b.fam; doc.bs.forEach(x => { if (x.fam === b.fam) delete x.fam; }); }
    else if (k === "fs") { const g = Math.round((s.groesse || 15) * b.fs * 2) / 2, alt = s.groesse || 15; s.groesse = g; doc.bs.forEach(x => { if (x.fs) { x.fs = Math.round(x.fs * alt / g * 1000) / 1000; if (Math.abs(x.fs - 1) < .002) delete x.fs; } }); delete b.fs; }
    else if (k === "lin") { s.lin = b.lin; doc.bs.forEach(x => { if (x.lin === b.lin) x.lin = ""; }); }
  } else { if (k === "lin") b.lin = ""; else delete b[k]; }
  geaendert(true);
}
const abschn = (t, inh, kl = "") => inh && inh.trim() ? `<section class="ab-abschn ${kl}">${t ? `<h4>${t}</h4>` : ""}${inh}</section>` : "";
function eigKopf(ic, titel, unter) {
  return `<div class="ab-eig-kopf"><span class="ab-eig-ic">${ic}</span><div class="ab-eig-titel"><h3>${esc(titel)}</h3>${unter ? `<small>${esc(unter)}</small>` : ""}</div><button class="ab-ik klein" data-p="abwahl" data-tip="Schließen (Esc)">${IC.zu}</button></div>`;
}
function panelZeigen() {
  const box = $("#abEig"), ed = $("#abEditor"); if (!box || !ed) return;
  if (!geteilt && mehr?.bs.size > 1) return mehrPanel(box, ed);
  const A = auswahlFelder();
  ed.classList.toggle("eig-weg", !A || geteilt);
  if (!A || geteilt) { box.innerHTML = ""; return; }
  const d = A.d, def = A.def, s = doc.s;
  let h;
  if (ansicht && ansicht.fuer !== d.id) ansicht = null;
  if (menueFuerId !== d.id) { menueFuerId = d.id; menueReiter = "aufgabe"; }
  if (!def) h = eigKopf(A.frei ? IC.bild : IC.ueberschrift, A.titel, A.frei ? "frei auf der Seite" : "oben auf dem Blatt") + `<div class="ab-eig-inhalt">${abschn("", A.alle.map((f, i) => menueFeld(f, d, "k" + i, menueBreite(box))).join(""))}</div>`
    + (A.frei ? `<div class="ab-eig-fuss"><span></span><button class="ab-ik" data-a="freiweg" data-tip="Löschen (Entf)">${IC.muell}</button></div>` : "");
  else h = menueHtml(A, d, def, box);
  const scroll = $(".ab-eig-inhalt", box)?.scrollTop || 0, gleich = box.dataset.fuer === (wahlFrei || wahl);
  /* Feld, in dem gerade getippt wird, nach dem Neubau wieder fokussieren (gleiche Cursorstelle) */
  const fa = document.activeElement, fk = gleich && fa && box.contains(fa) && fa.matches("input, textarea") && fa.dataset.k ? { k: fa.dataset.k, tag: fa.tagName, a: fa.selectionStart, e: fa.selectionEnd } : null;
  box.innerHTML = h; box.dataset.fuer = wahlFrei || wahl || "";
  if (gleich) { const i = $(".ab-eig-inhalt", box); if (i) i.scrollTop = scroll; }
  if (fk) { const n = [...box.querySelectorAll(`${fk.tag}[data-k]`)].find(x => x.dataset.k === fk.k); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(fk.a, fk.e); } catch { } } }
  bindeFelder(box, d, A.istB);
  if (def) { reiterZeigen(box); ansichtZeigen(box, d); }
  box.onclick = e => {
    const p = e.target.closest("[data-p]")?.dataset.p; if (!p) return;
    if (p === "abwahl") { if (istSchmal() && !tn()) eigUmschalten(false); else { wahl = null; wahlFrei = null; zeichne(); zeigeEig(); } }
    else if (p === "menue") { const r = e.target.closest("[data-p]").getBoundingClientRect(); menueFuer(d.id, r.left, r.top); }
    else if (p === "aussehen") { ausAuf = !ausAuf; panelZeigen(); if (ausAuf) requestAnimationFrame(() => rolleZu($(".ab-eig-inhalt", box), $(".am-klapp", box)?.closest("section"))); $(".am-klapp", box)?.focus({ preventScroll: true }); }
    else if (p.startsWith("reiter:")) { menueReiter = p.slice(7); reiterZeigen(box); const i = $(".ab-eig-inhalt", box); if (i) i.scrollTop = 0; }
    else if (p === "zurueck") zuruecksetzen(d);
    else if (p.startsWith("luecke:")) lueckeUmschalten(box, p.slice(7));
    else if (p === "fest") { merken(); d.fest = !d.fest; if (!d.fest) delete d.fest; geaendert(true); }
    else if (p.startsWith("gr:")) bandAktion(p, null);
    else if (p.startsWith("abw:")) { const [, art, k] = p.split(":"); abwAktion(art, k, d); }
  };
  box.onchange = e => { if (e.target.id !== "abBausteinGr") return; const b = selBaustein(), v = parseFloat(e.target.value); if (!b || isNaN(v)) return; merken(); b.fs = Math.round(Math.max(6, Math.min(40, v)) / (s.groesse || 15) * 1000) / 1000; if (Math.abs(b.fs - 1) < .001) delete b.fs; geaendert(true); };
}
/* ---------- Bearbeiten-Menü eines Bausteins ----------
   Aufbau für alle Bausteine gleich: Aufgabe, Umfang, Hilfen, Aussehen (Einsortierung: menue.js).
   Am Handy werden die vier Gruppen zu Reitern. Gespeicherte Felder bleiben, wie sie sind – hier ändert sich nur die Bedienung. */
const MESS = document.createElement("canvas").getContext("2d");
const textB = (t, px = 13.5) => { MESS.font = `700 ${px}px Nunito, sans-serif`; return MESS.measureText(String(t)).width; };
const menueBreite = box => Math.max(236, (box?.clientWidth || 340) - 42);
const AUSWAHL = new Map(); let auswahlNr = 0;
const klon = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));

/* Vorgaben eines Bausteins: so, wie er frisch aus der Liste kommt (mit der Klassenstufe des Blatts) */
function grundwerte(typ) {
  let n = {}; try { n = klon(B[typ]?.neu?.() || {}); } catch { }
  const kv = doc?.s?.klasse && AB.klassenVorgabe ? AB.klassenVorgabe(typ, doc.s.klasse, doc.s.hj) : null;
  return kv ? Object.assign(n, klon(kv)) : n;
}
/* Schwierigkeit: Eine Stufe setzt immer alle Felder, die irgendeine Stufe des Bausteins ändert.
   Sonst bliebe etwas von der vorigen Stufe stehen und das Ergebnis hinge von der Reihenfolge der Klicks ab. */
const stufenFelder = def => [...new Set(Object.values(def.stufen).flatMap(Object.keys))];
/* Werte einer Stufe, an die Klasse des Blatts angepasst (Zahlenraum) */
const stufeWerte = (typ, v) => AB.stufeKlasse ? AB.stufeKlasse(typ, B[typ].stufen[v], doc?.s?.klasse) : B[typ].stufen[v];
function stufeSetzen(b, v) {
  const def = B[b.typ], st = def?.stufen?.[v]; if (!st) return false;
  const g = grundwerte(b.typ);
  for (const k of stufenFelder(def)) if (!(k in st)) { if (g[k] !== undefined) b[k] = g[k]; else delete b[k]; }
  Object.assign(b, klon(stufeWerte(b.typ, v))); b.stufe = v;
  if (b.niveau) b.niveau = NIVEAU[v];   // Sterne stehen nur auf dem Blatt, wenn man sie eingeschaltet hat – dann passen sie zur Stufe
  return true;
}
const NIVEAU = { leicht: 1, mittel: 2, knifflig: 3 }, STUFEN = [["leicht", "Leicht"], ["mittel", "Mittel"], ["knifflig", "Knifflig"]];
/* Welche Stufe gilt gerade? { v, passt }: v = gewählte oder erkannte Stufe, passt = nichts von Hand geändert */
function stufeStand(b) {
  const def = B[b.typ]; if (!def?.stufen) return { v: null, passt: false };
  const g = grundwerte(b.typ), gl = (a, c) => JSON.stringify(a ?? null) === JSON.stringify(c ?? null);
  // manche Aufgaben erlauben weniger als die Stufe vorsieht (höchstens 4 Ziffernkarten): dann gilt der Höchstwert als passend
  const grenzen = (k, w) => { if (typeof w !== "number") return w; const f = def.f?.find(f => f.k === k && f.t === "zahl" && (!f.wenn || f.wenn(b))); return f ? Math.max(f.min ?? w, Math.min(f.max ?? w, w)) : w; };
  const passt = v => stufenFelder(def).every(k => k === "stufe" && !(def.f || []).some(f => f.k === "stufe") ? true : gl(b[k], grenzen(k, k in def.stufen[v] ? stufeWerte(b.typ, v)[k] : g[k])));
  if (def.stufen[b.stufe] && passt(b.stufe)) return { v: b.stufe, passt: true };
  const p = Object.keys(def.stufen).filter(passt);
  if (p.length === 1) return { v: p[0], passt: true };
  return { v: def.stufen[b.stufe] ? b.stufe : null, passt: false, frisch: stufenFelder(def).every(k => gl(b[k], g[k])) };
}
const stufeText = s => s.passt ? "" : s.v ? `Angepasst (ausgehend von ${STUFEN.find(x => x[0] === s.v)[1]})` : s.frisch ? "Noch keine Stufe gewählt" : "Angepasst";
function stufeAnzeigen(box, d) {
  const seg = $(".ab-seg[data-stufe]", box); if (!seg || !d.typ) return;
  const s = stufeStand(d), p = $("[data-stufenstand]", box);
  $$("button", seg).forEach(bt => { const an = s.passt && bt.dataset.v === s.v; bt.classList.toggle("an", an); bt.classList.toggle("nah", !s.passt && bt.dataset.v === s.v); bt.setAttribute("aria-pressed", an); });
  if (p) { p.textContent = stufeText(s); p.hidden = s.passt; p.classList.toggle("leer", !!s.frisch); }
}

/* „Neu würfeln“ nur zeigen, wenn dabei etwas anderes herauskommt */
const wuerfelCache = new Map();
function wuerfelWirkt(b) {
  if (!kannWuerfeln(b)) return false;
  if (b.buch) return true;
  const { id, ...rest } = b, key = JSON.stringify(rest);
  if (!wuerfelCache.has(key)) {
    let ja = false;
    try {
      const c = AB.ctxBaustein(AB.ctxBasis(doc), b, 176), bild = x => AB.txPause(() => AB.rendere({ ...x, id: "wuerfeltest" }, c, 1).svg), daten = x => { const { _sig, ...r } = x; return JSON.stringify(r); };
      const alt = klon(b); for (const k of ["zugSig", "tx", "buch", "perm"]) delete alt[k];
      const svg = bild(klon(alt));
      for (let i = 0; i < 6 && !ja; i++) { const n = klon(alt); B[b.typ].gen(n); if (daten(n) !== daten(alt)) ja = bild(n) !== svg; }
    } catch { ja = true; }
    if (wuerfelCache.size > 200) wuerfelCache.clear();
    wuerfelCache.set(key, ja);
  }
  return wuerfelCache.get(key);
}

/* Zurücksetzen: auf den Stand beim Einfügen. Ist der nicht mehr bekannt (älteres Blatt), bleiben Aufgabe und Inhalte stehen. */
const START = new Map(), PLATZ_FELDER = new Set(["id", "typ", "bf", "br", "pos", "frei", "fw", "sk", "nz", "fest"]);
function zuruecksetzen(b) {
  const def = B[b.typ], st = START.get(b.id) && JSON.parse(START.get(b.id)); if (!def) return;
  merken();
  if (st) {
    for (const k of Object.keys(b)) if (!PLATZ_FELDER.has(k)) delete b[k];
    for (const [k, v] of Object.entries(st)) if (!PLATZ_FELDER.has(k)) b[k] = v;
  } else {
    const g = grundwerte(b.typ), vorher = klon(b);
    for (const f of def.f || []) if (f.k && f.t !== "info" && AB.menue.gruppe(b.typ, f) !== "aufgabe" && !PLATZ_FELDER.has(f.k)) { if (g[f.k] !== undefined) b[f.k] = g[f.k]; else delete b[f.k]; }
    if (def.stufen) for (const k of stufenFelder(def)) if (g[k] !== undefined) b[k] = g[k]; else delete b[k];
    for (const k of ["stufe", "niveau", "bsp", "teile", "teileArt", "vq", "lhAus", "herkunftAus", "fam", "fs"]) if (g[k] !== undefined) b[k] = g[k]; else delete b[k];
    delete b.tx; if (def.gen && !b.buch) { def.gen(b); AB.anwAbgleich(b, vorher); }
  }
  ansicht = null; geaendert(true);
  meldung(st ? "Auf die Vorgaben zurückgesetzt" : "Umfang, Hilfen und Aussehen zurückgesetzt");
}

/* ----- einzelne Felder ----- */
const hinweisHtml = t => t ? `<small class="ab-hint">${esc(t)}</small>` : "";
/* Knopfreihe: neben der Beschriftung, darunter oder in zwei bis drei Spalten – null, wenn es nicht lesbar passt */
function segHtml(lab, lw, o, akt, W, attr, hint = "") {
  const w = o.map(x => textB(x[1]) + 19), sum = w.reduce((a, b) => a + b, 6 + 2 * (o.length - 1)), max = Math.max(...w);
  let sp = 0, reihe = false;
  if (!hint && lw && lw + 14 + sum <= W) reihe = true;
  else if (sum > W) { sp = o.length <= 6 ? [3, 2].find(n => o.length !== 4 || n === 2 ? max * n + 6 + 2 * (n - 1) <= W : false) || 0 : 0; if (!sp) return null; }
  return `<div class="ab-f${reihe ? " reihe" : ""}">${lab}<div class="ab-seg${sp ? " raster" : ""}" role="group" ${sp ? `style="--sp:${sp}"` : ""} ${attr}>${o.map(([v, n, tip]) => { const an = String(v) === akt; return `<button data-v="${esc(v)}" class="${an ? "an" : ""}" aria-pressed="${an}"${tip ? ` data-tip="${esc(tip)}"` : ""}>${esc(n)}</button>`; }).join("")}</div></div>`;
}
const oeffnerHtml = (lab, id, attr, text, rechts = "") => `<div class="ab-f">${lab}<button class="ab-katwahl am-oeffner" id="${id}" ${attr}><span>${esc(text)}</span>${rechts ? `<em>${rechts}</em>` : IC.pfeil}</button></div>`;
const optionenVon = (f, d) => { const o = typeof f.o === "function" ? f.o(d) : f.o; return f.t === "katwahl" ? o.flatMap(g => g[1]) : o; };
function zahlMenue(f, id, wert, d) {
  const v = wert ?? f.std ?? f.min ?? "", einheit = /\((mm|%|cm|pt)\)/.exec(f.l || "")?.[1] || "", [lt, lh] = teileLabel((f.l || "").replace(/\s*\((mm|%|cm|pt)\)/, ""));
  let stops = "";
  if (f.max != null && f.min > 0 && f.max / f.min >= 50) { const st = []; for (let e = 0; e < 8; e++) for (const m of [1, 2, 5]) { const x = m * 10 ** e; if (x >= f.min && x <= f.max) st.push(x); } if (!st.includes(f.min)) st.unshift(f.min); if (!st.includes(f.max)) st.push(f.max); stops = st.join(","); }
  const zeichen = Math.max(2, String(f.max ?? 99999).length + (String(f.step || 1).includes(".") || String(f.step || 1) === "0.5" ? 2 : 0));
  return `<div class="ab-f am-zeile"><label for="${id}">${esc(lt)}${hinweisHtml(lh)}</label><div class="ab-zahl am-zahl"><button data-schritt="-1" data-k="${f.k}" aria-label="${esc(lt)}: weniger" ${f.min != null && +v <= f.min ? "disabled" : ""}>−</button><input type="number" inputmode="${(f.step || 1) % 1 ? "decimal" : "numeric"}" id="${id}" data-k="${f.k}" ${f.ziel ? `data-ziel="${f.ziel}"` : ""} ${f.gen ? "data-gen" : ""} ${stops ? `data-stops="${stops}"` : ""} min="${f.min ?? ""}" max="${f.max ?? ""}" step="${f.step || 1}" value="${esc(v)}" style="width:${zeichen * .62 + 1}em">${einheit ? `<small>${einheit}</small>` : ""}<button data-schritt="1" data-k="${f.k}" aria-label="${esc(lt)}: mehr" ${f.max != null && +v >= f.max ? "disabled" : ""}>+</button></div></div>`;
}
/* Mehrfachauswahl (z. B. 22 Aussagen): kurze Listen als Knöpfe, lange als „8 von 22 gewählt“ mit eigener Ansicht */
function listeAus(f, d) {
  const el = document.createElement("div"); el.innerHTML = f.html(d);
  const l = $("[data-mehrliste]", el); if (!l) return null;
  const o = $$(":scope > button[data-v]", l).map(bt => ({ v: bt.dataset.v, t: bt.textContent.trim(), an: bt.classList.contains("an") }));
  return { el, l, k: l.dataset.mehrliste, o };
}
function eigenMenue(f, d, id, W, lab) {
  const L0 = listeAus(f, d);
  if (!L0 || L0.o.length < 4 || L0.o.some(x => !x.t)) return `<div class="ab-f">${lab}${f.html(d)}</div>`;
  const w = L0.o.map(x => textB(x.t) + 26), kurz = w.reduce((a, b) => a + b, 0) / W <= 2.6 && Math.max(...w) <= W * .62;
  if (kurz) return `<div class="ab-f">${lab}${f.html(d)}</div>`;
  const n = L0.o.filter(x => x.an).length; L0.l.remove();
  const nr = (AUSWAHL.set(++auswahlNr, { art: "liste", f, k: L0.k }), auswahlNr), rest = L0.el.innerHTML.trim();
  return oeffnerHtml(lab || "<label>Auswahl</label>", id, `data-auswahl="${nr}" data-mehrliste-k="${L0.k}"`, `${n} von ${L0.o.length} gewählt`, "Ändern") + (rest ? `<div class="ab-f">${rest}</div>` : "");
}
const LUECKE_RE = /\[Wort\]|in \[ \]/;
const lueckeKnopf = (f, lh) => LUECKE_RE.test(f.l || "") ? `<button class="ab-link am-luecke" data-p="luecke:${f.k}">${/Lücke/.test(lh) ? "Markiertes Wort zur Lücke machen" : /markiert/.test(lh) ? "Markiertes Wort hervorheben" : "Markiertes Wort in [ ] setzen"}</button>` : "";
function menueFeld(f, d, id, W, o = {}) {
  if (f.wenn && !f.wenn(d)) return "";
  const [lt, lh] = teileLabel(o.name || f.l), lab = lt ? `<label for="${id}">${esc(lt)}${hinweisHtml(lh)}</label>` : "", lw = textB(lt, 13.5);
  const wert = f.ziel === "doc" ? doc[f.k] : f.k === "wahlFest" ? AB.behalten(d) : d[f.k];
  const attr = `data-k="${f.k}" ${f.um ? "data-um" : ""} ${f.ziel ? `data-ziel="${f.ziel}"` : ""} ${f.gen ? "data-gen" : ""}`;
  if (AB.menue.istQuelle(f)) {
    const selbst = f.t === "selbst"; if (selbst && !B[d.typ]?.selbst) return "";
    const an = selbst ? !!d.eigen : f.standard ? wert !== false : !!wert, name = (selbst ? "" : lt) || "Eigene Zahlen";
    const s = segHtml("<label>Inhalte</label>", 0, [["", "Automatisch"], ["1", name]], an ? "1" : "", W, `data-quelle="${selbst ? "selbst" : f.k}" ${f.gen ? "data-gen" : ""}`)
      || `<div class="ab-f"><label>Inhalte</label><div class="ab-seg raster" style="--sp:1" data-quelle="${selbst ? "selbst" : f.k}" ${f.gen ? "data-gen" : ""}>${[["", "Automatisch"], ["1", name]].map(([v, n]) => `<button data-v="${v}" class="${!!v === an ? "an" : ""}" aria-pressed="${!!v === an}">${esc(n)}</button>`).join("")}</div></div>`;
    return s + (selbst && an ? selbstFeldHtml(d, true) : "");
  }
  switch (f.t) {
    case "zahl": return zahlMenue(f, id, wert, d);
    case "wahl": case "katwahl": {
      const opt = optionenVon(f, d), roh = f.akt ? f.akt() : wert ?? f.std, akt = String(roh ?? "");
      const seg = f.t === "wahl" && (o.haupt ? opt.length <= 3 : opt.length <= 8) ? segHtml(lab, lt ? lw : 0, opt, akt, W, attr, lh) : null;
      if (seg) return seg;
      const nr = (AUSWAHL.set(++auswahlNr, { art: "wahl", f, k: f.k, haupt: !!o.haupt, name: lt }), auswahlNr);
      return oeffnerHtml(lab, id, `data-auswahl="${nr}" ${attr}`, opt.find(x => String(x[0]) === akt)?.[1] ?? "Bitte wählen");
    }
    case "an": {
      const an = f.um ? !wert : f.standard ? wert !== false : !!wert;
      if (o.chip) return `<label class="am-chip"${lh ? ` data-tip="${esc(lh)}"` : ""}><input type="checkbox" ${attr} ${an ? "checked" : ""}><span>${esc(lt)}</span></label>`;
      return `<label class="ab-f am-schalter"><em>${esc(lt)}${hinweisHtml(lh)}</em><input type="checkbox" role="switch" ${attr} ${an ? "checked" : ""}><span></span></label>`;
    }
    case "stufe": { const s = stufeStand(d);
      return `<div class="ab-f"><label>Schwierigkeit</label><div class="ab-seg am-voll" role="group" data-stufe>${STUFEN.filter(([v]) => B[d.typ].stufen[v]).map(([v, n]) => `<button data-v="${v}" class="${s.v === v ? (s.passt ? "an" : "nah") : ""}" aria-pressed="${s.passt && s.v === v}">${n}</button>`).join("")}</div><p class="am-stand ${s.frisch ? "leer" : ""}" data-stufenstand ${s.passt ? "hidden" : ""}>${esc(stufeText(s))}</p></div>`; }
    case "sterne": return segHtml("<label>Sterne auf dem Blatt</label>", textB("Sterne auf dem Blatt"), [["0", "Keine"], ["1", "★"], ["2", "★★"], ["3", "★★★"]], String(d.niveau || 0), W, "data-sternwahl") || "";
    case "anwText": return `<div class="ab-f am-anw"><label>Aufgabenstellung</label>${richFeld("anw", d.anw, 1)}</div>` + anwUebFeld(d);
    case "vorlesen": return `<label class="am-chip"><input type="checkbox" data-k="vq" ${d.vq ? "checked" : ""}><span>Vorlesen per QR-Code</span></label>`;
    case "eigen": return eigenMenue(f, d, id, W, lab);
    case "lang": case "text": return felder([f], d, "b", id) + lueckeKnopf(f, lh);
  }
  return felder([f], d, "b", id);
}

/* ----- das ganze Menü ----- */
function menueFelder(A, d, def) {
  const alle = [];
  for (const f of A.alle) {
    if (f.t === "wuerfel") continue;
    if (f.t === "wahl" && f.k === "stufe" && f.l === "Schwierigkeit" && def.stufen) continue;   // steht schon als Schwierigkeit da
    if (f.t === "anw") { alle.push({ t: "anwText" }, ...((d.anw || "").trim() ? [{ t: "vorlesen", k: "vq" }] : []), { t: "sterne", k: "niveau" }); continue; }
    alle.push(f);
  }
  return feldSicht(alle, d).filter(f => !f.wenn || f.wenn(d));
}
const menueSig = (A, d, def) => menueFelder(A, d, def).map(f => (f.t || "") + (f.k || f.a || "")).join();
/* „Aussehen“ zugeklappt: was weicht von den Vorgaben ab? */
function aussehenKurz(felderA, d, abw) {
  const st = START.get(d.id), g = st ? JSON.parse(st) : grundwerte(d.typ), out = abw.map(([, t]) => t.split(":")[0]);
  for (const f of felderA) if (f.k && f.t !== "eigen" && f.k !== "niveau" && !out.includes(teileLabel(f.l)[0])) { const s = f.std ?? (f.t === "an" ? !!f.standard : ""), a = d[f.k] ?? s, b = g[f.k] ?? s; if (JSON.stringify(a) !== JSON.stringify(b)) out.push(teileLabel((f.l || "").replace(/\s*\((mm|%)\)/, ""))[0]); }
  if (d.niveau) out.unshift("★".repeat(d.niveau));
  return out.filter(Boolean).join(", ");
}
function menueHtml(A, d, def, box) {
  const W = menueBreite(box), sichtbar = menueFelder(A, d, def), { G, haupt } = AB.menue.ordne(d.typ, sichtbar);
  const hw = hinweiseVon(d), abw = abweichungen(d);
  const mo = d.typ === "material" && AB.materialSatz?.(d.blatt)?.ort, FACHNAME = { mathe: "Mathematik", deutsch: "Deutsch", sache: "Sachunterricht", bewertung: "Bewertung" };
  const unter = mo ? [FACHNAME[mo.fach], mo.ta ? "Textaufgaben" : mo.bereich].filter(Boolean).join(" · ") || "Kopiervorlage" : def.unter?.(d) || "";
  const AUSWAHL_NAME = { Text: "Textauswahl", "Sätze": "Satzauswahl", Bilder: "Bildauswahl", "Wörter": "Wortauswahl" };   // gleicher Name wie das Textfeld darunter
  let nr = 0; const html = (f, o) => menueFeld(f, d, "m" + nr++, W, o);
  const ALLG = /^(Aufbau|Art|Aufgabe|Aufgabentyp|Modus|Was tun\??|)$/;
  const inh = {
    aufgabe: G.aufgabe.map(f => html(f, f === haupt ? { haupt: true, name: ALLG.test(f.l || "") ? "Art der Aufgabe" : G.aufgabe.some(x => x !== f && teileLabel(x.l)[0] === f.l) ? AUSWAHL_NAME[f.l] || f.l : f.l } : {})).join(""),
    umfang: G.umfang.map(f => html(f)).join(""),
    hilfen: (() => { const c = G.hilfen.filter(f => f.t === "an" || f.t === "vorlesen"), r = G.hilfen.filter(f => !c.includes(f));
      return (c.length ? `<div class="am-chips">${c.map(f => html(f, { chip: true })).join("")}</div>` : "") + (d.vq && c.some(f => f.t === "vorlesen") ? vorleseWahlHtml(d) : "") + r.map(f => html(f)).join(""); })(),
    aussehen: (abw.length ? `<div class="ab-abw">${abw.map(([k, t, alle]) => `<div class="ab-abw-z"><span>${esc(t)}</span><button class="ab-ik klein" data-p="abw:zurueck:${k}" data-tip="Wieder wie das Blatt">${IC.leeren}</button>${alle ? `<button class="ab-abw-alle" data-p="abw:alle:${k}" data-tip="Für das ganze Blatt übernehmen">Fürs Blatt</button>` : ""}</div>`).join("")}</div>` : "") + G.aussehen.map(f => html(f)).join(""),
  };
  const da = AB.menue.GRUPPEN.filter(([k]) => inh[k].trim());
  if (!da.some(([k]) => k === menueReiter)) menueReiter = da[0]?.[0] || "aufgabe";
  box.dataset.sig = menueSig(A, d, def);
  const kurz = aussehenKurz(G.aussehen, d, abw), wirkt = wuerfelWirkt(d);
  return `<div class="ab-eig-kopf am-kopf"><div class="ab-eig-titel"><h3>${esc(def.name)}</h3>${unter ? `<small>${esc(unter)}</small>` : ""}</div>`
    + (def.umbruch ? "" : `<button class="ab-ik" data-p="zurueck" data-tip="Zurücksetzen" aria-label="Auf die Vorgaben zurücksetzen">${IC.zurueck}</button><button class="ab-ik" data-a="kopie" data-tip="Duplizieren (Strg+D)" aria-label="Duplizieren">${IC.kopie}</button>`)
    + `<button class="ab-ik ${d.fest ? "aus" : ""}" data-a="weg" data-tip="${d.fest ? "Gesperrt" : "Löschen (Entf)"}" aria-label="Löschen">${IC.muell}</button><button class="ab-ik" data-p="abwahl" data-tip="Schließen (Esc)" aria-label="Menü schließen">${IC.zu}</button></div>`
    + (da.length > 1 ? `<div class="am-reiter"><div class="ab-seg">${da.map(([k, n]) => `<button data-p="reiter:${k}" data-reiter="${k}">${n}</button>`).join("")}</div></div>` : "")
    + `<div class="ab-eig-inhalt">${hw.length ? `<div class="ab-hinweise">${hw.map(t => `<p>${IC.info}<span>${esc(t)}</span></p>`).join("")}</div>` : ""}`
    + da.map(([k, n]) => k === "aussehen"
      ? `<section class="ab-abschn am-gruppe ${ausAuf || da.length === 1 ? "" : "zu"}" data-gruppe="${k}"><button class="am-klapp" data-p="aussehen" aria-expanded="${ausAuf || da.length === 1}"><b>${n}</b><span>${ausAuf ? "" : esc(kurz)}</span>${IC.pfeil}</button><div class="am-innen">${inh[k]}</div></section>`
      : `<section class="ab-abschn am-gruppe" data-gruppe="${k}"><h4>${n}</h4>${inh[k]}</section>`).join("")
    + `</div><div class="ab-eig-fuss">${wirkt ? `<button class="knopf ab-fuss-haupt" data-a="wuerfel" data-tip="Neu würfeln (R)" ${d.fest ? "disabled" : ""}>${IC.wuerfel}Neu würfeln</button>` : ""}`
    + `<button class="knopf am-sperre ${d.fest ? "an" : ""}" data-p="fest" aria-pressed="${!!d.fest}" data-tip="${d.fest ? "Gesperrt: bleibt beim Würfeln gleich und lässt sich nicht löschen" : "Sperren: bleibt beim Würfeln gleich und lässt sich nicht löschen"}">${d.fest ? IC.schloss : IC.schlossAuf}${d.fest ? "Gesperrt" : "Sperren"}</button>${tn() && istHandy() ? `<button class="ab-ik" data-p="menue" aria-label="Weitere Aktionen">${IC.mehrP}</button>` : ""}</div>`;
}
/* nur den Inhalt rollen – scrollIntoView würde auch das ganze Menü verschieben */
const rolleZu = (kasten, el, rand = 0) => { if (kasten && el) kasten.scrollTop += el.getBoundingClientRect().top - kasten.getBoundingClientRect().top - rand; };
/* Handy: nur die Gruppe des gewählten Reiters zeigen */
function reiterZeigen(box) {
  $$(".am-reiter button", box).forEach(b => { const an = b.dataset.reiter === menueReiter; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); });
  $$(".am-gruppe", box).forEach(s => s.classList.toggle("vorn", s.dataset.gruppe === menueReiter));
}

/* ----- eigene Ansicht für lange Auswahlen: Aufgabe nach Bildern, Listen mit ganzem Text und Suche ----- */
const OHNE_BILD = new Set(["wissen", "fit", "textaufgabe", "lesetext", "sachtext", "material"]);
function ansichtZeigen(box, d) {
  $(".am-ansicht", box)?.remove(); box.classList.toggle("am-offen", !!ansicht);
  for (const el of $$(":scope > :not(.am-ansicht)", box)) el.inert = !!ansicht;
  if (!ansicht) return;
  const a = ansicht, f = a.f, liste = a.art === "liste", el = document.createElement("div"); el.className = "am-ansicht"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", a.name || "Auswahl");
  let gruppen, akt = null, an = null;
  if (liste) {
    const L0 = listeAus(f, d); if (!L0) { ansicht = null; ansichtZeigen(box, d); return; }
    gruppen = [["", L0.o.map(x => [x.v, x.t])]]; an = new Set(a.leer ? [] : L0.o.filter(x => x.an).map(x => x.v));
  } else {
    const o = typeof f.o === "function" ? f.o(d) : f.o; akt = String((f.akt ? f.akt() : (f.ziel === "doc" ? doc : d)[f.k] ?? f.std) ?? "");
    const ent = f.t === "wahl" && f.k === "aufbau" ? o.filter(x => istEnt(x[0])) : [];
    gruppen = f.t === "katwahl" ? o : ent.length && ent.length < o.length ? [["Aufgaben", o.filter(x => !istEnt(x[0]))], ["Entdecken", ent]] : [["", o]];
  }
  const alle = gruppen.flatMap(g => g[1]), bilder = a.haupt && alle.length <= 24 && !OHNE_BILD.has(d.typ) && !!B[d.typ], suche = alle.length > 10, klapp = !bilder && gruppen.length > 1 && alle.length > 30;
  const zeile = ([v, n]) => { const ja = liste ? an.has(String(v)) : String(v) === akt;
    return `<button class="${bilder ? "am-karte" : "am-el"} ${ja ? "an" : ""}" data-v="${esc(v)}" aria-pressed="${ja}" data-such="${esc(String(n).toLowerCase())}">${bilder ? `<i></i>` : `<i class="${liste ? "" : "rund"}">${IC.haken}</i>`}<span>${esc(n).replace(/\//g, "/<wbr>")}</span></button>`; };
  el.innerHTML = `<div class="ab-eig-kopf am-kopf"><button class="ab-ik" data-am="zu" aria-label="Zurück">${IC.pfeil}</button><div class="ab-eig-titel"><h3>${esc(a.name || teileLabel(f.l)[0] || "Auswahl")}</h3>${liste ? `<small data-am-n></small>` : ""}</div></div>`
    + (suche ? `<div class="am-suche ab-bib-suche">${IC.suche}<input type="search" placeholder="Suchen" aria-label="Suchen" value="${esc(a.q || "")}"></div>` : "")
    + (liste ? `<div class="am-alle"><button class="ab-link" data-am="alle">Alle</button><button class="ab-link" data-am="keine">Keine</button><p data-am-leer hidden>Wähle mindestens einen Eintrag.</p></div>` : "")
    + `<div class="am-liste">${gruppen.map(([g, o]) => { const inh = `<div class="${bilder ? "am-karten" : "am-els"}">${o.map(zeile).join("")}</div>`; return klapp ? `<details ${o.some(x => String(x[0]) === akt) ? "open" : ""}><summary>${esc(g)}<span>${o.length}</span></summary>${inh}</details>` : `<section>${g ? `<h4>${esc(g)}</h4>` : ""}${inh}</section>`; }).join("")}<p class="am-nix" hidden>Nichts gefunden.</p></div>`;
  box.appendChild(el);
  const L1 = $(".am-liste", el); L1.scrollTop = a.scroll || 0; L1.onscroll = () => { a.scroll = L1.scrollTop; };
  if (!a.scroll) { const x = $(".an", L1); if (x && x.getBoundingClientRect().bottom > L1.getBoundingClientRect().bottom) rolleZu(L1, x, 60); }
  const zaehlen = () => { const n = $("[data-am-n]", el); if (n) n.textContent = `${an.size} von ${alle.length} gewählt`; const p = $("[data-am-leer]", el); if (p) p.hidden = an.size > 0; };
  const inp = $("input[type=search]", el), filtern = () => { const q = (a.q = inp?.value || "").trim().toLowerCase(); $$("[data-such]", L1).forEach(b => b.hidden = !!q && !b.dataset.such.includes(q)); $$("section, details", L1).forEach(s => { s.hidden = !!q && !$("[data-such]:not([hidden])", s); if (q && s.tagName === "DETAILS") s.open = true; }); $(".am-nix", L1).hidden = !!$("[data-such]:not([hidden])", L1); };
  if (inp) { inp.oninput = filtern; if (a.q) filtern(); }
  if (liste) zaehlen();
  const schliessen = ansichtZu = () => { const von = a.von; ansicht = null; ansichtZeigen(box, d); (von && $(von, box))?.focus({ preventScroll: true }); };
  const setzeListe = neu => {
    if (!neu.length) { a.leer = true; ansichtZeigen(box, d); return; }
    a.leer = false; merken(); const def = B[d.typ], vorher = def?.gen ? klon(d) : null; d[a.k] = neu;
    if (def?.gen) { delete d.buch; def.gen(d); AB.anwAbgleich(d, vorher); } geaendert(true);
  };
  el.onclick = e => {
    e.stopPropagation();
    const bt = e.target.closest("button"); if (!bt) return;
    const w = bt.dataset.am;
    if (w === "zu") schliessen();
    else if (w === "alle") setzeListe(alle.map(x => String(x[0])));
    else if (w === "keine") setzeListe([]);
    else if (bt.dataset.v != null) {
      const v = bt.dataset.v;
      if (liste) { const s = new Set(an); s.has(v) ? s.delete(v) : s.add(v); setzeListe(alle.map(x => String(x[0])).filter(x => s.has(x))); }
      else { const o = alle.find(x => String(x[0]) === v); ansicht = null; a.setze(o ? o[0] : v); if ($(".am-ansicht", box)) ansichtZeigen(box, d); $(a.von, box)?.focus({ preventScroll: true }); }
    }
  };
  if (!a.gezeigt) { a.gezeigt = true; (inp && !beruehrung() ? inp : $("[data-am=zu]", el)).focus({ preventScroll: true }); }
  if (bilder) minisZeichnen(el, d, f, alle);
}
/* Kleine Vorschau je Aufgabentyp: derselbe Baustein mit der anderen Auswahl, links oben beginnend; gezeichnet wird erst, was zu sehen ist */
function miniSvg(d, f, v) {
  const n = klon(d), def = B[d.typ]; for (const k of ["buch", "tx", "zugSig", "perm", "iv", "frei", "eigen"]) delete n[k];
  if (d.eigen) delete n.items;
  n.id = "mini"; n.vq = false; n.niveau = 0; const vorher = klon(n); n[f.k] = v;
  if (def.gen) { def.gen(n); AB.anwAbgleich(n, vorher); }
  const W = 176, r = AB.txPause(() => AB.rendere(n, AB.ctxBaustein(AB.ctxBasis(doc), n, W), 1));
  return `<svg viewBox="-3 -2 ${W * .56} ${W * .56 * .62}" preserveAspectRatio="xMinYMin slice" aria-hidden="true">${r.svg}</svg>`;
}
function minisZeichnen(el, d, f, alle) {
  const io = new IntersectionObserver(es => { for (const x of es) if (x.isIntersecting) { io.unobserve(x.target); const o = alle.find(y => String(y[0]) === x.target.dataset.v); requestAnimationFrame(() => { try { $("i", x.target).innerHTML = miniSvg(d, f, o[0]); } catch { x.target.classList.add("ohne"); } }); } }, { root: $(".am-liste", el), rootMargin: "120px" });
  $$(".am-karte", el).forEach(k => io.observe(k));
}

/* Lücken setzen, ohne die Klammern kennen zu müssen: markiertes (oder angetipptes) Wort ein- bzw. wieder ausklammern */
function lueckeUmschalten(box, k) {
  const el = $(`.ab-ce[data-k="${k}"], textarea[data-k="${k}"]`, box); if (!el) return;
  const ersetzen = t => document.execCommand("insertText", false, t), leer = () => meldung("Tippe zuerst ein Wort im Text an oder markiere es");
  if (el.tagName === "TEXTAREA") {
    const T = el.value; let a = el.selectionStart, e = el.selectionEnd;
    if (document.activeElement !== el && a === e && a === T.length) return leer();
    if (a === e) { while (a > 0 && /[\p{L}\p{N}-]/u.test(T[a - 1])) a--; while (e < T.length && /[\p{L}\p{N}-]/u.test(T[e])) e++; }
    while (a < e && /\s/.test(T[a])) a++; while (e > a && /\s/.test(T[e - 1])) e--;
    if (a === e) return leer();
    let neu = "[" + T.slice(a, e) + "]";
    if (T[a - 1] === "[" && T[e] === "]") { neu = T.slice(a, e); a--; e++; } else if (/^\[.*\]$/.test(T.slice(a, e))) neu = T.slice(a + 1, e - 1);
    else if (/[[\]\n]/.test(T.slice(a, e))) return meldung("Bitte nur einzelne Wörter ohne Klammern markieren");
    el.focus(); el.setSelectionRange(a, e);
    if (!ersetzen(neu)) { el.setRangeText(neu, a, e, "end"); el.oninput?.(); }
    return;
  }
  const s = getSelection(); if (!s.rangeCount || !el.contains(s.anchorNode)) return leer();
  if (s.isCollapsed) { s.modify("move", "backward", "word"); s.modify("extend", "forward", "word"); }
  let t = s.toString(); if (!t.trim() || /\n/.test(t)) return leer();
  while (/\s$/.test(s.toString())) { const vor = s.toString().length; s.modify("extend", "backward", "character"); if (s.toString().length >= vor) break; }
  t = s.toString();
  const r = s.getRangeAt(0), davor = r.startContainer.nodeType === 3 ? r.startContainer.data[r.startOffset - 1] : "", danach = r.endContainer.nodeType === 3 ? r.endContainer.data[r.endOffset] : "";
  if (davor === "[" && danach === "]") { const q = document.createRange(); q.setStart(r.startContainer, r.startOffset - 1); q.setEnd(r.endContainer, r.endOffset + 1); s.removeAllRanges(); s.addRange(q); ersetzen(t); }
  else if (/^\[[^[\]]*\]$/.test(t)) ersetzen(t.slice(1, -1));
  else if (/[[\]]/.test(t)) meldung("Bitte nur einzelne Wörter ohne Klammern markieren");
  else ersetzen("[" + t + "]");
}

/* Mehrere Bausteine gewählt: nur, was alle gemeinsam haben */
function mehrPanel(box, ed) {
  const bs = doc.bs.filter(b => mehr.bs.has(b.id)); if (!bs.length) return;
  ed.classList.remove("eig-weg");
  const sig = f => f.t + "|" + f.k + "|" + (typeof f.o === "function" ? "" : JSON.stringify(f.o || null)) + "|" + (f.min ?? "") + "|" + (f.max ?? "");
  const listen = bs.map(b => B[b.typ]?.f || []);
  const gemein = (listen[0] || []).filter(f => f.k && ["wahl", "an", "zahl", "lin"].includes(f.t) && !f.wenn && typeof f.o !== "function" && listen.every(l => l.some(g => sig(g) === sig(f))));
  const genK = new Set(gemein.filter(f => f.gen).map(f => f.k));
  const prox = new Proxy(bs[0], { set: (t, k, v) => { for (const b of bs) { const vorher = B[b.typ]?.gen && !["anw", "frageText"].includes(k) ? JSON.parse(JSON.stringify(b)) : null; b[k] = v; AB.anwEigenMerken(b, k, v); if (genK.has(k)) { delete b.buch; B[b.typ].gen?.(b); } if (vorher && typeof v !== "number") AB.anwAbgleich(b, vorher); } return true; } });
  const alleStufen = bs.every(b => B[b.typ]?.stufen), alleBreite = bs.every(b => !B[b.typ]?.umbruch);
  const bf0 = bruch(bs[0]), gleicheBreite = bs.every(b => Math.abs(bruch(b) - bf0) < .005);
  const st0 = stufeStand(bs[0]), gleicheStufe = bs.every(b => { const s = stufeStand(b); return s.passt && s.v === st0.v; });
  const nW = bs.filter(kannWuerfeln).length;
  box.innerHTML = eigKopf(IC.mehrfach, bs.length + " Bausteine", "Gemeinsame Einstellungen") + `<div class="ab-eig-inhalt">`
    + abschn("Für alle", (alleStufen ? `<div class="ab-f"><label>Schwierigkeit</label><div class="ab-seg am-voll" data-mstufe>${STUFEN.map(([v, n]) => `<button data-v="${v}" class="${gleicheStufe && st0.passt && st0.v === v ? "an" : ""}">${n}</button>`).join("")}</div></div>` : "")
      + (() => { const { G } = AB.menue.ordne(bs[0].typ, gemein), W = menueBreite(box); return AB.menue.GRUPPEN.flatMap(([g]) => G[g]).map((f, i) => menueFeld(f, prox, "g" + i, W)).join(""); })())
    + `</div><div class="ab-eig-fuss">${nW ? `<button class="knopf ab-fuss-haupt" data-p="mwuerfel" data-tip="Neu würfeln (R)">${IC.wuerfel}${nW} neu würfeln</button>` : "<span></span>"}<button class="ab-ik" data-p="mweg" data-tip="Alle löschen (Entf)">${IC.muell}</button></div>`;
  box.dataset.fuer = ""; delete box.dataset.sig; ansicht = null; box.classList.remove("am-offen");
  bindeFelder(box, prox, false); a4Knopf();
  box.onchange = null;
  box.onclick = e => {
    const p = e.target.closest("[data-p]")?.dataset.p;
    if (p === "abwahl") { mehrAus(); panelZeigen(); return; }
    if (p === "mwuerfel") { alleWuerfeln(new Set(bs.map(b => b.id))); return; }
    if (p === "mweg") { entferneMehr(); return; }
    const bt = e.target.closest("button"); if (!bt) return;
    if (bt.closest("[data-mstufe]")) { merken(); const v = bt.dataset.v; for (const b of bs) { const def = B[b.typ]; const vorher = klon(b); stufeSetzen(b, v); delete b.buch; def.gen?.(b); AB.anwAbgleich(b, vorher); } geaendert(true); }
    else if (bt.closest("[data-mbreite]")) { merken(); const v = +bt.dataset.v; let zu = 0; for (const b of bs) { const fm = minBruch(b); b.bf = Math.max(v, fm); delete b.br; if (v < fm) zu++; } if (zu) meldung(zu + (zu === 1 ? " Baustein geht" : " Bausteine gehen") + " nicht so schmal"); geaendert(true); }
    else if (bt.closest("[data-mgr]")) { merken(); const v = bt.dataset.v; for (const b of bs) { if (v === "0") delete b.fs; else { b.fs = Math.round(Math.max(.4, Math.min(2.6, (b.fs || 1) + (v === "+" ? 1 : -1) / ((doc.s.groesse || 15) * 2))) * 1000) / 1000; if (Math.abs(b.fs - 1) < .001) delete b.fs; } } geaendert(true); }
  };
}

/* Aufklappfenster am Menüband (bleibt offen, bis man daneben klickt) */
let popZuletzt = { key: "", t: 0 };
function bandPopup(knopf, key, render, binde, kl = "") {
  if (bandPop?.key === key) { bandPop.zu(); return; }
  if (popZuletzt.key === key && Date.now() - popZuletzt.t < 350) return;
  bandPop?.zu();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-bandpop " + kl;
  document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect();
  const richten = () => {
    pop.style.maxHeight = "";
    pop.style.overflowY = "";
    const mobilFarbe = innerWidth <= 640 && pop.classList.contains("ab-farbpop");
    const l = mobilFarbe ? Math.max(8, Math.round((innerWidth - pop.offsetWidth) / 2)) : Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.left));
    let t = r.bottom + 6;
    if (t + pop.offsetHeight > innerHeight - 8) t = Math.max(8, innerHeight - pop.offsetHeight - 8);
    if (tn()) { // Touch: unten kein Platz (Daumenleiste, Feld „Blatt“) → über dem Knopf öffnen, nie aus dem Bildschirm
      const drunter = innerHeight - r.bottom - 14;
      // Tablet: Knopf sitzt oben – das Fenster bleibt darunter und scrollt, statt Kopf und Leiste zu verdecken
      if (!istHandy() && drunter > 260) { t = r.bottom + 6; if (pop.offsetHeight > drunter) { pop.style.maxHeight = drunter + "px"; pop.style.overflowY = "auto"; } }
      const ph = Math.min(pop.offsetHeight, innerHeight - 16);
      if ((istHandy() || drunter <= 260) && r.bottom + 6 + ph > innerHeight - 8) { pop.style.maxHeight = ph + "px"; pop.style.overflowY = "auto"; t = Math.max(8, Math.min(r.top - 6, innerHeight - 8) - ph); }
    }
    pop.style.left = l + "px";
    pop.style.top = t + "px";
  };
  const neu = () => { pop.innerHTML = render(); binde?.(pop, richten); richten(); };
  neu();
  const aussen = e => { if (pop.contains(e.target) || e.target.closest(".ab-pop")) return; popZuletzt = { key, t: Date.now() }; zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); if (bandPop?.pop === pop) bandPop = null; $$(`[data-band="${key}"]`).forEach(b => b.classList.remove("offen")); };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  bandPop = { pop, key, neu: () => { neu(); $$(`[data-band="${key}"]`).forEach(b => b.classList.add("offen")); }, zu };
  knopf.classList.add("offen");
}
/* Klassenstufe des Blatts: 1–4 wie bisher (doc.s.klasse bleibt „1“–„4“); bei gemischter Klasse in der Planung zusätzlich deren Bereich
   („1/2“, doc.s.bereich – doc.s.klasse ist dann der kleinste Jahrgang); bei eingeschaltetem Halbjahr „1. Hj / 2. Hj“ (doc.s.hj = 1 | 2). */
function klasseFelder() {
  const s = doc.s, pk = AB.planKlasse?.(), bereich = s.bereich || pk?.bereich || "";
  const o = [["", "–"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ...(bereich ? [[bereich, bereich]] : [])];
  return [{ t: "wahl", k: "klasseWahl", l: "Klassenstufe", o, akt: () => s.bereich || s.klasse || "", std: "" },
    ...(AB.halbjahrAn?.() || s.hj ? [{ t: "wahl", k: "hjWahl", l: "Halbjahr", o: [["", "–"], ["1", "1. Hj"], ["2", "2. Hj"]], akt: () => s.hj ? String(s.hj) : "", std: "" }] : []),
    { t: "an", k: "jgMarke", l: "Punkte im Kopf", standard: true, wenn: x => !!x.jg }];
}
function klasseSetzen(v) {
  const s = doc.s, l = AB.stufenVon(v);
  if (l.length > 1) { s.bereich = v; if (!l.includes(+s.klasse)) { s.klasse = String(l[0]); if (AB.KLASSE_BLATT?.[s.klasse]) { Object.assign(s, AB.KLASSE_BLATT[s.klasse]); AB.setzeLinEigen(s); } } return; }
  delete s.bereich; s.klasse = v;
  if (AB.KLASSE_BLATT?.[v]) { Object.assign(s, AB.KLASSE_BLATT[v]); AB.setzeLinEigen(s); }
}
/* „Für wen“ (optional): Klasse 3a, differenziert oder ein Kind – nur für Ordnung und Dateinamen, steht nicht auf dem Blatt */
const FUER_FELDER = [
  { t: "text", k: "fuerKl", l: "Für Klasse (optional)", platzhalter: "z. B. 3a" },
  { t: "wahl", k: "fuerArt", l: "Für", o: [["", "Alle"], ["diff", "Differenziert"], ["kind", "Ein Kind"]], std: "" },
  { t: "text", k: "fuerZus", l: "Stufe", platzhalter: "z. B. leicht (frei lassen geht auch)", wenn: s => s.fuerArt === "diff" },
  { t: "text", k: "fuerZus", l: "Name des Kindes", platzhalter: "Vorname", wenn: s => s.fuerArt === "kind" }];
let sprOffen = null; /* null: offen, solange eine Sprache gewählt ist */
function bandAktion(a, el) {
  const s = doc.s;
  const setzeS = (k, v) => { merken(); s[k] = v; geaendert(true); };
  if (a === "groesse") return bandPopup(el, a, () => `<div class="ab-felder">${felder([{ t: "zahl", k: "groesse", l: "Schriftgröße (pt)", min: 9, max: 28, step: .5 }], s, "s", "pg")}</div>`, pop => bindeFelder(pop, s, false), "ab-grpop");
  if (a === "klasse") return bandPopup(el, a, () => {
    const n = s.klasse && AB.klassenVorgabe ? doc.bs.filter(b => AB.klassenVorgabe(b.typ, s.klasse, s.hj)).length : 0;
    return `<div class="ab-felder">${felder([...klasseFelder(), ...FUER_FELDER], s, "s", "pk")}
      ${n ? `<div class="ab-frage"><p>${n === 1 ? "Ein Baustein" : n + " Bausteine"} auf dem Blatt ${n === 1 ? "hat" : "haben"} Vorgaben für Klasse ${s.klasse}${s.hj ? ", " + s.hj + ". Hj" : ""}. Sollen ${n === 1 ? "er" : "sie"} angepasst werden?</p><button class="knopf ab-fass-los" data-a="klasseAlle">Aufgaben anpassen</button></div>` : ""}</div>`;
  }, pop => bindeFelder(pop, s, false), "ab-klassepop");
  if (a === "blatt") return bandPopup(el, a, () => {
    const F = (l, p) => felder(l, s, "s", p);
    return `<div class="ab-felder ab-blattpop-in">
      <section><h5>Format</h5><div class="ab-kacheln">${[["hoch", IC.hochf, "Hochformat"], ["quer", IC.querf, "Querformat"]].map(([v, ic, n]) => `<button data-format="${v}" class="${(s.format || "hoch") === v ? "an" : ""}">${ic}<span>${n}</span></button>`).join("")}</div>
        <div class="ab-seg ab-papier">${["a2", "a3", "a4", "a5"].map(v => `<button data-papier="${v}" class="${(s.papier || "a4") === v ? "an" : ""}">${v.toUpperCase()}</button>`).join("")}</div>
        ${s.papier ? F([{ t: "an", k: "mitskal", l: "Inhalt mitskalieren" }], "pbp") : ""}</section>
      <section><h5>Kopf</h5>${F([{ t: "an", k: "kopfAn", l: "Kopf anzeigen", standard: true }, { t: "text", k: "titel", l: "Überschrift", platzhalter: "Überschrift", wenn: s => s.kopfAn !== false }, { t: "mehr", k: "kopf", wenn: s => s.kopfAn !== false, o: [["name", "Name"], ["datum", "Datum"], ["klasse", "Klasse"], ["nr", "Nr."]] }, { t: "an", k: "kopfLinie", l: "Trennlinie unter dem Kopf", standard: true, wenn: s => s.kopfAn !== false }], "pbk")}</section>
      <section><h5>Seite</h5>${F([{ t: "farbe", k: "bg", l: "Blattfarbe", titel: "Blatt-Hintergrund", standard: "", standardLabel: "Ohne Farbe (Weiß)", vorschau: () => "#FFFFFF", kontrastGegen: "#16202B", namen: { "": "Weiß" } }, { t: "zahl", k: "rand", l: "Seitenrand (mm)", min: 6, max: 30, std: 14 }, { t: "an", k: "nummern", l: "Aufgaben nummerieren", standard: true }, { t: "an", k: "bqAus", l: "Bildquellen anzeigen", um: true }], "pbs")}
        <div class="ab-f"><label>Seitenzahlen</label><div class="ab-seg" data-sz>${[["", "Aus"], ["l", "Links"], ["m", "Mitte"], ["r", "Rechts"]].map(([v, n]) => `<button data-v="${v}" class="${(v ? s.seitenzahl && (s.szPos || "m") === v : !s.seitenzahl) ? "an" : ""}">${n}</button>`).join("")}</div></div></section>
      <section><h5>Abheften</h5>${F([{ t: "an", k: "loch", l: "Lochrand" }, ...(s.loch ? [{ t: "wahl", k: "lochSeite", l: "Lochung", o: [["links", "Links"], ["oben", "Oben"]], std: "links" }, { t: "zahl", k: "heft", l: "Breite (mm)", min: 18, max: 40, std: 25 }, { t: "an", k: "duplex", l: "Beidseitig drucken" }] : [])], "pbh")}</section></div>`;
  }, pop => { bindeFelder(pop, s, false); pop.onclick = e => {
    const f = e.target.closest("[data-format]"); if (f) { if ((s.format || "hoch") !== f.dataset.format) setzeS("format", f.dataset.format); return; }
    const g = e.target.closest("[data-papier]"); if (g) { const v = g.dataset.papier; if ((s.papier || "a4") !== v) { merken(); if (v === "a4") { delete s.papier; delete s.mitskal; } else s.papier = v; geaendert(true); } return; }
    const z = e.target.closest("[data-sz] button"); if (z) { merken(); const v = z.dataset.v; s.seitenzahl = !!v; if (v) s.szPos = v; geaendert(true); }
  }; }, "ab-blattpop");
  if (a === "lesehilfe") return bandPopup(el, a, () => `<div class="ab-lh-vorschau">${lhVorschau()}</div><div class="ab-felder">${felder([
      { t: "mehr", k: "lh", l: "Silben", o: [["boegen", "Silbenbögen"], ["farbe", "Silben farbig"], ["trenn", "Silbenpunkte"]] },
      ...(s.lh?.boegen || s.lh?.farbe || s.lh?.trenn ? [{ t: "wahl", k: "lhAb", l: "Erst ab Wörtern mit", o: [["1", "1 Silbe"], ["2", "2 Silben"], ["3", "3 Silben"]], std: "2" }] : []),
      { t: "wahl", k: "lhVokale", l: "Vokale", o: [["aus", "Aus"], ["punkt", "Punkt"], ["rot", "Rot"], ["rotblau", "Rot/blau"]], std: "aus" },
      { t: "mehr", k: "lh", l: "Gilt auch für", o: [["anw", "Aufgabenstellungen"]] },
      { t: "an", k: "lhSeiten", l: "Zusätzlich als eigene Seiten (vorne ohne, hinten mit Lesehilfe)" }], s, "s", "pl")}
      <button class="ab-link" data-a="lhKopie">Mit Lesehilfe als neues Blatt anlegen</button></div>
      <div class="ab-spr ${(sprOffen ?? !!s.sprache) ? "offen" : ""}"><button class="ab-spr-kopf" data-sprauf>${IC.pfeil}<span>Sprache der Aufgabenstellungen</span><span class="ab-spr-akt">${s.sprache && AB.SP?.[s.sprache] ? AB.flagge(s.sprache) + esc(AB.SP[s.sprache].n.replace(/ \(.*\)/, "")) : AB.flagge("de") + "Deutsch"}</span></button>
      <div class="ab-spr-inhalt"><div class="ab-spr-liste">${[["", "Nur Deutsch", "Ohne Übersetzung"], ...AB.SPRACHEN.map(([c2, n, e2]) => [c2, n, e2])].map(([c2, n, e2]) => `<button data-spr="${c2}" class="${(s.sprache || "") === c2 ? "an" : ""}${c2 ? "" : " ab-spr-aus"}">${AB.flagge(c2 || "de")}<span class="ab-spr-n">${esc(n)}<span class="ab-spr-e">${esc(e2)}</span></span></button>`).join("")}</div>
      ${s.sprache ? `<div class="ab-felder">${felder([{ t: "an", k: "spracheNur", l: "Nur Übersetzung (ohne Deutsch)" }], s, "s", "spa")}</div>` : ""}</div></div>`,
    pop => { bindeFelder(pop, s, false); if (pop.dataset.lhKlick) return; pop.dataset.lhKlick = "1"; /* neu() bindet erneut – Klick nur einmal anhängen */ pop.addEventListener("click", e => {
      if (e.target.closest("[data-lhweg]")) { merken(); s.lh = {}; delete s.lhAb; delete s.lhSeiten; s.lhVokale = "aus"; delete s.sprache; delete s.spracheNur; delete s.spracheArt; geaendert(true); bandPop?.neu?.(); return; }
      if (e.target.closest("[data-sprauf]")) { sprOffen = !pop.querySelector(".ab-spr").classList.toggle("offen") ? false : true; return; }
      const k = e.target.closest("[data-spr]"); if (!k) return; merken(); /* zweiter Klick auf die gewählte Sprache schaltet sie wieder aus */ if (k.dataset.spr && k.dataset.spr !== s.sprache) s.sprache = k.dataset.spr; else delete s.sprache; sprOffen = true; Promise.resolve(AB.sprachenBereit(doc)).catch(() => {}).then(() => { geaendert(true); bandPop?.neu?.(); }); }); }, "ab-lhpop");
  if (a === "export") return bandPopup(el, a, () => `<div class="ab-exp-art">${[["blatt", "Arbeitsblatt"], ["beide", "Mit Lösungen"], ["loes", "Nur Lösungen"]].map(([v, n]) => `<button data-art="${v}" class="${expArt === v ? "an" : ""}">${n}</button>`).join("")}</div>${doppeltWahl()}
      <button data-ex="pdf">${IC.pdf}<span>PDF<small>zum Drucken und Verschicken</small></span></button>
      <button data-ex="word">${IC.word}<span>Word<small>zum Weiterbearbeiten${s.doppelt && AB.doppeltGeht(s) ? ", ohne Verdoppeln" : ""}</small></span></button>
      <button data-ex="druck">${IC.druck}<span>Drucken<small>Strg+P</small></span></button><hr>
      ${document.body.classList.contains("nur-ab") ? "" : `<button data-ex="tafel">${svgP("M3 4h18v12H3zM8 20l4-4 4 4")}<span>An die Tafel<small>${selBaustein() && !B[selBaustein().typ]?.umbruch ? "die gewählte Aufgabe" : "das ganze Blatt"} im Tafeltool</small></span></button>`}
      <button data-ex="teilen">${IC.teilen}<span>Link teilen</span></button>
      <button data-ex="sichern">${IC.sichern}<span>Als Datei sichern</span></button>
      <button data-ex="vorlage">${IC.vorlage}<span>Als Vorlage speichern</span></button>`,
    pop => pop.onclick = e => {
      const ar = e.target.closest("[data-art]"); if (ar) { expArt = ar.dataset.art; lsSet("abExpArt", expArt); bandPop?.neu(); return; }
      if (doppeltKlick(e)) { bandPop?.neu(); return; }
      const x = e.target.closest("[data-ex]")?.dataset.ex; if (!x) return; bandPop?.zu();
      if (x === "pdf" || x === "word") exportieren(x, expArt); else if (x === "druck") drucken(expArt);
      else if (x === "tafel") zurTafel();
      else if (x === "teilen") teilen(); else if (x === "sichern") sichern(); else if (x === "vorlage") blattAlsVorlage();
    }, "ab-exppop");
  if (a.startsWith("fassung:")) return fassungWechseln(a.slice(8));
  if (a.startsWith("jg:")) return jgWechseln(a.slice(3));
  if (a === "jahrgaenge") { jgAnlegen(jgListe().map(String)).then(id => { meldung("Blätter je Jahrgang angelegt"); const n = jgGeschwister()[jgListe()[0]] || id; if (n) location.hash = "#/arbeitsblatt/" + n; }); return; }
  if (a === "schrift") bandPopup(el, a, () => Object.entries(FAM_NAME).map(([k, n]) => `<button data-v="${k}" class="${(selBaustein()?.fam || s.schrift) === k ? "an" : ""}" style="font-family:${AB.FAM[k]},Andika;font-weight:400;font-size:17px">${esc(n)}</button>`).join(""),
    pop => pop.onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; bandPop?.zu(); const bs = selBaustein(); if (bs) { merken(); if (b.dataset.v === s.schrift) delete bs.fam; else bs.fam = b.dataset.v; geaendert(true); } else setzeS("schrift", b.dataset.v); }, "ab-schriftpop");
  else if (a === "hintergrund") {
    bandPopup(el, a, () => "", (pop, richten) => {
      AB.farbPicker(pop, {
        titel: "Blatt-Hintergrund",
        wert: s.bg || "#FFFFFF",
        standard: "",
        standardLabel: "Ohne Farbe (Weiß)",
        kontrastGegen: "#16202B",
        wahl: (val, meta) => {
          const norm = AB.farbeNorm(val);
          merken();
          if (!norm || norm === "#FFFFFF") delete s.bg; else s.bg = norm;
          geaendert(true);
          if (!meta?.spalteErsetzt) bandPop?.zu();
        },
        geaendert: richten,
        hinweis: meldung,
      });
    }, "ab-farbpop");
  }
  else if (a === "farbe") {
    if (!formatZiele()) return;
    const st = formatStatus() || {};
    bandPopup(el, a, () => "", (pop, richten) => {
      AB.farbPicker(pop, {
        titel: "Textfarbe",
        wert: st.farbe || "#16202B",
        standard: "",
        standardLabel: "Automatisch",
        kontrastGegen: s.bg || "#FFFFFF",
        wahlBehalten: true,
        extra: { label: "Formatierung entfernen", ic: IC.leeren, klick: () => { bandPop?.zu(); formatAnwenden("weg"); } },
        wahl: (val, meta) => { if (!meta?.spalteErsetzt) bandPop?.zu(); formatAnwenden("farbe", val); },
        geaendert: richten,
        hinweis: meldung,
      });
    }, "ab-farbpop");
  }
  else if (a.startsWith("gr:")) { const b = selBaustein(); if (!b) return; const cur = (s.groesse || 15) * (b.fs || 1), neu = Math.max(6, Math.min(40, cur + (a.endsWith("+") ? .5 : -.5))); merken(); b.fs = Math.round(neu / (s.groesse || 15) * 1000) / 1000; if (Math.abs(b.fs - 1) < .001) delete b.fs; geaendert(true); }
  else if (a === "lineatur") bandPopup(el, a, () => `<div class="ab-felder">${felder([{ t: "lin", k: "lin", ohneBlatt: true }, { t: "wahl", k: "haus", l: "Schreibhaus am Zeilenanfang", o: [["", "Bei Lineatur 1 (Klasse 1)"], ["an", "Immer"], ["aus", "Aus"]], std: "" }, { t: "wahl", k: "band", l: "Mittelband", o: [["", "Farbig"], ["aus", "Ohne Farbe"]], std: "" }, ...linMassFelder(doc.s)], doc.s, "s", "lp")}</div>`, pop => bindeFelder(pop, doc.s, false), "ab-linbandpop");
  else if (a === "breite") { const A = auswahlFelder(); if (!A) return; bandPopup(el, a, () => `<div class="ab-felder">${felder([{ t: "breite" }], A.d, "b", "bb")}</div>`, pop => bindeFelder(pop, A.d, true), "ab-breitepop"); }
  else if (a === "symbole") { const A = auswahlFelder(); if (!A) return; bandPopup(el, a, () => symRaster(A.d), pop => bindeFelder(pop, A.d, true), "ab-sympop"); }
  else if (a.startsWith("fach:")) {
    const f = themenFaecher().get(a.slice(5)); if (!f) return;
    katPopup(el, f.themen.map(t => [t.themaName, t.eintraege.map((e, i) => e.nurSammlung ? null : [t.fach + "|" + t.thema + "|" + i, e.name]).filter(Boolean)]).filter(x => x[1].length), "", id => { const b = presetBaustein(id); if (b) einfuegen(b); }, { links: true });
  }
  else if (a.startsWith("kat:")) {
    const k = a.slice(4), n = KAT.find(x => x[0] === k)?.[1] || "";
    const ds = Object.values(B).filter(d => d.kat === k && !d.versteckt && !d.gestrichen), gr = unterGruppen(k, ds);
    if (gr) katPopup(el, gr.map(([g, el]) => [g, el.map(d => [d.typ, d.name])]), "", typ => einfuegen(neuerBaustein(typ)), { links: true });
    else katPopup(el, [[n, ds.map(d => [d.typ, d.name])]], "", typ => einfuegen(neuerBaustein(typ)), { flach: true, links: true });
  }
  else if (a === "fassungen") {
    const mit = doc.bs.filter(b => B[b.typ]?.stufen).length, wahlF = new Set(["leicht", "mittel", "knifflig"]);
    const ST = [["leicht", 1, "Leicht"], ["mittel", 2, "Mittel"], ["knifflig", 3, "Knifflig"]];
    bandPopup(el, a, () => mit ? `<div class="ab-fass">${ST.map(([v, n, l]) => `<button class="ab-fass-z ${wahlF.has(v) ? "an" : ""}" data-v="${v}"><i></i><span class="ab-fass-st">${"★".repeat(n)}</span>${l}</button>`).join("")}
        <div class="ab-fass-info">${mit} von ${doc.bs.length} Bausteinen passen sich an</div><button class="knopf ab-fass-los" ${wahlF.size ? "" : "disabled"}>${wahlF.size === 1 ? "Blatt" : wahlF.size + " Blätter"} erstellen</button></div>`
      : `<div class="ab-fass"><div class="ab-fass-info">Auf diesem Blatt hat kein Baustein Schwierigkeitsstufen.</div></div>`,
      pop => pop.onclick = async e => {
        const z = e.target.closest(".ab-fass-z"); if (z) { wahlF.has(z.dataset.v) ? wahlF.delete(z.dataset.v) : wahlF.add(z.dataset.v); bandPop?.neu(); return; }
        if (!e.target.closest(".ab-fass-los") || !wahlF.size) return;
        bandPop?.zu(); const n = await fassungen(ST.map(x => x[0]).filter(v => wahlF.has(v))); meldung(n === 1 ? "Fassung angelegt" : n + " Fassungen angelegt"); dateiZeigen("blaetter");
      }, "ab-fasspop");
  }
  else if (a === "pdf") ausgabeMenue(el, art => exportieren("pdf", art));
  else if (a === "word") ausgabeMenue(el, art => exportieren("word", art));
  else if (a === "druck") ausgabeMenue(el, drucken);
  else if (a === "meine") katPopup(el, [["Meine Bausteine", ABSpeicher.eigene("baustein").map(e => [e.id, e.name])]], "", id => einfuegen(ausInfo({ eigen: id })), { flach: true, links: true });
  else if (a === "alles") allesMarkieren();
  else if (a === "mehrfach") { mehrModus = !mehrModus; el.classList.toggle("an", mehrModus); if (!mehrModus) mehrAus(); else if (!istHandy()) meldung("Antippen markiert mehrere"); }
  else if (a === "loes") { zeigeLoes = !zeigeLoes; leisteZustand(); zeichne(); }
  else if (a === "seitenzahl") bandPopup(el, a, () => `<div class="ab-haus-reihe" style="border:0;margin:0">${[["", "Aus"], ["l", "Links"], ["m", "Mitte"], ["r", "Rechts"]].map(([v, n]) => `<button data-sz="${v}" class="${(v ? s.seitenzahl && (s.szPos || "m") === v : !s.seitenzahl) ? "an" : ""}">${n}</button>`).join("")}</div>`, pop => pop.onclick = e => { const bt = e.target.closest("[data-sz]"); if (!bt) return; merken(); const v = bt.dataset.sz; s.seitenzahl = !!v; if (v) s.szPos = v; geaendert(true); bandPop?.neu(); });
  else if (a === "nummern" || a === "loch") setzeS(a, !s[a]);
  else if (a.startsWith("format:")) setzeS("format", a.slice(7));
  else if (a === "bib") { if (istHandy()) bandAuf = false; bibUmschalten(); baueBand(); }
  else if (a === "optionen") eigUmschalten();
  else if (a === "echt") echtUmschalten();
  else if (a === "kalib") kalibrieren(() => echtUmschalten(true));
  else if (a.startsWith("zoom:")) {
    echt = false;
    const v = a.slice(5), jetzt = kBerechnen() / MM_PX;
    zoom = v === "+" ? Math.min(3, Math.round(jetzt * 10 + 1) / 10) : v === "-" ? Math.max(.4, Math.round(jetzt * 10 - 1) / 10) : +v;
    lsSet("abZoom", zoom); zeichne(); baueBand();
  }
}
/* Differenzierte Fassungen: jede Stufe als eigenes Blatt im selben Ordner */
async function fassungen(stufen) {
  const basis = (doc.name || "Arbeitsblatt").replace(/\s*\((leicht|mittel|knifflig)\)$/i, ""), ordner = (doc.s.ordner || "").trim() || basis;
  const NAME = { leicht: "leicht", mittel: "mittel", knifflig: "knifflig" }, NIV = { leicht: 1, mittel: 2, knifflig: 3 };
  for (const v of stufen) {
    const n = JSON.parse(JSON.stringify(doc)); delete n.id; delete n.quelle;
    n.name = `${basis} (${NAME[v]})`; n.s.ordner = ordner; n.s.fassung = v;
    for (const b of n.bs) {
      const def = B[b.typ]; b.id = uid();
      if (!def?.stufen?.[v]) continue;
      stufeSetzen(b, v); b.niveau = NIV[v]; delete b.tx;
      def.gen?.(b);
    }
    await ABSpeicher.neu(n);
  }
  if (!(doc.s.ordner || "").trim()) { doc.s.ordner = ordner; ABSpeicher.speichere(doc); }
  ABSpeicher.setze(doc.id);
  return stufen.length;
}
/* Blätter-Auswahl am Namen */
function blaetterMenue(knopf) {
  const zuletzt = ABSpeicher.liste().filter(d => d.id !== doc.id).sort((a, b) => (b.geoeffnet || b.geaendert || 0) - (a.geoeffnet || a.geaendert || 0)).slice(0, 8);
  bandPopup(knopf, "blaetter", () => (zuletzt.length ? `<div class="ab-pop-titel">Zuletzt geöffnet</div>` + zuletzt.map(d => `<button data-id="${esc(d.id)}">${esc(d.name || "Arbeitsblatt")}<small>${datum(d.geoeffnet || d.geaendert)}</small></button>`).join("") + `<hr>` : "")
    + `<button data-seite="blaetter">${IC.ordner}Alle Blätter</button><button data-seite="neu">${IC.plus}Neues Blatt</button><button data-seite="bausteine">${IC.kategorie}Baustein-Verzeichnis</button><button data-seite="info">${IC.info}Informationen</button>`
    + (beruehrung() || istSchmal() ? `<hr>${touchSchalterHtml()}` : ""),
    pop => pop.onclick = e => { const b = e.target.closest("button"); if (!b) return; bandPop?.zu(); if (b.dataset.id) location.hash = "#/arbeitsblatt/" + b.dataset.id; else if (b.dataset.akt === "laden") laden(); else if (b.dataset.akt === "sichern") sichern(); else if (b.dataset.akt === "touch") touchUmschalten(); else dateiZeigen(b.dataset.seite); }, "ab-blaetterpop");
}
/* ---------- Touch-Bedienung: Schalter, Daumenleiste (Handy), Menü „Mehr“ ---------- */
const touchSchalterHtml = () => `<button data-akt="touch" class="ab-touch-schalter ${touchNeu ? "an" : ""}"><i></i>Neue Touch-Bedienung</button>`;
function touchUmschalten() {
  touchNeu = !touchNeu; lsSet("abTouchNeu", touchNeu);
  if (zoomVorTn !== null) { zoom = zoomVorTn; zoomVorTn = null; }
  bibAuf = eigAuf = bandAuf = eigVoll = false;
  viewport(mobilGeraet()); layoutKlassen(); baueKopf(); zeigeEig(); zeichne(); baueDaumen();
  meldung(touchNeu ? "Neue Touch-Bedienung an" : "Alte Bedienung");
}
function baueDaumen() {
  const n = $("#abDaumen"); if (!n) return;
  const k = (a, ic, t, an) => `<button data-dm="${a}" class="${an ? "an" : ""}">${ic}<span>${t}</span></button>`;
  n.innerHTML = k("bib", IC.plus, "Baustein", bibAuf) + k("blatt", IC.blatt, "Blatt", bandAuf) + k("loes", IC.auge, "Lösung", zeigeLoes) + k("mehr", IC.mehrP, "Mehr");
}
function daumenAktion(a, el) {
  if (a === "bib") { bandAuf = false; bibUmschalten(); }
  else if (a === "blatt") { bandPop?.zu(); bandAuf = !bandAuf; if (bandAuf) { bibAuf = false; menueT = Date.now(); } layoutKlassen(); baueBand(); }
  else if (a === "loes") { zeigeLoes = !zeigeLoes; leisteZustand(); zeichne(); }
  else if (a === "mehr") mehrMenue(el);
}
function mehrMenue(knopf) {
  bandAuf = false; layoutKlassen();
  bandPopup(knopf, "mehr", () => `<button data-m="vor">${IC.vor}Wiederholen</button><button data-m="wuerfel">${IC.wuerfel}Alle Aufgaben neu würfeln</button>
      <hr><button data-m="blaetter">${IC.ordner}Alle Blätter</button><button data-m="neu">${IC.plus}Neues Blatt</button><button data-m="bausteine">${IC.kategorie}Baustein-Verzeichnis</button>
      <hr>${touchSchalterHtml()}${document.body.classList.contains("nur-ab") ? "" : `<button data-m="zu">${IC.zu}Arbeitsblatt schließen</button>`}`,
    pop => pop.onclick = e => {
      const b = e.target.closest("button"); if (!b) return; bandPop?.zu();
      const m = b.dataset.m;
      if (b.dataset.akt === "touch") touchUmschalten();
      else if (m === "vor") vor(); else if (m === "wuerfel") alleWuerfeln();
      else if (m === "blaetter" || m === "neu" || m === "bausteine") dateiZeigen(m);
      else if (m === "laden") laden(); else if (m === "sichern") sichern();
      else if (m === "zu") window.abSchliessen();
    }, "ab-blaetterpop ab-mehrpop");
}
const datum = t => t ? new Date(t).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: "numeric" }) : "";

/* ---------- Baustein-Verzeichnis: ausblenden (nur dort wieder einblenden) und endgültig löschen (nur dort) ---------- */
let bbZ = lsGet("abBausteine", { aus: [], weg: [] });
bbZ.buecher ||= []; bbZ.buecherAn ||= [];
AB.buecherAus = () => bbZ.buecher;
AB.buecherAn = () => bbZ.buecherAn;
/* ganzes Buch (oder Heft einer Reihe, „bmleh:Waldfibel“) aus- bzw. einblenden; Bücher mit standardAus merken sich das Einblenden */
function buchSetze(id, an) {
  bbZ.buecher = bbZ.buecher.filter(x => x !== id); bbZ.buecherAn = bbZ.buecherAn.filter(x => x !== id);
  if (AB.quelleStandardAus?.(id)) { if (an) bbZ.buecherAn.push(id); } else if (!an) bbZ.buecher.push(id);
  bbSpeichern(); AB.sammlungLeeren?.(); bsVorschauCache?.clear?.();
}
const bbSpeichern = () => lsSet("abBausteine", bbZ);
const bbAus = t => bbZ.aus.includes(t) || bbZ.weg.includes(t);
const bbWeg = t => bbZ.weg.includes(t);
AB.bausteinAus = bbAus;
function bbSetze(t, status) { // "an" | "aus" | "weg"
  bbZ.aus = bbZ.aus.filter(x => x !== t); bbZ.weg = bbZ.weg.filter(x => x !== t);
  if (status === "aus") bbZ.aus.push(t); else if (status === "weg") bbZ.weg.push(t);
  bbSpeichern(); AB.sammlungLeeren?.();
}
/* Rechtsklick auf einen Baustein in der Bibliothek: erst nur ausblenden */
function bibMenue(ev, el) {
  const typ = el.dataset.typ; if (!typ || el.classList.contains("ab-schnell-el")) return;
  if (el.dataset.eigen) { return kopfMenueEigen(ev, el); }
  const nk = nameKeyVon(el);
  const rec = el.dataset.samml ? sammlRec(el.dataset.samml) : recVon({ neu: typ, preset: el.dataset.preset, vor: el.dataset.vor, el }), einfach = !el.dataset.preset && !el.dataset.vor;
  ev.preventDefault(); $(".ab-pop")?.remove();
  if (el.dataset.fmt) return formatMenue(ev, el, rec);
  const pop = document.createElement("div"); pop.className = "ab-pop ab-kmenue";
  pop.innerHTML = `<div class="ab-km-liste">` + (rec ? `<button data-bm="fav">${svgP(RAIL_EXTRA.fav[1])}<span>${istFav(rec) ? "Aus Favoriten entfernen" : "Zu Favoriten"}</span></button>` : "") + (nk ? `<button data-bm="umb">${FMT_STIFT}<span>Umbenennen</span></button>` : "") + (nk && abNamen[nk] ? `<button data-bm="umb0">${svgP("M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4")}<span>Ursprünglicher Name</span></button>` : "") + (einfach ? `<button data-bm="aus">${IC.augeZu}<span>Ausblenden</span></button><button data-bm="verz">${IC.kategorie}<span>Baustein-Verzeichnis öffnen</span></button>` : "") + `</div>`;
  document.body.appendChild(pop);
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, ev.clientX)) + "px"; pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, ev.clientY)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); }, taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => { const a = e.target.closest("[data-bm]")?.dataset.bm; if (!a) return; zu();
    if (a === "umb") return umbenennen(el);
    if (a === "umb0") { delete abNamen[nk]; namenNeu(); return; }
    if (a === "fav") { favUmschalten(rec); meldung(istFav(rec) ? `„${rec.name}“ bei den Favoriten` : `„${rec.name}“ aus den Favoriten entfernt`); return; }
    if (a === "aus") { bbSetze(typ, "aus"); baueBib(); meldung(`„${B[typ]?.name || typ}“ ausgeblendet – im Baustein-Verzeichnis wieder einblendbar`); } else dateiZeigen("bausteine"); };
}
function kopfMenueEigen(ev, el) {
  ev.preventDefault(); $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-kmenue";
  pop.innerHTML = `<div class="ab-km-liste"><button data-bm="umb">${FMT_STIFT}<span>Umbenennen</span></button></div>`;
  document.body.appendChild(pop);
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, ev.clientX)) + "px"; pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, ev.clientY)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
  pop.onclick = e => { if (e.target.closest("[data-bm]")) { zu(); umbenennen(el); } };
}
/* Rechtsklick auf ein eigenes Format: bearbeiten, duplizieren, ausblenden (Löschen nur im Verzeichnis) */
function formatMenue(ev, el, rec) {
  const id = el.dataset.fmt, f = AB.formatHolen?.(id); if (!f) return;
  const pop = document.createElement("div"); pop.className = "ab-pop ab-kmenue";
  pop.innerHTML = `<div class="ab-km-liste">${rec ? `<button data-bm="fav">${svgP(RAIL_EXTRA.fav[1])}<span>${istFav(rec) ? "Aus Favoriten entfernen" : "Zu Favoriten"}</span></button>` : ""}<button data-bm="fmtUmb">${FMT_STIFT}<span>Umbenennen</span></button><button data-bm="fmtEdit">${IC.stift || FMT_STIFT}<span>Im Designer bearbeiten</span></button><button data-bm="fmtDupl">${IC.kopie || satzIc}<span>Duplizieren</span></button><button data-bm="fmtAus">${IC.augeZu}<span>Ausblenden</span></button></div>`;
  document.body.appendChild(pop);
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, ev.clientX)) + "px"; pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, ev.clientY)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); }, taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = async e => { const a = e.target.closest("[data-bm]")?.dataset.bm; if (!a) return; zu();
    if (a === "fav") { favUmschalten(rec); return; }
    if (a === "fmtUmb") return umbenennen(el);
    if (a === "fmtEdit") return formatOeffnen(f);
    if (a === "fmtDupl") { const k = JSON.parse(JSON.stringify(f)); k.id = uid(); k.v = 1; k.name = (f.name || "Format") + " (Kopie)"; await ABSpeicher.eigenesSpeichern(k); baueBib(); meldung(`„${k.name}“ angelegt`); return; }
    if (a === "fmtAus") { await ABSpeicher.eigenesSpeichern({ ...f, aus: true }); bsVorschauCache?.clear?.(); baueBib(); meldung(`„${f.name}“ ausgeblendet – im Baustein-Verzeichnis unter „Eigene Formate“ wieder einblendbar`); }
  };
}
/* Designer öffnen (erst beim ersten Mal laden) */
async function formatOeffnen(fmt) {
  if (!window.ABDesigner) {
    if (!document.querySelector('link[href="css/designer.css"]')) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "css/designer.css"; document.head.appendChild(l); }
    await app.ladeSkript("js/blatt/designer.js");
  }
  window.ABDesigner?.oeffnen(fmt || null);
}
/* Verzeichnis: eigene Formate ein-/ausblenden, bearbeiten, endgültig löschen */
function formateIn(h) {
  const alle = (ABSpeicher.eigene("format") || []).slice().sort((a, b) => (a.name || "").localeCompare(b.name || "", "de"));
  const fachName = k => (KAT.find(x => x[0] === k) || [k, k])[1];
  const karte = f => `<div class="ab-bbk ${f.aus ? "aus" : "an"}" data-fmt="${esc(f.id)}"><span class="ab-bbk-ic">${FMT_STIFT}</span><span class="ab-bbk-name"><b>${esc(f.name || "Ohne Namen")}</b><small>${esc(fachName(f.fach || "text"))}${f.bereich ? " · " + esc(f.bereich) : ""}</small></span>
    <span class="ab-bbk-wz"><button data-bbfmt="edit" class="ab-bbk-auge" data-tip="Im Designer bearbeiten">${FMT_STIFT}</button><button data-bbfmt="${f.aus ? "an" : "aus"}" class="ab-bbk-auge ${f.aus ? "" : "an"}" data-tip="${f.aus ? "Einblenden" : "Ausblenden"}">${f.aus ? IC.augeZu : IC.auge}</button><button data-bbfmt="weg" class="ab-bbk-muell" data-tip="Endgültig löschen">${IC.muell}</button></span></div>`;
  h.innerHTML = `<div class="ab-bb-titel"><h2>Baustein-Verzeichnis</h2>${ansSeg()}</div>
    ${alle.length ? `<section class="ab-bb-gruppe"><h3>Eigene Formate<span>${alle.length}</span></h3><div class="ab-bb-raster ab-bb-fmt">${alle.map(karte).join("")}</div></section>` : `<p class="ab-bb-leer">Noch keine eigenen Formate.</p>`}`;
  h.onclick = async e => {
    const an = e.target.closest("[data-bbans] button"); if (an) { bbAns = an.dataset.v; return bausteineIn(h); }
    const b = e.target.closest("[data-bbfmt]"), id = e.target.closest(".ab-bbk")?.dataset.fmt, f = id && AB.formatHolen(id); if (!b || !f) return;
    const a = b.dataset.bbfmt;
    if (a === "edit") return formatOeffnen(f);
    if (a === "weg") return eigenesWeg(f, "Format endgültig löschen?", () => { bsVorschauCache?.clear?.(); const sy = h.scrollTop; formateIn(h); baueBib(); h.scrollTop = sy; });
    else await ABSpeicher.eigenesSpeichern({ ...f, aus: a === "aus" || undefined });
    if (a === "an") delete AB.formatHolen(id).aus;
    bsVorschauCache?.clear?.(); const sy = h.scrollTop; formateIn(h); baueBib(); h.scrollTop = sy;
  };
}
let bbAns = "bausteine";
const ansSeg = () => `<div class="ab-seg ab-bb-ans" data-bbans>${[["bausteine", "Bausteine"], ["buecher", "Bücher"], ...(ABSpeicher.eigene("format")?.length ? [["formate", "Eigene Formate"]] : [])].map(([v, t]) => `<button data-v="${v}" class="${bbAns === v ? "an" : ""}">${t}</button>`).join("")}</div>`;
function bausteineIn(h) {
  if (bbAns === "buecher") return buecherIn(h);
  if (bbAns === "formate") return formateIn(h);
  const alle = Object.values(B).filter(d => !d.versteckt && !d.gestrichen && d.name), q = (bbQ || "").toLowerCase();
  const stat = d => bbWeg(d.typ) ? "weg" : bbAus(d.typ) ? "aus" : "an", n = { an: 0, aus: 0, weg: 0 }; alle.forEach(d => n[stat(d)]++);
  const treffer = d => (bbF === "alle" ? stat(d) !== "weg" : stat(d) === bbF) && (!q || (d.name + " " + (d.such || "")).toLowerCase().includes(q));
  const karte = d => { const st = stat(d), bq = AB.typBuchAus?.(d.typ) && AB.QUELLEN.find(x => x.id === AB.quelleVonTyp(d.typ)); return `<div class="ab-bbk ${st}${bq ? " buchaus" : ""}" data-typ="${esc(d.typ)}"${bq ? ` data-tip="Buch ausgeblendet: ${esc(bq.kurz)}"` : ""}><span class="ab-bbk-ic"><svg viewBox="0 0 24 24"><path d="${d.ic || "M5 5h14v14H5z"}"/></svg></span><b>${esc(d.name)}</b>
      <span class="ab-bbk-wz">${st === "weg" ? `<button data-bb="an" class="ab-bbk-knopf">Wiederherstellen</button>` : `<button data-bb="${st === "an" ? "aus" : "an"}" class="ab-bbk-auge ${st === "an" ? "an" : ""}" data-tip="${st === "an" ? "Ausblenden" : "Einblenden"}">${st === "an" ? IC.auge : IC.augeZu}</button>${st === "aus" ? `<button data-bb="weg" class="ab-bbk-muell" data-tip="Endgültig löschen">${IC.muell}</button>` : ""}`}</span></div>`; };
  const gruppen = nachReihe(KAT, x => x[0], ordnung().f).map(([k, nm]) => [k, nm, alle.filter(d => d.kat === k && treffer(d))]).filter(g => g[2].length);
  h.innerHTML = `<div class="ab-bb-titel"><h2>Baustein-Verzeichnis</h2>${ansSeg()}</div>
    <div class="ab-alle-leiste"><div class="ab-bib-suche">${IC.suche}<input type="search" id="abBbSuche" placeholder="Baustein suchen" value="${esc(bbQ || "")}"></div>
    <div class="ab-seg klein" data-bbf>${[["alle", "Alle"], ["an", `Sichtbar ${n.an}`], ["aus", `Ausgeblendet ${n.aus}`], ["weg", `Gelöscht ${n.weg}`]].map(([v, t]) => `<button data-v="${v}" class="${bbF === v ? "an" : ""}">${t}</button>`).join("")}</div>
    ${n.aus ? `<button class="ab-bbk-knopf" data-bb-alle="an">Alle einblenden</button>` : ""}</div>
    ${gruppen.length ? gruppen.map(([k, nm, ds]) => `<section class="ab-bb-gruppe"><h3>${nm}<span>${ds.length}</span></h3><div class="ab-bb-raster">${ds.map(karte).join("")}</div></section>`).join("") : `<p class="ab-bb-leer">Nichts gefunden.</p>`}`;
  const neu = () => { const sy = h.scrollTop; bausteineIn(h); baueBib(); h.scrollTop = sy; };
  $("#abBbSuche", h).oninput = e => { bbQ = e.target.value; const pos = e.target.selectionStart; bausteineIn(h); const i = $("#abBbSuche", h); i.focus(); i.setSelectionRange(pos, pos); };
  h.onclick = async e => {
    const an = e.target.closest("[data-bbans] button"); if (an) { bbAns = an.dataset.v; return bausteineIn(h); }
    const f = e.target.closest("[data-bbf] button"); if (f) { bbF = f.dataset.v; return bausteineIn(h); }
    if (e.target.closest("[data-bb-alle]")) { bbZ.aus = []; bbSpeichern(); AB.sammlungLeeren?.(); return neu(); }
    const b = e.target.closest("[data-bb]"), t = e.target.closest(".ab-bbk")?.dataset.typ; if (!t) return;
    if (!b) return bbVorschau(t);
    const was = b.dataset.bb;
    if (was === "weg" && !await ABFrage.frage({ titel: "Baustein endgültig löschen?", text: B[t].name + " – benutzte Blätter bleiben unverändert.", merkbar: true })) return;
    bbSetze(t, was); neu();
    if (was === "weg") ABFrage.rueckgaengig(`„${B[t].name}“ gelöscht`, () => { bbSetze(t, "aus"); neu(); });
  };
}
let bbQ = "", bbF = "alle";

/* ---------- Bücher im Verzeichnis: Quellen der Aufgaben, Zusammenfassung, Inhalt, ganzes Buch ein-/ausblenden (js/blatt/quellen.js) ---------- */
const BUCH_FACH = [["deutsch", "Deutsch"], ["mathe", "Mathematik"], ["sachunterricht", "Sachunterricht"], ["schulgarten", "Schulgarten"], ["material", "Klasse"]];
let bbBQ = "", bbBF = "alle";
const buchCover = q => q.bild
  ? `<span class="ab-buch-cover bild${q.stapel ? " stapel" : ""}"><img src="${esc(kleinBild(q.bild))}" alt="${esc(q.kurz)}" loading="lazy" draggable="false"></span>`
  : `<span class="ab-buch-cover" style="--bf:${q.farbe || "#456"}"><b>${esc(q.cover || q.kurz)}</b><small>${esc(q.verlag)}${q.jahr ? " " + esc(q.jahr) : ""}</small></span>`;
const buchAuge = (id, an, tip) => `<button class="ab-bbk-auge ${an ? "an" : ""}" data-bq="${esc(id)}" data-tip="${tip || (an ? "Ganzes Buch ausblenden" : "Einblenden")}">${an ? IC.auge : IC.augeZu}</button>`;
function buecherIn(h) {
  const alle = (AB.QUELLEN || []).filter(q => AB.quelleHatInhalt(q)), aus = q => AB.quelleAus(q.id), q0 = bbBQ.toLowerCase();
  const n = { an: alle.filter(q => !aus(q)).length, aus: alle.filter(aus).length };
  const treffer = q => (bbBF === "alle" || (bbBF === "aus") === aus(q)) && (!q0 || [q.titel, q.kurz, q.autoren, q.verlag, q.text, ...(q.steckbriefe || [])].join(" ").toLowerCase().includes(q0));
  const fachN = q => (BUCH_FACH.find(f => f[0] === q.fach) || [, ""])[1];
  const karte = q => `<div class="ab-buch${aus(q) ? " aus" : ""}" data-qbuch="${esc(q.id)}">${buchCover(q)}<div class="ab-buch-text"><em>${esc(fachN(q))}</em><b>${esc(q.titel)}</b><small>${esc([q.autoren, q.verlag + (q.jahr ? " " + q.jahr : "")].filter(Boolean).join(" · "))}</small><span>${esc(AB.quelleUmfang(q))}</span></div>${buchAuge(q.id, !aus(q))}</div>`;
  const reihe = alle.filter(treffer).sort((a, b) => BUCH_FACH.findIndex(f => f[0] === a.fach) - BUCH_FACH.findIndex(f => f[0] === b.fach));
  h.innerHTML = `<div class="ab-bb-titel"><h2>Baustein-Verzeichnis</h2>${ansSeg()}</div>
    <div class="ab-alle-leiste"><div class="ab-bib-suche">${IC.suche}<input type="search" id="abBuchSuche" placeholder="Buch suchen" value="${esc(bbBQ)}"></div>
    <div class="ab-seg klein" data-bbbf>${[["alle", "Alle"], ["an", `Sichtbar ${n.an}`], ["aus", `Ausgeblendet ${n.aus}`]].map(([v, t]) => `<button data-v="${v}" class="${bbBF === v ? "an" : ""}">${t}</button>`).join("")}</div>
    ${n.aus ? `<button class="ab-bbk-knopf" data-bq-alle>Alle einblenden</button>` : ""}</div>
    ${reihe.length ? `<div class="ab-buch-raster">${reihe.map(karte).join("")}</div>` : `<p class="ab-bb-leer">Nichts gefunden.</p>`}`;
  const neu = () => { const sy = h.scrollTop; buecherIn(h); baueBib(); h.scrollTop = sy; };
  $("#abBuchSuche", h).oninput = e => { bbBQ = e.target.value; const pos = e.target.selectionStart; buecherIn(h); const i = $("#abBuchSuche", h); i.focus(); i.setSelectionRange(pos, pos); };
  h.onclick = e => {
    const an = e.target.closest("[data-bbans] button"); if (an) { bbAns = an.dataset.v; return bausteineIn(h); }
    const f = e.target.closest("[data-bbbf] button"); if (f) { bbBF = f.dataset.v; return buecherIn(h); }
    if (e.target.closest("[data-bq-alle]")) { bbZ.buecher = []; bbZ.buecherAn = (AB.QUELLEN || []).filter(q => q.standardAus).map(q => q.id); bbSpeichern(); AB.sammlungLeeren?.(); bsVorschauCache.clear(); return neu(); }
    const ag = e.target.closest("[data-bq]"); if (ag) { buchSetze(ag.dataset.bq, AB.quelleAus(ag.dataset.bq)); return neu(); }
    const k = e.target.closest("[data-qbuch]"); if (k) buchDetail(k.dataset.qbuch, neu);
  };
}
function buchDetail(id, nachher) {
  const q = AB.QUELLEN.find(x => x.id === id); if (!q) return;
  $(".ab-bbv")?.remove();
  const ov = document.createElement("div"); ov.className = "ab-bbv ab-buchv";
  const zeichne = () => {
    const aus = AB.quelleAus(q.id), kap = AB.quelleInhalt(q);
    const zeile = k => { const heft = k.ziel?.heft, hAus = heft && AB.quelleAus(heft), klick = !k.grund && (k.ziel?.samml || k.ziel?.typ || k.ziel?.satz);
      return `<div class="ab-buch-kap${k.grund ? " weg" : ""}${hAus ? " aus" : ""}${klick ? " klick" : ""}"${klick ? ` data-kap="${esc(JSON.stringify(k.ziel))}"` : ""}>
        <div><b>${esc(k.name)}</b>${k.sub || k.grund ? `<small>${esc(k.grund || k.sub)}</small>` : ""}</div>
        <span>${k.grund ? "" : k.einheit === "Baustein" ? (k.arten > 1 ? k.arten + " Aufgabenarten" : "") : esc(AB.mehrzahl(k.n, k.einheit))}</span>${heft ? buchAuge(heft, !hAus, hAus ? "Heft einblenden" : "Heft ausblenden") : ""}</div>`; };
    ov.innerHTML = `<div class="ab-bbv-karte ab-buch-detail${aus ? " aus" : ""}">
      <div class="ab-bbv-kopf">${buchCover(q)}<div class="ab-buch-text"><b>${esc(q.titel)}</b><small>${esc([q.autoren, q.verlag + (q.jahr ? " " + q.jahr : "")].filter(Boolean).join(" · "))}${q.pdf ? ` · <a href="${esc(q.pdf)}" target="_blank" rel="noopener" class="ab-buch-s">S. ↗</a>` : ""}</small><span>${esc(AB.quelleUmfang(q))}</span></div>
        ${buchAuge(q.id, !aus)}<button class="ab-bbv-zu" data-bbv="zu" data-tip="Schließen">${IC.zu}</button></div>
      <div class="ab-buch-inhalt">${q.text ? `<p class="ab-buch-kurz">${esc(q.text)}</p>` : ""}<h3>Inhalt</h3>${kap.map(zeile).join("")}</div></div>`;
  };
  zeichne(); document.body.appendChild(ov);
  const zu = () => { ov.remove(); document.removeEventListener("keydown", taste, true); nachher?.(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  document.addEventListener("keydown", taste, true);
  ov.onclick = e => {
    if (e.target === ov || e.target.closest('[data-bbv="zu"]')) return zu();
    const ag = e.target.closest("[data-bq]"); if (ag) { buchSetze(ag.dataset.bq, AB.quelleAus(ag.dataset.bq)); baueBib(); return zeichne(); }
    const k = e.target.closest("[data-kap]"); if (!k || e.target.closest("a")) return;
    const z = JSON.parse(k.dataset.kap);
    if (z.samml) { const c = AB.sammlung(z.samml); if (c) { zu(); dateiZu(); sammlungPopup({ ...c, zul: sammlRec(c.id) }, { ans: z.ans }); } return; }
    if (z.satz) return bbVorschau("bildwort", AB.bildsatzStart?.(z.satz) || { satz: z.satz, modus: "verbinden" });
    if (z.typ) return bbVorschau(z.typ);
  };
}
/* Rechtsklick im Sammlungs-Pop-up: ganzes Buch ausblenden */
function buchMenue(ev, qid, nachher) {
  const q = AB.QUELLEN?.find(x => x.id === String(qid).split(":")[0]); if (!q) return false;
  ev.preventDefault(); $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-kmenue ab-buchm";
  pop.innerHTML = `<div class="ab-km-liste"><button data-bm="aus">${IC.augeZu}<span>Ganzes Buch ausblenden<small>${esc(q.kurz)}</small></span></button></div>`;
  document.body.appendChild(pop);
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, ev.clientX)) + "px"; pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, ev.clientY)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
  pop.onclick = e => { if (!e.target.closest("[data-bm]")) return; zu(); buchSetze(q.id, false); baueBib(); meldung(`„${q.kurz}“ ausgeblendet – im Baustein-Verzeichnis unter „Bücher“ wieder einblendbar`); nachher?.(); };
  return true;
}
/* Vorschau eines Bausteins im Verzeichnis: so, wie er neu eingefügt aufs Blatt käme */
function bbVorschau(typ, vor) {
  const def = B[typ]; if (!def) return;
  $(".ab-bbv:not(.ab-buchv)")?.remove();
  const b = neuerBaustein(typ); if (vor) { Object.assign(b, vor); def.gen?.(b); }
  const w = AB.masse(doc?.s || {}).W - 2 * (doc?.s?.rand ?? 14);
  let r; try { r = AB.rendere(b, AB.ctxBaustein(AB.ctxBasis(doc), b, w), 1); } catch (e) { console.error(e); }
  const h = Math.max(10, r?.h || 10), st = bbWeg(typ) ? "weg" : bbAus(typ) ? "aus" : "an";
  const ov = document.createElement("div"); ov.className = "ab-bbv";
  ov.innerHTML = `<div class="ab-bbv-karte"><div class="ab-bbv-kopf"><span class="ab-bbk-ic"><svg viewBox="0 0 24 24"><path d="${def.ic || "M5 5h14v14H5z"}"/></svg></span><b>${esc(def.name)}</b>
    ${st === "weg" ? "" : `<button class="ab-bbk-knopf haupt" data-bbv="ein">Einfügen</button>`}<button class="ab-bbv-zu" data-bbv="zu" data-tip="Schließen">${IC.zu}</button></div>
    <div class="ab-bbv-blatt">${r?.svg ? `<svg viewBox="-4 -4 ${w + 8} ${h + 8}" style="width:100%;height:auto" fill="#16202b" stroke="none" stroke-width="0">${r.svg}</svg>` : `<p class="ab-bb-leer">Keine Vorschau möglich.</p>`}</div></div>`;
  document.body.appendChild(ov);
  const zu = () => { ov.remove(); document.removeEventListener("keydown", taste, true); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  document.addEventListener("keydown", taste, true);
  ov.onclick = e => {
    const a = e.target.closest("[data-bbv]")?.dataset.bbv;
    if (e.target === ov || a === "zu") return zu();
    if (a === "ein") { zu(); $(".ab-buchv")?.remove(); if (st === "aus") { bbSetze(typ, "an"); baueBib(); } dateiZu(); einfuegen(b); }
  };
}

/* ---------- Eigene Namen (Rechtsklick → Umbenennen in der Bausteinliste) ----------
   gsp.abNamen: { "t:typ": Baustein, "v:typ:feld:wert": Auswahl (Chip, Dropdown im Bearbeiten-Menü), "p:preset" / "r:eintrag": Einträge }.
   Bausteinnamen und Auswahl-Beschriftungen werden an der Quelle (B) ersetzt, damit sie überall gleich erscheinen. */
let abNamen = lsGet("abNamen", {}); if (!abNamen || typeof abNamen !== "object") abNamen = {};
const abNamen0 = new Map(); // Schlüssel → ursprünglicher Name (die Suche findet beide)
const nameVon = (key, std) => { if (std != null && !abNamen0.has(key)) abNamen0.set(key, std); return abNamen[key] || std; };
function namenAnwenden() {
  for (const d of Object.values(B)) {
    if (!("_name0" in d)) d._name0 = d.name;
    d.name = nameVon("t:" + d.typ, d._name0);
    for (const f of d.f || []) {
      if (!f.k || (f.t !== "wahl" && f.t !== "katwahl")) continue;
      const typ = d.typ;
      const opt = x => { const a = Array.isArray(x) ? x : [x, x], k = `v:${typ}:${f.k}:${a[0]}`; if (!abNamen0.has(k)) abNamen0.set(k, String(a[1]).replace(/<[^>]+>/g, "")); const ue = abNamen[k]; return ue ? [a[0], ue, ...a.slice(2)] : x; };
      const map = o => !Array.isArray(o) ? o : f.t === "katwahl" ? o.map(g => { if (!Array.isArray(g)) return g; const n = [nameVon(`k:${typ}:${f.k}:${g[0]}`, g[0]), (g[1] || []).map(opt), ...g.slice(2)]; n.k0 = g[0]; return n; }) : o.map(opt);
      const ds = Object.getOwnPropertyDescriptor(f, "o");
      if (ds?.get || f._oGet) { // Liste über einen Getter: einmal umlegen, der Getter liest die Namen jedes Mal frisch
        if (!f._oGet) { if (!ds.configurable) continue; f._oGet = ds.get; Object.defineProperty(f, "o", { get() { const o = f._oGet.call(f); return typeof o === "function" ? (...a) => map(o(...a)) : map(o); }, configurable: true }); }
        continue;
      }
      if (!ds?.writable && ds) continue;
      if (!("_o0" in f)) f._o0 = f.o;
      const o0 = f._o0;
      f.o = typeof o0 === "function" ? (...a) => map(o0(...a)) : map(o0);
    }
  }
}
const recNK = r => r.preset ? "p:" + r.preset : "r:" + recKey(r);
const recBro = r => { const n = recNameAnz(r); return n !== r.name ? { ...r, name: n, such: (n + " " + (r.such || r.name)).toLowerCase() } : r; };
function recNameAnz(r) {
  const k = recNK(r); if (r.name && !abNamen0.has(k)) abNamen0.set(k, r.name);
  const ue = abNamen[k]; if (ue) return ue;
  if (!r.preset && !r.vor && !r.samml && B[r.typ]) return B[r.typ].name;
  if (r.vor && !r.samml && B[r.typ]) { try { const o = JSON.parse(r.vor), ks = Object.keys(o); if (ks.length === 1) { const u = abNamen[`v:${r.typ}:${ks[0]}:${o[ks[0]]}`]; if (u) return `${B[r.typ].name}: ${u}`; } } catch { } }
  return r.name;
}
/* Schlüssel eines Eintrags der Liste (Chip, Baustein, Themen-Eintrag, Material, Sammlung) */
function nameKeyVon(el) {
  if (el.dataset.nk) return el.dataset.nk;
  const typ = el.dataset.typ;
  if (el.classList.contains("ab-var-el")) { try { const o = JSON.parse(el.dataset.vor), k = Object.keys(o)[0]; return `v:${typ}:${k}:${o[k]}`; } catch { return ""; } }
  if (el.dataset.preset) return "p:" + el.dataset.preset;
  if (el.dataset.samml) { const r = sammlRec(el.dataset.samml); return r ? "r:" + recKey(r) : ""; }
  if (el.dataset.vor) return "r:" + recKey({ typ, vor: el.dataset.vor });
  return typ ? "t:" + typ : "";
}
/* Klammerzusätze („(Duden)“, „(Merkwörter)“) klein und grau */
const klamHtml = s => esc(s).replace(/\(([^()]*)\)/g, '<small class="ab-klam">($1)</small>');
function namenNeu() {
  lsSet("abNamen", abNamen); namenAnwenden(); bsVorschauCache?.clear?.(); baueBib();
  try { if (doc) { zeichne(); zeigeEig(); } } catch { }
}
/* Eingabefeld über einem Namen; fertig(v) bekommt den neuen Text ("" = zurücksetzen) oder null (abgebrochen) */
function namensFeld(span, alt, fertig) {
  const r = span.getBoundingClientRect(), cs = getComputedStyle(span);
  const inp = document.createElement("input"); inp.className = "ab-umb"; inp.value = alt;
  Object.assign(inp.style, { left: r.left - 4 + "px", top: r.top + r.height / 2 + "px", font: cs.font, letterSpacing: cs.letterSpacing, textTransform: "none", minWidth: Math.max(90, r.width + 12) + "px",
    maxWidth: Math.max(140, ($("#abBib .ab-bib-panel")?.getBoundingClientRect().right || innerWidth) - r.left - 6) + "px" });
  const breit = () => { inp.style.width = "0"; inp.style.width = inp.scrollWidth + 10 + "px"; };
  document.body.appendChild(inp); span.classList.add("umbenennt"); breit();
  inp.oninput = breit;
  let zu = false;
  const ende = speichern => { if (zu) return; zu = true; inp.remove(); span.classList.remove("umbenennt"); fertig(speichern ? inp.value.replace(/\s+/g, " ").trim() : null, alt); };
  inp.onkeydown = e => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); ende(true); } if (e.key === "Escape") { e.preventDefault(); ende(false); } };
  inp.onblur = () => ende(true);
  inp.focus(); inp.select();
}
/* Umbenennen über den Namens-Speicher (Fach, Lernbereich, Bereich, Zwischentitel, Baustein, Chip, Eintrag, Sammlung) */
function umbenennenKey(key, span) {
  if (!key || !span) return;
  const kl = span.cloneNode(true); kl.querySelectorAll(".ab-lph").forEach(x => x.remove()); // „?“ der Lehrplan-Hilfe gehört nicht zum Namen
  const alt = kl.textContent.replace(/\s+/g, " ").trim().replace(/\s*\(Kl\. [^)]+\)$/, "");
  namensFeld(span, alt, (v, a) => {
    if (v == null) return;
    if (v && v !== a) { abNamen[key] = v; namenNeu(); meldung(`Umbenannt in „${v}“`); }
    else if (!v && abNamen[key]) { delete abNamen[key]; namenNeu(); }
  });
}
function umbenennen(el) {
  // eigene Formate und „Meine Bausteine“ tragen ihren Namen selbst
  const eid = el.dataset.fmt || el.dataset.eigen;
  if (eid) {
    const e = el.dataset.fmt ? AB.formatHolen?.(eid) : ABSpeicher.eigene().find(x => x.id === eid); const span = el.querySelector(".ab-bib-name") || el.querySelector("span"); if (!e || !span) return;
    return namensFeld(span, e.name || "", async v => { if (!v || v === e.name) return; await ABSpeicher.eigenesSpeichern({ ...e, name: v }); bsVorschauCache?.clear?.(); baueBib(); meldung(`Umbenannt in „${v}“`); });
  }
  umbenennenKey(nameKeyVon(el), el.querySelector(".ab-bib-name"));
}
/* Rechtsklick auf Fach, Lernbereich, Bereich, Zwischentitel oder Chip-Gruppe */
function kopfMenue(ev, key, span) {
  ev.preventDefault(); ev.stopPropagation(); $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-kmenue";
  pop.innerHTML = `<div class="ab-km-liste"><button data-bm="umb">${FMT_STIFT}<span>Umbenennen</span></button>${abNamen[key] ? `<button data-bm="umb0">${svgP("M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4")}<span>Ursprünglicher Name</span></button>` : ""}</div>`;
  document.body.appendChild(pop);
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, ev.clientX)) + "px"; pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, ev.clientY)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); }, taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => { const a = e.target.closest("[data-bm]")?.dataset.bm; if (!a) return; zu();
    if (a === "umb") umbenennenKey(key, span); else { delete abNamen[key]; namenNeu(); } };
}
/* ---------- Bibliothek ---------- */
/* Bausteine nach Fach → Thema (AB.themenBausteine), z. B. Schulgarten → Gartengeräte */
/* Themen-Bausteine der Fächer Mathe und Deutsch: Thema → Bereich der Bausteinliste */
const THEMEN_IN_FACH = { deutsch: { "lesen-lernen": "Lesen" }, mathe: { symmetrie: "Raum und Form" } };
function themenFaecher() {
  const f = new Map();
  for (const t of AB.themenBausteine || []) { if (!f.has(t.fach)) f.set(t.fach, { name: t.fachName, themen: [] }); f.get(t.fach).themen.push(t); }
  return f;
}
const presetVon = id => { const [fach, thema, i] = String(id).split("|"); return (AB.themenBausteine || []).find(t => t.fach === fach && t.thema === thema)?.eintraege[+i]; };
function presetBaustein(id) {
  const e = presetVon(id); if (!e) return null;
  const [fach, thema] = String(id).split("|"), tn = (AB.themenBausteine || []).find(t => t.fach === fach && t.thema === thema)?.themaName;
  if (tn && doc && doc.name === "Arbeitsblatt" && (doc.s.titel || "Arbeitsblatt") === "Arbeitsblatt") { doc.name = tn; doc.s.titel = tn; }
  const b = neuerBaustein(e.typ); Object.assign(b, JSON.parse(JSON.stringify(e.d || {}))); if (B[e.typ].gen) B[e.typ].gen(b); return b;
}
/* Unterthemen je Fach (Kompetenzbereiche nach den Bildungsstandards bzw. Lehrplänen); nicht Zugeordnetes landet unter „Weitere“ */
const UNTER = {
  sache: [
    ["Untersuchen und Forschen", ["forscherbogen", "beobachtung", "stromkreis"]],
    ["Ordnen und Darstellen", ["beschriften", "kreislauf", "gruppen", "venn", "kwl", "steckbrief", "zeitleiste"]],
    ["Zusammen leben", ["meinung"]],
  ],
  mathe: [
    ["Zahlen", ["zahlenstrahl", "hundertertafel", "zwanzigerfeld", "stellenwert", "wuerfelmaterial", "ziffernkarten", "werbinich", "zerlegen", "vergleichen", "futoshiki", "sudoku", "krimi", "roemisch"]],
    ["Rechnen", ["paeckchen", "einmaleins", "rechenstrich", "rechentabelle", "schriftlich", "rechenwege", "ueberschlag"]],
    ["Rechenformate", ["zahlenmauer", "rechendreieck", "zahlenhaus", "rechenquadrat", "malplushaus", "malbus", "zauberdreieck", "zauberquadrat", "rechenschlange", "zahlengitter", "zahlenkette", "familie"]],
    ["Sachrechnen", ["sachaufgabe", "textaufgabe"]],
    ["Muster und Strukturen", ["muster", "ornament", "zuordnung"]],
    ["Größen und Messen", ["uhr", "geld", "groessen", "messen", "ablesen", "kalender", "bruchteile"]],
    ["Raum und Form", ["punktfeld", "geobrett", "wuerfelbau", "wuerfelnetz", "ansichten", "wege", "koerper", "lage", "vergroessern"]],
    ["Daten und Zufall", ["daten", "zufall", "kombinatorik"]],
  ],
  deutsch: [
    ["Sprechen und Zuhören", []],
    ["Lesen und Schreiben lernen", ["lautelegen", "lautwo", "zauberwort", "silbenraetsel", "anlaut", "silben", "reime"]],
    ["Texte schreiben", ["umschreiben", "schreibplan", "bildergeschichte", "comic"]],
    ["Rechtschreiben", ["woerterschlange", "rechtschreibung", "sortieren", "abc", "fehlertext", "dosendiktat", "strategien", "abschreiben", "woerterbuch"]],
    ["Lesen", ["lesetraining", "lesetext", "lueckentext", "lesespur", "logical", "ordnen", "stolper", "lesemal", "sachtext"]],
    ["Texte und Medien", ["maerchenraetsel"]],
    ["Sprache untersuchen", ["markieren", "wortbausteine", "wortarten", "zeitformen", "satzglieder", "satzbau", "rede", "wortfeld", "nomen", "steigern", "konjugieren", "satzzeichen"]],
  ],
  material: [
    ["Lernen planen", ["wochenplan", "laufzettel", "stationskarte"]],
    ["Klassenleben", ["klspiel"]],
  ],
};
/* Bereiche zusammenlegen (Fach → neuer Bereich ← alte Bereiche) und darin Gruppen mit kleinen Zwischentiteln.
   Gruppe: [Titel, Quell-Bereiche oder null, Muster auf den Namen oder null, Vorsilbe zum Weglassen]; Einträge, die keine Gruppe nimmt, bleiben unter ihrem alten Bereich als Titel. */
const ZUSAMMEN = {
  sache: [
    ["Ernährung", ["Obst und Gemüse", "Saison und Region", "Getreide und Brot", "Trinken", "Milch"], [
      ["Obst", null, /^Obst: /, /^Obst: /],
      ["Gemüse", null, /^Gemüse: |Möhre/, /^Gemüse: /],
      ["Getreide und Brot", ["Getreide und Brot"]],
      ["Saison und Region", ["Saison und Region"]],
      ["Trinken und Milch", ["Trinken", "Milch"]],
      ["Hygiene", null, /Hände waschen/],
    ]],
    ["Müll trennen, vermeiden und recyceln", ["Müll trennen, vermeiden und recyceln", "Müll und Umwelt"]],
  ],
};
/* Lernbereiche nach dem Thüringer Lehrplan als kleine graue Trenner über den Bereichen (SU: Heimat- und Sachkunde 2015, SG: Schulgarten 2026) */
const LERNBEREICHE = {
  sache: [
    ["Arbeitsweisen", ["Untersuchen und Forschen", "Ordnen und Darstellen"]],
    ["Lebewesen und Lebensräume", ["Ernährung", "Lebensraum Wald", "Am und im Wasser", "Tiere und Pflanzen am und im Wasser"]],
    ["Natur und Technik", ["Luft", "Wasser", "Schwimmen und Sinken", "Schall und Hören", "Müll trennen, vermeiden und recyceln"]],
    ["Raum und Zeit", ["Zeit erleben und messen", "Pläne und Karten", "Unser Ort verändert sich"]],
    ["Individuum und Gesellschaft", ["Zusammen leben"]],
  ],
  "f:schulgarten": [
    ["Garten als Kulturökosystem", ["Gärtnern ohne Garten"]],
    ["Anbau, Pflege und Ernte", ["Gartengeräte", "Gemüse anbauen", "Saatgut und Vermehrung", "Kräuter und Wildpflanzen", "Obst und Beeren", "Blumen und Zierpflanzen", "Kletterpflanzen"]],
    ["Ernteverwertung und Gartenprodukte", ["Ernten, Lagern und Verarbeiten", "Färbe-, Faser- und Ölpflanzen"]],
    ["Gärtnerische Natur erfahren und schützen", ["Nützlinge und naturnaher Garten", "Lebensräume im Garten: Biotope", "Das Gartenjahr, Wetter und Wasser"]],
  ],
};
/* Bausteine, die zusätzlich in einem anderen Fach stehen (z. B. Nachspuren aus „Gestalten“ unter Deutsch, Schreibmotorik) */
const ZUSATZ = {
  mathe: [["Raum und Form", { typ: "krimi", vor: JSON.stringify({ lage: 4, fall: null, wortAn: true }), name: "Krimi zu Lagebeziehungen", such: "krimi rätsel lagebeziehungen raumlage neben über unter vor hinter zwischen links rechts orientierung im raum murdoku", kl: "1/2" }]],
  deutsch: [["Lesen und Schreiben lernen", { typ: "linien", vor: JSON.stringify({ modus: "nachspuren", z: 6, text: "Ich lerne schreiben." }), name: "Nachspuren", such: "nachspuren schreibmotorik schreiben lernen schrift" }]],  quiz: [["", { typ: "sudoku", vor: "{}", name: "Sudoku", such: "sudoku zahlenrätsel bilder logik knobeln" }], ["", { typ: "krimi", vor: "{}", name: "Krimi-Rätsel", such: "krimi rätsel detektiv logik wer war es murdoku" }]],
};
const lbVon = (fach, name) => !["th", "alle"].includes(lsGet("land", "alle")) ? "" : (LERNBEREICHE[fach] || []).find(l => l[1].includes(name))?.[0] || "";
const itName = it => it.r ? it.r.name : it.d?.name || "";
function bereicheUmbauen(out) {
  for (const f of out) for (const [ber, r] of ZUSATZ[f.key] || []) {
    const b = f.bereiche.find(x => x.name === ber); if (!b || !B[r.typ] || bbAus(r.typ)) continue;
    const rec = { ...r, ic: B[r.typ].ic }; b.items.push({ k: "r:" + recKey(rec), r: rec });
  }
  for (const f of out) {
    const regeln = ZUSAMMEN[f.key]; if (!regeln) continue;
    for (const [name, quellen, gruppen] of regeln) {
      const qb = f.bereiche.filter(b => quellen.includes(b.name)); if (!qb.length) continue;
      // Einträge mit Herkunft; Klassenstufe des alten Bereichs an die Einträge (der neue Bereich hat keine gemeinsame)
      const alle = qb.flatMap(b => b.items.map(it => ({ it: it.r && b.kl && !it.r.kl ? { ...it, r: { ...it.r, kl: b.kl } } : it, von: b.name })));
      const items = [];
      if (gruppen) {
        const frei = new Set(alle);
        for (const [titel, aus, muster, weg] of gruppen) for (const x of alle) {
          if (!frei.has(x) || (aus && !aus.includes(x.von)) || (muster && !muster.test(itName(x.it)))) continue;
          frei.delete(x);
          const it = weg && x.it.r ? { ...x.it, r: { ...x.it.r, name: x.it.r.name.replace(weg, "") } } : x.it;
          items.push({ ...it, gr: titel });
        }
        for (const x of frei) items.push({ ...x.it, gr: x.von });
      } else items.push(...alle.map(x => x.it));
      const neu = { name, id: f.key + "/" + name, items };
      f.bereiche.splice(f.bereiche.indexOf(qb[0]), 0, neu);
      f.bereiche = f.bereiche.filter(b => !qb.includes(b));
    }
  }
  // Bereiche in der Reihenfolge der Lernbereiche; was keinem zugeordnet ist, bleibt dahinter
  for (const f of out) {
    const L = LERNBEREICHE[f.key]; if (!L) continue;
    const reihe = L.flatMap(l => l[1]), pos = b => { const i = reihe.indexOf(b.name); return i < 0 ? 999 : i; };
    f.bereiche = f.bereiche.map((b, i) => [b, i]).sort((a, b) => pos(a[0]) - pos(b[0]) || a[1] - b[1]).map(x => x[0]);
  }
}
function unterGruppen(k, ds) {
  const U = UNTER[k]; if (!U) return null;
  const rest = new Set(ds), gr = U.map(([n, ts]) => [n, ts.map(t => ds.find(d => d.typ === t)).filter(d => d && rest.delete(d))]).filter(g => g[1].length);
  if (rest.size) gr.push(["Weitere", [...rest]]);
  return gr;
}
/* Klassenstufe (z. B. Duden „Textaufgaben 4. Klasse“) klein und grau hinter dem Namen; „(Kl. …)“ am Namensende ebenso */
const klName = (name, kl) => {
  const m = String(name).match(/^(.*?)\s*\((Kl\. [^)]+)\)$/);
  const n = m ? m[1] : String(name), k = m ? m[2] : kl ? "Kl. " + kl : "";
  return esc(n) + (k ? ` <small class="ab-kl">(${esc(k)})</small>` : "");
};
const klSuch = kl => kl ? ` kl. ${kl} klasse ${kl}` : "";
const bibElNur = d => `<button class="ab-bib-el" data-typ="${esc(d.typ)}" data-such="${esc((d.name + " " + (d._name0 && d._name0 !== d.name ? d._name0 + " " : "") + (d.such || "") + klSuch(d.klasse)).toLowerCase())}"><svg viewBox="0 0 24 24"><path d="${d.ic || "M5 5h14v14H5z"}"/></svg><span class="ab-bib-name">${klName(d.name, d.klasse)}</span></button>`;
/* Untermenü je Baustein: die Hauptauswahl (Aufgabe, Art, Vorlage …) direkt in der Liste, ohne erst einzufügen */
const VAR_KEYS = ["thema", "vorlage", "versuch", "geschichte", "art", "modus", "aufbau", "kontext"];
function varianten(d) {
  const fs = (d.f || []).filter(f => !f.wenn && f.k);
  const f = fs.find(x => x.t === "katwahl") || VAR_KEYS.map(k => fs.find(x => x.t === "wahl" && x.k === k)).find(Boolean);
  if (!f) return null;
  let o; try { o = typeof f.o === "function" ? f.o(d.neu ? d.neu() : {}) : f.o; } catch { return null; }
  if (!Array.isArray(o)) return null;
  const opt = x => Array.isArray(x) ? [x[0], x[1] ?? x[0]] : [x, x];
  const gruppen = f.t === "katwahl" ? o.map(g => [g[0], (g[1] || []).map(opt), g.k0 ?? g[0]]).filter(g => g[1].length) : [[null, o.map(opt)]];
  const n = gruppen.reduce((a, g) => a + g[1].length, 0);
  return n >= 3 ? { k: f.k, gruppen, n } : null;
}
function bibEl(d) {
  if (d.liste) return `<button class="ab-bib-el" data-typ="${esc(d.typ)}" data-vor="${esc(JSON.stringify(d.liste.vor))}" data-such="${esc((d.liste.name + " " + d.name + " " + (d.such || "")).toLowerCase())}">${svgP(d.ic)}<span class="ab-bib-name">${esc(d.liste.name)}</span></button>`;
  const v = varianten(d); if (!v) return bibElNur(d);
  const id = "v:" + d.typ;
  const el = ([wert, name]) => `<button class="ab-bib-el ab-var-el" data-typ="${esc(d.typ)}" data-vor="${esc(JSON.stringify({ [v.k]: wert }))}" data-such="${esc((String(name) + " " + (abNamen0.get(`v:${d.typ}:${v.k}:${wert}`) || "") + " " + d.name).toLowerCase())}"><span class="ab-bib-name">${klamHtml(String(name).replace(/<[^>]+>/g, ""))}</span></button>`;
  // Untergruppen nie als weitere Klappmenüs: kleine Zwischentitel; bei Gruppen mit je nur einem Eintrag ganz flach
  const flach = v.gruppen.length === 1 || v.n < v.gruppen.length * 2;
  const inhalt = flach ? v.gruppen.flatMap(g => g[1]).map(el).join("")
    : v.gruppen.map(([g, os, g0]) => `<div class="ab-var-grp"><div class="ab-var-zw" data-nk="${esc(`k:${d.typ}:${v.k}:${g0}`)}" data-such-gr="${esc((g + " " + g0).toLowerCase())}">${esc(g)}</div>${os.map(el).join("")}</div>`).join("");
  return `<div class="ab-kat ab-var ${bibOffen.has(id) ? "offen" : ""}" data-kat="${id}"><div class="ab-var-zeile">${bibElNur(d)}<button class="ab-kat-kopf ab-var-auf" aria-label="Auswahl">${IC.pfeil}</button></div><div class="ab-kat-inhalt ab-var-liste">${inhalt}</div></div>`;
}
/* Suche: Untermenüs nur aufklappen, wenn eine Auswahl darin passt; der Baustein selbst bleibt dann sichtbar */
function varSuche(wurzel, q) {
  $$(".ab-var", wurzel).forEach(v => {
    const tr = !!q && $$(".ab-var-el:not([hidden])", v).length > 0;
    v.classList.toggle("treffer", tr);
    if (tr) { v.querySelector(".ab-var-zeile>.ab-bib-el").hidden = false; v.hidden = false; }
    $$(".ab-var-grp", v).forEach(g => g.hidden = !!q && !$$(".ab-var-el:not([hidden])", g).length);
  });
}
/* ---------- Bausteine links: Fächerleiste (Rail) + flache Liste des gewählten Fachs ----------
   Aufbau für das Platz-Popup bleibt ein Baum (.ab-kat), links wird er per CSS flach gezeigt. */
const SACHE_FACH = "sachunterricht";
const RAIL = {
  eigene: ["Eigene", "Meine Bausteine", "M7 3h10v18l-5-4-5 4z"],
  text: ["Gestalten", null, "M4 6h16M4 12h11M4 18h14"],
  mathe: ["Mathe", null, "M4 7h6M7 4v6M14 7h6M4.8 14.8l4.4 4.4M9.2 14.8l-4.4 4.4M14 15h6M14 19h6"],
  deutsch: ["Deutsch", null, "M3 19L8.5 5h1L15 19M5.3 14h7.4M17 19v-6.5a2.3 2.3 0 0 1 4.5 0V19M17 16h4.5"],
  sache: ["SU", null, "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.5 9h17M3.5 15h17M12 3c3.2 3.5 3.2 14.5 0 18M12 3c-3.2 3.5-3.2 14.5 0 18"],
  "f:schulgarten": ["SG", null, "M12 21v-9M12 12c0-4 3-7 8-7 0 5-3 7-8 7zM12 15c0-3-2-5-7-5 0 4 3 5 7 5"],
  "f:kunst": ["Kunst", null, "M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11.500v.01M10.500 7.500v.01M15 8v.01"],
  "f:englisch": ["Englisch", null, "M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 8v5M12 8v5M8 10.500h4M16 11v2M16 8v.01"],
  "f:musik": ["Musik", null, "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"],
  quiz: ["Rätsel", null, "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.6v.4"],
  bewertung: ["Bewerten", null, "M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M11 6h9M11 12h9M11 18h9"],
  material: ["Klasse", null, "M4 20v-1a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v1M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM14 20v-1a4 4 0 0 0-1.2-2.8M15 15a4 4 0 0 1 5 4v1M16 11a3 3 0 1 0-1.5-5.6"],
  portal: ["Portal", null, "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"],
};
const RAIL_EXTRA = {
  fav: ["Favoriten", "M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"],
  zul: ["Zuletzt", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2"],
  browser: ["Browser", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
  designer: ["Designer", "M4 4h9v7H4zM4 14h6v6H4zM14.5 19.5l5-5-2.5-2.5-5 5V19.5zM16 3v6M13 6h6"],
};
const svgP = d => `<svg viewBox="0 0 24 24"><path d="${d || "M5 5h14v14H5z"}"/></svg>`;
let bibFach = lsGet("abBibFach", "mathe");
const SCHNELL_TYPEN = ["ueberschrift", "text", "bild", "kasten", "tabelle", "linien", "linie", "umbruch"];
/* Favoriten und Zuletzt: Einträge mit allem, was zum Einfügen und Anzeigen nötig ist */
let bibFav = lsGet("abFav", []), bibZul = lsGet("abZuletzt", []);
const recKey = r => [r.typ, r.preset || "", r.vor || "", r.samml || ""].join("|");
/* Einträge für fertiges Material: einzelnes Blatt bzw. Satz (mehrere Blätter) und Sammlung (eine Zeile, Auswahl im Pop-up) */
const blattRec = e => ({ typ: "material", vor: JSON.stringify({ blatt: e.key }), name: e.ort?.name || e.name, kl: e.ort?.kl || "", ic: B.material?.ic, satz: e.seiten.length > 1 ? e.key : undefined, n: e.seiten.length,
  such: (e.name + " " + e.seiten.map(x => x.label + " " + (x.sub || "")).join(" ") + " material kopiervorlage").toLowerCase() });
const sammlRec = id => { const c = AB.sammlung?.(id), it = c?.ansichten[0].gruppen.flatMap(g => g.items), x = it?.find(y => y.typ === "textaufgabe") || it?.[0]; return c ? { typ: x.typ, vor: JSON.stringify(x.d), samml: id, name: c.name, kl: c.kl, unter: c.bereich, n: c.n, themen: c.themen, ic: B[x.typ]?.ic, such: c.such } : null; };
const satzVon = r => r.satz || (r.typ === "material" && r.vor && !r.samml ? (() => { try { const d = JSON.parse(r.vor); return d.seite == null && AB.materialSatz?.(d.blatt)?.seiten.length > 1 ? d.blatt : ""; } catch { return ""; } })() : "");
/* Knopf eines Eintrags in der Liste; mitOrt: bei Favoriten/Zuletzt den Bereich der Sammlung dazuschreiben */
function recKnopf(r, mitOrt) {
  { const nm = recNameAnz(r); if (nm !== r.name) r = { ...r, name: nm, such: (nm + " " + (r.such || r.name)).toLowerCase() }; }
  const kl = r.kl || B[r.typ]?.klasse, satz = satzVon(r);
  if (r.samml) return `<button class="ab-bib-el ab-smg" data-typ="${esc(r.typ)}" data-samml="${esc(r.samml)}"${r.themen ? ` title="${esc(r.themen)}"` : ""} data-such="${esc((r.such || r.name) + klSuch(kl))}">${satzIc}<span class="ab-bib-name"><b>${klName(r.name, kl)}</b>${r.themen ? `<small class="ab-smg-th">${esc((mitOrt && r.unter ? r.unter + ": " : "") + r.themen)}</small>` : ""}</span><small class="ab-satz-n" data-n="${r.n}">${r.n}</small></button>`;
  return `<button class="ab-bib-el${satz ? " ab-satz-el" : ""}${r.typ === "material" ? " ab-mat-el" : ""}" data-typ="${esc(r.typ)}"${r.preset ? ` data-preset="${esc(r.preset)}"` : ""}${r.vor ? ` data-vor="${esc(r.vor)}"` : ""}${r.eigenFmt ? ` data-fmt="${esc(r.eigenFmt)}"` : ""}${satz ? ` data-satz="${esc(satz)}"` : ""} data-such="${esc(((r.such || r.name) + klSuch(kl)).toLowerCase())}">${satz ? satzIc : svgP(r.ic)}<span class="ab-bib-name">${klName(r.name, kl)}${r.eigenFmt ? FMT_STIFT : ""}</span>${satz && r.n ? `<small class="ab-satz-n">${r.n}</small>` : ""}</button>`;
}
const FMT_STIFT = `<svg class="ab-fmt-stift" viewBox="0 0 24 24" aria-label="eigenes Format"><path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/></svg>`;
const satzIc = `<svg viewBox="0 0 24 24"><path d="M8 3h11v14H8zM5 6v15h11"/></svg>`;
const recEl = r => recKnopf(r, true);
function recVon(info) {
  const typ = info.neu; if (!typ || !B[typ]) return null;
  if (info.preset) { const e = presetVon(info.preset); return e ? { typ, preset: info.preset, name: e.name, ic: e.ic || B[typ].ic } : null; }
  const txt = (info.el?.querySelector?.(".ab-bib-name") || info.el)?.textContent.trim();
  return { typ, vor: info.vor || undefined, name: info.vor ? `${B[typ].name}: ${txt || ""}`.replace(/: $/, "") : B[typ].name, ic: B[typ].ic };
}
const istFav = r => bibFav.some(x => recKey(x) === recKey(r));
function favUmschalten(r) {
  bibFav = istFav(r) ? bibFav.filter(x => recKey(x) !== recKey(r)) : [...bibFav, r];
  lsSet("abFav", bibFav); bibExtraNeu();
}
function zuletztMerken(info) {
  if (info.eigen || SCHNELL_TYPEN.includes(info.neu)) return;
  const r = info.rec || recVon(info); if (!r) return;
  bibZul = [r, ...bibZul.filter(x => recKey(x) !== recKey(r))].slice(0, 14); lsSet("abZuletzt", bibZul);
  setTimeout(bibExtraNeu);
}
/* Fach eines Eintrags (Favoriten/Zuletzt): dort, wo er in der Liste gerade steht – auch nach eigenem Verschieben */
const recFach = r => bibOrt.get("r:" + recKey(r)) || (r.preset && bibOrt.get("p:" + r.preset)) || bibOrt.get("t:" + r.typ) || B[r.typ]?.kat || "";
/* Bausteine eines abgeschalteten Fachs (Musik …) fehlen auch in Favoriten und Zuletzt; gespeichert bleiben sie, beim Einschalten sind sie wieder da */
const recAus = r => { const f = r.preset ? r.preset.split("|")[0] : B[r.typ]?.versteckt && AB.themenBausteine?.find(t => t.eintraege.some(e => e.typ === r.typ))?.fach; return !!(f && Faecher.F[f]?.spaeter && !Faecher.an(f)); };
const favDa = () => bibFav.filter(r => !recAus(r)), zulDa = () => bibZul.filter(r => !recAus(r));
const extraInhalt = k => {
  const l = k === "fav" ? favDa() : zulDa();
  if (l.length) {
    // nach Fach gruppiert (Reihenfolge wie in der Fächerleiste); im Fach: Zuletzt das Neueste zuerst, Favoriten in der Reihenfolge des Hinzufügens
    const gr = new Map(); for (const r of l) { const f = recFach(r); if (!gr.has(f)) gr.set(f, []); gr.get(f).push(r); }
    const reihe = [...gr.keys()].sort((a, b) => (bibFachReihe.indexOf(a) + 1 || 99) - (bibFachReihe.indexOf(b) + 1 || 99));
    return reihe.map(f => `<div class="ab-kat ab-unterkat ab-ber"><button class="ab-kat-kopf">${IC.pfeil}<em>${esc(bibFachName.get(f) || "Weitere")}</em><span>${gr.get(f).length}</span></button><div class="ab-kat-inhalt">${gr.get(f).map(recEl).join("")}</div></div>`).join("");
  }
  return l.length ? `<div class="ab-ber-flat">${l.map(recEl).join("")}</div>` : `<p class="ab-bib-leer">${k === "fav" ? "Rechtsklick auf einen Baustein → Zu Favoriten" : "Noch nichts eingefügt"}</p>`;
};
function bibExtraNeu() {
  for (const k of ["fav", "zul"]) { const s = $(`#abBib .ab-fach[data-fach="${k}"] .ab-fach-inhalt`); if (s) { s.innerHTML = extraInhalt(k); bibElAn(s); } }
}
/* Daten aller Fächer: [{ key, name, bereiche: [{ name, html, recs }] }] */
function bibDaten() {
  let out = []; const tf = themenFaecher();
  const thBer = (fk, f) => f.themen.map(t => ({ name: t.themaName, id: `f:${fk}/${t.thema}`,
    recs: t.eintraege.map((e, i) => e.nurSammlung || AB.themenEintragAus?.(e) ? null : ({ typ: e.typ, preset: `${fk}|${t.thema}|${i}`, name: e.name, ic: e.ic || B[e.typ]?.ic, such: (e.name + " " + (e.such || (B[e.typ]?.versteckt && B[e.typ].such) || "") + " " + f.name + " " + t.themaName).toLowerCase() })).filter(Boolean) })).filter(b => b.recs.length);
  const eg = ABSpeicher.eigene("baustein");
  if (eg.length) out.push({ key: "eigene", name: "Meine Bausteine", eigene: eg, bereiche: [] });
  for (const [k, n] of KAT) {
    const ds = Object.values(B).filter(d => d.kat === k && !d.versteckt && !d.nurSammlung && !bbAus(d.typ) && !AB.typBuchAus?.(d.typ));
    const gr = unterGruppen(k, ds);
    const bereiche = gr ? gr.map(([gn, el]) => ({ name: gn, id: k + "/" + gn, ds: el })) : ds.length ? [{ name: "", id: k, ds }] : [];
    if (k === "sache" && tf.get(SACHE_FACH)) bereiche.push(...thBer(SACHE_FACH, tf.get(SACHE_FACH)));
    // Themen-Bausteine aus Mathe/Deutsch: kein eigenes Fach in der Leiste, sondern in den passenden Bereich des Fachs
    if (THEMEN_IN_FACH[k] && tf.get(k)) for (const tb of thBer(k, tf.get(k))) {
      const ziel = THEMEN_IN_FACH[k][tb.id.split("/").pop()] || tb.name;
      const b = bereiche.find(y => y.name === ziel);
      if (b) b.extra = [...(b.extra || []), ...tb.recs]; else bereiche.push({ ...tb, name: ziel });
    }
    // fertiges Material (Sammlungen, Kopiervorlagen) in seinen Bereich; fehlt der Bereich, an der Stelle aus UNTER bzw. am Ende anlegen
    const reihe = (UNTER[k] || []).map(u => u[0]);
    for (const x of [...(AB.bibExtra ? AB.bibExtra(k) : []), ...(AB.formatExtra ? AB.formatExtra(k) : [])]) {
      let b = bereiche.find(y => y.name === x.bereich);
      if (!b) {
        b = { name: x.bereich, id: k + "/" + x.bereich, ds: [], kl: x.kl };
        const i = reihe.indexOf(x.bereich), vor = i < 0 ? -1 : bereiche.findIndex(y => reihe.indexOf(y.name) > i || reihe.indexOf(y.name) < 0);
        vor < 0 ? bereiche.push(b) : bereiche.splice(vor, 0, b);
      }
      b.extra = [...(b.extra || []), ...x.zeilen.map(z => z.art === "sammlung" ? sammlRec(z.id) : z.art === "rec" ? z.rec : blattRec(z.e)).filter(Boolean).map(r => b.kl && r.kl === b.kl ? { ...r, kl: "" } : r)];
    }
    if (bereiche.length) out.push({ key: k, name: n, bereiche });
    if (k === "sache") for (const [fk, f] of tf) if (fk !== SACHE_FACH && !THEMEN_IN_FACH[fk]) out.push({ key: "f:" + fk, name: f.name, bereiche: thBer(fk, f) });
  }
  // einheitliche Einträge mit festem Schlüssel (für die eigene Reihenfolge)
  for (const f of out) for (const b of f.bereiche) b.items = [...(b.ds ? b.ds.map(d => ({ k: "t:" + d.typ, d })) : b.recs.map(r => ({ k: "p:" + r.preset, r }))), ...(b.extra || []).map(r => ({ k: "r:" + recKey(r), r }))];
  bereicheUmbauen(out);
  // unter „Meine Fächer“ abgeschaltete Fächer auch hier ausblenden
  out = out.filter(f => { const fach = Faecher.ausEditor(f.key); return !fach || Faecher.an(fach); });
  const geordnet = ordnungAnwenden(out);
  // jeder Lernbereich nur einmal: Bereiche nach Lernbereich bündeln (eigene Reihenfolge innerhalb bleibt)
  for (const f of geordnet) {
    const L = LERNBEREICHE[f.key]; if (!L || !f.bereiche.some(b => lbVon(f.key, b.name))) continue;
    const pos = b => { const lb = lbVon(f.key, b.name), i = L.findIndex(l => l[0] === lb); return i < 0 ? 999 : i; };
    f.bereiche = f.bereiche.map((b, i) => [b, i]).sort((a, b) => pos(a[0]) - pos(b[0]) || a[1] - b[1]).map(x => x[0]);
  }
  geordnet.forEach(f => f.n = f.eigene ? f.eigene.length : f.bereiche.reduce((a, b) => a + berN(b), 0));
  for (const f of geordnet) {
    f.name0 = f.name; f.name = nameVon("f:" + f.key, f.name);
    for (const b of f.bereiche) {
      b.name0 = b.name; if (b.name) b.name = nameVon("b:" + b.id, b.name);
      b.items = b.items.map(it => it.gr ? { ...it, gr0: it.gr, gr: nameVon(`g:${b.id}:${it.gr}`, it.gr) } : it);
    }
  }
  return geordnet;
}
const berN = b => b.items.length;
const mitOk = (html, k) => html.replace(/^(\s*<[a-z]+)/i, `$1 data-ok="${esc(k)}"`);
const berEls = b => { let gr = null; return b.items.map(it => { const zw = it.gr && it.gr !== gr ? `<div class="ab-zw" data-nk="${esc(`g:${b.id}:${it.gr0 || it.gr}`)}" data-such-gr="${esc((it.gr + " " + (it.gr0 || "")).toLowerCase())}">${esc(it.gr)}</div>` : ""; gr = it.gr || gr; return zw + mitOk(it.d ? bibEl(it.d) : recKnopf(it.r), it.k); }).join(""); };
/* ---------- Eigene Reihenfolge: Fächer, Bereiche und Bausteine (Ordnen-Modus in der Bausteinliste) ----------
   gespeichert als { f: [Fächer], b: { Fach: [Bereiche] }, e: { Bereich: [Einträge] }, z: { Eintrag: Ziel-Bereich } };
   Neues, das in der Liste noch nicht vorkommt, bleibt an seiner gewohnten Stelle (hinter seinem Vorgänger). */
const ordnung = () => { const o = lsGet("abOrdnung", null); return o && typeof o === "object" ? { f: o.f || [], b: o.b || {}, e: o.e || {}, z: o.z || {} } : { f: [], b: {}, e: {}, z: {} }; };
const ordnungFrei = () => { const o = ordnung(); return !o.f.length && !Object.keys(o.b).length && !Object.keys(o.e).length && !Object.keys(o.z).length; };
let bibHeim = new Map(); // Eintrag → Bereich, in dem er ohne eigene Ordnung steht
let bibOrt = new Map(), bibFachReihe = [], bibFachName = new Map(); // Eintrag → Fach (aktuell), Fächer in Reihenfolge, Fachnamen
function nachReihe(liste, key, reihe) {
  if (!reihe?.length) return liste;
  const pos = new Map(reihe.map((k, i) => [k, i]));
  const out = liste.filter(x => pos.has(key(x))).sort((a, b) => pos.get(key(a)) - pos.get(key(b)));
  liste.forEach((x, i) => {
    if (pos.has(key(x))) return;
    let j = i - 1; while (j >= 0 && !out.includes(liste[j])) j--;
    out.splice(j < 0 ? 0 : out.indexOf(liste[j]) + 1, 0, x);
  });
  return out;
}
function ordnungAnwenden(out) {
  const O = ordnung(), alleBer = out.flatMap(f => f.bereiche);
  bibHeim = new Map();
  for (const b of alleBer) for (const it of b.items) if (!bibHeim.has(it.k)) bibHeim.set(it.k, b.id);
  // verschobene Bausteine in ihren neuen Bereich (auch in ein anderes Fach)
  for (const [k, ziel] of Object.entries(O.z)) {
    const zb = alleBer.find(b => b.id === ziel), qb = alleBer.find(b => b.items.some(it => it.k === k));
    if (!zb || !qb || zb === qb) continue;
    const i = qb.items.findIndex(it => it.k === k); zb.items.push(qb.items.splice(i, 1)[0]);
  }
  for (const b of alleBer) b.items = nachReihe(b.items, it => it.k, O.e[b.id]);
  for (const f of out) f.bereiche = nachReihe(f.bereiche.filter(b => b.items.length), b => b.id, O.b[f.key]);
  const fertig = nachReihe(out.filter(f => f.eigene || f.bereiche.length), f => f.key, O.f);
  bibOrt = new Map(); bibFachReihe = fertig.map(f => f.key); bibFachName = new Map(fertig.map(f => [f.key, f.name]));
  for (const f of fertig) for (const b of f.bereiche) for (const it of b.items) if (!bibOrt.has(it.k)) bibOrt.set(it.k, f.key);
  return fertig;
}
/* Vorschau des Bausteins neben der Leiste, wenn der Zeiger kurz auf einem Eintrag ruht (nur mit Maus) */
let bibVsT = 0, bibVsEl = null;
function bibVorschauAus() { clearTimeout(bibVsT); bibVsEl = null; $(".ab-bib-vs")?.remove(); }
function bibVorschauAn(liste) {
  if (!matchMedia("(hover:hover)").matches) return;
  liste.addEventListener("mouseover", e => {
    const el = e.target.closest(".ab-bib-el"); if (!el || bibOrdnen || el.matches(".ab-smg,[data-satz],[data-eigen],[data-sympop]")) return;
    if (el === bibVsEl) return; bibVorschauAus(); bibVsEl = el;
    bibVsT = setTimeout(() => {
      if (bibVsEl !== el || !el.isConnected || $(".ab-geist")) return;
      const w = AB.masse(doc?.s || {}).W - 2 * (doc?.s?.rand ?? 14), svg = vorschauSvg({ typ: el.dataset.typ, preset: el.dataset.preset, vor: el.dataset.vor }, w); if (!svg) return;
      const v = document.createElement("div"); v.className = "ab-bib-vs"; v.innerHTML = svg; document.body.appendChild(v);
      const r = el.getBoundingClientRect(), p = $("#abBib").getBoundingClientRect(), h = v.offsetHeight;
      v.style.left = p.right + 10 + "px"; v.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top + r.height / 2 - 28)) + "px";
    }, 320);
  });
  liste.addEventListener("mouseout", e => { const el = e.target.closest(".ab-bib-el"); if (el && !el.contains(e.relatedTarget)) bibVorschauAus(); });
  liste.addEventListener("pointerdown", bibVorschauAus, true);
}
/* Lehrplan-Überschriften: kleines „?“ dahinter öffnet eine kurze Erklärung (js/blatt/lehrplan-hilfe.js, aus den Lehrplänen zusammengefasst) */
const lphKnopf = k => window.LP_HILFE?.[k] ? `<span class="ab-lph" role="button" tabindex="0" data-lph="${esc(k)}" aria-label="Was gehört dazu?">?</span>` : "";
// „?“ bricht nie allein in die nächste Zeile: letztes Wort und „?“ bleiben zusammen
const lphMit = (name, k) => { const kn = lphKnopf(k); if (!kn) return esc(name); const m = String(name).match(/^(.*\s)?(\S+)$/); return `${esc(m?.[1] || "")}<span class="ab-lph-nw">${esc(m?.[2] || name)}${kn}</span>`; };
function lphZu() { $(".ab-lph-pop")?.remove(); $$(".ab-lph.an").forEach(x => x.classList.remove("an")); }
function lphAuf(knopf) {
  const offen = knopf.classList.contains("an"); lphZu(); if (offen) return;
  const h = window.LP_HILFE[knopf.dataset.lph]; if (!h) return;
  const name = knopf.parentElement.textContent.replace(/\?$/, "").trim();
  const pop = document.createElement("div"); pop.className = "ab-lph-pop";
  pop.innerHTML = `<b>${esc(name)}</b><small>${esc(h.h)}</small><p>${esc(h.k)}</p><ul>${h.p.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <div class="ab-lph-q">${h.q.map(q => `<span>${esc(q.l)} <a class="quelle" href="#" data-pdf="${esc(q.pdf)}" data-tip="${esc(q.t + "\nöffnet das PDF auf S. " + q.pdf.split("|")[2])}">S. ${esc(q.s)}</a></span>`).join("")}</div>`;
  document.body.appendChild(pop); knopf.classList.add("an");
  const r = knopf.getBoundingClientRect(), bib = $("#abBib")?.getBoundingClientRect(), w = pop.offsetWidth, hh = pop.offsetHeight;
  let x = bib && bib.right + 8 + w < innerWidth ? bib.right + 8 : Math.max(8, Math.min(innerWidth - w - 8, r.left - 10)), y = bib && x >= bib.right ? r.top - 14 : r.bottom + 8;
  pop.style.left = x + "px"; pop.style.top = Math.max(8, Math.min(innerHeight - hh - 8, y)) + "px";
  pop.addEventListener("click", e => { if (e.target.closest("[data-pdf]")) setTimeout(lphZu, 0); });
}
document.addEventListener("pointerdown", e => { if ($(".ab-lph-pop") && !e.target.closest(".ab-lph-pop, .ab-lph")) lphZu(); }, true);
document.addEventListener("keydown", e => { if (e.key === "Escape" && $(".ab-lph-pop")) { e.stopImmediatePropagation(); lphZu(); } }, true);
addEventListener("hashchange", lphZu);

function fachHtml(f) {
  let inhalt;
  if (f.eigene) inhalt = `<div class="ab-ber-flat">${f.eigene.map(e => `<div class="ab-bib-eigen"><button class="ab-bib-el" data-typ="${esc(e.typ)}" data-eigen="${esc(e.id)}" data-such="${esc((e.name + " meine eigene").toLowerCase())}">${svgP(B[e.typ]?.ic)}<span>${esc(e.name)}</span></button><button class="ab-bib-weg" data-eigenweg="${esc(e.id)}" data-tip="Entfernen">${IC.zu}</button></div>`).join("")}</div>`;
  else { let lb0 = null; inhalt = f.bereiche.map(b => { const lb = lbVon(f.key, b.name0 || b.name), lk = `l:${f.key}:${lb}`, tr = lb && lb !== lb0 ? `<div class="ab-lb" data-nk="${esc(lk)}"><em>${lphMit(nameVon(lk, lb), "lb:" + f.key + "|" + lb)}</em></div>` : ""; lb0 = lb || lb0; return tr + (b.name
    ? `<div class="ab-kat ab-unterkat ab-ber${b.items.some(it => it.gr) ? " mit-gr" : ""}${bibOffen.has(b.id) ? " offen" : ""}" data-kat="${esc(b.id)}" data-ber="${esc(b.id)}" data-such-ber="${esc((b.name + " " + (b.name0 || "") + " " + (lb ? nameVon(lk, lb) + " " + lb : "")).toLowerCase())}"><button class="ab-kat-kopf" data-nk="${esc("b:" + b.id)}">${IC.pfeil}<em>${klName(b.name, b.kl)}${lphKnopf(f.key + "|" + (b.name0 || b.name))}</em><span>${berN(b)}</span></button><div class="ab-kat-inhalt">${berEls(b)}</div></div>`
    : `<div class="ab-ber-flat" data-ber="${esc(b.id)}">${berEls(b)}${f.key === "text" ? `<button class="ab-bib-el" data-sympop="1" data-such="symbol">${svgP("M4 4h7v7H4zM17.5 4a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M7.5 13.5l4 7h-8zM14 14h7v7h-7z")}<span class="ab-bib-name">Symbol</span></button>` : ""}</div>`); }).join(""); }
  return `<div class="ab-kat ab-fach${f.key === bibFach ? " an" : ""}" data-kat="${esc(f.key)}" data-fach="${esc(f.key)}"><button class="ab-kat-kopf" data-nk="${esc("f:" + f.key)}">${IC.pfeil}<span class="ab-fach-name">${esc(f.name)}</span><span>${f.n}</span></button><div class="ab-kat-inhalt ab-fach-inhalt">${inhalt}</div></div>`;
}
function bibElAn(wurzel) {
  $$(".ab-bib-el[data-satz], .ab-bib-el[data-samml]", wurzel).forEach(el => { el.onclick = ev => { ev.stopPropagation(); sammlungOeffnen(el); }; el.oncontextmenu = ev => bibMenue(ev, el); });
  $$(".ab-bib-el:not([data-sympop]):not([data-satz]):not([data-samml])", wurzel).forEach(el => { el.onpointerdown = ev => { if (ev.button === 0) ziehStart(ev, { neu: el.dataset.typ, eigen: el.dataset.eigen, preset: el.dataset.preset, vor: el.dataset.vor, el }); }; el.oncontextmenu = ev => bibMenue(ev, el); });
}
/* Lange Namen in der zweispaltigen Bausteinliste: passt ein Name nicht sauber in eine halbe Spalte
   (ein Wort müsste mitten drin brechen oder es würden mehr als zwei Zeilen), bekommt er die ganze Breite. */
function bibBreiten(wurzel = $("#abBib .ab-bib-liste")) {
  if (!wurzel) return;
  const grids = $$(".ab-ber>.ab-kat-inhalt, .ab-ber-flat, .ab-var-grp", wurzel).filter(g => g.offsetWidth);
  for (const g of grids) for (const kind of g.children) {
    const el = kind.matches(".ab-bib-el") ? kind : kind.querySelector(":scope>.ab-var-zeile>.ab-bib-el, :scope>.ab-bib-el"); if (!el || !el.offsetWidth) continue;
    kind.classList.remove("ab-bib-lang");
    const n = el.querySelector(".ab-bib-name") || el, lh = parseFloat(getComputedStyle(el).lineHeight) || 15;
    const zuEng = el.scrollWidth > el.clientWidth + 1 || n.scrollWidth > n.clientWidth + 1 || n.getBoundingClientRect().height > lh * 2.4;
    if (zuEng) kind.classList.add("ab-bib-lang");
  }
  /* zweizeiliger Name allein in seiner Reihe: daneben ist ohnehin frei → einzeilig über die volle Breite */
  for (const g of grids) {
    const kinder = [...g.children].filter(k => k.offsetWidth && !k.classList.contains("ab-bib-lang") && !k.matches(".ab-var-zw, .ab-zw"));
    for (const kind of kinder) {
      const el = kind.matches(".ab-bib-el") ? kind : kind.querySelector(":scope>.ab-var-zeile>.ab-bib-el"); if (!el) continue;
      const n = el.querySelector(".ab-bib-name") || el, lh = parseFloat(getComputedStyle(el).lineHeight) || 15;
      const allein = !kinder.some(k => k !== kind && Math.abs(k.offsetTop - kind.offsetTop) < 2);
      if (allein && n.getBoundingClientRect().height > lh * 1.4) kind.classList.add("ab-bib-lang");
    }
  }
}
let bibBreitenRO = null;
function fachWaehlen(k) {
  if (!istSchmal() && !bibZu && k === bibFach) { bibUmschalten(false); return; }
  bibFach = k; lsSet("abBibFach", k);
  $$("#abBib .ab-rail [data-rail]").forEach(b => b.classList.toggle("an", b.dataset.rail === k));
  $$("#abBib .ab-fach").forEach(s => s.classList.toggle("an", s.dataset.fach === k));
  requestAnimationFrame(() => bibBreiten());
  const s = $("#abBibSuche"); if (s?.value) { s.value = ""; s.oninput({ target: s }); }
  $("#abBib .ab-bib-panel")?.scrollTo(0, 0);
  if (!istSchmal() && bibZu) bibUmschalten(true);
}
function baueBib() {
  namenAnwenden();
  const bib = $("#abBib");
  const daten = bibDaten();
  if (!["fav", "zul"].includes(bibFach) && !daten.some(f => f.key === bibFach) && daten[0]) bibFach = daten[0].key;
  if (!daten.some(f => f.key === bibFach) && !["fav", "zul"].includes(bibFach)) bibFach = daten.find(f => f.key === "mathe")?.key || daten[0]?.key;
  const railKn = (k, kurz, lang, ic) => `<button data-rail="${esc(k)}" class="${k === bibFach ? "an" : ""}" data-tip="${esc(lang)}">${svgP(ic)}<span>${esc(kurz)}</span></button>`;
  bib.innerHTML = `<nav class="ab-rail">${daten.map(f => { const r = RAIL[f.key] || [f.name, null, "M5 5h14v14H5z"]; return railKn(f.key, abNamen["f:" + f.key] || r[0], f.name !== f.name0 ? f.name : r[1] || f.name, r[2]); }).join("")}
      <i class="ab-rail-tr"></i>${railKn("fav", RAIL_EXTRA.fav[0], "Favoriten", RAIL_EXTRA.fav[1])}${railKn("zul", RAIL_EXTRA.zul[0], "Zuletzt benutzt", RAIL_EXTRA.zul[1])}
      <button class="ab-rail-browser" data-browser="1" data-tip="Alle Bausteine mit Vorschau">${svgP(RAIL_EXTRA.browser[1])}<span>Browser</span></button><button class="ab-rail-designer" data-designer="1" data-tip="Eigenes Aufgabenformat gestalten">${svgP(RAIL_EXTRA.designer[1])}<span>Designer</span></button></nav>
    <div class="ab-bib-panel"><div class="ab-bib-kopf"><div class="ab-bib-suche">${IC.suche}<input type="search" id="abBibSuche" placeholder="Baustein suchen"></div><button class="ab-ordnen-kn${bibOrdnen ? " an" : ""}" data-ordnen="1" data-tip="Reihenfolge ändern">${svgP(ORD_IC)}</button><button class="ab-zuklapp" data-tip="Einklappen">${IC.links}</button></div>
    ${bibOrdnen ? `<div class="ab-ord-leiste"><button class="ab-bbk-knopf" data-ord="zurueck"${ordnungFrei() ? " disabled" : ""}>Zurücksetzen</button><button class="ab-bbk-knopf haupt" data-ord="fertig">Fertig</button></div>` : ""}
    <div class="ab-schnell">${[["ueberschrift", IC.ueberschrift, "Titel"], ["text", IC.text, "Text"], ["bild", IC.bild, "Bild"], ["kasten", IC.kategorie, "Kasten"], ["tabelle", IC.tabelle, "Tabelle"], ["linien", IC.linien, "Linien"], ["linie", IC.trenner, "Trenner"], ["umbruch", IC.umbruch, "Umbruch"]].filter(([t]) => B[t]).map(([t, ic, n]) => `<button class="ab-bib-el ab-schnell-el" data-typ="${t}" data-such="" data-tip="${esc(B[t].name)}">${ic}<span>${n}</span></button>`).join("")}<button class="ab-bib-el ab-schnell-el" data-sympop="1" data-such="" data-tip="Symbol">${symIc("schreiben")}<span>Symbol</span></button></div>
    <div class="ab-bib-liste">${daten.map(fachHtml).join("")}${["fav", "zul"].map(k => `<div class="ab-kat ab-fach ab-fach-extra${k === bibFach ? " an" : ""}" data-kat="${k}" data-fach="${k}"><button class="ab-kat-kopf">${IC.pfeil}${k === "fav" ? "Favoriten" : "Zuletzt benutzt"}</button><div class="ab-kat-inhalt ab-fach-inhalt">${extraInhalt(k)}</div></div>`).join("")}</div></div>`;
  const liste = $(".ab-bib-liste", bib);
  if (!bib.dataset.nkAn) {
    bib.dataset.nkAn = "1";
    bib.addEventListener("contextmenu", e => {
      if (bibOrdnen || e.target.closest(".ab-bib-el")) return;
      const r = e.target.closest(".ab-rail [data-rail]");
      if (r) { if (["fav", "zul"].includes(r.dataset.rail)) return; return kopfMenue(e, "f:" + r.dataset.rail, $(`#abBib .ab-fach[data-fach="${CSS.escape(r.dataset.rail)}"] .ab-fach-name`) || r.querySelector("span")); }
      const h = e.target.closest("[data-nk]"); if (!h) return;
      kopfMenue(e, h.dataset.nk, h.querySelector(":scope > em, :scope > .ab-fach-name") || h);
    });
  }
  $("#abBibSuche").oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    liste.classList.toggle("sucht", !!q);
    $$(".ab-bib-el", liste).forEach(el => el.hidden = q && !el.dataset.such.includes(q));
    if (q) {
      $$(".ab-ber[data-such-ber]", liste).forEach(b => { if (b.dataset.suchBer.includes(q)) $$(".ab-bib-el", b).forEach(el => el.hidden = false); });
      $$(".ab-var-zw[data-such-gr]", liste).forEach(z => { if (z.dataset.suchGr.includes(q)) $$(".ab-bib-el", z.parentElement).forEach(el => el.hidden = false); });
      $$(".ab-zw[data-such-gr]", liste).forEach(z => { if (!z.dataset.suchGr.includes(q)) return; let n = z.nextElementSibling; while (n && !n.matches(".ab-zw")) { if (n.matches(".ab-bib-el")) n.hidden = false; $$(".ab-bib-el", n).forEach(el => el.hidden = false); n = n.nextElementSibling; } });
    }
    $$(".ab-smg", liste).forEach(el => { const n = q ? AB.sammlungTreffer(el.dataset.samml, q) : 0, z = el.querySelector(".ab-satz-n"); if (q) el.hidden = !n && !el.dataset.such.includes(q); z.textContent = n ? n + " Treffer" : z.dataset.n; z.classList.toggle("treffer", !!n); });
    $$(".ab-bib-eigen", liste).forEach(w => w.hidden = w.firstElementChild.hidden);
    $$(".ab-kat", liste).forEach(k => { k.classList.toggle("treffer", !!q); k.hidden = q && !$$(".ab-bib-el:not([hidden])", k).length; });
    $$(".ab-ber-flat", liste).forEach(f => f.hidden = q && !$$(".ab-bib-el:not([hidden])", f).length);
    $$(".ab-zw", liste).forEach(z => { let n = z.nextElementSibling, tr = false; while (n && !n.matches(".ab-zw")) { if (!n.hidden) tr = true; n = n.nextElementSibling; } z.hidden = q && !tr; });
    $$(".ab-lb", liste).forEach(z => z.hidden = !!q);
    varSuche(liste, q);
    $(".ab-schnell", bib).hidden = !!q;
    requestAnimationFrame(() => bibBreiten(liste));
  };
  bib.classList.toggle("ordnen", bibOrdnen);
  ordnenAnmelden(bib);
  bib.onclick = e => {
    if (Date.now() - geistKlick < 600) return; // nachlaufender Klick nach dem Einfügen per Finger
    if (e.target.closest("[data-ordnen]")) { ordnenModus(!bibOrdnen); return; }
    const oa = e.target.closest("[data-ord]");
    if (oa) { if (oa.dataset.ord === "fertig") ordnenModus(false); else ABFrage.frage({ titel: "Reihenfolge zurücksetzen?", text: "Fächer, Bereiche und Bausteine", ja: "Zurücksetzen" }).then(ok => { if (ok) { lsSet("abOrdnung", null); baueBib(); meldung("Reihenfolge zurückgesetzt"); } }); return; }
    const r = e.target.closest("[data-rail]"); if (r) { if (bibOrdnen && r.dataset.rail === bibFach) return; fachWaehlen(r.dataset.rail); return; }
    if (e.target.closest("[data-browser]")) { bausteinBrowser(); return; }
    if (e.target.closest("[data-designer]")) { formatOeffnen(null); return; }
    const lph = e.target.closest(".ab-lph"); if (lph) { e.stopPropagation(); if (!bibOrdnen) lphAuf(lph); return; }
    const kk = e.target.closest(".ab-kat-kopf");
    if (kk) { if (!kk.parentElement.matches(".ab-fach")) { katKlapp(kk.closest(".ab-kat"), bibOffen); requestAnimationFrame(() => bibBreiten()); } return; }
    if (e.target.closest(".ab-zuklapp")) bibUmschalten();
    const w = e.target.closest("[data-eigenweg]");
    if (w) { const eg = ABSpeicher.eigene().find(x => x.id === w.dataset.eigenweg); if (eg) eigenesWeg(eg, "Aus „Meine Bausteine“ entfernen?", baueBib); }
  };
  $$("[data-sympop]", bib).forEach(el => el.onclick = e => { e.stopPropagation(); symbolWahl(el); });
  bibElAn(bib);
  /* Breite der Liste ändert sich (Fachwechsel, Einklappen, Fenstergröße) → lange Namen neu verteilen */
  bibBreitenRO?.disconnect(); let bbT = 0;
  bibBreitenRO = new ResizeObserver(() => { cancelAnimationFrame(bbT); bbT = requestAnimationFrame(() => bibBreiten(liste)); });
  bibBreitenRO.observe(liste); requestAnimationFrame(() => bibBreiten(liste));
  $(".ab-bib-panel", bib).addEventListener("scroll", bibVorschauAus, { passive: true });
  bibVorschauAn(liste);
}

/* Ordnen-Modus: Fächer (Leiste), Bereiche (Überschriften) und Bausteine per Ziehen umstellen; Bausteine auch in andere Bereiche/Fächer.
   Maus: ziehen; Finger: kurz halten, dann ziehen (sonst scrollt die Liste normal). Über einem anderen Fach kurz verweilen → Liste wechselt dorthin. */
const ORD_IC = "M7 4v16M3.5 7.5L7 4l3.5 3.5M17 20V4M13.5 16.5L17 20l3.5-3.5";
let bibOrdnen = false, ordKlick = 0, ordZug = null;
function ordnenModus(an) {
  bibOrdnen = an;
  if (an) { const s = $("#abBibSuche"); if (s?.value) { s.value = ""; s.oninput({ target: s }); } }
  baueBib();
  if (an && !istSchmal() && bibZu) bibUmschalten(true);
}
function ordnungSpeichern() {
  const O = ordnung();
  O.f = $$("#abBib .ab-rail [data-rail]").map(b => b.dataset.rail).filter(k => !["fav", "zul"].includes(k));
  for (const fach of $$("#abBib .ab-bib-liste > .ab-fach:not(.ab-fach-extra)")) {
    const ber = $$(":scope > .ab-fach-inhalt > [data-ber]", fach); if (!ber.length) continue;
    O.b[fach.dataset.fach] = ber.map(c => c.dataset.ber);
    for (const c of ber) {
      const grid = c.matches(".ab-ber") ? c.querySelector(":scope > .ab-kat-inhalt") : c;
      const keys = [...grid.children].map(x => x.dataset.ok).filter(Boolean);
      O.e[c.dataset.ber] = keys;
      for (const k of keys) { if (bibHeim.get(k) && bibHeim.get(k) !== c.dataset.ber) O.z[k] = c.dataset.ber; else delete O.z[k]; }
    }
  }
  lsSet("abOrdnung", O);
}
function ordnenAnmelden(bib) {
  if (bib.dataset.ordAn) return; bib.dataset.ordAn = "1";
  bib.addEventListener("pointerdown", ordnenDown, true);
  // im Ordnen-Modus kein Einfügen, keine Pop-ups, kein Kontextmenü an Bausteinen
  bib.addEventListener("click", e => { if (!bibOrdnen) return; if (Date.now() - ordKlick < 400 || e.target.closest(".ab-bib-liste [data-ok]")) { e.stopPropagation(); e.preventDefault(); } }, true);
  bib.addEventListener("contextmenu", e => { if (bibOrdnen && e.target.closest(".ab-bib-liste, .ab-rail")) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.addEventListener("keydown", e => { if (bibOrdnen && e.key === "Escape" && $("#abBib")) { e.stopImmediatePropagation(); if (ordZug) ordZug.ab(); else ordnenModus(false); } }, true);
  addEventListener("touchmove", e => { if (ordZug?.laeuft) e.preventDefault(); }, { passive: false });
}
function ordnenDown(ev) {
  if (!bibOrdnen || ev.button > 0 || ordZug) return;
  const t = ev.target; let art, el;
  if ((el = t.closest(".ab-rail [data-rail]")) && !["fav", "zul"].includes(el.dataset.rail)) art = "fach";
  else if ((el = t.closest(".ab-bib-liste .ab-fach:not(.ab-fach-extra) .ab-ber > .ab-kat-kopf"))) { art = "ber"; el = el.parentElement; }
  else if ((el = t.closest(".ab-bib-liste [data-ok]"))) art = "el";
  else return;
  ev.stopPropagation();
  const finger = ev.pointerType !== "mouse", x0 = ev.clientX, y0 = ev.clientY, bib = $("#abBib"), panel = $(".ab-bib-panel", bib);
  let geist, marke, ziel = null, railT = 0, railK = "", scrollV = 0, raf = 0, px = x0, py = y0;
  const z = ordZug = { laeuft: false };
  const halte = finger ? setTimeout(() => los(), 300) : 0;
  if (!finger) ev.preventDefault();
  function los() {
    z.laeuft = true; navigator.vibrate?.(12);
    const r = el.getBoundingClientRect();
    geist = el.cloneNode(true); geist.classList.add("ab-ord-geist"); geist.removeAttribute("data-ok");
    geist.style.width = r.width + "px"; geist.style.left = r.left + "px"; geist.style.top = r.top + "px";
    document.body.appendChild(geist);
    marke = document.createElement("div"); marke.className = "ab-ord-marke"; marke.hidden = true; document.body.appendChild(marke);
    el.classList.add("ab-ord-weg"); bib.classList.add("zieht", "zieht-" + art);
    z.dx = x0 - r.left; z.dy = y0 - r.top;
    raf = requestAnimationFrame(rollen); zeige();
  }
  const setzeMarke = (l, t2, w, h) => { marke.hidden = false; Object.assign(marke.style, { left: l + "px", top: t2 + "px", width: w + "px", height: h + "px" }); };
  function zeige() {
    geist.style.transform = `translate(${px - x0}px, ${py - y0}px)`;
    $$(".ab-ord-ziel", bib).forEach(x => x.classList.remove("ab-ord-ziel"));
    ziel = null; marke.hidden = true;
    const unter = document.elementFromPoint(px, py); if (!unter || !bib.contains(unter)) { railK = ""; clearTimeout(railT); return; }
    if (art === "fach") {
      const b = unter.closest(".ab-rail [data-rail]"); if (!b || b === el || ["fav", "zul"].includes(b.dataset.rail)) return;
      const r = b.getBoundingClientRect(), vor = py < r.top + r.height / 2;
      ziel = { b, vor }; setzeMarke(r.left + 4, (vor ? r.top : r.bottom) - 1.5, r.width - 8, 3); return;
    }
    if (art === "ber") {
      const c = unter.closest(".ab-fach.an [data-ber]"); if (!c || c === el) return;
      const r = c.getBoundingClientRect(), vor = py < r.top + r.height / 2;
      ziel = { c, vor }; setzeMarke(r.left, (vor ? r.top : r.bottom) - 1.5, r.width, 3); return;
    }
    // Baustein: über einem anderen Fach kurz verweilen → dorthin wechseln
    const rb = unter.closest(".ab-rail [data-rail]");
    if (rb && !["fav", "zul"].includes(rb.dataset.rail)) {
      rb.classList.add("ab-ord-ziel"); ziel = { fach: rb.dataset.rail };
      if (railK !== rb.dataset.rail) { railK = rb.dataset.rail; clearTimeout(railT); if (railK !== bibFach) railT = setTimeout(() => { fachWaehlen(railK); }, 450); }
      return;
    }
    railK = ""; clearTimeout(railT);
    const it = unter.closest(".ab-fach.an [data-ok]");
    if (it && it !== el && !it.contains(el)) {
      const r = it.getBoundingClientRect(), vor = px < r.left + r.width / 2;
      ziel = { it, vor }; setzeMarke((vor ? r.left : r.right) - 1.5, r.top + 2, 3, r.height - 4); return;
    }
    const c = unter.closest(".ab-fach.an [data-ber]");
    if (c) { const r = c.getBoundingClientRect(); ziel = { c }; c.classList.add("ab-ord-ziel"); setzeMarke(r.left, r.bottom - 1.5, r.width, 3); }
  }
  function rollen() {
    if (!z.laeuft) return;
    const r = (art === "fach" ? $(".ab-rail", bib) : panel)?.getBoundingClientRect(), rand = 48;
    if (r) { scrollV = py < r.top + rand ? -Math.ceil((r.top + rand - py) / 4) : py > r.bottom - rand ? Math.ceil((py - r.bottom + rand) / 4) : 0;
      if (scrollV) { (art === "fach" ? $(".ab-rail", bib) : panel).scrollBy(0, scrollV); z.neu = true; } }
    if (z.neu) { z.neu = false; zeige(); }   // höchstens einmal pro Bild messen
    raf = requestAnimationFrame(rollen);
  }
  const bewegt = e => {
    if (e.pointerId !== ev.pointerId) return;
    px = e.clientX; py = e.clientY;
    if (!z.laeuft) { const d = Math.hypot(px - x0, py - y0); if (finger) { if (d > 8) ende(false); } else if (d > 5) los(); return; }
    e.preventDefault(); z.neu = true;
  };
  const los2 = e => { if (e.pointerId === ev.pointerId) ende(z.laeuft && e.type === "pointerup"); };
  z.ab = () => ende(false);
  function ende(ablegen) {
    clearTimeout(halte); clearTimeout(railT); cancelAnimationFrame(raf);
    removeEventListener("pointermove", bewegt, true); removeEventListener("pointerup", los2, true); removeEventListener("pointercancel", los2, true);
    const lief = z.laeuft; z.laeuft = false; ordZug = null;
    geist?.remove(); marke?.remove(); el.classList.remove("ab-ord-weg"); bib.classList.remove("zieht", "zieht-" + art);
    $$(".ab-ord-ziel", bib).forEach(x => x.classList.remove("ab-ord-ziel"));
    if (lief) ordKlick = Date.now();
    if (!ablegen || !ziel) return;
    if (art === "fach" || art === "ber") { const n = ziel.b || ziel.c; n.parentElement.insertBefore(el, ziel.vor ? n : n.nextSibling); }
    else if (ziel.it) ziel.it.parentElement.insertBefore(el, ziel.vor ? ziel.it : ziel.it.nextSibling);
    else {
      const c = ziel.c || $$(`#abBib .ab-fach[data-fach="${CSS.escape(ziel.fach)}"] > .ab-fach-inhalt > [data-ber]`).pop(); if (!c) return;
      (c.matches(".ab-ber") ? c.querySelector(":scope > .ab-kat-inhalt") : c).appendChild(el);
    }
    ordnungSpeichern();
    const sy = panel?.scrollTop; baueBib(); const p2 = $("#abBib .ab-bib-panel"); if (p2 && sy != null) p2.scrollTop = sy;
  }
  addEventListener("pointermove", bewegt, true); addEventListener("pointerup", los2, true); addEventListener("pointercancel", los2, true);
}

/* ---------- Auswahl-Pop-up für fertiges Material ----------
   Satz (zusammengehörige Blätter, z. B. Reflexionskarten): alle vorgewählt.
   Sammlung (Textaufgaben, Kopiervorlagen eines Bereichs): Gruppen als Chips, Suche, Mehrfachauswahl. */
const satzCfg = key => { const e = AB.materialSatz?.(key); return e ? { id: "satz:" + key, name: e.ort?.name || e.name, bereich: "", kl: e.ort?.kl || "", quelle: e.ort?.quelle || "", ref: e.ref, vorwahl: true, zul: blattRec(e),
  ansichten: [{ name: "", gruppen: [{ name: "", items: e.seiten.map((x, i) => ({ id: x.id, name: x.label, sub: x.sub || "", typ: "material", d: { blatt: key, seite: i, seiteVon: key }, r: x.r, such: (x.label + " " + (x.sub || "")).toLowerCase() })) }] }] } : null; };
function sammlungOeffnen(el, q) {
  const s = $("#abBibSuche"), frage = (q ?? (el.closest("#abBib .ab-bib-liste") ? s?.value : "") ?? "").trim();
  if (el.dataset.samml) { const c = AB.sammlung(el.dataset.samml); if (c) sammlungPopup({ ...c, zul: sammlRec(c.id) }, { q: frage && AB.sammlungTreffer(c.id, frage.toLowerCase()) ? frage : "" }); }
  else { const c = satzCfg(el.dataset.satz); if (c) sammlungPopup(c); }
}
/* Vorschau eines fertigen Blatts (mehrere Bausteine): erste Seite, wie sie eingefügt aussehen würde */
function blattVorschau(x) {
  const key = "bv:" + x.id + ":" + (doc?.s?.klasse || "") + (doc?.s?.lin || "");
  if (vorschauCache.has(key)) return vorschauCache.get(key);
  try {
    const t = { ...JSON.parse(JSON.stringify(doc)), id: "bv", name: x.titel || x.name, frei: [] };
    t.s.titel = x.titel || x.name;
    t.bs = x.bs.map((y, i) => { const b = neuerBaustein(y.typ); Object.assign(b, JSON.parse(JSON.stringify(y.d))); if (i < x.bs.length - 1) delete b.herkunft; B[y.typ].gen?.(b); return b; });
    return vorschau(t, key);
  } catch (e) { console.warn(e); return ""; }
}
/* Vorschau einer Stationskarte: ganze Karte ohne Nummer (die steht am Haken und läuft durch) */
function stVorschau(x) {
  const key = "st:" + x.id; if (bsVorschauCache.has(key)) return bsVorschauCache.get(key);
  let s = "";
  try {
    const c = AB.ctxBaustein(AB.ctxBasis(doc), neuerBaustein("stationen"), 194), zeichne = () => B.stationen.vorschauKarte(x.id, c), svg = AB.txPause ? AB.txPause(zeichne) : zeichne();
    s = `<svg viewBox="-6 -24 206 304" preserveAspectRatio="xMidYMid meet" fill="#16202b" stroke="none">${svg}</svg>`;
  } catch (err) { console.warn(err); }
  bsVorschauCache.set(key, s); return s;
}
function sammlungPopup(cfg, o = {}) {
  $(".ab-satz-bg")?.remove();
  const w = AB.masse(doc?.s || {}).W - 2 * (doc?.s?.rand ?? 14);
  let rv = lsGet("abRefVar", "1"), rf = lsGet("abRefFarbe", "beige");
  let ans = 0, chip = "", kl = "", st = "", q = (o.q || "").trim().toLowerCase();
  if (q) ans = Math.max(0, cfg.ansichten.findIndex(a => a.gruppen.some(g => g.items.some(x => (x.such + " " + g.name.toLowerCase()).includes(q)))));
  if (o.ans) ans = Math.max(0, cfg.ansichten.findIndex(a => a.name === o.ans));
  const alleItems = () => cfg.ansichten.flatMap(a => a.gruppen.flatMap(g => g.items));
  const gew = new Set(cfg.vorwahl ? alleItems().map(x => x.id) : cfg.gewaehlt || []);
  const KLR = ["1/2", "1", "2", "2/3", "3", "4", "2–4"];
  const kls = [...new Set(cfg.ansichten.flatMap(a => a.gruppen.flatMap(g => [g.kl, ...g.items.map(x => x.kl)]).filter(Boolean)))].sort((a, b) => KLR.indexOf(a) - KLR.indexOf(b));
  /* „1/2“ passt zu Blattklasse 1 und 2 */
  const klTeile = x => { const m = String(x).match(/^(\d)–(\d)$/); return m ? Array.from({ length: m[2] - m[1] + 1 }, (_, i) => String(+m[1] + i)) : String(x).split("/"); };
  const klPasst = (x, k) => !k || !x || x === k || klTeile(x).includes(k) || klTeile(k).includes(x);
  { const bk = String(doc?.s?.klasse || ""); if (kls.length > 1 && bk) kl = kls.find(k => k === bk) || kls.find(k => klPasst(k, bk)) || ""; }
  const viele = alleItems().length > 8;
  const ov = document.createElement("div"); ov.className = "ab-satz-bg";
  const seg = (k, opts, akt) => `<div class="ab-seg klein" data-sk="${k}">${opts.map(([v, n]) => `<button data-v="${esc(v)}" class="${akt === v ? "an" : ""}">${esc(n)}</button>`).join("")}</div>`;
  const unter = [cfg.bereich, cfg.kl ? "Kl. " + cfg.kl : "", cfg.quelle].filter(Boolean).join(" · ");
  ov.innerHTML = `<div class="ab-satz${viele ? " gross" : ""}${cfg.vorwahl ? " vorwahl" : ""}" role="dialog" aria-label="${esc(cfg.name)}">
    <div class="ab-satz-kopf"><span class="ab-satz-ic">${satzIc}</span><div class="ab-satz-titel"><b>${esc(cfg.name)}</b>${unter ? `<small>${esc(unter)}</small>` : ""}</div><div class="ab-satz-opt"></div>
      ${viele ? `<div class="ab-bib-suche ab-satz-suche">${IC.suche}<input type="search" placeholder="Suchen" value="${esc(o.q || "")}"></div>` : ""}<button class="ab-ik" data-sa="zu" data-tip="Schließen (Esc)">${IC.zu}</button></div>
    <div class="ab-satz-filter"></div><div class="ab-satz-inhalt"></div>
    <div class="ab-satz-fuss"><button class="ab-satz-alle" data-sa="alle"></button><span></span><button class="knopf" data-sa="mischen" hidden data-tip="Zufällige Aufgaben mit den gewählten Filtern">${IC.wuerfel}Mischen</button><button class="knopf haupt" data-sa="ein"></button></div></div>`;
  const optEl = $(".ab-satz-opt", ov), filterEl = $(".ab-satz-filter", ov), inhalt = $(".ab-satz-inhalt", ov), inp = $(".ab-satz-suche input", ov);
  const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; io.unobserve(en.target); const x = sicht().find(y => y.id === en.target.dataset.vs); if (x) en.target.innerHTML = cfg.stationen ? stVorschau(x) : x.bs ? blattVorschau(x) : vorschauSvg({ typ: x.typ, vor: JSON.stringify(x.d) }, x.typ === "regel" ? Math.round(w * .62) : w); }), { root: inhalt, rootMargin: "300px" });
  const gruppen = () => cfg.ansichten[ans].gruppen.filter(g => (!chip || g.name === chip) && (q || klPasst(g.kl, kl)))
    .map(g => ({ ...g, items: g.items.filter(x => (!st || !x.sterne || String(x.sterne) === st) && (q ? (x.such + " " + g.name.toLowerCase()).includes(q) : klPasst(x.kl, kl))) })).filter(g => g.items.length);
  const sicht = () => gruppen().flatMap(g => g.items);
  const bildVon = x => { const e = cfg.ref && AB.materialSatz(x.d.blatt); return AB.materialBild(e ? AB.materialBlatt(e, x.d.seite, rv, rf) : x.id); };
  const karte = x => `<button class="ab-satz-k${gew.has(x.id) ? " an" : ""}${x.tag === "Wissen" ? " zeile" : ""}" data-id="${esc(x.id)}">${x.typ === "material"
      ? `<span class="ab-satz-bild" style="aspect-ratio:1/${x.r}"><img src="${bildVon(x)}" alt="" loading="lazy" draggable="false"></span>`
      : `<span class="ab-satz-bild vs${x.bs || cfg.stationen ? " seite" : ""}" data-vs="${esc(x.id)}"></span>`}<i class="ab-satz-haken"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><b>${x.tag ? `<em class="ab-satz-tag ${esc(x.tag.toLowerCase().replace(/[^a-zäöü]/g, ""))}">${esc(x.tag)}</em>` : ""}${kls.length > 1 ? klName(x.name, x.kl) : esc(x.name)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</button>`;
  const fuss = () => {
    // Stationen: am Haken steht die Nummer, die die Station auf dem Blatt bekommt
    if (cfg.stationen) { const g = alleItems().filter(x => gew.has(x.id)), n0 = cfg.ersetze ? +cfg.ersetze.nr || 1 : B.stationen.buendeln([], doc.bs).nr;
      $$(".ab-satz-k", inhalt).forEach(el => { const i = g.findIndex(x => x.id === el.dataset.id); el.querySelector(".ab-satz-haken").textContent = i < 0 ? "" : n0 + i; }); }
    const n = gew.size, vis = sicht(), alle = vis.length && vis.every(x => gew.has(x.id)), mat = alleItems().filter(x => gew.has(x.id)).every(x => x.typ === "material" || x.bs);
    const al = $('[data-sa="alle"]', ov), weg = alle || (!cfg.vorwahl && n > 0 && vis.length > 12);
    al.textContent = weg ? (cfg.vorwahl ? "Keine auswählen" : "Auswahl aufheben") : "Alle auswählen"; al.dataset.weg = weg ? "1" : ""; al.hidden = !vis.length || (!weg && !cfg.vorwahl && !cfg.stationen && vis.length > 12);
    const mi = $('[data-sa="mischen"]', ov); if (mi) mi.hidden = !cfg.ansichten[ans]?.sterne || !AB.kurzaufgabenMischen;
    const kn = $('[data-sa="ein"]', ov); kn.disabled = !n; const kaAlle = n > 1 && alleItems().filter(x => gew.has(x.id)).every(x => x.typ === "kurzaufgaben");
    kn.innerHTML = cfg.ersetze ? "Übernehmen" : IC.plus + (cfg.stationen && n ? `${n} ${n === 1 ? "Station" : "Stationen"} einfügen` : kaAlle ? `${n} Aufgaben als eine Übung einfügen` : n ? `${n} ${mat ? (n === 1 ? "Blatt" : "Blätter") : n === 1 ? "Baustein" : "Bausteine"} einfügen` : "Einfügen");
  };
  const zeigeInhalt = () => {
    const gs = gruppen();
    inhalt.innerHTML = gs.length ? gs.map(g => `${g.name && !chip ? `<h3>${esc(g.name)}<span>${g.items.length}</span></h3>` : ""}<div class="ab-satz-raster">${g.items.map(karte).join("")}</div>`).join("") : `<p class="ab-bib-leer">Nichts gefunden.</p>`;
    inhalt.scrollTop = 0; $$("[data-vs]", inhalt).forEach(v => io.observe(v)); fuss();
  };
  const zeigeFilter = () => {
    const a = cfg.ansichten[ans], namen = a.gruppen.filter(g => klPasst(g.kl, kl) && g.items.some(x => klPasst(x.kl, kl))).map(g => g.name).filter(Boolean);
    if (chip && !namen.includes(chip)) chip = "";
    optEl.innerHTML = cfg.ref ? seg("rv", [["1", "Variante 1"], ["2", "Variante 2"]], rv) + seg("rf", [["beige", "Beige"], ["blau", "Blau"]], rf) : "";
    filterEl.innerHTML = (namen.length > 1 ? `<div class="ab-satz-chips">${[["", "Alle"], ...namen.map(n => [n, n])].map(([v, t]) => `<button data-chip="${esc(v)}" class="${chip === v ? "an" : ""}">${esc(t)}</button>`).join("")}</div>` : "<span></span>")
      + (a.sterne ? seg("st", [["", "Alle"], ["1", "★"], ["2", "★★"], ["3", "★★★"]], st) : "")
      + (kls.length > 1 ? seg("kl", [["", "Alle Klassen"], ...kls.map(k => [k, "Kl. " + k])], kl) : "")
      + (cfg.ansichten.length > 1 ? seg("ans", cfg.ansichten.map((x, i) => [String(i), x.name]), String(ans)) : "");
    filterEl.hidden = !filterEl.textContent.trim();
  };
  const zu = () => { io.disconnect(); ov.remove(); document.removeEventListener("keydown", taste, true); };
  const ein = nur => {
    const sel = nur ? [nur] : alleItems().filter((x, i, l) => gew.has(x.id) && l.findIndex(y => y.id === x.id) === i); if (!sel.length) return;
    zu(); if (cfg.ref) { lsSet("abRefVar", rv); lsSet("abRefFarbe", rf); }
    // Auswahl eines vorhandenen Stationen-Bausteins ändern (Karten aus anderen Themen bleiben)
    if (cfg.ersetze) { const b = doc.bs.find(x => x.id === cfg.ersetze.id); if (b) { const da = new Set(alleItems().map(x => x.id)); merken(); b.karten = [...b.karten.filter(id => !da.has(id)), ...sel.map(x => x.id)]; B[b.typ].gen(b); geaendert(true); zeigeEig(); } return; }
    if (cfg.zul) zuletztMerken({ neu: cfg.zul.typ, rec: cfg.zul });
    // fertige Blätter (mehrere Bausteine): alle Aufgaben einzeln, eigene Nummern, nicht mit Nachbarn zusammenführen
    // Quellenangabe nur einmal je Blatt (an der letzten Aufgabe)
    const teile = sel.flatMap(x => x.bs ? x.bs.map((y, i) => i < x.bs.length - 1 && y.d.herkunft ? { ...y, d: { ...y.d, herkunft: undefined } } : y) : [x]), mehr = sel.some(x => x.bs);
    // Kurzaufgaben: mehrere gewählte als EINE Übung untereinander (a, b, c …)
    const ka = teile.filter(x => x.typ === "kurzaufgaben");
    if (ka.length > 1) { const i0 = teile.indexOf(ka[0]); teile.splice(0, teile.length, ...teile.filter(x => x.typ !== "kurzaufgaben")); teile.splice(Math.min(i0, teile.length), 0, { typ: "kurzaufgaben", d: { ...ka[0].d, ids: ka.flatMap(x => x.d.ids) } }); }
    // Stationen: alle gewählten in einem Baustein, fortlaufend nummeriert
    if (cfg.stationen) { teile.splice(0, teile.length, { typ: "stationen", d: B.stationen.buendeln(teile.map(x => x.d), doc.bs) });
      if (doc.name === "Arbeitsblatt" && (doc.s.titel || "Arbeitsblatt") === "Arbeitsblatt") doc.name = doc.s.titel = cfg.bereich; }
    const bs = teile.map(x => { const b = neuerBaustein(x.typ); Object.assign(b, JSON.parse(JSON.stringify(x.d)), cfg.ref ? { rv, rf } : {}); B[x.typ].gen?.(b); return b; });
    const leer = !doc.bs.some(b => !B[b.typ]?.umbruch);
    if (mehr && platzZiel) platzZiel.nachbar = null;
    if (mehr && leer && sel.length === 1 && sel[0].titel && (doc.s.titel || "Arbeitsblatt") === "Arbeitsblatt") { doc.s.titel = sel[0].titel; if (/^Arbeitsblatt( \d+)?$/.test(doc.name || "Arbeitsblatt")) doc.name = sel[0].titel; }
    einfuegen(bs[0]);
    if (bs.length > 1) { for (const b of bs.slice(1)) { const i = doc.bs.findIndex(x => x.id === wahl); doc.bs.splice(i + 1, 0, b); wahl = b.id; } geaendert(true); }
    if (istSchmal()) bibUmschalten(false);
  };
  const taste = ev => { if (ev.key === "Escape") { ev.stopImmediatePropagation(); if (inp && inp.value) { inp.value = ""; q = ""; zeigeInhalt(); } else zu(); }
    else if (ev.key === "Enter" && ev.target !== inp) { ev.preventDefault(); ev.stopImmediatePropagation(); ein(); } };
  if (inp) inp.oninput = () => { q = inp.value.trim().toLowerCase(); zeigeInhalt(); };
  ov.onclick = ev => {
    if (ev.target === ov) return zu();
    const k = ev.target.closest(".ab-satz-k"); if (k) { const id = k.dataset.id; gew.has(id) ? gew.delete(id) : gew.add(id); $$(".ab-satz-k", inhalt).forEach(el => el.dataset.id === id && el.classList.toggle("an", gew.has(id))); return fuss(); }
    const c = ev.target.closest("[data-chip]"); if (c) { chip = c.dataset.chip; zeigeFilter(); return zeigeInhalt(); }
    const sb = ev.target.closest("[data-sk] button"); if (sb) { const sk = sb.parentElement.dataset.sk, v = sb.dataset.v;
      if (sk === "rv") rv = v; else if (sk === "rf") rf = v; else if (sk === "kl") kl = v; else if (sk === "st") st = v; else if (sk === "ans") ans = +v;
      zeigeFilter(); return zeigeInhalt(); }
    const a = ev.target.closest("[data-sa]")?.dataset.sa;
    if (a === "zu") zu(); else if (a === "ein") ein();
    else if (a === "mischen") ein({ id: "mix", typ: "kurzaufgaben", d: AB.kurzaufgabenMischen(cfg.bereich, chip, st, 6) });
    else if (a === "alle") { const vis = sicht(), alle = !!ev.target.closest("[data-sa]").dataset.weg; if (alle) gew.clear(); else vis.forEach(x => gew.add(x.id)); $$(".ab-satz-k", inhalt).forEach(el => el.classList.toggle("an", gew.has(el.dataset.id))); fuss(); }
  };
  ov.ondblclick = ev => { const k = ev.target.closest(".ab-satz-k"), x = k && alleItems().find(y => y.id === k.dataset.id); if (x) ein(x); };
  ov.oncontextmenu = ev => { const k = ev.target.closest(".ab-satz-k"), x = k && alleItems().find(y => y.id === k.dataset.id), qid = x?.q || cfg.q; if (qid) buchMenue(ev, qid, zu); };
  document.body.appendChild(ov); zeigeFilter(); zeigeInhalt(); document.addEventListener("keydown", taste, true);
}

/* ---------- Baustein-Browser: alle Bausteine mit echter Vorschau ---------- */
const bsVorschauCache = new Map();
function vorschauSvg(r, w) {
  const key = recKey(r) + "|" + w; if (bsVorschauCache.has(key)) return bsVorschauCache.get(key);
  let s = "";
  try {
    const e = r.preset && presetVon(r.preset);
    const b = neuerBaustein(e ? e.typ : r.typ);
    if (e) { Object.assign(b, JSON.parse(JSON.stringify(e.d || {}))); B[e.typ].gen?.(b); }
    if (r.vor) { Object.assign(b, JSON.parse(r.vor)); B[r.typ].gen?.(b); }
    const res = AB.rendere(b, AB.ctxBaustein(AB.ctxBasis(doc), b, w), 1), h = Math.max(12, res?.h || 12);
    if (res?.svg) s = `<svg viewBox="-3 -3 ${w + 6} ${Math.min(h, w * .66) + 6}" preserveAspectRatio="xMidYMin meet" fill="#16202b" stroke="none">${res.svg}</svg>`;
  } catch (err) { console.warn(err); }
  bsVorschauCache.set(key, s); return s;
}
/* Einträge eines Bereichs als einheitliche Datensätze (Baustein-Browser, Portal-Suche) */
const recsVon = b => b.items.map(it => it.gr && it.r ? (r => ({ ...r, name: it.gr + ": " + r.name, such: (it.gr + " " + (it.gr0 || "") + " " + (r.such || r.name)).toLowerCase() }))(recBro(it.r)) : it.r ? recBro(it.r) : (d => d.liste ? { typ: d.typ, vor: JSON.stringify(d.liste.vor), name: d.liste.name, ic: d.ic, such: (d.liste.name + " " + d.name + " " + (d.such || "")).toLowerCase() } : { typ: d.typ, name: d.name, ic: d.ic, such: (d.name + " " + (d.such || "")).toLowerCase() })(it.d));
/* Verzeichnis aller Bausteine für die Portal-Suche (tools/bausteine_index.py schreibt es nach daten/bausteine-suche.json;
   ist der Editor schon geladen, nimmt die Suche diese Liste direkt – mit eigenen Namen und ohne ausgeblendete Bausteine) */
function bausteinListe() {
  const text = h => String(h ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(), out = [];
  for (const f of bibDaten()) {
    if (f.eigene) { for (const e of f.eigene) out.push({ k: "eigen:" + e.id, n: e.name, f: "eigene", b: f.name, ic: B[e.typ]?.ic || "" }); continue; }
    for (const b of f.bereiche) recsVon(b).forEach((r, i) => {
      const it = b.items[i], d = it.d, v = d && !d.liste ? varianten(d) : null, name = text(r.name);
      const e = { k: it.k, n: name, f: f.key, b: b.name || f.name, ic: r.ic || B[r.typ]?.ic || "" }, kl = r.kl || B[r.typ]?.klasse;
      if (kl) e.kl = kl; if (r.n) e.z = r.n;
      const wv = v ? [...new Set(v.gruppen.flatMap(g => g[1].map(o => text(o[1]))))].filter(x => x && x !== name) : []; if (wv.length) e.v = wv;
      const da = new Set(name.toLowerCase().split(/\s+/)), s = [...new Set(text(r.such || d?.such || "").toLowerCase().split(/\s+/))].filter(w => w.length > 2 && !da.has(w)).join(" "); if (s) e.s = s;
      out.push(e);
    });
  }
  return out;
}
function bausteinZeigen(k) {
  if (k.startsWith("eigen:")) {
    if (bibFach !== "eigene") fachWaehlen("eigene");
    if (istSchmal() ? !bibAuf : bibZu) bibUmschalten(true);
    const el = $(`#abBib [data-eigen="${CSS.escape(k.slice(6))}"]`);
    if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("ab-gesucht"); setTimeout(() => el.classList.remove("ab-gesucht"), 2600); }
    return;
  }
  bausteinBrowser(k);
}
function bausteinBrowser(ziel) {
  $(".ab-bro-bg")?.remove();
  const daten = bibDaten().filter(f => !f.eigene);
  const w = AB.masse(doc?.s || {}).W - 2 * (doc?.s?.rand ?? 14);
  let fach = ["fav", "zul"].includes(bibFach) || !daten.some(f => f.key === bibFach) ? (daten.find(f => f.key === "mathe") || daten[0]).key : bibFach, ber = null, q = "";
  let zielRec = null;
  if (typeof ziel === "string") for (const f of daten) for (const b of f.bereiche) { const i = b.items.findIndex(it => it.k === ziel); if (i >= 0 && !zielRec) { zielRec = recsVon(b)[i]; fach = f.key; ber = f.bereiche.filter(x => x.name).length > 1 ? b.name || null : null; } }
  const ov = document.createElement("div"); ov.className = "ab-bro-bg";
  const navKn = (k, name, n, ic) => `<button data-bf="${esc(k)}">${svgP(ic)}<span>${esc(name)}</span>${n != null ? `<small>${n}</small>` : ""}</button>`;
  ov.innerHTML = `<div class="ab-bro"><div class="ab-bro-kopf">${IC.suche}<input type="search" placeholder="Baustein suchen"><button class="knopf leise" data-bro="designer">${svgP(RAIL_EXTRA.designer[1])}Eigenes Format gestalten</button><button class="ab-ik" data-bro="zu" data-tip="Schließen (Esc)">${IC.zu}</button></div>
    <div class="ab-bro-k"><nav class="ab-bro-nav">${navKn("fav", "Favoriten", favDa().length, RAIL_EXTRA.fav[1])}${navKn("zul", "Zuletzt", null, RAIL_EXTRA.zul[1])}<i></i>
      ${daten.map(f => navKn(f.key, f.name.replace(" (Praxis Grundschule)", ""), f.n, (RAIL[f.key] || [])[2])).join("")}</nav>
    <div class="ab-bro-in"><div class="ab-bro-chips"></div><div class="ab-bro-raster"></div></div></div></div>`;
  document.body.appendChild(ov);
  const chips = $(".ab-bro-chips", ov), raster = $(".ab-bro-raster", ov), inp = $("input", ov), inEl = $(".ab-bro-in", ov);
  const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; io.unobserve(en.target); const r = JSON.parse(en.target.dataset.rec); en.target.innerHTML = vorschauSvg(r, w); }), { root: inEl, rootMargin: "300px" });
  const karte = r => `<div class="ab-bro-karte${r.samml || satzVon(r) ? " stapel" : ""}" data-rec="${esc(JSON.stringify({ typ: r.typ, preset: r.preset, vor: r.vor, name: r.name, ic: r.ic, satz: satzVon(r) || undefined, samml: r.samml, kl: r.kl, unter: r.unter, n: r.n, themen: r.themen }))}"><div class="ab-bro-vs" data-rec="${esc(JSON.stringify({ typ: r.typ, preset: r.preset, vor: r.vor }))}"></div><b>${r.samml || satzVon(r) ? satzIc : svgP(r.ic)}<span>${klName(r.name, r.kl || B[r.typ]?.klasse)}${r.themen ? `<small class="th">${esc((q || fach === "fav" || fach === "zul") && r.unter ? r.unter : r.themen)}</small>` : ""}</span>${(r.samml || satzVon(r)) && r.n ? `<i class="ab-satz-n${q && r.samml ? " treffer" : ""}">${q && r.samml ? (AB.sammlungTreffer(r.samml, q) || r.n) + " Treffer" : r.n}</i>` : ""}</b><button class="ab-bro-stern${istFav(r) ? " an" : ""}" data-tip="Favorit">${svgP(RAIL_EXTRA.fav[1])}</button></div>`;
  const zeige = () => {
    $$("[data-bf]", ov).forEach(b => b.classList.toggle("an", !q && b.dataset.bf === fach));
    let gruppen;
    if (q) {
      const tr = r => (r.such || r.name.toLowerCase()).includes(q) || (r.samml && AB.sammlungTreffer(r.samml, q) > 0);
      gruppen = daten.map(f => [f.name, f.bereiche.flatMap(recsVon).filter(tr)]).filter(g => g[1].length);
      chips.innerHTML = "";
    } else if (fach === "fav" || fach === "zul") {
      gruppen = [[null, fach === "fav" ? favDa() : zulDa()]]; chips.innerHTML = "";
    } else {
      const f = daten.find(x => x.key === fach), bs = f.bereiche.filter(b => b.name);
      if (ber && !bs.some(b => b.name === ber)) ber = null;
      chips.innerHTML = bs.length > 1 ? [["", "Alle"], ...bs.map(b => [b.name, b.name])].map(([v, t]) => `<button data-bc="${esc(v)}" class="${(ber || "") === v ? "an" : ""}">${esc(t)}</button>`).join("") : "";
      gruppen = f.bereiche.filter(b => !ber || b.name === ber).map(b => [ber || bs.length < 2 ? null : b.name, recsVon(b)]);
    }
    raster.innerHTML = gruppen.length && gruppen.some(g => g[1].length) ? gruppen.map(([n, rs]) => `${n ? `<h3>${esc(n)}<span>${rs.length}</span></h3>` : ""}<div class="ab-bro-gitter">${rs.map(karte).join("")}</div>`).join("")
      : `<p class="ab-bib-leer">${q ? "Nichts gefunden." : fach === "fav" ? "Noch keine Favoriten – Stern an einer Karte anklicken." : "Noch nichts eingefügt."}</p>`;
    inEl.scrollTop = 0;
    $$(".ab-bro-vs", raster).forEach(v => io.observe(v));
  };
  const zu = () => { io.disconnect(); ov.remove(); document.removeEventListener("keydown", taste, true); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); if (q) { inp.value = ""; q = ""; zeige(); } else zu(); } };
  document.addEventListener("keydown", taste, true);
  inp.oninput = () => { q = inp.value.trim().toLowerCase(); zeige(); };
  ov.onclick = e => {
    if (e.target === ov || e.target.closest('[data-bro="zu"]')) return zu();
    if (e.target.closest('[data-bro="designer"]')) { zu(); return formatOeffnen(null); }
    const bf = e.target.closest("[data-bf]"); if (bf) { fach = bf.dataset.bf; ber = null; q = ""; inp.value = ""; return zeige(); }
    const bc = e.target.closest("[data-bc]"); if (bc) { ber = bc.dataset.bc || null; return zeige(); }
    const st = e.target.closest(".ab-bro-stern"); if (st) { const r = JSON.parse(st.closest(".ab-bro-karte").dataset.rec); favUmschalten(r); st.classList.toggle("an", istFav(r)); const n = $('[data-bf="fav"] small', ov); if (n) n.textContent = favDa().length; return; }
    const sk = e.target.closest(".ab-bro-karte.stapel"); if (sk) { const r = JSON.parse(sk.dataset.rec), frage = q; zu(); sammlungOeffnen({ dataset: { samml: r.samml, satz: r.satz }, closest: () => null }, frage); }
  };
  ov.onpointerdown = e => {
    const k = e.target.closest(".ab-bro-karte"); if (!k || e.target.closest(".ab-bro-stern") || e.button > 0) return;
    const r = JSON.parse(k.dataset.rec), sx = e.clientX, sy = e.clientY;
    if (r.satz || r.samml) return; // Sätze und Sammlungen: Klick öffnet die Auswahl
    const weg = m => { if (Math.hypot(m.clientX - sx, m.clientY - sy) > 6) { ov.classList.add("zieht"); document.removeEventListener("pointermove", weg); } };
    const ende = () => { document.removeEventListener("pointermove", weg); document.removeEventListener("pointerup", ende); if (ov.classList.contains("zieht")) zu(); };
    document.addEventListener("pointermove", weg); document.addEventListener("pointerup", ende);
    ziehStart(e, { neu: r.typ, preset: r.preset, vor: r.vor, klick: zu });
  };
  zeige();
  if (zielRec) {
    const s = JSON.stringify([zielRec.typ, zielRec.preset, zielRec.vor, zielRec.samml]);
    const kt = $$(".ab-bro-karte", raster).find(x => { const r = JSON.parse(x.dataset.rec); return JSON.stringify([r.typ, r.preset, r.vor, r.samml]) === s; });
    [$(`[data-bf="${CSS.escape(fach)}"]`, ov), $(".ab-bro-chips .an", ov)].forEach(x => x?.scrollIntoView({ block: "nearest", inline: "center" })); // Leisten am Handy
    if (kt) { kt.classList.add("ziel"); inEl.scrollTop += kt.getBoundingClientRect().top - inEl.getBoundingClientRect().top - Math.max(20, (inEl.clientHeight - kt.offsetHeight) / 2); }
    return;
  }
  if (!beruehrung()) inp.focus({ preventScroll: true });
}

/* ---------- Seiten zeichnen ---------- */
function zeichne() {
  if (!doc || !$("#abSeiten")) return;
  L = layout(doc, { loes: zeigeLoes, editor: true });
  k = kBerechnen();
  PLAETZE = plaetzeFinden();
  if (platzZiel && !PLAETZE.some(q => q.index === platzZiel.index && q.seite === platzZiel.seite && q.neben === platzZiel.neben)) platzZiel = null;
  else if (platzZiel) platzZiel.nr = PLAETZE.findIndex(q => q.index === platzZiel.index && q.seite === platzZiel.seite && q.neben === platzZiel.neben);
  const box = $("#abSeiten");
  box.style.setProperty("--k", k);
  const pct = (v, g) => (v / g * 100) + "%";
  const seitlich = wzSeitlich();
  const L0 = L;
  box.innerHTML = L0.seiten.map(p => { const L = seiteL(p); return `<div class="ab-seite ${p.fmt === "quer" ? "quer" : "hoch"}" data-seite="${p.nr}" style="width:${L.W * k}px;height:${L.H * k}px">${seiteSvg(L0, p, doc, { id: "e" })}${formatKnopf(p)}
    ${lochMarken(p)}<div class="ab-treffer">${p.nr === 0 && !geteilt && !p.vorlage ? `<div class="ab-kopfrand" style="left:0;top:0;width:100%;height:${pct(Math.max(6, L.m + p.dy), L.H)}"></div>` : ""}${p.nr === 0 && L.kopf.h ? `<div class="ab-bs ab-kopfwahl ${wahl === "#kopf" ? "gewaehlt" : ""}" data-kopf="1" style="left:${pct(L.m + p.dx, L.W)};top:${pct(L.m + p.dy, L.H)};width:${pct(L.cw, L.W)};height:${pct(L.kopf.h + .5, L.H)}">${wahl === "#kopf" && !geteilt && beruehrung() ? `<div class="ab-bs-wz"><span class="ab-bs-name">Kopf</span><button data-k="hoch" data-tip="Linie höher (↑)">${IC.hoch}</button><button data-k="runter" data-tip="Linie tiefer (↓)">${IC.runter}</button><button data-k="linie" data-tip="${doc.s.kopfLinie === false ? "Linie zeigen" : "Linie entfernen (Entf)"}">${doc.s.kopfLinie === false ? IC.plus : IC.muell}</button></div>` : ""}</div>` : ""}${[...p.stuecke].sort((a, b) => (b.frei && b.b.umfluss === "hinter") - (a.frei && a.b.umfluss === "hinter")).map(st => {
      const def = B[st.b.typ];
      const h = st.umbruch ? 0 : Math.max(st.h, 4);
      return `<div class="ab-bs ${st.b.id === wahl ? "gewaehlt" : ""} ${st.umbruch ? "umbruch" : ""} ${st.off > 0 ? "fortsetzung" : ""} ${st.frei ? "frei" : ""}" data-id="${esc(st.b.id)}" data-typ="${esc(st.b.typ)}" style="left:${pct(st.x, L.W)};top:${pct(st.y, L.H)};width:${pct(st.w, L.W)};height:${st.umbruch ? "0" : pct(h, L.H)}">${st.umbruch ? `<span class="ab-umbruch">Seitenumbruch</span>` : ""}
        ${!st.umbruch && !geteilt ? zonenHtml(st) : ""}
        ${!geteilt && !st.off && def?.warnung?.(st.b) ? `<span class="ab-bs-warn">${esc(def.warnung(st.b))}</span>` : ""}
        ${st.b.id === wahl && !st.umbruch && !geteilt ? (st.frei ? (st.b.typ === "bild" || st.b.typ === "qr" ? ["ol", "or", "ul", "ur"].map(e => `<span class="ab-rand ab-reck ${e}" data-rand="${e[1]}"${e[0] === "o" ? " data-oben" : ""}></span>`).join("") : `<span class="ab-rand links" data-rand="l"></span><span class="ab-rand rechts" data-rand="r"></span>`) : def?.druckvorlage ? "" : griffe(st.b)) : ""}
        ${st.b.id === wahl && !geteilt && (st.r.zieh || anzahlFeld(st.b)) && st.off + st.h >= st.ganz - .01 ? `<span class="ab-unten" data-tip="${esc(hoeheTipp(st))}"></span>` : ""}
        ${st.b.id === wahl && !geteilt && (st.r.zieh || anzahlFeld(st.b)) && !st.off ? `<span class="ab-oben" data-tip="${esc(hoeheTipp(st))}"></span>` : ""}
        ${st.b.id === wahl && !st.off && !geteilt ? wzHtml(st, seitlich) : ""}</div>`;
    }).join("")}
    ${platzHtml(p)}${geteilt ? "" : quelleFehltHtml(p)}
    ${geteilt ? "" : symGriffe(p, L)}
    ${(doc.frei || []).filter(f => (f.seite || 0) === p.nr).map(f => `<div class="ab-frei ${f.sym ? "sym" : ""} ${f.id === wahlFrei ? "gewaehlt" : ""}" data-frei="${esc(f.id)}" style="left:${pct(f.x, L.W)};top:${pct(f.y, L.H)};width:${pct(f.w, L.W)};height:${pct(f.w * (f.ratio || .75), L.H)}"><span class="ab-griff"></span></div>`).join("")}
    </div></div>`; }).join("") + (doc.bs.length || geteilt ? "" : `<div class="ab-leer-hinweis" style="width:${L.W * k}px">${tn() && istHandy() ? "Unten auf „Baustein“ tippen, um Aufgaben hinzuzufügen." : istSchmal() ? "Mit + Bausteine hinzufügen." : "Bausteine links anklicken oder auf das Blatt ziehen."}</div>`);
  $$("[data-bqfehlt]", box).forEach(b => { b.onpointerdown = e => e.stopPropagation(); b.onclick = e => { e.stopPropagation(); const p = L.seiten.find(x => x.nr === +b.dataset.bqfehlt), da = new Set(); if (p) quellenErgaenzen(AB.bq.seite(doc, p).fehlt.filter(x => !da.has(x.src) && da.add(x.src))); }; });
  $$(".ab-fmt", box).forEach(b => { b.onpointerdown = e => e.stopPropagation(); b.onclick = e => { e.stopPropagation(); if (b.dataset.seiteweg != null) seiteLoeschen(+b.dataset.seiteweg); else seiteFormat(+b.dataset.fmtseite); }; });
  zonenEngen(box);
  inlinePos(); elPos(); mehrMarken(); a4Knopf(); linGriffe(); bibZiel();
  fmtZustand(); selbstVerdecktZeigen(); wzHalten();
}
/* „Quelle fehlt“ unten an der Seite: nur im Editor, nie im Druck. Ein Tipp fragt nach der Quelle. */
function quelleFehltHtml(p) {
  const n = new Set(AB.bq.seite(doc, p).fehlt.map(x => x.src)).size;
  return n ? `<button type="button" class="ab-bqfehlt" data-bqfehlt="${p.nr}" data-tip="Quelle eintragen">${n === 1 ? "Quelle fehlt" : n + " Quellen fehlen"}</button>` : "";
}
async function quellenErgaenzen(liste) {
  for (const { b, src } of liste) {
    if (b.typ) { wahl = b.id; wahlFrei = null; } else { wahlFrei = b.id; wahl = null; }
    zeichne(); zeigeEig(); $(b.typ ? `.ab-bs[data-id="${b.id}"]` : `[data-frei="${b.id}"]`)?.scrollIntoView({ block: "nearest" });
    if (!await quelleAendern(b, [{ src, q: null }])) return false;
  }
  return true;
}
/* Vor Druck, PDF und Word: an fehlende Quellen erinnern. true = weiter */
async function quellenPruefen(ja) {
  if (geteilt) return true;
  const l = AB.bq.fehlend(doc, layout(doc, { loes: false })), n = new Set(l.map(x => x.src)).size; if (!n) return true;
  const w = await ABFrage.frage({ titel: n === 1 ? "Bei einem Bild fehlt die Quelle" : `Bei ${n} Bildern fehlt die Quelle`, text: "Du kannst sie jetzt eintragen oder ohne Angabe weitermachen.", ja, nein: "Eintragen" });
  if (w === false) await quellenErgaenzen(l);
  return w === true;
}
/* Klickflächen für Texte nur so breit wie der Text selbst (nicht über die ganze Zeile) */
/* Klickflächen der Textfelder auf die Wörter verkleinern. Erst alles messen, dann alles setzen – abwechselnd lesen und
   schreiben erzwingt bei jedem Feld ein neues Layout (das hat das Verschieben von Bildern ruckeln lassen).
   Während gezogen wird, ganz auslassen: nach dem Loslassen wird ohnehin neu gezeichnet. */
function zonenEngen(box) {
  if (document.body.classList.contains("ab-zieht") || document.body.classList.contains("ab-zieht-breite")) return;
  const setzen = [];
  for (const seite of $$(".ab-seite", box)) {
    const zonen = $$(".ab-zone.text:not(.aktiv):not(.voll)", seite); if (!zonen.length) continue;
    const texte = [...seite.querySelectorAll(":scope > svg text")].map(t => t.getBoundingClientRect()).filter(r => r.width > 1);
    for (const z of zonen) {
      const r = z.getBoundingClientRect();
      const drin = texte.filter(t => t.left >= r.left - 2 && t.left < r.right && t.top + t.height / 2 > r.top && t.top + t.height / 2 < r.bottom);
      if (!drin.length) continue;                       // leeres Feld: ganze Breite bleibt anklickbar
      const rechts = Math.max(...drin.map(t => t.right));
      setzen.push([z, Math.min(r.width, Math.max(24, rechts - r.left + 6))]);
    }
  }
  for (const [z, w] of setzen) z.style.width = w + "px";
}
/* Werkzeuge am gewählten Baustein: senkrecht neben dem Blatt, damit nichts verdeckt wird; nur wenn dort kein Platz ist, oberhalb */
const WZ_TN = 62; // Platz neben dem Blatt für die fingergroße Leiste am Tablet
function wzSeitlich() {
  const m = $("#abMitte"); if (!m || !L) return false;
  const cs = getComputedStyle(m), pl = parseFloat(cs.paddingLeft) || 0, rechts = istSchmal() ? parseFloat(cs.paddingRight) || 0 : 28;
  const inhalt = m.clientWidth - pl - (parseFloat(cs.paddingRight) || 0);
  return (inhalt - Math.max(L.W, ...L.seiten.map(p => p.W || 0)) * k) / 2 + rechts >= (tn() ? WZ_TN : 50);
}
/* Tablet: Die Leiste am Baustein bleibt im sichtbaren Bereich, auch wenn der Baustein oben oder unten hinausragt */
function wzHalten() {
  if (!tn() || istHandy()) return;
  const wz = $("#abSeiten .ab-bs.gewaehlt>.ab-bs-wz"), m = $("#abMitte"); if (!wz || !m) return;
  const bs = wz.parentElement.getBoundingClientRect(), v = m.getBoundingClientRect(), h = wz.offsetHeight, seitl = wz.classList.contains("seitlich");
  const normal = seitl ? -2 : -h - 10, oben = v.top + 8 - bs.top, unten = v.bottom - (seitl ? 66 : 8) - h - bs.top; // unten rechts liegt der Knopf „1:1“
  // ganz aus dem Bild gescrollt: nicht am Rand kleben
  const da = bs.bottom > v.top && bs.top < v.bottom;
  wz.style.top = (da ? Math.max(Math.min(normal, unten), oben) : normal) + "px";
}
function wzHtml(st, seitlich) {
  if (!beruehrung()) return ""; // am PC keine Bausteinleiste – Rechtsklick, Entf, Strg+D, Alt+↑/↓ reichen
  const b = st.b, abst = ((st.sp?.W || L.W) - st.x - st.w) * k + (tn() ? 0 : 12);
  return `<div class="ab-bs-wz ${seitlich ? "seitlich" : ""}" ${seitlich ? `style="left:calc(100% + ${Math.round(abst)}px)"` : ""}>${seitlich ? "" : `<span class="ab-bs-name">${esc(B[b.typ]?.name || "")}</span>`}${kannWuerfeln(b) ? `<button data-a="wuerfel" data-tip="Neu würfeln (R)">${IC.wuerfel}</button>` : ""}<button data-a="hoch" data-tip="Nach oben (Alt+↑)">${IC.hoch}</button><button data-a="runter" data-tip="Nach unten (Alt+↓)">${IC.runter}</button><button data-a="kopie" data-tip="Duplizieren (Strg+D)">${IC.kopie}</button><button data-a="weg" data-tip="Löschen (Entf)">${IC.muell}</button>${istSchmal() && !tn() ? `<button data-a="einst" data-tip="Einstellungen">${IC.regler}</button>` : ""}${tn() && beruehrung() ? `<button data-a="menue" data-tip="Weitere Aktionen">${IC.mehrP}</button>` : ""}</div>`;
}
/* Formatknöpfe im Menüband an die aktuelle Auswahl anpassen (ohne das Band neu zu bauen) */
function fmtZustand() {
  if (!$("#abBand [data-fmt]")) return;
  const st = formatStatus() || {}, aus = !formatZiele();
  $$("#abBand [data-fmt]").forEach(b => { b.classList.toggle("an", !!st[b.dataset.fmt]); b.classList.toggle("aus", aus); });
  const fb = $('#abBand [data-band="farbe"]'); if (fb) { fb.classList.toggle("aus", aus); fb.firstElementChild?.style.setProperty("--f", st.farbe || "#16202b"); }
}

/* Maßstab: fester Zoom oder Seitenbreite (rechts immer Platz für die Optionsleiste mitgerechnet, damit das Blatt beim Auswählen nicht springt) */
const MM_PX = 96 / 25.4, TN_EIG_B = 320; // Breite des Einstellungsfelds am Tablet hoch (wie in blatt.css)
function kBerechnen() {
  if (zoom) return zoom * MM_PX * (echt && doc ? AB.ausgabeMass(doc.s, [210, 297])[0] / 210 : 1);
  const ed = $("#abEditor"), W = L ? Math.max(L.W, ...L.seiten.map(p => p.W || 0)) : AB.masse(doc?.s || {}).W;
  if (istSchmal()) return Math.max(.5, Math.min(4.3, ((ed?.clientWidth || innerWidth) - (istHandy() ? 20 : tn() ? 32 : 48) - (tn() && !istHandy() && eigAuf && (wahl || wahlFrei) ? TN_EIG_B : 0)) / W));
  const frei = (ed?.clientWidth || innerWidth) - (geteilt ? 0 : (bibZu ? 60 : 350) + 300) - (geteilt ? 56 : tq() ? 2 * WZ_TN + 4 : 100);
  return Math.max(.8, Math.min(4.3, frei / W));
}
/* Lochung und Heftrand nur am Bildschirm andeuten (DIN ISO 838: Lochmitte 12 mm vom Rand, 80 mm Abstand) */
function lochMarken(p) {
  if (!p.heftSeite || geteilt) return "";
  const L = seiteL(p);
  const pct = (v, g) => (v / g * 100) + "%", senk = p.heftSeite === "links" || p.heftSeite === "rechts", r = 2.75;
  const loecher = [-40, 40].map(o => senk ? [p.heftSeite === "links" ? 12 : L.W - 12, L.H / 2 + o] : [L.W / 2 + o, p.heftSeite === "oben" ? 12 : L.H - 12]);
  const rand = senk ? `left:${pct(p.heftSeite === "links" ? 0 : L.W - L.heftMass, L.W)};top:0;width:${pct(L.heftMass, L.W)};height:100%` : `top:${pct(p.heftSeite === "oben" ? 0 : L.H - L.heftMass, L.H)};left:0;height:${pct(L.heftMass, L.H)};width:100%`;
  return `<div class="ab-heftrand ${p.heftSeite}" style="${rand}"></div>` + loecher.map(([x, y]) => `<div class="ab-loch" style="left:${pct(x - r, L.W)};top:${pct(y - r, L.H)};width:${pct(2 * r, L.W)};height:${pct(2 * r, L.H)}"></div>`).join("");
}
const zonenHtml = st => (st.r.zonen || []).map((z, i) => {
  const y0 = Math.max(z.y, st.off), y1 = Math.min(z.y + z.h, st.off + st.h);
  if (!(y1 > y0)) return "";
  return `<div class="ab-zone ${z.t}${z.voll ? " voll" : ""}${inline && inline.id === st.b.id && inline.zi === i ? " aktiv" : ""}" data-zi="${i}" style="left:calc(1.5mm + ${r2(z.x * k)}px);top:calc(1.5mm + ${r2((y0 - st.off) * k)}px);width:${r2(z.w * k)}px;height:${r2((y1 - y0) * k)}px"></div>`;
}).join("");
const r2 = n => Math.round(n * 100) / 100;

/* ---------- Breite am Rand ziehen ---------- */
function griffe(b) {
  const pos = b.pos || "links", f = bruch(b);
  const l = pos === "rechts" || pos === "mitte" || f > .999, r = pos !== "rechts" || f > .999;
  const sk = AB.skFaktor(b), tip = `Ziehen: Baustein größer oder kleiner${sk !== 1 || f < .999 ? " · Doppelklick: volle Größe" : ""}`;
  const rt = f < .999 ? ` data-tip="Ziehen: Breite ändern · Doppelklick: Breiten der Reihe automatisch"` : "";
  return (l ? `<span class="ab-rand links" data-rand="l"${rt}></span>` : "") + (r ? `<span class="ab-rand rechts" data-rand="r"${rt}></span>` : "")
    + `<span class="ab-ecke links" data-ecke="l" data-tip="${tip}"></span><span class="ab-ecke rechts" data-ecke="r" data-tip="${tip}"></span>${sk !== 1 ? `<span class="ab-sk-wert">${Math.round(sk * 100)} %</span>` : ""}`;
}
/* Ecke ziehen wie in Word: der ganze Baustein wird proportional kleiner oder größer – Breite des Rahmens und Inhalt zusammen,
   die Anordnung bleibt gleich. Danach passt ein weiterer Baustein daneben. (Die Seitengriffe ändern nur die Breite, der Inhalt ordnet sich neu.) */
function eckeZiehen(ev, id, seite) {
  ev.preventDefault(); ev.stopPropagation();
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const r = ev.target.closest(".ab-bs").getBoundingClientRect(), sk0 = AB.skFaktor(b), f0 = bruch(b), x0 = ev.clientX, y0 = ev.clientY;
  const voll = f0 > .999;
  merken();
  const label = document.createElement("div"); label.className = "ab-geist"; document.body.appendChild(label);
  document.body.classList.add("ab-zieht-ecke");
  const mv = m => {
    const dx = (m.clientX - x0) * (seite === "r" ? 1 : -1), dy = m.clientY - y0;
    let s = 1 + (dx / r.width + dy / Math.max(40, r.height)) / 2;
    s = Math.max(.15 / f0, Math.min(1 / f0, Math.max(.3 / sk0, Math.min(2 / sk0, s))));
    let f = f0 * s;
    const schnapp = RASTER.find(v => Math.abs(v - f) < .02); if (schnapp) { f = schnapp; s = f / f0; }
    const sk = Math.round(sk0 * s * 100) / 100;
    if (Math.abs(sk - 1) < .005) delete b.sk; else b.sk = sk; delete b.bfAuto;
    if (f > .999 || (voll && b.items?.length > 1)) { delete b.bf; b.br = "1"; } else { b.bf = Math.round(f * 1000) / 1000; delete b.br; if (voll) b.pos = seite === "r" ? "links" : "rechts"; }
    label.textContent = (schnapp && schnapp < 1 ? ({ .75: "¾", .5: "½", .25: "¼" }[schnapp] || (schnapp > .6 ? "⅔" : "⅓")) + " · " : "") + Math.round(sk * 100) + " %";
    label.style.left = m.clientX + 14 + "px"; label.style.top = m.clientY + 12 + "px";
    planeRender();
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); label.remove(); document.body.classList.remove("ab-zieht-ecke"); geaendert(true); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}
const RASTER = [1, .75, 2 / 3, .5, 1 / 3, .25];
/* Mindestbreite: so schmal, wie der Baustein noch sinnvoll umbricht, ohne stark verkleinert zu werden (wie in Word) */
const MIN_SK = .8, MIN_PT = 7, minCache = new Map();
/* wo nicht Texte, sondern Zeichnungen ineinanderlaufen (Rahmen nebeneinander), hilft nur eine feste Mindestbreite */
const MIN_BF = { vonoben: .5 };
function cwVon(b) { for (const p of L.seiten) if (p.stuecke.some(x => x.b.id === b.id)) return p.cw || L.cw; return L.cw; }
function minBruch(b) {
  const cw = cwVon(b);
  const key = JSON.stringify({ ...b, bf: 0, br: 0, pos: 0, nz: 0 }) + "|" + cw + (doc.s.schrift || "") + (doc.s.groesse || "");
  if (minCache.has(key)) return minCache.get(key);
  const c0 = AB.ctxBasis(doc, false), eigen = AB.skFaktor(b);
  const rnd = f => { const w = (cw + ABSTAND) * f - ABSTAND, bb = { ...b, bf: f }; delete bb.br; return AB.rendere(bb, AB.ctxBaustein(c0, bb, w), 1); };
  // Bausteine, die ihre Schrift selbst verkleinern (z. B. Tabellen): höchstens etwas kleiner als bei halber Breite, Aufgabenstellung höchstens zweizeilig
  const ref = AB.lesbarRef(rnd(.5), b), refKopf = { ...ref, eigen: 0, schrift: ref.schrift ? ref.schrift * .9 / .93 : null };
  /* dazu für alle Bausteine: keine Schrift unter MIN_PT (außer sie ist schon in voller Breite kleiner) und keine neuen Überlappungen */
  const mass = r => AB.lesemass(r.svg, r.br), ganz = mass(rnd(1)), minPt = Math.min(MIN_PT, ganz.pt) - .1;
  const gut = f => { const r = rnd(f); if (r.eng || (r.autoSk && r.autoSk / eigen < MIN_SK - .001) || !AB.lesbarWie(r, refKopf, 2)) return false; const m = mass(r); return m.pt >= minPt && m.ueber <= ganz.ueber; };
  let f = .15;
  if (!gut(.15)) { let lo = .15, hi = 1; if (!gut(1)) hi = 1; else { for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (gut(m)) hi = m; else lo = m; } } f = Math.ceil(hi * 100) / 100; }
  f = Math.max(f, MIN_BF[b.typ] || 0);
  if (minCache.size > 300) minCache.clear();
  minCache.set(key, f); return f;
}
function randZiehen(ev, id, seite, oben) {
  ev.preventDefault(); ev.stopPropagation();
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const bsEl = ev.target.closest(".ab-bs"), seiteEl = ev.target.closest(".ab-seite");
  const P = seiteL(L.seiten[+seiteEl.dataset.seite]), sr = seiteEl.getBoundingClientRect(), mm = sr.width / P.W, r = bsEl.getBoundingClientRect();
  const links = (r.left - sr.left) / mm + 1.5, rechts = (r.right - sr.left) / mm - 1.5, mitte = (links + rechts) / 2;
  if (b.frei) {
    const st = L.seiten.flatMap(p => p.stuecke).find(s => s.b.id === id); if (!st) return;
    const l0 = st.x, r0 = st.x + st.w, bild = b.typ === "bild", unten0 = st.y + (b.fw || st.w) * (b.ratio || .75); merken(); document.body.classList.add("ab-zieht-breite");
    const g0 = b.typ === "qr" ? AB.qrMass(b).g : 0, mitteX = l0 + (st.r.nw || st.w) / 2, px0 = (ev.clientX - sr.left) / mm;
    const mvF = m => { const x = (m.clientX - sr.left) / mm;
      if (g0) {   // QR-Code: der Code wird größer oder kleiner, die Mitte bleibt stehen
        b.groesse = Math.round(Math.max(15, Math.min(70, g0 + 2 * (seite === "r" ? x - px0 : px0 - x)))); b.frei = { seite: b.frei.seite, x: Math.round((mitteX - AB.qrMass(b).w / 2) * 100) / 100, y: b.frei.y }; planeRender(); return;
      }
      if (seite === "r") b.fw = Math.round(Math.max(bild ? 8 : 15, Math.min(bild ? 999 : P.W - l0 - 3, x - l0)) * 10) / 10;
      else { const nx = Math.max(bild ? -20 : 0, Math.min(r0 - (bild ? 8 : 15), x)); b.fw = Math.round((r0 - nx) * 10) / 10; b.frei = { ...b.frei, x: Math.round(nx * 100) / 100 }; }
      if (bild && oben) b.frei = { ...b.frei, y: Math.round(Math.max(0, unten0 - b.fw * (b.ratio || .75)) * 100) / 100 };   // obere Ecke: die Unterkante bleibt stehen
      planeRender(); };
    const upF = () => { document.removeEventListener("pointermove", mvF); document.removeEventListener("pointerup", upF); document.body.classList.remove("ab-zieht-breite"); geaendert(true); };
    document.addEventListener("pointermove", mvF); document.addEventListener("pointerup", upF); return;
  }
  const pos0 = b.pos || "links", voll = bruch(b) > .999, fMin = minBruch(b);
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
    let f = (w + ABSTAND) / (P.cw + ABSTAND);
    const schnapp = RASTER.find(s => Math.abs(s - f) < .018);
    if (schnapp) f = schnapp;
    f = Math.max(.15, Math.min(1, f));
    const zuSchmal = f < fMin; if (zuSchmal) f = fMin;
    b.bf = Math.round(f * 1000) / 1000; delete b.br; delete b.bfAuto;
    label.textContent = zuSchmal ? "Schmaler geht nicht sinnvoll" : schnapp ? ({ 1: "ganz", .75: "¾", .5: "½", .25: "¼" }[schnapp] || (schnapp > .6 ? "⅔" : "⅓")) : Math.round(f * 100) + " %";
    label.style.left = m.clientX + 14 + "px"; label.style.top = m.clientY + 12 + "px";
    planeRender();
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); label.remove(); document.body.classList.remove("ab-zieht-breite"); geaendert(true); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}

/* ---------- Ziehen (Bibliothek → Blatt, Bausteine umsortieren, freie Bilder) ---------- */
let zieh = null, geistKlick = 0;
/* Touch: erst beim Loslassen ausführen und nur, wenn nicht gewischt wurde – sonst baut sich die Seite mitten im Scrollen neu auf */
function nachTipp(e, fn) {
  if (!finger(e)) { fn(); return; }
  const sx = e.clientX, sy = e.clientY;
  const ab = () => { document.removeEventListener("pointerup", up, true); document.removeEventListener("pointercancel", ab, true); };
  const up = u => { ab(); if (Math.hypot(u.clientX - sx, u.clientY - sy) < 10) fn(); };
  document.addEventListener("pointerup", up, true); document.addEventListener("pointercancel", ab, true);
}
function ziehStart(ev, info) {
  if (ev.button > 0) return;
  const sx = ev.clientX, sy = ev.clientY;
  let aktiv = false, geist = null, marke = null, ziel = null;
  // Touch (neue Bedienung): lang drücken = festhalten; danach ziehen verschiebt, loslassen ohne Ziehen öffnet das Menü
  const lang = tn() && finger(ev);
  let gehalten = false, haltEl = null;
  const lt = lang ? setTimeout(() => {
    if (pinch) return;
    gehalten = langDruck = true; navigator.vibrate?.(12);
    haltEl = info.el || ev.target.closest?.(".ab-bs"); haltEl?.classList.add("ab-gehalten");
  }, 420) : 0;
  const bewegen = m => {
    if (!aktiv) {
      if (Math.hypot(m.clientX - sx, m.clientY - sy) < 6) return;
      if (finger(m) && !gehalten) { clearTimeout(lt); return; }
      if (gehalten && info.neu && istSchmal()) bibUmschalten(false); // Schublade geht zu, das Blatt wird sichtbar
      aktiv = true; zieh = info;
      geist = document.createElement("div"); geist.className = "ab-geist";
      geist.textContent = info.vor && info.el ? `${B[info.neu]?.name}: ${info.el.textContent.trim()}` : info.preset ? presetVon(info.preset)?.name || "" : info.eigen ? ABSpeicher.eigene().find(e => e.id === info.eigen)?.name || "" : info.neu ? B[info.neu].name : (B[doc.bs.find(b => b.id === info.id)?.typ]?.name || "");
      geist.style.left = "0px"; geist.style.top = "0px"; geist.style.willChange = "transform";
      document.body.appendChild(geist); document.body.classList.add("ab-zieht");
      marke = document.createElement("div"); marke.className = "ab-marke";
    }
    m.preventDefault();
    geist.style.transform = `translate(${m.clientX + 12}px, ${m.clientY + 10}px)`;
    letzt = m; if (!schrittRaf) schrittRaf = requestAnimationFrame(schritt);
    if (!rollt) rollt = requestAnimationFrame(rollen);
  };
  // Zielsuche (Messen, Marke, Nachbar-Vorschau) höchstens einmal pro Bild – sonst ruckelt das Ziehen bei schnellen Mäusen/Stiften
  let letzt = null, schrittRaf = 0, nachbarKey = "", rollt = 0;
  // am oberen und unteren Rand scrollt das Blatt mit (mit dem Finger gibt es kein Mausrad)
  const rollen = () => {
    rollt = 0; const mi = $("#abMitte"); if (!aktiv || !letzt || !mi) return;
    const r = mi.getBoundingClientRect(), y = letzt.clientY; if (letzt.clientX < r.left || letzt.clientX > r.right) return;
    const d = y < r.top + 60 ? -Math.min(18, (r.top + 60 - y) / 3) : y > r.bottom - 60 ? Math.min(18, (y - r.bottom + 60) / 3) : 0;
    if (!d) return;
    const vor = mi.scrollTop; mi.scrollTop += d;
    if (mi.scrollTop !== vor) { if (!schrittRaf) schrittRaf = requestAnimationFrame(schritt); rollt = requestAnimationFrame(rollen); }
  };
  const schritt = () => {
    schrittRaf = 0; const m = letzt; if (!m || !aktiv) return;
    ziel = ablageZiel(m.clientX, m.clientY, info) || zielBei(m.clientX, m.clientY);
    // an die Stelle, an der der Baustein schon steht: keine Linie, es würde sich nichts ändern
    if (ziel && info.id && !ziel.neben && !ziel.platz && ziel.index != null) { const i = idx(info.id); if ((ziel.index === i || ziel.index === i + 1) && reiheVon(info.id).length === 1) ziel = null; }
    if (ziel) {
      ziel.seite.querySelector(".ab-treffer").appendChild(marke); marke.hidden = false;
      const fl = !!ziel.flaeche;
      marke.classList.toggle("flaeche", fl); marke.classList.toggle("nein", !!ziel.nein); marke.classList.remove("senk");
      geist.dataset.nein = ziel.nein ? "Zu eng nebeneinander" : "";
      Object.assign(marke.style, fl ? { top: ziel.flaeche.y + "px", left: ziel.flaeche.x + "px", width: ziel.flaeche.w + "px", height: ziel.flaeche.h + "px", right: "auto" }
        : { top: ziel.y + "px", left: "", width: "", height: "", right: "" });
      // Nachbarn rücken in der Vorschau schon auf ihre neue Breite (nur neu zeichnen, wenn sich etwas geändert hat)
      const nk = ziel.kasten && !ziel.nein ? JSON.stringify([ziel.flaeche, ziel.kasten]) : "";
      if (nk !== nachbarKey) { nachbarKey = nk; vorschauNachbarn(ziel); }
    }
    else { marke.hidden = true; if (nachbarKey) { nachbarKey = ""; vorschauNachbarn(null); } geist.dataset.nein = ""; }
  };
  const ende = ev => {
    cancelAnimationFrame(schrittRaf); schrittRaf = 0; cancelAnimationFrame(rollt); rollt = 0;
    if (aktiv && letzt && ev?.type === "pointerup") { letzt = ev; schritt(); }   // Ziel genau an der Loslass-Stelle
    document.removeEventListener("pointermove", bewegen); document.removeEventListener("pointerup", ende); document.removeEventListener("pointercancel", ende);
    geist?.remove(); marke?.remove(); vorschauNachbarn(null); document.body.classList.remove("ab-zieht"); zieh = null;
    clearTimeout(lt); langDruck = false; haltEl?.classList.remove("ab-gehalten");
    if (gehalten && !aktiv && ev?.type !== "pointercancel") { // lang gedrückt, nicht gezogen: Menü wie beim Rechtsklick
      if (info.id) menueFuer(info.id, sx, sy);
      else if (info.el) bibMenue({ clientX: sx, clientY: sy, target: info.el, preventDefault() {}, stopPropagation() {} }, info.el);
      return;
    }
    if (ev?.type === "pointercancel" || (!aktiv && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 10)) return; // gescrollt
    if (!aktiv) { info.klick?.(); if (info.neu) { geistKlick = Date.now(); einfuegen(ausInfo(info)); if (istSchmal()) bibUmschalten(false); else if (tq()) bibUmschalten(false); } return; }
    if (!ziel) return;
    if (ziel.platz) { platzAblegen(info, ziel); return; }
    if (ziel.neben && ziel.nein) { meldung("Nebeneinander wären beide zu klein – unter- oder übereinander ablegen"); return; }
    if (ziel.neben) { nebenAblegen(info, ziel); return; }
    if (info.neu) einfuegen(ausInfo(info), ziel.index);
    else {
      const i = idx(info.id); if (i < 0) return;
      let j = ziel.index; if (j > i) j--;
      if (j === i) return;
      const inReihe = reiheVon(info.id).length > 1;
      merken(); ausReiheLoesen(info.id); const [b] = doc.bs.splice(i, 1); doc.bs.splice(j, 0, b);
      // aus einer Spaltenreihe herausgezogen: wieder ganze Breite
      if (inReihe) { delete b.bf; delete b.nz; delete b.pos; b.br = "1"; }
      geaendert(true);
    }
  };
  document.addEventListener("pointermove", bewegen); document.addEventListener("pointerup", ende); document.addEventListener("pointercancel", ende);
}
/* Ziehen an den linken oder rechten Rand eines Bausteins: daneben stellen (Spalten) */
/* ---------- Textfelder frei verschieben: rasten an Kanten und im Abstand einer Aufgabenstellung ein ---------- */
function textFreiZiehen(ev, id, klick) {
  if (ev.button > 0) return;
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const sx = ev.clientX, sy = ev.clientY, bsR = ev.target.closest(".ab-bs").getBoundingClientRect();
  let aktiv = false, linien = [];
  // Finger und Stift: erst festhalten, dann ziehen (Wischen scrollt weiter); festhalten ohne Ziehen öffnet das Menü
  const lang = finger(ev), ziel = ev.target;
  let gehalten = false, haltEl = null;
  const lt = lang ? setTimeout(() => {
    if (pinch) return;
    gehalten = langDruck = true; navigator.vibrate?.(12);
    haltEl = ziel.closest(".ab-bs"); haltEl?.classList.add("ab-gehalten");
  }, 420) : 0;
  // Beim Ziehen wird das Blatt neu gezeichnet; das Scrollen muss deshalb am berührten Element selbst gesperrt sein
  const sperre = m => { if (gehalten && m.cancelable) m.preventDefault(); };
  if (lang) ziel.addEventListener("touchmove", sperre, { passive: false });
  const stVon = () => L.seiten.flatMap(p => p.stuecke).find(s => s.b.id === id && !s.off);
  const linienWeg = () => { linien.forEach(l => l.remove()); linien = []; };
  const linie = (sEl, senk, wert) => {
    const m = $("#abMitte"), mr = m.getBoundingClientRect(), r = sEl.getBoundingClientRect(), l = document.createElement("div");
    l.className = "ab-rastlinie" + (senk ? " senk" : "");
    Object.assign(l.style, senk ? { left: r.left - mr.left + m.scrollLeft + wert * k + "px", top: r.top - mr.top + m.scrollTop + "px", height: r.height + "px" }
      : { left: r.left - mr.left + m.scrollLeft + "px", top: r.top - mr.top + m.scrollTop + wert * k + "px", width: r.width + "px" });
    m.appendChild(l); linien.push(l);
  };
  const istBild = b.typ === "bild", istQr = b.typ === "qr", wieBild = istBild || istQr;   // überall anfassbar, auch zur Mitte einrastend
  let gx = wieBild ? (sx - bsR.left) / k - 1.5 : Math.min((sx - bsR.left) / k, 12), gy = (sy - bsR.top) / k - (wieBild ? 1.5 : 0);
  const bewegen = m => {
    if (!aktiv) {
      if (Math.hypot(m.clientX - sx, m.clientY - sy) < 6) return;
      if (lang && !gehalten) { clearTimeout(lt); return; }
      aktiv = true; merken(); inlineZu(); document.body.classList.add("ab-zieht");
      const st0 = stVon();
      if (!b.frei && st0 && wieBild) { zuFrei(b); gx -= b.frei.x - st0.x; }
      else if (!b.frei && st0) b.frei = { seite: L.seiten.find(p => p.stuecke.includes(st0))?.nr || 0, x: st0.x, y: st0.y };
      if (wahl !== id) { wahl = id; wahlFrei = null; zeigeEig(); }
    }
    m.preventDefault();
    const sEl = document.elementsFromPoint(m.clientX, m.clientY).map(x => x.closest?.(".ab-seite")).find(Boolean); if (!sEl) return;
    const p = L.seiten[+sEl.dataset.seite]; if (!p || p.lhTeil) return;
    const r = sEl.getBoundingClientRect(), st = stVon(), w = istBild ? b.fw || st?.w || 40 : istQr ? AB.qrMass(b).w : st?.w || 40, h = istBild && b.fw ? b.fw * (b.ratio || .75) : st?.h || 8, RAST = 9 / k;
    let x = (m.clientX - r.left) / k - gx, y = (m.clientY - r.top) / k - gy;
    // Rastpunkte: Seitenrand und Kanten der Aufgaben; über einer Aufgabe im Abstand der Aufgabenstellung, darunter im Bausteinabstand
    const Lp = seiteL(p), x0 = Lp.m + (p.dx || 0), y0 = Lp.m + (p.dy || 0) + (p.nr === 0 && L.kopf.h ? L.kopf.h + 5 : 0);
    const xs = [[x0, x0], [x0 + Lp.cw - w, x0 + Lp.cw], ...(wieBild ? [[x0 + (Lp.cw - w) / 2, x0 + Lp.cw / 2]] : [])], ys = [[y0, y0]];
    for (const s of p.stuecke) {
      if (s.frei || s.umbruch || !s.h || s.b.id === id) continue;
      xs.push([s.x, s.x], [s.x + s.w - w, s.x + s.w]);
      ys.push([s.y - 2 - h, s.y - 2], [s.y + s.h + ABSTAND, s.y + s.h + ABSTAND], [s.y, s.y]);
    }
    const naechst = (v, l) => { let best = null; for (const [z, lin] of l) { const d = Math.abs(v - z); if (d <= RAST && (!best || d < best.d)) best = { d, z, lin }; } return best; };
    const bx = naechst(x, xs), by = naechst(y, ys);
    if (bx) x = bx.z; if (by) y = by.z;
    x = Math.max(0, Math.min(p.W - 10, x)); y = Math.max(0, Math.min(p.H - 4, y));
    b.frei = { seite: p.orig ?? p.nr, x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
    zeichne();
    linienWeg(); if (bx) linie(sEl.isConnected ? sEl : $(`.ab-seite[data-seite="${p.nr}"]`), true, bx.lin); if (by) linie(sEl.isConnected ? sEl : $(`.ab-seite[data-seite="${p.nr}"]`), false, by.lin);
  };
  /* am oberen/unteren Rand der Arbeitsfläche mitscrollen, damit man auf andere Seiten ziehen kann */
  let letzte = null, rollt = 0;
  const rollen = () => { rollt = 0; if (!aktiv || !letzte) return; const mi = $("#abMitte"), r = mi.getBoundingClientRect(), y = letzte.clientY;
    const d = y < r.top + 50 ? -Math.min(24, (r.top + 50 - y) / 2) : y > r.bottom - 50 ? Math.min(24, (y - r.bottom + 50) / 2) : 0;
    if (d) { const vor = mi.scrollTop; mi.scrollTop += d; if (mi.scrollTop !== vor) bewegen(letzte); rollt = requestAnimationFrame(rollen); } };
  const beobachten = m => { letzte = m; if (aktiv && !rollt) rollt = requestAnimationFrame(rollen); };
  document.addEventListener("pointermove", beobachten);
  /* höchstens einmal pro Bildschirmbild neu zeichnen – Maus und Stift melden oft 120–240 Bewegungen pro Sekunde */
  let offen = null, bild = 0;
  const bewegenGedrosselt = m => { if (aktiv) m.preventDefault(); offen = m; if (!bild) bild = requestAnimationFrame(() => { bild = 0; const x = offen; offen = null; if (x) bewegen(x); }); };
  const ende = e => {
    document.removeEventListener("pointermove", bewegenGedrosselt); document.removeEventListener("pointerup", ende); document.removeEventListener("pointercancel", ende);
    document.removeEventListener("pointermove", beobachten); cancelAnimationFrame(rollt); rollt = 0;
    cancelAnimationFrame(bild); bild = 0; if (offen && aktiv) bewegen(offen); offen = null;
    linienWeg(); document.body.classList.remove("ab-zieht");
    clearTimeout(lt); ziel.removeEventListener("touchmove", sperre); if (lang) langDruck = false; haltEl?.classList.remove("ab-gehalten");
    if (gehalten && !aktiv) { if (e?.type !== "pointercancel") menueFuer(id, sx, sy); return; }
    if (!aktiv) { if (e?.type !== "pointercancel" && Math.hypot(e.clientX - sx, e.clientY - sy) <= 10) klick(); return; }
    geaendert(true);
  };
  document.addEventListener("pointermove", bewegenGedrosselt); document.addEventListener("pointerup", ende); document.addEventListener("pointercancel", ende);
}
function nebenBei(cx, cy, info) {
  for (const el of $$(".ab-bs[data-id]:not(.umbruch):not(.fortsetzung):not(.frei)")) {
    if (el.dataset.id === info.id) continue;
    const r = el.getBoundingClientRect(); if (cy < r.top || cy > r.bottom || cx < r.left - 14 || cx > r.right + 14) continue;
    const rand = Math.min(70, r.width * .22), seite = cx < r.left + rand ? "links" : cx > r.right - rand ? "rechts" : null;
    if (!seite) return null;
    const sEl = el.closest(".ab-seite"), sr = sEl.getBoundingClientRect();
    return { neben: seite, id: el.dataset.id, seite: sEl, x: (seite === "links" ? r.left - 5 : r.right + 2) - sr.left, y: r.top - sr.top, h: r.height };
  }
  return null;
}
function reiheVon(id) {
  for (const p of L.seiten) {
    const st = p.stuecke.find(x => x.b.id === id && !x.off); if (!st) continue;
    if (st.frei) return [id];
    return p.stuecke.filter(x => !x.off && !x.umbruch && !x.frei && Math.abs(x.y - st.y) < .01).sort((a, b) => a.x - b.x).map(x => x.b.id);
  }
  return [id];
}
/* ---------- Ablegen beim Ziehen: neben einen Baustein oder in eine freie Fläche, Breiten teilen sich von selbst auf ----------
   Über einem Baustein: oberer/unterer Streifen = davor/danach (Linie), Mitte = daneben (links/rechts je nach Hälfte).
   Freie Fläche rechts neben Bausteinen (dort, wo das + steht) = genau dort einsetzen. Vorschau als Fläche statt Linie. */
const NEBEN_MAX = 4;
function inhaltBreite(id) {
  // tatsächlich belegte Breite (mm) eines Bausteins auf dem Blatt – z. B. Päckchen in drei Spalten belegen nur einen Teil
  const g = $(`#abSeiten g[data-b="${CSS.escape(id)}"]`); if (!g) return null;
  try { const bb = g.getBBox(); return bb.width > 0 ? bb.x + bb.width : null; } catch { return null; }
}
/* Breiten einer Reihe mit neuem Baustein planen – so, dass die Reihe möglichst niedrig wird:
   alle Aufteilungen durchprobieren (jeder Baustein nie schmaler als sinnvoll), die niedrigste gewinnt;
   bei gleicher Höhe bekommt der neue Baustein so viel Platz wie möglich (die anderen rücken nur so weit zusammen, wie es nichts kostet). */
function nebenPlan(reihe, neuB, pos, cw) {
  const A = ABSTAND, rund = f => Math.round(f * 1000) / 1000;
  const alte = reihe.map(id => doc.bs.find(b => b.id === id)).filter(Boolean);
  const c0 = AB.ctxBasis(doc, false);
  const rnd = (b, f) => { const w = f * (cw + A) - A, bb = { ...b, bf: f }; delete bb.br; return AB.rendere(bb, AB.ctxBaustein(c0, bb, w), 1); };
  // Bezug je Baustein: sein Aussehen bei gleichem Anteil an der Reihe (bzw. seiner jetzigen Breite) – kleiner werdende Schrift oder
  // eine Aufgabenstellung, die Wort für Wort umbricht, kommt nicht in Frage
  const gleich = 1 / (reihe.length + 1) - .002, refs = new Map();
  const refVon = (b, f0) => { if (!refs.has(b)) refs.set(b, { ...AB.lesbarRef(rnd(b, f0), b), f0 }); return refs.get(b); };
  const hoehe = (b, f) => { const q = refVon(b, b === neuB ? gleich : Math.max(gleich, bruch(b))); if (f < gleich * .6 - .001) return Infinity; const r = rnd(b, f); return AB.lesbarWie(r, q) ? r.h : Infinity; };
  const minAlt = alte.map(b => Math.min(minBruch(b), bruch(b))), summeAlt = alte.reduce((a, b) => a + bruch(b), 0) || 1;
  const minNeu = neuB ? Math.max(.15, Math.min(.75, minBruch(neuB))) : .25;
  let best = null;
  for (let f = Math.max(minNeu, .15); f <= 1 - minAlt.reduce((a, v) => a + v, 0) + .001 && f <= .85; f += .025) {
    const rest = 1 - f - .001, teile = alte.map(b => bruch(b) / summeAlt * rest);
    if (teile.some((t, i) => t < minAlt[i] - .005)) continue;
    const h = Math.max(neuB ? hoehe(neuB, f) : 0, ...alte.map((b, i) => hoehe(b, teile[i])));
    if (!isFinite(h)) continue;
    if (!best || h < best.h - 1.5 || (Math.abs(h - best.h) <= 1.5 && h <= best.h + 1.5)) {
      if (!best || h < best.h - 1.5) best = { h, f, teile };
      else best = { h: Math.min(h, best.h), f, teile }; // gleich hoch: mehr Platz für den neuen
    }
  }
  if (!best) { const f = 1 / (alte.length + 1); return { passt: false, breiten: new Map(alte.map(b => [b.id, rund(f - .001)])), neu: rund(f), pos }; }
  return { passt: true, breiten: new Map(alte.map((b, i) => [b.id, rund(Math.max(.12, best.teile[i]))])), neu: rund(best.f), pos };
}
/* Reihe (Ids von links nach rechts) einer Zeile, Stücke dazu */
function reiheStuecke(p, st) { return p.stuecke.filter(x => !x.umbruch && !x.frei && x.h > 0 && Math.abs(x.y - st.y) < .01).sort((a, b) => a.x - b.x); }
let zielMerk = null;
function ablageZiel(cx, cy, info) {
  const sEl = document.elementsFromPoint(cx, cy).map(x => x.closest?.(".ab-seite")).find(Boolean); if (!sEl) return null;
  const p = L.seiten[+sEl.dataset.seite]; if (!p || p.lhTeil) return null;
  const P = seiteL(p), sr = sEl.getBoundingClientRect(), mm = sr.width / P.W, x = (cx - sr.left) / mm, y = (cy - sr.top) / mm;
  const px = v => v * mm, x0 = P.m + (p.dx || 0);
  const flaeche = (fx, fy, fw, fh) => ({ x: px(fx), y: px(fy), w: px(fw), h: px(fh) });
  // 1) freie Fläche neben Bausteinen (dort, wo sonst das + steht)
  for (const q of PLAETZE) {
    if (!q.neben || q.seite !== p.nr || (info.id && q.nachbar === info.id)) continue;
    if (x >= q.x - 2 && x <= q.x + q.w + 4 && y >= q.y - 1 && y <= q.y + q.h + 1) {
      const reihe = reiheVon(q.nachbar);
      if (!info.id || !reihe.includes(info.id)) return { platz: true, q, seite: sEl, flaeche: flaeche(q.x, q.y, q.w, q.h) };
    }
  }
  // 2) über einem Baustein
  for (const st of p.stuecke) {
    if (st.umbruch || st.frei || !st.h) continue;
    if (x < st.x - 1 || x > st.x + st.w + 1 || y < st.y - 1 || y > st.y + st.h + 1) continue;
    if (info.id && st.b.id === info.id) return null;          // auf sich selbst: nichts ändern
    const band = Math.max(4, Math.min(12, st.h * .2));
    if (y < st.y + band || y > st.y + st.h - band) return null; // oben/unten: Linie davor bzw. danach (zielBei)
    const reiheSt = reiheStuecke(p, st), reihe = reiheSt.map(x => x.b.id).filter(id => id !== info.id);
    if (reihe.length >= NEBEN_MAX) return null;
    if (st.off > 0 || st.h < st.ganz - .01) return null;      // über eine Seite geteilte Bausteine: nur davor/danach
    // Seite: rechts der belegten Fläche immer „rechts“, sonst nach Hälfte
    const iw = inhaltBreite(st.b.id), rechtsFrei = iw != null && x > st.x + iw + 2;
    const seite = rechtsFrei || x > st.x + st.w / 2 ? "rechts" : "links";
    const key = [st.b.id, seite, reihe.join(","), info.id || info.neu || ""].join("|");
    if (!zielMerk || zielMerk.key !== key) {
      const neuB = info.id ? doc.bs.find(b => b.id === info.id) : (info.neu ? (() => { try { return neuerBaustein(info.neu); } catch { return null; } })() : null);
      const plan = nebenPlan(reihe, neuB, { id: st.b.id, seite }, P.cw);
      // Vorschau-Rechtecke aller Bausteine der neuen Reihe
      const ordnung = [...reihe]; const i = ordnung.indexOf(st.b.id); ordnung.splice(seite === "links" ? i : i + 1, 0, "#neu");
      const kasten = {}; let xx = x0;
      const hoehe = Math.max(...reiheSt.map(x => x.h));
      for (const id of ordnung) { const f = id === "#neu" ? plan.neu : plan.breiten.get(id), w = f * (P.cw + ABSTAND) - ABSTAND; kasten[id] = { x: xx, w }; xx += w + ABSTAND; }
      zielMerk = { key, plan, kasten, y: reiheSt[0].y, h: hoehe };
    }
    const kn = zielMerk.kasten["#neu"];
    return { neben: seite, id: st.b.id, seite: sEl, plan: zielMerk.plan, kasten: zielMerk.kasten, mm, flaeche: flaeche(kn.x, zielMerk.y, kn.w, zielMerk.h), nein: !zielMerk.plan.passt };
  }
  return null;
}
/* Vorschau: Nachbarn in der Reihe zeigen schon ihre neue Breite (feiner Rahmen) */
function vorschauNachbarn(ziel) {
  $$(".ab-zielnachbar").forEach(x => x.remove());
  if (!ziel?.kasten || !ziel.seite || ziel.nein) return;
  const tr = ziel.seite.querySelector(".ab-treffer"), mm = ziel.mm, y = ziel.flaeche.y, h = ziel.flaeche.h;
  for (const [id, q] of Object.entries(ziel.kasten)) {
    if (id === "#neu") continue;
    const d = document.createElement("div"); d.className = "ab-zielnachbar";
    Object.assign(d.style, { left: q.x * mm + "px", top: y + "px", width: q.w * mm + "px", height: h + "px" });
    tr.appendChild(d);
  }
}
/* aus einer Reihe herausnehmen: übrig gebliebene Nachbarn bekommen den Platz zurück */
function ausReiheLoesen(id) {
  const alt = reiheVon(id).filter(x => x !== id); if (!alt.length) return;
  const rest = alt.map(x => doc.bs.find(y => y.id === x)).filter(Boolean);
  if (rest.length === 1) { const n = rest[0]; if (!n.sk) { delete n.bf; n.br = "1"; } delete n.nz; return; }
  const summe = rest.reduce((a, n) => a + bruch(n), 0), f = 1 / summe;
  rest.forEach((n, i) => { n.bf = Math.round(Math.min(1, bruch(n) * f) * 1000) / 1000 - .001; delete n.br; if (i === 0) n.nz = true; });
}
function reiheAbschliessen(ids) {
  // der Baustein nach der Reihe darf nicht in die Reihe rutschen
  const letzt = Math.max(...ids.map(idx)), n = doc.bs[letzt + 1];
  if (n && bruch(n) < .999 && !B[n.typ]?.umbruch) n.nz = true;
}
function nebenAblegen(info, ziel) {
  const reihe = reiheVon(ziel.id).filter(x => x !== info.id);
  if (reihe.length >= NEBEN_MAX) { meldung("Höchstens vier nebeneinander"); return; }
  merken();
  let b;
  if (info.neu) { b = ausInfo(info); kopfFuerBogen(b); }
  else { const i = idx(info.id); if (i < 0) return; ausReiheLoesen(info.id); [b] = doc.bs.splice(i, 1); }
  const t = idx(ziel.id); doc.bs.splice(ziel.neben === "links" ? t : t + 1, 0, b);
  const plan = ziel.plan || nebenPlan(reihe, b, null, L.cw);
  const ids = new Set([...reihe, b.id]);
  doc.bs.filter(y => ids.has(y.id)).forEach((bb, i) => {
    const f = bb.id === b.id ? plan.neu : plan.breiten.get(bb.id) ?? bruch(bb);
    bb.bf = f; bb.bfAuto = true; delete bb.br; delete bb.pos; if (i === 0) bb.nz = true; else delete bb.nz;
  });
  reiheAbschliessen([...ids]);
  zielMerk = null;
  wahl = b.id; wahlFrei = null; geaendert(true); zeigeEig();
}
function platzAblegen(info, ziel) {
  // die freie Fläche ganz füllen (nicht auf ¼, ⅓ … runden)
  const belegt = reiheVon(ziel.q.nachbar).filter(id => id !== info.id).reduce((a, id) => a + bruch(doc.bs.find(b => b.id === id) || {}), 0);
  const q = { ...ziel.q, bf: Math.max(.12, Math.round((1 - belegt - .001) * 1000) / 1000) };
  if (info.neu) { wahl = null; wahlFrei = null; platzZiel = { ...q, nr: PLAETZE.indexOf(ziel.q) }; einfuegen(ausInfo(info)); if (wahl) { reiheVonDoc(wahl).forEach(id => { const x = doc.bs.find(y => y.id === id); if (x && !x.sk) x.bfAuto = true; }); geaendert(true); } return; }
  const i = idx(info.id); if (i < 0) return;
  merken();
  ausReiheLoesen(info.id);
  const [b] = doc.bs.splice(i, 1);
  const n = idx(q.nachbar); doc.bs.splice(n < 0 ? doc.bs.length : n + 1, 0, b);
  b.bf = q.bf; delete b.br; delete b.pos; delete b.nz;
  const reihe = reiheVonDoc(b.id); reihe.forEach(id => { const x = doc.bs.find(y => y.id === id); if (x && !x.sk) x.bfAuto = true; });
  reiheAbschliessen(reihe);
  wahl = b.id; wahlFrei = null; geaendert(true); zeigeEig();
}
/* Reihe im Dokument (ohne Layout): vom letzten nz bzw. vollen Baustein bis zum Baustein */
function reiheVonDoc(id) {
  const i = idx(id); let a = i; while (a > 0 && !doc.bs[a].nz && bruch(doc.bs[a - 1]) < .999 && !B[doc.bs[a - 1].typ]?.umbruch) a--;
  return doc.bs.slice(a, i + 1).map(b => b.id);
}

function zielBei(cx, cy) {
  const seiten = $$(".ab-seite");
  let best = null;
  for (const s of seiten) {
    const r = s.getBoundingClientRect();
    if (cx < r.left - 80 || cx > r.right + 80 || cy < r.top - 30 || cy > r.bottom + 30) continue;
    const bs = $$(".ab-bs", s).filter(el => !el.classList.contains("fortsetzung") && !el.classList.contains("frei"));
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
    if (naechste) { const n = $$(".ab-bs", naechste).find(el => !el.classList.contains("fortsetzung") && !el.classList.contains("frei")); if (n) best.index = idx(n.dataset.id); }
    return best;
  }
  return null;
}
/* ---------- Symbole: frei verschiebbar, rasten an festen Plätzen ein ----------
   Plätze: vorne an der Aufgabe (wo die Nummer steht bzw. dahinter) und an jedem Teil (wo a), b) … steht bzw. dahinter) */
const symIc = k => { const s = AB.SYM[k]; if (s[4]) return `<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="${s[1]}" fill-rule="evenodd"/></svg>`; return `<svg viewBox="0 0 ${s[2] || 10} ${s[2] || 10}" style="fill:none;stroke:currentColor;stroke-width:${s[2] ? 1.65 : .7};stroke-linecap:round;stroke-linejoin:round"><path d="${s[1]}"/>${s[5] ? `<path d="${s[5]}" style="stroke-width:.75"/>` : ""}</svg>`; };
/* Symbol-Raster: nach Art gruppiert; beim Überfahren steht unten, wofür das Symbol gedacht ist */
const SYM_GRUPPEN = [["allein", "partner", "gruppe"], ["schreiben", "heft", "lesen", "hoeren", "sprechen", "fragen", "denken", "denkblase", "idee", "merken"], ["ankreuzen", "einkreisen", "unterstreichen", "markieren", "verbinden", "nummerieren", "rechnen", "zeichnen", "malen", "schneiden", "kleben"], ["beobachten", "forschen", "material", "spielen", "puzzle", "zeit", "pruefen"], ["vorlesen", "video", "internet", "digital"]];
const symRasterHtml = (akt, gruppen = SYM_GRUPPEN, weg = false) => `<div class="ab-symraster">${gruppen.map(g => `<div class="ab-symgr">${g.filter(k => AB.SYM[k]).map(k => `<button data-sym="${k}" class="${k === akt ? "an" : ""}" aria-label="${esc(AB.SYM[k][0])}">${symIc(k)}</button>`).join("")}</div>`).join("")}${weg ? `<button class="ab-link ab-symweg" data-sym="">Symbol entfernen</button>` : ""}<div class="ab-symhinweis"><b>${akt ? esc(AB.SYM[akt][0]) : "&nbsp;"}</b><span>${akt ? esc(AB.SYM[akt][3] || "") : ""}</span></div></div>`;
const symHinweis = (box, akt) => {
  const h = box.querySelector(".ab-symhinweis"); if (!h) return;
  const zeig = k => { h.querySelector("b").textContent = k ? AB.SYM[k][0] : "\u00a0"; h.querySelector("span").textContent = k ? AB.SYM[k][3] || "" : ""; };
  box.addEventListener("pointerover", e => { const bt = e.target.closest("[data-sym]"); if (bt) zeig(bt.dataset.sym); });
  box.addEventListener("pointerleave", () => zeig(akt));
};
const symMass = b => { const c = AB.ctxBaustein(AB.ctxBasis(doc), b, 100), d = c.size * AB.PT; return { d, g: d * 1.1, schritt: d * 1.1 + 1.6 }; };
const freiSymW = () => { const d = AB.ctxBasis(doc).size * AB.PT; return d * 1.1; };
/* Plätze neben QR-Codes (Marker data-qrslot im SVG), y relativ zum Baustein */
function qrSlots(st) {
  const r = st.r, out = [], lies = (sv, dy) => { for (const m of String(sv || "").matchAll(/data-qrslot="1" data-x="([\d.-]+)" data-y="([\d.-]+)" data-g="([\d.-]+)"/g)) out.push({ x: +m[1], y: +m[2] + dy, g: +m[3] }); };
  if (r.kopfSvg != null) { lies(r.kopfSvg, 0); lies(r.bodySvg, r.kopfH || 0); } else lies(r.svg, 0);
  return out.filter(q => q.y >= st.off - 1 && q.y + q.g <= st.off + st.h + 1);
}
/* alle Plätze auf allen Seiten, Koordinaten in mm auf der Seite */
function symPlaetze() {
  const out = [];
  L0Seiten().forEach(p => p.stuecke.forEach(st => {
    if (st.umbruch) return; const b = st.b, def = B[b.typ]; if (!def) return;
    const dy = st.y - st.off;
    if (st.off === 0 && def.anw !== undefined) {
      const m = symMass(b), z = (st.r.zonen || []).find(z => z.t === "text" && z.k === "anw");
      const n = (b.sym || []).length, x = n * m.schritt;
      out.push({ seite: p.nr, b, art: "nr", x: st.x + x, y: st.y + m.d * .07, g: m.g });
    }
    for (const q of qrSlots(st)) out.push({ seite: p.nr, b, art: "qr", x: st.x + q.x, y: st.y - st.off + q.y, g: q.g });
    if (!(b.teile || AB.teilSymAn(b)) && !teileMoeglich(b)) return;
    // Inhalt ohne Aufgabenstellung (die steht oben drüber, kopfH)
    const sv = st.r.bodySvg ?? st.r.svg ?? "", ko = st.r.kopfH || 0, gef = [...sv.matchAll(/data-tslot="(\d+)" data-x="([\d.-]+)" data-y="([\d.-]+)"/g)];
    const art = /<rect data-teil=/.test(sv) ? "teil" : "item";
    const roh = (gef.length ? gef.map(m => [+m[1], +m[2], +m[3]]) : [...sv.matchAll(new RegExp(`<rect data-${art}="(\\d+)" x="([\\d.-]+)" y="([\\d.-]+)"`, "g"))].map(m => [+m[1], +m[2] + .6, +m[3] + .6])).map(([i, x, y]) => [i, x, y + ko]);
    const ges = new Set();
    for (const [i, x, y] of roh) { if (ges.has(i) || y < st.off - 1 || y > st.off + st.h) continue; ges.add(i); out.push({ seite: p.nr, b, art: "teil", i, x: st.x + x, y: dy + y, g: AB.SYM_W }); }
  }));
  return out;
}
/* Griffe über den angehängten Symbolen, damit man sie wieder herausziehen kann */
function symGriffe(p, Lp) {
  const pct = (v, g) => (v / g * 100) + "%";
  let h = "";
  for (const st of p.stuecke) {
    if (st.umbruch) continue; const b = st.b;
    if (st.off === 0 && (b.sym || []).length) {
      const m = symMass(b), z = (st.r.zonen || []).find(z => z.t === "text" && z.k === "anw"); if (z) {
        const x0 = 0;
        b.sym.forEach((k, j) => h += `<div class="ab-symgriff" data-id="${esc(b.id)}" data-art="nr" data-j="${j}" style="left:${pct(st.x + x0 + j * m.schritt, Lp.W)};top:${pct(st.y + m.d * .07, Lp.H)};width:${pct(m.g, Lp.W)};height:${pct(m.g, Lp.H)}"></div>`);
      }
    }
    // Platz neben dem QR-Code: Griff am Symbol bzw. leerer Platz zum Antippen
    for (const q of qrSlots(st)) {
      const st2 = `left:${pct(st.x + q.x, Lp.W)};top:${pct(st.y - st.off + q.y, Lp.H)};width:${pct(q.g, Lp.W)};height:${pct(q.g, Lp.H)}`;
      h += b.qrSym ? `<div class="ab-symgriff" data-id="${esc(b.id)}" data-art="qr" data-j="0" style="${st2}"></div>`
        : `<div class="ab-qrplatz${b.id === wahl ? " sicht" : ""}" data-id="${esc(b.id)}" style="${st2}" data-tip="Symbol in den Code"><svg viewBox="0 0 24 24"><path d="M12 7v10M7 12h10"/></svg></div>`;
    }
    if (AB.teilSymAn(b)) for (const mm of (st.r.bodySvg ?? st.r.svg ?? "").matchAll(/data-tslot="(\d+)" data-x="([\d.-]+)" data-y="([\d.-]+)"/g)) {
      const i = +mm[1], yy = +mm[3] + (st.r.kopfH || 0); if (!b.teilSym?.[i]) continue; const y = st.y - st.off + yy; if (yy < st.off - 1 || yy > st.off + st.h) continue;
      h += `<div class="ab-symgriff" data-id="${esc(b.id)}" data-art="teil" data-j="${i}" style="left:${pct(st.x + +mm[2], Lp.W)};top:${pct(y, Lp.H)};width:${pct(AB.SYM_W, Lp.W)};height:${pct(AB.SYM_W, Lp.H)}"></div>`;
    }
  }
  return h;
}
/* Symbol an einem Platz befestigen bzw. lösen */
function symAnhaengen(pl, key) {
  const b = pl.b;
  if (pl.art === "qr") b.qrSym = key;
  else if (pl.art === "nr") b.sym = [...(b.sym || []), key];
  else b.teilSym = { ...(b.teilSym || {}), [pl.i]: key };
}
/* befestigen und prüfen, ob das Symbol danach wirklich gezeichnet wird – sonst bleibt es frei an der Stelle (verschwindet nie) */
function symBefestigen(pl, key, frei) {
  symAnhaengen(pl, key); wahlFrei = null; wahl = pl.b.id; zeigeEig(); geaendert(true); zeichne();
  const j = pl.art === "qr" ? 0 : pl.art === "nr" ? (pl.b.sym.length - 1) : pl.i;
  if (document.querySelector(`.ab-symgriff[data-id="${esc(pl.b.id)}"][data-art="${esc(pl.art)}"][data-j="${j}"]`)) return;
  if (pl.art === "qr") delete pl.b.qrSym; else if (pl.art === "nr") pl.b.sym = pl.b.sym.slice(0, -1); else { const t = { ...pl.b.teilSym }; delete t[pl.i]; pl.b.teilSym = t; }
  const f = { id: uid(), sym: key, ratio: 1, w: freiSymW(), ...frei };
  doc.frei.push(f); wahl = null; wahlFrei = f.id; zeigeEig(); geaendert(true);
}
function symLoesen(ev, el) {
  ev.preventDefault(); ev.stopPropagation();
  const b = doc.bs.find(x => x.id === el.dataset.id); if (!b) return;
  const seite = el.closest(".ab-seite"), r = seite.getBoundingClientRect(), Lp = seiteL(L0Seiten()[+seite.dataset.seite]), mm = r.width / Lp.W;
  const sx = ev.clientX, sy = ev.clientY; let los = false;
  const mv = m => {
    if (los || Math.hypot(m.clientX - sx, m.clientY - sy) / mm < 1.2) return; los = true;
    document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
    merken();
    const j = +el.dataset.j, key = el.dataset.art === "qr" ? b.qrSym : el.dataset.art === "nr" ? b.sym[j] : b.teilSym[j];
    if (el.dataset.art === "qr") delete b.qrSym; else if (el.dataset.art === "nr") b.sym = b.sym.filter((_, q) => q !== j); else { const t = { ...b.teilSym }; delete t[j]; b.teilSym = t; }
    const er = el.getBoundingClientRect(), g = freiSymW();
    const f = { id: uid(), sym: key, ratio: 1, w: g, seite: +seite.dataset.seite, x: (er.left - r.left) / mm, y: (er.top - r.top) / mm };
    doc.frei.push(f); wahl = null; wahlFrei = f.id;
    zeichne(); zeigeEig();
    symZiehen(m, f, $(`.ab-seite[data-seite="${f.seite}"]`), { schonGemerkt: true, sx, sy, x0: f.x, y0: f.y });
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
    if (!los && el.dataset.art === "qr") { const pl = symPlaetze().find(x => x.art === "qr" && x.b.id === b.id); if (pl) { symbolWahl(el, pl); return; } }   // Symbol im Code antippen: austauschen oder entfernen
    if (!los) { wahl = b.id; wahlFrei = null; zeigeEig(); zeichne(); } };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}
/* freies Symbol ziehen: in der Nähe eines Platzes rastet es dort ein */
function symZiehen(ev, f, seite, o = {}) {
  ev.preventDefault?.(); ev.stopPropagation?.();
  const r = seite.getBoundingClientRect(), Lp = seiteL(L0Seiten()[+seite.dataset.seite]), mm = r.width / Lp.W;
  const sx = o.sx ?? ev.clientX, sy = o.sy ?? ev.clientY, x0 = o.x0 ?? f.x, y0 = o.y0 ?? f.y;
  let bewegt = !!o.schonGemerkt, ziel = null;
  const plaetze = symPlaetze().filter(pl => pl.seite === +seite.dataset.seite);
  const RAST = 7;
  // Plätze sichtbar machen
  const marken = plaetze.map(pl => { const d = document.createElement("div"); d.className = "ab-symplatz"; Object.assign(d.style, { left: pl.x / Lp.W * 100 + "%", top: pl.y / Lp.H * 100 + "%", width: pl.g / Lp.W * 100 + "%", height: pl.g / Lp.H * 100 + "%" }); seite.querySelector(".ab-treffer")?.appendChild(d); return d; });
  const setze = (x, y, g) => {
    const el = seite.querySelector(`.ab-frei[data-frei="${esc(f.id)}"]`), gr = seite.querySelector(`svg [data-frei-sym="${esc(f.id)}"]`);
    if (el) Object.assign(el.style, { left: x / Lp.W * 100 + "%", top: y / Lp.H * 100 + "%", width: g / Lp.W * 100 + "%", height: g / Lp.H * 100 + "%" });
    if (gr) gr.setAttribute("transform", `translate(${x} ${y}) scale(${g / f.w})`);
  };
  const mv = m => {
    const dx = (m.clientX - sx) / mm, dy = (m.clientY - sy) / mm;
    if (!bewegt && Math.hypot(dx, dy) < 1) return;
    if (!bewegt) { merken(); bewegt = true; }
    f.x = Math.max(0, Math.min(Lp.W - f.w, x0 + dx)); f.y = Math.max(0, Math.min(Lp.H - f.w, y0 + dy));
    const cx = f.x + f.w / 2, cy = f.y + f.w / 2;
    let best = null, bd = RAST;
    for (const pl of plaetze) { const dd = Math.hypot(pl.x + pl.g / 2 - cx, pl.y + pl.g / 2 - cy); if (dd < bd) { bd = dd; best = pl; } }
    ziel = best;
    marken.forEach((d, q) => d.classList.toggle("an", plaetze[q] === best));
    if (best) setze(best.x, best.y, best.g); else setze(f.x, f.y, f.w);
  };
  const up = () => {
    document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
    marken.forEach(d => d.remove());
    if (ziel) { doc.frei = doc.frei.filter(x => x.id !== f.id); symBefestigen(ziel, f.sym, { seite: f.seite, x: f.x, y: f.y }); return; }
    if (bewegt) geaendert(false);
  };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}
/* Auswahl der Symbole (Knopf „Symbol“ links oben) */
function symbolWahl(anker, platz) {
  $(".ab-sympop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-sympop";
  const imQr = platz?.art === "qr", Q = AB.QR_SYMBOLE || [];
  pop.innerHTML = imQr ? symRasterHtml(platz.b.qrSym || null, [Q, ...SYM_GRUPPEN.map(g => g.filter(k => !Q.includes(k)))].filter(g => g.length), !!platz.b.qrSym) : symRasterHtml(null);
  document.body.appendChild(pop); symHinweis(pop, null);
  const q = (anker || $$("[data-sympop]").find(x => x.offsetWidth))?.getBoundingClientRect();
  if (!q) { pop.style.left = Math.max(8, (innerWidth - pop.offsetWidth) / 2) + "px"; pop.style.top = "120px"; }
  else { pop.style.left = Math.min(innerWidth - pop.offsetWidth - 8, q.left) + "px"; pop.style.top = (q.bottom + 6) + "px"; }
  const weg = e => { if (!pop.contains(e.target)) { pop.remove(); document.removeEventListener("pointerdown", weg, true); } };
  setTimeout(() => document.addEventListener("pointerdown", weg, true));
  // Symbol aufs Blatt ziehen – oder antippen und danach an die gewünschte Stelle auf dem Blatt klicken
  pop.onpointerdown = e => {
    const bt = e.target.closest("[data-sym]"); if (!bt || e.button !== 0) return;
    e.preventDefault();
    const key = bt.dataset.sym, sx = e.clientX, sy = e.clientY;
    const zu = () => { pop.remove(); document.removeEventListener("pointerdown", weg, true); };
    const aufraeumen = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); };
    const mv = m => { if (!key || Math.hypot(m.clientX - sx, m.clientY - sy) < 5) return; aufraeumen(); zu(); symSetzen(key, m, true); };
    // vom leeren Platz am QR-Code aus geöffnet: Antippen setzt das Symbol gleich dort ein
    const up = () => { aufraeumen(); zu(); if (platz) { merken(); if (!key) { delete platz.b.qrSym; geaendert(true); zeichne(); } else symBefestigen(platz, key, { seite: platz.seite, x: platz.x, y: platz.y }); } else if (key) symSetzen(key, e, false); };
    document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
  };
}
/* Symbol setzen: gezogen (beim Loslassen) oder nach dem Antippen mit einem Klick aufs Blatt.
   Nahe an einem Platz (Aufgabennummer, a), b) …) rastet es dort ein, sonst bleibt es frei an genau der Stelle. */
function symSetzen(key, ev, gezogen) {
  $(".ab-symgeist")?.remove(); $$(".ab-symplatz").forEach(d => d.remove());
  const g = freiSymW(), RAST = 7;
  const geist = document.createElement("div"); geist.className = "ab-symgeist"; geist.innerHTML = symIc(key); document.body.appendChild(geist);
  document.body.classList.add("ab-sym-setzen");
  let tipp = null;
  if (!gezogen) { tipp = document.createElement("div"); tipp.className = "ab-symtipp"; tipp.textContent = "Klicke auf das Blatt, wo das Symbol hin soll · Esc bricht ab"; document.body.appendChild(tipp); }
  // Plätze auf allen Seiten anzeigen
  const plaetze = symPlaetze(), marken = plaetze.map(pl => {
    const seite = $(`.ab-seite[data-seite="${pl.seite}"]`), Lp = seiteL(L0Seiten()[pl.seite]); if (!seite) return null;
    const d = document.createElement("div"); d.className = "ab-symplatz";
    Object.assign(d.style, { left: pl.x / Lp.W * 100 + "%", top: pl.y / Lp.H * 100 + "%", width: pl.g / Lp.W * 100 + "%", height: pl.g / Lp.H * 100 + "%" });
    seite.querySelector(".ab-treffer")?.appendChild(d); return d;
  });
  // Stelle unter dem Zeiger in mm auf der Seite (Symbol mittig unter dem Zeiger)
  const ort = (cx, cy) => {
    const seite = document.elementsFromPoint(cx, cy).map(el => el.closest?.(".ab-seite")).find(Boolean); if (!seite) return null;
    const nr = +seite.dataset.seite, Lp = seiteL(L0Seiten()[nr]), r = seite.getBoundingClientRect(), mm = r.width / Lp.W;
    const x = (cx - r.left) / mm, y = (cy - r.top) / mm;
    let best = null, bd = RAST;
    for (const pl of plaetze) { if (pl.seite !== nr) continue; const dd = Math.hypot(pl.x + pl.g / 2 - x, pl.y + pl.g / 2 - y); if (dd < bd) { bd = dd; best = pl; } }
    return { nr, mm, x: Math.max(0, Math.min(Lp.W - g, x - g / 2)), y: Math.max(0, Math.min(Lp.H - g, y - g / 2)), platz: best };
  };
  const folge = m => {
    const o = ort(m.clientX, m.clientY), px = o ? g * o.mm : 28;
    Object.assign(geist.style, { left: m.clientX - px / 2 + "px", top: m.clientY - px / 2 + "px", width: px + "px", height: px + "px" });
    geist.classList.toggle("aussen", !o);
    marken.forEach((d, q) => d?.classList.toggle("an", !!o && plaetze[q] === o.platz));
  };
  const ende = () => {
    document.removeEventListener("pointermove", folge); document.removeEventListener("pointerup", los); document.removeEventListener("pointerdown", klick, true); document.removeEventListener("keydown", taste, true);
    geist.remove(); marken.forEach(d => d?.remove()); tipp?.remove(); document.body.classList.remove("ab-sym-setzen");
  };
  const setze = (cx, cy) => {
    const o = ort(cx, cy); if (!o) return;
    merken();
    if (o.platz) { symBefestigen(o.platz, key, { seite: o.nr, x: o.x, y: o.y }); return; }
    const f = { id: uid(), sym: key, ratio: 1, w: g, seite: o.nr, x: o.x, y: o.y };
    doc.frei.push(f); wahl = null; wahlFrei = f.id; zeigeEig(); geaendert(true);
  };
  const los = m => { ende(); setze(m.clientX, m.clientY); };
  const klick = m => { m.preventDefault(); m.stopPropagation(); ende(); if (m.button === 0) setze(m.clientX, m.clientY); };
  const taste = k => { if (k.key === "Escape") { k.preventDefault(); k.stopPropagation(); ende(); } };
  document.addEventListener("pointermove", folge);
  document.addEventListener("keydown", taste, true);
  if (gezogen) document.addEventListener("pointerup", los);
  else setTimeout(() => document.addEventListener("pointerdown", klick, true));
  folge(ev);
}
function freiZiehen(ev, f, modus) {
  ev.preventDefault(); ev.stopPropagation();
  const seite = ev.target.closest(".ab-seite"), L = seiteL(L0Seiten()[+seite.dataset.seite]), r = seite.getBoundingClientRect(), mm = r.width / L.W;
  const sx = ev.clientX, sy = ev.clientY, x0 = f.x, y0 = f.y, w0 = f.w;
  let bewegt = false;
  const el = ev.target.closest(".ab-frei");
  if (f.sym && modus !== "groesse") return symZiehen(ev, f, seite, { schonGemerkt: false });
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

/* ---------- Auswahl geändert: Reiter, Menüband und rechte Leiste neu ---------- */
let letzteWahl = null;
/* Handy: beim Auswählen so zoomen, dass der Baustein die Breite füllt, und ihn nach oben holen; Abwählen stellt den Zoom wieder her */
function tnZoom(sel) {
  if (!tn() || !istHandy()) return;
  const st = sel && sel[0] !== "#" && !sel.startsWith("f:") && L?.seiten.flatMap(p => p.stuecke).find(x => x.b.id === sel && !x.off);
  if (!st && sel && doc.bs.some(b => b.id === sel) && !tnZoom.nochmal) { tnZoom.nochmal = true; requestAnimationFrame(() => { tnZoom(sel); tnZoom.nochmal = false; }); return; } // frisch eingefügt: erst nach dem Zeichnen da
  if (!st) { if (zoomVorTn !== null) { zoom = zoomVorTn; zoomVorTn = null; zeichne(); } return; }
  const m = $("#abMitte"); if (!m) return;
  if (zoomVorTn === null) zoomVorTn = zoom;
  const z0 = zoom; zoom = zoomVorTn; const kFit = kBerechnen(); zoom = z0;
  const kZiel = Math.max(kFit, Math.min(4.3, (m.clientWidth - 16) / (st.w + 3)));
  zoom = kZiel / MM_PX; zeichne();
  setTimeout(() => { // nach dem Einfügen scrollt der Editor selbst noch – danach ausrichten
    const el = $(`.ab-bs[data-id="${sel}"]`, m); if (!el) return;
    const r = el.getBoundingClientRect(), mr = m.getBoundingClientRect();
    m.scrollTo({ left: m.scrollLeft + r.left - mr.left - 8, top: m.scrollTop + r.top - mr.top - 12, behavior: "smooth" });
  }, 80);
}
/* Zwei Finger zoomen das Blatt (während der Geste nur skaliert, danach neu gezeichnet); Griff des Einstellungsfelds am Handy */
function touchBinden() {
  const m = $("#abMitte"), sn = $("#abSeiten"), eig = $("#abEig"); if (!m || !sn) return;
  const mitte = t => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2, d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) });
  m.addEventListener("touchstart", e => {
    if (!tn() || e.touches.length !== 2 || griffZeiger !== null || langDruck) return;
    const p = mitte(e.touches), mr = m.getBoundingClientRect();
    pinch = { d: p.d, k0: k, s: 1, x: p.x - mr.left, y: p.y - mr.top, sl: m.scrollLeft, st: m.scrollTop };
    sn.style.transformOrigin = `${pinch.x + pinch.sl - sn.offsetLeft}px ${pinch.y + pinch.st - sn.offsetTop}px`;
  }, { passive: true });
  m.addEventListener("touchmove", e => {
    if (!pinch || e.touches.length !== 2) return;
    if (e.cancelable) e.preventDefault();
    pinch.s = Math.max(.9 / pinch.k0, Math.min(8 / pinch.k0, mitte(e.touches).d / pinch.d));
    sn.style.transform = `scale(${pinch.s})`;
  }, { passive: false });
  const pinchEnde = e => {
    if (!pinch || e.touches.length >= 2) return;
    const p = pinch; pinch = null; sn.style.transform = ""; sn.style.transformOrigin = "";
    if (Math.abs(p.s - 1) < .03) return;
    echt = false; zoom = p.k0 * p.s / MM_PX; zeichne(); a4Knopf();
    const f = k / p.k0; m.scrollLeft = (p.sl + p.x) * f - p.x; m.scrollTop = (p.st + p.y) * f - p.y;
  };
  m.addEventListener("touchend", pinchEnde); m.addEventListener("touchcancel", pinchEnde);
  // Einstellungsfeld (Handy): Griff antippen = ganz hoch/halb, nach unten wischen = schließen
  eig?.addEventListener("pointerdown", e => {
    if (!tn() || !istHandy() || !e.target.closest(".ab-eig-kopf") || e.target.closest("button")) return;
    const sy = e.clientY;
    const up = u => {
      document.removeEventListener("pointerup", up); const dy = u.clientY - sy;
      if (dy > 50) { if (eigVoll) eigVoll = false; else { wahl = null; wahlFrei = null; zeichne(); zeigeEig(); return; } }
      else if (dy < -30) eigVoll = true;
      else if (Math.abs(dy) < 8) eigVoll = !eigVoll;
      layoutKlassen();
    };
    document.addEventListener("pointerup", up);
  });
  // Tippen in ein Feld der Einstellungen: Feld ganz hoch, damit die Tastatur nichts verdeckt; Tippen auf dem Blatt: Feld weicht aus
  eig?.addEventListener("focusin", e => { if (tn() && istHandy() && e.target.matches("input[type=text], input:not([type]), textarea, [contenteditable]")) { eigVoll = true; layoutKlassen(); } });
  m.addEventListener("focusin", () => { if (tn() && istHandy()) $("#abRahmen")?.classList.add("tippt"); });
  m.addEventListener("focusout", () => setTimeout(() => { if (!document.activeElement?.closest?.("#abMitte")) $("#abRahmen")?.classList.remove("tippt"); }, 0));
}
window.visualViewport?.addEventListener("resize", () => {
  if (!tn()) return;
  const a = document.activeElement; if (!a?.closest?.("#abMitte, #abEig")) return;
  setTimeout(() => a.scrollIntoView({ block: "center", behavior: "smooth" }), 60);
});
/* Menü (Ersatz für den Rechtsklick) für einen Baustein an einer Stelle öffnen */
function menueFuer(id, x, y) {
  if (!doc.bs.find(b => b.id === id)) return;
  mehrAus(); itemZiel = null;
  if (wahl !== id) { wahl = id; wahlFrei = null; zeichne(); zeigeEig(); }
  textZiel = { id };
  menueOeffnen(x, y, null, null);
}
function zeigeEig() {
  if (!$("#abEig")) return;
  const sel = wahlFrei ? "f:" + wahlFrei : wahl;
  if (sel !== letzteWahl) {
    letzteWahl = sel; kontextReiter = false; bandPop?.zu(); if (textZiel && textZiel.id !== sel) textZiel = null;
    if (tn() && istSchmal()) { eigAuf = !!sel; if (sel) { bibAuf = false; bandAuf = false; } layoutKlassen(); if (istHandy()) tnZoom(sel); else planeRender(); }
    else if (eigAuf) { eigAuf = false; layoutKlassen(); }
  }
  if (geteilt) { $("#abEditor").classList.add("eig-weg"); return; }
  baueReiter(); baueBand(); panelZeigen(); a4Knopf();
}

/* Eigene Linienabstände für die gewählte Lineatur des Blatts */
function linMassFelder(s) {
  const art = s.lin || "2", m = AB.linStd(art); if (!m) return [];
  const k = x => "lm" + art + x;
  const f = m.ob != null ? [
    { t: "zahl", k: k("ob"), l: "Oberlänge (mm)", min: 1, max: 12, step: .5, std: m.ob },
    { t: "zahl", k: k("mi"), l: "Mittelband (mm)", min: 2, max: 14, step: .5, std: m.mi },
    { t: "zahl", k: k("un"), l: "Unterlänge (mm)", min: 1, max: 12, step: .5, std: m.un },
    { t: "zahl", k: k("ab"), l: "Zeilenabstand (mm)", min: 0, max: 20, step: .5, std: m.ab },
  ] : [{ t: "zahl", k: k("ab"), l: "Linienabstand (mm)", min: 4, max: 25, step: .5, std: m.ab }];
  return [...f, { t: "knopf", a: "linStandard", l: "Standardabstände" }];
}
const SEG_MAX = 6;
const LIVE = new Map(); let liveNr = 0;
const WAHL = new Map(); let wahlNr = 0;
const FARBE_FELD = new Map(); let farbeNr = 0;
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
      g += `<rect x="0" y="${r(ym)}" width="${W}" height="${mi}" fill="#fdf1c7"/>` + (l.zwei ? "" : ln(yo, "#b4bec8", 1)) + ln(ym, l.zwei ? "#55606c" : "#b4bec8", 1) + ln(yg, "#2f3a46", 1.5) + (l.zwei ? "" : ln(yu, "#a9b4bf", 1));
    }
  }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${g}</svg>`;
}
/* „Aufgabe“ und „Entdeckung“ nicht in einer Auswahl: eigener Umschalter, darunter nur die passenden Aufbauten */
const istEnt = v => /^entdeck/.test(String(v));
function artTrennen(liste, d) {
  const out = [];
  for (const f of liste) {
    if (f.k !== "aufbau" || (f.t !== "wahl" && f.t !== "katwahl") || (f.wenn && !f.wenn(d))) { out.push(f); continue; }
    const o = typeof f.o === "function" ? f.o(d) : f.o, alle = f.t === "katwahl" ? o.flatMap(g => g[1]) : o;
    const ent = alle.filter(x => istEnt(x[0])), auf = alle.filter(x => !istEnt(x[0]));
    if (!ent.length || !auf.length) { out.push(f); continue; }
    const e = istEnt(d.aufbau), liste2 = e ? ent : auf;
    out.push({ t: "wahl", k: "aufbau", l: "Art", o: [[auf[0][0], "Aufgabe"], [ent[0][0], "Entdecken"]], gen: f.gen, akt: () => e ? ent[0][0] : auf[0][0] });
    if (liste2.length > 1) out.push({ ...f, o: f.t === "katwahl" ? o.map(g => [g[0], g[1].filter(x => e === istEnt(x[0]))]).filter(g => g[1].length) : liste2, l: e ? "Entdeckung" : f.l });
  }
  return out;
}
/* ---------- Selbst eintragen (Zahlenmauer, Rechendreieck, Rechenquadrat, Zahlenhaus, Mal-Plus-Haus) ----------
   Zahlen direkt im Blatt eintippen, Tab springt weiter, Enter ergänzt den Rest als Lösung */
const LEER_WORT = { Mauer: "Leere Mauer", Dreieck: "Leeres Dreieck", Quadrat: "Leeres Quadrat", Haus: "Leeres Haus" };
function selbstFeldHtml(d, ohneSchalter) {
  const S = B[d.typ]?.selbst; if (!S) return "";
  const an = !!d.eigen, def = B[d.typ];
  let h = ohneSchalter ? "" : `<label class="ab-f ab-schalter"><input type="checkbox" data-selbst-art ${an ? "checked" : ""}><span></span><em>Eigene Zahlen</em></label>`;
  if (!an) return h;
  if (S.einzeln) {
    const it = d.items?.[0], f = it && S.fertig(d, it);
    return h + `<div class="ab-selbst">${selbstMehrHtml(d, S)}<button class="ab-selbst-fertig ${f ? "erledigt" : ""}" data-selbst-fertig><kbd>Enter</kbd><span>${f ? "Rest neu würfeln" : "Rest als Lösung ausfüllen"}</span></button><div class="ab-selbst-tasten"><span><kbd>Tab</kbd>weiter</span><span><kbd>⇧ Enter</kbd>nur Lösung</span></div></div>`;
  }
  const its = d.items || [], fertigAlle = its.length && its.every(it => S.fertig(d, it) || !Object.keys({ ...it.eig, ...it.vl }).length) && its.some(it => S.fertig(d, it));
  const kachel = (it, i) => {
    const n = Object.keys(it.eig || {}).length + Object.keys(it.vl || {}).length, f = S.fertig(d, it), z = f ? "s-fertig" : n ? "s-teil" : "s-leer";
    const tip = f ? "Fertig – der Rest steht in der Lösung" : n ? `${n} ${n === 1 ? "Zahl" : "Zahlen"} eingetragen` : "Noch leer";
    return `<button class="ab-selbst-k ${z}" data-selbst-i="${i}" data-tip="${tip}"><svg viewBox="0 0 24 24"><path d="${def.ic}"/></svg><b>${i + 1}</b>${f ? `<s class="ok">${IC.haken}</s>` : ""}${its.length > 1 ? `<i data-selbst-weg="${i}" data-tip="Entfernen">${IC.zu}</i>` : ""}</button>`;
  };
  h += `<div class="ab-selbst"><div class="ab-selbst-reihe">${its.map(kachel).join("")}<button class="ab-selbst-k plus" data-selbst-plus data-tip="${LEER_WORT[S.wort[0]] || "Leeres Feld"} dazu">${IC.plus}</button></div>`
    + selbstMehrHtml(d, S)
    + `<button class="ab-selbst-fertig ${fertigAlle ? "erledigt" : ""}" data-selbst-fertig><kbd>Enter</kbd><span>${fertigAlle ? "Rest neu würfeln" : "Rest als Lösung ausfüllen"}</span></button>`
    + `<div class="ab-selbst-tasten"><span><kbd>Tab</kbd>weiter</span><span><kbd>⇧ Enter</kbd>nur Lösung</span></div></div>`;
  return h;
}
/* für Werkzeuge in Pop-ups (z. B. Würfelgebäude bauen), die später zurückmelden */
AB.blattMerken = () => merken();
AB.blattGeaendert = () => geaendert(true);
let selbstVerdeckt = false;
const selbstKey = (b, z) => String(B[b.typ].selbst.zKey(z));
/* „nur in der Lösung“ eingetragene Zahlen im Editor blass zeigen (Druck und Export bleiben leer) */
function selbstVerdecktZeigen() {
  if (zeigeLoes) return;
  for (const b of doc.bs) {
    if (!b.eigen || !B[b.typ]?.selbst || !b.items?.some(it => it.vl)) continue;
    const st = stueckVon(b.id); if (!st) continue;
    for (const el of $$(`#abSeiten text[data-b="${CSS.escape(b.id)}"]`)) {
      const z = st.r.tx.info[+el.dataset.ti]?.meta?.z; if (!z) continue;
      const v = b.items[z[0]]?.vl?.[selbstKey(b, z)]; if (v == null) continue;
      el.textContent = AB.zahl ? AB.zahl(v) : String(v); el.setAttribute("fill", "#9aa1ab"); el.style.fill = "#9aa1ab"; el.classList.add("ab-verdeckt");
    }
  }
}
/* „+“ unter den Figuren: leer, Kopie, Kopie mit Veränderung (operative Reihen nach PIKAS) */
let selbstWahl = null;
const SCHRITTE = [1, 2, 5, 10, -1];
function selbstPlusMenue(knopf, d) {
  const S = B[d.typ].selbst, its = d.items || [], letzte = its.length - 1, voll = letzte >= 0 && Object.keys({ ...its[letzte].eig, ...its[letzte].vl }).length;
  const r = d.reihe, chip = n => `<button data-sch="${n}">${n > 0 ? "+" : "−"}${Math.abs(n)}</button>`;
  bandPopup(knopf, "selbstPlus", () => `<div class="ab-selbst-menue">
      <button data-m="leer">${IC.plus}<span>${LEER_WORT[S.wort[0]] || "Leere Figur"}</span></button>
      ${voll ? `<button data-m="kopie">${IC.kopie}<span>Kopie von ${letzte + 1}</span></button>` : ""}
      ${voll && r ? `<button data-m="weiter">${IC.kopie}<span>Weiter wie eben</span><small>${r.schritt > 0 ? "+" : "−"}${Math.abs(r.schritt)}</small></button>` : ""}
      ${voll ? `<div class="ab-selbst-sch"><span>Kopie, eine Zahl verändern</span><div>${SCHRITTE.map(chip).join("")}</div></div>` : ""}
    </div>`, pop => {
    pop.onclick = e => {
      const bt = e.target.closest("[data-m], [data-sch]"); if (!bt) return; bandPop?.zu();
      if (bt.dataset.m === "leer") { merken(); d.n = its.length + 1; B[d.typ].gen(d); geaendert(true); zeigeEig(); setTimeout(() => selbstOeffnen(d.id, d.items.length - 1)); return; }
      const kopie = () => { merken(); const neu = JSON.parse(JSON.stringify(its[letzte])); d.items.push(neu); d.n = d.items.length; return neu; };
      if (bt.dataset.m === "kopie") { kopie(); geaendert(true); zeigeEig(); return; }
      if (bt.dataset.m === "weiter") { const neu = kopie(); if (!selbstVeraendern(d, neu, r.key, r.schritt)) { d.items.pop(); d.n = d.items.length; } geaendert(true); zeigeEig(); return; }
      const sch = +bt.dataset.sch; kopie(); geaendert(true); zeigeEig();
      selbstWahl = { id: d.id, i: d.items.length - 1, schritt: sch };
      meldung(`Klicke in der neuen Figur die Zahl an, die sich um ${sch > 0 ? "+" : "−"}${Math.abs(sch)} verändern soll`);
    };
  }, "ab-selbst-pop");
}
/* eine selbst eingetragene Zahl verändern; der Rest bleibt, soweit er kann, und rechnet sich mit */
function selbstVeraendern(d, it, key, schritt) {
  const S = B[d.typ].selbst, inVl = it.vl?.[key] != null, alt = inVl ? it.vl[key] : it.eig[key];
  if (alt == null) { meldung("Nur selbst eingetragene Zahlen lassen sich verändern"); return false; }
  const neuE = { ...it.eig }, neuV = { ...(it.vl || {}) }; (inVl ? neuV : neuE)[key] = alt + schritt;
  if (alt + schritt < (S.min ?? 0)) { meldung("Die Zahl würde zu klein"); return false; }
  const f = S.pruefe(d, it, { ...neuV, ...neuE }); if (f) { meldung(f === "widerspruch" ? "So passt es nicht zu den anderen Zahlen" : "Damit geht es nicht mit ganzen Zahlen ab 0 auf"); return false; }
  it.eig = neuE; if (Object.keys(neuV).length) it.vl = neuV;
  if (S.fertig(d, it) && !S.loesen(d, it, { pref: true })) S.offen?.(it);
  d.reihe = { key, schritt };
  return true;
}
/* wie viele Lösungen lassen die eigenen Zahlen zu? (zwischengespeichert, neu bei jeder Änderung) */
function selbstAnzahl(b, it) {
  const S = B[b.typ]?.selbst; if (!S?.alle || !S.fertig(b, it)) return null;
  const key = JSON.stringify([2, it.eig, it.vl || {}, it.sig || "", b.op || "", b.stufen || "", b.zeilen || "", b.zsumme || "", b.spalten || ""]);
  if (it._ak !== key) { const r = S.alle(b, it); it.anz = { n: r.anzahl, viele: r.viele, unendlich: !!r.unendlich }; it._ak = key; }
  return it.anz;
}
const MAX_ALLE = 3;
const anzText = a => a.unendlich ? "unendlich viele Lösungen" : a.viele ? "sehr viele Lösungen" : `${a.n} ${a.n === 1 ? "Lösung" : "Lösungen"}`;
/* „Alle aufs Blatt“: die Figur so oft, wie es Lösungen gibt – gleiche Vorgaben, in der Lösung jeweils eine andere */
function selbstAlle(b, i) {
  const S = B[b.typ].selbst, it = b.items[i], r = S.alle(b, it); if (r.viele || r.anzahl < 2 || r.anzahl > MAX_ALLE) return;
  merken();
  const neu = r.los.slice(0, r.anzahl).map(w => { const c = JSON.parse(JSON.stringify(it)); S.setze(c, w, b); c.fest = true; return c; });
  b.items.splice(i, 1, ...neu); b.n = b.items.length;
  geaendert(true); zeigeEig(); meldung(`${r.anzahl} ${S.wort[1]} mit allen Lösungen auf dem Blatt`);
}
function selbstMehrHtml(d, S) {
  const zeilen = (d.items || []).map((it, i) => [it, i, selbstAnzahl(d, it)]).filter(([it, , a]) => a && (a.viele || a.n > 1) && !it.fest);
  if (!zeilen.length) return "";
  return `<div class="ab-selbst-mehr">${zeilen.map(([, i, a]) => `<div><b>${S.einzeln ? "" : i + 1}</b><span>${anzText(a)}</span>${!S.einzeln && !a.viele && a.n <= MAX_ALLE ? `<button data-selbst-alle="${i}">Alle ${a.n} aufs Blatt</button>` : ""}</div>`).join("")}</div>`;
}
function selbstUmschalten(b, an) {
  const def = B[b.typ]; if (!def?.selbst || !!b.eigen === an) return;
  merken(); delete b.buch; delete b.tx;
  const S = def.selbst, std = (() => { try { return def.neu?.().anw; } catch { return null; } })();
  if (an) { b.eigen = true; b.items = []; if (S.anw && (!b.anw || b.anw === std || b.anw === def.anw)) { b.anwVorSelbst = b.anw; b.anw = S.anw; } }
  else { delete b.eigen; if (b.anwVorSelbst != null && b.anw === S.anw) b.anw = b.anwVorSelbst; delete b.anwVorSelbst; }
  def.gen(b); geaendert(true); zeigeEig();
  if (an) setTimeout(() => selbstOeffnen(b.id, 0));
}
/* Enter: alle Figuren mit eigenen Zahlen, die noch nicht fertig sind, bekommen den Rest als Lösung (nochmal Enter = neu würfeln) */
function selbstFertig(b) {
  const S = B[b?.typ]?.selbst; if (!S || !b.eigen) return;
  const mit = b.items.filter(it => Object.keys(it.eig || {}).length + Object.keys(it.vl || {}).length); if (!mit.length) { meldung("Erst Zahlen ins Blatt eintragen"); return; }
  const offen = mit.filter(it => !it.fest), ziel = offen.some(it => !S.fertig(b, it)) ? offen.filter(it => !S.fertig(b, it)) : offen;
  if (!ziel.length) { meldung("Alle Lösungen stehen schon fest – Zahl ändern, um neu zu rechnen"); return; }
  merken(); let fehl = 0; ziel.forEach(it => { if (!S.loesen(b, it)) fehl++; });
  geaendert(true); zeigeEig();
  const mehr = ziel.map(it => [b.items.indexOf(it), selbstAnzahl(b, it)]).filter(([, a]) => a && (a.viele || a.n > 1));
  const leerNr = b.items.map((it, i) => Object.keys({ ...it.eig, ...it.vl }).length ? 0 : i + 1).filter(Boolean);
  const leerTxt = leerNr.length ? ` · ${leerNr.length === 1 ? `${S.wort[0]} ${leerNr[0]} ist` : `${S.wort[1]} ${leerNr.join(", ")} sind`} noch leer` : "";
  if (!fehl && mehr.length) meldung(`Rest ergänzt · ${mehr.map(([i, a]) => `${S.einzeln ? "" : S.wort[0] + " " + (i + 1) + ": "}${anzText(a)}`).join(" · ")}${leerTxt}`);
  else if (!fehl && leerTxt) meldung(`Rest ergänzt${leerTxt}`);
  else if (fehl) meldung(fehl === ziel.length ? "Mit diesen Zahlen lässt sich der Rest nicht ergänzen" : `Bei ${fehl} ${fehl === 1 ? S.wort[0] : S.wort[1]} lässt sich der Rest nicht ergänzen`);
  else meldung(zeigeLoes ? "Rest als Lösung ergänzt" : "Rest als Lösung ergänzt – zu sehen unter „Lösungen“");
}
/* Feld einer Figur zum Eintippen öffnen: ohne key das erste leere, sonst das nächste in Tab-Reihenfolge */
function selbstOeffnen(id, i, key = null, schritt = 0) {
  const b = doc.bs.find(x => x.id === id), S = B[b?.typ]?.selbst; if (!S || !b.eigen || !b.items?.length) return false;
  if (wahl !== id) { wahl = id; wahlFrei = null; zeichne(); zeigeEig(); }
  const it = b.items[i] || b.items[0], reihe = S.felder(b, it).map(String);
  let ii = b.items.indexOf(it), k;
  if (key == null) k = reihe.find(x => it.eig?.[x] == null) ?? reihe[0];
  else { let pos = reihe.indexOf(String(key)) + schritt; if (pos >= reihe.length) { ii = (ii + 1) % b.items.length; pos = 0; } else if (pos < 0) { ii = (ii - 1 + b.items.length) % b.items.length; pos = S.felder(b, b.items[ii]).length - 1; } k = S.felder(b, b.items[ii]).map(String)[pos]; }
  const st = stueckVon(id); if (!st) return false;
  const el = $$(`#abSeiten text[data-b="${CSS.escape(id)}"]`).find(e => { const z = st.r.tx.info[+e.dataset.ti]?.meta?.z; return z && z[0] === ii && String(S.zKey(z)) === k; });
  if (!el) return false;
  el.scrollIntoView?.({ block: "nearest" });
  const r = el.getBoundingClientRect(), tr = textBei(id, r.left + r.width / 2, r.top + r.height / 2); if (!tr) return false;
  textZiel = { id, n: tr.n }; elementDirekt(id, tr); return true;
}
/* Sprachen zum Vorlesen – gleich für den QR-Code an der Aufgabenstellung und den Baustein „QR-Code“:
   Wie das Blatt (Standard, folgt der Lesehilfe) · Nur Deutsch · Deutsch + Übersetzung · Nur Übersetzung,
   dazu eine oder mehrere Sprachen (Reihenfolge = Reihenfolge des Antippens). Beim Baustein je Sprache ein Feld für den eigenen Text. */
const OHNE_STIMME = new Set(["ps", "ckb", "kmr"]);   // auf den meisten Geräten keine Sprachausgabe
const VQ_MODI = [["blatt", "Wie das Blatt"], ["de", "Nur Deutsch"], ["zusatz", "Mit Übersetzung"], ["nur", "Nur Übersetzung"]];
function vorleseWahlHtml(d, o = {}) {
  const spN = c => AB.SP?.[c]?.n.replace(/ \(.*\)/, "") || "Deutsch", aufz = l => l.map(spN).join(", ").replace(/, ([^,]*)$/, " und $1");
  const W = AB.vorleseWahl?.(d, doc.s); if (!W) return "";
  const v = AB.vorleseTeile(d, doc.s, o.baustein ? { text: d.text || "", texte: d.vqTexte } : {});
  const blattN = doc.s.sprache && AB.SP?.[doc.s.sprache] ? (doc.s.spracheNur || doc.s.spracheArt === "nur" ? "Nur " + spN(doc.s.sprache) : "Deutsch + " + spN(doc.s.sprache)) : "Nur Deutsch";
  const eigen = W.wahl === "zusatz" || W.wahl === "nur";
  const liest = v.teile.map(t => `<span class="ab-vq-t">${AB.flagge?.(t.l) || ""}${esc(spN(t.l))}</span>`).join(`<i class="ab-vq-pfeil">→</i>`);
  let h = `<div class="ab-f ab-vq" data-vqwahl>${o.label ? `<label>${esc(o.label)}</label>` : ""}
    <div class="ab-seg raster ab-vq-modus" style="--sp:2">${VQ_MODI.map(([m, n]) => `<button data-vm="${m}" class="${W.wahl === m ? "an" : ""}" ${m === "blatt" ? `data-tip="${esc("Wie die Lesehilfe des Blatts: " + blattN)}"` : ""}>${esc(n)}</button>`).join("")}</div>`;
  if (eigen) h += `<div class="ab-vq-spr ab-vq-mehr">${(AB.SPRACHEN || []).map(([c, n, e]) => { const i = W.liste.indexOf(c); return `<button data-vl="${c}" class="${i >= 0 ? "an" : ""}" data-tip="${esc(n + (e && e !== n ? " · " + e : ""))}">${AB.flagge?.(c) || ""}${i >= 0 && W.liste.length > 1 ? `<b class="ab-vq-nr">${i + 1}</b>` : ""}</button>`; }).join("")}</div>`;
  if (eigen && !W.liste.length) h += `<p class="ab-vq-hint">Sprachen antippen – auch mehrere, gelesen wird in dieser Reihenfolge.</p>`;
  if (o.baustein) for (const c of W.sprachen) {
    const auto = (d.text || "").trim() ? AB.uebersetze?.(d.text, c) : null, sp = AB.SP[c];
    h += `<div class="ab-vq-eigen">${AB.flagge?.(c) || ""}<textarea data-vqtext="${c}" rows="2" dir="${sp.rtl ? "rtl" : "ltr"}" lang="${c}" spellcheck="false" placeholder="${esc(auto ? auto.t : "Text auf " + spN(c))}">${esc(d.vqTexte?.[c] || "")}</textarea></div>`;
  }
  h += `<div class="ab-vq-liest"><span class="ab-vq-l">Liest</span>${liest || "–"}</div>`;
  if (v.fehlt.length) h += `<p class="ab-vq-hw">${o.baustein ? `Für ${esc(aufz(v.fehlt))} gibt es keine fertige Übersetzung – den Text oben selbst eintragen, sonst ${v.fehlt.length > 1 ? "werden diese Sprachen" : "wird die Sprache"} ausgelassen.` : `Diese Aufgabenstellung ist nicht auf ${esc(aufz(v.fehlt))} übersetzt – ${W.modus === "nur" && !v.teile.some(t => t.l !== "de") ? "der Code liest sie auf Deutsch" : (v.fehlt.length > 1 ? "diese Sprachen werden" : "die Sprache wird") + " ausgelassen"}.`}</p>`;
  else if (v.teilweise.length) h += `<p class="ab-vq-hw">${esc(aufz(v.teilweise))}: nur teilweise übersetzt – ${W.modus === "nur" ? "der Code liest erst Deutsch, dann den übersetzten Teil" : "gelesen wird, was übersetzt ist"}.</p>`;
  const ohne = W.sprachen.filter(c => OHNE_STIMME.has(c));
  if (ohne.length) h += `<p class="ab-vq-hw">Für ${esc(aufz(ohne))} haben viele Handys und Tablets keine Stimme. Die Seite zeigt den Text dann nur an.</p>`;
  if (!o.baustein) { const q = AB.vorleseQr?.(d, { doc }); if (q && q.g / (q.plan.m.length + 4) < .3) h += `<p class="ab-vq-hw">Zu viel Text für einen gut lesbaren QR-Code – weniger Sprachen wählen.</p>`; }
  if (!o.baustein) h += `<button class="ab-link" data-a="vqAlle">Für alle Aufgaben übernehmen</button>`;
  return h + `</div>`;
}
/* QR-Code zum Vorlesen an der Aufgabenstellung: an/aus, dann die Sprachen */
/* Übersetzung der Aufgabenstellung: nur sichtbar, wenn das Wörterbuch sie nicht ganz übersetzt (oder eine eigene da ist).
   Sprachen: die des Blatts und die des QR-Codes. Eigene Übersetzung gilt für genau diesen Wortlaut (b.anwUeb). */
const GT_CODE = { kmr: "ku" };   // Google: Kurmandschi = ku
function anwUebFeld(d) {
  if (!(d.anw || "").trim() || !AB.anwUebStatus) return "";
  const codes = [...new Set([doc.s.sprache, ...(d.vq ? AB.vorleseWahl?.(d, doc.s)?.sprachen || [] : [])])].filter(c => c && AB.SP?.[c]);
  let h = "";
  for (const c of codes) {
    const st = AB.anwUebStatus(d, c); if (!st || (st.art === "voll" && !st.veraltet)) continue;
    const sp = AB.SP[c], n = sp.n.replace(/ \(.*\)/, ""), e = d.anwUeb?.[c];
    const hw = st.veraltet ? `Aufgabenstellung geändert – Übersetzung prüfen` : st.art === "keine" ? `Nicht übersetzt` : st.art === "teil" ? `Nur teilweise übersetzt` : "";
    // Google Übersetzer zum Nachschlagen und Prüfen (neuer Tab, deutscher Text vorausgefüllt)
    const gt = `https://translate.google.com/?sl=de&tl=${GT_CODE[c] || c}&text=${encodeURIComponent(AB.ohneAuszeichnung(d.anw).trim())}&op=translate`;
    const link = `<a class="ab-gt" href="${esc(gt)}" target="_blank" rel="noopener" data-tip="Deutschen Text im Google Übersetzer öffnen">Google Übersetzer ↗</a>`;
    h += `<div class="ab-vq-eigen" data-anwueb-z="${c}">${AB.flagge?.(c) || ""}<div class="ab-anwueb-sp"><p class="ab-vq-hw">${hw ? esc(hw) + (st.veraltet ? ` · <button class="ab-link" data-anwok="${c}">Passt so</button>` : "") + " " : ""}<span class="ab-gt-z">${hw ? "· " : ""}${link}</span></p><textarea data-anwueb="${c}" rows="2" dir="${sp.rtl ? "rtl" : "ltr"}" lang="${c}" spellcheck="false" placeholder="${esc(st.u?.t || "Aufgabenstellung auf " + n)}">${esc(e?.t || "")}</textarea></div></div>`;
  }
  return h ? `<div class="ab-f ab-anwueb"><label>Übersetzung</label>${h}</div>` : "";
}
function vqFeld(d) {
  if (!(d.anw || "").trim()) return "";
  const h = `<label class="ab-f ab-schalter"><input type="checkbox" data-k="vq" ${d.vq ? "checked" : ""}><span></span><em>QR-Code zum Vorlesen<small>Scannen und die Aufgabenstellung hören</small></em></label>`;
  return d.vq ? h + vorleseWahlHtml(d) : h;
}
/* selbst eingetragen: Einstellungen, die nur fürs Erzeugen gelten (Aufbau, Schwierigkeit …), ausblenden */
function feldSicht(liste, d) {
  const SB = d?.eigen && (B[d.typ]?.selbst || B[d.typ]?.aktion?.wgArt) ? B[d.typ].selbst || {} : null;
  return SB ? liste.filter(f => f.t !== "stufe" && !SB.aus?.includes(f.k) && !(f.k === "n" && B[d.typ]?.selbst)) : liste;
}
function felder(liste, d, ziel, pre = "abf", kompakt = false) {
  liste = feldSicht(artTrennen(liste, d), d);
  return liste.filter(f => !f.wenn || f.wenn(d)).map((f, i) => {
    const id = pre + i, [lt, lh] = teileLabel(f.l), lab = f.l ? `<label for="${id}">${esc(lt)}${lh ? `<small class="ab-hint">${esc(lh)}</small>` : ""}</label>` : "";
    const wert = f.ziel === "doc" ? doc[f.k] : d[f.k];
    switch (f.t) {
      case "text": return `<div class="ab-f${f.reihe ? " reihe" : ""}">${lab}<input type="text" id="${id}" data-k="${f.k}" ${f.ziel ? `data-ziel="${f.ziel}"` : ""} ${f.platzhalter ? `placeholder="${esc(typeof f.platzhalter === "function" ? f.platzhalter(d) : f.platzhalter)}"` : ""} value="${esc(wert ?? "")}"></div>`;
      case "lang": if (f.rich) return `<div class="ab-f">${lab}${richFeld(f.k, wert, f.zeilen || 4, f.gen)}</div>`;
        return `<div class="ab-f">${lab}<textarea id="${id}" data-k="${f.k}" rows="${f.zeilen || 4}" ${f.gen ? "data-gen" : ""} ${f.platzhalter ? `placeholder="${esc(f.platzhalter)}"` : ""} spellcheck="false">${esc(wert ?? "")}</textarea></div>`;
      case "zahl": return zahlFeld(f, id, wert, lab);
      case "an": return `<label class="ab-f ab-schalter"><input type="checkbox" data-k="${f.k}" ${f.um ? "data-um" : ""} ${f.gen ? "data-gen" : ""} ${(f.um ? !wert : f.standard ? wert !== false : wert) ? "checked" : ""}><span></span><em>${esc(lt)}${lh ? `<small>${esc(lh)}</small>` : ""}</em></label>`;
      case "wahl": {
        const akt = String(f.akt ? f.akt() : wert ?? f.std), lang = Math.max(...f.o.map(o => o[1].length));
        const breite = f.o.reduce((a, o) => a + o[1].length * 7 + 18, 0);
        if (kompakt ? f.o.length <= 5 && breite <= 250 && lang <= 9 : f.o.length <= SEG_MAX && lang <= 17) {
          const sp = kompakt || breite <= 262 ? 0 : lang > 10 || f.o.length === 4 ? 2 : 3;
          // kurze Auswahl: Beschriftung und Knöpfe in einer Zeile, wenn beides nebeneinander passt
          const reihe = f.reihe || (!sp && !lh && !kompakt && lt && lt.length * 6.8 + 14 + f.o.reduce((a, o) => a + o[1].length * 6.9 + 18, 6) <= 258);
          return `<div class="ab-f${reihe ? " reihe" : ""}">${lab}<div class="ab-seg${sp ? " raster" : ""}" ${sp ? `style="--sp:${sp}"` : ""} data-k="${f.k}" ${f.gen ? "data-gen" : ""}>${f.o.map(([v, n, tip]) => `<button data-v="${esc(v)}" class="${akt === String(v) ? "an" : ""}"${tip ? ` title="${esc(tip)}"` : ""}>${esc(n)}</button>`).join("")}</div></div>`;
        }
        const wid = (WAHL.set(++wahlNr, f), wahlNr), n = f.o.find(o => String(o[0]) === akt)?.[1] ?? "–";
        return `<div class="ab-f">${lab}<button class="ab-katwahl" id="${id}" data-wahl="${wid}" data-k="${f.k}" ${f.ziel ? `data-ziel="${f.ziel}"` : ""} ${f.gen ? "data-gen" : ""}><span>${esc(n)}</span>${IC.pfeil}</button></div>`;
      }
      case "mehr": return `<div class="ab-f">${lab}<div class="ab-seg mehr" data-mehr="${f.k}">${f.o.map(([v, n]) => `<button data-v="${v}" class="${d[f.k]?.[v] ? "an" : ""}">${n}</button>`).join("")}</div></div>`;
      case "lin": {
        const reihe = ["1", "2", "3", "4", "5", "k7", "k5", "0"].filter(v => LINEATUR[v]);
        const kachel = (v, name, tip, an, blatt) => `<button data-v="${v}" class="${an ? "an" : ""}${blatt ? " blatt" : ""}" data-tip="${esc(tip)}">${linBild(blatt ? (doc.s.lin || "2") : v)}<span>${esc(name)}</span></button>`;
        return `<div class="ab-f">${lab}<div class="ab-lin" data-k="${f.k}" style="--sp:${f.ohneBlatt ? 4 : 5}">${f.ohneBlatt ? "" : kachel("", "Blatt", "wie das Blatt", !wert, true)}${reihe.map(v => kachel(v, LIN_KURZ[v] || LINEATUR[v].kurz, LINEATUR[v].name, (wert || "") === v)).join("")}</div>${d?.typ && f.k ? `<button class="ab-link" data-a="linAbst" data-k="${f.k}">Abstände einstellen</button>` : ""}</div>`;
      }
      case "wuerfel": return `<div class="ab-f"><button class="knopf ab-wuerfel" data-a="wuerfel">${IC.wuerfel}${esc(f.l || "Neu würfeln")}</button></div>`;
      case "knopf": return `<div class="ab-f"><button class="knopf ${f.gefahr ? "gefahr" : ""}" data-a="${esc(f.a)}">${esc(f.l)}</button></div>`;
      case "selbst": return selbstFeldHtml(d);
      case "bild": return `<div class="ab-f ab-bildwahl">${d.src ? `<img src="${esc(d.src)}" alt="">` : ""}<div class="reihe"><button class="knopf" data-a="hochladen">${IC.laden}Hochladen</button><button class="knopf" data-a="galerie">Aus der Galerie</button></div></div>`;
      case "breite": {
        const f = bruch(d);
        return f < .999 ? `<div class="ab-f"><label>Position</label><div class="ab-seg" data-k="pos">${[["links", "Links"], ["mitte", "Mitte"], ["rechts", "Rechts"]].map(([v, n]) => `<button data-v="${v}" class="${(d.pos || "links") === v ? "an" : ""}">${n}</button>`).join("")}</div></div>` : "";
      }
      case "anw": // Text und Format der Anweisung werden direkt auf dem Blatt bearbeitet; Symbole kommen über die Leiste links
        return `<div class="ab-f reihe"><label>Niveau</label><div class="ab-sterne" data-tip="Niveau">${[1, 2, 3].map(n => `<button data-niveau="${n}" class="${(d.niveau || 0) >= n ? "an" : ""}">★</button>`).join("")}</div></div>` + anwUebFeld(d) + vqFeld(d);
      case "raster": return rasterFeld(d, f);
      case "stufe": return `<div class="ab-f reihe"><label>Schwierigkeit</label><div class="ab-seg" data-stufe>${[["leicht", "Leicht", "★"], ["mittel", "Mittel", "★★"], ["knifflig", "Knifflig", "★★★"]].map(([v, n, st]) => `<button data-v="${v}" data-tip="${n}" aria-label="${n}" class="${d.stufe === v ? "an" : ""}"><small>${st}</small></button>`).join("")}</div></div>`;
      case "katwahl": { const n = (typeof f.o === "function" ? f.o(d) : f.o).flatMap(g => g[1]).find(o => o[0] === wert)?.[1] || "–"; return `<div class="ab-f">${lab}<button class="ab-katwahl" data-katwahl="${f.k}"><span>${esc(n)}</span>${IC.pfeil}</button></div>`; }
      case "suche": return `<div class="ab-f ab-suche-f"><label>${esc(f.l)}</label><input type="search" data-suche placeholder="Aufgaben im Portal suchen"><div class="ab-suchliste"></div></div>`;
      case "eigen": return `<div class="ab-f">${lab}${f.html(d)}</div>`;
      case "vorlese": AB.qrAltNorm?.(d); return vorleseWahlHtml(d, { baustein: true, label: f.l });
      case "zeilen": return `<div class="ab-f">${AB.zeilenHtml(d, f)}</div>`;
      case "fmtliste": return `<div class="ab-f">${lab}${AB.fmtListeHtml(d.fmt || {}, d.liste || [], { ohne: d.ohne || [] })}</div>`;
      case "farbe": {
        const fid = (FARBE_FELD.set(++farbeNr, f), farbeNr);
        const akt = wert ?? f.standard ?? "";
        const norm = AB.farbeNorm?.(akt);
        const istOhne = f.ohne != null && akt === f.ohne;
        const punktHex = istOhne ? "" : norm || (typeof f.vorschau === "function" ? f.vorschau(d) : f.vorschau) || "#ffffff";
        const text = f.namen?.[akt] || norm || (akt ? String(akt) : (f.namen?.[""] || "Standard"));
        return `<div class="ab-f reihe">${lab}<button type="button" class="ab-farbfeld" id="${id}" data-farbfeld="${fid}" data-k="${f.k}" ${f.ziel ? `data-ziel="${f.ziel}"` : ""} ${f.gen ? "data-gen" : ""}><span class="ab-farbfeld-punkt${istOhne ? " ohne" : ""}"${punktHex ? ` style="--f:${esc(punktHex)}"` : ""}></span><span class="ab-farbfeld-text">${esc(text)}</span>${IC.pfeil}</button></div>`;
      }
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
  else if (f.z.t === "feld") feldFokus(f.z.k, true);   // nur zeigen, nicht hineinschreiben – Entf löscht dann den Baustein
  else if (f.z.t === "nr") nrPop(pt);
  else if (f.z.t === "wahl" || f.z.t === "zahl") zonenPop(id, zi, f.z);
  else if (f.z.t === "klick" || f.z.t === "weg") { merken(); const t = f.z.klick(b); geaendert(true); if (typeof t === "string") meldung(t); }
  else if (f.z.t === "umschalt") { merken(); const l = new Set(b[f.z.k] || []); l.has(f.z.v) ? l.delete(f.z.v) : l.add(f.z.v); b[f.z.k] = [...l]; geaendert(true); }
}
/* Klick auf eine Angabe direkt auf dem Blatt (z. B. Reiter einer Stationskarte): kleines Menü bzw. Zahl zum Ändern.
   zone: { t: "wahl", wert, o: [[wert, name, symbolpfade]], setze(b, v) } oder { t: "zahl", name, wert, min, max, setze(b, v) } */
function zonenPop(id, zi, z) {
  $(".ab-pop")?.remove();
  const zEl = $(`.ab-bs[data-id="${CSS.escape(id)}"] .ab-zone[data-zi="${zi}"]`); if (!zEl) return;
  const r = zEl.getBoundingClientRect(), pop = document.createElement("div"), zahl = z.t === "zahl"; pop.className = "ab-pop ab-zpop" + (zahl ? " zahl" : "");
  pop.innerHTML = zahl ? `<button data-d="-1" aria-label="weniger">−</button><input type="text" inputmode="numeric" maxlength="2" value="${z.wert}" aria-label="${esc(z.name || "Zahl")}"><button data-d="1" aria-label="mehr">+</button>`
    : z.o.map(([v, n, ic]) => `<button data-v="${esc(v)}" class="${v === z.wert ? "an" : ""}">${ic ? `<svg viewBox="0 0 24 24">${ic}</svg>` : ""}<span>${esc(n)}</span></button>`).join("");
  document.body.appendChild(pop);
  const w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
  pop.style.top = (r.bottom + 6 + h < innerHeight - 8 ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + "px";
  let akt = z.wert;
  const setze = v => { if (v === akt) return; const b = doc.bs.find(x => x.id === id); if (!b) return; akt = v; merken(); z.setze(b, v); geaendert(true); zeigeEig(); };
  const inp = $("input", pop), ausFeld = () => { if (!inp) return; const v = parseInt(inp.value, 10); if (v) setze(Math.max(z.min, Math.min(z.max, v))); };
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) { ausFeld(); zu(); } };
  const taste = e => {
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(); }
    else if (e.key === "Enter" && inp) { e.preventDefault(); e.stopImmediatePropagation(); ausFeld(); zu(); }
    else if (inp && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); e.stopImmediatePropagation(); schritt(e.key === "ArrowUp" ? 1 : -1); }
  };
  const schritt = d => { const v = Math.max(z.min, Math.min(z.max, (parseInt(inp.value, 10) || akt) + d)); inp.value = v; setze(v); };
  pop.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; if (zahl) schritt(+bt.dataset.d); else { setze(bt.dataset.v); zu(); } };
  // am Touchgerät bleibt die Tastatur zu, bis man das Feld selbst antippt
  if (inp) { inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ""); }; if (!beruehrung()) { inp.focus(); inp.select(); } }
  setTimeout(() => { if (!pop.isConnected) return; document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
}
/* Klick auf eine Aufgabennummer: Darstellung der Nummern für das ganze Blatt wählen */
function nrPop(pt) {
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-nrpop";
  const akt = doc.s.nrStil || "kreis", c = { ...AB.ctxBasis(doc), size: 15 };
  pop.innerHTML = `<div class="ab-nrpop-titel">Aufgabennummern</div><div class="ab-nrpop-raster">${AB.NR_STILE.map(([v, n]) => { const z = AB.nummer(2, { ...c, nrStil: v }); return `<button data-v="${v}" class="${v === akt ? "an" : ""}"><svg viewBox="-1 -1 ${(z.w + 1).toFixed(1)} 8" style="width:${((z.w + 1) * 4.2).toFixed(0)}px;height:34px" fill="#16202b">${z.svg}</svg><span>${esc(n)}</span></button>`; }).join("")}</div>
    <label class="ab-nrpop-aus"><input type="checkbox" ${doc.s.nummern === false ? "" : "checked"}> Aufgaben nummerieren</label>`;
  document.body.appendChild(pop);
  const w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, pt.x - 20)) + "px";
  pop.style.top = (pt.y + 14 + h < innerHeight - 8 ? pt.y + 14 : Math.max(8, pt.y - h - 14)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  pop.onchange = e => { if (e.target.type === "checkbox") { merken(); doc.s.nummern = e.target.checked; geaendert(true); zu(); } };
  pop.onclick = e => { const bt = e.target.closest("button[data-v]"); if (!bt) return; merken(); doc.s.nrStil = bt.dataset.v; geaendert(true); zu(); };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
}
/* Feld in der Seitenleiste anspringen, kurz aufleuchten lassen, Textfelder gleich bearbeitbar */
function feldFokus(key, nurZeigen) {
  if (!key) return;
  for (const box of [$("#abEig"), $("#abBand")]) if (box && feldFokusIn(box, key, nurZeigen)) return;
}
function feldFokusIn(box, key, nurZeigen) {
  const el = $(`.ab-ce[data-k="${key}"], textarea[data-k="${key}"], input[data-k="${key}"]:not([type=checkbox]), [data-katwahl="${key}"], [data-wahl][data-k="${key}"], [data-auswahl][data-k="${key}"], [data-mehrliste-k="${key}"], [data-quelle="${key}"], .ab-seg[data-k="${key}"], [data-mehrliste="${key}"], .ab-lin[data-k="${key}"], input[type=checkbox][data-k="${key}"], .ab-raster [data-zelle]`, box)
    || (key === "zellen" ? $(".ab-raster [data-zelle]", box) : null);
  const f = el?.closest(".ab-f, .ab-band-anw, .am-chip"); if (!f) return false;
  if (box.id === "abEig") {
    const g = f.closest(".am-gruppe"); if (g) { menueReiter = g.dataset.gruppe; reiterZeigen(box); if (menueReiter === "aussehen" && g.classList.contains("zu")) { ausAuf = true; g.classList.remove("zu"); $(".am-klapp", g)?.setAttribute("aria-expanded", "true"); } }
    // nur im Panel nach oben/unten scrollen – scrollIntoView würde auf dem Handy den ganzen Editor seitwärts schieben
    let sc = f.parentElement; while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
    if (sc && sc !== document.body) { const r = f.getBoundingClientRect(), b = sc.getBoundingClientRect(); sc.scrollTo({ top: sc.scrollTop + r.top - b.top - (b.height - r.height) / 2, behavior: "smooth" }); }
  }
  f.classList.remove("ab-blink"); void f.offsetWidth; f.classList.add("ab-blink");
  setTimeout(() => f.classList.remove("ab-blink"), 1300);
  if (!nurZeigen && !beruehrung() && el.matches("textarea, input[type=text], input[type=number], .ab-ce, .ab-raster input")) {
    el.focus({ preventScroll: true });
    if (el.matches(".ab-ce")) { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); }
    else if (el.setSelectionRange && el.type !== "number") { const n = el.value.length; el.setSelectionRange(n, n); }
  }
  return true;
}
function inlineZu() {
  if (!inline) return;
  const i = inline; inline = null; i.el.remove();
  zeichne(); zeigeEig();
}
function inlinePos() {
  if (!inline) return;
  const f = stueckMitZone(inline.id, inline.zi), zEl = $(`.ab-bs[data-id="${esc(inline.id)}"] .ab-zone[data-zi="${inline.zi}"]`);
  if (!f || !zEl) { inlineZu(); return; }
  const mitte = $("#abMitte"), mr = mitte.getBoundingClientRect(), r = zEl.getBoundingClientRect(), z = f.z, el = inline.el;
  const st = f.st, P = seiteL(st.sp), grenze = st.frei ? (st.sp?.W || L.W) - 3 : P.m + (st.sp?.dx || 0) + P.cw;
  const wFrei = st.b.typ === "text" && (!z.align || z.align === "links") ? Math.max(r.width, (grenze - st.x - (z.x || 0)) * k) : r.width;
  Object.assign(el.style, { left: r.left - mr.left + mitte.scrollLeft + "px", top: r.top - mr.top + mitte.scrollTop + "px", width: wFrei + "px" });
  // Eingabekasten nur so breit wie der Text (linksbündig), sonst wie das Feld
  const eng = z.t === "text" && !z.tab && (!z.align || z.align === "links");
  Object.assign(inline.ce.style, eng ? { width: "fit-content", minWidth: Math.min(r.width, 3 * z.size * AB.PT * k) + "px", maxWidth: "100%" } : { width: "", minWidth: "", maxWidth: "" });
  inline.ce.style.setProperty("--fs", z.size * AB.PT * k + "px");
  Object.assign(inline.ce.style, { fontSize: z.size * AB.PT * k + "px", lineHeight: z.lh || 1.45, minHeight: (z.size * AB.PT * (z.lh || 1.45)) * k + "px", textAlign: { mitte: "center", rechts: "right", block: "justify" }[z.align] || "left" });
}
function textDirekt(b, z, zi) {
  inlineZu();
  const el = document.createElement("div"); el.className = "ab-inline";
  const fam = AB.FAM[doc.s.schrift] || "GS";
  const mitQr = z.k === "anw" && B[b.typ]?.anw !== undefined;
  el.innerHTML = (z.plain ? "" : `<div class="ab-rich ab-inline-leiste">${RICH.map(([c, n, t, ic]) => `<button data-rich="${c}" data-tip="${n} · ${t}" tabindex="-1">${ic}</button>`).join("")}${mitQr ? `<i class="ab-il-trenn"></i><button class="ab-il-qr ${b.vq ? "an" : ""}" data-vq tabindex="-1" data-tip="${b.vq ? "QR-Code zum Vorlesen entfernen" : "QR-Code zum Vorlesen"}">${IC.qr}</button>` : ""}</div>`)
    + `<div class="ab-ce ab-inline-ce" contenteditable="true" spellcheck="true" style="font-family:${fam},Andika;color:${z.farbe || (String((z.lies ? z.lies(b) : b[z.k]) || "").trim() ? formatStatus()?.farbe : "") || "#16202b"};background:${z.bg || "#fff"};${z.b ? "font-weight:700;" : ""}">${z.plain ? esc((z.lies ? z.lies(b) : b[z.k]) || "") : zuRichHtml(z.lies ? z.lies(b) : b[z.k])}</div>`;
  $("#abMitte").appendChild(el);
  const ce = $(".ab-ce", el);
  inline = { id: b.id, zi, el, ce };
  const qrK = $("[data-vq]", el);
  if (qrK) { qrK.onpointerdown = e => e.preventDefault(); qrK.onclick = e => { e.preventDefault(); merken(); b.vq = !b.vq; inlineZu(); geaendert(true); meldung(b.vq ? "QR-Code zum Vorlesen hinzugefügt" : "QR-Code entfernt"); }; }
  inlinePos();
  bindeRich(ce, $(".ab-rich", el), () => { merken(true); const v = z.plain ? plainText(ce).replace(z.einzeilig ? /\n/g : /$^/, " ") : ausRich(ce); if (z.schreib) z.schreib(b, v); else { b[z.k] = v; AB.anwEigenMerken(b, z.k, v); } geaendert(false);
    $$(`#abEig [data-k="${z.k}"], #abBand [data-k="${z.k}"]`).forEach(pf => { if (pf !== document.activeElement) { if (pf.classList.contains("ab-ce")) pf.innerHTML = zuRichHtml(b[z.k]); else pf.value = b[z.k]; } }); }, { plain: z.plain, einzeilig: z.einzeilig, fertig: true });
  ce.addEventListener("blur", () => setTimeout(() => { if (inline?.ce === ce && document.activeElement !== ce) inlineZu(); }));
  // Tabellen: Tab / Umschalt+Tab springt ins nächste bzw. vorige Feld
  if (z.tab) ce.addEventListener("keydown", e => {
    // Listen-Tabellen (Wochenplan, Laufzettel): Enter geht in dieselbe Spalte der nächsten Zeile, in der letzten Zeile entsteht eine neue
    if (z.nachUnten && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); const id = b.id;
      const finde = () => (L.seiten.flatMap(p => p.stuecke).find(st => st.b.id === id)?.r.zonen || []).findIndex(q => q.zeile === z.zeile + 1 && q.spalte === z.spalte);
      letzterKlick = null; inlineZu();
      if (finde() < 0 && z.neueZeile) { merken(); z.neueZeile(doc.bs.find(x => x.id === id)); geaendert(true); zeichne(); }
      const ziel = finde(); if (ziel >= 0) zoneOeffnen(id, ziel); return;
    }
    if (e.key !== "Tab") return; e.preventDefault();
    const n = (L.seiten.flatMap(p => p.stuecke).find(st => st.b.id === b.id)?.r.zonen || []).length;
    const ziel = zi + (e.shiftKey ? -1 : 1); if (ziel < 0 || ziel >= n) return;
    const id = b.id; letzterKlick = null; inlineZu(); zoneOeffnen(id, ziel);
  });
  ce.focus();
  if (z.tab && !letzterKlick) { const r = document.createRange(); r.selectNodeContents(ce); getSelection().removeAllRanges(); getSelection().addRange(r); } else cursorAnKlick(ce);
  richZustand();
}
/* ---------- Direkt bearbeiten: einzelne Wörter und Zahlen, Formatierung wie in Word ---------- */
let textZiel = null;
/* Cursor dorthin setzen, wo angeklickt wurde (sonst ans Ende) */
let letzterKlick = null;
document.addEventListener("pointerdown", e => { letzterKlick = { x: e.clientX, y: e.clientY, t: Date.now() }; if (finger(e)) letzterTouch = Date.now(); }, true);
/* Touch (neue Bedienung): festgehalten wird nicht gescrollt; das Kontextmenü des Browsers beim Lang-Drücken kommt nicht, dafür öffnet ziehStart das eigene */
document.addEventListener("touchmove", e => { if (langDruck && e.cancelable) e.preventDefault(); }, { passive: false });
document.addEventListener("contextmenu", e => { if (tn() && Date.now() - letzterTouch < 1500 && e.target.closest?.("#abRahmen") && !e.target.closest("input, textarea, [contenteditable]")) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
function cursorAnKlick(ce, sonst = "ende") {
  const sel = getSelection(), k0 = letzterKlick && Date.now() - letzterKlick.t < 1500 ? letzterKlick : null;
  let r = null;
  if (k0) {
    if (document.caretRangeFromPoint) r = document.caretRangeFromPoint(k0.x, k0.y);
    else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(k0.x, k0.y); if (p) { r = document.createRange(); r.setStart(p.offsetNode, p.offset); r.collapse(true); } }
    if (r && !ce.contains(r.startContainer)) r = null;
  }
  if (!r) { r = document.createRange(); r.selectNodeContents(ce); if (sonst === "ende") r.collapse(false); }
  sel.removeAllRanges(); sel.addRange(r);
}
const stueckVon = id => L?.seiten.flatMap(p => p.stuecke).find(s => s.b.id === id && s.r?.tx);
/* Textelement eines Bausteins unter dem Zeiger (kleinstes, das den Punkt enthält) */
function textBei(id, cx, cy) {
  const st = stueckVon(id); if (!st) return null;
  let best = null;
  for (const el of $$(`#abSeiten text[data-b="${CSS.escape(id)}"]`)) {
    const r = el.getBoundingClientRect(), pad = 2;
    if (cx < r.left - pad || cx > r.right + pad || cy < r.top - pad || cy > r.bottom + pad) continue;
    const n = +el.dataset.ti, info = st.r.tx.info[n]; if (!info) continue;
    const fl = r.width * r.height; if (!best || fl < best.fl) best = { el, n, info, rect: r, fl };
  }
  return best;
}
const rechteckIn = r => { const m = $("#abMitte"), mr = m.getBoundingClientRect(); return { left: r.left - mr.left + m.scrollLeft, top: r.top - mr.top + m.scrollTop, width: r.width, height: r.height }; };
/* gesperrte Zahl: kurz rot markieren und sagen, warum */
function gesperrt(tr, grund) {
  $$(".ab-sperre").forEach(x => x.remove());
  const textEl = tr.el || (tr.n != null && tr.id ? $(`#abSeiten text[data-b="${CSS.escape(tr.id)}"][data-ti="${tr.n}"]`) : null);
  const p = rechteckIn(textEl?.isConnected ? textEl.getBoundingClientRect() : tr.rect), el = document.createElement("div");
  el.className = "ab-sperre";
  Object.assign(el.style, { left: p.left - 3 + "px", top: p.top - 2 + "px", width: p.width + 6 + "px", height: p.height + 4 + "px" });
  el.innerHTML = `<span>${esc(grund || tr.info.sperre)}</span>`;
  $("#abMitte").appendChild(el);
  const sp = el.firstElementChild, mw = $("#abMitte").clientWidth;
  if (p.left + sp.offsetWidth > mw - 10) sp.style.left = Math.max(-p.left + 8, mw - 10 - p.left - sp.offsetWidth) + "px";
  setTimeout(() => el.classList.add("weg"), 2600); setTimeout(() => el.remove(), 3000);
}
/* Wort oder Zahl direkt an Ort und Stelle bearbeiten */
let elInline = null;
/* Gehört das Wort zu einem Satz/Absatz/einer Beschriftung, die sich als Ganzes bearbeiten lässt? */
function gruppeVon(id, tr) {
  const st = stueckVon(id), k = tr?.info?.g; if (!st || !k) return null;
  const gi = st.r.tx.gr?.[k]; if (!gi || gi.fest) return null;
  const ns = st.r.tx.info.map((x, n) => x?.g === k ? n : -1).filter(n => n >= 0);
  if (ns.length < 2 || !/\p{L}/u.test(gi.o)) return null;
  if (ns.some(n => st.r.tx.info[n].meta?.aufgabe != null)) return null;
  return { k, ns, o: gi.o };
}
const gruppeRect = (id, ns) => {
  const rs = ns.map(n => $(`#abSeiten text[data-b="${CSS.escape(id)}"][data-ti="${n}"]`)?.getBoundingClientRect()).filter(Boolean);
  if (!rs.length) return null;
  const l = Math.min(...rs.map(r => r.left)), t = Math.min(...rs.map(r => r.top)), r = Math.max(...rs.map(r => r.right)), u = Math.max(...rs.map(r => r.bottom));
  return { left: l, top: t, right: r, bottom: u, width: r - l, height: u - t };
};
/* ganzen Satz bzw. Absatz an Ort und Stelle bearbeiten (wie die Überschrift) */
function gruppeDirekt(id, g, tr) {
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const v = b.tx?.[g.k], alt = AB.ohneAuszeichnung(v?.o === g.o && v.t != null ? v.t : g.o).trim();
  const rr = gruppeRect(id, g.ns) || tr.rect, bsR = $(`.ab-bs[data-id="${CSS.escape(id)}"]`)?.getBoundingClientRect();
  const info = tr.info, fs = info.size * AB.PT * k, p = rechteckIn(rr), box = document.createElement("div");
  box.className = "ab-elinline ab-grinline";
  const breite = Math.max(rr.width + 8, Math.min(bsR ? bsR.right - rr.left : rr.width, rr.width + 60));
  Object.assign(box.style, { left: p.left - 4 + "px", top: p.top - fs * .25 + "px", width: breite + "px" });
  box.innerHTML = `<div contenteditable="true" spellcheck="true" style="font-family:${info.fam},Andika;font-size:${fs}px;line-height:1.45;color:${esc(info.farbe)};white-space:pre-wrap">${esc(alt)}</div>`;
  $("#abMitte").appendChild(box);
  const ce = box.firstElementChild;
  elInline = { id, n: tr.n, info, box, ce, alt, rect: rr, gruppe: g };
  ce.focus();
  cursorAnKlick(ce);
  ce.onkeydown = e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); elementZu(true); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); elementZu(false); }
    e.stopPropagation();
  };
  ce.onpaste = e => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain") || ""); };
  ce.addEventListener("blur", () => setTimeout(() => { if (elInline?.ce === ce && document.activeElement !== ce) elementZu(true); }));
}
const selbstHinweisGezeigt = new Set();
function elementDirekt(id, tr) {
  inlineZu(); elementZu(false);
  const g = gruppeVon(id, tr); if (g) { gruppeDirekt(id, g, tr); return; }
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const vlW = tr.info.meta?.z && b.eigen && B[b.typ]?.selbst ? b.items?.[tr.info.meta.z[0]]?.vl?.[selbstKey(b, tr.info.meta.z)] : null;
  const info = tr.info.meta?.leer ? { ...tr.info, farbe: "#16202b" } : tr.info, alt = tr.info.meta?.alt != null ? String(tr.info.meta.alt) : vlW != null ? String(vlW) : tr.info.meta?.leer ? "" : b.tx?.[tr.n]?.o === info.t ? b.tx[tr.n].t ?? info.t : info.t;
  // eine Zahl aus mehreren Ziffern (schriftlich rechnen): das Feld liegt über der ganzen Zahl
  let rect = tr.rect, ziffern = null;
  if (tr.info.meta?.alt != null && tr.info.meta.z) { const st = stueckVon(id), key = JSON.stringify(tr.info.meta.z);
    const ns = st ? st.r.tx.info.map((x, n) => x?.meta?.z && JSON.stringify(x.meta.z) === key ? n : -1).filter(n => n >= 0) : [];
    const gr = ns.length > 1 ? gruppeRect(id, ns) : null; if (gr) { rect = gr; ziffern = ns; } }
  const p = rechteckIn(rect), box = document.createElement("div");
  box.className = "ab-elinline";
  const fs = info.size * AB.PT * k;
  Object.assign(box.style, { left: p.left - 3 + "px", top: p.top + p.height / 2 - fs * .72 + "px", minWidth: p.width + 6 + "px" });
  box.innerHTML = `<span contenteditable="true" spellcheck="true" style="font-family:${info.fam},Andika;font-size:${fs}px;color:${esc(info.farbe)};${info.b ? (AB.ECHT(info.fam) ? "font-weight:700;" : "-webkit-text-stroke:" + (fs * .045) + "px " + info.farbe + ";") : ""}${info.i ? "font-style:italic;" : ""}${info.u ? "text-decoration:underline;" : ""}${info.m ? "background:#fff0a0;" : ""}">${esc(alt.trim())}</span>`;
  $("#abMitte").appendChild(box);
  const ce = box.firstElementChild;
  elInline = { id, n: tr.n, info, box, ce, alt: alt.trim(), rect: tr.rect, warVl: vlW != null, ziffern };
  elPos();
  ce.focus();
  cursorAnKlick(ce);
  const zM = tr.info.meta?.z, SB = zM && b.eigen ? B[b.typ]?.selbst : null;
  // Tastenhinweis nur beim ersten Feld eines Bausteins, danach steht er im Bearbeiten-Bereich
  if (SB && !selbstHinweisGezeigt.has(b.id)) { selbstHinweisGezeigt.add(b.id); box.classList.add("ab-selbst-ein"); }
  ce.onkeydown = e => {
    if (e.key === "Enter" && e.shiftKey && SB) { e.preventDefault(); selbstVerdeckt = true; elementZu(true); selbstVerdeckt = false; }
    else if (e.key === "Enter") { e.preventDefault(); elementZu(true); if (SB) { const bb = doc.bs.find(x => x.id === id); if (bb) selbstFertig(bb); } }
    else if (e.key === "Tab" && SB) { e.preventDefault(); const key = SB.zKey(zM), sch = e.shiftKey ? -1 : 1; elementZu(true); setTimeout(() => selbstOeffnen(id, zM[0], key, sch)); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); elementZu(false); }
    e.stopPropagation();
  };
  ce.onpaste = e => { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData.getData("text/plain") || "").replace(/\s+/g, " ")); };
  ce.addEventListener("blur", () => setTimeout(() => { if (elInline?.ce === ce && document.activeElement !== ce) elementZu(true); }));
}
function elPos() {
  if (!elInline) return;
  if (elInline.gruppe) { const rr = gruppeRect(elInline.id, elInline.gruppe.ns); if (rr) { const p = rechteckIn(rr), fs = elInline.info.size * AB.PT * k; Object.assign(elInline.box.style, { left: p.left - 4 + "px", top: p.top - fs * .25 + "px" }); } return; }
  const el = $(`#abSeiten text[data-b="${CSS.escape(elInline.id)}"][data-ti="${elInline.n}"]`); if (!el) return;
  const r = (elInline.ziffern && gruppeRect(elInline.id, elInline.ziffern)) || el.getBoundingClientRect(), p = rechteckIn(r), fs = elInline.info.size * AB.PT * k;
  Object.assign(elInline.box.style, { left: p.left - 3 + "px", top: p.top + p.height / 2 - fs * .72 + "px", minWidth: p.width + 6 + "px" });
  elInline.rect = r;
}
function elementZu(speichern) {
  if (!elInline) return;
  const e = elInline; elInline = null; e.box.remove();
  if (!speichern) return;
  if (e.gruppe) {
    // ganzer Satz: Feld des Bausteins ändern, wenn der Text genau daraus stammt, sonst als Änderung am Satz merken
    const neu = e.ce.innerText.replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim();
    if (neu === e.alt) return;
    const b = doc.bs.find(x => x.id === e.id); if (!b) return;
    merken();
    const feld = (B[b.typ]?.f || []).find(f => f.k && typeof b[f.k] === "string" && b[f.k] === e.gruppe.o && ["text", "lang"].includes(f.t));
    if (feld) b[feld.k] = neu;
    else { b.tx ||= {}; if (neu === AB.ohneAuszeichnung(e.gruppe.o).trim()) delete b.tx[e.gruppe.k]; else b.tx[e.gruppe.k] = { o: e.gruppe.o, t: neu || " " }; txAufraeumen(b); }
    geaendert(true); zeigeEig(); return;
  }
  const neu = e.ce.textContent.replace(/\s+/g, " ").trim();
  if (neu === e.alt && !(e.info.meta?.z && (selbstVerdeckt || e.warVl))) return; // Shift+Enter bzw. Enter schaltet „nur in der Lösung“ um
  const b = doc.bs.find(x => x.id === e.id); if (!b) return;
  // Zahl in einem Baustein mit Zusammenhang (Mauer, Haus …): die übrigen Zahlen rechnen sich mit
  if (e.info.meta?.z && B[b.typ]?.zahlEdit) {
    const v = neu === "" ? null : +neu.replace(/[\s.]/g, "").replace(",", ".");
    merken();
    const r = B[b.typ].zahlEdit(b, e.info.meta.z, v, { verdeckt: selbstVerdeckt });
    if (r === true) { b.tx && txAufraeumen(b); geaendert(true); if (b.eigen) zeigeEig(); return; }
    gesperrt({ rect: e.rect, info: e.info }, typeof r === "string" ? r : "So passt es nicht zu den anderen Zahlen – andere Zahl wählen"); return;
  }
  // Rechenaufgabe: Zahl ändern und die Lösung neu ausrechnen
  if (e.info.meta?.aufgabe != null && B[b.typ]?.aufgabeSetzen) {
    merken(); const r = B[b.typ].aufgabeSetzen(b, e.info.meta.aufgabe, neu, e.info.t);
    if (r === true) { geaendert(true); return; }
    gesperrt({ rect: e.rect, info: e.info }, typeof r === "string" ? r : "So lässt sich die Aufgabe nicht ausrechnen"); return;
  }
  if (e.info.meta?.aufgabe != null && b.items?.[e.info.meta.aufgabe]) {
    const it = b.items[e.info.meta.aufgabe], teil = e.info.t.trim();
    const tNeu = it.t.includes(teil) ? it.t.replace(teil, neu) : null, l = tNeu ? (B[b.typ]?.loeseAufgabe || AB.loeseAufgabe)(tNeu) : null;
    if (l == null) { gesperrt({ rect: e.rect, info: e.info }, "So lässt sich die Aufgabe nicht ausrechnen"); return; }
    merken(); it.t = tNeu; it.l = Array.isArray(l) ? l : [l]; geaendert(true); return;
  }
  merken();
  b.tx ||= {};
  const v = b.tx[e.n]?.o === e.info.t ? { ...b.tx[e.n] } : { o: e.info.t };
  if (neu === e.info.t.trim()) delete v.t; else v.t = e.info.t.replace(e.info.t.trim(), neu || " ");
  b.tx[e.n] = v; txAufraeumen(b);
  geaendert(true);
}
function txAufraeumen(b) {
  for (const [n, v] of Object.entries(b.tx || {})) if (!["t", "b", "i", "u", "m", "farbe"].some(k => v[k] != null && v[k] !== false && v[k] !== "")) delete b.tx[n];
  if (b.tx && !Object.keys(b.tx).length) delete b.tx;
}
/* Ziele für die Formatierung: Wort, ganze Textzone oder alle Texte des Bausteins */
/* Mehrfachauswahl: Umschalt/Strg+Klick sammelt Wörter, Zahlen oder ganze Bausteine; Strg+A nimmt alles */
let mehr = null, mehrModus = false;
const mehrLeer = () => !mehr || (!mehr.bs.size && !mehr.tx.size && !mehr.it?.size);
function mehrStart() {
  if (mehr) return;
  mehr = { bs: new Set(), tx: new Map() };
  if (textZiel?.n != null) mehr.tx.set(textZiel.id + ":" + textZiel.n, { id: textZiel.id, n: textZiel.n });
  else if (textZiel?.zone == null && wahl && wahl !== "#kopf") mehr.bs.add(wahl);
}
function mehrUmschalten(id, n) {
  mehrStart();
  if (n == null) { mehr.it?.delete(id); mehr.bs.has(id) ? mehr.bs.delete(id) : mehr.bs.add(id); for (const k of [...mehr.tx.keys()]) if (k.startsWith(id + ":")) mehr.tx.delete(k); }
  else if (mehr.bs.has(id)) { // aus einem ganz gewählten Baustein ein Element herausnehmen
    mehr.bs.delete(id); const st = stueckVon(id);
    (st?.r.tx.info || []).forEach((x, i) => { if (x && i !== n) mehr.tx.set(id + ":" + i, { id, n: i }); });
  } else { const k = id + ":" + n; mehr.tx.has(k) ? mehr.tx.delete(k) : mehr.tx.set(k, { id, n }); }
  if (mehrLeer()) mehr = null;
  textZiel = null; mehrMarken(); fmtZustand(); panelZeigen();
}
function mehrAus() { if (!mehr) return; mehr = null; mehrMarken(); fmtZustand(); panelZeigen(); }
function allesMarkieren() {
  inlineZu(); elementZu(true); textZiel = null;
  mehr = { bs: new Set(doc.bs.filter(b => stueckVon(b.id)).map(b => b.id)), tx: new Map() };
  if (mehrLeer()) { mehr = null; return; }
  baueBand(); mehrMarken(); fmtZustand(); panelZeigen();
}
/* Einzelne Aufgaben eines Bausteins (data-item-Flächen der Bausteine mit items): je Aufgabe die sichtbaren
   Rechtecke auf dem Blatt (Bildschirmkoordinaten), je Seitenstück zusammengefasst. null = keine einzelnen Aufgaben. */
/* Liste der einzeln wählbaren Aufgaben eines Bausteins: meist b.items, bei Päckchen mit Aufbau (Entdecker, Ja/Nein …) die Päckchen (def.teilListe) */
const teilKey = b => B[b?.typ]?.teilListe?.(b) || "items";
const teilArr = b => b?.[teilKey(b)];
function aufgabenFlaechen(id) {
  const b = doc.bs.find(x => x.id === id), arr = teilArr(b); if (!Array.isArray(arr) || arr.length < 2) return null;
  const ov = $$(`#abSeiten .ab-bs[data-id="${CSS.escape(id)}"]`).map(el => el.getBoundingClientRect()), m = new Map();
  // Trefferflächen je Element (data-item) – sonst die Teil-Flächen (data-teil, z. B. Rechenpäckchen: je Aufgabe bzw. je Päckchen)
  let flEls = $$(`#abSeiten g[data-b="${CSS.escape(id)}"] rect[data-item]`), att = "data-item";
  if (!flEls.length) { flEls = $$(`#abSeiten g[data-b="${CSS.escape(id)}"] rect[data-teil]`); att = "data-teil"; }
  for (const el of flEls) {
    const i = +el.getAttribute(att); if (!(i >= 0 && i < arr.length)) continue;
    const q = el.getBoundingClientRect();
    ov.forEach((o, k) => {
      const l = Math.max(q.left, o.left), t = Math.max(q.top, o.top), r = Math.min(q.right, o.right), u = Math.min(q.bottom, o.bottom);
      if (r - l < 1 || u - t < 1) return;
      const g = m.get(i) || m.set(i, new Map()).get(i), a = g.get(k);
      g.set(k, a ? { left: Math.min(a.left, l), top: Math.min(a.top, t), right: Math.max(a.right, r), bottom: Math.max(a.bottom, u) } : { left: l, top: t, right: r, bottom: u });
    });
  }
  const out = new Map([...m].map(([i, g]) => [i, [...g.values()]]));
  return out.size > 1 ? out : null;
}
const rechteckIn2 = q => { const p = rechteckIn({ left: q.left, top: q.top, width: q.right - q.left, height: q.bottom - q.top }); return { left: p.left, top: p.top, right: p.left + p.width, bottom: p.top + p.height }; };
/* Textnummern (data-ti) je Aufgabe – über die Lage auf dem Blatt */
function aufgabenTexte(id, fl = aufgabenFlaechen(id)) {
  const m = new Map(); if (!fl) return m;
  for (const el of $$(`#abSeiten text[data-b="${CSS.escape(id)}"]`)) {
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (const [i, ps] of fl) if (ps.some(q => x >= q.left && x <= q.right && y >= q.top && y <= q.bottom)) { m.set(+el.dataset.ti, i); break; }
  }
  return m;
}
const anzahlAnpassen = b => { if (teilKey(b) === "packs") { b.pk = b.packs.length; return; } const f = (B[b.typ]?.f || []).find(f => f.t === "zahl" && ["n", "anzahl"].includes(f.k)); if (f) b[f.k] = b.items.length; };
/* Aufgaben aus einem Baustein nehmen; eigene Textänderungen (tx) rücken mit (Nummern aus der Lage auf dem Blatt von quelle) */
function aufgabenRaus(b, weg, quelle = b.id) {
  const key = teilKey(b), tiZuI = b.tx ? aufgabenTexte(quelle) : null, alt = b[key].length;
  b[key] = b[key].filter((_, i) => !weg.has(i));
  if (b.iv) { const neu = {}; for (let i = 0, j = 0; i < alt; i++) if (!weg.has(i)) { if (b.iv[i]) neu[j] = b.iv[i]; j++; } if (Object.keys(neu).length) b.iv = neu; else delete b.iv; }
  if (b.tx) {
    const raus = [...tiZuI].filter(([, i]) => weg.has(i)).map(([n]) => n), neu = {};
    for (const [n, v] of Object.entries(b.tx)) { const k = +n; if (!raus.includes(k)) neu[k - raus.filter(x => x < k).length] = v; }
    b.tx = neu; txAufraeumen(b);
  }
  anzahlAnpassen(b);
}
/* Gewählte Aufgaben neu erzeugen: jede behält das Format ihrer Stelle (d.iv), keine wird gleich einer anderen im Baustein */
function teileNeu(b, s) {
  const def = B[b.typ], key = teilKey(b); if (!def?.gen || !Array.isArray(b[key])) return false;
  const sig = x => JSON.stringify(x), da = new Set(b[key].filter((_, i) => !s.has(i)).map(sig)), fertig = new Set();
  for (let v = 0; v < 8 && fertig.size < s.size; v++) {
    const k = JSON.parse(JSON.stringify(b)); delete k.buch; delete k.zugSig;
    try { def.gen(k); } catch { return false; }
    if (!Array.isArray(k[key]) || k[key].length < b[key].length) return false;
    for (const i of s) { if (fertig.has(i)) continue; const g = sig(k[key][i]); if (da.has(g) && v < 7) continue; b[key][i] = k[key][i]; da.add(g); fertig.add(i); }
  }
  delete b.tx; delete b.zugSig; delete b.buch; return true;
}
/* Aufgabenformat für einzelne Aufgaben festlegen (Feld k = Wert v) */
function teileFormat(teile, k, v) {
  merken();
  for (const [b, s] of teile) {
    if (b.fest) continue;
    b.iv = b.iv || {};
    for (const i of s) { const o = b.iv[i] || (b.iv[i] = {}); if (String(b[k]) === String(v)) delete o[k]; else o[k] = [v, b[k]]; if (!Object.keys(o).length) delete b.iv[i]; }
    if (!Object.keys(b.iv).length) delete b.iv;
    if (!B[b.typ]?.teil?.[k]) teileNeu(b, s); else delete b.tx; // def.teil: wirkt nur beim Zeichnen, Aufgaben bleiben
  }
  geaendert(true);
}
const teilWert = (b, i, k) => AB.teilWert(b, i, k);
/* Welche Einstellungen gehen je Aufgabe, ohne den Baustein zu stören?
   – vom Baustein ausdrücklich erlaubte (def.teil: Feld → Werte; das Zeichnen liest sie je Aufgabe)
   – sonst nur solche, die beim Erzeugen in die einzelne Aufgabe eingehen: das Zeichnen hängt nicht davon ab
     (gleiches Bild bei gleichen Aufgaben), das Erzeugen legt keine weiteren Daten neben den Aufgaben ab und
     es erscheinen keine weiteren Einstellungen (z. B. „Selbst auswählen“). Wird je Baustein-Einstellung einmal geprüft. */
const teilCache = new Map();
function teilFelder(b) {
  const def = B[b.typ];
  if (!def?.gen || !Array.isArray(b.items) || b.items.length < 2 || b.eigen || b.eigenAn || b.buch || (b.aufbau && b.aufbau !== "zufall")) return [];
  const { items, tx, iv, id, ...rest } = b, key = b.typ + "|" + JSON.stringify(rest);
  if (teilCache.has(key)) return teilCache.get(key);
  let out = [];
  try {
    const st = L?.seiten.flatMap(p => p.stuecke).find(x => x.b.id === b.id), ctx = AB.ctxBaustein(AB.ctxBasis(doc), b, st?.w || 170);
    const basis = JSON.parse(JSON.stringify({ ...rest, items })), bild = d => AB.rendere({ ...d, id: "teilprobe" }, ctx, 1).svg, ref = bild(basis);
    const feldK = new Set((def.f || []).map(f => f.k).filter(Boolean)), frei = new Set(["items", "anw", "frage", "zugSig", "buch"]);
    const sichtbar = d => (def.f || []).filter(f => f.k && (!f.wenn || f.wenn(d))).map(f => f.k).join();
    const kand = (def.f || []).filter(f => f.k && (f.t === "wahl" || f.t === "katwahl") && (f.gen || def.teil?.[f.k]) && !["n", "anzahl", "aufbau", "stufen"].includes(f.k) && (!f.wenn || f.wenn(b)));
    for (const f of kand) {
      const roh = typeof f.o === "function" ? f.o(b) : f.o || [];
      const opts = f.t === "katwahl" ? roh.flatMap(g => g[1] || []) : roh;
      if (opts.length < 2 || opts.length > 12) continue;
      const erlaubt = def.teil?.[f.k];
      if (erlaubt) { if (!erlaubt.includes(b[f.k])) continue; const ok = opts.filter(([v]) => erlaubt.includes(v)); if (ok.length > 1) out.push({ f, o: ok }); continue; }
      // Zeichnen darf das Feld nicht lesen
      if (bild({ ...basis, [f.k]: opts.find(o => String(o[0]) !== String(b[f.k]))?.[0] }) !== ref) continue;
      const ok = opts.filter(([v]) => {
        if (String(v) === String(b[f.k])) return true;
        try {
          const c = JSON.parse(JSON.stringify(basis)); c[f.k] = v;
          if (sichtbar(c) !== sichtbar(basis)) return false;
          def.gen(c);
          if (!Array.isArray(c.items) || c.items.length !== items.length) return false;
          for (const k of new Set([...Object.keys(c), ...Object.keys(basis)])) if (!feldK.has(k) && !frei.has(k) && JSON.stringify(c[k]) !== JSON.stringify(basis[k])) return false;
          bild({ ...basis, items: [c.items[0], ...items.slice(1)] }); return true;
        } catch { return false; }
      });
      if (ok.length > 1) out.push({ f, o: ok });
    }
  } catch { out = []; }
  teilCache.set(key, out); if (teilCache.size > 200) teilCache.clear();
  return out;
}
/* Kopie eines Bausteins nur mit den gewählten Aufgaben (Strg+C/X) */
function nurAufgaben(b, behalten) { const k = JSON.parse(JSON.stringify(b)); aufgabenRaus(k, new Set(teilArr(b).map((_, i) => i).filter(i => !behalten.has(i))), b.id); return k; }
const mehrWas = () => !!(mehr && (mehr.bs.size || mehr.it?.size));
const mehrTeile = () => [...(mehr?.it || [])].filter(([id]) => !mehr.bs.has(id));
function mehrText() {
  const nb = mehr?.bs.size || 0, na = mehrTeile().reduce((n, [, s]) => n + s.size, 0);
  return [nb ? `${nb} ${nb === 1 ? "Baustein" : "Bausteine"}` : "", na ? `${na} ${na === 1 ? "Aufgabe" : "Aufgaben"}` : ""].filter(Boolean).join(" und ");
}

/* Auswahlrechteck wie in PowerPoint/Word: auf freier Fläche mit gedrückter linker Maustaste ziehen –
   jeder Baustein, den das Rechteck berührt, ist markiert; mit Umschalt/Strg kommt er zur bisherigen Auswahl dazu.
   Ohne Ziehen bleibt es ein normaler Klick (sonst). Touch bleibt Wischen/Scrollen. */
function rahmenZiehen(e, sonst) {
  if (e.button !== 0 || finger(e) || geteilt) { nachTipp(e, sonst); return; }
  const m = $("#abMitte"); if (!m) return;
  e.preventDefault();
  // preventDefault verhindert den Fokuswechsel – offene Felder (Seitenleiste, Text auf dem Blatt) daher selbst verlassen
  if (document.activeElement?.matches?.("input, textarea, select, [contenteditable], [contenteditable] *")) document.activeElement.blur();
  const dazu = e.shiftKey || e.ctrlKey || e.metaKey;
  const vorher = !dazu ? new Set() : mehr ? new Set(mehr.bs) : wahl && wahl !== "#kopf" && !wahlFrei ? new Set([wahl]) : new Set();
  const vorherIt = new Map(dazu && mehr?.it ? [...mehr.it].map(([id, s]) => [id, new Set(s)]) : []);
  const inhalt = (x, y) => { const mr = m.getBoundingClientRect(); return { x: x - mr.left + m.scrollLeft, y: y - mr.top + m.scrollTop }; };
  const start = inhalt(e.clientX, e.clientY), sx = e.clientX, sy = e.clientY;
  let box = null, cx = sx, cy = sy, rollen = 0, plan = 0, zuletzt = "";
  const aktualisieren = () => {
    plan = 0; if (!box) return;
    const p = inhalt(cx, cy), l = Math.min(start.x, p.x), t = Math.min(start.y, p.y), r = Math.max(start.x, p.x), u = Math.max(start.y, p.y);
    Object.assign(box.style, { left: l + "px", top: t + "px", width: r - l + "px", height: u - t + "px" });
    const ids = new Set(vorher), it = new Map([...vorherIt].map(([id, s]) => [id, new Set(s)])), beruehrt = new Set();
    const trifft = q => q.left <= r && q.right >= l && q.top <= u && q.bottom >= t;
    for (const el of $$("#abSeiten .ab-bs[data-id]")) {
      if (el.dataset.kopf || el.classList.contains("umbruch")) continue;
      const q = rechteckIn(el.getBoundingClientRect());
      if (trifft({ left: q.left, top: q.top, right: q.left + q.width, bottom: q.top + q.height })) beruehrt.add(el.dataset.id);
    }
    // Bausteine mit mehreren Aufgaben: nur die berührten Aufgaben – erst wenn alle berührt sind, zählt der ganze Baustein
    for (const id of beruehrt) {
      if (ids.has(id)) continue;
      const fl = aufgabenFlaechen(id), getroffen = fl ? [...fl].filter(([, ps]) => ps.some(q => trifft(rechteckIn2(q)))).map(([i]) => i) : [];
      if (!getroffen.length) { ids.add(id); continue; } // nur Aufgabenstellung o. Ä. berührt oder keine einzelnen Aufgaben
      const s0 = new Set([...(it.get(id) || []), ...getroffen]);
      if (s0.size >= fl.size) ids.add(id); else it.set(id, s0);
    }
    for (const id of ids) it.delete(id);
    const neu = doc.bs.filter(b => ids.has(b.id) && stueckVon(b.id)).map(b => b.id);
    const sig = neu.join("|") + "#" + [...it].map(([id, s0]) => id + ":" + [...s0].sort().join(",")).join("|");
    if (sig === zuletzt) return; zuletzt = sig;
    mehr = neu.length || it.size ? { bs: new Set(neu), tx: new Map(), it } : null; mehrMarken();
  };
  const vormerken = () => { if (!plan) plan = requestAnimationFrame(aktualisieren); };
  // am oberen/unteren Rand des Arbeitsbereichs weiterrollen, damit man über mehrere Seiten ziehen kann
  const rollSchritt = () => {
    rollen = 0; if (!box) return;
    const mr = m.getBoundingClientRect(), rand = 36;
    const d = cy < mr.top + rand ? -Math.min(24, (mr.top + rand - cy) / 2) : cy > mr.bottom - rand ? Math.min(24, (cy - mr.bottom + rand) / 2) : 0;
    if (!d) return; m.scrollTop += d; aktualisieren(); rollen = requestAnimationFrame(rollSchritt);
  };
  const mv = v => {
    cx = v.clientX; cy = v.clientY;
    if (!box) {
      if (Math.hypot(cx - sx, cy - sy) < 4 || zieh || document.body.classList.contains("ab-zieht")) return;
      inlineZu(); elementZu(true); textZiel = null;
      if (!dazu) mehr = null;
      if (wahl || wahlFrei) { wahl = null; wahlFrei = null; zeichne(); }
      box = document.createElement("div"); box.className = "ab-lasso"; m.appendChild(box);
      document.body.classList.add("ab-zieht-rahmen");
    }
    vormerken(); if (!rollen) rollen = requestAnimationFrame(rollSchritt);
  };
  const up = () => {
    document.removeEventListener("pointermove", mv, true); document.removeEventListener("pointerup", up, true); document.removeEventListener("pointercancel", up, true);
    m.removeEventListener("scroll", vormerken);
    cancelAnimationFrame(rollen); cancelAnimationFrame(plan); rollen = plan = 0;
    if (!box) { if (!dazu) sonst(); return; }
    aktualisieren(); box.remove(); box = null; document.body.classList.remove("ab-zieht-rahmen");
    const ids = mehr ? [...mehr.bs] : [];
    if (ids.length === 1 && !mehr.it?.size) { mehr = null; wahl = ids[0]; wahlFrei = null; zeichne(); zeigeEig(); return; }
    mehrMarken(); zeigeEig(); fmtZustand();
  };
  document.addEventListener("pointermove", mv, true); document.addEventListener("pointerup", up, true); document.addEventListener("pointercancel", up, true);
  m.addEventListener("scroll", vormerken, { passive: true });
}
function mehrMarken() {
  $$(".ab-mehr").forEach(x => x.remove());
  $$(".ab-bs.mit").forEach(x => x.classList.remove("mit"));
  if (!mehr) return;
  for (const id of mehr.bs) $$(`.ab-bs[data-id="${CSS.escape(id)}"]`).forEach(el => el.classList.add("mit"));
  const m = $("#abMitte");
  for (const [id, s] of mehrTeile()) {
    const fl = aufgabenFlaechen(id); if (!fl) { mehr.it.delete(id); continue; }
    for (const i of s) for (const q of fl.get(i) || []) {
      const p = rechteckIn2(q), d = document.createElement("div");
      d.className = "ab-mehr aufg"; Object.assign(d.style, { left: p.left - 2 + "px", top: p.top - 2 + "px", width: p.right - p.left + 4 + "px", height: p.bottom - p.top + 4 + "px" });
      m.appendChild(d);
    }
  }
  for (const [key, t] of mehr.tx) {
    const el = $(`#abSeiten text[data-b="${CSS.escape(t.id)}"][data-ti="${t.n}"]`);
    if (!el) { mehr.tx.delete(key); continue; }
    const p = rechteckIn(el.getBoundingClientRect()), d = document.createElement("div");
    d.className = "ab-mehr"; Object.assign(d.style, { left: p.left - 2 + "px", top: p.top - 1 + "px", width: p.width + 4 + "px", height: p.height + 2 + "px" });
    m.appendChild(d);
  }
}
function formatZiele() {
  if (mehr) {
    const gr = new Map();
    for (const id of mehr.bs) { const st = stueckVon(id), b = doc.bs.find(x => x.id === id); if (st && b) gr.set(id, { b, info: st.r.tx.info, ns: st.r.tx.info.map((x, n) => x ? n : -1).filter(n => n >= 0) }); }
    for (const [id, s] of mehrTeile()) {
      const st = stueckVon(id), b = doc.bs.find(x => x.id === id); if (!st || !b) continue;
      const ns = [...aufgabenTexte(id)].filter(([n, i]) => s.has(i) && st.r.tx.info[n]).map(([n]) => n);
      if (ns.length) { if (!gr.has(id)) gr.set(id, { b, info: st.r.tx.info, ns: [] }); gr.get(id).ns.push(...ns); }
    }
    for (const { id, n } of mehr.tx.values()) {
      if (mehr.bs.has(id)) continue;
      const st = stueckVon(id), b = doc.bs.find(x => x.id === id); if (!st || !b || !st.r.tx.info[n]) continue;
      if (!gr.has(id)) gr.set(id, { b, info: st.r.tx.info, ns: [] }); gr.get(id).ns.push(n);
    }
    const l = [...gr.values()].filter(g => g.ns.length); return l.length ? l : null;
  }
  const z = formatZiel1(); return z && z.ns.length ? [z] : null;
}
function formatZiel1() {
  const id = textZiel?.id || (wahl && wahl !== "#kopf" ? wahl : null); if (!id) return null;
  const b = doc.bs.find(x => x.id === id), st = stueckVon(id); if (!b || !st) return null;
  const info = st.r.tx.info; let ns;
  if (textZiel?.id === id && textZiel.n != null) ns = [textZiel.n];
  else if (textZiel?.id === id && textZiel.zone != null) {
    const zEl = $(`.ab-bs[data-id="${CSS.escape(id)}"] .ab-zone[data-zi="${textZiel.zone}"]`), zr = zEl?.getBoundingClientRect();
    ns = zr ? $$(`#abSeiten text[data-b="${CSS.escape(id)}"]`).filter(el => { const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; return cx >= zr.left && cx <= zr.right && cy >= zr.top && cy <= zr.bottom; }).map(el => +el.dataset.ti) : [];
  } else ns = info.map((x, n) => x ? n : -1).filter(n => n >= 0);
  return { b, info, ns: ns.filter(n => info[n]) };
}
const FARBEN = [["", "Automatisch", "#16202b"], ["#d22f27", "Rot", "#d22f27"], ["#2d6cdf", "Blau", "#2d6cdf"], ["#23935a", "Grün", "#23935a"], ["#e07b00", "Orange", "#e07b00"], ["#8a5cc7", "Lila", "#8a5cc7"], ["#8a939d", "Grau", "#8a939d"]];
function formatStatus() {
  const zs = formatZiele(); if (!zs) return null;
  const el = zs.flatMap(z => z.ns.map(n => z.info[n]));
  const alle = k => el.every(x => x[k]);
  const f = el.map(x => x.farbe); return { b: alle("b"), i: alle("i"), u: alle("u"), m: alle("m"), farbe: f.every(x => x === f[0]) ? f[0] : null };
}
function formatAnwenden(cmd, wert) {
  // in einem offenen Textfeld wirkt Fett/Kursiv/… auf die markierte Stelle
  const ce = document.activeElement?.closest?.(".ab-inline .ab-ce");
  if (ce && ["b", "i", "u", "m"].includes(cmd) && !getSelection().isCollapsed) { richBefehl(cmd); richZustand(); ce.dispatchEvent(new Event("input")); return; }
  elementZu(true);
  const zs = formatZiele(); if (!zs) return;
  merken();
  const st = formatStatus();
  for (const z of zs) {
    z.b.tx ||= {};
    for (const n of z.ns) {
      const orig = z.info[n].t, v = z.b.tx[n]?.o === orig ? { ...z.b.tx[n] } : { o: orig };
      if (cmd === "weg") { for (const k of ["b", "i", "u", "m", "farbe"]) delete v[k]; }
      else if (cmd === "farbe") { if (wert) v.farbe = wert; else delete v.farbe; }
      else v[cmd] = !st[cmd];
      z.b.tx[n] = v;
    }
    txAufraeumen(z.b);
  }
  geaendert(true);
}
/* Rechtsklick: Menü wie in Word */
let itemZiel = null;
function kontextMenue(ev) {
  const bsEl = ev.target.closest(".ab-bs[data-id]"), inl = ev.target.closest(".ab-inline");
  if (!bsEl && !inl) { const se = ev.target.closest(".ab-seite"); if (se && !geteilt && !ev.target.closest("button, .ab-frei")) einfuegeMenue(ev, se); return; }
  ev.preventDefault();
  if (bsEl) {
    const id = bsEl.dataset.id;
    const zEl = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.classList?.contains("ab-zone") && x.closest(".ab-bs")?.dataset.id === id);
    const z = zEl ? stueckMitZone(id, +zEl.dataset.zi)?.z : null;
    const tr = z?.t === "text" ? null : textBei(id, ev.clientX, ev.clientY);
    const ie = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.hasAttribute?.("data-item") && x.closest(".ab-seite")), bI = doc.bs.find(x => x.id === id);
    itemZiel = ie && Array.isArray(bI?.items) && bI.items.length > 1 ? { id, i: +ie.getAttribute("data-item") } : null;
    if (mehr && (mehr.bs.has(id) || (itemZiel && mehr.it?.get(id)?.has(itemZiel.i)) || (tr && mehr.tx.has(id + ":" + tr.n)))) { menueOeffnen(ev.clientX, ev.clientY, null, null, false, true); return; }
    mehrAus();
    if (wahl !== id) { wahl = id; wahlFrei = null; zeichne(); zeigeEig(); }
    textZiel = z?.t === "text" ? { id, zone: +zEl.dataset.zi } : tr ? { id, n: tr.n } : { id };
    menueOeffnen(ev.clientX, ev.clientY, tr, z?.t === "text" ? +zEl.dataset.zi : null);
  } else menueOeffnen(ev.clientX, ev.clientY, null, null, true);
}
/* Aufgabenformat im Menü: nur wenn ausschließlich einzelne Aufgaben gleicher Bausteinart markiert sind */
function teilAuswahl() {
  if (!mehr || mehr.bs.size || mehr.tx.size) return null;
  const teile = mehrTeile().map(([id, s]) => [doc.bs.find(x => x.id === id), s]).filter(([b]) => b && !b.fest);
  if (!teile.length || new Set(teile.map(([b]) => b.typ)).size > 1) return null;
  const felder = teilFelder(teile[0][0]).filter(({ f, o }) => teile.every(([b]) => teilFelder(b).some(x => x.f.k === f.k)));
  return felder.length ? { teile, felder } : null;
}
function teilFormatHtml() {
  const A = teilAuswahl(); if (!A) return "";
  const akt = k => { const w = new Set(A.teile.flatMap(([b, s]) => [...s].map(i => String(teilWert(b, i, k))))); return w.size === 1 ? [...w][0] : null; };
  return `<div class="ab-km-teil">${A.felder.map(({ f, o }) => { const a = akt(f.k); return `<div class="ab-km-tf"><span>${esc(f.l)}</span><div class="ab-km-seg">${o.map(([v, n]) => `<button data-teil-k="${esc(f.k)}" data-teil-v="${esc(String(v))}" class="${a === String(v) ? "an" : ""}">${esc(n)}</button>`).join("")}</div></div>`; }).join("")}</div>`;
}
function menueOeffnen(x, y, tr, zone, imText, mehrfach) {
  $(".ab-pop")?.remove(); bandPop?.zu();
  const nMehr = mehrfach ? (mehr.bs.size + mehrTeile().reduce((n, [, s]) => n + s.size, 0) + [...mehr.tx.values()].filter(t => !mehr.bs.has(t.id)).length) : 0;
  const b = doc.bs.find(z => z.id === (textZiel?.id || wahl)), st = formatStatus() || {};
  const pop = document.createElement("div"); pop.className = "ab-pop ab-kmenue";
  const fk = (c, l, ic) => `<button class="fk ${st[c] ? "an" : ""}" data-fmt="${c}" data-tip="${l}">${ic}</button>`;
  pop.innerHTML = `<div class="ab-km-leiste">${fk("b", "Fett (Strg+B)", "<b>F</b>")}${fk("i", "Kursiv (Strg+I)", "<i>K</i>")}${fk("u", "Unterstrichen (Strg+U)", "<u>U</u>")}${fk("m", "Markieren", '<span class="mk">M</span>')}<span class="ab-km-trenn"></span>
      ${FARBEN.map(([v, n, c]) => `<button class="ab-km-farbe ${(st.farbe || "#16202b") === (v || "#16202b") ? "an" : ""}" data-farbe="${v}" data-tip="${n}" style="--f:${c}"></button>`).join("")}<button class="ab-km-farbe-mehr" data-farbe-mehr data-tip="Weitere Farben …"></button></div>
    ${imText ? "" : mehrfach ? `<div class="ab-km-liste"><div class="ab-km-titel">${mehrWas() && !mehr.tx.size ? mehrText() : nMehr + " markiert"}</div>
      <button data-km="weg">${IC.leeren}<span>Formatierung zurücksetzen</span></button><button data-km="alles">${IC.alle}<span>Alles markieren</span><kbd>Strg+A</kbd></button>
      ${mehrWas() && [...doc.bs.filter(x => mehr.bs.has(x.id)), ...mehrTeile().map(([id]) => doc.bs.find(x => x.id === id))].some(x => x && kannWuerfeln(x)) ? `<button data-km="mwuerfel">${IC.wuerfel}<span>Neu würfeln</span><kbd>R</kbd></button>` : ""}
      ${mehrfach ? teilFormatHtml() : ""}
      ${mehrWas() ? `<hr><button data-km="mloeschen" class="gefahr">${IC.muell}<span>${mehrText().replace(/^1 Baustein$/, "Baustein").replace(/^1 Aufgabe$/, "Aufgabe")} löschen</span><kbd>Entf</kbd></button>` : ""}</div>` : `<div class="ab-km-liste">
      ${tr ? (tr.info.sperre ? `<button disabled>${IC.text}<span>Text bearbeiten<small>${esc(tr.info.sperre)}</small></span></button>` : `<button data-km="bearbeiten">${IC.text}<span>Text bearbeiten</span></button>`) : zone != null ? `<button data-km="zone">${IC.text}<span>Text bearbeiten</span></button>` : ""}
      <button data-km="weg">${IC.leeren}<span>Formatierung zurücksetzen</span></button>
      ${tr || zone != null ? `<button data-km="ganz">${IC.kategorie}<span>Ganzen Baustein markieren</span></button>` : ""}<button data-km="alles">${IC.alle}<span>Alles markieren</span><kbd>Strg+A</kbd></button>
      ${itemZiel ? `<button data-km="item" class="gefahr">${IC.muell}<span>Dieses Element entfernen</span></button><hr>` : ""}
      ${b?.tx && Object.values(b.tx).some(v => v.t != null) ? `<button data-km="texte">${IC.rueck}<span>Geänderte Texte zurücksetzen</span></button>` : ""}
      ${b?.typ === "bild" && b.frei ? `<hr><div class="ab-km-titel">Bild und Text</div>${[["oben", "Text weicht aus", '<path d="M4 4h16M4 7.5h16M4 20h16"/><rect x="7" y="10.5" width="10" height="6.5" rx="1" fill="currentColor" fill-opacity=".25"/>'], ["vor", "Vor dem Text", '<path d="M4 5h16M4 9h16M4 13h16M4 17h16M4 21h16"/><rect x="7" y="8" width="10" height="8" rx="1" fill="currentColor"/>'], ["hinter", "Hinter dem Text", '<rect x="7" y="8" width="10" height="8" rx="1" fill="currentColor" fill-opacity=".22" stroke="none"/><path d="M4 5h16M4 9h16M4 13h16M4 17h16M4 21h16"/>']].map(([v, n, d]) => `<button data-km-uf="${v}" class="${(b.umfluss || "oben") === v ? "an" : ""}"><svg viewBox="0 0 24 24">${d}</svg><span>${n}</span></button>`).join("")}` : ""}
      <hr><div class="ab-km-ablage">${ablageMenueHtml(null).replace(/data-ab=/g, "data-km-ab=")}</div>
      ${planerZiel(b)?.[0] ? `<hr><button data-km="planer">${IC.kategorie}<span>Im Planer bearbeiten</span><kbd>Doppelklick</kbd></button>` : ""}
      <hr>${document.body.classList.contains("nur-ab") || geteilt ? "" : `<button data-km="tafel">${svgP("M3 4h18v12H3zM8 20l4-4 4 4")}<span>An die Tafel</span></button>`}<button data-km="merken">${IC.sichern}<span>Als eigenen Baustein speichern</span></button><button data-km="kopie">${IC.kopie}<span>Duplizieren</span><kbd>Strg+D</kbd></button><button data-km="hoch">${IC.hoch}<span>Nach oben</span><kbd>Alt+↑</kbd></button><button data-km="runter">${IC.runter}<span>Nach unten</span><kbd>Alt+↓</kbd></button><button data-km="loeschen" class="gefahr">${IC.muell}<span>Löschen</span><kbd>Entf</kbd></button></div>`}`;
  document.body.appendChild(pop);
  ablageVorab().then(ab => { const el = pop.querySelector(".ab-km-ablage"); if (ab && el && pop.isConnected) { el.innerHTML = ablageMenueHtml(ab).replace(/data-ab=/g, "data-km-ab="); pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, y)) + "px"; } });
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, x)) + "px";
  pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, y)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onmousedown = e => { if (e.target.closest("[data-fmt], [data-farbe], [data-farbe-mehr]")) e.preventDefault(); };
  pop.onclick = e => {
    const f = e.target.closest("[data-fmt]"), fa = e.target.closest("[data-farbe]"), fm = e.target.closest("[data-farbe-mehr]"), km = e.target.closest("[data-km]")?.dataset.km;
    if (f) { formatAnwenden(f.dataset.fmt); zu(); return; }
    if (fa) { formatAnwenden("farbe", fa.dataset.farbe); zu(); return; }
    if (fm) { const r = pop.getBoundingClientRect(); zu(); const kn = $('#abBand [data-band="farbe"]'); if (kn) bandAktion("farbe", kn); else bandAktion("farbe", { getBoundingClientRect: () => r, classList: { add() {}, remove() {} } }); return; }
    // Aufgabenformat: Menü bleibt offen, damit man vergleichen kann
    const tf = e.target.closest("[data-teil-k]");
    if (tf) { const A = teilAuswahl(); if (!A) return; const k = tf.dataset.teilK, f = A.felder.find(x => x.f.k === k), o = f?.o.find(([v]) => String(v) === tf.dataset.teilV); if (!o) return; teileFormat(A.teile, k, o[0]); tf.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("an", x === tf)); return; }
    const uf = e.target.closest("[data-km-uf]")?.dataset.kmUf;
    if (uf && b) { zu(); merken(); if (uf === "oben") delete b.umfluss; else b.umfluss = uf; geaendert(true); return; }
    const kab = e.target.closest("[data-km-ab]")?.dataset.kmAb;
    if (kab) { zu(); const i = b ? idx(b.id) + 1 : null; ablageAusMenue(kab, i < 1 ? null : i); return; }
    if (!km) return; zu();
    const id = b?.id;
    if (km === "bearbeiten" && tr) { const neu = textBei(id, tr.rect.left + tr.rect.width / 2, tr.rect.top + tr.rect.height / 2) || tr; elementDirekt(id, neu); }
    else if (km === "zone") zoneOeffnen(id, zone, { x, y });
    else if (km === "weg") formatAnwenden("weg");
    else if (km === "ganz") { textZiel = null; mehr = { bs: new Set([id]), tx: new Map() }; mehrMarken(); fmtZustand(); }
    else if (km === "alles") allesMarkieren();
    else if (km === "tafel") zurTafel(id);
    else if (km === "merken") bausteinMerken(id);
    else if (km === "planer") planerFuer(doc.bs.find(x => x.id === id));
    else if (km === "mloeschen") entferneMehr();
    else if (km === "mwuerfel") alleWuerfeln(new Set(mehr?.bs || []), new Map(mehrTeile()));
    else if (km === "item" && itemZiel) {
      const bb = doc.bs.find(x => x.id === itemZiel.id); if (bb?.items?.length > 1) {
        merken(); aufgabenRaus(bb, new Set([itemZiel.i]));
        geaendert(true); zeigeEig();
      }
    }
    else if (km === "texte") { merken(); for (const v of Object.values(b.tx)) delete v.t; txAufraeumen(b); geaendert(true); }
    else if (km === "kopie") dupliziere(id); else if (km === "hoch") verschiebe(id, -1); else if (km === "runter") verschiebe(id, 1); else if (km === "loeschen") entferne(id);
  };
}
/* Mauszeiger zeigt, was sich bearbeiten lässt */
let zeigerPlan = false;
function zeigerPruefen(ev) {
  if (zeigerPlan || geteilt) return; zeigerPlan = true;
  requestAnimationFrame(() => {
    zeigerPlan = false;
    const bs = ev.target.closest?.(".ab-bs[data-id]");
    $$(".ab-bs.tx-text, .ab-bs.tx-sperre").forEach(x => { if (x !== bs) x.classList.remove("tx-text", "tx-sperre"); });
    if (!bs || ev.target.closest(".ab-zone.text, .ab-bs-wz, .ab-rand, .ab-unten, .ab-oben")) { bs?.classList.remove("tx-text", "tx-sperre"); return; }
    const tr = textBei(bs.dataset.id, ev.clientX, ev.clientY);
    bs.classList.toggle("tx-text", !!tr && !tr.info.sperre); bs.classList.toggle("tx-sperre", !!tr?.info.sperre);
  });
}

/* liegt unter dem Zeiger eine Lineatur dieses Bausteins? (jede mit lineatur() gezeichnete Fläche trägt data-lin) */
function linTreffer(id, cx, cy) {
  return document.elementsFromPoint(cx, cy).some(el => el.getAttribute?.("data-lin") === id);
}
function linPop(b, key, pt) {
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-linpop";
  const wert = b[key] || "";
  const reihe = ["1", "2", "3", "4", "5", "k7", "k5", "0"].filter(v => LINEATUR[v]);
  const kachel = (v, name, tip, blatt) => `<button data-v="${v}" class="${(wert || "") === v ? "an" : ""}${blatt ? " blatt" : ""}" data-tip="${esc(tip)}">${linBild(blatt ? (doc.s.lin || "2") : v)}<span>${esc(name)}</span></button>`;
  pop.innerHTML = `<div class="ab-lin" style="--sp:5">${kachel("", "Blatt", "wie das Blatt", true)}${reihe.map(v => kachel(v, LIN_KURZ[v], LINEATUR[v].name)).join("")}</div><div class="ab-haus-reihe"><span>Haus</span>${[["", "Standard"], ["an", "An"], ["aus", "Aus"]].map(([v, n]) => `<button data-h="${v}" class="${(b.haus || "") === v ? "an" : ""}">${n}</button>`).join("")}</div><div class="ab-haus-reihe"><span>Band</span>${[["", "Standard"], ["an", "Farbig"], ["aus", "Ohne"]].map(([v, n]) => `<button data-bd="${v}" class="${(b.band || "") === v ? "an" : ""}">${n}</button>`).join("")}</div>`;
  // Abstände der gewählten Lineatur (wie unter Start → Lineatur; gelten für diese Lineatur auf dem ganzen Blatt)
  const art = wert || doc.s.lin || "2", massF = linMassFelder({ ...doc.s, lin: art });
  if (massF.length) { pop.insertAdjacentHTML("beforeend", `<div class="ab-felder ab-linmass">${felder(massF, doc.s, "s", "lpb")}</div>`); bindeFelder(pop.querySelector(".ab-linmass"), doc.s, false); }
  document.body.appendChild(pop);
  const w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, pt.x - w / 2)) + "px";
  pop.style.top = (pt.y + 14 + h < innerHeight - 8 ? pt.y + 14 : Math.max(8, pt.y - h - 14)) + "px";
  if (beruehrung()) { pop.style.left = "8px"; pop.style.right = "8px"; pop.style.top = "auto"; pop.style.bottom = "8px"; }
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  pop.onclick = e => { const ls = e.target.closest('[data-a="linStandard"]'); if (ls) { merken(); for (const x of ["ob", "mi", "un", "ab"]) delete doc.s["lm" + art + x]; AB.setzeLinEigen(doc.s); geaendert(true); zu(); return; }
    if (e.target.closest(".ab-linmass")) return;
    const bd = e.target.closest("button[data-bd]"); if (bd) { merken(); if (bd.dataset.bd) b.band = bd.dataset.bd; else delete b.band; geaendert(true); zu(); return; }
    const hb = e.target.closest("button[data-h]"); if (hb) { merken(); if (hb.dataset.h) b.haus = hb.dataset.h; else delete b.haus; geaendert(true); zu(); return; } const bt = e.target.closest("button[data-v]"); if (!bt) return; merken(); b[key] = bt.dataset.v; geaendert(true); zu(); };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
}
/* Tabelle: Griffe auf den Spaltenlinien, Ziehen verschiebt die Grenze zwischen zwei Spalten (d.breiten = "eigen", d.spB in mm) */
function spaltenGriffe() {
  $$(".ab-sgriff").forEach(e => e.remove());
  if (!wahl || geteilt || mehrModus) return;
  const b = doc.bs.find(x => x.id === wahl); if (b?.typ !== "tabelle" || b.fest) return;
  const ban = $(`#abSeiten .ab-bs[data-id="${CSS.escape(wahl)}"]`);
  const mass = [...(ban?.closest(".ab-seite")?.querySelectorAll("[data-tabsp]") || [])].find(e => { const q = e.getBoundingClientRect(), a = ban.getBoundingClientRect(); return q.left >= a.left - 3 && q.right <= a.right + 3 && q.top >= a.top - 3 && q.top < a.bottom; });
  if (!mass) return;
  const br = ban.getBoundingClientRect(), q = mass.getBoundingClientRect(), bw = mass.dataset.tabsp.split(",").map(Number), ges = bw.reduce((a, c) => a + c, 0), f = q.width / ges, unten = Math.min(q.bottom, br.bottom);
  let x = 0;
  bw.slice(0, -1).forEach((w, i) => {
    x += w; const g = document.createElement("span"); g.className = "ab-sgriff"; g.dataset.i = i; g.dataset.bw = mass.dataset.tabsp; g.dataset.f = f;
    Object.assign(g.style, { left: q.left - br.left + x * f + "px", top: q.top - br.top + "px", height: unten - q.top + "px" }); ban.appendChild(g);
  });
}
function spaltenZiehen(ev, g) {
  ev.preventDefault(); ev.stopPropagation(); inlineZu();
  const b = doc.bs.find(x => x.id === wahl); if (!b) return;
  const i = +g.dataset.i, bw = g.dataset.bw.split(",").map(Number), f = +g.dataset.f, sx = ev.clientX, zwei = bw[i] + bw[i + 1];
  let bewegt = false;
  const label = document.createElement("div"); label.className = "ab-geist"; document.body.appendChild(label); document.body.classList.add("ab-zieht-breite");
  const mv = m => {
    const neu = Math.max(6, Math.min(zwei - 6, Math.round(bw[i] + (m.clientX - sx) / f)));
    if (!bewegt) { if (Math.abs(m.clientX - sx) < 3) return; bewegt = true; merken(); }
    const v = [...bw]; v[i] = neu; v[i + 1] = zwei - neu; b.breiten = "eigen"; b.spB = v.map(x => String(Math.round(x * 10) / 10)).join(", "); planeRender();
    label.textContent = `${Math.round(v[i])} mm | ${Math.round(v[i + 1])} mm`; label.style.left = m.clientX + 14 + "px"; label.style.top = m.clientY + 12 + "px";
  };
  const up = () => { for (const [e, h] of [["pointermove", mv], ["pointerup", up], ["pointercancel", up]]) document.removeEventListener(e, h); label.remove(); document.body.classList.remove("ab-zieht-breite"); if (bewegt) { geaendert(true); zeigeEig(); } };
  for (const [e, h] of [["pointermove", mv], ["pointerup", up], ["pointercancel", up]]) document.addEventListener(e, h);
}
/* Kleine Ziehgriffe unter jeder Lineatur-/Karo-Fläche des gewählten Bausteins: einzeln verlängern */
function linGriffe() {
  spaltenGriffe();
  $$(".ab-lgriff, .ab-lfl").forEach(e => e.remove());
  if (!wahl || geteilt) return;
  const st = stueckVon(wahl); if (!st || st.r.zieh) return;
  const id = CSS.escape(wahl);
  $$(`#abSeiten rect[data-lin="${id}"][data-lk]`).forEach(r => {
    const q = r.getBoundingClientRect(); if (q.width < 4) return;
    /* geht der Baustein über mehrere Seiten, steckt jede Fläche in jedem Seitenstück (abgeschnitten):
       Griff nur dort, wo das Ende der Fläche wirklich zu sehen ist */
    const ban = [...(r.closest(".ab-seite")?.querySelectorAll(`.ab-bs[data-id="${id}"]`) || [])]
      .find(e => { const a = e.getBoundingClientRect(); return q.bottom >= a.top + 2 && q.bottom <= a.bottom + 1; });
    if (!ban) return;
    const br = ban.getBoundingClientRect();
    /* endet die Fläche am unteren Rand des Bausteins, lag der Rand-Griff (Anzahl) genau darunter –
       zwei Griffe übereinander mit verschiedener Wirkung: unten gilt dann nur der Linien-Griff (Anzahl bleibt oben ziehbar) */
    const u = ban.querySelector(".ab-unten");
    let fest = false;
    if (u) { const a = u.getBoundingClientRect(); if (Math.abs(a.top - q.bottom) < 16 && a.left < q.right && a.right > q.left) { u.remove(); fest = true; } }
    const g = document.createElement("span"); g.className = "ab-lgriff" + (linAktiv === r.dataset.lk ? " aktiv" : "") + (fest ? " fest" : ""); g.dataset.lk = r.dataset.lk; g.dataset.lr = r.dataset.lr;
    g.dataset.zl = (doc.bs.find(x => x.id === wahl)?.zlm?.[r.dataset.lk]) || 0;
    Object.assign(g.style, { left: q.left - br.left + q.width / 2 - 20 + "px", top: q.bottom - br.top - 4 + "px" });
    const fl = document.createElement("span"); fl.className = "ab-lfl";
    Object.assign(fl.style, { left: q.left - br.left + "px", top: q.top - br.top + "px", width: q.width + "px", height: q.height + "px" });
    ban.appendChild(g); ban.appendChild(fl);
  });
}
/* nur der Griff der Fläche unter dem Zeiger (bzw. zuletzt angetippten) ist sichtbar */
let linAktiv = null, linPlan = false;
function linAktivSetzen(ev) {
  if (linPlan || !wahl || geteilt) return; linPlan = true;
  requestAnimationFrame(() => {
    linPlan = false;
    if (ev.target.closest?.(".ab-lgriff")) return;
    const hit = document.elementsFromPoint(ev.clientX, ev.clientY).find(el => el.getAttribute?.("data-lin") === wahl && el.hasAttribute("data-lk"));
    const lk = hit ? hit.getAttribute("data-lk") : null;
    if (lk === null && finger(ev)) return;
    if (lk === linAktiv) return;
    linAktiv = lk; $$(".ab-lgriff").forEach(g => g.classList.toggle("aktiv", g.dataset.lk === lk));
  });
}
function linGriffZiehen(ev, g) {
  ev.preventDefault(); ev.stopPropagation();
  const b = doc.bs.find(x => x.id === wahl); if (!b) return;
  const lk = +g.dataset.lk, raster = +g.dataset.lr || 8, sy = ev.clientY, start = +b.zlm?.[lk] || 0;
  merken(); document.body.classList.add("ab-zieht-hoehe"); linAktiv = String(lk);
  const label = document.createElement("div"); label.className = "ab-geist"; document.body.appendChild(label);
  const mv = m => {
    const n = Math.max(0, Math.min(40, start + Math.round((m.clientY - sy) / k / raster)));
    if (n !== (+b.zlm?.[lk] || 0)) { b.zlm = { ...(b.zlm || {}), [lk]: n }; if (!n) delete b.zlm[lk]; planeRender(); }
    label.textContent = `Zusätzliche Zeilen: ${n}`; label.style.left = m.clientX + 14 + "px"; label.style.top = m.clientY + 12 + "px";
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); label.remove(); document.body.classList.remove("ab-zieht-hoehe"); if (b.zlm && !Object.keys(b.zlm).length) delete b.zlm; geaendert(true); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}
/* Ziehen am oberen oder unteren Rand: Bausteine mit einer Anzahl (Aufgaben, Pyramiden, Figuren …) bekommen mehr oder weniger davon */
const ANZAHL_K = ["n", "pk", "reihen", "zeilen", "z", "stockwerke"];
function anzahlFeld(b) {
  const def = B[b.typ]; if (!def?.f) return null;
  for (const k of ANZAHL_K) { const f = def.f.find(x => x.t === "zahl" && x.k === k && (!x.wenn || x.wenn(b))); if (f) return f; }
  return null;
}
function hoeheTipp(st) { const f = st.r.zieh ? null : anzahlFeld(st.b); return `Ziehen: ${(st.r.zieh?.name || f?.l || "Anzahl")} mehr oder weniger`; }
function anzahlZiehen(ev, b, f, richtung) {
  const def = B[b.typ], b0 = JSON.parse(JSON.stringify(b)), n0 = +b0[f.k] || f.std || f.min || 1;
  const min = f.min ?? 1, max = f.max ?? 99, schritt = f.step || 1;
  // vorhandene Aufgaben behalten, nur neue dazu bzw. hinten weg
  const fassung = n => {
    if (n === n0) return b0;
    const c = JSON.parse(JSON.stringify(b0)); c[f.k] = n; delete c.zugSig; delete c.buch; def.gen?.(c);
    for (const key of Object.keys(c)) { const a = c[key], alt = b0[key]; if (!Array.isArray(a) || !Array.isArray(alt) || alt.length !== n0 || a.length !== n) continue; c[key] = n > n0 ? [...alt.map(x => JSON.parse(JSON.stringify(x))), ...a.slice(n0)] : alt.slice(0, n); }
    return c;
  };
  const cache = new Map(), hoehe = n => {
    if (!cache.has(n)) { const c = fassung(n); let h = 0; try { const Lx = layout({ ...doc, bs: [{ ...c, id: "zz" }] }, { loes: false }); h = Math.max(0, ...Lx.seiten.flatMap(p => p.stuecke).filter(x => x.b.id === "zz").map(x => x.ganz || 0)); } catch (e) {} cache.set(n, { c, h }); }
    return cache.get(n);
  };
  const h0 = hoehe(n0).h, sy = ev.clientY;
  merken();
  const label = document.createElement("div"); label.className = "ab-geist"; document.body.appendChild(label);
  document.body.classList.add("ab-zieht-hoehe");
  let n = n0;
  const setze = m => { const c = hoehe(m).c; for (const key of Object.keys(b)) if (key !== "id") delete b[key]; Object.assign(b, JSON.parse(JSON.stringify(c)), { id: b.id }); planeRender(); };
  const mv = m => {
    const ziel = h0 + (m.clientY - sy) * richtung / k;
    let neu = n;
    while (neu + schritt <= max && hoehe(neu + schritt).h <= ziel + 2 && hoehe(neu + schritt).c[f.k] === neu + schritt) neu += schritt;
    while (neu - schritt >= min && hoehe(neu).h > ziel + 2) neu -= schritt;
    if (neu !== n) { n = neu; setze(n); }
    label.textContent = `${f.l}: ${n}`; label.style.left = m.clientX + 14 + "px"; label.style.top = m.clientY + 12 + "px";
  };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); label.remove(); document.body.classList.remove("ab-zieht-hoehe"); geaendert(true); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
}
function untenZiehen(ev, id, richtung = 1) {
  ev.preventDefault(); ev.stopPropagation();
  const b = doc.bs.find(x => x.id === id); if (!b) return;
  const st = L.seiten.flatMap(p => p.stuecke).find(s => s.b.id === id); const zz = st?.r.zieh;
  if (!zz) { const f = anzahlFeld(b); if (f) anzahlZiehen(ev, b, f, richtung); return; }
  const lies = () => zz.wert ? zz.wert(b) : +b[zz.k] || 0, schreib = n => zz.setze ? zz.setze(b, n) : (b[zz.k] = n);
  const sy = ev.clientY, start = lies(), stufe = zz.stufe || 1;
  merken();
  const label = document.createElement("div"); label.className = "ab-geist"; document.body.appendChild(label);
  document.body.classList.add("ab-zieht-hoehe");
  const mv = m => {
    const n = Math.max(zz.min, Math.min(zz.max, start + Math.round((m.clientY - sy) * richtung / k / zz.schritt) * stufe));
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

/* Vollbild-Planer für Wochenplan und Laufzettel (js/blatt/plan-vollbild.js, plan/WOCHENPLAN_VOLLBILD_PLAN.md) */
const planerZiel = b => !b ? null : b.typ === "wochenplan" || b.typ === "laufzettel" ? [b.id] : b.typ === "stationskarte" && b.quelle === "laufzettel" ? [(doc.bs.find(x => x.typ === "laufzettel" && x.id === b.lz) || doc.bs.find(x => x.typ === "laufzettel"))?.id, "karten"] : null;
function planerFuer(b) { const z = planerZiel(b); if (z?.[0]) planerOeffnen(z[0], z[1]); }
function planerOeffnen(id, ansicht) {
  if (!AB.planVollbild) return;
  AB.planVollbild(id, {
    doc: () => doc, merken, geaendert, rueck, vor, meldung, drucken, exportieren,
    /* Kopie des ganzen Blatts für eine andere Gruppe (Klasse, differenziert, ein Kind) – öffnet sie gleich im Planer */
    async kopieFuer(bid, g, mitAufgaben) {
      const n = JSON.parse(JSON.stringify(doc)), alt = AB.planGruppeDoc(doc)?.text;
      ["fuerKl", "fuerArt", "fuerZus"].forEach(k => { if (g[k]) n.s[k] = g[k]; else delete n.s[k]; });
      for (const x of n.bs.filter(y => y.typ === "wochenplan")) {
        if (!mitAufgaben) {
          const nur = z => AB.pipeText(AB.pipeZeilen(z, 6).filter(t => String(t[0] || "").trim()).map(t => [t[0], "", "", "P"]));
          x.zeilen = nur(x.zeilen); for (const p of Object.values(x.plaene || {})) p.zeilen = nur(p.zeilen);
        }
        x.zeilen = AB.pipeText(AB.pipeZeilen(x.zeilen, 6).map(t => { if (t.length > AB.PLAN_ID) t[AB.PLAN_ID] = ""; return t; }));
      }
      const gt = AB.planGruppe(g).text, basis = String(doc.name || "Wochenplan").replace(alt ? new RegExp("\\s*[–-]\\s*" + alt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$") : /$^/, "");
      n.name = gt ? `${basis} – ${gt}` : basis + " (Kopie)"; if (n.s?.titel === doc.s?.titel) n.s.titel = doc.s.titel;
      const neu = await ABSpeicher.neu(n);
      planerNach = { doc: neu.id, typ: "wochenplan" };
      location.hash = "#/arbeitsblatt/" + neu.id;
      meldung(`Kopie für ${gt || "andere Gruppe"} angelegt`);
    },
    stationenDazu(lzId) { const sk = { id: uid(), typ: "stationskarte", br: "1", ...B.stationskarte.neu(), quelle: "laufzettel", lz: lzId }; einfuegen(sk, idx(lzId) + 1); return sk; },
    zu() { zeichne(); zeigeEig(); },
  }, ansicht);
}
function bindeFelder(box, d, istBaustein) {
  const def = istBaustein && !wahlFrei ? B[d.typ] : null;
  const ziel = el => el.dataset.ziel === "doc" ? doc : d;
  const nachGen = (el) => { if (def?.gen && (el?.hasAttribute?.("data-gen") || el?.closest?.("[data-gen]"))) { delete d.buch; def.gen(d); if (def.blattFolgt) { kopfFuerBogen(d); setTimeout(() => zeigeEig()); } } };
  /* Aufgabentyp & Co. umgeschaltet: Aufgabenstellung und Forscherfrage passen sich an (AB.anwAbgleich); Texte und Zahlen tippen gehört nicht dazu */
  const mitAbgleich = (el, k) => istBaustein && def?.gen && ziel(el) === d && !["anw", "frageText"].includes(k) && !el.matches?.("input[type=text], input[type=number], textarea, .ab-ce, [data-sl]");
  const setze = (el, k, v, zusammen, panelNeu) => { merken(zusammen);
    if (k === "klasseWahl" && !istBaustein) { klasseSetzen(v); geaendert(true); return; }
    if (k === "hjWahl" && !istBaustein) { if (v) doc.s.hj = +v; else delete doc.s.hj; geaendert(true); return; }
    const vorher = mitAbgleich(el, k) ? JSON.parse(JSON.stringify(d)) : null;
    if (istBaustein && ziel(el) === d) AB.anwEigenMerken(d, k, v);
    if (k === "teileWahl") { const z = ziel(el); z.teile = v !== "aus"; if (v !== "aus") z.teileArt = v; } else ziel(el)[k] = v;
    if (k === "klasse" && !istBaustein && AB.KLASSE_BLATT?.[v]) { Object.assign(doc.s, AB.KLASSE_BLATT[v]); AB.setzeLinEigen(doc.s); }
    if (/^lm/.test(k)) { AB.setzeLinEigen(doc.s); $$(".ab-lin button", box).forEach(bt => { const sv = bt.querySelector("svg"); if (sv) sv.outerHTML = linBild(bt.dataset.v || doc.s.lin || "2"); }); } if (k === "name" && el.dataset.ziel === "doc") { const n = $("#abName"); if (n) n.value = v; } if (k === "titel" && !istBaustein && !doc.name) doc.name = v; nachGen(el); if (vorher && AB.anwAbgleich(d, vorher)) panelNeu = true; geaendert(!!panelNeu); if (!panelNeu) { liveNeu(box, d); if (def?.stufen) stufeAnzeigen(box, d); } };
  $$("input[type=text][data-k], textarea[data-k]", box).forEach(el => el.oninput = () => setze(el, el.dataset.k, el.value, true, false));
  const grenze = (el, v) => Math.max(el.min === "" ? -1e9 : +el.min, Math.min(el.max === "" ? 1e9 : +el.max, v));
  const zahlZeigen = el => { const z = el.closest(".am-zahl"); if (!z) return; const v = parseFloat(el.value); $$("[data-schritt]", z).forEach(b => b.disabled = b.dataset.schritt < 0 ? el.min !== "" && v <= +el.min : el.max !== "" && v >= +el.max); };
  $$("input[type=number][data-k]", box).forEach(el => {
    el.oninput = () => { const v = parseFloat(el.value); if (isNaN(v)) return; setze(el, el.dataset.k, grenze(el, v), true, false); zahlZeigen(el); };
    // fertig getippt: das Feld zeigt immer, was wirklich gilt (200 bei höchstens 40 wird zu 40, leer wird zum alten Wert)
    el.onchange = () => { const v = parseFloat(el.value), alt = ziel(el)[el.dataset.k]; el.value = isNaN(v) ? alt ?? el.min : grenze(el, v); if (!isNaN(v) && +alt !== +el.value) setze(el, el.dataset.k, +el.value, true, false); el.dispatchEvent(new CustomEvent("abzahl")); zahlZeigen(el); sichtNeu(); };
  });
  /* hängen andere Felder von der Zahl ab, erscheinen oder verschwinden sie sofort */
  const sichtNeu = () => { if (box.id !== "abEig" || !def || !box.dataset.sig) return; const A = auswahlFelder(); if (A?.d === d && menueSig(A, d, def) !== box.dataset.sig) panelZeigen(); };
  $$("input[data-sl]", box).forEach(sl => {
    const num = sl.parentElement.querySelector("input[type=number]");
    const fuell = () => sl.style.setProperty("--p", ((+sl.value - +sl.min) / (+sl.max - +sl.min) * 100) + "%"), stops = sl.dataset.stops ? sl.dataset.stops.split(",").map(Number) : null;
    sl.oninput = () => { num.value = stops ? stops[+sl.value] : sl.value; fuell(); num.oninput(); };
    for (const art of ["input", "abzahl"]) num.addEventListener(art, () => { const x = +num.value; sl.value = stops ? stops.reduce((b, s0, i) => Math.abs(s0 - x) < Math.abs(stops[b] - x) ? i : b, 0) : num.value; fuell(); });
    /* Klick neben den Griff (auch Rechtsklick): nur ein kleiner Schritt in diese Richtung statt Sprung zur Klickstelle */
    const schritt = e => {
      const r = sl.getBoundingClientRect(), anteil = (+sl.value - +sl.min) / (+sl.max - +sl.min), gx = r.left + 9 + (r.width - 18) * anteil;
      if (Math.abs(e.clientX - gx) <= 14) return false;
      e.preventDefault();
      const st = +sl.step || 1; sl.value = Math.max(+sl.min, Math.min(+sl.max, +sl.value + (e.clientX > gx ? st : -st)));
      sl.oninput(); return true;
    };
    sl.addEventListener("pointerdown", e => { if (e.button === 0 && schritt(e)) e.stopPropagation(); });
    sl.addEventListener("contextmenu", e => { if (!schritt(e)) e.preventDefault(); });
  });
  $$("[data-schritt]", box).forEach(bt => {
    const inp = bt.parentElement.querySelector("input"), ri = +bt.dataset.schritt, stops = inp.dataset.stops?.split(",").map(Number);
    const weiter = () => {
      const v = parseFloat(inp.value) || 0, st = +inp.step || 1;
      const n = stops ? (ri > 0 ? stops.find(x => x > v) : stops.findLast(x => x < v)) ?? v : Math.round((v + st * ri) * 1000) / 1000;
      if (grenze(inp, n) === v) return false; inp.value = grenze(inp, n); inp.oninput(); return true;
    };
    // gedrückt halten zählt weiter
    let warte = 0, lauf = 0, gehalten = false;
    const halt = () => { clearTimeout(warte); clearInterval(lauf); warte = lauf = 0; };
    bt.onpointerdown = e => { if (e.button) return; gehalten = false; halt(); warte = setTimeout(() => { gehalten = true; lauf = setInterval(() => { if (!bt.isConnected || !weiter()) halt(); }, 90); }, 450); };
    bt.onpointerup = bt.onpointerleave = bt.onpointercancel = () => { halt(); if (gehalten) sichtNeu(); };
    bt.oncontextmenu = e => e.preventDefault();
    bt.onclick = () => { if (gehalten) { gehalten = false; return; } weiter(); sichtNeu(); };
  });
  $$("[data-quelle]:not([data-quelle=selbst])", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt || !!bt.dataset.v === !!ziel(seg)[seg.dataset.quelle]) return; setze(seg, seg.dataset.quelle, !!bt.dataset.v, false, true); });
  $$("[data-sternwahl]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; merken(); d.niveau = +bt.dataset.v; geaendert(true); });
  $$("[data-auswahl]", box).forEach(bt => bt.onclick = () => {
    const a = AUSWAHL.get(+bt.dataset.auswahl); if (!a) return;
    ansicht = { ...a, fuer: d.id, von: "#" + bt.id, q: "", scroll: 0, setze: v => { setze(bt, a.k, v, false, true); if (a.f.t === "katwahl" && istBaustein && d.typ) { const v0 = JSON.stringify(doc.s); kopfFuerBogen(d); if (JSON.stringify(doc.s) !== v0) geaendert(true); } } };
    ansichtZeigen(box, d);
  });
  $$("[data-p^='luecke:']", box).forEach(bt => bt.onpointerdown = bt.onmousedown = e => e.preventDefault());   // Markierung im Text behalten
  $$("input[type=checkbox][data-k]", box).forEach(el => el.onchange = () => setze(el, el.dataset.k, el.hasAttribute("data-um") ? !el.checked : el.checked, false, true));
  $$("[data-bqsrc]", box).forEach(bt => bt.onclick = () => { const f = quellenFelder(d).find(x => x.k === "bildquellen"), x = f?.srcs[+bt.dataset.bqsrc]; if (x) quelleAendern(d, [...f.gruppen.values()].find(g => g.includes(x))); });
  $$("select[data-k]", box).forEach(el => el.onchange = () => setze(el, el.dataset.k, el.value, false, true));
  $$(".ab-lin[data-k]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; setze(seg, seg.dataset.k, bt.dataset.v, false, true); });
  $$(".ab-seg[data-k]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; setze(seg, seg.dataset.k, bt.dataset.v, false, true); });
  /* Inhaltsliste eigener Formate: Tippen ändert die Karten sofort, Zeilen hinzu/weg zeichnen die Liste neu; die Anzahl folgt, solange alle gezeigt werden */
  $$("[data-fmtliste]", box).forEach(el => AB.fmtListeBinden(el, d.fmt || {}, () => ({ liste: d.liste ||= [], ohne: d.ohne ||= [] }), (struktur, vorher) => {
    if (struktur && vorher != null && (+d.n || 0) >= vorher) d.n = Math.max(1, d.liste.length - d.ohne.length);
    delete d.buch; def?.gen?.(d); geaendert(struktur);
  }, { galerie: fertig => galerie(fertig, true), vorher: struktur => merken(!struktur) }));
  /* Zeilen-Editor (Wochenplan, Laufzettel …): plan/WOCHENPLAN_PLAN.md */
  $$("[data-zeilen]", box).forEach(el => { const f = (B[d.typ]?.f || []).find(x => x.t === "zeilen" && x.k === el.dataset.zeilen); if (f) AB.zeilenBinden(el, d, f, { vorher: z => merken(z), nachher: st => geaendert(st), vollbild: () => planerOeffnen(d.id) }); });
  $$("[data-mehrliste]", box).forEach(seg => seg.onclick = e => {
    const bt = e.target.closest("button"); if (!bt) return; merken();
    const k = seg.dataset.mehrliste, set = new Set(d[k] || []); set.has(bt.dataset.v) ? set.delete(bt.dataset.v) : set.add(bt.dataset.v);
    if (!set.size) return; const vorher = def?.gen ? JSON.parse(JSON.stringify(d)) : null; d[k] = [...set]; if (def?.gen) { delete d.buch; def.gen(d); AB.anwAbgleich(d, vorher); } geaendert(true);
  });
  $$(".ab-seg[data-stufe]", box).forEach(seg => seg.onclick = e => {
    const bt = e.target.closest("button"); if (!bt || !def?.stufen) return;
    merken(); const v = bt.dataset.v, vorher = JSON.parse(JSON.stringify(d)); stufeSetzen(d, v);
    delete d.buch; if (def.gen) def.gen(d); AB.anwAbgleich(d, vorher); geaendert(true);
  });
  $$(".ab-seg[data-breite]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; merken(); const fm = minBruch(d), v = +bt.dataset.v; d.bf = Math.max(v, fm); delete d.br; if (v < fm) meldung("Schmaler geht dieser Baustein nicht sinnvoll"); geaendert(true); });
  $$(".ab-seg[data-mehr]", box).forEach(seg => seg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; merken(); d[seg.dataset.mehr] = { ...(d[seg.dataset.mehr] || {}), [bt.dataset.v]: !d[seg.dataset.mehr]?.[bt.dataset.v] }; geaendert(true); });
  $$(".ab-symraster", box).forEach(w => { if (w.closest(".ab-sympop")) return; symHinweis(w, d.sym); $$("[data-sym]", w).forEach(bt => bt.onclick = () => { merken(); d.sym = bt.dataset.sym; geaendert(true); }); });
  $$(".ab-sym [data-sym]", box).forEach(bt => bt.onclick = () => { merken(); const s = new Set(d.sym || []); s.has(bt.dataset.sym) ? s.delete(bt.dataset.sym) : s.add(bt.dataset.sym); d.sym = [...s]; geaendert(true); });
  $$(".ab-sterne [data-niveau]", box).forEach(bt => bt.onclick = () => { merken(); const n = +bt.dataset.niveau; d.niveau = d.niveau === n ? n - 1 : n; geaendert(true); });
  $$("[data-vqwahl]", box).forEach(el => {
    el.onclick = e => {
      const bt = e.target.closest("button[data-vm],button[data-vl]"); if (!bt) return; merken();
      const W = AB.vorleseWahl(d, doc.s); d.vqListe = [...W.liste]; delete d.vqSpr; delete d.vqArt;
      if (bt.dataset.vm) {
        d.vqModus = bt.dataset.vm;
        // zu „Deutsch + Übersetzung“/„Nur Übersetzung“ ohne gewählte Sprache: die Sprache der Lesehilfe vorschlagen
        if ((d.vqModus === "zusatz" || d.vqModus === "nur") && !d.vqListe.length && doc.s.sprache && AB.SP?.[doc.s.sprache]) d.vqListe = [doc.s.sprache];
      } else { const c = bt.dataset.vl, i = d.vqListe.indexOf(c); i >= 0 ? d.vqListe.splice(i, 1) : d.vqListe.push(c); d.vqModus = W.wahl; }
      Promise.resolve(AB.sprachenBereit(doc)).catch(() => {}).then(() => { AB.cacheLeeren?.(); geaendert(true); });
    };
    $$("textarea[data-vqtext]", el).forEach(ta => {
      ta.oninput = () => { merken(true); const c = ta.dataset.vqtext; d.vqTexte = { ...(d.vqTexte || {}) }; if (ta.value.trim()) d.vqTexte[c] = ta.value; else delete d.vqTexte[c]; if (!Object.keys(d.vqTexte).length) delete d.vqTexte; AB.cacheLeeren?.(); geaendert(false); };
      ta.onchange = () => geaendert(true);
    });
  });
  // eigene Übersetzung der Aufgabenstellung (gilt für den aktuellen Wortlaut)
  $$("textarea[data-anwueb]", box).forEach(ta => {
    ta.oninput = () => {
      merken(true); const c = ta.dataset.anwueb, u = { ...(d.anwUeb || {}) };
      if (ta.value.trim()) u[c] = { de: AB.anwSchluessel(d.anw), t: ta.value }; else delete u[c];
      if (Object.keys(u).length) d.anwUeb = u; else delete d.anwUeb;
      AB.cacheLeeren?.(); geaendert(false);
    };
    ta.onchange = () => geaendert(true);
  });
  $$("[data-anwok]", box).forEach(bt => bt.onclick = () => { const c = bt.dataset.anwok; if (!d.anwUeb?.[c]) return; merken(); d.anwUeb = { ...d.anwUeb, [c]: { ...d.anwUeb[c], de: AB.anwSchluessel(d.anw) } }; AB.cacheLeeren?.(); geaendert(true); });
  // Baustein „QR-Code“: nach dem Schreiben des Texts Hinweise (fehlende Übersetzungen) auffrischen
  if (d.typ === "qr") $$('textarea[data-k="text"]', box).forEach(ta => ta.addEventListener("change", () => geaendert(true)));
  $$(".ab-richbox", box).forEach(rb => { const ce = $(".ab-ce", rb); bindeRich(ce, $(".ab-rich", rb), () => setze(ce, ce.dataset.k, ausRich(ce), true, false)); });
  $$("[data-wahl]", box).forEach(bt => bt.onclick = () => {
    const f = WAHL.get(+bt.dataset.wahl); if (!f) return;
    katPopup(bt, [[f.l, f.o.map(([v, n]) => [String(v), n])]], String(ziel(bt)[f.k] ?? f.std ?? ""), v => { const o = f.o.find(x => String(x[0]) === v); setze(bt, f.k, o ? o[0] : v, false, true); }, { flach: true });
  });
  $$("[data-farbfeld]", box).forEach(bt => bt.onclick = e => {
    e.stopPropagation();
    const f = FARBE_FELD.get(+bt.dataset.farbfeld); if (!f) return;
    const alt = $(".ab-pop.ab-farbpop[data-feldfarbe]");
    const gleich = alt && alt.dataset.feldfarbe === bt.dataset.farbfeld;
    alt?._zu?.();
    if (gleich) return;
    const pop = document.createElement("div");
    pop.className = "ab-pop ab-farbpop";
    pop.dataset.feldfarbe = bt.dataset.farbfeld;
    document.body.appendChild(pop);
    const richten = () => {
      const r = bt.getBoundingClientRect();
      const pw = pop.offsetWidth, ph = pop.offsetHeight;
      // Rechts ausrichten (Seitenleiste liegt rechts), mobil mittig
      let l = innerWidth <= 640 ? Math.max(8, Math.round((innerWidth - pw) / 2)) : r.right - pw;
      if (l < 8) l = Math.max(8, Math.min(innerWidth - pw - 8, r.left));
      let t = r.bottom + 6;
      if (t + ph > innerHeight - 8) t = Math.max(8, r.top - ph - 6);
      if (t + ph > innerHeight - 8) t = Math.max(8, innerHeight - ph - 8);
      pop.style.left = l + "px";
      pop.style.top = t + "px";
    };
    const zu = () => {
      pop.remove();
      bt.classList.remove("offen");
      document.removeEventListener("pointerdown", aussen, true);
      document.removeEventListener("keydown", taste, true);
    };
    pop._zu = zu;
    const aussen = ev => { if (pop.contains(ev.target) || ev.target === bt || bt.contains(ev.target)) return; zu(); };
    const taste = ev => { if (ev.key === "Escape") { ev.stopImmediatePropagation(); zu(); } };
    const z = ziel(bt), akt = z[f.k] ?? f.standard ?? "";
    AB.farbPicker(pop, {
      titel: f.titel || f.l || "Farbe",
      wert: akt,
      standard: f.standard ?? "",
      standardLabel: f.standardLabel || "Standard",
      ohne: f.ohne,
      ohneLabel: f.ohneLabel,
      kontrastGegen: f.kontrastGegen,
      wahl: (val, meta) => {
        if (!meta?.spalteErsetzt) zu();
        const v = f.k === "bg" && (!val || AB.farbeNorm(val) === "#FFFFFF") ? "" : val;
        if (f.k === "bg" && !istBaustein) { merken(); if (v) doc.s.bg = v; else delete doc.s.bg; geaendert(true); bandPop?.neu?.(); return; }
        setze(bt, f.k, v, false, true);
      },
      geaendert: richten,
      hinweis: meldung,
    });
    richten();
    bt.classList.add("offen");
    setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  });
  // Themen für Wortschätze (Suchsel, Kreuzworträtsel)
  $$("[data-themen]", box).forEach(bt => {
    bt.onclick = () => themenPopup(bt, d.themen || [], neu => { merken(); d.themen = neu; if (def?.gen) def.gen(d); geaendert(true); }, def?.themaPasst);
    if (d.quelle === "themen" && !(d.themen || []).length) setTimeout(() => bt.isConnected && bt.click(), 50);
  });
  // Auswahl mit Kategorien und Suche
  $$("[data-katwahl]", box).forEach(bt => bt.onclick = () => {
    const f = artTrennen(def?.f || [], d).find(x => x.k === bt.dataset.katwahl && x.t === "katwahl"); if (!f) return;
    katPopup(bt, typeof f.o === "function" ? f.o(d) : f.o, d[f.k], v => { merken(); const vorher = istBaustein && def?.gen ? JSON.parse(JSON.stringify(d)) : null; d[f.k] = v; if (f.gen && def.gen) { delete d.buch; def.gen(d); } if (vorher) AB.anwAbgleich(d, vorher); if (istBaustein && d.typ) kopfFuerBogen(d); geaendert(true); });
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
  // Enter in einem Feld mit data-enter löst den genannten Knopf aus (z. B. „Karte hinzufügen“), danach geht es im Feld weiter
  $$("[data-enter]", box).forEach(el => el.addEventListener("keydown", e => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
    const bt = $(`[data-a="${el.dataset.enter}"]`, box); if (!bt) return;
    e.preventDefault(); const k = el.dataset.k; knopf(bt);
    setTimeout(() => $(`#abEig [data-k="${k}"], #abBand [data-k="${k}"]`)?.focus(), 60);
  }));
  // Knöpfe
  box._knopf = knopf;
  $$("[data-a]", box).forEach(bt => bt.onclick = () => knopf(bt));
  // Rechtsklick-Gegenstück zu einem Knopf (z. B. Bauplan-Feld: Klick +1, Rechtsklick −1)
  $$("[data-rechts]", box).forEach(bt => bt.oncontextmenu = e => { e.preventDefault(); const def = B[d.typ], a = bt.dataset.rechts; if (!def?.aktion?.[a]) return; merken(); def.aktion[a](d, bt.dataset); geaendert(true); });
  // Selbst eintragen
  const sArt = $("[data-selbst-art], [data-quelle=selbst]", box);
  if (sArt && d.id) {
    if (sArt.matches("input")) sArt.onchange = () => selbstUmschalten(d, sArt.checked);
    else sArt.onclick = e => { const bt = e.target.closest("button"); if (bt) selbstUmschalten(d, bt.dataset.v === "1"); };
    $$("[data-selbst-i]", box).forEach(bt => bt.onclick = e => {
      const w = e.target.closest("[data-selbst-weg]");
      if (w) { e.stopPropagation(); merken(); d.items.splice(+w.dataset.selbstWeg, 1); d.n = d.items.length; geaendert(true); zeigeEig(); return; }
      selbstOeffnen(d.id, +bt.dataset.selbstI);
    });
    const plus = $("[data-selbst-plus]", box);
    if (plus) plus.onclick = () => selbstPlusMenue(plus, d);
    const fe = $("[data-selbst-fertig]", box); if (fe) fe.onclick = () => selbstFertig(d);
    $$("[data-selbst-alle]", box).forEach(bt => bt.onclick = () => selbstAlle(d, +bt.dataset.selbstAlle));
  }
  async function knopf(bt) {
    const a = bt.dataset.a;
    if (a === "kopie") dupliziere(d.id);
    else if (a === "hoch") verschiebe(d.id, -1);
    else if (a === "runter") verschiebe(d.id, 1);
    else if (a === "weg") entferne(d.id);
    else if (a === "stationenDazu") { const sk = { id: uid(), typ: "stationskarte", br: "1", ...B.stationskarte.neu(), quelle: "laufzettel", lz: d.id }; einfuegen(sk, idx(d.id) + 1); meldung("Stationskarten eingefügt – sie zeigen alle Stationen dieses Laufzettels"); }
    else if (a === "zumLaufzettel") { const lz = doc.bs.find(x => x.typ === "laufzettel" && x.id === d.lz) || doc.bs.find(x => x.typ === "laufzettel"); if (lz) planerOeffnen(lz.id, "karten"); else meldung("Auf diesem Blatt ist noch kein Laufzettel"); }
    else if (a === "planer") planerOeffnen(d.id);
    else if (a === "wuerfel") { merken(); delete d.zugSig; delete d.tx; delete d.buch; delete d.perm; def.gen(d); geaendert(true); }
    else if (a === "suchselRi") { merken(); d.ri = [...bt.dataset.v]; def.gen(d); geaendert(true); }
    else if (a === "suchselGroesse") { merken(); d.groesse = +bt.dataset.v; def.gen(d); geaendert(true); }
    else if (a === "fmtNeu") { const f = AB.formatNeuer(d); if (f) { merken(); AB.formatAktualisieren(d, f); def.gen(d); geaendert(true); meldung("Neue Fassung übernommen"); } }
    else if (a === "hochladen") { const r = await bildHochladen(); if (r) { merken(); Object.assign(d, r); geaendert(true); } }
    else if (a === "bgHoch") { const r = await bildHochladen(); if (r) { merken(); d.bilder = [...(d.bilder || [])]; d.bilder[+bt.dataset.i] = r; def?.nachBild?.(d, +bt.dataset.i); geaendert(true); } }
    else if (a === "bgGalerie") galerie(r => { merken(); d.bilder = [...(d.bilder || [])]; d.bilder[+bt.dataset.i] = r; def?.nachBild?.(d, +bt.dataset.i); geaendert(true); });
    else if (a === "bgWeg") { merken(); d.bilder = [...(d.bilder || [])]; d.bilder[+bt.dataset.i] = null; geaendert(true); }
    else if (a === "galerie") galerie(r => { merken(); Object.assign(d, r); geaendert(true); }, false, d);
    else if (a === "blattWeg") { if (await blaetterLoeschen([doc.id])) location.hash = "#/arbeitsblatt/" + ABSpeicher.aktuell().id; }
    else if (a === "freiMachen") { merken(); zuFrei(d); geaendert(true); }
    else if (a === "ablauf") {
      merken();
      if (d.typ === "bild" && d.fw) { const cw = AB.masse(doc.s).W - 2 * (doc.s.rand ?? 14); d.breite = Math.max(10, Math.min(100, Math.round(d.fw / cw * 100))); d.align = "mitte"; delete d.umfluss; }
      delete d.frei; delete d.fw; geaendert(true);
    }
    else if (a === "stationenWahl") { const c = AB.sammlung(B.stationen.thema(d)); if (c) sammlungPopup({ ...c, gewaehlt: d.karten, ersetze: d }); }
    else if (a === "vqAlle") { merken(); let n = 0; for (const x of doc.bs) if (B[x.typ]?.anw !== undefined && (x.anw || "").trim()) { x.vq = true; const W = AB.vorleseWahl(d, doc.s); delete x.vqSpr; delete x.vqArt; x.vqModus = W.wahl; x.vqListe = [...W.liste]; n++; } AB.cacheLeeren?.(); geaendert(true); meldung(n === 1 ? "QR-Code an 1 Aufgabe" : `QR-Codes an ${n} Aufgaben`); }
    else if (a === "freiZurueck") { merken(); doc.frei = doc.frei.filter(x => x.id !== d.id); const b = { ...neuerBaustein("bild"), src: d.src, ratio: d.ratio, rahmen: d.rahmen, ...(d.bq ? { bq: d.bq } : {}), ...(d.herkunftAus ? { herkunftAus: true } : {}) }; doc.bs.push(b); wahlFrei = null; wahl = b.id; geaendert(true); }
    else if (a === "freiweg") { merken(); doc.frei = doc.frei.filter(x => x.id !== d.id); wahlFrei = null; geaendert(true); }
    else if (a === "klasseAlle") { merken(); for (const b of doc.bs) { const kv = AB.klassenVorgabe?.(b.typ, doc.s.klasse, doc.s.hj); if (kv) { Object.assign(b, kv); B[b.typ].gen?.(b); } } geaendert(true); }
    else if (a === "lhKopie") {
      const n = JSON.parse(JSON.stringify(doc)); n.name = (doc.name || "Arbeitsblatt") + " (Lesehilfe)";
      n.s.lh = { ...(doc.s.lh || {}) }; if (!n.s.lh.boegen && !n.s.lh.farbe && !n.s.lh.trenn) n.s.lh.boegen = true;
      if (!n.s.lhVokale || n.s.lhVokale === "aus") n.s.lhVokale = "punkt";
      const d2 = await ABSpeicher.neu(n); wahl = null; location.hash = "#/arbeitsblatt/" + d2.id;
    }
    else if (a === "linAbst") { const r = bt.getBoundingClientRect(); linPop(d, bt.dataset.k || "lin", { x: r.left + r.width / 2, y: r.bottom }); }
    else if (a === "linStandard") { merken(); for (const x of ["ob", "mi", "un", "ab"]) delete doc.s["lm" + (doc.s.lin || "2") + x]; geaendert(true); }
    else if (def?.aktion?.[a]) { merken(); if (bt.dataset.fmt && istBaustein) abschnittFormat(d, bt.dataset.fmt); if (def.aktion[a](d, bt.dataset) === false && a === "restZufall") meldung("Mit diesen Zahlen lässt sich der Rest nicht ergänzen"); def.gen && a.startsWith("fig") && def.gen(d); geaendert(true); }
  }
  $$(".ab-zuklapp, .ab-aufklapp", box).forEach(bt => bt.onclick = () => eigUmschalten());
}

/* Mehrfachauswahl der Themen: Gruppen einklappbar (zu), Suche über alles */
/* zweiter Klick auf denselben Knopf schließt das Menü (statt es gleich wieder zu öffnen) */
let popZuKnopf = { el: null, t: 0 };
const geradeZu = k => !!k && popZuKnopf.el === k && Date.now() - popZuKnopf.t < 450;
const zuDurch = (e, k) => { if (k && (e.target === k || k.contains(e.target))) popZuKnopf = { el: k, t: Date.now() }; };
function themenPopup(knopf, auswahl, aenderung, passt) {
  if (geradeZu(knopf)) return;
  $(".ab-pop")?.remove();
  let sel = new Set(auswahl);
  const pop = document.createElement("div"); pop.className = "ab-pop ab-katpop ab-themenpop";
  const zeile = t => `<button class="ab-thema ${sel.has(t.id) ? "an" : ""}" data-id="${esc(t.id)}" data-such="${esc((t.name + " " + t.gruppe + " " + t.paare.map(p => p.w).join(" ")).toLowerCase())}"><i></i><span>${esc(t.name)}</span><small>${t.paare.length}</small></button>`;
  const male = () => {
    pop.innerHTML = `<div class="ab-bib-suche">${IC.suche}<input type="search" placeholder="Thema oder Wort suchen"></div><div class="ab-katliste">${AB.WORT.gruppen.map(g0 => ({ ...g0, themen: g0.themen.filter(t => (!t.q || !AB.quelleAus?.(t.q)) && (!passt || passt(t))) })).filter(g => g.themen.length).map(g => { const n = g.themen.filter(t => sel.has(t.id)).length; return `<div class="ab-kat ${n ? "offen" : ""}"><button class="ab-kat-kopf">${IC.pfeil}${esc(g.name)}<span>${n ? `<b>${n}</b> / ` : ""}${g.themen.length}</span></button><div class="ab-kat-inhalt">${g.themen.map(zeile).join("")}</div></div>`; }).join("")}</div>${sel.size ? `<div class="ab-themen-fuss"><span>${sel.size} ${sel.size === 1 ? "Thema" : "Themen"} · ${new Set([...sel].flatMap(id => AB.WORT.themen[id]?.paare.map(p => p.w) || [])).size} Wörter</span><button data-leer>Leeren</button></div>` : ""}`;
    const inp = $("input", pop);
    inp.oninput = () => { const q = inp.value.trim().toLowerCase(); $$(".ab-thema", pop).forEach(el => el.hidden = q && !el.dataset.such.includes(q)); $$(".ab-kat", pop).forEach(k => { k.classList.toggle("treffer", !!q); k.hidden = q && !$$(".ab-thema:not([hidden])", k).length; }); };
    return inp;
  };
  male();
  document.body.appendChild(pop);
  const platz = () => { const r = knopf.isConnected ? knopf.getBoundingClientRect() : pop.getBoundingClientRect(), ph = Math.min(pop.offsetHeight, innerHeight - 16); pop.style.top = (r.bottom + 4 + ph <= innerHeight - 8 ? r.bottom + 4 : Math.max(8, innerHeight - ph - 8)) + "px"; pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.right - pop.offsetWidth)) + "px"; };
  platz();
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!e.target.closest(".ab-pop")) { zuDurch(e, knopf); zu(); } };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => {
    const kk = e.target.closest(".ab-kat-kopf"); if (kk) { katKlapp(kk.parentElement); return; }
    const offen = new Set($$(".ab-kat", pop).map((k, i) => k.classList.contains("offen") ? i : -1)), q = $("input", pop).value;
    if (e.target.closest("[data-leer]")) sel = new Set();
    else { const el = e.target.closest(".ab-thema"); if (!el) return; sel.has(el.dataset.id) ? sel.delete(el.dataset.id) : sel.add(el.dataset.id); }
    const inp = male(); $$(".ab-kat", pop).forEach((k, i) => k.classList.toggle("offen", offen.has(i) || k.classList.contains("offen"))); inp.value = q; inp.oninput();
    aenderung([...sel]);
  };
  if (!beruehrung()) $("input", pop).focus();
}
function katPopup(knopf, gruppen, aktuell, fertig, o = {}) {
  if (geradeZu(knopf)) return;
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-katpop" + (o.flach ? " flach" : "");
  const alle = gruppen.flatMap(g => g[1]), suche = !o.flach || alle.length > 10;
  if (o.flach) pop.style.width = Math.max(knopf.getBoundingClientRect().width, o.links ? 250 : 200) + "px";
  pop.innerHTML = (suche ? `<div class="ab-bib-suche">${IC.suche}<input type="search" placeholder="Suchen"></div>` : "") + (o.flach ? `<div class="ab-katliste">${alle.map(([v, n]) => `<button class="ab-kat-el ${v === aktuell ? "an" : ""}" data-v="${esc(v)}" data-such="${esc(n.toLowerCase())}">${esc(n)}</button>`).join("")}</div>` : "") + (o.flach ? "" : `<div class="ab-katliste">${gruppen.map(([g, os]) => `<div class="ab-kat ${gruppen.length === 1 || os.some(o => o[0] === aktuell) ? "offen" : ""}" data-g="${esc(g)}"><button class="ab-kat-kopf">${IC.pfeil}${esc(g)}<span>${os.length}</span></button><div class="ab-kat-inhalt">${os.map(([v, n]) => `<button class="ab-kat-el ${v === aktuell ? "an" : ""}" data-v="${esc(v)}" data-such="${esc(n.toLowerCase() + " " + g.toLowerCase())}">${esc(n)}</button>`).join("")}</div></div>`).join("")}</div>`);
  document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect();
  const ph = Math.min(pop.offsetHeight, 420);
  pop.style.top = (r.bottom + 4 + ph <= innerHeight - 8 ? r.bottom + 4 : r.top - ph - 4 >= 8 ? r.top - ph - 4 : Math.max(8, innerHeight - ph - 8)) + "px"; pop.style.left = (o.links ? Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, r.left)) : Math.max(8, r.right - pop.offsetWidth)) + "px";
  const inp = $("input", pop);
  if (inp) inp.oninput = () => { const q = inp.value.trim().toLowerCase(); $$(".ab-kat-el", pop).forEach(el => el.hidden = q && !el.dataset.such.includes(q)); $$(".ab-kat", pop).forEach(k => { k.classList.toggle("treffer", !!q); k.hidden = q && !$$(".ab-kat-el:not([hidden])", k).length; }); };
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!e.target.closest(".ab-pop")) { zuDurch(e, knopf); zu(); } };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => {
    const kk = e.target.closest(".ab-kat-kopf"); if (kk) { katKlapp(kk.parentElement); return; }
    const el = e.target.closest(".ab-kat-el"); if (el) { zu(); fertig(el.dataset.v); }
  };
  if (inp && !beruehrung()) inp.focus(); $(".ab-kat-el.an", pop)?.scrollIntoView({ block: "nearest" });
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
          const src = c.toDataURL(png ? "image/png" : "image/jpeg", .88);
          ABQuelle.frage({ src }).then(q => ok({ src, ratio: c.height / c.width, bq: q || undefined }));
        };
        img.onerror = () => ok(null); img.src = fr.result;
      };
      fr.readAsDataURL(f);
    };
    inp.click();
  });
}
/* Film ausgesucht: fertiger Video-QR-Code, frei auf der Seite. statt: Baustein „Bild“, der noch leer ist, dann kommt der Code an dessen Stelle */
function videoQr(video, statt) {
  const b = AB.videoQr(video), leer = statt?.typ === "bild" && !statt.src && !statt.fest && doc.bs.includes(statt) ? statt : null;
  const st = leer && L.seiten.flatMap(p => p.stuecke).find(s => s.b.id === leer.id && !s.off), sEl = $$(".ab-seite").find(x => x.getBoundingClientRect().bottom > innerHeight * .5);
  merken(); if (leer) doc.bs = doc.bs.filter(x => x !== leer);
  if (st) b.frei = { seite: st.sp.orig ?? st.sp.nr, x: Math.round((st.x + (st.w - AB.qrMass(b).w) / 2) * 100) / 100, y: Math.round(st.y * 100) / 100, auto: true };
  else AB.freierPlatz(doc, b, sEl ? +sEl.dataset.seite : undefined);
  doc.bs.push(b); wahl = b.id; wahlFrei = null; geaendert(true); zeigeEig(); meldung("Video-QR-Code eingefügt, frei verschiebbar");
  requestAnimationFrame(() => requestAnimationFrame(() => $(`.ab-bs[data-id="${esc(b.id)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" })));
}
function galerie(fertig, mitHochladen, statt) {
  /* eigene (hochgeladene) Bilder aus allen gespeicherten Blättern */
  const eigene = () => {
    const out = [], gesehen = new Set();
    const rein = (src, titel, bq) => { if (src && src.startsWith("data:") && !gesehen.has(src)) { gesehen.add(src); out.push({ src, titel, bq }); } };
    for (const dd of [doc, ...ABSpeicher.liste()]) {
      if (!dd) continue;
      const n = dd.name || "Arbeitsblatt";
      for (const b of dd.bs || []) { rein(b.src, n, b.bq); for (const x of b.bilder || []) rein(x?.src, n, x?.bq); }
      for (const f of dd.frei || []) rein(f.src, n, f.bq);
    }
    return out;
  };
  Bildbrowser.oeffnen({
    blatt: true, eigene,
    hochladen: mitHochladen ? bildHochladen : null,
    fremd: async f => {
      if (f.video) { videoQr(f.video, statt); return; }
      meldung("Das Bild wird geholt …");
      try { const { src, ratio, bq } = await Fremdbild.alsBild(f); fertig({ src, ratio, bq }); } catch { meldung("Das Bild ließ sich nicht laden"); }
    },
    waehlen: async (b, hochgeladen) => fertig(hochgeladen ? b : { src: b.src, ratio: await bildMasse(b.src), bq: b.bq }),
  });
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
/* Teilen: nur das Arbeitsblatt-Tool (leer) oder mit diesem Blatt. Der Link (…/grundschule/?arbeitsblatt) öffnet nur das Tool,
   ohne Portal – auch auf Geräten, die für ein anderes Fach gesperrt sind (gemeinsam/fachwahl.js). */
async function blattLink() {
  const kopie = JSON.parse(JSON.stringify(doc)); delete kopie.id;
  /* eigene Zeichnungen (SVG) werden hier zu Pixelbildern: vermerken, sonst hieße es beim Empfänger „Quelle fehlt“ */
  for (const b of [...kopie.bs, ...kopie.frei]) if (b.src) { if (!b.bq && b.src.startsWith("data:") && AB.bq.quelle(b, b.src)?.a === "eigen") b.bq = { a: "eigen" }; b.src = await kleinesBild(b.src); }
  return "#/arbeitsblatt/teilen/" + await packen(kopie);
}
function teilen() {
  const basis = (window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname) + "?arbeitsblatt";
  const leer = !doc.bs.length && !doc.frei?.length;
  const opt = { titel: "Arbeitsblatt-Tool teilen", titelSenden: doc.name || "Arbeitsblatt", akzent: "var(--akzent, #2d6cdf)", start: leer ? "tool" : "blatt",
    wahl: [{ id: "tool", titel: "Nur das Arbeitsblatt-Tool", klein: "leer, ohne dieses Blatt", icon: svgP("M6 3h9l4 4v14H6zM14 3v5h5") },
      ...(leer ? [] : [{ id: "blatt", titel: "Mit diesem Blatt", klein: doc.name || "das aktuelle Blatt", icon: svgP("M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5") }])],
    link: async id => basis + (id === "blatt" ? await blattLink() : "#/arbeitsblatt") };
  if (window.LernplattformTeilen?.werkzeug) { window.LernplattformTeilen.werkzeug(opt); return; }
  opt.link(leer ? "tool" : "blatt").then(async url => { try { await navigator.clipboard.writeText(url); meldung("Link kopiert"); } catch { prompt("Link zum Teilen:", url); } });
}
async function teilenOeffnen(daten) {
  const schon = ABSpeicher.liste().find(d => d.quelle === daten.slice(0, 64) + daten.length);
  if (schon) { ABSpeicher.setze(schon.id); return true; }
  let d; try { d = LPPruefen.blatt(await entpacken(daten)); } catch { meldung("Der Link ist leider beschädigt."); return false; }
  /* Fremdes kommt nur nach Rückfrage dazu */
  if (!await ABFrage.frage({ titel: "Geteiltes Blatt übernehmen?", text: `„${String(d.name || d.s.titel || "Arbeitsblatt").slice(0, 80)}“ kommt zu deinen Blättern dazu. Deine eigenen bleiben unverändert.`, ja: "Übernehmen" })) return false;
  d.quelle = daten.slice(0, 64) + daten.length; await ABSpeicher.neu(d); return true;
}
function sichern() {
  const blob = new Blob([JSON.stringify({ arbeitsblatt: 1, ...doc }, null, 1)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = dateiname(doc) + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function laden() {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
  inp.onchange = async () => {
    try { const d = JSON.parse(await inp.files[0].text()); delete d.arbeitsblatt; const neu = await ABSpeicher.neu(LPPruefen.blatt(d)); location.hash = "#/arbeitsblatt/" + neu.id; }
    catch { meldung("Diese Datei ist kein Arbeitsblatt."); }
  };
  inp.click();
}
/* Dateinamen: Klasse · Fach – Ordner – Titel (Fassung, Sprache, Silben) – Lösungen
   Wochenplan:   Klasse Wochenplan Jahr-KW (differenziert/Kind)
   Klasse zuerst, damit die Dateien im Ordner nach Klassen zusammenstehen; Jahr vor KW, damit sie zeitlich richtig sortiert sind */
const FACH_DATEI = { mathe: "Mathe", deutsch: "Deutsch", sache: "Sachunterricht" };
const sauber = t => String(t || "").replace(/[\\/:*?"<>|#%&{}$!'@`=^~\[\];]+/g, " ").replace(/\s+/g, " ").trim();
const kwText = mo => { const do_ = new Date(mo); do_.setDate(do_.getDate() + 3); return `${do_.getFullYear()}-KW${String(AB.planWoche.kw(mo)).padStart(2, "0")}`; };
AB.kwDatei = kwText;
function dateiname(d, art) {
  const s = d.s || {}, wp = (d.bs || []).find(b => b.typ === "wochenplan"), g = AB.planGruppeDoc(d);
  const kl = AB.klasseCode(g?.kl || s.bereich || s.klasse || ""), extra = [];
  let name;
  if (wp && AB.planWoche) {
    name = [kl, "Wochenplan", kwText(AB.planWoche.montag(wp))].filter(Boolean).join(" ");
  } else {
    const titel = sauber(s.titel || basisName(d.name) || "Arbeitsblatt"), ordner = sauber(s.ordner);
    const kopf = [kl, FACH_DATEI[fachVon(d)]].filter(Boolean).join(" ");
    const mitOrdner = ordner && !titel.toLowerCase().includes(ordner.toLowerCase()) && !ordner.toLowerCase().includes(titel.toLowerCase());
    name = [kopf, mitOrdner ? ordner : "", titel].filter(Boolean).join(" – ");
  }
  if (g?.art === "diff") extra.push("differenziert", g.zus); else if (g?.art === "kind") extra.push(g.zus || "ein Kind");
  if (s.fassung) extra.push(s.fassung);
  if (s.sprache && AB.SP?.[s.sprache]) extra.push(AB.SP[s.sprache].n.replace(/\s*\(.*\)/, ""));
  if (lhAktiv(s)) extra.push("Silben");
  const ex = [...new Map(extra.map(sauber).filter(Boolean).map(x => [x.toLowerCase(), x])).values()];
  name = sauber(name) + (ex.length ? ` (${ex.join(", ")})` : "") + (art === "loes" ? " – Lösungen" : art === "beide" ? " – mit Lösungen" : "");
  return name.slice(0, 150).trim() || "Arbeitsblatt";
}
AB.dateiname = dateiname;
/* bleibt stehen, bis die Arbeit fertig ist (mit Drehkreis) */
function arbeitet(t) {
  const m = document.createElement("div"); m.className = "ab-meldung arbeitet"; m.innerHTML = `<span class="ab-dreh"></span>${esc(t)}`; document.body.appendChild(m);
  return { fertig(t2) { if (t2) { m.classList.remove("arbeitet"); m.textContent = t2; setTimeout(() => m.classList.add("weg"), 1600); setTimeout(() => m.remove(), 2100); } else { m.classList.add("weg"); setTimeout(() => m.remove(), 400); } } };
}
function meldung(t) { const m = document.createElement("div"); m.className = "ab-meldung"; m.textContent = t; document.body.appendChild(m); setTimeout(() => m.classList.add("weg"), 1800); setTimeout(() => m.remove(), 2300); }

/* Umschalter „A4 | 2 × A5 auf A4“ bei Drucken und Exportieren; gilt für dieses Blatt (doc.s.doppelt) */
function doppeltWahl() {
  const s = doc.s; if (!AB.doppeltGeht(s)) return "";
  return `<div class="ab-exp-art ab-exp-groesse">${[["", (s.papier || "a4").toUpperCase()], ["1", "2 × A5 auf A4"]].map(([v, n]) => `<button data-doppelt="${v}" class="${!!s.doppelt === !!v ? "an" : ""}">${n}</button>`).join("")}</div>`;
}
function doppeltKlick(e) {
  const k = e.target.closest("[data-doppelt]"); if (!k) return false;
  if (!!doc.s.doppelt !== !!k.dataset.doppelt) { merken(); if (k.dataset.doppelt) doc.s.doppelt = true; else delete doc.s.doppelt; geaendert(true); }
  return true;
}

/* ---------- Ausgabe-Auswahl (Blatt / mit Lösungen / nur Lösungen) ---------- */
function ausgabeMenue(knopf, fn) {
  if (geradeZu(knopf)) return;
  $(".ab-pop")?.remove();
  const pop = document.createElement("div"); pop.className = "ab-pop";
  pop.innerHTML = [["blatt", "Arbeitsblatt"], ["beide", "Mit Lösungsblatt"], ["loes", "Nur Lösungen"]].map(([v, n]) => `<button data-v="${v}">${n}</button>`).join("");
  document.body.appendChild(pop);
  const r = knopf.getBoundingClientRect(); pop.style.top = r.bottom + 6 + "px"; pop.style.left = Math.min(innerWidth - 200, r.left - 60) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); };
  const aussen = e => { if (!e.target.closest(".ab-pop")) { zuDurch(e, knopf); zu(); } };
  setTimeout(() => document.addEventListener("pointerdown", aussen, true));
  pop.onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; zu(); fn(b.dataset.v); };
}
function seitenFuer(art) {
  const out = [];
  const L1 = layout(doc, { loes: false }), L2 = art !== "blatt" ? layout(doc, { loes: true }) : null;
  if (L2) { const ohne = L2.seiten.filter(p => !p.vorlage); if (ohne.length) L2.seiten = ohne; else if (art === "beide") L2.seiten = []; }   // Druckvorlagen haben keine Lösung
  const dims = [];
  if (art !== "loes") L1.seiten.forEach(p => { out.push(seiteSvg(L1, p, doc, { id: "a" })); dims.push([p.W, p.H]); });
  if (L2) L2.seiten.forEach(p => { dims.push([p.W, p.H]); out.push(seiteSvg(L2, p, doc, { id: "l" }).replace("</svg>", `${AB.txt(p.W - L2.m, L2.m - 4, "Lösung", { fam: AB.FAM[doc.s.schrift] || "GS", size: 9, b: true, farbe: AB.FARBE.loes, anchor: "rechts" })}</svg>`)); });
  const bogen = dims.map(d => AB.ausgabeBogen(doc.s, d));
  return { svgs: out, dims: bogen.map(g => g.mass), felder: bogen.map(g => g.felder), W: L1.W, H: L1.H };
}
/* „An die Tafel“: Blatt (oder gewählte Aufgabe) im Tafeltool zeigen – Werkzeug Arbeitsblatt der aktiven Klasse (js/klasse/blatt.js liest einst „blatt“) */
function zurTafel(bausteinId) {
  ABSpeicher.speichere(doc);
  const b = bausteinId ? doc.bs.find(x => x.id === bausteinId) : selBaustein(), bId = b && !B[b.typ]?.umbruch && !b.frei ? b.id : "";
  let seite = 0;
  if (!bId) { const m = $$(".ab-seite").map(x => [x, x.getBoundingClientRect()]).find(([, r]) => r.bottom > innerHeight * .35); seite = m ? +m[0].dataset.seite || 0 : 0; }
  const neu = { doc: doc.id, b: bId, seite, zoom: "" };
  if (window.KL?.einst) { Object.assign(KL.einst("blatt", {}), neu); KL.speichern(); } // Tafeltool schon geladen: dessen Stand
  else try {
    const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}");
    const k = (D.klassen || []).find(x => x.id === D.aktiv), ort = k ? (k.einst ||= {}) : (D.einst ||= {});
    ort.blatt = { ...(ort.blatt || {}), ...neu };
    localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify(D));
  } catch (e) { console.error(e); }
  location.hash = "#/klasse/blatt";
}
function schnittSvg([W, H]) {
  const [x1, y1, x2, y2] = AB.schnittLinie([W, H]), { farbe, breite, strich } = AB.SCHNEIDEN;
  return `<svg class="ab-schnitt" viewBox="0 0 ${W} ${H}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${farbe}" stroke-width="${breite}" stroke-dasharray="${strich.join(" ")}"/></svg>`;
}
async function drucken(art, seiten) {   // seiten: fertige Seiten von außen (z. B. mehrere Wochen aus dem Planer)
  if (!seiten && !await quellenPruefen("Trotzdem drucken")) return;
  /* „Als PDF speichern“ im Druckdialog schlägt den Seitentitel als Dateinamen vor */
  const titel0 = document.title; document.title = seiten?.name || dateiname(doc, art);
  const { svgs, dims, felder } = seiten || seitenFuer(art);
  $("#abDruckbox")?.remove(); $("#abDruckStil")?.remove();
  const box = document.createElement("div"); box.id = "abDruckbox"; box.innerHTML = svgs.map((s, i) => `<div class="ab-druckseite ${dims[i][0] > dims[i][1] ? "quer" : "hoch"}${felder?.[i] ? " doppelt" : ""}">${felder?.[i] ? s + s + schnittSvg(dims[i]) : s}</div>`).join("");
  document.body.appendChild(box);
  const st = document.createElement("style"); st.id = "abDruckStil"; const [kurz, lang] = [...dims[0] || [210, 297]].sort((x, y) => x - y);
  st.textContent = `@page{size:${kurz}mm ${lang}mm;margin:0} @page quer{size:${lang}mm ${kurz}mm;margin:0} @page hoch{size:${kurz}mm ${lang}mm;margin:0} .ab-druckseite.hoch{page:hoch} .ab-druckseite.quer{page:quer} .ab-druckseite.hoch svg{width:${kurz}mm;height:${lang}mm} .ab-druckseite.quer svg{width:${lang}mm;height:${kurz}mm} .ab-druckseite.doppelt{display:flex} .ab-druckseite.doppelt.hoch{flex-direction:column} .ab-druckseite.doppelt.quer svg{width:${lang / 2}mm} .ab-druckseite.doppelt.hoch svg{height:${lang / 2}mm} .ab-druckseite.doppelt{position:relative} .ab-druckseite.doppelt svg.ab-schnitt{position:absolute;left:0;top:0} .ab-druckseite.doppelt.quer svg.ab-schnitt{width:${lang}mm;height:${kurz}mm} .ab-druckseite.doppelt.hoch svg.ab-schnitt{width:${kurz}mm;height:${lang}mm} #abDruckbox,#abDruckbox svg{-webkit-print-color-adjust:exact;print-color-adjust:exact}`;
  document.head.appendChild(st);
  document.body.classList.add("ab-druckt");
  const fertig = () => { document.body.classList.remove("ab-druckt"); box.remove(); st.remove(); document.title = titel0; window.removeEventListener("afterprint", fertig); };
  window.addEventListener("afterprint", fertig);
  /* erst drucken, wenn alle Bilder da sind: Druckvorlagen zeigt der Editor nur in kleiner Fassung, die großen lädt erst der Druck */
  const srcs = [...new Set([...box.querySelectorAll("image")].map(i => i.getAttribute("href")).filter(h => h && !h.startsWith("data:")))], bilder = srcs.map(h => Object.assign(new Image(), { src: h }));
  const warten = bilder.some(i => !i.complete) ? arbeitet("Druck wird vorbereitet …") : null;
  if (warten) await Promise.race([Promise.all(bilder.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))), new Promise(r => setTimeout(r, 20000))]);
  warten?.fertig();
  if (box.isConnected) setTimeout(() => window.print(), 60);
}
async function exportieren(wie, art, seiten) {
  if (wie === "word" && doc.s.papier === "a2" && !doc.s.mitskal) { meldung("Word kann höchstens 55,8 cm – A2 bitte als PDF"); return; }
  if (wie === "word" && doc.s.mitskal) { meldung("Mitskalierten Inhalt kann nur PDF oder Drucken"); return; }
  if (!seiten && !await quellenPruefen("Trotzdem speichern")) return;
  const m = arbeitet(wie === "pdf" ? "PDF wird erstellt …" : "Word-Datei wird erstellt …");
  await new Promise(r => setTimeout(r, 30));
  try {
    await app.ladeSkript("js/blatt/export.js");
    const blob = wie === "pdf" ? await AB.exportPdf(doc, seiten || seitenFuer(art)) : await AB.exportWord(doc, art);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = (seiten?.name || dateiname(doc, art)) + (wie === "pdf" ? ".pdf" : ".docx"); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    m.fertig(wie === "pdf" ? "PDF ist fertig." : "Word-Datei ist fertig.");
  } catch (e) { console.error(e); m.fertig(); meldung("Export fehlgeschlagen."); }
}

/* ---------- Neues Blatt / Vorlagen ---------- */
/* Klasse der aktiven Planungs-Klasse für ein neues Blatt vorschlagen (nur bei leerer Klasse) – nur bei gemischter Klasse oder
   eingeschaltetem Halbjahr, eine normale Klasse bleibt wie bisher. Bestehende Blätter werden nie geändert. */
function klasseVorschlagen(n, mitLineatur) {
  if (n.s.klasse) return;
  const pk = AB.planKlasse?.(); if (!pk?.klasse || !(pk.bereich || pk.hj)) return;
  n.s.klasse = pk.klasse; if (pk.bereich) n.s.bereich = pk.bereich; if (pk.hj) n.s.hj = pk.hj;
  if (mitLineatur && AB.KLASSE_BLATT?.[n.s.klasse]) { Object.assign(n.s, AB.KLASSE_BLATT[n.s.klasse]); AB.setzeLinEigen(n.s); }
}
function vorlageDoc(i) {
  const v = AB.VORLAGEN?.[i];
  const n = ABSpeicher.leer(v ? v.name : "Arbeitsblatt " + (ABSpeicher.liste().length + 1));
  if (doc?.s?.klasse && !v) { n.s.klasse = doc.s.klasse; if (doc.s.bereich) n.s.bereich = doc.s.bereich; if (doc.s.hj) n.s.hj = doc.s.hj; if (AB.KLASSE_BLATT?.[n.s.klasse]) Object.assign(n.s, AB.KLASSE_BLATT[n.s.klasse]); }
  else klasseVorschlagen(n, !v);
  if (doc?.s?.fuerKl && !v) n.s.fuerKl = doc.s.fuerKl;
  if (v) { Object.assign(n.s, v.s || {}); n.s.titel = v.titel ?? v.name; n.bs = v.bs().map(x => { const bb = { ...neuerBaustein(x.typ), ...x }; if (B[x.typ].gen && !x.ohneGen) B[x.typ].gen(bb); return bb; }); }
  return n;
}
async function neuesBlatt(i) { const d = await ABSpeicher.neu(vorlageDoc(i)); wahl = null; location.hash = "#/arbeitsblatt/" + d.id; }

/* ---------- Ereignisse ---------- */
function binden() {
  $("#abKopf").onmousedown = e => { if (e.target.closest("[data-fmt]")) e.preventDefault(); };
  $("#abKopf").onchange = e => { if (e.target.id === "abBausteinGr") { const b = selBaustein(), v = parseFloat(e.target.value); if (!b || isNaN(v)) return; merken(); b.fs = Math.round(Math.max(6, Math.min(40, v)) / (doc.s.groesse || 15) * 1000) / 1000; if (Math.abs(b.fs - 1) < .001) delete b.fs; geaendert(true); } };
  $("#abKopf").onclick = e => {
    const b = e.target.closest("button, a"); if (!b) return;
    if (b.dataset.fmt) { if (!b.classList.contains("aus")) formatAnwenden(b.dataset.fmt); return; }
    if (b.dataset.reiter) { if (b.dataset.reiter === "datei") dateiZeigen("blaetter"); else reiterWechseln(b.dataset.reiter, true); return; }
    if (b.dataset.typ) { einfuegen(neuerBaustein(b.dataset.typ)); return; }
    if (b.dataset.band) { bandAktion(b.dataset.band, b); return; }
    switch (b.id) {
      case "abBlaetter": blaetterMenue(b); break;
      case "abDateiKnopf": dateiZeigen("menue"); break;
      case "abRueck": rueck(); break;
      case "abWuerfelAlle": alleWuerfeln(); break;
      case "abVor": vor(); break;
      case "abLoes": zeigeLoes = !zeigeLoes; leisteZustand(); zeichne(); break;
      case "abTeilen": teilen(); break;
      case "abSichern": sichern(); break;
      case "abBearbeiten": geteilt = false; location.hash = "#/arbeitsblatt/" + doc.id; break;
      case "abDruck": ausgabeMenue(b, drucken); break;
      case "abPdf": ausgabeMenue(b, art => exportieren("pdf", art)); break;
      case "abWord": ausgabeMenue(b, art => exportieren("word", art)); break;
      case "abSchliessen": window.abSchliessen(); break;
    }
  };
  $("#abFab")?.addEventListener("click", () => { bandAuf = false; bibUmschalten(); });
  $("#abDaumen")?.addEventListener("click", e => { const b = e.target.closest("[data-dm]"); if (b) daumenAktion(b.dataset.dm, b); });
  touchBinden();
  $("#abSchleier").onclick = () => { if (Date.now() - menueT < 500) return; bibAuf = false; eigAuf = false; layoutKlassen(); baueBand(); planeRender(); };
  // Handy: Tippen aufs Blatt klappt das Menüband wieder zu
  $("#abEditor").addEventListener("pointerdown", e => { if (bandAuf && !e.target.closest("#abDaumen")) { e.preventDefault(); e.stopPropagation(); bandAuf = false; layoutKlassen(); baueReiter(); } }, true);
  const seiten = $("#abSeiten");
  $("#abA4").onclick = e => {
    const z = e.target.closest("[data-z]"); if (z) { if (z.dataset.z === "echt") echtUmschalten(); else bandAktion("zoom:" + z.dataset.z, z); return; }
    const sp = e.target.closest("[data-sp]"); if (sp) $$(".ab-seite")[+sp.dataset.sp]?.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  $("#abA4").oncontextmenu = e => { if (!e.target.closest('[data-z="echt"]')) return; e.preventDefault(); kalibrieren(() => echtUmschalten(true)); };
  { let sa = 0; $("#abMitte").addEventListener("scroll", () => { if (!sa) sa = requestAnimationFrame(() => { sa = 0; seitenAktiv(); wzHalten(); }); }, { passive: true }); }
  // Zoomen ohne Leiste: Strg + Mausrad (auch Zwei-Finger-Zoom am Trackpad), Strg + Plus/Minus, Strg + 0 = Seitenbreite
  $("#abMitte").addEventListener("wheel", e => { if (!e.ctrlKey) return; e.preventDefault(); bandAktion("zoom:" + (e.deltaY < 0 ? "+" : "-")); }, { passive: false });
  document.addEventListener("keydown", e => { if (!(e.ctrlKey || e.metaKey) || !$("#abMitte")) return; const k = e.key === "+" || e.key === "=" ? "+" : e.key === "-" ? "-" : e.key === "0" ? "0" : null; if (!k) return; e.preventDefault(); bandAktion("zoom:" + k); });
  seiten.addEventListener("pointerdown", e => {
    if (geteilt) return;
    const wz = e.target.closest(".ab-bs-wz button");
    if (wz) return;
    const pl = e.target.closest(".ab-platz");
    if (pl) { e.preventDefault(); nachTipp(e, () => platzWaehlen(+pl.dataset.platz)); return; }
    if (platzZiel && !e.target.closest(".ab-bs")) nachTipp(e, () => { platzZiel = null; zeichne(); });
    const qp = e.target.closest(".ab-qrplatz");
    if (qp) { e.preventDefault(); e.stopPropagation(); const pl = symPlaetze().find(x => x.art === "qr" && x.b.id === qp.dataset.id); if (pl) symbolWahl(qp, pl); return; }
    const sg = e.target.closest(".ab-symgriff");
    if (sg) { symLoesen(e, sg); return; }
    const griff = e.target.closest(".ab-frei, .ab-ecke, .ab-rand, .ab-lgriff, .ab-sgriff, .ab-unten, .ab-oben");
    if (griff && finger(e)) {
      if (griffZeiger !== null) { e.preventDefault(); return; }
      // Doppeltipp auf Ecke oder Rand: wie der Doppelklick am PC
      const key = griff.matches(".ab-ecke, .ab-rand") ? griff.closest(".ab-bs")?.dataset.id + "|" + griff.className : "", jetzt = Date.now();
      if (key && griffTipp.el === key && jetzt - griffTipp.t < 380) { e.preventDefault(); griffTipp = { el: "", t: 0 }; griffZurueck(griff); return; }
      griffTipp = { el: key, t: jetzt }; griffZeiger = e.pointerId;
    }
    const fr = e.target.closest(".ab-frei");
    if (fr) { const f = doc.frei.find(x => x.id === fr.dataset.frei); if (wahlFrei !== f.id) { wahlFrei = f.id; wahl = null; zeigeEig(); $$(".ab-frei").forEach(el => el.classList.toggle("gewaehlt", el.dataset.frei === f.id)); $$(".ab-bs.gewaehlt").forEach(el => el.classList.remove("gewaehlt")); } freiZiehen(e, f, e.target.closest(".ab-griff") ? "groesse" : "ort"); return; }
    const ecke = e.target.closest(".ab-ecke");
    if (ecke) { eckeZiehen(e, ecke.closest(".ab-bs").dataset.id, ecke.dataset.ecke); return; }
    const rand = e.target.closest(".ab-rand");
    if (rand) { randZiehen(e, rand.closest(".ab-bs").dataset.id, rand.dataset.rand, rand.hasAttribute("data-oben")); return; }
    // Klick oben aufs Blatt (Rand über dem Kopf, auch wenn der Kopf aus ist): Kopf-Einstellungen
    if (e.target.closest(".ab-kopfrand") && e.button === 0) { e.preventDefault(); if (wahl !== "#kopf") { wahl = "#kopf"; wahlFrei = null; zeichne(); zeigeEig(); } return; }
    if (e.target.closest(".ab-kopfwahl")) { if (!e.target.closest(".ab-bs-wz")) { if (wahl !== "#kopf") { wahl = "#kopf"; wahlFrei = null; zeichne(); zeigeEig(); } if (document.activeElement?.closest?.("#abEig, #abBand")) document.activeElement.blur(); setTimeout(() => feldFokus("titel", true)); } return; }
    const spg = e.target.closest(".ab-sgriff"); if (spg && e.button === 0) { spaltenZiehen(e, spg); return; }
    const lg = e.target.closest(".ab-lgriff");
    if (lg) { linGriffZiehen(e, lg); return; }
    const unten = e.target.closest(".ab-unten, .ab-oben");
    if (unten) { untenZiehen(e, unten.closest(".ab-bs").dataset.id, unten.classList.contains("ab-oben") ? -1 : 1); return; }
    // leere Bildfläche antippen: Fenster zum Hochladen oder Auswählen (Ziehen bleibt Ziehen)
    const bwEl = e.button === 0 && document.elementsFromPoint(e.clientX, e.clientY).find(x => x.hasAttribute?.("data-bildwahl"));
    const bwB = bwEl && doc.bs.find(x => x.id === e.target.closest(".ab-bs")?.dataset.id);
    if (bwB) { if (wahl !== bwB.id) { wahl = bwB.id; wahlFrei = null; zeichne(); zeigeEig(); } const sx = e.clientX, sy = e.clientY, up = u => { document.removeEventListener("pointerup", up, true); if (Math.hypot(u.clientX - sx, u.clientY - sy) < 8) setTimeout(() => galerie(r => { merken(); Object.assign(bwB, r); geaendert(true); }, true, bwB), 0); }; document.addEventListener("pointerup", up, true); e.preventDefault(); return; }
    const bs = e.target.closest(".ab-bs");
    if (bs) {
      const id = bs.dataset.id, zEl = e.target.closest(".ab-zone"), zi = zEl ? +zEl.dataset.zi : -1, pt = { x: e.clientX, y: e.clientY };
      if ((e.shiftKey || e.ctrlKey || e.metaKey || mehrModus) && e.button === 0 && !bs.classList.contains("umbruch")) {
        e.preventDefault(); inlineZu(); elementZu(true);
        const z = zi >= 0 ? stueckMitZone(id, zi)?.z : null, tr = z && z.t !== "feld" ? null : textBei(id, pt.x, pt.y);
        mehrStart();
        if (wahl !== id || wahlFrei) { wahl = id; wahlFrei = null; zeichne(); zeigeEig(); }
        if (reiter !== "start" || kontextReiter) reiterWechseln("start");
        mehrUmschalten(id, tr ? tr.n : null); return;
      }
      if (e.button === 0) mehrAus();
      const klick = () => {
        // Klick aufs Blatt: Eingabefelder der Seitenleiste verlassen, damit Entf den Baustein löscht
        if (document.activeElement?.closest?.("#abEig, #abBand")) document.activeElement.blur();
        // Treffer bestimmen, bevor sich durch die Auswahl das Layout verschiebt
        const z = zi >= 0 ? stueckMitZone(id, zi)?.z : null;
        const tr = z && z.t !== "feld" ? null : textBei(id, pt.x, pt.y);
        const aufLin = !tr && (!z || z.t === "feld") && linTreffer(id, pt.x, pt.y);
        const erst = wahl !== id || wahlFrei;
        if (erst) { wahl = id; wahlFrei = null; zeichne(); zeigeEig(); }
        // Handy (neue Bedienung): der erste Tipp wählt nur aus und zoomt – bearbeitet wird beim zweiten, dann trifft man auch
        if (erst && tn() && istHandy()) return;
        if (erst && z?.zweit) return;   // Felder, die ein Klick ändert (Sudoku): der erste Klick wählt nur den Baustein aus
        // Textzonen (Anweisung, Texte) zuerst, sonst das angeklickte Wort bzw. die Zahl direkt bearbeiten
        if (z && z.t !== "feld") { textZiel = { id, zone: zi }; zoneOeffnen(id, zi, pt); return; }
        if (tr && selbstWahl && selbstWahl.id === id && tr.info.meta?.z) {
          const b = doc.bs.find(x => x.id === id), z = tr.info.meta.z, w = selbstWahl;
          if (b && z[0] === w.i) { selbstWahl = null; merken(); selbstVeraendern(b, b.items[w.i], selbstKey(b, z), w.schritt); geaendert(true); zeigeEig(); return; }
        }
        if (tr) { textZiel = { id, n: tr.n }; if (reiter === "start" && !kontextReiter) baueBand(); if (tr.info.sperre) gesperrt({ ...tr, el: null, id }); else elementDirekt(id, tr); return; }
        textZiel = null;
        // Klick auf Schreiblinien (in jedem Baustein): Lineatur direkt wechseln
        if (aufLin) { const b = doc.bs.find(x => x.id === id); if (b) { linPop(b, "lin", pt); return; } }
        if (zi >= 0) zoneOeffnen(id, zi, pt);
      };
      const bb = doc.bs.find(x => x.id === id);
      if ((bb?.typ === "text" || bb?.typ === "bild" || bb?.typ === "qr") && !bb.fest && !e.target.closest(".ab-bs-wz, .ab-griff, .ab-ecke, .ab-rand") && (tn() || e.pointerType !== "touch")) textFreiZiehen(e, id, klick);
      else if (B[bb?.typ]?.lasso && !finger(e) && !e.target.closest(".ab-bs-wz, .ab-griff, .ab-ecke, .ab-rand, .ab-zone.weg")) rahmenZiehen(e, klick);
      else ziehStart(e, { id, klick });
      return;
    }
    if (e.target.closest(".ab-seite") || e.target === seiten || e.target.id === "abMitte") rahmenZiehen(e, () => { mehrAus(); if (wahl || wahlFrei) { wahl = null; wahlFrei = null; zeichne(); zeigeEig(); } });
  });
  seiten.addEventListener("contextmenu", kontextMenue);
  $("#abEditor").addEventListener("transitionend", e => { if (e.target.id === "abEditor") { inlinePos(); elPos(); } });
  $("#abMitte").addEventListener("contextmenu", e => { if (e.target.closest(".ab-inline")) kontextMenue(e); });
  seiten.addEventListener("mousemove", zeigerPruefen);
  seiten.addEventListener("pointermove", linAktivSetzen); seiten.addEventListener("pointerdown", linAktivSetzen);
  seiten.addEventListener("click", e => {
    const kb = e.target.closest(".ab-kopfwahl .ab-bs-wz button");
    if (kb) { kopfAktion(kb.dataset.k); return; }
    const bt = e.target.closest(".ab-bs-wz button"); if (!bt) return;
    const id = bt.closest(".ab-bs").dataset.id, a = bt.dataset.a;
    if (a === "hoch") verschiebe(id, -1); else if (a === "runter") verschiebe(id, 1); else if (a === "kopie") dupliziere(id); else if (a === "weg") entferne(id);
    else if (a === "wuerfel") { const b = doc.bs.find(x => x.id === id); if (b) { merken(); wuerfeln(b); geaendert(true); } }
    else if (a === "einst") eigUmschalten(true);
    else if (a === "menue") { const r = bt.getBoundingClientRect(); menueFuer(id, r.left, r.bottom + 4); }
  });
  seiten.addEventListener("dblclick", e => {
    if (e.target.closest(".ab-rand, .ab-ecke")) { if (Date.now() - letzterTouch > 900) griffZurueck(e.target); return; }   // mit dem Finger zählt schon der Doppeltipp (pointerdown)
    const bs = e.target.closest(".ab-bs"); if (!bs) return;
    { const bb = doc.bs.find(x => x.id === bs.dataset.id); if (planerZiel(bb)?.[0] && !e.target.closest(".ab-zone.text, .ab-inline")) { planerFuer(bb); return; } }   // Doppelklick auf Wochenplan/Laufzettel/Stationskarten: Planer
    const f = $("#abEig .ab-ce, #abEig textarea, #abEig input[type=text]"); f?.focus(); if (f?.select) f.select(); else if (f) { const r = document.createRange(); r.selectNodeContents(f); getSelection().removeAllRanges(); getSelection().addRange(r); } });
  // auch neben den Seiten (graue Fläche) lässt sich ein Auswahlrechteck aufziehen
  $("#abMitte").addEventListener("pointerdown", e => { if (e.target.id === "abMitte") rahmenZiehen(e, () => { mehrAus(); if (wahl || wahlFrei) { wahl = null; wahlFrei = null; zeichne(); zeigeEig(); } }); });
  if (!tastenAn) { document.addEventListener("keydown", tasten, true); document.addEventListener("paste", ablagePaste); window.addEventListener("resize", groesse); tastenAn = true; }
}
/* Doppelklick bzw. Doppeltipp auf einen Griff: Rand = Breiten der Reihe wieder automatisch, Ecke = volle Größe */
function griffZurueck(ziel) {
  const rand = ziel.closest(".ab-rand");
  if (rand) { const id = rand.closest(".ab-bs")?.dataset.id, reihe = id ? reiheVon(id) : []; if (reihe.length > 1) { merken(); reihe.forEach(x => { const b = doc.bs.find(y => y.id === x); if (b) { b.bfAuto = true; delete b.sk; } }); geaendert(true); meldung("Breiten passen sich wieder automatisch an"); } return true; }
  const ecke = ziel.closest(".ab-ecke"); if (!ecke) return false;
  const b = doc.bs.find(x => x.id === ecke.closest(".ab-bs").dataset.id);
  if (b && (b.sk || bruch(b) < .999)) { merken(); delete b.sk; delete b.bf; delete b.pos; b.br = "1"; geaendert(true); }
  return true;
}
/* Kopfzeile erscheint nur, wenn die Maus an den oberen Rand geht */
function kopfAktion(a, schritt = 1) {
  merken(a !== "linie");
  const s = doc.s;
  if (a === "linie") s.kopfLinie = s.kopfLinie === false;
  else if (a === "weg") { s.kopfAn = false; wahl = null; meldung("Kopf ausgeblendet – unter Blatt → Kopf wieder einschalten"); }
  else s.kopfAbstand = Math.max(0, Math.min(60, (+s.kopfAbstand || 0) + (a === "runter" ? schritt : -schritt)));
  geaendert(true);
}
let zwischen = [];
/* Strg+C / Strg+X: Bausteine zusätzlich als Bild (PNG, durchsichtiger Hintergrund) in die Zwischenablage – zum Einfügen in Word, PowerPoint usw. */
let eigenesBild = null; // Maße des eigenen Bausteinbilds in der Zwischenablage, "offen" solange es entsteht, "fehlt" wenn es nicht hineinkam
function kopiereAlsBild(liste) {
  eigenesBild = "fehlt";
  if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined" || !liste.length) return;
  eigenesBild = "offen";
  const bild = (async () => {
    await app.ladeSkript("js/blatt/export.js");
    const L = layout(doc, { loes: false }), c0 = AB.ctxBasis(doc, false), teile = [];
    for (const b of liste) {
      if (!AB.B[b.typ] || AB.B[b.typ].umbruch) continue;
      const st = L.seiten.flatMap(p => p.stuecke).find(x => x.b?.id === b.id), w = st?.w || L.cw;
      const r = AB.rendere(b, AB.ctxBaustein(c0, b, w), 0);
      if (r?.h) teile.push({ svg: r.svg, w, h: r.h });
    }
    if (!teile.length) throw new Error("kein Bild");
    return AB.bausteinPng(teile);
  })();
  navigator.clipboard.write([new ClipboardItem({ "image/png": bild })])
    .then(() => bild).then(bl => createImageBitmap(bl)).then(bm => { eigenesBild = { w: bm.width, h: bm.height }; bm.close?.(); })
    .catch(e => { eigenesBild = "fehlt"; console.warn("Bild-Kopie", e); });
}

/* ---------- Einfügen von außen (Strg+V, Rechtsklick): Text als Textbaustein in der Schrift des Blatts, Bilder als Bildbaustein ---------- */
const htmlText = h => { const d = new DOMParser().parseFromString(h, "text/html"); return d.body?.textContent || ""; };
function ablageVonEvent(dt) {
  const bild = [...dt.items || []].find(i => i.kind === "file" && i.type.startsWith("image/"))?.getAsFile() || [...dt.files || []].find(f => f.type.startsWith("image/")) || null;
  return { text: dt.getData("text/plain") || "", html: dt.getData("text/html") || "", bild };
}
/* von einer Webseite kopiertes Bild: der Browser legt meist die Adresse des Bilds dazu */
function ablageAdresse(html) {
  if (!html) return ""; const s = new DOMParser().parseFromString(html, "text/html").querySelector("img[src]")?.getAttribute("src") || "";
  return /^https?:\/\//i.test(s) && s.length < 2000 ? s : "";
}
async function ablageLesen() {
  const a = { text: "", html: "", bild: null };
  for (const it of await navigator.clipboard.read()) for (const t of it.types) {
    if (t.startsWith("image/") && !a.bild) a.bild = await it.getType(t);
    else if (t === "text/plain" && !a.text) a.text = await (await it.getType(t)).text();
    else if (t === "text/html" && !a.html) a.html = await (await it.getType(t)).text();
  }
  return a;
}
/* was liegt in der Zwischenablage? Word & Co. legen zu Text oft zusätzlich ein Bild ab – dann zählt der Text */
function ablageArt(a) {
  const nurBild = a.html && /<img/i.test(a.html) && !htmlText(a.html).trim();
  if (a.bild && (!a.text.trim() || nurBild)) return "bild";
  if (a.text.trim()) return "text";
  return a.bild ? "bild" : "";
}
/* liegen noch die eigenen kopierten Bausteine in der Zwischenablage (dort nur als Bild)? */
async function ablageEigen(a) {
  if (!zwischen.length) return false;
  if (eigenesBild === "offen" || eigenesBild === "fehlt") return true;
  if (!a.bild && !a.text.trim()) return true;
  if (!a.bild || a.text.trim() || !eigenesBild) return false;
  try { const bm = await createImageBitmap(a.bild); const gleich = bm.width === eigenesBild.w && bm.height === eigenesBild.h; bm.close?.(); return gleich; } catch { return false; }
}
/* Text aus PDFs hat harte Zeilenumbrüche mitten im Absatz: dort zusammenfügen, Gedichte, Listen und kurze Zeilen bleiben */
function ablageTextOrdnen(t) {
  t = t.replace(/\r\n?/g, "\n").replace(/\u00a0/g, " ").replace(/\t+/g, " ").replace(/[ \f\v]+$/gm, "").replace(/^\n+|\s+$/g, "").replace(/\n{3,}/g, "\n\n");
  return t.split("\n\n").map(abs => {
    const z = abs.split("\n"); if (z.length < 3) return abs;
    const max = Math.max(...z.map(x => x.length)), voll = z.slice(0, -1).filter(x => x.length >= max * .6).length;
    if (max < 45 || voll < (z.length - 1) * .75 || z.some(x => /^\s*([•\-–·*]|\d+[.)])\s/.test(x))) return abs;
    return z.reduce((s, x) => !s ? x.trim() : /[a-zäöüß]-$/.test(s) && /^[a-zäöüß]/.test(x.trim()) ? s.slice(0, -1) + x.trim() : s + " " + x.trim(), "");
  }).join("\n\n");
}
/* Auszeichnungszeichen des Blatts (**, *, __, ==) sollen als Zeichen stehen bleiben */
const ablageMaskieren = t => t.replace(/\\/g, "\\\\").replace(/\*/g, "\\*").replace(/__/g, "\\_\\_").replace(/==/g, "\\=\\=");
const blobUrl = bl => new Promise((ok, nein) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.onerror = nein; fr.readAsDataURL(bl); });
/* Bild in voller Auflösung behalten; nur riesige (über 3000 px) verkleinern, große Fotos ohne Transparenz als JPEG (Qualität 95) */
async function ablageBild(bl) {
  const bm = await createImageBitmap(bl), w0 = bm.width, h0 = bm.height, s = Math.min(1, 3000 / Math.max(w0, h0));
  let src;
  if (s === 1 && (bl.size < 2e6 || bl.type === "image/jpeg")) src = await blobUrl(bl);
  else {
    const c = document.createElement("canvas"); c.width = Math.round(w0 * s); c.height = Math.round(h0 * s);
    const g = c.getContext("2d"); g.drawImage(bm, 0, 0, c.width, c.height);
    let durchsichtig = bl.type === "image/gif";
    if (bl.type === "image/png" || bl.type === "image/webp") { const px = g.getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < px.length; i += 4) if (px[i] < 255) { durchsichtig = true; break; } }
    src = durchsichtig ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", .95);
  }
  bm.close?.();
  return { src, ratio: h0 / w0, px: w0 };
}
/* Breite beim Einfügen: knapp unter Seitenbreite, hohe Bilder so, dass sie gut auf die Seite passen; kleine Bilder nicht über 120 dpi aufblasen */
function ablageBreite(ratio, px) {
  const s = doc.s, M = AB.masse(s), cw = M.W - 2 * (s.rand ?? 14), hoch = M.H - 2 * (s.rand ?? 14) - 40;
  const mm = Math.min(cw * .9, hoch * .8 / ratio, px / 120 * 25.4);
  return Math.max(10, Math.min(100, Math.round(mm / cw * 100)));
}
async function ablageEinfuegen(a, o = {}) {
  const art = o.art || ablageArt(a);
  if (!o.art && await ablageEigen(a)) { bausteineEinfuegen(o.index); return; }
  if (o.index != null) { wahl = null; }
  const ziel = selBaustein();
  if (art === "text") {
    const t = ablageMaskieren(ablageTextOrdnen(a.text || htmlText(a.html)));
    if (!t.trim()) return meldung("Kein Text in der Zwischenablage");
    if (ziel?.typ === "text" && !String(ziel.text || "").trim() && !ziel.fest) { merken(); ziel.text = t; geaendert(true); zeigeEig(); return; }
    const b = neuerBaustein("text"); b.text = t; einfuegen(b, o.index); zeigeEig();
  } else if (art === "bild") {
    if (!a.bild) return meldung("Kein Bild in der Zwischenablage");
    let r; try { r = await ablageBild(a.bild); } catch (e) { console.error(e); return meldung("Bild lässt sich nicht einfügen"); }
    const breite = ablageBreite(r.ratio, r.px), blatt = doc.id;
    const bq = await ABQuelle.frage({ src: r.src, u: ablageAdresse(a.html) }) || undefined;
    if (doc?.id !== blatt) return;   // inzwischen ein anderes Blatt offen
    if (ziel?.typ === "bild" && !ziel.src && !ziel.fest) { merken(); Object.assign(ziel, { src: r.src, ratio: r.ratio, breite, bq }); geaendert(true); zeigeEig(); return; }
    const b = neuerBaustein("bild"); Object.assign(b, { src: r.src, ratio: r.ratio, breite, align: "mitte", bq }); einfuegen(b, o.index); zeigeEig();
  } else if (zwischen.length) bausteineEinfuegen(o.index);
  else meldung("Die Zwischenablage ist leer");
}
function bausteineEinfuegen(index) {
  const ids = mehrWas() ? doc.bs.filter(b => mehr.bs.has(b.id) || mehr.it?.has(b.id)).map(b => b.id) : wahl ? [wahl] : [];
  let i = index ?? (ids.length ? Math.max(...ids.map(idx)) + 1 : doc.bs.length);
  mehr = null; // danach ist nur das Eingefügte gewählt
  zwischen.forEach(j => { const b = JSON.parse(j); b.id = uid(); delete b.ref; versetzt(b); einfuegen(b, i++); });
}
function ablagePaste(e) {
  if (!$("#abEditor") || geteilt || dateiSeite) return;
  if ($(".ab-bro-bg") || $(".ds") || $(".pv") || $(".overlay:not([hidden])")) return;
  if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
  e.preventDefault();
  ablageEinfuegen(ablageVonEvent(e.clipboardData));
}
/* Stelle unter dem Mauszeiger: hinter den letzten Baustein, der dort darüber beginnt */
function einfuegeStelle(seiteEl, cy) {
  const p = L.seiten[+seiteEl.dataset.seite]; if (!p) return doc.bs.length;
  const ymm = (cy - seiteEl.getBoundingClientRect().top) / k;
  const st = p.stuecke.filter(x => !x.umbruch && !x.frei);
  const davor = st.filter(x => x.y <= ymm).pop();
  if (davor) return idx(davor.b.id) + 1;
  return st.length ? idx(st[0].b.id) : (p.stuecke.find(x => x.umbruch) ? idx(p.stuecke.find(x => x.umbruch).b.id) : doc.bs.length);
}
/* Einfüge-Einträge im Rechtsklick-Menü; ist das Lesen schon erlaubt, nur die passenden mit kurzer Vorschau */
function ablageMenueHtml(a) {
  const vs = x => `<small class="vs">${esc(x)}</small>`;
  const t = a ? ablageTextOrdnen(a.text || "").replace(/\s+/g, " ").trim() : "";
  const art = a ? ablageArt(a) : "";
  const eigen = a?._eigen;
  let h = `<button data-ab="auto">${IC.einfuegen}<span>Einfügen${a && !eigen && art === "bild" ? vs("Bild") : a && !eigen && art === "text" ? vs(t.length > 34 ? t.slice(0, 33) + "…" : t) : eigen ? vs(zwischen.length === 1 ? "Kopierter Baustein" : zwischen.length + " kopierte Bausteine") : ""}</span><kbd>Strg+V</kbd></button>`;
  if (!a || (a.text.trim() && a.bild)) h += `<button data-ab="text">${IC.text}<span>Nur Text einfügen</span></button><button data-ab="bild">${IC.bild}<span>Als Bild einfügen</span></button>`;
  if (zwischen.length && !eigen) h += `<button data-ab="eigen">${IC.kopie}<span>Kopierte Bausteine einfügen</span></button>`;
  return h;
}
async function ablageVorab() {
  try { const p = await navigator.permissions?.query({ name: "clipboard-read" }); if (p?.state !== "granted") return null; const a = await ablageLesen(); a._eigen = await ablageEigen(a); return a; } catch { return null; }
}
async function ablageAusMenue(wie, index) {
  if (wie === "eigen") return bausteineEinfuegen(index);
  let a; try { a = await ablageLesen(); } catch { return meldung("Mit Strg+V einfügen"); }
  ablageEinfuegen(a, { index, art: wie === "auto" ? null : wie });
}
async function einfuegeMenue(ev, seiteEl) {
  ev.preventDefault();
  const x = ev.clientX, y = ev.clientY, index = einfuegeStelle(seiteEl, y);
  const a = await ablageVorab();
  $(".ab-pop")?.remove(); bandPop?.zu();
  const pop = document.createElement("div"); pop.className = "ab-pop ab-kmenue";
  pop.innerHTML = `<div class="ab-km-liste">${ablageMenueHtml(a)}</div>`;
  document.body.appendChild(pop);
  pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, x)) + "px";
  pop.style.top = Math.max(8, Math.min(innerHeight - pop.offsetHeight - 8, y)) + "px";
  const zu = () => { pop.remove(); document.removeEventListener("pointerdown", aussen, true); document.removeEventListener("keydown", taste, true); };
  const aussen = e => { if (!pop.contains(e.target)) zu(); };
  const taste = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); zu(); } };
  setTimeout(() => { document.addEventListener("pointerdown", aussen, true); document.addEventListener("keydown", taste, true); });
  pop.onclick = e => { const w = e.target.closest("[data-ab]")?.dataset.ab; if (!w) return; zu(); ablageAusMenue(w, index); };
}
function tasten(e) {
  if (!$("#abEditor")) return;
  if (e.key === "Escape" && $(".ab-pop")) return; // Aufklappfenster schließen sich selbst
  if (e.key === "Escape" && ansicht && $("#abEig .am-ansicht")) { e.preventDefault(); e.stopImmediatePropagation(); ansichtZu(); return; } // erst die Auswahl im Menü, dann das Menü
  if ($(".ab-bro-bg") || $(".ds") || $(".pv")) return; // Baustein-Browser, Designer und Vollbild-Planer haben eigene Tasten
  if ($(".overlay:not([hidden])") && !e.target.closest?.(".ab-galerie")) return;
  const imFeld = e.target.matches?.("input, textarea, select, [contenteditable]");
  const strg = e.ctrlKey || e.metaKey;
  if (strg && e.key.toLowerCase() === "p") { e.preventDefault(); e.stopImmediatePropagation(); drucken("blatt"); return; }
  if (geteilt) return;
  if (dateiSeite === "blaetter" && blaetterTaste?.(e)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
  if (dateiSeite && e.key === "Escape" && window.LP_ZURUECK?.aktiv && /^#\/arbeitsblatt\/(alle|neu)/.test(location.hash)) return; // Zurück auf „Meine Blätter“: die Übersicht ist die Seite, also dorthin, wo man herkam
  if (dateiSeite) { if (e.key === "Escape" && !imFeld) { e.preventDefault(); e.stopImmediatePropagation(); dateiZu(); } return; }
  if (strg && !imFeld && (e.key.toLowerCase() === "z" && !e.shiftKey)) { e.preventDefault(); e.stopImmediatePropagation(); rueck(); return; }
  if (strg && !imFeld && (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey))) { e.preventDefault(); e.stopImmediatePropagation(); vor(); return; }
  if (e.key === "Escape") { if (imFeld) { e.target.blur(); e.stopImmediatePropagation(); return; } if (platzZiel) { e.stopImmediatePropagation(); platzZiel = null; zeichne(); return; } if (mehr) { e.stopImmediatePropagation(); mehrAus(); return; } if (wahl || wahlFrei) { e.stopImmediatePropagation(); wahl = null; wahlFrei = null; zeichne(); zeigeEig(); } return; }
  if (imFeld) return;
  if ((e.key === "<" || e.key === ">") && !strg) { e.preventDefault(); e.stopImmediatePropagation(); bibUmschalten(); return; }
  if (wahl === "#kopf") {
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); e.stopImmediatePropagation(); kopfAktion("weg"); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); e.stopImmediatePropagation(); kopfAktion(e.key === "ArrowDown" ? "runter" : "hoch", e.shiftKey ? 5 : 1); return; }
  }
  if (strg && e.key.toLowerCase() === "a" && !e.altKey) { e.preventDefault(); e.stopImmediatePropagation(); allesMarkieren(); return; }
  if (e.key === "Enter" && !strg && !e.altKey && wahl && !mehrWas()) { const sb = doc.bs.find(x => x.id === wahl); if (sb?.eigen && B[sb.typ]?.selbst) { e.preventDefault(); e.stopImmediatePropagation(); selbstFertig(sb); return; } }
  if ((e.key === "Delete" || e.key === "Backspace") && mehrWas()) { e.preventDefault(); e.stopImmediatePropagation(); entferneMehr(); return; }
  if ((e.key === "Delete" || e.key === "Backspace") && (wahl || wahlFrei)) { e.preventDefault(); e.stopImmediatePropagation(); if (wahl) entferne(wahl); else { merken(); doc.frei = doc.frei.filter(x => x.id !== wahlFrei); wahlFrei = null; geaendert(true); } return; }
  if (strg && !e.altKey && { b: 1, i: 1, u: 1 }[e.key.toLowerCase()] && formatZiele()) { e.preventDefault(); e.stopImmediatePropagation(); formatAnwenden(e.key.toLowerCase()); return; }
  if (strg && !e.altKey && "cxv".includes(e.key.toLowerCase()) && e.key.length === 1) {
    const k = e.key.toLowerCase();
    const ids = mehrWas() ? doc.bs.filter(b => mehr.bs.has(b.id) || mehr.it?.has(b.id)).map(b => b.id) : wahl ? [wahl] : [];
    if (k === "v") return; // Einfügen übernimmt das paste-Ereignis (ablagePaste): eigene Bausteine, Text oder Bild von außen
    if (!ids.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    // einzelne Aufgaben: als Baustein nur mit diesen Aufgaben
    zwischen = ids.map(id => { const b = doc.bs[idx(id)], s = !mehr?.bs.has(id) && mehr?.it?.get(id); return JSON.stringify(s ? nurAufgaben(b, s) : b); });
    if (k === "c" || k === "x") kopiereAlsBild(zwischen.map(j => JSON.parse(j)));
    if (k === "x") { if (mehrWas()) entferneMehr(); else entferne(ids[0]); }
    return;
  }
  if (!strg && !e.altKey && e.key.toLowerCase() === "r") {
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.shiftKey) { alleWuerfeln(); return; }
    if (mehrWas()) { alleWuerfeln(new Set(mehr.bs), new Map(mehrTeile())); return; }
    const b = selBaustein(); if (b && kannWuerfeln(b)) { merken(); wuerfeln(b); geaendert(true); } return;
  }
  if (e.key === "Tab" && !strg && !e.altKey && doc.bs.length) {
    e.preventDefault(); e.stopImmediatePropagation();
    const i = idx(wahl), n = doc.bs.length, d = e.shiftKey ? -1 : 1;
    const j = i < 0 ? (d > 0 ? 0 : n - 1) : (i + d + n) % n;
    mehrAus(); wahl = doc.bs[j].id; wahlFrei = null; zeichne(); zeigeEig();
    $(`.ab-bs[data-id="${wahl}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); return;
  }
  if (strg && e.key.toLowerCase() === "d" && wahl) { e.preventDefault(); e.stopImmediatePropagation(); dupliziere(wahl); return; }
  { const fb = selBaustein(); if (fb?.frei && !fb.fest && !strg && !e.altKey && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && !mehrWas()) {
    e.preventDefault(); e.stopImmediatePropagation();
    const d = e.shiftKey ? 5 : 1, dx = e.key === "ArrowLeft" ? -d : e.key === "ArrowRight" ? d : 0, dy = e.key === "ArrowUp" ? -d : e.key === "ArrowDown" ? d : 0;
    if (!e.repeat) merken();
    fb.frei = { ...fb.frei, x: Math.round((+fb.frei.x + dx) * 100) / 100, y: Math.round(Math.max(0, +fb.frei.y + dy) * 100) / 100 }; geaendert(false); return;
  } }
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

/* ---------- Datei: Meine Blätter, Neu, Informationen, Exportieren, Drucken ---------- */
const FACH = { mathe: "Mathematik", deutsch: "Deutsch", sache: "Sachunterricht" };
function fachVon(d) {
  const n = {}; for (const b of d.bs || []) { const k = B[b.typ]?.kat; if (FACH[k]) n[k] = (n[k] || 0) + 1; }
  const ks = Object.keys(n); return !ks.length ? "" : ks.length === 1 ? ks[0] : "gemischt";
}
const vorschauCache = new Map();
function vorschau(d, key = d.id + ":" + (d.geaendert || 0)) {
  if (vorschauCache.has(key)) return vorschauCache.get(key);
  let svg = "";
  try { const Lx = layout(d, { loes: false }); svg = Lx.seiten.length ? seiteSvg(Lx, Lx.seiten[0], d, { id: "v" + key.replace(/\W/g, "") }) : ""; } catch (e) { console.error(e); }
  vorschauCache.set(key, svg); return svg;
}
function dateiZeigen(seite) {
  bandPop?.zu(); inlineZu();
  dateiSeite = seite;
  const box = $("#abDatei"); if (!box) return;
  box.hidden = false;
  const handy = istHandy();
  if (!handy && seite === "menue") seite = dateiSeite = "blaetter";
  const TITEL = { blaetter: "Meine Blätter", bausteine: "Bausteine", neu: "Neu", info: "Informationen", export: "Exportieren", drucken: "Drucken" };
  const p = (v, ic, n) => `<button data-dseite="${v}" class="${seite === v ? "an" : ""}">${ic}<span>${n}</span>${handy ? IC.rechts : ""}</button>`;
  const ak = (v, ic, n) => `<button data-daktion="${v}">${ic}<span>${n}</span></button>`;
  box.classList.toggle("menue", handy && seite === "menue");
  if (handy && seite !== "menue") {
    box.innerHTML = `<div class="ab-datei-leiste"><button data-dseite="menue" aria-label="Zurück">${IC.links}</button><b>${TITEL[seite] || ""}</b><button data-daktion="zu" aria-label="Schließen">${IC.zu}</button></div><div class="ab-datei-inhalt" id="abDateiInhalt"></div>`;
  } else box.innerHTML = `<nav class="ab-datei-nav">${handy ? `<div class="ab-datei-leiste"><span></span><b>Datei</b><button data-daktion="zu" aria-label="Schließen">${IC.zu}</button></div>` : `<button class="ab-datei-zurueck" data-daktion="zu">${IC.links}Zurück</button>`}
    ${p("blaetter", IC.ordner, "Meine Blätter")}${geteilt || document.body.matches(".nur-ab, .nur-planung") ? "" : ak("fertige", IC.vorlage, "Fertige Blätter")}${p("bausteine", IC.kategorie, "Bausteine")}${p("neu", IC.plus, "Neu")}${p("info", IC.info, "Informationen")}<span class="ab-datei-trenn"></span>
    ${ak("laden", IC.laden, "Datei laden")}${ak("sichern", IC.sichern, "Als Datei sichern")}${ak("teilen", IC.teilen, "Link teilen")}${ak("vorlage", IC.vorlage, "Als Vorlage speichern")}<span class="ab-datei-trenn"></span>
    ${p("export", IC.pdf, "Exportieren")}${p("drucken", IC.druck, "Drucken")}</nav>${handy ? "" : `<div class="ab-datei-inhalt" id="abDateiInhalt"></div>`}`;
  box.onclick = e => {
    const b = e.target.closest("[data-dseite], [data-daktion]"); if (!b) return;
    if (b.dataset.dseite) return dateiZeigen(b.dataset.dseite);
    const a = b.dataset.daktion;
    if (a === "zu") dateiZu(); else if (a === "fertige") location.hash = "#/blaetter"; else if (a === "laden") laden(); else if (a === "sichern") sichern(); else if (a === "teilen") teilen(); else if (a === "vorlage") blattAlsVorlage().then(() => { if (dateiSeite === "neu") dateiZeigen("neu"); });
  };
  const inh = $("#abDateiInhalt"); if (!inh) return;
  if (seite === "blaetter") browserIn(inh);
  else if (seite === "bausteine") bausteineIn(inh);
  else if (seite === "neu") neuIn(inh);
  else if (seite === "info") infoIn(inh);
  else if (seite === "export" || seite === "drucken") ausgabeIn(inh, seite);
}
function dateiZu() {
  dateiSeite = null; bAuswahl.clear();
  const box = $("#abDatei"); if (box) { box.hidden = true; box.innerHTML = ""; }
  if (/^#\/arbeitsblatt\/(alle|neu)/.test(location.hash)) { history.replaceState(null, "", "#/arbeitsblatt/" + doc.id); doc.geoeffnet = Date.now(); ABSpeicher.speichere(doc); }
  baueKopf(); zeigeEig(); planeRender();
}
/* Blätter löschen: eigene Rückfrage, danach lässt sich alles zurückholen. false = abgebrochen, sonst { war: offenes Blatt war dabei } */
async function blaetterLoeschen(ids) {
  const weg = ids.map(id => ABSpeicher.holen(id)).filter(Boolean); if (!weg.length) return false;
  const name = weg[0].name || "Arbeitsblatt", eins = weg.length === 1;
  if (!await ABFrage.frage({ titel: eins ? "Blatt löschen?" : weg.length + " Blätter löschen?", text: eins ? name : "", merkbar: true })) return false;
  const vorher = new Set(ABSpeicher.liste().map(d => d.id)), offen = doc.id, war = weg.some(d => d.id === offen);
  const kopien = weg.map(d => JSON.parse(JSON.stringify(d)));
  const imKorb = []; for (const d of weg) { const k = await Papierkorb.hinein("blatt", d.name, { e: d }); if (!k) return false; imKorb.push(k); }
  for (const d of weg) await ABSpeicher.loesche(d.id);
  ABFrage.rueckgaengig(eins ? `„${name}“ gelöscht` : `${weg.length} Blätter gelöscht`, async () => {
    for (const d of kopien) await ABSpeicher.zurueck(d);
    Papierkorb.vergessen(imKorb);
    // das leere Ersatzblatt (wenn alles gelöscht war) wieder entfernen
    for (const d of [...ABSpeicher.liste()]) if (!vorher.has(d.id) && !kopien.some(k => k.id === d.id) && !d.bs.length && !d.frei?.length) await ABSpeicher.loesche(d.id);
    if (war) { ABSpeicher.setze(offen); location.hash = "#/arbeitsblatt/" + (dateiSeite ? "alle/" + Date.now() : offen); }
    else if (dateiSeite) dateiZeigen(dateiSeite);
  });
  return { war };
}
/* Vorlagen, eigene Formate und eigene Bausteine */
async function eigenesWeg(e, titel, danach) {
  if (!await ABFrage.frage({ titel, text: e.name || "", merkbar: true })) return;
  const kopie = JSON.parse(JSON.stringify(e));
  const korb = await Papierkorb.hinein(e.art === "blatt" ? "vorlage" : "eigen", e.name, { e }); if (!korb) return;
  await ABSpeicher.eigenesLoeschen(e.id); danach();
  ABFrage.rueckgaengig(`„${e.name || "Ohne Namen"}“ gelöscht`, async () => { await ABSpeicher.eigenesSpeichern(kopie); Papierkorb.vergessen(korb); danach(); });
}
addEventListener("papierkorb-geholt", () => { if (dateiSeite) dateiZeigen(dateiSeite); });
const bAuswahl = new Set();
let blaetterTaste = null; // Tasten in „Meine Blätter“ (Strg+A, Entf, Esc)
let bAnsicht = lsGet("abAlle", { sort: "geaendert", klasse: "", fach: "", q: "" });
function browserIn(h) {
  const docs = ABSpeicher.liste();
  const seg = (k, o) => istSchmal() ? `<select data-filterwahl="${k}">${o.map(([v, n]) => `<option value="${esc(v)}" ${(bAnsicht[k] || "") === v ? "selected" : ""}>${/^\d$/.test(n) ? "Klasse " + n : n === "Alle Klassen" ? "Klasse" : n === "Alle Fächer" ? "Fach" : n}</option>`).join("")}</select>`
    : `<div class="ab-seg klein" data-filter="${k}">${o.map(([v, n]) => `<button data-v="${v}" class="${(bAnsicht[k] || "") === v ? "an" : ""}">${n}</button>`).join("")}</div>`;
  h.innerHTML = `<h2>Meine Blätter</h2><div class="ab-alle-leiste mit-korb">
      <div class="ab-bib-suche">${IC.suche}<input type="search" id="abAlleSuche" placeholder="Blätter suchen" value="${esc(bAnsicht.q || "")}"></div>
      ${seg("klasse", [["", "Alle Klassen"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]])}
      ${seg("fach", [["", "Alle Fächer"], ["mathe", "Mathe"], ["deutsch", "Deutsch"], ["sache", "Sache"], ["gemischt", "Gemischt"]])}
      <select id="abAlleSort"><option value="geaendert">${istSchmal() ? "Zuletzt" : "Zuletzt bearbeitet"}</option><option value="erstellt">${istSchmal() ? "Neueste" : "Neueste zuerst"}</option><option value="name">Name</option><option value="klasse">${istSchmal() ? "Klasse" : "Klassenstufe"}</option></select>
      <button class="ab-ik" id="abKorb" data-tip="Papierkorb" aria-label="Papierkorb">${IC.muell}</button>
    </div><div id="abAlleListe"></div>`;
  $("#abAlleSort").value = bAnsicht.sort; $("#abKorb").onclick = () => Papierkorb.auf();
  const liste = () => {
    const q = (bAnsicht.q || "").toLowerCase();
    let ds = docs.filter(d => (!bAnsicht.klasse || String(d.s.klasse || (AB.planGruppeDoc?.(d)?.kl || "").match(/^\d/)?.[0] || "") === bAnsicht.klasse) && (!bAnsicht.fach || fachVon(d) === bAnsicht.fach)
      && (!q || [d.name, d.s.titel, d.s.ordner, ...(d.bs || []).map(b => B[b.typ]?.name)].join(" ").toLowerCase().includes(q)));
    const sort = { geaendert: (a, b) => (b.geaendert || 0) - (a.geaendert || 0), erstellt: (a, b) => (b.erstellt || 0) - (a.erstellt || 0), name: (a, b) => (a.name || "").localeCompare(b.name || "", "de"), klasse: (a, b) => (+a.s.klasse || 9) - (+b.s.klasse || 9) || (a.name || "").localeCompare(b.name || "", "de") }[bAnsicht.sort] || (() => 0);
    ds.sort(sort);
    // nach Ordnern gruppieren; Blätter ohne Ordner zuletzt
    const gruppen = new Map(); for (const d of ds) { const o = (d.s.ordner || "").trim(); if (!gruppen.has(o)) gruppen.set(o, []); gruppen.get(o).push(d); }
    const namen = [...gruppen.keys()].sort((a, b) => !a ? 1 : !b ? -1 : a.localeCompare(b, "de"));
    reihe = namen.flatMap(n => gruppen.get(n).map(d => d.id));
    for (const id of bAuswahl) if (!reihe.includes(id)) bAuswahl.delete(id); // Ausgefiltertes ist nicht mehr markiert
    const karte = d => { const f = fachVon(d); return `<div class="ab-karte ${d.id === doc.id ? "offen" : ""} ${bAuswahl.has(d.id) ? "gewaehlt" : ""}" data-id="${esc(d.id)}"><div class="ab-karte-bild" data-vorschau="${esc(d.id)}"></div>
      <div class="ab-karte-text"><b>${esc(d.name || "Arbeitsblatt")}</b><span>${[AB.planGruppeDoc?.(d)?.text || (d.s.klasse ? "Klasse " + (d.s.bereich || d.s.klasse) + (d.s.hj ? ", " + d.s.hj + ". Hj" : "") : ""), FACH[f] || (f === "gemischt" ? "Gemischt" : ""), datum(d.geaendert)].filter(Boolean).map(esc).join(" · ")}</span></div>
      <div class="ab-karte-wz"><button class="ab-ik klein" data-a="kopie" data-tip="Duplizieren">${IC.kopie}</button><button class="ab-ik klein" data-a="weg" data-tip="Löschen">${IC.muell}</button></div></div>`; };
    $("#abAlleListe").innerHTML = ds.length ? namen.map(n => `${gruppen.size > 1 || n ? `<h3 class="ab-alle-ordner">${esc(n || "Ohne Ordner")}<small>${gruppen.get(n).length}</small></h3>` : ""}<div class="ab-alle-raster">${gruppen.get(n).map(karte).join("")}</div>`).join("")
      : `<div class="ab-alle-leer">Keine Blätter gefunden.</div>`;
    if (ABFrage.ohne()) { const w = document.createElement("button"); w.className = "ab-wieder-fragen"; w.textContent = "Vor dem Löschen wieder fragen"; w.onclick = () => { ABFrage.setzeOhne(false); w.remove(); }; $("#abAlleListe").appendChild(w); }
    // Vorschauen erst zeichnen, wenn sie sichtbar werden
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const d = ABSpeicher.holen(e.target.dataset.vorschau); if (d) { migrieren(d); e.target.innerHTML = vorschau(d); } }), { root: h, rootMargin: "200px" });
    $$("[data-vorschau]", h).forEach(el => io.observe(el));
    auswahlLeiste();
  };
  /* Mehrfachauswahl wie im Explorer: Strg/⌘ einzeln, Umschalt einen Bereich, Strg+A alle */
  let reihe = [], anker = null;
  const markiere = () => { $$(".ab-karte[data-id]", h).forEach(x => x.classList.toggle("gewaehlt", bAuswahl.has(x.dataset.id))); auswahlLeiste(); };
  const wahlAktion = async w => {
    if (w === "zu") { bAuswahl.clear(); markiere(); return; }
    const ids = reihe.filter(id => bAuswahl.has(id));
    if (w === "weg") {
      const r = await blaetterLoeschen(ids); if (!r) return; bAuswahl.clear();
      if (r.war) location.hash = "#/arbeitsblatt/alle/" + Date.now(); else browserIn(h); return;
    }
    if (w === "kopie") { for (const id of ids) { const d = ABSpeicher.holen(id); if (!d) continue; const n = JSON.parse(JSON.stringify(d)); n.name = (d.name || "Arbeitsblatt") + " (Kopie)"; await ABSpeicher.neu(n); } ABSpeicher.setze(doc.id); bAuswahl.clear(); browserIn(h); }
  };
  const auswahlLeiste = () => {
    let l = $("#abAlleWahl");
    if (!bAuswahl.size) { l?.remove(); return; }
    if (!l) { l = document.createElement("div"); l.id = "abAlleWahl"; l.className = "ab-alle-wahl"; h.appendChild(l); }
    l.innerHTML = `<b>${bAuswahl.size} ausgewählt</b><button data-w="kopie">${IC.kopie}<span>Duplizieren</span></button><button data-w="weg">${IC.muell}<span>Löschen</span></button><button data-w="zu" class="ab-ik klein" data-tip="Auswahl aufheben (Esc)">${IC.zu}</button>`;
    l.onclick = e => { const w = e.target.closest("[data-w]")?.dataset.w; if (w) wahlAktion(w); };
  };
  blaetterTaste = e => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z" && $(".ab-undo button") && !(e.target.matches?.("input, textarea") && e.target.value)) { $(".ab-undo button").click(); return true; }
    if (e.target.matches?.("input, textarea, [contenteditable]") && !(e.target.id === "abAlleSuche" && !e.target.value)) return false; // beim Tippen gilt Strg+A dem Text
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "a") { reihe.forEach(id => bAuswahl.add(id)); markiere(); return true; }
    if (!bAuswahl.size) return false;
    if (e.key === "Escape") { wahlAktion("zu"); return true; }
    if (e.key === "Delete") { if (!e.repeat) wahlAktion("weg"); return true; }
    return false;
  };
  liste();
  if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
  // Umschalt-/Strg-Klick darf keinen Text blau markieren
  $("#abAlleListe").onmousedown = e => { if (e.shiftKey || e.ctrlKey || e.metaKey) e.preventDefault(); };
  // Klick neben die Karten hebt die Markierung auf
  h.onclick = e => { if (bAuswahl.size && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.target.isConnected && !e.target.closest(".ab-karte, .ab-alle-wahl, .ab-alle-leiste")) wahlAktion("zu"); };
  const merke = () => lsSet("abAlle", bAnsicht);
  $("#abAlleSuche").oninput = e => { bAnsicht.q = e.target.value; merke(); liste(); };
  $("#abAlleSort").onchange = e => { bAnsicht.sort = e.target.value; merke(); liste(); };
  $$("[data-filterwahl]", h).forEach(sl => sl.onchange = () => { bAnsicht[sl.dataset.filterwahl] = sl.value; merke(); liste(); });
  $$("[data-filter]", h).forEach(sg => sg.onclick = e => { const bt = e.target.closest("button"); if (!bt) return; bAnsicht[sg.dataset.filter] = bt.dataset.v; merke(); $$("button", sg).forEach(x => x.classList.toggle("an", x === bt)); liste(); });
  $("#abAlleListe").onclick = async e => {
    const k = e.target.closest(".ab-karte"); if (!k) return;
    const d = ABSpeicher.holen(k.dataset.id), a = e.target.closest("[data-a]")?.dataset.a;
    if (!a && (e.ctrlKey || e.metaKey || e.shiftKey)) {
      e.preventDefault(); h.focus({ preventScroll: true });
      if (e.shiftKey && !reihe.includes(anker)) anker = reihe[0];
      if (e.shiftKey) { const i = reihe.indexOf(anker), j = reihe.indexOf(d.id); if (!(e.ctrlKey || e.metaKey)) bAuswahl.clear(); reihe.slice(Math.min(i, j), Math.max(i, j) + 1).forEach(id => bAuswahl.add(id)); }
      else { bAuswahl.has(d.id) ? bAuswahl.delete(d.id) : bAuswahl.add(d.id); anker = d.id; }
      markiere(); return;
    }
    if (!a && bAuswahl.size) { bAuswahl.clear(); markiere(); }
    if (a === "weg") { const r = await blaetterLoeschen([d.id]); if (r) { if (r.war) location.hash = "#/arbeitsblatt/alle/" + Date.now(); else browserIn(h); } return; }
    if (a === "kopie") { const n = JSON.parse(JSON.stringify(d)); n.name = (d.name || "Arbeitsblatt") + " (Kopie)"; await ABSpeicher.neu(n); ABSpeicher.setze(doc.id); browserIn(h); return; }
    if (d.id === doc.id) dateiZu(); else location.hash = "#/arbeitsblatt/" + d.id;
  };
}
function neuIn(h) {
  const vl = AB.VORLAGEN || [], mv = ABSpeicher.eigene("blatt");
  h.innerHTML = `<h2>Neu</h2>${mv.length ? `<h3 class="ab-alle-ordner">Meine Vorlagen<small>${mv.length}</small></h3><div class="ab-alle-raster">${mv.map(v => `<div class="ab-karte" data-mv="${esc(v.id)}"><div class="ab-karte-bild" data-mvb="${esc(v.id)}"></div><div class="ab-karte-text"><b>${esc(v.name)}</b><span>${esc([v.daten.s?.klasse ? "Klasse " + v.daten.s.klasse : "", datum(v.erstellt)].filter(Boolean).join(" · "))}</span></div><div class="ab-karte-wz"><button class="ab-ik klein" data-a="mvweg" data-tip="Vorlage löschen">${IC.muell}</button></div></div>`).join("")}</div><h3 class="ab-alle-ordner">Leeres Blatt</h3>` : ""}<div class="ab-alle-raster">
    <div class="ab-karte ab-karte-neu" data-v="-1"><div class="ab-karte-bild">${IC.plus}</div><div class="ab-karte-text"><b>Leeres Blatt</b><span>${doc.s.klasse ? "Klasse " + doc.s.klasse : "Grundschrift · Lineatur 2"}</span></div></div>
    ${vl.map((v, i) => `<div class="ab-karte" data-v="${i}"><div class="ab-karte-bild" data-vl="${i}"></div><div class="ab-karte-text"><b>${esc(v.name)}</b><span>${esc(v.kurz || "")}</span></div></div>`).join("")}</div>`;
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const i = +e.target.dataset.vl; try { e.target.innerHTML = vorschau(vorlageDoc(i), "vorlage" + i); } catch (err) { console.error(err); } }), { root: h, rootMargin: "200px" });
  $$("[data-vl]", h).forEach(el => io.observe(el));
  $$("[data-mvb]", h).forEach(el => { const v = mv.find(x => x.id === el.dataset.mvb); try { const d = { ...JSON.parse(JSON.stringify(v.daten)), id: "mv" + v.id }; migrieren(d); el.innerHTML = vorschau(d, "mv" + v.id); } catch (err) { console.error(err); } });
  h.onclick = async e => {
    const m = e.target.closest(".ab-karte[data-mv]");
    if (m) {
      const v = mv.find(x => x.id === m.dataset.mv); if (!v) return;
      if (e.target.closest('[data-a="mvweg"]')) { await eigenesWeg(v, "Vorlage löschen?", () => { if (dateiSeite === "neu") dateiZeigen("neu"); }); return; }
      const n = JSON.parse(JSON.stringify(v.daten)); n.name = v.name; n.frei ||= []; for (const b of n.bs) b.id = uid();
      const d = await ABSpeicher.neu(n); wahl = null; location.hash = "#/arbeitsblatt/" + d.id; return;
    }
    const k = e.target.closest(".ab-karte[data-v]"); if (k) neuesBlatt(+k.dataset.v);
  };
}
function infoIn(h) {
  const Lx = layout(doc, { loes: false });
  h.innerHTML = `<h2>Informationen</h2><div class="ab-info-seite"><div class="ab-karte ab-info-bild"><div class="ab-karte-bild">${vorschau(doc, "info" + Date.now())}</div></div>
    <div class="ab-info-rechts"><div class="ab-felder">${felder([
      { t: "text", k: "name", l: "Name", ziel: "doc" },
      { t: "text", k: "ordner", l: "Ordner", platzhalter: "z. B. Herbst, Einmaleins …" },
      ...klasseFelder(), ...FUER_FELDER], doc.s, "s", "di")}</div>
    <dl class="ab-info-liste"><dt>Erstellt</dt><dd>${datum(doc.erstellt)}</dd><dt>Zuletzt bearbeitet</dt><dd>${datum(doc.geaendert)}</dd><dt>Seiten</dt><dd>${Lx.seiten.length}</dd><dt>Bausteine</dt><dd>${doc.bs.length}</dd></dl>
    <div class="ab-info-knoepfe"><button class="knopf" data-a="leeren">Alle Bausteine entfernen</button><button class="knopf gefahr" data-a="blattWeg">Blatt löschen</button></div></div></div>`;
  bindeFelder(h, doc.s, false);
  $('[data-a="leeren"]', h).onclick = async () => {
    if (!doc.bs.length || !await ABFrage.frage({ titel: "Alle Bausteine entfernen?", text: doc.name || "", ja: "Entfernen", icon: true, merkbar: true })) return;
    const id = doc.id; merken(); doc.bs = []; doc.frei = []; wahl = null; geaendert(true); infoIn(h);
    ABFrage.rueckgaengig("Bausteine entfernt", () => { if (doc.id !== id) return; rueck(); if (dateiSeite === "info") dateiZeigen("info"); });
  };
}
function ausgabeIn(h, seite) {
  const arten = [["blatt", "Arbeitsblatt", "Nur die Aufgaben"], ["beide", "Mit Lösungsblatt", "Aufgaben und dahinter die Lösungen"], ["loes", "Nur Lösungen", "Zum Kontrollieren"]];
  const reihe = (wie, titel, ic) => `<h3 class="ab-alle-ordner">${titel}</h3><div class="ab-ausgabe-reihe">${arten.map(([v, n, k]) => `<button class="ab-ausgabe" data-wie="${wie}" data-art="${v}">${ic}<b>${n}</b><span>${k}</span></button>`).join("")}</div>`;
  h.innerHTML = seite === "drucken" ? `<h2>Drucken</h2>${doppeltWahl()}${reihe("druck", "Was soll gedruckt werden?", IC.druck)}`
    : `<h2>Exportieren</h2>${doppeltWahl()}${reihe("pdf", "PDF", IC.pdf)}${reihe("word", "Word (bearbeitbar)", IC.word)}`;
  h.onclick = e => { if (doppeltKlick(e)) { ausgabeIn(h, seite); return; } const b = e.target.closest(".ab-ausgabe"); if (!b) return; const { wie, art } = b.dataset; if (wie === "druck") drucken(art); else exportieren(wie, art); };
}
return { zeige, weg, neuZeichnen: () => { try { zeichne(); } catch (err) { console.error(err); } },
  dateiZeigen, galerie, formatOeffnen, bausteinListe, bibNeu: () => { bsVorschauCache?.clear?.(); baueBib(); },
  bereicheVon: fach => (UNTER[fach] || []).map(u => u[0]),
  waehle: id => { if (!doc?.bs.some(b => b.id === id)) return; wahl = id; wahlFrei = null; zeichne(); zeigeEig(); } };
})();
