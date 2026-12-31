/* Zitronenzeisig (Zitronengirlitz), Männchen: zitronengelb an Stirn, Gesicht und Unterseite, blaugrauer Nacken und Halsseiten, grünlicher kaum gestrichelter Rücken, zwei gelbgrüne Flügelbinden, keine Strichelung unten */
const E = require("./erlenzeisig.js"), S = [42, 40, 35], K = [36, 34, 29], GR = [150, 156, 166], Y = [226, 206, 52], BI = [204, 200, 76];
const st = (farbe, staerke, abstand) => ({ art: "strich", farbe, staerke, abstand, gross: 1 });
/* gelbe Maske vorn, Grau vom Scheitel über die Ohrdecken bis an die Brustseiten */
const gesicht = (gelb, grau, k) => o => { const { dx, dy, auf } = o, r = (o.rauschen(7) - .5) * .16;
  if (o.Z.kopf > .2) { const vorn = auf(-.32, .02, dx + r - .12 * Math.max(0, dy) + .1 * Math.min(0, dy)); o.misch(grau, (1 - vorn) * .95 * auf(-1.5, -1.2, dx)); o.misch(gelb, vorn * .92);
    o.misch([134, 128, 74], auf(1.15, .75, Math.hypot((dx - .5) / .36, (dy + .02) / .1)) * .6 * k); }
  const s = auf(1.2, .75, Math.hypot((o.x - 1.35) / .9, (o.y - 4.25) / .75) + r) * auf(.75, 1.25, Math.abs(o.z)); o.misch(grau, s * .85); };
module.exports = {
  ...E, id: "zitronenzeisig", name: "Zitronenzeisig", laenge_cm: 12.3, kleider: undefined,
  gestalt: { ...E.gestalt, rumpf: [1.1, .75, .80], kopf: 0.83, hals: [0.36, 0.27], kehle: 0.1, nacken: 0.3 }, schwanz: { l: 1.24, b: .9, winkel: -45, kerbe: .4 },
  schnabel: { ...E.schnabel, l: .70, h: 1.02, oben: [116, 104, 98], unten: [170, 150, 136], spitze: [58, 50, 46] },
  farben: { ruecken: [140, 142, 74], schulter: [138, 142, 70], buerzel: [204, 200, 72], oberschwanz: [150, 152, 78], bauch: [230, 214, 92], brust: Y, flanke: [208, 194, 74], steiss: [236, 230, 168], hose: [200, 190, 110], nacken: GR, halsseite: GR, kopf: [196, 188, 88], scheitel: [172, 170, 108], stirn: [222, 200, 48], kehle: [230, 210, 48], wange: [214, 198, 62], ohr: GR, zuegel: [168, 158, 74], ring: [222, 206, 80] },
  muster: { ruecken: st([84, 84, 48], .45, .26), schulter: st([84, 84, 48], .35, .28), flanke: false, bauch: false, brust: false, kopf: false, kehle: false, nacken: false, halsseite: false, steiss: false },
  schwinge: { hand: { c: S, aussen: [172, 170, 82], aussenstark: .55 }, arm: { c: S, aussen: [164, 162, 80], aussenstark: .6 }, schirm: { c: [46, 44, 38], saum: [184, 182, 134], saumbreit: .24 }, handdecken: { c: K }, daumen: { c: K }, grosse: { c: K, spitze: BI, spitzelang: .4 }, mittlere: { c: [60, 60, 40], spitze: BI, spitzelang: .55 }, kleine: { c: [142, 146, 72] }, unter: { c: [214, 210, 180] } },
  schwanzfedern: { alle: { c: S, aussen: [150, 150, 92], aussenstark: .5 } },
  extra: gesicht([228, 206, 50], GR, 1),
  wesen: { lied: "schwatz", schlag: 19, gewichte: { singen: 2, picken: 2 } },
  kleider: { w: {
    farben: { ruecken: [138, 134, 100], schulter: [136, 134, 98], bauch: [220, 214, 144], brust: [204, 196, 108], flanke: [194, 188, 118], kopf: [168, 166, 114], scheitel: [150, 148, 118], stirn: [184, 176, 94], kehle: [206, 198, 104], wange: [182, 178, 108], nacken: [148, 150, 150], halsseite: [152, 154, 152], ohr: [146, 148, 144] },
    muster: { ruecken: st([74, 70, 50], .7, .24), schulter: st([74, 70, 50], .6, .25) }, schwinge: { grosse: { spitze: [188, 184, 104], spitzelang: .34 }, mittlere: { spitze: [188, 184, 112], spitzelang: .45 }, kleine: { c: [134, 134, 92] } },
    extra: gesicht([192, 184, 96], [150, 152, 150], .7) } }
};
