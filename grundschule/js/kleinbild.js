/* Kleine Vorschaubilder für Kacheln und Raster.
   kleinBild("bilder/x/y.webp") liefert "bilder/_v/x/y.webp", wenn es dazu eine Vorschau gibt
   (Verzeichnis: daten/vorschau.js, erzeugt von tools/vorschau_erzeugen.py), sonst das Original.
   Nur für kleine Anzeigen verwenden – Großansicht, Druck, PDF und Word bleiben beim Original. */
(() => {
  let karte = null;
  const aufbauen = () => {
    karte = new Map();
    const d = window.VORSCHAU_DATEN || {};
    for (const k in d) karte.set(k, new Set(d[k].split("|")));
  };
  window.kleinBild = src => {
    if (typeof src !== "string" || !src.startsWith("bilder/") || src.startsWith("bilder/_v/")) return src;
    if (!karte) aufbauen();
    const i = src.lastIndexOf("/");
    const ordner = i > 6 ? src.slice(7, i) : "";
    const name = src.slice(i + 1);
    if (!karte.get(ordner)?.has(name)) return src;
    return "bilder/_v/" + (ordner ? ordner + "/" : "") + name.replace(/\.[^./]+$/, ".webp");
  };
})();
