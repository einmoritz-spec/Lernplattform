/* Bewimperte Alpenrose, Rhododendron hirsutum: rundlicher, dichter Zwergstrauch mit knorrigen graubraunen Ästen, kleinen glänzenden, am Rand bewimperten Blättern und endständigen Büscheln aus leuchtend rosa Trichterblüten. Nach der Blüte braune Kapseln */
Pflanze3D.art("alpenrose", { h: 65, nah: 9, blatt: [0, 40, 22], blattnah: 10, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { v: V, ort, stengel, bahn, abgang, schiebe, mi, hell, dunkel, misch, weich, GOLD } = Z, z = () => P.z();
  const G = klein ? 2.1 : 1, W = mi(.55, 1, g), jung = 1 - weich(.35, 1, g), frucht = s > .1;
  /* Blatt: elliptisch, ledrig, oben glänzend, unten blasser mit rostigen Drüsentupfen, Rand mit hellen Wimpern */
  const blatt = (t, r, l, c, wimpern) => {
    const o = t.blatt(r, { l, b: l * (klein ? .62 : .50), form: "elliptisch", umriss: wimpern ? [[0, .1], [.14, .6], [.3, .9], [.5, 1], [.68, .95], [.83, .76], [.94, .46], [1, 0]] : [[0, .14], [.34, .95], [.74, .85], [1, 0]], bogen: t.zz(-.15, .35), falte: t.zz(.12, .32), mulde: -.05, farbe: [dunkel(c, .05), c, hell(c, .07)], unten: misch(hell(c, .22), "#a8a060", .35), ader: klein ? "nein" : "fieder", adern: 5, stark: .35, aderfarbe: hell(c, .3), glanz: .55, durch: .55, nv: 1, streu: .5 });
    if (wimpern && o.bei) for (let i = 0; i < 12; i++) { const x = .15 + .8 * (i % 6) / 6, se = i < 6 ? 1 : -1, e = o.bei(x), q = V.p(e.p, Z.S(e), se * l * .25 * Math.pow(Math.sin(Math.PI * x), .7)), aus = V.e(V.p(V.p(V.m(Z.S(e), se), e.T, .7), e.N, .35)); const w = [q, V.p(q, aus, l * .11)], quer = V.e(V.x(aus, e.N)), c2 = Z.F("#c4d29c"); t.netz(2, 2, (a, b2) => V.p(w[a], quer, (b2 - .5) * (a ? .004 : .014)), () => ({ u: 0, v: 0, q: 0, c: c2 }), [0, 1, 0], { durch: 1 }); }
  };
  /* Triebspitze: kurzer Zweig, die Blätter am Ende dicht gedrängt */
  const trieb = (wimpern, farben) => P.vorlage((t, r) => {
    const n = klein ? 5 : 12; if (!klein) t.stiel([[0, -5, 0], [0, -2.5, .1], [0, .1, 0]], { r: klein ? .25 : [.14, .09], farbe: ["#86694a", "#7d9048"], seiten: 4, glieder: 3 });
    for (let i = 0; i < n; i++) { const u = i / (n - 1), q = abgang(schiebe(r, mi(-4.4, .05, Math.pow(u, .7))), i * GOLD + t.zz(-.2, .2), mi(1.45, .42, Math.pow(u, 1.4)), .08); blatt(t, ort(q.p, q.T, V.e(V.p([0, 1.3, 0], q.N))), t.zz(2.9, 3.6) * mi(1, .72, u * u) * (klein ? 3.3 : 1.24), farben[i % 3], wimpern && u > .3); }
  });
  const gr = ["#46762c", "#538532", "#3d6a28"].map(c => misch(c, "#8cb844", jung * .7)), neu = ["#62942f", "#72a238", "#578a30"];
  const TR = [trieb(false, gr), trieb(false, gr), trieb(false, v > 0 || frucht ? neu : gr)], Tn = klein ? TR[0] : trieb(true, gr);
  /* Trichterblüte: enge Röhre, fünf weit ausgebreitete Zipfel, zehn Staubblätter, Griffel; außen helle Drüsentupfen */
  const rosa = ["#da5c98", "#e87cb0"];
  const bluete = (offen, welk, fern) => P.vorlage((t, r) => {
    const c = welk ? "#c58c96" : rosa[0], h = welk ? "#d8b4ac" : rosa[1];
    if (!klein) t.koerper(r, fern ? { profil: [[0, .09], [.5, .18], [.9, .33]], farbe: [dunkel(c, .12), c, h], seiten: 6, glieder: 2, durch: .75 } : { profil: [[0, .09], [.25, .14], [.6, .21], [.9, .33]], farbe: [dunkel(c, .12), c, h], innen: misch(h, "#b02c62", .5), seiten: 8, glieder: 3, glanz: .25, durch: .75 });
    t.kranz(schiebe(r, .86), { n: 5, l: (klein ? 1.0 : .82) * mi(.8, 1, offen), b: klein ? .92 : .62, ab: klein ? .08 : .27, winkel: mi(.45, 1.12, offen), bogen: mi(-.1, .35, offen), umriss: klein || fern ? null : [[0, .3], [.28, .66], [.55, .97], [.76, 1], [.9, .8], [.98, .45], [1, 0]], form: "verkehrt", mulde: .18, welle: klein || fern ? null : [.08, 2], farbe: [misch(h, c, .3), h, hell(h, welk ? .2 : .12)], unten: misch(h, c, .4), ader: klein ? "nein" : "strich", adern: 6, stark: .3, aderfarbe: dunkel(c, .05), durch: .8, glanz: .2, nu: klein || fern ? 3 : 4, nv: 1, wirr: .1 });
    /* Staubfäden mit dunklem Beutel (verdicktes Ende) und Griffel */
    if (!klein && !fern && offen > .7) { for (let i = 0; i < 5; i++) { const q = abgang(schiebe(r, .5), i * 1.256 + .3, .2 + .2 * (i % 2), .07), E = stengel(q.p, q.T, t.zz(.85, 1.15), { bieg: .3, zu: r.N }); t.stiel(E, { r: u => u > .8 ? .05 : .013, farbe: u => Z.F(u > .75 ? welk ? "#7a5438" : "#8a3050" : "#f4c4d8"), seiten: 3, glieder: 3, stumpf: true }); } }
  });
  const knospe = P.vorlage((t, r) => { t.koerper(r, { profil: [[0, .08], [.3, .20], [.75, .25], [1.05, .14], [1.2, .01]], form: (u, w) => [1 + .08 * Math.cos(w * 5) * u, 0], farbe: ["#8f9a4c", "#c0486a", "#c92f68", "#e06090"], seiten: 7, glieder: 5, glanz: .35, flaum: .2 }); if (!klein) t.kranz(r, { n: 5, l: .45, b: .16, ab: .08, winkel: .45, bogen: -.2, form: "spitz", farbe: "#7a9440", ader: "nein", nu: 3, nv: 1 }); });
  const kapsel = P.vorlage((t, r) => { t.koerper(r, { profil: [[0, .08], [.15, .24], [.55, .26], [.82, .14], [.9, .02]], form: (u, w) => [1 + .1 * Math.cos(w * 5), 0], farbe: ["#7a5c38", "#97774a", "#6a5034"], seiten: klein ? 6 : 8, glieder: 4, flaum: .2 }); if (klein) return; t.stiel([schiebe(r, .86).p, schiebe(r, 1.25).p], { r: .02, farbe: "#8a6a44", seiten: 3, glieder: 2 }); t.kranz(r, { n: 5, l: .34, b: .12, ab: .07, winkel: 1.0, form: "spitz", farbe: "#8a6c40", ader: "nein", nu: 3, nv: 1 }); });
  /* Büschel: Blüten an kurzen Stielen rund um die Triebspitze */
  const bueschel = (teil, n, offen, zweit, fest) => P.vorlage((t, r) => {
    for (let i = 0; i < n; i++) { const q = Math.sqrt((i + .4) / n), a = i * GOLD, p = abgang(r, a, q * (fest ?? 1.25)), A = stengel(r.p, V.e(V.p(p.T, [0, .15, 0])), t.zz(1.0, 1.5) * (klein ? .9 : 1), { bieg: .15, zu: [0, 1, 0] }); if (!klein) t.stiel(A, { r: .045, farbe: frucht ? "#8a6c46" : ["#7a9444", "#a8605a"], seiten: 4, glieder: 3 });
      const e = A.bei(1), o = ort(e.p, V.e(V.p(e.T, [0, frucht ? .9 : 0, fest ? 0 : .12])), [0, 1, 0]); t.setze(zweit && i % 3 === 0 ? zweit : teil, Z.rolle(o, t.zz(0, 6.28)), t.zz(.9, 1.1)); }
  });
  /* vorn mit Staubfäden und runden Zipfeln, hinten und an den Seiten sparsamer */
  const bau = fern => frucht ? bueschel(kapsel, klein ? 2 : 4, 0, null, .75) : v > .5 ? bueschel(bluete(.55, true, fern), klein ? 3 : 4, .5, kapsel) : b > .7 ? bueschel(bluete(1, false, fern), klein ? 4 : 6, 1, b < .95 ? knospe : null) : b > .15 ? bueschel(bluete(.45, false, fern), klein ? 4 : 6, .5, knospe) : g > .6 ? bueschel(knospe, klein ? 3 : 6, 0, null, .7) : null;
  const B = bau(false), Bf = klein || frucht || (b <= .15 && v <= .5) ? B : bau(true);
  /* Füllblätter im Inneren: wenige große, dunkle Blätter, damit keine Äste durchscheinen */
  const fuell = P.vorlage((t, r) => { for (let i = 0, n = klein ? 4 : 8; i < n; i++) { const q = abgang(r, i * GOLD, mi(1.5, .5, i / n), .3); blatt(t, ort(q.p, q.T, V.e(V.p([0, 1.3, 0], q.N))), t.zz(6, 7.5) * (klein ? 1.4 : 1), dunkel(gr[i % 3], .08), false); } });
  /* Gerüst: kurze Stämmchen, die sich zu einer runden Kuppel verzweigen */
  const RX = 32 * W, RY = 58 * W, RZ = 27 * W, holz = ["#6e5a48", "#826a52", "#86694a"];
  const na = klein ? 5 : 8, aeste = [];
  for (let i = 0; i < na; i++) { const a = i * GOLD + .6, q = Math.sqrt((i + .35) / na), e = [Math.cos(a) * q * RX * .55, mi(RY * .55, RY * .28, q), Math.sin(a) * q * RZ * .55], f = [Math.cos(a) * 2, 0, Math.sin(a) * 2];
    const bn = bahn([f, [mi(f[0], e[0], .4) + P.zz(-3, 3), e[1] * .42, mi(f[2], e[2], .4) + P.zz(-3, 3)], [mi(f[0], e[0], .8) + P.zz(-2, 2), e[1] * .75, mi(f[2], e[2], .8)], e]);
    P.stiel(bn, { r: klein ? [1.1, .6] : [.95, .34], farbe: holz, rau: .7, seiten: 7, glieder: 9 }); aeste.push(bn); }
  /* Triebspitzen: außen auf der Kuppel, darunter eine zweite Schicht und innen große Füllblätter */
  const lagen = klein ? [[34, 1], [18, .7]] : [[116, 1], [84, .83], [74, .60]]; let beste = null, nr = 0;
  for (let l = 0; l < lagen.length; l++) { const [n, tief] = lagen[l], innen = l === lagen.length - 1;
    for (let k = 0; k < n; k++, nr++) {
      const h = 1 - (k + .5) / n * .96, a = k * GOLD + l * 2, q = Math.sqrt(1 - h * h), f = tief * P.zz(.92, 1.06), rund = Math.pow(q, .8);
      const p = [Math.cos(a) * rund * RX * f, 5 * W + h * (RY - 9) * f + P.zz(-1.5, 1.5), Math.sin(a) * rund * RZ * f], T = V.e([Math.cos(a) * q, h + .3, Math.sin(a) * q]);
      const o = ort(p, T, [0, 0, 1]);
      /* wenige Zweige bis an den nächsten Ast, sie bleiben unter dem Laub */
      if (l === 0 && k % (klein ? 3 : 2) === 0) { let von = null, d = 1e9; for (const A of aeste) for (const u of [.45, .7, .92]) { const e = A.bei(u).p, w = V.l(V.p(e, p, -1)) + (e[1] > p[1] - 2 ? 30 : 0); if (w < d) { d = w; von = e; } }
        P.stiel(bahn([von, V.p(V.mi(von, p, .55), [0, 1, 0], -1.5), V.p(p, T, -5), V.p(p, T, -2.5)]), { r: klein ? [.6, .3] : [.30, .13], farbe: holz, rau: .5, seiten: klein ? 3 : 4, glieder: klein ? 3 : 4 }); }
      if (innen) { P.setze(fuell, Z.rolle(o, P.zz(0, 6.28)), P.zz(.9, 1.15) * mi(.65, 1, g)); continue; }
      const vorn = !l && p[2] > RZ * .5 && p[1] > RY * .35 && p[1] < RY * .72, nah = !l && p[2] > RZ * .55 && Math.abs(p[0]) < RX * .45 && p[1] > RY * .3 && p[1] < RY * .8, wert = p[2] - Math.abs(p[0]) * .5;
      P.setze(nah ? Tn : TR[nr % 3], Z.rolle(o, P.zz(0, 6.28)), P.zz(.92, 1.12) * mi(.65, 1, g));
      /* Blütenbüschel stehen nur außen, über den ganzen Strauch verteilt */
      if (B && !l && (klein ? k % 2 === 0 : k % 5 % 2 === 0 && (p[2] > -RZ * .4 || k % 2 === 0))) { const at = schiebe(o, klein ? 4.5 : 2); P.setze(p[2] > RZ * .45 && Math.abs(p[0]) < RX * .6 ? B : Bf, Z.rolle(at, P.zz(0, 6.28)), P.zz(.9, 1.1) * (klein ? 3.3 : 1.35)); if (vorn && (!beste || wert > beste.w)) beste = { w: wert, p: schiebe(at, 1.8).p }; }
    } }
  if (beste) P.merke(beste.p);
} });
