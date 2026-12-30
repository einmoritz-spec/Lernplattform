/* Gänseblümchen, Bellis perennis: Rosette aus Spatelblättern, blattlose behaarte Stiele, rund 50 schmale weiße Zungenblüten in zwei Reihen, außen oft rötlich */
Pflanze3D.art("gaensebluemchen", { h: 9, nah: 3.6, blatt: [0, 1, 0], blattnah: 5, bau(P, { b, auf, g, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, dunkel, GOLD } = Z, z = () => P.z(), fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]);
  /* Rosette: außen flach und groß, innen jung und steil */
  const n = 11; for (let i = 0; i < n; i++) { const u = i / n, L = mi(3.6, 1.9, u) * P.zz(.85, 1.12), c = ["#4c7f33", "#588c3b", "#446f30"][i % 3];
    P.blatt(abgang(schiebe(fuss, .05 + u * .15), i * GOLD, mi(1.32, .62, u) + P.zz(-.1, .1), .12), { l: L, b: L * .40, form: x => x < .42 ? .16 + .16 * x : .16 + .16 * .42 + .80 * Math.pow(Math.sin(Math.PI * Math.min(1, (x - .42) / .58 * .80 + .10)), .75) * (x > .985 ? .75 : 1), zahn: { n: 7, tief: .10, art: "kerbe", ab: .45 }, bogen: P.zz(.1, .5), falte: .10, mulde: -.10, welle: [.07, 2], farbe: [hell(c, .18), c, c], unten: hell(c, .22), adern: 4, stark: .5, aderfarbe: hell(c, .3), glanz: .42, flaum: .12, streu: .5, nv: 3, haare: { n: 10, l: .05, r: .0025, farbe: "#a9bd8c" } }); }
  /* Blüten */
  const m = klein ? 1 : 2 + (z() > .5); for (let k = 0; k < m; k++) {
    const H = (k ? P.zz(3.8, 5.6) : 7.6) * mi(.75, 1, g), a = k ? P.zz(0, 6.28) : P.zz(-.5, .5), w = k ? .42 : .10, off = b * auf * (k === 2 ? .55 : 1), B = stengel([Math.cos(a) * .12, .05, Math.sin(a) * .12], [Math.cos(a) * Math.sin(w), Math.cos(w), Math.sin(a) * Math.sin(w)], H, { bieg: P.zz(.05, .3), zu: [Math.cos(a) * .4, .2, .9], nick: .28, ab: .7, wackel: .04, z });
    P.stiel(B, { r: [.085, .07], farbe: ["#7f9a4d", "#86a357", "#7f9f52"], flaum: .35, haare: { n: 60, l: .05, r: .003, farbe: "#bccb9c", ab: 1.2 } });
    const K = B.bei(1); if (!k) P.merke(K.p); const G = klein ? 1.75 : 1.12, R = .36 * G * (k ? .92 : 1);
    /* Hülle: 13 stumpfe grüne Blättchen */
    P.koerper(schiebe(K, -.05), { profil: [[-.02, .07], [.06, R * .75], [.16, R * .98], [.2, R * .8]], farbe: "#6d8c42" });
    P.kranz(K, { n: 13, l: .40 * G, b: .17 * G, ab: R * .62, winkel: mi(.35, 1.32, off), bogen: -.15, form: "zunge", farbe: ["#5f7f3a", "#54752f"], rand: "#7d8f55", adern: 3, ader: "laengs", glanz: .2, flaum: .2, wirr: .1, nu: 5, nv: 1 });
    if (b > .02) { const L = 1.02 * G * mi(.55, 1, b) * (k ? .93 : 1), rot = .2 + z() * .5;
      for (const [r, N, d] of [[0, 27, 0], [1, 24, .12]]) P.kranz(schiebe(K, .19 + r * .02), { n: klein ? 17 : N, l: L * (1 - r * .06), b: klein ? .42 : .2, ab: R * .86, versatz: d, winkel: mi(.12, 1.47 - r * .10, off), wirr: .22, bogen: mi(-.25, .16, off), bogenab: 1, form: "zunge", mulde: .28, farbe: ["#e9eee0", "#fbfbf8", "#ffffff"], unten: x => Z.misch("#f3eef0", "#d9708f", (x > .55 ? (x - .55) * 2.2 : 0) * rot), ader: "laengs", adern: 3, stark: .22, aderfarbe: "#cfd4d6", glanz: .18, durch: .55, nu: 11, nv: 2, streu: .25 }); }
    if (off > .25) P.polster(schiebe(K, .15), { radius: R * mi(.7, 1, off), hoch: .52, n: 105, farbe: ["#d9c22c", "#f3c81f", "#f6bf17"], offen: .55, groesse: 1.05 });
  }
} });
