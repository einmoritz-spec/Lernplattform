/* Europäischer Biber. Schwerer Rumpf mit hohem Rücken über der Hüfte, tief getragener Kopf ohne sichtbaren Hals, flache Kelle, Schwimmhäute hinten. Einheit rund 2 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 24.35, NY = 11.7, AX = 19.8, AY = 13.4;
/* Kopf als Ganzes verschieben: kleiner = Hals kürzer */
const DX = -2.1, DY = 0.6, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Biber", latein: "Castor fiber", laenge_cm: 90, massstab: 2, bauart: "nager",
  rumpf: [[-21, 9.8, 5.0, 3.2], [-18.4, 15.2, 3.9, 5.8], [-13.5, 18.8, 2.8, 7.5], [-7.5, 20.0, 1.8, 7.9], [-1, 19.3, 2.2, 7.3], [4.5, 17.7, 3.0, 6.4], [8.6, 16.3, 4.2, 5.4], [11, 15.2, 5.4, 4.6]],
  hals: [[5, 10.0, 5.0, 5.3], [9.6, 10.8, 4.7, 4.8], k(13.4, 11.4, 4.2, 4.2)], halsgelenk: [4.4, 10.8], kopfgelenk: k(13.8, 11.7), kopfgross: 1.05, kopfmitte: k(19, 11.6, 0),
  kopf: [k(14.6, 11.7, 4.0, 3.9), k(17.4, 11.9, 3.9, 3.75), k(19.7, 11.4, 3.4, 3.2), k(21.6, 10.7, 2.95, 2.75), k(22.2, 10.5, 2.6, 2.1)],
  backen: [k(17.6, 10.0, 1.7), [3.0, 2.4, 2.1], -10], nase: [k(NX, NY), [.72, .66, 1.02], -14], nasenfarbe: [32, 27, 26],
  maul: { x: 21.8 + DX, y: x => 8.45 + DY + .08 * (x - DX - 21.8), kinn: 22.1 + DX, dick: .75, breit: 1, linie: [48, 32, 25] },
  teile: [{ k: "kopf", e: [k(17.9, 8.5, 0), [3.4, 1.8, 2.4], 4], w: 1.6 }, { k: "kopf", e: [k(22.5, 9.6, 1.15), [1.7, 1.35, 1.3], -6], w: .8, s: 1 },
    /* Kelle: eine flache Scheibe, die sich über die Schwanzknochen biegt */
    { k: "schwanz2", e: [[-32.6, 1.55, 0], [8.2, .62, 4.3], -3], w: .7 }, { k: "schwanz3", e: [[-35.6, 1.35, 0], [4.6, .55, 4.0], -2], w: .6 }],
  /* orange Schneidezähne */
  horn: [{ glatt: 1, farbe: [206, 118, 42], spitze: [222, 152, 78], p: [k(23.5, 9.0, .31), k(23.6, 8.45, .31), k(23.6, 7.9, .31), k(23.5, 7.45, .31)], r: [.34, .34, .33, .29] }],
  ohr: { ort: k(14.9, 15.3, 3.35), hoch: 1.15, breit: 1.0, dick: .3, neig: -22, aus: 24, dreh: 40, spitz: .02, fein: .6 },
  auge: { ort: k(AX, AY, 2.6), r: .68, tief: .62, iris: [44, 28, 19], ring: [20, 14, 12], um: [96, 68, 50], rund: .7, pupille: .47, richt: [.42, .20, .88] },
  vorn: { g: [[7.6, 9.0, 3.5], [3.6, 5.6, 4.2], [6.8, 2.3, 3.7], [7.5, .95, 3.8]], r: [3.4, 2.0, 1.15, .92], flach: .8, fuss: "hand", lang: 2.6, breit: 1.35, dick: 1.05 },
  hinten: { g: [[-11.8, 8.8, 3.8], [-6.6, 5.4, 5.8], [-13.6, 1.9, 5.3], [-8.6, 1.0, 5.6]], r: [6.2, 3.8, 1.5, 1.15], flach: .62, fuss: "fluke", lang: 4.6, breit: 2.9, dick: [.62, .40], haut: .5, dahin: [.98, -.12, .12], quer: [0, 0, 1], strahlen: [.78, .96, 1.04, 1, .84], ansatz: 1.05, kralle: .9 },
  mittelfuss: [.15, .3],
  schwanz: { g: [[-20.6, 6.4, 0], [-24.0, 3.8, 0], [-27.6, 2.2, 0], [-31.4, 1.6, 0], [-35.4, 1.4, 0], [-39.4, 1.25, 0]], r: [2.9, 1.9, .95, .62, .55, .4] },
  krallen: [40, 33, 29], kralle: .95, sohle: [44, 37, 34], fein: { pfote: 2.9, nah: 21.2 + DX }, schnurr: schnurr(22.7 + DX, 9.7 + DY, 2.1, 12, 4.4),
  schnurrfarbe: [96, 74, 58], beinstrich: [8, 5], haarab: .5, mitte: [-4, 11, 0],
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.35, .9, n[1]), fl = r(2.2);
    let a = M([66, 47, 35], [52, 37, 29], o), b = M([118, 86, 63], [98, 71, 52], o), l = 4.2, d = .80, dunkel = .35 + .3 * o, steif = .35, mel = 1;
    const u = auf(-.4, -.8, n[1]); a = M(a, [66, 49, 38], u); b = M(b, [106, 80, 61], u); l -= 1.4 * u;
    if (g.bein > 0) { const t = auf(6.5, 2.6, y) * g.bein; a = M(a, [50, 36, 28], t); b = M(b, [78, 56, 43], t); l += (mi(2.8, .8, auf(6.5, 2.6, y)) - l) * g.bein; d += (mi(.72, .42, auf(6.5, 2.6, y)) - d) * g.bein; mel *= 1 - t; dunkel *= 1 - t; }
    if (g.pfote > 0) { a = M(a, [44, 35, 31], g.pfote); b = M(b, [62, 50, 44], g.pfote); l += ((y < 1.5 ? .3 : .7) - l) * g.pfote; d += (.4 - d) * g.pfote; }
    if (g.schwanz > 0) { /* Kelle: nackt, Schuppen im versetzten Muster, am Ansatz noch Fell */ const k = auf(-24.6, -26.6, x + f), q = .92, i = Math.floor(x / q), zz = (p[2] + (i % 2 ? .5 : 0) * q) / q, w = Math.hypot(((x / q) % 1 + 1) % 1 - .5, (zz % 1 + 1) % 1 - .5), fuge = auf(.34, .56, w); const c = M([80, 74, 69], [38, 33, 31], fuge); a = M(a, c, k * g.schwanz); b = M(b, c, k * g.schwanz); l += (mi(1.5, .2, k) - l) * g.schwanz; d += (.6 - d) * g.schwanz; mel *= 1 - g.schwanz * k; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [72, 51, 38], h = [122, 89, 65]; const st = auf(13, 15.2, y); c = M(c, [56, 40, 30], st); h = M(h, [100, 72, 52], st);
      const ba = Math.exp(-Math.pow((x - 18.2) / 2.8, 2) - Math.pow((y - 10.4) / 1.8, 2)); c = M(c, [92, 67, 49], ba * .7); h = M(h, [142, 107, 79], ba * .7);
      const sch = auf(3.8, 1.6, kn); c = M(c, [62, 45, 35], sch * .75); h = M(h, [92, 68, 53], sch * .75);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.5 + 2.9 * auf(1.6, 9.5, kn) * auf(.9, 3.2, Math.hypot(x - AX, y - AY)) - l) * g.kopf; l += (.8 - l) * auf(9.6, 8.6, y) * auf(16.5, 18, x) * g.kopf; d += (.33 + .40 * auf(1.6, 9.5, kn) - d) * g.kopf; mel += (.5 * auf(4, 9, kn) - mel) * g.kopf; dunkel += (.25 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    b = M(b, [78, 52, 36], auf(.40, .26, fl) * mel * .7); b = M(b, [156, 118, 86], auf(.62, .78, fl) * mel * .65);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([58, 43, 36], [80, 56, 41], auf(.4, .9, rand)) : M([60, 41, 30], [84, 58, 41], auf(.5, .95, rand)),
  wesen: { nase: [NX + DX + 3.4, NY + DY - 2.7], bauch: 10.6, gesaess: 9.4, formen: { liegen: { brust: -.12, hals: -.10 }, keulen: { nick: 1.18, lende: -.34, brust: -.46, hals: -.26, kn: -.40, schw: [-1.0, -.62, -.12, 0, 0], liegt: 0 }, sitz: { schw: [-1.0, -.62, -.12, 0, 0], liegt: 0 }, hoch: { hand: [4.2, .2, 2.3, 0, -2.5, .3, .35] } }, kann: ["schwimmen", "nagen"], futter: { art: "zweig", r: .55, farbe: [148, 128, 84] }, gewichte: { huschen: 0, gehen: 3, knabbern: 3.4, maennchen: .8, putzen: 1.6, nagen: 2.4, schwimmen: 2.4 }, gang: { art: "gehen", wiege: .8, federn: .8 }, schwanzdick: [2.4, 1.4, 1, .9, .8], wedeln: .25, traege: .75, weg: [16, 40] },
});
