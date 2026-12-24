// Trainer: Drehung um beliebige Winkel (Drehmatrix mit Sinus und Kosinus)
import { zufall, wahl, nichtNull, zahlWert } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Drehung um beliebige Winkel';
export const stufen = ['leicht', 'mittel', 'schwer'];

const rad = (g) => (g * Math.PI) / 180;
const r2 = (v) => Math.round(v * 100) / 100;
const dz = (v) => String(r2(v)).replace('.', '{,}');
const dre = (x, y, g) => [x * Math.cos(rad(g)) - y * Math.sin(rad(g)), x * Math.sin(rad(g)) + y * Math.cos(rad(g))];
const WERT = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT1_2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'], [1, '1']];
const exakt = (v) => `${v < -1e-9 ? '-' : ''}${WERT.find(([w]) => Math.abs(Math.abs(v) - w) < 1e-9)[1]}`;
const kl = (v) => (v < 0 ? `(${dz(v)})` : dz(v));
const RUNDEN = 'Runde auf zwei Nachkommastellen, wenn nötig.';
const richtung = (g) => (g > 0 ? 'gegen den' : 'im');
const P2 = ([x, y]) => `(${dz(x)} \\mid ${dz(y)})`;

function bild(Z, P, Q, zeigeQ, name = 'P') {
  const alle = [Z, P, ...(zeigeQ ? [Q] : [])];
  const m = Math.max(4, ...alle.flatMap((p) => [Math.abs(p[0]), Math.abs(p[1])])) + 1.5;
  const punkte = [{ x: Z[0], y: Z[1], farbe: '#64748b', r: 4, label: Z[0] === 0 && Z[1] === 0 ? 'O' : 'Z' }, { x: P[0], y: P[1], farbe: FARBEN[0], r: 5, label: name }];
  const polygone = [{ punkte: [Z, P], farbe: FARBEN[0], fuellen: false, breite: 2 }];
  if (zeigeQ) { punkte.push({ x: Q[0], y: Q[1], farbe: FARBEN[1], r: 5, label: "P'" }); polygone.push({ punkte: [Z, Q], farbe: FARBEN[1], fuellen: false, breite: 2 }); }
  return { punkte, polygone, funktionen: [], mitte: { x: 0, y: 0 }, einheiten: { x: 2 * m, y: 2 * m } };
}

// ein Punkt als zwei Felder; Zwischenergebnisse auf zwei Stellen gerundet sind erlaubt
const punktSchritt = (id, titel, frage, namen, [x, y], tipps, loesung, falsch = []) => zahlSchritt({ tol: 0.06, id, titel, frage, felder: [{ label: `${namen[0]} =`, soll: r2(x) }, { label: `${namen[1]} =`, soll: r2(y) }], tipps, loesung,
  falsch: falsch.filter(([f]) => Math.hypot(f[0] - x, f[1] - y) > 0.3).map(([f, hinweis]) => ({ werte: [r2(f[0]), r2(f[1])], hinweis })) });
const abstandSchritt = (P, Z = [0, 0]) => {
  const l = Math.hypot(P[0] - Z[0], P[1] - Z[1]), name = Z[0] || Z[1] ? 'Z' : 'O';
  return zahlSchritt({ id: 'd', titel: 'Abstand', frage: `Wie weit ist \\(P'\\) von \\(${name}\\) entfernt? ${RUNDEN}`, felder: [{ label: `\\overline{${name}P'} =`, soll: r2(l) }], tipps: ['Eine Drehung ändert Längen nicht.', `Berechne also den Abstand von \\(P\\) zu \\(${name}\\).`], loesung: `\\(\\overline{${name}P'} = \\overline{${name}P} ${Math.abs(l - Math.round(l)) < 1e-9 ? '=' : '\\approx'} ${dz(l)}\\)` });
};
const formel = (v, g, Q, x = "x'", y = "y'") => `\\(${x} = ${kl(v[0])} \\cdot \\cos(${g}^\\circ) - ${kl(v[1])} \\cdot \\sin(${g}^\\circ) \\approx ${dz(Q[0])}\\), \\(${y} = ${kl(v[0])} \\cdot \\sin(${g}^\\circ) + ${kl(v[1])} \\cdot \\cos(${g}^\\circ) \\approx ${dz(Q[1])}\\)`;
const MATRIX = "\\(x' = x\\cos\\varphi - y\\sin\\varphi\\) und \\(y' = x\\sin\\varphi + y\\cos\\varphi\\)";
const VORZ = 'Im Uhrzeigersinn ist der Winkel negativ.';
const achsenPunkt = () => { const a = zufall(2, 7) * wahl([1, 1, -1]); return wahl([true, false]) ? [a, 0] : [0, a]; };
const punktWeg = (Z) => { let P; do P = [zufall(-4, 4), zufall(-4, 4)]; while (P[0] === Z[0] || P[1] === Z[1]); return P; };

