/* Gebirgsstelze, Männchen im Brutkleid: schiefergrau, weißer Überaugen- und Bartstreif, schwarze Kehle, gelbe Unterseite, längster Schwanz */
/* Fläche und Linie am Kopf, Maße vom Auge aus (x nach vorn, y nach oben) */
const flaeche = (P, x, y, w = .05) => { let in_ = false, d = 9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) in_ = !in_; const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - a - t * (c - a), y - b - t * (e - b))); } return Math.max(0, Math.min(1, .5 + (in_ ? d : -d) / w)); };
const linie = (P, x, y, r, w = .05) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - a - t * (c - a), y - b - t * (e - b))); } return Math.max(0, Math.min(1, .5 + (r - d) / w)); };
const ton = (c, o, s = 8) => c.map(v => v + s * (o.zufall - .5));
const WE = [230, 229, 224], SW = [28, 28, 30], GR = [110, 116, 124], D = [40, 39, 42], GELB = [236, 202, 0];
const UEBER = [[.80, .26], [.40, .34], [0, .30], [-.45, .24], [-.95, .10]], BART = [[.90, -.22], [.45, -.36], [.05, -.52], [-.30, -.74], [-.55, -1.02]];
const KEHLE = [[1.8, -.30], [.55, -.45], [.10, -.62], [-.22, -.85], [-.30, -1.15], [0, -1.38], [.45, -1.45], [1.8, -1.0]];
const kopf = (o, winter) => {
  const { dx, dy } = o; if (o.y < 3.6 || o.x < .4) return;
  o.misch(ton([74, 78, 86], o), flaeche([[.9, .02], [.5, .14], [-.2, .12], [-.95, -.10], [-.8, -.50], [-.2, -.42], [.5, -.24]], dx, dy, .1) * .85);
  if (winter) o.misch(ton([226, 220, 204], o, 6), flaeche(KEHLE, dx, dy)); else o.misch(ton(SW, o, 6), flaeche(KEHLE, dx, dy));
  o.misch(ton(winter ? [222, 216, 200] : WE, o, 5), linie(UEBER, dx, dy, winter ? .055 : .064));
  o.misch(ton(winter ? [226, 222, 208] : WE, o, 5), linie(BART, dx, dy, .09));
};
/* Gelb am Schwanzansatz: Bürzel grüngelb, Unterschwanz sattgelb, weit genug nach vorn, damit es neben dem Flügel zu sehen ist */
const hinten = o => {
  if (o.Z.kopf > .2) return;
  o.misch(ton([176, 178, 40], o), (1 - o.unten) * o.auf(-.5, -.9, o.x) * o.auf(4.15, 3.85, o.y));
  o.misch(ton([238, 206, 0], o), o.unten * o.auf(.5, -.3, o.x));
};
module.exports = {
  id: "gebirgsstelze", name: "Gebirgsstelze", laenge_cm: 19, sparen: 1.35,
  gestalt: { rumpf: [1.22, .67, .71], haltung: 4, kopf: .77, hals: [.4, .32], ruecken: 0.4, nacken: .2, kehle: 0, scheitel: .02, stirn: .03, bein: 1.05, beindicke: .62, woelbung: -.2 },
  schwanz: { l: 2.75, b: 1.05, winkel: -32 }, fluegel: { l: .92, spitz: 0, neig: .05, hoch: .45, fall: -.12, g: 1.15 },
  schnabel: { l: .98, h: .66, b: .7, oben: [44, 42, 44], unten: [72, 66, 64] }, auge: { r: 1.0, iris: [30, 20, 16], ring: [120, 118, 116] }, beinfarbe: [146, 114, 100], krallen: [70, 56, 50],
  farben: { ruecken: GR, schulter: GR, buerzel: [146, 148, 44], oberschwanz: [150, 150, 40], bauch: [234, 206, 8], brust: GELB, flanke: [218, 208, 150], steiss: [236, 210, 0], hose: [196, 188, 132], nacken: GR, halsseite: [116, 122, 130], kopf: GR, scheitel: GR, stirn: GR, ring: [110, 114, 120] },
  schwinge: { hand: { c: [46, 43, 44] }, arm: { c: D, saum: [130, 128, 122], saumbreit: .12, basis: [216, 214, 206], basislang: .22 }, schirm: { c: [36, 35, 38], saum: WE, saumbreit: .28 }, handdecken: { c: D }, daumen: { c: D }, grosse: { c: D, spitze: [150, 148, 140], spitzelang: .16 }, mittlere: { c: D, spitze: [140, 138, 134], spitzelang: .2 }, kleine: { c: GR }, unter: { c: [214, 208, 176] } },
  schwanzfedern: { alle: { c: [30, 30, 32] }, innen: { c: [34, 34, 35], aussen: [96, 96, 56], aussenstark: .25 }, 3: { c: [34, 34, 36] }, 4: { c: WE, aussen: [32, 32, 34], aussenstark: 1 }, aussen: { c: WE } },
  extra(o) { kopf(o, false); hinten(o); },
  wesen: { gang: "laufen", schlag: 16, wippen: 2.2, gewichte: { singen: 1.2 } },
  kleider: { winter: { extra(o) { kopf(o, true); hinten(o); }, farben: { ruecken: [120, 122, 124], schulter: [120, 122, 124], nacken: [120, 120, 120], kopf: [120, 120, 120], bauch: [224, 214, 170], brust: [216, 196, 154], flanke: [214, 206, 180], hose: [190, 180, 150] } } }
};
