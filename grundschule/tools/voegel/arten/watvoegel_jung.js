/* braucht: kiebitz austernfischer rotschenkel saebelschnaebler sandregenpfeifer flussregenpfeifer seeregenpfeifer brachvogel bekassine waldschnepfe flussuferlaeufer */
/* Küken der Watvögel, etwa eine Woche alt: Daunenball auf langen Beinen, großer Kopf, kurzer Schnabel, winzige Stummelflügel.
   Nur Arten, die in Deutschland brüten. Nach Fotos freilebender Küken, für den Flussregenpfeifer nach dem Sandregenpfeifer.
   In der App sind nur Austernfischer, Rotschenkel, Säbelschnäbler, Sand- und Seeregenpfeifer (Familien gibt es nur am Strand).
   Sie treten nicht von selbst auf, js/szene-kueken.js holt sie zu ihren Eltern.
   Alles in Einheiten eines Kükens mit 2,45 Einheiten halber Rumpfhöhe, k.m macht daraus cm. Bilder: x0 x1 Schritte, x2 picken, j1 ducken, j2 sitzen, j3 j4 Flügelchen hoch und runter, j5 betteln */
{
const WEISS = "#f1eee6", WEISS2 = "#e4dfd3";
function wkueken(id, k) {
  const A = ARTEN[id], m = k.m, LB = k.bein.l ?? 4.4, hoch = LB - 4.4, hals = k.hals ?? 0, kopf = (k.kopf ?? 1.72) * 1.10, S = k.schnabel;
  const E = [[-3.15, 5.75, 1.0, 1.1], [-2.35, 6.1, 1.95, 1.12], [-1.05, 6.45, 2.45, 1.1], [.4, 6.8, 2.5, 1.07], [1.6, 7.4, 2.15, 1.02], [2.2, 8.4 + hals * .4, 1.68, .98], [2.5, 9.3 + hals * .8, 1.55, .96], [2.95, 10.2 + hals, kopf, .95]].map(q => [q[0], q[1] + hoch, q[2] * 1, q[3]]);
  const kr = kopf, K = E[7], HU = [-.3, 5.6 + hoch], G0 = Math.PI / 180, dreh = (q, w) => { const x = q[0] - HU[0], y = q[1] - HU[1], a = Math.cos(w * G0), b = Math.sin(w * G0); return [HU[0] + x * a - y * b, HU[1] + x * b + y * a]; }, mm = L => L.map(q => [q[0] * m, q[1] * m, ...(q[2] ? [q[2] * m] : [])]);
  /* Rumpf um w kippen, Hals zu Zielen je Glied */
  const stell = (w, ziele, ab = 0) => mm([...E.slice(0, 5).map(q => { const p = dreh(q, w); return [p[0], p[1] - ab]; }), ...ziele]);
  /* Picken: Schnabelspitze am Boden */
  const nick = -68, sl = (S.l + kr * .95), sx = Math.cos(nick * G0) * sl, sy = Math.sin(nick * G0) * sl, w = -47 - Math.min(9, hoch * 5), p4 = dreh(E[4], w), kx = p4[0] + 2.0 + hals * .3, ky = -sy + .05, pick = stell(w, [[mi2(p4[0], kx, .46), mi2(p4[1], ky, .34)], [mi2(p4[0], kx, .78), mi2(p4[1], ky, .68)], [kx, ky]]);
  const tief = LB - .35 + .9, unten = (dx, dy) => [K[0] + dx, K[1] - tief + dy];
  const F0 = k.farbe, flaus = { b: .17, heb: .42, l: 1.45 };
  return art(id + "-jung", {
    name: A.name + ", Küken", latein: A.latein, laenge: 9.6 * m, groesse: 34, nah: 5.4,
    kette: E.map(q => [q[0] * m, q[1] * m, q[2] * m, q[3]]), halsAb: 4.3, kopfAb: 6.2,
    plus: [[K[0] + kr * .30, K[1] + kr * .10, 0, kr * .72, kr * .74, kr * .62, .7], [-.6, 5.1 + hoch, .75, 1.3, 1.5, .8, 1.1], [.5, 6.7 + hoch, 1.75, 1.7, 1.05, .75, .5]].map(q => q.map(v => v * m)),
    schnabel: { ort: [.96, -.14], winkel: S.w ?? -8, laenge: S.l * m, bogen: S.bogen || 0, unter: .97, nase: false, form: [[0, .36, -.32, .30, -.03], [.25, .26, -.25, .23, -.03], [.7, .16, -.17, .15, -.02], [.94, .12, -.13, .10, -.01], [1, .02, -.05, .04, -.02]].map(q => [q[0], ...q.slice(1).map(v => v * m * (S.d ?? 1))]), farbe: typeof S.f === "function" ? S.f : () => S.f },
    auge: { ort: [.42, .10], r: .205, vor: .32, farbe: "#24160d", ring: k.lid || "#a4967d", pupille: .62 },
    bein: { ort: [-.3 * m, HU[1] * m, 1.05 * m], lauf: LB * .60 * m, dicke: .235 * m * (k.bein.d ?? 1), zehe: (k.bein.zehe ?? 1.75) * m, farbe: k.bein.f, fuss: [.25 * m, 0], neig: 16, hose: .62 * m, hoseFarbe: k.bein.hose || WEISS2 },
    feder: { kopf: .50 * m, rumpf: .85 * m }, streu: .13,
    farbe(p) {
      const Y = p.y / m - hoch, q = { ...p, X: p.x / m, Y, v: Y < 5 && p.s < .6 ? mi2(-1, p.v, weich(4.3, 5, Y)) : p.v }, f = F0(q), e = { ...flaus, ...(p.s > .72 ? { l: 1.02, heb: .30, b: .18 } : {}) };
      /* Um das Auge kurz und anliegend, sonst deckt der Flaum es zu. Im Nacken kürzer, sonst stehen die Federn beim Picken ab */
      const au = p.s > .72 ? weich(.62, .28, Math.hypot(p.kx - .42, p.ky - .10)) : 0, na = weich(.30, .44, p.s) * weich(.84, .74, p.s) * weich(.35, .7, p.v); e.l *= (1 - .62 * au) * (1 - .68 * na); e.heb *= (1 - au) * (1 - .85 * na);
      return { ...e, ...(f.c ? f : { c: f }) };
    },
    schwinge: (g, i, n) => { const c = k.fluegel; return { c: M(c[0], c[1], (i * 7 % 5) / 5), saum: [c[2] || c[1], .16] }; },
    fluegel: { schulter: [1.3 * m, (7.2 + hoch) * m], spitze: [-.9 * m, (6.2 + hoch) * m], hoehe: .9 * m, flanke: .3, bogen: .05, schulterfedern: .5, schirm: .8, ende: .3, dicke: .02 },
    offen: { ort: [1.2 * m, (7.5 + hoch) * m, 1.5 * m], arm: 1.9 * m, hand: 1.3 * m, hs: [1.4, 1.7, 1.9, 2, 2, 1.9, 1.85, 1.8].map(v => v * m), breite: .75 * m, tiefe: 1.8 * m, nAS: 8, winkel: [14, 84, .8] },
    schwanz: { ort: [-3.0 * m, (5.95 + hoch) * m], n: 8, laengen: [1.0, .95, .85, .7].map(v => v * m), breite: .5 * m, ruhe: 12, winkel: 10, spitz: true },
    haltungen: {
      ruhe: {}, picken: { kette: pick, kopf: nick },
      /* flach an den Boden gedrückt, Hals vorgestreckt */
      ducken: { kette: mm([...E.slice(0, 5).map(q => { const p = dreh(q, -20); return [p[0], p[1] - tief + 1.45]; }), [3.1, 3.6], [4.1, 3.3], [5.2, 3.1]]), kopf: 2, beine: false },
      sitzen: { kette: mm([...E.slice(0, 5).map(q => { const p = dreh(q, -8); return [p[0], p[1] - tief + 1.4]; }), unten(-.7, .55 - hals * .4), unten(-.45, .75 - hals * .6), unten(-.25, .95 - hals * .75)]), beine: false },
      schlaf: { kette: mm([...E.slice(0, 5).map(q => q.slice(0, 2)), [2.2, 8.2 + hoch], [1.9, 8.9 + hoch], [1.5, 9.45 + hoch]]), gier: 160, nick: -14, beine: false },
      putzen: { kette: mm([...E.slice(0, 5).map(q => q.slice(0, 2)), [2.7, 8.2 + hoch], [2.9, 8.9 + hoch], [2.9, 9.5 + hoch]]), gier: -122, nick: -40 },
      flug: { beine: false },
    },
    bilder(l) {
      const H = this.haltungen, k = { gier: -20, neig: 6 }, st = { blick: k, art: "stand" }, s = m * 1, fl = arm => ({ arm, hand: arm * .4, pfeil: 0, pfeilHand: 4, biegung: .05 });
      return [...l.filter(b => !/^f|^k/.test(b.id)), { id: "x0", ...st, haltung: { bein: [{ x: 1.5 * s }, { x: -1.6 * s }] } }, { id: "x1", ...st, haltung: { bein: [{ x: -.7 * s }, { x: 1.1 * s, y: 1.3 * s }] } }, { id: "x2", ...st, haltung: H.picken },
        { id: "j1", ...st, haltung: H.ducken }, { id: "j2", ...st, haltung: H.sitzen }, { id: "j3", ...st, haltung: { nick: 10, fluegel: fl(52) } }, { id: "j4", ...st, haltung: { nick: 10, fluegel: fl(-12) } }, { id: "j5", ...st, haltung: { nick: 34, schnabel: 26 } }];
    },
    d3: { bau: "steher", feder: 1.1, schlag: 7, wesen: { nacken: false, schritt: .8, schrittdauer: .10, picktempo: 2.8, schuss: 1, kueken: 1, gewichte: { schauen: 3, schreiten: 5, picken: 4, putzen: .8, schlafen: .5, schuetteln: .7, strecken: 0, rufen: .8, lauern: 0, ...k.gewichte } } },
  });
}
const mi2 = (a, b, t) => a + (b - a) * t;
/* ---- Zeichnungen ---- X, Y Lage am Rumpf, kx ky kz am Kopf */
const rueck = (p, ab = .10) => weich(ab - .10, ab + .16, p.v + (p.r - .5) * .30) , fleck = (p, a, b, wie = .5) => p.w < wie ? a : b;
const strich = (p, L, b, w = .7) => linie(L, p.kx, p.ky, b, w), klecks = (p, L) => Math.max(...L.map(([x, y, a, b]) => oval(x, y, a, b, p.X, p.Y, .55)));
/* Regenpfeiferküken: gesprenkelte Kappe mit dunklem Rand, weißer Kragen, Rücken gesprenkelt */
const pfeifer = o => p => {
  const { kx, ky, kz, v, w, X, Y } = p;
  if (p.s > .74) {
    const kappe = weich(.26, .40, ky + (kx < 0 ? kx * .05 : -Math.max(0, kx - .5) * .2)) * weich(-1.02, -.86, kx), rand = strich(p, [[.98, .30], [.4, .34], [-.3, .30], [-.86, .10], [-.98, -.12]], .10), zuegel = strich(p, [[1.15, -.05], [.5, .06], [.1, .04], [-.45, -.02]], .075), stirn = weich(.72, .92, kx) * weich(.05, .2, ky) * weich(.62, .48, ky);
    const c = M(M(WEISS, fleck(p, o.hell, o.sand, .45), kappe * (1 - stirn * .8)), o.dunkel, Math.max(kappe * (w > .66 ? .85 : 0), rand * o.rand, zuegel * .92));
    return c;
  }
  const kragen = weich(.60, .65, p.s) , R = rueck(p, .06) * (1 - kragen), band = o.band * weich(.50, .545, p.s) * weich(.63, .59, p.s) * weich(-.62, -.2, v), saum = o.saum * weich(.13, 0, Math.abs(v - .08)) * weich(2.2, 1, X);
  return { c: M(M(WEISS, fleck(p, o.hell, o.sand, .5), R), o.dunkel, Math.max(band, R * (w > .64 ? .88 : 0), saum * .75)) };
};
wkueken("kiebitz", { m: 1.24, kopf: 1.68, hals: .1, schnabel: { l: 1.25, f: "#2b2725" }, bein: { l: 4.9, f: "#75675f" }, fluegel: ["#8a7355", "#5e4c39", "#2c2521"],
  farbe(p) { const { kx, ky, v, w, X } = p, hell = "#a08a66", dk = "#29221d", mt = "#75603f";
    if (p.s > .70) {
      const kappe = weich(.22, .36, ky - Math.min(0, kx + .3) * .5) * weich(-.72, -.52, kx), nacken = weich(-.42, -.62, kx), rand = strich(p, [[1.0, .26], [.2, .28], [-.35, .42], [-.68, .72]], .12), bart = strich(p, [[1.15, -.16], [.55, -.24], [.05, -.52], [-.35, -1.0], [-.5, -1.9]], .15), zug = strich(p, [[1.1, .02], [.4, .10]], .08);
      return M(M(WEISS, fleck(p, hell, mt), kappe * (1 - nacken)), dk, Math.max(kappe * (1 - nacken) * (w > .60 ? .85 : 0), rand * (1 - nacken * .4), bart, zug));
    }
    const R = rueck(p, .04) * weich(.655, .61, p.s), band = weich(.54, .575, p.s) * weich(.665, .635, p.s) * weich(.75, .45, v) * weich(-.95, -.5, v), saum = weich(.15, 0, Math.abs(v - .04)) * weich(2, .8, X);
    return M(M(WEISS, fleck(p, hell, mt), R), dk, Math.max(band, R * (w > .6 ? .82 : 0), saum * .8)); } });
wkueken("austernfischer", { m: 1.66, kopf: 1.62, hals: .25, schnabel: { l: 2.15, d: 1.15, f: (t, h, z, ob) => t < .55 ? M("#c9713f", "#5a4238", t / .55) : "#332c2b" }, bein: { l: 4.3, d: 1.45, f: "#85787a", zehe: 2 }, fluegel: ["#8b7d69", "#5d5246", "#2b2624"],
  farbe(p) { const { kx, ky, v, w, X, Y } = p, a = "#8f826e", b = "#6a5e50", dk = "#2a2523";
    if (p.s > .66) { const auge = strich(p, [[1.1, .0], [.4, .10], [-.6, .06]], .10), kehle = weich(-.35, -.8, ky), kante = weich(.70, .66, p.s) * weich(.3, -.1, v); return M(M(a, b, w), dk, Math.max(auge * .9, kehle * .55, w > .72 ? .6 : 0, kante * .7)); }
    const R = rueck(p, .02), brust = weich(.60, .66, p.s), zwei = weich(.14, .04, Math.abs(v - .60)) * weich(3, 2, X) * R, unten = weich(.14, .02, Math.abs(v - .02)) * weich(1.6, .6, X);
    return M(M(WEISS, M(a, b, w), Math.max(R, brust)), dk, Math.max(brust * .5, zwei * .9, unten * .75, R * (w > .74 ? .55 : 0))); } });
/* Schnepfenverwandte: Längsstreifen über Kopf und Rücken */
const streif = o => p => { const { kx, ky, kz, v, w, X, Y, Z } = p, sch = Math.sin(X * 1.15 + p.r * 3.2) * .5 + .5;
  if (p.s > .70) {
    const mitte = weich(.36, .14, Math.abs(kz)) * weich(.35, .6, ky) * weich(-1.1, -.8, kx), seite = strich(p, [[.62, .72], [-.1, .74], [-.85, .42]], .13) * o.kopf, zug = strich(p, [[1.2, -.06], [.5, .08], [-.1, .10], [-.8, .0]], .10), bart = strich(p, [[.95, -.38], [.3, -.42], [-.3, -.40]], .07) * o.bart, kap = weich(.35, .6, ky);
    return M(M(o.gesicht, o.hell, kap), o.dunkel, Math.max(mitte, seite, zug, bart, w > .86 ? kap * .7 : 0));
  }
  const R = rueck(p, -.06), a = weich(.20, .05, Math.abs(v - .97)), b = weich(.24, .08, Math.abs(v - .54 - (sch - .5) * .26)), c = weich(.24, .08, Math.abs(v - .10 - (sch - .5) * .3)) * weich(.35, .6, sch);
  return M(M(o.bauch, M(o.hell, o.mittel, w), R), o.dunkel, R * Math.max(a, b * weich(.12, .4, sch), c) * o.wie); };
wkueken("rotschenkel", { m: 1.12, kopf: 1.55, hals: .85, schnabel: { l: 1.75, d: .9, f: t => M("#6e4a3c", "#2b2523", t * 1.4) }, bein: { l: 5.4, f: "#a8664a", zehe: 2 }, fluegel: ["#a08d70", "#4a3b2e", "#2b231e"],
  farbe: streif({ gesicht: "#e4dbc8", hell: "#cbb892", mittel: "#ab9571", dunkel: "#2f2620", bauch: "#efebe2", kopf: .95, bart: 0, wie: 1 }) });
wkueken("brachvogel", { m: 1.95, kopf: 1.5, hals: .75, schnabel: { l: 2.35, d: .95, bogen: -.10, w: -6, f: t => M("#6f6a6c", "#2f2c2e", t * 1.2) }, bein: { l: 5.3, d: 1.5, f: "#7d8a98", zehe: 2.1 }, fluegel: ["#d3c4a2", "#51463a", "#2b2521"],
  farbe: streif({ gesicht: "#e9e0ca", hell: "#dccdaa", mittel: "#c7b58e", dunkel: "#322a24", bauch: "#e6dcc6", kopf: .9, bart: .5, wie: .95 }) });
wkueken("flussuferlaeufer", { m: .92, kopf: 1.6, hals: .1, schnabel: { l: 1.5, d: .85, f: "#4b4744" }, bein: { l: 4.4, f: "#87877a" }, fluegel: ["#989081", "#6f675b", "#353029"],
  farbe(p) { const { kx, ky, kz, v, w } = p, a = "#a59c8b", b = "#81786a", dk = "#2f2a26";
    if (p.s > .72) { const kap = weich(.22, .4, ky), mit = weich(.24, .08, Math.abs(kz)) * weich(.5, .7, ky), zug = strich(p, [[1.15, -.04], [.4, .08], [-.75, .0]], .085); return M(M(WEISS, M(a, b, w), Math.max(kap, weich(-.55, -.9, kx))), dk, Math.max(mit * .85, zug, kap * (w > .8 ? .55 : 0))); }
    const R = rueck(p, .06); return M(M("#f4f2ec", M(a, b, w), Math.max(R, weich(.61, .66, p.s) * weich(-.3, .1, v))), dk, R * Math.max(weich(.17, .05, Math.abs(v - 1)) * .9, w > .78 ? .55 : 0)); } });
wkueken("saebelschnaebler", { m: 1.72, kopf: 1.42, hals: .75, schnabel: { l: 2.4, d: .72, bogen: .17, w: -14, f: "#242122" }, bein: { l: 5.8, d: 1.15, f: "#8596a2", zehe: 1.9 }, fluegel: ["#cfc4ae", "#a89c86", "#3a322c"],
  farbe(p) { const { kx, ky, v, w, X } = p, a = "#cfc6b4", b = "#b3a893", dk = "#3a322c";
    if (p.s > .70) { const kap = weich(.1, .5, ky), zug = strich(p, [[1.1, -.04], [.4, .06], [-.35, .08]], .07); return M(M("#efebe2", M(a, b, w), kap * .85), dk, Math.max(zug * .9, kap * (w > .9 ? .5 : 0))); }
    const R = rueck(p, .05), lin = weich(.13, .04, Math.abs(v - .42)) * weich(2.1, 1.2, X), l2 = weich(.10, .03, Math.abs(v - .10)) * weich(-.2, -1.2, X); return M(M("#f2efe7", M(a, b, w), R * .92), dk, Math.max(lin * .92, l2 * .85, R * (w > .9 ? .5 : 0))); } });
wkueken("sandregenpfeifer", { m: .86, kopf: 1.74, hals: -.05, schnabel: { l: 1.0, d: .95, f: "#26211f" }, bein: { l: 4.9, f: "#8a7d78" }, fluegel: ["#8f8371", "#4a4138", "#241f1c"],
  farbe: pfeifer({ hell: "#ab9d86", sand: "#8b7d69", dunkel: "#262120", rand: .95, band: 1, saum: .8 }) });
wkueken("flussregenpfeifer", { m: .78, kopf: 1.72, hals: -.05, schnabel: { l: .98, d: .85, f: "#2a2422" }, bein: { l: 4.8, d: .95, f: "#a89583" }, fluegel: ["#a78c63", "#5c4b37", "#2a2320"],
  farbe: pfeifer({ hell: "#c0a478", sand: "#a0845a", dunkel: "#2b2421", rand: 1, band: .85, saum: .7 }) });
wkueken("seeregenpfeifer", { m: .78, kopf: 1.74, hals: .1, schnabel: { l: 1.05, d: .85, f: "#221e1d" }, bein: { l: 5.4, d: .92, f: "#5d6059" }, fluegel: ["#d2bf9b", "#8b7757", "#4a3f33"],
  farbe: pfeifer({ hell: "#d9c8a6", sand: "#bda880", dunkel: "#3b322a", rand: .55, band: 0, saum: .25 }) });
/* Schnepfen: rotbraun marmoriert, die Bekassine wie mit Reif bestäubt */
wkueken("bekassine", { m: 1.02, kopf: 1.66, hals: -.35, schnabel: { l: 2.35, d: .95, f: t => M("#8b8583", "#3a3534", t * 1.1) }, bein: { l: 3.7, f: "#6f675f", zehe: 2, hose: "#7a4a28" }, fluegel: ["#8a4a22", "#4c2514", "#cfc3b0"],
  farbe(p) { const { kx, ky, kz, v, w, X } = p, rost = "#9a5526", tief = "#4c2514", dk = "#1f1512", reif = "#ddd3c1";
    if (p.s > .70) { const kap = weich(.30, .5, ky), zug = strich(p, [[1.15, -.08], [.4, .06], [-.6, .02]], .12), wange = strich(p, [[.95, -.42], [.2, -.46], [-.5, -.30]], .12), braue = strich(p, [[1.0, .30], [.3, .42], [-.6, .36]], .10), r = weich(.16, .06, Math.abs(Math.hypot(kx + .1, kz) - .62)) * kap; const c = M(M("#c98a4a", tief, kap), dk, Math.max(zug, wange * .9, kap * weich(.3, .1, Math.abs(kz)) * .8)); return M(M(c, "#d49a5a", braue * .8), reif, w > .38 ? r * .95 : 0); }
    const R = rueck(p, -.2), n = Math.sin(X * 1.7 + p.r * 5) * .5 + .5, c = M(M("#b87a42", M(rost, tief, w), R), dk, R * weich(.45, .75, n) * .9), l = Math.max(weich(.12, .03, Math.abs(v - .82)), weich(.12, .03, Math.abs(v - .38))) * R; return M(c, reif, w > .35 ? l * .95 : 0); } });
wkueken("waldschnepfe", { m: 1.42, kopf: 1.62, hals: -.3, schnabel: { l: 2.6, d: 1, w: -14, f: t => M("#8d8587", "#38333a", t * 1.1) }, bein: { l: 3.4, d: 1.05, f: "#8d7c72", hose: "#c79a63" }, fluegel: ["#d8b07a", "#a8713f", "#6d3f22"],
  farbe(p) { const { kx, ky, kz, v, w, X } = p, ocker = "#d8b07a", gelb = "#e2c594", rot = "#7a4526", dk = "#3a2318";
    if (p.s > .70) { const stirn = weich(.30, .12, Math.abs(kz)) * weich(.25, .5, ky) * weich(.1, .5, kx), b1 = weich(.17, .08, Math.abs(kx - .02)) * weich(.42, .62, ky), b2 = weich(.18, .08, Math.abs(kx + .58)) * weich(.2, .4, ky), zug = strich(p, [[1.2, -.08], [.5, .06], [-.1, .06]], .11), wange = strich(p, [[.6, -.5], [-.1, -.52], [-.6, -.3]], .10); return M(M(gelb, ocker, w), dk, Math.max(stirn, b1, b2, zug, wange * .85)); }
    const R = rueck(p, -.25), n = Math.sin(X * 1.75 + p.r * 2.6 + (v > .7 ? 0 : 1.4)) * .5 + .5, mit = weich(.2, .06, Math.abs(v - 1)); return M(M(ocker, gelb, w), M(rot, dk, Math.max(mit, w)), Math.max(R * weich(.42, .62, n) * .95, mit * .9, (1 - R) * weich(.62, .8, n) * .55)); } });
}
