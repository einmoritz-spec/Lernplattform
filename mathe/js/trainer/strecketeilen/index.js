// Trainer: Strecken teilen – Mittelpunkt, Teilungspunkt, Schwerpunkt
import { zufall, nichtNull, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Strecken teilen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dk = (v) => String(v).replace('.', '{,}');
const P = (n, p) => `${n}(${p.map(dk).join(' \\mid ')})`;
const vt = (u) => `\\begin{pmatrix} ${u.map(dk).join(' \\\\ ')} \\end{pmatrix}`;
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const add = (a, b) => a.map((x, i) => x + b[i]);
const minus = (b, a) => b.map((x, i) => x - a[i]);
const mal = (s, a) => a.map((x) => s * x + 0);
const XYZ = ['x', 'y', 'z'];
const zv = (dim, lo, hi) => Array.from({ length: dim }, () => zufall(lo, hi));
const gleich = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 0.02);
const ohne = (liste, soll) => liste.filter((f) => !gleich(f.werte, soll));
const punkt = ({ id, titel, frage, name, soll, tipps, loesung, falsch = [] }) => zahlSchritt({ id, titel, frage, felder: soll.map((s, i) => ({ label: `${XYZ[i]}_${name} =`, soll: s })), tipps, loesung, falsch: ohne(falsch, soll) });

const mitte = (A, B, id, name, na, nb, extra = '') => {
  const M = mal(0.5, add(A, B));
  return punkt({ id, titel: 'Mittelpunkt', frage: `Berechne ${extra || `die Mitte \\(${name}\\) der Strecke \\(\\overline{${na}${nb}}\\)`}.`, name, soll: M,
    tipps: ['Mittelwert der Koordinaten: \\(\\vec{m} = \\frac{1}{2}(\\vec{a} + \\vec{b})\\).', A.map((x, i) => `\\(${XYZ[i]}: \\frac{${x} + ${kk(B[i])}}{2}\\)`).join(', ')],
    falsch: [{ werte: mal(0.5, minus(B, A)), hinweis: 'Das ist der halbe Verbindungsvektor. Beim Mittelpunkt werden die Koordinaten addiert.' }, { werte: add(A, B), hinweis: 'Noch durch 2 teilen.' }],
    loesung: `\\(\\vec{m} = \\frac{1}{2}\\left(${vt(A)} + ${vt(B)}\\right)\\), also \\(${P(name, M)}\\)` });
};
const ende = (A, M, id, name, na, nm) => {
  const B = minus(mal(2, M), A);
  return punkt({ id, titel: 'Umkehrung', frage: `\\(${nm}\\) ist die Mitte der Strecke \\(\\overline{${na}${name}}\\). Berechne \\(${name}\\).`, name, soll: B,
    tipps: [`Von \\(${na}\\) nach \\(${nm}\\) ist es genauso weit wie von \\(${nm}\\) nach \\(${name}\\).`, `\\(\\vec{${name.toLowerCase()}} = 2\\vec{${nm.toLowerCase()}} - \\vec{${na.toLowerCase()}}\\)`],
    falsch: [{ werte: mal(0.5, add(A, M)), hinweis: `Das ist die Mitte zwischen \\(${na}\\) und \\(${nm}\\). \\(${name}\\) liegt hinter \\(${nm}\\).` }],
    loesung: `\\(\\vec{${name.toLowerCase()}} = 2 \\cdot ${vt(M)} - ${vt(A)} = ${vt(B)}\\)` });
};

function mitteArt(stufe) {
  if (stufe !== 'schwer') {
    const dim = stufe === 'leicht' ? 2 : 3;
    const A = zv(dim, -6, 6), h = zv(dim, -4, 5);
    if (!h.some(Boolean)) h[0] = 3;
    const B = add(A, mal(2, h));
    const k = zv(dim, -4, 4); if (!k.some(Boolean)) k[1] = 2;
    const C = zv(dim, -5, 5), D = minus(mal(2, add(C, k)), C);
    return folge({ text: 'Mittelpunkte einer Strecke.', tex: `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('C', C)},\\quad ${P('N', add(C, k))}`, schritte: [
      mitte(A, B, 'm', 'M', 'A', 'B'), ende(C, add(C, k), 'b', 'D', 'C', 'N')] , });
  }
  // schwer: Parallelogramm über die Diagonalenmitte
  let A, B, C;
  do { A = zv(3, -5, 5); B = zv(3, -5, 5); C = add(A, mal(2, zv(3, -3, 3))); } while (gleich(A, C) || gleich(A, B));
  const M = mal(0.5, add(A, C)), D = minus(mal(2, M), B);
  return folge({ text: '\\(ABCD\\) ist ein Parallelogramm. Nutze, dass sich die Diagonalen halbieren.', tex: `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('C', C)}`, schritte: [
    mitte(A, C, 'm', 'M', 'A', 'C'), ende(B, M, 'b', 'D', 'B', 'M')] });
}

