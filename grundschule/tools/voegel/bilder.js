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
    const S = h.sitz || R, k = { gier: -20, neig: 6 }; b("s0", S, k); b("s1", { ...S, gier: -52 }, k); b("s2", { ...S, gier: 40 }, k); b("s3", { ...S, nick: 20, gier: -14 }, k); b("s4", h.picken || { ...S, nick: -34, gier: -10 }, k); if (a.singt) b("s5", { ...S, nick: 20, schnabel: 26, ...h.singen }, k); b("s6", h.putzen && !a.wasser ? h.putzen : { ...S, gier: -128, nick: -38 }, k); b("s7", S, { gier: -72, neig: 6 }); b("s8", S, { gier: 48, neig: 6 });
  }
  if (a.offen) {
    const k = { gier: -14, neig: -5 }; for (let i = 0; i < 8; i++) b("f" + i, { ...h.flug, fluegel: schlag(i / 8, a.schlag) }, k); const g = a.gleiten || { arm: 9, hand: -5, pfeil: 2, pfeilHand: 14, biegung: .05 }; b("f8", { ...h.flug, fluegel: g }, k);
    if (a.kreist) for (let i = 0; i < 28; i++) b("k" + i, { ...h.flug, fluegel: g }, { gier: i / 28 * 360, neig: -38, roll: a.schraeglage ?? 16 });
  }
  return a.bilder ? a.bilder(L) : L;
}
