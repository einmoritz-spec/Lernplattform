/* Krokus, Crocus: die Blüte wächst mit einer langen Röhre direkt aus dem Boden, sechs breite Blütenblätter als Kelch, orange zerschlitzte Narbe über drei gelben Staubblättern, schmale dunkle Blätter mit weißem Mittelstreifen */
Pflanze3D.art("krokus", { h: 11, nah: 6.5, blatt: [.5, 3, .5], blattnah: 7, bau(P, { g, b, v, s, auf, sorte, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, misch, weich } = Z, z = () => P.z(), F = klein ? 1.35 : 1, k = sorte % 4;
  /* Ansatz, Mitte, Spitze innen · außen · Röhre · Adern */
  const C = [[["#efeaf4", "#c5b3ea", "#b098e2", "#9c80d8"], ["#ebe4f3", "#cbbaec", "#b7a1e4", "#a187d8"], ["#f1edf0", "#e6def0"], "#7a58b8"], [["#efe9f0", "#fbfafc", "#ffffff"], ["#d9cfe6", "#f4f1f8", "#fdfcfe"], ["#f1edf0", "#ece6f0"], "#a692c6"], [["#f4c23a", "#fbc62c", "#fdce3a"], ["#f0bd3c", "#f9c22c", "#fccb38"], ["#f1e6c2", "#efca62"], "#d9921a"], [["#d3c6ea", "#9a7cd4", "#8362c6", "#7450ba"], ["#d6caeb", "#a084d4", "#8768c8", "#7450b8"], ["#e6deee", "#c9b9e0"], "#54349c"]][k];
  const S = [[0, 0, .2, 1, 1], [1.5, .7, .6, .82, .8], [-1.4, .5, 2.8, .72, .35]].slice(0, klein ? 1 : 3);
  S.forEach(([x, y, a, h, off], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], o = b * auf * mi(.35, 1, off), H = 5.4 * h * mi(.55, 1, g), B = stengel([x, 0, y], [zu[0] * (i ? .16 : .05), 1, zu[2] * (i ? .16 : .05)], H, { bieg: .14 + v * .6, zu: i ? zu : [.3, 0, 1], wackel: .015, z });
    if (s > .1) { if (!i) P.merke(B.bei(.5).p); return; } /* nach der Blüte bleiben nur die Blätter */
    P.stiel(B, { r: u => (.17 - .03 * Math.pow(u, 5)) * (klein ? 1.5 : 1), farbe: C[2], seiten: 10 });
    /* häutige Scheide am Grund */
    P.koerper(B.bei(0), { profil: [[0, .3], [1.2 * h, .27], [2.3 * h, .22]], form: (u, w) => [1, u > .8 ? .35 * Math.cos(w) : 0], farbe: ["#e8e4d2", "#dfe2c6", "#c6d09e"], seiten: 12 });
    const K = B.bei(1), L = 3.9 * F * h ** .4 * mi(.62, 1, b); if (!i) P.merke(schiebe(K, L * .45).p);
    /* zwei Kreise zu drei, die äußeren etwas länger. Offen: Becher, Spitzen leicht nach außen */
    for (const e of [1, 0]) P.kranz(schiebe(K, -.45 * F), { n: 3, l: (L + .45) * (e ? .94 : 1), b: L * (e ? .39 : .42) * mi(.72, 1, b), ab: .155 * F * (klein ? 1.2 : 1), versatz: e * Math.PI / 3 + Math.atan2(Z.S(K)[2], K.N[2]) + .42, winkel: mi(.18, .32, o), bogen: mi(-.32, e ? .42 : .58, o) + v * .15, bogenab: .55, mulde: mi(.75, .36, o), form: u => .22 + .78 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(u, 1.05) * .5 + .02) + 0), 1.5) * Math.pow(1 - Math.pow(u, 5.5), .62) - .22 * Math.pow(u, 4),
      farbe: v > .7 ? C[0].map(c => misch(c, "#cbb79a", .35)) : C[0], unten: C[1], ader: "strich", adern: 15, stark: k === 1 ? .16 : k === 2 ? .15 : .3, aderfarbe: C[3], glanz: .42, durch: .8, nu: 16, nv: 6, wirr: .1, streu: .2 });
    if (o < .12) return; const M = schiebe(K, .1);
    for (let j = 0; j < 3; j++) { const q = abgang(M, j * 2.094 + a + .5, .13, .12 * F); P.stiel(Z.bahn([q.p, schiebe(q, .7 * F).p]), { r: .035 * F, farbe: "#f2ead2", seiten: 5, glieder: 3 }); P.koerper(schiebe(q, .55 * F), { profil: [[0, .03], [.1, .09], [.9, .075], [1.05, .01]].map(([t, r]) => [t * F, r * F]), farbe: "#f0c23a", seiten: 8, glieder: 6, glanz: .1 }); }
    const G = P.stiel(Z.bahn([M.p, schiebe(M, 1.5 * F).p]), { r: .04 * F, farbe: ["#f4e6c8", "#f2a02c"], seiten: 6, glieder: 3 }).bei(1);
    for (let j = 0; j < 3; j++) P.blatt(Z.kippe(abgang(G, j * 2.094 + a, .38, .01), 0), { l: .75 * F, b: .32 * F, umriss: [[0, .2], [.4, .32], [.75, .75], [.98, 1], [.90, .8], [1.06, .66], [.93, .48], [1.08, .32], [.95, .16], [1.05, .02]], bogen: .3, mulde: 1.1, farbe: ["#f6b03c", "#f5a22c", "#f29422"], ader: "nein", glanz: .15, durch: .8, nv: 4 });
  });
  const n = klein ? 5 : 11; for (let i = 0; i < n; i++) { const [x, y] = S[i % S.length], a = i * 2.4 + .9; P.blatt(abgang(ort([x, 0, y], [0, 1, 0], [0, 0, 1]), a, P.zz(.14, .55), .22), { l: P.zz(5, 8) * mi(.55, 1, g), b: klein ? .5 : .32, form: u => Math.pow(1 - Math.pow(u, 5), .7), bogen: P.zz(.2, .9), bogenab: 1.5, falte: -.25, farbe: (u, q) => misch("#e3ead8", misch("#9db184", "#3f6b35", weich(0, .18, u)), weich(.10, .32, Math.abs(q) + Math.max(0, u - .85) * 3)), unten: "#6f9464", ader: "nein", glanz: .4, nu: 14, nv: 5 }); }
} });
