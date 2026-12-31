/* Amsel: Männchen schwarz mit orangegelbem Schnabel und Lidring, Weibchen dunkelbraun mit heller, gestrichelter Kehle. Läuft und hüpft, Schwanz hebt sich beim Landen */
const S = (c, saum, br) => ({ c, saum, saumbreit: br || .16 });
module.exports = {
  id: "amsel", name: "Amsel", laenge_cm: 25,
  gestalt: { rumpf: [1.14, .73, .77], haltung: 19, kopf: .72, hals: [.71, .64], ruecken: .5, kehle: -.50, woelbung: -.34, scheitel: -.04, stirn: -.06, bein: 1.2, beindicke: .95 },
  schwanz: { l: 1.65, b: 1.05, winkel: -45, stufe: .10 },
  fluegel: { l: .94, spitz: .3, g: 1.35, hoch: .65, fall: -.1 },
  schnabel: { l: 1.38, h: 1.6, b: 1.4, bogen: .12, oben: [232, 142, 26], unten: [240, 164, 40] },
  auge: { r: .9, iris: [34, 22, 14], ring: [240, 180, 44] }, beinfarbe: [76, 58, 46],
  farben: { kopf: [27, 27, 30], ruecken: [38, 38, 41], schulter: [38, 38, 41], buerzel: [32, 32, 35], oberschwanz: [28, 28, 31], brust: [27, 27, 30], bauch: [35, 34, 36], flanke: [31, 31, 33], steiss: [40, 39, 41], kehle: [26, 26, 29], kinn: [27, 27, 29], halsseite: [28, 28, 31], nacken: [28, 28, 31], scheitel: [27, 27, 30], stirn: [27, 27, 30], zuegel: [20, 20, 22], ueberauge: [27, 27, 30], augenstrich: [22, 22, 24], ohr: [30, 30, 33], wange: [29, 29, 32], bart: [27, 27, 30] },
  schwinge: { hand: S([44, 41, 41], [86, 82, 82], .2), arm: S([38, 37, 39], [80, 78, 82], .2), schirm: S([34, 34, 37], [74, 73, 78]), handdecken: S([32, 32, 34], [64, 63, 66]), daumen: { c: [30, 30, 32] }, grosse: S([33, 33, 36], [70, 69, 74]), mittlere: S([39, 39, 42], [58, 58, 63]), kleine: { c: [40, 40, 43] }, unter: { c: [74, 71, 71], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [112, 108, 106] } } },
  schwanzfedern: { alle: S([29, 29, 32], [52, 52, 57], .12), innen: { c: [31, 31, 34] }, aussen: { c: [31, 31, 34] } },
  wesen: { lied: "floete", schwanz: 0.5, gang: "laufen", schlag: 6, wippen: .25, gewichte: { singen: 2, picken: 3 } },
  kleider: { w: {
    schnabel: { oben: [118, 86, 46], unten: [186, 132, 56] }, auge: { ring: [146, 116, 72] }, beinfarbe: [90, 68, 52],
    farben: { kopf: [76, 61, 49], ruecken: [72, 59, 48], schulter: [72, 59, 48], buerzel: [76, 63, 52], oberschwanz: [62, 51, 43], brust: [106, 80, 59], bauch: [94, 78, 65], flanke: [90, 73, 59], steiss: [84, 70, 60], kehle: [92, 73, 58], kinn: [110, 90, 72], halsseite: [86, 69, 55], nacken: [74, 60, 49], scheitel: [68, 55, 45], stirn: [74, 60, 49], zuegel: [66, 52, 42], ueberauge: [84, 68, 55], augenstrich: [66, 53, 43], ohr: [84, 68, 54], wange: [88, 71, 57], bart: [90, 72, 57] },
    muster: { brust: { art: "tropfen", farbe: [60, 45, 34], staerke: .65, abstand: .3 }, flanke: { art: "tropfen", farbe: [62, 49, 39], staerke: .35 } },
    extra(o) { /* helle Kehle: weich begrenztes Oval unter dem Schnabel, darin dunkle Längsstrichel, seitlich ein unterbrochener Bartstreif */
      const az = Math.abs(o.z), d = Math.hypot((o.dx - .48) / .70, (o.dy + .65) / .48) - 1 + (o.zufall - .5) * .25;
      const hell = o.auf(.35, -.35, d) * o.auf(-.22, -.34, o.dy) * o.auf(3.7, 4.1, o.y);
      o.misch([164, 141, 116], hell * .85);
      const streif = o.auf(.1, .8, Math.sin(o.z * 24 + o.rauschen(3) * 2.5)) * (.65 + .35 * o.zufall);
      o.misch([78, 58, 42], o.auf(.6, -.1, d) * o.auf(-.28, -.42, o.dy) * o.auf(3.6, 4.1, o.y) * streif * .9);
      const b = o.dy - (-.36 - .42 * o.auf(.7, -.2, o.dx));
      o.misch([64, 48, 36], Math.exp(-Math.pow(b / .09, 2)) * o.auf(-.25, .05, o.dx) * o.auf(1.05, .75, o.dx) * o.auf(.2, .4, az) * .75 * o.auf(.2, .5, o.zufall)); },
    schwinge: { hand: S([72, 59, 48], [112, 92, 73]), arm: S([70, 58, 48], [110, 90, 72]), schirm: S([68, 56, 47], [104, 86, 69]), handdecken: S([66, 55, 46], [96, 80, 64]), daumen: { c: [64, 53, 44] }, grosse: S([70, 58, 49], [106, 88, 70]), mittlere: S([72, 60, 50], [98, 80, 64]), kleine: { c: [73, 60, 50] }, unter: { c: [136, 108, 82] } },
    schwanzfedern: { alle: S([60, 50, 43], [86, 72, 60], .12), innen: { c: [62, 52, 44] }, aussen: { c: [64, 54, 46] } } } },
};
