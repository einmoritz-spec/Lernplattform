// Trainer: Normalverteilung: Wahrscheinlichkeiten, Sigma-Regeln, Quantile
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { zahl, folge, zt, zk, gl, TOL_P } from '../binomial/hilfe.js';

export const titel = 'Normalverteilung';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Verteilungsfunktion der Standardnormalverteilung (Abramowitz/Stegun 7.1.26, Fehler < 1e-7)
export function Phi(z) {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}
export function PhiInv(p) { let lo = -8, hi = 8; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
const phi = (z) => Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);
const r2 = (v) => Math.round(v * 100) / 100;
const PhiT = (z) => Phi(r2(z)); // mit Tabelle: z auf zwei Stellen gerundet

// ---------- Glockenkurve ----------
export function glocke(mu, s, von = null, bis = null, name = 'μ') {
  const sx = 2.4, sy = 26, X = (v) => ((v - mu) / s) * sx, f = (x) => phi(x / sx) * sy;
  const st = s < 0.1 ? 3 : 2;
  const polygone = [{ punkte: [[-4 * sx, 0], [4 * sx, 0]], farbe: '#475569', fuellen: false, breite: 1.5 }];
  const texte = [];
  for (let i = -3; i <= 3; i++) { polygone.push({ punkte: [[i * sx, -0.2], [i * sx, 0.2]], farbe: '#475569', fuellen: false, breite: 1.2 }); texte.push({ x: i * sx, y: -0.8, text: zk(mu + i * s, st), farbe: '#64748b', size: 11 }); }
  texte.push({ x: 0, y: f(0) + 0.8, text: `${name} = ${zk(mu, st)}`, farbe: '#475569', size: 12 });
  const a = von === null ? null : Math.max(-4 * sx, X(von)), b = von === null ? null : Math.min(4 * sx, X(bis));
  const flaechen = von === null ? [] : [{ f, a, b, farbe: FARBEN[0] }];
  return { raster: false, funktionen: [{ f: (x) => (Math.abs(x) <= 4 * sx ? f(x) : NaN), farbe: FARBEN[0] }], polygone, texte, flaechen, mitte: { x: 0, y: 5.4 }, einheiten: { x: 22, y: 14.5 } };
}
// Aufgabe mit Glockenkurve: nach jedem Schritt wird dessen Fläche (step.flaeche) gefärbt
export function mitGlocke({ text, tex = null, mu, s, schritte, werte = {}, name }) {
  const a = folge({ text, tex, grafik: glocke(mu, s, null, null, name), schritte });
  a.nachSchritt = (sid) => { const f = schritte.find((x) => x.id === sid)?.flaeche; return f ? glocke(mu, s, ...f, name) : null; };
  a.werte = { schritte, mu, s, ...werte };
  return a;
}

// ---------- Schritte ----------
const zTex = (x, mu, s) => `\\frac{${zt(x, 2)} - ${zt(mu, 2)}}{${zt(s, 2)}}`;
const RECHNER = 'Taschenrechner: normalcdf bzw. Ncd, oder standardisieren mit \\(z = \\frac{x - \\mu}{\\sigma}\\).';
const p = (o) => ({ ...zahl({ id: o.id, titel: o.titel, frage: o.frage, felder: [{ label: o.label, soll: o.soll, auch: o.auch }], tol: TOL_P, prozent: true, tipps: o.tipps, falsch: o.falsch, loesung: o.loesung }), flaeche: o.flaeche });

