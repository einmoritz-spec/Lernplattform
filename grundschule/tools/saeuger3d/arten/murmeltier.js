/* Alpenmurmeltier. Plump und breit, flacher Scheitel, kurze runde Ohren, grauer Kopf mit heller Schnauze, dunkle Schwanzspitze. Einheit rund 1,2 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 21.5, NY = 16.2, AX = 17.7, AY = 18.1;
/* Kopf als Ganzes verschieben: kleiner = Hals kürzer */
const DX = -2.1, DY = 0.3, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Alpenmurmeltier", latein: "Marmota marmota", laenge_cm: 50, massstab: 1.2, bauart: "nager",
  rumpf: [[-20.4, 9.8, 5.6, 2.8], [-18, 14.2, 4.1, 5.4], [-13, 17.0, 2.9, 7.0], [-7, 18.0, 2.0, 7.2], [-1, 17.7, 2.6, 6.5], [4.5, 17.3, 4.0, 6.2], [8.4, 16.8, 5.6, 5.4], [10.4, 16.0, 6.8, 4.6]],
  hals: [[5, 11.0, 4.2, 4.3], [9, 13.4, 4.2, 4.0], k(12.2, 15.4, 3.6, 3.6)], halsgelenk: [4.4, 11.6], kopfgelenk: k(12.6, 15.9), kopfgross: 1.08, kopfmitte: k(17.2, 16.6, 0),
  kopf: [k(13.4, 16.4, 3.1, 3.2), k(16.0, 16.7, 3.05, 3.15), k(18.0, 16.2, 2.75, 2.65), k(19.5, 15.6, 2.35, 2.15), k(20.0, 15.4, 2.05, 1.6)],
  backen: [k(16.0, 14.9, 1.5), [2.5, 1.9, 1.8], -12], nase: [k(NX, NY), [.58, .50, .78], -16], nasenfarbe: [36, 31, 31],
  maul: { x: 19.5 + DX, y: x => 13.9 + DY + .12 * (x - DX - 19.5), kinn: 19.6 + DX, dick: .6, breit: .8, linie: [130, 112, 98] },
  teile: [{ k: "kopf", e: [k(16.6, 13.8, 0), [2.9, 1.35, 1.9], 6], w: 1.4 }, { k: "kopf", e: [k(19.8, 14.9, .92), [1.35, 1.05, .95], -8], w: .65, s: 1 }],
  ohr: { ort: k(13.6, 18.55, 3.05), hoch: 1.0, breit: 1.05, dick: .34, neig: -30, aus: 18, dreh: 46, spitz: .02, fein: .6 },
  auge: { ort: k(AX, AY, 2.35), r: .76, tief: .62, iris: [44, 29, 20], ring: [18, 13, 11], um: [88, 78, 70], rund: .75, pupille: .48, richt: [.42, .20, .88] },
  vorn: { g: [[6.0, 10.0, 2.9], [4.0, 6.0, 3.4], [5.8, 2.4, 3.0], [6.8, .9, 3.1]], r: [3.2, 1.9, 1.05, .82], flach: .76, fuss: "hand", lang: 2.3, breit: 1.25, dick: 1 },
  hinten: { g: [[-12.6, 8.8, 3.4], [-7.0, 5.8, 5.0], [-14.0, 1.7, 4.5], [-8.6, .9, 4.7]], r: [5.6, 3.4, 1.25, .98], flach: .6, fuss: "hand", lang: 3.5, breit: 1.4, dick: 1.05 },
  mittelfuss: [.18, .42],
  schwanz: { g: [[-19.6, 7.6, 0], [-22.6, 6.0, 0], [-25.4, 4.6, 0], [-28.0, 3.6, 0], [-30.6, 3.0, 0], [-33.0, 2.8, 0]], r: [1.7, 1.5, 1.4, 1.3, 1.1, .6] },
  krallen: [38, 32, 28], kralle: .8, sohle: [62, 50, 45], fein: { pfote: 3.2, nah: 16.2 + DX }, schnurr: schnurr(19.9 + DX, 14.9 + DY, 1.5, 12, 3.6),
  schnurrfarbe: [70, 60, 54], beinstrich: [9, 5.5], haarab: .5, mitte: [-3, 11, 0],
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.35, .9, n[1]), fl = r(2.3);
    /* Rücken graubraun gestichelt, Flanken und Brust gelblich rostfarben */
    let a = M([104, 84, 62], [72, 62, 53], o), b = M([172, 140, 102], [144, 126, 104], o), l = 3.3, d = .64, dunkel = .35 + .4 * o, steif = .4, mel = .6 + .4 * o;
    const u = auf(-.3, -.75, n[1]); a = M(a, [112, 86, 58], u); b = M(b, [180, 148, 106], u); mel *= 1 - .6 * u; dunkel *= 1 - u;
    const br = auf(3, 8, x) * auf(.5, -.1, n[1]) * (1 - g.kopf); a = M(a, [118, 90, 60], br * .8); b = M(b, [186, 156, 114], br * .8);
    if (g.hals > 0) { a = M(a, [92, 80, 68], g.hals * o * .8); b = M(b, [156, 140, 122], g.hals * o * .8); l += (2.7 - l) * g.hals; }
    if (g.bein > 0) { const t = auf(7.5, 3, y) * g.bein; a = M(a, [110, 84, 56], t); b = M(b, [170, 138, 98], t); l += (mi(2.6, .75, auf(7, 2.6, y)) - l) * g.bein; d += (mi(.62, .42, auf(7, 2.6, y)) - d) * g.bein; mel *= 1 - t; dunkel *= 1 - t; }
    if (g.pfote > 0) { const ze = auf(1.9, 1.0, y); a = M(a, M([122, 90, 56], [72, 56, 44], ze), g.pfote); b = M(b, M([178, 140, 94], [112, 88, 68], ze), g.pfote); l += (.65 - l) * g.pfote; d += (.4 - d) * g.pfote; }
    if (g.schwanz > 0) { const t = auf(.45, .78, z.laengs + f * .12); a = M(a, M([106, 78, 52], [34, 27, 24], t), g.schwanz); b = M(b, M([166, 128, 88], [56, 45, 39], t), g.schwanz); l += (3.2 - l) * g.schwanz; d += (.6 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel += (.3 - dunkel) * g.schwanz; steif += (.8 - steif) * g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [96, 87, 78], h = [156, 146, 132]; const st = auf(17.4, 19, y) * auf(1.4, 3.2, kn); c = M(c, [48, 42, 39], st * .85); h = M(h, [86, 78, 71], st * .85);
      const ba = Math.exp(-Math.pow((x - 15.8) / 2.2, 2) - Math.pow((y - 15.2) / 1.5, 2)); c = M(c, [122, 108, 90], ba * .7); h = M(h, [184, 170, 148], ba * .7);
      const e = Math.hypot((x - AX) / 1.7, (y - AY) / 1.2), li = auf(1.05, .7, e); c = M(c, [66, 57, 51], li * .6); h = M(h, [102, 90, 80], li * .6);
      const sch = auf(3.8, 1.4, kn) * auf(17.6, 16.2, y); c = M(c, [172, 160, 144], sch * .9); h = M(h, [222, 212, 196], sch * .9); const nr = auf(1.0, .5, s) * auf(3.4, 2.2, kn) * auf(16.2, 16.7, y); c = M(c, [62, 53, 48], nr * .8); h = M(h, [96, 84, 75], nr * .8);
      const un = auf(14.6, 13.6, y); c = M(c, [138, 110, 78], un * .7); h = M(h, [204, 176, 134], un * .7);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.40 + 1.75 * auf(3, 10, kn) * auf(.9, 2.8, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.30 + .30 * auf(2.5, 10, kn) - d) * g.kopf; mel += (.4 * auf(3, 8, kn) - mel) * g.kopf; dunkel += (.25 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    b = M(b, [62, 50, 40], auf(.42, .28, fl) * mel * .85); b = M(b, [214, 196, 166], auf(.60, .76, fl) * mel * .7);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([112, 92, 80], [142, 124, 104], auf(.4, .9, rand)) : M([72, 63, 56], [132, 116, 98], auf(.5, .95, rand)),
  wesen: { bauch: 10, gesaess: 8.6, formen: { liegen: { brust: -.16, hals: -.14 }, keulen: { nick: 1.14, lende: -.28, brust: -.42 }, hoch: { hand: [3.6, .8, 2.0, 0, -2.5, .3, .35] } }, gewichte: { maennchen: 4, huschen: 1.6, gehen: 2.2, knabbern: 2.4 }, futter: { art: "zweig", r: .22, farbe: [112, 138, 66] }, gang: { art: "gehen", wiege: .7, federn: .9 }, schwanzdick: [2.4, 2.6, 2.8, 2.7, 2.2], wedeln: .9, traege: .9 },
});
