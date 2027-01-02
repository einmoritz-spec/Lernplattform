/* Grundschulportal – Hauptlogik */
(() => {
"use strict";

const FAECHER = Faecher.F;   // js/faecher.js
const LAENDER = { alle: ["Alle Länder", "Alle"], he: ["Hessen", "HE"], th: ["Thüringen", "TH"], lsa: ["Sachsen-Anhalt", "LSA"] };
const LAND_REIHE = ["he", "th", "lsa"];
// Perspektivrahmen Sachunterricht (GDSU) steht wie ein Lehrplan im Lehrplan-Werkzeug, ist aber kein Bundesland
const RAHMEN = { pr: ["Perspektivrahmen", "PR"], kmk: ["KMK-Bildungsstandards", "KMK"] };
const LP_REIHE = [...LAND_REIHE, "pr", "kmk"];
const lpName = l => LAENDER[l] || RAHMEN[l] || [String(l).toUpperCase(), String(l).toUpperCase()];
const prRang = id => /-tb\d$/.test(id) ? 0 : /^pr-(mob|ne|ges|med)$/.test(id) ? 1 : /-dah\d$/.test(id) ? 2 : /^pr-ls-/.test(id) ? 3 : 4;
const prKurz = r => { const id = r.k.id, m = r.k.titel.split(" · ");
  if (/-(tb|dah)\d$/.test(id)) return m[0];
  if (/^pr-(mob|ne|ges|med)$/.test(id)) return "Vernetzend";
  if (/^pr-ls-/.test(id)) return "Lernsituation";
  return "PR"; };
const prTitel = r => /-(tb|dah)\d$/.test(r.k.id) ? r.k.titel.split(" · ").slice(1).join(" · ") : /^pr-(mob|ne|ges|med)$/.test(r.k.id) ? r.kurz + ": " + r.k.titel : r.k.titel;
const ABSCHNITT_REIHE = ["sachinfo", "steckbriefe", "lexikon", "fehler", "mediathek", "beispiel", "werkzeug", "blaetter", "ausdrucken", "aufgaben", "versuche", "exkursion", "rezepte", "ideen", "zeitschriften", "spiele", "differenzierung", "medien", "lehrplan", "perspektivrahmen", "bildungsstandards", "ziele"];
const ABSCHNITT_NAME = { sachinfo: "Sachinfos", steckbriefe: "Steckbriefe", lexikon: "Pflanzenlexikon", fehler: "Typische Fehler", kinder: "Für Kinder", mediathek: "Mediathek", beispiel: "Beispielstunden", werkzeug: "Ausprobieren",
  blaetter: "Arbeitsblätter", ausdrucken: "Zum Ausdrucken", aufgaben: "Aufgaben zum Zusammenstellen", versuche: "Versuche", exkursion: "Exkursion", rezepte: "Rezepte", ideen: "Unterrichtsideen", spiele: "Spiele und Methoden", differenzierung: "Differenzierung", medien: "Bücher und Medien", zeitschriften: "Aus Zeitschriften", lehrplan: "Lehrplan", perspektivrahmen: "Perspektivrahmen", bildungsstandards: "Bildungsstandards", ziele: "Ziele und Vorgaben", quellen: "Quellen" };
/* Themenseite: Reiter nach Planungsschritt – jeder Abschnitt gehört zu genau einem Reiter.
   Der Schlüssel "sachanalyse" bleibt: Der zuletzt gewählte Reiter ist darunter gespeichert */
const THEMA_REITER = [
  ["sachanalyse", "Sachinfos", ["sachinfo", "steckbriefe", "lexikon", "fehler", "mediathek"]],
  ["unterricht", "Unterricht", ["beispiel", "werkzeug", "ideen", "versuche", "exkursion", "rezepte", "spiele", "differenzierung"]],
  ["hefte", "Zeitschriften", ["zeitschriften"]],
  ["material", "Aufgaben & Material", ["blaetter", "ausdrucken", "aufgaben", "medien"]],
  ["einordnung", "Einordnung", ["lehrplan", "perspektivrahmen", "bildungsstandards", "ziele", "quellen"]]];
const reiterVon = key => (THEMA_REITER.find(r => r[2].includes(key)) || THEMA_REITER[0])[0];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ls = {
  get(k, d) { try { const v = localStorage.getItem("gsp." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("gsp." + k, JSON.stringify(v)); } catch {} },
};
const ICON = {
  stift: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  merk: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  haken: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
  blatt: '<svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M12 11v6M9 14h6"/></svg>',
  druck: '<svg viewBox="0 0 24 24"><path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><path d="M6 14h12v7H6z"/></svg>',
  links: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  rechts: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  hoch: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  muell: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  auge: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  buch: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg>',
  zahnrad: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  kopie: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
};

/* ---------- Umbenannte Themen: alte Links, Merkliste, Zuletzt und Notizen zeigen auf die neue ID ---------- */
const UMBENANNT = { "sachunterricht/haus-nutztiere": "sachunterricht/haustiere" };
const neuKey = k => UMBENANNT[k] || k;
for (const [alt, neu] of Object.entries(UMBENANNT)) {
  const n = ls.get("notiz." + alt, null);
  if (n != null) { if (!ls.get("notiz." + neu, "")) ls.set("notiz." + neu, n); try { localStorage.removeItem("gsp.notiz." + alt); } catch {} }
}

/* ---------- Zustand ---------- */
const Z = {
  land: ls.get("land", "alle"),
  klassen: new Set(ls.get("klassen", [])),
  merk: [...new Set(ls.get("merk", []).map(neuKey))],
  zuletzt: [...new Set(ls.get("zuletzt", []).map(neuKey))],
  leisteZu: ls.get("leisteZu", false),
  /* Themen: ohne die abgeschalteten späteren Fächer (Musik, Kunst …), so fehlen sie in jeder Liste */
  alleThemen: [], _i: null, _a: "",
  get index() { const a = Faecher.aus().filter(f => FAECHER[f].spaeter).join(); if (!this._i || a !== this._a) { this._a = a; const weg = a.split(","); this._i = a ? this.alleThemen.filter(t => !weg.includes(t.fach)) : this.alleThemen; } return this._i; },
  set index(v) { this.alleThemen = v; this._i = null; },
  lp: {}, knoten: {}, rueck: {}, themaCache: {}, hefte: [], zsThema: {}, voll: {},
};
const speichern = () => { ls.set("merk", Z.merk); zaehler(); };
/* ---------- Bundesländer & Lehrpläne (Einstellungen): Abgeschaltetes verschwindet überall ----------
   gsp.lpWahl = { laenderAus: ["he"], plaeneAus: ["th|mathe~2010"] }; neu hinzukommende Länder und Lehrpläne sind automatisch an.
   Perspektivrahmen (pr) und KMK-Bildungsstandards (kmk) werden wie Länder geschaltet. */
const wahlLesen = () => { const w = ls.get("lpWahl", {}) || {}; return { laenderAus: Array.isArray(w.laenderAus) ? w.laenderAus : [], plaeneAus: Array.isArray(w.plaeneAus) ? w.plaeneAus : [] }; };
let WAHL = wahlLesen();
const landAn = l => !WAHL.laenderAus.includes(l);
const planAn = (l, key) => landAn(l) && !WAHL.plaeneAus.includes(l + "|" + key);
const landListe = () => [...new Set([...LAND_REIHE, ...Object.keys(LAENDER).filter(l => l !== "alle"), ...Object.keys(Z.lp || {}).filter(l => !RAHMEN[l])])];
const lpReihe = () => [...landListe(), ...Object.keys(RAHMEN)];
const laenderAn = () => landListe().filter(landAn);
// nur ein Land an: das gilt immer; gewähltes Land abgeschaltet: zurück auf „Alle“
function landPruefen() { const an = laenderAn(); if (an.length === 1) Z.land = an[0]; else if (Z.land !== "alle" && !an.includes(Z.land)) Z.land = "alle"; }
landPruefen();
// Fächer mit „nur“ (z. B. Schulgarten = Thüringen) ignorieren den Länderfilter; abschalten lässt sich jedes Fach unter „Meine Fächer“ (gsp.faecherAus)
const faecherAus = Faecher.aus, fachAn = Faecher.an, faecherSichtbar = Faecher.sichtbar;
const fachName = f => Faecher.name(f, Z.land);   // Heimat- und Sachkunde (Thüringen), Gestalten (Sachsen-Anhalt)
const bereichName = (f, b) => (FAECHER[f].bereiche.find(x => x[0] === b) || [, b])[1];
const themaKey = t => t.fach + "/" + t.id;
const passtLand = t => fachAn(t.fach) && (!t.laender.length || !!FAECHER[t.fach]?.nur || (Z.land === "alle" ? t.laender.some(landAn) : t.laender.includes(Z.land)));
const passtKlasse = t => !Z.klassen.size || t.klassen.some(k => Z.klassen.has(k));

let blattVorher = -1;
function zaehler() {
  const merkDa = Z.merk.filter(k => { const f = k.replace(/^(st|bl):(ab:)?/, "").split("/")[0]; return !FAECHER[f]?.spaeter || fachAn(f); }).length;   // Gemerktes aus abgeschalteten Fächern bleibt gespeichert, zählt aber nicht
  $("#merkZahl").textContent = merkDa || "";
  const nb = window.ABSpeicher ? ABSpeicher.anzahl() : 0;
  $("#blattZahl").textContent = nb || "";
  // aktuelles Blatt mit Aufgaben: sichtbar in der Kopfzeile
  const chip = $("#blattChip");
  if (chip) {
    chip.hidden = !nb;
    if (nb) { $("#blattChipName").textContent = ABSpeicher.aktuell()?.name || "Arbeitsblatt"; $("#blattChipZahl").textContent = nb; }
    if (blattVorher >= 0 && nb > blattVorher) { chip.classList.remove("neu"); void chip.offsetWidth; chip.classList.add("neu"); }
    blattVorher = nb;
  }
  $("#menuePunkt").hidden = !(merkDa || nb);
}

/* ---------- Laden ---------- */
/* Zwei Teile: ladenKern (Themenliste, Material) braucht jede Seite. Lehrplan, Literatur und Zeitschriften (gepackt über 0,5 MB) braucht alles außer der
   Startseite und dem Arbeitsblatt-Editor: Dort kommen sie erst danach, wie die Skripte aus js/nachher.js. routeZeigen wartet auf sie, bevor eine andere Seite erscheint. */
const holeJson = (u, leer) => fetch(u).then(r => r.ok ? r.json() : Promise.reject(new Error(u))).catch(e => { if (leer === undefined) throw e; return leer; });
async function ladenKern() {
  await window.Hefte?.bereit;
  const [idx, mat] = await Promise.all([holeJson("daten/index.json"), holeJson("daten/material.json", {})]);
  Z.index = idx; Z.mat = mat;
}
let restP = null, restDa = false;
const ladenRest = () => restP ||= holeRest().then(() => { restDa = true; }).catch(e => { restP = null; throw e; });
async function holeRest() {
  await window.Hefte?.bereit;   // freigeschaltete Zeitschrifteninhalte: erst laden, wenn der Service Worker sie liefern kann
  /* alles gleichzeitig holen statt nacheinander: spart je Datei einen Weg zum Server */
  const frei = window.Hefte?.frei();
  const [lp, lit, eigene, hefte] = await Promise.all([holeJson("daten/lehrplaene.json"), holeJson("daten/literatur.json", []), frei ? holeJson("buecher/liste.json", []) : [], holeJson("daten/zeitschriften.json", [])]);
  Z.lp = lp;
  for (const land in lp) for (const key in lp[land]) {
    const plan = lp[land][key], fach = key.split("~")[0];
    for (const g of plan.gruppen) for (const b of g.bereiche) for (const k of b.knoten)
      Z.knoten[k.id] = { land, fach, key, stufe: g.stufe, bereich: b.titel.split(" | ").pop(), kurz: b.titel.split(" | ")[0], k, plan,
        text: [k.titel, ...k.bloecke.flatMap(x => [x.t, ...x.p, ...x.l, ...(x.o || []).map(o => o[1])])].join(" ").replace(/\*/g, "") };
  }
  for (const t of Z.alleThemen) for (const id of t.lehrplan) (Z.rueck[id] ||= []).push(t);
  Z.lit = lit;
  /* Eigene Literatur liegt nur im geschützten Repo: Liste und PDFs gibt es erst mit Code */
  if (frei) try {   // was schon mit Kürzel in literatur.json steht, nicht doppelt zeigen
    const da = new Set(Z.lit.flatMap(b => b.teile ? b.teile.map(x => x.pdf) : [b.pdf]));
    Z.lit.push(...eigene.filter(b => !da.has(b.pdf)));
  } catch { }
  else {   // ohne Code bleibt „S.“ eine reine Angabe
    const zu = Z.lit.filter(nurMitCode).map(b => `[data-buch^="${b.id}|"]`).join(",");
    if (zu) document.head.insertAdjacentHTML("beforeend", `<style>:is(.quelle,.im-buch,.kl-s):is(${zu}){cursor:default;text-decoration:none!important}</style>`);
  }
  Z.hefte = hefte;
  for (const h of Z.hefte) for (const a of h.artikel) { a.heft = h; for (const t of a.themen) (Z.zsThema[t] ||= []).push(a); }
  /* Fach-Extrabereich „Fachdidaktik“: Beiträge eines Fachs ohne einzelnes Thema (Ziel fd:<fach> oder Fachzeitschrift ohne Fachthema) */
  Z.zsFach = {};
  const REIHE_FACH = { gm: "mathe", gd: "deutsch", gs: "sachunterricht", kk: "werken", htw: "werken" }, themaFach = new Map(Z.index.map(t => [t.id, t.fach]));
  for (const h of Z.hefte) for (const a of h.artikel) {
    const ziele = (a.ziele || []).filter(z => z.startsWith("fd:")).map(z => z.slice(3));
    const ohneThema = !a.themen.some(t => themaFach.has(t)) && a.art !== "Eltern" && a.art !== "Knobelei";
    if (REIHE_FACH[h.reihe] && ohneThema) ziele.push(REIHE_FACH[h.reihe]);
    for (const f of new Set(ziele)) (Z.zsFach[f] ||= []).push(a);
  }
}
async function thema(fach, id) {
  const k = fach + "/" + id;
  if (!Z.themaCache[k]) Z.themaCache[k] = await fetch(`daten/themen/${fach}/${id}.json`).then(r => { if (!r.ok) throw 0; return r.json(); });
  return Z.themaCache[k];
}

/* ---------- Kopfzeile ---------- */
function kopf(fach) {
  document.body.dataset.fach = fach || "";
  $("#reiter").innerHTML = faecherSichtbar().map(f =>
    `<a href="#/${f}" class="${f === fach ? "aktiv" : ""}" data-fach="${f}">${fachName(f)}</a>`).join("")
    + `<a href="#/gestalten" class="${fach === "gestalten" ? "aktiv" : ""}" data-fach="gestalten"><span class="lang-r">Unterricht gestalten</span><span class="kurz-r">Gestalten</span></a>`;
  const lAn = laenderAn();
  /* Bundesland der Lehrpläne: Umschalter im Menü unter „Lehrplan“ */
  $("#landMenue").hidden = lAn.length < 2;
  $("#landMenue").innerHTML = `<div>${["alle", ...lAn].map(k => { const v = k === "alle" ? LAENDER.alle : lpName(k);
    return `<button data-land="${k}" class="${k === Z.land ? "aktiv" : ""}" aria-label="${esc(v[0])}" aria-pressed="${k === Z.land}">${esc(v[1])}</button>`; }).join("")}</div>`;
}
function unterleiste(html, kl = "") { const u = $("#unterleiste"); u.innerHTML = html || ""; u.classList.toggle("eng", kl === "eng"); window.Mobil?.unterleiste(u); ulPassen(); }
/* Passt die Leiste nicht in die Fensterbreite, wird sie erst knapper gesetzt, dann umbrochen – die Klassenknöpfe bleiben immer sichtbar */
function ulPassen() {
  const u = $("#unterleiste"); if (!u) return;
  u.classList.remove("knapp", "umbruch");
  const zuBreit = () => u.scrollWidth > u.clientWidth;
  if (zuBreit()) u.classList.add("knapp");
  if (zuBreit()) u.classList.add("umbruch");
}
addEventListener("resize", ulPassen);
document.fonts?.ready.then(ulPassen);
function klassenWahl() {
  return `<div class="rechts klassen"><span>Klasse</span>${[1, 2, 3, 4].map(k =>
    `<button data-klasse="${k}" class="${Z.klassen.has(k) ? "an" : ""}">${k}</button>`).join("")}</div>`;
}
function fachUnterleiste(fach, bereich) {
  const da = new Set(Z.index.filter(t => t.fach === fach).map(t => t.bereich)), b = FAECHER[fach].bereiche.filter(x => da.has(x[0])).map(([k, n]) => `<a href="#/${fach}/${k}" class="ul-l ${k === bereich ? "aktiv" : ""}">${n}</a>`).join("");
  const fd = (Z.zsFach?.[fach] || []).length ? `<a href="#/${fach}/fachdidaktik" class="ul-l ul-fd ${bereich === "fachdidaktik" ? "aktiv" : ""}">Fachdidaktik</a>` : "";
  const mu = fach === "musik" ? [["lieder", "Lieder"], ["rhythmus", "Rhythmusbaukasten"]].map(([k, n]) => `<a href="#/musik/${k}" class="ul-l ul-fd ${bereich === k ? "aktiv" : ""}">${n}</a>`).join("") : "";
  unterleiste(`<a href="#/${fach}" class="ul-l ${!bereich ? "aktiv" : ""}">Alle</a>${b}${mu}${fd}${klassenWahl()}`);
}
/* Fachdidaktik eines Fachs: Grundlagen und fachübergreifende Praxis aus den Zeitschriften, nach Didaktik-Schwerpunkt */
function zeigeFachdidaktik(fach) {
  kopf(fach); fachUnterleiste(fach, "fachdidaktik");
  const l = (Z.zsFach[fach] || []).filter(a => !a.klassen || passtKlasse({ klassen: zsKlassenListe(a) }));
  const gruppen = new Map();
  for (const a of l) { const t = a.themen.find(x => x.startsWith("didaktik:")); const g = t ? ZS_DIDAKTIK[t.slice(9)] || t.slice(9) : "Allgemein"; (gruppen.get(g) || gruppen.set(g, []).get(g)).push(a); }
  const reihe = [...gruppen.entries()].sort((x, y) => (x[0] === "Allgemein") - (y[0] === "Allgemein") || y[1].length - x[1].length);
  const grundl = l.filter(a => a.art === "Grundlagen");
  haupt().innerHTML = `<div class="seite fd-seite">
    <div class="bereich-titel"><h2>Fachdidaktik</h2><span class="n">${l.length} Beiträge</span></div>
    ${grundl.length ? `<h3 class="gs-gruppe">Zur Sache</h3>${zsKarten(grundl)}` : ""}
    ${reihe.map(([g, as]) => { const rest = as.filter(a => a.art !== "Grundlagen"); return rest.length ? `<h3 class="gs-gruppe">${esc(g)}</h3>${zsKarten(rest)}` : ""; }).join("")}
  </div>`;
}
function zsKlassenListe(a) { const m = String(a.klassen).match(/(\d)\s*[–-]\s*(\d)/); return m ? Array.from({ length: m[2] - m[1] + 1 }, (_, i) => +m[1] + i) : (String(a.klassen).match(/\d/g) || []).map(Number); }

/* ---------- Deutsch › Literatur: Gattungen, literarisches Lernen, Bücherregal, Grundlagenbeiträge ---------- */
const REGAL_ARTEN = ["Bilderbuch", "Erstlesebuch", "Kinderroman", "Märchen", "Gedichte"];
async function zeigeLiteratur() {
  kopf("deutsch"); fachUnterleiste("deutsch", "literatur"); const da = nochDa();
  if (!Z.regal) { try { Z.regal = await fetch("daten/buecherregal.json").then(r => r.json()); } catch { Z.regal = []; } }
  if (!da()) return;
  const sicht = Z.index.filter(t => t.fach === "deutsch" && passtLand(t) && passtKlasse(t));
  const gatt = sicht.filter(t => t.lit === "gattung"), lern = sicht.filter(t => t.lit === "lernen");
  const litIds = new Set(Z.index.filter(t => t.fach === "deutsch" && t.bereich === "literatur").map(t => t.id));
  const hefte = (Z.zsFach.deutsch || []).concat(...[...litIds].map(id => Z.zsThema[id] || []))
    .filter((a, i, l) => a.art === "Grundlagen" && l.indexOf(a) === i && a.themen.some(t => litIds.has(t) || t === "didaktik:literatur"))
    .filter(a => !a.klassen || passtKlasse({ klassen: zsKlassenListe(a) }));
  const arten = REGAL_ARTEN.filter(a => Z.regal.some(b => b.art === a));
  const filt = Z.regalFilter || "alle";
  const buch = (b, i) => `<details class="rb" data-art="${esc(b.art)}" data-such="${esc((b.titel + " " + b.autor + " " + b.ill).toLowerCase())}">
      <summary><span class="rb-ruecken"></span><span class="rb-t"><b>${esc(b.titel)}</b><small>${esc(b.autor)}${b.ill ? " · Ill. " + esc(b.ill) : ""}${b.jahr ? " · " + esc(b.jahr) : ""}</small></span>${b.ab ? `<span class="rb-ab">${esc(b.ab)}</span>` : ""}</summary>
      <div class="rb-notiz">${b.notiz}${b.thema && Z.index.some(t => t.id === b.thema) ? ` <a class="thema-link" href="#/thema/deutsch/${b.thema}">${esc(Z.index.find(t => t.id === b.thema).titel)}</a>` : ""}</div></details>`;
  haupt().innerHTML = `<div class="seite lit-seite">
    ${gatt.length ? `<div class="bereich-titel"><h2>Gattungen und Medien</h2><span class="n">${gatt.length} Themen</span></div><div class="raster">${gatt.map(karte).join("")}</div>` : ""}
    ${lern.length ? `<div class="bereich-titel"><h2>Literarisches Lernen</h2><span class="n">${lern.length} Themen</span></div><div class="raster">${lern.map(karte).join("")}</div>` : ""}
    ${Z.regal.length ? `<div class="bereich-titel"><h2>Bücherregal</h2><span class="n" id="rbZahl"></span></div>
    <div class="rb-filter"><span class="rb-chips">${["alle", ...arten].map(a => `<button data-art="${esc(a)}" class="${a === filt ? "an" : ""}">${a === "alle" ? "Alle" : esc(a)}</button>`).join("")}</span>
      <input type="search" id="rbSuche" placeholder="Titel, Autor:in …"></div>
    <div class="rb-regal" id="rbRegal">${Z.regal.map(buch).join("")}</div>` : ""}
    ${hefte.length ? `<div class="bereich-titel"><h2>Aus den Heften</h2><span class="n">${hefte.length} Beiträge</span></div>${zsKarten(hefte)}` : ""}
  </div>`;
  const regal = $("#rbRegal");
  if (!regal) return;
  const anwenden = () => {
    const f = Z.regalFilter || "alle", q = ($("#rbSuche").value || "").trim().toLowerCase();
    let n = 0;
    regal.querySelectorAll(".rb").forEach(d => { const an = (f === "alle" || d.dataset.art === f) && (!q || d.dataset.such.includes(q)); d.hidden = !an; n += an; });
    $("#rbZahl").textContent = `${n} Bücher`;
  };
  document.querySelectorAll(".rb-chips button").forEach(b => b.onclick = () => {
    Z.regalFilter = b.dataset.art; document.querySelectorAll(".rb-chips button").forEach(x => x.classList.toggle("an", x === b)); anwenden(); });
  $("#rbSuche").oninput = anwenden;
  anwenden();
}

/* ---------- Karten ---------- */
const BUCH_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg>`;
const LINK_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>`;
const CHIP_GRUPPEN = { pikas: "PIKAS", bundesbank: "Bundesbank", dzlm: "DZLM", gsm: "Grundschulmagazin", gm: "Grundschule Mathematik", gd: "Grundschule Deutsch", gs: "Grundschule Sachunterricht", fm: "Fördermagazin Grundschule", pg: "Praxis Grundschule", kk: "KreativKlasse", htw: "HTW Praxis", gsz: "Die Grundschulzeitschrift", bp: "bildung+" };
/* Zeitschriftenheft als „Buch“ für die Chips im Themenkopf (r.heft): öffnet das Heft im Leser */
function heftAlsBuch(id) {
  const h = Z.hefte?.find(x => x.id === id);
  if (!h) return null;
  const name = h.reihenname || CHIP_GRUPPEN[h.reihe] || "Heft", nr = h.heftnr || h.nr;
  return { id, reihe: h.reihe, kurz: `${name} ${nr}`, titel: `${name} ${nr}${h.titel ? " – " + h.titel : ""}` };
}
function buchChip(r, b, kurz) {
  return `<a class="im-buch" href="#" data-buch="${r.id}|${r.ref}" data-tip="${esc(b.titel)}">${b.web ? LINK_SVG : BUCH_SVG}${esc(kurz)}${b.web ? "" : (r.mat ? " " : " S. ") + esc(r.text)}</a>`;
}
function buchChips(t) {
  const rs = (t.buch || []).map(r => [r, r.heft ? heftAlsBuch(r.id) : buchFinde(r.id)]).filter(([, b]) => b);
  if (!rs.length) return "";
  const gruppen = {};
  rs.forEach(([r, b]) => { if (CHIP_GRUPPEN[b.reihe]) (gruppen[b.reihe] ||= []).push([r, b]); });
  const einzeln = [], bloecke = [], fertig = new Set();
  rs.forEach(([r, b]) => {
    const g = CHIP_GRUPPEN[b.reihe] && gruppen[b.reihe].length > 1 ? b.reihe : null;
    if (!g) { einzeln.push(buchChip(r, b, b.kurz)); return; }
    if (fertig.has(g)) return;
    fertig.add(g);
    const name = CHIP_GRUPPEN[g];
    const items = gruppen[g].map(([r2, b2]) => buchChip(r2, b2, b2.kurz.replace(new RegExp("^" + name + "[-:]?\\s*(–\\s*)?"), ""))).join("");
    bloecke.push(`<span class="ql-titel">${esc(name)} (${gruppen[g].length})</span>${items}`);
  });
  const inhalt = einzeln.join("") + bloecke.join("");
  return `<span class="chip-gruppe quellen-gruppe"><a class="im-buch" href="#" data-chipgruppe>${BUCH_SVG}Quellen (${rs.length})<svg class="pfeil" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg></a><span class="gruppe-liste quellen-liste">${inhalt}</span></span>`;
}
function klChips(kl) { return `<span class="kl">${[1, 2, 3, 4].map(k => `<i class="${kl.includes(k) ? "an" : ""}">${k}</i>`).join("")}</span>`; }
/* Illustration des Themas (js/themenbilder.js), am Handy der quadratische Ausschnitt; ohne Illustration das alte Bild */
const illuBild = (il, faul) => `<picture><source media="(max-width:700px)" srcset="${esc(il.q)}"><img src="${esc(il.src)}" alt=""${faul ? ' loading="lazy"' : ""}></picture>`;
const kartenBild = t => { const il = window.Themenbild?.von(t); return il ? `<div class="kbild il">${illuBild(il, true)}</div>` : `<div class="kbild">${t.bild ? `<img src="${esc(t.bild)}" alt="" loading="lazy">` : FAECHER[t.fach]?.spaeter ? `<img class="ksymbol sym-h" src="bilder/symbol-${t.fach}.svg" alt="" loading="lazy"><img class="ksymbol sym-d" src="bilder/symbol-${t.fach}-dunkel.svg" alt="" loading="lazy">` : ""}</div>`; };
function karte(t) {
  const gemerkt = Z.merk.includes(themaKey(t));
  return `<a class="karte" href="#/thema/${t.fach}/${t.id}" style="--akzent:var(--${t.fach});--akzent-hell:var(--${t.fach}-hell)">
    ${gemerkt ? `<span class="stern">${ICON.merk}</span>` : ""}
    ${kartenBild(t)}
    <div class="kinhalt"><h3>${esc(t.titel)}</h3><p>${esc(t.kurz)}</p>
    <div class="fuss">${klChips(t.klassen)}</div></div></a>`;
}

/* ---------- Themenfelder: mehrere Themen unter einer Kachel, Umschalter unter dem Titel ---------- */
const FELDER = {
  wasser: { titel: "Am und im Wasser", start: "gewaesser", kurz: "Gewässer als Lebensraum: Teich, Bach, Meer – Tiere und Pflanzen, Unterwegs am Wasser.",
    namen: { gewaesser: "Übersicht", "teich-see": "Teich und See", "bach-fluss": "Bach und Fluss", "meer-kueste": "Meer und Küste", "gewaesser-erkunden": "Unterwegs",
      "saeugetiere-am-wasser": "Säugetiere", wasservoegel: "Vögel", amphibien: "Amphibien", fische: "Fische", "kleintiere-im-wasser": "Kleintiere", wasserpflanzen: "Pflanzen" } },
};
const feldThemen = f => Z.index.filter(t => t.feld === f);
function feldKarte(f, ts) {
  const F = FELDER[f], st = ts.find(t => t.id === F.start) || ts[0];
  const kl = [...new Set(ts.flatMap(t => t.klassen))].sort();
  return `<a class="karte feld-karte" href="#/thema/${st.fach}/${st.id}" style="--akzent:var(--${st.fach});--akzent-hell:var(--${st.fach}-hell)">
    ${kartenBild(st)}
    <div class="kinhalt"><h3>${esc(F.titel)}</h3><p>${esc(F.kurz)}</p>
    <div class="fuss">${klChips(kl)}<span class="n">${ts.length} Themen</span></div></div></a>`;
}
function feldLeiste(t) {
  const ts = feldThemen(t.feld), F = FELDER[t.feld];
  return `<nav class="unterleiste th-feld" aria-label="${esc(F.titel)}">${ts.map(x => `<a href="#/thema/${x.fach}/${x.id}" class="ul-l ${x.id === t.id ? "aktiv" : ""}">${esc(F.namen[x.id] || x.titel)}</a>`).join("")}</nav>`;
}

/* ---------- Ansichten ---------- */
const haupt = () => $("#haupt");
/* Je Seitenwechsel ein frisches #haupt mit dem alten Inhalt darin (er bleibt stehen, bis die neue Seite da ist).
   Lädt die vorige Seite noch, schreibt sie ins abgehängte Element und überdeckt die neue nicht mehr. */
function hauptNeu() { const alt = haupt(), neu = alt.cloneNode(false); neu.append(...alt.childNodes); alt.replaceWith(neu); return neu; }
/* const da = nochDa(); … await …; if (!da()) return;  – inzwischen weggegangen: nichts mehr zeichnen */
const nochDa = () => { const h = haupt(); return () => h.isConnected; };

/* Widgets mit Planung oder Klassenleben zeigen Lehrpläne und Zeitschriften */
const mitRest = f => async () => { await Promise.all([ladenRest(), Nachher.holen()]); return f(); };
function zeigeStart() {
  document.body.classList.add("startseite");
  kopf(""); unterleiste("");
  const zahl = f => Z.index.filter(t => t.fach === f && passtLand(t)).length;
  const faecher = [...faecherSichtbar().map(f => ({ id: f, name: fachName(f), farbe: f, zahl: zahl(f) })), { id: "gestalten", name: "Unterricht gestalten", farbe: "zs-fm" }, { id: "arbeitsblatt", name: "Arbeitsblätter", farbe: "akzent", ziel: "blaetter", trenn: true }];
  Start.zeige(haupt(), { Z, LAENDER, thema, faecher, planungLaden: mitRest(planungLaden), klassenleben: mitRest(klassenleben), ladeSkript, sucheAuf });
  StartVorab.fertig();   // die Vorschau vom Laden stand schon an derselben Stelle
}

function zeigeFach(fach, bereich, mehr) {
  if (bereich === "fachdidaktik") return zeigeFachdidaktik(fach);
  if (fach === "deutsch" && bereich === "literatur") return zeigeLiteratur();
  if (fach === "musik" && (bereich === "lieder" || bereich === "rhythmus")) return zeigeMusik(bereich, mehr);
  kopf(fach); fachUnterleiste(fach, bereich);
  const liste = Z.index.filter(t => t.fach === fach && passtLand(t) && passtKlasse(t));
  const bereiche = bereich ? FAECHER[fach].bereiche.filter(b => b[0] === bereich) : FAECHER[fach].bereiche;
  let html = "";
  for (const [k, n] of bereiche) {
    const ts = liste.filter(t => t.bereich === k);
    if (!ts.length) continue;
    const gesehen = new Set(), kacheln = [];
    for (const t of ts) {
      if (t.feld && FELDER[t.feld]) { if (!gesehen.has(t.feld)) { gesehen.add(t.feld); kacheln.push(feldKarte(t.feld, ts.filter(x => x.feld === t.feld))); } }
      else kacheln.push(karte(t));
    }
    html += `<div class="bereich-titel"><h2>${n}</h2>${!bereich ? `<a href="#/${fach}/${k}">${ts.length} Themen</a>` : ""}</div>
      <div class="raster">${kacheln.join("")}</div>`;
  }
  if (fach === "musik" && !bereich) { cssLaden("css/musik.css"); html = MUSIK_START + html; }
  if (fach === "deutsch" && !bereich && html && window.Hefte?.frei()) { cssLaden("css/musik.css"); html = `<div class="mus-start"><a href="#/nachschlagen">${NACHSCHLAGEN_IC}<span><b>Nachschlagen</b><small>Wörter, Wortfelder, Verbformen und Grammatik aus den Duden-Büchern</small></span></a></div>` + html; }
  haupt().innerHTML = `<div class="seite">${html || `<div class="leer">Für diese Auswahl gibt es keine Themen.</div>`}</div>`;
}

/* Musik: Lieder zum Anhören und Rhythmusbaukasten (js/musik/) */
const MUSIK_START = `<div class="mus-start"><a href="#/musik/lieder"><svg viewBox="0 0 24 24"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg><span><b>Lieder anhören und mitsingen</b><small>47 Lieder mit Noten, die beim Abspielen mitlaufen</small></span></a>
  <a href="#/musik/rhythmus"><svg viewBox="0 0 24 24"><path d="M8 17V5h9v12"/><circle cx="5.5" cy="17" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/></svg><span><b>Rhythmusbaukasten</b><small>Rhythmen legen, hören und nachspielen</small></span></a></div>`;
const musikSkripte = art => Promise.all([cssLaden("css/musik.css"), ...["zeichen", "ton", art].map(f => ladeSkript(`js/musik/${f}.js`))]);
async function zeigeMusik(art, id) {
  kopf("musik"); fachUnterleiste("musik", art); const da = nochDa(); await musikSkripte(art); if (!da()) return;
  const h = haupt(); h.innerHTML = `<div class="seite">${art === "rhythmus" ? `<div class="bereich-titel"><h2>Rhythmusbaukasten</h2></div><div class="mr-seite"></div>` : `<div id="musikLieder"></div>`}</div>`;
  if (art === "rhythmus") MusikRhythmus.zeige($(".mr-seite", h)); else await MusikLieder.seite($("#musikLieder", h), id);
}
/* Werkzeuge der Musik auf den Themenseiten („lieder:…“, „rhythmus“) laden ihre Skripte erst hier */
window.MusikWerkzeug = async (box, art, arg) => { try { await musikSkripte(art); } catch (e) { console.error(e); return; } if (!box.isConnected) return; art === "rhythmus" ? MusikRhythmus.zeige(box, arg || "thema") : MusikLieder.einbau(box, arg); };
/* Adresse eines abgeschalteten Fachs (alter Link, Lesezeichen) */
function zeigeAus(fach) {
  ThemaNav.weg(); kopf(""); unterleiste("");
  haupt().innerHTML = `<div class="seite leer">Das Fach ${esc(fachName(fach))} ist ausgeschaltet.<br><button class="knopf" id="fachWiederAn" style="margin-top:14px">Einstellungen öffnen</button></div>`;
  $("#fachWiederAn").onclick = einstellungenAuf;
}

async function zeigeThema(fach, id) {
  let t; const da = nochDa();
  try { t = await thema(fach, id); } catch { if (da()) { ThemaNav.weg(); kopf(""); unterleiste(""); haupt().innerHTML = `<div class="seite leer">Thema nicht gefunden.</div>`; } return; }
  if (!da()) return;
  kopf(fach); unterleiste("");
  const key = fach + "/" + id;
  Z.zuletzt = [key, ...Z.zuletzt.filter(k => k !== key)].slice(0, 12); ls.set("zuletzt", Z.zuletzt);
  { const zeit = ls.get("zuletztZeit", {}); ls.set("zuletztZeit", Object.fromEntries(Z.zuletzt.map(k => [k, k === key ? Date.now() : zeit[k]]).filter(x => x[1]))); } // „Weiterarbeiten“ auf der Startseite

  const landOk = a => !a.land || (Z.land === "alle" ? landAn(a.land) : a.land === Z.land);
  const abschnitte = t.abschnitte.filter(landOk);
  const aufgaben = t.aufgaben.map((a, i) => ({ ...a, i })).filter(landOk);
  const lpRefs = t.lehrplan.map(id => Z.knoten[id]).filter(Boolean).filter(r => !RAHMEN[r.land] && planAn(r.land, r.key) && (Z.land === "alle" || r.land === Z.land))
    .sort((a, b) => LAND_REIHE.indexOf(a.land) - LAND_REIHE.indexOf(b.land));
  const kmkRefs = t.lehrplan.map(id => Z.knoten[id]).filter(r => r && r.land === "kmk" && planAn(r.land, r.key));
  const prRefs = t.lehrplan.map(id => Z.knoten[id]).filter(r => r && r.land === "pr" && planAn(r.land, r.key)).sort((a, b) => prRang(a.k.id) - prRang(b.k.id));

  const druckmat = await (window.Druckmaterial?.daten() || []), druckOrt = "thema:" + key; if (!da()) return;   // fertiges Material, nur mit Code (js/druckmaterial.js)
  const teile = [];
  const tm = { ...t, abschnitte }, medien = window.Mediathek?.fuer(key, tm) || [];
  /* Heftbeiträge stehen nur im Reiter „Zeitschriften“; Ideen im Text, die einen davon beschreiben, kommen dort dazu */
  const heftListe = Z.zsThema[id] || [], heftIdeen = new Map(), nIdeen = heftListe.filter(a => a.art === "Unterrichtsidee").length;
  const ideenVerweis = nIdeen ? `<button class="th-verweis" data-heftideen>${nIdeen === 1 ? "Eine Unterrichtsidee" : nIdeen + " Unterrichtsideen"} aus Zeitschriften${ICON.rechts}</button>` : "";
  /* Thema angelegt, aber noch ohne Inhalt: nur der Lehrplanbezug, keine leeren Reiter */
  const ohneInhalt = !abschnitte.length && !aufgaben.length && !t.werkzeuge.length && !heftListe.length && !medien.length && !druckmat.some(m => m.orte.includes(druckOrt));
  for (const key of ABSCHNITT_REIHE) {
    if (ohneInhalt && ["beispiel", "blaetter", "aufgaben"].includes(key)) continue;
    if (key === "mediathek") { if (medien.length) teile.push({ key, name: Mediathek.titel(medien), html: '<div id="medPlatz"></div>' }); continue; }   // Bilder, Klexikon, Tiere, Wortschatz … (js/mediathek.js)
    if (key === "beispiel") { teile.push({ key, html: `<div id="themaBeispiel"></div>` }); continue; }
    if (key === "blaetter") { teile.push({ key, html: `<div id="themaBlaetter" class="tb-warten"></div>` }); continue; }
    if (key === "ausdrucken") { if (druckmat.some(m => m.orte.includes(druckOrt))) teile.push({ key, html: `<div id="themaDruck"></div>` }); continue; }
    if (key === "aufgaben") teile.push({ key, html: `<div class="vorschlaege" id="vorschlaege"><div class="vs-raster">${'<div class="vk leer"></div>'.repeat(4)}</div></div>` });
    else if (key === "werkzeug" && t.werkzeuge.length) teile.push({ key, html: `<div id="werkzeuge"></div>` });
    else if (key === "zeitschriften" && heftListe.length) teile.push({ key, html: `<div id="themaHefte"></div>` });
    else if (key === "ideen" && heftListe.length) {
      const da = abschnitte.filter(a => a.key === key).map(a => {
        const { rest, ideen } = ThemaHefte.trennen(a.html, heftListe);
        ideen.forEach((l, k) => heftIdeen.set(k, [...(heftIdeen.get(k) || []), ...l]));
        return { key, land: a.land, html: rest && `<div class="text">${kleinBilder(rest, "steck-klein")}</div>` };
      }).filter(a => a.html);
      if (ideenVerweis) da.length ? da[0].html = ideenVerweis + da[0].html : da.push({ key, html: ideenVerweis });
      teile.push(...da);
    }
    else if (key === "lehrplan" && lpRefs.length) teile.push({ key, html: `<div class="lp-laender">${LAND_REIHE.filter(l => lpRefs.some(r => r.land === l)).map(l => `
        <div class="lp-land"><div class="lp-land-k"><b>${LAENDER[l][1]}</b>${LAENDER[l][0]}</div>${lpRefs.filter(r => r.land === l).map(r => `
        <a class="lp-ref" href="#/lehrplan/${r.key}/${r.land}/${r.k.id}">${r.plan.fassung ? `<span class="lk">${esc(r.plan.fassung)}</span>` : ""}
        <span><b>${esc(r.k.titel)}</b><small>${esc(r.stufe)} · ${esc(r.bereich)}${r.k.seite ? ` · S. ${esc(r.k.seite)}` : ""}</small></span></a>`).join("")}</div>`).join("")}</div>` });
    else if (key === "bildungsstandards" && kmkRefs.length) teile.push({ key, html: `<div class="lehrplan-bezug">${kmkRefs.map(r => `
        <a class="lp-ref" href="#/lehrplan/${r.key}/kmk/${r.k.id}"><span class="lk">KMK</span>
        <span><b>${esc(r.k.titel)}</b><small>${esc(r.kurz)} · S. ${esc(r.k.seite)}</small></span></a>`).join("")}</div>` });
    else if (key === "perspektivrahmen" && prRefs.length) teile.push({ key, html: `<div class="lehrplan-bezug">${prRefs.map(r => `
        <a class="lp-ref" href="#/lehrplan/${r.key}/pr/${r.k.id}"><span class="lk">${esc(prKurz(r))}</span>
        <span><b>${esc(prTitel(r))}</b><small>${esc(r.kurz)} · S. ${esc(r.k.seite)}</small></span></a>`).join("")}</div>` });
    else for (const a of abschnitte.filter(a => a.key === key)) {
      const inner = `<div class="text">${kleinBilder(a.html, "steck-klein")}</div>`;
      teile.push({ key, land: a.land, html: inner });
    }
  }
  const qListe = themaQuellen(t, id, abschnitte, aufgaben, [...lpRefs, ...kmkRefs, ...prRefs]);
  if (qListe.length) teile.push({ key: "quellen", html: `<div class="apa-liste apa-inline">${qListe.map(q => `<p>${q.html}${q.auf ? ` <a class="apa-auf" href="#" data-buch="${esc(q.auf)}" data-tip="Öffnen" aria-label="Öffnen">${BUCH_SVG}</a>` : ""}</p>`).join("")}</div>` });
  const reiter = THEMA_REITER.filter(r => teile.some(s => r[2].includes(s.key)));
  const gemerkt = Z.merk.includes(key), il = window.Themenbild?.von({ fach, id });
  haupt().innerHTML = `
    <div class="thema-kopf${il ? " mit-bild" : ""}" id="themaKopf">
      ${il ? `<div class="tbild il"><img src="${esc(il.src)}" alt=""></div>` : t.bild || !FAECHER[t.fach]?.spaeter ? `<div class="tbild">${t.bild ? `<img src="${esc(t.bild)}" alt="">` : ""}</div>` : ""}
      <div class="tn-text"><h1>${esc(t.titel)}</h1>
        <div class="meta">${klChips(t.klassen)}<span class="kurz">${esc(t.kurz)}</span>${buchChips(t)}</div>
      <div class="aktionen">
        <button data-tip="Stunde planen" aria-label="Stunde planen" class="plan-knopf" id="planKnopf"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.500 15.500h5"/></svg><span>Stunde planen</span></button>
        <button data-tip="An die Tafel (t)" id="tafelKnopf"><svg viewBox="0 0 24 24"><rect x="3" y="3.5" width="18" height="12" rx="1.5"/><path d="M7.5 21l2.5-5.5M16.5 21L14 15.5M10 7.5l4 2-4 2z"/></svg></button>
        <button data-tip="${gemerkt ? "Gemerkt" : "Merken"}" id="merkKnopf" class="${gemerkt ? "an" : ""}">${ICON.merk}</button>
        ${fach === "deutsch" && NACHSCHLAGEN_ORT[id] && window.Hefte?.frei() ? `<button class="nach-knopf" data-tip="Nachschlagen" aria-label="Nachschlagen">${NACHSCHLAGEN_IC}<span>Nachschlagen</span></button>` : ""}
      </div></div>
    </div>
    ${t.feld && FELDER[t.feld] ? feldLeiste({ ...t, id }) : ""}
    <div class="mit-leiste thema-seite" id="mitLeiste">
      <nav class="seitenleiste" id="leiste"></nav>
      <div class="inhalt">${teile.map((s, i) => `
        <section class="abschnitt" id="a-${s.key}${s.land ? "-" + s.land : ""}" data-key="${s.key}" data-land="${s.land ? LAENDER[s.land][1] : ""}" data-name="${esc((s.name || ABSCHNITT_NAME[s.key]) + (s.land ? " " + LAENDER[s.land][1] : ""))}">
          <h2>${s.name || ABSCHNITT_NAME[s.key]}${s.land ? `<span class="land">${LAENDER[s.land][1]}</span>` : ""}${s.key === "quellen" ? `<span class="h2-zusatz">APA</span><button class="knopf leise" id="quKopie">${ICON.kopie}<span>Kopieren</span></button>` : ""}${s.key === "blaetter" || s.key === "zeitschriften" ? klassenWahl() : ""}</h2>${s.html}</section>`).join("")}
      </div>
    </div>`;

  $(".nach-knopf")?.addEventListener("click", () => { location.hash = "#/nachschlagen/" + NACHSCHLAGEN_ORT[id]; });
  if ($(".th-feld")) window.Mobil?.unterleiste($(".th-feld"));
  ThemaNav.kopf({ titel: t.titel, zurueck: { href: `#/${fach}/${t.bereich}`, name: bereichName(fach, t.bereich) }, wahl: g => themaReiter(g, true),
    reiter: reiter.map(r => ({ id: r[0], name: r[1], kurz: { hefte: "Hefte", material: "Material" }[r[0]], n: r[0] === "hefte" ? heftListe.length : 0 })) });
  { const p = $("#medPlatz"); if (p) { Mediathek.einbau(p, key, tm);
    const h = $('.abschnitt[data-key="sachinfo"]>h2');   // Handy: Dort gibt es keine Seitenleiste, der Knopf springt nach unten
    if (h) { const k = document.createElement("button"); k.type = "button"; k.className = "knopf pfo-hin"; k.innerHTML = medien[0].ic + `<span>${esc(Mediathek.titel(medien))}</span>`; k.onclick = () => p.closest(".abschnitt").scrollIntoView({ behavior: "smooth" }); h.appendChild(k); } } }
  if (t.werkzeuge.length && window.Werkzeuge) {
    const box = $("#werkzeuge");
    for (const w of t.werkzeuge) Werkzeuge.zeige(w, box);
  }
  { const box = $("#themaBeispiel"); if (box) Promise.all([cssLaden("css/planung-beispiele.css"), window.Beispielstunden || ladeSkript("js/planung-beispiele.js")]).then(() => Beispielstunden.themenKarte(box, key)).catch(() => box.closest(".abschnitt")?.remove()); }
  { const box = $("#themaBlaetter"); if (box) ersteSicht(box).then(() => Promise.all([cssLaden("css/planung.css"), cssLaden("css/planung-beispiele.css"), window.Beispielstunden || ladeSkript("js/planung-beispiele.js")]))
    .then(() => box.isConnected && ThemaBlaetter.zeige(box, { key, klassen: Z.klassen, kern: blattKern })).catch(e => { console.error(e); box.closest(".abschnitt")?.remove(); }); }
  { const box = $("#themaDruck"); if (box) Druckmaterial.einbau(box, druckOrt); }
  vorschlaegeZeigen(t, key);
  if ($("#themaHefte")) {
    const zeigen = () => ThemaHefte.zeige($("#themaHefte"), { thema: id, liste: heftListe, ideen: heftIdeen, klassenwahl: Z.klassen, chips: a => zsThemenChips(a, id),
      neu: () => { if ($("#themaReiter a.aktiv")?.dataset.g === "hefte") themaLeiste(); } });
    zeigen();
    $$("[data-heftideen]").forEach(b => b.onclick = () => { ThemaHefte.rubrik(id, "Unterrichtsidee"); zeigen(); themaReiter("hefte", true); });
  }
  if ($("#quKopie")) $("#quKopie").onclick = () => apaKopieren(qListe, $("#quKopie"), $(".apa-inline"));
  $("#tafelKnopf").onclick = () => window.Tafel?.insTafeltool({ ...t, fach, id });
  $("#planKnopf").onclick = async e => {
    const k = e.currentTarget; k.disabled = true;
    try { await planungLaden(); } catch { k.disabled = false; return; }
    Planung.init({ Z, LAENDER, planAn, thema }); location.hash = "#/gestalten/planung/" + Planung.neuZuThema(key);
  };
  $("#merkKnopf").onclick = e => {
    const i = Z.merk.indexOf(key);
    i < 0 ? Z.merk.push(key) : Z.merk.splice(i, 1);
    speichern(); e.currentTarget.classList.toggle("an", i < 0); e.currentTarget.dataset.tip = i < 0 ? "Gemerkt" : "Merken";
  };
  $$('.abschnitt[data-key="versuche"] .text, .abschnitt[data-key="ideen"] .text').forEach(box => {
    if (!box.querySelector("h4")) return;
    const karten = document.createElement("div"); karten.className = "versuch-karten";
    let k = null;
    [...box.childNodes].forEach(n => {
      if (n.nodeName === "H4") { k = document.createElement("div"); k.className = "versuch"; karten.appendChild(k); }
      (k || karten).appendChild(n);
    });
    box.replaceWith(karten);
  });
  $$(".rezept-alle").forEach(box => {
    const an = new Set();
    const filtern = () => {
      const g = [...an].filter(f => f.startsWith("g:")).map(f => f.slice(2)), ohne = an.has("ohne");
      $$(".rezept", box).forEach(r => r.classList.toggle("versteckt", (ohne && !r.dataset.ohne) || (g.length > 0 && !g.includes(r.dataset.gruppe))));
    };
    $$(".rz-f", box).forEach(b => b.onclick = e => { e.stopPropagation(); const f = b.dataset.f; an.has(f) ? an.delete(f) : an.add(f); b.classList.toggle("an", an.has(f)); filtern(); });
  });
  $$('.abschnitt[data-key="versuche"] .versuch, .abschnitt[data-key="ideen"] .versuch').forEach(k => {
    const ref = [...k.querySelectorAll(".quelle[data-buch]")].map(q => q.dataset.buch.split("|")).find(([id, r]) => (id === "lkbm" || r.includes(":")) && Z.mat?.[r])?.[1];
    if (!ref || !Z.mat?.[ref]) return;
    const b = document.createElement("button"); b.className = "mat-blatt"; b.dataset.matblatt = ref;
    b.innerHTML = ICON.blatt + "Original öffnen"; b.dataset.tip = "Originalseite als Pop-up, PDF speichern";
    k.appendChild(b);
  });
  eintragBelege();
  ideenKacheln();
  themaListen();
  eintraegeAnklickbar();
  sachinfoRaster();
  { const q = new URLSearchParams(location.hash.split("?")[1] || ""), sp = q.get("spiel"), ab0 = q.get("abschnitt"), inMed = medien.some(s => s.id === ab0), ab = inMed ? "mediathek" : ab0;
    const k = sp && $(`.spiel-raster > .spiel[data-spiel="${CSS.escape(sp)}"]`), ziel = k || (ab && $(`#a-${CSS.escape(ab)}`));
    const g = ziel ? reiterVon(ziel.closest(".abschnitt")?.dataset.key) : sessionStorage.getItem("gsp.reiter." + key);
    themaReiter(reiter.some(r => r[0] === g) ? g : reiter[0]?.[0], false);
    if (inMed && ziel) Mediathek.oeffne(ab0);
    if (ziel) setTimeout(() => { ziel.scrollIntoView({ block: k ? "center" : "start" }); if (k) spielAuf(k); }, 60); }
  { let vor = false; $("#themaReiter")?.addEventListener("pointerover", e => { if (!vor && e.target.closest('[data-g="material"]')) { vor = true; blattKern().catch(() => { }); } }); }
}

/* Reiter der Themenseite zeigen: nur dessen Abschnitte, Seitenleiste neu, Raster nachmessen */
function themaReiter(g, scrollen) {
  const nav = $("#themaReiter"), r = THEMA_REITER.find(x => x[0] === g);
  const alle = $$("#mitLeiste > .inhalt > .abschnitt");
  const zeigen = s => !nav || !r || r[2].includes(s.dataset.key);
  alle.forEach(s => s.hidden = !zeigen(s));
  if (nav) $$("a", nav).forEach(a => a.classList.toggle("aktiv", a.dataset.g === g));
  if (r) { const m = location.hash.match(/^#\/thema\/([^/?]+\/[^/?]+)/); if (m) sessionStorage.setItem("gsp.reiter." + decodeURIComponent(m[1]), g); }
  themaLeiste();
  steckRaster(); $$(".ideen-mauer").forEach(mauerNeu); $$(".si-raster").forEach(siPacken);
  if (scrollen) {
    const kopfUnten = $("#kopf").offsetHeight, y = scrollY + $("#mitLeiste").getBoundingClientRect().top - kopfUnten;
    if (y < scrollY) scrollTo(0, Math.max(0, y));
  }
}

/* Seitenleiste aus den sichtbaren Abschnitten */
function themaLeiste() {
  ThemaNav.leiste($$("#mitLeiste > .inhalt > .abschnitt").filter(s => !s.hidden).map(s => ({ id: s.id, name: s.dataset.name, key: s.dataset.key, land: s.dataset.land })));
}

/* Einheitliche Listen: Unterrichtsideen, Spiele, Medien als Zeilen; Differenzierung als Karten; typische Fehler als Karten */
function themaListen() {
  const istKarte = ul => { const li = [...ul.children]; return li.length > 1 && li.length <= 8 && li.every(l => l.firstElementChild?.tagName === "STRONG" && l.firstChild === l.firstElementChild && /:\s*$/.test(l.firstElementChild.textContent)); };
  $$('.abschnitt[data-key="fehler"] .text > ul').forEach(u => u.classList.add("fehler-karten"));
  $$('.abschnitt[data-key="differenzierung"] .text > ul').forEach(u => u.classList.add(istKarte(u) ? "diff-karten" : "zeilen"));
  $$('.abschnitt:is([data-key="ideen"], [data-key="spiele"], [data-key="medien"]) .text > ul').forEach(u => u.classList.add("zeilen"));
}

/* Spiele und Ideen: Gilt eine einzige Angabe an der Zwischenüberschrift für die ganze Liste, steht sie an jedem Eintrag ohne eigene Angabe.
   Bei mehreren Angaben an der Überschrift ist unklar, welche zum Eintrag gehört – dann bleiben sie oben. */
function eintragBelege() {
  $$('.abschnitt:is([data-key="ideen"], [data-key="spiele"]) h4').forEach(h => {
    const q = $$(".quelle", h);
    if (q.length !== 1 || q[0].dataset.ziele) return;
    const inhalt = [];
    for (let n = h.nextElementSibling; n && n.tagName !== "H4"; n = n.nextElementSibling) inhalt.push(n);
    const li = inhalt.filter(n => n.tagName === "UL").flatMap(u => [...u.children]);
    if (!li.length) return;
    li.filter(l => !$(".quelle, .ohnebeleg", l)).forEach(l => {
      const s = document.createElement("span"); s.className = "quellen-am"; s.append(q[0].cloneNode(true)); l.append(" ", s);
    });
    q[0].hidden = inhalt.every(n => n.tagName === "UL") && li.every(l => $(".quelle", l));
  });
}
/* Spiele und Ideen als Zeilen: Klick irgendwo auf den Eintrag öffnet seine (erste) Quelle auf der angegebenen Seite.
   Mit der Tastatur geht es über die Seitenangabe selbst. */
function eintraegeAnklickbar() {
  $$('.abschnitt:is([data-key="ideen"], [data-key="spiele"]) ul.zeilen > li').forEach(li => {
    const q = $$(".quelle[data-buch]", li).find(x => { const b = buchFinde(x.dataset.buch.split("|")[0]); return !b || !nurMitCode(b) || window.Hefte?.frei(); });
    if (!q) return;   // ohne Code ist die Angabe zu eigener Literatur kein Link
    li.classList.add("mit-quelle");
    li.onclick = e => { if (!e.target.closest("a, button, .ohnebeleg") && !getSelection().toString()) q.click(); };
  });
}

/* Seitenangaben an Überschriften: je Werk eine Gruppe mit Buchzeichen, jede Seite nur einmal und einzeln anklickbar
   („S. 200, 206 · 206 · 207“ → „S. 200, 206, 207“). Der Titel steht in .h-t, die Angaben in .h-q (Aussehen in app.css, am Handy mobil.css). */
const SEITEN_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 2.5 4.5v13c4.5 0 7.5.5 9.5 2 2-1.5 5-2 9.5-2v-13c-4.5 0-7.5.5-9.5 2zM12 6.5v13"/></svg>`;
function kopfBelege(h) {
  const q = $$(".quelle", h).filter(a => !a.hidden), t = document.createElement("span"); t.className = "h-t";
  t.append(...[...h.childNodes].filter(n => n.nodeType === 3 || !n.matches(".quelle, .h-q, .ohnebeleg")));
  t.normalize(); if (t.lastChild?.nodeType === 3) t.lastChild.textContent = t.lastChild.textContent.trimEnd();
  h.prepend(t); h.classList.add("h-kopf");
  if (!q.length) return;
  const werke = new Map(), ziele = a => a.dataset.ziele ? a.dataset.ziele.split(" ") : null;
  q.forEach(a => {
    const id = (a.dataset.buch || "").split("|")[0], w = werke.get(id) || werke.set(id, { seiten: [], sonst: [] }).get(id);
    const m = /^(?:S\.\s*)?(\d+(?:\s*[–-]\s*\d+)?(?:,\s*\d+(?:\s*[–-]\s*\d+)?)*)$/.exec(a.textContent.trim());
    if (!m || !/^\d+$/.test(a.dataset.buch.split("|")[1] || "")) { w.sonst.push(a); return; }
    m[1].split(",").forEach(x => { const [von, bis = von] = x.split(/[–-]/).map(Number); w.seiten.push({ a, von, bis, z: ziele(a) }); });
  });
  const box = document.createElement("span"); box.className = "h-q";
  let zahl = 0;
  werke.forEach(({ seiten, sonst }, id) => {
    const g = document.createElement("span"); g.className = "q-werk";
    /* Seite, die schon in einer anderen Angabe steckt, geht darin auf; ohne Ziele gilt die Angabe für den ganzen Abschnitt */
    const l = [];
    seiten.sort((x, y) => x.von - y.von || y.bis - x.bis).forEach(s => {
      const da = l.find(x => x.von <= s.von && x.bis >= s.bis);
      if (da) da.z = da.z && s.z ? [...new Set([...da.z, ...s.z])] : null; else l.push(s);
    });
    if (l.length) g.innerHTML = SEITEN_SVG;
    l.forEach((s, i) => {
      const a = s.a.cloneNode(), nr = s.bis > s.von ? `${s.von}–${s.bis}` : `${s.von}`;
      a.classList.remove("q-f"); a.dataset.buch = `${id}|${s.von}`; a.textContent = (i ? "" : "S.\u00a0") + nr;
      if (s.z) a.dataset.ziele = s.z.join(" "); else delete a.dataset.ziele;
      if (a.dataset.tip) a.dataset.tip = a.dataset.tip.replace(/ · S\. [\d\s,–-]+(?=\n|$)/, ` · S. ${nr}`).replace(/auf S\. \d+$/, `auf S. ${s.von}`);
      if (i) g.append(", "); g.append(a);
    });
    sonst.forEach(a => { if (g.childNodes.length) g.append(" "); g.append(a); });
    zahl += l.length + sonst.length; box.append(g);
  });
  $$(":scope > .h-q, :scope > .quelle:not([hidden])", h).forEach(x => x.remove());
  h.append(box); h.classList.toggle("viel", zahl > 6);
}

/* Sachinfo: ein Block je Unterthema (h4), angeordnet als Raster – kurze Blöcke nebeneinander, lange über zwei Spalten.
   Gelesen wird Block für Block, nie in Spalten hoch und runter. */
function sachinfoRaster() {
  $$('.abschnitt:not([data-key="ideen"], [data-key="spiele"]) > .text > h4').forEach(kopfBelege);
  $$('.abschnitt:is([data-key="sachinfo"], [data-key="ziele"]) > .text').forEach(text => {
    const r = document.createElement("div"); r.className = "si-raster";
    let b = null;
    [...text.childNodes].forEach(n => {
      if (n.nodeType === 3 && !n.textContent.trim()) return;
      if (n.nodeName === "H4" || !b) { b = document.createElement("div"); b.className = "si-b" + (n.nodeName === "H4" ? "" : " si-kopf"); r.appendChild(b); }
      b.appendChild(n);
    });
    text.appendChild(r);
    $$(".si-b", r).forEach(b => {
      const tab = $("table.tab", b), sp = tab ? Math.max(...[...tab.rows].map(z => z.cells.length)) : 0;
      if (b.textContent.length > 1400 || sp >= 4) b.classList.add("lang");
      // Tabellen, Merkkästen und Bilder schweben rechts neben dem Text – nur, wenn genug Text daneben fließt
      const rand = $$(":scope > table.tab, :scope > .merke, :scope > figure", b).filter(x => !(x.matches("table") && (x.rows[0]?.cells.length > 3 || x.rows.length > 14)));
      const danach = x => { let t = 0; for (let e = x.nextElementSibling; e; e = e.nextElementSibling) t += e.textContent.length; return t; };
      rand.filter(x => danach(x) > 350).forEach(x => x.classList.add("si-rand"));
      $$(":scope > ul", b).forEach(u => { const li = [...u.children]; if (li.length >= 6 && li.every(l => l.textContent.length < 180)) u.classList.add("si-zweier"); });
    });
    if (r.children.length === 1) r.firstElementChild.classList.add("si-kopf");
    siKlappen(r);
    siPacken(r);
    const ro = new ResizeObserver(() => { cancelAnimationFrame(r._f); r._f = requestAnimationFrame(() => siPacken(r)); });
    ro.observe(r); $$(".si-b", r).forEach(b => ro.observe(b));
    document.fonts?.ready.then(() => siPacken(r));
  });
}
/* Handy: lange Sachinfos zeigen nur die Überschriften, Antippen klappt auf (die Regeln dazu gelten nur im schmalen Fenster, siehe mobil.css).
   Was offen war, bleibt offen, wenn man auf die Seite zurückkommt. */
const siOffen = new Map();
function siKlappen(r) {
  const bs = $$(":scope > .si-b", r).filter(b => b.firstElementChild?.nodeName === "H4");
  if (!r.closest('[data-key="sachinfo"]') || bs.length < 4 || r.textContent.length < 5000) return;
  const seite = location.hash.split("?")[0], offen = siOffen.get(seite) || bs.map((b, i) => i === 0);
  siOffen.set(seite, offen);
  const alle = document.createElement("button"); alle.className = "si-alle";
  const zeigen = () => {
    bs.forEach((b, i) => { b.classList.toggle("zu", !offen[i]); b._knopf.setAttribute("aria-expanded", !!offen[i]); });
    alle.textContent = bs.every((b, i) => offen[i]) ? "Alle zuklappen" : "Alle aufklappen";
  };
  bs.forEach((b, i) => {
    b.classList.add("klapp");
    const h = b.firstElementChild, k = b._knopf = document.createElement("button");
    k.className = "si-pfeil"; k.setAttribute("aria-label", "Auf- oder zuklappen"); k.innerHTML = '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
    h.appendChild(k);
    h.addEventListener("click", e => {
      if (innerWidth > 700 || e.target.closest("a, .quelle, .ohnebeleg, button:not(.si-pfeil)")) return;
      offen[i] = !offen[i]; zeigen();
    });
  });
  alle.onclick = () => { const auf = !bs.every((b, i) => offen[i]); bs.forEach((b, i) => offen[i] = auf); zeigen(); };
  r.closest(".abschnitt").querySelector("h2").appendChild(alle);
  zeigen();
}
function siPacken(r) {
  if (!r.isConnected || !r.offsetParent) return;
  const W = r.clientWidth, GAP = 44, n = innerWidth < 700 ? 1 : Math.max(1, Math.min(4, Math.floor((W + GAP) / (560 + GAP))));
  const bs = [...r.children];
  const sig = n + "|" + W + "|" + bs.map(b => b.scrollHeight).join(",");
  if (r._sig === sig) return;
  r.classList.toggle("ein", n === 1);
  if (n === 1) { bs.forEach(b => { b.style.gridColumn = b.style.gridRow = ""; b.classList.remove("breit"); }); r.style.gridTemplateColumns = ""; r._sig = sig; return; }
  r.style.gridTemplateColumns = `repeat(${n}, minmax(0, 1fr))`;
  // Höhen messen: jeder Block einspaltig, lange Blöcke zusätzlich zweispaltig
  const ABST = 30, einh = px => Math.ceil((px + ABST) / 2);
  const kopf = b => b.classList.contains("si-kopf"), nutzt = b => !!b.querySelector(".si-rand, ul.si-zweier, table.tab tr > :nth-child(4)"),
    lang = b => b.classList.contains("lang") && n > 1 && nutzt(b), kand = b => lang(b) || (n > 1 && b.textContent.length > 800 && nutzt(b));
  const miss = (b, w) => { b.classList.toggle("breit", w > 1); b.style.gridRow = "auto"; b.style.gridColumn = `1 / span ${w}`; return einh(b.getBoundingClientRect().height); };
  const u1 = bs.map(b => kopf(b) ? 0 : miss(b, 1)), u2 = bs.map(b => kopf(b) ? miss(b, n) : kand(b) ? miss(b, Math.min(n, 2)) : 0);
  const tabBreit = i => lang(bs[i]) && !!bs[i].querySelector("table.tab tr > :nth-child(4)");
  const u3 = bs.map((b, i) => n > 2 && tabBreit(i) ? miss(b, n) : 0);
  // Anordnung planen: Blöcke der Reihe nach in die niedrigste Spalte; Löcher später mit kleinen Blöcken füllen
  const planen = (breit, vorab = -1) => {
    const h = Array(n).fill(0), loecher = [], pos = [], q = bs.map((b, i) => i);
    if (vorab >= 0) { q.splice(q.indexOf(vorab), 1); q.splice(kopf(bs[0]) ? 1 : 0, 0, vorab); }
    const W_ = i => { if (kopf(bs[i])) return n; const b = breit(i); return b === true ? Math.min(n, 2) : b > 1 ? b : 1; };
    const U = i => kopf(bs[i]) ? u2[i] : W_(i) > 2 ? u3[i] : W_(i) > 1 ? u2[i] : u1[i];
    const best = w => { let c = 0, z = Infinity; for (let s = 0; s <= n - w; s++) { const m = Math.max(...h.slice(s, s + w)); if (m < z) { z = m; c = s; } } return [c, z]; };
    let loch = 0;
    while (q.length) {
      const i = q[0], w = W_(i), u = U(i);
      if (w === 1) {
        const l = loecher.findIndex(x => x.bis - x.von >= u);
        if (l >= 0) { const x = loecher[l]; pos[i] = [x.c, x.von, 1, u]; x.von += u; if (x.bis - x.von < 30) loecher.splice(l, 1); q.shift(); continue; }
      }
      let [c, z] = i === vorab ? [n - w, Math.max(...h.slice(n - w))] : best(w);
      if (q.length === 1 && w < n) {   // letzter Block: in die Spalte, die unten am wenigsten Leerraum lässt
        let gut = Infinity;
        for (let s = 0; s <= n - w; s++) { const zz = Math.max(...h.slice(s, s + w)), hh = h.map((x, k) => k >= s && k < s + w ? zz + u : x), m = Math.max(...hh), rest = hh.reduce((a, x) => a + m - x, 0); if (rest < gut) { gut = rest; c = s; z = zz; } }
      }
      if (w > 1 && h.slice(c, c + w).some(x => z - x > 30)) {
        const j = q.slice(1, 5).find(k => W_(k) === 1);
        if (j !== undefined) { let k = c; for (let m = c; m < c + w; m++) if (h[m] < h[k]) k = m; pos[j] = [k, h[k], 1, U(j)]; h[k] += U(j); q.splice(q.indexOf(j), 1); continue; }
      }
      for (let k = c; k < c + w; k++) { if (z - h[k] >= 30) loecher.push({ c: k, von: h[k], bis: z }); h[k] = z + u; }
      pos[i] = [c, z, w, u]; q.shift();
    }
    loch = loecher.reduce((a, x) => a + x.bis - x.von, 0);
    const H = Math.max(...h);
    return { pos, H, verlust: loch * 2.5 + h.reduce((a, x) => a + H - x, 0) / n + (vorab >= 0 ? 150 : 0) };
  };
  // Varianten vergleichen: lange Blöcke breit, einspaltig oder breit nur ohne Lücke – die mit dem wenigsten Leerraum gewinnt
  const ende = bs.length - 2;
  const varianten = [planen(i => lang(bs[i])), planen(() => false), planen(tabBreit), planen(i => kand(bs[i])),
    planen(i => tabBreit(i) || (i >= ende && kand(bs[i]))), planen(i => lang(bs[i]) || (i >= ende && kand(bs[i])))];
  // ein sehr langer Unterthemen-Block steht sonst allein am Ende: dann oben rechts beginnen, die übrigen laufen links daneben
  const sum = u1.reduce((a, x) => a + x, 0);
  u1.forEach((x, i) => { if (i > 0 && x > 0.15 * sum) varianten.push(planen(() => false, i), planen(tabBreit, i)); });
  if (n > 2 && bs.some((b, i) => tabBreit(i))) varianten.push(planen(i => tabBreit(i) ? n : lang(bs[i])), planen(i => tabBreit(i) ? n : false));
  const v = varianten.reduce((a, b) => b.verlust < a.verlust - 4 ? b : a);
  bs.forEach((b, i) => { const [c, z, w, u] = v.pos[i]; b.classList.toggle("breit", w > 1); b.style.gridColumn = `${c + 1} / span ${w}`; b.style.gridRow = `${z + 1} / span ${u}`; });
  r._sig = n + "|" + W + "|" + bs.map(b => b.scrollHeight).join(",");
}

/* Passende Arbeitsblatt-Bausteine zum Thema: Vorschau, neu würfeln, aufs Blatt legen */
const BLATT_SKRIPTE = ["kern", "praxis-grundschule", "jojo-mathe", "farbe", "muster", "bausteine-basis", "bausteine-mathe", "bausteine-deutsch", "woerter/tiere", "woerter/pflanzen", "woerter/natur", "woerter/mensch", "woerter/alltag", "woerter/feste", "woerter/sachthemen", "woerter/mathe", "woerter/portal", "woerter/merkwoerter", "woerter/gsg-saetze", "texte/lesetexte", "bausteine-mathe2", "bausteine-deutsch2", "bausteine-sache", "bausteine-sache2", "nachbarn-daten", "bausteine-bild", "bausteine-bzfe", "steckbrief-daten", "bausteine-steckbrief", "bausteine-gemuese", "bausteine-saatgut", "bausteine-ernte", "bausteine-nuetzlinge", "bausteine-kraeuter", "bausteine-obst", "bausteine-blumen", "bausteine-klettern", "bausteine-faerben", "bausteine-lebensraeume", "bausteine-gewaesser", "bausteine-schall", "../musik/zeichen", "bausteine-musik", "bausteine-zeit", "bausteine-ort", "bausteine-laute", "bausteine-luft", "bausteine-wasser", "bausteine-karte", "bausteine-schwimmen", "bausteine-brief", "bausteine-handschrift", "bausteine-rechtschreibung", "bausteine-sprachvielfalt", "bausteine-bilderbuch", "bausteine-kunst", "druckvorlagen-daten", "bausteine-druckvorlage", "bausteine-symmetrie", "bausteine-ohr", "stationen-schall", "stationen-luft", "stationen-schwimmen", "stationen-wasser", "stationen-magnetismus", "bausteine-stationen", "bausteine-ticket", "euro-neu-daten", "bausteine-vergleichen", "waldsymbole", "bausteine-wald", "bausteine-jahr", "bausteine-hochbeet", "bausteine-mathe3", "bausteine-mathe4", "bausteine-geo", "bausteine-lesespur", "wortfelder-daten", "bausteine-deutsch3", "bausteine-deutsch4", "bausteine-deutsch5", "bausteine-woerterbuch", "bausteine-deutsch6", "bausteine-deutsch7", "bausteine-mathe5", "bausteine-mathe6", "bausteine-wuerfelmaterial", "bausteine-malbus", "klassenleben-karten", "bausteine-klspiel", "bausteine-maerchen", "bewertung-daten", "bausteine-bewertung", "bausteine-reflexion", "textaufgaben-daten", "textaufgaben-wissen", "textaufgaben-rechnung", "bausteine-textaufgabe", "bausteine-textaufgabe2", "material-daten", "bausteine-material", "silben", "lesehilfe", "klassen", "bausteine-spiele", "bausteine-knobeln", "bausteine-sudoku", "../../../krimi/js/leute", "../../../krimi/js/leute-orte", "../../../krimi/js/zeichnen", "../../../krimi/js/vorrat-alltag", "../../../krimi/js/vorrat-antarktis", "../../../krimi/js/vorrat-buehne", "../../../krimi/js/vorrat-burg", "../../../krimi/js/vorrat-kairo", "../../../krimi/js/vorrat-masse", "../../../krimi/js/vorrat-nairobi", "../../../krimi/js/vorrat-paris", "../../../krimi/js/vorrat-sachen", "../../../krimi/js/vorrat-stadt", "../../../krimi/js/vorrat-tokio", "../../../krimi/js/vorrat-weltraum", "../../../krimi/js/vorrat-winter", "../../../krimi/js/vorrat-zoo", "../../../krimi/js/vorrat-zusatz", "../../../krimi/js/neu-stift", "../../../krimi/js/neu-alltag", "../../../krimi/js/neu-antarktis", "../../../krimi/js/neu-bahn", "../../../krimi/js/neu-buehne", "../../../krimi/js/neu-burg", "../../../krimi/js/neu-draussen", "../../../krimi/js/neu-kairo", "../../../krimi/js/neu-masse", "../../../krimi/js/neu-moebel", "../../../krimi/js/neu-nairobi", "../../../krimi/js/neu-paris", "../../../krimi/js/neu-stadt", "../../../krimi/js/neu-tokio", "../../../krimi/js/neu-weltraum", "../../../krimi/js/neu-winter", "../../../krimi/js/neu-wohnen", "../../../krimi/js/neu-zoo", "../../../krimi/js/neu-zusatz", "../../../krimi/js/faelle", "../../../krimi/js/kern", "../../../krimi/js/tipps", "krimi-schrift", "krimi-pruefen", "krimi-vorlagen", "krimi-tipps", "bausteine-krimi", "bausteine-tagbogen", "bausteine-erklaer", "bausteine-mregel", "sprachen", "bwgs/kern", "bwgs/lernen", "bwgs/sprache", "bwgs/rechtschreiben", "bwgs/schreiben", "bwgs/lesen", "bwgs/tests", "bwgs/klasse", "ssf/blaetter", "mmg/raetsel", "kartei/grammatik", "gsg/szenen", "bausteine-kurzaufgaben", "fachbegriffe-daten", "bausteine-fachbegriffe", "dre/kern", "dre/zahlen", "dre/rechnen", "dre/muster", "dre/groessen", "dre/sach", "regeln-deutsch", "verbformen-daten", "uebersichten-deutsch", "quellen", "qrcode-lib", "bausteine-qr", "bausteine-planen", "bausteine-druck", "bausteine-wortschatz", "stufen", "bausteine-designer", "bildquellen-daten", "bildquellen", "layout", "vorschlaege", "lehrplan-hilfe"];
/* ---------- Exkursion: Spielkarten (Abschnitt „Exkursion“) öffnen als Pop-up; Knöpfe legen Bausteine aufs Arbeitsblatt ---------- */
let spielAkt = null;
function spielAuf(karte) {
  const box = $("#spielInhalt"); spielAkt = karte;
  box.innerHTML = karte.querySelector("template").innerHTML;
  $("#spielDetail").hidden = false; box.scrollTop = 0;
}
function spielBlaettern(r) {
  if (!spielAkt) return;
  const alle = $$(".spiel", spielAkt.closest(".spiel-raster")), i = alle.indexOf(spielAkt);
  const n = alle[(i + r + alle.length) % alle.length]; if (n) spielAuf(n);
}
document.addEventListener("click", async e => {
  const k = e.target.closest?.(".spiel-raster > .spiel"); if (k) { spielAuf(k); return; }
  const b = e.target.closest?.("#spielInhalt .sp-blatt, .kl-blatt"); if (!b) return;
  if (b.classList.contains("an")) { location.hash = "#/arbeitsblatt"; return; }
  try { await blattKern(); } catch (err) { console.error(err); return; }
  const v = JSON.parse(b.dataset.baustein), doc = ABSpeicher.aktuell(), neu = AB.vorschlagBaustein(v);
  if (!doc.bs.some(x => x.typ !== "umbruch")) { const bl = AB.B[neu.typ]?.blatt?.(neu); if (bl) Object.assign(doc.s, bl); }
  const letzter = AB.B[neu.typ]?.zusammen && [...doc.bs].reverse().find(x => x.typ === neu.typ && !x.fest);
  if (!(letzter && AB.B[neu.typ].zusammen(letzter, neu))) doc.bs.push({ ...neu, id: AB.uid() });
  ABSpeicher.speichere(doc); zaehler();
  b.classList.add("an"); b.innerHTML = ICON.haken + "Auf dem Arbeitsblatt – öffnen";
});

async function blattKern() { await skripteLaden(BLATT_SKRIPTE); await ABSpeicher.init(); await AB.schriftenLaden(); }
const WUERFEL_IC = '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3.5"/><g style="fill:currentColor;stroke:none"><circle cx="9" cy="9" r="1.4"/><circle cx="15" cy="9" r="1.4"/><circle cx="9" cy="15" r="1.4"/><circle cx="15" cy="15" r="1.4"/></g></svg>';
const blattTitel = t => { const d = ABSpeicher.aktuell(); if (d && t?.titel && d.name === "Arbeitsblatt" && (d.s?.titel || "Arbeitsblatt") === "Arbeitsblatt") { d.name = t.titel; d.s.titel = t.titel; } };
/* Wartet, bis ein Element fast im Bild ist (rand px davor). Beim Seitenwechsel wird das Warten verworfen. */
let sichtBeobachter = null;
function ersteSicht(el, rand = 700) {
  return new Promise(ok => {
    sichtBeobachter ||= new Set();
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); sichtBeobachter.delete(io); ok(); } }, { rootMargin: `${rand}px 0px` });
    sichtBeobachter.add(io); io.observe(el);
  });
}
const sichtAbbrechen = () => { sichtBeobachter?.forEach(io => io.disconnect()); sichtBeobachter = null; };

async function vorschlaegeZeigen(t, key) {
  const box = $("#vorschlaege"); if (!box) return;
  /* Den Arbeitsblatt-Kern (ca. 5 MB) erst laden, wenn die Vorschläge fast im Bild sind */
  await ersteSicht(box);
  if (!box.isConnected) return;
  try { await blattKern(); } catch (e) { console.error(e); box.remove(); return; }
  if (!box.isConnected) return;
  const doc = ABSpeicher.aktuell();
  /* Übersetzungsdaten (1,3 MB) nur laden, wenn das Blatt eine andere Sprache eingestellt hat */
  try { await AB.sprachenBereit(doc); } catch (e) { console.error(e); } if (!box.isConnected) return;
  const liste = AB.vorschlaege(t).map(v => ({ ...v, ref: key + "|" + (v.ref || v.typ + "|" + (v.unter || "")) }));
  /* Wörterbuch-Daten (Duden, groß) nur laden, wenn ein Vorschlag sie braucht */
  if (liste.some(v => v.typ === "woerterbuch" || v.bs?.some(a => a.typ === "woerterbuch"))) { try { await skripteLaden(["woerter/gwb"]); } catch (e) { console.error(e); } if (!box.isConnected) return; }
  const imBlatt = v => doc.bs.find(b => b.vref === v.ref);
  /* fertige Arbeitsblätter (v.bs): mehrere Bausteine mit derselben vref */
  liste.forEach(v => { v.b = v.bs ? (imBlatt(v) ? doc.bs.filter(b => b.vref === v.ref) : AB.vorschlagBaustein(v)) : imBlatt(v) || AB.vorschlagBaustein(v); });
  const karte = (v, i) => {
    const an = !!imBlatt(v), off = box.querySelector(`.vk[data-i="${i}"]`)?.classList.contains("offen");
    const pv = AB.vorschauSvg(v.b, doc);
    return `<div class="vk ${an ? "gewaehlt" : ""} ${off ? "offen" : ""}" data-i="${i}">
      <div class="vk-bild" data-tip="${off ? "Verkleinern" : "Ganz zeigen"}">${pv.svg}</div>
      <div class="vk-fuss"><span class="vk-name">${esc(v.name)}${v.unter ? `<small>${esc(v.unter)}</small>` : ""}</span>
        <button class="vk-neu" data-tip="Neu erstellen">${WUERFEL_IC}</button>
        <button class="vk-plus" data-tip="${an ? "Auf dem Arbeitsblatt" : "Aufs Arbeitsblatt"}">${an ? ICON.haken : ICON.plus}</button></div></div>`;
  };
  const zeichne = i => { const el = box.querySelector(`.vk[data-i="${i}"]`); if (el) el.outerHTML = karte(liste[i], i); };
  box.innerHTML = `<div class="vs-raster">${liste.map(karte).join("")}</div>`;
  box.onclick = e => {
    const el = e.target.closest(".vk"); if (!el) return;
    const i = +el.dataset.i, v = liste[i];
    if (e.target.closest(".vk-plus")) {
      const da = imBlatt(v); if (!da) blattTitel(t);
      if (da) doc.bs = doc.bs.filter(b => v.bs ? b.vref !== v.ref : b !== da);
      else if (v.bs) { v.b = JSON.parse(JSON.stringify(v.b)).map(b => ({ ...b, id: AB.uid(), vref: v.ref })); if (!doc.bs.some(b => b.typ !== "umbruch")) { doc.name = v.titel; doc.s.titel = v.titel; } doc.bs.push(...v.b); }
      else { v.b = { ...JSON.parse(JSON.stringify(v.b)), id: AB.uid(), vref: v.ref }; { const bl = AB.B[v.b.typ]?.blatt?.(v.b); if (bl && !doc.bs.some(b => b.typ !== "umbruch")) Object.assign(doc.s, bl); } doc.bs.push(v.b); }
      ABSpeicher.speichere(doc); zaehler(); zeichne(i);
    } else if (e.target.closest(".vk-neu")) {
      const da = imBlatt(v), neu = AB.vorschlagBaustein(v);
      if (da && v.bs) { const alt = doc.bs.filter(b => b.vref === v.ref), i0 = doc.bs.indexOf(alt[0]); neu.forEach(b => b.vref = v.ref); doc.bs = doc.bs.filter(b => b.vref !== v.ref); doc.bs.splice(i0, 0, ...neu); ABSpeicher.speichere(doc); }
      else if (da) { neu.id = da.id; neu.vref = v.ref; doc.bs[doc.bs.indexOf(da)] = neu; ABSpeicher.speichere(doc); }
      v.b = neu; zeichne(i);
    } else if (e.target.closest(".vk-bild")) { el.classList.toggle("offen"); zeichne(i); }
  };
}

let beobachter;   // Markierung in der Seitenleiste des Lehrplans
/* ---------- Lehrplan ----------
   Eine Seite je Bereich (Seitenleisten-Eintrag); Knoten flach untereinander in einem Blatt.
   Bausteine eines Knotens: Text links, Kompetenzliste rechts; benannte Listen als Raster; Stufen (Schuleingangsphase/Kl. 4) als zwei Spalten. */
function blockSpalte(t) {
  if (/Schuleingangsphase und Klassenstufe/.test(t)) return "s0";
  if (/Schuleingangsphase$/.test(t)) return "s1";
  if (/Klassenstufe 4$|Klassenstufen 3\/4$/.test(t)) return "s2";
  return "s0";
}
// Fakultative Inhalte (im Lehrplan grau): ganze Punkte mit „~ “, Teile in {{…}}
const fakText = t => esc(t).replace(/\{\{(.+?)\}\}/g, '<span class="fak">$1</span>').replace(/(^|[\s(„])\*([^*\s][^*]*?)\*(?=[\s,.;:)“]|$)/g, '$1<em>$2</em>');
const punkte = h => { const t = h.split(/\s+•\s+/); return t.length < 2 ? h : `${t[0]}<ul class="lp-pu">${t.slice(1).map(x => `<li>${x}</li>`).join("")}</ul>`; };
function listeHtml(l, kl = "") {
  return `<ul class="${kl}">${l.map(i => { const e = i.length - i.replace(/^\t+/, "").length, t = i.replace(/^\t+/, ""), fak = t.startsWith("~ ");
    return `<li class="${e ? "e" + e : ""}${fak ? " fak" : ""}">${punkte(fakText(fak ? t.slice(2) : t))}</li>`; }).join("")}</ul>`;
}
let lpPr = false;
// „DAH SOWI 2“ / „TB NAWI 4“ im Perspektivrahmen verlinken
const PR_P = { SOWI: "sowi", NAWI: "nawi", GEO: "geo", HIST: "hist", TE: "te" };
const prLinks = h => lpPr ? h.replace(/\b(DAH|TB) (SOWI|NAWI|GEO|HIST|TE) (\d)\b/g, (m, a, p, n) => `<a class="pr-ver" href="#/lehrplan/sachunterricht/pr/pr-${PR_P[p]}-${a.toLowerCase()}${n}">${m}</a>`) : h;
function prKopf(titel) {
  const i = titel.indexOf(" · ");
  if (i < 0) return esc(titel);
  const kz = titel.slice(0, i), kl = /^DAH/.test(kz) ? "dah" : /^TB/.test(kz) ? "tb" : "ls";
  return `<span class="kz ${kl}">${esc(kz)}</span>${esc(titel.slice(i + 3))}`;
}
const lpLaenge = x => x.p.join(" ").length + x.l.join(" ").length + (x.o || []).reduce((a, [, t]) => a + t.length, 0);
// kurze Einleitung vor einer Liste („Die Schülerinnen und Schüler können“) gehört zur Liste
const istLeit = t => (t.length < 70 && !/[.!?]$/.test(t.trim())) || (t.length < 240 && /:\s*$/.test(t));
// Fußnoten des Lehrplans („⁸ Grundaufgaben sind …“) klein und grau
const absatz = t => { const h = punkte(prLinks(fakText(t))); if (/^[⁰¹²³⁴⁵⁶⁷⁸⁹]+ /.test(t)) return `<p class="lp-fn">${h}</p>`; return h.includes("<ul") ? `<div class="lp-p">${h.replace(/^([^<]*)/, "<p>$1</p>")}</div>` : `<p>${h}</p>`; };
function listeBox(x, mitTitel = true) {
  const p = x.p.slice(), lead = p.length && istLeit(p[p.length - 1]) && x.l.length ? p.pop() : "";
  const lang = x.l.length >= 6 && x.l.every(t => t.length < 95);
  return `${mitTitel && x.t ? `<div class="lp-bt">${esc(x.t)}</div>` : ""}${p.map(absatz).join("")}${lead ? `<div class="lp-leit">${prLinks(fakText(lead))}</div>` : ""}${x.l.length ? prLinks(listeHtml(x.l, lang ? "lp-sp" : "")) : ""}`;
}
// ein Lauf unbenannter Blöcke: in Abschnitte mit je höchstens einer Liste teilen (jede Liste behält ihre Einleitung)
function laufHtml(bs) {
  const seg = []; let cur = [];
  bs.forEach(x => {
    if (x.l.length && cur.some(y => y.l.length)) {
      // Einleitungsabsätze am Ende des alten Abschnitts gehören zur neuen Liste
      const mit = []; while (cur.length && !cur[cur.length - 1].l.length && cur[cur.length - 1].p.some(istLeit)) mit.unshift(cur.pop());
      seg.push(cur); cur = [...mit, x];
    } else cur.push(x);
  });
  if (cur.length) seg.push(cur);
  return seg.map(abschnittHtml).join("");
}
function abschnittHtml(bs) {
  const ps = [], ls = []; let lead = "";
  bs.forEach(x => { const p = x.p.slice(); if (x.l.length && p.length && istLeit(p[p.length - 1])) lead = p.pop(); ps.push(...p); ls.push(...x.l); });
  const pl = ps.join(" ").length, lc = ls.join(" ").length + ls.length * 45;
  if (pl > 260 && ls.length >= 3 && pl < lc * 2.1 && lc < pl * 2.4)
    return `<div class="lp-tl"><div class="lp-text">${ps.map(absatz).join("")}</div><div class="lp-liste">${lead ? `<div class="lp-leit">${prLinks(fakText(lead))}</div>` : ""}${prLinks(listeHtml(ls, ls.length >= 4 ? "lp-sp" : ""))}</div></div>`;
  return bs.map(x => `<div class="lp-b">${listeBox(x)}</div>`).join("");
}
/* Kleine Anzeigen im Fließtext (HTML aus den Themendateien) auf Vorschaubilder umstellen; das Original steht in data-gross (Lupe).
   klasse: nur Bilder mit dieser Klasse, sonst alle */
function kleinBilder(html, klasse) {
  return html.replace(/<img\b([^>]*?)\ssrc="(bilder\/[^"]+)"/g, (m, vor, src) => {
    if (klasse && !new RegExp(`class="[^"]*\\b${klasse}\\b`).test(vor)) return m;
    const v = kleinBild(src);
    return v === src ? m : `<img${vor} data-gross="${src}" src="${v}"`;
  });
}
function figurHtml(b) { return `<figure class="pr-abb"><img src="${esc(kleinBild(b.src))}" data-gross="${esc(b.src)}" alt="" loading="lazy"><figcaption>${esc(b.t)}</figcaption></figure>`; }
function knotenInhalt(k) {
  let B = k.bloecke;
  // Stufenspalten (Schuleingangsphase | Klassenstufe 4)
  if (B.some(x => /Schuleingangsphase$|Klassenstufe 4$|Klassenstufen 3\/4$/.test(x.t)) && !B.some(x => /·/.test(x.t)) && !B.some(x => (x.i || []).length || x.o)) {
    const sp = B.map(x => ({ x, s: blockSpalte(x.t) }));
    const hatS1 = sp.some(v => v.s === "s1"), hatS2 = sp.some(v => v.s === "s2");
    return `<div class="lp-zwei">${hatS1 && hatS2 ? `<div class="lp-zk s1">Schuleingangsphase</div><div class="lp-zk s2">${esc((sp.find(v => v.s === "s2").x.t.match(/Klassenstufen? [\d/]+$/) || ["Klassenstufe 4"])[0])}</div>` : ""}${sp.map(({ x, s }, i) => `<div class="lp-b ${hatS1 && hatS2 ? s + (s === "s0" && x.t ? " lp-beide" : "") : "s0 st-" + s}"${hatS1 && hatS2 && s !== "s0" ? ` data-st="${s === "s1" ? "Schuleingangsphase" : esc((sp.find(v => v.s === "s2").x.t.match(/Klassenstufen? [\d/]+$/) || ["Klassenstufe 4"])[0])}"` : ""}>${hatS1 && hatS2 && s === "s0" && x.t && !(sp[i - 1]?.s === "s0" && sp[i - 1].x.t) ? LP_BEIDE : ""}${listeBox({ ...x, t: !(hatS1 && hatS2) ? x.t : s === "s0" ? x.t.replace(/ ?· ?Schuleingangsphase und Klassenstufe 4$|^Schuleingangsphase und Klassenstufe 4$/, "") : "" })}</div>`).join("")}</div>`;
  }
  // Lernsituationen u. Ä. (Abbildungen, nummerierte Aufträge): Fluss mit Zwischenüberschriften, Bilder schweben rechts
  if (B.some(x => (x.i || []).length || x.o)) {
    return `<div class="lp-fluss">${B.map(x => `${x.t ? `<div class="lp-bt">${esc(x.t)}</div>` : ""}${(x.i || []).map(figurHtml).join("")}${x.p.map(absatz).join("")}${x.o ? `<ol class="pr-nr">${x.o.map(([n, t]) => `<li value="${n}">${prLinks(fakText(t))}</li>`).join("")}</ol>` : ""}${x.l.length ? prLinks(listeHtml(x.l)) : ""}`).join("")}</div>`;
  }
  // sonst: Läufe unbenannter Blöcke (Text/Liste) und Gruppen benannter Blöcke (Raster)
  let html = "", lauf = [], raster = [];
  const B0 = B; B = B0.map(x => ({ ...x }));
  // „Bereich · Schuleingangsphase / Klassenstufe 4“: aufeinanderfolgende Blöcke desselben Bereichs als Stufenspalten
  const STUFE = / · (Schuleingangsphase und Klassenstufe 4|Schuleingangsphase|Klassenstufe 4)?$/;
  const B1 = [];
  B.forEach(x => {
    const m = x.t && (x.t.match(STUFE) || (B.some(y => STUFE.test(y.t)) && x.t.match(/^()(Schuleingangsphase und Klassenstufe 4|Schuleingangsphase|Klassenstufe 4)$/)));
    if (!m) { B1.push(x); return; }
    const pre = m[0] === x.t ? "" : x.t.replace(STUFE, ""), letzt = B1[B1.length - 1];
    const stf = m[m.length - 1] || m[1];
    const st = { x: { ...x, t: "" }, s: stf === "Schuleingangsphase" ? "s1" : stf === "Klassenstufe 4" ? "s2" : "s0" };
    if (letzt && letzt.stufen && letzt.pre === pre) letzt.stufen.push(st); else B1.push({ pre, stufen: [st], t: pre, p: [], l: [] });
  });
  B = B1;
  const stufenHtml = g => {
    const s1 = g.stufen.some(v => v.s === "s1"), s2 = g.stufen.some(v => v.s === "s2"), beide = s1 && s2;
    const kopf = !g.pre ? "" : `<div class="lp-bt">${esc(g.pre)}${!beide && (s1 || s2) ? ` <span class="lp-stf">${s1 ? "Schuleingangsphase" : "Klassenstufe 4"}</span>` : ""}</div>`;
    return `<div class="lp-stufen${!beide && (s1 || s2) ? (s1 ? " st-s1" : " st-s2") : ""}">${kopf}<div class="lp-zwei">${beide ? `<div class="lp-zk s1">Schuleingangsphase</div><div class="lp-zk s2">Klassenstufe 4</div>` : ""}${g.stufen.map(({ x, s }, i) => `<div class="lp-b ${beide ? s + (s === "s0" ? " lp-beide" : "") : "s0"}"${beide && s !== "s0" ? ` data-st="${s === "s1" ? "Schuleingangsphase" : "Klassenstufe 4"}"` : ""}>${beide && s === "s0" && g.stufen[i - 1]?.s !== "s0" ? LP_BEIDE : ""}${listeBox(x)}</div>`).join("")}</div></div>`;
  };
  const raus = () => {
    if (lauf.length) { html += laufHtml(lauf); lauf = []; }
    if (raster.length) {
      const n = raster.length, cls = n === 1 ? "n1" : n === 2 ? "n2" : n === 4 ? "n4" : "n3";
      html += `<div class="lp-raster ${cls}">${raster.map(x => `<div class="lp-b">${listeBox(x)}${(x.fort || []).map(y => listeBox(y)).join("")}</div>`).join("")}</div>`; raster = [];
    }
  };
  const nurListe = x => x.l.length && !x.p.some(t => !istLeit(t));
  B.forEach((x, i) => {
    if (x.stufen) { raus(); html += stufenHtml(x); return; }
    if (!x.t && i && raster.length && B.slice(0, i).some(y => y.t) && (x.p.some(t => /^\d\)/.test(t)) || raster[raster.length - 1].fort || B.some(y => /^(Lernsituation|Aufgaben und Auftr)/.test(y.t)))) {
      const r = raster[raster.length - 1]; r.fort = [...(r.fort || []), x]; return;
    }
    if (x.t) {
      if (lauf.length && lauf.every(nurListe) && !raster.length) { raster.push(...lauf); lauf = []; }
      else if (lauf.length) { html += laufHtml(lauf); lauf = []; }
      raster.push(x);
    } else if (raster.length && nurListe(x)) raster.push(x);
    else { if (raster.length) raus(); lauf.push(x); }
  });
  raus();
  return html;
}
// Text|Liste: Spaltenverhältnis so wählen, dass beide Seiten etwa gleich hoch sind; sonst Liste unter den Text
const LP_VERH = [[1.8, 1], [1.5, 1], [1.25, 1], [1, 1], [1, 1.25], [1, 1.5]].map(([a, b]) => `minmax(0,${a}fr) minmax(0,${b}fr)`);
function lpAusgleich() {
  $$(".lp-tl").forEach(g => {
    g.classList.remove("gestapelt");
    const [t, l] = g.children; let best = null;
    for (const v of LP_VERH) {
      g.style.gridTemplateColumns = v;
      const d = Math.abs(t.offsetHeight - l.offsetHeight);
      if (!best || d < best.d) best = { v, d };
    }
    g.style.gridTemplateColumns = best.v;
    if (best.d > Math.max(160, .3 * Math.max(t.offsetHeight, l.offsetHeight))) { g.style.gridTemplateColumns = ""; g.classList.add("gestapelt"); }
  });
  // zwei benannte Blöcke sehr ungleich lang: untereinander statt halbleerer Spalte
  $$(".lp-raster:not(.n1)").forEach(g => {
    g.classList.remove("gestapelt");
    const hs = [...g.children].map(c => c.offsetHeight), mx = Math.max(...hs), mn = Math.min(...hs);
    if (mx - mn > 220 && mx > mn * 2.2) g.classList.add("gestapelt");
  });
}
let lpResize; window.addEventListener("resize", () => { clearTimeout(lpResize); lpResize = setTimeout(() => $(".lp-tl") && lpAusgleich(), 150); });
function lpSeiten(knoten) {
  const ns = knoten.map(k => parseInt(k.seite, 10)).filter(n => n > 0);
  if (!ns.length) return null;
  const a = Math.min(...ns), b = Math.max(...knoten.map(k => parseInt(k.bis || k.seite, 10)).filter(n => n > 0));
  return { a, txt: a === b ? String(a) : a + "–" + b };
}
function bereichKompakt(b) {
  return b.knoten.length >= 2 && b.knoten.every(k => k.bloecke.length <= 2 && !k.bloecke.some(x => x.t || (x.i || []).length || x.o) && k.bloecke.reduce((a, x) => a + lpLaenge(x), 0) < 900);
}
const LP_BEIDE = `<div class="lp-beide-l">Beide Stufen</div>`;
const LP_RAND = /^(Grundlagen|Leistungseinsch|Anhang|Evaluation)/;
const LP_ZIEL = /^(Lernausgangslagen?( und Ziel)?|Ziel und Lernausgangslage)$/;
const LP_SZ = /^(Methoden-, )?Selbst- und Sozialkompetenz/;
const LP_FW = /^Fachwortschatz/;
// Stufe eines Blocktitels: s0 = beide, s1 = Schuleingangsphase, s2 = Klassenstufe 4 (bzw. 3/4)
const lpStufe = t => /Schuleingangsphase und Klassenstufen? [\d/]+$/.test(t) ? "s0" : /Schuleingangsphase$/.test(t) ? "s1" : /Klassenstufen? (4|3\/4)$/.test(t) ? "s2" : "";
function lpStatistik(k) {
  const z = { n: 0, s0: 0, s1: 0, s2: 0 };
  k.bloecke.forEach(x => {
    if (LP_FW.test(x.t)) return;
    const n = x.l.filter(i => !i.startsWith("\t")).length + (x.o || []).length;
    z.n += n; const st = lpStufe(x.t || ""); if (st) z[st] += n;
  });
  return z;
}
const lpThemen = k => { const ts = [], ids = new Set(); (Z.rueck[k.id] || []).filter(passtLand).forEach(t => { if (!ids.has(t.fach + "/" + t.id)) { ids.add(t.fach + "/" + t.id); ts.push(t); } }); return ts; };
// Bereichstitel „Leitidee Zahl und Operation“ → Oberzeile „Leitidee“, Titel „Zahl und Operation“
const lpTeile = t => { const m = t.match(/^(Leitidee|Lernbereich|Kompetenzbereich)\s+(.+)$/); return m ? [m[1], m[2]] : ["", t]; };
// Kopf-Knöpfe (Fassung, PDF, Quelle) – gleich auf Übersicht und Bereichsseite
function lpKnoepfe(plan, land, key, varianten, seitenA, hatPdf) {
  return `${varianten.length > 1 ? `<div class="lp-var">${varianten.map(v => `<a href="#/lehrplan/${v}/${land}" class="${v === key ? "aktiv" : ""}">${esc(Z.lp[land][v].fassung || v)}</a>`).join("")}</div>` : ""}
    ${plan.pdf ? `<a class="kk" href="#" data-pdf="${land}|${key}|${seitenA || 1}" data-tip="Lehrplan als PDF"><svg viewBox="0 0 24 24"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8zM14 3v5h5M8.5 13h7M8.5 16.5h5"/></svg></a>`
      : `<button class="kk" id="pdfLaden" data-tip="${hatPdf ? "Eigenes PDF ersetzen" : "PDF hochladen (bleibt nur in diesem Browser)"}">${hatPdf ? ICON.haken : ICON.hoch}</button>`}
    ${plan.url ? `<a class="kk" href="${esc(plan.url)}" target="_blank" rel="noopener" data-tip="Quelle im Netz"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg></a>` : ""}`;
}
/* Übersicht eines Lehrplans: alle Bereiche als Karten, Grundlagen u. Ä. als schmale Leiste */
function lpUebersicht(plan, key, land, alle, varianten, hatPdf) {
  const basis = `#/lehrplan/${key}/${land}/`;
  const gruppen = [];
  alle.forEach(e => { let g = gruppen.find(x => x.g === e.g); if (!g) gruppen.push(g = { g: e.g, e: [] }); g.e.push(e); });
  let rand = gruppen.filter(x => LP_RAND.test(x.g.stufe)), inhalt = gruppen.filter(x => !LP_RAND.test(x.g.stufe));
  if (!inhalt.length) { inhalt = rand; rand = []; }
  let balken = false;
  const seiteVon = ks => { const s = lpSeiten(ks); return s ? `<span class="lpu-s">S. ${s.txt}</span>` : ""; };
  const stat = (k, z) => {
    const ts = lpThemen(k).length, st = z.s1 + z.s2 > 0, sum = z.s0 + z.s1 + z.s2;
    if (st) balken = true;
    if (!st && !z.n && !ts) return "";
    return `<div class="lpu-m">${st ? `<span class="lpu-bar">${["s1", "s0", "s2"].map(s => z[s] ? `<i class="${s}" style="flex:${z[s]}"></i>` : "").join("")}</span>` : ""}${z.n ? `<span class="lpu-n">${z.n} ${z.n === 1 ? "Punkt" : "Punkte"}</span>` : ""}${ts ? `<span class="lpu-th">${ts} ${ts === 1 ? "Thema" : "Themen"}</span>` : ""}</div>`;
  };
  const karte = e => {
    const [ober, titel] = lpTeile(e.kurz);
    const ks = e.b.knoten, einer = ks.length === 1;
    const zeilen = ks.map(k => {
      const z = lpStatistik(k), href = `${basis}${k.id}`;
      if (LP_ZIEL.test(k.titel) && !einer) return `<a class="lpu-ziel" href="${href}">${esc(k.titel)}<span>›</span></a>`;
      if (einer) { const m = stat(k, z); return m ? `<a class="lpu-kb lpu-eins" href="${href}">${m}</a>` : ""; }
      return `<a class="lpu-kb${LP_SZ.test(k.titel) ? " lpu-sz" : ""}" href="${href}"><b>${esc(k.titel)}</b>${stat(k, z)}</a>`;
    }).join("");
    return `<div class="lpu-karte"><a class="lpu-kk" href="${basis}${e.id}">${ober ? `<div class="lp-ober">${esc(ober)}</div>` : ""}<h2>${esc(titel)} ${seiteVon(ks)}</h2></a>${zeilen}</div>`;
  };
  const spalten = n => n <= 5 ? n : n % 3 === 0 ? 3 : n <= 8 ? 4 : 5;
  const abschnitte = inhalt.map(x => `<section class="lpu-gruppe">${inhalt.length > 1 ? `<h2 class="lpu-gt">${esc(x.g.stufe)}</h2>` : ""}<div class="lpu-raster${x.e.length === 1 ? " lpu-breit" : ""}" style="--n:${spalten(x.e.length)}">${x.e.map(karte).join("")}</div></section>`).join("");
  const leiste = rand.length ? `<div class="lpu-rand">${rand.map((x, i) => `${i === 0 || x.e.length > 1 ? `<span class="lpu-rl">${esc(x.g.stufe)}</span>` : ""}${x.e.map(e => `<a href="${basis}${e.id}">${esc(e.kurz)}${seiteVon(e.b.knoten)}</a>`).join("")}`).join("")}</div>` : "";
  const leg = balken ? `<div class="lpu-leg"><span><i class="s1"></i>Schuleingangsphase</span><span><i class="s0"></i>beide</span><span><i class="s2"></i>Kl. 4</span></div>` : "";
  const ein = inhalt.length === 1;
  haupt().innerHTML = `<div class="seite lpu">
    <div class="lp-kopf"><div class="lp-titel">${ein ? `<div class="lp-ober">${esc(plan.titel)}</div>` : ""}<h1>${esc(ein ? inhalt[0].g.stufe : plan.titel)}</h1></div>
      <div class="rechts">${leg}${lpKnoepfe(plan, land, key, varianten, 1, hatPdf)}</div></div>
    ${leiste}${abschnitte}
    <div class="lp-fuss">${esc(plan.titel)} · ${esc(plan.stand)}${plan.lizenz ? " · " + esc(plan.lizenz) : ""}</div></div>`;
  if ($("#pdfLaden")) $("#pdfLaden").onclick = () => { const f = $("#pdfDatei"); f.onchange = async () => { if (f.files[0]) { await pdfSpeichern(land, key, f.files[0]); zeigeLehrplan(key, land); } f.value = ""; }; f.click(); };
}
/* Fachwortschatz-Blöcke für die Seitenspalte */
function fwHtml(bl) {
  return bl.map(x => {
    const st = x.t.includes(" · ") ? x.t.split(" · ").slice(1).join(" · ") : "", s = lpStufe(st);
    const flach = x.l.every(i => !i.startsWith("\t"));
    const inh = flach ? `<div class="lp-chips">${x.l.map(i => i.startsWith("~ ") ? `<span class="fak">${fakText(i.slice(2))}</span>` : `<span>${fakText(i)}</span>`).join("")}</div>` : listeHtml(x.l);
    return `<div class="lp-fw${s ? " st-" + s : ""}">${st ? `<div class="lp-nk">${esc(st)}</div>` : ""}${x.p.map(absatz).join("")}${inh}</div>`;
  }).join("");
}
// Lernausgangslage und Ziel: Blöcke in Lehrplan-Reihenfolge (Einleitung – Fragen – Ziel)
function zielInhalt(k) {
  if (k.bloecke.some(x => (x.i || []).length || x.o)) return knotenInhalt(k);
  return k.bloecke.map(x => `<div class="lp-b">${listeBox(x)}</div>`).join("");
}
async function zeigeLehrplan(key, land, ziel) {
  key ||= "mathe";
  let fach = key.split("~")[0];
  // nur eingeschaltete Länder und Fassungen (Einstellungen › Länder und Lehrpläne)
  const laender = lpReihe().filter(l => Object.keys(Z.lp[l] || {}).some(k => k.split("~")[0] === fach && planAn(l, k)));
  land ||= Z.land !== "alle" ? Z.land : laender.find(l => !RAHMEN[l]) || "lsa";
  if (FAECHER[fach]?.nur) land = FAECHER[fach].nur.find(l => laender.includes(l)) || FAECHER[fach].nur[0];
  if (!laender.includes(land)) land = laender.find(l => !RAHMEN[l]) || laender[0];
  kopf(fach);
  if (!land) { unterleiste(""); haupt().innerHTML = `<div class="seite leer">Für ${esc(fachName(fach))} ist kein Lehrplan eingeschaltet. <a href="#" data-einstellungen>Länder und Lehrpläne</a></div>`; return; }
  unterleiste(laender.map(l => `<a href="#/lehrplan/${fach}/${l}" class="ul-l ${l === land ? "aktiv" : ""} ${RAHMEN[l] ? "ul-pr" : ""}">${lpName(l)[0]}</a>`).join(""));
  const varianten = Object.keys(Z.lp[land]).filter(k => k.split("~")[0] === fach && planAn(land, k)).sort((a, b) => a.length - b.length);
  if (!varianten.includes(key)) key = varianten[0];
  const plan = Z.lp[land]?.[key];
  if (!plan) { haupt().innerHTML = `<div class="seite leer">Kein Lehrplan hinterlegt.</div>`; return; }
  const hatPdf = await pdfHat(land, key);
  const istPr = !!RAHMEN[land]; lpPr = land === "pr";
  // alle Bereiche flach, mit Stufe
  const alle = [];
  plan.gruppen.forEach((g, gi) => g.bereiche.forEach((b, bi) => {
    if (!b.knoten.some(k => k.bloecke.some(x => x.p.length || x.l.length || x.o || (x.i || []).length)) && !b.text.length) return;
    const [kurz, lang] = b.titel.includes(" | ") ? b.titel.split(" | ") : [b.titel, b.titel];
    alle.push({ id: `b${gi}-${bi}`, g, b, kurz, lang });
  }));
  if (!ziel) { lpUebersicht(plan, key, land, alle, varianten, hatPdf); return; }
  let akt = alle.find(e => e.id === ziel) || alle.find(e => e.b.knoten.some(k => k.id === ziel)) || alle[0];
  const basis = `#/lehrplan/${key}/${land}/`;
  const { b, g } = akt;
  const seiten = lpSeiten(b.knoten);
  const kompakt = bereichKompakt(b);
  // „Lernausgangslage und Ziel“ steht einzeilig und aufklappbar über dem Blatt
  const zk = b.knoten.length > 1 && LP_ZIEL.test(b.knoten[0].titel) ? b.knoten[0] : null;
  // Seitenspalte je Abschnitt: Fachwortschatz und verlinkte Themen
  const teile = b.knoten.filter(k => k !== zk).map(k => {
    const fw = k.bloecke.filter(x => LP_FW.test(x.t)), ts = lpThemen(k);
    return { k, fw, ts, k2: fw.length ? { ...k, bloecke: k.bloecke.filter(x => !LP_FW.test(x.t)) } : k };
  });
  const mitNeben = !kompakt && teile.some(t => t.fw.length || t.ts.length), railTeile = [];
  const knotenHtml = teile.map(({ k, fw, ts, k2 }) => {
    const titel = istPr ? prKopf(k.titel) : esc(k.titel);
    const gleich = b.knoten.length === 1 && (k.titel === akt.kurz || k.titel === akt.lang || akt.lang.endsWith(k.titel));
    const sl = gleich ? "" : lpSeitenLink(land, key, k);
    const themenLinks = ts.map(t => `<a href="#/thema/${t.fach}/${t.id}">${esc(t.titel)}</a>`).join("");
    const neben = (fw.length ? `<div class="lp-nb"><div class="lp-nt">Fachwortschatz</div>${fwHtml(fw)}</div>` : "") + (ts.length ? `<div class="lp-nb lp-nth"><div class="lp-nt">Themen im Portal</div>${themenLinks}</div>` : "");
    // breite Bildschirme: Spalte rechts neben dem Blatt (wechselt mit dem sichtbaren Abschnitt); schmal: unter dem Abschnitt
    if (mitNeben) railTeile.push(`<div class="lp-rp" data-k="k-${k.id}">${neben ? `<div class="lp-rt">${titel}</div>${neben}` : ""}</div>`);
    const inhalt = mitNeben ? `${knotenInhalt(k2)}${neben ? `<div class="lp-neben">${neben}</div>` : ""}`
      : `${knotenInhalt(k2)}${ts.length ? `<div class="themen">${themenLinks}</div>` : ""}`;
    return `<section class="lp-k" id="k-${k.id}">${gleich ? "" : `<h3>${titel}${sl}</h3>`}${inhalt}</section>`;
  }).join("");
  const zielHtml = zk ? (() => {
    const ps = zk.bloecke.flatMap(x => x.p), vor = (ps.find(t => /^Ziel/.test(t)) || ps[0] || zk.bloecke.flatMap(x => x.l)[0] || "").replace(/\{\{|\}\}|\*/g, "");
    return `<details class="lp-ziel" id="k-${zk.id}"${ziel === zk.id ? " open" : ""}><summary><b>${esc(zk.titel)}</b><span class="lp-zv">${esc(vor)}</span>${lpSeitenLink(land, key, zk)}<svg class="lp-zp" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></summary><div class="lp-zi">${zielInhalt(zk)}</div></details>`;
  })() : "";
  // Stufen-Umschalter nur, wenn der Bereich Schuleingangsphase und Klassenstufe 4 getrennt ausweist
  const titelAlle = b.knoten.flatMap(k => k.bloecke.map(x => x.t || ""));
  const hatS1 = titelAlle.some(t => lpStufe(t) === "s1"), hatS2 = titelAlle.some(t => lpStufe(t) === "s2");
  const kl = titelAlle.some(t => /Klassenstufen 3\/4$/.test(t)) ? "Kl. 3/4" : "Kl. 4";
  let stufe = hatS1 && hatS2 ? ls.get("lpStufe", "alle") : "alle";
  const stufenWahl = hatS1 && hatS2 ? `<div class="lp-var lp-stw">${[["s1", "Schuleingangsphase"], ["alle", "Beide"], ["s2", kl]].map(([v, t]) => `<a href="#" data-stufe="${v}" class="${v === stufe ? "aktiv" : ""}">${t}</a>`).join("")}</div>` : "";
  const unter = k => { const t = k.titel.includes(" · ") ? k.titel.split(" · ") : null; return t ? `<span class="uk">${esc(t[0].replace(/ (SOWI|NAWI|GEO|HIST|TE)/, ""))}</span> ${esc(t[1])}` : esc(k.titel.split(":")[0]); };
  let leiste = `<button class="einklapp aufklapp" data-tip="Seitenleiste">${ICON.rechts}</button>`, vorher = null;
  leiste += `<div class="erste"><a href="${basis.slice(0, -1)}" class="eintrag lp-zur-ueb" data-seite="1">Übersicht</a><button class="einklapp zuklapp" data-tip="Einklappen">${ICON.links}</button></div>`;
  alle.forEach(e => {
    if (e.g !== vorher) { leiste += `<div class="st">${esc(e.g.stufe)}</div>`; vorher = e.g; }
    leiste += `<a href="${basis}${e.id}" class="eintrag ${e === akt ? "aktiv" : ""}" data-seite="1">${esc(e.kurz)}</a>`;
    if (e === akt && e.b.knoten.length > 1) leiste += `<div class="unter lp-unter">${e.b.knoten.map(k => `<a href="#" data-ziel="k-${k.id}">${unter(k)}</a>`).join("")}</div>`;
  });
  haupt().innerHTML = `
    <div class="mit-leiste lp-seite ${Z.leisteZu ? "zu" : ""}" id="mitLeiste" style="padding-top:22px">
      <nav class="seitenleiste baum" id="leiste" style="--lt:22px">${leiste}</nav>
      <div class="inhalt">
        <div class="lp-kopf">
          <div class="lp-titel"><div class="lp-ober">${esc(g.stufe)}</div>
            <h1>${esc(akt.lang)}${seiten ? `<a class="seite-link lp-sl" href="#" data-pdf="${land}|${key}|${seiten.txt}" data-tip="Im Lehrplan markieren">S. ${seiten.txt}</a>` : ""}</h1></div>
          <div class="rechts">${stufenWahl}${lpKnoepfe(plan, land, key, varianten, seiten?.a, hatPdf)}</div></div>
        ${b.text.map(t => `<p class="lp-intro">${esc(t)}</p>`).join("")}
        ${zielHtml}
        ${knotenHtml ? `<div class="lp-blattrahmen ${mitNeben ? "hat-neben" : ""}"><div class="lp-blatt ${kompakt ? "kompakt" : ""} ${stufe !== "alle" ? "nur-" + stufe : ""}" id="lpBlatt">${knotenHtml}</div>${mitNeben ? `<aside class="lp-rail ${stufe !== "alle" ? "nur-" + stufe : ""}" id="lpRail">${railTeile.join("")}</aside>` : ""}</div>` : ""}
        <div class="lp-fuss">${esc(plan.titel)} · ${esc(plan.stand)}${plan.lizenz ? " · " + esc(plan.lizenz) : ""}</div>
      </div></div>`;
  $$(".lp-stw a").forEach(a => a.onclick = ev => {
    ev.preventDefault(); stufe = a.dataset.stufe; ls.set("lpStufe", stufe);
    $$(".lp-stw a").forEach(x => x.classList.toggle("aktiv", x === a));
    [$("#lpBlatt"), $("#lpRail")].filter(Boolean).forEach(bl => { bl.classList.remove("nur-s1", "nur-s2"); if (stufe !== "alle") bl.classList.add("nur-" + stufe); });
    lpAusgleich();
  });
  const wrap = $("#mitLeiste"), lst = $("#leiste");
  lst.onclick = ev => {
    const z = ev.target.closest("[data-ziel]");
    if (z) { ev.preventDefault(); const el = document.getElementById(z.dataset.ziel); if (el?.tagName === "DETAILS") el.open = true; el?.scrollIntoView({ behavior: "smooth" }); return; }
    if (ev.target.closest(".zuklapp, .aufklapp")) { Z.leisteZu = !wrap.classList.contains("zu"); wrap.classList.toggle("zu", Z.leisteZu); ls.set("leisteZu", Z.leisteZu); setTimeout(lpAusgleich, 260); }
  };
  lpAusgleich(); document.fonts?.ready.then(lpAusgleich);
  // Unterpunkt des sichtbaren Knotens hervorheben
  const ua = $$(".lp-unter a", lst), rail = $("#lpRail");
  const zeigeRail = id => { const pn = rail && rail.querySelector(`.lp-rp[data-k="${id}"]`); if (pn && !pn.classList.contains("an")) $$(".lp-rp", rail).forEach(x => x.classList.toggle("an", x === pn)); };
  if (rail) zeigeRail((ziel && rail.querySelector(`.lp-rp[data-k="k-${ziel}"]`) ? "k-" + ziel : rail.firstElementChild?.dataset.k));
  if (ua.length) {
    beobachter?.disconnect();
    const sicht = new Map();
    beobachter = new IntersectionObserver(es => {
      es.forEach(e => sicht.set(e.target.id, e.isIntersecting));
      const erst = b.knoten.map(k => "k-" + k.id).find(id => sicht.get(id));
      ua.forEach(a => a.classList.toggle("aktiv", a.dataset.ziel === erst));
      if (erst) zeigeRail(erst);
    }, { rootMargin: "-185px 0px -55% 0px" });
    b.knoten.forEach(k => { const el = document.getElementById("k-" + k.id); if (el) beobachter.observe(el); });
  }
  if ($("#pdfLaden")) $("#pdfLaden").onclick = () => { const f = $("#pdfDatei"); f.onchange = async () => { if (f.files[0]) { await pdfSpeichern(land, key, f.files[0]); zeigeLehrplan(key, land, akt.id); } f.value = ""; }; f.click(); };
  if (ziel && ziel !== akt.id) { const el = document.getElementById("k-" + ziel); if (el) { el.classList.add("blink"); const hin = () => el.scrollIntoView({ block: "start" }); setTimeout(hin, 60);
    // Bilder oberhalb laden nach: Position halten
    $$(".lp-blatt img").forEach(i => { if (!i.complete && (i.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) { i.loading = "eager"; i.addEventListener("load", hin, { once: true }); } }); document.fonts?.ready.then(() => setTimeout(() => { lpAusgleich(); hin(); }, 80)); } }
}
/* Seitenangabe eines Lehrplan-Abschnitts: „S. 13–14“, öffnet den Leser und markiert den Abschnitt */
function lpSeitenLink(land, key, k) {
  const a = parseInt(k.seite, 10); if (!(a > 0)) return "";
  const b = parseInt(k.bis, 10), txt = b > a ? a + "–" + b : String(a);
  return `<a class="seite-link lp-sl" href="#" data-pdf="${land}|${key}|${txt}" data-tip="Im Lehrplan markieren">S. ${txt}</a>`;
}
function seitenLink(land, fach, seite) { return `<a class="seite-link" href="#" data-pdf="${land}|${fach}|${esc(seite)}">S. ${esc(seite)}</a>`; }

/* PDF lokal (IndexedDB) */
function db() {
  return new Promise((ok, nein) => { const r = indexedDB.open("grundschulportal", 1); r.onupgradeneeded = () => r.result.createObjectStore("pdf"); r.onsuccess = () => ok(r.result); r.onerror = nein; });
}
async function pdfSpeichern(land, fach, datei) { const d = await db(); return new Promise(ok => { const tx = d.transaction("pdf", "readwrite"); tx.objectStore("pdf").put(datei, land + "-" + fach); tx.oncomplete = ok; }); }
async function pdfHole(land, fach) { try { const d = await db(); return await new Promise(ok => { const r = d.transaction("pdf").objectStore("pdf").get(land + "-" + fach); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); }); } catch { return null; } }
async function pdfHat(land, fach) { return !!(await pdfHole(land, fach)); }
async function oeffneSeite(land, fach, seite, el) {
  const n = parseInt(seite, 10) || 1, seiten = seitenBereich(seite);
  const lp = Z.lp[land]?.[fach], titel = lp?.titel || lp?.name || "Lehrplan", sch = "lp:" + land + "|" + fach, angabe = (el?.textContent || "").match(/S\.\s*[\d–-]+/)?.[0] || "S. " + seite;
  const zitat = lp?.apa_hrsg ? (n => ({ k: APA.kurzLehrplan(lp), seite: n })) : null;
  const datei = await pdfHole(land, fach);
  if (datei) { pdfZeigen({ datei, seiten, titel, angabe, schluessel: sch, el, zitat }); return; }
  const mit = lp?.pdf;   // mitgelieferte Lesefassung, Seiten wie im Druck
  if (mit) { pdfZeigen({ url: mit, seiten, titel, angabe, schluessel: sch, el, zitat }); return; }
  const url = Z.lp[land]?.[fach]?.url;
  if (url) { window.open(url + (url.endsWith(".pdf") || url.includes(".pdf?") ? "#page=" + n : ""), "_blank"); return; }
  // nicht mitgeliefert (z. B. Perspektivrahmen, Weitergabe nicht erlaubt): eigenes PDF wählen, bleibt nur in diesem Browser
  const f = $("#pdfDatei"); if (!f) return;
  f.onchange = async () => {
    const d = f.files[0]; f.value = ""; if (!d) return;
    await pdfSpeichern(land, fach, d);
    pdfZeigen({ datei: d, seiten, titel, angabe, schluessel: sch, el, zitat });
    if (location.hash.startsWith("#/lehrplan")) zeigeLehrplan(...location.hash.split("/").slice(2, 5));
  };
  f.click();
}

