// SVG-Skizzen zum Satz des Pythagoras: Figuren und Sachsituationen

import { svg, zug, linie, hilfe, text, punkt, rechts, ellipse, FARBE } from '../koerper-skizzen.js';

const flaeche = (pts, fuell = FARBE.flaeche) => zug(pts, { zu: true, fuell, deck: 0.8 });
const mitte = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const lang = (v, max) => Math.max(v, max / 4); // sehr flache Figuren bleiben lesbar

export function rechteck({ a, b, ta, tb, td, label = 'Rechteck mit Diagonale' }) {
  const m = Math.max(a, b), A = lang(a, m), B = lang(b, m);
  return svg([flaeche([[0, 0], [A, 0], [A, B], [0, B]]), hilfe([0, 0], [A, B]), rechts([A, 0], [0, 0], [A, B]),
    text([A / 2, 0], ta, { dy: 13 }), text([A, B / 2], tb, { dx: 8, anker: 'start' }), td && text([A * 0.42, B * 0.42], td, { dy: -10, dx: -6, anker: 'end', farbe: FARBE.hilf })], { label });
}

// gleichschenkliges bzw. gleichseitiges Dreieck mit Höhe
export function giebel({ g, h, tg, th, ts, ts2 = '', label = 'Gleichschenkliges Dreieck mit eingezeichneter Höhe' }) {
  const m = Math.max(g, h), G = lang(g, m), H = lang(h, m);
  return svg([flaeche([[0, 0], [G, 0], [G / 2, H]]), hilfe([G / 2, 0], [G / 2, H], { strich: true }), rechts([G / 2, 0], [G, 0], [G / 2, H]),
    tg && text([G / 2, 0], tg, { dy: 13 }), th && text([G / 2, H * 0.38], th, { dx: -5, anker: 'end', farbe: FARBE.hilf }),
    ts && text(mitte([G / 2, H], [G, 0]), ts, { dx: 9, anker: 'start' }), ts2 && text(mitte([G / 2, H], [0, 0]), ts2, { dx: -9, anker: 'end' })], { label });
}

export function raute({ e, f, te, tf, ts, label = 'Raute mit beiden Diagonalen' }) {
  const m = Math.max(e, f), E = lang(e, m) / 2, F = lang(f, m) / 2;
  return svg([flaeche([[-E, 0], [0, -F], [E, 0], [0, F]]), linie([-E, 0], [E, 0], { strich: true, farbe: FARBE.grau }), linie([0, -F], [0, F], { strich: true, farbe: FARBE.grau }), rechts([0, 0], [E, 0], [0, F]),
    te && text([-E * 0.45, 0], te, { dy: 12, groesse: 13 }), tf && text([0, -F * 0.45], tf, { dx: 6, anker: 'start', groesse: 13 }), ts && text(mitte([0, F], [E, 0]), ts, { dx: 9, dy: -7, anker: 'start', farbe: FARBE.hilf })], { label });
}

// gleichschenkliges Trapez
export function trapez({ a, c, h, ta, tc, th, ts, label = 'Gleichschenkliges Trapez mit Höhe' }) {
  const o = (a - c) / 2, H = Math.max(h, a / 5);
  return svg([flaeche([[0, 0], [a, 0], [a - o, H], [o, H]]), hilfe([o, 0], [o, H], { strich: true }), rechts([o, 0], [a, 0], [o, H]),
    text([a / 2, 0], ta, { dy: 13 }), text([a / 2, H], tc, { dy: -11 }), th && text([o, H / 2], th, { dx: 6, anker: 'start', farbe: FARBE.hilf }), ts && text(mitte([a, 0], [a - o, H]), ts, { dx: 9, anker: 'start' })], { label });
}

