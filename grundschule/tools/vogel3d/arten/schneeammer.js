/* Schneeammer, Männchen im Winterkleid: weiß mit rostfarbenem Scheitel, Ohrfleck und Brustband, gelber Schnabel mit dunkler Spitze, schwarze Beine, großes weißes Flügelfeld */
const W = [240, 236, 226], S = [34, 30, 28], RO = [176, 112, 56], HELL = [236, 222, 196];
const band = (o, x0, y0, x1, y1, b) => { const ax = x1 - x0, ay = y1 - y0, t = Math.max(0, Math.min(1, ((o.dx - x0) * ax + (o.dy - y0) * ay) / (ax * ax + ay * ay))); return o.auf(b * 1.5, b * .55, Math.hypot(o.dx - x0 - ax * t, o.dy - y0 - ay * t) + (o.rauschen(7) - .5) * .12); };
/* Rostzeichnung: Kappe mit dunklerer Mitte, runder Ohrfleck, Brustband an den Seiten stark und vorn schwach */
const rost = (o, kappe, ohr, brust, dunkel) => {
  const r = (o.rauschen(7, 2) - .5) * .12;
  if (o.Z.kopf > .3) {
    const oben = o.auf(.24, .40, o.dy + r + .10 * o.auf(-.4, -1.2, o.dx)) * o.auf(.75, .3, o.dx);
    o.misch(RO, oben * kappe);
    o.misch(dunkel, oben * o.auf(.48, .68, o.dy + r) * o.auf(.55, .1, Math.abs(o.z)) * .8 * kappe);
    o.misch(RO, band(o, -.45, -.32, -.82, -.42, .25) * ohr);
    o.misch([190, 130, 72], Math.max(band(o, -.82, -.35, -1.3, .1, .17), band(o, -1.3, .1, -1.2, .4, .17)) * .65 * kappe);
  }
  if (o.x > .6 && o.Z.kopf < .6) {
    const d = Math.abs(o.y - 3.95 + .12 * (o.x - 2) + r * 1.6);
    o.misch(RO, o.auf(.42, .14, d) * (.12 + .88 * o.auf(.3, .85, Math.abs(o.z))) * o.auf(.6, 1.2, o.x) * brust);
  }
};
module.exports = {
  id: "schneeammer", name: "Schneeammer", laenge_cm: 16.5,
  gestalt: { rumpf: [1.18, .77, .82], woelbung: -.26, haltung: 13, kopf: 0.8, hals: [0.4, 0.3], ruecken: .55, kehle: 0, scheitel: .03, stirn: .07, bein: .86, beindicke: 1.0, nacken: 0.2 },
  schwanz: { l: 1.46, b: 1.05, winkel: -46, kerbe: .22 }, fluegel: { l: 1.17, spitz: .28, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: .70, h: 1.14, b: 1.04, kegel: .72, oben: [212, 134, 36], unten: [232, 172, 66], spitze: [58, 46, 40], spitzeab: .72 },
  auge: { r: 1.0, iris: [30, 20, 14], ring: [80, 60, 46] }, beinfarbe: [46, 40, 38], krallen: [26, 22, 22],
  farben: { ruecken: [150, 104, 62], schulter: [134, 94, 58], buerzel: [186, 130, 76], oberschwanz: [190, 152, 112], bauch: W, brust: W, flanke: [236, 228, 214], steiss: W, hose: [222, 214, 200], nacken: [178, 134, 90], halsseite: HELL, kopf: [232, 214, 186], kehle: W, wange: [226, 204, 174], ohr: [216, 176, 130], scheitel: [210, 164, 110], stirn: [216, 182, 138], zuegel: HELL, ueberauge: [240, 230, 210], kinn: W },
  muster: {
    ruecken: { art: "strich", farbe: [42, 30, 22], staerke: .95, abstand: .18, gross: 1.2 },
    schulter: { art: "strich", farbe: [30, 22, 18], staerke: .95, abstand: .18, gross: 1.15 },
    buerzel: { art: "strich", farbe: [104, 70, 44], staerke: .5, abstand: .22 },
    nacken: { art: "strich", farbe: [82, 56, 38], staerke: .75, abstand: .18 },
    flanke: false, brust: false, halsseite: false, kopf: false, kehle: false, bauch: false
  },
  schwinge: {
    hand: { c: S, basis: W, basislang: .36, aussen: [120, 108, 96], aussenstark: .25, nach: i => i > 6 ? { basis: null } : {} },
    arm: { c: W, spitze: S, spitzelang: .12, nach: i => i < 2 ? { spitzelang: .45 } : {} },
    schirm: { c: S, saum: [184, 118, 60], saumbreit: .34 },
    handdecken: { c: W, spitze: S, spitzelang: .4 }, daumen: { c: S },
    grosse: { c: W, nach: i => i < 3 ? { c: S, saum: [190, 128, 70], saumbreit: .3 } : {} },
    mittlere: { c: W, nach: i => i < 2 ? { c: S, saum: [190, 128, 70], saumbreit: .3 } : {} },
    kleine: { c: [236, 230, 218] }, unter: { c: W }
  },
  schwanzfedern: { alle: { c: S, saum: [180, 140, 100], saumbreit: .14 }, 2: { c: S, saum: HELL, saumbreit: .16 }, 3: { c: W, spitze: S, spitzelang: .35 }, 4: { c: W, spitze: S, spitzelang: .28 }, aussen: { c: W, spitze: S, spitzelang: .2 } },
  extra(o) { rost(o, .95, .95, .9, [80, 52, 34]); },
  wesen: { lied: "ammer", schlag: 15, gang: "laufen", gewichte: { singen: .8 } },
  kleider: {
    w: {
      farben: { ruecken: [146, 114, 82], schulter: [118, 90, 64], buerzel: [176, 140, 102], oberschwanz: [180, 160, 134], nacken: [162, 134, 106], halsseite: [222, 208, 186], kopf: [220, 204, 180], wange: [214, 194, 166], ohr: [190, 154, 118], scheitel: [156, 116, 80], stirn: [184, 154, 118] },
      muster: { scheitel: { art: "strich", farbe: [62, 44, 30], staerke: .7, abstand: .13 }, flanke: { art: "strich", farbe: [150, 120, 92], staerke: .35, abstand: .24 } },
      schwinge: {
        hand: { basislang: .2, nach: i => i > 6 ? { basis: null } : {} },
        arm: { c: [70, 60, 52], basis: W, basislang: .6, spitze: [200, 180, 150], spitzelang: .1, nach: i => i < 2 ? { basis: null } : {} },
        handdecken: { c: [58, 48, 42], spitze: null, saum: [180, 156, 126], saumbreit: .18 },
        grosse: { c: [52, 42, 34], spitze: W, spitzelang: .42, saum: [178, 126, 78], saumbreit: .18, nach: i => ({}) },
        mittlere: { c: [56, 44, 34], spitze: W, spitzelang: .5, nach: i => ({}) },
        kleine: { c: [92, 72, 54], saum: [206, 188, 160], saumbreit: .3, nach: i => i % 3 == 1 ? { c: [60, 46, 34] } : {} }
      },
      schwanzfedern: { 3: { c: [74, 62, 52], aussen: W, spitze: null }, 4: { spitzelang: .45 }, aussen: { spitzelang: .32 } },
      extra(o) { rost(o, .7, .85, .6, [66, 46, 32]); }
    }
  }
};
