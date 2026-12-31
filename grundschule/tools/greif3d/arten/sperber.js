/* Sperber und Habicht (Gattungen Accipiter und Astur): gemeinsamer Bauplan, hervorgegangen aus arten/maeusebussard.js. habicht.js ruft bauen("habicht", kleid) auf.
   Maße in Bauplan-cm (jeder Vogel ist 54 lang), Blick +x, oben +y, rechte Seite +z, Boden y = 0. kleid "w": Sperberweibchen.
   Unterschiede zum Bussard: kurze runde Flügel, sehr langer Schwanz (Sperber gerade, Habicht gerundet), lange dünne Läufe (Sperber), schlanker Rumpf, flacher Scheitel, kurzer Schnabel,
   gelbe bis orange Augen, gebänderte Unterseite. */
"use strict";
const { klemm, mi, auf, V, kurve, tafel: linear, rausch } = require("../rechnen.js"), B = require("../bau.js"), { kugel, kegel, weich } = B;
require("../../../js/greif3d.js"); /* Greif3d: Hüllentafeln wie im Browser */
/* Werte je Art und Kleid. dick: Rumpf [oben, unten, seitlich] gegen den Bussard. kurz: Flügelspitzen angelegt. weit: offener Flügel. sl: Schwanzlänge, rund: wie viel kürzer die äußerste Schwanzfeder.
   bk, bh: Schnabel Länge und Höhe. auge: Halbmesser, iris, Pupille. Farben sRGB */
