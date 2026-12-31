/* Schwarzkehlchen: rundlich, Männchen mit schwarzem Kopf, weißem Halsfleck und orangeroter Brust, Weibchen braun. Sitzt frei auf Spitzen */
/* Abstand zu einem Pfad mit wechselnder Breite, Punkte [dx, dy, Halbbreite] in Kopfmaßen vom Auge */
const weg = (x, y, P) => { let d = 9; for (let i = 0; i + 1 < P.length; i++) { const [ax, ay, ar] = P[i], [bx, by, br] = P[i + 1], vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy))); d = Math.min(d, Math.hypot(x - ax - vx * t, y - ay - vy * t) - ar - (br - ar) * t); } return d; };
/* Stützstellen [x, Wert] geradlinig verbunden */
const linie = (x, P) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return u + (v - u) * (x - a) / (b - a); } return P[P.length - 1][1]; };
const glatt = o => { o.m = { ...o.m, staerke: 0 }; };
/* Männchen: Kopf und Kehle rein schwarz mit runder Grenze, weißer Halsfleck, Brust orangerot, zum Bauch heller */
function mann(o) {
  const { x, y, z } = o;
  const vorn = o.auf(-.10, .10, x - linie(y, [[2.6, -.4], [3.6, .35], [4.3, .9], [4.9, 1.4]]));
  if (vorn > 0) { o.misch([242, 228, 206], vorn); o.misch([224, 142, 80], vorn * o.auf(1.9, 2.7, y)); o.misch([198, 86, 34], vorn * o.auf(2.6, 4.0, y)); glatt(o); }
  const s = y - linie(x, [[.2, 4.95], [.9, 4.78], [1.5, 4.62], [2.0, 4.42], [2.6, 4.36]]);
  const fleck = Math.hypot(((x - .92) * .87 + (y - 4.50) * .5) / .78, ((y - 4.50) * .87 - (x - .92) * .5) / .42) - 1;
  const w = o.auf(.10, -.10, fleck) * o.auf(.5, .75, z); if (w > .01) { o.misch([250, 249, 245], w); glatt(o); }
  if (o.unten > .35) glatt(o);
  const k = o.auf(-.035, .035, s) * o.auf(.0, .6, x); if (k > .01) { o.misch([23, 22, 23], k); if (k > .3) glatt(o); }
}
module.exports = {
  id: "schwarzkehlchen", name: "Schwarzkehlchen", laenge_cm: 12.5,
  gestalt: { rumpf: [.89, .90, .92], haltung: 29, kopf: 1.0, hals: [.47, .33], ruecken: .5, kehle: -.15, woelbung: -.26, scheitel: .04, stirn: .05, bein: 1.1, beindicke: .78 },
  schwanz: { l: 1.12, b: .92, winkel: -46 },
  fluegel: { l: 1.02, spitz: .5, g: 1.24, hoch: .42, fall: -.12 },
  schnabel: { l: .82, h: .95, b: 1.0, oben: [27, 26, 27], unten: [32, 30, 31] },
  auge: { r: 1.0, iris: [30, 20, 14], ring: [28, 26, 27] }, beinfarbe: [28, 27, 28],
  farben: { kopf: [28, 27, 27], ruecken: [54, 45, 39], schulter: [54, 45, 39], buerzel: [214, 196, 172], oberschwanz: [150, 126, 102], brust: [206, 104, 54], bauch: [238, 222, 200], flanke: [220, 152, 102], steiss: [238, 224, 203], kehle: [27, 26, 27], kinn: [26, 25, 26], halsseite: [246, 245, 241], nacken: [36, 32, 30], scheitel: [30, 28, 28], stirn: [28, 27, 27], zuegel: [26, 25, 26], ueberauge: [28, 27, 27], augenstrich: [26, 25, 26], ohr: [28, 27, 27], wange: [27, 26, 27], bart: [27, 26, 27] },
  muster: { ruecken: { art: "saum", farbe: [120, 90, 64], staerke: .6 }, schulter: { art: "saum", farbe: [116, 88, 63], staerke: .5 }, buerzel: { art: "tropfen", farbe: [74, 58, 47], staerke: .5 } },
  schwinge: { hand: { c: [50, 42, 37], saum: [96, 79, 65] }, arm: { c: [52, 43, 38], saum: [112, 90, 71] }, schirm: { c: [48, 40, 36], saum: [128, 102, 78], basis: [242, 240, 234] }, handdecken: { c: [44, 38, 34] }, daumen: { c: [38, 33, 31] }, grosse: { c: [46, 39, 35], saum: [116, 92, 71] }, mittlere: { c: [48, 41, 36] }, kleine: { c: [46, 39, 35] }, unter: { c: [116, 104, 94] } },
  schwanzfedern: { alle: { c: [42, 36, 33] }, innen: { c: [40, 35, 32] }, aussen: { c: [44, 38, 35], saum: [118, 98, 80] } },
  extra: mann,
  wesen: { zucken: 2, schwanz: 0.4, gang: "huepfen", schlag: 15, wippen: .9, gewichte: { knicksen: 2.5, warnen: 1.4, singen: 1.4, picken: 1 } },
  kleider: { w: { extra(o) { /* warm braun, Kopf gestrichelt, Unterseite glatt orangebraun */
      const { x, y, dx, dy } = o, vorn = o.auf(-.10, .10, x - linie(y, [[2.6, -.4], [3.6, .35], [4.3, .95], [4.9, 1.5]]));
      if (vorn > 0 && y < 4.95) { o.misch([236, 212, 180], vorn); o.misch([214, 134, 72], vorn * o.auf(1.8, 2.9, y)); o.misch([150, 116, 88], vorn * o.auf(4.35, 4.8, y)); glatt(o); }
      if (o.unten > .35) glatt(o);
      if (o.Z.kopf > .3) { const s = weg(dx, dy, [[.75, .20, .03], [.1, .29, .065], [-.5, .25, .055], [-.95, .15, .02]]); o.misch([186, 154, 114], o.auf(.04, -.03, s) * .4); o.misch([78, 60, 47], o.auf(.08, -.08, weg(dx, dy, [[.3, -.06, .08], [-.6, -.25, .24]])) * .7); }
    }, farben: { ruecken: [104, 82, 62], schulter: [104, 82, 62], buerzel: [168, 128, 90], brust: [212, 144, 94], bauch: [236, 216, 190], kehle: [112, 88, 68], kinn: [136, 112, 88], halsseite: [206, 184, 154], nacken: [102, 80, 60], scheitel: [90, 70, 53], stirn: [96, 75, 57], zuegel: [104, 82, 62], ueberauge: [136, 110, 84], augenstrich: [86, 67, 51], ohr: [94, 73, 55], wange: [98, 77, 58], bart: [104, 82, 63] }, muster: { ruecken: { art: "strich", farbe: [54, 42, 33], staerke: .9 }, scheitel: { art: "strich", farbe: [54, 42, 33], staerke: .7 } }, auge: { ring: [140, 116, 92] }, schwinge: { hand: { c: [74, 60, 49], saum: [128, 104, 80] }, arm: { c: [76, 61, 49], saum: [146, 118, 88] }, schirm: { c: [70, 56, 45], saum: [162, 130, 95], basis: [228, 218, 200] }, grosse: { c: [72, 58, 47], saum: [152, 122, 90] }, mittlere: { c: [82, 66, 52] }, kleine: { c: [90, 71, 55] } } } },
};