/* zu welchem Absatz/Listenpunkt eine Seitenangabe gehört (Hover-Markierung und PDF-Leser) */
function belegZiele(q) {
  let ziele = [];
  if (!q) return ziele;
  if (q.dataset.ziele) {
    const box = q.closest(".karte, section, .abschnitt, main") || document;
    ziele = q.dataset.ziele.split(" ").map(id => box.querySelector(`[data-b="${id}"]`) || document.querySelector(`[data-b="${id}"]`)).filter(Boolean);
  } else if (q.matches(".lp-sl")) {
    // Lehrplan: Abschnittsüberschrift → Inhalt des Abschnitts; Bereichstitel → alle Abschnitte
    const h = q.closest(".lp-k h3");
    if (h) for (let n = h.nextElementSibling; n; n = n.nextElementSibling) { if (!n.matches(".themen")) ziele.push(n); }
    else if (q.closest(".lp-kopf")) ziele = $$(".lp-blatt .lp-k");
  } else {
    const h = q.closest("h4");
    if (h) for (let n = h.nextElementSibling; n && !/^H[1-4]$/.test(n.tagName); n = n.nextElementSibling) ziele.push(n);
  }
  return ziele;
}
window.belegZiele = belegZiele;
/* „S. 32–34“ → alle Seitenzahlen des Bereichs */
const seitenBereich = ref => { const m = String(ref).match(/(\d+)\s*[–-]\s*(\d+)/); if (!m) return [parseInt(ref, 10) || 1]; const a = +m[1], b = Math.min(+m[2], a + 8); const l = []; for (let i = a; i <= b; i++) l.push(i); return l; };
/* PDF im eingebauten Leser öffnen (fällt sonst auf den Browser zurück) */
/* Große PDFs (Lesefassungen der Literatur) liegen im Repo „lernplattform-dateien“, damit die Website
   unter GitHubs 1-GB-Grenze bleibt. raw.githubusercontent.com erlaubt das Laden von hier (CORS). */
