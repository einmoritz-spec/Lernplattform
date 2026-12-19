// Trainer: Normalverteilung – Wahrscheinlichkeiten, Sigma-Regeln, Quantile

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlWert, dezTex } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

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

const SZENEN = [
  { text: 'Die Körpergröße erwachsener Frauen', mu: [166, 168, 170], s: [6, 7, 8], e: 'cm' },
  { text: 'Die Füllmenge von Saftflaschen', mu: [1000, 1005], s: [4, 5, 8], e: 'ml' },
  { text: 'Die Masse von Äpfeln einer Sorte', mu: [150, 160, 180], s: [15, 20, 25], e: 'g' },
  { text: 'Die Bearbeitungszeit einer Aufgabe', mu: [40, 45, 50], s: [5, 6, 8], e: 'min' },
];

const nahe = (e, s, tol = 0.006) => { const r = String(e).trim(); const v = zahlWert(r.replace('%', '').trim()) / (r.includes('%') ? 100 : 1); return Number.isFinite(v) && Math.abs(v - s) <= tol; };
const r4 = (v) => dezTex(v, 4);
// Eingabe prüfen: ok, sonst erster passender typischer Fehler, sonst allgemeiner Hinweis (mit Zahlendiagnose)
const pruefeP = (eingabe, soll, faelle, hinweis, tol = 0.006) => {
  if (nahe(eingabe, soll, tol)) return { ok: true };
  const r = String(eingabe).trim(), v = zahlWert(r.replace('%', '').trim()) / (r.includes('%') ? 100 : 1);
  if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: soll });
  for (const [x, h] of faelle) if (Number.isFinite(x) && Math.abs(x - soll) > 2 * tol && nahe(eingabe, x, tol)) return { ok: false, hinweis: h };
  return { ok: false, hinweis };
};

