/* Mauerläufer. Gemeinsames Gerüst in _singvogel.js: aschgrau wie Fels, unten dunkelschiefer, sehr langer dünner gebogener schwarzer Schnabel, große breite runde Flügel mit karminroten Decken und Schwingenansätzen,
   schwarze Handschwingen mit weißen Punkten, kurzer schwarzer Schwanz mit weißen Ecken, kurze schwarze Beine mit langen Krallen. Klettert am Fels und zuckt dabei mit den Flügeln.
   Kleider: "" Männchen im Prachtkleid (Kehle und Brust schwarz), w (Kehle blass, dunkler Latz angedeutet), winter (Kehle und Brust weiß, Scheitel bräunlich grau) */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js"), { biege } = require("./gartenbaumlaeufer.js");
module.exports = kleid => {
const w = kleid === "w", wi = kleid === "winter", GRAU = [118, 122, 132], GRAU2 = [132, 137, 146], DUNKEL = [76, 78, 88], DUNKEL2 = [90, 92, 102], SCHW = [32, 31, 35], ROT = [190, 36, 60], ROT2 = [206, 54, 72], WEISS = [234, 232, 226];
const KEHLE = wi ? WEISS : w ? [198, 197, 194] : SCHW, BRUST = wi ? [210, 210, 208] : w ? [112, 114, 122] : [40, 39, 44], SCHEITEL = wi ? [128, 122, 118] : GRAU;
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .98, breit: .26, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .8, kurz = { breit: .22, heb: .08 };
  if (y > .5 + n * .6 || x < -2.4 + n && y > -1.8 + n) return feder(V.mi(SCHEITEL, wi ? [140, 134, 128] : GRAU2, z), kurz);
  const latz = y < -.55 + n * .6 - (x < -.6 ? .22 * (-.6 - x) : 0) && x > (wi ? -4.4 : -3.0) + n - .35 * (y + 2);
  if (latz) { const tief = auf(-2.4, -4.8, y + n * 2.2); const c = w ? (y < -2.4 + n && z < .45 ? V.mi(SCHW, BRUST, z) : V.mi(KEHLE, BRUST, tief)) : V.mi(KEHLE, BRUST, tief); return feder(V.m(c, .94 + .12 * z), { ...kurz, breit: .24, kehle: auf(-1.8, -2.6, y) }); }
  if (x > -.6 && y > -.5 && y < .3) return feder(V.mi([98, 100, 108], GRAU, z), kurz);
  return feder(V.mi(y < -1.6 ? (wi ? [176, 177, 178] : DUNKEL2) : [108, 112, 122], GRAU, z * auf(-2.6, -1.0, y)), kurz);
}
const ruecken = ({ u, z, r }) => feder(V.mi(V.mi(wi ? [146, 144, 142] : GRAU, GRAU2, z), [112, 114, 122], auf(3.6, 1.6, u)), { breit: .32 });
const unten = ({ u, z, r, v }) => {
  let c = V.mi(DUNKEL, DUNKEL2, z);
  c = V.mi(c, BRUST, auf(wi ? 3.2 : 3.8, wi ? 5.0 : 6.6, u + (r - .5) * 2.2));
  c = V.mi(c, [112, 116, 126], auf(-.15, .25, v) * auf(6.2, 4.6, u));
  return feder(c, { franse: 1, breit: .26, heb: .18, kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(DUNKEL, DUNKEL2, z), { franse: 1, heb: .18 });
const steiss = ({ z }) => z < .2 ? feder([206, 206, 204], { breit: .3 }) : feder(V.mi([58, 58, 66], DUNKEL, z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([122, 126, 134], GRAU, z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi([60, 60, 68], [100, 102, 110], z), { breit: .12, heb: .03 });
const PUNKT = `if(g<.5&&i>4.5&&i<8.5){float d=length(vec2((x-.3)*.8,(y-.68)*6.));c=mix(c,vec3(.78,.77,.73),smoothstep(1.,.75,d));}`;
const GLSL = vogel.fluegel({
  hand: { c: SCHW, spitze: [128, 124, 122], spitzelang: .045, nach: i => i < 8 ? { basis: ROT, basislang: .50, aussen: i < 5 ? ROT : SCHW, aussenab: .0, aussenbis: .66, aussenstark: i < 5 ? .95 : 0 } : {} },
  arm: { c: SCHW, basis: ROT, basislang: .52, aussen: [170, 36, 56], aussenab: .2, aussenbis: .7, aussenstark: .7, spitze: [146, 144, 146], spitzelang: .05 }, schirm: { c: [58, 56, 62], saum: [128, 130, 138], saumbreit: .18 },
  handdecken: { c: [146, 28, 48], spitze: SCHW, spitzelang: .2 }, daumen: { c: SCHW }, grosse: { c: [150, 28, 50], innenfahne: [70, 32, 44], spitze: [56, 34, 44], spitzelang: .32 }, mittlere: { c: [104, 104, 114], streu: .08, nach: i => i > 1 && i < 8 ? { c: [138, 32, 52] } : {} }, kleine: { c: [114, 118, 128], streu: .08 },
  schulter: { c: GRAU, streu: .06 }, buerzel: { c: [126, 130, 138] }, unter: { c: [88, 74, 82] },
  schwanz: { alle: { c: SCHW, spitze: [150, 150, 154], spitzelang: .12 }, 4: { c: SCHW, spitze: WEISS, spitzelang: .2 }, aussen: { c: SCHW, spitze: WEISS, spitzelang: .3 } }, schwanzunter: { c: [70, 70, 76] },
  zusatz: PUNKT
}, { bauch: [.16, .16, .19] });
const KM = [10.0, 17.8], KK = 1.16, form = { lang: 9.0, hoch: .46, tief: .34, dick: .38, first: 1.5, kinn: 1.2, haken: .06 };
const o = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: w ? 45 : wi ? 46 : 44, klettern: 1,
    kopf: KK, kopfmitte: KM, kopfhoch: .87, kopfbreit: .95, augenort: [7.8, 33.0], kehle: .9, ringbreit: .45, kopfweit: [6, 4], auge: .82, iris: [42, 26, 18], pupille: .7, ring: [96, 96, 104], feder: 1.15,
    achse: [[-9.4, 10.2, 1.5, 1.8, 1.8], [-7.0, 10.6, 3.0, 3.4, 3.4], [-4.0, 11.1, 4.5, 4.9, 4.8], [-1.0, 11.8, 5.5, 6.0, 5.9], [2.0, 12.6, 6.0, 6.4, 6.4], [4.6, 13.8, 5.8, 6.0, 6.2], [6.6, 15.2, 5.5, 5.5, 5.6], [8.0, 16.6, 5.0, 4.9, 4.9]],
    bug: [6.2, 15.8], sk: { HUEFTE: [.4, 8.8], KNIE: [2.4, 6.2, 3.0], FERSE: [-1.6, 4.0, 2.5], FUSS: [1.2, .5, 2.8] },
    schnabelform: form, horn: [40, 40, 46], spitz: [28, 28, 32], lippe: [52, 46, 50], borsten: 0,
    flrichtung: [-.92, -.39], flbreit: 1.2, flz: .88, flhoch: 1.08, hand: 1.18, tief: 1.2, spann: 54, schwanzrichtung: [-.93, -.37], schwanz: 16, schwanzbreit: 1.8, stufe: -.02, sdeck: 6.4,
    beinfarbe: [52, 48, 52], lauf: .3, fuss: 1.3, schenkel: 1.7,
    vh: { lied: "fein", flink: 3, picken_ast: 1.4, fluegelzucken: 2, bogenflug: .5, gleitflug: .3, schlag: 9, schlagAbflug: 11, kletter: { nick: -.06, duck: 3.8, kn: .08, weit: [4, 9], hoch: 1.6, luft: .1, pause: .26, frei: 1.0 } },
    ansichten: { seite: [0, 3, [0, 14, 0], 29, {}], schraeg: [38, 6, [0, 14, 0], 28, { kd: -.2 }], offen2: [20, 8, [0, 15, 0], 34, { fl: .55, fr: .55, al: .25, ar: .25 }] }, gewichte: { singen: .8, picken: 2.6, putzen: 0 } }, kleid);
o.bein.krallen = [1.5, 1.7, 1.5]; o.bein.hinten = [2.2, 2.2]; o.bein.krallR = [.18, .012];
biege(o, KM, KK, form, 1.05);
return { name: "Mauerläufer", laenge_cm: 16.5, spannweite_cm: 27, mcm: .9697, ...o, glsl: GLSL };
};
