/* Stockente. Vorbild der Schwimmvögel, gemeinsames Gerüst in _schwimmer.js. Erpel: flaschengrüner Kopf, schmaler weißer Halsring (im Nacken offen), kastanienbraune Brust, silbergraue Flanken mit feiner Wellung,
   braungraue Schulterfedern mit dunklem Band, blauer Spiegel zwischen weißen Binden, schwarzes Heck mit weißem Schwanz und Erpellocken, gelber Schnabel, orangerote Füße.
   Kleider: "" Erpel, "w" Weibchen, "schlicht" Erpel im Schlichtkleid (wie Weibchen, grauer im Gesicht, Schnabel gelblich) */
"use strict";
const { mi, auf, V, klemm } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
/* ---------- Erpel ---------- */
const GRUEN = [14, 66, 44], GRUEND = [8, 34, 28], BLAU = [22, 48, 84], KAST = [72, 40, 31], SILBER = [178, 172, 164];
function farbeE({ teil, p, x, y, u, v, z, r, l, zz }) {
  if (teil === "kopf" || teil === "hals") {
    /* Halsring in Höhe über dem Boden, schräg: vorn tiefer */
    const h = p[1] - .30 * (p[0] - 13) + (z - .5) * .15, ring = 23.6;
    if (h > ring + .75) { let c = V.mi(GRUEND, GRUEN, .35 + .65 * z); c = V.mi(c, BLAU, auf(-1.5, -4, y) * .35 * r + auf(1.2, 2.4, y) * .35 * z); c = V.mi(c, [14, 26, 24], auf(.6, 1.6, x) * auf(1.4, .4, Math.abs(y)) * .7); return { c, rand: V.mi([26, 104, 64], [26, 78, 84], r), randb: z > .35 ? .20 : 0, typ: 0, franse: .75, breit: .24, heb: .1, kehle: auf(-1.2, -2.2, y) }; }
    if (h > ring - .15 && !(v > .62)) return { c: [232, 230, 224], typ: 0, franse: .5, breit: .34, heb: .08, fall: 0 };
  }
  const brust = auf(4.95, 5.2, u + (r - .5) * .35 - .22 * v);
  if (brust > .5) { const c = V.mi(V.mi(KAST, [52, 30, 25], z * .8), [90, 53, 39], r * .4); return { c, rand: [104, 68, 52], randb: z > .5 ? .10 : 0, typ: 0, franse: .5, breit: .42, heb: .12 }; }
  if (teil === "steiss" || teil === "buerzel" || u < 1.15) return { c: V.mi([20, 22, 24], [32, 38, 40], z), typ: 0, rand: [42, 58, 58], randb: z > .6 ? .12 : 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi([118, 108, 100], [92, 82, 74], z * .7 + .3 * auf(3.4, 2, u)), rand: [138, 128, 118], randb: .10, typ: 2, mc: [84, 74, 66], w: 5, franse: .35, breit: .42, heb: .1 };
  if (teil === "hose") return { c: V.mi([168, 162, 154], [140, 130, 122], z), franse: .7, breit: .34, heb: .16, typ: 0 };
  const weiss = auf(1.5, 1.2, u) * auf(-.7, -.2, v); /* weißer Fleck vor dem schwarzen Heck */
  return { c: V.mi(V.mi(SILBER, [196, 190, 182], z), [224, 221, 214], weiss), typ: 2, mc: V.mi([163, 157, 149], [212, 208, 202], weiss), w: 6, franse: .65, breit: .40, heb: .05 };
}
/* ---------- Weibchen und Schlichtkleid ---------- */
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const DU = [58, 44, 34], HE = schl ? [150, 128, 104] : [178, 148, 112], SA = schl ? [172, 152, 128] : [200, 172, 134];
  if (teil === "kopf" || teil === "hals" && y > -6) {
    const strich = Math.abs(y + .05 - .10 * x) < .42 && x > -3.4 && x < 2.6, scheitel = y > 1.15 - .12 * Math.abs(x), kehle = y < -2.2 && x > -.5;
    let c = V.mi(HE, SA, .3 + .7 * z); if (schl) c = V.mi(c, [148, 142, 130], .45); if (kehle) c = V.mi(c, [214, 194, 160], .5);
    if (strich || scheitel) c = V.mi(DU, [88, 68, 52], z); return { c, typ: strich || scheitel ? 0 : 1, mc: [74, 58, 46], w: 1.4, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "steiss" || teil === "buerzel") return { c: V.mi([186, 160, 126], [150, 124, 96], z), typ: 1, mc: DU, w: 1.2, rand: SA, randb: .1, franse: .3, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi(DU, [78, 58, 44], z), typ: 0, rand: V.mi(SA, HE, z), randb: .20, franse: .3, breit: .44, heb: .1 };
  if (teil === "hose") return { c: V.mi(HE, SA, z), typ: 1, mc: DU, w: 1, franse: .7, breit: .34, heb: .16 };
  const bauch = auf(-.45, -.85, v), c = V.mi(V.mi(HE, SA, z), [206, 184, 150], bauch * .7);
  return { c, typ: z > .12 + .3 * bauch ? 1 : 0, mc: V.mi(DU, [92, 70, 52], z), w: mi(.8, 1.3, auf(3.5, 6, u)), rand: SA, randb: .10, franse: .35, breit: .46, heb: .12 };
}
/* vier schwarze, nach oben eingerollte Federn über dem Bürzel */
const locken = ({ SK }) => erpel ? [[.4, 3.2], [-.4, 3.2], [.9, 2.6], [-.9, 2.6]].map(([z, L]) => [[SK.SCHWANZ[0] - 1.6, SK.SCHWANZ[1] + 2.0, z], { d: [-.80, .60, z * .06], n: [.60, .80, 0], L, fall: -.95, f: { c: [18, 24, 26], rand: [36, 60, 58], randb: .15, typ: 0, franse: 0, breit: .20, heb: 0 } }]) : [];
const schnabelfarbe = erpel || schl ? ({ t, h, w }) => t > .92 && w < .45 ? [36, 34, 28] : V.mi(schl ? [150, 142, 74] : [196, 172, 44], schl ? [128, 124, 70] : [170, 160, 62], t * .8 + .2 * h) : ({ t, h, w }) => { const s = auf(.35, .8, h) * auf(1, .85, t) * auf(.05, .2, t); return t > .92 && w < .45 ? [42, 34, 26] : V.mi([196, 118, 48], [78, 64, 44], s * .85); };
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
const T = erpel ? { rueck: L3([126, 112, 100]), rand: L3([160, 148, 136]), dunkel: L3([72, 58, 48]), hs: L3([92, 80, 70]), deck: L3([122, 112, 102]) } : { rueck: L3([72, 54, 41]), rand: L3([184, 154, 116]), dunkel: L3([48, 36, 28]), hs: L3([86, 70, 58]), deck: L3([104, 88, 74]) };
const GLSL = {
  konst: `const vec3 WE=${L3([232, 230, 224])},SZ=${L3([20, 22, 26])},SP=${L3([34, 52, 138])},SV=${L3([64, 44, 128])},RU=${T.rueck},RA=${T.rand},DU=${T.dunkel},HS=${T.hs},DE=${T.deck};`,
  muster: `
  if(g<.5){c=un?mix(HS*1.9,HS*1.3,smoothstep(.3,1.,y)):mix(HS*1.15,HS*.8,smoothstep(.4,1.,y)+.3*step(0.,x));}
  else if(g<1.5){/* Armschwingen: blauer Spiegel, schwarze und weiße Endbinde */if(un)c=mix(HS*2.2,HS*1.6,y);else{float sp=smoothstep(.5,1.5,i);c=mix(HS,mix(SP,SV,smoothstep(.2,.9,ax)*.5+.3*hs(vec2(z,1.))),sp);c=mix(c,SZ,smoothstep(.80,.84,y)*sp);c=mix(c,WE,smoothstep(.90,.93,y)*sp);glz=2.2;}}
  else if(g>5.5&&g<7.5){/* Schirmfedern */c=mix(RU,RA,smoothstep(.55,.95,r)*${erpel ? ".5" : ".9"});c=mix(c,DU,smoothstep(.5,.1,ax)*${erpel ? ".25" : ".5"});}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){/* Schulterfedern */${erpel ? "c=mix(RU*1.1,RA*1.05,.3+.3*h1);c=mix(c,DU*1.1,smoothstep(1.4,.2,i)*.35);c=mix(c,DU*1.15,smoothstep(3.1,4.2,i)*.85);c*=1.+.07*sin((y*vL-ax*ax)*11.);c=mix(c,RA*1.15,smoothstep(.86,.98,kr)*.28);" : "c=mix(RU*1.05,DU,h1*.6);float s1=abs(ax/max(pr,.05)-.45)+abs(y-.55)*.6;c=mix(c,RA*.9,smoothstep(.22,.10,s1)*.8);c=mix(c,RA,smoothstep(.78,.92,kr));"}}
    else if(ar>9.5){${erpel ? "c=SZ*1.4;" : "c=mix(RU,RA,smoothstep(.7,.9,kr));"}}
    else if(ar<1.5)c=mix(HS*1.1,HS*.85,y);
    else if(ar<2.5){/* große Decken: weiße Binde mit schwarzem Rand vor dem Spiegel */c=DE;c=mix(c,WE,smoothstep(.66,.70,y));c=mix(c,SZ,smoothstep(.88,.91,y));}
    else{c=mix(DE,DE*1.18,h1);c=mix(c,RA,smoothstep(.75,.95,kr)*${erpel ? ".25" : ".55"});}}
  else if(g<3.5)c=mix(WE*.86,WE*.72,hs(vec2(z,5.)));
  else if(g<4.5){/* Schwanz */${erpel ? "c=mix(WE*.95,DE*1.3,smoothstep(1.,3.2,3.-i)*.75);c=mix(c,WE,smoothstep(.55,.9,r)*.6);" : "c=mix(RU*1.1,RA,smoothstep(.55,.85,r));c=mix(c,RA,smoothstep(.2,.0,abs(fract(y*3.)-.5)-.18)*.4);"}}
  else c=mix(HS,DE,.4);
`,
  schaft: [.30, .26, .20], bauch: erpel ? [.42, .40, .36] : [.42, .31, .20], lid: erpel ? [[.004, .020, .014], [.008, .050, .030]] : [[.10, .07, .045], [.22, .16, .10]], glanz: erpel ? [.9, 1.15, 1.05] : [1, 1, 1], hornglanz: .55,
  rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11]
};
return { name: "Stockente", laenge_cm: 57, spannweite_cm: 95, mcm: 0.1559,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, zusatz: locken, schnabelfarbe, gruendelt: true, saat: 3, beinfarbe: erpel ? [222, 92, 36] : [212, 104, 48], ...(erpel ? {} : { kopf: .95, breit: .97 }), gewichte: { tauchen: 0 } }, kleid),
  glsl: GLSL };
};
