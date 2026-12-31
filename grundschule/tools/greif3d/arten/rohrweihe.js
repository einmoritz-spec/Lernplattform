/* Rohrweihe: Bau und Verhalten wie die Kornweihe (kornweihe.js, Gerüst in rotmilan.js), etwas kräftiger.
   Männchen dreifarbig: rahmfarben gestrichelter Kopf, brauner Rücken, rostbrauner Bauch, silbergraues Feld im Flügel, schwarze Spitzen, einfarbig grauer Schwanz.
   Weibchen (kleid "w") schokoladenbraun mit rahmgelbem Scheitel und Kehle, dunklem Augenstreif und hellem Fleck vorn am Flügel. */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bau } = require("./rotmilan.js"), { WEIHE } = require("./kornweihe.js");

const bau2 = () => ({ ...WEIHE(), schleier: false, dick: [.87, .83, .81], kopf: { gross: .90, ort: [-.2, -.5] } });

function MANN() {
  return {
    ...bau2(), name: "Rohrweihe", laenge_cm: 50, spannweite_cm: 122, mcm: .2728, saat: 20261235,
    auge: { r: 1.02, iris: [236, 184, 40], pupille: .42 },
    schnabel: { GELB: [226, 188, 52], HORN: [86, 88, 96], SPITZ: [24, 22, 26], gross: .90 },
    kopffarbe({ x, y, a, z, r }) {
      let c = V.mi([214, 190, 150], [240, 222, 186], z), typ = z > .65 ? 1 : 0, mc = [150, 118, 84], w = .3;
      const maske = auf(1.3, .5, Math.abs(y - .1 - .03 * x)) * auf(-4.0, -2.0, x) * auf(1.8, .9, x); c = V.mi(c, [112, 88, 66], maske * .8);
      const wange = auf(-.8, -1.8, y) * auf(-4.0, -2.6, x) * auf(1.0, -.2, x); c = V.mi(c, [150, 122, 92], wange * .5);
      c = V.mi(c, [96, 74, 54], auf(1.45, 1.05, a) * .6);
      const nacken = auf(-2.4, -4.6, x); c = V.mi(c, [150, 112, 78], nacken * .7); if (nacken > .5) { mc = [72, 46, 30]; w = 1.0; typ = 1; }
      return { c, rand: [236, 220, 188], randb: .05, typ, mc, w, franse: .9, breit: .18, heb: .12, kehle: auf(-2.2, -3.4, y) };
    },
    farbe({ u, v, bein, z, r, zz }) {
      if (bein > .35) return { c: V.mi([134, 74, 40], [164, 96, 52], z), typ: z > .6 ? 1 : 0, mc: [74, 40, 24], w: .7, randb: 0, franse: 1, breit: .22, heb: .24 };
      if (v < -.2 && u < 1.8) return { c: V.mi([164, 110, 70], [190, 136, 92], z), typ: 0, franse: .8, breit: .34, heb: .1 };
      if (v > .30 - .12 * auf(5, 7, u)) { const nack = auf(5.2, 6.8, u); return { c: V.mi(V.mi([72, 48, 34], [112, 74, 48], z), [190, 160, 120], nack * .75), typ: 1, mc: [50, 34, 26], w: mi(1.0, .8, nack), rand: V.mi([150, 104, 66], [208, 170, 122], zz()), randb: mi(.12, .2, nack), franse: mi(.2, .6, nack), breit: mi(.42, .22, nack), heb: .2 }; }
      const brust = auf(4.2, 5.8, u + (r - .5) * .9); return { c: V.mi(V.mi([122, 68, 38], [156, 90, 50], z), V.mi([204, 178, 136], [222, 200, 162], z), brust), typ: 1, mc: V.mi([70, 40, 24], [106, 70, 44], brust), w: mi(.9, 1.0, brust), rand: V.mi([184, 120, 72], [232, 214, 180], brust), randb: .06, franse: .8, breit: mi(.30, .22, brust), heb: .14, kehle: auf(5.4, 6.6, u) };
    },
    steiss: z => ({ c: V.mi([172, 122, 82], [196, 150, 106], z), typ: 0, randb: 0, franse: .8, breit: .3, heb: .14 }),
    buerzelfarbe: z => ({ c: V.mi([104, 72, 50], [138, 100, 70], z), typ: 0, rand: [180, 140, 100], randb: .1, franse: .35, breit: .24, heb: .08 }),
    schwanz: { mitte: 25.5, aussen: 23.0, B: 1.75, zu: 3.5, auf: 40, richtung: [-.72, -.69], flugfaecher: .4 },
    glsl: {
      konst: `const vec3 DU=vec3(.040,.026,.017),BR=vec3(.11,.058,.030),HB=vec3(.30,.19,.095),CR=vec3(.62,.47,.29),SG=vec3(.30,.33,.37),SH=vec3(.42,.45,.49),WE=vec3(.80,.79,.73),SW=vec3(.011,.010,.010);`,
      muster: `
  if(g<.5){/* Handschwingen: außen schwarze Finger, am Ansatz silbergrau */float fin=vF.z;if(un){c=WE*.95;c=mix(c,SW*1.6,smoothstep(mix(.82,.50,fin)-.04,mix(.82,.50,fin)+.06,y+.04*ax));}else{c=mix(SG,SH,y);c=mix(c,SW*1.4,smoothstep(mix(.70,.30,fin),mix(.90,.46,fin),y+.05*ax));c=mix(c,BR,smoothstep(.22,.05,y)*step(i,3.5));}}
  else if(g<1.5||g>5.5){/* Armschwingen silbergrau, Schirmfedern braun */if(g>5.5){c=un?CR*.6:mix(BR*.8,BR*1.3,hs(vec2(z,4.)));}else if(un){c=WE*.8;c=mix(c,SG*.6,smoothstep(.80,.9,y));}else{c=mix(SG*.95,SH,hs(vec2(z,4.)));c=mix(c,DU*1.6,smoothstep(.83,.93,y)*.7);}}
  else if(g<2.5){/* Deckfedern braun mit hellen Säumen, Handdecken und hintere große Decken grau */float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));if(ar<1.5){c=mix(SG,SH,r);}else if(ar<2.5&&i>2.5){c=mix(SG*.9,SH,h2);}else{c=mix(DU*1.4,BR*1.2,h1);float vorn=step(5.5,ar);vec3 sa=mix(HB,CR,max(vorn,step(.7,h2)));float w=mix(.15,.34,vorn),sp=max(r*smoothstep(.2,.6,y),smoothstep(.55,1.,y));c=mix(c,sa,smoothstep(1.-w*1.6,1.-w*.5,sp)*mix(.6,.95,vorn));c=mix(c,DU,smoothstep(.12,.03,ax)*smoothstep(.95,.6,y));}}
  else if(g<3.5){/* Unterflügel hell, vorn rostrahmfarben */if(ar<.5){c=WE*.85;}else{c=mix(CR*.95,WE*.8,hs(vec2(z,5.)));c=mix(c,BR*1.6,smoothstep(.20,.06,ax)*smoothstep(.15,.45,y)*.6);if(ar>2.5)c=mix(c,HB,.35);}}
  else if(g<4.5){/* Schwanz einfarbig silbergrau */if(un){c=WE*.72;c=mix(c,SG,smoothstep(.85,.97,y)*.4);}else{c=mix(SG*1.02,SH*.95,.4*ax);c=mix(c,WE*.8,smoothstep(.96,.99,y));}}
  else if(g<5.5)c=un?CR*.7:mix(DU,BR,r);
`,
      schaft: [.45, .36, .24], bauch: [.24, .12, .055], lid: [[.20, .14, .08], [.16, .11, .07]]
    },
    box: [[-32, 14], [-4, 34]]
  };
}

