/* Eichelhäher. Gemeinsames Gerüst in _kraehen.js: rötlich beigebraun, weißlicher schwarz gestrichelter Scheitel, breiter schwarzer Bartstreif, weiße Kehle,
   hellblaue Iris, weißer Bürzel und Unterschwanz, schwarzer Schwanz, blau-schwarz gebändertes Flügelfeld, weißes Feld in den Armschwingen, kurze runde Flügel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const ROSA = [138, 119, 111], RUECK = [117, 110, 107], HELL = [176, 165, 153], WEISS = [236, 232, 226], CREME = [228, 218, 204], SCHW = [30, 28, 31];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .85, breit: .3, heb: .12, ...extra });
/* x, y vom Auge aus im Kopfmaß. Bartstreif: vom Mundwinkel schräg nach hinten unten */
function kopffarbe({ x, y, z, r }) {
  const q = (a, b) => V.mi(a, b, z);
  const bx = 1.1, by = -1.35, ex = -2.3, ey = -2.7, t = Math.max(0, Math.min(1, ((x - bx) * (ex - bx) + (y - by) * (ey - by)) / ((ex - bx) ** 2 + (ey - by) ** 2))), d = Math.hypot(x - bx - t * (ex - bx), y - by - t * (ey - by)) + (r - .5) * .25;
  if (d < .55 + .4 * Math.sin(Math.PI * Math.min(1, t * 1.15))) return feder(q(SCHW, [42, 38, 40]), { franse: .7, breit: .3, heb: .08 });
  /* Scheitel: weißlich, vorn fein, hinten kräftiger gestrichelt, läuft am Hinterkopf ins Weinrotbraun des Nackens aus */
  const scheitel = y + (r - .5) * .7 > .95 - .28 * Math.min(0, x + 1) && x > -5.0;
  if (scheitel) { const h = auf(-1.8, -4.2, x + (r - .5) * 1.6); return feder(V.mi(q(CREME, [212, 198, 184]), q(ROSA, [150, 126, 116]), h), { typ: z < mi(.62, .3, h) ? 1 : 0, mc: V.mi([34, 28, 28], [84, 64, 60], h), w: mi(1.5, 1.9, h), franse: .7, breit: .24, heb: .2 + .5 * auf(-1.0, -3.2, x) }); }
  const kehle = y + (r - .5) * .7 < -1.6 - .42 * Math.max(0, -x - .2) && x > -3.2;
  if (kehle) return feder(q(WEISS, [224, 216, 206]), { franse: .9, breit: .26, kehle: auf(-2.4, -3, y) });
  const gesicht = auf(-2.6, .3, x + (r - .5));
  const c = V.mi(q(ROSA, [140, 115, 107]), HELL, gesicht);
  return feder(c, { franse: .92, breit: .22, typ: gesicht > .5 && z < .25 ? 1 : 0, mc: [110, 86, 78], w: 2.4, kehle: auf(-2.2, -3, y) * .5 });
}
const ruecken = ({ u, z, r }) => u + (r - .5) * .8 < 1.6 ? feder(V.mi(WEISS, CREME, z), { franse: .9, breit: .34 })
  : feder(V.mi(RUECK, V.mi(ROSA, RUECK, .4), z), { franse: .75, breit: .34, randb: .06, rand: [146, 126, 118] });
