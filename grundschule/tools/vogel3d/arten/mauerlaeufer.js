/* Mauerläufer: grau wie Fels, sehr langer dünner gebogener Schnabel, karminrote Flügeldecken, breite runde schwarze Flügel mit weißen Punkten, kurzer schwarzer Schwanz mit hellen Ecken. Klettert an der Wand und zuckt dabei mit den Flügeln */
const G = [150, 155, 163], U = [92, 94, 102], S = [38, 38, 42], ROT = [204, 38, 62], W = [238, 236, 230];
const kehle = (c, tief) => o => { const { dx, dy, auf } = o, r = (o.zufall - .5) * .12;
  const k = auf(-.16, -.3, dy + r - .1 * Math.max(0, dx)) * auf(-.75, -.45, dx + .3 * (dy + .4) + r) * (o.Z.kopf > .15 ? 1 : 0), b = o.auf(tief + .35, tief - .2, Math.hypot((o.x - 2.5) / 1.0, (o.y - 4.1) / 1.15) + r) * o.auf(.2, .55, o.unten) * o.auf(1.2, 1.7, o.x);
  o.misch(c, Math.max(k, b)); };
module.exports = {
  id: "mauerlaeufer", name: "Mauerläufer", laenge_cm: 16.5,
  gestalt: { rumpf: [1.06, .80, .84], haltung: -2, kopf: .86, hals: [.85, -.34], ruecken: .5, kehle: .6, nacken: .1, scheitel: -.05, stirn: -.06, bein: .7, beindicke: .95, zehe: 1.3, kralle: 1.7 },
  schwanz: { l: .92, b: 1.15, winkel: -58, stufe: .1 }, fluegel: { hoch: -.1, fall: -.14, g: 1.32, l: 1.12, spitz: 0, breit: 1.1 },
  schnabel: { l: 2.9, h: .74, b: .7, bogen: .8, oben: [30, 29, 32], unten: [38, 36, 40] },
  auge: { r: .86, iris: [34, 22, 16], ring: [104, 106, 112] }, beinfarbe: [40, 38, 42], krallen: [26, 24, 28],
  farben: { ruecken: G, schulter: G, buerzel: [138, 142, 150], oberschwanz: [104, 106, 114], bauch: U, brust: [100, 102, 110], flanke: U, steiss: [82, 84, 92], hose: U, halsseite: [128, 132, 140], nacken: G, kopf: [138, 142, 150], scheitel: [128, 131, 139], stirn: [128, 131, 139], kehle: [44, 44, 49], wange: [124, 127, 135], ohr: [130, 134, 142], zuegel: [100, 102, 109], kinn: [44, 44, 49] },
  muster: { steiss: { art: "saum", farbe: W, staerke: .6, abstand: .3 }, ruecken: false, schulter: false, kopf: false, brust: false, bauch: false, flanke: false, kehle: false, wange: false, scheitel: false },
  schwinge: {
    hand: { c: S, spitze: [170, 168, 166], spitzelang: .03, nach: i => i > 5 && i < 9 ? { quer: 1, aussen: S, saum: W } : { basis: ROT, basislang: .5 } },
    arm: { c: S, basis: ROT, basislang: .46, spitze: [150, 148, 148], spitzelang: .04 }, schirm: { c: [56, 56, 62], saum: [120, 122, 128], saumbreit: .16 },
    handdecken: { c: ROT, spitze: S, spitzelang: .2 }, daumen: { c: S }, grosse: { c: ROT, spitze: [70, 44, 52], spitzelang: .14 }, mittlere: { c: ROT }, kleine: { c: [176, 40, 60], nach: i => i % 3 === 0 ? { c: [140, 60, 74] } : {} }, unter: { c: [154, 80, 88] }
  },
  schwanzfedern: { alle: { c: S, spitze: [168, 168, 170], spitzelang: .1 }, 4: { spitze: W, spitzelang: .22 }, aussen: { c: S, spitze: W, spitzelang: .32 } },
  extra: kehle([42, 42, 47], .85),
  wesen: { lied: "fein", klettern: 1, schlag: 7, gleiten: .25, schwanz: .2, hang: .3, zucken: 2, gewichte: { singen: .8, picken: 3, putzen: 0 } },
  kleider: {
    w: { farben: { kehle: [206, 204, 200], kinn: [214, 212, 208], brust: [140, 143, 150] }, extra: kehle([206, 204, 200], .55) },
    winter: { farben: { kehle: W, kinn: W, brust: [186, 187, 190], kopf: [150, 148, 146], scheitel: [142, 136, 130], halsseite: [172, 174, 178] }, extra: kehle([238, 236, 231], .85) }
  }
};