const ARTEN = {
  sperber: { name: "Sperber", laenge_cm: 32, spannweite_cm: 62, mcm: .5857, saat: 20261301, dick: [.80, .74, .77], kurz: .73, weit: .80, sl: 25, rund: -.5, bk: .80, bh: .90, steil: .24, tief: 1.5, kopf: .95,
    auge: { r: 1.10, iris: [234, 118, 18], pupille: .44 }, bein: { lauf: [.37, .05, .08], knie: [.1, 12.3, 3.4], ferse: [-4.5, 7.3, 2.6], fussz: 2.3, zehen: 1.15, zehR: [.34, .22, .06], krall: .8, dicke: .72 }, schlag: 4.6, band: 1.15 },
  habicht: { name: "Habicht", laenge_cm: 55, spannweite_cm: 105, mcm: .3324, saat: 20261302, dick: [.87, .82, .84], kurz: .74, weit: .84, sl: 25.5, rund: 3.2, bk: .97, bh: 1.05, steil: .17, tief: 1.3, kopf: 1,
    auge: { r: 1.08, iris: [236, 112, 14], pupille: .46 }, bein: { lauf: [.64, .10, .18], knie: [.1, 12.1, 3.8], ferse: [-4.8, 6.4, 3.2], fussz: 2.7, zehen: 1.12, zehR: [.55, .37, .09], krall: 1.12, dicke: .9 }, schlag: 3.6, band: 1.0 }
};
const bauen = (art, kleid) => {
const A_ = ARTEN[art], w_ = art === "sperber" && kleid === "w", E = w_ ? { ...A_, name: "Sperber", laenge_cm: 38, spannweite_cm: 74, saat: 20261303, auge: { ...A_.auge, iris: [240, 176, 24] } } : A_, HAB = art === "habicht";

/* ==================== 1. Körper: Form als Abstandsfeld (unter 0 ist innen), Gelenke, Knochenbindung ==================== */
/* Maße vom Seitenfoto (27 Bildpunkte je cm, Vogel 54 cm). Achse vom Schwanzansatz bis zum Hinterkopf: [x, y, Halbmesser oben (Rücken), unten (Bauch), seitlich]. Immer 9 Punkte */
const ACHSE = [[-12.4, 11.9, 1.5, 2.8, 2.2], [-10, 13.4, 2.8, 4.5, 3.6], [-7, 15.3, 4.3, 6.0, 4.9], [-3.6, 17.7, 5.6, 6.8, 6.0], [0, 20.7, 6.8, 6.9, 6.7], [2.9, 24, 7.0, 6.5, 6.5], [4.7, 27.4, 6.1, 4.9, 5.4], [5.6, 30.2, 5.0, 3.9, 4.4], [6.2, 32.4, 3.8, 3.4, 3.6]].map((a, i) => { const t = [1, 1, 1, 1, 1, 1, .85, .55, .25][i]; return [a[0], a[1], a[2] * mi(1, E.dick[0], t), a[3] * mi(1, E.dick[1], t), a[4] * mi(1, E.dick[2], t)]; });
/* Gelenke. HALS: Hals von A (Rumpf) bis H (Schädel), in js/greif3d.js als Bogen nachgerechnet */
/* Knie und Ferse sind im aufrechten Ansitz angegeben (ARTEN) und werden hier in den schrägen Entwurf zurückgedreht, siehe Abschnitt 7 */
const ENTWURF = p => { const c = Math.cos(E.steil), s = Math.sin(E.steil), x = p[0] + 2.2, y = p[1] + E.tief - 15.4; return [-2.2 + x * c + y * s, 15.4 - x * s + y * c, p[2]]; };
const SK = { HUEFTE: [-2.2, 15.4], KNIE: ENTWURF(E.bein.knie), FERSE: ENTWURF(E.bein.ferse), FUSS: [-.4, .75, E.bein.fussz], HALS_A: [2.9, 24], HALS_TA: [.50, .866], HALS_H: [6, 31.6], HALS_TH: [.28, .96], SCHWANZ: [-11.6, 12.3], KIEFER: [7.75, 32.25], SCHNABEL: [10.4 + 2.2 * E.bk, 31.9 - 1.7 * E.bh], ACHSE: ACHSE.map(a => a.slice(0, 2)) };
const { lage, rumpf } = B.achse(ACHSE);
/* unter dem Auge läuft das Gesicht zum Schnabel hin schmal zu, Kopf und Kehle gemeinsam */
const schmal = p => [p[0], p[1], p[2] * (1 + 1.1 * auf(7.1, 9.1, p[0]) * auf(32.9, 31.95, p[1]) * auf(27.4, 30.6, p[1]))];
/* Kopf: flacher runder Scheitel, Überaugenwulst, Wangen, nach vorn schmal in den Schnabel */
function kopf0(p) { const q = [p[0], p[1], Math.abs(p[2])];
let d = kugel(p, [6.2, 33.35, 0], [3.8 * E.kopf, 2.9 * E.kopf, 3.3 * E.kopf], -.10); d = weich(d, kugel(p, [6.0, 32.2, 0], [3.2, 2.5, 3.55 * E.kopf], -.1), 1.2); d = weich(d, kugel(p, [8.6, 33.15, 0], [2.4, 1.95, 1.5], -.30), 1.2);
  d = weich(d, kegel(p, [9.2, 32.5, 0], [11.0, 32.45, 0], 1.4, .55)[0], .8); d = weich(d, kegel(q, [9.55, 34.2, 1.35], [6.9, 34.65, 2.65], .46, .46)[0], .7);
  /* Mulde vor und um das Auge */ d = -weich(-d, kugel(q, [8.9, 33.35, 3.5], [2.2, 1.05, 1.5], 0), .8); return d; }
const kopf = p => kopf0(schmal(p));
const bein = (p, s) => kegel(p, [SK.KNIE[0] - 1.2, SK.KNIE[1] + .6, SK.KNIE[2] * s * .90], [SK.FERSE[0] - .5, SK.FERSE[1] + .2, SK.FERSE[2] * s], 3.3 * E.bein.dicke, 1.25 * E.bein.dicke);
const genau = p => { let d = rumpf(schmal(p)); if (p[1] > 26) d = weich(d, kopf(p), 1.6); if (p[1] < 20) for (const s of [1, -1]) d = weich(d, bein(p, s)[0], 2.8); return d; };
const KISTE = [[-15, 13], [3.5, 38.5], [-9.5, 9.5]], { feld, normal } = B.feld(genau, KISTE);
const bogen = B.bogen(SK);
/* Knochen: 0 Rumpf, 1 bis 5 Hals, 6 Kopf, 7 Unterschnabel, 8 und 9 Bein rechts und links, 10 Schwanz → [a, b, Anteil von b] */
/* Mundspalt: Höhe der Linie, vom Schnabel weich bis zum Winkel unter dem Auge. Um KIEFER dreht der Unterschnabel, ein Stück hinter dem Winkel: so öffnet sich der Winkel rund */
const WINKEL = 8.75, SPALT = [[11.7, 31.52], [11.2, 31.72], [10.4, 31.93], [9.5, 32.02], [WINKEL, 31.98], [7.4, 31.8]];
const spalt = x => { if (x >= SPALT[0][0]) return SPALT[0][1]; for (let i = 1; i < SPALT.length; i++) if (x >= SPALT[i][0]) { const a = SPALT[i], b = SPALT[i - 1]; return mi(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return SPALT[SPALT.length - 1][1]; };
/* Anteil am Unterschnabel: am Winkel halb, von dort über WEICH cm nach oben ganz Schädel, nach unten ganz Kiefer. unten: Seite des Spalts, dy Abstand davon */
const WEICH = .9, kiefer = (x, unten, dy = 0) => { const g = auf(7.5, WINKEL, x), t = klemm((x - WINKEL) / WEICH), r = .5 * Math.sqrt(1 - (1 - t) ** 2), n = auf(1.1, 0, dy); return unten ? g * mi(1, .5 + r, n) : g * (.5 - r) * n; };
function knochen(p, seite) {
  if (p[1] < 17 && p[0] > -9) { const s = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, s); if (d < .5 && (t > .25 || rumpf(p) > .2)) return [0, s > 0 ? 8 : 9, auf(.05, .6, t)]; }
  if (p[1] < 21 || p[0] < -5) return p[0] < -10.5 ? [0, 10, auf(-10.5, -12.6, p[0])] : [0, 0, 0];
  let b = 0, d = 1e9; for (let i = -12; i <= 60; i++) { const t = i / 48, c = t < 0 ? V.p([...SK.HALS_A, 0], [...SK.HALS_TA, 0], t * 9) : t > 1 ? V.p([...SK.HALS_H, 0], [...SK.HALS_TH, 0], (t - 1) * 8) : bogen(t), e = Math.hypot(p[0] - c[0], p[1] - c[1]); if (e < d) { d = e; b = t; } }
  /* der Schädel selbst ist starr */ const starr = auf(1.4, .5, kopf(p)) * auf(28.2, 31.4, p[1] + .7 * (p[0] - 6)); b = Math.max(klemm(b) * .92, starr); const k = klemm(b) * 6, i = Math.min(5, Math.floor(k));
  /* Kinn und Wange gehen mit dem Unterschnabel auf */ if (k > 5.9 && p[0] > 7.5) { const dy = p[1] - spalt(p[0]), u = seite === undefined ? dy < 0 : seite < 0; return [6, 7, kiefer(p[0], u, Math.abs(dy)) * auf(5.9, 6, k) * auf(28.8, 30.2, p[1] + .4 * (p[0] - 8))]; }
  return [i, i + 1, k - i];
}
const K = { SK, WINKEL, spalt, kiefer, feld, normal, rumpf, kopf, bein, lage, knochen, bogen, KISTE };

/* ==================== 2. Kopf: Auge, Schnabel mit Wachshaut, Mundwinkel, Rachen, Zunge, Lidring ==================== */
const GELB = HAB ? [222, 196, 62] : [234, 196, 42], HORN = [88, 100, 118], SPITZ = [20, 21, 26];
/* Auge: sitzt unter dem Wulst, schaut seitlich nach vorn */
function auge(feld, normal) { const x = 7.75, y = 33.8; let z = 5; while (feld([x, y, z]) > 0) z -= .01; const n = normal([x, y, z]), N = V.e([n[0] * .6 + .33, n[1] * .4 - .02, n[2]]), r = E.auge.r; return { ort: [x, y, z], n: N, m: V.p([x, y, z], N, -.80), r, iris: E.auge.iris, pupille: E.auge.pupille }; }
/* Oberschnabel: Firstlinie und Schneide von der Seite, halbe Breite. Bis t = .45 gelbe Wachshaut */
const FIRST = [[10.4, 33.38], [11.05, 33.46], [11.5, 33.27], [11.97, 32.85], [12.32, 32.18], [12.44, 31.45], [12.2, 30.6]], KANTE = [[10.3, 31.98], [10.85, 31.86], [11.25, 31.7], [11.65, 31.5], [11.93, 31.27], [12.12, 31.05], [12.16, 30.58]], BREIT = [[.74], [.70], [.61], [.49], [.35], [.20], [.025]];
const UNTEN_O = [[10.2, 31.96], [10.8, 31.82], [11.3, 31.64], [11.7, 31.48]], UNTEN_U = [[10.2, 31.5], [10.8, 31.38], [11.3, 31.33], [11.65, 31.4]], UNTEN_B = [[.58], [.47], [.32], [.10]];
function schnabel(feld, normal) {
  const M = { P: [], N: [], C: [], K: [], D: [] };
  const gitter = B.gitter(M); /* gitter(Punkte zeilenweise, Spalten, Farbe(p, i), Knochen, Mitte(i) für die Richtung der Normalen) */
  { const P = [], W = 33, H = 56, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 6, f = kurve(FIRST, u), k = kurve(KANTE, u), b = kurve(BREIT, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), s = Math.sin(a), c = Math.cos(a), e = Math.pow(s, .8), z = b * Math.sign(c) * Math.pow(Math.abs(c), .72); /* Wachshaut etwas aufgewölbt */ const w = 1 + .05 * auf(2.6, 2.1, u) * auf(.0, .6, u); P.push([mi(k[0], f[0], e), mi(k[1], f[1], e * w), z * w]); m.push([mi(k[0], f[0], .3), mi(k[1], f[1], .3), 0]); } }
    gitter(P, W, (p, i) => { const u = Math.floor(i / W) / (H - 1) * 6, j = i % W, a = Math.PI * j / (W - 1), g = 1.2 + 1.35 * Math.sin(a) ** .7; /* Nasenloch */ let c = V.mi(HORN, SPITZ, auf(2.6, 4.4, u)); c = V.mi(GELB, c, auf(g - .20, g + .20, u)); return c; }, 6, i => m[i]); }
  /* Nasenloch: schräges dunkles Oval, in die Wachshaut gedrückt */
  for (const s of [1, -1]) { let k = 0, e = 9; M.P.forEach((p, i) => { const d = p[2] * s < .2 ? 9 : Math.hypot(p[0] - 11.28, p[1] - 32.72); if (d < e) { e = d; k = i; } }); const o = M.P[k], n = M.N[k], X = V.e(V.p([.85, .52, 0], n, -V.k([.85, .52, 0], n))), Y = V.x(n, X), P = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 17; j++) { const a = 2 * Math.PI * j / 16, q = i / 3; P.push(V.p(V.p(V.p(o, X, .19 * q * Math.cos(a)), Y, .11 * q * Math.sin(a)), n, .035 - .05 * q * q)); } gitter(P, 17, (p, i) => V.mi([30, 20, 10], [120, 88, 18], auf(.6, 1, Math.floor(i / 17) / 3)), 6, () => V.p(o, n, -1)); }
  { const P = [], W = 15, H = 14, m = []; for (let i = 0; i < H; i++) { const u = i / (H - 1) * 3, o = kurve(UNTEN_O, u), k = kurve(UNTEN_U, u), b = kurve(UNTEN_B, u)[0]; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1), e = Math.pow(Math.sin(a), .75); P.push([mi(o[0], k[0], e), mi(o[1], k[1], e), b * Math.cos(a)]); m.push([o[0], o[1], 0]); } } gitter(P, W, p => V.mi(V.m(GELB, .9), HORN, auf(10.7, 11.0, p[0])), 7, i => m[i]);
  }
  /* Mund wie auf den Fotos: ein durchgehender gelber Wulst läuft oben vom Schnabel zum Winkel und unten zurück. Dahinter ein hohler Rachen, Dach am Schädel, Boden am Kiefer, hinten im Schlund treffen sie sich */
  const VORN = 11.0, lippe = (x, unten) => { let z = 4.5; const y = spalt(x); while (feld([x, y, z]) > 0 && z > .2) z -= .01; const s = kurve(unten ? UNTEN_B : BREIT, klemm(unten ? (x - 10.2) / .5 : (x - 10.35) / .45, 0, unten ? 3 : 6))[0]; return mi(z, s, auf(9.9, 10.5, x)); };
  for (const s of [1, -1]) { const H = 61, W = 11, P = [], m = [], kn = []; for (let i = 0; i < H; i++) { const e = i / (H - 1) * 2 - 1, u = e > 0, t = Math.abs(e), x = WINKEL + (VORN - WINKEL) * t ** 1.5, w = Math.PI / 2 * (1 + Math.sign(e) * auf(0, 1.0, x - WINKEL)), y = spalt(x), z = lippe(x, u), n = V.e(V.mi(normal([x, y, z]), [0, 0, 1], auf(9.9, 10.5, x))), r = .75 * mi(.125, u ? .11 : .085, auf(0, .7, t)) * Math.sqrt(Math.max(.004, 1 - t ** 6)), auss = [Math.cos(w) * .12 - Math.sin(w), Math.cos(w), 0], A = V.e(V.p(auss, n, -V.k(auss, n))), c = V.p(V.p([x, y, z], n, .07 * (1 - .6 * auf(9.9, 10.6, x))), A, r * .7);
      for (let j = 0; j < W; j++) { const a = 2 * Math.PI * j / (W - 1), p = V.p(V.p(c, A, r * Math.cos(a)), n, r * .8 * Math.sin(a)); P.push([p[0], p[1], s * p[2]]); m.push([c[0], c[1], s * c[2]]); kn.push(6 + kiefer(x, u)); } } gitter(P, W, (p, i) => { const e = Math.abs(Math.floor(i / W) / (H - 1) * 2 - 1); return V.mi([190, 160, 100], [214, 180, 60], auf(0, .5, e)); }, kn, i => m[i]); }
  for (const u of [false, true]) { const H = 26, W = 13, P = [], m = [], kn = [], hinten = 7.5, vorn = u ? 11.55 : 11.9; for (let i = 0; i < H; i++) { const x = mi(hinten, vorn, i / (H - 1)), y = x > 11 ? kurve(u ? UNTEN_O : KANTE, klemm(u ? (x - 10.2) / .5 : x < 11.25 ? 1 + (x - 10.85) / .4 : x < 11.65 ? 2 + (x - 11.25) / .4 : 3 + (x - 11.65) / .28, 0, u ? 3 : 6))[1] : spalt(x), z = x < WINKEL ? lippe(WINKEL, u) * Math.sqrt(klemm((x - hinten) / (WINKEL - hinten))) : x > VORN ? kurve(u ? UNTEN_B : BREIT, klemm(u ? (x - 10.2) / .5 : 1.5 + (x - 11.05) / .4, 0, u ? 3 : 6))[0] * .94 : lippe(x, u) * .985;
      for (let j = 0; j < W; j++) { const q = j / (W - 1) * 2 - 1, wo = .34 * (1 - q * q) * auf(hinten, 8.9, x) * (u ? mi(1, .12, auf(9.0, 10.0, x)) : 1) * auf(vorn, 10.6, x); P.push([x, y + (u ? -.8 * wo : wo), z * q]); m.push([x, y + (u ? -3 : 3), 0]); { const xi = x - .95 * (1 - q * q); kn.push(6 + (xi < WINKEL ? .5 : kiefer(xi, u))); } } }
    gitter(P, W, p => V.mi([66, 34, 30], u ? [168, 94, 86] : [150, 84, 74], auf(9.0, 11.2, p[0])), kn, i => V.p(M0(P[i]), m[i], 0)); function M0(p) { return [p[0], p[1] + (u ? -3 : 3), p[2]]; } }
  /* Zunge */ { const H = 12, W = 9, P = [], m = []; for (let i = 0; i < H; i++) { const t = i / (H - 1), x = mi(9.3, 11.1, t), b = .27 * Math.sqrt(Math.max(0, 1 - t ** 5)) + .01, y = spalt(x) - .14 * (1 - t) - .03; for (let j = 0; j < W; j++) { const a = Math.PI * j / (W - 1); P.push([x, y + .11 * Math.sin(a) - .03 * Math.sin(a) ** 6, b * Math.cos(a)]); m.push([x, y - .5, 0]); } } gitter(P, W, p => V.mi([120, 56, 52], [212, 132, 122], auf(9.3, 10.4, p[0])), 7, i => m[i]); }
  /* Lider: Hautring vom Augapfel bis unter die Federn. Unten schmaler graugelber Saum, oben dunkel und vorgewölbt, nach vorn gesenkt */
  const A = auge(feld, normal); for (const s of [1, -1]) { const n = [A.n[0], A.n[1], s * A.n[2]], X = V.e(V.x([0, 1, 0], n)), Y = V.x(n, X), vs = Math.sign(X[0]), W = 12, H = 57, P = [], m = [], f = []; for (let i = 0; i < H; i++) { const a = 2 * Math.PI * i / (H - 1), si = Math.sin(a), co = Math.cos(a), o1 = auf(-.05, .6, si), d = V.p(V.m(X, co * .76), Y, si * mi(.68, .50, auf(-.2, .4, si)) - co * vs * .09), rho = V.l(d), h = Math.sqrt(A.r ** 2 - rho ** 2), c = [A.m[0], A.m[1], s * A.m[2]], e = V.e(d); for (let j = 0; j < W; j++) { const t = j / (W - 1), br = mi(.13, .20, o1), k = klemm(t / .5) , aus = t < .5 ? br * k : br + (t - .5) * .7, hoch = h - .06 + mi(.10, .145, o1) * Math.sin(Math.PI * .5 * Math.min(1, k * 1.6)); let p = V.p(V.p(c, e, rho + aus), n, hoch); if (t > .5) { let g = [p[0], p[1], Math.abs(p[2])]; for (let q = 0; q < 3; q++) g = V.p(g, normal(g), -feld(g) - .10); g[2] *= s; p = V.mi(p, g, auf(.5, .85, t)); } P.push(p); m.push(c); f.push(V.mi(V.mi([196, 176, 84], V.m(FARBEN.kappe, .6), o1), V.mi([120, 116, 100], FARBEN.kappe, o1), auf(.25, .55, t))); } } gitter(P, W, (p, i) => f[i], 6, i => m[i]); }
  /* Schnabel der Art: kürzer und höher oder flacher, ab der Wachshaut stetig verformt */
  M.P.forEach(p => { const w = auf(9.8, 10.5, p[0]), x = p[0]; if (x > 10.4) p[0] = 10.4 + (x - 10.4) * E.bk; p[1] = 31.9 + (p[1] - 31.9) * mi(1, E.bh, w); });
  return M;
}
/* Stellen ohne Federn: Auge, Mundspalt und im Schnabel */
const imSchnabel = p => { if (p[0] < 10.55) return false; const u = klemm((p[0] - 10.4) / .55, 0, 3); return p[0] > 11.75 || p[1] < kurve(FIRST, u)[1] - .02 && p[1] > 31.6 && Math.abs(p[2]) < kurve(BREIT, u)[0] + .02; };
const kahl = (p, A) => Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]) < (p[1] > A.ort[1] + .2 ? .80 : .80) || imSchnabel(p) || p[0] > WINKEL - .1 && Math.abs(p[1] - spalt(p[0])) < .12;

