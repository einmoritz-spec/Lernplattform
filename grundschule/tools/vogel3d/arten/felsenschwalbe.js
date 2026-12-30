/* Felsenschwalbe: kräftiger als die Uferschwalbe, oben warm graubraun, Kehle und Brust schmutzig weiß ohne Band, Bauch grau, Unterschwanz dunkel. Lange breite Flügel reichen bis zur Schwanzspitze, Schwanz fast gerade mit weißen Flecken, die man nur gefächert sieht */
const B = [124, 110, 96], W = [222, 215, 203], F = [90, 79, 69], S = [112, 99, 87], T = [88, 77, 67];
const fleck = { c: [240, 236, 226], aussen: T, aussenstark: .55, basis: T, basislang: .64, spitze: T, spitzelang: .27 };
module.exports = {
  id: "felsenschwalbe", name: "Felsenschwalbe", laenge_cm: 14.5, feder: .82,
  gestalt: { ruecken: .3, kehle: .7, rumpf: [1.24, .77, .83], haltung: 12, kopf: .78, hals: [.26, .32], scheitel: -.26, stirn: -.24, bein: .5, beindicke: .75, nacken: 0 },
  schwanz: { l: .98, b: 1.0, winkel: -50, kerbe: .14 }, fluegel: { breit: .78, l: .9, spitz: .8, hoch: .5, fall: -.2, g: 1.36 },
  schnabel: { l: .52, h: .8, b: 1.75, kegel: .1, haken: .06, oben: [32, 27, 25], unten: [58, 46, 40] },
  auge: { r: .98, iris: [40, 28, 22], ring: [66, 55, 47] }, beinfarbe: [126, 98, 88],
  farben: { ruecken: B, schulter: [118, 104, 91], buerzel: [126, 112, 98], oberschwanz: [104, 91, 79], brust: W, bauch: [176, 164, 150], flanke: [166, 152, 137], steiss: [104, 91, 79], hose: [150, 137, 123], halsseite: [130, 116, 102], nacken: B, kopf: [116, 102, 89], scheitel: [117, 103, 90], stirn: [120, 106, 93], zuegel: [74, 62, 53], ohr: [106, 93, 81], wange: [122, 109, 96] },
  schwinge: { hand: { c: F, saum: S, saumbreit: .1 }, arm: { c: [88, 77, 67], saum: S, saumbreit: .18 }, schirm: { c: [94, 82, 71], saum: [134, 119, 104], saumbreit: .2 }, handdecken: { c: F }, daumen: { c: F }, grosse: { c: [98, 86, 75], saum: [128, 114, 100], saumbreit: .2 }, mittlere: { c: [112, 99, 86], saum: [134, 119, 104], saumbreit: .16 }, kleine: { c: [118, 104, 91] }, unter: { c: [112, 98, 86], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [172, 160, 148] } } },
  schwanzfedern: { alle: { c: T }, 2: fleck, 3: fleck, 4: fleck },
  extra(o) { /* helle Kehle bis hinter die Wange, fein gestricheltes Kinn, nach hinten fließend dunkler */
    if (o.x > .2 && o.y > 2.9) {
      const kehle = o.auf(-.27, -.38, o.dy) * o.auf(4.0, 4.2, o.y) * o.auf(-.55, -.3, o.dx), haken = o.auf(1.15, .85, Math.hypot((o.dx + .62 - .6 * (o.dy + .6)) / .26, (o.dy + .62) / .36)) * o.auf(4.05, 4.25, o.y), w = Math.max(kehle, haken);
      if (w > 0) o.misch(W, w);
      const kinn = o.auf(-.1, .15, o.dx) * o.auf(-.26, -.36, o.dy) * o.auf(-.72, -.55, o.dy); if (kinn > 0 && o.zufall > .45) o.misch([150, 134, 118], .55 * kinn);
    }
    if (o.unten > .2) o.misch([150, 137, 123], .7 * o.auf(.5, -1.2, o.x) * o.auf(.2, .6, o.unten)); },
  wesen: { lied: "schwatz", gang: "laufen", schlag: 6, flugschwanz: -.1, gleiten: .65, schwanz: .3, hang: .3, gewichte: { laufen: 0, huepfen: 0, picken: 0, putzen: 2.5, strecken: 1, singen: 1.5 } }
};
