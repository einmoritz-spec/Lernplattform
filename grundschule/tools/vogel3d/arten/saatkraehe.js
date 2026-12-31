/* Saatkrähe: nackte helle Haut am Schnabelgrund, steile Stirn, höchster Punkt über dem Auge, spitzer grauer Schnabel, struppige Hosen, violetter Glanz */
const R = require("./rabenkraehe.js"), H = [142, 132, 126], violett = o => ({ ...o, saum: o.saum && [62, 58, 84], schiller: .14 });
module.exports = {
  ...R, id: "saatkraehe", name: "Saatkrähe", laenge_cm: 45,
  gestalt: { woelbung: -.3, ruecken: .3, ...R.gestalt, kehle: 0, rumpf: [1.25, .78, .81], kopf: .75, scheitel: .3, stirn: .25, borsten: 0, haltung: 9, hals: [.75, .72] },
  schwanz: { ...R.schwanz, stufe: .45 },
  schnabel: { l: 2.05, h: 2.2, b: 1.45, kegel: .2, bogen: .06, haken: 0, oben: [102, 97, 98], unten: [118, 110, 106], spitze: [46, 44, 50], spitzeab: .62 },
  kahl: { r: .43, c: [172, 160, 152] },
  farben: { ...R.farben, kopf: [38, 38, 48], scheitel: [40, 39, 55], nacken: [42, 40, 54], halsseite: [40, 39, 50], brust: [40, 39, 50], hose: [42, 40, 46] },
  muster: { brust: R.muster.brust, hose: { art: "strich", farbe: [44, 42, 52], staerke: .9, abstand: .11, gross: 1.15 }, bauch: { art: "strich", farbe: [48, 46, 58], staerke: .4, abstand: .24, gross: 1.1 } },
  schwinge: Object.fromEntries(Object.entries(R.schwinge).map(([k, v]) => [k, k === "unter" ? v : violett(v)])),
  schiller: { ueberall: .09, a: [80, 62, 138], b: [110, 60, 132] },
  extra(o) { /* die kahle Stelle reicht über Zügel und Kinn, mit unscharfem Federrand */
    const d = Math.hypot((o.dx - .82) / .5, (o.dy + .22) / .42) - 1 + (o.rauschen(7) - .5) * .5;
    if (o.dx > .25) { const w = o.auf(.1, -.15, d); o.misch([H[0] + 16 * (o.zufall - .5), H[1] + 16 * (o.zufall - .5), H[2]], w); if (w > .3) o.schiller = 0; } }
};
