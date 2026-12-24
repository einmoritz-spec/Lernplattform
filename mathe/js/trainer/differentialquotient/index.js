// Trainer: Differentialquotient (h-Methode) – Differenzenquotient vereinfachen, Grenzwert h → 0

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Differentialquotient (h-Methode)';
export const stufen = ['leicht', 'mittel', 'schwer'];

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

// Summen-Schreibweise ohne „1x“ und ohne „+ -“: glieder = [[Koeffizient, 'x^2'], …]
function summe(glieder) {
  let out = '';
  for (const [c, x] of glieder) {
    if (!c) continue;
    const betrag = x && Math.abs(c) === 1 ? '' : String(Math.abs(c));
    out += out ? ` ${c < 0 ? '-' : '+'} ${betrag}${x}` : `${c < 0 ? '-' : ''}${betrag}${x}`;
  }
  return out || '0';
}

const tangentenSchritt = (f, x0, A) => zahlSchritt({ id: 't', titel: 'Tangente', frage: `Wie lautet die Tangente \\(y = mx + n\\) in \\(x_0 = ${x0}\\)? Gib \\(m\\) und \\(n\\) an.`, felder: [{ label: 'm =', soll: A }, { label: 'n =', soll: f(x0) - A * x0 }], tipps: ['\\(m = f\'(x_0)\\); \\(n\\) aus dem Punkt \\((x_0 \\mid f(x_0))\\).', `Der Berührpunkt ist \\((${x0} \\mid f(${x0}))\\): Berechne \\(f(${x0})\\) und setze in \\(y = m x + n\\) ein: \\(f(${x0}) = m \\cdot ${k(x0)} + n\\).`], loesung: `\\(y = ${summe([[A, 'x'], [f(x0) - A * x0, '']])}\\)`,
  falsch: anders([{ werte: [A, f(x0)], hinweis: '\\(f(x_0)\\) ist die \\(y\\)-Koordinate des Berührpunkts, nicht der Achsenabschnitt \\(n\\). Es gilt \\(f(x_0) = m x_0 + n\\).' }, { werte: [A, f(x0) + A * x0], hinweis: 'Beim Umstellen von \\(f(x_0) = m x_0 + n\\) wird \\(m x_0\\) subtrahiert, nicht addiert.' }, { werte: [f(x0), f(x0) - A * x0], hinweis: 'Die Steigung \\(m\\) ist die Ableitung \\(f\\,\'(x_0)\\), nicht der Funktionswert.' }], [A, f(x0) - A * x0]) });

