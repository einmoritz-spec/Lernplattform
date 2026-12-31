/* Gemeinsames der Segler (mauersegler, alpensegler), keine eigene Art. Leben in der Luft, die App zeigt sie nur fliegend: die Körperachse liegt waagerecht (vh.nick 0),
   torpedoförmiger Rumpf ohne Hals, breiter flacher Kopf mit winzigem Schnabel und großem, tief liegendem Auge, kurzer Gabelschwanz, Sichelflügel mit sehr kurzem Arm
   und extrem langer Hand (äußerste Handschwinge am längsten, glatte Hinterkante), Füße im Gefieder.
   Maße in Bauplan-cm (der Vogel ist 54 lang), Schnabelspitze bei x = 23, Gabelspitzen bei x = -31, Blick +x, oben +y, rechte Seite +z.
   Umriss von unten gemessen an Fotos: halbe Spannweite 1,15 bis 1,2 Längen, Flügeltiefe am Rumpf .3, in der Flügelmitte .22 Längen. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich, wuerfel } = B;
require("../../../js/greif3d.js");
module.exports = (S, kleid) => {
const BR = S.breit || 1, TIP = 23, CY = 6;

/* ==================== 1. Körper: eine glatte Zigarre, der Kopf geht ohne Absatz in den Rumpf über ==================== */
const ACHSE = [[-15, 6.2, 1.1, 1.1, 1.8], [-10, 6.1, 2.5, 2.5, 3.8], [-4, 6, 4.4, 4.7, 5.7], [2, 6, 5.6, 6.1, 6.8], [7, 6, 5.7, 6.1, 6.9], [11, 6.05, 5.1, 5.4, 6.3], [14, 6.1, 4.5, 4.7, 5.6], [17, 6.2, 3.9, 3.8, 5.1], [19.2, 6.0, 2.7, 2.5, 3.7]].map(a => [a[0], a[1], a[2] * BR, a[3] * BR, a[4] * BR]);
const SK = { HUEFTE: [-3, 4.6], KNIE: [-1.6, 4.0, 1.8], FERSE: [-4.6, 3.2, 1.6], FUSS: [-2.6, 1.6, 1.5], HALS_A: [8, 6], HALS_TA: [1, 0], HALS_H: [15, 6.2], HALS_TH: [1, 0], SCHWANZ: [-11, 6.2], KIEFER: [19, 5.2], SCHNABEL: [21.6, 5.4], ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const { lage, rumpf } = B.achse(ACHSE);
function kopf(p) { const q = [p[0], p[1], Math.abs(p[2])], b = BR;
  let d = kugel(p, [16.6, 6.15, 0], [3.9, 3.7, 5.0 * b]); d = weich(d, kugel(p, [19.0, 5.9, 0], [2.8, 2.45, 3.6 * b]), 1.4);
  d = weich(d, kegel(p, [19.4, 5.75, 0], [20.9, 5.55, 0], 1.6, .6)[0], 1.0); d = weich(d, kegel(q, [20.2, 7.2, 1.7 * b], [16.6, 8.2, 3.7 * b], .42, .5)[0], 1.0);
  d = -weich(-d, kugel(q, [18.3, 6.65, 5.0 * b], [1.7, 1.2, 1.5]), .8); return d; }
const bein = (p, s) => kegel(p, [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * s], [SK.FERSE[0], SK.FERSE[1], SK.FERSE[2] * s], 1.2, .8);
const genau = p => { let d = rumpf(p); if (p[0] > 12) d = weich(d, kopf(p), 1.6); return d; };
const KISTE = [[-20, 26], [-3, 16], [-10, 10]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Mund bleibt geschlossen: der Winkel liegt ganz vorn, so wird die Haut nicht aufgeschnitten */
const WK = 22.9, SPALT = [[23, 5.0], [21.6, 5.3], [20.4, 5.25], [WK, 4.95], [16, 4.6]];
const spalt = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
const kiefer = (x, unten) => unten ? auf(19, 20.5, x) : 0;
function knochen(p, seite) {
  if (p[0] < -8) return [0, 10, auf(-8, -14, p[0])];
  if (p[0] < 7) return [0, 0, 0];
  const k = auf(7, 16.5, p[0]) * 6, i = Math.min(5, Math.floor(k));
  if (k > 5.9 && p[0] > 19.5) { const u = seite === undefined ? p[1] < spalt(p[0]) : seite < 0; return [6, 7, kiefer(p[0], u)]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL: WK, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: großes dunkles Auge, winziger breiter Schnabel mit kleinem Haken ==================== */
function auge(feld, normal) { const x = 18.45, y = 6.6; let z = 8; while (feld([x, y, z]) > 0 && z > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .5 + .34, n[1] * .25 - .04, n[2] * .9 + .12]), r = (S.auge || 1.05) * 1; return { ort: [x, y, z + .14], n: N, m: V.p([x, y, z + .14], N, -.78 * r), r, iris: [52, 34, 24], pupille: .68 }; }
const HORN = [22, 19, 20], BL = S.schnabel || 1;
const FIRST = [[19.9, 6.55], [21.0, 6.3], [22.0, 6.02], [22.7, 5.72], [23.05, 5.3], [23.0, 4.95]], KANTE = [[19.8, 5.1], [20.8, 5.25], [21.7, 5.3], [22.3, 5.18], [22.75, 5.05], [22.96, 4.93]], BREIT = [[1.7], [1.05], [.62], [.34], [.17], [.02]];
const UNTEN = [[19.6, 4.95, 4.2, 1.5], [20.8, 5.15, 4.65, .85], [21.8, 5.22, 4.92, .34], [22.4, 5.14, 5.02, .06]];
const lang = x => x > 20 ? 20 + (x - 20) * BL : x;
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] }, G = B.gitter(M);
  { const P = [], w = 21, H = 36, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 5, f = kurve(FIRST, u), k = kurve(KANTE, u), b = kurve(BREIT, u)[0]; for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), s = Math.sin(a), c = Math.cos(a), e = Math.pow(s, .8); P.push([lang(mi(k[0], f[0], e)), mi(k[1], f[1], e), b * Math.sign(c) * Math.pow(Math.abs(c), .7)]); m.push([lang(mi(k[0], f[0], .3)), mi(k[1], f[1], .3), 0]); } }
    G(P, w, (p, i) => V.mi([48, 38, 32], HORN, auf(20, 21, p[0])), 6, i => m[i]); }
  { const P = [], w = 15, m = []; UNTEN.forEach(([x, o, u, b]) => { for (let j = 0; j < w; j++) { const a = Math.PI * j / (w - 1), e = Math.pow(Math.sin(a), .75); P.push([lang(x), mi(o, u, e), b * Math.cos(a)]); m.push([lang(x), o, 0]); } }); G(P, w, () => [40, 33, 30], 7, i => m[i]); }
  /* Lider: schmaler, dunkler Lidring, das Auge liegt tief unter dem Brauenwulst */
  const A = auge(feld, normal), f0 = A.r / 1.06; for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), w = 12, H = 49, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.m(V.p(V.m(X, co * .82), Y, si * mi(.74, .66, auf(-.2, .4, si)) - co * vs * .05), f0), rho = V.l(d), h = Math.sqrt(Math.max(.01, A.r ** 2 - rho ** 2)), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < w; j++) { const t = j / (w - 1), br = mi(.3, .24, o1) * f0, k = klemm(t / .5), aus = t < .55 ? br * k / 1.1 : br * (1 + (t - .55) * 2.2), hoch = Math.max(h - .06, t < .1 ? 0 : .80 * A.r - .07) + .10 * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .6) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) + .05); g[2] *= s; p = V.mi(p, g, auf(.7, 1.0, t)); } if (t > .1 && t < .7) { const g = [p[0], p[1], Math.abs(p[2])], d = .03 - feld(g); if (d > 0) { const q = V.p(g, normal(g), d); q[2] *= s; p = q; } } P.push(p); m.push(c); f.push(t < .12 ? [20, 15, 12] : V.mi([74, 58, 48], [52, 42, 36], auf(.3, 1, t))); } } G(P, w, (p, i) => f[i], 6, i => m[i]); }
  return M;
}
const kahl = (p, A) => Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < A.r * .9 || p[0] > 20.9 && p[1] > 4.5 && p[1] < 6.5 && Math.abs(p[2]) < 1.3;

