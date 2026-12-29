/* Feldhamster. Rund und bodennah, dicke Backen, große nackte Ohren, schwarzer Bauch, weiße Flecken an Backe und Schulter, helle Pfoten. Einheit rund 0,6 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 21.72, NY = 11.6, AX = 18.1, AY = 13.5;
/* Kopf als Ganzes verschieben: kleiner = Hals kürzer */
const DX = -1.9, DY = 0.4, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Feldhamster", latein: "Cricetus cricetus", laenge_cm: 25, massstab: .6, bauart: "nager",
  rumpf: [[-20.6, 9.6, 5.2, 2.8], [-18, 13.8, 3.9, 5.6], [-13, 16.9, 2.7, 7.3], [-7, 18.6, 1.8, 7.6], [-1, 18.4, 2.2, 7.1], [4.5, 17.4, 2.8, 6.9], [8.6, 16.0, 3.9, 6.0], [10.6, 14.9, 5.2, 5.1]],
  hals: [[5, 9.6, 4.8, 5.0], [9, 11.0, 4.5, 4.7], k(12.2, 12.0, 4.1, 4.2)], kopfgelenk: k(12.6, 12.2), kopfgross: 1.06, kopfmitte: k(17.4, 13.0, 0),
  kopf: [k(13.2, 12.5, 3.75, 4.1), k(16.0, 12.7, 3.65, 4.0), k(18.1, 12.0, 3.1, 3.2), k(19.4, 11.3, 2.5, 2.45), k(19.9, 11.0, 2.05, 1.7)],
  backen: [k(15.6, 10.6, 2.75), [3.1, 2.6, 2.75], -10], nase: [k(NX, NY), [.42, .42, .60], -18], nasenfarbe: [196, 134, 122],
  maul: { x: 19.5 + DX, y: x => 9.4 + DY + .14 * (x - DX - 19.5), kinn: 19.5 + DX, dick: .58, breit: .9, linie: [140, 96, 80] },
  teile: [{ k: "kopf", e: [k(17.2, 9.6, 0), [2.9, 1.4, 1.9], 6], w: 1.4 }, { k: "kopf", e: [k(19.8, 10.4, .9), [1.3, 1.0, .88], -8], w: .6, s: 1 }],
  ohr: { ort: k(13.9, 16.6, 3.3), hoch: 1.65, breit: 1.42, dick: .16, neig: -20, aus: 24, dreh: 44, spitz: .04, fein: .5 },
  auge: { ort: k(AX, AY, 2.6), r: .9, tief: .60, iris: [26, 17, 14], ring: [16, 11, 10], um: [134, 82, 50], rund: .75, pupille: .48, richt: [.56, .16, .81] },
  vorn: { g: [[6.6, 8.4, 3.0], [4.8, 5.0, 3.6], [6.6, 2.1, 3.0], [7.6, .8, 3.1]], r: [2.9, 1.7, .88, .7], flach: .8, fuss: "hand", lang: 2.0, breit: 1.1, dick: .85 },
  hinten: { g: [[-12.2, 7.8, 3.6], [-7.2, 4.8, 5.2], [-13.2, 1.5, 4.7], [-8.6, .8, 4.9]], r: [5.4, 3.0, 1.05, .82], flach: .62, fuss: "hand", lang: 3.2, breit: 1.25, dick: .9 },
  mittelfuss: [.15, .35],
  schwanz: { g: [[-20.2, 6.4, 0], [-22.0, 5.6, 0], [-23.6, 4.9, 0], [-25.2, 4.3, 0], [-26.8, 3.8, 0], [-28.2, 3.5, 0]], r: [1.1, .85, .68, .55, .42, .26] },
  krallen: [196, 172, 150], kralle: .5, sohle: [204, 160, 146], fein: { pfote: 3.0, nah: 16.8 + DX }, schnurr: schnurr(19.9 + DX, 10.4 + DY, 1.4, 12, 4.4),
  beinstrich: [7, 4.5], haarab: .5, mitte: [-2, 10, 0],
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.2, .85, n[1]), fl = r(2.4);
    /* Rücken gelbbraun mit schwarzen Spitzen, Flanke rostgelb, Bauch schwarz mit fester Grenze */
    let a = M([124, 84, 48], [84, 68, 50], o), b = M([184, 132, 80], [152, 124, 90], o), l = 2.9, d = .56, dunkel = .3 + .45 * o, steif = .4, mel = .45 + .5 * o;
    const u = auf(6.6, 5.4, y + f * .7 + Math.max(0, x - 2) * -.42 + (g.bein > 0 ? .4 : 0)) * (1 - g.kopf) * (1 - g.schwanz); a = M(a, [26, 21, 20], u); b = M(b, [44, 35, 32], u); mel *= 1 - u; dunkel *= 1 - u;
    if (g.bein > 0) { const t = g.bein * auf(6.5, 3.4, y); a = M(a, x > 0 ? [30, 25, 23] : [116, 80, 50], t * .8); b = M(b, x > 0 ? [52, 42, 37] : [176, 130, 84], t * .8); l += (mi(2.2, .6, auf(6, 2.4, y)) - l) * g.bein; d += (mi(.54, .38, auf(6, 2.4, y)) - d) * g.bein; mel *= 1 - g.bein; dunkel *= 1 - g.bein; }
    /* weiße Flecken: vor der Schulter und hinter dem Vorderbein, Backe siehe Kopf */
    const fleck = (mx, my, rx, ry) => auf(1.12, .85, Math.hypot((x - mx) / rx, (y - my) / ry) + f * .35) * auf(1.6, 2.6, s), w = Math.max(fleck(10.2, 9.0, 1.7, 3.2), fleck(1.6, 7.6, 2.3, 2.4)) * (1 - g.kopf) * auf(4.4, 5.4, y); a = M(a, [196, 180, 152], w); b = M(b, [248, 238, 216], w); mel *= 1 - w; dunkel *= 1 - w;
    if (g.bein > 0 && x < 0) { const inn = auf(.25, -.35, p[2] < 0 ? -n[2] : n[2]) * g.bein * auf(2.6, 4, y); a = M(a, [26, 21, 20], inn); b = M(b, [44, 35, 32], inn); mel *= 1 - inn; dunkel *= 1 - inn; }
    if (g.pfote > 0) { const q = g.pfote * auf(2.9, 2.0, y); a = M(a, [206, 178, 160], q); b = M(b, [244, 226, 210], q); l += (.5 - l) * g.pfote; d += (.36 - d) * g.pfote; }
    if (g.schwanz > 0) { a = M(a, [138, 100, 74], g.schwanz); b = M(b, [186, 146, 112], g.schwanz); l += (.6 - l) * g.schwanz; d += (.4 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [120, 78, 50], h = [168, 114, 74]; const st = auf(14.6, 16.2, y) * auf(18.6, 15.4, x) * auf(3.2, 1.6, s); c = M(c, [82, 62, 46], st * .8); h = M(h, [138, 106, 78], st * .8);
      const e = Math.hypot((x - AX) / 1.6, (y - AY) / 1.35), li = auf(1.05, .75, e); c = M(c, [124, 66, 33], li * .4); h = M(h, [170, 98, 52], li * .4);
      /* Backe cremeweiß, vom Mundwinkel nach hinten oben zum Ohr */
      const ba = auf(1.12, .84, Math.hypot((x - 16.6) / 3.1, (y - 10.7 - (16.6 - x) * .30) / 1.75) + f * .25) * auf(1.6, 2.4, s); c = M(c, [200, 184, 156], ba); h = M(h, [250, 240, 220], ba);
      const sch = Math.max(auf(3.0, 1.9, kn) * auf(11.8, 10.9, y - (kn < 1.4 ? .6 : 0)), auf(9.9, 9.3, y) * auf(16.8, 18, x)); c = M(c, [204, 188, 166], sch); h = M(h, [248, 238, 222], sch);
      const un = auf(9.6, 8.7, y) * auf(19.2, 17.8, x), kurz = auf(9.8, 9.0, y) * auf(16.5, 17.8, x); c = M(c, [38, 31, 28], un); h = M(h, [62, 50, 44], un);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.36 + 1.6 * auf(2.6, 9.5, kn) * auf(1, 2.8, Math.hypot(x - AX, y - AY)) - l) * g.kopf; l += (.6 - l) * kurz * g.kopf; d += (.28 + .27 * auf(2.5, 9.5, kn) - d) * g.kopf; mel += (.3 * st - mel) * g.kopf; dunkel += (.3 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    b = M(b, [54, 42, 34], auf(.42, .28, fl) * mel * .8); b = M(b, [208, 170, 118], auf(.62, .78, fl) * mel * .5);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([160, 114, 100], [196, 160, 136], auf(.72, .95, rand)) : M([150, 104, 80], [212, 178, 148], auf(.75, .95, rand)),
  wesen: { bauch: 9.8, gesaess: 8.6, formen: { keulen: { nick: 1.12, lende: -.30, brust: -.44 }, hoch: { hand: [4.0, -.4, 2.2, 0, -2.5, .3, .35] } }, gewichte: { maennchen: 2.6, huschen: 3, gehen: 1.6, knabbern: 3.4, putzen: 2 }, futter: { art: "korn", r: .7, farbe: [206, 168, 96] }, schwanzdick: [1, .8, .6, .5, .4], wedeln: .2, weg: [12, 28] },
});
