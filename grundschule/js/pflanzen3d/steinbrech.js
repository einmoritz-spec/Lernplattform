/* Gegenblättriger Steinbrech, Saxifraga oppositifolia: flache, lockere Matte aus kriechenden Trieben, dicht mit winzigen kreuzweise gegenständigen Schuppenblättchen (dunkelgrün, an der Spitze ein Kalkpunkt), darüber fast sitzend große purpurrosa Blüten mit fünf Blütenblättern und dunklen Staubbeuteln */
Pflanze3D.art("steinbrech", { h: 5, nah: 4, blatt: [3, 1, 4], blattnah: 3.6, bau(P, { b, v, s, g, sorte, klein }) {
  const Z = Pflanze3D, { v: V, ort, stengel, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD, TAU } = Z, z = () => P.z();
  const reif = weich(.1, .5, s); if (s > .1) b = v = 1;
  const W = mi(.6, 1, g), R0 = 6.4 * W, p1 = P.zz(0, 6), p2 = P.zz(0, 6), rand = a => R0 * (1 + .16 * Math.sin(2 * a + p1) + .10 * Math.sin(5 * a + p2));
  const hoehe = (q, a) => (klein ? 1.5 : 1) * W * (1.35 * Math.sqrt(Math.max(0, 1 - q * q)) + .25 + .18 * Math.sin(a * 6 + q * 9) * q);
  const GR = ["#35592a", "#43672c", "#2f4f2c", "#4f6f30"].map(c => misch(c, "#8a6e40", reif * .45)), alt = "#6e4c34";
  /* Triebspitze: vier Zeilen kurzer, dicklicher Blättchen, unten braune vorjährige */
  const trieb = (k, braun) => P.vorlage((t, r) => {
    const paare = klein ? 2 : 5, L = klein ? .9 : .85; if (!klein) t.stiel([schiebe(r, -.35).p, r.p, schiebe(r, L * .8).p], { r: .05, farbe: ["#5a4028", "#6a6a34"], seiten: 4, glieder: 2 });
    for (let i = 0; i < paare; i++) { const u = i / (paare - 1 || 1), c = braun && i < 3 ? alt : GR[k % 4];
      for (const e of [0, 1]) t.blatt(abgang(schiebe(r, u * L * .78), e * Math.PI + i * Math.PI / 2 + t.zz(-.15, .15), mi(.95, .3, u) + t.zz(-.1, .1), .03), { l: (klein ? .62 : .38) * mi(.85, 1.08, u), b: klein ? .5 : .29, form: "verkehrt", bogen: mi(.25, -.35, u), mulde: .4, falte: .1, farbe: [dunkel(c, .2), c, hell(c, .12), i === paare - 1 && !braun ? hell(c, .2) : hell(c, .12)], unten: hell(c, .05), ader: "nein", glanz: .4, durch: .3, nu: 3, nv: 1, flatter: 0 });
      if (!klein && u > .9 && !braun) for (const e of [0, 1]) t.kugel(schiebe(abgang(schiebe(r, u * L * .78), e * Math.PI + i * Math.PI / 2, mi(.95, .3, u), .03), .32), .015, { farbe: "#d6ddc4", seiten: 5, glieder: 3 }); }
  });
  const TR = [trieb(0), trieb(1), trieb(2), trieb(3), trieb(0, 1)];
  const nt = klein ? 36 : 260; for (let i = 0; i < nt; i++) { const q = Math.sqrt((i + .5) / nt), a = i * GOLD + P.zz(-.2, .2), R = rand(a) * q, p = [Math.cos(a) * R, hoehe(q, a) - .55 + P.zz(-.12, .12), Math.sin(a) * R * .9], T = V.e([Math.cos(a) * q * q * 1.3 + P.zz(-.35, .35), 1.15 - q * q * .75, Math.sin(a) * q * q * 1.3 + P.zz(-.35, .35)]);
    P.setze(TR[z() < .1 + (q > .8 ? .08 : 0) ? 4 : i % 4], Z.rolle(ort(p, T), z() * 3), (klein ? 1.9 : 1.05) * P.zz(.85, 1.2) * W); }
  /* darunter dicht die vorjährigen Triebe, damit nirgends eine glatte Fläche durchscheint */
  const nu = klein ? 14 : 100; for (let i = 0; i < nu; i++) { const q = Math.sqrt((i + .5) / nu) * .9, a = i * GOLD + 2 + P.zz(-.3, .3), R = rand(a) * q; P.setze(TR[i % 3 ? 4 : 2], Z.rolle(ort([Math.cos(a) * R, Math.max(.05, hoehe(q, a) - 1.25), Math.sin(a) * R * .9], V.e([P.zz(-1, 1), P.zz(.25, .7), P.zz(-1, 1)])), z() * 3), (klein ? 2.2 : 1.2) * P.zz(.9, 1.2) * W); }
  /* Ausläufer am Rand: holzige Sprosse mit Blattpaaren, liegen auf */
  const nl = klein ? 5 : 16; for (let i = 0; i < nl; i++) { const a = i * TAU / nl + P.zz(-.2, .2), R = rand(a) * .86, L = P.zz(1.4, 2.8) * W, A = [Math.cos(a) * R, .55, Math.sin(a) * R * .9], B = stengel(A, [Math.cos(a + P.zz(-.4, .4)), -.05, Math.sin(a) * .9], L, { bieg: P.zz(-.1, .15), zu: [0, -1, 0], wackel: .12, z }); P.stiel(B, { r: klein ? [.14, .09] : [.09, .05], farbe: ["#6a4830", "#7a5a34"], seiten: 4, glieder: 5 });
    for (let j = 1; j < 4; j++) { const e = B.bei(j / 3.4); P.setze(TR[(i + j) % 4], Z.rolle(ort(e.p, V.e(V.p(e.T, [0, 1, 0], .7))), j), (klein ? 1.4 : .7) * W); } }
  /* ---------- Blüten ---------- */
  const F = [["#6c2460", "#94387e", "#b0609e"], ["#762150", "#9e3a6c", "#b86890"], ["#542a6a", "#704086", "#9068a4"]][sorte % 3], welk = c => misch(c, "#8c7458", weich(.15, .9, v));
  const bluete = (offen) => P.vorlage((t, r) => {
    /* kurzer beblätterter Stiel und Kelch */
    t.stiel([schiebe(r, -.95).p, schiebe(r, -.45).p, schiebe(r, -.06).p], { r: klein ? .11 : .065, farbe: ["#5c6030", "#7a5038"], seiten: 5, glieder: 3 });
    t.koerper(schiebe(r, -.16), { profil: [[0, .08], [.1, .17], [.24, .17], [.28, .1]], farbe: ["#56602c", "#7a4038"], seiten: klein ? 5 : 9, glieder: 3 });
    if (!klein) t.kranz(schiebe(r, .04), { n: 5, l: .42, b: .22, ab: .14, winkel: offen < .05 ? .3 : mi(.45, 1.05, offen), bogen: offen < .05 ? -.4 : -.15, versatz: .63, form: "ei", farbe: ["#5c5a2c", "#70383c"], ader: "nein", nu: 4, nv: 1 });
    if (offen < .05) { t.koerper(schiebe(r, .06), { profil: [[-.02, .14], [.18, .23], [.42, .17], [.56, 0]], form: (u, a) => [1 + .13 * Math.cos(a * 5 + u * 3), 0], farbe: [F[0], F[1], F[0]].map(welk), seiten: klein ? 6 : 11, glieder: 5 }); return; }
    for (let i = 0; i < 5; i++) t.blatt(abgang(schiebe(r, .08), i * TAU / 5 + t.zz(-.08, .08), mi(.18, 1.02, offen) + t.zz(-.1, .1) + v * .2, .09), { l: .82 * t.zz(.92, 1.08) * (1 - .25 * v), b: klein ? .7 : .52, form: "verkehrt", bogen: mi(-.35, .34, offen) - v * .5, mulde: .22, welle: [.06, 2], dreh: v * t.zz(-1, 1), farbe: [F[0], F[1], F[2], F[2]].map(welk), unten: welk(F[1]), ader: klein ? "nein" : "laengs", adern: 5, stark: .4, aderfarbe: welk(F[0]), glanz: .18, durch: .65, nu: klein ? 4 : 8, nv: klein ? 1 : 2, streu: .25 });
    t.koerper(schiebe(r, .06), { profil: [[0, .14], [.1, .12], [.13, 0]], farbe: welk("#7a5a34"), seiten: 8, glieder: 3 });
    if (!klein && offen > .6 && v < .4) { t.faeden(schiebe(r, .1), { n: 8, l: .5, d: .012, von: .3, spreiz: .62, farbe: "#d884c4", kopf: { r: .03, l: .08, farbe: "#4c3450" } }); for (const e of [-1, 1]) t.stiel([schiebe(r, .16).p, schiebe(r, .5, .06 * e).p], { r: .022, farbe: ["#a8526c", "#d8a0b0"], seiten: 4, glieder: 2 }); }
  });
  const T = [bluete(1), bluete(.85), bluete(.4), bluete(0)];
  /* Kapsel mit zwei Schnäbeln */
  const kapsel = P.vorlage((t, r) => { t.stiel([schiebe(r, -.8).p, r.p], { r: .06, farbe: ["#5c5030", "#7a4434"], seiten: 5, glieder: 2 }); t.koerper(r, { profil: [[-.04, .09], [.14, .23], [.36, .2], [.46, .1]], farbe: ["#6a5a30", "#8a3c30", "#98603c"], seiten: 9, glieder: 5, glanz: .45 }); for (const e of [-1, 1]) { const q = Z.kippe(schiebe(r, .4, .07 * e), 0); t.stiel([q.p, schiebe(r, .66, .14 * e).p, schiebe(r, .82, .26 * e).p], { r: u => .075 * (1 - u) + .008, farbe: ["#8a3c30", "#b08a58"], seiten: 5, glieder: 4 }); }
    t.kranz(schiebe(r, .02), { n: 5, l: .4, b: .2, ab: .13, winkel: .75, bogen: -.3, form: "ei", farbe: ["#6a5a30", "#7a3c30"], ader: "nein", nu: 3, nv: 1 }); });
  const n = klein ? 10 : 32, G = klein ? 2.2 : 1.02; let gemerkt = 0;
  for (let i = 0; i < n; i++) { const q = Math.sqrt((i + .5) / n) * .93, a = i * GOLD + .7 + P.zz(-.2, .2), R = rand(a) * q, hoch = klein ? P.zz(1.5, 2.1) : P.zz(.2, .65), p = [Math.cos(a) * R, hoehe(q, a) + hoch * W, Math.sin(a) * R * .9], o = ort(p, V.e([Math.cos(a) * q * .7 + P.zz(-.25, .25), 1, Math.sin(a) * q * .7 + .28 + P.zz(-.25, .25)])), wann = z() * .7;
    if (!gemerkt && q > .2 && Math.sin(a) > .6) { P.merke(o.p); gemerkt = 1; }
    if (s > .1) { if (z() < .75) P.setze(kapsel, o, G * P.zz(.85, 1.15) * W); continue; }
    const auf = b * 1.8 - wann; P.setze(T[b < .03 || auf < .15 ? 3 : auf < .6 ? 2 : i % 2], Z.rolle(o, z() * 6), G * P.zz(.86, 1.12) * W); }
} });
