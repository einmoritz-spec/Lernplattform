/* Mauersegler (Apus apus), 17 cm, Spannweite 42 cm. Gemeinsames Gerüst in _segler.js: rußbraun, nur der Kehlfleck hell, tief gegabelter Schwanz, unten fein geschuppt.
   Ein Kleid für beide Geschlechter */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), segler = require("./_segler.js");
module.exports = kleid => {
const DU = [44, 37, 33], HE = [62, 52, 45], KEHLE = [160, 150, 136];
const kleingefieder = ({ d, v, z, q, auge }) => {
  const kehle = auf(-.34, -.58, v + q * q * .3) * auf(2, 3.2, d) * auf(9.2, 7.2, d + q * 2.5) * auf(.9, 1.5, auge);
  let c = V.mi(DU, HE, z);
  if (d < 4.5 && v > .3) c = V.mi(c, [70, 61, 54], auf(4.5, 2, d));                      /* aufgehellte Stirn */
  if (auge < 2.4 && d < 6) c = V.mi([28, 23, 21], c, auf(1.3, 2.4, auge));              /* dunkle Augenmaske */
  c = V.mi(c, V.mi(KEHLE, [180, 171, 157], z), kehle);
  return { c, typ: 0, randb: kehle > .4 ? .03 : v < -.2 && d > 16 ? .07 : .04, rand: kehle > .4 ? [200, 194, 182] : [96, 84, 74], franse: .35, breit: .36, heb: .06 };
};
const decke = ({ z }) => ({ c: V.mi(DU, HE, z * .7), typ: 0, randb: .05, rand: [84, 74, 66], franse: .35, breit: .3, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.012,.010,.009),DU=vec3(.022,.018,.015),BR=vec3(.040,.031,.024),HE=vec3(.090,.072,.056),UN=vec3(.140,.116,.094);`,
  muster: `
  float zf=hs(vec2(z,2.));
  if(g<.5){c=un?mix(UN*.75,UN,zf)*mix(1.,.55,smoothstep(.75,.95,y))*(i>8.5?.6:1.):mix(SW,BR,step(x,0.)*.45+.1*zf)*(i>8.5?.8:1.);}
  else if(g<1.5||g>5.5){c=un?mix(UN*.8,UN,zf):mix(DU,BR,.4+.5*zf);c=mix(c,HE,smoothstep(.9,.99,max(r,smoothstep(.8,1.,y)))*.3);}
  else if(g<2.5){c=mix(DU,BR,.55+.25*zf);c=mix(c,HE,smoothstep(.9,.99,y)*.12);}
  else if(g<3.5){c=mix(DU*1.15,UN*.6,smoothstep(.35,1.,y)*(ar<.5?.9:.3)+.06*zf);}
  else if(g<4.5){c=un?mix(DU,BR,.5+.5*zf):mix(DU,BR,.3+.4*zf);}
  else c=DU;
`,
  schaft: [.10, .08, .06], bauch: [.03, .022, .018], lid: [[.016, .012, .010], [.040, .032, .026]], glanz: [.75, .7, .65],
  rund: [.35, .2, .75, .6, .3, .45], kerbe: [1, 1, .8, .9, 1], atem: [12, 6]
};
return { name: "Mauersegler", laenge_cm: 17, spannweite_cm: 42, mcm: .9916,
  ...segler({ halb: 58, kleingefieder, decke, saat: 7 }, kleid),
  glsl: GLSL };
};
