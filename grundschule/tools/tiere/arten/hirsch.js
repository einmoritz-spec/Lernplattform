/* Rothirsch (Cervus elaphus). Hirsch: Schulterhöhe 120 cm, Länge 200 cm. Sommer rotbraun, Winter graubraun mit Halsmähne (Mähne schon zur Brunft).
   hirsch, hirsch-winter, hirsch-bast (Geweih wächst, im Bast), hirsch-w (Hirschkuh), hirsch-w-winter, hirsch-jung (Kalb mit Flecken).
   Die Maße stehen einmal für den Hirsch (am Seitenfoto abgemessen); Kuh und Kalb entstehen daraus durch Maßfaktoren. */
{
  /* ---- Maßfaktoren: sx Länge, sb Höhe über der Bauchlinie, sl Beinlänge, sr Dicke, hr Halsdicke, sk Kopf, mz Schnauzenlänge ---- */
  const BAUCH = 65, KOPF = [80, 136];
  const mass = (m) => {
    const X = x => x * m.sx, Y = y => y <= BAUCH ? y * m.sl : BAUCH * m.sl + (y - BAUCH) * m.sb, K0 = [X(KOPF[0]) + (m.kx0 || 0), Y(KOPF[1]) + (m.ky0 || 0)];
    const kp = (x, y) => [K0[0] + (x - KOPF[0]) * m.sk * (x > 90 ? m.mz : 1) - (x > 90 ? 10 * m.sk * (m.mz - 1) : 0), K0[1] + (y - KOPF[1]) * m.sk];
    return { X, Y, kp, K0, zurueck: (x, y) => [x / m.sx, y <= BAUCH * m.sl ? y / m.sl : BAUCH + (y - BAUCH * m.sl) / m.sb] };
  };

  /* ---- Farben ---- */
  const SOMMER = { kopf: "#8f603f", kopf2: "#6f4a33", ruecken: "#824c32", seite: "#a0643e", bauch: "#b3906c", hals: "#935a37", kehle: "#a67a58", bein: "#76533c", fuss: "#5d4434", hell: "#d3bb9b", spiegel: "#cda270", saum: "#5a3424" };
  const WINTER = { kopf: "#75655a", kopf2: "#54463d", ruecken: "#66574a", seite: "#7d6c5b", bauch: "#4d4038", hals: "#53433a", kehle: "#43352d", bein: "#514035", fuss: "#3d3029", hell: "#bcae9b", spiegel: "#d8bf8e", saum: "#3b2c23", winter: true };
  const KUHSOMMER = { ...SOMMER, hals: "#9c6c4b", kehle: "#b7a18a", bauch: "#c2a789" };
  const KUHWINTER = { ...WINTER, kopf: "#7d6e62", ruecken: "#706255", seite: "#8b7a68", bauch: "#685a4e", hals: "#6f6055", kehle: "#817366", winter: true };
  const KALB = { ...SOMMER, kopf: "#9a6a47", ruecken: "#88492c", seite: "#a7663d", bauch: "#cbae8b", hals: "#a26a45", kehle: "#bb9a7a", bein: "#b38d6b", fuss: "#92735a", hell: "#e0cdb0", spiegel: "#d4b284", flecken: true };

  const farbeHirsch = (K, M2, m) => (p) => {
    const { teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5, [x, y] = M2.zurueck(p.x, p.y), z = p.z / m.sr;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M(K.kopf, K.kopf2, d * .7 + weich(.9, -.1, kx) * .2);
      c = M(c, K.kopf2, weich(-.1, .55, ky) * weich(2.2, 1, kx) * .5);                                  // dunklere Stirn
      c = M(c, "#3f3029", weich(1.9, 2.9, kx) * .6);                                                    // Nasenrücken und Muffel
      c = M(c, K.hell, oval(1.55, -1.65, 1.5, .5, kx, ky, .5) * .55);                                   // helles Kinn
      if (kx > 2.75 && ky < -1.35 && teil === "kiefer") c = M(c, K.hell, .5);
      c = M(c, "#2a1d18", oval(2.6, -1.95, .4, .16, kx, ky, .6) * .5);                                 // dunkler Fleck am Unterkiefer und Maulspalte
      c = M(c, K.hell, oval(.95, .05, .55, .42, kx, ky, .6) * (kz > .45 ? .4 : 0));                     // Ring um das Auge
      return { c, l: .55 };
    }
    let c = M(K.ruecken, K.seite, weich(.8, 0, v) * .8 + (d - .5) * .6);
    c = M(c, K.bauch, weich(-.4, -.85, v) * (teil === "rumpf" ? .92 : .2));
    if (teil === "rumpf" && v > .9 && z < 5) c = M(c, K.saum, .35 * weich(.9, .98, v));
    if (teil === "hals") {
      c = M(c, K.hals, .6); c = M(c, K.kehle, weich(.1, -.75, v) * .85);
      if (K.winter && m.maehne) { const h = weich(.35, -.6, v); return { c: M(c, "#2f241e", h * .45 * w), l: 1.5 + h * 1.0, b: .15, heb: .2, wirr: .8 }; }
      return { c, l: K.winter ? 1.3 : 1.05 };
    }
    if (teil === "vorn" || teil === "hinten") {
      const tief = weich(92, 55, y); c = M(c, K.bein, tief * .9); c = M(c, K.fuss, weich(45, 15, y)); if (z < 9 && y > 38 && y < 72) c = M(c, K.bauch, .35); if (y < 9) c = M(c, "#35281f", .6);
      if (teil === "hinten" && x < -46 && y > 74 && z < 19) c = M(c, K.spiegel, weich(-46, -54, x) * weich(74, 86, y));
      return { c, l: y < 52 ? .5 : .9, b: y < 52 ? .3 : .22 };
    }
    /* Spiegel: gelblich, oben und an den Seiten dunkel gesäumt */
    const sp = teil === "schwanz" ? 1 : oval(-57, 99, 9.5, 18, x, y, .3) * weich(19, 14, z);
    if (sp > .02) { const rand = teil === "schwanz" ? 0 : oval(-56, 100, 13, 22, x, y, .2) - sp; c = M(c, K.saum, Math.max(0, rand) * .5); c = M(c, K.spiegel, sp * (teil === "schwanz" ? .7 : 1)); }
    if (teil === "schwanz") return { c, l: 1.1, heb: .25 };
    if (K.flecken && y > 76 && v > -.25 && sp < .3) {
      const ab = 9, q = Math.round((x + 70) / ab), zeile = Math.round((y - 88) / 8.5), fx = q * ab - 70 + (zeile % 2) * 4.5, fy = zeile * 8.5 + 88;
      const oben = v > .85 && z < 11 && z > 3.5;
      if ((zeile <= 2 && zeile >= -1 && (zeile >= 0 || rausch(q * 7.3, 3) > .5) && Math.hypot(x - fx - (rausch(q * 3.1, zeile * 2.3) - .5) * 5, y - fy - (rausch(zeile * 4.1, q * 1.7) - .5) * 5) < 2.1) || (oben && Math.hypot(x - q * ab + 70, z - 7) < 2.6)) return { c: M("#efe2c8", "#e4d0ad", w), l: 1 };
    }
    return { c, l: K.winter ? 1.1 : 1 };
  };

  /* ---- Geweih (für den Hirsch in cm, wird gespiegelt) ---- */
  const horn = (u, r, v) => { let c = M("#4a3829", "#75603f", r * .8 + .1); c = M(c, "#d8cbb0", weich(.78, 1, u) * .9); return c; };
  const stange = (u, r) => { let c = M("#453425", "#6e5940", r); return M(c, "#9c8865", weich(.85, 1, u)); };
  const bast = (u, r) => M(M("#4d3b30", "#6f584a", r), "#8b7263", weich(.8, 1, u) * .6);
  const VOLL = [
    { p: [[81, 143, 5, 3.9], [80, 148, 6, 3.3], [72, 156, 11, 2.9], [59, 163, 18.5, 2.55], [47, 173, 25, 2.35], [39, 185, 29, 2.1], [35, 197, 30, 1.5], [34, 209, 29, .3]], farbe: stange },   // Stange
    { p: [[80, 148, 6, 2.3], [88, 150, 8.5, 1.8], [97, 154, 11, 1.4], [103, 162, 11.5, .9], [104, 170, 10.5, .2]], farbe: horn },                                                              // Augsprosse
    { p: [[76, 152, 8, 2], [82, 158, 13, 1.55], [88, 165, 15.5, 1.1], [90, 173, 15, .2]], farbe: horn },                                                                                  // Eissprosse
    { p: [[60, 162.5, 18, 2.1], [66, 169, 20, 1.6], [71, 178, 21.5, 1.15], [72, 189, 20.5, .25]], farbe: horn },                                                                               // Mittelsprosse
    { p: [[39, 185, 29, 1.8], [42, 193, 34, 1.4], [45, 201, 36.5, .95], [45, 210, 36, .22]], farbe: horn },                                                                                  // Krone
    { p: [[37.5, 189, 29.5, 1.7], [30, 193, 29, 1.3], [23, 199, 28.5, .9], [19, 207, 27.5, .22]], farbe: horn },
  ];
  /* Im Wachsen: dicker, weich rund, noch ohne Krone */
  const BASTGEWEIH = [
    { p: [[81, 143, 5, 4.2], [79, 149, 6.5, 3.8], [71, 156, 11.5, 3.4], [60, 163, 18, 3.15], [50, 171, 23, 3], [45, 180, 26, 2.8], [44, 184, 26.5, 2.4], [43.7, 185.5, 26.6, .8]], farbe: bast, glanz: .06 },
    { p: [[80, 149, 6, 2.9], [89, 151, 9, 2.4], [96, 156, 11, 2.2], [98, 159, 11, 1.8], [98.5, 160.5, 11, .7]], farbe: bast, glanz: .06 },
    { p: [[63, 161, 16, 2.7], [69, 168, 19, 2.25], [72, 175, 19.5, 2], [72.5, 178, 19.5, 1.6], [72.6, 179.5, 19.5, .6]], farbe: bast, glanz: .06 },
  ];

  const ohr = (M2, m, K) => ({ ort: [M2.K0[0] - 4.5 * m.sk, M2.K0[1] + 5.5 * m.sk, 7.2 * m.sk], laenge: 21 * m.sk * (m.ohrL || 1), breite: 10.5 * m.sk * (m.ohrL || 1), winkel: 48, aus: 42, dreh: 42, bauch: .8, haare: 340,
    farbe: (t, x, inn, w) => inn ? M("#dcc0a0", "#7c5a44", x > .75 ? .85 : w * .55 + weich(.7, 1, t) * .5) : M(M(K.kopf, K.bein, .3), "#3a2b22", weich(.75, 1, t) * .7 + weich(.82, 1, x) * .5) });

  /* Geweih: die abgewandte Stange steht nach oben hin etwas weiter vorn, damit man von der Seite beide sieht */
  const geweih = (G) => (tier) => { for (const s of [1, -1]) for (const st of G) tier.rohr(s > 0 ? st.p : st.p.map(([x, y, z, r]) => [x + Math.max(0, y - 146) * .17, y, z, r]), [["kopf", 1]], st.farbe, 5, st.glanz ?? .25, s, 8); };

  /* ---- Maul zum Öffnen: Der Motor verschmilzt Unter- und Oberkiefer. Hier wird die Haut vorn an der Maulspalte getrennt
     (unterhalb der Linie nur der Kiefer, darüber nur der Kopf) und ein dunkler Gaumen und Boden eingezogen. Bei geschlossenem Maul liegt das innen. ---- */
  const maul = (M2, m) => (tier) => {
    const A = M2.kp(99.5, 121.8), B = M2.kp(118, 114.6), ex = B[0] - A[0], ey = B[1] - A[1], gelenk = M2.kp(85, 129), x0 = gelenk[0] + 4 * m.sk;
    const lage = (p) => ({ t: (p[0] - A[0]) / ex, h: p[1] - (A[1] + ey * (p[0] - A[0]) / ex) });
    const seite = new Int8Array(tier.P.length);
    tier.P.forEach((q, i) => {
      const { t, h } = lage(q.p); if (q.p[0] < x0 || h > 9 * m.sk || h < -13 * m.sk || Math.abs(q.p[2]) > 9 * m.sk || !q.b.some(([k]) => k === "kopf" || k === "kiefer") || q.b.some(([k]) => k.startsWith("ohr"))) return;
      if (t >= 0) { seite[i] = h < 0 ? -1 : 1; q.b = [[h < 0 ? "kiefer" : "kopf", 1]]; }
      else if (h < 0) { const w = weich(x0, A[0], q.p[0]) * weich(0, -3 * m.sk, h); q.b = w > .01 ? [["kiefer", w], ["kopf", 1 - w]] : [["kopf", 1]]; }
      else q.b = [["kopf", 1]];
    });
    /* Dreiecke über der Spalte bleiben ganz bei der Oberlippe (kopierte Ecken): so klafft bei geschlossenem Maul nichts */
    const oben = new Map(), hoch = (i) => { if (!oben.has(i)) oben.set(i, tier.P.push({ ...tier.P[i], b: [["kopf", 1]] }) - 1); return oben.get(i); };
    const I = []; for (let i = 0; i < tier.I.length; i += 3) { const d = [tier.I[i], tier.I[i + 1], tier.I[i + 2]], u = Math.min(...d.map(k => seite[k])), o = Math.max(...d.map(k => seite[k])); I.push(...(u < 0 && o > 0 ? d.map(k => seite[k] < 0 ? hoch(k) : k) : d)); } tier.I = I; tier.n = tier.P.length;
    for (const [kn, dy, c] of [["kopf", .15, "#4a2f27"], ["kiefer", -.15, "#5a342c"]]) tier.netz(10, 8, (u, v) => {
      const t = u * .93, x = A[0] + ex * t, y = A[1] + ey * t; let w = 0; while (w < 9 * m.sk && tier.probe(x, y + dy * 6, w) < -1.1) w += .2;
      return { p: [x, y + dy, (v * 2 - 1) * w], n: [0, dy > 0 ? -1 : 1, 0], c, m: { glanz: .15 } };
    }, [[kn, 1]], 5);
  };

  /* ---- Grundbau ---- */
  const bau = (name, K, m, extra = {}) => {
    const M2 = mass(m), { X, Y, kp } = M2, sr = m.sr, hr = m.hr * sr;
    const R = (l) => l.map(([x, y, r, b]) => [X(x), Y(y), r * sr, b]);
    const Kk = (l) => l.map(([x, y, r, b]) => [...kp(x, y), r * m.sk, b]);
    const bein = (l, dick) => l.map(([x, y, z, r, b]) => [X(x), Y(y), z * sr, r * sr * dick, b]);
    const huf = { lang: 10 * sr * (m.huf || 1), breit: 3.8 * sr * (m.huf || 1), hoch: 6.2 * m.sl * (m.huf || 1), farbe: "#2a221d" };
    const G = (l) => [X(l[0]), Y(l[1])], sy = m.sl;
    const HALS = [[G([42, 98])], [G([62, 118])]].map(a => a[0]);
    const nk = m.halsR || (r => r);
    const def = {
      name, latein: "Cervus elaphus", laenge: m.laenge, hoehe: Math.round(Y(120)), weich: 8.5 * sr, kopfWeich: 3.8 * m.sk, kopfMass: 10.5 * m.sk,
      gelenke: { becken: G([-42, 96]), lende: G([-18, 97]), brust: G([12, 96]), hals: HALS, kopf: M2.K0, kiefer: kp(85, 129) },
      rumpf: R([[-54, 99, 8, .9], [-47, 98.5, 16.5, .84], [-30, 95.5, 22, .80], [-10, 92, 25.5, .77], [12, 90, 28.5, .73], [30, 91, 29, .68], [45, 92, 21, .66]]),
      hals: [[X(38), Y(95), 21 * hr, .62], [X(58), Y(111), 15.8 * hr, .66], [X(71), Y(125), 11.8 * hr, .74], [M2.K0[0] - 1 * m.sk, M2.K0[1] - 2 * m.sk, 9.6 * Math.min(1, hr * 1.06) * (m.sk / sr) * sr / Math.max(1, 1), .82]],
      kopf: Kk([[79.5, 137, 9.8, .82], [89, 134.5, 9, .82], [100, 127.5, 6.4, .8], [112.5, 119.5, 4.9, .86]]),
      kiefer: Kk([[84, 128, 6.4, .74], [97, 121.5, 4.1, .74], [109.5, 114.8, 2.7, .84]]),
      vorn: { p: bein([[47, 92, 9, 13.5, .62], [35, 68, 11, 7.2, .72], [41, 40, 10.5, 3.9], [40, 13, 10.5, 2.75], [45.5, 3.4, 10.5, 2.3]], m.beinR || 1), huf },
      hinten: { p: bein([[-41, 98, 9, 19, .6], [-25, 73, 13, 12, .62], [-55, 47, 11, 4.4, .78], [-48, 13, 11, 2.85], [-42.5, 3.4, 11, 2.35]], m.beinR || 1), huf },
      schwanz: { p: [[X(-60), Y(109), 4.6 * sr], [X(-65), Y(102), 3.8 * sr], [X(-66.5), Y(94), 2 * sr]] },
      plus: [["brust", X(30), Y(112), 0, 17 * sr, 8.5 * sr, 9 * sr, 7 * sr], ["kopf", ...kp(87.5, 140.5), 3.2 * m.sk, 5.8 * m.sk, 3.8 * m.sk, 4.6 * m.sk, 3.4 * m.sk], ["vl1", X(39), Y(56), 10.6 * sr, 4 * sr, 12 * sy, 3.8 * sr, 3 * sr], ["hl0", X(-43), Y(79), 11.5 * sr, 11 * sr, 18 * sr, 8 * sr, 7 * sr], ["hl1", X(-45), Y(60), 11.5 * sr, 4.6 * sr, 13 * sy, 3.4 * sr, 3.6 * sr], ["brust", X(47), Y(85), 6 * sr, 13 * sr, 17 * sr, 10 * sr, 8 * sr]],
      haar: { laenge: (m.fell || (K.winter ? 5.8 : 4.3)), teile: { kopf: .5, kiefer: .45, vorn: .7, hinten: .8, hals: 1 }, dichte: 1 },
      ohr: ohr(M2, m, K),
      auge: { ort: kp(90.5, 135.3), r: 2.6 * m.sk * (m.auge || 1), vorn: .2, farbe: "#24150c", ring: "#1d1511", pupille: .55, hoch: .74, schraeg: -16 },
      nase: { ort: kp(115 + (m.nv || 0), 120), r: [2.3 * m.sk, 3 * m.sk, 3.6 * m.sk], winkel: -30, farbe: "#201a19", glanz: .55 },
      farbe: farbeHirsch(K, M2, m), zusatz: (tier) => { if (m.roehrt) maul(M2, m)(tier); if (m.geweih) geweih(m.geweih)(tier); },
      strich: (p) => (p.teil === "hals" && K.winter && m.maehne ? [0, -.9, 0] : null) || [0, 0, 0],
      haltungen: haltungen(m),
      wege: { gucken: ["ruhe", 6], wachsam: ["ruhe", 3], aesen: ["ruhe", 9], aesen2: ["aesen", 3], liegen: ["ruhe", 9], ohren: ["ruhe", 2] },
      gang: { schritt: { schritt: 70 * sy, hub: 15 * sy }, trab: { schritt: 104 * sy, hub: 23 * sy }, galopp: { schritt: 150 * sy, hub: 38 * sy, biegen: 4, wippe: 9 * sy } },
      ...extra,
    };
    return def;
  };
  const haltungen = (m) => {
    const s = m.sl, x = (v) => ({ x: v * s });
    const H = {
      ruhe: { vr: x(-9), hr: x(15), hl: x(-5) },
      gucken: { gier: -58, hals: [3, 4], ohr: [0, 4] }, wachsam: { hals: [11, 7], kopf: -9, ohr: [-14, -6] },
      aesen: { y: -5 * s, nick: -5, brust: -10, hals: [-70, -21], kopf: 46, vl: x(22), vr: x(-12), ohr: [24, 8], ...m.aesen },
      aesen2: { y: -5 * s, nick: -5, brust: -10, hals: [-70, -23], kopf: 50, gier: -14, vl: x(22), vr: x(-12), ohr: [10, -4], ...m.aesen2 },
      liegen: { y: -55 * s, nick: 1, hals: [6, 4], vl: { frei: [14, 80, -96, -112] }, vr: { frei: [8, 86, -88, -104] }, hl: { frei: [48, -34, 74, 60] }, hr: { frei: [42, -30, 78, 60] } },
      ohren: { ohr: [26, 14], ohrR: [-10, 0] },
    };
    if (m.roehrt) { H.roehren = { hals: [-22, -6], kopf: 56, kiefer: 20, ohr: [20, 6], vl: x(6), vr: x(-8), hr: x(10), hl: x(-6) }; H.roehren2 = { hals: [-16, -4], kopf: 46, kiefer: 11, ohr: [16, 4], vl: x(6), vr: x(-8), hr: x(10), hl: x(-6) }; }
    return H;
  };

  /* ---- Die Arten ---- */
  const HIRSCH = { sx: 1, sb: 1, sl: 1, sr: 1, hr: 1, sk: 1, mz: 1, laenge: 200, schaerfe: 1.7, roehrt: true };
  const roehrWege = { gucken: ["ruhe", 6], wachsam: ["ruhe", 3], aesen: ["ruhe", 9], aesen2: ["aesen", 3], liegen: ["ruhe", 9], ohren: ["ruhe", 2], roehren: ["ruhe", 7], roehren2: ["roehren", 2] };
  tier("hirsch", bau("Rothirsch", SOMMER, { ...HIRSCH, hr: 1.04, geweih: VOLL }, { wege: roehrWege }));
  tier("hirsch-winter", bau("Rothirsch", WINTER, { ...HIRSCH, hr: 1.14, maehne: true, geweih: VOLL }, { wege: roehrWege }));
  tier("hirsch-bast", bau("Rothirsch", SOMMER, { ...HIRSCH, roehrt: false, hr: .95, geweih: BASTGEWEIH }));
  /* Hirschkuh: kleiner, schlanker Hals, längerer Kopf im Verhältnis */
  const KUH = { sx: .92, sb: .89, sl: .915, sr: .88, hr: .86, sk: .9, mz: 1, laenge: 180, kx0: 1, ky0: 9, aesen: { hals: [-68, -20] }, aesen2: { hals: [-64, -21] }, ohrL: 1.08, beinR: .94 };
  tier("hirsch-w", bau("Hirschkuh", KUHSOMMER, KUH));
  tier("hirsch-w-winter", bau("Hirschkuh", KUHWINTER, { ...KUH, hr: .93 }));
  /* Kalb: kurzer Rumpf, lange Beine, kurze Schnauze, große Ohren */
  tier("hirsch-jung", bau("Hirschkalb", KALB, { sx: .50, sb: .50, sl: .69, sr: .50, hr: .92, sk: .60, mz: .80, laenge: 105, ohrL: 1.12, beinR: 1.08, auge: 1.18, huf: 1.05, fell: 2.8, kx0: -1, nv: 1, aesen: { y: -4, nick: -6, brust: -10, hals: [-83, -30], kopf: 46 }, aesen2: { y: -4, nick: -6, brust: -10, hals: [-79, -32], kopf: 50 } }));
}
