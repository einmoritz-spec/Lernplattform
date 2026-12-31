/* Mäusebussard in 3D, eigenes Modell nach Fotos. Baut Körper, Kopf, Schnabel und Kleingefieder und schreibt daten/bussard.bin.
     node form.js
   Unabhängig von tools/vogel3d und tools/voegel. Maße in cm, Blick +x, oben +y, rechte Seite +z, Boden y = 0.
   Flügel, Schwanz und Beine rechnet js/bussard3d.js je Bild aus Gelenken, sie stehen deshalb nicht in der Datei.
   Aufbau: koerper.js (Form als Abstandsfeld), kopfform.js, kopffarbe.js, kopf.js (Schädel, Farben, Schnabel und Auge), gefieder.js (Größe, Strich, Farbe je Stelle). */
"use strict";
const fs = require("fs"), path = require("path"), { V, klemm, mi, auf, zufall } = require("./rechnen.js"), K = require("./koerper.js"), Kopf = require("./kopf.js"), GF = require("./gefieder.js");
const zz = zufall(20261231);
/* Was die App von jedem großen Vogel wissen will (js/nah-vogel3d.js, js/vogelschau-buehne.js), im Maß der App: mcm Einheiten je cm */
const mcm = .2207, e = x => +(x * mcm).toFixed(4), APP = { gross: 1, bau: "greif", mcm, box: [[e(-25.6), e(12.6)], [e(-2.4), e(36.9)]], mitte: [0, e(20.7), 0], stand: [e(-.4), 0, e(3.5)], fluegel: { spann: e(61) }, schwanz: { l: e(21), spiess: 0 }, wesen: { gleiten: .8, gewichte: { ruetteln: 1 } } };
/* ---------- Haut: Netz aus dem Abstandsfeld ---------- */
function netz(f, kiste, h) {
  const N = kiste.map(k => Math.ceil((k[1] - k[0]) / h) + 1), O = kiste.map(k => k[0]), I = (i, j, k) => (k * (N[1] + 1) + j) * (N[0] + 1) + i, W = new Float32Array((N[0] + 1) * (N[1] + 1) * (N[2] + 1));
  for (let k = 0; k <= N[2]; k++) for (let j = 0; j <= N[1]; j++) for (let i = 0; i <= N[0]; i++) W[I(i, j, k)] = f([O[0] + i * h, O[1] + j * h, O[2] + k * h]);
  const P = [], Z = new Map(), D = [], w = new Float32Array(8);
  for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) { let u = 0; for (let a = 0; a < 8; a++) { w[a] = W[I(i + (a & 1), j + (a >> 1 & 1), k + (a >> 2))]; if (w[a] < 0) u++; } if (!u || u === 8) continue; const s = [0, 0, 0]; let c = 0; for (let a = 0; a < 8; a++) for (const x of [1, 2, 4]) if (!(a & x)) { const b = a | x; if (w[a] < 0 !== w[b] < 0) { const t = w[a] / (w[a] - w[b]); for (let q = 0; q < 3; q++) s[q] += mi(a >> q & 1, b >> q & 1, t); c++; } } Z.set(I(i, j, k), P.length); P.push([0, 1, 2].map(q => O[q] + ([i, j, k][q] + s[q] / c) * h)); }
  for (let k = 1; k < N[2]; k++) for (let j = 1; j < N[1]; j++) for (let i = 1; i < N[0]; i++) { const a = W[I(i, j, k)] < 0, q = (...l) => { l = l.map(x => Z.get(x)); if (l.some(x => x === undefined)) return; a ? D.push(l[0], l[1], l[2], l[0], l[2], l[3]) : D.push(l[0], l[2], l[1], l[0], l[3], l[2]); };
    if (a !== W[I(i + 1, j, k)] < 0) q(I(i, j - 1, k - 1), I(i, j, k - 1), I(i, j, k), I(i, j - 1, k)); if (a !== W[I(i, j + 1, k)] < 0) q(I(i - 1, j, k - 1), I(i - 1, j, k), I(i, j, k), I(i, j, k - 1)); if (a !== W[I(i, j, k + 1)] < 0) q(I(i - 1, j - 1, k), I(i, j - 1, k), I(i, j, k), I(i - 1, j, k)); }
  return { P, D };
}
function backe() {
  const { feld, normal } = K, haut = netz(feld, K.KISTE, .42), auge = Kopf.auge(feld, normal), fest = Kopf.schnabel(feld, normal);
  haut.P = haut.P.map(p => V.p(p, normal(p), -feld(p))); /* Verschattung durch den Körper selbst */
  const schatten = (p, n) => { let s = 0, g = 0; for (let i = 0; i < 24; i++) { const c = 1 - 2 * (i + .5) / 24, a = i * 2.39996, r = Math.sqrt(1 - c * c), d = [r * Math.cos(a), c, r * Math.sin(a)], w = V.k(d, n); if (w < .05) continue; g += w * (c > 0 ? 1.3 : .7); let t = .7, frei = 1; for (let k = 0; k < 8 && t < 14; k++) { const e = feld(V.p(p, d, t)); frei = Math.min(frei, 4 * e / t); if (e < .02) { frei = 0; break; } t += Math.max(.6, e); } s += w * (c > 0 ? 1.3 : .7) * Math.max(0, frei); } return s / g; };
  /* ---------- Federn mit Mindestabstand ---------- */
  const fl = []; let sum = 0; for (let i = 0; i < haut.D.length; i += 3) { const [a, b, c] = [0, 1, 2].map(q => haut.P[haut.D[i + q]]), m = V.m(V.p(V.p(a, b), c), 1 / 3), L = GF.laenge(m, normal(m), auge); sum += V.l(V.x(V.p(b, a, -1), V.p(c, a, -1))) / L ** 2; fl.push([sum, a, b, c]); }
  const FE = [], G = new Map(), Z = .8, key = (x, y, z) => x * 73856093 ^ y * 19349663 ^ z * 83492791;
  for (let n = 0; n < 160000; n++) {
    const r = zz() * sum; let lo = 0, hi = fl.length - 1; while (lo < hi) { const q = lo + hi >> 1; fl[q][0] < r ? lo = q + 1 : hi = q; } let s = zz(), t = zz(); if (s + t > 1) { s = 1 - s; t = 1 - t; } const [, a, b, c] = fl[lo]; let p = [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * s + (c[i] - a[i]) * t); p = V.p(p, normal(p), -feld(p));
    const L = GF.laenge(p, normal(p), auge), ab = L * GF.abstand(p), c0 = p.map(x => Math.floor(x / Z)), w = Math.ceil(ab / Z); let ok = true;
    for (let x = -w; ok && x <= w; x++) for (let y = -w; ok && y <= w; y++) for (let z = -w; ok && z <= w; z++) { const l = G.get(key(c0[0] + x, c0[1] + y, c0[2] + z)); if (l) for (const q of l) if ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2 < ab * ab) { ok = false; break; } } if (!ok) continue;
    const k = key(...c0); (G.get(k) || G.set(k, []).get(k)).push(p); if (Kopf.kahl(p, auge)) continue; FE.push([p, L]);
  }
  /* Reihenfolge mischen, damit sich beim Sparen überall gleich viele weglassen lassen */ for (let i = FE.length - 1; i > 0; i--) { const j = Math.floor(zz() * (i + 1)); [FE[i], FE[j]] = [FE[j], FE[i]]; }
  const i8 = x => Math.max(-127, Math.min(127, Math.round(x * 127))), u8 = x => Math.max(0, Math.min(255, Math.round(x))), i16 = x => Math.max(-32767, Math.min(32767, Math.round(x))), FB = 36, puffer = [];
  for (const [p, L0] of [...FE, ...GF.reihen(feld, normal)]) {
    const eigen = L0 && L0.d, n = eigen ? L0.n : normal(p); let d = eigen ? L0.d : GF.strich(p, n, auge); if (!eigen) d = V.e(V.p(d, V.x(n, d), (zz() - .5) * .28)); const L = eigen ? L0.L : L0 * (.88 + zz() * .26), sicht = eigen ? V.p(p, d, L * .6) : (q => V.p(q, normal(q), -feld(q)))(V.p(p, d, L * .55)), f = { ...GF.farbe(sicht, normal(sicht), auge, zz), ...(eigen ? L0.f : {}) }, [a, b, w] = K.knochen(p);
    const fall = eigen ? L0.fall || 0 : f.fall ?? klemm(feld(V.p(p, d, L * .85)) / L, -.35, .8), h = 1 + (zz() - .5) * .16, B = Buffer.alloc(FB); let o = 0;
    for (const x of [p[0] * 800, p[1] * 800, p[2] * 800, L * 2500]) { B.writeInt16LE(i16(x), o); o += 2; } for (const x of [...n, fall, ...d, zz() * 2 - 1]) B.writeInt8(i8(x), o++);
    for (const x of [...f.c.map(x => x * h), schatten(p, n) * 255, ...(f.rand || f.c), (f.randb || 0) * 255, ...(f.mc || f.c), (f.typ || 0) * 25, (f.w || 0) * 25, a, b, w * 255, (f.breit ?? .42) * 255, (f.franse ?? .4) * 255, (f.kehle || 0) * 255 * (p[0] > 7 ? auf(.3, 1.6, Math.abs(p[1] - K.spalt(p[0]))) : 1), (f.heb ?? .3) * 255]) B.writeUInt8(u8(x), o++); puffer.push(B);
  }
  const hB = Buffer.alloc(haut.P.length * 16), dB = Buffer.alloc(Math.ceil(haut.D.length / 2) * 4); haut.P.forEach((p, i) => { const n = normal(p), q = V.p(p, n, -.16), c = p[0] > 9 && Math.abs(p[1] - K.spalt(p[0])) < .22 ? [150, 66, 58] : GF.farbe(p, n, auge, () => .5).c, [a, b, w] = K.knochen(p), o = i * 16; q.forEach((x, k) => hB.writeInt16LE(i16(x * 800), o + k * 2)); hB.writeUInt8(a, o + 6); hB.writeUInt8(u8(w * 255), o + 7); n.forEach((x, k) => hB.writeInt8(i8(x), o + 8 + k)); hB.writeUInt8(b, o + 11); c.forEach((x, k) => hB.writeUInt8(u8(x * .8), o + 12 + k)); hB.writeUInt8(u8(schatten(p, n) * 255), o + 15); }); haut.D.forEach((x, i) => dB.writeUInt16LE(x, i * 2));
  const fB = Buffer.alloc(fest.P.length * 40); fest.P.forEach((p, i) => [...p, ...fest.N[i], ...fest.C[i].map(x => x / 255), fest.K[i]].forEach((x, k) => fB.writeFloatLE(x, i * 40 + k * 4))); const eB = Buffer.alloc(Math.ceil(fest.D.length / 2) * 4); fest.D.forEach((x, i) => eB.writeUInt16LE(x, i * 2));
  const kopf = { bussard: 1, id: "maeusebussard", name: "Mäusebussard", laenge_cm: 54, spannweite_cm: 122, ...APP, nF: puffer.length, nV: haut.P.length, nD: haut.D.length, nP: fest.P.length, nI: fest.D.length, FB, auge, SK: K.SK };
  let kt = Buffer.from(JSON.stringify(kopf, (k, x) => typeof x === "number" ? Math.round(x * 1e4) / 1e4 : x)); while (kt.length % 4) kt = Buffer.concat([kt, Buffer.from(" ")]); const l = Buffer.alloc(4); l.writeUInt32LE(kt.length); const aus = Buffer.concat([l, kt, ...puffer, hB, dB, fB, eB]);
  const ziel = process.env.DATEN || path.join(__dirname, "daten"); fs.mkdirSync(ziel, { recursive: true }); fs.writeFileSync(path.join(ziel, "bussard.bin"), aus); console.log("Federn", puffer.length, "Haut", haut.P.length, "Schnabel", fest.P.length, "KB", Math.round(aus.length / 1024));
}
module.exports = { backe }; if (require.main === module) backe();
