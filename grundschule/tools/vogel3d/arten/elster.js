/* Elster: schwarz mit gerader Grenze zum weißen Bauch, weißer Schulterfleck, blau glänzende Flügel, sehr langer gestufter Schwanz */
const K = [38, 38, 45], W = [240, 238, 232];
module.exports = {
  id: "elster", name: "Elster", laenge_cm: 46,
  gestalt: { ruecken: .6, kehle: .7, rumpf: [1.12, .82, .84], haltung: 20, kopf: .74, hals: [.4, .42], nacken: 0, bein: 1.25, beindicke: 1.2, borsten: 0 },
  schwanz: { l: 2.75, b: 1.3, winkel: -30, stufe: 2 },
  fluegel: { l: 1.12, g: 1.3, hoch: .55, fall: -.08 },
  schnabel: { l: 1.35, h: 2.1, b: 1.25, kegel: .2, bogen: .18, haken: .1, oben: [42, 42, 46], unten: [38, 38, 42] },
  auge: { r: 1.05, iris: [50, 32, 22], ring: [26, 26, 30] }, beinfarbe: [44, 44, 48],
  farben: { ruecken: K, buerzel: [78, 78, 86], oberschwanz: K, bauch: K, hose: K, kopf: K },
  schwinge: {
    hand: { c: W, aussen: [34, 52, 92], spitze: [34, 40, 58], spitzelang: .26, schiller: .25, nach: i => i < 4 ? { c: [34, 40, 58] } : {} },
    arm: { c: [34, 100, 174], saum: [60, 142, 200], saumbreit: .2, schiller: .35 }, schirm: { c: [30, 68, 112], saum: [40, 54, 70], saumbreit: .2, schiller: .3 },
    handdecken: { c: [32, 50, 74], schiller: .2 }, daumen: { c: K },
    grosse: { c: [30, 50, 74], saum: [42, 70, 96], saumbreit: .2, schiller: .25 },
    mittlere: { c: W, nach: i => i < 3 || i > 7 ? { c: K } : {} }, kleine: { c: W }, unter: { c: K } },
  schwanzfedern: { alle: { c: [30, 66, 60], spitze: [58, 44, 92], spitzelang: .22 }, aussen: { c: [34, 56, 82], spitze: [52, 40, 82], spitzelang: .25 } },
  schiller: { ueberall: .05, a: [36, 110, 130], b: [54, 83, 143], schwanzA: [40, 130, 96], schwanzB: [90, 60, 150] },
  wesen: { gang: "huepfen", schlag: 7, flugschwanz: -.1, gleiten: .2, wippen: .5, schwanz: .7, ruf: 7, gewichte: { knicksen: .2 } },
  feder: .95,
  extra(o) { /* weißer Bauch mit scharfer, gerader Grenze; darüber weißer Schulterfleck */
    const linie = 3.05 + (1.8 - o.x) * .28;
    const bauch = o.auf(.05, -.05, o.y - linie) * o.auf(-.95, -.65, o.x);
    const schulter = o.auf(1.15, .9, Math.hypot((o.x + .1) / .85, (o.y - 4.05) / .45)) * o.auf(.55, .8, o.z);
    const w = Math.max(bauch, schulter); if (w > 0) { o.misch(W, w); if (w > .5) o.schiller = 0; } }
};
