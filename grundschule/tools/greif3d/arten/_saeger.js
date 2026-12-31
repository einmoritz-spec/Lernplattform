/* Gemeinsames der drei Säger (Gänsesäger, Mittelsäger, Zwergsäger) auf _schwimmer.js: langgestreckter, tief liegender Rumpf, schmaler Schnabel mit Haken, Schöpfe aus Einzelfedern.
   Die Art gibt Maße, farbe() der kleinen Federn und die Farben der großen Federn (T) an, keine eigene Art. */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
/* lang gestreckte Säger-Figur */
const ACHSE = [[-17.4, 13.2, 1.2, 1.7, 2.3], [-13.6, 12.9, 2.6, 3.4, 4.3], [-8.4, 12.6, 4.2, 5.4, 6.3], [-2, 12.6, 5.3, 6.8, 7.4], [4.4, 13.3, 5.5, 7.0, 7.2], [9.4, 15.8, 4.5, 5.6, 5.6], [12.4, 20.4, 2.8, 3.1, 3.1], [13.6, 25.0, 2.0, 2.2, 2.2]];
/* schmaler Schnabel mit Haken: lang Länge, hoch Höhe am Ansatz */
const saegeschnabel = (lang, hoch = 1) => ({ lang, rund: .93, eck: .9,
  kante: [[0, 0], [.3, -.45], [.6, -.72], [.86, -.76], [.94, -.86], [1, -1.35]],
  oben: [[0, 1.75 * hoch], [.14, 1.2 * hoch], [.3, .80 * hoch], [.6, .58], [.86, .55], [.95, .62], [1, .55]],
  unten: [[0, .85 * hoch], [.3, .50], [.7, .34], [1, .16]],
  breit: [[0, 1.3], [.2, .95], [.45, .66], [.75, .50], [1, .40]] });
/* Schopf: Strähnen [x, y] im Kopfmaß, Richtung in Grad (180 nach hinten), Länge, Anzahl, Farbe */
const schopf = busch => ({ W, wurf, KK }) => busch.flatMap(([x, y, w0, L, n, c, streu = 24, fall = -.6, breit = .15]) => [...Array(n)].map(() => {
  const z = (wurf() - .5) * 1.8, a = (w0 + (wurf() - .5) * streu) * Math.PI / 180, p = W([x + .3 + (wurf() - .5) * 1.1, y - .25 + (wurf() - .5) * 1.4, z]);
  return [p, { d: [Math.cos(a), Math.sin(a), z * .10], n: [-Math.sin(a) * .6, Math.abs(Math.cos(a)) * .6, z || .1], L: L * KK * (.65 + .55 * wurf()), fall: fall * (.5 + wurf()), f: { c, rand: c, randb: 0, typ: 0, franse: .5, breit, heb: 0 } }];
}));
/* große Federn: HS Handschwingen, AS Armschwingen, ASk Endstück der Armschwingen, TE Schirmfedern, SI/SA Schulterfedern innen/außen, GD große Decken, DE Decken, SW Schwanz, RU Bürzel, UN Unterflügel */
const glsl = (T, o = {}) => ({
  konst: `const vec3 ${["HS", "AS", "ASk", "TE", "SI", "SA", "GD", "DE", "SW", "RU", "UN"].map(n => `K_${n}=${L3(T[n])}`).join(",")};`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){c=un?mix(K_HS*2.2,K_UN*.5,smoothstep(.5,0.,y)):K_HS*(.9+.25*h1);}
  else if(g<1.5){c=un?K_UN:mix(K_AS,K_ASk,smoothstep(.86,.92,y));glz=.6;}
  else if(g>5.5&&g<7.5){c=K_TE*(.93+.14*h1);c=mix(c,K_HS,smoothstep(.55,.95,r)*${o.teSaum ?? ".25"});}
  else if(g<2.5){
    if(ar>4.5&&ar<5.5){c=mix(K_SI,K_SA,smoothstep(${(o.sa ?? 2.6).toFixed(2)},${((o.sa ?? 2.6) + .5).toFixed(2)},i));c*=.93+.14*h1;c=mix(c,K_SI*1.6+.01,smoothstep(.85,.98,kr)*.15*step(i,${(o.sa ?? 2.6).toFixed(2)}));}
    else if(ar>9.5)c=K_RU*(.92+.14*h1);
    else if(ar<1.5)c=K_DE*.9;
    else if(ar<2.5){c=K_GD;c=mix(c,K_HS,smoothstep(.91,.94,y)*${o.binde ?? "0."});}
    else c=K_DE*(.92+.14*h1);}
  else if(g<3.5)c=K_UN*(.9+.15*hs(vec2(z,5.)));
  else if(g<4.5)c=K_SW*(.9+.2*h1);
  else c=K_DE*.9;
  ${o.schuppe ? "if(g>1.5&&g<2.5)c=mix(c,K_HS*.6,smoothstep(.80,.93,kr));" : ""}
`,
  schaft: [.22, .20, .18], bauch: o.bauch || [.62, .57, .48], lid: o.lid || [[.008, .012, .012], [.012, .030, .026]], glanz: o.glanz || [1, 1, 1], hornglanz: .6, ansatz: .7,
  rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11]
});
module.exports = (kleid, a) => {
  const KM = a.kopfmitte || [14.6, 29.2], KK = a.kopf || .98;
  const S = { achse: ACHSE, wl: 11.4, lehne: [-1.2, -1.0], flhoch: .62, kopfmitte: KM, kopf: KK, halsdick: a.halsdick || .80, kopfbreit: .92, flugs: 0, flanke: { m: [.2, 11.6, 3.1], r: [12.2, 4.8, 5.4] },
    schwanzrichtung: [-.99, .10], schwanz: 9.5, schwanzbreit: 1.2, schwanzdecken: .95, auge: .5, augenort: a.augenort || [8.0, 34.4], winkel: 9.0, iris: a.iris || [60, 26, 18], pupille: a.pupille ?? .55, ring: a.ring || [30, 22, 20], ringbreit: .5,
    arm: .76, hand: .88, tief: .53, spann: a.spann, finger: 0, taucht: true, gewichte: { gruendeln: 0, picken: 0, tauchen: 4.5, schwimmen: 6, schlafen: .5 },
    schnabelform: a.schnabelform || saegeschnabel(8.4), schnabelfarbe: a.schnabelfarbe, lippe: a.lippe, beinfarbe: a.beinfarbe || [220, 66, 34], fuss: 1.08,
    kopfkugeln: a.kopfkugeln, farbe: a.farbe, zusatz: a.schopf && schopf(a.schopf), saat: a.saat, strich: a.strich, laenge: a.laenge, ...a.mehr };
  const M = schwimmer(S, kleid); M.ansichten.flugs[3] = 35; M.ansichten.flugs[2][0] = 3;
  return { name: a.name, laenge_cm: a.laenge_cm, spannweite_cm: a.spannweite_cm, mcm: a.mcm, ...M, glsl: glsl(a.T, a.glsl) };
};
module.exports.saegeschnabel = saegeschnabel;
module.exports.schopf = schopf;
module.exports.glsl = glsl;
