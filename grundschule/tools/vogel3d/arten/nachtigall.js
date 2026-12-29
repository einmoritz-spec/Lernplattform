/* Nachtigall: schlichtes Braun, rostroter Schwanz, helle Kehle, großes Auge mit hellem Ring, lange Beine */
module.exports = {
  id: "nachtigall", name: "Nachtigall", laenge_cm: 16.5,
  gestalt: { rumpf: [1.0, .85, .87], haltung: 24, kopf: .84, hals: [.25, .30], ruecken: .55, kehle: .8, scheitel: 0, stirn: 0, bein: 1.2, beindicke: .85 },
  schwanz: { l: 1.5, b: 1.05, winkel: -44, stufe: .15 },
  fluegel: { l: 1.0, spitz: .35, g: 1.22, hoch: .5, fall: .03 },
  schnabel: { l: .95, h: 1.05, b: 1.05, bogen: .05, oben: [84, 66, 54], unten: [198, 162, 128] },
  auge: { r: 1.05, iris: [38, 24, 16], ring: [226, 214, 192] }, beinfarbe: [182, 140, 116],
  farben: { ruecken: [140, 98, 66], schulter: [138, 97, 66], buerzel: [152, 98, 62], oberschwanz: [160, 92, 54], brust: [196, 178, 154], bauch: [226, 218, 204], flanke: [198, 178, 152], steiss: [222, 198, 164], kehle: [222, 214, 200], kinn: [224, 217, 204], halsseite: [172, 146, 118], nacken: [140, 100, 69], scheitel: [136, 96, 66], stirn: [140, 101, 71], zuegel: [156, 128, 100], ueberauge: [160, 128, 98], augenstrich: [136, 104, 77], ohr: [148, 114, 84], wange: [174, 148, 121], bart: [180, 158, 132] },
  schwinge: { hand: { c: [112, 82, 59], saum: [156, 112, 74] }, arm: { c: [124, 88, 62], saum: [152, 107, 70] }, schirm: { c: [130, 92, 63] }, handdecken: { c: [118, 84, 60] }, daumen: { c: [116, 84, 60] }, grosse: { c: [132, 93, 64] }, mittlere: { c: [134, 95, 65] }, kleine: { c: [137, 97, 66] }, unter: { c: [204, 180, 150] } },
  schwanzfedern: { innen: { c: [158, 84, 48] }, aussen: { c: [170, 92, 52] } },
  wesen: { gang: "huepfen", schlag: 12, wippen: .35, gewichte: { singen: 5, knicksen: 1.6, picken: 2 } },
};
