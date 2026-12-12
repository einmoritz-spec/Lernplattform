// Trainer: Lineare Abhängigkeit und Unabhängigkeit von Vektoren (Klasse 10)

import { wahl, zufall, nichtNull, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { gl } from '../lgs2/term.js';

export const titel = 'Lineare Abhängigkeit';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vt = (u) => `\\begin{pmatrix} ${u.map((x) => dezTex(x, 3)).join(' \\\\ ')} \\end{pmatrix}`;
const k = (v) => (v < 0 ? `(${dezTex(v, 3)})` : dezTex(v, 3));
const mal = (s, u) => u.map((x) => s * x);
const add = (u, v) => u.map((x, i) => x + v[i]);
const vec = () => [nichtNull(-4, 4), zufall(-4, 4), zufall(-4, 4)];
const URTEIL = [{ id: 'ab', text: 'linear abhängig' }, { id: 'un', text: 'linear unabhängig' }];
const FARBE = ['#2563eb', '#e11d48', '#0d9488'];

function mitRaum(a, vs, namen, nach = null) {
  const gez = new Set();
  const bild = () => vs.map((v, i) => ({ art: 'vektor', von: [0, 0, 0], v: typeof v === 'function' ? v(gez) : v, farbe: FARBE[i], name: namen[i] })).filter((o) => o.v);
  a.raum = { objekte: bild() };
  a.nachSchritt = (s) => { gez.add(s); return { raum: bild() }; };
  void nach;
  return a;
}

// zwei Vektoren: Vielfache?
function zwei() {
  const a = vec(), kk = wahl([2, 3, -1, -2, -3, ...(a.every((x) => x % 2 === 0) ? [0.5, -0.5] : [])]), abh = Math.random() < 0.5;
  const b = mal(kk, a);
  if (!abh) { const j = wahl([1, 2]); b[j] += nichtNull(-2, 2); }
  const zeilen = a.map((x, i) => `${k(b[i])} = k \\cdot ${k(x)}`);
  return mitRaum(folge({
    text: 'Untersuche, ob die Vektoren linear abhängig (kollinear) sind.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`],
    schritte: [
      zahlSchritt({ id: 'k', titel: 'Faktor aus der ersten Zeile', frage: 'Bestimme \\(k\\) aus der ersten Koordinate von \\(\\vec{b} = k \\cdot \\vec{a}\\).', felder: [{ label: 'k =', soll: b[0] / a[0] }], tol: 1e-6, tipps: [`\\(${zeilen[0]}\\)`], loesung: `\\(k = \\frac{${b[0]}}{${a[0]}} = ${dezTex(b[0] / a[0], 3)}\\)`, falsch: [{ werte: [a[0] / b[0]], hinweis: 'Umgekehrt: \\(b_1 = k \\cdot a_1\\), also \\(k = \\frac{b_1}{a_1}\\).' }] }),
      auswahlSchritt({ id: 'u', titel: 'Entscheidung', frage: 'Passt dieser Faktor in allen Koordinaten?', optionen: URTEIL, soll: abh ? 'ab' : 'un', tipps: ['Prüfe \\(b_2 = k \\cdot a_2\\) und \\(b_3 = k \\cdot a_3\\). Nur wenn alle stimmen, ist \\(\\vec{b}\\) ein Vielfaches von \\(\\vec{a}\\).'],
        loesung: abh ? `\\(\\vec{b} = ${k(kk)} \\cdot \\vec{a}\\) – linear abhängig (parallel).` : 'In mindestens einer Koordinate passt der Faktor nicht – linear unabhängig.' }),
    ],
  }), [a, b], ['a', 'b']);
}

// drei Vektoren: c = r·a + s·b?
function drei(stufe) {
  let a, b, r, s, c;
  do { a = vec(); b = vec(); r = nichtNull(-3, 3); s = nichtNull(-3, 3); c = add(mal(r, a), mal(s, b)); } while (a[0] * b[1] - a[1] * b[0] === 0 || c.some((x) => Math.abs(x) > 9));
  const abh = stufe === 'schwer' || Math.random() < 0.5, t = c[2];
  if (!abh) c[2] += nichtNull(-3, 3);
  const zeile = (i) => gl([a[i], b[i]], ['r', 's'], c[i]);
  const lgs = `\\(\\text{I: } ${zeile(0)}\\),\\quad \\(\\text{II: } ${zeile(1)}\\)`;
  const rsSchritt = zahlSchritt({ id: 'rs', titel: 'Erste zwei Zeilen lösen', frage: 'Setze \\(r \\cdot \\vec{a} + s \\cdot \\vec{b} = \\vec{c}\\) an und löse die ersten beiden Zeilen.', felder: [{ label: 'r =', soll: r }, { label: 's =', soll: s }], tipps: [lgs, 'Eine Variable eliminieren (Additions- oder Einsetzungsverfahren).'], loesung: `\\(r = ${r},\\ s = ${s}\\)` });
  const ctex = stufe === 'schwer' ? [c[0], c[1], 't'] : c;
  const ziel = `\\vec{c} = \\begin{pmatrix} ${ctex.join(' \\\\ ')} \\end{pmatrix}`;
  if (stufe === 'schwer') {
    return mitRaum(folge({
      text: 'Bestimme \\(t\\) so, dass die drei Vektoren linear abhängig sind (in einer Ebene liegen).', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`, ziel],
      schritte: [rsSchritt,
        zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Welchen Wert muss \\(t\\) haben, damit auch die dritte Zeile stimmt?', felder: [{ label: 't =', soll: t }], tipps: [`\\(t = r \\cdot a_3 + s \\cdot b_3 = ${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])}\\)`], loesung: `\\(t = ${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])} = ${t}\\)` }),
        auswahlSchritt({ id: 'u', titel: 'Andere Werte', frage: 'Was gilt für alle anderen Werte von \\(t\\)?', optionen: [{ id: 'un', text: 'Die Vektoren sind linear unabhängig.' }, { id: 'ab', text: 'Die Vektoren sind ebenfalls linear abhängig.' }], soll: 'un', tipps: ['Dann passt die dritte Zeile nicht zu \\(r\\) und \\(s\\).'], loesung: `Für \\(t \\ne ${t}\\) gibt es kein passendes \\(r, s\\) – linear unabhängig.` }),
      ],
    }), [a, b, (g) => (g.has('t') ? [c[0], c[1], t] : null)], ['a', 'b', 'c']);
  }
  return mitRaum(folge({
    text: 'Untersuche, ob die drei Vektoren linear abhängig sind.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`, ziel],
    schritte: [rsSchritt,
      zahlSchritt({ id: 'p', titel: 'Probe in der dritten Zeile', frage: 'Setze \\(r\\) und \\(s\\) in die dritte Zeile ein. Welcher Wert ergibt sich?', felder: [{ label: 'r \\cdot a_3 + s \\cdot b_3 =', soll: t }], tipps: [`\\(${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])}\\)`], loesung: `\\(${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])} = ${t}\\)` }),
      auswahlSchritt({ id: 'u', titel: 'Entscheidung', frage: `Vergleiche mit \\(c_3 = ${c[2]}\\).`, optionen: URTEIL, soll: abh ? 'ab' : 'un', tipps: ['Stimmt die dritte Zeile, ist \\(\\vec{c}\\) eine Linearkombination von \\(\\vec{a}\\) und \\(\\vec{b}\\).'],
        loesung: abh ? `\\(\\vec{c} = ${r}\\vec{a} ${s < 0 ? '-' : '+'} ${Math.abs(s)}\\vec{b}\\) – linear abhängig.` : `\\(${t} \\ne ${c[2]}\\) – kein passendes \\(r, s\\): linear unabhängig.` }),
    ],
  }), [a, b, c], ['a', 'b', 'c']);
}

