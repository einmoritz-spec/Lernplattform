/* Eichelhäher. 34 cm, Spannweite 54 cm. Weinbraun, blau-schwarz gebändertes Flügelfeld, schwarzer Bartstreif, weißer Bürzel */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
art("eichelhaeher", singvogel(vergroessert(RABENVOGEL, .585), {
  name: "Eichelhäher", latein: "Garrulus glandarius", laenge: 34, groesse: 68, nah: 5.4, singt: true,
  kette: [[-6.7, 6.3, .95, 1.05], [-4.7, 6.95, 2.4, 1.05], [-1.6, 8.1, 3.55, 1.02], [1.4, 9.7, 3.75, .98], [3.7, 11.8, 3.05, .96], [5.1, 13.6, 2.5, .95], [5.75, 14.6, 2.25, .94]],
  plus: [[6.9, 14.3, .3, 1.35, 1.15, 1.0, 1], [5.0, 16.2, 0, 1.4, .85, 1.0, 1.2]],
  schnabel: { ort: [1.0, -.14], winkel: -8, laenge: 2.7, form: [[0, .58, -.55, .50, -.06], [.35, .52, -.46, .38, -.07], [.7, .32, -.32, .24, -.09], [.9, .06, -.2, .1, -.12], [1, -.18, -.22, .02, -.2]] },
  auge: { ort: [.46, .14], r: .175, farbe: "#9db4c0", pupille: .44, vor: -.05, ring: "#4d4039" },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, v, kx, ky, w, r } = p;
    if (flaeche([[.98, -.24], [.40, -.34], [-.28, -.86], [-.05, -1.12], [.50, -.80], [1.0, -.52]], kx, ky, .1) > .5) return flaum("#16171a");
    if (kx > .1 && ky < -.42 && ky > -1.25) return flaum(M("#d5d1c8", "#e2dfd6", w));
    if (kx > -1.0 && ky > .38) return w > .5 ? flaum(M("#c4b7a6", "#d3c8b8", r), { muster: ["#28231f", 1, .55], b: .32, l: 1.5 }) : flaum(M("#9c8475", "#ad9587", r), { l: 1.5 });
    if (x < -3.4 - .4 * w && (v > -.2 || x < -5.2)) return flaum(M("#dcdcd8", "#eae9e5", w));
    if (x < -4.4) return flaum(M("#d5d0c8", "#e2ded6", w));
    if (kx > -1.1 && ky > -1.1) return flaum(M("#977b6c", "#a88d7d", w));
    if (v > .2) return flaum(M("#837067", "#948078", w * .7 + r * .3));
    return flaum(M(M("#9b8173", "#ae9485", w * .7 + r * .3), "#cbb9a8", weich(6.6, 5, y) * .6), { l: 1.5 });
  }, .62); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#7d7975" } : g === "ST" ? { c: "#38363a" } : { c: "#a78875" };
    const blau = { c: (t, q) => M("#5a93bd", "#a9cbdd", q * .5 + .3), muster: ["#1b2533", 2, 9] };
    switch (g) {
      case "HS": return { c: (t, q) => q < -.25 ? "#a9a8a2" : "#2c2b2e" };
      case "AS": return { c: t => t < .62 && i < 6 ? "#dfe0dd" : "#17181b" };
      case "TF": return i > 1 ? { c: "#5d3426" } : { c: "#17181b" };
      case "HD": return blau;
      case "GD": return n === 9 ? { c: "#1a1b1f" } : i < 6 ? blau : { c: "#1a1b1f" };
      case "MD": return n !== 9 && i < 5 ? blau : { c: M("#806657", "#917666", i % 3 / 3) };
      case "ST": return { c: "#1b1b1e" };
      default: return { c: M("#837067", "#948078", i % 4 / 4) };
    }
  },
  fluegel: { hoehe: 5.6, schulterfedern: .7 },
  /* blaues Flügelfeld: feine Querbänder schwarz, weißlich, blau auf den schmalen Decken am Flügelbug */
  zusatz(v, h) {
    if (h.fluegel) return; const W = this.fluegel, A = W.schulter, B = W.spitze, L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], o = -a[0] > 0 ? 1 : -1, up = [a[1] * o, -a[0] * o], g = wuerfel(4), N = 8, br = .038 * W.hoehe, m = v.h * 1.5;
    const stelle = (u, w) => { const H = W.hoehe * misch(misch(.55, 1, weich(-.02, .2, u)), W.ende ?? .16, weich(.3, 1, u)), k = (w - .5) * H + (W.bogen ?? .06) * L * Math.sin(Math.PI * klemm(u)); return [A[0] + a[0] * L * u + up[0] * k, A[1] + a[1] * L * u + up[1] * k]; };
    for (let i = 0; i < N; i++) { const f = i / (N - 1), u0 = .10 + .05 * (2 * f - 1) ** 2 + g() * .012, u1 = .50 - f * .15 + g() * .015, v0 = .05 + f * .33, v1 = .03 + f * .36, ph = g() * .12;
      for (const z of [1, -1]) v.feder(L * (u1 - u0), br, 64, 4, (t, q) => { const [x, y] = stelle(misch(u0, u1, t), misch(v0, v1, t)), X = x + up[0] * q * br, Y = y + up[1] * q * br, gx = (v.seite(X + m, Y) - v.seite(X - m, Y)) / 2 / m, gy = (v.seite(X, Y + m) - v.seite(X, Y - m)) / 2 / m; return { p: [X, Y, (v.seite(X, Y) + .028 * W.hoehe * (5.6 + f * .8 - .6 * q * q) * weich(-.12, .12, t)) * z], n: V.norm([-gx + up[0] * q * .22, -gy + up[1] * q * .22, z]) }; },
        (t, q) => { const p = ((misch(u0, u1, t) + ph * .06) * 46 + Math.abs(q) * .10) % 1; return M(M("#d8e6ea", "#4f8cba", weich(.40, .82, p)), "#141b26", 1 - weich(.30, .42, p) + weich(.93, 1, p)); }, { saat: g(), glanz: .25 }, Math.min(KN * .6, v.nah(...stelle(u0, v0), 0)), 2); }
  },
  offen: { arm: 8.4, hand: 5.3, hs: [6, 8.6, 10, 10.8, 11, 10.8, 10.2, 9.7, 9.3, 9], tiefe: 8.8, winkel: [18, 85, .75], breite: 1.25, finger: 0 },
  schwanz: { laengen: [13.3, 13.6, 13.7, 13.6, 13.3, 12.6], breite: 2.2, winkel: 20 },
  bein: { farbe: "#7c6251", hoseFarbe: "#b39885", lauf: 4.0 },
  gleiten: { arm: 9, hand: -4, pfeil: 0, pfeilHand: 8, biegung: .06 }, schlag: { amp: 46, hub: 10, falte: 38 },
}));
