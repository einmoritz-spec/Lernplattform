/* Kornweihe: gebaut auf dem Gerüst in rotmilan.js, hier steht nur, was die Weihen und die Kornweihe ausmacht.
   Schlank, lange Beine, langer Schwanz, lange Flügel, Eulengesicht mit Schleier, kleiner Schnabel. Männchen hell aschgrau mit weißem Bauch und schwarzen Handschwingen,
   Weibchen (kleid "w") oben braun, unten rahmfarben gestrichelt, Schwanz gebändert. Beide mit weißem Bürzel. Gaukelflug mit angehobenen Flügeln (V). */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bau } = require("./rotmilan.js");

/* was beide Weihen teilen: Bau und Verhalten */
function WEIHE() {
  return {
    beta: 3, hoch: -.6, kopf: { gross: .90, ort: [-.3, -.5] }, dick: [.84, .80, .78], schleier: true, nacken: 26.5,
    bein: { knie: [-.3, 12.1, 3.5], ferse: [-2.9, 5.8, 3.0], fuss: [-.1, .75, 2.8], hose: [2.7, 1.25], farbe: [232, 188, 40], lauf: [.42, .07, .12], zehen: [[.56, 2.6], [0, 3.3], [-.60, 2.5]] },
    fl: { LU: 1.08, LANG: 1.06, CH: .84, hand: .98, bug: -2.8, huelle: [.82, .80], finger: 5 },
    wesen: { gleiten: .65, gewichte: { ruetteln: 0 } },
    vh: { schlag: 2.8, ruettel: { anteil: 0, dauer: [3, 5] }, V: 620, flug: { hub: [.38, .12, .30], amp: [.52, .72, .36], hand: .26, faecher: [.35, .15, .9], pfeil: [.05, .12] } },
    ansichten: { seite: [0, 3, [-10, 18, 0], 28, {}], schraeg: [38, 6, [-6, 18, 0], 27, {}], links: [180, 3, [-10, 18, 0], 28, {}] }
  };
}

/* Gesicht: u, t vom Schleiermittelpunkt aus (schräg hinter und unter dem Auge), d Abstand im Oval, ring 1 auf dem Schleierrand */
const gesicht = (x, y) => { const u = (x + .1) * .95, t = y + .75, d = Math.hypot(u, t); return { d, ring: auf(.62, .2, Math.abs(d - 2.6)) * auf(1.6, .4, x) * auf(2.0, .7, y), innen: auf(2.35, 1.9, d) }; };

