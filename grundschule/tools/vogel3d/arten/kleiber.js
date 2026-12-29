/* Kleiber (caesia): flach und gestreckt, fast ohne Hals, langer Meißelschnabel, kurzer Schwanz, blaugrau oben, schwarzer Augenstrich, weiße Kehle, orangebeige unten, kastanienbraune Flanken */
const W = [236, 234, 226], S = [24, 25, 30], BG = [98, 124, 148], OR = [204, 142, 88], KA = [138, 66, 38], D = [52, 58, 68];
const zug = (P, x, y) => { let d = 9, s = 0; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))), h = Math.hypot(x - a - u * t, y - b - v * t); if (h < d) { d = h; s = i - 1 + t; } } return [d, s]; };
/* Augenstrich: vom Schnabelgrund durchs Auge bis zum Halsansatz, hinten breiter */
const STRICH = [[1.05, 0], [.3, .03], [-.6, .02], [-1.3, -.16], [-2.0, -.55]];
module.exports = {
  id: "kleiber", name: "Kleiber", laenge_cm: 14,
  gestalt: { rumpf: [1.14, .93, 1.02], haltung: 4, kopf: 1.02, hals: [.14, -.30], nacken: .92, scheitel: -.08, stirn: -.04, bein: .72, beindicke: 1.3, zehe: 1.3, kralle: 1.45 },
  schwanz: { l: 1.0, b: 1.1, winkel: -24 }, fluegel: { hoch: .4, fall: -.08, g: 1.15, l: .93, spitz: .14 },
  schnabel: { l: 1.5, h: 1.2, b: .92, kegel: .3, bogen: -.05, oben: [62, 70, 82], unten: [142, 152, 164], spitze: [36, 40, 48], spitzeab: .55 }, auge: { r: .96, iris: [44, 26, 18], ring: [112, 102, 94] }, beinfarbe: [146, 112, 76], krallen: [78, 62, 50],
  farben: { ruecken: BG, schulter: BG, buerzel: [110, 134, 154], oberschwanz: [108, 132, 152], bauch: OR, brust: [214, 156, 100], flanke: [180, 100, 58], steiss: KA, hose: [168, 98, 58], halsseite: OR, nacken: BG, kopf: BG, scheitel: [102, 126, 148], kehle: W, ring: S },
  schwinge: { hand: { c: [66, 74, 86], aussen: [128, 146, 164], aussenstark: .6 }, arm: { c: D, aussen: [100, 122, 144], aussenstark: .9 }, schirm: { c: [96, 118, 140], saum: [60, 70, 86], saumbreit: .18 }, handdecken: { c: [70, 82, 100] }, daumen: { c: D }, grosse: { c: [78, 96, 118], aussen: BG, aussenstark: .8, spitze: [66, 80, 98], spitzelang: .12 }, mittlere: { c: BG }, kleine: { c: BG }, unter: { c: [150, 140, 132] } },
  schwanzfedern: { alle: { c: [34, 36, 42], spitze: [120, 138, 154], spitzelang: .18 }, innen: { c: [106, 130, 150] }, 4: { c: [34, 36, 42], spitze: W, spitzelang: .28 }, aussen: { c: [34, 36, 42], aussen: W, aussenstark: .5, spitze: [214, 218, 216], spitzelang: .36 } },
  extra(o) {
    const { dx, dy, z } = o, r = (o.zufall - .5) * .07;
    if (o.Z.kopf > .1 || o.y > 3.9) {
      /* Unterkante des Strichs läuft hinten schräg abwärts, darunter Weiß an Wange und Kehle, das weich ins Orange übergeht */
      const [d, s] = zug(STRICH, dx, dy + r * .4), breit = .11 + .06 * Math.min(3, s) - .05 * o.auf(.4, .9, dx);
      const unterStrich = dy < .03 - .02 * dx - .42 * Math.max(0, -dx - .8);
      if (unterStrich && dx > -2.3) {
        o.misch(OR, o.auf(-.55, -.8, dy) * o.auf(-2.2, -1.9, dx));
        const w = Math.max(-(dy + .92 - .30 * Math.max(0, dx) + .05 * o.rauschen(4)), -(dx + 1.15 + .35 * (dy + .2)));
        o.misch(W, o.auf(.20, -.14, w + r));
      }
      o.misch(S, o.auf(breit + .035, breit - .035, d + r * .5) * o.auf(1.2, 1.0, dx));
      /* feiner heller Saum über dem Strich */ o.misch([186, 198, 210], .55 * o.auf(.045, .015, Math.abs(d - breit - .06)) * o.auf(0, .08, dy) * o.auf(.95, .7, dx) * o.auf(-1.3, -.7, dx));
    }
    /* Flanken kastanienbraun, tief und hinten */
    if (o.unten > .2) o.misch(KA, .95 * o.auf(.55, 1.0, z + r * 3) * o.auf(.7, -.5, o.x + r * 5) * o.auf(3.7, 3.0, o.y));
    /* Unterschwanzdecken: rostbraun mit weißen Flecken */
    const st = o.Z.steiss; if (st > .4 && o.unten > .3) { o.misch(KA, st); o.misch(W, o.auf(.54, .62, o.rauschen(3.6))); }
  },
  wesen: { lied: "meise", schwanz: .3, hang: .3, klettern: -1, schlag: 17, gewichte: { singen: 1.4, picken: 2.4 } }
};
