/* Hohler Lerchensporn, Corydalis cava: saftiger Stängel mit zwei blaugrünen, doppelt dreizähligen Blättern, dichte Traube aus waagerechten Blüten mit nach unten gebogenem Sporn und zwei Lippen, purpurn oder weiß, unter jeder ein ganzrandiges Tragblatt */
Pflanze3D.art("lerchensporn", { h: 24, nah: 8, blatt: [0, 9, 2], blattnah: 11, bau(P, { b, v, s, sorte, g, klein }) {
  if (v > 0 || s > 0) b = 1; /* nach der Blüte kommt keine Knospe zurück */
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, kippe, schwenke, mi, hell, misch, weich, GOLD } = Z, z = () => P.z(), G = klein ? 1.35 : 1, weiss = sorte % 3 === 2, gelbt = weich(.45, 1, s);
  const f = weiss ? ["#e6e2c4", "#f6f3e4", "#fffef8"] : ["#8a4a96", "#a865b0", "#cf9acb"], spitze = weiss ? "#efe9b8" : "#6a2f78";
  /* Blättchen: keilig, vorn in rundliche Lappen geteilt */
  const lapp = [[0, .05], [.25, .16], [.44, .50], [.62, .95], [.72, .98], [.75, .82], [.66, .50], [.64, .42], [.80, .52], [.93, .48], [1.0, .28], [1, 0]];
  const blatt = (o, L, c) => { c = misch(c, "#c4b85c", gelbt); const bl = (r, l, br = .8) => P.blatt(r, { l, b: l * br, umriss: lapp, bogen: P.zz(.15, .55), falte: .12, farbe: [hell(c, .14), c, c], unten: hell(c, .3), adern: 4, stark: .3, aderfarbe: hell(c, .3), glanz: .2, flaum: .15, durch: .6, nv: 2 });
    for (const [w, l] of [[0, 1], [.95, .85], [-.95, .85]]) { const q = schwenke(o, w + P.zz(-.1, .1)), A = stengel(q.p, q.T, L * .42 * l, { bieg: .1, zu: Z.v.m(q.N, -1) }); P.stiel(A, { r: klein ? .06 : .045, farbe: "#8a9a62", seiten: 5, glieder: 3 }); const e = A.bei(1), M = { p: e.p, T: e.T, N: ort(e.p, e.T, q.N).N }; bl(M, L * .62 * l); if (!klein) for (const x of [-1, 1]) bl(schwenke(schiebe(M, -.02), x * .95), L * .52 * l, .74); } };
  const tr = [[.2, 1, .05], [1.9, .80, .22]].slice(0, klein ? 1 : 2);
  for (const [k, [a, h, w]] of tr.entries()) {
    const zu = [Math.sin(a), 0, Math.cos(a)], H = 21.5 * h * mi(.5, 1, g), B = stengel([zu[0] * .5 * k, 0, zu[2] * .5 * k], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: k ? -.15 : .12, zu, nick: mi(.5, .05, b), ab: .8, wackel: .03, z });
    P.stiel(B, { r: [.20 * (klein ? 1.2 : 1), .11 * (klein ? 1.2 : 1)], farbe: ["#b08a86", "#96705e", "#8f8a5c"], glanz: .45, durch: .45, seiten: 10 });
    /* zwei Stängelblätter, dazu grundständiges Laub */
    for (const [u, w2, l] of [[.30, a + 1.9, 1], [.40, a - 1.3, .92], [.10, a + .3, .95], [.14, a + 3.4, .95], [.06, a - 1.9, .9]].slice(0, klein ? 3 : 5)) { const o = B.bei(u), x = Math.sin(w2), y = Math.cos(w2), A = stengel(o.p, [x * .8, .75, y * .8], 3.6 * l * h, { bieg: .55, zu: [x, -.5, y] }); P.stiel(A, { r: klein ? .09 : .07, farbe: ["#9c8468", "#8f9c62"], glanz: .35, seiten: 6 }); const e = A.bei(1), nei = .1 + .5 * y; blatt(ort(e.p, [x * Math.cos(nei), -Math.sin(nei), y * Math.cos(nei)], [0, 1, .5]), 5.0 * l * mi(.8, 1, h) * mi(.6, 1, g), ["#5d8c58", "#55834f", "#68965c"][(k + l * 10 | 0) % 3]); }
    const N = klein ? 9 : k ? 14 : 19; for (let i = 0; i < N; i++) { const u = mi(.60, .985, Math.pow(i / (N - 1), .9)), o = B.bei(u), a2 = i * GOLD + .4, reif = b * 1.5 - i / N * .5, auf = s > .1 ? 1 : weich(.05, .5, reif), gr = mi(1.18, .62, Math.pow(i / N, 2)) * mi(.45, 1, auf) * G;
      const q = abgang(o, a2, mi(.6, 1.32, auf), .08); if (i === (N / 2 | 0) && !k) P.merke(o.p);
      /* Tragblatt eiförmig, ganzrandig */
      P.blatt(abgang(schiebe(o, -.12), a2, 1.0, .08), { l: 1.4 * gr, b: .95 * gr, form: "ei", bogen: .2, farbe: weiss ? "#8fae72" : ["#8a9a6c", "#8c7f74"], ader: "laengs", adern: 5, stark: .3, flaum: .1, nu: 6, nv: 2 });
      const D = stengel(q.p, q.T, .55 * gr, { bieg: .15, zu: [0, -1, 0] }); P.stiel(D, { r: .045 * G, farbe: "#a08a78", seiten: 5, glieder: 3 }); const e = D.bei(1);
      if (s > .1) { if (i < N * .75) P.koerper(ort(e.p, Z.v.p(e.T, [0, -.9, 0])), { profil: [[0, .05], [.4, .19], [1.2, .20], [1.7, .06], [2.0, .02]].map(t => t.map(x => x * gr * .9)), form: (u2, t) => [1 - .35 * Math.abs(Math.sin(t)), 0], farbe: misch("#8ba05a", "#b7a868", gelbt), seiten: 8, glieder: 8 }); continue; }
      /* Blüte: Röhre mit Sporn, etwas seitlich neben der Achse; vorn Ober- und Unterlippe */
      const M = schwenke(ort(e.p, Z.v.p(q.T, [0, -.34, 0])), i % 2 ? .28 : -.28), c = v > .5 ? f.map(x => misch(x, "#a89080", .45)) : f, pt = (t, n) => schiebe(M, t * gr, n * gr).p;
      const R = P.stiel([pt(-.98, -.02), pt(-1.02, .20), pt(-.72, .36), pt(-.25, .30), pt(.30, .14), pt(.92, .04)], { r: t => gr * (t < .12 ? .06 + .5 * t : .13 + .16 * Math.sin(Math.PI * Math.min(1, (t - .1) * 1.05)) * .9 + .05 * weich(.8, 1, t)), farbe: [c[1], c[0], c[1], c[2]], seiten: 9, glieder: klein ? 7 : 13, durch: .55, glanz: .3 }).bei(1);
      if (auf < .25) { P.kugel(R, .16 * gr, { farbe: spitze, seiten: 7, glieder: 4 }); continue; }
      const E = ort(R.p, R.T), lippe = (r, l, br, bo) => P.blatt(r, { l: l * gr, b: br * gr, form: x => .42 + .58 * Math.sin(Math.min(1, x * 1.5) * Math.PI / 2) - (x > .72 ? 1.0 * Math.pow((x - .72) / .28, 2.6) : 0), bogen: bo, bogenab: 1, falte: .18, welle: [.08, 1.5], farbe: [c[1], c[2], hell(c[2], weiss ? .1 : .22)], unten: [c[1], c[2]], ader: "strich", adern: 6, stark: .2, aderfarbe: c[0], durch: .6, glanz: .22, nu: 8, nv: 3, streu: .2 });
      const auf2 = auf * 1.0; lippe(kippe(schiebe(E, -.10 * gr, .10 * gr), .28 * auf2), .80, .98, -.95 * auf2); { const u2 = kippe(schiebe(E, -.10 * gr, -.10 * gr), -.35 * auf2); lippe({ p: u2.p, T: u2.T, N: u2.N }, .84, 1.06, .95 * auf2); }
      if (!klein) P.koerper(schiebe(E, -.1 * gr), { profil: [[0, .10], [.2, .11], [.36, .07], [.42, .01]].map(t => t.map(x => x * gr)), farbe: [c[2], spitze], seiten: 7, glieder: 5 }); }
  }
} });
