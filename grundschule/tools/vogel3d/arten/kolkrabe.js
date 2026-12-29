/* Kolkrabe: Maße und Farben am Foto geschätzt */
module.exports = {
  id: "kolkrabe",
  name: "Kolkrabe",
  laenge_cm: 61,
  gestalt: { rumpf: [1.18, .95, .92], haltung: 25, kopf: .98, hals: [.3, .25], scheitel: -.2, stirn: -.2, haube: 0, bein: 1, beindicke: 1.5, borsten: 1 },
  schwanz: { l: 1.6, b: 1.35, winkel: -55, kerbe: 0, stufe: 1.1, spiess: 0 },
  fluegel: { l: 1.7, spitz: .4 },
  schnabel: { l: 1.3, h: 2.4, b: 1.6, kegel: .2, bogen: .5, haken: .3, kreuz: 0, oben: [38, 38, 41], unten: [34, 34, 37] },
  auge: { r: .64, iris: [42, 28, 20], ring: [24, 24, 27] },
  beinfarbe: [32, 32, 34],
  farben: { ruecken: [30, 31, 38], schulter: [31, 32, 40], buerzel: [26, 26, 30], oberschwanz: [26, 26, 30], brust: [27, 27, 33], bauch: [26, 26, 28], flanke: [26, 26, 30], steiss: [25, 25, 27], kehle: [26, 26, 30], kinn: [26, 26, 30], halsseite: [26, 26, 30], nacken: [26, 26, 30], scheitel: [28, 29, 36], stirn: [26, 26, 30], zuegel: [26, 26, 30], ueberauge: [26, 26, 30], augenstrich: [26, 26, 30], ohr: [26, 26, 30], wange: [26, 26, 30], bart: [26, 26, 30], kopf: [26, 26, 30] },
  muster: {  },
  schwinge: { hand: { c: [28, 29, 36], schiller: .4 }, arm: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .4, saumbreit: .22 }, schirm: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .4, saumbreit: .22 }, handdecken: { c: [28, 29, 36], schiller: .4 }, daumen: { c: [28, 29, 36] }, grosse: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .4, saumbreit: .22 }, mittlere: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .4, saumbreit: .22 }, kleine: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .4, saumbreit: .22 }, unter: { c: [28, 29, 36] } },
  schwanzfedern: { alle: { c: [27, 28, 35] }, aussen: { c: [26, 27, 33] } },
  wesen: { gang: "laufen", schlag: 5, wippen: 0, gewichte: {  } },
  feder: .55,
  schiller: { ueberall: .5, a: [70, 74, 140], b: [105, 56, 154] },
};
