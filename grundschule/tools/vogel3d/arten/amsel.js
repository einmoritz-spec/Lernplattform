/* Amsel: Männchen schwarz mit gelbem Schnabel und Lidring, Weibchen dunkelbraun mit gestrichelter Kehle. Läuft und hüpft, Schwanz hebt sich beim Landen */
module.exports = {
  id: "amsel", name: "Amsel", laenge_cm: 25,
  gestalt: { rumpf: [1.12, .80, .82], haltung: 22, kopf: .74, hals: [.45, .45], ruecken: .55, kehle: .8, scheitel: -.05, stirn: -.1, bein: 1.02, beindicke: .9 },
  schwanz: { l: 1.6, b: 1.05, winkel: -52, stufe: .10 },
  fluegel: { l: 1.0, spitz: .4, g: 1.35, hoch: .6, fall: .05 },
  schnabel: { l: 1.12, h: 1.15, b: 1.05, bogen: .10, oben: [222, 140, 30], unten: [230, 156, 42] },
  auge: { r: .82, iris: [34, 22, 14], ring: [226, 152, 40] }, beinfarbe: [66, 50, 40],
  farben: { ruecken: [30, 30, 33], schulter: [30, 30, 33], buerzel: [32, 32, 35], oberschwanz: [28, 28, 31], brust: [27, 27, 30], bauch: [34, 33, 35], flanke: [31, 31, 33], steiss: [38, 37, 39], kehle: [26, 26, 29], kinn: [27, 27, 29], halsseite: [28, 28, 31], nacken: [28, 28, 31], scheitel: [27, 27, 30], stirn: [27, 27, 30], zuegel: [20, 20, 22], ueberauge: [27, 27, 30], augenstrich: [22, 22, 24], ohr: [30, 30, 33], wange: [29, 29, 32], bart: [27, 27, 30] },
  schwinge: { hand: { c: [40, 38, 40], saum: [62, 60, 62] }, arm: { c: [36, 35, 37] }, schirm: { c: [33, 33, 35] }, handdecken: { c: [32, 32, 34] }, daumen: { c: [30, 30, 32] }, grosse: { c: [33, 33, 36] }, mittlere: { c: [32, 32, 35] }, kleine: { c: [31, 31, 34] }, unter: { c: [58, 56, 57] } },
  schwanzfedern: { innen: { c: [29, 29, 32] }, aussen: { c: [31, 31, 34] } },
  wesen: { gang: "laufen", schlag: 6, wippen: .25, gewichte: { singen: 2, picken: 3, knicksen: .6 } },
  kleider: { w: {
    schnabel: { oben: [104, 80, 48], unten: [150, 112, 58] }, auge: { ring: [112, 90, 62] }, beinfarbe: [84, 64, 50],
    farben: { ruecken: [74, 61, 50], schulter: [74, 61, 50], buerzel: [78, 66, 55], oberschwanz: [66, 55, 46], brust: [104, 80, 60], bauch: [96, 80, 66], flanke: [92, 75, 61], steiss: [88, 77, 66], kehle: [158, 136, 112], kinn: [168, 148, 124], halsseite: [90, 73, 59], nacken: [74, 61, 50], scheitel: [68, 56, 46], stirn: [72, 60, 49], zuegel: [66, 53, 43], ueberauge: [86, 71, 58], augenstrich: [62, 50, 41], ohr: [84, 69, 56], wange: [90, 74, 60], bart: [70, 54, 42] },
    muster: { kehle: { art: "strich", farbe: [66, 50, 38], staerke: .7 }, brust: { art: "tropfen", farbe: [66, 50, 39], staerke: .5 }, flanke: { art: "tropfen", farbe: [66, 53, 43], staerke: .25 } },
    schwinge: { hand: { c: [70, 58, 48], saum: [104, 86, 69] }, arm: { c: [70, 58, 48] }, schirm: { c: [68, 56, 47] }, handdecken: { c: [66, 55, 46] }, daumen: { c: [64, 53, 44] }, grosse: { c: [72, 60, 50] }, mittlere: { c: [73, 61, 51] }, kleine: { c: [74, 61, 51] }, unter: { c: [136, 108, 82] } },
    schwanzfedern: { innen: { c: [62, 52, 44] }, aussen: { c: [64, 54, 46] } } } },
};