/* ==================== 3. Kleingefieder: Länge, Strich und Farbe je Stelle, Farben sRGB 0 bis 255, abgelesen an den Fotos ==================== */
const FARBEN = HAB ? { kappe: [44, 48, 56], ohr: [52, 56, 65], ruecken: [80, 90, 104], saum: [116, 128, 142], grund: [234, 232, 228], band: [84, 88, 98], wange: [222, 220, 214], flanke: [226, 224, 220], braue: 1 }
  : w_ ? { kappe: [84, 80, 78], ohr: [138, 116, 100], ruecken: [100, 92, 86], saum: [134, 122, 112], grund: [236, 230, 218], band: [118, 100, 88], wange: [196, 176, 158], flanke: [220, 204, 186], braue: .9 }
  : { kappe: [54, 64, 82], ohr: [156, 102, 76], ruecken: [62, 74, 94], saum: [88, 102, 124], grund: [234, 220, 206], band: [170, 96, 58], wange: [178, 108, 72], flanke: [188, 112, 70], braue: .2 };
/* Kopffedern, x und y vom Auge aus in cm: Kappe, Überaugenstreif, Ohrdecken, Kehle */
function kopffarbe(p, n, A, z, r) {
  const x = p[0] - A.ort[0], y = p[1] - A.ort[1], a = Math.hypot(x, y), F = FARBEN, ton = c => V.m(c, .9 + .2 * z);
  let c = ton(F.wange), rand = ton(V.mi(F.wange, F.grund, .4)), randb = .08, typ = 0, mc = V.m(F.band, .8), w = 1.2, franse = .9, breit = .20, heb = .12;
  /* Kehle und unter dem Auge: hell mit feinen dunklen Stricheln */
  const kehle = auf(-1.5, -2.2, y + .12 * x); if (kehle > 0) { c = V.mi(c, F.grund, kehle); if (kehle > .5) { typ = 0; randb = .5; rand = V.mi(F.grund, F.band, .15); c = V.mi(c, F.band, z > .55 ? .45 : 0); breit = .16; } }
  /* Ohrdecken hinter dem Auge */ const ohr = auf(HAB ? 1.0 : .2, HAB ? -.4 : -1.2, x) * auf(-2.1, -1.4, y) * auf(-5, -3.6, x); c = V.mi(c, ton(F.ohr), ohr);
  /* Kappe: oben bis in Augenhöhe, hinten in den Nacken hinunter */
  const grenze = linear([[-6, -3.6], [-3.6, -3.0], [-2.4, HAB ? -1.6 : -1.5], [-.8, HAB ? -1.0 : -.15], [1.2, HAB ? .1 : .3], [3, .2]], x), kappe = auf(grenze - .2, grenze + .25, y + (z - .5) * .25);
  if (kappe > .5) { c = ton(F.kappe); rand = ton(V.mi(F.kappe, F.saum, .5)); randb = .06; typ = 0; franse = .75; }
  /* Überaugenstreif: beim Habicht breit und weiß bis in den Nacken, beim Weibchen schmal, beim Männchen kaum */
  const mitte = linear([[-4.8, -.55], [-3, .55], [-1.4, 1.22], [0, 1.42], [1.3, 1.12], [2.4, .6]], x), halb = linear([[-4.8, .14], [-3, .36], [-1, .28], [0, .18], [1, .14], [2, .08]], x) * (HAB ? 1 : .7), braue = auf(halb + .12, halb - .1, Math.abs(y - mitte)) * auf(-5.2, -4.2, x) * auf(2.0, 1.2, x) * F.braue;
  if (braue > .2 + (z - .5) * .3) { c = V.mi(c, [244, 242, 236], Math.min(1, braue * 1.2)); rand = c; randb = 0; typ = 0; breit = .18; }
  /* Zügel und Stirn: hell mit dunklen Borsten */ const zuegel = auf(.7, 1.5, x) * auf(.75, .1, y); if (zuegel > 0) { c = V.mi(c, HAB ? [138, 136, 132] : w_ ? [176, 164, 144] : [156, 132, 110], zuegel * .8); if (zuegel > .5) { typ = 0; randb = 0; kappe > .5; breit = .13; franse = .95; } }
  /* dunkler Schatten um das Auge */ const hof = auf(1.75, 1.3, a) * (braue > .2 ? 0 : 1) * auf(.9, .2, y - .2); c = V.mi(c, V.m(F.kappe, .8), hof * (HAB ? .5 : w_ ? .25 : .15));
  return { c, rand, randb, typ, mc, w, franse, breit, heb, kehle };
}
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = bein(p, se), amBein = p[1] < 17 ? auf(.6, .1, d) * auf(-.4, .4, rumpf(p)) : 0; return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, kopf(p)) * auf(29.5, 31, p[1] + .3 * (p[0] - 6)), s }; }
const laenge0 = (p, n, A) => { const w = wo(p, n), schn = Math.hypot(p[0] - 11.2, p[1] - 32.7, p[2]); let L = linear([[0, 3.6], [1.5, 3.6], [3, 3.1], [4.5, 2.9], [5.5, 2.6], [6.4, 2.1], [7.2, 1.6], [8, 1.35]], w.u); L = mi(L, linear([[0, .36], [1.6, .48], [3, .78], [4.4, 1.15], [8, 1.7]], schn), w.kopf); L = mi(L, mi(2.9, 1.5, auf(.3, .95, w.t)), w.bein); L *= 1 + .35 * auf(.5, 1.3, spalt(p[0]) - p[1]) * auf(30, 30.8, p[1]) * auf(7.8, 8.6, p[0]); /* Kinnfedern lang, sie decken den Übergang zur Kehle */ /* ganz vorn unter dem Schnabel kurz, sonst hängen sie bei offenem Schnabel frei in der Luft */ L = mi(L, Math.min(L, .55), auf(8.9, 9.7, p[0]) * auf(.1, .4, spalt(p[0]) - p[1]) * auf(27.5, 28.5, p[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(L, .42), L, auf(1, 2, a)); };
const laenge = (p, n, A) => { const w = wo(p, n); return laenge0(p, n, A) * mi(1, .78, auf(.2, -.25, w.v) * (1 - w.bein) * (1 - w.kopf)); };
const abstand = p => p[1] < 13 && p[0] > -9 && bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.298, .175, auf(30, 32, p[1]));
function strich(p, n, A) {
  const w = wo(p, n), s = w.s; let d = V.m(s.t, -1); if (w.kopf > 0) { const x = V.e([p[0] - 11.6, p[1] - 32.7, p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  /* Bauchfedern fallen etwas nach unten */ if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) d = V.mi(d, V.e(V.p(SK.FERSE.map((x, i) => i === 2 ? x * Math.sign(p[2] || 1) : x), [SK.KNIE[0], SK.KNIE[1], SK.KNIE[2] * Math.sign(p[2] || 1)], -1)), w.bein); if (w.bein > 0) d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t));
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], l = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(1.9, .8, l) * auf(.75, .1, e[1] / l)); d = V.e(V.p(d, n, -V.k(d, n)));
  /* am Mundspalt streichen die Federn an der Lippe entlang, keine hängt in die Öffnung */ const dy = p[1] - spalt(p[0]); if (p[0] > WINKEL - .5 && p[0] < 11 && Math.abs(dy) < 1.1) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e = V.e(weg), hin = V.k(d, e); if (hin < .12) d = V.p(d, e, (.12 - hin) * auf(1.1, .35, Math.abs(dy))); }
  return V.e(d);
}
const WEISS = [242, 240, 234];
/* Weg entlang der Achse in cm, damit die Bänder benachbarter Federn aneinander anschließen */
const BAND = E.band, weg = p => { const s = lage(p), x = (p[0] - s.c[0]) * s.t[0] + (p[1] - s.c[1]) * s.t[1]; return linear([[0, 0], [1, 2.8], [2, 6.4], [3, 10.5], [4, 15.2], [5, 19.6], [6, 23.4], [8, 28.7]], s.u) + x; };
const bauchband = p => { const s = -weg(p) / BAND + (rausch(p[0] * .5, p[1] * .5 + 7, p[2] * .5 + 20) - .5) * .5; return 2 + (s - Math.floor(s) - .5) * .8; };
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .55 + 9, p[1] * .55, p[2] * .55 + 40), z = zz(), F = FARBEN;
  /* Hinterkopf, Nacken und Hinterhals: durchgehend die Farbe der Oberseite bis in den Rücken, nur der Überaugenstreif läuft hinein */
  const hinten = auf(-.5, -.05, w.v) * auf(4.8, 5.6, w.u) * auf(-1.6, -3.2, p[0] - A.ort[0]); if (hinten > .5 + (r - .5) * .5) return { c: V.m(V.mi(F.ruecken, F.kappe, auf(27, 31.5, p[1])), .93 + .14 * z), rand: V.mi(F.ruecken, F.saum, .4), randb: .05, franse: .5, breit: .34, heb: .12 };
  if (w.kopf > .5) return kopffarbe(p, n, A, z, r);
  /* Nacken */ const nk = auf(25.5, 31, p[1]) * auf(-.35, .25, w.v); if (nk > 0 && rausch(p[0] * 3 + 5, p[1] * 3, p[2] * 3) < nk * 1.2 - .1) return { ...kopffarbe(p, n, A, z, r), breit: .34, franse: .7, kehle: 0 };
  const ton = .93 + .14 * z, gebaendert = (grund, extra) => ({ c: V.m(grund, .96 + .08 * z), typ: bauchband(p), mc: V.m(F.band, ton), w: laenge(p, n, A) / BAND, franse: .55, breit: .50, heb: .12, kehle: 0, ...extra });
  const hose = w.bein > .35; if (hose) return gebaendert(V.mi(F.grund, F.flanke, HAB ? 0 : .5), { franse: .35, breit: .34, heb: .05, fall: w.t > .5 ? 0 : undefined });
  /* Steiß und Unterschwanzdecken: reinweiß und bauschig */ if (w.v < -.2 && w.u < 2.1) return { c: V.m(WEISS, .97 + .05 * z), franse: .85, breit: .38, heb: .16 };
  if (w.v > .30 - .12 * auf(5, 7, w.u)) { /* Oberseite: einfarbig */ return { c: V.m(F.ruecken, ton), rand: V.mi(F.ruecken, F.saum, .6), randb: .07, franse: .25, breit: .46, heb: .16 }; }
  /* Unterseite: Hals gestrichelt, Brust und Bauch quer gebändert, Flanken beim Sperber rostrot */
  const h = w.u + (r - .5) * .8, hals = auf(5.9, 6.6, h), fl = auf(-.95, -.15, w.v) * (HAB ? .25 : w_ ? .8 : 1), grund = V.mi(F.grund, F.flanke, fl);
  if (hals > .5) return gebaendert(grund, { typ: 2 + (((-weg(p) / (BAND * .7)) % 1 + 1) % 1 - .5) * .8, w: laenge(p, n, A) / (BAND * .7), breit: .40, franse: .7, kehle: hals });
  return gebaendert(grund);
}
/* Von Hand gesetzte Reihen, am Körper fest: Schulterfedern über dem Flügel, Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([-.727, -.694, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, L, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .72, w = 3.4 - r * .2, ph = 1.25 - .38 * w + (z1() - .5) * .2; lege(-12.6 + r * .85, 8.9 - r * .36, z * .66, 8.6 - r * .3, Math.min(r * .06, .24), .05, { c: V.m(WEISS, .95 + .07 * z1()), randb: 0, franse: .9, breit: .25, heb: .16 }); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .66; lege(-12.4 + r * 1.1, 14 + r * 1.2, z * E.dick[2], 6 - r * .5, false, .06, { c: V.m(FARBEN.ruecken, .9 + .18 * z1()), typ: 0, rand: FARBEN.saum, randb: .06, franse: .3, breit: .26, heb: .08 }); }
  return R;
}

/* ==================== 4. Flügel und Schwanz ==================== */
/* Jede Feder hat eine gefaltete Lage auf der Körperseite und eine offene Lage in der Flügelfläche.
   gefaltet: u nach hinten entlang der Flügelachse, w quer nach oben, beides cm auf der Hülle, h Höhe darüber
   offen:    X nach hinten, Y nach außen ab Schulter, Winkel phi (0 = nach hinten, 90 = nach außen)
   FEDERN: g Gruppe (0 Handschwinge, 1 Armschwinge, 6 Schirmfeder, 2 Decke oben, 3 Unterflügel, 5 Daumenfittich), z gefaltet, o offen, B halbe Breite, finger 1 = gefingert */
