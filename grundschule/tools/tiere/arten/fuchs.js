/* Rotfuchs. Schulterhöhe 40 cm, Länge 70 cm ohne Schwanz, Lunte etwa 38 cm. fuchs = Sommerfell, fuchs-winter dichter und buschiger, fuchs-jung Welpe (etwa 35 cm, graubraun, kurze Schnauze).
   Proportionen nach Seitenfotos (Wikimedia Commons, Kategorie „Side views of Vulpes vulpes“).

   Mäusesprung: maus1 … maus4. Die Flughöhe und die Weite macht die App, in den Haltungen bleibt y klein (nur so viel, dass nichts unter die Linie gerät).
   Gedacht: maus1 am Absprungort (0 cm hoch, 0 weit); maus2 Abdruck, Vorderkörper hoch (etwa 15 cm hoch, 20 cm weit);
   maus3 Scheitel und Abtauchen (etwa 50 cm hoch, 90 cm weit, die App kann das Bild von +50 auf 0 cm absenken); maus4 Landung mit Pfoten und Nase am Boden (0 cm hoch, 130 cm weit).
   Für den Welpen die Werte halbieren. */
{
  const farbeFuchs = (K) => (p) => {
    const { z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    if (teil === "kopf" || teil === "kiefer") {
      let c = M(K.kopf, K.kopf2, d * .8);
      c = M(c, K.stirn, weich(.25, .9, ky) * .55 * (.5 + r2 * .5));                                  // Stirn heller, leicht grau überhaucht
      c = M(c, K.wange, oval(.9, .2, .8, .5, kx, ky, .8) * .55);                                    // goldene Wange hinter dem Auge
      /* Weiß: Oberlippe, Wange unter dem Auge, Kinn, Kehle. Die Grenze läuft vom Nasenspiegel unter dem Auge zum Backenbart */
      const jung = K.h < 30 ? .16 : 0, grenze = kx > 3.3 ? -.36 : kx > 1.9 ? misch(-.30, -.36, (kx - 1.9) / 1.4) : misch(-.14, -.30, klemm(kx / 1.9));
      const weiss = weich(grenze + .13, grenze - .13, ky + jung + (r2 - .5) * .16);
      /* dunkler Keil vom inneren Augenwinkel zur Schnauze */
      c = M(c, K.keil, linie([[2.15, .16], [2.7, -.06], [3.25, -.22]], kx, ky, .13, .8) * .6);
      c = M(c, K.keil, oval(1.85, .30, .40, .26, kx, ky, .8) * .16);
      const hinten = K.h < 30 ? 1 : weich(-.55, .1, kx + (r2 - .5) * .3 + weich(-.4, -.9, ky) * .9); c = M(c, K.weiss, weiss * hinten);
      return { c, l: kx > 1.9 ? .42 : kx > 1.2 ? .6 : weiss > .5 ? 2.3 : misch(1.35, .75, weich(0, 1.2, kx)), wirr: .3, spitze: kx < 1.2 && weiss < .4 ? K.hell : null, anteil: .22, heb: kx < 1 ? .3 : .12 };
    }
    if (teil === "schwanz") {
      let c = M(K.lunte, K.lunte2, weich(.25, .85, r * .7 + w * .3) * .7);
      c = M(c, K.bauch, weich(.0, -.7, v) * weich(.7, .2, u) * .55);
      const spitze = weich(.72, .78, u + (w - .5) * .08);
      if (spitze > .5) return { c: M(K.weiss, "#d8d0c4", w * .5), l: 1, heb: .2 };
      c = M(c, "#4a3426", weich(.55, .78, u) * .55 + weich(.35, .9, v) * weich(.1, .3, u) * .3);
      return { c, spitze: "#2b1e17", anteil: misch(.25, .6, weich(.1, .6, u)) * weich(.74, .66, u), l: 1, b: .16, heb: .22, wirr: .45 };
    }
    if (teil === "vorn" || teil === "hinten") {
      const vorn = teil === "vorn";
      let c = M(K.seite, K.ruecken, d * .5); const y = p.y / K.h;                                    // y 1 = Schulterhöhe
      if (vorn) { c = M(c, K.lauf, weich(.60, .42, y) * .8); c = M(c, K.schwarz, weich(.44, .28, y + (r2 - .5) * .10 + (p.n[0] < -.2 ? .06 : 0)) * .95); if (z < 2.4 * K.h / 40 && y > .3) c = M(c, K.bauch, .5); }
      else { c = M(c, K.grau, weich(.45, .85, y) * (.18 + .32 * r)); c = M(c, K.lauf, weich(.50, .30, y) * .9); c = M(c, K.schwarz, weich(.20, .07, y + (r2 - .5) * .08) * .9); if (z < 3.4 * K.h / 40 && y > .26) c = M(c, K.bauch, .8); }
      return { c, l: misch(.42, .95, weich(.38, .62, y)), b: .22, wirr: .3 };
    }
    let c = M(K.ruecken, K.seite, weich(.85, -.1, v) * .85 + (d - .5) * .35);
    /* Hüfte und Kruppe grau überhaucht: helle und dunkle Haarspitzen */
    const grau = teil === "rumpf" ? weich(.75, .1, u) * weich(-.6, .3, v) : 0; c = M(c, K.grau, grau * (.18 + .32 * r));
    c = M(c, K.bauch, weich(-.40, -.85, v + (r2 - .5) * .2));
    if (teil === "hals") { const vor = p.n[0] * .78 - p.n[1] * .62 + (r - .5) * .2, k = weich(.34, .66, vor); c = M(c, K.weiss, k); return { c, l: 1.15, b: .15, heb: .2, wirr: .35, spitze: k < .4 ? K.hell : null, anteil: .25 }; }
    c = M(c, K.weiss, weich(.62, .82, u) * weich(.34, .66, p.n[0] * .78 - p.n[1] * .62 + (r - .5) * .2));
    return { c, spitze: grau > .15 ? "#cfc0a9" : K.hell, anteil: .16 + .16 * grau, b: .15, wirr: .35, heb: .16 };
  };
  const SOMMER = { h: 40, kopf: "#c0713a", kopf2: "#a95c2b", stirn: "#c08a58", wange: "#cf8a4c", keil: "#5a3320", ruecken: "#9a4b20", seite: "#b9703a", grau: "#a3917c", bauch: "#cdc2b0", weiss: "#f1ede6", hell: "#cf9a62", lunte: "#ad6a38", lunte2: "#85532f", lauf: "#8f4a22", schwarz: "#241a16" };
  const WINTER = { ...SOMMER, kopf: "#c9783a", ruecken: "#b45b22", seite: "#cd8743", grau: "#b0a08c", weiss: "#f6f3ee", hell: "#dcaa70", lunte: "#b8733b" };
  const JUNG = { h: 19, kopf: "#9a7a5c", kopf2: "#84664e", stirn: "#ad8052", wange: "#b08a62", keil: "#4c382c", ruecken: "#6c594b", seite: "#8a735b", grau: "#8b7e72", bauch: "#b3a592", weiss: "#e2dbcf", hell: "#ad977a", lunte: "#7a6250", lunte2: "#5b493c", lauf: "#5e4836", schwarz: "#2c2320" };

  const ohr = (ort, l, b, hinten, farbe) => ({ ort, laenge: l, breite: b, winkel: 8, aus: 24, dreh: 42, bauch: .62, rund: 1.05, tief: .5, haare: 260, haar: l * .10,
    farbe: (t, x, inn, w) => inn
      ? M(M(M("#f3e6cd", "#cdb08a", w * .6), "#7d6350", weich(.75, .1, x) * weich(.05, .35, t) * weich(.98, .6, t) * .75), farbe, weich(.8, 1, x) * .8 + weich(.8, 1, t) * .5)
      : t > .93 || x > .9 && t > .5 ? "#2a1c14" : M(M(farbe, "#7a3c1a", w), hinten, weich(.22, .5, t)) });

  /* Haltungen; s = Größe gegen den erwachsenen Fuchs (verschiebt y und die Füße mit) */
  const haltungen = (s) => {
    const F_ = (x, y = 0, mehr) => ({ x: x * s, y: y * s, ...mehr });
    const sitzH = { frei: [66, -30, 70, 27] };
    return {
      ruhe: { vr: F_(-3.5), hr: F_(5), hl: F_(-1.5), schwanz: [0, 4, 4, 4] },
      gucken: { gier: -68, hals: [3, 3], ohr: [-4, 2], schwanz: [0, 4, 4, 4] },
      lauschen: { y: -1.5 * s, nick: -4, hals: [-20, -10], kopf: -8, schief: 14, gier: -8, ohr: [-24, -6], schwanz: [4, 6, 4, 2], vl: F_(1), vr: F_(-3), hr: F_(4), hl: F_(-2) },
      sitzen: { y: (s < 1 ? -21.6 : -22.1) * s, nick: s < 1 ? 49 : 55, lende: 2, brust: -5, hals: [-20, -20], kopf: -15, vl: F_(-6), vr: F_(-9), hl: sitzH, hr: { frei: [62, -26, 70, 27] }, schwanz: [-72, -24, -6, -2], schwanzGier: 14 },
      schnueffeln: { y: -2 * s, nick: -7, brust: -7, hals: [-50, -20], kopf: 30, ohr: [10, 2], vl: F_(5), vr: F_(-4), hr: F_(5), hl: F_(-2), schwanz: [8, 6, 2, 0] },
      liegen: { y: -21 * s, nick: 1, hals: [8, 4], kopf: -6, gier: -18, vl: { frei: [-26, 82, 68, 31] }, vr: { frei: [-32, 88, 68, 31] }, hl: { frei: [58, -34, 70, 27] }, hr: { frei: [52, -30, 70, 27] }, schwanz: [-40, -2, 8, 12], schwanzGier: 40 },
      /* Mäusesprung */
      maus1: { y: -9 * s, nick: -5, lende: -3, hals: [-26, -6], kopf: 4, ohr: [-24, -6], vl: F_(3), vr: F_(0), hr: F_(3), hl: F_(-2), schwanz: [-6, -6, -4, -4] },
      maus2: { y: -1 * s, nick: 40, lende: -3, brust: -4, hals: [-18, -14], kopf: -26, ohr: [-16, -4], vl: { frei: [-4, 46, -40, -58] }, vr: { frei: [-14, 36, -46, -62] }, hl: F_(-6, 0, { mf: -30, hu: -38 }), hr: F_(-3, 0, { mf: -30, hu: -38 }), schwanz: [-30, -8, -4, -2] },
      maus3: { y: 13 * s, nick: -36, lende: -6, brust: -8, hals: [-6, -8], kopf: -22, ohr: [-14, -4], vl: { frei: [50, 36, 20, -18] }, vr: { frei: [40, 26, 10, -26] }, hl: { frei: [-52, -40, -52, -70] }, hr: { frei: [-40, -28, -40, -60] }, schwanz: [-4, 8, 10, 8] },
      maus4: { y: -4 * s, nick: -17, lende: -3, brust: -5, hals: [-30, -14], kopf: 25, ohr: [-20, -6], vl: { frei: [-22, 52, 66, 32] }, vr: { frei: [-30, 44, 60, 30] }, hr: F_(1), hl: F_(-3), schwanz: [-18, -6, 0, 2] },
    };
  };
  const WEGE = { gucken: ["ruhe", 6], lauschen: ["ruhe", 5], sitzen: ["ruhe", 9], schnueffeln: ["ruhe", 8], liegen: ["ruhe", 9], maus1: ["lauschen", 4], maus2: ["maus1", 4], maus3: ["maus2", 7], maus4: ["maus3", 5] };
  const gaenge = (s) => ({
    schritt: { schritt: 25 * s, hub: 5.5 * s, basis: { schwanz: [-2, 4, 4, 4] } },
    trab: { schritt: 38 * s, hub: 8 * s, basis: { schwanz: [-12, -2, 2, 2] } },
    galopp: { schritt: 56 * s, hub: 14 * s, biegen: 13, basis: { schwanz: [-24, -6, -2, 0], ohr: [14, 6], hals: [-8, -4], kopf: 6 } },
  });

  /* Der Kopf sitzt auf einem eigenen Maß, so lässt er sich als Ganzes verschieben */
  const ko = (x, y, ...r) => [x - 3, y + 2.6, ...r];
  const FUCHS = {
    name: "Rotfuchs", latein: "Vulpes vulpes", laenge: 70, hoehe: 40, weich: 2.8, kopfWeich: 1.3, kopfMass: 4.6,
    gelenke: { becken: [-13, 32.4], lende: [-4, 32.6], brust: [5, 32.4], hals: [[12.4, 33.8], [16.6, 39]], kopf: ko(23.5, 42.8), kiefer: ko(28, 40.8) },
    rumpf: [[-18.6, 32.6, 3.8, .9], [-13, 32, 6.7, .84], [-4, 32, 6.2, .86], [5, 31.2, 7.3, .82], [11.5, 30.8, 7.9, .76], [15.6, 32, 6.0, .80]],
    hals: [[11, 32.6, 7.4, .82], [15.6, 37, 6.2, .90], [18.9, 41.6, 5.3, .98], [21.8, 45.2, 4.4, 1.04]],
    kopf: [ko(24.6, 43.8, 3.9, 1.14), ko(28, 44.1, 3.8, 1.18), ko(31.2, 43.3, 3.0, 1.06), ko(34.2, 41.9, 2.0, .92), ko(37.6, 41.0, 1.45, .92), ko(40.6, 40.5, 1.05, 1)],
    kiefer: [ko(27.5, 41, 2.3, 1.1), ko(32.3, 39.8, 1.25, 1), ko(36.3, 39.3, .9, .98), ko(39.5, 39.3, .55, 1.1)],
    vorn: { p: [[12.4, 29.5, 3.2, 4.6, .62], [10.2, 21, 3.7, 2.35, .75], [12, 10, 3.3, 1.28, .95], [12.7, 3, 3.3, 1.08], [14.6, 1.3, 3.3, 1.15, 1.15]], pfote: { lang: 4.6, breit: 3.7, hoch: 1.9, kralle: .9 } },
    hinten: { p: [[-13.4, 30, 3.4, 6, .62], [-8.2, 21.4, 4, 3.6, .68], [-20.8, 12, 3.5, 1.3, .8], [-19, 3.2, 3.4, 1.02], [-16.9, 1.3, 3.4, 1.1, 1.1]], pfote: { lang: 4.4, breit: 3.4, hoch: 1.8, kralle: .8 } },
    schwanz: { p: [[-18, 33.4, 2.5], [-24.5, 28.6, 4.3], [-32, 21.6, 5.9], [-40, 15, 5.8], [-48.6, 10, 2]] },
    plus: [["kopf", ...ko(26.4, 41.6, 3.9), 3.0, 3.0, 2.5, 1.6], ["kopf", ...ko(31, 44.7, 1.9), 1.7, .8, 1.1, 1], ["kopf", ...ko(38.3, 40.4, .6), 2, 1.0, .9, .6], ["vl1", 10.6, 21.4, 3.5, 1.9, 4.2, 1.5, 1.3], ["hl0", -12.6, 25.4, 3.8, 4.6, 6.2, 2.8, 2.4], ["hl2", -21.8, 11.8, 3.5, .9, 1.4, .7, .5]],
    maul: { p: [ko(37.8, 39.95, 0), ko(37.8, 39.8, 40), ko(37.6, 39.75, 90), ko(35.4, 39.75, 90), ko(33.4, 40.1, 90)], r: .1, dick: u => 1 - .5 * u, farbe: "#241814" },
    haar: { laenge: 2.1, dichte: 1.1, teile: { kopf: .55, kiefer: .45, vorn: .55, hinten: .65, hals: 1.25, schwanz: 2.3 } },
    ohr: ohr(ko(25.6, 46.6, 3.5), 9.8, 7.4, "#2a1c15", "#a9561f"),
    auge: { ort: ko(32.5, 44.2), r: .98, vor: .08, vorn: .42, farbe: "#a96c22", ring: "#1c110c", pupille: .8, hoch: .72, schraeg: 13, schlitz: true },
    nase: { ort: ko(41.1, 40.8), r: [1.0, .95, 1.15], winkel: -10 },
    /* Backenbart: Die langen Wangenhaare stehen nach hinten außen ab */
    strich: (p) => { const b = oval(23, 43.6, 3.6, 3.4, p.x, p.y, .8); return [-.2 * b, -.35 * b, .75 * b]; },
    farbe: farbeFuchs(SOMMER), haltungen: haltungen(1), wege: WEGE, gang: gaenge(1),
    zusatz: (t) => barthaare(t, ...ko(38.1, 40.6), 1.2, 5.5, "#2c211b"),
  };
  /* ein paar Schnurrhaare an der Schnauze */
  function barthaare(tier, x, y, z, l, farbe) {
    for (const s of [1, -1]) for (let i = 0; i < 4; i++) {
      const x0 = x - i * l * .16, y0 = y - (i % 2) * l * .08;
      tier.rohr([[x0, y0, z, l * .0045], [x0 - l * .2, y0 - l * .08 - i * l * .03, z + l * .45, l * .004], [x0 - l * .55, y0 - l * .25 - i * l * .05, z + l * .7, l * .002]], [["kopf", 1]], () => F(farbe), 5, .1, s, 4);
    }
  }
  tier("fuchs", FUCHS);

  const dicker = (kette, f) => kette.map((p, i) => { const q = [...p]; q[2] *= f; return q; });
  tier("fuchs-winter", { ...FUCHS, rumpf: dicker(FUCHS.rumpf, 1.1), hals: dicker(FUCHS.hals, 1.1), schwanz: { p: dicker(FUCHS.schwanz.p, 1.22) }, farbe: farbeFuchs(WINTER),
    haar: { laenge: 3, dichte: 1.15, teile: { kopf: .55, kiefer: .4, vorn: .45, hinten: .55, hals: 1.3, schwanz: 2.3 } } });

  tier("fuchs-jung", {
    name: "Fuchswelpe", latein: "Vulpes vulpes", laenge: 35, hoehe: 19, weich: 1.7, kopfWeich: .9, kopfMass: 3.2,
    gelenke: { becken: [-6.5, 14.5], lende: [-2, 14.5], brust: [2.5, 14.3], hals: [[5.8, 15], [8, 17.5]], kopf: [10.2, 20], kiefer: [13, 18.8] },
    rumpf: [[-9.2, 14.6, 2.4, .9], [-6.5, 14.3, 4.5, .84], [-2, 14, 4.4, .84], [2.5, 14, 4.6, .82], [6, 14.2, 4.5, .8], [8, 14.6, 3, .8]],
    hals: [[5.5, 14.5, 4.2, .82], [8, 16.8, 3.6, .9], [10, 19, 3.2, .95], [11.5, 20.5, 2.8, .95]],
    kopf: [[11, 20.8, 3.2, 1], [13.2, 21.2, 3.35, 1.06], [15.6, 20, 2.15, 1], [17.6, 18.8, 1.25, .95], [19.6, 18.2, .75, .9]],
    kiefer: [[13, 18.3, 1.8, .95], [16, 17.8, 1.05, .9], [18.6, 17.6, .5, .9]],
    vorn: { p: [[6, 13.5, 2, 2.4, .65], [5, 9.3, 2.2, 1.4, .8], [6, 5, 2, .95], [6.9, 1.8, 2, .85], [7.8, .95, 2, .9, 1.1]], pfote: { lang: 2.9, breit: 2.4, hoch: 1.4, kralle: .4 } },
    hinten: { p: [[-6.5, 13.8, 2, 3.2, .65], [-4, 9.5, 2.3, 2, .7], [-9.4, 5.4, 2, 1.05, .8], [-8.3, 1.8, 2, .85], [-7.4, .95, 2, .9, 1.1]], pfote: { lang: 2.9, breit: 2.3, hoch: 1.3, kralle: .4 } },
    schwanz: { p: [[-9, 15, 1.5], [-12, 13.6, 1.9], [-15.5, 11.8, 2.2], [-18.8, 10.3, 1.8], [-21.2, 9.5, .6]] },
    plus: [["kopf", 12, 19, 1.9, 2.3, 1.8, 1.6, 1], ["kopf", 14.6, 21.4, 1.2, 1.4, 1, 1, .8], ["hl0", -6, 11.5, 2, 2.4, 3.2, 1.6, 1.4]],
    haar: { laenge: 1.25, dichte: 1.05, teile: { kopf: .65, kiefer: .5, vorn: .6, hinten: .7, hals: 1.1, schwanz: 1.5 } }, streu: .2,
    ohr: ohr([11.6, 23.3, 2.2], 4.6, 3.5, "#35261d", "#80583a"),
    auge: { ort: [15.5, 20.7], r: .78, vorn: .45, farbe: "#2b2018", ring: "#1a120e", pupille: .7, hoch: .92, schraeg: 10 },
    maul: { p: [[17.6, 17.75, 0], [17.6, 17.65, 40], [17.4, 17.6, 90], [16, 17.55, 90], [14.6, 17.8, 90]], r: .055, farbe: "#2a1e18" },
    nase: { ort: [20, 18.2], r: [.65, .7, .72], winkel: -12 },
    farbe: farbeFuchs(JUNG), haltungen: haltungen(.45), wege: WEGE, gang: gaenge(.5),
    zusatz: (t) => barthaare(t, 18, 18.1, .9, 2.2, "#4a3c30"),
  });
}
