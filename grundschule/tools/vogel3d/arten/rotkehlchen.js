/* Rotkehlchen: rundlich, aufrecht, orange Gesicht und Brust mit blaugrauem Saum, große dunkle Augen, dünner dunkler Schnabel */
const OR = [196, 98, 44], GR = [128, 128, 124];
module.exports = {
  id: "rotkehlchen", name: "Rotkehlchen", laenge_cm: 14,
  gestalt: { rumpf: [.98, 1.08, 1.06], haltung: 24, kopf: .98, hals: [.22, .13], kehle: -.20, woelbung: -.26, scheitel: .05, stirn: .06, bein: 1.2, beindicke: .68 },
  schwanz: { l: 1.12, b: .95, winkel: -46 }, fluegel: { l: 1.08, spitz: .2, g: 1.2, hoch: .43, fall: -.1 },
  schnabel: { l: .74, h: .95, b: .9, oben: [48, 40, 36], unten: [78, 66, 58] }, auge: { r: 1.12, iris: [36, 22, 14], ring: [50, 42, 36] }, beinfarbe: [128, 92, 72],
  farben: { ruecken: [104, 92, 68], buerzel: [110, 98, 72], oberschwanz: [104, 86, 62], bauch: [226, 220, 208], flanke: [184, 160, 126], brust: OR, steiss: [214, 206, 190], hose: [170, 150, 124], halsseite: GR, nacken: [104, 93, 70], kopf: [104, 92, 68], scheitel: [102, 89, 66], stirn: OR, kehle: OR, wange: OR, zuegel: OR, kinn: OR, ring: [170, 96, 52] },
  schwinge: { hand: { c: [93, 81, 67], aussen: [116, 98, 72], aussenstark: .8 }, arm: { c: [97, 84, 67], aussen: [110, 94, 68], saum: [146, 128, 96], saumbreit: .14 }, schirm: { c: [107, 93, 71], saum: [142, 124, 92], saumbreit: .14 }, handdecken: { c: [93, 81, 65] }, daumen: { c: [93, 81, 65] }, grosse: { c: [109, 96, 73], saum: [138, 122, 92], saumbreit: .12, spitze: [176, 140, 88], spitzelang: .08 }, mittlere: { c: [111, 99, 75] }, kleine: { c: [113, 101, 77] }, unter: { c: [196, 172, 136] } },
  schwanzfedern: { alle: { c: [105, 87, 67], aussen: [112, 90, 64] } },
  extra(o) { /* eine zusammenhängende orange Fläche von der Stirn bis zur Brust, ringsum ein graublauer Saum */
    const e1 = Math.hypot((o.dx - .55) / 1.02, (o.dy + .38) / .82) - 1, e2 = Math.hypot((o.x - 2.25) / 1.30, (o.y - 3.85) / 1.45, o.z / 1.45) - 1;
    const h = Math.max(.45 - Math.abs(e1 - e2), 0) / .45, d = Math.min(e1, e2) - h * h * .45 * .25 + (o.rauschen(5) - .5) * .08; /* weich vereinigt, damit zwischen Kehle und Brust keine Stufe bleibt */
    if (o.unten > .15 || o.Z.kopf > .3) { o.misch(GR, o.auf(.28, .10, d) * o.auf(-.04, .04, d) * .85 * o.auf(2.6, 3.2, o.y)); o.misch([212 + 16 * (o.zufall - .5), 108 + 16 * (o.zufall - .5), 38], o.auf(.04, -.05, d)); } },
  wesen: { schwanz: 0.3, schlag: 16, gewichte: { knicksen: 2, singen: 2 } }
};
