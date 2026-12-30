/* Märzenbecher, Leucojum vernum: breite glänzend grüne Riemenblätter, je Schaft eine breite weiße Glocke aus sechs gleich langen Blütenblättern, jede Spitze mit gelbgrünem Fleck */
Pflanze3D.art("maerzenbecher", { h: 20, nah: 6, blatt: [0, 6, 0], blattnah: 14, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, misch, weich } = Z, z = () => P.z(), F = klein ? 1.6 : 1;
  const blatt = (x, y, a, w, L, c, bo) => P.blatt(abgang(ort([x, 0, y], [0, 1, 0], [0, 0, 1]), a, w, .2), { l: L * mi(.45, 1, g), b: P.zz(1.05, 1.35) * (klein ? 1.3 : 1), form: u => (.55 + .45 * Math.min(1, u * 2.2)) * Math.pow(1 - Math.pow(u, 6), .55), bogen: bo, bogenab: 1.8, falte: .28, mulde: .10, dreh: P.zz(-.25, .25), farbe: ["#b9c795", c, Z.dunkel(c, .08), c], unten: "#6d9455", ader: "laengs", adern: 9, stark: .22, glanz: .5, nu: 18, nv: 4 });
  /* breit eiförmig mit kleiner abgesetzter, verdickter Spitze */
  const form = u => Math.max(.22 + .78 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(u, .95) * .80)), .95) - (.78 * Math.pow(Math.sin(Math.PI * .80), .95) + .06) * weich(.55, .93, u), 0) * Math.pow(1 - Math.pow(u, 14), .5);
  const bluete = (K, o) => {
    P.koerper(schiebe(K, -.04), { profil: [[0, .09], [.1, .2], [.36, .27], [.6, .24], [.7, .16]].map(([x, r]) => [x * F * (1 + s * .8), r * F * (1 + s * 1.6)]), farbe: ["#7ba04a", "#5f8e3c", "#76a048"], seiten: 16, glanz: .4 }); if (s > .1) return;
    const M = schiebe(K, .58 * F), alt = v > .5, w0 = alt ? "#efe6cc" : "#fafbf8";
    for (const k of [0, 1]) P.kranz(M, { n: 3, l: 2.2 * F * mi(.7, 1, b), b: (k ? 1.72 : 1.5) * F * mi(.6, 1, o), ab: (k ? .10 : .17) * F, versatz: k * Math.PI / 3 + .25, winkel: mi(.32, k ? .98 : 1.04, o), bogen: mi(-.5, -.92, o), bogenab: .75, mulde: mi(.7, .32, o), welle: [.03, 2],
      form, nu: 22, farbe: (x, y) => misch(misch("#e9efd6", w0, weich(0, .2, x)), "#b3b81e", weich(.115, .06, Math.hypot(x - .895, y * .13))), ader: "laengs", adern: 11, stark: .2, aderfarbe: "#cdd5d2", glanz: .3, durch: .55, nv: 7, wirr: .06, streu: .1 });
    if (o > .3) for (let i = 0; i < 6; i++) { const q = abgang(M, i * 1.047 + .25, .3, .16 * F), l = .55 * F; P.stiel(Z.bahn([q.p, schiebe(q, l).p]), { r: .025 * F, farbe: "#f3f0dc", seiten: 5, glieder: 3 }); P.koerper(schiebe(q, l * .9), { profil: [[0, .02], [.05, .065], [.38, .06], [.46, .01]].map(([x, r]) => [x * F, r * F]), farbe: "#e0912a", seiten: 7, glieder: 5 }); }
    if (o > .3) P.stiel(Z.bahn([M.p, schiebe(M, .6 * F).p, schiebe(M, 1.25 * F).p]), { r: u => (.03 + .05 * Math.pow(u, 3)) * F, farbe: ["#f2f3e2", "#c9d58a", "#8fae3e"], seiten: 7, stumpf: true });
  };
  const S = [[0, 0, .1, 1, 1], [1.2, .6, .7, .82, .85], [-1.2, .2, 2.6, .72, .5]].slice(0, klein ? 1 : 3);
  S.forEach(([x, y, a, h, off], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], H = 19.5 * h * mi(.4, 1, g), B = stengel([x, 0, y], [zu[0] * .08, 1, zu[2] * .08], H, { bieg: .34, zu, wackel: .015, z }), di = klein ? 1.6 : 1;
    P.stiel(B, { r: [.21 * di, .145 * di], farbe: ["#b4c48a", "#5f9040", "#74a24a"], ecken: 2, glanz: .4, stumpf: true });
    const e = B.bei(1), w = Math.acos(e.T[1]);
    P.blatt(ort(schiebe(e, -.15).p, e.T, [0, 1, 0]), { l: 3.6 * h, b: .8 * F, form: u => .5 * (1 - u) + Math.pow(Math.sin(Math.PI * Math.min(1, u)), .8) * .7, bogen: 1.25, falte: .9, farbe: (t, q) => misch("#75a34a", "#dfe7c0", weich(.55, .95, Math.abs(q))), ader: "nein", glanz: .35, nv: 4 });
    const A = stengel(schiebe(e, -.1).p, e.T, 2.7 * h, { zu, nick: 2.95 - w, ab: .1 }); P.stiel(A, { r: .07 * di, farbe: "#7fa84c", seiten: 7, glieder: 14 });
    const K = A.bei(1); if (!i) P.merke(schiebe(K, 1.1).p); bluete(K, b * off);
  });
  const c = ["#3f7a35", "#4b863c", "#457f38"]; for (let i = 0; i < (klein ? 4 : 9); i++) blatt([0, 1.2, -1.2][i % 3] * .8, [0, .6, .2][i % 3], i * 2.4 + .8, P.zz(.12, .5), P.zz(12, 16.5), c[i % 3], P.zz(.35, 1.5));
} });
