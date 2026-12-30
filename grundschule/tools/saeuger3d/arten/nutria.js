/* Nutria: hoher runder Rücken, großer Kopf mit kantiger, hell bereifter Schnauze und langen weißen Schnurrhaaren, orange Zähne, langer runder Schwanz (der Unterschied zum Biber). Einheit rund 1,35 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 25.6, NY = 12.6, AX = 20.0, AY = 14.9, DX = -1.4, DY = .8, k = (x, y, ...r) => [x + DX, y + DY, ...r];
const glatt = A => { for (const t of A.teile) if (/^schwanz/.test(t.k)) t.w = .2; return A; };
module.exports = glatt(bau({
  name: "Nutria", latein: "Myocastor coypus", laenge_cm: 58, massstab: 1.35, bauart: "nager",
  rumpf: [[-20.8, 10.4, 5.0, 3.0], [-18.2, 16.4, 3.8, 5.8], [-13, 20.6, 2.6, 7.4], [-7, 21.6, 2.0, 7.7], [-1, 20.2, 2.6, 7.1], [4.5, 18.4, 3.6, 6.3], [8.6, 17.2, 4.8, 5.4], [11, 16.6, 6.2, 4.7]],
  hals: [[5, 10.8, 5.0, 5.3], [9.6, 12.0, 4.7, 4.8], k(13.6, 12.6, 4.2, 4.2)], halsgelenk: [4.6, 11.4], kopfgelenk: k(14.0, 12.8), kopfgross: 1.05, kopfmitte: k(19.6, 12.6, 0),
  kopf: [k(14.6, 13.0, 3.9, 3.9), k(17.4, 13.2, 3.75, 3.7), k(20.0, 12.7, 3.3, 3.1), k(22.4, 11.9, 2.95, 2.65), k(23.8, 11.5, 2.6, 2.25)],
  backen: [k(17.4, 11.0, 1.7), [3.2, 2.5, 2.2], -10], nase: [k(NX, NY), [.54, .52, .84], -12], nasenfarbe: [58, 47, 45],
  maul: { x: 23.0 + DX, y: x => 9.25 + DY + .06 * (x - DX - 23), kinn: 23.4 + DX, dick: .75, breit: 1, linie: [92, 76, 66] },
  teile: [{ k: "kopf", e: [k(18.6, 9.4, 0), [3.6, 1.8, 2.3], 4], w: 1.6 }, { k: "kopf", e: [k(23.9, 10.7, 1.15), [1.75, 1.5, 1.3], -6], w: .8, s: 1 }],
  horn: [{ glatt: 1, farbe: [204, 112, 38], spitze: [220, 146, 74], p: [k(24.7, 9.9, .30), k(24.8, 9.35, .30), k(24.8, 8.8, .30), k(24.7, 8.35, .30)], r: [.33, .33, .32, .28] }],
  ohr: { ort: k(14.4, 16.6, 3.35), hoch: 1.0, breit: .95, dick: .24, neig: -20, aus: 24, dreh: 44, spitz: 0, fein: .6 },
  auge: { ort: k(AX, AY, 2.55), r: .66, tief: .62, iris: [48, 30, 20], ring: [20, 14, 12], um: [92, 72, 52], rund: .6, pupille: .47, richt: [.42, .26, .87] },
  vorn: { g: [[7.6, 9.6, 3.4], [4.0, 5.8, 4.1], [6.9, 2.3, 3.6], [7.7, .95, 3.7]], r: [3.4, 2.0, 1.1, .9], flach: .8, fuss: "hand", lang: 2.6, breit: 1.25, dick: 1 },
  hinten: { g: [[-11.8, 9.2, 3.8], [-6.6, 5.8, 5.7], [-13.8, 1.9, 5.2], [-8.6, 1.0, 5.5]], r: [6.4, 3.7, 1.4, 1.1], flach: .62, fuss: "fluke", lang: 4.7, breit: 2.6, dick: [.60, .40], haut: .5, dahin: [.98, -.12, .12], quer: [0, 0, 1], strahlen: [.78, .96, 1.04, 1, .84], ansatz: 1.05, kralle: .8 },
  mittelfuss: [.15, .3],
  schwanz: { g: [[-20.4, 6.6, 0], [-26.0, 4.2, 0], [-32.0, 2.5, 0], [-38.0, 1.8, 0], [-43.8, 1.5, 0], [-49.0, 1.4, 0]], r: [2.5, 1.65, 1.4, 1.2, .95, .55] },
  krallen: [70, 60, 54], kralle: .8, sohle: [66, 54, 50], fein: { pfote: 2.9, nah: 20 + DX }, schnurr: schnurr(24.2 + DX, 11.0 + DY, 2.15, 26, 7.6), schnurrfarbe: [236, 232, 224],
  beinstrich: [8, 5], haarab: .5, mitte: [-3, 11, 0],
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.35, .9, n[1]), fl = r(2.2);
    /* langes, glattes Grannenhaar: dunkle Unterwolle, goldbraune Spitzen */
    let a = M([62, 47, 36], [46, 34, 27], o), b = M([126, 102, 72], [100, 80, 57], o), l = 5.2, d = .78, dunkel = .3 + .3 * o, steif = .22, mel = 1;
    const u = auf(-.4, -.8, n[1]); a = M(a, [78, 60, 45], u); b = M(b, [140, 110, 78], u); l -= 1.8 * u;
    if (g.bein > 0) { const t = auf(7, 2.8, y) * g.bein; a = M(a, [50, 38, 31], t); b = M(b, [82, 63, 49], t); l += (mi(3.2, .7, auf(6.5, 2.6, y)) - l) * g.bein; d += (mi(.70, .42, auf(6.5, 2.6, y)) - d) * g.bein; mel *= 1 - t; dunkel *= 1 - t; }
    if (g.pfote > 0) { a = M(a, [54, 44, 40], g.pfote); b = M(b, [78, 64, 57], g.pfote); l += ((y < 1.5 ? .3 : .6) - l) * g.pfote; d += (.4 - d) * g.pfote; }
    if (g.schwanz > 0) { /* rund, geringelte Schuppen mit wenigen Borsten */ const k = auf(-22.4, -24.6, x + f), ring = auf(.62, .95, Math.abs(((x / .8) % 1 + 1) % 1 * 2 - 1)), c = M([84, 72, 64], [56, 46, 41], ring); a = M(a, c, k * g.schwanz); b = M(b, M(c, [110, 94, 82], .35), k * g.schwanz); l += (mi(2.6, .75, k) - l) * g.schwanz; d += (.62 - d) * g.schwanz; mel *= 1 - g.schwanz * k; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [72, 54, 40], h = [130, 100, 69]; const st = auf(13.8, 16.2, y); c = M(c, [56, 41, 31], st); h = M(h, [106, 80, 56], st);
      const ba = Math.exp(-Math.pow((x - 16.6) / 2.6, 2) - Math.pow((y - 11.4) / 2.0, 2)); c = M(c, [104, 78, 50], ba * .7); h = M(h, [152, 120, 80], ba * .7);
      /* Schnauze und Kinn weißgrau bereift */ const sch = auf(5.4, 1.8, kn + f * 1.6 + Math.max(0, y - NY) * .9); c = M(c, [112, 101, 92], sch * .85); h = M(h, [172, 162, 151], sch * .85); const obn = auf(-.4, 1.0, y - NY + (NX - x) * -.35) * auf(2.6, 1.2, s); c = M(c, [84, 68, 56], obn * sch * .7); h = M(h, [128, 108, 92], obn * sch * .7);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.55 + 3.3 * auf(2.6, 10, kn) * auf(.9, 3.2, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.33 + .38 * auf(2, 9.5, kn) - d) * g.kopf; mel += (.6 * auf(4.5, 9, kn) - mel) * g.kopf; dunkel += (.25 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    b = M(b, [84, 58, 38], auf(.42, .28, fl) * mel * .75); b = M(b, [158, 124, 82], auf(.60, .78, fl) * mel * .6);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([52, 40, 35], [96, 72, 52], auf(.5, .9, rand)) : [68, 50, 38],
  wesen: { nase: [NX + DX + 2.4, NY + DY - 2.4], bauch: 10.6, gesaess: 9.6, formen: { keulen: { nick: 1.12, lende: -.34, brust: -.46, hals: -.2, kn: -.3 }, hoch: { hand: [4.2, .2, 2.3, 0, -2.5, .3, .35] } }, kann: ["schwimmen"], futter: { art: "zweig", r: .5, farbe: [122, 150, 70] }, gewichte: { huschen: 0, gehen: 3, knabbern: 3.8, maennchen: .8, putzen: 2.2, schwimmen: 2.4 }, gang: { art: "gehen", wiege: .7, federn: .8 }, schwanzdick: [2, 1.5, 1.3, 1.1, .8], wedeln: .3, traege: .8, weg: [16, 40] },
}));
