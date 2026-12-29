/* Dohle: Maße und Farben am Foto geschätzt */
module.exports = {
  id: "dohle",
  name: "Dohle",
  laenge_cm: 34,
  gestalt: { rumpf: [1.05, .98, .96], haltung: 30, kopf: .98, hals: [.15, .25], scheitel: .05, stirn: .1, haube: 0, bein: 1, beindicke: 1.5, borsten: 1 },
  schwanz: { l: 1.3, b: 1.35, winkel: -55, kerbe: 0, stufe: .1, spiess: 0 },
  fluegel: { l: 1.45, spitz: .3 },
  schnabel: { l: .72, h: 1.35, b: 1.1, kegel: .2, bogen: .2, haken: 0, kreuz: 0, oben: [38, 38, 41], unten: [34, 34, 37] },
  auge: { r: .82, iris: [214, 222, 226], ring: [24, 24, 27] },
  beinfarbe: [32, 32, 34],
  farben: { ruecken: [44, 45, 51], schulter: [42, 43, 50], buerzel: [26, 26, 30], oberschwanz: [26, 26, 30], brust: [62, 63, 69], bauch: [66, 66, 71], flanke: [62, 63, 69], steiss: [50, 50, 55], kehle: [36, 36, 41], kinn: [30, 30, 34], halsseite: [140, 142, 148], nacken: [128, 131, 138], scheitel: [28, 29, 38], stirn: [26, 27, 34], zuegel: [26, 26, 30], ueberauge: [26, 26, 30], augenstrich: [26, 26, 30], ohr: [110, 112, 119], wange: [52, 53, 58], bart: [26, 26, 30], kopf: [110, 112, 119] },
  muster: {  },
  schwinge: { hand: { c: [28, 29, 36], schiller: .32000000000000006 }, arm: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .32000000000000006, saumbreit: .22 }, schirm: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .32000000000000006, saumbreit: .22 }, handdecken: { c: [28, 29, 36], schiller: .32000000000000006 }, daumen: { c: [28, 29, 36] }, grosse: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .32000000000000006, saumbreit: .22 }, mittlere: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .32000000000000006, saumbreit: .22 }, kleine: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .32000000000000006, saumbreit: .22 }, unter: { c: [28, 29, 36] } },
  schwanzfedern: { alle: { c: [27, 28, 35] }, aussen: { c: [26, 27, 33] } },
  wesen: { gang: "laufen", schlag: 6.5, wippen: 0, gewichte: {  } },
  feder: .7,
  schiller: { ueberall: .4, a: [60, 72, 135], b: [90, 54, 149] },
};
