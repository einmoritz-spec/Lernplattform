/* Winterling, Eranthis hyemalis: kurzer kahler Stängel, dicht unter der Blüte ein Kragen aus drei tief zerteilten grünen Blättern, darauf eine sechsblättrige gelbe Schale mit vielen Staubblättern */
Pflanze3D.art("winterling", { h: 9, nah: 5.4, blatt: [0, 6.4, 1], blattnah: 5, bau(P, { b, auf, v, s, g, klein }) {
  if (v > 0 || s > 0) b = 1; /* nach der Blüte kommt keine Knospe zurück */
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich } = Z, z = () => P.z(), G = klein ? 1.35 : 1;
  const finger = [[0, .30], [.30, .46], [.58, .78], [.74, .96], [.82, .84], [.78, .56], [.92, .48], [.985, .26], [1, 0]];
  const m = klein ? 2 : 3; for (let k = 0; k < m; k++) {
    const a = k ? k * 2.3 - .75 : .3, w = k ? .30 : .06, H = (k ? P.zz(4.6, 5.6) : 7.2) * mi(.55, 1, g), zu = [Math.sin(a), 0, Math.cos(a)], o = b * auf * (k === 2 ? .45 : 1), frucht = s > .1 || v > .8, junge = b < .04 && !frucht;
    const B = stengel([zu[0] * .5 * !!k, 0, zu[2] * .5 * !!k], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: .12, zu, nick: junge ? .9 : .22, ab: .7, wackel: .03, z });
    P.stiel(B, { r: [.15 * G, .13 * G], farbe: ["#8a6048", "#93874f", "#7f9a4e"], glanz: .45, durch: .4, seiten: 10 });
    const K = B.bei(1); if (!k) P.merke(schiebe(K, .7).p);
    /* Kragen: drei Blätter zu je fünf Fingern, vorn eingeschnitten */
    const c = ["#47752f", "#527f35", "#3f6b2c"][k];
    for (let i = 0; i < 3; i++) for (let j = 0; j < (klein ? 3 : 5); j++) { const n = klein ? 3 : 5, q = j - (n - 1) / 2, L = (n > 3 ? 2.55 - Math.abs(q) * .22 : 2.4) * G * P.zz(.92, 1.08) * (k ? .9 : 1) * mi(.7, 1, g); P.blatt(abgang(K, i * Math.PI * 2 / 3 + q * (klein ? .66 : .40), mi(.35, 1.36, junge ? .1 : mi(.6, 1, b)) + P.zz(-.12, .12), .06), { l: L, b: L * (klein ? .40 : .30), umriss: finger, bogen: P.zz(.25, .6), bogenab: 1.3, falte: .12, farbe: [hell(c, .16), c, c], unten: hell(c, .22), ader: "laengs", adern: 5, stark: .4, aderfarbe: hell(c, .4), glanz: .5, durch: .5, nv: 2 }); }
    if (frucht) { for (let i = 0; i < 5; i++) { const q = abgang(K, i * 1.257, .75, .08); P.koerper(q, { profil: [[0, .05], [.35, .15], [.9, .17], [1.25, .08], [1.45, .02]].map(([x, r]) => [x * G, r * G]), form: (u, t) => [1 - .3 * Math.abs(Math.sin(t)), 0], farbe: ["#7f9a4a", "#96a45a", "#9a8350"], seiten: 8, glieder: 7 }); } continue; }
    if (junge) { P.koerper(K, { profil: [[0, .12], [.22, .46], [.62, .60], [1.0, .42], [1.2, .02]].map(q => q.map(x => x * G)), form: (u, t) => [1 + .035 * Math.cos(t * 3 + u * 2), 0], farbe: ["#a9b53a", "#e2c918", "#f3d81c"], seiten: 18, glieder: 12, glanz: .4 }); continue; }
    /* sechs breite gelbe Hüllblätter in zwei Dreierkreisen */
    const L = 1.85 * G * mi(.62, 1, b) * (k ? .92 : 1), gelb = v > .4 ? ["#d9ae1c", "#e9cb52", "#ead98a"] : ["#ecc80c", "#f9e018", "#fdea30"];
    for (let i = 0; i < 6; i++) { const innen = i % 2; P.blatt(abgang(schiebe(K, .06), i * Math.PI / 3 + .2 + k, mi(.30, innen ? 1.02 : 1.20, o) + P.zz(-.07, .07) + v * .25, .13 * G), { l: L * P.zz(.95, 1.05), b: L * mi(.80, .62, o), form: x => Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, x), 1.12)), .62) * .92 + .10 * (1 - x), bogen: mi(-1.35, -.42, o), bogenab: .9, mulde: mi(.75, .30, o), farbe: gelb, unten: ["#c9b41c", "#f0d818", "#f3e032"], ader: "strich", adern: 9, stark: .2, aderfarbe: "#dfb80a", glanz: .45, durch: .7, nu: 12, nv: 4, streu: .25 }); }
    if (o > .2) {
      /* Nektarblätter als kleine Tüten, Staubblätter, grüne Fruchtblätter */
      if (!klein) for (let i = 0; i < 6; i++) P.koerper(abgang(K, i * 1.05 + .5, .85, .18), { profil: [[0, .04], [.28, .08], [.46, .13], [.40, .07]], farbe: ["#a8ad2c", "#e2bd1a"], seiten: 7, glieder: 4 });
      P.faeden(schiebe(K, .1), { n: klein ? 9 : 26, l: .86 * G, d: klein ? .045 : .022, spreiz: .95, von: .25, ab: .12, bogen: -.3, farbe: ["#e3cc4a", "#f2dc62"], kopf: { r: .062 * G, l: .17 * G, farbe: "#e9bb1e" } });
      if (!klein) for (let i = 0; i < 6; i++) { const q = abgang(K, i * 1.05, .22, .07); P.stiel(stengel(q.p, q.T, .82, { bieg: .3, zu: Z.v.m(q.N, -1) }), { r: u => .055 * (1 - u * .7), farbe: ["#8fa53c", "#b3bb4a"], seiten: 6, glieder: 4 }); } }
  }
} });
