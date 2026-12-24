// Klassenarbeit quadratische Gleichungen und Funktionen: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, zufall, nz, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';

const teil = (k, x = '') => (k === 0 ? '' : ` ${k < 0 ? '-' : '+'} ${x && Math.abs(k) === 1 ? '' : Math.abs(k)}${x}`);
const term = (p, q) => `x^2${teil(p, 'x')}${teil(q)}`;
const sch = (u, v) => `f(x) = ${u === 0 ? 'x' : `(x${teil(-u)})`}^2${teil(v)}`;

function wf() {
  const r1 = zufall(-3, 5), r2 = zufall(-3, 5), p = -(r1 + r2), q = r1 * r2, falsch = Math.random() < 0.5;
  const z = falsch ? r1 + wahl([-2, -1, 1, 2]) : r1;
  const pool = [
    { text: `\\(x = ${z}\\) ist eine Lösung von \\(${term(p, q)} = 0\\).`, wahr: z === r1 || z === r2, grund: r1 === r2 ? `Die einzige Lösung ist ${r1}.` : `Die Lösungen sind ${r1} und ${r2}.` },
    { text: 'Die Gleichung \\(x^2 + 1 = 0\\) hat in \\(\\mathbb{R}\\) keine Lösung.', wahr: true },
    { text: 'Jede quadratische Gleichung hat genau zwei reelle Lösungen.', wahr: false, grund: 'Es können auch eine oder keine sein.' },
    { text: 'Eine Parabel mit \\(a > 0\\) ist nach oben geöffnet.', wahr: true },
    { text: 'Der Scheitelpunkt von \\(f(x) = (x-3)^2 + 2\\) ist \\(S(-3 \\mid 2)\\).', wahr: false, grund: 'Der Scheitelpunkt ist \\(S(3 \\mid 2)\\).' },
    { text: 'Ist die Diskriminante gleich 0, gibt es genau eine Lösung.', wahr: true },
    { text: 'Eine Parabel hat immer zwei Nullstellen.', wahr: false, grund: 'Sie kann auch eine oder keine haben.' },
  ];
  const a = mischen([pool[0], ...mischen(pool.slice(1)).slice(0, 3)]);
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', a)] });
}

function fehler() {
  for (;;) {
    const a = zufall(-3, 4), d = zufall(1, 4), p = -2 * a, q = a * a - d * d, fz = wahl([1, 2, 3]);
    let D = d * d, w = d, ax = a;
    let dd = d + nz(-2, 2); if (dd < 1 || dd === d || (fz === 3 && a === 0)) continue;
    if (fz === 1) { D = dd * dd; w = dd; }
    if (fz === 2) { w = dd; }
    if (fz === 3) ax = -a;
    return aufgabe({
      text: `Tom löst \\(${term(p, q)} = 0\\) mit der pq-Formel. Seine Rechnung enthält genau einen Fehler.`,
      tex: [`\\left(\\frac{p}{2}\\right)^2 - q = ${D}`, `\\sqrt{${D}} = ${w}`, `x_1 = ${ax + w},\\quad x_2 = ${ax - w}`],
      teile: [
        auswahl('In welcher Zeile steckt der Fehler?', ['In der ersten Zeile', 'In der zweiten Zeile', 'In der dritten Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: ['Der Radikand ist falsch.', 'Die Wurzel ist falsch gezogen.', 'Das Vorzeichen von \\(-\\frac{p}{2}\\) ist falsch.'][fz - 1] }),
        zahl('Wie lauten die richtigen Lösungen (größere zuerst)?', [{ label: 'x_1 =', soll: a + d }, { label: 'x_2 =', soll: a - d }], { p: 2, afb: 2, loesung: `\\(x_1 = ${a + d},\\ x_2 = ${a - d}\\)` }),
      ],
    });
  }
}

function begruenden() {
  const c = wahl([4, 9, 16, 25]);
  return aufgabe({
    text: `Die Gleichung \\(x^2 + ${c} = 0\\) soll gelöst werden.`,
    teile: [auswahl('Warum hat sie in \\(\\mathbb{R}\\) keine Lösung?', [
      `Das Quadrat einer reellen Zahl ist nie negativ, hier müsste \\(x^2 = -${c}\\) sein.`, 'Weil \\(c\\) eine Quadratzahl ist.', 'Weil die Gleichung kein \\(x\\) in der ersten Potenz enthält.', 'Jede Gleichung mit Pluszeichen ist unlösbar.'], 0, { p: 2, afb: 3, loesung: `\\(x^2 = -${c}\\) ist nicht möglich.` })],
  });
}

function zuordnen() {
  const S = [];
  while (S.length < 3) { const s = [zufall(-4, 4), zufall(-4, 4)]; if (!S.some((x) => x[0] === s[0] && x[1] === s[1])) S.push(s); }
  const opt = S.map((s, i) => ({ id: String(i), text: `\\(S(${s[0]} \\mid ${s[1]})\\)` }));
  const reihenfolge = mischen([0, 1, 2]);
  return aufgabe({ text: 'Ordne jeder Parabel ihren Scheitelpunkt zu.', teile: [reihen('Welcher Scheitelpunkt gehört zur Funktion?', reihenfolge.map((i, k) => ({ label: `${k + 1}. \\(${sch(S[i][0], S[i][1])}\\)`, soll: String(i) })), opt, { afb: 2, loesung: reihenfolge.map((i, k) => `${k + 1}. S(${S[i][0]} | ${S[i][1]})`).join('<br>') })] });
}

export const bausteine = [
  { id: 'quadratische-gleichungen-und-funktionen:wahrfalsch', typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: 'quadratische-gleichungen-und-funktionen:fehler', typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: 'quadratische-gleichungen-und-funktionen:begruenden', typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: 'quadratische-gleichungen-und-funktionen:zuordnen', typ: 'zuordnen', afb: 2, pt: 3, erzeuge: zuordnen },
];
