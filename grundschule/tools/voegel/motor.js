/* Vogelwerkstatt: baut einen Vogel als räumliches Modell (Körper, Schnabel, Auge, Beine, jede Feder einzeln) und zeichnet ihn mit WebGL2.
   Maße in cm. Der Vogel schaut nach +x, oben ist +y, zum Betrachter hin ist +z. Beschreibung der Arten: LIES_MICH.md */
"use strict";
const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  dreh: (p, achse, w) => { const c = Math.cos(w), s = Math.sin(w), d = V.dot(p, achse) * (1 - c), k = V.cross(achse, p); return [p[0] * c + k[0] * s + achse[0] * d, p[1] * c + k[1] * s + achse[1] * d, p[2] * c + k[2] * s + achse[2] * d]; },
};
const klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, weich = (a, b, x) => { x = klemm((x - a) / (b - a)); return x * x * (3 - 2 * x); }, misch = (a, b, t) => a + (b - a) * t, G = Math.PI / 180;
const FARB = new Map(), F = h => { if (Array.isArray(h)) return h; let c = FARB.get(h); if (!c) { const n = parseInt(h.slice(1), 16); c = [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; FARB.set(h, c); } return c; };
const M = (a, b, t) => V.mix(F(a), F(b), klemm(t));                                            // Farben mischen
const wuerfel = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const TAB = (() => { const w = wuerfel(77), t = new Float32Array(4096); for (let i = 0; i < 4096; i++) t[i] = w(); return t; })();
const rausch = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), f = (i, j) => TAB[(i * 73 + j * 151 + ((i * j) & 63) * 7) & 4095]; return misch(misch(f(X, Y), f(X + 1, Y), u), misch(f(X, Y + 1), f(X + 1, Y + 1), u), v); };
/* Abstand zu einem Vieleck, innen negativ; Masken mit weichem Rand für die Zeichnung des Gefieders */
function vieleck(P, x, y) { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const ex = P[j][0] - P[i][0], ey = P[j][1] - P[i][1], wx = x - P[i][0], wy = y - P[i][1], t = klemm((wx * ex + wy * ey) / (ex * ex + ey * ey || 1)), bx = wx - ex * t, by = wy - ey * t; d = Math.min(d, bx * bx + by * by); const c1 = y >= P[i][1], c2 = y < P[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * Math.sqrt(d); }
const flaeche = (P, x, y, w = .1) => 1 - weich(-w, w, vieleck(P, x, y));
const oval = (cx, cy, rx, ry, x, y, w = .25) => 1 - weich(1 - w, 1 + w, Math.hypot((x - cx) / rx, (y - cy) / ry));
const linie = (P, x, y, b, w = .5) => { let d = 1e9; for (let i = 1; i < P.length; i++) { const ex = P[i][0] - P[i - 1][0], ey = P[i][1] - P[i - 1][1], t = klemm(((x - P[i - 1][0]) * ex + (y - P[i - 1][1]) * ey) / (ex * ex + ey * ey || 1)); d = Math.min(d, Math.hypot(x - P[i - 1][0] - ex * t, y - P[i - 1][1] - ey * t)); } return 1 - weich(b * (1 - w), b * (1 + w), d); };

const spline = (P, f) => { const n = P.length - 1, i = Math.min(n - 1, Math.floor(f * n)), t = f * n - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)]; return b.map((_, k) => { const m1 = (c[k] - a[k]) / 2, m2 = (d[k] - b[k]) / 2, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c[k] + (t3 - t2) * m2; }); };
const KN = 60;
/* NEU: Probe „echter und lebendiger“ (weiches Gefieder, Licht, Füße am Ast, Blinzeln, Plustern) */
const NEU = true;
function rahmen(P) {                                                                         // Mittellinie → Punkte mit Achsen
  const L = []; for (let i = 0; i <= KN; i++) { const p = spline(P, i / KN); L.push({ c: [p[0], p[1], 0], r: Math.max(.01, p[2]), zs: p[3] ?? 1 }); }
  for (let i = 0; i <= KN; i++) { const a = L[Math.max(0, i - 1)].c, b = L[Math.min(KN, i + 1)].c; L[i].t = V.norm(V.sub(b, a)); L[i].u = [-L[i].t[1], L[i].t[0], 0]; L[i].w = [0, 0, 1]; }
  return L;
}

