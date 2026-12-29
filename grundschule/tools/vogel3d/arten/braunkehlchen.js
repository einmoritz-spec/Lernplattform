/* Braunkehlchen: heller Überaugenstreif, dunkle Wange, orangebeige Kehle und Brust, gestrichelter brauner Rücken, kurzer Schwanz */
module.exports = {
  id: "braunkehlchen", name: "Braunkehlchen", laenge_cm: 13.5,
  gestalt: { rumpf: [.96, .90, .92], haltung: 34, kopf: .92, hals: [.15, .24], ruecken: .5, kehle: .8, scheitel: -.04, bein: 1.1, beindicke: .78 },
  schwanz: { l: 1.0, b: .92, winkel: -58 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .5, fall: .05 },
  schnabel: { l: .85, h: .95, b: 1.0, oben: [28, 26, 26], unten: [34, 31, 31] },
  auge: { r: .98, iris: [30, 20, 14], ring: [44, 36, 31] }, beinfarbe: [32, 29, 29],
  farben: { ruecken: [150, 120, 86], schulter: [148, 118, 85], buerzel: [172, 138, 98], oberschwanz: [170, 138, 100], brust: [226, 152, 92], bauch: [242, 226, 200], flanke: [232, 188, 140], steiss: [241, 222, 192], kehle: [230, 162, 104], kinn: [243, 236, 222], halsseite: [214, 156, 104], nacken: [138, 109, 78], scheitel: [98, 76, 56], stirn: [108, 85, 62], zuegel: [60, 47, 38], ueberauge: [245, 240, 228], augenstrich: [54, 42, 34], ohr: [70, 54, 42], wange: [66, 51, 40], bart: [243, 237, 224] },
  muster: { ruecken: { art: "strich", farbe: [58, 44, 34], staerke: 1 }, schulter: { art: "strich", farbe: [58, 44, 34], staerke: .9 }, scheitel: { art: "strich", farbe: [54, 42, 33], staerke: .7 }, nacken: { art: "strich", farbe: [62, 48, 37], staerke: .7 }, buerzel: { art: "tropfen", farbe: [66, 50, 38], staerke: .6 } },
  schwinge: { hand: { c: [72, 59, 48], saum: [130, 107, 80] }, arm: { c: [74, 60, 48], saum: [156, 127, 93] }, schirm: { c: [66, 53, 43], saum: [178, 145, 104] }, handdecken: { c: [66, 54, 45], basis: [240, 237, 230] }, daumen: { c: [58, 47, 39] }, grosse: { c: [70, 56, 45], saum: [170, 138, 99] }, mittlere: { c: [236, 232, 223] }, kleine: { c: [104, 83, 61] }, unter: { c: [214, 194, 166] } },
  schwanzfedern: { innen: { c: [62, 50, 41], basis: [240, 236, 228] }, aussen: { c: [66, 53, 43], basis: [242, 239, 232], saum: [190, 162, 126] } },
  wesen: { gang: "huepfen", schlag: 14, wippen: .8, gewichte: { knicksen: 4, singen: 2, picken: 1 } },
  kleider: { w: { farben: { ohr: [142, 113, 82], wange: [138, 109, 79], zuegel: [150, 122, 92], augenstrich: [116, 92, 68], ueberauge: [236, 218, 186], brust: [228, 178, 128], kehle: [236, 200, 156], scheitel: [128, 101, 73], bart: [238, 220, 190] }, schwinge: { mittlere: { c: [116, 94, 70], spitze: [226, 210, 184] }, handdecken: { c: [70, 58, 48] } } } },
};
