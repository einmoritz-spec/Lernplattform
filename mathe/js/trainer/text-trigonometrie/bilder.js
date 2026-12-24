// SVG-Skizzen zu den Trigonometrie-Textaufgaben (maßstäblich)

import { svg, zug, linie, hilfe, text, punkt, rechts, bogen, FARBE } from '../koerper-skizzen.js';

const boden = (x0, x1) => linie([x0, 0], [x1, 0], { farbe: FARBE.text, breite: 2 });
const mitte = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

// Höhenwinkel: Beobachter links (Augenhöhe a), Objekt der Höhe h im Abstand e
export function hoehe({ e, h, a = 0, te, th, ta, tw, ts, label = 'Höhenwinkel vom Beobachter zur Spitze' }) {
  const A = [0, a], S = [e, h];
  return svg([
    boden(-e * 0.08, e * 1.1), linie([e, 0], S, { farbe: FARBE.kante, breite: 4 }),
    a ? linie([0, 0], A, { farbe: FARBE.text, breite: 2.5 }) : null, a ? linie(A, [e, a], { strich: true, farbe: FARBE.grau }) : null,
    linie(A, S, { farbe: FARBE.hilf, breite: 1.6 }), rechts([e, a], A, S), punkt(A),
    bogen(A, [e, a], S, tw, { r: 30 }),
    te && text([e / 2, 0], te, { dy: 13 }), th && text([e, h / 2], th, { dx: 8, anker: 'start' }),
    ta && text([0, a / 2], ta, { dx: -7, anker: 'end' }), ts && text(mitte(A, S), ts, { dx: -8, dy: -7, anker: 'end', farbe: FARBE.hilf }),
  ], { label });
}

// rechtwinkliges Dreieck: Winkel links unten, rechter Winkel rechts unten (Rampe, Leiter, Drachenschnur)
export function schraeg({ b, h, tb, th, tl, tw, label = 'Rechtwinkliges Dreieck' }) {
  const A = [0, 0], B = [b, 0], C = [b, h];
  return svg([
    boden(-b * 0.08, b * 1.08), linie(B, C, { farbe: FARBE.kante, breite: 3 }), linie(A, C, { farbe: FARBE.hilf, breite: 2 }), rechts(B, A, C),
    bogen(A, B, C, tw, { r: 28 }),
    tb && text([b / 2, 0], tb, { dy: 13 }), th && text([b, h / 2], th, { dx: 8, anker: 'start' }), tl && text(mitte(A, C), tl, { dx: -8, dy: -7, anker: 'end' }),
  ], { label });
}

// zwei Standorte A und B und die Spitze S über dem Fußpunkt F; gegenueber: B auf der anderen Seite
export function zweiOrte({ alpha, beta, h, gegenueber = false, td, th, tw1, tw2, label = 'Zwei Standorte mit Höhenwinkeln zur selben Spitze' }) {
  const x1 = h / Math.tan((alpha * Math.PI) / 180), x2 = h / Math.tan((beta * Math.PI) / 180);
  const F = [x1, 0], S = [x1, h], A = [0, 0], B = [gegenueber ? x1 + x2 : x1 - x2, 0];
  return svg([
    boden(-x1 * 0.08, (gegenueber ? B[0] : x1) * 1.08), linie(F, S, { farbe: FARBE.kante, breite: 3 }), rechts(F, A, S),
    hilfe(A, S, { breite: 1.4 }), hilfe(B, S, { breite: 1.4 }), punkt(A), punkt(B), punkt(S),
    bogen(A, F, S, tw1, { r: 30 }), bogen(B, gegenueber ? A : [x1 * 2, 0], S, tw2, { r: 24 }),
    text(A, 'A', { dy: 15, fett: true }), text(B, 'B', { dy: 15, fett: true }),
    td && text([(A[0] + B[0]) / 2, 0], td, { dy: 15 }), th && text([x1, h / 2], th, { dx: 7, anker: 'start' }),
  ], { label, breite: 280 });
}

// Dreieck aus zwei Seiten a = CB, b = CA und dem Winkel bei C
export function uferSws({ a, b, g, ta, tb, tc, tg, label = 'Dreieck mit den Punkten A, B und C' }) {
  const w = (g * Math.PI) / 180, C = [0, 0], B = [a, 0], A = [b * Math.cos(w), b * Math.sin(w)];
  return svg([
    zug([C, B, A], { zu: true, fuell: FARBE.hell, deck: 0.8 }), hilfe(A, B), bogen(C, B, A, tg, { r: 24 }),
    punkt(A), punkt(B), punkt(C),
    text(A, 'A', { dy: -12, fett: true }), text(B, 'B', { dx: 11, anker: 'start', fett: true }), text(C, 'C', { dx: -11, anker: 'end', fett: true }),
    text(mitte(C, B), ta, { dy: 14 }), text(mitte(C, A), tb, { dx: -9, anker: 'end' }), tc && text(mitte(A, B), tc, { dx: 10, anker: 'start', farbe: FARBE.hilf }),
  ], { label });
}

// Standlinie AB mit zwei Winkeln zum Punkt C am anderen Ufer
export function uferWsw({ c, al, be, tc, tal, tbe, th, label = 'Standlinie AB am Ufer und ein Punkt C gegenüber' }) {
  const r = Math.PI / 180, A = [0, 0], B = [c, 0];
  const b = (c * Math.sin(be * r)) / Math.sin((al + be) * r), C = [b * Math.cos(al * r), b * Math.sin(al * r)], F = [C[0], 0];
  return svg([
    zug([A, B, C], { zu: true, fuell: FARBE.hell, deck: 0.8 }), th ? hilfe(F, C, { strich: true }) : null, th ? rechts(F, B, C) : null,
    bogen(A, B, C, tal, { r: 24 }), bogen(B, A, C, tbe, { r: 24 }), punkt(A), punkt(B), punkt(C),
    text(A, 'A', { dx: -11, anker: 'end', fett: true }), text(B, 'B', { dx: 11, anker: 'start', fett: true }), text(C, 'C', { dy: -12, fett: true }),
    text(mitte(A, B), tc, { dy: 14 }), th && text(mitte(F, C), th, { dx: 7, anker: 'start', farbe: FARBE.hilf }),
  ], { label });
}
