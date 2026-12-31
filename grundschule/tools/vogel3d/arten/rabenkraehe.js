/* Rabenkrähe: ganz schwarz mit leisem Blauglanz, gestreckt, kräftiger dunkler Schnabel mit gebogenem First, etwa so lang wie der Kopf */
const K = [40, 40, 47], KOPF = [38, 39, 47], F = { c: [38, 40, 52], saum: [62, 66, 82], saumbreit: .2, schiller: .12 }, H = { c: [34, 35, 44], schiller: .08 };
module.exports = {
  id: "rabenkraehe", name: "Rabenkrähe", laenge_cm: 47,
  gestalt: { woelbung: -.3, ruecken: .3, kehle: .05, rumpf: [1.27, .77, .8], haltung: 10, kopf: .76, hals: [.76, .68], scheitel: .05, stirn: .1, bein: 1.05, beindicke: 1.6, borsten: 0, nacken: 0 },
  schwanz: { l: 1.45, b: 1.25, winkel: -54, stufe: .24 }, fluegel: { l: 1.26, spitz: .3, g: 1.46, hoch: .47, fall: -.13, breit: .72 },
  schnabel: { l: 2, h: 2.9, b: 1.6, kegel: .2, bogen: .27, haken: .14, oben: [14, 14, 16], unten: [22, 22, 25] },
  auge: { r: 1, iris: [50, 32, 22], ring: [34, 34, 38] }, beinfarbe: [38, 38, 41],
  farben: { ruecken: [40, 42, 54], schulter: [42, 44, 57], buerzel: K, oberschwanz: K, bauch: [38, 38, 43], brust: [40, 41, 50], flanke: K, steiss: [36, 36, 40], hose: [36, 36, 40], halsseite: [40, 41, 50], nacken: [42, 43, 54], kopf: KOPF, scheitel: [38, 40, 54], stirn: KOPF, kehle: K, wange: KOPF, ohr: KOPF, zuegel: [34, 34, 39], kinn: K },
  muster: { brust: { art: "strich", farbe: [58, 60, 76], staerke: .2, abstand: .2, gross: 1.1 } },
  schwinge: { hand: H, arm: F, schirm: F, handdecken: H, daumen: H, grosse: F, mittlere: F, kleine: F, unter: { c: [54, 54, 62], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [104, 105, 114] } } },
  schwanzfedern: { alle: { c: [35, 37, 48] }, aussen: { c: [32, 34, 43] } },
  feder: .95, schiller: { ueberall: .07, a: [56, 70, 128], b: [76, 66, 130] },
  wesen: { gang: "laufen", schlag: 4.5, flugschwanz: -.1, gleiten: .3, wippen: 0, schwanz: .3, ruf: 4, gewichte: { picken: 3 } }
};
