/* Berglaubsänger: Unterseite seidig weiß bis zur Kehle, Kopf und Rücken matt graugrün, helles Gesicht fast ohne Streif, darin das dunkle Auge,
   leuchtend gelbgrün nur Schwingensäume, Schwanzränder und Bürzel; Schirmfedern weißlich gesäumt */
const D = [82, 80, 62], S = [150, 154, 58], GR = [130, 126, 100], W = [234, 235, 230], BU = [170, 172, 62];
module.exports = {
  id: "berglaubsaenger", name: "Berglaubsänger", laenge_cm: 11,
  gestalt: { nacken: .05, rumpf: [1.13, .75, .8], haltung: 8, kopf: .87, hals: [.38, .28], ruecken: .4, kehle: 0, scheitel: .03, stirn: .03, bein: 1.04, beindicke: .7, woelbung: -.2 },
  schwanz: { l: 1.12, b: .88, winkel: -44, kerbe: .18 }, fluegel: { l: 1.12, spitz: .22, hoch: .42, fall: -.12, g: 1.14 },
  schnabel: { l: .74, h: .78, b: .84, oben: [116, 92, 72], unten: [214, 162, 118], spitze: [98, 78, 62], spitzeab: .75 },
  auge: { r: 1.08, iris: [34, 22, 14], ring: [222, 218, 200], lid: [186, 180, 150] }, beinfarbe: [104, 84, 68], krallen: [100, 80, 64],
  farben: { ruecken: GR, schulter: [138, 134, 104], buerzel: BU, oberschwanz: [150, 152, 64], bauch: W, brust: W, flanke: [226, 226, 218], steiss: [236, 236, 228], hose: [212, 210, 194], halsseite: [176, 171, 150], nacken: [138, 133, 110], kopf: [142, 135, 112], scheitel: [127, 120, 97], stirn: [146, 139, 116], kehle: [236, 236, 230], kinn: [234, 233, 226], wange: [186, 180, 160], ohr: [166, 160, 138], zuegel: [196, 189, 168], ueberauge: [172, 166, 142], ring: [220, 216, 200] },
  schwinge: { hand: { c: D, aussen: S, aussenstark: .5 }, arm: { c: [88, 86, 64], saum: [162, 166, 62], saumbreit: .34 }, schirm: { c: [90, 86, 70], saum: [208, 206, 178], saumbreit: .30 }, handdecken: { c: [96, 96, 58], aussen: [142, 146, 56], aussenstark: .5 }, daumen: { c: [90, 88, 60] }, grosse: { c: [98, 96, 66], saum: [164, 168, 72], saumbreit: .3 }, mittlere: { c: [118, 116, 78], saum: [154, 156, 88], saumbreit: .25 }, kleine: { c: [132, 128, 94] }, unter: { c: [224, 221, 180] } },
  schwanzfedern: { alle: { c: [84, 80, 62], aussen: [146, 150, 62], aussenstark: .5 } },
  extra(o) { if (o.x < -.6) o.misch(BU, o.auf(2.75, 3.05, o.y) * o.auf(-.6, -1.0, o.x) * o.auf(-.9, -.65, o.n[1])); /* Seite über der Flügelspitze wie der Bürzel */
    const { dx, dy, auf } = o; if (o.Z.kopf < .3 && o.Z.kehle < .3) return;
    /* weiße Kehle zieht bis an die Wange, der Kopf wird nach unten weich heller */
    o.misch([236, 236, 230], auf(-.28, -.72, dy + .22 * dx + (o.zufall - .5) * .12) * auf(-1.0, -.2, dx) * auf(3.6, 3.8, o.y));
    /* helles Gesicht um das Auge, nur ein Hauch von Augenstrich dahinter */
    o.misch([214, 209, 190], .75 * auf(.62, .30, Math.hypot(dx * .8, dy)));
    o.misch([138, 130, 106], .42 * auf(.10, .04, Math.abs(dy - .02)) * auf(-.9, -.6, dx) * auf(-.20, -.32, dx));
    o.misch([150, 142, 118], .5 * auf(.10, .04, Math.abs(dy + .02)) * auf(.95, .8, dx) * auf(.25, .4, dx));
    const r = Math.hypot(dx, dy); o.misch([232, 229, 212], auf(.36, .30, r) * auf(.19, .23, r)); },
  wesen: { lied: "triller", schlag: 19, gewichte: { singen: 3 } }
};
