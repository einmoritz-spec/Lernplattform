/* Gartenbaumläufer. Gemeinsames Gerüst in _singvogel.js: schlank, ohne sichtbaren Hals, dünner abwärts gebogener Schnabel, rindenbraun mit hellen Längsstreifen, dunkle Maske, schmaler trüber Überaugenstreif,
   trübweiße Kehle und Brust, braungraue Flanken, gestufte beige Flügelbinde, große Flügel, langer steifer zweispitziger Stützschwanz, kurze Beine mit langen Krallen. Am Stamm liegt der Bauch an der Rinde.
   `bau` wird vom Waldbaumläufer mitbenutzt (gleiche Gestalt, andere Töne), `biege` (krümmt den Schnabel) auch von Mauerläufer */
"use strict";
const { mi, auf, V, klemm } = require("../rechnen.js"), vogel = require("./_singvogel.js");
/* Schnabel abwärts biegen: das Gerüst kennt nur die gesenkte Spitze (haken). bogen im Kopfmaß an der Spitze, wächst mit t^1.7 */
function biege(o, KM, KK, form, bogen) {
  const alt = o.schnabel, ab = X => { const t = (6.2 + (X - KM[0]) / KK - 9.0) / form.lang; return t > 0 ? [-bogen * KK * Math.min(1.1, t) ** 1.7, Math.atan(-bogen * 1.7 * t ** .7 / form.lang)] : [0, 0]; };
  o.schnabel = (f, n) => { const M = alt(f, n); for (let i = 0; i < M.P.length; i++) { const p = M.P[i], nn = M.N[i], [dy, w] = ab(p[0]); if (!dy) continue; M.P[i] = [p[0], p[1] + dy, p[2]]; if (nn) M.N[i] = [nn[0] * Math.cos(w) - nn[1] * Math.sin(w), nn[0] * Math.sin(w) + nn[1] * Math.cos(w), nn[2]]; } return M; };
  const S = o.K.SK.SCHNABEL; o.K.SK.SCHNABEL = [S[0], S[1] + ab(S[0])[0]]; return o;
}
const zug = (P, x, y) => { let d = 9, s = 0; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))), h = Math.hypot(x - a - u * t, y - b - v * t); if (h < d) { d = h; s = i - 1 + t; } } return [d, s]; };

