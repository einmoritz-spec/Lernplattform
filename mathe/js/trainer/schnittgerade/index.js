// Trainer: Schnittgerade zweier Ebenen

import { wahl, zufall, nichtNull, zahlWert } from '../gemeinsam.js';
import { linear } from '../vektoren/hilfe.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Schnittgerade zweier Ebenen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ebene = (n, c) => {
  const t = n.map((v, i) => [v, 'xyz'[i]]).filter(([v]) => v !== 0).map(([v, x], i) => `${i === 0 ? (v < 0 ? '-' : '') : v < 0 ? ' - ' : ' + '}${Math.abs(v) === 1 ? '' : Math.abs(v)}${x}`);
  return `${t.join('')} = ${c}`;
};
const kreuz = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const ohne = (liste, soll) => liste.filter((f) => !f.werte.every((v, i) => Math.abs(v - soll[i]) < 0.02));
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;

// Jedes Vielfache von n₁ × n₂ (≠ 0) ist ein richtiger Richtungsvektor
function mitVielfachen(schritt, r) {
  const pruefe = schritt.pruefe;
  schritt.pruefe = (w) => {
    const v = [w.v0, w.v1, w.v2].map((x) => zahlWert(x));
    if (v.every(Number.isFinite) && v.some((x) => Math.abs(x) > 1e-9)) {
      const parallel = [[0, 1], [0, 2], [1, 2]].every(([i, j]) => Math.abs(v[i] * r[j] - v[j] * r[i]) < 1e-6);
      if (parallel) return { ok: true, hinweis: v.every((x, i) => Math.abs(x - r[i]) < 1e-9) ? '' : 'Richtig – jedes Vielfache von \\(\\vec{n}_1 \\times \\vec{n}_2\\) ist ein Richtungsvektor.' };
    }
    return pruefe(w);
  };
  return schritt;
}

function schnitt(stufe) {
  const kl = stufe === 'leicht' ? 2 : stufe === 'mittel' ? 3 : 4;
  for (;;) {
    const n1 = [nichtNull(-kl, kl), nichtNull(-kl, kl), zufall(-kl, kl)];
    // leicht: die zweite Ebene ist parallel zu einer Koordinatenachse und hat einfache Koeffizienten
    const n2 = stufe === 'leicht' ? wahl([[0, 1, 0], [1, 0, 0], [0, 1, 1], [1, 0, 1]]) : [nichtNull(-kl, kl), nichtNull(-kl, kl), zufall(-kl, kl)];
    if (stufe === 'schwer' && (!n1[2] || !n2[2])) continue;
    const r = kreuz(n1, n2), det = n1[0] * n2[1] - n1[1] * n2[0];
    if (r.every((x) => x === 0) || det === 0 || r.some((x) => Math.abs(x) > 12)) continue;
    const px = zufall(-4, 4), py = zufall(-4, 4);
    const c1 = n1[0] * px + n1[1] * py, c2 = n2[0] * px + n2[1] * py;
    return folge({ text: 'Bestimme die Schnittgerade der Ebenen \\(E_1\\) und \\(E_2\\).', tex: [`E_1\\colon\\ ${ebene(n1, c1)}`, `E_2\\colon\\ ${ebene(n2, c2)}`], schritte: [
      mitVielfachen(zahlSchritt({ id: 'r', titel: 'Richtungsvektor', frage: 'Die Richtung der Schnittgeraden steht senkrecht auf beiden Normalenvektoren: \\(\\vec{u} = \\vec{n}_1 \\times \\vec{n}_2\\).', felder: [{ label: 'u_1 =', soll: r[0] }, { label: 'u_2 =', soll: r[1] }, { label: 'u_3 =', soll: r[2] }], tipps: ['Normalenvektoren ablesen: Zahlen vor \\(x, y, z\\). Dann Kreuzprodukt.', `\\(\\vec{n}_1 = ${vt(n1)}\\), \\(\\vec{n}_2 = ${vt(n2)}\\). Erste Koordinate: \\(u_1 = ${kk(n1[1])} \\cdot ${kk(n2[2])} - ${kk(n1[2])} \\cdot ${kk(n2[1])}\\)`], loesung: `\\(\\vec{u} = ${vt(n1)} \\times ${vt(n2)} = ${vt(r)}\\)`, falsch: ohne([
        { werte: r.map((x) => -x), hinweis: 'Das ist die Gegenrichtung – ein Vielfaches wäre richtig, hier aber bitte \\(\\vec{n}_1 \\times \\vec{n}_2\\).' },
        { werte: [r[0], -r[1], r[2]], hinweis: 'Die mittlere Koordinate hat das falsche Vorzeichen: \\(u_2 = a_3 b_1 - a_1 b_3\\) (mit \\(\\vec{n}_1 = (a_i)\\) und \\(\\vec{n}_2 = (b_i)\\)).' },
        { werte: n1.map((x, i) => x * n2[i]), hinweis: 'Das Kreuzprodukt ist nicht das Produkt der Koordinaten – jede Koordinate ist eine Differenz zweier Produkte.' },
        { werte: n1.map((x, i) => x + n2[i]), hinweis: 'Die Summe der Normalenvektoren steht nicht senkrecht auf beiden – gesucht ist das Kreuzprodukt.' },
        { werte: n1.map((x, i) => x - n2[i]), hinweis: 'Die Differenz der Normalenvektoren steht nicht senkrecht auf beiden – gesucht ist das Kreuzprodukt.' },
      ], r) }), r),
      aufpunkt(stufe, n1, n2, c1, c2, r, [px, py, 0]),
      geradeSchritt([px, py, 0], r),
    ] });
  }
}

