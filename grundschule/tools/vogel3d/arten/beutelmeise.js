/* Beutelmeise: hellgrauer Kopf mit breiter schwarzer Maske, rostroter Vorderrücken, beigefarbene Unterseite, spitzer Schnabel, Schwingen dunkel mit hellen Säumen. Turnt an Weidenzweigen und Rohrkolben */
const S = [28, 25, 26], KOPF = [206, 204, 200], ROST = [158, 88, 46], C = [232, 212, 180], SAUM = [228, 214, 190];
module.exports = {
  id: "beutelmeise", name: "Beutelmeise", laenge_cm: 11,
  gestalt: { rumpf: [.95, .90, .93], haltung: 18, kopf: .98, scheitel: .06, stirn: .02, nacken: .25, bein: .95, beindicke: 1.05, ruecken: .6, hals: [.12, .10], kehle: 1.2 },
  schwanz: { l: 1.12, b: .95, winkel: -46, kerbe: .22 }, fluegel: { hoch: .4, fall: -.12, g: 1.12, l: 1.04, spitz: .05 },
  schnabel: { l: .68, h: .92, b: .8, kegel: .5, oben: [58, 58, 64], unten: [128, 132, 142] }, auge: { r: .92, iris: [44, 26, 18], ring: [26, 23, 24] }, beinfarbe: [66, 72, 84], krallen: [40, 42, 48],
  farben: { ruecken: [176, 120, 72], schulter: ROST, buerzel: [198, 168, 128], oberschwanz: [170, 144, 112], bauch: C, brust: [230, 206, 172], flanke: [220, 188, 146], steiss: [238, 224, 200], hose: [214, 184, 146], halsseite: [226, 220, 208], kopf: KOPF, nacken: [202, 198, 192], scheitel: [196, 195, 193], kehle: [240, 236, 228], kinn: [242, 239, 232] },
  schwinge: { hand: { c: [44, 38, 36], aussen: SAUM, aussenstark: .7 }, arm: { c: [42, 36, 34], aussen: SAUM, aussenstark: .85 }, schirm: { c: [44, 36, 32], saum: [222, 196, 158], saumbreit: .34 }, handdecken: { c: [40, 34, 32], saum: [180, 152, 118], saumbreit: .16 }, daumen: { c: [36, 31, 30] }, grosse: { c: [118, 58, 34], spitze: [214, 170, 122], spitzelang: .22 }, mittlere: { c: [154, 84, 44] }, kleine: { c: ROST }, unter: { c: [230, 216, 194] } },
  schwanzfedern: { alle: { c: [48, 42, 40], aussen: SAUM, aussenstark: .8 } },
  extra(o) { const { dx, dy, z, x, y } = o, r = (o.zufall - .5) * .1;
    if (y > 3.4) { /* rostroter Vorderrücken, scharf gegen den grauen Nacken */
      if (o.oben > .2) o.misch(ROST, o.auf(-1.75, -2.05, dx + .2 * dy + r) * o.auf(-.9, -.2, x));
      /* Maske: von der Stirn über das Auge bis hinter das Ohr, hinten breiter */
      const h = .27 + .10 * o.auf(.3, -.8, dx), m = Math.max(Math.abs(dy + .04 + .10 * o.auf(0, -1.2, dx)) - h, -(dx + 1.28)); o.misch(S, o.auf(.04, -.04, m + r * .5) * o.auf(1.05, .95, dx)); } },
  wesen: { lied: "fein", schwanz: .3, hang: .3, schlag: 18, gewichte: { singen: 1.2, picken: 2.4 } },
  kleider: { w: { farben: { ruecken: [170, 130, 88], schulter: [166, 108, 64], scheitel: [186, 180, 172], kopf: [198, 192, 184], nacken: [192, 184, 172] }, schwinge: { mittlere: { c: [160, 102, 60] }, kleine: { c: [166, 110, 68] } } } } };