const ACHSE0 = [3.4, 24.5], AD = [-.750, -.661], AN = [-.661, .750]; /* Achse des angelegten Flügels: Bug, nach hinten, nach oben */
/* Hülle des angelegten Flügels: Mitte, halbe Höhe und halbe Breite entlang der Achse */
const HM = [[-4, .1], [2, -.3], [8, -.55], [14, -.3], [19, .1], [24, .2], [32, -.8], [40, -2.0]], HH = [[-5, 2.6], [-3, 3.7], [-1, 4.7], [1, 5.4], [3, 5.9], [6, 6.2], [9, 6.3], [14, 5.7], [20, 4.5], [26, 3.4], [32, 2.75], [40, 2.4]], HB = [[-5, 2.6], [-3.5, 3.6], [-2, 4.8], [0, 6.5], [2, 7.4], [5, 7.8], [9, 7.5], [14, 6.5], [19, 5.2], [24, 4.1], [30, 3.2], [40, 2.5]];
for (const t of HH) t[1] *= (E.dick[0] + E.dick[1]) / 2; for (const t of HB) t[1] *= E.dick[2];
/* angelegte Flügel reichen nur ein Stück über die Schwanzwurzel: hinter u = 14 gestaucht */
const ku = u => u < 14 ? u : 14 + (u - 14) * E.kurz;
const { quer } = Greif3d.huellen({ ACHSE0, AD, AN, HM, HH, HB }), tafel = Greif3d.tafel, wuerfel = B.wuerfel, G = Math.PI / 180;
const ELLE = [4.6, 9], HANDG = [-2, 19.5], SPITZE = [.2, 28.2];
const FEDERN = (() => {
  const F = [], W = E.weit, kurzz = ([u, w]) => { const m = Greif3d.tafel(HM, u), h = (Greif3d.tafel(HH, u) + Greif3d.tafel(HB, u)) * .5; return [ku(u), quer(ku(u), (w - m) / h)]; }, neu = (g, i, f, z, o, B, extra = {}) => F.push({ g, i, f, z: { a: kurzz(z.a), b: kurzz(z.b), h: z.h }, o: { ...o, p: [o.p[0], o.p[1] * W], L: o.L * (g === 0 ? mi(.98, .84, auf(.3, 1, f)) : g === 1 || g === 6 ? 1.02 : .97) }, B: B * (g === 0 ? 1.04 : 1), ...extra });
  const arm = f => { /* f 0 Handgelenk bis 1 Körper: Ansatz der Armschwingen */ const T = [[-.6, 19.6], [2.0, 14.6], [4.6, 9.4], [5.2, 5], [4.6, .8]], u = f * 4, i = Math.min(3, Math.floor(u)), t = u - i; return [mi(T[i][0], T[i + 1][0], t), mi(T[i][1], T[i + 1][1], t)]; }, vorn = Y => Y < 19.5 ? mi(-1.6, -3.4, auf(0, 12, Y)) : mi(-3.4, -.4, (Y - 19.5) / 9);
  const PL = [19.8, 21, 22.6, 24.6, 27, 29.2, 30.2, 29.4, 26.4, 20.5], PW = [9, 13.5, 19, 25.5, 33, 41, 49.5, 58, 67, 76];
  for (let i = 0; i < 10; i++) { const f = i / 9, zt = [29, 30.6, 32.2, 33.8, 35.2, 36.4, 37.2, 37.3, 36.0, 32.6][i]; neu(0, i, f, { a: [mi(9.5, 6.5, f), mi(-2.2, -4.0, f)], b: [zt, quer(zt, mi(.85, .20, f))], h: .02 + .02 * f }, { p: [mi(HANDG[0] + 1.2, SPITZE[0], f), mi(HANDG[1] + .9, SPITZE[1], Math.pow(f, .85))], w: PW[i], L: PL[i], h: .0 - .035 * i }, i > 4 ? 1.45 : 1.75, { finger: i > 3 ? 1 : 0, weit: i > 3 ? 1.55 : 1.42 }); }
  const NA = 14; for (let i = 0; i < NA; i++) { const f = i / (NA - 1), s = auf(.62, 1, f), zt = mi(24.5, 30.8, auf(0, .62, f)) - 6.0 * s + .35 * wuerfel(i, 1); neu(i > 10 ? 6 : 1, i, f, { a: [mi(5.5, 10.5, f), quer(8, mi(-.52, .85, f) + .2 * auf(.7, 1, f))], b: [zt, quer(zt, mi(-.72, 1.12, Math.pow(f, .9)) + .30 * auf(.72, 1, f))], h: .16 + .012 * i }, { p: arm(f), w: mi(9, -7, f), L: mi(19.4, 18.8, f) - 5.6 * s + .9 * Math.sin(Math.PI * f), h: .02 + .03 * i }, i > 10 ? 2.0 : 1.95); }
  /* Handdecken, Daumenfittich */ for (let i = 0; i < 10; i++) { const f = i / 9; neu(2, i, f, { a: [mi(5, 3.6, f), mi(-3.0, -4.3, f)], b: [mi(15.5, 13.5, f), mi(-3.1, -4.0, f)], h: .30 }, { p: [mi(HANDG[0] + .3, SPITZE[0] - .5, f), mi(HANDG[1] + .6, SPITZE[1] - .4, f)], w: mi(12, 78, Math.pow(f, 1.1)), L: mi(8.8, 7.0, f), h: .30 }, 1.25, { art: 1 }); }
  for (let i = 0; i < 3; i++) neu(5, i, i / 2, { a: [3.4, -3.3 - .1 * i], b: [11 - 1.8 * i, -3.9 - .1 * i], h: .36 + .05 * i }, { p: [-2.7, 20.2 + .3 * i], w: 60 + 7 * i, L: 7.6 - 1.3 * i, h: .42 + .06 * i }, .95);
  /* große, mittlere, kleine Armdecken wie Dachziegel, innen über außen: wenige, breite, runde Federn, jede etwas anders. z0, z1 Spitze am Handgelenk und am Körper */
  const reihe = (n, art, z0, z1, bo, L0, B, vo, ho) => { for (let i = 0; i < n; i++) { const k = art * 17 + i, f = klemm((i + (art % 2) * .5) / (n - .5)), r = arm(f), x = mi(r[0], vorn(r[1]), vo), L1 = L0 * (1 + .08 * wuerfel(k, 2)), zt = mi(z0, z1, f) + bo * Math.sin(Math.PI * f) + .42 * wuerfel(k, 3) + (art > 3 ? 1.5 * Math.pow(1 - f, 3) : 0), a = mi(-.60, .86, f) + .035 * wuerfel(k, 4); neu(2, i, f, { a: [zt - L1, quer(Math.max(1, zt - L1), a * .98)], b: [zt, quer(Math.max(1, zt), a)], h: .30 + .05 * (art - 2) }, { p: [x, mi(r[1], r[1] * 1.03, vo)], w: mi(10, -6, f) + 3 * wuerfel(k, 5), L: L0 * mi(1, .84, auf(.7, 1, f)) * (1 + .05 * wuerfel(k, 6)), h: ho + .012 * i }, B * (1 + .12 * wuerfel(k, 7)), { art, weit: 1.9 - .06 * art }); } };
  reihe(11, 2, 16.6, 22.0, .6, 9.4, .95, .08, .46);
  reihe(9, 3, 12.9, 17.6, .8, 7.0, 1.12, .30, .60);
  reihe(8, 4, 10.1, 13.8, .7, 5.6, 1.16, .46, .66); reihe(8, 5, 7.6, 10.6, .6, 4.9, 1.10, .585, .61); reihe(8, 6, 5.5, 7.8, .5, 4.3, 1.04, .71, .56); reihe(8, 7, 3.7, 5.3, .4, 3.7, .98, .835, .51); reihe(8, 8, 2.1, 3.1, .3, 3.2, .92, .96, .46);
  /* Unterflügeldecken, nur am offenen Flügel zu sehen */
  for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const f = i / 13, a = arm(f), x = mi(a[0], vorn(a[1]), [.05, .28, .48, .68, .88][r]); neu(3, i, f, { a: [mi(5, 9, f), mi(-3, 4, f)], b: [mi(10, 14, f), mi(-3, 4, f)], h: .06 }, { p: [x, a[1]], w: mi(10, -6, f), L: [8.4, 6.2, 5, 4.4, 3.6][r], h: -.24 - .07 * r }, 1.45 - .08 * r, { art: r, unter: 1 }); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const f = i / 9; neu(3, i, f, { a: [mi(5, 4, f), mi(-3, -4, f)], b: [mi(12, 10, f), -3.6], h: .05 }, { p: [mi(HANDG[0] + .3 - r * .6, SPITZE[0] - .3 - r * .2, f), mi(HANDG[1] + .5, SPITZE[1] - .3, f)], w: mi(12, 78, Math.pow(f, 1.1)), L: mi([8.2, 5.6, 3.6][r], [6.4, 4.4, 3][r], f), h: -.42 - .07 * r }, 1.25, { art: 5 + r, unter: 1 }); }
  return F;
})();
/* Schulterfedern: am Rumpf fest, liegen über dem Flügel und schließen den Rücken. Oberschwanzdecken: decken Bürzel und Schwanzansatz */
const SCHULTER = (() => { const S = []; for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { const k = r * 11 + i, f = (i + (r % 2) * .5) / 3.5, zt = [3.4, 5.7, 8.1, 10.7, 13.4, 16.3, 19.2][r] - f * [.2, .4, .7, 1.1, 1.6, 2.2, 2.6][r] + .5 * wuerfel(k, 11), Le = [4.8, 5.4, 6.0, 6.8, 7.8, 8.8, 9.6][r] * (1 + .06 * wuerfel(k, 12)), a = mi(1.50, .56, f) + .04 * wuerfel(k, 13); S.push({ a: [ku(zt - Le), quer(ku(Math.max(0, zt - Le)), a + .03)], b: [ku(zt), quer(ku(Math.max(0, zt)), a - .02)], h: [.5, .75, .88, .92, .92, .9, .85][r], B: [1.1, 1.2, 1.32, 1.42, 1.5, 1.55, 1.5][r] * (1 + .08 * wuerfel(k, 14)), r, i }); } return S; })();
const BUERZEL = (() => { const S = [], Y = [[8, 6.3], [12, 5.9], [16, 5.0], [20, 3.6], [24, 2.1], [30, .4]], Z = [[8, 6.2], [14, 5.0], [18, 3.7], [22, 2.9], [30, 2.6]], C = [[8, 0], [19, .4], [30, -1.6]], pt = (u, a) => { const c = tafel(C, u), y = c + (tafel(Y, u) * E.dick[0] - c) * Math.cos(a), z = tafel(Z, u) * E.dick[2] * Math.sin(a); return [ACHSE0[0] + AD[0] * u + AN[0] * y, ACHSE0[1] + AD[1] * u + AN[1] * y, z]; }; [[18, 27.6, 5], [14.6, 23.4, 5], [11.4, 19, 4]].forEach(([u0, u1, n], r) => { for (let i = 0; i < n; i++) { const a = ((i + .5) / n * 2 - 1) * 1.05, e = u1 - 1.6 * a * a + .3 * wuerfel(i, r + 20); S.push({ P: [pt(u0, a), pt((u0 + e) / 2, a * .97), pt(e, a * .9)], w: [[.4, 1, 1], [0, .4, .9], [0, 0, .35]][r], a, r, i, B: 1.75 }); } }); return S; })();
/* Schwanz: je Feder Winkel w (Grad), Wölbung dach und Höhe hoch, jeweils [zu, gefächert], Ansatz z, Länge L, halbe Breite B. s Seite, k Nummer von der Mitte */
const SCHWANZ = { richtung: [-.70, -.714, 0], oben: [-.714, .70, 0], federn: [...Array(12)].map((_, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), f = (k + .5) / 6; return { s, k, w: [s * f * 3.5, s * f * 62], z: s * f * 1.5, dach: [s * f * .95, s * f * .12], hoch: [.55 - k * .10 - f * f * .9 - (s > 0 ? .04 : 0), .55 - k * .10 - (s > 0 ? .04 : 0)], L: E.sl - E.rund * (k / 5) ** 2, B: 2.0, bi: -.03, zz: (i * .37 + .2) % 1, sw: .012 }; }) };

