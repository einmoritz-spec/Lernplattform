/* Hausrotschwanz: Männchen schiefergrau mit rußschwarzem Gesicht und hellem Flügelfeld, Weibchen graubraun. Knickst und zittert mit dem rostroten Schwanz */
/* rußschwarzes Gesicht und Brust, nach unten weich ins Grau, je nach Kleid mehr oder weniger deckend */
const russ = k => function (o) { const t = 8 * (o.zufall - .5);
  const e1 = Math.hypot((o.dx - .35) / 1.1, (o.dy + .42) / .72) - 1, e2 = Math.hypot((o.x - 2.3) / 1.2, (o.y - 3.95) / 1.25, o.z / 1.5) - 1;
  const d = Math.min(e1, e2) + (o.rauschen(5) - .5) * .35;
  if (o.unten > .15 || o.Z.kopf > .3) o.misch([30 + t, 30 + t, 34 + t], o.auf(.28, -.18, d) * o.auf(.42, .1, o.dy) * k);
  o.misch([24, 23, 26], o.auf(.2, -.2, Math.hypot((o.dx - .3) / .75, (o.dy + .18) / .42) - 1) * o.auf(.3, .08, o.dy) * k); };
module.exports = {
  id: "hausrotschwanz", name: "Hausrotschwanz", laenge_cm: 14.5,
  gestalt: { rumpf: [.92, .84, .86], haltung: 29, kopf: .88, hals: [.49, .34], ruecken: .5, kehle: -.40, woelbung: -.33, bein: 1.12, beindicke: .72 },
  schwanz: { l: 1.3, b: .95, winkel: -44 },
  fluegel: { l: 1.09, spitz: .5, g: 1.2, hoch: .38, fall: -.1 },
  schnabel: { l: .90, h: .92, b: .95, oben: [28, 27, 28], unten: [34, 32, 33] },
  auge: { r: .98, iris: [30, 20, 14], ring: [40, 39, 41] }, beinfarbe: [36, 34, 36],
  farben: { kopf: [78, 82, 91], ruecken: [92, 97, 106], schulter: [92, 97, 106], buerzel: [172, 84, 48], oberschwanz: [178, 86, 48], brust: [88, 89, 94], bauch: [152, 149, 148], flanke: [92, 92, 97], steiss: [206, 150, 112], kehle: [60, 61, 66], kinn: [56, 57, 62], halsseite: [82, 86, 94], nacken: [94, 99, 108], scheitel: [98, 103, 112], stirn: [84, 88, 96], zuegel: [26, 26, 28], ohr: [62, 64, 70], wange: [50, 51, 56], bart: [48, 49, 54], augenstrich: [40, 41, 45] },
  schwinge: { hand: { c: [58, 54, 55], saum: [102, 98, 98] }, arm: { c: [168, 166, 163], aussen: [208, 206, 202], aussenstark: .75, basis: [96, 94, 94], basislang: .25, spitze: [70, 67, 68], spitzelang: .24 }, schirm: { c: [66, 63, 64], aussen: [150, 147, 144], aussenstark: .45 }, handdecken: { c: [54, 51, 53] }, daumen: { c: [44, 43, 46] }, grosse: { c: [58, 57, 61], saum: [104, 105, 111] }, mittlere: { c: [70, 73, 80] }, kleine: { c: [84, 88, 96] }, unter: { c: [118, 117, 120] } },
  schwanzfedern: { alle: { c: [178, 84, 45] }, innen: { c: [86, 54, 42] }, aussen: { c: [182, 86, 46] } },
  extra: russ(1),
  wesen: { schwanz: 0.35, gang: "huepfen", schlag: 13, wippen: 1, zittern: 1, gewichte: { knicksen: 4, singen: 2, picken: 1.6 } },
  kleider: {
    w: { extra(o) {}, farben: { kopf: [118, 106, 96],  ruecken: [118, 106, 96], schulter: [118, 106, 96], brust: [140, 127, 116], bauch: [168, 157, 146], flanke: [144, 131, 120], steiss: [212, 168, 132], kehle: [148, 136, 125], kinn: [150, 138, 127], halsseite: [128, 116, 106], nacken: [118, 106, 96], scheitel: [114, 102, 92], stirn: [118, 106, 96], zuegel: [122, 110, 100], augenstrich: [118, 106, 96], ohr: [126, 113, 102], wange: [134, 121, 110], bart: [138, 126, 115] }, auge: { ring: [170, 156, 142] }, schwinge: { hand: { c: [88, 78, 70], saum: [130, 118, 106] }, arm: { c: [92, 82, 73], saum: [142, 129, 116], aussen: null, basis: null, spitze: null }, schirm: { c: [96, 85, 76], saum: [148, 135, 121], aussen: null }, handdecken: { c: [90, 80, 71] }, daumen: { c: [86, 76, 68] }, grosse: { c: [100, 89, 80], saum: [146, 133, 119] }, mittlere: { c: [108, 97, 87] }, kleine: { c: [114, 102, 92] }, unter: { c: [170, 157, 144] } } },
    winter: { extra: russ(.6), farben: { brust: [66, 66, 70], kehle: [48, 48, 52], kinn: [52, 52, 56], bauch: [146, 142, 140], wange: [54, 54, 58], ohr: [62, 62, 66] }, muster: { brust: { art: "saum", farbe: [104, 102, 102], staerke: .45 }, kehle: { art: "saum", farbe: [82, 80, 80], staerke: .3 } } } },
};
