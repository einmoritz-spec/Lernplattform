/* Maße und Farben am Foto geschätzt, relativ zum Zaunkönig, siehe LIES_MICH.md */
module.exports = {
  id: "eichelhaeher",
  name: "Eichelhäher",
  laenge_cm: 34,
  gestalt: { rumpf: [1.08, 1, .98], haltung: 28, kopf: 1.02, hals: [.1, .2], scheitel: .12, stirn: .1, haube: .25, bein: .95, beindicke: 1.15 },
  schwanz: { l: 1.6, b: 1.25, winkel: -55, kerbe: 0, stufe: .08, spiess: 0 },
  fluegel: { l: 1.2, spitz: 0 },
  schnabel: { l: .85, h: 1.5, b: 1.2, kegel: .15, bogen: .3, haken: .15, kreuz: 0, oben: [42, 40, 42], unten: [50, 47, 48] },
  auge: { r: .85, iris: [166, 196, 218], ring: [120, 96, 86] },
  beinfarbe: [140, 112, 98],
  farben: { ruecken: [158, 122, 110], schulter: [152, 118, 108], buerzel: [238, 236, 230], oberschwanz: [238, 236, 230], brust: [180, 138, 118], bauch: [192, 156, 136], flanke: [180, 134, 112], steiss: [240, 236, 228], kehle: [226, 214, 202], kinn: [232, 222, 212], halsseite: [174, 124, 104], nacken: [172, 120, 100], scheitel: [196, 172, 156], stirn: [222, 212, 202], zuegel: [196, 176, 162], ueberauge: [176, 132, 114], augenstrich: [176, 132, 114], ohr: [176, 126, 106], wange: [178, 130, 110], bart: [22, 21, 23] },
  muster: { scheitel: { art: "strich", farbe: [34, 30, 32], staerke: .9 }, stirn: { art: "strich", farbe: [34, 30, 32], staerke: .9 } },
  schwinge: { hand: { c: [46, 44, 48], aussen: [196, 196, 196] }, arm: { c: [24, 24, 27], basis: [238, 236, 230] }, schirm: { c: [26, 24, 27], basis: [110, 52, 34] }, handdecken: { c: [70, 146, 206], baender: { farben: [[24, 28, 40], [224, 234, 240]], n: 11 } }, daumen: { c: [70, 146, 206], baender: { farben: [[24, 28, 40], [224, 234, 240]], n: 9 } }, grosse: { c: [34, 32, 36] }, mittlere: { c: [158, 112, 94] }, kleine: { c: [164, 106, 84] }, unter: { c: [150, 132, 122] } },
  schwanzfedern: { innen: { c: [28, 27, 30] }, aussen: { c: [34, 32, 35] } },
  wesen: { gang: "huepfen", schlag: 7, wippen: .3, gewichte: {} },
  feder: .78,
};
