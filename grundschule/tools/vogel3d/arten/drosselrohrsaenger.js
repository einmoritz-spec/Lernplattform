/* Drosselrohrsänger: fast so groß wie ein Star, kräftiger langer Schnabel, deutlicher rahmweißer Überaugenstreif, dunkler Zügel, graue feine Strichel auf der weißen Kehle, langer gerundeter Schwanz */
const ROHR = require("../rohr.js"), D = [106, 85, 61], S = [154, 123, 85];
module.exports = {
  id: "drosselrohrsaenger", name: "Drosselrohrsänger", laenge_cm: 19,
  sparen: 1.35, feder: .92,
  gestalt: { nacken: .15, rumpf: [1.22, .73, .77], haltung: 9, kopf: .83, hals: [.46, .38], ruecken: .4, kehle: .25, scheitel: -.02, stirn: -.12, haube: .05, haubeauf: .35, bein: 1.12, beindicke: 1.0, zehe: 1.1, kralle: 1.15, woelbung: -.2 },
  schwanz: { l: 1.55, b: .98, winkel: -46, stufe: .45 }, fluegel: { l: 1.08, hoch: .5, fall: -.12, g: 1.24, spitz: .16 },
  schnabel: { l: 1.24, h: 1.65, b: 1.35, bogen: .12, oben: [72, 60, 52], unten: [204, 158, 124], rand: [190, 142, 110], spitze: [64, 52, 44], spitzeab: .68 },
  auge: { r: .92, iris: [84, 58, 32], ring: [120, 98, 70], lid: [170, 150, 120] }, beinfarbe: [132, 116, 102], krallen: [88, 74, 62],
  farben: { ruecken: [140, 110, 74], schulter: [140, 110, 74], buerzel: [150, 116, 74], oberschwanz: [146, 113, 73], bauch: [230, 218, 194], brust: [222, 206, 176], flanke: [204, 172, 126], steiss: [226, 206, 170], hose: [196, 170, 130], halsseite: [164, 136, 98], nacken: [124, 104, 79], kopf: [126, 105, 79], scheitel: [110, 91, 66], stirn: [112, 93, 68], kehle: [240, 236, 226], wange: [190, 168, 134], ohr: [146, 122, 91], kinn: [242, 239, 230] },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .55 }, arm: { c: D, aussen: S, aussenstark: .65 }, schirm: { c: [106, 85, 60], saum: [164, 136, 98], saumbreit: .28 }, handdecken: { c: [116, 93, 65] }, daumen: { c: [112, 89, 62] }, grosse: { c: [118, 94, 65], saum: [148, 121, 86], saumbreit: .3 }, mittlere: { c: [132, 105, 72] }, kleine: { c: [138, 109, 74] }, unter: { c: [224, 204, 168] } },
  schwanzfedern: { alle: { c: [112, 90, 64], aussen: [148, 118, 81], aussenstark: .6, spitze: [170, 146, 110], spitzelang: .05 } },
  extra(o) {
    if (o.n[1] > -.75) ROHR.buerzel(o, [158, 122, 77]); ROHR.kehle(o, [242, 238, 228], [226, 210, 180], [200, 178, 143]);
    /* feine graue Strichel unter der Kehle */ if (o.y > 3.9 && o.y < 4.7 && o.x > 1.3) o.misch([160, 146, 126], .5 * o.auf(.58, .72, o.rauschen(5)) * o.auf(.9, .6, Math.abs(o.z)));
    const { dx, dy, auf } = o;
    /* Überaugenstreif: breit vor dem Auge, läuft dahinter aus. Zügel und Augenstreif dunkel */
    o.misch([228, 214, 184], .85 * auf(.2, .45, Math.abs(o.z)) * auf(.13, .04, Math.abs(dy - .26 + .08 * dx + .10 * auf(-.4, -1.2, dx))) * auf(-1.15, -.6, dx) * auf(1.0, .85, dx));
    o.misch([78, 60, 42], .8 * auf(.13, .05, Math.abs(dy + .0 + .06 * auf(0, -1, dx))) * auf(-.85, -.4, dx) * auf(1.05, .85, dx));
  },
  wesen: { lied: "knarren", schlag: 14, gang: "huepfen", halm: 1, gewichte: { singen: 3.5, picken: 1.6 } }
};
