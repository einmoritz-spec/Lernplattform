/* Materialblätter (Praxis Grundschule 4/2025): fertige Kopiervorlagen als ganze Seite oder Teilbreite */
(() => {
"use strict";
const { S, baustein } = AB;
/* Seitenangaben aus dem Buch („S. 6 …“, „(S. 12)“) nie im Namen zeigen */
const ohneSeite = t => String(t).replace(/^S\.\s*\d+(\s*[–-]\s*\d+)?\s+/, "").replace(/\s*[(,]\s*S\.\s*\d+(\s*[–-]\s*\d+)?\)?/g, "").trim();
AB.ohneSeite = ohneSeite;
{
  const MAT = () => AB.MATERIAL || [];
  const OPT = () => { const g = new Map(); MAT().forEach(m => { if (!g.has(m[1])) g.set(m[1], []); g.get(m[1]).push([m[0], ohneSeite(m[2])]); }); return [...g]; };
  baustein("material", {
    name: "Materialblatt", kat: "material", ic: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",
    such: "material kopiervorlage praxis grundschule duden textaufgaben lineal meterlineal das bin ich zählprinzipien schrifterwerb müll mülltagebuch bingo memory sprechen tätigkeitskarten kennenlernspiele sitzpositionen elternbrief meisenfutter selbsteinschätzung beobachtung dokumentation kindermeilen wasser sparen",
    neu: () => ({ blatt: "m01", breite: 100 }),
    f: [{ t: "katwahl", k: "blatt", l: "Materialblatt", o: OPT }, { t: "zahl", k: "breite", l: "Breite (%)", min: 20, max: 100, step: 5 }],
    render(d, c) {
      const m = MAT().find(x => x[0] === d.blatt) || MAT()[0]; if (!m) return { h: 10, svg: "" };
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
