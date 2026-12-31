/* Waldlaubsänger: gelber Überaugenstreif, gelbe Kehle und Oberbrust scharf gegen reinweißen Bauch, moosgrün, gelbgrüne Schwingensäume, lange Flügel, kurzer Schwanz, helle Beine */
const D = [80, 80, 46], S = [142, 150, 44], GE = [220, 198, 52], GR = [112, 118, 42], W = [230, 232, 224];
module.exports = {
  id: "waldlaubsaenger", name: "Waldlaubsänger", laenge_cm: 12,
  gestalt: { nacken: 0, rumpf: [1.17, .74, .79], haltung: 5, kopf: .84, hals: [.4, .28], ruecken: .4, kehle: 0, scheitel: .02, stirn: .02, bein: 1.05, beindicke: .7, woelbung: -.2 },
  schwanz: { l: 1.14, b: .88, winkel: -46, kerbe: .2 }, fluegel: { l: 1.24, spitz: .35, hoch: .4, fall: -.12, g: 1.15 },
  schnabel: { l: .74, h: .8, b: .85, oben: [96, 72, 52], unten: [212, 156, 100], spitze: [86, 64, 48], spitzeab: .75 },
  auge: { r: 1.05, iris: [34, 22, 14], ring: [116, 104, 50], lid: [186, 176, 80] }, beinfarbe: [160, 126, 92], krallen: [116, 88, 64],
  farben: { ruecken: GR, buerzel: [132, 140, 46], oberschwanz: [110, 112, 50], bauch: W, brust: W, flanke: [218, 220, 210], steiss: [232, 234, 224], hose: [196, 194, 160], halsseite: [160, 154, 52], nacken: GR, kopf: [130, 130, 44], scheitel: [112, 112, 40], stirn: [132, 128, 42], kehle: [224, 206, 80], wange: [188, 172, 56], ohr: [142, 136, 46], kinn: GE },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .6 }, arm: { c: [90, 92, 46], aussen: S, aussenstark: .85 }, schirm: { c: [80, 82, 44], saum: [170, 178, 92], saumbreit: .3 }, handdecken: { c: [96, 102, 42] }, daumen: { c: [92, 96, 42] }, grosse: { c: [84, 88, 40], saum: [140, 148, 46], saumbreit: .3 }, mittlere: { c: [100, 108, 40] }, kleine: { c: [112, 120, 42] }, unter: { c: [220, 216, 172] } },
  schwanzfedern: { alle: { c: [68, 66, 44], aussen: [132, 138, 46], aussenstark: .55 } },
  extra(o) { if (o.x < -.6) o.misch([132, 140, 46], o.auf(2.75, 3.05, o.y) * o.auf(-.6, -1.0, o.x) * o.auf(-.9, -.65, o.n[1])); /* Seite über der Flügelspitze wie der Bürzel, sonst blitzt der helle Steiß durch */
    const { dx, dy, auf } = o, vorn = auf(-1.35, -1.05, dx) * auf(.98, .8, dx);
    /* Kehle und Oberbrust gelb, unten scharf begrenzt */
    const h = o.y + .22 * (o.x - 1.8) + .12 * (o.zufall - .5), g = auf(3.70, 3.90, h) * auf(.55, .95, o.x) * auf(.02, -.12, dy) * (o.unten > .3 || o.Z.kopf > .5 || o.Z.kehle > .3 ? 1 : 0);
    o.misch(GE, g);
    /* Ohrdecken olivgelb, Kehle darunter rein gelb */
    o.misch([138, 134, 44], .7 * auf(1.15, .7, Math.hypot((dx + .55) / .6, (dy + .22) / .3)));
    o.misch([68, 64, 26], .9 * auf(.125, .06, Math.abs(dy + .01 + .05 * auf(0, -1, dx))) * vorn);
    o.misch([238, 212, 48], auf(.15, .08, Math.abs(dy - .29 + .02 * dx + .12 * auf(-.4, -1.2, dx))) * vorn);
    const r = Math.hypot(dx, dy); o.misch([226, 204, 70], auf(.34, .28, r) * auf(.19, .23, r) * auf(-.04, -.12, dy)); },
  wesen: { lied: "ammer", schlag: 19, gewichte: { singen: 3 } }
};