export function sUnter(mu, s, b, { id = 'le', titel, frage, ereignis = `P(X \\le ${zt(b, 2)})` } = {}) {
  const z = (b - mu) / s;
  return p({
    id, titel: titel || `Höchstens ${zk(b, 2)}`, frage: frage || `Berechne \\(${ereignis}\\) (vier Nachkommastellen).`, label: `${ereignis} \\approx`, soll: Phi(z), auch: [PhiT(z)], flaeche: [-Infinity, b],
    tipps: [RECHNER, `\\(z = ${zTex(b, mu, s)} \\approx ${zt(z, 2)}\\)`],
    falsch: [[1 - Phi(z), 'Das ist die Gegenwahrscheinlichkeit.'], [z, 'Das ist erst der z-Wert. Die Wahrscheinlichkeit ist \\(\\Phi(z)\\).'], [Phi(b - mu), 'Beim Standardisieren noch durch \\(\\sigma\\) teilen.']],
    loesung: `\\(\\Phi\\left(${zTex(b, mu, s)}\\right) ${gl(Phi(z))}\\)`,
  });
}
export function sUeber(mu, s, a, { id = 'ge', titel, frage, ereignis = `P(X \\ge ${zt(a, 2)})` } = {}) {
  const z = (a - mu) / s;
  return p({
    id, titel: titel || `Mindestens ${zk(a, 2)}`, frage: frage || `Berechne \\(${ereignis}\\) (vier Nachkommastellen).`, label: `${ereignis} \\approx`, soll: 1 - Phi(z), auch: [1 - PhiT(z)], flaeche: [a, Infinity],
    tipps: ['Nach oben offen: 1 minus die Fläche links der Grenze.', `\\(1 - \\Phi(z)\\) mit \\(z = ${zTex(a, mu, s)} \\approx ${zt(z, 2)}\\)`],
    falsch: [[Phi(z), 'Das ist die Fläche links der Grenze. Noch von 1 abziehen.'], [z, 'Das ist erst der z-Wert.']],
    loesung: `\\(1 - \\Phi\\left(${zTex(a, mu, s)}\\right) ${gl(1 - Phi(z))}\\)`,
  });
}
export function sZwischen(mu, s, a, b, { id = 'zw', titel, frage, ereignis = `P(${zt(a, 2)} \\le X \\le ${zt(b, 2)})` } = {}) {
  const za = (a - mu) / s, zb = (b - mu) / s, w = Phi(zb) - Phi(za);
  return p({
    id, titel: titel || `Zwischen ${zk(a, 2)} und ${zk(b, 2)}`, frage: frage || `Berechne \\(${ereignis}\\) (vier Nachkommastellen).`, label: `${ereignis} \\approx`, soll: w, auch: [PhiT(zb) - PhiT(za)], flaeche: [a, b],
    tipps: ['Fläche bis zur oberen Grenze minus Fläche bis zur unteren Grenze.', `\\(\\Phi(z_2) - \\Phi(z_1)\\) mit \\(z_1 \\approx ${zt(za, 2)}\\) und \\(z_2 \\approx ${zt(zb, 2)}\\)`],
    falsch: [[Phi(zb), 'Die Fläche unterhalb der unteren Grenze muss noch weg.'], [1 - w, 'Das ist die Fläche außerhalb.'], [Phi(zb) + Phi(za), 'Die beiden Werte werden subtrahiert.']],
    loesung: `\\(\\Phi(${zt(zb, 2)}) - \\Phi(${zt(za, 2)}) ${gl(w)}\\)`,
  });
}
// Grenze c zu gegebener Wahrscheinlichkeit; oben = „wird nur von … überschritten“
export function sGrenze(mu, s, anteil, { id = 'quantil', titel = 'Grenze gesucht', frage, oben = false, einheit = '' } = {}) {
  const links = oben ? 1 - anteil : anteil;
  const zq = PhiInv(links), c = mu + zq * s;
  const tab = [r2(zq), Math.sign(zq) * 1.645, Math.sign(zq) * 1.65, Math.sign(zq) * 1.64].filter((v) => Math.abs(v - zq) < 0.006);
  const schritt = zahl({
    id, titel, frage: `${frage || `Bestimme \\(c\\) mit \\(P(X ${oben ? '\\ge' : '\\le'} c) = ${zt(anteil)}\\).`} (eine Nachkommastelle)`,
    felder: [{ label: 'c \\approx', soll: c, nach: einheit ? `\\text{ ${einheit}}` : '', auch: tab.map((v) => mu + v * s) }], tol: 0.051,
    tipps: [oben ? `Rechne auf die linke Fläche um: \\(P(X \\le c) = 1 - ${zt(anteil)} = ${zt(links)}\\).` : 'Inverse Normalverteilung (invNorm) am Rechner, oder erst den z-Wert suchen.', `\\(\\Phi(z) = ${zt(links)} \\Rightarrow z \\approx ${zt(zq, 3)}\\), dann \\(c = \\mu + z \\cdot \\sigma\\).`],
    falsch: [[2 * mu - c, `Die Grenze liegt auf der anderen Seite von \\(\\mu\\).`], [zq, 'Das ist erst der z-Wert. Zurückrechnen: \\(c = \\mu + z \\cdot \\sigma\\).'], [zq * s, 'Es fehlt noch \\(\\mu\\).']],
    loesung: `\\(c = \\mu + z \\cdot \\sigma = ${zt(mu, 2)} ${zq < 0 ? '-' : '+'} ${zt(Math.abs(zq), 3)} \\cdot ${zt(s, 2)} ${gl(c, 1)}\\)`,
  });
  return { ...schritt, flaeche: oben ? [c, Infinity] : [-Infinity, c] };
}

