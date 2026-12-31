/* Wiedehopf. Gerüst aus _kraehen.js: sandrosa mit schlankem Hals, lange angelegte Federhaube mit weißem Feld und schwarzen Spitzen, sehr langer dünner gebogener Schnabel,
   breite runde Flügel und Schultern schwarzweiß gebändert, weißer Bürzel, schwarzer Schwanz mit weißem Band. Stochert am Boden (Satz „wiedehopf“, Gehen über vh.gang). */
"use strict";
const { mi, auf, V, klemm, tafel: linear } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const DY = -.8, KK = .96, KM = [6.6, 21.2 + DY], BEZUG = 28, SPANN = 46 * 27 / BEZUG;
/* sRGB */
const SAND = [204, 164, 140], SAND2 = [214, 176, 154], ORANGE = [214, 152, 106], HELL = [226, 202, 182], ROSA = [192, 154, 138], BRAUN = [176, 138, 116], WEISS = [238, 233, 224], SCHWARZ = [44, 34, 34];
const feder = (c, extra) => ({ c, typ: 0, randb: 0, franse: .65, breit: .3, heb: .08, kehle: 0, ...extra });
const kopffarbe = ({ x, y, z }) => { const kehle = auf(-.5, -1.6, y), scheitel = auf(.4, 1.6, y); return feder(V.mi(V.mi(V.mi(SAND, SAND2, z), ORANGE, scheitel), HELL, kehle), { franse: .75, breit: .23, kehle }); };
const ruecken = ({ z, u }) => feder(V.mi(BRAUN, ROSA, z), { franse: .6, breit: .36 });
const unten = ({ u, z, r, v }) => {
  const h = u + (r - .5) * .6;
  if (h > 3.2) return feder(V.mi(SAND, SAND2, z), { franse: .8, breit: .32 });
  /* Bauch und Flanke heller, hinten weiß mit dunklen Schaftstrichen */
  const c = V.mi(V.mi(WEISS, HELL, z * .5), SAND2, auf(2.0, 3.2, h));
  return h < 2.4 && z > .62 ? feder(c, { typ: 1, mc: [90, 72, 62], w: 1.8, breit: .28 }) : feder(c, { franse: .8, breit: .34 });
};
const hose = ({ z }) => feder(V.mi(HELL, WEISS, z), { franse: 1, breit: .24 });
const steiss = ({ z }) => feder(V.mi(WEISS, [222, 214, 204], z), { franse: .7, breit: .34 });
const buerzel = ({ z }) => feder(V.mi(WEISS, [224, 218, 208], z), { franse: .8, breit: .32 });
const borste = ({ z }) => feder(V.mi(ORANGE, SAND, z), { franse: .9, breit: .14 });
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 SW=${lin(SCHWARZ)},WS=${lin(WEISS)},CR=${lin([232, 220, 200])},SD=${lin([180, 140, 116])},UN=${lin([208, 172, 150])};
  float binde(float U){float s=fract((U-2.2)/5.6),w=fwidth(U/5.6)*.8+.008;return smoothstep(.5-w,.5+w,s)*(1.-smoothstep(.93-w,.93+w,s));}
  /* eine saubere Binde quer über die Feder, a bis b der Federlänge */
  float streif(float y,float a,float b){float w=fwidth(y)*.7+.008;return smoothstep(a-w,a+w,y)*(1.-smoothstep(b-w,b+w,y));}`,
  muster: `
  if(g<.5){/* Handschwingen schwarz mit einem breiten weißen Band */c=SW;float b=smoothstep(.56,.585,y-ax*.05)*(1.-smoothstep(.72,.745,y-ax*.05));c=mix(c,WS,b*step(1.5,i));}
  else if(g<1.5||g>5.5||g>1.5&&g<2.5){
    /* Armschwingen, Decken und Schulterfedern: die Farbe hängt an Federreihe (ar) und Schulterreihe (i-120), nicht am Ort. So bleiben die Binden angelegt glatt */
    /* angelegt: U = Lage längs der Flügelachse, für die Federn in art und i hinterlegt. Die Federn liegen längs der Achse, so laufen die Binden gerade durch */
    float U=ar>50.?mod(ar,100.)-20.+y*(i-300.):i>50.?i-120.+y*vL:-1.;bool zu=falt<.5&&(ar>50.||i>50.);
    if(un){c=g<2.5&&g>1.5?UN:mix(SW,WS,step(.5,fract(y*3.2))*step(y,.85));}
    else if(g>1.5&&g<2.5&&ar>9.5&&ar<11.)c=WS;
    else if(zu){c=mix(SW,mix(WS,CR,smoothstep(13.,6.,U)),binde(U));c=mix(c,SD,1.-smoothstep(3.0,3.3,U));c=mix(c,SW,smoothstep(26.,26.5,U));}
    else c=mix(SW,WS,step(.45,fract(y*3.1-.05))*step(y,.86)*step(.12,y));}
  else if(g<3.5){c=mix(UN,SD,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz schwarz mit weißem Band, außen weiter zur Spitze */float t=y-ax*ax*.05-i*.012,b=smoothstep(.40,.42,t)*(1.-smoothstep(.56,.58,t));c=mix(SW,WS,b);}
  else if(g<5.5){c=SW;}
`,
  schaft: [.06, .04, .03], bauch: [.6, .5, .4], lid: [[.12, .07, .045], [.45, .27, .16]], glanz: [.5, .45, .4], hornglanz: .25,
  rund: [.45, .42, .30, .45, .30, .42], kerbe: [.66, .64, .55, .70, .82], atem: [20, 13]
};
const art = kraehe({
  kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 44,
  achse: [[-8.2, 3.6, 1.1, 1.4, 1.6], [-6.4, 4.8, 2.0, 2.4, 2.5], [-4.2, 6.4, 2.9, 3.4, 3.4], [-1.8, 8.2, 3.8, 4.5, 4.3], [.6, 10.3, 4.2, 5.2, 4.7], [2.8, 12.8, 3.9, 5.0, 4.3], [4.1, 15.8, 3.4, 4.1, 3.6], [5.0, 18.8, 2.8, 3.0, 2.9]].map(a => [a[0], a[1] + DY, a[2], a[3], a[4]]),
  sk: { HUEFTE: [-.2, 7.4 + DY], KNIE: [1.5, 6.0 + DY, 2.2], FERSE: [-.2, 3.0, 1.8], FUSS: [.9, .4, 1.8], HALS_A: [3.0, 13.2 + DY], HALS_TA: [.4, .92], SCHWANZ: [-7.4, 4.6 + DY] },
  schwanzrichtung: [-.80, -.60], schwanz: 17.5, schwanzbreit: 1.9, stufe: .02, faecher: 46,
  kopf: KK, kopfmitte: KM, kopfbreit: .92, auge: .70, augenort: [8.0, 33.4], iris: [52, 30, 20], pupille: .66, ring: [150, 104, 78], ringbreit: .55,
  schnabelform: { x: 9.0, lang: 12.6, hoch: .78, tief: .6, dick: .55, first: 1.5, kinn: 1.2, haken: 3.3 }, borsten: 0, horn: [120, 100, 92], spitz: [34, 30, 32], lippe: [160, 118, 100],
  schnabelfarbe: (t, h, oben) => V.mi(oben ? [112, 96, 92] : [184, 142, 122], [32, 28, 30], oben ? auf(.05, .4, t) : auf(.2, .65, t)),
  bug: [3.2, 13.4 + DY], flrichtung: [-.68, -.73], flz: .66, finger: 5, tief: 1.2, spann: SPANN,
  hand10: [19, 20.5, 22, 23.5, 25, 26, 25.5, 23.5, 20.5, 15],
  beinfarbe: [128, 112, 102], fuss: .8, haube: 3,
  gleiten: .12, gewichte: { haengen: 0, schwanz: 1.4, rufen: 1.2, peilen: 1.5, suchen: 3 },
  vh: { nick: -.80, schlag: 4.2, schlagAbflug: 4.8, bremsschlag: 5.2, V: 620, V2: 580, R: 900, ruettel: { anteil: 0 },
    /* tiefer, ungleichmäßiger Schmetterlingsschlag */
    flug: { hub: [.12, .08, .28], amp: [.7, .95, .6], hand: .12, faecher: [.3, .18, .9], bob: 2.6, kopf: [1.6, -1.0, -.06] },
    flugfuss: [[-7.6, .6, 1.2], [5.0, -7.6, 2.2]], beinMax: 11, bein: { rast: [.9, 5.6, .7, .95, .55], streck: [-6.4, 2.4, -.7, .55, 1.15] },
    rufen: { offen: .12, takt: .34, n: 4, kehle: .6, kn: -.3 }, gang: { schritt: 4.6, dauer: .26, hub: 1.1, ruck: .7, max: 8 }, satz: "wiedehopf",
    /* mit dem langen Schnabel putzt er mit weniger tief gesenktem Kopf, sonst sticht er durch den Leib */
    putz: { brust: { kn: -.8, hv: 2.6, hh: -1.2 }, schulter: { kn: -.3, hv: -.4 }, ruecken: { kd: 2.45, kn: -.1, hv: -1.0 }, fluegel: { kn: -.4, hv: -.4 } } }
}, kleid);
const { laenge: l0, farbe: f0 } = art.GF;
art.GF.laenge = (p, n, A) => l0(p, n, A) * .9;
/* Angelegte Haube: Federreihen von der Stirn an, die den Scheitel nach hinten fortsetzen. Jede Feder wurzelt auf dem Kopf, ihre Spitze liegt auf der Oberlinie der Haube,
   so staffeln sich die schwarzen Spitzen bis zum Ende hinter dem Nacken. Darunter ein helles Band vor dem Schwarz */
const W = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4), KK * (l[2] || 0)];
const r0 = art.GF.reihen;
art.GF.reihen = (feld, normal) => {
  const R = r0(feld, normal), haft = p => { for (let i = 0; i < 8; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const oben = x => linear([[-3.6, 35.6], [-1.8, 36.1], [0, 36.6], [1.6, 37.0], [3.2, 37.2], [5, 37.1], [6.6, 37.0], [8, 36.3]], x);
  for (let i = 0; i < 9; i++) for (let q = -3; q <= 3; q++) {
    const t = klemm((i + (q & 1) * .5) / 8.5), wx = mi(9.0, 4.4, t), wz = q * .46 * mi(.6, 1, auf(0, .4, t));
    const HT = t, a = haft(W([wx, mi(35.4, 36.3, auf(0, .5, t)) - .07 * q * q, wz])), ex = mi(6.6, -3.6, Math.pow(t, 1.2)), e = W([ex, oben(ex) - .16 * q * q * mi(1, .4, t), q * mi(.40, .10, t)]);
    const v = V.p(e, a, -1), L = V.l(v), d = V.e(v), aus = V.e([0, 1, q * .5]), n = V.e(V.p(aus, d, -V.k(aus, d))), c = V.mi(ORANGE, SAND2, ((i + q + 9) % 2) * .3);
    R.push([a, { d, n, L, fall: -.02, f: feder(c, { franse: .08, breit: .3, heb: 0, haube: HT }) }]);
    /* untere Lage, damit die Spitze hinter dem Nacken geschlossen ist */
    if (t > .4 && Math.abs(q) < 3) { const e2 = V.p(e, [0, -(.55 + .5 * (1 - t)) * (1 - .7 * auf(.6, 1, t)), 0]), v2 = V.p(e2, a, -1), d2 = V.e(v2); R.push([a, { d: d2, n: V.e(V.p(aus, d2, -V.k(aus, d2))), L: V.l(v2) * .94, fall: -.02, f: feder(c, { franse: .08, breit: .3, heb: 0, haube: HT }) }]); }
    if (t > .12) { const z = mi(.2, .3, (i % 2)); R.push([V.p(V.p(V.p(a, d, L * (.96 - z)), n, .10), [0, 0, Math.sign(q)], .14), { d, n, L: L * z, fall: -.02, f: feder(SCHWARZ, { franse: .1, breit: .4, heb: 0, haube: HT }) }]);
      if (t > .45 && q % 2 === 0) R.push([V.p(V.p(a, d, L * (.80 - z)), n, .08), { d, n, L: L * .18, fall: -.02, f: feder(WEISS, { franse: .1, breit: .34, heb: 0, haube: HT }) }]); }
  }
  /* seitlich sichtbare Staffel schwarzer Spitzen und die lange Spitze am Ende */
  for (const s of [1, -1]) for (let k = 0; k < 5; k++) {
    const HT = .5 + .1 * k, x0 = 3.6 - 1.5 * k, x1 = x0 - 1.9 - .15 * k, y = mi(35.9, 35.55, k / 4) + (k % 2) * .25, z = s * mi(1.75, .34, k / 4);
    const a = W([x0, y + .15, z]), v = V.p(W([x1, y - .1, z * .8]), a, -1), L = V.l(v), d = V.e(v), n = V.e(V.p([0, .35, s], d, -V.k([0, .35, s], d)));
    R.push([a, { d, n, L, fall: -.02, f: feder(ORANGE, { franse: .08, breit: .26, heb: 0, haube: HT }) }]);
    R.push([V.p(V.p(a, d, L * .50), n, .07), { d, n, L: L * .18, fall: -.02, f: feder(WEISS, { franse: .08, breit: .4, heb: 0, haube: HT }) }]);
    R.push([V.p(V.p(a, d, L * .66), n, .10), { d, n, L: L * .40, fall: -.02, f: feder(SCHWARZ, { franse: .08, breit: .34, heb: 0, haube: HT }) }]);
  }
  return R;
};
/* die Haube gehört ganz zum Schädel, auch ihre Spitzen in der Luft */
const kn0 = art.K.knochen;
art.K.knochen = (p, seite) => p[1] > KM[1] + .9 && p[0] < KM[0] + 1 && p[0] > KM[0] - 11 ? [6, 7, 0] : kn0(p, seite);
/* breite runde Flügel: offene Lage auf die halbe Spannweite gestaucht */
const KY = .8, KL = .82;
for (const f of art.fl.FEDERN) { const o = f.o; o.p = [o.p[0], o.p[1] * KY]; o.L *= f.g === 0 || o.p[1] > 19.8 * KY ? KL : .95; if (f.g === 0) f.B *= 1.15; }
const fp = art.fl.p; fp.hand = [fp.hand[0], fp.hand[1] * KY]; fp.knick = fp.knick.map(y => y * KY); fp.hd *= KY; fp.wink = [12 * KY, 25 * KY]; fp.wende = [10 * KY, 22 * KY]; fp.twist = 26 * KY;
/* Lage längs der Flügelachse für die Binden: bei Schwingen und Decken in art (Anfang) und i (Länge), bei Schulterfedern in i */
for (const f of art.fl.FEDERN) if (f.g === 1 || f.g === 2 || f.g === 6) { f.art = ((f.art || 0) + 1) * 100 + 20 + f.z.a[0]; f.i = 300 + f.z.b[0] - f.z.a[0]; f.B *= 1.1; }
for (const s of art.fl.SCHULTER) { s.i = 120 + s.a[0]; s.B *= .95; }
Object.assign(art.bein, { knie: .34, lauf: [.34, .09, .1] });
return { name: "Wiedehopf", laenge_cm: 28, spannweite_cm: 46, mcm: 0.59, ...art, haube: { von: W([9.0, 35.4]).slice(0, 2), bis: W([4.4, 36.3]).slice(0, 2), winkel: [2.35, .55] }, glsl: GLSL };
};
