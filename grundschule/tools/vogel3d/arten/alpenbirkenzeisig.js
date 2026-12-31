/* Alpenbirkenzeisig, Männchen: klein, warmbraun mit dunklen Streifen, karminroter Fleck auf der Stirn, schwarzes Kinn, rosa Brust, beige Flügelbinde, kurzer gelblicher spitzer Schnabel, gekerbter Schwanz */
const E = require("./erlenzeisig.js"), BR = [140, 106, 74], D = [62, 50, 43], W = [230, 222, 208], BE = [212, 178, 136];
const st = (farbe, staerke, abstand, gross = 1) => ({ art: "strich", farbe, staerke, abstand, gross });
const gesicht = rosa => o => { let kinn = 0; const { dx, dy, auf } = o, r = (o.zufall - .5) * .08, weg = w => { if (w > .45) o.m = { ...o.m, staerke: 0 }; };
  if (o.Z.kopf > .3) { const s = auf(1.15, .85, Math.hypot((dx - .34) / .50, (dy - .48) / .27) + r); o.misch([182 + 30 * (o.zufall - .5), 30, 42], s); weg(s);
    const z = auf(1.15, .8, Math.hypot((dx - .62) / .27, (dy + .03) / .11)); o.misch([48, 38, 34], z * .9); weg(z);
    kinn = auf(1.15, .8, Math.hypot((dx - .66) / .36, (dy + .42) / .27)) * auf(.55, .32, Math.abs(o.z));
    o.misch([190, 160, 124], auf(.11, .05, Math.abs(dy - .22 + .1 * (dx + .5))) * auf(-1.1, -.8, dx) * auf(.1, -.1, dx) * .6); }
  const b = Math.hypot((o.x - 2.15) / 1.0, (o.y - 3.95) / .95) + (o.rauschen(3.4) - .5) * .5, w = auf(1.25, .7, b) * auf(.2, .55, o.unten) * rosa; o.misch([204 + 30 * (o.zufall - .5), 112, 114], w * .8); o.misch([38, 32, 30], kinn); weg(Math.max(w, kinn)); };
module.exports = {
  ...E, id: "alpenbirkenzeisig", name: "Alpenbirkenzeisig", laenge_cm: 12, kleider: undefined,
  gestalt: { ...E.gestalt, rumpf: [1.1, .77, .82], kopf: 0.83, stirn: .08, hals: [0.36, 0.27], kehle: 0.1, nacken: 0.3 }, schwanz: { l: 1.24, b: .92, winkel: -45, kerbe: .45 },
  schnabel: { l: .62, h: .92, b: .86, kegel: .85, oben: [206, 172, 84], unten: [226, 194, 104], spitze: [74, 60, 50], spitzeab: .62 }, beinfarbe: [62, 50, 46],
  farben: { ruecken: BR, schulter: BR, buerzel: [168, 136, 104], oberschwanz: [112, 88, 68], bauch: W, brust: [214, 188, 160], flanke: [206, 180, 148], steiss: W, hose: [196, 178, 154], nacken: [146, 114, 84], halsseite: [172, 140, 108], kopf: [154, 122, 92], scheitel: [136, 106, 78], stirn: [140, 108, 80], kehle: [200, 172, 142], wange: [164, 132, 102], ohr: [148, 116, 86], zuegel: [96, 74, 58], ring: [176, 148, 118] },
  muster: { ruecken: st([58, 42, 30], .9, .22), schulter: st([58, 42, 30], .85, .22), buerzel: st([92, 66, 46], .5, .26), flanke: st([74, 54, 40], .85, .24, 1.1), nacken: st([70, 52, 38], .7, .2), scheitel: st([64, 46, 34], .7, .16, .9), halsseite: st([92, 68, 50], .5, .22), wange: st([100, 76, 56], .35, .2, .85), brust: false, bauch: false, kopf: false, kehle: false, steiss: false },
  schwinge: { hand: { c: D, saum: [160, 130, 98], saumbreit: .12 }, arm: { c: D, saum: [166, 134, 100], saumbreit: .16 }, schirm: { c: [58, 45, 37], saum: [194, 158, 116], saumbreit: .28 }, handdecken: { c: D }, daumen: { c: D }, grosse: { c: [62, 48, 38], spitze: BE, spitzelang: .24 }, mittlere: { c: [80, 60, 45], spitze: [202, 166, 126], spitzelang: .3 }, kleine: { c: [124, 94, 66] }, unter: { c: [226, 214, 194] } },
  schwanzfedern: { alle: { c: D, saum: [160, 130, 98], saumbreit: .14 } },
  extra: gesicht(1),
  wesen: { lied: "schwatz", schlag: 19, gewichte: { singen: 1.6, picken: 2 } },
  kleider: { w: { farben: { brust: [208, 184, 154] }, muster: { brust: st([92, 68, 50], .6, .24), kehle: st([110, 84, 62], .5, .2, .85) }, extra: gesicht(0) } }
};
