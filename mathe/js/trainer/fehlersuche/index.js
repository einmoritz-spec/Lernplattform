// Trainer: Fehler finden und prüfen – Fehler in Rechnungen aufspüren, Aussagen prüfen, Terme zuordnen
// (zeigt die neuen Aufgabenformate aus ../formate.js)

import { Polynom } from '../../core/polynom.js';
import { wahl, zufall, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, termSchritt } from '../funktionsklassen/gemeinsam.js';
import { rechnung, fehlerSchritt, wahrFalschSchritt, zuordnenSchritt } from '../formate.js';

export const titel = 'Fehler finden und prüfen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const f = (v) => (v === 1 ? '' : v === -1 ? '-' : String(v));

// ---------- Gleichungen: die erste falsche Zeile finden, dann richtig lösen ----------
const HINWEIS = {
  uebertragen: 'Eine Zahl wechselt das Vorzeichen, wenn sie auf die andere Seite kommt.',
  teilen: 'Am Ende teilst du beide Seiten durch die Zahl vor \\(x\\).',
  zusammen: '\\(ax - cx = (a - c)x\\): Die Zahlen vor \\(x\\) werden subtrahiert.',
  klammer: 'Die Zahl vor der Klammer wird mit jedem Summanden in der Klammer multipliziert.',
};
function gleichungFolge(zeilen, art, s, hinweis, text) {
  return folge({
    text, tex: rechnung(zeilen),
    schritte: [
      fehlerSchritt({ zeilen, fehler: art - 1, tipps: ['Rechne jede Zeile aus der vorigen selbst nach.', 'Die erste Zeile, die nicht zur vorigen passt, ist gesucht.'], loesung: `Der Fehler steckt in Zeile ${art}. ${hinweis}` }),
      zahlSchritt({ id: 'los', titel: 'Richtig lösen', frage: 'Löse die Gleichung selbst. Wie lautet die richtige Lösung?', felder: [{ label: 'x =', soll: s }], tipps: [hinweis, 'Probe: Setze dein \\(x\\) auf beiden Seiten ein.'], loesung: `Richtig gerechnet ergibt sich \\(x = ${s}\\).` }),
    ],
  });
}
// leicht: ax + b = d
function gleichungLeicht() {
  for (;;) {
    const a = zufall(2, 9), s = nichtNull(-9, 9), b = nichtNull(-12, 12), d = a * s + b, art = wahl([2, 3]);
    const q = art === 2 ? d + b : d - b, xe = art === 3 ? q - a : q / a;
    if (!Number.isInteger(xe) || xe === s || q === 0 || d === 0) continue;
    return gleichungFolge([`${a}x ${vz(b)} = ${d}`, `${a}x = ${q}`, `x = ${xe}`], art, s, art === 2 ? HINWEIS.uebertragen : HINWEIS.teilen, 'Die Gleichung wurde falsch gelöst.');
  }
}
// mittel: x auf beiden Seiten
function gleichungMittel() {
  for (;;) {
    const a = zufall(3, 9), c = zufall(1, a - 2), b = nichtNull(-9, 9), s = nichtNull(-6, 6);
    const d = (a - c) * s + b, p = a - c, art = wahl([2, 3, 4]);
    const qq = art === 2 ? d + b : d - b, pp = art === 3 ? a + c : p;
    const xe = art === 4 ? qq * p : qq / pp;
    if (!Number.isInteger(xe) || xe === s || d === 0 || qq === 0) continue;
    const zeilen = [`${f(a)}x ${vz(b)} = ${f(c)}x ${vz(d)}`, `${f(a)}x - ${f(c)}x = ${d} ${vz(art === 2 ? b : -b)}`, `${f(pp)}x = ${qq}`, `x = ${xe}`];
    return gleichungFolge(zeilen, art, s, [HINWEIS.uebertragen, HINWEIS.zusammen, HINWEIS.teilen][art - 2], 'Die Gleichung wurde falsch gelöst.');
  }
}
// schwer: mit Klammer, fünf Zeilen
function gleichungSchwer() {
  for (;;) {
    const a = zufall(3, 7), c = zufall(1, a - 2), b = nichtNull(-6, 6), s = nichtNull(-7, 7), art = wahl([2, 3, 4, 5]);
    const d = a * (s + b) - c * s, ab = art === 2 ? b : a * b;
    const q = art === 3 ? d + ab : d - ab, p = art === 4 ? a + c : a - c;
    const xe = art === 5 ? q * p : q / p;
    if (!Number.isInteger(xe) || xe === s || d === 0 || q === 0 || Math.abs(xe) > 200) continue;
    const zeilen = [`${a}(x ${vz(b)}) = ${f(c)}x ${vz(d)}`, `${a}x ${vz(ab)} = ${f(c)}x ${vz(d)}`, `${a}x - ${f(c)}x = ${d} ${vz(art === 3 ? ab : -ab)}`, `${f(p)}x = ${q}`, `x = ${xe}`];
    return gleichungFolge(zeilen, art, s, [HINWEIS.klammer, HINWEIS.uebertragen, HINWEIS.zusammen, HINWEIS.teilen][art - 2], 'In dieser Rechnung steckt ein Fehler.');
  }
}

