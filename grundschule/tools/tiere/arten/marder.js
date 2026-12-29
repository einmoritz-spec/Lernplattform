/* Baummarder. Länge etwa 48 cm ohne Schwanz, Schwanz etwa 24 cm. Dunkelbraun, gelblicher runder Kehlfleck, helle Ohrränder, buschiger Schwanz, lang gestreckt.
   Haltungen: gucken, schnueffeln, sichern (aufrecht auf den Hinterläufen). Gangart sprung (Marder-Sprunggalopp mit gewölbtem Rücken). */
{
  const farbeMarder = (p) => {
    const { x, y, z, teil, u, v, kx, ky, kz, w, r, r2 } = p, d = r * .5 + w * .5;
    const braun = M("#4a3122", "#5e402b", d);
    /* Kehlfleck: vom Unterkiefer bis zwischen die Vorderläufe, unten rund */
    const fleck = () => Math.min(1, flaeche([[23.2, 16.6], [19.5, 17.6], [16.4, 17.8], [12.8, 15], [10.6, 11.6], [10.8, 8.8], [13.2, 7.6], [16.6, 9.2], [19.4, 12.6], [21.4, 15.4]], x + (r2 - .5) * 1.1, y + (r - .5) * 1.1, .5));
    const gelb = (c, k) => M(c, M("#e0a63e", "#f2d488", weich(9, 17, y) * .8 + (w - .5) * .5), k);
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#76573c", "#63462f", d);
      c = M(c, "#8d6f50", weich(.2, 1, ky) * .4);
      c = M(c, "#3d2a1d", oval(1.55, -.05, .75, .5, kx, ky, .8) * .7);
      c = M(c, "#4a3426", weich(2.1, 2.7, kx) * .7);
      c = M(c, "#b89a75", weich(-.55, -.95, ky + (r2 - .5) * .25) * (kx < 2.4 ? .75 : .3));
      return { c: gelb(c, fleck() * weich(-.3, -.7, ky)), l: kx > 1.8 ? .5 : .75 };
    }
    if (teil === "schwanz") return { c: M("#3c281b", "#54382a", d), l: 1.2, heb: .3 };
    if (teil === "vorn" || teil === "hinten") {
      let c = M(braun, "#2b1c13", weich(.2, .6, u));
      if (teil === "vorn" && z < 3 && u < .4) c = gelb(c, fleck());
      return { c, l: u > .4 ? .55 : .95, b: .2 };
    }
    let c = M(braun, "#38251a", weich(.4, .95, v) * .6 + (r2 - .5) * .35);
    c = M(c, "#7a5a3c", weich(-.35, -.75, v) * (teil === "rumpf" ? .65 : .3));
    const k = teil === "schwanz" ? 0 : fleck() * weich(.55, .2, v);
    return { c: gelb(c, k), l: k > .5 ? 1.05 : 1, spitze: k < .3 && w > .93 ? "#7c5d40" : k < .3 && w < .2 ? "#261810" : null };
  };

  const ohr = { ort: [17.3, 22.2, 2.15], laenge: 4.3, breite: 4, winkel: 6, aus: 24, dreh: 52, bauch: .8, rund: .52, tief: .5, haare: 240, haar: .55,
    farbe: (t, x, inn, w) => {
      const rand = Math.max(weich(.6, .85, x), weich(.78, .95, t));
      return inn ? M(M("#8d6d52", "#4c3425", weich(.6, .2, t)), "#d5bf98", rand) : M(M("#54392a", "#432d20", w), "#c9b08a", rand * .85);
    } };

  /* Buschiger Schwanz: lange Haare rund um die Schwanzwirbel, schräg zur Spitze */
  function busch(tier, zahl, laenge) {
    const P = tier.a.schwanz.p, n = P.length - 1, g = wuerfel(7);
    for (let i = 0; i < zahl; i++) {
      const s = g() ** .9, j = Math.min(n - 1, Math.floor(s * n)), f = s * n - j, A = P[j], C = P[j + 1];
      const t = V.norm([C[0] - A[0], C[1] - A[1], 0]), a = [-t[1], t[0], 0], phi = g() * 2 * Math.PI, aus = V.norm(V.add(V.mul(a, Math.cos(phi)), [0, 0, Math.sin(phi)]));
      const kern = misch(A[2], C[2], f), p0 = V.add([misch(A[0], C[0], f), misch(A[1], C[1], f), 0], V.mul(aus, kern * .55));
      const spitz = weich(.86, 1, s), d = V.norm(V.add(V.mul(t, .8 + .4 * spitz), V.mul(aus, .6 - .4 * spitz)));
      const l = laenge * (.65 + .6 * g()) * (.55 + .45 * weich(0, .22, s)), br = l * .06, qu = V.cross(aus, d);
      const nb = f > .5 && j < n - 1 ? j + 1 : f <= .5 && j > 0 ? j - 1 : j, w = 1 - Math.abs(f - .5) * (nb === j ? 0 : 1);
      const bind = nb === j ? [["schwanz" + j, 1]] : [["schwanz" + j, w], ["schwanz" + nb, 1 - w]];
      const c1 = F(M("#38251a", "#553a29", g())), c2 = F(g() > .7 ? "#765640" : "#35231a"), h = 1 + (g() - .5) * .25;
      tier.feder(l, br, 3, 2, (u, y) => ({ p: V.add(p0, V.add(V.mul(d, l * u), V.add(V.mul(qu, y * br * (1 - .8 * u * u)), [0, -.06 * l * u * u, 0]))), n: V.norm(V.add(aus, V.mul(qu, y * .25))) }),
        u => V.mul(V.mix(c1, c2, weich(.35, .85, u)), h * (.85 + .25 * u)), { glanz: .12, saat: g() }, bind, 1);
    }
  }
  /* Schnurrhaare und Zehen */
  function beiwerk(tier) {
    for (const s of [1, -1]) {
      for (let i = 0; i < 5; i++) {
        const x0 = 24.4 - i * .35, y0 = 17.3 - (i % 3) * .32;
        tier.rohr([[x0, y0, 1, .035], [x0 - .9, y0 - .1 + (i - 2) * .4, 3, .025], [x0 - 2.8, y0 - .7 + (i - 2) * .8, 4.4, .006]], [["kopf", 1]], () => F(i % 2 ? "#c9b592" : "#241a12"), 5, .1, s, 4);
      }
      for (const [bn, k] of [["vorn", "v"], ["hinten", "h"]]) {
        const e = tier.a[bn].p[4], b = [[k + (s > 0 ? "l" : "r") + 3, 1]], z = e[2];
        for (let i = -1.5; i <= 1.5; i++) tier.rohr([[e[0] - .4, e[1] + .1, z + i * .4, .42], [e[0] + .55, e[1] - .08, z + i * .55, .3], [e[0] + 1.15, e[1] - .55, z + i * .62, .06]], b, () => F("#2a1b12"), 5, .1, s, 5);
      }
    }
  }

  const SPRUNGBASIS = { y: 1, schwanz: [-14, -6, 0, 4], ohr: [10, 4], hals: [-4, -4] };
  /* Flugbilder mit gestreckten Läufen; die Gangart allein zieht die kurzen Beine unter den Bauch. Wirkt in bilderliste (App und „alle“). */
  const FLUG1 = { nick: 10, y: 6, lende: -5, brust: -5, hals: [-12, -6], kopf: 0, ohr: [10, 4], vl: { frei: [34, 36, 24, 10] }, vr: { frei: [22, 24, 12, 0] }, hl: { frei: [-52, -20, -98, -128] }, hr: { frei: [-42, -14, -90, -120] }, schwanz: [-24, -8, 0, 6] };
  const FLUG2 = { nick: -9, y: 6, lende: -4, brust: -6, hals: [2, 0], kopf: 2, ohr: [14, 4], vl: { frei: [50, 42, 28, 14] }, vr: { frei: [38, 30, 18, 4] }, hl: { frei: [-30, -10, -68, -100] }, hr: { frei: [-20, -4, -60, -92] }, schwanz: [-6, -2, 2, 6] };
  const flug = (L, tier) => {
    const bild = n => L.find(q => q.id === "sprung" + n), alt = n => bild(n).haltung, setz = (n, h) => { bild(n).haltung = h; };
    const b2 = alt(2), b6 = alt(6); setz(2, mische(tier, b2, FLUG1, .45)); setz(3, FLUG1); setz(4, FLUG2); setz(5, mische(tier, FLUG2, b6, .55));
    return L;
  };

  const MARDER = {
    name: "Baummarder", latein: "Martes martes", laenge: 48, hoehe: 18, weich: 2.2, kopfWeich: .9, kopfMass: 3.1,
    gelenke: { becken: [-10.5, 13], lende: [-3.5, 14], brust: [4, 13.4], hals: [[9.5, 14.2], [13, 17]], kopf: [16.5, 19.8], kiefer: [18, 18] },
    rumpf: [[-16.5, 13, 3, .9], [-11.5, 12.8, 5.8, .8], [-3.5, 14, 5.1, .78], [4.5, 13, 5.1, .76], [9, 13, 4.1, .8]],
    hals: [[7.5, 13.2, 4.6, .78], [11.5, 15.6, 3.8, .84], [14.3, 17.8, 3.2, .94], [16.6, 19.6, 2.9, 1]],
    kopf: [[16.5, 19.8, 3.1, 1.05], [19.1, 20.2, 3.05, 1.05], [21.6, 19.1, 2.05, .9], [23.6, 18.2, 1.3, .84], [25.1, 17.6, .72, .9]],
    kiefer: [[18, 17.7, 1.75, .95], [21.2, 17.1, 1.1, .85], [24, 16.8, .52, .9]],
    vorn: { p: [[8, 11.6, 2.3, 2.9, .65], [5.7, 7.9, 2.8, 1.65, .8], [7.9, 3.7, 2.7, 1.1], [9, 1.45, 2.7, .95], [11, .95, 2.7, .92, 1.2]], grenze: 75 },
    hinten: { p: [[-10.5, 11.8, 2.5, 4.3, .65], [-6, 8, 3.4, 2.6, .7], [-13, 4.2, 3, 1.35, .75], [-10.3, 1.45, 3, 1], [-7.4, .95, 3, .92, 1.2]], grenze: 75 },
    schwanz: { p: [[-16, 13.6, 2], [-21.5, 12.2, 2.3], [-27.5, 10.4, 2.6], [-33.5, 9.2, 2.3], [-39, 9, .8]] },
    plus: [["kopf", 18.6, 18.6, 1.9, 2.2, 1.8, 1.3, 1], ["hl0", -10.5, 10.6, 3, 4, 4.4, 2.2, 1.8], ["vl1", 6.6, 8, 2.6, 1.4, 2.4, 1.1, .8]],
    haar: { laenge: 1.6, dichte: 1.15, teile: { kopf: .5, kiefer: .45, vorn: .6, hinten: .7, hals: 1, schwanz: 1.7 } }, streu: .16,
    ohr,
    auge: { ort: [20.7, 20.5], r: .66, vor: -.18, farbe: "#2a170a", ring: "#140c07", pupille: .65, hoch: .85, schraeg: 14 },
    nase: { ort: [25.5, 17.6], r: [.55, .62, .72], winkel: -18, farbe: "#2b1b14", glanz: .5 },
    farbe: farbeMarder,
    zusatz: (t) => { beiwerk(t); busch(t, 2300, 4.9); },
    haltungen: {
      ruhe: { lende: 6, brust: -8, hals: [2, 0], vr: { x: -1.6 }, hr: { x: 2.4 }, hl: { x: -.8 } },
      gucken: { lende: 6, brust: -8, gier: -62, hals: [7, 5], ohr: [-6, 2], vr: { x: -1.6 }, hr: { x: 2.4 } },
      schnueffeln: { y: -.8, nick: -7, brust: -9, hals: [-44, -16], kopf: 52, ohr: [8, 2], vl: { x: 2 }, vr: { x: -1.5 }, hr: { x: 2 }, schwanz: [-10, -4, 0, 2] },
      sichern: { y: -3.8, nick: 58, lende: 5, brust: 2, hals: [-18, -20], kopf: -24, ohr: [-10, 2], vl: { frei: [36, 52, 24, -24] }, vr: { frei: [24, 42, 14, -34] }, hl: { frei: [-10, -20, 30, 8] }, hr: { frei: [-4, -16, 30, 8] }, schwanz: [-69, -10, -5, -2] },
    },
    wege: { gucken: ["ruhe", 5], schnueffeln: ["ruhe", 6], sichern: ["ruhe", 8] },
    gang: { sprung: { schritt: 19, hub: 6, biegen: 19, wippe: 2.2, beuge: .7, basis: SPRUNGBASIS } },
    portraet: { haltung: "ruhe", gier: 0 }, bilder: flug,
  };
  tier("marder", MARDER);
}
