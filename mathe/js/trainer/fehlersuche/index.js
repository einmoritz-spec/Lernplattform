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

// ---------- lineare Gleichung, ein Fehler in Zeile 2–4 ----------
const HINWEIS = {
  2: 'Beim Umstellen wechseln Zahlen ohne \\(x\\) das Vorzeichen, wenn sie auf die andere Seite wandern.',
  3: 'Zusammenfassen: \\(a x - c x = (a - c) x\\) – die Faktoren werden subtrahiert, nicht addiert.',
  4: 'Beide Seiten durch die Zahl vor \\(x\\) teilen: \\(x = \\frac{\\text{rechts}}{\\text{Faktor}}\\).',
};
function aufgabeGleichung(schwer) {
  for (let versuch = 0; versuch < 500; versuch++) {
    const a = zufall(3, 9), c = zufall(1, a - 2), b = nichtNull(-9, 9), s = nichtNull(-6, 6);
    const d = (a - c) * s + b, p = a - c, q = d - b, art = wahl([2, 3, 4]);
    const qq = art === 2 ? d + b : q, pp = art === 3 ? a + c : p;
    const xe = art === 4 ? q * p : qq / pp;
    if (!Number.isInteger(xe) || xe === s || d === 0 || qq === 0) continue;
    const zeilen = [
      `${f(a)}x ${vz(b)} = ${f(c)}x ${vz(d)}`,
      `${f(a)}x - ${f(c)}x = ${d} ${vz(art === 2 ? b : -b)}`,
      `${f(pp)}x = ${qq}`,
      `x = ${xe}`,
    ];
    return folge({
      text: schwer ? 'In dieser Rechnung zur Gleichung steckt ein Fehler.' : 'Die Gleichung wurde falsch gelöst.', tex: rechnung(zeilen),
      schritte: [
        fehlerSchritt({ zeilen, fehler: art - 1, tipps: ['Rechne jede Zeile aus der vorigen selbst nach – die erste, die nicht passt, ist die gesuchte.'], loesung: `Der Fehler steckt in Zeile ${art}.` }),
        zahlSchritt({ id: 'los', titel: 'Richtig lösen', frage: 'Löse die Gleichung selbst. Wie lautet die richtige Lösung?', felder: [{ label: 'x =', soll: s }], tipps: [HINWEIS[art], 'Probe: Setze dein \\(x\\) auf beiden Seiten ein.'], loesung: `\\(x = ${s}\\)` }),
      ],
    });
  }
}

// ---------- Klammern auflösen und zusammenfassen ----------
function terme() {
  for (let versuch = 0; versuch < 500; versuch++) {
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
    const richtig = new Polynom([k1, x1]);
    return folge({
      text: 'Beim Vereinfachen des Terms ist ein Fehler passiert.', tex: rechnung(zeilen),
      schritte: [
        fehlerSchritt({ zeilen, fehler: art - 1, tipps: ['Minus vor einer Klammer: Alle Zeichen in der Klammer drehen sich um.'], loesung: `Der Fehler steckt in Zeile ${art}.` }),
        { _term: `${x1}*x${k1 < 0 ? '-' : '+'}${Math.abs(k1)}`, ...termSchritt({ id: 'ter', titel: 'Richtig vereinfachen', frage: 'Wie lautet der vereinfachte Term richtig?', label: 'Term =', f: (x) => richtig.wert(x), xs: [-3, -1, 0.5, 2, 4, 7], tipps: ['Erst ausmultiplizieren, dann \\(x\\)-Terme und Zahlen getrennt zusammenfassen.'], loesung: `\\(${f(x1)}x ${vz(k1)}\\)` }) },
      ],
    });
  }
}

// ---------- Potenzen ----------
function potenzen() {
  const a = zufall(2, 4), b = zufall(2, 4), c = zufall(2, 5), art = wahl([2, 3]);
  const e = a * b + c;
  const zeilen = [
    `(x^{${a}})^{${b}} \\cdot x^{${c}}`,
    art === 2 ? `x^{${a} + ${b}} \\cdot x^{${c}}` : `x^{${a} \\cdot ${b}} \\cdot x^{${c}}`,
    art === 2 ? `x^{${a + b + c}}` : `x^{${a * b * c}}`,
  ];
  return folge({
    text: 'Beim Zusammenfassen der Potenz ist ein Fehler passiert.', tex: rechnung(zeilen),
    schritte: [
      fehlerSchritt({ zeilen, fehler: art - 1, tipps: ['Potenz einer Potenz: Exponenten multiplizieren. Gleiche Basis mal: Exponenten addieren.'], loesung: `Der Fehler steckt in Zeile ${art}.` }),
      zahlSchritt({ id: 'ex', titel: 'Richtiger Exponent', frage: 'Mit welchem Exponenten gilt \\(x^{?}\\) richtig?', felder: [{ label: 'Exponent =', soll: e }], tipps: [`\\((x^{${a}})^{${b}} = x^{${a} \\cdot ${b}}\\), danach die Exponenten addieren.`], loesung: `\\(x^{${e}}\\)` }),
    ],
  });
}

