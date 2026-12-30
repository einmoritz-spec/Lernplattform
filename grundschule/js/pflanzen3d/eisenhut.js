/* Blauer Eisenhut, Aconitum napellus: straffe, hohe Stängel, dunkelgrüne Blätter bis zum Grund handförmig in schmal zerschlitzte Abschnitte geteilt, oben eine dichte, aufrechte Traube dunkelblauvioletter Blüten. Jede Blüte trägt oben den gewölbten Helm, darunter zwei rundliche Seitenblätter und zwei schmale untere. Frucht: je drei braune Balgkapseln */
Pflanze3D.art("eisenhut", { h: 115, nah: 11, blatt: [0, 34, 8], blattnah: 20, bau(P, { g, b, v, s, sorte, klein }) {
  const Z = Pflanze3D, { v: V, S, ort, stengel, bahn, abgang, schiebe, mi, hell, dunkel, misch, weich, klemm, GOLD } = Z, z = () => P.z();
  const G = klein ? 4.2 : 1.85, W = mi(.45, 1, g), frucht = s > .1, du = weich(.3, .8, s);
  const blau = [["#2a1a90", "#3826a6", "#4c38b8"], ["#20228c", "#2c2ea2", "#4044b4"], ["#34188a", "#48269e", "#5c3aae"]][sorte % 3].map(c => misch(c, "#8a7088", v * .55));
  const gr = ["#345c28", "#3e682e", "#2c5224"].map(c => misch(c, "#8a7a40", du * .8));
  /* Blatt: handförmig, fünf bis sieben breite Abschnitte, jeder vorn in wenige spitze Zipfel geteilt */
  const rand = [[0, .13], [.36, .30], [.66, .96], [.60, .40], [.78, .34], [.88, .50], [.86, .20], [1, 0]];
  const blatt = (r, L, c) => { const n = klein ? 5 : 7; for (let i = 0; i < n; i++) { const q = i - (n - 1) / 2, l = L * (1 - Math.abs(q) * (klein ? .12 : .12)) * P.zz(.93, 1.07); P.blatt(Z.schwenke(r, q * (klein ? .66 : .50) + P.zz(-.05, .05)), { l, b: l * (klein ? .50 : .42), umriss: rand, bogen: P.zz(.15, .5) + du * .6, bogenab: 1.4, falte: .18, farbe: [hell(c, .06), c, dunkel(c, .05)], unten: hell(c, .2), ader: "laengs", adern: 3, stark: .5, aderfarbe: hell(c, .35), glanz: .42, durch: .5, nv: klein ? 1 : 2 }); } };
  /* Helm: eine Kuppel als Fläche entlang eines Bogens von hinten unten über den Scheitel zum Schnabel */
  const helm = (t, r, hoch) => { const B = bahn([[0, .05, -.10], [0, .55 * hoch, -.40], [0, 1.15 * hoch, -.34], [0, 1.42 * hoch, .04], [0, 1.24 * hoch, .46], [0, .86 * hoch, .66], [0, .66 * hoch, .98]], [0, 0, -1], 24), breit = [.16, .46, .60, .58, .46, .24, .02], w = u => { const x = u * 6, i = Math.min(5, Math.floor(x)); return mi(breit[i], breit[i + 1], x - i); };
    const n = klein ? 6 : 11, m = klein ? 7 : 11, c0 = Z.F(blau[0]), c1 = Z.F(blau[1]), c2 = Z.F(blau[2]), innen = Z.F(misch(blau[2], "#d8d4e8", .4)), ader = Z.F(misch(blau[2], "#a898e0", .5)), sx = S(r);
    t.netz(n, m, (i, j) => { const u = i / (n - 1), o = B.bei(u), q = j / (m - 1) * 2 - 1, phi = -q * 1.75, aus = [0, o.T[2], -o.T[1]], br = w(u), x = br * Math.sin(phi), ein = br * (1 - Math.cos(phi)) * .72, y = o.p[1] - aus[1] * ein, zz = o.p[2] - aus[2] * ein; return V.p(V.p(V.p(r.p, r.T, y), r.N, zz), sx, x); },
      (i, j) => { const u = i / (n - 1), q = j / (m - 1) * 2 - 1; return { u, v: q * .3, q, c: misch(misch(c0, c1, Math.sin(u * 3.14) * .5), c2, weich(.82, 1, Math.abs(q))), cu: innen, ca: ader }; }, [2, 7, .35], { glanz: .22, durch: .55, flaum: .15 }); };
  const teil = (t, r, x, y, z2) => V.p(V.p(V.p(r.p, r.T, y), r.N, z2), S(r), x), richt = (r, x, y, z2) => V.e(V.p(V.p(V.m(r.T, y), r.N, z2), S(r), x));
  const bluete = offen => P.vorlage((t, r) => {
    helm(t, r, mi(1.1, 1, offen));
    for (const se of [-1, 1]) {
      /* rundliche Seitenblätter, sie fassen die Mitte von links und rechts */
      t.blatt(ort(teil(t, r, se * .10, .12, .02), richt(r, se * .40, .30, mi(.45, .75, offen)), richt(r, -se * .85, 0, .5)), { l: 1.02, b: 1.08, form: "rund", bogen: mi(.5, .1, offen), mulde: .30, falte: .1, farbe: [blau[1], blau[1], blau[2]], unten: blau[0], ader: klein ? "nein" : "fieder", adern: 4, stark: .3, aderfarbe: hell(blau[2], .25), glanz: .35, durch: .65, flaum: .25, nu: klein ? 3 : 6, nv: klein ? 1 : 2 });
      /* schmale untere Blätter */
      t.blatt(ort(teil(t, r, se * .08, .03, .08), richt(r, se * .38, mi(-.2, -.55, offen), .8), richt(r, 0, 1, .4)), { l: .92, b: .42, form: "ei", bogen: .45, mulde: .2, farbe: [blau[0], blau[1], blau[2]], ader: "nein", glanz: .3, durch: .6, flaum: .25, nu: 3, nv: 1 });
    }
    if (klein || offen < .7) return;
    /* dunkle Staubblätter in der Mitte */
    for (let i = 0; i < 9; i++) { const a = i * GOLD, e = teil(t, r, Math.cos(a) * .2, .30 + Math.sin(a) * .2, .52 + t.zz(-.08, .1)); t.stiel([teil(t, r, 0, .2, .05), V.mi(teil(t, r, 0, .24, .3), e, .5), e], { r: u => u > .75 ? .055 : .016, farbe: u => Z.F(u > .68 ? "#1c1838" : "#b8b0d0"), seiten: 3, glieder: 3, stumpf: true }); }
  });
  const offen = bluete(1), halb = bluete(.35), welk = P.vorlage((t, r) => { helm(t, r, .9); });
  const knospe = P.vorlage((t, r) => { t.koerper(r, { profil: [[0, .10], [.25, .38], [.62, .48], [.92, .34], [1.05, .06]], form: (u, w) => [1 + .1 * Math.cos(w) * u, .08 * Math.cos(w) * u], farbe: ["#64803c", misch("#64803c", blau[1], .25 + b * .6), misch("#7a8c58", blau[1], .5 + b * .5)], seiten: 8, glieder: 5, glanz: .3, flaum: .4 }); });
  const balg = P.vorlage((t, r) => { for (let i = 0; i < 3; i++) { const q = abgang(r, i * 2.094 + .4, .26, .12), B = stengel(q.p, q.T, 1.35, { bieg: -.3, zu: q.N }); t.stiel(B, { r: u => u > .82 ? mi(.14, .012, (u - .82) / .18) : mi(.08, .17, Math.sin(u * 1.9)), farbe: ["#6e5630", "#8a7040", "#5e4828"], seiten: 6, glieder: 7, stumpf: true }); } });
  let beste = null;
  const trieb = (B, H, haupt, nr) => {
    P.stiel(B, { r: u => mi(.55, .15, u) * (haupt ? 1 : .8) * (klein ? 2.2 : 1), farbe: du > .4 ? ["#8a7648", "#7a6438"] : ["#5a7a38", "#668844", "#5c6450"], seiten: 9, glieder: 22, glanz: .3, flaum: .2 });
    /* wechselständige, lang gestielte Blätter, unten groß, nach oben kleiner; die Fläche schaut nach außen und oben, so sieht man die Hand */
    const bl = klein ? (haupt ? 5 : 3) : haupt ? 15 : 10; for (let i = 0; i < bl; i++) { const q = i / (bl - 1), u = mi(.08, .64, q), o = B.bei(u), p = abgang(o, i * GOLD + nr * 2, mi(1.2, .85, q), .2), st = stengel(p.p, p.T, mi(9, 1.8, q) * W, { bieg: .25, zu: V.m(p.N, -1) }); P.stiel(st, { r: klein ? .22 : .12, farbe: gr[1], seiten: 4, glieder: 5 });
      const e = st.bei(1), aus = V.e([e.T[0], 0, e.T[2]]), T = V.e(V.p(aus, [0, 1, 0], mi(-.55, .15, q) + P.zz(-.2, .2))); blatt(ort(e.p, T, V.p(V.p([0, .8, 0], aus, .5), [0, 0, 1], .6)), mi(12.5, 5, q) * W * (klein ? 1.5 : 1) * (haupt ? 1 : .88), gr[i % 3]); }
    if (g < .6) return;
    /* Traube: unten locker und offen, nach oben dichter, zuletzt Knospen */
    const n = klein ? (haupt ? 17 : 9) : haupt ? 52 : 26, von = haupt ? .65 : .68;
    for (let i = 0; i < n; i++) { const q = i / (n - 1), u = mi(von, .99, Math.pow(q, .92)), o = B.bei(u), a = i * GOLD + nr, lang = mi(2.9, .6, q) * (klein ? .9 : 1), an = abgang(o, a, mi(.95, .65, q), .1), seit = V.e([an.T[0], 0, an.T[2]]), A = stengel(an.p, an.T, lang, { bieg: frucht ? -.5 : -.35, zu: [0, 1, 0] });
      P.stiel(A, { r: klein ? .17 : .085, farbe: frucht ? "#86703c" : "#5e7446", seiten: 4, glieder: 4, flaum: .3 });
      const e = A.bei(1), auf = b * 1.55 - q * .95, T = frucht ? V.e(V.p([0, 1, 0], seit, .25)) : V.e(V.p([0, 1, 0], seit, mi(.05, .28, z()))), r = ort(e.p, T, V.p(seit, [0, 0, 1], .35));
      const was = frucht ? balg : v > .5 ? (z() < .55 ? welk : balg) : auf > .5 && q < .86 ? offen : auf > .15 && q < .9 ? halb : knospe;
      P.setze(was, r, G * P.zz(.9, 1.1) * mi(1.05, .7, q) * (was === knospe ? mi(.6, 1, klemm(auf + .9 - q * .3)) : 1));
      if (haupt && was !== knospe) { const wert = r.N[2] * 6 - Math.abs(e.p[0]) - Math.abs(q - .25) * 8; if (!beste || wert > beste.w) beste = { w: wert, p: V.p(e.p, T, 1.1 * G) }; }
    }
  };
  const H = 112 * W, staengel = klein ? [[0, 0, 1], [-2.6, -.13, .76], [2.4, .12, .66]] : [[0, 0, 1], [-3.0, -.13, .77], [2.6, .11, .68]];
  staengel.forEach(([x, neig, f], i) => trieb(stengel([x * .4, 0, i ? -1.4 : 0], [neig, 1, i === 2 ? .08 : -.02], H * f, { bieg: Math.abs(neig) * .5, zu: [-neig, 1, 0], wackel: .008, z }), H * f, i === 0, i));
  if (beste) P.merke(beste.p);
} });
