/* Zaunkönig, Schritt 1: Körper formen und rund 7600 Federn setzen.
   node form.js  schreibt zaunkoenig.bin. Alles hier ist selbst gerechnet, es steckt kein Foto darin.
   Maße in cm, Ruhehaltung: Blick nach +x, oben +y, rechte Seite des Vogels +z, Boden y = 0. */
"use strict";
const fs = require("fs"), path = require("path");
let saat = 20261229; const zz = () => { saat = (saat + 0x6D2B79F5) | 0; let t = Math.imul(saat ^ saat >>> 15, 1 | saat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const auf = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mi = (a, b, t) => a + (b - a) * t, mi3 = (a, b, t) => [0, 1, 2].map(i => mi(a[i], b[i], t));
const plus = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], pkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], laenge = a => Math.hypot(a[0], a[1], a[2]), eins = a => { const l = laenge(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/* ---------- Form: weich verschmolzene Ellipsoide [Mitte, Halbachsen, Neigung in Grad, Weichheit] ---------- */
const TEILE = [
  [[-.05, 3.08, 0], [2.30, 1.56, 1.58], 7, .30],     // Rumpf
  [[1.02, 3.55, 0], [1.50, 1.46, 1.50], 20, .5],     // Brust
  [[.62, 4.22, 0], [1.50, 1.12, 1.22], 34, .5],      // Nacken und Schultern
  [[1.46, 5.06, 0], [1.16, .96, .98], 6, .42],       // Kopf
  [[1.50, 5.40, 0], [.82, .54, .84], 0, .25],        // Schädeldach, breit über den Augen
  [[1.72, 4.78, 0], [.80, .72, .84], 0, .3],         // Wangen und Kehle
  [[2.30, 5.48, 0], [.52, .33, .35], -6, .28],       // Stirn zum Schnabel
  [[2.34, 5.20, 0], [.50, .30, .32], 16, .25],       // Kinn
  [[-1.45, 3.42, 0], [.95, .86, .86], -20, .5],      // Bürzel
  [[-2.12, 3.90, 0], [1.12, .50, .46], -37, .24],     // Schwanzwurzel mit Decken
  [[-1.80, 3.10, 0], [1.0, .62, .60], -38, .4],      // Unterschwanzdecken
];
const BEINE = [1, -1].map(s => ({ knie: [.52, 2.35, .74 * s], ferse: [.02, 1.36, .80 * s] }));
function ellipsoid(p, [m, r, g]) { const w = g * Math.PI / 180, c = Math.cos(w), s = Math.sin(w), x = p[0] - m[0], y = p[1] - m[1], z = p[2] - m[2], a = x * c + y * s, b = -x * s + y * c;
  const k0 = Math.hypot(a / r[0], b / r[1], z / r[2]), k1 = Math.hypot(a / (r[0] * r[0]), b / (r[1] * r[1]), z / (r[2] * r[2])); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; }
const weich = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
function hose(p, i) { const { knie: a, ferse: b } = BEINE[i], ab = plus(b, a, -1), t = Math.min(1, Math.max(0, pkt(plus(p, a, -1), ab) / pkt(ab, ab))); return laenge(plus(p, plus(a, ab, t), -1)) - mi(.62, .115, Math.pow(t, .8)); }
function rumpf(p) { let d = 9; for (const t of TEILE) d = weich(d, ellipsoid(p, t), t[3] * 1.6); return d; }
const AUGE = [1.92, 5.43, .86]; // Punkt auf der Haut, wird unten genau angelegt
/* Schnabel: Mundspalte y, halbe Breite b, Höhe oben o und unten u bei x (Mundwinkel 2.68, Spitze 3.93). Steht gleich in zaunkoenig.js */
const horn = x => { const r = Math.max(0, 3.93 - x), y = 5.56 - .29 * Math.pow(r / 1.25, 2.6); return { y, q: 1.6 + 7 * auf(3.12, 2.80, x), b: .15 * Math.pow(r / .84, .9) + .23 * auf(3.05, 2.62, x) + .006, o: 5.565 + .105 * Math.sqrt(r) - y, u: Math.max(.004, y - 5.555 + .225 * Math.pow(r / .84, 1.3)) }; };
function koerper(p) { let d = rumpf(p); /* leichte Augenmulde */ const e = Math.hypot(p[0] - AUGE[0], p[1] - AUGE[1], Math.abs(p[2]) - AUGE[2]); d += .05 * Math.exp(-e * e * 14); return Math.min(weich(d, hose(p, 0), .35), weich(d, hose(p, 1), .35)); }
const steil = (p, f = koerper) => { const e = .004; return eins([f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]), f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]), f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])]); };
const andrücken = (p, f = koerper) => { for (let i = 0; i < 6; i++) p = plus(p, steil(p, f), -f(p)); return p; };

