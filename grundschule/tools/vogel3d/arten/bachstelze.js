/* Bachstelze, Männchen im Brutkleid: weißes Gesicht, schwarze Kappe und Kehllatz, grauer Rücken, sehr langer schwarzer Schwanz mit weißen Außenfedern */
/* Fläche und Linie am Kopf, Maße vom Auge aus (x nach vorn, y nach oben) */
const flaeche = (P, x, y, w = .05) => { let in_ = false, d = 9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) in_ = !in_; const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - a - t * (c - a), y - b - t * (e - b))); } return Math.max(0, Math.min(1, .5 + (in_ ? d : -d) / w)); };
const linie = (P, x, y, r, w = .05) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - a - t * (c - a), y - b - t * (e - b))); } return Math.max(0, Math.min(1, .5 + (r - d) / w)); };
const ton = (c, o, s = 8) => c.map(v => v + s * (o.zufall - .5));
const WE = [230, 229, 226], SW = [28, 28, 31], GR = [122, 125, 130], D = [44, 44, 48];
/* Kappe, Latz (Brut) und Brustband (Winter) */
const KAPPE = [[.30, .95], [.16, .36], [-.25, .26], [-.62, .10], [-.90, -.35], [-1.05, -.85], [-1.6, -1.0], [-2.4, -.2], [-2.0, 1.2], [-.5, 1.4]];
const GESICHT = [[1.6, .9], [.25, 1.0], [.16, .36], [-.25, .26], [-.62, .10], [-.90, -.35], [-.95, -.80], [-.45, -.85], [0, -.60], [.55, -.38], [1.6, -.15]];
const LATZ = [[1.8, -.18], [.60, -.34], [.10, -.60], [-.22, -.86], [-.34, -1.15], [-.24, -1.5], [.10, -1.85], [.80, -2.05], [1.8, -1.6]];
const BAND = [[1.8, -1.15], [.55, -1.12], [0, -.95], [-.40, -.70], [-.62, -.85], [-.50, -1.35], [-.10, -1.78], [.60, -1.98], [1.8, -1.6]];
const kopf = (o, winter) => {
  const { dx, dy } = o; if (o.y < 3.3 || o.x < .2) return;
  o.misch(ton(WE, o, 6), flaeche(GESICHT, dx, dy));
  o.misch(ton(winter ? [78, 80, 85] : SW, o, winter ? 12 : 6), flaeche(KAPPE, dx, dy));
  if (winter) { o.misch(ton(SW, o), flaeche([[.30, .95], [.16, .36], [-.25, .30], [-.45, .55], [-.3, 1.1]], dx, dy)); o.misch(ton(WE, o, 6), flaeche([[1.8, -.2], [.55, -.38], [0, -.62], [-.4, -.85], [-.2, -1.2], [.6, -1.35], [1.8, -1.0]], dx, dy)); o.misch(ton(SW, o), flaeche(BAND, dx, dy)); }
  else o.misch(ton(SW, o), flaeche(LATZ, dx, dy));
};
module.exports = {
  id: "bachstelze", name: "Bachstelze", laenge_cm: 18, sparen: 1.35,
  gestalt: { rumpf: [1.22, .68, .72], haltung: 5, kopf: .79, hals: [.38, .34], ruecken: 0.4, nacken: .2, kehle: 0, scheitel: .03, stirn: .04, bein: 1.2, beindicke: .62, zehe: 1.05, woelbung: -.2 },
  schwanz: { l: 2.3, b: .62, winkel: -34 }, fluegel: { l: 1.34, spitz: 0, hoch: .5, fall: -.12, g: 1.15 },
  schnabel: { l: 1.0, h: .68, b: .7, oben: [30, 30, 34], unten: [44, 44, 48] }, auge: { r: 1.02, iris: [30, 20, 16], ring: [40, 36, 36] }, beinfarbe: [42, 38, 38], krallen: [30, 28, 28],
  farben: { ruecken: GR, schulter: GR, buerzel: [78, 80, 86], oberschwanz: [36, 36, 40], bauch: [228, 227, 224], brust: [220, 219, 216], flanke: [156, 158, 162], steiss: [232, 231, 228], hose: [180, 180, 180], nacken: GR, halsseite: [200, 200, 200], kopf: GR, ring: WE },
  schwinge: { hand: { c: [48, 46, 48], aussen: [130, 130, 132], aussenstark: .35 }, arm: { c: D, saum: [186, 185, 182], saumbreit: .16 }, schirm: { c: [38, 37, 40], saum: WE, saumbreit: .3 }, handdecken: { c: [40, 40, 43] }, daumen: { c: [40, 40, 43] }, grosse: { c: D, spitze: WE, spitzelang: .28, saum: [200, 200, 198], saumbreit: .14 }, mittlere: { c: D, spitze: WE, spitzelang: .34 }, kleine: { c: GR }, unter: { c: [214, 212, 208] } },
  schwanzfedern: { alle: { c: [30, 30, 33] }, 4: { c: WE, aussen: WE }, aussen: { c: WE } },
  extra(o) { kopf(o, false); },
  wesen: { gang: "laufen", schlag: 15, wippen: 1.5, gewichte: { singen: 1.4 } },
  kleider: { winter: { extra(o) { kopf(o, true); }, farben: { ruecken: [130, 133, 138], schulter: [130, 133, 138], nacken: [124, 127, 132] } } }
};
