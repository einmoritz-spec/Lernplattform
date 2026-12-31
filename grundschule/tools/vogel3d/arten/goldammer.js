/* Goldammer, Männchen im Prachtkleid: leuchtend gelber Kopf mit wenigen dunklen Strichen, gelbe Unterseite mit rostigen Flankenstreifen, rostbrauner Bürzel, gestreifter Rücken, weiße Schwanzaußenkanten */
const GE = [228, 186, 0], BR = [138, 104, 58], D = [50, 40, 32], OL = [84, 70, 30], ROST = [160, 88, 42], W = [238, 236, 226];
/* Kopfzeichnung: dunkle Bänder, o.dx vor dem Auge positiv, o.dy nach oben */
const kopf = (o, s, farbe) => {
  if (o.Z.kopf < .3 || o.dx > .75) return;
  const band = (x0, y0, x1, y1, b) => { const ax = x1 - x0, ay = y1 - y0, t = Math.max(0, Math.min(1, ((o.dx - x0) * ax + (o.dy - y0) * ay) / (ax * ax + ay * ay))); return o.auf(b * 1.6, b * .5, Math.hypot(o.dx - x0 - ax * t, o.dy - y0 - ay * t) + (o.rauschen(9) - .5) * .09); };
  const w = Math.max(
    band(-.20, -.02, -.95, -.10, .085) * .9,          /* Augenstreif hinter dem Auge */
    band(-.95, -.10, -.80, -.52, .08) * .8,           /* hinterer Rand der Ohrdecken */
    band(-.80, -.52, -.05, -.40, .07) * .7,           /* unterer Rand der Ohrdecken */
    band(.30, -.34, -.40, -.74, .065) * .6,           /* Bartstrich */
    band(.30, .46, -1.25, .30, .085) * (Math.abs(o.z) > .2 ? .85 : .25)); /* seitlicher Scheitelstreif */
  o.misch(farbe, w * s);
  if (o.dy > .28 && o.dx < .2 && o.rauschen(7, 3) > .56) o.misch(farbe, .45 * o.auf(.28, .42, o.dy)); /* feine Strichel auf dem Scheitel */
};
module.exports = {
  id: "goldammer", name: "Goldammer", laenge_cm: 16.5,
  gestalt: { rumpf: [1.18, .75, .80], woelbung: -.3, haltung: 14, kopf: 0.8, hals: [0.42, 0.32], ruecken: 0.5, kehle: 0, scheitel: .05, stirn: .06, bein: .95, beindicke: .9, nacken: 0.25 },
  schwanz: { l: 1.68, b: 1.0, winkel: -48, kerbe: .24 }, fluegel: { l: 1.09, spitz: .12, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: .84, h: 1.22, b: 1.08, kegel: .68, oben: [98, 94, 98], unten: [156, 150, 148], spitze: [66, 60, 60], spitzeab: .72 },
  auge: { r: .98, iris: [34, 22, 14], ring: [150, 122, 50] }, beinfarbe: [168, 122, 94],
  farben: { ruecken: BR, schulter: [132, 94, 52], buerzel: ROST, oberschwanz: [150, 82, 40], bauch: [234, 196, 8], brust: [190, 142, 14], flanke: [200, 152, 24], steiss: [236, 222, 128], hose: [188, 164, 90], nacken: [142, 130, 56], halsseite: [164, 140, 30], kopf: GE, kehle: [232, 188, 0], wange: [200, 166, 14], ohr: [172, 154, 54], scheitel: [220, 180, 4], stirn: [226, 186, 6], zuegel: [216, 180, 20], ueberauge: [234, 192, 0], augenstrich: [170, 148, 46], kinn: [234, 190, 0], ring: [222, 186, 20] },
  muster: {
    ruecken: { art: "strich", farbe: D, staerke: .9, abstand: .2, gross: 1.1 },
    schulter: { art: "strich", farbe: D, staerke: .9, abstand: .2 },
    buerzel: { art: "saum", farbe: [186, 128, 70], staerke: .35 },
    brust: { art: "strich", farbe: [146, 92, 34], staerke: .55, abstand: .24 },
    flanke: { art: "strich", farbe: [134, 76, 34], staerke: .9, abstand: .22, gross: 1.1 },
    bauch: false, halsseite: false, nacken: { art: "strich", farbe: [80, 70, 34], staerke: .35, abstand: .2 }, kopf: false, kehle: false
  },
  schwinge: { hand: { c: D, aussen: [184, 164, 80], aussenstark: .7 }, arm: { c: D, aussen: [156, 102, 54], aussenstark: .8 }, schirm: { c: [44, 34, 28], saum: [170, 108, 56], saumbreit: .34 }, handdecken: { c: D }, daumen: { c: D }, grosse: { c: [52, 40, 30], saum: [160, 110, 62], saumbreit: .2, spitze: [204, 170, 112], spitzelang: .16 }, mittlere: { c: [56, 44, 32], spitze: [206, 176, 114], spitzelang: .25 }, kleine: { c: [76, 60, 36], saum: [142, 112, 58], saumbreit: .3 }, unter: { c: [216, 208, 176] } },
  schwanzfedern: { alle: { c: [58, 46, 36], saum: [140, 108, 64], saumbreit: .12 }, 4: { c: D, spitze: W, spitzelang: .45 }, aussen: { c: D, aussen: W, spitze: W, spitzelang: .6 } },
  extra(o) {
    kopf(o, 1, OL);
    /* gelber Mittelscheitel und Kehle ohne Kante, rostig überhauchte Brustseite */
    if (o.unten > .5 && o.Z.kopf < .4) o.misch([150, 110, 44], o.auf(.9, .2, Math.hypot((o.x - 2.2) * .9, (o.y - 3.35) * 1.5)) * o.auf(.45, 1.0, Math.abs(o.z)) * .5);
  },
  wesen: { lied: "ammer", schlag: 16, gang: "huepfen", wippen: 0, gewichte: { singen: 2 } },
  kleider: {
    w: {
      farben: { ruecken: [132, 108, 68], schulter: [126, 100, 62], bauch: [224, 206, 110], brust: [186, 164, 88], flanke: [194, 172, 104], steiss: [228, 218, 160], nacken: [128, 116, 72], halsseite: [168, 150, 82], kopf: [196, 172, 74], kehle: [224, 200, 80], wange: [168, 146, 80], ohr: [132, 114, 68], scheitel: [128, 112, 58], stirn: [160, 138, 58], zuegel: [184, 162, 90], ueberauge: [226, 200, 74], augenstrich: [112, 94, 54], kinn: [228, 204, 90], ring: [208, 186, 90] },
      muster: { brust: { art: "strich", farbe: [96, 72, 40], staerke: .8, abstand: .22 }, flanke: { art: "strich", farbe: [86, 62, 36], staerke: .95, abstand: .2 }, scheitel: { art: "strich", farbe: [66, 52, 30], staerke: .7, abstand: .14 }, nacken: { art: "strich", farbe: [70, 60, 36], staerke: .6, abstand: .18 } },
      extra(o) { kopf(o, 1, [86, 72, 42]); }
    },
    winter: {
      farben: { kopf: [204, 176, 56], scheitel: [172, 150, 52], stirn: [192, 168, 52], nacken: [134, 122, 64], brust: [190, 156, 58], flanke: [196, 164, 76], bauch: [232, 208, 80], ohr: [146, 128, 58], wange: [190, 166, 56] },
      muster: { scheitel: { art: "strich", farbe: [80, 66, 30], staerke: .6, abstand: .15 } }
    }
  }
};