/* ---------- Knochen: 0 nur Rumpf, 1 Kopf, 2 Schwanz, 3 rechtes Bein, 4 linkes Bein ---------- */
const SCHWANZ0 = [-1.75, 3.62, 0], SCHWANZR = eins([-1, .62, 0]);
function knochen(p) {
  const k = auf(-.30, 1.36, (p[0] - .62) * .55 + (p[1] - 4.12) * .835);
  const s = auf(-.25, .75, pkt(plus(p, SCHWANZ0, -1), SCHWANZR));
  const d = rumpf(p); for (let i = 0; i < 2; i++) { const h = hose(p, i); if (h < .06 && d > .02) { const { knie: a, ferse: b } = BEINE[i], ab = plus(b, a, -1), t = pkt(plus(p, a, -1), ab) / pkt(ab, ab); return [3 + i, auf(.25, .8, t)]; } }
  return s > .002 ? [2, s] : k > .002 ? [1, k] : [0, 0];
}

/* ---------- Gefieder: Farbe, Größe und Bänderung je Stelle (sRGB 0 bis 255) ---------- */
let tick = 0; const rauschen = (() => { const h = (x, y, z) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }; return (p, f) => { const x = p[0] * f, y = p[1] * f, z = p[2] * f, i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = auf(0, 1, x - i), b = auf(0, 1, y - j), c = auf(0, 1, z - k); return mi(mi(mi(h(i, j, k), h(i + 1, j, k), a), mi(h(i, j + 1, k), h(i + 1, j + 1, k), a), b), mi(mi(h(i, j, k + 1), h(i + 1, j, k + 1), a), mi(h(i, j + 1, k + 1), h(i + 1, j + 1, k + 1), a), b), c); }; })();
function gefieder(p, n) {
  const z = Math.abs(p[2]), kopf = auf(4.35, 4.95, p[1] + (p[0] - 1.2) * .25), r1 = rauschen(p, 2.3) - .5, r2 = zz() - .5;
  // Rücken: warmes Braun, zum Bürzel hin rostrot
  let f = mi3([94, 73, 56], [105, 75, 53], auf(.9, -2.0, p[0])), band = .34, frequenz = 2.6, fleck = 0;
  // Oberseite gegen Unterseite: Grenze an der Körperseite
  const unten = Math.max(auf(.28, -.30, n[1] + (p[0] - 1.1) * -.16 - (kopf > .5 ? .1 : 0)) * auf(-1.6, .4, p[0]), auf(3.75, 3.2, p[1] - .10 * p[0]) * auf(-2.6, -1.9, p[0]), auf(.10, .60, n[0]) * auf(.2, .9, p[0]));
  const vorn = auf(-.4, 1.7, p[0]);
  // Bauch und Brust
  let u = mi3([104, 89, 74], [138, 118, 98], vorn), mitte = auf(1.15, .15, z);
  u = mi3(u, [170, 153, 131], mitte * .55 * auf(-1.5, .6, p[0]));
  u = mi3(u, [172, 153, 130], auf(3.3, 4.85, p[1]) * auf(1.5, 2.2, p[0]) * .85); // Kehle
  const flanke = auf(2.3, .3, p[0]) * auf(4.2, 3.4, p[1]);
  f = mi3(f, u, unten); band = mi(band, mi(.16, 1, flanke) * mi(1, .60, mitte * auf(-1, .4, p[0])), unten); frequenz = mi(frequenz, 2.0, unten);
  // hinter den Beinen: kräftig schwarzbraun gebändert, helle Spitzen
  const steiss = auf(-1.0, -1.75, p[0]) * auf(3.45, 3.0, p[1] + (p[0] + 1.7) * .62); f = mi3(f, [128, 98, 74], steiss * .6); fleck = Math.max(fleck, steiss * .32); band = Math.max(band, steiss); const sw = auf(-1.75, -2.2, p[0]) * auf(3.5, 3.8, p[1]); band = Math.max(band, sw * .85); fleck = Math.max(fleck, sw * auf(.1, -.4, n[1]) * .5);
  if (kopf > 0) {
    const dx = p[0] - AUGE[0], dy = p[1] - AUGE[1];
    const scheitel = auf(.10, .42, dy - .10 * Math.max(0, -dx)); // oberhalb des Überaugenstreifs
    let k = mi3([126, 104, 83], [88, 68, 53], scheitel), kb = mi(.42, .30, scheitel);
    // Wange: fein gesprenkelt, hell auf braun
    if (scheitel < .5) { const s = auf(.40, .66, rauschen(p, 22) * .45 + zz() * .55); k = mi3([106, 87, 70], [140, 121, 101], s); }
    // Kinn und Kehle
    k = mi3(k, [180, 163, 141], auf(4.98, 4.62, p[1] - (p[0] - 1.9) * .22) * auf(1.25, 1.75, p[0]) * auf(1.0, .5, z)); if (p[1] < 4.8) kb *= .35;
    // Überaugenstreif: über den Zügel, über dem Auge am hellsten, läuft hinter dem Ohr aus
    const linie = dy - (.235 + .02 * dx - .17 * auf(-.2, -1.35, dx) * .9 - .06 * auf(.2, .7, dx)), br = .040 * auf(-1.45, -.75, dx) + .012, streif = Math.exp(-Math.pow(linie / (br * auf(.95, .1, dx) + .028), 4)) * auf(-1.5, -1.05, dx) * auf(.72, .40, dx) * auf(.25, .5, z);
    // dunkler Strich durchs Auge
    const strich = Math.exp(-Math.pow((dy + .02 - .06 * dx + .05 * auf(0, -1.2, dx)) / .085, 2)) * auf(-1.05, -.35, dx) * auf(.62, .2, dx);
    k = mi3(k, [68, 50, 39], strich * .85); k = mi3(k, [204, 191, 170], Math.min(1, streif * (.50 + .5 * zz()) * mi(.45, 1, auf(.25, -.12, dx)))); kb *= 1 - streif * .9;
    // heller, feiner Federring
    const e = Math.hypot(dx, dy, z - AUGE[2]); k = mi3(k, [168, 150, 128], auf(.31, .23, e) * .75);
    f = mi3(f, k, kopf); band = mi(band, kb, kopf);
  }
  const h = 1 + r1 * .16 + r2 * .07; f = f.map((c, i) => Math.max(0, Math.min(255, c * h * (1 + (i - 1) * r2 * .05))));
  return { f, band: Math.min(1, band), frequenz, fleck };
}
function groesse(p) { // Länge der Feder in cm
  const b = Math.hypot(p[0] - 2.85, p[1] - 5.46, p[2]), e = Math.hypot(p[0] - AUGE[0], p[1] - AUGE[1], Math.abs(p[2]) - AUGE[2]);
  let l = mi(.12, .36, auf(.05, 1.6, b)); l = mi(l, .86, auf(1.5, 3.1, b)); l *= mi(.42, 1, auf(.17, .55, e));
  const h = Math.min(hose(p, 0), hose(p, 1)); if (h < .05) l = Math.min(l, .42); const s = auf(-.2, .9, pkt(plus(p, SCHWANZ0, -1), SCHWANZR)); return l * mi(1, 1.12, s);
}
function strich(p, n) { // Wuchsrichtung
  const schnabel = plus(p, [2.95, 5.46, 0], -1), b = laenge(schnabel);
  let d = mi3(eins(schnabel), eins([-1, -.30, 0]), auf(.9, 3.3, b) * .92);
  if (p[1] < 3.2) d = plus(d, [0, -.28, 0]);
  const s = auf(-.3, .6, pkt(plus(p, SCHWANZ0, -1), SCHWANZR)); d = mi3(d, SCHWANZR, s);
  for (let i = 0; i < 2; i++) if (hose(p, i) < .06 && rumpf(p) > .02) d = plus(eins(plus(BEINE[i].ferse, BEINE[i].knie, -1)), [-.15, 0, 0]);
  const e = plus(p, [AUGE[0], AUGE[1], Math.sign(p[2]) * AUGE[2]], -1), el = laenge(e); d = plus(eins(d), eins(e), .8 * auf(.5, .2, el));
d = eins(d); const q = pkt(d, n); d = eins(plus(d, n, -q)); d.stumpf = q; return d;
}
module.exports = { koerper, steil, andrücken, knochen, gefieder, AUGE, SCHWANZ0, SCHWANZR, BEINE, auf, mi, mi3, plus, eins, pkt, kreuz, laenge };

