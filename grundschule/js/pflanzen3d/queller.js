/* Queller, Salicornia europaea: fleischige, blattlose, gegliederte Pflanze, von unten an buschig verzweigt, Äste immer zu zweit gegenüber und aufwärts gebogen wie ein Kerzenleuchter. Unten glatte, lange Glieder, oben perlige Ähren aus kurzen, tonnenförmigen Gliedern. Sommers glasig grün, im Herbst unten leuchtend rot, die Ähren weinrot */
Pflanze3D.art("queller", { h: 22, nah: 7, blatt: [0, 5, 2], blattnah: 9, bau(P, { g, s, monat, klein }) {
  const Z = Pflanze3D, { v: V, ort, abgang, schiebe, mi, misch, weich } = Z, z = () => P.z(), t = monat + z() * .4, gelb = weich(8.4, 9.2, t), rot = Math.max(weich(8.9, 10, t), weich(.2, .7, s) * (monat > 8 ? 1 : 0)), S = klein ? [6, 3] : [10, 6];
  /* Vorlagen sind eine Einheit lang, r ist ihr Halbmesser. Hell gebaut, die Farbe kommt beim Setzen dazu */
  const teil = (r, profil, kragen) => ({ r, v: P.vorlage((q, o) => q.koerper(o, { profil: profil.map(([x, y]) => [x, y * r]), form: (u, w) => [1 + kragen * Math.cos(w * 2) * u, u > .7 ? kragen * .5 * Math.cos(w * 2) : 0], farbe: ["#d8dcc6", "#f6f8ec", "#ffffff", "#ffffff", "#eadfce"], seiten: S[0], glieder: S[1], glanz: .55, durch: .7 })) });
  const glied = teil(.2, [[-.05, .62], [.12, .74], [.5, .84], [.82, 1], [.95, 1], [1.02, .74]], .08), perle = teil(.42, [[-.08, .66], [.12, .86], [.45, 1], [.78, 1.02], [.94, .92], [1.04, .62]], .07), kuppe = teil(.40, [[-.08, .7], [.25, .92], [.6, .8], [.88, .42], [1, .02]], 0);
  const bluete = P.vorlage((q, r) => { q.stiel([[0, 0, 0], [0, .05, 0], [0, .1, 0]], { r: .012, farbe: "#f0ecc0", seiten: 3, glieder: 2 }); q.kugel({ ...r, p: [0, .11, 0] }, .035, { farbe: "#f2dc6a", seiten: 5, glieder: 3 }); }), bl = !klein && monat >= 7.8 && monat < 9.4;
  /* hoch: 0 am Fuß, 1 in den Spitzen; oben: Glied einer Ähre */
  const farbe = (hoch, oben, eigen) => { const gr = oben ? misch("#6fa653", "#a3c763", eigen * .8) : misch("#a9bd4c", "#7aae4c", Math.min(1, hoch * 1.7 + eigen * .3)), ge = misch(gr, oben ? "#b3b04c" : "#d6b13e", gelb * mi(.6, .3, hoch)), r = rot * weich(-.35, .55, rot * .8 - hoch * .25 + eigen * .45 - .3); return misch(ge, oben ? misch("#8f3346", "#b04a50", eigen) : misch("#c42440", "#d8404a", eigen), Math.min(.9, r)); };
  const setze = (T, o, l, r, c) => { const M = P.n; P.setze(T.v, o, l, c); const f = P.f, k = r / (T.r * l); for (let j = M; j < P.n; j++) { const w = j * 16, d = [0, 1, 2].map(i => f[w + i] - o.p[i]), e = d[0] * o.T[0] + d[1] * o.T[1] + d[2] * o.T[2]; for (let i = 0; i < 3; i++) f[w + i] = o.p[i] + o.T[i] * e + (d[i] - o.T[i] * e) * k; } };
  /* Ast: erst n glatte Glieder mit Astpaaren, dann eine Ähre aus m Perlen */
  const ast = (o, n, m, r, tiefe) => { const eigen = z(), auf = tiefe ? .22 : .05, geh = l => { o = ort(o.p, V.e(V.p(V.p(o.T, [0, 1, 0], auf * (l > .9 ? 1 : .45)), [z() - .5, 0, z() - .5], tiefe ? .14 : .07)), Z.S(o)); };
    for (let i = 0; i < n; i++) { const l = (tiefe ? 1.35 : 1.75) * mi(1, .78, i / n) * mi(.75, 1, g); geh(l); setze(glied, o, l, r * mi(1, .86, i / n), farbe(o.p[1] / 18, 0, eigen)); const e = schiebe(o, l * .97);
      if (tiefe < 2) for (const se of [0, Math.PI]) { if (klein && (tiefe || i % 2)) continue; if (tiefe && z() < .42) continue; const u = i / Math.max(1, n - 1), q = abgang(e, se + P.zz(-.2, .2), P.zz(.62, .82) + (tiefe ? 0 : .30 * (1 - u)), r * .25);
        ast(q, tiefe ? 0 : Math.round(mi(5.4, .5, u) * P.zz(.8, 1.1)), klein ? 5 : Math.round(tiefe ? P.zz(3, 6.4) : mi(11, 7, u) * P.zz(.85, 1.15)), r * (tiefe ? .84 : .9), tiefe + 1); }
      o = { ...e, N: Z.S(e) }; }
    if (!tiefe) P.merke(V.p(o.p, [0, -.5, 0]));
    for (let i = 0; i < m; i++) { const u = i / m, l = (klein ? 1 : .56) * mi(1, .72, u) * mi(.8, 1, g), d = r * 1.12 * mi(1, .72, u * u); geh(l); setze(i === m - 1 ? kuppe : perle, o, i === m - 1 ? l * 1.35 : l, d, farbe(Math.min(1, o.p[1] / 18), 1, eigen));
      if (bl && i && i < m - 2 && z() < .3) for (const se of [0, Math.PI]) P.setze(bluete, abgang(schiebe(o, l * .5), se + i * Math.PI / 2, 1.4, d * .9), 1); const e = schiebe(o, l * .95); o = { ...e, N: Z.S(e) }; } };
  ast(ort([0, 0, 0], [P.zz(-.08, .08), 1, P.zz(-.05, .1)]), klein ? 7 : 8, klein ? 6 : 11, klein ? .46 : .255, 0);
} });
