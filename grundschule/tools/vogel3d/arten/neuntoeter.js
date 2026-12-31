/* Neuntöter, Männchen: großer Kopf, Hakenschnabel, blaugrauer Scheitel, schwarze Maske, rotbrauner Rücken, rosa Brust, schwarzweißer Schwanz */
const AY = .15, MASKE = [[.98, -.10], [.62, .14], [.25, .24], [-.15, .24], [-.6, .17], [-.98, .0], [-.92, -.18], [-.6, -.29], [-.15, -.25], [.3, -.29], [.95, -.45]];
/* Abstand zum Vieleck, innen negativ */
const feld = (P, x, y) => { let d = 9, innen = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); if ((b > y) !== (e > y) && x < a + u * (y - b) / v) innen = !innen; } return innen ? -d : d; };
const RB = [146, 96, 64], GR = [150, 157, 168], SW = [30, 29, 32], WS = [228, 225, 218];
const br = [62, 48, 40];
module.exports = {
  id: "neuntoeter", name: "Neuntöter", laenge_cm: 17.5,
  gestalt: { woelbung: -.28, nacken: .15, rumpf: [1.16, .77, .81], haltung: 16, kopf: .97, hals: [.4, .35], ruecken: .45, kehle: 0, scheitel: .02, stirn: .06, bein: .72, beindicke: 1.0, },
  schwanz: { l: 1.75, b: 1.12, winkel: -54, stufe: .25 }, fluegel: { l: 1.28, spitz: .25, hoch: .5, fall: -.12, g: 1.25 },
  schnabel: { l: .66, h: 1.85, b: 1.15, kegel: .1, bogen: .3, haken: 1, oben: [48, 48, 54], unten: [98, 98, 108], spitze: [28, 27, 30], spitzeab: .6 },
  auge: { r: 1.05, y: AY, iris: [38, 22, 14], ring: [32, 28, 28] }, beinfarbe: [62, 56, 56], krallen: [36, 32, 32],
  farben: { ruecken: RB, schulter: RB, buerzel: [128, 126, 132], oberschwanz: [112, 112, 118], bauch: [222, 204, 194], brust: [208, 164, 148], flanke: [204, 164, 148], steiss: WS, hose: [204, 190, 182], nacken: GR, halsseite: WS, kopf: GR, scheitel: GR, stirn: GR, kehle: WS, wange: WS, ohr: WS, zuegel: WS, kinn: WS, ring: SW },
  schwinge: {
    hand: { c: br, aussen: [132, 100, 76], aussenstark: .6 }, arm: { c: br, aussen: [156, 100, 66], aussenstark: .8 }, schirm: { c: [68, 50, 40], saum: [172, 112, 74], saumbreit: .36 },
    handdecken: { c: [58, 45, 38], saum: [130, 90, 62], saumbreit: .16 }, daumen: { c: [58, 45, 38] }, grosse: { c: [70, 50, 40], saum: [172, 108, 68], saumbreit: .38 },
    mittlere: { c: RB }, kleine: { c: RB }, unter: { c: [214, 198, 188] }
  },
  schwanzfedern: { alle: { c: SW }, 2: { basis: WS, basislang: .45 }, 3: { basis: WS, basislang: .62, spitze: [200, 196, 190], spitzelang: .05 }, 4: { basis: WS, basislang: .66, spitze: [200, 196, 190], spitzelang: .07 }, aussen: { c: SW, aussen: WS, basis: WS, basislang: .66, spitze: WS, spitzelang: .08 } },
  extra(o) {
    const x = o.dx, y = o.dy - AY, w = (o.zufall - .5) * .05;
    const oben = o.auf(.55, .3, o.unten), vorn = o.auf(-1.9, -1.4, x);
    /* blaugraue Kappe bis in den Nacken, dahinter beginnt scharf der rotbraune Rücken */
    const ruecken = o.auf(-.05, .05, -(x + 1.5) * .8 - y + w) * o.auf(-.4, -.55, x) * o.auf(-4.0, -3.6, x) * oben;
    if (vorn > 0 && x > -1.9) o.misch(GR, o.auf(.10, .20, y) * vorn);
    o.misch(RB, ruecken);
    /* weiße Kehle und Wange unter der Maske */
    o.misch(WS, o.auf(-.22, -.30, y + w) * o.auf(-1.0, -.75, x + (y + .3) * .5) * o.auf(-1.25, -.95, y));
    /* unter der Kehle beginnt die rosa Brust, sonst läuft das Weiß vorn herab */
    o.misch([208, 164, 148], o.auf(-1.0, -1.25, y + w * 3) * o.auf(-.3, .1, x) * o.auf(3.3, 3.6, o.y));
    /* feiner heller Überaugenstreif */
    o.misch([222, 222, 220], Math.exp(-Math.pow((y - .29 + .12 * x * x) / .06, 4)) * o.auf(-.5, -.2, x) * o.auf(.95, .7, x) * o.auf(.2, .35, o.z) * .85);
    if (o.z > .2 || x > .55) o.misch(SW, o.auf(.03, -.03, feld(MASKE, x, y) + w * .6));
  },
  wesen: { lied: "schwatz", schlag: 15, gang: "huepfen", wippen: 0, gewichte: { singen: 1.2, warnen: 1.5 } },
  kleider: {
    /* Weibchen: braun, keine schwarze Maske, nur ein brauner Ohrfleck, Unterseite hell mit feinen Bogen */
    w: {
      farben: { ruecken: [134, 92, 64], schulter: [134, 92, 64], buerzel: [132, 96, 72], oberschwanz: [138, 84, 56], bauch: [222, 214, 198], brust: [212, 200, 180], flanke: [206, 186, 158], steiss: WS, hose: [198, 182, 160], nacken: [134, 114, 96], halsseite: [196, 182, 162], kopf: [138, 112, 90], scheitel: [134, 108, 86], stirn: [146, 114, 88], kehle: WS, wange: [200, 188, 168], ohr: [96, 70, 52], zuegel: [176, 162, 142], kinn: WS, ring: [192, 178, 158] },
      muster: { brust: { art: "saum", farbe: [110, 90, 72], staerke: .75 }, flanke: { art: "saum", farbe: [110, 86, 66], staerke: .85 }, bauch: { art: "saum", farbe: [138, 120, 100], staerke: .4 }, halsseite: { art: "saum", farbe: [110, 90, 72], staerke: .5 }, kehle: false, steiss: false },
      schwinge: { hand: { c: br, aussen: [124, 98, 76] }, arm: { aussen: [142, 100, 70] }, schirm: { saum: [178, 140, 104] }, grosse: { saum: [176, 132, 96] }, mittlere: { c: [128, 90, 64] }, kleine: { c: [134, 92, 64] } },
      schwanzfedern: { alle: { c: [112, 72, 52] }, 2: { basis: null }, 3: { basis: null, spitze: [190, 172, 150] }, 4: { basis: null, spitze: [200, 186, 166] }, aussen: { c: [112, 76, 56], aussen: [206, 196, 180], basis: null, spitze: [206, 196, 180] } },
      extra(o) {
        const x = o.dx, y = o.dy - AY, w = (o.zufall - .5) * .08;
        /* brauner Ohrfleck hinter dem Auge, heller Streif darüber */
        o.misch([212, 198, 176], Math.exp(-Math.pow((y - .28 + .1 * x * x) / .08, 4)) * o.auf(-1.0, -.6, x) * o.auf(.9, .6, x) * o.auf(.2, .35, o.z) * .9);
        if (o.z > .2) o.misch([84, 60, 46], o.auf(.04, -.04, Math.hypot((x + .45) / .62, (y + .04 + .06 * x) / .2) - 1 + w * 3));
      }
    }
  }
};
