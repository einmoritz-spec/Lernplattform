/* Wildschwein: gemeinsamer Bau für Keiler, Bache und Frischling. Einheit rund 2,9 cm (Keiler): Widerrist 32 Einheiten = 92 cm.
   Keilform: vorn hoch und schwer, hinten niedrig und schmal. Der Kopf ist ein Drittel der Länge und sitzt ohne sichtbaren Hals in der Schulter. */
"use strict";
const { bau, auf, M } = require("../../koerper.js");
const mi = (a, b, t) => a + (b - a) * t, glocke = (x, m, b) => Math.exp(-Math.pow((x - m) / b, 2));
const KLEID = {
  keiler: { ruecken: [[32, 27, 25], [72, 62, 52]], seite: [[42, 35, 31], [98, 85, 70]], bauch: [[32, 27, 24], [60, 51, 43]], lauf: [[26, 22, 20], [44, 37, 33]], kopf: [[46, 39, 34], [90, 79, 67]], wange: [[112, 99, 84], [168, 153, 131]], kamm: [[20, 17, 15], [48, 40, 34]], l: 4.6, d: .86, kamm_l: 7.2 },
  keilerSommer: { ruecken: [[50, 42, 36], [92, 78, 64]], seite: [[64, 54, 46], [114, 98, 80]], bauch: [[58, 50, 43], [94, 81, 68]], lauf: [[34, 29, 26], [56, 47, 41]], kopf: [[58, 50, 43], [102, 90, 75]], wange: [[92, 80, 67], [142, 127, 106]], kamm: [[36, 30, 26], [82, 68, 55]], l: 2.8, d: .66, kamm_l: 4.2 },
};
KLEID.bache = { ...KLEID.keiler, ruecken: [[42, 36, 32], [94, 82, 68]], seite: [[54, 46, 40], [120, 106, 88]], kamm: [[28, 23, 21], [66, 56, 47]], l: 4.2, kamm_l: 4.0 };
KLEID.bacheSommer = { ...KLEID.keilerSommer, kamm_l: 2.9, l: 2.6 };
/* Maul läuft gerade mit dem Rüssel nach unten */
const maulY = x => 15.0 - .46 * (x - 27.5) - 1.1 * Math.max(0, x - 30.7);
/* Punkte weich verbinden (für die Gewehre) */
const bogen = P => { const g = i => P[Math.min(P.length - 1, Math.max(0, i))], O = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < (i === P.length - 2 ? 5 : 4); k++) { const t = k / 4, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; O.push(b.map((_, m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } return O; };
const zahn = (P, r) => { const p = bogen(P); return { p, r: p.map((_, i) => Math.max(.03, r * Math.pow(1 - i / (p.length - 1), .55))) }; };
function alt(o) {
  const K = KLEID[o.kleid], w = o.weib ? 1 : 0, br = o.weib ? .88 : 1, ho = o.weib ? -1.7 : 0, R = [[-20.4, 24.3, 17.6, 2.3], [-17.6, 26.8, 14.0, 4.2], [-12, 28.0, 12.0, 4.7], [-5, 28.8, 11.2, 5.1], [2, 30.2, 10.8, 5.5], [7, 30.6, 11.0, 5.5], [11, 29.2, 12.6, 4.8], [14, 27.0, 14.4, 4.1]];
  const winter = !/Sommer/.test(o.kleid), gewehr = zahn([[27.7, 14.4, .7], [28.15, 14.75, 1.65], [28.6, 15.6, 2.15], [28.4, 16.6, 2.35], [27.8, 17.3, 2.25]], .40), haderer = zahn([[26.8, 15.6, 1.4], [27.2, 15.7, 2.05], [27.2, 16.3, 2.4], [26.9, 16.8, 2.4]], .33);
  const t = bau({
    name: o.name, latein: "Sus scrofa", laenge_cm: o.weib ? 130 : 150, massstab: o.weib ? 2.55 : 2.9, bauart: "huf",
    rumpf: R.map(([x, a, b, c]) => [x, a + ho * auf(-6, 6, x), b + 1.3 * auf(-19, -15, x) * auf(13, 9, x), c * br]),
    hals: [[7, 21.2, 8.2, 4.7 * br], [12, 21.6, 7.4, 4.4 * br], [16.5, 21.6, 5.9, 4.0 * br]], halsweich: 3.4, halsgelenk: [10.4, 19.8], kopfgelenk: [16.7, 18.7],
    kopf: [[17.4, 21.7, 5.1, 4.0], [20.4, 20.6, 4.7, 3.8], [23.4, 18.9, 3.75, 3.0], [26.4, 17.1, 2.75, 2.15], [29.2, 15.6, 1.95, 1.6], [31.3, 14.6, 1.5, 1.3]].map(([x, y, h, b]) => [x, y, h, b * (w ? .94 : 1)]),
    backen: [[20.2, 18.6, 1.9], [3.3, 2.8, 2.2], -25], nase: [[32.2, 14.1], [.5, 1.78, 1.68], -20],
    maul: { x: 25.3, y: maulY, kinn: 30.3, dick: 1.15, linie: [30, 24, 22] },
    loecher: [[[32.8, 13.95, .68], [.95, .50, .36]]],
    ohr: { ort: [17.6, 27.2, 3.5], hoch: 3.5, breit: 2.35, dick: .42, neig: -4, aus: 24, dreh: 46, spitz: .3, fein: 1.4 },
    auge: { ort: [22.6, 21.0, 2.7], r: .68, tief: .66, iris: [58, 34, 20], pupille: .46, ring: [17, 13, 11], um: [30, 25, 22], richt: [.45, .16, .88] },
    vorn: { g: [[7.6, 19.0, 3.0], [4.4, 13.0, 3.7], [6.3, 6.3, 3.2], [6.6, 1.35, 3.1]], r: [5.0, 2.8, 1.12, .86], flach: .62, weich: 2, fuss: "huf", lang: 1.9, breit: .78, hufhoch: 1.0, afterweit: 1.05, afterhoch: 1.0 },
    hinten: { g: [[-14.0, 20.6, 2.5], [-10.6, 14.0, 3.5], [-17.0, 8.0, 3.1], [-15.4, 1.35, 3.0]], r: [6.0, 3.3, 1.18, .86], flach: .60, weich: 2, fuss: "huf", lang: 1.9, breit: .76, hufhoch: 1.0, afterweit: 1.05, afterhoch: 1.0 },
    teile: [{ k: "kopf", e: [[21.2, 15.6, 0], [3.8, 2.1, 1.9], -18], w: 1.6 }, { k: "brust", e: [[7.5, 21.5, 2.6], [5.0, 6.5, 3.2], 12], w: 3, s: 1 }, { k: "hinten2", e: [[-17.5, 8.2, 3.1], [.8, 1.5, .85], 14], w: 1, s: 1 }, { k: "vorn2", e: [[6.3, 2.5, 3.1], [1.0, .9, .95], 0], w: .6, s: 1 }, { k: "hinten2", e: [[-15.9, 2.5, 3.0], [1.0, .9, .95], 0], w: .6, s: 1 }],
    mittelfuss: [.2, .45],
    schwanz: { g: [[-20.0, 23.6, 0], [-21.6, 21.8, 0], [-22.3, 19.6, 0], [-22.6, 17.4, 0], [-22.7, 15.2, 0], [-22.7, 13.2, 0]], r: [1.0, .62, .5, .44, .40, .34] },
    horn: w ? [] : [{ ...gewehr, k: "kiefer", glatt: 1, farbe: [196, 178, 142], spitze: [240, 232, 212] }, { ...haderer, glatt: 1, farbe: [178, 158, 122], spitze: [222, 208, 180] }],
    nasenfarbe: [68, 56, 52], hufe: [34, 29, 27], sohle: [34, 29, 27], fein: { pfote: 9, ...(o.fein || {}) }, beinstrich: [17, 11], haarab: .6, kopfmitte: [23, 20, 0], mitte: [3, 17, 0], radius: 48,
    fell(p, n, g, z) {
      const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = (r(.8) - .5), f2 = (r(.25) - .5), oben = auf(-.1, .8, n[1]), u = auf(-.35, -.85, n[1]);
      const Z = (P, t) => [M(P[0], P[1], 0), P[1]], misch = (A, B, t) => [M(A[0], B[0], t), M(A[1], B[1], t)];
      let c = misch(K.seite, K.ruecken, klamm(oben + f2 * .5)); c = misch(c, K.bauch, u); let l = K.l * (1 - .25 * u), d = K.d, dunkel = .55 + .3 * oben, steif = winter ? .34 : .16;
      /* Kamm: Nacken bis hinter den Widerrist, ausgefranst */
      const rl = y > 20 ? auf(2.0, .6, s) * auf(.45, .8, n[1]) : 0, kamm = rl * auf(-9, 1, x) * auf(21, 17.5, x); c = misch(c, K.kamm, kamm * .9); l = mi(l, K.kamm_l * (.8 + .4 * auf(-6, 8, x)), kamm); steif = mi(steif, 1, kamm); d = mi(d, .74, kamm);
      if (g.bein > 0) { const t = auf(13.8, 9.2, y + f * 2.5); c = misch(c, K.lauf, t * g.bein); l = mi(l, mi(K.l * .8, .72, auf(14, 8.5, y)), g.bein); d = mi(d, mi(.9, .46, auf(14, 8.5, y)), g.bein); dunkel *= 1 - t * g.bein; steif = mi(steif, .1, t * g.bein); }
      if (g.schwanz > 0) { const q = z.laengs; c = misch(c, K.kamm, auf(.3, .75, q) * g.schwanz); l = mi(l, mi(1.0, 3.4, auf(.6, .85, q)), g.schwanz); d = mi(d, .5, g.schwanz); steif = mi(steif, .15, g.schwanz); }
      if (g.kopf > 0) {
        /* Achse des Rüssels: q von 0 (Hinterkopf) bis 1 (Scheibe), h = Höhe darüber */
        const kn = Math.hypot(x - 32.3, y - 13.85, s), q = 1 - kn / 16.5, h = (y - 13.9) - (32.3 - x) * .50;
        let k = K.kopf; const wange = auf(1.0, -.9, h + f * 1.2) * auf(.10, .3, q) * auf(.78, .60, q); k = misch(k, K.wange, wange * (1 - .45 * auf(maulY(x) + .1, maulY(x) - .5, y))); const ums = auf(2.6, 1.1, Math.hypot(x - 22.6, y - 21, s - 3)); k = misch(k, K.ruecken, ums * .6);
        const dunkelR = auf(.68, .9, q); k = misch(k, [[42, 35, 32], [66, 56, 50]], dunkelR * .85); const br = auf(1.6, .5, s) * auf(.6, 1.4, h) * auf(.25, .5, q); k = misch(k, K.ruecken, br * .5);
        const kehl = auf(maulY(x) - 1.6, maulY(x) - 3, y) * auf(27, 24, x); k = misch(k, K.kamm, kehl * .5);
        c = misch(c, k, g.kopf); const L = (mi(mi(.5, winter ? 2.0 : 1.4, auf(10.5, 11.0, kn + f)), winter ? 3.4 : 1.9, auf(11, 15.5, kn)) + (winter ? 1.0 : .4) * wange * auf(7.5, 10, kn)) * mi(.28, 1, auf(1.0, 2.6, Math.hypot(x - 22.6, y - 21, s - 3))); l = mi(l, mi(L, K.kamm_l * .75, kamm * auf(12, 15, kn)), g.kopf); d = mi(d, mi(.40, .80, auf(7, 13, kn)), g.kopf); dunkel = mi(dunkel, .35, g.kopf); steif = mi(steif, kamm > .3 ? .7 : .03, g.kopf);
      }
      return { a: c[0], b: c[1], l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([74, 60, 52], [44, 36, 32], auf(.3, .85, rand)) : M(M(K.kopf[0], K.kopf[1], .25), [26, 21, 19], auf(-.3, .6, y)),
    wesen: { gewichte: { wiederkaeuen: 0, aesen: 5.5, scharren: .2, ruhen: .7, schnuppern: 1.6, traben: .8 }, formen: { liegen: { schw: [-.9, -.75, -.35, -.1, 0] } }, ...(o.wesen || {}) },
  });
  t.nase.r = [1.25, 1.9, 1.8]; return t;
}
/* Frischling: rund, kurz, großer Kopf, Einheit rund 1 cm. Helle Längsstreifen folgen dem Rumpf */
const jungY = x => 14.75 - .36 * (x - 23) - 1.1 * Math.max(0, x - 25.4);
function jung(o) {
  const R = [[-17.4, 21.6, 15.6, 2.2], [-15.2, 23.9, 13.2, 4.0], [-11, 25.9, 11.9, 4.8], [-5, 27.0, 11.3, 5.1], [1, 26.6, 11.2, 5.0], [6, 25.5, 11.7, 4.6], [10, 24.3, 12.8, 4.1], [13, 23.5, 14.0, 3.7]];
  const rumpf = x => { let i = 0; while (i < R.length - 2 && x > R[i + 1][0]) i++; const t = klamm((x - R[i][0]) / (R[i + 1][0] - R[i][0])); return [1, 2, 3].map(k => mi(R[i][k], R[i + 1][k], t)); };
  const HELL = [[152, 129, 96], [190, 166, 126]], DUNKEL = [[56, 42, 33], [86, 65, 48]], BRAUN = [[92, 73, 55], [130, 105, 79]], BAUCH = [[136, 120, 100], [172, 155, 131]], misch = (A, B, t) => [M(A[0], B[0], t), M(A[1], B[1], t)];
  const t = bau({
    name: o.name, latein: "Sus scrofa", laenge_cm: 45, massstab: .98, bauart: "huf", rumpf: R,
    hals: [[6, 18.6, 6.2, 4.2], [11, 18.9, 5.7, 3.9], [15, 19.5, 4.8, 3.6]], halsweich: 3, halsgelenk: [9.6, 18.4], kopfgelenk: [14.6, 18.0],
    kopf: [[15.6, 20.2, 4.2, 3.7], [18.2, 19.6, 3.95, 3.55], [20.8, 18.2, 3.05, 2.75], [23.2, 16.75, 2.1, 1.9], [25.5, 15.6, 1.45, 1.3]],
    backen: [[17.6, 17.6, 1.7], [2.8, 2.4, 2.1], -20], nase: [[26.35, 15.2], [.45, 1.42, 1.38], -18],
    maul: { x: 21.4, y: jungY, kinn: 24.6, dick: .95, linie: [74, 56, 45] }, loecher: [[[26.85, 15.1, .55], [.8, .42, .30]]],
    ohr: { ort: [15.0, 24.3, 3.3], hoch: 2.7, breit: 2.0, dick: .36, neig: -4, aus: 30, dreh: 48, spitz: .25 },
    auge: { ort: [20.2, 19.9, 2.6], r: .80, tief: .60, iris: [52, 31, 20], pupille: .48, ring: [20, 14, 11], um: [58, 42, 32], richt: [.48, .14, .87] },
    vorn: { g: [[6.6, 17.2, 2.4], [4.0, 12.4, 3.0], [5.6, 6.0, 2.6], [5.8, 1.25, 2.5]], r: [3.7, 2.2, .95, .70], flach: .64, weich: 1.8, fuss: "huf", lang: 1.6, breit: .62, afterweit: .85, afterhoch: .8 },
    hinten: { g: [[-12.6, 18.2, 2.1], [-9.4, 12.6, 2.9], [-14.7, 7.2, 2.5], [-13.2, 1.25, 2.4]], r: [5.0, 2.8, 1.0, .72], flach: .62, weich: 1.8, fuss: "huf", lang: 1.6, breit: .60, afterweit: .85, afterhoch: .8 },
    teile: [{ k: "kopf", e: [[18.4, 15.8, 0], [3.2, 1.9, 1.8], -14], w: 1.5 }, { k: "hinten2", e: [[-15.0, 7.4, 2.5], [.7, 1.2, .72], 14], w: .9, s: 1 }],
    mittelfuss: [.2, .45], schwanz: { g: [[-17.2, 20.9, 0], [-18.6, 19.4, 0], [-19.2, 17.6, 0], [-19.5, 16.0, 0], [-19.6, 14.6, 0], [-19.6, 13.4, 0]], r: [.8, .5, .4, .36, .32, .26] },
    nasenfarbe: [104, 78, 70], hufe: [46, 38, 34], sohle: [46, 38, 34], fein: { pfote: 8.5 }, beinstrich: [16, 10], haarab: .6, kopfmitte: [20, 19, 0], mitte: [1, 15, 0], radius: 42,
    fell(p, n, g, z) {
      const [x, y] = p, s = Math.abs(p[2]), f = z.rauschen(.45) - .5, f2 = z.rauschen(1.3) - .5, [o, u, b] = rumpf(x), h = (o - u) / 2, w = Math.atan2(s / b, (y - (o + u) / 2) / h);
      /* dunkler Aalstrich, daneben je Seite vier helle Streifen, die nach unten auslaufen */
      const st = auf(-.15, .35, Math.cos((w + f * .34 + .02 * Math.sin(x * .5)) / .47 * Math.PI * 2 / 1.0 + Math.PI) + f2 * .5) * auf(-17.5, -14.5, x) * auf(15.5, 11, x) * (.80 + .4 * f2), zone = auf(2.25, 1.7, w);
      let c = misch(BRAUN, DUNKEL, .75 * auf(1.9, 1.0, w)); c = misch(c, HELL, st * zone); c = misch(c, BAUCH, auf(1.95, 2.5, w)); let l = 2.3, d = .60, dunkel = .2, steif = .12;
      if (g.bein > 0) { const t = auf(14, 9.5, y + f); c = misch(c, [[92, 74, 58], [126, 103, 80]], t * g.bein); c = misch(c, [[78, 58, 45], [108, 82, 62]], auf(5, 2.2, y) * g.bein); l = mi(l, mi(2.0, .6, auf(13, 8, y)), g.bein); d = mi(d, mi(.62, .42, auf(13, 8, y)), g.bein); dunkel *= 1 - t * g.bein; }
      if (g.schwanz > 0) { c = misch(c, BRAUN, g.schwanz); l = mi(l, mi(.8, 1.5, auf(.6, .9, z.laengs)), g.schwanz); d = mi(d, .4, g.schwanz); }
      if (g.kopf > 0) {
        const kn = Math.hypot(x - 26.3, y - 15.2, s), h2 = (y - 15.2) - (26.3 - x) * .48; let k = BRAUN; k = misch(k, DUNKEL, auf(1.7, .5, s) * auf(.3, 1.4, h2) * auf(4, 9, kn) * .55); const wa = auf(.5, -1.0, h2 + f2) * auf(3, 6, kn) * auf(13, 9, kn); k = misch(k, HELL, wa * .55);
        k = misch(k, [[76, 56, 44], [104, 78, 60]], auf(5, 2, kn) * .8 * auf(jungY(x) - .4, jungY(x), y)); const ueber = Math.exp(-Math.pow((y - 21.6) / .5, 2)) * auf(1.6, 2.2, s) * auf(18.5, 19.6, x) * auf(21.6, 20.6, x); k = misch(k, HELL, ueber * .6);
        c = misch(c, k, g.kopf); const L = mi(mi(.45, 1.5, auf(8.2, 8.7, kn + f2)), 2.0, auf(9, 12, kn)) * mi(.28, 1, auf(1.1, 2.4, Math.hypot(x - 20.2, y - 19.9, s - 2.9))); l = mi(l, L, g.kopf); d = mi(d, mi(.36, .58, auf(6, 11, kn)), g.kopf); steif = mi(steif, .02, g.kopf); dunkel *= 1 - g.kopf;
      }
      return { a: c[0], b: c[1], l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([128, 98, 80], [104, 78, 58], auf(.3, .85, rand)) : M([118, 88, 62], [66, 47, 36], auf(.1, .8, y)),
    wesen: { gewichte: { wiederkaeuen: 0, aesen: 4, traben: 2, scharren: .2, ruhen: .6, schnuppern: 2 }, formen: { liegen: { schw: [-.9, -.75, -.35, -.1, 0] } } },
  });
  t.nase.r = [1.0, 1.55, 1.5]; return t;
}
function klamm(x) { return Math.min(1, Math.max(0, x)); }
module.exports = { alt, jung };
