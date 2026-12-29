/* Star: schwarz mit grünem und violettem Schiller, spitzer gelber Schnabel, kurzer Schwanz, rötliche Beine. Winter: dicht hell getupft, dunkler Schnabel. Geht schreitend */
module.exports = {
  id: "star", name: "Star", laenge_cm: 21,
  gestalt: { rumpf: [1.08, .82, .84], haltung: 28, kopf: .72, hals: [.45, .45], ruecken: .5, kehle: .8, scheitel: -.12, stirn: -.15, bein: 1.02, beindicke: 1.0 },
  schwanz: { l: .95, b: .95, winkel: -55, kerbe: .05 },
  fluegel: { l: 1.05, spitz: .75, g: 1.3, hoch: .6, fall: .05 },
  schnabel: { l: 1.35, h: 1.05, b: 1.0, bogen: -.05, oben: [222, 188, 74], unten: [226, 194, 84] },
  auge: { r: .78, iris: [40, 26, 18], ring: [26, 24, 28] }, beinfarbe: [172, 98, 78],
  farben: { ruecken: [34, 52, 50], schulter: [34, 54, 50], buerzel: [36, 50, 54], oberschwanz: [36, 44, 46], brust: [34, 58, 58], bauch: [40, 42, 48], flanke: [36, 44, 58], steiss: [50, 48, 50], kehle: [44, 40, 66], kinn: [40, 38, 58], halsseite: [48, 40, 72], nacken: [44, 40, 68], scheitel: [36, 42, 52], stirn: [32, 38, 46], zuegel: [22, 22, 25], ueberauge: [34, 38, 48], augenstrich: [24, 24, 28], ohr: [38, 42, 56], wange: [36, 42, 54], bart: [38, 38, 56] },
  muster: { ruecken: { art: "tropfen", farbe: [164, 134, 92], staerke: .45 }, buerzel: { art: "tropfen", farbe: [168, 138, 96], staerke: .5 }, steiss: { art: "saum", farbe: [206, 190, 160], staerke: .7 } },
  schwinge: { hand: { c: [62, 54, 50], saum: [128, 102, 74] }, arm: { c: [62, 55, 51], saum: [142, 112, 78] }, schirm: { c: [56, 50, 48], saum: [146, 115, 80] }, handdecken: { c: [54, 49, 48], saum: [134, 106, 76] }, daumen: { c: [46, 43, 44] }, grosse: { c: [44, 50, 50], saum: [138, 110, 78] }, mittlere: { c: [36, 50, 48], saum: [124, 102, 74] }, kleine: { c: [34, 52, 49] }, unter: { c: [122, 110, 100], saum: [176, 160, 138] } },
  schwanzfedern: { innen: { c: [54, 48, 47], saum: [134, 107, 77] }, aussen: { c: [56, 50, 48], saum: [138, 110, 79] } },
  schiller: { staerke: 1, farben: [[40, 120, 96], [96, 56, 140]] },
  wesen: { gang: "laufen", schlag: 9, wippen: 0, gewichte: { singen: 4, picken: 3.5, schuetteln: 1.2, knicksen: 0 } },
  kleider: { winter: { schnabel: { oben: [66, 58, 50], unten: [82, 72, 60] }, muster: { ruecken: { art: "tropfen", farbe: [196, 162, 112], staerke: .9 }, schulter: { art: "tropfen", farbe: [190, 156, 108], staerke: .8 }, buerzel: { art: "tropfen", farbe: [196, 164, 116], staerke: .9 }, brust: { art: "tropfen", farbe: [236, 230, 216], staerke: 1 }, bauch: { art: "tropfen", farbe: [238, 233, 220], staerke: 1 }, flanke: { art: "tropfen", farbe: [236, 230, 216], staerke: 1 }, steiss: { art: "saum", farbe: [236, 230, 214], staerke: 1 }, kehle: { art: "tropfen", farbe: [214, 202, 180], staerke: .9 }, wange: { art: "tropfen", farbe: [200, 184, 156], staerke: .8 }, ohr: { art: "tropfen", farbe: [186, 166, 134], staerke: .7 }, scheitel: { art: "tropfen", farbe: [170, 142, 102], staerke: .8 }, nacken: { art: "tropfen", farbe: [176, 146, 104], staerke: .8 }, halsseite: { art: "tropfen", farbe: [196, 176, 142], staerke: .8 } } } },
};
