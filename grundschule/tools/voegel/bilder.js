/* Welche Einzelbilder je Art entstehen. Blick: gier = um die Hochachse, neig = von oben (+) oder unten (−), kipp = ganzer Vogel (− = Kopf nach unten).
   Eine Art kann mit bilder(liste) → liste etwas ändern oder ergänzen. */
function bilderliste(a) {
  const L = [], h = a.haltungen, R = h.ruhe, b = (id, haltung, blick) => L.push({ id, haltung, blick });
  if (a.wasser) {
    const k = { gier: -10, neig: 9 }; b("w0", R, k); b("w1", { ...R, gier: -48 }, k); b("w2", { ...R, gier: 42 }, k); b("w3", { ...R, gier: -20, nick: 14 }, k); b("w4", h.schlaf || { ...R, gier: 158, nick: -28 }, k); b("w5", h.putzen || { ...R, gier: -118, nick: -42 }, k);
    for (const [i, g] of [[6, -38], [7, -66], [8, -90], [9, 36]]) b("w" + i, R, { gier: g, neig: 9 });
    if (a.gruendelt) { b("g0", { ...R, nick: -58, ...h.gruendeln }, { ...k, kipp: -14 }); b("g1", { ...R, nick: -58, ...h.gruendeln }, { ...k, kipp: -76 }); }
    if (a.taucht) { b("t0", { ...R, nick: -50, ...h.tauchen }, { ...k, kipp: -18 }); b("t1", { ...R, nick: -50, ...h.tauchen }, { ...k, kipp: -46 }); }
    if (h.fluegelschlagen !== false) b("w10", { ...R, nick: 8, fluegel: { arm: 38, hand: 20, pfeil: -4, pfeilHand: 8, biegung: .06 } }, { ...k, kipp: 38 });
  }
  if (a.sitzt ?? !a.wasser) {
    const S = h.sitz || R, k = { gier: -20, neig: 6 }; b("s0", S, k); b("s1", { ...S, gier: -52 }, k); b("s2", { ...S, gier: 40 }, k); b("s3", { ...S, nick: 20, gier: -14 }, k); b("s4", h.picken || { ...S, nick: -34, gier: -10 }, k); if (a.singt) b("s5", { ...S, nick: 20, schnabel: 26, ...h.singen }, k); b("s6", h.putzen && !a.wasser ? h.putzen : { ...S, gier: -128, nick: -38 }, k); b("s7", S, { gier: -72, neig: 6 }); b("s8", S, { gier: 48, neig: 6 }); b("s9", S, { gier: -90, neig: 6 });
  }
  if (a.offen) {
    const k = { gier: -14, neig: -5 }; for (let i = 0; i < 8; i++) b("f" + i, { ...h.flug, fluegel: schlag(i / 8, a.schlag) }, k); const g = a.gleiten || { arm: 9, hand: -5, pfeil: 2, pfeilHand: 14, biegung: .05 }; b("f8", { ...h.flug, fluegel: g }, k);
    if (a.kreist) for (let i = 0; i < 28; i++) b("k" + i, { ...h.flug, fluegel: g }, { gier: i / 28 * 360, neig: -38, roll: a.schraeglage ?? 16 });
  }
  const F = a.bilder ? a.bilder(L) : L;
  /* Aufgeplustert und dabei den Kopf schütteln: p1 bis p3 am Boden und im Sitzen, w11 bis w13 auf dem Wasser. Immer aus dem fertigen Ruhebild der Art, denn Spechte hängen am Stamm */
  for (const [von, z, i] of [["s0", "p", 1], ["w0", "w", 11]]) { const B = F.find(l => l.id === von), H = B?.haltung; if (B) [[0, 0], [24, 16], [-24, -16]].forEach(([roll, gier], j) => F.push({ id: z + (i + j), haltung: { ...H, plustern: 1, roll: (H.roll || 0) + roll, gier: (H.gier || 0) + gier }, blick: B.blick })); }
  hudert(a, F); for (const l of F) l.art = bildart(a, l); mitFisch(a, F); return zwischenbilder(a, F);
}
/* Watvögel, die Junge führen (js/szene-kueken.js): j2 sitzt aufgeplustert am Boden und wärmt die Küken unter dem Bauch. Der ganze Vogel sinkt, der Hals zieht sich ein */
const HUDERT = /^(austernfischer|rotschenkel|saebelschnaebler|sandregenpfeifer|seeregenpfeifer)(-w)?$/, FEIN = /^(austernfischer|rotschenkel|saebelschnaebler|sandregenpfeifer|seeregenpfeifer)(-w|-jung)?$/;   // FEIN: Familien sieht man oft in Bewegung, sie bekommen so viele Zwischenbilder wie die großen Vögel
function hudert(a, L) {
  const n = typeof ARTEN === "undefined" ? "" : Object.keys(ARTEN).find(id => ARTEN[id] === a) || "", s0 = L.find(l => l.id === "s0"); if (!HUDERT.test(n) || !s0) return;
  const K = a.kette, tief = Math.min(...K.slice(1, 5).map(k => k[1] - k[2])) - .25, i = 4, h = K[i], kette = K.map(([x, y], j) => j <= i ? [x, y - tief] : [h[0] + (x - h[0]) * .86, h[1] - tief + (y - h[1]) * .8]);
  L.push({ id: "j2", haltung: { ...s0.haltung, kette, plustern: .55, beine: false }, blick: s0.blick, art: "stand" });
}
/* Woran ein Bild verankert ist: Rumpfmitte (flug), Wasserlinie (wasser) oder Fuß (stand) */
const bildart = (a, l) => l.art || (l.haltung.fluegel && !/^[wx]/.test(l.id) || /^[fkr]\d/.test(l.id) || (l.haltung.beine === false && !a.wasser) ? "flug" : a.wasser && /^[wgt]/.test(l.id) ? "wasser" : "stand");
/* Fischfresser mit Beute (Länge in cm): y0 quer im Schnabel, y1 zur Seite gewandt, y2 auf den Sitz geschlagen, y3 Kopf hoch, y4 fast geschluckt; F0–F7 Flug mit Fisch */
const FISCHT = { eisvogel: 5.6, kormoran: 15, haubentaucher: 10, zwergtaucher: 4.5, gaensesaeger: 11, zwergsaeger: 7, graureiher: 15, silberreiher: 13, mittelsaeger: 11, sterntaucher: 12, rothalstaucher: 8, rohrdommel: 9 };
function mitFisch(a, L) {
  const n = typeof ARTEN === "undefined" ? "" : (Object.keys(ARTEN).find(id => ARTEN[id] === a) || "").replace(/(-(winter|schlicht|pracht|wasser))+$|(?<=^eisvogel)-w$/, ""), cm = FISCHT[n]; if (!cm) return; const B = L.find(l => l.id === (a.wasser ? "w0" : "s0")), art = a.wasser ? "wasser" : "stand", quer = { cm, hin: [-.34, .62, -.7], bei: .72 }, lang = { cm, hin: [-1, 0, 0], bei: .95 }, b = (id, h, fisch) => L.push({ id, art, blick: B.blick, haltung: { ...B.haltung, ...h, fisch } });
  b("y0", {}, quer); b("y3", { nick: 34, schnabel: 14 }, lang); b("y4", { nick: 38, schnabel: 9 }, { ...lang, bei: .45 });
  const st = L.find(l => /reiher$|^rohrdommel$/.test(n) && l.id === "x2"); if (st) L.push({ ...st, id: "y5", haltung: { ...st.haltung, fisch: quer } });   // kommt mit Fisch aus dem Wasser hoch
  if (n === "eisvogel") { b("y1", { gier: -42 }, quer); b("y2", { gier: 34, nick: -40 }, quer); for (let i = 0; i < 8; i++) { const f = L.find(l => l.id === "f" + i); L.push({ ...f, id: "F" + i, haltung: { ...f.haltung, fisch: quer } }); } }
}
/* Zwischenbilder „ziel~1 … ziel~n“ auf dem Weg vom Ausgangsbild zur Haltung. Große Vögel bekommen mehr, weil man bei ihnen jeden Sprung sieht.
   Dazu f0h … f7h (halbe Schläge großer Vögel) und a1–a3 (Flügel anlegen nach der Landung, rückwärts beim Abflug) */
