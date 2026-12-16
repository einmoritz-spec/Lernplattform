/* Arbeitsblatt – Sachunterricht und Lernen: Forscherbogen, Steckbrief, Nachdenken */
(() => {
"use strict";
/* feste Texte auf dem Blatt – übersetzt in der Blattsprache (tools/sprachen_pruefen.py prüft sie) */
AB.festeTexte = [...(AB.festeTexte || []), "So sieht mein Versuch aus (Zeichnung):", "So hat es mir gefallen:", "So gut hat es geklappt:"];
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, lineatur, LINEATUR } = AB;
const L = FARBE.loes;
const g = (y, inner, x = 0) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const haken = (x, y, f = L) => `<path d="M${r2(x + .7)} ${r2(y + 2)}l1.1 1.2 2-2.6" fill="none" stroke="${f}" stroke-width=".5"/>`;
const chip = (x, y, t, f, o) => { const w = txtBreite(t, o) + 5; return { svg: S.rect(x, y, w, 6.2, { fill: f, farbe: "none", rx: 3.1 }) + txt(x + 2.5, y + 4.4, t, { ...o, farbe: "#fff" }), w }; };

/* =====================================================================
   Forscherbogen – Forscherkreislauf mit Sprachhilfen (Satzanfänge)
   ===================================================================== */
const VERSUCHE = {
  schwimmen: { name: "Schwimmen und Sinken", frage: "Welche Dinge schwimmen, welche sinken?", material: ["Wanne mit Wasser", "Korken", "Löffel aus Metall", "Knete", "Glasmurmel", "Holzklotz", "Apfel", "Stein"],
    spalten: ["schwimmt", "sinkt"], dinge: [["Korken", 0], ["Löffel aus Metall", 1], ["Knete als Kugel", 1], ["Knete als Boot", 0], ["Glasmurmel", 1], ["Holzklotz", 0], ["Apfel", 0], ["Stein", 1]],
    woerter: ["schwimmen", "sinken", "schwer", "leicht", "Material", "Form", "Holz", "Metall"], ergebnis: "Ob etwas schwimmt, hängt vom Material und von der Form ab. Knete sinkt als Kugel, als Boot schwimmt sie." },
  magnet: { name: "Was zieht ein Magnet an?", frage: "Welche Dinge zieht ein Magnet an?", material: ["Magnet", "Büroklammer", "Nagel aus Eisen", "Alufolie", "Holzstück", "Plastiklöffel", "Papier", "Kupferdraht", "Glasmurmel"],
    spalten: ["wird angezogen", "nicht"], dinge: [["Büroklammer", 0], ["Nagel aus Eisen", 0], ["Alufolie", 1], ["Holzstück", 1], ["Plastiklöffel", 1], ["Papier", 1], ["Kupferdraht", 1], ["Glasmurmel", 1]],
    woerter: ["Magnet", "anziehen", "Eisen", "Metall", "Kraft", "Pol"], ergebnis: "Ein Magnet zieht Dinge aus Eisen an. Nicht jedes Metall wird angezogen: Aluminium und Kupfer zum Beispiel nicht." },
  loesen: { name: "Was löst sich in Wasser?", frage: "Welche Stoffe lösen sich in Wasser auf?", material: ["Gläser mit Wasser", "Löffel", "Zucker", "Salz", "Sand", "Mehl", "Reis", "Speiseöl"],
    spalten: ["löst sich", "löst sich nicht"], dinge: [["Zucker", 0], ["Salz", 0], ["Sand", 1], ["Mehl", 1], ["Reis", 1], ["Speiseöl", 1]],
    woerter: ["lösen", "umrühren", "verschwinden", "sichtbar", "Boden", "trüb", "klar"], ergebnis: "Zucker und Salz lösen sich auf: Man sieht sie nicht mehr, kann sie aber schmecken. Sand, Mehl, Reis und Öl lösen sich nicht." },
  luft: { name: "Luft braucht Platz", frage: "Ist ein „leeres“ Glas wirklich leer?", material: ["Glas", "Schüssel mit Wasser", "Taschentuch"], schritte: "Stopfe ein Taschentuch fest in das Glas. Drücke das Glas mit der Öffnung nach unten gerade in das Wasser. Ziehe es gerade wieder heraus.",
    woerter: ["Luft", "Platz", "Wasser", "trocken", "nass", "drücken"], ergebnis: "Das Taschentuch bleibt trocken. Im Glas ist Luft. Sie braucht Platz und lässt das Wasser nicht hinein." },
  verdunsten: { name: "Wasser verdunstet", frage: "Wo verdunstet Wasser schneller: in der Sonne oder im Schatten?", material: ["zwei gleiche Teller", "Wasser", "Messbecher"], schritte: "Gieße in beide Teller gleich viel Wasser. Stelle einen Teller in die Sonne, den anderen in den Schatten. Schaue alle 30 Minuten nach.",
    woerter: ["verdunsten", "Wärme", "Sonne", "Schatten", "schneller", "langsamer"], ergebnis: "In der Sonne verdunstet das Wasser schneller, weil es dort wärmer ist." },
  keimen: { name: "Keimen", frage: "Brauchen Kressesamen Wasser zum Keimen?", material: ["zwei Schalen", "Watte", "Kressesamen", "Wasser"], schritte: "Lege in beide Schalen Watte und streue Kressesamen darauf. Halte die Watte in einer Schale feucht, die andere bleibt trocken. Beobachte einige Tage.",
    woerter: ["Samen", "keimen", "Keimling", "Wurzel", "feucht", "trocken"], ergebnis: "Nur die Samen auf der feuchten Watte keimen. Samen brauchen Wasser zum Keimen." },
  eigen: { name: "Eigener Versuch", frage: "", material: [], woerter: [] },
};
const TEILE = [["frage", "Frage", "#2d6cdf"], ["vermutung", "Vermutung", "#8b5cf6"], ["material", "Material", "#0e9384"], ["durchfuehrung", "Durchführung", "#d97706"], ["beobachtung", "Beobachtung", "#e5484d"], ["ergebnis", "Ergebnis", "#22a35a"]];
const SATZ = { vermutung: "Ich vermute, dass …", beobachtung: "Ich sehe / Ich beobachte, dass …", ergebnis: "Ich habe herausgefunden, dass …" };
baustein("forscherbogen", {
  name: "Forscherbogen", kat: "sache", beispiel: true, such: "versuch experiment protokoll vermutung beobachtung forscherkreislauf sachunterricht",
  ic: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7 15h10",
  neu: () => ({ anw: "Forsche und schreibe auf.", versuch: "schwimmen", modus: "tabelle", teile: TEILE.map(t => t[0]), hilfen: true, wortspeicher: true, kreislauf: true, frageEigen: "", materialEigen: "" }),
  anw: "Forsche und schreibe auf.",
  f: [{ t: "wahl", k: "versuch", l: "Versuch", o: Object.entries(VERSUCHE).map(([k, v]) => [k, v.name]) },
    { t: "text", k: "frageEigen", l: "Forscherfrage", wenn: d => d.versuch === "eigen" },
    { t: "text", k: "materialEigen", l: "Material (mit Komma)", wenn: d => d.versuch === "eigen" },
    { t: "wahl", k: "modus", l: "Aufbau", o: [["protokoll", "Protokoll"], ["tabelle", "Vermutung/Beobachtung-Tabelle"]], wenn: d => !!VERSUCHE[d.versuch]?.dinge },
    { t: "eigen", k: "teile", l: "Abschnitte", wenn: d => d.modus !== "tabelle" || !VERSUCHE[d.versuch]?.dinge, html: d => `<div class="ab-seg mehr raster" style="--sp:3" data-mehrliste="teile">${TEILE.map(([v, n]) => `<button data-v="${v}" class="${(d.teile || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "an", k: "kreislauf", l: "Forscherkreislauf oben zeigen" }, { t: "an", k: "hilfen", l: "Satzanfänge vorgeben" }, { t: "an", k: "wortspeicher", l: "Wortspeicher", wenn: d => (VERSUCHE[d.versuch]?.woerter || []).length }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const v = VERSUCHE[d.versuch] || VERSUCHE.schwimmen, o = { fam: c.fam, size: c.size }, art = linArt(d, c), co = { fam: AB.bs(), size: c.size * .7, b: true };
    const frage = d.versuch === "eigen" ? d.frageEigen : v.frage, material = d.versuch === "eigen" ? String(d.materialEigen || "").split(",").map(s => s.trim()).filter(Boolean) : v.material;
    let y = 0, svg = ""; const br = [];
    if (d.kreislauf !== false) {
      let x = 0; const sch = [["Fragen", "#2d6cdf"], ["Vermuten", "#8b5cf6"], ["Untersuchen", "#d97706"], ["Beobachten", "#e5484d"], ["Auswerten", "#22a35a"]];
      sch.forEach(([t, f], i) => { const ch = chip(x, y, t, f, co); svg += ch.svg; x += ch.w; if (i < sch.length - 1) { svg += `<path d="M${r2(x + 1)} ${r2(y + 3.1)}h3.4m-1.4 -1.3l1.4 1.3-1.4 1.3" fill="none" stroke="#9aa6b2" stroke-width=".35"/>`; x += 6; } });
      svg += `<path d="M${r2(x + 1.5)} ${r2(y + 3.1)}c3 0 3 5.6 -2 5.6H4c-4 0 -4 -2.8 -3 -2.6" fill="none" stroke="#c4ccd4" stroke-width=".3" stroke-dasharray="1 .8"/>`;
      y += 12;
    }
    const kopf = (id) => { const t = TEILE.find(x => x[0] === id); const ch = chip(0, y, t[1], t[2], co); svg += ch.svg; y += 8; };
    const lin = (n, satzAnf, loes) => {
      if (satzAnf && d.hilfen !== false) { svg += txt(0, y + 3, satzAnf, { fam: c.fam, size: c.size * .85, farbe: FARBE.grau }); y += 4.5; }
      const Lz = lineatur(art, c.w, n); svg += g(y, Lz.svg + (c.loes && loes ? AB.loesAufLinien(loes, Lz, art, c) : "")); y += Lz.h + 3;
    };
    const teile = new Set(Array.isArray(d.teile) ? d.teile : TEILE.map(t => t[0]));   // „teile: true“ setzt der Editor beim Teilbarkeits-Test
    // Tabelle Vermutung/Beobachtung
    if (d.modus === "tabelle" && v.dinge) {
      kopf("frage"); const fs = satz([{ t: frage, b: true }], { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += fs.svg; y += fs.h + 3;
      const sw = Math.max(16, txtBreite(v.spalten[0], { ...o, size: c.size * .72 }) + 4), dw = c.w - 4 * sw, zh = 8;
      svg += S.rect(0, y, dw, 2 * zh, { fill: "#eef1f4", d: .3 }) + txt(2, y + zh + 2, "Gegenstand", { ...o, size: c.size * .85, b: true });
      [["Vermutung", "#8b5cf6"], ["Beobachtung", "#e5484d"]].forEach(([n, f], k) => { const x0 = dw + k * 2 * sw; svg += S.rect(x0, y, 2 * sw, zh, { fill: "#eef1f4", d: .3 }) + txt(x0 + sw, y + 5.6, n, { ...o, size: c.size * .8, b: true, anchor: "mitte", farbe: f }); v.spalten.forEach((s, j) => { svg += S.rect(x0 + j * sw, y + zh, sw, zh, { fill: "#f6f8fa", d: .3 }) + txt(x0 + j * sw + sw / 2, y + zh + 5.4, s, { ...o, size: c.size * .7, anchor: "mitte" }); }); });
      y += 2 * zh;
      // Kreuzchen direkt in die Felder – keine zusätzlichen Kästchen; „Beispiel“: erste Zeile mit Vermutung und Beobachtung ausgefüllt
      v.dinge.forEach(([n, l], i) => {
        svg += S.rect(0, y, dw, zh, { d: .3 }) + txt(2, y + 5.6, n, { ...o, size: c.size * .9 });
        for (let k = 0; k < 4; k++) {
          svg += S.rect(dw + k * sw, y, sw, zh, { d: .3 });
          const mx = dw + k * sw + sw / 2, my = y + zh / 2, kreuz = f => `<path d="M${r2(mx - 1.6)} ${r2(my - 1.6)}l3.2 3.2m0 -3.2l-3.2 3.2" fill="none" stroke="${f}" stroke-width=".55" stroke-linecap="round"/>`;
          if (c.beispiel && i === 0 && (k === l || k - 2 === l)) svg += kreuz(FARBE.tinte);
          else if (c.loes && k >= 2 && k - 2 === l) svg += kreuz(L);
        }
        y += zh;
      });
      for (let k = 0; k < 2; k++) { svg += S.rect(0, y, dw, zh, { d: .3 }); for (let j = 0; j < 4; j++) svg += S.rect(dw + j * sw, y, sw, zh, { d: .3 }); y += zh; }
      y += 5; br.push(y - 1);
      kopf("ergebnis"); lin(2, SATZ.ergebnis, v.ergebnis); br.push(y - 1);
    } else {
      for (const [id] of TEILE) {
        if (!teile.has(id)) continue;
        kopf(id);
        if (id === "frage") { if (frage) { const fs = satz([{ t: frage, b: true }], { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += fs.svg; y += fs.h + 3; } else lin(1); }
        else if (id === "vermutung") lin(2, SATZ.vermutung);
        else if (id === "material") {
          if (material.length) { const s = satz(material.map(m => "• " + m).join("    "), { w: c.w, size: c.size * .95, fam: c.fam, y0: y, lh: 1.5 }); svg += s.svg; y += s.h + 3; } else lin(2);
        } else if (id === "durchfuehrung") {
          if (v.schritte && d.versuch !== "eigen") { const s = satz(v.schritte, { w: c.w, size: c.size * .95, fam: c.fam, y0: y }); svg += s.svg; y += s.h + 2; }
          svg += S.rect(0, y, c.w, 42, { d: .3, strich: "1.4 1", rx: 2 }) + AB.labelSprache(3, y + 4.5, "So sieht mein Versuch aus (Zeichnung):", { fam: AB.bs(), size: c.size * .62, farbe: FARBE.grau }, c, c.w - 6).svg; y += 45;
        } else if (id === "beobachtung") lin(2, SATZ.beobachtung);
        else if (id === "ergebnis") lin(2, SATZ.ergebnis, v.ergebnis);
        br.push(y - 1);
      }
    }
    if (d.wortspeicher !== false && (v.woerter || []).length) {
      const s = satz([{ t: "Wortspeicher: ", b: true }, { t: v.woerter.join(" · ") }], { w: c.w - 6, size: c.size * .9, fam: c.fam, x0: 3, y0: y + 2.5 });
      svg += S.rect(0, y, c.w, s.h + 5, { fill: "#fff8de", farbe: "#e0a400", d: .35, rx: 2 }) + s.svg; y += s.h + 8;
    }
    return { h: Math.max(0, y - 3), svg, br };
  },
});

/* =====================================================================
   Steckbrief – Tier, Pflanze, Ich, Buch
   ===================================================================== */
const STECK = {
  tier: { name: "Tier", titel: "Tier-Steckbrief", felder: [["Name", 1], ["So sieht es aus", 2], ["Größe und Gewicht", 1], ["Das frisst es", 1], ["Hier lebt es", 1], ["Feinde", 1], ["Das finde ich besonders", 2]] },
  pflanze: { name: "Pflanze", titel: "Pflanzen-Steckbrief", felder: [["Name", 1], ["Blüte (Farbe, Form)", 1], ["Blätter", 1], ["Hier wächst sie", 1], ["Blütezeit", 1], ["Das finde ich besonders", 2]] },
  ich: { name: "Ich", titel: "Das bin ich", felder: [["Name", 1], ["Alter", 1], ["Hier wohne ich", 1], ["Meine Hobbys", 1], ["Mein Lieblingsessen", 1], ["Das kann ich gut", 2]] },
  buch: { name: "Buch", titel: "Buch-Steckbrief", felder: [["Titel", 1], ["Autorin / Autor", 1], ["Hauptfiguren", 1], ["Darum geht es", 3], ["Meine Lieblingsstelle", 2]], sterne: true },
};
baustein("steckbrief", {
  name: "Steckbrief", kat: "sache", such: "steckbrief tier pflanze ich buch vorstellen portrait",
  ic: "M4 5h16v14H4zM7 9h4v6H7zM13 9h4M13 12h4M13 15h3",
  neu: () => ({ art: "tier", name: "", bild: true }),
  f: [{ t: "wahl", k: "art", l: "Art", o: Object.entries(STECK).map(([k, v]) => [k, v.name]) }, { t: "text", k: "name", l: "Name vorgeben (frei lassen = selbst eintragen)" }, { t: "an", k: "bild", l: "Platz für ein Bild" }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const s = STECK[d.art] || STECK.tier, o = { fam: c.fam, size: c.size }, art = linArt(d, c), bw = d.bild !== false ? Math.min(62, c.w * .36) : 0, bh = bw * 1.15;
    let y = 0, svg = "";
    svg += txt(0, y + 6, s.titel, { ...o, size: c.size * 1.25, b: true }); y += 10;
    const y0 = y;
    if (bw) svg += S.rect(0, y0, bw, bh, { d: .35, strich: "1.4 1", rx: 2 }) + txt(bw / 2, y0 + bh / 2 + 1, d.art === "ich" ? "Hier ist mein Bild" : "Bild", { fam: AB.bs(), size: 8, farbe: "#b6bcc4", anchor: "mitte" });
    s.felder.forEach(([f, n], i) => {
      const daneben = bw && y < y0 + bh - 4; if (bw && !daneben) y = Math.max(y, y0 + bh + 3);
      const x0 = daneben ? bw + 5 : 0, w = c.w - x0;
      svg += txt(x0, y + 3.4, f + ":", { fam: c.fam, size: c.size * .78, b: true, farbe: "#2d6cdf" }); y += 4;
      const Lz = lineatur(art, w, n);
      svg += g(y, Lz.svg + (i === 0 && d.name ? AB.txt(1.5 + (Lz.x0 || 0), Lz.grund[0], d.name, { fam: c.fam, size: AB.lineaturGroesse(art, c.fam, c.size) }) : ""), x0); y += Lz.h + 2;
    });
    if (bw) y = Math.max(y, y0 + bh + 2);
    if (s.sterne) { const gl = AB.labelSprache(0, y + 4, "So hat es mir gefallen:", { fam: c.fam, size: c.size * .78, b: true, farbe: "#2d6cdf" }, c, c.w - 42), sx = Math.max(48, gl.w + 6); svg += gl.svg; for (let i = 0; i < 5; i++) svg += AB.stern(sx + i * 7.5, y + 2.6, 3, "none", FARBE.linie); y += 8; }
    return { h: y, svg, br: [y] };
  },
});

/* =====================================================================
   Nachdenken – Lerntagebuch / Reflexion mit Satzanfängen
   ===================================================================== */
const IMPULSE = [["gelernt", "Das habe ich heute gelernt:"], ["entdeckt", "Das habe ich entdeckt:"], ["vorgehen", "So bin ich vorgegangen:"], ["schwierig", "Das war für mich schwierig:"], ["frage", "Diese Frage habe ich noch:"], ["tipp", "Mein Tipp für andere Kinder:"], ["stolz", "Darauf bin ich stolz:"]];
baustein("nachdenken", {
  name: "Nachdenken", kat: "text", such: "reflexion lerntagebuch rückblick feedback lernen satzanfänge",
  ic: "M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3zM9.5 20h5",
  neu: () => ({ impulse: ["gelernt", "schwierig", "tipp"], zeilen: 2, bewerten: true }),
  f: [{ t: "eigen", k: "impulse", l: "Impulse", html: d => `<div class="ab-seg mehr raster" style="--sp:1" data-mehrliste="impulse">${IMPULSE.map(([v, n]) => `<button data-v="${v}" class="${(d.impulse || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "zahl", k: "zeilen", l: "Zeilen je Impuls", min: 1, max: 6 }, { t: "an", k: "bewerten", l: "„So gut hat es geklappt“ mit Smileys" }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const art = linArt(d, c), o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    if (d.bewerten !== false) { const kl = AB.labelSprache(0, y + 5.5, "So gut hat es geklappt:", { ...o, b: true }, c, c.w - 42); svg += kl.svg; const x0 = kl.w + 6; ["gut", "mittel", "schlecht"].forEach((a, i) => { svg += AB.smiley(x0 + 5 + i * 12, y + 4, 4.5, a); }); y += 12; }
    for (const [k, t] of IMPULSE) {
      if (!(d.impulse || []).includes(k)) continue;
      svg += txt(0, y + 4, t, { ...o, b: true }); y += 5;
      const Lz = lineatur(art, c.w, Math.max(1, d.zeilen || 2)); svg += g(y, Lz.svg); y += Lz.h + 3; br.push(y - 1);
    }
    return { h: Math.max(0, y - 3), svg, br };
  },
});
})();
