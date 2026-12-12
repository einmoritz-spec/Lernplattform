// Trainer: Binomialverteilung

import { wahl, zufall, zahlWert, dezTex } from '../gemeinsam.js';

export const titel = 'Binomialverteilung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { text: (n, p) => `Eine Basketballspielerin trifft bei einem Freiwurf mit der Wahrscheinlichkeit ${pt(p)}. Sie wirft ${n}-mal. \\(X\\) ist die Anzahl der Treffer.`, p: [0.6, 0.7, 0.75, 0.8], n: [8, 10, 12, 15, 20], was: 'Treffer' },
  { text: (n) => `Ein Würfel wird ${n}-mal geworfen. \\(X\\) ist die Anzahl der Sechsen.`, p: [1 / 6], n: [6, 10, 12, 18, 20], was: 'Sechsen' },
  { text: (n, p) => `Von den Glühlampen einer Lieferung sind ${pt(p)} defekt. Es werden ${n} Lampen zufällig entnommen. \\(X\\) ist die Anzahl der defekten Lampen.`, p: [0.05, 0.1, 0.15, 0.2], n: [10, 20, 25, 30], was: 'defekte Lampen' },
  { text: (n) => `Bei einem Test mit ${n} Fragen gibt es jeweils 4 Antworten, von denen genau eine richtig ist. Jemand rät bei jeder Frage. \\(X\\) ist die Anzahl der richtigen Antworten.`, p: [0.25], n: [8, 10, 12, 16, 20], was: 'richtige Antworten' },
];

function pt(p) { return `${String(+(p * 100).toFixed(2)).replace('.', ',')}\u202f%`; }
const pTex = (p) => (Math.abs(p - 1 / 6) < 1e-12 ? '\\tfrac{1}{6}' : dezTex(p, 4));

function binKo(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }
export function bin(n, p, k) { return k < 0 || k > n ? 0 : binKo(n, k) * p ** k * (1 - p) ** (n - k); }
export function kum(n, p, k) { let s = 0; for (let i = 0; i <= Math.min(k, n); i++) s += bin(n, p, i); return s; }

const nahe = (e, s, tol = 6e-4) => {
  const roh = String(e).trim();
  const v = zahlWert(roh.replace('%', '').trim()) / (roh.includes('%') ? 100 : 1);
  return Number.isFinite(v) && Math.abs(v - s) <= tol;
};
const r4 = (v) => dezTex(v, 4);

