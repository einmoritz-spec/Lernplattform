/* Dachs: flacher, breiter Keil auf kurzen Beinen, kleiner Kopf tief getragen. Einheit rund 1,35 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const W0 = [206, 199, 187], W1 = [244, 239, 229], S0 = [24, 21, 20], S1 = [40, 35, 33];
/* Schwanzglieder kaum verrunden: sonst quillt der dünne Schwanz an jedem Gelenk auf und wirkt wie eine Perlenkette */
const glatt = A => { for (const t of A.teile) if (/^schwanz/.test(t.k)) t.w = .2; return A; };
module.exports = glatt(bau({
  name: "Dachs", latein: "Meles meles", laenge_cm: 75, massstab: 1.35, bauart: "marder",
  rumpf: [[-21.8, 16.4, 9.8, 3.4], [-18, 19.6, 6.0, 6.3], [-12, 21.0, 5.2, 7.9], [-5, 21.0, 4.8, 8.5], [2, 19.9, 5.2, 7.8], [8, 18.8, 6.9, 6.2], [11.5, 18.2, 8.2, 5.2]],
  hals: [[7, 14.0, 5.0, 5.2], [13, 15.4, 4.6, 4.6], [18.8, 16.9, 3.9, 3.8]], kopfgelenk: [18.8, 17.0],
  kopf: [[19.8, 17.5, 3.8, 3.8], [22.6, 17.5, 3.6, 3.7], [25.6, 16.7, 2.85, 2.8], [28.6, 15.8, 2.15, 1.98], [31.2, 15.25, 1.75, 1.62]],
  backen: [[22.8, 15.9, 2.1], [2.6, 2.1, 1.9], -12], nase: [[32.5, 15.75], [.85, .78, 1.02], -12],
  maul: { x: 27.4, y: x => 13.95 + .02 * (x - 27.4), kinn: 31.1, dick: .84, linie: [40, 34, 32] },
  teile: [{ k: "kopf", e: [[24.4, 14.5, 0], [4.0, 2.2, 2.3], -4], w: 1.4 }],
  ohr: { ort: [20.6, 20.1, 3.35], hoch: 1.2, breit: 1.35, dick: .44, fein: .38, neig: -8, aus: 34, dreh: 34, spitz: .05 },
  auge: { ort: [27.0, 17.35, 1.75], r: .74, tief: .58, iris: [70, 42, 24], ring: [14, 11, 10], um: [40, 33, 29], pupille: .46, rund: .6, richt: [.74, .24, .62] },
  vorn: { g: [[7.8, 13.2, 4.0], [5.4, 8.2, 5.0], [7.6, 3.3, 4.7], [8.8, 1.2, 4.8]], r: [4.4, 2.9, 1.85, 1.45], fuss: "hand", lang: 2.5, breit: 1.45, dick: 1.3 },
  hinten: { g: [[-14, 13.6, 4.0], [-8.4, 8.4, 5.4], [-16.0, 3.4, 4.9], [-11.6, 1.2, 5.1]], r: [5.6, 3.4, 1.9, 1.4], flach: .72, fuss: "hand", lang: 2.3, breit: 1.35, dick: 1.25 },
  schwanz: { g: [[-20.6, 15.8, 0], [-23.0, 14.4, 0], [-25.4, 12.8, 0], [-27.6, 11.2, 0], [-29.6, 9.8, 0], [-31.2, 8.8, 0]], r: [1.9, 1.7, 1.5, 1.3, 1.0, .5] },
  krallen: [150, 132, 110], kralle: 1.75, sohle: [44, 38, 36], fein: { pfote: 4.6 }, schnurr: schnurr(31.0, 14.6, 1.2, 14, 3.4), beinstrich: [12, 7],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.7) - .5, fl = r(2.4), o = auf(-.2, .9, n[1]);
    /* Grannen: hell am Grund, dunkles Band, helle Spitze. Bauch, Kehle und Beine schwarz */
    const u = auf(10.6, 8.4, y + f * 1.6 - Math.max(0, x - 2) * .16), kehle = g.hals * auf(16.6, 14.6, y - (x - 12) * .10 + f * .8), dk = Math.max(u, kehle);
    let a = M([108, 103, 97], [74, 70, 66], o), b = M([172, 167, 158], [152, 146, 138], o); b = M(b, [66, 61, 57], auf(.56, .34, fl) * .45); a = M(a, S0, dk); b = M(b, S1, dk);
    let l = mi(4.0, 2.6, dk), d = mi(.92, .84, dk), dunkel = .62 * (1 - dk), steif = .42;
    if (g.bein > 0) { const t = Math.max(dk, auf(12.4, 10.2, y + f * 1.4)) * g.bein; a = M(a, S0, t); b = M(b, S1, t); l += (mi(3.0, .95, auf(8.5, 3.4, y)) - l) * g.bein; d += (mi(.84, .55, auf(8.5, 3.4, y)) - d) * g.bein; dunkel *= 1 - t; }
    if (g.pfote > 0) { l += (.75 - l) * g.pfote; d += (.5 - d) * g.pfote; }
    if (g.schwanz > 0) { const t = z.laengs; a = M(a, [150, 142, 130], g.schwanz * .8); b = M(b, M([198, 191, 178], [232, 226, 214], auf(.4, 1, t)), g.schwanz); l += (3.6 * auf(1.3, .7, t) + .8 - l) * g.schwanz; d += (.74 - d) * g.schwanz; steif = .7; dunkel *= 1 - .6 * g.schwanz; }
    const vk = Math.max(g.kopf, g.hals * auf(12.5, 17, x));
    if (vk > 0) { /* Kopf weiß, je ein schwarzer Streif von der Schnauze durch Auge und Ohr in den Nacken */
      const m = y - (x > 27 ? 17.35 - (x - 27) * .50 : 17.35 + (27 - x) * .36), qu = s * .55, br = mi(.62, 1.75, auf(30.5, 22, x)), hoch = m + qu * -.35;
      const strich = auf(br + .28, br - .12, Math.abs(hoch) + f * .15) * auf(31.4, 30.2, x) * auf(.42, .95, s - (27 - x) * .035);
      const kinn = auf(14.0, 13.2, y + (x - 27) * .12 - auf(25, 18, x) * 1.3 + f * .3) * auf(30.6, 28.8, x), sw = Math.max(strich, kinn);
      let c = M(W0, S0, sw), h = M(W1, S1, sw); const nack = auf(16.4, 13, x) * (1 - sw); c = M(c, [112, 106, 99], nack * auf(.1, .7, n[1])); h = M(h, [176, 169, 160], nack * auf(.1, .7, n[1]));
      const kn = Math.hypot(x - 32.9, y - 15.3, s); a = M(a, c, vk); b = M(b, h, vk); l += (.30 + 2.1 * auf(5, 15, kn) - l) * g.kopf; d += (.33 + .34 * auf(3, 12, kn) - d) * g.kopf; dunkel *= 1 - vk; steif += (.2 - steif) * g.kopf; }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M([56, 48, 44], W0, auf(.80, .95, rand)) : M(S1, W0, auf(.72, .86, y)),
  wesen: { buckel: .12, gewichte: { hoppeln: .5, gehen: 4, schnuppern: 5, maennchen: .2 }, hoppeln: { bogen: .6 }, gang: { wiege: .9 } },
}));