const DATEIEN = "https://raw.githubusercontent.com/einmoritz-spec/lernplattform-dateien/main/grundschule/";
function dateiUrl(p) { return typeof p === "string" && p.startsWith("literatur/") ? DATEIEN + p : p; }
window.dateiUrl = dateiUrl;
function pdfZeigen({ datei, url, seiten, titel, angabe, schluessel, el, zitat, material, original, suchen }) {
  if (!datei && !Z.hefte.length && /^(zeitschriften\/pdf\/|referendariat\/rathmann-)/.test(url)) { location.hash = "#/zeitschriften"; return; }
  url = dateiUrl(url);
  if (window.PdfLeser) { PdfLeser.oeffne({ datei, url, seite: seiten[0], seiten, titel, angabe, schluessel, zitat, material, original, suchen, kontext: el ? PdfLeser.kontextVon(el) : "" }); return; }
  window.open((datei ? URL.createObjectURL(datei) : url) + "#page=" + seiten[0], "_blank");
}
/* Zettel-Sammlung: PDF über seinen Schlüssel wieder öffnen */
window.pdfNachSchluessel = (sch, seite) => {
  const [art, rest] = [sch.split(":")[0], sch.slice(sch.indexOf(":") + 1)];
  if (art === "buch") { const b = buchFinde(rest.split("#")[0]); if (!b) return false; buchOeffne(rest, null, null, seite); return true; }
  if (art === "lp") { const [l, f] = rest.split("|"); oeffneSeite(l, f, String(seite)); return true; }
  if (art === "heft") { zsOeffne(rest, null, null, seite); return true; }
  return false;
};