/* ==================== 3. Kleingefieder: kurz, glatt nach hinten ==================== */
const nah = (p, A) => Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]);
const laenge = (p, n, A) => { const L = linear([[-15, 2.6], [-8, 2.5], [2, 2.25], [9, 1.9], [13, 1.45], [16, 1.05], [19, .72], [21, .45]], p[0]); return mi(Math.min(L, .38), L, auf(1.1, 2.4, nah(p, A))); };
const abstand = p => mi(.25, .175, auf(9, 17, p[0]));
function strich(p, n, A) {
  let d = [-1, -.08, 0]; const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], le = V.l(e); d = V.p(d, V.e(e), .9 * auf(2.4, 1.1, le));
  return V.e(V.p(d, n, -V.k(d, n)));
}
function farbe(p, n, A, zz) {
  const z = zz(), r = rausch(p[0] * .7 + 9, p[1] * .7, p[2] * .7 + 40), r2 = rausch(p[0] * 2.1, p[1] * 2.1 + 7, p[2] * 2.1);
  return S.kleingefieder({ d: TIP - p[0] + (r2 - .5) * .9, v: (p[1] - CY) / (5.6 * BR) + (r - .5) * .1, z, r, q: Math.abs(p[2]) / (7 * BR), auge: nah(p, A), p });
}
function reihen(feld, normal) {
  const R = [], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  /* Ober- und Unterschwanzdecken laufen über den Schwanzansatz aus */
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (const s of [1, -1]) for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const x = -7 - r * 2.1, a = (i + (r % 2) * .5 - 2.75) / 3 * 1.25, p = haft([x, CY + s * 3 * Math.cos(a), 3.4 * Math.sin(a)]), n0 = normal(p), d0 = [-1, -s * .04, -p[2] * .03], d = V.e(V.p(d0, n0, -V.k(d0, n0))), d1 = V.e(V.p(d, [-1, 0, 0], .8)), nn = V.e(V.p(n0, d1, -V.k(n0, d1)));
    R.push([p, { d: d1, n: nn, L: 3.6 + r * .35, fall: 0, f: S.decke({ z: z1(), oben: s > 0, d: TIP - x }) }]); }
  return R;
}

