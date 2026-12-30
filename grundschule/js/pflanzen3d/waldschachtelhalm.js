/* Wald-Schachtelhalm, Equisetum sylvaticum: zierlicher Stockwerkbau, an jedem Knoten ein Quirl feiner, selbst wieder verzweigter Äste, die bogig überhängen. Knoten mit rotbrauner Scheide. Im Frühjahr Sprosse mit Sporenähre an der Spitze */
Pflanze3D.art("waldschachtelhalm", { h: 48, nah: 15, blick: [0, 32, 0], blatt: [0, 26, 0], blattnah: 9, bau(P, { g, b, s, monat, klein }) {
  const Z = Pflanze3D, { v: V, ort, stengel, abgang, schiebe, mi, hell, misch, weich, GOLD, TAU } = Z, z = () => P.z(), gelb = Math.max(monat >= 10 ? .7 : 0, weich(.1, .8, s)), K = klein ? 2.6 : 1;
  const gr = () => misch(["#6fa03c", "#7dae48", "#649438", "#88b552"][z() * 4 | 0], "#c2a552", gelb);
  /* feiner Ast als dünner Faden durch Punkte: drei Seiten genügen */
  const faden = (L, r, c) => { const n = L.length - 1, O = L.map((p, i) => ort(p, V.p(L[Math.min(n, i + 1)], L[Math.max(0, i - 1)], -1), [0, 1, .01])), S = O.map(Z.S), f = Z.F(c), t = z(); P.netz(n + 1, 4, (i, j) => { const a = j / 3 * TAU, q = r * (1 - .55 * i / n); return V.p(V.p(L[i], O[i].N, Math.cos(a) * q), S[i], Math.sin(a) * q); }, (i, j) => ({ u: j / 3, v: i, q: r * (1 - .55 * i / n), c: f }), [9, 1, .5], { zu: true, glanz: .2, durch: .55, ton: t, flatter: .35 }); };
  const bogen = (p, T, l, senk, n) => { const L = [p]; let q = p, d = T; for (let i = 0; i < n; i++) { d = V.e(V.p(d, [0, -1, 0], senk / n)); q = V.p(q, d, l / n); L.push(q); } return L; };
  const halm = (x, zz, H, w, a, fert) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], B = stengel([x, 0, zz], [zu[0] * w, 1, zu[2] * w], H, { bieg: .08, zu, nick: fert ? 0 : .5, ab: .82, wackel: .012, z }), sf = fert ? "#a9825c" : misch("#7fa24a", "#b89a58", gelb);
    P.stiel(B, { r: u => mi(.20, .05, Math.pow(u, 1.3)) * (klein ? 1.7 : 1), farbe: [misch(sf, "#7a4a30", .35), sf, sf], rillen: 12, seiten: 10, glieder: 30, glanz: .25 });
    const n = klein ? 7 : 11; for (let i = 0; i < n; i++) { const t = i / (n - 1), u = mi(.10, .97, Math.pow(t, .86)), o = B.bei(u), r0 = mi(.20, .05, Math.pow(u, 1.3)) * (klein ? 1.7 : 1);
      /* Scheide mit drei bis fünf breiten rotbraunen Zipfeln */
      P.koerper(schiebe(o, -.12), { profil: [[0, r0 * 1.05], [.45, r0 * 1.45], [1.15, r0 * 1.9 + .02]].map(([y, r]) => [y * mi(1, .45, t) * (fert ? 1.5 : 1), r]), form: (q, k) => [1, -.55 * mi(1, .45, t) * Math.max(0, q - .5) * 2 * Math.abs(Math.sin(k * 2))], farbe: [misch(sf, "#8f9a50", .5), "#94694a", "#7f5236"], seiten: 16, glieder: 5, glanz: .15, durch: .5 });
      if (t < .14 || (fert && t > .8)) continue;
      /* Quirl: unten lang und überhängend, oben kurz */
      const L = H * mi(.235, .055, Math.pow((t - .1) / .9, 1.25)) * mi(.25, 1, weich(0, 1, s > .02 ? 1 : b) * weich(.2, 1, g)) * (fert ? .38 : 1), m = klein ? 7 : Math.round(mi(13, 7, t)), a0 = P.zz(0, TAU);
      for (let k = 0; k < m; k++) { const w2 = a0 + k / m * TAU + P.zz(-.12, .12), l = L * P.zz(.85, 1.1), q = abgang(o, w2, P.zz(1.05, 1.25), r0), c = gr(), A = bogen(q.p, V.e(V.p(q.T, [0, .18, 0])), l, P.zz(.75, 1.1), klein ? 3 : 5); faden(A, .040 * K, c); if (klein && k % 2) continue;
        /* Ästchen zweiter Ordnung, ebenfalls hängend */
        const kn = klein ? 1 : Math.min(4, Math.round(l / 1.5)); for (let e = 1; e <= kn; e++) { const x0 = e / (kn + .7), idx = x0 * (A.length - 1), j = Math.min(A.length - 2, idx | 0), p = V.mi(A[j], A[j + 1], idx - j), T = V.e(V.p(A[j + 1], A[j], -1)), S = V.e(V.x(T, [0, 1, 0])); for (const se of [-1, 1]) faden(bogen(p, V.e(V.p(V.p(T, S, se * P.zz(.55, .8)), [0, P.zz(-.1, .15), 0])), l * mi(.46, .26, x0) * P.zz(.8, 1.15), .7, klein ? 2 : 3), .028 * K, c); } } }
    /* Sporenähre: eiförmig, aus sechseckigen Schildchen */
    if (fert) { const e = schiebe(B.bei(1), .1), G = klein ? 1.7 : 1; P.stiel([B.bei(1).p, schiebe(e, .8).p], { r: .10 * G, farbe: "#b99468", seiten: 7, glieder: 3 }); const q = schiebe(e, .8), N = klein ? 24 : 110; P.koerper(q, { profil: [[0, .1], [.2, .3], [1.1, .34], [2.0, .2], [2.3, .02]].map(x => x.map(y => y * G)), farbe: "#6a4a30", seiten: 10 }); for (let i = 0; i < N; i++) { const u = (i + .5) / N, y = .12 + 2.1 * u, r = .37 * Math.pow(Math.sin(Math.PI * mi(.14, .93, u)), .55), c = V.p(V.m(q.N, Math.cos(i * GOLD)), Z.S(q), Math.sin(i * GOLD)); P.kugel(ort(V.p(V.p(q.p, q.T, y * G), c, r * G), V.e(V.p(c, q.T, (u - .5) * .7))), (klein ? .16 : .088) * G, { hoch: .55, seiten: 6, glieder: 3, farbe: ["#8a6a44", i % 2 ? "#c4a472" : "#b3905f"], glanz: .1 }); } }
  };
  halm(0, 0, 47 * mi(.45, 1, g), .03, .5, 0); if (klein) return halm(3, -1, 34 * mi(.45, 1, g), .16, .2, monat <= 5);
  halm(-7.5, -3, 34 * mi(.45, 1, g), .12, 2.8, 0); halm(7.5, 2.5, 27 * mi(.6, 1, g), .06, .3, monat <= 5);
} });
