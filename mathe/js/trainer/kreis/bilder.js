// Ebene Skizzen für die Kreis-Aufgaben (SVG)

import { svg, zug, linie, hilfe, text, punkt, ellipse, rechts, bogen, FARBE } from '../koerper-skizzen.js';

const auf = (r, g) => [r * Math.cos((g * Math.PI) / 180), r * Math.sin((g * Math.PI) / 180)];
const kreis = (r, o = {}, m = [0, 0]) => ellipse(m, r, r, 0, 360, o);
const G = { breite: 190, hoehe: 190 };

export const kreisRadius = ({ r, d, label = 'Kreis mit Mittelpunkt' }) => svg([
  kreis(10, { fuell: FARBE.flaeche, deck: 0.6 }), punkt([0, 0]),
  r && hilfe([0, 0], [10, 0]), r && text([5, 0], r, { dy: -9, farbe: FARBE.hilf }),
  d && hilfe([-10, 0], [10, 0]), d && text([0, 0], d, { dy: -11, farbe: FARBE.hilf }),
], { label, ...G });

// Ausschnitt mit Winkel al (Grad), symmetrisch nach oben
export function sektor({ al, r, w, b, label = 'Kreisausschnitt' }) {
  const von = 90 - al / 2, bis = 90 + al / 2, A = auf(10, von), B = auf(10, bis);
  const rand = ellipse([0, 0], 10, 10, von, bis).punkte;
  return svg([
    kreis(10, { farbe: '#cbd5e1', strich: true, breite: 1 }),
    zug([[0, 0], ...rand], { zu: true, fuell: FARBE.flaeche, deck: 0.85 }), punkt([0, 0], { r: 2.5 }),
    w && bogen([0, 0], A, B, al <= 180 ? w : '', { r: al < 50 ? 34 : 20 }),
    r && text(auf(5, von), r, { dx: 7, dy: 9, anker: 'start' }),
    b && text(auf(10, 90), b, { dy: -11, farbe: FARBE.hilf }),
  ], { label, ...G });
}

export const ring = ({ ra, ri, ta, ti, tw, label = 'Kreisring' }) => svg([
  kreis(ra, { fuell: FARBE.flaeche, deck: 0.8 }), kreis(ri, { fuell: '#fff', deck: 1 }), punkt([0, 0], { r: 2.5 }),
  ti && hilfe([0, 0], auf(ri, 0)), ti && text([ri / 2, 0], ti, { dy: -9, farbe: FARBE.hilf }),
  ta && linie([0, 0], auf(ra, 130), { farbe: FARBE.text }), ta && text(auf(ra, 130), ta, { dx: -5, dy: -8, anker: 'end' }),
  tw && hilfe(auf(ri, 270), auf(ra, 270)), tw && text(auf((ra + ri) / 2, 270), tw, { dx: 7, anker: 'start', farbe: FARBE.hilf }),
], { label, ...G });

// Quadrat mit Seite a, Inkreis
export const quadratKreis = ({ ta, label = 'Quadrat mit Inkreis, die Restfläche ist eingefärbt' }) => svg([
  zug([[-10, -10], [10, -10], [10, 10], [-10, 10]], { zu: true, fuell: FARBE.seite, deck: 0.9 }),
  kreis(10, { fuell: '#fff', deck: 1 }), text([0, -10], ta, { dy: 13 }),
], { label, ...G });

// Halbkreis (Figur) bzw. Viertelkreis
export const halbkreis = ({ td, tr, label = 'Halbkreis' }) => svg([
  zug([...ellipse([0, 0], 10, 10, 0, 180).punkte, [10, 0]], { zu: true, fuell: FARBE.flaeche, deck: 0.8 }), punkt([0, 0], { r: 2.5 }),
  td && text([0, 0], td, { dy: 13 }),
  tr && hilfe([0, 0], auf(10, 50)), tr && text(auf(5, 50), tr, { dx: 7, dy: 6, anker: 'start', farbe: FARBE.hilf }),
], { label, breite: 200, hoehe: 110 });

export const viertelAbschnitt = ({ tr, label = 'Viertelkreis, der Teil zwischen Sehne und Bogen ist eingefärbt' }) => svg([
  zug([[0, 0], [10, 0], [0, 10]], { zu: true, farbe: FARBE.grau, strich: true }),
  zug(ellipse([0, 0], 10, 10, 0, 90).punkte, { zu: true, fuell: FARBE.seite, deck: 1 }),
  linie([0, 0], [10, 0]), linie([0, 0], [0, 10]), rechts([0, 0], [10, 0], [0, 10]),
  text([5, 0], tr, { dy: 13 }),
], { label, breite: 150, hoehe: 150 });

// Laufbahn / Sportplatz: Rechteck a × d mit zwei Halbkreisen
export function stadion({ a, d, ta, td, label = 'Rechteck mit zwei angesetzten Halbkreisen' }) {
  const r = d / 2, L = Math.max(a, d * 0.6);
  const pts = [...ellipse([L / 2, 0], r, r, -90, 90).punkte, ...ellipse([-L / 2, 0], r, r, 90, 270).punkte];
  return svg([
    zug(pts, { zu: true, fuell: FARBE.flaeche, deck: 0.8 }),
    linie([-L / 2, -r], [-L / 2, r], { strich: true, farbe: FARBE.grau }), linie([L / 2, -r], [L / 2, r], { strich: true, farbe: FARBE.grau }),
    text([0, r], ta, { dy: -11 }), hilfe([0, -r], [0, r]), text([0, 0], td, { dx: 7, anker: 'start', farbe: FARBE.hilf }),
  ], { label, breite: 260, hoehe: 130 });
}

// Zeiger einer Uhr: von 12 Uhr aus um al Grad im Uhrzeigersinn
export function uhr({ al, tr, label = 'Uhr mit Zeiger am Anfang und am Ende' }) {
  const A = auf(8.5, 90), B = auf(8.5, 90 - al);
  return svg([
    kreis(10, { fuell: FARBE.hell, deck: 0.8 }),
    ...Array.from({ length: 12 }, (_, i) => linie(auf(9.2, 30 * i), auf(10, 30 * i), { farbe: FARBE.grau })),
    linie([0, 0], A, { farbe: FARBE.grau, strich: true, breite: 2 }), linie([0, 0], B, { breite: 2.6 }),
    zug(ellipse([0, 0], 8.5, 8.5, 90, 90 - al).punkte, { farbe: FARBE.hilf, breite: 2 }), punkt([0, 0]),
    text(auf(4.6, 90 - al), tr, { dy: 12, dx: 4 }),
  ], { label, breite: 170, hoehe: 170 });
}