/* ==================== 4. Flügel: Umriss als Tafeln, die Federn folgen ihm ==================== */
/* offene Lage: X nach hinten ab x = 12, Y nach außen ab der Schulter (z = 3). Vorderkante VK und Hinterkante HK über Y */
const YS = (S.halb || 58), k = YS / 58, TF = S.tief || 1;
const VK0 = [[-4, -3.6], [3, -4.3], [9, -4.5], [16, -3.9], [24, -1.6], [32, 1.6], [40, 6], [47, 11], [53, 16.5], [58, 23]], HK0 = [[-4, 13.5], [3, 12.2], [9, 11.2], [16, 10.6], [24, 11.2], [32, 12.8], [40, 15.4], [47, 18.4], [53, 21], [58, 23.6]];
/* sichel kleiner 1: Flügel weniger weit nach hinten gebogen */
const vk = Y => -4.5 + (linear(VK0, Y / k) + 4.5) * (S.sichel || 1), hk = Y => vk(Y) + (linear(HK0, Y / k) - linear(VK0, Y / k)) * TF; /* die Flügeltiefe bleibt, auch bei weniger Sichel */
const ACHSE0 = [12, 6.4], AD = [-1, 0, 0].slice(0, 2), AN = [0, 1];
const HM = [[-4, 0], [6, .5], [14, .6], [22, .3], [30, 0], [42, -.6], [52, -.8]], HH = [[-5, 2.0], [0, 3.6], [6, 4.4], [12, 4.2], [18, 3.6], [24, 2.6], [32, 1.4], [52, .6]].map(a => [a[0], a[1] * BR]), HB = [[-5, 4.2], [0, 5.6], [5, 6.4], [10, 6.3], [16, 5.0], [22, 3.4], [28, 2.2], [36, 1.2], [52, .6]].map(a => [a[0], a[1] * BR]);
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB });
const WIN = (x0, y0, x1, y1) => Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, LANG = (x0, y0, x1, y1) => Math.hypot(x1 - x0, y1 - y0);
const FEDERN = (() => {
  const F = [], neu = (g, i, f, z, o, Be, extra = {}) => F.push({ g, i, f, z, o, B: Be, ...extra });
  const offen = (x0, y0, x1, y1, h) => ({ p: [x0, y0], w: WIN(x0, y0, x1, y1), L: LANG(x0, y0, x1, y1), h });
  const falt = (u1, a1, u0, a0, h) => ({ a: [u0, quer(Math.max(0, u0), a0)], b: [u1, quer(Math.max(0, u1), a1)], h });
  /* zehn Handschwingen: die äußerste ist die längste und bildet vorn die Spitze */
  const SPITZ = [18.5, 22.5, 26.5, 31, 35.5, 40.5, 45.5, 50.5, 54.8, 58], WURZ = [11, 12.5, 14, 16, 18.5, 21, 23.5, 26, 28.5, 31], BH = [2.4, 2.5, 2.6, 2.6, 2.55, 2.4, 2.2, 1.95, 1.7, 1.45];
  for (let i = 0; i < 10; i++) { const f = i / 9, y1 = SPITZ[i] * k, y0 = WURZ[i] * k, x1 = i === 9 ? vk(y1) + .4 : hk(y1) - .2, x0 = vk(y0) + mi(4.2, 1.6, f);
    neu(0, i, f, falt(21 + 19 * Math.pow(f, 1.4), mi(.5, .15, f), 7 + 5 * f, mi(-.3, -.1, f), .02 + .03 * f), offen(x0, y0, x1, y1, -.03 * i), BH[i] * TF, { finger: 0, weit: 1.4 }); }
  /* Armschwingen: kurz, ihre Spitzen setzen die Hinterkante ohne Stufe fort */
  const NA = 9; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), y1 = mi(-2, 16, f) * k, y0 = y1 - .4;
    neu(1, i, f, falt(mi(15, 22, f), mi(-.6, .3, f), 5 + 3 * f, mi(-.5, .4, f), .14 + .012 * i), offen(vk(y0) + 5.5, y0, hk(y1) - .1, y1, .02 + .02 * i), 2.5, { weit: 1.15 }); }
  /* Decken oben: vier Reihen von der Vorderkante nach hinten, innen lang, an der Hand kurz */
  const reihe = (art, n, y0, y1, vor, teil, Be, h, unten) => { for (let i = 0; i < n; i++) { const f = i / (n - 1), y = mi(y0, y1, f) * k + .5 * wuerfel(art * 17 + i, 2), v = vk(y), t = hk(y) - v, w = mi(2, 24, auf(14, 54, y)), B1 = Be * mi(1, .6, auf(.6, 1, f)), x0 = v + vor * t + .3 + B1 * Math.sin(w * Math.PI / 180) * 1.05 /* sonst ragt die Ecke der Federwurzel vor die Kante */, L = teil * t * (1 + .07 * wuerfel(art * 13 + i, 5));
    const rad = w * Math.PI / 180, o = { p: [x0, y], w, L: L / Math.max(.6, Math.cos(rad)), h: unten ? -.3 - .05 * art : h }; neu(unten ? 3 : 2, i, f, falt(7 + 13 * f + 2 * art % 5, mi(.8, .2, f) - .15 * art, 1 + 8 * f, mi(.8, .3, f) - .15 * art, unten ? .05 : .3 + .06 * art), o, B1, unten ? { art, unter: 1, weit: 1.2 } : { art, weit: 1.2 }); } };
  reihe(2, 26, -2, 51, .17, .54, 1.55, .30);
  reihe(3, 28, -2, 53, .06, .44, 1.3, .42);
  reihe(4, 30, -2, 54.5, .02, .28, 1.05, .52);
  /* Daumenfittich: unsichtbar klein am Handgelenk */
  for (let i = 0; i < 2; i++) neu(5, i, i, falt(9 - i, .9, 5, .9, .35), offen(vk(13 * k) + .7, 13 * k, vk(19 * k) + 1.2 + i, (19 - i) * k, .5), .6);
  /* Vorderkante: schmale Federn, die längs der Kante laufen und einander weit decken, so bleibt der Sichelbogen glatt */
  for (let i = 0; i < 26; i++) { const y0 = (-2 + i * 2.25) * k, y1 = Math.min(y0 + 9 * k, 57.5 * k), b = mi(.85, .4, i / 25); neu(2, i, i / 25, falt(8 + .4 * i, .9, 2 + .4 * i, .9, .55), offen(vk(y0) + b * .9, y0, vk(y1) + b * .85, y1, .62), b, { art: 4, weit: 1 }); }
  reihe(0, 18, -2, 48, .04, .5, 1.7, 0, true);
  reihe(1, 20, -2, 53, .0, .3, 1.4, 0, true);
  return F;
})();
const SCHULTER = (() => { const Sc = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 4; i++) { const n = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.5, 6, 8.5, 11, 14, 17][r] - f * [.3, .6, 1, 1.4, 1.8, 2.2][r] + .4 * wuerfel(n, 11), Le = [3.8, 4.4, 5.0, 5.6, 6.2, 6.6][r], a = mi(1.3, .5, f) + .04 * wuerfel(n, 13); Sc.push({ a: [zt - Le, quer(Math.max(0, zt - Le), a + .03)], b: [zt, quer(Math.max(0, zt), a - .02)], h: [.35, .5, .6, .62, .6, .56][r], B: [1.0, 1.1, 1.2, 1.25, 1.2, 1.1][r] * BR, r, i }); } return Sc; })();
/* Gabelschwanz: zehn Federn, nach außen länger und spitz */
const SL = S.schwanz || 14, GA = S.gabel || 7.5;
const SCHWANZ = { richtung: [-1, 0, 0], oben: [0, 1, 0], federn: [...Array(14)].map((_, i) => { const s = i % 2 ? 1 : -1, j = Math.floor(i / 2), f = j / 6; return { s, k: j, w: [s * (.6 + 4.8 * f), s * (1.2 + 13 * f)], z: s * (.2 + .5 * j), dach: [s * f * .15, s * f * .05], hoch: [.3 - .08 * j, .3 - .07 * j], L: SL + GA * Math.pow(f, 1.15), B: [2.2, 2.2, 2.15, 2.0, 1.85, 1.6, 1.25][j] * BR, bi: -.008, zz: (i * .37 + .2) % 1, sw: -.004 * f }; }) };

