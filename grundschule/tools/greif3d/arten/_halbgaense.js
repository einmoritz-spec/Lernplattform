/* Gemeinsames von Brandgans, Rostgans und Nilgans, auf dem Gerüst _schwimmer.js: höhere Beine als bei Enten (A.hoch), aufrechtere Brust, längerer Hals.
   Die Art gibt: farbe(o) (o.py Höhe ohne Beinzugabe), kopfmitte [x, y ohne Beinzugabe], Schnabel, Beinfarbe und die Farben der großen Federn
   fluegel { hand, spiegel, deck, klein (kleine Decken), schulter, schirm, schwanz, ende (Schwanzspitze), unterdeck } */
"use strict";
const schwimmer = require("./_schwimmer.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
module.exports = (A, kleid) => {
const h = A.hoch, F = A.fluegel, KM = [A.kopfmitte[0], A.kopfmitte[1] + h];
const achse = [[-14.5, 14.6, 1.7, 2.2, 2.6], [-11.2, 14.2, 3.9, 4.2, 4.6], [-6.6, 13.8, 6.2, 6.4, 6.7], [-1, 14.0, 7.6, 7.4, 7.6], [4.6, 15.2, 7.2, 7.5, 7.3], [9.0, 18.2, 5.2, 6.0, 5.6], [11.6, 23.0, 2.9, 3.1, 3.1], [A.hals7 || 12.7, (A.kopfmitte[1] + 23) / 2 - .6, 2.05, 2.1, 2.1]].map(a => [a[0], a[1] + h, ...a.slice(2).map(x => x * (A.dick || 1))]);
const sc = schwimmer({
  farbe: o => A.farbe({ ...o, py: o.p[1] - h }), saat: A.saat, gruendelt: true, achse, kopfmitte: KM, kopf: A.kopf, kopfneig: A.kopfneig || 0, halsdick: A.halsdick || .9, wl: 9.9 + h,
  flanke: { m: [.2, 12.4 + h, 3.3], r: [11.0, 5.5, 5.2] },
  sk: { HUEFTE: [-1.5, 12.5 + h], KNIE: [.8, 9.8 + h, 3.6], FERSE: [-1.8, 5.3 + h * .72, 3.2], FUSS: [.4, .45, 3.3] },
  schnabelform: A.schnabelform, schnabelfarbe: A.schnabelfarbe, kuppeln: A.kuppeln, lippe: A.lippe, winkel: A.winkel,
  iris: A.iris, pupille: A.pupille, ring: A.ring, ringaussen: A.ringaussen, ringbreit: A.ringbreit, auge: A.auge,
  laenge: A.kante ? ({ p, L }) => A.kante(p, p[1] - h) ? Math.min(L, .85) : L : undefined,
  spann: A.spann, arm: A.spann / 45 * .84, hand: A.spann / 45, tief: .68, fbreit: .84, bug: [8.6, 17.5 + h], flhoch: 1.08, flbreit: 1.04, schwanz: 9.0,
  schulterbreit: 1.12, fuss: 1.05, lauf: 1.15, beinfarbe: A.beinfarbe, haut: .9,
  gewichte: { tauchen: 0, gruendeln: 2, picken: A.picken, schwimmen: 5 }, vh: { schlag: 4.6, schlagAbflug: 5.4, bremsschlag: 5.2 }
}, kleid);
/* einzelne Schulterfedern markieren (i + 10): eigenes Farbfeld, das im Muster an der Feder hängt */
if (A.marke) sc.fl.SCHULTER = sc.fl.SCHULTER.map(f => A.marke(f) ? { ...f, i: f.i + 10, B: f.B * (A.markeBreit || 1), h: f.h + (A.markeHoch || 0) } : f);
const glsl = {
  konst: `const vec3 WE=${L3([236, 233, 224])},HS=${L3(F.hand)},SP=${L3(F.spiegel)},DE=${L3(F.deck)},KL=${L3(F.klein || F.deck)},SU=${L3(F.schulter)},TE=${L3(F.schirm)},SW=${L3(F.schwanz)},EN=${L3(F.ende)},UD=${L3(F.unterdeck || [232, 230, 224])},MK=${L3(F.marke || F.schulter)},A1=${L3(F.art1 || F.schulter)};`,
  muster: `
  float h1=hs(vec2(z,3.)),offen=smoothstep(.15,.6,falt);
  vec3 kl=mix(KL,${F.flugdeck ? "DE" : "KL"},offen);
  if(g<.5){c=un?HS*1.8:mix(HS,HS*1.25,h1);}
  else if(g<1.5){if(un)c=HS*1.8;else{c=mix(HS,SP,smoothstep(.5,1.5,i));c=mix(c,HS,smoothstep(.86,.92,y));glz=2.;}}
  else if(g>5.5&&g<7.5){c=mix(TE,TE*1.1,h1);}
  else if(g<2.5){if(ar>4.5&&ar<5.5)c=i>9.5?MK:SU*(.97+.08*h1);
    else if(ar>9.5)c=${F.buerzel ? L3(F.buerzel) : "SU"};else if(ar<1.5)c=mix(A1,HS*1.2,offen);else if(ar<2.5)c=DE*(.93+.1*h1);else{c=kl*(.93+.1*h1);}}
  else if(g<3.5)c=un?UD*(.9+.1*hs(vec2(z,5.))):kl;
  else if(g<4.5){c=mix(SW,EN,smoothstep(.62,.72,y));}
  else c=kl;
`,
  schaft: [.30, .26, .20], bauch: A.bauch || [.55, .5, .42], lid: A.lid || [[.05, .04, .03], [.12, .1, .08]], glanz: A.glanz || [1, 1, 1], hornglanz: .55,
  rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11]
};
return { name: A.name, laenge_cm: A.laenge_cm, spannweite_cm: A.spannweite_cm, mcm: A.mcm, fein: 550, ...sc, glsl };
};
