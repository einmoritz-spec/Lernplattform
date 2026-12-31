/* Bluthänfling, Männchen im Prachtkleid: grauer Kopf, karminrote Stirn und Brustseiten, zimtbrauner Rücken, weiße Handschwingensäume, grauer Kegelschnabel, gegabelter Schwanz mit weißen Säumen */
const W = [236, 232, 224], S = [44, 38, 36], ROT = [176, 52, 66], G = [146, 134, 122];
const st = (farbe, staerke, abstand, gross) => ({ art: "strich", farbe, staerke, abstand, gross });
/* der braune Mantel reicht weit nach vorn bis an den grauen Nacken */
const mantel = (o, c, m) => { const w = o.auf(1.75, 1.2, o.x + (o.rauschen(2.6) - .5) * .4) * o.auf(.5, .1, o.unten) * o.auf(5.15, 4.8, o.y) * o.auf(-1.6, -1.0, o.x) * (o.Z.kopf > .3 ? o.auf(-.9, -1.3, o.dx) : 1); o.misch(c, w); if (w > .5) o.m = { ...o.m, art: "strich", farbe: m, staerke: .7, abstand: .22 }; };
/* heller Fleck unter und Streif über dem Auge, dunklere Wangenmitte */
const zeichnung = (o, k = 1) => { const { dx, dy, auf } = o;
  o.misch([224, 214, 196], auf(1.15, .7, Math.hypot((dx + .05) / .36, (dy + .27) / .11)) * .85);
  o.misch([208, 196, 178], auf(.11, .06, Math.abs(dy - .22)) * auf(-.55, -.3, dx) * auf(.55, .3, dx) * .7 * k);
  o.misch([214, 204, 188], auf(1.1, .7, Math.hypot((dx + .62) / .24, (dy + .36) / .17)) * .6);
  o.misch([112, 96, 82], auf(1.15, .7, Math.hypot((dx + .42) / .36, (dy + .14) / .17)) * .6);
};
module.exports = {
  id: "bluthaenfling", name: "Bluthänfling", laenge_cm: 13.5,
  gestalt: { rumpf: [1.14, .74, .78], woelbung: -.22, haltung: 14, kopf: 0.81, hals: [0.4, 0.29], ruecken: 0.5, kehle: 0, scheitel: .04, stirn: .08, bein: .86, beindicke: .82, nacken: 0.3 },
  schwanz: { l: 1.32, b: .95, winkel: -45, kerbe: .40 }, fluegel: { l: 1.19, spitz: .3, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: .70, h: 1.14, b: 1.02, kegel: .86, oben: [112, 110, 116], unten: [154, 148, 148], spitze: [66, 60, 62], spitzeab: .68 },
  auge: { r: .98, iris: [44, 26, 16], ring: [96, 78, 64] }, beinfarbe: [124, 88, 74],
  farben: { ruecken: [150, 92, 52], schulter: [146, 86, 48], buerzel: [184, 160, 132], oberschwanz: [78, 64, 56], bauch: [232, 222, 204], brust: [212, 170, 138], flanke: [196, 138, 92], steiss: [236, 230, 218], hose: [190, 164, 136], nacken: [146, 134, 124], halsseite: [160, 146, 132], kopf: G, scheitel: [138, 126, 116], stirn: G, kehle: [216, 204, 188], wange: [156, 142, 128], ohr: [136, 120, 106], zuegel: [158, 144, 130], ueberauge: [180, 168, 154], ring: [186, 172, 156] },
  muster: { ruecken: st([92, 54, 34], .5, .28, 1), kehle: st([104, 86, 76], .65, .18, .85), flanke: st([138, 86, 56], .45, .30, 1.1), scheitel: st([88, 76, 70], .45, .2, .85), bauch: false, brust: false, steiss: false, hose: false, halsseite: false, kopf: false, wange: false, nacken: false },
  schwinge: { hand: { c: S, aussen: W, aussenstark: .85, spitze: S, spitzelang: .22, nach: i => i > 7 ? { aussenstark: .15 } : {} }, arm: { c: [52, 42, 38], aussen: [190, 164, 132], aussenstark: .5, saum: [160, 116, 80], saumbreit: .15 }, schirm: { c: [70, 50, 40], saum: [176, 126, 82], saumbreit: .34 }, handdecken: { c: S }, daumen: { c: S }, grosse: { c: [120, 74, 46], saum: [184, 140, 100], saumbreit: .25 }, mittlere: { c: [150, 90, 52] }, kleine: { c: [144, 86, 50] }, unter: { c: [230, 222, 208] } },
  schwanzfedern: { alle: { c: S, aussen: W, aussenstark: .5 }, innen: { c: S, aussen: [170, 144, 118], aussenstark: .5 } },
  extra(o) {
    mantel(o, [150, 90, 48], [88, 50, 30]);
    if (o.Z.kopf > .3) { zeichnung(o); const f = o.auf(1.25, .85, Math.hypot((o.dx - .50) / .50, (o.dy - .40) / .24)); o.misch([168 + 30 * (o.zufall - .5), 46, 58], f); if (f > .4) o.m = { ...o.m, staerke: 0 }; }
    /* karminrote Brustseiten, in der Mitte blasser */
    const d = Math.hypot((o.x - 2.0) / 1.15, (o.y - 3.45) / .95, (Math.abs(o.z) - 1.0) / 1.05), w = o.auf(1.25, .7, d + (o.rauschen(3.2) - .5) * .55) * o.auf(.3, .7, o.unten) * o.auf(4.45, 4.05, o.y);
    o.misch([ROT[0] + 50 * (o.zufall - .5), ROT[1] + 30 * (o.zufall - .5), ROT[2]], w * .88);
  },
  wesen: { lied: "schwatz", schlag: 19, gewichte: { singen: 2.4 } },
  kleider: { w: {
    farben: { ruecken: [134, 100, 68], schulter: [130, 94, 62], buerzel: [166, 144, 116], bauch: [228, 218, 198], brust: [204, 162, 118], flanke: [192, 140, 96], nacken: [140, 124, 106], halsseite: [160, 144, 122], kopf: [142, 124, 104], scheitel: [128, 108, 88], stirn: [140, 120, 98], kehle: [218, 206, 184], wange: [152, 134, 112], ohr: [128, 108, 90], zuegel: [156, 140, 118], ueberauge: [168, 150, 126], ring: [190, 174, 150] },
    muster: { ruecken: st([60, 40, 28], .85, .22, 1), schulter: st([60, 40, 28], .75, .24, 1), scheitel: st([58, 44, 34], .8, .16, .9), nacken: st([80, 64, 50], .5, .22, .9), brust: st([92, 64, 44], .75, .22, 1), flanke: st([100, 68, 46], .8, .22, 1.1), kehle: st([112, 90, 72], .7, .18, .85), halsseite: st([92, 72, 54], .45, .22, .85), wange: false },
    schwinge: { mittlere: { c: [130, 88, 56], saum: [182, 148, 110], saumbreit: .25 }, kleine: { c: [126, 90, 60] } },
    extra(o) { mantel(o, [134, 98, 66], [60, 40, 28]); if (o.Z.kopf > .3) zeichnung(o, .5); }
  } }
};
