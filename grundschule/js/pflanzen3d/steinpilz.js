/* Steinpilz, Boletus edulis: dicker, polsterförmiger brauner Hut mit hellem Saum, darunter Röhren statt Lamellen (jung weiß, dann gelbgrün), bauchiger heller Stiel mit feinem weißem Netz. Jung fast kugelig auf tonnenförmigem Stiel */
Pflanze3D.art("steinpilz", { h: 16, nah: 12, blick: [0, 11, 0], blatt: [0, 7.5, 1], blattnah: 7, bau(P, { g, b, v, klein }) {
  const Z = Pflanze3D, { v: V, ort, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD, TAU } = Z;
  const einer = (x, zz, gr, auf, nei, dre) => {
    const H = mi(5.0, 9.6, auf) * gr, R = mi(2.9, 6.3, auf) * gr, W = mi(3.6, 4.7, auf) * gr, a = P.zz(0, TAU), T = V.e([Math.sin(dre) * nei, 1, Math.cos(dre) * nei]), F = ort([x, -.4 * gr, zz], V.e([T[0] * .8, 1, T[2] * .8]), [0, 0, -1]);
    /* Stiel: keulig bis tonnenförmig, oben das erhabene Netz */
    const rs = u => gr * (mi(mi(2.4, 2.35, auf), mi(1.8, 1.95, auf), u) + mi(.8, 1.15, auf) * Math.sin(Math.PI * Math.pow(Math.min(1, u * 1.02), .55)) * (1 - u * .75)) * Math.sqrt(1 - .62 * Math.pow(1 - Math.min(1, u / .16), 2)), L = H + .9 * gr;
    const netz = (u, w) => { const n = 34, k = u * L / gr * 1.5, d1 = Math.abs(((w / TAU * n + k + .34 * Math.sin(k * 2.1 + w * 3) + .2 * Math.sin(w * 11 + k * 3)) % 1 + 1) % 1 - .5), d2 = Math.abs(((w / TAU * n - k + .34 * Math.sin(k * 1.7 - w * 2 + 2) + .2 * Math.sin(w * 9 - k * 4)) % 1 + 1) % 1 - .5); return Math.max(weich(.20, .02, d1), weich(.20, .02, d2)) * weich(.28, .62, u); };
    const prof = []; for (let i = 0; i <= 28; i++) prof.push([i / 28 * L, rs(i / 28)]);
    P.koerper(F, { profil: prof, form: (u, w) => [1 + .03 * Math.sin(w * 2 + a) + .015 * Math.sin(w * 5 + u * 4) + (klein ? 0 : .007 * netz(u, w)), 0], farbe: (u, w) => { const c = misch(misch("#e6dcc4", "#cdb084", weich(.05, .55, u) * .85), "#b8935f", .42 * weich(.6, .95, u) * auf + .13 * Math.sin(w * 3 + a + u * 5) + .20 * Math.max(0, Math.sin(w * 23 + 2 * Math.sin(u * 7 + w * 4))) * weich(.15, .5, u)); return klein ? misch(c, "#f4ecd8", .25) : misch(c, "#f7f0de", netz(u, w) * .42); }, seiten: klein ? 16 : 170, glieder: klein ? 8 : 96, glanz: .12, flaum: .12, durch: .06 });
    /* Röhrenschicht: polsterig, am Stiel eingesenkt */
    const K = ort(schiebe(F, L - .55 * gr).p, T, [0, 0, -1]), por = misch(misch("#f2ebd6", "#e3d898", weich(.3, .9, auf)), "#b0a452", weich(.0, .9, v) * .7), y0 = mi(-.5, -.75, auf) * gr;
    P.koerper(K, { profil: [[.55 * gr, 1.2 * gr], [y0 * .65, rs(1) * 1.08], [y0 * 1.35, R * .52], [y0 * 1.12, R * .78], [y0 * .1, R * .955]], farbe: [dunkel(por, .25), por, por, por, dunkel(por, .08)], seiten: klein ? 18 : 64, glieder: klein ? 5 : 14, glanz: .05, ader: "tupfen", adern: 78, stark: .35, aderfarbe: dunkel(por, .35) });
    /* Hut: halbkugelig bis polsterförmig, schwach höckerig, heller Saum, Mitte dunkler */
    const ex = mi(.62, .60, auf), pr = [[y0 * .62, R * .90], [y0 * .74, R * .965], [y0 * .30, R * 1.0]]; const n = 13; for (let i = 1; i <= n; i++) { const w = i / n * Math.PI / 2; pr.push([y0 * .3 + (W - y0 * .3) * Math.pow(Math.sin(w), 1.22), R * Math.pow(Math.cos(w), ex) || 0]); } pr[pr.length - 1][1] = 0;
    const braun = misch(["#7b5232", "#866040", "#6f492c"][P.z() * 3 | 0], "#9a7448", (1 - auf) * .25);
    P.koerper(K, { profil: pr, form: (u, w) => [1 + (.022 * Math.sin(w * 2 + a) + .014 * Math.sin(w * 5 + a * 3)) * (1 - u * .6), gr * .10 * u * (Math.sin(w * 3 + a) * .5 + Math.sin(w * 4 + u * 7 + a)) * weich(1, .8, u)], farbe: (u, w) => { const f = misch(misch("#a37a4e", braun, weich(.18, .55, u)), dunkel(braun, .22), weich(.6, 1, u) * .75), fl = .5 + .5 * Math.sin(w * 3 + u * 9 + a) * Math.sin(w * 2 - u * 5 + a * 2); return misch(misch(f, "#a98154", fl * .20 * (1 - u * .5)), "#ecdcb8", weich(.19, .13, u) * .72); }, seiten: klein ? 26 : 96, glieder: klein ? 14 : 44, glanz: .40, flaum: .14, durch: .05, ader: "nein" });
    if (!klein && gr === 1) P.blick = schiebe(K, 0).p;
  };
  const auf = weich(.15, 1, g) * .45 + .55 * b; einer(0, 0, 1, auf, -.05, 1.2); if (!klein) einer(-7.6, 2.6, .72, auf * .12, .10, -1.4);
} });
