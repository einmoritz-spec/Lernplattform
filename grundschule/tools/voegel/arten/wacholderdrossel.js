/* Wacholderdrossel. 25,5 cm, Spannweite 41 cm. Kopf und Bürzel grau, Rücken kastanienbraun, Brust ockerfarben und dicht gefleckt */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
/* Brustflecken: einzelne kleine Fleckfedern in lockeren Reihen längs über Brust und Flanken; form(p) → { l, b, c } oder null, vorn spitz, hinten breit */
Vogel.tupfen ??= (v, h, form) => {
  if (!v.tupfer) { v.tupfer = []; const w = wuerfel(31), R = v.R; for (let k = 0; k < 9; k++) for (let s = 8 + k % 2 * 1.3, z = 0; s < 48; s += 2.6, z++) { const S = klemm(s + (w() - .5) * 1.1, 0, KN - 1), th = (-86 + k * 13 + (w() - .5) * 7) * G, a = R[Math.round(S)], d = [a.u[0] * Math.sin(th), a.u[1] * Math.sin(th), Math.cos(th)]; let r = a.r * 1.7; const p = () => V.add(a.c, V.mul(d, r)); while (r > 0 && v.probe(...p()) > 0) r -= .03; const o = p(), n = v.normal(...o); v.tupfer.push({ x: o[0], y: o[1], z: o[2], n, s: v.nah(...o), v: V.dot(n, a.u), w: w(), t: a.t }); } }
  for (const q of v.tupfer) { const f = form(q); if (!f || !h.fluegel && v.unterFluegel(q.x, q.y)) continue; for (const z of [1, -1]) { const n = [q.n[0], q.n[1], q.n[2] * z], p = [q.x, q.y, q.z * z]; let d = V.mul(q.t, -1); d = V.norm(V.sub(d, V.mul(n, V.dot(d, n)))); const e = V.cross(n, d); v.feder(f.l, f.b, 6, 4, (t, x) => ({ p: V.add(p, V.add(V.mul(d, f.l * (t - .5) + Math.abs(x) * (f.pfeil || 0) * f.l), V.add(V.mul(e, x * f.b * Math.pow(t, .6)), V.mul(n, (f.hoch ?? .16) + .02 * t)))), n: V.norm(V.add(n, V.mul(e, x * .2))) }), F(f.c), { saat: q.w }, q.s, 1); } }
};
art("wacholderdrossel", singvogel(gestellt(vergroessert(DROSSEL, 1.02), 5), {
  name: "Wacholderdrossel", latein: "Turdus pilaris", laenge: 25.5, groesse: 62, nah: 5, singt: true,
  schnabel: { farbe: t => M("#c79a35", "#4a4030", weich(.55, .95, t)) },
  auge: { r: .17 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, v, kx, ky, w, r } = p;
    if (kx > -1.45 && ky > -1.1 + .15 * kx) {
      if (linie([[1.0, .0], [.5, .06]], kx, ky, .13) > .5) return flaum("#23262a");
      if (linie([[.9, .2], [.45, .34], [-.2, .36]], kx, ky, .06) > .5) return flaum("#b3b8b9");
      if (ky < -.42 + .05 * w && kx > -.45) return flaum(M("#cdb78d", "#d9c8a4", w));
      return flaum(M("#767b7e", "#8a8f92", w * .7 + r * .3), kx > -.3 && ky > .5 && w > .7 ? { muster: ["#3d444b", 1, .3] } : {});
    }
    if (v > .15 + .15 * r) return x < -2.4 ? flaum(M("#7d8284", "#909597", w)) : flaum(M("#5f4334", "#71503e", w), { saum: ["#876552", .06] });
    const brust = weich(6.6, 8.6, y + (w - .5) * .8), h = M(M("#dcdad4", "#e8e6e0", w), "#c0914f", brust * .85);
    if (x < -3.6) return flaum(h);
    return flaum(h);
  }, .62); },
  zusatz(v, h) { Vogel.tupfen(v, h, q => { const brust = weich(7.4, 9.4, q.y); return q.x < -3.4 || q.v > .28 || q.w > (q.v < -.72 && q.x < 1.5 ? .15 : .97) ? null : { l: misch(misch(.80, 1.0, q.w), .85, brust), b: misch(misch(.26, .34, q.w), .19, brust), c: M("#251f1b", "#3a2e25", q.w), pfeil: .15 * (1 - brust) }; }); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "ST" ? { c: "#5b5a5b" } : g === "HS" || g === "AS" ? { c: "#85817d" } : { c: "#e6e4df" };
    switch (g) {
      case "HS": case "HD": return { c: "#312d2c", saum: ["#6a6560", .08] };
      case "AS": return { c: "#3b3432", saum: ["#77706a", .10] };
      case "ST": return { c: "#201f21" };
      case "GD": return { c: "#573d31", saum: ["#8a7263", .10] };
      default: return { c: M("#5c4233", "#6c4c3b", i % 4 / 4), saum: ["#8b6a57", .09] };
    }
  },
  bilder: nachHinten(1.5),
  bein: { farbe: "#3d322b", hoseFarbe: "#cfccc4" }, schwanz: { winkel: 20 },
  offen: { hs: [6.6, 8.6, 9.4, 9.5, 9.2, 8.7, 8.2, 7.7, 7.4, 7.2] },
}));
