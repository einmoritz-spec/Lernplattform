/* Scharbockskraut, Ficaria verna: niedriger Teppich aus fettig glänzenden herzförmigen Blättern, darüber lackgelbe Sterne aus acht bis zwölf schmalen Blütenblättern */
Pflanze3D.art("scharbockskraut", { h: 9, nah: 4, blatt: [1.5, 2, 3], blattnah: 6, bau(P, { b, auf, v, s, g, klein }) {
  if (v > 0 || s > 0) b = 1; /* nach der Blüte kommt keine Knospe zurück */
  const Z = Pflanze3D, { ort, stengel, bahn, abgang, schiebe, mi, hell, misch, weich, GOLD } = Z, z = () => P.z(), G = klein ? 1.5 : 1;
  const T = [[0, 1.04], [.12, .97], [.35, .93], [.55, .92], [.74, .86], [.87, .72], [.95, .38], [1, .08]], herz = ph => w => { const t = Math.abs(w) / Math.PI; let i = 0; while (i < 6 && T[i + 1][0] < t) i++; return mi(T[i][1], T[i + 1][1], (t - T[i][0]) / (T[i + 1][0] - T[i][0])) * (1 + .035 * Math.cos(w * 7 + ph)); };
  const n = klein ? 8 : 21; for (let i = 0; i < n; i++) { const u = i / n, a = i * GOLD, x = Math.sin(a), y = Math.cos(a), weit = mi(5.2, .9, Math.pow(u, .85)) * P.zz(.85, 1.12) * mi(.6, 1, g), hoch = mi(.9, 4.0, u) * P.zz(.8, 1.15) * mi(.55, 1, g) * (y > .5 ? .78 : 1), R = mi(1.45, 1.05, u) * P.zz(.8, 1.15), c = ["#3f7430", "#4a8136", "#386a2e", "#568c3c"][i % 4], h = Math.min(.02 + .6 * y + P.zz(-.22, .22), hoch / R * .75);
    const B = bahn([[x * .3, 0, y * .3], [x * weit * .55, hoch * .55, y * weit * .55], [x * weit, hoch, y * weit]]); P.stiel(B, { r: [.075, .06], farbe: ["#b9a88a", "#8fa65c"], glanz: .5, durch: .4, seiten: 6 });
    P.scheibe(ort(B.bei(1).p, [x * Math.cos(h) + P.zz(-.2, .2), -Math.sin(h), y * Math.cos(h)]), { radius: R, umriss: herz(z() * 6), schuessel: .14, bogen: .1, falte: .06, welle: [.05, 4], farbe: [hell(c, .12), c, c], unten: hell(c, .28), aderfarbe: hell(c, .3), adern: 7, stark: .34, glanz: .72, durch: .45, nw: klein ? 30 : 56, nr: 5 }); }
  const bl = [[.15, 7.9, .08], [1.35, 6.4, .42], [-1.25, 6.8, .40], [.5, 4.4, .60], [2.7, 7.6, .28]].slice(0, klein ? 2 : 5);
  for (const [k, [a, H0, w]] of bl.entries()) {
    const zu = [Math.sin(a), 0, Math.cos(a)], jung = b < .06 || !klein && k === 3 && v < .5, o = jung ? 0 : b * auf, H = H0 * mi(.55, 1, g), B = stengel([zu[0] * .3, 0, zu[2] * .3], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: -.2, zu, nick: k ? .55 : .5, ab: .7, wackel: .05, z });
    const B2 = o || jung ? B : B; P.stiel(B2, { r: klein ? .1 : [.085, .065], farbe: ["#a8936a", "#8fa35a", "#7d9a4c"], glanz: .45, rillen: 5 });
    const K = B.bei(1); if (!k) P.merke(K.p);
    /* drei kahnförmige gelbgrüne Kelchblätter */
    P.kranz(schiebe(K, -.03), { n: 3, l: .85 * G, b: .5 * G, ab: .06, winkel: jung ? .18 : mi(.3, 1.6, o), bogen: jung ? -.4 : .2, form: "ei", mulde: .6, farbe: ["#b3b964", "#a3b254"], ader: "laengs", adern: 3, durch: .6, nu: 6, nv: 2 });
    if (s > .05 || v > .8) { for (let i = 0; i < 12; i++) P.kugel(abgang(K, i * GOLD, Math.sqrt((i + .5) / 12) * 1.4, .14), .10 * G, { farbe: "#7f9a48", hoch: 1.3, seiten: 6, glieder: 4 }); continue; }
    if (jung) { P.koerper(K, { profil: [[-.02, .08], [.25, .30], [.55, .28], [.78, .02]].map(q => q.map(x => x * G)), farbe: ["#93a34a", "#c9b93a", "#d6b428"], seiten: 12 }); continue; }
    const N = klein ? 8 : [9, 8, 10, 8, 8][k], L = 1.42 * G * mi(.55, 1, b) * (k ? .93 : 1.05), hellg = v * .6; for (let i = 0; i < N; i++) P.blatt(abgang(schiebe(K, .02 + (i % 2) * .02), i * 6.283 / N, mi(.20, i % 2 ? 1.28 : 1.42, o) + P.zz(-.09, .09), .10 * G), { l: L * P.zz(.92, 1.06), b: L * .37, form: x => .30 * (1 - x) + Math.pow(Math.sin(Math.PI * Math.pow(x, 1.15)), .8) * .92, bogen: mi(-.4, .02, o) + P.zz(-.12, .12), bogenab: 1, mulde: .32, farbe: ["#e2b80a", "#f5d60e", "#fce31c", "#fdea2c"].map(c => misch(c, "#f6efc6", hellg)), unten: x => misch("#8f8f3a", "#d9bc2c", .25 + x * .7), ader: "strich", adern: 6, stark: .18, aderfarbe: "#d69a08", glanz: .8, durch: .45, nu: 10, nv: 3, streu: .25 });
    if (o > .25) { P.kugel(schiebe(K, .1 * G), .17 * G, { farbe: "#a2ad34" }); if (!klein) for (let i = 0; i < 16; i++) P.kugel(abgang(schiebe(K, .12), i * GOLD, Math.sqrt((i + .5) / 16) * 1.3, .13), .05, { farbe: "#aebb42", hoch: 1.5, seiten: 5, glieder: 3 });
      P.faeden(schiebe(K, .02), { n: klein ? 10 : 34, l: .42 * G, d: klein ? .045 : .02, spreiz: .85, von: .25, ab: .13 * G, bogen: -.3, farbe: ["#d6b02a", "#f0cc30"], kopf: { r: .052 * G, l: .17 * G, farbe: "#f2bc14" }, wirr: .25 }); }
  }
} });