/* ==================== 5. Farben und Muster der großen Federn (Schattierer, GLSL) und Kleinigkeiten ==================== */
/* muster setzt die Farbe c (linear, nicht sRGB). Zu haben: g Gruppe, ar Reihe/Art, i Nummer in der Gruppe, vE.y ebenso, z Zufall je Feder,
   x quer (-1 bis 1, außen positiv), ax = |x|, y entlang (0 Ansatz bis 1 Spitze), r Abstand vom Schaft im Umriss, kr Rand einschließlich Spitze,
   un Unterseite, vF.z gefingert, vL Länge, band(y, Anzahl, Breite, Zufall) Querbänder, hs(vec2) Zufall. Gruppe 4 ist der Schwanz */
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";
const F = FARBEN, GLSL = {
  konst: "const vec3 RU=" + lin(F.ruecken) + ",DK=" + lin(F.ruecken.map(x => x * .55)) + ",SA=" + lin(F.saum) + ",GR=" + lin(F.grund) + ",BA=" + lin(F.band) + ",FL=" + lin(F.flanke) + ",WE=vec3(.80,.78,.72),SW=vec3(.012,.011,.012);",
  muster: `
  if(g<.5){/* Handschwingen: unten quer gebändert, Spitzen dunkel */float fin=vF.z;if(un){c=mix(WE*.9,GR,.5);c=mix(c,DK*1.3,band(y,6.5,.36,z)*.9);c=mix(c,SW*3.,smoothstep(.80,.92,y)*fin);}else{c=mix(RU*.8,DK,.35*hs(vec2(z,2.)));c=mix(c,DK*.7,band(y,6.5,.36,z)*.45);c=mix(c,SW*1.4,smoothstep(.62,.9,y)*.7);}}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */if(un){c=mix(WE*.85,GR,.5);c=mix(c,DK*1.5,band(y,5.,.34,z)*.85);c=mix(c,DK*1.3,smoothstep(.80,.85,y)*.8);c=mix(c,WE*.9,smoothstep(.975,.995,y));}else{c=mix(RU*.78,RU*1.02,.5+.5*sin(z*20.));c=mix(c,DK,band(y,5.,.34,z)*${HAB ? '.28' : '.3'});c=mix(c,SA,smoothstep(.93,.99,kr)*.3);}}
  else if(g<2.5){/* Deckfedern: einfarbig, nur feine helle Spitzen */float h1=hs(vec2(z,3.));c=RU*(.82+.3*h1);c=mix(c,DK,(1.-smoothstep(.0,.25,ax))*.18);c=mix(c,SA,smoothstep(.86,.98,max(r,y*y))*.4);}
  else if(g<3.5){/* Unterflügeldecken: fein gebändert wie die Brust */float k=hs(vec2(z,5.));c=mix(GR,FL,step(ar,4.5)*.22);c=mix(c,BA,band(y,3.5,.40,z)*.85);if(ar>4.5)c=mix(c,DK*1.6,step(5.5,ar)*.0+smoothstep(.5,.9,y)*.5);c*=.92+.16*k;}
  else if(g<4.5){/* Schwanz: wenige breite dunkle Binden */float t=y*vL/${E.sl.toFixed(1)};float b=max(band(t,${HAB ? '4.4' : '5.0'},.32,z*.08),smoothstep(.80,.83,t));if(un){c=mix(WE*.82,GR,.3);c=mix(c,DK*1.4,b*.85*smoothstep(.12,.25,t));}else{c=RU*mix(.95,1.2,ax);c=mix(c,DK*.75,b*.9*smoothstep(.1,.2,t));}c=mix(c,WE*.85,smoothstep(${HAB ? '.955,.98' : '.972,.99'},y));}
  else if(g<5.5)c=un?DK*1.6:mix(DK,RU*.8,r);
`,
  schaft: [.45, .42, .38], bauch: F.grund.map(x => Math.pow(x / 255, 2.2) * .7), lid: [[.060, .058, .062], [.20, .19, .18]],
  rund: [.34, .28, .44, .45, .16, .35] /* wie rund die Spitze je Gruppe 0 bis 5 */, kerbe: [.60, .56, .58, .74, .82], atem: [28, 20]
};

