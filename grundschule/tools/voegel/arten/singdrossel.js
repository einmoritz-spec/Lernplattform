/* Singdrossel. 22 cm, Spannweite 35 cm. Oben warm graubraun, Brust gelblich mit dunklen Tropfen in Reihen */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
/* Brustflecken: einzelne kleine Fleckfedern in lockeren Reihen längs über Brust und Flanken; form(p) → { l, b, c } oder null, vorn spitz, hinten breit */
Vogel.tupfen ??= (v, h, form) => {
  if (!v.tupfer) { v.tupfer = []; const w = wuerfel(31), R = v.R; for (let k = 0; k < 9; k++) for (let s = 8 + k % 2 * 1.3, z = 0; s < 48; s += 2.6, z++) { const S = klemm(s + (w() - .5) * 1.1, 0, KN - 1), th = (-86 + k * 13 + (w() - .5) * 7) * G, a = R[Math.round(S)], d = [a.u[0] * Math.sin(th), a.u[1] * Math.sin(th), Math.cos(th)]; let r = a.r * 1.7; const p = () => V.add(a.c, V.mul(d, r)); while (r > 0 && v.probe(...p()) > 0) r -= .03; const o = p(), n = v.normal(...o); v.tupfer.push({ x: o[0], y: o[1], z: o[2], n, s: v.nah(...o), v: V.dot(n, a.u), w: w(), t: a.t }); } }
  for (const q of v.tupfer) { const f = form(q); if (!f || !h.fluegel && v.unterFluegel(q.x, q.y)) continue; for (const z of [1, -1]) { const n = [q.n[0], q.n[1], q.n[2] * z], p = [q.x, q.y, q.z * z]; let d = V.mul(q.t, -1); d = V.norm(V.sub(d, V.mul(n, V.dot(d, n)))); const e = V.cross(n, d); v.feder(f.l, f.b, 6, 4, (t, x) => ({ p: V.add(p, V.add(V.mul(d, f.l * (t - .5) + Math.abs(x) * (f.pfeil || 0) * f.l), V.add(V.mul(e, x * f.b * Math.pow(t, .6)), V.mul(n, (f.hoch ?? .16) + .02 * t)))), n: V.norm(V.add(n, V.mul(e, x * .2))) }), F(f.c), { saat: q.w }, q.s, 1); } }
};
art("singdrossel", singvogel(gestellt(vergroessert(DROSSEL, .92), 5), {
  name: "Singdrossel", latein: "Turdus philomelos", laenge: 22, groesse: 56, nah: 5, singt: true,
  schnabel: { farbe: (t, h, z, ob) => ob ? M("#5d4c3a", "#3d342b", t) : M("#b5945c", "#6d583c", t) },
  auge: { r: .185, ring: "#b7a07a", pupille: .5 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, z, v, kx, ky, w, r } = p;
    if (kx > -1.1 && ky > -1.15) {
      if (linie([[.98, .12], [.55, .30], [.2, .32]], kx, ky, .09) > .5) return flaum(M("#b09b78", "#bfab88", w));
      if (kx > -.1 && linie([[.95, -.46], [.3, -.80], [-.3, -1.05]], kx, ky, .07) > .5) return flaum("#54412f");
      if (ky < -.38 && kx > -.2) return flaum(M("#cfc2a6", "#ddd2ba", w));
      if (ky < .28 && kx < .75) return flaum(M("#84705a", "#a08c70", w), w > .7 ? { muster: ["#4e3c2b", 1, .4] } : {});
      return flaum(M("#6a573f", "#796549", w));
    }
    if (v > .18 + .15 * r) return flaum(M("#695740", "#79664c", w * .7 + r * .3));
    const gelb = weich(5.0, 8.2, y) * .9 + weich(.3, 1, z / 3) * .15, h = M(M("#d9d5ca", "#e4e0d6", w), "#c6a873", gelb * .75);
    return flaum(h);
  }, .62); },
  zusatz(v, h) { Vogel.tupfen(v, h, q => q.x < -3 || q.v > .22 || q.w > (q.x < 0 && q.v < -.75 ? .3 : .93) ? null : { l: misch(.68, .95, q.w) * weich(13.5, 9, q.y + 2), b: misch(.20, .28, q.w) * misch(.6, 1, weich(12, 9, q.y)), c: M("#33251a", "#4a3626", q.w), pfeil: .12 }); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#9b8e7c" } : { c: "#c79a5c" };
    switch (g) {
      case "HS": return { c: "#55473a", saum: ["#8c775c", .10] };
      case "GD": case "MD": return { c: "#665440", muster: ["#b39460", 3, .92] };
      case "ST": return { c: "#645441", saum: ["#7a6850", .07] };
      default: return { c: M("#66543f", "#74614a", i % 4 / 4), saum: ["#867154", .08] };
    }
  },
  bein: { farbe: "#b08f77", hoseFarbe: "#cbbfa8" }, schwanz: { laengen: [8.1, 8.2, 8.2, 8.1, 7.9, 7.6], winkel: 22 },
}));
