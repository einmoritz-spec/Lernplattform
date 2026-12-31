/* Rotdrossel: kleinste Drossel, breiter heller Überaugenstreif, rostrote Flanken und Unterflügel, gestrichelte Brust */
module.exports = {
  id: "rotdrossel", name: "Rotdrossel", laenge_cm: 21,
  gestalt: { rumpf: [1.06, .79, .80], haltung: 22, kopf: .76, hals: [.59, .68], ruecken: .45, kehle: -.40, woelbung: -.32, scheitel: 0, stirn: 0, bein: 1.0, beindicke: .82 },
  schwanz: { l: 1.27, b: 1.12, winkel: -48 },
  fluegel: { l: .93, spitz: .4, g: 1.33, hoch: .45, fall: -.12 },
  schnabel: { l: 1.03, h: 1.28, b: 1.15, bogen: .10, oben: [62, 50, 40], unten: [204, 164, 76] },
  auge: { r: .90, iris: [34, 22, 14], ring: [210, 190, 156] }, beinfarbe: [198, 148, 116],
  farben: { kopf: [118, 94, 70], ruecken: [102, 82, 62], schulter: [102, 82, 62], buerzel: [106, 87, 67], oberschwanz: [100, 81, 62], brust: [236, 224, 198], bauch: [243, 240, 232], flanke: [236, 224, 200], steiss: [242, 239, 231], kehle: [241, 234, 216], kinn: [242, 236, 220], halsseite: [110, 90, 69], nacken: [102, 82, 62], scheitel: [92, 73, 55], stirn: [100, 80, 60], zuegel: [92, 74, 57], ueberauge: [240, 226, 190], augenstrich: [76, 58, 44], ohr: [104, 82, 61], wange: [150, 124, 92], bart: [70, 52, 39] },
  muster: {},
  extra(o) {
    const g = o.auf, P = [66, 48, 36], C = [242, 230, 196];
    if (o.Z.kopf > .3) {
      /* dunkle Ohrdecken */
      o.misch([92, 72, 52], g(1.15, .8, Math.hypot((o.dx + .35) / .75, (o.dy + .24) / .34)) * .85);
      /* breiter cremefarbener Überaugenstreif */
      const l = o.dy - (.30 - .20 * g(-.3, -1.4, o.dx)); o.misch(C, Math.exp(-Math.pow(l / .14, 4)) * g(-1.6, -1.2, o.dx) * g(.85, .55, o.dx) * g(.2, .4, o.z));
      /* Bartstreif unter der Wange, darunter dunkler Kehlstrich */
      const t = (o.dx - .65) / -1.35, b = o.dy - (-.40 - .42 * t); o.misch(C, Math.exp(-Math.pow(b / .14, 4)) * g(-.1, .1, t) * g(1.1, .85, t)); o.misch([84, 62, 44], Math.exp(-Math.pow((b + .22) / .07, 4)) * g(.1, .3, t) * g(1.15, .9, t));
    }
    if (o.z > .45) o.misch([226, 214, 186], g(1.3, 1.9, o.x) * g(4.0, 4.3, o.y) * g(4.9, 4.6, o.y) * (o.Z.kopf < .6 || o.dy < -.55 ? 1 : 0));
    /* Rostrot nur an der Flanke unter dem Flügel */
    const rost = g(1.45, .85, Math.hypot((o.x + .25) / 1.5, (o.y - 3.05) / .82)) * g(.55, .9, o.z);
    o.misch([172, 76, 40], rost);
    const vorn = o.unten > .45 && o.x > -1.2 && (o.Z.kopf < .4 || o.dy < -.70), mitte = o.z < .24 && o.y > 4.5 && o.x > 1.3;
    if (vorn && !mitte && rost < .35) { const bauch = g(2.8, 2.2, o.y); if (bauch < .75) o.m = { art: "strich", farbe: P, staerke: 1 - .4 * bauch, abstand: .19, gross: 1.1 + .35 * g(3.2, 4.1, o.y) }; }
  },
  schwinge: { hand: { c: [80, 65, 51], saum: [142, 118, 90] }, arm: { c: [88, 71, 55], saum: [138, 114, 86] }, schirm: { c: [94, 76, 58], saum: [160, 136, 104] }, handdecken: { c: [80, 65, 51] }, daumen: { c: [78, 63, 50] }, grosse: { c: [94, 76, 58], spitze: [192, 166, 126] }, mittlere: { c: [96, 78, 60], spitze: [180, 152, 114] }, kleine: { c: [100, 81, 62] }, unter: { c: [204, 88, 44], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [172, 134, 106] } } },
  schwanzfedern: { alle: { c: [94, 77, 60] }, innen: { c: [92, 75, 58] }, aussen: { c: [96, 79, 62] } },
  wesen: { lied: "floete", gang: "laufen", schlag: 8, wippen: 0, gewichte: { singen: .6, picken: 3 } },
};
