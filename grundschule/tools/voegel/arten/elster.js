/* Elster. 46 cm, davon 24 cm gestufter Schwanz, Spannweite 56 cm. Schwarzweiß, Flügel blau, Schwanz grün schillernd */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Glanzpunkt: kleines Himmelslicht auf dem Auge, damit es auch in App-Größe lebt */
Vogel.glanzpunkt ??= (v, gr = .33) => { const E = v.ges.P.filter(p => p.e === 7), er = v.a.auge.r * v.kopf.r; for (const e of [E[0], E[E.length / 2]]) { const c = V.sub(e.p, V.mul(e.n, er)), g = V.norm(V.add(V.mul(e.n, .8), [-.30, .56, 0])), qx = V.norm(V.cross([0, 1, 0], g)), qy = V.cross(g, qx), i0 = v.n, p = n => v.punkt(V.add(c, V.mul(n, er * 1.03)), n, 0, 0, F("#ffffff"), {}, KN - .001, 7); p(g); for (let j = 0; j <= 14; j++) { const w = j / 7 * Math.PI; p(V.norm(V.add(g, V.add(V.mul(qx, Math.cos(w) * gr), V.mul(qy, Math.sin(w) * gr))))); if (j) v.I.push(i0, i0 + j, i0 + j + 1); } } };
art("elster", singvogel(vergroessert(RABENVOGEL, .64), {
  name: "Elster", latein: "Pica pica", laenge: 46, groesse: 78, nah: 5.4, singt: true,
  schnabel: { laenge: 3.45, form: [[0, .84, -.76, .64, -.09], [.3, .82, -.64, .52, -.1], [.6, .60, -.50, .35, -.13], [.85, .20, -.33, .18, -.17], [1, -.30, -.33, .03, -.30]], farbe: (t, h) => M("#1b1d21", "#3d4148", h * .8) },
  auge: { r: .165, farbe: "#5a3a26", ring: "#4a4d57", pupille: .5, vor: -.1 },
  zusatz(v) { Vogel.glanzpunkt(v); },
  farbe(p) {
    const { x, y, v, w, r } = p, s = flaum(M("#15161a", "#202229", w), { glanz: .6 });
    if (y > 11.6 + .5 * (w - .5) - .35 * (x - 3)) return s;
    if (v > .62 + .12 * w && x < 3) return x < -3.6 && x > -5.2 ? flaum(M("#b9bab8", "#cfd0cd", w)) : s;
    if (x < -4.3 + .5 * w || y < 5.6 + .4 * w && x < -1.5) return s;
    return flaum(V.mul(M("#f4f5f6", "#ffffff", w), 1.13), { l: 1.5 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" ? { c: (t, q) => t < .82 && Math.abs(q) < .62 ? "#d6d7d6" : "#2b2c30" } : { c: "#26272b" };
    switch (g) {
      case "HS": return { c: (t, q) => t < .80 && q > -.1 && q < .7 ? "#dcdddc" : M("#1c2c33", "#1b2030", t), glanz: .9 };
      case "AS": case "TF": return { c: M("#1d3a58", "#1b3049", i / n), glanz: 1.3 };
      case "GD": case "HD": return { c: "#1b3a55", glanz: 1.2 };
      case "SF": return { c: M("#eceeee", "#f6f6f4", i % 5 / 5) };
      case "ST": return { c: t => M(M("#143a30", "#1d4a3a", weich(.1, .5, t)), "#33244f", weich(.72, .92, t)), glanz: 1.4 };
      default: return { c: "#171a20", glanz: .7 };
    }
  },
  fluegel: { flanke: .16, spitze: [-11.5, 6.0], hoehe: 4.7, schulterfedern: .62, schirm: .74 },
  offen: { arm: 9, hand: 5.6, hs: [6, 8.6, 10.4, 11.6, 11.9, 11.6, 10.9, 10.2, 9.8, 9.5], tiefe: 9, winkel: [18, 85, .75], finger: 0 },
  schwanz: { laengen: [24.4, 23.2, 20.2, 17, 13.8, 10.8], dach: .55, breite: 2.9, ruhe: 5, winkel: 16 },
  bilder: nachHinten(5),
  bein: { lauf: 4.4, hoseFarbe: "#1a1b1f" },
  gleiten: { arm: 9, hand: -4, pfeil: 0, pfeilHand: 8, biegung: .06 }, schlag: { amp: 46, hub: 10, falte: 38 },
}));
