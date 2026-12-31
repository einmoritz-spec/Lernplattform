/* Jagdfasan, Hahn und Henne ("w"). Gemeinsames Gerüst in _huehner.js. Hahn: rote nackte Gesichtshaut, blaugrüner Glanzkopf mit Federöhrchen, weißer Halsring,
   kupferroter Rumpf mit dunklen Schuppen, goldene Flanken mit schwarzen Flecken, sehr langer gestufter und gebänderter Schwanz. Henne: sandbraun mit dunklen Flecken, kürzerer Schwanz */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
const W = kleid === "w", BEZUG = W ? 55 : 63;
/* ---------- Hahn ---------- */
const BLAU = [20, 34, 76], PETROL = [10, 66, 66], OLIV = [66, 78, 52], ROT = [172, 26, 22], KUPFER = [128, 48, 20], GOLD = [188, 114, 40], SCHW = [30, 18, 22], CREME = [226, 204, 160];
/* ---------- Henne ---------- */
const SAND = [124, 102, 80], HELL = [164, 144, 118], DUNKEL = [48, 36, 28], ROSTIG = [106, 76, 52];
const nackt = W ? undefined : ({ x, y }) => (Math.hypot((x - .15) / 2.3, (y + .35) / 1.55) < 1 || Math.hypot((x + .55) / 1.25, (y + 1.5) / 1.5) < 1) && x < 1.9 ? 1 : 0;
function kopffarbe({ x, y, z, r, l, q }) {
  if (nackt && nackt({ x, y, q })) return { c: V.mi(ROT, [140, 14, 18], z), typ: 0, franse: 0, breit: .5, heb: .2, kehle: 0 };
  if (W) { const scheitel = y > 1.0 + (r - .5) * 1.4, ohr = Math.hypot(x + 2.2, y + .3) < .9;
    const c = scheitel ? V.mi([104, 84, 64], [60, 46, 34], z) : ohr ? V.mi([128, 100, 72], DUNKEL, z * .5) : V.mi(HELL, [126, 104, 82], auf(-2.6, -.2, y) * .75 + .25 * z);
    return { c, typ: scheitel ? (z > .72 ? 1 : 0) : z > .6 ? (y < -2 ? 3 : 1) : 0, w: scheitel ? .3 : .6, mc: scheitel ? HELL : DUNKEL, franse: .7, breit: .24, heb: .12, kehle: auf(-1.2, -2.4, y) }; }
  const scheitel = auf(.6, 1.7, y + (r - .5) * .6);
  let c = V.mi(PETROL, BLAU, auf(-1.0, -4.0, y + (r - .5) * 1.5)); c = V.mi(c, OLIV, scheitel * .9); c = V.mi(c, [12, 30, 40], auf(.2, 1.6, x) * auf(-.8, -2.2, y) * .7);
  return { c: V.m(c, .85 + .3 * z), rand: V.mi([30, 96, 92], [44, 52, 120], auf(-1.5, -4, y)), randb: z > .55 ? .2 : 0, typ: 0, franse: .5, breit: .3, heb: .1, kehle: auf(-.8, -2, y) };
}
const ruecken = W ? ({ u, z, r }) => u > 6.3 + (r - .5) ? { c: V.mi([124, 100, 82], [102, 80, 66], z), typ: 3, w: 1, mc: DUNKEL, randb: .12, rand: HELL, franse: .5, breit: .32, heb: .1 }
    : { c: V.mi(DUNKEL, ROSTIG, z * z), typ: 0, randb: .2, rand: V.mi(HELL, SAND, .5 + .5 * z), franse: .35, breit: .44, heb: .14 }
  : ({ u, z, r }) => {
    if (u > 5.6 + (r - .5)) return { c: V.mi(KUPFER, [144, 62, 22], z), typ: 0, randb: .2, rand: SCHW, franse: .4, breit: .42, heb: .1 };
    if (u < 2.2 + (r - .5)) return { c: V.mi([136, 92, 54], [120, 112, 88], z), typ: 0, randb: .14, rand: [158, 74, 30], franse: .9, breit: .26, heb: .12 };
    return { c: V.mi([150, 80, 30], [116, 52, 20], z), typ: 1, w: .85, mc: CREME, randb: .22, rand: SCHW, franse: .35, breit: .44, heb: .12 };
  };
