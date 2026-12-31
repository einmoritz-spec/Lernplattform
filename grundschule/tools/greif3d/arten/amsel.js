/* Amsel und Grundlage der übrigen Drosseln (ringdrossel, singdrossel, misteldrossel, wacholderdrossel, rotdrossel holen sich `bauen`).
   Gerüst in _drosseln.js. Gegenüber dem Rotkehlchen: schlanker und gestreckter Rumpf, kleinerer Kopf, langer Schwanz, kräftige Beine.
   Männchen schwarz mit orangegelbem Schnabel und gelbem Augenring, Weibchen ("w") dunkelbraun mit heller gestrichelter Kehle und verwaschen gefleckter Brust. */
"use strict";
const { mi, auf, V, klemm } = require("../rechnen.js"), drossel = require("./_drosseln.js");

const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: 1, breit: .22, heb: .08, ...extra });
/* sRGB 0..255 → vec3 linear für GLSL */
const lin = c => "vec3(" + c.map(v => Math.pow(v / 255, 2.2).toFixed(4)).join(",") + ")";
/* Flügel und Schwanz. F: hand, handS (Saum außen), arm, armS, schirm, schirmS, deck, deckS (Saum), deckT (helle Spitze der großen und mittleren Decken, sonst wie deck),
   klein (kleine Decken und Schultern), buerzel, unter (Unterflügeldecken), schwinge (Schwingen von unten), schwanz, schwanzS, ecke (helle Spitzen der äußeren Steuerfedern) */
const glsl = (F, extra = {}) => ({
  konst: ["hand", "handS", "arm", "armS", "schirm", "schirmS", "deck", "deckS", "deckT", "klein", "buerzel", "unter", "schwinge", "schwanz", "schwanzS", "ecke"]
    .map(n => `const vec3 F_${n}=${lin(F[n] || F[{ deckT: "deck", ecke: "schwanz", deckS: "deck", handS: "hand", armS: "arm", schirmS: "schirm", schwanzS: "schwanz", buerzel: "klein" }[n]])};`).join(""),
  muster: `
  float h1=hs(vec2(z,3.));float au=step(0.,x);
  if(g<.5){if(un)c=mix(F_schwinge,F_schwinge*.6,smoothstep(.6,1.,y));else{c=F_hand*(.85+.25*h1);c=mix(c,F_handS,au*smoothstep(.55,.85,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(F_schwinge,F_schwinge*.7,smoothstep(.5,1.,y));else{if(g>5.5){c=F_schirm*(.88+.22*h1);c=mix(c,F_schirmS,smoothstep(.55,.88,r)*.85);}else{c=F_arm*(.85+.25*h1);c=mix(c,F_armS,au*smoothstep(.45,.85,r)*.85);}}}
  else if(g<2.5){if(un)c=F_unter;else if(ar>9.5)c=F_buerzel;else if(ar<1.5){c=F_hand*(.9+.2*h1);c=mix(c,F_handS,au*smoothstep(.6,.9,r)*.6);}else if(ar<3.5){c=F_deck*(.9+.2*h1);c=mix(c,F_deckS,smoothstep(.6,.92,r)*.8);c=mix(c,F_deckT,smoothstep(.80,.90,y)*(1.-smoothstep(.55,.95,r)));}else c=F_klein*(.85+.3*h1);}
  else if(g<3.5)c=F_unter*(.85+.3*hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=mix(F_schwanz,F_schwinge,.45);else{c=F_schwanz*(.85+.25*h1);c=mix(c,F_schwanzS,au*smoothstep(.6,.9,r));}c=mix(c,F_ecke,smoothstep(.86,.93,y)*step(3.5,i));}
  else if(g<5.5)c=un?F_unter:F_hand;
`,
  schaft: [.03, .025, .022], bauch: [.45, .38, .30], lid: [[.10, .05, .025], [.22, .12, .06]], glanz: [.35, .35, .35], hornglanz: .34,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13], ...extra
});

