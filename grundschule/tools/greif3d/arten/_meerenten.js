/* Gemeinsames der Meerenten und Tauchenten (Schell-, Eider-, Eis-, Trauerente), keine eigene Art: Muster der großen Federn aus einer Farbliste (sRGB). Gerüst ist _schwimmer.js. */
"use strict";
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
/* F: hs Handschwingen, unter Unterflügel, arm Armschwingen, spiegel [Farbe, von i, bis i] oder null, gross große Decken, deck übrige Decken, schirm, schirmrand, schulter(.x unten außen, .oben), rand, strich (heller Federn dunkler Schaftstrich), schwanz, mitte (mittlere Schwanzfedern) */
function glsl(F, extra = {}) {
  const sp = F.spiegel || [F.arm, 99, 99];
  return {
    konst: `const vec3 HS=${L3(F.hs)},UN=${L3(F.unter || F.hs)},AR=${L3(F.arm)},SP=${L3(sp[0])},GD=${L3(F.gross)},DE=${L3(F.deck)},SM=${L3(F.schirm)},SR=${L3(F.schirmrand || F.schirm)},SU=${L3(F.schulter)},SO=${L3(F.schulteroben || F.schulter)},RA=${L3(F.rand || F.schulter)},ST=${L3(F.strich || F.schulter)},SC=${L3(F.schwanz)},MI=${L3(F.mitte || F.schwanz)};`,
    muster: `
  if(g<.5){c=un?mix(UN*1.3,UN,smoothstep(.3,1.,y)):mix(HS*1.1,HS*.85,smoothstep(.4,1.,y));}
  else if(g<1.5){if(un)c=mix(UN*1.5,UN*1.2,y);else{c=AR;float s=step(${(sp[1] - .5).toFixed(1)},i)*step(i,${(sp[2] + .5).toFixed(1)});c=mix(c,SP,s*(1.-smoothstep(.9,.96,y)*0.));}}
  else if(g>5.5&&g<7.5){c=mix(SM,SR,smoothstep(.55,.95,r));}
  else if(g<2.5){float h1=hs(vec2(z,3.));
    if(ar>4.5&&ar<5.5){c=mix(SU,SO,smoothstep(1.6,2.9,i));c*=.96+.08*h1;c=mix(c,ST,(1.-smoothstep(.16,.30,ax))*(1.-smoothstep(1.6,2.9,i))*${F.strich ? "1." : "0."});c=mix(c,RA,smoothstep(.78,.94,kr)*${(F.randst ?? 0).toFixed(2)});}
    else if(ar>9.5){c=SC*1.2;}
    else if(ar<1.5)c=HS*(1.+.1*y);
    else if(ar<2.5)c=GD*(.96+.08*h1);
    else{c=DE*(.95+.1*h1);c=mix(c,RA,smoothstep(.75,.95,kr)*${((F.randst ?? 0) * .7).toFixed(2)});}}
  else if(g<3.5)c=mix(UN*1.4,UN*1.2,hs(vec2(z,5.)));
  else if(g<4.5){c=i<.5?MI:SC*(.95+.1*hs(vec2(z,7.)));}
  else c=mix(HS,DE,.4);
`,
    schaft: F.schaft || F.hs.map(x => x / 255), bauch: F.bauch || [.4, .38, .36], lid: [[.004, .004, .004], [.02, .018, .016]], glanz: [1, 1, 1], hornglanz: .4,
    rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11], ...extra
  };
}
module.exports = { glsl };
