/* Trollblume, Trollius europaeus: hoher, aufrechter Stängel, obenauf eine fast geschlossene zitronengelbe Kugel aus vielen nach innen gewölbten Blütenhüllblättern; handförmig tief geteilte, gezähnte dunkelgrüne Blätter, am Grund lang gestielt, oben sitzend */
Pflanze3D.art("trollblume", { h: 45, nah: 7.5, blatt: [7, 11, 4], blattnah: 16, bau(P, { g, b, v, s, klein }) {
  if (v > 0 || s > 0) b = 1;
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, schwenke, mi, hell, misch, weich, bahn, GOLD, TAU, v: V } = Z, z = () => P.z(), G = klein ? 1.95 : 1;
  /* ein Abschnitt des Blatts: rautenförmig, dreilappig, scharf gesägt */
  const UMRISS = [[0, .1], [.22, .2], [.45, .5], [.6, 1], [.6, .62], [.69, .68], [.68, .42], [.79, .6], [.8, .3], [.9, .28], [.89, .14], [1, 0]], GROB = [[0, .12], [.3, .35], [.6, .95], [.66, .45], [.8, .5], [1, 0]];
  const hand = (r, R, c) => { for (let k = -2; k <= 2; k++) { const q = schwenke(schiebe(r, 0, .03 * (2 - Math.abs(k)) - Math.abs(k) * .01), k * 1.12); P.blatt(q, { nu: 4, l: R * (1 - .12 * Math.abs(k)) * P.zz(.93, 1.07), b: R * (Math.abs(k) === 2 ? .52 : .66), umriss: klein ? GROB : UMRISS, bogen: .28, falte: .16, farbe: [hell(c, .12), c, c], unten: hell(c, .25), aderfarbe: hell(c, .28), ader: "fieder", adern: 4, stark: .6, glanz: .28, durch: .5, nv: klein ? 1 : 2 }); } };
  /* Grundblätter: dichter, aufrechter Schopf an steilen Stielen */
  const n = klein ? 6 : 24; for (let i = 0; i < n; i++) { const a = i * GOLD + .5, d = [Math.sin(a), 0, Math.cos(a)], u = (i + .5) / n, h = mi(19, 6, u) * P.zz(.8, 1.2) * mi(.5, 1, g), L = mi(2, 8, u) * P.zz(.8, 1.2), c = ["#3a662a", "#447030", "#335a26"][i % 3];
    const B = bahn([[d[0] * .3, 0, d[2] * .3], [d[0] * L * .3, h * .65, d[2] * L * .3], [d[0] * L, h, d[2] * L]]); P.stiel(B, { r: [.2 * G, .12 * G], farbe: ["#666436", "#52742c"], seiten: klein ? 4 : 5, glieder: klein ? 5 : 6 });
    hand(ort(B.bei(1).p, [d[0], .35, d[2]], [-d[0] * .4, 1, -d[2] * .4 + .25]), P.zz(5, 6.8) * mi(.6, 1, g) * (klein ? 1.3 : 1), c); }
  const frucht = s > .1;
  /* die Kugel: drei Kreise zu fünf Hüllblättern, dachziegelartig */
  const kugel = (C, R, auf, welk, jung) => {
    for (let k = 0; k < 3; k++) { const Rk = R * [1, .86, .72][k], oben = jung ? 3.04 - k * .03 : mi(2.62, [2.33, 2.5, 2.68][k], auf), W = jung ? .72 : .8;
      for (let j = 0; j < 5; j++) { const th = (j + k * .5) * TAU / 5 + .3 + (z() - .5) * .15, o = oben + (z() - .5) * .14, nT = klein ? P.t(7, 4) : P.t(12, 4), nQ = klein ? P.t(6, 4) : P.t(10, 3), weite = jung ? 1 : mi(1, 1.04 + z() * .05, auf);
        P.netz(nT + 1, nQ + 1, (i, e) => { const t = i / nT, q = e / nQ * 2 - 1, hw = W * Math.sqrt(Math.max(.16, 1 - Math.pow(Math.max(0, t - .55) / .45, 2.6) * .84)) * mi(.55, 1, weich(0, .4, t)), phi = mi(.22, o - .24 * q * q * q * q - .05 * q * q, t), r = Rk * (1 + .055 * q) * mi(1, weite, t), a = th - q * hw; return [C[0] + r * Math.sin(phi) * Math.cos(a), C[1] - Rk * .92 * Math.cos(phi), C[2] + r * Math.sin(phi) * Math.sin(a)]; },
          (i, e) => { const t = i / nT, q = e / nQ * 2 - 1; let c = jung ? misch("#a8b446", "#dccf30", weich(.2, .9, t) - k * .1) : misch(misch("#e0c412", "#ffdb12", weich(0, .45, t)), "#ffe93c", weich(.6, 1, t)); if (k === 0 && !jung) c = misch(c, "#b9c23c", .45 * weich(.3, 0, Math.abs(q - .2)) * weich(.75, .2, t)); if (welk) c = misch(c, "#b89650", .6); return { u: t, v: q * .3, q, c: Z.F(c), cu: Z.F(misch(c, "#e8a808", .35)), ca: Z.F("#d2a60c") }; }, [5, 7, .14], { glanz: .38, durch: .65, ton: .4 + .3 * z(), flatter: .12 }); } }
  };
  /* Sammelfrucht: viele kleine geschnäbelte Balgfrüchte */
  const fruchtkopf = (M, k) => { P.kugel(M, .35 * k, { farbe: "#7a7c3a", seiten: 9 }); const nF = klein ? 12 : 26; for (let i = 0; i < nF; i++) { const q = abgang(M, i * GOLD, 1.45 * Math.sqrt((i + .5) / nF), .25 * k); P.koerper(q, { profil: [[0, .08], [.4, .19], [.9, .1], [1.3, .025]].map(([t, r]) => [t * k, r * k]), farbe: s > .5 ? ["#8a7440", "#b49858", "#6a5430"] : ["#7c8c3a", "#94983e", "#8a6a38"], seiten: 7, glieder: 6 }); } };
  const O = [[0, 0, .03, .08, 1, .15], [-1, -.8, -.17, -.06, .84, 3.3], [1.1, -.5, .17, -.03, .9, 1.7], [-.3, 1, -.07, .2, .7, 4.6]].slice(0, klein ? 2 : 4);
  O.forEach(([x, y, nx, nz, h, a], nr) => {
    const H = (klein ? 29 : 39) * h * mi(.4, 1, g), B = stengel([x, 0, y], [nx, 1, nz], H, { bieg: -.08, zu: [1, 0, .4], wackel: .016, z });
    P.stiel(B, { r: [.28 * G, .16 * G], farbe: s > .4 ? ["#6e7436", "#8a8644"] : ["#4c6a2c", "#64863a"], seiten: klein ? 5 : 8, glieder: klein ? 8 : 16, rillen: 8 });
    /* sitzende Stängelblätter, nach oben kleiner */
    [[.3, 4.8], [.52, 3.6], [.72, 2.4]].slice(0, klein ? 1 : 3).forEach(([u, R], i) => { const q = abgang(B.bei(u), a + i * 2.4, 1.0, .15); hand(ort(q.p, [q.T[0], q.T[1] * .8, q.T[2]], [0, 1, 0]), R * mi(.6, 1, g) * (klein ? 1.2 : 1), "#47722e"); });
    const koepfe = [[B.bei(1), (nr ? 1.8 : 2.2) * G * (klein ? .92 : 1), 0]];
    if (!nr && !klein) { const q = abgang(B.bei(.74), a + 2, .55, .1), D = stengel(q.p, q.T, 7.5 * mi(.4, 1, g), { bieg: -.45, zu: V.m(q.N, -1) }); P.stiel(D, { r: .11, farbe: "#5c7c34", seiten: 6 }); koepfe.push([D.bei(1), .85, 1]); }
    for (const [E, R, neben] of koepfe) {
      const jung = neben && !frucht && v <= .1, auf = weich(.15, 1, b), Rr = R * mi(.6, 1, neben ? 1 : weich(0, .7, b)) * mi(.7, 1, g);
      if (frucht) { fruchtkopf(schiebe(E, .15), Rr * .75); continue; }
      const C = V.p(E.p, E.T, Rr * .88);
      if (!nr && !neben) P.merke(C);
      if (v > .5) { fruchtkopf(schiebe(E, .15), Rr * .5); for (let i = 0; i < 6; i++) P.blatt(abgang(E, i * 2.2, mi(1.5, 2.3, z()), .25), { l: Rr * 1.2, b: Rr * .8, form: "verkehrt", bogen: .3, mulde: .5, knitter: .2, farbe: ["#b8a040", "#c2a256", "#9c7c44"], ader: "nein", nu: 5, nv: 2 }); continue; }
      kugel(C, Rr, auf, v > .1, jung || b < .12);
      if (b >= .12) P.polster(schiebe(E, Rr * .25), { radius: Rr * .32, hoch: Rr * .5, n: klein ? 8 : 30, farbe: ["#c6b020", "#f0c010"] });
    }
  });
} });
