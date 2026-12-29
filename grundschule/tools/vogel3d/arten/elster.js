/* Elster: Maße und Farben am Foto geschätzt */
module.exports = {
  id: "elster",
  name: "Elster",
  laenge_cm: 46,
  gestalt: { rumpf: [1.1, .92, .92], haltung: 22, kopf: .8, hals: [.2, .1], scheitel: 0, stirn: 0, haube: 0, bein: 1.2, beindicke: 1.2, borsten: .5, nacken: .5 },
  schwanz: { l: 2.75, b: 1.05, winkel: -35, kerbe: 0, stufe: 2, spiess: 0 },
  fluegel: { l: 1.1, spitz: 0, g: 1.15 },
  schnabel: { l: 1.3, h: 2, b: 1.2, kegel: .2, bogen: .2, haken: .12, kreuz: 0, oben: [38, 38, 41], unten: [34, 34, 37] },
  auge: { r: .88, iris: [42, 28, 20], ring: [24, 24, 27] },
  beinfarbe: [32, 32, 34],
  farben: { ruecken: [30, 31, 38], schulter: [238, 236, 230], buerzel: [90, 90, 94], oberschwanz: [26, 26, 30], brust: [27, 27, 33], bauch: [238, 236, 230], flanke: [238, 236, 230], steiss: [25, 25, 28], kehle: [26, 26, 30], kinn: [26, 26, 30], halsseite: [26, 26, 30], nacken: [26, 26, 30], scheitel: [28, 29, 36], stirn: [26, 26, 30], zuegel: [26, 26, 30], ueberauge: [26, 26, 30], augenstrich: [26, 26, 30], ohr: [26, 26, 30], wange: [26, 26, 30], bart: [26, 26, 30], kopf: [26, 26, 30] },
  muster: {  },
  schwinge: { hand: { c: [30, 34, 44], schiller: .48, basis: [238, 236, 230], basislang: .7 }, arm: { c: [34, 62, 112], saum: [52, 104, 150], schiller: .48, saumbreit: .22 }, schirm: { c: [34, 60, 112], saum: [44, 46, 58], schiller: .48, saumbreit: .22 }, handdecken: { c: [28, 48, 66], schiller: .48 }, daumen: { c: [28, 29, 36] }, grosse: { c: [36, 66, 112], saum: [50, 96, 140], schiller: .48, saumbreit: .22 }, mittlere: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .48, saumbreit: .22 }, kleine: { c: [28, 29, 36], saum: [44, 46, 58], schiller: .48, saumbreit: .22 }, unter: { c: [28, 29, 36] } },
  schwanzfedern: { alle: { c: [30, 58, 54] }, aussen: { c: [36, 58, 84] } },
  wesen: { gang: "huepfen", schlag: 8, wippen: .5, gewichte: {  } },
  feder: .7,
  schiller: { ueberall: .06, a: [36, 110, 130], b: [54, 83, 143], schwanzA: [40, 130, 96], schwanzB: [60, 70, 150] },
};
