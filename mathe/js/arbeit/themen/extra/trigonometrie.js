// Klassenarbeit Trigonometrie: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';
const T = 'trigonometrie';
const TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]];
const grad = (x) => (Math.asin(x) * 180) / Math.PI;
const d1 = (x) => String(+x.toFixed(1)).replace('.', '{,}');

function wf() {
  const pool = [
    { text: 'Es gilt \\(\\sin\\alpha = \\frac{\\text{Gegenkathete}}{\\text{Hypotenuse}}\\).', wahr: true },
    { text: 'Es gilt \\(\\cos\\alpha = \\frac{\\text{Gegenkathete}}{\\text{Hypotenuse}}\\).', wahr: false, grund: 'Der Kosinus ist Ankathete durch Hypotenuse.' },
    { text: 'Es gilt \\(\\tan\\alpha = \\frac{\\text{Gegenkathete}}{\\text{Ankathete}}\\).', wahr: true },
    { text: 'Der Sinus eines Winkels im rechtwinkligen Dreieck kann größer als 1 sein.', wahr: false, grund: 'Die Gegenkathete ist kürzer als die Hypotenuse.' },
    { text: 'Es gilt \\(\\sin 30^\\circ = 0{,}5\\).', wahr: true },
    { text: 'Im rechtwinkligen Dreieck gilt \\(\\alpha + \\beta = 180^\\circ\\).', wahr: false, grund: 'Die beiden spitzen Winkel ergeben zusammen \\(90^\\circ\\).' },
    { text: 'Es gilt \\(\\sin^2\\alpha + \\cos^2\\alpha = 1\\).', wahr: true },
  ];
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', mischen(pool).slice(0, 4))] });
}
function fehler() {
  const [b, a, c] = wahl(TRIPEL), fz = wahl([1, 2]), al = grad(a / c);
  const r = fz === 1 ? b / c : a / c, fR = String(+r.toFixed(3)).replace('.', '{,}');
  const l1 = fz === 1 ? `\\sin\\alpha = \\frac{${b}}{${c}} = ${fR}` : `\\sin\\alpha = \\frac{${a}}{${c}} = ${fR}`;
  const l2 = fz === 1 ? `\\alpha = \\sin^{-1}(${fR}) \\approx ${d1(grad(b / c))}^\\circ` : `\\alpha = ${fR} \\cdot 90^\\circ \\approx ${d1(r * 90)}^\\circ`;
  return aufgabe({
    text: `In einem rechtwinkligen Dreieck ist die Gegenkathete von \\(\\alpha\\) ${a} cm, die Ankathete ${b} cm und die Hypotenuse ${c} cm lang. Ana berechnet \\(\\alpha\\) mit einem Fehler:`, tex: [l1, l2],
    teile: [
      auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: fz === 1 ? 'Es muss die Gegenkathete durch die Hypotenuse geteilt werden.' : 'Man muss den Arkussinus anwenden.' }),
      zahl('Wie groß ist \\(\\alpha\\)? (eine Nachkommastelle)', [{ label: 'α ≈', soll: al, nach: '^\\circ' }], { p: 2, afb: 2, tol: 0.06, loesung: `\\(\\alpha = \\sin^{-1}(${a}/${c}) \\approx ${d1(al)}^\\circ\\)` }),
    ],
  });
}
function begruenden() {
  return aufgabe({ text: 'Ein Schüler behauptet, in einem rechtwinkligen Dreieck gebe es einen Winkel \\(\\alpha\\) mit \\(\\sin\\alpha = 2\\).', teile: [auswahl('Welche Begründung widerlegt das?', [
    'Die Gegenkathete ist immer kürzer als die Hypotenuse, der Quotient ist also kleiner als 1.', 'Weil 2 eine gerade Zahl ist.', 'Weil Winkel nur positive Werte haben.', 'Das stimmt, der Sinus kann beliebig groß sein.'], 0, { p: 2, afb: 3, loesung: 'In einem rechtwinkligen Dreieck ist die Hypotenuse die längste Seite.' })] });
}
function zuordnen() {
  const z = mischen([['\\(\\frac{\\text{Gegenkathete}}{\\text{Hypotenuse}}\\)', 's'], ['\\(\\frac{\\text{Ankathete}}{\\text{Hypotenuse}}\\)', 'c'], ['\\(\\frac{\\text{Gegenkathete}}{\\text{Ankathete}}\\)', 't']]);
  const opt = [{ id: 's', text: '\\(\\sin\\alpha\\)' }, { id: 'c', text: '\\(\\cos\\alpha\\)' }, { id: 't', text: '\\(\\tan\\alpha\\)' }];
  return aufgabe({ text: 'Ordne jedem Seitenverhältnis die passende Winkelfunktion zu.', teile: [reihen('Welche Funktion passt?', z.map((x, i) => ({ label: `${i + 1}. ${x[0]}`, soll: x[1] })), opt, { afb: 1, loesung: z.map((x, i) => `${i + 1}. ${opt.find((o) => o.id === x[1]).text}`).join('<br>') })] });
}
export const bausteine = [
  { id: `${T}:wahrfalsch`, typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: `${T}:fehler`, typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: `${T}:begruenden`, typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: `${T}:zuordnen`, typ: 'zuordnen', afb: 1, pt: 3, erzeuge: zuordnen },
];
