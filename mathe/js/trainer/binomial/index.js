// Trainer: Binomialverteilung

import { wahl, zufall, zahlWert, dezTex } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

export const titel = 'Binomialverteilung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const SZENEN = [
  { text: (n, p) => `Eine Basketballspielerin trifft bei einem Freiwurf mit der Wahrscheinlichkeit ${pt(p)}. Sie wirft ${n}-mal. \\(X\\) ist die Anzahl der Treffer.`, p: [0.6, 0.7, 0.75, 0.8], n: [8, 10, 12, 15, 20], was: 'Treffer' },
  { text: (n) => `Ein Würfel wird ${n}-mal geworfen. \\(X\\) ist die Anzahl der Sechsen.`, p: [1 / 6], n: [6, 10, 12, 18, 20], was: 'Sechsen' },
  { text: (n, p) => `Von den Glühlampen einer Lieferung sind ${pt(p)} defekt. Es werden ${n} Lampen zufällig entnommen. \\(X\\) ist die Anzahl der defekten Lampen.`, p: [0.05, 0.1, 0.15, 0.2], n: [10, 20, 25, 30], was: 'defekte Lampen' },
  { text: (n) => `Bei einem Test mit ${n} Fragen gibt es jeweils 4 Antworten, von denen genau eine richtig ist. Jemand rät bei jeder Frage. \\(X\\) ist die Anzahl der richtigen Antworten.`, p: [0.25], n: [8, 10, 12, 16, 20], was: 'richtige Antworten' },
  { text: (n) => `Eine Münze wird ${n}-mal geworfen. \\(X\\) ist die Anzahl der Würfe, bei denen „Zahl“ oben liegt.`, p: [0.5], n: [8, 10, 12, 16, 20], was: 'Zahl' },
  { text: (n, p) => `Von den Samen einer Sorte keimen erfahrungsgemäß ${pt(p)} nicht. Es werden ${n} Samen ausgesät. \\(X\\) ist die Anzahl der Samen, die nicht keimen.`, p: [0.05, 0.1, 0.15, 0.2], n: [10, 20, 25, 30], was: 'nicht keimender Samen' },
  { text: (n, p) => `Bei einer Verkehrskontrolle haben ${pt(p)} der Fahrräder eine defekte Beleuchtung. Es werden ${n} Fahrräder kontrolliert. \\(X\\) ist die Anzahl der Fahrräder mit defekter Beleuchtung.`, p: [0.1, 0.12, 0.2, 0.25], n: [10, 15, 20, 25], was: 'Fahrrad mit defekter Beleuchtung' },
  { text: (n) => `Bei einem Quiz hat jede Frage 5 Antwortmöglichkeiten, genau eine ist richtig. Jemand rät bei allen ${n} Fragen. \\(X\\) ist die Anzahl der richtigen Antworten.`, p: [0.2], n: [8, 10, 12, 15, 20], was: 'richtige Antwort' },
  { text: (n, p) => `Ein Glücksrad bleibt mit der Wahrscheinlichkeit ${pt(p)} auf „Gewinn“ stehen. Es wird ${n}-mal gedreht. \\(X\\) ist die Anzahl der Gewinne.`, p: [0.3, 0.4, 0.45], n: [8, 10, 12, 15, 20], was: 'Gewinn' },
];

function pt(p) { return `${String(+(p * 100).toFixed(2)).replace('.', ',')}\u202f%`; }
const pTex = (p) => (Math.abs(p - 1 / 6) < 1e-12 ? '\\tfrac{1}{6}' : dezTex(p, 4));

function binKo(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }
export function bin(n, p, k) { return k < 0 || k > n ? 0 : binKo(n, k) * p ** k * (1 - p) ** (n - k); }
export function kum(n, p, k) { let s = 0; for (let i = 0; i <= Math.min(k, n); i++) s += bin(n, p, i); return s; }

const nahe = (e, s, tol = 6e-4) => {
  const roh = String(e).trim();
  const v = zahlWert(roh.replace('%', '').trim()) / (roh.includes('%') ? 100 : 1);
  const ok = Number.isFinite(v) && Math.abs(v - s) <= tol;
  if (!ok && Number.isFinite(v)) merke({ art: 'zahl', a: v, b: s }); // nur der erste Vergleich (gegen die Lösung) wird gemerkt
  return ok;
};
// Eingabe prüfen: ok, sonst erster passender typischer Fehler, sonst allgemeiner Hinweis
const pruefeP = (eingabe, soll, faelle, hinweis, tol = 6e-4) => {
  if (nahe(eingabe, soll, tol)) return { ok: true };
  for (const [x, h] of faelle) if (Number.isFinite(x) && Math.abs(x - soll) > 2 * tol && nahe(eingabe, x, tol)) return { ok: false, hinweis: h };
  return { ok: false, hinweis };
};
const r4 = (v) => dezTex(v, 4);

