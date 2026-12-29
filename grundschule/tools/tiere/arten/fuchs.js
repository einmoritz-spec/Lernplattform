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
      let c = M(K.kopf, K.kopf2, d);
      /* Stirn und Nasenrücken rostrot, zum Scheitel hin etwas heller */
      c = M(c, K.stirn, weich(.2, 1, ky) * .35 * r2);
      /* weiße Oberlippe, Wangen und Kehle: unterhalb der Linie von der Nasenspitze unter dem Auge zum Halsansatz */
      const lippe = kx > 2.45 ? -.78 - (kx - 2.45) * .12 : kx > 1.2 ? -.55 - (kx - 1.2) * .18 : -.3 - kx * .2;
      const weiss = weich(lippe + .22, lippe - .18, ky + (r2 - .5) * .3);
      c = M(c, K.weiss, weiss * (kx > -.3 ? 1 : .5));
      /* dunkler Tränenstreif vom Auge zur Schnauze */
      if (kx > 1.2 && kx < 2.7) c = M(c, "#4a2a18", linie([[1.45, .1], [2.0, -.42], [2.6, -.72]], kx, ky, .2) * .55);
      c = M(c, "#5c3820", oval(1.35, .22, .42, .3, kx, ky, .6) * .35);
      if (kx > 3.0 && ky > -.95) c = M(c, "#5a3a28", weich(3.0, 3.4, kx) * .4);
      return { c, l: kx > 1.6 ? .5 : weiss > .5 ? 1 : .8, wirr: .35 };
    }
    if (teil === "schwanz") {
      let c = M(K.lunte, K.lunte2, weich(.3, .8, r * .6 + w * .4));
      c = M(c, K.bauch, weich(.1, -.6, v) * weich(.7, .3, u) * .5);
      const spitze = weich(.79, .85, u + (w - .5) * .07);
      if (spitze > .5) return { c: M(K.weiss, "#cfc6b8", w * .5), l: 1, heb: .2 };
      const dunkel = weich(.55, .72, u) * weich(.82, .74, u) * .45 + weich(.0, -.8, v) * weich(.35, .65, u) * .3;
      c = M(c, "#35231a", dunkel);
      return { c, spitze: w > .62 ? "#2e1f17" : w < .2 ? K.hell : null, l: 1, b: .15, heb: .24, wirr: .5 };
    }
    if (teil === "vorn" || teil === "hinten") {
      const vorn = teil === "vorn";
      let c = M(K.seite, K.ruecken, d * .6);
      if (vorn) {
        c = M(c, K.lauf, weich(.3, .52, u));
        c = M(c, K.schwarz, weich(.44, .62, u + (r2 - .5) * .14));
      } else {
        c = M(c, K.lauf, weich(.4, .65, u));
        c = M(c, K.schwarz, weich(.72, .9, u + (r2 - .5) * .14));
        if (z < 4 && u < .65) c = M(c, K.bauch, .75);
      }
      return { c, l: u > .35 ? .55 : .95, b: u > .35 ? .28 : .2 };
    }
    let c = M(K.ruecken, K.seite, weich(.85, .05, v) + (d - .5) * .5);
    /* grau überhauchte Hüfte und Kruppe */
    if (teil === "rumpf") c = M(c, K.grau, weich(.42, .12, u) * weich(.85, .2, v) * weich(-.6, -.1, v) * (.25 + .5 * r));
    c = M(c, K.bauch, weich(-.45, -.85, v + (r2 - .5) * .25));
    if (teil === "hals") {
      const k = weich(.14, -.26, v + (r - .5) * .35);
      c = M(c, K.weiss, k);
      return { c, l: k > .5 ? 1.15 : 1, spitze: k < .5 && w > .7 ? K.hell : null };
    }
    if (u > .8) c = M(c, K.weiss, weich(.8, .9, u) * weich(.05, -.5, v + (r - .5) * .3));
    return { c, spitze: w > .9 ? K.hell : w < .14 ? "#5a2e16" : null, b: .17 };
  };
  const SOMMER = { kopf: "#a35c2c", kopf2: "#924d24", stirn: "#b5804a", ruecken: "#89461f", seite: "#a86631", grau: "#9d8b72", bauch: "#c4b7a2", weiss: "#e6e1d7", hell: "#b98a58", lunte: "#91501f", lunte2: "#6e3d20", lauf: "#7e3f1c", schwarz: "#221915" };
  const WINTER = { ...SOMMER, kopf: "#a96229", ruecken: "#944a1e", seite: "#b36d30", grau: "#a89880", weiss: "#efebe3", hell: "#c99c66", lunte: "#985220" };
  const JUNG = { kopf: "#8a6a50", kopf2: "#745744", stirn: "#a06c40", ruecken: "#5f4c40", seite: "#79644f", grau: "#7d7064", bauch: "#a99a86", weiss: "#d8d0c2", hell: "#958069", lunte: "#6a5444", lunte2: "#4f3e33", lauf: "#54402f", schwarz: "#2a211c" };

  const ohr = (ort, l, b, hinten, farbe) => ({ ort, laenge: l, breite: b, winkel: 8, aus: 24, dreh: 42, bauch: .62, rund: 1.05, tief: .5, haare: 260, haar: l * .14,
    farbe: (t, x, inn, w) => inn
      ? M(M("#f0ddba", "#b9925f", w * .6), farbe, weich(.8, 1, x) * .8 + weich(.8, 1, t) * .5)
      : t > .93 || x > .9 && t > .5 ? "#2a1c14" : M(M(farbe, "#7a3c1a", w), hinten, weich(.22, .5, t)) });

  /* Haltungen; s = Größe gegen den erwachsenen Fuchs (verschiebt y und die Füße mit) */
  const haltungen = (s) => {
    const F_ = (x, y = 0, mehr) => ({ x: x * s, y: y * s, ...mehr });
    const sitzH = { frei: [66, -30, 70, 27] };
    return {
      ruhe: { vr: F_(-3.5), hr: F_(5), hl: F_(-1.5), schwanz: [0, 4, 4, 4] },
      gucken: { gier: -68, hals: [3, 3], ohr: [-4, 2], schwanz: [0, 4, 4, 4] },
      lauschen: { y: -1.5 * s, nick: -4, hals: [-20, -10], kopf: -8, schief: 14, gier: -8, ohr: [-24, -6], schwanz: [4, 6, 4, 2], vl: F_(1), vr: F_(-3), hr: F_(4), hl: F_(-2) },
      sitzen: { y: -21.8 * s, nick: 52, lende: 2, brust: -5, hals: [-20, -18], kopf: -12, vl: F_(-10), vr: F_(-12.5), hl: sitzH, hr: { frei: [62, -26, 70, 27] }, schwanz: [-72, -24, -6, -2], schwanzGier: 14 },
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

  const FUCHS = {
    name: "Rotfuchs", latein: "Vulpes vulpes", laenge: 70, hoehe: 40, weich: 2.8, kopfWeich: 1.3, kopfMass: 4.6,
    gelenke: { becken: [-13, 32], lende: [-4, 32], brust: [5, 31.5], hals: [[13, 33], [19, 39]], kopf: [24.5, 44], kiefer: [28, 42] },
    rumpf: [[-18.5, 32.5, 4, .85], [-13, 31.3, 7.8, .76], [-4, 30.8, 7.7, .74], [5, 30.4, 8.6, .72], [12, 30, 9, .68], [17, 30.5, 6.4, .68]],
    hals: [[12, 31.5, 8, .68], [18.5, 37, 6.2, .76], [22.5, 42, 5, .84], [25.5, 45, 4.2, .9]],
    kopf: [[25.5, 45, 4.4, .96], [29, 45.8, 4.5, 1], [32.6, 44.2, 3.1, .82], [37, 42.4, 1.95, .76], [42, 41, 1.05, .82]],
    kiefer: [[28.5, 41.7, 2.5, .9], [34.5, 40.7, 1.35, .8], [40.6, 39.8, .65, .9]],
    vorn: { p: [[13, 29, 3.4, 4.6, .6], [10.8, 20.5, 4, 2.4, .75], [12.4, 10, 3.6, 1.35, .95], [13.2, 3.2, 3.6, 1.15], [15.8, 1.3, 3.6, 1.3, 1.1]] },
    hinten: { p: [[-13.5, 30, 3.4, 6, .6], [-8.8, 21, 4.2, 3.6, .65], [-20.3, 11.3, 3.6, 1.6, .75], [-18.6, 3.2, 3.6, 1.15], [-16, 1.3, 3.6, 1.3, 1.1]] },
    schwanz: { p: [[-18, 33, 2.6], [-25, 29.5, 4.2], [-34, 24, 5.5], [-43.5, 18.5, 5], [-51.5, 14, 1.6]] },
    plus: [["kopf", 27.3, 42.6, 2.9, 3.6, 2.9, 2.2, 1.6], ["kopf", 31.6, 46, 2, 2, 1.4, 1.5, 1.2], ["vl1", 11.2, 21, 3.6, 1.9, 4, 1.5, 1.2], ["hl0", -13, 25, 3.8, 4.4, 6.2, 2.9, 2.4]],
    haar: { laenge: 2.1, dichte: 1.1, teile: { kopf: .55, kiefer: .45, vorn: .55, hinten: .65, hals: 1.25, schwanz: 2.3 } },
    ohr: ohr([27, 48.8, 2.9], 9.2, 6.4, "#2a1c15", "#a9561f"),
    auge: { ort: [32.3, 45.6], r: .95, vor: -.25, farbe: "#c8861d", ring: "#20130c", pupille: .42, hoch: .72, schraeg: 16, schlitz: true },
    nase: { ort: [42.7, 41], r: [1.05, 1.1, 1.05], winkel: -14 },
    farbe: farbeFuchs(SOMMER), haltungen: haltungen(1), wege: WEGE, gang: gaenge(1),
    zusatz: (t) => barthaare(t, 38.5, 40.8, 1.5, 4.5, "#3a2c22"),
  };
  /* ein paar Schnurrhaare an der Schnauze */
  function barthaare(tier, x, y, z, l, farbe) {
    for (const s of [1, -1]) for (let i = 0; i < 4; i++) {
      const x0 = x - i * l * .16, y0 = y - (i % 2) * l * .08;
      tier.rohr([[x0, y0, z, l * .009], [x0 - l * .2, y0 - l * .08 - i * l * .03, z + l * .45, l * .007], [x0 - l * .55, y0 - l * .25 - i * l * .05, z + l * .7, l * .002]], [["kopf", 1]], () => F(farbe), 5, .1, s, 4);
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
    kopf: [[11, 20.8, 3.2, 1], [13.2, 21.2, 3.35, 1.02], [15.6, 20, 2.25, .92], [17.6, 18.8, 1.35, .85], [19.6, 18.2, .75, .9]],
    kiefer: [[13, 18.3, 1.8, .95], [16, 17.8, 1.05, .9], [18.6, 17.6, .5, .9]],
    vorn: { p: [[6, 13.5, 2, 2.4, .65], [5, 9.3, 2.2, 1.4, .8], [6, 5, 2, .95], [6.9, 1.8, 2, .85], [8.3, .95, 2, .95, 1.1]] },
    hinten: { p: [[-6.5, 13.8, 2, 3.2, .65], [-4, 9.5, 2.3, 2, .7], [-9.4, 5.4, 2, 1.05, .8], [-8.3, 1.8, 2, .85], [-6.9, .95, 2, .95, 1.1]] },
    schwanz: { p: [[-9, 15, 1.5], [-12, 13.6, 1.9], [-15.5, 11.8, 2.2], [-18.8, 10.3, 1.8], [-21.2, 9.5, .6]] },
    plus: [["kopf", 12, 19, 1.9, 2.3, 1.8, 1.6, 1], ["kopf", 14.6, 21.4, 1.2, 1.4, 1, 1, .8], ["hl0", -6, 11.5, 2, 2.4, 3.2, 1.6, 1.4]],
    haar: { laenge: 1.25, dichte: 1.05, teile: { kopf: .65, kiefer: .5, vorn: .6, hinten: .7, hals: 1.1, schwanz: 1.5 } }, streu: .2,
    ohr: ohr([11.6, 23.3, 2.2], 4.6, 3.5, "#35261d", "#80583a"),
    auge: { ort: [15.4, 20.9], r: .7, vor: -.22, farbe: "#7d6a48", ring: "#1c130d", pupille: .5, hoch: .85, schraeg: 10, schlitz: true },
    nase: { ort: [20, 18.2], r: [.65, .7, .72], winkel: -12 },
    farbe: farbeFuchs(JUNG), haltungen: haltungen(.45), wege: WEGE, gang: gaenge(.5),
    zusatz: (t) => barthaare(t, 18, 18.1, .9, 2.2, "#4a3c30"),
  });
}