// Punkt auf der Schnittgeraden: leicht/mittel mit z = 0, schwer ein beliebiger Punkt
function aufpunkt(stufe, n1, n2, c1, c2, r, A) {
  const [px, py] = A, system = `\\(${ebene([n1[0], n1[1], 0], c1)}\\) und \\(${ebene([n2[0], n2[1], 0], c2)}\\)`;
  if (stufe !== 'schwer') {
    return zahlSchritt({ id: 'p', titel: 'Aufpunkt', frage: 'Setze \\(z = 0\\) in beide Gleichungen und löse das System für \\(x\\) und \\(y\\). Das liefert einen Punkt \\(A(x \\mid y \\mid 0)\\) auf der Schnittgeraden.', felder: [{ label: 'x =', soll: px }, { label: 'y =', soll: py }],
      tipps: ['Zwei Gleichungen mit zwei Unbekannten: Additions- oder Einsetzungsverfahren.', `Das System lautet ${system}. Eliminiere eine Unbekannte.`], loesung: `\\(A(${px} \\mid ${py} \\mid 0)\\)`, falsch: ohne([
        { werte: [py, px], hinweis: '\\(x\\) und \\(y\\) sind vertauscht.' },
        { werte: [c1, c2], hinweis: 'Das sind die rechten Seiten, nicht die Lösung. Löse das System.' },
      ], [px, py]) });
  }
  const s = zahlSchritt({ id: 'p', titel: 'Ein Punkt der Geraden', frage: 'Bestimme irgendeinen Punkt, der in beiden Ebenen liegt.', felder: [{ label: 'x =', soll: px }, { label: 'y =', soll: py }, { label: 'z =', soll: 0 }],
    tipps: ['Lege eine Koordinate fest und löse nach den beiden anderen auf.', `Mit \\(z = 0\\) bleibt: ${system}.`], loesung: `z. B. \\(A(${px} \\mid ${py} \\mid 0)\\). Jeder andere Punkt der Schnittgeraden ist auch richtig.` });
  const alt = s.pruefe;
  s.pruefe = (w) => {
    const v = [w.v0, w.v1, w.v2].map((x) => zahlWert(x));
    if (v.every(Number.isFinite) && aufGerade(v, A, r)) return { ok: true };
    return alt(w);
  };
  return s;
}
const aufGerade = (X, A, r) => { const d = X.map((x, i) => x - A[i]); return kreuz(d, r).every((x) => Math.abs(x) < 0.02); };

