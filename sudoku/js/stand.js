/* Speicher und Spielregeln, ohne Anzeige: Einstellungen, laufende Spiele, Statistik (localStorage „sudoku.v1“, nur auf diesem Gerät).
   Ein Spiel: { id, n, stufe, vor, loes, f, notiz, zug, vorwaerts, zeit, fehler, tipps, seit }
     id  „9-3“ (Größe-Stufe), „tag:2026-12-27“ oder „link“. Je id gibt es höchstens ein laufendes Spiel, ein neues in einer anderen Stufe löscht also nichts
     zug Verlauf für Zurück, je Zug eine Liste von [Feld, Zahl vorher, Notiz vorher, Zahl nachher, Notiz nachher] */
window.SudokuStand = (() => {
"use strict";
const K = window.SudokuKern, V = window.SudokuVorrat, LS = "sudoku.v1";
const STUFEN = { 4: ["Leicht", "Mittel", "Schwer"], 6: ["Leicht", "Mittel", "Schwer"], 9: ["Leicht", "Mittel", "Schwer", "Experte", "Meister", "Extrem"] };
/* was die Stufe verlangt */
const KANN = {
  4: ["Nur ein Feld fehlt", "Ein Platz im Block", "Nur vier Zahlen stehen da"], 6: ["Ein Platz im Block", "Reihen und Blöcke zusammen", "Mit Notizen und Paaren"],
  9: ["Ein Platz im Block", "Reihen und Blöcke zusammen", "Mit Notizen und Paaren", "Drillinge und X-Wing", "XY-Wing und kurze Ketten", "Lange Ketten"],
};
/* sofort (falsche Zahlen gleich rot), anzahl (wie oft eine Zahl noch fehlt), zeit und ergebnis sind von sich aus aus. Hießen früher „fehler“, „rest“ und „uhr“ und waren an, die alten Werte zählen bewusst nicht mehr */
const EINST = { sofort: false, bereich: true, gleiche: true, aufraeumen: true, anzahl: false, tipps: true, grenze: false, zeit: false, ergebnis: false, zuerst: "feld", aussehen: "auto", groesse: 9 };

const ganz = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
/* Gespeichertes kann aus einer Sicherung kommen: nur übernehmen, was als Spiel stimmt */
function pruefeSpiel(g, id) {
  g = obj(g); const vor = typeof g.vor === "string" && K.lang(g.vor), q = vor && vor.length; if (!q) return null; const n = K.groesse(vor), m = 1 << n;
  const liste = (l, b) => Array.isArray(l) && l.length === q && l.every(v => ganz(v, 0, b)); if (!liste(g.f, n) || !liste(g.notiz, m - 1)) return null;
  const { anzahl, loesung } = K.loese(vor); if (anzahl !== 1 || vor.some((v, i) => v && g.f[i] !== v)) return null;
  const zuege = l => Array.isArray(l) ? l.filter(z => Array.isArray(z) && z.every(x => Array.isArray(x) && ganz(x[0], 0, q - 1) && !vor[x[0]] && ganz(x[1], 0, n) && ganz(x[2], 0, m - 1) && ganz(x[3], 0, n) && ganz(x[4], 0, m - 1))).slice(-500) : [], zahl = v => Number.isFinite(v) && v >= 0 ? v : 0;
  return { id, n, stufe: ganz(g.stufe, 1, STUFEN[n].length) ? g.stufe : 1, vor: K.kurz(vor), loes: loesung, f: g.f, notiz: g.notiz, zug: zuege(g.zug), vorwaerts: zuege(g.vorwaerts), zeit: zahl(g.zeit), fehler: zahl(g.fehler), tipps: zahl(g.tipps), seit: zahl(g.seit), frei: !!g.frei };
}
let D;
function lade() {
  let r = {}; try { r = obj(JSON.parse(localStorage.getItem(LS))); } catch { }
  const e = obj(r.einst), einst = { ...EINST }; for (const k in EINST) if (typeof e[k] === typeof EINST[k]) einst[k] = e[k];
  if (!STUFEN[einst.groesse]) einst.groesse = 9;
  const spiele = {}; for (const [id, g] of Object.entries(obj(r.spiele))) if (/^([469]-[1-6]|tag:\d{4}-\d\d-\d\d|link)$/.test(id)) { const x = pruefeSpiel(g, id); if (x) spiele[id] = x; }
  const stat = {}; for (const [k, s] of Object.entries(obj(r.stat))) if (/^[469]-[1-6]$/.test(k)) stat[k] = Object.fromEntries(["anz", "summe", "best", "sauber"].map(x => [x, Number.isFinite(s?.[x]) && s[x] > 0 ? s[x] : 0]));
  const tage = {}; for (const [k, z] of Object.entries(obj(r.tage))) if (/^\d{4}-\d\d-\d\d$/.test(k) && Number.isFinite(z)) tage[k] = z;
  D = { einst, spiele, stat, tage, zuletzt: obj(r.zuletzt) };
}
lade();
let voll = false;
function sichern() {
  const spiele = Object.fromEntries(Object.entries(D.spiele).map(([id, g]) => { const { loes, id: _, n, ...rest } = g; return [id, { ...rest, zug: g.zug.slice(-300), vorwaerts: g.vorwaerts.slice(-50) }]; }));
  try { localStorage.setItem(LS, JSON.stringify({ ...D, spiele })); voll = false; } catch { voll = true; }
  return !voll;
}

/* ---------- Neue Rätsel ---------- */
const LISTE = {}; const vorrat = k => LISTE[k] ||= V[k].split(" ");
function bau(id, n, stufe, vor) {
  const loes = K.loese(vor).loesung;
  return { id, n, stufe, vor: K.kurz(vor), loes, f: [...vor], notiz: Array(n * n).fill(0), zug: [], vorwaerts: [], zeit: 0, fehler: 0, tipps: 0, seit: Date.now(), frei: false };
}
function neu(n, stufe) {
  const k = `${n}-${stufe}`, l = vorrat(k), war = Array.isArray(D.zuletzt[k]) ? D.zuletzt[k] : []; let i; do i = Math.floor(Math.random() * l.length); while (war.includes(i));
  D.zuletzt[k] = [...war, i].slice(-Math.floor(l.length / 2));
  return D.spiele[k] = bau(k, n, stufe, K.verwandle(K.lang(l[i])));
}
/* Rätsel des Tages: auf jedem Gerät dasselbe, zum Wochenende hin schwerer */
const tagText = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tagStufe = tag => [5, 1, 2, 2, 3, 3, 4][new Date(tag + "T12:00").getDay()];
/* nur ansehen (Startseite): wird erst durch vomTag zu einem Spiel */
const TAGE = {};
function tagesRaetsel(tag) {
  const id = "tag:" + tag; if (D.spiele[id]) return D.spiele[id]; if (TAGE[tag]) return TAGE[tag];
  const s = tagStufe(tag), l = vorrat("9-" + s), z = K.zufallVon(tag); return TAGE[tag] = bau(id, 9, s, K.verwandle(K.lang(l[Math.floor(z() * l.length)]), z));
}
function vomTag(tag) { const id = "tag:" + tag, g = tagesRaetsel(tag); delete TAGE[tag]; return D.spiele[id] = g; }
/* Rätsel aus einem Link: nur mit genau einer Lösung. Die Stufe wird nachgerechnet */
function vomLink(text) {
  const vor = K.lang(text); if (!vor || vor.every(Boolean) || K.loese(vor).anzahl !== 1) return null;
  const n = K.groesse(vor), t = K.kurz(vor), da = Object.values(D.spiele).find(g => g.vor === t); if (da) return da;
  const b = K.bewerte(vor), max = STUFEN[n].length, stufe = n === 4 ? (b.schritte.platzBlock ? vor.filter(Boolean).length > 4 ? 2 : 3 : 1) : b.geloest ? Math.min(b.stufe, max) : max;
  return D.spiele.link = bau("link", n, stufe, vor);
}

/* ---------- Züge ---------- */
const voneinander = g => K.gitter(g.n).nachbarn;
function ziehe(g, aenderung) {
  const z = []; for (const [i, v, m] of aenderung) if (g.f[i] !== v || g.notiz[i] !== m) { z.push([i, g.f[i], g.notiz[i], v, m]); g.f[i] = v; g.notiz[i] = m; }
  if (z.length) { g.zug.push(z); g.vorwaerts = []; g.seit = Date.now(); } return z.length > 0;
}
const fest = (g, i) => K.lang(g.vor)[i] > 0;
/* → "falsch", wenn die Zahl nicht stimmt */
function setze(g, i, v) {
  if (g.f[i] === v) return ziehe(g, [[i, 0, 0]]) && "leer";
  const l = [[i, v, 0]]; if (D.einst.aufraeumen) for (const j of voneinander(g)[i]) if (g.notiz[j] & K.bit(v)) l.push([j, g.f[j], g.notiz[j] & ~K.bit(v)]);
  ziehe(g, l); if (v !== g.loes[i]) { g.fehler++; return "falsch"; } return "gut";
}
const notiere = (g, i, v) => !g.f[i] && ziehe(g, [[i, 0, g.notiz[i] ^ K.bit(v)]]);
const loesche = (g, i) => (g.f[i] || g.notiz[i]) && ziehe(g, [[i, 0, 0]]);
const alleNotizen = g => { const c = K.kandidaten(g.f); return ziehe(g, c.map((m, i) => [i, g.f[i], m])); };
function zurueck(g) { const z = g.zug.pop(); if (!z) return null; for (const [i, v, m] of z) { g.f[i] = v; g.notiz[i] = m; } g.vorwaerts.push(z); return z[0][0]; }
function vorwaerts(g) { const z = g.vorwaerts.pop(); if (!z) return null; for (const [i, , , v, m] of z) { g.f[i] = v; g.notiz[i] = m; } g.zug.push(z); return z[0][0]; }
function vonVorn(g) { g.f = K.lang(g.vor); g.notiz = Array(g.n * g.n).fill(0); g.zug = []; g.vorwaerts = []; g.zeit = 0; g.fehler = 0; g.tipps = 0; g.frei = false; g.seit = Date.now(); }
const falsche = g => g.f.flatMap((v, i) => v && v !== g.loes[i] ? [i] : []);

/* gelöst: Statistik schreiben, Spiel weglegen → { zeit, best: neue Bestzeit?, alt } */
function geloest(g) {
  const k = `${g.n}-${g.stufe}`, s = D.stat[k] ||= { anz: 0, summe: 0, best: 0, sauber: 0 }, zeit = Math.max(1, Math.round(g.zeit)), alt = s.best;
  s.anz++; s.summe += zeit; if (!g.tipps && !g.fehler) s.sauber++; const best = !g.tipps && (!s.best || zeit < s.best); if (best) s.best = zeit;
  if (g.id.startsWith("tag:")) D.tage[g.id.slice(4)] = zeit;
  delete D.spiele[g.id]; sichern(); return { zeit, best, alt };
}
/* Tage in Folge mit gelöstem Tagesrätsel, heute darf noch offen sein */
function serie(heute = new Date()) {
  const d = new Date(heute); d.setHours(12); if (!D.tage[tagText(d)]) d.setDate(d.getDate() - 1); let n = 0; while (D.tage[tagText(d)]) { n++; d.setDate(d.getDate() - 1); } return n;
}
const laufend = () => Object.values(D.spiele).filter(g => g.zug.length || g.zeit > 5).sort((a, b) => b.seit - a.seit);

return { STUFEN, KANN, get einst() { return D.einst; }, get spiele() { return D.spiele; }, get stat() { return D.stat; }, get tage() { return D.tage; }, lade, sichern, neu, vomTag, tagesRaetsel, vomLink, tagText, tagStufe,
  setze, notiere, loesche, alleNotizen, ziehe, zurueck, vorwaerts, vonVorn, falsche, fest, geloest, serie, laufend };
})();