// zwei rechtwinklige Dreiecke mit gemeinsamer Seite e = AC
export function doppel({ a, b, c, d, ta, tb, tc, te = 'e', label = 'Viereck aus zwei rechtwinkligen Dreiecken mit gemeinsamer Diagonale' }) {
  const e = Math.hypot(a, b), ux = e, A = [0, 0], C = [ux, 0];
  const B = [(a * a) / e, -(a * b) / e], D = [(c * c) / e, (c * d) / e];
  return svg([flaeche([A, B, C], FARBE.flaeche), flaeche([A, C, D], FARBE.hell), hilfe(A, C), rechts(B, A, C), rechts(D, A, C),
    text(mitte(A, B), ta, { dx: -8, dy: 10, anker: 'end' }), text(mitte(B, C), tb, { dx: 8, dy: 10, anker: 'start' }), text(mitte(A, D), tc, { dx: -8, dy: -8, anker: 'end' }),
    text(mitte(C, D), 'd', { dx: 9, dy: -8, anker: 'start', farbe: FARBE.hilf }), text(mitte(A, C), te, { dy: -10, farbe: FARBE.hilf })], { label });
}

// Koordinatensystem mit Punkten und Steigungsdreieck
export function koordinaten(punkte, { dreieck = true, kanten = [] } = {}) {
  const xs = [0, ...punkte.map((p) => p[1])], ys = [0, ...punkte.map((p) => p[2])];
  const x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1.5, y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 1.5;
  const e = [];
  for (let x = Math.ceil(x0); x <= x1; x++) { e.push(linie([x, y0], [x, y1], { farbe: '#e2e8f0', breite: 1 })); if (x && x % 2 === 0) e.push(text([x, 0], String(x).replace('-', '−'), { dy: 10, groesse: 10, farbe: FARBE.grau })); }
  for (let y = Math.ceil(y0); y <= y1; y++) { e.push(linie([x0, y], [x1, y], { farbe: '#e2e8f0', breite: 1 })); if (y && y % 2 === 0) e.push(text([0, y], String(y).replace('-', '−'), { dx: -8, groesse: 10, farbe: FARBE.grau })); }
  e.push(linie([x0, 0], [x1, 0], { farbe: FARBE.text, breite: 1.2 }), linie([0, y0], [0, y1], { farbe: FARBE.text, breite: 1.2 }), text([x1, 0], 'x', { dy: -10, groesse: 12 }), text([0, y1], 'y', { dx: 10, groesse: 12 }));
  if (dreieck && punkte.length === 2) {
    const [, ax, ay] = punkte[0], [, bx, by] = punkte[1];
    e.push(linie([ax, ay], [bx, ay], { strich: true, farbe: FARBE.hilf }), linie([bx, ay], [bx, by], { strich: true, farbe: FARBE.hilf }), linie([ax, ay], [bx, by]));
  }
  for (const [i, j] of kanten) e.push(linie([punkte[i][1], punkte[i][2]], [punkte[j][1], punkte[j][2]]));
  for (const [n, x, y] of punkte) e.push(punkt([x, y], { farbe: '#2563eb', r: 4 }), text([x, y], n, { dx: 9, dy: -9, fett: true }));
  return svg(e, { label: `Koordinatensystem mit den Punkten ${punkte.map((p) => p[0]).join(', ')}`, breite: 260, hoehe: 240 });
}

// ---------- Sachsituationen ----------
const boden = (x0, x1) => linie([x0, 0], [x1, 0], { farbe: FARBE.text, breite: 1.8 });

export function leiter({ a, h, ta, th, tl, label = 'Leiter, die an einer Hauswand lehnt' }) {
  const H = Math.max(h, a), dick = H * 0.09;
  return svg([boden(-a - H * 0.1, dick * 2.5), flaeche([[0, 0], [dick, 0], [dick, h * 1.1], [0, h * 1.1]], '#e2e8f0'), linie([-a, 0], [0, h], { breite: 3, farbe: '#92400e' }), rechts([0, 0], [-a, 0], [0, h]),
    text([-a / 2, 0], ta, { dy: 13 }), text([dick, h / 2], th, { dx: 7, anker: 'start', farbe: FARBE.hilf }), text([-a / 2, h / 2], tl, { dx: -7, anker: 'end' })], { label });
}

