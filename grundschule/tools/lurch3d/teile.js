/* Hilfen für die Datenblätter */
"use strict";
const auf = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, M = (a, b, t) => { t = Math.min(1, Math.max(0, t)); return a.map((x, i) => x + (b[i] - x) * t); };
/* Musterfelder weich vereinen: zwei nahe Flecken fließen zusammen */
const blob = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * .25; };
/* Umriss an der Stelle x: [Mitte y, halbe Höhe, halbe Breite] */
const glatt = X => x => { let i = 0; while (i < X.length - 2 && x > X[i + 1][0]) i++; const t = Math.min(1, Math.max(0, (x - X[i][0]) / (X[i + 1][0] - X[i][0]))); return [1, 2, 3].map(m => X[i][m] + (X[i + 1][m] - X[i][m]) * t); };
/* Hand oder Fuß: Ballen und Zehen im Fächer um die Richtung des letzten Gliedes. laengen: Anteil je Zehe von innen nach außen */
function fuss(b, g, F) {
  const [, , H, B, Z] = g, w0 = Math.atan2(Z[2] - B[2], Z[0] - B[0]), n = F.zehen, L = F.laengen || (n === 4 ? [.72, 1, .98, .70] : [.62, .92, 1.08, 1, .68]), y = F.boden ?? F.dick, T = [{ k: b + "2", z: [H, B, F.handr * .78, F.handr * .8, .62], w: .16, fuss: 1 }, { k: b + "2", e: [B, [F.handr * 1.15, F.handr * .55, F.handr * 1.15]], w: .14, fuss: 1 }], ORT = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1, w = w0 + u * F.faecher / 2 * Math.PI / 180, l = F.lang * L[i], d = [Math.cos(w), 0, Math.sin(w)], a = [B[0] + d[0] * F.handr * .7, B[1] - .02, B[2] + d[2] * F.handr * .7], m = [a[0] + d[0] * l * .55, y * 1.5 + (B[1] - y) * .4, a[2] + d[2] * l * .55], e = [a[0] + d[0] * l, y, a[2] + d[2] * l]; ORT.push([a, m, e]); T.push({ k: b + "3", strang: [[...a, F.dick * 1.12], [...m, F.dick * .95], [...e, F.dick * (F.kuppe || .80)]], w: F.w || .09, fuss: 1 }); }
  T.orte = ORT; return T;
}
/* Tupfen: Abstand zur nächsten von vielen versetzten Mitten (Weite d), dazu eine Zufallszahl je Tupfen. Ergibt d - Abstand als Feld: r - zellen(…).a */
const zu = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
function zellen(x, y, d, streu = .7) { const i = Math.floor(x / d), k = Math.floor(y / d); let a = 9, z = 0; for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const I = i + m, K = k + n, h = Math.hypot(x - (I + .5 + (zu(I, K) - .5) * streu) * d, y - (K + .5 + (zu(K, I + 9) - .5) * streu) * d); if (h < a) { a = h; z = zu(I + 3, K + 5); } } return { a, z }; }
module.exports = { zellen, zu, auf, M, blob, glatt, fuss };
