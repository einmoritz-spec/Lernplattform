/* Haubenmeise: spitze schwarz-weiß geschuppte Haube, weißgraues Gesicht mit schwarzem C hinter dem Ohr, schwarzer Latz mit Halsband, rote Iris, brauner Rücken, beige Flanken */
const W = [220, 219, 212], S = [26, 26, 30], BR = [128, 108, 82];
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
module.exports = {
  id: "haubenmeise", name: "Haubenmeise", laenge_cm: 11.5,
  gestalt: { woelbung: -.18, rumpf: [1.0, .80, .85], haltung: 11, kopf: 1.0, scheitel: .08, stirn: .06, haube: .95, haubespitz: 1, haubeauf: 2.6, bein: 1.02, beindicke: 1.05, ruecken: .6, hals: [.18, .14], kehle: .9 },
  schwanz: { l: 1.22, b: .95, winkel: -46, kerbe: .06 }, fluegel: { hoch: .4, fall: -.12, g: 1.15, l: 1.12, spitz: .05 },
  schnabel: { l: .42, h: 1.12, b: 1.0, kegel: .55, oben: [32, 32, 36], unten: [52, 50, 54] }, auge: { r: .95, iris: [128, 36, 24], ring: [34, 30, 32] }, beinfarbe: [88, 104, 128], krallen: [66, 74, 92],
  farben: { ruecken: BR, schulter: BR, buerzel: [140, 118, 88], oberschwanz: [124, 104, 80], bauch: [222, 216, 202], brust: [224, 219, 207], flanke: [200, 168, 126], steiss: [204, 180, 142], hose: [180, 160, 130], halsseite: BR, nacken: [120, 102, 80], kopf: W, kehle: W, ring: [168, 158, 146] },
  schwinge: { hand: { c: [86, 74, 62], aussen: [140, 126, 106], aussenstark: .8 }, arm: { c: [86, 74, 60], aussen: [146, 130, 104], aussenstark: .8 }, schirm: { c: [112, 94, 72], saum: [170, 154, 128], saumbreit: .25 }, handdecken: { c: [90, 78, 64] }, daumen: { c: [86, 74, 62] }, grosse: { c: [112, 94, 72] }, mittlere: { c: [122, 103, 78] }, kleine: { c: [128, 108, 82] }, unter: { c: [212, 200, 180] } },
  schwanzfedern: { alle: { c: [100, 86, 70], aussen: [134, 118, 96], aussenstark: .6 } },
  extra(o) {
    if (o.Z.kopf > .15 || o.y > 4.2) {
      const { dx, dy, z } = o, r = (o.zufall - .5) * .06;
      /* Gesicht weißgrau, zum Nacken hin braun */
      o.misch(W, o.auf(-1.42, -1.25, dx) * o.auf(-1.25, -1.05, dy) * o.auf(.0, .2, o.Z.kopf));
      o.misch([186, 184, 176], .5 * o.auf(-.5, .1, o.rauschen(4) - .5) * o.auf(.2, -.1, dy) * o.auf(-1.0, -.6, dx));
      /* geschuppte Kappe: schwarze Federn mit weißem Rand, an der Stirn heller */
      const kappe = o.auf(.24, .36, dy + r - .06 * Math.max(0, dx) + .10 * Math.max(0, -dx)) * o.auf(-1.5, -1.3, dx);
      if (kappe > .5) { const hoch = o.auf(.42, .72, dy), s = o.zufall; o.f = o.f.slice(); o.misch(s < .52 + .36 * hoch + .3 * o.auf(.2, .08, z) * o.auf(.6, .9, dy) * o.auf(-.2, -.4, dx) ? S : s < .72 + .2 * hoch ? [104, 102, 100] : [200, 200, 192], 1); o.m = { art: 3, farbe: [228, 228, 220], staerke: 0, saum: 0 }; if (s < .52 + .2 * hoch) o.m = { art: "saum", farbe: [226, 226, 218], staerke: .75 * (1 - .7 * hoch), saum: 0 }; }
      /* Augenstreif nach hinten oben, daran das C um die Ohrdecken */
      o.misch(S, o.auf(.12, .08, zug([[.0, .02], [-.35, .10], [-.75, .30], [-1.15, .32], [-1.45, .15]], dx, dy) + r * .5));
      o.misch(S, o.auf(.14, .10, zug([[-.85, .28], [-1.05, -.02], [-1.0, -.32], [-.78, -.47], [-.55, -.45]], dx, dy) + r * .3));
      /* Halsband vom Latz bis in den Nacken */
      o.misch(S, o.auf(.17, .12, zug([[-1.42, .3], [-1.45, -.3], [-1.2, -.74], [-.7, -.98], [-.15, -1.04], [1.3, -1.02]], dx, dy) + r * .4));
      /* Latz */
      const br = .34 + .2 * o.auf(-.6, -1.25, dy);
      o.misch(S, o.auf(br + .08, br - .06, z + r) * o.auf(-.22, -.32, dy + r - .3 * Math.max(0, dx - .5)) * o.auf(-1.34, -1.18, dy + r) * o.auf(-.35, -.1, dx - .25 * (dy + .3)));
    }
  },
  wesen: { lied: "meise", schwanz: .3, hang: .3, schlag: 18, gewichte: { singen: 1.6, picken: 1.8, warnen: .8 } }
};
