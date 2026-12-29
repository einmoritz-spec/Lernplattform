/* Wasseramsel: kugelig, kurzer gestelzter Schwanz, schneeweißer Latz, kastanienbraunes Band, kräftige Beine. Knickst ständig, weißes Lid blinkt */
module.exports = {
  id: "wasseramsel", name: "Wasseramsel", laenge_cm: 18,
  gestalt: { rumpf: [1.02, .95, 1.0], haltung: 14, kopf: .80, hals: [.25, .25], ruecken: .7, kehle: .9, scheitel: -.05, stirn: -.08, bein: 1.0, beindicke: 1.25 },
  schwanz: { l: .95, b: 1.1, winkel: -35 },
  fluegel: { l: .95, spitz: .1, g: 1.2, hoch: .45 },
  schnabel: { l: 1.0, h: 1.0, b: .92, bogen: 0, oben: [38, 35, 36], unten: [52, 48, 48] },
  auge: { r: .85, iris: [70, 46, 28], ring: [58, 46, 39] }, beinfarbe: [92, 82, 78],
  farben: { ruecken: [68, 62, 60], schulter: [68, 62, 60], buerzel: [72, 67, 66], oberschwanz: [60, 55, 54], brust: [246, 246, 243], bauch: [108, 62, 42], flanke: [70, 58, 53], steiss: [56, 50, 48], kehle: [247, 247, 244], kinn: [246, 246, 243], halsseite: [92, 70, 57], nacken: [96, 72, 58], scheitel: [98, 73, 58], stirn: [94, 71, 57], zuegel: [82, 62, 50], ueberauge: [94, 71, 57], augenstrich: [84, 64, 52], ohr: [90, 68, 55], wange: [94, 72, 59], bart: [244, 243, 240] },
  schwinge: { hand: { c: [62, 55, 52], saum: [84, 76, 72] }, arm: { c: [62, 55, 52] }, schirm: { c: [62, 56, 53] }, handdecken: { c: [60, 53, 50] }, daumen: { c: [58, 52, 50] }, grosse: { c: [64, 58, 55] }, mittlere: { c: [65, 59, 57] }, kleine: { c: [66, 60, 58] }, unter: { c: [96, 86, 80] } },
  schwanzfedern: { innen: { c: [58, 52, 50] }, aussen: { c: [58, 52, 50] } },
  wesen: { gang: "laufen", schlag: 13, wippen: 1, lidweiss: 1, gewichte: { knicksen: 7, singen: 1.4, picken: 2 } },
};
