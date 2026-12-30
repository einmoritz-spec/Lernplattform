/* Frühlings-Enzian, Gentiana verna: kleine Blattrosette, darüber kurze Stängel mit je einem tiefblauen Stern: fünf flach ausgebreitete Zipfel auf langer Röhre, dazwischen kleine zweispaltige Zipfelchen, die Mitte weiß. Der kantige, geflügelte Kelch ist dunkel */
Pflanze3D.art("fruehlingsenzian", { h: 8, nah: 3.8, blatt: [.8, .4, .8], blattnah: 4.5, bau(P, { g, b, v, s, auf, klein }) {
  if (v > 0 || s > 0) b = 1;
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich, TAU } = Z, z = () => P.z(), G = klein ? 1.5 : 1;
  const rosette = (x, y, n, k, d) => { for (let i = 0; i < n; i++) { const u = i / n, L = mi(1.9, 1.1, u) * k * P.zz(.85, 1.15) * mi(.6, 1, g), c = ["#4d7a30", "#598636", "#46702e"][i % 3]; P.blatt(abgang(ort([x, .06, y], [0, 1, 0], [0, 0, 1]), i * Z.GOLD + d, mi(1.4, .8, u), .08), { l: L, b: L * .46, form: "elliptisch", bogen: mi(.2, -.3, u), falte: .22, farbe: [hell(c, .2), c], unten: hell(c, .25), ader: "laengs", adern: 3, stark: .4, glanz: .35, nu: 7, nv: 2 }); } };
  const O = [[0, 0, 0, 1, 0], [-1.7, -.7, 2.5, .84, .2], [1.6, .5, .9, .7, .1]].slice(0, klein ? 2 : 3);
  for (const [x, y, , h] of O) rosette(x, y, klein ? 6 : 10, klein ? 1.25 * h : h, x);
  if (!klein) rosette(.4, -1.8, 7, .8, 1);
  const o = v > .3 ? 0 : weich(.2, 1, b) * auf, welk = v > .3 && s <= .1;
  O.forEach(([x, y, a, h, spaet], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], H = 3.6 * h * mi(.5, 1, g) * (klein ? .72 : 1) * (1 + .5 * weich(0, .5, s)), B = stengel([x, .1, y], [zu[0] * (i ? .25 : .04), 1, zu[2] * (i ? .25 : .04) + .24], H, { bieg: .15, zu, wackel: .03, z });
    P.stiel(B, { r: .085 * G, farbe: s > .3 ? "#8a7a4c" : ["#66823c", "#62603c"], seiten: 6, glieder: 7 });
    for (const u of klein ? [.5] : [.35, .68]) for (const w of [0, Math.PI]) P.blatt(abgang(B.bei(u), w + u * 4 + a, .55, .07), { l: .95 * h * G, b: .3 * G, form: "lanzett", bogen: -.1, falte: .3, farbe: "#5a8236", ader: "laengs", adern: 3, nu: 4, nv: 1 });
    const M = B.bei(1), k = (klein ? 1.35 : 1) * mi(.75, 1, h), Lk = 1.75 * k, auf1 = o * weich(spaet * 2.5, spaet * 2.5 + .5, b);
    /* geflügelter Kelch mit fünf spitzen Zähnen */
    P.koerper(M, { profil: [[0, .09], [.3, .2], [.9, .25], [1.4, .23], [Lk / k, .2]].map(([t, r]) => [t * k, r * G]), form: (u, w) => [1 + .42 * Math.pow(Math.max(0, Math.cos(w * 5)), 4) * Math.sin(Math.PI * Math.min(1, u * 1.1)), u > .75 ? (u - .75) * 1.7 * k * Math.pow(Math.max(0, Math.cos(w * 5)), 2) : 0], farbe: s > .3 ? ["#96875a", "#b4a070"] : (u, w) => misch(misch("#657a3a", "#4a4248", u), "#25203c", .6 * Math.pow(Math.max(0, Math.cos(w * 5)), 3)), innen: "#3c3a50", seiten: 30, glieder: 8, durch: .35 });
    if (!i) P.merke(schiebe(M, Lk + .75 * k).p);
    if (s > .1) { P.koerper(schiebe(M, .5 * k), { profil: [[0, .12], [.6, .2 * G], [1.5, .14 * G], [2.1, .03]].map(([t, r]) => [t * k, r]), farbe: ["#a58c50", "#c2a05e"], seiten: 10, glieder: 7 }); if (s > .4) for (const j of [0, Math.PI]) P.blatt(abgang(schiebe(M, 2.55 * k), j, .5, .03), { l: .4 * k, b: .16, form: "spitz", bogen: 1, mulde: .7, farbe: "#b8975a", ader: "nein", nu: 3, nv: 1 }); return; }
    const S = Z.S(M), pt = (t, r, w) => { const c = Math.cos(w) * r, d = Math.sin(w) * r; return [0, 1, 2].map(e => M.p[e] + M.T[e] * t + M.N[e] * c + S[e] * d); };
    if (auf1 < .1) {
      /* zu oder welk: die Zipfel zu einer spitzen Tüte gedreht */
      const nT = P.t(10, 5), nW = 5 * P.t(6, 3), L = (welk ? 1.3 : 1.7) * k;
      P.netz(nT + 1, nW + 1, (e, f) => { const t = e / nT, w = f / nW * TAU; return pt(Lk - .25 * k + L * t, G * (welk ? mi(.16, .1, t) * (1 - weich(.6, 1, t)) * (1 + .3 * Math.sin(w * 7 + t * 9)) : mi(.17, .3, Math.sin(t * Math.PI * .9)) * (1 - weich(.55, 1, t)) * (1 + .22 * Math.cos(w * 5))) + .004, w + t * 2.6); }, (e, f) => { const t = e / nT, w = f / nW * TAU, c = welk ? misch("#4a4466", "#8d7a5e", weich(.1, .7, t)) : misch(misch("#282268", "#2447c8", weich(.1, .7, t)), "#1a2670", .5 * Math.max(0, Math.cos(w * 5 + 2))); return { u: t, v: f / nW - .5, q: 0, c, cu: c, ca: c }; }, [0, 1, 0], { zu: true, glanz: .25, durch: .5, ton: .5, flatter: .1 });
      return; }
    /* Röhre, aus dem Kelch ragend */
    const E = schiebe(M, Lk + .62 * k), R0 = .17 * k * G;
    P.koerper(schiebe(M, Lk - .4 * k), { profil: [[0, .13 * G], [.55 * k, .15 * G], [1.02 * k, R0]], farbe: ["#3a3356", "#2b2a80", "#2540b4"], seiten: 15, glieder: 6, glanz: .35 });
    /* Stern: Saum als eine Fläche. Rundherum: große Zipfel (verkehrt eiförmig, stumpf zugespitzt), dazwischen je ein kleines zweispaltiges */
    const nW = 5 * P.t(24, 8), nR = P.t(8, 4), R = 1.12 * k * (klein ? 1.35 : 1), nei = mi(.25, 1.5, auf1);
    const rand = w => { let p = ((w * 5 / TAU) % 1 + 1) % 1; const d = Math.abs(p - .5) * 2; /* 0 Zipfelmitte, 1 Bucht */
      const gross = d < .72 ? Math.pow(Math.max(0, 1 - Math.pow(d / .73, 3.2)), .55) * (1 - .1 * d + .09 * Math.exp(-d * d * 25)) : 0, klei = d > .68 ? .32 * Math.sin((d - .68) / .32 * Math.PI * .5) - (d > .9 ? (d - .9) * 1.9 : 0) : 0; return [Math.max(gross, .09 + klei), d]; };
    P.netz(nR + 1, nW + 1, (i, j) => { const t = i / nR, w = j / nW * TAU, [f, d] = rand(w), len = R * f * t, ne = nei * mi(.55, 1.06, Math.sqrt(t)), tief = .07 * k * Math.exp(-d * d * 30) * t; return pt(Lk + .6 * k + len * Math.cos(ne) - tief, R0 + len * Math.sin(ne), w); },
      (i, j) => { const t = i / nR, w = j / nW * TAU, [f, d] = rand(w), l = f * t; let c = misch("#1c35c0", "#2e63ee", weich(.1, .8, l)); c = misch(c, "#142690", .5 * Math.exp(-d * d * 60)); if (d > .8) c = misch(c, "#4b78e8", .4);
        /* weiße Mitte mit Strahlen auf die Zipfel */
        const weiss = weich(.24, .05, l - .09 * Math.exp(-d * d * 18)); return { u: l * Math.cos(w) * .6, v: l * Math.sin(w) * .6, q: 0, c: Z.F(misch("#2638a0", c, .6)), cu: Z.F(misch(c, "#eef0fa", weiss)), ca: Z.F("#152080") }; }, [0, 1, 0], { zu: true, glanz: .22, durch: .75, ton: .5 + .4 * z(), flatter: .2 });
    /* Narbe: weißer gefranster Trichter im Schlund */
    P.koerper(schiebe(E, -.12 * k), { profil: [[0, .04], [.1, .07], [.19, .13]].map(([t, r]) => [t * k, r * G * k]), form: (u, w) => [1 + .18 * Math.cos(w * 9) * u, 0], farbe: "#f4f3ea", innen: "#dde0d8", seiten: 18, glieder: 4, glanz: .15 });
    P.kugel(schiebe(E, .02), .04 * k * G, { farbe: "#d8d9a0", seiten: 6 });
  });
} });
