/* Arbeitsblatt – Steckbriefe (Waldfibel u. a.): einzelne Steckbriefe auswählen, kombinieren, ausfüllen lassen, drucken.
   Daten kommen aus den Themen (## Steckbriefe) über steckbrief-daten.js, erzeugt von tools/build.py. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, baustein } = AB;
const L = FARBE.loes, GRUEN = "#0f5a3c", HELL = "#bfe0b5";
const ALLE = () => (AB.STECKBRIEFE || []).filter(s => !AB.steckbriefAus?.(s));
const ROH = () => AB.STECKBRIEFE || [];
const finde = id => ROH().find(s => s.id === id);
const gruppen = () => [...new Set(ALLE().map(s => s.gruppe).filter(Boolean))];
const hit = (i, x, y, w, h) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(1, w))}" height="${r2(Math.max(1, h))}" fill="#fff" fill-opacity="0"/>`;
const bildPfad = b => "bilder/" + b;

/* ein Steckbrief auf Breite w im Stil der Waldfibel; liefert { h, svg } */
const SERIF = "Serif4";
const bildBox = (src, x, y, w, h, ausr = "xMidYMax") => `<image href="${src}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" preserveAspectRatio="${ausr} meet"/>`;
function steckbrief(s, d, c, w, i, gFest, fest = {}) {
  const fs = c.size * (w < 110 ? .9 : 1), fz = fs * PT, o = { fam: c.fam, size: fs };
  const ausfuellen = d.modus === "ausfuellen";
  const bl = d.bild === "keins" ? [] : (s.bilder || []);
  const oben = bl.length > 1 ? bl[0] : null, unten = d.bild === "eins" ? (oben ? null : bl[0]) : (bl.length > 1 ? bl[1] : bl[0]);
  /* Titel: „Die“ in kleinem grünem Kasten, darunter der Name groß */
  /* ohne Balken: Titel schlicht in Blattschrift, kein Schild */
  if (d.balken === false) return steckbriefSchlicht(s, d, c, w, i, gFest, fest, { fs, fz, o, ausfuellen, oben, unten });
  const pad = 2.6, ngMax = fs * 3.1, nb1 = txtBreite(s.name, { fam: SERIF, size: 1 });
  const ng = fest.ng ?? Math.max(fs * 1.4, Math.min(ngMax, (w * (oben ? .62 : .92) - 2 * pad) / nb1)), nz = ng * PT;
  const ag = ng * .62, az = ag * PT;
  const artW = s.art ? txtBreite(s.art, { fam: SERIF, size: ag }) + 2 * pad : 0, artH = s.art ? az * 1.25 + 1.2 : 0;
  const nameW = nb1 * ng + 2 * pad, nameH = nz * 1.12 + 1.6;
  let svg = hit(i, 0, 0, w, artH + nameH);
  if (s.art) svg += S.rect(0, 0, artW, artH + .3, { fill: GRUEN, farbe: "none" }) + txt(pad, artH - 1.6, s.art, { fam: SERIF, size: ag, farbe: "#fff" });
  svg += S.rect(0, artH, nameW, nameH, { fill: GRUEN, farbe: "none" }) + txt(pad, artH + nameH - nz * .3 - .8, s.name, { fam: SERIF, size: ng, farbe: "#fff" });
  if (s.latein) {
    const lt = [...s.latein].join(" "), lg = fs * .78, lx = (s.art ? artW : nameW) + 3;
    if (lx + txtBreite(lt, { fam: SERIF, size: lg }) < (oben ? w * .62 : w)) svg += txt(lx, s.art ? artH - 2 : artH - 1, lt, { fam: SERIF, size: lg, i: true, farbe: GRUEN });
  }
  let y = artH + nameH;
  if (oben) { const bx = nameW + 3; svg += bildBox(bildPfad(oben), bx, 0, w - bx, y + 4.5, "xMaxYMax"); }
  /* Schild STECKBRIEF */
  const sg = fs * .72, sT = [..."STECKBRIEF"].join(" "), sw = txtBreite(sT, { fam: c.fam, size: sg, b: true }) + 7;
  y += 1.6;
  svg += S.rect(0, y, sw, sg * PT * 1.6, { fill: HELL, farbe: "none" }) + txt(3.5, y + sg * PT * 1.18, sT, { fam: c.fam, size: sg, b: true, farbe: GRUEN });
  y += sg * PT * 1.6;
  /* Zeilen „Lebensalter: bis 800 Jahre“ mit Trennlinien */
  svg += S.linie(0, y, w, y, { d: .45, farbe: "#1a1a1a" });
  for (const [k, v] of s.felder || []) {
    let rh;
    if (ausfuellen) {
      const kb = txtBreite(k + ":", { ...o, b: true }) + 2;
      rh = fz * 2.1;
      svg += txt(0, y + rh - 2.2, k + ":", { ...o, b: true }) + S.linie(kb, y + rh - 1.6, w, y + rh - 1.6, { d: .25, farbe: FARBE.hell, strich: "1.2 1" });
      if (c.loes) { const vs = Math.min(fs, fs * (w - kb - 2) / Math.max(1, txtBreite(v, o))); svg += txt(kb + 1, y + rh - 2.2, v, { ...o, size: vs, farbe: L }); }
    } else {
      const t = satz(`**${k}:** ${v}`, { w, ...o, x0: 0, y0: 0 });
      rh = t.h + 2.4;
      svg += `<g transform="translate(0 ${r2(y + 1.2)})">${t.svg}</g>`;
    }
    y += rh; svg += S.linie(0, y, w, y, { d: .3, farbe: "#1a1a1a" });
  }
  /* großes Bild unten – in einer Reihe für alle auf derselben Höhe */
  const yTab = y;
  if (fest.yBild != null) y = Math.max(y, fest.yBild);
  if (unten) { const g = gFest ?? (+d.gr || 70); y += 3; svg += bildBox(bildPfad(unten), 0, y, w, g, "xMidYMid"); y += g; }
  if (d.text && s.text) { y += 2; const t = satz(s.text, { w, fam: c.fam, size: fs * .85, x0: 0, y0: 0, farbe: FARBE.grau }); svg += `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`; y += t.h; }
  return { h: y, svg, ng, yTab };
}

