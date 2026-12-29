/* Ohrenlerche: Maße und Farben am Foto geschätzt */
module.exports = {
  id: "ohrenlerche",
  name: "Ohrenlerche",
  laenge_cm: 17,
  gestalt: { rumpf: [1.14, .94, .95], haltung: 20, kopf: .92, hals: [.1, .15], scheitel: -.05, stirn: .05, haube: 0, bein: .88, beindicke: .95, kralle: 1.9 },
  schwanz: { l: 1.5, b: 1.1, winkel: -50, kerbe: .12, stufe: 0, spiess: 0 },
  fluegel: { l: 1.5, spitz: .25 },
  schnabel: { l: .7, h: 1.15, b: 1, kegel: .3, bogen: .1, haken: 0, kreuz: 0, oben: [72, 72, 78], unten: [132, 134, 142] },
  auge: { r: .82, iris: [38, 26, 20], ring: [36, 30, 24] },
  beinfarbe: [36, 32, 32],
  farben: { ruecken: [146, 116, 92], schulter: [150, 120, 97], buerzel: [166, 126, 104], oberschwanz: [160, 120, 98], brust: [204, 184, 162], bauch: [244, 240, 232], flanke: [190, 150, 124], steiss: [244, 240, 232], kehle: [240, 216, 92], kinn: [242, 220, 100], halsseite: [178, 146, 124], nacken: [168, 132, 112], scheitel: [136, 112, 86], stirn: [240, 218, 104], zuegel: [26, 23, 22], ueberauge: [240, 220, 112], augenstrich: [232, 208, 96], ohr: [226, 202, 100], wange: [26, 23, 22], bart: [26, 23, 22], kopf: [226, 202, 100] },
  muster: { ruecken: { art: "strich", farbe: [90, 67, 50], staerke: .7 }, schulter: { art: "strich", farbe: [88, 66, 50], staerke: .6 }, scheitel: { art: "strich", farbe: [60, 46, 36], staerke: .6 }, flanke: { art: "strich", farbe: [140, 104, 84], staerke: .4 } },
  schwinge: { hand: { c: [72, 60, 52], saum: [206, 190, 168], saumbreit: .22 }, arm: { c: [92, 74, 61], saum: [186, 156, 130], saumbreit: .22 }, schirm: { c: [90, 70, 56], saum: [200, 170, 140], saumbreit: .22 }, handdecken: { c: [88, 70, 58], saum: [176, 146, 122], saumbreit: .22 }, daumen: { c: [90, 72, 60], saum: [180, 152, 128], saumbreit: .22 }, grosse: { c: [104, 81, 65], saum: [214, 190, 164], saumbreit: .22 }, mittlere: { c: [108, 82, 65], saum: [218, 194, 168], saumbreit: .22 }, kleine: { c: [158, 122, 101], saum: [180, 146, 122], saumbreit: .22 }, unter: { c: [212, 202, 190], saum: [224, 214, 202], saumbreit: .22 } },
  schwanzfedern: { alle: { c: [128, 98, 78], saum: [176, 142, 116] }, aussen: { c: [28, 25, 25], saum: [226, 218, 206] } },
  wesen: { gang: "laufen", schlag: 11, wippen: 0, gewichte: {  } },
  feder: 1,
};
