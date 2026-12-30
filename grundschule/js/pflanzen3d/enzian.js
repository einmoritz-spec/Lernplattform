/* Clusius-Enzian, Gentiana clusii: fast ohne Stängel sitzt über einer derben, flachen Rosette eine einzige große azurblaue Trichterglocke mit fünf spitzen Zipfeln, im Schlund dunkel getüpfelt und ohne grüne Streifen. Zur Frucht streckt sich der Stiel */
Pflanze3D.art("enzian", { h: 9, nah: 7.5, blatt: [1.6, .4, 1.2], blattnah: 7, bau(P, { g, b, v, s, auf, klein }) {
  if (v > 0 || s > 0) b = 1;
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich, klemm, TAU } = Z, z = () => P.z(), fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]), G = klein ? 1.3 : 1;
  /* derbe, glänzende Rosetten aus spitz-elliptischen Blättern */
  const rosette = (x, y, n, k, dreh) => { for (let i = 0; i < n; i++) { const u = i / n, L = mi(3.3, 1.9, u) * k * P.zz(.85, 1.12) * mi(.6, 1, g), c = ["#3d6228", "#48702e", "#365824"][i % 3]; P.blatt(abgang(ort([x, .08, y], [0, 1, 0], [0, 0, 1]), i * Z.GOLD + dreh, mi(1.38, .75, u) + P.zz(-.06, .06), .14), { l: L, b: L * .6, form: "verkehrt", bogen: mi(.3, -.25, u), falte: .14, mulde: .24, knitter: .04, farbe: [hell(c, .22), c, c], unten: hell(c, .28), ader: "laengs", adern: 3, stark: .35, glanz: .6, durch: .25, nu: 12, nv: 4 }); } };
  rosette(0, 0, klein ? 8 : 13, klein ? 1.15 : 1, .4); if (!klein) { rosette(-2.7, -1.3, 9, .72, 2.1); rosette(2.4, -1.9, 7, .6, 4); }
  const streck = weich(0, .5, s), welk = v > .25 && s <= .1, o = v > .25 ? 0 : weich(.3, 1, b) * auf;
  /* Röhre um die Achse von M: maß(t, w) → [Höhe, Halbmesser, Drehung], t = 0 Grund, 1 Rand */
  const roehre = (M, nT, nW, mass, aussen, innen, opt) => { const S = Z.S(M); P.netz(nT + 1, nW + 1, (i, j) => { const w = j / nW * TAU, [x, r, d] = mass(i / nT, w), a = w + d, c = Math.cos(a) * r, e = Math.sin(a) * r; return [0, 1, 2].map(k => M.p[k] + M.T[k] * x + M.N[k] * c + S[k] * e); }, (i, j) => { const t = i / nT, w = j / nW * TAU; return { u: t, v: j / nW - .5, q: 0, c: Z.F(aussen(t, w)), cu: Z.F((innen || aussen)(t, w)), ca: Z.F("#0e1760") }; }, [0, 1, 0], { zu: true, ton: .5, ...opt }); };
  const tri = w => { const p = (w * 5 / TAU) % 1; return 1 - Math.abs(2 * p - 1); };
  /* Umriss des Trichters über die Höhe 0..1 */
  const prof = h => { const L = [[0, .26], [.14, .44], [.34, .62], [.55, .88], [.75, 1.08], [.9, 1.2], [1, 1.26]]; let i = 0; while (i < L.length - 2 && L[i + 1][0] < h) i++; const [a, p] = L[i], [c, q] = L[i + 1]; return mi(p, q, klemm((h - a) / (c - a))); };
  const bluete = (M, L, o, welk) => {
    const nW = klein ? 10 * P.t(5, 4) : 10 * P.t(12, 3), nT = klein ? P.t(12, 7) : P.t(22, 7), knospe = o < .08;
    const mass = (t, w) => {
      const f = tri(w), rippe = 1 - .10 * (1 - f) * weich(.15, .5, t);
      if (welk) { const x = L * .92 * t; return [x, G * mi(.3, .55, Math.sin(Math.min(1, t * 1.25) * Math.PI)) * (1 - .8 * weich(.66, 1, t)) * (1 + .22 * Math.sin(w * 9 + t * 11) * weich(.1, .4, t)), t * t * 1.6]; }
      const xm = L * (mi(.93, .76, o) + mi(.07, .24, o) * Math.pow(f, 1.35) + .018 * o * Math.pow(Math.max(0, 1 - f * 4), 2)), x = t * xm, h = x / L;
      if (knospe) return [x, G * (prof(h * .7) * mi(1, .08, weich(.55, 1, h))) * (1 + .14 * Math.cos(w * 5) * weich(.3, .7, h)) * .92, h * 2.2];
      const saum = weich(.72, 1, h), r = G * (prof(h) * mi(.72 - .42 * saum, 1, o) + saum * saum * o * 1.05 * (.3 + .7 * f * (2 - f))) * rippe;
      return [x - .5 * G * o * saum * saum * saum * Math.pow(f, 1.2), r, (1 - o) * h * h * 1.5];
    };
    const aussen = (t, w) => { if (welk) return misch(misch("#b98a48", "#cfa763", .5 + .5 * Math.sin(w * 5 + t * 7)), "#2b3474", weich(.66, .82, t)); const f = tri(w), streif = Math.max(Math.pow(f, 5), .7 * Math.exp(-Math.pow((f - .48) * 14, 2))); /* außen olivgrüne Streifen vom Grund bis unter die Zipfel */ return misch(misch(misch("#525e2e", "#152585", weich(.08, .4, t)), "#2148cf", weich(.45, .95, t)), "#66742a", .9 * streif * weich(.86, .5, t)); };
    const innen = (t, w) => { if (welk) return "#8a6a3a"; let c = misch(misch("#0d155e", "#1a2fb4", weich(.2, .6, t)), "#2752e6", weich(.66, .95, t));
      /* Tüpfelreihen und helle Bahnen im Schlund */
      c = misch(c, "#8fa0e8", .45 * Math.pow(tri(w), 8) * weich(.55, .3, t) * weich(.05, .2, t)); const fl = Math.sin(w * 25 + Math.sin(t * 31) * 2) * Math.sin(t * 46 + w * 7); return misch(c, "#060a34", weich(.25, .7, fl) * weich(.25, .4, t) * weich(.78, .55, t)); };
    roehre(M, nT, nW, mass, aussen, innen, { glanz: welk ? .1 : .3, durch: welk ? .5 : .55, flatter: .12 });
    /* Kelch: eng anliegende Röhre mit fünf spitzen Zähnen zwischen den Zipfeln */
    const Lk = L * .50; roehre(M, P.t(8, 4), nW, (t, w) => { const f = 1 - tri(w), x = t * Lk * (.62 + .38 * Math.pow(f, 3)), [, r] = mass(klemm(x / (L * (welk ? .92 : mi(.93, .82, o)))), w), d = mass(klemm(x / L), w)[2]; return [x - .04, r * (1 + .05) + .045 + .07 * weich(.6, 1, t), d]; }, (t, w) => welk ? misch("#8a8a48", "#a98c4c", t) : misch(misch("#5f7a3c", "#6d8a44", t), "#3a3458", .55 * Math.pow(1 - tri(w), 8)), () => "#5d7440", { glanz: .25, durch: .4 });
    if (o > .12) { const m = schiebe(M, L * .1); P.faeden(m, { n: 5, l: L * .42, d: .04, von: .08, spreiz: .2, bogen: .05, farbe: "#c9d0ea", kopf: { r: .065 * G, l: .5, farbe: "#e9e2b0" } }); const E = P.stiel([m.p, schiebe(m, L * .5).p], { r: .06, farbe: "#b9c4dc", seiten: 6, glieder: 3 }).bei(1); for (const a of [0, Math.PI]) { const q = abgang(E, a + .6, .9); P.stiel(stengel(q.p, q.T, .3 * G, { bieg: 1.4, zu: Z.v.m(q.N, -1) }), { r: .05 * G, farbe: "#f1efe4", seiten: 5, glieder: 4 }); } }
  };
  const triebe = [[0, 0, [.08, 1, .42], 1, 0]]; if (!klein) triebe.push([-2.7, -1.3, [-.22, 1, .06], .74, 1]);
  for (const [x, y, ri, k, nr] of triebe) {
    const h = (nr ? .9 : 1.5) * mi(.5, 1, g) + streck * (nr ? 3 : 4.2), B = stengel([x, .1, y], ri, h, { bieg: .14, zu: [ri[0], 0, ri[2]], wackel: .03, z });
    P.stiel(B, { r: [.21 * G, .24 * G], farbe: s > .3 ? ["#6e6a3c", "#8a7a48"] : ["#5d7a38", "#66703f"], seiten: 8, glieder: 6 });
    /* ein Paar kleine Stängelblätter */
    for (const a of [1.3, 4.44]) P.blatt(abgang(B.bei(.55), a, .75, .17), { l: 1.6 * k * mi(.6, 1, g), b: .5 * k, form: "lanzett", bogen: -.15, falte: .25, farbe: "#557c33", ader: "laengs", adern: 3, glanz: .35, nu: 5, nv: 1 });
    const M = B.bei(1), L = 5.6 * (klein ? 1.25 : 1) * k * mi(.55, 1, g) * mi(.8, 1, weich(0, .5, b));
    if (!nr) P.merke(schiebe(M, L * .78).p);
    if (s > .1) {
      /* Kapsel im bleichen Kelch, reif oben zweiklappig offen */
      const Lk = 2.1 * k, offen = weich(.4, .9, s); P.koerper(M, { profil: [[0, .24], [.5, .42], [1.3, .44], [Lk, .36]].map(([t, r]) => [t * k, r * G * k]), form: (u, w) => [1 + .08 * Math.cos(w * 5), u > .9 ? .8 * k * Math.pow(Math.max(0, Math.cos(w * 5)), 3) : 0], farbe: ["#8c8350", "#b09a5c", "#c2a866"], innen: "#8a7440", seiten: 30, glieder: 8, glanz: .15 });
      P.koerper(schiebe(M, .8 * k), { profil: [[0, .2], [1, .33], [2.4, .27], [3.1, .12], [3.5, .02]].map(([t, r]) => [t * k, r * G * k]), form: (u, w) => [1, u > .75 ? (u - .75) * 1.2 * offen * Math.abs(Math.cos(w)) : 0], farbe: ["#a58a4a", "#c49c58", "#a9854a"], seiten: 14, glieder: 10, glanz: .25 });
      if (offen > .3) for (let j = 0; j < 2; j++) P.blatt(Z.abgang(schiebe(M, 3.9 * k), j * Math.PI, .3, .06), { l: .8 * k, b: .26 * k, form: "spitz", bogen: .9 * offen, mulde: .8, farbe: "#b8955a", ader: "nein", nu: 4, nv: 2 });
      continue; }
    bluete(M, L, nr ? o * weich(.75, 1, b) : o, welk);
  }
} });