export function neueAufgabe(stufe) {
  const sz = wahl(SZENEN);
  const n = wahl(sz.n), p = wahl(sz.p);
  const mu = n * p, sigma = Math.sqrt(n * p * (1 - p));
  const verteilung = Array.from({ length: n + 1 }, (_, k) => bin(n, p, k));
  const mitte = Math.round(mu);
  const k1 = Math.max(0, Math.min(n, mitte + zufall(-2, 1)));
  const kLe = Math.max(1, Math.min(n - 1, mitte + zufall(-2, 1)));
  const kGe = Math.max(1, Math.min(n, mitte + zufall(-1, 2)));
  const a = Math.max(0, mitte - zufall(1, 2)), b = Math.min(n, mitte + zufall(1, 2));
  const ziel = wahl([0.9, 0.95, 0.99]);
  const nMin = Math.ceil(Math.log(1 - ziel) / Math.log(1 - p));
  const fertig = [];

  const S = {
    gleich: () => {
      const w = bin(n, p, k1);
      return {
        id: 'gleich', titel: `Genau ${k1}`,
        frage: `Berechne \\(P(X = ${k1})\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(X = ${k1}) \\approx`, vorschau: false }] },
        pruefe: (a2) => {
          if (nahe(a2.p, w)) return { ok: true };
          if (nahe(a2.p, p ** k1 * (1 - p) ** (n - k1), 6e-5)) return { ok: false, hinweis: `Es fehlt der Binomialkoeffizient \\(\\binom{${n}}{${k1}}\\): So viele Pfade gibt es.` };
          if (nahe(a2.p, kum(n, p, k1))) return { ok: false, hinweis: 'Das ist \\(P(X \\le k)\\) – gesucht ist genau \\(k\\).' };
          return { ok: false, hinweis: '\\(P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}\\)' };
        },
        tipps: ['\\(P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}\\)', `\\(\\binom{${n}}{${k1}} \\cdot ${pTex(p)}^{${k1}} \\cdot ${pTex(1 - p)}^{${n - k1}}\\)`],
        loesung: `\\(\\binom{${n}}{${k1}} \\cdot ${pTex(p)}^{${k1}} \\cdot ${pTex(1 - p)}^{${n - k1}} \\approx ${r4(w)}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(P(X = ${k1}) \\approx ${r4(w)}\\)`, markiert: [k1],
      };
    },
    hoechstens: () => {
      const w = kum(n, p, kLe);
      return {
        id: 'hoechstens', titel: `Höchstens ${kLe}`,
        frage: `Berechne \\(P(X \\le ${kLe})\\) (Taschenrechner: kumulierte Binomialverteilung).`,
        eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(X \\le ${kLe}) \\approx`, vorschau: false }] },
        pruefe: (a2) => (nahe(a2.p, w) ? { ok: true } : nahe(a2.p, kum(n, p, kLe - 1)) ? { ok: false, hinweis: `„Höchstens ${kLe}“ schließt \\(${kLe}\\) mit ein.` } : nahe(a2.p, bin(n, p, kLe)) ? { ok: false, hinweis: 'Das ist nur \\(P(X = k)\\). Alle Werte von 0 bis \\(k\\) addieren.' } : { ok: false, hinweis: `\\(P(X \\le ${kLe}) = P(X = 0) + \\dots + P(X = ${kLe})\\)` }),
        tipps: [`\\(P(X \\le ${kLe}) = \\sum_{i=0}^{${kLe}} P(X = i)\\)`, 'Taschenrechner: binomcdf / Bcd.'],
        loesung: `\\(P(X \\le ${kLe}) \\approx ${r4(w)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(X \\le ${kLe}) \\approx ${r4(w)}\\)`,
        markiert: Array.from({ length: kLe + 1 }, (_, i) => i),
      };
    },
    mindestens: () => {
      const w = 1 - kum(n, p, kGe - 1);
      return {
        id: 'mindestens', titel: `Mindestens ${kGe}`,
        frage: `Berechne \\(P(X \\ge ${kGe})\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(X \\ge ${kGe}) \\approx`, vorschau: false }] },
        pruefe: (a2) => (nahe(a2.p, w) ? { ok: true } : nahe(a2.p, 1 - kum(n, p, kGe)) ? { ok: false, hinweis: `Gegenereignis von „mindestens ${kGe}“ ist „höchstens ${kGe - 1}“.` } : nahe(a2.p, kum(n, p, kGe - 1)) ? { ok: false, hinweis: 'Noch von 1 abziehen.' } : { ok: false, hinweis: `\\(P(X \\ge ${kGe}) = 1 - P(X \\le ${kGe - 1})\\)` }),
        tipps: [`Gegenereignis: \\(P(X \\ge ${kGe}) = 1 - P(X \\le ${kGe - 1})\\)`],
        loesung: `\\(1 - P(X \\le ${kGe - 1}) \\approx ${r4(w)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(X \\ge ${kGe}) \\approx ${r4(w)}\\)`,
        markiert: Array.from({ length: n - kGe + 1 }, (_, i) => kGe + i),
      };
    },
    zwischen: () => {
      const w = kum(n, p, b) - kum(n, p, a - 1);
      return {
        id: 'zwischen', titel: `Zwischen ${a} und ${b}`,
        frage: `Berechne \\(P(${a} \\le X \\le ${b})\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(${a} \\le X \\le ${b}) \\approx`, vorschau: false }] },
        pruefe: (a2) => (nahe(a2.p, w) ? { ok: true } : nahe(a2.p, kum(n, p, b) - kum(n, p, a)) ? { ok: false, hinweis: `\\(X = ${a}\\) gehört dazu: \\(P(X \\le ${b}) - P(X \\le ${a - 1})\\).` } : { ok: false, hinweis: `\\(P(X \\le ${b}) - P(X \\le ${a - 1})\\)` }),
        tipps: [`\\(P(${a} \\le X \\le ${b}) = P(X \\le ${b}) - P(X \\le ${a - 1})\\)`],
        loesung: `\\(P(X \\le ${b}) - P(X \\le ${a - 1}) \\approx ${r4(w)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(${a} \\le X \\le ${b}) \\approx ${r4(w)}\\)`,
        markiert: Array.from({ length: b - a + 1 }, (_, i) => a + i),
      };
    },
    kenn: () => ({
      id: 'kenn', titel: 'Erwartungswert und Standardabweichung',
      frage: 'Berechne \\(\\mu = E(X)\\) und \\(\\sigma\\).',
      eingabe: { art: 'felder', felder: [{ name: 'm', label: '\\mu =', vorschau: false }, { name: 's', label: '\\sigma \\approx', vorschau: false }] },
      pruefe: (a2) => {
        if (!nahe(a2.m, mu, 0.006)) return { ok: false, hinweis: '\\(\\mu = n \\cdot p\\)' };
        if (nahe(a2.s, sigma * sigma, 0.006) && Math.abs(sigma * sigma - sigma) > 0.01) return { ok: false, hinweis: 'Das ist die Varianz – noch die Wurzel ziehen.' };
        if (!nahe(a2.s, sigma, 0.006)) return { ok: false, hinweis: '\\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\)' };
        return { ok: true };
      },
      tipps: ['\\(\\mu = n \\cdot p\\)', '\\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\)'],
      loesung: `\\(\\mu = ${n} \\cdot ${pTex(p)} ${Number.isInteger(+mu.toFixed(9)) ? '=' : '\\approx'} ${dezTex(mu, 2)},\\quad \\sigma \\approx ${dezTex(sigma, 2)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(\\mu ${Number.isInteger(+mu.toFixed(9)) ? '=' : '\\approx'} ${dezTex(mu, 2)},\\quad \\sigma \\approx ${dezTex(sigma, 2)}\\)`,
      erwartung: true,
    }),
    mindestN: () => ({
      id: 'mindestN', titel: 'Mindestens wie oft?',
      frage: `Wie oft muss man den Versuch mindestens durchführen, damit mit mindestens ${Math.round(ziel * 100)}\u202f% Wahrscheinlichkeit wenigstens ein Erfolg (${sz.was}) dabei ist?`,
      eingabe: { art: 'felder', felder: [{ name: 'n', label: 'n \\ge', vorschau: false }] },
      pruefe: (a2) => {
        const v = zahlWert(a2.n);
        if (v === nMin) return { ok: true };
        if (v === nMin - 1) return { ok: false, hinweis: 'Aufrunden – mit einem Versuch weniger reicht es noch nicht.' };
        return { ok: false, hinweis: `\\(1 - ${pTex(1 - p)}^n \\ge ${dezTex(ziel, 2)}\\) nach \\(n\\) auflösen (Logarithmus).` };
      },
      tipps: [`\\(P(X \\ge 1) = 1 - P(X = 0) = 1 - ${pTex(1 - p)}^n\\)`, `\\(${pTex(1 - p)}^n \\le ${dezTex(1 - ziel, 2)} \\Rightarrow n \\ge \\frac{\\ln ${dezTex(1 - ziel, 2)}}{\\ln ${pTex(1 - p)}}\\) – Ungleichheitszeichen dreht sich, weil \\(\\ln\\) negativ ist.`],
      loesung: `\\(n \\ge \\frac{\\ln ${dezTex(1 - ziel, 2)}}{\\ln ${pTex(1 - p)}} \\approx ${dezTex(Math.log(1 - ziel) / Math.log(1 - p), 2)} \\Rightarrow n = ${nMin}\\)`, loesungWert: true,
      zusammenfassung: () => `mindestens \\(${nMin}\\) Versuche`,
    }),
  };

  const reihe = stufe === 'leicht' ? ['gleich', 'kenn'] : stufe === 'mittel' ? ['gleich', 'hoechstens', 'mindestens', 'kenn'] : ['zwischen', 'mindestens', 'kenn', 'mindestN'];
  const markiert = new Set();
  let erwartung = null;

  return {
    text: sz.text(n, p), tex: `X \\sim B(${n};\\ ${pTex(p)})`,
    grafik: null,
    balken: { werte: verteilung, markiert: [] },
    werte: { n, p, mu, sigma, k1, kLe, kGe, a, b, nMin, ziel },
    nachSchritt: (sid) => {
      const s = S[sid]?.();
      markiert.clear();
      (s?.markiert || []).forEach((k) => markiert.add(k));
      if (s?.erwartung) erwartung = mu;
      return { balken: { werte: verteilung, markiert: [...markiert], erwartung } };
    },
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
