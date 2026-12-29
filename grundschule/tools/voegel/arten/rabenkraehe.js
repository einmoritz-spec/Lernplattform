/* Rabenkrähe. 47 cm, Spannweite 96 cm. Ganz schwarz mit blauviolettem Schimmer, kräftiger gebogener Schnabel */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Glanzpunkt: kleines Himmelslicht auf dem Auge, damit es auch in App-Größe lebt */
Vogel.glanzpunkt ??= (v, gr = .33) => { const E = v.ges.P.filter(p => p.e === 7), er = v.a.auge.r * v.kopf.r; for (const e of [E[0], E[E.length / 2]]) { const c = V.sub(e.p, V.mul(e.n, er)), g = V.norm(V.add(V.mul(e.n, .8), [-.30, .56, 0])), qx = V.norm(V.cross([0, 1, 0], g)), qy = V.cross(g, qx), i0 = v.n, p = n => v.punkt(V.add(c, V.mul(n, er * 1.03)), n, 0, 0, F("#ffffff"), {}, KN - .001, 7); p(g); for (let j = 0; j <= 14; j++) { const w = j / 7 * Math.PI; p(V.norm(V.add(g, V.add(V.mul(qx, Math.cos(w) * gr), V.mul(qy, Math.sin(w) * gr))))); if (j) v.I.push(i0, i0 + j, i0 + j + 1); } } };
art("rabenkraehe", singvogel(vergroessert(RABENVOGEL, .95), {
  name: "Rabenkrähe", latein: "Corvus corone", laenge: 47, groesse: 78, nah: 5.4, singt: true,
  schnabel: { laenge: 5.1, form: [[0, 1.22, -1.1, .95, -.14], [.3, 1.2, -.96, .76, -.16], [.6, .90, -.74, .52, -.2], [.85, .32, -.50, .27, -.26], [1, -.44, -.49, .04, -.44]], farbe: (t, h) => M("#1b1d21", "#3d4148", h * .8) },
  auge: { r: .165, farbe: "#5a3a26", ring: "#4a4d57", pupille: .5, vor: -.1 },
  zusatz(v) { Vogel.glanzpunkt(v); },
  farbe(p) { const { w, r } = p; return flaum(M(M("#17181d", "#20222a", w), "#1c1d2b", r * .5), { glanz: .7 }); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return { c: g === "HS" || g === "AS" ? "#3d3e43" : "#26272b" };
    return g === "HS" || g === "HD" ? { c: "#1b1d22", saum: ["#2f3239", .08], glanz: .6 } : { c: M("#181a22", "#21232e", i % 4 / 4), saum: ["#32353f", .07], glanz: .9 };
  },
}));
