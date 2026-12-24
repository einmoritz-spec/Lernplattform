/* Arbeitsblatt – Muster für produktives Üben (Entdeckerpäckchen, operative Serien)
   Grundlage: „schöne Päckchen“/Entdecker-Päckchen nach Wittmann & Müller, PIKAS (Haus 1), SINUS-Starterpaket */
(() => {
"use strict";
const { zufall: z, mischen } = AB;

/* Jedes Muster liefert für einen Startwert eine Serie von Aufgaben [a, op, b].
   p = { n, s (Schritt), bis, reihe } – start = zufällige Startwerte, die das Muster prüft */
const M = {
  "+": [
    ["erster", "Erster Summand wird größer", "Ergebnis wird um den Schritt größer.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a + i * p.s, "+", b])],
    ["zweiter", "Zweiter Summand wird größer", "Ergebnis wird um den Schritt größer.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a, "+", b + i * p.s])],
    ["beide", "Beide Summanden werden größer", "Ergebnis wird um das Doppelte des Schritts größer.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a + i * p.s, "+", b + i * p.s])],
    ["gegen", "Gegensinnig verändern (Summe bleibt gleich)", "Konstanz der Summe.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a + i * p.s, "+", b - i * p.s])],
    ["tausch", "Tauschaufgaben", "Kommutativgesetz.", p => { const out = []; while (out.length < p.n) { const a = z(1, Math.floor(p.bis / 2)), b = z(1, p.bis - a); if (a === b) continue; out.push([a, "+", b], [b, "+", a]); } return out.slice(0, p.n); }],
    ["nachbar", "Verdoppeln und Nachbaraufgaben", "Ergebnis wird immer um 1 größer.", (p, a) => Array.from({ length: p.n }, (_, i) => [a + Math.floor(i / 2), "+", a + Math.ceil(i / 2)])],
    ["zehner", "Analog: Zehner dazu", "Einer bleiben gleich, Zehner wachsen.", (p, a, b) => { a %= 10; b %= 10; return Array.from({ length: p.n }, (_, i) => [a + 10 * i, "+", b]); }],
    ["stellen", "Analog: 3 + 4, 30 + 40, 300 + 400", "Stellenwerte: zehnmal so groß.", (p, a, b) => { a = a % 9 + 1; b = b % 9 + 1; return Array.from({ length: Math.min(p.n, 4) }, (_, i) => [a * 10 ** i, "+", b * 10 ** i]); }],
  ],
  "−": [
    ["minuend", "Minuend wird größer", "Differenz wird um den Schritt größer.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a + i * p.s, "−", b])],
    ["subtrahend", "Subtrahend wird größer", "Differenz wird um den Schritt kleiner.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a, "−", b + i * p.s])],
    ["gleich", "Beide werden größer (Differenz bleibt gleich)", "Konstanz der Differenz.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a + i * p.s, "−", b + i * p.s])],
    ["gegen", "Minuend größer, Subtrahend kleiner", "Differenz wird um das Doppelte des Schritts größer.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [a + i * p.s, "−", b - i * p.s])],
    ["umkehr", "Umkehraufgaben (Plus und Minus)", "Addition und Subtraktion sind Umkehroperationen.", p => { const out = []; while (out.length < p.n) { const a = z(1, Math.floor(p.bis / 2)), b = z(1, p.bis - a); out.push([a, "+", b], [a + b, "−", b]); } return out.slice(0, p.n); }],
    ["zehner", "Analog: Zehner dazu", "Einer bleiben gleich, Zehner wachsen.", (p, a, b) => { b %= 10; a = b + (a % (10 - b)); return Array.from({ length: p.n }, (_, i) => [a + 10 * i, "−", b]); }],
    ["stellen", "Analog: 7 − 3, 70 − 30, 700 − 300", "Stellenwerte: zehnmal so groß.", (p, a, b) => { a = a % 8 + 2; b = b % (a - 1) + 1; return Array.from({ length: Math.min(p.n, 4) }, (_, i) => [a * 10 ** i, "−", b * 10 ** i]); }],
  ],
  "·": [
    ["reihe", "Einmaleinsreihe der Reihe nach", "Produkt wächst immer um den zweiten Faktor.", (p, a, b) => { const r = p.reihe || (b % 9) + 2, st = a % 4; return Array.from({ length: p.n }, (_, i) => [st + i + 1, "·", r]); }],
    ["nachbar", "Nachbaraufgaben (ein Faktor +1)", "Produkt wächst um den anderen Faktor.", (p, a, b) => { const r = p.reihe || (b % 9) + 2; return Array.from({ length: p.n }, (_, i) => [a % 6 + 1 + i, "·", r]); }],
    ["kern", "Von Kernaufgaben ableiten (1·, 2·, 5·, 10·)", "Schwierige Aufgaben aus leichten ableiten.", (p, a, b) => { const r = p.reihe || (b % 9) + 2; return [1, 2, 5, 10, 4, 9, 6].slice(0, p.n).map(k => [k, "·", r]); }],
    ["verdoppeln", "Ein Faktor wird verdoppelt", "Produkt verdoppelt sich.", (p, a, b) => Array.from({ length: p.n }, (_, i) => [(a % 3 + 1) * 2 ** i, "·", b % 8 + 2])],
    ["gegen", "Verdoppeln und Halbieren (Produkt bleibt gleich)", "Konstanz des Produkts.", (p, a, b) => { const m = a % 3 + 1, f = [1, 3, 5, 7][b % 4], k = 2 ** (p.n - 1); return Array.from({ length: p.n }, (_, i) => [m * 2 ** i, "·", k * f / 2 ** i]); }],
    ["tausch", "Tauschaufgaben", "Kommutativgesetz.", p => { const out = []; while (out.length < p.n) { const a = z(2, 10), b = z(2, 10); if (a === b) continue; out.push([a, "·", b], [b, "·", a]); } return out.slice(0, p.n); }],
    ["stellen", "Analog: 3 · 4, 3 · 40, 30 · 40", "Stellenwerte: zehnmal so groß.", (p, a, b) => { a = a % 8 + 2; b = b % 8 + 2; return [[a, b], [a, 10 * b], [10 * a, 10 * b], [10 * a, 100 * b]].slice(0, Math.min(p.n, 4)).map(([x, y]) => [x, "·", y]); }],
  ],
  ":": [
    ["reihe", "Dividend wächst um den Teiler", "Quotient wächst um 1.", (p, a, b) => { const t = p.reihe || (b % 9) + 2; return Array.from({ length: p.n }, (_, i) => [t * (a % 4 + 1 + i), ":", t]); }],
    ["verdoppeln", "Dividend wird verdoppelt", "Quotient verdoppelt sich.", (p, a, b) => { const t = b % 4 + 2, q = a % 3 + 1; return Array.from({ length: p.n }, (_, i) => [t * q * 2 ** i, ":", t]); }],
    ["gleich", "Beide verdoppeln (Quotient bleibt gleich)", "Konstanz des Quotienten.", (p, a, b) => { const t = b % 3 + 2, q = a % 5 + 2; return Array.from({ length: p.n }, (_, i) => [t * q * 2 ** i, ":", t * 2 ** i]); }],
    ["umkehr", "Umkehraufgaben (Mal und Geteilt)", "Multiplikation und Division sind Umkehroperationen.", p => { const out = []; while (out.length < p.n) { const a = z(2, 10), b = z(2, 10); out.push([a, "·", b], [a * b, ":", b]); } return out.slice(0, p.n); }],
    ["stellen", "Analog: 12 : 3, 120 : 3, 1200 : 3", "Stellenwerte: zehnmal so groß.", (p, a, b) => { const t = b % 8 + 2, q = a % 8 + 2; return Array.from({ length: Math.min(p.n, 4) }, (_, i) => [t * q * 10 ** i, ":", t]); }],
  ],
};
const rechne = (a, op, b) => op === "+" ? a + b : op === "−" ? a - b : op === "·" ? a * b : (b ? a / b : NaN);
const gueltig = (serie, bis) => serie.length && serie.every(([a, op, b]) => { const e = rechne(a, op, b); return a >= 1 && b >= 1 && e >= 0 && Number.isInteger(e) && a <= bis && b <= bis && e <= bis && !(op === ":" && b === 0); });

function serie(op, key, p) {
  const m = (M[op] || M["+"]).find(x => x[0] === key) || M[op][0];
  for (let t = 0; t < 600; t++) {
    const grenze = Math.max(2, Math.floor(p.bis * (t < 300 ? .6 : 1)));
    const s = m[3](p, z(op === "−" ? Math.floor(grenze / 3) : 0, grenze), z(0, Math.floor(grenze / 2)));
    if (gueltig(s, p.bis) && new Set(s.map(x => x.join())).size === s.length) return s;
  }
  return null;
}
/* Passt das Muster nicht in den Zahlenraum: erst weniger Aufgaben (mindestens 3), dann der nächstgrößere Zahlenraum */
function passend(op, key, p) {
  for (const bis of [p.bis, 20, 100, 1000, 10000].filter(b => b >= p.bis))
    for (let n = p.n; n >= Math.min(3, p.n); n--) for (const s of new Set([p.s, 1])) { const q = { ...p, bis, n, s }, r = serie(op, key, q); if (r) return [q, r]; }
  return [p, []];
}
/* Störungen: Aufgaben (nicht die ersten beiden) passen nicht ins Muster */
function stoeren(s, bis, anzahl = 1) {
  const kopie = s.map(x => [...x]), stellen = [];
  for (let t = 0; t < 200 && stellen.length < Math.min(anzahl, s.length - 2); t++) {
    const i = z(2, s.length - 1); if (stellen.includes(i)) continue;
    const [a, op, b] = s[i], d = [-2, -1, 1, 2][z(0, 3)], neu = Math.random() < .5 ? [a + d, op, b] : [a, op, b + d];
    if (gueltig([neu], bis) && !kopie.some(x => x.join() === neu.join())) { kopie[i] = neu; stellen.push(i); }
  }
  return { serie: kopie, stellen };
}
/* Päckchen ohne Muster (für „Entdecker-Päckchen – ja oder nein?“) */
function zufallsSerie(op, p) {
  const out = [];
  for (let t = 0; t < 500 && out.length < p.n; t++) {
    const a = z(1, op === "·" || op === ":" ? 10 : p.bis), b = z(1, op === "·" || op === ":" ? 10 : p.bis);
    const x = op === ":" ? [a * b, ":", b] : op === "−" ? [Math.max(a, b), "−", Math.min(a, b)] : [a, op, b];
    if (gueltig([x], p.bis) && !out.some(y => y.join() === x.join())) out.push(x);
  }
  return out;
}
const zahl = n => { const s = String(n); return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s; };
const alsAufgabe = ([a, op, b]) => ({ t: `${zahl(a)} ${op} ${zahl(b)} = {}`, l: [zahl(rechne(a, op, b))] });
const leer = ([a, op, b]) => ({ t: `{} ${op} {} = {}`, l: [zahl(a), zahl(b), zahl(rechne(a, op, b))] });

const ANW = {
  entdecker: "Rechne.",
  stoerung: "Rechne. Eine Aufgabe passt nicht. Finde sie.",
  fortsetzen: "Rechne und setze fort.",
  erfinden: "Rechne. Erfinde selbst ein Päckchen.",
  janein: "Rechne. Ist es ein Entdecker-Päckchen? Kreuze an.",
};
const FRAGE_MUSTER = {
  "+erster": "Warum wird das Ergebnis immer größer? Begründe.", "+zweiter": "Warum wird das Ergebnis immer größer? Begründe.",
  "+beide": "Warum wächst das Ergebnis doppelt so schnell? Begründe.", "+gegen": "Warum bleibt das Ergebnis immer gleich? Begründe.",
  "+tausch": "Was fällt dir an den Aufgaben und Ergebnissen auf?", "+nachbar": "Wie hilft dir die Verdopplungsaufgabe? Erkläre.",
  "+zehner": "Wie hilft dir die erste Aufgabe bei den anderen? Erkläre.", "+stellen": "Wie hilft dir die erste Aufgabe bei den anderen? Erkläre.",
  "−minuend": "Warum wird das Ergebnis immer größer? Begründe.", "−subtrahend": "Warum wird das Ergebnis immer kleiner? Begründe.",
  "−gleich": "Warum bleibt das Ergebnis immer gleich? Begründe.", "−gegen": "Warum wächst das Ergebnis doppelt so schnell? Begründe.",
  "−umkehr": "Wie gehören die Aufgaben zusammen? Erkläre.", "−zehner": "Wie hilft dir die erste Aufgabe bei den anderen? Erkläre.", "−stellen": "Wie hilft dir die erste Aufgabe bei den anderen? Erkläre.",
  "·reihe": "Um wie viel wächst das Ergebnis? Warum?", "·nachbar": "Um wie viel wächst das Ergebnis? Warum?", "·kern": "Wie helfen dir die leichten Aufgaben bei den schweren?",
  "·verdoppeln": "Was passiert mit dem Ergebnis, wenn eine Zahl verdoppelt wird?", "·gegen": "Warum bleibt das Ergebnis immer gleich? Begründe.",
  "·tausch": "Was fällt dir an den Aufgaben und Ergebnissen auf?", "·stellen": "Wie hilft dir die erste Aufgabe bei den anderen? Erkläre.",
  ":reihe": "Um wie viel wächst das Ergebnis? Warum?", ":verdoppeln": "Was passiert mit dem Ergebnis? Begründe.", ":gleich": "Warum bleibt das Ergebnis immer gleich? Begründe.",
  ":umkehr": "Wie gehören die Aufgaben zusammen? Erkläre.", ":stellen": "Wie hilft dir die erste Aufgabe bei den anderen? Erkläre.",
};
const FRAGE = {
  janein: "Woran erkennst du ein Entdecker-Päckchen? Erkläre.",
  entdecker: "Was fällt dir auf? Beschreibe und begründe.",
  stoerung: "Warum passt die Aufgabe nicht? Erkläre.",
  fortsetzen: "Wie geht das Päckchen weiter? Erkläre deine Regel.",
  erfinden: "Beschreibe dein Päckchen.",
};

/* Päckchen erzeugen: d.aufbau, d.op, d.muster, d.bis, d.schritt, d.n, d.pk */
function paeckchen(d) {
  const p = { n: Math.max(3, Math.min(10, d.n || 5)), bis: +d.bis || 20, reihe: +d.reihe || 0 };
  const packs = [], ops = M[d.op] || M["+"];
  const key = ops.find(x => x[0] === d.muster) ? d.muster : ops[0][0];
  d.anders = "";
  for (let k = 0; k < (d.pk || 3); k++) {
    p.s = d.schritt === "zufall" || !d.schritt ? [1, 1, 2, 10][z(0, 3)] : +d.schritt;
    if (p.bis <= 10 && p.s > 2) p.s = 1;
    let q = p, s = serie(d.op, key, p);
    if (!s) {
      [q, s] = passend(d.op, key, p);
      if (q.bis > p.bis) d.anders = `Muster passt nicht bis ${zahl(p.bis)}: Zahlen bis ${zahl(q.bis)}`;
      else if (q.n < p.n) d.anders ||= `Muster passt bis ${zahl(p.bis)} nur mit ${q.n} Aufgaben`;
    }
    for (let t = 0; t < 15 && packs.some(pk => pk.quelle === s.map(x => x.join()).join("|")); t++) s = serie(d.op, key, q) || s;
    let items;
    const vorgabe = Math.max(2, Math.min(p.n - 1, +d.vorgabe || 3));
    if (d.aufbau === "erfinden" && k > 0) { items = s.map(x => ({ ...leer(x), l: ["", "", ""] })); items.bedingung = d.bedingung || ""; }
    else if (d.aufbau === "fortsetzen") items = s.map((x, i) => i < vorgabe ? alsAufgabe(x) : leer(x));
    else if (d.aufbau === "stoerung") { const st = stoeren(s, q.bis, +d.stoerungen || 1); items = st.serie.map((x, i) => ({ ...alsAufgabe(x), ...(st.stellen.includes(i) ? { stoer: true, richtig: alsAufgabe(s[i]).t.replace(" = {}", "") } : {}) })); }
    else if (d.aufbau === "janein") {
      const ja = k === 0 ? true : k === 1 ? false : Math.random() < .5;
      items = (ja ? s : zufallsSerie(d.op, q)).map(alsAufgabe); items.janein = ja ? "ja" : "nein";
    }
    else items = s.map(alsAufgabe);
    items.quelle = s.map(x => x.join()).join("|");
    packs.push(items);
  }
  return d.aufbau === "janein" ? mischen(packs) : packs;
}

/* Forscherfrage mit Schreiblinien unter einem Baustein */
function forscher(d, c, y0) {
  if (!d.frage) return { h: 0, svg: "" };
  const ab = Math.max(0, +(d.fa ?? 8)); // Abstand zwischen Aufgaben und Frage (mm), einstellbar
  const t = (AB.satzSprache || ((x, o) => AB.satz(x, o)))(d.frageText || "Was fällt dir auf? Beschreibe und begründe.", { w: c.w, size: c.size, fam: c.fam, x0: 0, y0: y0 + ab }, c);
  const art = c.lin, L = AB.lineatur(art, c.w, Math.max(1, d.fz ?? 2));
  return { h: ab + t.h + 1 + L.h, svg: t.svg + `<g transform="translate(0 ${AB.r2(y0 + ab + 1 + t.h)})">${L.svg}</g>`, br: [y0 + ab + t.h + 1 + L.h] };
}
const FRAGE_FELDER = (text) => [{ t: "an", k: "frage", l: "Forscherfrage" }, { t: "text", k: "frageText", l: "Frage", wenn: d => d.frage, platzhalter: text }, { t: "zahl", k: "fz", l: "Zeilen für die Antwort", min: 1, max: 10, wenn: d => d.frage }, { t: "zahl", k: "fa", l: "Abstand zur Frage (mm)", min: 0, max: 30, std: 8, wenn: d => d.frage }];

AB.MUSTER = M;
AB.musterListe = op => (M[op] || M["+"]).map(([k, n]) => [k, n]);
AB.musterPaeckchen = paeckchen;
AB.forscher = forscher;
AB.FRAGE_FELDER = FRAGE_FELDER;
AB.PAECKCHEN_ANW = ANW; AB.PAECKCHEN_FRAGE = FRAGE; AB.FRAGE_MUSTER = FRAGE_MUSTER;
AB.musterName = (op, key) => ((M[op] || M["+"]).find(x => x[0] === key) || [])[1] || "";
void mischen;
})();
