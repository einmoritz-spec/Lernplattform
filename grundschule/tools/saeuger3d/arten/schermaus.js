/* Ostschermaus (Wasserwühlmaus): rundliche Wühlmaus, stumpfe Schnauze, dickes Backenfell, kleine Ohren fast im Fell, dunkler Schwanz von gut halber Körperlänge. Einheit rund 0,44 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 22.12, NY = 9.7, AX = 18.3, AY = 12.3, DX = -1.6, DY = .1, k = (x, y, ...r) => [x + DX, y + DY, ...r];
const glatt = A => { for (const t of A.teile) if (/^schwanz/.test(t.k)) t.w = .2; return A; };
module.exports = glatt(bau({
  name: "Ostschermaus", latein: "Arvicola amphibius", laenge_cm: 19, massstab: .44, bauart: "nager",
  rumpf: [[-20.8, 9.6, 4.6, 2.9], [-18, 14.4, 3.2, 5.6], [-13, 17.6, 2.2, 7.3], [-7, 18.8, 1.6, 7.7], [-1, 18.4, 2.0, 7.3], [4.5, 17.2, 2.6, 6.8], [8.6, 15.9, 3.6, 6.1], [10.6, 15.0, 4.8, 5.4]],
  hals: [[5, 9.4, 5.0, 5.5], [9, 10.2, 4.8, 5.3], k(12.4, 10.8, 4.5, 4.9)], kopfgelenk: k(12.8, 11.0), kopfgross: 1.06, kopfmitte: k(17.6, 11.4, 0),
  kopf: [k(13.4, 11.3, 4.1, 4.6), k(16.2, 11.4, 3.95, 4.3), k(18.4, 10.8, 3.2, 3.25), k(20.0, 10.05, 2.35, 2.25), k(20.8, 9.75, 1.7, 1.55)],
  backen: [k(16.0, 9.6, 2.3), [3.1, 2.5, 2.6], -8], nase: [k(NX, NY), [.54, .50, .74], -16], nasenfarbe: [74, 54, 50],
  maul: { x: 20.0 + DX, y: x => 7.75 + DY + .08 * (x - DX - 20), kinn: 20.4 + DX, dick: .6, breit: .95, linie: [104, 78, 66] },
  teile: [{ k: "kopf", e: [k(17.6, 8.2, 0), [3.0, 1.5, 2.2], 5], w: 1.5 }, { k: "kopf", e: [k(20.6, 8.85, .85), [1.25, .95, .88], -6], w: .7, s: 1 }],
  ohr: { ort: k(13.4, 14.4, 3.75), hoch: 1.15, breit: 1.25, dick: .2, neig: -26, aus: 30, dreh: 48, spitz: 0, fein: .5 },
  auge: { ort: k(AX, AY, 2.75), r: .70, tief: .60, iris: [24, 17, 15], ring: [16, 12, 11], um: [86, 64, 50], rund: .85, pupille: .48, richt: [.50, .20, .84] },
  vorn: { g: [[6.8, 8.2, 3.2], [4.8, 4.9, 3.8], [6.6, 2.0, 3.2], [7.6, .8, 3.3]], r: [3.0, 1.7, .88, .7], flach: .8, fuss: "hand", lang: 2.1, breit: 1.1, dick: .85 },
  hinten: { g: [[-12.2, 7.8, 3.6], [-7.4, 4.8, 5.4], [-13.8, 1.5, 4.9], [-8.8, .8, 5.1]], r: [5.6, 3.0, 1.05, .84], flach: .62, fuss: "hand", lang: 3.7, breit: 1.3, dick: .95 },
  mittelfuss: [.15, .35],
  schwanz: { g: [[-20.2, 6.2, 0], [-24.8, 4.8, 0], [-29.6, 3.5, 0], [-34.6, 2.5, 0], [-39.6, 1.9, 0], [-44.2, 1.6, 0]], r: [1.6, 1.15, .96, .80, .62, .36] },
  krallen: [150, 128, 114], kralle: .5, sohle: [122, 92, 84], fein: { pfote: 3.0, nah: 17.4 + DX }, schnurr: schnurr(20.5 + DX, 9.0 + DY, 1.5, 16, 4.8), schnurrfarbe: [150, 136, 124],
  beinstrich: [7, 4.5], haarab: .5, mitte: [-3, 9.5, 0],
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.3, .9, n[1]), fl = r(2.3);
    /* langes, etwas struppiges Fell: oben dunkelbraun mit schwarzen Grannen, Flanke wärmer, Bauch graubraun */
    let a = M([68, 52, 42], [44, 34, 29], o), b = M([112, 91, 72], [80, 65, 52], o), l = 3.6, d = .62, dunkel = .3 + .4 * o, steif = .34, mel = .6 + .4 * o;
    const u = auf(-.25, -.8, n[1] + f * .3); a = M(a, [92, 80, 70], u); b = M(b, [132, 118, 105], u); l -= u; mel *= 1 - u;
    if (g.bein > 0) { const t = auf(6.4, 2.8, y) * g.bein; a = M(a, [68, 52, 43], t); b = M(b, [106, 82, 68], t); l += (mi(2.4, .55, auf(6, 2.4, y)) - l) * g.bein; d += (mi(.58, .38, auf(6, 2.4, y)) - d) * g.bein; mel *= 1 - t; dunkel *= 1 - t; }
    if (g.pfote > 0) { a = M(a, [96, 74, 66], g.pfote); b = M(b, [136, 109, 97], g.pfote); l += (.45 - l) * g.pfote; d += (.36 - d) * g.pfote; }
    if (g.schwanz > 0) { const k = auf(-.1, -.7, n[1]); a = M(a, M([44, 35, 31], [84, 72, 64], k), g.schwanz); b = M(b, M([70, 56, 48], [124, 108, 96], k), g.schwanz); l += (.8 - l) * g.schwanz; d += (.38 - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [70, 51, 40], h = [112, 87, 67]; const st = auf(11.8, 14.4, y); c = M(c, [50, 38, 31], st); h = M(h, [88, 71, 56], st);
      const sch = auf(3.2, 1.4, kn); c = M(c, [96, 76, 64], sch * .7); h = M(h, [146, 118, 100], sch * .7); const un = auf(8.6, 7.4, y); c = M(c, [104, 90, 78], un); h = M(h, [162, 144, 126], un);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.5 + 2.6 * auf(1.8, 9, kn) * auf(.8, 3, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.3 + .32 * auf(1.8, 9, kn) - d) * g.kopf; mel += (.5 * auf(4, 9, kn) - mel) * g.kopf; dunkel += (.25 * st - dunkel) * g.kopf; steif += (.24 - steif) * g.kopf;
    }
    b = M(b, [58, 42, 32], auf(.42, .28, fl) * mel * .7); b = M(b, [136, 106, 78], auf(.62, .78, fl) * mel * .5);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([92, 68, 58], [122, 88, 64], auf(.5, .9, rand)) : [92, 66, 48],
  wesen: { kann: ["schwimmen"], bauch: 9.6, gesaess: 8.6, formen: { keulen: { nick: 1.06, lende: -.36, brust: -.48 } }, futter: { art: "zweig", r: .34, farbe: [112, 150, 62] }, gewichte: { huschen: 2.6, gehen: 2, knabbern: 4.4, maennchen: .8, putzen: 2.4, schwimmen: 3 }, schwanzdick: [1.2, 1, .9, .7, .5], wedeln: .3, weg: [12, 28], wasser: { tempo: 17, schlag: 2.2 } },
}));
