// Trainer: Vektorprodukt – Berechnung, Probe, Flächen und Spatvolumen

import { wahl, zufall, nichtNull, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Vektorprodukt';
export const stufen = ['leicht', 'mittel', 'schwer'];

const kreuz = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const skalar = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;
const k = (v) => (v < 0 ? `(${v})` : `${v}`);
const vec = () => [zufall(-3, 4), zufall(-3, 4), zufall(-3, 4)];
const wurzel = (q) => {
  let a = 1, b = q;
  for (let f = Math.floor(Math.sqrt(q)); f > 1; f--) if (q % (f * f) === 0) { a = f; b = q / (f * f); break; }
  return b === 1 ? `${a}` : `${a > 1 ? a : ''}\\sqrt{${b}}`;
};
const FARBE = { a: '#2563eb', b: '#e11d48', c: '#0d9488', n: '#d97706' };

function nSchritt(a, b, n) {
  const zeile = (i, j) => `${k(a[i])} \\cdot ${k(b[j])} - ${k(a[j])} \\cdot ${k(b[i])}`;
  return zahlSchritt({
    id: 'n', titel: 'Vektorprodukt', frage: 'Berechne \\(\\vec{n} = \\vec{a} \\times \\vec{b}\\).',
    felder: [{ label: 'n_1 =', soll: n[0] }, { label: 'n_2 =', soll: n[1] }, { label: 'n_3 =', soll: n[2] }],
    tipps: ['\\(\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2b_3 - a_3b_2 \\\\ a_3b_1 - a_1b_3 \\\\ a_1b_2 - a_2b_1 \\end{pmatrix}\\)', 'Merkhilfe: Für \\(n_1\\) die erste Zeile abdecken und „über Kreuz“ rechnen, für \\(n_2\\) die zweite (mit vertauschter Reihenfolge) usw.'],
    loesung: `\\(\\vec{n} = \\begin{pmatrix} ${zeile(1, 2)} \\\\ ${zeile(2, 0)} \\\\ ${zeile(0, 1)} \\end{pmatrix} = ${vt(n)}\\)`,
    falsch: [{ werte: n.map((x) => -x), hinweis: 'Das ist \\(\\vec{b} \\times \\vec{a}\\) – die Reihenfolge vertauscht das Vorzeichen.' }],
  });
}

function mitRaum(a, objekte) {
  const gez = new Set(), bild = () => objekte.filter((o) => !o.nach || gez.has(o.nach)).map(({ nach, ...o }) => o);
  a.raum = { objekte: bild() };
  a.nachSchritt = (s) => { gez.add(s); return { raum: bild() }; };
  return a;
}
const pfeil = (v, name, nach) => ({ art: 'vektor', von: [0, 0, 0], v, farbe: FARBE[name], name, nach });
const kurz = (n) => { const l = Math.hypot(...n) || 1; return n.map((x) => (x * 3.5) / l); };

function paar() {
  let a, b, n;
  do { a = vec(); b = vec(); n = kreuz(a, b); } while (n.every((x) => x === 0) || n.some((x) => Math.abs(x) > 20));
  return { a, b, n };
}

function leicht() {
  const { a, b, n } = paar();
  return mitRaum(folge({
    text: 'Gegeben sind zwei Vektoren.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`],
    schritte: [nSchritt(a, b, n),
      zahlSchritt({ id: 'p', titel: 'Probe', frage: 'Prüfe mit dem Skalarprodukt, dass \\(\\vec{n}\\) senkrecht auf beiden Vektoren steht.', felder: [{ label: '\\vec{a} \\cdot \\vec{n} =', soll: 0 }, { label: '\\vec{b} \\cdot \\vec{n} =', soll: 0 }], tipps: ['\\(\\vec{a} \\cdot \\vec{n} = a_1n_1 + a_2n_2 + a_3n_3\\)'], loesung: `\\(${a.map((x, i) => `${k(x)} \\cdot ${k(n[i])}`).join(' + ')} = 0\\) und ebenso für \\(\\vec{b}\\) – beide Skalarprodukte sind 0.` }),
    ],
  }), [pfeil(a, 'a'), pfeil(b, 'b'), pfeil(kurz(n), 'n', 'n')]);
}

function mittel() {
  const { a, b, n } = paar(), q = skalar(n, n), l = Math.sqrt(q);
  return mitRaum(folge({
    text: 'Die Vektoren \\(\\vec{a}\\) und \\(\\vec{b}\\) spannen ein Parallelogramm auf. Ergebnisse auf zwei Nachkommastellen (oder exakt).', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`],
    schritte: [nSchritt(a, b, n),
      zahlSchritt({ id: 'P', titel: 'Parallelogramm', frage: 'Wie groß ist der Flächeninhalt des Parallelogramms?', felder: [{ label: 'A_P =', soll: l }], tipps: ['\\(A_P = |\\vec{a} \\times \\vec{b}|\\)', `\\(\\sqrt{${n.map((x) => (x < 0 ? `(${x})^2` : `${x}^2`)).join(' + ')}}\\)`], loesung: `\\(A_P = \\sqrt{${q}} = ${wurzel(q)} \\approx ${dezTex(l, 2)}\\)`, falsch: [{ werte: [q], hinweis: 'Noch die Wurzel ziehen.' }] }),
      zahlSchritt({ id: 'D', titel: 'Dreieck', frage: 'Wie groß ist der Flächeninhalt des Dreiecks, das \\(\\vec{a}\\) und \\(\\vec{b}\\) aufspannen?', felder: [{ label: 'A_D =', soll: l / 2 }], tipps: ['Das Dreieck ist das halbe Parallelogramm.'], loesung: `\\(A_D = \\frac{1}{2}|\\vec{a} \\times \\vec{b}| \\approx ${dezTex(l / 2, 2)}\\)`, falsch: [{ werte: [l], hinweis: 'Das ist das Parallelogramm – das Dreieck ist halb so groß.' }] }),
    ],
  }), [{ art: 'dreieck', ecken: [[0, 0, 0], a, b], farbe: '#7c3aed', nach: 'D' }, pfeil(a, 'a'), pfeil(b, 'b'), pfeil(kurz(n), 'n', 'n')]);
}

function schwer() {
  let a, b, c, n, s;
  do { ({ a, b, n } = paar()); c = vec(); s = skalar(n, c); } while (s === 0 || Math.abs(s) > 60);
  const V = Math.abs(s), pyr = wahl([true, false]);
  return mitRaum(folge({
    text: `Die Vektoren \\(\\vec{a}\\), \\(\\vec{b}\\), \\(\\vec{c}\\) spannen einen Spat (Parallelepiped) auf.`, tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`, `\\vec{c} = ${vt(c)}`],
    schritte: [nSchritt(a, b, n),
      zahlSchritt({ id: 's', titel: 'Spatprodukt', frage: 'Berechne das Spatprodukt \\((\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}\\).', felder: [{ label: '(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c} =', soll: s }], tipps: ['Skalarprodukt von \\(\\vec{n}\\) mit \\(\\vec{c}\\).'], loesung: `\\(${n.map((x, i) => `${k(x)} \\cdot ${k(c[i])}`).join(' + ')} = ${s}\\)` }),
      zahlSchritt({ id: 'V', titel: 'Volumen', frage: pyr ? 'Wie groß ist das Volumen der dreiseitigen Pyramide (Tetraeder), die von den drei Vektoren aufgespannt wird?' : 'Wie groß ist das Volumen des Spats?', felder: [{ label: 'V =', soll: pyr ? V / 6 : V }],
        tipps: [pyr ? '\\(V = \\frac{1}{6}|(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}|\\)' : '\\(V = |(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}|\\) – der Betrag, ein Volumen ist nie negativ.'], loesung: pyr ? `\\(V = \\frac{1}{6} \\cdot ${V} ${Number.isInteger(V / 6) ? '=' : '\\approx'} ${dezTex(V / 6, 2)}\\)` : `\\(V = |${s}| = ${V}\\)`,
        falsch: pyr ? [{ werte: [V], hinweis: 'Das ist der ganze Spat – die Pyramide hat ein Sechstel davon.' }, { werte: [V / 3], hinweis: 'Für die dreiseitige Pyramide: ein Sechstel des Spats (halbe Grundfläche, mal ein Drittel).' }] : [{ werte: [s], hinweis: 'Ein Volumen ist nie negativ – den Betrag nehmen.' }] }),
    ],
  }), [pfeil(a, 'a'), pfeil(b, 'b'), pfeil(c, 'c'), pfeil(kurz(n), 'n', 'n')]);
}

export const neueAufgabe = (stufe) => (stufe === 'leicht' ? leicht() : stufe === 'schwer' ? schwer() : mittel());
void nichtNull;
