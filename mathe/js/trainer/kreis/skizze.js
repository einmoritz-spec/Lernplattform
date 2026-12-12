// Bausteine für Kreisskizzen (Kreis, Strecken, Winkelbögen, Beschriftungen)

import { FARBEN } from '../../ui/grafik.js';

export const BLAU = FARBEN[0], ROT = FARBEN[1], GRUEN = FARBEN[2], DUNKEL = '#0f172a', GRAU = '#64748b';
export const rad = (g) => (g * Math.PI) / 180;
export const auf = (R, g, m = [0, 0]) => [m[0] + R * Math.cos(rad(g)), m[1] + R * Math.sin(rad(g))];
export const plus = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1]];
export const minus = (p, q) => [p[0] - q[0], p[1] - q[1]];
const einheit = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };

export const strecke = (p, q, farbe = DUNKEL, breite = 2) => ({ punkte: [p, q], farbe, fuellen: false, breite });

// Bogen als Folge kurzer Strecken (Polygone werden sonst geschlossen)
export function bogenLinie(R, von, bis, m = [0, 0], farbe = GRAU, breite = 2) {
  const n = Math.max(8, Math.ceil(Math.abs(bis - von) / 4)), pts = [];
  for (let i = 0; i <= n; i++) pts.push(auf(R, von + ((bis - von) * i) / n, m));
  return pts.slice(1).map((p, i) => strecke(pts[i], p, farbe, breite));
}
export const kreisLinie = (R, m = [0, 0], farbe = GRAU) => ({ punkte: Array.from({ length: 120 }, (_, i) => auf(R, i * 3, m)), farbe, fuellen: false, breite: 2 });

// Winkelbogen am Scheitel S zwischen den Schenkeln nach P und Q (immer der Winkel unter 180°)
export function winkel(S, P, Q, farbe = ROT, recht = false, r = 24) {
  let a = Math.atan2(P[1] - S[1], P[0] - S[0]), b = Math.atan2(Q[1] - S[1], Q[0] - S[0]);
  const d = (((b - a) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  if (d > Math.PI) [a, b] = [b, a];
  return { x: S[0], y: S[1], a, b, r, farbe, recht };
}
// Beschriftung auf der Winkelhalbierenden
export function winkelText(S, P, Q, text, farbe = ROT, abstand = 1.15) {
  const u = einheit(minus(P, S)), v = einheit(minus(Q, S));
  let w = einheit(plus(u, v));
  if (!Number.isFinite(w[0]) || Math.hypot(u[0] + v[0], u[1] + v[1]) < 1e-6) w = [-u[1], u[0]];
  const p = plus(S, w, abstand);
  return { x: p[0], y: p[1], text, farbe, size: 13 };
}
// Punktname außen am Kreis (vom Mittelpunkt weg)
export function name(t, p, m = [0, 0], d = 0.45) {
  const u = einheit(minus(p, m));
  return { x: p[0] + u[0] * d, y: p[1] + u[1] * d, text: t, farbe: DUNKEL, size: 14 };
}
export const punkt = (p, farbe = DUNKEL, r = 3.5) => ({ x: p[0], y: p[1], farbe, r });
export const gr = (v) => `${String(+(+v).toFixed(1)).replace('.', ',')}°`;
export const zahl = (v, n = 2) => String(+(+v).toFixed(n)).replace('.', ',');
