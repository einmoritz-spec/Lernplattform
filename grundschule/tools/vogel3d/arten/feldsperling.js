/* Feldsperling: ganz kastanienbrauner Scheitel, weiße Wange mit schwarzem Fleck, weißes Halsband, kleiner schwarzer Latz, zwei helle Flügelbinden */
const h = require("./haussperling.js"), KA = [126, 62, 38], WE = [218, 216, 210], SW = [30, 27, 28], W = [232, 224, 208], D = [62, 46, 38];
const strich = { art: "strich", farbe: [34, 24, 20], staerke: .95, abstand: .22 };
module.exports = {
  ...h, id: "feldsperling", name: "Feldsperling", laenge_cm: 13.5, kleider: {},
  gestalt: { ...h.gestalt, rumpf: [1.08, .89, .92], haltung: 13, kopf: .88, hals: [0.18, 0.18], ruecken: .6, kehle: 1.1, nacken: 0.3 },
  schnabel: { l: .76, h: 1.32, b: 1.20, kegel: .86, oben: [34, 32, 36], unten: [62, 58, 60] }, auge: { r: .94, iris: [52, 28, 18], ring: [40, 32, 30] },
  farben: { ruecken: [150, 100, 60], schulter: [144, 90, 54], buerzel: [146, 120, 88], oberschwanz: [132, 108, 82], bauch: [200, 190, 176], brust: [186, 176, 162], flanke: [174, 150, 120], steiss: [212, 200, 180], hose: [164, 142, 116], halsseite: WE, kopf: WE, kehle: WE, wange: WE, ohr: WE, nacken: KA, scheitel: KA, stirn: [112, 56, 38], ring: SW },
  schwinge: { ...h.schwinge, grosse: { ...h.schwinge.grosse, spitze: W, spitzelang: .16 }, mittlere: { c: D, spitze: W, spitzelang: .34 }, kleine: { c: [138, 76, 46] } },
  muster: { ...h.muster, ruecken: strich, schulter: strich },
  extra(o) { const { dx, dy, auf } = o, z = Math.abs(o.z), r = (o.zufall - .5) * .08;
    if (o.Z.kopf > .3) {
      /* Kappe bis knapp über das Auge und in den Nacken hinab */
      const kante = .16 - .04 * auf(-.3, -.8, dx) - .5 * auf(-.95, -1.55, dx);
      o.misch(KA, auf(kante - .06, kante + .07, dy + r));
      /* weiße Wange samt Halsband */
      o.misch(WE, auf(kante - .02, kante - .14, dy + r) * auf(-1.55, -1.35, dx) * auf(-1.0, -.86, dy) * auf(.66, .5, dx));
      /* schwarzer Wangenfleck */
      o.misch(SW, auf(1.18, .84, Math.hypot((dx + .56) / .34, (dy + .34) / .28) + r * 2));
      /* Zügel und Augenumgebung */
      const zg = Math.min(Math.hypot((dx - .48) / .52, (dy + .02 - .09 * dx) / .21), Math.hypot((dx - .02) / .30, (dy + .0) / .27)); o.misch(SW, auf(1.15, .82, zg));
    }
    const l = auf(.20, .42, dx + .25 * (dy + .5)) * auf(-.17, -.27, dy) * auf(.46, .30, z - .12 * auf(-.5, -.85, dy)) * auf(-1.08, -.88, dy);
    if (l > .05) { o.misch(SW, l); if (l > .4) o.m.staerke = 0; } },
  wesen: { schlag: 17, gewichte: { singen: 1.4 } }
};
