/* Maße und Farben am Foto geschätzt, relativ zum Zaunkönig, siehe LIES_MICH.md */
module.exports = {
  id: "rauchschwalbe",
  name: "Rauchschwalbe",
  laenge_cm: 18,
  gestalt: { rumpf: [1.16, .84, .88], haltung: 24, kopf: .98, hals: [0, 0], scheitel: -.18, stirn: -.15, haube: 0, bein: .45, beindicke: .7 },
  schwanz: { l: 1.35, b: .9, winkel: -55, kerbe: .8, stufe: 0, spiess: 1.5 },
  fluegel: { l: 2.15, spitz: 1 },
  schnabel: { l: .5, h: .85, b: 1.7, kegel: .1, bogen: .15, haken: .1, kreuz: 0, oben: [26, 25, 28], unten: [30, 28, 30] },
  auge: { r: .88, iris: [34, 24, 20], ring: [28, 28, 38] },
  beinfarbe: [52, 42, 40],
  farben: { ruecken: [30, 38, 70], schulter: [30, 38, 70], buerzel: [30, 38, 70], oberschwanz: [30, 38, 70], brust: [28, 34, 60], bauch: [240, 226, 206], flanke: [238, 222, 200], steiss: [238, 214, 188], kehle: [158, 66, 38], kinn: [162, 68, 38], halsseite: [30, 38, 70], nacken: [30, 38, 70], scheitel: [30, 38, 70], stirn: [152, 62, 38], zuegel: [36, 32, 40], ueberauge: [30, 38, 70], augenstrich: [30, 38, 70], ohr: [30, 36, 62], wange: [34, 38, 60], bart: [30, 38, 70] },
  muster: {},
  schwinge: { hand: { c: [34, 36, 48] }, arm: { c: [34, 36, 48] }, schirm: { c: [34, 36, 48] }, handdecken: { c: [34, 36, 48] }, daumen: { c: [34, 36, 48] }, grosse: { c: [32, 37, 58] }, mittlere: { c: [30, 38, 70] }, kleine: { c: [30, 38, 72] }, unter: { c: [226, 206, 184] } },
  schwanzfedern: { innen: { c: [30, 34, 52], fleck: [238, 236, 230] }, aussen: { c: [28, 31, 46], fleck: [238, 236, 230] } },
  wesen: { gang: "laufen", schlag: 8, wippen: 0, gewichte: { singen: 2 } },
  feder: .85,
  schiller: { farbe: [50, 84, 190], staerke: .75, schwinge: [44, 66, 130] },
};
