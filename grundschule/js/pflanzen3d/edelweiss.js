/* Alpen-Edelweiß, Leontopodium nivale subsp. alpinum: grau-weiß filzige Stängel, schmale Blätter (oben graugrün, unten weiß), am Ende ein Stern aus ungleich langen, dick wolligen Hochblättern, darin mehrere kleine Köpfchen mit gelblichen Röhrenblüten */
Pflanze3D.art("edelweiss", { h: 14, nah: 5.8, blatt: [0, 2.6, 2], blattnah: 7, bau(P, { b, v, s, g, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD } = Z, z = () => P.z(), fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]);
  const reif = weich(.1, .6, s); if (s > .1) b = v = 1; const welk = Math.max(v * .7, reif);
  const grau = c => misch(c, "#a2937a", reif * .8), GR = ["#667d58", "#738a66", "#5e7452"];
  /* schmales Blatt: oben graugrün mit dünnem Filz, unten weiß */
  const blatt = (r, L, B, o = {}) => { const c = grau(GR[Math.floor(z() * 3)]); P.blatt(r, { l: L, b: B, form: "lanzett", bogen: P.zz(.2, .8), falte: .28, dreh: P.zz(-.35, .35), seit: P.zz(-.2, .2), farbe: [misch(c, "#c6cebb", .3), c, misch(c, "#d5dbcc", .2)], unten: grau("#c6cdbd"), ader: "laengs", adern: 3, stark: .25, aderfarbe: "#b9c4ae", flaum: .7, glanz: .12, durch: .35, nu: klein ? 5 : 8, nv: 2, ...o }); };
  /* Grundblätter in Büscheln */
  const n = klein ? 8 : 16; for (let i = 0; i < n; i++) { const u = (i + .5) / n, a = i * GOLD + P.zz(-.2, .2); blatt(abgang(schiebe(fuss, .2), a, mi(1.3, .45, u) + P.zz(-.15, .15), .3), P.zz(3.4, 5.0) * mi(.6, 1, g), P.zz(.72, .9) * (klein ? 1.5 : 1), { form: x => (.3 + .7 * weich(0, .6, x)) * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, x - .55) / .45, 2)), .5), bogen: P.zz(.15, .6) }); }
  /* Köpfchen in der Mitte: wollige Hülle mit braunen Spitzen, winzige gelbliche Röhrenblüten */
  const kopfchen = (mitte) => P.vorlage((t, r) => {
    t.koerper(r, { profil: [[-.08, .10], [.03, .24], [.17, .27], [.25, .21]], farbe: [grau("#c3cbb2"), grau("#e3e7d8")], seiten: klein ? 7 : 10, glieder: 4, flaum: 1, glanz: .02 });
    if (!klein) t.haare({ n: 34, l: .13, r: .0045, farbe: grau("#f1f3e8") }, 1, () => { const o = abgang(schiebe(r, t.zz(.08, .24)), t.zz(0, 6.28), 1.35, .25); return o; });
    if (!klein) t.kranz(schiebe(r, .1), { n: 11, l: .22, b: .11, ab: .2, winkel: .42, bogen: -.3, form: "spitz", farbe: ["#e4e7da", "#d9dccb", reif > .3 ? "#7a6848" : "#8a8258"], ader: "nein", nu: 3, nv: 1, flaum: .7, wirr: .25 });
    if (reif > .3) { for (let i = 0; i < (klein ? 7 : 26); i++) { const q = Math.sqrt((i + .5) / 26), e = abgang(schiebe(r, .2), i * GOLD, q * 1.0, q * .14); t.stiel([e.p, schiebe(e, .38).p], { r: klein ? .03 : .009, farbe: ["#cbbd9c", "#f1ecdd"], seiten: 3, glieder: 1, durch: .9 }); t.kugel(schiebe(e, .4), klein ? .07 : .03, { farbe: "#f0ebda", seiten: 5, glieder: 3 }); } return; }
    const offen = b > .35, gelb = v > .5 ? ["#a58a4e", "#8c7446"] : mitte ? ["#dcc62c", "#c9a91e"] : ["#d8d692", "#bdb66a"];
    t.koerper(schiebe(r, .2), { profil: [[0, .20], [.07, .15], [.11, 0]], farbe: v > .5 ? "#94804c" : mitte ? "#cdb432" : "#c9c99c", seiten: 9, glieder: 3 });
    const m = klein ? 5 : 19; for (let i = 0; i < m; i++) { const q = Math.sqrt((i + .5) / m), e = abgang(schiebe(r, .27 - .05 * q * q), i * GOLD, q * .7, q * .17), H = mitte && offen ? .12 : .085;
      t.koerper(e, { profil: [[-.04, .024], [H * .6, .028], [H, mitte ? .046 : .04], [H * 1.08, 0]], farbe: [dunkel(gelb[1], .1), gelb[0], mitte || i % 3 ? hell(gelb[0], .15) : "#8d7a58"], seiten: 5, eckig: true, glanz: .15 }); }
  });
  const kM = kopfchen(true), kR = [kopfchen(false), kopfchen(false)];
  /* Stern: ungleich lange Hochblätter in zwei Lagen und die Köpfchen */
  const stern = (K, G, haupt) => {
    const o = b, weiss = c => misch(misch(c, "#cfc9ae", welk * .8), "#a39578", reif * .7), far = [weiss("#aebb9a"), weiss("#d9dfca"), weiss("#eef0e2"), weiss("#e6e9da"), weiss("#c9d0b8")];
    /* Hochblatt als weiches, dickes Filzkissen (flacher Spindelkörper), rundum ein Saum aus Wollhaaren */
    const filzblatt = (q, L, B, bogen, dicke) => {
      const M = [q]; { let r = q; for (let k = 1; k <= 8; k++) { r = Z.kippe(r, -bogen / 8); r = { ...r, p: Z.v.p(M[k - 1].p, r.T, L / 8) }; M.push(r); } }
      const bei = u => { const x = Math.min(7.999, u * 8), i = Math.floor(x), t = x - i; return { p: Z.v.mi(M[i].p, M[i + 1].p, t), T: M[i].T, N: M[i].N }; };
      const breite = u => (.42 + .58 * weich(0, .42, u)) * Math.pow(Math.max(0, 1 - Math.pow(u, 2.4)), .72), ph = z() * 6;
      const punkt = (u, a) => { const o = bei(u), w = breite(u), x = Math.cos(a) * w * B / 2, y = Math.sin(a) * dicke * Math.pow(w, .6) * (Math.sin(a) > 0 ? .75 : 1) + x * x * .55 / B + Math.sin(u * 19 + a * 3 + ph) * .012 * w; return Z.v.p(Z.v.p(o.p, Z.S(o), x), o.N, y); };
      const nl = klein ? 6 : 11, nr = klein ? 7 : 13;
      P.netz(nl, nr, (i, j) => punkt(i / (nl - 1), j / (nr - 1) * Z.TAU), (i, j) => { const u = i / (nl - 1), a = j / (nr - 1) * Z.TAU, c = Z.verlauf(far, u); return { u: u * 3, v: j / nr, q: 0, c: Math.sin(a) < 0 ? misch(c, far[0], .25) : c }; }, [0, 1, 0], { zu: true, glanz: .02, durch: .35, flaum: 1, ton: .5 });
      if (klein) return;
      const hf = Z.F(weiss("#f6f8ee")), m = haupt ? 110 : 46;
      for (let k = 0; k < m; k++) { const u = P.zz(.08, 1), a = k % 3 ? (z() < .5 ? 0 : Math.PI) + P.zz(-.6, .6) : P.zz(.3, 2.8), o = bei(u), p = punkt(u, a), r = Z.v.e(Z.v.p(Z.v.p(Z.v.m(Z.S(o), Math.cos(a)), o.N, Math.sin(a) + P.zz(-.4, .5)), o.T, P.zz(.1, .9))), br = Z.v.e(Z.v.x(r, o.T)), l = P.zz(.08, .2) * G, d = .011 * G;
        P.netz(2, 2, (i, j) => Z.v.p(Z.v.p(p, r, i * l), br, (j - .5) * d * (i ? .25 : 1)), i => ({ u: i, v: 0, q: 0, c: hf }), [0, 1, 0], { glanz: .1, durch: .9, flaum: 1 }); }
    };
    const lage = (nn, L, win, hoch, vs, br) => { for (let i = 0; i < nn; i++) { const a = i * Z.TAU / nn + vs + P.zz(-.2, .2), lang = L * (i % 2 ? P.zz(.66, .86) : P.zz(.92, 1.14)), w = mi(.16, win, o) + P.zz(-.1, .1) + v * P.zz(0, .45);
      filzblatt(abgang(schiebe(K, hoch * G), a, w, .2 * G), lang * G * mi(.55, 1, o), br * G * P.zz(.88, 1.1) * (klein ? 1.2 : 1), mi(-.85, P.zz(-.02, .3), o) + v * .5, .12 * G); } };
    lage(klein ? 8 : 10, 2.8, 1.42, -.04, P.zz(0, 6), .92); if (!klein) lage(7, 1.85, 1.15, .1, P.zz(0, 6), .74);
    /* Wollkissen unter den Köpfchen */
    P.koerper(schiebe(K, -.15 * G), { profil: [[0, .12 * G], [.18 * G, mi(.2, .55, o) * G], [.33 * G, mi(.16, .5, o) * G], [.4 * G, 0]], farbe: weiss("#e4e8da"), seiten: 12, glieder: 6, flaum: 1 });
    const off = mi(.45, 1, o); P.setze(kM, schiebe(K, .2 * G), G * 1.05 * off);
    const nk = klein ? 5 : 6; for (let i = 0; i < nk; i++) { const e = abgang(schiebe(K, .16 * G), i * Z.TAU / nk + P.zz(-.2, .2), mi(.15, .62, o) + P.zz(-.08, .08), .46 * G * off); P.setze(kR[i % 2], e, G * P.zz(.68, .86) * off); }
  };
  /* Stängel: [Richtung, Höhe, Neigung] */
  const T = klein ? [[.5, .74, .06], [2.9, .56, .42]] : [[.5, 1, .06], [2.9, .82, .34], [5.2, .72, .38], [1.6, .6, .5]];
  T.forEach(([a, h, w], k) => { const zu = [Math.cos(a), 0, Math.sin(a)], H = 13 * h * mi(.45, 1, g), B = stengel([zu[0] * .5, 0, zu[2] * .5], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: -w * .6 + P.zz(.02, .12), zu: k ? zu : [.5, 0, 1], wackel: .05, z });
    P.stiel(B, { r: klein ? [.28, .24] : [.14, .105], farbe: [grau("#8c977a"), grau("#aab39c"), grau("#c9cfbe")], flaum: .9, glanz: .08, haare: klein ? null : { n: 26, l: .12, r: .004, farbe: "#e9ede2" } });
    const m = klein ? 4 : 7; for (let i = 0; i < m; i++) { const u = i / m; blatt(abgang(B.bei(.1 + u * .78), i * GOLD + a, mi(.95, .6, u) + P.zz(-.1, .1), .06), mi(3.8, 2.3, u) * P.zz(.85, 1.1), mi(.46, .38, u) * (klein ? 1.7 : 1), { bogen: P.zz(.1, .55) }); }
    const E = B.bei(1), K0 = stengel(E.p, E.T, .8, { bieg: k ? .3 : .42, zu: [zu[0] * .3, 0, 1] }); P.stiel(K0, { r: [.1, .12], farbe: grau("#c9cfbe"), flaum: .9, glieder: 4 }); const K = K0.bei(1);
    if (!k) P.merke(schiebe(K, .4).p); stern(K, (klein ? 1.95 : 1.14) * (k ? mi(1, .76, (k - 1) / 2) * .92 : 1.06), !k); });
} });
