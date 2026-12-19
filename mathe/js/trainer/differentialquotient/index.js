// Trainer: Differentialquotient (h-Methode) – Differenzenquotient vereinfachen, Grenzwert h → 0

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Differentialquotient (h-Methode)';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const fk = (v) => (v === 1 ? '' : v === -1 ? '-' : String(v));
const k = (v) => (v < 0 ? `(${v})` : String(v));
const anders = (liste, soll) => liste.filter((e) => !e.werte.every((v, i) => Math.abs(v - soll[i]) < 0.05));

function bild(f, x0) {
  const m = (f(x0 + 1e-6) - f(x0 - 1e-6)) / 2e-6, y0 = f(x0);
  return { funktionen: [{ f, farbe: FARBEN[0] }, { f: (x) => y0 + m * (x - x0), farbe: FARBEN[1] }], punkte: [{ x: x0, y: y0, farbe: '#0f172a', r: 5 }], mitte: { x: x0, y: y0 }, einheiten: { x: 12, y: 12 } };
}
// Die Tangente verrät die gesuchte Steigung – sie erscheint erst nach dem letzten Schritt, vorher nur Graph und Punkt
function mitTangente(opt) {
  const g = opt.grafik, letzte = opt.schritte[opt.schritte.length - 1].id;
  return folge({ ...opt, grafik: { ...g, funktionen: g.funktionen.slice(0, 1) }, grafikNach: (sid) => (sid === letzte ? { funktionen: g.funktionen } : null) });
}

