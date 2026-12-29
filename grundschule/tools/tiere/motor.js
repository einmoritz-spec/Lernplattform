/* Säugetierwerkstatt: baut ein Tier als räumliches Modell mit Skelett (Rumpf, Hals, Kopf, vier Beine, Schwanz, Ohren, Geweih) und Fell aus einzelnen Haarbüscheln.
   Gezeichnet wird mit der Bühne der Vogelwerkstatt (../voegel/motor.js, dort stehen auch V, F, M, rausch, flaeche, oval, linie).
   Maße in cm. Das Tier schaut nach +x, oben ist +y (Boden bei 0), zum Betrachter hin ist +z. Beschreibung der Arten: LIES_MICH.md */
"use strict";
const W2 = (a, w) => { const c = Math.cos(w), s = Math.sin(w); return [a[0] * c - a[1] * s, a[0] * s + a[1] * c]; }, winkel = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), abst = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const BEINE = ["vl", "vr", "hl", "hr"];

class Tier {
  constructor(a, dichte = 1) {
    this.a = a; this.dichte = dichte; this.w = wuerfel(a.wurf || 11); this.S = []; this.K = {}; this.knochen(); this.formen(); this.gitter(); Vogel.prototype.haut.call(this); this.augen(); this.fell(); this.zutaten();
  }
  /* ---- Skelett. Jeder Knochen: Drehpunkt o in Ruhe, Vorgänger v ---- */
  knochen() {
    const a = this.a, K = this.K, neu = (n, o, v, z = 0) => { K[n] = { n, o: [o[0], o[1], z], v }; };
    const g = a.gelenke; neu("becken", g.becken, null); neu("lende", g.lende, "becken"); neu("brust", g.brust, "lende"); let v = "brust"; g.hals.forEach((p, i) => { neu("hals" + i, p, v); v = "hals" + i; }); neu("kopf", g.kopf, v); neu("kiefer", g.kiefer || g.kopf, "kopf"); v = "becken"; (a.schwanz?.p || []).slice(0, -1).forEach((p, i) => { neu("schwanz" + i, p, v); v = "schwanz" + i; });
    for (const [t, dach] of [["vorn", "brust"], ["hinten", "becken"]]) for (const s of [1, -1]) { const P = a[t].p, n = t[0] + (s > 0 ? "l" : "r"); P.slice(0, 4).forEach((p, i) => neu(n + i, p, i ? n + (i - 1) : dach, (p[2] ?? 0) * s)); }   // l = zum Betrachter hin
    for (const s of [1, -1]) if (a.ohr) neu("ohr" + (s > 0 ? "l" : "r"), a.ohr.ort, "kopf", a.ohr.ort[2] * s);
  }
  /* ---- Körper aus Kugelketten (Rumpf, Hals, Kopf, Beine, Schwanz) und Ellipsoiden, weich verschmolzen ---- */
  formen() {
    const a = this.a, S = this.S, kette = (P, teil, knochenBei, k, sym = false) => { let l = 0; const L = P.map((p, i) => i ? l += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0); for (let i = 0; i < P.length - 1; i++) { const n = 3; for (let q = 0; q < n; q++) { const f0 = q / n, f1 = (q + 1) / n, z = (f) => spline(P.map(p => [p[0], p[1], p[2], p[3], p[4]]), (i + f) / (P.length - 1)); const A = z(f0), B = z(f1); S.push({ a: A, b: B, teil, u0: (L[i] + (L[i + 1] - L[i]) * f0) / l, u1: (L[i] + (L[i + 1] - L[i]) * f1) / l, k: typeof k === "function" ? k(i + (f0 + f1) / 2) : k, kn: knochenBei((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, i + (f0 + f1) / 2), sym }); } } };
    const g = a.gelenke, k0 = a.weich ?? 4, P5 = (P, zs = 1) => P.map(p => [p[0], p[1], 0, Math.max(.02, p[2]), p[3] ?? zs]);
    /* Welcher Knochen gehört zu einer Stelle der Wirbelsäule: der, dessen Abschnitt am nächsten liegt */
    const linie = [["becken", g.becken], ["lende", g.lende], ["brust", g.brust], ...g.hals.map((p, i) => ["hals" + i, p]), ["kopf", g.kopf]], nah = (l) => (x, y) => { let d = 1e9, n = l[0][0]; for (let i = 0; i < l.length; i++) { const A = l[i][1], B = l[i + 1]?.[1] || (l.length === 1 ? A : [A[0] + (A[0] - l[i - 1][1][0]) * .8, A[1] + (A[1] - l[i - 1][1][1]) * .8]), e = [B[0] - A[0], B[1] - A[1]], t = klemm(((x - A[0]) * e[0] + (y - A[1]) * e[1]) / (e[0] ** 2 + e[1] ** 2 || 1)), q = Math.hypot(x - A[0] - e[0] * t, y - A[1] - e[1] * t); if (q < d) { d = q; n = l[i][0]; } } return n; };
    kette(P5(a.rumpf), "rumpf", nah(linie.slice(0, 3)), k0); kette(P5(a.hals), "hals", nah(linie.slice(2, -1)), k0); kette(P5(a.kopf), "kopf", () => "kopf", a.kopfWeich ?? k0 * .4); if (a.kiefer) kette(P5(a.kiefer), "kiefer", () => "kiefer", (a.kopfWeich ?? k0 * .4) * .6);
    if (a.schwanz) kette(a.schwanz.p.map(p => [p[0], p[1], 0, p[2], p[3] ?? 1]), "schwanz", (x, y, i) => "schwanz" + Math.min(a.schwanz.p.length - 2, Math.floor(i)), k0 * .4);
    for (const t of ["vorn", "hinten"]) kette(a[t].p.map(p => [p[0], p[1], p[2], p[3], p[4] ?? 1]), t, (x, y, i) => i < .4 ? (t === "vorn" ? "brust" : "becken") : t[0] + "l" + Math.min(3, Math.floor(i)), i => i < 1 ? k0 * 1.3 : i < 2 ? k0 * .5 : k0 * .12, true);
    /* Pfoten: Ballen und einzelne Zehen, pfote: { zehen, lang, breit, hoch, kralle Länge, farbe } */
    for (const t of ["vorn", "hinten"]) { const r4 = a[t].p[4][3], Q = a[t].pfote !== undefined ? a[t].pfote : a[t].huf ? null : (a[t].pfote = { lang: r4 * 3.6, breit: r4 * 2.8, hoch: r4 * 1.5 }); if (!Q) continue; const P = a[t].p, e = P[4], n = Q.zehen ?? 4, r = Q.breit / n * .62; this.zehen = this.zehen || {}; const L = this.zehen[t] = []; for (let i = 0; i < n; i++) { const q = n > 1 ? i / (n - 1) * 2 - 1 : 0, mi = 1 - q * q, x = e[0] + Q.lang * (.10 + .24 * mi), z = (e[2] ?? 0) + q * (Q.breit / 2 - r * .8), ry = Q.hoch * (.46 + .06 * mi); L.push([x, ry, z, Q.lang * .30, r, q]); S.push({ el: [x, ry * .98, z, Q.lang * .32, ry, r], teil: t, u0: 1, u1: 1, k: r * .55, kn: t[0] + "l3", sym: true }); } }
    for (const [kn, x, y, z, rx, ry, rz, k = 1, minus] of a.plus || []) S.push({ el: [x, y, z, rx, ry, rz], teil: /^[vh]l/.test(kn) ? (kn[0] === "v" ? "vorn" : "hinten") : kn.replace(/\d/, "").replace("becken", "rumpf").replace("lende", "rumpf").replace("brust", "rumpf"), u0: .5, u1: .5, k, kn, minus, sym: z > .01 });
  }
  einzeln(s, x, y, z) {
    if (s.el) { const [cx, cy, cz, rx, ry, rz] = s.el, X = (x - cx) / rx, Y = (y - cy) / ry, Z = (z - cz) / rz; return (Math.hypot(X, Y, Z) - 1) * Math.min(rx, ry, rz); }
    const { a, b } = s, zs = (a[4] + b[4]) / 2, ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], t = klemm(((x - a[0]) * ex + (y - a[1]) * ey + (z - a[2]) * ez) / (ex * ex + ey * ey + ez * ez || 1)); s.t = t; return Math.hypot(x - a[0] - ex * t, y - a[1] - ey * t, (z - a[2] - ez * t) / zs) - misch(a[3], b[3], t);
  }
  feld(x, y, z, S = this.S) { let d = 1e9; z = Math.abs(z); for (const s of S) { const q = this.einzeln(s, x, y, z), k = s.k, h = Math.max(k - Math.abs(d - (s.minus ? -q : q)), 0) / k; d = s.minus ? Math.max(d, -q) + h * h * k / 4 : d > 1e8 ? q : Math.min(d, q) - h * h * k / 4; } return d; }
  gitter() {
    let a = [1e9, 1e9], b = [-1e9, -1e9], zm = 0; const nimm = (x, y, z, r, zs = 1) => { a = [Math.min(a[0], x - r), Math.min(a[1], y - r)]; b = [Math.max(b[0], x + r), Math.max(b[1], y + r)]; zm = Math.max(zm, z + r * zs); }; for (const s of this.S) { if (s.minus) continue; if (s.el) nimm(s.el[0], s.el[1], s.el[2], Math.max(s.el[3], s.el[4]), s.el[5] / Math.max(s.el[3], s.el[4])); else for (const p of [s.a, s.b]) nimm(p[0], p[1], p[2], p[3], p[4]); }
    const L = Math.max(b[0] - a[0], b[1] - a[1]), h = this.h = L / (this.a.fein ?? 230), ra = 3 + Math.ceil((this.a.weich ?? 4) * .45 / h), o = this.o = [a[0] - ra * h, a[1] - ra * h], nx = this.nx = Math.ceil((b[0] - a[0]) / h) + ra * 2 + 1, ny = this.ny = Math.ceil((b[1] - a[1]) / h) + ra * 2 + 1, nz = this.nz = Math.ceil(zm / h) + ra + 2, D = new Float32Array(nx * ny * nz); this.L = L;
    /* Blockweise: Fern der Oberfläche genügt ein Wert, nahe daran zählen nur die Teile in Reichweite */
    const BL = 6, R = BL * h * .87, alle = this.S, lip = alle.map(s => s.el ? 1 : 1 / Math.min(1, (s.a[4] + s.b[4]) / 2)), rand = 9 * h;
    for (let K = 0; K < nz; K += BL) for (let J = 0; J < ny; J += BL) for (let I = 0; I < nx; I += BL) {
      const cx = o[0] + (I + BL / 2) * h, cy = o[1] + (J + BL / 2) * h, cz = (K - 1 + BL / 2) * h, d0 = this.feld(cx, cy, cz), fern = d0 > R * 1.8 + rand || d0 < -R * 1.8 - h * 3; let S = alle; if (!fern) { const q = alle.map(s => this.einzeln(s, cx, cy, Math.abs(cz))); let m = 1e9; q.forEach((v, i) => { if (!alle[i].minus) m = Math.min(m, v + lip[i] * R); }); S = alle.filter((s, i) => q[i] - lip[i] * R < (s.minus ? s.k + rand : Math.max(m, 0) + s.k * 1.5)); }
      for (let k = K; k < Math.min(nz, K + BL); k++) for (let j = J; j < Math.min(ny, J + BL); j++) for (let i = I, p = (k * ny + j) * nx + I; i < Math.min(nx, I + BL); i++) D[p++] = fern ? d0 : this.feld(o[0] + i * h, o[1] + j * h, (k - 1) * h, S);
    }
    const E = new Float32Array(D); for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const p = (k * ny + j) * nx + i; E[p] = (D[p] * 4 + D[p - 1] + D[p + 1] + D[p - nx] + D[p + nx] + D[p - nx * ny] + D[p + nx * ny]) / 10; } this.D = E;
  }
  probe(...p) { return Vogel.prototype.probe.apply(this, p); }
  normal(...p) { return Vogel.prototype.normal.apply(this, p); }
  /* Bindung an die Knochen, Körperteil und Strich des Fells */
  bindung(p) {
    const z = Math.abs(p[2]), re = p[2] < 0, L = []; let m = 1e9, best = null, bt = 0; for (const s of this.S) { if (s.minus) continue; const d = this.einzeln(s, p[0], p[1], z); L.push([s, d]); if (d < m) { m = d; best = s; bt = s.el ? .5 : s.t; } }
    const we = {}, so = Math.max(this.h * 1.2, best.teil === "rumpf" || best.teil === "hals" ? (this.a.weich ?? 4) * .8 : (this.a.weich ?? 4) * (best.k < 1 ? .12 : .3)), st = [0, 0, 0]; let su = 0;
    for (const [s, d] of L) { const w = Math.exp(-(d - m) / so); if (w < .02) continue; const kn = s.sym && re && /^(v|h)l/.test(s.kn) ? s.kn.replace("l", "r") : s.kn; we[kn] = (we[kn] || 0) + w; su += w; if (!s.el) { const v = V.norm(V.sub(s.b, s.a)), sg = /rumpf|hals|kopf|kiefer/.test(s.teil) ? -1 : 1; for (let i = 0; i < 3; i++) st[i] += v[i] * sg * w * (i === 2 && re ? -1 : 1); } }
    const B = Object.entries(we).sort((a, b) => b[1] - a[1]).slice(0, 4), s2 = B.reduce((s, b) => s + b[1], 0); let z2 = null, m2 = 1e9, u2 = 0; for (const [s, d] of L) if (s.teil !== best.teil && d < m2) { m2 = d; z2 = s; u2 = s.el ? .5 : s.t; } const an = z2 ? .5 * (1 - weich(0, (this.a.weich ?? 4) * (best.k < 1 ? .3 : 1), m2 - m)) : 0;
    return { B: B.map(([n, w]) => [n, w / s2]), teil2: an > .03 ? z2.teil : null, an, u2: z2 && misch(z2.u0, z2.u1, z2.el ? .5 : (this.einzeln(z2, p[0], p[1], z), z2.t)), teil: best.teil, u: misch(best.u0, best.u1, bt), strich: V.norm(st), nah: m };
  }
  farbeBei(p, n, b) { const g = this.a.gelenke.kopf, r = this.a.kopfMass || this.a.kopf[1][2]; const q = { x: p[0], y: p[1], z: Math.abs(p[2]), n, v: n[1], teil: b.teil, u: b.u, kx: (p[0] - g[0]) / r, ky: (p[1] - g[1]) / r, kz: Math.abs(p[2]) / r, r: rausch(p[0] * .5 + 9, p[1] * .5 + p[2] * .3), r2: rausch(p[0] * 1.7 + 3, p[1] * 1.7 + p[2]), w: this.w() }, f = this.a.farbe(q), e = f.c ? { ...f } : { c: f }; if (b.teil2) { const g = this.a.farbe({ ...q, teil: b.teil2, u: b.u2 }), k = g.c ? g : { c: g }; if (!e.kahl && !k.kahl) { e.c = V.mix(F(e.c), F(k.c), b.an); e.l = misch(e.l || 1, k.l || 1, b.an); } } return e; }
  /* Verschattung in Falten, unter dem Bauch und zwischen den Beinen, je Punkt vorab gerechnet */
  dunkel(p, n) { const e = (this.a.weich ?? 4) * .55; let a = 0, g = 0; for (const [d, w] of [[.7, .8], [1.7, 1], [3.8, .9], [7, .6]]) { const l = d * e; a += w * klemm((l - this.probe(p[0] + n[0] * l, p[1] + n[1] * l, p[2] + n[2] * l)) / l); g += w; } return 1 - .62 * Math.pow(a / g, .8); }
  /* Strahl aus der Mitte nach außen bis zur Haut, phi 0 = nach vorn, 90 = zur Seite */
  aussen(x, y, phi = 90, tz = 0) { const c = Math.cos(phi * G), s = Math.sin(phi * G), h = this.h * .25; let l = 0; while (l < this.L && this.probe(x + c * l, y, tz + s * l) < 0) l += h; return [x + c * l, y, tz + s * l]; }
  /* Auge: ort [x, y] cm, r halbe Breite der Lidspalte in cm, vorn dreht den Blick nach vorn. Es liegt in der Haut, das Fell weicht zurück */
  augen() { const E = this.a.auge, er = E.r, [x, y, z] = this.aussen(E.ort[0], E.ort[1]), en = this.normal(x, y, z), n = V.norm([en[0] + (E.vorn ?? .12), en[1] * .55, en[2]]); this.auge = { o: [x, y, z], n, r: er }; }
  /* ---- Fell: Haut darunter, darüber Büschel entlang des Strichs ---- */
  neu() { this.P = []; this.I = []; this.n = 0; }
  punkt(p, n, t, q, c, m, b, e) { this.P.push({ p, n, t, q, c, m, b, e }); return this.n++; }
  feder(...a) { return Vogel.prototype.feder.apply(this, a); }
  fell() {
    this.neu(); const A = this.a, g = this.w, HP = this.HP, HT = this.HT, l0 = A.haar?.laenge ?? this.L * .02;
    for (const z of [1, -1]) { const i0 = this.n; for (const q of HP) { const p = [q[0], q[1], q[2] * z], n = this.normal(...p), b = this.bindung(p), c = this.farbeBei(p, n, b); this.punkt(p, n, 0, 0, V.mul(F(c.c), (c.kahl ? 1 : .91) * this.dunkel(p, n)), { glanz: c.glanz }, b.B, 9); } for (const [a, b, c] of HT) z > 0 ? this.I.push(i0 + a, i0 + b, i0 + c) : this.I.push(i0 + a, i0 + c, i0 + b); }
    const fl = []; let su = 0; for (const [a, b, c] of HT) { const e = V.cross(V.sub(HP[b], HP[a]), V.sub(HP[c], HP[a])), m = V.mul(V.add(V.add(HP[a], HP[b]), HP[c]), 1 / 3), bi = this.bindung(m), l = l0 * (A.haar?.teile?.[bi.teil] ?? 1); su += V.len(e) / 2 / (l * l) * 9 * this.dichte * (A.haar?.dichte ?? 1); fl.push([su, a, b, c]); }
    const N = Math.min(this.a.hoechstens ?? 24000, Math.round(su)), reihe = []; for (let q = 0; q < N; q++) { const z = (q + g()) / N * su; let lo = 0, hi = fl.length - 1; while (lo < hi) { const m = lo + hi >> 1; fl[m][0] < z ? lo = m + 1 : hi = m; } const [, a, b, c] = fl[lo]; let u = g(), v = g(); if (u + v > 1) { u = 1 - u; v = 1 - v; } reihe.push(V.add(HP[a], V.add(V.mul(V.sub(HP[b], HP[a]), u), V.mul(V.sub(HP[c], HP[a]), v)))); }
    for (const zs of [1, -1]) for (const q of reihe) {
      const p = [q[0], q[1], Math.max(0, q[2]) * zs], n = this.normal(...p), b = this.bindung(p), f = this.farbeBei(p, n, b); if (f.kahl) continue; const ad = V.len(V.sub([p[0], p[1], Math.abs(p[2])], this.auge.o)) / this.auge.r; if (ad < .92) continue; const am = weich(.9, 2.4, ad), ao = this.dunkel(p, n); let d = b.strich; if (A.strich) d = V.norm(V.add(d, A.strich({ x: p[0], y: p[1], z: Math.abs(p[2]), teil: b.teil, u: b.u, v: n[1] }))); d = V.sub(d, V.mul(n, V.dot(d, n))); if (V.len(d) < .05) continue; d = V.norm(d); d = V.norm(V.add(d, V.mul(V.cross(n, d), (g() - .5) * (f.wirr ?? .5))));
      if (am < 1) { const w = V.norm(V.sub([p[0], p[1], Math.abs(p[2])], this.auge.o)), u = [w[0], w[1], w[2] * zs]; d = V.norm(V.add(V.mul(d, .4 + am), V.mul(u, (1 - am) * .9))); d = V.norm(V.sub(d, V.mul(n, V.dot(d, n)))); }
      const l = l0 * (A.haar?.teile?.[b.teil] ?? 1) * (.72 + g() * .56) * (f.l || 1) * (.35 + .65 * am), br = l * Math.max(.13, (f.b || .20) * 1.15), quer = V.cross(n, d), heb = (f.heb ?? .14) * l, h0 = (1 + (g() - .5) * (A.streu ?? .13)) * ao, ba = F(f.c), sp = f.spitze && F(f.spitze), m = { saat: g(), glanz: f.glanz ?? .16 }; if (sp) { m.sp = V.mul(sp, h0); m.an = f.anteil ?? .55; }
      this.feder(l, br, 3, 2, (t, x) => ({ p: V.add(V.add(p, V.mul(d, l * (t - .2))), V.add(V.mul(quer, x * br * (1 - .45 * t * t)), V.mul(n, l * -.05 + (heb + l * .05) * Math.pow(t, .8) - l * .07 * t * t * t))), n: V.norm(V.add(n, V.add(V.mul(quer, x * .22), V.mul(d, .16 * (t - .4))))) }), (t) => V.mul(ba, h0 * (.93 + .10 * t)), m, b.B, 1);
    }
  }
  /* ---- Ohren, Geweih, Auge, Nase, Hufe ---- */
  netz(nu, nv, f, bind, art, zu) { const i0 = this.n; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const { p, n, c, m } = f(i / nu, j / nv); this.punkt(p, V.norm(n), 0, 0, F(c), m || {}, bind, art); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i0 + i * (nv + 1) + j, b = a + nv + 1; zu ? this.I.push(a, a + 1, b, a + 1, b + 1, b) : this.I.push(a, b, a + 1, a + 1, b, b + 1); } }
  rohr(P, bind, farbe, art = 5, glanz = .2, z = 1, nv = 8) { if (P.length === 3 && bind[0][0] === "kopf" && P[0][3] < (this.a.kopfMass || 0) * .013) P = P.map(p => [p[0], p[1], p[2], p[3] * .6]);   // Stange entlang einer Linie [x, y, z, r]
    const n = P.length * 5, R = i => spline(P, klemm(i / n)); this.netz(n, nv, (u, v) => { const i = u * n, p = R(i), q = R(Math.min(n, i + .5)), o = R(Math.max(0, i - .5)), t = V.norm(V.sub(q, o)), a = V.norm(V.cross(t, [.1, .2, 1])), b = V.cross(t, a), w = v * 2 * Math.PI, d = V.add(V.mul(a, Math.cos(w)), V.mul(b, Math.sin(w))), k = 1 + .12 * Math.sin(w * 3 + i) * (1 - u), r = p[3] * k * (i >= n ? .1 : 1), m = farbe(u, rausch(i * 2, v * 5), v); return { p: [p[0] + d[0] * r, p[1] + d[1] * r, (p[2] + d[2] * r) * z], n: [d[0], d[1], d[2] * z], c: m, m: { glanz } }; }, bind, art);
  }
  zutaten() {
    const A = this.a, g = this.w;
    for (const s of [1, -1]) {
      if (A.ohr) {   // Muschel: ort Ansatz, laenge, breite, winkel aus der Senkrechten nach hinten, aus nach außen, form 0..1 spitz, rund
        const O = A.ohr, w = (O.winkel ?? 20) * G, aus = (O.aus ?? 35) * G, d = V.norm([-Math.sin(w) * Math.cos(aus), Math.cos(w) * Math.cos(aus), Math.sin(aus)]), vo = V.norm([Math.cos((O.dreh ?? 35) * G), 0, Math.sin((O.dreh ?? 35) * G)]), nn = V.norm(V.sub(vo, V.mul(d, V.dot(vo, d)))), q = V.cross(d, nn), b = [["ohr" + (s > 0 ? "l" : "r"), 1]], L = O.laenge, B = O.breite, o = O.ort, br = t => B / 2 * Math.pow(Math.sin(Math.PI * klemm(Math.pow(t * .93 + .07, O.bauch ?? .75))), O.rund ?? .8), tief = O.tief ?? .55;
        const ort = (t, x, dick) => { const y = br(t), a = x * 1.35, hohl = (1 - Math.cos(a)) * y * tief * 1.6 - y * tief; return V.add(o, V.add(V.mul(d, L * t - L * .08), V.add(V.mul(q, Math.sin(a) * y), V.mul(nn, hohl - dick)))); };
        for (const [dick, inn] of [[B * .05, 0], [0, 1]]) this.netz(10, 10, (t, v) => { const x = v * 2 - 1, p = ort(t, x, dick), n = V.add(V.mul(nn, inn ? 1 : -1), V.mul(q, Math.sin(x * 1.3) * (inn ? -1 : 1))); return { p: [p[0], p[1], p[2] * s], n: [n[0], n[1], n[2] * s], c: O.farbe(t, Math.abs(x), !!inn, g()), m: { glanz: 0 } }; }, b, 9, s < 0);
        const N = Math.round((O.haare ?? 260) * 1.6); for (let i = 0; i < N; i++) { const inn = i % 3 === 0, t = g() ** .8, x = inn ? (g() < .5 ? -1 : 1) * (.55 + .45 * g()) : g() * 2 - 1, p0 = ort(t, x, inn ? -B * .02 : B * .07), l = Math.min(O.haar ?? 9, L * .13) * (.6 + g() * .6), ri = V.norm(V.add(d, V.add(V.mul(q, x * .25 * (inn ? -1.6 : 1)), V.mul(nn, inn ? .2 : -.12)))), n0 = V.mul(nn, inn ? 1 : -1), qu = V.cross(n0, ri), bb = l * .20, c = O.farbe(t, inn ? Math.min(.75, Math.abs(x)) : Math.abs(x), inn, g()), sp = t > .8 && !inn && O.pinsel ? 1 + O.pinsel : 1; this.feder(l, bb, 3, 2, (u, y) => { const p = V.add(p0, V.add(V.mul(ri, l * sp * u), V.mul(qu, y * bb * (1 - .7 * u)))); return { p: [p[0], p[1], p[2] * s], n: [n0[0], n0[1] + .2, n0[2] * s] }; }, F(c), { saat: g() }, b, 1); }
      }
      for (const st of A.geweih || []) this.rohr(st.p, [["kopf", 1]], st.farbe || A.geweihFarbe, 5, st.glanz ?? .25, s, st.nv || 8);   // Stangen und Enden, st.p in cm, wird gespiegelt
      /* Auge: gewölbte Hornhaut, die Lidspalte (Mandel) schneidet der Shader heraus */
      { const E = A.auge, U = this.auge, er = U.r, n0 = [U.n[0], U.n[1], U.n[2] * s], qx = V.norm(V.cross([0, 1, 0], U.n)), qy = V.cross(U.n, qx), kip = (E.schraeg ?? 0) * G, R = er * 1.3, c0 = V.add(U.o, V.mul(U.n, -R * .60 + er * (E.vor ?? .24) + (A.haar?.laenge ?? 1) * (A.haar?.teile?.kopf ?? .5) * .06)), i0 = this.n, N = 12, K = 28;
        for (let i = 0; i <= N; i++) for (let j = 0; j <= K; j++) { const a = i / N * 1.02, b = j / K * 2 * Math.PI, X = Math.sin(a) * Math.cos(b) * R / er, Y = Math.sin(a) * Math.sin(b) * R / er, d = V.add(V.mul(U.n, Math.cos(a)), V.mul(V.add(V.mul(qx, Math.cos(b) * Math.cos(kip) + Math.sin(b) * Math.sin(kip)), V.mul(qy, -Math.cos(b) * Math.sin(kip) + Math.sin(b) * Math.cos(kip))), Math.sin(a))), p = V.add(c0, V.mul(d, R)); this.punkt([p[0], p[1], p[2] * s], [d[0], d[1], d[2] * s], X, Y, F(E.farbe), { glanz: E.hoch ?? .92, ring: F(E.ring || "#17100c"), pu: E.pupille ?? .5, form: E.schlitz ? 1 : E.quer ? 2 : 0, sp: F(E.lid || E.ring || "#17100c") }, [["kopf", 1]], 7); }
        for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i0 + i * (K + 1) + j, b = a + K + 1; this.I.push(a, a + 1, b, a + 1, b + 1, b); } }
      /* Maul: Lippenlinie auf der Haut, maul: { p: [[x, y, phi], …] von vorn nach hinten, r, farbe } */
      if (A.maul !== false && A.kiefer) { const E = A.kiefer.at(-1), I = A.kiefer.at(-2), oy = E[1] + E[2] * .80, x0 = E[0] - E[2] * .3, km = A.kopfMass || 1, q = A.maul?.weit ?? .85, x1 = misch(E[0], I[0], q), y1 = misch(oy, I[1] + I[2] * .72, q), Q = { p: [[x0, oy + km * .02, 0], [x0, oy, 40], [x0 - E[2] * .1, oy - km * .01, 90], [misch(x0, x1, .55), misch(oy, y1, .5) - km * .02, 90], [x1, y1 + km * .03, 90]], r: km * .019, dick: u => 1 - .55 * u, ...A.maul }, r = Q.r, P = []; for (let i = 0; i <= 14; i++) { const q = spline(Q.p, i / 14), w = this.aussen(q[0], q[1], q[2]), n = this.normal(...w); P.push([w[0] + n[0] * r * .1, w[1] + n[1] * r * .1, w[2] + n[2] * r * .1, r * (i > 12 ? .55 : 1) * (Q.dick?.(i / 14) ?? 1)]); } this.rohr(P, [[Q.knochen || "kopf", 1]], () => F(Q.farbe || "#1b1412"), 5, .25, s, 6); }
      for (const bn of ["vorn", "hinten"]) if (this.zehen?.[bn] && A[bn].pfote.kralle) for (const [x, y, z, lx, r, q] of this.zehen[bn]) { const Q = A[bn].pfote, l = Q.kralle; this.rohr([[x + lx * .75, y * .95, z, r * .30], [x + lx * .75 + l * .55, y * .72, z + q * l * .1, r * .22], [x + lx * .75 + l, y * .12, z + q * l * .15, r * .05]], [[bn[0] + (s > 0 ? "l" : "r") + "3", 1]], () => F(Q.farbe || "#2a2420"), 5, .4, s, 6); }
      for (const bn of ["vorn", "hinten"]) if (A[bn].huf) {   // Klauen: zwei Schalen je Fuß, Fußspitze = letzter Punkt des Beins
        const H = A[bn].huf, P = A[bn].p, e = P[4] || P.at(-1), v = P[3], b = [[bn[0] + (s > 0 ? "l" : "r") + 3, 1]]; for (const k of [-1, 1]) this.netz(6, 12, (u, w) => { const y = H.hoch * u, l = H.lang * (1 - .30 * u) / 2, br = H.breit * (1 - .12 * u) / 2, a = w * 2 * Math.PI, zx = Math.cos(a), zz = Math.sin(a), spitz = zx > 0 ? 1 - .45 * zx * zx : 1, ru = u >= 1 ? 0 : 1; return { p: [e[0] - H.lang * .12 - u * H.lang * .30 + zx * l * ru, y, ((e[2] ?? 0) + k * H.breit * .52 + zz * br * spitz * ru) * s], n: [zx, .25, zz * s], c: H.farbe || "#2b2522", m: { glanz: .4 } }; }, b, 5, s < 0);
      }
    }
    /* Nase */
    /* Nasenspiegel: oben breit und flach, unten schmal, vorn die Nasenlöcher und die Rinne */
    const Z = A.nase; if (Z) this.netz(16, 28, (u, v) => { const a = u * Math.PI, b = v * 2 * Math.PI, e = (x, k) => Math.sign(x) * Math.pow(Math.abs(x), k), n = [Math.cos(a), Math.sin(a) * Math.cos(b), Math.sin(a) * Math.sin(b)], w = (Z.winkel ?? 0) * G, x = e(n[0], .85), y = e(n[1], .8), z = e(n[2], .85) * (Z.keil === 0 ? 1 : 1 - (Z.keil ?? .30) * weich(.35, -1, n[1])), lo = oval(Z.lochz ?? .52, Z.lochy ?? -.02, .25, .27, Math.abs(n[2]) + n[1] * .18, n[1], .35) * weich(.05, .3, n[0]), rinne = weich(.10, .02, Math.abs(n[2])) * weich(.15, -.1, n[1]) * weich(.2, .5, n[0]), r = W2([x * Z.r[0] * (1 - .16 * lo - .08 * rinne), y * Z.r[1]], w), k = rausch(n[1] * 14 + 40, n[2] * 14 + 40); return { p: [Z.ort[0] + r[0], Z.ort[1] + r[1], z * Z.r[2]], n: [...W2([n[0], n[1] - lo * .5], w), n[2]], c: V.mul(F(Z.farbe || "#1c1818"), (1 - .85 * lo) * (1 - .6 * rinne) * (.88 + .24 * k)), m: { glanz: (Z.glanz ?? .8) * (1 - lo) } }; }, [["kopf", 1]], 5);
    A.zusatz?.(this); const m = [1e9, 1e9, -1e9, -1e9]; for (const q of this.P) { m[0] = Math.min(m[0], q.p[0]); m[1] = Math.min(m[1], q.p[1]); m[2] = Math.max(m[2], q.p[0]); m[3] = Math.max(m[3], q.p[1]); } this.mitte = [(m[0] + m[2]) / 2, (m[1] + m[3]) / 2, 0]; this.L = Math.max(m[2] - m[0], m[3] - m[1]);   // eigene Bauteile der Art, etwa Hauer oder Stacheln
  }
  /* ---- Haltung ----
     h: { x, y Verschiebung, nick Rumpf kippen (Grad), lende, brust Biegung, hals [Grad je Halsknochen], kopf Grad, gier Kopf drehen (− zum Betrachter), schief, kiefer, schwanz Zahl oder Liste, schwanzGier, ohr [nach hinten, nach außen], ohrR,
          vl, vr, hl, hr: { x, y Fuß verschieben, mf Mittelfuß, hu Fuß (Grad, − = nach hinten), z } } */
  haltung(h = {}) {
    const K = this.K, T = {}, A = this.a, rz = (w) => p => { const q = W2(p, w); return [q[0], q[1], p[2]]; }, set = (n, w, dreh) => { const k = K[n], v = T[k.v]; let o; if (!v) o = [k.o[0] + (h.x || 0), k.o[1] + (h.y || 0), 0]; else { const d = V.sub(k.o, K[k.v].o); o = V.add(v.o, v.R(d)); } const a = (v ? v.w : 0) + w; T[n] = { o, w: a, R: dreh || (v && v.frei ? (() => { const vr = v.R, r = rz(w); return p => vr(r(p)); })() : rz(a)), frei: !!dreh || !!v?.frei }; };
    set("becken", (h.nick || 0) * G); set("lende", (h.lende || 0) * G); set("brust", (h.brust || 0) * G); const nh = A.gelenke.hals.length, ha = h.hals || [], gier = (h.gier || 0) * G, gh = (h.gierHals ?? .35);
    let vr = null; for (let i = 0; i < nh; i++) { const w = (ha[i] || 0) * G, v = T[K["hals" + i].v]; if (gier) { const y = gier * gh / nh, alt = v.R, r = rz(w); set("hals" + i, w, p => alt(V.dreh(r(p), [0, 1, 0], y))); } else set("hals" + i, w); }
    { const w = (h.kopf || 0) * G, v = T["hals" + (nh - 1)], alt = v.R, r = rz(w), y = gier * (1 - gh), s = (h.schief || 0) * G; if (gier || s) set("kopf", w, p => alt(V.dreh(V.dreh(r(p), [1, 0, 0], s), [0, 1, 0], y))); else set("kopf", w); } set("kiefer", -(h.kiefer || 0) * G);
    (A.schwanz?.p || []).slice(0, -1).forEach((p, i, l) => { const w = Array.isArray(h.schwanz) ? h.schwanz[i] || 0 : (h.schwanz || 0) / l.length; if (h.schwanzGier && !i) { const v = T.becken, r = rz(w * G), alt = v.R; set("schwanz0", w * G, q => alt(V.dreh(r(q), [0, 1, 0], h.schwanzGier * G))); } else set("schwanz" + i, w * G); });
    if (A.ohr) for (const s of ["l", "r"]) { const [w = 0, a = 0] = (s === "r" && h.ohrR) || h.ohr || [], v = T.kopf, r = rz(w * G), z = s === "l" ? 1 : -1; set("ohr" + s, w * G, p => v.R(V.dreh(r(p), [1, 0, 0], a * G * z))); }
    for (const b of BEINE) {
      const P = A[b[0] === "v" ? "vorn" : "hinten"].p, f = h[b] || {}, dach = T[b[0] === "v" ? "brust" : "becken"], z = (b[1] === "l" ? 1 : -1), H0 = V.add(dach.o, dach.R(V.sub(K[b + 0].o, K[b[0] === "v" ? "brust" : "becken"].o))), v = (i, j) => [P[j][0] - P[i][0], P[j][1] - P[i][1]];
      if (f.frei) { let o = H0, w = 0; f.frei.forEach((q, i) => { w = q * G; T[b + i] = { o, w, R: rz(w) }; if (i < 3) { const e = W2(v(i, i + 1), w); o = [o[0] + e[0], o[1] + e[1], o[2] + (P[i + 1][2] - P[i][2]) * z]; } }); continue; }   // Winkel der vier Abschnitte (gegen Ruhe) direkt
      const fx = f.x || 0, sch = A[b[0] === "v" ? "vorn" : "hinten"].schub ?? (b[0] === "v" ? .16 : .05), H = [H0[0] + (fx - (h.x || 0)) * sch, H0[1], H0[2]], mf = (f.mf || 0) * G, hu = (f.hu || 0) * G, P4 = [P[4][0] + fx, P[4][1] + (f.y || 0)], e3 = W2(v(3, 4), hu), P3 = [P4[0] - e3[0], P4[1] - e3[1]], e2 = W2(v(2, 3), mf); let P2 = [P3[0] - e2[0], P3[1] - e2[1]];
      const a = abst(P[0], P[1]), c = abst(P[1], P[2]); let l = abst(H, P2); const mx = (a + c) * .998, mn = Math.abs(a - c) * 1.02 + .01; if (l > mx || l < mn) { const q = klemm(l, mn, mx) / l; P2 = [H[0] + (P2[0] - H[0]) * q, H[1] + (P2[1] - H[1]) * q]; l = klemm(l, mn, mx); }
      const sg = Math.sign((P[2][0] - P[0][0]) * (P[1][1] - P[0][1]) - (P[2][1] - P[0][1]) * (P[1][0] - P[0][0])) || 1, al = Math.acos(klemm((a * a + l * l - c * c) / (2 * a * l), -1, 1)), wr = winkel(P[0], P[1]), gr = (A[b[0] === "v" ? "vorn" : "hinten"].grenze ?? 46) * G, roh = winkel(H, P2) + sg * al, ab = Math.atan2(Math.sin(roh - wr), Math.cos(roh - wr)), w0 = wr + klemm(ab, -gr, gr), P1 = [H[0] + Math.cos(w0) * a, H[1] + Math.sin(w0) * a], D = (n, o, w, zz) => { T[b + n] = { o: [o[0], o[1], zz * z], w, R: rz(w) }; }, zv = f.z || 0;
      if (Math.abs(ab) > gr) { const q = winkel(P1, P2); P2 = [P1[0] + Math.cos(q) * c, P1[1] + Math.sin(q) * c]; }   // Oberschenkel und Oberarm drehen nicht weiter als beim echten Tier, der Fuß gibt nach
      D(0, H, w0 - winkel(P[0], P[1]), P[0][2]); D(1, P1, winkel(P1, P2) - winkel(P[1], P[2]), P[1][2] + zv * .4); D(2, P2, mf, P[2][2] + zv * .8); D(3, [P2[0] + e2[0], P2[1] + e2[1]], hu, P[3][2] + zv);
    }
    return T;
  }
  bauen(h = {}) {
    const T = this.haltung(h), K = this.K, n = this.P.length, D = new Float32Array(n * 24), I = new Uint32Array(this.I), M3 = {}; for (const k in T) { const R = T[k].R, a = R([1, 0, 0]), b = R([0, 1, 0]), c = R([0, 0, 1]); M3[k] = { m: [a, b, c], o: K[k].o, z: T[k].o }; }
    let p = 0; for (const v of this.P) { let X = 0, Y = 0, Z = 0, A = 0, B = 0, C = 0; for (const [kn, w] of v.b) { const { m, o, z } = M3[kn], x = v.p[0] - o[0], y = v.p[1] - o[1], q = v.p[2] - o[2], N = v.n; X += w * (m[0][0] * x + m[1][0] * y + m[2][0] * q + z[0]); Y += w * (m[0][1] * x + m[1][1] * y + m[2][1] * q + z[1]); Z += w * (m[0][2] * x + m[1][2] * y + m[2][2] * q + z[2]); A += w * (m[0][0] * N[0] + m[1][0] * N[1] + m[2][0] * N[2]); B += w * (m[0][1] * N[0] + m[1][1] * N[1] + m[2][1] * N[2]); C += w * (m[0][2] * N[0] + m[1][2] * N[1] + m[2][2] * N[2]); }
      const c = v.c, k = v.m || {}; D[p] = X; D[p + 1] = Y; D[p + 2] = Z; D[p + 3] = A; D[p + 4] = B; D[p + 5] = C; D[p + 6] = v.t; D[p + 7] = v.q; D[p + 8] = c[0]; D[p + 9] = c[1]; D[p + 10] = c[2]; if (k.sp) { D[p + 15] = k.sp[0]; D[p + 16] = k.sp[1]; D[p + 17] = k.sp[2]; } if (k.ring) { D[p + 11] = k.ring[0]; D[p + 12] = k.ring[1]; D[p + 13] = k.ring[2]; D[p + 14] = k.pu; D[p + 18] = k.form * .1; } else D[p + 18] = k.an || 0; D[p + 20] = k.glanz || 0; D[p + 21] = k.saat || 0; D[p + 22] = v.e; D[p + 23] = 1; p += 24; }
    return { D, I, mitte: this.mitte, T };
  }
}
/* ---------- Gangarten ----------
   gang(art, f, g): Haltung zum Zeitpunkt f (0..1). g: { schritt cm, hub cm, … }. Je Umlauf kommt das Tier schritt / stand cm voran (weg()) */
