/* Schneeglöckchen, Galanthus nivalis: schmale blaugrüne Blätter, je Schaft eine hängende Blüte an fadendünnem Stiel unter dem grünen Hochblatt, drei große äußere und drei kurze innere Blütenblätter mit grünem Bogen an der Kerbe */
Pflanze3D.art("schneegloeckchen", { h: 15, nah: 5, blatt: [0, 4, 0], blattnah: 9, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich } = Z, z = () => P.z(), F = klein ? 1.75 : 1;
  const vorn = K => Math.atan2(Z.S(K)[2], K.N[2]); /* Richtung zum Betrachter */
  const blatt = (x, y, a, w, L) => P.blatt(abgang(ort([x, 0, y], [0, 1, 0], [0, 0, 1]), a, w, .12), { l: L, b: (klein ? 1.1 : .72) * P.zz(.9, 1.1), form: u => (.62 + .38 * Math.min(1, u * 2)) * Math.pow(1 - Math.pow(u, 9), .5), bogen: P.zz(.15, .55), bogenab: 1.6, falte: .22, mulde: .12, dreh: P.zz(-.2, .2), farbe: ["#a9b98c", "#5d8468", "#4f7a60", "#547f62"], unten: "#7f9f88", ader: "laengs", adern: 5, stark: .25, glanz: .22, flaum: .3, nu: 14, nv: 3 });
  const bluete = (K, o, H) => {
    P.koerper(schiebe(K, -.04), { profil: [[0, .07], [.1, .16], [.34, .2], [.56, .17], [.64, .09]].map(([x, r]) => [x * F * (1 + s * .9), r * F * (1 + s * 1.6)]), farbe: ["#7d9c4e", "#5f8a3e", "#6d9446"], seiten: 14, glanz: .35 }); if (s > .1) return;
    const M = schiebe(K, .54 * F), alt = v > .5, w0 = alt ? "#f1ead2" : "#fbfcfa", w1 = alt ? "#e9ddba" : "#ffffff";
    if (o > .1) { /* innere: verkehrt herzförmig mit Kerbe */
      P.kranz(M, { n: 3, l: 1.08 * F, b: .86 * F, ab: .05 * F, versatz: vorn(M), winkel: .30, bogen: -.10, mulde: .30, umriss: [[0, .3], [.15, .48], [.4, .74], [.65, .95], [.85, 1], [1, .92], [1.09, .7], [1.1, .48], [1.05, .22], [1, .05]], unten: (x, y) => misch(w0, "#5f9226", weich(.085, .05, Math.abs(x - .79 - .30 * y * y)) * (Math.abs(y) < .92 ? 1 : 0)), farbe: (x, y) => misch(w0, "#86a848", .5 * weich(.1, .3, x) * (.5 + .5 * Math.cos(y * 14))), ader: "nein", glanz: .3, durch: .6, nv: 10, streu: .1 });
      for (let i = 0; i < 6; i++) { const q = abgang(M, i * 1.047, .05, .03 * F); P.stiel(Z.bahn([schiebe(q, .15 * F).p, schiebe(q, .62 * F).p]), { r: [.045 * F, .012 * F], farbe: "#e2a436", seiten: 5, glieder: 3 }); } }
    /* äußere: löffelförmig, unten breiter, offen abgespreizt */
    P.kranz(M, { n: 3, l: 2.05 * F * mi(.72, 1, b), b: 1.12 * F * mi(.75, 1, b), ab: .09 * F, versatz: vorn(M) + Math.PI / 3, winkel: mi(.10, .92, o), bogen: mi(-.12, -.30, o), form: u => .17 + .83 * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.5) * .97), .9) - .17 * Math.pow(u, 5), mulde: mi(.75, .42, o), farbe: [alt ? "#dcd9a8" : "#e3ecd2", w0, w1, w1], ader: "laengs", adern: 9, stark: .16, aderfarbe: "#ccd6d2", glanz: .3, durch: .6, nu: 16, nv: 5, wirr: .12, streu: .1 });
  };
  const S = [[0, 0, .15, 1, 1], [.8, .4, .9, .84, .8], [-.8, .3, 2.7, .74, .35]].slice(0, klein ? 1 : 3);
  S.forEach(([x, y, a, h, off], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], H = 12.6 * h * mi(.45, 1, g), B = stengel([x, 0, y], [zu[0] * .10, 1, zu[2] * .10], H, { bieg: .38, zu, wackel: .02, z });
    P.stiel(B, { r: [.15 * (klein ? 1.5 : 1), .10 * (klein ? 1.6 : 1)], farbe: ["#a3b27a", "#5f8a4a", "#6b9650"], glanz: .3, stumpf: true });
    const e = B.bei(1), w = Math.acos(e.T[1]), o = b * mi(.35, 1, off);
    /* Hochblatt: grün mit hellem Hautrand, biegt sich über die Blüte */
    P.blatt(ort(schiebe(e, -.1).p, e.T, [0, 1, 0]), { l: 2.7 * h, b: .5 * F, form: u => .5 * (1 - u) + Math.pow(Math.sin(Math.PI * Math.min(1, u)), .8) * .7, bogen: b < .1 && g < .7 ? .2 : .95, falte: .95, farbe: (x, q) => misch("#6f9a48", "#dbe3bd", weich(.55, .95, Math.abs(q))), ader: "nein", glanz: .3, nv: 4 });
    const A = stengel(schiebe(e, -.05).p, e.T, 2.0 * h, { zu, nick: (b < .06 && g < .6 ? 1.2 : 3.02) - w, ab: .12 }); P.stiel(A, { r: .042 * (klein ? 2 : 1), farbe: "#7fa050", seiten: 6, glieder: 14 });
    const K = A.bei(1); if (!i) P.merke(schiebe(K, .7).p); bluete(K, o, h);
    blatt(x, y, a + 1.9, .10 + z() * .16, 9.6 * h * mi(.5, 1, g)); blatt(x, y, a + 4.6, .16 + z() * .2, 8.6 * h * mi(.5, 1, g));
  });
  if (!klein) { blatt(.5, -.5, 5.2, .25, 7.8); blatt(-.5, -.3, 3.6, .3, 7); }
} });
