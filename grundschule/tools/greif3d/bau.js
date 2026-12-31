/* Werkzeug für die Art-Dateien: Abstandsfeld, Körperachse, Halsbogen, Schnabelnetze. Nichts hier gehört zu einer bestimmten Art. */
"use strict";
const { klemm, mi, V, kurve } = require("./rechnen.js");
/* ---------- Grundkörper ---------- */
const kugel = (p, m, r, w = 0) => { const x = p[0] - m[0], y = p[1] - m[1], c = Math.cos(w), s = Math.sin(w), q = [x * c + y * s, -x * s + y * c, p[2] - m[2]], a = Math.hypot(q[0] / r[0], q[1] / r[1], q[2] / r[2]), b = Math.hypot(q[0] / r[0] ** 2, q[1] / r[1] ** 2, q[2] / r[2] ** 2); return b < 1e-6 ? -Math.min(...r) : a * (a - 1) / b; };
const kegel = (p, a, b, r0, r1) => { const ab = V.p(b, a, -1), q = V.p(p, a, -1), t = klemm(V.k(q, ab) / V.k(ab, ab)); return [V.l(V.p(q, ab, -t)) - mi(r0, r1, t), t]; };
const weich = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
/* Rumpf aus Ellipsenscheiben entlang der Achse. ACHSE: [x, y, oben, unten, seitlich]. lage(p): nächste Stelle, u 0 Schwanzansatz bis Ende Hinterkopf */
function achse(ACHSE) {
  const N = 90, S = [...Array(N + 1)].map((_, i) => { const u = i / N * (ACHSE.length - 1), a = kurve(ACHSE, u), b = kurve(ACHSE, Math.min(ACHSE.length - 1, u + .01)), c = kurve(ACHSE, Math.max(0, u - .01)), t = V.e([b[0] - c[0], b[1] - c[1], 0]); return { u, c: a, t, n: [-t[1], t[0], 0] }; });
  const rumpf = p => { let d = 1e9; for (const s of S) { const x = p[0] - s.c[0], y = p[1] - s.c[1], a = x * s.t[0] + y * s.t[1]; if (Math.abs(a) > 7 && d < 3) continue; const b = x * s.n[0] + y * s.n[1], rb = b > 0 ? s.c[2] : s.c[3], rz = s.c[4], ra = Math.min(rb, rz) * .8, k0 = Math.hypot(a / ra, b / rb, p[2] / rz), k1 = Math.hypot(a / ra ** 2, b / rb ** 2, p[2] / rz ** 2), e = k1 < 1e-6 ? -ra : k0 * (k0 - 1) / k1; if (e < d) d = e; } return d; };
  const lage = p => { let b = null, d = 1e9; for (const s of S) { const e = (p[0] - s.c[0]) ** 2 + (p[1] - s.c[1]) ** 2 - .5 * s.c[2]; if (e < d) { d = e; b = s; } } return b; };
  return { rumpf, lage };
}
/* Das Feld einmal auf ein Raster gerechnet (halber Vogel genügt), danach wird nur noch abgelesen. KISTE [[x0, x1], [y0, y1], [-z, z]] */
function feld(genau, KISTE, RH = .3) {
  const RN = [0, 1, 2].map(k => Math.ceil((k < 2 ? KISTE[k][1] - KISTE[k][0] + 2 : KISTE[2][1] + 1) / RH) + 2), RO = [KISTE[0][0] - 1, KISTE[1][0] - 1, 0]; let R = null;
  const f = p => { if (!R) { R = new Float32Array(RN[0] * RN[1] * RN[2]); let o = 0; for (let k = 0; k < RN[2]; k++) for (let j = 0; j < RN[1]; j++) for (let i = 0; i < RN[0]; i++) R[o++] = genau([RO[0] + i * RH, RO[1] + j * RH, k * RH]); }
    const q = [(p[0] - RO[0]) / RH, (p[1] - RO[1]) / RH, Math.abs(p[2]) / RH]; let aus = 0; const c = q.map((x, i) => { const y = klemm(x, 0, RN[i] - 1.001); aus += (x - y) ** 2; return y; }), i = c.map(Math.floor), f = c.map((x, k) => x - i[k]), g = (a, b, d) => R[((i[2] + d) * RN[1] + i[1] + b) * RN[0] + i[0] + a]; return mi(mi(mi(g(0, 0, 0), g(1, 0, 0), f[0]), mi(g(0, 1, 0), g(1, 1, 0), f[0]), f[1]), mi(mi(g(0, 0, 1), g(1, 0, 1), f[0]), mi(g(0, 1, 1), g(1, 1, 1), f[0]), f[1]), f[2]) + Math.sqrt(aus) * RH; };
  const E = .16, normal = p => V.e([f([p[0] + E, p[1], p[2]]) - f([p[0] - E, p[1], p[2]]), f([p[0], p[1] + E, p[2]]) - f([p[0], p[1] - E, p[2]]), f([p[0], p[1], p[2] + E]) - f([p[0], p[1], p[2] - E])]);
  return { feld: f, normal };
}
/* Halsbogen in Ruhe, t 0 am Rumpf, 1 am Schädel, aus SK.HALS_A, HALS_TA, HALS_H, HALS_TH */
const bogen = SK => t => { const A = SK.HALS_A, H = SK.HALS_H, l = Math.hypot(H[0] - A[0], H[1] - A[1]) * (SK.HALS_GRIFF || 1 / 3), P = [A, [A[0] + SK.HALS_TA[0] * l, A[1] + SK.HALS_TA[1] * l], [H[0] - SK.HALS_TH[0] * l, H[1] - SK.HALS_TH[1] * l], H], a = 1 - t; return [0, 1].map(i => a * a * a * P[0][i] + 3 * a * a * t * P[1][i] + 3 * a * t * t * P[2][i] + t * t * t * P[3][i]); };
/* Netze für Schnabel, Lippen, Lider: M { P, N, C, K, D } wird gefüllt. K Knochen (ganz plus Anteil am nächsten), zu(i) Punkt, von dem die Normale wegzeigt */
const gitter = M => (P, w, farbe, kn, zu) => { const o = M.P.length, h = P.length / w, N = P.map(() => [0, 0, 0]), D = []; for (let i = 0; i < h - 1; i++) for (let j = 0; j < w - 1; j++) { const a = i * w + j; D.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } for (let i = 0; i < D.length; i += 3) { const [a, b, c] = [D[i], D[i + 1], D[i + 2]], n = V.x(V.p(P[b], P[a], -1), V.p(P[c], P[a], -1)); for (const q of [a, b, c]) N[q] = V.p(N[q], n); } P.forEach((p, i) => { let n = V.e(N[i]); if (V.k(n, V.p(p, zu(i), -1)) < 0) n = V.m(n, -1); M.P.push(p); M.N.push(n); M.C.push(farbe(p, i)); M.K.push(Array.isArray(kn) ? kn[i] : kn); }); D.forEach(x => M.D.push(x + o)); };
/* fester Zufall je Nummer, -1 bis 1 */
const wuerfel = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
module.exports = { kugel, kegel, weich, achse, feld, bogen, gitter, wuerfel };