const GANG = {
  schritt: { ph: { hl: 0, vl: .25, hr: .5, vr: .75 }, stand: .62 },
  trab: { ph: { hl: 0, vr: 0, hr: .5, vl: .5 }, stand: .42 },
  galopp: { ph: { hl: 0, hr: .10, vl: .46, vr: .58 }, stand: .27 },
  sprung: { ph: { hl: 0, hr: .03, vl: .50, vr: .57 }, stand: .24 },
};
function gang(art, f, g, basis = {}) {
  const A = GANG[art], h = { ...basis }, st = g.stand ?? A.stand, S = g.schritt, H = g.hub ?? S * .16, beug = g.beuge ?? 1, w = f * 2 * Math.PI;
  for (const b of BEINE) { let p = (f - A.ph[b] + 2) % 1; const vo = b[0] === "v", off = (vo ? g.vorn : g.hinten) || 0; if (p < st) { const q = p / st, x = S * (.5 - q); h[b] = { x: x + off, y: 0, mf: x / S * (vo ? 26 : 30), hu: -46 * weich(.68, 1, q) * beug, z: 0 }; h[b].y = 0; } else { const q = (p - st) / (1 - st), e = q * q * (3 - 2 * q), bo = Math.sin(Math.PI * Math.pow(q, .8)), x = S * (-.5 + e); h[b] = { x: x + off, y: H * bo, mf: misch(vo ? -13 : -15, vo ? 13 : 15, e) - (vo ? 68 : 46) * beug * bo * (1 - .35 * q), hu: -46 * beug * (1 - weich(0, .75, q)) - 34 * beug * bo }; } }
  if (art === "schritt") { h.y = (h.y || 0) + (g.wippe ?? S * .012) * Math.cos(w * 2 + .6); h.hals = [(h.hals?.[0] || 0) + (g.nicken ?? 2.2) * Math.sin(w * 2), ...(h.hals || []).slice(1)]; }
  if (art === "trab") { h.y = (h.y || 0) + (g.wippe ?? S * .035) * Math.cos(w * 2 - 2.6); }
  if (art === "galopp" || art === "sprung") { const k = g.biegen ?? (art === "sprung" ? 20 : 9), s = Math.sin(w - (g.phase ?? .9)); h.nick = (h.nick || 0) - (g.nick ?? 6) * Math.sin(w - 1.2); h.lende = (h.lende || 0) + k * s; h.brust = (h.brust || 0) + k * s * .6; h.y = (h.y || 0) + (g.wippe ?? S * .08) * Math.max(-.4, Math.sin(w * (art === "sprung" ? 1 : 1) - 1.1)); h.hals = [(h.hals?.[0] || 0) - k * s * .9, ...(h.hals || []).slice(1)]; }
  return h;
}
const weg = (art, g) => g.schritt / (g.stand ?? GANG[art].stand);
/* Zwischen zwei Haltungen mischen (Zahlen und Listen) */
function zwischenH(a, b, t) { if (typeof a === "number" || typeof b === "number") return misch(a || 0, b || 0, t); if (Array.isArray(a) || Array.isArray(b)) return Array.from({ length: Math.max(a?.length || 0, b?.length || 0) }, (_, i) => misch(a?.[i] || 0, b?.[i] || 0, t)); const o = {}; for (const k of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) if (typeof (a?.[k] ?? b?.[k]) !== "boolean") o[k] = zwischenH(a?.[k], b?.[k], t); return o; }