// Parametergleichung: jeder Punkt der Geraden und jedes Vielfache von r zählt
function geradeSchritt(A, r) {
  const s = zahlSchritt({ id: 'g', titel: 'Geradengleichung', frage: 'Gib eine Gleichung der Schnittgeraden an: \\(g\\colon\\ \\vec{x} = \\vec{a} + t \\cdot \\vec{u}\\).', felder: [...A.map((x, i) => ({ label: `a_${i + 1} =`, soll: x })), ...r.map((x, i) => ({ label: `u_${i + 1} =`, soll: x }))],
    tipps: ['Du hast schon beides: einen Punkt der Geraden und den Richtungsvektor.', '\\(\\vec{a}\\) ist der Ortsvektor deines Punktes, \\(\\vec{u}\\) der Richtungsvektor aus dem ersten Schritt.'], loesung: `\\(g\\colon\\ \\vec{x} = ${vt(A)} + t \\cdot ${vt(r)}\\)` });
  const alt = s.pruefe;
  s.pruefe = (w) => {
    const v = [0, 1, 2, 3, 4, 5].map((i) => zahlWert(w[`v${i}`]));
    if (!v.every(Number.isFinite)) return alt(w);
    const a = v.slice(0, 3), u = v.slice(3);
    const par = u.some((x) => Math.abs(x) > 1e-9) && kreuz(u, r).every((x) => Math.abs(x) < 0.02);
    if (par && aufGerade(a, A, r)) return { ok: true };
    return { ok: false, hinweis: par ? 'Der Richtungsvektor passt. Der Punkt liegt nicht auf beiden Ebenen.' : 'Der Richtungsvektor muss ein Vielfaches von \\(\\vec{n}_1 \\times \\vec{n}_2\\) sein.' };
  };
  return s;
}

// Parameter so bestimmen, dass die Ebenen identisch bzw. parallel sind
function lageSchwer() {
  let n1;
  do n1 = [nichtNull(-3, 3), nichtNull(-3, 3), nichtNull(-3, 3)]; while (n1.every((x) => Math.abs(x) === 1));
  const k = wahl([2, -2, 3, -3]), c1 = nichtNull(-6, 6), a = k * n1[2], b = k * c1;
  const e2 = `${linear([k * n1[0], k * n1[1]])} + a \\cdot z = b`;
  return folge({ text: 'Die Ebene \\(E_2\\) enthält die Parameter \\(a\\) und \\(b\\).', tex: [`E_1\\colon\\ ${ebene(n1, c1)}`, `E_2\\colon\\ ${e2}`], schritte: [
    zahlSchritt({ id: 'nv', titel: 'Faktor', frage: 'Die Ebenen sollen parallel oder identisch sein. Mit welchem Faktor \\(k\\) gilt dann \\(\\vec n_2 = k \\cdot \\vec n_1\\)?', felder: [{ label: 'k =', soll: k }], tipps: ['Vergleiche die Koeffizienten vor \\(x\\).', `\\(${k * n1[0]} = k \\cdot ${kk(n1[0])}\\)`], loesung: `\\(k = ${k}\\)` }),
    zahlSchritt({ id: 'lage', titel: 'Identisch', frage: 'Für welche \\(a\\) und \\(b\\) sind die Ebenen identisch?', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }], tipps: ['Identisch heißt: Die ganze Gleichung ist das \\(k\\)-fache.', `\\(a = k \\cdot ${kk(n1[2])}\\) und \\(b = k \\cdot ${kk(c1)}\\)`], loesung: `\\(a = ${a},\\ b = ${b}\\)`, falsch: ohne([{ werte: [n1[2], c1], hinweis: 'Auch diese Zahlen müssen mit \\(k\\) multipliziert werden.' }], [a, b]) }),
    auswahlSchritt({ id: 'par', titel: 'Andere rechte Seite', frage: `Was gilt für \\(a = ${a}\\) und \\(b \\neq ${b}\\)?`, optionen: [{ id: 'parallel', text: 'Die Ebenen sind echt parallel.' }, { id: 'schneiden', text: 'Die Ebenen schneiden sich.' }, { id: 'identisch', text: 'Die Ebenen sind identisch.' }], soll: 'parallel', tipps: ['Die Normalenvektoren bleiben Vielfache voneinander.', 'Gleiche Stellung im Raum, aber kein gemeinsamer Punkt.'], loesung: 'Echt parallel: Die Normalenvektoren sind Vielfache, die rechten Seiten passen nicht.' }),
  ] });
}

