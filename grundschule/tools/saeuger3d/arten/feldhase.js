/* Feldhase, Vorlage für Hasen und Nager. Ruhe = hockend: hohe runde Kruppe, langer Hinterfuß flach am Boden. Einheit rund 1,5 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 21.2, NY = 18.5, AX = 16.3, AY = 20.7;
/* Kopf als Ganzes verschieben: k(x, y, …). Kleiner = Hals kürzer, Kopf näher am Rumpf */
const DX = -1.1, DY = .5, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Feldhase", latein: "Lepus europaeus", laenge_cm: 60, massstab: 1.5, bauart: "hase",
  rumpf: [[-20.2, 11.8, 4.6, 2.2], [-18, 15.8, 3.0, 4.0], [-13.5, 18.6, 2.8, 4.9], [-8, 18.9, 3.5, 4.8], [-2, 18.0, 4.6, 4.3], [3, 17.1, 5.8, 3.8], [7, 16.6, 7.0, 3.4], [9.2, 15.2, 8.4, 2.8]],
  hals: [[4.4, 12.0, 3.8, 3.3], [7.6, 15.3, 4.1, 3.2], k(11.9, 18.3, 3.1, 2.6)], kopfgelenk: k(12.4, 18.8), kopfgross: 1.04, kopfmitte: k(17, 21, 0),
  kopf: [k(13.0, 19.6, 2.5, 2.15), k(15.2, 19.95, 2.7, 2.3), k(17.4, 19.15, 2.25, 1.75), k(19.2, 18.4, 1.9, 1.38), k(20.0, 18.1, 1.65, 1.2)],
  backen: [k(15.9, 18.3, .95), [2.2, 1.7, 1.35], -14], nase: [k(NX, NY), [.36, .32, .50], -20], nasenfarbe: [122, 92, 78],
  maul: { x: 19.9 + DX, y: x => 17.1 + DY + .16 * (x - DX - 19.9), kinn: 19.8 + DX, dick: .5, breit: .8, linie: [128, 100, 78] },
  teile: [{ k: "kopf", e: [k(16.4, 17.0, 0), [2.6, 1.25, 1.35], 4], w: 1.2 }, { k: "kopf", e: [k(19.85, 18.0, .62), [1.1, .95, .72], -8], w: .55, s: 1 }],
  ohr: { ort: k(11.9, 25.6, 1.9), hoch: 5.2, breit: 1.5, dick: .3, neig: -17, aus: 8, dreh: 46, spitz: .3, fein: .7 },
  auge: { ort: k(AX, AY, 2.0), r: .80, tief: .60, iris: [112, 68, 32], ring: [22, 15, 11], um: [74, 54, 38], pupille: .46, richt: [.34, .10, .94] },
  loecher: [[k(NX + .22, NY + .02, .26), [.2, .07, .11]], [k(NX - .1, NY - .85, 0), [.5, .62, .06]]],
  vorn: { g: [[6.2, 12.0, 2.1], [4.9, 7.4, 2.4], [5.8, 2.8, 2.1], [6.3, .85, 2.1]], r: [3.0, 1.45, .74, .64], flach: .7, fuss: "lauf", lang: 1.5 },
  hinten: { g: [[-13.6, 10.4, 3.1], [-6.4, 7.2, 4.5], [-16.6, 1.7, 3.8], [-9.4, .85, 3.9]], r: [6.2, 3.5, 1.05, .88], flach: .55, fuss: "lauf", lang: 2.5 },
  mittelfuss: [.2, .5],
  schwanz: { g: [[-19.4, 11.6, 0], [-20.8, 11.6, 0], [-22, 11.4, 0], [-23, 11.0, 0], [-23.8, 10.5, 0], [-24.4, 9.9, 0]], r: [.9, 1.0, 1.0, .95, .8, .5] },
  krallen: [58, 46, 38], kralle: .4, sohle: [150, 118, 84], fein: { pfote: 3.6, nah: 13.8 + DX }, schnurr: schnurr(20.1 + DX, 17.9 + DY, 1.1, 18, 4.2),
  beinstrich: [9, 6], haarab: .5,
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.35, .85, n[1]), fl = r(2.6);
    /* ocker mit schwarzen und hellen Haarspitzen: jedes Büschel anders */
    let a = M([122, 96, 68], [84, 66, 48], o), b = M([178, 144, 104], [158, 128, 90], o), mel = .55 + .45 * o, l = 2.3, d = .47, dunkel = .4 + .45 * o, steif = .4;
    const u = auf(-.40, -.80, n[1] + f * .25); a = M(a, [196, 186, 172], u); b = M(b, [246, 241, 232], u); mel *= 1 - u; dunkel *= 1 - u;
    if (g.hals > 0) { const v = g.hals * (1 - u) * auf(.9, .0, n[1]); a = M(a, [138, 100, 66], v * .7); b = M(b, [190, 146, 100], v * .7); l += (1.9 - l) * g.hals; }
    if (g.bein > 0) { const t = auf(8.5, 3.5, y) * g.bein, inn = auf(.1, -.5, p[2] < 0 ? -n[2] : n[2]) * g.bein; a = M(a, [138, 106, 74], t); b = M(b, [190, 154, 112], t); a = M(a, [190, 176, 158], inn * .8); b = M(b, [238, 228, 212], inn * .8); l += (mi(1.9, .6, auf(8, 3, y)) - l) * g.bein; d += (mi(.58, .38, auf(8, 3, y)) - d) * g.bein; mel *= 1 - .8 * t; dunkel *= 1 - t; }
    if (g.pfote > 0) { l += (.6 - l) * g.pfote; d += (.36 - d) * g.pfote; }
    if (g.schwanz > 0) { const ob = auf(-.05, .4, n[1] + f * .1); a = M(a, M([222, 216, 206], [30, 25, 22], ob), g.schwanz); b = M(b, M([252, 249, 243], [46, 38, 33], ob), g.schwanz); l += (1.7 - l) * g.schwanz; d += (.5 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY;
      const kn = Math.hypot(x - NX, y - NY, s); let c = [120, 94, 66], h = [176, 142, 102]; const st = auf(20.4, 21.8, y); c = M(c, [96, 72, 48], st); h = M(h, [160, 122, 80], st);
      const ba = Math.exp(-Math.pow((x - 15.4) / 2, 2) - Math.pow((y - 18) / 1.3, 2)); c = M(c, [134, 100, 66], ba * .6); h = M(h, [188, 148, 104], ba * .6);
      const e = Math.hypot((x - AX) / 1.75, (y - AY) / 1.35), li = auf(1.05, .75, e) * auf(.8, 1.2, s); c = M(c, [186, 162, 124], li * .55); h = M(h, [228, 208, 172], li * .55);
      const sch = auf(2.6, 1.0, kn) * auf(.35, .8, s + (18.7 - y) * .4) * .55; c = M(c, [184, 162, 132], sch); h = M(h, [222, 204, 176], sch);
      const un = auf(17.3, 16.5, y + f * .3 - auf(15.5, 12.5, x) * .6); c = M(c, [206, 196, 182], un); h = M(h, [248, 243, 234], un);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.34 + 1.15 * auf(2.5, 9, kn) * auf(.9, 2.6, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.26 + .24 * auf(2, 9, kn) - d) * g.kopf; mel += (.55 * st * auf(2, 5, kn) + .25 * auf(6, 8, kn) * (1 - un) - mel) * g.kopf; dunkel += (.25 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    const dk = auf(.40, .26, fl) * mel, hk = auf(.62, .76, fl) * mel; b = M(b, [58, 43, 31], dk * .95); b = M(b, [226, 200, 156], hk * .7); a = M(a, [60, 46, 34], dk * .6);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => { const sp = auf(.60, .72, y); return M(innen ? M([158, 132, 114], [206, 186, 158], auf(.35, .9, rand)) : M([132, 102, 70], [168, 134, 94], auf(.2, -.7, y)), [26, 21, 19], sp); },
  wesen: { gewichte: { waschen: 0, tasten: 0, putzen: 0, gaehnen: .2 } }, // Waschbärengriffe passen nicht zum Hasen
});
