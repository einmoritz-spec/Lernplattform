/* Arbeitsblatt – Kunst: Technikkarte
   Ein Verfahren in vier bis sechs Schritten, je Schritt ein Bild und ein kurzer Satz. Für den Tisch, die Tafel oder das Blatt.
   Zeichnungen: eigene (tools/kunst_technik.py). Reihenfolge und Handgriffe: Belege auf der Themenseite Kunst → Drucken. */
(() => {
"use strict";
const { txt, satz, S, FARBE, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const BD = "bilder/kunst/technik/", VH = 330 / 480;
/* je Technik: Name, Material, Schritte [Bild, Satz] */
const TK = {
  moosgummi: { n: "Moosgummidruck", m: "Moosgummi, dicke Pappe, Schere, Kleber, Druckfarbe, Glasplatte, Walze, Papier", s: [
    ["form-schneiden", "Zeichne deine Form auf Moosgummi. Schneide sie aus."], ["aufkleben", "Klebe die Form fest auf die Pappe."], ["auswalzen", "Rolle wenig Farbe dünn aus."],
    ["einwalzen", "Rolle die Farbe auf deine Form."], ["abreiben", "Lege Papier darauf. Halte es fest und reibe."], ["abziehen", "Zieh das Papier an einer Ecke langsam ab."]] },
  material: { n: "Materialdruck", m: "Verpackungen und Reste mit Muster, Druckfarbe, Glasplatte, Walze, Schmierpapier, Papier", s: [
    ["material-suchen", "Suche Dinge, die ein Muster haben."], ["auswalzen", "Rolle wenig Farbe dünn aus."], ["material-einfaerben", "Rolle die Farbe auf dein Material."],
    ["material-drucken", "Probiere auf Schmierpapier. Drücke fest."], ["material-bild", "Drucke dein Bild aus vielen Mustern."], ["trocknen", "Hänge deinen Druck zum Trocknen auf."]] },
  monotypie: { n: "Monotypie", m: "Glasplatte, Druckfarbe, Walze, dünnes Papier, Bleistift", s: [
    ["auswalzen", "Rolle wenig Farbe dünn aus."], ["papier-auflegen", "Lege das Papier vorsichtig auf die Farbe."], ["rueckseite-zeichnen", "Zeichne auf die Rückseite. Stütze die Hand nicht auf."], ["monotypie-abziehen", "Zieh das Papier ab. Diesen Druck gibt es nur einmal."]] },
  milchtuete: { n: "Milchtütendruck", m: "leere, saubere Milchtüte, spitzer Bleistift oder Holzspieß, Druckfarbe, Glasplatte, Walze, dünnes Papier, Löffel", s: [
    ["ritzen", "Ritze dein Bild in die glänzende Innenseite."], ["auswalzen", "Rolle wenig Farbe dünn aus."], ["tuete-einwalzen", "Rolle die Farbe auf die Milchtüte."],
    ["tuete-abreiben", "Lege Papier darauf. Reibe mit Hand oder Löffel."], ["tuete-abziehen", "Zieh das Papier an einer Ecke langsam ab."], ["tuete-trocknen", "Hänge deinen Druck zum Trocknen auf."]] },
};
const TK_M = "Du brauchst:", tk = d => TK[d.tech] || TK.moosgummi;
baustein("technikkarte", {
  name: "Technikkarte", kat: "material", versteckt: true, ohneBeispiel: true, such: "kunst drucken druck moosgummi moosgummidruck materialdruck monotypie milchtüte milchtütendruck stempel walze anleitung schritte bilder",
  ic: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  neu: () => ({ tech: "moosgummi", sp: 2, gr: 84, text: true, titel: true, mat: true }),
  f: [
    { t: "wahl", k: "tech", l: "Technik", o: Object.entries(TK).map(([k, v]) => [k, v.n]) },
    { t: "zahl", k: "sp", l: "Bilder nebeneinander", min: 1, max: 3 },
    { t: "zahl", k: "gr", l: "Bildgröße (%)", min: 50, max: 100, step: 2 },
    { t: "an", k: "titel", l: "Name der Technik", standard: true },
    { t: "an", k: "mat", l: "Materialliste", standard: true },
    { t: "an", k: "text", l: "Sätze zu den Bildern", standard: true },
    { t: "lang", k: "saetze", l: "Eigene Sätze (je Zeile ein Schritt; leer = Vorgabe)", zeilen: 6, wenn: d => d.text !== false },
  ],
  render(d, c) {
    const t = tk(d), sp = Math.max(1, Math.min(3, +d.sp || 2)), gap = 6, br = [], eigen = String(d.saetze || "").split("\n");
    const gr = Math.max(50, Math.min(100, +d.gr || 84)) / 100, seit = sp === 1 && d.text !== false, cw = (c.w - gap * (sp - 1)) / sp, bw = (sp === 1 ? (seit ? c.w * .5 : c.w) : cw) * gr, bh = bw * VH;
    let s = "", y = 0;
    const setze = (text, x, w, size, y0) => T(text, { w, fam: c.fam, size, x0: x, y0, lh: 1.25 }, c);
    if (d.titel !== false) { const q = setze(`**${t.n}**`, 0, c.w, c.size * 1.25, 0); s += q.svg; y = q.h + 2; }
    if (d.mat !== false) { const q = setze(`**${TK_M}** ${t.m}`, 0, c.w, c.size * .9, y); s += q.svg; y += q.h + 3.5; }
    for (let i = 0; i < t.s.length; i += sp) {
      let zh = 0;
      t.s.slice(i, i + sp).forEach(([bild, vor], j) => {
        const x = j * (cw + gap), nr = i + j + 1;
        s += S.bild(BD + bild + ".svg", x, y, bw, bh) + S.rect(x, y, bw, bh, { farbe: "#8a97a3", d: .3, rx: 2.4 });
        s += S.kreis(x + 6, y + 6, 4.3, { fill: "#fff", farbe: "#222", d: .55 }) + txt(x + 6, y + 8.1, String(nr), { fam: c.fam, size: 16, anchor: "mitte" });
        let h = bh;
        if (d.text !== false) {
          const satzE = (eigen[i + j] || "").trim() || vor;
          if (seit) { const p = setze(satzE, 0, c.w - bw - 8, c.size, 0); s += S.g(x + bw + 8, y + Math.max(0, (bh - p.h) / 2), p.svg); h = Math.max(bh, p.h); }
          else { const p = setze(satzE, x, cw, c.size, y + bh + 1.4); s += p.svg; h = bh + 1.4 + p.h; }
        }
        zh = Math.max(zh, h);
      });
      y += zh + 4.5; br.push(y - 2.2);
    }
    return { h: y - 4.5, svg: s, br: br.slice(0, -1) };
  },
});
AB.festeTexte = [...(AB.festeTexte || []), TK_M, ...Object.values(TK).flatMap(t => [t.n, t.m, ...t.s.map(x => x[1])])];

/* ---------- Im Editor: Kunst → Drucken ---------- */
AB.themenBausteine ||= [];
const ic = AB.B.technikkarte.ic;
AB.themenBausteine.push({ fach: "kunst", fachName: "Kunst", thema: "drucken", themaName: "Drucken", eintraege: Object.entries(TK).map(([k, v]) => ({ name: "Technikkarte: " + v.n, typ: "technikkarte", ic, d: { tech: k } })) });
})();