/* Fachliteratur: Bücher lokal hinterlegen, S.-Links öffnen die Stelle */
/* Eigene Literatur (buecher/…) gibt es nur mit Code */
const nurMitCode = b => (b.teile?.[0].pdf || b.pdf || "").startsWith("buecher/");
const buchFinde = id => (Z.lit || []).find(b => b.id === id);
/* Seitenkarte: Auszüge/Leseproben mit Lücken („S. 235“ → PDF-Seite 92); bei Bereichen zählt die erste Seite */
function buchSeite(b, ref) { const z = parseInt(ref, 10) || 1; const n = b.material?.[ref] ?? b.seitenkarte?.[ref] ?? b.seitenkarte?.[z] ?? (z + (b.versatz || 0)); return Math.max(1, n); }
/* Werk aus mehreren PDFs (teile: [{ bis, pdf, versatz, seitenkarte }], bis = letzte gedruckte Seite): den Teil mit der Seite nehmen */
const buchTeil = (b, ref) => { if (!b.teile) return b; const z = parseInt(ref, 10) || 1; return { ...b, ...(b.teile.find(t => z <= t.bis) || b.teile[b.teile.length - 1]) }; };
async function buchOeffne(id, ref, el, pdfSeite) {
  /* Heft-Beleg im Thema ([[gsm-2024-1 9]] → data-buch="gsm-2024-1|9"): Heft im Leser auf der gedruckten Seite */
  const heft = !buchFinde(id) && Z.hefte?.find(h => h.id === id);
  if (heft) {
    const s = parseInt(ref, 10) || 1;
    /* nur Begleitmaterial vorhanden: „gs-110|16:<Datei>#2“ = Blatt, „16:*“ = Liste der Blätter, „*“ (Chip) = Heftseite mit allen Beiträgen */
    if (!heft.nur) zsOeffne(id, s, el);
    else if (ref === "*") location.hash = "#/zeitschriften/" + id;
    else { const [, datei, seite] = /:([^#]*)#?(\d*)$/.exec(ref) || []; if (datei && datei !== "*") HeftMaterial.blatt(id, s, datei, +seite || 1); else zsMaterial(id, s, el); }
    return;
  }
  const [werk, teil] = id.split("#");   // Zettel in einem mehrteiligen Werk: „sle#2“
  const w = buchFinde(werk); if (!w) return;
  if (nurMitCode(w) && !window.Hefte?.frei()) return;
  ref = ref || "";
  const kopie = w.kopie && window.Hefte?.frei();   // geschützte Kopie einer Online-Quelle; hat sie zusätzliche Titelseiten, gilt kopieVersatz
  const b = teil ? { ...w, ...w.teile[+teil] } : kopie ? { ...w, versatz: w.kopieVersatz ?? w.versatz } : buchTeil(w, ref);
  if (!pdfSeite && (id === "lkbm" || ref.includes(":")) && Z.mat?.[ref]) { matBlatt(ref); return; }
  // Seiten des Bereichs („S. 32–34“) in PDF-Seiten umrechnen; Material-Nummern bleiben einzeln
  // der Link trägt nur die erste Seite, der Bereich steht im Linktext („S. 32–33“)
  const imText = el && /(\d+)\s*[–-]\s*(\d+)/.exec(el.textContent || ""), bereich = imText && imText[1] === String(parseInt(ref, 10)) ? imText[0] : ref;
  const seiten = pdfSeite ? [pdfSeite] : (b.material?.[ref] != null ? [buchSeite(b, ref)] : [...new Set(seitenBereich(bereich).map(z => buchSeite(b, String(z))))]);
  // Zitat kopieren: PDF-Seite → gedruckte Seitenzahl
  const druckSeite = n => { const k = b.seitenkarte && Object.keys(b.seitenkarte).find(x => b.seitenkarte[x] === n && /^\d+$/.test(x)); return k ? +k : n - (b.versatz || 0); };
  const zitat = n => ({ k: APA.kurzBuch(b), seite: druckSeite(n) });
  const o = { seiten, titel: b.titel, angabe: ref && !b.ohneZitat ? (b.material?.[ref] != null ? ref : "S. " + bereich) : "", schluessel: "buch:" + werk + (w.teile ? "#" + (teil || w.teile.findIndex(t => t.pdf === b.pdf)) : ""), el, zitat: b.ohneZitat ? false : zitat };
  const datei = await pdfHole("buch", id);
  if (datei) { pdfZeigen({ ...o, datei }); return; }
  const web = b.web ? { angabe: "", zitat: false, suchen: true } : {};   // Webquellen: Seitenzahl nicht geprüft, also Stelle suchen und keine S. angeben
  /* Kopie einer Online-Quelle im geschützten Repo (kopie: "buecher/…"): mit Code im Leser, sonst wie bisher online */
  if (kopie) { pdfZeigen({ ...o, url: b.kopie, ...web }); return; }
  /* Online-PDF, das der Worker vom Original durchreicht (leser: true) */
  if (b.leser && window.Hefte?.frei()) { pdfZeigen({ ...o, url: `extern/${b.id}.pdf`, original: b.pdf, ...web }); return; }
  if (b.web) { window.open(b.pdf, "_blank", "noopener"); return; }
  if (b.pdf && !/^https?:/.test(b.pdf)) { pdfZeigen({ ...o, url: b.pdf }); return; }
  if (b.pdf) { window.open(b.pdf + "#page=" + seiten[0], "_blank"); return; }
  if (b.drive) { window.open(`https://drive.google.com/file/d/${b.drive}/view`, "_blank", "noopener"); return; }
  infoAuf(); $("#infoInhalt").querySelector("#literatur")?.scrollIntoView();
}
/* Originalseite des Materials als Pop-up: nur diese Seite, als PDF speichern oder drucken */
function matBlatt(ref) {
  const m = Z.mat?.[ref]; if (!m) return;
  const neu = ref.includes(":"), seiten = m.bilder || [m.bild], name = (neu ? m.titel : `Material ${ref} – ${m.titel}`).replace(/[?:"*<>|\/]/g, "");
  $("#matPop")?.remove();
  const el = document.createElement("div"); el.className = "mat-pop"; el.id = "matPop";
  el.innerHTML = `<div class="mat-box"><div class="mat-kopf"><b>${neu ? "" : `Material ${esc(ref)} · `}${esc(m.titel)}</b>
    <button class="knopf" id="matPdf" data-tip="Im Druckfenster als Ziel „Als PDF speichern“ wählen">${ICON.runter || ""}PDF speichern</button>
    <button class="knopf" id="matDruck">${ICON.blatt}Drucken</button><button class="mat-zu" aria-label="Schließen">×</button></div>
    <div class="mat-seite">${seiten.map(b => `<img src="${esc(b)}" alt="${esc(m.titel)}">`).join("")}</div></div>`;
  document.body.appendChild(el);
  const zu = () => { el.remove(); document.removeEventListener("keydown", esc_, true); };
  const esc_ = e => { if (e.key === "Escape") { e.stopPropagation(); zu(); } };
  document.addEventListener("keydown", esc_, true);
  el.onclick = e => { if (e.target === el || e.target.closest(".mat-zu")) zu(); };
  // Gedruckt (oder über den Druckdialog als PDF gespeichert) werden die Seitenbilder in Druckqualität, je Bild eine Seite
  const drucken = () => matDrucken(seiten, name);
  $("#matDruck", el).onclick = drucken; $("#matPdf", el).onclick = drucken;
}
function matDrucken(seiten, titel) {
  const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
  const basis = new URL(".", location.href).href;
  f.srcdoc = `<!DOCTYPE html><html><head><base href="${esc(basis)}"><title>${esc(titel)}</title><style>
    @page{margin:0}html,body{margin:0}
    .s{width:100vw;height:100vh;display:flex;align-items:center;justify-content:center;break-after:page;page-break-after:always;overflow:hidden}
    .s:last-child{break-after:auto;page-break-after:auto}
    img{max-width:100%;max-height:100%;object-fit:contain}
  </style><style id="lage"></style></head><body>${seiten.map(b => `<div class="s"><img src="${esc(b)}"></div>`).join("")}</body></html>`;
  f.onload = async () => {
    const w = f.contentWindow, d = f.contentDocument, imgs = [...d.images];
    await Promise.all(imgs.map(i => i.complete ? 0 : new Promise(ok => { i.onload = i.onerror = ok; })));
    // Querformat, wenn alle Seiten breiter als hoch sind (z. B. Poster)
    if (imgs.length && imgs.every(i => i.naturalWidth > i.naturalHeight)) d.getElementById("lage").textContent = "@page{size:A4 landscape;margin:0}";
    else d.getElementById("lage").textContent = "@page{size:A4 portrait;margin:0}";
    const alt = document.title; document.title = titel;  // Vorschlag für den Dateinamen beim Speichern als PDF
    try { w.focus(); w.print(); } finally { document.title = alt; }
    setTimeout(() => f.remove(), 60000);
  };
  document.body.appendChild(f);
}
/* Quellen eines Themas als APA-Literaturverzeichnis (js/apa.js): Fachliteratur, Zeitschriftenbeiträge, Lehrpläne */
function themaQuellen(t, id, abschnitte, aufgaben, lpRefs) {
  const texte = JSON.stringify([abschnitte.filter(a => a.key !== "medien"), aufgaben]);
  const buecher = new Set((t.buch || []).map(r => r.id));
  for (const m of texte.matchAll(/data-buch=\\"([^|\\"]+)/g)) buecher.add(m[1]);
  for (const m of texte.matchAll(/data-(?:art|werk)=\\"([a-z+]+)[-\\"]/g)) for (const w of m[1].split("+")) buecher.add(w);
  const e = [];
  for (const b of buecher) { const w = buchFinde(b); if (w) e.push({ ...APA.buch(w), auf: (w.pdf || w.teile) && (!nurMitCode(w) || window.Hefte?.frei()) ? w.id + "|1" : "" }); }
  // Hefte, von denen nur das Begleitmaterial da ist: nur, wenn im Thema daraus belegt
  const belegt = a => [...texte.matchAll(new RegExp(`data-buch=\\\\"${a.heft.id}\\|(\\d+)`, "g"))].some(m => +m[1] >= a.seite && +m[1] <= a.bis);
  for (const a of Z.zsThema[id] || []) if (!a.heft.nur || belegt(a)) e.push({ ...APA.artikel(a, a.heft), auf: a.heft.nur ? "" : a.heft.id + "|" + a.seite });
  const plaene = new Set();
  for (const r of lpRefs) if (!plaene.has(r.plan)) { plaene.add(r.plan); if (r.plan.apa_hrsg) e.push(APA.lehrplan(r.plan)); }
  return APA.verzeichnis(e);
}
/* APA-Liste kopieren: mit Kursivschrift und hängendem Einzug (Word, Docs) und als reiner Text */
async function apaKopieren(liste, knopf, box) {
  {
    const html = `<div>${liste.map(q => `<p style="margin:0 0 6pt 1.27cm;text-indent:-1.27cm">${q.html.replace(/<span class="apa-[a-z]+">(.*?)<\/span>/g, "$1")}</p>`).join("")}</div>`;
    const text = liste.map(q => q.text).join("\n");
    let ok = false;
    try { await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([text], { type: "text/plain" }) })]); ok = true; } catch {}
    if (!ok) try { await navigator.clipboard.writeText(text); ok = true; } catch {}
    if (!ok) { const r = document.createRange(); r.selectNodeContents(box); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand("copy"); }
    const k = $("span", knopf); k.textContent = ok ? "Kopiert" : "Markiert – Strg+C"; knopf.classList.toggle("an", ok);
    setTimeout(() => { k.textContent = "Kopieren"; knopf.classList.remove("an"); }, 1800);
  }
}
function literaturHtml() {
  const l = (Z.lit || []);
  if (!l.length) return "";
  const zeile = b => b.pdf
    ? `<div class="lit"><div><b>${esc(b.titel)}</b><small>${b.autoren ? esc(b.autoren) + " · " : ""}${esc(b.verlag)}${b.jahr ? " " + esc(b.jahr) : ""}</small>${b.lizenz ? `<small class="lit-lizenz">${esc(b.lizenz)}</small>` : ""}</div><a class="knopf" href="#" data-buch="${esc(b.id)}|1">Öffnen</a></div>`
    : `<div class="lit"><div><b>${esc(b.titel)}</b><small>${b.autoren ? esc(b.autoren) + " · " : ""}${esc(b.verlag)} ${esc(b.jahr)}${b.isbn ? " · ISBN " + esc(b.isbn) : ""}</small></div>
    <button class="knopf" data-litpdf="${b.id}">Buch hinterlegen</button></div>`;
  const REIHEN_LIT = { bmleh: "Broschüren des Bundeslandwirtschaftsministeriums", bzfe: "Bundeszentrum für Ernährung (BZfE)", pikas: "PIKAS (DZLM) – Handreichungen, Sachinfos und Unterrichtsseiten", dzlm: "DZLM – Mahiko und primakom" };
  return `<h3 id="literatur">Literatur</h3>` + l.filter(b => !REIHEN_LIT[b.reihe] && b.reihe !== "ref" && b.reihe !== "eigene").map(zeile).join("")
    + Object.entries(REIHEN_LIT).map(([r, n]) => { const g = l.filter(b => b.reihe === r); return g.length ? `<h4 class="lit-reihe">${n}</h4>` + g.map(zeile).join("") : ""; }).join("") + (window.Hefte?.frei() ? eigeneHtml(l.filter(b => b.reihe === "eigene"), zeile) : "");
}
/* Eigene Literatur: je Bereich zugeklappt, Suche über alles */
function eigeneHtml(l, zeile) {
  if (!l.length) return "";
  return `<h4 class="lit-reihe">Eigene Literatur</h4><input type="search" class="lit-suche" placeholder="Suchen" aria-label="Eigene Literatur durchsuchen">`
    + [...new Set(l.map(b => b.gruppe))].sort((a, b) => a.localeCompare(b, "de")).map(g => { const x = l.filter(b => b.gruppe === g).sort((a, b) => a.titel.replace(/^„/, "").localeCompare(b.titel.replace(/^„/, ""), "de")); return `<details class="lit-gruppe"><summary>${esc(g)}<span>${x.length}</span></summary>${x.map(zeile).join("")}</details>`; }).join("");
}
function literaturBinden() {
  const suche = $("#infoInhalt .lit-suche");
  if (suche) suche.oninput = () => {
    const w = suche.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    $$("#infoInhalt .lit-gruppe").forEach(d => {
      let n = 0;
      $$(".lit", d).forEach(z => { const t = z.textContent.toLowerCase(); z.hidden = !w.every(x => t.includes(x)); if (!z.hidden) n++; });
      d.hidden = !n; d.open = !!w.length; $("summary span", d).textContent = n;
    });
  };
  $$("#infoInhalt [data-litpdf]").forEach(k => {
    pdfHat("buch", k.dataset.litpdf).then(h => { if (h) { k.textContent = "Buch hinterlegt – ersetzen"; k.classList.add("an"); } });
    k.onclick = () => { const f = $("#pdfDatei"); f.onchange = async () => { if (f.files[0]) { await pdfSpeichern("buch", k.dataset.litpdf, f.files[0]); k.textContent = "Buch hinterlegt – ersetzen"; k.classList.add("an"); } f.value = ""; }; f.click(); };
  });
}

