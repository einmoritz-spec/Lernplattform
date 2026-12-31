/* Weidenmeise: mattschwarze Kappe bis in den Nacken, weiße Wange, kleiner Kinnfleck, graubrauner Rücken, helles Feld auf den Armschwingen, dicker Nacken */
const T = require("./tannenmeise"), W = [240, 238, 232], S = [32, 30, 31], GR = [134, 124, 110], F = [186, 179, 165];
module.exports = { ...T, id: "weidenmeise", name: "Weidenmeise", laenge_cm: 12,
  gestalt: { woelbung: -.2, ...T.gestalt, rumpf: [1.02, .79, .84], haltung: 11, kopf: 1.02, nacken: .1, scheitel: .04, hals: [.18, .14], kehle: .1 }, schwanz: { l: 1.18, b: .95, winkel: -46, stufe: .12 },
  schnabel: { l: .5, h: 1.0, b: .95, kegel: .42, oben: [34, 33, 36], unten: [58, 57, 60] }, auge: { r: .92, iris: [38, 24, 18], ring: [40, 38, 40] }, beinfarbe: [92, 100, 112],
  farben: { ruecken: GR, schulter: GR, buerzel: [142, 130, 112], oberschwanz: [116, 108, 98], bauch: [232, 226, 214], brust: [236, 231, 220], flanke: [208, 190, 164], steiss: [222, 208, 186], hose: [190, 176, 154], halsseite: [204, 192, 174], nacken: GR, kopf: S, kehle: W, ring: S },
  schiller: {},
  schwinge: { hand: { c: [72, 68, 66], aussen: [150, 145, 136], aussenstark: .7 }, arm: { c: [76, 72, 68], aussen: F, aussenstark: .95 }, schirm: { c: [88, 82, 75], saum: F, saumbreit: .4 }, handdecken: { c: [84, 79, 73] }, daumen: { c: [76, 71, 67] }, grosse: { c: [104, 97, 87], saum: [148, 139, 124], saumbreit: .22 }, mittlere: { c: [120, 111, 98] }, kleine: { c: [130, 120, 106] }, unter: { c: [214, 209, 198] } },
  schwanzfedern: { alle: { c: [82, 77, 72], aussen: [126, 119, 109], aussenstark: .6 } },
  extra(o) { const { dx, dy, z } = o, r = (o.zufall - .5) * .06;
    if (o.y > 3.6) {
      /* große weiße Wange, reicht weit nach hinten */
      const w = Math.max(dy + .08 + .05 * dx, dx - .66, -(dx + 1.32 + .1 * Math.sin(dy * 3.5))); o.misch(W, o.auf(.04, -.04, w + r) * o.auf(.12, .3, z)); if (o.auf(-1.5, -1.8, dx) > .5 && z > .5) o.misch([214, 204, 188], .5);
      o.misch(S, o.auf(-.06, .02, dy + .05 * dx + r) * o.auf(-2.15, -1.9, dx + r)); o.misch(S, o.auf(.52, .36, z + r) * o.auf(-1.0, -1.2, dx) * o.auf(-1.2, -1.0, dy) * o.auf(-2.3, -2.05, dx)); }
    /* kleiner Kinnfleck, unten ausgefranst */
    if (o.unten > .1) o.misch(S, o.auf(-.80, -.64, dy + (o.zufall - .5) * .2) * o.auf(-.05, .2, dx) * o.auf(.38, .25, z)); },
  wesen: { lied: "zilpzalp", schwanz: .3, hang: .3, schlag: 18, gewichte: { singen: 1.6, picken: 2 } } };