function MANN() {
  return {
    ...WEIHE(), name: "Kornweihe", laenge_cm: 46, spannweite_cm: 108, mcm: .2979, saat: 20261233,
    auge: { r: 1.08, iris: [240, 190, 36], pupille: .42 },
    schnabel: { GELB: [224, 190, 56], HORN: [78, 84, 96], SPITZ: [22, 24, 30], gross: .84 },
    kopffarbe({ x, y, a, z, r }) {
      const G = gesicht(x, y);
      let c = V.mi([140, 150, 160], [166, 175, 184], z), typ = 0, mc = [96, 104, 114], w = .6;
      const kehle = auf(-2.2, -3.4, y); c = V.mi(c, [176, 184, 192], kehle * .6);
      /* Zügel hell, Gesicht etwas dunkler, Schleier als feiner heller Rand mit dunkleren Schäften */
      c = V.mi(c, [112, 121, 132], G.innen * .65); c = V.mi(c, [214, 218, 222], auf(.7, 1.6, x) * auf(.9, .1, y) * auf(-1.8, -1.0, y) * .85);
      c = V.mi(c, [224, 230, 236], G.ring * .9); if (G.ring > .4) { typ = z > .8 ? 1 : 0; w = .3; mc = [120, 130, 142]; }
      c = V.mi(c, [96, 102, 110], auf(1.5, 1.0, a) * .55);
      return { c, rand: [200, 208, 216], randb: 0, typ, mc, w, franse: .92, breit: .17, heb: .12, kehle: kehle };
    },
    farbe({ u, v, bein, z, r }) {
      const weiss = V.mi([232, 232, 228], [246, 246, 242], z);
      if (bein > .35) return { c: weiss, typ: 0, randb: 0, franse: 1, breit: .22, heb: .24 };
      if (v < -.2 && u < 1.8) return { c: weiss, typ: 0, franse: .8, breit: .34, heb: .1 };
      /* oben und Brust aschgrau, scharf gegen den weißen Bauch abgesetzt */
      const brust = auf(4.55, 5.1, u + (r - .5) * .5);
      if (v > .30 - .12 * auf(5, 7, u)) return { c: V.mi([126, 137, 150], [148, 158, 170], z), typ: 0, rand: [170, 180, 190], randb: .1, franse: .35, breit: .34, heb: .18 };
      if (brust < .5) return { c: weiss, typ: 0, franse: .7, breit: .34, heb: .14 };
      return { c: V.mi([140, 150, 161], [164, 173, 182], z), typ: 0, rand: [176, 185, 193], randb: .08, franse: .7, breit: .28, heb: .14, kehle: auf(5.4, 6.6, u) };
    },
    steiss: z => ({ c: V.mi([236, 236, 232], [248, 248, 244], z), typ: 0, randb: 0, franse: .7, breit: .3, heb: .14 }),
    buerzelfarbe: z => ({ c: V.mi([232, 234, 232], [248, 248, 246], z), typ: 0, rand: [250, 250, 248], randb: .1, franse: .4, breit: .28, heb: .08 }),
    schwanz: { mitte: 27.0, aussen: 23.5, B: 1.7, zu: 3.5, auf: 38, richtung: [-.72, -.69], flugfaecher: .35 },
    glsl: {
      konst: `const vec3 GR=vec3(.22,.26,.31),GH=vec3(.33,.38,.43),GD=vec3(.11,.135,.17),SW=vec3(.010,.010,.012),WE=vec3(.84,.85,.83);`,
      muster: `
  bool buerzel=ar>3.5&&ar<4.5&&(abs(fract(i*.43)-z)<.002||abs(fract(.31+i*.43)-z)<.002||abs(fract(.62+i*.43)-z)<.002);
  if(g<.5){/* Handschwingen: außen ganz schwarz, innen grau; unten weiß mit schwarzen Spitzen */float schw=smoothstep(3.5,4.5,i);if(un){c=WE*.95;c=mix(c,SW*1.5,max(schw*smoothstep(.34,.48,y),smoothstep(.78,.88,y)));}else{c=mix(GR,GH,y*.6);c=mix(c,SW*1.3,max(schw*smoothstep(.22,.40,y+.05*ax),smoothstep(.80,.92,y)*.8));}}
  else if(g<1.5||g>5.5){/* Armschwingen: oben grau, unten weiß mit dunklem Hinterrand */if(un){c=WE*.92;c=mix(c,GD*.6,smoothstep(.72,.82,y)*(1.-step(5.5,g)));c=mix(c,WE*.8,smoothstep(.97,.995,y));}else{c=mix(GR*.92,GR*1.1,hs(vec2(z,4.)));c=mix(c,GD,smoothstep(.70,.85,y)*.75*(1.-step(5.5,g)));c=mix(c,GH*1.2,smoothstep(.93,.99,kr)*.5);}}
  else if(g<2.5){if(buerzel){c=WE;}else{c=mix(GR*.9,GR*1.15,hs(vec2(z,3.)));c=mix(c,GH*1.15,smoothstep(.75,.98,max(r*.98,y))*.45);if(ar<1.5)c=mix(GD*1.2,GR,r*.5);}}
  else if(g<3.5){/* Unterflügel weiß */c=WE*mix(.86,.98,hs(vec2(z,5.)));if(ar<.5)c*=.92;if(ar>4.5&&ar<5.5)c=mix(c,GD,smoothstep(.55,.9,y)*.4);}
  else if(g<4.5){/* Schwanz hellgrau, schwache Binden, außen weißlich */float k=abs(i);if(un){c=WE*.9;c=mix(c,GR,band(y*vL/25.,5.,.22,0.)*.35*smoothstep(.35,.6,y));}else{c=mix(GH*1.05,WE*.75,smoothstep(3.,5.,k));c=mix(c,GD*1.3,smoothstep(.80,.86,y)*smoothstep(.97,.92,y)*.45);c=mix(c,GD*1.4,band(y*vL/25.,5.,.18,0.)*.25*smoothstep(1.5,4.,k));c=mix(c,WE*.85,smoothstep(.965,.99,y));}}
  else if(g<5.5)c=un?WE*.8:mix(GD,GR,r);
`,
      schaft: [.42, .44, .46], bauch: [.80, .80, .78], lid: [[.20, .22, .24], [.14, .15, .17]]
    },
    box: [[-33, 14], [-4, 34]]
  };
}