function steckbriefSchlicht(s, d, c, w, i, gFest, fest, { fs, fz, o, ausfuellen, oben, unten }) {
  const tf = FARBE.tinte, ngMax = fs * 2.2, nb1 = txtBreite((s.art ? s.art + " " : "") + s.name, { fam: c.fam, size: 1, b: true });
  const ng = fest.ng ?? Math.max(fs * 1.2, Math.min(ngMax, (w * (oben ? .62 : .92)) / nb1)), nz = ng * PT;
  let svg = hit(i, 0, 0, w, nz * 1.4);
  const titel = (s.art ? s.art + " " : "") + s.name;
  svg += txt(0, nz * 1.02, titel, { fam: c.fam, size: ng, b: true, farbe: tf });
  let y = nz * 1.35;
  if (s.latein) { const lg = fs * .78; svg += txt(0, y + lg * PT * .9, s.latein, { fam: c.fam, size: lg, i: true, farbe: FARBE.grau }); y += lg * PT * 1.4; }
  if (oben) { const bx = Math.min(w * .62, txtBreite(titel, { fam: c.fam, size: ng, b: true }) + 4); svg += bildBox(bildPfad(oben), bx, 0, w - bx, y + 4.5, "xMaxYMax"); }
  y += 1.6;
  svg += S.linie(0, y, w, y, { d: .45, farbe: "#1a1a1a" });
  for (const [k, v] of s.felder || []) {
    let rh;
    if (ausfuellen) {
      const kb = txtBreite(k + ":", { ...o, b: true }) + 2;
      rh = fz * 2.1;
      svg += txt(0, y + rh - 2.2, k + ":", { ...o, b: true }) + S.linie(kb, y + rh - 1.6, w, y + rh - 1.6, { d: .25, farbe: FARBE.hell, strich: "1.2 1" });
      if (c.loes) { const vs = Math.min(fs, fs * (w - kb - 2) / Math.max(1, txtBreite(v, o))); svg += txt(kb + 1, y + rh - 2.2, v, { ...o, size: vs, farbe: L }); }
    } else {
      const t = satz(`**${k}:** ${v}`, { w, ...o, x0: 0, y0: 0 });
      rh = t.h + 2.4;
      svg += `<g transform="translate(0 ${r2(y + 1.2)})">${t.svg}</g>`;
    }
    y += rh; svg += S.linie(0, y, w, y, { d: .3, farbe: "#1a1a1a" });
  }
  const yTab = y;
  if (fest.yBild != null) y = Math.max(y, fest.yBild);
  if (unten) { const g = gFest ?? (+d.gr || 70); y += 3; svg += bildBox(bildPfad(unten), 0, y, w, g, "xMidYMid"); y += g; }
  if (d.text && s.text) { y += 2; const t = satz(s.text, { w, fam: c.fam, size: fs * .85, x0: 0, y0: 0, farbe: FARBE.grau }); svg += `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`; y += t.h; }
  return { h: y, svg, ng, yTab };
}

