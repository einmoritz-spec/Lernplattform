/* Gartenrotschwanz: Männchen mit weißer Stirn, schwarzer Kehle, orangeroter Brust und grauem Rücken, Weibchen warm beigebraun. Schwanz zittert */
/* schwarze Maske und Kehle mit runder, sauberer Grenze bis zum Brustansatz, darüber die weiße Stirn (nur vorn) */
const maske = k => function (o) {
  const d = Math.hypot((o.dx - .12) / 1.12, (o.dy + .46) / 1.0) - 1 + (o.rauschen(7) - .5) * .06, oben = o.dy - .24 + .1 * o.auf(0, -.8, o.dx);
  o.misch([30, 29, 32], o.auf(.05, -.05, d) * o.auf(.06, -.04, oben) * k);
  const hoch = .28 + .75 * o.auf(-.25, .5, o.dx), weiss = o.auf(-.04, .05, oben) * o.auf(hoch + .07, hoch - .05, o.dy) * o.auf(-.45, -.15, o.dx) * o.auf(1.3, 1.1, o.dx);
  o.misch([242, 241, 238], weiss * (.45 + .55 * k)); };
module.exports = {
  id: "gartenrotschwanz", name: "Gartenrotschwanz", laenge_cm: 14,
  gestalt: { rumpf: [.92, .84, .86], haltung: 29, kopf: .88, hals: [.49, .34], ruecken: .5, kehle: -.40, woelbung: -.33, stirn: .05, bein: 1.08, beindicke: .72 },
  schwanz: { l: 1.3, b: .95, winkel: -44 },
  fluegel: { l: 1.09, spitz: .5, g: 1.2, hoch: .38, fall: -.1 },
  schnabel: { l: .88, h: .92, b: .95, oben: [30, 28, 29], unten: [38, 35, 35] },
  auge: { r: 1.0, iris: [30, 20, 14], ring: [34, 32, 34] }, beinfarbe: [40, 36, 37],
  farben: { kopf: [124, 130, 140], ruecken: [122, 128, 138], schulter: [120, 126, 136], buerzel: [192, 92, 48], oberschwanz: [194, 92, 46], brust: [214, 112, 54], bauch: [238, 228, 214], flanke: [220, 142, 90], steiss: [232, 198, 164], kehle: [214, 112, 54], kinn: [214, 112, 54], halsseite: [124, 130, 140], nacken: [126, 132, 142], scheitel: [134, 140, 149] },
  schwinge: { hand: { c: [80, 71, 64], saum: [132, 118, 105] }, arm: { c: [84, 75, 67], saum: [140, 126, 112] }, schirm: { c: [86, 77, 69], saum: [156, 140, 124] }, handdecken: { c: [80, 72, 65] }, daumen: { c: [72, 66, 61] }, grosse: { c: [88, 82, 78], saum: [146, 136, 126] }, mittlere: { c: [100, 102, 107] }, kleine: { c: [112, 117, 126] }, unter: { c: [216, 158, 112] } },
  schwanzfedern: { alle: { c: [194, 91, 45] }, innen: { c: [92, 56, 40] }, aussen: { c: [198, 94, 46] } },
  extra: maske(1),
  wesen: { schwanz: 0.3, gang: "huepfen", schlag: 13, wippen: .7, zittern: 1, gewichte: { knicksen: 1.4, singen: 2.4, picken: 1.4 } },
  kleider: {
    w: { extra(o) {}, farben: { kopf: [142, 124, 105], ruecken: [140, 121, 101], schulter: [140, 121, 101], brust: [214, 180, 144], bauch: [234, 224, 208], flanke: [216, 184, 150], steiss: [232, 196, 160], kehle: [230, 218, 200], kinn: [232, 221, 204], halsseite: [160, 140, 118], nacken: [140, 121, 101], scheitel: [136, 117, 98], wange: [164, 144, 122], ohr: [148, 128, 107] }, auge: { ring: [226, 212, 190] }, schwinge: { mittlere: { c: [122, 105, 88] }, kleine: { c: [134, 115, 96] }, grosse: { c: [106, 91, 77], saum: [170, 148, 122] } } },
    winter: { extra: maske(.8), farben: { kehle: [120, 108, 98], kinn: [96, 86, 80], ruecken: [132, 124, 116], nacken: [134, 127, 120], scheitel: [136, 129, 121], kopf: [134, 126, 118], brust: [210, 134, 84] }, muster: { brust: { art: "saum", farbe: [232, 196, 160], staerke: .15 }, wange: { art: "saum", farbe: [120, 108, 96], staerke: .3 } } } },
};
