/* Gemeinsames der Tauchenten (Kolben-, Tafel-, Reiher-, Moorente) auf _schwimmer.js: kurzer runder Rumpf, der tief im Wasser liegt, Schwanz am Wasser, Füße weit hinten, kurzer dicker Hals, großer Kopf.
   Dazu das Muster der großen Federn aus einer Farbliste (sRGB):
     hs Handschwingen, sp Armschwingen, binde Flügelbinde (Armschwingen und innere Handschwingen), schulter, rand (Säume der Schulterfedern), saum (Stärke 0 bis 1), welle (feine Querwellung 0 bis 1),
     deck Flügeldecken, schirm, schwanz, unter Unterflügel */
"use strict";
const schwimmer = require("./_schwimmer.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`, G = x => x.toFixed(3);
const FORM = {
  achse: [[-13.2, 13.9, 1.8, 2.4, 3.0], [-10.2, 13.9, 3.9, 4.6, 5.7], [-6.2, 14.0, 6.2, 7.0, 8.1], [-1.2, 14.4, 7.4, 8.1, 9.0], [3.8, 15.2, 7.3, 8.1, 8.6], [8.0, 17.8, 5.9, 6.8, 6.9], [10.5, 21.2, 4.0, 4.3, 4.5], [11.7, 24.6, 3.0, 3.1, 3.3]],
  flanke: { m: [-.4, 13.0, 3.9], r: [10.6, 6.2, 6.1] }, wl: 13.0, schwanzrichtung: [-.965, -.26], schwanz: 9, bug: [8.0, 18.0], flz: .755, flbreit: 1.06, flhoch: .86,
  sk: { HUEFTE: [-4.6, 12.6], KNIE: [-2.5, 9.6, 3.9], FERSE: [-5.7, 5.3, 3.6], FUSS: [-2.9, .45, 3.6] }, fuss: 1.12
};
module.exports = (S, kleid, T) => {
  const glsl = {
    konst: `const vec3 WE=${L3([232, 230, 224])},HSc=${L3(T.hs)},SPc=${L3(T.sp)},BI=${L3(T.binde)},RU=${L3(T.schulter)},RA=${L3(T.rand)},DE=${L3(T.deck)},SM=${L3(T.schirm)},SW=${L3(T.schwanz)},UF=${L3(T.unter)};`,
    muster: `
  if(g<.5){if(un)c=mix(UF,UF*.8,smoothstep(.3,1.,y));else{c=mix(HSc*1.1,HSc*.75,smoothstep(.4,1.,y));c=mix(c,BI*.85,smoothstep(.62,.45,y)*smoothstep(7.5,4.5,i)*${G(T.handbinde || 0)});}}
  else if(g<1.5){if(un)c=mix(UF,UF*.85,y);else{c=SPc;c=mix(c,BI,smoothstep(.45,.55,y)*smoothstep(.5,1.5,i));c=mix(c,HSc,smoothstep(.85,.89,y));}}
  else if(g>5.5&&g<7.5){c=mix(SM,SM*.82,smoothstep(.5,.1,ax));c=mix(c,RA,smoothstep(.75,.97,r)*${G(T.saum * .6)});}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){c=mix(RU*.94,RU*1.07,h1);c*=1.+${G(T.welle * .13)}*sin((y*vL-ax*ax)*11.);c=mix(c,RA,smoothstep(.82,.97,kr)*${G(T.saum)});}
    else if(ar>9.5){c=SW;}
    else{c=mix(DE*.93,DE*1.08,h1);c*=1.+${G(T.welle * .1)}*sin((y*vL)*11.);c=mix(c,RA,smoothstep(.78,.95,kr)*${G(T.saum * .7)});}}
  else if(g<3.5)c=mix(UF*1.05,UF*.9,hs(vec2(z,5.)));
  else if(g<4.5)c=mix(SW,SW*1.3,smoothstep(.5,.9,r));
  else c=mix(HSc,DE,.4);
`,
    schaft: T.schaft || [.12, .10, .08], bauch: T.bauch, lid: T.lid, glanz: T.glanz || [1, 1, 1], hornglanz: T.hornglanz ?? .5,
    rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11]
  };
  return { ...schwimmer({ ...FORM, ...S, sk: { ...FORM.sk, ...S.sk } }, kleid), glsl };
};
