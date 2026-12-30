/* Gelber Enzian, Gentiana lutea: kräftiger, unverzweigter Stängel, große, bogennervige blaugrüne Blätter kreuzweise gegenständig. Nach oben werden sie zu gelbgrünen Schalen, in deren Achseln die goldgelben Sternblüten in dichten Quirlen übereinander stehen. Später trockene braune Fruchtstände */
Pflanze3D.art("gelberenzian", { h: 110, nah: 17, blatt: [0, 30, 10], blattnah: 46, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { v: V, ort, stengel, abgang, schiebe, mi, hell, dunkel, misch, weich, klemm, GOLD } = Z, z = () => P.z();
  const G = klein ? 2.6 : 1.3, W = mi(.4, 1, g), du = weich(.25, .7, s), H = 104 * mi(.3, 1, weich(.1, 1, g));
  const gr = ["#4f7f55", "#5a8a5a", "#46744c"].map(c => misch(c, ["#9a8448", "#8a7040", "#a89052"][Math.floor(z() * 3)], du));
  /* Grundblatt und Stängelblatt: breit elliptisch mit kräftigen Bogenadern, als gefaltete Fläche */
  const blatt = (r, L, br, o = {}) => { const c = o.c || gr[Math.floor(z() * 3)];
    return P.blatt(r, { l: L, b: L * br, form: u => Math.pow(Math.sin(Math.PI * Math.pow(u, o.schief ?? .86)), .82), bogen: o.bogen ?? P.zz(.4, .9) + du * .6, bogenab: 1.4, falte: o.falte ?? .30, mulde: o.mulde ?? .16, welle: [o.welle ?? .06, 2.2], knitter: du * .12, farbe: [hell(c, .08), c, dunkel(c, .04)], unten: hell(c, .18), ader: "laengs", adern: 7, stark: 1, aderfarbe: hell(c, .48), glanz: .34, durch: .55, nu: o.nu ?? (klein ? 8 : 14), nv: o.nv ?? (klein ? 2 : 4), streu: .4, stiel: o.stiel }); };
  const fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]);
  for (let i = 0, n = klein ? 4 : 8; i < n; i++) { const a = i * GOLD + .7, L = P.zz(29, 34) * W * (klein ? 1.1 : 1); blatt(abgang(schiebe(fuss, .5), a, P.zz(.62, 1.05), .8), L, P.zz(.52, .62), { stiel: { l: 4 * W, r: .45, farbe: "#8aa668", bieg: .1 }, bogen: P.zz(.45, .85) + du * .5, schief: 1.0 }); }
  const B = stengel([0, 0, 0], [.015, 1, 0], H, { bieg: .02, zu: [1, 0, .4], wackel: .006, z });
  P.stiel(B, { r: u => mi(1.4, .7, u) * (klein ? 1.5 : 1), farbe: du > .4 ? ["#8a7444", "#967c48", "#7e6638"] : ["#7d9c5a", "#8fac60", "#9ab462"], seiten: 14, glieder: 26, rillen: 14, glanz: .3 });
  /* Stängelblattpaare, ohne Stiel, sitzend und den Stängel halb umfassend */
  const paare = klein ? [[.14, 31], [.32, 27]] : [[.09, 32], [.19, 30], [.30, 27], [.40, 23]];
  paare.forEach(([u, L], k) => { for (const s2 of [0, 1]) blatt(abgang(B.bei(u), k * 1.571 + s2 * 3.1416 + .35, P.zz(.72, 1.0), .55), L * W * P.zz(.92, 1.08), .64, { bogen: P.zz(.35, .8) + du * .6 }); });
  /* Sternblüte: fünf bis sechs schmale, spitze Zipfel, flach ausgebreitet, fünf Staubblätter, flaschenförmiger Fruchtknoten */
  const stern = (offen, welk) => P.vorlage((t, r) => {
    const gelb = welk ? "#b89428" : "#ffdc00", n = klein ? 5 : 6;
    t.koerper(r, { profil: [[-.15, .13], [.15, .22], [.55, .24], [.7, .30]], farbe: ["#a8b050", welk ? "#a8892c" : "#f6dc10"], seiten: 7, glieder: 2 });
    t.kranz(schiebe(r, .62), { n, l: 2.3 * mi(.8, 1, offen), b: .60, ab: .22, winkel: mi(.22, 1.30, offen) + (welk ? .35 : 0), bogen: welk ? .7 : mi(-.1, .28, offen), umriss: [[0, .55], [.3, 1], [.65, .72], [1, 0]], farbe: welk ? ["#c2a030", "#a8782a"] : ["#fbd000", gelb, "#ffee20"], unten: welk ? "#a88c38" : "#f8e428", ader: "laengs", adern: 3, stark: .35, aderfarbe: "#eec000", durch: .7, glanz: .25, nv: 1, wirr: .18, mulde: .25 });
    if (klein) return;
    /* Fruchtknoten und Staubblätter */
    t.koerper(schiebe(r, .5), { profil: [[0, .16], [.5, .20], [1.1, .09], [1.4, .04]], farbe: ["#8fa23c", "#b4b440"], seiten: 6, glieder: 3 });
    if (offen > .6 && !welk) for (let i = 0; i < 5; i++) { const q = abgang(schiebe(r, .6), i * 1.256 + .5, .55, .12), E = V.p(q.p, q.T, t.zz(1.0, 1.35)); t.stiel([q.p, V.p(V.mi(q.p, E, .5), r.T, .15), V.p(E, r.T, .1)], { r: u => u > .72 ? .085 : .026, farbe: u => Z.F(u > .65 ? "#e0ac10" : "#f8e850"), seiten: 3, glieder: 4, stumpf: true }); }
  });
  const knospe = P.vorlage((t, r) => { t.koerper(r, { profil: [[-.1, .14], [.5, .30], [1.4, .34], [2.1, .18], [2.5, .02]], form: (u, w) => [1 + .1 * Math.cos(w * 5) * weich(.3, .8, u), 0], farbe: ["#8ea63e", "#b8b838", "#e2c424"], seiten: 8, glieder: 5, glanz: .3 }); if (!klein) t.kranz(r, { n: 2, l: 1.3, b: .6, ab: .14, winkel: .3, bogen: -.25, form: "spitz", farbe: "#86a048", ader: "nein", nu: 3, nv: 1 }); });
  const kapsel = P.vorlage((t, r) => { t.koerper(r, { profil: [[0, .2], [.5, .40], [1.5, .36], [2.4, .12], [2.7, .02]], form: (u, w) => [1 + .09 * Math.cos(w * 2), 0], farbe: ["#8a6830", "#a58440", "#7c5c2c"], seiten: 8, glieder: 5, flaum: .15 }); t.kranz(r, { n: 5, l: 1.4, b: .24, ab: .25, winkel: .55, bogen: -.2, umriss: [[0, .8], [.5, .7], [1, 0]], farbe: "#9a7c42", ader: "nein", nv: 1, wirr: .25 }); });
  const offen = stern(1, false), halb = stern(.4, false), welk = stern(.7, true);
  /* Quirle: unten das erste Blattpaar mit dem größten Abstand, oben ein Schopf */
  const etagen = klein ? [[.57, 16, 1.05], [.77, 16, 1], [1, 14, .95]] : [[.54, 44, 1.02], [.68, 44, 1], [.80, 40, .97], [.905, 32, .92], [1, 34, .86]];
  etagen.forEach(([u, n, gross], k) => {
    const o = B.bei(u), ende = u === 1, a0 = k * 1.571 + 1.35;
    /* Tragblätter: gelbgrüne, hochgewölbte Schalen */
    for (const s2 of [0, 1]) { const c = misch(misch("#6f9a48", "#a2b648", k / etagen.length), "#98783c", du); blatt(abgang(schiebe(o, ende ? -1.8 : -1.5), a0 + s2 * 3.1416, ende ? 1.05 : 1.36, .5 * (klein ? 1.3 : 1)), mi(18, 10, k / (etagen.length - 1)) * W * (klein ? 1.2 : 1), .62, { c, bogen: -.45 + du * .5, falte: .30, mulde: .34, nu: 9, nv: 3, welle: .03 }); }
    if (g < .55) return;
    for (let i = 0; i < n; i++) {
      /* zwei Büschel in den Blattachseln, dazwischen wenige Blüten */
      const s2 = i % 2, a = a0 + s2 * 3.1416 + P.zz(-1.35, 1.35), hoch = (i + .5) / n, w = ende ? mi(1.35, .05, hoch) : mi(1.5, .45, hoch), an = abgang(schiebe(o, P.zz(-.8, 2.0) + (ende ? hoch * 4 * Math.sqrt(G) : 0)), a, w, .8), lang = P.zz(1.8, 4.2) * gross * (klein ? 1.3 : 1);
      const A = stengel(an.p, an.T, lang, { bieg: -.25, zu: o.T }); P.stiel(A, { r: klein ? .2 : .13, farbe: du > .4 ? "#94783e" : "#98ac48", seiten: 4, glieder: 3 });
      const e = A.bei(1), r = ort(e.p, V.e(V.p(e.T, [0, .25, 0])), [0, 1, 0]), auf = b * 1.55 - hoch * .5 - k * .05;
      const teil = s > .1 ? kapsel : v > .5 ? (z() < .8 ? welk : kapsel) : auf > .85 && !(b >= 1 && i % 7 === 5) ? offen : auf > .35 ? halb : knospe;
      P.setze(teil, Z.rolle(r, P.zz(0, 6.28)), G * P.zz(.9, 1.08) * gross * (teil === knospe ? mi(.75, 1, weich(0, .6, b + .3)) : 1));
    }
  });
  /* Endknospe im Austrieb */
  if (g < .55) for (let i = 0; i < 4; i++) blatt(abgang(B.bei(1), i * 1.571, .22 + .08 * (i % 2), .2), 9 * W + 3, .38, { bogen: -.3, falte: .5, mulde: .3 });
  P.merke(B.bei(klein ? .77 : .68).p);
} });
