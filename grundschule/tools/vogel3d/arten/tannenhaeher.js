/* Maße und Farben am Foto geschätzt, relativ zum Zaunkönig, siehe LIES_MICH.md */
module.exports = {
  id: "tannenhaeher",
  name: "Tannenhäher",
  laenge_cm: 33,
  gestalt: { rumpf: [1.08, .98, .96], haltung: 28, kopf: 1, hals: [.15, .2], scheitel: -.12, stirn: -.12, haube: 0, bein: .95, beindicke: 1.25 },
  schwanz: { l: 1.2, b: 1.25, winkel: -55, kerbe: 0, stufe: .08, spiess: 0 },
  fluegel: { l: 1.3, spitz: .1 },
  schnabel: { l: 1.25, h: 1.45, b: 1.1, kegel: .1, bogen: .12, haken: 0, kreuz: 0, oben: [36, 35, 37], unten: [42, 40, 42] },
  auge: { r: .82, iris: [52, 32, 22], ring: [190, 180, 166] },
  beinfarbe: [34, 33, 35],
  farben: { ruecken: [76, 58, 48], schulter: [72, 55, 46], buerzel: [60, 48, 42], oberschwanz: [34, 30, 32], brust: [78, 60, 49], bauch: [92, 72, 58], flanke: [88, 68, 55], steiss: [242, 240, 234], kehle: [96, 82, 72], kinn: [110, 98, 88], halsseite: [78, 60, 49], nacken: [56, 42, 35], scheitel: [52, 38, 32], stirn: [50, 37, 31], zuegel: [206, 198, 186], ueberauge: [78, 60, 49], augenstrich: [78, 60, 49], ohr: [96, 80, 68], wange: [104, 88, 76], bart: [78, 60, 49] },
  muster: { brust: { art: "tropfen", farbe: [236, 230, 218], staerke: 1 }, bauch: { art: "tropfen", farbe: [236, 230, 218], staerke: .8 }, flanke: { art: "tropfen", farbe: [236, 230, 218], staerke: .8 }, ruecken: { art: "tropfen", farbe: [236, 230, 218], staerke: .85 }, schulter: { art: "tropfen", farbe: [236, 230, 218], staerke: .75 }, kehle: { art: "tropfen", farbe: [236, 230, 218], staerke: .8 }, halsseite: { art: "tropfen", farbe: [236, 230, 218], staerke: 1 }, ohr: { art: "tropfen", farbe: [236, 230, 218], staerke: .9 }, wange: { art: "tropfen", farbe: [236, 230, 218], staerke: .9 } },
  schwinge: { hand: { c: [27, 28, 34] }, arm: { c: [27, 28, 34] }, schirm: { c: [27, 28, 34] }, handdecken: { c: [27, 28, 34] }, daumen: { c: [27, 28, 34] }, grosse: { c: [27, 28, 34] }, mittlere: { c: [28, 28, 33], spitze: [226, 220, 208] }, kleine: { c: [34, 31, 35], spitze: [226, 220, 208] }, unter: { c: [70, 64, 62], spitze: [210, 204, 196] } },
  schwanzfedern: { innen: { c: [25, 26, 32], spitze: [240, 238, 232], spitzenlaenge: .06 }, aussen: { c: [26, 27, 33], spitze: [242, 240, 234], spitzenlaenge: .22 } },
  wesen: { gang: "huepfen", schlag: 7, wippen: .2, gewichte: {} },
  feder: .72,
};