// f(x) = a x³ + b x² + c x:  Differenzenquotient = A + B h + C h²
function kubisch(stufe) {
  const x0 = stufe === 'leicht' ? wahl([1, 2, -1, -2, 3]) : nichtNull(-3, 3);
  const a = stufe === 'leicht' ? wahl([1, 1, 1, -1, 2]) : wahl([1, -1, 2, 3]);
  const b = stufe === 'schwer' ? nichtNull(-4, 4) : 0;
  const c = stufe === 'leicht' ? 0 : nichtNull(-5, 5);
  const f = (x) => a * x ** 3 + b * x * x + c * x;
  const A = 3 * a * x0 * x0 + 2 * b * x0 + c, B = 3 * a * x0 + b, C = a;
  const falsch = [
    { werte: [c, b, a], hinweis: 'Achtung: \\((x_0 + h)^3\\) ist nicht \\(x_0^3 + h^3\\). Es fehlen die Mischglieder \\(3x_0^2 h\\) und \\(3x_0 h^2\\).' },
    { werte: [0, A, B], hinweis: 'Du hast noch nicht durch \\(h\\) geteilt: Jeder Summand verliert dabei ein \\(h\\).' },
    { werte: [A, -B, C], hinweis: 'Prüfe die Vorzeichen beim Summanden mit \\(h\\).' },
    { werte: [A, B, 0], hinweis: 'Der Summand mit \\(h^3\\) wird nach dem Teilen zu \\(h^2\\) – er fällt nicht weg.' },
    ...(a !== 1 ? [{ werte: [3 * x0 * x0 + 2 * b * x0 + c, 3 * x0 + b, 1], hinweis: `Der Faktor \\(${a}\\) vor \\(x^3\\) gehört zu jedem Summanden aus \\((x_0 + h)^3\\).` }] : []),
  ];
  const tex = summe([[a, 'x^3'], [b, 'x^2'], [c, 'x']]);
  return mitTangente({ text: `Bestimme \\(f'(${x0})\\) mit der h-Methode${stufe === 'leicht' ? '' : ' und die Tangente an dieser Stelle'}.`, tex: `f(x) = ${tex}`, grafik: bild(f, x0), schritte: [
    zahlSchritt({ id: 'dq', titel: 'Differenzenquotient', frage: `Vereinfache \\(\\frac{f(${x0} + h) - f(${x0})}{h}\\) zu \\(A + B \\cdot h + C \\cdot h^2\\).`, felder: [{ label: 'A =', soll: A }, { label: 'B =', soll: B }, { label: 'C =', soll: C }], tipps: ['Nutze \\((x_0 + h)^3 = x_0^3 + 3x_0^2h + 3x_0h^2 + h^3\\). Alle Summanden ohne \\(h\\) heben sich weg, dann durch \\(h\\) teilen.', `\\((${x0} + h)^3 = ${summe([[x0 ** 3, ''], [3 * x0 * x0, 'h'], [3 * x0, 'h^2'], [1, 'h^3']])}\\). Davon \\(f(${x0}) = ${f(x0)}\\) abziehen (nach Einsetzen aller Summanden), dann durch \\(h\\) teilen.`], loesung: `\\(${summe([[A, ''], [B, 'h'], [C, 'h^2']])}\\)`,
      falsch: anders(falsch, [A, B, C]) }),
    zahlSchritt({ id: 'gw', titel: 'Grenzwert', frage: `Was wird aus dem Term für \\(h \\to 0\\)? Das ist \\(f'(${x0})\\).`, felder: [{ label: `f'(${x0}) =`, soll: A }], tipps: ['Alle Summanden mit \\(h\\) gehen gegen \\(0\\).', 'Nimm den vereinfachten Term aus Schritt 1 und setze \\(h = 0\\) ein. Was bleibt übrig?'], loesung: `\\(f'(${x0}) = ${A}\\)`,
      falsch: anders([{ werte: [A + B + C], hinweis: 'Für \\(h \\to 0\\) wird \\(h\\) beliebig klein, nicht 1. Alle Summanden mit \\(h\\) verschwinden.' }, { werte: [C], hinweis: 'Es bleibt der Teil ohne \\(h\\).' }], [A]) }),
    ...(stufe !== 'leicht' ? [tangentenSchritt(f, x0, A)] : []),
  ] });
}

