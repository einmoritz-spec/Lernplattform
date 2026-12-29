/* Rotkehlchen: rundlich, aufrecht, orange Gesicht und Brust mit blaugrauem Saum, große dunkle Augen, dünner dunkler Schnabel */
const OR = [196, 98, 44], GR = [128, 128, 124];
module.exports = {
  id: "rotkehlchen", name: "Rotkehlchen", laenge_cm: 14,
  gestalt: { rumpf: [1.02, 1.0, .98], haltung: 24, kopf: 1.0, scheitel: .05, stirn: .06, bein: 1.22, beindicke: .85 },
  schwanz: { l: 1.12, b: .95, winkel: -52 }, fluegel: { l: 1.12, spitz: .1 },
  schnabel: { l: .74, h: .95, b: .9, oben: [48, 40, 36], unten: [78, 66, 58] }, auge: { r: 1.12, iris: [36, 22, 14], ring: [50, 42, 36] }, beinfarbe: [128, 92, 72],
  farben: { ruecken: [104, 92, 68], buerzel: [110, 98, 72], oberschwanz: [104, 86, 62], bauch: [226, 220, 208], flanke: [184, 160, 126], brust: OR, steiss: [214, 206, 190], hose: [170, 150, 124], halsseite: GR, nacken: [104, 93, 70], kopf: [104, 92, 68], scheitel: [102, 89, 66], stirn: OR, kehle: OR, wange: OR, zuegel: OR, kinn: OR, ring: [170, 96, 52] },
  schwinge: { hand: { c: [84, 72, 58], aussen: [116, 98, 72], aussenstark: .8 }, arm: { c: [88, 75, 58], aussen: [110, 94, 68] }, schirm: { c: [98, 84, 62] }, handdecken: { c: [84, 72, 56] }, daumen: { c: [84, 72, 56] }, grosse: { c: [100, 87, 64], spitze: [176, 140, 88], spitzelang: .08 }, mittlere: { c: [102, 90, 66] }, kleine: { c: [104, 92, 68] }, unter: { c: [196, 172, 136] } },
  schwanzfedern: { alle: { c: [96, 78, 58], aussen: [112, 90, 64] } },
  extra(o) { /* die orange Fläche reicht bis über das Auge und an die Brustseite, dahinter ein graublauer Saum */
    const d = Math.min(Math.hypot((o.dx - .55) / 1.02, (o.dy + .38) / .82) - 1, Math.hypot((o.x - 2.35) / 1.25, (o.y - 3.65) / 1.35, o.z / 1.28) - 1);
    if (o.unten > .15 || o.Z.kopf > .3) { o.misch(GR, o.auf(.26, .10, d) * o.auf(-.04, .04, d) * .8 * o.auf(2.6, 3.2, o.y)); o.misch([200 + 14 * (o.zufall - .5), 100 + 14 * (o.zufall - .5), 44], o.auf(.03, -.05, d)); } },
  wesen: { schlag: 16, gewichte: { knicksen: 2.2, singen: 2 } }
};