/* ---------- Merkliste, Arbeitsblatt, Galerie ---------- */
function zeigeMerkliste() {
  kopf(""); unterleiste("");
  return Merk.seite(haupt(), { Z, klassenleben, klBereit: klassenlebenVorbereiten, karte, kern: blattKern, da: nochDa() });
}
/* Übersicht aller fertigen Arbeitsblätter (js/blaetter-uebersicht.js) */
async function zeigeBlaetter(teile) {
  kopf(""); unterleiste(""); const da = nochDa();
  await Promise.all([cssLaden("css/planung.css"), cssLaden("css/planung-beispiele.css"), cssLaden("css/blaetter-uebersicht.css"), window.Beispielstunden || ladeSkript("js/planung-beispiele.js"), ladeSkript("js/blaetter-uebersicht.js")]);
  if (da()) await BlaetterUebersicht.zeige(haupt(), { teile, da, themen: Z.index.filter(passtLand), faecher: faecherSichtbar().map(f => [f, fachName(f)]), bereiche: f => FAECHER[f].bereiche,
    klassen: Z.klassen, klassenWahl: klassenWahl(), unterleiste, kern: blattKern, alleKlassen: () => { Z.klassen.clear(); ls.set("klassen", []); if (/^#\/blaetter(\/[^/]+\/thema\/.+)?$/.test(location.hash)) route(); else location.hash = "#/blaetter"; } });
}
/* Wörter, Wortfelder, Verbformen und Grammatik aus den Duden-Büchern (js/nachschlagen.js), nur mit Code */
async function zeigeNachschlagen(teile) {
  kopf("deutsch"); unterleiste(""); const da = nochDa();
  await Promise.all([cssLaden("css/pflanzenfotos.css"), cssLaden("css/nachschlagen.css"), ladeSkript("js/nachschlagen.js")]);
  if (da()) await Nachschlagen.zeige(haupt(), teile, da);
}
const NACHSCHLAGEN_IC = '<svg viewBox="0 0 24 24"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v14H6.5A1.5 1.5 0 0 0 5 18.5zM5 18.5A1.5 1.5 0 0 0 6.5 20H19v-3"/><circle cx="11.5" cy="9" r="2.6"/><path d="m13.5 11 2 2"/></svg>';
/* Themen, in deren Kopf der Knopf „Nachschlagen“ steht, mit der passenden Ansicht */
const NACHSCHLAGEN_ORT = { woerterbuch: "woerter", nomen: "grammatik/nomen-gross", adjektive: "grammatik/adj-was", verben: "verbformen", pronomen: "grammatik/pron-personal", "kleine-wortarten": "grammatik/praep", satzarten: "grammatik/satzarten",
  satzgefuege: "grammatik/nebensatz", satzglieder: "grammatik/satz-umstellen", wortfamilien: "grammatik/wortfamilie", rechtschreibstrategien: "rechtschreiben", "erzaehlung-schreiben": "wortfelder", "kreatives-schreiben": "wortfelder", schreibprozess: "wortfelder" };
/* Ladeanzeigen: Bild je Bereich (GSLader in index.html); Balken mit Fortschritt; Hinweis, falls es lange dauert */
/* Handy in Desktop-Ansicht (Viewport 1280): Ladeanzeige so groß wie am PC – Zoom = Layoutbreite / echte Bildschirmbreite */
function laderZoom() {
  const quer = matchMedia("(orientation: landscape)").matches, sw = quer ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
  document.documentElement.style.setProperty("--lz", Math.min(3.5, Math.max(1, document.documentElement.clientWidth / (sw || 1))).toFixed(3));
}
laderZoom(); addEventListener("resize", laderZoom);
/* Arbeitsblatt: wie im Editor Handy-Ansicht auf Mobilgeräten und dunkler Modus schon beim Laden */
const VP_PORTAL = window.Mobil ? Mobil.vpPortal() : "width=1280", VP_BLATT_MOBIL = "width=device-width, initial-scale=1, viewport-fit=cover";
const blattMobil = () => screen.width < 1280 || matchMedia("(hover: none)").matches;
const blattDunkel = () => { try { return localStorage.getItem("gsp.dunkel") === "1"; } catch { return false; } };
function setzeViewport(v) { const m = document.querySelector('meta[name="viewport"]'); if (m && m.content !== v) m.content = v; laderZoom(); }
function zeigeLader(art = "portal", ort = haupt(), opt = {}) {
  const voll = GSLader.voll(art);
  /* steht dieselbe Anzeige schon da (z. B. vom Start), bleibt sie – die Animation läuft ruhig weiter */
  let el = ort.firstElementChild;
  if (!(el?.classList.contains("lader") && el.classList.contains("lader-" + art) && !el.classList.contains("fehler"))) {
    ort.innerHTML = GSLader.html(art, { dunkel: opt.dunkel, text: opt.text && esc(opt.text) }); el = ort.firstElementChild;
  }
  // Balken rückt auch zwischen zwei Schritten langsam weiter, damit nichts „hängt“; Stand hängt am Element (mehrere Ladevorgänge teilen sich eine Anzeige, nichts springt zurück)
  const male = () => { const i = $(".lader-balken i", el); if (!i || !el.isConnected) { clearInterval(el._uhr); return; } i.style.transform = `scaleX(${el._j.toFixed(3)})`; };
  return {
    setze(anteil) {
      const b = $(".lader-balken", el); if (!b) return;
      if (b.classList.contains("unbestimmt")) { b.classList.remove("unbestimmt"); const i = $("i", b); i.style.transition = "none"; i.style.transform = "scaleX(0)"; void i.offsetWidth; i.style.transition = ""; }
      el._z = Math.max(el._z || 0, Math.min(1, anteil)); el._j = Math.max(el._j || 0, el._z); male();
      el._uhr ||= setInterval(() => { el._j += (Math.min(.97, el._z + .2) - el._j) * .06; male(); }, 300);
    },
    fehler(t, nochmal) {
      clearInterval(el._uhr); el.classList.add("fehler");
      if (voll) { el.classList.remove("voll", "dunkel"); setzeViewport(window.Mobil ? Mobil.vpPortal() : VP_PORTAL); } // Kopfzeile wieder erreichbar
      el.innerHTML = `${GSLader.bild(art)}<div class="lader-text">${esc(t)}</div><button class="knopf" id="laderNochmal">Erneut versuchen</button>`;
      $("#laderNochmal").onclick = nochmal || (() => location.reload());
    },
  };
}
/* Viele Skripte auf einmal: einzeln holen (immer die neueste Fassung), aber in wenigen Bündeln ausführen. 160 einzelne Skripte zu starten kostet am Handy
   mehr als eine Sekunde. Nach jeder Datei meldet eine Marke, dass sie durchgelaufen ist. Bricht ein Bündel ab, kommt der Rest einzeln über ladeSkript,
   ein Fehler in einer Datei hält die folgenden also nicht auf. */
const BUENDEL = 25;
async function skripteLaden(liste, lader, bis = 1) {
  const offen = liste.map(f => `js/blatt/${f}.js`).filter(src => !geladen[src]); let n = 0;
  lader?.setze(.04);
  if (offen.length > 3) {
    const geholt = offen.map(src => holeSkript(src).then(bl => { lader?.setze(++n / offen.length * bis); return bl; }));
    for (let i = 0; i < offen.length; i += BUENDEL) buendelLaden(offen.slice(i, i + BUENDEL), geholt.slice(i, i + BUENDEL));
  }
  const alle = Promise.all(liste.map(f => ladeSkript(`js/blatt/${f}.js`)));
  if (offen.length) window.LernplattformOffline?.vorrangFuer?.(alle); // der Offline-Vorrat wartet so lange
  await alle;
}
function buendelLaden(srcs, geholt) {
  const lauf = skriptKette.then(() => Promise.all(geholt)).then(async teile => {
    let gelaufen = 0;
    if (teile.every(Boolean)) {
      window.__buendelMarke = i => { gelaufen = i; };
      const u = URL.createObjectURL(new Blob(teile.flatMap((t, i) => [t, `\n;__buendelMarke(${i + 1});\n`]), { type: "text/javascript" }));
      await new Promise(ok => { const el = document.createElement("script"); el.src = u; el.onload = el.onerror = ok; document.head.appendChild(el); });
      URL.revokeObjectURL(u);
    }
    return gelaufen;
  });
  /* was im Bündel nicht durchlief, einzeln und in Reihenfolge nachholen, bevor das nächste Bündel beginnt */
  const fertig = lauf.then(async g => { for (let i = g; i < srcs.length; i++) await skriptEinhaengen(srcs[i], await geholt[i]); });
  skriptKette = fertig;
  srcs.forEach((src, i) => { const p = geladen[src] = fertig; p.catch(() => { delete geladen[src]; if (skriptKette === fertig) skriptKette = Promise.resolve(); }); });
}

window.skripteLaden = skripteLaden; // für Pakete, die sich selbst nachladen (z. B. Übersetzungsdaten)
/* Arbeitsblatt-Editor (wird bei Bedarf nachgeladen) */
const geladen = {};
let skriptKette = Promise.resolve();
/* immer beim Server nachfragen, damit nie alte und neue Dateien gemischt werden (Browser-Zwischenspeicher); fehlt die Datei → null
   erst wenn die Freischaltung steht (gemeinsam/hefte.js), sonst kommen die leeren öffentlichen Fassungen, z. B. ohne Stationen */
const holeSkript = src => Promise.resolve(window.Hefte?.bereit).catch(() => { }).then(() => fetch(src, { cache: "no-cache" })).then(r => { if (!r.ok) throw new Error(src); return r.blob(); }).catch(() => null);
const skriptEinhaengen = (src, bl) => new Promise((ok, fehl) => {
  const u = bl ? URL.createObjectURL(new Blob([bl], { type: "text/javascript" })) : src, el = document.createElement("script");
  el.src = u; el.async = false;
  el.onload = () => { if (bl) URL.revokeObjectURL(u); ok(); };
  el.onerror = () => { if (bl) URL.revokeObjectURL(u); el.remove(); fehl(new Error(src)); };
  document.head.appendChild(el);
});
function ladeSkript(src) {
  if (geladen[src]) return geladen[src];
  const hol = holeSkript(src);
  /* async = false: Der Browser führt in der Reihenfolge des Einhängens aus. Die Kette wartet darum nur, bis eine Datei da ist und eingehängt wurde,
     nicht bis sie gelaufen ist. Fehlt eine Datei, bricht die Kette ab und alles Weitere lässt sich neu laden. */
  let fertig;
  const kette = skriptKette = skriptKette.then(() => hol).then(bl => { fertig = skriptEinhaengen(src, bl); return bl ? undefined : fertig; });
  const p = kette.then(() => fertig);
  p.catch(() => { delete geladen[src]; if (skriptKette === kette) skriptKette = Promise.resolve(); });
  return geladen[src] = p;
}
const blattApi = {
  haupt: () => haupt(), kopf, unterleiste, zaehler, ladeSkript,
  bilderListe() {
    const out = [], gesehen = new Set();
    for (const t of Z.index.filter(passtLand)) for (const b of [{ src: t.bild, titel: t.titel }, ...t.bilder]) if (b.src && !gesehen.has(b.src)) { gesehen.add(b.src); out.push({ ...b, such: (b.titel + " " + t.titel).toLowerCase() }); }
    for (const b of window.AB?.bildsatzBilder?.() || []) if (!gesehen.has(b.src)) { gesehen.add(b.src); out.push(b); }
    return out;
  },
};
const EDITOR_SKRIPTE = ["kern", "praxis-grundschule", "jojo-mathe", "farbe", "muster", "bausteine-basis", "bausteine-mathe", "bausteine-deutsch", "woerter/tiere", "woerter/pflanzen", "woerter/natur", "woerter/mensch", "woerter/alltag", "woerter/feste", "woerter/sachthemen", "woerter/mathe", "woerter/portal", "woerter/merkwoerter", "woerter/gsg-saetze", "texte/lesetexte", "bausteine-mathe2", "bausteine-deutsch2", "bausteine-sache", "bausteine-sache2", "nachbarn-daten", "bausteine-bild", "bausteine-bzfe", "steckbrief-daten", "bausteine-steckbrief", "bausteine-gemuese", "bausteine-saatgut", "bausteine-ernte", "bausteine-nuetzlinge", "bausteine-kraeuter", "bausteine-obst", "bausteine-blumen", "bausteine-klettern", "bausteine-faerben", "bausteine-lebensraeume", "bausteine-gewaesser", "bausteine-schall", "../musik/zeichen", "bausteine-musik", "bausteine-zeit", "bausteine-ort", "bausteine-laute", "bausteine-luft", "bausteine-wasser", "bausteine-karte", "bausteine-schwimmen", "bausteine-brief", "bausteine-handschrift", "bausteine-rechtschreibung", "bausteine-sprachvielfalt", "bausteine-bilderbuch", "bausteine-kunst", "druckvorlagen-daten", "bausteine-druckvorlage", "bausteine-symmetrie", "bausteine-ohr", "stationen-schall", "stationen-luft", "stationen-schwimmen", "stationen-wasser", "stationen-magnetismus", "bausteine-stationen", "bausteine-ticket", "euro-neu-daten", "bausteine-vergleichen", "waldsymbole", "bausteine-wald", "bausteine-jahr", "bausteine-hochbeet", "bausteine-mathe3", "bausteine-mathe4", "bausteine-geo", "bausteine-lesespur", "wortfelder-daten", "bausteine-deutsch3", "bausteine-deutsch4", "bausteine-deutsch5", "woerter/gwb", "bausteine-woerterbuch", "bausteine-deutsch6", "bausteine-deutsch7", "bausteine-mathe5", "bausteine-mathe6", "bausteine-wuerfelmaterial", "bausteine-malbus", "klassenleben-karten", "bausteine-klspiel", "bausteine-maerchen", "bewertung-daten", "bausteine-bewertung", "bausteine-reflexion", "textaufgaben-daten", "textaufgaben-wissen", "textaufgaben-rechnung", "bausteine-textaufgabe", "bausteine-textaufgabe2", "material-daten", "bausteine-material", "silben", "lesehilfe", "klassen", "bausteine-spiele", "bausteine-knobeln", "bausteine-sudoku", "../../../krimi/js/leute", "../../../krimi/js/leute-orte", "../../../krimi/js/zeichnen", "../../../krimi/js/vorrat-alltag", "../../../krimi/js/vorrat-antarktis", "../../../krimi/js/vorrat-buehne", "../../../krimi/js/vorrat-burg", "../../../krimi/js/vorrat-kairo", "../../../krimi/js/vorrat-masse", "../../../krimi/js/vorrat-nairobi", "../../../krimi/js/vorrat-paris", "../../../krimi/js/vorrat-sachen", "../../../krimi/js/vorrat-stadt", "../../../krimi/js/vorrat-tokio", "../../../krimi/js/vorrat-weltraum", "../../../krimi/js/vorrat-winter", "../../../krimi/js/vorrat-zoo", "../../../krimi/js/vorrat-zusatz", "../../../krimi/js/neu-stift", "../../../krimi/js/neu-alltag", "../../../krimi/js/neu-antarktis", "../../../krimi/js/neu-bahn", "../../../krimi/js/neu-buehne", "../../../krimi/js/neu-burg", "../../../krimi/js/neu-draussen", "../../../krimi/js/neu-kairo", "../../../krimi/js/neu-masse", "../../../krimi/js/neu-moebel", "../../../krimi/js/neu-nairobi", "../../../krimi/js/neu-paris", "../../../krimi/js/neu-stadt", "../../../krimi/js/neu-tokio", "../../../krimi/js/neu-weltraum", "../../../krimi/js/neu-winter", "../../../krimi/js/neu-wohnen", "../../../krimi/js/neu-zoo", "../../../krimi/js/neu-zusatz", "../../../krimi/js/faelle", "../../../krimi/js/kern", "../../../krimi/js/tipps", "krimi-schrift", "krimi-pruefen", "krimi-vorlagen", "krimi-tipps", "bausteine-krimi", "bausteine-tagbogen", "bausteine-erklaer", "bausteine-mregel", "sprachen", "bwgs/kern", "bwgs/lernen", "bwgs/sprache", "bwgs/rechtschreiben", "bwgs/schreiben", "bwgs/lesen", "bwgs/tests", "bwgs/klasse", "ssf/blaetter", "mmg/raetsel", "kartei/grammatik", "gsg/szenen", "bausteine-kurzaufgaben", "fachbegriffe-daten", "bausteine-fachbegriffe", "dre/kern", "dre/zahlen", "dre/rechnen", "dre/muster", "dre/groessen", "dre/sach", "regeln-deutsch", "verbformen-daten", "uebersichten-deutsch", "quellen", "qrcode-lib", "bausteine-qr", "bausteine-planen", "bausteine-druck", "bausteine-wortschatz", "stufen", "bausteine-designer", "bildquellen-daten", "bildquellen", "layout", "bausteine-auswahl", "vorschlaege", "lehrplan-hilfe", "sammlungen", "wuerfelbau-ed", "krimi-ed", "zeilen-editor", "plan-vollbild", "menue", "quelle-fragen", "editor"];
async function zeigeBlatt(teil) {
  if (!window.ABEditor) { kopf(""); unterleiste(""); if (blattMobil()) setzeViewport(VP_BLATT_MOBIL); }
  const da = nochDa(), lader = window.ABEditor ? null : zeigeLader("blatt", haupt(), { dunkel: blattDunkel() });
  try { await skripteLaden(EDITOR_SKRIPTE, lader, .85); }
  catch (e) { console.error(e); lader ? lader.fehler("Das Arbeitsblatt konnte nicht geladen werden. Bitte prüfe die Internetverbindung und versuche es noch einmal.", () => zeigeBlatt(teil)) : null; return; }
  await blattUebernehmen(); if (!da()) return;
  lader?.setze(.95);
  const zeigen = ABEditor.zeige(blattApi, teil);
  if (lader) window.LernplattformOffline?.vorrangFuer?.(zeigen);
  await zeigen;
}
/* frühere Arbeitsblatt-Liste (nur Aufgaben) einmalig übernehmen */
async function blattUebernehmen() {
  const alt = ls.get("blatt", null); if (!alt || !alt.length) return;
  for (const b of alt) {
    const [f, id] = b.t.split("/");
    try { const t = await thema(f, id); const a = t.aufgaben[b.i]; if (a && !ABSpeicher.aufgabeKeys().has(b.t + "|" + b.i)) ABSpeicher.aufgabeUmschalten(b.t + "|" + b.i, true, { ...a, z: b.z }); } catch {}
  }
  try { localStorage.removeItem("gsp.blatt"); } catch {}
}
/* Bildbetrachter oben auf der Themenseite (ab 5 Bildern): großes Bild mit Beschriftung, darunter Leiste mit allen Bildern (Raster-Knopf links) */
/* Bilder eines Themas (js/mediathek.js): ab fünf als Betrachter mit Leiste, sonst nebeneinander → { zeige(src) } */
function themaBilder(el, t) {
  const g = new Set(), l = (t.bilder || []).filter(b => b.src && !g.has(b.src) && g.add(b.src)).map(b => ({ gross: b.src, klein: kleinBild(b.src), t: (b.titel || "").trim() }));
  if (l.length >= 5) { el.innerHTML = "<div></div>"; const v = bildViewer(el.firstChild, l); return { zeige: src => v.zeig(Math.max(0, l.findIndex(b => b.gross === src))) }; }
  el.innerHTML = t.abschnitte.filter(a => a.key === "bilder").map(a => `<div class="bilder">${kleinBilder(a.html)}</div>`).join("");
  $$(".bilder figure", el).forEach(f => {
    f.onclick = () => lupe(f.querySelector("img").dataset.gross || f.querySelector("img").src, f.querySelector("figcaption")?.firstChild?.textContent || f.querySelector("figcaption")?.textContent);
    const img = f.querySelector("img"), kn = document.createElement("span"), voll = img.dataset.gross || img.getAttribute("src"), name = (f.querySelector("figcaption")?.textContent || img.alt || t.titel).trim();
    let zeigt = voll; kn.className = "bild-kn"; img.after(kn); const symbole = bildSymbole(img, kn, () => ({ eigen: zeigt, titel: name }));
    if (f.dataset.leer && !f.querySelector(".bild-wahl")) {
      /* Fassung zum Beschriften: Umschalter in der Bildleiste statt eigenem Bild */
      const cap = f.querySelector("figcaption");
      cap.innerHTML = `<span>${cap.innerHTML}</span><span class="bild-wahl"><button class="an" data-tip="Mit Beschriftung">Beschriftet</button><button data-tip="Ohne Wörter, zum Beschriften">Leer</button></span>`;
      cap.querySelectorAll(".bild-wahl button").forEach((k, i) => k.onclick = e => {
        e.stopPropagation(); img.src = zeigt = i ? f.dataset.leer : voll; symbole();
        cap.querySelectorAll(".bild-wahl button").forEach((x, j) => x.classList.toggle("an", j === i));
      });
    }
    const form = () => {
      const q = img.naturalWidth / img.naturalHeight;
      if (f.closest(".bilder")) f.style.setProperty("--q", q.toFixed(3));
      f.classList.toggle("breit", q > 1.8 && q <= 2.6);
      f.classList.toggle("ganz", q > 2.6);
    };
    img.complete && img.naturalWidth ? form() : img.addEventListener("load", form, { once: true });
  });
  return { zeige: src => $$(".bilder figure", el).find(f => (f.querySelector("img").dataset.gross || f.querySelector("img").getAttribute("src")) === src)?.scrollIntoView({ block: "nearest" }) };
}
/* Symbole „Tafel“ und „Blatt“ auf einem Bild der App, eigen() = das gezeigte Bild wie in js/mediathek.js → neu zeichnen, wenn es wechselt */
function bildSymbole(img, kn, eigen) {
  const zeichne = () => { const f = eigen(); kn.innerHTML = Fremdbild.knoepfe(f.titel, { tafel: "data-tafel", blatt: "data-blatt", an: Mediathek.istDrauf(f) }); };
  kn.onclick = e => {
    e.stopPropagation(); const b = e.target.closest("button"), f = eigen(); if (!b) return;
    if ("tafel" in b.dataset) Fremdbild.knopfTut(b, () => Mediathek.anDieTafel(f));
    else if (Mediathek.istDrauf(f)) location.hash = "#/arbeitsblatt";
    else Fremdbild.knopfTut(b, async () => { await Mediathek.aufsBlatt(f); Fremdbild.knopfDrauf(b); });
  };
  Fremdbild.anBild(img, kn); zeichne(); return zeichne;
}
function bildViewer(box, B) {
  {
    const v = document.createElement("div"); v.className = "bviewer"; v.tabIndex = 0;
    v.innerHTML = `<div class="bv-buehne"><button class="bv-pf l" aria-label="Zurück" data-tip="Zurück (←)">‹</button><img class="bv-bild" alt=""><button class="bv-pf r" aria-label="Weiter" data-tip="Weiter (→)">›</button><span class="bild-kn"></span></div>
      <div class="bv-raster" hidden>${B.map((b, i) => `<button data-i="${i}" title="${esc(b.t)}"><img src="${esc(b.klein)}" alt="" loading="lazy"></button>`).join("")}</div>
      <div class="bv-unter"></div>
      <div class="bv-leiste"><button class="bv-gitter" data-tip="Übersicht aller Bilder" aria-label="Übersicht"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg></button>
      <div class="bv-streifen">${B.map((b, i) => `<button data-i="${i}" title="${esc(b.t)}"><img src="${esc(b.klein)}" alt="" loading="lazy"></button>`).join("")}</div></div>`;
    box.replaceWith(v);
    let i = 0;
    const bild = $(".bv-bild", v), unter = $(".bv-unter", v), streifen = $(".bv-streifen", v), raster = $(".bv-raster", v), buehne = $(".bv-buehne", v);
    const symbole = bildSymbole(bild, $(".bild-kn", v), () => ({ eigen: B[i].gross, titel: B[i].t }));
    const zeig = n => {
      i = (n + B.length) % B.length;
      bild.src = B[i].gross; unter.textContent = B[i].t; symbole();
      streifen.querySelectorAll("button").forEach((b, j) => b.classList.toggle("an", j === i));
      const b = streifen.children[i]; streifen.scrollTo({ left: b.offsetLeft - streifen.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
    };
    const gitter = an => { raster.hidden = !an; buehne.hidden = an; unter.hidden = an; $(".bv-gitter", v).classList.toggle("an", an); };
    $(".bv-pf.l", v).onclick = () => zeig(i - 1);
    $(".bv-pf.r", v).onclick = () => zeig(i + 1);
    bild.onclick = () => lupe(B[i].gross, B[i].t);
    streifen.onclick = e => { const b = e.target.closest("button"); if (b) { gitter(false); zeig(+b.dataset.i); } };
    raster.onclick = e => { const b = e.target.closest("button"); if (b) { gitter(false); zeig(+b.dataset.i); } };
    $(".bv-gitter", v).onclick = () => gitter(raster.hidden);
    let x0 = null;
    buehne.addEventListener("pointerdown", e => { x0 = e.clientX; });
    buehne.addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) zeig(i + (e.clientX < x0 ? 1 : -1)); x0 = null; });
    v.addEventListener("keydown", e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); zeig(i + (e.key === "ArrowRight" ? 1 : -1)); } });
    document.addEventListener("keydown", e => {
      if (!v.isConnected || (e.key !== "ArrowLeft" && e.key !== "ArrowRight") || !v.matches(":hover") || e.target.closest?.("input,textarea")) return;
      e.preventDefault(); e.stopImmediatePropagation(); zeig(i + (e.key === "ArrowRight" ? 1 : -1));
    }, true);
    zeig(0);
    return { zeig: n => { gitter(false); zeig(n); } };
  }
}