/* Körperform der Amsel; Werte in S überschreiben sie */
const FORM = {
  breit: 1, senk: 2.4, kopf: 1.13, kopfmitte: [11.2, 28.3],
  achse: [[-11, 12.8, 1.6, 1.8, 1.9], [-8.7, 13.5, 3.0, 3.2, 3.2], [-5.8, 14.4, 4.5, 5.3, 4.6], [-2.4, 15.6, 5.8, 7.0, 5.8], [1.2, 17.2, 6.6, 8.0, 6.5], [4.6, 19.4, 6.6, 7.9, 6.5], [7.4, 22.0, 5.9, 6.6, 5.7], [9.2, 24.8, 4.9, 4.8, 4.6]],
  sk: { HALS_A: [5.8, 19.6], SCHWANZ: [-10.4, 12.9] }, bug: [6.4, 20.9], flrichtung: [-.925, -.38], schwanzrichtung: [-.962, -.272], flbreit: 1.0, flschulter: [2.4, 2.2, 3.2],
  auge: .92, augenort: [7.55, 33.55], ringbreit: .36, mundwinkel: 8.5,
  schnabelform: { lang: 4.7, hoch: .86, tief: .66, dick: .76, first: 1.8, kinn: 1.2, haken: .16 },
  flz: .75, hand: .72, spann: 38.9, vh: { lied: "floete", flink: 2, schlag: 9, bogenflug: .3, schwanzwippen: .8, schwanzzucken: 1, fluegelzucken: 2 }, schwanz: 20.5, schwanzbreit: 1.75, stufe: .12, faecher: 44, lauf: .98, fuss: 1.06, schenkel: 1.7
};
/* den ganzen Rumpf um S.senk tiefer setzen (kürzere sichtbare Beine) */
function senken(S0) {
  /* S.dreh: ganze Haltung um die Hüfte aufrichten (Grad), der Kopf bleibt waagrecht */
  const a = (S0.dreh || 0) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), um = q => [co * q[0] - si * q[1], si * q[0] + co * q[1]], H = [.2, 13.4];
  const R = q => { const r = um([q[0] - H[0], q[1] - H[1]]); return [H[0] + r[0], H[1] + r[1], ...q.slice(2)]; };
  const S = !a ? S0 : { ...S0, achse: S0.achse.map(R), kopfmitte: R(S0.kopfmitte), bug: R(S0.bug), flrichtung: um(S0.flrichtung), schwanzrichtung: um(S0.schwanzrichtung), sk: { ...S0.sk, HALS_A: R(S0.sk.HALS_A), SCHWANZ: R(S0.sk.SCHWANZ) } };
  const d = S.senk || 0, p = a => [a[0], a[1] - d, ...a.slice(2)];
  return { ...S, achse: S.achse.map(p), kopfmitte: p(S.kopfmitte), bug: p(S.bug), sk: { ...S.sk, HUEFTE: p([.2, 13.4]), KNIE: p([2.2, 12.0, 3.2]), FERSE: [-2.0, 7.7 - .6 * d, 2.7], HALS_A: p(S.sk.HALS_A), SCHWANZ: p(S.sk.SCHWANZ) } };
}
const GRUND = { name: "", laenge_cm: 25, spannweite_cm: 36, saat: 21 };
/* art: { name, laenge_cm, spannweite_cm, saat, S (Maße und Farbfunktionen), F (Flügelfarben, sRGB), extra (GLSL-Werte) } */
function bauen(art, kleid) {
  const A = { ...GRUND, ...art }, S = senken({ ...FORM, ...A.S, spann: +(A.spannweite_cm * 27 / A.laenge_cm).toFixed(1), saat: A.saat });
  const G = drossel(S, kleid);
  G.fl.buerzelAr = 10;
  /* Unterschwanzdecken (die ersten vier Reihen zu je sieben) kürzer, damit nichts seitlich hinausfranst */
  const reihen = G.GF.reihen;
  G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 28 ? [e[0], { ...e[1], L: e[1].L * .7 }] : e) };
  return { name: A.name, laenge_cm: A.laenge_cm, spannweite_cm: A.spannweite_cm, mcm: +(16 / A.laenge_cm).toFixed(4), ...G, glsl: glsl(A.F, A.extra) };
}

