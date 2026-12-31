/* Kolkrabe: riesig, mächtiger hoher Schnabel mit Borsten, flache Stirn, struppiger Kehlbart, langer keilförmiger Schwanz */
const R = require("./rabenkraehe.js");
module.exports = {
  ...R, id: "kolkrabe", name: "Kolkrabe", laenge_cm: 62,
  gestalt: { woelbung: -.3, ruecken: .3, ...R.gestalt, kehle: .25, rumpf: [1.3, .8, .84], kopf: .77, hals: [.88, .68], scheitel: -.05, stirn: -.05, nacken: 0, beindicke: 1.9, borsten: 0, haltung: 9 },
  schwanz: { l: 1.7, b: 1.25, winkel: -55, stufe: 1.15 }, fluegel: { l: 1.36, spitz: .34, g: 1.48, hoch: .47, fall: -.13, breit: .72 },
  schnabel: { l: 2.25, h: 3.6, b: 2, kegel: .22, bogen: .3, haken: .22, oben: [10, 10, 12], unten: [20, 20, 23] },
  auge: { ...R.auge, r: .8 },
  muster: { kehle: { art: "strich", farbe: [50, 52, 68], staerke: .9, abstand: .1, gross: 3.2 }, kinn: null, brust: { art: "strich", farbe: [50, 52, 66], staerke: .55, abstand: .24, gross: 1.7 } },
  schiller: { ueberall: .11, a: [56, 70, 130], b: [92, 60, 138] },
  wesen: { gang: "laufen", schlag: 3.8, flugschwanz: -.1, gleiten: .55, wippen: 0, schwanz: .25, ruf: 3, gewichte: { picken: 2.4 } }
};
