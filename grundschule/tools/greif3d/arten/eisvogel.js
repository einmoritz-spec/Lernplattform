/* Eisvogel. Gerüst aus _kraehen.js: gedrungener, aufrechter Rumpf, riesiger Kopf, langer gerader Dolchschnabel, winzige rote Füße, Stummelschwanz.
   Leuchtend türkiser Rücken- und Bürzelstreif, Scheitel und Flügel blaugrün mit hellblauen Fleckchen, orange Unterseite und Ohrfleck, weißer Halsfleck und Kehle.
   "w": Unterschnabel orangerot. */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const W = kleid === "w", KK = 1.6, KM = [3.3, 21.9], BEZUG = 17, SPANN = 25 * 27 / BEZUG, BR = 1.32, DY = -3.3;
/* sRGB */
const DUNKEL = [24, 78, 102], BLAU = [30, 112, 142], HELL = [112, 204, 222], TUERKIS = [28, 180, 228], TUERKIS2 = [88, 214, 244], ORANGE = [194, 108, 46], ORANGE2 = [214, 130, 62], WEISS = [238, 232, 218], WEISS2 = [250, 246, 236], SCHWARZ = [22, 28, 36];
const feder = (c, extra) => ({ c, typ: 0, randb: 0, franse: .6, breit: .3, heb: .08, kehle: 0, ...extra });
/* Kopf, x und y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopf({ x, y, z, q }) {
  const d = (ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };
  const kurz = { franse: .35, breit: .3, heb: .03 };
  /* orange zwischen Schnabel und Auge, dunkler Strich durchs Auge, oranger Ohrfleck, dahinter der weiße Halsfleck */
  if (x > .35 && x < 2.6 && y > -.5 && y < .42 - .05 * x) return feder(ORANGE2, kurz);
  if (x > -.75 && x <= .35 && y > -.5 && y < .25) return feder(SCHWARZ, kurz);
  if (d(-1.0, -.55, -2.9, -1.0) < .72 || d(.6, -.7, -1.0, -.55) < .4) return feder(V.mi(ORANGE, ORANGE2, z), kurz);
  if (d(-3.7, -1.25, -5.9, -1.5) < .68) return feder(V.mi(WEISS, WEISS2, z), { ...kurz, franse: .15 });
  /* Bartstreif blau, vom Schnabelwinkel schräg nach hinten unten, hinten breiter */
  const bart = Math.min(d(2.0, -1.0, .2, -1.45), d(.2, -1.45, -2.0, -2.15), d(-2.0, -2.15, -4.6, -2.9));
  if (bart < .55 + .06 * Math.max(0, -x)) return feder(V.mi(BLAU, DUNKEL, z * .5), { ...kurz, rand: HELL, randb: z > .6 ? .22 : 0 });
  if (y < -1.4 && x > -.3 + .7 * (-2.0 - y) && y > -3.8) return feder(V.mi(WEISS, WEISS2, z), { ...kurz, franse: .2 });
  if (y < -1.8 && x > -2.6) return feder(V.mi(ORANGE, ORANGE2, z), { franse: .5 });
  /* Scheitel und Nacken: dunkel mit hellblauen Querfleckchen */
  const fleck = Math.sin(x * 5.2 + Math.sin(q * 4) * .9 + y * 1.6) > .35 && z > .25;
  return feder(V.mi(DUNKEL, BLAU, z * .45), { rand: V.mi(HELL, TUERKIS2, z), randb: fleck ? .34 : 0, franse: .45, breit: .28, heb: .05 });
}
const ruecken = ({ p, u, z }) => { const mitte = auf(4.2, 3.0, Math.abs(p[2]) + (z - .5) * .5) * auf(6.4, 5.4, u); return mitte > .5 ? feder(V.mi(TUERKIS, TUERKIS2, z), { franse: .9, breit: .26, heb: .1 }) : feder(V.mi(DUNKEL, BLAU, .3 + .7 * z), { franse: .5, rand: HELL, randb: z > .8 ? .2 : 0 }); };
const unten = ({ z }) => feder(V.mi(ORANGE, ORANGE2, z), { franse: .75, breit: .34, heb: .1 });
const hose = ({ z }) => feder(V.mi(ORANGE, ORANGE2, z), { franse: 1, breit: .24, heb: .1 });
const steiss = ({ z }) => feder(V.mi(ORANGE, ORANGE2, z), { franse: .7, breit: .34 });
const buerzel = ({ z }) => feder(V.mi(TUERKIS, TUERKIS2, z), { franse: .8, breit: .3 });
const borste = ({ z }) => feder(V.mi(SCHWARZ, DUNKEL, z), { franse: .9, breit: .13, heb: .04 });
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 SW=${lin([26, 40, 52])},DK=${lin([34, 90, 110])},BL=${lin([40, 122, 146])},HE=${lin([124, 210, 228])},TK=${lin([40, 184, 230])},OR=${lin([204, 118, 52])},GB=${lin([120, 104, 94])};`,
  muster: `
  if(g<.5){/* Handschwingen: schwarzbraun, Außenfahne blaugrün */if(un)c=mix(GB,SW*1.6,smoothstep(.7,1.,y));else{c=mix(SW,BL*.8,step(0.,x)*(1.-smoothstep(.55,.9,y)));}}
  else if(g<1.5||g>5.5){if(un)c=GB*.9;else{c=mix(DK*.8,BL,.2+.6*step(0.,x));c=mix(c,SW,smoothstep(.82,1.,kr)*.6);}}
  else if(g<2.5){if(ar>9.5||ar>4.5&&ar<5.5&&i<1.5)c=mix(TK,HE,hs(vec2(z,7.))*.5);
    else{float h1=hs(vec2(z,3.));c=mix(DK,BL*.85,h1);
      /* helle Tupfen an den Spitzen der kleinen und mittleren Decken */
      if(ar>3.5&&hs(vec2(z,8.))>.35)c=mix(c,HE,smoothstep(.66,.76,y)*(1.-smoothstep(.90,.96,y))*smoothstep(.62,.4,r));
      else if(ar<3.5)c=mix(c,SW,smoothstep(.8,.98,kr)*.5);}}
  else if(g<3.5){c=mix(OR*.8,OR,hs(vec2(z,5.)));}
  else if(g<4.5){if(un)c=mix(SW*1.2,GB*.7,y*.5);else{c=mix(DK*.9,BL*.9,ax*1.4);c=mix(c,SW,smoothstep(.85,1.,kr)*.6);}}
  else if(g<5.5)c=un?GB:mix(DK,BL*.8,hs(vec2(z,9.)));
