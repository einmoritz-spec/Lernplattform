/* Europäisches Eichhörnchen. Länge etwa 22 cm ohne Schwanz, Schwanz etwa 18 cm. eichhoernchen = rotbraun mit weißem Bauch,
   eichhoernchen-winter = graubraun mit langen Ohrpinseln, eichhoernchen-dunkel = schwarzbraune Form mit weißem Bauch.
   Haltungen: fressen/fressen2 sitzen aufrecht mit Haselnuss. Die Nuss hängt am sonst ungenutzten Knochen „kiefer“: kiefer 0 = im Schädel versteckt, 180 = vor dem Maul.
   Gangart „klettern“ ist ein flacher Körper mit gespreizten Beinen; die App dreht das Bild am Stamm um 90 Grad. */
{
  const farbeH = (K) => (p) => {
    const { x, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M(K.kopf, K.ruecken, d);
      const kinn = weich(-.45, -.8, ky + (r2 - .5) * .2 - (kx > 1.9 ? (kx - 1.9) * .15 : 0));
      c = M(c, K.wange, oval(1.9, -.35, .8, .55, kx, ky, .6) * .5);
      c = M(c, K.bauch, kinn);
      c = M(c, K.augring, oval(1.0, .28, .52, .48, kx, ky, .35) * .55 * (kz > .4 ? 1 : 0));
      return { c, l: kx > 1.6 ? .6 : .9 };
    }
    if (teil === "schwanz") return { c: M(K.schwanz, K.schwanz2, d), l: 1.2, heb: .3, spitze: w > .75 ? K.schwanzhell : null };
    if (teil === "vorn" || teil === "hinten") {
      let c = M(K.seite, K.pfote, weich(.3, .75, u) * (.5 + .5 * r));
      if (z < 1.6 && u < .5) c = M(c, K.bauch, teil === "vorn" ? .75 : .55);
      return { c, l: u > .6 ? .55 : .9, b: .22 };
    }
    let c = M(K.ruecken, K.seite, weich(.8, 0, v) * .8 + (d - .5) * .6);
    const k = weich(-.1, -.42, v + (r2 - .5) * .22 - (teil === "hals" ? .2 : 0) - (teil === "rumpf" && u > .7 ? .12 : 0));
    c = M(c, K.bauch, k);
    return { c, spitze: k < .5 && w > .9 ? K.hell : null, l: k > .5 ? 1.05 : 1 };
  };
  const ROT = { kopf: "#8c421d", ruecken: "#84391a", seite: "#9c4a1f", hell: "#ad6a38", wange: "#a4683f", augring: "#cf9a66", bauch: "#e9e2d6", pfote: "#a4501f", schwanz: "#8d3b18", schwanz2: "#6c2a14", schwanzhell: "#b25f2c", ohr: "#7a3316", pinsel: "#5a2815" };
  const WINTER = { kopf: "#6d5445", ruecken: "#665247", seite: "#7a6356", hell: "#8a796c", wange: "#8a6a52", augring: "#b59a80", bauch: "#ebe7df", pfote: "#8c4a26", schwanz: "#6c3521", schwanz2: "#4c2a1f", schwanzhell: "#8e6450", ohr: "#5c382a", pinsel: "#44231a" };
  const DUNKEL = { kopf: "#33221a", ruecken: "#2a1c16", seite: "#3a261c", hell: "#59402f", wange: "#48301f", augring: "#6e4f35", bauch: "#e4ded3", pfote: "#3d281b", schwanz: "#2a1a13", schwanz2: "#18100c", schwanzhell: "#4a2d1d", ohr: "#2b1a12", pinsel: "#1b100a" };

  const ohrOrt = [8.1, 12.5, 1.25], OW = 6 * G, OA = 20 * G, OL = 2.75;
  const ohrD = [-Math.sin(OW) * Math.cos(OA), Math.cos(OW) * Math.cos(OA), Math.sin(OA)];
  const ohr = (K) => ({ ort: ohrOrt, laenge: OL, breite: 1.9, winkel: 6, aus: 20, dreh: 45, bauch: .62, rund: .9, tief: .5, haare: 150, haar: .35,
    farbe: (t, x, inn, w) => inn ? M("#c9a084", K.ohr, weich(.55, 1, x) + weich(.7, 1, t)) : M(K.ohr, K.pinsel, weich(.6, .95, t) + w * .2) });

  /* Buschiger Schwanz: lange Haare rund um die Schwanzwirbel, schräg zur Spitze */
  function busch(tier, B) {
    const P = tier.a.schwanz.p, n = P.length - 1, g = wuerfel(B.wurf || 7);
    for (let i = 0; i < B.zahl; i++) {
      const s = g() ** .9, j = Math.min(n - 1, Math.floor(s * n)), f = s * n - j, A = P[j], C = P[j + 1];
      const t = V.norm([C[0] - A[0], C[1] - A[1], 0]), a = [-t[1], t[0], 0], phi = g() * 2 * Math.PI, aus = V.norm(V.add(V.mul(a, Math.cos(phi)), [0, 0, Math.sin(phi)]));
      const kern = misch(A[2], C[2], f), p0 = V.add([misch(A[0], C[0], f), misch(A[1], C[1], f), 0], V.mul(aus, kern * .55));
      const spitz = weich(.86, 1, s), d = V.norm(V.add(V.mul(t, .72 + .5 * spitz), V.mul(aus, .68 - .45 * spitz)));
      const l = B.laenge * (.65 + .6 * g()) * (.55 + .45 * weich(0, .22, s)), br = l * .065, qu = V.cross(aus, d);
      const nb = f > .5 && j < n - 1 ? j + 1 : f <= .5 && j > 0 ? j - 1 : j, w = 1 - Math.abs(f - .5) * (nb === j ? 0 : 1);
      const bind = nb === j ? [["schwanz" + j, 1]] : [["schwanz" + j, w], ["schwanz" + nb, 1 - w]];
      const c1 = F(B.farbe(s, g())), c2 = F(B.spitze(s, g())), h = 1 + (g() - .5) * .25, up = aus;
      tier.feder(l, br, 3, 2, (u, y) => ({ p: V.add(p0, V.add(V.mul(d, l * u), V.add(V.mul(qu, y * br * (1 - .8 * u * u)), [0, -.06 * l * u * u, 0]))), n: V.norm(V.add(up, V.mul(qu, y * .25))) }),
        u => V.mul(V.mix(c1, c2, weich(.35, .85, u)), h * (.85 + .25 * u)), { glanz: .12, saat: g() }, bind, 1);
    }
  }
  /* Ohrpinsel: Büschel an der Ohrspitze */
  function pinsel(tier, l, farbe) {
    const g = wuerfel(5);
    for (const s of [1, -1]) for (let i = 0; i < Math.round(55 + l * 55); i++) {
      const tief = g() * .5, o = [ohrOrt[0] + ohrD[0] * OL * (.9 - tief * .5) + (g() - .5) * .3, ohrOrt[1] + ohrD[1] * OL * (.9 - tief * .5), ohrOrt[2] + ohrD[2] * OL * (.9 - tief * .5) + (g() - .5) * .3];
      const d = V.norm([ohrD[0] - .12 + (g() - .5) * .42, ohrD[1], ohrD[2] * .5 + (g() - .5) * .4]), le = l * (.45 + .65 * g()), br = .09, qu = V.norm(V.cross(d, [0, 0, 1]));
      tier.feder(le, br, 3, 2, (u, y) => { const p = V.add(o, V.add(V.mul(d, le * u), V.add(V.mul(qu, y * br * (1 - u)), [-.1 * le * u * u, 0, 0]))); return { p: [p[0], p[1], p[2] * s], n: [-.3, .2, s] }; }, F(farbe), { glanz: .1, saat: g() }, [["ohr" + (s > 0 ? "l" : "r"), 1]], 1);
    }
  }
  /* Haselnuss und Zehen */
  function beiwerk(tier) {
    const O = [9.45, 11.05], r = [.95, 1.05, .95];
    tier.netz(10, 14, (u, v) => { const a = u * Math.PI, b = v * 2 * Math.PI, n = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)], spitz = 1 + .18 * weich(.8, 1, n[1]); return { p: [O[0] + n[0] * r[0], O[1] + n[1] * r[1] * spitz, n[2] * r[2]], n, c: F(n[1] < -.45 ? "#b49a78" : M("#8a5a2c", "#a87440", rausch(u * 9, v * 14))), m: { glanz: .5 } }; }, [["kiefer", 1]], 5);
    for (const s of [1, -1]) for (const [bn, k] of [["vorn", "v"], ["hinten", "h"]]) {
      const e = tier.a[bn].p[4], b = [[k + (s > 0 ? "l" : "r") + 3, 1]], z = e[2];
      for (let i = -1.5; i <= 1.5; i++) tier.rohr([[e[0] - .35, e[1] + .05, z + i * .22, .2], [e[0] + .25, e[1] + .02, z + i * .34, .14], [e[0] + .62, e[1] - .22, z + i * .4, .04]], b, () => F(tier.a.pfote), 5, .1, s, 5);
    }
  }
  function barthaare(tier) {
    for (const s of [1, -1]) for (let i = 0; i < 5; i++) {
      const x0 = 12.7 - i * .2, y0 = 9.8 - (i % 3) * .2;
      tier.rohr([[x0, y0, .7, .022], [x0 - .5, y0 - .1 + (i - 2) * .28, 2, .016], [x0 - 1.6, y0 - .5 + (i - 2) * .55, 2.9, .004]], [["kopf", 1]], () => F("#2b1c12"), 5, .1, s, 4);
    }
  }

  /* Winkel der vier Beinabschnitte gegen die Ruhe */
  const HOCK = { frei: [3, -18, 27, 5] }, BRUST = { frei: [42, 62, 14, -58] }, MUND = { frei: [66, 104, 122, 72] };
  const SITZ = { y: -1.35, nick: 62, hals: [-20, -20], kopf: -20, hl: HOCK, hr: { frei: [0, -15, 27, 5] }, schwanz: [-78, -44, -22, 0, 54] };
  const haltungen = {
    ruhe: { lende: 7, brust: -8, hals: [2, 0], vr: { x: -.7 }, hr: { x: 1 }, hl: { x: -.3 } },
    gucken: { lende: 7, brust: -8, gier: -62, hals: [8, 6], ohr: [-6, 2], vr: { x: -.7 }, hr: { x: 1 } },
    sitzen: { ...SITZ, vl: BRUST, vr: { frei: [36, 58, 8, -62] } },
    fressen: { ...SITZ, brust: -8, kopf: -34, kiefer: -180, vl: MUND, vr: { frei: [62, 100, 118, 68] } },
    fressen2: { ...SITZ, brust: -10, hals: [-24, -22], kopf: -40, gier: -18, kiefer: -172, vl: { frei: [58, 98, 116, 66] }, vr: { frei: [70, 110, 126, 76] } },
    schnueffeln: { nick: -14, y: -.6, hals: [-30, -16], kopf: 29, vl: { x: 1 }, vr: { x: -.4 }, hr: { x: 1 }, schwanz: [6, 4, 0, 0, 0] },
    graben: { nick: -13, y: -.5, brust: -6, hals: [-27, -13], kopf: 28, ohr: [14, 6], vl: { x: 2.2 }, vr: { x: .2, y: 1.1, hu: -30 }, hr: { x: .6 }, schwanz: [-4, -6, -4, 0, 0] },
    graben2: { nick: -15, y: -.6, brust: -8, hals: [-29, -13], kopf: 29, ohr: [14, 6], vl: { x: .4, y: 1.2, hu: -35, mf: -20 }, vr: { x: 1.8 }, hr: { x: .6 }, schwanz: [-7, -8, -4, 0, 0] },
  };
  const WEGE = { gucken: ["ruhe", 5], sitzen: ["ruhe", 7], fressen: ["sitzen", 4], fressen2: ["fressen", 2], schnueffeln: ["ruhe", 6], graben: ["schnueffeln", 3], graben2: ["graben", 2] };
  GANG.klettern ||= GANG.schritt;   // zeigen.js ruft die Gangart über ihren Namen auf, bilder.js und backen.js über art
  const lauf = [-12, -4, -2, 2, 6];
  const gaenge = {
    sprung: { schritt: 8, hub: 3.4, biegen: 14, wippe: 1.9, beuge: .7, hinten: .7, basis: { schwanz: lauf, ohr: [8, 2] } },
    klettern: { art: "schritt", schritt: 6.5, hub: 1.3, vorn: 1.8, hinten: -1.2, wippe: .1, nicken: 2, basis: { y: -.9, lende: -2, hals: [-14, -8], kopf: 16, schwanz: [-6, -6, 4, 2, -2] } },
  };

  /* Flugbilder des Sprungs: Die Gangart allein zieht die kurzen Hinterbeine unter den Bauch, deshalb werden sie hier gestreckt gesetzt.
     Wirkt in bilderliste (App und „alle“), nicht in den Gangreihen der Hauptansicht von zeigen.js. */
  const FLUG1 = { nick: 8, y: 2.6, hals: [-6, -4], vl: { frei: [30, 30, 20, 10] }, vr: { frei: [20, 22, 12, 4] }, hl: { frei: [-48, -14, -100, -130] }, hr: { frei: [-40, -8, -94, -124] }, schwanz: [-12, -4, -2, 2, 6] };
  const FLUG2 = { nick: -6, y: 3.3, hals: [2, 0], vl: { frei: [48, 40, 24, 14] }, vr: { frei: [40, 32, 18, 8] }, hl: { frei: [-30, -10, -70, -100] }, hr: { frei: [-22, -4, -64, -94] }, schwanz: [-6, -4, -2, 2, 6] };
  const flug = (L, tier) => {
    const bild = n => L.find(q => q.id === "sprung" + n), alt = n => bild(n).haltung, setz = (n, h) => { bild(n).haltung = h; };
    const b2 = alt(2), b6 = alt(6); setz(2, mische(tier, b2, FLUG1, .45)); setz(3, FLUG1); setz(4, FLUG2); setz(5, mische(tier, FLUG2, b6, .55));
    return L;
  };

  const E = {
    name: "Eichhörnchen", latein: "Sciurus vulgaris", laenge: 22, hoehe: 12, weich: 1.15, kopfWeich: .55, kopfMass: 2.1,
    gelenke: { becken: [-5, 6.3], lende: [-1.8, 7.3], brust: [1.6, 7.4], hals: [[4.3, 8.2], [5.9, 9.5]], kopf: [7.7, 10.8], kiefer: [11.5, 10] },
    rumpf: [[-7.4, 5.9, 2.2, .95], [-5, 6.2, 4.1, .84], [-1.8, 7.1, 3.9, .82], [1.8, 6.9, 3.35, .82], [4.2, 7.3, 2.5, .86]],
    hals: [[3, 7.3, 3, .84], [4.9, 8.9, 2.45, .9], [6.4, 10.2, 2.15, .95], [7.8, 11, 1.95, 1]],
    kopf: [[7.9, 11, 2.15, 1.02], [9.4, 11.25, 2.25, 1.02], [11, 10.65, 1.6, .9], [12.3, 10.15, 1.05, .85], [13, 9.9, .62, .9]],
    vorn: { p: [[3.4, 6.6, 1.5, 1.75, .7], [2, 4.4, 2, 1.05, .85], [3.7, 1.85, 1.9, .62], [4.7, .7, 1.9, .48], [5.9, .45, 1.9, .42, 1.2]], grenze: 75 },
    hinten: { p: [[-4.4, 5.9, 2.1, 2.9, .65], [-1.5, 4, 2.7, 1.7, .7], [-5.4, 1.75, 2.5, .75], [-3.5, .72, 2.5, .55], [-1.2, .48, 2.5, .46, 1.2]], grenze: 75 },
    schwanz: { p: [[-7.8, 6.4, 1.4], [-11.2, 5.4, 1.9], [-15, 5, 2.3], [-18.9, 5.5, 2.4], [-22.4, 6.9, 2.1], [-25, 8.6, .8]] },
    plus: [["kopf", 9.6, 10, 1.25, 1.6, 1.3, 1, .7], ["hl0", -3.8, 5, 1.9, 2.5, 3, 1.4, 1.2], ["vl1", 2.6, 4, 1.7, .9, 1.4, .7, .5]],
    haar: { laenge: .9, dichte: 1.25, teile: { kopf: .6, vorn: .6, hinten: .7, hals: 1, schwanz: 1.5 } }, streu: .18,
    auge: { ort: [9.85, 11.6], r: .57, vor: -.16, farbe: "#140c08", ring: "#1c100a", pupille: .72, hoch: .9, schraeg: 8 },
    nase: { ort: [13.45, 9.98], r: [.32, .36, .45], winkel: -15, farbe: "#4a2c22", glanz: .5 },
    haltungen, wege: WEGE, gang: gaenge, portraet: { haltung: "sitzen", gier: 0 }, bilder: flug,
  };
  const art = (K, o) => ({ ...E, pfote: K.pfote, ohr: ohr(K), farbe: farbeH(K), ...o,
    zusatz: (t) => {
      beiwerk(t); barthaare(t); pinsel(t, o.pinsel, K.pinsel);
      busch(t, { zahl: o.zahl || 2300, laenge: o.busch, farbe: (s, w) => M(K.schwanz, K.schwanz2, w), spitze: (s, w) => w > .62 ? K.schwanzhell : M(K.schwanz, K.schwanz2, w * 1.4) });
    } });
  tier("eichhoernchen", art(ROT, { pinsel: 1.45, busch: 3.7 }));
  tier("eichhoernchen-winter", art(WINTER, { pinsel: 2.5, busch: 4.2, haar: { ...E.haar, laenge: 1.2 } }));
  tier("eichhoernchen-dunkel", art(DUNKEL, { pinsel: 1.3, busch: 3.8 }));
}