function FRAU() {
  return {
    ...WEIHE(), name: "Kornweihe", laenge_cm: 51, spannweite_cm: 117, mcm: .2979, saat: 20261234,
    auge: { r: 1.08, iris: [196, 148, 52], pupille: .50 },
    schnabel: { GELB: [214, 180, 60], HORN: [72, 72, 80], SPITZ: [22, 20, 24], gross: .84 },
    kopffarbe({ x, y, a, z, r }) {
      const G = gesicht(x, y), creme = [232, 212, 172];
      let c = V.mi([104, 72, 46], [142, 102, 66], z), typ = 1, mc = [58, 38, 26], w = .6, franse = .9;
      /* dunkle Wange im Schleier */ c = V.mi(c, V.mi([82, 58, 42], [104, 76, 54], z), G.innen * .8);
      /* helle Brauen und heller Fleck unter dem Auge */ const braue = auf(.5, .15, Math.abs(y - 1.3 - .05 * x)) * auf(-2.2, -.8, x) * auf(2.4, 1.6, x), unter = auf(.55, .2, Math.abs(y + 1.35 - .1 * x)) * auf(-1.8, -.6, x) * auf(1.6, .9, x);
      const zuegel = auf(.8, 1.7, x) * auf(.8, 0, y) * auf(-1.6, -.9, y); const hell = Math.max(braue, unter, zuegel); c = V.mi(c, creme, hell * .9); if (hell > .4) typ = 0;
      /* Schleierrand: rahmfarben mit dunklen Strichen */ c = V.mi(c, creme, G.ring * (z > .2 ? .95 : .4)); if (G.ring > .4) { typ = z > .7 ? 1 : 0; w = .3; mc = [90, 60, 38]; }
      const kehle = auf(-3.3, -4.4, y); c = V.mi(c, V.mi([214, 184, 134], creme, z), kehle * .9); if (kehle > .4) { typ = 1; w = .8; mc = [92, 58, 34]; }
      c = V.mi(c, [70, 48, 34], auf(1.45, 1.05, a) * .6 * (1 - hell));
      return { c, rand: [200, 160, 110], randb: .05, typ, mc, w, franse, breit: .19, heb: .12, kehle };
    },
    farbe({ u, v, bein, z, r, zz }) {
      if (bein > .35) return { c: V.mi([214, 180, 130], [232, 204, 160], z), typ: z > .6 ? 1 : 0, mc: [140, 92, 54], w: .6, randb: 0, franse: 1, breit: .22, heb: .24 };
      if (v < -.2 && u < 1.8) return { c: V.mi([226, 204, 164], [240, 224, 192], z), typ: 0, franse: .8, breit: .34, heb: .1 };
      if (v > .30 - .12 * auf(5, 7, u)) { const nack = auf(5.2, 6.8, u); return { c: V.mi([66, 46, 32], [100, 70, 46], z), typ: 0, rand: V.mi([156, 110, 70], [214, 176, 126], zz()), randb: mi(.10, .2, nack), franse: mi(.2, .6, nack), breit: mi(.42, .24, nack), heb: .2 }; }
      const hals = auf(4.8, 6.2, u + (r - .5) * .7); return { c: V.mi(V.mi([224, 196, 148], [242, 222, 182], z), [212, 174, 120], hals), typ: 1, mc: V.mi([120, 76, 44], [92, 58, 36], hals), w: mi(1.0, 1.35, hals) * mi(.75, 1, auf(2.0, 4.2, u)), rand: [240, 218, 176], randb: .05, franse: .8, breit: mi(.30, .24, hals), heb: .14, kehle: auf(5.4, 6.6, u) };
    },
    steiss: z => ({ c: V.mi([228, 208, 170], [242, 228, 198], z), typ: 0, randb: 0, franse: .7, breit: .3, heb: .14 }),
    buerzelfarbe: z => ({ c: V.mi([234, 230, 218], [248, 246, 238], z), typ: 0, rand: [250, 248, 240], randb: .1, franse: .4, breit: .28, heb: .08 }),
    schwanz: { mitte: 27.0, aussen: 23.5, B: 1.75, zu: 3.5, auf: 40, richtung: [-.72, -.69], flugfaecher: .4 },
    glsl: {
      konst: `const vec3 DU=vec3(.042,.026,.016),BR=vec3(.11,.060,.030),HB=vec3(.24,.14,.070),CR=vec3(.66,.50,.30),WE=vec3(.84,.82,.74),SW=vec3(.012,.010,.009),GB=vec3(.19,.13,.085);`,
      muster: `
  bool buerzel=ar>3.5&&ar<4.5&&(abs(fract(i*.43)-z)<.002||abs(fract(.31+i*.43)-z)<.002||abs(fract(.62+i*.43)-z)<.002);
  if(g<.5){/* Handschwingen gebändert, außen dunkel */float fin=vF.z;if(un){c=mix(CR*.95,WE,.4);c=mix(c,DU*1.4,band(y,6.5,.38,0.)*.9);c=mix(c,DU,smoothstep(.76,.88,y));}else{c=mix(BR*.8,GB,.4);c=mix(c,DU*.8,band(y,6.5,.38,0.)*.8);c=mix(c,DU*.8,smoothstep(.65,.85,y));}}
  else if(g<1.5||g>5.5){if(un){c=mix(CR*.75,GB*1.2,.4);c=mix(c,DU*1.3,band(y,4.,.42,0.)*.85*(1.-step(5.5,g)));c=mix(c,CR*.8,smoothstep(.97,.995,y));}else{c=mix(BR*.62,BR*.95,hs(vec2(z,4.)));c=mix(c,DU*.8,band(y,4.5,.36,0.)*.45);c=mix(c,HB*1.2,smoothstep(.92,.99,kr)*.6);}}
  else if(g<2.5){if(buerzel){c=WE;}else{float h1=hs(vec2(z,3.)),h2=hs(vec2(z,8.));c=mix(DU*1.2,BR*.9,h1*.8);float hell=step(2.5,ar)*step(ar,4.5)*step(.45,h2);vec3 sa=mix(HB,CR,hell);float w=mix(.13,.34,hell),sp=max(r*smoothstep(.2,.6,y),smoothstep(.55,1.,y));c=mix(c,sa,smoothstep(1.-w*1.6,1.-w*.5,sp)*mix(.6,.95,hell));c=mix(c,DU,smoothstep(.12,.03,ax)*smoothstep(.95,.6,y));if(ar<1.5)c=mix(DU,DU*1.5,r);}}
  else if(g<3.5){if(ar<.5){c=CR*.9;c=mix(c,DU*1.4,band(y,4.5,.4,z)*.85);}else{c=mix(CR*.85,HB*1.3,hs(vec2(z,5.)));c=mix(c,BR*.8,smoothstep(.20,.06,ax)*smoothstep(.15,.45,y));if(ar>4.5&&ar<5.5)c=mix(c,DU*1.4,.55);}}
  else if(g<4.5){/* Schwanz braun mit vier bis fünf dunklen Binden */float b=band(y*vL/27.,5.2,.40,0.);if(un){c=mix(CR*.9,WE*.85,.4);c=mix(c,DU*1.5,b*.85*smoothstep(.15,.3,y));}else{float k=abs(i);c=mix(GB*1.15,CR*.8,smoothstep(2.5,5.,k));c=mix(c,DU,b*.9*smoothstep(.12,.25,y));c=mix(c,CR*.9,smoothstep(.96,.99,y));}}
  else if(g<5.5)c=un?CR*.6:mix(DU,BR,r);
`,
      schaft: [.40, .30, .18], bauch: [.62, .46, .26], lid: [[.16, .11, .06], [.12, .085, .05]]
    },
    box: [[-33, 14], [-4, 34]]
  };
}
module.exports = kleid => bau(kleid, kleid === "w" ? FRAU() : MANN());
module.exports.WEIHE = WEIHE;