function bau(T, kleid) {
  const { BR, BR2, DU, HE, BI, WEISS, FL, BUERZEL } = T, KM = [10.4, 16.2], KK = 1.22;
  const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .26, heb: .12, ...extra });
  /* heller Schaftstrich auf dunkler Feder */
  const strich = (grund, w, extra) => feder(grund, { typ: 1, mc: HE, w, ...extra });
  const rinde = (z, r, s, extra = {}) => { const q = (z * 7.31 + r) % 1; return q < .20 ? feder(DU, extra) : q < .20 + s ? strich(V.mi(DU, BR, .4), T.strichw, extra) : q > .9 ? feder(BR2, extra) : strich(BR, T.strichw * .45, extra); };
  /* x, y vom Auge aus im Kopfmaß */
  function kopffarbe({ x, y, z, r, q }) {
    const n = (r - .5) * .22, kurz = { breit: .2, heb: .08 };
    const [ds, s] = zug(T.streif, x, y + n * .25);
    if (ds < T.breit * (s < .8 ? T.vorn : 1)) return feder(V.mi(T.streiff, BI, z * z * .25), kurz);
    if (y > .2 - .05 * x + n * .5 && x > -2.6 || x <= -2.6 && y > -1.6 - .25 * (x + 2.6)) return z < T.kopfhell ? strich(DU, .45, kurz) : feder(V.mi(DU, BR, z * .5), kurz);
    const [dm] = zug([[1.7, -.15], [.2, -.05], [-.7, -.25], [-1.9, -.45]], x, y);
    if (dm < .55 + n) return feder(V.mi(T.ohr, DU, z * .6), kurz);
    if (y > -1.55 + n && x < .2 && x > -2.9) return z < .5 ? strich(T.ohr, .6, kurz) : feder(V.mi(T.ohr, WEISS, .3), kurz);
    if (x < -2.9 - .2 * y && y > -4.2) return rinde(z, r, .5, kurz);
    return feder(V.mi(WEISS, T.weiss2, z * z), { ...kurz, kehle: auf(-1.8, -2.8, y) });
  }
  const ruecken = ({ u, z, r }) => u < 2.2 + (r - .5) ? feder(V.mi(BUERZEL, BR2, z * .4), { breit: .32 }) : rinde(z, r, T.fleck, { breit: .3 });
  const unten = ({ u, z, r, v }) => {
    /* oben an den Seiten braun wie der Rücken, erst zum Bauch hin hell: von der Seite kein weißer Buckel */
    const h = v + (r - .5) * .45 + .10 * auf(5.0, 7.2, u);
    if (h > .02) return rinde(z, r, T.fleck * .8, { breit: .3 });
    let c = V.mi(FL, WEISS, auf(-.12, -.72, h)); c = V.mi(c, FL, auf(4.2, 1.8, u) * .75); c = V.m(c, .95 + .1 * z);
    return feder(c, { franse: 1, breit: .24, heb: .16, kehle: auf(5.8, 6.8, u) });
  };
  const hose = ({ z }) => feder(V.mi(FL, BR2, z * .5), { franse: 1, heb: .18 });
  const steiss = ({ z }) => feder(V.mi(T.steiss, BI, z * .5), { breit: .34, heb: .1 });
  const buerzel = ({ z }) => feder(V.mi(BUERZEL, BR2, z * .4), { breit: .34, heb: .08 });
  const borste = ({ z }) => feder(V.mi(DU, BR, z), { breit: .12, heb: .03 });
  const GLSL = vogel.fluegel({
    hand: { c: DU, spitze: HE, spitzelang: .025, nach: i => i < 7 ? { basis: T.binde, basislang: .50, spitze: BR, spitzelang: .05 } : {} }, arm: { c: DU, basis: T.binde, basislang: .46, spitze: HE, spitzelang: .07, kante: BR, kantebreit: .25, kanteab: .7 },
    schirm: { c: DU, saum: BR2, saumbreit: .16, spitze: HE, spitzelang: .12 }, handdecken: { c: DU, spitze: HE, spitzelang: .10 }, daumen: { c: DU }, grosse: { c: DU, kante: BR2, kantebreit: .4, spitze: BI, spitzelang: .18 }, mittlere: { c: DU, spitze: HE, spitzelang: .24, mitte: DU },
    kleine: { c: V.mi(BR, DU, .4), spitze: HE, spitzelang: .2, streu: .2 }, schulter: { c: BR, mitte: HE, mittebreit: .22, streu: .25 }, buerzel: { c: BUERZEL }, unter: { c: [206, 198, 182] },
    schwanz: { alle: { c: T.schwanz, aussen: T.saum, aussenstark: .7 } }, schwanzunter: { c: V.mi(T.schwanz, [170, 160, 140], .4) }
  }, { bauch: [.40, .36, .30] });
  const form = { lang: 6.8, hoch: .52, tief: .36, dick: .46, first: 1.4, kinn: 1.2, haken: .2 };
  const o = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: T.saat, klettern: 1,
    kopf: KK, kopfmitte: KM, kopfhoch: .9, kopfbreit: .95, augenort: [7.8, 33.0], kehle: .7, ringbreit: .45, kopfweit: [5, 3], auge: .82, iris: [52, 30, 18], pupille: .72, ring: T.ring, feder: 1.05, kopffeder: .95,
    achse: [[-9.0, 8.3, 1.3, 1.6, 1.5], [-6.8, 8.8, 2.7, 3.1, 2.9], [-4.0, 9.4, 4.1, 4.5, 4.2], [-1.0, 10.1, 5.1, 5.6, 5.3], [2.0, 10.9, 5.6, 6.0, 5.8], [4.6, 12.0, 5.6, 5.8, 5.7], [6.6, 13.3, 5.3, 5.3, 5.2], [8.2, 14.8, 4.8, 4.7, 4.6]],
    bug: [6.0, 13.9], sk: { HUEFTE: [.4, 7.2], KNIE: [2.4, 5.1, 2.8], FERSE: [-1.4, 3.2, 2.3], FUSS: [1.2, .5, 2.6] },
    schnabelform: form, horn: [66, 52, 44], spitz: [74, 60, 50], schnabelfarbe: (t, h, oben) => oben ? V.mi([62, 48, 40], [84, 66, 52], t) : V.mi([196, 168, 140], [92, 72, 58], auf(.55, .95, t)), lippe: [120, 92, 76], borsten: 0,
    flrichtung: [-.92, -.39], flbreit: 1.13, flz: .83, flhoch: 1.0, hand: 1.0, tief: 1.05, spann: 42,
    schwanzrichtung: [-.955, -.296], schwanz: 29, schwanzbreit: 1.3, stufe: .22, sdeck: 6.4, beinfarbe: [160, 128, 104], lauf: .28, fuss: 1.2, schenkel: 1.6,
    vh: { lied: "fein", flink: 3, picken_ast: 1.4, bogenflug: .8, kletter: { nick: -.06, duck: 2.8, kn: .10, weit: [4, 8], hoch: 1.2, luft: .08, pause: .2, frei: .4 } },
    ansichten: { seite: [0, 3, [-6, 14, 0], 30, {}], schraeg: [38, 6, [-6, 14, 0], 29, { kd: -.2 }] }, gewichte: { singen: 1.2, picken: 2.4, putzen: 0 } }, kleid);
  o.bein.krallen = [1.5, 1.7, 1.5]; o.bein.hinten = [2.2, 2.1]; o.bein.krallR = [.17, .012];
  biege(o, KM, KK, form, 1.25);
  o.glsl = GLSL; return o;
}
module.exports = kleid => ({ name: "Gartenbaumläufer", laenge_cm: 12.5, spannweite_cm: 19, mcm: 1.28,
  ...bau({ saat: 41, BR: [112, 92, 70], BR2: [140, 112, 82], DU: [62, 50, 40], HE: [208, 198, 178], BI: [192, 166, 126], binde: [178, 152, 114], WEISS: [204, 198, 186], weiss2: [190, 182, 168], FL: [152, 134, 110], BUERZEL: [134, 102, 70],
    steiss: [178, 156, 124], schwanz: [100, 80, 62], saum: [128, 102, 78], ohr: [112, 92, 72], ring: [92, 72, 56], streif: [[.95, .42], [.2, .72], [-.8, .74], [-2.2, .30]], streiff: [196, 188, 170], breit: .22, vorn: .55, fleck: .42, strichw: 1.3, kopfhell: .22 }, kleid) });
Object.assign(module.exports, { bau, biege });