/* ==================== 6. Beine (im Gefieder), Verhalten ==================== */
const BEIN = { farbe: [70, 52, 46], kralle: [22, 20, 22], knie: .3, lauf: [.18, .03, .05], sohle: .15,
  zehen: [[.45, .8], [0, 1.0], [-.45, .8]], zehR: [.14, .09, .02], hinten: [0, 0], krallen: [.4, .4, .4], krallR: [.08, .01], befiedert: null };
const FORM = { schmal: [...Array(9)].map(() => [1, 1, 1]), beuge: [0, 0, 0, 0, 0, 0, 0, 0, 0], knieFlug: [0, 2.0, .5], laufFlug: .5 };
/* schnelle, flache Schläge, dann lange Gleitstrecken auf leicht hängenden Sichelflügeln, enge schnelle Kurven (Satz „segler“) */
const VH = {
  schlag: 8, schlagAbflug: 9, schlagRuettel: 8.5, bremsschlag: 9, nick: 0, V: 1500, V2: 1200, R: 620, flink: 1.5,
  flug: { hub: [.09, .05, .2], amp: [.44, .62, .36], hand: -.13, dreh: [.0, .14], pfeil: [.10, .02], last: [.13, .04], faecher: [.12, .06, .8], bob: .25, kopf: [0, 0, 0] },
  flugfuss: [[-2.4, .2, 1.2], [6, -5, 2.2]], beinMax: 8, ruettel: { anteil: 0, dauer: [3, 5] },
  satz: "segler",
  ...(S.vh || {})
};
const FLUG = { flug: 1, nick: 0, schlank: 1, fl: 1, fr: 1, al: .08, ar: .08, hl: -.06, hr: -.06, pl: .08, pr: .08, last: .10, faecher: .1, fuss: [[-5, 5, 1.2, 0, .8, 2.6], [-5, 5, -1.2, 0, .8, 2.6]], bodenlos: true };
const WT = (S.halb || 58) * .98 + 3, M = [-3, 6, 0], FLUGBILDER = {
  unten: [90, -84, M, WT, FLUG], oben: [90, 84, M, WT, FLUG], flug: [35, -30, M, WT, FLUG], flugs: [0, 4, [-4, 7, 0], 28, FLUG], flugv: [90, 2, [0, 8, 0], WT, FLUG], foben: [55, 45, M, WT * .95, FLUG], landen: [30, 5, M, WT * .8, { ...FLUG, al: .5, ar: .5, hl: .5, hr: .5 }] };
