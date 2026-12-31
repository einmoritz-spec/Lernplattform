/* Schwarzmilan: gebaut auf dem Gerüst in rotmilan.js, hier steht nur, was ihn ausmacht.
   Etwas kleiner als der Rotmilan, dunkel graubraun, Kopf graubraun gestrichelt mit dunkler Maske hinter dem Auge, dunkles Auge, Schwanz nur flach gegabelt. */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bau } = require("./rotmilan.js");
function SCHWARZMILAN() {
  return {
    name: "Schwarzmilan", laenge_cm: 56, spannweite_cm: 145, mcm: .2572, saat: 20261232,
    beta: 2, hoch: -2.9, kopf: { gross: .90, ort: [0, -1.0] }, dick: [.88, .84, .82],
    bein: { knie: [-.3, 10.5, 3.8], ferse: [-3.2, 4.5, 3.3], fuss: [-.3, .75, 3.0], hose: [3.1, 1.55], farbe: [212, 164, 46], lauf: [.52, .08, .14], zehen: [[.56, 2.8], [0, 3.6], [-.60, 2.7]] },
    auge: { r: .98, iris: [128, 102, 66], pupille: .52 },
    schnabel: { GELB: [228, 180, 44], HORN: [62, 62, 68], SPITZ: [18, 18, 22], gross: .96 },
    nacken: 26.5,
    kopffarbe({ x, y, a, z, r }) {
      let c = V.mi([166, 164, 158], [200, 197, 190], z), typ = 1, mc = [116, 106, 96], w = .4, franse = .9;
      const stirn = auf(.4, 2.2, x) * auf(-2.2, -.5, y); c = V.mi(c, [192, 186, 176], stirn * .3);
      const kinn = auf(-1.6, -2.4, y) * auf(-2.6, .2, x + .3 * y + 1); c = V.mi(c, [200, 192, 178], kinn * .7);
      /* dunkle Maske vom Auge nach hinten */ const maske = auf(1.25, .5, Math.abs(y + .1 - .06 * x)) * auf(-4.4, -2.6, x) * auf(.9, .2, x); c = V.mi(c, [84, 68, 56], maske * .8);
      const hof = auf(1.45, 1.05, a); c = V.mi(c, [70, 56, 46], hof * .6); if (hof > .4 || maske > .5) typ = 0;
      if (y < -3.0 - (r - .5) * 1.5) { const t = auf(-3.0, -5.0, y); c = V.mi(c, [128, 100, 78], t); mc = [50, 34, 26]; w = 1.2; }
      return { c, rand: [196, 184, 166], randb: 0, typ, mc, w, franse, breit: .18, heb: .12, kehle: kinn };
    },
    farbe({ u, v, bein, t, z, r, zz }) {
      if (bein > .35) return { c: V.mi([104, 62, 40], [134, 80, 50], z), typ: z > .6 ? 1 : 0, mc: [56, 34, 24], w: .8, randb: 0, franse: 1, breit: .22, heb: .24, fall: t > .6 ? -.02 : undefined };
      if (v < -.2 && u < 1.8) return { c: V.mi([128, 94, 70], [150, 116, 88], z), typ: 0, franse: .8, breit: .34, heb: .1 };
      if (v > .30 - .12 * auf(5, 7, u)) { const nack = auf(5.2, 6.8, u); return { c: V.mi(V.mi([66, 51, 40], [102, 79, 58], z), [120, 94, 74], nack * .6), typ: 1, mc: [36, 28, 24], w: 1.1, rand: V.mi([112, 88, 68], [146, 118, 92], zz()), randb: .12, franse: mi(.2, .6, nack), breit: mi(.42, .24, nack), heb: .22 }; }
      const brust = auf(5.0, 6.3, u + (r - .5) * .8), unten = auf(3.6, 2.2, u); return { c: V.mi(V.mi(V.mi([108, 78, 56], [138, 100, 70], z), [128, 108, 88], brust * .7), [132, 80, 50], unten * .6), typ: 1, mc: [42, 30, 24], w: mi(1.1, .85, brust), rand: [146, 112, 84], randb: .08, franse: .8, breit: mi(.30, .22, brust), heb: .14, kehle: auf(5.4, 6.6, u) };
    },
    steiss: z => ({ c: V.mi([132, 98, 72], [156, 122, 94], z), typ: 0, randb: 0, franse: .8, breit: .25, heb: .16 }),
    buerzelfarbe: z => ({ c: V.mi([66, 50, 40], [92, 70, 54], z), typ: 0, rand: [130, 104, 82], randb: .1, franse: .35, breit: .24, heb: .08 }),
    fl: { LU: 1.10, LANG: 1.16, CH: .86, hand: 1.0, bug: -3.2, huelle: [.83, .81], finger: 4 },
    schwanz: { mitte: 22.5, aussen: 26.0, B: 1.75, zu: 4.0, auf: 48, richtung: [-.68, -.73], flugfaecher: .5 },
    glsl: {
      konst: `const vec3 DU=vec3(.030,.022,.017),BR=vec3(.085,.055,.036),HE=vec3(.20,.14,.09),SW=vec3(.011,.010,.009),GR=vec3(.16,.13,.105),HG=vec3(.34,.29,.23);`,
      muster: `
  if(g<.5){/* Handschwingen: dunkel, unten am Ansatz nur wenig aufgehellt */float fin=vF.z;if(un){c=mix(HG*.8,GR,hs(vec2(z,2.)));c=mix(c,DU*1.2,band(y,8.,.34,z)*.7);c=mix(c,SW*1.8,smoothstep(.45,.62,y+.04*ax));c=mix(c,DU,step(0.,x)*.6*smoothstep(.2,.45,y)*fin);}else{c=DU*.9;c=mix(c,SW,smoothstep(.5,.8,y));}}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */if(un){c=mix(GR*.75,BR,.4);c=mix(c,DU,band(y,6.,.32,z)*.7);c=mix(c,DU,smoothstep(.75,.85,y));}else{c=mix(DU*1.1,BR*.8,hs(vec2(z,4.)));c=mix(c,DU*.7,band(y,6.,.34,z)*.4);c=mix(c,HE*.7,smoothstep(.93,.99,kr)*.45);}}
  else if(g<2.5){/* Deckfedern: dunkelbraun, die mittleren heller: fahles Band auf dem Flügel */float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));c=mix(DU*1.2,BR,h1*.8);float hell=step(2.5,ar)*step(ar,4.5);vec3 sa=mix(HE*.8,HG*.8,hell*h2);float w=mix(.14,.30,hell),sp=max(r*smoothstep(.2,.6,y),smoothstep(.55,1.,y));c=mix(c,sa,smoothstep(1.-w*1.6,1.-w*.5,sp)*mix(.65,1.,hell));c=mix(c,DU,smoothstep(.12,.03,ax)*smoothstep(.95,.6,y));if(ar<1.5)c=mix(DU*.8,DU*1.3,r);}
  else if(g<3.5){/* Unterflügeldecken */if(ar<.5){c=GR*.7;c=mix(c,DU,band(y,5.,.36,z)*.7);}else if(ar<4.5){c=mix(BR*.75,BR*1.25,hs(vec2(z,5.)));c=mix(c,DU,smoothstep(.14,.04,ax)*smoothstep(.15,.5,y)*.8);c=mix(c,HE*.8,smoothstep(.7,.95,r)*.35);}else if(ar<5.5){c=mix(BR*.7,SW*1.8,smoothstep(.15,.4,y));}else c=mix(BR*.8,DU,smoothstep(.6,.95,r)*.6);}
  else if(g<4.5){/* Schwanz graubraun mit feinen dunklen Binden */if(un){c=mix(HG*.75,GR,.4);c=mix(c,DU*1.2,band(y*vL/22.,10.,.30,0.)*.65*smoothstep(.2,.4,y));c=mix(c,DU*1.4,smoothstep(.9,.97,y)*.3);}else{c=mix(BR*1.05,GR*.8,.3+.3*ax);c=mix(c,DU,band(y*vL/22.,10.,.28,0.)*.7);c=mix(c,HE*.7,smoothstep(.97,.995,y));}}
  else if(g<5.5)c=un?DU*1.6:mix(DU*.9,BR*.8,r);
`,
      schaft: [.20, .14, .10], bauch: [.11, .06, .035], lid: [[.10, .07, .05], [.09, .065, .045]]
    },
    box: [[-31, 14], [-5, 34]], wesen: { gleiten: .8, gewichte: { ruetteln: 0 } },
    vh: { schlag: 2.6, ruettel: { anteil: 0, dauer: [3, 5] }, flug: { hub: [.09, .08, .25], amp: [.52, .72, .36], hand: -.02, faecher: [.5, .2, .9], pfeil: [.10, .14] } },
    ansichten: { seite: [0, 3, [-9, 17, 0], 27, {}], schraeg: [38, 6, [-5, 17, 0], 25, {}], links: [180, 3, [-9, 17, 0], 27, {}] }
  };
}
module.exports = kleid => bau(kleid, SCHWARZMILAN(kleid));
