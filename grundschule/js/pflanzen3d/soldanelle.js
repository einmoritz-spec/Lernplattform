/* Alpen-Soldanelle, Soldanella alpina: runde, ledrige, dunkel glänzende Blätter am Grund, ein dünner rotbrauner Schaft mit zwei bis drei nickenden violetten Glocken, deren Saum tief in schmale Fransen zerschlitzt ist */
Pflanze3D.art("soldanelle", { h: 12, nah: 4.6, blatt: [2.2, 1.6, 2], blattnah: 6, bau(P, { g, b, v, s, sorte, klein }) {
  if (v > 0 || s > 0) b = 1;
  const Z = Pflanze3D, { ort, abgang, schiebe, mi, hell, misch, weich, bahn, GOLD, TAU, v: V } = Z, z = () => P.z(), G = klein ? 1.45 : 1;
  const F = [["#7a46a8", "#9a62cc", "#b283e0"], ["#5f4cae", "#7d68ca", "#9c8ade"], ["#8c3e9a", "#ab5cba", "#c67ed2"]][sorte % 3];
  /* rundliche Blätter mit herzförmigem Grund */
  const n = klein ? 7 : 11; for (let i = 0; i < n; i++) {
    const a = i * GOLD + .3, u = i / n, d = [Math.sin(a), 0, Math.cos(a)], L = mi(2.8, 1.4, u) * P.zz(.85, 1.15) * mi(.6, 1, g), h = mi(.7, 2, u) * P.zz(.8, 1.2) * mi(.6, 1, g), R = mi(1.45, .95, u) * P.zz(.9, 1.1) * mi(.6, 1, g) * (klein ? 1.15 : 1);
    const B = bahn([[d[0] * .2, 0, d[2] * .2], [d[0] * L * .55, h * .75, d[2] * L * .55], [d[0] * L, h, d[2] * L]]), c = ["#3a5e28", "#43692c", "#355626"][i % 3];
    P.scheibe(ort(B.bei(1).p, [d[0], .12 - .2 * u, d[2]], [d[0] * -.1, 1, d[2] * -.1 + .25 * u]), { radius: R, umriss: w => (1 - .55 * Math.exp(-Math.pow((Math.PI - Math.abs(w)) * 3.2, 2))) * (1 + .1 * Math.pow(Math.abs(Math.sin(w)), 2)) * .95, schuessel: -P.zz(.2, .34), bogen: .14, falte: P.zz(.02, .12), welle: [.035, 3], farbe: q => misch(hell(c, .3), c, weich(0, .25, q)), unten: misch(c, "#8a6a58", .35), aderfarbe: hell(c, .3), ader: "hand", adern: 7, stark: .45, glanz: .55, durch: .35, nw: 24, nr: 5, stiel: { bahn: B, r: .07 * G, farbe: ["#6c4c38", "#666632"] } });
  }
  const bell = (M, L, offen, welk) => {
    const S = Z.S(M), pt = (x, r, w) => { const c = Math.cos(w) * r, d = Math.sin(w) * r; return [0, 1, 2].map(e => M.p[e] + M.T[e] * x + M.N[e] * c + S[e] * d); };
    const spreiz = mi(.45, 1, offen), prof = h => L * (h < .15 ? mi(.035, .2, Math.sqrt(h / .15)) : h < .5 ? mi(.2, .31, (h - .15) / .35) : .31 + (h - .5) * .72 * spreiz), col = (h, innen) => { let c = h < .5 ? misch(F[0], F[1], weich(0, .5, h)) : misch(F[1], F[2], weich(.5, 1, h)); if (welk) c = misch(c, "#94785e", .7); return innen && !welk ? misch(c, "#4a2870", .4 * weich(.7, .15, h)) : c; };
    const H = .47, nW = klein ? 20 : 10 * P.t(6, 2), nT = klein ? P.t(6, 4) : P.t(10, 4);
    P.netz(nT + 1, nW + 1, (i, j) => { const h = i / nT * H, w = j / nW * TAU; return pt(h * L, prof(h) * (1 + .06 * Math.cos(w * 5) * weich(.1, .4, h)), w); }, (i, j) => { const h = i / nT * H, w = j / nW * TAU, rippe = Math.pow(Math.max(0, Math.cos(w * 10)), 3) * weich(.5, .24, h) * weich(0, .1, h) * .8; return { u: h, v: j / nW - .5, q: 0, c: Z.F(misch(col(h), "#3c1a5e", rippe)), cu: Z.F(misch(col(h, true), "#2e1250", rippe)), ca: Z.F(F[0]) }; }, [0, 1, 0], { zu: true, glanz: .2, durch: .85, ton: .5, flatter: .4 });
    /* Fransen: unregelmäßig tief zerschlitzt, jede anders lang, breit und geschwungen, in den Zipfelmitten länger */
    const nF = klein ? 20 : 40; let wa = 0;
    const br0 = []; for (let k = 0; k < nF; k++) br0.push(P.zz(.55, 1.45)); const summe = br0.reduce((x, y) => x + y, 0);
    for (let k = 0; k < nF; k++) { const br = br0[k] / summe * Math.PI, wm = wa + br, bucht = Math.pow(Math.abs(Math.sin(wm * 2.5)), .6), tief = H - P.zz(0, .07) * (k % 2), lang = (H - tief) + (.2 + .24 * bucht) * P.zz(.72, 1.18), krumm = P.zz(-.09, .09), biege = P.zz(-.06, .09), na = P.t(6, 3); wa += 2 * br;
      P.netz(na + 1, 3, (i, j) => { const t = i / na, h = tief + lang * t * mi(.75, 1, offen), r = prof(h) * (1 + .06 * Math.cos(wm * 5) * (1 - t) + biege * t * t) * (1 + (k % 2 ? -.012 : .004)) * (welk ? 1 - .5 * t : 1); return pt(h * L, r, wm + (j - 1) * br * (1.02 - .82 * Math.pow(t, .9)) + krumm * t * t + (welk ? Math.sin(t * 7 + k) * .1 * t : 0)); }, (i, j) => { const t = i / na, h = tief + lang * t; return { u: h, v: (k % 5 + j / 2) / 8, q: 0, c: Z.F(col(h)), cu: Z.F(col(h, true)), ca: Z.F(F[0]) }; }, [0, 1, 0], { glanz: .2, durch: .95, ton: .4 + .2 * z(), flatter: .5 }); }
    /* Griffel ragt heraus */
    P.stiel([pt(.3 * L, 0, 0), pt(.75 * L, 0, 0), pt(1.12 * L, .03, 0)], { r: .025 * G, farbe: "#8a58a8", seiten: 5, glieder: 4 });
    P.kugel(ort(pt(1.14 * L, .033, 0), M.T), .045 * G, { farbe: "#c9b2d4", seiten: 6, glieder: 4 });
  };
  const frucht = s > .1, streck = weich(0, .7, s);
  const S = [[[0, .2], [.1, 1, .08], 1, 3, .4], [[-1.3, -1.2], [-.28, 1, -.05], .72, 2, 3.4]].slice(0, klein ? 1 : 2);
  S.forEach(([[x, y], ri, h, anz, dreh], nr) => {
    const H = (klein ? 8.6 : 9.6) * h * mi(.45, 1, g) * mi(.72, 1, weich(0, .7, b)) * (1 + .5 * streck), e = V.e(ri);
    const B = bahn([[x, 0, y], [x + e[0] * H * .4, H * .42, y + e[2] * H * .4], [x + e[0] * H * .85, H * .99, y + e[2] * H * .85]]);
    P.stiel(B, { r: [.095 * G, .058 * G], farbe: frucht ? ["#7c5c42", "#8c7450"] : ["#54342a", "#6e4436"], seiten: 7, glieder: 12, glanz: .35, stumpf: true });
    const K = B.bei(1).p, N = klein ? Math.min(anz, 2) + (nr ? 0 : 1) : anz;
    for (let i = 0; i < N; i++) {
      const a = dreh + i * TAU / N + .2, o = [Math.sin(a), Math.cos(a)], l = (i ? .85 : 1.05) * G, tief = i * .55 * G;
      const von = B.bei(1 - tief * .9 / H).p, P2 = (r, y) => [von[0] + o[0] * r * l, von[1] + y * l, von[2] + o[1] * r * l];
      const D = frucht ? bahn([von, P2(.3, .7), P2(.5, 1.7)]) : bahn([von, P2(.4, .75), P2(.95, .78), P2(1.25, .3)]);
      P.stiel(D, { r: .033 * G, farbe: frucht ? "#826844" : "#6c4034", seiten: 5, glieder: 9 });
      const E = D.bei(1), offen = weich(0, .5, b * 1.4 - i * .18), ax = frucht ? E : ort(E.p, [o[0] * .34, -1, o[1] * .34], [o[0], 0, o[1]]), k = G * P.zz(.93, 1.07);
      if (!nr && !i) P.merke(V.p(E.p, [0, -.75 * G, 0]));
      const kelch = () => P.kranz(ax, { n: 5, l: (frucht ? .46 : .4) * k, b: .13 * k, ab: (frucht ? .08 : .14) * k, winkel: frucht ? .25 : .92, bogen: frucht ? -.15 : .05, form: "spitz", farbe: frucht ? "#94704a" : ["#5e3c34", "#71404a"], ader: "nein", nu: 4, nv: 1 });
      kelch();
      if (frucht) { const zu = weich(.3, .8, s); P.koerper(ax, { profil: [[0, .1], [.2, .19], [.8, .17], [1.35, .12], [1.5, .1]].map(q => q.map(t => t * k)), form: (u, w) => [1, u > .9 ? .2 * zu * k * Math.pow(Math.max(0, Math.cos(w * 10)), 2) : 0], farbe: s > .5 ? ["#8c6c42", "#b4945e"] : ["#7c7440", "#9c9454"], innen: "#6a5030", seiten: 20, glieder: 8 }); continue; }
      if (offen < .12) { P.koerper(ax, { profil: [[0, .1], [.25, .26], [.65, .24], [1.0, .03]].map(q => q.map(t => t * k)), form: (u, w) => [1 + .1 * Math.cos(w * 5 + u * 4), 0], farbe: ["#7a3656", "#80409a", "#9a62c2"], seiten: 15, glieder: 7 }); continue; }
      bell(ax, (v > .5 ? 1.1 : 1.45) * k, offen * (v > .5 ? .2 : 1), v > .5);
    }
  });
} });
