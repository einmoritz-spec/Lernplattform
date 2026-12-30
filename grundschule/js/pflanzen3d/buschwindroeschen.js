/* Buschwindröschen, Anemone nemorosa: dünner Stängel, in gut halber Höhe ein Quirl aus drei gestielten, handförmig geteilten Blättern, darüber eine einzelne weiße Blüte aus sechs bis acht Blättern, außen rosa, bei Nacht und Regen nickend geschlossen */
Pflanze3D.art("buschwindroeschen", { h: 16, nah: 5.6, blatt: [0, 9, 2], blattnah: 9, bau(P, { b, auf, v, s, g, klein }) {
  if (v > 0 || s > 0) b = 1; /* nach der Blüte kommt keine Knospe zurück */
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich, GOLD } = Z, z = () => P.z(), G = klein ? 1.5 : 1;
  /* Abschnitt: keilförmig, vorn grob eingeschnitten */
  const rand = () => { const e = () => P.zz(-.05, .05); return [[0, .05], [.22, .20], [.42, .48 + e()], [.60, .92 + e()], [.62, .74], [.56, .52], [.74, .66 + e()], [.84, .66], [.77, .36], [.90, .30], [1, 0]]; };
  const blatt = (o, L, c) => { const n = klein ? 3 : 5; for (let i = 0; i < n; i++) { const q = i - (n - 1) / 2, l = L * (1 - Math.abs(q) * (klein ? .12 : .13)) * P.zz(.94, 1.06); P.blatt(Z.schwenke(o, q * (klein ? .85 : .58)), { l, b: l * (klein ? .56 : .44), umriss: rand(), bogen: P.zz(.45, .85), bogenab: 1.1, falte: .20, farbe: [hell(c, .18), c, c], unten: hell(c, .26), adern: 5, stark: .5, aderfarbe: hell(c, .35), glanz: .3, flaum: .12, durch: .6, nv: 3 }); } };
  const quirl = (o, L, a0, W, c) => { for (let i = 0; i < 3; i++) { const q = abgang(o, a0 + i * 2.094 + P.zz(-.15, .15), 1.02 * W + .1, .04), A = stengel(q.p, q.T, L * .42, { bieg: .22, zu: Z.v.m(q.N, -1) }); P.stiel(A, { r: klein ? .07 : .05, farbe: ["#8a7a50", "#7a9450"], flaum: .2, seiten: 6 }); const e = A.bei(1); blatt(ort(e.p, Z.v.p(e.T, [0, -.12, 0]), Z.v.p([0, 1, 0], [0, 0, 1], .35)), L, ["#447030", "#4d7c35", "#3e692d"][i]); } };
  const tr = [[.15, 1, .05], [1.7, .80, .24], [-1.75, .64, .32]].slice(0, klein ? 2 : 3);
  for (const [k, [a, h, w]] of tr.entries()) {
    const zu = [Math.sin(a), 0, Math.cos(a)], H = 9.0 * h * mi(.5, 1, g), B = stengel([zu[0] * .6 * !!k, 0, zu[2] * .6 * !!k], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: -.12, zu, wackel: .05, z });
    P.stiel(B, { r: klein ? .11 : [.10, .085], farbe: ["#a8957c", "#80604a", "#7c7448"], flaum: .15 }); const Q = B.bei(1); quirl(Q, 4.3 * mi(.8, 1, h) * mi(.55, 1, g), a + .5, mi(.6, 1, g), 0);
    if (k === 2) continue; /* ein Trieb ohne Blüte */
    const o = b * auf * (k ? .85 : 1), fr = s > .1 || v > .8, zu2 = Z.v.e([k ? .8 : .35, 0, .9]), D = stengel(Q.p, Q.T, mi(3.2, 5.4, b) * mi(.7, 1, h) * G ** .3, { bieg: -.05, zu: zu2, nick: fr ? 1.2 : mi(2.1, k ? .75 : .50, weich(0, .6, o)), ab: .55, wackel: .03, z });
    P.stiel(D, { r: klein ? .09 : [.065, .055], farbe: ["#7f6448", "#877050", "#948658"], flaum: .25, haare: { n: 8, l: .06, r: .003, farbe: "#ded8c6" }, glieder: 24 });
    const K = D.bei(1); if (!k) P.merke(K.p);
    if (fr) { for (let i = 0; i < 16; i++) P.koerper(abgang(K, i * GOLD, Math.sqrt((i + .5) / 16) * 1.5, .12), { profil: [[0, .05], [.16, .10], [.36, .07], [.5, .01]].map(q => q.map(x => x * G)), farbe: ["#7f9a48", "#93a85a"], seiten: 6, flaum: .3 }); continue; }
    const N = k ? 7 : 6, L = 2.05 * G * mi(.55, 1, b) * (k ? .9 : 1); for (let i = 0; i < N; i++) P.blatt(abgang(schiebe(K, .02 + (i % 2) * .03), i * 6.283 / N + .3, mi(.20, i % 2 ? 1.30 : 1.44, o) + P.zz(-.09, .09) + v * .2, .10 * G), { l: L * P.zz(.93, 1.05), b: L * .50, form: x => .20 * (1 - x) + Math.pow(Math.sin(Math.PI * Math.pow(x, 1.25)), .62) * .98, bogen: mi(-.55, .02, o) + P.zz(-.12, .12), bogenab: 1, mulde: mi(.55, .20, o), welle: [.03, 2], farbe: v > .5 ? ["#e8e2d2", "#efeae6"] : ["#eef0dc", "#fbfbf8", "#ffffff"], unten: x => misch("#e2b9cc", "#f8f0f3", .25 + x * .7), ader: "strich", adern: 10, stark: .22, aderfarbe: "#c9ccd2", glanz: .2, durch: .55, nu: 13, nv: 5, streu: .2 });
    if (o > .25) { P.kugel(schiebe(K, .14 * G), .17 * G, { farbe: "#a3b83c" }); if (!klein) for (let i = 0; i < 18; i++) P.koerper(abgang(schiebe(K, .12), i * GOLD, Math.sqrt((i + .5) / 18) * 1.3, .13), { profil: [[0, .035], [.08, .045], [.17, .008]], farbe: ["#93ae34", "#c3cf5a"], seiten: 5, glieder: 3, eckig: true });
      P.faeden(schiebe(K, .02), { n: klein ? 12 : 48, l: .62 * G, d: klein ? .04 : .013, spreiz: 1.18, von: .35, ab: .14 * G, bogen: -.2, farbe: ["#e9ecc8", "#f3f0c4"], kopf: { r: .043 * G, l: .13 * G, farbe: "#efc21c" }, wirr: .35 }); }
  }
} });
