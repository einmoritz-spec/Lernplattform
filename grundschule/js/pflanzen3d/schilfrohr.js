/* Schilfrohr, Phragmites australis: schlanker, straffer Halm mit Knoten, Blätter zweizeilig, vom Wind alle nach einer Seite gedreht wie Fahnen, oben eine große, zur selben Seite nickende Rispe.
   Im Mai frische spitze Triebe, im Sommer blaugrün, ab August violettbraune Rispe, im Herbst von unten her gelb, im Winter strohfarben, fast ohne Blätter, mit silbrig wolliger Fahne.
   einzel: 1 baut nur einen Halm (für die Schilflandschaft, tools/pflanze3d/halme.js), knick: 1 einen alten, abgebrochenen */
Pflanze3D.art("schilfrohr", { h: 240, nah: 48, blatt: [14, 120, 0], blattnah: 60, bau(P, { g, b, v: verb, s, klein, einzel, knick }) {
  const Z = Pflanze3D, { v, stengel, abgang, schiebe, ort, mi, klemm, hell, dunkel, misch, weich } = Z, z = () => P.z(), du = weich(.1, .3, s), alt = weich(.55, .85, s), D = klein ? 1.35 : 1, rispe = Math.max(b, s > .1 ? 1 : 0, verb > .5 ? 1 : 0), wolle = Math.max(alt, weich(.2, .5, s) * .45);
  const GR = ["#58804f", "#648b52", "#4f7849", "#6c9058"], GE = ["#bfa655", "#b0985a", "#a3985a", "#c9b26a"], ST = ["#c2ab7c", "#b09a6e", "#cbb68a", "#a38d64"];
  /* Ährchen: schmal und violettbraun, später lange seidige Haare */
  const vio = [misch("#6d4a4e", "#9a8266", wolle), misch("#83605a", "#b39c7e", wolle), misch("#5b3f47", "#8d765c", wolle)];
  const aehr = P.vorlage((t, r) => { for (let i = 0; i < 3; i++) t.blatt(abgang(schiebe(r, i * .22), i * 2.4, .22 + wolle * .25, .02), { l: 1.15 - i * .1, b: .24 * D, form: "lanzett", bogen: .1, farbe: vio[i], ader: "nein", durch: .5, flaum: .3, nu: 3, nv: 1 });
    if (wolle > .2) for (let i = 0; i < (klein ? 1 : 3); i++) t.blatt(abgang(schiebe(r, .15 + i * .2), i * 2.4, mi(.3, .75, z()), .02), { l: mi(.5, 1.1, wolle), b: .20 * D, form: "linear", bogen: .5, farbe: misch("#d3c5b0", "#efe7da", z()), ader: "nein", durch: .9, flaum: .6, nu: 1, nv: 1 }); });
  /* ein Halm: fuss, Höhe, Neigung, Windseite (Winkel rundherum, 0 = nach rechts) */
  function halm(x, zz, H, w, wind) {
    const zu = [Math.cos(wind), 0, Math.sin(wind)], jung = g < .7, B = stengel([x, 0, zz], [zu[0] * w, 1, zu[2] * w], H, { bieg: P.zz(.03, .10), zu, wackel: .012, z }), K = Math.round(mi(9, 17, klemm(H / 250))), ph = z() * 9;
    const reif = u => klemm(du * 1.7 - u * .7), cH = u => { const c = misch(misch("#8f9c5c", "#6f9155", u), misch("#b8a263", "#a59b5c", u), reif(u)); return misch(c, misch("#b89e6c", "#cdb88c", .5 + .5 * Math.sin(u * 40 + ph)), alt); };
    const R = u => mi(.52, jung ? .22 : .15, Math.pow(u, 1.2)) * D, ende = rispe > .05 ? .86 : jung ? .8 : .93;
    P.stiel(B, { r: u => { const f = u * K / ende; return R(u) * (1 + .22 * Math.exp(-Math.pow((f - Math.round(f)) * 9, 2))); }, farbe: cH, seiten: 8, glieder: klein ? 24 : K * 5, glanz: .4, bis: ende, stumpf: true });
    /* Sitzplätze: Punkt, Richtung und Halbmesser in der Höhe u, für Vögel am Halm */
    (P.halme ||= []).push({ l: B.l, ende, bei: u => ({ ...B.bei(u * ende), r: R(u * ende) }) });
    if (knick) return;
    /* Blätter: zweizeilig angelegt, doch die Scheiden drehen sich im Wind, bis alle zur selben Seite wehen */
    for (let i = 1; i <= K; i++) {
      const u = i / K * ende, o = B.bei(u), q = i / K, da = z(); if (du > .5 && da < (1 - q) * .55) continue; if (q < .24 || !jung && q < .32 && da < .6) continue; if (alt > .3 && da < mi(0, .74, alt) + .1) continue;
      const rf = klemm(reif(q) + P.zz(-.25, .25) * du), n = Math.floor(z() * 4), c = misch(misch(GR[n], GE[n], rf), ST[n], Math.max(alt, rf > .85 ? .35 : 0)), a = wind + (i % 2 ? 1 : -1) * P.zz(.1, .85) + (z() < .12 ? Math.PI : 0), l = (jung ? mi(20, 34, q) : 46 * Math.pow(Math.sin(Math.PI * mi(.22, .88, q)), .8)) * P.zz(.85, 1.12) * (alt > .3 ? .8 : 1), haengt = alt > .3 ? P.zz(1.0, 2.0) : 0;
      /* Scheide umhüllt den Halm unter dem Blatt */
      P.stiel(B, { r: x => R(x) * 1.22 + .03, von: Math.max(0, u - ende / K * .85), bis: u, farbe: [misch(c, cH(u), .5), misch(c, cH(u), .3), hell(c, .15)], rillen: 9, seiten: 8, glieder: 3, flaum: .15 });
      const zuB = [Math.cos(a), 0, Math.sin(a)], sw = jung ? P.zz(.16, .32) : mi(1.0, .42, q) * P.zz(.8, 1.15) + haengt * .3, T = v.e([zuB[0] * Math.sin(sw) + o.T[0] * .2, Math.cos(sw), zuB[2] * Math.sin(sw)]), N = v.e([-zuB[0] * Math.cos(sw), Math.sin(sw), -zuB[2] * Math.cos(sw)]);
      P.blatt({ p: v.p(o.p, zuB, R(u)), T, N: v.e(v.p(N, T, -v.k(N, T))) }, { l, b: (jung ? 2.3 : 3.3) * P.zz(.85, 1.1) * (klein ? 1.15 : 1) * (1 - alt * .35), form: x => (.62 + .38 * Math.min(1, x * 5)) * Math.pow(1 - Math.pow(x, 1.6), .85), bogen: (jung ? P.zz(.1, .4) : P.zz(.45, 1.25)) + haengt, bogenab: P.zz(1.3, 2.4), falte: .22 + alt * .4, dreh: P.zz(-.9, .9) * (1 + alt * 1.6), seit: P.zz(-.2, .2), farbe: [hell(c, .12), c, c, misch(c, rf > .3 ? "#a98750" : "#8ba35c", .5)], unten: hell(c, .1), ader: "laengs", adern: 11, stark: .35, aderfarbe: hell(c, .28), glanz: .28, durch: .5, nu: klein ? 8 : 14, nv: 1 });
    }
    /* Spitze ohne Rispe: das jüngste Blatt steht noch eingerollt wie ein Speer */
    if (rispe < .05) { const o = B.bei(ende), c = misch("#769a56", "#8aa860", z()); P.blatt(Z.rolle(o, z() * 6), { l: jung ? 24 : 30, b: 1.5, form: "gras", falte: .9, bogen: .15, farbe: [c, c, hell(c, .1)], ader: "laengs", adern: 7, stark: .3, nu: 8, nv: 1 }); return; }
    /* Rispe: aus jedem Knoten der Achse mehrere dünne Äste, alle hängen zur Windseite über */
    const o = B.bei(ende), L = P.zz(29, 37) * mi(.55, 1, rispe), A = stengel(o.p, o.T, L, { bieg: P.zz(.55, .95), zu, wackel: .02, z }), M = klein ? 9 : 15, offen = mi(.35, 1, Math.max(b, s > .1 ? 1 : 0)) * mi(1, .72, alt), cA = misch("#8d7a56", "#b8a27a", Math.max(du, alt)); P.merke(A.bei(.5).p);
    P.stiel(A, { r: u => mi(.15, .04, u) * D, farbe: cA, seiten: 5, glieder: 14 });
    for (let i = 0; i < M; i++) { const t = i / (M - 1), q = A.bei(mi(.03, .97, t)), n = klein ? 3 : i < 2 ? 5 : 4; for (let k = 0; k < n; k++) {
      const a = P.zz(0, 6.283), l = mi(17, 5, Math.pow(t, .8)) * P.zz(.7, 1.1) * mi(.7, 1, Math.sin(Math.PI * mi(.3, .8, t))), w0 = abgang(q, a, mi(.55, .32, t) * offen, .05), T = v.e(v.p(w0.T, zu, .35 * offen)), E = stengel(q.p, T, l, { bieg: P.zz(.5, 1.15) * offen, zu: v.e([zu[0], -.5, zu[2]]), wackel: .08, z });
      P.stiel(E, { r: .035 * D * (klein ? 1.6 : 1), farbe: cA, seiten: 4, glieder: 5 });
      const m = Math.max(3, Math.round(l * (klein ? .22 : wolle > .3 ? .48 : .95))); for (let j = 0; j < m; j++) { const e = E.bei(mi(.22, 1, j / (m - 1))); P.setze(aehr, abgang(e, z() * 6.283, P.zz(.2, .7), .08), P.zz(.85, 1.2) * (klein ? 2.3 : wolle > .3 ? 1.15 : 1) * mi(.7, 1, rispe)); } } }
  }
  const H = mi(.22, 1, Math.pow(g, 1.1)); if (einzel) { const h = P.zz(212, 262) * H * (knick ? P.zz(.35, .7) : 1); halm(0, 0, h, P.zz(-.03, .07), P.zz(-.45, .45)); return; }
  halm(0, 0, 246 * H, .02, .15); halm(-13, -5, 205 * H, -.02, -.2); halm(12, -8, 222 * H, .06, .35); if (!klein) { halm(5, 9, 172 * H, .03, .1); halm(-24, 3, 186 * H, -.05, .3); }
  P.merke([4, 170 * H, 0]);
} });