// Lage zweier Ebenen: parallel, identisch oder schneidend
function lage(stufe) {
  if (stufe === 'schwer') return lageSchwer();
  const kl = stufe === 'leicht' ? 2 : 3;
  const n1 = [nichtNull(-kl, kl), nichtNull(-kl, kl), nichtNull(-kl, kl)], c1 = zufall(-6, 6);
  const typ = wahl(['parallel', 'identisch', 'schneiden', 'schneiden']);
  const k = stufe === 'leicht' ? wahl([2, 3]) : wahl([2, -2, 3, -1]);
  let n2, c2;
  if (typ === 'schneiden') { do n2 = [nichtNull(-kl, kl), nichtNull(-kl, kl), zufall(-kl, kl)]; while (kreuz(n1, n2).every((x) => x === 0)); c2 = zufall(-6, 6); }
  else { n2 = n1.map((v) => v * k); c2 = typ === 'identisch' ? c1 * k : c1 * k + nichtNull(-3, 3); }
  const vielf = typ !== 'schneiden';
  const LAGE = [{ id: 'schneiden', text: 'Sie schneiden sich in einer Geraden.' }, { id: 'parallel', text: 'Sie sind echt parallel.' }, { id: 'identisch', text: 'Sie sind identisch.' }];
  return folge({ text: 'Untersuche die Lage der Ebenen \\(E_1\\) und \\(E_2\\) zueinander.', tex: [`E_1\\colon\\ ${ebene(n1, c1)}`, `E_2\\colon\\ ${ebene(n2, c2)}`], schritte: [
    auswahlSchritt({ id: 'nv', titel: 'Normalenvektoren', frage: 'Sind die Normalenvektoren Vielfache voneinander?', optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: vielf ? 'ja' : 'nein',
      tipps: ['Die Koeffizienten vor \\(x, y, z\\) bilden den Normalenvektor.', 'Gibt es eine Zahl \\(k\\) mit \\(\\vec n_2 = k \\cdot \\vec n_1\\)?'],
      loesung: vielf ? `ja: \\(\\vec n_2 = ${k} \\cdot \\vec n_1\\)` : 'nein – kein gemeinsamer Faktor für alle drei Koordinaten' }),
    auswahlSchritt({ id: 'lage', titel: 'Lage', frage: 'Wie liegen die Ebenen zueinander?', optionen: LAGE, soll: typ,
      tipps: [vielf ? `Multipliziere \\(E_1\\) mit \\(${k}\\) und vergleiche die rechte Seite.` : 'Nicht parallele Normalenvektoren bedeuten: Die Ebenen schneiden sich.'],
      loesung: typ === 'schneiden' ? 'Sie schneiden sich in einer Geraden.' : typ === 'identisch' ? `Identisch: \\(${k} \\cdot (${c1}) = ${c2}\\)` : `Echt parallel: \\(${k} \\cdot (${c1}) = ${c1 * k} \\neq ${c2}\\)` }),
  ] });
}

export const arten = [
  { id: 'schnitt', titel: 'Schnittgerade berechnen' },
  { id: 'lage', titel: 'Lage zweier Ebenen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  return art === 'lage' ? lage(stufe) : schnitt(stufe);
}
