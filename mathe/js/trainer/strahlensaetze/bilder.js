// SVG-Skizzen zu den Sachaufgaben der Strahlensätze

import { svg, zug, linie, hilfe, text, punkt, rechts, FARBE } from '../koerper-skizzen.js';
import { nk } from '../koerper/teil.js';

const boden = (x0, x1) => linie([x0, 0], [x1, 0], { farbe: FARBE.text, breite: 1.8 });
const sonne = (p, q) => linie(p, q, { farbe: '#d97706', strich: true });

export function schatten({ g, sg, h, sb }) {
  // beide Dreiecke in eigenem, gemeinsamem Maßstab; der kleine Gegenstand bleibt mindestens erkennbar
  const f = Math.max(1, (0.3 * h) / g), a = g * f, b = sg * f, x = -b - h * 0.45;
  return svg([
    boden(x - 0.2, sb), linie([x, 0], [x, a], { breite: 3 }), sonne([x, a], [x + b, 0]), rechts([x, 0], [x + b, 0], [x, a], { r: 8 }),
    text([x, a / 2], `${nk(g)} m`, { dx: -6, anker: 'end' }), text([x + b / 2, 0], `${nk(sg)} m`, { dy: 13 }),
    linie([0, 0], [0, h], { breite: 3 }), sonne([0, h], [sb, 0]), rechts([0, 0], [sb, 0], [0, h], { r: 8 }),
    text([0, h / 2], 'h = ?', { dx: -6, anker: 'end', farbe: FARBE.hilf }), text([sb / 2, 0], `${nk(sb)} m`, { dy: 13 }),
  ], { label: `Zwei ähnliche Dreiecke: links Höhe ${nk(g)} m mit Schatten ${nk(sg)} m, rechts gesuchte Höhe mit Schatten ${nk(sb)} m`, breite: 290, hoehe: 160 });
}

export function spiegel({ a, e, d, h }) {
  const f = Math.max(1, (0.3 * h) / a), ee = e * f, aa = a * f;
  return svg([
    boden(-ee, d), linie([-ee, 0], [-ee, aa], { breite: 3 }), punkt([-ee, aa]), linie([d, 0], [d, h], { breite: 3 }),
    hilfe([-ee, aa], [0, 0]), hilfe([0, 0], [d, h]), linie([-ee * 0.12, 0], [ee * 0.12, 0], { farbe: '#0ea5e9', breite: 5 }),
    text([0, 0], 'Spiegel', { dy: 28, groesse: 12, farbe: FARBE.grau }),
    text([-ee, aa / 2], `${nk(a)} m`, { dx: -6, anker: 'end' }), text([-ee / 2, 0], `${nk(e)} m`, { dy: 13 }),
    text([d / 2, 0], `${nk(d)} m`, { dy: 13 }), text([d, h / 2], 'h = ?', { dx: 7, anker: 'start', farbe: FARBE.hilf }),
  ], { label: 'Person, Spiegel am Boden und das gespiegelte Objekt', breite: 260, hoehe: 160 });
}

export function foerster({ arm, stab, weg, h }) {
  // schematisch: der Arm ist im Verhältnis zur Entfernung sehr kurz
  const W = 10, H = 6, x = 3.4, y = (H * x) / W;
  return svg([
    punkt([0, 0]), text([0, 0], 'Auge', { dy: 14, groesse: 12 }),
    linie([0, 0], [W, H * 0.7], { farbe: FARBE.grau, strich: true }), linie([0, 0], [W, -H * 0.3], { farbe: FARBE.grau, strich: true }),
    linie([x, y * 0.7], [x, -y * 0.3], { breite: 3 }), linie([W, H * 0.7], [W, -H * 0.3], { breite: 4, farbe: FARBE.gruen }),
    text([x, y * 0.2], `${nk(stab)} m`, { dx: 7, anker: 'start' }), text([W, H * 0.2], 'h = ?', { dx: 8, anker: 'start', farbe: FARBE.hilf }),
    linie([0, -2.5], [x, -2.5], { farbe: FARBE.grau, breite: 1 }), text([x / 2, -2.5], `${nk(arm)} m`, { dy: 11, groesse: 13 }),
    linie([0, -3.8], [W, -3.8], { farbe: FARBE.grau, breite: 1 }), text([W * 0.65, -3.8], `${weg} m`, { dy: 11, groesse: 13 }),
  ], { label: 'Schema: Auge, senkrecht gehaltener Stab und Baum dahinter (nicht maßstäblich)', breite: 270, hoehe: 170 });
}

export function fluss({ a, b, c }) {
  const e = (b * c) / a, f = e / c < 0.45 ? c * 0.45 / e : 1, B = b * f, E = e * f;
  return svg([
    zug([[-c * 0.62, B], [c * 0.62, B], [c * 0.62, E], [-c * 0.62, E]], { zu: true, fuell: '#bae6fd', farbe: '#0284c7', breite: 1.2 }),
    linie([0, 0], [-c / 2, E], { farbe: FARBE.grau }), linie([0, 0], [c / 2, E], { farbe: FARBE.grau }),
    linie([-a / 2, B], [a / 2, B], { breite: 3 }), linie([-c / 2, E], [c / 2, E], { breite: 3 }),
    punkt([0, 0]), text([0, 0], 'S', { dy: 14 }), punkt([-c / 2, E], { farbe: FARBE.gruen, r: 5 }), punkt([c / 2, E], { farbe: FARBE.gruen, r: 5 }),
    text([0, E], `${c} m`, { dy: -12 }), text([0, B], `${a} m`, { dy: -11 }),
    hilfe([c * 0.56, B], [c * 0.56, E]), text([c * 0.56, (B + E) / 2], 'x', { dx: -9, farbe: FARBE.hilf }),
    hilfe([c * 0.56, 0], [c * 0.56, B], { farbe: FARBE.grau }), text([c * 0.56, B / 2], `${b} m`, { dx: 6, anker: 'start' }),
  ], { label: `Fluss zwischen zwei parallelen Ufern, davor der Peilpunkt S`, breite: 260, hoehe: 190 });
}

export function wand({ s, w, h }) {
  return svg([
    boden(-0.2 * s, s * 1.12),
    linie([0, 0], [0, h], { breite: 3, farbe: FARBE.gruen }), sonne([0, h], [s, w]), hilfe([0, 0], [s, 0]),
    zug([[s, 0], [s + s * 0.1, 0], [s + s * 0.1, Math.max(h * 0.8, w * 1.4)], [s, Math.max(h * 0.8, w * 1.4)]], { zu: true, fuell: '#e2e8f0', farbe: FARBE.grau }),
    hilfe([s, 0], [s, w]), linie([0, w], [s, w], { strich: true, farbe: FARBE.grau }),
    text([s / 2, 0], `${nk(s)} m`, { dy: 13 }), text([s, w / 2], `${nk(w)} m`, { dx: -6, anker: 'end' }),
    text([0, h / 2], 'h = ?', { dx: -7, anker: 'end', farbe: FARBE.hilf }),
  ], { label: `Baum, dessen Schatten ${nk(s)} m am Boden und ${nk(w)} m an der Wand misst`, breite: 250, hoehe: 160 });
}
