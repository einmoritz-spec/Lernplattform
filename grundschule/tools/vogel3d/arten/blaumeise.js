/* Blaumeise: rundlich, großer Kopf mit blauer Kappe, weißes Gesicht mit dunklem Augenstrich und Kragen, gelbe Unterseite, kurzer dicker Schnabel */
const W = [232, 234, 230], D = [36, 46, 72], KAPPE = [62, 108, 168], BL = [74, 116, 158], GELB = [216, 192, 66];
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
module.exports = {
  id: "blaumeise", name: "Blaumeise", laenge_cm: 11.5,
  gestalt: { woelbung: -.18, rumpf: [1.0, .92, .93], haltung: 12, ruecken: 0.6, kopf: .95, hals: [0.2, 0.14], kehle: .1, scheitel: .08, stirn: .10, bein: .68, beindicke: 1.1 },
  schwanz: { l: 1.3, b: .95, winkel: -42, kerbe: .06 }, fluegel: { hoch: .4, fall: -.12, g: 1.15, l: 1.12, spitz: .05 },
  schnabel: { l: .40, h: 1.08, b: 1.0, kegel: .5, oben: [44, 46, 52], unten: [70, 74, 82] }, auge: { r: .92, iris: [38, 24, 18], ring: [34, 38, 52] }, beinfarbe: [84, 98, 122], krallen: [52, 58, 70],
  farben: { ruecken: [122, 134, 86], schulter: [120, 134, 90], buerzel: [128, 142, 100], oberschwanz: [104, 134, 150], bauch: GELB, brust: [222, 194, 56], flanke: [206, 188, 78], steiss: [212, 206, 140], hose: [190, 184, 130], halsseite: [128, 138, 92], kopf: W, nacken: [122, 134, 92], kehle: W, ring: D },
  schwinge: { hand: { c: [62, 76, 96], aussen: [122, 156, 184], aussenstark: .9 }, arm: { c: [60, 80, 108], aussen: BL, aussenstark: .9, spitze: W, spitzelang: .03 }, schirm: { c: [84, 112, 136], spitze: W, spitzelang: .10 }, handdecken: { c: [58, 88, 132] }, daumen: { c: [56, 84, 126] }, grosse: { c: [62, 98, 146], spitze: W, spitzelang: .22 }, mittlere: { c: [70, 112, 164] }, kleine: { c: [82, 122, 166] }, unter: { c: [212, 212, 190] } },
  schwanzfedern: { alle: { c: [74, 116, 162], aussen: [96, 142, 184], aussenstark: .6 }, aussen: { c: [82, 112, 146], aussen: [206, 216, 222], aussenstark: .9 } },
  extra(o) {
    if (o.Z.kopf > .15 || o.y > 4.2) {
      const { dx, dy, z } = o, r = (o.zufall - .5) * .05;
      /* hinter dem Kragen beginnt gleich der grüne Rücken */ o.misch([124, 136, 92], o.auf(-1.38, -1.5, dx + r));
      o.misch(KAPPE, o.auf(.28, .34, dy + r - .10 * Math.max(0, dx)) * o.auf(.42, .34, dx + r) * o.auf(-1.12, -1.0, dx) * o.auf(.80, .66, z));
      o.misch(D, o.auf(.125, .075, zug([[.95, -.06], [.2, .02], [-.5, .04], [-1.05, -.08], [-1.35, -.25]], dx, dy) + r * .6));
      o.misch(D, o.auf(.20, .14, zug([[-1.2, -.05], [-1.28, -.5], [-.95, -.86], [-.35, -.98], [.2, -.96], [1.3, -.92]], dx, dy) + r));
      o.misch(D, o.auf(.42, .52, dx + r) * o.auf(-.26, -.34, dy) * o.auf(-1.12, -1.0, dy + r) * o.auf(.36, .27, z));
    }
    /* Kragen läuft im Nacken zusammen */ o.misch(D, o.auf(.6, .45, o.z) * o.auf(.10, .02, Math.abs(o.dx + 1.24 + .1 * o.dy) - .06) * o.auf(4.3, 4.5, o.y) * o.auf(.3, .1, o.dy));
    /* dunkler Bauchstrich */ o.misch([70, 82, 104], .75 * o.auf(.20, .08, o.z) * o.auf(2.9, 2.5, o.y) * o.auf(-1.2, -.4, o.x) * o.auf(1.9, 1.3, o.x) * o.unten);
  },
  wesen: { lied: "meise", schwanz: .3, hang: .3, schlag: 18, gewichte: { singen: 1.6, picken: 1.8 } }
};
