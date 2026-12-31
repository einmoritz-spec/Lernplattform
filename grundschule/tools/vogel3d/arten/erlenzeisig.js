/* Erlenzeisig, Männchen: klein und zierlich, gelbgrün, schwarze Kappe und Kinnfleck, gelbe Brust, gestrichelte weiße Flanken, zwei gelbe Flügelbinden, spitzer dünner Kegelschnabel, gekerbter Schwanz */
const K = [34, 32, 28], Y = [226, 206, 46], S = [42, 40, 34];
const st = (farbe, staerke, abstand, gross) => ({ art: "strich", farbe, staerke, abstand, gross });
const gesicht = o => { if (o.Z.kopf < .3) return; const { dx, dy, auf } = o;
  /* gelber Streif hinter dem Auge, olivgraue Ohrdecken */
  o.misch([150, 146, 62], auf(1.1, .7, Math.hypot((dx + .55) / .55, (dy + .16) / .27)) * .9);
  o.misch([232, 208, 40], auf(.13, .07, Math.abs(dy - .07 + .10 * (dx + .6))) * auf(-1.35, -1.0, dx) * auf(-.12, -.26, dx));
  /* schwarze Kappe bis in den Nacken, Zügel dunkel */
  const kappe = auf(.22, .32, dy - .13 * Math.max(0, -dx - .3) + .07 * Math.max(0, dx)) * auf(-1.55, -1.25, dx);
  o.misch(K, kappe); if (kappe > .5) o.m = { ...o.m, staerke: 0 };
  o.misch([74, 68, 38], auf(.11, .05, Math.abs(dy + .02 - .08 * dx)) * auf(.1, .2, dx) * auf(.85, .7, dx) * .6);
  const kinn = auf(1.2, .8, Math.hypot((dx - .70) / .38, (dy + .34) / .26)) * auf(.55, .32, Math.abs(o.z)); o.misch(K, kinn); if (kinn > .4) o.m = { ...o.m, staerke: 0 };
};
module.exports = {
  id: "erlenzeisig", name: "Erlenzeisig", laenge_cm: 12,
  gestalt: { rumpf: [1.1, .77, .81], woelbung: -.22, haltung: 15, kopf: 0.84, hals: [0.36, 0.27], ruecken: .55, kehle: 0.1, scheitel: .03, stirn: .06, bein: .82, beindicke: .8, nacken: 0.3 },
  schwanz: { l: 1.12, b: .9, winkel: -44, kerbe: .42 }, fluegel: { l: 1.17, spitz: .25, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: .74, h: .98, b: .88, kegel: .82, oben: [140, 116, 104], unten: [196, 168, 148], spitze: [62, 52, 48], spitzeab: .62 },
  auge: { r: .94, iris: [26, 18, 12], ring: [66, 58, 36] }, beinfarbe: [128, 98, 82],
  farben: { ruecken: [124, 128, 38], schulter: [116, 122, 38], buerzel: [214, 204, 54], oberschwanz: [130, 130, 52], bauch: [232, 232, 214], brust: [224, 196, 18], flanke: [226, 226, 202], steiss: [236, 234, 222], hose: [170, 165, 130], nacken: [142, 142, 50], halsseite: [204, 186, 30], kopf: [200, 188, 46], scheitel: [150, 144, 48], stirn: [190, 176, 44], kehle: [226, 200, 22], wange: [210, 190, 24], ohr: [178, 170, 54], zuegel: [160, 148, 48], ring: [190, 176, 50] },
  muster: { ruecken: st([44, 46, 24], .75, .24, 1), schulter: st([44, 46, 24], .7, .24, 1), flanke: st([40, 38, 28], .9, .21, 1.05), steiss: st([60, 56, 44], .6, .30, 1), bauch: false, brust: false, halsseite: false, kopf: false, kehle: false, nacken: st([78, 80, 34], .35, .26, .9) },
  schwinge: { hand: { c: S, aussen: [200, 190, 50], aussenstark: .6, basis: Y, basislang: .30, nach: i => i > 7 ? { basis: null, aussenstark: .3 } : {} }, arm: { c: S, basis: Y, basislang: .42, aussen: [176, 170, 50], aussenstark: .45 }, schirm: { c: [38, 36, 30], saum: [196, 194, 138], saumbreit: .22 }, handdecken: { c: K }, daumen: { c: K }, grosse: { c: K, spitze: Y, spitzelang: .36 }, mittlere: { c: K, spitze: Y, spitzelang: .5 }, kleine: { c: [118, 124, 46] }, unter: { c: [218, 214, 180] } },
  schwanzfedern: { alle: { c: S, aussen: [150, 146, 50], aussenstark: .5, basis: Y, basislang: .55 }, innen: { c: S, aussen: [128, 130, 52], aussenstark: .6 } },
  extra: gesicht,
  wesen: { lied: "schwatz", schlag: 20, gewichte: { singen: 2 } },
  kleider: { w: {
    farben: { ruecken: [128, 126, 72], schulter: [120, 118, 70], buerzel: [184, 182, 80], oberschwanz: [118, 114, 68], bauch: [232, 230, 218], brust: [214, 212, 164], flanke: [224, 222, 204], nacken: [134, 132, 76], halsseite: [186, 184, 128], kopf: [146, 142, 80], scheitel: [120, 116, 68], stirn: [140, 134, 74], kehle: [208, 206, 164], wange: [172, 166, 94], ohr: [134, 130, 80], zuegel: [156, 150, 96], ring: [176, 172, 112] },
    muster: { ruecken: st([44, 42, 26], .85, .22, 1), schulter: st([44, 42, 26], .8, .22, 1), scheitel: st([40, 38, 24], .85, .16, .9), nacken: st([52, 50, 30], .6, .2, .9), brust: st([56, 52, 34], .9, .19, 1.2), flanke: st([42, 38, 28], .95, .19, 1.15), bauch: st([70, 64, 46], .4, .34, .9), halsseite: st([80, 76, 48], .5, .22, .85), kopf: st([70, 66, 36], .45, .2, .8), wange: false, ohr: false, kehle: false },
    schwinge: { grosse: { spitze: [220, 208, 110], spitzelang: .28 }, mittlere: { spitze: [222, 214, 140], spitzelang: .42 }, kleine: { c: [110, 108, 62] }, hand: { basislang: .22 }, arm: { basislang: .30 } },
    extra(o) { if (o.Z.kopf < .3) return; const { dx, dy, auf } = o;
      o.misch([112, 106, 66], auf(1.1, .7, Math.hypot((dx + .55) / .55, (dy + .18) / .28)) * .85);
      o.misch([220, 200, 60], auf(.15, .08, Math.abs(dy - .16 + .10 * (dx + .6))) * auf(-1.3, -.9, dx) * auf(.5, .2, dx) * .9); }
  } }
};
