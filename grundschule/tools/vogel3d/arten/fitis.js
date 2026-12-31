/* Fitis: wie der Zilpzalp, aber gestreckter, gelblicher, deutlicher heller Überaugenstreif, helle fleischbraune Beine, längere Handschwingen */
const Z = require("./zilpzalp"), D = [84, 78, 54], S = [134, 130, 78];
module.exports = { ...Z, id: "fitis", name: "Fitis", laenge_cm: 12,
  gestalt: { woelbung: -.2, ...Z.gestalt, rumpf: [1.17, .73, .77], kopf: .86, scheitel: -.02, stirn: -.02, haltung: 5 },
  fluegel: { ...Z.fluegel, l: 1.14, spitz: .28 }, schnabel: { ...Z.schnabel, l: .78, oben: [92, 74, 54], unten: [186, 140, 92], spitze: [70, 56, 44] },
  beinfarbe: [168, 124, 88], krallen: [110, 84, 60],
  farben: { ...Z.farben, ruecken: [112, 109, 74], buerzel: [124, 122, 78], nacken: [112, 108, 74], scheitel: [106, 101, 68], kopf: [124, 117, 80], bauch: [230, 226, 200], brust: [216, 208, 158], flanke: [196, 186, 142], steiss: [232, 226, 186], kehle: [228, 220, 168], kinn: [232, 226, 182], wange: [186, 176, 124], ohr: [150, 140, 96], halsseite: [160, 150, 104] },
  muster: { brust: { art: "strich", farbe: [214, 200, 118], staerke: .5, freq: 2 } },
  schwinge: { ...Z.schwinge, hand: { c: D, aussen: S, aussenstark: .7 }, arm: { c: D, aussen: S, aussenstark: .8 }, unter: { c: [220, 213, 174] } },
  extra(o) { if (o.x < -.6) o.misch([124, 122, 78], o.auf(2.75, 3.05, o.y) * o.auf(-.6, -1.0, o.x) * o.auf(-.9, -.65, o.n[1]));
    const { dx, dy, auf } = o, vorn = auf(-1.35, -.9, dx) * auf(.95, .75, dx); if (o.y > 4.1) o.m = { ...o.m, staerke: 0 };
    o.misch([82, 72, 46], .6 * auf(.12, .05, Math.abs(dy + .01 + .06 * auf(0, -1, dx))) * vorn);
    o.misch([214, 205, 150], .75 * auf(.12, .3, o.z) * auf(.11, .05, Math.abs(dy - .29 + .02 * dx + .10 * auf(-.4, -1.3, dx))) * vorn); },
  wesen: { ...Z.wesen, lied: "floete", wippen: .2, gewichte: { singen: 2.5, picken: 1.6 } } };
