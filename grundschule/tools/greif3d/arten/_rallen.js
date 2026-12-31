/* Gemeinsames der Rallen (Blässhuhn, Teichhuhn, Wasserralle): Flügel- und Schwanzmuster der großen Federn */
"use strict";
const { klemm, mi, auf, tafel } = require("../rechnen.js"), B = require("../bau.js");
const L3 = c => `vec3(${c.map(x => ((x / 255) ** 2.2).toFixed(4)).join(",")})`;
/* T: hs Handschwingen, as Armschwingen, spitze Endsaum der Armschwingen, deck Decken, rand Saum, ruecken Schulter und Bürzel, mitte dunkle Federmitte, schwanz, unter Unterflügel; streif: 0 glatt, 1 dunkle Federmitten */
const glsl = T => ({
  konst: `const vec3 HS=${L3(T.hs)},AS=${L3(T.as)},SP=${L3(T.spitze)},DE=${L3(T.deck)},RA=${L3(T.rand)},RU=${L3(T.ruecken)},MI=${L3(T.mitte)},SW=${L3(T.schwanz)},UN=${L3(T.unter)},VK=${L3(T.vorderkante || T.deck)};`,
  muster: `
  if(g<.5){c=un?UN:HS*(1.+.15*hs(vec2(z,2.)));if(!un&&i>8.5)c=mix(c,VK,.7);}
  else if(g<1.5){c=un?UN*1.2:AS;c=mix(c,SP,smoothstep(.94,.97,y)*smoothstep(.6,.9,falt));}
  else if((g>5.5&&g<7.5)||(g<2.5&&(ar>4.5))){c=RU*(.92+.16*hs(vec2(z,4.)));${T.streif ? "c=mix(c,MI,(1.-smoothstep(.55,.75,abs(ax/max(pr,.05))))*(1.-smoothstep(.95,1.,y)));" : ""}c=mix(c,RA,smoothstep(.72,.95,kr)*${(T.saum ?? .4).toFixed(2)});}
  else if(g<2.5){c=un?UN*1.3:DE*(.92+.16*hs(vec2(z,6.)));${T.streif ? "if(!un)c=mix(c,MI,(1.-smoothstep(.55,.75,abs(ax/max(pr,.05))))*step(.25,hs(vec2(z,8.))));" : ""}c=mix(c,RA,smoothstep(.78,.95,kr)*${(T.saum ?? .4).toFixed(2)});}
  else if(g<3.5)c=VK;
  else if(g<4.5){c=SW;c=mix(c,RA,smoothstep(.8,.95,r)*${(T.saum ?? .4).toFixed(2)});}
  else c=un?UN:mix(HS,DE,.5);
`
});
/* Stirnschild: liegt bündig auf Stirnhaut und Schnabelfirst (ohne eigenen Buckel und ohne Kerbe).
   o = { KM Kopfmitte in der Welt, KK Kopfgröße, form Schnabeltabellen { x, lang, kante, oben, breit }, ende Winkel oben (Bogenmaß um [7, 32.4] im Kopfmaß), breite [unten, Mitte] halbe Breite, dick, farbe } */
const schild = (art, o) => {
  const { KM, KK, form: S } = o, C = [7.0, 32.4], W = l => [KM[0] + KK * (l[0] - 6.2), KM[1] + KK * (l[1] - 33.4), KK * l[2]], Lm = p => [6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK];
  const first = x => { const t = (x - S.x) / S.lang; return 32 + tafel(S.kante, t) + tafel(S.oben, t); };
  /* Winkel, unter dem der First bei x = 10.4 liegt: dort beginnt der Schild */
  const F0 = Math.atan2(first(11.0) - C[1], 11.0 - C[0]), F1 = o.ende;
  const breite = f => { const u = klemm((f - F0) / (F1 - F0)), [a, b] = o.breite, w = u < .4 ? mi(a, b, auf(0, .4, u)) : b * Math.sqrt(Math.max(0, 1 - ((u - .4) / .6) ** 2.2)); return Math.max(.05, w); };
  const kahl0 = art.kahl;
  art.kahl = (p, A) => { if (kahl0(p, A)) return true; const l = Lm(p), f = Math.atan2(l[1] - C[1], l[0] - C[0]); return l[0] > C[0] && f > F0 - .1 && f < F1 - .06 && Math.abs(l[2]) < breite(f) * 1.04; };
  const schnabel0 = art.schnabel;
  art.schnabel = (feld, normal) => {
    const M = schnabel0(feld, normal), G = B.gitter(M), H = 30, w = 17, P = [], m = [];
    for (let i = 0; i < H; i++) { const u = i / (H - 1), f = mi(F0, F1, u), b = breite(f);
      for (let j = 0; j < w; j++) { const q = j / (w - 1) * 2 - 1, z = q * b;
        /* Abstand vom Drehpunkt: Haut, unten auch der Schnabelrücken */
        let r = 6.5; while (r > .5 && feld(W([C[0] + Math.cos(f) * r, C[1] + Math.sin(f) * r, z])) > 0) r -= .03;
        let rs = 8; while (rs > r) { const x = C[0] + Math.cos(f) * rs, y = C[1] + Math.sin(f) * rs, t = (x - S.x) / S.lang; if (t >= 0 && t <= 1 && y < first(x) - .3 * (z / Math.max(.2, tafel(S.breit, t))) ** 2) break; rs -= .03; }
        const R = Math.max(r, rs) + (o.dick || .1) * (1 - q ** 4) * (1 - .5 * u) + .07 - .22 * auf(.82, 1, Math.abs(q)) - .09 * auf(.16, 0, u) - .2 * auf(.9, 1, u);
        P.push(W([C[0] + Math.cos(f) * R, C[1] + Math.sin(f) * R, z])); m.push(W([C[0], C[1], z])); } }
    G(P, w, () => o.farbe, 6, i => m[i]);
    return M;
  };
  return art;
};
/* oberer Rücken bleibt am Rumpf: sonst steht beim Tauchen und Picken ein Zipfel hoch. H Punkt am Halsgrund, von dem an (nach oben vorn) die Halsknochen voll ziehen */
const ruhigerNacken = (art, H) => { const k0 = art.K.knochen; art.K.knochen = (p, seite) => { const r = k0(p, seite); if (r[1] > 6) return r; const w = auf(-3.5, 4.5, (p[0] - H[0]) * .45 + (p[1] - H[1]) * .89); if (w >= 1) return r; const k = (r[0] + r[2] * (r[1] - r[0])) * w, i = Math.min(5, Math.floor(k)); return [i, i + 1, k - i]; }; };
module.exports = { L3, glsl, schild, ruhigerNacken };
