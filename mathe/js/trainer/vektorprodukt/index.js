// Trainer: Vektorprodukt – Berechnung, Probe, Flächen und Spatvolumen

import { wahl, zufall, nichtNull, dezTex, artZweig } from '../gemeinsam.js';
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
const fa = (soll, v, hinweis) => (Math.abs(v - soll) > 0.02 ? [{ werte: [v], hinweis }] : []);
const nullSchritt = (s, hinweis) => { const p = s.pruefe; s.pruefe = (w) => { const r = p(w); return r.ok ? r : { ok: false, hinweis }; }; return s; };
const FARBE = { a: '#2563eb', b: '#e11d48', c: '#0d9488', n: '#d97706' };

function nSchritt(a, b, n) {
  const zeile = (i, j) => `${k(a[i])} \\cdot ${k(b[j])} - ${k(a[j])} \\cdot ${k(b[i])}`;
  return zahlSchritt({
    id: 'n', titel: 'Vektorprodukt', frage: 'Berechne \\(\\vec{n} = \\vec{a} \\times \\vec{b}\\).',
    felder: [{ label: 'n_1 =', soll: n[0] }, { label: 'n_2 =', soll: n[1] }, { label: 'n_3 =', soll: n[2] }],
    tipps: ['\\(\\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2b_3 - a_3b_2 \\\\ a_3b_1 - a_1b_3 \\\\ a_1b_2 - a_2b_1 \\end{pmatrix}\\)', 'Merkhilfe: Für \\(n_1\\) die erste Zeile abdecken und „über Kreuz“ rechnen, für \\(n_2\\) die zweite (mit vertauschter Reihenfolge) usw.', `Erste Koordinate: \\(n_1 = ${zeile(1, 2)}\\). Die weiteren folgen zyklisch (2, 3, 1).`],
    loesung: `\\(\\vec{n} = \\begin{pmatrix} ${zeile(1, 2)} \\\\ ${zeile(2, 0)} \\\\ ${zeile(0, 1)} \\end{pmatrix} = ${vt(n)}\\)`,
    falsch: [{ werte: n.map((x) => -x), hinweis: 'Das ist \\(\\vec{b} \\times \\vec{a}\\) – die Reihenfolge vertauscht das Vorzeichen.' },
      ...(n[1] !== 0 ? [{ werte: [n[0], -n[1], n[2]], hinweis: 'Die mittlere Koordinate stimmt im Vorzeichen nicht: Es ist \\(n_2 = a_3b_1 - a_1b_3\\) – die Reihenfolge ist gegenüber \\(n_1\\) und \\(n_3\\) vertauscht.' }] : []),
      ...(a.map((x, i) => x * b[i]).some((x, i) => x !== n[i]) ? [{ werte: a.map((x, i) => x * b[i]), hinweis: 'Das ist das koordinatenweise Produkt. Das Vektorprodukt wird „über Kreuz“ gebildet, z. B. \\(n_1 = a_2b_3 - a_3b_2\\).' }] : [])],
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
      nullSchritt(zahlSchritt({ id: 'p', titel: 'Probe', frage: 'Prüfe mit dem Skalarprodukt, dass \\(\\vec{n}\\) senkrecht auf beiden Vektoren steht.', felder: [{ label: '\\vec{a} \\cdot \\vec{n} =', soll: 0 }, { label: '\\vec{b} \\cdot \\vec{n} =', soll: 0 }], tipps: ['\\(\\vec{a} \\cdot \\vec{n} = a_1n_1 + a_2n_2 + a_3n_3\\)', `Setze ein: \\(${a.map((x, i) => `${k(x)} \\cdot ${k(n[i])}`).join(' + ')}\\). Rechne dann genauso mit \\(\\vec{b}\\).`], loesung: `\\(${a.map((x, i) => `${k(x)} \\cdot ${k(n[i])}`).join(' + ')} = 0\\) und ebenso für \\(\\vec{b}\\) – beide Skalarprodukte sind 0.` }), 'Beim Vektorprodukt muss jeweils \\(0\\) herauskommen, denn \\(\\vec{n}\\) steht senkrecht auf beiden Vektoren. Rechne das Skalarprodukt noch einmal nach (Vorzeichen!) – oder prüfe \\(\\vec{n}\\) aus dem ersten Schritt.'),
    ],
  }), [pfeil(a, 'a'), pfeil(b, 'b'), pfeil(kurz(n), 'n', 'n')]);
}

