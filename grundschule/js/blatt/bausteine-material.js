/* Materialblätter (Praxis Grundschule 4/2025 u. a.): fertige Kopiervorlagen als ganze Seite oder Teilbreite */
(() => {
"use strict";
const { S, baustein } = AB;
/* Seitenangaben aus dem Buch („S. 6 …“, „(S. 12)“) nie im Namen zeigen */
const ohneSeite = t => String(t).replace(/^S\.\s*\d+(\s*[–-]\s*\d+)?\s+/, "").replace(/\s*[(,]\s*S\.\s*\d+(\s*[–-]\s*\d+)?\)?/g, "").trim();
AB.ohneSeite = ohneSeite;
{
  const MAT = () => AB.MATERIAL || [];
  /* Reflexionskarten: 4 Sätze (Variante 1/2, beige/blau) mit je 8 gleichen Seiten – in der Auswahl nur einmal, Variante und Farbe als Einstellung */
  const REF_SAETZE = [["1", "beige"], ["2", "beige"], ["1", "blau"], ["2", "blau"]];
  const refInfo = id => { const i = MAT().findIndex(m => m[0] === id), m = MAT()[i]; if (!m || !/^Reflexionskarten/.test(m[1])) return null;
    const erste = MAT().findIndex(x => /^Reflexionskarten/.test(x[1])), k = i - erste; return { erste, seite: k % 8, satz: Math.floor(k / 8) }; };
  /* Gruppen der Daten → Bereiche: Duden-Textaufgaben in einen Bereich (plus Lösungen), Reflexionskarten nur Satz 1 */
  const bereichVon = g => /^Textaufgaben .*Lösungen$/.test(g) ? "Textaufgaben Kl. 4 (Duden): Lösungen"
    : /^Textaufgaben /.test(g) ? "Textaufgaben Kl. 4 (Duden)"
    : /^Reflexionskarten/.test(g) ? "Reflexionskarten"
    : g === "Lineal-Vorlage" ? "Meter-Lineal" : g;
  const REIHE = ["Zauberhafter Schulstart", "Das bin ich", "Reflexionskarten", "Zählprinzipien", "Meter-Lineal", "Textaufgaben Kl. 4 (Duden)", "Textaufgaben Kl. 4 (Duden): Lösungen", "Schrifterwerb", "Ohne Sprache sprechen", "Nachhaltig von Anfang an"];
  AB.materialBereiche = () => {
    const g = new Map();
    MAT().forEach(m => { const r = refInfo(m[0]); if (r && r.satz) return; const b = bereichVon(m[1]); if (!g.has(b)) g.set(b, []); g.get(b).push([m[0], r ? m[2].replace(/:.*/, "") : ohneSeite(m[2])]); });
    return [...g].sort((a, b) => (REIHE.indexOf(a[0]) + 1 || 99) - (REIHE.indexOf(b[0]) + 1 || 99));
  };
  /* ältere Blätter mit Satz 2–4 auf Seite + Variante/Farbe umstellen */
  const norm = d => { const r = refInfo(d.blatt); if (!r) return; if (!r.satz) { d.rv ??= "1"; d.rf ??= "beige"; return; } const [v, f] = REF_SAETZE[r.satz]; d.rv ??= v; d.rf ??= f; d.blatt = MAT()[r.erste + r.seite][0]; };
  const istRef = d => { norm(d); return !!refInfo(d.blatt); };
  const echtesBlatt = d => { const r = refInfo(d.blatt); if (!r) return d.blatt;
    const s = Math.max(0, REF_SAETZE.findIndex(([v, f]) => v === (d.rv || "1") && f === (d.rf || "beige")));
    return MAT()[r.erste + s * 8 + r.seite]?.[0] || d.blatt; };
  baustein("material", {
    name: "Materialblatt", kat: "material", ic: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",
    such: "material kopiervorlage praxis grundschule duden textaufgaben lineal meterlineal das bin ich zählprinzipien schrifterwerb müll mülltagebuch bingo memory sprechen tätigkeitskarten kennenlernspiele sitzpositionen elternbrief meisenfutter selbsteinschätzung beobachtung dokumentation kindermeilen wasser sparen reflexionskarten",
    neu: () => ({ blatt: "m01", breite: 100 }),
    f: [{ t: "katwahl", k: "blatt", l: "Materialblatt", o: () => AB.materialBereiche() },
      { t: "wahl", k: "rv", l: "Variante", o: [["1", "Variante 1"], ["2", "Variante 2"]], wenn: istRef },
      { t: "wahl", k: "rf", l: "Farbe", o: [["beige", "Beige"], ["blau", "Blau"]], wenn: istRef },
      { t: "zahl", k: "breite", l: "Breite (%)", min: 20, max: 100, step: 5 }],
    render(d, c) {
      norm(d);
      const id = echtesBlatt(d), m = MAT().find(x => x[0] === id) || MAT()[0]; if (!m) return { h: 10, svg: "" };
      const s = c.doc?.s || {}, M = AB.masse ? AB.masse(s) : { W: 210, H: 297 }, rand = (s.rand ?? 14) + (s.loch ? 6 : 0);
      const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
      const frei = M.H - 2 * rand - kopfH - 4;
      let w = c.w * Math.min(100, d.breite || 100) / 100, h = w * m[3];
      if (h > frei) { h = frei; w = h / m[3]; }
      return { h, svg: S.bild("bilder/praxis/" + m[0] + ".webp", (c.w - w) / 2, 0, w, h) };
    },
  });
}
})();
