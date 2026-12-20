/* Arbeitsblatt – Druckmaterial für die Klasse (plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 7):
   Wortkarten (auch als Lernwörter-Kartei mit Schreiblinien, Artikelfarben abschaltbar) und Merkplakat (ganze Seite,
   auf A3 vergrößert drucken). Gedruckt wird auf A4; für A3 im Druckdialog „An Seitengröße anpassen“. */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, lineatur, LINEATUR } = AB;
/* übliche Artikelfarben in der Grundschule; jederzeit abschaltbar */
const ARTIKEL = { der: "#2d6cdf", die: "#d22f27", das: "#23935a" };
const woerter = t => String(t || "").split(/[\n,;]+/).map(s => s.trim()).filter(Boolean);
const nutzHoehe = c => {
  const s = c.doc?.s || {}, M = AB.masse ? AB.masse(s) : { W: 210, H: 297 }, rand = (s.rand ?? 14) + (s.loch ? 6 : 0);
  const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
  return M.H - 2 * rand - kopfH - 14;
};

/* ---------- Wortkarten / Lernwörter-Kartei ---------- */
baustein("wortkarten", {
  name: "Wortkarten", kat: "text", ic: "M3 6h8v6H3zM13 6h8v6h-8zM3 14h8v6H3zM13 14h8v6h-8z",
  such: "wortkarten lernwörter kartei karteikarten wortschatz artikel tafel",
  neu: () => ({ woerter: "der Igel, die Maus, das Eichhörnchen, der Fuchs", art: "karte", proZeile: 2, artikel: true, groesse: 2.2 }),
  f: [{ t: "lang", k: "woerter", l: "Wörter (mit Komma oder je Zeile)", zeilen: 5 },
    { t: "wahl", k: "art", l: "Art", o: [["karte", "Wortkarte"], ["kartei", "Karteikarte mit Schreiblinien"]] },
    { t: "zahl", k: "proZeile", l: "Karten je Zeile", min: 1, max: 4, step: 1 },
    { t: "zahl", k: "groesse", l: "Schriftgröße (× Blattschrift)", min: 1, max: 4, step: .2 },
    { t: "an", k: "artikel", l: "Artikelfarben (der blau, die rot, das grün)" }],
  render(d, c) {
    const ws = woerter(d.woerter); if (!ws.length) return { h: 10, svg: txt(0, 6, "Wörter eintragen", { fam: c.fam, size: c.size, farbe: FARBE.grau }) };
    const n = Math.max(1, Math.min(4, d.proZeile || 2)), gap = 0, kw = c.w / n, fs = c.size * (d.groesse || 2.2);
    const kartei = d.art === "kartei", lin = LINEATUR[c.lin] ? c.lin : "2";
    const linH = kartei ? lineatur(lin, 10, 2, { ohneErweiterung: true }).h : 0;
    const kh = Math.max(fs * PT * 2.2, 18) + (kartei ? linH + 7 : 0);
    let svg = "";
    ws.forEach((w, i) => {
      const x0 = (i % n) * kw, y0 = Math.floor(i / n) * kh;
      const m = w.match(/^(der|die|das)\s+(.*)$/i), art = m ? m[1].toLowerCase() : "";
      const farbe = d.artikel !== false && art ? ARTIKEL[art] : FARBE.tinte;
      let size = fs; while (size > c.size && txtBreite(w, { fam: c.fam, size }) > kw - 8) size *= .92;
      const kopfH = Math.max(fs * PT * 2.2, 18);
      svg += satz([{ t: w, farbe }], { fam: c.fam, size, w: kw - 6, x0: x0 + 3, y0: y0 + (kopfH - size * PT * 1.2) / 2, align: "mitte" }).svg;
      if (kartei) svg += S.g(x0 + 5, y0 + kopfH + 2, lineatur(lin, kw - 10, 2, { ohneErweiterung: true }).svg);
    });
    // Schneidelinien
    const reihen = Math.ceil(ws.length / n), H = reihen * kh;
    for (let r = 0; r <= reihen; r++) svg += S.linie(0, r * kh, r === reihen ? Math.min(c.w, ((ws.length - 1) % n + 1) * kw) : c.w, r * kh, { strich: "1.5 1", d: .3, farbe: FARBE.grau });
    for (let r = 0; r < reihen; r++) { const inReihe = Math.min(n, ws.length - r * n); for (let k = 0; k <= inReihe; k++) svg += S.linie(k * kw, r * kh, k * kw, (r + 1) * kh, { strich: "1.5 1", d: .3, farbe: FARBE.grau }); }
    return { h: H + .5, svg, br: Array.from({ length: reihen - 1 }, (_, r) => (r + 1) * kh) };
  },
});

