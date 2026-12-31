/* Wacholderdrossel: grauer Kopf und Bürzel, kastanienbrauner Rücken, schwarzer Schwanz, ockergelbe gefleckte Brust */
module.exports = {
  id: "wacholderdrossel", name: "Wacholderdrossel", laenge_cm: 24.5,
  gestalt: { rumpf: [1.11, .78, .79], haltung: 24, kopf: .71, hals: [.61, .75], ruecken: .45, kehle: -.45, woelbung: -.34, scheitel: 0, stirn: 0, bein: 1.02, beindicke: .85 },
  schwanz: { l: 1.48, b: 1.12, winkel: -48 },
  fluegel: { l: .93, spitz: .4, g: 1.33, hoch: .44, fall: -.12 },
  schnabel: { l: 1.05, h: 1.32, b: 1.15, bogen: .10, oben: [186, 138, 52], unten: [222, 172, 72] },
  auge: { r: .82, iris: [34, 22, 14], ring: [186, 160, 98] }, beinfarbe: [70, 54, 44],
  farben: { kopf: [136, 94, 72], ruecken: [136, 94, 72], schulter: [134, 92, 70], buerzel: [152, 158, 168], oberschwanz: [146, 152, 162], brust: [222, 176, 108], bauch: [242, 238, 230], flanke: [232, 214, 188], steiss: [240, 237, 230], kehle: [230, 196, 134], kinn: [232, 208, 158], halsseite: [136, 94, 72], nacken: [136, 94, 72], scheitel: [142, 148, 158], stirn: [138, 143, 152], zuegel: [74, 72, 76], ueberauge: [168, 172, 178], augenstrich: [112, 114, 122], ohr: [138, 143, 152], wange: [142, 145, 150], bart: [54, 46, 42] },
  muster: {},
  extra(o) {
    const g = o.auf, P = [40, 30, 24];
    /* Grau läuft vom Scheitel durchgehend über den Nacken bis an den braunen Mantel */
    const grau = g(.3, .8, o.x + (o.y - 4.6) * .4) * g(4.25, 4.65, o.y) * Math.max(g(.3, .7, o.oben), g(.3, .6, o.Z.kopf) * g(-.62, -.45, o.dy));
    o.misch([142, 148, 160], grau);
    if (o.z > .45) o.misch([190, 170, 146], g(1.3, 1.9, o.x) * g(4.0, 4.3, o.y) * g(4.9, 4.6, o.y) * (o.Z.kopf < .6 || o.dy < -.55 ? 1 : 0));
    /* schmaler dunkler Zügel bis ans Auge */
    if (o.Z.kopf > .3) o.misch([44, 40, 42], Math.exp(-Math.pow((o.dy + .04) / .095, 4)) * g(-.30, -.12, o.dx) * g(1.15, .9, o.dx));
    if (o.Z.kopf > .3) o.misch([74, 72, 78], g(1.2, .6, Math.hypot((o.dx + .15) / .55, (o.dy + .20) / .24)) * .6);
    const vorn = o.unten > .45 && o.x > -1.4 && (o.Z.kopf < .4 || o.dy < -.62), mitte = o.z < .22 && o.y > 4.55 && o.x > 1.3;
    if (vorn) o.misch([224, 178, 112], g(2.7, 3.2, o.y) * g(4.9, 4.4, o.y) * g(-.2, .5, o.x) * .5);
    if (vorn && !mitte) { const hals = g(3.7, 4.4, o.y), seite = g(.7, 1.1, o.z), bauch = g(2.9, 2.3, o.y) * (1 - seite); if (bauch < .7) o.m = { art: "tropfen", farbe: P, staerke: .95 - .25 * bauch, abstand: .20 - .02 * hals + .04 * g(3.0, 2.4, o.y), gross: 1.15 + 1.0 * g(3.2, 4.1, o.y) - .15 * seite }; }
    else if (o.Z.scheitel > .5) o.m = { art: "strich", farbe: [78, 82, 92], staerke: .35, abstand: .2 };
  },
  schwinge: { hand: { c: [50, 45, 45], saum: [120, 116, 116] }, arm: { c: [62, 52, 48], saum: [118, 96, 84] }, schirm: { c: [92, 66, 54], saum: [138, 112, 96] }, handdecken: { c: [52, 47, 47], saum: [116, 112, 112] }, daumen: { c: [48, 44, 44] }, grosse: { c: [120, 86, 68], saum: [142, 130, 126] }, mittlere: { c: [130, 90, 70], saum: [134, 104, 88] }, kleine: { c: [138, 96, 74] }, unter: { c: [246, 244, 240], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [176, 172, 168] } } },
  schwanzfedern: { alle: { c: [38, 36, 39] }, innen: { c: [36, 34, 37] }, aussen: { c: [40, 38, 41], spitze: [112, 112, 118] } },
  wesen: { lied: "floete", gang: "laufen", schlag: 6, wippen: 0, gewichte: { singen: 1, picken: 3, warnen: 1.4 } },
};