function mittel() {
  const { a, b, n } = paar(), q = skalar(n, n), l = Math.sqrt(q);
  return mitRaum(folge({
    text: 'Die Vektoren \\(\\vec{a}\\) und \\(\\vec{b}\\) spannen ein Parallelogramm auf. Ergebnisse auf zwei Nachkommastellen (oder exakt).', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`],
    schritte: [nSchritt(a, b, n),
      zahlSchritt({ id: 'P', titel: 'Parallelogramm', frage: 'Wie groß ist der Flächeninhalt des Parallelogramms?', felder: [{ label: 'A_P =', soll: l }], tipps: ['\\(A_P = |\\vec{a} \\times \\vec{b}|\\)', `\\(\\sqrt{${n.map((x) => (x < 0 ? `(${x})^2` : `${x}^2`)).join(' + ')}}\\)`], loesung: `\\(A_P = \\sqrt{${q}} = ${wurzel(q)} \\approx ${dezTex(l, 2)}\\)`, falsch: [{ werte: [q], hinweis: 'Noch die Wurzel ziehen.' }, ...fa(l, Math.hypot(...a) * Math.hypot(...b), 'Das ist \\(|\\vec{a}| \\cdot |\\vec{b}|\\) – das wäre die Fläche nur bei einem rechten Winkel. Allgemein gilt \\(A_P = |\\vec{a} \\times \\vec{b}|\\) (mit \\(\\sin\\)).'), ...fa(l, n.reduce((s, x) => s + Math.abs(x), 0), 'Der Betrag eines Vektors ist keine Summe der Koordinaten: jede Koordinate quadrieren, addieren, dann die Wurzel ziehen.')] }),
      zahlSchritt({ id: 'D', titel: 'Dreieck', frage: 'Wie groß ist der Flächeninhalt des Dreiecks, das \\(\\vec{a}\\) und \\(\\vec{b}\\) aufspannen?', felder: [{ label: 'A_D =', soll: l / 2 }], tipps: ['Das Dreieck ist das halbe Parallelogramm.', `\\(A_D = \\frac{1}{2} \\cdot \\sqrt{${q}}\\) – erst die Wurzel ziehen, dann halbieren.`], loesung: `\\(A_D = \\frac{1}{2}|\\vec{a} \\times \\vec{b}| \\approx ${dezTex(l / 2, 2)}\\)`, falsch: [{ werte: [l], hinweis: 'Das ist das Parallelogramm – das Dreieck ist halb so groß.' }, ...fa(l / 2, q / 2, 'Du hast halbiert, aber die Wurzel vergessen: \\(A_D = \\frac{1}{2}\\sqrt{n_1^2 + n_2^2 + n_3^2}\\).')] }),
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
      zahlSchritt({ id: 's', titel: 'Spatprodukt', frage: 'Berechne das Spatprodukt \\((\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}\\).', felder: [{ label: '(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c} =', soll: s }], tipps: ['Skalarprodukt von \\(\\vec{n}\\) mit \\(\\vec{c}\\).', `Setze ein: \\(${n.map((x, i) => `${k(x)} \\cdot ${k(c[i])}`).join(' + ')}\\). Das Ergebnis ist eine Zahl und darf negativ sein.`], loesung: `\\(${n.map((x, i) => `${k(x)} \\cdot ${k(c[i])}`).join(' + ')} = ${s}\\)`, falsch: [...fa(s, Math.abs(s), 'Das Spatprodukt kann negativ sein – den Betrag nimmst du erst beim Volumen.')] }),
      zahlSchritt({ id: 'V', titel: 'Volumen', frage: pyr ? 'Wie groß ist das Volumen der dreiseitigen Pyramide (Tetraeder), die von den drei Vektoren aufgespannt wird?' : 'Wie groß ist das Volumen des Spats?', felder: [{ label: 'V =', soll: pyr ? V / 6 : V }],
        tipps: pyr ? ['\\(V = \\frac{1}{6}|(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}|\\)', `Nimm das Spatprodukt aus dem letzten Schritt (\\(${s}\\)), bilde den Betrag und teile durch 6.`] : ['\\(V = |(\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}|\\) – der Betrag, ein Volumen ist nie negativ.', 'Das Volumen ist der Betrag des Spatprodukts aus dem letzten Schritt – hier ist nichts mehr zu teilen.'], loesung: pyr ? `\\(V = \\frac{1}{6} \\cdot ${V} ${Number.isInteger(V / 6) ? '=' : '\\approx'} ${dezTex(V / 6, 2)}\\)` : `\\(V = |${s}| = ${V}\\)`,
        falsch: pyr ? [{ werte: [V], hinweis: 'Das ist der ganze Spat – die Pyramide hat ein Sechstel davon.' }, { werte: [V / 3], hinweis: 'Für die dreiseitige Pyramide: ein Sechstel des Spats (halbe Grundfläche, mal ein Drittel).' }, ...fa(V / 6, V / 2, 'Das ist nur die halbe Grundfläche. Bei der Pyramide kommt der Faktor \\(\\frac{1}{3}\\) dazu: insgesamt \\(\\frac{1}{6}\\).')] : [...fa(V, s, 'Ein Volumen ist nie negativ – den Betrag nehmen.'), ...fa(V, V / 6, 'Das wäre das Volumen der dreiseitigen Pyramide. Gefragt ist der ganze Spat.')] }),
    ],
  }), [pfeil(a, 'a'), pfeil(b, 'b'), pfeil(c, 'c'), pfeil(kurz(n), 'n', 'n')]);
}

export const arten = [
  { id: 'kreuz', titel: 'Vektorprodukt berechnen' },
  { id: 'parallelogramm', titel: 'Parallelogramm' },
  { id: 'spat', titel: 'Spatvolumen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { kreuz: 'leicht', parallelogramm: 'mittel', spat: 'schwer' }, stufe));
  return stufe === 'leicht' ? leicht() : stufe === 'schwer' ? schwer() : mittel();
}
void nichtNull;
