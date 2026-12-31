/* Eichelhäher: rosabraun, breiter schwarzer Bartstreif, gestrichelter heller Scheitel, blau gebändertes Flügelfeld, weißer Bürzel, schwarzer Schwanz */
const W = [238, 236, 230], S = [40, 38, 42], BL = { c: [62, 152, 222], quer: 1, aussen: [20, 44, 96], saum: [160, 210, 244] };
const strich = { art: "strich", farbe: [34, 28, 28], staerke: .95, abstand: .15, gross: 1.15 };
module.exports = {
  id: "eichelhaeher", name: "Eichelhäher", laenge_cm: 34,
  gestalt: { woelbung: -.28, ruecken: .3, kehle: 0, rumpf: [1.17, .74, .78], haltung: 10, kopf: .8, hals: [.65, .55], nacken: 0, scheitel: .08, stirn: .04, haube: .06, bein: 1.05, beindicke: 1.15, borsten: 0 },
  schwanz: { l: 1.65, b: 1.25, winkel: -52, stufe: .16 },
  fluegel: { l: 1.2, g: 1.44, hoch: .47, fall: -.12, breit: .92 },
  schnabel: { l: 1, h: 1.75, b: 1.25, kegel: .2, bogen: .2, haken: .12, oben: [50, 46, 46], unten: [66, 58, 56] },
  auge: { r: 1, iris: [150, 194, 224], ring: [96, 70, 62] }, beinfarbe: [138, 116, 106],
  farben: { ruecken: [144, 106, 100], schulter: [140, 102, 96], buerzel: W, oberschwanz: W, brust: [172, 134, 120], bauch: [188, 150, 130], flanke: [174, 132, 116], steiss: W, kehle: [232, 224, 212], kinn: [232, 224, 212], halsseite: [166, 120, 106], nacken: [162, 114, 100], scheitel: [200, 188, 176], stirn: [210, 200, 190], zuegel: [196, 174, 158], kopf: [166, 122, 108] },
  muster: { scheitel: strich, stirn: strich },
  schwinge: {
    hand: { c: [44, 42, 46], aussen: [206, 208, 212], aussenstark: .85, spitze: [40, 38, 42], spitzelang: .2 },
    arm: { c: S, basis: W, basislang: .32, nach: i => i > 0 && i < 5 ? { basislang: .64 } : {} },
    schirm: { c: S, basis: [120, 56, 34], basislang: .4 },
    handdecken: BL, daumen: BL, grosse: { c: [36, 34, 38], nach: i => i < 4 ? BL : {} },
    mittlere: { c: [148, 106, 94] }, kleine: { c: [158, 112, 97] }, unter: { c: [150, 132, 122] } },
  schwanzfedern: { alle: { c: [34, 33, 37] }, aussen: { c: [46, 43, 46] } },
  wesen: { gang: "huepfen", schlag: 5, flugschwanz: -.1, gleiten: .15, wippen: .3, schwanz: .4, ruf: 3, gewichte: {} },
  feder: .95,
  extra(o) { /* breiter Bartstreif vom Schnabelgrund schräg nach hinten unten, rosa Flanke bis an den Bürzel */
    o.misch([176, 132, 112], o.auf(.85, 1.15, o.z) * o.auf(-1.9, -1.3, o.x) * o.auf(-.4, -.9, o.x) * o.auf(3.9, 3.4, o.y));
    o.misch([172, 134, 120], Math.max(o.Z.kehle, o.Z.kinn) * o.auf(-.62, -.90, o.dy + .16 * (o.zufall - .5))); /* Kehle weich in die Brust */
    const ax = .72, ay = -.22, bx = -.2, by = -.62, t = Math.max(0, Math.min(1, ((o.dx - ax) * (bx - ax) + (o.dy - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
    const d = Math.hypot(o.dx - ax - t * (bx - ax), o.dy - ay - t * (by - ay));
    if (o.x > 1.3) { const w = o.auf(.19, .13, d); if (w > 0) { o.misch([24, 22, 26], w); if (w > .4) o.m = { ...o.m, staerke: 0 }; } } }
};
