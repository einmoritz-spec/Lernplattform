/* Hausrotschwanz: Männchen schiefergrau mit rußschwarzem Gesicht und hellem Flügelfeld, Weibchen graubraun. Knickst und zittert mit dem rostroten Schwanz */
module.exports = {
  id: "hausrotschwanz", name: "Hausrotschwanz", laenge_cm: 14.5,
  gestalt: { rumpf: [.98, .84, .86], haltung: 34, kopf: .86, hals: [.18, .30], ruecken: .5, kehle: .8, bein: 1.12, beindicke: .78 },
  schwanz: { l: 1.42, b: .95, winkel: -58 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .5, fall: .05 },
  schnabel: { l: .90, h: .92, b: .95, oben: [28, 27, 28], unten: [34, 32, 33] },
  auge: { r: .98, iris: [30, 20, 14], ring: [40, 39, 41] }, beinfarbe: [36, 34, 36],
  farben: { ruecken: [92, 97, 106], schulter: [92, 97, 106], buerzel: [172, 84, 48], oberschwanz: [178, 86, 48], brust: [38, 38, 42], bauch: [128, 126, 128], flanke: [92, 92, 97], steiss: [206, 150, 112], kehle: [28, 28, 31], kinn: [27, 27, 30], halsseite: [48, 49, 54], nacken: [94, 99, 108], scheitel: [98, 103, 112], stirn: [84, 88, 96], zuegel: [26, 26, 28], ueberauge: [76, 79, 86], augenstrich: [28, 28, 31], ohr: [38, 38, 42], wange: [31, 31, 34], bart: [28, 28, 31] },
  schwinge: { hand: { c: [58, 54, 55], saum: [102, 98, 98] }, arm: { c: [60, 56, 57], saum: [214, 211, 206] }, schirm: { c: [58, 55, 56], saum: [186, 183, 179] }, handdecken: { c: [54, 51, 53] }, daumen: { c: [44, 43, 46] }, grosse: { c: [58, 57, 61], saum: [104, 105, 111] }, mittlere: { c: [70, 73, 80] }, kleine: { c: [84, 88, 96] }, unter: { c: [118, 117, 120] } },
  schwanzfedern: { innen: { c: [86, 54, 42] }, aussen: { c: [182, 86, 46] } },
  wesen: { gang: "huepfen", schlag: 13, wippen: 1, zittern: 1, gewichte: { knicksen: 5, singen: 2, picken: 1.6 } },
  kleider: {
    w: { farben: { ruecken: [118, 106, 96], schulter: [118, 106, 96], brust: [140, 127, 116], bauch: [168, 157, 146], flanke: [144, 131, 120], steiss: [212, 168, 132], kehle: [148, 136, 125], kinn: [150, 138, 127], halsseite: [128, 116, 106], nacken: [118, 106, 96], scheitel: [114, 102, 92], stirn: [118, 106, 96], zuegel: [122, 110, 100], ueberauge: [130, 118, 107], augenstrich: [108, 96, 87], ohr: [126, 113, 102], wange: [134, 121, 110], bart: [138, 126, 115] }, auge: { ring: [170, 156, 142] }, schwinge: { hand: { c: [88, 78, 70], saum: [130, 118, 106] }, arm: { c: [92, 82, 73], saum: [142, 129, 116] }, schirm: { c: [96, 85, 76], saum: [148, 135, 121] }, handdecken: { c: [90, 80, 71] }, daumen: { c: [86, 76, 68] }, grosse: { c: [100, 89, 80], saum: [146, 133, 119] }, mittlere: { c: [108, 97, 87] }, kleine: { c: [114, 102, 92] }, unter: { c: [170, 157, 144] } } },
    winter: { farben: { brust: [66, 66, 70], kehle: [48, 48, 52], kinn: [52, 52, 56], bauch: [146, 142, 140], wange: [54, 54, 58], ohr: [62, 62, 66] }, muster: { brust: { art: "saum", farbe: [118, 114, 112], staerke: .7 }, kehle: { art: "saum", farbe: [104, 100, 98], staerke: .6 } } } },
};
