/* Säugetiere in 3D, Teil 1: Knochen und Haltung. Ohne Fremdbibliothek.
   Saeuger3D.haltung()          Ruhehaltung auf allen vieren, jedes Gelenk eine Zahl (Winkel im Bogenmaß, Längen in cm)
   Saeuger3D.geruest(gelenke)   Knochen einer Art: .rechne(h) gibt je Knochen Drehung und Ort, .matrizen für den Schattierer
   Blick +x, oben +y, rechte Seite des Tiers +z, Boden y = 0. */
globalThis.Saeuger3D = (() => {
"use strict";
const { sin, cos, min, max, abs, PI, sqrt, hypot, acos } = Math;
const auf = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, mi = (a, b, t) => a + (b - a) * t, klemm = (x, a, b) => min(b, max(a, x));
const v = { p: (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], m: (a, s) => [a[0] * s, a[1] * s, a[2] * s], k: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l: a => hypot(a[0], a[1], a[2]), e: a => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mi: (a, b, t) => [mi(a[0], b[0], t), mi(a[1], b[1], t), mi(a[2], b[2], t)] };
const q = { ein: [0, 0, 0, 1], a: (x, y, z, w) => { const s = sin(w / 2); return [x * s, y * s, z * s, cos(w / 2)]; }, mal: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], inv: a => [-a[0], -a[1], -a[2], a[3]], dreh: (a, p) => { const t = v.m(v.x(a, p), 2); return v.p(v.p(p, t, a[3]), v.x(a, t)); },
  von: (a, b) => { const c = v.x(a, b), w = 1 + v.k(a, b), l = hypot(c[0], c[1], c[2], w) || 1; return [c[0] / l, c[1] / l, c[2] / l, w / l]; },
  misch: (a, b, t) => { let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = d < 0 ? -1 : 1; d = abs(d); let x = 1 - t, y = t; if (d < .9995) { const w = acos(d), k = 1 / sin(w); x = sin((1 - t) * w) * k; y = sin(t * w) * k; } const r = [0, 1, 2, 3].map(i => a[i] * x + b[i] * y * s), l = hypot(...r); return r.map(i => i / l); },
  /* gier um die Hochachse, dann heben (+ nach oben), dann neigen */ gnr: (g, n, r) => q.mal(q.mal(q.a(0, 1, 0, g), q.a(0, 0, 1, n)), q.a(1, 0, 0, r)) };
const M = { mal: (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) r[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; return r; },
  blick: (o, z, u = [0, 1, 0]) => { const f = v.e(v.p(z, o, -1)), s = v.e(v.x(f, u)), w = v.x(s, f); return new Float32Array([s[0], w[0], -f[0], 0, s[1], w[1], -f[1], 0, s[2], w[2], -f[2], 0, -v.k(s, o), -v.k(w, o), v.k(f, o), 1]); },
  linse: (fov, a, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); },
  flach: (r, n, f) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]) };
