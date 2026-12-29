/* Uferschwalbe: Maße und Farben am Foto geschätzt */
module.exports = {
  id: "uferschwalbe",
  name: "Uferschwalbe",
  laenge_cm: 12.5,
  gestalt: { rumpf: [1.08, .88, .9], haltung: 26, kopf: 1, hals: [0, 0], scheitel: -.1, stirn: -.15, haube: 0, bein: .5, beindicke: .7 },
  schwanz: { l: 1.1, b: .9, winkel: -55, kerbe: .36, stufe: 0, spiess: 0 },
  fluegel: { l: 2, spitz: 1 },
  schnabel: { l: .42, h: .85, b: 1.7, kegel: .1, bogen: .15, haken: .1, kreuz: 0, oben: [26, 25, 28], unten: [30, 28, 30] },
  auge: { r: .88, iris: [34, 24, 20], ring: [28, 28, 38] },
  beinfarbe: [62, 50, 46],
  farben: { ruecken: [118, 100, 84], schulter: [114, 97, 82], buerzel: [126, 108, 92], oberschwanz: [112, 95, 80], brust: [136, 117, 100], bauch: [245, 243, 238], flanke: [214, 204, 192], steiss: [242, 240, 234], kehle: [245, 243, 238], kinn: [243, 241, 236], halsseite: [128, 110, 94], nacken: [116, 99, 84], scheitel: [110, 93, 79], stirn: [122, 104, 88], zuegel: [92, 77, 65], ueberauge: [126, 108, 92], augenstrich: [104, 88, 74], ohr: [108, 91, 77], wange: [120, 102, 87], bart: [232, 226, 216], kopf: [108, 91, 77] },
  muster: {  },
  schwinge: { hand: { c: [72, 61, 54], saum: [98, 84, 73], saumbreit: .22 }, arm: { c: [72, 61, 54], saum: [98, 84, 73], saumbreit: .22 }, schirm: { c: [72, 61, 54], saum: [98, 84, 73], saumbreit: .22 }, handdecken: { c: [72, 61, 54], saum: [98, 84, 73], saumbreit: .22 }, daumen: { c: [72, 61, 54], saum: [98, 84, 73], saumbreit: .22 }, grosse: { c: [72, 61, 54], saum: [98, 84, 73], saumbreit: .22 }, mittlere: { c: [100, 84, 71], saum: [130, 112, 96], saumbreit: .22 }, kleine: { c: [110, 93, 79], saum: [134, 116, 100], saumbreit: .22 }, unter: { c: [98, 84, 74] } },
  schwanzfedern: { alle: { c: [80, 68, 59] }, aussen: { c: [76, 64, 56] } },
  wesen: { gang: "laufen", schlag: 8, wippen: 0, gewichte: { singen: 2 } },
  feder: .85,
};
