/* Gemeinsames der Rallen (Blässhuhn, Teichhuhn, Wasserralle): Flügel- und Schwanzmuster der großen Federn */
"use strict";
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
/* T: hs Handschwingen, as Armschwingen, spitze Endsaum der Armschwingen, deck Decken, rand Saum, ruecken Schulter und Bürzel, mitte dunkle Federmitte, schwanz, unter Unterflügel; streif: 0 glatt, 1 dunkle Federmitten */
const glsl = T => ({
  konst: `const vec3 HS=${L3(T.hs)},AS=${L3(T.as)},SP=${L3(T.spitze)},DE=${L3(T.deck)},RA=${L3(T.rand)},RU=${L3(T.ruecken)},MI=${L3(T.mitte)},SW=${L3(T.schwanz)},UN=${L3(T.unter)},VK=${L3(T.vorderkante || T.deck)};`,
  muster: `
  if(g<.5){c=un?UN:HS*(1.+.15*hs(vec2(z,2.)));if(!un&&i>8.5)c=mix(c,VK,.7);}
  else if(g<1.5){c=un?UN*1.2:AS;c=mix(c,SP,smoothstep(.94,.97,y));}
  else if((g>5.5&&g<7.5)||(g<2.5&&(ar>4.5))){c=RU*(.92+.16*hs(vec2(z,4.)));${T.streif ? "c=mix(c,MI,(1.-smoothstep(.55,.75,abs(ax/max(pr,.05))))*(1.-smoothstep(.95,1.,y)));" : ""}c=mix(c,RA,smoothstep(.72,.95,kr)*${(T.saum ?? .4).toFixed(2)});}
  else if(g<2.5){c=un?UN*1.3:DE*(.92+.16*hs(vec2(z,6.)));${T.streif ? "if(!un)c=mix(c,MI,(1.-smoothstep(.55,.75,abs(ax/max(pr,.05))))*step(.25,hs(vec2(z,8.))));" : ""}c=mix(c,RA,smoothstep(.78,.95,kr)*${(T.saum ?? .4).toFixed(2)});}
  else if(g<3.5)c=VK;
  else if(g<4.5){c=SW;c=mix(c,RA,smoothstep(.8,.95,r)*${(T.saum ?? .4).toFixed(2)});}
  else c=un?UN:mix(HS,DE,.5);
`
});
module.exports = { L3, glsl };
