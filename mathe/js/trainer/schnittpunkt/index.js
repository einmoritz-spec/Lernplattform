// Trainer: Schnittpunkt zweier Geraden
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { schnittAufgabe, gTex } from '../lineare-funktionen/index.js';

export const titel = 'Schnittpunkt zweier Geraden';
export const stufen = ['leicht', 'mittel', 'schwer'];

export const arten = [
  { id: 'berechnen', titel: 'Schnittpunkt berechnen' },
  { id: 'sonderfall', titel: 'Parallel oder identisch?' },
];

const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const B = (z, n = 1) => new Bruch(z, n);
const rhs = (m, n) => gTex(m, n).replace('f(x) = ', '');
const kl = (v) => (v < 0 ? `(${v})` : String(v));
// a·x + b·y = c
const impl = (a, b, c) => `${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`;

function zeichne(a, geraden, letzte, punkt) {
  const bild = (da) => ({ funktionen: da ? geraden.map(([m, n], i) => ({ f: (x) => m * x + n, farbe: FARBEN[i] })) : [], punkte: da && punkt ? [{ ...punkt, farbe: FARBEN[5], label: 'S' }] : [] });
  a.grafik = { ...bild(false), mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 16 } };
  a.nachSchritt = (sid) => bild(sid === letzte);
  return a;
}

// schwer: eine Gerade steht in der Form ax + by = c
function implizit() {
  const xs = nichtNull(-4, 4), ys = zufall(-4, 4);
  let m1, m2;
  do { m1 = nichtNull(-3, 3); m2 = nichtNull(-3, 3); } while (m1 === m2);
  const b = wahl([2, 3, -2]), a = -m1 * b, n1 = ys - m1 * xs, c = b * n1, n2 = ys - m2 * xs;
  return zeichne(folge({ text: 'Berechne den Schnittpunkt der Geraden \\(g\\) und \\(h\\).', tex: [`g:\\ ${impl(a, b, c)}`, `h:\\ y = ${rhs(B(m2), B(n2))}`], schritte: [
    zs({ id: 'u', titel: 'g umstellen', frage: 'Stelle \\(g\\) nach \\(y\\) um: \\(y = mx + n\\).', felder: [{ label: 'm =', soll: m1 }, { label: 'n =', soll: n1 }], tipps: [`Erst \\(x\\)-Glied auf die rechte Seite, dann durch \\(${b}\\) teilen.`], loesung: `\\(y = ${rhs(B(m1), B(n1))}\\)` }),
    zs({ id: 'x', titel: 'Gleichsetzen', frage: 'Setze beide Terme gleich und löse nach \\(x\\).', felder: [{ label: 'x =', soll: xs }], tipps: [`\\(${rhs(B(m1), B(n1))} = ${rhs(B(m2), B(n2))}\\)`], loesung: `\\(x = ${xs}\\)` }),
    zs({ id: 'y', titel: 'y-Koordinate', frage: 'Bestimme \\(y\\).', felder: [{ label: 'y =', soll: ys }], tipps: [`Setze \\(x = ${xs}\\) in \\(h\\) ein.`], loesung: `\\(y = ${ys}\\), also \\(S(${xs} \\mid ${ys})\\)` }),
  ] }), [[m1, n1], [m2, n2]], 'y', { x: xs, y: ys });
}

const LAGEN = [{ id: 's', text: 'genau ein Schnittpunkt' }, { id: 'p', text: 'parallel, kein Schnittpunkt' }, { id: 'i', text: 'identisch, unendlich viele gemeinsame Punkte' }];