function zeigeGalerie() {
  kopf(""); unterleiste("");
  haupt().innerHTML = `<div class="bb-seite"></div>`;
  Bildbrowser.einbetten($(".bb-seite"));
}
function lupe(src, titel, t) {
  $("#lupeBild").innerHTML = `<img src="${esc(src)}" alt=""><figcaption>${esc(titel || "")}${t ? ` · <a href="#/thema/${t.fach}/${t.id}">${esc(t.titel)}</a>` : ""}</figcaption>`;
  $("#lupe").hidden = false;
}

/* ---------- Suche: js/suche.js ---------- */
const sucheAuf = () => { Suche.auf(); if (!restDa) Promise.all([ladenRest(), Nachher.holen()]).then(() => Suche.frisch()).catch(() => { }); };

/* ---------- Info ---------- */
function infoAuf() {
  const quellen = landListe().map(l => Object.entries(Z.lp[l] || {}).filter(([k]) => planAn(l, k)).map(([, p]) => `<li>${esc(p.titel)}${p.fassung ? " (" + esc(p.fassung) + ")" : ""}: ${esc(p.stand)}${p.url ? ` – <a href="${esc(p.url)}" target="_blank" rel="noopener">Quelle</a>` : ""}</li>`).join("")).join("");
  $("#infoInhalt").innerHTML = `<h2>Hilfe</h2>
    <p style="margin:4px 0 14px"><button class="knopf" id="infoRg">Rundgang durch die App</button></p>
    ${window.LernplattformSync?.an() ? "" : `<p style="margin:0 0 14px">Deine eigenen Daten liegen nur in diesem Browser. Unter Einstellungen › Sichern &amp; Laden kannst du sie sichern oder synchronisieren.</p>`}
    <h3>Tastatur</h3><table>
    <tr><td><kbd>←</kbd> <kbd>→</kbd></td><td>Bereich in der Unterleiste wechseln</td></tr>
    <tr><td><kbd>↑</kbd> <kbd>↓</kbd></td><td>Abschnitt in der Seitenleiste wechseln</td></tr>
    <tr><td><kbd>Strg</kbd>+<kbd>←</kbd> <kbd>→</kbd></td><td>Fach wechseln</td></tr>
    <tr><td><kbd>Esc</kbd></td><td>zurück</td></tr><tr><td><kbd>f</kbd></td><td>Suche</td></tr>
    <tr><td><kbd>h</kbd></td><td>Kopfzeile aus/ein</td></tr><tr><td><kbd>m</kbd></td><td>Merkliste</td></tr><tr><td><kbd>n</kbd></td><td>Notiz anheften</td></tr><tr><td><kbd>a</kbd></td><td>Arbeitsblatt</td></tr></table>
    <h3>Arbeitsblatt</h3><table>
    <tr><td><kbd>↑</kbd> <kbd>↓</kbd></td><td>Baustein wählen</td></tr><tr><td><kbd>Alt</kbd>+<kbd>↑</kbd> <kbd>↓</kbd></td><td>Baustein verschieben</td></tr>
    <tr><td><kbd>Strg</kbd>+<kbd>D</kbd></td><td>Duplizieren</td></tr><tr><td><kbd>Entf</kbd></td><td>Löschen</td></tr>
    <tr><td><kbd>Strg</kbd>+<kbd>Z</kbd> / <kbd>Y</kbd></td><td>Rückgängig / Wiederholen</td></tr><tr><td><kbd>Strg</kbd>+<kbd>P</kbd></td><td>Drucken</td></tr>
    <tr><td><code>**fett**</code> <code>*kursiv*</code></td><td><code>__unterstrichen__</code> <code>==markiert==</code></td></tr></table>
    <h3>Lehrpläne</h3><ul>${quellen}</ul>
    ${literaturHtml()}
    <h3>Lizenz</h3><p style="margin:0">Lehrplantexte Sachsen-Anhalt: LISA, CC BY-SA 4.0. Hessen und Thüringen sind sinngemäß zusammengefasst.</p>
    <p style="margin:6px 0 0">Grundschrift: © 2011 Grundschulverband e.V. und Wissenschaftliche Einrichtung der Laborschule Bielefeld – Nutzung nur für nicht kommerzielle Zwecke. Andika und Times (Liberation Serif): SIL Open Font License.</p>`;
  $("#info").hidden = false;
  literaturBinden();
  $("#infoRg").onclick = () => { $("#info").hidden = true; rundgangAuf(); };
}


/* ---------- Rundgang (Menü › Hilfe): interaktive Übersicht aus rundgang/index.html im Vollbild-Rahmen.
   „In der App zeigen“ schließt den Rahmen, springt an die Stelle und lässt unten einen Knopf zurück zur Station. ---------- */
const RG_KEY = "gsp.rundgang";
function rundgangAuf(station) {
  const f = $("#rundgangRahmen"), ziel = "rundgang/index.html" + (station ? "#" + station : "");
  if (!f.getAttribute("src")) f.src = ziel;
  else if (station) try { f.contentWindow.location.hash = station; } catch { f.src = ziel; }
  $("#rundgang").hidden = false; $("#rgZurueck").hidden = true;
  setTimeout(() => { try { f.contentWindow.focus(); } catch { } }, 60);
}
function rundgangZu() { $("#rundgang").hidden = true; }
function rgKnopf() {
  let st = null; try { st = JSON.parse(sessionStorage.getItem(RG_KEY) || "null"); } catch { }
  $("#rgZurueck").hidden = !st || !$("#rundgang").hidden;
  $("#rgZurueck").classList.toggle("oben", /^#\/klasse/.test(location.hash));
  if (st) $("#rgStation").textContent = st.titel || "";
}
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || !e.data.rundgang) return;
  const d = e.data;
  if (d.was === "zu") { rundgangZu(); try { sessionStorage.removeItem(RG_KEY); } catch { } rgKnopf(); return; }
  if (d.was === "gehe") {
    rundgangZu();
    try { sessionStorage.setItem(RG_KEY, JSON.stringify({ station: d.station, titel: d.titel })); } catch { }
    if (d.hash && location.hash !== d.hash) location.hash = d.hash;
    rgKnopf();
    if (d.tat) setTimeout(() => {
      if (d.tat === "suche") sucheAuf();
      else if (d.tat === "menue") $("#kMenue").click();
      else if (d.tat === "tafel") $("#tafelKnopf")?.click();
      else if (d.tat === "sichern") sichernAuf();
      else if (d.tat === "papierkorb") Papierkorb.auf();
      else if (d.tat === "hintergrund") window.GSHg?.auf();
    }, d.hash ? 700 : 50);
  }
});

/* ---------- Fachbegriffe (Burger-Menü): Nachschlagen der lateinischen Grammatikbegriffe ---------- */
async function fachbAuf() {
  const box = $("#fachbInhalt");
  try { await ladeSkript("js/blatt/fachbegriffe-daten.js"); } catch { }
  const L = window.FACHBEGRIFFE || [], G = window.FACHBEGRIFFE_GRUPPEN || [];
  const zeile = r => { const nm = window.fachbegriffNamen(r); return `<tr><td><b>${esc(nm.f)}</b></td><td>${esc(nm.b).replace(/\n/g, "<br>")}</td><td class="fb-bsp">${esc(r[2]).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>")}</td><td><a class="fb-s" href="#" data-buch="${r[4]}|${r[5]}">S. ${r[5]}</a></td></tr>`; };
  const liste = q => { q = q.trim().toLowerCase(); const l = L.filter(r => !q || (() => { const n = window.fachbegriffNamen(r); return n.f + " " + n.b + " " + r[2].replace(/\*\*/g, ""); })().toLowerCase().includes(q));
    if (!l.length) return `<p class="fb-leer">Nichts gefunden.</p>`;
    return q ? `<table>${l.map(zeile).join("")}</table>` : G.map(g => { const t = l.filter(r => r[3] === g); return t.length ? `<h3>${esc(g)}</h3><table>${t.map(zeile).join("")}</table>` : ""; }).join(""); };
  box.innerHTML = `<h2>Fachbegriffe</h2><div class="such-feld fb-such"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="Begriff suchen …" autocomplete="off"></div><div class="fb-liste">${liste("")}</div>`;
  const i = box.querySelector("input"); i.oninput = () => box.querySelector(".fb-liste").innerHTML = liste(i.value);
  $("#fachb").hidden = false; setTimeout(() => i.focus(), 30);
}


/* ---------- Offline ---------- */
const mb = b => b >= 1e9 ? (b / 1e9).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " GB" : Math.max(1, Math.round(b / 1e6)) + " MB";
let offT = 0;
addEventListener("lernplattform-offline", () => { if (!offT) offT = setTimeout(() => { offT = 0; if (!$("#offline").hidden) offlineZeichnen(); else offlinePunkt(); }, 250); });
async function offlinePunkt() { const st = await window.LernplattformOffline?.status(); $("#offPunkt").hidden = !st?.some(p => p.lauf); }
async function offlineZeichnen() {
  const O = window.LernplattformOffline, box = $("#offlineInhalt");
  if (!O) { box.innerHTML = `<h2>Offline</h2><p class="off-leer">In dieser Fassung nicht verfügbar.</p>`; return; }
  const [st, sch] = await Promise.all([O.status(), navigator.storage?.estimate?.().catch(() => null)]);
  const zeile = p => {
    const pr = p.lauf ? Math.floor(p.lauf.fertig / Math.max(1, p.lauf.gesamt) * 100) : 0;
    const stand = p.lauf ? `${pr} %` : !p.an ? "" : p.fertig ? `<span class="off-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Gespeichert</span>`
      : p.anzahl ? `${Math.floor(p.gespeichert / p.anzahl * 100)} %` : navigator.onLine ? "Wird geprüft …" : "Nicht gespeichert";
    return `<div class="off-zeile${p.an ? " an" : ""}">
      <div class="off-text"><b>${esc(p.name)}</b><small>${esc(p.info)}${p.bytes ? " · " + mb(p.bytes) : ""}</small></div>
      <div class="off-stand">${stand}</div>
      ${p.auto ? `<span class="off-auto" title="Wird immer gespeichert">Immer</span>` : `<label class="off-schalter" title="${p.an ? "Vom Gerät entfernen" : "Auf dem Gerät speichern"}"><input type="checkbox" data-paket="${p.id}"${p.an ? " checked" : ""}><i></i></label>`}
      ${p.lauf ? `<div class="off-balken"><i style="width:${pr}%"></i></div>` : ""}
    </div>`;
  };
  box.innerHTML = `<h2>Offline</h2>${st.map(zeile).join("")}${sch?.usage ? `<p class="off-fuss">Belegt auf diesem Gerät: ${mb(sch.usage)}</p>` : ""}`;
  $("#offPunkt").hidden = !st.some(p => p.lauf);
}
/* ---------- Einstellungen: Länder und Lehrpläne (mit Fassungen) sowie Meine Fächer ---------- */
const lpJahr = p => p.fassung || (String(p.stand || p.titel || "").match(/\b(?:19|20)\d\d\b/g) || []).pop() || "";
function lpKarte(l) {
  const plaene = Z.lp[l] || {}, nachFach = {};
  for (const k of Object.keys(plaene)) (nachFach[k.split("~")[0]] ||= []).push(k);
  const reihe = [...Object.keys(FAECHER).filter(f => nachFach[f] && (!FAECHER[f].spaeter || fachAn(f))), ...Object.keys(nachFach).filter(f => !FAECHER[f])];
  const an = landAn(l), rahmen = !!RAHMEN[l], letztes = !rahmen && an && laenderAn().length === 1;
  const fName = f => FAECHER[f] ? (l === "th" && FAECHER[f].nameTh) || (l === "lsa" && FAECHER[f].nameLsa) || FAECHER[f].name : f;
  const zeilen = reihe.map(f => {
    const keys = nachFach[f].sort((a, b) => String(lpJahr(plaene[b])).localeCompare(String(lpJahr(plaene[a]))));
    return `<div class="ew-fach"><i style="background:var(--${FAECHER[f] ? f : "grau"})"></i><span>${esc(fName(f))}</span>
      <span class="ew-chips">${keys.map(k => { const on = !WAHL.plaeneAus.includes(l + "|" + k);
        return `<button class="ew-chip${on ? " an" : ""}" data-lpplan="${l}|${k}" aria-pressed="${on}" data-tip="${esc(plaene[k].stand || plaene[k].titel || "")}">${ICON.haken}${esc(lpJahr(plaene[k]) || "an")}</button>`; }).join("")}</span></div>`;
  }).join("");
  return `<div class="ew-land${an ? "" : " aus"}">
    <div class="ew-kopf"><b>${esc(lpName(l)[0])}</b>${rahmen ? "" : `<small>${esc(lpName(l)[1])}</small>`}
      <label class="off-schalter"><input type="checkbox" data-lpland="${l}"${an ? " checked" : ""}${letztes ? " disabled" : ""}><i></i></label></div>
    <div class="ew-faecher">${zeilen || `<div class="ew-leer">Noch kein Lehrplan hinterlegt</div>`}</div></div>`;
}
function faecherZeichnen() {
  const aus = faecherAus(), an = Object.keys(FAECHER).filter(f => !aus.includes(f));
  const rahmen = Object.keys(RAHMEN).filter(l => Z.lp[l]);
  $("#faecherListe").innerHTML = `<h3>Länder und Lehrpläne</h3><div class="ew-raster">${landListe().map(lpKarte).join("")}</div>
    ${rahmen.length ? `<h3>Länderübergreifend</h3><div class="ew-raster">${rahmen.map(lpKarte).join("")}</div>` : ""}
    <h3>Meine Fächer</h3>${Object.keys(FAECHER).map(f => `<div class="off-zeile${aus.includes(f) ? "" : " an"}">
      <div class="off-text"><b>${esc(fachName(f))}</b>${FAECHER[f].nur ? `<small>nur ${esc(FAECHER[f].nur.map(l => lpName(l)[0]).join(", "))}</small>` : ""}</div>
      <label class="off-schalter"><input type="checkbox" data-fachan="${f}"${aus.includes(f) ? "" : " checked"}${!aus.includes(f) && an.length === 1 ? " disabled" : ""}><i></i></label></div>`).join("")}
    <h3>Klassen</h3><div class="off-zeile${ls.get("halbjahr", false) === true ? " an" : ""}">
      <div class="off-text"><b>Halbjahr unterscheiden</b></div>
      <label class="off-schalter"><input type="checkbox" data-halbjahr${ls.get("halbjahr", false) === true ? " checked" : ""}><i></i></label></div>
    ${window.Hefte?.frei() ? `<h3>Zeitschriften</h3><div class="off-zeile an"><div class="off-text"><b>Freigeschaltet</b></div><button class="ew-sperren" data-heftesperren>Sperren</button></div>` : ""}
    <h3>Tafeltool</h3><div id="ewTafel">${tafelZeilen()}</div>`;
}
/* Werkzeuge der oberen Tafeltool-Leiste: per Rechtsklick dort ausgeblendet, hier wieder eingeblendet */
function tafelZeilen() {
  if (!window.KL) { klasseVorbereiten().then(() => { const el = $("#ewTafel"); if (el) el.innerHTML = tafelZeilen(); }).catch(() => { }); return ""; }
  const sicht = KL.REIHE.filter(KL.zeigbar);
  return `<div class="ew-tafel">${KL.REIHE.map(w => { const on = KL.zeigbar(w);
    return `<button class="ew-tw${on ? " an" : ""}" data-kwan="${w}" aria-pressed="${on}"${on && sicht.length === 1 ? " disabled" : ""}>${KL.ic(KL.W[w].ic || "M4 4h16v16H4z")}<span>${esc(KL.W[w].name)}</span></button>`; }).join("")}</div>`;
}
document.addEventListener("click", e => {
  const c = e.target.closest?.("[data-kwan]"); if (!c || c.disabled || !window.KL) return;
  KL.ausblenden(c.dataset.kwan, KL.zeigbar(c.dataset.kwan)); $("#ewTafel").innerHTML = tafelZeilen();
});
document.addEventListener("click", e => { if (e.target.closest?.("[data-heftesperren]")) Hefte.sperren().then(() => location.reload()); });
function einstellungenAuf() { $("#faecher").hidden = false; window.SzeneStart?.einstellungen(); faecherZeichnen(); if (!restDa) ladenRest().then(() => $("#faecher").hidden || faecherZeichnen()).catch(() => { }); $("#faecherInhalt").scrollTop = 0; }
function wahlSetzen(fn) {
  const sy = $("#faecherInhalt").scrollTop;
  fn(WAHL); ls.set("lpWahl", WAHL); landPruefen(); ls.set("land", Z.land);
  route(); $("#faecher").hidden = false; faecherZeichnen(); $("#faecherInhalt").scrollTop = sy;
}
document.addEventListener("change", e => {
  const l = e.target.closest?.("[data-lpland]"); if (!l) return;
  wahlSetzen(w => { w.laenderAus = w.laenderAus.filter(x => x !== l.dataset.lpland); if (!l.checked) w.laenderAus.push(l.dataset.lpland); });
});
document.addEventListener("click", e => {
  const b = e.target.closest?.("[data-lpplan]");
  if (b) { const id = b.dataset.lpplan; wahlSetzen(w => { const aus = w.plaeneAus.includes(id); w.plaeneAus = w.plaeneAus.filter(x => x !== id); if (!aus) w.plaeneAus.push(id); }); return; }
  const o = e.target.closest?.("[data-einstellungen]"); if (o) { e.preventDefault(); einstellungenAuf(); }
});
document.addEventListener("change", e => {
  const c = e.target.closest?.("[data-fachan]"); if (!c) return;
  const f = c.dataset.fachan;
  const sy = $("#faecherInhalt").scrollTop;
  Faecher.setze(f, c.checked); zaehler(); route(); $("#faecher").hidden = false; faecherZeichnen(); $("#faecherInhalt").scrollTop = sy;
});
document.addEventListener("change", e => {
  const c = e.target.closest?.("[data-halbjahr]"); if (c) ls.set("halbjahr", c.checked);
});
function offlineAuf() {
  $("#offline").hidden = false;
  offlineZeichnen();
}
document.addEventListener("change", e => {
  const c = e.target.closest?.("[data-paket]");
  if (c) window.LernplattformOffline?.schalte(c.dataset.paket, c.checked).then(offlineZeichnen);
});

/* ---------- Sichern & Laden: gemeinsamer Dialog aller Fächer (gemeinsam/sicherung.js) ---------- */
function sichernAuf() { window.LernplattformSicherung?.oeffnen({ akzent: "var(--akzent)", flaeche: "var(--flaeche)" }); }

/* ---------- Zeitschriften ---------- */
const ZS_KURZ = { gm: "GM", gd: "GD", gs: "GS", fm: "FM", gsm: "GSM", pg: "PG", kk: "KK", htw: "HTW", gsz: "GSZ", bp: "bildung+" };
const ZS_ART_REIHE = ["Unterrichtsidee", "Leistung & Beurteilung", "Grundlagen", "Knobelei", "Magazin", "Eltern", "Material"];
const ZS_DIDAKTIK = { sichern: "Sichern", lernstrategien: "Lernstrategien", digital: "Digitale Medien", sprache: "Sprache im Fach",
  kooperativ: "Kooperatives Lernen", darstellungen: "Darstellungen", methoden: "Methoden", bilderbuch: "Bilderbücher",
  bewegung: "Bewegung", ausserschulisch: "Außerschulisch", spiele: "Spiele", differenzierung: "Differenzierung",
  diagnose: "Diagnose", daz: "DaZ", ki: "KI", bne: "BNE", gespraech: "Gespräche", uebergaenge: "Übergänge", inklusion: "Inklusion",
  schulrecht: "Schulrecht und Kinderschutz", elternarbeit: "Elternarbeit", begabung: "Begabung", aktivierung: "Kognitive Aktivierung" };
