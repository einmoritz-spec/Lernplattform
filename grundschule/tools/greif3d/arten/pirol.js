/* Pirol. Gerüst in _drosseln.js: langgestreckt und schlank, kräftiger, leicht gebogener rötlicher Schnabel, rote Augen, kurze bleigraue Beine, lange Flügel.
   Männchen leuchtend goldgelb mit schwarzem Zügel, schwarzen Flügeln mit gelbem Fleck und schwarzem Schwanz mit gelben Ecken.
   Weibchen (w): oben gelbgrün, unten hell und fein gestrichelt, Flanken und Unterschwanz gelb, Flügel olivbraun */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const Wb = kleid === "w";
const GE = [252, 206, 0], GE2 = [255, 218, 10], OLIV = [112, 116, 40], OLIV2 = [124, 126, 46], HELL = [222, 222, 204], GRAUG = [196, 200, 168], STRICH = [96, 98, 66];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .19, heb: .06, ...extra });
const gelb = (z, extra = {}) => feder(V.mi(GE, GE2, z), { franse: .75, ...extra });
/* x, y vom Auge aus im Kopfmaß. Zügel: vom Schnabelansatz bis knapp hinter das Auge */
const zuegel = (x, y, r) => { const t = Math.max(0, Math.min(1, (x + .15) / 2.3)), d = Math.hypot(x + .15 - t * 2.3, y + .02 + t * .72) + (r - .5) * .14; return d < mi(.52, .40, t); };
const kopffarbe = ({ x, y, z, r }) => {
  if (zuegel(x, y, r)) return feder(Wb ? [104, 100, 70] : [18, 16, 18], { franse: .6, breit: .16 });
  if (!Wb) return gelb(z, { breit: .16, kehle: auf(-2.2, -3, y) * .5 });
  const k = auf(-.8, -2.4, y + (r - .5) * 1.3) * (1 - auf(-1.2, -3.2, x + .35 * (y + 2)));
  const c = V.mi(V.mi(OLIV, OLIV2, z), GRAUG, k);
  return feder(c, { breit: .16, ...(k > .6 && z < .5 ? { typ: 1, mc: STRICH, w: 3.6 } : {}), kehle: auf(-2.2, -3, y) * .5 });
};
const ruecken = ({ u, z }) => {
  if (!Wb) return gelb(z * .6, { breit: .24 });
  return feder(V.mi(V.mi(OLIV, [100, 106, 38], z), [164, 154, 34], auf(2.6, 1.2, u)), { breit: .24, franse: .75 });
};
const unten = ({ u, z, r, v, h }) => {
  if (!Wb) return gelb(z, { breit: .21, kehle: auf(5.6, 6.6, u) });
  const flanke = auf(.02, -.4, v + (r - .5) * .4) < .6 ? auf(5.2, 3.0, h) : 0, st = auf(2.6, 1.2, h);
  let c = V.mi(HELL, GRAUG, auf(3.8, 5.8, h)); c = V.mi(c, [232, 206, 50], flanke); c = V.mi(c, [240, 204, 20], st);
  /* Halsseiten und Nacken gehören zum Rücken */
  const nk = auf(4.6, 5.8, u + (r - .5)) * auf(-.45, .05, v); c = V.mi(c, OLIV, nk);
  return feder(c, { breit: .2, kehle: auf(5.6, 6.6, u), ...(z < .52 && st < .5 && nk < .5 ? { typ: 1, mc: V.mi(STRICH, c, flanke * .25), w: 3.6 + z } : {}) });
};
const hose = ({ z }) => feder(Wb ? V.mi([206, 200, 140], [222, 204, 70], z) : V.mi([236, 196, 20], GE, z), { franse: 1 });
const steiss = ({ z }) => feder(Wb ? V.mi([242, 206, 16], [232, 200, 34], z) : V.mi(GE, GE2, z), { breit: .28 });
const buerzel = ({ z }) => feder(Wb ? V.mi([156, 148, 36], OLIV2, z) : V.mi(GE, [236, 200, 0], z), { franse: .6, breit: .28 });
const GLSL = {
  konst: (Wb ? `const vec3 SW=vec3(.052,.046,.022),KA=vec3(.140,.150,.030),GE=vec3(.62,.48,.022),DE=vec3(.125,.140,.018),SP=vec3(.45,.42,.14),GB=vec3(.21,.19,.10);`
    : `const vec3 SW=vec3(.0080,.0075,.0090),KA=vec3(.30,.27,.14),GE=vec3(.96,.62,.002),DE=vec3(.0085,.0080,.0095),SP=vec3(.78,.66,.22),GB=vec3(.050,.048,.048);`),
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){/* Handschwingen: schwarz, feiner heller Spitzensaum an den inneren */if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=mix(SW,SW*1.8,h1);c=mix(c,KA,step(0.,x)*smoothstep(.62,.9,r)*(1.-smoothstep(.7,.9,y))*step(i,6.5)*${Wb ? ".8" : ".35"});c=mix(c,SP,smoothstep(.955,.985,y)*(1.-step(5.5,i))*.6);}}
  else if(g<1.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=mix(SW,SW*1.8,h1);c=mix(c,KA,step(0.,x)*smoothstep(.66,.92,r)*${Wb ? ".8" : ".25"});c=mix(c,SP,smoothstep(.91,.95,y)*.85);}}
  else if(g>5.5){/* innerste Armschwingen: breit hell gesäumt */if(un)c=GB;else{c=SW*1.2;c=mix(c,KA*1.2,max(smoothstep(.6,.88,r)*step(0.,x),smoothstep(.9,.96,y))*${Wb ? ".9" : ".55"});}}
  else if(g<2.5){if(un)c=GE*.6;else if(ar>9.5)c=${Wb ? "DE*(.95+.15*h1)" : "GE*(.92+.14*h1)"};
    else if(ar<1.5){/* Handdecken: gelbe Spitzen bilden den Fleck */c=mix(SW,GE,smoothstep(${Wb ? ".72,.82" : ".26,.34"},y));}
    else if(ar<4.5){c=mix(SW,SW*1.8,h1);c=mix(c,KA,max(smoothstep(.65,.95,r)*step(0.,x),smoothstep(.90,.97,y))*${Wb ? ".8" : "0."});}
    else c=mix(SW*1.2,DE,${Wb ? ".55+.45*smoothstep(5.,8.,ar)" : "0."});}
  else if(g<3.5)c=${Wb ? "mix(GB,GE*.8,hs(vec2(z,5.)))" : "GE*(.8+.2*hs(vec2(z,5.)))"};
  else if(g<4.5){/* Schwanz: ${Wb ? "oliv" : "schwarz"}, gelbe Ecken, außen am breitesten */float e=1.04-.105*i;c=${Wb ? "mix(vec3(.10,.10,.018),vec3(.05,.045,.018),smoothstep(.5,3.,i)*.7)*(.85+.3*h1)" : "mix(SW,SW*1.8,h1)"};c=mix(c,GE,smoothstep(e-.015,e+.015,y)*step(.5,i));}
  else if(g<5.5)c=un?GE*.6:SW*1.2;