function sonderfall(stufe) {
  if (stufe !== 'schwer') {
    const fall = stufe === 'leicht' ? wahl(['s', 'p']) : wahl(['p', 'i', 'i', 's', 'p']);
    const m1 = nichtNull(-4, 4), n1 = nichtNull(-5, 5);
    let m2 = m1, n2 = n1;
    if (fall === 's') { do m2 = nichtNull(-4, 4); while (m2 === m1); n2 = stufe === 'leicht' ? zufall(-5, 5) : n1; }
    if (fall === 'p') do n2 = zufall(-6, 6); while (n2 === n1);
    const wahlSchritt = auswahlSchritt({ id: 'l', titel: 'Lage der Geraden', frage: 'Wie liegen die Geraden zueinander?', optionen: stufe === 'leicht' ? LAGEN.slice(0, 2) : LAGEN, soll: fall, tipps: ['Vergleiche zuerst die Steigungen, dann die y-Achsenabschnitte.'], loesung: { s: 'Verschiedene Steigungen: genau ein Schnittpunkt.', p: 'Gleiche Steigung, verschiedene Achsenabschnitte: parallel.', i: 'Gleiche Steigung und gleicher Achsenabschnitt: identisch.' }[fall] });
    if (stufe === 'leicht') {
      return zeichne(folge({ text: 'Haben die beiden Geraden einen Schnittpunkt?', tex: [gTex(B(m1), B(n1), 'f'), gTex(B(m2), B(n2), 'g')], schritte: [
        zs({ id: 'm', titel: 'Steigungen', frage: 'Lies beide Steigungen ab.', felder: [{ label: 'm_f =', soll: m1 }, { label: 'm_g =', soll: m2 }], tipps: ['Die Steigung ist die Zahl vor \\(x\\).'], loesung: `\\(m_f = ${m1}\\), \\(m_g = ${m2}\\)` }),
        wahlSchritt,
      ] }), [[m1, n1], [m2, n2]], 'l');
    }
    const b = wahl([2, 3, -2, -1]);
    return zeichne(folge({ text: 'Untersuche die Lage der beiden Geraden.', tex: [`g:\\ y = ${rhs(B(m1), B(n1))}`, `h:\\ ${impl(-m2 * b, b, n2 * b)}`], schritte: [
      zs({ id: 'u', titel: 'h umstellen', frage: 'Stelle \\(h\\) nach \\(y\\) um: \\(y = mx + n\\).', felder: [{ label: 'm =', soll: m2 }, { label: 'n =', soll: n2 }], tipps: [`Erst das \\(x\\)-Glied auf die rechte Seite, dann durch \\(${b}\\) teilen.`], loesung: `\\(y = ${rhs(B(m2), B(n2))}\\)` }),
      wahlSchritt,
    ] }), [[m1, n1], [m2, n2]], 'l');
  }
  // schwer: Parameter
  const m = nichtNull(-4, 4), k = wahl([2, 3]), n = nichtNull(-5, 5), xs = nichtNull(-3, 3), m2 = m + wahl([-2, -1, 1, 2].filter((d) => m + d !== 0));
  return folge({ text: `Gegeben sind \\(f(x) = ${rhs(B(m), B(n))}\\) und \\(g(x) = a x + b\\).`, tex: null, schritte: [
    zs({ id: 'a', titel: 'Parallel', frage: 'Für welches \\(a\\) verläuft \\(g\\) parallel zu \\(f\\) (oder fällt mit \\(f\\) zusammen)?', felder: [{ label: 'a =', soll: m }], tipps: ['Die Steigungen müssen gleich sein.'], loesung: `\\(a = ${m}\\)` }),
    zs({ id: 'b', titel: 'Identisch', frage: `Nun sei \\(g(x) = a x + \\frac{b}{${k}}\\) mit diesem \\(a\\). Für welches \\(b\\) sind \\(f\\) und \\(g\\) identisch?`, felder: [{ label: 'b =', soll: n * k }], tipps: ['Auch die y-Achsenabschnitte müssen gleich sein.', `\\(\\frac{b}{${k}} = ${n}\\)`], loesung: `\\(\\frac{b}{${k}} = ${n} \\Rightarrow b = ${n * k}\\)` }),
    zs({ id: 's', titel: 'Schnittstelle vorgegeben', frage: `Jetzt ist \\(g(x) = ${m2 === 1 ? '' : m2 === -1 ? '-' : m2}x + b\\). Für welches \\(b\\) schneiden sich \\(f\\) und \\(g\\) an der Stelle \\(x = ${xs}\\)?`, felder: [{ label: 'b =', soll: n + (m - m2) * xs }], tipps: [`An der Schnittstelle gilt \\(f(${xs}) = g(${xs})\\).`, `\\(f(${xs}) = ${m * xs + n}\\)`], loesung: `\\(${m * xs + n} = ${m2} \\cdot ${kl(xs)} + b \\Rightarrow b = ${m * xs + n - m2 * xs}\\)` }),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'sonderfall') return sonderfall(stufe);
  if (art === 'berechnen' && stufe === 'schwer') {
    if (Math.random() < 0.5) return implizit();
    let a; do a = schnittAufgabe('schwer'); while (a.werte.parallel);
    return a;
  }
  return schnittAufgabe(stufe);
}
