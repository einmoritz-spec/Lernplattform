/* Lurche in 3D, Teil 1: Knochen und Haltung. Rechenhilfen (v, q, M) kommen aus saeuger3d-knochen.js.
     Lurch3D.geruest(art).rechne(haltung) → { R, P, mat }
   Achse als eine Kette vom Schwanzende bis zur Nase, Becken in der Mitte. Beine stehen als Richtungen ihrer vier Glieder in der Welt, so lassen sich Sitzen, Springen und Schwimmen weich mischen.
   Blick +x, oben +y, rechte Seite +z. */
globalThis.Lurch3D = (() => {
"use strict";
const { v, q } = Saeuger3D, { sqrt, max, min, abs } = Math;
const KETTE = ["S7", "S6", "S5", "S4", "S3", "S2", "S1", "S0", "W0", "W1", "W2", "W3", "K"];
const NAMEN = [...KETTE, "U", "BR", "BL", ...["v", "h"].flatMap(b => ["R", "L"].flatMap(s => [0, 1, 2, 3].map(i => b + i + s))), ...["R", "L"].flatMap(s => [0, 1, 2].map(i => "k" + i + s))], NR = Object.fromEntries(NAMEN.map((n, i) => [n, i]));
/* Drehung aus zwei Achsen: Richtung d und Oben u */
const lage = (d, u) => { const X = v.e(d), Z = v.e(v.x(X, u)), Y = v.x(Z, X), m = X[0] + Y[1] + Z[2]; if (m > 0) { const s = sqrt(m + 1) * 2; return [(Y[2] - Z[1]) / s, (Z[0] - X[2]) / s, (X[1] - Y[0]) / s, s / 4]; } if (X[0] > Y[1] && X[0] > Z[2]) { const s = sqrt(1 + X[0] - Y[1] - Z[2]) * 2; return [s / 4, (Y[0] + X[1]) / s, (Z[0] + X[2]) / s, (Y[2] - Z[1]) / s]; } if (Y[1] > Z[2]) { const s = sqrt(1 + Y[1] - X[0] - Z[2]) * 2; return [(Y[0] + X[1]) / s, s / 4, (Z[1] + Y[2]) / s, (Z[0] - X[2]) / s]; } const s = sqrt(1 + Z[2] - X[0] - Y[1]) * 2; return [(Z[0] + X[2]) / s, (Z[1] + Y[2]) / s, s / 4, (X[1] - Y[0]) / s]; };
const haltung = () => ({ x: 0, y: 0, z: 0, q: [0, 0, 0, 1], /* Becken: Ort und Drehung */ w: [[0, 0, 0], [0, 0, 0], [0, 0, 0]], /* W1 bis W3: [heben, drehen, neigen] */ k: [0, 0, 0], s: Array.from({ length: 8 }, () => [0, 0]), /* Schwanz [heben, seitlich] */
  bein: [null, null, null, null], /* v rechts, v links, h rechts, h links: { d: [vier Richtungen], u: [vier Oben], o: Oben im Ruhezustand der Vorlage } in der Welt, null = wie Vorlage am Körper */
  kehle: 0, blase: 0, kiemen: 0, lid: 0, augenein: 0, blick: [0, 0], maul: 0, zeit: 0, strom: 0 });
function geruest(art) {
  const g = art.gelenke, AX = g.achse, N = NAMEN.length, P0 = [], VON = [], sp = (p, s) => [p[0], p[1], (p[2] || 0) * s], mat = new Float32Array(N * 12);
  /* Drehpunkt: beim Schwanz das vordere, beim Rumpf das hintere Ende des Gliedes */
  KETTE.forEach((n, i) => { P0[i] = i < 8 ? sp(AX[i + 1], 1) : sp(AX[i], 1); VON[i] = i === 8 ? -1 : i < 8 ? i + 1 : i - 1; }); const K = NR.K, setz = (n, p, von) => { P0[NR[n]] = p; VON[NR[n]] = von; }; setz("U", sp(g.kehle || AX[12], 1), K); for (const s of [1, -1]) { const S = s > 0 ? "R" : "L"; setz("B" + S, sp(g.blase || AX[12], s), K); for (let i = 0; i < 3; i++) setz("k" + i + S, sp((g.kiemen || [])[i] || AX[12], s), K); }
  const BEIN = ["v", "h"].flatMap(b => [1, -1].map(s => { const S = s > 0 ? "R" : "L", p = (g[b === "v" ? "vorn" : "hinten"] || Array(5).fill(AX[b === "v" ? 11 : 8])).map(x => sp(x, s)); [0, 1, 2, 3].forEach(i => setz(b + i + S, p[i], i ? NR[b + (i - 1) + S] : NR[b === "v" ? (g.schulter || "W3") : "W0"])); const d = [0, 1, 2, 3].map(i => v.e(v.p(p[i + 1], p[i], -1))), l = [0, 1, 2, 3].map(i => v.l(v.p(p[i + 1], p[i], -1))); /* Oben der Vorlage: Oberteil und Unterteil über die Beugeachse, Hand und Finger nach oben */ const n = v.e(v.x(d[0], d[1])); return { vorn: b === "v", s, i: NR[b + "0" + S], p, d, l, n, u: [n, n, [0, 1, 0], [0, 1, 0]], da: !!g[b === "v" ? "vorn" : "hinten"] }; }));
  const ORD = [8, 7, 6, 5, 4, 3, 2, 1, 0, 9, 10, 11, 12], R = [], P = [];
  function rechne(h) {
    const fk = (i, r) => { const o = VON[i]; R[i] = r; P[i] = v.p(P[o], q.dreh(R[o], v.p(P0[i], P0[o], -1))); };
    for (const i of ORD) { if (i === 8) { R[8] = h.q; P[8] = [h.x, P0[8][1] + h.y, h.z]; } else if (i < 8) { const s = h.s[7 - i]; fk(i, q.mal(R[i + 1], q.gnr(-s[1], -s[0], 0))); } else { const w = i === 12 ? h.k : h.w[i - 9]; fk(i, q.mal(R[i - 1], q.gnr(w[1], w[0], w[2]))); } }
    for (const n of ["U", "BR", "BL"]) fk(NR[n], R[K]); for (const [S, s] of [["R", 1], ["L", -1]]) for (let i = 0; i < 3; i++) { const w = h.kiemen + .07 * Math.sin(h.zeit * 1.7 + i * 1.3 + s) + h.strom * .5; fk(NR["k" + i + S], q.mal(R[K], q.gnr(s * w * .9, .10 * Math.sin(h.zeit * 1.3 + i), 0))); }
    BEIN.forEach((B, j) => { const b = h.bein[j]; for (let i = 0; i < 4; i++) { const k = B.i + i, o = VON[k]; P[k] = v.p(P[o], q.dreh(R[o], v.p(P0[k], P0[o], -1))); if (!b) R[k] = R[o]; else R[k] = q.mal(lage(b.d[i], b.u[i]), q.inv(lage(B.d[i], (b.o || B.u)[i]))); } });
    for (let i = 0; i < N; i++) { const s = i === NR.U ? [1 + h.kehle * .25, 1 + h.kehle, 1 + h.kehle * .35] : i === NR.BR || i === NR.BL ? Array(3).fill(max(.001, h.blase)) : [1, 1, 1], X = v.m(q.dreh(R[i], [1, 0, 0]), s[0]), Y = v.m(q.dreh(R[i], [0, 1, 0]), s[1]), Z = v.m(q.dreh(R[i], [0, 0, 1]), s[2]), o = P0[i], t = [0, 1, 2].map(m => P[i][m] - X[m] * o[0] - Y[m] * o[1] - Z[m] * o[2]); mat.set([X[0], Y[0], Z[0], t[0], X[1], Y[1], Z[1], t[1], X[2], Y[2], Z[2], t[2]], i * 12); }
    return { R, P, mat };
  }
  const punkt = (G, n, p) => { const i = NR[n]; return v.p(G.P[i], q.dreh(G.R[i], v.p(p, P0[i], -1))); };
  /* Zwei Glieder zum Ziel lösen: gibt { d, u } für ein Bein. pol zeigt zum Ellbogen oder Knie */
  const greif = (j, wurzel, ziel, pol, hand, zehen, oben = [0, 1, 0]) => { const B = BEIN[j], a = B.l[0], b = B.l[1]; let ab = v.p(ziel, wurzel, -1), l = v.l(ab); const r = v.m(ab, 1 / l); l = min((a + b) * .995, max(abs(a - b) + .02, l)); const c = min(1, max(-1, (a * a + l * l - b * b) / (2 * a * l))), P = v.e(v.p(pol, r, -v.k(pol, r))), knie = v.p(v.m(r, a * c), P, a * sqrt(max(0, 1 - c * c))), d0 = v.e(knie), d1 = v.e(v.p(v.m(r, l), knie, -1)), n = v.e(v.x(d0, d1)); return { d: [d0, d1, hand, zehen], u: [n, n, oben, oben] }; };
  return { rechne, punkt, BEIN, P0, greif, N };
}
return { KETTE, NAMEN, NR, haltung, geruest, lage };
})();