export const arten = [
  { id: 'genau', titel: 'Genau k Treffer' },
  { id: 'kumuliert', titel: 'Höchstens und mindestens' },
  { id: 'zwischen', titel: 'Zwischen zwei Werten' },
  { id: 'kenn', titel: 'Erwartungswert und Standardabweichung' },
  { id: 'mindestn', titel: 'Mindestanzahl an Versuchen' },
];
const REIHEN = { genau: ['gleich'], kumuliert: ['hoechstens', 'mindestens'], zwischen: ['zwischen', 'mindestens'], kenn: ['kenn'], mindestn: ['mindestN'] };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(REIHEN));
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
      const tipp1 = '\\(P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}\\)';
      return {
        id: 'gleich', titel: `Genau ${k1}`,
        frage: `Berechne \\(P(X = ${k1})\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(X = ${k1}) \\approx`, vorschau: false }] },
        pruefe: (a2) => {
          if (nahe(a2.p, w)) return { ok: true };
          if (nahe(a2.p, p ** k1 * (1 - p) ** (n - k1), 6e-5) && p ** k1 * (1 - p) ** (n - k1) > 1e-3) return { ok: false, hinweis: `Es fehlt der Binomialkoeffizient \\(\\binom{${n}}{${k1}}\\): So viele Pfade gibt es.` };
          return pruefeP(a2.p, w, [
            [kum(n, p, k1), 'Das ist \\(P(X \\le k)\\) – gesucht ist genau \\(k\\).'],
            [1 - kum(n, p, k1 - 1), 'Das ist \\(P(X \\ge k)\\) – gesucht ist genau \\(k\\).'],
            [bin(n, 1 - p, k1), `Erfolg und Misserfolg sind vertauscht: \\(k = ${k1}\\) gehört zu \\(p\\), die restlichen \\(${n - k1}\\) Versuche zu \\(1 - p\\).`],
            [binKo(n, k1) * p ** k1, `Es fehlt der Faktor \\((1-p)^{${n - k1}}\\) für die ${n - k1} Versuche ohne Erfolg.`],
            [binKo(n, k1) * p * (1 - p), 'Die Hochzahlen fehlen: \\(p\\) kommt \\(k\\)-mal vor, \\(1-p\\) kommt \\((n-k)\\)-mal vor.'],
            [bin(n, p, k1 - 1), `Das ist \\(P(X = ${k1 - 1})\\). Prüfe \\(k\\) in der Formel.`],
            [bin(n, p, k1 + 1), `Das ist \\(P(X = ${k1 + 1})\\). Prüfe \\(k\\) in der Formel.`],
          ], tipp1);
        },
        tipps: [tipp1, `\\(\\binom{${n}}{${k1}} \\cdot ${pTex(p)}^{${k1}} \\cdot ${pTex(1 - p)}^{${n - k1}}\\)`],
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
        pruefe: (a2) => pruefeP(a2.p, w, [
          [kum(n, p, kLe - 1), `„Höchstens ${kLe}“ schließt \\(${kLe}\\) mit ein.`],
          [bin(n, p, kLe), 'Das ist nur \\(P(X = k)\\). Alle Werte von 0 bis \\(k\\) addieren.'],
          [1 - w, `Das ist das Gegenteil \\(P(X > ${kLe})\\). „Höchstens“ heißt \\(X \\le ${kLe}\\).`],
          [1 - kum(n, p, kLe - 1), `Das ist \\(P(X \\ge ${kLe})\\) – „höchstens“ heißt nach unten, \\(X \\le ${kLe}\\).`],
          [kum(n, p, kLe + 1), `„Höchstens ${kLe}“ endet bei \\(${kLe}\\), nicht bei \\(${kLe + 1}\\).`],
        ], `\\(P(X \\le ${kLe}) = P(X = 0) + \\dots + P(X = ${kLe})\\)`),
        tipps: [`\\(P(X \\le ${kLe}) = \\sum_{i=0}^{${kLe}} P(X = i)\\)`, `Taschenrechner (binomcdf / Bcd): \\(n = ${n}\\), \\(p = ${pTex(p)}\\), Obergrenze \\(${kLe}\\).`],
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
        pruefe: (a2) => pruefeP(a2.p, w, [
          [1 - kum(n, p, kGe), `Gegenereignis von „mindestens ${kGe}“ ist „höchstens ${kGe - 1}“.`],
          [kum(n, p, kGe - 1), 'Noch von 1 abziehen.'],
          [bin(n, p, kGe), 'Das ist nur \\(P(X = k)\\). „Mindestens“ heißt: \\(k\\) und alle größeren Werte.'],
          [kum(n, p, kGe), `Das ist \\(P(X \\le ${kGe})\\) – „mindestens“ heißt nach oben, \\(X \\ge ${kGe}\\).`],
        ], `\\(P(X \\ge ${kGe}) = 1 - P(X \\le ${kGe - 1})\\)`),
        tipps: ['„Mindestens \\(k\\)“ heißt \\(X \\ge k\\). Das Gegenereignis ist \\(X \\le k - 1\\), also \\(P(X \\ge k) = 1 - P(X \\le k - 1)\\).', `Hier ist \\(k = ${kGe}\\): Berechne \\(P(X \\le ${kGe - 1})\\) mit \\(n = ${n}\\), \\(p = ${pTex(p)}\\) und ziehe von 1 ab.`],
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
        pruefe: (a2) => pruefeP(a2.p, w, [
          [kum(n, p, b) - kum(n, p, a), `\\(X = ${a}\\) gehört dazu: \\(P(X \\le ${b}) - P(X \\le ${a - 1})\\).`],
          [kum(n, p, b - 1) - kum(n, p, a - 1), `\\(X = ${b}\\) gehört auch dazu: Die obere Grenze ist \\(${b}\\), nicht \\(${b - 1}\\).`],
          [kum(n, p, b - 1) - kum(n, p, a), `Beide Grenzen gehören dazu (\\(\\le\\)): \\(P(X \\le ${b}) - P(X \\le ${a - 1})\\).`],
          [kum(n, p, b), 'Das ist \\(P(X \\le b)\\). Die Werte unterhalb der unteren Grenze müssen noch abgezogen werden.'],
          [1 - w, 'Das ist die Wahrscheinlichkeit außerhalb des Bereichs. Gesucht ist die Wahrscheinlichkeit dazwischen.'],
        ], a > 0 ? `\\(P(X \\le ${b}) - P(X \\le ${a - 1})\\)` : `\\(P(0 \\le X \\le ${b}) = P(X \\le ${b})\\)`),
        tipps: [`Von „bis ${b}“ die Wahrscheinlichkeit für „bis einschließlich ${a - 1}“ abziehen, damit ${a} noch dazugehört.`, a > 0 ? `\\(P(${a} \\le X \\le ${b}) = P(X \\le ${b}) - P(X \\le ${a - 1})\\)` : `Wegen \\(a = 0\\) gibt es unten nichts abzuziehen: \\(P(X \\le ${b})\\).`],
        loesung: a > 0 ? `\\(P(X \\le ${b}) - P(X \\le ${a - 1}) \\approx ${r4(w)}\\)` : `\\(P(X \\le ${b}) \\approx ${r4(w)}\\)`, loesungWert: true, zusammenfassung: () => `\\(P(${a} \\le X \\le ${b}) \\approx ${r4(w)}\\)`,
        markiert: Array.from({ length: b - a + 1 }, (_, i) => a + i),
      };
    },
    kenn: () => ({
      id: 'kenn', titel: 'Erwartungswert und Standardabweichung',
      frage: 'Berechne \\(\\mu = E(X)\\) und \\(\\sigma\\).',
      eingabe: { art: 'felder', felder: [{ name: 'm', label: '\\mu =', vorschau: false }, { name: 's', label: '\\sigma \\approx', vorschau: false }] },
      pruefe: (a2) => {
        const mOk = nahe(a2.m, mu, 0.006), sOk = nahe(a2.s, sigma, 0.006);
        if (!mOk) {
          if (Math.abs(n * (1 - p) - mu) > 0.02 && nahe(a2.m, n * (1 - p), 0.006)) return { ok: false, hinweis: 'Das ist \\(n \\cdot (1-p)\\), der Erwartungswert der Misserfolge. Gesucht ist \\(n \\cdot p\\) mit der Erfolgswahrscheinlichkeit.' };
          if (nahe(a2.m, sigma, 0.006)) return { ok: false, hinweis: 'Das ist \\(\\sigma\\). Erwartungswert: \\(\\mu = n \\cdot p\\).' };
          return { ok: false, hinweis: '\\(\\mu = n \\cdot p\\)' };
        }
        if (nahe(a2.s, sigma * sigma, 0.006) && Math.abs(sigma * sigma - sigma) > 0.01) return { ok: false, hinweis: 'Das ist die Varianz – noch die Wurzel ziehen.' };
        if (!sOk) {
          if (Math.abs(Math.sqrt(n * p) - sigma) > 0.02 && nahe(a2.s, Math.sqrt(n * p), 0.006)) return { ok: false, hinweis: 'Es fehlt der Faktor \\((1-p)\\) unter der Wurzel.' };
          if (Math.abs(mu - sigma) > 0.02 && nahe(a2.s, mu, 0.006)) return { ok: false, hinweis: 'Das ist \\(\\mu\\). Die Standardabweichung ist \\(\\sqrt{n \\cdot p \\cdot (1-p)}\\).' };
          return { ok: false, hinweis: '\\(\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}\\)' };
        }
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
        if (Number.isFinite(v)) merke({ art: 'zahl', a: v, b: nMin });
        if (v === nMin - 1) return { ok: false, hinweis: 'Aufrunden – mit einem Versuch weniger reicht es noch nicht.' };
        if (v === nMin + 1) return { ok: false, hinweis: 'Das reicht zwar, aber gesucht ist das kleinste \\(n\\): Ein Versuch weniger genügt schon.' };
        const nVert = Math.ceil(Math.log(1 - ziel) / Math.log(p));
        if (v === nVert && nVert !== nMin) return { ok: false, hinweis: 'Hier wurde mit \\(p\\) statt mit \\(1-p\\) gerechnet: Das Gegenereignis „kein Erfolg“ hat die Wahrscheinlichkeit \\(1-p\\) je Versuch.' };
        return { ok: false, hinweis: `\\(1 - ${pTex(1 - p)}^n \\ge ${dezTex(ziel, 2)}\\) nach \\(n\\) auflösen (Logarithmus).` };
      },
      tipps: [`\\(P(X \\ge 1) = 1 - P(X = 0) = 1 - ${pTex(1 - p)}^n\\)`, `\\(${pTex(1 - p)}^n \\le ${dezTex(1 - ziel, 2)} \\Rightarrow n \\ge \\frac{\\ln ${dezTex(1 - ziel, 2)}}{\\ln ${pTex(1 - p)}}\\) – Ungleichheitszeichen dreht sich, weil \\(\\ln\\) negativ ist.`],
      loesung: `\\(n \\ge \\frac{\\ln ${dezTex(1 - ziel, 2)}}{\\ln ${pTex(1 - p)}} \\approx ${dezTex(Math.log(1 - ziel) / Math.log(1 - p), 2)} \\Rightarrow n = ${nMin}\\)`, loesungWert: true,
      zusammenfassung: () => `mindestens \\(${nMin}\\) Versuche`,
    }),
  };

  const reihe = REIHEN[art] || (stufe === 'leicht' ? ['gleich', 'kenn'] : stufe === 'mittel' ? ['gleich', 'hoechstens', 'mindestens', 'kenn'] : ['zwischen', 'mindestens', 'kenn', 'mindestN']);
  const markiert = new Set(), sichtbar = new Set();
  let erwartung = null;

  return {
    text: sz.text(n, p), tex: `X \\sim B(${n};\\ ${pTex(p)})`,
    grafik: null,
    // Säulen erst nach dem jeweiligen Schritt einblenden – sonst liest man die gesuchten Werte ab
    balken: { werte: verteilung.map(() => 0), markiert: [] },
    werte: { n, p, mu, sigma, k1, kLe, kGe, a, b, nMin, ziel },
    nachSchritt: (sid) => {
      const s = S[sid]?.();
      markiert.clear();
      (s?.markiert || []).forEach((k) => markiert.add(k));
      (s?.markiert || []).forEach((k) => sichtbar.add(k));
      if (s?.erwartung) erwartung = mu;
      const letzter = sid === reihe[reihe.length - 1];
      return { balken: { werte: verteilung.map((v, k) => (letzter || sichtbar.has(k) ? v : 0)), markiert: [...markiert], erwartung } };
    },
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
