/* Eisvogel. Gerüst aus _kraehen.js: gedrungener, aufrechter Rumpf, riesiger Kopf, langer gerader Dolchschnabel, winzige rote Füße, Stummelschwanz.
   Leuchtend türkiser Rücken- und Bürzelstreif, Scheitel und Flügel blaugrün mit hellblauen Fleckchen, orange Unterseite und Ohrfleck, weißer Halsfleck und Kehle.
   "w": Unterschnabel orangerot. */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const W = kleid === "w", KK = 1.58, DY = -2.5, KM = [4.6, 17.2 + DY], BEZUG = 17, SPANN = 25 * 27 / BEZUG;
/* sRGB */
const DUNKEL = [12, 62, 92], BLAU = [8, 100, 140], HELL = [80, 196, 222], TUERKIS = [0, 172, 214], TUERKIS2 = [60, 206, 232], ORANGE = [196, 92, 28], ORANGE2 = [222, 116, 40], WEISS = [236, 228, 208], WEISS2 = [248, 242, 228], SCHWARZ = [18, 24, 32];
const feder = (c, extra) => ({ c, typ: 0, randb: 0, franse: .6, breit: .3, heb: .08, kehle: 0, ...extra });
/* Kopf, x und y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopf({ x, y, z, q }) {
  const d = (ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };
  const kurz = { franse: .35, breit: .3, heb: .03 };
  /* Zügelfleck orange über dem dunklen Zügel, Ohrfleck orange, dahinter der weiße Halsfleck */
  if (d(.95, .22, 1.7, .2) < .32) return feder(ORANGE2, kurz);
  if (x > .2 && x < 2.2 && y > -.45 && y < .12 - .05 * x) return feder(SCHWARZ, kurz);
  if (d(-.85, -.12, -1.9, -.22) < .52) return feder(V.mi(ORANGE, ORANGE2, z), kurz);
  if (d(-2.75, -.18, -3.75, -.05) < .52) return feder(V.mi(WEISS, WEISS2, z), { ...kurz, franse: .15 });
  /* Bartstreif blau, vom Schnabelwinkel schräg nach hinten unten */
  const bart = Math.min(d(2.0, -.62, -.1, -.95), d(-.1, -.95, -2.1, -1.25), d(-2.1, -1.25, -3.8, -1.9));
  if (bart < .5) return feder(V.mi(BLAU, DUNKEL, z * .5), { ...kurz, rand: HELL, randb: z > .55 ? .25 : 0 });
  if (y < -.95 && x > -1.9 + .5 * (-1.4 - y) && y > -3.4) return feder(V.mi(WEISS, WEISS2, z), { ...kurz, franse: .2 });
  if (y < -1.3) return feder(V.mi(ORANGE, ORANGE2, z), { franse: .5 });
  /* Scheitel und Nacken: dunkel mit hellblauen Querfleckchen */
  const fleck = Math.sin(x * 5.2 + Math.sin(q * 4) * .9 + y * 1.6) > .35 && z > .25;
  return feder(V.mi(DUNKEL, BLAU, z * .45), { rand: V.mi(HELL, TUERKIS2, z), randb: fleck ? .34 : 0, franse: .45, breit: .28, heb: .05 });
}
const ruecken = ({ p, u, z }) => { const mitte = auf(2.3, 1.5, Math.abs(p[2]) + (z - .5) * .5) * auf(6.6, 5.6, u); return mitte > .5 ? feder(V.mi(TUERKIS, TUERKIS2, z), { franse: .9, breit: .26, heb: .1 }) : feder(V.mi(DUNKEL, BLAU, .3 + .7 * z), { franse: .5, rand: HELL, randb: z > .8 ? .2 : 0 }); };
const unten = ({ z, h }) => feder(V.mi(ORANGE, ORANGE2, z * .9 + (h - 3) * .03), { franse: .75, breit: .34, heb: .1 });
const hose = ({ z }) => feder(V.mi(ORANGE, ORANGE2, z), { franse: 1, breit: .24, heb: .1 });
const steiss = ({ z }) => feder(V.mi(ORANGE, ORANGE2, z), { franse: .7, breit: .34 });
const buerzel = ({ z }) => feder(V.mi(TUERKIS, TUERKIS2, z), { franse: .8, breit: .3 });
const borste = ({ z }) => feder(V.mi(SCHWARZ, DUNKEL, z), { franse: .9, breit: .13, heb: .04 });
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 SW=${lin([20, 34, 46])},DK=${lin([14, 78, 108])},BL=${lin([10, 112, 150])},HE=${lin([90, 205, 228])},TK=${lin([0, 178, 220])},OR=${lin([206, 104, 36])},GB=${lin([120, 104, 94])};`,
  muster: `
  if(g<.5){/* Handschwingen: schwarzbraun, Außenfahne blaugrün */if(un)c=mix(GB,SW*1.6,smoothstep(.7,1.,y));else{c=mix(SW,BL*.8,step(0.,x)*(1.-smoothstep(.55,.9,y)));}}
  else if(g<1.5||g>5.5){if(un)c=GB*.9;else{c=mix(DK*.8,BL,.2+.6*step(0.,x));c=mix(c,SW,smoothstep(.82,1.,kr)*.6);}}
  else if(g<2.5){if(ar>9.5)c=mix(TK,HE,hs(vec2(z,7.))*.5);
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
  achse: [[-7.6, 4.6, 1.2, 1.6, 1.9], [-6.0, 5.7, 2.4, 3.3, 3.3], [-4.2, 7.0, 3.6, 5.4, 5.0], [-2.4, 8.3, 4.6, 7.4, 6.2], [-.6, 9.6, 5.2, 8.6, 6.8], [.9, 11.0, 5.3, 8.6, 6.8], [2.2, 12.6, 5.2, 7.5, 6.3], [3.2, 14.4, 4.9, 5.6, 5.5]].map(a => [a[0], a[1] + DY, a[2], a[3], a[4]]),
  sk: { HUEFTE: [-.4, 5.0], KNIE: [1.2, 4.2, 2.6], FERSE: [.9, 2.2, 2.2], FUSS: [1.8, .4, 2.2], HALS_A: [1.4, 9.1], HALS_TA: [.55, .83], SCHWANZ: [-6.6, 2.7] },
  schwanzrichtung: [-.74, -.67], schwanz: 7.8, schwanzbreit: 1.5, stufe: .07, faecher: 40,
  kopf: KK, kopfmitte: KM, auge: 1.08, augenort: [7.95, 33.4], iris: [44, 24, 16], pupille: .66, ring: [26, 24, 28], ringbreit: .6,
  schnabelform: { x: 9.3, lang: 7.9, hoch: 1.1, tief: .92, dick: .74, first: 1.2, kinn: 1.1, haken: 0 }, borsten: 0, horn: [34, 34, 40], spitz: [16, 16, 20], lippe: [40, 30, 32],
  schnabelfarbe: (t, h, oben) => !oben && W ? V.mi([214, 92, 44], [120, 50, 32], auf(.75, 1, t)) : V.mi([46, 40, 42], [18, 18, 22], auf(0, .4, t)),
  bug: [2.2, 10.1], flrichtung: [-.66, -.75], flz: .44, hand: 1, finger: 0, tief: 1.0, spann: SPANN,
  hand10: [15, 16.5, 18, 20, 22.5, 25, 27, 27.5, 26, 22],
  beinfarbe: [214, 74, 38], fuss: .72,
  gleiten: .05, gewichte: { haengen: 0, suchen: 1, peilen: 1.5, lockern: .4, strecken: .4, bein: .5, rufen: .9, schwanz: 1.4, nicken: 3.5, lauern: 3 },
  vh: { nick: -.72, schlag: 8.5, schlagAbflug: 9.5, schlagRuettel: 10, bremsschlag: 9, V: 900, V2: 840, R: 900, ruettel: { anteil: .25, dauer: [1.5, 3] },
    flug: { amp: [.6, .85, .6], hand: .05, faecher: [.3, .15, 1.0], kopf: [1.6, -.6, -.05] },
    flugfuss: [[-7.0, .4, 1.2], [4.4, -6.4, 2.2]], beinMax: 9.0, bein: { rast: [.8, 4.6, .7, .95, .55], streck: [-5.6, 1.9, -.6, .55, 1.15] },
    rufen: { offen: .2, takt: .24, n: 5, kehle: .15, kn: .05 }, ast: { dick: .6 }, satz: "eisvogel" },
  ansichten: { fkopfs: [0, 0, [8, 14, 0], 12, { flug: 1, nick: -.72, schlank: 1, fl: 1, fr: 1, hv: 1.6, hh: -.6, fuss: [1, -1].map(q => [-7.4, 6.2, 1.2 * q, 0, .8, 2.6]), bodenlos: true }], beine: [25, 3, [1, 3, 0], 6, {}] }
}, kleid);
/* kleinere Federn als bei der Krähe, und der Kopf samt Kehle färbt sich nach der Lage zum Auge */
const { farbe: f0, laenge: l0, abstand: a0 } = art.GF;
art.GF.laenge = (p, n, A) => l0(p, n, A) * .9;
art.GF.farbe = (p, n, A, zz) => {
  const x = (p[0] - A.ort[0]) / KK, y = (p[1] - A.ort[1]) / KK, q = Math.abs(p[2]) / KK;
  const nahe = x > -4.4 && x < 4 && y > -3.3 + .3 * Math.max(0, -x - 1) && y < 4 && !(x < -1.5 && y > .9);
  return nahe ? kopf({ x, y, z: zz(), q }) : f0(p, n, A, zz);
};
/* Schwanzdecken im Maß des kleinen Schwanzes */
const r0 = art.GF.reihen; art.GF.reihen = (feld, normal) => r0(feld, normal).filter((e, i) => i >= 21).map(([q, o]) => [q, { ...o, L: o.L * .48 }]);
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
