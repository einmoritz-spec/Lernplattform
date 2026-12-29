/* Steinschmätzer: aufrecht auf langen Beinen, grauer Rücken, schwarze Maske, schwarze Flügel, Schwanz weiß mit schwarzem umgedrehtem T */
module.exports = {
  id: "steinschmaetzer", name: "Steinschmätzer", laenge_cm: 15.5,
  gestalt: { rumpf: [.98, .88, .90], haltung: 34, kopf: .86, hals: [.18, .35], ruecken: .5, kehle: .8, bein: 1.35, beindicke: .85 },
  schwanz: { l: 1.05, b: 1.0, winkel: -58 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .5, fall: .05 },
  schnabel: { l: 1.0, h: .95, b: .95, oben: [27, 26, 27], unten: [32, 30, 31] },
  auge: { r: .95, iris: [30, 20, 14], ring: [30, 28, 28] }, beinfarbe: [28, 27, 28],
  farben: { ruecken: [150, 154, 160], schulter: [150, 154, 160], buerzel: [246, 245, 241], oberschwanz: [246, 245, 241], brust: [238, 212, 174], bauch: [244, 239, 229], flanke: [241, 224, 198], steiss: [245, 240, 231], kehle: [239, 218, 184], kinn: [241, 226, 199], halsseite: [226, 200, 164], nacken: [150, 154, 160], scheitel: [154, 158, 164], stirn: [226, 224, 218], zuegel: [28, 27, 28], ueberauge: [244, 243, 239], augenstrich: [28, 27, 28], ohr: [30, 28, 29], wange: [232, 210, 178], bart: [240, 220, 188] },
  schwinge: { hand: { c: [40, 36, 35], saum: [66, 60, 56] }, arm: { c: [38, 35, 34], saum: [78, 70, 64] }, schirm: { c: [38, 35, 34], saum: [96, 86, 77] }, handdecken: { c: [36, 33, 33] }, daumen: { c: [32, 30, 30] }, grosse: { c: [36, 33, 33], saum: [80, 72, 66] }, mittlere: { c: [35, 32, 32] }, kleine: { c: [36, 34, 34] }, unter: { c: [150, 146, 142] } },
  schwanzfedern: { innen: { c: [30, 28, 29], basis: [246, 245, 241] }, aussen: { c: [246, 245, 241], spitze: [30, 28, 29] } },
  wesen: { gang: "laufen", schlag: 12, wippen: .9, gewichte: { knicksen: 4.5, singen: 1.2, picken: 2.4 } },
  kleider: { w: { farben: { ruecken: [160, 142, 120], schulter: [160, 142, 120], nacken: [160, 143, 122], scheitel: [156, 139, 118], stirn: [178, 160, 137], zuegel: [120, 102, 85], augenstrich: [112, 94, 77], ohr: [142, 118, 94], wange: [220, 194, 160], ueberauge: [238, 226, 206], brust: [232, 202, 162] }, schwinge: { hand: { c: [78, 67, 57], saum: [140, 122, 101] }, arm: { c: [82, 70, 60], saum: [156, 136, 112] }, schirm: { c: [84, 72, 61], saum: [176, 154, 127] }, handdecken: { c: [76, 65, 56] }, daumen: { c: [70, 60, 52] }, grosse: { c: [84, 72, 61], saum: [170, 148, 121] }, mittlere: { c: [92, 79, 67], saum: [168, 146, 120] }, kleine: { c: [116, 101, 85] } } } },
};
