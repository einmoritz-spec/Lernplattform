/* Kohlmeise: schwarzer glänzender Kopf mit weißen Wangen, gelbe Unterseite mit schwarzem Bauchstreif, moosgrüner Rücken, blaugraue Flügel mit weißer Binde */
const W = [238, 239, 234], S = [27, 29, 36], GELB = [218, 192, 58];
const kohl = (breit) => function (o) {
  const { dx, dy, z } = o, r = (o.zufall - .5) * .06;
  if (o.y > 4.15) {
    /* weiße Wange: Dreieck vom Schnabelwinkel bis hinter das Ohr, oben am Auge gerade abgeschnitten */
    const w = Math.max(dy + .09 + .05 * dx, -(dy + .86 - .52 * Math.max(0, dx + .2)), dx - .60, -(dx + 1.16 + .12 * Math.sin(dy * 4)));
    o.misch(W, o.auf(.03, -.04, w + r) * o.auf(.28, .42, z));
  }
  /* schwarzer Kragen hinter der Wange, dahinter gleich der grüne Rücken mit hellem Nackenfleck */
  if (o.y > 4.0) { const c = Math.max(dx + 1.12, -(dx + 1.42)); o.misch(S, o.auf(.05, -.05, c + r) * o.auf(-1.15, -1.0, dy)); o.misch([118, 128, 70], o.auf(-1.40, -1.55, dx + r)); o.misch(S, o.auf(-.84, -.92, dy + r) * o.auf(-1.25, -1.12, dy) * o.auf(-1.4, -1.3, dx)); }
  /* Kehle und Bauchstreif */
  const b = breit * (o.y > 3.4 ? 1.25 + .5 * o.auf(3.4, 4.2, o.y) : 1);
  o.misch(S, o.auf(b + .07, b - .05, z + r + .05 * o.rauschen(5)) * o.auf(-1.5, -1.1, o.x) * o.auf(.1, .4, o.unten) * o.auf(4.7, 4.5, o.y));
};
module.exports = {
  id: "kohlmeise", name: "Kohlmeise", laenge_cm: 14,
  gestalt: { woelbung: -.22, rumpf: [1.04, .86, .89], haltung: 13, kopf: .97, scheitel: .05, stirn: .05, bein: .98, beindicke: 1.1, ruecken: .6, hals: [.14, .12], kehle: .1 },
  schwanz: { l: 1.42, b: 1.0, winkel: -50, kerbe: .05 }, fluegel: { hoch: .4, fall: -.12, g: 1.15, l: 1.15, spitz: .08 },
  schnabel: { l: .50, h: 1.12, b: 1.05, kegel: .5, oben: [36, 36, 40], unten: [56, 58, 64] }, auge: { r: .92, iris: [38, 24, 18], ring: [26, 28, 34] }, beinfarbe: [98, 112, 132], krallen: [58, 62, 72],
  farben: { ruecken: [118, 128, 70], schulter: [112, 124, 74], buerzel: [120, 134, 124], oberschwanz: [104, 124, 146], bauch: GELB, brust: GELB, flanke: [204, 188, 80], steiss: [232, 232, 222], hose: [206, 200, 160], halsseite: [112, 124, 74], kopf: S, kehle: S, ring: S },
  schiller: { kopf: .25, scheitel: .3, a: [50, 66, 110], b: [30, 34, 46] },
  schwinge: { hand: { c: [56, 64, 76], aussen: [140, 158, 176], aussenstark: .8 }, arm: { c: [54, 64, 78], aussen: [116, 138, 160], aussenstark: .8 }, schirm: { c: [70, 80, 90], saum: [196, 202, 190], saumbreit: .25 }, handdecken: { c: [66, 80, 100] }, daumen: { c: [60, 72, 90] }, grosse: { c: [78, 98, 122], spitze: W, spitzelang: .26 }, mittlere: { c: [92, 112, 134] }, kleine: { c: [96, 116, 136] }, unter: { c: [206, 208, 206] } },
  schwanzfedern: { alle: { c: [68, 86, 112], aussen: [98, 122, 152], aussenstark: .6 }, aussen: { c: [96, 106, 120], aussen: W, aussenstark: 1, spitze: W, spitzelang: .2 } },
  extra: kohl(.30),
  wesen: { lied: "meise", schwanz: .3, hang: .3, schlag: 16, gewichte: { singen: 2, picken: 1.6 } },
  kleider: { w: { farben: { bauch: [212, 190, 78], brust: [212, 188, 74] }, extra: kohl(.15) } }
};
