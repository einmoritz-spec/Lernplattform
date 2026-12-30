/* Stängelloses Leimkraut (Polster-Nelke), Silene acaulis: festes, flach gewölbtes Polster aus unzähligen kleinen Rosetten feiner Nadelblättchen, übersät mit fast sitzenden rosa Sternen aus fünf vorn leicht ausgerandeten Blütenblättern */
Pflanze3D.art("leimkraut", { h: 5, nah: 4.2, blatt: [2.5, 2.2, 4], blattnah: 4, bau(P, { b, v, s, g, sorte, klein }) {
  const Z = Pflanze3D, { v: V, ort, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD, TAU } = Z, z = () => P.z();
  const reif = weich(.1, .5, s); if (s > .1) b = v = 1;
  const W = mi(.6, 1, g), R0 = 6.6 * W, H = 3.4 * W * (klein ? 1.2 : 1), p1 = P.zz(0, 6), p2 = P.zz(0, 6);
  /* unregelmäßiger Rand und leicht bucklige Oberfläche; flaeche(q, a) → Ort mit T aus dem Polster */
  const rand = a => R0 * (1 + .13 * Math.sin(2 * a + p1) + .07 * Math.sin(5 * a + p2)), hoehe = (q, a) => H * Math.pow(Math.max(0, 1 - Math.pow(q, 2.6)), .55) * (1 + .10 * Math.sin(3 * a + p2 + q * 4) * q) + .06 * H * Math.sin(a * 7 + q * 11) * q;
  const Y0 = 1.1 * W, punkt = (q, a) => [Math.cos(a) * rand(a) * q, Math.max(0, hoehe(q, a)) + Y0, Math.sin(a) * rand(a) * q * .9];
  const flaeche = (q, a, hoch = 0) => { const p = punkt(q, a), u = V.p(punkt(Math.min(1, q + .03), a), punkt(Math.max(0, q - .03), a), -1), w = V.p(punkt(q, a + .08), punkt(q, a - .08), -1); let n = V.e(V.x(w, u)); if (n[1] < 0) n = V.m(n, -1); if (q < .04) n = [0, 1, 0]; if (q > .95) n = V.e([Math.cos(a), .25, Math.sin(a)]); return ort(V.p(p, n, hoch), n, [Math.cos(a * 3), .2, Math.sin(a * 5)]); };
  /* Polsterkörper: innen dunkles, altes Laub */
  { const NR = klein ? 5 : 9, NW = klein ? 17 : 41; P.netz(NR, NW, (i, j) => { const q = i / (NR - 1), a = j / (NW - 1) * TAU, p = punkt(q * (klein ? .76 : .93), a); return i === NR - 1 ? [p[0] * .45, .4, p[2] * .45] : i === NR - 2 ? [p[0] * .84, Y0 - .1, p[2] * .84] : [p[0], Math.max(Y0, p[1] - .34), p[2]]; }, (i, j) => ({ u: j / NW * 6, v: i / NR * 3, q: 0, c: Z.F(misch(i > 6 ? "#1f2a12" : "#3c5422", "#7a6a42", reif * .7)) }), [0, 1, 0], { zu: true, glanz: .02, durch: .1 }); }
  /* Rosetten aus Nadelblättchen */
  const GR = ["#3f6a28", "#4d7a2e", "#598834", "#38602a"].map(c => misch(c, "#9a8448", reif * .55));
  const rosette = (k, alt) => P.vorlage((t, r) => { const c = alt ? misch("#8a7040", "#a08a58", t.z()) : GR[k % 4];
    for (const [n, l, w, ho] of klein ? [[5, .95, .85, 0]] : [[7, .68, 1.15, 0], [5, .6, .5, .08]]) for (let i = 0; i < n; i++) t.blatt(abgang(schiebe(r, ho - .1), i * TAU / n + t.zz(-.3, .3) + ho * 9, w + t.zz(-.2, .2), .06), { l: l * t.zz(.85, 1.2), b: klein ? .42 : .15, form: "spitz", bogen: t.zz(-.5, .1), falte: .3, farbe: [dunkel(c, .25), c, hell(c, .18)], unten: hell(c, .1), ader: "nein", glanz: .45, durch: .35, nu: 3, nv: 1 }); });
  const RO = [rosette(0), rosette(1), rosette(2), rosette(3), rosette(0, 1)];
  const nr = klein ? 42 : 245; for (let i = 0; i < nr; i++) { const q = Math.sqrt((i + .5) / nr) * 1.0, a = i * GOLD + P.zz(-.15, .15), alt = q > .9 && z() < .2; P.setze(RO[alt ? 4 : i % 4], flaeche(Math.min(1, q), a, P.zz(-.06, .1)), (klein ? 2.1 : 1) * P.zz(.85, 1.15) * W); }
  /* die Flanke selbst ist ebenfalls bewachsen */
  const nf = klein ? 17 : 70; for (let i = 0; i < nf; i++) { const a = i * TAU / nf * 3 + P.zz(-.15, .15), p = punkt(P.zz(.9, .99), a), h = [.25, .55, .85][i % 3] + P.zz(-.15, .15); P.setze(RO[i % 4], ort([p[0], Math.max(.15, p[1] * h), p[2]], V.e([Math.cos(a), P.zz(-.2, .5), Math.sin(a)]), [0, 1, 0]), (klein ? 2.1 : 1.25) * P.zz(.85, 1.15) * W); }
  /* am Rand hängen ungleich lange Triebe über den Fels hinab */
  const ns = klein ? 11 : 58; for (let i = 0; i < ns; i++) { const a = i * TAU / ns + P.zz(-.12, .12), A = punkt(P.zz(.86, .96), a), aus = [Math.cos(a), 0, Math.sin(a) * .9], raus = P.zz(.3, 1.5) * W, ende = P.zz(.1, .9) * (i % 3 ? .6 : 1.2), quer = [-aus[2], 0, aus[0]], s0 = P.zz(-.5, .5);
    const B = Z.bahn([V.p(A, [0, -.3, 0]), V.p(V.p(A, aus, raus * .65), [0, -.45, 0]), V.p(V.p([A[0], mi(A[1], ende, .65), A[2]], aus, raus), quer, s0 * .5), V.p(V.p([A[0], ende, A[2]], aus, raus * P.zz(.95, 1.25)), quer, s0)]);
    if (!klein) P.stiel(B, { r: [.09, .04], farbe: ["#5a4426", "#5c6a2c"], seiten: 4, glieder: 5 });
    for (const u of klein ? [.6, 1] : [.25, .5, .74, 1]) { const o = B.bei(u), n = V.e(V.p(V.p(aus, o.T, u === 1 ? .9 : .2), [0, P.zz(.1, .6), 0])); P.setze(RO[z() < .08 ? 4 : (i + Math.round(u * 4)) % 4], ort(o.p, n, [0, 1, 0]), (klein ? 1.8 : mi(.95, .7, u)) * P.zz(.85, 1.15) * W); } }
  /* ---------- Blüten ---------- */
  const F = [["#f4b4dc", "#ea86c4", "#c4509a"], ["#f8c2de", "#ee94c0", "#c85a90"], ["#eeaae4", "#de76c8", "#b4449a"]][sorte % 3], welk = c => misch(c, "#a8886a", weich(.15, .9, v));
  /* ausgerandetes Blütenblatt: schmaler Nagel, breite Platte mit flacher Kerbe */
  const platte = [[0, .2], [.3, .3], [.5, .68], [.72, .96], [.9, .98], [1, .72], [1.02, .42], [.94, .16], [.9, 0]];
  const bluete = (offen) => P.vorlage((t, r) => {
    t.koerper(schiebe(r, -.42), { profil: [[0, .07], [.14, .14], [.4, .17], [.46, .12]], farbe: ["#6a6030", "#7c4a48", "#8e4858"], seiten: klein ? 5 : 8, glieder: 3 });
    if (offen < .05) { t.koerper(r, { profil: [[-.02, .14], [.14, .17], [.3, .11], [.38, 0]], form: (u, a) => [1 + .12 * Math.cos(a * 5 + u * 3), 0], farbe: [F[2], F[1], F[1]].map(welk), seiten: klein ? 6 : 10, glieder: 4 }); return; }
    for (let i = 0; i < 5; i++) t.blatt(abgang(schiebe(r, .03), i * TAU / 5 + t.zz(-.08, .08), mi(.3, 1.45, offen) + t.zz(-.08, .08), .09), { l: .52 * t.zz(.92, 1.08) * (1 - .25 * v), b: .5, umriss: klein ? null : platte, form: "breit", bogen: mi(-.5, .12, offen) + v * .9, mulde: .12, falte: .08, dreh: v * t.zz(-1, 1), nu: 6, farbe: [F[2], F[1], F[0], F[0]].map(welk), unten: welk(F[0]), ader: klein ? "nein" : "strich", adern: 7, stark: .25, aderfarbe: welk(F[2]), glanz: .15, durch: .65, nv: 1, streu: .25 });
    t.koerper(schiebe(r, -.02), { profil: [[0, .11], [.06, .09], [.07, 0]], farbe: welk("#a8407c"), seiten: 8, glieder: 2 });
    if (!klein && offen > .97 && v < .3) { t.faeden(schiebe(r, .03), { n: 4, l: .2, d: .011, spreiz: .6, farbe: "#f6d8ea", kopf: { r: .03, l: .08, farbe: "#f2ead0" } }); }
  });
  const T = [bluete(1), bluete(.95), bluete(.45), bluete(0)];
  /* Kapseln: ledrige, strohfarbene Röhrchen mit Zähnen */
  const kapsel = P.vorlage((t, r) => { t.stiel([schiebe(r, -.4).p, schiebe(r, 0).p], { r: .05, farbe: "#8a7040", seiten: 5, glieder: 2 }); t.koerper(r, { profil: [[-.02, .08], [.12, .2], [.45, .22], [.62, .15], [.74, .17]], form: (u, a) => [1 + (u > .85 ? .22 * Math.cos(a * 6) : 0), u > .9 ? .07 * Math.cos(a * 6) : 0], farbe: ["#8c6c3c", "#b8985c", "#cfb478", "#e2cc94"], innen: "#6a4c28", seiten: klein ? 7 : 12, glieder: 8, glanz: .4 }); });
  /* Blüten dicht an dicht, an einer Seite früher als an der anderen (wie in der Natur) */
  const n = klein ? 22 : 180, G = klein ? 2 : .75; let gemerkt = 0;
  /* unregelmäßig: in Gruppen dicht, dazwischen grüne Lücken */
  for (let i = 0; i < n; i++) { const q = klein ? Math.sqrt((i + .5) / n) * .93 : Math.max(.01, Math.min(.95, Math.sqrt((i + .5) / n) * .93 + P.zz(-.07, .07))), a = i * GOLD + 1.3 + P.zz(-.3, .3), x = Math.cos(a) * q, y = Math.sin(a) * q, fleck = Math.sin(x * 6.5 + p1) * Math.sin(y * 7.5 + p2) + .5 * Math.sin((x + y) * 11 + p2), wann = z() * .6 + .4 * (.5 - .5 * Math.cos(a - 1.2) * q), frei = z();
    if (!klein && (fleck + (frei - .5) * .9 < -.2 || frei < .08)) continue;
    const r = flaeche(q, a, (klein ? .9 : .55) * W), up = V.e(V.p(r.T, [0, 1, .15], .5)), o = ort(r.p, up, r.N);
    if (!gemerkt && q > .15 && Math.sin(a) > .5) { P.merke(o.p); gemerkt = 1; }
    if (s > .1) { if (frei < .6) P.setze(kapsel, o, G * P.zz(.85, 1.15) * W); continue; }
    const auf = b * 2 - wann; P.setze(T[b < .03 || auf < .15 ? 3 : auf < .6 ? 2 : i % 2], Z.rolle(o, z() * 6), G * P.zz(.88, 1.14) * W * (b < .03 || auf < .15 ? .9 : 1)); }
} });
