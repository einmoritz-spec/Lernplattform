/* Rohrschwirl: oben einfarbig dunkel rötlichbraun, breiter gerundeter Schwanz, lange blasse Unterschwanzdecken, weißliche Kehle, verwaschene Brust, kaum Überaugenstreif, rosa Beine */
const ROHR = require("../rohr.js"), D = [102, 77, 55], S = [130, 98, 68];
module.exports = {
  id: "rohrschwirl", name: "Rohrschwirl", laenge_cm: 14,
  gestalt: { nacken: .1, rumpf: [1.2, .73, .77], haltung: 6, kopf: .84, hals: [.4, .28], ruecken: .4, kehle: .15, scheitel: -.08, stirn: -.16, bein: 1.18, beindicke: .95, zehe: 1.15, kralle: 1.15, woelbung: -.2 },
  schwanz: { l: 1.45, b: 1.16, winkel: -48, stufe: .85 }, fluegel: { l: 1.05, hoch: .42, fall: -.12, g: 1.16, spitz: .04 },
  schnabel: { l: 1.05, h: .88, b: .88, oben: [62, 50, 44], unten: [172, 138, 112], rand: [146, 114, 92], spitze: [56, 44, 38], spitzeab: .6 },
  auge: { r: .94, iris: [58, 40, 26], ring: [156, 134, 106], lid: [160, 136, 106] }, beinfarbe: [160, 122, 106], krallen: [112, 84, 74],
  farben: { ruecken: [126, 92, 60], schulter: [126, 92, 60], buerzel: [122, 90, 60], oberschwanz: [118, 86, 57], bauch: [222, 210, 188], brust: [200, 176, 144], flanke: [174, 140, 104], steiss: [206, 176, 138], hose: [168, 136, 102], halsseite: [144, 111, 77], nacken: [116, 89, 62], kopf: [118, 91, 65], scheitel: [106, 80, 55], stirn: [108, 82, 57], kehle: [234, 226, 210], wange: [172, 145, 113], ohr: [136, 107, 78], kinn: [236, 229, 214] },
  muster: { brust: { art: "strich", farbe: [156, 128, 98], staerke: .45, abstand: .24, gross: .9 }, kehle: false, kopf: false },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .55 }, arm: { c: D, aussen: S, aussenstark: .65 }, schirm: { c: [104, 78, 55], saum: [122, 94, 68], saumbreit: .3 }, handdecken: { c: [108, 81, 56] }, daumen: { c: [106, 80, 55] }, grosse: { c: [110, 82, 56], saum: [122, 93, 66], saumbreit: .3 }, mittlere: { c: [118, 88, 60] }, kleine: { c: [122, 91, 62] }, unter: { c: [196, 168, 132] } },
  schwanzfedern: { alle: { c: [114, 83, 57], aussen: [130, 96, 65], aussenstark: .5 } },
  extra(o) {
    if (o.n[1] > -.75) ROHR.buerzel(o, [128, 94, 62]); ROHR.kehle(o, [232, 222, 202], [206, 182, 150], [176, 148, 115]);
    const { dx, dy, auf } = o;
    o.misch([186, 160, 126], .4 * auf(.2, .45, Math.abs(o.z)) * auf(.10, .02, Math.abs(dy - .23 + .06 * dx)) * auf(-.7, -.2, dx) * auf(.95, .6, dx));
  },
  wesen: { lied: "schwirren", schlag: 17, gang: "laufen", halm: 1, gewichte: { singen: 4, picken: 2, laufen: 2 } }
};