const zsHeftName = h => `${ZS_KURZ[h.reihe]} ${h.heftnr || h.nr}`;
const zsSeiten = a => a.os ? "" : a.bis > a.seite ? `S. ${a.seite}–${a.bis}` : `S. ${a.seite}`;
const zsKlasse = a => a.klassen ? `Kl. ${a.klassen.replace(/\s*[–-]\s*/, "–")}` : "";
const zsSort = (x, y) => ZS_ART_REIHE.indexOf(x.art) - ZS_ART_REIHE.indexOf(y.art) || String(y.heft.jahr).localeCompare(String(x.heft.jahr)) || x.seite - y.seite;
function zsKarte(a) {
  const klein = a.art === "Eltern" || a.art === "Knobelei" || a.art === "Material";
  return `<button class="zs-karte ${klein ? "klein" : ""}" data-zs="${a.heft.id}|${a.seite}" style="--zs:var(--zs-${a.heft.reihe})">
    <span class="zs-kopf"><span class="zs-heft">${zsHeftName(a.heft)}<small>${esc(a.heft.jahr)}</small></span><span class="zs-art">${esc(a.art)}</span></span>
    <b>${esc(a.titel)}</b>${klein ? "" : `<span class="zs-txt">${a.text}</span>`}
    <span class="zs-fuss">${zsKlasse(a) ? `<span>${zsKlasse(a)}</span>` : ""}<span class="zs-hn">${esc(a.heft.titel)}</span></span></button>`;
}
function zsKarten(liste) {
  const l = [...liste].sort(zsSort);
  const haupt = l.filter(a => a.art !== "Eltern" && a.art !== "Knobelei" && a.art !== "Material"), rest = l.filter(a => !haupt.includes(a));
  return `<div class="zs-raster">${haupt.map(zsKarte).join("")}</div>${rest.length ? `<div class="zs-raster klein">${rest.map(zsKarte).join("")}</div>` : ""}`;
}
function zsFinde(heftId, seite) {
  const h = Z.hefte.find(x => x.id === heftId); if (!h) return null;
  return h.artikel.find(a => a.seite === +seite) || null;
}
function zsThemenChips(a, ohne) {
  return a.themen.filter(t => t !== ohne).map(t => {
    if (t.startsWith("didaktik:")) return `<a class="zs-chip did" href="#/gestalten/didaktik/${esc(t.slice(9))}">${esc(ZS_DIDAKTIK[t.slice(9)] || t.slice(9))}</a>`;
    const th = Z.index.find(x => x.id === t); if (!th) return "";
    return `<a class="zs-chip" href="#/thema/${th.fach}/${th.id}" style="--akzent:var(--${th.fach})">${esc(th.titel)}</a>`;
  }).join("");
}
async function zsOeffne(heftId, seite, el, pdfSeite) {
  const h = Z.hefte.find(x => x.id === heftId); if (!h) return;
  const datei = await pdfHole("heft", h.id), material = h.mat ? h.id : "";
  const zitat = n => { const s = n - (h.versatz || 0), a = h.artikel.filter(x => x.seite <= s).sort((x, y) => y.seite - x.seite)[0]; return a ? { k: APA.kurzArtikel(a, h), seite: s } : null; };
  if (datei) { pdfZeigen({ datei, seiten: [pdfSeite || ((+seite || 1) + h.versatz)], titel: h.titel || h.name || "Heft", angabe: seite ? "S. " + seite : "", schluessel: "heft:" + h.id, el, zitat, material }); return; }
  if (h.pdf) { pdfZeigen({ url: h.pdf, seiten: [pdfSeite || ((+seite || 1) + h.versatz)], titel: h.titel, angabe: seite ? "S. " + seite : "", schluessel: "heft:" + h.id, el, zitat, material }); return; }
  if (h.drive) window.open(`https://drive.google.com/file/d/${h.drive}/view`, "_blank", "noopener");
}
/* Hefte, von denen nur das Begleitmaterial da ist: Klick auf den Beitrag öffnet gleich die Materialliste – aus der Suche heraus auf der Heftseite */
function zsMaterial(heftId, seite, el) {
  el = el?.querySelector(".hm-knopf") || el;
  if (el && el.getClientRects().length && !el.closest("#suche")) { HeftMaterial.oeffnen(el, heftId, seite); return; }
  Z.matAuf = heftId + "|" + seite;
  if (location.hash === "#/zeitschriften/" + heftId) zsMatAuf(); else location.hash = "#/zeitschriften/" + heftId;
}
function zsMatAuf() {
  const k = Z.matAuf && $(`.zs-zeile[data-zs="${Z.matAuf}"]`); Z.matAuf = null; if (!k) return;
  k.scrollIntoView({ block: "center" }); const b = $(".hm-knopf", k); setTimeout(() => HeftMaterial.oeffnen(b, ...b.dataset.hm.split("|")), 60);
}
window.heftBeitrag = (id, seite) => zsFinde(id, seite)?.titel;
async function zsZeige(heftId, seite) {
  const a = zsFinde(heftId, seite); if (!a) return;
  const h = a.heft, thema = (location.hash.match(/^#\/thema\/[^/]+\/([^/]+)/) || [])[1];
  const andere = h.artikel.filter(x => x !== a && x.art !== "Eltern" && x.art !== "Knobelei").length;
  const lesbar = h.pdf || h.drive || await pdfHat("heft", h.id);   // ohne PDF gäbe es nichts zu öffnen
  let v = null;
  if (a.voll) v = Z.voll[`${h.id}/${a.seite}`] ||= await fetch(`daten/volltext/${h.id}/${a.seite}.json`).then(r => r.ok ? r.json() : null).catch(() => null);
  const kopf = `
    <div class="zs-d-kopf" style="--zs:var(--zs-${h.reihe})">
      <a href="#/zeitschriften/${h.id}" class="zs-d-heft">${esc(h.reihenname)} ${esc(h.heftnr || h.nr)} · ${esc(h.jahr)} · <i>${esc(h.titel)}</i></a>
      ${lesbar ? `<a href="#" class="seite-link" data-zsheft="${h.id}|${a.seite}">${zsSeiten(a)}</a>` : `<span class="seite-link">${zsSeiten(a)}</span>`}</div>
    <h2>${esc(a.titel)}</h2>
    ${v?.untertitel ? `<p class="zs-d-unter">${esc(v.untertitel)}</p>` : ""}
    <div class="zs-d-meta"><span class="zs-art">${esc(a.art)}</span>${zsKlasse(a) ? `<span>${zsKlasse(a)}</span>` : ""}${a.ki ? `<span class="zs-ki" data-tip="Laut Bildnachweis im Heft sind Abbildungen in diesem Beitrag KI-generiert">KI-Abbildungen</span>` : ""}${(v?.autor || (a.autor !== "-" && a.autor)) ? `<span class="zs-d-autor">${esc(v?.autor || a.autor)}</span>` : ""}</div>`;
  const themen = a.themen.filter(t => t !== thema).length ? `<div class="zs-d-themen">${zsThemenChips(a, thema)}</div>` : "";
  const box = $("#zsInhalt");
  box.classList.toggle("voll", !!v);
  box.innerHTML = v ? `${kopf}<div class="vt">${v.html}</div>${themen}` : `${kopf}
    <p class="zs-d-text">${a.text}</p>
    ${a.material ? `<div class="zs-d-mat">${ICON.blatt}<span>${esc(a.material)}</span></div>` : ""}
    ${themen}
    <div class="zs-d-fuss">${lesbar ? `<button class="knopf" data-zsheft="${h.id}|${a.seite}">${ICON.rechts}Im Heft lesen</button>` : ""}
      ${andere ? `<a class="knopf leise" href="#/zeitschriften/${h.id}">Ganzes Heft · ${andere + 1} Beiträge</a>` : ""}</div>`;
  box.dataset.zs = `${h.id}|${a.seite}`;
  box.style.setProperty("--zs", `var(--zs-${h.reihe})`);
  box.scrollTop = 0;
  box.querySelectorAll(".vt figure").forEach(f => f.onclick = () => lupe(f.querySelector("img").dataset.gross || f.querySelector("img").src, f.querySelector("figcaption")?.textContent));
  $("#zsDetail").hidden = false;
}
/* im offenen Artikel mit ←/→ durchs Heft */
function zsBlaettern(schritt) {
  const [hid, sei] = ($("#zsInhalt").dataset.zs || "").split("|");
  const h = Z.hefte.find(x => x.id === hid); if (!h) return;
  const i = h.artikel.findIndex(x => x.seite === +sei), n = h.artikel[i + schritt];
  if (n) zsZeige(hid, n.seite);
}
function zsHeftTitel(h) { return `${esc(h.titel)}<small>${zsHeftName(h)} · ${esc(h.jahr)}</small>`; }
/* Zeitschrifteninhalte sind geschützt: ohne Code nur dieses Feld (gemeinsam/hefte.js) */
function hefteSchloss() {
  unterleiste("");
  haupt().innerHTML = `<form class="hs"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg><h1>Zeitschriften</h1>
    <div class="hs-feld"><input type="password" name="code" autocomplete="current-password" placeholder="Code" aria-label="Code" required><button class="hs-auf" aria-label="Freischalten">${ICON.rechts}</button></div><p class="hs-m" role="alert"></p></form>`;
  const f = $(".hs"), m = $(".hs-m");
  f.onsubmit = async e => {
    e.preventDefault(); if (f.classList.contains("laeuft")) return;
    f.classList.add("laeuft"); m.textContent = "";
    const x = window.Hefte ? await Hefte.oeffnen(f.code.value) : "In dieser Fassung nicht verfügbar";
    if (!x) { location.reload(); return; }
    f.classList.remove("laeuft"); m.textContent = x; f.code.select();
  };
}
async function zeigeZeitschriften(heftId) {
  kopf(""); 
  if (!Z.hefte.length) { hefteSchloss(); return; }
  const da = nochDa(), reihen = Object.keys(ZS_KURZ).filter(r => Z.hefte.some(h => h.reihe === r));
  try { await Promise.all([cssLaden("css/zeitschriften.css"), cssLaden("css/zeitschriften-heft.css"), cssLaden("css/zeitschriften-suche.css"), ladeSkript("js/zeitschriften.js"), ladeSkript("js/zeitschriften-heft.js"), ladeSkript("js/zeitschriften-suche.js")]); }
  catch { if (da()) haupt().innerHTML = `<div class="seite leer">Die Zeitschriften konnten nicht geladen werden.</div>`; return; }
  if (!da()) return;
  /* Zeitschriften mit nur einem Heft zeigen es gleich */
  const einzige = Z.hefte.filter(x => x.reihe === heftId), h = Z.hefte.find(x => x.id === heftId) || (einzige.length === 1 && !ZSStart.buehne() ? einzige[0] : null);
  const aktReihe = h ? h.reihe : (reihen.includes(heftId) ? heftId : "");
  unterleiste(`<a href="#/zeitschriften" class="ul-l ${!aktReihe ? "aktiv" : ""}">Alle</a>` + reihen.map(r => {
    const n = Z.hefte.find(x => x.reihe === r).reihenname.replace(/^Die /, "").replace(/^(Fördermagazin) Grundschule$/, "$1");   // kurz, damit die Leiste einzeilig bleibt
    return `<a href="#/zeitschriften/${r}" class="ul-l ${r === aktReihe ? "aktiv" : ""}">${esc(n)}</a>`;
  }).join(""));
  if (!h) {
    const themen = new Map(Z.index.map(t => [t.id, t.titel]));
    await ZSStart.zeige(haupt(), { hefte: Z.hefte, reihe: aktReihe, themen: t => t.startsWith("didaktik:") ? ZS_DIDAKTIK[t.slice(9)] || "" : themen.get(t) || "" });
    return;
  }
  const hatPdf = !h.pdf && !h.nur && await pdfHat("heft", h.id);
  await ZSHeft.zeige(haupt(), {
    heft: h, hefte: Z.hefte,
    thema: t => {
      if (t.startsWith("didaktik:")) return ZS_DIDAKTIK[t.slice(9)] && { titel: ZS_DIDAKTIK[t.slice(9)], href: "#/gestalten/didaktik/" + t.slice(9) };
      const th = Z.index.find(x => x.id === t); return th && { titel: th.titel, href: `#/thema/${th.fach}/${th.id}` };
    },
    pdf: { da: hatPdf, waehlen: () => { const f = $("#pdfDatei"); f.onchange = async () => { if (f.files[0]) { await pdfSpeichern("heft", h.id, f.files[0]); zeigeZeitschriften(h.id); } f.value = ""; }; f.click(); } }
  });
  if (Z.matAuf) zsMatAuf();
}


/* Stunden- und Jahresplanung werden erst beim ersten Öffnen geladen */
let planungGeladen = null;
function planungLaden() {
  return planungGeladen ||= Promise.all([window.Schuljahr?.laden(), cssLaden("css/planung.css"), cssLaden("css/planung-gus.css"), cssLaden("css/planung-verlauf.css"), cssLaden("css/planung-lv.css"), cssLaden("css/jahr.css"), cssLaden("css/planung-woche.css"), ladeSkript("js/planung.js"), ladeSkript("js/planung-verlauf.js"), ladeSkript("js/planung-einheit.js"), ladeSkript("js/planung-reflexion.js"), ladeSkript("js/planung-entwurf.js"), ladeSkript("js/planung-ziele.js"), ladeSkript("js/planung-lv.js"), ladeSkript("js/planung-karten.js"), ladeSkript("js/planung-dida.js"), cssLaden("css/planung-dida.css"), cssLaden("css/planung-beispiele.css"), cssLaden("css/planung-karten.css"), window.Beispielstunden || ladeSkript("js/planung-beispiele.js"), ladeSkript("js/jahr.js"), ladeSkript("js/planung-woche.js")]).catch(e => { planungGeladen = null; throw e; });
}
/* ---------- Unterricht gestalten: Klassenleben (Rituale, Spiele …) und Didaktik (Zeitschriftenbeiträge nach Schlüsseln) ---------- */
const ZS_DIDAKTIK_GRUPPEN = [
  ["Lernen gestalten", ["aktivierung", "methoden", "kooperativ", "gespraech", "darstellungen", "lernstrategien", "sichern"]],
  ["Vielfalt und Förderung", ["differenzierung", "inklusion", "diagnose", "daz", "sprache", "uebergaenge"]],
  ["Medien", ["digital", "ki", "bilderbuch"]],
  ["Lernorte und Bewegung", ["ausserschulisch", "bewegung", "spiele", "bne"]],
  ["Schule und Beruf", ["schulrecht", "elternarbeit", "begabung"]]];
/* auf Karten und im Kopf ausgeschrieben, in Leisten und Chips kurz (ZS_DIDAKTIK) */
const ZS_DIDAKTIK_LANG = { daz: "Deutsch als Zweitsprache", ki: "Künstliche Intelligenz", bne: "Nachhaltige Entwicklung", ausserschulisch: "Außerschulische Lernorte" };
const didName = k => ZS_DIDAKTIK_LANG[k] || ZS_DIDAKTIK[k];
/* Klassenleben nach dem Verlauf des Schultags; Kategorien, die hier fehlen, kommen in die letzte Gruppe */
const KL_GRUPPEN = [
  ["Der Tag beginnt", ["begruessung", "tagesrituale", "einstieg"]],
  ["Zwischendurch", ["ruhe", "bewegung", "spiele"]],
  ["Miteinander lernen", ["klassenfuehrung", "gruppen", "kooperativ"]],
  ["Zum Schluss und übers Jahr", ["abschluss", "jahreskreis", "vertretung"]]];
function klGruppen(kats) {
  const bekannt = KL_GRUPPEN.flatMap(g => g[1]), rest = kats.filter(k => !bekannt.includes(k.id));
  return KL_GRUPPEN.map(([n, ids], i) => [n, [...ids.map(id => kats.find(k => k.id === id)).filter(Boolean), ...(i === KL_GRUPPEN.length - 1 ? rest : [])]]).filter(g => g[1].length);
}
/* Illustration, Karte und Seitenkopf in „Unterricht gestalten“ (Bilder: tools/themenbilder/gestalten*.py) */
/* schmal: am Handy der quadratische Ausschnitt, sonst immer das breite Bild */
const gestBild = (id, faul, schmal) => { const il = window.Themenbild?.von({ fach: "gestalten", id }); return !il ? "" : schmal ? illuBild(il, faul) : `<img src="${esc(il.src)}" alt=""${faul ? ' loading="lazy"' : ""}>`; };
/* breit: am Handy (zwei Spalten) füllt die erste Karte einer ungeraden Gruppe die ganze Zeile */
const gestKarte = (ziel, bild, titel, text, zahl, breit, farbe) => `<a class="karte gest-karte${breit ? " breit" : ""}" href="#/gestalten/${ziel}"${farbe ? ` style="--kl:${farbe}"` : ""}>
  <div class="kbild il">${gestBild(bild, true, !breit)}</div><div class="kinhalt"><h3>${esc(titel)}</h3>${text ? `<p>${esc(text)}</p>` : ""}${zahl ? `<div class="fuss"><span class="gest-zahl">${esc(zahl)}</span></div>` : ""}</div></a>`;
/* sprung = [[Kennung des Abschnitts, Name, Anzahl]]: Knöpfe zu den Abschnitten der Seite */
const gestKopf = (bild, titel, unter, sprung) => `<header class="gk"><div class="gk-text"><h1>${esc(titel)}</h1>${unter ? `<p>${esc(unter)}</p>` : ""}
  ${sprung.length > 1 ? `<nav class="gk-sprung" aria-label="Abschnitte">${sprung.map(([id, n, z]) => `<button data-gk="${esc(id)}">${esc(n)}<small>${z}</small></button>`).join("")}</nav>` : ""}</div><div class="gk-bild il">${gestBild(bild)}</div></header>`;
document.addEventListener("click", e => { const b = e.target.closest?.("[data-gk]"); if (b) document.getElementById(b.dataset.gk)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }); });
window.Gestalten = { bild: gestBild, kopf: gestKopf };
let klLaden = null;
function klassenlebenVorbereiten() {
  return klLaden ||= Promise.all([cssLaden("css/klassenleben.css"), ladeSkript("js/klassenleben.js")]).catch(e => { klLaden = null; throw e; });
}
async function klassenleben() {
  if (!Z.kl) { try { Z.kl = await fetch("daten/klassenleben.json").then(r => r.json()); } catch { Z.kl = { kategorien: [], eintraege: [] }; } }
  return Z.kl;
}
async function zeigeGestalten(teil, schluessel, eintrag, unter) {
  if (teil && ZS_DIDAKTIK[teil]) { location.replace("#/gestalten/didaktik/" + teil); return; }   // alte Links
  const bereich = ["didaktik", "planung", "jahr", "beobachtungen", "ausdrucken"].includes(teil) ? teil : "klassenleben";
  kopf("gestalten");
  unterleiste((NUR_PLANUNG ? [["planung", "Stundenplanung"]] : [["klassenleben", "Klassenleben"], ["didaktik", "Didaktik"], ["planung", "Stundenplanung"], ["jahr", "Jahresplan"], ["beobachtungen", "Beobachtungen"], ...(window.Druckmaterial?.frei() ? [["ausdrucken", "Zum Ausdrucken"]] : [])]).map(([k, n]) =>
    `<a href="#/gestalten/${k}" class="ul-l ${bereich === k ? "aktiv" : ""}">${n}</a>`).join(""));
  const da = nochDa();
  if (bereich === "didaktik") {
    try { await didaktikLaden(); } catch { }
    if (location.hash.startsWith("#/gestalten/didaktik")) zeigeDidaktik(schluessel);
    return;
  }
  if (bereich === "planung" || bereich === "jahr") {
    const h = haupt();
    try { await planungLaden(); } catch { h.innerHTML = `<div class="seite leer">Die Planung konnte nicht geladen werden.</div>`; return; }
    if (!da()) return;
    return bereich === "jahr" ? Jahresplan.zeige(h, { Z, LAENDER, FAECHER }) : Planung.zeige(h, schluessel, { Z, LAENDER, planAn, thema, daten: schluessel === "teilen" ? eintrag : "", beispiel: schluessel === "beispiele" && unter ? eintrag + "/" + unter : "" });
  }
  if (bereich === "beobachtungen") {
    try { await Promise.all([planungLaden(), cssLaden("css/beobachtung.css"), ladeSkript("js/beobachtung/tresor.js"), ladeSkript("js/beobachtung/seite.js")]); } catch { haupt().innerHTML = `<div class="seite leer">Die Beobachtungen konnten nicht geladen werden.</div>`; return; }
    if (!da()) return;
    return Beobachtungen.zeige(haupt(), schluessel, eintrag, { Z, LAENDER, fachAn });
  }
  if (bereich === "ausdrucken") return Druckmaterial.seite(haupt());
  const kl = await klassenleben(); if (!da()) return;
  const kat = kl.kategorien.find(k => k.id === schluessel);
  const anzahl = k => kl.eintraege.filter(e => e.kategorie === k.id || e.auch?.some(a => a[0] === k.id)).length;
  if (!kat) {
    const mitIdeen = k => k.unter.filter(u => kl.eintraege.some(e => (e.kategorie === k.id && e.unter === u) || e.auch?.some(a => a[0] === k.id && a[1] === u)));
    haupt().innerHTML = `<div class="seite">${klGruppen(kl.kategorien).map(([n, ks]) => `<div class="bereich-titel"><h2>${n}</h2></div>
      <div class="gest-raster drei">${ks.map((k, i) => { const z = anzahl(k), u = mitIdeen(k); return gestKarte("klassenleben/" + k.id, k.id, k.name, (u.length ? u : k.unter).join(" · "), z ? z + (z === 1 ? " Idee" : " Ideen") : "", !i && ks.length % 2, k.farbe); }).join("")}</div>`).join("")}</div>`;
    return;
  }
  try { await klassenlebenVorbereiten(); } catch { haupt().innerHTML = `<div class="seite leer">Klassenleben konnte nicht geladen werden.</div>`; return; }
  if (!da()) return;
  haupt().innerHTML = `
    <div class="mit-leiste ${Z.leisteZu ? "zu" : ""}" id="mitLeiste" style="padding-top:28px">
      <nav class="seitenleiste" id="leiste" style="--lt:28px"></nav>
      <div class="inhalt kl-seite" id="klInhalt" style="--kl:${kat.farbe}"></div></div>`;
  KLeben.seite($("#klInhalt"), kl, kat, eintrag);
  const leiste = $("#leiste");
  leiste.innerHTML = `<button class="einklapp aufklapp" data-tip="Seitenleiste">${ICON.rechts}</button>` + klGruppen(kl.kategorien).flatMap(g => g[1]).map((k, i) => {
    const a = `<a href="#/gestalten/klassenleben/${k.id}" class="eintrag ${k === kat ? "aktiv" : ""}">${esc(k.name)}</a>`;
    return i === 0 ? `<div class="erste">${a}<button class="einklapp zuklapp" data-tip="Einklappen">${ICON.links}</button></div>` : a;
  }).join("");
  leiste.onclick = ev => { if (ev.target.closest(".zuklapp, .aufklapp")) { const w = $("#mitLeiste"); Z.leisteZu = !w.classList.contains("zu"); w.classList.toggle("zu", Z.leisteZu); ls.set("leisteZu", Z.leisteZu); } };
}
/* Grundlagen aus der Fachliteratur (daten/didaktik.json, tools/didaktik.py): zugeklappte Karten über den Heftbeiträgen */
async function didaktikLaden() {
  if (Z.did) return;
  Z.did = await fetch("daten/didaktik.json").then(r => { if (!r.ok) throw 0; return r.json(); });
}
function didaktikKarten(d) {
  const karte = (titel, klein, innen, offen, klasse = "") => `<details class="dg-k ${klasse}" ${offen ? "open" : ""}><summary><span>${esc(titel)}</span>${klein}</summary><div class="dg-in">${innen}</div></details>`;
  return `<div class="dg">${d.karten.map(k => {
    const innen = !k.gruppen ? k.html : `${k.html}<input type="search" class="dg-such" placeholder="Methode suchen" aria-label="Methode suchen">${k.gruppen.map(g =>
      karte(g.name, `<small>${g.eintraege.length}</small>`, g.eintraege.map(e => `<details class="dg-m"><summary><b>${esc(e.name)}</b>${e.beleg}</summary><div class="dg-in">${e.html}</div></details>`).join(""), false, "dg-gr")).join("")}<p class="dg-nix" hidden>Nichts gefunden.</p>`;
    return karte(k.titel, k.von ? `<small>${esc(k.von)}</small>` : "", innen, !!k.offen);
  }).join("")}</div>`;
}
function didaktikBinden(box) {
  for (const such of $$(".dg-such", box)) {
    const karte = such.closest(".dg-k");
    such.oninput = () => {
      const w = such.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let treffer = 0;
      for (const g of $$(".dg-gr", karte)) {
        let n = 0;
        for (const m of $$(".dg-m", g)) { const t = m.textContent.toLowerCase(); m.hidden = !w.every(x => t.includes(x)); if (!m.hidden) n++; }
        g.hidden = !n; g.open = w.length > 0 && n > 0; treffer += n;
      }
      $(".dg-nix", karte).hidden = treffer > 0;
    };
  }
}
const didZahl = l => { const n = l.filter(a => a.art === "Unterrichtsidee" || a.art === "Leistung & Beurteilung").length; return `${l.length} ${l.length === 1 ? "Beitrag" : "Beiträge"}` + (n ? ` · ${n} ${n === 1 ? "Idee" : "Ideen"}` : ""); };
function zeigeDidaktik(schluessel) {
  const liste = k => Z.zsThema["didaktik:" + k] || [];
  const grund = k => Z.did?.[k]?.karten.length ? Z.did[k] : null;
  const da = k => liste(k).length || grund(k);
  const aktiv = ZS_DIDAKTIK[schluessel] && da(schluessel) ? schluessel : null;
  if (!aktiv) {
    haupt().innerHTML = `<div class="seite">${ZS_DIDAKTIK_GRUPPEN.map(([g, ks]) => {
      const hier = ks.filter(da); if (!hier.length) return "";
      return `<div class="bereich-titel"><h2>${esc(g)}</h2></div><div class="gest-raster">${hier.map((k, i) => {
        const l = liste(k), g = grund(k);
        return gestKarte("didaktik/" + k, "did-" + k, didName(k), l.length ? "" : g.kurz || g.karten.slice(0, 2).map(x => x.titel).join(" · "), l.length ? didZahl(l) : g.von, !i && hier.length % 2);
      }).join("")}</div>`; }).join("")}</div>`;
    return;
  }
  const l = liste(aktiv);
  const gruppen = ["Unterrichtsidee", "Leistung & Beurteilung", "Grundlagen", "Magazin"].map(art => [art, l.filter(a => a.art === art)]).filter(g => g[1].length)
    .map(([art, as], i) => ["did-g" + i, art === "Unterrichtsidee" ? "Unterrichtsideen" : art === "Grundlagen" ? "Zur Sache" : art, as]);
  haupt().innerHTML = `
    <div class="mit-leiste ${Z.leisteZu ? "zu" : ""}" id="mitLeiste" style="padding-top:28px">
      <nav class="seitenleiste" id="leiste" style="--lt:28px"></nav>
      <div class="inhalt">${gestKopf("did-" + aktiv, didName(aktiv), l.length ? didZahl(l) : "", [...(grund(aktiv) && gruppen.length ? [["did-grund", "Grundlagen", grund(aktiv).karten.length]] : []), ...gruppen.map(([id, n, as]) => [id, n, as.length])])}
        ${grund(aktiv) ? `<div id="did-grund">${didaktikKarten(grund(aktiv))}</div>` : ""}
        ${gruppen.map(([id, n, as]) => `<h3 class="gs-gruppe" id="${id}">${esc(n)}</h3>${zsKarten(as)}`).join("")}</div></div>`;
  didaktikBinden(haupt());
  const ks = ZS_DIDAKTIK_GRUPPEN.flatMap(g => g[1]).filter(da);
  const leiste = $("#leiste");
  leiste.innerHTML = `<button class="einklapp aufklapp" data-tip="Seitenleiste">${ICON.rechts}</button>` + ks.map((k, i) => {
    const a = `<a href="#/gestalten/didaktik/${k}" class="eintrag ${k === aktiv ? "aktiv" : ""}">${esc(ZS_DIDAKTIK[k])}</a>`;
    return i === 0 ? `<div class="erste">${a}<button class="einklapp zuklapp" data-tip="Einklappen">${ICON.links}</button></div>` : a;
  }).join("");
  leiste.onclick = ev => { if (ev.target.closest(".zuklapp, .aufklapp")) { const w = $("#mitLeiste"); Z.leisteZu = !w.classList.contains("zu"); w.classList.toggle("zu", Z.leisteZu); ls.set("leisteZu", Z.leisteZu); } };
  $(".eintrag.aktiv", leiste)?.scrollIntoView({ block: "nearest" });
}