function FRAU() {
  return {
    ...bau2(), name: "Rohrweihe", laenge_cm: 53, spannweite_cm: 130, mcm: .2728, saat: 20261236,
    auge: { r: 1.02, iris: [178, 126, 42], pupille: .52 },
    schnabel: { GELB: [216, 178, 52], HORN: [80, 80, 88], SPITZ: [24, 20, 22], gross: .90 },
    kopffarbe({ x, y, a, z, r }) {
      let c = V.mi([226, 196, 134], [244, 222, 168], z), typ = 0, mc = [128, 92, 52], w = .4;
      if (z > .72) typ = 1;
      /* dunkler Streif durchs Auge bis in den Nacken */ const streif = auf(1.55, .9, Math.abs(y - .0 - .06 * x) + (r - .5) * .5) * auf(1.9, 1.0, x); c = V.mi(c, V.mi([66, 44, 30], [94, 66, 42], z), streif); if (streif > .5) typ = 0;
      const nacken = auf(-3.6, -5.2, x + (r - .5)); c = V.mi(c, [78, 52, 34], nacken); if (nacken > .5) typ = 0;
      const unten = auf(-3.8, -5.2, y + (r - .5) - .2 * x); c = V.mi(c, [92, 62, 40], unten);
      return { c, rand: [250, 232, 184], randb: .05, typ, mc, w, franse: .9, breit: .18, heb: .12, kehle: auf(-2.2, -3.4, y) };
    },
    farbe({ u, v, bein, z, r, zz }) {
      if (bein > .35) return { c: V.mi([78, 48, 30], [108, 68, 42], z), typ: 0, randb: 0, franse: 1, breit: .22, heb: .24 };
      if (v < -.2 && u < 1.8) return { c: V.mi([104, 68, 44], [134, 92, 60], z), typ: 0, franse: .8, breit: .34, heb: .1 };
      if (v > .30 - .12 * auf(5, 7, u)) { const nack = auf(5.6, 7.0, u); return { c: V.mi(V.mi([56, 36, 26], [84, 54, 36], z), [120, 86, 54], nack * .6), typ: 0, rand: [128, 88, 56], randb: mi(.1, .15, nack), franse: mi(.2, .6, nack), breit: mi(.42, .24, nack), heb: .2 }; }
      /* helles Brustschild */ const schild = auf(4.4, 4.9, u) * auf(6.2, 5.6, u) * auf(.1, -.4, v) * auf(.35, .75, r);
      return { c: V.mi(V.mi([70, 44, 30], [104, 66, 42], z), [208, 172, 114], schild * .85), typ: 1, mc: [52, 32, 22], w: .7, rand: [140, 94, 58], randb: .08, franse: .8, breit: .28, heb: .14, kehle: auf(5.4, 6.6, u) };
    },
    steiss: z => ({ c: V.mi([112, 72, 46], [140, 96, 62], z), typ: 0, randb: 0, franse: .8, breit: .3, heb: .14 }),
    buerzelfarbe: z => ({ c: V.mi([96, 62, 40], [132, 90, 58], z), typ: 0, rand: [164, 116, 76], randb: .1, franse: .35, breit: .24, heb: .08 }),
    schwanz: { mitte: 25.5, aussen: 23.0, B: 1.8, zu: 3.5, auf: 42, richtung: [-.72, -.69], flugfaecher: .45 },
    glsl: {
      konst: `const vec3 DU=vec3(.030,.018,.011),BR=vec3(.075,.038,.019),HB=vec3(.17,.090,.040),CR=vec3(.70,.50,.25),SW=vec3(.012,.010,.009),GB=vec3(.14,.09,.055);`,
      muster: `
  if(g<.5){/* Handschwingen dunkelbraun, unten am Ansatz heller */if(un){c=mix(GB*1.7,BR,.3);c=mix(c,DU,band(y,7.,.3,0.)*.6);c=mix(c,DU,smoothstep(.55,.8,y));}else{c=mix(DU*1.2,BR*.7,.4);c=mix(c,SW*1.4,smoothstep(.55,.8,y));}}
  else if(g<1.5||g>5.5){c=mix(DU*1.3,BR,hs(vec2(z,4.)));if(un)c=mix(c,GB,.4);else c=mix(c,HB*.8,smoothstep(.93,.99,kr)*.4);}
  else if(g<2.5){/* Deckfedern braun; vorn am Armflügel rahmfarbener Fleck */float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));c=mix(DU*1.4,BR*1.1,h1);c=mix(c,HB,smoothstep(.65,.95,max(r*smoothstep(.2,.6,y),y))*.5*h2);float schild=step(5.5,ar)*(1.-smoothstep(5.,7.,i))*smoothstep(.3,.55,h2);c=mix(c,mix(CR*.8,CR*1.1,h1),schild*(1.-smoothstep(.12,.03,ax)*.5));if(ar<1.5)c=mix(DU,BR,r*.6);}
  else if(g<3.5){c=mix(BR*.8,HB*.9,hs(vec2(z,5.)));if(ar<.5)c=GB;}
  else if(g<4.5){/* Schwanz warm braun */if(un){c=mix(HB*1.1,GB*1.6,.5);c=mix(c,DU,smoothstep(.9,.98,y)*.4);}else{c=mix(BR*1.3,HB*.95,.3+.4*ax);c=mix(c,DU*1.5,band(y*vL/25.,5.,.18,0.)*.2);c=mix(c,HB*1.3,smoothstep(.96,.99,y));}}
  else if(g<5.5)c=un?DU:mix(CR*.7,CR,r);
`,
      schaft: [.30, .20, .11], bauch: [.09, .048, .024], lid: [[.16, .11, .06], [.10, .07, .045]]
    },
    box: [[-32, 14], [-4, 34]]
  };
}
module.exports = kleid => bau(kleid, kleid === "w" ? FRAU() : MANN());