`,
  schaft: [.04, .03, .02], bauch: Wb ? [.55, .53, .40] : [.80, .55, .01], lid: Wb ? [[.09, .09, .03], [.20, .19, .08]] : [[.45, .28, .005], [.75, .48, .01]], glanz: [.25, .24, .2], hornglanz: .45,
  rund: [.30, .30, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
/* Haltung: Rumpf, Kopf, Flügel und Schwanz zusammen um die Hüfte gedreht und etwas gesenkt */
const WI = .03, CW = Math.cos(WI), SN = Math.sin(WI), ri = ([x, y]) => [x * CW - y * SN, x * SN + y * CW], dr = ([x, y]) => { const q = ri([x, y - 13]); return [q[0], q[1] + 9.9]; };
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 9,
  kopf: 1.14, kopfmitte: dr([11.1, 28.0]), kopfbreit: .95,
  achse: [[-10.0, 11.4, 1.5, 1.9, 2.0], [-7.8, 12.5, 2.9, 3.3, 3.2], [-4.9, 13.9, 4.3, 5.0, 4.8], [-1.6, 15.5, 5.3, 6.2, 5.8], [1.9, 17.3, 5.8, 6.9, 6.3], [5.0, 19.7, 5.6, 6.7, 6.0], [7.6, 22.5, 4.8, 5.4, 5.1], [9.5, 25.2, 3.9, 4.2, 4.1]].map(a => [...dr(a), a[2], a[3], a[4]]),
  sk: { HALS_A: dr([5.9, 20.4]), SCHWANZ: dr([-9.7, 11.6]), HUEFTE: [.2, 11.4], KNIE: [2.0, 10.1, 3.1], FERSE: [-1.5, 6.6, 2.7] }, bug: dr([6.4, 20.9]), flrichtung: ri([-.915, -.404]), schwanzrichtung: ri([-.905, -.425]), flbreit: .98,
  auge: 1.0, augenort: [7.5, 33.45], iris: Wb ? [138, 46, 30] : [142, 30, 20], pupille: .56, ring: Wb ? [120, 104, 56] : [120, 70, 20], mundwinkel: 8.45,
  schnabelform: { x: 9.1, lang: 5.2, hoch: 1.12, tief: .84, dick: .80, first: 1.7, kinn: 1.15, haken: .34 },
  schnabelfarbe: (t, hoch) => V.mi(Wb ? [166, 108, 92] : [178, 76, 68], Wb ? [96, 66, 58] : [116, 52, 50], auf(.55, 1, t)),
  horn: [150, 76, 66], spitz: [96, 50, 46], lippe: Wb ? [120, 76, 64] : [130, 56, 48],
  flz: .82, hand: .70, hand10: [19, 21, 23.5, 26.5, 28.5, 28.5, 26.5, 23.5, 20, 15], finger: 3, tief: .96, spann: 50.6, huellkurz: .6,
  schwanz: 17, schwanzbreit: 1.6, stufe: .04, faecher: 42,
  beinfarbe: [106, 110, 122], fuss: 1.0, lauf: .84, schenkel: 1.3,
  vh: { lied: "floete", flink: 1.6, bogenflug: .5, schlag: 8, schlagAbflug: 10, bremsschlag: 10 } }, kleid);
/* Unterschwanzdecken kürzer und anliegend (die ersten sieben mal sieben Federn der Reihen) */
const reihen = G.GF.reihen; G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * .7 }] : e) };
G.fl.buerzelAr = 10;
return { name: "Pirol", laenge_cm: 24, spannweite_cm: 45, mcm: 0.6667, ...G, glsl: GLSL };
};