// ---------- Wahr oder falsch ----------
const AUSSAGEN = [
  () => { const a = zufall(2, 6), b = zufall(2, 6), w = Math.random() < 0.5; return { tex: w ? `\\((x + ${a})^2 = x^2 + ${2 * a}x + ${a * a}\\)` : `\\((x + ${a})^2 = x^2 + ${a * a}\\)`, wahr: w, hinweis: '1. binomische Formel: \\((a + b)^2 = a^2 + 2ab + b^2\\) – das mittlere Glied nicht vergessen.' }; },
  () => { const m = zufall(2, 5), n = zufall(2, 5), w = Math.random() < 0.5; return { tex: `\\(x^{${m}} \\cdot x^{${n}} = x^{${w ? m + n : m * n}}\\)`, wahr: w, hinweis: 'Gleiche Basis multiplizieren: Exponenten addieren.' }; },
  () => { const a = nichtNull(-9, 9), w = Math.random() < 0.5; return { tex: `\\(-(x ${vz(a)}) = -x ${vz(w ? -a : a)}\\)`, wahr: w, hinweis: 'Minus vor der Klammer dreht alle Vorzeichen in der Klammer um.' }; },
  () => { const a = zufall(2, 5), b = zufall(2, 5), c = zufall(2, 5), w = Math.random() < 0.5; return { tex: `\\(${a} \\cdot (${b} + ${c}) = ${w ? `${a * b} + ${a * c}` : `${a * b} + ${c}`}\\)`, wahr: w, hinweis: 'Distributivgesetz: Der Faktor muss mit jedem Summanden multipliziert werden.' }; },
  () => { const p = zufall(1, 4) * 5, g = zufall(2, 8) * 20, w = Math.random() < 0.5, v = (p * g) / 100; return { tex: `\\(${p}\\,\\% \\text{ von } ${g} = ${w ? v : v * 10}\\)`, wahr: w, hinweis: 'Prozentwert = Grundwert · Prozentsatz / 100.' }; },
  () => { const a = zufall(2, 5), b = zufall(2, 5), w = Math.random() < 0.5; return { tex: `\\(\\frac{1}{${a}} + \\frac{1}{${b}} = ${w ? `\\frac{${a + b}}{${a * b}}` : `\\frac{2}{${a + b}}`}\\)`, wahr: w, hinweis: 'Brüche addieren: erst gleichnamig machen (Hauptnenner), dann die Zähler addieren.' }; },
  () => { const a = nichtNull(-6, 6), w = Math.random() < 0.5; return { tex: `\\((${a})^2 = ${w ? a * a : -a * a}\\)`, wahr: w, hinweis: 'Eine Zahl mit sich selbst multipliziert ist nie negativ.' }; },
];
function aussagen(n) {
  let l;
  do l = mischen(AUSSAGEN).slice(0, n).map((g) => g()); while (l.every((x) => x.wahr) || l.every((x) => !x.wahr));
  return folge({
    text: 'Prüfe jede Aussage.', tex: null,
    schritte: [wahrFalschSchritt({ aussagen: l, tipps: ['Setze bei Unsicherheit konkrete Zahlen ein und vergleiche beide Seiten.'], loesung: l.map((x) => `${x.tex}: ${x.wahr ? 'wahr' : 'falsch'}`).join('; ') })],
  });
}

// ---------- Zuordnen: Terme und ihre ausmultiplizierte Form ----------
function zuordnen(n) {
  const a = zufall(2, 6), b = zufall(2, 6), c = zufall(2, 4);
  const alle = [
    { tex: `\\((x + ${a})^2\\)`, e: `\\(x^2 + ${2 * a}x + ${a * a}\\)` },
    { tex: `\\((x - ${a})^2\\)`, e: `\\(x^2 - ${2 * a}x + ${a * a}\\)` },
    { tex: `\\((x + ${b})(x - ${b})\\)`, e: `\\(x^2 - ${b * b}\\)` },
    { tex: `\\(${c}(x + ${a})\\)`, e: `\\(${c}x + ${c * a}\\)` },
    { tex: `\\((x + ${a})(x + ${b})\\)`, e: `\\(x^2 + ${a + b}x + ${a * b}\\)` },
    { tex: `\\(x(x - ${b})\\)`, e: `\\(x^2 - ${b}x\\)` },
  ];
  const paare = mischen(alle).slice(0, n);
  if (new Set(paare.map((p) => p.e)).size < n) return zuordnen(n);
  return folge({
    text: 'Jeder Term hat genau ein Ergebnis in ausmultiplizierter Form.', tex: null,
    schritte: [zuordnenSchritt({ paare: paare.map((p) => ({ tex: p.tex, ergebnis: p.e, hinweis: 'Multipliziere aus – achte auf das mittlere Glied und die Vorzeichen.' })), tipps: ['Binomische Formeln: \\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\) und \\((a + b)(a - b) = a^2 - b^2\\).'], loesung: paare.map((p) => `${p.tex} = ${p.e}`).join('; ') })],
  });
}

export const arten = [
  { id: 'gleichung', titel: 'Fehler in Gleichungen' },
  { id: 'terme', titel: 'Fehler in Termen und Potenzen' },
  { id: 'aussagen', titel: 'Wahr oder falsch?' },
  { id: 'zuordnen', titel: 'Terme und Ergebnisse zuordnen' },
];

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const n = stufe === 'leicht' ? 3 : stufe === 'mittel' ? 4 : 5;
  if (art === 'gleichung') return aufgabeGleichung(stufe !== 'leicht');
  if (art === 'terme') return stufe === 'schwer' ? wahl([terme, potenzen])() : terme();
  if (art === 'aussagen') return aussagen(n);
  if (art === 'zuordnen') return zuordnen(n);
  if (stufe === 'leicht') return wahl([() => aufgabeGleichung(false), () => aussagen(3), () => zuordnen(3)])();
  if (stufe === 'mittel') return wahl([() => aufgabeGleichung(true), terme, () => aussagen(4), () => zuordnen(4)])();
  return wahl([terme, potenzen, () => aussagen(5), () => zuordnen(5), () => aufgabeGleichung(true)])();
}