// ---------- Terme ----------
function termFolge(zeilen, art, k1, x1, fehlertipp, text) {
  const richtig = new Polynom([k1, x1]), erg = `${f(x1)}x ${vz(k1)}`;
  return folge({
    text, tex: rechnung(zeilen),
    schritte: [
      fehlerSchritt({ zeilen, fehler: art - 1, tipps: [fehlertipp], loesung: `Der Fehler steckt in Zeile ${art}. ${fehlertipp}` }),
      { _term: `${x1}*x${k1 < 0 ? '-' : '+'}${Math.abs(k1)}`, ...termSchritt({ id: 'ter', titel: 'Richtig vereinfachen', frage: 'Wie lautet der vereinfachte Term richtig?', label: 'Term =', f: (x) => richtig.wert(x), xs: [-3, -1, 0.5, 2, 4, 7], tipps: ['Fasse \\(x\\)-Terme und Zahlen getrennt zusammen.'], loesung: `\\(${erg}\\)` }) },
    ],
  });
}
// leicht: gleichartige Terme ordnen und zusammenfassen
function termeLeicht() {
  for (;;) {
    const a = zufall(3, 9), c = zufall(2, 8), b = zufall(1, 9), d = nichtNull(-9, 9), art = wahl([2, 3]);
    const x1 = a - c, k1 = b + d;
    if (x1 === 0 || k1 === 0 || b === d) continue;
    const x2 = art === 2 ? a + c : x1;
    const zeilen = [
      `${a}x + ${b} - ${c}x ${vz(d)}`,
      `${a}x ${art === 2 ? '+' : '-'} ${c}x + ${b} ${vz(d)}`,
      art === 3 ? `${f(x2 + k1)}x` : `${f(x2)}x ${vz(k1)}`,
    ];
    if (art === 3 && x2 + k1 === 0) continue;
    return termFolge(zeilen, art, k1, x1, art === 2 ? 'Beim Sortieren nimmt jedes Glied sein Vorzeichen mit.' : 'Zahlen mit \\(x\\) und Zahlen ohne \\(x\\) darf man nicht addieren.', 'Beim Zusammenfassen ist ein Fehler passiert.');
  }
}
// mittel: Minus vor einer Klammer
function termeMittel() {
  for (;;) {
    const c1 = zufall(2, 5), c2 = zufall(2, 5), a = nichtNull(-6, 6), b = nichtNull(-6, 6), art = wahl([2, 3, 4]);
    const x1 = c1 - c2, k1 = c1 * a - c2 * b, k2 = c1 * a + c2 * b;
    const k4 = art === 2 ? k2 : art === 4 ? k1 + wahl([-1, 1]) : k1;
    if (x1 === 0 || k1 === 0 || k2 === 0 || k4 === 0) continue;
    const zeilen = [
      `${c1}(x ${vz(a)}) - ${c2}(x ${vz(b)})`,
      `${c1}x ${vz(c1 * a)} - ${c2}x ${vz(art === 2 ? c2 * b : -c2 * b)}`,
      `(${c1} ${art === 3 ? '+' : '-'} ${c2})x ${vz(art === 2 ? k2 : k1)}`,
      `${f(art === 3 ? c1 + c2 : x1)}x ${vz(k4)}`,
    ];
    return termFolge(zeilen, art, k1, x1, art === 2 ? 'Minus vor einer Klammer: Alle Zeichen in der Klammer drehen sich um.' : art === 3 ? 'Die Zahlen vor \\(x\\) werden mit ihrem Vorzeichen zusammengefasst.' : 'Rechne die Zahlen ohne \\(x\\) noch einmal nach.', 'Beim Vereinfachen des Terms ist ein Fehler passiert.');
  }
}
// schwer: binomische Formeln
function termeBinom() {
  for (;;) {
    const a = zufall(2, 7), b = zufall(2, 7), art = wahl([2, 3, 4]);
    const x1 = 2 * a, k1 = a * a + b * b;
    if (a === b) continue;
    const zeilen = [
      `(x + ${a})^2 - (x + ${b})(x - ${b})`,
      `x^2 + ${art === 2 ? a : 2 * a}x + ${a * a} - (x^2 - ${b * b})`,
      `x^2 + ${art === 2 ? a : 2 * a}x + ${a * a} - x^2 ${art === 3 ? '-' : '+'} ${b * b}`,
    ];
    const xz = art === 2 ? a : 2 * a, kz = art === 3 ? a * a - b * b : art === 4 ? a * a + b : k1;
    zeilen.push(`${xz}x ${vz(kz)}`);
    return termFolge(zeilen, art, k1, x1, art === 2 ? '1. binomische Formel: Das mittlere Glied ist \\(2ab\\).' : art === 3 ? 'Minus vor der Klammer dreht beide Vorzeichen um.' : 'Rechne die Zahlen ohne \\(x\\) noch einmal nach.', 'Beim Vereinfachen ist ein Fehler passiert.');
  }
}
function potenzen() {
  const a = zufall(2, 5), b = zufall(2, 4), c = zufall(2, 6), art = wahl([2, 3]);
  const e = a * b + c;
  if (a + b === a * b) return potenzen(); // 2 + 2 = 2 · 2: dann wäre die Zeile nicht falsch
  const zeilen = [
    `(x^{${a}})^{${b}} \\cdot x^{${c}}`,
    art === 2 ? `x^{${a} + ${b}} \\cdot x^{${c}}` : `x^{${a} \\cdot ${b}} \\cdot x^{${c}}`,
    art === 2 ? `x^{${a + b + c}}` : `x^{${a * b * c}}`,
  ];
  return folge({
    text: 'Beim Zusammenfassen der Potenz ist ein Fehler passiert.', tex: rechnung(zeilen),
    schritte: [
      fehlerSchritt({ zeilen, fehler: art - 1, tipps: ['Potenz einer Potenz: Exponenten multiplizieren. Gleiche Basis mal: Exponenten addieren.'], loesung: `Der Fehler steckt in Zeile ${art}.` }),
      zahlSchritt({ id: 'ex', titel: 'Richtiger Exponent', frage: 'Welcher Exponent ist richtig?', felder: [{ label: 'Exponent =', soll: e }], tipps: [`\\((x^{${a}})^{${b}} = x^{${a} \\cdot ${b}}\\), danach die Exponenten addieren.`], loesung: `\\(x^{${e}}\\)` }),
    ],
  });
}

