/* Mönchsgrasmücke: scharf begrenzte Kappe bis zum oberen Augenrand (Männchen schwarz, Weibchen rotbraun), sonst grau, kräftigerer Schnabel, bleigraue Beine */
const D = [74, 70, 58], S = [110, 102, 84];
const kappe = (c, lid, bu) => o => { if (o.x < -.6) o.misch(bu, o.auf(2.75, 3.05, o.y) * o.auf(-.6, -1.0, o.x) * o.auf(-.9, -.65, o.n[1])); /* Seite über der Flügelspitze wie der Bürzel, sonst blitzt der helle Steiß durch */ const { dx, dy, auf } = o;
  /* Unterkante: über dem Auge gerade, hinten leicht ansteigend bis in den Nacken */
  const kante = .15 - .03 * auf(.2, .7, dx) + .10 * auf(-.5, -1.25, dx), k = auf(kante - .025, kante + .025, dy + .03 * (o.zufall - .5)) * auf(-1.50, -1.30, dx);
  o.misch(c, k);
  const r = Math.hypot(dx, dy); o.misch(lid, .9 * auf(.33, .28, r) * auf(.19, .23, r) * auf(-.06, -.14, dy)); };
module.exports = {
  id: "moenchsgrasmuecke", name: "Mönchsgrasmücke", laenge_cm: 14,
  gestalt: { nacken: 0, rumpf: [1.18, .76, .8], haltung: 7, kopf: .85, hals: [.42, .3], ruecken: .4, kehle: 0, scheitel: .04, stirn: .03, bein: 1.04, beindicke: .85, woelbung: -.2 },
  schwanz: { l: 1.35, b: .95, winkel: -48, kerbe: .05 }, fluegel: { l: 1.18, spitz: .15, hoch: .45, fall: -.12, g: 1.2 },
  schnabel: { l: .82, h: 1.08, b: 1.05, kegel: .08, oben: [70, 68, 68], unten: [134, 134, 136], spitze: [52, 50, 52], spitzeab: .65 },
  auge: { r: 1.05, iris: [52, 24, 16], ring: [86, 80, 76], lid: [150, 150, 146] }, beinfarbe: [96, 102, 110], krallen: [62, 62, 66],
  farben: { ruecken: [96, 94, 80], buerzel: [102, 101, 90], oberschwanz: [92, 91, 82], bauch: [204, 205, 201], brust: [156, 159, 160], flanke: [138, 138, 130], steiss: [212, 212, 204], hose: [150, 148, 138], halsseite: [126, 129, 130], nacken: [114, 114, 108], kopf: [124, 128, 130], scheitel: [122, 126, 128], stirn: [118, 122, 124], kehle: [164, 167, 167], wange: [128, 132, 134], ohr: [118, 121, 122], zuegel: [96, 98, 100], kinn: [168, 171, 171] },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .55 }, arm: { c: D, aussen: S, aussenstark: .65 }, schirm: { c: [88, 84, 72], saum: [126, 118, 100], saumbreit: .25 }, handdecken: { c: [92, 88, 74] }, daumen: { c: [88, 84, 70] }, grosse: { c: [90, 86, 74], saum: [116, 110, 96], saumbreit: .25 }, mittlere: { c: [102, 99, 86] }, kleine: { c: [108, 106, 93] }, unter: { c: [200, 196, 184] } },
  schwanzfedern: { alle: { c: [72, 70, 66], aussen: [100, 98, 90], aussenstark: .5 }, aussen: { c: [78, 76, 72], spitze: [150, 150, 144], spitzelang: .12 } },
  extra: kappe([28, 28, 32], [200, 200, 196], [102, 101, 90]),
  wesen: { lied: "floete", schlag: 17, gewichte: { singen: 2.5 } },
  kleider: { w: { farben: { ruecken: [112, 96, 70], buerzel: [116, 100, 72], oberschwanz: [104, 90, 66], bauch: [190, 178, 154], brust: [162, 146, 118], flanke: [156, 134, 100], steiss: [204, 192, 166], hose: [144, 126, 98], halsseite: [144, 132, 110], nacken: [126, 112, 88], kopf: [146, 136, 116], scheitel: [140, 128, 104], stirn: [140, 128, 104], kehle: [178, 170, 152], wange: [150, 140, 120], ohr: [138, 126, 104], zuegel: [120, 108, 90], kinn: [182, 174, 156] },
    schwinge: { hand: { c: [78, 66, 50], aussen: [122, 102, 72] }, arm: { c: [80, 68, 50], aussen: [124, 104, 74] }, schirm: { c: [92, 78, 58], saum: [132, 112, 80] }, grosse: { c: [94, 80, 58], saum: [122, 104, 76] }, mittlere: { c: [106, 92, 66] }, kleine: { c: [112, 97, 70] } },
    extra: kappe([128, 78, 48], [196, 186, 166], [116, 100, 72]) } }
};