/* ==================== Amsel ==================== */
function amsel(kleid) {
  const w = kleid === "w";
  let S, F;
  if (!w) {
    const sw = z => V.mi([24, 23, 27], [38, 37, 43], z), f = (z, ex = {}) => feder(sw(z), { randb: .08, rand: [50, 50, 60], franse: .75, ...ex });
    S = {
      kopffarbe: ({ y, z }) => feder(V.mi([21, 20, 24], [33, 32, 37], z), { franse: .8, breit: .19, kehle: auf(-2.0, -2.8, y) * .6 }),
      ruecken: ({ z }) => f(z), unten: ({ z, u }) => f(z, { kehle: auf(5.6, 6.6, u) * .5 }), hose: ({ z }) => f(z, { franse: 1, breit: .2 }), steiss: ({ z }) => f(z), buerzel: ({ z }) => f(z, { franse: .6 }),
      iris: [44, 26, 16], pupille: .68, ring: [245, 176, 32], ringaussen: [232, 150, 24], ringbreit: .55, augeextra: { glanz: .8 },
      schnabelfarbe: (t, h, oben) => V.mi(V.mi([226, 122, 14], [250, 170, 26], auf(0, .55, t)), [238, 158, 36], auf(.75, 1, t) + (oben ? 0 : .2)),
      lippe: [232, 140, 20], rachen: [222, 140, 50], zunge: [220, 130, 60], beinfarbe: [74, 54, 44]
    };
    F = { hand: [46, 41, 41], handS: [80, 72, 68], arm: [38, 35, 38], armS: [68, 64, 68], schirm: [32, 31, 35], schirmS: [56, 55, 63], deck: [28, 27, 31], deckS: [44, 44, 52], klein: [28, 27, 32], unter: [46, 43, 44], schwinge: [70, 65, 64], schwanz: [27, 26, 30], schwanzS: [40, 40, 46] };
  } else {
    const BR = [72, 56, 44], BRD = [58, 46, 38], BRUST = [98, 73, 53], HELL = [150, 130, 108], FL = [48, 36, 28];
    const br = z => V.mi(BR, BRD, z), f = (c, ex = {}) => feder(c, { randb: .05, rand: V.mi(c, [128, 100, 72], .35), franse: .85, ...ex });
    /* Brust: rotbraun getönt, weiche dunkle Tropfen; zum Bauch dunkler graubraun */
    const vorn = (u, v, z, r) => { const brust = auf(2.0, 3.8, u + (r - .5)), c = V.mi(V.mi([80, 65, 54], [66, 53, 44], z), V.mi(BRUST, [110, 82, 58], z), brust); return f(c, { typ: z < .2 + .3 * brust && v < .15 ? 3 : 0, mc: V.mi(FL, c, .25 + z * .7), breit: .25, franse: .7, kehle: auf(5.6, 6.6, u) }); };
    S = {
      kopffarbe: ({ x, y, z, r }) => {
        const yy = y + (r - .5) * .35;
        if (yy < -1.55 && x > -2.6) { const bart = Math.abs(yy + 2.15 + .3 * x - .2) < .26 && x > -1.8; return feder(bart ? FL : V.mi(HELL, [150, 124, 100], z), { typ: !bart && z < .6 ? 1 : 0, mc: FL, w: 1.8, franse: .85, breit: .2, kehle: auf(-2.0, -2.8, y) }); }
        const ue = Math.exp(-Math.pow((y - 1.05) / .35, 2)) * auf(-3.0, -1.8, x) * auf(1.6, .8, x);
        return feder(V.mi(V.mi(br(z), [110, 88, 68], ue * .7), [96, 74, 56], auf(-.2, -1.4, y) * .7), { typ: y < .2 && x < -.6 && z < .3 ? 1 : 0, mc: [140, 112, 86], w: 2.4, franse: .85, breit: .2 });
      },
      ruecken: ({ z }) => f(br(z)), unten: ({ u, v, z, r }) => vorn(u, v, z, r), hose: ({ z }) => f(V.mi([86, 68, 54], BRD, z), { franse: 1 }), steiss: ({ z }) => f(V.mi([88, 72, 60], [70, 56, 46], z)), buerzel: ({ z }) => f(br(z), { franse: .6 }),
      iris: [48, 28, 16], pupille: .68, ring: [160, 126, 80], ringaussen: [120, 94, 66], ringbreit: .42, augeextra: { glanz: .8 },
      schnabelfarbe: (t, h, oben) => V.mi(oben ? [104, 74, 44] : [196, 134, 46], [56, 44, 34], auf(.55, 1, t) * (oben ? 1 : .7)),
      lippe: [180, 128, 56], rachen: [200, 132, 60], beinfarbe: [96, 68, 50]
    };
    F = { hand: [68, 51, 37], handS: [108, 84, 60], arm: [72, 54, 40], armS: [112, 86, 62], schirm: [74, 56, 42], schirmS: [108, 84, 62], deck: [70, 53, 40], deckS: [104, 81, 60], klein: [78, 59, 44], unter: [128, 94, 66], schwinge: [112, 92, 76], schwanz: [52, 39, 31], schwanzS: [74, 57, 44] };
  }
  return bauen({ name: "Amsel", laenge_cm: 25, spannweite_cm: 36, saat: 21, S, F }, kleid);
}
module.exports = kleid => amsel(kleid);
Object.assign(module.exports, { bauen, feder, FORM, glsl });
