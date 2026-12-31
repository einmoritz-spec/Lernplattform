/* Kuckuck (Männchen). Gerüst aus _kraehen.js: falkenartig schlank und fast waagerecht, langer gestufter Schwanz mit weißen Tupfen und Spitzen,
   lange spitze Flügel, die angelegt unter den Schwanz hängen. Schiefergrau, Bauch weiß mit feinen dunklen Querbändern,
   gelbes Auge mit gelbem Lidring, gelbe Schnabelbasis und kurze gelbe Füße. Ruft mit gesenktem Kopf und hängenden Flügeln (Satz „kuckuck“). */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const DY = -1.9, KK = .94, KM = [10.0, 18.6 + DY], BEZUG = 33, SPANN = 58 * 27 / BEZUG;
/* sRGB */
const GRAU = [124, 127, 133], HELL = [152, 155, 160], DUNKEL = [95, 98, 105], WEISS = [232, 231, 226], BINDE = [68, 69, 75], SCHWARZ = [40, 41, 46];
const feder = (c, extra) => ({ c, typ: 0, randb: 0, franse: .55, breit: .32, heb: .06, kehle: 0, ...extra });
/* Querbänder in gleichem Abstand über alle Federn hinweg: Lage der Federwurzel längs der Körperachse, P Abstand der Bänder */
const bande = (p, L, extra) => { const P = 1.7, w = L / P, f = .55 * w - (p[0] * .81 + p[1] * .59) / P; return { ...feder(V.mi(WEISS, [220, 221, 222], extra.z), { franse: .35, breit: .42, heb: .04 }), typ: 2 + (f - Math.floor(f) - .5) * .8, mc: BINDE, w }; };
const kopffarbe = ({ x, y, z }) => { const kehle = auf(-.6, -1.6, y); return feder(V.mi(V.mi(GRAU, DUNKEL, z * .25), HELL, kehle), { franse: .7, breit: .24, kehle }); };
const ruecken = ({ z, u }) => feder(V.mi(DUNKEL, GRAU, .2 + .7 * z), { franse: .35, breit: .4, randb: .1, rand: HELL });
const unten = ({ p, u, z, r, v, L }) => u + (r - .5) * .25 > 5.65 - .5 * auf(-.2, .4, v) ? feder(V.mi(HELL, GRAU, z * .4), { franse: .7, breit: .34 }) : bande(p, L, { z });
const hose = ({ z }) => ({ ...feder(V.mi(WEISS, [214, 214, 214], z), { franse: .9, breit: .24 }), typ: 2.2, mc: BINDE, w: 1.2 });
const steiss = ({ z }) => ({ ...feder(WEISS, { franse: .7, breit: .34 }), typ: 2 + (z - .5) * .8, mc: BINDE, w: 2.2 });
const buerzel = ({ z }) => feder(V.mi(GRAU, DUNKEL, z * .6), { franse: .5 });
const borste = ({ z }) => feder(V.mi(DUNKEL, BINDE, z), { franse: .9, breit: .13, heb: .04 });
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 SW=${lin([44, 44, 49])},DK=${lin([79, 81, 87])},GR=${lin([113, 115, 121])},WS=${lin([232, 231, 226])},UN=${lin([136, 138, 142])};`,
  muster: `
  if(g<.5){/* Handschwingen dunkel, Innenfahne und Unterseite hell gebändert */float b=step(.55,fract(y*7.))*step(y,.8);if(un){c=mix(UN*.8,WS*.75,b);c=mix(c,SW*1.6,smoothstep(.72,.95,y));}else{c=mix(SW,DK*.8,step(0.,x)*(1.-y));c=mix(c,WS*.6,b*step(x,0.)*smoothstep(.35,.8,r)*.6);}}
  else if(g<1.5||g>5.5){if(un){c=mix(UN*.8,WS*.7,step(.55,fract(y*5.))*step(y,.75));c=mix(c,DK,smoothstep(.7,.95,y));}else{c=mix(DK*.85,GR*.85,.2+.6*hs(vec2(z,2.)));c=mix(c,SW,smoothstep(.8,1.,kr)*.5);}}
  else if(g<2.5){c=mix(DK,GR,.25+.65*hs(vec2(z,3.)));if(ar<1.5)c=DK*.8;c=mix(c,GR*1.25,smoothstep(.85,1.,kr)*.35);}
  else if(g<3.5){c=mix(WS*.85,SW*2.,step(.55,fract(y*3.+z*.2)));}
  else if(g<4.5){/* Schwanz: schwarzgrau, weiße Tupfen am Schaft, weiße Spitze */c=mix(DK*.8,SW*.8,smoothstep(.1,.6,y));
    float tupf=smoothstep(.09,.04,abs(fract(y*5.+z*.3+step(0.,x)*.25)-.5)*.4+ax*.25)*step(.2,y)*step(y,.86);if(!un)tupf*=step(.0,y);
    c=mix(c,WS*.9,tupf);c=mix(c,WS,smoothstep(.935,.955,y));}
  else if(g<5.5)c=un?UN*.7:mix(DK,GR*.8,hs(vec2(z,9.)));