// ---------- Wahr oder falsch ----------
const w = () => Math.random() < 0.5;
const AUSSAGEN = {
  leicht: [
    () => { const a = nichtNull(-9, 9), t = w(); return { tex: `\\(-(x ${vz(a)}) = -x ${vz(t ? -a : a)}\\)`, wahr: t, hinweis: 'Minus vor der Klammer dreht alle Vorzeichen in der Klammer um.' }; },
    () => { const a = zufall(2, 5), b = zufall(2, 5), c = zufall(2, 5), t = w(); return { tex: `\\(${a} \\cdot (${b} + ${c}) = ${t ? `${a * b} + ${a * c}` : `${a * b} + ${c}`}\\)`, wahr: t, hinweis: 'Der Faktor wird mit jedem Summanden multipliziert.' }; },
    () => { const p = wahl([10, 20, 25, 50]), g = zufall(2, 8) * 20, t = w(), v = (p * g) / 100; return { tex: `\\(${p}\\,\\% \\text{ von } ${g} \\text{ sind } ${t ? v : v * 10}\\)`, wahr: t, hinweis: 'Prozentwert = Grundwert · Prozentsatz : 100.' }; },
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\((-${a})^2 = ${t ? a * a : -a * a}\\)`, wahr: t, hinweis: 'Minus mal Minus ergibt Plus.' }; },
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\(x + x + ${a} = ${t ? `2x + ${a}` : `x^2 + ${a}`}\\)`, wahr: t, hinweis: '\\(x + x\\) sind zwei \\(x\\), nicht \\(x\\) mal \\(x\\).' }; },
  ],
  mittel: [
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\((x + ${a})^2 = ${t ? `x^2 + ${2 * a}x + ${a * a}` : `x^2 + ${a * a}`}\\)`, wahr: t, hinweis: '1. binomische Formel: Das mittlere Glied nicht vergessen.' }; },
    () => { const m = zufall(2, 5), n = zufall(3, 6), t = w(); return { tex: `\\(x^{${m}} \\cdot x^{${n}} = x^{${t ? m + n : m * n}}\\)`, wahr: t, hinweis: 'Gleiche Basis multiplizieren: Exponenten addieren.' }; },
    () => { const a = zufall(2, 5), b = zufall(3, 7), t = w(); return { tex: `\\(\\frac{1}{${a}} + \\frac{1}{${b}} = ${t ? `\\frac{${a + b}}{${a * b}}` : `\\frac{2}{${a + b}}`}\\)`, wahr: t, hinweis: 'Erst gleichnamig machen, dann die Zähler addieren.' }; },
    () => { const a = zufall(2, 6), k = zufall(2, 6), t = w(); return { tex: `\\(${k}x - ${k * a} = ${k}(x - ${t ? a : k * a})\\)`, wahr: t, hinweis: 'Probe: Multipliziere die Klammer wieder aus.' }; },
    () => { const p = wahl([10, 20, 25, 50]), t = w(); return { tex: `\\(\\text{Erst } ${p}\\,\\% \\text{ teurer, dann } ${p}\\,\\% \\text{ billiger: ${t ? 'Endpreis kleiner als Startpreis' : 'wieder der Startpreis'}}\\)`, wahr: t, hinweis: 'Die zweite Änderung bezieht sich auf den neuen Grundwert.' }; },
  ],
  schwer: [
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\(\\sqrt{x^2 + ${a * a}} = ${t ? `\\sqrt{${a * a} + x^2}` : `x + ${a}`}\\)`, wahr: t, hinweis: 'Aus einer Summe darf man die Wurzel nicht einzeln ziehen.' }; },
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\(\\sqrt{(-${a})^2} = ${t ? a : -a}\\)`, wahr: t, hinweis: 'Eine Wurzel ist nie negativ.' }; },
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\(\\text{Für alle } x \\neq -${a}\\text{: } \\frac{${t ? `${a}x + ${a * a}` : `x + ${a * a}`}}{x + ${a}} = ${a}\\)`, wahr: t, hinweis: 'Kürzen darf man nur Faktoren, keine einzelnen Summanden.' }; },
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\((-x - ${a})^2 = (x ${t ? '+' : '-'} ${a})^2\\)`, wahr: t, hinweis: 'Klammere das Minus aus: Im Quadrat fällt es weg.' }; },
    () => { const n = zufall(2, 4), k = zufall(2, 4), t = w(); return { tex: `\\((${k}x)^{${n}} = ${t ? k ** n : k}x^{${n}}\\)`, wahr: t, hinweis: 'Die Hochzahl gilt für jeden Faktor in der Klammer.' }; },
    () => { const a = zufall(2, 9), t = w(); return { tex: `\\(\\text{Aus } -${a}x > ${a * 2} \\text{ folgt } x ${t ? '<' : '>'} -2\\)`, wahr: t, hinweis: 'Beim Teilen durch eine negative Zahl dreht sich das Zeichen um.' }; },
  ],
};
function aussagen(stufe) {
  const n = stufe === 'leicht' ? 3 : 4;
  let l;
  do l = mischen(AUSSAGEN[stufe]).slice(0, n).map((g) => g()); while (l.every((x) => x.wahr) || l.every((x) => !x.wahr));
  return folge({
    text: 'Prüfe jede Aussage.', tex: null,
    schritte: [wahrFalschSchritt({ aussagen: l, tipps: ['Setze bei Unsicherheit eine konkrete Zahl ein und vergleiche beide Seiten.'], loesung: l.map((x) => `${x.tex}: ${x.wahr ? 'wahr' : 'falsch'}`).join('; ') })],
  });
}

// ---------- Zuordnen ----------
function zuordnen(stufe) {
  const a = zufall(2, 6), b = a + zufall(1, 3), c = zufall(2, 4);
  const POOL = {
    leicht: [
      [`${c}(x + ${a})`, `${c}x + ${c * a}`], [`${c}(x - ${a})`, `${c}x - ${c * a}`], [`x(x + ${b})`, `x^2 + ${b}x`],
      [`-(x - ${a})`, `-x + ${a}`], [`x(x - ${b})`, `x^2 - ${b}x`], [`-${c}(x + ${a})`, `-${c}x - ${c * a}`],
    ],
    mittel: [
      [`(x + ${a})^2`, `x^2 + ${2 * a}x + ${a * a}`], [`(x - ${a})^2`, `x^2 - ${2 * a}x + ${a * a}`], [`(x + ${a})(x - ${a})`, `x^2 - ${a * a}`],
      [`(x + ${a})(x + ${b})`, `x^2 + ${a + b}x + ${a * b}`], [`(x - ${a})(x - ${b})`, `x^2 - ${a + b}x + ${a * b}`], [`(x + ${a})(x - ${b})`, `x^2 - ${b - a === 1 ? '' : b - a}x - ${a * b}`],
    ],
    schwer: [
      [`(${c}x + ${a})^2`, `${c * c}x^2 + ${2 * a * c}x + ${a * a}`], [`(${c}x - ${a})^2`, `${c * c}x^2 - ${2 * a * c}x + ${a * a}`], [`(${c}x + ${a})(${c}x - ${a})`, `${c * c}x^2 - ${a * a}`],
      [`(${a} - ${c}x)^2`, `${c * c}x^2 - ${2 * a * c}x + ${a * a}`], [`(-${c}x - ${a})^2`, `${c * c}x^2 + ${2 * a * c}x + ${a * a}`], [`(x + ${a})^2 - (x - ${a})^2`, `${4 * a}x`], [`(x + ${a})^2 - x^2`, `${2 * a}x + ${a * a}`],
    ],
  };
  const n = stufe === 'leicht' ? 3 : 4;
  const paare = mischen(POOL[stufe]).slice(0, n);
  if (new Set(paare.map((p) => p[1])).size < n) return zuordnen(stufe);
  const tex = (t) => `\\(${t}\\)`;
  return folge({
    text: 'Jeder Term hat genau ein passendes Ergebnis.', tex: null,
    schritte: [zuordnenSchritt({ paare: paare.map(([t, e]) => ({ tex: tex(t), ergebnis: tex(e), hinweis: 'Multipliziere aus und achte auf die Vorzeichen.' })), tipps: [stufe === 'leicht' ? 'Jeder Summand in der Klammer wird mit dem Faktor multipliziert.' : 'Binomische Formeln: \\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\) und \\((a + b)(a - b) = a^2 - b^2\\).'], loesung: paare.map(([t, e]) => `${tex(t)} = ${tex(e)}`).join('; ') })],
  });
}

export const arten = [
  { id: 'gleichung', titel: 'Fehler in Gleichungen' },
  { id: 'terme', titel: 'Fehler in Termen und Potenzen' },
  { id: 'aussagen', titel: 'Wahr oder falsch?' },
  { id: 'zuordnen', titel: 'Terme und Ergebnisse zuordnen' },
];

export function neueAufgabe(stufe, art) {
  if (art === 'mix' || !art) art = wahl(arten).id;
  if (art === 'gleichung') return { leicht: gleichungLeicht, mittel: gleichungMittel, schwer: gleichungSchwer }[stufe]();
  if (art === 'terme') return stufe === 'leicht' ? termeLeicht() : stufe === 'mittel' ? termeMittel() : wahl([termeBinom, potenzen])();
  if (art === 'aussagen') return aussagen(stufe);
  return zuordnen(stufe);
}