/* ---------- Beleuchtung und Fell ----------
   Punkte: art 1 Haarbüschel (vm Farbe der Haarspitzen, vw.x Anteil solcher Haare), 5 glatte Teile, 7 Auge (vu Lage in der Lidspalte, vs Lidrand und Pupille, gl Höhe der Spalte, vw.x .1 = senkrechter Schlitz, .2 = quer), 9 Haut.
   Kein Rauschen aus der Bildschirmlage: Beim Heranfahren würde es flimmern */
const FS_FELL = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 vn,vc,vm,vp;in vec4 vs,vl;in vec2 vu,vw;flat in float art,saat;in float gl;out vec4 o;uniform vec3 L;uniform float schatten;uniform sampler2DShadow karte;
float h(float a){return fract(sin(a*91.7+saat*47.3)*4375.5);}
void main(){
  float A=floor(art+.01);bool haar=A>.5&&A<1.5;vec3 c=vc;float t=vu.x,q=vu.y;
  if(haar){
    /* ein Büschel aus sechs einzelnen Haaren, jedes mit eigener Länge, Neigung und Helligkeit */
    float s=(q+(.10*(saat-.5))*t)*3.+3.,k=clamp(floor(s),0.,5.),m=fract(s)-.5,a=h(k+3.),lang=.62+.38*a,b=.5*(1.-pow(clamp(t/lang,0.,1.),2.6))+.0;
    if(t>lang||(t>.22&&abs(m)>b)||abs(q)>mix(.25,1.,smoothstep(0.,.32,t))-.25*h(k+31.)*(1.-t))discard;
    c*=.92+.16*h(k+11.);c*=mix(1.,.84,smoothstep(.2,.5,abs(m))*smoothstep(.15,.5,t));
    if(vw.x>.001)c=mix(c,vm,smoothstep(.42,.72,t/lang)*step(h(k+23.),vw.x)*.9);
    c*=mix(.88,1.,smoothstep(0.,.45,t));
  }
  vec3 N=normalize(vn);if(N.z<0.&&haar)N.z*=-.4;N=normalize(N);
  float sch=1.;if(schatten>.5){vec3 s=vl.xyz/vl.w*.5+.5;sch=0.;for(int i=0;i<16;i++){float w=float(i)*2.4,r=sqrt(float(i)+.5)*.0030;sch+=texture(karte,vec3(s.xy+vec2(cos(w),sin(w))*r,s.z-.007));}sch/=16.;}
  float d=dot(N,L),hi=N.y*.5+.5,w=clamp(d*.70+.30,0.,1.)*mix(.34,1.,sch);
  vec3 licht=mix(vec3(.60,.565,.51),vec3(.70,.75,.83),hi)*.82+vec3(1.04,.97,.86)*w*.82;
  vec3 H=normalize(L+vec3(0.,0.,1.));float sp=pow(max(0.,dot(N,H)),A>4.5&&A<5.5?34.:12.);
  vec3 f=c*licht;
  if(A>6.5&&A<7.5){
    float x=vu.x,y=vu.y,k=max(fwidth(x)+fwidth(y),.015)*.7,ho=gl,ax=min(abs(x)/.98,1.),up=ho*.86*(1.-pow(ax,x>0.?1.9:2.3)),lo=-ho*.72*(1.-pow(ax,x>0.?1.6:2.1));float z=min(up-y,y-lo);
    if(ho>.84){z=(1.-length(vec2(x,y/ho)))*.8;up=ho*sqrt(max(0.,1.-x*x));}
    if(z<-.17||length(vec2(x*.94,y))>(ho>.84?1.2:1.))discard;
    float r=length(vec2(x+.02,y-.02)),wi=atan(y,x),ir=.74,pu=vs.w,form=vw.x;
    float pr=form>.15?length(vec2(x/(ir*.92),y/(pu*.62))):form>.05?length(vec2(x/(pu*.42),y/(ir*.92))):r/(pu*ir);
    float st=.5+.5*sin(wi*41.+sin(wi*13.)*2.);st=mix(st,.5+.5*sin(wi*90.),.4);vec3 i=vc*mix(.86,1.14,st)*mix(1.12,.62,smoothstep(.35*ir,ir,r));i*=1.+.35*smoothstep(.2,-.6,y);
    vec3 e=mix(vec3(.012,.012,.016),i,smoothstep(1.-k*2.,1.+k*2.,pr));e=mix(e,vs.rgb*.8+vec3(.02),smoothstep(ir-.06-k,ir+.02+k,r));
    e*=mix(.40,1.,smoothstep(0.,.34,up-y));
    vec3 g=normalize(vec3(-.26,.46,.85));float gg=dot(N,g);e+=vec3(.92,.95,1.)*smoothstep(.972-k*.05,.988,gg)*.95;e+=vec3(.10,.13,.17)*smoothstep(.1,.9,N.y)*.5;
    vec3 rd=vs.rgb*licht*.85;e=mix(rd,e,smoothstep(-k,k,z));f=e;
  }else{f+=gl*sp*mix(vec3(.50),c*1.6+.08,haar?.75:.25)*.60*mix(.35,1.,sch);f+=pow(1.-max(0.,N.z),2.6)*(haar||A>8.5?.26:.12)*vec3(.80,.86,.95)*hi*(.18+c);}
  o=vec4(pow(clamp(f,0.,1.),vec3(1.)),1.);
}`;
