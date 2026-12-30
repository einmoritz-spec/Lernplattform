/* Zaunkönig: die Vorlage des Baukastens. Er allein hat gebänderte Schwingen (band: 1). */
const bd = (c, x = {}) => ({ c, band: 1, ...x });
module.exports = {
  id: "zaunkoenig", name: "Zaunkönig", laenge_cm: 9.5, sparen: 1.35, farbtreue: 0,
  gestalt: { ruecken: 0, kehle: 0 }, schwanz: { winkel: 0 },
  schnabel: { oben: [52, 38, 32], unten: [196, 160, 126], rand: [146, 112, 84], spitze: [98, 72, 56] },
  auge: { iris: [42, 30, 22], ring: [48, 42, 38] },
  farben: {
    ruecken: [98, 74, 55], buerzel: [106, 75, 53], oberschwanz: [108, 76, 52], bauch: [122, 104, 87], brust: [150, 131, 110], flanke: [112, 95, 78], steiss: [120, 94, 72], hose: [112, 92, 74], nacken: [96, 75, 58],
    halsseite: [120, 100, 80], kopf: [112, 93, 75], kehle: [176, 158, 136], scheitel: [88, 68, 53], stirn: [98, 78, 61], ueberauge: [186, 171, 148], augenstrich: [76, 58, 45], ring: [150, 131, 109]
  },
  muster: { ruecken: { art: "baender", staerke: .34, freq: 2.6 }, bauch: { art: "baender", staerke: .55, freq: 2 }, brust: { art: "baender", staerke: .16, freq: 2 }, flanke: { art: "baender", staerke: .95, freq: 2 }, steiss: { art: "baender", staerke: 1, freq: 2, fleck: .35 }, oberschwanz: { art: "baender", staerke: .85, fleck: 0 }, kopf: { art: "baender", staerke: .35 }, kehle: false, ueberauge: false },
  schwinge: { hand: bd([116, 82, 58]), arm: bd([108, 78, 57]), schirm: bd([106, 78, 58]), handdecken: bd([96, 74, 57]), daumen: bd([150, 118, 84]), grosse: bd([110, 79, 58]), mittlere: bd([108, 79, 59]), kleine: bd([104, 76, 55]), unter: bd([142, 122, 101]) },
  schwanzfedern: { alle: bd([120, 82, 55]) },
  extra(o) { if (o.Z.kopf > .5 && o.Z.scheitel < .4 && o.Z.kehle < .4 && o.Z.ueberauge < .3 && o.Z.ring < .3) { const s = o.auf(.40, .66, o.rauschen(22) * .45 + o.zufall * .55); o.misch(s > .5 ? [142, 123, 102] : [96, 78, 62], .75 * o.Z.kopf); } },
  wesen: { lied: "triller", hang: 1, schwanz: 1, schlag: 21, gewichte: { knicksen: 4, singen: 1.6, warnen: .6 } }
};
