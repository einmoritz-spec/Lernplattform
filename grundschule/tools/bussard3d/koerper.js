/* Form des Bussards als Abstandsfeld (unter 0 ist innen). Maße vom Seitenfoto (27 Bildpunkte je cm, Vogel 54 cm). */
"use strict";
const { klemm, mi, auf, V, kurve } = require("./rechnen.js");
/* Achse vom Schwanzansatz bis zum Hinterkopf: [x, y, Halbmesser oben (Rücken), unten (Bauch), seitlich] */
const ACHSE = [[-12.4, 11.9, 1.5, 2.8, 2.2], [-10, 13.4, 2.8, 4.5, 3.6], [-7, 15.3, 4.3, 6.0, 4.9], [-3.6, 17.7, 5.6, 6.8, 6.0], [0, 20.7, 6.8, 6.9, 6.7], [2.9, 24, 7.0, 6.5, 6.5], [4.7, 27.4, 6.1, 4.9, 5.4], [5.6, 30.2, 5.0, 3.9, 4.4], [6.2, 32.4, 3.8, 3.4, 3.6]];
const N = 90, S = [...Array(N + 1)].map((_, i) => { const u = i / N * (ACHSE.length - 1), a = kurve(ACHSE, u), b = kurve(ACHSE, Math.min(ACHSE.length - 1, u + .01)), c = kurve(ACHSE, Math.max(0, u - .01)), t = V.e([b[0] - c[0], b[1] - c[1], 0]); return { u, c: a, t, n: [-t[1], t[0], 0] }; });
/* Gelenke. HALS: Hals von A (Rumpf) bis H (Schädel), in js/bussard3d.js als Bogen nachgerechnet */
const SK = { HUEFTE: [-2.2, 15.4], KNIE: [-.6, 13.6, 4.5], FERSE: [-4.1, 6.7, 3.9], FUSS: [-.4, .75, 3.5], HALS_A: [2.9, 24], HALS_TA: [.50, .866], HALS_H: [6, 31.6], HALS_TH: [.28, .96], SCHWANZ: [-11.6, 12.3], KIEFER: [7.75, 32.25], SCHNABEL: [12.6, 30.2], ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const kugel = (p, m, r, w = 0) => { const x = p[0] - m[0], y = p[1] - m[1], c = Math.cos(w), s = Math.sin(w), q = [x * c + y * s, -x * s + y * c, p[2] - m[2]], a = Math.hypot(q[0] / r[0], q[1] / r[1], q[2] / r[2]), b = Math.hypot(q[0] / r[0] ** 2, q[1] / r[1] ** 2, q[2] / r[2] ** 2); return b < 1e-6 ? -Math.min(...r) : a * (a - 1) / b; };
const kegel = (p, a, b, r0, r1) => { const ab = V.p(b, a, -1), q = V.p(p, a, -1), t = klemm(V.k(q, ab) / V.k(ab, ab)); return [V.l(V.p(q, ab, -t)) - mi(r0, r1, t), t]; };
const weich = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const rumpf = p => { let d = 1e9; for (const s of S) { const x = p[0] - s.c[0], y = p[1] - s.c[1], a = x * s.t[0] + y * s.t[1]; if (Math.abs(a) > 7 && d < 3) continue; const b = x * s.n[0] + y * s.n[1], rb = b > 0 ? s.c[2] : s.c[3], rz = s.c[4], ra = Math.min(rb, rz) * .8, k0 = Math.hypot(a / ra, b / rb, p[2] / rz), k1 = Math.hypot(a / ra ** 2, b / rb ** 2, p[2] / rz ** 2), e = k1 < 1e-6 ? -ra : k0 * (k0 - 1) / k1; if (e < d) d = e; } return d; };
/* unter dem Auge läuft das Gesicht zum Schnabel hin schmal zu, Kopf und Kehle gemeinsam */
const schmal = p => [p[0], p[1], p[2] * (1 + 1.1 * auf(7.1, 9.1, p[0]) * auf(32.9, 31.95, p[1]) * auf(27.4, 30.6, p[1]))];
const kopf0 = require("./kopfform.js")({ kugel, kegel, weich }), kopf = p => kopf0(schmal(p));
const bein = (p, s) => kegel(p, [SK.KNIE[0] - 1.2, SK.KNIE[1] + .6, SK.KNIE[2] * s * .90], [SK.FERSE[0] - .5, SK.FERSE[1] + .2, SK.FERSE[2] * s], 3.3, 1.75);
const genau = p => { let d = rumpf(schmal(p)); if (p[1] > 26) d = weich(d, kopf(p), 1.6); if (p[1] < 20) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 1.5); return d; };
/* Das Feld einmal auf ein Raster gerechnet (halber Vogel genügt), danach wird nur noch abgelesen */
const KISTE = [[-15, 13], [3.5, 38.5], [-9.5, 9.5]], RH = .3, RN = [Math.ceil(30 / RH) + 2, Math.ceil(37 / RH) + 2, Math.ceil(10.5 / RH) + 2], RO = [-16, 2.5, 0]; let R = null;
const feld = p => { if (!R) { R = new Float32Array(RN[0] * RN[1] * RN[2]); let o = 0; for (let k = 0; k < RN[2]; k++) for (let j = 0; j < RN[1]; j++) for (let i = 0; i < RN[0]; i++) R[o++] = genau([RO[0] + i * RH, RO[1] + j * RH, k * RH]); }
  const q = [(p[0] - RO[0]) / RH, (p[1] - RO[1]) / RH, Math.abs(p[2]) / RH]; let aus = 0; const c = q.map((x, i) => { const y = klemm(x, 0, RN[i] - 1.001); aus += (x - y) ** 2; return y; }), i = c.map(Math.floor), f = c.map((x, k) => x - i[k]), g = (a, b, d) => R[((i[2] + d) * RN[1] + i[1] + b) * RN[0] + i[0] + a]; return mi(mi(mi(g(0, 0, 0), g(1, 0, 0), f[0]), mi(g(0, 1, 0), g(1, 1, 0), f[0]), f[1]), mi(mi(g(0, 0, 1), g(1, 0, 1), f[0]), mi(g(0, 1, 1), g(1, 1, 1), f[0]), f[1]), f[2]) + Math.sqrt(aus) * RH; };
