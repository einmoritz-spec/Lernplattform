/* Schneeheide, Erica carnea: niedriger Zwergstrauch, die holzigen Zweige liegen am Boden und steigen dicht an dicht auf. Nadelblätter zu viert in Quirlen, darüber einseitswendige Trauben fleischrosa Krugblüten, aus denen die dunklen Staubbeutel und der Griffel herausragen. Die Knospen stehen schon im Winter grünlich bereit, verblüht bleiben die Krüge trocken braun */
Pflanze3D.art("schneeheide", { h: 24, nah: 5.2, blatt: [0, 6, 6], blattnah: 6, bau(P, { g, b, v, s, sorte, klein }) {
  const Z = Pflanze3D, { v: V, ort, stengel, bahn, abgang, schiebe, mi, hell, dunkel, misch, weich, klemm, GOLD } = Z, z = () => P.z();
  const G = klein ? 3.0 : 1, W = mi(.6, 1, g), frucht = s > .1, welk = weich(.2, .9, v), rosa = [["#d65a8e", "#e27aa4"], ["#cf4f86", "#dc6c9a"], ["#e07298", "#ea93ae"]][sorte % 3];
  const gr = ["#3f6630", "#4a7234", "#365a2c"].map(c => misch(c, "#8a9a4a", (1 - weich(.3, 1, g)) * .5 + (frucht ? .12 : 0)));
  /* Quirl aus vier Nadeln: je ein schmales, gefaltetes Band */
  const nadeln = c => P.vorlage((t, r) => { const n = klein ? 3 : 4, L = .9, c1 = Z.F(c), c2 = Z.F(hell(c, .18)); for (let i = 0; i < n; i++) { const q = abgang(r, i * 6.283 / n, t.zz(.75, 1.15), .03), quer = Z.S(q), P3 = [q.p, V.p(V.p(q.p, q.T, L * .55), q.N, .02), V.p(V.p(q.p, q.T, L), q.N, .13)];
      t.netz(3, 3, (a, j) => V.p(V.p(P3[a], quer, (j - 1) * [.05, .085, .006][a]), q.N, j === 1 ? -.035 : 0), (a, j) => ({ u: a / 2, v: 0, q: j - 1, c: a === 2 ? c2 : c1 }), [0, 1, 0], { glanz: .45, durch: .45 }); } });
  const N = gr.map(nadeln);
  /* Krugblüte: T zeigt zur Öffnung. Vier rosa Kelchblätter, enger Krug mit vier kurzen Zipfeln, heraus schauen die dunklen Beutel und der Griffel */
  const krug = (offen, trocken) => P.vorlage((t, r) => {
    const c0 = trocken ? "#a5785a" : misch(rosa[0], "#c99a94", welk), c1 = trocken ? "#b8906a" : misch(rosa[1], "#cfa89a", welk);
    if (klein) { t.koerper(r, { profil: [[0, .06], [.2, .19], [.5, .12], [.66, 0]], farbe: offen ? [c0, c1, trocken ? "#6a4c38" : "#5c1c38"] : [c0, hell(c1, .2)], seiten: 6, glieder: 3, eckig: true, glanz: .25, durch: .75 }); return; }
    t.koerper(r, { profil: [[0, .05], [.08, .14], [.24, .175], [.44, .135], [.52, .10], [.58, .125]], form: (u, w) => [1, u > .9 ? .035 * Math.cos(w * 4) : 0], farbe: [c0, c0, c1, hell(c1, .25)], innen: dunkel(c0, .2), seiten: 8, glieder: 5, glanz: .3, durch: .75 });
    t.kranz(schiebe(r, -.02), { n: 4, l: .36, b: .13, ab: .10, winkel: .28, bogen: .12, umriss: [[0, .7], [.45, 1], [1, 0]], farbe: trocken ? "#b09070" : [c0, hell(c1, .2)], ader: "nein", nv: 1, glanz: .2, durch: .8 });
    if (!offen) return;
    for (let i = 0; i < 4; i++) { const q = abgang(schiebe(r, .46), i * 1.571 + .78, .14, .045), L = t.zz(.2, .3), quer = Z.S(q), c = Z.F(trocken ? "#4a3224" : "#4e1228");
      t.netz(3, 4, (a, j) => V.p(V.p(V.p(q.p, q.T, L * [.45, .82, 1.08][a]), quer, Math.cos(j * 2.094) * [.006, .045, .006][a]), q.N, Math.sin(j * 2.094) * [.006, .045, .006][a]), () => ({ u: 0, v: 0, q: 0, c }), [0, 1, 0], { zu: true, glanz: .15 }); }
    t.stiel([schiebe(r, .4).p, schiebe(r, .66).p, schiebe(r, .9).p], { r: .014, farbe: trocken ? "#7a5a3c" : "#a83868", seiten: 3, glieder: 2 }); });
  /* Knospe: kleiner geschlossener Krug, erst grünlich-weiß, mit rosa Spitze */
  const knospe = P.vorlage((t, r) => t.koerper(r, { profil: [[0, .03], [.08, .10], [.24, .11], [.36, .06], [.42, 0]], farbe: ["#7a8a48", "#b6c088", "#d4c8a4", misch("#d4c8a4", rosa[0], .55 + b)], seiten: 6, glieder: 4, glanz: .25, durch: .6 }));
  const kapsel = P.vorlage((t, r) => { t.koerper(r, { profil: [[0, .04], [.1, .13], [.28, .12], [.36, .01]], farbe: ["#7a5a3a", "#94724a"], seiten: 7, glieder: 4 }); if (!klein) t.kranz(r, { n: 4, l: .42, b: .15, ab: .06, winkel: .55, umriss: [[0, .7], [.45, 1], [1, 0]], farbe: "#a8875e", ader: "nein", nv: 1 }); });
  const offen = krug(true, false), halb = krug(false, false), trocken = krug(true, true);
  const holz = ["#6a4c38", "#7a5a42"]; let beste = null;
  const trieb = (B, blueht, lang, nr) => {
    P.stiel(B, { r: klein ? [.18, .1] : [.10, .045], farbe: ["#7a5a40", "#6e7a3e", gr[0]], seiten: 5, glieder: klein ? 5 : 11 });
    /* Nadelquirle dicht am Trieb, unten lichter */
    const n = Math.max(4, Math.round(lang / (klein ? 2.2 : .86))); for (let i = 0; i < n; i++) { const u = mi(.04, 1, i / (n - 1)); P.setze(N[(i < n * .4 ? 2 : nr + (i > n - 3)) % 3], Z.rolle(B.bei(u), i * .79 + z() * .3), G * (i === n - 1 ? .8 : P.zz(1.05, 1.3))); }
    if (!blueht) return;
    /* Traube unter der beblätterten Spitze: alle Blüten hängen zur selben Seite */
    const vorn = V.e([Math.sin(nr * 2.4) * .8, 0, .75 + Math.cos(nr * 1.7) * .5]), m = klein ? 8 : Math.round(P.zz(9, 14) * mi(.6, 1, W)), von = P.zz(.46, .58), bis = .90;
    for (let i = 0; i < m; i++) { const t = i / (m - 1), o = B.bei(mi(von, bis, t)), quer = V.e(V.x(o.T, vorn)), wo = V.e(V.p(V.p(vorn, o.T, -V.k(vorn, o.T)), quer, (i % 3 - 1) * .75 + P.zz(-.25, .25))), an = V.p(o.p, wo, .12 * G), e = V.p(V.p(an, wo, (klein ? .45 : .38) * G), [0, 1, 0], .03), T = V.e(V.p([wo[0] * .55, -1, wo[2] * .55], [P.zz(-.2, .2), P.zz(-.15, .2), P.zz(-.2, .2)]));
      if (!klein) P.stiel([an, V.p(V.mi(an, e, .6), [0, 1, 0], .12 * G), e], { r: .022 * G, farbe: frucht ? "#8a6a48" : "#a86a70", seiten: 3, glieder: 2 });
      const lage = b * 1.5 - (1 - t) * .5, teil = frucht ? kapsel : v > .5 ? trocken : lage > .75 ? offen : lage > .25 ? halb : knospe;
      P.setze(teil, ort(e, T, wo), G * P.zz(.9, 1.1) * (teil === knospe ? mi(1.05, .75, t) * mi(.75, 1, g) : mi(1.12, .9, t)));
    }
    const M = B.bei(.7).p, wert = M[2] + M[1] * .6 - Math.abs(M[0]) * .5; if (!beste || wert > beste.w) beste = { w: wert, p: V.p(M, vorn, .3) };
  };
  /* Polster: Äste liegen dem Boden an und steigen am Ende auf, kurze Seitentriebe füllen die Lücken */
  const A = klein ? 11 : 22;
  for (let i = 0; i < A; i++) {
    const q = Math.sqrt((i + .4) / A), a = i * GOLD + .5, c = Math.cos(a), d = Math.sin(a), R = q * 14 * W, hoch = mi(22.5, 12, q) * P.zz(.85, 1.08) * mi(.5, 1, W) * (klein ? 1.05 : 1);
    /* ein Ast in einem Zug: erst am Boden entlang, dann in weitem Bogen aufwärts */
    const quer = P.zz(-.8, .8), bei = (f, y) => [c * R * f - d * quer * Math.sin(f * 2.6), y, d * R * f * .78 + c * quer * Math.sin(f * 2.6)];
    const ganz = bahn([bei(.06, .2), bei(.34, .55), bei(.62, 1.4), bei(.85, hoch * .16), bei(1.0, hoch * .38), bei(1.09, hoch * .68), bei(1.11, hoch)]), u0 = .54;
    P.stiel(ganz, { bis: u0 + .02, r: klein ? [.24, .18] : [.19, .09], farbe: holz, rau: .6, seiten: klein ? 3 : 6, glieder: klein ? 5 : 14 });
    /* auch der liegende Teil trägt Nadeln und kurze Büschel */
    for (let k = 0, n = klein ? 2 : 9; k < n; k++) { const o = ganz.bei(mi(.14, u0, k / (n - 1))), e = abgang(o, k * GOLD, .8, .05); P.setze(N[(i + k) % 3], ort(e.p, V.e(V.p(e.T, [0, 1.2, 0]))), G * P.zz(1.15, 1.55)); }
    const B = { l: ganz.l * (1 - u0), bei: u => ganz.bei(mi(u0, 1, u)) }; trieb(B, true, B.l, i);
    if (!klein) for (let k = 0; k < 2; k++) { /* kurze Seitentriebe, die das Polster füllen: sie wachsen erst am Ast entlang und biegen dann auf */
      const o = ganz.bei(k ? P.zz(.15, .34) : P.zz(.36, .6)), e = [o.p[0] + P.zz(-3, 3), P.zz(4, 12) * W, o.p[2] + P.zz(-2, 3.5)], an = V.p(o.p, o.T, 1.6), st = bahn([o.p, an, V.p(V.mi(an, e, .5), [0, 1, 0], -.5), e]);
      trieb(st, !k && i % 5 === 2, st.l, i + k + 1); }
  }
  if (beste) P.merke(beste.p);
} });