`,
  schaft: [.02, .03, .04], bauch: [.2, .06, .012], lid: [[.012, .014, .02], [.03, .05, .07]], glanz: [.35, .8, 1.0], hornglanz: .3,
  rund: [.42, .40, .46, .45, .40, .42], kerbe: [.66, .64, .55, .70, .82], atem: [20, 13]
};
const art = kraehe({
  kopffarbe: kopf, ruecken, unten, hose, steiss, buerzel, borste, saat: W ? 41 : 40,
  breit: BR,
  /* Umriss nach einem genau seitlich fotografierten sitzenden Vogel: eiförmig, um 60 Grad aufgerichtet */
  achse: [[-8.0, 1.6, 1.3, 1.5, 1.8], [-6.6, 3.4, 2.7, 3.0, 3.2], [-4.6, 5.9, 4.3, 5.0, 4.8], [-2.6, 9.4, 5.3, 6.3, 5.8], [-1.0, 13.0, 5.7, 6.8, 6.1], [0, 16.6, 5.7, 6.7, 6.1], [.8, 19.6, 5.3, 6.0, 5.8], [1.7, 22.3, 4.7, 4.9, 5.2]].map((a, i) => i < 8 ? [a[0], a[1], a[2] / BR * 1.04, a[3] / BR * 1.04, a[4] / BR * 1.04] : a).map(a => [a[0], a[1] + DY, a[2], a[3], a[4]]),
  sk: { HUEFTE: [-.6, 5.0], KNIE: [1.2, 4.2, 2.8], FERSE: [.6, 2.2, 2.3], FUSS: [1.4, .4, 2.3], HALS_A: [-.2, 13.7], HALS_TA: [.4, .92], SCHWANZ: [-5.4, 3.4] },
  schwanzrichtung: [-.42, -.91], schwanz: 9.0, schwanzbreit: 1.7, stufe: .07, faecher: 40,
  kopf: KK, kopfmitte: KM, auge: 1.08, augenort: [8.05, 33.35], iris: [44, 24, 16], pupille: .66, ring: [26, 24, 28], ringbreit: .6,
  schnabelform: { x: 9.3, lang: 8.7, hoch: .98, tief: .8, dick: .62, first: 1.15, kinn: 1.05, haken: 0 }, borsten: 0, horn: [34, 34, 40], spitz: [16, 16, 20], lippe: [40, 30, 32],
  schnabelfarbe: (t, h, oben) => !oben && W ? V.mi([214, 92, 44], [120, 50, 32], auf(.75, 1, t)) : V.mi([46, 40, 42], [18, 18, 22], auf(0, .4, t)),
  bug: [1.2, 15.1], flrichtung: [-.55, -.835], flz: .52, hand: 1, finger: 0, tief: 1.0, spann: SPANN,
  hand10: [15, 16.5, 18, 20, 22.5, 25, 27, 27.5, 26, 22],
  beinfarbe: [214, 74, 38], fuss: .72,
  gleiten: .05, gewichte: { haengen: 0, suchen: 1, peilen: 1.5, lockern: .4, strecken: .4, bein: .5, rufen: .9, schwanz: 1.4, nicken: 3.5, lauern: 3 },
  vh: { nick: -1.13, schlag: 8.5, schlagAbflug: 9.5, schlagRuettel: 10, bremsschlag: 9, V: 900, V2: 840, R: 900, ruettel: { anteil: .25, dauer: [1.5, 3] },
    flug: { amp: [.6, .85, .6], hand: .05, faecher: [.3, .15, 1.0], kopf: [1.6, -.6, -.05] },
    flugfuss: [[-8.0, 2.4, 1.2], [4.4, -7.2, 2.2]], beinMax: 10.0, bein: { rast: [.8, 4.6, .7, .95, .55], streck: [-5.6, 1.9, -.6, .55, 1.15] },
    rufen: { offen: .2, takt: .24, n: 5, kehle: .15, kn: .05 }, ast: { dick: .6 }, satz: "eisvogel" },
  ansichten: { fkopfs: [0, 0, [12, 13, 0], 13, { flug: 1, nick: -1.13, schlank: 1, fl: 1, fr: 1, hv: 1.6, hh: -.6, fuss: [1, -1].map(q => [-8.6, 10.4, 1.2 * q, 0, .8, 2.6]), bodenlos: true }], beine: [25, 3, [1, 3, 0], 6, {}], seite: [0, 3, [3, 12, 0], 23, {}], links: [180, 3, [3, 12, 0], 23, {}], schraeg: [38, 6, [1, 12, 0], 23, { kd: -.2 }] }
}, kleid);
/* kleinere Federn als bei der Krähe, und der Kopf samt Kehle färbt sich nach der Lage zum Auge */
const { farbe: f0, laenge: l0, abstand: a0 } = art.GF;
art.GF.laenge = (p, n, A) => l0(p, n, A) * .9;
art.GF.farbe = (p, n, A, zz) => {
  const x = (p[0] - A.ort[0]) / KK, y = (p[1] - A.ort[1]) / KK, q = Math.abs(p[2]) / KK;
  const nahe = x > -6.4 && x < 4 && y > -3.9 + .1 * Math.max(0, -x - 1) && y < 4 && !(x < -2.0 && y > .2);
  return nahe ? kopf({ x, y, z: zz(), q }) : f0(p, n, A, zz);
};
/* Schwanzdecken im Maß des kleinen Schwanzes */
/* die Unterschwanzdecken der Krähe stünden am steilen Stummelschwanz ab */
art.GF.reihen = () => [];
/* kurze runde Flügel: offene Lage in der Spannweite stauchen */
const KY = .66, KL = .66;
for (const f of art.fl.FEDERN) { const o = f.o; o.p = [o.p[0], o.p[1] * KY]; o.L *= f.g === 0 || o.p[1] > 19.8 * KY ? KL : .64; f.B *= f.g === 0 ? .92 : f.g === 1 || f.g === 6 ? 1.05 : .9; }
/* angelegt schmaler und kürzer als bei der Krähe */
for (const f of art.fl.FEDERN) for (const s of [f.z]) { s.a[1] = s.a[1] * .8 + .9; s.b[1] = s.b[1] * .8 + .7; }
for (const s of art.fl.SCHULTER) { s.B *= .8; s.a[0] *= .72; s.b[0] *= .72; }
for (const s of art.fl.BUERZEL) { s.B *= .9; s.P = s.P.map(q => q.map((x, k) => k < 2 ? s.P[0][k] + (x - s.P[0][k]) * .6 : x)); }
art.fl.buerzelAr = 10;
const fp = art.fl.p; fp.hand = [fp.hand[0], fp.hand[1] * KY]; fp.knick = fp.knick.map(y => y * KY); fp.hd *= KY; fp.wink = [12 * KY, 25 * KY]; fp.wende = [10 * KY, 22 * KY]; fp.twist = 26 * KY; fp.schulter = [1.2, 2.2, 3.0];
/* Lauf sehr kurz */
Object.assign(art.bein, { knie: .34, sohle: .28, lauf: [.34, .09, .1] });
return { name: "Eisvogel", laenge_cm: 17, spannweite_cm: 25, mcm: 0.6441, ...art, glsl: GLSL };
};