function ursprung(stufe) {
  const O = [0, 0];
  if (stufe === 'leicht') {
    const g = wahl([90, 180, 270]), P = achsenPunkt(), Q = dre(P[0], P[1], g);
    return folge({ text: `Der Punkt \\(P${P2(P)}\\) wird um den Ursprung um \\(${g}^\\circ\\) gegen den Uhrzeigersinn gedreht.`, grafik: bild(O, P, Q, false), schritte: [
      punktSchritt('q', 'Bildpunkt', "Gib die Koordinaten von \\(P'\\) an.", ["x'", "y'"], Q, ['Stell dir vor, der Zeiger von \\(O\\) nach \\(P\\) dreht sich.', `\\(90^\\circ\\) ist eine Vierteldrehung. Gegen den Uhrzeigersinn: rechts → oben → links → unten.`], `\\(P'${P2(Q)}\\)`, [[dre(P[0], P[1], -g), 'Du hast im Uhrzeigersinn gedreht.']]),
      abstandSchritt(P),
    ], grafikNach: () => bild(O, P, Q, true) });
  }
  if (stufe === 'mittel') {
    const g = wahl([30, 45, 60]), P = achsenPunkt(), Q = dre(P[0], P[1], g);
    return folge({ text: `Der Punkt \\(P${P2(P)}\\) wird um den Ursprung um \\(${g}^\\circ\\) gegen den Uhrzeigersinn gedreht. ${RUNDEN}`, grafik: bild(O, P, Q, false), schritte: [
      punktSchritt('q', 'Bildpunkt', "Berechne die Koordinaten von \\(P'\\).", ["x'", "y'"], Q, [MATRIX, `\\(\\cos ${g}^\\circ = ${exakt(Math.cos(rad(g)))}\\) und \\(\\sin ${g}^\\circ = ${exakt(Math.sin(rad(g)))}\\). Eine Koordinate von \\(P\\) ist 0.`], formel(P, g, Q), [[dre(P[0], P[1], -g), 'Du hast im Uhrzeigersinn gedreht.']]),
      abstandSchritt(P),
    ], grafikNach: () => bild(O, P, Q, true) });
  }
  // rückwärts: Bildpunkt gegeben, Urpunkt gesucht
  const g = wahl([30, 45, 60, 120, 135]), P = [nichtNull(-5, 5), nichtNull(-5, 5)], Q = dre(P[0], P[1], g).map(r2);
  return folge({ text: `Eine Drehung um den Ursprung um \\(${g}^\\circ\\) gegen den Uhrzeigersinn hat den Bildpunkt \\(P'${P2(Q)}\\) geliefert (gerundet). Wo lag \\(P\\)? Runde auf ganze Zahlen.`, grafik: bild(O, Q, Q, false, "P'"), schritte: [
    beideRichtungen(g, zahlSchritt({ id: 'w', titel: 'Rückdrehung', frage: 'Um welchen Winkel musst du \\(P\'\\) drehen, um wieder bei \\(P\\) zu landen? (Gegen den Uhrzeigersinn ist positiv.)', felder: [{ label: '\\varphi =', soll: -g, nach: '^\\circ' }], tipps: ['Du machst die Drehung rückgängig.', 'Gleicher Winkel, andere Richtung.'], loesung: `\\(\\varphi = -${g}^\\circ\\) (ebenso richtig: \\(${360 - g}^\\circ\\))` })),
    zahlSchritt({ tol: 0.05, id: 'q', titel: 'Urpunkt', frage: 'Berechne \\(P\\).', felder: [{ label: 'x =', soll: P[0] }, { label: 'y =', soll: P[1] }], tipps: [`Setze \\(P'\\) und \\(\\varphi = -${g}^\\circ\\) ein.`, MATRIX], loesung: formel(Q, -g, P, 'x', 'y') }),
  ], grafikNach: (sid) => (sid === 'q' ? bild(O, P, Q, true) : bild(O, Q, Q, false, "P'")) });
}

// -g und 360° - g führen zum selben Punkt: beides zählt
function beideRichtungen(g, s) {
  const pruefe = s.pruefe;
  s.pruefe = (w) => (Math.abs(zahlWert(w.v0) - (360 - g)) < 0.011 ? { ok: true } : pruefe(w));
  return s;
}

