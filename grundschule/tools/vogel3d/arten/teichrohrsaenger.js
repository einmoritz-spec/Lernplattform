/* Teichrohrsänger: oben einfarbig warm braun, Bürzel rostbraun, unten rahmweiß mit weißer Kehle und beigen Flanken, kurzer heller Strich nur vor dem Auge, langer spitzer Schnabel, flache Stirn */
const ROHR = require("../rohr.js"), D = [112, 88, 60], S = [160, 126, 84];
module.exports = {
  id: "teichrohrsaenger", name: "Teichrohrsänger", laenge_cm: 13,
  gestalt: { nacken: .1, rumpf: [1.18, .71, .75], haltung: 7, kopf: .84, hals: [.4, .3], ruecken: .4, kehle: .15, scheitel: -.08, stirn: -.16, bein: 1.2, beindicke: .92, zehe: 1.15, kralle: 1.2, woelbung: -.2 },
  schwanz: { l: 1.42, b: .92, winkel: -46, stufe: .42 }, fluegel: { l: 1.06, hoch: .45, fall: -.12, g: 1.16, spitz: .06 },
  schnabel: { l: 1.18, h: .92, b: .95, oben: [74, 60, 50], unten: [206, 150, 112], rand: [196, 140, 104], spitze: [70, 54, 44], spitzeab: .72 },
  auge: { r: .98, iris: [70, 48, 26], ring: [206, 190, 158], lid: [176, 154, 120] }, beinfarbe: [122, 104, 84], krallen: [84, 70, 56],
  farben: { ruecken: [148, 113, 72], schulter: [148, 113, 72], buerzel: [176, 120, 66], oberschwanz: [172, 118, 66], bauch: [230, 220, 198], brust: [226, 212, 182], flanke: [212, 182, 136], steiss: [228, 210, 176], hose: [204, 178, 136], halsseite: [162, 130, 88], nacken: [142, 111, 73], kopf: [143, 113, 76], scheitel: [134, 104, 68], stirn: [136, 106, 70], kehle: [240, 235, 222], wange: [198, 174, 136], ohr: [156, 129, 93], kinn: [242, 237, 226] },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .55 }, arm: { c: D, aussen: S, aussenstark: .65 }, schirm: { c: [112, 88, 60], saum: [160, 130, 92], saumbreit: .3 }, handdecken: { c: [122, 96, 65] }, daumen: { c: [118, 92, 62] }, grosse: { c: [126, 99, 66], saum: [148, 119, 82], saumbreit: .3 }, mittlere: { c: [140, 109, 71] }, kleine: { c: [146, 113, 73] }, unter: { c: [226, 206, 170] } },
  schwanzfedern: { alle: { c: [118, 92, 62], aussen: [156, 120, 78], aussenstark: .6 } },
  extra(o) {
    if (o.n[1] > -.75) ROHR.buerzel(o, [174, 121, 70]); ROHR.kehle(o, [242, 236, 222], [230, 216, 188], [204, 178, 138]);
    const { dx, dy, auf } = o;
    /* heller Zügelstrich vom Schnabel bis zum Auge, dahinter fast nichts */
    o.misch([214, 194, 156], .6 * auf(.10, .02, Math.abs(dy - .17 + .06 * dx)) * auf(-.05, .2, dx) * auf(.95, .6, dx) * auf(.25, .5, Math.abs(o.z)));
    o.misch([96, 76, 52], .4 * auf(.11, .02, Math.abs(dy + .02)) * auf(.1, .3, dx) * auf(1.0, .8, dx));
    const r = Math.hypot(dx, dy); o.misch([216, 198, 164], .7 * auf(.35, .30, r) * auf(.19, .23, r) * auf(.05, .12, Math.abs(dy)));
  },
  wesen: { lied: "rohrsaenger", schlag: 18, gang: "huepfen", halm: 1, gewichte: { singen: 3, picken: 2 } }
};
