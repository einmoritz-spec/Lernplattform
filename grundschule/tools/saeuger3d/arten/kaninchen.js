/* Wildkaninchen: rund und kurz, großer runder Kopf, kurze Ohren ohne schwarze Spitze, graubraun mit rostrotem Nacken. Einheit rund 1 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 19.95, NY = 18.75, AX = 16.2, AY = 20.4;
/* Kopf als Ganzes verschieben: k(x, y, …) */
const DX = -4.1, DY = -1.3, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Wildkaninchen", latein: "Oryctolagus cuniculus", laenge_cm: 40, massstab: 1.0, bauart: "hase",
  rumpf: [[-19.4, 11.8, 4.6, 2.6], [-17.8, 16.2, 3.0, 4.9], [-13.6, 19.8, 2.6, 6.3], [-8, 21.2, 3.2, 6.5], [-2, 20.2, 4.4, 6.3], [3, 18.4, 5.8, 5.6], [6.0, 17.2, 7.0, 4.6], [7.6, 15.9, 9.0, 3.7]],
  hals: [[3.2, 12.6, 4.8, 4.7], [6.0, 15.0, 4.7, 4.4], [8.6, 17.4, 4.0, 3.7]], kopfgelenk: [8.8, 17.7], kopfgross: 1.18, kopfmitte: k(16.3, 20.5, 0),
  kopf: [k(13.0, 19.5, 2.95, 2.6), k(15.0, 19.45, 3.2, 2.85), k(16.8, 19.0, 2.85, 2.2), k(18.2, 18.4, 2.25, 1.5), k(18.9, 18.15, 1.88, 1.22)],
  backen: [k(15.2, 18.2, 1.2), [2.4, 2.2, 1.8], -10], nase: [k(NX, NY), [.32, .28, .46], -20], nasenfarbe: [140, 110, 96],
  maul: { x: 19.1 + DX, y: x => 16.9 + DY + .10 * (x - DX - 19.1), kinn: 18.4 + DX, dick: .4, breit: .7, linie: [166, 148, 126] },
  teile: [{ k: "kopf", e: [k(18.95, 17.9, .58), [1.15, 1.15, .82], -8], w: .5, s: 1 }],
  ohr: { ort: k(12.5, 24.9, 1.9), hoch: 3.8, breit: 1.72, dick: .3, neig: -14, aus: 13, dreh: 44, spitz: .02, fein: .75 },
  auge: { ort: k(AX, AY, 2.35), r: 1.02, tief: .70, iris: [78, 48, 28], ring: [22, 16, 13], um: [116, 97, 76], pupille: .56, rund: .65, lid: .13, richt: [.48, .16, .86] },
  loecher: [[k(NX + .22, NY + .02, .26), [.2, .08, .12]], [k(NX - .05, NY - .9, 0), [.5, .66, .06]]],
  vorn: { g: [[5.4, 11.4, 2.5], [4.0, 7.2, 2.9], [5.4, 2.8, 2.5], [5.9, .85, 2.5]], r: [3.3, 1.9, 1.08, .88], flach: .7, fuss: "pfote", lang: 1.6, breit: .85 },
  hinten: { g: [[-13.2, 10.0, 3.8], [-6.4, 7.4, 4.9], [-15.6, 1.7, 4.3], [-9.2, .85, 4.4]], r: [6.2, 3.6, 1.15, .95], flach: .6, fuss: "pfote", lang: 2.3, breit: .95 },
  mittelfuss: [.2, .5],
  schwanz: { g: [[-18.6, 10.4, 0], [-20.2, 11.0, 0], [-21.0, 11.5, 0], [-21.7, 12.0, 0], [-22.3, 12.5, 0], [-22.8, 12.9, 0]], r: [1.2, 1.9, 2.1, 2.0, 1.6, .9] },
  krallen: [58, 46, 38], kralle: .4, sohle: [150, 118, 84], fein: { pfote: 3.6, nah: 13.8 + DX }, schnurr: schnurr(20.0 + DX, 17.9 + DY, 1.25, 16, 4.0),
  beinstrich: [9, 6], haarab: .85,
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.35, .85, n[1]), fl = r(.9) * .6 + r(2.6) * .4;
    /* ocker mit schwarzen und hellen Haarspitzen: jedes Büschel anders */
    let a = M([112, 98, 80], [80, 70, 58], o), b = M([168, 150, 124], [148, 132, 108], o), mel = .55 + .45 * o, l = 3.6, d = .70, dunkel = .4 + .45 * o, steif = .42;
    const u = auf(-.40, -.80, n[1] + f * .25) * (1 - .85 * auf(.45, .8, -n[0])); a = M(a, [196, 186, 172], u); b = M(b, [246, 241, 232], u); mel *= 1 - u; dunkel *= 1 - u;
    if (g.hals > 0) { /* rostroter Nacken */ const v = g.hals * (1 - u) * auf(.0, .5, n[1]) * auf(3, 5.5, x) * auf(16.5, 19, y); a = M(a, [132, 88, 54], v * .8); b = M(b, [182, 130, 84], v * .8); l += (3.2 - l) * g.hals; }
    if (g.bein > 0) { const t = auf(8.5, 3.5, y) * g.bein, inn = auf(.1, -.5, p[2] < 0 ? -n[2] : n[2]) * g.bein; a = M(a, [126, 104, 80], t); b = M(b, [178, 154, 122], t); a = M(a, [190, 176, 158], inn * .8); b = M(b, [238, 228, 212], inn * .8); l += (mi(2.4, 1.1, auf(7.5, 4, y)) - l) * g.bein; d += (mi(.6, .4, auf(8, 3, y)) - d) * g.bein; steif *= 1 - .6 * g.bein; mel *= 1 - .8 * t; dunkel *= 1 - t; }
    if (g.pfote > 0) { l += (.92 - l) * g.pfote; d += (.42 - d) * g.pfote; steif *= 1 - g.pfote; }
    if (g.schwanz > 0) { const ob = auf(-.05, .4, n[1] + f * .1) * auf(-.95, -.6, n[0]); a = M(a, M([222, 216, 206], [78, 66, 54], ob), g.schwanz); b = M(b, M([252, 249, 243], [104, 90, 74], ob), g.schwanz); l += (1.7 - l) * g.schwanz; d += (.5 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY;
      const kn = Math.hypot(x - NX, y - NY, s); let c = [112, 97, 78], h = [166, 147, 120]; const st = auf(20.4, 21.8, y); c = M(c, [92, 76, 58], st); h = M(h, [152, 128, 98], st);
      const ba = Math.exp(-Math.pow((x - 15.4) / 2, 2) - Math.pow((y - 18) / 1.3, 2)); c = M(c, [122, 104, 82], ba * .6); h = M(h, [176, 156, 128], ba * .6);
      const e = Math.hypot((x - AX) / 1.75, (y - AY) / 1.35), li = auf(1.05, .75, e) * auf(.8, 1.2, s); c = M(c, [186, 162, 124], li * .55); h = M(h, [228, 208, 172], li * .55);
      const sch = auf(2.9, 1.2, kn) * auf(18.7, 17.4, y) * .7; c = M(c, [184, 162, 132], sch); h = M(h, [222, 204, 176], sch);
      const un = auf(16.8, 16.0, y + f * .3 - auf(15.5, 12.5, x) * .6); c = M(c, [206, 196, 182], un); h = M(h, [248, 243, 234], un);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.34 + (1.15 - .75 * un) * auf(2.5, 9, kn) * auf(.9, 2.6, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.26 + .24 * auf(2, 9, kn) - d) * g.kopf; mel += (.55 * st * auf(2, 5, kn) + .25 * auf(6, 8, kn) * (1 - un) - mel) * g.kopf; dunkel += (.25 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    const dk = auf(.40, .26, fl) * mel, hk = auf(.62, .76, fl) * mel; b = M(b, [74, 63, 51], dk * .6); b = M(b, [200, 182, 152], hk * .5); a = M(a, [62, 53, 43], dk * .5);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => { return innen ? M([176, 142, 126], [208, 192, 168], auf(.4, .92, rand)) : M([116, 100, 80], [156, 138, 112], auf(.2, -.7, y)).map((x, i) => x * (1 - .25 * auf(.80, .95, y))); },
  wesen: { formen: { hoch: { nick: 1.0, lende: -.12, brust: -.12 }, tief: { nick: -.16, brust: -.38, hals: -.62, kn: -.80 } } },
});