/* ---------- Haut als Netz (Surface Nets), liegt etwas unter den Federn ---------- */
function netz(f, h) {
  const O = [-3.3, 1.0, -2.2], N = [6.6, 5.6, 4.4].map(x => Math.ceil(x / h)), I = (i, j, k) => (k * (N[1] + 1) + j) * (N[0] + 1) + i, W = new Float32Array((N[0] + 1) * (N[1] + 1) * (N[2] + 1));
  for (let k = 0; k <= N[2]; k++) for (let j = 0; j <= N[1]; j++) for (let i = 0; i <= N[0]; i++) W[I(i, j, k)] = f([O[0] + i * h, O[1] + j * h, O[2] + k * h]);
  const V = [], Z = new Map(), D = [];
  for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) {
    let s = [0, 0, 0], c = 0; const w = (a, b, d) => W[I(i + a, j + b, k + d)];
    for (let a = 0; a < 8; a++) for (const x of [1, 2, 4]) if (!(a & x)) { const b = a | x, p = [a & 1, a >> 1 & 1, a >> 2], q = [b & 1, b >> 1 & 1, b >> 2], u = w(...p), v = w(...q); if (u < 0 !== v < 0) { const t = u / (u - v); s = s.map((y, m) => y + p[m] + (q[m] - p[m]) * t); c++; } }
    if (c) { Z.set(I(i, j, k), V.length); V.push([0, 1, 2].map(m => O[m] + ([i, j, k][m] + s[m] / c) * h)); }
  }
  for (let k = 1; k < N[2]; k++) for (let j = 1; j < N[1]; j++) for (let i = 1; i < N[0]; i++) { const a = W[I(i, j, k)] < 0; const q = (A, B, C, E, um) => { const l = [A, B, C, E].map(x => Z.get(x)); if (l.some(x => x === undefined)) return; um ? D.push(l[0], l[1], l[2], l[0], l[2], l[3]) : D.push(l[0], l[2], l[1], l[0], l[3], l[2]); };
    if (a !== W[I(i + 1, j, k)] < 0) q(I(i, j - 1, k - 1), I(i, j, k - 1), I(i, j, k), I(i, j - 1, k), a);
    if (a !== W[I(i, j + 1, k)] < 0) q(I(i - 1, j, k - 1), I(i - 1, j, k), I(i, j, k), I(i, j, k - 1), a);
    if (a !== W[I(i, j, k + 1)] < 0) q(I(i - 1, j - 1, k), I(i, j - 1, k), I(i, j, k), I(i - 1, j, k), a); }
  return { V, D };
}
function schatten(p, n) { // wie viel Himmel sieht diese Stelle
  let s = 0, g = 0; for (let i = 0; i < 28; i++) { const c = 1 - 2 * (i + .5) / 28, a = i * 2.39996, r = Math.sqrt(1 - c * c); let d = [r * Math.cos(a), c, r * Math.sin(a)]; const w = pkt(d, n); if (w < .05) continue; g += w; let t = .12, frei = 1; for (let k = 0; k < 14 && t < 3; k++) { const e = koerper(plus(p, d, t)); frei = Math.min(frei, 5 * e / t); if (e < .005) { frei = 0; break; } t += Math.max(.05, e); } s += w * Math.max(0, frei); } return s / g;
}
if (require.main === module) {
  // Auge an die Haut rücken
  { let z = 1.4; while (rumpf([AUGE[0], AUGE[1], z]) > 0) z -= .001; AUGE[2] = z; }
  const an = steil(AUGE, rumpf), blick = eins([an[0] * .9, an[1] * .92, an[2]]), AR = .27, mitte = plus(AUGE, blick, .080 - AR); // große Kugel, von der nur eine flache Kappe herausschaut
  const haut = netz(p => koerper(p) + .075, .13);
  const { V, D } = netz(koerper, .10);
  // Federn: Kandidaten auf dem Netz, Mindestabstand nach Federlänge
  const fl = []; let sum = 0; for (let i = 0; i < D.length; i += 3) { const [a, b, c] = [V[D[i]], V[D[i + 1]], V[D[i + 2]]]; sum += laenge(kreuz(plus(b, a, -1), plus(c, a, -1))) / 2; fl.push(sum); }
  const G = new Map(), zell = .16, F = [], key = (x, y, z) => x * 73856093 ^ y * 19349663 ^ z * 83492791;
  for (let v = 0; v < 420000; v++) {
    const r = zz() * sum; let lo = 0, hi = fl.length - 1; while (lo < hi) { const m = lo + hi >> 1; fl[m] < r ? lo = m + 1 : hi = m; }
    let s = zz(), t = zz(); if (s + t > 1) { s = 1 - s; t = 1 - t; } const [a, b, c] = [0, 1, 2].map(i => V[D[lo * 3 + i]]); let p = [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * s + (c[i] - a[i]) * t);
    p = plus(p, steil(p), -koerper(p));
    if (Math.hypot(p[0] - AUGE[0], p[1] - AUGE[1], Math.abs(p[2]) - AUGE[2]) < .170) continue; if (p[0] > 2.64) { const s = horn(p[0]); const k = Math.pow(Math.max(0, 1 - (p[2] / s.b) ** 2), s.q / 2) * .9; if (Math.abs(p[2]) < s.b && p[1] < s.y + s.o * k + .012 && p[1] > s.y - s.u * k * .75) continue; }
    if (p[0] < -2.2 && p[1] > 3.5 && strich(p, steil(p)).stumpf > .42) continue; const L = groesse(p), ab = .028 + L * .066, c0 = p.map(x => Math.floor(x / zell)); let ok = true;
    for (let x = -1; ok && x <= 1; x++) for (let y = -1; ok && y <= 1; y++) for (let z = -1; ok && z <= 1; z++) { const l = G.get(key(c0[0] + x, c0[1] + y, c0[2] + z)); if (l) for (const q of l) if ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2 < ab * ab) { ok = false; break; } }
    if (!ok) continue; const k = key(...c0); (G.get(k) || G.set(k, []).get(k)).push(p); F.push([p, L]);
  }
  for (let i = F.length - 1; i > 0; i--) { const j = Math.floor(zz() * (i + 1));[F[i], F[j]] = [F[j], F[i]]; }
  const B = 32, buf = Buffer.alloc(40 + F.length * B + haut.V.length * 16 + haut.D.length * 2); buf.writeUInt32LE(F.length, 0); buf.writeUInt32LE(haut.V.length, 4); buf.writeUInt32LE(haut.D.length, 8); [...mitte, ...blick].forEach((x, i) => buf.writeFloatLE(x, 12 + i * 4));
  const s8 = x => Math.max(-127, Math.min(127, Math.round(x * 127))), u8 = x => Math.max(0, Math.min(255, Math.round(x))), s16 = x => Math.max(-32767, Math.min(32767, Math.round(x * 4000)));
  F.forEach(([p, L], i) => { const o = 40 + i * B, n = steil(p); let d = strich(p, n); const q = kreuz(n, d), w = (zz() - .5) * .34; d = eins(plus(d, q, w)); const g = gefieder(p, n), [kn, ge] = knochen(p), ao = schatten(p, n);
    const ende = plus(p, d, L * .8), faellt = Math.min(.9, Math.max(-.3, koerper(ende) / L)); // so stark krümmt sich der Körper unter der Feder weg
    const wb = laenge(plus(p, [2.75, 5.42, 0], -1)) * 3.9 + rauschen(p, 1.7) * 1.3 + rauschen(p, 4.5) * 1.1 + zz() * .36, phase = wb - Math.floor(wb), kehle = auf(4.95, 4.3, p[1]) * auf(1.3, 2.1, p[0]) * auf(3.3, 4.1, p[1]) , kinn = auf(2.0, 2.5, p[0]) * auf(5.22, 5.02, p[1]);
    buf.writeInt16LE(s16(p[0]), o); buf.writeInt16LE(s16(p[1]), o + 2); buf.writeInt16LE(s16(p[2]), o + 4); buf.writeInt16LE(s16(L), o + 6);
    [...n.map(s8), s8(faellt)].forEach((x, k) => buf.writeInt8(x, o + 8 + k)); [...d.map(s8), s8(zz() * 2 - 1)].forEach((x, k) => buf.writeInt8(x, o + 12 + k));
    [...g.f, g.band * 255, kn, ge * 255, ao * 255, zz() * 255, phase * 255, g.fleck * 255, kehle * 255, kinn * 255].map(u8).forEach((x, k) => buf.writeUInt8(x, o + 16 + k)); });
  let o = 40 + F.length * B; for (const p of haut.V) { const n = steil(p), g = gefieder(p, n), [kn, ge] = knochen(p);[...p].forEach((x, k) => buf.writeInt16LE(s16(x), o + k * 2)); buf.writeUInt8(kn, o + 6); buf.writeUInt8(u8(ge * 255), o + 7); n.map(s8).forEach((x, k) => buf.writeInt8(x, o + 8 + k)); g.f.map(u8).forEach((x, k) => buf.writeUInt8(x, o + 12 + k)); buf.writeUInt8(u8(schatten(p, n) * 255), o + 15); o += 16; }
  for (const x of haut.D) { buf.writeUInt16LE(x, o); o += 2; }
  fs.writeFileSync(path.join(__dirname, "zaunkoenig.bin"), buf); console.log("Federn", F.length, "Haut", haut.V.length, haut.D.length / 3, "Bytes", buf.length, "Auge z", AUGE[2].toFixed(3));
}
