/* Schneemaus. Hellgrau mit braunem Hauch, Bauch weißlich, langer weißlicher Schwanz, sichtbare runde Ohren, sehr lange Schnurrhaare. Einheit rund 0,3 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 21.45, NY = 11.3, AX = 17.7, AY = 13.35, DX = -1.7, DY = .6, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Schneemaus", latein: "Chionomys nivalis", laenge_cm: 12, massstab: .3, bauart: "nager",
  rumpf: [[-20.0, 9.2, 5.4, 2.4], [-17.8, 13.6, 4.0, 5.1], [-13, 16.8, 3.0, 6.7], [-7, 18.3, 2.4, 7.0], [-1, 18.0, 2.6, 6.6], [4.5, 17.0, 3.2, 6.2], [8.6, 15.8, 4.2, 5.5], [10.6, 14.8, 5.6, 4.7]],
  hals: [[5, 9.8, 4.9, 5.0], [9, 11.0, 4.6, 4.7], k(12.2, 11.8, 4.1, 4.2)], kopfgelenk: k(12.6, 12.0), kopfgross: 1.08, kopfmitte: k(17.4, 13.0, 0),
  kopf: [k(13.2, 12.2, 3.9, 4.1), k(15.8, 12.2, 3.8, 4.0), k(17.8, 11.6, 3.25, 3.25), k(19.1, 11.0, 2.5, 2.2), k(19.8, 10.75, 1.95, 1.45)],
  backen: [k(16.0, 10.6, 1.7), [2.7, 2.1, 2.0], -10], nase: [k(NX, NY), [.44, .40, .56], -18], nasenfarbe: [188, 138, 128],
  maul: { x: 19.9 + DX, y: x => 9.2 + DY + .14 * (x - DX - 19.9), kinn: 19.5 + DX, dick: .48, breit: .72, linie: [172, 142, 130] },
  teile: [{ k: "kopf", e: [k(17.2, 9.4, 0), [2.7, 1.2, 1.7], 6], w: 1.4 }, { k: "kopf", e: [k(19.8, 10.3, .75), [1.25, .95, .78], -8], w: .6, s: 1 }],
  ohr: { ort: k(13.3, 15.6, 3.2), hoch: 1.75, breit: 1.6, dick: .16, neig: -24, aus: 28, dreh: 44, spitz: .02, fein: .5 },
  auge: { ort: k(AX, AY, 2.72), r: .88, tief: .60, iris: [24, 17, 15], ring: [16, 11, 10], um: [122, 112, 100], rund: .75, pupille: .48, richt: [.52, .18, .83] },
  vorn: { g: [[6.6, 8.2, 2.7], [4.8, 5.0, 3.2], [6.6, 2.1, 2.7], [7.6, .8, 2.8]], r: [2.6, 1.5, .78, .62], flach: .8, fuss: "hand", lang: 2.1, breit: 1.05, dick: .78 },
  hinten: { g: [[-12.2, 7.6, 3.2], [-7.2, 4.8, 4.6], [-13.4, 1.5, 4.1], [-8.4, .8, 4.3]], r: [4.9, 2.7, .95, .74], flach: .62, fuss: "hand", lang: 3.5, breit: 1.2, dick: .82 },
  mittelfuss: [.15, .35],
  schwanz: { g: [[-19.6, 6.8, 0], [-24.0, 5.0, 0], [-28.4, 3.4, 0], [-32.8, 2.2, 0], [-37.0, 1.5, 0], [-40.6, 1.3, 0]], r: [.95, .80, .72, .62, .50, .30] },
  krallen: [206, 186, 170], kralle: .4, sohle: [214, 170, 158], fein: { pfote: 3.0, nah: 16.8 + DX }, schnurr: schnurr(19.6 + DX, 10.1 + DY, 1.3, 20, 9.0),
  beinstrich: [7, 4.5], haarab: .6, mitte: [-5, 9, 0],
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.2, .85, n[1]), fl = r(2.4);
    let a = M([110, 105, 100], [86, 80, 74], o), b = M([160, 154, 146], [138, 129, 119], o), l = 2.9, d = .56, dunkel = .2 + .25 * o, steif = .35, mel = .3 + .3 * o;
    const u = auf(7.6, 5.4, y + f * .9) * (1 - g.kopf) * (1 - g.schwanz) * (1 - g.bein * .5); a = M(a, [186, 181, 174], u); b = M(b, [240, 237, 231], u); mel *= 1 - u; dunkel *= 1 - u;
    if (g.bein > 0) { const t = g.bein * auf(6.5, 3.4, y); a = M(a, [178, 164, 152], t * .8); b = M(b, [226, 216, 206], t * .8); l += (mi(2.1, .6, auf(6, 2.4, y)) - l) * g.bein; d += (mi(.54, .38, auf(6, 2.4, y)) - d) * g.bein; mel *= 1 - g.bein; dunkel *= 1 - g.bein; }
    if (g.pfote > 0) { const q = g.pfote * auf(2.9, 2.0, y); a = M(a, [218, 188, 176], q); b = M(b, [246, 230, 222], q); l += (.45 - l) * g.pfote; d += (.36 - d) * g.pfote; }
    if (g.schwanz > 0) { const ob = auf(.1, .6, n[1]) * .4; a = M(a, M([206, 190, 180], [168, 156, 146], ob), g.schwanz); b = M(b, M([240, 231, 224], [204, 194, 184], ob), g.schwanz); l += (.6 - l) * g.schwanz; d += (.4 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [110, 101, 91], h = [160, 149, 136]; const st = auf(14.0, 15.6, y) * auf(18.6, 15.4, x); c = M(c, [94, 84, 74], st * .7); h = M(h, [146, 133, 118], st * .7);
      const e = Math.hypot((x - AX) / 1.6, (y - AY) / 1.35), li = auf(1.05, .75, e); c = M(c, [140, 130, 118], li * .4); h = M(h, [186, 176, 162], li * .4);
      const un = auf(11.0, 9.5, y + f * .4); c = M(c, [188, 182, 175], un); h = M(h, [240, 237, 231], un); const sch = auf(2.4, 1.1, kn) * .7; c = M(c, [196, 178, 166], sch); h = M(h, [232, 218, 208], sch);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.36 + 1.6 * auf(2.6, 9.5, kn) * auf(1, 2.8, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.28 + .27 * auf(2.5, 9.5, kn) - d) * g.kopf; mel += (.2 * st - mel) * g.kopf; dunkel += (.2 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    b = M(b, [92, 82, 72], auf(.42, .28, fl) * mel * .8); b = M(b, [196, 186, 172], auf(.62, .78, fl) * mel * .5);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([164, 134, 124], [188, 172, 160], auf(.72, .95, rand)) : M([124, 114, 104], [168, 158, 146], auf(.7, .95, rand)),
  wesen: { bauch: 9.2, gesaess: 8.2, formen: { keulen: { nick: 1.12, lende: -.30, brust: -.44 }, hoch: { hand: [4.0, -.4, 2.2, 0, -2.5, .3, .35] } }, gewichte: { maennchen: 1.4, huschen: 3.6, gehen: 1.4, knabbern: 3.4, putzen: 2.4 }, futter: { art: "korn", r: .6, farbe: [150, 170, 96] }, wedeln: .25, weg: [12, 28] },
});
