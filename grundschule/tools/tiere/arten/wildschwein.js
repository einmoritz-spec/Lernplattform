/* Wildschwein. Keiler 150 cm, Widerrist 92 cm; Bache 130 cm ohne sichtbare Hauer; Frischling 40 cm mit Längsstreifen. Winterschwarte dunkel graubraun mit hellen Borstenspitzen, Sommer kürzer und heller */
{
  const farbeSau = (K) => (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = klemm(r * .65 + w * .35);
    const hell = (q) => (w > q ? K.spitze : K.spitze2);
    if (teil === "kopf" || teil === "kiefer") {
      let c = M(K.kopf, K.kopf2, d); c = M(c, K.wange, oval(.45, -.75, .95, .65, kx, ky, .5) * .75); c = M(c, K.stirn, oval(1.0, .25, .9, .38, kx, ky, .5) * .5); c = M(c, K.schnauze, weich(1.6, 2.35, kx));
      return { c, l: kx > 1.9 ? .25 : .62 - .14 * kx, spitze: kx < 1.5 && w > .55 ? hell(.8) : null, heb: .1 };
    }
    if (teil === "schwanz") return { c: M(K.ruecken, "#15110f", weich(.5, .85, u)), l: u > .6 ? 1.7 : .7, b: .1, wirr: .5 };
    let c = M(K.ruecken, K.seite, weich(.85, .1, v) * .8 + (d - .5) * .8); c = M(c, K.bauch, weich(-.3, -.8, v) * .8);
    if (teil === "vorn" || teil === "hinten") { const q = teil === "vorn" ? weich(.12, .55, u) : weich(.2, .68, u); c = M(c, K.bein, q); return { c, l: u > .4 ? .34 : .85, b: u > .4 ? .3 : .15, spitze: w > .5 && q < .5 ? hell(.8) : null }; }
    const kamm = weich(.72, .95, v) * weich(-30, 5, x);
    c = M(c, K.kamm, kamm * .6);
    return { c, l: 1 + kamm * .5 + (teil === "hals" ? .08 : 0), b: .11, wirr: .55, heb: .14 + kamm * .22, spitze: w > .38 ? hell(.75) : null };
  };
  const WINTER = { kopf: "#4a4139", kopf2: "#38302a", wange: "#857565", stirn: "#63574b", schnauze: "#2a2321", ruecken: "#342c27", seite: "#4c4138", bauch: "#2e2723", bein: "#1e1917", kamm: "#221b17", spitze: "#a8977c", spitze2: "#7d6b55" };
  const SOMMER = { kopf: "#6c5b4b", kopf2: "#54463a", wange: "#a08c74", stirn: "#836f5a", schnauze: "#3a302c", ruecken: "#574739", seite: "#776453", bauch: "#5f5044", bein: "#2e2621", kamm: "#3b2f27", spitze: "#bfa988", spitze2: "#96806a" };
  const borsten = (K, H) => (t) => {   // Kamm: lange steife Borsten über Scheitel, Nacken und Widerrist
    const g = wuerfel(23), N = H.n;
    for (let i = 0; i < N; i++) {
      const s = i / N, x = H.von + (H.bis - H.von) * (s + (g() - .5) / N * 8), z = (g() - .5) * H.breit; let y = H.oben; while (y > 0 && t.probe(x, y, Math.abs(z)) > 0) y -= .25;
      const p = [x, y - .6, z], b = t.bindung(p), l = H.laenge * (.55 + g() * .6) * Math.sin(Math.PI * klemm(.08 + .86 * s)), d = V.norm([-.85 - g() * .25, .42 + (g() - .5) * .3, z * .03 + (g() - .5) * .25]), br = l * .055;
      const c = M(M(K.kamm, K.ruecken, g()), g() > .55 ? K.spitze : K.spitze2, 0), sp = F(g() > .5 ? K.spitze : K.spitze2), hell = g() > .45;
      t.feder(l, br, 3, 2, (u, q) => ({ p: V.add(p, V.add(V.mul(d, l * u), [0, -l * .08 * u * u, q * br * (1 - .8 * u)])), n: V.norm([.15, .45, z < 0 ? -.8 : .8]) }), u => hell ? V.mix(c, sp, weich(.5, .9, u)) : c, { saat: g(), glanz: .1 }, b.B, 1);
    }
  };
  const ohr = (K) => ({ ort: [41.5, 77.5, 9.5], laenge: 19, breite: 12, winkel: 17, aus: 30, dreh: 50, bauch: .7, rund: .95, haar: 3.2, haare: 420, farbe: (t, x, inn, w) => inn ? M("#7c6a58", "#2a221e", weich(.2, .75, x) + w * .3) : M(M(K.kopf2, K.kopf, w), "#1b1512", weich(.6, 1, t) * .8 + weich(.7, 1, x) * .5 - (w > .7 && t < .8 ? .2 : 0)) });
  const hauer = (t) => {   // Gewehre (unten, lang) und Haderer (oben, kurz)
    const c = (u, r) => M(M("#a89474", "#e9dfc6", weich(0, .4, u)), "#f4eedc", r * u);
    for (const s of [1, -1]) {
      t.rohr([[65.5, 41.5, 5.2, 1.25], [67.6, 44.2, 7.2, 1.1], [68, 47.4, 8.4, .75], [66.8, 50.4, 8.4, .15]], [["kiefer", 1]], c, 5, .5, s);
      t.rohr([[65, 45, 5.5, .95], [66.6, 46.2, 7.2, .8], [66.6, 48.2, 8, .2]], [["kopf", 1]], c, 5, .5, s);
    }
  };
  const SAU = {
    name: "Keiler", latein: "Sus scrofa", laenge: 150, hoehe: 92, weich: 7, kopfWeich: 3.6, kopfMass: 12,
    gelenke: { becken: [-44, 60], lende: [-22, 62], brust: [2, 63], hals: [[23, 65], [33, 64]], kopf: [44, 66], kiefer: [49, 55] },
    rumpf: [[-60, 58, 9, .85], [-51, 59, 17.5, .78], [-35, 58, 19.5, .76], [-13, 58, 23, .74], [7, 62, 27.5, .68], [21, 61.5, 26.5, .66], [32, 58, 17, .7]],
    hals: [[18, 66, 22, .68], [32, 65, 19, .7], [43, 64, 15.5, .76]],
    kopf: [[43, 65, 14.5, .8], [53, 60, 11.5, .74], [65, 52, 7.2, .8], [76, 45, 5.3, .92]],
    kiefer: [[46, 52, 9.5, .68], [58, 46.5, 6, .7], [72, 41, 3, .85]],
    vorn: { p: [[22, 56, 11, 12.5, .6], [15.5, 39, 12, 7.2, .7], [19.5, 20.5, 10.5, 3.9], [19.5, 8, 10.5, 3], [23, 2.6, 10.5, 2.8]], huf: { lang: 9.4, breit: 4, hoch: 5.4 } },
    hinten: { p: [[-45, 57, 9, 16, .6], [-35.5, 40, 11.5, 9.5, .66], [-55, 24.5, 11, 4.3, .8], [-51.5, 8, 11, 3], [-48, 2.6, 11, 2.8]], huf: { lang: 9.4, breit: 4, hoch: 5.4 } },
    schwanz: { p: [[-67, 63, 3], [-72, 55, 2], [-73.5, 46, 1.5], [-74, 40, 1.9]] },
    plus: [["kopf", 49, 70, 4.5, 7, 5, 6, 4], ["kopf", 51, 55, 6, 9, 8, 6.5, 4], ["kopf", 76.5, 45, 2.2, 3.4, 5, 3.6, 1.5], ["brust", 12, 80, 0, 17, 10, 9, 8], ["hl0", -50, 50, 9.5, 9, 14, 6.5, 6]],
    haar: { laenge: 6.2, dichte: 1.1, teile: { kopf: .55, kiefer: .55, vorn: .7, hinten: .75, hals: 1.05, schwanz: 1 } },
    strich: p => (p.teil === "rumpf" || p.teil === "hals") ? [-.2, -.25, 0] : [0, 0, 0],
    ohr: ohr(WINTER),
    auge: { ort: [53.5, 66.5], r: 1.35, farbe: "#24150c", ring: "#14100d", pupille: .55, hoch: .7, schraeg: -30, vor: -.15 },
    nase: { ort: [79.2, 43.6], r: [2, 5.3, 5.1], winkel: -32, farbe: "#59453f", glanz: .35 },
    farbe: farbeSau(WINTER),
    zusatz: t => { borsten(WINTER, { n: 750, von: -18, bis: 41, oben: 115, breit: 5, laenge: 11.5 })(t); hauer(t); },
    haltungen: {
      ruhe: { vr: { x: -8 }, hr: { x: 11 }, hl: { x: -3 } },
      gucken: { gier: -48, gierHals: .5, hals: [2, 2], ohr: [-4, 4] },
      sichern: { hals: [14, 10], kopf: 6, ohr: [-10, -6] },
      ohren: { ohr: [28, 12], ohrR: [-10, -4] },
      wuehlen: { y: -4, nick: -6, brust: -9, hals: [-18, -6], kopf: 1, vl: { x: 9 }, vr: { x: -10 }, hr: { x: 9 }, hl: { x: -3 }, ohr: [10, 4] },
      wuehlen2: { y: -4, nick: -6, brust: -9, hals: [-16, -9], kopf: 6, gier: -14, vl: { x: 9 }, vr: { x: -10 }, hr: { x: 9 }, hl: { x: -3 }, ohr: [-4, 0] },
      liegen: { y: -34, nick: 1, hals: [-6, -4], kopf: 4, vl: { frei: [20, 62, -92, -100] }, vr: { frei: [14, 70, -86, -94] }, hl: { frei: [52, -30, 76, 66] }, hr: { frei: [46, -26, 80, 66] } },
    },
    wege: { gucken: ["ruhe", 6], sichern: ["ruhe", 4], ohren: ["ruhe", 2], wuehlen: ["ruhe", 8], wuehlen2: ["wuehlen", 3], liegen: ["ruhe", 9] },
    gang: { schritt: { schritt: 44, hub: 8 }, trab: { schritt: 56, hub: 11, wippe: 1.6 }, galopp: { schritt: 80, hub: 18, biegen: 4, nick: 4 } },
  };
  tier("wildschwein", SAU);

  /* Bache: insgesamt kleiner (130 cm), Kopf und Widerrist schwächer */
  const skal = (A, f, fk) => {   // f = alles, fk = Kopf zusätzlich (um das Kopfgelenk)
    const g = A.gelenke.kopf, P = p => [p[0] * f, p[1] * f, ...p.slice(2).map((v, i, l) => i === 0 && l.length > 1 && p.length === 5 ? v * f : v)], kp = (x, y) => [(g[0] + (x - g[0]) * fk) * f, (g[1] + (y - g[1]) * fk) * f];
    const kette = L => L.map(([x, y, r, b]) => [x * f, y * f, r * f, b]), kopfkette = L => L.map(([x, y, r, b]) => [...kp(x, y), r * f * fk, b]), bein = B => ({ ...B, p: B.p.map(([x, y, z, r, b]) => [x * f, y * f, z * f, r * f, b ?? 1]), huf: B.huf && { ...B.huf, lang: B.huf.lang * f, breit: B.huf.breit * f, hoch: B.huf.hoch * f } });
    const H = {}; for (const [n, h] of Object.entries(A.haltungen)) { const o = { ...h }; if (o.y) o.y *= f; for (const b of ["vl", "vr", "hl", "hr"]) if (o[b] && !o[b].frei) o[b] = { ...o[b], x: (o[b].x || 0) * f }; H[n] = o; }
    const G2 = {}; for (const [n, o] of Object.entries(A.gang)) G2[n] = { ...o, schritt: o.schritt * f, hub: o.hub * f };
    return { ...A, laenge: A.laenge * f, hoehe: A.hoehe * f, weich: A.weich * f, kopfWeich: A.kopfWeich * f, kopfMass: A.kopfMass * f * fk,
      gelenke: { becken: A.gelenke.becken.map(v => v * f), lende: A.gelenke.lende.map(v => v * f), brust: A.gelenke.brust.map(v => v * f), hals: A.gelenke.hals.map(p => p.map(v => v * f)), kopf: g.map(v => v * f), kiefer: kp(...A.gelenke.kiefer) },
      rumpf: kette(A.rumpf), hals: kette(A.hals), kopf: kopfkette(A.kopf), kiefer: kopfkette(A.kiefer), vorn: bein(A.vorn), hinten: bein(A.hinten),
      schwanz: { p: A.schwanz.p.map(([x, y, r]) => [x * f, y * f, r * f]) },
      plus: A.plus.map(([kn, x, y, z, rx, ry, rz, k]) => { const h = kn === "kopf", [a, b] = h ? kp(x, y) : [x * f, y * f], q = h ? f * fk : f; return [kn, a, b, z * q, rx * q, ry * q, rz * q, k * f]; }),
      ohr: { ...A.ohr, ort: [...kp(A.ohr.ort[0], A.ohr.ort[1]), A.ohr.ort[2] * f], laenge: A.ohr.laenge * f, breite: A.ohr.breite * f, haar: A.ohr.haar * f },
      auge: { ...A.auge, ort: kp(...A.auge.ort), r: A.auge.r * f }, nase: { ...A.nase, ort: kp(...A.nase.ort), r: A.nase.r.map(v => v * f * fk) },
      haar: { ...A.haar, laenge: A.haar.laenge * f }, haltungen: H, gang: G2 };
  };
  const bache = (K) => ({ ...skal({ ...SAU, plus: SAU.plus.map(q => q[0] === "brust" ? ["brust", 12, 77, 0, 16, 9, 8.5, 8] : q) }, .87, .92), name: "Bache", ohr: null, farbe: farbeSau(K) });
  const weib = (K, haar, n) => { const B = bache(K), o = skal(SAU, .87, .92).ohr; B.ohr = { ...o, farbe: ohr(K).farbe }; B.haar = { ...B.haar, laenge: haar * .87 }; const W = B.haltungen; B.haltungen = { ...W, wuehlen: { ...W.wuehlen, hals: [-21, -8] }, wuehlen2: { ...W.wuehlen2, hals: [-19, -11] } }; B.zusatz = borsten(K, { n, von: -14, bis: 35, oben: 100, breit: 4, laenge: haar * 1.45 }); return B; };
  tier("wildschwein-w", weib(WINTER, 6.2, 550));
  tier("wildschwein-w-sommer", weib(SOMMER, 3.6, 320));
  tier("wildschwein-sommer", { ...SAU, farbe: farbeSau(SOMMER), ohr: ohr(SOMMER), haar: { ...SAU.haar, laenge: 3.6 }, zusatz: t => { borsten(SOMMER, { n: 420, von: -18, bis: 41, oben: 115, breit: 4, laenge: 7 })(t); hauer(t); } });

  /* Frischling: eigene Proportionen, großer Kopf, kurze Schnauze, Längsstreifen */
  const streifen = (p) => {
    const { x, y, z, teil, u, v, kx, ky, w, r } = p, d = klemm(r * .6 + w * .4);
    if (teil === "kopf" || teil === "kiefer") { let c = M("#8a6a46", "#6f5236", d); c = M(c, "#b89a6c", oval(.35, -.75, 1.1, .6, kx, ky, .5)); c = M(c, "#3d2b1e", oval(.9, .55, 1.0, .28, kx, ky, .5) * .8); c = M(c, "#c4a677", oval(.7, .1, .9, .2, kx, ky, .5) * .7); c = M(c, "#4a3429", weich(1.5, 2.1, kx)); return { c, l: kx > 1.4 ? .4 : .65 }; }
    const grund = M("#a4804f", "#8d6a40", d);
    if (teil === "vorn" || teil === "hinten") return { c: M(M(grund, "#b49466", weich(.6, 0, v) * .4), "#55402d", weich(.3, .8, u)), l: u > .4 ? .45 : .8 };
    if (teil === "schwanz") return { c: F("#6a4f35"), l: .8 };
    const wi = Math.atan2(y - (19 + .02 * x), z + .01) / G + (rausch(x * .35, z * .35) - .5) * 9;   // Winkel um die Längsachse: 90 = Rückenmitte, 0 = Flanke
    let c = grund; const band = (m, b) => 1 - weich(b * .7, b * 1.25, Math.abs(wi - m));
    const dunkel = Math.max(band(90, 9), band(56, 8.5), band(21, 8), band(-13, 7) * .8), hell = Math.max(band(73, 6.5), band(38, 6.5), band(4, 6.5));
    const aus = weich(-20, -13, x) * (1 - weich(11, 16, x) * .55);
    c = M(c, "#d9bd8a", hell * aus * .9); c = M(c, "#3b291b", dunkel * aus); c = M(c, "#c2a579", weich(-.4, -.85, v) * .8);
    return { c, l: 1, spitze: w > .7 && dunkel < .3 ? "#cdb084" : null, wirr: .6 };
  };
  const JUNG = {
    name: "Frischling", latein: "Sus scrofa", laenge: 40, hoehe: 25, weich: 2.6, kopfWeich: 1.4, kopfMass: 4.4,
    gelenke: { becken: [-11, 17.5], lende: [-5, 18.5], brust: [2, 18.5], hals: [[7.5, 19], [10, 19.8]], kopf: [13, 21], kiefer: [14.5, 17.5] },
    rumpf: [[-15.5, 18, 3.4, .9], [-12, 18.5, 6, .84], [-5, 18.5, 6.8, .82], [3, 19, 7.2, .8], [8, 18.5, 6, .76]],
    hals: [[5, 19.5, 6, .78], [9.5, 20, 5.5, .8], [13, 21, 5.2, .82]],
    kopf: [[13, 21.5, 5.3, .84], [17, 20.2, 4, .8], [20.5, 17.8, 2.4, .84], [23.3, 16.2, 1.65, .92]],
    kiefer: [[14, 17, 3, .72], [18, 16, 2, .72], [22, 14.9, 1, .85]],
    vorn: { p: [[6.5, 17, 3.6, 3.8, .65], [4.8, 11.5, 3.9, 2.2, .75], [6, 6.3, 3.5, 1.35], [6, 2.8, 3.5, 1.1], [7.2, .9, 3.5, .95]], huf: { lang: 2.7, breit: 1.3, hoch: 1.7 } },
    hinten: { p: [[-11, 17, 3.2, 4.8, .65], [-8, 12, 3.9, 3, .7], [-14, 7.6, 3.6, 1.5, .8], [-12.8, 2.8, 3.6, 1.1], [-11.6, .9, 3.6, .95]], huf: { lang: 2.7, breit: 1.3, hoch: 1.7 } },
    schwanz: { p: [[-17.5, 20, .9], [-19.3, 17.5, .6], [-19.8, 14.8, .5]] },
    plus: [["brust", 0, 19, 9.5, .001, .001, .001, .001], ["kopf", 14.5, 23.3, 1.6, 3, 2.3, 2.3, 1.5], ["kopf", 15, 18, 2, 3.2, 3, 2.4, 1.5]],
    haar: { laenge: 1.7, dichte: 1.15, teile: { kopf: .6, kiefer: .55, vorn: .7, hinten: .75 } },
    ohr: { ort: [11.5, 25, 3.2], laenge: 5.4, breite: 3.9, winkel: 16, aus: 30, dreh: 48, bauch: .72, rund: .9, haar: .9, haare: 260, farbe: (t, x, inn, w) => inn ? M("#b08f70", "#4c3726", weich(.2, .8, x)) : M(M("#77593b", "#8d6c47", w), "#33241a", weich(.55, 1, t) + weich(.75, 1, x) * .5) },
    auge: { ort: [17, 22], r: .72, farbe: "#21120a", ring: "#120d0a", pupille: .6, hoch: .85, schraeg: -20, vor: -.1 },
    nase: { ort: [24.3, 15.8], r: [.75, 1.65, 1.6], winkel: -30, farbe: "#6e514a", glanz: .4 },
    farbe: streifen,
    haltungen: {
      ruhe: { vr: { x: -2 }, hr: { x: 3 }, hl: { x: -1 } },
      gucken: { gier: -55, gierHals: .45, hals: [3, 3], ohr: [-4, 4] },
      sichern: { hals: [14, 8], kopf: 6, ohr: [-10, -6] },
      ohren: { ohr: [26, 10], ohrR: [-10, -4] },
      wuehlen: { y: -1.2, nick: -6, brust: -10, hals: [-24, -9], kopf: 0, vl: { x: 2.4 }, vr: { x: -2.6 }, hr: { x: 2.4 }, hl: { x: -1 }, ohr: [10, 4] },
      wuehlen2: { y: -1.2, nick: -6, brust: -10, hals: [-22, -12], kopf: 6, gier: -14, vl: { x: 2.4 }, vr: { x: -2.6 }, hr: { x: 2.4 }, hl: { x: -1 }, ohr: [-4, 0] },
      liegen: { y: -10.5, nick: 1, hals: [-4, -4], kopf: 4, vl: { frei: [20, 62, -92, -100] }, vr: { frei: [14, 70, -86, -94] }, hl: { frei: [52, -30, 76, 66] }, hr: { frei: [46, -26, 80, 66] } },
    },
    wege: { gucken: ["ruhe", 6], sichern: ["ruhe", 4], ohren: ["ruhe", 2], wuehlen: ["ruhe", 8], wuehlen2: ["wuehlen", 3], liegen: ["ruhe", 9] },
    gang: { schritt: { schritt: 12, hub: 2.6 }, trab: { schritt: 17, hub: 3.6, wippe: .5 }, galopp: { schritt: 24, hub: 6, biegen: 5, nick: 4 } },
  };
  tier("wildschwein-jung", JUNG);
}