/* ---------- Merkplakat ---------- */
const PLAKAT_FARBE = { gelb: ["#e0a400", "#fff6d6"], blau: ["#2d6cdf", "#e8f0fd"], gruen: ["#23935a", "#e6f4ec"], rot: ["#d0453a", "#fdebe8"], lila: ["#7c4ee0", "#f0eafc"], aus: [FARBE.linie, "#ffffff"] };
const plakatFarbe = f => {
  if (PLAKAT_FARBE[f]) return PLAKAT_FARBE[f];
  const kf = AB.kastenFarben?.(f);
  return kf ? [kf.farbe, kf.fill] : PLAKAT_FARBE.gelb;
};
baustein("merkplakat", {
  name: "Merkplakat", kat: "text", ic: "M5 3h14v18H5zM8 7h8M12 10.5v4.5M12 17.5v.01",
  such: "plakat merkplakat merksatz poster a3 regel tafel",
  neu: () => ({ titel: "Merke", text: "Nomen schreibt man **groß**.", beispiel: "der Hund, die Katze, das Haus", symbol: "merken", farbe: "gelb", hoehe: "seite" }),
  f: [{ t: "text", k: "titel", l: "Titel" }, { t: "lang", k: "text", l: "Merksatz", rich: true, zeilen: 4 },
    { t: "lang", k: "beispiel", l: "Beispiele (je Zeile)", zeilen: 3 },
    { t: "wahl", k: "symbol", l: "Symbol", o: [["merken", "Merken"], ["idee", "Idee"], ["denken", "Nachdenken"], ["", "ohne"]] },
    { t: "farbe", k: "farbe", l: "Farbe", titel: "Merkplakat-Farbe", standard: "gelb", standardLabel: "Standard (Gelb)", ohne: "aus", ohneLabel: "Ohne Farbe (Weiß)", vorschau: d => plakatFarbe(d.farbe)[0], namen: { gelb: "Gelb", blau: "Blau", gruen: "Grün", rot: "Rot", lila: "Lila", aus: "Ohne Farbe" } },
    { t: "wahl", k: "hoehe", l: "Höhe", o: [["seite", "Ganze Seite (Plakat)"], ["inhalt", "Nach Inhalt"]] }],
  render(d, c) {
    const [rand, fill] = plakatFarbe(d.farbe), pad = 10;
    const tg = c.size * 3, mg = c.size * 2.1, bg = c.size * 1.5;
    let inhalt = "", y = pad;
    const sym = d.symbol ? 18 : 0;
    if (d.symbol) inhalt += AB.symbol(d.symbol, pad, y, sym, rand);
    const t = AB.kopfSprache(d.titel || "", [{ t: d.titel || "", b: true, farbe: rand }], { fam: c.fam, size: tg, w: c.w - 2 * pad - sym - 4, x0: pad + sym + (sym ? 5 : 0), y0: y + (sym - tg * PT * 1.2) / 2, farbe: rand }, c, { fett: true });
    inhalt += t.svg; y += Math.max(sym, t.h) + 8;
    const bsp = String(d.beispiel || "").split("\n").map(s => s.trim()).filter(Boolean);
    const beispiele = gr => { let yy = 5, svg = ""; for (const b of bsp) { const s = satz(b, { fam: c.fam, size: gr, w: c.w - 2 * pad - 12, x0: pad + 6, y0: yy }); svg += s.svg; yy += s.h + 2; } return { svg, h: bsp.length ? yy + 3 : 0 }; };
    let gm = mg, gb = bg, m = AB.zeilenSprache(d.text || "", { fam: c.fam, size: gm, w: c.w - 2 * pad, x0: pad, y0: y, lh: 1.4 }, c), B = beispiele(gb);
    if (d.hoehe !== "inhalt") { // Plakat: Schrift so groß, dass Merksatz und Beispiele die Seite gut füllen
      const ziel = (nutzHoehe(c) - y - pad) * .78;
      for (let f = 2.2; f > 1; f -= .1) {
        gm = mg * f; gb = bg * Math.min(f, 1.8);
        m = AB.zeilenSprache(d.text || "", { fam: c.fam, size: gm, w: c.w - 2 * pad, x0: pad, y0: y, lh: 1.35 }, c); B = beispiele(gb);
        if (m.h + (B.h ? B.h + 8 : 0) <= ziel) break;
      }
    }
    const bsH = B.h, bsSvg = B.svg;
    const natur = y + m.h + (bsH ? bsH + 8 : 0) + pad;
    const H = d.hoehe === "inhalt" ? natur : Math.max(natur, nutzHoehe(c));
    // Merksatz und Beispiele im freien Raum senkrecht verteilen
    const frei = H - natur, my = y + frei * .35;
    let svg = S.rect(.6, .6, c.w - 1.2, H - 1.2, { farbe: rand, fill, d: 1.2, rx: 6 });
    svg += inhalt + S.g(0, my - y, m.svg);
    if (bsH) { const by = my + m.h + 8; svg += S.rect(pad, by, c.w - 2 * pad, bsH, { farbe: "none", fill: "#ffffff", rx: 3 }) + S.g(0, by, bsSvg); }
    return { h: H, svg };
  },
});
})();
