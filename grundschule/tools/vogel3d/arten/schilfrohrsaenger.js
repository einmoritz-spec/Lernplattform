/* Schilfrohrsänger: breiter rahmweißer Überaugenstreif, dunkle gestreifte Kopfplatte, verwaschen gestreifter Rücken, einfarbig rostgelber Bürzel, helle Unterseite mit gelbbeigen Flanken */
const ROHR = require("../rohr.js"), D = [94, 76, 54], S = [170, 140, 92], K = [58, 46, 34];
module.exports = {
  id: "schilfrohrsaenger", name: "Schilfrohrsänger", laenge_cm: 12.5,
  gestalt: { nacken: .1, rumpf: [1.14, .73, .77], haltung: 7, kopf: .88, hals: [.36, .26], ruecken: .4, kehle: .15, scheitel: -.06, stirn: -.12, bein: 1.18, beindicke: .9, zehe: 1.15, kralle: 1.2, woelbung: -.2 },
  schwanz: { l: 1.28, b: .92, winkel: -46, stufe: .4 }, fluegel: { l: 1.06, hoch: .45, fall: -.12, g: 1.16, spitz: .08 },
  schnabel: { l: .98, h: .9, b: .9, oben: [54, 46, 42], unten: [176, 136, 106], rand: [150, 116, 92], spitze: [52, 42, 36], spitzeab: .62 },
  auge: { r: 1.0, iris: [54, 36, 22], ring: [120, 98, 68], lid: [184, 164, 126] }, beinfarbe: [126, 108, 90], krallen: [80, 66, 54],
  farben: { ruecken: [150, 122, 82], schulter: [150, 122, 82], buerzel: [186, 136, 74], oberschwanz: [178, 130, 72], bauch: [234, 225, 200], brust: [230, 214, 176], flanke: [216, 184, 130], steiss: [230, 212, 172], hose: [206, 180, 134], halsseite: [176, 146, 100], nacken: [148, 122, 84], kopf: [150, 124, 86], scheitel: [112, 90, 62], stirn: [110, 88, 60], kehle: [242, 236, 218], wange: [206, 182, 136], ohr: [152, 124, 84], kinn: [243, 238, 222] },
  muster: { ruecken: { art: "strich", farbe: [80, 62, 42], staerke: .75, abstand: .2, gross: 1.05 }, schulter: { art: "strich", farbe: [80, 62, 42], staerke: .75, abstand: .19 }, scheitel: { art: "strich", farbe: K, staerke: .9, abstand: .11, gross: .9 }, nacken: { art: "strich", farbe: [92, 74, 50], staerke: .45, abstand: .18 }, buerzel: false, kopf: false, brust: false, kehle: false, bauch: false },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .5 }, arm: { c: D, aussen: S, aussenstark: .6 }, schirm: { c: [62, 50, 37], saum: [186, 156, 108], saumbreit: .32 }, handdecken: { c: [100, 80, 56] }, daumen: { c: [98, 78, 55] }, grosse: { c: [78, 62, 45], saum: [176, 146, 100], saumbreit: .32 }, mittlere: { c: [84, 67, 48], saum: [170, 140, 96], saumbreit: .35 }, kleine: { c: [152, 123, 82] }, unter: { c: [228, 210, 172] } },
  schwanzfedern: { alle: { c: [100, 80, 57], aussen: [156, 126, 84], aussenstark: .55 } },
  extra(o) {
    if (o.n[1] > -.75) ROHR.buerzel(o, [186, 138, 78]); ROHR.kehle(o, [243, 237, 220], [233, 217, 180], [210, 186, 140]);
    const { dx, dy, auf } = o, z = Math.abs(o.z);
    /* seitliche Scheitelkante fast schwarz, Mitte heller */
    const kante = auf(.40, .50, dy) * auf(-1.5, -1.0, dx) * auf(.95, .7, dx) * auf(.18, .40, z); o.misch(K, .8 * kante);
    /* Überaugenstreif: von der Schnabelwurzel bis in den Nacken, hinten breiter */
    const b = .115 + .035 * auf(.1, -.8, dx), uea = auf(b * 1.35, b * .75, Math.abs(dy - .29 + .05 * dx + .11 * auf(-.5, -1.4, dx))) * auf(-1.5, -1.15, dx) * auf(1.0, .85, dx) * auf(.2, .4, z);
    o.misch([234, 219, 182], .95 * uea); if (uea > .3) o.m = { ...o.m, staerke: 0 };
    o.misch(K, .85 * auf(.12, .05, Math.abs(dy + .02 + .08 * auf(0, -1, dx))) * auf(-1.15, -.8, dx) * auf(1.0, .8, dx));
  },
  wesen: { lied: "rohrsaenger", schlag: 19, gang: "huepfen", halm: 1, singflug: 1, gewichte: { singen: 3, picken: 2 } }
};