export function haus({ b, h, wand, tb, th, ts, tw, label = 'Haus mit Satteldach' }) {
  const W = wand ?? b * 0.45, H = Math.max(h, b / 6);
  return svg([boden(-b * 0.1, b * 1.1), flaeche([[0, 0], [b, 0], [b, W], [0, W]], '#f1f5f9'), flaeche([[0, W], [b, W], [b / 2, W + H]], '#fecaca'),
    hilfe([b / 2, W], [b / 2, W + H], { strich: true }), rechts([b / 2, W], [b, W], [b / 2, W + H]),
    text([b / 2, 0], tb, { dy: 13 }), th && text([b / 2, W + H * 0.4], th, { dx: -5, anker: 'end', farbe: FARBE.hilf }),
    ts && text([b * 0.75, W + H / 2], ts, { dx: 8, dy: -6, anker: 'start' }), tw && text([b, W / 2], tw, { dx: 8, anker: 'start' })], { label });
}

export function mast({ h, a, th, ta, tl, label = 'Mast mit gespanntem Seil' }) {
  const H = Math.max(h, a / 3);
  return svg([boden(-a * 0.2, a * 1.1), linie([0, 0], [0, H], { breite: 4 }), linie([0, H], [a, 0], { farbe: '#92400e', breite: 2 }), rechts([0, 0], [a, 0], [0, H]),
    th && text([0, H / 2], th, { dx: -7, anker: 'end' }), ta && text([a / 2, 0], ta, { dy: 13 }), tl && text([a / 2, H / 2], tl, { dx: 8, dy: -7, anker: 'start', farbe: FARBE.hilf })], { label });
}

export function weg({ a, b, ta, tb, td, namen = ['A', 'B'], label = 'Rechteckiger Platz mit Weg um die Ecke und Abkürzung quer' }) {
  const m = Math.max(a, b), A = lang(a, m), B = lang(b, m);
  return svg([flaeche([[0, 0], [A, 0], [A, B], [0, B]], '#dcfce7'), zug([[0, 0], [A, 0], [A, B]], { breite: 3, farbe: '#92400e' }), hilfe([0, 0], [A, B], { strich: true }), rechts([A, 0], [0, 0], [A, B]),
    punkt([0, 0]), punkt([A, B]), text([0, 0], namen[0], { dx: -10, fett: true }), text([A, B], namen[1], { dx: 10, fett: true }),
    text([A / 2, 0], ta, { dy: 13 }), text([A, B / 2], tb, { dx: 8, anker: 'start' }), td && text([A / 2, B / 2], td, { dx: -8, dy: -8, anker: 'end', farbe: FARBE.hilf })], { label });
}

// Sichtweite: Erde als Kreis (nicht maßstäblich), Beobachter in der Höhe h, Tangente zum Horizont
export function sicht({ th, label = 'Schema: Erdkugel, Beobachter in der Höhe h und Sichtlinie zum Horizont (nicht maßstäblich)' }) {
  const R = 10, H = 4, w = Math.acos(R / (R + H)), P = [0, R + H], T = [R * Math.sin(w), R * Math.cos(w)];
  return svg([ellipse([0, 0], R, R, 20, 160, { farbe: '#0284c7' }), linie([0, 0], [0, R], { farbe: FARBE.grau }), linie([0, R], P, { breite: 3.5 }), linie([0, 0], T, { farbe: FARBE.grau }),
    hilfe(P, T), rechts(T, [0, 0], P), punkt([0, 0]), punkt(T), text([0, 0], 'M', { dy: 13 }),
    text([0, R + H / 2], th, { dx: -7, anker: 'end' }), text(mitte(P, T), 's', { dx: 9, dy: -7, farbe: FARBE.hilf }), text(mitte([0, 0], T), 'R', { dx: 9, dy: 7 }), text([0, R / 2], 'R', { dx: -9 })], { label, breite: 240, hoehe: 200 });
}