/* ---------- Klassenwerkzeuge (js/klasse/, erst beim ersten Aufruf geladen) ---------- */
/* Klassenwerkzeuge merken sich, woher man kam: Esc bzw. das Schließen-X führt dorthin zurück */
addEventListener("hashchange", e => {
  const alt = new URL(e.oldURL).hash, neu = location.hash;
  if (/^#\/klasse/.test(neu) && !/^#\/klasse/.test(alt)) try { sessionStorage.setItem("gsp.kwZurueck", alt || "#/"); } catch { }
});
/* Arbeitsblatt schließen (X): zur Seite, von der aus der Editor geöffnet wurde – andere Blätter dazwischen zählen nicht */
const istBlatt = h => /^#\/arbeitsblatt/.test(h);
window.abSchliessen = () => { const z = window.LP_ZURUECK?.herkunft(h => !istBlatt(h)) || "#/"; if (window.LP_ZURUECK) LP_ZURUECK.seiteZurueck(z); else location.hash = z; };
const KLASSE_DATEIEN = ["kern", "timer", "laut", "arbeitsform-bilder", "arbeitsform", "ablauf", "ziehen", "gruppen", "sitzplan", "aktiv", "blatt", "klexikon", "thema", "bild", "film", "modell", "karten", "brett", "raster", "liste", "stift"];
/* Stylesheet einhängen und warten, bis es da ist (sonst blitzt das Werkzeug kurz ohne Gestaltung auf) */
function cssLaden(href) {
  const da = document.querySelector(`link[href="${href}"]`);
  if (da) return da._geladen || Promise.resolve();
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href;
  l._geladen = new Promise(ok => { l.onload = l.onerror = ok; }); document.head.append(l); return l._geladen;
}
/* alle Dateien gleichzeitig holen, in fester Reihenfolge ausführen (ladeSkript) – statt eine nach der anderen */
let klasseLaden = null, klasseFortschritt = null;
function klasseVorbereiten(lader) {
  if (lader) klasseFortschritt = lader;
  return klasseLaden ||= (async () => {
    let n = 0; klasseFortschritt?.setze(.05);
    await Promise.all([window.Schuljahr?.laden(), cssLaden("css/klasse.css"), cssLaden("css/sitzplan.css"), ...KLASSE_DATEIEN.map(d => ladeSkript(`js/klasse/${d}.js`).then(() => klasseFortschritt?.setze(.05 + ++n / KLASSE_DATEIEN.length * .9)))]);
  })().catch(e => { klasseLaden = null; throw e; }).finally(() => { klasseFortschritt = null; });
}
async function zeigeKlasse(werkzeug) {
  /* Tafel: sofort Vollbild ohne Kopfzeile – so wie gleich das Werkzeug selbst */
  const lader = window.KL ? null : zeigeLader("tafel");
  try { await klasseVorbereiten(lader); }
  catch { if (lader) lader.fehler("Die Tafel konnte nicht geladen werden. Bitte prüfe die Internetverbindung und versuche es noch einmal.", () => zeigeKlasse(werkzeug)); else haupt().innerHTML = `<div class="seite leer">Die Klassenwerkzeuge konnten nicht geladen werden.</div>`; return; }
  if (!/^#\/klasse/.test(location.hash)) return;   // inzwischen weggegangen
  KL.zeige(werkzeug, { kopf, unterleiste, haupt });
  ls.set("klasseZuletzt", KL.aktiv);
}

/* ---------- Vorlesen (Ziel der QR-Codes auf Arbeitsblättern): Text groß, Sprachausgabe des Geräts, Wort für Wort markiert ---------- */
/* alte QR-Codes (#/vorlesen?l=…&t=…) lesen jetzt auf der schlanken Vorleseseite v/ */
function zeigeVorlesen() {
  location.replace(location.pathname.replace(/grundschule\/[^/]*$/, "") + "v/#" + (location.hash.split("?")[1] || ""));
}

/* ---------- Router ---------- */
/* Zurück (Taste, Geste, Esc) führt dorthin, wo man herkam. Nur wer mitten in der App anfängt, geht eine Ebene höher. */
function eltern() { return window.LP_ZURUECK?.herkunft() || ebeneHoeher(location.hash); }
if (window.LP_ZURUECK) {
  LP_ZURUECK.eltern = eltern;
  LP_ZURUECK.scrollHalten = true;   // die alte Höhe stellt route() selbst wieder her (scrollHolen)
  LP_ZURUECK.hinauf = (von, nach) => ebeneHoeher(von) === nach || von.startsWith(nach + "/");
  /* von Blatt zu Blatt (Fassungen, Jahrgänge, neues Blatt) bleibt ein Schritt; die Übersicht aller Blätter ist eine eigene Seite */
  const einzeln = h => istBlatt(h) && !/^#\/arbeitsblatt\/(alle|neu)/.test(h), uebersicht = h => /^#\/arbeitsblatt\/alle/.test(h);
  LP_ZURUECK.gleich = (von, nach) => einzeln(von) && einzeln(nach) || uebersicht(von) && uebersicht(nach);
  /* Reiter (Fächer oben, Leiste darunter, Seitenleiste): wer nur durchblättert, muss nicht jeden Reiter zurückgehen */
  document.addEventListener("click", e => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('#reiter a[href^="#/"], #unterleiste a[href^="#/"], .th-feld a[href^="#/"], #leiste a[href^="#/"], .m-blatt a[href^="#/"]');
    if (a && !a.target && istReiterwechsel(location.hash, a.getAttribute("href"))) LP_ZURUECK.reiter();
  }, true);
}
function istReiterwechsel(von, nach) {
  const [v, n] = [von, nach].map(h => h.replace(/^#\/?/, "").split("?")[0].split("/").filter(Boolean));
  if (!v.length || !n.length || von === nach) return false;
  if (n.length === 1 && v[0] !== n[0]) return !!FAECHER[v[0]] || v[0] === "gestalten" && v.length === 1;   // Fach → Fach
  if (v[0] !== n[0]) return false;
  if (v[0] === "gestalten") return v.length <= 2 && n.length === 2 || v.length === 3 && n.length === 3 && v[1] === n[1];
  return true;
}
const zuReiter = h => { if (window.LP_ZURUECK && istReiterwechsel(location.hash, h)) LP_ZURUECK.reiter(h); else location.hash = h; };
function ebeneHoeher(h) {
  const p = h.replace(/^#\/?/, "").split("/");
  if (p[0] === "thema") { const t = Z.index.find(x => x.fach === p[1] && x.id === p[2]); return `#/${p[1]}/${t?.bereich || ""}`; }
  if (FAECHER[p[0]] && p[1]) return `#/${p[0]}`;
  if (p[0] === "referendariat" && p[1]) return "#/referendariat";
  if (p[0] === "nachschlagen") return p[2] ? `#/nachschlagen/${p[1]}` : "#/deutsch";
  if (p[0] === "blaetter" && p[1]) return p[2] ? `#/blaetter/${p[1].replace(/^ab:/, "")}` : "#/blaetter";
  if (p[0] === "lehrplan" && p[3]) return `#/lehrplan/${p[1]}/${p[2]}`;
  if (p[0] === "gestalten" && p[3]) return `#/gestalten/${p[1]}/${p[2]}`;
  if (p[0] === "gestalten" && p[2]) return `#/gestalten/${p[1]}`;
  if (p[0] === "gestalten" && p[1] && p[1] !== "klassenleben") return "#/gestalten";
  if (p[0] === "zeitschriften" && p[1]) { const h = Z.hefte.find(x => x.id === p[1]); return h ? window.ZSStart?.adresse || `#/zeitschriften/${h.reihe}` : "#/zeitschriften"; }
  return "#/";
}
/* Geteilte Arbeitsblätter: Empfänger bleiben im Arbeitsblatt-Tool (für diesen Tab), der Rest des Portals ist nicht erreichbar */
const NUR_TAFEL = new URLSearchParams(location.search).has("tafel");
const NUR_AB = "gsp.nurArbeitsblatt";
/* …/grundschule/?planung: geteilte Stundenplanung – nur Stunden und Einheiten, kein Portal */
const NUR_PLANUNG = new URLSearchParams(location.search).has("planung");
/* …/grundschule/?arbeitsblatt: geteiltes Arbeitsblatt-Tool – bleibt so, auch nach Neuladen oder als Lesezeichen */
const NUR_AB_LINK = new URLSearchParams(location.search).has("arbeitsblatt");
const nurAB = () => { if (NUR_AB_LINK) return true; try { return sessionStorage.getItem(NUR_AB) === "1"; } catch { return false; } };
let routeNr = 0;
/* ---------- Seitenwechsel: erst holen, dann weich überblenden (js/uebergang.js) ---------- */
const hashTeile = h => h.replace(/^#\/?/, "").split("?")[0].split("/").map(decodeURIComponent);
/* Was die Seite zuerst zeigt: ihre Daten und Skripte, dazu die Bilder der ersten Karten */
/* Gleich nach dem Öffnen angetippt: Der Rest fehlt noch. Die Startseite bleibt stehen, bis er da ist. Fehler meldet routeZeigen */
const restHolen = async h => { if ((!restDa || !Nachher.da) && Z.index?.length && hashTeile(h)[0]) await Promise.all([ladenRest(), Nachher.holen()]).catch(() => { }); };
async function vorladen(h) {
  await restHolen(h); if (!restDa) return;
  const p = hashTeile(h), handy = matchMedia("(max-width:700px)").matches;
  if (!p[0]) await Uebergang.hoechstens(Uebergang.holen([...faecherSichtbar(), "gestalten", "arbeitsblatt"].map(f => `bilder/symbol-${f}-frei${document.documentElement.classList.contains("gs-dunkel") ? "-dunkel" : ""}.svg`)), 260);
  else if (p[0] === "thema") {
    const il = window.Themenbild?.von({ fach: p[1], id: p[2] });
    await Promise.all([thema(p[1], p[2]).catch(() => { }), il && Uebergang.hoechstens(Uebergang.holen([il.src]), 260)]);
  } else if (FAECHER[p[0]] && !p[2]) {
    const liste = Z.index.filter(t => t.fach === p[0] && passtLand(t) && passtKlasse(t)), felder = new Set();
    const erste = FAECHER[p[0]].bereiche.filter(b => !p[1] || b[0] === p[1]).flatMap(b => liste.filter(t => t.bereich === b[0])).filter(t => !t.feld || !felder.has(t.feld) && felder.add(t.feld)).slice(0, 8);
    await Uebergang.hoechstens(Uebergang.holen(erste.map(t => window.Themenbild?.von(t)).filter(Boolean).map(il => handy ? il.q : il.src)), 260);
  } else if (p[0] === "gestalten") {
    if (["planung", "jahr", "beobachtungen"].includes(p[1])) await planungLaden();
    else if (p[1] === "didaktik") await didaktikLaden();
    else await Promise.all([klassenleben(), p[2] && klassenlebenVorbereiten()]);
  } else if (p[0] === "sammlung") await Landschaft.alles();
  else if (p[0] === "referendariat") await Promise.all([ladeSkript("js/referendariat.js"), cssLaden("css/referendariat.css")]);
}
/* Überblendet wird zwischen den Seiten des Portals. Tafel und Arbeitsblatt haben ihre eigene Vollbild-Anzeige,
   Klassenleben-Karten und Zeitschriften wechseln innerhalb ihrer Seite selbst. */
function blendet(von, nach) {
  if (von == null || NUR_TAFEL || NUR_PLANUNG || nurAB() || GSLader.voll(GSLader.art(von)) || GSLader.voll(GSLader.art(nach))) return false;
  const [v, n] = [hashTeile(von), hashTeile(nach)];
  return !(v[0] === n[0] && (v[0] === "zeitschriften" || v[0] === "gestalten" && v[1] === n[1] && v[2] === n[2]));
}
let gezeigt = null, wechselNr = 0;
async function wechsel() {
  const von = gezeigt, nach = location.hash, nr = ++wechselNr;
  if (!blendet(von, nach)) return route();
  fensterZu();   // sofort, damit ein beim Warten geöffnetes Fenster (Suche) danach offen bleibt
  const linie = setTimeout(() => document.body.classList.add("wartet"), 150);
  try { await restHolen(nach); if (nr === wechselNr) await Uebergang.hoechstens(vorladen(nach), 2500); } finally { clearTimeout(linie); if (nr === wechselNr) document.body.classList.remove("wartet"); }
  if (nr !== wechselNr) return;   // inzwischen weitergeklickt
  await Uebergang.los(() => nr === wechselNr ? route(true) : null, von, nach);
}
const fensterZu = () => $$(".overlay").forEach(o => o.hidden = true);
async function route(fensterSchonZu) {
  gezeigt = location.hash;
  if (window.KLeben?.ueberspringen()) return;   // nur die Klassenleben-Karte wurde geschlossen
  const p = location.hash.replace(/^#\/?/, "").split("?")[0].split("/").map(decodeURIComponent);
  /* geteiltes Tafeltool (…/grundschule/?tafel): nur die Klassenwerkzeuge, kein Portal */
  if (NUR_TAFEL) {
    document.body.classList.add("nur-tafel"); document.title = "Tafeltool";
    if (p[0] !== "klasse") { location.replace("#/klasse/" + ls.get("klasseZuletzt", "timer")); return; }
  }
  if (NUR_PLANUNG) {
    document.body.classList.add("nur-planung"); document.title = "Stundenplanung";
    const marke = document.querySelector(".logo > span"); if (marke) marke.textContent = "Stundenplanung";
    /* die Blätter der geteilten Stunden lassen sich öffnen */
    if ((p[0] !== "gestalten" || p[1] !== "planung") && !(p[0] === "arbeitsblatt" && p[1])) { location.replace("#/gestalten/planung"); return; }
  }
  if (p[0] === "arbeitsblatt" && p[1] === "teilen") { try { sessionStorage.setItem(NUR_AB, "1"); } catch { } }
  document.body.classList.toggle("nur-ab", nurAB());
  if (nurAB() && p[0] !== "arbeitsblatt") { let z = "#/arbeitsblatt"; try { z = sessionStorage.getItem(NUR_AB + ".ziel") || z; } catch { } location.replace(z); return; }
  if (nurAB() && p[0] === "arbeitsblatt") { try { sessionStorage.setItem(NUR_AB + ".ziel", location.hash); } catch { } }
  if (p[0] === "thema" && UMBENANNT[p[1] + "/" + p[2]]) { location.replace("#/thema/" + [UMBENANNT[p[1] + "/" + p[2]], ...p.slice(3)].join("/")); return; }
  const hoehe = window.LP_ZURUECK?.scrollHolen() || 0;
  if (p[0]) StartVorab.weg();
  document.body.classList.remove("start", "startseite", "gescrollt");
  if (fensterSchonZu !== true) fensterZu();
  if (p[0] !== "thema") ThemaNav.weg();
  window.scrollTo(0, 0);
  beobachter?.disconnect(); sichtAbbrechen();
  window.ABEditor?.weg();
  if (p[0] !== "arbeitsblatt") setzeViewport(window.Mobil ? Mobil.vpPortal() : VP_PORTAL); // falls das Arbeitsblatt beim Laden verlassen wurde
  /* Seitenwechsel: nach kurzer Zeit dünne Linie oben und alter Inhalt blasser; dauert es länger, kommt die Ladeanzeige des Bereichs.
     Arbeitsblatt und Tafel zeigen ihre Vollbild-Anzeige selbst. Sobald neuer Inhalt erscheint, ist beides weg. */
  const art = GSLader.art(location.hash), h = hauptNeu(), nr = ++routeNr;
  let linieT = 0, laderT = 0, wache = null;
  const fertig = () => { clearTimeout(linieT); clearTimeout(laderT); wache?.disconnect(); if (nr === routeNr) document.body.classList.remove("laedt"); };
  if (!GSLader.voll(art)) {
    wache = new MutationObserver(fertig); wache.observe(h, { childList: true });
    linieT = setTimeout(() => { if (!h.querySelector(".lader")) document.body.classList.add("laedt"); }, 120);
    laderT = setTimeout(() => { wache.disconnect(); document.body.classList.remove("laedt"); zeigeLader(art, h); }, 700);
  } else document.body.classList.remove("laedt");
  try { await routeZeigen(p); } finally { fertig(); }
  if (nr === routeNr) { Uebergang.bilder(haupt()); dispatchEvent(new Event("gs-seite")); }   // Seite steht: Filme und Modelle der alten räumen dann auf
  if (hoehe && nr === routeNr) scrollWieder(hoehe, () => nr === routeNr);
  zaehler();
  window.Mobil?.nachRoute();
}
/* Zurück auf eine Seite: wieder an die alte Stelle. Bilder und nachgeladene Teile machen die Seite erst nach und nach
   lang genug, deshalb kurz nachfassen – bis jemand selbst scrollt oder tippt. */
function scrollWieder(y, gilt) {
  const ende = Date.now() + 1500; let halt = false;
  const stopp = () => { halt = true; }, arten = ["wheel", "touchstart", "pointerdown", "keydown"];
  arten.forEach(a => addEventListener(a, stopp, { passive: true, once: true, capture: true }));
  (function los() {
    if (!halt && gilt() && Math.abs(scrollY - y) > 2) scrollTo(0, y);
    if (!halt && gilt() && Date.now() < ende) setTimeout(los, 60); else arten.forEach(a => removeEventListener(a, stopp, { capture: true }));
  })();
}
const DATEN_FEHLEN = `<div class="seite leer">Daten konnten nicht geladen werden.</div>`;
async function routeZeigen(p) {
  if (p[0] && !Nachher.da) { const nr = routeNr; await Nachher.holen(); if (nr !== routeNr) return; }
  if (p[0] && !restDa && p[0] !== "arbeitsblatt") {
    const nr = routeNr;
    try { await ladenRest(); } catch (e) { console.error(e); if (nr === routeNr) { StartVorab.weg(); haupt().innerHTML = DATEN_FEHLEN; } return; }
    if (nr !== routeNr) return;   // inzwischen weitergeklickt
  }
  if (!p[0]) zeigeStart();
  else if (Faecher.verborgen(p[0] === "thema" || p[0] === "lehrplan" ? p[1] : p[0]) && FAECHER[p[0] === "thema" || p[0] === "lehrplan" ? p[1] : p[0]].spaeter) zeigeAus(p[0] === "thema" || p[0] === "lehrplan" ? p[1] : p[0]);
  else if (FAECHER[p[0]] && !fachAn(p[0])) zeigeAus(p[0]);   // Themen abgeschalteter Fächer ohne „spaeter“ (z. B. Werken) bleiben über alte Links lesbar
  else if (FAECHER[p[0]]) await zeigeFach(p[0], p[1], p[2]);
  else if (p[0] === "thema") await zeigeThema(p[1], p[2]);
  else if (p[0] === "lehrplan") await zeigeLehrplan(p[1], p[2], p[3]);
  else if (p[0] === "merkliste") zeigeMerkliste();
  else if (p[0] === "sammlung") { kopf(""); unterleiste(""); const da = nochDa(); await Landschaft.alles(); if (da()) Sammlung.seite(haupt(), p[1], p[2]); }
  else if (p[0] === "zettel") { kopf(""); unterleiste(""); window.Zettel?.seite(haupt()); }
  else if (p[0] === "arbeitsblatt") await zeigeBlatt(p.slice(1));
  else if (p[0] === "blaetter") await zeigeBlaetter(p.slice(1));
  else if (p[0] === "nachschlagen") await zeigeNachschlagen(p.slice(1));
  else if (p[0] === "galerie") zeigeGalerie();
  else if (p[0] === "zeitschriften") await zeigeZeitschriften(p[1]);
  else if (p[0] === "referendariat") { kopf("referendariat"); const da = nochDa(); await Promise.all([ladeSkript("js/referendariat.js"), cssLaden("css/referendariat.css")]); if (da()) await window.Referendariat.zeige(haupt(), unterleiste, p[1], p[2]); }
  else if (p[0] === "gestalten") await zeigeGestalten(p[1], p[2], p[3], p[4]);
  else if (p[0] === "klasse") await zeigeKlasse(p[1]);
  else if (p[0] === "vorlesen") zeigeVorlesen();
  else zeigeStart();
}

/* ---------- Ereignisse ---------- */
function binden() {
  window.addEventListener("hashchange", wechsel);
  /* schon beim Antippen oder Verweilen mit der Maus holen, was die nächste Seite zuerst zeigt */
  const vorab = e => { const a = e.target.closest?.('a[href^="#/"]'); if (a && a.getAttribute("href") !== location.hash) vorladen(a.getAttribute("href")).catch(() => { }); };
  let verweilt = 0;
  document.addEventListener("pointerdown", e => { if (!e.button) vorab(e); }, { passive: true });
  document.addEventListener("pointerover", e => { clearTimeout(verweilt); if (e.pointerType === "mouse") verweilt = setTimeout(vorab, 90, e); }, { passive: true });
  /* Tafel: beim Zeigen auf den Knopf schon laden – beim Klick ist sie dann meist sofort da */
  /* PDF-Leser: beim Zeigen auf eine Seitenangabe schon laden */
  document.addEventListener("pointerover", e => { if (e.target.closest?.("[data-buch], [data-pdf], [data-zsheft]")) window.PdfLeser?.vorladen(); }, { passive: true });
  document.addEventListener("pointerover", e => { if (!window.KL && e.target.closest?.('#kKlasse, a[href^="#/klasse"], #tafelKnopf, [data-tafel]')) klasseVorbereiten().catch(() => { }); }, { passive: true });
  window.addEventListener("scroll", () => {
    document.body.classList.toggle("gescrollt", scrollY > 360);
  }, { passive: true });
  $("#landMenue").onclick = e => {
    const b = e.target.closest("[data-land]"); if (!b) return;
    Z.land = b.dataset.land; ls.set("land", Z.land); route();
  };
  // Seitenangaben: beim Überfahren markieren, zu welchem Absatz/Listenpunkt sie gehören
  const belegHl = (q, an) => belegZiele(q).forEach(z => z.classList.toggle("beleg-hl", an));
  document.addEventListener("mouseover", e => { const q = e.target.closest(".quelle, .lp-sl"); if (q && !q.contains(e.relatedTarget)) belegHl(q, true); });
  document.addEventListener("mouseout", e => { const q = e.target.closest(".quelle, .lp-sl"); if (q && !q.contains(e.relatedTarget)) belegHl(q, false); });
  document.addEventListener("click", e => {
    const kl = e.target.closest("[data-klasse]");
    if (kl) { const k = +kl.dataset.klasse; Z.klassen.has(k) ? Z.klassen.delete(k) : Z.klassen.add(k); ls.set("klassen", [...Z.klassen]); const y = scrollY, h = location.hash; route().then(() => { if (/^#\/thema\//.test(h)) scrollWieder(y, () => location.hash === h); }); }
    const zh = e.target.closest("[data-zsheft]");
    if (zh) { e.preventDefault(); e.stopPropagation(); const [hid, sei] = zh.dataset.zsheft.split("|"); zsOeffne(hid, sei, zh); return; }
    const zs = e.target.closest("[data-zs]");
    if (zs && (!e.target.closest("a") || e.target.closest("a").dataset.zs)) { $("#suche").hidden = true; e.preventDefault(); const [hid, sei] = zs.dataset.zs.split("|");
      /* Hefte mit mitgelieferter Lesefassung (Grundschulmagazin): direkt im Leser auf der Seite des Beitrags öffnen */
      if (Z.hefte.find(x => x.id === hid)?.nur) zsMaterial(hid, sei, zs);
      else if (Z.hefte.find(x => x.id === hid)?.pdf) zsOeffne(hid, sei, zs); else zsZeige(hid, sei); return; }
    const mb = e.target.closest("[data-matblatt]");
    if (mb) { e.preventDefault(); e.stopPropagation(); matBlatt(mb.dataset.matblatt); return; }
    const cg = e.target.closest("[data-chipgruppe]");
    if (cg) { e.preventDefault(); e.stopPropagation(); cg.parentElement.classList.toggle("offen"); return; }
    if (!e.target.closest(".chip-gruppe")) $$(".chip-gruppe.offen").forEach(x => x.classList.remove("offen"));
    const bu = e.target.closest("[data-buch]");
    if (bu) { e.preventDefault(); e.stopPropagation(); $$(".chip-gruppe.offen").forEach(x => x.classList.remove("offen")); const [bid, ref] = bu.dataset.buch.split("|"); buchOeffne(bid, ref, bu); return; }
    const pdf = e.target.closest("[data-pdf]");
    if (pdf) { e.preventDefault(); const [l, f, s] = pdf.dataset.pdf.split("|"); oeffneSeite(l, f, s, pdf); }
  });
  $("#kLehrplan").onclick = () => { const f = document.body.dataset.fach; location.hash = `#/lehrplan/${FAECHER[f] ? f : "mathe"}`; };
  $("#kMerk").onclick = () => location.hash = "#/merkliste";
  $("#kZettelListe").onclick = () => location.hash = "#/zettel";
  $("#kBlatt").onclick = () => location.hash = "#/arbeitsblatt";
  $("#kSammlung").onclick = () => location.hash = "#/sammlung";
  $("#kGalerie").onclick = () => location.hash = "#/galerie";
  $("#kZeitschriften").onclick = () => location.hash = "#/zeitschriften";
  $("#kZeitschriften").classList.toggle("zu", !Z.hefte.length);
  $("#kReferendariat").onclick = () => location.hash = "#/referendariat";
  const menue = $("#gsMenue"), menueKnopf = $("#kMenue");
  const menueZu = () => { menue.hidden = true; menueKnopf.setAttribute("aria-expanded", "false"); };
  menueKnopf.onclick = e => { e.stopPropagation(); $$(".zt").forEach(z => z.classList.toggle("unterm-menue", !z.hidden)); menue.hidden = !menue.hidden; menueKnopf.setAttribute("aria-expanded", String(!menue.hidden)); };
  menue.addEventListener("click", e => { if (e.target.closest("button")) menueZu(); });
  document.addEventListener("pointerdown", e => { if (!menue.hidden && !e.target.closest("#gsMenue, #kMenue, .zt")) menueZu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menue.hidden) { e.stopImmediatePropagation(); menueZu(); } }, true);
  /* Seltenes liegt in den Einstellungen statt im Menü: Farbe, Hintergrund, Sichern & Laden, Teilen, Offline, Papierkorb.
     Was ein eigenes Fenster öffnet, schließt die Einstellungen vorher; die Farbwahl klappt darüber unter ihrem Knopf auf
     (aus der Suche heraus ohne Einstellungen, deshalb öffnet der Klick sie notfalls). */
  $("#faecherInhalt").addEventListener("click", e => { if (e.target.closest(".ew-knopf:not(#kFarbe):not(#kDesktop):not([role=switch])")) $("#faecher").hidden = true; }, true);
  const farbPunkt = () => { $("#kFarbe .gsd-menue-punkt").innerHTML = GSD.punkt(GSD.akzent()); };
  farbPunkt(); document.addEventListener("gs-darstellung", farbPunkt);
  $("#kFarbe").onclick = e => { e.stopPropagation(); if ($("#faecher").hidden) einstellungenAuf(); GSD.farbwahl($("#kFarbe")); };
  $("#kHintergrund").onclick = () => window.GSHg?.auf();
  $("#kSuche").onclick = sucheAuf;
  $("#kKlasse").onclick = () => { location.hash = "#/klasse/" + ls.get("klasseZuletzt", "timer"); };
  $("#kInfo").onclick = infoAuf;
  $("#rgZurueck").onclick = e => {
    if (e.target.closest("#rgWeg")) { try { sessionStorage.removeItem(RG_KEY); } catch { } rgKnopf(); return; }
    let st = null; try { st = JSON.parse(sessionStorage.getItem(RG_KEY) || "null"); } catch { }
    rundgangAuf(st?.station);
  };
  rgKnopf(); window.addEventListener("hashchange", rgKnopf);
  $("#kFach").onclick = () => window.Wortbrowser ? Wortbrowser.gesamt() : fachbAuf();
  window.ladeSkriptWB = ladeSkript;
  $("#kOffline").onclick = offlineAuf;
  $("#kSichern").onclick = sichernAuf;
  $("#kKorb").onclick = () => Papierkorb.auf();
  window.addEventListener("papierkorb-geholt", () => { if (!/^#\/arbeitsblatt/.test(location.hash)) route(); });
  $("#kTeilen").onclick = () => window.LernplattformTeilen?.oeffnen({ akzent: "var(--akzent)", flaeche: "var(--flaeche)" });
  $("#kFaecher").onclick = einstellungenAuf;
  Suche.binden({ Z, FAECHER, RAHMEN, themaKey, passtLand, planAn, fachAn, lpName, zsHeftName, zsKlasse, klassenleben });
  $$(".overlay").forEach(o => o.addEventListener("click", e => { if (o.id === "suche") { if (e.target === o || e.target.classList.contains("such-box")) Suche.zu(); } else if (e.target === o || o.id === "lupe" && !e.target.closest("a")) o.hidden = true; }));

  document.addEventListener("keydown", e => {
    if (NUR_TAFEL && !["ArrowLeft", "ArrowRight"].includes(e.key)) return; // geteiltes Tafeltool: keine Portal-Kürzel
    const offen = $$(".overlay").filter(o => !o.hidden).pop();
    if (e.key === "Escape") { if (offen) { if (offen.id === "suche") Suche.zu(); else offen.hidden = true; return; } if (window.LP_ZURUECK) LP_ZURUECK.seiteZurueck(eltern()); else location.hash = eltern(); return; }
    if (offen?.id === "zsDetail" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); zsBlaettern(e.key === "ArrowRight" ? 1 : -1); return; }
    if (offen?.id === "spielDetail" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); spielBlaettern(e.key === "ArrowRight" ? 1 : -1); return; }
    if (offen || e.target.matches("input, textarea, select") || e.target.isContentEditable || e.altKey || e.metaKey) return;
    if (e.ctrlKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault(); const as = $$("#reiter a"), i = as.findIndex(a => a.classList.contains("aktiv"));
      const n = i < 0 ? 0 : (i + (e.key === "ArrowRight" ? 1 : -1) + as.length) % as.length; zuReiter(as[n].getAttribute("href")); return;
    }
    if (e.ctrlKey) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const tr = $$("#themaReiter a");
      if (tr.length) { const i = tr.findIndex(a => a.classList.contains("aktiv")), n = tr[i + (e.key === "ArrowRight" ? 1 : -1)]; if (n) { e.preventDefault(); n.click(); } return; }
      if (/^#\/klasse/.test(location.hash)) return; // Tafeltool: Pfeile gehören den Werkzeugen (Folien, Bilder …), nie zum Wechsel Aktivierung → Arbeitsblatt usw.
      const as = $$("#unterleiste .ul-l"); if (!as.length) return;
      const i = as.findIndex(a => a.classList.contains("aktiv")), n = i + (e.key === "ArrowRight" ? 1 : -1);
      if (as[n]) { e.preventDefault(); zuReiter(as[n].getAttribute("href")); }
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const es = $$("#leiste .eintrag"); if (!es.length) return;
      e.preventDefault();
      // eigene Position merken: die Hervorhebung beim Scrollen kommt verzögert (oder gar nicht), sonst bleibt man hängen
      const aktiv = es.findIndex(a => a.classList.contains("aktiv")), frisch = leisteTaste.hash === location.hash && Date.now() - leisteTaste.t < 2500;
      const i = frisch ? leisteTaste.i : Math.max(0, aktiv), n = Math.max(0, Math.min(es.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)));
      leisteTaste = { hash: location.hash, i: n, t: Date.now() };
      if (es[n].dataset.seite) { if (n !== aktiv) zuReiter(es[n].getAttribute("href")); return; }
      es.forEach((a, k) => a.classList.toggle("aktiv", k === n)); es[n].scrollIntoView({ block: "nearest" });
      document.getElementById(es[n].dataset.ziel)?.scrollIntoView({ behavior: "smooth" }); return;
    }
    if (e.key === "<" || e.key === ">") { const k = $("#mitLeiste .einklapp:not([hidden])") && ($("#mitLeiste").classList.contains("zu") ? $("#leiste .aufklapp") : $("#leiste .zuklapp")); if (k) { e.preventDefault(); k.click(); } return; }
    if (e.key === "f") { e.preventDefault(); sucheAuf(); }
    else if (e.key === "h") document.body.classList.toggle("kopf-weg");
    else if (e.key === "m") location.hash = "#/merkliste";
    else if (e.key === "a") location.hash = "#/arbeitsblatt";
    else if (e.key === "t" && $("#tafelKnopf")) $("#tafelKnopf").click();
    else if (e.key === "k" && !/^#\/klasse/.test(location.hash)) location.hash = "#/klasse/" + (ls.get("klasseZuletzt", "timer"));
  });
}

let leisteTaste = { hash: "", i: 0, t: 0 };
/* Für andere Skripte (Arten-Browser): Arbeitsblatt laden, Zähler, Bild groß */
const JK_UNTER = { herbst: "Herbst", winter: "Winter", fruehling: "Frühling", sommer: "Sommer", schulfeste: "Schulfeste" };
/* Zeitschriftenbeiträge, die in eine Klassenleben-Kategorie gehören (ziele kl:<kat>/<unter>, jk:<jahreszeit> → jahreskreis) */
function zsKlassenleben(katId) {
  const out = [];
  for (const h of Z.hefte || []) for (const a of h.artikel) for (const z of a.ziele || []) {
    if (z.startsWith("kl:")) { const [k, u] = z.slice(3).split("/"); if (k === katId) out.push([u.replace(/_/g, " "), a]); }
    else if (z.startsWith("jk:") && katId === "jahreskreis") out.push([JK_UNTER[z.slice(3)] || z.slice(3), a]);
  }
  return out;
}
window.Portal = { ladeSkript, cssLaden, themaBilder, zuReiter, hefte: () => Z.hefte || [], blattKern, zaehler, lupe, zsKlassenleben, zsKarten,
  /* Merkliste: Schlüssel und Lesezeichen in js/merkliste.js */
  merkListe: () => Z.merk,
  themaTitel: key => Z.index.find(t => themaKey(t) === key)?.titel || "",
  merkUmschalten: key => { const i = Z.merk.indexOf(key); i < 0 ? Z.merk.push(key) : Z.merk.splice(i, 1); speichern(); return i < 0; },
  /* für die Fachwahl am Handy (js/mobil.js) */
  faecher: () => { const akt = document.body.dataset.fach || "";
    return [...faecherSichtbar().map(f => ({ id: f, name: fachName(f), kurz: fachName(f).replace("Heimat- und Sachkunde", "Heimat- u. Sachkunde"), farbe: f, symbol: f, href: `#/${f}`, aktiv: f === akt, n: Z.index.filter(t => t.fach === f && passtLand(t)).length })),
      { id: "gestalten", name: "Unterricht gestalten", kurz: "Gestalten", farbe: "zs-fm", symbol: "gestalten", href: "#/gestalten", aktiv: akt === "gestalten", n: null }]; },
  laender: () => { const an = laenderAn(); return { aktiv: Z.land, liste: (an.length > 1 ? ["alle", ...an] : an).map(k => { const v = k === "alle" ? LAENDER.alle : lpName(k); return [k, v[1], v[0]]; }) }; },
  planAn, einstellungen: () => einstellungenAuf(),
  landSetzen: k => { Z.land = k; ls.set("land", Z.land); route(); },
};
/* ---------- Start ---------- */
(async () => {
  binden();
  const start = StartVorab.laeuft(); if (!start) Nachher.holen();
  /* Ziel Tafel oder Arbeitsblatt: deren Dateien gleich mitladen (gleichzeitig mit den Portaldaten), die Startanzeige zeigt den Fortschritt */
  let ziel = location.hash; try { const k = localStorage.getItem("gsp.kwOffen"); if (k && /^#\/klasse\//.test(k) && (!ziel || ziel === "#/" || ziel === "#")) ziel = k; } catch { }
  const zielArt = GSLader.art(ziel);
  let datenDa = () => { };
  if (zielArt === "tafel" || zielArt === "blatt") skriptKette = new Promise(ok => datenDa = ok);   // Dateien kommen schon, ausgeführt werden sie erst nach den Portaldaten
  if (zielArt === "tafel") klasseVorbereiten(zeigeLader("tafel")).catch(() => { });
  else if (zielArt === "blatt") {
    /* was kern.js sonst erst nach allen Skripten holt: Artdaten und Grundschriften */
    window.ABVorab = fetch("daten/arten/tpw.json"); window.ABVorab.catch(() => { });
    ["400 10px GS", "400 10px GSL", "400 10px Andika", "700 10px Andika", "italic 400 10px Andika", "italic 700 10px Andika", "400 10px Serif4", "italic 400 10px Serif4"].forEach(f => document.fonts.load(f).catch(() => { }));
    skripteLaden(EDITOR_SKRIPTE, zeigeLader("blatt", haupt(), { dunkel: blattDunkel() }), .85).catch(() => { });
  }
  try { await ABSpeicher.init(); } catch {}
  try { await Promise.all([ladenKern(), start || zielArt === "blatt" ? null : ladenRest(), start ? null : Nachher.holen()]); } catch (e) { datenDa(); StartVorab.weg(); haupt().innerHTML = DATEN_FEHLEN; return; }
  datenDa();
  /* war beim Schließen der App die Tafelansicht (Klassenwerkzeuge) offen, geht es dort weiter */
  try { const offen = localStorage.getItem("gsp.kwOffen"); if (offen && /^#\/klasse\//.test(offen) && (!location.hash || location.hash === "#/" || location.hash === "#")) history.replaceState(history.state, "", offen); } catch { }
  route().finally(async () => { if (start) await StartVorab.danach; Nachher.holen(); ladenRest().catch(() => {}); });   // Startseite oder Editor zuerst, der Rest danach im Hintergrund
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("../sw.js", { scope: "../" }).catch(() => {});
})();
})();

/* Steckbrief-Raster: feste Platzierung in Lesereihenfolge (kein „dense“, nichts springt).
   Zugeklappte Karten gehen in die kürzeste Spalte; ein offener Steckbrief belegt zwei Spalten
   ab der Stelle, an der er stand, die folgenden Karten laufen daneben weiter. */
/* Unterrichtsideen: alles als kompakte Zeilen (Titel + grauer Anriss, Klick klappt auf), zwei Spalten
   zeilenweise; Ideenlisten („Titel: Text“) werden zu Zeilen unter einer Gruppenüberschrift, Fließtext-Karten
   zu je einer Zeile; mehrere Gruppen per Chips filterbar. Versuche: Listen ebenso, übrige Karten als Mauerwerk. */
function ideenKacheln(root = document) {
  const pfeil = '<svg class="iz-pfeil" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  const zeileFertig = z => {
    z.tabIndex = 0; z.insertAdjacentHTML("beforeend", pfeil);
    const um = e => { if (e.target.closest("a, button") || getSelection().toString()) return;
      if (e.type === "click" && z.classList.contains("offen") && !e.target.closest(".iz-t, .iz-pfeil")) return;
      z.classList.toggle("offen"); };
    z.onclick = um; z.onkeydown = e => { if (e.target === z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); um(e); } };
    return z;
  };
  root.querySelectorAll('.abschnitt[data-key="ideen"] .versuch-karten, .abschnitt[data-key="versuche"] .versuch-karten').forEach(box => {
    const ideen = !!box.closest('.abschnitt[data-key="ideen"]');
    const istListe = k => {
      const ul = k.querySelectorAll(":scope > ul, :scope > ol");
      if (ul.length !== 1) return false;
      const li = [...ul[0].children];
      return li.length >= (ideen ? 1 : 2) && li.filter(l => l.firstElementChild?.tagName === "STRONG" && (l.firstChild === l.firstElementChild || !l.firstChild.textContent.trim())).length >= li.length * .8;
    };
    const neu = document.createElement("div"); neu.className = "ideen-bloecke";
    let mauer = null, lose = null; const gruppen = [];
    [...box.children].forEach(k => {
      const karte = k.classList.contains("versuch");
      if (karte && istListe(k)) {
        mauer = lose = null;
        const g = document.createElement("div"); g.className = "ideen-gruppe";
        [...k.childNodes].forEach(n => {
          if (n.nodeName !== "UL" && n.nodeName !== "OL") { g.appendChild(n); return; }
          const liste = document.createElement("div"); liste.className = "ideen-zeilen";
          [...n.children].forEach(li => {
            const z = document.createElement("div"); z.className = "iz";
            if (li.dataset.b) z.dataset.b = li.dataset.b;
            const t = li.firstElementChild?.tagName === "STRONG" && (li.firstChild === li.firstElementChild || !li.firstChild.textContent.trim()) ? li.firstElementChild : null;
            const b = document.createElement("b"); b.className = "iz-t";
            if (t) { b.innerHTML = t.innerHTML.replace(/\s*:\s*$/, ""); t.remove(); } else z.classList.add("ohne-t");
            if (li.firstChild?.nodeType === 3) li.firstChild.textContent = li.firstChild.textContent.replace(/^\s*:?\s*/, "");
            const ob = [...li.querySelectorAll(".ohnebeleg")]; ob.forEach(x => x.remove());
            /* Seitenangaben am Ende des Eintrags stehen immer sichtbar in der Zeile, auch wenn der Text gekürzt ist */
            const q = document.createElement("span"); q.className = "iz-q";
            for (let n = li.lastChild; n && (n.nodeType === 3 ? !n.textContent.trim() : n.matches?.(".quellen-am, .quelle")); n = li.lastChild) q.prepend(n);
            const text = document.createElement("span"); text.className = "iz-text"; text.append(...li.childNodes);
            z.append(b, text, ...(q.children.length ? [q] : []), ...ob); liste.appendChild(zeileFertig(z));
          });
          g.appendChild(liste);
        });
        g.querySelector("h4")?.classList.add("ideen-gh");
        gruppen.push(g); neu.appendChild(g); return;
      }
      if (karte && ideen && k.firstElementChild?.tagName === "H4") {
        /* Fließtext-Karte → eine Zeile: Titel, Anriss, aufgeklappt der ganze Inhalt */
        mauer = null;
        if (!lose) { const g = document.createElement("div"); g.className = "ideen-gruppe"; lose = document.createElement("div"); lose.className = "ideen-zeilen"; g.appendChild(lose); neu.appendChild(g); }
        const h = k.firstElementChild, z = document.createElement("div"); z.className = "iz iz-karte";
        const q = document.createElement("span"); q.className = "iz-q"; h.querySelectorAll(".quelle").forEach(a => q.appendChild(a));
        h.classList.add("iz-t");
        const voll = document.createElement("div"); voll.className = "iz-voll"; voll.append(...[...k.childNodes].filter(n => n !== h));
        const ob = [...voll.querySelectorAll(":scope > .ohnebeleg")];
        const anriss = document.createElement("span"); anriss.className = "iz-text";
        anriss.textContent = voll.textContent.replace(/Original öffnen/g, "").replace(/\s+/g, " ").trim().slice(0, 240);
        z.append(h, anriss, ...(q.children.length ? [q] : []), voll); ob.forEach(x => z.insertBefore(x.cloneNode(true), voll));
        lose.appendChild(zeileFertig(z)); return;
      }
      lose = null;
      if (!mauer) { mauer = document.createElement("div"); mauer.className = "versuch-karten ideen-mauer"; neu.appendChild(mauer); }
      mauer.appendChild(k);
    });
    if (gruppen.length > 1) {
      const name = g => [...(g.querySelector("h4")?.childNodes || [])].filter(n => !(n.classList && (n.classList.contains("quelle") || n.classList.contains("ohnebeleg") || n.classList.contains("h-q")))).map(n => n.textContent).join("").trim();
      const chips = document.createElement("div"); chips.className = "ideen-chips";
      const alle = [...neu.querySelectorAll(".iz")].length;
      chips.innerHTML = `<button class="an" data-i="-1">Alle<small>${alle}</small></button>` + gruppen.map((g, i) => `<button data-i="${i}">${name(g).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";")}<small>${g.querySelectorAll(".iz").length}</small></button>`).join("");
      chips.onclick = e => {
        const b = e.target.closest("button"); if (!b) return;
        const i = +b.dataset.i;
        chips.querySelectorAll("button").forEach(x => x.classList.toggle("an", x === b));
        [...neu.children].forEach(c => { if (c !== chips) c.hidden = i >= 0 && c !== gruppen[i]; });
        neu.querySelectorAll(".ideen-mauer").forEach(m => m.hidden || mauerNeu(m));
      };
      neu.prepend(chips);
    }
    box.replaceWith(neu);
  });
  root.querySelectorAll(".ideen-mauer").forEach(mauerAn);
}
function mauerNeu(el) { el._setzen?.(); }
function mauerAn(el) {
  const setzen = el._setzen = () => {
    const gap = parseFloat(getComputedStyle(el).columnGap) || 12;
    [...el.children].forEach(c => { c.style.gridRowEnd = "span " + Math.ceil((c.getBoundingClientRect().height + gap) / 2); });
  };
  let w = 0;
  new ResizeObserver(() => { if (el.clientWidth !== w) { w = el.clientWidth; setzen(); } }).observe(el);
  el.querySelectorAll("img").forEach(i => i.complete || i.addEventListener("load", setzen, { once: true }));
  setzen(); document.fonts?.ready.then(setzen);
}
function steckRaster(root = document) {
  for (const r of root.querySelectorAll(".steck-raster")) {
    const n = getComputedStyle(r).gridTemplateColumns.split(" ").length, h = Array(n).fill(0), loecher = [];
    const ks = [...r.children], breit = k => k.open && n > 1 ? 2 : 1;
    for (const k of ks) { const w = breit(k); if (!k.style.gridColumn.endsWith(`span ${w}`)) k.style.gridColumn = `auto / span ${w}`; }
    const us = ks.map(k => Math.ceil((k.getBoundingClientRect().height + 10) / 2));
    ks.forEach((k, i) => {
      const u = us[i], min = Math.min(...h), w = breit(k);
      let c = h.indexOf(min), z;
      if (w === 1) {
        const l = loecher.findIndex(x => x.bis - x.von >= u && x.von < min);
        if (l >= 0) { c = loecher[l].c; z = loecher[l].von; loecher.splice(l, 1); }
        else { z = h[c]; h[c] += u; }
      } else {
        c = Math.min(c, n - 2); z = Math.max(h[c], h[c + 1]);
        for (const i of [c, c + 1]) if (z - h[i] > 0) loecher.push({ c: i, von: h[i], bis: z });
        h[c] = h[c + 1] = z + u;
      }
      k.style.gridColumn = `${c + 1} / span ${w}`;
      k.style.gridRow = `${z + 1} / span ${u}`;
    });
  }
}
/* Beim Auf-/Zuklappen: Karte bleibt an ihrer Bildschirmstelle, die anderen gleiten an ihren neuen Platz */
let steckVorher = null;
document.addEventListener("click", e => {
  const k = e.target.closest?.(".steck-raster>.steckbrief>summary")?.parentElement;
  if (k) steckVorher = { k, top: k.getBoundingClientRect().top, pos: new Map([...k.parentElement.children].map(x => [x, x.getBoundingClientRect()])) };
}, true);
document.addEventListener("toggle", e => {
  if (!e.target.classList?.contains("steckbrief")) return;
  steckRaster();
  const v = steckVorher; steckVorher = null;
  if (!v || v.k !== e.target) return;
  const d = v.k.getBoundingClientRect().top - v.top;
  if (Math.abs(d) > 2) window.scrollBy(0, d);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const [x, a] of v.pos) {
    if (x === v.k) continue;
    const b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    if (Math.abs(dx) + Math.abs(dy) > 2) x.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 220, easing: "ease-out" });
  }
}, true);
new ResizeObserver(() => steckRaster()).observe(document.documentElement);
new MutationObserver(m => { if (m.some(x => [...x.addedNodes].some(n => n.querySelector?.(".steck-raster")))) { steckRaster(); setTimeout(steckRaster, 400); } }).observe(document.body, { childList: true, subtree: true });
document.addEventListener("load", e => { if (e.target.closest?.(".steckbrief")) steckRaster(); }, true);

