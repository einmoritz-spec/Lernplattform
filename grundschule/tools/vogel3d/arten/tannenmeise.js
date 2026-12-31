/* Tannenmeise: klein, großer schwarzer Kopf mit weißer Wange und weißem Nackenfleck, breiter Latz, blaugrauer Rücken, zwei weiße Flügelbinden, kurzer Schwanz */
const W = [236, 236, 230], S = [24, 25, 30], GR = [116, 128, 138], U = [220, 215, 202];
module.exports = {
  id: "tannenmeise", name: "Tannenmeise", laenge_cm: 11,
  gestalt: { woelbung: -.18, rumpf: [.91, .93, .96], haltung: 13, kopf: 1.08, scheitel: .08, stirn: .06, nacken: .1, bein: .96, beindicke: 1.0, ruecken: .6, hals: [.10, .10], kehle: .1 },
  schwanz: { l: .96, b: .92, winkel: -45, kerbe: .12 }, fluegel: { hoch: .4, fall: -.12, g: 1.15, l: 1.08, spitz: .05 },
  schnabel: { l: .46, h: .92, b: .9, kegel: .42, oben: [30, 31, 36], unten: [56, 58, 64] }, auge: { r: .95, iris: [42, 24, 18], ring: [40, 40, 46] }, beinfarbe: [86, 100, 120], krallen: [52, 58, 70],
  farben: { ruecken: GR, schulter: GR, buerzel: [140, 138, 122], oberschwanz: [96, 104, 112], bauch: U, brust: [226, 220, 206], flanke: [186, 172, 148], steiss: [203, 193, 171], hose: [173, 163, 143], halsseite: GR, nacken: GR, kopf: S, kehle: S, ring: S },
  schiller: { scheitel: .22, a: [44, 58, 100], b: [26, 28, 40] },
  schwinge: { hand: { c: [62, 66, 74], aussen: [120, 130, 140], aussenstark: .7 }, arm: { c: [62, 68, 76], aussen: [112, 122, 126], aussenstark: .8 }, schirm: { c: [70, 76, 82], saum: [150, 158, 150], saumbreit: .2, spitze: W, spitzelang: .1 }, handdecken: { c: [62, 68, 78] }, daumen: { c: [56, 62, 72] }, grosse: { c: [70, 78, 90], spitze: W, spitzelang: .28 }, mittlere: { c: [74, 84, 96], spitze: W, spitzelang: .36 }, kleine: { c: [96, 108, 120] }, unter: { c: [206, 204, 196] } },
  schwanzfedern: { alle: { c: [68, 74, 84], aussen: [104, 114, 126], aussenstark: .6 } },
  extra(o) {
    if (o.y > 4.0) {
      const { dx, dy, z } = o, r = (o.zufall - .5) * .06;
      /* weiße Wange: vom Schnabelwinkel breit nach hinten unten, oben knapp unter dem Auge */
      const w = Math.max(dy + .10 + .04 * dx, -(dy + 1.06 - .50 * Math.max(0, dx + .3)), dx - .62, -(dx + 1.14 + .14 * Math.sin(dy * 3.5)));
      o.misch(W, o.auf(.04, -.04, w + r) * o.auf(.24, .40, z));
      /* schwarze Kapuze bis in den Nacken */
      o.misch(S, o.auf(-1.75, -1.55, dx + r) * o.auf(-1.0, -.8, dy) * o.auf(-1.0, -1.15, dx));
      /* weißer Nackenfleck: senkrechter Streif hinten in der Mitte */
      o.misch(W, o.auf(.50, .36, z + r) * o.auf(-1.05, -1.22, dx + r) * o.auf(-.72, -.52, dy + r) * o.auf(.48, .28, dy) * o.auf(-2.3, -2.0, dx));
    }
    /* Latz: unter dem Kinn breit, an den Rändern ausgefranst */
    if (o.x > .8 && o.unten > .1) o.misch(S, o.auf(-1.62, -1.38, o.dy + (o.zufall - .5) * .3 + .25 * o.z - .12 * o.rauschen(5)) * o.auf(-1.2, -.8, o.dx) * o.auf(1.1, .85, o.z) * o.auf(4.95, 4.7, o.y));
  },
  wesen: { lied: "meise", schwanz: .3, hang: .3, schlag: 19, gewichte: { singen: 2, picken: 1.8 } }
};
