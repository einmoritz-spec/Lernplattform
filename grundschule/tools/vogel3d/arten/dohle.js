/* Dohle: klein und kompakt, kurzer Schnabel, silbergraues Nackenband, schwarze Kappe und Gesicht, weißblaue Iris mit dunkler Pupille */
const R = require("./rabenkraehe.js"), D = [62, 64, 73], S = [28, 29, 36];
module.exports = {
  ...R, id: "dohle", name: "Dohle", laenge_cm: 33,
  gestalt: { ruecken: 1, kehle: .7, ...R.gestalt, rumpf: [1.18, .83, .85], haltung: 23, kopf: .8, hals: [.42, .45], scheitel: .02, stirn: .06, nacken: 0 },
  schwanz: { l: 1.28, b: 1.2, winkel: -50, stufe: .1 }, fluegel: { l: 1.3, spitz: .12, g: 1.3, hoch: .6, fall: -.1 },
  schnabel: { l: 1.05, h: 2.3, b: 1.55, kegel: .25, bogen: .2, haken: .05, oben: [14, 14, 16], unten: [22, 22, 25] },
  auge: { r: 1.2, iris: [222, 232, 240], ring: [30, 30, 34] },
  muster: {},
  farben: { ruecken: [52, 54, 64], schulter: [50, 52, 62], buerzel: [48, 50, 58], oberschwanz: [40, 42, 50], bauch: D, brust: D, flanke: D, steiss: [48, 49, 57], hose: [46, 47, 54], halsseite: [94, 98, 108], nacken: [104, 108, 120], kopf: [44, 45, 52], scheitel: S, stirn: S, zuegel: S, wange: S, kehle: S, kinn: S },
  schiller: { ueberall: .05, scheitel: .22, a: [56, 70, 128], b: [76, 66, 130] },
  extra(o) { o.misch(D, Math.max(o.Z.kehle, o.Z.kinn) * o.auf(-.55, -.85, o.dy)); /* silbernes Band um Nacken und Halsseiten, nach oben scharf von der Kappe getrennt */
    const hinten = o.auf(-.25, -.7, o.dx + .12 * o.dy) * o.auf(-1.95, -1.3, o.dx - .35 * o.dy) * o.auf(.42, .2, o.dy + .12 * o.dx) * o.auf(-1.5, -.95, o.dy);
    if (hinten > 0) { const g = 30 * (o.rauschen(8) - .5) + 16 * (o.zufall - .5); o.misch([122 + g, 127 + g, 140 + g], hinten); o.schiller = 0; } },
  wesen: { gang: "laufen", schlag: 6.5, flugschwanz: -.1, gleiten: .25, wippen: 0, schwanz: .3, ruf: 5, gewichte: { knicksen: 0, picken: 3 } }
};