// zwei Vektoren mit Parameter
function zweiParameter() {
  const a = vec(), kk = wahl([2, 3, -2, -3]), t = kk * a[1];
  return mitRaum(folge({
    text: 'Bestimme \\(t\\) so, dass die Vektoren linear abhängig (parallel) sind.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = \\begin{pmatrix} ${kk * a[0]} \\\\ t \\\\ ${kk * a[2]} \\end{pmatrix}`],
    schritte: [
      zahlSchritt({ id: 'k', titel: 'Faktor', frage: 'Bestimme den Faktor \\(k\\) mit \\(\\vec{b} = k \\cdot \\vec{a}\\) aus der ersten Koordinate.', felder: [{ label: 'k =', soll: kk }], tipps: [`\\(${kk * a[0]} = k \\cdot ${k(a[0])}\\)`], loesung: `\\(k = ${kk}\\)` }),
      zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Wie groß muss \\(t\\) sein?', felder: [{ label: 't =', soll: t }], tipps: [`\\(t = k \\cdot a_2 = ${kk} \\cdot ${k(a[1])}\\)`, 'Prüfe auch die dritte Koordinate.'], loesung: `\\(t = ${kk} \\cdot ${k(a[1])} = ${t}\\)` }),
    ],
  }), [a, (g) => (g.has('t') ? mal(kk, a) : null)], ['a', 'b']);
}

const VORRAT = { leicht: [zwei], mittel: [() => drei('mittel'), zwei], schwer: [() => drei('schwer'), zweiParameter] };
export const neueAufgabe = (stufe) => wahl(VORRAT[stufe] || VORRAT.mittel)();
