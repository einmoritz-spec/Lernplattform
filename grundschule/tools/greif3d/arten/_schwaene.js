/* Gemeinsames der beiden Schwäne (Höckerschwan, Singschwan), auf dem Gerüst _schwimmer.js.
   Sehr langer Hals (SK.HALS_LANG), schwerer Rumpf mit leicht gewölbten Flügeln, warmes getöntes Weiß, schwarze Beine.
   Die Art gibt: kopfmitte, kopfneig, hals { ta, th, griff } (Ruhebogen), schnabelform, schnabelfarbe, zuegel(x, y, l) → RGB | null, kuppeln, vh */
"use strict";
const { V, auf, mi } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
module.exports = (A, kleid) => {
const WARM = A.warm || [236, 225, 202], HELL = [238, 236, 228];
/* ruhiges, samtiges Weiß: keine Zufallstöne je Feder und keine Säume, nur ein weicher Verlauf nach Höhe und nach unten */
function farbe({ teil, p, x, y, l, v }) {
  if (teil === "kopf") { const c = A.zuegel(x, y, l); if (c) return { c, typ: 0, franse: 0, breit: .34, heb: 0 }; }
  if (teil === "kopf" || teil === "hals") { const scheitel = teil === "kopf" ? auf(-.2, 1.8, y) : 0;
    return { c: V.mi(HELL, WARM, auf(20, 36, p[1]) * .45 + scheitel * .55), typ: 0, franse: 0, breit: .7, heb: 0, kehle: auf(-1.2, -2.2, y) }; }
  return { c: V.mi(HELL, [228, 225, 215], auf(.3, -.8, v)), typ: 0, franse: 0, breit: .7, heb: 0 };
}
const HA = A.halsfuss || [7.6, 16.4], KM = A.kopfmitte, KK = A.kopf || .66, kn = A.kopfneig || 0;
const TA = V.e([...A.hals.ta, 0]).slice(0, 2), TH = V.e([...A.hals.th, 0]).slice(0, 2), GR = A.hals.griff;
/* Halsansatz am Kopf wie im Gerüst: Kopfmaß [5.5, 31.9], mit der Kopfneigung gedreht */
const HH = [KM[0] + KK * (-.7 * Math.cos(kn) + 1.5 * Math.sin(kn)), KM[1] + KK * (-.7 * Math.sin(kn) - 1.5 * Math.cos(kn))];
const sehne = Math.hypot(HH[0] - HA[0], HH[1] - HA[1]), l = sehne * GR, P1 = [HA[0] + TA[0] * l, HA[1] + TA[1] * l], P2 = [HH[0] - TH[0] * l, HH[1] - TH[1] * l];
const bez = t => [0, 1].map(i => (1 - t) ** 3 * HA[i] + 3 * (1 - t) ** 2 * t * P1[i] + 3 * (1 - t) * t * t * P2[i] + t ** 3 * HH[i]);
let lang = 0; for (let i = 0, p = HA; i < 24; i++) { const q = bez((i + 1) / 24); lang += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; }
const m1 = bez(.34), m2 = bez(.68);
const achse = [[-19, 17.6, 1.0, 1.3, 1.7], [-15.6, 16.4, 3.0, 3.4, 3.9], [-10.6, 15.4, 5.9, 6.6, 6.8], [-4.6, 15.0, 7.7, 7.9, 8.4], [1.6, 14.8, 7.3, 8.0, 8.5], [HA[0] + .4, HA[1] + .2, 4.6, 6.0, 5.8], [m1[0], m1[1], 1.85, 1.85, 1.85], [m2[0], m2[1], 1.38, 1.38, 1.38]];
const sc = schwimmer({
  farbe, saat: A.saat, gruendelt: true, achse, kopfmitte: KM, kopf: KK, kopfneig: kn, halsdick: A.halsdick || .8, federn: .9, kopfbreit: A.kopfbreit || .88,
  /* Kopf, Hals, Brust und Flanken: winzige Federn, so bleibt die Haut samtig glatt (längere zeigen ihre dunklen Ansätze als Sprenkel) */
  laenge: ({ u, v, L, kopf }) => kopf > .5 ? Math.min(L, .55) : u > 5.6 ? .8 : u > 1.6 || v < .2 && u > 1 ? 1.25 : L,
  schwanzrichtung: [-.90, .44], schwanz: 8.0, federzahl: 18, schwanzbreit: 1.3, stufe: .10,
  flanke: { m: [-2.5, 12.6, 3.8], r: [12.5, 6.2, 5.6] },
  sk: { HALS_LANG: true, HALS_A: HA, HALS_TA: TA, HALS_TH: TH, HALS_GRIFF: GR, HALS_H: HH },
  schnabelform: A.schnabelform, schnabelfarbe: A.schnabelfarbe, kuppeln: A.kuppeln, kopfkugeln: A.kopfkugeln, winkel: A.winkel || 9.0, lippe: [30, 26, 26],
  auge: .50, augenort: A.augenort || [7.7, 34.1], iris: [40, 26, 18], pupille: .7, ring: [26, 22, 20], ringbreit: .6,
  bug: [7.2, 18.2], flrichtung: [-1, .03], flz: .90, flhoch: 1.34, flbreit: 1.12, schulter: 1.08, spann: A.spann || 40, arm: .74, hand: .86, tief: .70, fbreit: .86,
  fuss: 1.4, lauf: 1.55, beinfarbe: [42, 40, 40], kralle: [30, 28, 28], schenkel: 2.6,
  halsstreck: lang / sehne * .99,
  form: { halsFlug: [.30, .95], kopfFlug: [.999, .02], schmal: [[.95, .86, .92], [.90, .80, .90], [.86, .74, .87], [.83, .72, .86], [.82, .72, .84], [.80, .76, .82], [.84, .84, .86], [.92, .92, .90], [.98, .98, .96]] },
  vh: { schlag: 2.8, schlagAbflug: 3.4, schlagRuettel: 3.4, bremsschlag: 3.5, /* weniger weit drehen: der aufrechte Hals schnürt sich sonst am Halsfuß ein */ putz: { ruecken: { kd: 2.2, kn: -.5, hv: -6.5, hh: -5.5, hs: 2.4 } }, ...A.vh },
  gewichte: { tauchen: 0, gruendeln: 2.4, picken: 1.6, schwimmen: 6, putzen: 2, fluegelschlagen: .6, ...A.gewichte },
  ...A.extra
}, kleid);
sc.vh.flug.kopf[1] += 3.0; sc.vh.flug.kopf[2] = -kn + .02;
/* Kopf zum Futter so weit hinaus, dass der Hals fast gestreckt ist (sonst knickt er zum Zickzack) */
{ const H = sc.K.SK.HUEFTE, zum = (Y, n, k, anteil) => { let X = HA[0] + 3, r; for (; X < 45; X += .1) { const x = X - H[0], y = Y - H[1], c = Math.cos(n), s = Math.sin(n); r = [H[0] + x * c + y * s, H[1] - x * s + y * c]; if (Math.hypot(r[0] - HA[0], r[1] - HA[1]) >= lang * anteil) break; } return [r[0] - HH[0], r[1] - HH[1], n, k]; };
  sc.vh.weide = zum(5.4, -.34, -.95, .97); sc.vh.seihe = zum(13.6, -.06, -.45, .92); }
/* Der Hals steht senkrecht über der Brust, das Gerüst bände sonst den halben Rücken an die Halsknochen: was weiter als eine Halsdicke vom Halsbogen liegt, bleibt Rumpf */
const punkte = [...Array(25)].map((_, i) => bez(i / 24)), alt = sc.K.knochen;
sc.K.knochen = (p, seite) => { const r = alt(p, seite); if (r[0] >= 6 || r[1] > 6 || sc.K.kopf(p) < 2) return r; let d = 1e9, t = 0; punkte.forEach((c, i) => { const e = Math.hypot(p[0] - c[0], p[1] - c[1], p[2] * .6); if (e < d) { d = e; t = i / 24; } });
  const dick = mi(4.6, 2.2, auf(0, .35, t)), /* am Halsfuß bleibt alles Rumpf, sonst stellt sich dort im Flug ein Büschel auf */ w = auf(dick + 2.2, dick + .2, d) * auf(HA[1] - .5, HA[1] + 5.5, p[1]); if (w >= 1 || !r[0] && !r[2] || r[1] > 7) return r; const k = (r[0] + r[2]) * w, i = Math.min(5, Math.floor(k)); return [i, i + 1, k - i]; };
const glsl = {
  konst: `const vec3 WE=${L3([242, 239, 230])},WS=${L3([222, 217, 205])},WW=${L3(WARM)};`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<1.5){c=un?mix(WS,WE,y):mix(WS,WE,smoothstep(.1,.7,y)+.3*h1);}
  else if(g<2.5){c=mix(WE,WS,h1*.45);c=mix(c,WW,smoothstep(.7,1.,h1)*.18);c=mix(c,WE*1.06,smoothstep(.7,.96,kr)*.6);}
  else c=mix(WE,WS,hs(vec2(z,5.))*.6);
`,
  schaft: [.62, .58, .50], bauch: [.62, .58, .50], lid: [[.25, .22, .18], [.5, .46, .4]], ansatz: .84, glanz: [.5, .5, .5], hornglanz: .5,
  rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11]
};
sc.ansichten.halsfuss = [0, 8, [HA[0] + 1, HA[1] + 1, 0], 9, sc.ansichten.flugs[4]];
sc.ansichten.flugs = [0, 4, [5, sc.ansichten.flugs[2][1], 0], 33, sc.ansichten.flugs[4]];
/* die winzigen Federn brauchen keinen dichten Stand, die Haut dazwischen hat dieselbe Farbe: hält die Federzahl im üblichen Rahmen */
{ const ab = sc.GF.abstand; sc.GF.abstand = (p, ...x) => ab(p, ...x) * 1.7; }
return { name: A.name, laenge_cm: 150, spannweite_cm: A.spannweite_cm, mcm: .0846, fein: 550, ...sc, glsl };
};
