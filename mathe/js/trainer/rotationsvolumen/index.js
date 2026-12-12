// Trainer: Rotationskörper – Volumen bei Rotation um die x-Achse
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Rotationsvolumen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dez = (v) => String(+v.toFixed(2)).replace('.', '{,}');
const FORMEL = 'V = \\pi \\int_a^b \\big(f(x)\\big)^2\\,dx';
const graf = (f, a, b, ymax) => { const fi = (x) => (x >= a - 1e-9 && x <= b + 1e-9 ? f(x) : NaN); return { funktionen: [{ f, farbe: '#94a3b8', breite: 1.6 }, { f: fi, farbe: FARBEN[0] }, { f: (x) => -fi(x), farbe: FARBEN[0], gestrichelt: true }], polygone: [{ punkte: [[b, f(b)], [b, -f(b)]], farbe: FARBEN[0], fuellen: false, breite: 2 }], flaechen: [{ f, g: (x) => -f(x), a, b, farbe: FARBEN[0] }], mitte: { x: (a + b) / 2, y: 0 }, einheiten: { x: (b - a) * 1.6 + 2, y: ymax * 2.6 + 2 } }; };

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const m = wahl([0.5, 1, 2]), a = zufall(2, 6), v = (m * m * a ** 3) / 3;
    const f = (x) => m * x;
    return folge({ text: `Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse. Es entsteht ein Kegel.`, tex: `f(x) = ${String(m).replace('.', '{,}')}x`, grafik: graf(f, 0, a, m * a), schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrat der Funktion', frage: 'Gib \\(\\big(f(x)\\big)^2 = c \\cdot x^2\\) an: Wie groß ist \\(c\\)?', felder: [{ label: 'c =', soll: m * m }], tipps: [`\\((${String(m).replace('.', '{,}')}x)^2\\)`], loesung: `\\(\\big(f(x)\\big)^2 = ${dez(m * m)}x^2\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: `Berechne \\(V = \\pi \\int_0^{${a}} ${dez(m * m)}x^2\\,dx\\). Gib \\(V : \\pi\\) an (2 Nachkommastellen).`, felder: [{ label: 'V : \\pi =', soll: +v.toFixed(2) }], tipps: ['Stammfunktion von \\(x^2\\) ist \\(\\frac{x^3}{3}\\).', `\\(${dez(m * m)} \\cdot \\frac{${a}^3}{3}\\)`], loesung: `\\(V = \\pi \\cdot ${dez(m * m)} \\cdot \\frac{${a ** 3}}{3} = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)`, tol: 0.011 }),
    ] });
  }
  if (stufe === 'mittel') {
    const k = wahl([1, 2, 4]), a = zufall(2, 6), v = (k * a * a) / 2, f = (x) => Math.sqrt(k * Math.max(x, 0));
    return folge({ text: `Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse.`, tex: `f(x) = \\sqrt{${k === 1 ? '' : k}x}`, grafik: graf(f, 0, a, f(a)), schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrat der Funktion', frage: '\\(\\big(f(x)\\big)^2 = c \\cdot x\\). Wie groß ist \\(c\\)?', felder: [{ label: 'c =', soll: k }], tipps: ['Quadrieren hebt die Wurzel auf.'], loesung: `\\(\\big(f(x)\\big)^2 = ${k === 1 ? '' : k}x\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Gib \\(V : \\pi\\) an.', felder: [{ label: 'V : \\pi =', soll: v }], tipps: [`\\(${FORMEL}\\)`, `\\(\\int_0^{${a}} ${k === 1 ? '' : k}x\\,dx = ${k === 1 ? '' : k}\\cdot\\frac{${a}^2}{2}\\)`], loesung: `\\(V = \\pi \\cdot \\frac{${k * a * a}}{2} = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Dezimal', frage: 'Wie groß ist das Volumen in VE (2 Nachkommastellen)?', felder: [{ label: 'V \\approx', soll: +(v * Math.PI).toFixed(2) }], tipps: ['Mit \\(\\pi\\) multiplizieren.'], loesung: `\\(${dez(v)} \\cdot \\pi \\approx ${dez(v * Math.PI)}\\)` }),
    ] });
  }
  const b = zufall(1, 3), a = zufall(1, 4), f = (x) => x + b, v = ((a + b) ** 3 - b ** 3) / 3;
  return folge({ text: `Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse. Es entsteht ein Kegelstumpf.`, tex: `f(x) = x + ${b}`, grafik: graf(f, 0, a, a + b), schritte: [
    zahlSchritt({ id: 'q', titel: 'Quadrat ausmultiplizieren', frage: '\\(\\big(f(x)\\big)^2 = x^2 + px + q\\). Bestimme \\(p\\) und \\(q\\).', felder: [{ label: 'p =', soll: 2 * b }, { label: 'q =', soll: b * b }], tipps: ['1. binomische Formel.'], loesung: `\\((x + ${b})^2 = x^2 + ${2 * b}x + ${b * b}\\)` }),
    zahlSchritt({ id: 's', titel: 'Stammfunktion an der Grenze', frage: `Berechne \\(F(${a})\\) für \\(F(x) = \\frac{x^3}{3} + ${b}x^2 + ${b * b}x\\) (2 Nachkommastellen).`, felder: [{ label: `F(${a}) =`, soll: +(a ** 3 / 3 + b * a * a + b * b * a).toFixed(2) }], tipps: ['\\(F(0) = 0\\), also ist das gleich dem Integral.'], loesung: `\\(F(${a}) = ${dez(a ** 3 / 3 + b * a * a + b * b * a)}\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen in VE (2 Nachkommastellen)?', felder: [{ label: 'V \\approx', soll: +(v * Math.PI).toFixed(2) }], tipps: ['\\(V = \\pi \\cdot F(a)\\)'], loesung: `\\(V = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)` }),
  ] });
}
