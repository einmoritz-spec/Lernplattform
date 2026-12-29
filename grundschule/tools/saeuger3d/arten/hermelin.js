/* Hermelin: sehr lang und dünn, kurze Beine, flacher Kopf fast so dick wie der Hals, Schwanzspitze immer schwarz. Einheit rund 0,55 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
/* Schwanzglieder kaum verrunden: sonst quillt der dünne Schwanz an jedem Gelenk auf und wirkt wie eine Perlenkette */
const glatt = A => { for (const t of A.teile) if (/^schwanz/.test(t.k)) t.w = .2; return A; };
const blatt = winter => glatt(bau({
  name: "Hermelin", latein: "Mustela erminea", laenge_cm: 28, massstab: .55, bauart: "marder",
  rumpf: [[-19.6, 12.2, 8.2, 1.7], [-16, 13.7, 6.8, 2.9], [-10.5, 14.2, 6.5, 3.1], [-4, 14.0, 6.2, 3.05], [3, 13.6, 5.7, 3.05], [8, 13.5, 5.9, 2.95], [11, 13.6, 6.9, 2.7]],
  hals: [[7, 9.9, 3.4, 2.8], [12, 12.1, 3.0, 2.65], [17.2, 14.6, 2.45, 2.4]], kopfgelenk: [17.4, 14.8],
  kopf: [[18.2, 15.5, 2.4, 2.5], [20.7, 15.8, 2.4, 2.65], [22.7, 15.4, 2.0, 2.1], [23.7, 14.95, 1.55, 1.72], [24.4, 14.75, 1.32, 1.42]],
  backen: [[21.0, 14.7, 1.7], [2.1, 1.4, 1.5], -8], nase: [[25.42, 15.2], [.42, .37, .55], -12], nasenfarbe: winter ? [104, 72, 67] : [66, 45, 39],
  maul: { x: 23.9, y: x => 13.72 + .07 * (x - 23.9), kinn: 24.45, dick: .52, linie: winter ? [196, 180, 168] : [168, 146, 128] },
  ohr: { ort: [18.9, 17.0, 2.6], hoch: 1.05, breit: 1.28, dick: .24, neig: -14, aus: 58, dreh: 40, spitz: 0, fein: .34 },
  auge: { ort: [23.1, 16.0, 1.5], r: .68, tief: .56, iris: [26, 17, 13], ring: [14, 10, 9], um: winter ? [176, 168, 162] : [62, 43, 31], pupille: .5, rund: .75, richt: [.74, .24, .63] },
  vorn: { g: [[7.6, 9.0, 1.9], [5.0, 5.8, 2.4], [6.6, 2.5, 2.2], [7.2, .85, 2.2]], r: [2.2, 1.35, .82, .74], fuss: "pfote", lang: 1.4, breit: .9 },
  hinten: { g: [[-14, 10.0, 1.8], [-9, 6.4, 2.7], [-15.6, 3.0, 2.3], [-13.0, .85, 2.3]], r: [3.1, 1.8, .85, .76], flach: .6, fuss: "pfote", lang: 1.5, breit: .9 },
  mittelfuss: [.3, .5],
  schwanz: { g: [[-18.8, 11.0, 0], [-22.4, 9.8, 0], [-26.2, 8.8, 0], [-30, 8.2, 0], [-33.6, 8.1, 0], [-37, 8.4, 0]], r: [1.35, 1.15, 1.05, 1.0, .95, .5] },
  krallen: winter ? [150, 132, 118] : [96, 78, 64], kralle: .45, sohle: winter ? [150, 118, 106] : [110, 80, 66], fein: { pfote: 4 }, schnurr: schnurr(24.3, 14.25, 1.0, 14, 3.6), beinstrich: [9, 5], haarab: .6,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.4, .9, n[1]);
    const H0 = [214, 203, 178], H1 = [250, 244, 226]; let a, b, l = winter ? 2.4 : 2.2, d = .62, dunkel = winter ? 0 : .15 * o, steif = .2;
    if (winter) { /* Haarwurzel und Unterseite weich blaugrau: sonst überstrahlt das Weiß und die Form verschwindet */ a = M([156, 157, 161], [194, 193, 192], o); b = M([194, 193, 194], [233, 229, 221], o); const gb = auf(-9, -17, x) * .35; a = M(a, [186, 172, 140], gb); b = M(b, [228, 216, 184], gb); }
    else { a = M([100, 73, 53], [74, 53, 39], o); b = M([134, 100, 74], [106, 77, 56], o);
      /* scharfe Grenze zwischen brauner Oberseite und cremeweißer Unterseite, von der Lippe bis zum Bauch */
      const gr = x > 18 ? 14.35 + (x - 18) * .025 : x > 8 ? mi(9.6, 14.35, (x - 8) / 10) : mi(7.2, 9.6, auf(-7, 3, x)), h = auf(.35, -.35, y - gr + f * .5) * (1 - g.schwanz) * (x < -14 ? auf(-17.5, -14, x) : 1); let w = h;
      if (g.bein > 0) { const inn = auf(.1, -.4, p[2] < 0 ? -n[2] : n[2]), pf = x > 0 ? auf(2.6, 1.4, y) : auf(1.8, .9, y); w = mi(w, Math.max(inn, pf * .85), g.bein); }
      a = M(a, H0, w); b = M(b, H1, w); dunkel *= 1 - w; }
    if (g.bein > 0) { l += (mi(1.6, .7, auf(7, 3, y)) - l) * g.bein; d += (mi(.56, .38, auf(7, 3, y)) - d) * g.bein; }
    if (g.pfote > 0) { l += (.65 - l) * g.pfote; d += (.38 - d) * g.pfote; }
    if (g.schwanz > 0) { const t = z.laengs, sw = auf(.60, .67, t + f * .06); a = M(a, [22, 18, 17], sw * g.schwanz); b = M(b, [38, 32, 30], sw * g.schwanz); l += (1.35 + 1.6 * auf(.5, .8, t) - l) * g.schwanz; d += (.30 - d) * g.schwanz; steif = .15 + .2 * sw; dunkel *= 1 - g.schwanz; }
    if (g.kopf > 0) { if (!winter) { /* Gesicht um Nase und Augen dunkler */ const ge = auf(21.4, 23.6, x) * auf(14.4, 15.2, y) * g.kopf * .5; a = M(a, [58, 41, 32], ge); b = M(b, [82, 59, 45], ge); } const kn = Math.hypot(x - 25.8, y - 14.8, s); l += (.28 + (winter ? 1.3 : 1.0) * auf(3, 9.5, kn) - l) * g.kopf; d += (.29 + .24 * auf(3, 9, kn) - d) * g.kopf; dunkel *= 1 - g.kopf; steif += (.15 - steif) * g.kopf; }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: winter ? (rand, innen) => innen ? M([196, 152, 138], [232, 226, 216], auf(.45, .8, rand)) : [226, 222, 214] : (rand, innen) => innen ? M([176, 134, 108], [206, 180, 148], auf(.6, .92, rand)) : M([92, 66, 48], [206, 180, 148], auf(.90, .97, rand)),
  wesen: { buckel: .2, gewichte: { hoppeln: 5, gehen: 1, maennchen: 3 }, hoppeln: { bogen: 1.9, vorsetz: [1.5, 8] }, formen: { gang: { y: 1.6 } } },
}));
module.exports = blatt(false); module.exports.blatt = blatt;
