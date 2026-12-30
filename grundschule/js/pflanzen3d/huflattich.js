/* Huflattich, Tussilago farfara: blüht vor den Blättern. Büschel dicker, filziger Schäfte mit rötlichen Schuppen, je ein Körbchen aus sehr vielen fadendünnen Strahlen, später weiße Pusteblume */
Pflanze3D.art("huflattich", { h: 13, nah: 4.6, blatt: [0, 6, 0], blattnah: 7, bau(P, { b, auf, v, s, g, klein }) {
  if (v > 0 || s > 0) b = 1; /* nach der Blüte kommt keine Knospe zurück */
  const Z = Pflanze3D, { ort, stengel, bahn, abgang, schiebe, mi, hell, misch, weich, GOLD } = Z, z = () => P.z(), G = klein ? 1.35 : 1;
  const kopf = [[0, 1, .03], [1.5, .78, .26], [-1.35, .85, .24], [.5, .58, .30], [2.7, .92, .18], [-2.4, .62, .3]].slice(0, klein ? 2 : 6);
  for (const [k, [a, h, w]] of kopf.entries()) {
    const zu = [Math.sin(a), 0, Math.cos(a)], frucht = s > .1, knosp = (k === 3 || k === 5) && s < .1, o = knosp ? 0 : b * auf * (1 - weich(.6, 1, v)), H = 11.4 * h * mi(.55, 1, g) * (frucht ? 1.35 : 1), nick = frucht ? 0 : o < .15 && (knosp || v > .5) ? 1.5 : .32;
    const B = stengel([zu[0] * .5 * !!k, 0, zu[2] * .5 * !!k], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: k ? -.1 : .1, zu: k ? zu : [.5, 0, .8], nick, ab: .78, wackel: .05, z });
    P.stiel(B, { r: [.25 * G, .19 * G], farbe: ["#9a6f5e", "#a3806a", "#94945e"], flaum: .5, seiten: 10, glieder: 18, haare: { n: 14, l: .13, r: .004, farbe: "#e6e4d4", ab: 1.2 } });
    /* Schuppenblätter liegen dem Schaft an */
    const nS = klein ? 6 : 13; for (let i = 0; i < nS; i++) { const u = mi(.05, .93, i / (nS - 1)), q = B.bei(u), f = i % 3 ? "#8f5f55" : "#8a8a58"; P.blatt(abgang(q, i * GOLD + k, .10 + .14 * u, .20 * G), { l: P.zz(1.15, 1.6) * G, b: .52 * G, form: x => Math.pow(1 - Math.pow(x, 2.2), .8), bogen: P.zz(-.25, .15), mulde: .65, farbe: [f, misch(f, "#8b9660", .35), "#7a4a46"], ader: "laengs", adern: 4, stark: .3, flaum: .35, glanz: .15, nu: 6, nv: 2 }); }
    const K = B.bei(1), R = .46 * G; if (!k) P.merke(K.p);
    /* Hülle: eine Reihe schmaler Blättchen */
    if (b < .04 && !frucht) { P.koerper(schiebe(K, -.08), { profil: [[0, .17], [.18, .40], [.55, .47], [.95, .30], [1.12, .02]].map(q => q.map(x => x * G)), farbe: ["#8a8a55", "#8f7a58"], seiten: 14 }); P.kranz(K, { n: klein ? 8 : 14, l: 1.12 * G, b: .26 * G, ab: .40 * G, winkel: .12, bogen: -.62, bogenab: 1.3, mulde: .3, form: "zunge", farbe: ["#8b8b55", "#93705a", "#80504a"], ader: "laengs", adern: 3, wirr: .06, flaum: .4, nu: 7, nv: 1 }); continue; }
    P.koerper(schiebe(K, -.08), { profil: [[0, .16], [.12, R * .85], [.6 * G, R * 1.02], [.66 * G, R * .6], [.68 * G, 0]], farbe: frucht ? "#cfc9a6" : "#8a8a55" });
    P.kranz(K, { n: klein ? 10 : 20, l: (frucht ? .95 : mi(1.12, .60, o)) * G, b: .19 * G, ab: R * .85, winkel: frucht ? 2.3 : mi(-.05, .12, o), bogen: mi(-.7, -.05, o), form: "linear", farbe: ["#7f8650", "#8c7a58", "#7d5048"], ader: "laengs", adern: 3, wirr: .1, flaum: .35, nu: 5, nv: 1 });
    if (frucht) { const C = schiebe(K, .45), N = klein ? 18 : 64, t = P.vorlage((t, r) => { t.stiel([[0, 0, 0], [0, .15, 0], [0, .34, 0]], { r: .028, farbe: "#a67c4a", seiten: 4, glieder: 2 }); for (let i = 0; i < (klein ? 4 : 13); i++) { const q = abgang({ p: [0, .34, 0], T: [0, 1, 0], N: [0, 0, 1] }, i * GOLD, .12 + (i % 5) * .11); t.stiel([q.p, Z.v.p(q.p, q.T, .6), Z.v.p(Z.v.p(q.p, q.T, 1.2), q.N, -.08)], { r: klein ? .016 : .007, farbe: "#ffffff", seiten: 3, glieder: 2, durch: 1, flaum: .3 }); } });
      for (let i = 0; i < N; i++) { const c = 1 - 1.35 * (i + .5) / N, w2 = Math.acos(c); P.setze(t, abgang(C, i * GOLD, w2, .2 * Math.sin(w2)), P.zz(.9, 1.05) * (klein ? 1.25 : 1)); } continue; }
    if (b < .04 || knosp && k === 5) continue;
    /* Strahlen: fadendünn, in vielen Reihen */
    const N = klein ? 46 : knosp ? 40 : 170, gelb = v > .5 ? ["#d9a01a", "#e0b02a"] : ["#eec010", "#fcdc1a", "#ffe634"];
    for (let i = 0; i < N; i++) { const q = i / N, L = mi(1.0, 1.32, q) * P.zz(.88, 1.08) * G * mi(.7, 1, b); P.blatt(abgang(schiebe(K, .56 * G), i * GOLD, mi(.05 + q * .12, mi(1.12, 1.56, q), o) + P.zz(-.07, .07), R * mi(.74, .98, q)), { l: L, b: (klein ? .17 : .078) * G, form: "zunge", bogen: mi(-.2, .12, q * o), bogenab: 1, mulde: .4, farbe: gelb, unten: "#eebc1c", ader: "nein", glanz: .15, durch: .6, nu: 4, nv: 1, streu: .4 }); }
    if (o > .2) { P.polster(schiebe(K, .5 * G), { radius: R * .86, hoch: .42, n: 42, farbe: ["#e09a12", "#eeae14", "#f2bb1a"], grund: "#c88a12", offen: .7, groesse: 1.08, hoehe: 1.5 }); }
  }
  /* zur Fruchtzeit schieben sich die ersten hufförmigen Blätter aus dem Boden */
  if (s > .2) for (let i = 0; i < 3; i++) { const a = [1.1, -1.0, .1][i], W = weich(.2, 1, s) * [1, .8, .6][i], x = Math.sin(a), y = Math.cos(a), weit = 3.6 * W + .6, B = bahn([[x * .4, 0, y * .4], [x * weit * .55, 1.6 * W, y * weit * .55], [x * weit, 2.6 * W, y * weit]]);
    P.stiel(B, { r: .13, farbe: ["#8f5a52", "#9aa070"], flaum: .4 }); P.scheibe(ort(B.bei(1).p, [x, .1 - y * .5, y]), { radius: 2.9 * W, umriss: w => { const t = Math.abs(w) / Math.PI; return (t > .86 ? mi(.82, .12, weich(.86, 1, t)) : 1 - .18 * t) * (1 + .055 * Math.cos(w * 9) + .02 * Math.cos(w * 27)); }, schuessel: .12, bogen: .15, welle: [.03, 5], farbe: ["#8aa56a", "#5f8a45", "#588240"], unten: "#c5cdb4", adern: 9, stark: .5, glanz: .2, flaum: .35, nw: 72 }); }
} });
