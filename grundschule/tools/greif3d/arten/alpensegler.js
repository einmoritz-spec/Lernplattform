/* Alpensegler (Tachymarptis melba), 22 cm, Spannweite 55 cm. Gemeinsames Gerüst in _segler.js, etwas kräftiger: oben erdbraun, unten weißer Bauch und weiße Kehle,
   dazwischen ein braunes Brustband, Flanken und Unterschwanz braun. Ein Kleid für beide Geschlechter */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), segler = require("./_segler.js");
module.exports = kleid => {
const DU = [70, 60, 52], HE = [91, 79, 68], WEISS = [250, 249, 245];
const kleingefieder = ({ d, v, z, q, auge }) => {
  /* Kehle: ovaler Fleck unter dem Schnabel. Bauch: breit, reicht bis an die Flügelwurzel. Von der Seite liegt die Grenze unter der Körpermitte */
  const kehle = auf(-.22, -.38, v + q * q * .35) * auf(1.6, 2.6, d) * auf(10.4, 9.2, d + q * q * 3) * auf(1.0, 1.6, auge);
  const bauch = auf(.02, -.16, v) * auf(13.4, 14.6, d - q * 1.2) * auf(37, 34.5, d + q * 3.5);
  const weiss = Math.max(kehle, bauch) > .5;
  let c = V.mi(DU, HE, z);
  if (auge < 2.4 && d < 6) c = V.mi([42, 33, 28], c, auf(1.3, 2.4, auge));
  if (v < -.1 && d > 8.5 && d < 15) c = V.mi([62, 48, 39], [78, 62, 50], z);             /* Brustband */
  if (weiss) c = V.mi(WEISS, [254, 253, 250], z);
  return { c, typ: 0, randb: weiss ? 0 : .05, rand: weiss ? c : [132, 112, 92], franse: weiss ? .8 : .35, breit: weiss ? .75 : .36, heb: weiss ? .03 : .06 };
};
const decke = ({ z, oben }) => ({ c: V.mi(oben ? DU : [62, 50, 41], oben ? HE : [84, 68, 56], z * .8), typ: 0, randb: .05, rand: [122, 104, 86], franse: .35, breit: .3, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.022,.017,.013),DU=vec3(.045,.036,.028),BR=vec3(.082,.066,.052),HE=vec3(.160,.132,.104),UN=vec3(.150,.122,.098);`,
  muster: `
  float zf=hs(vec2(z,2.));
  if(g<.5){c=un?mix(UN*.4,UN*.65,zf)*mix(1.,.5,smoothstep(.75,.95,y))*(i>8.5?.55:1.):mix(SW,DU,step(x,0.)*.7+.2*zf)*(i>8.5?.85:1.);}
  else if(g<1.5||g>5.5){c=un?mix(UN*.45,UN*.7,zf):mix(DU,BR,.3+.6*zf);c=mix(c,HE,smoothstep(.9,.99,max(r,smoothstep(.8,1.,y)))*.35);}
  else if(g<2.5){c=mix(DU,BR,.55+.25*zf);c=mix(c,HE,smoothstep(.9,.99,y)*.12);}
  else if(g<3.5){c=mix(DU*.8,UN*.6,smoothstep(.35,1.,y)*(ar<.5?.9:.3)+.06*zf);}
  else if(g<4.5){c=un?mix(SW,DU,.5+.5*zf):mix(DU,BR,.3+.5*zf);}
  else c=DU;
`,
  schaft: [.16, .12, .08], bauch: [.80, .80, .78], lid: [[.030, .022, .016], [.080, .060, .044]], glanz: [.8, .74, .66],
  rund: [.35, .2, .75, .6, .3, .45], kerbe: [1, 1, .8, .9, 1], atem: [12, 6]
};
const S = segler({ halb: 60, sichel: .8, breit: 1.08, tief: 1.02, gabel: 5.5, schwanz: 14.5, auge: 1.0, schnabel: 1.12, kleingefieder, decke, saat: 11, vh: { schlag: 6.2, schlagAbflug: 7.2, V: 1350, R: 760 } }, kleid);
/* unten längere und dichtere Federn: die Spitzen decken die dunkleren Ansätze der nächsten zu, das Weiß bleibt ruhig */
const { laenge, abstand } = S.GF; S.GF = { ...S.GF, laenge: (p, n, A) => laenge(p, n, A) * (n[1] < -.6 && p[0] > -4 ? 1.45 : 1), abstand: p => abstand(p) * (p[1] < 5 && p[0] > -6 ? .52 : 1) };
return { name: "Alpensegler", laenge_cm: 22, spannweite_cm: 55, mcm: .6714, ...S, glsl: GLSL };
};
