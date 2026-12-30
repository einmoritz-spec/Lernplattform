/* Alpen-Aster, Aster alpinus: Büschel aus weich behaarten spateligen Grundblättern, aufrechte Stängel mit wenigen schmalen Blättern und je einem einzigen großen Korb: viele schmale violettblaue Zungen um eine gewölbte goldgelbe Mitte */
Pflanze3D.art("alpenaster", { h: 14, nah: 5.6, blatt: [1.5, 2.2, 3], blattnah: 7.5, bau(P, { b, v, s, g, auf, sorte, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD, TAU } = Z, z = () => P.z(), fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]);
  const reif = weich(.1, .5, s); if (s > .1) b = v = 1; const gr = c => misch(c, "#94855a", reif * .65), GR = ["#547a3c", "#618645", "#4a6e38", "#6c8a50"];
  const haar = (n, l = .16) => klein ? null : { n, l, r: .0038, farbe: "#e6ecdc" };
  /* Spatelblatt: schmaler Stiel, vorn breit und stumpf */
  const blatt = (r, L, B, o = {}) => { const c = gr(GR[Math.floor(z() * 4)]); P.blatt(r, { l: L, b: B, form: x => (.16 + .84 * weich(.12, .68, x)) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, x - .68) / .32, 2))), bogen: P.zz(.3, .9) + reif * .5, falte: .28, mulde: .05, dreh: P.zz(-.3, .3), seit: P.zz(-.15, .15), farbe: [hell(c, .2), c, c], unten: hell(c, .22), ader: "fieder", adern: 4, stark: .3, aderfarbe: hell(c, .35), flaum: .55, glanz: .2, durch: .45, nu: klein ? 5 : 9, nv: 2, haare: haar(9), ...o }); };
  const n = klein ? 18 : 24; for (let i = 0; i < n; i++) { const u = (i + .5) / n, a = i * GOLD + P.zz(-.2, .2); blatt(abgang(schiebe(fuss, .15), a, mi(1.3, .4, u) + P.zz(-.12, .12), .25), mi(5.6, 4.2, u) * P.zz(.85, 1.15) * mi(.55, 1, g) * (klein ? 1.18 : 1), P.zz(1.05, 1.35) * (klein ? 1.6 : 1)); }
  const lila = v > .5 ? ["#9a8cae", "#8a7a9c", "#86707c"] : [["#c9b8ea", "#a58cda", "#977bd0"], ["#c0bcec", "#9894d8", "#8a84d0"], ["#d4b9e8", "#b58ad4", "#a878c8"]][sorte % 3];
  /* ---------- Korb ---------- */
  const kopf = (K, G, haupt) => {
    const o = b * mi(.04, 1, auf), R = .66 * G * mi(.7, 1, weich(0, .6, b));
    /* Hülle: behaarte, schmale Blättchen mit rötlicher Spitze in zwei Reihen */
    P.koerper(schiebe(K, -.12 * G), { profil: [[0, .1 * G], [.16 * G, R * .8], [.42 * G, R * 1.02], [.55 * G, R * .9], [.56 * G, 0]], farbe: gr("#6c8448"), seiten: 14, glieder: 6, flaum: .7 });
    for (const [nn, l, ho, ab, ww] of klein ? [[11, .85, .04, .8, mi(.25, 1.25, o)]] : [[17, .95, .0, .78, mi(.2, 1.35, o)], [15, .78, .17, .9, mi(.1, 1.0, o)]]) P.kranz(schiebe(K, ho * G), { n: nn, l: l * G * (b < .4 ? 1.12 : 1), b: .24 * G, ab: ab * R, winkel: b < .05 ? .24 : ww, bogen: b < .4 ? -.45 : .12 + v * .4, form: "lanzett", farbe: [gr("#78904c"), gr("#6d8442"), misch("#8a5a78", "#8c7450", reif)], ader: "nein", nu: 4, nv: 1, flaum: .9, wirr: .2, versatz: ho * 9 });
    if (!klein) P.haare({ n: 90, l: .17, r: .004, farbe: "#dfe6d4" }, 1, () => abgang(schiebe(K, P.zz(.05, .45) * G), z() * TAU, 1.3, R * 1.02));
    if (s > .1) { const m = klein ? 36 : 200, C = schiebe(K, .45 * G); for (let i = 0; i < m; i++) { const q = Math.sqrt((i + .5) / m), e = abgang(C, i * GOLD, q * 1.35, q * R * .75), L = P.zz(.7, .95) * G; P.stiel([e.p, schiebe(e, L * .5).p, schiebe(e, L).p], { r: klein ? .045 : .009, farbe: ["#a88c5c", "#d9cba6", "#f1ebda"], seiten: 3, glieder: 2, durch: .9 }); if (!klein) P.stiel([schiebe(e, L * .6).p, schiebe(e, L * .92, .12).p], { r: .006, farbe: "#ece4cf", seiten: 3, glieder: 1, durch: .9 }); } return; }
    if (b < .05) { P.kranz(schiebe(K, .45 * G), { n: klein ? 12 : 26, l: .75 * G, b: .2 * G, ab: R * .7, winkel: -.25, bogen: -.35, form: "zunge", farbe: ["#c8b8d8", lila[1], lila[2]], ader: "nein", nu: 4, nv: 1, wirr: .15 }); return; }
    /* Zungen in zwei Lagen: sehr schmal, gerade, vorn stumpf mit kleiner Kerbe */
    const wz = mi(.06, 1.45, o), zunge = [[0, .45], [.1, .6], [.4, .95], [.7, 1], [.88, .86], [.96, .62], [1, .3], [.975, 0]];
    for (const [nn, l, ho, dw, vs] of klein ? [[17, 1.95, .46, 0, 0]] : [[24, 1.75, .46, .04, 0], [21, 1.62, .52, -.14, .5]]) for (let i = 0; i < nn; i++) {
      const q = abgang(schiebe(K, ho * G), i * TAU / nn + vs * TAU / nn + P.zz(-.08, .08), wz + dw * o + P.zz(-.09, .09) + v * P.zz(-.1, .65), R * .92);
      P.blatt(q, { l: l * G * P.zz(.9, 1.08) * mi(.55, 1, weich(0, .8, b)) * (1 - .25 * v), b: (klein ? .46 : .235) * G, umriss: klein ? null : zunge, form: "zunge", bogen: mi(-.3, P.zz(-.05, .28), o) + v * P.zz(.8, 2), dreh: P.zz(-.25, .25) + v * P.zz(-1.2, 1.2), seit: P.zz(-.14, .14), mulde: .25, farbe: lila, unten: hell(lila[0], .15), ader: "laengs", adern: 3, stark: .22, aderfarbe: misch(lila[2], "#4a3a9a", .35), glanz: .18, durch: .7, nu: 7, nv: 1, streu: .3 }); }
    /* gewölbte Mitte */
    const c = v > .5 ? ["#b07c24", "#8c5a2c", "#7a4c34"] : ["#e0a012", "#f2b815", "#fbcf20"];
    P.polster(schiebe(K, .46 * G), { radius: R * .95, hoch: .5, n: klein ? 36 : 110, farbe: c, offen: .65 * b, groesse: 1.05, hoehe: 1.15 });
  };
  /* ---------- Stängel: [Richtung, Höhe, Neigung, 0 offen | 1 Knospe] ---------- */
  const T = klein ? [[.3, .66, .05, 0]] : [[.3, 1, .05, 0], [2.6, .8, .34, 0], [4.9, .72, .36, 0], [1.4, .55, .55, 1]];
  T.forEach(([a, h, w, kn], k) => { const zu = [Math.cos(a), 0, Math.sin(a)], H = 12.6 * h * mi(.45, 1, g), B = stengel([zu[0] * .5, 0, zu[2] * .5], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: -w * .55 + P.zz(.0, .1), zu: k ? zu : [.4, 0, 1], wackel: .035, z });
    P.stiel(B, { r: klein ? [.2, .16] : [.13, .1], farbe: [misch(gr("#66803f"), "#7a4c48", .45), gr("#6c8644"), gr("#728c4a")], flaum: .6, glanz: .15, haare: haar(30, .2) });
    const m = klein ? 5 : 6; for (let i = 0; i < m; i++) { const u = i / m; blatt(abgang(B.bei(.14 + u * .7), i * GOLD + a, mi(.8, .55, u), .06), mi(2.8, 1.5, u), mi(.55, .34, u) * (klein ? 1.5 : 1), { form: "lanzett", bogen: P.zz(.0, .5), haare: null, flaum: .7, nu: 5, nv: 1 }); }
    const E = B.bei(1), K0 = stengel(E.p, E.T, .7, { bieg: kn ? .05 : k ? .3 : .55, zu: [zu[0] * .3, 0, 1] }); P.stiel(K0, { r: klein ? [.17, .2] : [.1, .14], farbe: gr("#728c4a"), flaum: .7, glieder: 4 }); const K = K0.bei(1);
    if (!k) P.merke(schiebe(K, .5).p);
    if (kn && b >= .05 && s <= .1) { const alt = b; b = alt > .9 ? .02 : 0; kopf(K, .9); b = alt; } else kopf(K, (klein ? 2.35 : k ? .94 : 1.08), !k); });
} });
