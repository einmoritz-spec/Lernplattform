// Netze, Zweitafelbilder und Schrägbilder als SVG

import { svg, zug, linie, hilfe, text, punkt, ellipse, FARBE } from '../koerper-skizzen.js';

const rechteck = (x, y, w, h, o = {}) => zug([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { zu: true, fuell: FARBE.flaeche, deck: 0.85, ...o });
const kreis = (x, y, r, o = {}) => ellipse([x, y], r, r, 0, 360, { fuell: FARBE.flaeche, deck: 0.85, ...o });
const poly = (pts) => zug(pts, { zu: true, fuell: FARBE.flaeche, deck: 0.85 });

// ---------- Netze ----------
// Würfelnetz aus 6 Feldern [x, y]; marken: Beschriftung je Feld
export function wuerfelNetz(felder, { marken = [], label = 'Sechs zusammenhängende Quadrate', klein = false } = {}) {
  return svg([
    ...felder.flatMap(([x, y], i) => [rechteck(x, y, 1, 1), marken[i] ? text([x + 0.5, y + 0.5], marken[i], { hinterlegt: false, fett: true }) : null]),
  ], { label, breite: klein ? 112 : 200, hoehe: klein ? 92 : 170, klasse: klein ? 'zs-bild' : '' });
}

export function netz(art, { a = 4, b = 2.5, c = 2, r = 1, s = 3, texte = [], label = 'Netz eines Körpers' } = {}) {
  const e = [];
  if (art === 'quader') {
    e.push(rechteck(0, 0, a, c), rechteck(0, c, a, b), rechteck(0, -b, a, b), rechteck(0, c + b, a, c), rechteck(-b, 0, b, c), rechteck(a, 0, b, c));
  } else if (art === 'zylinder') {
    const u = 2 * Math.PI * r;
    e.push(rechteck(0, 0, u, c), kreis(u / 2, c + r, r), kreis(u / 2, -r, r));
  } else if (art === 'kegel') {
    const al = (360 * r) / s, von = -90 - al / 2;
    e.push(zug([[0, 0], ...ellipse([0, 0], s, s, von, von + al).punkte], { zu: true, fuell: FARBE.flaeche, deck: 0.85 }), kreis(0, -s - r, r));
  } else if (art === 'pyramide') {
    e.push(rechteck(0, 0, a, a), poly([[0, 0], [a, 0], [a / 2, -s]]), poly([[0, a], [a, a], [a / 2, a + s]]), poly([[0, 0], [0, a], [-s, a / 2]]), poly([[a, 0], [a, a], [a + s, a / 2]]));
  } else { // Dreiecksprisma mit gleichseitiger Grundfläche
    const h = (a * Math.sqrt(3)) / 2;
    e.push(rechteck(0, 0, a, c), rechteck(a, 0, a, c), rechteck(2 * a, 0, a, c), poly([[a, c], [2 * a, c], [1.5 * a, c + h]]), poly([[a, 0], [2 * a, 0], [1.5 * a, -h]]));
  }
  return svg([...e, ...texte.map(([p, t, o]) => text(p, t, o))], { label, breite: 230, hoehe: 200 });
}

// ---------- Zweitafelbild: Aufriss über der Rissachse, Grundriss darunter ----------
// auf: 'rechteck' | 'dreieck' | 'kreis' | 'stufe' ; grund: 'rechteck' | 'kreis' | 'kreispunkt' | 'diagonalen' | 'mittellinie' | 'stufe' | 'kreisImQuadrat'
export function zweitafel({ auf, grund, w = 4, h = 4, d = 4, masse = false, klein = false, label = 'Zweitafelbild' }) {
  const e = [], L = -w / 2, g = 0.7; // Abstand zur Rissachse
  const y0 = -g - d;
  if (auf === 'rechteck') e.push(rechteck(L, g, w, h));
  if (auf === 'dreieck') e.push(poly([[L, g], [-L, g], [0, g + h]]));
  if (auf === 'kreis') e.push(kreis(0, g + w / 2, w / 2));
  if (auf === 'stufe') e.push(poly([[L, g], [-L, g], [-L, g + h / 2], [0, g + h / 2], [0, g + h], [L, g + h]]));
  if (auf === 'haus') e.push(poly([[L, g], [-L, g], [-L, g + h * 0.6], [0, g + h], [L, g + h * 0.6]]), linie([L, g + h * 0.6], [-L, g + h * 0.6]));
  if (grund === 'rechteck') e.push(rechteck(L, y0, w, d));
  if (grund === 'kreis' || grund === 'kreispunkt') e.push(kreis(0, -g - w / 2, w / 2));
  if (grund === 'kreispunkt') e.push(punkt([0, -g - w / 2], { r: 2.5 }));
  if (grund === 'diagonalen') e.push(rechteck(L, y0, w, d), linie([L, y0], [-L, -g]), linie([L, -g], [-L, y0]));
  if (grund === 'mittellinie' || grund === 'stufe') e.push(rechteck(L, y0, w, d), linie([0, y0], [0, -g]));
  const rund = grund.startsWith('kreis');
  e.push(linie([L - 1, 0], [-L + 1, 0], { farbe: FARBE.text, breite: 1 }));
  if (masse) e.push(text([0, rund ? -g - w : y0], `${w} cm`, { dy: 13 }), text([-L, g + h / 2], `${h} cm`, { dx: 8, anker: 'start' }), rund ? null : text([-L, y0 + d / 2], `${d} cm`, { dx: 8, anker: 'start' }));
  else e.push(text([L - 1, 0], 'A', { dy: -9, groesse: 11, farbe: FARBE.grau }), text([L - 1, 0], 'G', { dy: 10, groesse: 11, farbe: FARBE.grau }));
  return svg(e, { label, breite: klein ? 90 : 180, hoehe: klein ? 120 : 210, klasse: klein ? 'zs-bild' : '' });
}

// ---------- Schrägbild ----------
// Quader mit Tiefenkanten unter Winkel w (Grad) und Verkürzung k (auch falsche Varianten zum Aussuchen)
export function schraegVariante({ a, b, c, w = 45, k = 0.5, klein = true, label = 'Zeichnung eines Quaders', gestrichelt = true }) {
  const v = [b * k * Math.cos((w * Math.PI) / 180), b * k * Math.sin((w * Math.PI) / 180)];
  const P = (i, j, t) => [i * a + t * v[0], j * c + t * v[1]];
  const hinten = { strich: gestrichelt, breite: 1.2 };
  return svg([
    zug([P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0)], { zu: true, fuell: FARBE.flaeche, deck: 0.7 }),
    zug([P(1, 0, 0), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)]), zug([P(1, 1, 1), P(0, 1, 1), P(0, 1, 0)]),
    linie(P(0, 0, 0), P(0, 0, 1), hinten), linie(P(0, 0, 1), P(1, 0, 1), hinten), linie(P(0, 0, 1), P(0, 1, 1), hinten),
  ], { label, breite: klein ? 108 : 230, hoehe: klein ? 108 : 190, klasse: klein ? 'zs-bild' : '' });
}

export const schraegMasse = (a, c, t, label) => {
  const v = [t * Math.SQRT1_2, t * Math.SQRT1_2];
  const P = (i, j, k) => [i * a + k * v[0], j * c + k * v[1]];
  const hinten = { strich: true, breite: 1.2 };
  return svg([
    zug([P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0)], { zu: true, fuell: FARBE.flaeche, deck: 0.7 }),
    zug([P(1, 0, 0), P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)]), zug([P(1, 1, 1), P(0, 1, 1), P(0, 1, 0)]),
    linie(P(0, 0, 0), P(0, 0, 1), hinten), linie(P(0, 0, 1), P(1, 0, 1), hinten), linie(P(0, 0, 1), P(0, 1, 1), hinten),
    hilfe(P(1, 0, 0), P(1, 0, 1)),
    text([a / 2, 0], `${String(a).replace('.', ',')} cm`, { dy: 13 }),
    text(P(1, 0, 0.5), `${String(t).replace('.', ',')} cm`, { dx: 9, dy: 7, anker: 'start', farbe: FARBE.hilf }),
    text(P(0, 0.5, 0), `${String(c).replace('.', ',')} cm`, { dx: -8, anker: 'end' }),
  ], { label, breite: 210, hoehe: 180 });
};
