// Klassenarbeit Satz des Pythagoras: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';

const TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]];

function wf() {
  const t = wahl(TRIPEL), falsch = Math.random() < 0.5, c = falsch ? t[2] + wahl([1, 2]) : t[2];
  const pool = [
    { text: `Ein Dreieck mit den Seiten ${t[0]} cm, ${t[1]} cm und ${c} cm ist rechtwinklig.`, wahr: !falsch, grund: `${t[0]}² + ${t[1]}² = ${t[0] ** 2 + t[1] ** 2}.` },
    { text: 'Die Hypotenuse ist die längste Seite im rechtwinkligen Dreieck.', wahr: true },
    { text: 'Der Satz des Pythagoras gilt in jedem Dreieck.', wahr: false, grund: 'Nur im rechtwinkligen Dreieck.' },
    { text: 'Im rechtwinkligen Dreieck gilt \\(c = a + b\\).', wahr: false, grund: 'Es gilt \\(c^2 = a^2 + b^2\\).' },
    { text: 'Die Hypotenuse liegt dem rechten Winkel gegenüber.', wahr: true },
    { text: 'Mit dem Satz des Pythagoras kann man auch eine Kathete berechnen.', wahr: true },
  ];
  const a = mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]);
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', a)] });
}

function fehler() {
  const t = wahl(TRIPEL), [b, a, c] = t, fz = wahl([1, 2, 3]);
  const S = a * a + b * b;
  const l1 = fz === 1 ? `c^2 = a^2 - b^2` : `c^2 = a^2 + b^2`;
  const l2 = fz === 1 ? `c^2 = ${a * a} - ${b * b} = ${a * a - b * b}` : fz === 2 ? `c^2 = 2 \\cdot ${a} + ${b * b} = ${2 * a + b * b}` : `c^2 = ${a * a} + ${b * b} = ${S}`;
  const l3 = fz === 3 ? `c = ${S} : 2 = ${String(S / 2).replace(".", "{,}")}` : `c = \\sqrt{${fz === 1 ? a * a - b * b : 2 * a + b * b}}`;
  return aufgabe({
    text: `In einem rechtwinkligen Dreieck sind die Katheten ${a} cm und ${b} cm lang. Lisa berechnet die Hypotenuse mit einem Fehler:`,
    tex: [l1, l2, l3],
    teile: [
      auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile', 'In der dritten Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: ['Es muss addiert werden.', 'Die Katheten müssen quadriert werden.', 'Man muss die Wurzel ziehen.'][fz - 1] }),
      zahl('Wie lang ist die Hypotenuse?', [{ label: 'c =', soll: c, nach: '\\text{ cm}' }], { p: 2, afb: 2, loesung: `\\(c = \\sqrt{${S}} = ${c}\\ \\text{cm}\\)` }),
    ],
  });
}

function begruenden() {
  const t = wahl(TRIPEL), c = t[2] + wahl([1, 2]), s = t[0] ** 2 + t[1] ** 2;
  return aufgabe({
    text: `Ein Dreieck hat die Seitenlängen ${t[0]} cm, ${t[1]} cm und ${c} cm.`,
    teile: [auswahl('Warum ist das Dreieck nicht rechtwinklig?', [
      `Es ist \\(${t[0]}^2 + ${t[1]}^2 = ${s}\\), aber \\(${c}^2 = ${c * c}\\).`, 'Weil keine Seite gleich lang ist.', 'Weil die Summe der Seiten zu groß ist.', 'Weil die Hypotenuse kürzer als die Katheten ist.'], 0, { p: 2, afb: 3, loesung: 'Die Umkehrung des Satzes von Pythagoras ist nicht erfüllt.' })],
  });
}

function zuordnen() {
  const opt = [{ id: 'c', text: '\\(\\sqrt{a^2 + b^2}\\)' }, { id: 'a', text: '\\(\\sqrt{c^2 - b^2}\\)' }, { id: 'b', text: '\\(\\sqrt{c^2 - a^2}\\)' }];
  const z = mischen([['Gegeben: \\(a\\) und \\(b\\). Gesucht: \\(c\\)', 'c'], ['Gegeben: \\(c\\) und \\(b\\). Gesucht: \\(a\\)', 'a'], ['Gegeben: \\(c\\) und \\(a\\). Gesucht: \\(b\\)', 'b']]);
  return aufgabe({ text: 'Im rechtwinkligen Dreieck sind \\(a\\) und \\(b\\) die Katheten und \\(c\\) die Hypotenuse.', teile: [reihen('Welche Formel passt?', z.map((x, i) => ({ label: `${i + 1}. ${x[0]}`, soll: x[1] })), opt, { afb: 2, loesung: z.map((x, i) => `${i + 1}. ${opt.find((o) => o.id === x[1]).text}`).join('<br>') })] });
}

export const bausteine = [
  { id: 'satzgruppe-des-pythagoras:wahrfalsch', typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: 'satzgruppe-des-pythagoras:fehler', typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: 'satzgruppe-des-pythagoras:begruenden', typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: 'satzgruppe-des-pythagoras:zuordnen', typ: 'zuordnen', afb: 2, pt: 3, erzeuge: zuordnen },
];
