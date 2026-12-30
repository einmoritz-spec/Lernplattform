/* Mehlprimel, Primula farinosa: kleine Rosette aus spatelförmigen, fein gekerbten Blättern, unten weiß bemehlt, ein dünner bepuderter Schaft mit flacher Dolde rosalila Blüten: tief herzförmig eingeschnittene Zipfel, gelber Schlund */
Pflanze3D.art("mehlprimel", { h: 15, nah: 5.5, blatt: [1.5, .5, 1.5], blattnah: 7, bau(P, { g, b, v, s, sorte, klein }) {
  if (v > 0 || s > 0) b = 1;
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich, GOLD, TAU } = Z, z = () => P.z(), G = klein ? 1.5 : 1;
  const F = [["#b46cc4", "#c382d2", "#d29cde"], ["#9c72c8", "#ad88d6", "#c2a2e2"], ["#c862b4", "#d67cc4", "#e298d2"]][sorte % 3];
  const n = klein ? 10 : 20; for (let i = 0; i < n; i++) { const u = i / n, L = mi(5.2, 2.6, u) * (klein ? 1.2 : 1) * P.zz(.85, 1.12) * mi(.6, 1, g), c = ["#4e7436", "#5a803e", "#446a30"][i % 3]; P.blatt(abgang(ort([0, .15 + u * .3, 0], [0, 1, 0], [0, 0, 1]), i * GOLD + .2, mi(1.35, .5, u) + P.zz(-.08, .08), .12), { l: L, b: L * .41, form: "spatel", zahn: klein ? null : { n: 9, tief: .07, art: "kerbe", ab: .4 }, bogen: mi(.3, -.2, u), falte: .15, mulde: -.15, farbe: (q, t) => misch(misch("#b9c596", c, weich(.02, .4, q)), "#c4cfa4", Math.max(0, 1 - Math.abs(t) * 9) * .6), unten: "#d9e0ce", adern: 7, stark: .5, glanz: .22, flaum: .15, nu: klein ? 7 : 10, nv: klein ? 2 : 3 }); }
  const H = (klein ? 8.5 : 11.6) * mi(.4, 1, g) * mi(.75, 1, weich(0, .6, b)) * (1 + .12 * weich(0, .5, s)), B = stengel([0, .4, 0], [.04, 1, .05], H, { bieg: .14, zu: [.6, 0, .6], wackel: .025, z });
  P.stiel(B, { r: klein ? [.36, .27] : [.19, .14], farbe: s > .3 ? ["#96905e", "#b0a878"] : ["#8a9a68", "#b6c2a0"], flaum: .65, seiten: 8 });
  const K = B.bei(1); P.kranz(K, { n: 6, l: .5 * G, b: .1 * G, ab: .07, winkel: 1.4, form: "lanzett", farbe: "#a9b590", ader: "nein", nu: 4, nv: 1, wirr: .3 });
  /* Saum: fünf schmale Zipfel, bis fast zur Mitte getrennt und tief herzförmig ausgerandet */
  const saum = (E, R, R0, nei, welk) => { const nW = klein ? 5 * P.t(8, 6) : 5 * P.t(18, 7), nR = klein ? P.t(4, 3) : P.t(8, 4), S = Z.S(E), dreh = z() * TAU, form = w => { const d = Math.abs(((w * 5 / TAU) % 1) - .5) * 2; return [(1 - .21 * Math.exp(-d * d * 32)) * (1 - .76 * Math.pow(d, 9)) * (1 + .05 * Math.exp(-(d - .45) * (d - .45) * 30)), d]; };
    P.netz(nR + 1, nW + 1, (i, j) => { const t = i / nR, w = j / nW * TAU, [f, d] = form(w), len = R * f * t, ne = nei * mi(.65, 1.1, Math.sqrt(t)), c = Math.cos(w + dreh), e = Math.sin(w + dreh), r = R0 + len * Math.sin(ne), x = len * Math.cos(ne) + .08 * R * Math.pow(d, 3) * t; return [0, 1, 2].map(o => E.p[o] + E.T[o] * x + E.N[o] * c * r + S[o] * e * r); },
      (i, j) => { const t = i / nR, w = j / nW * TAU, [, d] = form(w); let c = misch(F[0], misch(F[1], F[2], weich(.6, 1, t)), weich(.2, .6, t)); if (welk) c = misch(c, "#a89a92", .65); c = misch(c, dunkel(F[0]), .35 * Math.exp(-d * d * 120) * weich(.85, .4, t)); const gelb = welk ? 0 : weich(.29, .19, t), weiss = welk ? 0 : weich(.40, .28, t) * weich(.19, .27, t); return { u: t * Math.cos(w) * .6, v: t * Math.sin(w) * .6, q: 0, c: Z.F(misch(c, "#d9c8dc", .25)), cu: Z.F(misch(misch(misch(c, "#f6e8f2", weiss), "#f4c41c", gelb), "#8a8420", weich(.1, .02, t))), ca: Z.F("#a03c90") }; }, [0, 1, 0], { zu: true, glanz: .12, durch: .8, ton: .5 + .35 * z(), flatter: .3 }); };
  const dunkel = f => Z.dunkel(f, .3), N = klein ? 9 : 19, frucht = s > .1;
  for (let i = 0; i < N; i++) {
    const a = i * GOLD + .4, q = Math.sqrt((i + .4) / N), w = q * 1.42, offen = weich(0, .4, b * 1.45 - (1 - q) * .15 - q * .25), dir = [Math.sin(a) * Math.sin(w), Math.cos(w), Math.cos(a) * Math.sin(w)];
    const l = mi(1.55, 2.15, q) * (klein ? 1.15 : 1) * mi(.6, 1, offen) * (frucht ? 1.2 : 1), D = stengel(K.p, dir, l * P.zz(.9, 1.1), { bieg: .45, zu: [0, 1, .15], wackel: .03, z });
    P.stiel(D, { r: .045 * G, farbe: ["#a2af86", "#98a478"], flaum: .5, seiten: klein ? 4 : 5, glieder: klein ? 3 : 5 }); const M = D.bei(1), k = G * P.zz(.9, 1.08), kelch = frucht ? ["#9c905e", "#b4a270"] : ["#a4b286", "#6c6a58"];
    P.koerper(M, { profil: [[-.03, .045], [.1, .13], [.35, .155], [.55, .14]].map(e => e.map(t => t * k)), form: (u, t) => [1 + .09 * Math.cos(t * 5), u > .9 ? .17 * k * Math.pow(Math.max(0, Math.cos(t * 5)), 2) : 0], farbe: (u, t) => misch(Z.verlauf(kelch, u), "#cfd6bc", .5 * Math.max(0, -Math.cos(t * 5))), innen: "#a4b286", seiten: klein ? 10 : 15, glieder: klein ? 3 : 4, flaum: .4 });
    if (frucht) { P.koerper(schiebe(M, .2 * k), { profil: [[0, .11], [.4, .13], [.75, .09], [.85, .01]].map(e => e.map(t => t * k)), farbe: s > .5 ? "#b08e54" : "#90a060", seiten: 8, glieder: 5 }); continue; }
    if (v > .85) continue;
    if (offen < .1) { P.koerper(schiebe(M, .38 * k), { profil: [[0, .09], [.3, .15], [.55, .11], [.66, .01]].map(e => e.map(t => t * k)), form: (u, t) => [1 + .12 * Math.cos(t * 5 + u * 3), 0], farbe: ["#8a6090", F[0]], seiten: 15, glieder: 5 }); continue; }
    const E = schiebe(M, .85 * k), R0 = .075 * k;
    P.koerper(schiebe(M, .3 * k), { profil: [[0, .09 * k], [.25 * k, .075 * k], [.55 * k, R0]], farbe: ["#b9a880", F[0]], innen: "#d9b020", seiten: 8, glieder: 3 });
    if (i === 0) P.merke(Z.v.p(K.p, [0, .9, .8]));
    saum(E, (v > .5 ? .45 : .72) * (klein ? 1.22 : 1) * k * mi(.7, 1, offen), R0, mi(.3, v > .5 ? .7 : 1.45, offen), v > .5);
  }
} });
