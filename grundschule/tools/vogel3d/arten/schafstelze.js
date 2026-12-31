/* Wiesenschafstelze (flava), Männchen: blaugrauer Kopf, weißer Überaugenstreif, leuchtend gelb bis zum Kinn, olivgrüner Rücken. w ist das blassere Weibchen */
/* Fläche und Linie am Kopf, Maße vom Auge aus (x nach vorn, y nach oben) */
const flaeche = (P, x, y, w = .05) => { let in_ = false, d = 9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) in_ = !in_; const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - a - t * (c - a), y - b - t * (e - b))); } return Math.max(0, Math.min(1, .5 + (in_ ? d : -d) / w)); };
const linie = (P, x, y, r, w = .05) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - a - t * (c - a), y - b - t * (e - b))); } return Math.max(0, Math.min(1, .5 + (r - d) / w)); };
const ton = (c, o, s = 8) => c.map(v => v + s * (o.zufall - .5));
const WE = [230, 229, 224], OL = [116, 118, 56], GELB = [240, 198, 0], BG = [102, 118, 138], D = [50, 45, 38];
const HAUBE = [[1.6, .05], [.6, -.10], [.1, -.30], [-.45, -.52], [-.95, -.50], [-1.5, -.30], [-1.9, .2], [-1.6, 1.2], [.2, 1.3], [1.6, .8]];
const UEBER = [[.82, .24], [.40, .33], [0, .29], [-.45, .25], [-.92, .10]];
const kopf = (o, w) => {
  const { dx, dy } = o; if (o.y < 3.7 || o.x < .3) return;
  o.misch(ton(w ? [120, 116, 96] : BG, o), flaeche(HAUBE, dx, dy, .07));
  o.misch(ton(w ? [86, 80, 66] : [66, 76, 94], o), flaeche([[.95, .06], [.4, .14], [-.3, .10], [-.90, -.10], [-.75, -.42], [-.25, -.40], [.35, -.18]], dx, dy, .08));
  if (w) o.misch(ton([232, 224, 190], o, 6), flaeche([[1.6, -.22], [.5, -.35], [0, -.55], [-.3, -.85], [.2, -1.1], [1.6, -.9]], dx, dy, .2));
  o.misch(ton(w ? [226, 216, 180] : WE, o, 5), linie(UEBER, dx, dy, w ? .06 : .075));
};
module.exports = {
  id: "schafstelze", name: "Wiesenschafstelze", laenge_cm: 17, sparen: 1.35,
  gestalt: { rumpf: [1.2, .69, .73], haltung: 7, kopf: .8, hals: [.38, .34], ruecken: 0.4, nacken: .2, kehle: 0, scheitel: .02, stirn: .02, bein: 1.15, beindicke: .62, kralle: 1.25, woelbung: -.2 },
  schwanz: { l: 1.9, b: .62, winkel: -34 }, fluegel: { l: 1.34, spitz: 0, hoch: .5, fall: -.12, g: 1.15 },
  schnabel: { l: .96, h: .68, b: .7, oben: [36, 34, 36], unten: [66, 60, 58] }, auge: { r: 1.0, iris: [30, 20, 16], ring: [60, 56, 56] }, beinfarbe: [52, 44, 40], krallen: [34, 30, 28],
  farben: { ruecken: OL, schulter: OL, buerzel: [132, 134, 48], oberschwanz: [92, 90, 48], bauch: GELB, brust: GELB, flanke: [220, 182, 0], steiss: [232, 206, 48], hose: [196, 170, 46], nacken: [104, 114, 100], halsseite: [168, 160, 44], kopf: BG, kehle: GELB, kinn: GELB, ring: BG },
  schwinge: { hand: { c: [54, 48, 40] }, arm: { c: D, saum: [176, 172, 120], saumbreit: .16 }, schirm: { c: [46, 40, 34], saum: [214, 206, 158], saumbreit: .28 }, handdecken: { c: D }, daumen: { c: D }, grosse: { c: D, spitze: [220, 214, 164], spitzelang: .2 }, mittlere: { c: D, spitze: [222, 216, 170], spitzelang: .28 }, kleine: { c: [104, 104, 52] }, unter: { c: [214, 208, 182] } },
  schwanzfedern: { alle: { c: [40, 36, 32] }, 4: { c: WE, aussen: [50, 46, 40], aussenstark: .4 }, aussen: { c: WE } },
  extra(o) { kopf(o, false); },
  wesen: { gang: "laufen", schlag: 16, wippen: 1.3, gewichte: { singen: 1.6 } },
  kleider: { w: { extra(o) { kopf(o, true); }, farben: { ruecken: [126, 114, 82], schulter: [126, 114, 82], buerzel: [128, 120, 70], bauch: [224, 204, 100], brust: [214, 192, 120], flanke: [200, 180, 116], steiss: [228, 210, 96], hose: [180, 164, 110], nacken: [122, 114, 90], halsseite: [170, 154, 110], kopf: [122, 114, 94], kehle: [222, 208, 154], kinn: [232, 224, 190], ring: [150, 140, 116] } } }
};
