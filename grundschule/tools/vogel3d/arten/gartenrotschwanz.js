/* Gartenrotschwanz: Männchen mit weißer Stirn, schwarzer Kehle, orangeroter Brust und grauem Rücken, Weibchen warm beigebraun. Schwanz zittert */
module.exports = {
  id: "gartenrotschwanz", name: "Gartenrotschwanz", laenge_cm: 14,
  gestalt: { rumpf: [.98, .84, .86], haltung: 34, kopf: .86, hals: [.18, .28], ruecken: .5, kehle: .8, stirn: .05, bein: 1.0, beindicke: .75 },
  schwanz: { l: 1.42, b: .95, winkel: -58 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .5, fall: .05 },
  schnabel: { l: .88, h: .92, b: .95, oben: [30, 28, 29], unten: [38, 35, 35] },
  auge: { r: 1.0, iris: [30, 20, 14], ring: [34, 32, 34] }, beinfarbe: [40, 36, 37],
  farben: { ruecken: [122, 128, 138], schulter: [120, 126, 136], buerzel: [192, 92, 48], oberschwanz: [194, 92, 46], brust: [214, 112, 54], bauch: [238, 222, 204], flanke: [220, 142, 90], steiss: [230, 176, 132], kehle: [28, 27, 29], kinn: [26, 26, 28], halsseite: [52, 52, 56], nacken: [126, 132, 142], scheitel: [134, 140, 149], stirn: [240, 239, 236], zuegel: [26, 26, 28], ueberauge: [226, 226, 224], augenstrich: [28, 27, 29], ohr: [34, 33, 36], wange: [28, 28, 30], bart: [28, 27, 29] },
  schwinge: { hand: { c: [80, 71, 64], saum: [132, 118, 105] }, arm: { c: [84, 75, 67], saum: [140, 126, 112] }, schirm: { c: [86, 77, 69], saum: [156, 140, 124] }, handdecken: { c: [80, 72, 65] }, daumen: { c: [72, 66, 61] }, grosse: { c: [88, 82, 78], saum: [146, 136, 126] }, mittlere: { c: [100, 102, 107] }, kleine: { c: [112, 117, 126] }, unter: { c: [216, 158, 112] } },
  schwanzfedern: { innen: { c: [92, 56, 40] }, aussen: { c: [198, 94, 46] } },
  wesen: { gang: "huepfen", schlag: 13, wippen: .7, zittern: 1, gewichte: { knicksen: 4, singen: 2.4, picken: 1.4 } },
  kleider: {
    w: { farben: { ruecken: [140, 121, 101], schulter: [140, 121, 101], brust: [214, 180, 144], bauch: [234, 224, 208], flanke: [216, 184, 150], steiss: [232, 196, 160], kehle: [230, 218, 200], kinn: [232, 221, 204], halsseite: [172, 148, 122], nacken: [140, 121, 101], scheitel: [136, 117, 98], stirn: [146, 127, 107], zuegel: [172, 151, 128], ueberauge: [168, 146, 121], augenstrich: [138, 118, 98], ohr: [154, 132, 109], wange: [178, 155, 130], bart: [206, 184, 158] }, auge: { ring: [226, 212, 190] }, schwinge: { mittlere: { c: [122, 105, 88] }, kleine: { c: [134, 115, 96] }, grosse: { c: [106, 91, 77], saum: [170, 148, 122] } } },
    winter: { farben: { kehle: [92, 84, 80], kinn: [104, 96, 90], stirn: [160, 156, 150], ueberauge: [168, 162, 154], wange: [88, 80, 75], ohr: [92, 84, 78], ruecken: [132, 124, 116], nacken: [134, 127, 120], scheitel: [136, 129, 121], brust: [210, 134, 84], bart: [96, 88, 83] }, muster: { kehle: { art: "saum", farbe: [214, 204, 190], staerke: .9 }, brust: { art: "saum", farbe: [232, 200, 168], staerke: .7 }, wange: { art: "saum", farbe: [180, 164, 146], staerke: .6 } } } },
};
