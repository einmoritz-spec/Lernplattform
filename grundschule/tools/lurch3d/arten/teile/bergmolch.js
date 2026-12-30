/* Bergmolch in Wassertracht. Vorlage: Fotos von A. und S. Meyer in LWF aktuell 3/2019 (nur zum Vergleich). Männchen: blau, niedrige glattrandige gelb-schwarz gebänderte Leiste, Tupfen auf silberweißem Flankenband, hellblauer Streif, Bauch ungefleckt orange. Weibchen: größer, graubraun marmoriert, keine Leiste */
"use strict";
const { auf, M, fuss, glatt, zellen } = require("../../teile.js"), mi = (a, b, t) => a + (b - a) * t;
module.exports = (mann, mehr) => {
  const b = mann ? 1 : 1.12, vorn = [[1.55, 1.18, .60], [1.10, 1.30, 1.62], [1.72, .24, 2.2], [2.02, .13, 2.45], [2.5, .08, 2.8]], hinten = [[-3.55, 1.10, .48], [-2.95, 1.25, 1.6], [-3.75, .25, 2.15], [-3.52, .13, 2.48], [-3.2, .08, 2.9]];
  const X = [[-12.3, 1.0, .06, .03], [-11, 1.0, .22, .08], [-9.4, 1.0, .40, .14], [-7.6, 1.02, .55, .22], [-6, 1.05, .64, .32], [-4.8, 1.08, .68, .46], [-3.8, 1.10, .72, .62], [-2.6, 1.16, .80 * b, .80 * b], [-.8, 1.20, .86 * b, .90 * b], [.7, 1.22, .82 * b, .84 * b], [1.9, 1.26, .68, .70], [2.6, 1.30, .60, .72], [3.3, 1.32, .58, .80], [4.0, 1.30, .50, .74], [4.55, 1.25, .38, .56], [4.95, 1.20, .24, .34]], mitte = glatt(X);
  const blau = mann ? [44, 58, 74] : [92, 90, 70], blau2 = mann ? [68, 92, 112] : [62, 64, 56], silber = mann ? [204, 206, 190] : [126, 120, 92], azur = [104, 152, 180], orange = [230, 98, 28], schwarz = [16, 17, 20], kopfhell = mann ? [196, 190, 150] : [120, 112, 80];
  const leiste = (u, r, p) => { const k = zellen(p[0] + 30, 5, .30, .25), rumpf = auf(-4.6, -3.4, p[0]), band = Math.sin(p[0] * Math.PI / .30 + .8 * Math.sin(p[0] * 2.1)), sp = zellen(p[0] + 30, p[1], .55); return { c1: M(M(mann ? [92, 130, 160] : [104, 104, 80], mann ? [70, 84, 92] : [84, 84, 66], r), mann ? [232, 214, 128] : [128, 118, 84], rumpf * auf(.1, .4, r)), c2: schwarz, f1: mi(sp.z > .35 ? .15 - sp.a : -1, band * .12, rumpf), w1: .05, alpha: mi(1, .80, auf(.2, 1, r)), glanz: .7, licht: .8 }; };
  const unten = (u, r, p) => { const sp = zellen(p[0] + 30, p[1], .5); return { c1: M(mann ? [120, 150, 160] : [140, 120, 84], mann ? [226, 178, 82] : [226, 128, 48], auf(.0, .5, r)), c2: schwarz, f1: sp.z > .3 && r > .3 ? .15 - sp.a : -1, w1: .05, alpha: mi(1, .82, r), glanz: .7, licht: .8 }; };
  const hoch = mann ? .24 : .0;
  return {
    bauart: "molch", wasser: true, netz: .062, tau: .10, feld: .6, korn: 9, bildweite: .42,
    gelenke: { achse: [[-12.35, 1], [-11, 1], [-9.9, 1], [-8.8, 1], [-7.7, 1.02], [-6.6, 1.04], [-5.6, 1.06], [-4.6, 1.08], [-3.6, 1.12], [-2.1, 1.17], [-.4, 1.2], [1.3, 1.24], [2.3, 1.3], [5.1, 1.2]], vorn, hinten, kehle: [3.4, .98, 0] },
    teile: [{ k: "A", rumpf: X, w: .26 }, { k: "A", e: [[3.85, 1.56, .52], [.36, .24, .24], 0, 16], w: .2 }, { k: "A", e: [[-4.15, .62, 0], [.55, .34, mann ? .46 : .34]], w: .3 }, /* Kloakenwulst */
      { k: "v0", z: [vorn[0], vorn[1], .27, .20], w: .3 }, { k: "v1", z: [vorn[1], vorn[2], .20, .135], w: .14 }, ...fuss("v", vorn, { zehen: 4, faecher: 84, lang: .80, dick: .080, handr: .19, w: .05 }),
      { k: "h0", z: [hinten[0], hinten[1], .33, .23], w: .32 }, { k: "h1", z: [hinten[1], hinten[2], .23, .15], w: .14 }, ...fuss("h", hinten, { zehen: 5, faecher: 100, lang: .86, dick: .080, handr: .21, w: .05 })],
    falten(p) { return .034 * (1 - auf(0, .10, Math.abs(p[1] - 1.05 - .05 * (5 - p[0])))) * auf(3.4, 3.6, p[0]) + .035 * (1 - auf(0, .12, Math.abs(p[0] - 2.25 + .3 * (p[1] - 1.2)))) * auf(1.5, 1.0, p[1]) * auf(1.2, .9, Math.abs(p[2])); },
    loecher: [[[4.98, 1.32, .16], [.04, .03, .035], 0, 0, .03]],
    zonen: [{ k: "U", m: [3.3, .78, 0], r: [1.1, .45, .75], kern: .3, wo: p => auf(1.02, .8, p[1]) }],
    saeume: [{ basis: [[mann ? 2.5 : -3.2, mann ? 1.84 : 1.74], [1.2, 1.99], [-.8, 2.01], [-2.8, 1.88], [-4.6, 1.72], [-6.6, 1.62], [-8.6, 1.48], [-10.6, 1.24], [-12.25, 1.03]].filter(p => mann || p[0] < -3), rand: [[mann ? 2.6 : -3.2, mann ? 1.88 : 1.76], [1.2, 1.99 + hoch], [-.8, 2.01 + hoch], [-2.8, 1.88 + hoch], [-4.6, 1.72 + (mann ? .30 : .16)], [-6.6, 1.62 + .46], [-8.6, 1.48 + .48], [-10.7, 1.24 + .34], [-12.75, 1.0]].filter(p => mann || p[0] < -3), n: 180, m: 6, farbe: leiste },
      { basis: [[-4.6, .46], [-6.6, .46], [-8.6, .56], [-10.6, .78], [-12.25, .97]], rand: [[-4.5, .44], [-6.6, .14], [-8.6, .14], [-10.7, .46], [-12.75, .98]], n: 90, m: 6, farbe: unten }],
    auge: { m: [3.88, 1.52, .60], r: .235, n: [.30, .22, .93], iris: [222, 160, 58], iris2: [150, 92, 30], rand: [22, 18, 12], pupille: "rund", weite: .86, strich: .55, lid: blau },
    farbe(p, n, z) {
      const [cy, ho, br] = mitte(p[0]), t = (p[1] - cy) / ho, w = Math.atan2(p[2] / br, t) * 180 / Math.PI, bogen = w * Math.PI / 180 * (ho + br) / 2, a = z.rausch(1.5), c = z.rausch(4.5), schw = auf(-4.2, -5.6, p[0]), kopf = auf(2.3, 2.9, p[0]) * (1 - z.bein), bein = auf(.3, .7, z.bein), aw = Math.abs(w);
      let c1 = M(blau, blau2, auf(.45, .75, a * .6 + c * .4) * (mann ? .7 : 1)), f1 = -1, f2 = -1;
      if (!mann) c1 = M(c1, [44, 48, 44], auf(.50, .60, a) * .8);
      /* Flanke von oben nach unten: Blau, silbernes Band mit Tupfen, hellblauer Streif, Bauch */ const band = auf(66, 80, aw), streif = auf(100, 108, aw) * auf(128, 118, aw); c1 = M(c1, silber, band * (1 - schw * .8) * (1 - bein)); if (mann) c1 = M(c1, azur, Math.max(streif * (1 - kopf), schw * auf(50, 75, aw) * auf(135, 110, aw) * auf(.35, .6, a)) * (1 - bein));
      c1 = M(c1, kopfhell, kopf * auf(56, 78, aw)); if (z.bein > .2) c1 = M(c1, M(kopfhell, orange, auf(.1, -.7, n[1]) * .7), bein);
      f1 = (aw - 118 + (a - .5) * 8) / 60 * (1 - schw) - schw * .4 - bein * 2; const d = z.bein > .5 ? .24 : kopf > .5 ? .27 : .30, s = z.bein > .5 ? zellen(p[0] * 1 + p[1] * .7 + 40, p[2] + p[1], d) : zellen(p[0] + 40, bogen + (w < 0 ? 20 : 0), d, .55);
      const wo = Math.max(auf(60, 72, aw) * auf(116, 104, aw) * (1 - schw), kopf * auf(50, 64, aw) * auf(128, 112, aw), bein, schw * .55 * auf(120, 100, aw)) * (mann ? 1 : .72); f2 = wo > .02 ? (z.bein > .5 ? .085 : .125) * Math.min(1, wo * 1.1) * (.55 + .6 * s.z) - s.a : -1;
      return { c1, c2: M(orange, [252, 136, 34], c), f1, w1: .035, c3: schwarz, f2, w2: .022, glanz: .72, korn: .45, licht: .5 };
    }, ...mehr,
  };
};