function unten({ p, u, v, z, r }) {
  const x = p[0] + (r - .5) * 1.4, y = p[1] + (r - .5) * 1.2;
  if (W) { if (y < 11.5 || v < -.93) return { c: V.mi(HELL, [186, 170, 146], z), typ: 0, franse: .8, breit: .34, heb: .12 };
    const hals = u > 5.8, flanke = v > -.35 - (r - .5) * .3 && x < 9;
    return { c: V.mi(SAND, hals ? [152, 120, 102] : HELL, z), typ: flanke && !hals ? 1 : 3, w: hals ? .55 : flanke ? .7 + .5 * r : z > .5 ? .5 : .2, mc: DUNKEL, randb: flanke ? .16 : 0, rand: HELL, franse: .5, breit: hals ? .3 : .44, heb: .12, kehle: auf(5.6, 6.8, u) }; }
  if (u > 4.8 + (r - .5) && x > 5) return { c: V.mi(KUPFER, [148, 54, 18], z), typ: 3, w: .55, mc: SCHW, randb: .16, rand: [46, 16, 34], franse: .35, breit: .42, heb: .1, kehle: auf(5.8, 7, u) };
  if (y < 11.8 - .12 * x && v < -.45) return { c: V.mi([72, 38, 24], [104, 54, 26], z), typ: 0, franse: .9, breit: .3, heb: .12 };
  if (x > -9 && v > -.55) return { c: V.mi(GOLD, [204, 136, 52], z), typ: 3, w: 1, mc: SCHW, randb: .08, rand: KUPFER, franse: .4, breit: .42, heb: .12 };
  return { c: V.mi([126, 54, 24], [100, 46, 22], z), typ: 0, franse: .7, breit: .36, heb: .1 };
}
const hose = W ? ({ z }) => ({ c: V.mi(HELL, SAND, z), franse: 1, breit: .24, heb: .18, typ: 0 }) : ({ z }) => ({ c: V.mi([92, 56, 34], [132, 92, 56], z), franse: 1, breit: .24, heb: .18, typ: 0 });
const steiss = W ? ({ z }) => ({ c: V.mi(SAND, HELL, z), typ: z > .5 ? 2 : 0, w: 1.6, mc: ROSTIG, franse: .7, breit: .32, heb: .08 }) : ({ z }) => ({ c: V.mi([96, 34, 16], [128, 58, 24], z), typ: 0, franse: .8, breit: .3, heb: .08 });
const buerzel = W ? ({ z }) => ({ c: V.mi(SAND, ROSTIG, z), typ: 2, w: 2, mc: DUNKEL, randb: .1, rand: HELL, franse: .5, breit: .36, heb: .08 }) : ({ z }) => ({ c: V.mi([150, 84, 40], [126, 108, 74], z), typ: z > .6 ? 2 : 0, w: 2, mc: [84, 62, 40], franse: .95, breit: .2, heb: .1 });
/* Flügel und Schwanz, Farben linear */
const SCHWANZGLSL = hahn => `else if(g<4.5){/* Schwanz: ${hahn ? "goldbraun mit schmalen schwarzen Querbinden, Saum rotbraun verschwommen" : "sandbraun, dunkel gebändert und gesprenkelt"} */
    float t=y*vL/${hahn ? "3.4" : "2.6"}-ax*.55+z*.3;float b=band(t,1.,${hahn ? ".30" : ".36"},0.);
    c=${hahn ? "mix(vec3(.33,.23,.095),vec3(.40,.29,.135),hs(vec2(z,2.)))" : "mix(vec3(.24,.155,.078),vec3(.33,.23,.125),welle(x,y,19.,z))"};
    c=mix(c,${hahn ? "vec3(.21,.062,.022)" : "vec3(.20,.09,.040)"},smoothstep(.55,.95,ax/max(.2,pr)));c=mix(c,vec3(.018,.010,.008),b*smoothstep(.98,.6,ax/max(.2,pr))*${hahn ? ".95" : ".85"});if(un)c*=.75;}`;
