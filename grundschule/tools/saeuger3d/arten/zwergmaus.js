/* Zwergmaus. Winzig und rundlich, ockergelb bis rotbraun, Bauch scharf abgesetzt weiß, stumpfe kurze Schnauze, kleine runde behaarte Ohren,
   schwarze Augen, sehr langer Greifschwanz. Klettert an Schilfhalmen. Einheit rund 0,15 cm (Kopf und Rumpf 6 cm, Halm 0,8 cm = 5,3 Einheiten) */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 20.45, NY = 11.6, AX = 15.7, AY = 13.9;
/* Kopf als Ganzes verschieben: kleiner = Hals kürzer */
const DX = -1.4, DY = 0.3, k = (x, y, ...r) => [x + DX, y + DY, ...r];
module.exports = bau({
  name: "Zwergmaus", latein: "Micromys minutus", laenge_cm: 6, massstab: .15, bauart: "nager",
  rumpf: [[-18.4, 10.0, 6.2, 2.8], [-16.6, 14.6, 4.0, 5.6], [-12.6, 17.6, 2.7, 7.0], [-7, 18.3, 2.4, 7.1], [-1, 17.2, 2.9, 6.3], [4.5, 16.1, 3.6, 5.6], [8.6, 15.2, 4.9, 4.9], [10.6, 14.3, 6.2, 4.1]],
  hals: [[5, 9.9, 4.6, 4.8], [9, 11.0, 4.3, 4.4], k(12.2, 12.2, 3.9, 4.0)], kopfgelenk: k(12.6, 12.4), kopfgross: 1.17, kopfmitte: k(16.4, 13.0, 0),
  kopf: [k(12.6, 12.7, 3.7, 3.9), k(14.8, 12.8, 3.65, 3.8), k(16.7, 12.2, 2.9, 2.75), k(18.3, 11.55, 1.98, 1.8), k(19.4, 11.25, 1.42, 1.1)],
  backen: [k(14.7, 11.0, 2.05), [2.6, 2.25, 2.0], -12], nase: [k(NX - .22, NY - .02), [.46, .45, .55], -15], nasenfarbe: [166, 106, 92],
  maul: { x: 18.85 + DX, y: x => 9.95 + DY + .17 * (x - DX - 18.85), kinn: 18.4 + DX, dick: .46, breit: .72, linie: [186, 146, 128], bogen: -.09 },
  teile: [{ k: "kopf", e: [k(16.2, 10.1, 0), [2.5, 1.2, 1.7], 8], w: 1.3 }, { k: "kopf", e: [k(19.45, 10.85, .62), [.95, .80, .72], -8], w: .55, s: 1 }],
  ohr: { ort: k(12.0, 15.55, 3.05), hoch: 1.78, breit: 1.66, dick: .24, neig: -14, aus: 20, dreh: 40, spitz: 0, fein: .55 },
  auge: { ort: k(AX, AY, 2.4), r: 1.06, tief: .58, iris: [16, 11, 10], ring: [12, 8, 8], um: [150, 92, 48], rund: .5, pupille: .50, weite: 1.04, richt: [.34, .14, .93], braue: .6, lidrand: .09, lid: .06, schraeg: .1, ho: [196, 140, 88], hu: [212, 164, 116] },
  vorn: { g: [[5.8, 8.4, 2.7], [3.8, 4.9, 3.2], [6.0, 2.0, 2.7], [7.1, .7, 2.8]], r: [2.5, 1.35, .66, .52], flach: .75, fuss: "hand", lang: 2.1, breit: 1.0, dick: .72 },
  hinten: { g: [[-12.4, 8.4, 3.3], [-6.6, 6.0, 4.9], [-13.6, 1.8, 4.3], [-8.2, .7, 4.5]], r: [5.0, 2.8, .84, .66], flach: .6, fuss: "hand", lang: 4.0, breit: 1.25, dick: .74 },
  mittelfuss: [.15, .4],
  /* Der Schwanz ist ein eigener dünner Schlauch (saeuger3d.js), der sich glatt um den Halm legt; hier nur seine Gelenke */
  schwanz: { g: [[-17.6, 8.6, 0], [-25.1, 5.8, 0], [-32.8, 3.2, 0], [-40.5, 1.8, 0], [-48.3, 1.1, 0], [-56.2, .9, 0]], r: [1.0, .85, .72, .6, .48, .3] },
  greifschwanz: { r: [1.05, .72, .60, .50, .40, .26], oben: [122, 90, 70], unten: [192, 162, 138], ansatz: [138, 90, 54] },
  krallen: [190, 160, 140], kralle: .42, sohle: [214, 164, 148], fein: { pfote: 3.0, nah: 14.6 + DX, netz: [.56, .34, .2] }, schnurr: schnurr(19.2 + DX, 11.05 + DY, 1.25, 20, 6.8),
  schnurrfarbe: [74, 56, 44], beinstrich: [7, 4.5], haarab: .5, mitte: [-3, 10, 0], strich: [1.15, .75], dichte: .88,
  fell(p, n, g, z) {
    let [x, y] = p; const s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.15, .85, n[1]), fl = r(2.6);
    /* oben ockerbraun mit dunkleren Spitzen, Flanke und Hinterteil warm rostorange */
    const hinten = auf(-6, -16, x);
    let a = M(M([128, 80, 42], [92, 64, 42], o), [134, 74, 34], hinten * .6), b = M(M([180, 120, 62], [136, 96, 58], o), [178, 102, 44], hinten * .6), l = 2.7, d = .50, dunkel = .2 + .3 * o, steif = .25, mel = .35 + .55 * o;
    /* weißer Bauch mit scharfer Grenze, von der Kehle bis unter den Schwanz */
    const grenze = 6.2 + .10 * Math.max(0, x - 1) - .9 * auf(-12, -19, x) + 1.0 * auf(6, 12, x);
    const u = Math.max(auf(grenze + .4, grenze - .45, y + f * .5), auf(-.45, -.8, n[1]) * auf(7.8, 6.8, y)) * (1 - g.kopf) * (1 - g.schwanz) * (1 - auf(.3, .8, g.bein) * (x < 0 ? 1 : .4));
    a = M(a, [218, 204, 186], u); b = M(b, [250, 244, 232], u); mel *= 1 - u; dunkel *= 1 - u;
    if (g.bein > 0) { const t = g.bein * auf(6.5, 2.5, y), inn = auf(.1, -.4, p[2] < 0 ? -n[2] : n[2]) * g.bein * auf(2.4, 4, y); a = M(a, [176, 122, 82], t); b = M(b, [220, 170, 122], t); a = M(a, [214, 200, 182], inn * .8); b = M(b, [246, 238, 224], inn * .8); l += (mi(x > 0 ? 1.25 : 1.9, .55, auf(5.5, 2.4, y)) - l) * g.bein; d += (mi(.46, .34, auf(5.5, 2.4, y)) - d) * g.bein; mel *= 1 - t; dunkel *= 1 - t; }
    if (g.pfote > 0) { const q = g.pfote * auf(2.9, 1.8, y); a = M(a, [196, 144, 122], q); b = M(b, [232, 190, 166], q); l += (.45 - l) * g.pfote; d += (.34 - d) * g.pfote; }
    if (g.kopf > 0) {
      x -= DX; y -= DY; const kn = Math.hypot(x - NX, y - NY, s); let c = [124, 78, 42], h = [174, 118, 64];
      const st = auf(13.8, 15.6, y) * auf(3.4, 1.4, s); c = M(c, [86, 60, 40], st * .8); h = M(h, [128, 92, 58], st * .8);
      /* Backe warm orange */
      const ba = Math.exp(-Math.pow((x - 14.6) / 2.6, 2) - Math.pow((y - 11.9) / 1.4, 2)); c = M(c, [150, 90, 42], ba * .6); h = M(h, [204, 134, 64], ba * .6);
      const e = Math.hypot((x - AX) / 1.75, (y - AY) / 1.55), li = auf(1.08, .8, e) * auf(.9, 1.6, s); c = M(c, [170, 112, 64], li * .35); h = M(h, [214, 156, 96], li * .35);
      const nas = auf(2.6, 1.2, kn); c = M(c, [150, 100, 70], nas * .7); h = M(h, [190, 138, 102], nas * .7);
      /* Oberlippe, Kinn und Kehle weiß */
      const gk = 10.9 + .06 * (x - 17) - .3 * auf(15, 12, x); const un = auf(gk + .35, gk - .35, y + f * .3) * auf(21, 20.2, x); c = M(c, [216, 204, 188], un); h = M(h, [252, 246, 236], un);
      a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.32 + 1.1 * auf(2.2, 8, kn) * auf(1.2, 3.2, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.25 + .23 * auf(2, 8, kn) - d) * g.kopf; mel += (.3 * st - mel) * g.kopf; dunkel += (.2 * st - dunkel) * g.kopf; steif += (.2 - steif) * g.kopf;
    }
    b = M(b, [66, 46, 30], auf(.42, .28, fl) * mel * .8); b = M(b, [214, 164, 98], auf(.66, .82, fl) * mel * .35);
    return { a, b, l, d, dunkel, steif };
  },
  /* Ohren dicht behaart, außen wie der Rücken, innen ockerrosa mit hellem Saum */
  ohrfell: (rand, innen) => innen ? M([148, 100, 76], [190, 142, 102], auf(.55, .95, rand)) : M([112, 76, 48], [172, 124, 78], auf(.7, .95, rand)),
  wesen: {
    bauch: 7.6, gesaess: 7.4, kann: ["klettern"], stammdicke: 2.7, futter: { art: "korn", r: 1.4, farbe: [196, 158, 92] },
    /* am Halm: Radius in Einheiten, hoch = bis hierher klettert sie */
    halm: { r: 2.7, sitz: 46, hoch: 90, griff: [.35, .05] },
    /* der lange Schwanz soll im Sitzen am Boden liegen */ formen: { sitz: { schw: [-.8, -.6, -.3, -.08, 0] }, keulen: { lende: -.27, brust: -.30, schw: [-.85, -.65, -.35, -.1, 0] }, liegen: { schw: [-.7, -.4, -.2, -.05, 0] }, duck: { schw: [-.7, -.4, -.2, -.05, 0] }, klettern: { y: -1.3, breit: 1.1, fuss: [3.2, 0], vorn: 2, nick: .34, lende: -.56, brust: -.24, hals: -.08, kn: -.08 } },
    gewichte: { halm: 3, klettern: 2.4, knabbern: 2.6, huschen: 2, gehen: .6, schnuppern: 2, putzen: 1.6, maennchen: 1, kratzen: .4, schuetteln: .2, ruhen: .3 },
    schwanzdick: [1.0, .9, .75, .62, .5], wedeln: .5, weg: [12, 28],
  },
});
