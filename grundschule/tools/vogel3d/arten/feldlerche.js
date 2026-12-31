/* Feldlerche: beigebraun gestrichelt, kurze dunkel gestrichelte Haube, scharf begrenztes Strichelband auf der Brust über weißlichem Bauch, weiße Schwanzkanten, lange Hinterkralle */
const W = [238, 232, 218], B = [226, 208, 176], S = [72, 52, 37];
const strich = (farbe, staerke, abstand, gross) => ({ art: "strich", farbe, staerke, abstand, gross });
module.exports = {
  id: "feldlerche", name: "Feldlerche", laenge_cm: 17,
  gestalt: { ruecken: .3, kehle: 0, rumpf: [1.2, .72, .76], haltung: 12, kopf: .77, hals: [.42, .6], nacken: 0, scheitel: .03, stirn: 0, haube: .34, haubeauf: .75, bein: 1.08, beindicke: .9, kralle: 2.3, woelbung: -.28 },
  schwanz: { l: 1.48, b: 1.08, winkel: -53, kerbe: .15 }, fluegel: { l: 1.26, spitz: .05, hoch: .42, fall: -.08, g: 1.42, breit: .86 },
  schnabel: { l: .92, h: 1.3, b: 1.1, kegel: .42, bogen: .12, oben: [98, 80, 66], unten: [196, 166, 130] },
  auge: { r: .95, iris: [42, 26, 16], ring: [212, 194, 164] }, beinfarbe: [176, 146, 124],
  farben: { ruecken: [158, 128, 94], schulter: [162, 134, 100], buerzel: [160, 134, 104], oberschwanz: [140, 114, 88], brust: [208, 182, 142], bauch: W, flanke: [212, 190, 156], steiss: W, halsseite: [186, 160, 124], nacken: [170, 144, 110], kopf: [174, 144, 108], kehle: [236, 226, 204], kinn: [238, 230, 212], scheitel: [156, 124, 90], stirn: [164, 136, 102], zuegel: [204, 184, 150], ring: [222, 204, 172] },
  muster: {
    ruecken: strich([60, 42, 29], 1, .2, 1.18), schulter: strich([58, 41, 28], 1, .2, 1.18), buerzel: strich([96, 72, 52], .6, .24, 1), nacken: strich([86, 64, 45], .75, .17, .85), scheitel: strich([50, 35, 24], 1, .13, .85),
    brust: strich([60, 41, 27], 1, .14, 1), halsseite: strich([92, 68, 47], .65, .17, .75), flanke: strich([128, 98, 70], .55, .26, .9), bauch: false, steiss: false, kopf: false, kehle: false, kinn: false, wange: false, ohr: false, stirn: strich([92, 68, 46], .6, .13, .6), zuegel: false, ring: false
  },
  schwinge: { hand: { c: [112, 92, 72], saum: [196, 172, 136], saumbreit: .2 }, arm: { c: [96, 74, 54], saum: [196, 166, 126], saumbreit: .28 }, schirm: { c: S, saum: [206, 178, 136], saumbreit: .34 }, handdecken: { c: [98, 76, 56], saum: [186, 156, 118], saumbreit: .25 }, daumen: { c: [96, 76, 58], saum: [190, 162, 126] }, grosse: { c: S, saum: B, saumbreit: .34, spitze: B, spitzelang: .12 }, mittlere: { c: S, saum: B, saumbreit: .36, spitze: B, spitzelang: .16 }, kleine: { c: [104, 80, 58], saum: [196, 168, 128], saumbreit: .5, spitze: [196, 168, 128], spitzelang: .16 }, unter: { c: [204, 186, 158] } },
  schwanzfedern: { alle: { c: [90, 70, 52], saum: [178, 150, 114], saumbreit: .18 }, 4: { c: [70, 54, 40], aussen: [240, 236, 226], aussenstark: .8 }, aussen: { c: [240, 236, 226] } },
  extra(o) {
    const { dx, dy, x, y, z, Z } = o, ohne = () => { o.m = { ...o.m, staerke: 0 }; };
    if (Z.kopf > .5) { /* heller Überaugenstreif, braune Ohrdecken mit hellem Rand, angedeuteter Bartstreif */
      const u = Math.exp(-Math.pow((dy - .27 + .16 * o.auf(-.2, -1.1, dx)) / .11, 4)) * o.auf(-1.2, -.9, dx) * o.auf(.75, .5, dx) * o.auf(.2, .4, z);
      const d = Math.hypot((dx + .46) / .50, (dy + .25) / .29), rand = Math.exp(-Math.pow((d - 1.28) / .24, 2)) * o.auf(.25, .0, dx) * o.auf(.22, .1, dy) * o.auf(.2, .4, z), ohr = o.auf(1.15, .9, d) * o.auf(.2, .4, z);
      o.misch([168, 128, 88], ohr); o.misch([108, 80, 54], ohr * o.auf(.62, .95, d) * .75); o.misch([232, 216, 182], rand); o.misch([238, 224, 192], u); if (ohr > .5 && o.rauschen(8) > .62) o.misch([112, 84, 58], .6);
      const bart = Math.exp(-Math.pow((dy + .46 + .28 * (.5 - dx)) / .055, 2)) * o.auf(-.6, -.35, dx) * o.auf(.6, .4, dx) * o.auf(.25, .45, z); o.misch([112, 84, 58], bart * .7);
      if (u > .4 || rand > .5 || ohr > .5) ohne(); }
    /* Brustband: unten klar begrenzt, darunter ungestreift weißlich */
    if (x > .4 && y < 4.75 && Z.kopf < .5) { const rand = y - 3.12 - .1 * (z - .6) + .10 * (o.rauschen(3) - .5), band = o.auf(-.08, .1, rand);
      if (o.unten > .5 || x > 1.6) { o.misch([206, 176, 132], band * .7); o.misch(W, (1 - band) * o.auf(.4, .8, o.unten) * o.auf(.75, 1.15, 2.0 - z)); if (band > .5 && y < 4.45 && x > 1.2) o.m = { ...o.m, art: "strich", farbe: [58, 39, 26], staerke: 1, abstand: .14, gross: 1 }; else if (band < .5) { if (z < 1.05 || o.rauschen(7) < .5) ohne(); else o.m = { ...o.m, art: "strich", farbe: [124, 96, 70], staerke: .5, abstand: .24, gross: .8 }; } } }
  },
  wesen: { lied: "schwatz", gang: "laufen", schlag: 11, flugschwanz: -.1, schwanz: .4, hang: .5, gewichte: { singen: 3 } }
};
