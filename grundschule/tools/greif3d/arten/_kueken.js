/* Gemeinsames der Küken (Stockente, Blässhuhn, Haubentaucher): großer runder Kopf, Stummelflügel, kaum Schwanz, Dunen statt Federn. Keine eigene Art.
   K = { farbe({ p, x, y, kopf, v }) → RGB (x, y vom Auge aus im Kopfmaß, v 1 oben bis -1 unten), flaum Zahl der abstehenden Dunen, extra(wurf, haft) eigene Einzeldunen, grund RGB für die versteckten großen Federn } , dazu alles, was _schwimmer.js nimmt. */
"use strict";
const { mi, V, klemm, tafel, auf } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), R = require("./_rallen.js");
module.exports = (K, kleid) => {
const KM = K.kopfmitte, KK = K.kopf, AO = K.augenort || [7.3, 34.0];
const ort = p => ({ x: 6.2 + (p[0] - KM[0]) / KK - AO[0], y: 33.4 + (p[1] - KM[1]) / KK - AO[1] });
const faser = (c, z, f) => ({ c: V.mi(V.m(c, .86), V.mi(c, [255, 250, 225], .10), z), rand: V.mi(c, [255, 244, 200], .18), randb: .05, typ: 0, franse: 1, breit: .17, heb: .22, ...f });
const stirn = p => K.kahlStirn?.([6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK]);
const farbe = o => { const e = ort(o.p), c = K.farbe({ p: o.p, ...e, kopf: o.teil === "kopf", v: o.v, r: o.r }); return o.teil === "kopf" && stirn(o.p) ? { c: V.mi(c, V.m(c, .8), o.z * .5), typ: 0, franse: 0, breit: .4, heb: 0 } : faser(c, o.z); };
/* abstehende Dunen ringsum, damit der Umriss flauschig wird */
const zusatz = ({ feld, normal }) => {
  let n_ = 12345; const wurf = () => { n_ = (n_ + 0x6D2B79F5) | 0; let t = Math.imul(n_ ^ (n_ >>> 15), 1 | n_); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const Z = [], A = K.achse, hin = (c, d) => { let s = 0; while (s < 16 && feld(V.p(c, d, s)) < 0) s += .12; for (let i = 0; i < 3; i++) { const q = V.p(c, d, s); s -= feld(q) * .7; } return V.p(c, d, s); };
  const auge = [KM[0] + KK * (AO[0] - 6.2), KM[1] + KK * (AO[1] - 33.4)];
  const lege = (p, c, L, ab, breit) => { const n = normal(p), e = ort(p); if (stirn(p) || Math.hypot(p[0] - auge[0], p[1] - auge[1]) < (K.auge || 1) * 2.1 && Math.abs(p[2]) > 1) return; if (p[0] > KM[0] + 1.6 * KK && p[1] < KM[1] + 1.2 * KK && p[1] > KM[1] - 3.0 * KK) return;
    let t = [-1, -.25 + .5 * (wurf() - .5), (wurf() - .5) * .8]; t = V.p(t, n, -V.k(t, n)); const d = V.e(V.p(V.e(t), n, ab)), m = V.e(V.p(n, d, -V.k(n, d))), col = c || K.farbe({ p, ...e, kopf: Math.hypot(p[0] - KM[0], p[1] - KM[1]) < 4.2 * KK, v: n[1], r: .5 });
    Z.push([V.p(p, n, -.1), { d, n: m, L, f: faser(col, wurf(), { breit }) }]); };
  const N = K.flaum || 1500;
  for (let i = 0; i < N; i++) { const s = 1 + wurf() * (A.length - 1.001), j = Math.floor(s), f = s - j, a = A[j - 1 < 0 ? 0 : j - 1], b = A[j], c = [mi(a[0], b[0], f), mi(a[1], b[1], f), 0], t = V.e([b[0] - a[0], b[1] - a[1], 0]), w = wurf() * 2 * Math.PI;
    const p = hin(c, [-t[1] * Math.cos(w), t[0] * Math.cos(w), Math.sin(w)]); if (p[1] > 4) lege(p, null, 1.1 + .9 * wurf(), .25 + .5 * wurf(), .07 + .05 * wurf()); }
  for (let i = 0; i < N * .45; i++) { const h = wurf() * 2 - 1, w = wurf() * 2 * Math.PI, q = Math.sqrt(1 - h * h); lege(hin([KM[0], KM[1], 0], [q * Math.cos(w), h, q * Math.sin(w)]), null, .6 + .65 * wurf(), .18 + .45 * wurf(), .06 + .05 * wurf()); }
  const imSchnStirn = l => { const F = K.schnabelform, t = (l[0] - F.x) / F.lang; if (l[0] < F.ab || t > 1) return false; const k = 32 + tafel(F.kante, t), h = l[1] > k ? tafel(F.oben, t) : tafel(F.unten, t); return ((l[1] - k) / h) ** 2 + ((l[2] || 0) / tafel(F.breit, t)) ** 2 < .9; };
  /* Stirn über dem Schnabelansatz dicht bedecken (dort bliebe sonst glatte Haut sichtbar) */
  for (let i = 0; i < 700; i++) { const a = -.6 + 1.6 * wurf(), b = (wurf() - .5) * 2.0, c = [KM[0] + .4 * KK, KM[1] - .7 * KK, 0], p = hin(c, [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]), l = [6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK];
    if (K.kahlStirn?.(l) || imSchnStirn(l) || l[0] < 8.0 || l[0] > (K.stirnBis || 11)) continue; const n = normal(p), col = K.farbe({ p, ...ort(p), kopf: true, v: n[1], r: .5 }); let t = [-1, (l[1] - 32.3) * .6, p[2] * .45 / KK]; t = V.p(t, n, -V.k(t, n)); const d = V.e(V.p(V.e(t), n, .3)); Z.push([p, { d, n: V.e(V.p(n, d, -V.k(n, d))), L: .65 + .4 * wurf(), f: faser(col, wurf(), { breit: .2 }) }]); }
  /* dichter Ring aus breiten Dunen um die Schnabelwurzel, damit dort keine glatte Haut bleibt */
  const F = K.schnabelform, imSchn = l => { const t = (l[0] - F.x) / F.lang; if (l[0] < F.ab || t > 1) return false; const k = 32 + tafel(F.kante, t); const h = l[1] > k ? tafel(F.oben, t) : tafel(F.unten, t); return ((l[1] - k) / h) ** 2 + (l[2] / tafel(F.breit, t)) ** 2 < .9; };
  for (let i = 0; i < 2200; i++) { const x = 7.9 + (F.ab + .5 - 7.9) * wurf(), a = wurf() * 2 * Math.PI, p = hin([KM[0] + KK * (x - 6.2), KM[1] + KK * (32.4 - 33.4), 0], [0, Math.cos(a), Math.sin(a)]), l = [6.2 + (p[0] - KM[0]) / KK, 33.4 + (p[1] - KM[1]) / KK, p[2] / KK];
    if (imSchn(l) || K.kahlStirn?.(l) || Math.abs(feld(p)) > .2) continue; const n = normal(p), col = K.farbe({ p, ...ort(p), kopf: true, v: n[1], r: .5 }); let t = [-1, (l[1] - 32.4) * .4, l[2] * .4]; t = V.p(t, n, -V.k(t, n)); const d = V.e(V.p(V.e(t), n, .16)); Z.push([p, { d, n: V.e(V.p(n, d, -V.k(n, d))), L: .55 + .35 * wurf(), f: faser(col, wurf(), { breit: .3, franse: .7 }) }]); }
  if (K.extra) K.extra({ lege, hin, wurf, KM, KK });
  return Z;
};
const art = schwimmer({
  schwanz: 2.4, schwanzbreit: .8, federzahl: 8, faecher: 30, schwanzdecken: .36, flz: .32, flhoch: .45, flbreit: .36, fbreit: .5, arm: .34, hand: .4, tief: .28, spann: 16, schulter: .3, stufe: 0,
  pupille: .82, iris: [34, 22, 16], ring: [30, 24, 20], federn: .8,
  laenge: ({ kopf, L }) => mi(Math.min(L, 1.55), Math.max(.55, Math.min(L, 1.0)), kopf),
  ...K, farbe, zusatz,
  gewichte: { fliegen: 0, fluegelschlagen: 0, ...K.gewichte }
}, kleid);
R.ruhigerNacken(art, K.achse[6]);
/* die großen Schulter- und Bürzelfedern fallen weg, die Stummelflügel liegen im Flaum */
art.fl.SCHULTER = []; art.fl.BUERZEL = []; art.fl.FEDERN = [];
const G = K.grund, D = R.L3(G);
return { art, glsl: { konst: `const vec3 KU=${D};`, muster: `c=KU*(.85+.3*hs(vec2(z,2.)));`, schaft: [.05, .04, .03], bauch: K.bauch, lid: [[.006, .005, .004], [.03, .024, .02]], glanz: [.5, .5, .5], hornglanz: .45, rund: [.4, .4, .4, .5, .4, .4], kerbe: [1, 1, 1, 1, 1], atem: [22, 9] } };
};