export const arten = [
  { id: 'quadratisch', titel: 'Quadratische Funktionen' },
  { id: 'kubisch', titel: 'Kubische Funktionen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['quadratisch', 'kubisch']);
  const x0 = nichtNull(-3, 3);
  let a = 1, b = 0, c = 0, tex, f, ausg, quo, grenz;
  if (art === 'kubisch' || (art !== 'quadratisch' && stufe === 'schwer' && Math.random() < 0.5)) {
    // f(x) = a x^3: ((x0+h)^3 - x0^3)/h = 3 x0^2 + 3 x0 h + h^2
    a = wahl([1, 1, 2, -1]);
    f = (x) => a * x ** 3; tex = `f(x) = ${fk(a)}x^3`;
    const co = [a * 3 * x0 * x0, a * 3 * x0, a];
    return mitTangente({ text: `Bestimme \\(f'(${x0})\\) mit der h-Methode.`, tex, grafik: bild(f, x0), schritte: [
      zahlSchritt({ id: 'dq', titel: 'Differenzenquotient', frage: `Vereinfache \\(\\frac{f(${x0} + h) - f(${x0})}{h}\\) zu \\(A + B \\cdot h + C \\cdot h^2\\) (Tipp: \\((x_0 + h)^3 = x_0^3 + 3x_0^2h + 3x_0h^2 + h^3\\)).`, felder: [{ label: 'A =', soll: co[0] }, { label: 'B =', soll: co[1] }, { label: 'C =', soll: co[2] }], tipps: ['Dritte Potenz ausmultiplizieren, \\(x_0^3\\) hebt sich weg, dann durch \\(h\\) teilen.', `\\((${x0} + h)^3 = ${x0 ** 3} ${vz(3 * x0 * x0)}h ${vz(3 * x0)}h^2 + h^3\\). Davon \\(f(${x0})\\) abziehen${a === 1 ? '' : ` (und alles mit \\(${a}\\) multiplizieren)`}, dann durch \\(h\\) teilen.`], loesung: `\\(${co[0]} ${vz(co[1])}h ${vz(co[2])}h^2\\)`,
        falsch: anders([{ werte: [0, 0, a], hinweis: 'Achtung: \\((x_0 + h)^3\\) ist nicht \\(x_0^3 + h^3\\). Es fehlen die Mischglieder \\(3x_0^2 h\\) und \\(3x_0 h^2\\).' }, { werte: [0, co[0], co[1]], hinweis: 'Du hast noch nicht durch \\(h\\) geteilt: Jeder Summand verliert dabei ein \\(h\\).' }, { werte: [3 * x0 * x0, 3 * x0, 1], hinweis: `Der Faktor \\(${a}\\) vor \\(x^3\\) gehört zu jedem Summanden.` }, { werte: [co[0], -co[1], co[2]], hinweis: 'Prüfe das Vorzeichen beim Mischglied \\(3x_0 h^2\\): Es hat das Vorzeichen von \\(x_0\\).' }, { werte: [co[0], co[1], 0], hinweis: 'Der letzte Summand \\(h^3\\) wird nach dem Teilen zu \\(h^2\\) – er fällt nicht weg.' }], co) }),
      zahlSchritt({ id: 'gw', titel: 'Grenzwert', frage: `Was wird aus dem Term für \\(h \\to 0\\)? Das ist \\(f'(${x0})\\).`, felder: [{ label: `f'(${x0}) =`, soll: co[0] }], tipps: ['Alle Summanden mit \\(h\\) gehen gegen \\(0\\).', 'Nimm den vereinfachten Term aus Schritt 1 und setze \\(h = 0\\) ein. Was bleibt übrig?'], loesung: `\\(f'(${x0}) = ${co[0]}\\)`,
        falsch: anders([{ werte: [co[0] + co[1] + co[2]], hinweis: 'Für \\(h \\to 0\\) wird \\(h\\) beliebig klein, nicht 1. Alle Summanden mit \\(h\\) verschwinden.' }, { werte: [co[2]], hinweis: 'Es bleibt der Teil ohne \\(h\\) – der Summand mit \\(h^2\\) verschwindet.' }], [co[0]]) }),
    ] });
  }
  // leicht: f(x) = a·x² + c – ohne linearen Teil, aber nicht immer nur x²
  if (stufe === 'leicht') { a = wahl([1, 1, 2, 3, -1, -2]); c = wahl([0, 0, 1, 2, -3, 4]); } else { a = wahl([1, 2, 3, -1, -2]); b = zufall(-4, 4); c = zufall(-5, 5); }
  f = (x) => a * x * x + b * x + c;
  tex = `f(x) = ${fk(a)}x^2${b ? ` ${vz(b).replace(/(\d+)/, (m) => (m === '1' ? '' : m))}x` : ''}${c ? ` ${vz(c)}` : ''}`;
  const A = 2 * a * x0 + b;
  return mitTangente({ text: `Bestimme \\(f'(${x0})\\) mit der h-Methode (Differentialquotient).`, tex, grafik: bild(f, x0), schritte: [
    zahlSchritt({ id: 'dq', titel: 'Differenzenquotient', frage: `Vereinfache \\(\\frac{f(${x0} + h) - f(${x0})}{h}\\) zu \\(A + B \\cdot h\\).`, felder: [{ label: 'A =', soll: A }, { label: 'B =', soll: a }], tipps: ['Binomische Formel: \\((x_0 + h)^2 = x_0^2 + 2x_0 h + h^2\\). Alle Summanden ohne \\(h\\) heben sich mit \\(f(x_0)\\) weg, dann durch \\(h\\) teilen.', `\\(f(${x0} + h) = ${fk(a)}(${x0} + h)^2 ${b ? `${vz(b)}(${x0} + h)` : ''} ${c ? vz(c) : ''}\\) ausmultiplizieren, \\(f(${x0})\\) abziehen, durch \\(h\\) teilen.`], loesung: `\\(${A} ${vz(a)}h\\)` ,
      falsch: anders([{ werte: [a, A], hinweis: 'A und B sind vertauscht: A ist der Teil ohne h.' }, { werte: [b, a], hinweis: 'Achtung: \\((x_0 + h)^2\\) ist nicht \\(x_0^2 + h^2\\). Das Mischglied \\(2x_0 h\\) fehlt.' }, { werte: [2 * a * x0, a], hinweis: 'Der lineare Summand \\(b x\\) liefert zu \\(A\\) noch \\(b\\) dazu (\\(\\frac{b(x_0 + h) - b x_0}{h} = b\\)).' }, { werte: [0, A], hinweis: 'Du hast noch nicht durch \\(h\\) geteilt: Jeder Summand verliert dabei ein \\(h\\).' }, { werte: [A, 1], hinweis: `Der Faktor \\(${a}\\) vor \\(x^2\\) gehört auch zum \\(h^2\\)-Term: \\(B = ${a}\\).` }, { werte: [A, 0], hinweis: 'Nach dem Teilen durch \\(h\\) bleibt vom Summanden \\(h^2\\) noch \\(h\\) übrig – er fällt nicht weg.' }], [A, a]) }),
    zahlSchritt({ id: 'gw', titel: 'Grenzwert', frage: `Berechne \\(f'(${x0}) = \\lim\\limits_{h \\to 0}\\left(A + B h\\right)\\).`, felder: [{ label: `f'(${x0}) =`, soll: A }], tipps: ['Der Summand mit \\(h\\) geht gegen \\(0\\).', 'Setze in deinem Term \\(A + B h\\) aus Schritt 1 den Wert \\(h = 0\\) ein. Was bleibt übrig?'], loesung: `\\(f'(${x0}) = ${A}\\)`,
      falsch: anders([{ werte: [A + a], hinweis: 'Für \\(h \\to 0\\) wird \\(h\\) beliebig klein, nicht 1. Der Summand mit \\(h\\) verschwindet.' }, { werte: [a], hinweis: 'Es bleibt der Teil ohne \\(h\\) – der Summand mit \\(h\\) verschwindet.' }], [A]) }),
    ...(stufe !== 'leicht' ? [zahlSchritt({ id: 't', titel: 'Tangente', frage: `Wie lautet die Tangente \\(y = mx + n\\) in \\(x_0 = ${x0}\\)? Gib \\(m\\) und \\(n\\) an.`, felder: [{ label: 'm =', soll: A }, { label: 'n =', soll: f(x0) - A * x0 }], tipps: ['\\(m = f\'(x_0)\\); \\(n\\) aus dem Punkt \\((x_0 \\mid f(x_0))\\).', `Der Berührpunkt ist \\((${x0} \\mid f(${x0}))\\): Berechne \\(f(${x0})\\) und setze in \\(y = m x + n\\) ein: \\(f(${x0}) = m \\cdot ${k(x0)} + n\\).`], loesung: `\\(y = ${A}x ${vz(f(x0) - A * x0)}\\)`,
        falsch: anders([{ werte: [A, f(x0)], hinweis: '\\(f(x_0)\\) ist die \\(y\\)-Koordinate des Berührpunkts, nicht der Achsenabschnitt \\(n\\). Es gilt \\(f(x_0) = m x_0 + n\\).' }, { werte: [A, f(x0) + A * x0], hinweis: 'Beim Umstellen von \\(f(x_0) = m x_0 + n\\) wird \\(m x_0\\) subtrahiert, nicht addiert.' }, { werte: [f(x0), f(x0) - A * x0], hinweis: 'Die Steigung \\(m\\) ist die Ableitung \\(f\\,\'(x_0)\\), nicht der Funktionswert.' }], [A, f(x0) - A * x0]) })] : []),
  ] });
}
