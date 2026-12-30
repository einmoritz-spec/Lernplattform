/* Bartmeise: zimtbraun mit sehr langem Stufenschwanz. Männchen mit blaugrauem Kopf, schwarzem Bartstreif und schwarzen Unterschwanzdecken, Weibchen ohne Bart mit braunem Kopf */
const ZIMT = [184, 122, 62], BLAU = [134, 146, 162], S = [24, 22, 24], W = [234, 231, 224], C = [236, 224, 198];
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b, r] = P[i - 1], [c, e, s] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t) - (r + (s - r) * t)); } return d; };
/* Bart: [dx, dy, halbe Breite], vom Zügel nach unten spitz auslaufend */
const BART = [[.68, .0, .07], [.34, -.05, .20], [.22, -.36, .28], [.12, -.72, .19], [.02, -1.02, .09], [-.04, -1.26, .01]];
module.exports = {
  id: "bartmeise", name: "Bartmeise", laenge_cm: 14.5,
  gestalt: { rumpf: [.98, .94, .94], haltung: 13, kopf: .97, scheitel: .08, stirn: .12, nacken: .2, bein: .96, beindicke: 1.1, ruecken: .6, hals: [.10, .06], kehle: 1.3 },
  schwanz: { l: 2.1, b: 1.0, winkel: -40, stufe: 1.3 }, fluegel: { hoch: .4, fall: -.12, g: 1.15, l: 1.02, spitz: -.04 },
  schnabel: { l: .42, h: .95, b: .6, kegel: .45, bogen: .2, oben: [222, 146, 40], unten: [232, 176, 66], rand: [176, 112, 36], spitze: [150, 100, 40], spitzeab: .75 },
  auge: { r: .94, iris: [224, 160, 60], ring: [44, 36, 30] }, beinfarbe: [36, 32, 34], krallen: [28, 24, 26],
  farben: { ruecken: ZIMT, schulter: [190, 130, 68], buerzel: [188, 122, 60], oberschwanz: [182, 116, 56], bauch: [224, 208, 190], brust: [216, 210, 204], flanke: [204, 138, 78], steiss: S, hose: [196, 144, 96], halsseite: [188, 176, 170], kopf: BLAU, nacken: BLAU, kehle: W },
  schwinge: { hand: { c: [50, 42, 38], aussen: [232, 226, 212], aussenstark: .85 }, arm: { c: [40, 32, 30], aussen: [186, 122, 60], aussenstark: .9 }, schirm: { c: S, aussen: ZIMT, aussenstark: .8, saum: C, saumbreit: .4 }, handdecken: { c: [30, 26, 26] }, daumen: { c: [32, 28, 28] }, grosse: { c: [46, 34, 28], aussen: [190, 128, 66], aussenstark: .8 }, mittlere: { c: [170, 110, 56] }, kleine: { c: [186, 126, 66] }, unter: { c: [226, 212, 190] } },
  schwanzfedern: { alle: { c: [180, 112, 54], aussen: [192, 126, 64], aussenstark: .5 }, 3: { c: [176, 112, 58], spitze: C, spitzelang: .1 }, 4: { c: [120, 82, 54], aussen: [220, 208, 184], aussenstark: .8, spitze: W, spitzelang: .2 }, 5: { c: [46, 38, 36], aussen: [228, 220, 204], aussenstark: .9, spitze: W, spitzelang: .3 } },
  extra(o) {
    const { x, y, z, dx, dy } = o, r = o.zufall - .5;
    /* das Kopfgrau endet im Nacken, der Rücken ist zimtbraun */
    if (o.unten < .4) o.misch(ZIMT, o.auf(-1.45, -1.8, dx + .25 * dy + .3 * r));
    /* rosiger Hauch auf der grauen Brust */
    if (o.unten > .4) o.misch([222, 188, 176], .5 * o.auf(.2, .7, z) * o.auf(3.9, 3.0, y) * o.auf(-.8, .2, x) * o.unten);
    /* schwarze Unterschwanzdecken */
    o.misch(S, o.auf(-1.35, -1.75, x + .2 * r) * o.auf(3.6, 3.25, y + (x + 1.7) * .62));
    if (y > 3.0 && dx > -.9) {
      o.misch(W, o.auf(-.34, -.50, dy) * o.auf(-.15, .15, dx) * o.auf(.80, .55, z) * o.auf(3.6, 4.0, y));
      /* hinter dem Bart läuft das Grau in Weiß aus */ o.misch([214, 213, 212], .9 * o.auf(-.25, -.75, dy + .2 * r));
      o.misch(S, o.auf(.035, -.045, zug(BART, dx, dy) + .07 * r + .05 * o.rauschen(6) - .025) * o.auf(.25, .45, z));
    }
  },
  wesen: { lied: "fein", schwanz: .3, hang: .3, schlag: 15, gewichte: { singen: 1.4, picken: 2 } },
  kleider: { w: {
    schnabel: { oben: [176, 124, 58], unten: [222, 168, 80], rand: [150, 104, 46], spitze: [90, 66, 44] },
    farben: { kopf: [166, 128, 94], nacken: [172, 124, 80], halsseite: [180, 150, 122], brust: [212, 196, 176], bauch: [220, 204, 184], steiss: [214, 182, 144], kehle: [222, 212, 196] },
    extra(o) {
      const { dx, dy, z, x, y } = o, r = o.zufall - .5;
      if (y > 3.8 && dx > -.9) { /* helle Wange und dunkler Zügel */ o.misch([190, 166, 144], o.auf(-.05, -.3, dy + .2 * r) * o.auf(-.9, -.5, dx) * o.auf(.4, .6, z)); o.misch([92, 72, 58], .7 * o.auf(.16, .06, Math.hypot((dx - .34) / 1.7, dy + .03) + .04 * r) * o.auf(.3, .5, z)); }
      /* feine dunkle Strichel auf dem Rücken */
      if (o.oben > .5 && x < .5 && x > -1.3 && y > 4.0) o.misch([80, 56, 40], .65 * o.auf(.55, .7, o.rauschen(5.5)) * o.auf(.9, .6, z));
    }
  } }
};
