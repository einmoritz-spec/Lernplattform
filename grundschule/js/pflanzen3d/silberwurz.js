/* Silberwurz, Dryas octopetala: niedriger Teppich aus holzigen Kriechtrieben mit kleinen ledrigen, gekerbten Blättern (oben dunkel und runzelig, unten weißfilzig), darüber auf haarigen Stielen weiße Schalenblüten mit acht Blütenblättern und vielen gelben Staubblättern. Zur Fruchtzeit je ein silbriger Schopf aus federigen, erst gedrehten Griffeln */
Pflanze3D.art("silberwurz", { h: 10, nah: 5, blatt: [3, 1.6, 4.5], blattnah: 6, bau(P, { b, v, s, g, klein }) {
  const Z = Pflanze3D, { v: V, ort, stengel, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD, TAU } = Z, z = () => P.z();
  const reif = weich(.1, .4, s); if (s > .1) b = v = 1;
  const W = mi(.6, 1, g), R0 = 7.2 * W, p1 = P.zz(0, 6), p2 = P.zz(0, 6), rand = a => R0 * (1 + .15 * Math.sin(2 * a + p1) + .09 * Math.sin(5 * a + p2));
  /* ---------- Blätter: länglich, ringsum stumpf gekerbt, Adern tief eingesenkt ---------- */
  const GR = ["#2f5424", "#3b6229", "#294a22", "#47702c"], weiss = "#d9dfd2";
  const laub = (k, alt) => P.vorlage((t, r) => { const c = alt ? "#66492f" : GR[k % 4], L = 1.9, st = stengel(r.p, r.T, .5, { bieg: .2, zu: [0, 0, -1] }); if (!klein) t.stiel(st, { r: .045, farbe: ["#6a4430", "#6a6a3c"], seiten: 4, glieder: 2 }); const e = st.bei(1);
    t.blatt({ p: e.p, T: e.T, N: V.e(V.p([0, 0, 1], e.T, -e.T[2])) }, { l: L, b: L * (klein ? .6 : .48), form: x => Math.pow(Math.sin(Math.PI * (.08 + .9 * Math.pow(x, .92))), .55), zahn: klein ? null : { n: 6, tief: .2, art: "kerbe", ab: .08 }, bogen: t.zz(-.1, .35), falte: .2, mulde: -.18, farbe: [dunkel(c, .12), c, c, hell(c, .08)], unten: alt ? "#b7a488" : weiss, ader: "fieder", adern: 6, stark: .75, aderfarbe: alt ? "#a88a60" : "#86a064", glanz: .5, durch: .25, nu: klein ? 4 : 8, nv: 1, streu: .5, flatter: .1 }); });
  const LB = [laub(0), laub(1), laub(2), laub(3), laub(0, 1)];
  /* Stiele zuerst festlegen, damit kein Blatt durch sie wächst: [Winkel, Abstand von der Mitte, Höhe über dem Polster, Zeit] */
  const ST = klein ? [[1.4, .25, 3.8, 0], [3.3, .7, 3.1, .25], [6.0, .65, 2.6, .1]] : [[1.45, .3, 5.2, 0], [3.0, .65, 3.6, .2], [.2, .6, 4.3, .1], [4.4, .5, 4.9, .35], [5.5, .75, 3.0, .55], [2.1, .8, 2.4, .15], [.9, .78, 2.8, .75]];
  /* gewölbtes Polster: Höhe an der Stelle q (0 Mitte, 1 Rand) */
  const kuppe = q => .2 + 2.5 * Math.pow(Math.max(0, 1 - q * q), .75) * W;
  const stiele = ST.map(([a, q, H, wann], i) => { const R = rand(a) * q * .93, A = [Math.cos(a) * R, .3, Math.sin(a) * R * .9], c = i * 2.4 + P.zz(-.5, .5), k = P.zz(.1, .34), h = (kuppe(q) - .3 + H * mi(.45, 1, g) * (1 + reif * .3)) * P.zz(.93, 1.07);
    return { wann, i, B: stengel(A, [-Math.cos(c) * k, 1, -Math.sin(c) * k], h, { bieg: k * P.zz(1.3, 2.1), zu: [Math.cos(c), 0, Math.sin(c)], wackel: .035, z }) }; });
  const weg = []; for (const s0 of stiele) for (let k = 0; k <= 30; k++) weg.push(s0.B.bei(k / 30).p);
  /* Blatt von p aus in Richtung T: nur setzen, wenn es an allen Stielen vorbeigeht */
  const blatt = (p, T, g2, alt) => { const gr = g2 * W * P.zz(.82, 1.15), t = V.e(T), v0 = Math.floor(z() * 4);
    for (const u of [0, .5, .9, 1.4, 1.9, 2.4]) { const q = V.p(p, t, u * gr), breit = (u < .6 ? .12 : u > 2.2 ? .2 : .5) * gr + .12; for (const w of weg) if (V.l(V.p(q, w, -1)) < breit) return false; }
    P.setze(LB[alt ? 4 : v0], ort(p, t, [0, 1, 0]), gr); return true; };
  /* holzige Kriechtriebe strahlen aus der Mitte */
  const nt = klein ? 7 : 15; for (let i = 0; i < nt; i++) { const a = i * TAU / nt + P.zz(-.2, .2), L = rand(a) * P.zz(.75, .9), B = stengel([0, .9, 0], [Math.cos(a), P.zz(.05, .25), Math.sin(a) * .9], L, { bieg: P.zz(.2, .4), zu: [0, -1, 0], wackel: .12, z }); P.stiel(B, { r: klein ? [.22, .12] : [.15, .07], farbe: ["#4c3424", "#6a4a30"], seiten: 4, glieder: 6, rau: 1 }); }
  /* das Blattpolster: oben eine dichte gewölbte Decke, darunter Schatten- und alte Blätter */
  const lage = (n, q1, tief, g2, alteile) => { for (let i = 0; i < n; i++) { const q = Math.sqrt((i + .5) / n) * q1, a = i * GOLD + P.zz(-.25, .25), R = rand(a) * q, y = Math.max(.1, kuppe(q) - tief - P.zz(0, .45)), p = [Math.cos(a) * R, y, Math.sin(a) * R * .9], alt = z() < alteile;
    for (let n2 = 0; n2 < 3; n2++) { const da = a + P.zz(-1.3, 1.3); if (blatt(p, [Math.cos(da), P.zz(.05, .6) - q * q * .55, Math.sin(da)], g2, alt)) break; } } };
  lage(klein ? 50 : 285, .9, 0, klein ? 1.6 : 1, 0); lage(klein ? 26 : 140, .97, .9, klein ? 1.6 : 1, .1 + reif * .3); lage(klein ? 0 : 50, .95, 2.4, 1, .5);
  /* ---------- Blüten, Knospen, Schöpfe ---------- */
  const welk = c => misch(c, "#b39a76", weich(.15, .9, v)), kelch = (t, r, winkel, bogen) => t.kranz(schiebe(r, -.07 * v), { n: 8, l: .85, b: .26, ab: .16, winkel: winkel + v * .65, bogen: bogen + v * .5, form: "lanzett", farbe: ["#4a5a2c", "#4c4428", "#5a3a2c"], ader: "nein", flaum: .8, nu: klein ? 3 : 5, nv: 1, wirr: .1 });
  const bluete = offen => P.vorlage((t, r) => {
    t.koerper(schiebe(r, -.2), { profil: [[0, .09], [.08, .24], [.2, .3], [.24, .2]], farbe: ["#4a5028", "#4c4028"], seiten: 10, glieder: 4, flaum: .8 });
    if (!klein) t.haare({ n: 60, l: .16, r: .005, farbe: "#4a3428" }, 1, () => abgang(schiebe(r, t.zz(-.15, .05)), t.zz(0, 6.28), 1.3, .26));
    if (offen < .05) { kelch(t, r, .42, -.55); t.koerper(r, { profil: [[0, .24], [.3, .38], [.68, .28], [1.0, 0]], form: (u, a) => [1 + .08 * Math.cos(a * 8 + u * 4), 0], farbe: ["#7a7a44", "#e8e8d0", "#f8f8ee"], seiten: klein ? 8 : 16, glieder: 6 }); return; }
    if (!klein) kelch(t, schiebe(r, -.04), mi(.6, 1.45, offen), mi(-.3, .1, offen));
    for (let i = 0; i < 8; i++) t.blatt(abgang(schiebe(r, .03 + (i % 2) * .035), i * TAU / 8 + t.zz(-.07, .07), mi(.2, 1.2, offen) + t.zz(-.09, .09) + v * t.zz(0, .5), .16), { l: 1.55 * t.zz(.9, 1.07) * (1 - .2 * v), b: klein ? 1.15 : .92, form: x => Math.pow(x, .55) * Math.pow(1 - Math.pow(x, 4), .55) * 1.12, bogen: mi(-.7, -.22, offen) + v * .9, mulde: .2, welle: [.05, 2], dreh: v * t.zz(-1, 1), farbe: ["#dfe0b8", "#f4f4e6", "#fcfcf6", "#ffffff"].map(welk), unten: welk("#eeeee2"), ader: klein ? "nein" : "laengs", adern: 9, stark: .2, aderfarbe: welk("#d4d8cc"), glanz: .15, durch: .6, nu: klein ? 4 : 9, nv: klein ? 1 : 3, streu: .15 });
    const gelb = v > .5 ? "#a8813a" : "#f4c418";
    t.koerper(schiebe(r, .02), { profil: [[0, .34], [.18, .28], [.34, .15], [.4, 0]], farbe: v > .5 ? "#8c7438" : "#c2b83c", seiten: 12, glieder: 5 });
    if (offen > .4) { if (klein) t.kugel(schiebe(r, .3), .48, { hoch: .55, farbe: gelb, seiten: 8, glieder: 4 }); else t.faeden(schiebe(r, .08), { n: 40, l: .62, d: .012, von: .22, spreiz: mi(.5, 1.05, offen), ab: .24, bogen: -.2, farbe: "#e8d860", kopf: { r: .038, l: .1, farbe: gelb } }); }
    if (!klein) t.faeden(schiebe(r, .3), { n: 14, l: .26, d: .012, spreiz: .7, farbe: "#c8c860" });
  });
  /* Schopf: federige Griffel, erst zum Zopf gedreht, dann als Flaum gespreizt */
  const schopf = offen => P.vorlage((t, r) => {
    kelch(t, schiebe(r, -.05), 1.7, .2); t.koerper(schiebe(r, -.2), { profil: [[0, .09], [.1, .24], [.24, .28], [.36, 0]], farbe: ["#5a4c28", "#7a6438"], seiten: 9, glieder: 4, flaum: .8 });
    const n = klein ? 14 : 40; for (let i = 0; i < n; i++) { const q = Math.sqrt((i + .5) / n), e = abgang(schiebe(r, .2), i * GOLD, q * mi(.3, 1.55, offen) + t.zz(-.06, .06), q * .2), L = t.zz(2.1, 2.9), dreh = (1 - offen) * 1.2, S0 = Z.S(e);
      const P0 = [0, .25, .5, .75, 1].map(u => { const w = u * 5 + i * .3, ra = dreh * .09 * u + (1 - offen) * .02; let p = schiebe(e, L * u * (klein ? 1.1 : 1)).p; p = V.p(p, e.N, Math.cos(w * dreh) * ra - (offen * .35 * u * u)); p = V.p(p, S0, Math.sin(w * dreh) * ra); /* der junge Schopf ist gemeinsam um seine Achse gedreht, wie ein Zopf */
        const w2 = (1 - offen) * u * 4.5, ax = p[0] - r.p[0], az = p[2] - r.p[2]; if (w2) p = [r.p[0] + ax * Math.cos(w2) - az * Math.sin(w2), p[1], r.p[2] + ax * Math.sin(w2) + az * Math.cos(w2)]; return p; });
      t.stiel(P0, { r: u => (klein ? .06 : .016) * (1 - u * .7), farbe: ["#9a7c58", "#cfc6b4", "#efece4"], seiten: 3, glieder: klein ? 3 : 7, durch: .8 });
      const B = Z.bahn(P0), m = klein ? 7 : 22, hf = Z.F("#eeebe2"); for (let k = 0; k < m; k++) { const u = .16 + .82 * (k + .5) / m, o = B.bei(u), w = k * 2.4 + i, seite = V.p(V.p(V.m(o.N, Math.cos(w)), Z.S(o), Math.sin(w)), o.T, mi(2.2, .85, offen)), R2 = V.e(seite), l = t.zz(.25, .5) * mi(.32, 1, offen) * (klein ? 1.5 : 1), br = V.e(V.x(R2, o.T)), d = klein ? .06 : .013; t.netz(2, 2, (ii, jj) => V.p(V.p(o.p, R2, ii * l), br, (jj - .5) * d * (ii ? .35 : 1)), ii => ({ u: ii, v: 0, q: 0, c: hf }), [0, 1, 0], { glanz: .6, durch: .95, flaum: .6 }); } } });
  const T = [bluete(1), bluete(.9), bluete(.45), bluete(0)], SCH = reif > 0 ? [schopf(weich(.55, .85, s)), schopf(weich(.4, 1, s))] : null;
  stiele.forEach(({ B, i, wann }) => {
    P.stiel(B, { r: klein ? [.16, .13] : [.095, .075], farbe: ["#6a4430", "#76503a", "#6c6440"], flaum: .7, haare: klein ? null : { n: 16, l: .15, r: .004, farbe: "#d8d8cc" } });
    const E = B.bei(1), K0 = stengel(E.p, E.T, .5, { bieg: .45, zu: [0, 0, 1] }); P.stiel(K0, { r: klein ? [.13, .16] : [.075, .09], farbe: "#6c5c38", glieder: 3 }); const K = K0.bei(1), o = Z.rolle(K, z() * 6); if (!i) P.merke(schiebe(K, .4).p);
    const G = (klein ? 1.95 : 1.14) * (i ? P.zz(.84, 1) : 1.08) * W;
    if (s > .1) { P.setze(SCH[i % 2], o, G); return; } const auf = b * 1.75 - wann; P.setze(T[b < .03 || auf < .2 ? 3 : auf < .65 ? 2 : i % 2], o, G * (b < .03 || auf < .2 ? .85 : 1)); });
} });
