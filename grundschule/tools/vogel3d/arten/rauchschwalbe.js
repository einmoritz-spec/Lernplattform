/* Rauchschwalbe: rostrote Stirn und Kehle, schwarzblaues Brustband, cremeweißer Bauch, stahlblaue Oberseite, tiefe Schwanzgabel mit langen Spießen und weißen Flecken */
const B = [34, 44, 72], D = [30, 36, 56], R = [170, 76, 36], W = [236, 232, 222], S = [42, 42, 50];
module.exports = {
  id: "rauchschwalbe", name: "Rauchschwalbe", laenge_cm: 18, feder: .85,
  gestalt: { ruecken: .3, kehle: .7, rumpf: [1.26, .7, .76], haltung: 14, kopf: .76, hals: [.26, .34], scheitel: -.30, stirn: -.22, bein: .42, beindicke: .65, nacken: 0 },
  schwanz: { l: 1.02, b: .85, winkel: -51, kerbe: .9, spiess: 1.5 }, fluegel: { breit: .72, l: 1.18, spitz: .55, hoch: .5, fall: -.13, g: 1.36 },
  schnabel: { l: .52, h: .8, b: 1.8, kegel: .1, haken: .05, oben: [30, 28, 30], unten: [40, 36, 36] },
  auge: { r: .92, iris: [34, 24, 20], ring: [28, 28, 38] }, beinfarbe: [70, 54, 50],
  farben: { ruecken: B, schulter: B, buerzel: B, oberschwanz: B, brust: D, bauch: [240, 228, 208], flanke: [234, 220, 200], steiss: [238, 216, 188], hose: [180, 164, 150], halsseite: B, nacken: B, kopf: B, scheitel: B, wange: D, ohr: D, kehle: R },
  schwinge: { hand: { c: S }, arm: { c: S }, schirm: { c: S, schiller: .08 }, handdecken: { c: [40, 42, 54] }, daumen: { c: S }, grosse: { c: [36, 42, 62], schiller: .12 }, mittlere: { c: B, schiller: .18 }, kleine: { c: B, schiller: .18 }, unter: { c: [222, 200, 176] } },
  schwanzfedern: { alle: { c: [38, 40, 52] }, 1: { c: W, basis: [38, 40, 52], basislang: .56, spitze: [38, 40, 52], spitzelang: .30 }, 2: { c: W, basis: [38, 40, 52], basislang: .54, spitze: [38, 40, 52], spitzelang: .30 }, 3: { c: W, basis: [38, 40, 52], basislang: .52, spitze: [38, 40, 52], spitzelang: .32 }, 4: { c: W, basis: [38, 40, 52], basislang: .50, spitze: [38, 40, 52], spitzelang: .34 }, 5: { c: W, basis: [38, 40, 52], basislang: .42, spitze: [36, 38, 50], spitzelang: .48 } },
  extra(o) { /* Brustband unter der Kehle, dann das rostrote Gesicht; der schwarze Zügel trennt Stirn und Auge */
    const band = o.auf(3.72, 3.86, o.y) * o.auf(4.52, 4.38, o.y) * o.auf(.3, .8, o.x);
    if (band > 0) { o.misch(D, band); o.schiller *= 1 - .4 * band; }
    if (o.x < 1.4 || o.y < 4.2) return;
    const kehle = o.auf(-.25, -.33, o.dy) * o.auf(-1.2, -1.08, o.dy - .12 * o.dx) * o.auf(-.22, -.04, o.dx), stirn = o.auf(.5, .6, o.dx) * o.auf(.44, .34, o.dy) * o.auf(-.5, -.3, o.dy), r = Math.max(kehle, stirn);
    if (r > 0) { o.misch([R[0] + 16 * (o.zufall - .5), R[1] + 10 * (o.zufall - .5), R[2]], r); o.schiller *= 1 - r; } },
  wesen: { lied: "schwatz", gang: "laufen", schlag: 7, flugschwanz: -.1, gleiten: .45, schwanz: .3, hang: .3, gewichte: { laufen: 0, huepfen: 0, picken: 0, putzen: 2.5, strecken: 1, singen: 2 } },
  schiller: { ueberall: .14, a: [34, 74, 130], b: [40, 52, 120], kehle: 0, bauch: 0, flanke: 0, steiss: 0, hose: 0 }
};
