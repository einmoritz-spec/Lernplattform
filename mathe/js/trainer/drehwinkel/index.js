// Trainer: Drehung um beliebige Winkel (Drehmatrix mit Sinus und Kosinus)
import { zufall, wahl, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Drehung um beliebige Winkel';
export const stufen = ['leicht', 'mittel', 'schwer'];

const rad = (g) => (g * Math.PI) / 180;
const r2 = (v) => Math.round(v * 100) / 100;
const dz = (v) => String(r2(v)).replace('.', '{,}');
const dre = (x, y, g) => [x * Math.cos(rad(g)) - y * Math.sin(rad(g)), x * Math.sin(rad(g)) + y * Math.cos(rad(g))];
const EXAKT = { 30: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 45: ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}'], 60: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}'] };
const RUNDEN = 'Runde auf zwei Nachkommastellen.';

function bild(Z, P, Q, zeigeQ, g) {
  const alle = [Z, P, ...(zeigeQ ? [Q] : [])];
  const m = Math.max(4, ...alle.flatMap((p) => [Math.abs(p[0]), Math.abs(p[1])])) + 1.5;
  const punkte = [{ x: Z[0], y: Z[1], farbe: '#64748b', r: 4, label: Z[0] === 0 && Z[1] === 0 ? 'O' : 'Z' }, { x: P[0], y: P[1], farbe: FARBEN[0], r: 5, label: 'P' }];
  const polygone = [{ punkte: [Z, P], farbe: FARBEN[0], fuellen: false, breite: 2 }];
  if (zeigeQ) { punkte.push({ x: Q[0], y: Q[1], farbe: FARBEN[1], r: 5, label: "P'" }); polygone.push({ punkte: [Z, Q], farbe: FARBEN[1], fuellen: false, breite: 2 }); }
  return { punkte, polygone, funktionen: [], mitte: { x: 0, y: 0 }, einheiten: { x: 2 * m, y: 2 * m } };
}

