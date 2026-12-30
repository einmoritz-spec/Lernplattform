/* Eichhörnchen, roter Farbschlag; blatt("dunkel") und blatt("winter") färben dasselbe Tier um. Ruhe = geduckt auf allen vieren, langer Hinterfuß flach am Boden, Schwanz steigt hinter dem Rücken auf. Einheit rund 0,6 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 17.95, NY = 15.3, AX = 15.0, AY = 17.15;
/* Kopf als Ganzes verschieben: kleiner = Hals kürzer */
const DX = -1.7, DY = 1.2, k = (x, y, ...r) => [x + DX, y + DY, ...r];
/* Pinselohren: dünne Haarspitzen an jedem Ohr, k = Ohrknochen, damit sie mit dem Ohr zucken */
const pinsel = (lang, farbe, spitze) => [1, -1].flatMap(s => [-1.6, -1.3, -1.0, -.7, -.4, -.1, .1, .4, .7, 1.0, 1.3, 1.6].map((u, i) => { const x = 11.1 + u * .24, z = 2.62 + (i % 3 - 1) * .22, l = lang * [1.5, 2.4, 2.9, 3.5, 3.2, 3.9, 3.6, 3.3, 3.5, 2.6, 2.2, 1.6][i]; return { einzeln: 1, k: s > 0 ? "ohrR" : "ohrL", farbe, spitze, p: [0, .35, .7, 1].map(t => [x + DX + l * t * (.10 - .13) - u * .10 * t - t * t * (.3 + .12 * (i % 4 - 1.5)), 20.55 + DY + l * t * .92, s * (z + l * t * (.10 + .03 * (i % 3 - 1)))]), r: [.08, .17, .10, .012] }; }));
/* Farbformen: rotes Haar wird nach seiner Helligkeit umgefärbt, Weiß und Grau bleiben. ton = Farbstich, hell = Helligkeit, koerper/bein/schwanz = Stärke */
const FORMEN = {
  rot: { pinsel: [1, [92, 40, 20], [52, 24, 15]] },
  dunkel: { ton: [1.18, .95, .82], hell: .40, koerper: 1, bein: 1, schwanz: 1, pinsel: [1, [42, 28, 21], [22, 15, 12]], um: [74, 54, 42] },
  winter: { ton: [1.14, .97, .84], hell: .88, koerper: .74, bein: .35, schwanz: .5, pinsel: [1.45, [72, 42, 30], [40, 25, 19]], um: [150, 116, 90], dicht: 1.2 },
};
const um = (F, c, w) => { const g = .3 * c[0] + .59 * c[1] + .11 * c[2], rot = auf(.14, .38, (c[0] - c[2]) / Math.max(c[0], 1)); return M(c, F.ton.map(t => g * t * F.hell), rot * w); };
const blatt = form => { const F = FORMEN[form]; return bau({
  name: "Eichhörnchen", latein: "Sciurus vulgaris", laenge_cm: 22, massstab: .6, bauart: "nager",
  rumpf: [[-19.4, 11.3, 6.3, 2.0], [-17.2, 14.5, 4.9, 3.9], [-13, 17.4, 4.2, 5.1], [-8, 18.3, 4.2, 5.4], [-2, 17.5, 4.8, 5.0], [3, 16.2, 5.9, 4.3], [7, 15.7, 7.3, 3.6], [9, 14.8, 8.8, 2.9]],
  hals: [[4.4, 11.5, 3.8, 3.6], [7.6, 13.6, 3.7, 3.2], k(10.6, 14.9, 3.0, 2.65)], halsgelenk: [4.2, 11.3], kopfgelenk: k(11.2, 15.2), kopfgross: 1.27, kopfmitte: k(15.5, 17.4, 0),
  kopf: [k(11.7, 16.2, 2.9, 2.55), k(13.6, 16.6, 3.15, 2.8), k(15.2, 16.15, 2.8, 2.25), k(16.25, 15.4, 2.1, 1.5), k(16.65, 15.0, 1.6, 1.05)],
  backen: [k(14.2, 14.9, 1.25), [2.1, 1.7, 1.5], -14], nase: [k(NX, NY), [.42, .38, .52], -20], nasenfarbe: [74, 48, 42],
  maul: { x: 16.8 + DX, y: x => 13.7 + DY + .14 * (x - DX - 16.8), kinn: 16.7 + DX, dick: .5, breit: .8, linie: [104, 66, 48] },
  teile: [{ k: "kopf", e: [k(15.0, 13.8, 0), [2.4, 1.1, 1.3], 6], w: 1.2 }, { k: "kopf", e: [k(16.75, 14.55, .66), [1.05, .85, .66], -8], w: .55, s: 1 }],
  ohr: { ort: k(11.8, 19.9, 2.4), hoch: 2.15, breit: 1.12, dick: .32, neig: -12, aus: 8, dreh: 42, spitz: .55, fein: .7 }, horn: pinsel(...F.pinsel),
  auge: { braue: .5, ort: k(AX, AY, 2.0), r: .92, tief: .60, iris: [40, 24, 16], ring: [18, 12, 10], um: F.um || [148, 96, 60], rund: .75, pupille: .48, richt: [.36, .12, .92] },
  vorn: { g: [[5.6, 10.7, 1.9], [3.6, 6.5, 2.4], [5.3, 2.4, 2.35], [6.3, .85, 2.45]], r: [2.5, 1.35, .72, .58], flach: .7, fuss: "hand", lang: 2.0, breit: .95, dick: .8 },
  hinten: { g: [[-13.0, 10.3, 2.9], [-5.0, 7.7, 4.3], [-14.6, 1.8, 3.7], [-8.4, .85, 3.7]], r: [5.6, 3.7, 1.0, .8], flach: .58, fuss: "hand", lang: 3.8, breit: 1.3, dick: .9 },
  mittelfuss: [.2, .5],
  schwanz: { g: [[-18.4, 10.5, 0], [-22.6, 11.3, 0], [-25.6, 15.2, 0], [-26.0, 21.2, 0], [-26.2, 27.8, 0], [-29.6, 34.0, 0]], r: [1.9, 3.1, 3.7, 3.8, 3.2, 1.0] },
  krallen: [46, 34, 28], kralle: .62, sohle: [120, 78, 62], fein: { pfote: 3.6, nah: 13.6 + DX }, schnurr: schnurr(16.9 + DX, 14.6 + DY, 1.05, 12, 4.6),
  schnurrfarbe: [58, 40, 32], beinstrich: [7, 4], haarab: .5, mitte: [-3, 14, 0],
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.3, .85, n[1]), fl = r(2.6);
    let a = M([102, 60, 40], [78, 45, 32], o), b = M([150, 93, 60], [118, 71, 48], o), l = 2.3, d = .50, dunkel = .25 + .3 * o, steif = .35, mel = .7;
    /* weißer Bauch mit klarer Grenze, zieht über Brust und Kehle bis zum Kinn */
    const u = Math.max(auf(-.22, -.72, n[1] + f * .3), auf(4.6, 6.2, x) * auf(2.2, 1.5, s + f * .5) * auf(.35, .0, n[1])) * (1 - g.schwanz) * (x < 0 ? 1 - .95 * auf(.25, .75, g.bein + f * .3) : 1); a = M(a, [238, 228, 212], u); b = M(b, [255, 251, 242], u); l += .5 * u; mel *= 1 - u; dunkel *= 1 - u;
    if (g.hals > 0) l += (1.9 - l) * g.hals;
    if (g.bein > 0) { const t = auf(7.5, 3, y) * g.bein, inn = auf(.05, -.5, p[2] < 0 ? -n[2] : n[2]) * g.bein * auf(3, 6, y) * (x > 0 ? 1 : 0); a = M(a, [112, 58, 34], t); b = M(b, [164, 90, 50], t); a = M(a, [198, 188, 176], inn * .8); b = M(b, [246, 240, 230], inn * .8); l += (mi(2.1, .6, auf(5.4, 2.3, y)) - l) * g.bein; d += (mi(.50, .38, auf(5.4, 2.3, y)) - d) * g.bein; mel *= 1 - t; dunkel *= 1 - t; }
    if (g.pfote > 0) { l += (.6 - l) * g.pfote; d += (.36 - d) * g.pfote; }
    if (g.schwanz > 0) { const t = z.laengs, k = auf(.40, .64, fl); a = M(a, M([90, 49, 32], [66, 37, 27], k), g.schwanz); b = M(b, M([152, 90, 55], [106, 61, 39], k), g.schwanz); l += (mi(3.4, 5.6, auf(.0, .25, t)) * mi(1, .75, auf(.85, 1, t)) * (.8 + .4 * r(1.7)) - l) * g.schwanz; d += (mi(.5, .52, auf(0, .3, t)) - d) * g.schwanz; mel *= 1 - g.schwanz; dunkel += (.25 - dunkel) * g.schwanz; steif += (.7 - steif) * g.schwanz; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [104, 60, 41], h = [148, 92, 62]; const st = auf(17.4, 18.9, y); c = M(c, [84, 44, 29], st * .8); h = M(h, [126, 70, 44], st * .8);
      const ba = Math.exp(-Math.pow((x - 14.4) / 2, 2) - Math.pow((y - 15.2) / 1.2, 2)); c = M(c, [146, 88, 52], ba * .6); h = M(h, [196, 132, 84], ba * .6);
      const e = Math.hypot((x - AX) / 1.75, (y - AY) / 1.5), li = auf(1.08, .8, e) * auf(.8, 1.2, s); c = M(c, [180, 128, 84], li * .28); h = M(h, [206, 160, 116], li * .28);
      const sch = auf(2.4, .9, kn) * .6; c = M(c, [150, 104, 74], sch); h = M(h, [190, 144, 108], sch);
      const un = auf(14.2, 13.5, y + f * .25 - auf(15.5, 12.0, x) * .4); c = M(c, [204, 196, 184], un); h = M(h, [250, 246, 238], un);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.36 + 1.15 * auf(2.5, 9, kn) * auf(1, 2.8, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.27 + .23 * auf(2, 9, kn) - d) * g.kopf; mel += (.25 * st - mel) * g.kopf; dunkel += (.2 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    b = M(b, [92, 44, 24], auf(.38, .24, fl) * mel * .6); b = M(b, [204, 128, 74], auf(.64, .78, fl) * mel * .5);
    if (F.ton) { const w = mi(mi(F.koerper, F.bein, Math.max(g.bein, g.pfote)), F.schwanz, g.schwanz); a = um(F, a, w); b = um(F, b, w); l *= mi(1, F.dicht || 1, 1 - Math.max(g.kopf, g.pfote, g.bein)); }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => { const sp = auf(.2, .8, y), c = M(innen ? M([152, 104, 84], [168, 96, 58], auf(.4, .9, rand)) : [112, 58, 35], [70, 31, 18], sp); return F.ton ? um(F, c, innen ? .6 : F.koerper) : c; },
  wesen: { bauch: 7.8, gesaess: 6.0, kann: ["klettern"], futter: { art: "nuss", r: 1.5, farbe: [150, 98, 52] }, gewichte: { knabbern: 4, huschen: 4, maennchen: 1.4, klettern: 2.4 }, schwanzdick: [2, 3.5, 4.5, 4.5, 4], wedeln: .8, formen: { klettern: { hals: -.62, kn: -.42, schw: [.25, .10, -.05, -.12, .1] }, keulen: { nick: 1.30, lende: -.62, brust: -.66, hals: .34, schw: [.8, 1.5, 2.0, 1.75, .7] }, sitz: { schw: [.8, 1.5, 2.0, 1.75, .7] }, hoch: { y: -5.8, nick: 1.34, lende: -.46, brust: -.26, fuss: [1.0, .6], lauf: [0, { n: 0, k: 0, kipp: 0, pol: [.3, -.25, .35] }], liegt: 1, schw: [.3, 1.1, 1.5, 1.6, 1.1] } } },
}); };
module.exports = blatt("rot"); module.exports.blatt = blatt;