export const arten = [
  { id: 'einseitig', titel: 'Höchstens und mindestens' },
  { id: 'intervall', titel: 'Intervalle und σ-Umgebungen' },
  { id: 'quantil', titel: 'Grenze gesucht' },
];
const REIHEN = { einseitig: ['le', 'ge'], intervall: ['zw', 'sig'], quantil: ['le', 'quantil'] };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(REIHEN));
  const sz = wahl(SZENEN), mu = wahl(sz.mu), s = wahl(sz.s);
  const a = mu - zufall(1, 4) * Math.round(s / 2), b = mu + zufall(1, 4) * Math.round(s / 2);
  const k = wahl([1, 2]);
  const pz = wahl([0.9, 0.95, 0.8]);
  const q = mu + s * PhiInv(pz);
  const P = { le: Phi((b - mu) / s), zw: Phi((b - mu) / s) - Phi((a - mu) / s), ge: 1 - Phi((a - mu) / s), sig: Phi(k) - Phi(-k) };
  const fertig = [], aktiv = { von: null, bis: null };
  const S = {
    le: () => ({
      id: 'le', titel: `Höchstens ${b} ${sz.e}`,
      frage: `Berechne \\(P(X \\le ${b})\\).`, markiere: [-Infinity, b],
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(X \\le ${b}) \\approx`, vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, P.le, [
        [1 - P.le, 'Das ist die Gegenwahrscheinlichkeit \\(P(X > b)\\).'],
        [(b - mu) / s, 'Das ist der z-Wert. Die Wahrscheinlichkeit ist \\(\\Phi(z)\\).'],
        [Phi(b - mu), 'Vor dem Nachschlagen standardisieren: \\(z = \\frac{b - \\mu}{\\sigma}\\) – auch durch \\(\\sigma\\) teilen.'],
        [Phi((b - mu) / (s * s)), 'Beim Standardisieren wird durch \\(\\sigma\\) geteilt, nicht durch \\(\\sigma^2\\).'],
        [Phi(-(b - mu) / s), 'Das Vorzeichen von \\(z\\) ist vertauscht: \\(z = \\frac{b - \\mu}{\\sigma}\\) (obere Grenze minus Mittelwert).'],
      ], `Taschenrechner: normalcdf bzw. \\(\\Phi\\left(\\frac{${b} - ${mu}}{${s}}\\right)\\).`),
      tipps: [`\\(z = \\frac{${b} - ${mu}}{${s}} = ${dezTex((b - mu) / s, 2)}\\)`, '\\(P(X \\le b) = \\Phi(z)\\)'],
      loesung: `\\(\\Phi\\left(${dezTex((b - mu) / s, 2)}\\right) \\approx ${r4(P.le)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(X \\le ${b}) \\approx ${r4(P.le)}\\)`,
    }),
    ge: () => ({
      id: 'ge', titel: `Mindestens ${a} ${sz.e}`,
      frage: `Berechne \\(P(X \\ge ${a})\\).`, markiere: [a, Infinity],
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(X \\ge ${a}) \\approx`, vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, P.ge, [
        [1 - P.ge, 'Noch von 1 abziehen: \\(P(X \\ge a) = 1 - P(X < a)\\).'],
        [(a - mu) / s, 'Das ist der z-Wert. Die Wahrscheinlichkeit ist \\(1 - \\Phi(z)\\).'],
        [Phi(-(a - mu) / s), 'Das ist \\(\\Phi(-z)\\). Das gilt zwar (Symmetrie), aber \\(z\\) muss mit dem richtigen Vorzeichen \\(\\frac{a - \\mu}{\\sigma}\\) berechnet werden.'],
        [1 - Phi(a - mu), 'Vor dem Nachschlagen standardisieren: \\(z = \\frac{a - \\mu}{\\sigma}\\) – auch durch \\(\\sigma\\) teilen.'],
      ], '\\(1 - \\Phi\\left(\\frac{a - \\mu}{\\sigma}\\right)\\)'),
      tipps: ['Gegenereignis: \\(P(X \\ge a) = 1 - P(X \\le a)\\) – bei stetigen Größen ist \\(P(X = a) = 0\\).', `\\(z = \\frac{${a} - ${mu}}{${s}} = ${dezTex((a - mu) / s, 2)}\\), dann \\(1 - \\Phi(z)\\).`],
      loesung: `\\(1 - \\Phi\\left(${dezTex((a - mu) / s, 2)}\\right) \\approx ${r4(P.ge)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(X \\ge ${a}) \\approx ${r4(P.ge)}\\)`,
    }),
    zw: () => ({
      id: 'zw', titel: `Zwischen ${a} und ${b} ${sz.e}`,
      frage: `Berechne \\(P(${a} \\le X \\le ${b})\\).`, markiere: [a, b],
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(${a} \\le X \\le ${b}) \\approx`, vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, P.zw, [
        [P.le, `Noch \\(P(X \\le ${a})\\) abziehen.`],
        [1 - P.zw, 'Das ist die Wahrscheinlichkeit außerhalb des Bereichs. Gesucht ist die Wahrscheinlichkeit dazwischen.'],
        [Phi((a - mu) / s), `Das ist nur \\(P(X \\le ${a})\\). Gesucht ist die Wahrscheinlichkeit zwischen den Grenzen: \\(\\Phi(z_b) - \\Phi(z_a)\\).`],
        [Phi((b - mu) / s) + Phi((a - mu) / s), 'Die untere Wahrscheinlichkeit wird abgezogen, nicht addiert: \\(\\Phi(z_b) - \\Phi(z_a)\\).'],
        [2 * Phi((b - a) / (2 * s)) - 1, 'Dieser Ansatz gilt nur für Intervalle, die symmetrisch um \\(\\mu\\) liegen. Hier beide Grenzen einzeln standardisieren.'],
      ], '\\(\\Phi(z_b) - \\Phi(z_a)\\)'),
      tipps: ['\\(P(a \\le X \\le b) = \\Phi\\left(\\frac{b - \\mu}{\\sigma}\\right) - \\Phi\\left(\\frac{a - \\mu}{\\sigma}\\right)\\)', `\\(z_a = \\frac{${a} - ${mu}}{${s}}\\), \\(z_b = \\frac{${b} - ${mu}}{${s}}\\) – beide Grenzen einzeln standardisieren.`],
      loesung: `\\(\\Phi(${dezTex((b - mu) / s, 2)}) - \\Phi(${dezTex((a - mu) / s, 2)}) \\approx ${r4(P.zw)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(${a} \\le X \\le ${b}) \\approx ${r4(P.zw)}\\)`,
    }),
    sig: () => ({
      id: 'sig', titel: `${k}σ-Umgebung`,
      frage: `Wie groß ist die Wahrscheinlichkeit, dass \\(X\\) höchstens \\(${k}\\sigma\\) von \\(\\mu\\) abweicht, also zwischen \\(${mu - k * s}\\) und \\(${mu + k * s}\\) liegt?`, markiere: [mu - k * s, mu + k * s],
      eingabe: { art: 'felder', felder: [{ name: 'p', label: 'P \\approx', vorschau: false }] },
      pruefe: (w) => pruefeP(w.p, P.sig, [
        [Phi(k), 'Das ist nur die Fläche bis \\(\\mu + k\\sigma\\) (einseitig). Die Umgebung reicht nach beiden Seiten von \\(\\mu\\).'],
        [Phi(k) - 0.5, 'Das ist nur die Hälfte (von \\(\\mu\\) bis \\(\\mu + k\\sigma\\)). Die Umgebung reicht nach beiden Seiten.'],
        [Phi(3 - k) - Phi(-(3 - k)), `Hier ist mit einem anderen Faktor gerechnet worden. Die Grenzen liegen bei \\(\\mu \\pm ${k}\\sigma\\).`],
        [Phi(3) - Phi(-3), `Das ist die \\(3\\sigma\\)-Umgebung. Hier geht es um \\(${k}\\sigma\\).`],
        [1 - P.sig, 'Das ist die Wahrscheinlichkeit außerhalb der Umgebung. Gesucht ist die Wahrscheinlichkeit innerhalb.'],
      ], 'Sigma-Regeln: \\(1\\sigma \\approx 68{,}3\\,\\%\\), \\(2\\sigma \\approx 95{,}4\\,\\%\\).'),
      tipps: ['Sigma-Regeln merken: 68,3 %, 95,4 %, 99,7 %.', `Die Grenzen \\(${mu - k * s}\\) und \\(${mu + k * s}\\) liegen \\(${k}\\)-mal \\(\\sigma = ${s}\\) von \\(\\mu = ${mu}\\) entfernt – welche Sigma-Regel passt dazu?`],
      loesung: `\\(P \\approx ${r4(P.sig)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(|X - \\mu| \\le ${k}\\sigma) \\approx ${r4(P.sig)}\\)`,
    }),
    quantil: () => ({
      id: 'quantil', titel: 'Grenze gesucht',
      frage: `Welcher Wert wird von ${Math.round(pz * 100)} % nicht überschritten? Bestimme \\(c\\) mit \\(P(X \\le c) = ${dezTex(pz, 2)}\\).`, markiere: [-Infinity, q],
      eingabe: { art: 'felder', felder: [{ name: 'c', label: 'c \\approx', nach: `\\text{ ${sz.e}}`, vorschau: false }] },
      pruefe: (w) => {
        const v = zahlWert(w.c), zq = PhiInv(pz);
        if (Math.abs(v - q) <= 0.06) return { ok: true };
        if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: q });
        const fall = (x, h) => (Math.abs(v - x) <= 0.06 && Math.abs(x - q) > 0.12 ? { ok: false, hinweis: h } : null);
        return fall(2 * mu - q, 'Die Grenze liegt oberhalb von \\(\\mu\\), da mehr als die Hälfte darunter liegt.')
          || fall(zq, 'Das ist nur der z-Wert. Zurückrechnen: \\(c = \\mu + z \\cdot \\sigma\\).')
          || fall(mu + zq, 'Der z-Wert muss noch mit \\(\\sigma\\) multipliziert werden: \\(c = \\mu + z \\cdot \\sigma\\).')
          || fall(zq * s, 'Es fehlt noch \\(\\mu\\): \\(c = \\mu + z \\cdot \\sigma\\).')
          || fall(mu + zq * s * s, 'Mit \\(\\sigma\\) multiplizieren, nicht mit \\(\\sigma^2\\).')
          || { ok: false, hinweis: 'Inverse Normalverteilung (invNorm) oder \\(c = \\mu + z \\cdot \\sigma\\).' };
      },
      tipps: [`\\(\\Phi(z) = ${dezTex(pz, 2)} \\Rightarrow z \\approx ${dezTex(PhiInv(pz), 3)}\\)`, '\\(c = \\mu + z \\cdot \\sigma\\)'],
      loesung: `\\(c = ${mu} + ${dezTex(PhiInv(pz), 3)} \\cdot ${s} \\approx ${dezTex(q, 2)}\\)`, loesungWert: true, zusammenfassung: () => `\\(c \\approx ${dezTex(q, 2)}\\text{ ${sz.e}}\\)`,
    }),
  };
  const reihe = REIHEN[art] || (stufe === 'leicht' ? ['le', 'ge', 'sig'] : stufe === 'mittel' ? ['le', 'zw', 'ge'] : ['zw', 'sig', 'quantil']);

  // Glockenkurve in skalierten Koordinaten
  const sx = 2.4, sy = 26, X = (v) => ((v - mu) / s) * sx, f = (x) => phi(x / sx) * sy;
  const bild = () => {
    const polygone = [{ punkte: [[-4 * sx, 0], [4 * sx, 0]], farbe: '#475569', fuellen: false, breite: 1.5 }];
    const texte = [];
    for (let i = -3; i <= 3; i++) { polygone.push({ punkte: [[i * sx, -0.2], [i * sx, 0.2]], farbe: '#475569', fuellen: false, breite: 1.2 }); texte.push({ x: i * sx, y: -0.8, text: `${mu + i * s}`, farbe: '#64748b', size: 11 }); }
    texte.push({ x: 0, y: f(0) + 0.8, text: `μ = ${mu}`, farbe: '#475569', size: 12 });
    const flaechen = aktiv.von !== null ? [{ f, a: Math.max(-4 * sx, X(aktiv.von)), b: Math.min(4 * sx, X(aktiv.bis)), farbe: FARBEN[0] }] : [];
    return { raster: false, funktionen: [{ f: (x) => (Math.abs(x) <= 4 * sx ? f(x) : NaN), farbe: FARBEN[0] }], polygone, texte, flaechen };
  };
  return {
    text: `${sz.text} ist näherungsweise normalverteilt mit \\(\\mu = ${mu}\\) ${sz.e} und \\(\\sigma = ${s}\\) ${sz.e}.`,
    tex: `X \\sim N(${mu};\\ ${s}^2)`,
    grafik: { ...bild(), mitte: { x: 0, y: 5.4 }, einheiten: { x: 22, y: 14.5 } }, werte: { mu, s, a, b, k, q, P },
    nachSchritt: (sid) => { const m = S[sid]().markiere; [aktiv.von, aktiv.bis] = m; return bild(); },
    naechster() { const id = reihe.find((x) => !fertig.includes(x)); if (!id) return null; fertig.push(id); return S[id](); },
  };
}