const unten = ({ u, z, h }) => { let c = V.mi(HELL, ROSA, auf(2.2, 4.6, h)); c = V.mi(c, [137, 113, 106], auf(5.6, 7, u) * .6); c = V.mi(c, WEISS, auf(3.0, 1.6, h)); return feder(V.m(c, .96 + .08 * z), { franse: .85, breit: .32, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi(HELL, ROSA, z * .7), { franse: 1, breit: .22, heb: .2 });
const steiss = ({ z }) => feder(V.mi(WEISS, CREME, z * .6), { franse: .9, breit: .32, heb: .08 });
const buerzel = ({ z }) => feder(V.mi(WEISS, CREME, z * .5), { franse: .45, breit: .32, heb: .06 });
const borste = ({ z }) => feder(V.mi([74, 60, 54], [40, 33, 32], z), { franse: .9, breit: .13, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0085,.0080,.0095),BR=vec3(.220,.165,.145),BLA=vec3(.040,.300,.720),BLH=vec3(.480,.700,.950),BLD=vec3(.004,.014,.070),WS=vec3(.820,.800,.770),SI=vec3(.250,.250,.270),KA=vec3(.150,.030,.010),GB=vec3(.145,.145,.155);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){/* Handschwingen: schwarzbraun, Außenfahne silbrig gesäumt */if(un)c=mix(GB*1.2,GB*.35,smoothstep(.55,1.,y));else{c=mix(SW*1.3,SW*2.4,h1);c=mix(c,SI,step(0.,x)*smoothstep(.45,.8,r)*smoothstep(.15,.3,y)*(1.-smoothstep(.75,.9,y))*step(1.5,i));}}
  else if(g<1.5){if(un)c=mix(GB*1.1,GB*.45,smoothstep(.5,1.,y));else{/* Armschwingen: schwarz, weißes Feld an der Außenfahne */c=SW*1.2;float w=step(.5,i)*(1.-step(8.5,i))*(1.-smoothstep(.83,.87,y));c=mix(c,WS,w);}}
  else if(g>5.5){/* innerste Armschwingen: schwarz, Ansatz kastanienbraun */c=un?GB:mix(mix(KA,BR*.6,smoothstep(9.5,12.,i)*.5),SW*1.2,smoothstep(.38,.55,y+(i<10.5?.3:0.)));}
  else if((g<2.5&&(ar<1.5||(ar<2.5&&i<6.5)||(ar>2.5&&ar<3.5&&i<5.5)||(ar>3.5&&ar<4.5&&i<4.5)))||(g>4.5&&g<5.5)){/* das blaue Feld am Flügelbug: gleichmäßig quer gebändert, Bandbreite bei allen Federlängen gleich */if(un)c=GB*.8;else{float l=g>4.5?5.:ar<1.5?6.8:ar<2.5?8.:ar<3.5?5.9:4.7,f=fract(y*l/1.05),b=smoothstep(.0,.10,f)*(1.-smoothstep(.72,.82,f));c=mix(BLD,mix(BLA,BLH,smoothstep(.35,.65,f)*.6),b);}}
  else if(g<2.5){if(ar>9.5)c=WS*(.92+.1*h1);else if(ar<2.5)c=mix(SW*1.4,BR*.5,smoothstep(8.5,10.,i));else{c=BR*(.82+.3*h1);c=mix(c,BR*1.25,smoothstep(.6,1.,r)*.4);}}
  else if(g<3.5){c=mix(BR*.7,GB,smoothstep(.5,2.5,ar));c*=.85+.3*hs(vec2(z,5.));}
  else if(g<4.5){if(un)c=mix(SW*3.,SW*6.,smoothstep(.3,.9,y));else{c=mix(SW*1.2,SW*2.2,h1);float f=fract(y*11.);c=mix(c,vec3(.035,.050,.085),smoothstep(.3,.45,f)*(1.-smoothstep(.65,.8,f))*(1.-smoothstep(.22,.45,y)));}}
`,
  schaft: [.05, .04, .04], bauch: [.30, .22, .17], lid: [[.045, .028, .024], [.20, .13, .10]], glanz: [1.0, 1.0, 1.05], hornglanz: .24,
  rund: [.30, .30, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const haube = 1.4, REIHEN = 13, LANG = 3.0, HEBT = .56 /* Winkel der hintersten Haubenfedern */;
const G = kraehe({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 2,
  breit: 1.08, kopf: 1.2, kopfmitte: [11.9, 26.8],
  achse: [[-9.6, 11.4, 1.5, 2.1, 2.0], [-7.0, 12.4, 2.9, 3.5, 3.3], [-4.0, 13.5, 4.2, 5.0, 4.6], [-.8, 14.8, 5.2, 6.1, 5.6], [2.4, 16.4, 5.6, 6.6, 6.1], [5.2, 18.6, 5.4, 6.3, 5.9], [7.7, 21.2, 4.8, 5.3, 5.1], [9.8, 23.9, 4.1, 4.3, 4.3]],
  sk: { HALS_A: [5.3, 18.8] }, bug: [7.0, 19.7], flrichtung: [-.935, -.355], schwanzrichtung: [-.968, -.25], auge: .72, iris: [136, 172, 202], pupille: .46, ring: [92, 66, 58], augeextra: { glanz: .8 },
  schnabelform: { lang: 4.7, hoch: 1.34, tief: 1.02, dick: 1.0, first: 2.0, haken: .28 }, horn: [50, 42, 42], spitz: [28, 25, 27], borsten: 1.7,
  flz: .66, hand: .72, spann: 43.7, finger: 5, tief: .98, schwanz: 21.5, schwanzbreit: 1.75, stufe: .16, faecher: 46,
  beinfarbe: [150, 112, 96], fuss: .95, haube: 1.4,
  vh: { schwanzwippen: .9, schlag: 5.0, schlagAbflug: 5.8, bremsschlag: 6.0, flug: { amp: [.62, .80, .50] } } }, kleid);
/* etwas längere Scheitelfedern, darüber die Haube: von Hand gesetzte lange schmale Federn, die nach hinten immer stärker abstehen */
const laenge = G.GF.laenge, reihen = G.GF.reihen;
G.GF = { ...G.GF, laenge: (p, n, A) => laenge(p, n, A) * (1 + (haube - 1) * auf(1.0, 2.0, p[1] - A.ort[1]) * auf(.5, -2.5, p[0] - A.ort[0]) * auf(-7, -5, p[0] - A.ort[0])),
  reihen(feld, normal) {
    const R = [...reihen(feld, normal)], A = G.auge(feld, normal).ort, zuf = i => { const t = Math.sin(i * 127.1 + 3.7) * 43758.5453; return t - Math.floor(t); }; let nr = 0;
    for (let k = 0; k < REIHEN; k++) { const t = k / (REIHEN - 1), nq = 9 - (k % 2); for (let j = 0; j < nq; j++) {
      const z1 = zuf(++nr), z2 = zuf(nr + 500), z3 = zuf(nr + 900), quer = (j / (nq - 1) * 2 - 1) * mi(1.35, 1.75, t); let p = [A[0] + mi(.2, -4.0, t) + (z1 - .5) * .5, A[1] + 5, quer + (z2 - .5) * .25];
      for (let i = 0; i < 12; i++) p = V.p(p, normal(p), -feld(p) * .9);
      const n = normal(p), s = G.GF.strich(p, n, { ort: A }), w = (mi(.20, HEBT, t) + (z3 - .5) * .16) * (1 - .35 * Math.abs(quer) / 1.75), d = V.e(V.p(V.m(s, Math.cos(w)), n, Math.sin(w))), nn = V.e(V.p(V.m(n, Math.cos(w)), s, -Math.sin(w))), dunkel = z2 < .5, h = auf(.55, 1, t + (z1 - .5) * .3);
      R.push([V.p(p, n, -.1), { d, n: nn, L: mi(1.3, LANG, t) * (.85 + .3 * z1), fall: .10, f: feder(V.mi(V.mi(CREME, [212, 198, 184], z3), [152, 130, 120], h * .85), { typ: dunkel ? 1 : 0, mc: V.mi([34, 28, 28], [70, 54, 50], h * .6), w: 1.7, franse: .75, breit: .2, heb: .12 }) }]); } }
    return R; } };
G.fl.buerzelAr = 10;
return { name: "Eichelhäher", laenge_cm: 34, spannweite_cm: 55, mcm: 0.4706, ...G, glsl: GLSL };
};
