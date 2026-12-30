/* Wasseramsel: kugelig, kurzer gestelzter Schwanz, schneeweißer Latz bis zur Brust, darunter rotbraun, kräftige Beine. Knickst ständig, weißes Lid blinkt */
const WEISS = [242, 242, 238], ROT = [112, 56, 34];
const S = (c, saum) => ({ c, saum, saumbreit: .14 });
module.exports = {
  id: "wasseramsel", name: "Wasseramsel", laenge_cm: 18,
  gestalt: { rumpf: [1.02, .98, 1.04], haltung: 15, kopf: .80, hals: [.34, .30], ruecken: .7, kehle: 1.3, scheitel: -.08, stirn: -.12, bein: 1.12, beindicke: 1.3 },
  schwanz: { l: 1.08, b: 1.1, winkel: -14, stufe: .05 },
  fluegel: { l: .9, spitz: .1, g: 1.2, hoch: .52 },
  schnabel: { l: 1.05, h: 1.05, b: .95, bogen: -.02, oben: [36, 32, 33], unten: [54, 48, 46] },
  auge: { r: .86, iris: [76, 46, 26], ring: [70, 52, 42] }, beinfarbe: [112, 98, 92],
  farben: { kopf: [82, 56, 42], ruecken: [68, 61, 60], schulter: [68, 61, 60], buerzel: [70, 63, 62], oberschwanz: [52, 47, 47], brust: [66, 48, 40], bauch: [58, 46, 42], flanke: [56, 48, 46], steiss: [48, 43, 43], kehle: [80, 55, 42], kinn: [80, 55, 42], halsseite: [78, 54, 42], nacken: [84, 56, 41], scheitel: [86, 58, 42], stirn: [80, 55, 41], zuegel: [56, 40, 32], ueberauge: [82, 56, 42], augenstrich: [68, 48, 37], ohr: [76, 52, 40], wange: [82, 56, 42], bart: [80, 55, 42], ring: [76, 52, 40] },
  muster: { ruecken: { art: "saum", farbe: [38, 34, 36], staerke: .45 }, kopf: null, nacken: null },
  schwinge: { hand: S([54, 48, 47], [76, 68, 66]), arm: S([56, 50, 49], [78, 70, 68]), schirm: S([56, 51, 50], [80, 74, 72]), handdecken: { c: [52, 47, 46] }, daumen: { c: [52, 47, 46] }, grosse: S([58, 52, 51], [78, 72, 70]), mittlere: { c: [59, 53, 52] }, kleine: { c: [59, 53, 52] }, unter: { c: [92, 82, 78] } },
  schwanzfedern: { alle: { c: [52, 46, 45] }, innen: { c: [52, 46, 45] }, aussen: { c: [54, 48, 47] } },
  extra(o) { /* Latz: zwei verschmolzene Ovale (Kehle am Kopf, Brust am Rumpf) mit scharfer Kante, darunter ein breiter rotbrauner Übergang */
    if (o.x < .2 || o.y < 2) return;
    const kehle = Math.hypot((o.dx - .45) / 1.15, (o.dy + .78) / .60) - 1, brust = Math.hypot((o.x - 2.35) / 1.30, (o.y - 3.95) / 1.12, o.z / 1.30) - 1;
    const d = Math.min(kehle, brust), vorn = o.auf(-.22, -.34, o.dy) * o.auf(.5, 1.0, o.x);
    const r = Math.hypot((o.x - 2.0) / 1.60, (o.y - 3.15) / 1.20, o.z / 1.55) - 1;
    o.misch(ROT, o.auf(.25, -.2, r) * o.auf(1.7, 2.2, o.y) * o.auf(.6, 1.2, o.x) * o.auf(-.5, -.8, o.dy));
    const w = o.auf(.035, -.035, d) * vorn; if (w > .02) { o.misch(WEISS, w); o.m = { ...o.m, staerke: 0 }; o.schiller = 0; } },
  wesen: { lied: "schwatz", schwanz: 0.6, gang: "laufen", schlag: 13, wippen: 1, lidweiss: 1, gewichte: { knicksen: 6, singen: 1.4, picken: 2 } },
  /* Jungvogel: schiefergrau, Unterseite schmutzig weiß mit grauer Schuppung, kein Rotbraun, helle Säume an den Flügeldecken, blasse Beine */
  kleider: { jung: { gestalt: { kopf: .84, bein: 1.06 }, schnabel: { l: .92, oben: [66, 62, 60], unten: [150, 126, 96], rand: [214, 176, 96] }, beinfarbe: [164, 146, 134], auge: { iris: [60, 44, 34], ring: [120, 114, 108] },
    farben: { kopf: [104, 102, 104], ruecken: [98, 97, 101], schulter: [98, 97, 101], buerzel: [102, 101, 104], oberschwanz: [84, 82, 86], brust: [206, 203, 196], bauch: [178, 175, 170], flanke: [138, 135, 134], steiss: [120, 116, 114], kehle: [218, 215, 208], kinn: [214, 211, 204], halsseite: [140, 138, 138], nacken: [104, 102, 105], scheitel: [100, 98, 101], stirn: [104, 102, 104], zuegel: [96, 93, 94], ueberauge: [106, 104, 106], augenstrich: [96, 93, 94], ohr: [112, 110, 111], wange: [140, 137, 136], bart: [186, 183, 177], ring: [150, 146, 142] },
    muster: { ruecken: { art: "saum", farbe: [62, 60, 66], staerke: .7 }, brust: { art: "saum", farbe: [112, 109, 110], staerke: .85 }, bauch: { art: "saum", farbe: [104, 101, 102], staerke: .85 }, kehle: { art: "saum", farbe: [160, 157, 154], staerke: .5 }, flanke: { art: "saum", farbe: [92, 89, 91], staerke: .7 } },
    schwinge: { schirm: { c: [84, 82, 84], saum: [196, 192, 186], saumbreit: .16 }, arm: { c: [80, 78, 80], saum: [176, 172, 168], saumbreit: .12 }, hand: { c: [78, 76, 78], saum: [120, 117, 116] }, grosse: { c: [84, 82, 85], spitze: [204, 200, 194], spitzelang: .12 }, mittlere: { c: [88, 86, 90], spitze: [190, 186, 181], spitzelang: .14 }, kleine: { c: [94, 92, 96] } },
    extra() {}, wesen: { gewichte: { knicksen: 7, singen: 0, picken: 1 } } } },
};
