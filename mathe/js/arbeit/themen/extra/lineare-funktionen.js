// Klassenarbeit lineare Funktionen: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, zufall, nz, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';

const geraden = (m, b) => `y = ${m === 1 ? '' : m === -1 ? '-' : m}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}`.replace(' + 0', '');

function wf() {
  const x1 = zufall(-3, 2), y1 = zufall(-3, 4), dx = wahl([1, 2, 3]), m = nz(-3, 3), falsch = Math.random() < 0.5;
  const zm = falsch ? -m : m;
  const pool = [
    { text: `Die Gerade durch \\(P(${x1} \\mid ${y1})\\) und \\(Q(${x1 + dx} \\mid ${y1 + m * dx})\\) hat die Steigung ${zm}.`, wahr: !falsch, grund: `Die Steigung ist ${m}.` },
    { text: 'Die Gerade \\(y = -2x + 3\\) ist fallend.', wahr: true },
    { text: 'Parallele Geraden haben die gleiche Steigung.', wahr: true },
    { text: 'Die Gerade \\(y = 4\\) ist parallel zur \\(y\\)-Achse.', wahr: false, grund: 'Sie ist parallel zur \\(x\\)-Achse.' },
    { text: 'Der Graph von \\(y = 2x + 5\\) schneidet die \\(y\\)-Achse bei \\(5\\).', wahr: true },
    { text: 'Zwei verschiedene Geraden schneiden sich immer in genau einem Punkt.', wahr: false, grund: 'Parallele Geraden schneiden sich nicht.' },
  ];
  const a = mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]);
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', a)] });
}

function fehler() {
  const x1 = zufall(-2, 2), y1 = zufall(-3, 3), dx = wahl([1, 2, 3]), fz = wahl([1, 2]), m = fz === 1 ? wahl([-3, -2, 2, 3]) : nz(-3, 3), x2 = x1 + dx, y2 = y1 + m * dx; // bei |m| = 1 fiele das Vertauschen nicht auf
  const k = (v) => (v < 0 ? `(${v})` : v);
  const l1 = fz === 1 ? `m = \\frac{${x2} - ${k(x1)}}{${y2} - ${k(y1)}}` : `m = \\frac{${y2} - ${k(y1)}}{${x2} - ${k(x1)}}`;
  const l2 = fz === 1 ? `m = \\frac{${dx}}{${m * dx}}` : `m = \\frac{${m * dx}}{${dx}} = ${m + (dx > 1 ? 1 : 2)}`;
  return aufgabe({
    text: `Jan berechnet die Steigung der Geraden durch \\(P(${x1} \\mid ${y1})\\) und \\(Q(${x2} \\mid ${y2})\\). Seine Rechnung enthält genau einen Fehler:`,
    tex: [l1, l2],
    teile: [
      auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: fz === 1 ? 'Zähler und Nenner sind vertauscht.' : 'Der Quotient ist falsch berechnet.' }),
      zahl('Wie groß ist die Steigung tatsächlich?', [{ label: 'm =', soll: m }], { p: 2, afb: 2, loesung: `\\(m = \\frac{${y2 - y1}}{${dx}} = ${m}\\)` }),
    ],
  });
}

function begruenden() {
  const m = nz(-3, 3), b1 = zufall(-3, 3), b2 = b1 + wahl([-3, -2, 2, 3]);
  return aufgabe({
    text: `Gegeben sind die Geraden \\(${geraden(m, b1)}\\) und \\(${geraden(m, b2)}\\).`,
    teile: [auswahl('Warum schneiden sich die beiden Geraden nicht?', [
      'Sie haben die gleiche Steigung, aber verschiedene \\(y\\)-Achsenabschnitte.', 'Sie haben verschiedene Steigungen.', 'Beide schneiden die \\(x\\)-Achse nicht.', 'Geraden schneiden sich nie.'], 0, { p: 2, afb: 3, loesung: 'Sie sind parallel und verschieden.' })],
  });
}

function zuordnen() {
  const t = mischen(['steigend', 'fallend', 'konstant']);
  const g = (k) => k === 'steigend' ? geraden(wahl([1, 2, 3]), zufall(-3, 3)) : k === 'fallend' ? geraden(-wahl([1, 2, 3]), zufall(-3, 3)) : `y = ${nz(-4, 4)}`;
  const gs = t.map(g);
  const opt = [{ id: 's', text: 'steigend' }, { id: 'f', text: 'fallend' }, { id: 'k', text: 'konstant' }];
  const kz = { steigend: 's', fallend: 'f', konstant: 'k' };
  return aufgabe({ text: 'Wie verläuft die Gerade?', teile: [reihen('Ordne zu.', t.map((k, i) => ({ label: `${i + 1}. \\(${gs[i]}\\)`, soll: kz[k] })), opt, { afb: 2, loesung: t.map((k, i) => `${i + 1}. ${k}`).join('<br>') })] });
}

export const bausteine = [
  { id: 'lineare-funktionen:wahrfalsch', typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: 'lineare-funktionen:fehler', typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: 'lineare-funktionen:begruenden', typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: 'lineare-funktionen:zuordnen', typ: 'zuordnen', afb: 2, pt: 3, erzeuge: zuordnen },
];
