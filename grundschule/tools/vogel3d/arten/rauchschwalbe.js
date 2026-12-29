/* Rauchschwalbe: Maße und Farben am Foto geschätzt */
module.exports = {
  id: "rauchschwalbe",
  name: "Rauchschwalbe",
  laenge_cm: 18,
  gestalt: { rumpf: [1.25, .76, .82], haltung: 24, kopf: .85, hals: [.1, -.05], scheitel: -.18, stirn: -.15, haube: 0, bein: .45, beindicke: .7, nacken: .7 },
  schwanz: { l: 1.35, b: .9, winkel: -55, kerbe: .96, stufe: 0, spiess: 1.5 },
  fluegel: { l: 1.7, spitz: .6 },
  schnabel: { l: .5, h: 1.1, b: 1.7, kegel: .1, bogen: 0, haken: .1, kreuz: 0, oben: [26, 25, 28], unten: [30, 28, 30] },
  auge: { r: .88, iris: [34, 24, 20], ring: [28, 28, 38] },
  beinfarbe: [52, 42, 40],
  farben: { ruecken: [30, 38, 70], schulter: [30, 38, 70], buerzel: [30, 38, 70], oberschwanz: [30, 38, 70], brust: [28, 34, 60], bauch: [240, 226, 206], flanke: [238, 222, 200], steiss: [238, 214, 188], kehle: [172, 74, 34], kinn: [172, 74, 34], halsseite: [30, 38, 70], nacken: [30, 38, 70], scheitel: [30, 38, 70], stirn: [168, 72, 34], zuegel: [150, 62, 34], ueberauge: [30, 38, 70], augenstrich: [30, 38, 70], ohr: [30, 36, 62], wange: [34, 38, 60], bart: [30, 38, 70], kopf: [30, 36, 62] },
  muster: {  },
  schwinge: { hand: { c: [34, 36, 48], schiller: .05 }, arm: { c: [34, 36, 48], schiller: .08 }, schirm: { c: [34, 36, 48], schiller: .08 }, handdecken: { c: [34, 36, 48], schiller: .1 }, daumen: { c: [34, 36, 48] }, grosse: { c: [32, 37, 58], schiller: .15 }, mittlere: { c: [30, 38, 70], schiller: .25 }, kleine: { c: [30, 38, 72], schiller: .25 }, unter: { c: [226, 206, 184] } },
  schwanzfedern: { alle: { c: [30, 34, 52] }, aussen: { c: [28, 31, 46] } },
  wesen: { gang: "laufen", schlag: 8, wippen: 0, gewichte: { singen: 2 } },
  feder: .85,
  schiller: { ueberall: .22, a: [40, 70, 150], b: [50, 60, 150], kehle: 0, stirn: 0, kinn: 0, bauch: 0, flanke: 0, steiss: 0 },
};
