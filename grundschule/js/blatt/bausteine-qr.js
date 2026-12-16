/* Arbeitsblatt – QR-Code: eigener Link oder „Vorlesen“ (Portal-Seite liest den Text mit der Sprachausgabe des Geräts vor).
   Plan: plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 8. Erzeugt offline mit qrcode-lib.js (MIT). */
(() => {
"use strict";
const { satz, S, FARBE, r2, baustein } = AB;
const SPRACHEN = [["de", "Deutsch"], ["en", "Englisch"], ["tr", "Türkisch"], ["ar", "Arabisch"], ["uk", "Ukrainisch"], ["ru", "Russisch"], ["fa", "Persisch"], ["pl", "Polnisch"]];
/* Adresse des Portals: online die eigene, lokal (Entwicklung, exe) die veröffentlichte Seite */
const basis = () => /^https:/.test(location.protocol) && !/localhost|127\.0\.0\.1/.test(location.host) ? location.origin + location.pathname : "https://einmoritz-spec.github.io/Lernplattform/grundschule/";
function inhalt(d) {
  if (d.ziel === "vorlesen") return (d.text || "").trim() ? `${basis()}#/vorlesen?l=${d.sprache || "de"}&t=${encodeURIComponent(d.text.trim())}` : "";
  const u = (d.url || "").trim(); return u ? (/^[a-z]+:/i.test(u) ? u : "https://" + u) : "";
}
function matrix(text) {
  if (typeof qrcode !== "function") return null;
  qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
  const q = qrcode(0, "M"); q.addData(text, "Byte"); q.make();
  const n = q.getModuleCount(), m = [];
  for (let y = 0; y < n; y++) { m.push([]); for (let x = 0; x < n; x++) m[y].push(q.isDark(y, x)); }
  return m;
}
baustein("qr", {
  name: "QR-Code", kat: "text", ic: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2",
  such: "qr code link vorlesen lösung handy tablet daz sprachausgabe",
  neu: () => ({ ziel: "vorlesen", url: "", text: "", sprache: "de", groesse: 28, align: "links", unter: "" }),
  anw: "",
  f: [{ t: "wahl", k: "ziel", l: "Der Code öffnet", o: [["vorlesen", "Vorlesen"], ["link", "Link"]] },
    { t: "lang", k: "text", l: "Text zum Vorlesen", zeilen: 4, wenn: d => d.ziel === "vorlesen" },
    { t: "wahl", k: "sprache", l: "Sprache der Stimme", o: SPRACHEN, wenn: d => d.ziel === "vorlesen" },
    { t: "text", k: "url", l: "Adresse", wenn: d => d.ziel === "link" },
    { t: "zahl", k: "groesse", l: "Größe (mm)", min: 15, max: 70, step: 1 },
    { t: "wahl", k: "align", l: "Ausrichtung", o: [["links", "Links"], ["mitte", "Mitte"], ["rechts", "Rechts"]] },
    { t: "text", k: "unter", l: "Beschriftung" }],
  render(d, c) {
    const g = Math.max(15, Math.min(70, d.groesse || 28)), xx = d.align === "mitte" ? (c.w - g) / 2 : d.align === "rechts" ? c.w - g : 0;
    const text = inhalt(d), m = text && matrix(text);
    let svg;
    if (!m) {
      svg = S.rect(xx, 0, g, g, { farbe: FARBE.hell, strich: "2 1.5", fill: "#f7f8fa" });
    } else {
      const n = m.length, rand = 2, z = g / (n + 2 * rand);
      let p = "";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) p += `M${r2(xx + (x + rand) * z)} ${r2((y + rand) * z)}h${r2(z)}v${r2(z)}h-${r2(z)}z`;
      svg = `<rect x="${r2(xx)}" y="0" width="${r2(g)}" height="${r2(g)}" fill="#fff"/><path d="${p}" fill="#000" shape-rendering="crispEdges"/>`;
    }
    let h = g;
    const unter = d.unter || "";
    if (unter) { const s = satz(unter, { w: Math.max(g, 40), size: c.size * .8, fam: c.fam, align: d.align === "rechts" ? "rechts" : d.align === "mitte" ? "mitte" : "links", x0: d.align === "rechts" ? c.w - Math.max(g, 40) : d.align === "mitte" ? (c.w - Math.max(g, 40)) / 2 : 0, y0: g + 1.5 }); svg += s.svg; h += s.h + 1.5; }
    return { h, svg };
  },
});
})();
