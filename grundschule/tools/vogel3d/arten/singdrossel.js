/* Singdrossel: warmbraun, Brust rahmgelb mit dunklen Pfeilflecken, Unterflügel ockergelb */
module.exports = {
  id: "singdrossel", name: "Singdrossel", laenge_cm: 21,
  gestalt: { rumpf: [1.05, .86, .86], haltung: 30, kopf: .76, hals: [.35, .45], ruecken: .55, kehle: .8, scheitel: 0, stirn: 0, bein: 1.1, beindicke: .85 },
  schwanz: { l: 1.25, b: 1.0, winkel: -58 },
  fluegel: { l: 1.02, spitz: .5, g: 1.32, hoch: .6, fall: .05 },
  schnabel: { l: 1.0, h: 1.1, b: 1.05, bogen: .10, oben: [74, 60, 48], unten: [176, 140, 96] },
  auge: { r: .92, iris: [38, 24, 16], ring: [206, 184, 150] }, beinfarbe: [206, 160, 132],
  farben: { ruecken: [124, 98, 70], schulter: [124, 98, 70], buerzel: [128, 104, 74], oberschwanz: [124, 98, 70], brust: [226, 198, 150], bauch: [240, 235, 222], flanke: [228, 208, 172], steiss: [240, 235, 224], kehle: [240, 230, 210], kinn: [240, 232, 214], halsseite: [206, 176, 130], nacken: [124, 98, 70], scheitel: [122, 95, 67], stirn: [128, 101, 72], zuegel: [176, 150, 116], ueberauge: [168, 140, 104], augenstrich: [122, 98, 74], ohr: [160, 130, 95], wange: [196, 168, 128], bart: [84, 62, 44] },
  muster: { brust: { art: "tropfen", farbe: [62, 44, 32], staerke: .95 }, flanke: { art: "tropfen", farbe: [66, 48, 36], staerke: .85 }, bauch: { art: "tropfen", farbe: [66, 48, 36], staerke: .5 }, wange: { art: "strich", farbe: [104, 78, 54], staerke: .5 } },
  schwinge: { hand: { c: [98, 78, 58], saum: [154, 122, 84] }, arm: { c: [108, 85, 62], saum: [146, 116, 80] }, schirm: { c: [114, 90, 65] }, handdecken: { c: [102, 81, 60] }, daumen: { c: [100, 80, 59] }, grosse: { c: [116, 92, 66], spitze: [196, 158, 104] }, mittlere: { c: [118, 94, 67], spitze: [200, 164, 112] }, kleine: { c: [122, 97, 69] }, unter: { c: [218, 168, 98] } },
  schwanzfedern: { innen: { c: [120, 95, 68] }, aussen: { c: [122, 98, 71] } },
  wesen: { gang: "laufen", schlag: 8, wippen: 0, gewichte: { singen: 3, picken: 3, knicksen: .4 } },
};
