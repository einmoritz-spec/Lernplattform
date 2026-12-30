/* Alpenschneehase, 52 cm: vom Feldhasen, kürzere Ohren, breitere Pfoten, weißer Schwanz. schneehase = Sommer, -wechsel = Fellwechsel, -winter = weiß mit schwarzen Ohrspitzen */
{
  const H = TIERE.hase, farbe = art => p => {
    const f = H.farbe(p), { teil, x, y, v, w, r, r2, kx, ky } = p, weiss = M("#fbfbf9", "#dfe1e2", w * .7), kopf = teil === "kopf" || teil === "kiefer";
    if (teil === "schwanz") return { ...f, c: weiss }; const auge = kopf ? oval(.78, .24, .5, .43, kx, ky, .35) : 0;
    if (art === "winter") return { ...f, c: M(weiss, "#cbb9a8", auge * .4), spitze: null, l: (f.l || 1) * 1.1 };
    const c = M(f.c, kopf ? M("#9a7a5a", "#7f6248", r) : M("#8f7e6b", "#75644f", r), kopf ? .4 : .7), o = { ...f, c };
    if (art === "wechsel") { const h = kopf ? .30 + weich(-.2, -1, ky) * .5 + weich(.6, -.6, kx) * .25 : teil === "vorn" || teil === "hinten" ? 1.05 - weich(6, 14, y) * .45 : .52 - v * .62, q = weich(.38, .66, h + (rausch(x * .9 + 3, y * 1.1 + 7) - .5) * .42 + (w - .5) * .5) * .95; return { ...o, c: M(c, weiss, q), spitze: q > .5 ? null : f.spitze }; }
    return o;
  };
  const ohr = art => ({ ...H.ohr, laenge: 13.6, breite: 6.0, farbe: (t, x, inn, w) => { const sp = weich(.76, .86, t + (w - .5) * .08), g = art === "winter" ? M("#f7f7f5", "#dcdcda", w) : art === "wechsel" ? M("#d8ccba", "#a8937a", w) : M("#8b7660", "#6b5846", w); return M(inn ? M(M("#c3a598", "#ae9084", w), "#ece4da", weich(.5, .9, x)) : g, "#221a16", sp); } });
  for (const [art, e] of [["sommer", ""], ["wechsel", "-wechsel"], ["winter", "-winter"]]) tier("schneehase" + e, masse({ ...H, name: "Schneehase", latein: "Lepus timidus", farbe: farbe(art), ohr: ohr(art), rumpf: H.rumpf.map(([x, y, r, b]) => [x, y, r * 1.05, b * 1.04]), hals: H.hals.map(([x, y, r, b]) => [x, y, r * 1.06, b]), nase: { ...H.nase, farbe: art === "winter" ? "#a08274" : H.nase.farbe }, haar: { ...H.haar, laenge: art === "winter" ? 2.8 : 2.4 } }, .87));
}
