/* Alpen-Aurikel, Primula auricula: Rosette aus fleischigen, graugrünen, mehlig berandeten Blättern, darüber ein kräftiger Schaft mit einer Dolde leuchtend gelber, flacher Blüten mit weiß bemehltem Schlund */
Pflanze3D.art("aurikel", { h: 16, nah: 6, blatt: [2, 1.5, 3], blattnah: 9, bau(P, { g, b, v, s, klein }) {
  if (v > 0 || s > 0) b = 1;
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich, GOLD, TAU } = Z, z = () => P.z(), G = klein ? 1.4 : 1;
  /* fleischiges Blatt als dicker, geschlossener Körper: breit verkehrt-eiförmig, stumpf, löffelartig gehöhlt, mit mehligem Rand */
  const blatt = (r, L, B, c) => { const nT = klein ? P.t(8, 5) : P.t(16, 7), nA = 2 * (klein ? P.t(6, 4) : P.t(12, 5)), S = Z.S(r), bieg = P.zz(.05, .24), ph = z() * TAU, ton = .35 + .3 * z();
    const breit = t => t < .62 ? mi(.34, 1, Math.sin(t / .62 * Math.PI / 2)) : Math.pow(Math.max(0, 1 - Math.pow((t - .62) / .38, 2.3)), .55);
    P.netz(nT + 1, nA + 1, (i, j) => { const t = 1 - Math.pow(1 - i / nT, 1.35), a = j / nA * TAU, w = B / 2 * breit(t), y = Math.cos(a), dick = L * .036 * Math.pow(Math.max(0, 1 - t * t * t), .5) + .012, si = Math.sin(a), hoch = -Math.sign(si) * Math.pow(Math.abs(si), .7) * dick + w * .34 * y * y + w * .04 * Math.sin(t * 9 + ph + y * 2) * Math.abs(y) - L * bieg * t * t;
        return [0, 1, 2].map(o => r.p[o] + r.T[o] * t * L + S[o] * y * w + r.N[o] * hoch); },
      (i, j) => { const t = 1 - Math.pow(1 - i / nT, 1.35), a = j / nA * TAU, y = Math.cos(a), oben = Math.sin(a) < 0; let f = misch("#b6c29a", c, weich(0, .32, t)); if (!oben) f = hell(f, .16); else f = misch(f, "#a9ba94", .45 * Math.exp(-y * y * 60) * weich(.85, .3, t)); f = misch(f, "#e4eadb", Math.max(weich(.86, .99, Math.abs(y)), weich(.94, 1, t)) * weich(.15, .4, t)); return { u: t * L * .25, v: y * B * .12, q: 0, c: Z.F(f), cu: Z.F(f), ca: Z.F("#aebd9c") }; }, [0, 1, 0], { zu: true, glanz: .22, durch: .2, flaum: .3, ton, flatter: .12 }); };
  const rosette = (x, y, n, k, d) => { for (let i = 0; i < n; i++) { const u = i / n, L = mi(6.8, 3.4, u * u) * k * P.zz(.88, 1.1) * mi(.6, 1, g), c = ["#738e62", "#7d976c", "#69845a"][i % 3]; blatt(abgang(ort([x, .35 + u * .7, y], [0, 1, 0], [0, 0, 1]), i * GOLD + d, mi(1.15, .22, u) + P.zz(-.08, .08), .15), L, L * .68, c); } };
  rosette(0, 0, klein ? 9 : 13, klein ? .95 : 1, .3); if (!klein) rosette(4.8, -2.3, 9, .7, 2);
  const H = (klein ? 9.5 : 11.6) * mi(.45, 1, g) * mi(.82, 1, weich(0, .6, b)) * (1 + .12 * weich(0, .5, s)), B = stengel([.1, .6, .2], [.02, 1, .22], H, { bieg: -.1, zu: [0, 0, 1], wackel: .02, z });
  P.stiel(B, { r: [.3 * (klein ? 1.3 : 1), .22 * (klein ? 1.3 : 1)], farbe: s > .3 ? ["#96935f", "#a8a070"] : ["#8fa46c", "#a3b47e"], flaum: .5, seiten: 10 });
  const K = B.bei(1); P.kranz(K, { n: 6, l: .5 * G, b: .26 * G, ab: .15, winkel: 1.2, form: "spitz", farbe: "#a9b88a", ader: "nein", nu: 4, nv: 1, wirr: .25 });
  /* flacher Saum aus fünf breiten, leicht ausgerandeten Zipfeln */
  const saum = (E, R, R0, nei, welk) => { const nW = klein ? 5 * P.t(8, 6) : 5 * P.t(16, 6), nR = klein ? P.t(4, 3) : P.t(7, 3), S = Z.S(E), dreh = z() * TAU, form = w => { const d = Math.abs(((w * 5 / TAU) % 1) - .5) * 2; return [(1 - .12 * Math.exp(-d * d * 45)) * (1 - .2 * Math.pow(d, 5)), d]; };
    P.netz(nR + 1, nW + 1, (i, j) => { const t = i / nR, w = j / nW * TAU, [f, d] = form(w), len = R * f * t, ne = nei * mi(.6, 1.12, Math.sqrt(t)), c = Math.cos(w + dreh), e = Math.sin(w + dreh), r = R0 + len * Math.sin(ne), x = len * Math.cos(ne) + .07 * R * Math.pow(d, 3) * t; return [0, 1, 2].map(o => E.p[o] + E.T[o] * x + E.N[o] * c * r + S[o] * e * r); },
      (i, j) => { const t = i / nR, w = j / nW * TAU, [, d] = form(w), c = welk ? misch("#c9a53a", "#b89a62", t) : misch(misch("#f2bd0c", "#ffd814", weich(.2, .5, t)), "#ffe638", weich(.6, 1, t)); const falz = .3 * Math.exp(-d * d * 90) * weich(.9, .4, t); /* bemehlter weißer Ring um den Schlund */ const mehl = welk ? 0 : weich(.46, .3, t) * weich(.04, .14, t); return { u: t * Math.cos(w) * .6, v: t * Math.sin(w) * .6, q: 0, c: Z.F(misch(c, "#dcc25a", .35)), cu: Z.F(misch(misch(misch(c, "#d99c08", falz), "#f4f1d8", mehl), "#c9a010", weich(.14, .02, t))), ca: Z.F("#d9a808") }; }, [0, 1, 0], { zu: true, glanz: .12, durch: .8, ton: .5 + .3 * z(), flatter: .25 }); };
  const N = klein ? 7 : 11, frucht = s > .1, o = v > .5 ? .7 : 1;
  for (let i = 0; i < N; i++) {
    const a = i * GOLD + .7, q = Math.sqrt((i + .4) / N), w = q * 1.25 + P.zz(-.14, .14), offen = weich(0, .4, b * 1.45 - q * .4), dir = [Math.sin(a) * Math.sin(w), Math.cos(w), Math.cos(a) * Math.sin(w)];
    const l = mi(1.9, 3.3, q) * P.zz(.78, 1.18) * (klein ? 1.15 : 1) * mi(.7, 1, offen) * (frucht ? 1.15 : 1), D = stengel(K.p, dir, l * P.zz(.9, 1.1), { bieg: .35, zu: frucht ? [0, 1, 0] : v > .5 ? [0, -1, 0] : [P.zz(-.8, .8), P.zz(-.5, .5), 1], wackel: .1, z });
    P.stiel(D, { r: .08 * G, farbe: ["#97aa72", "#a8b782"], flaum: .5, seiten: klein ? 4 : 6, glieder: klein ? 3 : 6 }); const M = D.bei(1), k = G * P.zz(.92, 1.08), kelch = frucht ? ["#a29a62", "#bfae74"] : ["#99ac72", "#bac896"];
    P.koerper(M, { profil: [[-.05, .08], [.12, .22], [.45, .27], [.62, .25]].map(e => e.map(t => t * k)), form: (u, t) => [1 + .07 * Math.cos(t * 5), u > .9 ? .2 * k * Math.pow(Math.max(0, Math.cos(t * 5)), 2) : 0], farbe: kelch, innen: kelch[1], seiten: klein ? 10 : 20, glieder: klein ? 3 : 5, flaum: .45 });
    if (frucht) { P.kugel(schiebe(M, .2 * k), .27 * k, { mittig: false, hoch: 1.15, farbe: s > .5 ? "#b08e50" : "#94a05c", seiten: 10 }); if (s > .45) P.kranz(schiebe(M, .77 * k), { n: 5, l: .2 * k, b: .12, ab: .08, winkel: .8, form: "spitz", farbe: "#c4a66a", ader: "nein", nu: 3, nv: 1 }); continue; }
    if (v > .85) continue;
    if (offen < .1) { P.koerper(schiebe(M, .4 * k), { profil: [[0, .17], [.45, .24], [.8, .17], [.95, .02]].map(e => e.map(t => t * k)), form: (u, t) => [1 + .1 * Math.cos(t * 5 + u * 3), 0], farbe: ["#c9c45a", "#e8cc28"], seiten: 15, glieder: 6 }); continue; }
    const E = schiebe(M, 1.05 * k), R0 = .14 * k;
    P.koerper(schiebe(M, .4 * k), { profil: [[0, .17 * k], [.3 * k, .14 * k], [.65 * k, R0]], farbe: ["#d9c84a", "#f4c814"], innen: "#d7a90c", seiten: 10, glieder: 3 });
    if (i === 0) P.merke(Z.v.p(K.p, [0, 1.2, 1]));
    const weit = i % 4 === 2 ? P.zz(.62, .8) : P.zz(.9, 1.1);
    saum(E, (v > .5 ? .62 : .98) * k * mi(.7, 1, offen) * mi(.85, 1, weit), R0, mi(.3, v > .5 ? .7 : 1.38, offen) * o * weit, v > .5);
  }
} });
