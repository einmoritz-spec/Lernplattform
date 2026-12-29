/* Misteldrossel: größte heimische Drossel, graubraun, sehr aufrecht, runde schwarze Flecken auf hellem Bauch, helle Schwanzecken */
module.exports = {
  id: "misteldrossel", name: "Misteldrossel", laenge_cm: 27.5,
  gestalt: { rumpf: [1.12, .88, .87], haltung: 34, kopf: .68, hals: [.40, .55], ruecken: .5, kehle: .85, scheitel: -.03, stirn: 0, bein: 1.05, beindicke: .85 },
  schwanz: { l: 1.55, b: 1.05, winkel: -58 },
  fluegel: { l: 1.08, spitz: .5, g: 1.38, hoch: .6, fall: .05 },
  schnabel: { l: .95, h: 1.12, b: 1.05, bogen: .10, oben: [72, 62, 52], unten: [168, 146, 106] },
  auge: { r: .78, iris: [36, 24, 16], ring: [214, 204, 180] }, beinfarbe: [198, 164, 126],
  farben: { ruecken: [128, 118, 100], schulter: [126, 116, 98], buerzel: [142, 130, 106], oberschwanz: [132, 121, 101], brust: [234, 226, 206], bauch: [240, 236, 224], flanke: [228, 216, 190], steiss: [238, 234, 222], kehle: [240, 236, 224], kinn: [240, 236, 224], halsseite: [198, 188, 166], nacken: [128, 119, 102], scheitel: [122, 113, 97], stirn: [130, 121, 104], zuegel: [204, 196, 176], ueberauge: [186, 176, 154], augenstrich: [138, 128, 110], ohr: [176, 166, 144], wange: [212, 204, 184], bart: [70, 60, 48] },
  muster: { brust: { art: "tropfen", farbe: [44, 36, 29], staerke: 1 }, bauch: { art: "tropfen", farbe: [44, 36, 29], staerke: .9 }, flanke: { art: "tropfen", farbe: [48, 39, 31], staerke: .9 }, wange: { art: "strich", farbe: [96, 84, 68], staerke: .4 } },
  schwinge: { hand: { c: [96, 88, 74], saum: [186, 176, 154] }, arm: { c: [104, 95, 80], saum: [194, 184, 162] }, schirm: { c: [112, 102, 86], saum: [204, 194, 172] }, handdecken: { c: [98, 90, 76], saum: [186, 176, 154] }, daumen: { c: [94, 86, 72] }, grosse: { c: [112, 103, 87], saum: [206, 196, 174] }, mittlere: { c: [116, 107, 90], saum: [206, 196, 174] }, kleine: { c: [122, 112, 95] }, unter: { c: [238, 235, 226] } },
  schwanzfedern: { innen: { c: [122, 113, 96] }, aussen: { c: [126, 117, 100], spitze: [240, 237, 228] } },
  wesen: { gang: "laufen", schlag: 6, wippen: 0, gewichte: { singen: 2, picken: 3, knicksen: .3 } },
};
