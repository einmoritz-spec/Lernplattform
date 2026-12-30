/* Sumpfdotterblume, Caltha palustris: buschiger Horst, große glänzende nieren- bis herzförmige Blätter mit gekerbtem Rand, fettig glänzende dottergelbe Blüten aus fünf Blättern (keine grünen Kelchblätter) mit dichtem Staubblattkranz, später Sterne aus Balgfrüchten */
Pflanze3D.art("sumpfdotterblume", { h: 24, nah: 8, blatt: [0, 7, 4], blattnah: 15, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { ort, stengel, bahn, abgang, schiebe, mi, hell, misch, weich, GOLD } = Z, z = () => P.z(), auf_ = [0, 1, 0], G = klein ? 1.45 : 1;
  /* Rand: Bucht am Stiel, feine Kerben */
  const rand = tief => w => (1 - (1 - tief) * weich(2.35, 3.12, Math.abs(w))) * (1 + .05 * Math.cos(w)) * (1 + .022 * Math.cos(w * 30));
  const blatt = (von, bis, R, zu, tief = .10) => { const T = [zu[0], P.zz(-.45, -.05), zu[2]], r = ort(bis, T, Z.v.p(auf_, [P.zz(-.25, .25), 0, .35])), c = ["#3f7430", "#4a8036", "#37692c"][Math.floor(z() * 3)];
    P.scheibe(r, { radius: R, umriss: rand(tief), schuessel: P.zz(.10, .26), bogen: P.zz(.12, .35), falte: .10, welle: [.05, 3], farbe: [hell(c, .10), c, c], unten: hell(c, .24), adern: 11, stark: .42, aderfarbe: hell(c, .34), glanz: .55, durch: .45, nw: klein ? 40 : 90, nr: 5, stiel: von && { bahn: bahn([von, Z.v.p(Z.v.mi(von, bis, .5), [zu[0], .9, zu[2]], .10 * R), bis]), r: .17, farbe: ["#a3a968", "#7f9a4c"] } }); };
  for (let i = 0, n = klein ? 6 : 15; i < n; i++) { const a = i * GOLD + .3, u = i / n, zu = [Math.cos(a), 0, Math.sin(a)], w = mi(7.2, 2.2, u) * P.zz(.9, 1.1), hoch = mi(3.2, 9.2, u) * mi(.55, 1, g) * P.zz(.9, 1.1); blatt([zu[0] * .5, 0, zu[2] * .5], [zu[0] * w, hoch, zu[2] * w], mi(3.6, 2.9, u) * P.zz(.9, 1.1), zu); }
  /* Blüte */
  const gelb = v > .6 ? ["#e2b02a", "#e8bd3a"] : ["#f0b400", "#fccb08", "#ffd81c"];
  const bluete = o => P.vorlage((t, r) => { const L = 1.85 * G; t.kranz(r, { n: 5, l: L, b: L * .86, ab: .08 * G, winkel: mi(.25, 1.18, o), wirr: .22, bogen: mi(-.7, .10, o), bogenab: 1, mulde: .22, welle: [.05, 2], form: u => Math.pow(u, .55) * Math.pow(1 - Math.pow(u, 3.4), .55) * 1.16, farbe: gelb, unten: "#e9c832", ader: "strich", adern: 12, stark: .22, aderfarbe: "#d99a00", glanz: .5, durch: .6, nu: 10, nv: 4 });
    if (o < .3) return; t.koerper(r, { profil: [[0, .1], [.12, .24], [.42, .20], [.56, 0]].map(([x, q]) => [x * G, q * G]), farbe: ["#a9ac3a", "#c2bb42"], seiten: 9, form: (u, w) => [1 + .16 * Math.cos(w * 7), 0] });
    t.faeden(r, { n: klein ? 14 : 52, l: .66 * G, d: .022 * G * (klein ? 1.6 : 1), ab: .22 * G, von: .12, spreiz: 1.12, bogen: -.35, farbe: ["#f0c224", "#f6cc22"], kopf: { r: .05 * G, l: .19 * G, farbe: "#f4c414" } }); });
  const V = b > .05 ? [bluete(1), bluete(.88), bluete(.5)] : [], knospe = P.vorlage((t, r) => t.koerper(schiebe(r, -.05), { profil: [[0, .12], [.2, .46], [.6, .55], [.95, .34], [1.08, 0]].map(([x, q]) => [x * G, q * G]), form: (u, w) => [1 + .05 * Math.cos(w * 5 + u * 2), 0], farbe: ["#9aac4c", "#d2c43c", "#f0cc28"], seiten: 14, glanz: .5 }));
  const frucht = P.vorlage((t, r) => t.kranz(r, { n: 7, l: 1.35, b: .5, ab: .1, winkel: 1.0, bogen: .35, falte: 1.0, form: "ei", farbe: s > .5 ? ["#a08a50", "#8a7040"] : ["#8fa24a", "#7f963f"], adern: 5, nu: 5, nv: 1 }));
  let zahl = 0; const kopf = (E, knospig) => { const T = Z.v.e(Z.v.p(E.T, [0, .25, .45])), e = ort(E.p, T), o = knospig ? 0 : b * 1.3 - (zahl++ % 4) * .16; if (!knospig && o > .3) P.merke(E.p); P.setze(s > .1 || v > .85 ? frucht : o > .55 ? V[zahl % 2] : o > .22 ? V[2] : knospe, e, P.zz(.92, 1.08)); };
  const triebe = [[1.3, 1, .10], [3.5, .86, .36], [5.6, .90, .34], [.2, .80, .52], [2.5, .78, .55]].slice(0, klein ? 3 : 5);
  for (const [a, h, w] of triebe) { const zu = [Math.cos(a), 0, Math.sin(a)], H = 14.5 * h * mi(.55, 1, g), B = stengel([zu[0] * .3, 0, zu[2] * .3], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: .12, zu, wackel: .03, z }), o = B.bei(1);
    P.stiel(B, { r: [.24, .17], farbe: ["#9a8a5a", "#86a04e"], rillen: 7, glanz: .35 });
    /* Gabel mit sitzendem Blatt, darüber zwei bis drei Blütenstiele */
    for (let j = 0, n = klein ? 2 : 3; j < n; j++) { const q = abgang(o, j * 2.2 + a, mi(.12, .52, j / (n - 1)), .05), l = mi(8.5, 5.2, j / n) * h * mi(.6, 1, g), A = stengel(q.p, q.T, l, { bieg: -.25, zu: Z.v.m(q.N, -1), wackel: .03, z }); P.stiel(A, { r: [.13, .10], farbe: ["#8aa352", "#93a854"], rillen: 5 }); kopf(A.bei(1));
      if (!klein && j === 1) { const k = abgang(A.bei(.45), 1 + j, .45, .05), C = stengel(k.p, k.T, 2.6, { bieg: -.2, zu: Z.v.m(k.N, -1) }); P.stiel(C, { r: .09, farbe: "#8aa352" }); kopf(C.bei(1), true); blatt(null, k.p, 1.25, k.T, .3); } }
    blatt(null, o.p, 2.3 * h, [Math.cos(a + .5), 0, Math.sin(a + .5)], .2); if (!klein) blatt(null, o.p, 1.7 * h, [Math.cos(a + 2.8), 0, Math.sin(a + 2.8)], .2);
  }
} });