return {
  saat: 20261231 + (S.saat || 0),
  app: { bau: "greif", box: [[-31, 23], [-4, 18]], mitte: [-3, 6, 0], stand: [-2, 0, 1.5], spann: (S.halb || 58) + 3, schwanz: SL + GA, wesen: { gleiten: .65, gewichte: { fliegen: 1, schauen: 0, suchen: 0, peilen: 0, ruhen: 0, putzen: 0, schuetteln: 0, strecken: 0, bein: 0, haengen: 0, lockern: 0, rufen: 0, schwanz: 0 } } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .34, tief: () => -.16 },
  mund: { yMin: 3.6, innen: () => false, kehlAb: 17 },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL: [], p: { schulter: [0, .2, 3 * BR], hand: [0, 12 * k], wink: [8 * k, 20 * k], knick: [11 * k, 17 * k], hd: 11.5 * k, wende: [10 * k, 24 * k], twist: 40, NY: 70, faltX: [1.5, 2] } },
  sw: SCHWANZ, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [32, 66], mitte: [[-4, 6], [0, 8]] }, kopfExtra: {},
  ansichten: { ...FLUGBILDER, seite: [0, 3, [-4, 7, 0], 28, {}], links: [180, 3, [-4, 7, 0], 28, {}], schraeg: [38, 14, [-4, 7, 0], 28, {}], vorn: [90, 6, [0, 7, 0], 20, {}],
    kopf: [0, 2, [18, 6, 0], 6, {}], kopf3: [42, 6, [18, 6, 0], 6, {}], kopfv: [82, 3, [18, 6, 0], 7, {}], fkopfs: [0, 0, [16, 6, 0], 8, FLUG], augnah: [20, 4, [18.5, 6.6, 3], 2.6, {}] }
};
};
