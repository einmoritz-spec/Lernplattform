/* Grünfink (Männchen): olivgrün mit gelbgrüner Brust, dunkler Zügel, leuchtend gelber Handschwingenrand und gelbe Schwanzseiten, kräftiger heller Kegelschnabel */
const GE = [238, 208, 20], OL = [116, 108, 40], BR = [190, 170, 32], GR = [138, 136, 122], D = [46, 44, 42], SZ = [40, 36, 26];
const gesicht = (o, zug, braue, wange) => { if (o.Z.kopf <= .3) return; const { dx, dy } = o, a = o.auf;
  /* graue Wange und Halsseite, helle Braue und Stirn, dunkler Zügel rund ums Auge */ o.misch(wange, a(1.15, .7, Math.hypot((dx + .62) / .62, (dy + .20) / .42)) * .9);
  o.misch(braue, Math.exp(-Math.pow((dy - .26 - .03 * dx) / .11, 4)) * a(-.55, -.15, dx) * .85);
  o.misch(zug, Math.exp(-Math.pow(Math.hypot((dx - .34) / .44, (dy - .01 - .06 * dx) / (.13 + .07 * a(.0, .6, dx))), 4)) * .9); };
module.exports = {
  id: "gruenfink", name: "Grünfink", laenge_cm: 15,
  gestalt: { rumpf: [1.17, .77, .81], woelbung: -.22, haltung: 14, kopf: 0.85, hals: [0.4, 0.3], ruecken: .55, kehle: 0, nacken: 0.3, scheitel: .0, stirn: .08, bein: .92 },
  schwanz: { l: 1.14, b: 1.0, winkel: -50, kerbe: .42 }, fluegel: { l: 1.17, spitz: .22, g: 1.22, hoch: 0.5, fall: -0.12 },
  schnabel: { l: .90, h: 1.85, b: 1.7, kegel: .95, oben: [196, 168, 146], unten: [218, 194, 170], rand: [128, 98, 88], spitze: [110, 92, 88], spitzeab: .75 },
  auge: { r: .94, iris: [36, 24, 18], ring: [62, 52, 36] }, beinfarbe: [184, 134, 118], krallen: [86, 68, 58],
  farben: { ruecken: OL, schulter: [118, 114, 48], buerzel: [184, 176, 34], oberschwanz: [140, 136, 60], bauch: [202, 188, 70], brust: BR, flanke: [150, 142, 90], steiss: [226, 222, 190], hose: [170, 160, 110], halsseite: [146, 138, 66], kopf: [130, 122, 42], kehle: [196, 176, 40], wange: [148, 140, 74], ohr: [138, 134, 90], nacken: [128, 124, 70], scheitel: [128, 120, 46], stirn: [164, 148, 30], zuegel: [96, 86, 34], ueberauge: [170, 156, 34], kinn: [202, 180, 36], ring: [120, 108, 40] },
  schwinge: { hand: { c: D, aussen: GE, aussenstark: 1, spitze: [34, 30, 30], spitzelang: .24, nach: i => i > 8 ? { aussen: [180, 164, 60] } : {} }, arm: { c: [68, 66, 62], aussen: [156, 154, 148], aussenstark: .9 }, schirm: { c: [62, 56, 48], saum: [146, 140, 118], saumbreit: .42 }, handdecken: { c: [58, 56, 50], aussen: [150, 140, 50], aussenstark: .4 }, daumen: { c: [200, 180, 30] }, grosse: { c: [98, 94, 66], spitze: [150, 148, 130], spitzelang: .2 }, mittlere: { c: [124, 118, 50] }, kleine: { c: [134, 126, 40] }, unter: { c: [226, 210, 112] } },
  schwanzfedern: { alle: { c: D, basis: GE, basislang: .55, aussen: [184, 164, 30], aussenstark: .7 }, innen: { c: [58, 54, 46], basis: null, aussen: [120, 114, 60] }, 1: { basislang: .3 }, aussen: { c: D, basis: GE, basislang: .66, aussen: GE, aussenstark: 1 } },
  extra(o) { gesicht(o, SZ, [178, 164, 34], [142, 138, 116]); if (o.unten > .3 && o.Z.kopf < .5) o.misch([206, 186, 30], o.glocke(o.y - 3.2, .7) * o.auf(-.6, .4, o.x) * o.auf(1.0, .3, Math.abs(o.z)) * .6); },
  wesen: { lied: "schwatz", schlag: 16, gewichte: { singen: 2 } },
  kleider: { w: {
    farben: { ruecken: [116, 100, 70], schulter: [110, 94, 66], buerzel: [146, 136, 62], oberschwanz: [122, 112, 74], bauch: [210, 204, 188], brust: [160, 144, 108], flanke: [146, 130, 100], steiss: [224, 218, 204], hose: [164, 150, 122], halsseite: [142, 126, 96], kopf: [128, 112, 80], kehle: [172, 158, 120], wange: [144, 130, 102], ohr: [126, 112, 86], nacken: [124, 112, 88], scheitel: [112, 96, 66], stirn: [126, 112, 74], zuegel: [96, 82, 58], ueberauge: [158, 144, 104], kinn: [186, 174, 138], ring: [124, 108, 78] },
    muster: { ruecken: { art: "strich", farbe: [70, 54, 38], staerke: .38, abstand: .26 }, schulter: { art: "strich", farbe: [68, 52, 36], staerke: .38, abstand: .26 }, brust: { art: "strich", farbe: [108, 90, 64], staerke: .22, abstand: .30 }, flanke: { art: "strich", farbe: [100, 82, 60], staerke: .32, abstand: .28 }, bauch: false, buerzel: false, steiss: false, kopf: false },
    schwinge: { hand: { aussen: [206, 184, 56], aussenstark: .85 }, arm: { aussen: [134, 124, 98] }, schirm: { saum: [142, 122, 90] }, handdecken: { aussen: [126, 114, 70] }, daumen: { c: [150, 134, 50] }, grosse: { c: [96, 82, 58], spitze: [156, 138, 104] }, mittlere: { c: [112, 96, 66] }, kleine: { c: [118, 102, 68] }, unter: { c: [214, 198, 120] } },
    schwanzfedern: { alle: { basis: [196, 176, 70], basislang: .42, aussen: [160, 144, 60] }, aussen: { basis: [204, 184, 70], basislang: .52, aussen: [204, 184, 60] } },
    schnabel: { oben: [160, 136, 116], unten: [194, 172, 150] },
    extra(o) { gesicht(o, [84, 70, 50], [160, 146, 106], [146, 134, 110]); } } }
};
