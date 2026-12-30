/* Alpen-Kuhschelle, Pulsatilla alpina: Horst aus fein gefiederten, zottig behaarten Blättern, haarige Stängel mit einem Quirl aus drei zerschlitzten Hochblättern, darüber eine große weiße Schale aus sechs Blütenblättern, außen bläulich und behaart, innen ein dichter Kranz gelber Staubblätter. Zur Fruchtzeit ein großer, zerzauster, silbriger Federschopf auf verlängertem Stängel */
Pflanze3D.art("alpenkuhschelle", { h: 28, nah: 8, blatt: [0, 8, 6], blattnah: 12, bau(P, { g, b, v, s, auf, klein }) {
  if (v > 0 || s > 0) b = 1; /* nach der Blüte kommt keine Knospe zurück */
  const Z = Pflanze3D, { v: V, S, ort, stengel, bahn, abgang, schiebe, mi, hell, dunkel, misch, weich, klemm, GOLD } = Z, z = () => P.z();
  const G = klein ? 1.75 : 1.12, W = mi(.45, 1, g), frucht = s > .1, reif = weich(.1, .6, s);
  const gr = ["#325a22", "#3c6628", "#2c5020"];
  /* Fieder: schmal, mit spitzen Zipfeln */
  const rand = [[0, .10], [.16, .18], [.42, .92], [.34, .22], [.48, .22], [.72, .88], [.62, .18], [.76, .16], [.92, .55], [.85, .14], [1, 0]], grob = [[0, .12], [.5, .9], [.42, .25], [.7, .75], [.66, .2], [1, 0]];
  const fieder = (r, l, c) => P.blatt(r, { l, b: l * (klein ? .78 : .64), umriss: klein ? grob : rand, bogen: P.zz(-.25, .7), falte: .3, dreh: P.zz(-.7, .7), farbe: [c, c, hell(c, .08)], unten: hell(c, .12), ader: "laengs", adern: 3, stark: .4, aderfarbe: hell(c, .3), glanz: .2, durch: .45, flaum: .3, nv: 1 });
  /* Dreiteiliges, doppelt gefiedertes Blatt am Ende eines Stiels */
  const wedel = (r, L, c) => {
    for (const q of klein ? [0, -1, 1] : [0, -1, 1]) { const a = Z.schwenke(r, q * .95), l = L * (q ? .78 : 1), M = stengel(a.p, a.T, l * .62, { bieg: .3, zu: V.m(a.N, -1) }); P.stiel(M, { r: (klein ? .10 : .045), farbe: "#6a8244", seiten: 4, glieder: 4, flaum: .4 });
      const ende = M.bei(1); fieder(ort(ende.p, ende.T, a.N), l * .55, c);
      for (const u of klein ? [.5] : [.38, .74]) for (const se of [-1, 1]) { const o = M.bei(u), n = V.e(V.p(a.N, o.T, -V.k(a.N, o.T))), t = Z.schwenke(ort(o.p, o.T, n), se * P.zz(.75, 1.05)); fieder(t, l * mi(.55, .38, u) * P.zz(.9, 1.1), c); } }
  };
  /* Schirm eines Haarschopfs: je Früchtchen ein langer, gebogener Griffel mit feinen Federhaaren */
  const schopf = voll => P.vorlage((t, r) => {
    const n = klein ? (frucht ? 36 : 16) : frucht ? 240 : 70, L = mi(1.7, 3.5, voll) * (klein ? 1.9 : 1);
    t.koerper(ort([0, -.1, 0], [0, 1, 0], [0, 0, 1]), { profil: [[0, .16], [.3, .55], [.75, .45], [1.0, .03]], farbe: ["#8a9050", "#a89a68", "#b8a880"], seiten: 9, glieder: 5, flaum: .8 });
    /* klein: heller Ball in der Mitte, damit der Schopf auch winzig zu erkennen ist */
    if (klein) t.kugel(ort([0, 1.0, 0], [0, 1, 0], [0, 0, 1]), L * .4, { farbe: ["#b8b4a4", "#e4e2da", "#f6f6f2"], seiten: 11, glieder: 6, flaum: 1, durch: .9 });
    for (let i = 0; i < n; i++) { const y = 1 - 1.55 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * GOLD, ri = V.e([Math.cos(a) * q * mi(.55, 1, voll), y + mi(.9, .12, voll), Math.sin(a) * q * mi(.55, 1, voll)]);
      const p0 = V.p([0, .55, 0], ri, .45), wirbel = V.e(V.x([0, 1, 0], ri)), k = t.zz(.3, .85), LL = L * t.zz(.75, 1.05), haengt = [t.zz(-.1, .25) * LL * voll, -LL * t.zz(.02, .24) * voll, t.zz(-.1, .1) * LL];
      const Q = [p0, V.p(V.p(p0, ri, LL * .36), wirbel, LL * k * .12), V.p(V.p(V.p(p0, ri, LL * .72), wirbel, LL * k * .36), haengt, .4), V.p(V.p(V.p(p0, ri, LL * .95), wirbel, LL * k * .7), haengt)], quer = V.e(V.x(ri, wirbel));
      const c0 = Z.F("#a0946c"), c1 = Z.F("#e6e4da");
      t.netz(4, 2, (a2, j) => V.p(Q[a2], quer, (j - .5) * (klein ? .5 : .05) * (1 - a2 * .22)), a2 => ({ u: a2 / 3, v: 0, q: 0, c: a2 < 1 ? c0 : c1 }), [0, 1, 0], { glanz: .4, durch: .9, flaum: .6, flatter: .45 });
      /* Federhaare beiderseits */
      const m = klein ? 5 : 15; for (let h = 0; h < m; h++) { const u = .12 + .86 * (h + .5) / m, x = u * 3, j = Math.min(2, Math.floor(x)), o = V.mi(Q[j], Q[j + 1], x - j), tan = V.e(V.p(Q[j + 1], Q[j], -1)), se = h % 2 ? 1 : -1, aus = V.e(V.p(V.p(V.m(quer, se * Math.cos(h * 1.3)), V.x(tan, quer), se * Math.sin(h * 1.3)), tan, .7)), e = V.p(o, aus, (klein ? 1.2 : .52) * t.zz(.7, 1.2) * mi(.55, 1, voll)), br = V.e(V.x(aus, tan)), cc = Z.F(misch("#e2ded0", "#ffffff", t.z()));
        t.netz(2, 2, (a2, k2) => V.p(a2 ? e : o, br, (k2 - .5) * (a2 ? .008 : klein ? .55 : .034)), () => ({ u: 0, v: 0, q: 0, c: cc }), [0, 1, 0], { glanz: .4, durch: 1, flaum: .5, flatter: .5 }); } }
  });
  const F = frucht || v > .7 ? [schopf(Math.max(reif, .25 * v)), schopf(Math.max(reif, .25 * v))] : null;
  /* Weiße Schale */
  const bluete = (K, o, gross) => {
    const G = (klein ? 1.75 : 1.12) * 1.3, L = 2.7 * G * gross * mi(.6, 1, weich(0, .6, b)), n = 6, welk = v > .3;
    for (let i = 0; i < n; i++) { const innen = i % 2; P.blatt(abgang(schiebe(K, .05 + innen * .06), i * 6.283 / n + .5, mi(.12, innen ? 1.18 : 1.33, o) + P.zz(-.08, .08) + v * .4, .24 * G), { l: L * P.zz(.93, 1.07), b: L * (innen ? .56 : .66), umriss: [[0, .28], [.1, .45], [.2, .62], [.32, .78], [.45, .92], [.56, .98], [.66, 1], [.75, .93], [.83, .79], [.9, .62], [.95, .43], [.985, .22], [1, 0]], bogen: mi(-.55, -.12, o) + v * .9 + P.zz(-.08, .08), bogenab: 1, mulde: mi(.55, .24, o), welle: [.035, 2], knitter: v * .15, farbe: welk ? ["#cfd0a8", "#e8e2c8", "#d8c8a0"] : ["#dfe8b8", "#fbfbf4", "#ffffff", "#ffffff"], unten: x => misch(misch("#a8a8d8", "#ffffff", x * .85), "#c0b098", v), ader: "laengs", adern: 9, stark: .18, aderfarbe: "#cfd6e4", glanz: .18, durch: .6, flaum: .18, nv: klein ? 2 : 4, streu: .2, haare: !klein && innen === 0 ? { n: 6, l: .3, r: .004, farbe: "#e4e6ee", unten: 1 } : null }); }
    if (o < .3) return;
    /* Fruchtblätter in der Mitte, rundum der dichte gelbe Kranz */
    P.koerper(schiebe(K, .05), { profil: [[0, .3 * G], [.34 * G, .34 * G], [.66 * G, .2 * G], [.8 * G, .02]], form: (u, w) => [1 + .12 * Math.sin(w * 9 + u * 20), 0], farbe: ["#8ea83c", "#b4c44c", "#d0c850"], seiten: klein ? 8 : 16, glieder: 6, flaum: .6 });
    P.faeden(schiebe(K, .1), { n: klein ? 11 : 96, l: .82 * G, d: klein ? .045 : .012, spreiz: 1.12, von: .42, ab: .24 * G, bogen: -.25, farbe: ["#e4e8b0", "#f4ec90"], kopf: { r: (klein ? .11 : .056) * G, l: .15 * G, farbe: v > .3 ? "#b89838" : "#f4c414" }, wirr: .3 });
  };
  /* Stängel mit Hochblattquirl */
  const staengel = klein ? [[0, .06, 1, 1], [1.8, .45, .78, .9]] : [[0, .08, 1, 1], [1.9, .36, .84, .94], [-2.0, .3, .68, .86]];
  staengel.forEach(([a, w, h, gross], i) => {
    const zu = [Math.sin(a), 0, Math.cos(a)], H = (frucht ? mi(23, 31, reif) : mi(17, 23, b)) * h * W, fuss = [zu[0] * .5 * !!i, 0, zu[2] * .5 * !!i];
    const B = stengel(fuss, [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: -w * .6, zu, nick: !frucht && auf < .5 && b > .5 ? .7 : 0, ab: .86, wackel: .02, z });
    P.stiel(B, { r: klein ? .2 : [.17, .13], farbe: ["#7a5a58", "#6c7c48", "#7c8c58"], seiten: 7, glieder: 18, flaum: .6, haare: { n: 16, l: .3, r: .0045, farbe: "#e8e8dc", ab: 1.2 } });
    /* drei Hochblätter, kurz gestielt */
    const q = B.bei(frucht ? .56 : mi(.62, .66, b)); for (let k = 0; k < 3; k++) { const p = abgang(q, k * 2.094 + a + .6, .95, .1), st = stengel(p.p, p.T, .9, { bieg: .2, zu: V.m(p.N, -1) }); P.stiel(st, { r: klein ? .14 : .09, farbe: "#6c8448", seiten: 4, glieder: 3, flaum: .5 }); const e = st.bei(1); wedel(ort(e.p, e.T, p.N), 5.4 * gross * W * (klein ? 1.2 : 1), gr[k]); }
    const K = B.bei(1), r = ort(K.p, K.T, [0, 0, 1]);
    /* Blüte schaut ein wenig nach vorn */
    const T = V.e(V.p(K.T, [zu[0] * .25 * !!i, 0, .55 + .15 * !i], frucht ? 0 : auf > .5 ? 1 : .2)), kopf = ort(K.p, T, [0, 0, 1]);
    if (i === 0) P.merke(schiebe(kopf, frucht ? 1.8 : .9).p);
    if (frucht) { P.setze(F[i % 2], Z.rolle(r, P.zz(0, 6.28)), mi(1, .84, i / 2)); return; }
    if (v > .7) P.setze(F[i % 2], r, .6);
    bluete(kopf, b * auf, gross);
  });
  /* Grundblätter */
  const n = klein ? 6 : 28; for (let i = 0; i < n; i++) { const q = (i + .5) / n, a = i * GOLD + 1.3, w = mi(.08, .95, Math.sqrt(q)) + P.zz(-.12, .12), l = mi(13, 7, q) * P.zz(.8, 1.2) * W * (frucht ? 1.1 : 1), st = stengel([Math.cos(a) * .5, 0, Math.sin(a) * .5], [Math.cos(a) * Math.sin(w), Math.cos(w), Math.sin(a) * Math.sin(w)], l, { bieg: P.zz(.15, .45), zu: [Math.cos(a), 0, Math.sin(a)], wackel: .03, z });
    P.stiel(st, { r: klein ? .15 : [.11, .08], farbe: ["#8a5c50", "#7a7048", "#6c8244"], seiten: 5, glieder: 7, flaum: .6, haare: { n: 7, l: .28, r: .004, farbe: "#e4e4d8", ab: 1.2 } });
    const e = st.bei(1); wedel(Z.rolle(ort(e.p, V.e(V.p(e.T, [Math.cos(a), -.2, Math.sin(a)], P.zz(.05, .55))), [0, 1, 0]), P.zz(-.8, .8)), mi(5.8, 8, z()) * W * (klein ? 1.35 : 1), gr[i % 3]); }
} });
