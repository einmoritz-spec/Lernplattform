/* Osterglocke, Narcissus pseudonarcissus: aufrechte blaugrüne Riemenblätter, je Schaft eine zur Seite blickende Blüte, sechs hellgelbe zugespitzte Blütenblätter und eine lange dottergelbe Trompete mit krausem Saum, am Knick das trockene Hochblatt */
Pflanze3D.art("osterglocke", { h: 32, nah: 11, blatt: [0, 10, 0], blattnah: 17, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, misch, weich } = Z, z = () => P.z(), F = klein ? 1.35 : 1;
  /* Gelb zeigt die Farbwolken des Schattierers als Flecken: die Maserung ab Punkt n strecken, dann bleibt das Blütenblatt rein */
  const ruhig = n => { for (let i = n; i < P.n; i++) { P.f[i * 16 + 6] *= .06; P.f[i * 16 + 7] *= .06; } };
  const bluete = (K, o, dr) => {
    P.koerper(schiebe(K, -.05), { profil: [[0, .15], [.2, .32], [.65, .38], [1.05, .28], [1.15, .24]].map(([x, r]) => [x * F * (1 + s * .7), r * F * (1 + s * 1.2)]), form: (u, w) => [1 + .06 * Math.cos(w * 3), 0], farbe: ["#7fa052", "#6a9444", "#86a850"], seiten: 14 }); if (s > .1) return;
    const alt = v > .6, M = schiebe(K, 1.08 * F), hg = alt ? ["#e0cf86", "#e8d794", "#dcc278"] : ["#fbe562", "#fdea74", "#fdee8c"];
    /* Röhre, außen grünlich */
    P.koerper(M, { profil: [[0, .24], [.5, .30], [1.0, .42], [1.35, .60]].map(([x, r]) => [x * F, r * F]), form: (u, w) => [1 + .05 * Math.cos(w * 6), 0], farbe: ["#a9b84a", "#d6cc46", "#efd440"], seiten: 18 });
    const Q = schiebe(M, 1.18 * F), L = 3.5 * F * mi(.75, 1, b), n0 = P.n;
    for (const e of [0, 1]) P.kranz(schiebe(Q, e * .05), { n: 3, l: L * P.zz(.95, 1.03), b: L * (e ? .60 : .68) * mi(.55, 1, o), ab: .38 * F, versatz: e * Math.PI / 3 + dr, winkel: mi(.10, 1.30, o) + v * .1, bogen: mi(-.25, e ? .12 : .02, o), form: u => .30 * (1 - u) + Math.pow(Math.sin(Math.PI * Math.pow(u, .88) * .985), .72) * .9, mulde: mi(.8, .16, o), welle: [.09, 1.3], farbe: hg, unten: [misch(hg[0], "#b9bf4c", .4), hg[1], hg[2]], ader: "laengs", adern: 11, stark: .16, aderfarbe: "#e6c83a", glanz: .3, durch: .9, nu: 16, nv: 6, wirr: .1, streu: .15, je: () => ({ dreh: P.zz(.1, .4) }) });
    ruhig(n0); if (o < .25) return; const n1 = P.n, T = mi(.5, 1, o) * F, f0 = alt ? "#c79a3e" : "#fbc62a", f1 = alt ? "#d8ab4c" : "#fdcf3c", ph = z() * 6, ph2 = z() * 6;
    /* Trompete: gerieft, vorn ausgestellt, Saum kraus und unregelmäßig gelappt */
    P.koerper(Q, { profil: [[-.05, .56], [.5, .74], [1.2, .82], [2.0, .92], [2.6, 1.12], [2.95, 1.46], [3.05, 1.68]].map(([x, r]) => [x * T, r * F * mi(.6, 1, o)]), form: (u, w) => { const e = weich(.62, 1, u); return [1 + .025 * Math.cos(w * 12) * (1 - e) + e * (.07 * Math.sin(w * 12 + ph) + .05 * Math.sin(w * 7 + ph2)), e * F * (.13 * Math.sin(w * 12 + ph + 1.4) + .12 * Math.sin(w * 6 + ph2) + .07 * Math.sin(w * 19))]; }, farbe: [hg[1], f0, f1, f1], innen: ["#c79a1c", "#eab424", f0, f1], ader: "nein", seiten: 84, glieder: 22, glanz: .25, durch: .7 }); ruhig(n1);
    for (let i = 0; i < 6; i++) { const q = abgang(Q, i * 1.047, .06, .16 * F); P.stiel(Z.bahn([q.p, schiebe(q, 1.2 * F).p]), { r: .035 * F, farbe: "#f1d74a", seiten: 5, glieder: 3 }); P.koerper(schiebe(q, 1.0 * F), { profil: [[0, .03], [.1, .09], [.6, .08], [.7, .01]].map(([x, r]) => [x * F, r * F]), farbe: "#e8b52a", seiten: 7, glieder: 5 }); }
    P.stiel(Z.bahn([Q.p, schiebe(Q, 1.1 * F).p, schiebe(Q, 2.15 * F).p]), { r: u => (.05 + .09 * Math.pow(u, 12)) * F, farbe: "#f0dc58", seiten: 8, stumpf: true });
  };
  const S = [[0, 0, .95, 1, 1], [2.2, -.6, .35, .86, .9], [-2, .4, 2.5, .8, .3]].slice(0, klein ? 1 : 3);
  S.forEach(([x, y, a, h, off], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], jung = !klein && i === 2, o = b * (jung ? .12 : off), H = 28.5 * h * mi(.4, 1, g), B = stengel([x, 0, y], [zu[0] * .06, 1, zu[2] * .06], H, { bieg: .10, zu, wackel: .012, z, nick: mi(.25, 1.42, weich(.05, .5, o)), ab: 1 - 2.6 / H });
    P.stiel(B, { r: [.32 * (klein ? 1.35 : 1), .20 * (klein ? 1.35 : 1)], farbe: ["#a8b98a", "#55835a", "#5f8f55"], ecken: 2, glanz: .3, glieder: 34 });
    const K = B.bei(1), q = B.bei(1 - 1.7 / H); if (!i) P.merke(schiebe(K, 2.6 * F).p);
    /* trockenhäutiges Hochblatt */
    P.blatt(ort(q.p, q.T, [0, 1, 0]), { l: 4 * h, b: .95, form: "lanzett", bogen: .5, falte: .8, welle: [.12, 3], farbe: ["#a9a366", "#c4a878", "#b08f62"], ader: "laengs", adern: 7, stark: .35, aderfarbe: "#8a6c46", glanz: .15, durch: .8, nv: 4 }); bluete(K, o, z() * 2);
  });
  const n = klein ? 5 : 13, c = ["#4a7a5c", "#558563", "#437254"]; for (let i = 0; i < n; i++) { const [x, y] = S[i % S.length]; P.blatt(abgang(ort([x, 0, y], [0, 1, 0], [0, 0, 1]), i * 2.4 + .3, P.zz(.08, .34), .35), { l: P.zz(19, 27) * mi(.42, 1, g), b: P.zz(1.05, 1.4) * (klein ? 1.4 : 1), form: u => (.7 + .3 * Math.min(1, u * 2)) * Math.pow(1 - Math.pow(u, 10), .5), bogen: P.zz(.1, .6), bogenab: 2, falte: .18, dreh: P.zz(-.5, .5), farbe: ["#b3c39a", c[i % 3], c[i % 3]], unten: "#6b947a", ader: "laengs", adern: 9, stark: .22, glanz: .25, flaum: .25, nu: 18, nv: 3 }); }
} });
