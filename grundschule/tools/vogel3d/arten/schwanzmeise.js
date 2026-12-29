/* Schwanzmeise, weißköpfig (caudatus): weißer Kugelkopf, winziger Stummelschnabel, sehr langer schwarz-weißer Stufenschwanz, rosabraune Schultern */
const W = [240, 240, 235], S = [28, 27, 31], ROSA = [152, 100, 94], HAUCH = [192, 148, 140];
module.exports = {
  id: "schwanzmeise", name: "Schwanzmeise", laenge_cm: 14.5, feder: 1.08,
  gestalt: { rumpf: [.86, 1.02, 1.04], haltung: 16, kopf: 1.06, hals: [-.12, -.10], nacken: .9, scheitel: .16, stirn: .14, bein: .74, beindicke: .95, kehle: 1.3 },
  schwanz: { l: 2.35, b: .8, winkel: -38, stufe: 1.05 }, fluegel: { hoch: .35, fall: -.10, g: 1.08, l: 1.06, spitz: 0 },
  schnabel: { l: .27, h: .9, b: .7, kegel: .5, bogen: .12, oben: [32, 30, 33], unten: [50, 47, 50], rand: [120, 112, 110] },
  auge: { r: .90, y: -.04, iris: [34, 20, 14], ring: [208, 164, 66] }, beinfarbe: [66, 56, 54], krallen: [40, 34, 34],
  farben: { ruecken: S, schulter: ROSA, buerzel: [96, 68, 68], oberschwanz: S, bauch: [228, 224, 218], brust: W, flanke: [222, 208, 202], steiss: [202, 168, 160], hose: [208, 190, 184], halsseite: W, kopf: W, kehle: W, nacken: W },
  schwinge: { hand: { c: [52, 46, 48], aussen: [92, 82, 82], aussenstark: .5 }, arm: { c: [46, 42, 45], saum: [214, 210, 204], saumbreit: .2 }, schirm: { c: [56, 48, 50], saum: [234, 230, 222], saumbreit: .42 }, handdecken: { c: [30, 28, 32] }, daumen: { c: [30, 28, 32] }, grosse: { c: [30, 28, 32] }, mittlere: { c: [28, 26, 30] }, kleine: { c: [30, 28, 32] }, unter: { c: [224, 220, 216] } },
  schwanzfedern: { alle: { c: [30, 29, 34] }, 3: { c: [32, 31, 36], aussen: W, aussenstark: 1, spitze: W, spitzelang: .16 }, 4: { c: [34, 33, 38], aussen: W, aussenstark: 1, spitze: W, spitzelang: .22 }, 5: { c: [40, 38, 42], aussen: W, aussenstark: 1, spitze: W, spitzelang: .28 } },
  extra(o) {
    const { x, y, z, dx, dy } = o, r = o.zufall - .5, n = o.rauschen(3.2) - .5;
    /* Nackenstreif: beginnt hinten am Scheitel, läuft breit auf den Rücken; die Seiten des Rückens bleiben rosabraun */
    const hinten = o.auf(.06, -.06, dx + 1.42 - .20 * o.auf(.0, .6, dy) + .10 * r + .18 * n);
    if (y > 3.9 && hinten > 0) {
      o.misch(W, hinten * o.auf(-.75, -.55, dy));
      const breit = .55 + .34 * o.auf(-1.5, -2.2, dx);
      o.misch(S, hinten * o.auf(breit + .1, breit - .1, z + .14 * r + .2 * n) * o.auf(-.95, -.6, dy));
      o.misch(ROSA, hinten * o.auf(breit - .06, breit + .16, z + .14 * r + .2 * n) * o.auf(-1.4, -1.8, dx) * o.auf(-1.0, -.7, dy));
    }
    /* Seitenzipfel des schwarzen Streifs hinter der Wange */
    o.misch(S, o.auf(.34, .2, Math.hypot((dx + 1.45) / 1.25, (dy + .18) / 1.0) - .12 + .12 * r) * o.auf(.45, .75, z));
    /* rosa angehauchte Flanken und Steiß, fleckig */
    if (o.unten > .4 && y < 3.9) o.misch(HAUCH, o.unten * o.auf(1.1, -.4, x + .9 * n) * o.auf(.45, 1.0, z + .3 * n) * o.auf(3.7, 3.0, y) * (.75 + .5 * r));
  },
  wesen: { lied: "fein", schwanz: .3, hang: .3, schlag: 17, gewichte: { singen: 1.2, picken: 2 } }
};