const WEGE = { p1: ["s0", 3], p2: ["p1", 1], p3: ["p1", 1], w11: ["w0", 3], w12: ["w11", 1], w13: ["w11", 1], w1: ["w0", 3], w2: ["w0", 3], w3: ["w0", 2], w4: ["w0", 5], w5: ["w0", 5], w6: ["w0", 1], w7: ["w6", 1], w8: ["w7", 1], w10: ["w0", 4], g0: ["w0", 2], g1: ["g0", 3], t0: ["w0", 2], t1: ["t0", 2], s1: ["s0", 3], s2: ["s0", 3], s3: ["s0", 2], s4: ["s0", 3], s5: ["s3", 1], s6: ["s0", 5], s7: ["s0", 2], s8: ["s0", 3], y1: ["y0", 2], y2: ["y0", 3], y3: ["y0", 3], y4: ["y3", 1], y5: ["y0", 6], j1: ["s0", 4], j2: ["s0", 4], j3: ["s0", 2], j4: ["j3", 1], j5: ["s3", 1] /* Küken: ducken, sitzen, Flügelchen hoch und runter, betteln */ };
const EIGENE = { rohrdommel: { x0: ["s0", 3], x1: ["s0", 5], x2: ["x1", 5], x3: ["s0", 5], x4: ["x3", 3], x5: ["x0", 6], x6: ["x5", 3], x7: ["x0", 5], x9: ["x7", 3], x8: ["s0", 3] }, kormoran: { x0: ["s0", 7], x1: ["x0", 2], x2: ["x0", 2] }, eisvogel: { x0: ["s0", 3] }, reiher: { x0: ["s0", 3], x1: ["s0", 5], x2: ["x1", 5], x3: ["s0", 3], x4: ["s0", 3] }, schreiter: { x0: ["s0", 3], x1: ["s0", 3], x2: ["s0", 6] }, wiedehopf: { x0: ["s0", 3] } };
EIGENE.zwergdommel = { x1: ["s0", 5], x2: ["x1", 4], x5: ["s0", 8] };
function zwischenbilder(a, L) {
  const n = typeof ARTEN === "undefined" ? "" : Object.keys(ARTEN).find(id => ARTEN[id] === a) || "", g = n.replace(/-.*/, ""), W = { ...WEGE, ...EIGENE[/reiher$/.test(g) ? "reiher" : !EIGENE[g] && L.some(l => l.id === "x2") ? "schreiter" : g] }, M = [], gib = id => L.find(l => l.id === id), klein = a.laenge < 24;
  for (const z of L) { const [von, k] = W[z.id] || [], l = von && gib(von); if (!l) continue; const N = a.laenge >= 60 || FEIN.test(n) ? Math.round(k * 1.8) : klein && k > 2 && !/^[xy]/.test(z.id) ? k - 1 : k; for (let i = 1; i <= N; i++) { const w = wegBild(a, l, z, i / (N + 1)); if (z.id === "j2" && a.offen && l.haltung.beine !== false) delete w.haltung.beine; M.push({ id: z.id + "~" + i, art: z.art, ...w }); } }
  if (a.offen && a.laenge >= 42) for (let i = 0; i < 8; i++) { const f = gib("f" + i); f && M.push({ ...f, id: f.id + "h", haltung: { ...f.haltung, fluegel: schlag((i + .5) / 8, a.schlag) } }); }
  const s = gib("s0"), f = gib("f1"); if (s && f) [.13, .28, .43].forEach((t, i) => { const w = wegBild(a, s, f, t); M.push({ id: "a" + (i + 1), art: "stand", ...w }); if (gib("F0")) M.push({ id: "A" + (i + 1), art: "stand", ...w, haltung: { ...w.haltung, fisch: gib("y0").haltung.fisch } }); });
  return Object.assign([...L, ...M], { wege: Object.fromEntries(L.filter(z => W[z.id] && gib(W[z.id][0])).map(z => [z.id, W[z.id][0]])) });
}
