/* Sumpfrohrsänger: schlicht olivbraun, flache Stirn, langer Schnabel, kurzer heller Überaugenstreif, weißliche Kehle, helle Beine, gerundeter Schwanz. Singt aus Hochstauden, klettert an Stängeln */
const D = [88, 78, 58], S = [128, 116, 86], WEISS = [238, 232, 214];
module.exports = {
  id: "sumpfrohrsaenger", name: "Sumpfrohrsänger", laenge_cm: 14,
  gestalt: { nacken: .1, rumpf: [1.18, .75, .77], haltung: 9, kopf: .84, hals: [.4, .28], ruecken: .4, kehle: 0, scheitel: .0, stirn: -.12, bein: 1.1, beindicke: .85, woelbung: -.2 },
  schwanz: { l: 1.36, b: 1.0, winkel: -48, stufe: .35 }, fluegel: { l: 1.16, spitz: .28, hoch: .45, fall: -.12, g: 1.16 },
  schnabel: { l: 1.08, h: .96, b: 1.05, oben: [88, 74, 58], unten: [206, 158, 112], spitze: [84, 68, 54], spitzeab: .8, rand: [220, 160, 100] },
  auge: { r: 1.02, iris: [70, 50, 32], ring: [212, 202, 176], lid: [170, 158, 128] }, beinfarbe: [186, 146, 108], krallen: [150, 118, 86],
  farben: { ruecken: [122, 111, 82], schulter: [122, 111, 82], buerzel: [134, 120, 86], oberschwanz: [122, 110, 80], bauch: [234, 226, 202], brust: [224, 212, 180], flanke: [208, 190, 152], steiss: [232, 222, 196], hose: [196, 178, 142], halsseite: [168, 153, 118], nacken: [122, 111, 83], kopf: [134, 122, 92], scheitel: [116, 106, 79], stirn: [122, 111, 82], kehle: WEISS, kinn: WEISS, wange: [180, 166, 130], ohr: [146, 133, 101], zuegel: [128, 114, 84] },
  schwinge: { hand: { c: [80, 71, 54], aussen: S, aussenstark: .5, spitze: [178, 164, 132], spitzelang: .04 }, arm: { c: D, aussen: S, aussenstark: .65 }, schirm: { c: [90, 79, 58], saum: [158, 142, 106], saumbreit: .28 }, handdecken: { c: [100, 89, 66] }, daumen: { c: [82, 72, 54] }, grosse: { c: [104, 93, 68], saum: [140, 126, 94], saumbreit: .25 }, mittlere: { c: [116, 104, 77] }, kleine: { c: [120, 109, 80] }, unter: { c: [222, 212, 184] } },
  schwanzfedern: { alle: { c: D, aussen: [120, 108, 80], aussenstark: .5 } },
  extra(o) { if (o.x < -.6) o.misch([134, 120, 86], o.auf(2.75, 3.05, o.y) * o.auf(-.6, -1.0, o.x) * o.auf(-.9, -.65, o.n[1]));
    const { dx, dy, auf } = o; /* heller Streif nur vom Schnabel bis zum Auge */
    o.misch([226, 214, 178], .65 * auf(.2, .36, o.z) * auf(.12, .05, Math.abs(dy - .26)) * auf(-.35, .05, dx) * auf(.95, .75, dx)); o.misch([104, 91, 66], .6 * auf(.10, .04, Math.abs(dy + .01)) * auf(.15, .3, dx) * auf(.95, .75, dx));
    o.misch(WEISS, .9 * auf(-.50, -.72, dy) * auf(-.5, -.1, dx)); },
  wesen: { lied: "schwatz", schlag: 16, schwanz: .3, gewichte: { singen: 5, picken: 1.4 } } };