function teilung(stufe) {
  const dim = stufe === 'leicht' ? 2 : 3;
  let m, n;
  if (stufe === 'leicht') [m, n] = wahl([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1]]);
  else do { m = zufall(1, 4); n = zufall(1, 4); } while (m === n || (m % 2 === 0 && n % 2 === 0) || (m === 3 && n === 3));
  const s = m + n, A = zv(dim, -5, 5);
  let d; do d = zv(dim, -3, 3); while (!d.some(Boolean));
  const B = add(A, mal(s, d)), T = add(A, mal(m, d)), AB = minus(B, A);
  const vS = zahlSchritt({ id: 'v', titel: 'Verbindungsvektor', frage: 'Bestimme \\(\\overrightarrow{AB}\\).', felder: AB.map((x, i) => ({ label: `AB_${i + 1} =`, soll: x })), tipps: ['Endpunkt minus Anfangspunkt.', '\\(\\overrightarrow{AB} = B - A\\)'], falsch: ohne([{ werte: mal(-1, AB), hinweis: '„Spitze minus Fuß“: \\(B - A\\).' }], AB), loesung: `\\(\\overrightarrow{AB} = ${vt(AB)}\\)` });
  if (stufe !== 'schwer') {
    return folge({ text: `Der Punkt \\(T\\) teilt die Strecke \\(\\overline{AB}\\) im Verhältnis \\(${m} : ${n}\\) (von \\(A\\) aus gesehen).`, tex: `${P('A', A)},\\quad ${P('B', B)}`, schritte: [vS,
      punkt({ id: 't', titel: 'Teilungspunkt', frage: 'Berechne \\(T\\).', name: 'T', soll: T,
        tipps: [`Verhältnis \\(${m}:${n}\\) heißt: \\(${m}\\) von insgesamt \\(${s}\\) gleichen Teilen.`, `\\(\\vec{t} = \\vec{a} + \\frac{${m}}{${s}} \\cdot \\overrightarrow{AB}\\)`],
        falsch: [{ werte: add(A, mal(m / n, AB)), hinweis: `Das Verhältnis \\(${m}:${n}\\) teilt die Strecke in \\(${s}\\) Teile, also \\(\\frac{${m}}{${s}}\\).` }, { werte: add(B, mal(-m / s, AB)), hinweis: 'Das Verhältnis wird von \\(A\\) aus gezählt.' }],
        loesung: `\\(\\vec{t} = \\vec{a} + \\frac{${m}}{${s}}\\overrightarrow{AB} = ${vt(T)}\\)` })] });
  }
  // schwer: rückwärts – B aus A, T und dem Verhältnis
  return folge({ text: `Der Punkt \\(T\\) teilt die Strecke \\(\\overline{AB}\\) im Verhältnis \\(${m} : ${n}\\) (von \\(A\\) aus gesehen). Gesucht ist \\(B\\).`, tex: `${P('A', A)},\\quad ${P('T', T)}`, schritte: [
    zahlSchritt({ id: 'v', titel: 'Ein Teil', frage: `\\(\\overrightarrow{AT}\\) besteht aus \\(${m}\\) gleichen Teilen. Welcher Vektor \\(\\vec{e}\\) ist ein Teil?`, felder: d.map((x, i) => ({ label: `e_${i + 1} =`, soll: x })), tipps: ['Bestimme \\(\\overrightarrow{AT}\\) und teile.', `\\(\\vec{e} = \\frac{1}{${m}} \\overrightarrow{AT}\\) mit \\(\\overrightarrow{AT} = ${vt(minus(T, A))}\\)`], loesung: `\\(\\vec{e} = \\frac{1}{${m}} ${vt(minus(T, A))} = ${vt(d)}\\)` }),
    punkt({ id: 't', titel: 'Endpunkt', frage: 'Berechne \\(B\\).', name: 'B', soll: B, tipps: [`Die ganze Strecke hat \\(${s}\\) Teile.`, `\\(\\vec{b} = \\vec{a} + ${s} \\cdot \\vec{e}\\)`], falsch: [{ werte: add(T, mal(s, d)), hinweis: `Von \\(T\\) aus fehlen nur noch \\(${n}\\) Teile.` }], loesung: `\\(\\vec{b} = \\vec{a} + ${s}\\vec{e} = ${vt(B)}\\)` }),
  ] });
}