export const arten = [
  { id: 'ursprung', titel: 'Drehung um den Ursprung' },
  { id: 'kossin', titel: 'Mit Kosinus und Sinus' },
  { id: 'zentrum', titel: 'Drehung um einen Punkt' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { ursprung: 'leicht', kossin: 'mittel', zentrum: 'schwer' }, stufe));
  const g = wahl([30, 45, 60]);
  const sg = stufe === 'schwer' ? wahl([1, -1]) : 1, w = g * sg;
  const cs = [Math.cos(rad(w)), Math.sin(rad(w))];
  const exakt = `\\cos ${w}^\\circ = ${EXAKT[g][0]} \\approx ${dz(cs[0])},\\quad \\sin ${w}^\\circ \\approx ${dz(cs[1])}`;

  if (stufe === 'leicht') {
    // P liegt auf einer Koordinatenachse (Rechtswert oder Hochwert), positiv oder negativ
    const a = zufall(2, 7) * wahl([1, 1, -1]), aufX = wahl([true, false]);
    const P = aufX ? [a, 0] : [0, a], Q = dre(P[0], P[1], g), av = a < 0 ? `(${a})` : `${a}`;
    const [fx, fy] = aufX ? [`${av} \\cdot \\cos ${g}^\\circ`, `${av} \\cdot \\sin ${g}^\\circ`] : [`-${av} \\cdot \\sin ${g}^\\circ`, `${av} \\cdot \\cos ${g}^\\circ`];
    const tippEx = aufX ? `\\(x' = ${av} \\cdot \\cos ${g}^\\circ\\) und \\(y' = ${av} \\cdot \\sin ${g}^\\circ\\)` : `\\(x' = x\\cos ${g}^\\circ - y\\sin ${g}^\\circ\\) und \\(y' = x\\sin ${g}^\\circ + y\\cos ${g}^\\circ\\) mit \\(x = 0\\) und \\(y = ${a}\\)`;
    return folge({ text: `Der Punkt \\(P(${P[0]}\\mid ${P[1]})\\) wird um den Ursprung \\(O\\) um \\(${g}^\\circ\\) gegen den Uhrzeigersinn gedreht. ${RUNDEN}`, grafik: bild([0, 0], P, Q, false), schritte: [
      zahlSchritt({ tol: 0.06, id: 'q', titel: 'Bildpunkt', frage: "Berechne die Koordinaten von \\(P'\\).", felder: [{ label: "x' =", soll: r2(Q[0]) }, { label: "y' =", soll: r2(Q[1]) }], tipps: [tippEx, `Mit \\(\\cos ${g}^\\circ = ${EXAKT[g][0]}\\) und \\(\\sin ${g}^\\circ = ${EXAKT[g][1]}\\).`], loesung: `\\(x' = ${fx} \\approx ${dz(Q[0])}\\), \\(y' = ${fy} \\approx ${dz(Q[1])}\\)` }),
      zahlSchritt({ tol: 0.06, id: 'd', titel: 'Abstand', frage: "Wie weit ist \\(P'\\) vom Ursprung entfernt?", felder: [{ label: "\\overline{OP'} =", soll: Math.abs(a) }], tipps: ['Eine Drehung ändert Längen nicht.'], loesung: `\\(\\overline{OP'} = \\overline{OP} = ${Math.abs(a)}\\)` }),
    ], grafikNach: () => bild([0, 0], P, Q, true) });
  }
  if (stufe === 'mittel') {
    const P = [nichtNull(-5, 5), nichtNull(-5, 5)], Q = dre(P[0], P[1], g);
    return folge({ text: `Der Punkt \\(P(${P[0]}\\mid ${P[1]})\\) wird um den Ursprung um \\(${g}^\\circ\\) gegen den Uhrzeigersinn gedreht. ${RUNDEN}`, grafik: bild([0, 0], P, Q, false), schritte: [
      zahlSchritt({ tol: 0.06, id: 'cs', titel: 'Kosinus und Sinus', frage: `Gib \\(\\cos ${g}^\\circ\\) und \\(\\sin ${g}^\\circ\\) an.`, felder: [{ label: `\\cos ${g}^\\circ =`, soll: r2(Math.cos(rad(g))) }, { label: `\\sin ${g}^\\circ =`, soll: r2(Math.sin(rad(g))) }], tipps: ['Taschenrechner auf Gradmaß (DEG) stellen.'], loesung: `\\(\\cos ${g}^\\circ = ${EXAKT[g][0]} \\approx ${dz(Math.cos(rad(g)))}\\), \\(\\sin ${g}^\\circ = ${EXAKT[g][1]} \\approx ${dz(Math.sin(rad(g)))}\\)` }),
      zahlSchritt({ tol: 0.06, id: 'q', titel: 'Bildpunkt', frage: "Berechne \\(P'\\) mit \\(x' = x\\cos\\varphi - y\\sin\\varphi\\) und \\(y' = x\\sin\\varphi + y\\cos\\varphi\\).", felder: [{ label: "x' =", soll: r2(Q[0]) }, { label: "y' =", soll: r2(Q[1]) }], tipps: ["Setze \\(x\\), \\(y\\) und die Werte von Kosinus und Sinus ein; achte auf die Vorzeichen."], loesung: `\\(x' = ${P[0]} \\cdot ${dz(cs[0])} - (${P[1]}) \\cdot ${dz(cs[1])} \\approx ${dz(Q[0])}\\), \\(y' = ${P[0]} \\cdot ${dz(cs[1])} + (${P[1]}) \\cdot ${dz(cs[0])} \\approx ${dz(Q[1])}\\)` }),
    ], grafikNach: (sid) => bild([0, 0], P, Q, sid === 'q') });
  }
  const Z = [zufall(-3, 3), zufall(-3, 3)];
  let P;
  do P = [zufall(-4, 4), zufall(-4, 4)]; while (P[0] === Z[0] && P[1] === Z[1]);
  const v = [P[0] - Z[0], P[1] - Z[1]], vr = dre(v[0], v[1], w), Q = [Z[0] + vr[0], Z[1] + vr[1]];
  return folge({ text: `Der Punkt \\(P(${P[0]}\\mid ${P[1]})\\) wird um das Zentrum \\(Z(${Z[0]}\\mid ${Z[1]})\\) um \\(${Math.abs(w)}^\\circ\\) ${w > 0 ? 'gegen den' : 'im'} Uhrzeigersinn gedreht. ${RUNDEN}`, grafik: bild(Z, P, Q, false), schritte: [
    zahlSchritt({ tol: 0.06, id: 'v', titel: 'Vektor ZP', frage: 'Bestimme den Vektor von \\(Z\\) nach \\(P\\).', felder: [{ label: 'v_x =', soll: v[0] }, { label: 'v_y =', soll: v[1] }], tipps: ['Der Drehpunkt wird zum Ursprung: \\(\\vec{v} = P - Z\\).'], loesung: `\\(\\vec{v} = (${P[0]} - ${Z[0] < 0 ? `(${Z[0]})` : Z[0]} \\mid ${P[1]} - ${Z[1] < 0 ? `(${Z[1]})` : Z[1]}) = (${v[0]} \\mid ${v[1]})\\)` }),
    zahlSchritt({ tol: 0.06, id: 'r', titel: 'Vektor drehen', frage: `Drehe \\(\\vec{v}\\) um \\(${w}^\\circ\\). (Drehung im Uhrzeigersinn: negativer Winkel.)`, felder: [{ label: "v_x' =", soll: r2(vr[0]) }, { label: "v_y' =", soll: r2(vr[1]) }], tipps: [`\\(${exakt}\\)`, "\\(v_x' = v_x\\cos\\varphi - v_y\\sin\\varphi\\), \\(v_y' = v_x\\sin\\varphi + v_y\\cos\\varphi\\)"], loesung: `\\(v_x' \\approx ${dz(vr[0])}\\), \\(v_y' \\approx ${dz(vr[1])}\\)` }),
    zahlSchritt({ tol: 0.06, id: 'q', titel: 'Bildpunkt', frage: "Addiere den gedrehten Vektor zu \\(Z\\): \\(P' = Z + \\vec{v}'\\).", felder: [{ label: "x' =", soll: r2(Q[0]) }, { label: "y' =", soll: r2(Q[1]) }], tipps: ['Zum Schluss wieder zum Zentrum zurück verschieben.'], loesung: `\\(P'(${dz(Q[0])} \\mid ${dz(Q[1])})\\)` }),
  ], grafikNach: (sid) => bild(Z, P, Q, sid === 'q') });
}
