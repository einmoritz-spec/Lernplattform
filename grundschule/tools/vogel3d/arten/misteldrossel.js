/* Misteldrossel: größte heimische Drossel, graubraun, sehr aufrecht, runde schwarze Flecken auf hellem Bauch, helle Schwanzecken */
module.exports = {
  id: "misteldrossel", name: "Misteldrossel", laenge_cm: 27.5,
  gestalt: { rumpf: [1.14, .80, .81], haltung: 28, kopf: .68, hals: [.61, .80], ruecken: .42, kehle: -.45, woelbung: -.33, scheitel: -.03, stirn: 0, bein: 1.05, beindicke: .85 },
  schwanz: { l: 1.5, b: 1.12, winkel: -48 },
  fluegel: { l: .93, spitz: .4, g: 1.33, hoch: .45, fall: -.12 },
  schnabel: { l: 1.05, h: 1.35, b: 1.15, bogen: .10, oben: [72, 62, 52], unten: [176, 150, 106] },
  auge: { r: .92, iris: [36, 24, 16], ring: [214, 204, 180] }, beinfarbe: [198, 164, 126],
  farben: { kopf: [162, 152, 130], ruecken: [134, 121, 99], schulter: [132, 119, 97], buerzel: [142, 130, 106], oberschwanz: [132, 121, 101], brust: [232, 219, 192], bauch: [240, 236, 224], flanke: [228, 216, 190], steiss: [238, 234, 222], kehle: [240, 236, 224], kinn: [240, 236, 224], halsseite: [134, 124, 105], nacken: [128, 119, 102], scheitel: [122, 113, 97], stirn: [130, 121, 104], zuegel: [204, 196, 176], ueberauge: [186, 176, 154], augenstrich: [138, 128, 110], ohr: [176, 166, 144], wange: [212, 204, 184], bart: [150, 138, 118] },
  muster: {},
  extra(o) {
    const g = o.auf, P = [58, 46, 35];
    /* heller Wangenfleck, dunkler Fleck am hinteren Ohrrand, heller Augenring */
    if (o.Z.kopf > .3) { o.misch([226, 219, 200], g(1.1, .6, Math.hypot((o.dx - .02) / .55, (o.dy + .30) / .34)) * .9);
      o.misch([66, 54, 40], g(1.15, .7, Math.hypot((o.dx + .80) / .24, (o.dy + .36) / .34)) * .6);
      o.misch([120, 108, 88], g(1.2, .6, Math.hypot((o.dx - .02) / .22, (o.dy + .62) / .28)) * .7); }
    if (o.z > .45) o.misch([214, 204, 182], g(1.2, 1.8, o.x) * g(4.1, 4.4, o.y) * g(5.0, 4.7, o.y) * (o.Z.kopf < .6 || o.dy < -.55 ? 1 : 0));
    const vorn = o.unten > .45 && o.x > -1.35 && (o.Z.kopf < .4 || o.dy < -.66), mitte = o.z < .22 && o.y > 4.5 && o.x > 1.3;
    if (vorn) o.misch([230, 208, 164], g(2.4, 3.0, o.y) * g(4.4, 3.8, o.y) * .7);
    if (vorn && !mitte) { const hals = g(3.7, 4.4, o.y); o.m = { art: "tropfen", farbe: P, staerke: 1, abstand: .31 - .08 * hals + .06 * g(3.0, 2.4, o.y), gross: 1.25 + .95 * g(3.2, 4.1, o.y) - .15 * g(3.0, 2.4, o.y) }; }
    else if (o.Z.kopf > .5 && o.dy < 0 && o.dy > -.65 && o.dx < .3 && o.dx > -.9) o.m = { art: "strich", farbe: [96, 84, 68], staerke: .35, abstand: .22 };
  },
  schwinge: { hand: { c: [96, 88, 74], saum: [186, 176, 154] }, arm: { c: [104, 95, 80], saum: [172, 162, 139] }, schirm: { c: [112, 102, 86], saum: [180, 169, 146] }, handdecken: { c: [98, 90, 76], saum: [186, 176, 154] }, daumen: { c: [94, 86, 72] }, grosse: { c: [112, 103, 87], saum: [186, 175, 152] }, mittlere: { c: [116, 107, 90], saum: [186, 175, 152] }, kleine: { c: [122, 112, 95] }, unter: { c: [242, 239, 230], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [190, 182, 168] } } },
  schwanzfedern: { alle: { c: [122, 113, 96] }, innen: { c: [122, 113, 96] }, aussen: { c: [126, 117, 100], spitze: [240, 237, 228] } },
  wesen: { lied: "floete", gang: "laufen", schlag: 6, wippen: 0, gewichte: { singen: 2, picken: 3 } },
};