function kossin(stufe) {
  const g = stufe === 'schwer' ? wahl([120, 135, 150, 210, 225, 300, -30, -45, -60, -120]) : wahl([30, 45, 60]);
  const c = Math.cos(rad(g)), s = Math.sin(rad(g)), O = [0, 0];
  const werte = zahlSchritt({ tol: 0.006, id: 'cs', titel: 'Kosinus und Sinus', frage: `Gib \\(\\cos(${g}^\\circ)\\) und \\(\\sin(${g}^\\circ)\\) an. ${RUNDEN}`, felder: [{ label: '\\cos\\varphi =', soll: r2(c) }, { label: '\\sin\\varphi =', soll: r2(s) }], tipps: ['Stelle den Taschenrechner auf Gradmaß (DEG).', 'Am Einheitskreis: Kosinus ist die x-Koordinate, Sinus die y-Koordinate.'], loesung: `\\(\\cos(${g}^\\circ) = ${exakt(c)} \\approx ${dz(c)}\\), \\(\\sin(${g}^\\circ) = ${exakt(s)} \\approx ${dz(s)}\\)` });
  const P = stufe === 'leicht' ? [zufall(2, 6), 0] : [nichtNull(-5, 5), nichtNull(-5, 5)], Q = dre(P[0], P[1], g);
  const wort = `um \\(${Math.abs(g)}^\\circ\\) ${richtung(g)} Uhrzeigersinn`;
  return folge({ text: `Der Punkt \\(P${P2(P)}\\) wird um den Ursprung ${wort} gedreht.`, grafik: bild(O, P, Q, false), schritte: [
    werte,
    punktSchritt('q', 'Bildpunkt', `Berechne \\(P'\\). ${RUNDEN}`, ["x'", "y'"], Q, [MATRIX, stufe === 'schwer' ? 'Achte auf die Vorzeichen von Kosinus und Sinus.' : 'Setze \\(x\\), \\(y\\) und die beiden Werte ein.'], formel(P, g, Q), [[dre(P[0], P[1], -g), 'Prüfe die Drehrichtung und die Vorzeichen.']]),
  ], grafikNach: (sid) => bild(O, P, Q, sid === 'q') });
}

function zentrum(stufe) {
  const Z = [nichtNull(-3, 3), nichtNull(-3, 3)], P = punktWeg(Z), v = [P[0] - Z[0], P[1] - Z[1]];
  const g = stufe === 'leicht' ? wahl([90, 180, -90]) : stufe === 'mittel' ? wahl([30, 45, 60]) : wahl([-30, -45, -60, -120, 120, 135, 150, -135]);
  const vr = dre(v[0], v[1], g), Q = [Z[0] + vr[0], Z[1] + vr[1]];
  return folge({ text: `Der Punkt \\(P${P2(P)}\\) wird um das Zentrum \\(Z${P2(Z)}\\) um \\(${Math.abs(g)}^\\circ\\) ${richtung(g)} Uhrzeigersinn gedreht.${stufe === 'leicht' ? '' : ` ${RUNDEN}`}`, grafik: bild(Z, P, Q, false), schritte: [
    punktSchritt('v', 'Vektor ZP', 'Bestimme den Vektor von \\(Z\\) nach \\(P\\).', ['v_x', 'v_y'], v, ['Der Drehpunkt wird zum Ursprung: \\(\\vec{v} = P - Z\\).', 'Ziel minus Start, für jede Koordinate einzeln.'], `\\(\\vec{v} = (${P[0]} - ${kl(Z[0])} \\mid ${P[1]} - ${kl(Z[1])}) = ${P2(v)}\\)`, [[[-v[0], -v[1]], 'Ziel minus Start: \\(P - Z\\).']]),
    punktSchritt('r', 'Vektor drehen', `Drehe \\(\\vec{v}\\). ${stufe === 'leicht' ? '' : VORZ}`, ["v_x'", "v_y'"], vr, stufe === 'leicht' ? ['Drehe den Zeiger in Gedanken.', `\\(90^\\circ\\) gegen den Uhrzeigersinn macht aus \\((a \\mid b)\\) den Vektor \\((-b \\mid a)\\).`] : [`\\(\\varphi = ${g}^\\circ\\)`, "\\(v_x' = v_x\\cos\\varphi - v_y\\sin\\varphi\\), \\(v_y' = v_x\\sin\\varphi + v_y\\cos\\varphi\\)"], stufe === 'leicht' ? `\\(\\vec{v}' = ${P2(vr)}\\)` : formel(v, g, vr, "v_x'", "v_y'")),
    punktSchritt('q', 'Bildpunkt', "Verschiebe zurück: \\(P' = Z + \\vec{v}'\\).", ["x'", "y'"], Q, ['Zum Schluss wieder zum Zentrum zurück verschieben.', "\\(x' = z_x + v_x'\\), \\(y' = z_y + v_y'\\)"], `\\(P' = (${Z[0]} + ${kl(vr[0])} \\mid ${Z[1]} + ${kl(vr[1])}) \\approx ${P2(Q)}\\)`, [[vr, 'Das ist der gedrehte Vektor. Addiere noch \\(Z\\).']]),
  ], grafikNach: (sid) => bild(Z, P, Q, sid === 'q') });
}

const BAU = { ursprung, kossin, zentrum };
export const arten = [
  { id: 'ursprung', titel: 'Drehung um den Ursprung' },
  { id: 'kossin', titel: 'Mit Kosinus und Sinus' },
  { id: 'zentrum', titel: 'Drehung um einen Punkt' },
];
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art](stufe);
}
