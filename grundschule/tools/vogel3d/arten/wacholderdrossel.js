/* Wacholderdrossel: grauer Kopf und Bürzel, kastanienbrauner Rücken, schwarzer Schwanz, ockergelbe gefleckte Brust */
module.exports = {
  id: "wacholderdrossel", name: "Wacholderdrossel", laenge_cm: 24.5,
  gestalt: { rumpf: [1.1, .85, .85], haltung: 28, kopf: .70, hals: [.40, .50], ruecken: .55, kehle: .8, scheitel: 0, stirn: 0, bein: 1.02, beindicke: .85 },
  schwanz: { l: 1.55, b: 1.05, winkel: -56 },
  fluegel: { l: 1.05, spitz: .5, g: 1.36, hoch: .6, fall: .05 },
  schnabel: { l: 1.0, h: 1.12, b: 1.05, bogen: .10, oben: [190, 144, 60], unten: [214, 168, 74] },
  auge: { r: .82, iris: [34, 22, 14], ring: [186, 160, 98] }, beinfarbe: [70, 54, 44],
  farben: { ruecken: [122, 78, 60], schulter: [120, 76, 58], buerzel: [152, 158, 168], oberschwanz: [146, 152, 162], brust: [222, 176, 108], bauch: [242, 238, 230], flanke: [232, 214, 188], steiss: [240, 237, 230], kehle: [230, 196, 134], kinn: [232, 208, 158], halsseite: [150, 152, 158], nacken: [146, 152, 162], scheitel: [142, 148, 158], stirn: [138, 143, 152], zuegel: [52, 48, 48], ueberauge: [168, 172, 178], augenstrich: [72, 70, 72], ohr: [138, 143, 152], wange: [142, 145, 150], bart: [54, 46, 42] },
  muster: { brust: { art: "tropfen", farbe: [44, 34, 28], staerke: .9 }, flanke: { art: "saum", farbe: [48, 38, 33], staerke: .9 }, kehle: { art: "strich", farbe: [58, 44, 34], staerke: .45 }, scheitel: { art: "strich", farbe: [74, 76, 82], staerke: .4 }, steiss: { art: "tropfen", farbe: [90, 84, 80], staerke: .4 } },
  schwinge: { hand: { c: [50, 45, 45], saum: [120, 116, 116] }, arm: { c: [62, 52, 48], saum: [118, 96, 84] }, schirm: { c: [92, 66, 54], saum: [138, 112, 96] }, handdecken: { c: [52, 47, 47], saum: [116, 112, 112] }, daumen: { c: [48, 44, 44] }, grosse: { c: [104, 72, 58], saum: [142, 130, 126] }, mittlere: { c: [110, 74, 58], saum: [134, 104, 88] }, kleine: { c: [116, 76, 60] }, unter: { c: [242, 240, 236] } },
  schwanzfedern: { innen: { c: [36, 34, 37] }, aussen: { c: [40, 38, 41], spitze: [112, 112, 118] } },
  wesen: { gang: "laufen", schlag: 6, wippen: 0, gewichte: { singen: 1, picken: 3, warnen: 1.4, knicksen: .4 } },
};
