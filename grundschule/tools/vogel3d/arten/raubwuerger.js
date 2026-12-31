/* Raubwürger: groß, hellgrau, schwarze Maske mit weißem Rand darüber, schwarze Flügel mit weißem Fleck, langer gestufter Schwanz */
const AY = .15, MASKE = [[.98, -.08], [.6, .12], [.2, .18], [-.2, .17], [-.65, .09], [-1.05, -.08], [-1.0, -.27], [-.65, -.34], [-.2, -.25], [.3, -.25], [.95, -.43]];
/* Abstand zum Vieleck, innen negativ */
const feld = (P, x, y) => { let d = 9, innen = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); if ((b > y) !== (e > y) && x < a + u * (y - b) / v) innen = !innen; } return innen ? -d : d; };
const GR = [120, 128, 140], SW = [28, 28, 31], WS = [230, 229, 224], UN = [220, 219, 214];
module.exports = {
  id: "raubwuerger", name: "Raubwürger", laenge_cm: 24,
  gestalt: { woelbung: -.24, nacken: .15, rumpf: [1.2, .78, .81], haltung: 10, kopf: .89, hals: [.4, .3], ruecken: .45, kehle: 0, scheitel: .02, stirn: .06, bein: .75, beindicke: 1.05, },
  schwanz: { l: 1.9, b: 1.1, winkel: -40, stufe: .5 }, fluegel: { l: 1.18, spitz: .1, hoch: .55, fall: -.12, g: 1.25 },
  schnabel: { l: .68, h: 1.9, b: 1.15, kegel: .1, bogen: .3, haken: 1, oben: [40, 40, 45], unten: [84, 82, 88], spitze: [26, 25, 28], spitzeab: .55 },
  auge: { r: 1.0, y: AY, iris: [40, 24, 16], ring: [30, 28, 28] }, beinfarbe: [52, 50, 52], krallen: [32, 30, 30],
  farben: { ruecken: GR, schulter: [150, 157, 167], buerzel: [164, 169, 175], oberschwanz: [120, 124, 130], bauch: UN, brust: UN, flanke: [204, 204, 202], steiss: WS, hose: [198, 197, 194], nacken: GR, halsseite: [206, 208, 208], kopf: GR, scheitel: GR, stirn: [186, 188, 188], kehle: WS, wange: WS, ohr: WS, zuegel: WS, kinn: WS, ring: SW },
  schwinge: {
    hand: { c: SW, basis: WS, basislang: .68 }, arm: { c: SW, basis: WS, basislang: .6, spitze: WS, spitzelang: .08 }, schirm: { c: SW, spitze: WS, spitzelang: .12 },
    handdecken: { c: SW }, daumen: { c: SW }, grosse: { c: SW }, mittlere: { c: [34, 34, 38] }, kleine: { c: [96, 102, 112] }, unter: { c: [212, 212, 208] }
  },
  schwanzfedern: { alle: { c: SW }, 1: { spitze: WS, spitzelang: .08 }, 2: { spitze: WS, spitzelang: .14 }, 3: { basis: WS, basislang: .2, spitze: WS, spitzelang: .25 }, 4: { basis: WS, basislang: .4, spitze: WS, spitzelang: .42 }, aussen: { c: SW, aussen: WS, basis: WS, basislang: .55, spitze: WS, spitzelang: .45 } },
  extra(o) {
    const x = o.dx, y = o.dy - AY, w = (o.zufall - .5) * .05, oben = o.auf(.55, .3, o.unten);
    /* graue Kappe und Mantel, weiße Kehle und Wange unter der Maske */
    o.misch(GR, o.auf(.08, .18, y) * o.auf(-1.9, -1.4, x) * oben);
    o.misch(WS, o.auf(-.22, -.30, y + w) * o.auf(-1.05, -.8, x + (y + .3) * .5) * o.auf(-1.3, -1.0, y));
    /* weißer Rand über der Maske */
    const rand = .27 + .02 * x - .13 * x * x;
    o.misch([234, 233, 228], Math.exp(-Math.pow((y - rand) / .048, 4)) * o.auf(-.75, -.45, x) * o.auf(1.0, .75, x) * o.auf(.15, .3, o.z));
    if (o.z > .2 || x > .62) o.misch(SW, o.auf(.03, -.03, feld(MASKE, x, y) + w * .6));
  },
  wesen: { lied: "schwatz", schlag: 9, gang: "huepfen", wippen: 0, gewichte: { singen: .8, warnen: 1.2 } }
};
