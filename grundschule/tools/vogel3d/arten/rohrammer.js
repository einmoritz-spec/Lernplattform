/* Rohrammer, Männchen im Prachtkleid: schwarzer Kopf und Latz, weißer Bartstreif und Halsband, rostbraun und schwarz gestreifter Rücken, helle Unterseite mit feinen Flankenstreifen, weiße Schwanzaußenkanten */
const K = [22, 19, 18], W = [236, 232, 222], RO = [150, 92, 46], D = [44, 34, 28], BU = [196, 164, 118];
const linie = (dx, p) => { if (dx >= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (dx >= p[i][0]) return p[i][1] + (p[i - 1][1] - p[i][1]) * (dx - p[i][0]) / (p[i - 1][0] - p[i][0]); return p[p.length - 1][1]; };
const band = (o, x0, y0, x1, y1, b) => { const ax = x1 - x0, ay = y1 - y0, t = Math.max(0, Math.min(1, ((o.dx - x0) * ax + (o.dy - y0) * ay) / (ax * ax + ay * ay))); return o.auf(b * 1.55, b * .55, Math.hypot(o.dx - x0 - ax * t, o.dy - y0 - ay * t) + (o.rauschen(9) - .5) * .08); };
const vorn = o => o.Z.kopf > .3 || (o.x > 1.2 && o.y > 3.4) || (o.y > 4.3 && o.x > .2);
/* Kopf der Weibchen: heller Überaugenstreif und Bartstreif, dunkler Bartstrich, gerahmte Ohrdecken */
const kopfW = o => {
  if (!vorn(o)) return;
  const m = (f, w) => { if (w > .02) { o.misch(f, w); if (w > .4) o.m = { ...o.m, staerke: 0 }; } };
  if (o.Z.kopf > .3 && o.dx < .75) {
    m([232, 214, 176], Math.max(band(o, .50, .22, -.15, .33, .11), band(o, -.15, .33, -1.05, .10, .10)));
    m([104, 68, 38], band(o, -.35, -.16, -.75, -.22, .22) * .65 * o.auf(-.05, -.25, o.dx));
    m([60, 42, 28], Math.max(band(o, -.22, -.03, -.95, -.14, .08), band(o, -.95, -.14, -.78, -.48, .08), band(o, -.78, -.48, .10, -.34, .06)));
    m([236, 224, 194], Math.max(band(o, .55, -.26, -.15, -.56, .10), band(o, -.15, -.56, -.95, -.62, .09)));
  }
  m([58, 40, 28], Math.max(band(o, .50, -.42, .00, -.78, .085), band(o, .00, -.78, -.35, -1.05, .10) * .85) * o.auf(.18, .35, Math.abs(o.z)));
};
module.exports = {
  id: "rohrammer", name: "Rohrammer", laenge_cm: 15,
  gestalt: { rumpf: [1.16, .74, .79], woelbung: -.3, haltung: 14, kopf: 0.8, hals: [0.4, 0.35], ruecken: 0.5, kehle: 0, scheitel: .03, stirn: .07, bein: 1.02, beindicke: .82, nacken: 0.2 },
  schwanz: { l: 1.62, b: .95, winkel: -48, kerbe: .22 }, fluegel: { l: 1.03, spitz: .08, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: .68, h: .95, b: .9, kegel: .62, oben: [52, 48, 48], unten: [96, 88, 86], spitze: [36, 32, 32], spitzeab: .72 },
  auge: { r: 1.0, iris: [44, 26, 14], ring: [60, 46, 36] }, beinfarbe: [104, 74, 58],
  farben: { ruecken: [150, 108, 66], schulter: [140, 94, 52], buerzel: [140, 134, 122], oberschwanz: [120, 104, 90], bauch: [232, 228, 218], brust: [222, 218, 208], flanke: [196, 188, 176], steiss: [234, 230, 220], hose: [178, 166, 148], nacken: [146, 116, 84], halsseite: W, kopf: [226, 220, 208], ring: K, zuegel: K, kehle: W, wange: W, ohr: W, kinn: W },
  muster: {
    ruecken: { art: "strich", farbe: [30, 22, 18], staerke: .95, abstand: .2, gross: 1.15 },
    schulter: { art: "strich", farbe: [30, 22, 18], staerke: .95, abstand: .19, gross: 1.1 },
    buerzel: { art: "strich", farbe: [80, 70, 60], staerke: .4, abstand: .2 },
    flanke: { art: "strich", farbe: [74, 58, 46], staerke: .9, abstand: .22 },
    nacken: { art: "strich", farbe: [50, 38, 28], staerke: .8, abstand: .17 }, halsseite: false, kopf: false, kehle: false, brust: false, bauch: false
  },
  schwinge: { hand: { c: D, aussen: [150, 116, 82], aussenstark: .6 }, arm: { c: D, aussen: [160, 96, 46], aussenstark: .85 }, schirm: { c: [32, 24, 20], saum: [178, 112, 56], saumbreit: .36 }, handdecken: { c: D }, daumen: { c: D }, grosse: { c: [34, 26, 22], saum: RO, saumbreit: .34, spitze: BU, spitzelang: .12 }, mittlere: { c: [36, 28, 22], spitze: [186, 132, 76], spitzelang: .3 }, kleine: { c: [142, 84, 42] }, unter: { c: [224, 220, 210] } },
  schwanzfedern: { alle: { c: [48, 38, 32], saum: [130, 100, 72], saumbreit: .1 }, 4: { c: D, spitze: W, spitzelang: .42, aussen: W, aussenstark: .7 }, aussen: { c: D, aussen: W, spitze: W, spitzelang: .6 } },
  extra(o) {
    if (!vorn(o)) return;
    const r = (o.rauschen(8) - .5) * .09, u = linie(o.dx, [[.7, -.14], [.5, -.22], [-.15, -.55], [-.95, -.78]]) + r;
    /* Haube: alles über dem Bartstreif und vor dem Halsband */
    const haube = o.Z.kopf > .25 ? o.auf(.05, .15, o.dy - u) * o.auf(-1.34, -1.12, o.dx + .22 * o.dy + r) : 0;
    /* Latz: vom Kinn spitz auf die Brust */
    const breite = linie(-o.y, [[-3.8, .05], [-4.15, .5], [-4.6, .95], [-5.1, .95]]) + r * 2;
    const latz = o.x > 1.15 && o.y < 5.3 ? o.auf(.1, -.08, Math.abs(o.z) - breite) * o.auf(3.75, 4.05, o.y + r * 2) * o.auf(.0, .5, o.dx + .65) * o.auf(.06, -.06, o.dy - u + .17) : 0;
    /* schmales weißes Halsband, dahinter der braune Mantel */
    const h = o.dx + .22 * o.dy + r, band2 = o.auf(-1.95, -1.6, h) * o.auf(-.55, -.9, h) * o.auf(4.1, 4.4, o.y) + o.auf(.05, -.05, o.dy - u) * o.auf(-.35, -.7, o.dx) * o.auf(-1.95, -1.6, h) * o.auf(4.0, 4.3, o.y);
    if (band2 > .02 && o.Z.kopf > .1) { o.misch(W, band2); if (band2 > .4) o.m = { ...o.m, staerke: 0 }; }
    const w = Math.max(haube, latz);
    if (w > .02) { o.misch(K, w); if (w > .35) o.m = { ...o.m, staerke: 0 }; }
  },
  wesen: { lied: "ammer", schlag: 17, gang: "huepfen", gewichte: { singen: 1.8 } },
  kleider: {
    w: {
      farben: { ruecken: [176, 126, 68], schulter: [164, 108, 56], buerzel: [164, 126, 84], bauch: [236, 224, 196], brust: [222, 192, 146], flanke: [208, 164, 110], steiss: [238, 228, 204], nacken: [170, 128, 80], halsseite: [204, 166, 114], kopf: [150, 110, 68], kehle: [238, 230, 208], wange: [168, 128, 82], ohr: [146, 104, 62], scheitel: [128, 82, 42], stirn: [120, 78, 42], zuegel: [176, 146, 104], ueberauge: [216, 192, 150], kinn: [238, 230, 208] },
      muster: { brust: { art: "strich", farbe: [110, 76, 46], staerke: .75, abstand: .22 }, flanke: { art: "strich", farbe: [96, 66, 42], staerke: .9, abstand: .21 }, scheitel: { art: "strich", farbe: [54, 36, 22], staerke: .7, abstand: .13 }, nacken: { art: "strich", farbe: [86, 66, 44], staerke: .5, abstand: .18 } },
      extra: kopfW
    }
  }
};
