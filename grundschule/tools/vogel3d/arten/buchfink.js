/* Buchfink, Männchen im Prachtkleid: blaugrauer Kopf, rosabraune Unterseite, zwei weiße Flügelbinden, grünlicher Bürzel, Kegelschnabel */
const W = [240, 236, 226], S = [48, 42, 38];
module.exports = {
  id: "buchfink", name: "Buchfink", laenge_cm: 15.5,
  gestalt: { rumpf: [1.12, .90, .90], haltung: 20, kopf: .90, hals: [.05, -.05], scheitel: .06, stirn: .02, bein: .95, beindicke: .9 },
  schwanz: { l: 1.45, b: 1.05, winkel: -52, kerbe: .22 }, fluegel: { l: 1.24, spitz: .2 },
  schnabel: { l: .72, h: .95, b: .95, kegel: .72, oben: [92, 108, 128], unten: [128, 142, 156], spitze: [50, 54, 62], spitzeab: .7 }, auge: { r: .98, iris: [40, 26, 18], ring: [70, 52, 44] }, beinfarbe: [130, 98, 84],
  farben: { ruecken: [122, 82, 58], schulter: [112, 82, 64], buerzel: [120, 130, 74], oberschwanz: [100, 108, 98], bauch: [214, 190, 176], brust: [192, 124, 98], flanke: [186, 134, 110], steiss: [232, 226, 214], hose: [200, 180, 165], nacken: [104, 122, 142], halsseite: [150, 116, 104], kopf: [188, 116, 88], scheitel: [106, 126, 148], stirn: [44, 42, 44], kehle: [192, 118, 90], wange: [190, 116, 86], ohr: [186, 114, 86], zuegel: [170, 104, 80], ueberauge: [150, 114, 100], ring: [200, 134, 106] },
  schwinge: { hand: { c: S, aussen: [186, 178, 120], aussenstark: .7, basis: W, basislang: .30, nach: i => i > 7 ? { basis: null } : {} }, arm: { c: S, basis: W, basislang: .34, aussen: [150, 140, 96], aussenstark: .6 }, schirm: { c: [62, 52, 46], saum: [170, 136, 100], saumbreit: .3 }, handdecken: { c: [40, 36, 34] }, daumen: { c: [40, 36, 34] }, grosse: { c: [40, 36, 34], spitze: W, spitzelang: .24 }, mittlere: { c: W }, kleine: { c: [92, 104, 118], nach: i => i < 2 ? { c: W } : {} }, unter: { c: [220, 214, 204] } },
  schwanzfedern: { alle: { c: S }, innen: { c: [100, 104, 104] }, 4: { spitze: W, spitzelang: .3 }, aussen: { c: S, aussen: W, spitze: W, spitzelang: .5 } },
  wesen: { schlag: 18, gang: "laufen", gewichte: { knicksen: .2, singen: 2 } },
  kleider: { w: { farben: { ruecken: [120, 108, 86], schulter: [112, 102, 84], bauch: [212, 204, 190], brust: [178, 164, 146], flanke: [176, 160, 142], nacken: [122, 114, 98], halsseite: [150, 140, 122], kopf: [148, 136, 116], scheitel: [116, 104, 84], stirn: [120, 108, 88], kehle: [186, 176, 160], wange: [160, 148, 130], ohr: [146, 132, 112], zuegel: [156, 144, 126], ueberauge: [168, 158, 140], ring: [186, 176, 158] }, schnabel: { oben: [120, 104, 92], unten: [160, 140, 124] } } }
};