/* ==================== 6. Beine, Rumpfform im Flug, Verhalten ==================== */
const Z_ = E.bein.zehen, BEIN = { farbe: HAB ? [224, 180, 44] : [236, 192, 40], kralle: [24, 24, 28], knie: .55, lauf: E.bein.lauf /* Halbmesser, Zugabe oben, unten */, sohle: .42 * (HAB ? 1 : .8),
  zehen: [[.56, 3.1 * Z_], [0, 4.0 * Z_], [-.60, 3.0 * Z_]] /* [Winkel, Länge] */, zehR: E.bein.zehR, hinten: [2.1 * Z_, 2.1 * E.bein.krall] /* Zehe, Kralle */, krallen: [1.6, 1.7, 1.9].map(x => x * E.bein.krall), krallR: [.29 * E.bein.krall, .02],
  befiedert: null };
/* Rumpf im Flug: je Achsenpunkt Faktor [oben, unten, seitlich], beuge: wie stark die Kehlseite beim Beugen nachgibt. knieFlug [zurück, hoch, enger], laufFlug: Lauf kürzer */
const FORM = { schmal: [[.92, .80, .84], [.84, .66, .78], [.80, .62, .76], [.78, .64, .77], [.78, .68, .79], [.80, .74, .77], [.86, .80, .74], [.94, .90, .80], [1, 1, .96]].map(a => a.map(f => 1 - (1 - f) * .6)), beuge: [0, 0, 0, .06, .20, .40, .50, .40, 0], knieFlug: [4.2, 4.2, .42], laufFlug: .38 };
/* Verhalten: nur was vom Mäusebussard abweicht, alle Schlüssel stehen oben in js/greif3d-leben.js (VH) */
const VH = { schlag: E.schlag, schlagAbflug: E.schlag + .4, schlagRuettel: E.schlag + .5, bremsschlag: E.schlag + 1.2, ruettel: { anteil: 0, dauer: [2, 3] }, beinMax: 15.5,
  /* Sperber und Habicht: rasche Schläge, dann flach gleiten, Schwanz schmal */ flug: { hub: [.08, .06, .25], faecher: [.34, .12, .9] }, rufen: { offen: .46, takt: .9, n: 6, kehle: .08, kn: .05 } };

