// Trainer: Rotationskörper – Volumen bei Rotation um die x-Achse
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Rotationsvolumen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dez = (v) => String(+v.toFixed(2)).replace('.', '{,}');
const gl = (v) => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? '=' : '\\approx');
const tz = (v) => String(v).replace('.', '{,}');
const vzs = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
// falsche Einzelwerte als Fehlerfälle; Werte, die der richtigen Antwort entsprechen, werden verworfen
const fa = (soll, liste) => liste.filter(([v]) => Number.isFinite(v) && Math.abs(v - soll) > 0.03 + Math.abs(soll) * 2e-4).map(([v, hinweis]) => ({ werte: [v], hinweis }));
const NICHT_QUADRIERT = 'Du hast \\(f(x)\\) selbst integriert. Für das Volumen brauchst du das Quadrat: \\(\\pi \\int \\big(f(x)\\big)^2\\,dx\\).';
const FORMEL = 'V = \\pi \\int_a^b \\big(f(x)\\big)^2\\,dx';
const graf = (f, a, b, ymax) => { const fi = (x) => (x >= a - 1e-9 && x <= b + 1e-9 ? f(x) : NaN); return { funktionen: [{ f, farbe: '#94a3b8', breite: 1.6 }, { f: fi, farbe: FARBEN[0] }, { f: (x) => -fi(x), farbe: FARBEN[0], gestrichelt: true }], polygone: [{ punkte: [[b, f(b)], [b, -f(b)]], farbe: FARBEN[0], fuellen: false, breite: 2 }], flaechen: [{ f, g: (x) => -f(x), a, b, farbe: FARBEN[0] }], mitte: { x: (a + b) / 2, y: 0 }, einheiten: { x: (b - a) * 1.6 + 2, y: ymax * 2.6 + 2 } }; };

