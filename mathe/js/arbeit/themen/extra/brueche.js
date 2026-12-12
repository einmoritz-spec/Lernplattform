// Klassenarbeit Brüche: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, zufall, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';
const T = 'brueche';
const fr = (z, n) => `\\frac{${z}}{${n}}`;

function wf() {
  const a = wahl([1, 2, 3]), b = wahl([4, 5, 6, 7]), falsch = Math.random() < 0.5;
  const pool = [
    { text: `\\(${fr(a, b)} = ${fr(2 * a, 2 * b + (falsch ? 1 : 0))}\\).`, wahr: !falsch, grund: 'Zähler und Nenner müssen mit derselben Zahl multipliziert werden.' },
    { text: 'Beim Addieren von Brüchen addiert man die Nenner.', wahr: false, grund: 'Man macht die Brüche gleichnamig und addiert die Zähler.' },
    { text: 'Zwei Brüche werden multipliziert, indem man Zähler mal Zähler und Nenner mal Nenner rechnet.', wahr: true },
    { text: '\\(\\frac{1}{2}\\) ist größer als \\(\\frac{1}{3}\\).', wahr: true },
    { text: '\\(\\frac{3}{4}\\) entspricht der Dezimalzahl \\(0{,}34\\).', wahr: false, grund: 'Es ist \\(0{,}75\\).' },
    { text: 'Durch einen Bruch teilt man, indem man mit seinem Kehrbruch multipliziert.', wahr: true },
  ];
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]))] });
}
function fehler() {
  const b = wahl([2, 3, 4]), d = wahl([5, 6, 7]), a = wahl([1, 1, 2]), c = wahl([1, 2, 3]), fz = wahl([1, 2]);
  const l1 = fz === 1 ? `${fr(a, b)} + ${fr(c, d)} = ${fr(a, b * d)} + ${fr(c, b * d)}` : `${fr(a, b)} + ${fr(c, d)} = ${fr(a * d, b * d)} + ${fr(c * b, b * d)}`;
  const l2 = fz === 1 ? `= ${fr(a + c, b * d)}` : `= ${fr(a * d + c * b, b + d)}`;
  return aufgabe({
    text: `Jonas berechnet \\(${fr(a, b)} + ${fr(c, d)}\\). Seine Rechnung enthält genau einen Fehler.`, tex: [l1, l2],
    teile: [
      auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: fz === 1 ? 'Beim Erweitern müssen auch die Zähler erweitert werden.' : 'Der Hauptnenner bleibt erhalten, die Nenner werden nicht addiert.' }),
      zahl('Wie groß ist die Summe? (Bruch oder Dezimalzahl)', [{ label: '', soll: a / b + c / d }], { p: 2, tol: 0.0006, afb: 2, loesung: `\\(${fr(a * d + c * b, b * d)}\\)` }),
    ],
  });
}
function begruenden() {
  return aufgabe({ text: 'Tim behauptet: \\(\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}\\).', teile: [auswahl('Welche Begründung zeigt, dass das nicht stimmt?', [
    'Brüche mit verschiedenen Nennern müssen erst gleichnamig gemacht werden; die Summe ist \\(\\frac{5}{6}\\).', '\\(\\frac{2}{5}\\) ist kleiner als \\(\\frac{1}{2}\\), obwohl \\(\\frac{1}{3}\\) dazukommt – das ist aber egal.', 'Man darf Brüche nie addieren.', 'Zähler und Nenner müssen immer addiert werden.'], 0, { p: 2, afb: 3, loesung: '\\(\\frac{2}{5} < \\frac{1}{2}\\), die Summe muss aber größer als \\(\\frac{1}{2}\\) sein.' })] });
}
function zuordnen() {
  const F = mischen([[1, 2, 0.5], [3, 4, 0.75], [1, 4, 0.25], [1, 5, 0.2], [2, 5, 0.4], [3, 5, 0.6], [1, 8, 0.125]]).slice(0, 3);
  const opt = mischen(F.map((f, i) => ({ id: String(i), text: `\\(${String(f[2]).replace('.', '{,}')}\\)` })));
  return aufgabe({ text: 'Ordne jedem Bruch die passende Dezimalzahl zu.', teile: [reihen('Welche Dezimalzahl gehört zum Bruch?', F.map((f, i) => ({ label: `${i + 1}. \\(${fr(f[0], f[1])}\\)`, soll: String(i) })), opt, { afb: 2, loesung: F.map((f, i) => `${i + 1}. ${String(f[2]).replace('.', ',')}`).join('<br>') })] });
}
void zufall;
export const bausteine = [
  { id: `${T}:wahrfalsch`, typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: `${T}:fehler`, typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: `${T}:begruenden`, typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: `${T}:zuordnen`, typ: 'zuordnen', afb: 2, pt: 3, erzeuge: zuordnen },
];