class Vogel {
  constructor(art, dichte = 1) { this.a = art; this.dichte = dichte; this.kette = art.kette.map(p => [p[0], p[1], p[2], p[3] ?? 1]); this.R = rahmen(this.kette); this.w = wuerfel(art.wurf || 7);
    this.kopf = { x: this.kette.at(-1)[0], y: this.kette.at(-1)[1], r: this.kette.at(-1)[2] }; this.hals = (art.halsAb ?? this.kette.length - 3) / (this.kette.length - 1); this.kopfAb = (art.kopfAb ?? this.kette.length - 2) / (this.kette.length - 1);
    this.gitter(); this.haut(); this.hoehe(); this.federkleid(); }
  /* ---- Körper als Abstandsfeld ---- */
  feld(x, y, z) {
    let d = 1e9; const R = this.R; for (let i = 0; i < KN; i++) { const a = R[i], b = R[i + 1], zs = (a.zs + b.zs) / 2, Z = z / zs, ex = b.c[0] - a.c[0], ey = b.c[1] - a.c[1], t = klemm(((x - a.c[0]) * ex + (y - a.c[1]) * ey) / (ex * ex + ey * ey || 1)), q = Math.hypot(x - a.c[0] - ex * t, y - a.c[1] - ey * t, Z) - misch(a.r, b.r, t); if (q < d) d = q; }
    for (const [cx, cy, cz, rx, ry, rz, k = 1, minus] of this.a.plus || []) { const Z = Math.abs(z) - cz, l = Math.hypot((x - cx) / rx, (y - cy) / ry, Z / rz), q = (l - 1) * Math.min(rx, ry, rz), h = Math.max(k - Math.abs(d - (minus ? -q : q)), 0) / k; d = minus ? Math.max(d, -q) + h * h * k / 4 : Math.min(d, q) - h * h * k / 4; }
    return d;
  }
  gitter() {
    let a = [1e9, 1e9], b = [-1e9, -1e9], zm = 0; for (const n of this.R) { a = [Math.min(a[0], n.c[0] - n.r), Math.min(a[1], n.c[1] - n.r)]; b = [Math.max(b[0], n.c[0] + n.r), Math.max(b[1], n.c[1] + n.r)]; zm = Math.max(zm, n.r * n.zs); }
    for (const p of this.a.plus || []) if (!p[7]) { a = [Math.min(a[0], p[0] - p[3]), Math.min(a[1], p[1] - p[4])]; b = [Math.max(b[0], p[0] + p[3]), Math.max(b[1], p[1] + p[4])]; zm = Math.max(zm, p[2] + p[5]); }
    const h = this.h = Math.max(b[0] - a[0], b[1] - a[1]) / 120, o = this.o = [a[0] - 3 * h, a[1] - 3 * h], nx = this.nx = Math.ceil((b[0] - a[0]) / h) + 7, ny = this.ny = Math.ceil((b[1] - a[1]) / h) + 7, nz = this.nz = Math.ceil(zm / h) + 5, D = new Float32Array(nx * ny * nz);
    for (let k = 0, p = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) D[p++] = this.feld(o[0] + i * h, o[1] + j * h, (k - 1) * h);
    let S = D; for (let q = 0; q < 2; q++) { const E = new Float32Array(S); for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const p = (k * ny + j) * nx + i; E[p] = (S[p] * 2 + S[p - 1] + S[p + 1] + S[p - nx] + S[p + nx] + S[p - nx * ny] + S[p + nx * ny]) / 8; } S = E; }
    this.D = S;
  }
  probe(x, y, z) { const { h, o, nx, ny, nz, D } = this, a = klemm((x - o[0]) / h, 0, nx - 1.001), b = klemm((y - o[1]) / h, 0, ny - 1.001), c = klemm(Math.abs(z) / h + 1, 0, nz - 1.001), i = a | 0, j = b | 0, k = c | 0, u = a - i, v = b - j, w = c - k, p = (k * ny + j) * nx + i, e = nx * ny, f = q => misch(misch(D[q], D[q + 1], u), misch(D[q + nx], D[q + nx + 1], u), v); return misch(f(p), f(p + e), w); }
  normal(x, y, z) { const e = this.h * .8; return V.norm([this.probe(x + e, y, z) - this.probe(x - e, y, z), this.probe(x, y + e, z) - this.probe(x, y - e, z), z < 0 ? this.probe(x, y, z + e) - this.probe(x, y, z - e) : this.probe(x, y, z + e) - this.probe(x, y, z - e)]); }
  /* Oberfläche: Dual-Gitter (Surface Nets) */
  haut() {
    const { h, o, nx, ny, nz, D } = this, id = new Int32Array(nx * ny * nz).fill(-1), P = [], T = [], e = nx * ny, ecke = [0, 1, nx, nx + 1, e, e + 1, e + nx, e + nx + 1], KA = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const p = (k * ny + j) * nx + i; let m = 0; for (let q = 0; q < 8; q++) if (D[p + ecke[q]] < 0) m++; if (!m || m === 8) continue; let s = [0, 0, 0], n = 0; for (const [a, b] of KA) { const x = D[p + ecke[a]], y = D[p + ecke[b]]; if ((x < 0) === (y < 0)) continue; const t = x / (x - y); s[0] += misch(a & 1, b & 1, t); s[1] += misch(a >> 1 & 1, b >> 1 & 1, t); s[2] += misch(a >> 2, b >> 2, t); n++; } id[p] = P.length; P.push([o[0] + (i + s[0] / n) * h, o[1] + (j + s[1] / n) * h, (k - 1 + s[2] / n) * h]); }
    const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? T.push([a, b, c], [a, c, d]) : T.push([a, c, b], [a, d, c]); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const p = (k * ny + j) * nx + i, a = D[p] < 0; if (a !== D[p + 1] < 0) quad(id[p], id[p - nx], id[p - nx - e], id[p - e], !a); if (a !== D[p + nx] < 0) quad(id[p], id[p - e], id[p - e - 1], id[p - 1], !a); if (a !== D[p + e] < 0) quad(id[p], id[p - 1], id[p - 1 - nx], id[p - nx], !a); }
    this.HP = P; this.HT = T;
  }
  /* Höhe der Seitenfläche über der Mitte: darauf liegt der angelegte Flügel */
  hoehe() {
    const { nx, ny, nz, D, h } = this, e = nx * ny; let H = new Float32Array(e).fill(-1); for (let p = 0; p < e; p++) for (let k = nz - 2; k > 0; k--) if (D[p + k * e] < 0) { const a = D[p + k * e], b = D[p + (k + 1) * e]; H[p] = (k - 1 + a / (a - b)) * h; break; }
    for (let q = 0; q < 70; q++) { const N = new Float32Array(H); for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const p = j * nx + i; if (H[p] >= 0) continue; let s = 0, n = 0; for (const d of [-1, 1, -nx, nx]) if (H[p + d] >= 0) { s += H[p + d]; n++; } if (n) N[p] = s / n * .97; } H = N; }
    for (let q = 0; q < 5; q++) { const N = new Float32Array(H); for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const p = j * nx + i; N[p] = (H[p] * 2 + H[p - 1] + H[p + 1] + H[p - nx] + H[p + nx]) / 6; } H = N; } this.H = H;
  }
  seite(x, y) { const { nx, ny, h, o, H } = this, a = klemm((x - o[0]) / h, 1, nx - 2.01), b = klemm((y - o[1]) / h, 1, ny - 2.01), i = a | 0, j = b | 0, u = a - i, v = b - j, p = j * nx + i; return Math.max(.1 * h, misch(misch(H[p], H[p + 1], u), misch(H[p + nx], H[p + nx + 1], u), v)); }
  /* Stelle auf der Mittellinie */
  nah(x, y, z, bis = KN) { let d = 1e9, s = 0; const R = this.R; for (let i = 0; i < bis; i++) { const a = R[i], b = R[i + 1], ex = b.c[0] - a.c[0], ey = b.c[1] - a.c[1], t = klemm(((x - a.c[0]) * ex + (y - a.c[1]) * ey) / (ex * ex + ey * ey || 1)), q = Math.hypot(x - a.c[0] - ex * t, y - a.c[1] - ey * t, z) - misch(a.r, b.r, t); if (q < d) { d = q; s = i + t; } } return s; }
  farbeBei(x, y, z, n, s) { const k = this.kopf, a = klemm(s, 0, KN - 1e-6), i = a | 0, u = this.R[i].u, S = s / KN; const p = { x, y, z: Math.abs(z), s: S, v: n[0] * u[0] + n[1] * u[1], n, kx: (x - k.x) / k.r, ky: (y - k.y) / k.r, kz: Math.abs(z) / k.r, kopf: weich(this.kopfAb - .06, this.kopfAb, S), r: rausch(x * 3 + 9, y * 3 + z), w: this.w() }; const f = this.a.farbe(p); const E = this.a.auge, fr = E.federring; if (fr && !E.vorn) { const d = Math.hypot((p.kx - E.ort[0]) , (p.ky - E.ort[1]) * 1.12) / E.r, q = weich(1.05, 1.2, d) * (1 - weich(1.2 + fr[1] * .6, 1.25 + fr[1], d + (p.w - .5) * .2)); if (d < 1.3 + fr[1]) return { c: M(f.c || f, fr[0], q * (fr[2] ?? .85)), l: .8, b: .3, heb: .04 }; } return f.c ? f : { c: f }; }

  /* ---- Netz: Punkte im Ruhezustand mit Bindung an die Mittellinie ---- */
  neu() { this.P = []; this.I = []; this.n = 0; }
  punkt(p, n, t, q, c, m, bind, extra) { this.P.push({ p, n, t, q, c, m, b: bind, e: extra }); return this.n++; }
  /* Eine Feder: Ursprung, Richtung, Flächennormale, Länge, Breite. m = Zeichnung */
  feder(L, B, stuecke, quer, ort, farbe, m, bind, form = 0) {
    const i0 = this.n; for (let i = 0; i <= stuecke; i++) { const t = i / stuecke; for (let j = 0; j <= quer; j++) { const q = j / quer * 2 - 1, { p, n } = ort(t, q); this.punkt(p, n, t, q, typeof farbe === "function" ? F(farbe(t, q)) : farbe, m, bind, form); } }
    for (let i = 0; i < stuecke; i++) for (let j = 0; j < quer; j++) { const a = i0 + i * (quer + 1) + j, b = a + quer + 1; this.I.push(a, a + 1, b + 1, a, b + 1, b); }
  }
  federkleid() {
    this.neu(); const A = this.a, g = this.w, R = this.R, kr = this.kopf.r, Lk = A.feder?.kopf ?? kr * .3, Lr = A.feder?.rumpf ?? this.kette.reduce((m, p) => Math.max(m, p[2]), 0) * .27, halsS = this.hals;
    /* Haut darunter, etwas dunkler */
    for (const z of [1, -1]) { const i0 = this.n; for (const p0 of this.HP) { const p = [p0[0], p0[1], p0[2] * z], n = this.normal(...p), s = this.nah(...p), c = this.farbeBei(...p, n, s); this.punkt(p, n, 0, 0, V.mul(F(typeof c.c === "function" ? c.c(.6, 0) : c.c), .93), { glanz: c.glanz }, s, 9); } for (const [a, b, c] of this.HT) z > 0 ? this.I.push(i0 + a, i0 + b, i0 + c) : this.I.push(i0 + a, i0 + c, i0 + b); }
    /* Kleingefieder */
    const lang = s => misch(Lr, Lk, weich(halsS - .12, this.kopfAb + .02, s / KN)), fl = [], T = this.HT, P = this.HP; let summe = 0;
    for (const [a, b, c] of T) { const e = V.cross(V.sub(P[b], P[a]), V.sub(P[c], P[a])), m = V.mul(V.add(V.add(P[a], P[b]), P[c]), 1 / 3), s = this.nah(...m), l = lang(s); summe += V.len(e) / 2 / (l * l) * 15 * this.dichte; fl.push([summe, a, b, c, s]); }
    const N = Math.round(summe), kahl = A.kahl, reihe = []; for (let q = 0; q < N; q++) { const z = (q + g()) / N * summe; let lo = 0, hi = fl.length - 1; while (lo < hi) { const m = lo + hi >> 1; fl[m][0] < z ? lo = m + 1 : hi = m; } const [, a, b, c] = fl[lo]; let u = g(), v = g(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const p = V.add(P[a], V.add(V.mul(V.sub(P[b], P[a]), u), V.mul(V.sub(P[c], P[a]), v))); reihe.push(p); }
    for (const zs of [1, -1]) for (const q of reihe) {
      const p = [q[0], q[1], Math.max(0, q[2]) * zs], n = this.normal(...p), s = this.nah(...p), i = Math.min(KN - 1, s | 0), vor = lang(s) * .42, f = this.farbeBei(p[0] - R[i].t[0] * vor, p[1] - R[i].t[1] * vor, p[2], n, s); if (f.kahl || kahl?.(p)) continue; let d = V.mul(R[i].t, -1); if (A.strich) d = V.norm(V.add(d, A.strich(p, s / KN))); if (s > KN - 3) d = V.norm(V.add(d, [0, -.15, 0])); d = V.norm(V.sub(d, V.mul(n, V.dot(d, n)))); d = V.norm(V.add(d, V.mul(V.cross(n, d), (g() - .5) * .34)));
      const l = lang(s) * (.8 + g() * .45) * (f.l || 1), b = l * (f.b || .40), quer = V.cross(n, d), heb = (f.heb ?? .10) * l * .75, tief = .12 * l, sa = g(), h0 = 1 + (g() - .5) * (A.streu ?? .05), c = typeof f.c === "function" ? (t, q) => V.mul(F(f.c(t, q)), h0) : V.mul(F(f.c), h0);
      const unten = this.unterFluegel(p[0] + d[0] * l * .4, p[1] + d[1] * l * .4);
      const auf = (o, t) => { const want = -tief + (tief + heb) * Math.pow(t, .7), e = this.probe(...o.p); if (t > .25 && e < want) o.p = V.add(o.p, V.mul(n, Math.min(l * .6, want - e))); return o; };
      this.feder(l, b, 3, 2, (t, x) => auf({ p: V.add(V.add(p, V.mul(d, l * (t - .25))), V.add(V.mul(quer, x * b), V.mul(n, -tief + (tief + heb) * Math.pow(t, .7) - Math.abs(x) * .16 * b - t * t * l * l * .04 / this.kette[2][2]))), n: V.norm(V.add(n, V.add(V.mul(quer, x * .13), V.mul(d, .07 * (t - .4))))) }, t), c, { ...f, saat: sa, unten }, s, 1);
    }
    this.fest = { P: this.P, I: this.I, n: this.n }; this.gefaltet(); this.gesicht();
  }
  /* liegt die Stelle unter dem angelegten Flügel? */
  unterFluegel(x, y) { const W = this.a.fluegel; if (!W) return false; const A = W.schulter, B = W.spitze, L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], q = a[0] < 0 ? [a[1], -a[0]] : [-a[1], a[0]], u = ((x - A[0]) * a[0] + (y - A[1]) * a[1]) / L, H = W.hoehe * misch(misch(.55, 1, weich(-.02, .2, u)), W.ende ?? .16, weich(.3, 1, u)), v = ((x - A[0]) * q[0] + (y - A[1]) * q[1] - (W.bogen ?? .06) * L * Math.sin(Math.PI * klemm(u))) / H + .5; return u > (W.bug ?? .22) && u < .86 && v > .16 + (W.flanke ?? 0) && v < .96; }
  zeichnung(gr, i, n, seite) { const f = this.a.schwinge(gr, i, n, seite); return f.c ? f : { c: f }; }
  /* ---- Angelegter Flügel: Reihen wie Dachziegel ---- */
  gefaltet() {
    this.neu(); const W = this.a.fluegel; if (!W) { this.falt = { P: [], I: [], n: 0 }; return; } const A = W.schulter, B = W.spitze, L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], q = [-a[1], a[0]], oben = q[1] > 0 ? 1 : -1, up = [q[0] * oben, q[1] * oben], H = u => W.hoehe * misch(misch(.55, 1, weich(-.02, .2, u)), W.ende ?? .16, weich(.3, 1, u)), bieg = W.bogen ?? .06, g = this.w;
    const stelle = (u, v) => { const h = (v - .5) * H(u) + bieg * L * Math.sin(Math.PI * klemm(u)); return [A[0] + a[0] * L * u + up[0] * h, A[1] + a[1] * L * u + up[1] * h]; };
    /* Was über den Rücken hinausragt, wird an den Rumpf herangezogen (frei 0 = liegt an, 1 = steht hoch), zur Spitze hin nicht mehr */
    const anlegen = (X, Y, uu) => { const R = this.R, b = Math.floor(this.hals * KN); let d = 1e9, m = 0, qx = 0, qy = 0; for (let i = 0; i < b; i++) { const p = R[i].c, l = Math.hypot(X - p[0], Y - p[1]), e = l - R[i].r; if (e < d) { d = e; m = i; qx = (X - p[0]) / (l || 1); qy = (Y - p[1]) / (l || 1); } } if (d <= 0 || qx * R[m].u[0] + qy * R[m].u[1] < 0) return [X, Y, 0, 0, 0]; const f = misch(W.frei ?? .28, 1, weich(.55, .95, uu)), z = d * (1 - f); return [X - qx * z, Y - qy * z, z / W.hoehe, qx, qy]; };
    const leg = (gr, i, n, u0, v0, u1, v1, br, lage, krumm = 0) => { const p0 = stelle(u0, v0), p1 = stelle(u1, v1), l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), d = [(p1[0] - p0[0]) / l, (p1[1] - p0[1]) / l], e = [-d[1], d[0]], b = br * W.hoehe, f = this.zeichnung(gr, i, n, "o"), dick = (W.dicke ?? .028) * W.hoehe, h0 = 1 + (g() - .5) * .07;
      const bs = misch(Math.min(KN * .999, this.nah(p0[0], p0[1], 0, Math.floor(this.hals * KN))), mittig, W.starr ?? .8), c = typeof f.c === "function" ? (t, x) => V.mul(F(f.c(t, x)), h0) : V.mul(F(f.c), h0);
      for (const z of [1, -1]) this.feder(l, b, 9, 4, (t, x) => { const k = krumm * l * Math.sin(Math.PI * t), [X, Y, ueber, rx, ry] = anlegen(p0[0] + d[0] * l * t + e[0] * (x * b + k), p0[1] + d[1] * l * t + e[1] * (x * b + k), misch(u0, u1, t)), m = this.h * 1.5, hz = Math.max(this.seite(X, Y) * (1 - .5 * weich(0, .3, ueber)), (W.aussen ?? 0) * weich(.5, .72, misch(u0, u1, t))), gx = (this.seite(X + m, Y) - this.seite(X - m, Y)) / 2 / m, gy = (this.seite(X, Y + m) - this.seite(X, Y - m)) / 2 / m, auf = 1.6 * weich(0, .22, ueber), no = V.norm([-gx + e[0] * x * .22 + d[0] * .06 + rx * auf, -gy + e[1] * x * .22 + d[1] * .06 + ry * auf, 1]); const un = W.flanke ?? 0, uu = misch(u0, u1, t), vv = misch(v0, v1, t) + x * b / W.hoehe * .8, off = dick * (.6 + lage * .75 + .5 * t - .35 * x * x + i / n * .4) - (1 - weich(.0, (W.bug ?? .22) + .10, uu)) * dick * 13 * misch(1, .45, weich(.6, .95, vv)) - (un ? (1 - weich(un - .06, un + .12, vv)) * dick * 8 * (1 - weich(.6, .85, uu)) : 0); return { p: [X, Y, (hz + off) * z], n: [no[0], no[1], no[2] * z] }; }, c, { ...f, saat: g() }, bs, gr === "HS" ? 3 : 2); };
    const mittig = this.nah(...stelle(.38, .5), 0, Math.floor(this.hals * KN));   // Flügel bleibt beim Beugen ein Stück: Bindung fast nur an seine Mitte
    const T = W.schirm ?? .74, ds = W.schulterfedern ?? 1, hs = W.hs ?? 7, uAS = W.armEnde ?? .62;
    for (let i = 0; i < hs; i++) { const f = i / (hs - 1); leg("HS", i, hs, .42 - f * .04, .16 + f * .25, misch(1, uAS + .06, Math.pow(f, .85)), .42 + f * .14, .11, f * .6, -.015); }
    for (let i = 0; i < 8; i++) { const f = i / 7; leg("AS", i, 8, .26 + f * .05, .08 + f * .52, misch(uAS - .06, uAS + .02, f), .1 + f * .55, .115, 1 + f * .5, 0); }
    for (let i = 0; i < 4; i++) { const f = i / 3; leg("TF", i, 4, .26 + f * .02, .62 + f * .16, misch(T, T - .17, f), .52 + f * .34, .145, 2 + f * .7, .02); }
    for (let i = 0; i < 9; i++) { const f = i / 8; leg("GD", i, 9, .15 + f * .03, .06 + f * .66, misch(.40, .47, f) + (W.gd ?? 0), .06 + f * .72, .105, 3.2 + f * .3, 0); }
    for (let i = 0; i < 9; i++) { const f = i / 8; leg("MD", i, 9, .08 + f * .02, .08 + f * .72, misch(.28, .335, f), .08 + f * .76, .095, 4 + f * .3, 0); }
    for (let r = 3; r >= 0; r--) for (let i = 0; i < 8; i++) { const f = (i + (r % 2) * .5) / 8, u = .06 + r * .05; leg("KD", r * 8 + i, 32, u - .09, .08 + f * .78, u + .05, .08 + f * .82, .085, 5 + (3 - r) * .4, 0); }
    if (ds > 0) for (let r = 2; r >= 0; r--) for (let i = 0; i < 6; i++) { const f = (i + r * .3) / 6, u = .04 + f * .30 * Math.min(1.2, ds); leg("SF", r * 6 + i, 18, u, 1.12 - r * .05, u + (.17 + .11 * f) * (.6 + .5 * ds), misch(1.02, .98 - .34 * ds, r / 2) - f * .10, .10 + .02 * ds, 6 + r * .5, -.05); }
    this.falt = { P: this.P, I: this.I, n: this.n };
  }
  /* ---- Schnabel, Auge ---- */
  gesicht() {
    this.neu(); const S = this.a.schnabel, k = this.kopf, r = k.r, W = (S.winkel ?? 0) * G, ca = Math.cos(W), sa = Math.sin(W), o = [k.x + S.ort[0] * r, k.y + S.ort[1] * r], RU = 16, KS = KN - .001;
    /* Schnitte [Länge 0..1, oben, unten, halbe Breite] in cm, getrennt nach Ober- und Unterschnabel an der Schnabelspalte */
    const N = 34, nase = S.nase === false ? null : S.nase || [.2, .68], P = S.form, teil = (ob) => { const i0 = this.n; for (let i = 0; i <= N; i++) { const t = this.a.haken && !ob ? Math.min(.773, i / N) : i / N, [, yo, yu, b, m = 0] = (() => { let j = 1; while (j < P.length - 1 && P[j][0] < t) j++; const A = P[j - 1], B = P[j], f = klemm((t - A[0]) / (B[0] - A[0] || 1)), e = f; return A.map((v, q) => misch(v, B[q] ?? 0, e)); })(); const lx = t * S.laenge * (ob ? 1 : S.unter ?? .96), bieg = (S.bogen ?? 0) * t * t * S.laenge;
      for (let j = 0; j <= RU; j++) { const w = j / RU * Math.PI, cy = Math.sin(w), cz = Math.cos(w), rund = S.flach ? Math.pow(cy, .7) : cy, y = (ob ? m + (yo - m) * rund : m + (yu - m) * rund) + bieg, z = b * cz * (ob ? 1 : .92); const p = [o[0] + lx * ca - y * sa, o[1] + lx * sa + y * ca, z], ny = ob ? cy : -cy, n = V.norm([-ny * sa + .05, ny * ca, cz * 1.1]); const f = S.farbe(t, klemm((y - yu) / (yo - yu || 1)), z / (b || 1), ob); let fc = F(f.c || f); if (j < 1 || j === RU) fc = V.mul(fc, misch(ob ? .42 : .30, 1, weich(.90, 1, t))); if (ob && nase) fc = V.mul(fc, 1 - .62 * oval(nase[0], nase[1], nase[2] ?? .045, .16, t, cy, .45)); this.punkt(p, n, t, 0, fc, { glanz: f.glanz ?? .35 }, KS, ob ? 5 : 6); } if (NEU) for (const z of [-1, 1]) this.punkt([o[0] + lx * ca - (m + bieg) * sa, o[1] + lx * sa + (m + bieg) * ca, z * b * .93], ob ? [sa, -ca, 0] : [-sa, ca, 0], t, 0, M('#a04a3e', '#5e2c28', t), { glanz: .5 }, KS, ob ? 5 : 6); }
      const W1 = RU + 3; for (let i = 0; i < N; i++) { const a = i0 + i * W1 + RU + 1, b = a + W1; this.I.push(a, b, a + 1, a + 1, b, b + 1); } for (let i = 0; i < N; i++) for (let j = 0; j < RU; j++) { const a = i0 + i * W1 + j, b = a + W1; ob ? this.I.push(a, b, a + 1, a + 1, b, b + 1) : this.I.push(a, a + 1, b, a + 1, b + 1, b); } };
    teil(true); teil(false); let tE = 0; while (tE < .5 && this.probe(o[0] + tE * S.laenge * ca, o[1] + tE * S.laenge * sa, 0) < 0) tE += .02; tE = Math.max(0, tE + .03); this.gelenk = [o[0] + tE * S.laenge * ca, o[1] + tE * S.laenge * sa, 0]; this.schnabelAchse = W;
    /* Mundwinkel: Haut zwischen Ober- und Unterschnabel und dunkler Rachen, nur bei offenem Schnabel zu sehen */
    { const w = t => { let j = 1; while (j < P.length - 1 && P[j][0] < t) j++; const A = P[j - 1], B = P[j], f = klemm((t - A[0]) / (B[0] - A[0] || 1)); return [misch(A[3], B[3], f), misch(A[4] || 0, B[4] || 0, f)]; }, pt = (t, z) => { const [b, m] = w(t); return [o[0] + t * S.laenge * ca - m * sa, o[1] + t * S.laenge * sa + m * ca, b * z]; }, haut = M(S.farbe(.05, .4, 0, false).c || S.farbe(.05, .4, 0, false), "#c98a5a", .35);
      for (const z of [-1, 1]) { const i0 = this.n; for (let i = 0; i <= 6; i++) for (const e of [5, 6]) this.punkt(pt(tE + i / 6 * .2, z * .97), [0, 0, z], 0, 0, haut, { glanz: .3 }, KS, e); for (let i = 0; i < 6; i++) { const a = i0 + i * 2; this.I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
      const i0 = this.n; for (const z of [-1, 1]) for (const e of [5, 6]) this.punkt(pt(tE + .06, z), [.4, 0, .6], 0, 0, F("#5a1f1c"), { glanz: 0 }, KS, e); this.I.push(i0, i0 + 1, i0 + 2, i0 + 2, i0 + 1, i0 + 3); }
    /* Auge */
    /* Iris, Pupille, Lid und Spiegelung zeichnet der Shader an jeder Stelle: uv = Lage auf der Kugel (x zum Schnabel hin, y nach oben) */
    const E = this.a.auge, er = E.r * r, vorn = E.vorn, K = 12, U = 28; let S0, en;
    if (vorn) { const y = k.y + E.ort[1] * r, z = E.ort[0] * r; let x = k.x + r * 2; while (x > k.x && this.probe(x, y, z) > 0) x -= r * .01; S0 = [x, y, z]; en = V.norm([1, vorn.hoch ?? -.03, vorn.aussen ?? .22]); }   // Eulen: beide Augen schauen nach vorn
    else { const ex = k.x + E.ort[0] * r, ey = k.y + E.ort[1] * r; let ez = r * 2; while (ez > 0 && this.probe(ex, ey, ez) > 0) ez -= r * .02; S0 = [ex, ey, ez]; en = this.normal(ex, ey, ez); en = V.norm([en[0] * .7, en[1] * .5, en[2]]); }
    for (const z of [1, -1]) { const n0 = [en[0], en[1], en[2] * z], c = V.add([S0[0], S0[1], S0[2] * z], V.mul(n0, er * (E.vor ?? -.25))), qx = V.norm(V.cross([0, 1, 0], n0)), qy = V.cross(n0, qx), i0 = this.n, lid = E.lid;
      for (let i = 0; i <= K; i++) for (let j = 0; j <= U; j++) { const a = i / K * Math.PI * .54, b = j / U * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), lx = Math.cos(b) * sa, ly = Math.sin(b) * sa, n = V.add(V.mul(n0, ca), V.add(V.mul(qx, lx), V.mul(qy, ly))), w = a / (Math.PI / 2) / (sa || 1); this.punkt(V.add(c, V.mul(n, er)), n, lx * w * (vorn ? z : 1), ly * w, F(E.farbe), { glanz: vorn ? 1 : 0, saum: [E.ring || "#15130f", E.pupille ?? .42], muster: [lid?.farbe || E.lidfarbe || E.ring || "#15130f", lid ? 2 + (lid.oben ?? .62) : 0, lid?.neig ?? 0] }, KS, 7); }
      for (let i = 0; i < K; i++) for (let j = 0; j < U; j++) { const a = i0 + i * (U + 1) + j, b = a + U + 1; this.I.push(a, b, a + 1, a + 1, b, b + 1); } }
    this.ges = { P: this.P, I: this.I, n: this.n };
  }
  /* ---- Haltung: Mittellinie biegen, Kopf drehen ---- */
  haltung(h) {
    const K = h.kette ? this.kette.map((p, i) => [h.kette[i]?.[0] ?? p[0], h.kette[i]?.[1] ?? p[1], h.kette[i]?.[2] ?? p[2], p[3]]) : this.kette, Q = rahmen(K), i0 = Math.round(this.hals * KN), i1 = Math.max(i0 + 2, Math.round(this.kopfAb * KN)), gier = (h.gier || 0) * G, nick = (h.nick || 0) * G, roll = (h.roll || 0) * G;
    if (h.kette) { const R = this.R, k = (h.kopf || 0) * G, dr = p => V.dreh(p, [0, 0, 1], k), o = Q[i1].c; for (let i = KN; i >= i1; i--) { Q[i].c = V.add(o, dr(V.sub(R[i].c, R[i1].c))); Q[i].t = dr(R[i].t); Q[i].u = dr(R[i].u); Q[i].r = R[i].r; } for (let i = i1 - 7; i < i1; i++) if (i > 0) { const f = weich(i1 - 8, i1, i); Q[i].t = V.norm(V.mix(Q[i].t, Q[i1].t, f)); Q[i].u = [-Q[i].t[1], Q[i].t[0], 0]; } }
    if (gier || nick || roll) { const o = Q[i1].c, ach = [0, 1, 0]; for (let i = i0; i <= KN; i++) { const f = weich(i0, i1, i), q = Q[i], t = p => { let x = V.dreh(p, [0, 0, 1], nick * f); x = V.dreh(x, [1, 0, 0], roll * f); return V.dreh(x, ach, gier * f); }; q.c = i < i1 ? V.add(o, V.sub(q.c, o)) : V.add(o, t(V.sub(q.c, o))); q.t = t(q.t); q.u = t(q.u); q.w = t(q.w); } }
    return Q;
  }
  /* ---- Offener Flügel ----
     falt 1..0: Der Flügel kommt aus der angelegten Lage. Knochen und Federn sind dann ineinandergeschoben und liegen in Richtung des angelegten Flügels */
  mitRumpf(h, ort) { const Q = this.haltung(h), i = Math.min(KN - 1, Math.round(this.nah(ort[0], ort[1], 0, Math.floor(this.hals * KN)))), q = Q[i], R = this.R[i], w = Math.atan2(q.t[1], q.t[0]) - Math.atan2(R.t[1], R.t[0]); return p => { const x = p[0] - R.c[0], y = p[1] - R.c[1]; return [q.c[0] + x * Math.cos(w) - y * Math.sin(w), q.c[1] + x * Math.sin(w) + y * Math.cos(w)]; }; }
  halbOffen(fa, h) {
    const O = this.a.offen, W = this.a.fluegel; if (!fa || !W) return O; const mit = this.mitRumpf(h, W.schulter);   // der angelegte Flügel folgt dem aufgerichteten Rumpf
    const A = mit(W.schulter), B = mit(W.spitze), l = Math.hypot(B[0] - A[0], B[1] - A[1]), e = fa * fa * (3 - 2 * fa), lang = O.hand * .5 + O.hs[1], k = misch(1, l * .92 / lang, e);
    return { ...O, zu: [(B[0] - A[0]) / l, (B[1] - A[1]) / l, .1], ort: [misch(O.ort[0], A[0], e), misch(O.ort[1], A[1], e), O.ort[2] * misch(1, 1.5, e)], arm: O.arm * misch(1, .2, e), hand: O.hand * misch(1, .5, e) * k, hs: O.hs.map(v => v * k), tiefe: O.tiefe * misch(1, .72, e), breite: O.breite * misch(1, .8, e), winkel: [(O.winkel?.[0] ?? 10) * ge(fa), (O.winkel?.[1] ?? 84) * ge(fa), O.winkel?.[2] ?? .8] };
    function ge(q) { return 1 - .86 * q; }
  }
  offen(h) {
    const f = h.fluegel, O = this.halbOffen(f.falt || 0, h), ge = 1 - .82 * (f.falt || 0); this.neu(); const g = wuerfel(5), nH = O.hs.length, nA = O.nAS ?? 11;
    for (const z of [1, -1]) {
      const m = z > 0 ? f : (h.fluegelLinks || f), S = [O.ort[0], O.ort[1], (O.ort[2]) * z], e1 = m.arm * G, e2 = (m.arm + m.hand) * G, p1 = (m.pfeil ?? 0) * G, p2 = (m.pfeilHand ?? 10) * G, tw = (m.dreh ?? 0) * G;
      const ri = (e, p) => [-Math.sin(p) * Math.cos(e * .3), Math.sin(e) * Math.cos(p), Math.cos(e) * Math.cos(p) * z], fa = m.falt || 0, zu = O.zu && [O.zu[0], O.zu[1], O.zu[2] * z], d1 = V.norm(zu ? V.mix(ri(e1, p1), zu, fa) : ri(e1, p1)), d2 = V.norm(zu ? V.mix(ri(e2, p2), zu, fa) : ri(e2, p2)), hin = (d, w) => { let b = V.norm(V.sub([-1, 0, 0], V.mul(d, -d[0]))); return V.norm(V.dreh(b, d, w * z)); }, b1 = hin(d1, tw), b2 = hin(d2, tw * 1.4);
      const E = V.add(S, V.mul(d1, O.arm)), HB = O.hand, spitz = V.add(E, V.mul(d2, HB)), no = (d, b) => { const n = V.norm(V.cross(d, b)); return n[1] * 1 + n[0] * 0 >= 0 || Math.abs(n[1]) < .02 && n[2] * z < 0 ? n : V.mul(n, -1); };
      /* obere Seite: für beide Flügel gleich gerichtet */
      const n1 = V.mul(V.cross(b1, d1), z), n2 = V.mul(V.cross(b2, d2), z), wo = u => { const t = klemm(u), k = V.add(S, V.mul(d1, O.arm * t)); return k; };
      const leg = (gr, i, n, base, dir, nn, len, br, lage, seite, bend) => { const c = this.zeichnung(gr, i, n, seite), quer = V.norm(V.cross(nn, dir)), s = seite === "u" ? -1 : 1, h0 = 1 + (g() - .5) * .06, col = typeof c.c === "function" ? (t, x) => V.mul(F(c.c(t, x * z * s)), h0) : V.mul(F(c.c), h0); const dick = O.arm * .010;
        this.feder(len, br, gr === "HS" || gr === "AS" ? 10 : 5, 4, (t, x) => ({ p: V.add(V.add(base, V.mul(dir, len * t)), V.add(V.mul(quer, x * br * (1 - .1 * t)), V.mul(nn, s * dick * (lage + .3 * t) + (bend || 0) * len * t * t - x * x * br * .12))), n: V.mul(V.norm(V.add(nn, V.mul(quer, x * .28))), s) }), col, { ...c, saat: g(), duenn: gr === "HS" || gr === "AS" }, -1, gr === "HS" ? (O.finger ? (i < O.finger ? 4 : 3) : 3) : 2); };
      const bend = m.biegung ?? .05, tiefe = O.tiefe, faHand = i => misch(O.winkel?.[0] ?? 10, O.winkel?.[1] ?? 84, Math.pow(i / (nH - 1), O.winkel?.[2] ?? .8)) * G;
      const teile = seite => {
        const L = seite === "u" ? [["HS", 1, 0], ["AS", 1, 0], ["UG", O.unterdecke ?? .50, 1.3], ["UM", .36, 2.3], ["UK", .22, 3.3]] : [["HS", 1, 0], ["AS", 1, 0], ["GD", O.decke ?? .54, 1.5], ["MD", .36, 2.5], ["KD", .22, 3.5]];
        for (const [gr, anteil, lage] of L) {
          if (gr === "HS") for (let i = nH - 1; i >= 0; i--) { const w = faHand(i), base = V.add(E, V.mul(d2, HB * misch(1, .04, Math.pow(i / (nH - 1), .8)))), dir = V.norm(V.add(V.mul(d2, Math.cos(w)), V.mul(b2, Math.sin(w)))); leg("HS", i, nH, base, dir, n2, O.hs[i], O.breite * (1.1 - .15 * (i < 3 ? 1 : 0)), lage + i * .02, seite, bend * (1 - i / nH * .7)); }
          else if (gr === "AS") for (let i = 0; i < nA; i++) { const u = i / (nA - 1), base = wo(1 - u * .97), w = misch(86, 97, u) * ge * G, dir = V.norm(V.add(V.mul(d1, Math.cos(w)), V.mul(b1, Math.sin(w)))); leg("AS", i, nA, base, dir, V.norm(V.mix(n2, n1, weich(0, .4, u))), tiefe * misch(1, O.innen ?? .92, u), O.arm / nA * .95, lage + .25 + i * .015, seite, bend * .4); }
          else {
            const nn = gr === "KD" || gr === "UK" ? 2 : 1; for (let r = 0; r < nn; r++) { const an = anteil * (r ? .55 : 1);
              const mA = Math.round(nA * (1 + (lage > 2 ? .5 : 0))), mH = Math.round(nH * (lage > 2 ? .9 : 1));
              for (let i = 0; i < mH; i++) { const f = i / (mH - 1), w = misch(O.winkel?.[0] ?? 10, O.winkel?.[1] ?? 84, Math.pow(f, .55)) * G, base = V.add(E, V.mul(d2, HB * misch(.98, .02, f))), dir = V.norm(V.add(V.mul(d2, Math.cos(w)), V.mul(b2, Math.sin(w)))), len = Math.min(misch(tiefe * .5, tiefe, weich(0, .7, f)), O.hs[Math.min(nH - 1, Math.round(f * (nH - 1)))] * .8) * an * .95; leg(seite === "u" ? gr : lage < 2 ? "HD" : gr, i, mH, base, dir, n2, len, Math.max(HB / mH * 1.15, len * .2), lage + r + .5, seite, 0); }
              for (let i = 0; i < mA; i++) { const u = i / (mA - 1), base = wo(1 - u * .98), w = misch(86, 97, u) * ge * G, dir = V.norm(V.add(V.mul(d1, Math.cos(w)), V.mul(b1, Math.sin(w)))); leg(gr, i, mA, base, dir, n1, tiefe * an, O.arm / mA * 1.05, lage + r, seite, 0); } }
          }
        } };
      teile("o"); teile("u");
      /* Vorderkante als schmale Röhre */
      const rohr = (a, b, ra, rb, gr) => this.rohr(a, b, ra, rb, F((c => typeof c === "function" ? c(.3, 0) : c)(this.zeichnung(gr, 0, 4, "o").c)), 8, -1); const rr = tiefe * (O.kante ?? .055); rohr(V.add(S, V.mul(d1, -O.arm * .1)), E, rr * 1.5, rr, "KD"); rohr(E, spitz, rr, rr * .3, "KD");
    }
    return { P: this.P, I: this.I, n: this.n };
  }
  rohr(a, b, ra, rb, c, U = 8, bind = -1, glanz = .25) { const d = V.norm(V.sub(b, a)), q = V.norm(V.cross(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), r = V.cross(d, q), i0 = this.n; for (let i = 0; i <= 5; i++) for (let j = 0; j <= U; j++) { const w = j / U * 2 * Math.PI, n = V.add(V.mul(q, Math.cos(w)), V.mul(r, Math.sin(w))), t = i / 5; this.punkt(V.add(V.mix(a, b, t), V.mul(n, misch(ra, rb, t))), n, t, 0, F(typeof c === "function" ? c(t) : c), { glanz }, bind, 8); } for (let i = 0; i < 5; i++) for (let j = 0; j < U; j++) { const x = i0 + i * (U + 1) + j, y = x + U + 1; this.I.push(x, y, x + 1, x + 1, y, y + 1); } }
  /* ---- Schwanz ---- */
  schwanz(h, Q) {
    const S = this.a.schwanz; this.neu(); if (!S) return this; const n = S.n ?? 12, sp = (h.faecher ?? S.ruhe ?? 4) * G, ne = ((h.schwanz ?? 0) + (S.winkel ?? 0)) * G, halb = n / 2, g = wuerfel(3), dach = h.fluegel ? 0 : (S.dach ?? .2);
    for (let q = halb - 1; q >= 0; q--) for (const z of [1, -1]) { const f = (q + .5) / halb, w = sp * f, l = Array.isArray(S.laengen) ? spline(S.laengen.map(v => [v]), f)[0] : S.laengen, d = [-Math.cos(w) * Math.cos(ne), -Math.sin(-ne) * -1 * Math.cos(w), Math.sin(w) * z], up = V.norm([Math.sin(-ne), Math.cos(ne), 0]), quer = V.norm(V.cross(up, d)), base = [S.ort[0], S.ort[1] - f * dach * S.breite, (S.weite ?? S.breite * .5) * f * z];
      for (const seite of ["o", "u"]) { const c = this.zeichnung("ST", q, halb, seite), s = seite === "u" ? -1 : 1, h0 = 1 + (g() - .5) * .05, col = typeof c.c === "function" ? (t, x) => V.mul(F(c.c(t, x * z)), h0) : V.mul(F(c.c), h0), krumm = S.locke?.(q) || 0; this.feder(l, S.breite, 10, 4, (t, x) => { const p = V.add(V.add(base, V.mul(d, l * t)), V.add(V.mul(quer, x * S.breite * .5), V.mul(up, s * .012 * l + (1 - f) * .02 * l - x * x * S.breite * .08))); if (krumm) { p[1] += krumm * l * t * t; p[0] += Math.abs(krumm) * l * t * t * t * .7; } if (S.bogen) p[1] += S.bogen * l * t * t; return { p, n: V.mul(V.norm(V.add(up, V.mul(quer, x * .25))), s) }; }, col, { ...c, saat: g(), duenn: true }, 0, S.spitz ? 3 : 2); } }
    this.a.zusatz?.(this, h); return { P: this.P, I: this.I, n: this.n };
  }
  /* ---- Beine und Füße ---- */
  beine(h) {
    const B = this.a.bein; this.neu(); if (!B || h.beine === false) return { P: [], I: [], n: 0 }; const c = B.farbe, st = h.beine || "sitz";
    for (const z of [1, -1]) {
      const lage = (h.bein && (z > 0 ? h.bein[0] : h.bein[1])) || {}, hu = [...(h.hueft ? this.mitRumpf(h, B.ort)(B.ort) : [B.ort[0], B.ort[1]]), B.ort[2] * z];
      if (st === "flug") { const d = B.flug ?? [-1, -.05], a = hu, b = V.add(a, [d[0] * B.lauf, d[1] * B.lauf, 0]); this.rohr(a, b, B.dicke, B.dicke * .8, c); for (const w of [-.12, 0, .12]) this.rohr(b, V.add(b, [d[0] * B.zehe, d[1] * B.zehe - .05 * B.zehe, w * B.zehe]), B.dicke * .7, B.dicke * .3, c); continue; }
      const zz = B.ort[2] * z * (h.ast?.weit ?? B.weit ?? 1), A0 = h.ast, fx = A0 ? (B.fuss?.[0] ?? 0) + (A0.vor || 0) + (zz + (lage.x || 0)) * A0.achse[0] / A0.achse[2] : (B.fuss?.[0] ?? B.ort[0]) + (lage.x || 0), fy = A0 ? (A0.hoch || 0) + (zz + (lage.x || 0)) * A0.achse[1] / A0.achse[2] + (lage.y || 0) : (B.fuss?.[1] ?? 0) + (lage.y || 0), fuss = [fx, fy + B.dicke * .8, A0 ? zz + (lage.x || 0) : zz], fersW = (A0?.neig ?? B.neig ?? 18) * G, ferse = V.add(fuss, [-Math.sin(fersW) * B.lauf, Math.cos(fersW) * B.lauf, 0]);
      if (B.hose) this.schenkel(hu, ferse, B); else this.rohr(hu, ferse, B.dicke * 1.3, B.dicke, c); this.rohr(ferse, fuss, B.dicke, B.dicke * .82, c); { const ab = V.norm(V.sub(fuss, ferse)), g = B.dicke * 1.5; this.rohr(V.sub(ferse, V.mul(ab, g)), ferse, B.dicke * .95, B.dicke * 1.32, c); this.rohr(ferse, V.add(ferse, V.mul(ab, g)), B.dicke * 1.32, B.dicke * .95, c); } const kr = B.kralle || M(typeof c === 'function' ? c(1) : c, '#17130f', .8); if (h.ast) { this.griff(h.ast, fuss, B, c, kr); continue; } const kr0 = B.kralle || M(typeof c === 'function' ? c(1) : c, '#17130f', .8); if (h.greift) { for (const w of [-.28, 0, .28]) { const m = V.add(fuss, [B.zehe * .5, B.dicke * .3, w * B.zehe]); this.rohr(fuss, m, B.dicke * .8, B.dicke * .7, c); const m2 = V.add(m, [B.zehe * .16, -B.zehe * .20, 0]); this.rohr(m, m2, B.dicke * .72, B.dicke * .5, c); this.rohr(m2, V.add(m2, [B.zehe * .05, -B.zehe * .24, 0]), B.dicke * .42, B.dicke * .08, kr); } this.rohr(fuss, V.add(fuss, [-B.zehe * .4, -B.zehe * .1, 0]), B.dicke * .8, B.dicke * .4, c); }
      else { for (const w of [-.42, 0, .42]) { const z1 = V.add(fuss, [Math.cos(w) * B.zehe * .5, B.dicke * .05, Math.sin(w) * B.zehe * .5]), z2 = V.add(fuss, [Math.cos(w) * B.zehe * .86, -B.dicke * .42, Math.sin(w) * B.zehe * .86]); this.rohr(fuss, z1, B.dicke * .78, B.dicke * .62, c); this.rohr(z1, z2, B.dicke * .68, B.dicke * .42, c); this.rohr(z2, V.add(fuss, [Math.cos(w) * B.zehe * 1.04, -B.dicke * .6, Math.sin(w) * B.zehe * 1.04]), B.dicke * .36, B.dicke * .08, kr); } if (B.schwimm) { const i0 = this.n, t = [[0, 0], [.95, -.42], [.95, 0], [.95, .42]].map(([l, w]) => V.add(fuss, [Math.cos(w) * B.zehe * l, -B.dicke * .3, Math.sin(w) * B.zehe * l])); t.forEach(p => this.punkt(p, [0, 1, 0], 0, 0, F(c), {}, -1, 8)); this.I.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3); } this.rohr(fuss, V.add(fuss, [-B.zehe * .4, -B.dicke * .4, 0]), B.dicke * .7, B.dicke * .3, c); }
    }
    return { P: this.P, I: this.I, n: this.n };
  }
  /* Zehen umfassen den Ast: drei nach vorn, eine nach hinten, mit Gliedern und Krallen. ast: { achse, r (cm), vor } , Oberkante des Asts auf Höhe der Füße */
  griff(A, f, B, c, kr) {
    const a = V.norm(A.achse), hoch = V.norm(V.sub([0, 1, 0], V.mul(a, a[1]))); let vor = V.cross(hoch, a); if (vor[0] < 0) vor = V.mul(vor, -1); const m = V.sub(f, V.mul(hoch, A.r + B.dicke * .8)), R = A.r + B.dicke * .62;
    const pt = (w, s) => V.add(V.add(m, V.mul(a, s)), V.add(V.mul(hoch, Math.cos(w) * R), V.mul(vor, Math.sin(w) * R)));
    for (const [sp, dir, l] of [[-.42, 1, .86], [0, 1, 1.05], [.42, 1, .9], [.04, -1, .8]]) { const n = 8, W = Math.min(2.5, B.zehe * l / R) * dir; let p = V.add(f, [0, -B.dicke * .1, 0]); for (let i = 1; i <= n; i++) { const t = i / n, q = pt(W * t, sp * B.zehe * Math.pow(t, .7) * .9), d = B.dicke * misch(.86, .5, t), kn = i % 3 === 2 ? 1.16 : 1; this.rohr(p, q, d * (i % 3 === 0 ? 1.16 : 1), d * kn, c); p = q; }
      let kp = p; for (let i = 1; i <= 4; i++) { const t = i / 4, w = W + dir * B.zehe * .30 * t / R, q = V.add(pt(w, sp * B.zehe * .9), V.mul(V.add(V.mul(hoch, Math.cos(w)), V.mul(vor, Math.sin(w))), B.dicke * (.35 * Math.sin(Math.PI * t) - .25 * t))); this.rohr(kp, q, B.dicke * .44 * (1 - (t - .25) * .95), B.dicke * .44 * (1 - t * .92), kr, 8, -1, .7); kp = q; } }
  }
  ast(A) {
    this.neu(); const a = V.norm(A.achse), hoch = V.norm(V.sub([0, 1, 0], V.mul(a, a[1]))), q = V.cross(a, hoch), L = A.lang ?? 40, N = 300, U = 64, f0 = this.a.bein.fuss?.[0] ?? 0, m0 = V.add([f0 + (A.vor || 0), A.hoch || 0, 0], V.mul(hoch, -A.r));
    const biege = s => V.add(V.mul(hoch, -.0016 * (A.krumm ?? 1) * s * s / A.r + .10 * A.r * (rausch(s * .22 / A.r + 40, 3) - rausch(40, 3))), V.mul(a, s));
    const rad = s => A.r * (1 - .010 * s / A.r * .5) * (1 + .20 * Math.exp(-Math.pow((s - 6.5 * A.r) / (.55 * A.r), 2)) + .16 * Math.exp(-Math.pow((s + 9 * A.r) / (.6 * A.r), 2)));
    for (let i = 0; i <= N; i++) for (let j = 0; j <= U; j++) { const s = (i / N - .5) * L, w = j / U * 2 * Math.PI, n = V.add(V.mul(hoch, Math.cos(w)), V.mul(q, Math.sin(w))), ju = j % U, ri = rausch(s * .55 / A.r + 7, ju * .9) * .55 + rausch(s * 2.2 / A.r, ju * 1.7 + 9) * .45, R = rad(s) * (1 + (ri - .55) * .10), fl = rausch(s * .9 / A.r + 90, ju * .22 + 4), al = .8 * weich(.70, .80, rausch(s * .7 / A.r + 20, ju * .3 + 30)) * weich(-.3, .6, Math.cos(w)); let c = M(M("#4d4238", "#8d7f6d", ri * 1.15 - .1), "#6d6355", fl * .6); c = M(c, "#8a9a72", al * .75); this.punkt(V.add(V.add(m0, biege(s)), V.mul(n, R)), V.norm(V.add(n, V.mul(a, (rausch((s + .1) * 3 / A.r, ju) - rausch(s * 3 / A.r, ju)) * 1.2))), 0, 0, c, { glanz: 0 }, -1, 8); }
    for (let i = 0; i < N; i++) for (let j = 0; j < U; j++) { const x = i * (U + 1) + j, y = x + U + 1; this.I.push(x, y, x + 1, x + 1, y, y + 1); }
    if (A.schnee) for (const [lage, dick] of [[0, 1]]) { const i0 = this.n, NS = 200, US = 20; for (let i = 0; i <= NS; i++) for (let j = 0; j <= US; j++) { const s = (i / NS - .5) * L, w = (j / US - .5) * 2.3, fr = Math.min(1, Math.max(0, (Math.abs(s - (A.frei?.[0] ?? 0)) - (A.frei?.[1] ?? 2)) / (A.r * .9))), h = A.schnee * A.r * (.55 + .6 * rausch(s * .55 / A.r + 60, 2)) * weich(0, 1, fr) * Math.pow(Math.max(0, Math.cos(w * 1.36)), .55), n = V.add(V.mul(hoch, Math.cos(w * .8)), V.mul(q, Math.sin(w * .8))); this.punkt(V.add(V.add(m0, biege(s)), V.mul(V.add(V.mul(hoch, Math.cos(w)), V.mul(q, Math.sin(w))), rad(s) * .97 + h)), n, 0, 0, M("#8c9cb2", "#a9b6c6", rausch(s * 9, j)), { glanz: 0 }, -1, 8); } for (let i = 0; i < NS; i++) for (let j = 0; j < US; j++) { const x = i0 + i * (US + 1) + j, y = x + US + 1; this.I.push(x, y, x + 1, x + 1, y, y + 1); } }
    return { P: this.P, I: this.I, n: this.n };
  }
  schenkel(a, b, B) {
    const f = q => { const c = typeof B.hoseFarbe === "function" ? B.hoseFarbe(q) : B.hoseFarbe || B.farbe; return c.c ? c : { c }; }, d = V.norm(V.sub(b, a)), q = V.norm(V.cross(d, [0, 0, 1])), r = V.cross(d, q), l = V.len(V.sub(b, a)), R = t => misch(B.hose, B.dicke * 1.5, Math.pow(t, 1.25)), fl = B.hoseFeder ?? B.hose * .85, g = wuerfel(11); this.rohr(a, b, B.hose * .9, B.dicke * 1.3, F(typeof f(0).c === "function" ? f(0).c(.5, 0) : f(0).c), 10, -1, 0);
    for (let i = 0; i < 130; i++) { const t = i / 130 * .92 + g() * .03, w = i * 2.4 + g() * .4, n = V.add(V.mul(q, Math.cos(w)), V.mul(r, Math.sin(w))), quer = V.cross(n, d), o = V.add(V.mix(a, b, t), V.mul(n, R(t) * .92)), le = fl * (1 - t * .45) * (.8 + g() * .4), br = le * .4, m = f(t), h = 1 + (g() - .5) * .1; this.feder(le, br, 3, 2, (u, x) => ({ p: V.add(V.add(o, V.mul(d, le * (u - .2))), V.add(V.mul(quer, x * br), V.mul(n, (u - .3) * le * .10 - u * le * (B.hose / l) * .55 * (1 - t) - Math.abs(x) * br * .2))), n: V.norm(V.add(n, V.mul(quer, x * .3))) }), typeof m.c === "function" ? (u, x) => V.mul(F(m.c(u, x)), h) : V.mul(F(m.c), h), { ...m, saat: g() }, -1, 1); }
  }
  /* Kleiner Fisch im Schnabel. bei = Stelle am Schnabel (0 Wurzel, 1 Spitze), hin = Richtung zum Kopf des Fischs, x entlang des Schnabels */
  fisch({ cm, hin, bei }) {
    this.neu(); const S = this.a.schnabel, W = this.schnabelAchse, ca = Math.cos(W), sa = Math.sin(W), l = S.laenge * bei, dreh = v => [v[0] * ca - v[1] * sa, v[0] * sa + v[1] * ca, v[2]], o = V.add(this.gelenk, dreh([l, 0, 0])), d = V.norm(dreh(hin)), hoch = V.norm(V.cross(Math.abs(d[2]) > .95 ? [1, 0, 0] : [0, 0, 1], d)), q = V.cross(d, hoch), N = 18, U = 14, KS = KN - .001, i0 = this.n;
    const r = t => .125 * cm * Math.pow(Math.sin(Math.PI * Math.pow(klemm(t * .93 + .035), .78)), .8) + .012 * cm;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= U; j++) { const t = i / N, w = j / U * 2 * Math.PI, y = Math.sin(w), z = Math.cos(w), n = V.add(V.mul(hoch, y), V.mul(q, z)), p = V.add(V.add(o, V.mul(d, (t - .5) * cm * .84 + cm * .05)), V.add(V.mul(hoch, y * r(t)), V.mul(q, z * r(t) * .55))); const auge = Math.abs(t - .89) < .035 && Math.abs(y - .25) < .3; this.punkt(p, n, 0, 0, F(auge ? "#14181a" : V.mix(F("#e3ebec"), F("#5c7278"), weich(-.15, .6, y))), { glanz: 1.2 }, KS, 8); }
    for (let i = 0; i < N; i++) for (let j = 0; j < U; j++) { const a = i0 + i * (U + 1) + j, b = a + U + 1; this.I.push(a, b, a + 1, a + 1, b, b + 1); }
    const f0 = this.n, e = V.add(o, V.mul(d, -.36 * cm)); for (const [x, y] of [[0, .03], [-.17, .13], [-.12, 0], [-.17, -.13], [0, -.03]]) this.punkt(V.add(e, V.add(V.mul(d, x * cm), V.mul(hoch, y * cm))), q, 0, 0, F("#9db0b2"), { glanz: .6 }, KS, 8); this.I.push(f0, f0 + 1, f0 + 2, f0, f0 + 2, f0 + 4, f0 + 4, f0 + 2, f0 + 3);
    return { P: this.P, I: this.I, n: this.n };
  }
  /* ---- Alles zusammen in eine Haltung bringen ---- */
  bauen(h = {}) {
    const Q = this.haltung(h), R = this.R, pl = h.plustern || 0, wi = h.wind || 0, wz = h.windzeit || 0, LF = this.a.feder?.rumpf ?? 1; if (pl) for (let i = 0; i <= KN; i++) { const f = weich(0, .22, i / KN) * (1 - weich(this.hals - .02, this.kopfAb + .04, i / KN)); Q[i].r *= 1 + pl * .17 * f; } const teile = [this.fest, this.ges]; if (h.fluegel) teile.push(this.offen(h)); else teile.push(this.falt); teile.push(this.schwanz(h, Q), this.beine(h)); if (h.fisch) teile.push(this.fisch(h.fisch)); if (h.ast) teile.push(this.ast(h.ast)); let n = 0, m = 0; for (const t of teile) { n += t.n; m += t.I.length; }
    const D = new Float32Array(n * 24), I = new Uint32Array(m); let p = 0, q = 0, o = 0, auf = (h.schnabel || 0) * G, gz = this.gelenk, mitte = Q[Math.round(KN * .4)];
    for (const t of teile) {
      for (const v of t.P) {
        let x = v.p, N = v.n, b = v.b; if (v.e === 6 && auf) { const d = V.sub(x, gz); x = V.add(gz, V.dreh(d, [0, 0, 1], -auf)); } if (v.e === 5 && auf) { const d = V.sub(x, gz); x = V.add(gz, V.dreh(d, [0, 0, 1], auf * .18)); }
        const ao0 = v.e === 1 || v.e === 9 ? 1 : 1; let ao = ao0;
        if (b >= 0) { const s = klemm(b, 0, KN - .0001), i = s | 0, f = s - i, a = R[i], c = R[i + 1], A = Q[i], C = Q[i + 1], ct = V.mix(a.c, c.c, f), T = V.norm(V.mix(a.t, c.t, f)), U = V.norm(V.mix(a.u, c.u, f)), d = V.sub(x, ct), l = [V.dot(d, T), V.dot(d, U), d[2]], ln = [V.dot(N, T), V.dot(N, U), N[2]], T2 = V.norm(V.mix(A.t, C.t, f)), U2 = V.norm(V.mix(A.u, C.u, f)), W2 = V.norm(V.mix(A.w, C.w, f)), c2 = V.mix(A.c, C.c, f), g = misch(misch(A.r, C.r, f) / misch(a.r, c.r, f), 1, i > this.kopfAb * KN ? 1 : 0); x = V.add(c2, V.add(V.mul(T2, l[0]), V.add(V.mul(U2, l[1] * g), V.mul(W2, l[2] * g)))); N = V.add(V.mul(T2, ln[0]), V.add(V.mul(U2, ln[1]), V.mul(W2, ln[2]))); }
        if (v.e === 1 && (pl || wi)) { const W = wi ? wi * Math.max(0, rausch(v.p[0] * 1.1 / LF * .36 + wz * 2.1, v.p[1] * 1.1 / LF * .36 + v.p[2] * .4) - .42) * 1.9 : 0; x = V.add(x, V.mul(N, Math.pow(v.t, 1.4) * LF * (pl * .30 + W) * (1 - .86 * weich(this.kopfAb - .10, this.kopfAb + .06, b / KN)))); }
        const c = v.c, k = v.m || {}, sa = k.saum, mu = v.e === 7 && h.lid !== undefined ? [k.muster[0], 2 + misch(k.muster[1] > .5 ? k.muster[1] - 2 : 1.25, -.72, h.lid), k.muster[2] * (1 - h.lid)] : k.muster, sf = sa ? F(sa[0]) : [0, 0, 0], mf = mu ? F(mu[0]) : [0, 0, 0]; D.set([x[0], x[1], x[2], N[0], N[1], N[2], v.t, v.q, c[0], c[1], c[2], sf[0], sf[1], sf[2], sa ? sa[1] : 0, mf[0], mf[1], mf[2], mu ? mu[1] : 0, mu ? mu[2] : 0, k.glanz || 0, k.saat || 0, v.e + (k.duenn ? .5 : 0), ao], p); p += 24;
      }
      const ruht = !h.fluegel; if (t === this.fest && ruht) { for (let k = 0; k < t.I.length; k += 3) { if (t.P[t.I[k]].m?.unten) continue; I[q++] = t.I[k] + o; I[q++] = t.I[k + 1] + o; I[q++] = t.I[k + 2] + o; } } else for (const i of t.I) I[q++] = i + o; o += t.n;
    }
    return { D, I: I.subarray(0, q), mitte: mitte.c, gross: this.a.laenge };
  }
}

