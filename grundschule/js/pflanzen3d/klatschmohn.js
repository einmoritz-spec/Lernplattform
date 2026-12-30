/* Klatschmohn, Papaver rhoeas: vier zerknitterte, seidige Blütenblätter in zwei Paaren, schwarzer Fleck am Grund, viele dunkle Staubblätter, Kapsel mit Narbenscheibe, borstige Stiele, nickende Knospen, fiederteilige Blätter */
Pflanze3D.art("klatschmohn", { h: 55, nah: 11, blatt: [0, 9, 2], blattnah: 22, bau(P, { b, v, s, auf, g, sorte, klein }) {
  const Z = Pflanze3D, { ort, stengel, abgang, schiebe, mi, hell, misch, weich, GOLD } = Z, z = () => P.z(), fuss = ort([0, 0, 0], [0, 1, 0], [0, 0, 1]), gruen = "#587f45", G = klein ? 1.35 : 1;
  const borsten = (n, l = .32) => ({ n, l, r: .008, farbe: "#b9b89a", ab: 1.45, krumm: .15 });
  /* Fiederteiliges Blatt mit groben Zähnen */
  const rand = nl => { const U = [[0, .08]]; for (let i = 0; i < nl; i++) { const x = .10 + .80 * i / nl, w = Math.pow(Math.sin(Math.PI * Math.pow((i + .8) / (nl + .9), .8)), .7) * P.zz(.85, 1.1), d = .80 / nl; U.push([x, .12], [x + d * .55, w * .55], [x + d * .60, w * .72], [x + d * .85, w * .80], [x + d * 1.25, w], [x + d * 1.12, w * .62], [x + d * 1.10, w * .46], [x + d * .95, .15]); } U.push([.92, .22], [.93, .13], [1, 0]); return U; };
  const blatt = (r, L, c = gruen) => P.blatt(r, { l: L, b: L * .52, umriss: rand(5), bogen: P.zz(.4, 1), bogenab: 1.1, falte: .25, welle: [.08, 3], dreh: P.zz(-.3, .3), farbe: [hell(c, .06), c, Z.dunkel(c, .12)], unten: hell(c, .18), adern: 6, stark: .4, glanz: .2, flaum: .35, durch: .5, nv: 3, haare: { n: 2.5, l: .16, r: .005, farbe: "#c9cdb0" } });
  for (let i = 0; i < 9; i++) blatt(abgang(schiebe(fuss, .3), i * GOLD, mi(1.2, .55, i / 9), .3), mi(13, 9, i / 9) * P.zz(.85, 1.1));
  const haupt = [[0, 1, .04, 0], [2.6, .80, .20, 1], [4.4, .62, .24, 2]].slice(0, klein ? 2 : 3);
  for (const [a, h, w, art] of haupt) {
    const H = 50 * h * mi(.55, 1, g), zu = [Math.cos(a), 0, Math.sin(a)], knospe = art === 2 && s < .3 || art === 1 && b < .6 && s < .1 || b < .12 && s < .1, frucht = s > .1 && (art === 0 || s > .5) || (art === 0 && s > .1), zuBl = 1 - auf;
    const B = stengel([zu[0] * .5, .2, zu[2] * .5], [zu[0] * Math.sin(w), Math.cos(w), zu[2] * Math.sin(w)], H, { bieg: w * .4 + P.zz(-.1, .1), zu: art ? zu : [1, 0, .4], nick: knospe ? 2.95 - w * .4 : frucht ? 0 : .30, ab: knospe ? 1 - 4.6 / H : .9, wackel: .035, z });
    P.stiel(B, { r: [.17, .10], farbe: frucht ? ["#8c8a5a", "#a89a68"] : ["#6e8a4c", "#7f9a58", "#8a8a5c"], flaum: .2, haare: borsten(klein ? 0 : 8), glieder: knospe ? 70 : 26 });
    for (let i = 0; i < 3; i++) { const o = B.bei(.12 + i * .15); blatt(abgang(o, i * 2.4 + a, .85, .1), mi(10, 5, i / 3) * h); }
    const K = B.bei(1); if (!art) P.merke(K.p);
    if (knospe) { P.koerper(K, { profil: [[-.1, .15], [.3, .62], [1.1, .74], [1.75, .46], [2.05, .05]].map(([x, r]) => [x * G, r * G]), form: (u, w2) => [1 - .07 * Math.pow(Math.abs(Math.cos(w2)), 18), 0], farbe: ["#7d9a58", "#6f8d50", "#7f8a58"], flaum: .25, glanz: .2 }); if (!klein) P.haare(borsten(1, .3), 95, () => { const u = P.zz(.05, .92), q = abgang(schiebe(K, u * 2), P.zz(0, 6.28), 1.3, .72 * Math.pow(Math.sin(Math.PI * Math.pow(u, .85)), .7)); return q; }); continue; }
    /* Fruchtknoten oder reife Kapsel mit Narbenstrahlen */
    const reif = frucht ? 1 : 0, kf = reif ? ["#a99a6a", "#b5a878"] : ["#7f9a5e", "#93a86e"], ks = (reif ? 1.25 : .85) * G;
    P.koerper(K, { profil: [[0, .14], [.18, .34], [.62, .56], [1.0, .56], [1.16, .44]].map(([x, r]) => [x * ks, r * ks]), form: (u, w2) => [1 + .035 * Math.cos(w2 * 11), 0], farbe: kf, seiten: 22, glanz: .3 });
    P.koerper(schiebe(K, 1.14 * ks), { profil: [[0, .40], [.05, .66], [.12, .62], [.17, .3], [.18, 0]].map(([x, r]) => [x * ks, r * ks]), form: (u, w2) => [1 + .07 * Math.cos(w2 * 11), 0], farbe: (u, w2) => misch(reif ? "#8a7a50" : "#8f9c62", "#3c2a34", Math.pow(Math.max(0, Math.cos(w2 * 11)), 3) * .85 * (u > .4 ? 1 : 0)), seiten: 44, glanz: .15 });
    if (frucht) continue;
    if (v < .85) P.faeden(schiebe(K, .1), { n: klein ? 26 : 105, l: 1.35 * G, d: .016 * (klein ? 2 : 1), spreiz: 1.25, von: .35, ab: .28 * G, bogen: -.35, farbe: ["#2a1a26", "#4a2430"], kopf: { r: .055 * G, l: .19 * G, farbe: "#2b2a38" }, wirr: .3 });
    /* zwei äußere, breite und zwei innere Blütenblätter, übereinander, der Rand wellt sich */
    const rot = [["#d0230f", "#ef4a1c"], ["#c51c10", "#e63a1a"], ["#dc2c10", "#f35a24"]][(sorte + art) % 3], offen = mi(.16, 1.0, auf * weich(.05, .8, b));
    for (let i = 0; i < 4; i++) { const aussen = i % 2 === 0, L = (aussen ? 4.5 : 4.0) * G * P.zz(.95, 1.05) * mi(.62, 1, b), w2 = offen + (aussen ? .20 : -.02) + P.zz(-.10, .10) + v * .2, q = abgang(schiebe(K, .02), i * Math.PI / 2 + .3, w2, .12);
      P.blatt(q, { l: L, b: L * (aussen ? 1.62 : 1.34), form: x => Math.pow(Math.sin(Math.min(1, x * 1.02) * Math.PI * .5), .72) * Math.pow(1 - Math.pow(x, 4.5), .42), bogen: mi(-.95, -.22, auf) + P.zz(-.15, .2), bogenab: .8, mulde: mi(.75, .34, auf), welle: [.085, 3.4], knitter: .085, farbe: (x, y) => { const f = misch(misch(rot[0], rot[1], x * 1.15), "#fb7440", Math.max(0, x - .82) * 1.6); return misch("#1c0d14", f, weich(.17, .25, x + Math.abs(y) * .05)); }, unten: x => misch(rot[1], "#f7805a", .25 + x * .2), ader: "strich", adern: 34, stark: .22, aderfarbe: misch(rot[0], "#5a0808", .4), glanz: .38, durch: .95, nu: 20, nv: 15, streu: .2, flatter: .6 }); }
  }
} });