`,
  schaft: [.03, .032, .04], bauch: [.45, .45, .44], lid: [[.55, .31, .02], [.72, .46, .04]], glanz: [.55, .6, .66], hornglanz: .3,
  rund: [.34, .36, .46, .45, .48, .42], kerbe: [.66, .64, .55, .70, .82], atem: [20, 13]
};
const art = kraehe({
  kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 43,
  achse: [[-11.2, 2.4, 1.2, 1.5, 1.7], [-8.8, 3.5, 2.2, 2.5, 2.6], [-6.0, 5.0, 3.1, 3.5, 3.5], [-3.0, 6.8, 3.9, 4.6, 4.4], [0, 8.9, 4.5, 5.4, 5.0], [3.0, 11.2, 4.5, 5.6, 4.9], [5.6, 13.6, 4.2, 5.1, 4.5], [7.8, 16.2, 3.5, 4.0, 3.8]].map(a => [a[0], a[1] + DY, a[2], a[3], a[4]]),
  sk: { HUEFTE: [-.2, 5.0], KNIE: [1.5, 4.6, 2.4], FERSE: [.7, 3.0, 2.0], FUSS: [1.0, .4, 2.0], HALS_A: [3.2, 9.5], HALS_TA: [.75, .66], SCHWANZ: [-9.4, 2.2] },
  schwanzrichtung: [-.945, -.327], schwanz: 24, schwanzbreit: 2.3, stufe: .34, faecher: 40,
  kopf: KK, kopfmitte: KM, kopfbreit: .94, auge: .82, augenort: [8.05, 33.5], iris: [226, 152, 22], pupille: .48, ring: [222, 170, 30], ringaussen: [232, 186, 48], ringbreit: 1.15,
  schnabelform: { x: 9.2, lang: 5.0, hoch: 1.05, tief: .85, dick: .82, first: 1.9, kinn: 1.2, haken: .55 }, borsten: .7, lippe: [176, 120, 30], rachen: [196, 92, 40], zunge: [204, 120, 70], horn: [120, 100, 50], spitz: [34, 34, 38],
  schnabelfarbe: (t, h, oben) => V.mi(oben ? [150, 124, 52] : [212, 164, 44], [36, 36, 40], oben ? auf(.08, .55, t + .25 * (h - .5)) : auf(.4, .8, t)),
  bug: [4.6, 11.6], flrichtung: [-.85, -.53], flz: .63, finger: 0, tief: .84, spann: SPANN,
  hand10: [16, 17.5, 19.5, 22, 25, 28, 31, 33, 31, 22],
  beinfarbe: [222, 164, 34], fuss: .85,
  gleiten: .35, gewichte: { haengen: 0, lockern: 1.6, schwanz: 1.6, peilen: 2, suchen: 2 },
  vh: { nick: -.62, schlag: 4.6, schlagAbflug: 5.2, bremsschlag: 5.6, V: 760, V2: 700, R: 1000, ruettel: { anteil: 0 },
    flug: { hub: [.0, -.06, .22], amp: [.34, .42, .4], hand: .02, faecher: [.35, .2, .9], kopf: [2.0, -.9, -.05] },
    flugfuss: [[-9.5, 1.0, 1.2], [5.5, -7.4, 2.4]], beinMax: 10.5, bein: { rast: [.9, 5.2, .7, .95, .55], streck: [-6.5, 2.2, -.7, .55, 1.15] },
    rufen: { offen: .17, takt: 1.15, n: 5, kehle: .55, kn: -.24 }, satz: "kuckuck" },
  ansichten: { seite: [0, 3, [-8, 12, 0], 33, {}], links: [180, 3, [-8, 12, 0], 33, {}], schraeg: [38, 6, [-7, 11, 0], 33, { kd: -.2 }], schulter: [-38, 12, [-7, 11, 0], 33, { kd: .9 }] }
}, kleid);
const { laenge: l0, abstand: a0 } = art.GF;
art.GF.laenge = (p, n, A) => l0(p, n, A) * .92;
/* schmale spitze Falkenflügel: Hand in der Tiefe schlank, äußere Schwingen schmal */
for (const f of art.fl.FEDERN) if (f.g === 0) f.B *= .9;
for (const s of art.fl.SCHULTER) { s.B *= .85; }
/* angelegter Flügel etwas höher, damit die gebänderte Flanke darunter zu sehen ist */
for (const f of art.fl.FEDERN) if (f.g === 1 || f.g === 2 || f.g === 6 || f.g === 5) for (const q of [f.z.a, f.z.b]) if (q[1] < 0) q[1] *= .45;
/* Hand wie beim Falken: nach außen länger werdend bis zur vorletzten Schwinge, wenig gespreizt */
for (const f of art.fl.FEDERN) if (f.g === 0) { f.o.L = [13.6, 14.4, 15.8, 17.8, 20.6, 24, 28, 32.5, 35.5, 27][f.i]; f.o.w = [8, 16, 24, 32, 40, 47, 54, 60, 65, 71][f.i]; f.B = [1.8, 1.9, 2.0, 2.1, 2.2, 2.25, 2.2, 2.0, 1.65, 1.15][f.i]; f.finger = 0; f.weit = 1.4; }
const KY = .84, KL = .85;
for (const s of art.fl.BUERZEL) s.B *= 1.3;
for (const f of art.fl.FEDERN) { const o = f.o; o.p = [o.p[0], o.p[1] * KY]; o.L *= f.g === 0 || o.p[1] > 19.8 * KY ? KL : .86; }
const fp = art.fl.p; fp.hand = [fp.hand[0], fp.hand[1] * KY]; fp.knick = fp.knick.map(y => y * KY); fp.hd *= KY; fp.wink = [14 * KY, 28 * KY]; fp.wende = [10 * KY, 22 * KY]; fp.twist = 26 * KY;
/* Schwanz dachförmig geschichtet, damit er von der Seite Höhe hat und die Tupfen der äußeren Federn zu sehen sind */
for (const f of art.sw.federn) { f.dach = [f.dach[0] * 2.6, f.dach[1]]; f.hoch = [1.3 - f.k * .66 - (f.s > 0 ? .05 : 0), f.hoch[1]]; }
/* Unterschwanzdecken (die ersten 49 Federn der Reihen) kürzer und an den Schwanz angelegt, sonst hängen sie als Büschel darunter */
{ const r0 = art.GF.reihen, T = V.e([-.945, -.327, 0]), O = [-T[1], T[0], 0];
  art.GF.reihen = (feld, normal) => r0(feld, normal).map(([p, e], i) => i < 49 ? [V.p(p, O, -.45), { ...e, d: V.e(V.p(e.d, O, -V.k(e.d, O) - .06)), L: e.L * .72 }] : [p, e]); }
/* sehr kurzer Lauf */
Object.assign(art.bein, { knie: .34, lauf: [.36, .09, .1], zehen: [[.3, 2.6], [-.3, 2.6]] });
return { name: "Kuckuck", laenge_cm: 33, spannweite_cm: 58, mcm: 0.4859, ...art, glsl: GLSL };
};
