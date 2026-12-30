/* Strand-Grasnelke, Armeria maritima: dichtes Polster aus schmalen Grasblättern, blattlose Schäfte, kugelige Köpfe aus vielen rosa Blüten, darunter trockenhäutige braune Hülle, deren Scheide den Schaft hinabläuft */
Pflanze3D.art("grasnelke", { h: 18, nah: 4.6, blatt: [0, 2.5, 3], blattnah: 9, bau(P, { b, v, s, g, klein, sorte }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD } = Z, z = () => P.z(), fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]), G = klein ? 1.7 : 1;
  /* Polster: viele Triebe, daraus schmale, rinnige Blätter, außen liegend, einzelne alte braun */
  P.koerper(fuss, { profil: [[0, 1.0], [.4, 1.0], [1.2, .6], [1.6, 0]], farbe: ["#5a6238", "#4c6c38"], glanz: .05, seiten: 12 });
  const n = klein ? 34 : 270; for (let i = 0; i < n; i++) { const u = Math.pow((i + .5) / n, .62), a = i * GOLD + P.zz(-.3, .3), R = 1.7 * u, alt = u > .7 && z() < .14, c = alt ? "#a08a58" : ["#4c7440", "#5a8248", "#436a3c", "#648a50"][i % 4];
    P.blatt(abgang({ ...fuss, p: [Math.cos(a) * R, .05, Math.sin(a) * R] }, Math.atan2(Math.cos(a), Math.sin(a)) + P.zz(-.7, .7), mi(.12, 1.25, Math.pow(u, 1.3)) + P.zz(-.12, .15)), { l: mi(6.4, 5.2, u) * P.zz(.7, 1.12), b: (klein ? .42 : .21), form: "gras", bogen: P.zz(.2, .95), bogenab: 1.3, falte: .35, dreh: P.zz(-.6, .6), seit: P.zz(-.3, .3), farbe: [misch(c, "#a99a7a", .35), c, c, misch(c, "#9a7a52", .25)], unten: hell(c, .1), ader: "laengs", adern: 3, stark: .3, glanz: .3, nu: 6, nv: 1 }); }
  /* Einzelblüte: grünlich roter Kelch, fünf gerundete Blütenblätter, heller Grund, fünf Staubblätter */
  const F = [["#e6b4da", "#cf86c2"], ["#ecb9d0", "#db8eb0"], ["#dcb2e0", "#c088cb"]][sorte % 3], welk = weich(.45, 1, v + (s > .1 ? 1 : 0));
  const bluete = offen => P.vorlage((t, r) => { const f0 = misch(F[0], "#d8c3b4", welk), f1 = misch(F[1], "#b79a86", welk);
    t.koerper(r, { profil: [[-.12, .02], [.08, .07], [.34, .085], [.42, .11]], farbe: ["#a8766a", "#b89a8a", "#d9c4bd"], seiten: 6, glieder: 3 });
    t.kranz(schiebe(r, .30), { n: 5, l: .50, b: .40, ab: .035, winkel: mi(.22, .98, offen), bogen: mi(-.35, .28, offen), form: x => Math.pow(x, .62) * Math.pow(1 - Math.pow(x, 6), .45) * 1.08, farbe: ["#f3e3ea", hell(f0, .12), f0, f1], unten: hell(f0, .12), ader: "strich", adern: 7, stark: .22, aderfarbe: dunkel(f1, .06), mulde: .22, durch: .75, glanz: .15, nu: 5, nv: 1, wirr: .12, streu: .3 });
    if (!klein && offen > .6 && welk < .5) t.faeden(schiebe(r, .32), { n: 3, l: .24, d: .008, von: .2, spreiz: .5, farbe: "#f4e9ee", kopf: { r: .017, l: .055, farbe: "#e9dfb8" } }); });
  const T = [bluete(1), bluete(.75), bluete(.25)];
  const m = klein ? 3 : 7; for (let k = 0; k < m; k++) {
    const a = k ? k * GOLD + .6 : .3, w = k ? P.zz(.16, .36) : .04, zu = [Math.cos(a), 0, Math.sin(a)], jung = !klein && k === 5 && s < .1, H = (k ? P.zz(10.5, 14.8) : 16.4) * mi(.5, 1, g) * (jung ? .72 : 1);
    const B = stengel([zu[0] * .8, .2, zu[2] * .8], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: P.zz(-.25, .12), zu, wackel: .025, z }), K = B.bei(1); if (!k) P.merke(schiebe(K, .35).p);
    P.stiel(B, { r: klein ? .11 : [.085, .07], farbe: ["#6a8a4c", "#7f9358", "#8f8a5a"], flaum: .2, glanz: .25 });
    /* Scheide am Schaft und Hüllblätter: trocken, braun, durchscheinend */
    P.stiel(B, { r: u => .088 + .035 * weich(1 - 1.6 / H, 1, u), von: 1 - 1.3 / H, bis: 1, farbe: ["#9c8260", "#a08a6c"], glieder: 5 });
    const o = jung ? .1 : b * (1 - .15 * (k % 3)), R = (.50 + .12 * o) * G * (jung ? .7 : 1);
    P.kranz(schiebe(K, -.02), { n: 9, l: .95 * G * (jung ? .9 : 1), b: .46 * G, ab: .08, winkel: mi(.55, 1.35, o), bogen: mi(-.9, -.35, o), form: "ei", farbe: ["#80583c", "#ad8a68", "#d3bd9c"], ader: "laengs", adern: 4, stark: .3, durch: .8, glanz: .3, mulde: .4, wirr: .2, nu: 6, nv: 1 });
    P.koerper(K, { profil: [[-.02, .05], [R * .35, R * .62], [R * .95, R * .6], [R * 1.3, 0]], farbe: "#a87f7a", seiten: 10, glieder: 5 });
    const N = klein ? 13 : jung ? 14 : 36; for (let i = 0; i < N; i++) { const q = (i + .5) / N, wi = Math.acos(1 - q * 1.42), r = abgang(schiebe(K, R * .62), i * GOLD, wi, R * .42 * Math.sin(Math.min(wi, 1.57))), auf = o < .3 ? 2 : o < .75 && q < .5 ? 2 : (i * 7) % 5 === 0 ? 1 : 0; P.setze(T[auf], Z.rolle(schiebe(r, R * .1), i), G * P.zz(.92, 1.1) * mi(.5, 1, o)); }
  }
} });
