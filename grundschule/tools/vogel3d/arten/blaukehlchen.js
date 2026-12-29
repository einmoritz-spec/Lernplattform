/* Blaukehlchen (weißsternig): Kehle leuchtend blau mit weißem Stern, darunter schwarzes, weißes und rostrotes Band, rostrote Schwanzwurzel */
module.exports = {
  id: "blaukehlchen", name: "Blaukehlchen", laenge_cm: 14,
  gestalt: { rumpf: [.98, .88, .90], haltung: 30, kopf: .90, hals: [.20, .28], ruecken: .55, kehle: .8, bein: 1.25, beindicke: .82 },
  schwanz: { l: 1.25, b: 1.0, winkel: -46 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .5, fall: .05 },
  schnabel: { l: .92, h: .95, b: .95, oben: [36, 32, 32], unten: [52, 46, 44] },
  auge: { r: 1.02, iris: [32, 21, 15], ring: [120, 104, 86] }, beinfarbe: [58, 46, 42],
  farben: { ruecken: [110, 95, 79], schulter: [110, 95, 79], buerzel: [118, 100, 80], oberschwanz: [128, 94, 66], brust: [30, 84, 178], bauch: [230, 224, 213], flanke: [206, 190, 168], steiss: [226, 208, 180], kehle: [28, 88, 190], kinn: [30, 86, 184], halsseite: [112, 98, 84], nacken: [108, 94, 79], scheitel: [102, 88, 74], stirn: [106, 92, 78], zuegel: [74, 66, 60], ueberauge: [218, 206, 184], augenstrich: [78, 67, 58], ohr: [116, 101, 84], wange: [112, 98, 84], bart: [30, 78, 168] },
  schwinge: { hand: { c: [86, 74, 63], saum: [130, 113, 94] }, arm: { c: [92, 79, 66], saum: [132, 115, 95] }, schirm: { c: [98, 84, 70], saum: [138, 121, 100] }, handdecken: { c: [88, 76, 64] }, daumen: { c: [86, 74, 63] }, grosse: { c: [100, 86, 72], saum: [138, 121, 100] }, mittlere: { c: [104, 90, 75] }, kleine: { c: [108, 93, 77] }, unter: { c: [206, 184, 154] } },
  schwanzfedern: { innen: { c: [70, 58, 50] }, aussen: { c: [58, 47, 41], basis: [186, 92, 48] } },
  extra(o) { /* Bänder unter der blauen Kehle und weißer Stern, sobald die Schnittstelle steht */ },
  wesen: { gang: "huepfen", schlag: 14, wippen: .5, gewichte: { singen: 3, knicksen: 2, picken: 2 } },
  kleider: { w: { farben: { brust: [212, 192, 160], kehle: [236, 228, 210], kinn: [238, 231, 215], bart: [58, 48, 42], halsseite: [124, 107, 88], wange: [128, 112, 92] }, muster: { brust: { art: "tropfen", farbe: [60, 50, 46], staerke: .8 } } } },
};
