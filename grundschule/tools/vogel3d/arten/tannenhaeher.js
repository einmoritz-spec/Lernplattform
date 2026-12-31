/* Tannenhäher: schokoladenbraun mit weißen Tropfen, ungefleckte dunkle Kappe, langer spitzer Schnabel, schwarze Flügel, weißer Steiß und Schwanzsaum */
const W = [238, 236, 230], S = [34, 36, 46], B = [82, 58, 45], K = [48, 32, 27];
const tr = (abstand, gross, staerke = 1) => ({ art: "tropfen", farbe: W, staerke, abstand, gross: gross * .72 });
const fein = { art: "strich", farbe: W, staerke: .9, abstand: .15, gross: .95 };
module.exports = {
  id: "tannenhaeher", name: "Tannenhäher", laenge_cm: 33,
  gestalt: { woelbung: -.28, ruecken: .3, kehle: 0, rumpf: [1.17, .74, .78], haltung: 9, kopf: .77, hals: [.7, .58], nacken: 0, scheitel: -.08, stirn: -.08, bein: 1.05, beindicke: 1.25, borsten: 0 },
  schwanz: { l: 1.25, b: 1.3, winkel: -53, stufe: .16 },
  fluegel: { l: 1.3, spitz: .2, hoch: .47, fall: -.12, g: 1.42, breit: .76 },
  schnabel: { l: 1.6, h: 1.85, b: 1.2, kegel: .15, bogen: .08, oben: [40, 40, 44], unten: [48, 46, 50] },
  auge: { r: .88, iris: [62, 34, 22], ring: [176, 164, 148] }, beinfarbe: [40, 39, 42],
  farben: { ruecken: B, buerzel: [62, 46, 38], oberschwanz: S, brust: B, bauch: [94, 68, 50], flanke: [92, 64, 46], steiss: W, kehle: [110, 92, 80], halsseite: B, nacken: [62, 44, 35], scheitel: K, stirn: K, zuegel: [186, 176, 162], kopf: [92, 72, 60] },
  muster: { ruecken: tr(.34, 1.05, .9), schulter: tr(.32, 1.05, .9), brust: tr(.24, 1.4), bauch: tr(.34, 1.1, .85), flanke: tr(.33, 1.1, .85), halsseite: tr(.19, 1.1), kehle: fein, wange: fein, ohr: fein, kopf: fein, nacken: tr(.3, .8, .8), buerzel: { staerke: 0 }, hose: null, steiss: null, scheitel: null, stirn: null },
  schwinge: { hand: { c: S }, arm: { c: S }, schirm: { c: S }, handdecken: { c: S }, daumen: { c: S }, grosse: { c: S }, mittlere: { c: S, spitze: W, spitzelang: .09 }, kleine: { c: [58, 44, 38], spitze: W, spitzelang: .2 }, unter: { c: [70, 64, 62], spitze: [210, 204, 196] } },
  schwanzfedern: { alle: { c: S, spitze: W, spitzelang: .1 }, innen: { c: S }, aussen: { c: S, spitze: W, spitzelang: .28 } },
  wesen: { gang: "huepfen", schlag: 5.5, flugschwanz: -.1, gleiten: .15, wippen: .2, schwanz: .4, ruf: 4, gewichte: {} },
  feder: .95,
  extra(o) { /* dunkle Kappe ohne Flecken, weißer Steiß bis unter den Schwanz */
    const kappe = o.auf(.16, .26, o.dy + .06 * Math.min(0, o.dx + .3)) * o.auf(-1.5, -1.2, o.dx);
    if (kappe > 0) { o.misch(K, kappe); if (kappe > .4) o.m = { ...o.m, staerke: 0 }; }
    const st = o.auf(-.7, -1.0, o.x) * o.auf(3.25, 2.95, o.y + (o.x + 1.7) * .4);
    if (st > 0) { o.misch(W, st); if (st > .3) o.m = { ...o.m, staerke: 0 }; }
    const vorn = o.auf(.9, 1.4, o.x) * o.auf(2.75, 3.15, o.y) * o.auf(4.75, 4.4, o.y); /* Vorderbrust: Flecken in die Federfarbe, dort verdecken sich die Tropfen */
    if (vorn > 0) o.misch(W, vorn * o.auf(.56, .62, o.rauschen(11))); }
};
