/* Arbeitsblatt – Lesehilfe als Differenzierung
   Silbenbögen, Silben farbig (blau/rot), Silbenpunkte, Vokale („Silbenkönige“) mit Punkt oder farbig.
   Fachlicher Hintergrund (Brügelmann 2025, Auswertung der Studien zur farbigen Silbengliederung): Farbwechsel hilft nur
   manchen Kindern und stört andere – daher nur gezielt für einzelne Kinder (eigene Fassung des Blatts), vor allem
   in der Übergangsphase zum flüssigen Lesen und bei Wörtern mit drei und mehr Silben. Bögen, Lücken und Trennzeichen
   sind in der Legasthenieförderung seit Langem üblich. */
(() => {
"use strict";
const BLAU = "#1f5fd1", ROT = "#d6332b", KOENIG = "#d6332b";
const VOKAL = /[aeiouäöüy]/i, WORT = /([A-Za-zÄÖÜäöüß]+)/;
// Silbenkönig: der Vokal bzw. Zwielaut einer Silbe (au, ei, eu, äu, ai, ie zählen als ein König)
const KOENIG_RE = /(äu|au|ei|ai|eu|ie|aa|ee|oo|[aeiouäöüy])/i;
let zaehler = 0;

// Ein Wort bleibt ein Stück (damit die Grundschrift ihre verbundenen Buchstabenformen behält);
// die Abschnitte (Silben, Vokale, Farben) werden als Liste mitgegeben und beim Zeichnen ausgewertet.
function wortRuns(wort, basis, lh) {
  const sil = AB.silben(wort), lang = sil.length >= (lh.ab || 2), segs = [];
  sil.forEach((s, k) => {
    const sb = lh.boegen && lang ? "s" + (++zaehler) : undefined;
    const silbenFarbe = lh.farbe && lang ? (k % 2 ? ROT : BLAU) : null;
    const m = KOENIG_RE.exec(s);
    if (lh.vokale === "rot" || lh.vokale === "rotblau") {
      for (const ch of s) segs.push({ t: ch, farbe: VOKAL.test(ch) ? ROT : lh.vokale === "rotblau" ? BLAU : silbenFarbe, sb });
    } else if (lh.vokale === "punkt" && m) {
      if (m.index) segs.push({ t: s.slice(0, m.index), farbe: silbenFarbe, sb });
      segs.push({ t: m[0], farbe: silbenFarbe, vp: KOENIG, sb });
      if (m.index + m[0].length < s.length) segs.push({ t: s.slice(m.index + m[0].length), farbe: silbenFarbe, sb });
    } else segs.push({ t: s, farbe: silbenFarbe, sb });
    if (lh.trenn && lang && k < sil.length - 1) segs.push({ t: "·", farbe: "#9aa3ad" });
  });
  return [{ ...basis, t: segs.map(x => x.t).join(""), lh: segs }];
}
function lesehilfeRuns(runs, lh) {
  const out = [];
  for (const r of runs) {
    // Lösungen, Lücken, Kästchen, farbige oder schon gegliederte Texte bleiben unverändert
    if (r.nl || r.t == null || r.loes != null || r.farbe || r.bogen || r.grau || r.luecke != null || r.box != null) { out.push(r); continue; }
    const basis = { ...r }; delete basis.t;
    for (const teil of String(r.t).split(WORT)) {
      if (!teil) continue;
      if (WORT.test(teil) && VOKAL.test(teil)) out.push(...wortRuns(teil, basis, lh));
      else out.push({ ...basis, t: teil });
    }
  }
  return out;
}
/* Einstellung eines Blatts → Lesehilfe (oder null) */
function lesehilfeVon(doc, b, anweisung) {
  const s = doc?.s; if (!s?.lh) return null;
  const lh = { boegen: !!s.lh.boegen, farbe: !!s.lh.farbe, trenn: !!s.lh.trenn, vokale: s.lhVokale || "aus", ab: +s.lhAb || 2 };
  if (!lh.boegen && !lh.farbe && !lh.trenn && lh.vokale === "aus") return null;
  if (b?.lhAus) return null;
  if (anweisung && !s.lh.anw) return null;
  return lh;
}
AB.lesehilfeRuns = lesehilfeRuns;
AB.lesehilfeVon = lesehilfeVon;
})();
