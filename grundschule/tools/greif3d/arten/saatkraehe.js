/* Saatkrähe. Gerüst _kraehen.js: schwarz mit violettem Glanz, der Altvogel mit nackter grauweißer Gesichtshaut um den Schnabelansatz (keine Nasenborsten),
   schlanker, spitzer, fast gerader grauer Schnabel, steile Stirn und hoher Scheitel, lockere Federhosen. Nach Fotos (iNaturalist) */
"use strict";
const { mi, auf, V, klemm, rausch } = require("../rechnen.js"), B = require("../bau.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const S0 = [19, 19, 22], S1 = [29, 29, 34], BLAU = [37, 34, 47], GRAU = [48, 47, 57];
const HAUT = [150, 144, 138], HELL = [122, 118, 113], DUNKEL = [36, 36, 42];
/* x, y vom Auge aus im Kopfmaß, z Zufall */
function kopffarbe({ x, y, z }) {
  const wange = auf(-.6, -1.4, y), scheitel = auf(.8, 1.8, y);
  let c = V.mi(S0, S1, z); c = V.mi(c, BLAU, scheitel * .35 * z); c = V.mi(c, [20, 19, 26], auf(.4, 1.4, x) * auf(.9, .3, Math.abs(y)) * .7);
  return { c, rand: V.mi(GRAU, BLAU, scheitel), randb: 0, typ: 0, franse: .85, breit: .2, heb: .12, kehle: wange };
}
/* Rücken: schuppig, Mitte blau glänzend, Saum fast schwarz */
const ruecken = ({ u, z }) => ({ c: V.m(V.mi(S1, BLAU, (.4 + .6 * z) * mi(1, .35, auf(4.2, 5.6, u))), mi(1.2, 1.05, auf(4.2, 5.6, u))), typ: 0, randb: mi(.22, .12, auf(5.5, 7, u)), rand: [20, 20, 25], franse: mi(.12, .7, auf(5.5, 7, u)), breit: mi(.5, .3, auf(5.5, 7, u)), heb: .2 });
const unten = ({ u, z, v }) => ({ c: V.mi(S0, [35, 34, 43], z), typ: 0, randb: z > .45 ? .14 : 0, rand: V.mi(GRAU, BLAU, auf(4, 6.5, u) * .7), franse: .75, breit: .34, heb: .14, kehle: auf(5.6, 6.6, u) });
const hose = ({ z }) => ({ c: V.mi(S0, [34, 33, 40], z), franse: 1, breit: .24, heb: .5, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi(S0, [40, 41, 48], z), typ: 0, franse: .8, breit: .32, heb: .1, randb: .1, rand: [56, 57, 66] });
const buerzel = ({ z }) => ({ c: V.mi(S1, BLAU, z * .5), typ: 0, randb: .16, rand: [22, 22, 27], franse: .3, breit: .3, heb: .08 });
const borste = ({ z }) => ({ c: V.mi([22, 22, 26], [48, 49, 57], z * z), typ: 0, randb: 0, franse: .9, breit: .13, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0072,.0072,.0093),SB=vec3(.0125,.0126,.0168),BL=vec3(.0175,.0156,.0285),GR=vec3(.046,.046,.056);`,
  muster: `
  if(g<.5){/* Handschwingen: oben schwarz, Außenfahne blau, unten graubraun schimmernd */if(un){c=mix(GR*1.15,SB*1.6,smoothstep(.25,.95,y));c=mix(c,SW*1.6,step(0.,x)*.6);}else{c=mix(SW*1.3,SB*1.3,.4*hs(vec2(z,2.)));c=mix(c,BL*.8,step(0.,x)*.55*smoothstep(.1,.4,y));c=mix(c,SW,smoothstep(.75,1.,y)*.6);}}
  else if(g<1.5||g>5.5){if(un){c=mix(GR*1.1,SB*1.8,smoothstep(.3,1.,y));}else{c=mix(SB*1.1,BL*.85,.25+.5*hs(vec2(z,2.)));c=mix(c,SW*1.1,smoothstep(.72,.98,kr)*.8);}}
  else if(g<2.5){/* Decken: blau glänzende Mitte, schwarzer Saum, so entstehen Schuppen */float h1=hs(vec2(z,3.)),sp=max(r*.99*smoothstep(.40,.80,y),smoothstep(.62,1.,y));c=mix(SB*1.15,BL,.25+.65*h1);if(ar<1.5)c=mix(SB,SW*1.4,r);c=mix(c,BL*1.35,smoothstep(.35,.75,y)*(1.-smoothstep(.70,.86,sp))*.45);c=mix(c,SW*.9,smoothstep(.80,.95,sp)*.9);}
  else if(g<3.5){c=mix(SW*1.5,SB*1.5,hs(vec2(z,5.)));c=mix(c,GR*.8,smoothstep(.75,.95,r)*.25);}
  else if(g<4.5){if(un)c=mix(GR*.8,SB*1.3,smoothstep(.3,1.,y));else{c=mix(SB*1.1,BL*.75,.3+.35*ax);c=mix(c,SW,smoothstep(.85,1.,kr)*.7);}}
  else if(g<5.5)c=un?SB*1.3:mix(SW*1.3,BL*.7,.5*(1.-r));
`,
  schaft: [.05, .05, .06], bauch: [.016, .016, .020], lid: [[.012, .011, .013], [.060, .055, .056]], glanz: [1.0, .95, 1.35], hornglanz: .28,
  rund: [.30, .30, .42, .45, .20, .40], kerbe: [.62, .60, .52, .70, .82], atem: [20, 13]
};
const art = { name: "Saatkrähe", laenge_cm: 45, spannweite_cm: 94, mcm: 0.3556,
  ...kraehe({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 3, borsten: 0, haube: 1.0, fuss: .97,
    schnabelform: { lang: 7.5, hoch: 1.36, tief: 1.05, dick: .88, first: 1.25, haken: .14, kinn: 1.2 },
    schnabelfarbe: (t, hoch) => V.mi(V.mi(V.mi(HELL, [72, 71, 74], auf(.05, .28, t)), DUNKEL, auf(.22, .55, t)), [20, 20, 24], auf(.6, .95, t)), horn: DUNKEL, lippe: [88, 78, 76],
    iris: [50, 36, 30], stufe: .26, ansichten: { kopf: [0, 2, [15.3, 27.8, 0], 8.3, {}], fleck: [82, 2, [15, 28, 0], 2.6, {}] }, schwanz: 19.2, flz: .9 }, kleid),
  glsl: GLSL };
/* steile Stirn, hoher Scheitel: eine Kuppe über dem vorderen Schädel (Kopfmaß, Welt = Kopfmitte + 1.03 * Abstand) */
const W = l => [11.9 + 1.03 * (l[0] - 6.2), 28.6 + 1.03 * (l[1] - 33.4), 0], K = art.K, alt = K.feld;
Object.assign(K, B.feld(p => B.weich(alt(p), B.kugel(p, W([7.45, 34.85]), [2.15, 2.15, 2.1], 0), .9), K.KISTE));
/* nackte Haut: Zügel, Vorderstirn, Kinn. < 0 kahl */
const nackt = p => { const x = 6.2 + (p[0] - 11.9) / 1.03, y = 33.4 + (p[1] - 28.6) / 1.03, z = Math.abs(p[2]) / 1.03;
  const d = Math.hypot((x - 10.0) / 1.45, (y - 32.35) / 1.45) - 1, kinn = Math.hypot((x - 9.0) / 1.25, (y - 31.05) / .85) - 1;
  return x < 7.9 ? 1 : Math.min(d, kinn) + (rausch(p[0] * 2.6, p[1] * 2.6, p[2] * 2.6) - .5) * .55; };
const kahl = art.kahl, farbe = art.GF.farbe;
art.kahl = (p, A) => kahl(p, A) || p[0] > 12.5 && p[1] > 24 && nackt(p) < 0;
art.GF.farbe = (p, n, A, zz) => { const f = farbe(p, n, A, zz); if (!(p[0] > 12.5 && p[1] > 24)) return f; const d = nackt(p); if (d > .55) return f; const c = V.mi(V.m(HAUT, .72), V.m(HAUT, 1.12), klemm(rausch(p[0] * 4, p[1] * 4, p[2] * 4) * 1.6 - .3));
  /* innen nackte Haut, nach außen dunkler, die ersten Federn noch leicht heller: so verläuft der Rand */
  const w = auf(-.5, .25, d), cc = V.mi(c, f.c, w), saum = d > 0 ? auf(.55, 0, d) * zz() * .35 : 0; return d > 0 ? { ...f, c: V.mi(f.c, V.m(HAUT, .6), saum), franse: .9 } : { ...f, c: cc, rand: cc, mc: cc, typ: 0, randb: 0, franse: .5 }; };
/* ohne Borsten sieht man den Schnabelgrund: die Haut dort nicht wegschneiden, sonst klaffen kleine dunkle Löcher */
const innen = art.mund.innen; art.mund.innen = (x, y, z) => x > 16.4 && innen(x, y, z);
/* lockere Hosen: längere Federn an den Schenkeln */
const laenge = art.GF.laenge;
art.GF.laenge = (p, n, A) => { let L = laenge(p, n, A); if (p[0] > 12.5 && p[1] > 24) { const d = nackt(p); if (d < .6) L *= .65; } if (p[1] < K.SK.KNIE[1] + 2.5 && p[1] > K.SK.KNIE[1] - 3 && p[0] > -5 && p[0] < 5) L *= 1 + .55 * auf(1.2, .2, K.bein(p, p[2] < 0 ? -1 : 1)[0]); return L; };
/* dazu hängende Federhosen: Kränze um den Unterschenkel, die unten über die Ferse fallen */
const reihen = art.GF.reihen, KN = K.SK.KNIE, FE = K.SK.FERSE;
art.GF.reihen = (feld, normal) => { const R = reihen(feld, normal); let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (const s of [1, -1]) { const a = [KN[0] - .9, KN[1] + .5, KN[2] * s * .92], b = [FE[0] + .25, FE[1] + .7, FE[2] * s], ax = V.e(V.p(b, a, -1)), qz = V.e(V.p([0, 0, s], ax, -V.k([0, 0, s], ax))), qx = V.x(ax, qz);
    for (let r = 0; r < 8; r++) for (let i = 0; i < 18; i++) { const t = .1 + r * .125, w = 2 * Math.PI * (i + (r % 2) * .5 + .3 * z1()) / 18, raus = V.e(V.p(V.m(qz, Math.cos(w)), qx, Math.sin(w))), rad = mi(1.95, .72, klemm(t)) - .1, p = V.p(V.p(a, V.p(b, a, -1), t), raus, rad), d0 = V.e(V.p(V.p(V.m(ax, .5), [-.1, -.8, 0]), raus, .16 + .12 * z1())), n = V.e(V.p(raus, d0, -V.k(raus, d0)));
      R.push([p, { d: d0, n, L: (1.5 + .9 * z1()) * mi(.85, 1.15, t), fall: .02, f: { c: V.mi([18, 18, 22], [35, 34, 42], z1()), typ: 0, randb: 0, rand: [48, 47, 57], franse: 1, breit: .3, heb: .3, kehle: 0 } }]); } }
  return R; };
return art;
};