const SZENEN = [
  { text: 'Die Körpergröße erwachsener Frauen', mu: [166, 168, 170], s: [6, 7, 8], e: 'cm', dinge: 'Frauen' },
  { text: 'Die Füllmenge von Saftflaschen', mu: [1000, 1005], s: [4, 5, 8], e: 'ml', dinge: 'Flaschen' },
  { text: 'Die Masse von Äpfeln einer Sorte', mu: [150, 160, 180], s: [15, 20, 25], e: 'g', dinge: 'Äpfel' },
  { text: 'Die Bearbeitungszeit für eine Aufgabe', mu: [40, 45, 50], s: [5, 6, 8], e: 'min', dinge: 'Personen' },
];

const ART = {
  einseitig(stufe, o) {
    const { mu, s } = o;
    if (stufe === 'leicht') {
      const k = wahl([1, 2]), m = wahl([1, 2]);
      return o.bau([sUnter(mu, s, mu + k * s), sUeber(mu, s, mu - m * s)]);
    }
    const a = mu - zufall(1, 4) * Math.round(s / 2), b = mu + zufall(1, 4) * Math.round(s / 2);
    if (stufe === 'mittel') return o.bau([sUnter(mu, s, b), sUeber(mu, s, a)]);
    const w = Phi((a - mu) / s) + 1 - Phi((b - mu) / s);
    const N = wahl([500, 1000, 2000]);
    const aussen = p({ id: 'aussen', titel: 'Außerhalb', frage: `Wie wahrscheinlich ist \\(X < ${a}\\) oder \\(X > ${b}\\)? (vier Nachkommastellen)`, label: 'P \\approx', soll: w, auch: [PhiT((a - mu) / s) + 1 - PhiT((b - mu) / s)], flaeche: [a, b],
      tipps: ['Zwei Flächen am Rand, oder 1 minus die Fläche dazwischen.', `\\(1 - (\\Phi(${zt((b - mu) / s, 2)}) - \\Phi(${zt((a - mu) / s, 2)}))\\)`], falsch: [[1 - w, 'Das ist die Fläche dazwischen.']], loesung: `\\(1 - P(${a} \\le X \\le ${b}) ${gl(w)}\\)` });
    const anz = zahl({ id: 'anzahl', titel: 'Erwartete Anzahl', frage: `Wie viele von ${N} ${o.dinge} liegen voraussichtlich außerhalb? (auf eine ganze Zahl gerundet)`, felder: [{ label: '\\text{Anzahl} \\approx', soll: Math.round(N * w) }], tol: 0.51 + N * 1e-4, tipps: ['Anzahl mal Wahrscheinlichkeit.', `\\(${N} \\cdot ${zt(w)}\\)`], falsch: [[Math.round(N * (1 - w)), 'Das ist die Anzahl innerhalb.']], loesung: `\\(${N} \\cdot ${zt(w)} \\approx ${Math.round(N * w)}\\)` });
    return o.bau([aussen, anz]);
  },

  intervall(stufe, o) {
    const { mu, s } = o;
    const sig = (k) => p({
      id: 'sig', titel: `${k}σ-Umgebung`, frage: `Wie wahrscheinlich weicht \\(X\\) höchstens um \\(${k}\\sigma\\) von \\(\\mu\\) ab, liegt also zwischen ${zk(mu - k * s)} und ${zk(mu + k * s)}? (vier Nachkommastellen)`, label: 'P \\approx',
      soll: Phi(k) - Phi(-k), auch: [[0.683, 0.954, 0.997][k - 1], [0.6827, 0.9545, 0.9973][k - 1], [0.6826, 0.9544, 0.9974][k - 1]], flaeche: [mu - k * s, mu + k * s],
      tipps: ['Sigma-Regeln: rund 68,3 %, 95,4 % und 99,7 %.', `Hier sind es \\(${k}\\) Standardabweichungen nach beiden Seiten.`],
      falsch: [[Phi(k), 'Das ist nur eine Seite. Die Umgebung reicht nach beiden Seiten.'], [1 - (Phi(k) - Phi(-k)), 'Das ist die Wahrscheinlichkeit außerhalb.']],
      loesung: `\\(P \\approx ${zt(Phi(k) - Phi(-k))}\\)`,
    });
    if (stufe === 'leicht') {
      const d = wahl([1, 1.5]) * s;
      return o.bau([sig(wahl([1, 2, 3])), sZwischen(mu, s, mu - d, mu + d)]);
    }
    const a = mu - zufall(1, 4) * Math.round(s / 2), b = mu + zufall(1, 4) * Math.round(s / 2);
    if (stufe === 'mittel') {
      const d = zufall(1, 3) * Math.round(s / 2), w = 2 * (1 - Phi(d / s));
      return o.bau([sZwischen(mu, s, a, b), p({ id: 'weiter', titel: 'Große Abweichung', frage: `Wie wahrscheinlich weicht \\(X\\) um mehr als ${d} ${o.e} vom Erwartungswert ab? (vier Nachkommastellen)`, label: 'P \\approx', soll: w, auch: [2 * (1 - PhiT(d / s))], flaeche: [mu - d, mu + d],
        tipps: ['„Abweichen“ heißt: nach oben oder nach unten.', `\\(2 \\cdot (1 - \\Phi(${zt(d / s, 2)}))\\)`], falsch: [[1 - Phi(d / s), 'Das ist nur eine Seite.'], [1 - w, 'Das ist die Wahrscheinlichkeit, höchstens so weit abzuweichen.']], loesung: `\\(2 \\cdot (1 - \\Phi(${zt(d / s, 2)})) ${gl(w)}\\)` })]);
    }
    const g = wahl([0.8, 0.9, 0.95, 0.99]), z = PhiInv((1 + g) / 2);
    const tab = [r2(z), 1.645, 1.64, 1.65, 2.58, 2.576].filter((v) => Math.abs(v - z) < 0.006);
    const sym = { ...zahl({ id: 'sym', titel: 'Symmetrisches Intervall', frage: `In welchem um \\(\\mu\\) symmetrischen Intervall liegt \\(X\\) mit der Wahrscheinlichkeit ${zk(g * 100)} %? (eine Nachkommastelle)`, felder: [{ label: '\\text{von}', soll: mu - z * s, auch: tab.map((v) => mu - v * s) }, { label: '\\text{bis}', soll: mu + z * s, auch: tab.map((v) => mu + v * s) }], tol: 0.051,
      tipps: [`Außerhalb liegen ${zk((1 - g) * 100)} %, auf jeder Seite die Hälfte.`, `\\(\\Phi(z) = ${zt((1 + g) / 2)} \\Rightarrow z \\approx ${zt(z, 3)}\\), Grenzen \\(\\mu \\pm z\\sigma\\).`], falsch: [[[mu - PhiInv(g) * s, mu + PhiInv(g) * s], 'Auf jeder Seite liegt nur die Hälfte des Rests. Die linke Fläche bis zur oberen Grenze ist größer.']], loesung: `\\([${zt(mu - z * s, 1)};\\ ${zt(mu + z * s, 1)}]\\)` }), flaeche: [mu - z * s, mu + z * s] };
    return o.bau([sZwischen(mu, s, a, b), sym]);
  },

  quantil(stufe, o) {
    const { mu, s } = o;
    if (stufe === 'leicht') {
      const [anteil, k] = wahl([[0.8413, 1], [0.9772, 2], [0.1587, -1], [0.0228, -2]]);
      const g = sGrenze(mu, s, anteil, { einheit: o.e, frage: `Nutze die Sigma-Regeln: Welcher Wert \\(c\\) wird mit der Wahrscheinlichkeit ${zk(anteil * 100)} % nicht überschritten?` });
      g.tipps = ['Zwischen \\(\\mu - \\sigma\\) und \\(\\mu + \\sigma\\) liegen rund 68,3 %, zwischen \\(\\mu \\pm 2\\sigma\\) rund 95,4 %. Der Rest verteilt sich gleich auf beide Ränder.', `Der gesuchte Wert liegt ${Math.abs(k)}-mal \\(\\sigma\\) ${k > 0 ? 'über' : 'unter'} \\(\\mu\\).`];
      return o.bau([sUnter(mu, s, mu), g]);
    }
    if (stufe === 'mittel') {
      const anteil = wahl([0.8, 0.9, 0.95, 0.2, 0.1]), b = mu + zufall(1, 3) * Math.round(s / 2);
      return o.bau([sUnter(mu, s, b), sGrenze(mu, s, anteil, { einheit: o.e, frage: `Welcher Wert \\(c\\) wird mit der Wahrscheinlichkeit ${zk(anteil * 100)} % nicht überschritten?` })]);
    }
    const anteil = wahl([0.05, 0.1, 0.2, 0.01]);
    const g = sGrenze(mu, s, anteil, { oben: true, einheit: o.e, frage: `Welcher Wert \\(c\\) wird nur mit der Wahrscheinlichkeit ${zk(anteil * 100)} % überschritten?` });
    const q = wahl([0.9, 0.95, 0.975]), zq = PhiInv(q), d = mu + wahl([2, 3, 4]) * Math.round(s / 2), sn = (d - mu) / zq;
    const sigma = { ...zahl({ id: 'sigma', titel: 'Unbekannte Streuung', frage: `Bei einer zweiten Gruppe ist \\(\\mu = ${mu}\\) gleich, aber \\(\\sigma\\) unbekannt. Es gilt \\(P(X \\le ${d}) = ${zt(q)}\\). Bestimme \\(\\sigma\\) (zwei Nachkommastellen).`, felder: [{ label: '\\sigma \\approx', soll: sn, auch: [(d - mu) / r2(zq), (d - mu) / 1.645] .filter((v) => Math.abs(v - sn) < 0.05) }], tol: 0.011, tipps: ['Suche zuerst den z-Wert zur gegebenen Wahrscheinlichkeit.', `\\(\\Phi(z) = ${zt(q)} \\Rightarrow z \\approx ${zt(zq, 3)}\\). Dann \\(\\sigma = \\frac{${d} - ${mu}}{z}\\).`], falsch: [[(d - mu) / q, 'Teile durch den z-Wert, nicht durch die Wahrscheinlichkeit.'], [(d - mu) * zq, 'Es muss geteilt werden.']], loesung: `\\(\\sigma = \\frac{${d} - ${mu}}{${zt(zq, 3)}} \\approx ${zt(sn, 2)}\\)` }) };
    return o.bau([g, sigma]);
  },
};

export const arten = [
  { id: 'einseitig', titel: 'Höchstens und mindestens' },
  { id: 'intervall', titel: 'Intervalle und σ-Umgebungen' },
  { id: 'quantil', titel: 'Grenze gesucht' },
];
export function neueAufgabe(stufe, art) {
  if (!ART[art]) art = wahl(Object.keys(ART));
  const sz = wahl(SZENEN), mu = wahl(sz.mu), s = wahl(sz.s);
  return ART[art](stufe, {
    mu, s, e: sz.e, dinge: sz.dinge,
    bau: (schritte) => mitGlocke({ text: `${sz.text} ist näherungsweise normalverteilt mit \\(\\mu = ${mu}\\) ${sz.e} und \\(\\sigma = ${s}\\) ${sz.e}.`, tex: `X \\sim N(${mu};\\ ${s}^2)`, mu, s, schritte }),
  });
}
