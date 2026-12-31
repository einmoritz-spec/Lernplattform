/* Gimpel (Männchen): schwarze Kappe bis unter das Auge und ums Kinn, rosarote Unterseite und Wange, grauer Rücken, weißer Bürzel, helle Flügelbinde, kurzer dicker schwarzer Schnabel, rund und halslos */
const RO = [226, 80, 72], GR = [128, 132, 142], SZ = [22, 22, 28], W = [240, 238, 234], BL = [30, 34, 56];
const kappe = (o, c) => { if (!(o.Z.kopf > .3 || (o.x > 1.6 && o.y > 4.5))) return; const { dx, dy } = o, a = o.auf;
  /* Unterkante der Kappe: am Kinn tief, unter dem Auge knapp, zum Hinterkopf hin ansteigend */ const linie = -.21 - .24 * a(.25, .75, dx) + .30 * a(-.25, -1.25, dx); o.misch(c, a(-.045, .045, dy - linie) * a(-.66, -.52, dy) * a(-1.55, -1.3, dx - .25 * dy)); };
/* weißer Bürzel nur kurz vor dem Schwanz, grauer Mantel bis in den Nacken */
const rumpfzeichnung = (o, gr) => { const a = o.auf; if (o.unten < .5) { o.misch(gr, a(-1.05, -1.30, o.dx) * a(-1.25, -.8, o.dy) * a(.45, .15, o.dy)); o.misch(W, a(-1.40, -1.62, o.x) * a(-2.35, -2.15, o.x) * a(3.0, 3.3, o.y)); } };
module.exports = {
  id: "gimpel", name: "Gimpel", laenge_cm: 16,
  gestalt: { rumpf: [1.16, 0.9, 0.93], haltung: 15, kopf: 0.85, hals: [0.38, 0.24], ruecken: 0.6, kehle: 0.1, nacken: 0.3, scheitel: -.03, stirn: .04, bein: .82, beindicke: .95 },
  schwanz: { l: 1.34, b: 1.05, winkel: -46, kerbe: .2 }, fluegel: { l: 1.07, spitz: .1, g: 1.2, hoch: 0.4, fall: -0.12 },
  schnabel: { l: .50, h: 1.75, b: 1.75, kegel: .9, bogen: .25, oben: [34, 32, 36], unten: [46, 42, 46], rand: [70, 62, 62] },
  auge: { r: .92, iris: [34, 22, 18], ring: [40, 32, 32] }, beinfarbe: [86, 66, 62], krallen: [44, 36, 34],
  farben: { ruecken: GR, schulter: [122, 126, 138], buerzel: GR, oberschwanz: BL, bauch: RO, brust: RO, flanke: [220, 82, 66], steiss: W, hose: [206, 170, 160], halsseite: RO, kopf: RO, kehle: RO, wange: RO, ohr: RO, nacken: GR, scheitel: SZ, stirn: SZ, zuegel: SZ, ueberauge: SZ, ring: SZ },
  schwinge: { hand: { c: [26, 26, 34], schiller: .3 }, arm: { c: BL, schiller: .55 }, schirm: { c: [30, 32, 46], schiller: .35, nach: i => i === 0 ? { c: [118, 120, 132], aussen: [150, 112, 110], aussenstark: .35 } : {} }, handdecken: { c: SZ }, daumen: { c: SZ }, grosse: { c: SZ, spitze: [220, 220, 224], spitzelang: .46 }, mittlere: { c: [34, 34, 42] }, kleine: { c: GR }, unter: { c: [224, 220, 216] } },
  schwanzfedern: { alle: { c: BL, schiller: .35 } },
  extra(o) { kappe(o, SZ); rumpfzeichnung(o, GR); },
  wesen: { lied: "fein", schlag: 15, gewichte: { singen: 1 } },
  kleider: { w: { farben: { buerzel: [126, 118, 112], ruecken: [118, 98, 82], schulter: [124, 102, 84], bauch: [178, 136, 116], brust: [170, 126, 104], flanke: [164, 122, 100], halsseite: [166, 128, 108], kopf: [166, 126, 104], kehle: [174, 132, 110], wange: [164, 122, 100], ohr: [160, 128, 110], nacken: [138, 134, 136], hose: [196, 176, 160] }, extra(o) { kappe(o, SZ); rumpfzeichnung(o, [126, 118, 114]); }, schwinge: { kleine: { c: [118, 106, 96] }, schirm: { nach: i => i === 0 ? { c: [120, 104, 94] } : {} }, grosse: { spitze: [200, 190, 180] } } } }
};
