/* Zilpzalp: klein, zierlich, runder Kopf, feiner dunkler Schnabel, dunkle Beine, olivbraun, schwacher Überaugenstreif, unterbrochener Lidring, kurze Flügel */
const D = [86, 78, 56], S = [126, 118, 74];
module.exports = {
  id: "zilpzalp", name: "Zilpzalp", laenge_cm: 11,
  gestalt: { nacken: 0, rumpf: [1.12, .73, .77], haltung: 5, kopf: .87, hals: [.38, .3], ruecken: .4, kehle: 0, scheitel: .03, stirn: .03, bein: 1.18, beindicke: .66, woelbung: -.2 },
  schwanz: { l: 1.32, b: .9, winkel: -46, kerbe: .12 }, fluegel: { l: 1.08, hoch: .4, fall: -.12, g: 1.12 },
  schnabel: { l: .7, h: .74, b: .74, oben: [46, 38, 32], unten: [88, 68, 52], spitze: [40, 34, 30], spitzeab: .6 },
  auge: { r: 1.0, iris: [34, 22, 14], ring: [96, 84, 60], lid: [160, 148, 112] }, beinfarbe: [66, 54, 46], krallen: [48, 40, 34],
  farben: { ruecken: [108, 101, 74], buerzel: [118, 112, 76], oberschwanz: [106, 98, 72], bauch: [208, 204, 182], brust: [176, 167, 130], flanke: [164, 150, 112], steiss: [214, 206, 172], hose: [150, 136, 100], halsseite: [140, 126, 88], nacken: [108, 100, 74], kopf: [116, 107, 78], scheitel: [102, 93, 68], stirn: [108, 97, 70], kehle: [190, 180, 142], wange: [156, 142, 102], ohr: [132, 118, 84], kinn: [196, 188, 156] },
  muster: { brust: { art: "strich", farbe: [190, 176, 112], staerke: .35, freq: 2 } },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .65 }, arm: { c: D, aussen: S, aussenstark: .75 }, schirm: { c: [86, 76, 54], saum: [136, 126, 84], saumbreit: .25 }, handdecken: { c: [104, 95, 63] }, daumen: { c: [100, 92, 62] }, grosse: { c: [86, 78, 54], saum: [126, 118, 78], saumbreit: .25 }, mittlere: { c: [104, 95, 63] }, kleine: { c: [112, 102, 68] }, unter: { c: [208, 200, 170] } },
  schwanzfedern: { alle: { c: D, aussen: [116, 108, 70], aussenstark: .6 } },
  extra(o) { if (o.x < -.6) o.misch([118, 112, 76], o.auf(2.75, 3.05, o.y) * o.auf(-.6, -1.0, o.x) * o.auf(-.9, -.65, o.n[1])); /* Seite über der Flügelspitze wie der Bürzel, sonst blitzt der helle Steiß durch */
    const { dx, dy, auf } = o, vorn = auf(-1.35, -1.0, dx) * auf(.95, .75, dx);
    if (o.y > 4.1) o.m = { ...o.m, staerke: 0 }; /* Bruststrichel reichen sonst bis auf den Kopf */
    /* Augenstreif dunkel, Überaugenstreif hell, Lidring oben und unten */
    o.misch([78, 66, 46], .55 * auf(.12, .05, Math.abs(dy + .01 + .05 * auf(0, -1, dx))) * vorn);
    o.misch([180, 167, 118], .6 * auf(.095, .04, Math.abs(dy - .29 + .02 * dx + .10 * auf(-.4, -1.2, dx))) * vorn);
    const r = Math.hypot(dx, dy); o.misch([204, 193, 154], .85 * auf(.36, .30, r) * auf(.19, .23, r) * auf(.07, .13, Math.abs(dy))); },
  wesen: { lied: "zilpzalp", schlag: 19, wippen: .6, gewichte: { singen: 2 } }
};