const spann = 27 * E.spannweite_cm / E.laenge_cm;
return aufrichten({
  name: E.name, laenge_cm: E.laenge_cm, spannweite_cm: E.spannweite_cm, mcm: E.mcm /* aus der .v3d des Baukastens */, saat: E.saat,
  app: { bau: "greif", box: [[-32, 12.6], [-12.5, 36]] /* langer Schwanz */, mitte: [-1, 18, 0], stand: [-.4, 0, E.bein.fussz], spann, schwanz: E.sl, wesen: { gleiten: .45, gewichte: { ruetteln: 0 } } },
  K, auge, schnabel, kahl, GF: { laenge, abstand, strich, farbe, reihen },
  haut: { h: .42 /* Maschenweite */, tief: p => -.16 - .5 * auf(20, 24, p[1]) * auf(31, 28.5, p[1]) /* Haut so weit unter die Federn */ },
  mund: { yMin: 29 /* darunter nie Mundspalt */, innen: (x, y) => x >= 10.7 && y <= 32.5 && y >= 30 /* hier keine Haut, da ist der Schnabel */, kehlAb: 7 },
  fl: { ACHSE0, AD, AN, HM, HH, HB, FEDERN, SCHULTER, BUERZEL, p: { hand: [-2, 19.5 * E.weit], knick: [17.5 * E.weit, 20.5 * E.weit], hd: 19.8 * E.weit, wink: [12 * E.weit, 25 * E.weit], wende: [10 * E.weit, 22 * E.weit], NY: 26 } },
  sw: SCHWANZ, glsl: GLSL, bein: BEIN, form: FORM, vh: VH, haken: {},
  schatten: { r: [27, 58], mitte: [[-5, 17], [0, 22]] },
  kopfExtra: {},
  ansichten: {}
}, E.steil, E.tief, E.bein);
};

