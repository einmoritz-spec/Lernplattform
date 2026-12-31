/* Seidenschwanz: füllig, seidig rosabraun, lange Haube, schwarze Maske und Kehle, rostrote Unterschwanzdecken, grauer Bürzel, gelbe Schwanzbinde, weiße und rote Flügelzeichen */
const K = [160, 130, 114], SW = [28, 26, 28], W = [230, 226, 216], GE = [230, 194, 44], RO = [186, 46, 36], GRAU = [126, 122, 124], ROST = [158, 78, 46];
module.exports = {
  id: "seidenschwanz", name: "Seidenschwanz", laenge_cm: 19, unruhe: .3, sparen: 1.5,
  gestalt: { woelbung: -.22, nacken: .2, rumpf: [1.2, .75, .82], haltung: 20, kopf: .83, hals: [.40, .36], ruecken: .45, kehle: .15, stirn: .02, haube: .95, haubeauf: .08, bein: .72, beindicke: 1.1 },
  schwanz: { l: 1.08, b: 1.12, winkel: -45 }, fluegel: { l: .96, neig: -.055, spitz: .35, hoch: .6, fall: -.12, g: 1.3 },
  schnabel: { l: .62, h: 1.1, b: 1.3, kegel: .25, haken: .12, oben: [34, 30, 32], unten: [70, 62, 62], spitze: [28, 26, 28], spitzeab: .7 },
  auge: { r: .95, iris: [56, 24, 16], ring: [30, 27, 28] }, beinfarbe: [62, 54, 52], krallen: [36, 32, 32],
  farben: { ruecken: [134, 110, 96], schulter: [130, 108, 96], buerzel: GRAU, oberschwanz: [118, 116, 120], bauch: [176, 166, 158], brust: [170, 142, 126], flanke: [164, 146, 134], steiss: ROST, hose: [150, 136, 126], halsseite: K, nacken: [142, 116, 100], kopf: K, kehle: K, wange: [176, 122, 92], scheitel: [150, 114, 96], stirn: [146, 74, 44], ueberauge: [160, 100, 70], zuegel: SW, ring: [160, 100, 70] },
  schwinge: { hand: { c: SW, nach: i => i > 0 ? { saum: GE, saumbreit: i > 3 ? .34 : .26, spitze: W, spitzelang: .045 } : {} }, arm: { c: [42, 38, 42], basis: [96, 88, 90], basislang: .3, spitze: RO, spitzelang: .10, saum: null }, schirm: { c: [112, 94, 88] }, handdecken: { c: SW, spitze: W, spitzelang: .26 }, daumen: { c: SW }, grosse: { c: [66, 58, 62] }, mittlere: { c: [122, 100, 90] }, kleine: { c: [132, 108, 94] }, unter: { c: [170, 162, 158] } },
  schwanzfedern: { alle: { c: SW, basis: GRAU, basislang: .42, spitze: GE, spitzelang: .17 } },
  extra(o) { const { dx, dy } = o;
    /* Bauch nach hinten grau, Unterschwanz rostrot */
    if (o.unten > .3) o.misch([168, 164, 164], o.auf(.6, -.8, o.x) * o.auf(3.4, 2.8, o.y) * .7);
    o.misch(ROST, o.unten * o.auf(-.1, -.5, o.x)); /* weit genug nach vorn, damit es unter dem Flügel zu sehen ist */
    if (o.Z.kopf < .2) return;
    /* Rostgesicht vorn, weich auslaufend */
    o.misch([164, 90, 54], o.auf(-.5, .35, dx) * o.auf(-.8, -.3, dy) * o.auf(.75, .35, dy) * .7);
    /* Maske: vom Schnabel durchs Auge, hinten spitz aufwärts */
    const mitte = dx > 0 ? .02 * dx : -.26 * dx, halb = dx > 0 ? .17 - .02 * dx : .17 * o.auf(-1.25, -.35, dx) + .02;
    o.misch(SW, o.auf(halb + .045, halb - .015, Math.abs(dy - mitte)) * o.auf(-1.3, -1.1, dx));
    /* weißer Bartansatz und Fleck unter dem hinteren Auge */
    o.misch(W, o.auf(.075, .035, Math.abs(dy + .24 - .06 * (dx - .4))) * o.auf(.05, .2, dx) * o.auf(.9, .7, dx));
    o.misch(W, o.auf(1, .6, Math.hypot((dx + .16) / .16, (dy + .2) / .06)));
    /* schwarzer Kehlfleck */
    o.misch(SW, o.auf(1.08, .9, Math.hypot((dx - .62) / .42, (dy + .60) / .30)) * o.auf(-.27, -.34, dy));
    /* Kinn schwarz bis an den Unterschnabel */
    o.misch(SW, o.auf(.66, .8, dx) * o.auf(-.13, -.19, dy) * o.auf(-.75, -.55, dy) * o.auf(.45, .3, o.z)); },
  wesen: { lied: "fein", schlag: 14, gewichte: { singen: 1 } }
};
