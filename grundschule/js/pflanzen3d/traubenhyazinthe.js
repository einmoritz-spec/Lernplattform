/* Traubenhyazinthe, Muscari armeniacum: dichte Traube aus kleinen, nickenden blauen Krügen mit weißem Zähnchensaum, oben kleine hellere unfruchtbare Blüten, schmale rinnige Blätter, die überhängen */
Pflanze3D.art("traubenhyazinthe", { h: 15, nah: 6.5, blatt: [2, 4, 0], blattnah: 9, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, misch, weich, GOLD } = Z, z = () => P.z();
  const krug = (hf, zu) => P.vorlage((t, r) => { t.koerper(r, { profil: [[0, .05], [.05, .15], [.2, .225], [.38, .235], [.53, .165], [.58, .115]], farbe: hf, seiten: 12, glieder: 10, glanz: .3, durch: .35, flaum: .25 });
    if (!zu) { t.koerper(schiebe(r, .57), { profil: [[0, .115], [.045, .125], [.07, .152]], form: (u, w) => [1 + .07 * Math.cos(w * 6) * u, .02 * Math.cos(w * 6) * u], farbe: ["#c9d3f2", "#f2f5fd"], innen: "#dfe6f8", seiten: 18, glieder: 3 }); t.koerper(schiebe(r, .56), { profil: [[0, .115], [.012, 0]], farbe: "#27306e", seiten: 8, glieder: 1, eckig: true }); } });
  const V = [krug(["#7f84cc", "#5058b8", "#5a66c8", "#6c7cd6"]), krug(["#787cc6", "#454aa8", "#4f58ba", "#606eca"]), krug(["#8f9fdc", "#7d92de", "#a2b6ee"], true), krug(["#8aa59a", "#6f93a4", "#7f9fb8"], true)];
  const S = [[0, 0, .3, 1], [1.7, .5, .3, .84], [-1.5, .4, 2.7, .74]].slice(0, klein ? 1 : 3);
  S.forEach(([x, y, a, h], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], H = 15.2 * h * mi(.45, 1, g), B = stengel([x, 0, y], [zu[0] * (i ? .2 : .04), 1, zu[2] * (i ? .2 : .04)], H, { bieg: .10, zu, wackel: .02, z }), di = klein ? 1.5 : 1;
    P.stiel(B, { r: [.17 * di, .09 * di], farbe: ["#a6b57e", "#6f9455", "#6b8268", "#59689a"], glanz: .3 });
    const n = Math.round((klein ? 24 : 60) * mi(.75, 1, h)), Tr = 4.6 * h * mi(.62, 1, b); if (!i) P.merke(B.bei(1 - Tr * .45 / H).p);
    for (let k = 0; k < n; k++) { const u = k / (n - 1), w = B.bei(1 - Tr * (1 - Math.pow(u, .92)) / H), steril = u > .84, auf = u < b * 1.15 - .12, gr = (steril ? mi(.72, .42, (u - .84) / .16) : mi(1.22, .84, u)) * (klein ? 1.5 : 1) * (auf ? 1 : mi(1, .66, u)), W = mi(2.55, steril ? .55 : 1.75, Math.pow(u, 1.5)), q = abgang(w, k * GOLD + a, W + P.zz(-.12, .12), .08 + mi(.24, .03, u) * (klein ? 1.3 : 1)), l = 0 * (klein ? 1.3 : 1);
      if (!klein && u < .8) P.stiel(Z.bahn([w.p, schiebe(q, .04).p]), { r: .025, farbe: "#5a68a8", seiten: 4, glieder: 3 }); P.setze(V[steril ? (b > .4 ? 2 : 3) : auf ? k % 3 ? 0 : 1 : 3], schiebe(q, l), gr); }
  });
  const m = klein ? 5 : 15; for (let i = 0; i < m; i++) { const [x, y] = S[i % S.length], c = ["#4f7d42", "#5a894a", "#467239"][i % 3]; P.blatt(abgang(ort([x, 0, y], [0, 1, 0], [0, 0, 1]), i * 2.4 + 1.2, P.zz(.12, .62), .2), { l: P.zz(9, 14) * mi(.6, 1, g), b: klein ? .8 : .62, form: u => (.6 + .4 * Math.min(1, u * 2)) * Math.pow(1 - Math.pow(u, 5), .7), bogen: P.zz(.3, 1.4), bogenab: 1.4, falte: .55, dreh: P.zz(-.4, .4), farbe: ["#b4c096", c, c], unten: "#79a065", ader: "laengs", adern: 5, stark: .2, glanz: .35, nu: 18, nv: 3 }); }
} });
