/* Alpensteinbock: Bock (Schulterhöhe 90 cm, lange knotige Hörner), Geiß (75 cm, kurze Hörner), Kitz (45 cm). Je Sommer- und Winterfell. Bau von der Gämse, kräftiger. Farben wie in tools/saeuger3d */
{
  const G0 = TIERE.gaemse, um = (P, r, b) => P.map(([x, y, q, ...z]) => [x, y, q * r, ...z]);
  const KLEID = {
    m0: { ruecken: "#6c5a4b", seite: "#8d7c6b", dunkel: "#33281f", stirn: "#5d4838", kopf: "#7c6a5a", bauch: "#c4b8a4", hell: "#a39280", haar: 3.0 }, m1: { ruecken: "#352a23", seite: "#4d4036", dunkel: "#1f1814", stirn: "#33261e", kopf: "#4e4138", bauch: "#a59782", hell: "#6b5b4e", haar: 4.2 },
    w0: { ruecken: "#75624f", seite: "#8f7a65", dunkel: "#524034", stirn: "#6d5341", kopf: "#84705c", bauch: "#dcd0ba", hell: "#ad947a", haar: 2.6 }, w1: { ruecken: "#66503f", seite: "#7f6653", dunkel: "#3f2f26", stirn: "#5f4231", kopf: "#735d4d", bauch: "#cdbfaa", hell: "#96806c", haar: 3.8 },
    k0: { ruecken: "#7c6855", seite: "#998471", dunkel: "#62503f", stirn: "#6d5341", kopf: "#84705c", bauch: "#dcd0ba", hell: "#b69d82", haar: 2.8 }, k1: { ruecken: "#745d4b", seite: "#917865", dunkel: "#453429", stirn: "#5f4231", kopf: "#735d4d", bauch: "#cdbfaa", hell: "#a58e79", haar: 3.8 },
  };
  const farbe = K => p => {
    const { x, y, z, teil, u, v, kx, ky, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") { let c = M(K.kopf, K.hell, d * .4); c = M(c, K.stirn, weich(.2, .8, ky + kx * .12) * .8); c = M(c, K.bauch, weich(2.6, 3.4, kx) * .55); c = M(c, K.bauch, weich(-.45, -.9, ky) * .45); return { c, l: kx > 1.4 ? .42 : .7, b: .18, wirr: .3 }; }
    if (teil === "schwanz") return { c: K.dunkel, l: 1 };
    let c = M(K.ruecken, K.seite, weich(.8, -.05, v) + (d - .5) * .45);
    if (teil === "hals") { c = M(c, K.dunkel, weich(-.3, -.9, v) * weich(.7, .2, u) * .5); return { c, l: 1.1, b: .15 }; }
    if (teil === "vorn" || teil === "hinten") { const q = klemm(1 - y / 60); c = M(c, K.dunkel, weich(.2, .5, q + (r2 - .5) * .1) * .95); c = M(c, K.bauch, weich(4, 2, z) * weich(.7, .5, q) * .5); return { c, l: q > .35 ? .5 : .95, b: q > .35 ? .26 : .18 }; }
    c = M(c, K.dunkel, weich(.94, .99, v) * .7); c = M(c, K.dunkel, oval(0, 0, 1, 1, 0, (v + .55) * 3.2, .6) * .5); c = M(c, K.bauch, weich(-.66, -.9, v) * .9); c = M(c, "#ddd2be", oval(-46.5, 60, 4, 7, x, y, .4) * (z < 6 ? 1 : 0)); return { c, l: 1, b: .15, wirr: .4, spitze: w > .85 ? K.hell : null };
  };
  /* Glatte Kurve durch [x, y, z, r] in gleichen Schritten; jeder dritte Punkt ist ein Wulst */
  const horn = (P, mass, schritt, wulst) => { const g = i => P[Math.min(P.length - 1, Math.max(0, i))], L = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 16; k++) { const t = k / 16, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; L.push(a.map((_, m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } const O = [L[0]]; for (const q of [...L, P[P.length - 1]]) { const o = O[O.length - 1]; if (Math.hypot(q[0] - o[0], q[1] - o[1], q[2] - o[2]) >= schritt) O.push(q); } O.push(P[P.length - 1]); return O.map((q, i) => [38.6 + q[0] * mass, 97.6 + q[1] * mass, q[2] * mass, Math.max(.12, q[3] * mass * (i < O.length * .85 && i % 3 === 0 ? 1 + wulst : 1))]); };
  const HORN = {
    m: [{ p: horn([[-.2, -1.4, .8, 1.45], [.1, 1.4, 1.0, 1.42], [.05, 4.8, 1.55, 1.32], [-1.1, 8.7, 2.45, 1.16], [-3.5, 12.2, 3.4, .98], [-6.8, 14.7, 4.2, .78], [-10.4, 15.7, 4.8, .56], [-13.6, 15.5, 5.0, .33], [-15.3, 14.9, 5.0, .10]], 2.84, .56, .20), farbe: (u, r) => M(M("#5f5245", "#7b6b5a", r), "#453a31", weich(.5, 1, u)), glanz: .25 }],
    w: [{ p: horn([[-.1, -1, .72, .74], [.3, 1.2, .85, .70], [.45, 3.6, 1.15, .60], [-.2, 6.2, 1.6, .48], [-1.7, 8.4, 2.05, .34], [-3.6, 9.7, 2.4, .10]], 2.83, .5, .12), farbe: (u, r) => M(M("#5f5245", "#75644f", r), "#3c322a", weich(.5, 1, u)), glanz: .25 }],
    k: [{ p: [[38.8, 97, 2.4, 1.2], [39.2, 101, 2.8, 1], [38.9, 104.5, 3.1, .3]], farbe: () => "#453a33", glanz: .2 }],
  };
  /* rr Rumpf, hr Hals, br Beine, sk Kopf um das Kopfgelenk */
  const bau = (wer, W, s, { rr, hr, br, sk }) => {
    const K = KLEID[wer + W], J = G0.gelenke.kopf, X = x => J[0] + (x - J[0]) * sk, Y = y => J[1] + (y - J[1]) * sk, kp = P => P.map(([x, y, r, b]) => [X(x), Y(y), r * sk, b]), bein = B => ({ ...B, p: B.p.map(([x, y, z, r, ...q]) => [x, y, z, r * br, ...q]) });
    const A = { ...G0, name: { m: "Steinbock", w: "Steingeiß", k: "Steinkitz" }[wer], latein: "Capra ibex", rumpf: um(G0.rumpf, rr), hals: um(G0.hals, hr), kopf: kp(G0.kopf), kiefer: kp(G0.kiefer), vorn: bein(G0.vorn), hinten: bein(G0.hinten), kopfMass: G0.kopfMass * sk,
      plus: [...G0.plus.map(([k, x, y, ...r]) => k === "kopf" ? [k, X(x), Y(y), ...r.map(v => v * sk)] : [k, x, y, ...r]), ...(wer === "m" ? [["kopf", 47, 82.4, .3, 1.7, 3.0, .9, 1.4]] : [])],
      haar: { ...G0.haar, laenge: K.haar }, ohr: { ...G0.ohr, ort: [X(34.6), Y(96.6), 4 * sk], laenge: 10 * sk, breite: 5 * sk, winkel: 14, aus: 50, farbe: (t, x, inn, w) => inn ? M(K.bauch, K.kopf, w * .5) : M(K.kopf, K.dunkel, w * .5) },
      geweih: HORN[wer].map(g => ({ ...g, p: g.p.map(([x, y, z, r]) => [X(x), Y(y), z * sk, r * sk]) })), auge: { ...G0.auge, ort: [X(44.2), Y(94.1)], r: G0.auge.r * sk, farbe: wer === "k" ? "#4a3018" : "#8a5c28", pupille: .5 }, nase: { ...G0.nase, ort: [X(G0.nase.ort[0]), Y(G0.nase.ort[1])], r: G0.nase.r.map(v => v * .85 * sk), farbe: "#3a302b" }, farbe: farbe(K), rand: wer === "m" ? 1.9 : 1.7 };
    return masse(A, s);
  };
  for (const [W, e] of [[0, ""], [1, "-winter"]]) { tier("steinbock" + e, bau("m", W, 1.18, { rr: 1.09, hr: 1.2, br: 1.12, sk: 1.0 })); tier("steinbock-w" + e, bau("w", W, .99, { rr: 1, hr: .96, br: 1, sk: .95 })); tier("steinbock-jung" + e, bau("k", W, .60, { rr: .92, hr: .88, br: 1.05, sk: 1.18 })); }
}
