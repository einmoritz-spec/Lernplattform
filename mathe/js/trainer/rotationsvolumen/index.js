// Trainer: Rotationskörper – Volumen bei Rotation um die x-Achse
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Rotationsvolumen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dez = (v) => String(+v.toFixed(2)).replace('.', '{,}');
// falsche Einzelwerte als Fehlerfälle; Werte, die der richtigen Antwort entsprechen, werden verworfen
const fa = (soll, liste) => liste.filter(([v]) => Number.isFinite(v) && Math.abs(v - soll) > 0.03 + Math.abs(soll) * 2e-4).map(([v, hinweis]) => ({ werte: [v], hinweis }));
const NICHT_QUADRIERT = 'Du hast \\(f(x)\\) selbst integriert. Für das Volumen brauchst du das Quadrat: \\(\\pi \\int \\big(f(x)\\big)^2\\,dx\\).';
const FORMEL = 'V = \\pi \\int_a^b \\big(f(x)\\big)^2\\,dx';
const graf = (f, a, b, ymax) => { const fi = (x) => (x >= a - 1e-9 && x <= b + 1e-9 ? f(x) : NaN); return { funktionen: [{ f, farbe: '#94a3b8', breite: 1.6 }, { f: fi, farbe: FARBEN[0] }, { f: (x) => -fi(x), farbe: FARBEN[0], gestrichelt: true }], polygone: [{ punkte: [[b, f(b)], [b, -f(b)]], farbe: FARBEN[0], fuellen: false, breite: 2 }], flaechen: [{ f, g: (x) => -f(x), a, b, farbe: FARBEN[0] }], mitte: { x: (a + b) / 2, y: 0 }, einheiten: { x: (b - a) * 1.6 + 2, y: ymax * 2.6 + 2 } }; };

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const m = wahl([0.5, 1, 2]), a = zufall(2, 6), v = (m * m * a ** 3) / 3;
    const f = (x) => m * x;
    return folge({ text: `Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse. Es entsteht ein Kegel.`, tex: `f(x) = ${String(m).replace('.', '{,}')}x`, grafik: graf(f, 0, a, m * a), schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrat der Funktion', frage: 'Gib \\(\\big(f(x)\\big)^2 = c \\cdot x^2\\) an: Wie groß ist \\(c\\)?', felder: [{ label: 'c =', soll: m * m }], tipps: [`\\((${String(m).replace('.', '{,}')}x)^2\\)`, `Beim Quadrieren wird jeder Faktor quadriert: \\((a \\cdot x)^2 = a^2 \\cdot x^2\\). Hier ist \\(a = ${String(m).replace('.', '{,}')}\\).`],
        falsch: fa(m * m, [[m, 'Der Faktor vor dem \\(x\\) muss mit quadriert werden: \\((ax)^2 = a^2x^2\\).'], [2 * m, 'Quadrieren heißt mit sich selbst malnehmen, nicht verdoppeln.']]), loesung: `\\(\\big(f(x)\\big)^2 = ${dez(m * m)}x^2\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: `Berechne \\(V = \\pi \\int_0^{${a}} ${dez(m * m)}x^2\\,dx\\). Gib \\(V : \\pi\\) an (2 Nachkommastellen).`, felder: [{ label: 'V : \\pi =', soll: +v.toFixed(2) }], tipps: ['Stammfunktion von \\(x^2\\) ist \\(\\frac{x^3}{3}\\).', `\\(${dez(m * m)} \\cdot \\frac{${a}^3}{3}\\)`],
        falsch: fa(v, [[m * a * a / 2, NICHT_QUADRIERT], [m * m * a ** 3, 'Die Stammfunktion von \\(x^2\\) ist \\(\\frac{x^3}{3}\\): Du musst noch durch 3 teilen.'], [m * m * a * a / 2, 'Die Stammfunktion von \\(x^2\\) ist \\(\\frac{x^3}{3}\\), nicht \\(\\frac{x^2}{2}\\): Exponent erhöhen und durch den neuen Exponenten teilen.'], [v * Math.PI, 'Hier ist nur \\(V : \\pi\\) gefragt – den Faktor \\(\\pi\\) hast du schon mitgerechnet.']]), loesung: `\\(V = \\pi \\cdot ${dez(m * m)} \\cdot \\frac{${a ** 3}}{3} = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)`, tol: 0.011 }),
    ] });
  }
  if (stufe === 'mittel') {
    const k = wahl([1, 2, 4]), a = zufall(2, 6), v = (k * a * a) / 2, f = (x) => Math.sqrt(k * Math.max(x, 0));
    return folge({ text: `Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse.`, tex: `f(x) = \\sqrt{${k === 1 ? '' : k}x}`, grafik: graf(f, 0, a, f(a)), schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrat der Funktion', frage: '\\(\\big(f(x)\\big)^2 = c \\cdot x\\). Wie groß ist \\(c\\)?', felder: [{ label: 'c =', soll: k }], tipps: ['Quadrieren hebt die Wurzel auf.', `Das Quadrat einer Wurzel ist der Term unter der Wurzel: \\((\\sqrt{u})^2 = u\\). Lies \\(c\\) dann direkt ab.`],
        falsch: fa(k, [[k * k, 'Unter der Wurzel steht schon \\(' + (k === 1 ? '' : k) + 'x\\). Die Wurzel verschwindet beim Quadrieren, der Faktor wird nicht noch einmal quadriert.'], [Math.sqrt(k), 'Beim Quadrieren fällt nur die Wurzel weg: \\((\\sqrt{u})^2 = u\\). Der Faktor bleibt, wie er ist.']]), loesung: `\\(\\big(f(x)\\big)^2 = ${k === 1 ? '' : k}x\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Gib \\(V : \\pi\\) an.', felder: [{ label: 'V : \\pi =', soll: v }], falsch: fa(v, [[(2 / 3) * Math.sqrt(k) * a ** 1.5, NICHT_QUADRIERT], [k * a * a, 'Die Stammfunktion von \\(x\\) ist \\(\\frac{x^2}{2}\\): Du musst noch durch 2 teilen.'], [v * Math.PI, 'Hier ist nur \\(V : \\pi\\) gefragt – den Faktor \\(\\pi\\) hast du schon mitgerechnet.']]), tipps: [`\\(${FORMEL}\\)`, `\\(\\int_0^{${a}} ${k === 1 ? '' : k}x\\,dx = ${k === 1 ? '' : k}\\cdot\\frac{${a}^2}{2}\\)`], loesung: `\\(V = \\pi \\cdot \\frac{${k * a * a}}{2} = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Dezimal', frage: 'Wie groß ist das Volumen in VE (2 Nachkommastellen)?', felder: [{ label: 'V \\approx', soll: +(v * Math.PI).toFixed(2) }], tipps: ['Mit \\(\\pi\\) multiplizieren.', `Multipliziere \\(${dez(v)}\\) mit dem \\(\\pi\\) deines Taschenrechners (\\(\\pi \\approx 3{,}14159\\)).`],
        falsch: fa(v * Math.PI, [[v, 'Das ist \\(V : \\pi\\). Für das Volumen in VE musst du noch mit \\(\\pi\\) multiplizieren.'], [v * Math.PI * Math.PI, '\\(\\pi\\) kommt nur einmal vor: Du hast zu oft mit \\(\\pi\\) multipliziert.']]), loesung: `\\(${dez(v)} \\cdot \\pi \\approx ${dez(v * Math.PI)}\\)` }),
    ] });
  }
  const b = zufall(1, 3), a = zufall(1, 4), f = (x) => x + b, v = ((a + b) ** 3 - b ** 3) / 3;
  return folge({ text: `Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse. Es entsteht ein Kegelstumpf.`, tex: `f(x) = x + ${b}`, grafik: graf(f, 0, a, a + b), schritte: [
    zahlSchritt({ id: 'q', titel: 'Quadrat ausmultiplizieren', frage: '\\(\\big(f(x)\\big)^2 = x^2 + px + q\\). Bestimme \\(p\\) und \\(q\\).', felder: [{ label: 'p =', soll: 2 * b }, { label: 'q =', soll: b * b }], tipps: ['1. binomische Formel.', `\\((x + ${b})^2 = x^2 + 2 \\cdot ${b} \\cdot x + ${b}^2\\): Das mittlere Glied wird nicht vergessen.`],
    falsch: [{ werte: [0, b * b], hinweis: 'Das mittlere Glied fehlt: \\((x + b)^2 \\ne x^2 + b^2\\), sondern \\(x^2 + 2bx + b^2\\).' }, { werte: [b, b * b], hinweis: 'Das mittlere Glied ist \\(2 \\cdot b \\cdot x\\) – der Faktor 2 gehört dazu.' }].filter((x) => x.werte[0] !== 2 * b), loesung: `\\((x + ${b})^2 = x^2 + ${2 * b}x + ${b * b}\\)` }),
    zahlSchritt({ id: 's', titel: 'Stammfunktion an der Grenze', frage: `Berechne \\(F(${a})\\) für \\(F(x) = \\frac{x^3}{3} + ${b}x^2 + ${b * b}x\\) (2 Nachkommastellen).`, felder: [{ label: `F(${a}) =`, soll: +(a ** 3 / 3 + b * a * a + b * b * a).toFixed(2) }], tipps: ['\\(F(0) = 0\\), also ist das gleich dem Integral.', `Setze \\(x = ${a}\\) in jeden der drei Summanden ein: \\(\\frac{${a}^3}{3}\\), \\(${b} \\cdot ${a}^2\\) und \\(${b * b} \\cdot ${a}\\), dann addiere.`],
    falsch: fa(a ** 3 / 3 + b * a * a + b * b * a, [[a ** 3 / 3 + b * a * a, 'Der letzte Summand \\(' + b * b + 'x\\) fehlt noch.'], [a ** 3 + b * a * a + b * b * a, 'Der erste Summand ist \\(\\frac{x^3}{3}\\): Vergiss das Teilen durch 3 nicht.']]), loesung: `\\(F(${a}) = ${dez(a ** 3 / 3 + b * a * a + b * b * a)}\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen in VE (2 Nachkommastellen)?', felder: [{ label: 'V \\approx', soll: +(v * Math.PI).toFixed(2) }], tipps: ['\\(V = \\pi \\cdot F(a)\\)', 'Nimm den Wert \\(F(' + a + ')\\) aus dem vorigen Schritt und multipliziere ihn mit \\(\\pi\\) deines Taschenrechners.'],
    falsch: fa(v * Math.PI, [[v, 'Das ist \\(V : \\pi\\). Für das Volumen musst du noch mit \\(\\pi\\) multiplizieren.'], [Math.PI * (a * a / 2 + b * a), NICHT_QUADRIERT], [Math.PI * (a + b) ** 3 / 3, 'Wenn du mit \\(u = x + ' + b + '\\) substituierst, ändern sich auch die Grenzen: Sie laufen von \\(' + b + '\\) bis \\(' + (a + b) + '\\).']]), loesung: `\\(V = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)` }),
  ] });
}
