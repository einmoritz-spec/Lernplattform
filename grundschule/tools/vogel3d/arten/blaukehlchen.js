/* Blaukehlchen (weißsternig): Kehle leuchtend blau mit weißem Stern, darunter schwarzes, weißes und rostrotes Band, rostrote Schwanzwurzel */
/* wie weit eine Feder zur Vorderseite von Kehle und Brust gehört */
const vorn = o => { const s = o.x - (1.5 + Math.max(0, o.y - 4.4) * 1.05 - Math.max(0, 4.0 - o.y) * .55) + (o.rauschen(5, 3) - .5) * .22; return o.auf(-.1, .12, s) * o.auf(-.13, -.27, o.dy) * o.auf(.05, .3, o.unten + o.Z.kopf); };
module.exports = {
  id: "blaukehlchen", name: "Blaukehlchen", laenge_cm: 14,
  gestalt: { rumpf: [.95, .88, .9], haltung: 30, kopf: .88, hals: [.25, .17], ruecken: .5, kehle: -.25, woelbung: -.30, bein: 1.25, beindicke: .72 },
  schwanz: { l: 1.25, b: 1.0, winkel: -46 },
  fluegel: { l: 1.02, spitz: .5, g: 1.2, hoch: .40, fall: -.1 },
  schnabel: { l: .92, h: .95, b: .95, oben: [36, 32, 32], unten: [52, 46, 44] },
  auge: { r: 1.02, iris: [32, 21, 15], ring: [120, 104, 86] }, beinfarbe: [58, 46, 42],
  farben: { kopf: [108, 94, 79], ruecken: [110, 95, 79], schulter: [110, 95, 79], buerzel: [118, 100, 80], oberschwanz: [128, 94, 66], brust: [222, 208, 188], bauch: [230, 224, 213], flanke: [206, 190, 168], steiss: [226, 208, 180], kehle: [120, 104, 90], kinn: [128, 112, 96], halsseite: [112, 98, 84], nacken: [108, 94, 79], scheitel: [102, 88, 74], stirn: [106, 92, 78], zuegel: [74, 66, 60], ueberauge: [218, 206, 184], augenstrich: [78, 67, 58], ohr: [116, 101, 84], wange: [112, 98, 84], bart: [92, 80, 70] },
  schwinge: { hand: { c: [86, 74, 63], saum: [130, 113, 94] }, arm: { c: [92, 79, 66], saum: [132, 115, 95] }, schirm: { c: [98, 84, 70], saum: [138, 121, 100] }, handdecken: { c: [88, 76, 64] }, daumen: { c: [86, 74, 63] }, grosse: { c: [100, 86, 72], saum: [138, 121, 100] }, mittlere: { c: [104, 90, 75] }, kleine: { c: [108, 93, 77] }, unter: { c: [206, 184, 154] } },
  schwanzfedern: { alle: { c: [58, 47, 41], basis: [186, 92, 48] }, innen: { c: [70, 58, 50] }, aussen: { c: [58, 47, 41], basis: [186, 92, 48] } },
  extra(o) { /* von oben nach unten: blaue Kehle mit weißem Stern, schwarzes, weißes und rostrotes Band, weich und leicht ausgefranst */
    const v = vorn(o); if (v < .01) return; const h = o.y - .08 * o.z * o.z + (o.rauschen(3) - .5) * .06, t = 14 * (o.zufall - .5);
    o.misch([182 + t, 88 + t * .6, 44], v * o.auf(1.55, 1.73, h));
    o.misch([234, 230, 220], v * o.auf(2.01, 2.07, h));
    o.misch([30, 30, 38], v * o.auf(2.20, 2.26, h));
    o.misch([24 + t * .5, 92 + t, 196 + t], v * o.auf(2.40, 2.52, h));
    const a = Math.atan2(o.z, o.y - 4.12), r = Math.hypot(o.z, (o.y - 4.12) * 1.15) * (1 - .22 * Math.cos(5 * a));
    o.misch([244, 243, 238], v * o.auf(.42, .28, r)); },
  wesen: { lied: "schwatz", schwanz: 0.7, gang: "huepfen", schlag: 14, wippen: .5, gewichte: { knicksen: 0.7, singen: 3, picken: 2 } },
  kleider: { w: { farben: { kehle: [232, 224, 206], kinn: [236, 229, 212], bart: [150, 132, 112], halsseite: [124, 107, 88], wange: [128, 112, 92] },
    extra(o) { /* helle Kehle, dunkler Bartstreif, darunter ein Band aus dunklen Flecken */
      const v = vorn(o), h = o.y - .12 * o.z * o.z;
      o.misch([234, 227, 210], v * o.auf(2.65, 2.9, h));
      const bart = Math.abs(o.dy - (-.2 + (o.dx - .65) * .72)) + (o.rauschen(7) - .5) * .1; o.misch([62, 52, 46], o.auf(.17, .07, bart) * o.auf(-1.0, -.7, o.dx) * o.auf(.7, .5, o.dx) * o.auf(-.15, -.3, o.dy));
      const band = Math.exp(-Math.pow((h - 2.55) / .24, 4)), fleck = o.auf(.34, .5, o.rauschen(3.6)); o.misch([84, 70, 60], v * band * (.2 + .7 * fleck));
      o.misch([172, 108, 64], v * Math.exp(-Math.pow((h - 2.05) / .22, 2)) * .5); } } },
};
