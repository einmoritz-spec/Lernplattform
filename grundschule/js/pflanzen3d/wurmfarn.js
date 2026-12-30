/* Echter Wurmfarn, Dryopteris filix-mas: Trichter aus einfach gefiederten Wedeln, Fiedern tief eingeschnitten, Stiele mit braunen Spreuschuppen. Im Frühling eingerollte Schnecken, im Herbst gelbbraun */
Pflanze3D.art("wurmfarn", { h: 95, nah: 45, blick: [22, 62, 12], blatt: [0, 6, 4], blattnah: 22, bau(P, { g, b, s, monat, klein }) {
  const Z = Pflanze3D, { v, ort, stengel, abgang, schiebe, mi, hell, misch, weich, GOLD, bahn } = Z, fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]), roll = 1 - weich(.25, .95, g), welk = weich(.05, .6, s), gr = misch(misch("#79a83e", "#48772c", weich(.6, 1, g)), monat > 9 ? "#a8954a" : "#8a6a38", welk);
  P.koerper(fuss, { profil: [[-.5, 2.6], [1.5, 2.4], [3.4, 1.2], [4, 0]], farbe: ["#4a3420", "#6b4a2a"], ader: "rau", stark: .8 });
  const schuppen = (B, bis, n, r0) => { for (let i = 0; i < n; i++) { const u = P.z() * bis, o = B.bei(u), q = abgang(o, P.zz(0, 6.28), P.zz(.35, .8), r0); P.blatt(q, { l: P.zz(.8, 1.7) * (1 - u * .4), b: .28, form: "lanzett", farbe: ["#8a5a2c", "#a8733c"], ader: "laengs", adern: 3, bogen: P.zz(-.4, .4), nu: 3, nv: 1, durch: .6, glanz: .1 }); } };
  const n = klein ? 8 : 11; for (let i = 0; i < n; i++) {
    const a = i / n * 6.283 + P.zz(-.2, .2), innen = i % 3 === 0, L = (innen ? 84 : 96) * P.zz(.86, 1.05) * mi(.45, 1, weich(.1, .9, g)), w = (innen ? .24 : .42) + P.zz(-.05, .08), zu = [Math.cos(a), 0, Math.sin(a)], st = welk * P.zz(.3, .8);
    /* Mittelrippe, bei jungen Wedeln oben eingerollt */
    let P0 = [zu[0] * 1.4, 1.5, zu[2] * 1.4], T = v.e([zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)]), Q = [P0]; const k = v.e(v.x(T, zu)), N = 36, ab = 1 - .42 * roll; for (let j = 1; j <= N; j++) { const u = j / N, r = u > ab ? (u - ab) / (1 - ab) : 0; T = Z.dreh(T, k, (.58 + st) / N * (.35 + 1.5 * u) * (1 - roll * .8) - (roll > .05 ? r * roll * 1.05 : 0)); P0 = v.p(P0, T, L / N * (1 - .72 * r * roll)); Q.push(P0); }
    const B = bahn(Q, v.m(zu, -1)); P.stiel(B, { r: u => mi(.42, .08, Math.pow(u, .7)) * (1 + roll * .6), farbe: ["#8a6a3a", misch(gr, "#a09a58", .5), gr], rillen: 3, glieder: klein ? 14 : 34, seiten: 7 }); if (!klein) schuppen(B, roll > .3 ? 1 : .42, roll > .3 ? 110 : 60, .3);
    if (roll > .92) continue;
    /* Fiedern: je Seite etwa 26, unten kürzer, in der Mitte am längsten. Jede ist fast bis zur Rippe in stumpfe Läppchen geteilt */
    const F = klein ? 15 : 25, br = Math.min(L * .125, 12) * mi(.3, 1, 1 - roll);
    for (let j = 0; j < F; j++) { const u = mi(.19, .985, (j + .3) / F), t = (u - .19) / .81, l = br * Math.pow(Math.sin(Math.PI * Math.pow(mi(.09, .97, t), .74)), .72) * P.zz(.94, 1.05) * (u > ab ? .4 : 1), o = B.bei(u); if (l < .4) continue;
      for (const se of [-1, 1]) { const S = Z.S(o), T2 = v.e(v.p(v.m(S, se), o.T, mi(.10, .62, t * t))), r = { p: v.p(o.p, o.T, se * .12), T: T2, N: v.e(v.p(o.N, T2, -v.k(o.N, T2))) }, c = misch(gr, P.z() > .5 ? "#5a8a34" : "#3f6c28", .25 * P.z() * (1 - welk)), nl = klein ? 5 : Math.max(5, Math.round(l * 1.15)), U = [[0, .5]];
        for (let e = 0; e < nl; e++) { const x = .02 + .93 * e / nl, d = .93 / nl, y = Math.pow(1 - Math.pow((e + .5) / nl, 1.7), .72); U.push([x + d * .06, y * .32], [x + d * .16, y * .95], [x + d * .66, y * .98], [x + d * .92, y * .70]); } U.push([1, 0]);
        P.blatt(r, { l, b: Math.min(l * .27, 2.6) * (klein ? 1.35 : 1), umriss: klein ? null : U, form: "lanzett", bogen: .30 + st * .8 + P.zz(-.1, .15), falte: .12, mulde: -.12, dreh: se * P.zz(-.1, .25), farbe: [Z.dunkel(c, .06), c, hell(c, .08)], unten: hell(c, .15), ader: "fieder", adern: nl, stark: .35, aderfarbe: hell(c, .28), glanz: .3, durch: .65, nv: 1, nu: 5, streu: .45, flatter: .4 }); } }
  }
} });
