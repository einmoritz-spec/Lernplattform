/* Wasserspitzmaus: samtschwarz oben, silberweiß unten mit scharfer Grenze, lange bewegliche Rüsselnase, winzige Augen, Ohren im Fell mit weißem Büschel,
   große Hinterfüße und Schwanzunterseite mit weißem Borstensaum. Einheit rund 0,21 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
const NX = 26.6, NY = 7.0, AX = 19.2, AY = 9.7;
/* Schwanzglieder kaum verrunden, sonst Perlenkette */
const glatt = A => { for (const t of A.teile) if (/^schwanz/.test(t.k)) t.w = .2; return A; };
/* Grenze zwischen Schwarz und Weiß: Höhe je nach Längslage */
const grenze = x => x < -14 ? 6.0 + (-14 - x) * .12 : x < 6 ? 6.0 : x < 17 ? 6.0 + (x - 6) * .10 : 7.1 - (x - 17) * .10;
module.exports = glatt(bau({
  name: "Wasserspitzmaus", latein: "Neomys fodiens", laenge_cm: 9, massstab: .21, bauart: "nager",
  rumpf: [[-20.6, 9.0, 4.6, 2.4], [-18, 12.4, 3.2, 4.6], [-13, 14.8, 2.2, 6.2], [-7, 15.6, 1.8, 6.6], [-1, 15.2, 2.0, 6.3], [5, 14.4, 2.6, 5.8], [9, 13.0, 3.4, 5.0], [11, 12.2, 4.2, 4.4]],
  hals: [[5.5, 8.2, 4.5, 4.9], [9.8, 8.6, 3.9, 4.4], [13.2, 9.0, 3.6, 4.1]], kopfgelenk: [13.4, 9.2], kopfmitte: [19.5, 8.6, 0],
  kopf: [[13.8, 9.3, 3.6, 4.1], [16.8, 9.4, 3.2, 3.6], [19.4, 8.7, 2.4, 2.6], [21.8, 7.95, 1.6, 1.75], [24.4, 7.4, 1.12, 1.25], [25.9, 7.1, .74, .84]],
  backen: [[16.2, 7.9, 1.6], [2.7, 2.0, 2.0], -8], nase: [[NX, NY], [.52, .46, .66], -10], nasenfarbe: [84, 62, 61],
  maul: { x: 21.2, y: x => 6.55 + .02 * (x - 21.2), kinn: 23.7, dick: .55, breit: .85, linie: [120, 88, 80] },
  teile: [{ k: "kopf", e: [[24.0, 7.0, .55], [1.7, .72, .62], -8], w: .6, s: 1 }],
  ohr: { ort: [14.0, 11.2, 3.9], hoch: .8, breit: .95, dick: .2, fein: .5, neig: -28, aus: 34, dreh: 60, spitz: 0 },
  auge: { ort: [AX, AY, 2.2], r: .46, tief: .52, iris: [16, 12, 12], ring: [12, 9, 9], um: [44, 39, 40], rund: .9, pupille: .5, richt: [.42, .34, .84] },
  vorn: { g: [[7.0, 6.9, 3.0], [5.0, 4.2, 3.7], [6.8, 1.7, 3.2], [7.8, .65, 3.3]], r: [2.6, 1.4, .74, .58], flach: .8, fuss: "hand", lang: 2.1, breit: 1.05, dick: .75 },
  hinten: { g: [[-12.2, 6.8, 3.3], [-7.6, 4.2, 4.8], [-14.0, 1.3, 4.5], [-9.0, .68, 4.8]], r: [4.6, 2.4, .86, .72], flach: .62, fuss: "hand", lang: 4.3, breit: 1.3, dick: .85 },
  mittelfuss: [.15, .35],
  schwanz: { g: [[-20.0, 6.0, 0], [-26.4, 4.4, 0], [-32.8, 3.1, 0], [-39.2, 2.2, 0], [-45.4, 1.7, 0], [-51.0, 1.5, 0]], r: [1.35, 1.0, .86, .74, .60, .34] },
  krallen: [168, 150, 138], kralle: .4, sohle: [150, 112, 104], fein: { pfote: 3.0, nah: 17 }, schnurr: schnurr(24.6, 7.0, .85, 22, 4.6), schnurrfarbe: [196, 190, 184],
  beinstrich: [7, 4], haarab: .5, mitte: [-4, 8, 0],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.9) - .5, o = auf(-.2, .9, n[1]);
    /* oben schwarz mit schiefergrauem Schimmer */
    let a = M([34, 31, 33], [22, 21, 23], o), b = M([58, 54, 56], [46, 44, 47], o), l = 2.3, d = .52, dunkel = .1, steif = .10;
    const w = auf(.55, -.55, y - grenze(x) + f * .9) * (1 - g.schwanz) * (1 - g.pfote); a = M(a, [172, 170, 168], w); b = M(b, [228, 227, 223], w); dunkel *= 1 - w;
    if (g.bein > 0) { const t = auf(5.2, 2.6, y) * g.bein, c = [84, 71, 68]; a = M(a, c, t * .85); b = M(b, [124, 107, 101], t * .85); l += (mi(1.6, .45, auf(5, 2.2, y)) - l) * g.bein; d += (mi(.5, .36, auf(5, 2.2, y)) - d) * g.bein; }
    if (g.pfote > 0) { a = M(a, [88, 74, 71], g.pfote); b = M(b, [126, 109, 103], g.pfote); l += (.35 - l) * g.pfote; d += (.36 - d) * g.pfote;
      /* weißer Borstensaum am Außenrand der Füße */ const saum = g.pfote * auf(1.0, .3, y) * auf(.45, .85, Math.abs(n[2])); a = M(a, [198, 192, 186], saum * .8); b = M(b, [240, 237, 231], saum * .8); l += .6 * saum; }
    if (g.schwanz > 0) { /* oben dunkel, unten der Kiel aus weißen Borsten */ const k = auf(-.25, -.72, n[1]); a = M(a, M([52, 45, 46], [192, 188, 183], k), g.schwanz); b = M(b, M([82, 73, 72], [238, 236, 231], k), g.schwanz); l += (mi(.65, 1.7, k) - l) * g.schwanz; d += (.36 - d) * g.schwanz; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) {
      const kn = Math.hypot(x - NX, y - NY, s); l += (.35 + 1.75 * auf(3.5, 12, kn) * auf(.4, 1.8, Math.hypot(x - AX, y - AY)) - l) * g.kopf; d += (.27 + .24 * auf(3, 11, kn) - d) * g.kopf;
      /* Rüssel nach vorn bräunlich und fast nackt */ const ru = auf(4.6, 1.2, kn) * g.kopf; a = M(a, [70, 57, 57], ru * .7); b = M(b, [104, 87, 84], ru * .7);
      /* weißer Fleck hinter dem Auge */ const fl = auf(1.15, .5, Math.hypot((x - AX + 1.25) / .62, (y - AY - .1) / .42)) * g.kopf; a = M(a, [176, 172, 168], fl * .6); b = M(b, [208, 204, 199], fl * .65);
    }
    /* weißes Büschel am Ohr */ const ob = auf(.62, .1, Math.hypot(x - 13.9, y - 11.0, s - 4.0)) * (1 - g.schwanz); a = M(a, [176, 172, 168], ob * .85); b = M(b, [230, 227, 222], ob * .85);
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([64, 50, 49], [132, 125, 121], auf(.5, .95, rand)) : [44, 40, 41],
  wesen: { kann: ["schwimmen"], bauch: 7.6, gesaess: 7.0, formen: { liegen: { brust: -.06 } }, gewichte: { huschen: 4.4, gehen: 1.6, schnuppern: 4, maennchen: .4, knabbern: .5, putzen: 2.2, schwimmen: 3 }, futter: { art: "korn", r: .62, farbe: [150, 120, 78] }, schwanzdick: [1.1, .9, .8, .7, .5], wedeln: .5, weg: [14, 34], wasser: { tempo: 24, schlag: 3.4, schwanz: "welle" } },
}));