const E = .16, normal = p => V.e([feld([p[0] + E, p[1], p[2]]) - feld([p[0] - E, p[1], p[2]]), feld([p[0], p[1] + E, p[2]]) - feld([p[0], p[1] - E, p[2]]), feld([p[0], p[1], p[2] + E]) - feld([p[0], p[1], p[2] - E])]);
/* Lage auf der Achse: u 0 Schwanzansatz bis 8 Schädel */
const lage = p => { let b = null, d = 1e9; for (const s of S) { const e = (p[0] - s.c[0]) ** 2 + (p[1] - s.c[1]) ** 2 - .5 * s.c[2]; if (e < d) { d = e; b = s; } } return b; };
/* Halsbogen in Ruhe, t 0 am Rumpf, 1 am Schädel */
const bogen = t => { const A = SK.HALS_A, H = SK.HALS_H, l = Math.hypot(H[0] - A[0], H[1] - A[1]) / 3, P = [A, [A[0] + SK.HALS_TA[0] * l, A[1] + SK.HALS_TA[1] * l], [H[0] - SK.HALS_TH[0] * l, H[1] - SK.HALS_TH[1] * l], H], a = 1 - t; return [0, 1].map(i => a * a * a * P[0][i] + 3 * a * a * t * P[1][i] + 3 * a * t * t * P[2][i] + t * t * t * P[3][i]); };
/* Knochen: 0 Rumpf, 1 bis 5 Hals, 6 Kopf, 7 Unterschnabel, 8 und 9 Bein rechts und links, 10 Schwanz → [a, b, Anteil von b] */
/* Mundspalt: Höhe der Linie, vom Schnabel weich bis zum Winkel unter dem Auge. Um KIEFER dreht der Unterschnabel, ein Stück hinter dem Winkel: so öffnet sich der Winkel rund */
const WINKEL = 8.75, SPALT = [[11.7, 31.52], [11.2, 31.72], [10.4, 31.93], [9.5, 32.02], [WINKEL, 31.98], [7.4, 31.8]];
const spalt = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
/* Anteil am Unterschnabel: am Winkel halb, von dort über WEICH cm nach oben ganz Schädel, nach unten ganz Kiefer. unten: Seite des Spalts, dy Abstand davon */
const WEICH = .9, kiefer = (x, unten, dy = 0) => { const g = auf(7.5, WINKEL, x), t = klemm((x - WINKEL) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.1, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < 17 && p[0] > -9) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .5 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < 21 || p[0] < -5) return p[0] < -10.5 ? [0, 10, auf(-10.5, -12.6, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 9) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 8) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  /* der Schädel selbst ist starr */ const starr = auf(1.4, .5, kopf(p)) * auf(28.2, 31.4, p[1] + .7 * (p[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  /* Kinn und Wange gehen mit dem Unterschnabel auf */ if (k > 5.9 && p[0] > 7.5) { const dy = p[1] - spalt(p[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(p[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, p[1] + .4 * (p[0] - 8))]; }
  return [i, i + 1, k - i];
}
module.exports = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };
