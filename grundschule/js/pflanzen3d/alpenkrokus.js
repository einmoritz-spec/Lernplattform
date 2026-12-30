/* Weißer Alpen-Krokus, Crocus albiflorus: kleiner und schlanker als der Gartenkrokus, meist weiß, oft mit violetter Röhre, violettem Anflug oder Streifen; lange Röhre direkt aus dem Boden, orange Narbe, ganz schmale Blätter mit weißem Mittelstreifen */
Pflanze3D.art("alpenkrokus", { h: 11, nah: 5.5, blatt: [.5, 3, .5], blattnah: 6.5, sorten: [0, 1, 2], bau(P, { g, b, v, s, auf, sorte, klein }) {
  if (v > 0 || s > 0) b = 1;
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, misch, weich } = Z, z = () => P.z(), F = klein ? 1.35 : 1, k = sorte % 4;
  /* innen · außen (Ansatz zur Spitze) · Röhre (unten nach oben) · Adern, Stärke */
  const [IN, AU, RO, AD, stark] = [
    [["#cfc0e4", "#f6f3fa", "#ffffff", "#ffffff"], ["#7c58ac", "#c9b8e2", "#fbfafd", "#ffffff"], ["#f0ede2", "#b7a2d4", "#8862b2"], "#8d6cbc", .22],
    [["#e9eadc", "#fbfbf8", "#ffffff"], ["#d6d8c4", "#f6f6f2", "#ffffff"], ["#f1eee2", "#e9e9da"], "#b9b9c4", .1],
    [["#d5c6e8", "#f4f0f9", "#fdfcff"], ["#6d469e", "#b49cd6", "#ece6f5", "#fbfafd"], ["#efeade", "#9a78c0", "#7048a0"], "#5c3494", .6],
    [["#c4b0e2", "#b9a2de", "#a98ed6", "#c0aae4"], ["#8a68bc", "#b49cda", "#bea8e0", "#d0c0ea"], ["#ece8e0", "#a68cc8", "#8060ac"], "#62409c", .35]][k];
  const O = [[0, 0, .2, 1, 1], [1.3, .6, .6, .82, .92], [-1.2, .5, 2.8, .68, .25]].slice(0, klein ? 2 : 3);
  O.forEach(([x, y, a, h, off], i) => {
    const zu = [Math.cos(a), 0, Math.sin(a)], o = b * auf * (v > .4 ? .25 : 1) * mi(.3, 1, off), H = 5 * h * mi(.55, 1, g) * (klein ? .85 : 1), B = stengel([x, 0, y], [zu[0] * (i ? .17 : .05), 1, zu[2] * (i ? .17 : .05)], H, { bieg: .12 + (v > .4 ? .9 : 0), zu: i ? zu : [.4, 0, 1], wackel: .012, z });
    if (s > .1) { /* Frucht: eine kurze Kapsel kommt dicht über dem Boden heraus */ if (!i) { P.merke([0, 1.5, 0]); const h2 = mi(.6, 2, s), C = stengel([0, 0, 0], [.05, 1, .1], h2, {}); P.stiel(C, { r: .13 * F, farbe: ["#e4e2cc", "#a8b274"] }); P.koerper(C.bei(1), { profil: [[0, .14], [.3, .3], [1, .28], [1.45, .03]].map(([t, r]) => [t * F, r * F]), form: (u, w) => [1 + .09 * Math.cos(w * 3), 0], farbe: s > .6 ? ["#a89454", "#c4ac70"] : ["#96a460", "#b0b070"], seiten: 15, glieder: 8 }); } return; }
    P.stiel(B, { r: u => (.14 - .02 * Math.pow(u, 5)) * (klein ? 1.6 : 1), farbe: RO, seiten: 9 });
    P.koerper(B.bei(0), { profil: [[0, .28], [1.3 * h, .23], [2.6 * h, .19]].map(([t, r]) => [t, r * (klein ? 1.4 : 1)]), form: (u, w) => [1, u > .8 ? .35 * Math.cos(w) : 0], farbe: ["#e8e4d2", "#dfe2c6", "#c6d09e"], seiten: 10 });
    const K = B.bei(1), L = 3.3 * F * h ** .4 * mi(.62, 1, b); if (!i) P.merke(schiebe(K, L * .5).p);
    for (const e of [1, 0]) P.kranz(schiebe(K, -.45 * F), { n: 3, l: (L + .45) * (e ? .94 : 1), b: L * (e ? .34 : .39) * mi(.72, 1, b), ab: .13 * F * (klein ? 1.2 : 1), versatz: e * Math.PI / 3 + Math.atan2(Z.S(K)[2], K.N[2]) + .42, winkel: mi(.14, .34, o), bogen: mi(-.3, e ? .12 : .22, o), bogenab: .6, mulde: mi(.75, .38, o), form: u => .2 + .8 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(u, 1.05) * .5 + .02)), 1.5) * Math.pow(1 - Math.pow(u, 4.5), .65) - .2 * Math.pow(u, 4),
      farbe: v > .4 ? IN.map(c => misch(c, "#b49c84", .5)) : IN, unten: v > .4 ? AU.map(c => misch(c, "#a89078", .45)) : AU, ader: "strich", adern: 13, stark, aderfarbe: AD, glanz: .4, durch: .8, nu: 14, nv: 5, wirr: .06, streu: .2 });
    if (o < .12) return; const M = schiebe(K, .1);
    for (let j = 0; j < 3; j++) { const q = abgang(M, j * 2.094 + a + .5, .12, .1 * F); P.stiel(Z.bahn([q.p, schiebe(q, .6 * F).p]), { r: .03 * F, farbe: "#f2ead2", seiten: 5, glieder: 3 }); P.koerper(schiebe(q, .5 * F), { profil: [[0, .03], [.1, .075], [.75, .06], [.9, .01]].map(([t, r]) => [t * F, r * F]), farbe: "#f4c22c", seiten: 7, glieder: 5, glanz: .1 }); }
    const E = P.stiel(Z.bahn([M.p, schiebe(M, 1.4 * F).p]), { r: .035 * F, farbe: ["#f4e6c8", "#f2a02c"], seiten: 6, glieder: 3 }).bei(1);
    for (let j = 0; j < 3; j++) P.blatt(abgang(E, j * 2.094 + a, .4, .01), { l: .6 * F, b: .26 * F, umriss: [[0, .2], [.4, .32], [.75, .75], [.98, 1], [.90, .8], [1.06, .66], [.93, .48], [1.08, .32], [.95, .16], [1.05, .02]], bogen: .3, mulde: 1.1, farbe: ["#f6a82c", "#f49420", "#ee8418"], ader: "nein", glanz: .15, durch: .8, nv: 3 });
  });
  const n = klein ? 7 : 12; for (let i = 0; i < n; i++) { const [x, y] = O[i % O.length], a = i * 2.4 + .9; P.blatt(abgang(ort([x, 0, y], [0, 1, 0], [0, 0, 1]), a, P.zz(.12, .55), .2), { l: P.zz(3.5, 6.2) * mi(.55, 1, g) * (1 + .45 * weich(0, .6, s)) * (klein ? .85 : 1), b: klein ? .42 : .26, form: u => Math.pow(1 - Math.pow(u, 5), .7), bogen: P.zz(.15, .85), bogenab: 1.5, falte: -.25, farbe: (u, q) => misch("#e3ead8", misch("#9db184", "#426d34", weich(0, .18, u)), weich(.10, .32, Math.abs(q) + Math.max(0, u - .85) * 3)), unten: "#6f9464", ader: "nein", glanz: .4, nu: 10, nv: 4 }); }
} });
