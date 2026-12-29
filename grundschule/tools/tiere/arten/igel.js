/* Braunbrustigel, etwa 26 cm. Stacheln als einzelne spitze Bauteile (dunkel und hell gebändert, liegen nach hinten), braunes Gesicht mit spitzer Nase, brauner Bauchpelz, kurze Beine */
{
  const farbe = (p) => {
    const { x, y, z, teil, v, kx, ky, kz, w, r, r2 } = p, d = klemm(r * .6 + w * .4);
    if (teil === "kopf" || teil === "kiefer") {
      let c = M("#bfa588", "#a08569", d); c = M(c, "#dccab0", oval(.3, -.45, 1.0, .6, kx, ky, .6) * .7); c = M(c, "#4a372a", oval(.75, .1, .6, .28, kx, ky, .7) * .6); c = M(c, "#54402f", weich(1.2, 1.9, kx));
      return { c, l: kx > 1.1 ? .35 : .7 - .2 * kx, b: .13, wirr: .5, spitze: w > .7 && kx < 1 ? "#cdb99a" : null };
    }
    if (teil === "vorn" || teil === "hinten") return { c: M("#6a5341", "#4a382c", weich(3.5, 1, y) * .7), l: y < 2.6 ? .3 : .9, b: .12 };
    if (teil === "hals" && x > 10.6) return { c: M("#a78c6e", "#7d654e", d), l: 1, b: .1, wirr: .6 };
    let c = M("#7a6048", "#5d4735", d); c = M(c, "#94795c", weich(-.2, -.8, v) * .5);
    const oben = weich(4.6, 6.4, y); c = M(c, "#352a22", oben);   // unter den Stacheln dunkel
    return { c, l: oben > .5 ? .6 : y < 4 ? 1.35 : 1.1, b: .1, wirr: .8, spitze: oben < .5 && w > .55 ? "#b39b7c" : null };
  };
  /* Grenze des Stachelkleids: unterhalb davon nur Pelz. Über der Stirn beginnt es hinter x = 11,6 */
  const kante = (x) => x > 6 ? misch(4.6, 8, weich(6, 11, x)) : x < -8 ? misch(4.6, 3.6, weich(-8, -11, x)) : 4.6;
  const stacheln = (kugel) => (t) => {
    const g = wuerfel(31), HP = t.HP, HT = t.HT, liste = []; let su = 0;
    for (const [a, b, c] of HT) {
      const m = V.mul(V.add(V.add(HP[a], HP[b]), HP[c]), 1 / 3); if ((!kugel && (m[0] > 12.2 || m[1] < kante(m[0]) - .6)) || m[2] < -.01) continue;
      const bi = t.bindung(m); if (bi.teil === "vorn" || bi.teil === "hinten") { if (m[1] < 6.5) continue; }
      su += V.len(V.cross(V.sub(HP[b], HP[a]), V.sub(HP[c], HP[a]))) / 2; liste.push([su, a, b, c]);
    }
    const N = kugel ? 3000 : 2600;   // je Körperseite
    const orte = []; for (let i = 0; i < N; i++) { const z = (i + g()) / N * su; let lo = 0, hi = liste.length - 1; while (lo < hi) { const m = lo + hi >> 1; liste[m][0] < z ? lo = m + 1 : hi = m; } const [, a, b, c] = liste[lo]; let u = g(), v = g(); if (u + v > 1) { u = 1 - u; v = 1 - v; } orte.push(V.add(HP[a], V.add(V.mul(V.sub(HP[b], HP[a]), u), V.mul(V.sub(HP[c], HP[a]), v)))); }
    for (const zs of [1, -1]) for (const q of orte) {
      const p = [q[0], q[1], Math.max(.02, q[2]) * zs]; if (kugel ? p[1] < .9 || Math.hypot(p[0] - 5.2, p[1] - 2.2, p[2] * .9) < 2.4 + (g() - .5) : p[1] < kante(p[0]) + (g() - .5) * .9) continue;
      const n = t.normal(...p), bi = t.bindung(p);
      /* nach hinten, am Vorderkopf flacher, an der Flanke leicht nach unten; etwas gekreuzt */
      let r = [-1, p[1] > 7 ? .06 : -.28, p[2] * .02]; r = V.norm(V.sub(r, V.mul(n, V.dot(r, n))));
      const steil = kugel ? .75 + g() * .8 : .34 + g() * .5 + weich(7, 11.5, p[0]) * .35;
      if (kugel) r = V.norm(V.sub([-.6, -.5, p[2] * .08], V.mul(n, V.dot([-.6, -.5, p[2] * .08], n))));
      const d = V.norm(V.add(V.add(r, V.mul(n, steil)), [(g() - .5) * .55, (g() - .5) * .55, (g() - .5) * .55]));
      const l = (1.7 + g() * .8) * (kugel ? 1 : (1 - .3 * weich(7, 12, p[0])) * (1 - .2 * weich(6, 4, p[1]))), dick = .1 + g() * .025;
      const a1 = V.norm(V.cross(d, n)), a2 = V.cross(d, a1), ton = g(), dunkel = M("#2e231b", "#4b392a", g()), hell = ton > .86 ? F("#f2ecdd") : M("#cdb996", "#e8dcc2", g()), fuss = M("#7d6a53", "#a08b6e", g()), hellspitze = g() > .2;
      t.netz(5, 3, (u, w) => {
        const a = w * 2 * Math.PI, o = V.add(V.mul(a1, Math.cos(a)), V.mul(a2, Math.sin(a))), rad = dick * (u < .7 ? 1 : (1 - u) / .3 * .95 + .05);
        const c = u < .1 ? fuss : u < .3 ? fuss : u < .7 ? dunkel : hellspitze ? (u < .95 ? hell : V.mix(hell, dunkel, .5)) : dunkel;
        return { p: V.add(p, V.add(V.mul(d, l * u - .25), V.mul(o, rad))), n: V.norm(V.add(o, V.mul(n, .6))), c, m: { glanz: .25 } };
      }, bi.B, 5, zs < 0);
    }
  };
  const IGEL = {
    name: "Igel", latein: "Erinaceus europaeus", laenge: 26, hoehe: 13, weich: 2, kopfWeich: 1.1, kopfMass: 3,
    gelenke: { becken: [-6, 6], lende: [-2, 7], brust: [2.5, 7], hals: [[6, 6], [9, 5.8]], kopf: [11, 5.6], kiefer: [12, 4.4] },
    rumpf: [[-10.5, 5.6, 3.4, 1.1], [-7, 6.8, 5.6, 1.12], [-1, 7.4, 6.3, 1.12], [4, 7, 5.6, 1.08], [7.5, 6.2, 4, 1]],
    hals: [[5, 6.2, 4.4, 1], [8.5, 6, 3.7, .98], [11.2, 5.7, 3.1, .95]],
    kopf: [[11, 5.8, 3.1, .96], [13.4, 5, 2.1, .88], [15.6, 4.2, 1.05, .9], [17.2, 4, .62, .95]],
    kiefer: [[11.6, 4.1, 1.8, .9], [14, 3.6, 1.05, .85], [15.8, 3.45, .5, .9]],
    vorn: { p: [[5, 5.4, 2.4, 1.9, .8], [3.8, 3.5, 3.2, 1.25], [5.1, 1.9, 3.1, .85], [5.7, .8, 3.2, .65], [7.6, .48, 3.2, .48]], grenze: 40 },
    hinten: { p: [[-6, 5.4, 2.6, 2.6, .8], [-3.8, 3.8, 3.4, 1.5], [-7, 2, 3.2, .95], [-6, .8, 3.3, .68], [-3.8, .48, 3.3, .48]], grenze: 40 },
    plus: [["brust", 0, 7, 8.6, .001, .001, .001, .001]],
    haar: { laenge: 1.5, dichte: 1.2, teile: { kopf: .5, kiefer: .45, vorn: .5, hinten: .55, rumpf: 1.15, hals: .9 } },
    strich: p => p.teil === "rumpf" || p.teil === "hals" ? [-.2, -.6, 0] : [0, 0, 0],
    ohr: { ort: [10.4, 7.9, 2.5], laenge: 1.9, breite: 2.1, winkel: 20, aus: 48, dreh: 50, bauch: .62, rund: .6, haar: .35, haare: 160, tief: .4, farbe: (t, x, inn, w) => inn ? M("#8a6a55", "#4a352a", weich(.2, .7, x)) : M("#6e5440", "#97805f", w) },
    auge: { ort: [13, 6], r: .5, farbe: "#140c08", ring: "#0c0807", pupille: .7, vorn: .2 },
    nase: { ort: [17.75, 4.05], r: [.56, .62, .68], winkel: -12, farbe: "#17110f", glanz: .8 },
    farbe,
    zusatz: t => {
      stacheln(false)(t);
      /* Zur Kugel wechselt das Modell: erst zieht der Igel den Kopf ein, dann ist nur noch die Stachelkugel zu sehen (eigenes Modell, gleiche Stacheln) */
      const offen = t.bauen.bind(t); let ball = null;
      t.bauen = (h = {}) => {
        const k = h.kugel || 0; if (!k) return offen(h);
        if (k > .5) { ball ??= new Tier(BALL, t.dichte); const n = ball.bauen({}); if (k >= .99) return n; const f = 1 + (1 - k) * .16; for (let i = 0; i < n.D.length; i += 24) n.D[i] *= f; return n; }
        const q = k * 2; return offen({ ...h, y: (h.y || 0) + 1.6 * q, brust: -9 * q, lende: -3 * q, hals: [-12 * q, -9 * q], kopf: -4 * q });
      };
    },
    haltungen: {
      ruhe: { vr: { x: -.9 }, hr: { x: 1.3 }, hl: { x: -.4 } },
      gucken: { gier: -55, gierHals: .5, hals: [3, 3] },
      schnueffeln: { y: -.4, brust: -5, hals: [-7, -4], kopf: -2, vl: { x: .6 }, vr: { x: -.9 }, hr: { x: 1.3 }, hl: { x: -.4 } },
      kugel: { kugel: 1 },
      schnueffeln2: { y: -.3, brust: -4, hals: [-6, -4], kopf: 4, gier: -18, gierHals: .5, vl: { x: .6 }, vr: { x: -.9 }, hr: { x: 1.3 }, hl: { x: -.4 } },
    },
    wege: { kugel: ["ruhe", 4], gucken: ["ruhe", 5], schnueffeln: ["ruhe", 4], schnueffeln2: ["schnueffeln", 3] },
    gang: { schritt: { schritt: 5.5, hub: 1.1, nicken: 1.5, wippe: .15, basis: { y: .7 } } },
  };
  /* Eingerollt: Kugel von etwa 15 cm, Beine, Kopf und Bauch innen, nur die Nasenspitze lugt heraus */
  const innen = { p: [[1, 6, 1.5, 1.2, 1], [1, 5, 1.6, 1, 1], [1, 4.4, 1.6, .8, 1], [1, 4, 1.6, .6, 1], [1.4, 3.8, 1.6, .5, 1]], pfote: null };
  const BALL = { ...IGEL, haltungen: { ruhe: {} }, wege: {}, gang: {}, plus: [["brust", 0, 7, 11, .001, .001, .001, .001], ["brust", -12, 7, 0, .001, .001, .001, .001], ["brust", 12, 7, 0, .001, .001, .001, .001], ["brust", 0, 18, 0, .001, .001, .001, .001]], ohr: null,
    gelenke: { becken: [-3, 7], lende: [-1, 7], brust: [1, 7], hals: [[2, 6.5], [3, 6]], kopf: [3.6, 5.2], kiefer: [4, 4.6] },
    rumpf: [[-3, 7, 5.4, 1.1], [0, 7.1, 6.7, 1.1], [2.4, 6.7, 5.8, 1.08]], hals: [[1, 6.5, 4, 1], [2.6, 5.8, 3.4, 1], [4, 5, 2.4, 1]], kopf: [[3.6, 4.6, 2.4, 1], [4.8, 3.4, 1.6, .9], [6, 2.3, .8, .95]], kiefer: [[3.6, 3.6, 1.2, 1], [4.6, 2.9, .9, 1], [5.4, 2.3, .5, 1]],
    vorn: innen, hinten: innen, maul: false, auge: { ort: [1, 6], r: .2, farbe: "#140c08", vor: -4 }, nase: { ort: [6.6, 1.95], r: [.55, .6, .65], winkel: -40, farbe: "#17110f", glanz: .8 },
    farbe: p => p.x > 2.6 && p.y < 4.8 && p.z < 2.6 ? { c: M("#6c5441", "#4a382a", p.w), l: .55, b: .13, wirr: .8 } : { c: M("#3a2e25", "#2c221b", p.w), l: .8, wirr: .8 },
    zusatz: stacheln(true),
  };
  tier("igel", IGEL);
}
