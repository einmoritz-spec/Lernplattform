/* Star: schwarz mit grünem und violettem Schiller, flache Stirn, langer spitzer Schnabel, kurzer Schwanz, rötliche Beine. Prachtkleid fast ohne Tupfen,
   Winter dicht und fein hell getupft mit dunklem Schnabel. Geht schreitend */
const S = (c, saum, br) => ({ c, saum, saumbreit: br || .13, schiller: .12 });
const T = (farbe, abstand, gross, staerke) => ({ art: "tropfen", farbe, abstand, gross, staerke: staerke || 1 });
module.exports = {
  id: "star", name: "Star", laenge_cm: 21,
  /* nach Fotos: gestreckt und schlank, Hals sichtbar. Mehr Höhe, Breite oder Kehle macht aus Kopf und Brust eine Kugel */
  gestalt: { rumpf: [1.18, .66, .67], haltung: 30, kopf: .66, hals: [1.10, .80], ruecken: .30, kehle: 0, scheitel: -.24, stirn: -.38, bein: .88, beindicke: 1.0 },
  schwanz: { l: 1.04, b: .95, winkel: -44, kerbe: .05 },
  fluegel: { l: .98, spitz: .65, g: 1.3, hoch: .84, fall: -.1 },
  schnabel: { l: 1.65, h: 1.22, b: 1.12, bogen: -.03, oben: [226, 188, 66], unten: [232, 196, 80] },
  auge: { r: .76, iris: [40, 26, 18], ring: [30, 26, 28] }, beinfarbe: [170, 96, 78],
  farben: { kopf: [34, 42, 60], ruecken: [30, 72, 56], schulter: [30, 74, 56], buerzel: [30, 44, 46], oberschwanz: [32, 38, 38], brust: [66, 44, 104], bauch: [28, 56, 52], flanke: [32, 46, 82], steiss: [40, 39, 40], kehle: [84, 42, 112], kinn: [34, 30, 46], halsseite: [96, 46, 120], nacken: [74, 42, 100], scheitel: [26, 34, 38], stirn: [24, 30, 34], zuegel: [18, 18, 20], ueberauge: [28, 32, 40], augenstrich: [20, 20, 23], ohr: [30, 32, 42], wange: [30, 30, 42], bart: [36, 30, 46] },
  muster: { ruecken: T([176, 150, 108], .42, .7, 1), schulter: T([176, 150, 108], .48, .7, .9), buerzel: T([186, 160, 116], .32, .7, 1), steiss: { art: "saum", farbe: [150, 138, 116], staerke: .45 }, brust: null, bauch: null, flanke: T([176, 166, 146], .62, .5, .7), kopf: null, kehle: null, halsseite: null, nacken: null },
  schwinge: { hand: S([48, 43, 42], [116, 96, 72]), arm: S([48, 44, 42], [138, 112, 80], .14), schirm: S([40, 40, 38], [140, 114, 82], .14), handdecken: S([42, 40, 40], [120, 98, 74]), daumen: { c: [36, 34, 36] }, grosse: S([32, 42, 40], [132, 108, 78], .14), mittlere: S([28, 44, 40], [112, 96, 70]), kleine: { c: [27, 46, 40], schiller: .3 }, unter: { c: [124, 114, 104], saum: [168, 154, 134], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [154, 144, 132] } } },
  schwanzfedern: { alle: { c: [42, 38, 38] }, innen: S([42, 38, 38], [116, 96, 72], .1), aussen: S([44, 40, 39], [120, 100, 74], .1) },
  schiller: { staerke: .95, kopf: .6, scheitel: .5, stirn: .3, wange: .6, kehle: .95, halsseite: 1, ruecken: 1, bauch: .95, farben: [[130, 84, 210], [40, 180, 130]] },
  wesen: { lied: "schwatz", gang: "laufen", schlag: 9, wippen: 0, gewichte: { singen: 4, picken: 3.5, schuetteln: 1.2 } },
  kleider: { winter: { schnabel: { oben: [58, 50, 44], unten: [78, 66, 56] },
    muster: { ruecken: T([188, 154, 106], .22, .8), schulter: T([184, 150, 102], .24, .8), buerzel: T([190, 160, 112], .21, .8), brust: T([232, 228, 216], .19, .9), bauch: T([234, 230, 218], .21, .95), flanke: T([232, 228, 216], .20, .92), steiss: { art: "saum", farbe: [228, 222, 206], staerke: 1 }, kehle: T([212, 204, 188], .16, .65), halsseite: T([206, 190, 160], .17, .65), nacken: T([172, 146, 108], .16, .6), kopf: T([180, 164, 136], .15, .5, .9), scheitel: T([160, 134, 98], .14, .5, .9), wange: T([196, 184, 160], .14, .5, .9), ohr: T([170, 154, 126], .15, .5, .8), stirn: T([150, 128, 96], .15, .45, .8), zuegel: null, augenstrich: null, ring: null } } },
};
