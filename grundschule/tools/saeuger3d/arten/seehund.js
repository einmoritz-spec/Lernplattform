/* Seehund, Vorlage für Robben. Liegt auf dem Bauch, Einheit rund 3,3 cm. Keine Büschel: das kurze, glatte Fell zeichnet die Haut selbst (glanz) */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js");
/* Flecken: Punkte in einem verwackelten Gitter. Gibt Abstand zum Rand des nächsten Flecks (kleiner 0 = drin) und seine Zufallszahl */
const zahl = (x, y, z, n) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177) + Math.imul(n, 974634777) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); h = Math.imul(h ^ h >>> 15, 668265263); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const fleck = (p, f, n, voll) => { const q = p.map(x => x * f), c = q.map(Math.floor); let b = 9, w = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const [x, y, z] = [c[0] + i, c[1] + j, c[2] + k]; if (zahl(x, y, z, n) > voll) continue; const r = .24 + .30 * zahl(x, y, z, n + 1), d = Math.hypot((x + zahl(x, y, z, n + 2) - q[0]) * .8, y + zahl(x, y, z, n + 3) - q[1], z + zahl(x, y, z, n + 4) - q[2]) - r; if (d < b) { b = d; w = zahl(x, y, z, n + 5); } } return [b, w]; };
/* Dunkle Punkte, aus denen die Schnurrhaare wachsen */
const tupfen = (c, [x, y, z], kopf, [mx, my]) => { if (!kopf || x < mx - 1.3 || x > mx + 1.5 || Math.abs(z) < .6) return c; const u = (x - mx) / .52, v = (y - my) / .36, j = Math.round(v), i = Math.round(u - j * .5); if (Math.abs(j) > 2) return c; return M(c, [58, 52, 47], .6 * auf(.42, .16, Math.hypot(u - j * .5 - i, (v - j) * .75))); };
/* Bauch: breiter, flacher Schlauch unten im Rumpf. Der Speck drückt sich am Boden platt und quillt seitlich heraus. f: Breite, h: tiefster Punkt */
const bauch = (f = 1, h = -.35) => ({ k: "lende", r: [[-15.5, h + 2.9, 1.9, 3.0 * f], [-12, h + 2.6, 2.4, 5.4 * f], [-6, h + 2.6, 2.6, 7.3 * f], [0, h + 2.7, 2.7, 7.9 * f], [5.5, h + 2.7, 2.7, 7.2 * f], [9.5, h + 3.0, 2.5, 5.2 * f], [11.5, h + 3.6, 1.9, 3.2 * f]], w: 1.6 });
/* Augenlider: Wülste rund um das Auge, oben dicker, dazu eine flache Mulde, in der es sitzt. m: Mitte des Auges, n: Blickrichtung, r: Radius */
const lider = (m, n, r, dick = .25) => {
  const L = Math.hypot(...n), N = n.map(x => x / L), h = Math.hypot(N[0], N[2]), X = [N[2] / h, 0, -N[0] / h], Y = [-N[1] * N[0] / h, h, -N[1] * N[2] / h]; /* X zur Nase, Y nach oben */
  const ort = (w, a, vor) => m.map((x, i) => x + r * (a * (Math.cos(w) * X[i] + Math.sin(w) * Y[i]) + vor * N[i])), G = Math.PI / 180;
  const bogen = (von, bis, zahl, a, vor, d) => Array.from({ length: zahl }, (_, i) => { const w = k => (von + (bis - von) * k / zahl) * G, u = k => .55 + .45 * Math.sin(Math.PI * k / zahl); return { k: "kopf", z: [ort(w(i), a, vor), ort(w(i + 1), a, vor), d * u(i), d * u(i + 1)], w: .22 }; });
  return [...bogen(-12, 192, 6, .97, .47, dick * 1.2), ...bogen(192, 348, 5, 1.0, .38, dick * .9)];
};
/* Farbe dazu: dunkler, feuchter Lidrand und eine weiche Falte über dem Oberlid */
const lidfarbe = (c, p, m, n, r, kopf, rand = [38, 33, 30], st = 1) => { if (!kopf) return c; const L = Math.hypot(...n), d = [p[0] - m[0], p[1] - m[1], Math.abs(p[2]) - m[2]], t = (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]) / L; if (t < -.4 * r) return c; const q = Math.sqrt(Math.max(0, d[0] ** 2 + d[1] ** 2 + d[2] ** 2 - t * t)) / r; c = M(c, rand, auf(1.2, .92, q) * .75 * st); return c.map(v => v * (1 - .20 * st * auf(.24, .05, Math.abs(q - 1.62)) * auf(-.1, .5, d[1] / r)) * (1 - .07 * st * auf(.3, .08, Math.abs(q - 1.55)) * auf(.1, -.4, d[1] / r))); };
module.exports = bau({
  name: "Seehund", latein: "Phoca vitulina", laenge_cm: 150, massstab: 3.3, bauart: "robbe", glanz: .45, ohnefell: true, glatt: .6, nasenweich: true,
  rumpf: [[-20.5, 5.2, 1.7, 1.5], [-17.5, 7.9, .7, 3.4], [-14, 10.6, .1, 5.3], [-8, 13.6, 0, 7.4], [-1, 15.0, 0, 8.3], [5, 14.6, .1, 7.8], [9.5, 13.4, .7, 6.4], [12, 13.0, 2.0, 5.3]],
  hals: [[8, 7.4, 5.6, 5.8], [12, 8.6, 4.7, 4.9], [16.4, 10.4, 3.7, 3.9]], kopfgelenk: [16.2, 9.9],
  kopf: [[16.8, 10.9, 3.4, 3.7], [19.0, 11.2, 3.2, 3.5], [20.7, 10.75, 2.65, 2.7], [22.0, 9.95, 1.85, 1.85], [23.1, 9.75, 1.45, 1.35]],
  backen: [[22.95, 9.25, .95], [1.3, 1.12, 1.22], -8], nasenfarbe: [58, 52, 49], nase: [[24.05, 10.2], [.55, .52, .66], -25],
  maul: { x: 21.7, y: x => 8.45 - .05 * (x - 21.7) * (x - 24.6), kinn: 22.8, dick: .85, breit: 1.1, linie: [66, 56, 50] },
  loecher: [[[24.48, 10.28, .33], [.5, .40, .10], 34], [[24.62, 9.35, 0], [.55, .62, .07]]],
  ohr: { keins: true },
  auge: { ort: [21.0, 11.75, 1.75], r: .94, tief: .80, iris: [34, 22, 15], ring: [16, 13, 12], rund: .35, um: [46, 41, 38], pupille: .5, richt: [.76, .20, .62] },
  vorn: { g: [[7.6, 6.2, 3.6], [5.2, 3.6, 5.2], [6.0, 1.9, 6.6], [4.6, 1.05, 7.5]], r: [2.6, 1.9, 1.25, .95], flach: .8, fuss: "fluke", dahin: [-.94, -.10, .33], quer: [.33, .12, .94], lang: 5.6, breit: 2.2, ansatz: .9, strahlen: [.78, .9, .98, 1, .96], dick: [.56, .32], haut: .5 },
  hinten: { g: [[-14, 4.8, 1.9], [-13, 3.3, 2.0], [-18.6, 3.3, 1.35], [-21.0, 3.1, 1.25]], r: [2.6, 2.3, 1.3, .95], flach: .7, fuss: "fluke", dahin: [-.99, .02, .13], quer: [0, 1, .08], lang: 8.0, breit: 2.5, ansatz: .7, strahlen: [1, .94, .88, .93, .99], dick: [.62, .36], haut: .5, krallen: false },
  schwanz: { g: [[-18.6, 5.0, 0], [-19.6, 4.9, 0], [-20.6, 4.8, 0], [-21.5, 4.65, 0], [-22.3, 4.5, 0], [-23, 4.35, 0]], r: [1.2, 1.0, .85, .72, .58, .38] },
  teile: [bauch(), ...lider([21.12, 11.78, 1.85], [.76, .20, .62], .94), { k: "hals", e: [[15.4, 7.8, 0], [3.4, 2.3, 3.5], 22], w: 2.4 }, { k: "kopf", e: [[19.6, 8.9, 0], [2.8, 1.9, 2.6], 6], w: 1.4 }],
  krallen: [38, 34, 32], kralle: .75, sohle: [92, 86, 79], fein: { pfote: -2, netz: [.30, .21, .145] },
  schnurr: [...schnurr(23.7, 9.35, 1.5, 34, 4.4), ...[0, 1].flatMap(i => [1, -1].map(q => [[20.9 - i * .3, 13.05, (1.45 + i * .25) * q], [-.6, .8, .6 * q], 1.3 - i * .3]))],
  mitte: [0, 6, 0], radius: 40, kopfmitte: [20, 10, 0],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.9) - .5, wo = [p[0] + (r(1.3) - .5) * .6, p[1] + (r(1.4) - .5) * .6, p[2] + (r(1.5) - .5) * .6], oben = auf(-.35, .75, n[1] + f * .3), unten = auf(-.1, -.75, n[1] + f * .2);
    /* Grund: hellgrau, Rücken dunkler, Bauch sandhell */
    let c = M([160, 154, 143], [98, 95, 90], oben); c = M(c, [206, 198, 182], unten); c = c.map(v => v * (1 + (r(.35) - .5) * .22));
    /* dunkle Flecken in zwei Größen, am Rücken dicht, dazwischen helle Ringe */
    const [a1, w1] = fleck(wo, .80, 11, .74), [a2] = fleck(wo, 1.25, 71, .42), kopf = g.kopf || 0, bein = g.pfote || 0;
    const ring = auf(.40, .20, a1) * auf(.0, .14, a1) * oben; c = M(c, [178, 173, 162], ring * .7 * (1 - .65 * kopf));
    const dk = Math.max(auf(.11, -.11, a1) * (.7 + .3 * w1), auf(.10, -.16, a2) * .8) * (1 - .55 * unten) * (1 - .4 * kopf) * (1 - .7 * bein); c = M(c, [54, 51, 48], dk);
    if (kopf > 0) { let h = M([126, 121, 113], [178, 170, 157], auf(10.0, 8.6, y)); h = M(h, [168, 160, 148], auf(22.0, 23.0, x) * auf(10.4, 9.6, y) * .8); c = M(c, h, kopf * .5);
      const au = Math.hypot(x - 21, y - 11.7, s - 2.0); c = M(c, [184, 176, 162], auf(2.1, 1.4, au) * .35 * kopf); c = M(c, [40, 36, 34], auf(.42, .22, Math.hypot(x - 18.0, y - 10.9)) * auf(1, 2, s) * .9); }
    c = lidfarbe(tupfen(c, p, kopf, [22.6, 9.5]), p, [21.12, 11.78, 1.85], [.76, .20, .62], .94, kopf);
    if (bein > 0) c = M(c, [84, 79, 73], bein * .65);
    return { a: c, b: c, l: .2, d: .5, dunkel: 0, steif: .2 };
  },
  ohrfell: () => [90, 86, 80],
  wesen: { formen: { banane: { brust: .04, hals: .34 }, liegen: { hals: -.32, kn: .04 } } },
});

Object.assign(module.exports, { fleck, tupfen, bauch, lider, lidfarbe });
