/* Ohrenlerche: blassgelbes Gesicht, schwarze Wangenmaske, schwarzes Brustband, schwarzes Stirnband mit winzigen Federohren, rosabrauner Rücken, weißer Bauch, schwarzer Schwanz */
const GE = [240, 218, 98], SW = [34, 31, 33], W = [242, 239, 232], R = [160, 122, 100];
const strich = (farbe, staerke, abstand, gross) => ({ art: "strich", farbe, staerke, abstand, gross });
/* Zeichnung am Kopf und das Brustband, beim Weibchen brauner, blasser und schmaler */
const zeichnung = (SW, GE) => function (o) {
    const { dx, dy, x, y, Z } = o, z = o.z, ohne = () => { o.m = { ...o.m, staerke: 0 }; };
    const nach = (a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.min(1, Math.max(0, ((dx - a[0]) * vx + (dy - a[1]) * vy) / (vx * vx + vy * vy))); return Math.hypot(dx - a[0] - vx * t, dy - a[1] - vy * t) - (a[2] + (b[2] - a[2]) * t); };
    if (Z.kopf > .5 || (y > 4.6 && x > 1.5)) {
      /* Gelb: Stirn, Überaugenstreif, Kehle und hinter der Wange */
      const stirn = o.auf(-.45, -.2, dx) * o.auf(-.5, -.3, dy) * o.auf(.55, .4, dy + .3 * (.3 - dx)), streif = Math.exp(-Math.pow((dy - .21 + .08 * o.auf(-.2, -1.0, dx)) / .13, 4)) * o.auf(-1.05, -.8, dx) * o.auf(.6, .3, dx),
        hinter = o.auf(.12, -.06, Math.hypot((dx + .42) / .48, (dy + .55) / .52) - 1), kehle = o.auf(-.22, -.36, dy) * o.auf(-.55, -.3, dx);
      const g = Math.max(stirn, streif, hinter, kehle); o.misch(GE, g); if (g > .4) ohne();
      o.misch([164, 138, 96], o.auf(.1, -.1, Math.hypot((dx + .66) / .30, (dy + .1) / .22) - 1) * .85);
      /* Maske: vom Zügel unter dem Auge hinab auf die Wange */
      const m = o.auf(.035, -.025, Math.min(nach([.95, .02, .08], [.25, -.05, .16]), nach([.25, -.05, .16], [-.1, -.22, .26]), nach([-.1, -.22, .26], [-.17, -.56, .13]))) * o.auf(.2, .35, z);
      /* Stirnband quer, seitlich nach hinten in die Federohren */
      const quer = o.auf(.02, .09, dx) * o.auf(.58, .44, dx) * o.auf(.26, .32, dy), seite = Math.exp(-Math.pow((dy - .43 - .05 * o.auf(-.2, -.9, dx)) / (.085 + .05 * o.auf(-.4, -.8, dx)), 4)) * o.auf(-1.12, -.92, dx) * o.auf(.4, .2, dx) * o.auf(.22, .34, z);
      const s = Math.max(m, quer, seite); o.misch(SW, s); if (s > .35) ohne(); }
    /* Brustband als Halbmond, darunter leicht gewölkt, Bauch rein weiß */
    if (x > 1.0 && y > 2.6 && y < 4.95 && dy < -.55) {
      const mitte = 4.12 + .30 * z * z, band = o.auf(.38, .29, Math.abs(y - mitte)) * o.auf(1.45, 1.8, x + .25 * z) * o.auf(1.35, 1.15, z);
      const unter = o.auf(.0, -.12, y - mitte + .28); o.misch([214, 204, 190], unter); const gelb = o.auf(-.03, .06, y - mitte - .3) * o.auf(1.0, .75, z) * o.auf(1.6, 1.9, x); o.misch(GE, gelb); o.misch(SW, band); if (gelb > .4 || band > .35) ohne();
      else if (unter > .5 && y > 3.2) { ohne(); if (o.rauschen(5) > .52) o.misch([164, 138, 118], .55); } }
    if (o.unten > .5 && y < 3.1) o.misch(W, o.auf(3.1, 2.6, y) * .8);
};
module.exports = {
  id: "ohrenlerche", name: "Ohrenlerche", laenge_cm: 17,
  gestalt: { ruecken: .3, kehle: 0, rumpf: [1.2, .73, .76], haltung: 11, kopf: .77, hals: [.42, .5], nacken: 0, scheitel: 0, stirn: .04, haube: .14, haubeauf: .45, bein: .95, beindicke: .9, kralle: 2, woelbung: -.28 },
  schwanz: { l: 1.5, b: 1.05, winkel: -52, kerbe: .12 }, fluegel: { l: 1.34, spitz: .15, hoch: .42, fall: -.1, g: 1.42, breit: .84 },
  schnabel: { l: .76, h: 1.15, b: 1, kegel: .34, bogen: .1, oben: [70, 70, 78], unten: [140, 140, 148] },
  auge: { r: .92, iris: [40, 26, 20], ring: [52, 42, 34] }, beinfarbe: [44, 40, 42], krallen: [30, 28, 30],
  farben: { ruecken: [156, 120, 98], schulter: [160, 122, 100], buerzel: [170, 126, 104], oberschwanz: [158, 116, 96], brust: [212, 204, 190], bauch: W, flanke: [188, 152, 128], steiss: W, halsseite: [176, 144, 122], nacken: [170, 130, 112], kopf: [162, 126, 104], scheitel: [142, 116, 92], kehle: GE, kinn: GE },
  muster: { ruecken: strich([78, 54, 38], .95, .18, 1.15), schulter: strich([78, 54, 38], .9, .18, 1.15), buerzel: strich([128, 92, 72], .4, .26, 1), nacken: strich([96, 68, 50], .75, .18, 1.05), scheitel: strich([70, 52, 40], .65, .15, .75), brust: false, bauch: false, flanke: strich([138, 100, 80], .45, .25, 1), steiss: false, halsseite: false, kopf: false, kehle: false, kinn: false },
  schwinge: { hand: { c: [78, 64, 56], saum: [204, 188, 168], saumbreit: .16 }, arm: { c: [104, 82, 66], saum: [196, 166, 140], saumbreit: .26 }, schirm: { c: [86, 64, 50], saum: [196, 160, 130], saumbreit: .34 }, handdecken: { c: [90, 70, 58], saum: [176, 146, 122] }, daumen: { c: [90, 72, 60], saum: [180, 152, 128] }, grosse: { c: [98, 74, 58], saum: [210, 186, 160], saumbreit: .3, spitze: [224, 208, 188], spitzelang: .12 }, mittlere: { c: [116, 86, 66], saum: [214, 188, 164], saumbreit: .3, spitze: [228, 212, 192], spitzelang: .15 }, kleine: { c: [122, 90, 72], saum: [186, 150, 126], saumbreit: .5, spitze: [190, 156, 132], spitzelang: .16 }, unter: { c: [216, 208, 196] } },
  schwanzfedern: { alle: { c: SW }, 0: { c: [130, 96, 74], saum: [184, 150, 122], saumbreit: .25 }, aussen: { c: SW, aussen: [232, 226, 216], aussenstark: .6 } },
  extra: zeichnung(SW, GE),
  wesen: { lied: "schwatz", gang: "laufen", schlag: 11, flugschwanz: -.1, schwanz: .4, hang: .5, gewichte: {} },
  kleider: { w: { laenge_cm: 16, gestalt: { haube: .04, haubeauf: .15 }, farben: { kehle: [228, 212, 142], kinn: [228, 212, 142], scheitel: [136, 114, 92], kopf: [158, 128, 106] }, extra: zeichnung([86, 72, 60], [228, 212, 142]) } }
};
