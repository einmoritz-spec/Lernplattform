/* Wildschwein: gemeinsamer Bau für Keiler, Bache und Frischling. Einheit rund 2,55 cm (Keiler): Widerrist 36 Einheiten = 92 cm.
   Keilform: vorn hoch und schwer, hinten niedrig und schmal. Der Kopf ist ein Drittel der Länge und sitzt ohne sichtbaren Hals in der Schulter. */
"use strict";
const { bau, auf, M } = require("../../koerper.js");
const mi = (a, b, t) => a + (b - a) * t, glocke = (x, m, b) => Math.exp(-Math.pow((x - m) / b, 2));
const KLEID = {
  keiler: { ruecken: [[32, 27, 25], [72, 62, 52]], seite: [[42, 35, 31], [98, 85, 70]], bauch: [[32, 27, 24], [60, 51, 43]], lauf: [[26, 22, 20], [44, 37, 33]], kopf: [[46, 39, 34], [90, 79, 67]], wange: [[112, 99, 84], [168, 153, 131]], kamm: [[14, 12, 11], [34, 28, 24]], l: 4.6, d: .69, kamm_l: 5.0 },
  keilerSommer: { ruecken: [[40, 33, 29], [96, 82, 67]], seite: [[52, 43, 37], [128, 111, 91]], bauch: [[58, 50, 43], [94, 81, 68]], lauf: [[34, 29, 26], [56, 47, 41]], kopf: [[58, 50, 43], [102, 90, 75]], wange: [[92, 80, 67], [142, 127, 106]], kamm: [[24, 20, 18], [54, 45, 37]], l: 2.9, d: .59, kamm_l: 3.4 },
};
KLEID.bache = { ...KLEID.keiler, ruecken: [[42, 36, 32], [94, 82, 68]], seite: [[54, 46, 40], [120, 106, 88]], kamm: [[20, 17, 15], [46, 39, 33]], l: 4.2, kamm_l: 4.2 };
KLEID.bacheSommer = { ...KLEID.keilerSommer, kamm_l: 2.9, l: 2.6 };
/* Maul läuft gerade mit dem Rüssel nach unten */
const maulY = x => 17.3 - .36 * (x - 26) - 1.1 * Math.max(0, x - 29.7);
/* Punkte weich verbinden (für die Gewehre) */
const bogen = P => { const g = i => P[Math.min(P.length - 1, Math.max(0, i))], O = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < (i === P.length - 2 ? 5 : 4); k++) { const t = k / 4, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; O.push(b.map((_, m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } return O; };
const NX = 30.9, NY = 17.0, MX = 24.0, AU = [21.5, 23.5, 2.8];
/* Rüsselscheibe: eine große Kugel vor der Nase schneidet das Ende flach und leicht hohl ab, dazu die Nasenlöcher */
const stirn = (x, y, R, L, lr) => [[[x + R * .97, y - R * .24, 0], [R, R, R]], [L, lr]];
const zahn = (P, r) => { const p = bogen(P); return { p, r: p.map((_, i) => Math.max(.03, r * Math.pow(1 - i / (p.length - 1), .55))) }; };
function alt(o) {
  const K = KLEID[o.kleid], w = o.weib ? 1 : 0, br = o.weib ? .88 : 1, ho = o.weib ? -1.7 : 0, R = [[-20.2, 25.8, 18.6, 2.6], [-17.4, 28.9, 16.2, 4.3], [-12, 30.7, 15.0, 4.9], [-5, 31.7, 14.2, 5.2], [1.5, 33.4, 13.2, 5.7], [6.5, 34.0, 13.1, 5.7], [10.5, 32.6, 15.0, 5.0], [13.5, 30.2, 17.2, 4.3]];
  const winter = !/Sommer/.test(o.kleid), gewehr = zahn([[26.1, 17.1, .8], [26.6, 17.4, 1.85], [27.0, 18.2, 2.35], [26.85, 19.2, 2.55], [26.2, 20.0, 2.45]], .40), haderer = zahn([[25.4, 17.9, 1.6], [25.75, 18.0, 2.25], [25.75, 18.6, 2.6], [25.4, 19.1, 2.55]], .33);
  const t = bau({
    name: o.name, latein: "Sus scrofa", laenge_cm: o.weib ? 130 : 150, massstab: o.weib ? 2.25 : 2.55, bauart: "huf",
    rumpf: R.map(([x, a, b, c]) => [x, a + ho * auf(-6, 6, x), b, c * br]),
    hals: [[7, 24, 8.8, 4.9 * br], [12, 24.4, 8.0, 4.6 * br], [16, 24.2, 6.4, 4.2 * br]], halsweich: 3.4, halsgelenk: [8.8, 21.6], kopfgelenk: [14.4, 21.2],
    kopf: [[16.8, 24.4, 5.4, 4.15], [19.6, 23.2, 5.0, 3.95], [22.4, 21.5, 4.0, 3.2], [25, 19.8, 3.1, 2.4], [27.5, 18.5, 2.25, 1.8], [30.1, 17.4, 1.68, 1.5]].map(([x, y, h, b]) => [x, y, h, b * (w ? .94 : 1)]),
    backen: [[19.6, 20.8, 2.0], [3.6, 3.3, 2.5], -22], nase: [[NX, NY], [.85, 1.86, 2.0], -14],
    maul: { x: MX, y: maulY, kinn: 29.1, dick: 1.15, linie: [30, 24, 22] },
    loecher: stirn(NX + .42, NY - .1, 6, [NX + .3, NY - .1, .74], [.9, .52, .40]),
    ohr: { ort: [16.8, 30.2, 4.2], hoch: 4.0, breit: 2.7, dick: .46, neig: -4, aus: 32, dreh: 48, spitz: .55, fein: 1.45 },
    auge: { ort: AU, r: .70, tief: .64, iris: [58, 34, 20], pupille: .46, ring: [17, 13, 11], um: [30, 25, 22], richt: [.45, .16, .88] },
    vorn: { g: [[7.4, 22.5, 3.0], [4.2, 16.0, 3.7], [6.1, 7.6, 3.2], [6.5, 1.35, 3.1]], r: [5.2, 3.0, 1.15, .88], flach: .62, weich: 2.2, fuss: "huf", lang: 1.9, breit: .78, hufhoch: 1.0, afterweit: 1.05, afterhoch: 1.0 },
    hinten: { g: [[-14.0, 23.4, 2.6], [-10.4, 15.6, 3.5], [-17.0, 8.4, 3.1], [-15.2, 1.35, 3.0]], r: [6.4, 4.0, 1.35, .88], flach: .60, weich: 2.4, fuss: "huf", lang: 1.9, breit: .76, hufhoch: 1.0, afterweit: 1.05, afterhoch: 1.0 },
    teile: [{ k: "kopf", e: [[20.8, 18.3, 0], [4.0, 2.6, 2.1], -16], w: 1.6 }, { k: "brust", e: [[7.5, 24.5, 2.6], [5.2, 7.5, 3.3], 10], w: 3, s: 1 }, { k: "lende", e: [[-8.2, 18.6, 2.3], [4.6, 4.2, 2.4], 0], w: 3, s: 1 }, { k: "hinten0", z: [[-16.6, 23, 2.2], [-14.2, 14.2, 3.2], 3.4, 2.0, .7], w: 2.6, s: 1 }, { k: "hinten2", e: [[-17.5, 8.6, 3.1], [.8, 1.6, .85], 14], w: 1, s: 1 }, { k: "vorn2", e: [[6.2, 2.5, 3.1], [1.0, .9, .95], 0], w: .6, s: 1 }, { k: "hinten2", e: [[-15.7, 2.5, 3.0], [1.0, .9, .95], 0], w: .6, s: 1 }],
    mittelfuss: [.2, .45],
    schwanz: { g: [[-19.4, 25.0, 0], [-20.9, 23.2, 0], [-21.5, 20.8, 0], [-21.8, 18.4, 0], [-21.9, 16.0, 0], [-21.9, 13.8, 0]], r: [1.0, .62, .5, .44, .40, .34] },
    horn: w ? [] : [{ ...gewehr, k: "kiefer", glatt: 1, farbe: [196, 178, 142], spitze: [240, 232, 212] }, { ...haderer, glatt: 1, farbe: [178, 158, 122], spitze: [222, 208, 180] }],
    nasenfarbe: [62, 51, 47], hufe: [34, 29, 27], sohle: [34, 29, 27], fein: { pfote: 9, ...(o.fein || {}) }, beinstrich: [17, 10], haarab: .6, kopfmitte: [22, 22.5, 0], mitte: [3, 19, 0], radius: 48,
    fell(p, n, g, z) {
      const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = (r(.8) - .5), f2 = (r(.25) - .5), oben = auf(-.1, .8, n[1]), u = auf(-.35, -.85, n[1]);
      const Z = (P, t) => [M(P[0], P[1], 0), P[1]], misch = (A, B, t) => [M(A[0], B[0], t), M(A[1], B[1], t)];
      let c = misch(K.seite, K.ruecken, klamm(oben + f2 * .55 + (z.rauschen(3.2) - .5) * .9)); c = misch(c, K.bauch, u); let l = K.l * (1 - .55 * u), d = K.d, dunkel = .55 + .3 * oben, steif = winter ? .34 : .16;
      /* Kamm: Nacken bis hinter den Widerrist, ausgefranst */
      const rl = y > 22 ? auf(2.3, .9, s) * auf(.45, .8, n[1]) : 0, kamm = rl * auf(-10, 1, x) * auf(16.5, 11.5, x); c = misch(c, K.kamm, Math.max(kamm * .95, .75 * (y > 22 ? auf(3.0, .8, s) * auf(.4, .8, n[1]) : 0) * auf(-20, -13, x) * auf(18, 13, x))); l = mi(l, K.kamm_l * (.8 + .3 * auf(-6, 3, x) - .45 * auf(5, 12, x)), kamm); steif = mi(steif, .5 - .45 * auf(5, 10, x), kamm); d = mi(d, .52, kamm);
      if (g.bein > 0) { const t = auf(14.2, 9, y + f * 2); c = misch(c, K.lauf, t * g.bein); l = mi(l, mi(K.l * .85, .66, auf(23, 12.5, y)), g.bein); d = mi(d, mi(K.d, .46, auf(21, 12, y)), g.bein); dunkel *= 1 - t * g.bein; steif = mi(steif, .1, t * g.bein); }
      if (g.schwanz > 0) { const q = z.laengs; c = misch(c, K.kamm, auf(.3, .75, q) * g.schwanz); l = mi(l, mi(1.0, 3.4, auf(.6, .85, q)), g.schwanz); d = mi(d, .5, g.schwanz); steif = mi(steif, .15, g.schwanz); }
      if (g.kopf > 0) {
        /* Achse des Rüssels: q von 0 (Hinterkopf) bis 1 (Scheibe), h = Höhe darüber */
        const kn = Math.hypot(x - NX, y - NY, s) * 1.12, q = 1 - kn / 16.5, h = (y - 17.6) - (NX - x) * .42;
        let k = K.kopf; const wange = auf(1.0, -.9, h + f * 1.2) * auf(.10, .3, q) * auf(.78, .60, q); k = misch(k, K.wange, wange * (1 - .45 * auf(maulY(x) + .1, maulY(x) - .5, y))); const ums = auf(2.6, 1.1, Math.hypot(x - AU[0], y - AU[1], s - 3)); k = misch(k, K.ruecken, ums * .6);
        const dunkelR = auf(.68, .9, q); k = misch(k, [[42, 35, 32], [66, 56, 50]], dunkelR * .85); const br = auf(1.6, .5, s) * auf(.6, 1.4, h) * auf(.25, .5, q); k = misch(k, K.ruecken, br * .5);
        const kehl = auf(maulY(x) - 1.6, maulY(x) - 3, y) * auf(25.5, 22.5, x); k = misch(k, K.kamm, kehl * .5);
        c = misch(c, k, g.kopf); const L = (mi(mi(.5, winter ? 1.5 : 1.3, auf(10.5, 11.0, kn + f)), winter ? 2.6 : 1.9, auf(11, 16, kn)) + (winter ? 1.0 : .4) * wange * auf(7.5, 10, kn)) * mi(.28, 1, auf(1.0, 2.6, Math.hypot(x - AU[0], y - AU[1], s - 3))); l = mi(l, L, g.kopf); d = mi(d, mi(.40, winter ? .54 : .50, auf(7, 13, kn)), g.kopf); dunkel = mi(dunkel, .35, g.kopf); steif = mi(steif, .05, g.kopf);
      }
      /* Schnittflächen am Kiefergelenk ohne Haare, sonst sieht man eine Fuge */
      if (x > MX - 1.6 && x < MX + .15 && Math.abs(n[0]) > .7 && y < maulY(x)) l = .2;
      return { a: c[0], b: c[1], l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([74, 60, 52], [44, 36, 32], auf(.3, .85, rand)) : M(M(K.kopf[0], K.kopf[1], .25), [26, 21, 19], auf(-.3, .6, y)),
    wesen: { gewichte: { wiederkaeuen: 0, aesen: 5.5, scharren: .2, ruhen: .7, schnuppern: 1.6, traben: .8 }, bauch: 8.8, formen: { tief: { y: -.45, nick: -.02, brust: -.08, hals: -.87, kn: -.80 }, liegen: { schw: [-1.5, -1.45, -1.2, -.6, 0] } }, ...(o.wesen || {}) },
  });
  t.nase.r = [.95, 1.62, 1.72]; t.teile.find(e => e.nase).w = .45; return t;
}
/* Frischling: rund, kurz, großer Kopf, Einheit rund 1 cm. Helle Längsstreifen folgen dem Rumpf */
const jungY = x => 15.95 - .28 * (x - 21) - 1.1 * Math.max(0, x - 24.6);
function jung(o) {
  const R = [[-17.4, 21.6, 15.6, 2.2], [-15.2, 23.9, 13.2, 4.0], [-11, 25.9, 11.9, 4.8], [-5, 27.0, 11.3, 5.1], [1, 26.6, 11.2, 5.0], [6, 25.5, 11.7, 4.6], [10, 24.3, 12.8, 4.1], [13, 23.5, 14.0, 3.7]];
  const rumpf = x => { let i = 0; while (i < R.length - 2 && x > R[i + 1][0]) i++; const t = klamm((x - R[i][0]) / (R[i + 1][0] - R[i][0])); return [1, 2, 3].map(k => mi(R[i][k], R[i + 1][k], t)); };
  const HELL = [[152, 129, 96], [190, 166, 126]], DUNKEL = [[56, 42, 33], [86, 65, 48]], BRAUN = [[92, 73, 55], [130, 105, 79]], BAUCH = [[136, 120, 100], [172, 155, 131]], misch = (A, B, t) => [M(A[0], B[0], t), M(A[1], B[1], t)];
  const t = bau({
    name: o.name, latein: "Sus scrofa", laenge_cm: 45, massstab: .98, bauart: "huf", rumpf: R,
    hals: [[6, 18.6, 6.2, 4.2], [11, 18.9, 5.7, 3.9], [15, 19.5, 4.8, 3.6]], halsweich: 3, halsgelenk: [8.4, 18.2], kopfgelenk: [13.2, 18.0],
    kopf: [[15.6, 20.1, 4.0, 3.8], [18.0, 19.3, 3.65, 3.6], [20.2, 18.2, 2.95, 2.85], [22.6, 16.95, 2.15, 1.95], [25.0, 15.95, 1.42, 1.26]],
    backen: [[17.6, 17.6, 1.7], [2.8, 2.4, 2.1], -20], nase: [[25.7, 15.65], [.62, 1.42, 1.5], -14],
    maul: { x: 20.4, y: jungY, kinn: 24.0, dick: .9, linie: [74, 56, 45] }, loecher: stirn(26.0, 15.55, 5, [25.9, 15.55, .54], [.7, .40, .30]),
    ohr: { ort: [15.0, 24.3, 3.3], hoch: 2.7, breit: 2.0, dick: .36, neig: -4, aus: 30, dreh: 48, spitz: .45, fein: .95 },
    auge: { ort: [19.7, 19.5, 2.75], r: 1.02, tief: .60, rund: .55, iris: [52, 31, 20], pupille: .48, ring: [20, 14, 11], um: [58, 42, 32], richt: [.48, .14, .87] },
    vorn: { g: [[6.6, 17.2, 2.4], [4.0, 12.4, 3.0], [5.6, 6.0, 2.6], [5.8, 1.25, 2.5]], r: [3.7, 2.4, 1.08, .78], flach: .64, weich: 1.8, fuss: "huf", lang: 1.6, breit: .62, afterweit: .85, afterhoch: .8 },
    hinten: { g: [[-12.6, 18.2, 2.1], [-9.4, 12.6, 2.9], [-14.7, 7.2, 2.5], [-13.2, 1.25, 2.4]], r: [5.0, 3.1, 1.12, .80], flach: .62, weich: 1.8, fuss: "huf", lang: 1.6, breit: .60, afterweit: .85, afterhoch: .8 },
    teile: [{ k: "kopf", e: [[18.4, 15.8, 0], [3.2, 1.9, 1.8], -14], w: 1.5 }, { k: "hinten2", e: [[-15.0, 7.4, 2.5], [.7, 1.2, .72], 14], w: .9, s: 1 }],
    mittelfuss: [.2, .45], schwanz: { g: [[-17.2, 20.9, 0], [-18.6, 19.4, 0], [-19.2, 17.6, 0], [-19.5, 16.0, 0], [-19.6, 14.6, 0], [-19.6, 13.4, 0]], r: [.8, .5, .4, .36, .32, .26] },
    nasenfarbe: [70, 53, 48], hufe: [46, 38, 34], sohle: [46, 38, 34], fein: { pfote: 8.5, netz: [.40, .32, .22] }, beinstrich: [16, 10], haarab: .6, kopfmitte: [20, 19, 0], mitte: [1, 15, 0], radius: 42,
    fell(p, n, g, z) {
      const [x, y] = p, s = Math.abs(p[2]), f = z.rauschen(.45) - .5, f2 = z.rauschen(1.3) - .5, [o, u, b] = rumpf(x), h = (o - u) / 2, w = Math.atan2(s / b, (y - (o + u) / 2) / h);
      /* dunkler Aalstrich, daneben je Seite vier helle Streifen, die nach unten auslaufen */
      const luecke = (.35 + .65 * auf(.08, .42, z.rauschen(.5))); const st = luecke * auf(.12, .62, Math.cos((w + f * .10 + (z.rauschen(.16) - .5) * .22 + .02 * Math.sin(x * .5)) / .47 * Math.PI * 2 / 1.0 + Math.PI) + f2 * .5) * auf(-17.5, -14.5, x) * auf(15.5, 11, x) * (.80 + .4 * f2), zone = auf(2.25, 1.7, w);
      let c = misch(BRAUN, DUNKEL, .75 * auf(1.9, 1.0, w)); c = misch(c, HELL, st * zone); c = misch(c, BAUCH, auf(1.95, 2.5, w)); let l = mi(.5, 2.2, auf(2.2, 2.4, w)), d = .5, dunkel = .1, steif = .06;
      if (g.bein > 0) { const t = auf(14, 9.5, y + f); c = misch(c, [[92, 74, 58], [126, 103, 80]], t * g.bein); c = misch(c, [[78, 58, 45], [108, 82, 62]], auf(5, 2.2, y) * g.bein); l = mi(l, .5, g.bein); d = mi(d, mi(.62, .42, auf(13, 8, y)), g.bein); dunkel *= 1 - t * g.bein; }
      if (g.schwanz > 0) { c = misch(c, BRAUN, g.schwanz); l = mi(l, mi(.8, 1.5, auf(.6, .9, z.laengs)), g.schwanz); d = mi(d, .4, g.schwanz); }
      if (g.kopf > 0) {
        const kn = Math.hypot(x - 25.7, y - 15.65, s) * 1.08, h2 = (y - 15.65) - (25.7 - x) * .45; let k = BRAUN; k = misch(k, DUNKEL, auf(1.7, .5, s) * auf(.3, 1.4, h2) * auf(4, 9, kn) * .55); const wa = auf(.5, -1.0, h2 + f2) * auf(3, 6, kn) * auf(13, 9, kn); k = misch(k, HELL, wa * .55);
        k = misch(k, [[76, 56, 44], [104, 78, 60]], auf(5, 2, kn) * .8 * auf(jungY(x) - .4, jungY(x), y)); const ueber = Math.exp(-Math.pow((y - 21.6) / .5, 2)) * auf(1.6, 2.2, s) * auf(18, 19.1, x) * auf(21.1, 20.1, x); k = misch(k, HELL, ueber * .6);
        c = misch(c, k, g.kopf); const L = .5; l = mi(l, L, g.kopf); d = mi(d, mi(.36, .58, auf(6, 11, kn)), g.kopf); steif = mi(steif, .02, g.kopf); dunkel *= 1 - g.kopf;
      }
      return { a: c[0], b: c[1], l, d, dunkel, steif };
    },
    ohrfell: (rand, innen, y) => innen ? M([128, 98, 80], [104, 78, 58], auf(.3, .85, rand)) : M([118, 88, 62], [66, 47, 36], auf(.1, .8, y)),
    wesen: { gewichte: { wiederkaeuen: 0, aesen: 4, traben: 2, scharren: .2, ruhen: .6, schnuppern: 2 }, bauch: 8, formen: { tief: { y: -.45, nick: -.02, brust: -.08, hals: -1.0, kn: -.85 }, liegen: { schw: [-1.5, -1.45, -1.2, -.6, 0] } } },
  });
  t.teile.find(e => e.nase).w = .4; t.nase.r = [.72, 1.25, 1.3]; return t;
}
function klamm(x) { return Math.min(1, Math.max(0, x)); }
module.exports = { alt, jung };
