// Klassenarbeit Gleichungen und Ungleichungen: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, zufall, nz, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';
const T = 'gleichungen-und-ungleichungen';
const lin = (a, b) => `${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}`.replace(' + 0', '');

function wf() {
  const x = zufall(-4, 6), a = wahl([2, 3, 4, 5]), b = nz(-6, 6), falsch = Math.random() < 0.5, z = falsch ? x + wahl([-2, -1, 1, 2]) : x;
  const pool = [
    { text: `\\(x = ${z}\\) löst die Gleichung \\(${lin(a, b)} = ${a * x + b}\\).`, wahr: !falsch, grund: `Die Lösung ist \\(x = ${x}\\).` },
    { text: 'Multipliziert man eine Ungleichung mit einer negativen Zahl, dreht sich das Relationszeichen um.', wahr: true },
    { text: 'Die Gleichung \\(2x + 3 = 2x + 5\\) hat genau eine Lösung.', wahr: false, grund: 'Sie hat keine Lösung.' },
    { text: 'Addiert man auf beiden Seiten einer Gleichung dieselbe Zahl, bleibt die Lösungsmenge gleich.', wahr: true },
    { text: 'Aus \\(-3x > 6\\) folgt \\(x > -2\\).', wahr: false, grund: 'Es folgt \\(x < -2\\).' },
    { text: 'Die Gleichung \\(x + 4 = 4 + x\\) hat unendlich viele Lösungen.', wahr: true },
  ];
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]))] });
}
function fehler() {
  const x = zufall(2, 7), a = wahl([2, 3, 4, 5]), b = nz(2, 9), c = a * x + b, fz = wahl([1, 2]);
  const l1 = fz === 1 ? `${a}x = ${c} + ${b} = ${c + b}` : `${a}x = ${c} - ${b} = ${a * x}`;
  const l2 = fz === 1 ? `x = ${c + b} : ${a}` : `x = ${a * x} \\cdot ${a} = ${a * x * a}`;
  return aufgabe({
    text: `Mara löst \\(${a}x + ${b} = ${c}\\). In ihrer Rechnung steckt genau ein Fehler.`, tex: [l1, l2],
    teile: [
      auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: fz === 1 ? 'Die Zahl \\(' + b + '\\) muss subtrahiert werden.' : 'Es muss durch \\(' + a + '\\) geteilt werden.' }),
      zahl('Wie lautet die richtige Lösung?', [{ label: 'x =', soll: x }], { p: 2, afb: 2, loesung: `\\(x = ${x}\\)` }),
    ],
  });
}
function begruenden() {
  const k = wahl([2, 3, 4]);
  return aufgabe({ text: `Die Ungleichung \\(-${k}x > 6\\) wird gelöst.`, teile: [auswahl(`Warum dreht sich beim Teilen durch \\(-${k}\\) das Relationszeichen um?`, [
    'Weil durch eine negative Zahl geteilt wird und dadurch die Reihenfolge der Zahlen umgekehrt wird.', 'Weil immer das Zeichen gedreht wird, wenn man teilt.', 'Weil die Zahl 6 positiv ist.', 'Das Zeichen dreht sich hier nicht um.'], 0, { p: 2, afb: 3, loesung: `\\(x < -${6 / k}\\)`.replace('.', '{,}') })] });
}
function zuordnen() {
  const t = mischen(['eine', 'keine', 'unendlich']), a = wahl([2, 3, 4]), b = nz(-4, 4);
  const g = { eine: `${lin(a, b)} = ${lin(a + 1, b + 2)}`, keine: `${lin(a, b)} = ${lin(a, b + wahl([2, 3]))}`, unendlich: `${lin(a, b)} = ${b < 0 ? `${a}x - ${-b}` : `${b} + ${a}x`}` };
  const opt = [{ id: 'e', text: 'genau eine Lösung' }, { id: 'k', text: 'keine Lösung' }, { id: 'u', text: 'unendlich viele' }];
  const kz = { eine: 'e', keine: 'k', unendlich: 'u' };
  return aufgabe({ text: 'Wie viele Lösungen haben die Gleichungen?', teile: [reihen('Ordne zu.', t.map((k, i) => ({ label: `${i + 1}. \\(${g[k]}\\)`, soll: kz[k] })), opt, { afb: 2, loesung: t.map((k, i) => `${i + 1}. ${{ eine: 'genau eine', keine: 'keine', unendlich: 'unendlich viele' }[k]}`).join('<br>') })] });
}
export const bausteine = [
  { id: `${T}:wahrfalsch`, typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: `${T}:fehler`, typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: `${T}:begruenden`, typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: `${T}:zuordnen`, typ: 'zuordnen', afb: 2, pt: 3, erzeuge: zuordnen },
];
