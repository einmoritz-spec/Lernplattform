// Klassenarbeit Wahrscheinlichkeit: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, zufall, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';
const T = 'wahrscheinlichkeit';
const fr = (z, n) => `\\frac{${z}}{${n}}`;

function wf() {
  const r = zufall(2, 6), g = zufall(2, 6), falsch = Math.random() < 0.5 && r !== g;
  const pool = [
    { text: `In einer Urne liegen ${r} rote und ${g} grüne Kugeln. Die Wahrscheinlichkeit für „rot“ beträgt \\(${fr(falsch ? g : r, r + g)}\\).`, wahr: !falsch, grund: `Es ist \\(${fr(r, r + g)}\\).` },
    { text: 'Jede Wahrscheinlichkeit liegt zwischen 0 und 1.', wahr: true },
    { text: 'Ein unmögliches Ereignis hat die Wahrscheinlichkeit 1.', wahr: false, grund: 'Es hat die Wahrscheinlichkeit 0.' },
    { text: 'Beim zweimaligen Münzwurf ist die Wahrscheinlichkeit für „zweimal Zahl“ gleich \\(\\frac{1}{2}\\).', wahr: false, grund: 'Sie beträgt \\(\\frac{1}{4}\\).' },
    { text: 'Für ein Ereignis \\(E\\) gilt \\(P(E) + P(\\overline{E}) = 1\\).', wahr: true },
    { text: 'Beim fairen Würfel ist „gerade Zahl“ genauso wahrscheinlich wie „ungerade Zahl“.', wahr: true },
  ];
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]))] });
}
function fehler() {
  const n = zufall(6, 10), r = zufall(3, n - 2), fz = wahl([1, 2]);
  const l1 = fz === 1 ? `P(\\text{rr}) = ${fr(r, n)} \\cdot ${fr(r, n - 1)}` : `P(\\text{rr}) = ${fr(r, n)} \\cdot ${fr(r - 1, n - 1)}`;
  const l2 = fz === 1 ? `= ${fr(r * r, n * (n - 1))}` : `= ${fr(r, n)} + ${fr(r - 1, n - 1)} = ${fr(r * (n - 1) + (r - 1) * n, n * (n - 1))}`;
  const P = (r * (r - 1)) / (n * (n - 1));
  return aufgabe({
    text: `In einer Urne liegen ${r} rote und ${n - r} blaue Kugeln. Zwei Kugeln werden ohne Zurücklegen gezogen. Lena berechnet die Wahrscheinlichkeit für „beide rot“ mit einem Fehler:`, tex: [l1, l2],
    teile: [
      auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: fz === 1 ? 'Beim zweiten Zug ist eine rote Kugel weniger in der Urne.' : 'Entlang eines Pfades werden die Wahrscheinlichkeiten multipliziert.' }),
      zahl('Wie groß ist die Wahrscheinlichkeit richtig? (Bruch oder Dezimalzahl)', [{ label: 'P =', soll: P }], { p: 2, afb: 2, tol: 0.0006, loesung: `\\(${fr(r * (r - 1), n * (n - 1))} \\approx ${String(+P.toFixed(3)).replace('.', '{,}')}\\)` }),
    ],
  });
}
function begruenden() {
  return aufgabe({ text: 'Aus einer Urne werden zwei Kugeln nacheinander gezogen, einmal mit und einmal ohne Zurücklegen.', teile: [auswahl('Warum unterscheiden sich die Wahrscheinlichkeiten beim zweiten Zug nur ohne Zurücklegen?', [
    'Ohne Zurücklegen ändert sich die Zusammensetzung der Urne nach dem ersten Zug.', 'Mit Zurücklegen sind alle Kugeln gleich.', 'Ohne Zurücklegen zieht man mehr Kugeln.', 'Die Wahrscheinlichkeiten unterscheiden sich nie.'], 0, { p: 2, afb: 3, loesung: 'Nur ohne Zurücklegen ändern sich Gesamtzahl und Anzahl der günstigen Kugeln.' })] });
}
function zuordnen() {
  const E = mischen([['Die Augenzahl ist gerade', 0], ['Die Augenzahl ist größer als 4', 1], ['Die Augenzahl ist 7', 2]]);
  const opt = [{ id: '0', text: '\\(\\frac{1}{2}\\)' }, { id: '1', text: '\\(\\frac{1}{3}\\)' }, { id: '2', text: '\\(0\\)' }];
  return aufgabe({ text: 'Ein fairer Würfel wird einmal geworfen.', teile: [reihen('Ordne jedem Ereignis seine Wahrscheinlichkeit zu.', E.map((e, i) => ({ label: `${i + 1}. ${e[0]}`, soll: String(e[1]) })), opt, { afb: 2, loesung: E.map((e, i) => `${i + 1}. ${['1/2', '1/3', '0'][e[1]]}`).join('<br>') })] });
}
export const bausteine = [
  { id: `${T}:wahrfalsch`, typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: `${T}:fehler`, typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: `${T}:begruenden`, typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: `${T}:zuordnen`, typ: 'zuordnen', afb: 2, pt: 3, erzeuge: zuordnen },
];
