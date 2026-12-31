/* Elster. Gemeinsames Gerüst in _kraehen.js. Schwarz-weiß mit sehr langem gestuftem Schwanz (über die halbe Länge),
   reinweißer Bauch und Schulterfleck, stahlblau glänzende Flügel, grüner Schwanz mit violett-bronzener Spitze,
   Handschwingen innen weiß mit schwarzem Rand, kurze runde Flügel, kräftiger kurzer Schnabel, lange Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const S0 = [17, 17, 21], S1 = [28, 29, 35], BLAU = [30, 40, 62], GRUEN = [24, 44, 48];
const W0 = [240, 243, 247], W1 = [250, 252, 255];
const BEZUG = 35.5, SPANN = 55 * 27 / BEZUG;
function kopffarbe({ y, z }) {
  const scheitel = auf(.6, 1.8, y);
  let c = V.mi(S0, S1, z * .7); c = V.mi(c, GRUEN, scheitel * .35 * z);
  return { c, rand: V.mi([34, 36, 45], BLAU, scheitel), randb: 0, typ: 0, franse: .7, breit: .24, heb: .08, kehle: auf(-.6, -1.4, y) };
}
const ruecken = ({ z }) => ({ c: V.mi(S0, S1, z), typ: 0, randb: .08, rand: [30, 34, 48], franse: .4, breit: .42, heb: .12 });
/* Bauch: weiß mit glatter Grenze zur schwarzen Brust, hinten schwarz */
const unten = ({ u, z, r, v }) => {
  const g = u - .55 * v + (r - .5) * .06, weiss = g > 1.15 && g < 5.3 && v < .55;
  return weiss ? { c: V.mi(W0, W1, z), typ: 0, randb: 0, franse: .25, breit: .46, heb: .12, kehle: 0 }
    : { c: V.mi(S0, S1, z), typ: 0, randb: 0, rand: [40, 42, 52], franse: g >= 5.3 && g < 6.2 ? .1 : .35, breit: g >= 5.3 && g < 6.2 ? .5 : .4, heb: .02, kehle: auf(5.6, 6.6, u) };
};
const hose = ({ z }) => ({ c: V.mi(S0, S1, z), franse: 1, breit: .24, heb: .15, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi(S0, S1, z), typ: 0, franse: .7, breit: .34, heb: .08, randb: 0, rand: [34, 36, 44] });
const buerzel = ({ z }) => ({ c: V.mi(S1, [58, 60, 66], z * z), typ: 0, randb: 0, rand: [22, 22, 27], franse: .4, breit: .32, heb: .06 });
const borste = ({ z }) => ({ c: V.mi([16, 16, 19], [34, 35, 42], z * z), typ: 0, randb: 0, franse: .9, breit: .13, heb: .04 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0055,.0058,.0085),SB=vec3(.010,.012,.018),BL=vec3(.008,.045,.125),BH=vec3(.015,.095,.20),GN=vec3(.006,.078,.052),VI=vec3(.055,.016,.112),BZ=vec3(.052,.042,.020),WS=vec3(.86,.88,.90);`,
  muster: `
  if(g<.5){/* Handschwingen: weißes Feld in beiden Fahnen, schwarze Spitze und schmaler schwarzer Außenrand */
    c=mix(SW*1.2,SB*1.3,hs(vec2(z,2.)));
    float aussen=step(0.,x),weiss=smoothstep(.0,.05,y)*(1.-smoothstep(.75,.79,y))*step(.5,i);
    weiss*=1.-smoothstep(.76,.86,ax)*aussen;
    if(!un&&falt<.5)weiss=0.;
    if(!un)c=mix(c,BL*.8,aussen*(1.-weiss)*.7);
    c=mix(c,WS*(un?.85:1.),weiss);}
  else if(g<1.5||g>5.5){/* Armschwingen stahlblau */if(un)c=mix(SB*1.6,SW*2.,smoothstep(.3,1.,y));else{c=mix(BL,BH,.15+.45*hs(vec2(z,2.)));c=mix(c,SW*1.3,smoothstep(.80,.99,kr)*.85);c=mix(c,SW,step(x,0.)*.75);}}
  else if(g<2.5){
    if(ar>4.5&&ar<5.5&&i>9.5){c=WS*(.95+.08*hs(vec2(z,4.)));}
    else if(ar>3.5&&ar<4.5){c=mix(SB,SW,y);}
    else if(ar>4.5&&ar<5.5){c=mix(SW,SB*1.2,hs(vec2(z,3.)));}
    else{c=mix(SB,BL*.75,(.2+.6*hs(vec2(z,3.)))*step(ar,3.5));c=mix(c,SW*1.2,smoothstep(.72,.98,kr)*.7);if(ar>4.5)c=mix(SW*1.3,SB*1.3,hs(vec2(z,6.)));}}
  else if(g<3.5){c=mix(SW*1.5,SB*1.5,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz: grün, zur Spitze violett-bronze, Ende dunkel */if(un)c=mix(SW*1.4,SB*1.5,smoothstep(.3,1.,y));else{float t=y*(1.-.0162*i*i);c=GN*(.75+.35*ax+.25*smoothstep(.2,.55,t));c=mix(c,BZ,smoothstep(.60,.72,t)*.8);c=mix(c,VI,smoothstep(.70,.84,t));c=mix(c,BL*.5,smoothstep(.89,.95,t));c=mix(c,SW,smoothstep(.945,.985,y));c=mix(c,SW*1.2,smoothstep(.80,.98,kr)*.85);}}
  else if(g<5.5)c=un?SB*1.3:mix(SW*1.3,BL*.5,.5*(1.-r));
`,
  schaft: [.012, .012, .016], bauch: [.016, .016, .020], lid: [[.008, .008, .011], [.022, .023, .030]], glanz: [.75, 1.0, 1.55], hornglanz: .28,
  rund: [.30, .30, .42, .45, .30, .40], kerbe: [.62, .60, .52, .70, .82], atem: [20, 13]
};
const FLUG = { flug: 1, nick: -.47, schlank: 1, fl: 1, fr: 1, al: .12, ar: .12, hl: .10, hr: .10, pl: .06, pr: .06, last: .08, faecher: .42, hv: 1.7, hh: -1.6, fuss: [1, -1].map(q => [-10.3, 15.8, 1.4 * q, 0, .8, 2.6]), bodenlos: true };
const art = kraehe({
  kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 2,
  schwanz: 37.5, stufe: .62, schwanzbreit: 3.0, faecher: 36, schwanzrichtung: [-.993, -.118],
  kopf: .94, auge: .76, iris: [52, 30, 18],
  schnabelform: { lang: 5.2, hoch: 1.75, tief: 1.22, dick: 1.12, first: 2.3, haken: .34 }, borsten: 1.9, horn: [28, 28, 32], spitz: [18, 18, 22],
  spann: SPANN, hand10: [20, 21, 22, 23, 23.8, 24.2, 24, 23, 21, 17], finger: 6, tief: 1.14, flz: .83,
  beinfarbe: [30, 30, 34], fuss: 1.05,
  gleiten: .25, gewichte: { schwanz: 3, rufen: 1.4 },
  vh: { schwanzwippen: 2.6, schlag: 5.2, schlagAbflug: 5.8, bremsschlag: 6.0, rufen: { offen: .34, takt: .2, n: 9, kehle: .22, kn: .04 } },
  ansichten: {
    seite: [0, 3, [-12, 18, 0], 37, {}], links: [180, 3, [-12, 18, 0], 37, {}], schraeg: [38, 6, [-10, 17, 0], 36, { kd: -.2 }], schulter: [-38, 12, [-10, 17, 0], 36, { kd: .9 }],
    hinten: [-90, 10, [-6, 15, 0], 30, {}], ruecken: [-20, 50, [-12, 17, 0], 36, {}],
    unten: [90, -78, [-11, 16, 0], 43, FLUG], oben: [90, 78, [-11, 16, 0], 43, FLUG], flug: [35, -16, [-11, 16, 0], 39, FLUG], flugs: [0, 4, [-11, 16, 0], 39, FLUG], flugv: [90, 2, [0, 18, 0], 30, FLUG], foben: [85, 50, [-9, 16, 0], 39, FLUG]
  }
}, kleid);
/* Schwanz: dachförmig geschichtet, damit er auch von der Seite Höhe hat */
for (const f of art.sw.federn) { f.dach = [f.dach[0] * 2.4, f.dach[1]]; f.hoch = [1.6 - f.k * .72 - (f.s > 0 ? .06 : 0), f.hoch[1]]; }
/* Schulterfleck: eigene dichte Lage kurzer weißer Federn über den Schulterfedern, längliches Feld schräg nach hinten (i ab 10, das Muster färbt sie weiß) */
const { quer, huelle } = Greif3d.huellen(art.fl), NL = 11, NQ = 7, FLECK = [];
for (let n = 0; n < NL; n++) for (let q = 0; q < NQ; q++) {
  const t = (n + (q % 2) * .5) / (NL - .5), u = mi(2.6, 11.6, t), halb = .34 * Math.pow(Math.max(0, Math.sin(Math.PI * mi(.14, .97, t))), .6), a = mi(1.12, .62, t) + (q / (NQ - 1) * 2 - 1) * halb, L = 3.3 - .5 * auf(.6, 1, t);
  FLECK.push(huelle(u, quer(Math.max(0, u), a), .2));
  art.fl.SCHULTER.push({ a: [u - L * .5, quer(Math.max(0, u - L * .5), a + .02)], b: [u + L * .5, quer(u + L * .5, a - .02)], h: 1.12 - .02 * q + .08 * t, B: .95 * (1 - .3 * auf(.75, 1, t)), r: n, i: 10 + q });
}
/* Grenze Brust zu Bauch und Flanke: nach dem Ort der Feder entschieden (ohne die gemischten Halsfedern), dort kurz und dicht, so bleibt die Kante glatt und leicht gebogen */
const lagev = p => { const s = art.K.lage(p), b = (p[0] - s.c[0]) * s.n[0] + (p[1] - s.c[1]) * s.n[1]; return { u: s.u, v: b / (Math.hypot(b, p[2]) || 1) }; };
const kante = v => 4.85 + .55 * auf(-.6, .5, v) * auf(-.6, .5, v);
const rumpfstelle = (p, u) => u > .9 && u < 6.6 && p[1] < art.K.SK.HALS_H[1] - 2.5 && !(p[1] < art.K.SK.KNIE[1] - .5);
const { farbe: f0, laenge: l0, abstand: a0 } = art.GF;
const nahe = p => { const { u, v } = lagev(p); return rumpfstelle(p, u) && v < .6 ? 1 - auf(.25, .9, Math.abs(u - kante(v))) : 0; };
art.GF.laenge = (p, n, A) => { const L = l0(p, n, A), k = nahe(p); return mi(L, Math.min(L, .85), k); };
art.GF.abstand = p => a0(p) * (1 - .3 * nahe(p));
art.GF.farbe = (p, n, A, zz) => {
  const c = f0(p, n, A, zz), { u, v } = lagev(p);
  /* auch die Rumpffedern unter dem Schulterfleck sind weiß: im Flug sinken die Schulterfedern ein, ohne das gäbe es schwarze Sprenkel */
  if (FLECK.some(f => Math.hypot(p[0] - f[0], p[1] - f[1], Math.abs(p[2]) - f[2]) < 1.5)) return { c: V.mi(W0, W1, zz()), typ: 0, randb: 0, franse: .1, breit: .5, heb: .02, kehle: 0 };
  if (!rumpfstelle(p, u) || v >= .55) return c;
  const z = zz(), k = kante(v), glatt = nahe(p) > .3;
  if (u > 1.15 && u < k && !(u < 1.7 && v < -.25)) return { c: V.mi(W0, W1, z), typ: 0, randb: 0, franse: glatt ? 0 : .2, breit: glatt ? .5 : .46, heb: glatt ? .02 : .08, kehle: 0 };
  if (u >= k && u < k + .9) return { c: V.mi(S0, S1, z), typ: 0, randb: 0, franse: 0, breit: .46, heb: 0, kehle: auf(5.6, 6.6, u) };
  return c;
};
art.fl.SCHULTER = art.fl.SCHULTER.filter(s => s.i >= 10);
/* angelegter Flügel schmaler, damit die weiße Flanke frei bleibt */
for (const f of art.fl.FEDERN) if (f.g === 1 || f.g === 2 || f.g === 6 || f.g === 5) for (const q of [f.z.a, f.z.b]) if (q[1] < 0) q[1] *= .62;
/* kurze, runde Flügel: die offene Lage in der Spannweite stauchen (angelegt bleibt alles) */
const KY = .68, KL = .72;
for (const f of art.fl.FEDERN) { const o = f.o; o.p = [o.p[0], o.p[1] * KY]; o.L *= f.g === 0 || o.p[1] > 19.8 * KY ? KL : 1.04; if (f.g === 0) f.B *= 1.18; }
const fp = art.fl.p; fp.hand = [fp.hand[0], fp.hand[1] * KY]; fp.knick = fp.knick.map(y => y * KY); fp.hd *= KY; fp.wink = [12 * KY, 25 * KY]; fp.wende = [10 * KY, 22 * KY]; fp.twist = 26 * KY;
return { name: "Elster", laenge_cm: 46, spannweite_cm: 55, bezug_cm: BEZUG, mcm: 0.3478, ...art, glsl: GLSL };
};
