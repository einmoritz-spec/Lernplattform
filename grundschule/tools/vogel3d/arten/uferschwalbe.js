/* Uferschwalbe: klein, oben matt graubraun, weiße Kehle bis hinter die Wange, braunes Brustband, weißer Bauch, flache Gabel */
const B = [122, 104, 86], D = [108, 90, 75], W = [240, 237, 230], F = [80, 68, 58], S = [100, 86, 72];
module.exports = {
  id: "uferschwalbe", name: "Uferschwalbe", laenge_cm: 12.5, feder: .85,
  gestalt: { ruecken: .3, kehle: .7, rumpf: [1.16, .75, .8], haltung: 11, kopf: .78, hals: [.26, .32], scheitel: -.22, stirn: -.2, bein: .48, beindicke: .7, nacken: 0 },
  schwanz: { l: .98, b: .9, winkel: -50, kerbe: .34 }, fluegel: { breit: .72, l: 1.2, spitz: .55, hoch: .4, fall: -.13, g: 1.36 },
  schnabel: { l: .5, h: .8, b: 1.75, kegel: .1, haken: .05, oben: [34, 28, 26], unten: [60, 48, 40] },
  auge: { r: .92, iris: [34, 24, 20], ring: [52, 42, 36] }, beinfarbe: [66, 52, 46],
  farben: { ruecken: B, schulter: [116, 98, 82], buerzel: [128, 110, 92], oberschwanz: [112, 94, 78], brust: W, bauch: W, flanke: [200, 188, 172], steiss: W, hose: [170, 156, 140], halsseite: B, nacken: B, kopf: [110, 92, 76], scheitel: [112, 95, 78], stirn: [118, 101, 85], zuegel: [74, 60, 50], ohr: [94, 78, 64], wange: [98, 82, 68] },
  schwinge: { hand: { c: F }, arm: { c: F, saum: S, saumbreit: .16 }, schirm: { c: [90, 76, 64], saum: [130, 112, 94], saumbreit: .2 }, handdecken: { c: F }, daumen: { c: F }, grosse: { c: [90, 76, 64], saum: S, saumbreit: .2 }, mittlere: { c: [110, 94, 78] }, kleine: { c: B }, unter: { c: [136, 118, 102], /* Reihe 0 färbt auch die Schwingen von unten */ nach: i => i ? {} : { c: [162, 148, 134] } } },
  schwanzfedern: { alle: { c: F } },
  extra(o) { /* braunes Band über die Brust, darüber die weiße Kehle mit Haken hinter die Ohrdecken */
    if (o.x < .5 || o.y < 3.0) return;
    const band = o.auf(3.18, 3.32, o.y + .08 * (o.zufall - .5)) * o.auf(4.34, 4.2, o.y) * o.auf(.7, 1.0, o.x);
    if (band > 0) o.misch(D, band);
    const kehle = o.auf(-.27, -.36, o.dy) * o.auf(4.14, 4.26, o.y) * o.auf(-.45, -.25, o.dx);
    const haken = o.auf(1.15, .85, Math.hypot((o.dx + .62 - .6 * (o.dy + .6)) / .24, (o.dy + .6) / .36)) * o.auf(4.2, 4.34, o.y), w = Math.max(kehle, haken);
    if (w > 0) o.misch(W, w); },
  wesen: { lied: "schwatz", gang: "laufen", schlag: 8, flugschwanz: -.1, gleiten: .35, schwanz: .3, hang: .3, gewichte: { laufen: 0, huepfen: 0, picken: 0, putzen: 2.5, strecken: 1, singen: 2 } }
};
