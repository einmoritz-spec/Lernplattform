/* Schachbrettblume, Fritillaria meleagris: zarter Stängel mit wenigen schmalen graugrünen Blättern, die obersten überragen die Blüte, eine große nickende Glocke mit kantigen Schultern und purpur-hellem Würfelmuster, seltener weiß */
Pflanze3D.art("schachbrettblume", { h: 24, nah: 7, blatt: [0, 11, 0], blattnah: 12, bau(P, { g, b, v, s, sorte, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, misch, weich } = Z, z = () => P.z(), F = klein ? 1.4 : 1, weiss = sorte % 5 === 4, di = klein ? 1.6 : 1;
  const st = weiss ? ["#8d9a6e", "#7f9a6a", "#86a26c"] : ["#8a7360", "#7a8d6a", "#7f8a6a"], kopf = weiss ? "#8aa470" : "#7d6c58", f = weiss ? ["#d3dbb0", "#eef0dc", "#f7f8ec"] : ["#75525c", "#7c3a5a", "#823f62", "#743654"], fa = weiss ? "#c3d19c" : "#dcb2c5";
  /* Umriss der Glocke: Weg abwärts und Abstand von der Mitte. Flaches Dach, kantige Schulter mit Nektargrube, gerade Wand, Saum leicht offen */
  const D = [[-.02, .10], [.02, .55], [.14, .98], [.45, 1.20], [1.1, 1.30], [2.1, 1.36], [3.0, 1.36], [3.65, 1.42]];
  const an = t => { const x = t * (D.length - 1), i = Math.min(D.length - 2, Math.floor(x)), u = x - i, a = D[Math.max(0, i - 1)], c = D[i], d = D[i + 1], e = D[Math.min(D.length - 1, i + 2)]; return [0, 1].map(k => .5 * (2 * c[k] + (d[k] - a[k]) * u + (2 * a[k] - 5 * c[k] + 4 * d[k] - e[k]) * u * u + (3 * c[k] - a[k] - 3 * d[k] + e[k]) * u * u * u)); };
  const bluete = (K, o) => {
    const S = Z.S(K), G = F * mi(.55, 1, b), W = mi(.52, 1, o), vo = Math.atan2(S[2], K.N[2]), nT = P.t(26, 8), nQ = P.t(10, 4);
    for (let e = 0; e < 6; e++) { const innen = e % 2, a = vo + e * Math.PI / 3, R = Z.v.p(Z.v.m(K.N, Math.cos(a)), S, Math.sin(a)), Q = Z.v.p(Z.v.m(K.N, -Math.sin(a)), S, Math.cos(a)), br = innen ? .86 : .78, lang = P.zz(.96, 1.04), auf = P.zz(-.04, .10) * o;
      P.netz(nT + 1, nQ + 1, (i, j) => { const t = Math.pow(i / nT, .92), y = j / nQ * 2 - 1, [x, r] = an(t), u = x / 3.65, w = br * (t < .3 ? mi(.14, .86, weich(0, .3, t)) : mi(.86, 1, weich(.3, .55, t))) * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, u), 4.2)), .62), q = y * w, rr = (r * W - (innen ? .05 : 0) + auf * Math.pow(Math.max(0, u), 3) * 3 - q * q * mi(.16, .30, Math.min(1, u * 1.4)) + .05 * (1 - Math.abs(y)) * weich(.05, .3, u)); return [0, 1, 2].map(k => K.p[k] + K.T[k] * x * G * lang + R[k] * rr * G + Q[k] * q * G * mi(.8, 1, o)); },
        (i, j) => { const t = Math.pow(i / nT, .92), y = j / nQ * 2 - 1, u = an(t)[0] / 3.65, l = Z.verlauf(f, u); return { u: t + .006 * Math.sin(y * 4 + e * 2 + t * 7) + .005 * Math.sin(y * 9 - t * 13 + e), v: y * .3, q: y * mi(.6, 1, weich(0, .4, t)) * (1 - .55 * weich(.7, 1, u)) * .62 + .03 * Math.sin(t * 23 + e), c: Z.F(l), cu: Z.F(misch(l, weiss ? "#ffffff" : "#c890ac", .16)), ca: Z.F(fa) }; }, [6, 15, weiss ? .4 : .62], { glanz: .3, durch: .75, ton: P.zz(.35, .65), flatter: .4 }); }
  };
  const S = [[0, 0, .3, 1, 1], [1.4, -.6, 2.7, .80, .8]].slice(0, klein ? 1 : 2);
  S.forEach(([x, y, a, h, off], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], H = 23 * h * mi(.5, 1, g), B = stengel([x, 0, y], [zu[0] * -.05, 1, zu[2] * -.05], H, { bieg: .16, zu, wackel: .02, z }), o = b * off;
    P.stiel(B, { r: [.15 * di, .10 * di], farbe: [...st, kopf], glieder: 22, glanz: .25, flaum: .2, stumpf: true });
    for (let j = 0; j < 5; j++) { const u = [.24, .40, .58, .86, .93][j]; P.blatt(abgang(B.bei(u), j * 2.5 + a + 1.3, mi(.62, .32, j / 4), .08), { l: [10, 9, 7.5, 6, 5][j] * h, b: klein ? .8 : .58, form: u => (.55 + .45 * Math.min(1, u * 3)) * Math.pow(1 - Math.pow(u, 2.6), .8), bogen: P.zz(.3, 1.0), bogenab: 1.5, falte: .4, dreh: P.zz(-.4, .4), farbe: ["#7f9c84", "#63856a", "#6b8d72"], unten: "#8aa68e", ader: "laengs", adern: 5, stark: .22, glanz: .2, flaum: .3, nu: 16, nv: 3 }); }
    const e = B.bei(1), A = stengel(schiebe(e, -.05).p, e.T, s > .1 ? 3 : 4, s > .1 ? { bieg: -.1, zu } : { zu, nick: 2.95 - Math.acos(e.T[1]), ab: .08 }); P.stiel(A, { r: .095 * di, farbe: kopf, seiten: 8, glieder: 24, flaum: .2 });
    const K = A.bei(1); if (!i) P.merke(schiebe(K, 1.7 * F).p);
    if (s > .1) { P.koerper(K, { profil: [[0, .15], [.3, .5], [1.4, .55], [1.8, .4], [1.9, 0]], form: (u, w) => [1 + .12 * Math.cos(w * 3), 0], farbe: ["#8f9a5e", "#a39a68"], seiten: 18 }); return; }
    if (o > .3) { const M = schiebe(K, .3 * F); for (let j = 0; j < 6; j++) { const q = abgang(M, j * 1.047, .10, .16 * F); P.stiel(Z.bahn([q.p, schiebe(q, 1.3 * F).p]), { r: .035 * F, farbe: "#dfe3b8", seiten: 5, glieder: 3 }); P.koerper(schiebe(q, 1.2 * F), { profil: [[0, .03], [.1, .09], [.8, .08], [.9, .01]].map(([t, r]) => [t * F, r * F]), farbe: "#ecc83c", seiten: 7, glieder: 5 }); }
      const G = P.stiel(Z.bahn([M.p, schiebe(M, 2.2 * F).p]), { r: .06 * F, farbe: "#cfdc9a", seiten: 6, glieder: 3 }).bei(1); for (let j = 0; j < 3; j++) { const q = abgang(G, j * 2.094, .45); P.stiel(Z.bahn([q.p, schiebe(q, .55 * F).p]), { r: .04 * F, farbe: "#e3e8b8", seiten: 5, glieder: 3 }); } }
    bluete(K, o);
  });
} });
