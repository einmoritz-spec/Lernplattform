/* Feldlerche: Maße und Farben am Foto geschätzt */
module.exports = {
  id: "feldlerche",
  name: "Feldlerche",
  laenge_cm: 17,
  gestalt: { rumpf: [1.14, .93, .93], haltung: 22, kopf: .92, hals: [.12, .2], scheitel: .05, stirn: 0, haube: .5, bein: 1, beindicke: .95, kralle: 2.2 },
  schwanz: { l: 1.45, b: 1.1, winkel: -50, kerbe: .144, stufe: 0, spiess: 0 },
  fluegel: { l: 1.45, spitz: .1 },
  schnabel: { l: .8, h: 1.25, b: 1.1, kegel: .35, bogen: .1, haken: 0, kreuz: 0, oben: [108, 90, 74], unten: [196, 168, 132] },
  auge: { r: .85, iris: [44, 28, 18], ring: [214, 196, 166] },
  beinfarbe: [190, 146, 118],
  farben: { ruecken: [152, 122, 90], schulter: [158, 130, 98], buerzel: [160, 134, 104], oberschwanz: [140, 114, 88], brust: [206, 180, 142], bauch: [238, 230, 214], flanke: [214, 192, 160], steiss: [240, 232, 218], kehle: [232, 218, 192], kinn: [238, 228, 208], halsseite: [196, 170, 134], nacken: [168, 142, 110], scheitel: [150, 120, 88], stirn: [172, 146, 112], zuegel: [214, 194, 162], ueberauge: [230, 212, 182], augenstrich: [142, 114, 86], ohr: [172, 136, 100], wange: [208, 184, 148], bart: [120, 94, 70], kopf: [172, 136, 100] },
  muster: { ruecken: { art: "strich", farbe: [66, 48, 34], staerke: .9 }, schulter: { art: "strich", farbe: [64, 46, 33], staerke: .9 }, nacken: { art: "strich", farbe: [86, 64, 46], staerke: .6 }, scheitel: { art: "strich", farbe: [62, 45, 33], staerke: .9 }, brust: { art: "strich", farbe: [78, 56, 38], staerke: .85 }, halsseite: { art: "strich", farbe: [88, 64, 45], staerke: .7 }, flanke: { art: "strich", farbe: [130, 100, 72], staerke: .4 } },
  schwinge: { hand: { c: [86, 70, 56], saum: [196, 172, 138], saumbreit: .22 }, arm: { c: [92, 72, 56], saum: [190, 160, 122], saumbreit: .22 }, schirm: { c: [88, 66, 48], saum: [206, 178, 138], saumbreit: .22 }, handdecken: { c: [90, 70, 54], saum: [180, 150, 114], saumbreit: .22 }, daumen: { c: [92, 72, 56], saum: [186, 158, 122], saumbreit: .22 }, grosse: { c: [94, 70, 50], saum: [212, 186, 148], saumbreit: .22 }, mittlere: { c: [78, 57, 41], saum: [216, 192, 156], saumbreit: .22 }, kleine: { c: [134, 108, 80], saum: [176, 148, 114], saumbreit: .22 }, unter: { c: [196, 178, 152], saum: [214, 198, 172], saumbreit: .22 } },
  schwanzfedern: { alle: { c: [92, 72, 54], saum: [184, 156, 120] }, aussen: { c: [238, 232, 220] } },
  wesen: { gang: "laufen", schlag: 12, wippen: 0, gewichte: { singen: 3 } },
  feder: 1,
};
