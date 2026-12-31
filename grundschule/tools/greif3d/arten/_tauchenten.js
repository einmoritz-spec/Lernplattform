/* Gemeinsames der Tauchenten (Kolben-, Tafel-, Reiher-, Moorente) auf _schwimmer.js: kurzer runder Rumpf, der tief im Wasser liegt, Schwanz am Wasser, Füße weit hinten, kurzer dicker Hals, großer Kopf.
   Dazu das Muster der großen Federn aus einer Farbliste (sRGB):
     hs Handschwingen, sp Armschwingen, binde Flügelbinde (Armschwingen und innere Handschwingen), schulter, rand (Säume der Schulterfedern), saum (Stärke 0 bis 1), welle (feine Querwellung 0 bis 1),
     deck Flügeldecken, schirm, schwanz, unter Unterflügel */
"use strict";
const schwimmer = require("./_schwimmer.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`, G = x => x.toFixed(3);
const FORM = {
  achse: [[-13.2, 13.9, 1.8, 2.4, 3.0], [-10.2, 13.9, 3.9, 4.6, 5.7], [-6.2, 14.0, 6.2, 7.0, 8.1], [-1.2, 14.4, 7.4, 8.1, 9.0], [3.8, 15.2, 7.3, 8.1, 8.6], [8.0, 17.8, 5.9, 6.8, 6.9], [10.5, 21.2, 4.0, 4.3, 4.5], [11.7, 24.6, 3.0, 3.1, 3.3]],
  flanke: { m: [-.4, 13.0, 3.9], r: [10.6, 6.2, 6.1] }, wl: 13.0, schwanzrichtung: [-.965, -.26], schwanz: 9, bug: [8.0, 18.0], flz: .79, flbreit: 1.06,
  /* beim Schlafen und Rückenputzen den Kopf höher halten, sonst versinkt er in den langen Schulterfedern */
  vh: { schlaf: { kd: 2.8, kn: -.3, hv: -6.0, hh: -2.4, hs: 1.9 }, putz: { ruecken: { hv: -6.5, hh: -2.8, hs: 2.2 } } },
  sk: { HUEFTE: [-4.6, 12.6], KNIE: [-2.5, 9.6, 3.9], FERSE: [-5.7, 5.3, 3.6], FUSS: [-2.9, .45, 3.6] }, fuss: 1.12
};
/* weiße Flanke in der Seitenansicht: vorn rund, hinten gerade abgeschnitten; negativ innen, ungefähr in Einheiten */
const flanke = p => { const x = p[0] + 1, y = p[1] - 12.2, e = Math.hypot(x > 0 ? x / 8.6 : 0, y / 7.2); return Math.max((e - 1) * 7.5, -9.2 - p[0]); };
module.exports = (S, kleid, T) => {
  const glsl = {
    konst: `const vec3 WE=${L3([232, 230, 224])},BU=${L3(T.buerzel || T.schwanz)},HSc=${L3(T.hs)},SPc=${L3(T.sp)},BI=${L3(T.binde)},RU=${L3(T.schulter)},RA=${L3(T.rand)},DE=${L3(T.deck)},SM=${L3(T.schirm)},SW=${L3(T.schwanz)},UF=${L3(T.unter)};`,
    muster: `
  if(g<.5){if(un)c=mix(UF,UF*.8,smoothstep(.3,1.,y));else{c=mix(HSc*1.1,HSc*.75,smoothstep(.4,1.,y));c=mix(c,BI*.85,smoothstep(.62,.45,y)*smoothstep(7.5,4.5,i)*${G(T.handbinde || 0)}*smoothstep(.2,.7,falt));}}
  else if(g<1.5){if(un)c=mix(UF,UF*.85,y);else{float of=smoothstep(.2,.7,falt);c=mix(SM,SPc,of);c=mix(c,BI,smoothstep(.45,.55,y)*smoothstep(.5,1.5,i)*of);c=mix(c,HSc,smoothstep(.85,.89,y)*of);}}
  else if(g>5.5&&g<7.5){c=mix(SM,SM*.82,smoothstep(.5,.1,ax));c=mix(c,RA,smoothstep(.75,.97,r)*${G(T.saum * .6)});}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){c=mix(RU*.94,RU*1.07,h1);c*=1.+${G(T.welle * .13)}*sin((y*vL-ax*ax)*11.);c=mix(c,RA,smoothstep(.82,.97,kr)*${G(T.saum)});}
    else if(ar>9.5){c=BU;}
    else{c=mix(DE*.93,DE*1.08,h1);c*=1.+${G(T.welle * .1)}*sin((y*vL)*11.);c=mix(c,RA,smoothstep(.78,.95,kr)*${G(T.saum * .7)});}}
  else if(g<3.5)c=mix(SM,mix(UF*1.05,UF*.9,hs(vec2(z,5.))),smoothstep(.1,.5,falt));
  else if(g<4.5)c=mix(SW,SW*1.3,smoothstep(.5,.9,r));
  else c=mix(HSc,DE,.4);
`,
    schaft: T.schaft || [.12, .10, .08], bauch: T.bauch, lid: T.lid, glanz: T.glanz || [1, 1, 1], hornglanz: T.hornglanz ?? .5,
    rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11]
  };
  /* klare Farbkanten: an den Grenzen (Abstand in Einheiten) kürzere Federn; am Schnabelansatz ganz kurz */
  const laenge = ({ p, l, kopf, L, u }) => { if (kopf > .5 && l[0] > 8.8 && l[1] > 31 && l[1] < 34.4) return Math.min(L, .22 + .5 * Math.max(0, 9.9 - l[0])); if (kopf < .5) for (const g of S.grenzen || []) { const d = Math.abs(g(p, u)); if (d < 1.4) L = Math.min(L, .85 + d * .6); } return L; };
  const R = schwimmer({ ...FORM, laenge, ...S, sk: { ...FORM.sk, ...S.sk } }, kleid);
  /* die Haut nur schmal im Schnabel ausschneiden, sonst klafft an der hohen Wurzel ein Loch */
  const innen = R.mund.innen; R.mund.innen = (x, y, z) => innen(x, y, z * 1.6);
  return { ...R, glsl };
};
module.exports.flanke = flanke;
