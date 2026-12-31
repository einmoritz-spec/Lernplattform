/* Pirol, Männchen: langgestreckt, goldgelb, schwarze Flügel mit gelbem Fleck, schwarzer Zügel, rosaroter Schnabel, rote Iris */
const AY = .08, ZUEGEL = [[1.15, -.14], [.7, .04], [.22, .12], [-.14, .1], [-.3, -.02], [-.1, -.14], [.3, -.17], [1.1, -.4]];
/* Abstand zum Vieleck, innen negativ */
const feld = (P, x, y) => { let d = 9, innen = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); if ((b > y) !== (e > y) && x < a + u * (y - b) / v) innen = !innen; } return innen ? -d : d; };
const GE = [236, 202, 0], HG = [238, 208, 0], SW = [30, 29, 32], BL = [226, 212, 140];
module.exports = {
  id: "pirol", name: "Pirol", laenge_cm: 24, farbtreue: .35,
  gestalt: { woelbung: -.32, nacken: .15, rumpf: [1.3, .68, .73], haltung: 9, kopf: .94, hals: [.54, .43], ruecken: .4, kehle: 0, scheitel: 0, stirn: .02, bein: .68, beindicke: 1.1, },
  schwanz: { l: 1.75, b: 1.15, winkel: -46 }, fluegel: { l: 1.12, spitz: .25, hoch: .6, fall: -.12, g: 1.35 },
  schnabel: { l: 1.12, h: 1.75, b: 1.2, kegel: .08, bogen: .55, haken: .15, oben: [168, 70, 62], unten: [178, 88, 76], rand: [128, 62, 58], spitze: [140, 76, 70], spitzeab: .7 },
  auge: { r: 1.0, y: AY, iris: [132, 34, 24], ring: [96, 44, 30] }, beinfarbe: [88, 88, 96], krallen: [44, 42, 44],
  farben: { ruecken: [224, 190, 0], schulter: GE, buerzel: HG, oberschwanz: [214, 188, 0], bauch: [238, 210, 0], brust: GE, flanke: GE, steiss: HG, hose: [214, 176, 30], nacken: GE, halsseite: GE, kopf: GE, scheitel: GE, stirn: GE, kehle: GE, wange: GE, ohr: GE, zuegel: GE, kinn: GE, ring: GE },
  schwinge: {
    hand: { c: SW, aussen: [112, 108, 100], aussenstark: .5, nach: i => i > 6 ? { aussen: null } : {} }, arm: { c: SW, spitze: BL, spitzelang: .06 }, schirm: { c: SW, saum: [170, 160, 112], saumbreit: .16 },
    handdecken: { c: SW, spitze: HG, spitzelang: .5 }, daumen: { c: SW }, grosse: { c: SW }, mittlere: { c: SW }, kleine: { c: [34, 33, 36] }, unter: { c: [232, 204, 20], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [154, 138, 50] } }
  },
  schwanzfedern: { alle: { c: SW }, 1: { spitze: HG, spitzelang: .1 }, 2: { spitze: HG, spitzelang: .22 }, 3: { spitze: HG, spitzelang: .34 }, 4: { spitze: HG, spitzelang: .44 }, aussen: { c: SW, spitze: HG, spitzelang: .52 } },
  extra(o) {
    const x = o.dx, y = o.dy - AY;
    if (o.z > .15 || x > .6) o.misch(SW, o.auf(.03, -.03, feld(ZUEGEL, x, y) + (o.zufall - .5) * .04));
  },
  wesen: { lied: "floete", schlag: 8, gang: "huepfen", wippen: 0, gewichte: { singen: 1.8 } },
  kleider: {
    /* Weibchen: gelbgrün, Unterseite hell und fein gestrichelt, Flanken und Steiß gelb */
    w: {
      farben: { ruecken: [130, 134, 38], schulter: [134, 138, 40], buerzel: [176, 168, 36], oberschwanz: [140, 138, 40], bauch: [222, 221, 202], brust: [200, 202, 176], flanke: [224, 204, 74], steiss: [232, 200, 30], hose: [200, 192, 130], nacken: [138, 142, 42], halsseite: [158, 160, 74], kopf: [132, 134, 52], scheitel: [126, 128, 48], stirn: [130, 130, 52], kehle: [204, 205, 190], wange: [160, 162, 84], ohr: [142, 144, 52], zuegel: [144, 142, 92], kinn: [208, 208, 194], ring: [150, 152, 60] },
      muster: { brust: { art: "strich", farbe: [88, 90, 62], staerke: .7, abstand: .24 }, bauch: { art: "strich", farbe: [110, 108, 76], staerke: .6, abstand: .28 }, flanke: { art: "strich", farbe: [110, 100, 48], staerke: .6, abstand: .26 }, kehle: { art: "strich", farbe: [128, 128, 104], staerke: .4, abstand: .2 }, steiss: false },
      schwinge: { hand: { c: [66, 60, 46], aussen: [116, 112, 78], nach: () => ({}) }, arm: { c: [72, 68, 46], aussen: [120, 122, 46], aussenstark: .7, spitze: [180, 176, 110] }, schirm: { c: [76, 74, 46], saum: [156, 154, 74], saumbreit: .28 }, handdecken: { c: [70, 64, 46], spitze: [196, 180, 60], spitzelang: .3 }, daumen: { c: [70, 64, 46] }, grosse: { c: [90, 90, 46], saum: [140, 142, 50], saumbreit: .3 }, mittlere: { c: [112, 116, 40] }, kleine: { c: [130, 134, 38] }, unter: { c: [222, 202, 60], nach: i => i ? {} : { c: [162, 148, 80] } } },
      schwanzfedern: { alle: { c: [96, 92, 38] }, innen: { c: [124, 124, 38] } },
      schnabel: { oben: [146, 92, 78], unten: [170, 116, 100] }, auge: { iris: [116, 36, 24], ring: [110, 90, 50] },
      extra(o) { const x = o.dx, y = o.dy - AY; if (o.z > .15 || x > .6) o.misch([96, 92, 62], .8 * o.auf(.04, -.04, feld(ZUEGEL, x, y) + .03)); }
    }
  }
};
