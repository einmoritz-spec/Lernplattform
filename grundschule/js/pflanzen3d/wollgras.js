/* Scheuchzers Wollgras, Eriophorum scheuchzeri: lockerer Trupp dünner, runder Halme mit schmalen Blättern am Grund, je Halm ein Ährchen. Zur Blüte klein und graugrün mit gelben Staubbeuteln, zur Fruchtzeit ein kugeliger, schneeweißer Wollschopf, weithin sichtbar am Rand der Bergseen */
Pflanze3D.art("wollgras", { h: 28, nah: 7, blatt: [0, 6, 3], blattnah: 11, bau(P, { g, b, v, s, klein, monat }) {
  const Z = Pflanze3D, { v: V, ort, stengel, bahn, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD } = Z, z = () => P.z();
  const G = klein ? 1.7 : 1, W = mi(.45, 1, g), wolle = weich(.08, .3, s), flaum = Math.max(wolle, weich(.4, 1, v) * .3), herbst = weich(.25, .8, s) * (monat >= 8 ? 1 : .4);
  const gr = ["#4c7330", "#5a7e36", "#41662c"].map(c => misch(c, "#a58a3c", herbst * .75));
  /* Schmale, rinnige Blätter in Büscheln, die Spitzen oft bräunlich */
  const blatt = (fuss, a, w, L, i) => { const zu = [Math.cos(a), 0, Math.sin(a)], c = gr[i % 3], spitze = misch("#9a6a34", c, z() * .5);
    P.blatt(ort(fuss, [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], [-zu[0], .4, -zu[2]]), { l: L, b: klein ? .55 : .26, form: "gras", bogen: P.zz(.15, 1.1), bogenab: 2, falte: .55, dreh: P.zz(-.9, .9), seit: P.zz(-.2, .2), farbe: [misch(c, "#8a5a40", .45), c, c, spitze], unten: hell(c, .15), ader: "laengs", adern: 3, stark: .35, glanz: .35, durch: .7, nu: klein ? 5 : 9, nv: 1 }); };
  /* Ein Wollhaar: feines, leicht gebogenes Band vom Ährchengrund nach außen */
  const haar = (t, von, ri, L, dick, kamm = [0, 0, 0]) => { const kraus = f => [t.zz(-f, f) * L, t.zz(-f, f) * L * .7, t.zz(-f, f) * L], q = (a, weh) => V.p(V.p(V.p(von, ri, L * a), [0, -L * .2 * weh, 0]), kamm, L * weh), P4 = [von, V.p(q(.36, .12), kraus(.14)), V.p(q(.66, .45), kraus(.2)), V.p(q(.86, 1), kraus(.24))], quer = V.e(V.x(ri, [t.zz(-1, 1), t.zz(-1, 1), t.zz(-1, 1)])), ton = t.z(), c = Z.F(misch("#eae4d2", "#ffffff", ton)), aussen = Z.F(misch("#f2efe4", "#ffffff", ton));
    t.netz(4, 2, (i, j) => V.p(P4[i], quer, (j - .5) * dick * [1.3, 1.1, .7, .2][i]), (i) => ({ u: i / 3, v: 0, q: 0, c: i < 2 ? c : aussen }), [0, 1, 0], { glanz: 0, durch: 1, flaum: 1, flatter: .5 }); };
  /* drei Schöpfe: jeder etwas anders geformt und vom Wind zu einer Seite gekämmt */
  const schopf = (voll, form) => P.vorlage((t, r) => {
    const R = mi(.45, 1.85, voll) * (klein ? 1.85 : 1), M = [0, R * .72, 0], kamm = [[.34, .05, .05], [.2, .16, -.12], [.46, -.08, .1]][form], breit = [1.08, .94, 1.14][form], hoch = [.92, 1.12, .88][form], fx = t.zz(0, 6.28);
    /* weicher, unregelmäßiger Kern aus Bäuschen, damit der Schopf auch von weitem rein weiß bleibt */
    const bausch = (m, q) => t.koerper(ort([m[0], m[1] - q, m[2]], [0, 1, 0], [0, 0, 1]), { profil: [[0, .02], [q * .3, q * .72], [q, q], [q * 1.7, q * .72], [q * 2, .02]], form: (u, w) => [1 + .2 * Math.sin(w * 4 + u * 9 + fx) * Math.sin(u * 3.14), q * .12 * Math.sin(w * 3 + fx) * Math.sin(u * 3.14)], farbe: "#f6f3e8", seiten: klein ? 6 : 10, glieder: 5, glanz: 0, durch: 1, flaum: 1 });
    bausch(M, R * .42); for (let i = 0, n = klein ? 0 : 6; i < n; i++) { const a = i * GOLD + fx, y = t.zz(-.35, .6); bausch(V.p(M, [Math.cos(a) * breit + kamm[0], y * hoch, Math.sin(a) * breit], R * .34), R * t.zz(.17, .27)); }
    /* außen herum die Haare: vom Kern weg, in lockeren Strähnen */
    const n = Math.round((klein ? 90 : 960) * mi(.4, 1, voll)); for (let i = 0; i < n; i++) { const y = 1 - 1.86 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * GOLD, straehne = 1 + .2 * Math.sin(a * 3 + y * 5 + fx) * Math.sin(y * 7 + fx), ri = V.e([Math.cos(a) * q * breit + t.zz(-.35, .35), y * hoch + t.zz(-.15, .3), Math.sin(a) * q * breit + t.zz(-.35, .35)]);
      haar(t, V.p(M, ri, R * t.zz(.2, .42)), ri, R * t.zz(.45, .95) * straehne * (y < -.4 ? .8 : 1), klein ? .2 : .026, kamm); }
    /* unten laufen die Haare zum Halm zusammen */
    for (let i = 0; i < (klein ? 8 : 60); i++) { const a = i * GOLD, ri = V.e([Math.cos(a) * .7, t.zz(.35, 1), Math.sin(a) * .7]); haar(t, [0, .1, 0], ri, R * t.zz(.6, .95), klein ? .16 : .022); }
    /* braungrüne Tragschuppen am Grund */
    t.kranz(r, { n: 6, l: .4 * G, b: .2 * G, ab: .07, winkel: 1.25, bogen: -.3, form: "spitz", farbe: ["#6e7448", "#8a7e52"], ader: "nein", nu: 3, nv: 1 }); });
  /* Ährchen: eiförmig, dunkel graugrün, mit dachziegeligen Schuppen */
  const aehre = P.vorlage((t, r) => {
    const L = (b > .2 || v > 0 ? 1.45 : 1.05) * (klein ? 2.7 : 1), Rr = L * .24;
    t.koerper(r, { profil: [[-.05, .06], [L * .18, Rr], [L * .52, Rr * .95], [L * .82, Rr * .55], [L, .01]], farbe: ["#5a6a44", "#67745a", "#454e3a"], seiten: 9, glieder: 6, glanz: .2, flaum: .3 });
    const n = klein ? 6 : 18; for (let i = 0; i < n; i++) { const u = i / n, q = abgang(schiebe(r, L * (.04 + .7 * u)), i * GOLD, .55, Rr * (u < .5 ? .85 : .9 - u * .5)); t.blatt(q, { l: L * .34, b: L * .2, form: "spitz", bogen: -.45, farbe: [misch("#4a5236", "#8a7048", v), "#737a58", "#8a8a66"], ader: "nein", mulde: .3, nu: 3, nv: 1 }); }
    if (b > .15 && v < .9) for (let i = 0, m = klein ? 7 : 16; i < m; i++) { const q = abgang(schiebe(r, L * t.zz(.2, .9)), i * GOLD + 1, t.zz(.9, 1.3), Rr * .7), e = V.p(q.p, q.T, L * .42 * b * (1 - v * .5)); t.stiel([q.p, V.p(V.mi(q.p, e, .5), [0, 1, 0], .08 * G), e], { r: .014 * G, farbe: "#d8d8a8", seiten: 3, glieder: 2 }); t.kugel(ort(e, q.T), .055 * G, { hoch: 2.6, farbe: v > .4 ? "#a88a48" : "#f0d232", seiten: 4, glieder: 3 }); }
    if (v > .4) for (let i = 0; i < (klein ? 20 : 90); i++) { const a = i * GOLD, u = t.zz(.15, .85), ri = V.e([Math.cos(a), t.zz(.2, 1.2), Math.sin(a)]); haar(t, [Math.cos(a) * Rr * .7, L * u, Math.sin(a) * Rr * .7], ri, t.zz(.3, .7) * flaum * 2.4, klein ? .09 : .02); }
  });
  const koepfe = wolle > .02 ? [schopf(wolle, 0), schopf(wolle, 1), schopf(wolle, 2)] : null;
  /* Trupp: Halme aus kriechendem Wurzelstock, jeder mit kleinem Blattbüschel */
  const orte = klein ? [[0, .4, 1], [-3.4, -.6, .84], [3.1, -.3, .9], [-1.3, -1.6, .72], [5.0, .6, .66]] : [[0, .8, 1], [-4.2, -.8, .88], [3.8, -1.2, .94], [-1.6, -2.6, .76], [1.9, 2.4, .8], [-6.8, 1.4, .7], [6.6, 1.0, .72], [-2.8, 2.6, .62], [5.0, -3.4, .83], [-5.4, -3.2, .66], [1.0, -4.0, .96]];
  orte.forEach(([x, y0, h], i) => {
    const H = 26 * h * W * P.zz(.93, 1.07), zu = [x * .02 + P.zz(-.08, .08), 1, y0 * .02 + P.zz(-.07, .07)], B = stengel([x, 0, y0], zu, H, { bieg: P.zz(.02, .14), zu: [x || .5, 0, y0 || .5], wackel: .012, z });
    P.stiel(B, { r: klein ? [.19, .14] : [.11, .075], farbe: [misch("#7a6a40", gr[0], .4), misch("#668a3c", "#9a8440", herbst), misch("#7c9a4c", "#a89048", herbst)], seiten: 6, glieder: klein ? 6 : 12, glanz: .4 });
    /* ein Stängelblatt mit kurzer Scheide */
    if (!klein && i % 2 === 0) { const o = B.bei(P.zz(.14, .28)); P.blatt(abgang(o, i * 2.4, .28, .08), { l: H * .2, b: .2, form: "gras", bogen: .35, falte: .7, farbe: gr[1], ader: "nein", nu: 6, nv: 1 }); }
    for (let k = 0, n = klein ? 4 : 7; k < n; k++) blatt([x + P.zz(-.4, .4), 0, y0 + P.zz(-.4, .4)], k * GOLD + i, P.zz(.08, .7), P.zz(7, 17) * W * (k % 3 ? 1 : .7), i + k);
    const K = B.bei(1), r = ort(K.p, K.T, [0, 0, 1]); if (i === 0) P.merke(schiebe(K, wolle > .02 ? 1.1 : .7).p);
    if (g < .55) return;
    /* Schöpfe verschieden groß, leicht geneigt, alle vom selben Wind gekämmt */ if (koepfe) { const T = V.e(V.p(K.T, [P.zz(.0, .45), 0, P.zz(-.25, .25)])); P.setze(koepfe[i % 3], Z.rolle(ort(K.p, T, [0, 0, 1]), P.zz(-.5, .5)), [1.08, .9, .74, 1.0, .82, 1.14, .95, .7, .88, 1.02, .78][i] * P.zz(.95, 1.05)); } else P.setze(aehre, Z.rolle(r, P.zz(0, 6.28)), P.zz(.9, 1.1));
  });
} });