Vogel.prototype.mitZusatz = true;   // Haken am Oberschnabel (haken) und eigene Bauteile (zusatz) sind fest eingebaut

/* ---- Zeichnen ---- */
const VS = `#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 c;layout(location=4) in vec4 sa;layout(location=5) in vec3 mf;layout(location=6) in vec2 mw;layout(location=7) in vec4 x;
uniform mat4 S;uniform mat3 B;uniform mat4 LS;out vec3 vn,vc,vm,vp;out vec4 vs,vl;out vec2 vu,vw;flat out float art,saat;out float gl;
void main(){gl_Position=S*vec4(p,1);vn=B*n;vp=B*p;vc=c;vs=sa;vm=mf;vw=mw;vu=uv;gl=x.x;saat=x.y;art=x.z;vl=LS*vec4(p,1);}`;
const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 vn,vc,vm,vp;in vec4 vs,vl;in vec2 vu,vw;flat in float art,saat;in float gl;out vec4 o;uniform vec3 L;uniform float schatten,boden;uniform sampler2DShadow karte;uniform vec3 ku;uniform highp sampler2D tiefe;uniform vec4 ta;
float weich(float a,float b,float x){return smoothstep(a,b,x);}
float h(float a){return fract(sin(a*91.7+saat*47.3)*4375.5);}
void main(){
  float A=floor(art+.01);bool feder=A>.5&&A<4.5;float t=vu.x,q=vu.y,aq=abs(q);vec3 c=vc;float rand=1.;
  if(feder){
    /* Umriss: runde, spitze oder gefingerte Fahne */
    float br=A<1.5?pow(max(0.,1.-pow(max(0.,(t-.45)/.55),2.4)),.5):A<2.5?pow(max(0.,1.-pow(max(0.,(t-.62)/.38),2.3)),.5):A<3.5?mix(1.,.0,pow(max(0.,(t-.55)/.45),2.2)):(t<.42?1.:mix(1.,.50,smoothstep(.42,.56,t)))*pow(max(0.,1.-pow(max(0.,(t-.82)/.18),2.4)),.5);
    br*=mix(.55,1.,smoothstep(0.,.18,t));float str=0.;if(A<1.5){br=1.02-.30*t*t;str=h(floor((q*(1.-.15*t)+1.)*9.)+3.);float str2=h(floor((q+1.)*21.)+31.);if(t>.60+.46*str*(1.-.45*q*q)-.10*str2)discard;c*=.92+.11*str+.06*str2;}
    if(aq>br)discard;rand=br-aq;
    /* weicher, fein gezupfter Rand statt harter Schuppen: am Rand fällt Punkt für Punkt weg, beim Verkleinern wird daraus ein Verlauf */
    float zupf=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+saat));float locker=A<1.5?.55*smoothstep(.05,.6,t):.05;if(rand<locker*zupf)discard;
        float barb=sin((t*(A<1.5?26.:80.)+aq*(A<1.5?9.:16.))*3.14159+saat*9.);c*=1.+barb*(A<1.5?.030:.020);
    if(vw.x>.5){float m=0.;if(vw.x<1.5)m=1.-weich(vw.y*.7,vw.y*1.25,aq+.10*t);else if(vw.x<2.5)m=weich(-.12,.18,sin((t*vw.y-aq*.35)*6.2832));else if(vw.x<3.5)m=weich(vw.y-.035,vw.y+.035,t-aq*aq*.05);else if(vw.x<4.5)m=1.-weich(.75,1.05,length(vec2(q/.62,(t-.74)/max(.05,vw.y))));else if(vw.x<5.5)m=weich(vw.y-.05,vw.y+.03,t-.30*aq)*(1.-weich(vw.y+.16,vw.y+.24,t-.30*aq));else if(vw.x<6.5)m=weich(vw.y-.06,vw.y+.06,-q);else if(vw.x<7.5)m=weich(-.2,.2,sin((t*vw.y+.6*sin(aq*7.+saat*6.))*6.2832));else if(vw.x<8.5)m=1.-weich(.7,1.05,length(vec2((q-.22)/.40,(t-.80)/max(.03,vw.y))));else{float z=t*vw.y+.35*sin(q*5.+saat*9.)+saat;m=max(1.-weich(.12,.24,aq+.10*sin(t*19.+saat*7.)),weich(.55,.85,sin(z*6.2832))*weich(.12,.35,t));}c=mix(c,vm,m);}
    if(vs.w>0.){float e=min(rand,(1.-t)*2.4);c=mix(c,vs.rgb,1.-weich(vs.w*.55,vs.w*1.2,e));}
    if(A>1.5&&A<4.5)c=mix(c,c*.62,(1.-weich(.02,.07,aq))*.35);
    c*=mix(A<1.5?.93:.72,1.,weich(0.,A<1.5?.5:.34,t));c*=mix(A<1.5?1.:.84,1.,weich(0.,.11,rand));
  }
  vec3 N=normalize(vn);if(!gl_FrontFacing&&(feder))N=N;if(N.z<0.&&feder)N.z*=-.4;N=normalize(N);
  if(A>.5&&A<1.5){vec3 X=dFdx(vp),Y=dFdy(vp);vec3 Qd=X*dFdy(t)-Y*dFdx(t);float ql=length(Qd);if(ql>1e-9){float s2=h(floor((q+1.)*9.)+3.);N=normalize(N+Qd/ql*(s2-.5)*.38);}}
  /* Verschattung in Falten und an Kanten: wie viel steht ringsum näher am Betrachter */
  float ao=1.;{vec2 sz=vec2(textureSize(tiefe,0)),uvp=gl_FragCoord.xy/sz;float s=0.,g=0.,z0=gl_FragCoord.z,dr=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;for(int i=0;i<20;i++){float fi=(float(i)+.5)/20.,w=float(i)*2.39996+dr,rr=ta.x*fi*fi+ta.x*.03;float zd=(z0-texture(tiefe,uvp+vec2(cos(w),sin(w))*rr).r)*ta.y;float need=rr*ta.z*.55;s+=smoothstep(need*.35,need*1.4,zd)*(1.-smoothstep(ta.w,ta.w*2.2,zd));g+=1.;}ao=1.-s/g;ao=mix(.30,1.,ao*ao*(3.-2.*ao));}
  float sch=1.;if(schatten>.5){vec3 s=vl.xyz/vl.w*.5+.5;sch=0.;for(int i=0;i<16;i++){float w=float(i)*2.4,r=sqrt(float(i)+.5)*.0022;sch+=texture(karte,vec3(s.xy+vec2(cos(w),sin(w))*r,s.z-.006));}sch/=16.;}
  /* Licht in linearen Werten: warme Sonne, blauer Himmel, Widerschein vom Boden, durchscheinende Ränder */
  c=pow(max(c,0.),vec3(2.2));float d=dot(N,L),wk=feder?.34:.12,w=clamp((d+wk)/(1.+wk),0.,1.);w*=w>0.?1.:0.;float son=w*mix(.10,1.,sch),hi=N.y*.5+.5;
  vec3 licht=(mix(vec3(.40,.37,.30),vec3(.62,.74,.95),smoothstep(0.,1.,hi))*.80+vec3(.10)*max(N.z,0.))*ao+vec3(1.62,1.44,1.16)*son*mix(.75,1.,ao);
  if(fract(art)>.3&&N.y<.2)licht+=vec3(.35,.30,.18)*(1.-hi);
  vec3 H=normalize(L+vec3(0,0,1));float sp=pow(max(0.,dot(N,H)),A>6.5&&A<7.5?90.:gl>.9?22.:14.);
  vec3 f=c*licht;if(A>6.5&&A<7.5&&vs.w>.001){
    /* Auge: r 0 Mitte .. 1 Rand der Halbkugel. Iris mit Strahlen, dunklem Saum und Schatten unter dem Lid, darüber die feuchte Hornhaut mit einer Spiegelung */
    float r=length(vu),w=atan(vu.y,vu.x),k=max(fwidth(r),.012),ir=gl>.5?.80:.74,pu=vs.w*(gl>.5?1.:1.24);
    float st=.5+.5*sin(w*37.+sin(w*11.)*2.);st=mix(st,.5+.5*sin(w*83.+1.7),.45);float q=clamp((r-pu)/(ir-pu),0.,1.);
    vec3 i=vc*mix(.80,1.16,st*smoothstep(0.,.5,q))*mix(1.12,.72,smoothstep(.45,1.,q));i*=mix(.60,1.,smoothstep(0.,.16,q));
    i*=1.+.42*smoothstep(-.1,.75,-vu.y*.9+vu.x*.25)*(1.-smoothstep(.8,1.,q));
    i*=mix(.42,1.,smoothstep(.72,.05,vu.y));
    vec3 e=mix(vec3(.018,.018,.024),i,smoothstep(pu-k,pu+k,r));e=mix(e,vs.rgb*.7,smoothstep(ir-k,ir+k*1.5,r));
    e+=vec3(.10,.13,.17)*smoothstep(-.2,1.,vu.y)*(1.-smoothstep(.3,.9,r))*.55;
    vec3 sp=normalize(vec3(-.30,.50,.81));float g=dot(N,sp),ga=gl>.5?.977:.945;e+=vec3(.96,.98,1.)*smoothstep(ga-.012-k*.1,ga+.010+k*.1,g);e+=vec3(.07,.08,.10)*smoothstep(.80,.99,dot(N,normalize(vec3(.34,-.40,.85))));
    if(vw.x>.001){float lo=vw.x-2.-vw.y*vu.x-.34*vu.x*vu.x,lu=-(.80-.30*vu.x*vu.x),d=min(lo-vu.y,vu.y-lu);
      e*=mix(.45,1.,smoothstep(0.,.20,lo-vu.y));vec3 h=vm*(.55+.62*hi)*mix(.45,1.,smoothstep(-.02,-.13,d));e=mix(h,e,smoothstep(-k,k,d));}
    f=e;
  }else if(A>6.5&&A<7.5)f=c;else{f+=gl*sp*mix(vec3(.30),c*2.2+.05,.65)*.55*mix(.25,1.,sch)*ao;
    /* Saum im Gegenlicht: am Umriss leuchten die Federspitzen */
    float saum=pow(1.-clamp(N.z,0.,1.),2.6);f+=saum*ao*(feder?1.:.35)*(c*1.1+.035)*mix(vec3(.35,.42,.55),vec3(1.9,1.65,1.2),smoothstep(-.3,.8,dot(N,normalize(vec3(-.75,.6,-.35)))))*.85;
    if(feder&&gl>.95){float ir=clamp(dot(N,H),0.,1.);vec3 sc=.5+.5*cos(6.2832*(vec3(.00,.33,.67)+1.15*ir+.10*saat+.25*vp.y*.0));f+=pow(ir,5.)*(sc*vec3(.10,.17,.20)+vec3(.01))*mix(.3,1.,sch)*ao*.6;}f=f*(1.+f*.10)/(1.+f*.42)*1.12;f=mix(f,.62+.38*(1.-exp((.62-f)/.38)),step(.62,f));/* helles Weiß läuft weich aus, damit weiße Federn Zeichnung behalten */f=pow(f,vec3(1./2.2));}
  o=vec4(pow(clamp(f,0.,1.),vec3(1.)),1.);
}`;
/* Säugetiere (tools/tiere) behalten ihre eigene, glattere Beleuchtung ohne Tiefenbild: new Buehne(px, FS_TIER) */
const FS_TIER = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 vn,vc,vm,vp;in vec4 vs,vl;in vec2 vu,vw;flat in float art,saat;in float gl;out vec4 o;uniform vec3 L;uniform float schatten,boden;uniform sampler2DShadow karte;uniform vec3 ku;
float weich(float a,float b,float x){return smoothstep(a,b,x);}
float h(float a){return fract(sin(a*91.7+saat*47.3)*4375.5);}
void main(){
  float A=floor(art+.01);bool feder=A>.5&&A<4.5;float t=vu.x,q=vu.y,aq=abs(q);vec3 c=vc;float rand=1.;
  if(feder){
    /* Umriss: runde, spitze oder gefingerte Fahne */
    float br=A<1.5?pow(max(0.,1.-pow(max(0.,(t-.45)/.55),2.4)),.5):A<2.5?pow(max(0.,1.-pow(max(0.,(t-.62)/.38),2.3)),.5):A<3.5?mix(1.,.0,pow(max(0.,(t-.55)/.45),2.2)):(t<.42?1.:mix(1.,.50,smoothstep(.42,.56,t)))*pow(max(0.,1.-pow(max(0.,(t-.82)/.18),2.4)),.5);
    br*=mix(.55,1.,smoothstep(0.,.18,t));if(A<1.5){float z=h(floor((t*7.+aq*3.)))*.16*smoothstep(.55,1.,t);br-=z;}
    if(aq>br)discard;rand=br-aq;
    /* weicher, fein gezupfter Rand statt harter Schuppen: am Rand fällt Punkt für Punkt weg, beim Verkleinern wird daraus ein Verlauf */
    float zupf=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+saat));float locker=A<1.5?.42*smoothstep(.10,.75,t):.05;if(rand<locker*zupf)discard;
    if(A<1.5&&(1.-t)<.30*zupf*(.4+h(floor(q*5.+9.))))discard;
    if(A<1.5)c*=.965+.07*h(floor(q*7.+20.));
    float barb=sin((t*(A<1.5?26.:80.)+aq*(A<1.5?9.:16.))*3.14159+saat*9.);c*=1.+barb*(A<1.5?.030:.020);
    if(vw.x>.5){float m=0.;if(vw.x<1.5)m=1.-weich(vw.y*.7,vw.y*1.25,aq+.10*t);else if(vw.x<2.5)m=weich(-.12,.18,sin((t*vw.y-aq*.35)*6.2832));else if(vw.x<3.5)m=weich(vw.y-.035,vw.y+.035,t-aq*aq*.05);else if(vw.x<4.5)m=1.-weich(.75,1.05,length(vec2(q/.62,(t-.74)/max(.05,vw.y))));else if(vw.x<5.5)m=weich(vw.y-.05,vw.y+.03,t-.30*aq)*(1.-weich(vw.y+.16,vw.y+.24,t-.30*aq));else if(vw.x<6.5)m=weich(vw.y-.06,vw.y+.06,-q);else if(vw.x<7.5)m=weich(-.2,.2,sin((t*vw.y+.6*sin(aq*7.+saat*6.))*6.2832));else if(vw.x<8.5)m=1.-weich(.7,1.05,length(vec2((q-.22)/.40,(t-.80)/max(.03,vw.y))));else{float z=t*vw.y+.35*sin(q*5.+saat*9.)+saat;m=max(1.-weich(.12,.24,aq+.10*sin(t*19.+saat*7.)),weich(.55,.85,sin(z*6.2832))*weich(.12,.35,t));}c=mix(c,vm,m);}
    if(vs.w>0.){float e=min(rand,(1.-t)*2.4);c=mix(c,vs.rgb,1.-weich(vs.w*.55,vs.w*1.2,e));}
    if(A>1.5&&A<4.5)c=mix(c,c*.62,(1.-weich(.02,.07,aq))*.35);
    c*=mix(A<1.5?.92:.78,1.,weich(0.,.34,t));c*=mix(A<1.5?1.:.84,1.,weich(0.,.11,rand));
  }
  vec3 N=normalize(vn);if(!gl_FrontFacing&&(feder))N=N;if(N.z<0.&&feder)N.z*=-.4;N=normalize(N);
  float sch=1.;if(schatten>.5){vec3 s=vl.xyz/vl.w*.5+.5;sch=0.;for(int i=0;i<16;i++){float w=float(i)*2.4,r=sqrt(float(i)+.5)*.0022;sch+=texture(karte,vec3(s.xy+vec2(cos(w),sin(w))*r,s.z-.006));}sch/=16.;}
  float d=dot(N,L),w=clamp(d*.72+.28,0.,1.)*mix(.30,1.,sch),hi=N.y*.5+.5;vec3 licht=mix(vec3(.56,.57,.58),vec3(.68,.75,.86),hi)*.76+vec3(1.02,.96,.86)*w*.78;
  if(fract(art)>.3&&N.y<.2)licht+=vec3(.22,.20,.15)*(1.-hi);
  vec3 H=normalize(L+vec3(0,0,1));float sp=pow(max(0.,dot(N,H)),A>6.5&&A<7.5?90.:gl>.9?22.:14.);
  vec3 f=c*licht;if(A>6.5&&A<7.5&&vs.w>.001){
    /* Auge: r 0 Mitte .. 1 Rand der Halbkugel. Iris mit Strahlen, dunklem Saum und Schatten unter dem Lid, darüber die feuchte Hornhaut mit einer Spiegelung */
    float r=length(vu),w=atan(vu.y,vu.x),k=max(fwidth(r),.012),ir=gl>.5?.80:.74,pu=vs.w*(gl>.5?1.:1.24);
    float st=.5+.5*sin(w*37.+sin(w*11.)*2.);st=mix(st,.5+.5*sin(w*83.+1.7),.45);float q=clamp((r-pu)/(ir-pu),0.,1.);
    vec3 i=vc*mix(.80,1.16,st*smoothstep(0.,.5,q))*mix(1.12,.72,smoothstep(.45,1.,q));i*=mix(.60,1.,smoothstep(0.,.16,q));
    i*=1.+.42*smoothstep(-.1,.75,-vu.y*.9+vu.x*.25)*(1.-smoothstep(.8,1.,q));
    i*=mix(.42,1.,smoothstep(.72,.05,vu.y));
    vec3 e=mix(vec3(.018,.018,.024),i,smoothstep(pu-k,pu+k,r));e=mix(e,vs.rgb*.7,smoothstep(ir-k,ir+k*1.5,r));
    e+=vec3(.10,.13,.17)*smoothstep(-.2,1.,vu.y)*(1.-smoothstep(.3,.9,r))*.55;
    vec3 sp=normalize(vec3(-.30,.50,.81));float g=dot(N,sp),ga=gl>.5?.977:.945;e+=vec3(.96,.98,1.)*smoothstep(ga-.012-k*.1,ga+.010+k*.1,g);e+=vec3(.07,.08,.10)*smoothstep(.80,.99,dot(N,normalize(vec3(.34,-.40,.85))));
    if(vw.x>.001){float lo=vw.x-vw.y*vu.x-.34*vu.x*vu.x,lu=-(.80-.30*vu.x*vu.x),d=min(lo-vu.y,vu.y-lu);
      e*=mix(.45,1.,smoothstep(0.,.20,lo-vu.y));vec3 h=vm*(.55+.62*hi)*mix(.45,1.,smoothstep(-.02,-.13,d));e=mix(h,e,smoothstep(-k,k,d));}
    f=e;
  }else if(A>6.5&&A<7.5)f=c;else{f+=gl*sp*mix(vec3(.55),c*1.7+.1,.65)*.62*mix(.4,1.,sch);f+=pow(1.-max(0.,N.z),3.)*vec3(.10,.12,.15)*hi*(.35+c);}
  o=vec4(pow(clamp(f,0.,1.),vec3(1.)),1.);
}`;
const VT = `#version 300 es
layout(location=0) in vec3 p;layout(location=2) in vec2 uv;layout(location=7) in vec4 x;uniform mat4 S;out vec2 u;flat out float a;void main(){gl_Position=S*vec4(p,1);u=uv;a=x.z;}`, FT = `#version 300 es
precision highp float;in vec2 u;flat in float a;void main(){float A=floor(a+.01);if(A>.5&&A<4.5&&abs(u.y)>1.2-pow(u.x,3.))discard;}`;
class Buehne {
  constructor(px = 1200, fs = FS) { this.px = px; const c = this.c = document.createElement("canvas"); c.width = c.height = px; const g = this.g = c.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true }); const prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h); } g.linkProgram(p); return p; }; this.p = prog(VS, fs); this.t = prog(VT, FT);
    this.va = g.createVertexArray(); g.bindVertexArray(this.va); this.vb = g.createBuffer(); this.ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.vb); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, this.ib); let o = 0; [3, 3, 2, 3, 4, 3, 2, 4].forEach((n, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, g.FLOAT, false, 96, o); o += n * 4; });
    const K = this.K = 2048, tx = this.tx = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tx); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT32F, K, K); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); const tz = this.tz = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tz); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT32F, px, px); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); this.fz = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, this.fz); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, tz, 0); g.bindTexture(g.TEXTURE_2D, tx); this.fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, tx, 0); g.bindFramebuffer(g.FRAMEBUFFER, null); }
  /* gier: Blick um die Hochachse (0 = Seite), neig: von oben (+) oder unten (−), kipp: Lage des Vogels, cm: Breite des Ausschnitts, mitte: [x,y] in der Bildebene */
  male(netz, { gier = 0, neig = 6, kipp = 0, roll = 0, cm = 60, mitte, drehpunkt, ao = (netz.gross || 30) * .085 } = {}) {
    const g = this.g, a = gier * G, b = neig * G, r1 = kipp * G, r2 = roll * G, mm = (A, B) => { const R = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return R; };
    const Rz = [Math.cos(r1), -Math.sin(r1), 0, Math.sin(r1), Math.cos(r1), 0, 0, 0, 1], Rl = [1, 0, 0, 0, Math.cos(r2), -Math.sin(r2), 0, Math.sin(r2), Math.cos(r2)], Ry = [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)], Rx = [1, 0, 0, 0, Math.cos(b), -Math.sin(b), 0, Math.sin(b), Math.cos(b)], B = mm(Rx, mm(Ry, mm(Rz, Rl)));
    const d = drehpunkt || netz.mitte, dm = [B[0] * d[0] + B[1] * d[1] + B[2] * d[2], B[3] * d[0] + B[4] * d[1] + B[5] * d[2], B[6] * d[0] + B[7] * d[1] + B[8] * d[2]], o = mitte || [0, 0], s = 2 / cm, T = 1 / (cm * 2), mat = (R, x, y, z, s, T) => new Float32Array([R[0] * s, R[3] * s, -R[6] * T, 0, R[1] * s, R[4] * s, -R[7] * T, 0, R[2] * s, R[5] * s, -R[8] * T, 0, -x * s, -y * s, z * T, 1]);
    const S = mat(B, dm[0] + o[0], dm[1] + o[1], dm[2], s, T), L = V.norm([-.42, .78, .52]);
    const lz = L, lx = V.norm(V.cross([0, 1, 0], lz)), ly = V.cross(lz, lx), LB = mm([...lx, ...ly, ...lz], B), ld = [0, 1, 2].map(i => LB[i * 3] * d[0] + LB[i * 3 + 1] * d[1] + LB[i * 3 + 2] * d[2]), LS = mat(LB, ld[0], ld[1], ld[2], 1.5 / cm, 1 / (cm * 2));
    g.bindVertexArray(this.va); g.bindBuffer(g.ARRAY_BUFFER, this.vb); if (this.netz !== netz) { g.bufferData(g.ARRAY_BUFFER, netz.D, g.DYNAMIC_DRAW); g.bufferData(g.ELEMENT_ARRAY_BUFFER, netz.I, g.DYNAMIC_DRAW); this.netz = netz; } g.enable(g.DEPTH_TEST); g.disable(g.CULL_FACE);
    g.bindTexture(g.TEXTURE_2D, null); g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.viewport(0, 0, this.K, this.K); g.clear(g.DEPTH_BUFFER_BIT); g.useProgram(this.t); g.uniformMatrix4fv(g.getUniformLocation(this.t, "S"), false, LS); g.drawElements(g.TRIANGLES, netz.I.length, g.UNSIGNED_INT, 0);
    g.bindFramebuffer(g.FRAMEBUFFER, this.fz); g.viewport(0, 0, this.px, this.px); g.clear(g.DEPTH_BUFFER_BIT); g.uniformMatrix4fv(g.getUniformLocation(this.t, "S"), false, S); g.drawElements(g.TRIANGLES, netz.I.length, g.UNSIGNED_INT, 0);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.tz); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.tx); g.viewport(0, 0, this.px, this.px); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.useProgram(this.p); const u = n => g.getUniformLocation(this.p, n); g.uniformMatrix4fv(u("S"), false, S); g.uniformMatrix4fv(u("LS"), false, LS); g.uniformMatrix3fv(u("B"), false, new Float32Array([B[0], B[3], B[6], B[1], B[4], B[7], B[2], B[5], B[8]])); g.uniform3fv(u("L"), L); g.uniform1f(u("schatten"), 1); g.uniform1i(u("karte"), 0); g.uniform1i(u("tiefe"), 1); { const ra = ao / cm; g.uniform4f(u("ta"), ra, 2 / T, cm, ao * 1.1); } g.drawElements(g.TRIANGLES, netz.I.length, g.UNSIGNED_INT, 0);
    return this.c;
  }
}
/* auf Zielgröße verkleinern (halbieren, dann glatt) */
function klein(c, px) { let q = c, n = c.width; while (n / 2 >= px) { n = Math.round(n / 2); const k = document.createElement("canvas"); k.width = k.height = n; const x = k.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(q, 0, 0, n, n); q = k; } if (n === px) return q; const k = document.createElement("canvas"); k.width = k.height = px; const x = k.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(q, 0, 0, px, px); return k; }
