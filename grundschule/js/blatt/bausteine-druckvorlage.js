/* Arbeitsblatt – Druckvorlagen: fertige PDF-Seiten, die unverändert und in voller Größe gedruckt werden (z. B. ein Memory zu einem Bilderbuch).
   Jede Seite füllt ein ganzes Blatt Papier; Kopf, Rand, Seitenzahl und Quellenzeile des Arbeitsblatts bleiben weg (layout.js, r.vorlage).
   Die Vorlagen selbst stehen in druckvorlagen-daten.js (Verlagsmaterial: nur mit Code). Neue Vorlage eintragen: plan/DRUCKVORLAGEN.md. */
(() => {
"use strict";
const { txt, S, FARBE, baustein } = AB;
const DV = AB.DRUCKVORLAGEN || {};
const IC = "M7 3h11v14H7zM4 7v14h11M10 7h5M10 11h5";
/* Seitenfolge; ohne Anleitung fällt im Duplexdruck das ganze Blatt weg (Vorder- und Rückseite), damit die Paare stimmen */
const folge = (v, beidseitig, mitAnleitung) => {
  const f = beidseitig ? v.duplex : v.normal, weg = n => (v.anleitung || []).includes(n);
  return mitAnleitung ? f : f.filter((n, i) => !weg(beidseitig ? f[i - i % 2] : n));
};
const seite = (v, n) => n == null ? null : { src: `${v.ordner}${n}.webp`, klein: `${v.ordner}${n}-k.webp` };
baustein("druckvorlage", {
  name: "Druckvorlage", kat: "material", versteckt: true, ohneBeispiel: true, druckvorlage: true, ic: IC, such: "druckvorlage original pdf duplex beidseitig",
  unter: d => DV[d.vorlage]?.name || "",   // steht im Bearbeiten-Menü unter dem Namen
  /* herkunftAus: Die Seiten kommen genau wie im Original aufs Papier; „Quelle anzeigen“ lässt sich einschalten */
  neu: () => ({ vorlage: Object.keys(DV)[0] || "", druck: "duplex", anleitung: true, herkunftAus: true }),
  f: [
    { t: "wahl", k: "druck", l: "Druck", gruppe: "aufgabe", o: [["duplex", "Duplex"], ["normal", "Normal"]], std: "duplex" },
    { t: "an", k: "anleitung", l: "Anleitung mitdrucken", standard: true, gruppe: "aufgabe", wenn: d => !!DV[d.vorlage]?.anleitung },
    { t: "info", gruppe: "aufgabe", wenn: d => d.druck !== "normal", l: "Vorder- und Rückseiten wechseln sich ab. Im Druckdialog beidseitig drucken und über die lange Kante spiegeln." },
    { t: "info", gruppe: "aufgabe", wenn: d => d.druck === "normal", l: "Die Seiten in der Reihenfolge der Originaldatei." },
  ],
  render(d, c) {
    const v = DV[d.vorlage]; if (!v) return { h: 10, svg: txt(0, 6, "Diese Druckvorlage gibt es nur mit Code.", { fam: c.fam, size: c.size, farbe: FARBE.grau }) };
    const beidseitig = d.druck !== "normal", vorlage = folge(v, beidseitig, d.anleitung !== false).map(n => seite(v, n));
    /* kleine Übersicht für Bausteinliste und Themenseite; auf dem Blatt zeichnet layout.js die ganzen Seiten */
    const bilder = v.vorschau.map(n => seite(v, n).klein), g = 4, w = (c.w - g * (bilder.length - 1)) / bilder.length, h = w * 297 / 210;
    return { h, vorlage, beidseitig, svg: bilder.map((b, i) => S.bild(b, i * (w + g), 0, w, h) + S.rect(i * (w + g), 0, w, h, { farbe: FARBE.hell })).join("") };
  },
});

/* ---------- In der Bausteinliste beim Thema und als Vorschlag auf der Themenseite ---------- */
AB.themenBausteine ||= [];
for (const [k, v] of Object.entries(DV)) {
  let t = AB.themenBausteine.find(x => x.fach === v.fach && x.thema === v.thema);
  if (!t) AB.themenBausteine.push(t = { fach: v.fach, fachName: v.fachName, thema: v.thema, themaName: v.themaName, eintraege: [] });
  t.eintraege.push({ name: v.name, typ: "druckvorlage", ic: v.ic || IC, such: v.such, d: { vorlage: k } });
}
AB.druckvorlagenFuer = (fach, thema) => Object.entries(DV).filter(([, v]) => v.fach === fach && v.thema === thema).map(([k, v]) => ["druckvorlage", { vorlage: k }, v.name]);
})();