export const arten = [
  { id: 'grundkoerper', titel: 'Kegel und Zylinder' },
  { id: 'wurzel', titel: 'Wurzelfunktion' },
  { id: 'kegelstumpf', titel: 'Kegelstumpf' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { grundkoerper: 'leicht', wurzel: 'mittel', kegelstumpf: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const variante = wahl(['kegel', 'kegel', 'kegel', 'zylinder', 'zylinder']);
    if (variante === 'zylinder') {
      const r = zufall(1, 5), a = zufall(2, 7), f = () => r, v = r * r * a;
      return folge({ text: wahl([`Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse. Es entsteht ein Zylinder.`, `Die Fläche zwischen dem Graphen von \\(f\\) und der x-Achse über \\([0;\\ ${a}]\\) rotiert um die x-Achse. Es entsteht ein Zylinder.`]), tex: `f(x) = ${r}`, grafik: graf(f, 0, a, r), schritte: [
        zahlSchritt({ id: 'q', titel: 'Quadrat der Funktion', frage: 'Gib \\(\\big(f(x)\\big)^2 = c\\) an: Wie groß ist \\(c\\)?', felder: [{ label: 'c =', soll: r * r }], tipps: [`\\(f(x) = ${r}\\) ist konstant.`, `Quadriere die Zahl: \\(${r}^2\\).`],
          falsch: fa(r * r, [[r, 'Für das Volumen brauchst du das Quadrat von \\(f(x)\\): \\(c = f(x)^2\\), nicht \\(f(x)\\) selbst.'], [2 * r, 'Quadrieren heißt mit sich selbst malnehmen, nicht verdoppeln.']]), loesung: `\\(\\big(f(x)\\big)^2 = ${r * r}\\)` }),
        zahlSchritt({ id: 'v', titel: 'Volumen', frage: `Berechne \\(V = \\pi \\int_0^{${a}} ${r * r}\\,dx\\). Gib \\(V : \\pi\\) an.`, felder: [{ label: 'V : \\pi =', soll: v }], tipps: ['Stammfunktion einer Konstanten \\(c\\) ist \\(c \\cdot x\\).', `\\(${r * r} \\cdot ${a}\\)`],
          falsch: fa(v, [[r * a, NICHT_QUADRIERT], [r * r * a * a / 2, 'Eine Konstante wird zu \\(c \\cdot x\\) integriert, nicht zu \\(c \\cdot \\frac{x^2}{2}\\).'], [v * Math.PI, 'Hier ist nur \\(V : \\pi\\) gefragt – den Faktor \\(\\pi\\) hast du schon mitgerechnet.']]), loesung: `\\(V = \\pi \\cdot ${r * r === 1 ? "" : `${r * r} \\cdot `}${a} = ${v}\\pi \\approx ${dez(v * Math.PI)}\\)` }),
      ] });
    }
    const m = wahl([0.5, 1, 1.5, 2, 3]), a = zufall(2, 8), v = (m * m * a ** 3) / 3;
    const f = (x) => m * x, mt = m === 1 ? '' : tz(m), cq = m * m === 1 ? '' : dez(m * m), cm = m * m === 1 ? '' : `${dez(m * m)} \\cdot `;
    return folge({ text: wahl([`Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse. Es entsteht ein Kegel.`, `Die Fläche zwischen dem Graphen von \\(f\\) und der x-Achse über \\([0;\\ ${a}]\\) rotiert um die x-Achse. Es entsteht ein Kegel.`]), tex: `f(x) = ${mt}x`, grafik: graf(f, 0, a, m * a), schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrat der Funktion', frage: 'Gib \\(\\big(f(x)\\big)^2 = c \\cdot x^2\\) an: Wie groß ist \\(c\\)?', felder: [{ label: 'c =', soll: m * m }], tipps: [`\\((${mt}x)^2\\)`, `Beim Quadrieren wird jeder Faktor quadriert: \\((a \\cdot x)^2 = a^2 \\cdot x^2\\). Hier ist \\(a = ${mt || 1}\\).`],
        falsch: fa(m * m, [[m, 'Der Faktor vor dem \\(x\\) muss mit quadriert werden: \\((ax)^2 = a^2x^2\\).'], [2 * m, 'Quadrieren heißt mit sich selbst malnehmen, nicht verdoppeln.']]), loesung: `\\(\\big(f(x)\\big)^2 = ${cq}x^2\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: `Berechne \\(V = \\pi \\int_0^{${a}} ${cq}x^2\\,dx\\). Gib \\(V : \\pi\\) an (2 Nachkommastellen).`, felder: [{ label: 'V : \\pi =', soll: +v.toFixed(2) }], tipps: ['Stammfunktion von \\(x^2\\) ist \\(\\frac{x^3}{3}\\).', `\\(${cm}\\frac{${a}^3}{3}\\)`],
        falsch: fa(v, [[m * a * a / 2, NICHT_QUADRIERT], [m * m * a ** 3, 'Die Stammfunktion von \\(x^2\\) ist \\(\\frac{x^3}{3}\\): Du musst noch durch 3 teilen.'], [m * m * a * a / 2, 'Die Stammfunktion von \\(x^2\\) ist \\(\\frac{x^3}{3}\\), nicht \\(\\frac{x^2}{2}\\): Exponent erhöhen und durch den neuen Exponenten teilen.'], [v * Math.PI, 'Hier ist nur \\(V : \\pi\\) gefragt – den Faktor \\(\\pi\\) hast du schon mitgerechnet.']]), loesung: `\\(V = \\pi \\cdot ${cm}\\frac{${a ** 3}}{3} ${gl(v)} ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)`, tol: 0.011 }),
    ] });
  }
  if (stufe === 'mittel') {
    const k = wahl([1, 2, 3, 4, 6, 8]), a0 = wahl([0, 0, 0, 1, 2]), b = a0 + zufall(2, 6), f = (x) => Math.sqrt(k * Math.max(x, 0));
    const v = (k * (b * b - a0 * a0)) / 2, kt = k === 1 ? '' : k, G = a0 ? `${a0}` : '0';
    return folge({ text: `Der Graph von \\(f\\) rotiert über \\([${a0};\\ ${b}]\\) um die x-Achse.`, tex: `f(x) = \\sqrt{${kt}x}`, grafik: graf(f, a0, b, f(b)), schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrat der Funktion', frage: '\\(\\big(f(x)\\big)^2 = c \\cdot x\\). Wie groß ist \\(c\\)?', felder: [{ label: 'c =', soll: k }], tipps: ['Quadrieren hebt die Wurzel auf.', `Das Quadrat einer Wurzel ist der Term unter der Wurzel: \\((\\sqrt{u})^2 = u\\). Lies \\(c\\) dann direkt ab.`],
        falsch: fa(k, [[k * k, 'Unter der Wurzel steht schon \\(' + kt + 'x\\). Die Wurzel verschwindet beim Quadrieren, der Faktor wird nicht noch einmal quadriert.'], [Math.sqrt(k), 'Beim Quadrieren fällt nur die Wurzel weg: \\((\\sqrt{u})^2 = u\\). Der Faktor bleibt, wie er ist.']]), loesung: `\\(\\big(f(x)\\big)^2 = ${kt}x\\)` }),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Gib \\(V : \\pi\\) an.', felder: [{ label: 'V : \\pi =', soll: v }], falsch: fa(v, [[(2 / 3) * Math.sqrt(k) * (b ** 1.5 - a0 ** 1.5), NICHT_QUADRIERT], [k * (b * b - a0 * a0), 'Die Stammfunktion von \\(x\\) ist \\(\\frac{x^2}{2}\\): Du musst noch durch 2 teilen.'], ...(a0 ? [[k * b * b / 2, 'Die untere Grenze gehört dazu: \\(F(b) - F(a)\\), nicht nur \\(F(b)\\).']] : []), [v * Math.PI, 'Hier ist nur \\(V : \\pi\\) gefragt – den Faktor \\(\\pi\\) hast du schon mitgerechnet.']]), tipps: [`\\(${FORMEL}\\)`, `\\(\\int_{${a0}}^{${b}} ${kt}x\\,dx = ${kt ? `${kt}\\cdot` : ''}\\left[\\frac{x^2}{2}\\right]_{${a0}}^{${b}}\\)`], loesung: `\\(V = \\pi \\cdot ${k === 1 ? '' : `${k} \\cdot `}${a0 ? `\\frac{${b}^2 - ${a0}^2}{2}` : `\\frac{${b}^2}{2}`} = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)` }),
      zahlSchritt({ id: 'd', titel: 'Dezimal', frage: 'Wie groß ist das Volumen in VE (2 Nachkommastellen)?', felder: [{ label: 'V \\approx', soll: +(v * Math.PI).toFixed(2) }], tipps: ['Mit \\(\\pi\\) multiplizieren.', `Multipliziere \\(${dez(v)}\\) mit dem \\(\\pi\\) deines Taschenrechners (\\(\\pi \\approx 3{,}14159\\)).`],
        falsch: fa(v * Math.PI, [[v, 'Das ist \\(V : \\pi\\). Für das Volumen in VE musst du noch mit \\(\\pi\\) multiplizieren.'], [v * Math.PI * Math.PI, '\\(\\pi\\) kommt nur einmal vor: Du hast zu oft mit \\(\\pi\\) multipliziert.']]), loesung: `\\(${dez(v)} \\cdot \\pi \\approx ${dez(v * Math.PI)}\\)` }),
    ] });
  }
  // schwer: f(x) = s·x + c (Kegelstumpf), (f(x))² = x² + p x + q
  const s = wahl([1, 1, -1]);
  const c = s === 1 ? zufall(1, 6) : zufall(2, 8), a = s === 1 ? zufall(1, 7) : zufall(1, c - 1);
  const f = (x) => s * x + c, p = 2 * s * c, q = c * c, F = (x) => x ** 3 / 3 + s * c * x * x + c * c * x, Fa = F(a), v = Fa;
  const ft = s === 1 ? `x + ${c}` : `${c} - x`, kl = `(${ft})^2`;
  return folge({ text: `Der Graph von \\(f\\) rotiert über \\([0;\\ ${a}]\\) um die x-Achse. Es entsteht ein Kegelstumpf.`, tex: `f(x) = ${ft}`, grafik: graf(f, 0, a, Math.max(f(0), f(a))), schritte: [
    zahlSchritt({ id: 'q', titel: 'Quadrat ausmultiplizieren', frage: '\\(\\big(f(x)\\big)^2 = x^2 + px + q\\). Bestimme \\(p\\) und \\(q\\).', felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: [s === 1 ? '1. binomische Formel.' : '2. binomische Formel: \\((u - v)^2 = u^2 - 2uv + v^2\\).', `Wende die Formel auf \\(${kl}\\) an, mit \\(u = x\\) und \\(v = ${c}\\). Das mittlere Glied \\(2uv\\) wird nicht vergessen, und \\(v^2\\) steht als letztes Glied.`],
      falsch: [{ werte: [0, q], hinweis: `Das mittlere Glied fehlt: \\((u \\pm v)^2 \\ne u^2 \\pm v^2\\), sondern \\(u^2 \\pm 2uv + v^2\\).` }, { werte: [p / 2, q], hinweis: 'Das mittlere Glied ist \\(2 \\cdot u \\cdot v\\) – der Faktor 2 gehört dazu.' }, { werte: [-p, q], hinweis: `Prüfe das Vorzeichen des mittleren Gliedes: Es hat das Vorzeichen von \\(${s === 1 ? '+' : '-'}${c}\\) in der Klammer.` }].filter((x) => x.werte[0] !== p), loesung: `\\(${kl} = x^2 ${vzs(p)}x + ${q}\\)` }),
    zahlSchritt({ id: 's', titel: 'Stammfunktion an der Grenze', frage: `Berechne \\(F(${a})\\) für \\(F(x) = \\frac{x^3}{3} ${vzs(s * c)}x^2 + ${q}x\\) (2 Nachkommastellen).`, felder: [{ label: `F(${a}) =`, soll: +Fa.toFixed(2) }], tipps: ['\\(F(0) = 0\\), also ist das gleich dem Integral.', `Setze \\(x = ${a}\\) in jeden der drei Summanden ein: \\(\\frac{${a}^3}{3}\\), \\(${s * c < 0 ? `(${s * c})` : s * c} \\cdot ${a}^2\\) und \\(${q} \\cdot ${a}\\), dann addiere.`],
      falsch: fa(Fa, [[Fa - c * c * a, `Der letzte Summand \\(${q}x\\) fehlt noch.`], [a ** 3 + s * c * a * a + c * c * a, 'Der erste Summand ist \\(\\frac{x^3}{3}\\): Vergiss das Teilen durch 3 nicht.']]), loesung: `\\(F(${a}) ${gl(Fa)} ${dez(Fa)}\\)` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen in VE (2 Nachkommastellen)?', felder: [{ label: 'V \\approx', soll: +(v * Math.PI).toFixed(2) }], tipps: ['\\(V = \\pi \\cdot F(a)\\)', 'Nimm den Wert \\(F(' + a + ')\\) aus dem vorigen Schritt und multipliziere ihn mit \\(\\pi\\) deines Taschenrechners.'],
      falsch: fa(v * Math.PI, [[v, 'Das ist \\(V : \\pi\\). Für das Volumen musst du noch mit \\(\\pi\\) multiplizieren.'], [Math.PI * (a * a / 2 + s * c * a), NICHT_QUADRIERT], [Math.PI * (F2(a, s, c)), 'Wenn du mit \\(u = ' + ft + '\\) substituierst, ändern sich auch die Grenzen: Sie laufen von \\(f(0)\\) bis \\(f(' + a + ')\\).']]), loesung: `\\(V = ${dez(v)}\\pi \\approx ${dez(v * Math.PI)}\\)` }),
  ] });
}
// Substitution u = f(x) mit gleichen Grenzen verwechselt: ∫ u² du von 0 bis a + c·s...
function F2(a, s, c) { return (s * a + c) ** 3 / 3; }