/* Winkel: n hebt den vorderen Teil (Rücken streckt sich nach oben), d dreht nach links (+), r neigt nach rechts (+) */
const haltung = () => ({
  x: 0, y: 0, z: 0, dreh: 0,          // Standort des Beckens am Boden (x, z), y zusätzliche Höhe des Beckens, Blickrichtung
  nick: 0, roll: 0, gier: 0,          // Becken: vorn hoch (+), seitlich neigen, Hüfte drehen
  lende: [0, 0, 0], brust: [0, 0, 0], // Wirbelsäule [n, d, r] gegenüber dem Teil davor. Buckel: lende n negativ, dazu nick positiv
  hals: [0, 0, 0],                    // zusätzlich zum halben Weg zwischen Brust und Kopf
  kd: 0, kn: -.10, kr: 0,             // Kopf gegenüber der Standrichtung: drehen (+ links), heben, schräg legen. Unabhängig vom Rumpf
  kv: 0,                              // Hals strecken (cm)
  maul: 0, nase: 0, lid: 0, blick: [0, 0], // Maul 0 bis 1, Nase hebt sich beim Schnuppern (-1 bis 1), Lider zu 0 bis 1, Augen [seitlich, hoch] -1 bis 1
  ohr: [[0, 0], [0, 0]],              // je Ohr (rechts, links): [nach hinten legen 0 bis 1, drehen]
  schwanz: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], // je Glied [heben, seitlich nach links]
  /* Pfoten: vorn rechts, vorn links, hinten rechts, hinten links. x, y, z = Ballen in der Welt (Ruhe: siehe .stand). gier, nick (+ Finger hoch), roll, krumm 0 bis 1 (Finger einrollen).
     an: "brust" rechnet x, y, z und die Winkel im Gerüst der Brust (Maße der Vorlage), so wandern die Hände mit dem Körper */
  pfoten: [0, 1, 2, 3].map(() => ({ x: 0, y: 0, z: 0, gier: 0, nick: 0, roll: 0, krumm: 0, an: "" })), // dazu nach Wunsch kw (0 bis 1: Mittelfuß kippt nicht mehr von selbst mit) und kipp (Mittelfuß zusätzlich kippen, + nach hinten), pol [x, y, z] zieht Ellbogen oder Knie in diese Richtung, merk {} begrenzt, wie schnell sie schwenken, von hängt das ganze Bein an einen anderen Knochen (Fluke am Schwanz)
  atem: 0, straub: 0, wind: [0, 0, 0], zeit: 0 // Atem -1 bis 1, Fell sträuben 0 bis 1
});
const NAMEN = ["becken", "lende", "brust", "hals", "kopf", "kiefer", "ohrR", "ohrL", "schwanz0", "schwanz1", "schwanz2", "schwanz3", "schwanz4", "vorn0R", "vorn1R", "vorn2R", "vorn3R", "vorn0L", "vorn1L", "vorn2L", "vorn3L", "hinten0R", "hinten1R", "hinten2R", "hinten3R", "hinten0L", "hinten1L", "hinten2L", "hinten3L"], NR = Object.fromEntries(NAMEN.map((n, i) => [n, i]));
function geruest(g) {
  const sp = (p, s) => [p[0], p[1], p[2] * s], P0 = [g.becken, g.lende, g.brust, g.hals, g.kopf, g.kiefer, g.ohr, sp(g.ohr, -1), ...g.schwanz.slice(0, 5), ...[g.vorn, g.hinten].flatMap(b => [1, -1].flatMap(s => b.map(p => sp(p, s))))], N = NAMEN.length, mat = new Float32Array(N * 12);
  const BEIN = [["vorn", 1, 13], ["vorn", -1, 17], ["hinten", 1, 21], ["hinten", -1, 25]].map(([w, s, i]) => ({ vorn: w === "vorn", s, i, p: P0.slice(i, i + 4), a: v.l(v.p(P0[i + 1], P0[i], -1)), b: v.l(v.p(P0[i + 2], P0[i + 1], -1)), pol: (() => { const r = v.e(v.p(P0[i + 2], P0[i], -1)), k = v.p(P0[i + 1], P0[i], -1); return v.e(v.p(k, r, -v.k(k, r))); })() }));
  /* Ballen in Ruhe, wenn das Tier bei (x, z) in Richtung dreh steht */
  const stand = (i, x = 0, z = 0, dreh = 0) => { const p = BEIN[i].p[3], o = q.dreh(q.a(0, 1, 0, dreh), [p[0], 0, p[2]]); return [x + o[0], 0, z + o[2]]; };
  function rechne(h) {
    const R = [], P = []; const setz = (i, r, von) => { R[i] = r; P[i] = v.p(q.dreh(R[von], v.p(P0[i], P0[von], -1)), P[von]); };
    const rd = q.a(0, 1, 0, h.dreh), o = q.dreh(rd, [P0[0][0], 0, 0]); R[0] = q.mal(rd, q.gnr(h.gier, h.nick, h.roll)); P[0] = [h.x + o[0], P0[0][1] + h.y, h.z + o[2]];
    setz(1, q.mal(R[0], q.gnr(h.lende[1], h.lende[0], h.lende[2])), 0); setz(2, q.mal(R[1], q.gnr(h.brust[1], h.brust[0], h.brust[2])), 1);
    const kopf = q.mal(rd, q.gnr(h.kd, h.kn, h.kr)); setz(3, q.mal(q.misch(R[2], kopf, .5), q.gnr(h.hals[1], h.hals[0], h.hals[2])), 2); setz(4, kopf, 3); if (h.kv) P[4] = v.p(P[4], q.dreh(R[3], [h.kv, h.kv * .25, 0]));
    setz(5, q.mal(kopf, q.a(0, 0, 1, -h.maul * .62)), 4); for (let i = 0; i < 2; i++) { const s = i ? -1 : 1, [l, d] = h.ohr[i]; setz(6 + i, q.mal(kopf, q.mal(q.a(0, 1, 0, s * (d + l * .5)), q.mal(q.a(0, 0, 1, l * .75), q.a(1, 0, 0, s * l * .35)))), 4); }
    for (let i = 0; i < 5; i++) { const von = i ? 7 + i : 0; setz(8 + i, q.mal(R[von], q.gnr(-h.schwanz[i][1], -h.schwanz[i][0], 0)), von); }
    BEIN.forEach((B, j) => { const f = h.pfoten[j], i = B.i, von = f.von ? NR[f.von] : B.vorn ? 2 : 0; let ballen = [f.x, f.y + B.p[3][1], f.z], rf = q.mal(q.a(0, 1, 0, f.gier), q.mal(q.a(0, 0, 1, f.nick), q.a(1, 0, 0, f.roll))); if (f.an) { const k = NR[f.an]; ballen = v.p(q.dreh(R[k], v.p([f.x, f.y, f.z], P0[k], -1)), P[k]); rf = q.mal(R[k], rf); }
      setz(i, R[von], von);
      /* Mittelfuß (Hund, Hirsch, Hase): steht steil und kippt mit, wenn der Körper über den Fuß zieht oder sich senkt. Zehen bleiben flach */
      const kipp = (g.mittelfuss || [0, 0])[B.vorn ? 0 : 1]; let mf = rf; if (kipp || f.kw || f.kipp) { const h0 = v.p(B.p[0], B.p[3], -1), h1 = q.dreh(q.inv(f.an ? rf : rd), v.p(P[i], ballen, -1)), w = Math.atan2(h1[0], max(2, h1[1])) - Math.atan2(h0[0], h0[1]), eng = max(0, 1 - v.l(h1) / v.l(h0)); mf = q.mal(rf, q.a(0, 0, 1, (kipp ? klemm(-w * kipp + (B.vorn ? -.6 : 1.5) * eng, -1.1, 1.3) * (1 - (f.kw || 0)) : 0) + (f.kipp || 0))); }
      const enk = v.p(ballen, q.dreh(mf, v.p(B.p[2], B.p[3], -1))); let ab = v.p(enk, P[i], -1), l = v.l(ab); const L = B.a + B.b;
      /* Schulter gleitet mit, wenn das Ziel weit weg ist */ if (l > L * .97) { const k = min(B.vorn ? 3 : 1.2, l - L * .97); P[i] = v.p(P[i], ab, k / l); ab = v.p(enk, P[i], -1); l = v.l(ab); }
      const r = v.m(ab, 1 / l); l = klemm(l, abs(B.a - B.b) + .4, L * .999); const c = klemm((B.a * B.a + l * l - B.b * B.b) / (2 * B.a * l), -1, 1), ho = B.a * sqrt(max(0, 1 - c * c));
      /* Ellbogen und Knie knicken dorthin, wohin sie auch in der Vorlage zeigen */ let pol = q.dreh(R[von], B.pol); if (f.pol) pol = v.p(pol, q.dreh(rd, f.pol)); pol = v.p(pol, r, -v.k(pol, r)); pol = v.e(pol);
      /* merk: das Knie darf nur so schnell um die Beinachse schwenken, wie seit dem letzten Bild Zeit war; sonst springt es, wenn der Fuß über die Hüfte hinausgreift */
      if (f.merk) { const m = f.merk; if (m.p && h.zeit >= m.t) { let a = v.p(m.p, r, -v.k(m.p, r)); if (v.l(a) > .05) { a = v.e(a); const quer = v.x(r, a); let w = Math.atan2(v.k(pol, quer), v.k(pol, a)); const g = 11 * (h.zeit - m.t); if (abs(w) > 2.5) w = abs(w) * (q.dreh(q.inv(rd), quer)[2] * B.s >= 0 ? 1 : -1); if (abs(w) > g) { w = klemm(w, -g, g); pol = v.p(v.m(a, cos(w)), quer, sin(w)); } } } m.p = pol; m.t = h.zeit; }
      const knie = v.p(v.p(P[i], r, B.a * c), pol, ho), ende = v.p(P[i], r, l);
      /* Drehung: Knochenachse und Beugeebene */ const ebene = (a, n) => { const X = v.e(a), Z = v.e(v.p(n, X, -v.k(n, X))), Y = v.x(Z, X); return [X, Y, Z]; }, qa = ([X, Y, Z]) => { const m = X[0] + Y[1] + Z[2]; let r; if (m > 0) { const s = sqrt(m + 1) * 2; r = [(Y[2] - Z[1]) / s, (Z[0] - X[2]) / s, (X[1] - Y[0]) / s, s / 4]; } else if (X[0] > Y[1] && X[0] > Z[2]) { const s = sqrt(1 + X[0] - Y[1] - Z[2]) * 2; r = [s / 4, (Y[0] + X[1]) / s, (Z[0] + X[2]) / s, (Y[2] - Z[1]) / s]; } else if (Y[1] > Z[2]) { const s = sqrt(1 + Y[1] - X[0] - Z[2]) * 2; r = [(Y[0] + X[1]) / s, s / 4, (Z[1] + Y[2]) / s, (Z[0] - X[2]) / s]; } else { const s = sqrt(1 + Z[2] - X[0] - Y[1]) * 2; r = [(Z[0] + X[2]) / s, (Z[1] + Y[2]) / s, s / 4, (X[1] - Y[0]) / s]; } return r; };
      const n0 = v.x(v.p(B.p[1], B.p[0], -1), v.p(B.p[2], B.p[1], -1)), n1 = v.x(v.p(knie, P[i], -1), v.p(ende, knie, -1)); const wie = (a, b) => q.mal(qa(ebene(b, n1)), q.inv(qa(ebene(a, n0))));
      R[i] = wie(v.p(B.p[1], B.p[0], -1), v.p(knie, P[i], -1)); R[i + 1] = wie(v.p(B.p[2], B.p[1], -1), v.p(ende, knie, -1)); P[i + 1] = knie; R[i + 2] = mf; P[i + 2] = ende; if (kipp) { P[i + 3] = ballen; R[i + 3] = q.mal(rf, q.a(0, 0, 1, -f.krumm * 1.25)); } else setz(i + 3, q.mal(rf, q.a(0, 0, 1, -f.krumm * 1.25)), i + 2); });
    /* auf { q, c, w }: das ganze Tier samt Pfoten und Kopf drehen (q) und den Punkt c dabei nach w bringen, etwa an einen Stamm */ if (h.auf) for (let i = 0; i < N; i++) { R[i] = q.mal(h.auf.q, R[i]); P[i] = v.p(q.dreh(h.auf.q, v.p(P[i], h.auf.c, -1)), h.auf.w); }
    for (let i = 0; i < N; i++) { const X = q.dreh(R[i], [1, 0, 0]), Y = q.dreh(R[i], [0, 1, 0]), Z = q.dreh(R[i], [0, 0, 1]), t = v.p(P[i], q.dreh(R[i], P0[i]), -1); mat.set([X[0], Y[0], Z[0], t[0], X[1], Y[1], Z[1], t[1], X[2], Y[2], Z[2], t[2]], i * 12); }
    return { R, P, mat };
  }
  /* Punkt der Vorlage, der an einem Knochen hängt, in der Welt */
  const punkt = (G, name, p) => { const i = typeof name === "string" ? NR[name] : name; return v.p(q.dreh(G.R[i], v.p(p, P0[i], -1)), G.P[i]); };
  return { rechne, stand, punkt, P0, BEIN, N };
}
return { haltung, geruest, NAMEN, NR, v, q, M, auf, mi, klemm };
})();
