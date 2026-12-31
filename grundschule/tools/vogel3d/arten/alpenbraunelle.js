/* Alpenbraunelle: kräftiger als die Heckenbraunelle, Kopf und Brust grau ohne braune Kappe, Kehle weiß und fein schwarz gebändert, Flanken breit rostrot gestrichelt,
   schwärzliches Flügelfeld zwischen zwei Reihen weißer Punkte, Schnabel am Grund gelb, rötliche Beine */
const GR = [132, 131, 128], BR = [140, 118, 94], DU = [54, 43, 36], RO = [134, 96, 74], WE = [228, 226, 220];
const strich = (farbe, staerke, abstand, gross) => ({ art: "strich", farbe, staerke, abstand, gross });
module.exports = {
  id: "alpenbraunelle", name: "Alpenbraunelle", laenge_cm: 17, unruhe: 1.1,
  gestalt: { woelbung: -.28, rumpf: [1.15, .78, .82], haltung: 17, kopf: .82, hals: [.38, .30], ruecken: .45, kehle: .25, nacken: .35, scheitel: -.04, stirn: -.02, bein: 1.0, beindicke: .95 },
  schwanz: { l: 1.28, b: 1.1, winkel: -42, kerbe: .14 }, fluegel: { l: 1.2, spitz: .25, hoch: .55, fall: -.12, g: 1.25 },
  schnabel: { l: .94, h: 1.0, b: .95, bogen: .05, oben: [58, 50, 46], unten: [226, 184, 52], rand: [222, 182, 56], spitze: [46, 40, 38], spitzeab: .58 },
  auge: { r: .92, iris: [96, 44, 28], ring: [96, 90, 84] }, beinfarbe: [128, 94, 80], krallen: [84, 62, 50],
  farben: { ruecken: BR, schulter: [142, 118, 92], buerzel: [136, 118, 98], oberschwanz: [122, 104, 86], bauch: [176, 170, 160], brust: GR, flanke: [186, 172, 154], steiss: [196, 188, 174], hose: [168, 156, 140], halsseite: GR, nacken: [130, 126, 120], kopf: GR, kehle: [140, 139, 136], wange: [134, 132, 128], scheitel: [122, 118, 112], stirn: [126, 123, 118], ueberauge: [140, 138, 134], zuegel: [112, 109, 106], ohr: [128, 122, 114], ring: [168, 164, 156] },
  muster: { ruecken: strich(DU, 1, .25, 1.15), schulter: strich(DU, 1, .25, 1.15), buerzel: strich(DU, .4, .3, .9), oberschwanz: false, bauch: false, brust: false, flanke: strich(RO, 1, .22, 1.2), steiss: strich([92, 74, 60], .8, .28, 1.2), nacken: strich(DU, .3, .22, .7), halsseite: false, kopf: false, scheitel: strich([84, 76, 68], .45, .17, .6), kehle: false, ueberauge: false },
  schwinge: { hand: { c: [66, 54, 46], aussen: [142, 118, 92], aussenstark: .6 }, arm: { c: [54, 43, 36], saum: [158, 116, 78], saumbreit: .28 }, schirm: { c: [56, 45, 38], saum: [156, 122, 90], saumbreit: .34, spitze: [186, 166, 140], spitzelang: .05 }, handdecken: { c: [38, 32, 30], spitze: WE, spitzelang: .10 }, daumen: { c: [38, 32, 30], spitze: WE, spitzelang: .10 }, grosse: { c: [44, 37, 33], saum: [92, 68, 52], saumbreit: .2, spitze: WE, spitzelang: .09, nach: i => i % 2 ? { spitzelang: 0 } : {} }, mittlere: { c: [44, 37, 33], spitze: WE, spitzelang: .14, nach: i => i % 2 ? { spitzelang: 0 } : {} }, kleine: { c: [120, 112, 104], saum: [146, 138, 128], saumbreit: .2 }, unter: { c: [170, 152, 134] } },
  schwanzfedern: { alle: { c: [64, 52, 45], aussen: [120, 100, 80], spitze: [212, 200, 180], spitzelang: .06 }, aussen: { c: [64, 53, 46], aussen: [124, 104, 84], spitze: [226, 220, 208], spitzelang: .12 } },
  extra(o) { const k = o.Z.kopf, az = Math.abs(o.z);
    /* Kehle: weißer Latz mit feinen schwarzen Bändern, zur Brust unscharf */
    const latz = o.auf(1.10, .85, Math.hypot((o.dx - .42) / .78, (o.dy + .80) / .60) + (o.zufall - .5) * .3) * o.auf(.85, .50, az) * o.auf(-.26, -.42, o.dy);
    if (latz > .05) { o.misch(o.zufall > .3 ? [214, 212, 206] : [70, 68, 68], latz * .9); if (latz > .25) o.m = { ...o.m, art: "saum", farbe: [62, 60, 60], staerke: .55 * latz }; }
    if (k > .3) { /* Ohrdecken bräunlich angehaucht, das übrige Gesicht fein hell gesprenkelt */
      const ohr = o.auf(1.12, .8, Math.hypot((o.dx + .48) / .50, (o.dy + .18) / .28)) * o.auf(-.10, -.24, o.dx); o.misch([122, 108, 92], ohr * .55);
      if (latz < .2 && o.zufall > .84) o.misch([164, 162, 156], .5); }
    /* Rostrot der Flanken reicht als breites Feld bis an die Brustseite */
    if (k < .3 && o.unten > .02 && o.x > -1.7) { const f = o.auf(3.95, 3.45, o.y) * o.auf(.34, .62, az) * o.auf(1.85, 1.35, o.x); o.misch([184, 170, 152], f * .9); if (f > .35) o.m = { ...o.m, art: "strich", farbe: o.zufall > .5 ? RO : [120, 86, 68], staerke: 1, abstand: .21, gross: 1.25 }; }
    /* Rücken mit Längsstrichen bis zum Bürzel */
    if (k < .3 && o.oben > .5 && o.x > -1.35) { const w = o.auf(-1.35, -.75, o.x); o.misch(BR, w * .8); if (w > .4) o.m = { ...o.m, art: "strich", farbe: DU, staerke: 1, abstand: .25, gross: 1.15 }; } },
  wesen: { gang: "laufen", lied: "schwatz", schlag: 13, wippen: .15, gewichte: { singen: 1.4, picken: 3 } }
};