function schwerpunkt(stufe) {
  const dim = stufe === 'leicht' ? 2 : 3;
  const S = zv(dim, -3, 4), A = zv(dim, -6, 6), B = zv(dim, -6, 6);
  const C = minus(minus(mal(3, S), A), B), M = mal(0.5, add(B, C));
  const summe = add(add(A, B), C);
  const sS = (id) => punkt({ id, titel: 'Schwerpunkt', frage: 'Berechne den Schwerpunkt \\(S\\) des Dreiecks.', name: 'S', soll: S, tipps: ['\\(\\vec{s} = \\frac{1}{3}(\\vec{a} + \\vec{b} + \\vec{c})\\)', 'Jede Koordinate einzeln addieren und durch 3 teilen.'], falsch: [{ werte: mal(0.5, summe), hinweis: 'Drei Eckpunkte: durch 3 teilen.' }, { werte: summe, hinweis: 'Noch durch 3 teilen.' }], loesung: `\\(\\vec{s} = \\frac{1}{3} ${vt(summe)} = ${vt(S)}\\)` });
  const tex = `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('C', C)}`;
  if (stufe === 'leicht') {
    return folge({ text: 'Bestimme den Schwerpunkt des Dreiecks.', tex, schritte: [
      zahlSchritt({ id: 'm', titel: 'Summe', frage: 'Addiere zuerst die Ortsvektoren: \\(\\vec{a} + \\vec{b} + \\vec{c}\\).', felder: summe.map((x, i) => ({ label: `${XYZ[i]} =`, soll: x })), tipps: ['Koordinatenweise addieren.', `\\(x: ${A[0]} + ${kk(B[0])} + ${kk(C[0])}\\)`], loesung: `\\(${vt(summe)}\\)` }), sS('s')] });
  }
  if (stufe === 'mittel') {
    return folge({ text: 'Bestimme den Schwerpunkt \\(S\\) über eine Seitenhalbierende. \\(S\\) teilt sie im Verhältnis \\(2:1\\).', tex, schritte: [
      mitte(B, C, 'm', 'M', 'B', 'C'),
      punkt({ id: 's', titel: 'Schwerpunkt', frage: 'Gehe von \\(A\\) aus zwei Drittel des Weges zu \\(M\\).', name: 'S', soll: S, tipps: ['\\(\\vec{s} = \\vec{a} + \\frac{2}{3}\\overrightarrow{AM}\\)', `\\(\\overrightarrow{AM} = ${vt(minus(M, A))}\\)`], falsch: [{ werte: add(A, mal(1 / 3, minus(M, A))), hinweis: 'Von der Ecke aus sind es zwei Drittel, nicht ein Drittel.' }], loesung: `\\(\\vec{s} = \\vec{a} + \\frac{2}{3}\\overrightarrow{AM} = ${vt(S)}\\)` })] });
  }
  return folge({ text: 'Vom Dreieck \\(ABC\\) sind zwei Ecken und der Schwerpunkt \\(S\\) bekannt.', tex: `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('S', S)}`, schritte: [
    punkt({ id: 's', titel: 'Dritte Ecke', frage: 'Berechne \\(C\\).', name: 'C', soll: C, tipps: ['Stelle \\(\\vec{s} = \\frac{1}{3}(\\vec{a} + \\vec{b} + \\vec{c})\\) nach \\(\\vec{c}\\) um.', '\\(\\vec{c} = 3\\vec{s} - \\vec{a} - \\vec{b}\\)'], falsch: [{ werte: minus(minus(S, A), B), hinweis: 'Erst \\(\\vec{s}\\) mit 3 multiplizieren.' }], loesung: `\\(\\vec{c} = 3\\vec{s} - \\vec{a} - \\vec{b} = ${vt(C)}\\)` }),
    mitte(A, B, 'm', 'M', 'A', 'B', 'zur Probe die Mitte \\(M\\) der Seite \\(\\overline{AB}\\), auf die die Seitenhalbierende durch \\(C\\) trifft'),
  ] });
}

export const arten = [
  { id: 'mitte', titel: 'Mittelpunkt' },
  { id: 'teilung', titel: 'Teilungspunkt' },
  { id: 'schwerpunkt', titel: 'Schwerpunkt' },
];
const BAU = { mitte: mitteArt, teilung, schwerpunkt };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  return (BAU[art] || BAU[arten[['leicht', 'mittel', 'schwer'].indexOf(stufe)]?.id] || teilung)(stufe);
}