const GLSL = W ? {
  konst: huhn.HUHN_GLSL + `const vec3 BR=vec3(.105,.070,.042),BD=vec3(.026,.017,.011),HB=vec3(.29,.22,.14),SD=vec3(.18,.135,.088);`,
  muster: `
  if(g<.5){if(un)c=mix(SD,HB,band(y,8.,.3,z)*.7);else{c=mix(BD*1.6,BR*.8,hs(vec2(z,2.)));c=mix(c,HB*.8,band(y,8.,.32,z)*.85);}}
  else if(g<1.5||g>5.5){if(un)c=mix(SD*.7,HB,band(y,6.,.3,z)*.6);else{c=mix(BD*1.4,BR,welle(x,y,7.,z)*.6+.15);c=mix(c,HB,band(y,4.,.18,z)*.8);c=mix(c,HB,smoothstep(.72,.92,kr)*.6);}}
  else if(g<2.5){/* Decken: dunkles Zentrum, heller Saum in wechselnder Breite, feiner heller Schaft */float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));
    c=mix(BD*.8,BD*1.8,h1);c=mix(c,BR,band(y,3.,.18,z)*.6);float kern=max(ax/max(.2,pr)*(.9+.4*h2),smoothstep(.55,.98,y));c=mix(c,HB*(.85+.6*h1),smoothstep(.48+.28*h2,.62+.28*h2,kern));c=mix(c,HB*1.3,strich(ax,y,.05));if(ar<1.5)c=mix(c,SD,.35);}
  else if(g<3.5){c=mix(SD,HB,hs(vec2(z,5.))*.6);c=mix(c,SD*.8,band(y,3.,.3,z));}
  ${SCHWANZGLSL(false)}
  else if(g<5.5){c=mix(BD*1.5,BR,.5*(1.-r));c=mix(c,HB,strich(ax,y,.08));}
`,
  schaft: [.36, .26, .14], bauch: [.45, .36, .24], lid: [[.30, .22, .13], [.50, .40, .26]], glanz: [.6, .55, .48], hornglanz: .6,
  rund: [.40, .45, .60, .50, .80, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8]
} : {
  konst: huhn.HUHN_GLSL + `const vec3 GR=vec3(.23,.19,.15),GB=vec3(.30,.26,.215),BR=vec3(.15,.085,.042),BD=vec3(.045,.024,.014),HB=vec3(.56,.44,.26),KU=vec3(.23,.052,.012),SW=vec3(.014,.008,.012);`,
  muster: `
  if(g<.5){if(un)c=mix(GB,HB,band(y,7.,.3,z)*.5);else{c=mix(BD*1.8,BR,hs(vec2(z,2.)));c=mix(c,GB*1.2,band(y,7.,.32,z)*.85);}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB*.8,HB,band(y,5.,.3,z)*.5);else{c=mix(BR*1.6,BR*2.4,hs(vec2(z,2.)));c=mix(c,HB*.8,band(y,3.,.2,z)*.7);c=mix(c,KU,smoothstep(.55,.9,kr)*.75);}}
  else if(g<2.5){/* Schulter kupfern mit hellem Schaft und schwarzem Saum, Decken warm gelbbraun mit dunklen Schuppen */float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){c=mix(KU*.9,vec3(.28,.11,.025),h1);float v=band(y-ax*ax*.5,2.6,.3,z);c=mix(c,HB*1.1,v*smoothstep(.2,.4,y)*smoothstep(.9,.7,y));c=mix(c,SW,smoothstep(.70,.86,kr)*.85);c=mix(c,HB,strich(ax,y,.09));}
    else{c=mix(vec3(.44,.25,.070),vec3(.58,.37,.125),h1);float s=abs(y-.62-.12*h1+ax*.45);c=mix(c,vec3(.12,.040,.012),smoothstep(.11,.05,s)*smoothstep(.85,.6,ax/max(.2,pr))*.9);c=mix(c,vec3(.26,.085,.020),smoothstep(.70,.90,kr)*.8);c=mix(c,HB*1.25,strich(ax,y,.06)*.75);if(ar<1.5)c=mix(c,KU,.45);}}
  else if(g<3.5){c=mix(GB,HB,hs(vec2(z,5.))*.5);}
  ${SCHWANZGLSL(true)}
  else if(g<5.5){c=mix(BR,GR,.5*(1.-r));c=mix(c,HB,strich(ax,y,.08));}
`,
  schaft: [.30, .22, .12], bauch: [.08, .040, .022], lid: [[.20, .012, .008], [.36, .022, .014]], glanz: [.75, .95, .9], hornglanz: .6,
  rund: [.40, .45, .60, .50, .80, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8]
};
const art = huhn({
  kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: W ? 3 : 2, nackt,
  achse: W ? [[-13.0, 16.3, 1.9, 2.5, 2.3], [-10.0, 16.2, 3.6, 4.8, 3.7], [-6.0, 15.9, 5.6, 7.7, 5.4], [-1.6, 16.0, 6.9, 9.3, 6.4], [3.0, 17.0, 7.2, 9.8, 6.7], [7.2, 19.4, 6.4, 8.9, 5.9], [10.6, 23.0, 4.6, 5.6, 4.4], [12.7, 27.6, 2.8, 3.1, 2.8]]
    : [[-13.0, 16.2, 2.1, 2.8, 2.5], [-10.0, 16.0, 3.9, 5.3, 3.9], [-6.0, 15.7, 5.8, 8.5, 5.7], [-1.6, 15.8, 7.1, 10.3, 6.8], [3.0, 16.9, 7.4, 10.8, 7.1], [7.2, 19.4, 6.6, 9.9, 6.3], [10.6, 23.6, 4.8, 6.2, 4.6], [12.4, 28.8, 2.9, 3.2, 2.9]],
  fuelle: 1.02,
  kopfmitte: W ? [15.3, 32.4] : [14.7, 34.2], kopf: W ? .80 : .84, auge: .72,
  sk: { HUEFTE: [0, 13.0], KNIE: [2.4, 10.2, 2.9], FERSE: [-1.6, 5.6, 2.7], FUSS: [.8, .5, 2.8], HALS_A: [9.0, 23.0], HALS_TA: [.55, .835], HALS_TH: [.3, .954], SCHWANZ: [-12.6, 16.6] },
  kopfplus: W ? [] : [[7.6, 32.0, 2.4, 1.6, 1.45, .75]],
  schnabelform: { lang: 4.5, hoch: 1.3, tief: .9, dick: .95, first: 1.6, haken: .65 },
  horn: W ? [164, 150, 124] : [208, 200, 170], spitz: W ? [112, 100, 84] : [172, 162, 132],
  iris: W ? [112, 68, 34] : [208, 138, 36], pupille: W ? .6 : .44, ring: W ? [196, 178, 144] : [150, 20, 20],
  beinfarbe: [138, 126, 108], lauf: .72, fuss: 1.05,
  bug: [8.4, 22.8], flrichtung: [-.97, -.243], flz: .62,
  schwanzform: "stufen", paare: 9, schwanz: W ? 29 : 42, schwanzbreit: W ? 2.1 : 2.7, buerzellang: W ? 4.2 : 5.6, faecher: 30, schwanzrichtung: W ? [-.998, .06] : [-.985, -.172],
  spann: (W ? 70 : 80) * 27 / BEZUG,
  gleiten: .5, gewichte: W ? { picken: 6, sichern: 2.5, rufen: .4 } : { picken: 4, sichern: 2.5, rufen: 1.5 },
  vh: { schlag: 7.5, schlagAbflug: 8.5, bremsschlag: 7, rufen: W ? { offen: .3, takt: .4, n: 4, kehle: .25 } : { offen: .5, takt: .32, n: 2, kehle: .55 }, schwirr: W ? 0 : 1, gang: { schritt: 6.5, dauer: .36, hub: 2.8, ruck: .75, max: 6 } },
  ansichten: {
    seite: [0, 3, [W ? -13 : -18, 19, 0], W ? 36 : 44, {}], links: [180, 3, [W ? -13 : -18, 19, 0], W ? 36 : 44, {}], schraeg: [38, 6, [-8, 18, 0], 34, { kd: -.2 }], schulter: [-38, 12, [-10, 18, 0], 34, { kd: .9 }], hinten: [-90, 10, [-6, 16, 0], 28, {}], ruecken: [-20, 50, [-10, 18, 0], 32, {}], nah: [0, 3, [1, 22, 0], 21, {}]
  }
}, kleid);
if (W) { let k = 0; const z = () => (++k * .6180339) % 1; for (const f of [...art.fl.SCHULTER, ...art.fl.FEDERN.filter(f => f.g === 2)]) f.B *= .68 + .62 * z(); }
if (!W) {
  /* Federöhrchen: je Seite ein kleines Büschel feiner, gefächerter Federn hinten am Scheitel (Kopfmaß, um Kopfmitte und -größe gesetzt) */
  const KM = [14.7, 34.2], KK = .84, ort = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4), KK * l[2]], r0 = art.GF.reihen;
  art.GF.reihen = (feld, normal) => { const R = r0(feld, normal); let k = 0; const z = () => (++k * .6180339) % 1;
    for (const s of [1, -1]) for (let i = 0; i < 26; i++) { const a = z(), b = z(), c = z(); let p = ort([4.4 + a * 1.2, 35.3 + b * .4, s * (1.5 + c * .4)]); for (let q = 0; q < 6; q++) p = V.p(p, normal(p), -feld(p) * .8);
      const d = V.e([-1, .1 + .75 * z(), s * (.05 + .45 * z())]), n0 = normal(p), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L: (.9 + .9 * z()) * (.7 + .5 * a), fall: 0, f: { c: V.mi([8, 34, 32], [24, 36, 52], c), typ: 0, randb: 0, franse: 1, breit: .12, heb: .05, kehle: 0 } }]); }
    return R; };
  /* weißer Halsring: nach dem Ort der Feder, dort kurz und dicht, so bleibt die Kante glatt; vorn-unten etwas schmaler */
  const ring = p => p[1] + .22 * (p[0] - 13) - 29.2, amHals = p => p[1] > 24 && p[0] > 6;
  const { farbe: f0, laenge: l0, abstand: a0 } = art.GF, nahe = p => amHals(p) ? 1 - auf(1.0, 2.0, Math.abs(ring(p))) : 0;
  art.GF.laenge = (p, n, A) => { const L = l0(p, n, A), k = nahe(p); return mi(L, Math.min(L, .8), k); };
  art.GF.abstand = p => a0(p) * (1 - .25 * nahe(p));
  art.GF.farbe = (p, n, A, zz) => {
    const c = f0(p, n, A, zz); if (!amHals(p)) return c;
    const r = ring(p), z = zz();
    if (Math.abs(r) < .95 && !(p[0] < 11.2 && r < -.2)) return { c: V.mi([232, 230, 224], [250, 248, 242], z), typ: 0, randb: 0, franse: .15, breit: .46, heb: .04, kehle: 0 };
    /* zwischen Ring und Kopf ist der Hals überall blaugrün */
    if (r >= .95 && r < 3.6 && p[1] < 34) return { c: V.m(V.mi(PETROL, BLAU, auf(3.5, 1.2, r)), .85 + .3 * z), rand: [44, 52, 120], randb: z > .55 ? .2 : 0, typ: 0, franse: .4, breit: .32, heb: .06, kehle: 0 };
    return c;
  };
}
return { name: "Jagdfasan", laenge_cm: W ? 66 : 86, spannweite_cm: W ? 70 : 80, bezug_cm: BEZUG, mcm: 0.2028, ...art, glsl: GLSL };
};
