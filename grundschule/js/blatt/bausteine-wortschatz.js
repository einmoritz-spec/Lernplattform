/* Arbeitsblatt – Begriffskarten aus dem Wortschatz (Wortschatz-Browser: Themenseite und Burger „Wortschatz“).
   Karten füllen die Seite als Raster (1–20 pro Seite); geschnitten wird nur innen (Blatt halbieren, vierteln …),
   Schrift und Bild wachsen mit der Kartengröße. Eigene Karten: je Zeile „Wort | Erklärung | Bild | Quelle“. */
(() => {
"use strict";
const { satz, txtBreite, S, FARBE, PT, r2, baustein } = AB;
const ARTIKEL = { der: "#2d6cdf", die: "#d22f27", das: "#23935a" };
const RASTER = { 1: [1, 1], 2: [1, 2], 4: [2, 2], 6: [2, 3], 8: [2, 4], 9: [3, 3], 12: [3, 4], 16: [4, 4], 20: [4, 5] };
const INHALT = [["wort", "Wort"], ["wortbild", "Wort + Bild"], ["worterkl", "Wort + Erklärung"], ["alles", "Wort, Bild, Erklärung"], ["raten", "Rätselkarte"]];

const karten = d => String(d.karten || "").split("\n").map(z => z.trim()).filter(Boolean).map(z => {
  const [w, e = "", bild = "", q = ""] = z.split("|").map(s => s.trim());
  const m = w.match(/^(der|die|das)\s+(.+)$/i);
  return { art: m ? m[1].toLowerCase() : "", w: m ? m[2] : w, e, bild, q };
});
function seitenHoehe(c) {
  const st = c.doc?.s || {}, M = AB.masse ? AB.masse(st) : { W: 210, H: 297 }, rand = st.rand ?? 14;
  const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
  return M.H - 2 * rand - (st.seitenzahl ? 4 : 0) - (st.loch && st.lochSeite === "oben" ? Math.max(0, (st.heft ?? 25) - rand) : 0) - 1.2 - (kopfH ? kopfH + 5 : 0);
}
/* größte Schrift, mit der der Text in w × h passt */
function passend(runs, o, wMax, hMax, gr, klein) {
  for (let s = gr; s >= klein; s *= .93) { const r = satz(runs, { ...o, size: s, w: wMax }); if (r.h <= hMax) return { ...r, size: s }; }
  return { ...satz(runs, { ...o, size: klein, w: wMax }), size: klein };
}

/* Feste Zonen je Karte (alle Karten eines Bogens gleich aufgebaut): Bild – Wort – Erklärung */
const wortRunsVon = (k, d) => [...(k.art ? [{ t: k.art + " ", farbe: d.artikel !== false ? ARTIKEL[k.art] : FARBE.grau }] : []), { t: k.w, b: true }];
/* größte Wortschrift, bei der das Wort in eine Zeile passt */
function wortGroesse(k, iw, max, d, c) {
  let sz = Math.max(max, c.size);
  for (; sz >= c.size * .7; sz *= .94) if (satz(wortRunsVon(k, d), { fam: c.fam, size: sz, w: iw, x0: 0, y0: 0, align: "mitte", lh: 1.2 }).h <= sz * PT * 1.35) break;
  return sz;
}
const masse = (W, H, d, k, mitBildZone) => {
  const pad = Math.max(3.5, Math.min(W, H) * .07), iw = W - 2 * pad, mitErkl = ["worterkl", "alles", "raten"].includes(d.inhalt);
  const qH = d.quelle !== false && k.q ? 3.5 : 0, innenH = H - 2 * pad - qH;
  return { pad, iw, mitErkl, qH, innenH, wortMax: Math.min(innenH * (mitErkl ? .15 : mitBildZone ? .22 : .32), iw * .3) / PT };
};
function karte(k, W, H, d, c, mitBildZone, wortSz) {
  const { pad, iw, mitErkl, qH, innenH } = masse(W, H, d, k, mitBildZone), raten = d.inhalt === "raten";
  const bildH = mitBildZone ? innenH * (mitErkl ? .42 : .62) : 0;
  /* Wort: eine Zeile, so groß wie es passt */
  const wort = raten ? null : satz(wortRunsVon(k, d), { fam: c.fam, size: wortSz, w: iw, x0: pad, y0: 0, align: "mitte", lh: 1.2 });
  const wortZone = raten ? Math.max(10, innenH * .14) : (wort ? wort.h : 0);
  const erklZone = innenH - bildH - wortZone - (bildH ? 3 : 0) - 3;
  let erkl = null;
  if (mitErkl && k.e) erkl = passend(k.e, { fam: c.fam, align: "mitte", x0: pad, y0: 0, lh: 1.3 }, iw, erklZone,
    Math.max(c.size * .8, Math.min(c.size * 1.35, innenH / PT * .06)), c.size * .62);
  let svg = "", y = pad;
  if (!mitErkl && !bildH) y = pad + (innenH - wortZone) / 2;   // nur Wort: mittig
  if (bildH) { if (k.bild) svg += S.bild(k.bild, pad, y, iw, bildH); y += bildH + 3; }
  if (raten) {
    if (erkl) svg += `<g transform="translate(0 ${r2(y + (erklZone - erkl.h) / 2)})">${erkl.svg}</g>`;
    const ly = pad + innenH - 2; svg += S.linie(pad + iw * .15, ly, W - pad - iw * .15, ly, { d: .35, farbe: FARBE.grau });
  } else {
    if (wort) { svg += `<g transform="translate(0 ${r2(y)})">${wort.svg}</g>`; y += wortZone + 3; }
    if (erkl) svg += `<g transform="translate(0 ${r2(y)})">${erkl.svg}</g>`;
  }
  if (qH) svg += AB.txt(W - pad, H - pad + .4, k.q, { fam: c.fam, size: 5, farbe: "#8b95a1", anchor: "rechts", ohneTx: true, ohneHilfe: true });
  return svg;
}

baustein("begriffskarten", {
  name: "Begriffskarten", kat: "text", ic: "M3 5h8v6H3zM13 5h8v6h-8zM3 13h8v6H3zM13 13h8v6h-8zM5 8h4M15 8h4",
  such: "begriffskarten wortschatz fachbegriffe begriffe wortkarten bildkarten rätselkarten glossar wörterbuch",
  neu: () => ({ karten: "der Frosch | Amphibie mit glatter Haut\ndie Kröte | kräftige Amphibie mit warziger Haut", inhalt: "worterkl", proSeite: "8", artikel: true, schnitt: true, quelle: true }),
  f: [{ t: "lang", k: "karten", l: "Karten (je Zeile: Wort | Erklärung | Bild | Quelle)", zeilen: 6 },
    { t: "wahl", k: "inhalt", l: "Inhalt", o: INHALT },
    { t: "wahl", k: "proSeite", l: "Karten pro Seite", o: Object.keys(RASTER).map(n => [n, n]) },
    { t: "an", k: "artikel", l: "Artikelfarben (der blau, die rot, das grün)", standard: true },
    { t: "an", k: "schnitt", l: "Schnittlinien", standard: true },
    { t: "an", k: "quelle", l: "Quelle auf der Karte", standard: true }],
  blatt: () => ({ titel: "", kopf: {}, format: "hoch" }),   // reiner Kartenbogen: ohne Blattkopf
  render(d, c) {
    const l = karten(d);
    if (!l.length) return { h: 10, svg: AB.txt(0, 6, "Karten eintragen", { fam: c.fam, size: c.size, farbe: FARBE.grau }) };
    const ps = RASTER[d.proSeite] ? +d.proSeite : 8, [C, R] = RASTER[ps], Hp = seitenHoehe(c);
    const cw = c.w / C, ch = Hp / R;
    const bildZone = ["wortbild", "alles", "raten"].includes(d.inhalt) && l.some(k => k.bild);
    let svg = ""; const br = [];
    const strich = { strich: "1.6 1.2", d: .3, farbe: "#9aa5a0" };
    for (let p = 0; p * ps < l.length; p++) {
      const y0 = p * Hp, teil = l.slice(p * ps, p * ps + ps);
      if (p) br.push(y0);
      /* eine Wortgröße für den ganzen Bogen: die kleinste, die bei allen Karten in eine Zeile passt */
      const wsz = Math.min(...teil.map(k => { const m = masse(cw, ch, d, k, bildZone); return wortGroesse(k, m.iw, m.wortMax, d, c); }));
      teil.forEach((k, i) => {
        const x = (i % C) * cw, y = y0 + Math.floor(i / C) * ch;
        svg += `<g transform="translate(${r2(x)} ${r2(y)})">${karte(k, cw, ch, d, c, bildZone, wsz)}</g>`;
      });
      if (d.schnitt !== false) {   // nur innen schneiden: Linien zwischen den Karten, bis an den Rand
        for (let i = 1; i < C; i++) svg += S.linie(i * cw, y0, i * cw, y0 + Hp, strich);
        for (let j = 1; j < R; j++) svg += S.linie(0, y0 + j * ch, c.w, y0 + j * ch, strich);
      }
    }
    return { h: Math.ceil(l.length / ps) * Hp, svg, br };
  },
});
})();
