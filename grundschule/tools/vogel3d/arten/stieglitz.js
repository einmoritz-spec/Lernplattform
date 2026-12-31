/* Stieglitz: rote Gesichtsmaske, weiße Wange, schwarzer Scheitel mit Halshaken, schwarze Flügel mit breitem gelbem Feld und weißen Spitzen, langer spitzer heller Schnabel */
const RO = [188, 34, 26], WE = [234, 230, 222], SW = [28, 25, 26], GE = [255, 202, 0], BR = [146, 102, 64];
module.exports = {
  id: "stieglitz", name: "Stieglitz", laenge_cm: 12.5,
  gestalt: { rumpf: [1.1, .75, .80], woelbung: -.22, haltung: 13, kopf: 0.84, hals: [0.38, 0.27], ruecken: .55, kehle: 0, scheitel: .04, stirn: .08, bein: .82, beindicke: .85, nacken: 0.2 },
  schwanz: { l: 1.18, b: .95, winkel: -46, kerbe: .28 }, fluegel: { l: 1.18, spitz: .3, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: 1.14, h: 1.28, b: 1.14, kegel: .8, oben: [216, 190, 176], unten: [234, 216, 200], rand: [190, 160, 144], spitze: [58, 46, 42], spitzeab: .72 }, auge: { r: .93, iris: [36, 22, 16], ring: [40, 28, 26] }, beinfarbe: [164, 122, 106],
  farben: { ruecken: BR, schulter: [142, 100, 64], buerzel: [186, 166, 142], oberschwanz: [60, 50, 44], bauch: [232, 228, 218], brust: [230, 224, 212], flanke: [178, 130, 84], steiss: [234, 230, 222], hose: [200, 176, 148], halsseite: [172, 134, 100], kopf: WE, kehle: WE, wange: WE, ohr: WE, nacken: [150, 112, 78], scheitel: SW, stirn: RO, ring: [44, 28, 26] },
  schwinge: { hand: { c: SW, basis: GE, basislang: .44, spitze: WE, spitzelang: .09 }, arm: { c: SW, aussen: GE, aussenstark: .7, basis: GE, basislang: .66, spitze: WE, spitzelang: .09 }, schirm: { c: SW, spitze: WE, spitzelang: .11 }, handdecken: { c: SW }, daumen: { c: SW }, grosse: { c: SW, spitze: GE, spitzelang: .5 }, mittlere: { c: SW }, kleine: { c: [44, 36, 32] }, unter: { c: [214, 206, 184] } },
  schwanzfedern: { alle: { c: SW, spitze: WE, spitzelang: .12 }, 4: { c: SW, spitze: WE, spitzelang: .3 }, aussen: { c: SW, spitze: WE, spitzelang: .16 } },
  extra(o) { const { dx, dy, auf } = o, z = Math.abs(o.z), r = (o.zufall - .5) * .08;
    if (o.Z.kopf > .3) {
      /* schwarzer Scheitel, dahinter der Haken an der Halsseite hinab */
      const scheitel = auf(.23, .37, dy + r + .06 * auf(-.2, .3, dx)) * auf(.22, .02, dx);
      const hx = -1.08 + .34 * auf(-.05, -.8, dy), haken = auf(.34, .24, Math.abs(dx - hx + r * .5)) * auf(-.92, -.70, dy) * auf(.45, .30, dy);
      /* dahinter ein schmaler heller Streif, dann Braun */
      o.misch([224, 214, 200], .6 * auf(.42, .24, Math.abs(dx - hx + .48)) * auf(-.95, -.7, dy) * auf(.1, -.15, dy));
      o.misch(SW, Math.max(scheitel * auf(-1.65, -1.4, dx), haken));
      /* rote Maske: Stirn, rund ums Auge nach vorn und unters Kinn */
      const hinten = -.14 - .10 * auf(-.2, -.6, dy) + .34 * auf(.15, .45, dy), m = auf(hinten - .08, hinten + .08, dx + r) * auf(-.74, -.60, dy + r - .16 * auf(.2, -.2, dx)) * auf(.62, .46, dy - .3 * Math.max(0, dx - .3));
      o.misch(RO, m);
      /* schwarze Zügel vom Schnabel ums Auge */
      const zg = Math.min(Math.hypot((dx - .44) / .48, (dy + .04 - .08 * dx) / .15), Math.hypot(dx / .28, dy / .25)); o.misch(SW, auf(1.15, .82, zg));
    } else {
      /* braune Brustflecken, Mitte weiß */
      const b = auf(1.2, .75, Math.hypot((o.x - 2.0) / 1.1, (o.y - 3.6) / .75, (z - 1.15) / .75) + r * 3); o.misch(BR, b * auf(.35, .7, z));
    } },
  wesen: { lied: "schwatz", schlag: 17, gewichte: { singen: 2 } }
};