// schwer (quadratisch): allgemeine Stelle x, dann rückwärts die Stelle zu einer Steigung
function allgemein() {
  const a = wahl([1, 2, -1, -2, 3]), b = nichtNull(-6, 6), c = zufall(-5, 5);
  const f = (x) => a * x * x + b * x + c;
  const xs = nichtNull(-4, 4), m = 2 * a * xs + b;
  const abl = `(${2 * a})*x+(${b})`, ablTex = summe([[2 * a, 'x'], [b, '']]);
  const term = termSchritt({ id: 'allg', titel: 'Ableitung an einer beliebigen Stelle', frage: `Bestimme \\(f'(x) = \\lim\\limits_{h \\to 0} \\frac{f(x + h) - f(x)}{h}\\) für eine beliebige Stelle \\(x\\).`, label: "f'(x) =", f: (x) => 2 * a * x + b, xs: stellen(-4, 4), plain: abl,
    tipps: ['Rechne wie mit einer Zahl \\(x_0\\), nur bleibt \\(x\\) als Buchstabe stehen.', `\\(\\frac{f(x+h) - f(x)}{h} = ${summe([[2 * a, 'x'], [a, 'h'], [b, '']])}\\). Jetzt \\(h \\to 0\\).`], loesung: `\\(f'(x) = ${ablTex}\\)`,
    falsch: [{ f: (x) => 2 * a * x, hinweis: 'Der lineare Summand liefert beim Ableiten noch eine Zahl.' }, { f: (x) => a * x + b, hinweis: 'Aus \\((x + h)^2\\) entsteht das Mischglied \\(2xh\\): Die 2 fehlt.' }] });
  term._term = abl; term._soll = { t: abl };
  return folge({ text: `Leite mit der h-Methode ab. An welcher Stelle hat der Graph die Steigung \\(${m}\\)?`, tex: `f(x) = ${summe([[a, 'x^2'], [b, 'x'], [c, '']])}`, grafik: { ...bild(f, xs), funktionen: [{ f, farbe: FARBEN[0] }], punkte: [] }, schritte: [
    term,
    zahlSchritt({ id: 'st', titel: 'Stelle zur Steigung', frage: `An welcher Stelle \\(x\\) gilt \\(f'(x) = ${m}\\)?`, felder: [{ label: 'x =', soll: xs }], tipps: ['Die Ableitung gibt die Steigung an. Setze sie gleich der gewünschten Steigung.', `\\(${ablTex} = ${m}\\)`], loesung: `\\(${ablTex} = ${m} \\Rightarrow x = ${xs}\\)`,
      falsch: anders([{ werte: [2 * a * m + b], hinweis: 'Du hast die Steigung für \\(x\\) eingesetzt. Gesucht ist die Stelle: Setze \\(f\'(x)\\) gleich der Steigung.' }], [xs]) }),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['quadratisch', 'kubisch']);
  if (art === 'kubisch' || (!art && stufe === 'schwer' && Math.random() < 0.5)) return kubisch(stufe);
  if (stufe === 'schwer') return allgemein();
  // leicht: f(x) = a·x² + c – ohne linearen Teil; mittel: allgemeine Parabel mit Tangente
  const x0 = nichtNull(-3, 3);
  let a, b = 0, c;
  if (stufe === 'leicht') { a = wahl([1, 1, 2, 3, -1, -2]); c = wahl([0, 0, 1, 2, -3, 4]); } else { a = wahl([1, 2, 3, -1, -2]); b = nichtNull(-4, 4); c = zufall(-5, 5); }
  const f = (x) => a * x * x + b * x + c;
  const tex = `f(x) = ${summe([[a, 'x^2'], [b, 'x'], [c, '']])}`;
  const A = 2 * a * x0 + b;
  return mitTangente({ text: `Bestimme \\(f'(${x0})\\) mit der h-Methode (Differentialquotient).`, tex, grafik: bild(f, x0), schritte: [
    zahlSchritt({ id: 'dq', titel: 'Differenzenquotient', frage: `Vereinfache \\(\\frac{f(${x0} + h) - f(${x0})}{h}\\) zu \\(A + B \\cdot h\\).`, felder: [{ label: 'A =', soll: A }, { label: 'B =', soll: a }], tipps: ['Binomische Formel: \\((x_0 + h)^2 = x_0^2 + 2x_0 h + h^2\\). Alle Summanden ohne \\(h\\) heben sich mit \\(f(x_0)\\) weg, dann durch \\(h\\) teilen.', `Berechne \\(f(${x0} + h)\\), ziehe \\(f(${x0}) = ${f(x0)}\\) ab und teile durch \\(h\\).`], loesung: `\\(${summe([[A, ''], [a, 'h']])}\\)`,
      falsch: anders([{ werte: [a, A], hinweis: 'A und B sind vertauscht: A ist der Teil ohne h.' }, { werte: [b, a], hinweis: 'Achtung: \\((x_0 + h)^2\\) ist nicht \\(x_0^2 + h^2\\). Das Mischglied \\(2x_0 h\\) fehlt.' }, { werte: [2 * a * x0, a], hinweis: 'Der lineare Summand \\(b x\\) liefert zu \\(A\\) noch \\(b\\) dazu (\\(\\frac{b(x_0 + h) - b x_0}{h} = b\\)).' }, { werte: [0, A], hinweis: 'Du hast noch nicht durch \\(h\\) geteilt: Jeder Summand verliert dabei ein \\(h\\).' }, { werte: [A, 1], hinweis: `Der Faktor \\(${a}\\) vor \\(x^2\\) gehört auch zum \\(h^2\\)-Term: \\(B = ${a}\\).` }, { werte: [A, 0], hinweis: 'Nach dem Teilen durch \\(h\\) bleibt vom Summanden \\(h^2\\) noch \\(h\\) übrig – er fällt nicht weg.' }], [A, a]) }),
    zahlSchritt({ id: 'gw', titel: 'Grenzwert', frage: `Berechne \\(f'(${x0}) = \\lim\\limits_{h \\to 0}\\left(A + B h\\right)\\).`, felder: [{ label: `f'(${x0}) =`, soll: A }], tipps: ['Der Summand mit \\(h\\) geht gegen \\(0\\).', 'Setze in deinem Term \\(A + B h\\) aus Schritt 1 den Wert \\(h = 0\\) ein. Was bleibt übrig?'], loesung: `\\(f'(${x0}) = ${A}\\)`,
      falsch: anders([{ werte: [A + a], hinweis: 'Für \\(h \\to 0\\) wird \\(h\\) beliebig klein, nicht 1. Der Summand mit \\(h\\) verschwindet.' }, { werte: [a], hinweis: 'Es bleibt der Teil ohne \\(h\\) – der Summand mit \\(h\\) verschwindet.' }], [A]) }),
    ...(stufe !== 'leicht' ? [tangentenSchritt(f, x0, A)] : []),
  ] });
}
