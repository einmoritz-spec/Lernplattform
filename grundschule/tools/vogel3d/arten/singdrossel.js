/* Singdrossel: warmbraun, Brust rahmgelb mit dunklen Pfeilflecken, Unterflügel ockergelb */
module.exports = {
  id: "singdrossel", name: "Singdrossel", laenge_cm: 21,
  gestalt: { rumpf: [1.07, .78, .79], haltung: 25, kopf: .75, hals: [.62, .74], ruecken: .42, kehle: -.45, woelbung: -.34, scheitel: 0, stirn: 0, bein: 1.1, beindicke: .85 },
  schwanz: { l: 1.3, b: 1.12, winkel: -48 },
  fluegel: { l: .93, spitz: .4, g: 1.33, hoch: .44, fall: -.12 },
  schnabel: { l: 1.08, h: 1.3, b: 1.15, bogen: .10, oben: [74, 60, 48], unten: [182, 142, 92] },
  auge: { r: .92, iris: [38, 24, 16], ring: [206, 184, 150] }, beinfarbe: [206, 160, 132],
  farben: { kopf: [150, 122, 88], ruecken: [124, 98, 70], schulter: [124, 98, 70], buerzel: [128, 104, 74], oberschwanz: [124, 98, 70], brust: [226, 198, 150], bauch: [240, 235, 222], flanke: [228, 208, 172], steiss: [240, 235, 224], kehle: [240, 230, 210], kinn: [240, 232, 214], halsseite: [130, 104, 75], nacken: [124, 98, 70], scheitel: [122, 95, 67], stirn: [128, 101, 72], zuegel: [176, 150, 116], ueberauge: [168, 140, 104], augenstrich: [122, 98, 74], ohr: [160, 130, 95], wange: [196, 168, 128], bart: [84, 62, 44] },
  muster: {},
  extra(o) {
    const g = o.auf, P = [58, 40, 28];
    /* Gesicht: dunkler Saum um die Ohrdecken, heller Fleck darin, Bartstreif, heller Augenring */
    if (o.Z.kopf > .3) { const e = Math.hypot((o.dx + .50) / .58, (o.dy + .30) / .36); o.misch([96, 72, 50], Math.exp(-Math.pow((e - 1) / .22, 2)) * g(.15, -.2, o.dx) * .8); o.misch([206, 180, 138], g(.5, .2, Math.hypot((o.dx + .28) / .38, (o.dy + .34) / .18)) * .7);
      const t = (o.dx - .55) / -1.15, b = o.dy - (-.38 - .34 * t); o.misch([236, 224, 198], Math.exp(-Math.pow((b + .02) / .11, 4)) * g(-.1, .1, t) * g(1.1, .8, t)); o.misch([80, 58, 40], Math.exp(-Math.pow((b + .20) / .075, 4)) * g(.05, .25, t) * g(1.2, .9, t)); }
    if (o.z > .45) o.misch([208, 178, 130], g(1.2, 1.8, o.x) * g(4.1, 4.4, o.y) * g(5.0, 4.7, o.y) * (o.Z.kopf < .6 || o.dy < -.55 ? 1 : 0));
    /* Brust rahmgelb, zum Bauch weiß, Pfeilflecken bis an die Kehlseiten */
    const vorn = o.unten > .45 && o.x > -1.2 && (o.Z.kopf < .4 || o.dy < -.66), mitte = o.z < .24 && o.y > 4.5 && o.x > 1.3;
    if (vorn) o.misch([232, 196, 132], g(2.6, 3.2, o.y) * g(4.5, 3.9, o.y) * g(.3, .8, o.z) * .6);
    if (vorn && o.x > 1.2) o.misch([232, 208, 158], g(4.75, 4.35, o.y) * g(3.9, 4.3, o.y) * .8);
    if (vorn && !mitte) { const hals = g(3.7, 4.4, o.y), bauch = g(2.9, 2.2, o.y); o.m = { art: "tropfen", farbe: P, staerke: 1 - .25 * bauch, abstand: .25 - .07 * hals + .05 * bauch, gross: 1.1 + .65 * g(3.2, 4.1, o.y) - .25 * bauch }; }
    else if (o.Z.kopf > .5 && o.dy < .1 && o.dy > -.6 && o.dx < .3 && o.dx > -1) o.m = { art: "strich", farbe: [96, 72, 50], staerke: .45, abstand: .2 };
  },
  schwinge: { hand: { c: [98, 78, 58], saum: [154, 122, 84] }, arm: { c: [108, 85, 62], saum: [146, 116, 80] }, schirm: { c: [114, 90, 65] }, handdecken: { c: [102, 81, 60] }, daumen: { c: [100, 80, 59] }, grosse: { c: [116, 92, 66], spitze: [196, 158, 104] }, mittlere: { c: [118, 94, 67], spitze: [200, 164, 112] }, kleine: { c: [122, 97, 69] }, unter: { c: [218, 168, 98], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [190, 160, 124] } } },
  schwanzfedern: { alle: { c: [121, 96, 69] }, innen: { c: [120, 95, 68] }, aussen: { c: [122, 98, 71] } },
  wesen: { lied: "floete", gang: "laufen", schlag: 8, wippen: 0, gewichte: { singen: 3, picken: 3 } },
};
