/* Rotdrossel: kleinste Drossel, breiter heller Überaugenstreif, rostrote Flanken und Unterflügel, gestrichelte Brust */
module.exports = {
  id: "rotdrossel", name: "Rotdrossel", laenge_cm: 21,
  gestalt: { rumpf: [1.05, .87, .87], haltung: 26, kopf: .76, hals: [.35, .40], ruecken: .55, kehle: .8, scheitel: 0, stirn: 0, bein: 1.0, beindicke: .82 },
  schwanz: { l: 1.25, b: 1.0, winkel: -56 },
  fluegel: { l: 1.05, spitz: .55, g: 1.32, hoch: .6, fall: .05 },
  schnabel: { l: .96, h: 1.08, b: 1.05, bogen: .10, oben: [66, 54, 44], unten: [196, 162, 84] },
  auge: { r: .90, iris: [34, 22, 14], ring: [210, 190, 156] }, beinfarbe: [198, 148, 116],
  farben: { ruecken: [102, 82, 62], schulter: [102, 82, 62], buerzel: [106, 87, 67], oberschwanz: [100, 81, 62], brust: [236, 224, 198], bauch: [243, 240, 232], flanke: [170, 78, 44], steiss: [242, 239, 231], kehle: [241, 234, 216], kinn: [242, 236, 220], halsseite: [212, 190, 152], nacken: [102, 82, 62], scheitel: [92, 73, 55], stirn: [100, 80, 60], zuegel: [92, 74, 57], ueberauge: [240, 226, 190], augenstrich: [76, 58, 44], ohr: [104, 82, 61], wange: [150, 124, 92], bart: [70, 52, 39] },
  muster: { brust: { art: "strich", farbe: [74, 56, 42], staerke: .9 }, bauch: { art: "strich", farbe: [96, 78, 62], staerke: .35 }, halsseite: { art: "strich", farbe: [74, 56, 42], staerke: .7 }, kehle: { art: "strich", farbe: [84, 66, 50], staerke: .25 } },
  schwinge: { hand: { c: [80, 65, 51], saum: [142, 118, 90] }, arm: { c: [88, 71, 55], saum: [138, 114, 86] }, schirm: { c: [94, 76, 58], saum: [160, 136, 104] }, handdecken: { c: [80, 65, 51] }, daumen: { c: [78, 63, 50] }, grosse: { c: [94, 76, 58], spitze: [192, 166, 126] }, mittlere: { c: [96, 78, 60], spitze: [180, 152, 114] }, kleine: { c: [100, 81, 62] }, unter: { c: [172, 82, 48] } },
  schwanzfedern: { innen: { c: [92, 75, 58] }, aussen: { c: [96, 79, 62] } },
  wesen: { gang: "laufen", schlag: 8, wippen: 0, gewichte: { singen: .6, picken: 3, knicksen: .4 } },
};