/* in den vorhandenen Baustein „Steckbrief“ einhängen: Art „Tier/Pflanze/Ich/Buch“ (zum Ausfüllen) oder eine Sammlung fertiger Steckbriefe */
const ST = AB.B.steckbrief;
if (ST) {
  const FIB = "fibel:", istFib = d => String(d.art || "").startsWith(FIB), gruppe = d => String(d.art).slice(FIB.length);
  const artF = ST.f.find(f => f.k === "art"), alt = artF.o, altRender = ST.render.bind(ST);
  const quellen = {}; for (const s of ALLE()) (quellen[s.quelle.replace(/ S\. .*/, "")] ||= new Set()).add(s.gruppe);
  const altNeu = ST.neu; ST.neu = () => ({ ...altNeu(), modus: "voll", spalten: "0", bilder: "alle", gr: 70, text: false, quelle: true });
  /* bei Wechsel der Sammlung die ersten zwei Steckbriefe vorwählen */
  const altGen = ST.gen;
  ST.gen = function (d) { altGen?.call(this, d);
    if (istFib(d) && !(d.items || []).some(id => finde(id)?.gruppe === gruppe(d))) d.items = ALLE().filter(s => s.gruppe === gruppe(d)).slice(0, 2).map(s => s.id); };
  artF.gen = true;
  artF.t = "katwahl";
  artF.o = [["Zum Ausfüllen", alt], ...Object.entries(quellen).map(([q, g]) => [q, [...g].map(x => [FIB + x, x])])];
  for (const f of ST.f) if (f !== artF) { const w = f.wenn; f.wenn = d => !istFib(d) && (!w || w(d)); }
  const wennF = d => istFib(d);
  ST.f.push(
    { t: "wahl", k: "modus", l: "Darstellung", o: [["voll", "Fertiger Steckbrief"], ["ausfuellen", "Zum Ausfüllen"]], wenn: wennF },
    { t: "eigen", k: "items", l: "Steckbriefe auswählen", wenn: wennF, html: d => { const an = new Set(d.items || []);
      const l = ALLE().filter(s => s.gruppe === gruppe(d) || an.has(s.id));
      return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="items">${l.map(s => `<button data-v="${s.id}" class="${an.has(s.id) ? "an" : ""}">${s.name}</button>`).join("")}</div>`; } },
    { t: "wahl", k: "spalten", l: "Pro Zeile", o: [["0", "Auto"], ["1", "1"], ["2", "2"], ["3", "3"]], wenn: wennF },
    { t: "wahl", k: "bilder", l: "Bilder", o: [["alle", "Alle"], ["eins", "Nur eins"], ["keins", "Keine"]], wenn: wennF },
    { t: "zahl", k: "gr", l: "Bildhöhe unten (mm)", min: 20, max: 140, step: 2, wenn: wennF },
    { t: "an", k: "balken", l: "Grüne Titelbalken", standard: true, wenn: wennF },
    { t: "an", k: "text", l: "Kurzer Hinweistext", wenn: wennF },
    { t: "an", k: "quelle", l: "Quelle angeben", standard: true, wenn: wennF },
  );
  ST.such += " waldfibel wald baum bäume laubbaum nadelbaum eiche buche fichte reh fuchs eichhörnchen luchs pilze beeren blumen farn moos fertig";
  /* Steckbriefe allein auf dem Blatt: Querformat ohne Blattkopf */
  ST.blatt = d => istFib(d) ? { titel: "", kopf: {}, format: "quer" } : null;
  ST.render = function (d, c) {
    if (!istFib(d)) return altRender(d, c);
    let l = (d.items || []).map(finde).filter(s => s);
    if (!l.length) { d.items = ALLE().filter(s => s.gruppe === gruppe(d)).slice(0, 2).map(s => s.id); l = d.items.map(finde).filter(Boolean); }
    if (!l.length) return { h: 10, svg: "" };
    const e = { ...d, bild: d.bilder || "alle", gr: d.gr || 70 };
    const gap = 12, sp = +d.spalten || (l.length === 1 ? 1 : (c.w >= 150 ? 2 : 1)), w = (c.w - (sp - 1) * gap) / sp;
    const st = c.doc?.s || {}, M = AB.masse ? AB.masse(st) : { W: 210, H: 297 };
    /* nutzbare Höhe einer Seite wie im Layout: Rand oben/unten, Seitenzahl, Heftrand oben; Blattkopf nur auf Seite 1 */
    const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h + 5 : 0;
    const seiteH = M.H - 2 * (st.rand ?? 14) - (st.seitenzahl ? 4 : 0) - (st.loch && st.lochSeite === "oben" ? Math.max(0, (st.heft ?? 25) - (st.rand ?? 14)) : 0) - 1.5;
    const reihen = Math.ceil(l.length / sp), qH = d.quelle !== false ? 6.5 : 0;
    const frei = z => seiteH - (z === 0 ? kopfH : 7) - (z === reihen - 1 ? qH : 0);
    let svg = "", y = 0; const br = [];
    for (let z = 0; z * sp < l.length; z++) {
      const teil = l.slice(z * sp, z * sp + sp);
      /* Reihe angleichen: gleiche Titelgröße (die kleinste), Bilder unter der längsten Tabelle */
      const zeichne = (g, f) => teil.map((s, k) => steckbrief(s, e, c, w, z * sp + k, g, f));
      const fest = { ng: Math.min(...zeichne().map(r => r.ng)) };
      fest.yBild = Math.max(...zeichne(undefined, fest).map(r => r.yTab));
      let reihe = zeichne(undefined, fest), h = Math.max(...reihe.map(r => r.h));
      if (h > frei(z)) { const g = Math.max(25, e.gr - (h - frei(z))); reihe = zeichne(g, fest); h = Math.max(...reihe.map(r => r.h)); }
      reihe.forEach((r, k) => { svg += `<g transform="translate(${r2(k * (w + gap))} ${r2(y)})">${r.svg}</g>`; });
      y += h; br.push(y); y += 7;
    }
    y -= 7;
    if (d.quelle !== false) {
      const WERK = { tpw: "Th. Gretler, Tiere und Pflanzen am Wasser, Kosmos 2023" };
      const fibel = [...new Set(l.filter(s => !s.werk).map(s => s.quelle.replace(/ S\. .*/, "")).filter(Boolean))].join(", ");
      const buecher = [...new Set(l.filter(s => s.werk).map(s => WERK[s.werk] || s.quelle.replace(/ S\. .*/, "")))];
      const fotos = [...new Set(l.filter(s => s.werk).flatMap(s => (s.fotos || []).slice(0, e.bild === "keins" ? 0 : e.bild === "eins" ? 1 : 2)).filter(Boolean))];
      const q = [fibel && fibel + " (Bundesministerium für Landwirtschaft, Ernährung und Heimat)", ...buecher, fotos.length && "Fotos: " + fotos.join(", ")].filter(Boolean).join(" · ");
      if (q) { svg += txt(0, y + 4.5, "Quelle: " + q, { fam: c.fam, size: c.size * .62, farbe: FARBE.grau }); y += 6; }
    }
    return { h: y, svg, br };
  };
}

/* ---------- Bildersätze aus den Steckbrief-Zeichnungen ----------
   Je Thema eine Kategorie: jede Gruppe ab vier Bildern, dazu „Alle – Thema“ und bei Bäumen „Blätter und Früchte“.
   Im Sammelsatz keine Einträge wie „Der Hund ist / spielbereit“ (Körpersprache). */
if (AB.bildsatz) {
  const slug = t => t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const artikel = a => /^(der|die|das)$/i.test(a || "") ? a.toLowerCase() : "";
  const item = (s, b) => ({ f: b.replace(/\.webp$/, ""), w: s.name, a: artikel(s.art) });
  const quelle = l => "Zeichnungen: " + [...new Set(l.map(s => (s.quelle || "").replace(/ S\. .*/, "")).filter(Boolean))].join(", ") + " (Bundesministerium für Landwirtschaft, Ernährung und Heimat)";
  const satz = (id, name, kat, l, bild = s => s.bilder[0]) => AB.bildsatz(id, { name, kat, thema: l[0].fach + "/" + l[0].thema, ordner: "bilder/", endung: ".webp", quelle: quelle(l), get qs() { return [...new Set(l.map(s => AB.quelleVonSteckbrief?.(s)).filter(Boolean))]; }, items: l.map(s => item(s, bild(s))) });
  const themen = {};
  for (const s of ROH()) if (s.bilder?.length && !s.werk) (themen[s.thema] ||= { titel: s.themaTitel, l: [] }).l.push(s);
  for (const [tid, t] of Object.entries(themen)) {
    const gr = {};
    for (const s of t.l) (gr[s.gruppe || ""] ||= []).push(s);
    for (const [g, l] of Object.entries(gr)) if (g && l.length >= 4) satz(`sb-${tid}-${slug(g)}`, g, t.titel, l);
    const nomen = t.l.filter(s => !s.art || artikel(s.art));
    if (Object.keys(gr).length > 1 && nomen.length >= 4) satz(`sb-${tid}-alle`, "Alle – " + t.titel, t.titel, nomen);
    const blatt = t.l.filter(s => s.bilder.some(b => /-blatt\.webp$/.test(b)));
    if (blatt.length >= 4) satz(`sb-${tid}-blaetter`, "Blätter und Früchte", t.titel, blatt, s => s.bilder.find(b => /-blatt\.webp$/.test(b)));
  }
}
})();
