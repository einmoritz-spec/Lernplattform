/* Arbeitsblatt – weitere Deutsch-Bausteine: Lesetext mit Fragen, Schreibplan */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, wahl, baustein, lineatur, LINEATUR } = AB;
const L = FARBE.loes;
const g = (y, inner, x = 0) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const haken = (x, y) => `<path d="M${r2(x + .7)} ${r2(y + 2)}l1.1 1.2 2-2.6" fill="none" stroke="${L}" stroke-width=".5"/>`;
const kasten = (x, y) => S.rect(x, y, 4, 4, { d: .3, rx: .5 });
const sterne = (x, y, n) => { let s = ""; for (let i = 0; i < 3; i++) s += AB.stern(x + i * 3.4, y, 1.45, i < n ? "#e0a400" : "none", i < n ? "#c38b00" : "#c4ccd4"); return s; };

/* =====================================================================
   Lesetext mit Fragen (Niveaus nach IGLU: finden – verknüpfen – bewerten)
   ===================================================================== */
const textListe = () => {
  const gr = {};
  for (const t of AB.LESETEXTE || []) (gr[`Klasse ${t.klasse}`] ||= []).push([t.id, `${t.titel} (${t.art})`]);
  return [...Object.entries(gr), ["Eigener Text", [["eigen", "Eigenen Text schreiben"]]]];
};
/* eigene Fragen: je Zeile „★★ Frage = Antwort“ */
const eigeneFragen = s => String(s || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => { const m = /^(★*)\s*(.*)$/.exec(l), [f, ...a] = m[2].split("="); return { n: Math.min(3, Math.max(1, m[1].length || 1)), typ: "offen", f: f.trim(), a: a.join("=").trim() }; });
baustein("lesetext", {
  name: "Lesetext mit Fragen", kat: "deutsch", such: "lesen leseverständnis text fragen sachtext geschichte iglu niveau",
  ic: "M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z",
  neu: () => ({ anw: "Lies den Text genau. Beantworte dann die Fragen.", text: "igel", niveaus: ["1", "2", "3"], nummern: true, zeigeNiveau: true, zeilen: 2, titel: "Mein Text", eigenText: "", eigenFragen: "★ Wer …? = \n★★ Warum …? = \n★★★ Was meinst du …? =" }),
  anw: "Lies den Text genau. Beantworte dann die Fragen.",
  f: [{ t: "katwahl", k: "text", l: "Text", o: textListe() },
    { t: "text", k: "titel", l: "Überschrift", wenn: d => d.text === "eigen" },
    { t: "lang", k: "eigenText", l: "Text (Leerzeile = neuer Absatz)", zeilen: 8, wenn: d => d.text === "eigen" },
    { t: "lang", k: "eigenFragen", l: "Fragen (★ bis ★★★ = Niveau, „= Antwort“)", zeilen: 5, wenn: d => d.text === "eigen" },
    { t: "eigen", k: "niveaus", l: "Fragen", html: d => `<div class="ab-seg mehr" data-mehrliste="niveaus">${[["1", "★ finden"], ["2", "★★ verknüpfen"], ["3", "★★★ bewerten"]].map(([v, n]) => `<button data-v="${v}" class="${(d.niveaus || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "zahl", k: "zeilen", l: "Zeilen je Antwort", min: 1, max: 6 },
    { t: "an", k: "nummern", l: "Zeilennummern am Text" }, { t: "an", k: "zeigeNiveau", l: "Niveau an den Fragen zeigen" }, { t: "lin", k: "lin", l: "Lineatur für Antworten" }],
  render(d, c) {
    const t = d.text === "eigen" ? { titel: d.titel, art: "", text: d.eigenText || "", fragen: eigeneFragen(d.eigenFragen) } : (AB.LESETEXTE || []).find(x => x.id === d.text) || AB.LESETEXTE?.[0];
    if (!t) return { h: 8, svg: "" };
    const o = { fam: c.fam, size: c.size }, nrW = d.nummern !== false ? 7 : 0, art = linArt(d, c);
    let y = 0, svg = ""; const br = [];
    // Überschrift
    if (t.titel) { const s = satz([{ t: t.titel, b: true }], { w: c.w, size: c.size * 1.2, fam: c.fam, lh: 1.25 }); svg += s.svg; y += s.h; }
    if (t.art || t.quelle) { svg += txt(0, y + 3, [t.art, t.quelle].filter(Boolean).join(" · "), { fam: AB.bs(), size: 7.5, farbe: FARBE.grau }); y += 5; }
    y += 1.5;
    // Text mit Zeilennummern (alle 5 Zeilen) zum Belegen
    let zeile = 0;
    for (const abs of String(t.text || "").trim().split(/\n\s*\n/)) {
      const s = satz(abs.replace(/\s*\n\s*/g, " "), { w: c.w - nrW, size: c.size, fam: c.fam, lh: 1.55, x0: nrW, y0: y });
      svg += s.svg;
      for (const zl of s.zeilen) { zeile++; if (nrW && zeile % 5 === 0) svg += txt(0, zl.grund, String(zeile), { fam: AB.bs(), size: 7, farbe: FARBE.grau }); }
      y += s.h + 2.5; br.push(y - 1);
    }
    y += 2;
    svg += S.linie(0, y, c.w, y, { d: .3, farbe: "#c4ccd4" }); y += 4;
    // Fragen
    const ns = new Set(d.niveaus && d.niveaus.length ? d.niveaus.map(Number) : [1, 2, 3]);
    const fr = t.fragen.filter(f => ns.has(f.n)).sort((a, b) => a.n - b.n);
    const sw = d.zeigeNiveau !== false ? 12 : 0;
    fr.forEach((f, i) => {
      const nr = `${i + 1}.`, nw = 5.5;
      if (sw) svg += sterne(c.w - sw + 1.5, y + 2.4, f.n);
      svg += txt(0, y + c.size * PT * .95, nr, { ...o, b: true });
      if (f.typ === "rf") {
        const ro = { ...o, size: c.size * .8 }, bw = [txtBreite("richtig", ro) + 9, txtBreite("falsch", ro) + 7], bx = c.w - sw - bw[0] - bw[1] - 2;
        const s = satz(f.f, { w: bx - nw - 3, size: c.size, fam: c.fam, x0: nw, y0: y }); svg += s.svg;
        [["richtig", true], ["falsch", false]].forEach(([n, v], k) => { const xx = bx + (k ? bw[0] : 0); svg += kasten(xx, y + .8) + txt(xx + 5.4, y + 4.2, n, ro); if (c.loes && v === f.a) svg += haken(xx, y + .8); });
        y += Math.max(s.h, 6) + 3;
      } else if (f.typ === "mc") {
        const s = satz(f.f, { w: c.w - nw - sw, size: c.size, fam: c.fam, x0: nw, y0: y }); svg += s.svg; y += s.h + 1;
        f.o.forEach((opt, k) => { svg += kasten(nw, y + .6); if (c.loes && k === f.a) svg += haken(nw, y + .6); const so = satz(opt, { w: c.w - nw - 7 - sw, size: c.size * .95, fam: c.fam, x0: nw + 6, y0: y }); svg += so.svg; y += Math.max(so.h, 5.5) + .6; });
        y += 2.5;
      } else {
        const s = satz(f.f, { w: c.w - nw - sw, size: c.size, fam: c.fam, x0: nw, y0: y }); svg += s.svg; y += s.h;
        const Lz = lineatur(art, c.w - nw, Math.max(1, (d.zeilen || 2) + (f.n === 3 ? 1 : 0)));
        svg += g(y, Lz.svg + (c.loes && f.a ? AB.loesAufLinien(f.a, Lz, art, { ...c, w: c.w - nw }) : ""), nw); y += Lz.h + 3;
      }
      br.push(y - 1);
    });
    return { h: Math.max(0, y - 3), svg, br };
  },
});

/* =====================================================================
   Schreibplan – Elfchen, Akrostichon, W-Fragen, Brief, Textlupe
   ===================================================================== */
const SP_ANW = { elfchen: "Schreibe ein Elfchen.", akrostichon: "Schreibe zu jedem Buchstaben ein Wort oder einen Satz.", wfragen: "Plane deine Geschichte. Schreibe Stichwörter auf.", brief: "Schreibe einen Brief.", haiku: "Schreibe ein Haiku.", rondell: "Schreibe ein Rondell.", avenida: "Schreibe eine Avenida.", sinne: "Schreibe ein Sinne-Gedicht.", cluster: "Sammle deine Ideen in einem Cluster.", textlupe: "Überprüfe deinen Text mit der Textlupe." };
const ELFCHEN = [[1, "ein Wort: eine Farbe oder Eigenschaft"], [2, "zwei Wörter: Wer oder was ist so?"], [3, "drei Wörter: Wo oder wie ist es?"], [4, "vier Wörter: Was denkst oder fühlst du? (Ich …)"], [1, "ein Wort: ein Schlusswort"]];
/* Avenida: drei Nomen, verbunden durch „und“; am Schluss kommt etwas Neues dazu (Bauplan nach Gomringers „avenidas“). Zahl = Nomen 1–3, 4 = Schluss */
const AVENIDA = [[1], [1, 2], [2], [2, 3], [1], [1, 3], [1, 2, 3], [0, 4]];
const SINNE = [["Ich sehe", "M2 12s3.5-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6"], ["Ich höre", "M6 8.500a6.500 6.500 0 1 1 13 0c0 6-6 6-6 10a3.500 3.500 0 1 1-7 0M15 8.500a2.500 2.500 0 0 0-5 0v1a2 2 0 1 1 0 4"],
  ["Ich rieche", "M10 3c0 4-.5 6.500-2 9.500-1 2-2.500 3-2.500 5a2.500 2.500 0 0 0 4.200 1.700c1.300 1.500 3.300 1.500 4.600 0a2.500 2.500 0 0 0 4.200-1.700c0-2-1.500-3-2.500-5-1.500-3-2-5.500-2-9.500"], ["Ich schmecke", "M2.500 11c3-4 6.500-4.500 9.500-2.500 3-2 6.500-1.500 9.500 2.500-2.500 5.500-6 7.500-9.500 7.500S5 16.500 2.500 11zM2.500 11c6 2 13 2 19 0"],
  ["Ich fühle", "M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.500V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-5.990-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820L7 15"]];
const NOMENFARBE = ["#2d6cdf", "#b45309", "#1f8a5b"];
/* Für Formen ab Klasse 3: Die Vierlinien-Lineaturen aus Klasse 1 und 2 passen nicht; wer im Baustein selbst eine wählt, bekommt sie */
const abDrei = (art, d) => !(d.lin && LINEATUR[d.lin]) && (art === "1" || art === "2") ? "3" : art;
const WFRAGEN = [["Wer?", "Wer kommt in der Geschichte vor?"], ["Wo?", "Wo spielt die Geschichte?"], ["Wann?", "Wann passiert es?"], ["Was passiert?", "Was ist das Problem oder das Abenteuer?"], ["Wie endet es?", "Wie geht die Geschichte aus?"]];
const LUPE = [["ueberschrift", "Mein Text hat eine passende Überschrift."], ["anfaenge", "Ich habe verschiedene Satzanfänge benutzt."], ["reihenfolge", "Die Reihenfolge stimmt: Anfang, Mitte, Schluss."], ["woerter", "Ich habe treffende Wörter benutzt (Verben, Adjektive)."], ["zeichen", "Am Satzende steht ein Satzzeichen."], ["gross", "Nomen und Satzanfänge schreibe ich groß."], ["gelesen", "Ich habe meinen Text noch einmal laut gelesen."]];
baustein("schreibplan", {
  name: "Schreibplan", kat: "deutsch", such: "schreiben elfchen akrostichon haiku rondell avenida sinne gedicht w-fragen brief textlupe überarbeiten planen geschichte",
  ic: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  neu: () => ({ anw: SP_ANW.elfchen, art: "elfchen", thema: "", wort: "HERBST", zeilen: 8, hilfen: true, lupe: LUPE.map(l => l[0]), wortspeicher: "" }),
  anw: SP_ANW.elfchen,
  f: [{ t: "wahl", k: "art", l: "Art", o: [["elfchen", "Elfchen"], ["akrostichon", "Akrostichon"], ["wfragen", "W-Fragen-Plan"], ["brief", "Brief"], ["haiku", "Haiku"], ["rondell", "Rondell"], ["avenida", "Avenida (ab Klasse 3)"], ["sinne", "Sinne-Gedicht"], ["cluster", "Cluster / Reizwörter"], ["textlupe", "Textlupe"]], gen: true },
    { t: "text", k: "kehr", l: "Kehrzeile (Zeile 1, 4 und 7)", wenn: d => d.art === "rondell" },
    { t: "text", k: "mitte", l: "Mitte (mehrere mit Komma; [Wort] = Schüler tragen ein)", wenn: d => d.art === "cluster" },
    { t: "lang", k: "aeste", l: "Vorgegebene Ideen (je Zeile eine)", zeilen: 3, wenn: d => d.art === "cluster" },
    { t: "zahl", k: "blasen", l: "Ideenblasen je Mitte", min: 3, max: 10, wenn: d => d.art === "cluster" },
    { t: "lang", k: "beispiel", l: "Beispiel für die Lösung (Überschrift, dann je Zeile eine)", zeilen: 4, wenn: d => ["rondell", "haiku", "sinne"].includes(d.art) },
    { t: "text", k: "avWoerter", l: "Beispiel für die Lösung (drei Nomen und ein Schluss, mit Komma)", wenn: d => d.art === "avenida" },
    { t: "text", k: "thema", l: "Thema (frei lassen = selbst wählen)", wenn: d => d.art === "elfchen" || d.art === "wfragen" || ["haiku", "rondell", "avenida", "sinne"].includes(d.art) },
    { t: "text", k: "wort", l: "Wort", wenn: d => d.art === "akrostichon" },
    { t: "an", k: "hilfen", l: "Hilfen anzeigen", wenn: d => d.art === "elfchen" || ["wfragen", "avenida", "sinne"].includes(d.art) },
    { t: "text", k: "wortspeicher", l: "Wortspeicher (Wörter mit Komma)", wenn: d => d.art === "wfragen" || d.art === "brief" || d.art === "elfchen" },
    { t: "katwahl", k: "wfSpeicher", l: "Wortspeicher: Wortfeld", get o() { return [["Kein Wortfeld", [["", "ohne Wortfeld"]]], ...(AB.wfGruppen?.() || [])]; }, wenn: d => (d.art === "wfragen" || d.art === "brief" || d.art === "elfchen") && !!AB.wfGruppen },
    { t: "eigen", k: "lupe", l: "Prüfpunkte", wenn: d => d.art === "textlupe", html: d => `<div class="ab-seg mehr raster" style="--sp:1" data-mehrliste="lupe">${LUPE.map(([v, n]) => `<button data-v="${v}" class="${(d.lupe || []).includes(v) ? "an" : ""}">${n}</button>`).join("")}</div>` },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen", min: 2, max: 30, wenn: d => d.art === "brief" },
    { t: "lin", k: "lin", l: "Lineatur" }],
  gen(d) { if (!d.anw || Object.values(SP_ANW).includes(d.anw)) d.anw = SP_ANW[d.art] || SP_ANW.elfchen; },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, art = linArt(d, c), klein = { fam: AB.bs(), size: c.size * .62, farbe: FARBE.grau };
    let y = 0, svg = ""; const br = [];
    const thema = (lab, wert) => { svg += txt(0, y + 5, lab, { ...o, b: true }); const x0 = txtBreite(lab, { ...o, b: true }) + 3; if (wert) svg += txt(x0, y + 5, wert, o); else svg += S.linie(x0, y + 5.6, Math.min(c.w, x0 + 80), y + 5.6, { d: .3, farbe: "#6f7b87" }); y += 10; };
    const speicher = () => {
      const w = [...String(d.wortspeicher || "").split(",").map(s => s.trim()).filter(Boolean), ...(d.wfSpeicher && AB.wfWoerter ? AB.wfWoerter(d.wfSpeicher) : [])]; if (!w.length) return;   // Wortfeld: Duden Grundschulwörterbuch S. 208–215
      const s = satz([{ t: "Wortspeicher: ", b: true }, { t: w.join(" · ") }], { w: c.w - 6, size: c.size * .9, fam: c.fam, x0: 3, y0: y + 2.5 });
      svg += S.rect(0, y, c.w, s.h + 5, { fill: "#fff8de", farbe: "#e0a400", d: .35, rx: 2 }) + s.svg; y += s.h + 8;
    };
    if (d.art === "elfchen") {
      thema("Thema:", d.thema);
      speicher();
      ELFCHEN.forEach(([n, hilfe], i) => {
        const sw = Math.min(34, (c.w - 8 * (n - 1)) / n), Lz = lineatur(art, sw, 1), ges = n * sw + (n - 1) * 8, x0 = (c.w - ges) / 2;
        let lin = ""; for (let k = 0; k < n; k++) lin += g(0, Lz.svg, x0 + k * (sw + 8));
        if (d.hilfen !== false) svg += txt(0, y + 3, `${i + 1}. Zeile – ${hilfe}`, klein);
        y += d.hilfen !== false ? 3.5 : 0;
        svg += g(y, lin); y += Lz.h + 2.5; br.push(y - 1);
      });
      return { h: y, svg, br };
    }
    if (d.art === "akrostichon") {
      const wort = String(d.wort || "WORT").toUpperCase().replace(/[^A-ZÄÖÜß]/g, "").slice(0, 16) || "WORT";
      const Lz = lineatur(art, c.w - 14, 1);
      for (const b of wort) {
        svg += S.rect(0, y + Lz.h / 2 - 5, 10, 10, { d: .4, rx: 1.5, fill: "#eef4fd", farbe: "#2d6cdf" }) + txt(5, y + Lz.h / 2 + 2.6, b, { fam: c.fam, size: c.size * 1.3, b: true, anchor: "mitte" });
        svg += g(y, Lz.svg, 14); y += Lz.h + 1.5; br.push(y - 1);
      }
      return { h: y, svg, br };
    }
    if (d.art === "wfragen") {
      thema("Thema:", d.thema);
      const lw = 30;
      WFRAGEN.forEach(([f, hilfe]) => {
        const Lz = lineatur(art, c.w - lw - 2, 2);
        svg += S.rect(0, y, lw, Lz.h, { fill: "#eef4fd", farbe: "none", rx: 2 }) + txt(3, y + 6, f, { ...o, b: true, farbe: "#2d6cdf" });
        if (d.hilfen !== false) { const s = (AB.satzSprache || ((x, oo) => satz(x, oo)))(hilfe, { w: lw - 5, size: c.size * .58, fam: AB.bs(), x0: 3, y0: y + 8, lh: 1.15, farbe: FARBE.grau }, c); svg += s.svg; }
        svg += g(y, Lz.svg, lw + 2); y += Lz.h + 2.5; br.push(y - 1);
      });
      speicher();
      thema("Meine Überschrift:", "");
      return { h: y - 2, svg, br };
    }
    if (d.art === "brief") {
      const rw = 60, Lr = lineatur(art, rw, 1);
      svg += g(y, Lr.svg, c.w - rw) + txt(c.w - rw, y + Lr.h + 2.5, "Ort, Datum", klein); y += Lr.h + 6;
      const La = lineatur(art, Math.min(90, c.w), 1); svg += g(y, La.svg) + txt(0, y + La.h + 2.5, "Anrede: Liebe … / Lieber …,", klein); y += La.h + 6;
      speicher();
      const Lt = lineatur(art, c.w, d.zeilen || 8); svg += g(y, Lt.svg); y += Lt.h + 3; br.push(y - 1);
      const Lg = lineatur(art, 70, 2); svg += g(y, Lg.svg) + txt(0, y + Lg.h + 2.5, "Gruß und Name", klein); y += Lg.h + 4;
      return { h: y, svg, br };
    }
    if (d.art === "haiku" || d.art === "rondell") {
      const bsp = String(d.beispiel || "").split("\n").map(z => z.trim()), L = c.loes && bsp.some(Boolean);
      const rondell = d.art === "rondell", kehr = String(d.kehr || "").trim();
      const titel = L && bsp[0] ? bsp[0] : (d.thema || "");
      svg += txt(0, y + 5, "Überschrift:", { ...o, b: true }); { const x0 = txtBreite("Überschrift:", { ...o, b: true }) + 3; if (titel) svg += txt(x0, y + 5, titel, { ...o, farbe: L && bsp[0] && !d.thema ? FARBE.loes : undefined }); else svg += S.linie(x0, y + 5.6, Math.min(c.w, x0 + 80), y + 5.6, { d: .3, farbe: "#6f7b87" }); }
      y += 10;
      const zeilen = rondell ? 8 : 3, silben = [5, 7, 5], lw = rondell ? 16 : 30;
      for (let i = 0; i < zeilen; i++) {
        const Lz = lineatur(art, c.w - lw, 1);
        svg += txt(0, (Lz.grund?.[0] ?? Lz.h * .7) + y, rondell ? `${i + 1}. Zeile` : `${i + 1}. Zeile`, { ...o, size: c.size * .8, farbe: FARBE.grau });
        if (!rondell) svg += txt(0, (Lz.grund?.[0] ?? Lz.h * .7) + y + 4, `${silben[i]} Silben`, klein);
        let inhalt = "";
        if (rondell && kehr && (i === 0 || i === 3 || i === 6)) inhalt = txt((Lz.x0 || 0) + 1.5, Lz.grund?.[0] ?? Lz.h * .7, kehr, { fam: c.fam, size: AB.lineaturGroesse(art, c.fam, c.size) });
        else if (L && bsp[i + 1]) inhalt = AB.loesAufLinien(bsp[i + 1], Lz, art, { ...c, w: c.w - lw });
        svg += g(y, Lz.svg + inhalt, lw); y += Lz.h + 1.5; br.push(y - 1);
      }
      return { h: y, svg, br };
    }
    if (d.art === "avenida") {
      /* Oben drei Nomen sammeln, unten das Gedicht: Die Nummern zeigen, welches Nomen in welche Lücke gehört */
      const W = String(d.avWoerter || "").split(",").map((s, i) => i === 3 ? s.trim().replace(/^und\s+/i, "") : s.trim()), eng = c.w < 120, hilfe = d.hilfen !== false, uw = txtBreite("und", o) + 5, nr = hilfe ? 7.5 : 0, art3 = abDrei(art, d);
      thema("Überschrift:", d.thema);
      const marke = (x, yy, n) => S.kreis(x + 2.7, yy, 2.7, { d: .45, farbe: NOMENFARBE[n - 1], fill: "#fff" }) + txt(x + 2.7, yy + c.size * .72 * PT * .35, String(n), { fam: c.fam, size: c.size * .72, b: true, anchor: "mitte", farbe: NOMENFARBE[n - 1] });
      const luecke = (x, yy, w, n) => { const Lz = lineatur(art3, w, 1), gr = Lz.grund?.[0] ?? Lz.h * .7;
        return (hilfe && n < 4 ? marke(x - nr, yy + gr - 1.8, n) : "") + g(yy, Lz.svg + (c.loes && W[n - 1] ? AB.loesAufLinien(W[n - 1], Lz, art3, { ...c, w }) : ""), x); };
      const Lz = lineatur(art3, 40, 1), grund = Lz.grund?.[0] ?? Lz.h * .7;
      if (hilfe) {
        const k = AB.satzSprache("Sammle drei Nomen, die zu deiner Überschrift passen:", { ...o, w: c.w - 8, x0: 4, y0: y + 2 }, c), kw = eng ? c.w - 8 : (c.w - 8) / 3, zh = Lz.h + 1.5, kh = k.h + (eng ? 3 * zh : Lz.h) + 5;
        svg += S.rect(0, y, c.w, kh, { fill: "#f5f7f9", farbe: "none", rx: 2 }) + k.svg;
        for (let n = 1; n <= 3; n++) svg += eng ? luecke(4 + nr, y + k.h + 2 + (n - 1) * zh, kw - nr, n) : luecke(4 + (n - 1) * kw + nr, y + k.h + 2, kw - nr - 4, n);
        y += kh + 5; br.push(y - 2);
      }
      const feld = eng ? (c.w - uw - 2 * nr) / 2 : (c.w - 2 * uw - 3 * nr) / 3; /* halbe Breite: das dritte Nomen rückt in die nächste Zeile */
      AVENIDA.forEach(teile => {
        let x0 = 0;
        teile.forEach((n, k) => {
          if (eng && k === 2) { y += Lz.h + 1.5; x0 = 0; }
          if (k) { const links = n === 4 || !x0; svg += txt(links ? 0 : x0 + uw / 2, y + grund, "und", { ...o, anchor: links ? undefined : "mitte" }); x0 += uw; }
          if (!n) return;
          const w = n === 4 ? c.w - uw : feld; if (n < 4) x0 += nr;
          svg += luecke(x0, y, w, n); x0 += w;
        });
        y += Lz.h + 1.5; br.push(y - 1);
      });
      if (hilfe) { const s = AB.satzSprache("In der letzten Zeile kommt etwas Neues dazu.", { ...o, size: c.size * .85, w: c.w - uw, x0: uw, y0: y, farbe: FARBE.grau }, c); svg += s.svg; y += s.h; }
      return { h: y, svg, br };
    }
    if (d.art === "sinne") {
      const bsp = String(d.beispiel || "").split("\n").map(z => z.trim()), bild = d.hilfen !== false ? 11 : 0, lw = bild + Math.max(...SINNE.map(([t]) => txtBreite(t, o))) + 3;
      thema("Überschrift:", d.thema || (c.loes ? bsp[0] : ""));
      SINNE.forEach(([t, pfad], i) => {
        const Lz = lineatur(art, c.w - lw, 1), gr = Lz.grund?.[0] ?? Lz.h * .7;
        if (bild) svg += `<g transform="translate(0 ${AB.r2(y + gr - 6.2)}) scale(.34)" fill="none" stroke="${FARBE.tinte}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${pfad}"/></g>`;
        svg += txt(bild, y + gr, t, o) + g(y, Lz.svg + (c.loes && bsp[i + 1] ? AB.loesAufLinien(bsp[i + 1], Lz, art, { ...c, w: c.w - lw }) : ""), lw);
        y += Lz.h + (Lz.h < 11 ? 4 : 1.5); br.push(y - 1);
      });
      return { h: y, svg, br };
    }
    if (d.art === "cluster") {
      const mitten = String(d.mitte || "").split(",").map(s => s.trim()).filter(Boolean); if (!mitten.length) mitten.push("");
      const aeste = String(d.aeste || "").split("\n").map(s => s.trim()).filter(Boolean);
      const n = Math.max(3, Math.min(10, +d.blasen || (mitten.length > 1 ? 4 : 8))), k = mitten.length;
      const H = k > 1 ? 70 : 80, cwid = c.w / k, bw = Math.min(36, cwid * (k > 1 ? .36 : .22)), bh = k > 1 ? 10 : 12;
      const ko = { fam: c.fam, size: c.size * (k > 1 ? .78 : .85) };
      const blase = (cx, cy, w, h, text, farbe, fill) => {
        let s = S.ellipse ? S.ellipse(cx, cy, w / 2, h / 2, { d: .4, farbe, fill }) : `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(w / 2)}" ry="${r2(h / 2)}" fill="${fill || "none"}" stroke="${farbe}" stroke-width=".4"/>`;
        if (text) { const zl = AB.umbrechen(text, w - 4, ko).slice(0, 2); zl.forEach((t, i) => { s += txt(cx, cy + (i - (zl.length - 1) / 2) * ko.size * PT * 1.1 + ko.size * PT * .32, t, { ...ko, anchor: "mitte", farbe: text.loes ? FARBE.loes : undefined }); }); }
        return s;
      };
      mitten.forEach((m, mi) => {
        const cx = cwid * (mi + .5), cy = y + H / 2, rx = cwid / 2 - bw / 2 - 1, ry = H / 2 - bh / 2 - .5;
        const leer = /^\[.*\]$/.test(m), wort = m.replace(/^\[|\]$/g, ""), mw = Math.min(cwid * (k > 1 ? .42 : .6), Math.max(k > 1 ? 22 : 26, txtBreite(wort || "Mitte", { ...o, b: true }) + 8)), mh = k > 1 ? 12 : 15;
        for (let i = 0; i < n; i++) {
          /* Blasen oben und unten im Bogen (30°–150°), nie seitlich neben der Mitte – so überlappt nichts */
          const oben = Math.ceil(n / 2), unten = n - oben, j = i < oben ? i : i - oben, m2 = i < oben ? oben : unten, w0 = m2 > 1 ? Math.PI / 6 + j * (2 * Math.PI / 3) / (m2 - 1) : Math.PI / 2;
          const a = i < oben ? -w0 : w0, bx = cx + Math.cos(a) * rx, by = cy + Math.sin(a) * ry;
          const t = k === 1 ? aeste[i] : (aeste[mi * n + i] || "");
          const dx = bx - cx, dy = by - cy, l = Math.hypot(dx, dy) || 1;
          const sx = cx + dx / l * Math.min(mw / 2, Math.abs(mh / 2 * l / (dy || .001))), sy = cy + dy / l * Math.min(mh / 2, Math.abs(mw / 2 * l / (dx || .001)));
          const ex = bx - dx / l * Math.min(bw / 2, Math.abs(bh / 2 * l / (dy || .001))), ey = by - dy / l * Math.min(bh / 2, Math.abs(bw / 2 * l / (dx || .001)));
          svg += S.linie(sx, sy, ex, ey, { d: .3, farbe: "#8a96a3" }) + blase(bx, by, bw, bh, t, "#8a96a3", "#fff");
        }
        const mt = leer ? (c.loes ? Object.assign(new String(wort), { loes: true }) : "") : wort;
        svg += blase(cx, cy, mw, mh, "", "#2d6cdf", "#eef4fd");
        if (mt) svg += txt(cx, cy + c.size * PT * .35, String(mt), { ...o, b: true, anchor: "mitte", farbe: leer ? FARBE.loes : "#1d4fa8" });
      });
      y += H + 2; br.push(y);
      return { h: y, svg, br };
    }
    // Textlupe
    const punkte = LUPE.filter(l => (d.lupe || LUPE.map(x => x[0])).includes(l[0])), sw = 18, tw = c.w - 2 * sw;
    svg += txt(tw + sw / 2, y + 4, "Ich", { ...o, size: c.size * .8, b: true, anchor: "mitte" }) + txt(tw + sw * 1.5, y + 4, "Partnerkind", { ...o, size: c.size * .72, b: true, anchor: "mitte" });
    y += 6;
    punkte.forEach(([, p]) => {
      const s = satz(p, { w: tw - 2, size: c.size * .95, fam: c.fam, y0: y + 1 }); const h = Math.max(s.h + 2, 8);
      svg += S.linie(0, y, c.w, y, { d: .2, farbe: "#c4ccd4" }) + s.svg;
      [0, 1].forEach(k => { svg += kasten(tw + sw * (k + .5) - 2, y + h / 2 - 2); });
      y += h;
    });
    svg += S.linie(0, y, c.w, y, { d: .2, farbe: "#c4ccd4" }); y += 4; br.push(y - 1);
    for (const lab of ["Das gefällt mir besonders gut:", "Mein Tipp für dich:"]) {
      svg += txt(0, y + 4, lab, { ...o, b: true }); y += 5;
      const Lz = lineatur(art, c.w, 2); svg += g(y, Lz.svg); y += Lz.h + 3; br.push(y - 1);
    }
    return { h: y - 3, svg, br };
  },
});
})();