/* ==================== 7. Aufrechter Ansitz ==================== */
/* Oben wird alles in der schrägen Haltung des Bussards gebaut. Ansitzende Sperber und Habichte sitzen steiler: Rumpf, Flügel und Schwanz drehen sich um die Hüfte
   (w im Bogenmaß), der Kopf wird nur verschoben und bleibt waagerecht, dazwischen ein weicher Übergang am Hals. Im Flug gleicht vh.nick die Drehung aus. */
function aufrichten(art, w, tief, bein) {
  const K = art.K, SK = K.SK, HU = [...SK.HUEFTE], c = Math.cos(w), s = Math.sin(w), dreh = v => [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2] ?? 0], zurueck = v => [v[0] * c + v[1] * s, -v[0] * s + v[1] * c, v[2] ?? 0];
  const um = p => { const r = dreh([p[0] - HU[0], p[1] - HU[1]]); return [r[0] + HU[0], r[1] + HU[1] - tief, p[2] ?? 0]; };
  const KOPF = [6.2, 32.6], D = [um(KOPF)[0] - KOPF[0] + .25, um(KOPF)[1] - KOPF[1] - 1.5 /* ruhend zieht er den Hals ein, der Kopf sitzt tief auf den Schultern */], anteil = p => auf(25.5, 31.5, p[1] + .35 * (p[0] - 6));
  /* T: vom Entwurf in die Welt, I zurück */
  const T = p => { const a = anteil(p), r = um(p); return [mi(r[0], p[0] + D[0], a), mi(r[1], p[1] + D[1], a), p[2] ?? 0]; };
  const I = q => { const b = zurueck([q[0] - HU[0], q[1] + tief - HU[1]]); let p = [b[0] + HU[0], b[1] + HU[1], q[2]]; const k = [q[0] - D[0], q[1] - D[1], q[2]]; if (anteil(k) > .999) return k; p = [mi(p[0], k[0], anteil(k)), mi(p[1], k[1], anteil(k)), q[2]]; for (let i = 0; i < 7; i++) { const t = T(p); p = [p[0] + (q[0] - t[0]) * .8, p[1] + (q[1] - t[1]) * .8, q[2]]; } return p; };
  const R = (v, p) => { const a = anteil(p), r = dreh(v); return V.e([mi(r[0], v[0], a), mi(r[1], v[1], a), v[2]]); }, Ri = (v, p) => { const a = anteil(p), r = zurueck(v); return V.e([mi(r[0], v[0], a), mi(r[1], v[1], a), v[2]]); };
  const feld0 = K.feld, normal0 = K.normal, feld = q => feld0(I(q)), normal = q => { const p = I(q); return R(normal0(p), p); };
  const W0 = K.WINKEL, spalt0 = K.spalt, knochen0 = K.knochen, A0 = art.auge(feld0, normal0), GF = art.GF, au = () => A0;
  const hin = p => { const t = T(p); return [t[0], t[1]]; };
  const neuSK = { ...SK, HUEFTE: [HU[0], HU[1] - tief], KNIE: bein.knie, FERSE: bein.ferse, HALS_A: hin(SK.HALS_A), HALS_TA: dreh(SK.HALS_TA).slice(0, 2), HALS_H: hin(SK.HALS_H), KIEFER: hin(SK.KIEFER), SCHNABEL: hin(SK.SCHNABEL), SCHWANZ: hin(SK.SCHWANZ), ACHSE: SK.ACHSE.map(hin) };
  const kiste = [[K.KISTE[0][0] - 3, K.KISTE[0][1]], [K.KISTE[1][0] - 2.5 - tief, Math.min(40.8, K.KISTE[1][1] + 2)], K.KISTE[2]];
  const neuK = { ...K, SK: neuSK, feld, normal, KISTE: kiste, WINKEL: W0 + D[0], spalt: x => spalt0(x - D[0]) + D[1], knochen: (p, seite) => knochen0(I(p), seite) };
  const schiebe = p => [p[0] + D[0], p[1] + D[1], p[2]], fl = art.fl, mund = art.mund;
  return { ...art, K: neuK,
    auge: () => ({ ...A0, ort: schiebe(A0.ort), m: schiebe(A0.m) }),
    schnabel: () => { const M = art.schnabel(feld0, normal0); M.P = M.P.map(schiebe); return M; },
    kahl: p => art.kahl(I(p), A0),
    GF: { laenge: (q, n) => { const p = I(q); return GF.laenge(p, Ri(n, p), au()); }, abstand: q => GF.abstand(I(q)),
      strich: (q, n) => { const p = I(q); return R(GF.strich(p, Ri(n, p), au()), p); },
      farbe: (q, n, A, zz) => { const p = I(q); return GF.farbe(p, Ri(n, p), au(), zz); },
      reihen: () => GF.reihen(feld0, normal0).map(([p, f]) => [T(p), { ...f, d: R(f.d, p), n: R(f.n, p) }]) },
    haut: { ...art.haut, tief: q => art.haut.tief(I(q)) },
    mund: { yMin: mund.yMin + D[1], innen: (x, y, z) => mund.innen(x - D[0], y - D[1], z), kehlAb: mund.kehlAb + D[0] },
    fl: { ...fl, ACHSE0: um(fl.ACHSE0).slice(0, 2), AD: dreh(fl.AD).slice(0, 2), AN: dreh(fl.AN).slice(0, 2), BUERZEL: fl.BUERZEL.map(f => ({ ...f, P: f.P.map(T) })) },
    sw: { ...art.sw, richtung: dreh(art.sw.richtung), oben: dreh(art.sw.oben) },
    form: art.form, vh: { ...art.vh, nick: -.80 - w } };
}
/* Kennung sperber und sperber-w; habicht.js ruft bauen("habicht") */
module.exports = kleid => bauen("sperber", kleid);
module.exports.bauen = bauen;
