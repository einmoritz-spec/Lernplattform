/* März-Veilchen, Viola odorata: Rosette aus herz- bis nierenförmigen, gekerbten Blättern an langen Stielen, einzelne dunkelviolette Blüten an oben umgebogenen Stielen: zwei Blütenblätter hoch, zwei zur Seite, eins nach unten, hinten ein Sporn */
Pflanze3D.art("veilchen", { h: 8, nah: 3.2, blatt: [0, 3, 1], blattnah: 6, bau(P, { b, g, v, s, klein }) {
  if (v > 0 || s > 0) b = 1; /* nach der Blüte kommt keine Knospe zurück */
  const Z = Pflanze3D, { ort, stengel, bahn, abgang, schiebe, mi, hell, misch, weich, GOLD } = Z, z = () => P.z(), G = klein ? 1.55 : 1;
  const T = [[0, 1.12], [.10, 1.04], [.35, .92], [.55, .86], [.75, .78], [.87, .64], [.95, .34], [1, .10]], herz = w => { const t = Math.abs(w) / Math.PI; let i = 0; while (i < 6 && T[i + 1][0] < t) i++; return mi(T[i][1], T[i + 1][1], (t - T[i][0]) / (T[i + 1][0] - T[i][0])) * (1 - .035 * Math.pow(Math.abs(Math.sin(w * 11)), 6)); };
  const n = klein ? 6 : 13; for (let i = 0; i < n; i++) { const u = i / n, a = i * GOLD + .9, x = Math.sin(a), y = Math.cos(a), weit = mi(4.4, 1.1, u) * P.zz(.85, 1.1) * mi(.6, 1, g) * (y > .6 ? .85 : 1), hoch = mi(1.5, 4.7, u) * P.zz(.85, 1.1) * mi(.5, 1, g) * (y > .4 ? .72 : 1), R = mi(1.75, 1.15, u) * P.zz(.85, 1.1) * mi(.7, 1, g), c = ["#4f8030", "#5c8d38", "#46742c", "#6a9a42"][i % 4];
    const B = bahn([[x * .15, 0, y * .15], [x * weit * .45, hoch * .66, y * weit * .45], [x * weit, hoch, y * weit]]); P.stiel(B, { r: [.07, .055], farbe: ["#8f9a5c", "#86a558"], haare: { n: 10, l: .05, r: .003, farbe: "#cfd8b4" } });
    const h = Math.min(.05 + .62 * y + P.zz(-.2, .2), hoch / R * .75); P.scheibe(ort(B.bei(1).p, [x * Math.cos(h), -Math.sin(h), y * Math.cos(h)]), { radius: R, umriss: herz, schuessel: u > .7 ? .5 : .12, bogen: P.zz(.12, .35), falte: u > .7 ? .4 : .08, welle: [.04, 3], farbe: [hell(c, .12), c, c], unten: hell(c, .25), aderfarbe: hell(c, .32), adern: 9, stark: .5, glanz: .36, flaum: .1, nw: klein ? 40 : 88, nr: 6 }); }
  /* Blütenstiele. Fünf ungleiche Blütenblätter um den Schlund, T zeigt aus der Blüte heraus */
  const bl = [[.10, 7.3, .12], [1.35, 6.0, .32], [-1.25, 5.3, .36], [.75, 3.9, .5]].slice(0, klein ? 2 : 4);
  if (s > .1 && !klein) for (let i = 0; i < 2; i++) { const E = stengel([0, .1, 0], [i ? .5 : -.4, .8, .5], 2.4, { bieg: 1.4, zu: [i ? .5 : -.5, -.5, .6] }); P.stiel(E, { r: .05, farbe: "#8f8a5c" }); P.kugel(E.bei(1), .34, { farbe: "#8a7a86", flaum: .4, seiten: 12 }); }
  for (const [k, [a, H0, w]] of bl.entries()) {
    const zu = [Math.sin(a), 0, Math.cos(a)], blick = Z.v.e([Math.sin(a) * .75, 0, 1]), jung = k === 3 || b < .06 || v > .8, H = H0 * mi(.55, 1, g), B = stengel([zu[0] * .2, 0, zu[2] * .2], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: .08, zu: blick, nick: jung ? 2.4 : 1.62, ab: .84, wackel: .03, z });
    P.stiel(B, { r: .05 * (klein ? 1.5 : 1), farbe: ["#a5a56a", "#8a9a55", "#8b7a5a"], glieder: 40 });
    if (!klein) for (const x of [-1, 1]) P.blatt(abgang(B.bei(.5), x * 1.4 + a, .35, .04), { l: .5, b: .1, form: "lanzett", farbe: "#8fa861", ader: "nein", nu: 4, nv: 1 });
    const K = B.bei(1), M = ort(K.p, K.T), S1 = (v > .5 ? .85 : 1) * G * mi(.55, 1, b) * (k ? .92 : 1); if (!k) P.merke(schiebe(M, .1, -.1).p);
    /* fünf stumpfe Kelchblätter mit Anhängseln nach hinten */
    for (let i = 0; i < 5; i++) { P.blatt(abgang(schiebe(M, -.12 * G), i * 1.257 + .6, jung ? .25 : 1.85, .07 * G), { l: .44 * G, b: .18 * G, form: "ei", bogen: -.3, farbe: "#66803f", ader: "nein", nu: 4, nv: 1 }); if (!klein) P.blatt(abgang(schiebe(M, -.12), i * 1.257 + .6, 2.6, .08), { l: .2, b: .13, form: "zunge", farbe: "#6f8747", ader: "nein", nu: 3, nv: 1 }); }
    if (v > .8 || s > .05) { P.koerper(M, { profil: [[-.05, .08], [.15, .2], [.42, .2], [.62, .03]].map(q => q.map(x => x * G)), farbe: ["#7f8f55", "#8f9a5e"], flaum: .4, seiten: 12 }); continue; }
    const f1 = k % 2 ? "#6233a4" : "#5a2c9a", f2 = k % 2 ? "#8049bc" : "#7540b2", welk = c => v > .5 ? misch(c, "#6a5a7a", .5) : c;
    P.stiel([schiebe(M, .05 * G, -.02).p, schiebe(M, -.28 * G, .06 * G).p, schiebe(M, (jung ? -.45 : -.62) * G, .20 * G).p], { r: u => G * (.13 - .03 * u), farbe: [f1, f2, f2], stumpf: true, seiten: 8, glieder: 5 });
    if (jung) { P.koerper(M, { profil: [[-.05, .08], [.25, .2], [.55, .17], [.8, .02]].map(q => q.map(x => x * G)), form: (u, t) => [1 + .12 * Math.cos(t * 3 + u * 4), 0], farbe: ["#6a7a48", f1, f2], seiten: 14 }); continue; }
    /* Richtung um den Schlund (0 = oben), Länge, Breite, Winkel */
    const o = mi(.55, 1, b); for (const [w2, l, br, wi, bo, art] of [[.50, 1.10, .60, 1.42, .30, 0], [-.50, 1.10, .60, 1.42, .30, 0], [2.02, .98, .54, 1.15, .35, 1], [-2.02, .98, .54, 1.15, .35, 1], [Math.PI, 1.06, .68, 1.02, .35, 2]])
      P.blatt(abgang(schiebe(M, .02), w2 + P.zz(-.06, .06), wi * o + v * .2, .06 * G), { l: l * S1, b: br * S1 * 1.12, form: x => .20 * (1 - x) + Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(x, 1.35))), .62) * (.2 + .8 * weich(0, .6, x)), bogen: bo, bogenab: 1, mulde: art === 2 ? .35 : -.12, welle: [.05, 2], farbe: (x, y) => { let c = misch(f1, f2, x * 1.1); c = misch("#efeaf6", c, weich(.10, art ? .36 : .26, x + Math.abs(y) * .04)); if (art === 2 || art === 1) c = misch(c, "#1f0d4a", .85 * Math.pow(Math.max(0, Math.cos(y * (art === 2 ? 13 : 8))), 5) * weich(.12, .22, x) * (1 - weich(.42, .66, x))); return welk(c); }, unten: hell(f2, .12), ader: "strich", adern: 11, stark: .28, aderfarbe: "#3a1f7c", glanz: .22, durch: .55, flaum: .15, nu: 16, nv: 9, streu: .15 });
    /* orangefarbener Griffel im Schlund, weiße Bärtchen seitlich */
    P.koerper(schiebe(M, .02 * G), { profil: [[0, .08], [.10, .07], [.18, .035], [.23, .01]].map(q => q.map(x => x * G)), farbe: ["#c9b070", "#e2801c", "#e8761a"], seiten: 8 });
  }
} });
