/* Rebhuhn. Gemeinsames Gerüst in _huehner.js. Rundes Feldhuhn: orangebraunes Gesicht, grau fein gewellte Brust und Halsseiten, braune Oberseite mit feinen Querwellen,
   Flügeldecken mit hellen Schaftstrichen, breite rostrote Flankenbänder, dunkelbrauner Hufeisenfleck auf dem hellen Bauch, rostroter Schwanz, kurzer Schnabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
const GRAU = [136, 132, 128], GRAU_D = [108, 106, 104], BRAUN = [132, 108, 82], BRAUN_D = [78, 58, 40], ROST = [122, 58, 34], ORANGE = [152, 92, 58], HELL = [206, 200, 188], HUF = [72, 36, 24];
/* der ganze Vogel sitzt um TIEF niedriger (kurze Beine), die Zeichnung rechnet es zurück */
const TIEF = 1.3;
/* x, y vom Auge aus im Kopfmaß: Gesicht und Kehle orange, Scheitel braun mit hellen Strichen, Nacken und Halsseiten grau */
function kopffarbe({ x, y, z, r }) {
  /* weiche Grenze: die Federfarbe geht über ein kurzes Stück von Orange in Grau oder Braun über */
  const g = x + (r - .5) * .7, h = y + (z - .5) * .5;
  const weich = Math.max(auf(-1.7, -.5, g + 1.3 * auf(-2.6, -.6, y) * auf(.6, -.4, y) - .5 * auf(0, -2, y)) * auf(1.35, .65, h) * auf(-5.0, -4.2, y), auf(-3.2, -2.2, g) * auf(.95, .35, Math.abs(y - .25 + .12 * g)));
  const scheitel = h >= 1.0 || y > 0 && x < -1.6, nacken = auf(-2.0, -3.4, x + (r - .5)) * auf(-2.0, .4, y);
  let c, mc, typ = 2, w = 3.6;
  if (scheitel && x > -5.5) { c = V.mi([112, 94, 76], [94, 78, 62], z); mc = [138, 120, 98]; typ = z > .55 ? 1 : 0; w = .45; }
  else if (nacken > .5) { c = V.mi([118, 108, 94], [102, 94, 80], z); mc = [86, 76, 64]; }
  else { c = V.mi(GRAU, GRAU_D, z * .5); mc = GRAU_D; }
  c = V.mi(c, V.mi(ORANGE, [136, 82, 52], z), weich);
  return { c, mc: V.mi(mc, c, weich), typ: weich > .5 ? 0 : typ, w, randb: 0, franse: .8, breit: .25, heb: .12, kehle: auf(-.8, -2, y) };
}
const ruecken = ({ u, v, z, r }) => {
  if (u > 6.2 + (r - .5)) return { c: V.mi([128, 112, 90], [134, 126, 112], auf(6.4, 7.4, u)), typ: 2, w: 3, mc: [92, 78, 62], franse: .6, breit: .28, heb: .1 };
  return { c: V.mi(BRAUN, [150, 126, 96], z), typ: z > .86 ? 1 : 2, w: z > .86 ? .7 : 2.5 + r, mc: z > .86 ? [208, 188, 148] : BRAUN_D, randb: 0, franse: .45, breit: .38, heb: .12 };
};
/* Brust grau gewellt, Flanke hell mit rostroten Querbändern (liegen als Lage darüber), Bauch weißlich mit dunklem Hufeisen */
function unten({ p, u, v, z, r }) {
  const x = p[0] + (r - .5) * 1.1, y = p[1] + TIEF + (r - .5) * 1.0;
  /* kleines Hufeisen unten am Bauch, von vorn ein nach unten offenes U */
  const huf = Math.hypot((x - 6.4) / 3.6, (y - 11.0) / 2.3) < 1 && v < -.35 && !(Math.abs(p[2]) < 1.5 && y < 11.0);
  if (huf) return { c: V.mi(HUF, [96, 48, 30], z), typ: 0, franse: .6, breit: .4, heb: .08, randb: z > .7 ? .14 : 0, rand: [170, 130, 100] };
  const brust = x > 5.2 + .25 * (y - 18) && y > 13.0 - .1 * x;
  if (brust) return { c: V.mi(GRAU, [148, 142, 134], z), typ: 2, w: 4.6 + r, mc: GRAU_D, franse: .55, breit: .36, heb: .1, kehle: auf(5.6, 6.8, u) };
  if (y < 10.6 + .12 * Math.max(0, -x) || v < -.8) return { c: V.mi(HELL, [236, 232, 222], z), typ: 0, franse: .3, breit: .4, heb: .04 };
  /* Flanke: dieselben senkrechten Bänder wie in der Lage darüber */
  if (x > -5.5 && y < 20 && band(p[0], p[1] + TIEF)) return { c: V.mi(ROST, [138, 68, 40], z), typ: 0, franse: .25, breit: .34, heb: .06 };
  if (x < -7) return { c: V.mi([170, 150, 122], [190, 172, 144], z), typ: 2, w: 2.2, mc: BRAUN_D, franse: .3, breit: .38, heb: .04 };
  return { c: V.mi([172, 170, 164], [188, 184, 174], z), typ: 2, w: 3, mc: [128, 126, 124], franse: .6, breit: .36, heb: .1 };
}
const hose = ({ z }) => ({ c: V.mi(HELL, [190, 176, 152], z), franse: .45, breit: .3, heb: .06, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi([200, 184, 154], [222, 210, 184], z), typ: 0, franse: .2, breit: .42, heb: .02 });
const buerzel = ({ z }) => ({ c: V.mi([140, 114, 86], [158, 132, 100], z), typ: 2, w: 2.6, mc: [92, 58, 38], franse: .45, breit: .34, heb: .08 });
/* Flankenbänder: senkrecht, leicht nach hinten geneigt. Die Federn der Lage hängen nach unten, so schließen sie sich zu Bändern */
const band = (x, y) => ((((x + .2 * (y - 13) + .06 * (y - 13) ** 2) / 2.15) % 1) + 1) % 1 < .34;
function lagen({ lege, seite, z }) {
  for (const s of [1, -1]) for (let r = 0; r < 12; r++) for (let i = 0; i < 30; i++) {
    const y = 9.6 + r * .72 + (i % 2) * .38, x = -5.2 + i * .45 - .2 * (y - 13), vorn = 6.2 + .28 * (y - 13); if (x > vorn || x < -6 || y > 18.2 - Math.max(0, -x) * .25) continue;
    const rot = band(x, y) && x > -4.8 && y > 10.6, a = z();
    lege(seite(x, y - TIEF, s), [-.3, -1, 0], rot ? 1.6 : 1.7, rot ? { c: V.mi(ROST, [142, 70, 40], a), typ: 0, franse: .2, breit: .3, heb: .1, randb: 0 } : { c: V.mi([168, 164, 156], [188, 182, 170], a), typ: 2, w: 3.5, mc: [138, 134, 128], franse: .4, breit: .3, heb: .08, randb: 0 });
  }
}
const GLSL = {
  konst: huhn.HUHN_GLSL + `const vec3 BR=vec3(.155,.098,.052),BD=vec3(.052,.030,.017),HB=vec3(.56,.43,.25),RO=vec3(.30,.062,.018),RD=vec3(.13,.028,.010),GR=vec3(.16,.13,.10);`,
  muster: `
  if(g<.5){/* Handschwingen braun mit blassen Querbinden */if(un)c=mix(GR*1.1,HB*.7,band(y,7.,.3,z)*.5);else{c=mix(BD*1.5,BR*.9,hs(vec2(z,2.)));c=mix(c,HB*.8,band(y,7.,.28,z)*.8*smoothstep(.95,.8,y));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GR,HB*.7,band(y,6.,.3,z)*.5);else{c=mix(BD*1.6,BR,welle(x,y,9.,z)*.7+.1);c=mix(c,HB,band(y,4.,.14,z)*.7);c=mix(c,HB*1.15,strich(ax,y,.07)*.8);}}
  else if(g<2.5){/* Decken: fein gewellt, heller Schaftstrich, einzelne mit rostrotem Fleck */float h1=hs(vec2(z,3.));c=mix(BR*(.8+.5*h1),BD,welle(x,y,8.,z)*.65);
    float fl=step(.55,hs(vec2(z,7.)))*smoothstep(.35,.55,y)*smoothstep(.95,.75,y)*step(x,.15);c=mix(c,RD*1.2,fl*.85);c=mix(c,HB*1.25,strich(ax,y,.10));c=mix(c,BD,smoothstep(.10,.16,ax)*smoothstep(.24,.16,ax)*.35);}
  else if(g<3.5){c=mix(GR,HB*.85,hs(vec2(z,5.))*.6);c=mix(c,GR*.8,band(y,3.,.3,z));}
  else if(g<4.5){/* Schwanz rostrot, die mittleren braun gebändert */if(i<1.5){c=mix(BR*1.1,BD,welle(x,y,11.,z)*.7);c=mix(c,HB,band(y,5.,.12,z)*.6);}else{c=mix(RO,RD,hs(vec2(z,2.))*.5+.2*welle(x,y,5.,z));c=mix(c,HB*.9,smoothstep(.93,1.,kr)*.6);}if(un)c*=.85;}
  else if(g<5.5){c=mix(BD*1.4,BR,.5*(1.-r));c=mix(c,HB,strich(ax,y,.08));}
`,
  schaft: [.30, .22, .12], bauch: [.45, .40, .32], lid: [[.20, .075, .028], [.34, .15, .06]], glanz: [.55, .52, .48], hornglanz: .6,
  rund: [.40, .45, .55, .50, .85, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8]
};
/* Haltung nach Fotos: Körper etwas tiefer (kürzere Beine), Brust runder, Rücken in einem Zug vom Hals zum hängenden Schwanz */
const art = huhn({
    achse: [[-9.2, 13.6, 2.1, 2.5, 2.4], [-6.7, 13.6, 3.8, 4.3, 4.0], [-3.6, 13.8, 5.4, 5.8, 5.7], [0, 14.3, 6.4, 6.8, 6.8], [3.7, 15.5, 6.5, 7.1, 6.9], [6.9, 17.9, 5.4, 6.4, 5.8], [9.1, 21.7, 3.4, 4.2, 3.4], [10.2, 26.1, 2.5, 2.6, 2.5]],
    kopf: 1.03, kopfmitte: [11.6, 30.7], bug: [7.0, 19.4], flrichtung: [-.945, -.327], flsitz: .2,
    sk: { HUEFTE: [.2, 11.1], KNIE: [2.6, 8.7, 2.8], FERSE: [-.8, 4.2, 2.6], HALS_A: [7.6, 20.3], SCHWANZ: [-8.7, 14.1] }, kopffarbe, ruecken, unten, hose, steiss, buerzel, lagen, saat: 1,
    schwanzform: "kurz", schwanz: 10.6, faecher: 55, schwanzbreit: 2.3, schwanzrichtung: [-.998, -.063],
    horn: [156, 160, 148], spitz: [112, 108, 96], iris: [66, 36, 22], ring: [160, 90, 60], beinfarbe: [142, 132, 120],
    spann: 46 * 27 / 34.5,
    /* kurze schnelle Schritte; max zählt Schritte je Gang */
    vh: { gang: { schritt: 4.5, dauer: .26, hub: 1.8, ruck: .8, max: 9 } },
    gewichte: { picken: 5, sichern: 2.5, rufen: 1.2 } }, kleid);
/* graue Brust feiner befiedert, so wird die Wellung fein */
const { laenge: l0, abstand: a0 } = art.GF, brustnah = p => auf(3.5, 6.0, p[0]) * auf(13.0, 15.5, p[1] + TIEF) * auf(28.5, 25.5, p[1] + TIEF);
art.GF.laenge = (p, n, A) => l0(p, n, A) * (1 - .22 * brustnah(p));
art.GF.abstand = p => a0(p) * (1 - .2 * brustnah(p));
return { name: "Rebhuhn", laenge_cm: 30, spannweite_cm: 46, bezug_cm: 34.5, mcm: 0.3563, ...art, glsl: GLSL };
};
