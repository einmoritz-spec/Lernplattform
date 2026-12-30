/* Wiesen-Schaumkraut, Cardamine pratensis: Rosette aus Fiederblättern mit rundlichen Blättchen, am Stängel schmale Fiedern, oben eine gewölbte Traube blasslila Kreuzblüten mit dunkleren Adern, darunter die ersten schmalen Schoten */
Pflanze3D.art("wiesenschaumkraut", { h: 34, nah: 8, blatt: [0, 2.5, 2], blattnah: 13, bau(P, { g, b, v, s, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, schwenke, mi, hell, weich, GOLD } = Z, z = () => P.z(), ab = a => Z.v.m(a, -1), fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]), gr = "#4f7a35", G = klein ? 1.85 : 1;
  const rund = u => Math.pow(Math.sin(Math.PI * Math.min(1, u * .97 + .03)), .55);
  const fieder = (r, L, n, unten) => { const B = stengel(r.p, r.T, L, { bieg: unten ? .75 : .25, zu: ab(r.N) }), an = u => { const o = B.bei(u); return ort(o.p, o.T, r.N); }; P.stiel(B, { r: [.06, .035], farbe: "#7f9a52", seiten: 5, glieder: 7 });
    for (let i = 0; i < n; i++) { const u = mi(unten ? .30 : .16, .86, i / (n - 1)), k = unten ? mi(.55, 1, i / n) : mi(1, .75, i / n); for (const e of [-1, 1]) P.blatt(schwenke(an(u + e * .012), e * (unten ? 1.35 : .95)), unten ? { l: 1.15 * k, b: 1.0 * k, form: rund, bogen: .25, falte: .1, farbe: [gr, hell(gr, .08)], unten: hell(gr, .22), adern: 3, stark: .4, glanz: .3, nu: 6, nv: 2 } : { l: 1.9 * k, b: .26, form: "linear", bogen: .25, falte: .3, farbe: hell(gr, .04), ader: "laengs", adern: 1, nu: 4, nv: 1 }); }
    P.blatt(an(1), unten ? { l: 1.8, b: 1.75, form: rund, welle: [.08, 3], bogen: .3, farbe: [gr, hell(gr, .06)], unten: hell(gr, .22), adern: 3, stark: .5, glanz: .3, nu: 8, nv: 2 } : { l: 2.3, b: .34, form: "linear", bogen: .2, falte: .3, farbe: gr, ader: "laengs", adern: 1, nu: 4, nv: 1 }); };
  for (let i = 0, n = klein ? 5 : 9; i < n; i++) fieder(abgang(schiebe(fuss, .1), i * GOLD + .5, mi(1.15, .55, i / n), .15), mi(6.5, 4.5, i / n), klein ? 2 : 4, true);
  /* Blüte: vier breite, leicht schüsselförmige Blütenblätter über Kreuz, sechs gelbe Staubbeutel */
  const bluete = o => P.vorlage((t, r) => { const w = mi(.30, 1.12, o), L = 1.02 * G;
    t.kranz(r, { n: 4, l: .42 * G, b: .22 * G, ab: .05 * G, winkel: mi(.2, .75, o), bogen: -.2, form: "elliptisch", mulde: .4, farbe: ["#8f9a50", "#a9a566"], ader: "nein", versatz: .78, nu: 4, nv: 1 });
    t.kranz(schiebe(r, .12 * G), { n: 4, l: L, b: L * .98, ab: .05 * G, winkel: w, wirr: .2, bogen: mi(-.5, .45, o), bogenab: 1.2, mulde: .14, welle: [.07, 2], form: u => Math.pow(u, .62) * Math.pow(1 - Math.pow(u, 5), .5) * 1.14, farbe: ["#dfe0b8", "#eee4f5", "#e6d6f1", "#dcc6ec"], unten: "#dcc2ea", ader: "strich", adern: 9, stark: .55, aderfarbe: "#a37cc0", glanz: .15, durch: .8, nu: 9, nv: 3 });
    if (o > .5) { t.faeden(schiebe(r, .15 * G), { n: 6, l: .48 * G, d: .018 * G, von: .2, spreiz: .42, farbe: "#dfe3b0", kopf: { r: .05 * G, l: .15 * G, farbe: "#e8cf3a" } }); t.stiel([[0, .1 * G, 0], [0, .62 * G, 0]], { r: .04 * G, farbe: "#9db062", seiten: 5, glieder: 2, stumpf: true }); } });
  const V = [bluete(1), bluete(.9), bluete(.45)], knospe = P.vorlage((t, r) => { t.koerper(r, { profil: [[0, .06], [.12, .14], [.32, .16], [.5, .08], [.55, 0]].map(([x, q]) => [x * G, q * G]), farbe: u => u > .55 ? "#c39ad0" : "#8f9560", seiten: 8, glieder: 6 }); });
  const schote = (r, l, reif) => P.stiel(stengel(r.p, r.T, l, { bieg: -.35, zu: ab(r.N) }), { r: u => .06 * Math.pow(Math.sin(Math.PI * Math.min(.96, u * .9 + .08)), .4), farbe: reif ? "#8a7a48" : "#7d9450", seiten: 5, glieder: 7, stumpf: true });
  for (const [a, h, w] of [[.6, 1, .03], [2.7, .80, .20], [4.9, .64, .26]].slice(0, klein ? 1 : 3)) {
    const zu = [Math.cos(a), 0, Math.sin(a)], H = 31 * h * mi(.6, 1, g), B = stengel([zu[0] * .25, .1, zu[2] * .25], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: -w * .6 + .06, zu, wackel: .025, z });
    P.stiel(B, { r: [.17, .09], farbe: ["#8d7560", "#86a052", "#8aa45a"], seiten: 8, rillen: 6, glieder: 18 });
    for (let i = 0, n = klein ? 3 : 5; i < n; i++) fieder(abgang(B.bei(.14 + i * .56 / n), i * GOLD + a, .75, .1), mi(5.2, 3.2, i / n) * mi(.8, 1, h), klein ? 2 : 5, false);
    /* Traube: lange Stiele unten, kurze oben, so entsteht die gewölbte Kuppel. In der Mitte Knospen */
    const n = klein ? 11 : Math.round(19 * mi(.75, 1, h)), lang = 4.4 / H; for (let i = 0; i < n; i++) { const u = i / (n - 1), o = B.bei(1 - lang * Math.pow(1 - u, 1.15)), wo = abgang(o, i * GOLD, mi(1.12, .12, Math.pow(u, 1.5)), .05), l = mi(3.0, .55, Math.pow(u, 1.1)) * P.zz(.9, 1.1), A = stengel(wo.p, wo.T, l, { bieg: -.55 * (1 - u), zu: ab(wo.N) });
      P.stiel(A, { r: .036 * (klein ? 1.6 : 1), farbe: "#9aa85e", seiten: 5, glieder: 5 }); const E = A.bei(1), e = ort(E.p, E.T, Z.v.p(wo.N, [0, 0, .3])), offen = b * 1.12 - u * 1.02;
      if (s > .1 || v > .5 && u < .5) schote(E, mi(3.2, 1.5, u), s > .5); else P.setze(offen > .32 ? V[i % 2] : offen > .16 ? V[2] : knospe, e, P.zz(.92, 1.08) * (offen > .16 ? 1 : mi(1, .7, u))); }
    P.merke(Z.v.p(B.bei(1).p, B.bei(1).T, -.6));
    if (b > .6 && !klein) for (let i = 0; i < 4; i++) { const o = abgang(B.bei(1 - lang - .02 - i * .028), i * GOLD + 1, .85, .06), A = stengel(o.p, o.T, 1.9, { bieg: -.4, zu: ab(o.N) }); P.stiel(A, { r: .035, farbe: "#93a45a", seiten: 5, glieder: 4 }); schote(ort(A.bei(1).p, A.bei(1).T, o.N), mi(1.6, 2.6, i / 4)); }
  }
} });
