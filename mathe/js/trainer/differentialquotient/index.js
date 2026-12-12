// Trainer: Differentialquotient (h-Methode) – Differenzenquotient vereinfachen, Grenzwert h → 0

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Differentialquotient (h-Methode)';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const fk = (v) => (v === 1 ? '' : v === -1 ? '-' : String(v));
const k = (v) => (v < 0 ? `(${v})` : String(v));

function bild(f, x0) {
  const m = (f(x0 + 1e-6) - f(x0 - 1e-6)) / 2e-6, y0 = f(x0);
  return { funktionen: [{ f, farbe: FARBEN[0] }, { f: (x) => y0 + m * (x - x0), farbe: FARBEN[1] }], punkte: [{ x: x0, y: y0, farbe: '#0f172a', r: 5 }], mitte: { x: x0, y: y0 }, einheiten: { x: 12, y: 12 } };
}

export function neueAufgabe(stufe) {
  const x0 = nichtNull(-3, 3);
  let a = 1, b = 0, c = 0, tex, f, ausg, quo, grenz;
  if (stufe === 'schwer' && Math.random() < 0.5) {
    // f(x) = a x^3: ((x0+h)^3 - x0^3)/h = 3 x0^2 + 3 x0 h + h^2
    a = wahl([1, 1, 2, -1]);
    f = (x) => a * x ** 3; tex = `f(x) = ${fk(a)}x^3`;
    const co = [a * 3 * x0 * x0, a * 3 * x0, a];
    return folge({ text: `Bestimme \\(f'(${x0})\\) mit der h-Methode.`, tex, grafik: bild(f, x0), schritte: [
      zahlSchritt({ id: 'dq', titel: 'Differenzenquotient', frage: `Vereinfache \\(\\frac{f(${x0} + h) - f(${x0})}{h}\\) zu \\(A + B \\cdot h + C \\cdot h^2\\) (Tipp: \\((x_0 + h)^3 = x_0^3 + 3x_0^2h + 3x_0h^2 + h^3\\)).`, felder: [{ label: 'A =', soll: co[0] }, { label: 'B =', soll: co[1] }, { label: 'C =', soll: co[2] }], tipps: ['Dritte Potenz ausmultiplizieren, \\(x_0^3\\) hebt sich weg, dann durch \\(h\\) teilen.'], loesung: `\\(${co[0]} ${vz(co[1])}h ${vz(co[2])}h^2\\)` }),
      zahlSchritt({ id: 'gw', titel: 'Grenzwert', frage: `Was wird aus dem Term für \\(h \\to 0\\)? Das ist \\(f'(${x0})\\).`, felder: [{ label: `f'(${x0}) =`, soll: co[0] }], tipps: ['Alle Summanden mit \\(h\\) gehen gegen \\(0\\).'], loesung: `\\(f'(${x0}) = ${co[0]}\\)` }),
    ] });
  }
  if (stufe === 'leicht') { a = 1; } else { a = wahl([1, 2, 3, -1, -2]); b = zufall(-4, 4); c = zufall(-5, 5); }
  f = (x) => a * x * x + b * x + c;
  tex = `f(x) = ${fk(a)}x^2${b ? ` ${vz(b).replace(/(\d+)/, (m) => (m === '1' ? '' : m))}x` : ''}${c ? ` ${vz(c)}` : ''}`;
  const A = 2 * a * x0 + b;
  return folge({ text: `Bestimme \\(f'(${x0})\\) mit der h-Methode (Differentialquotient).`, tex, grafik: bild(f, x0), schritte: [
    zahlSchritt({ id: 'dq', titel: 'Differenzenquotient', frage: `Vereinfache \\(\\frac{f(${x0} + h) - f(${x0})}{h}\\) zu \\(A + B \\cdot h\\).`, felder: [{ label: 'A =', soll: A }, { label: 'B =', soll: a }], tipps: [`\\(f(${x0} + h) = ${fk(a)}(${x0} + h)^2 ${b ? `${vz(b)}(${x0} + h)` : ''} ${c ? vz(c) : ''}\\) ausmultiplizieren, \\(f(${x0})\\) abziehen, durch \\(h\\) teilen.`], loesung: `\\(${A} ${vz(a)}h\\)` , falsch: [{ werte: [a, A], hinweis: 'A und B sind vertauscht: A ist der Teil ohne h.' }] }),
    zahlSchritt({ id: 'gw', titel: 'Grenzwert', frage: `Berechne \\(f'(${x0}) = \\lim\\limits_{h \\to 0}\\left(A + B h\\right)\\).`, felder: [{ label: `f'(${x0}) =`, soll: A }], tipps: ['Der Summand mit \\(h\\) geht gegen \\(0\\).'], loesung: `\\(f'(${x0}) = ${A}\\)` }),
    ...(stufe !== 'leicht' ? [zahlSchritt({ id: 't', titel: 'Tangente', frage: `Wie lautet die Tangente \\(y = mx + n\\) in \\(x_0 = ${x0}\\)? Gib \\(m\\) und \\(n\\) an.`, felder: [{ label: 'm =', soll: A }, { label: 'n =', soll: f(x0) - A * x0 }], tipps: ['\\(m = f\'(x_0)\\); \\(n\\) aus dem Punkt \\((x_0 \\mid f(x_0))\\).'], loesung: `\\(y = ${A}x ${vz(f(x0) - A * x0)}\\)` })] : []),
  ] });
}
