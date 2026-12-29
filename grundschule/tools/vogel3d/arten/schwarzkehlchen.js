/* Schwarzkehlchen: rundlich, Männchen mit schwarzem Kopf, weißem Halsfleck und orangeroter Brust, Weibchen braun. Sitzt frei auf Spitzen */
module.exports = {
  id: "schwarzkehlchen", name: "Schwarzkehlchen", laenge_cm: 12.5,
  gestalt: { rumpf: [.95, .95, .98], haltung: 36, kopf: .98, hals: [.10, .20], ruecken: .5, kehle: .8, scheitel: .04, stirn: .05, bein: 1.1, beindicke: .78 },
  schwanz: { l: 1.02, b: .92, winkel: -58 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .5, fall: .05 },
  schnabel: { l: .82, h: .95, b: 1.0, oben: [27, 26, 27], unten: [32, 30, 31] },
  auge: { r: 1.0, iris: [30, 20, 14], ring: [28, 26, 27] }, beinfarbe: [28, 27, 28],
  farben: { ruecken: [54, 45, 39], schulter: [54, 45, 39], buerzel: [214, 196, 172], oberschwanz: [150, 126, 102], brust: [206, 104, 54], bauch: [238, 222, 200], flanke: [220, 152, 102], steiss: [238, 224, 203], kehle: [27, 26, 27], kinn: [26, 25, 26], halsseite: [246, 245, 241], nacken: [36, 32, 30], scheitel: [30, 28, 28], stirn: [28, 27, 27], zuegel: [26, 25, 26], ueberauge: [28, 27, 27], augenstrich: [26, 25, 26], ohr: [28, 27, 27], wange: [27, 26, 27], bart: [27, 26, 27] },
  muster: { ruecken: { art: "saum", farbe: [120, 90, 64], staerke: .6 }, schulter: { art: "saum", farbe: [116, 88, 63], staerke: .5 }, buerzel: { art: "tropfen", farbe: [74, 58, 47], staerke: .5 } },
  schwinge: { hand: { c: [50, 42, 37], saum: [96, 79, 65] }, arm: { c: [52, 43, 38], saum: [112, 90, 71] }, schirm: { c: [48, 40, 36], saum: [128, 102, 78], basis: [242, 240, 234] }, handdecken: { c: [44, 38, 34] }, daumen: { c: [38, 33, 31] }, grosse: { c: [46, 39, 35], saum: [116, 92, 71] }, mittlere: { c: [48, 41, 36] }, kleine: { c: [46, 39, 35] }, unter: { c: [116, 104, 94] } },
  schwanzfedern: { innen: { c: [40, 35, 32] }, aussen: { c: [44, 38, 35], saum: [118, 98, 80] } },
  wesen: { gang: "huepfen", schlag: 15, wippen: .9, gewichte: { knicksen: 4, warnen: 1.4, singen: 1.4, picken: 1 } },
  kleider: { w: { farben: { ruecken: [104, 82, 62], schulter: [104, 82, 62], buerzel: [168, 128, 90], brust: [212, 144, 94], bauch: [236, 216, 190], kehle: [112, 88, 68], kinn: [136, 112, 88], halsseite: [206, 184, 154], nacken: [102, 80, 60], scheitel: [90, 70, 53], stirn: [96, 75, 57], zuegel: [104, 82, 62], ueberauge: [136, 110, 84], augenstrich: [86, 67, 51], ohr: [94, 73, 55], wange: [98, 77, 58], bart: [104, 82, 63] }, muster: { ruecken: { art: "strich", farbe: [54, 42, 33], staerke: .9 }, scheitel: { art: "strich", farbe: [54, 42, 33], staerke: .7 } }, auge: { ring: [140, 116, 92] }, schwinge: { hand: { c: [74, 60, 49], saum: [128, 104, 80] }, arm: { c: [76, 61, 49], saum: [146, 118, 88] }, schirm: { c: [70, 56, 45], saum: [162, 130, 95], basis: [228, 218, 200] }, grosse: { c: [72, 58, 47], saum: [152, 122, 90] }, mittlere: { c: [82, 66, 52] }, kleine: { c: [90, 71, 55] } } } },
};
