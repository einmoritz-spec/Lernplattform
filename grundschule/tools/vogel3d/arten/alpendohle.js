/* Alpendohle: ganz schwarz, kleiner runder Kopf, kurzer leicht gebogener gelber Schnabel, rote Beine, langer Schwanz, der im Sitzen die Flügelspitzen überragt */
const R = require("./rabenkraehe.js"), S = [30, 30, 36], D = [36, 36, 43];
module.exports = {
  ...R, id: "alpendohle", name: "Alpendohle", laenge_cm: 38,
  gestalt: { woelbung: -.3, ...R.gestalt, ruecken: .3, kehle: .1, rumpf: [1.22, .78, .82], haltung: 11, kopf: .73, hals: [.75, .75], scheitel: .05, stirn: .08, nacken: 0, bein: 1.12, beindicke: 1.15, borsten: 0 },
  schwanz: { l: 1.62, b: 1.25, winkel: -53, stufe: .16 }, fluegel: { l: 1.4, spitz: .3, g: 1.46, hoch: .46, fall: -.13, breit: .74 },
  schnabel: { l: 1.12, h: 1.35, b: 1.05, kegel: .2, bogen: .38, haken: .05, oben: [240, 200, 52], unten: [236, 192, 48], spitze: [214, 170, 48], spitzeab: .85 },
  auge: { r: 1.0, iris: [58, 34, 22], ring: [28, 28, 32] }, beinfarbe: [176, 62, 42], krallen: [34, 28, 28],
  muster: {},
  farben: { ruecken: S, schulter: S, buerzel: S, oberschwanz: S, bauch: D, brust: D, flanke: D, steiss: S, hose: D, halsseite: D, nacken: S, kopf: S, scheitel: S, stirn: S, zuegel: S, wange: S, kehle: S, kinn: S },
  schiller: { ueberall: .04, a: [50, 60, 96], b: [58, 54, 92] }, extra: null,
  wesen: { gang: "laufen", schlag: 4.6, flugschwanz: -.08, gleiten: .6, wippen: .1, schwanz: .3, ruf: 3, gewichte: { picken: 3 } }
};
