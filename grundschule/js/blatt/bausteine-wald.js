/* Arbeitsblatt – Exkursion in den Wald (Thema Lebensraum Wald → Exkursion)
   Wald-Bingo, Sinneskarten für die Tüten („Wir werden Naturentdecker“), Farbkarte für die Naturschatzkiste (Eierkarton) und Waldalphabet.
   Grundlage: Handouts des Seminars „FDG SUNB #02“ (Universität Erfurt, SoSe 2026), Aufträge sprachlich und fachlich überarbeitet
   (siehe inhalte/sachunterricht/wald.md, Abschnitt Exkursion). Symbole: js/blatt/waldsymbole.js (eigener Satz, farbig oder als Umriss). */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, mischen, umbrechen } = AB;
const W = () => AB.WALDSYM;
const T = (text, o, c) => AB.satzSprache ? AB.satzSprache(text, o, c) : satz(text, o);
const esc = s => String(s ?? "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
/* Farbfamilie Wald (Salbei, Sand) – hell genug für den Druck, alles abschaltbar */
const TOENE = ["#eef4e6", "#f4efe1", "#e6efe0", "#f1f2e4"];
const RAND = "#9fbf83", TITEL = "#2f5d3f";
/* Ausschneidebögen: gemeinsame Logik in layout.js (AB.kartenBogen, AB.bogen, AB.BOGEN_BLATT) */
const bogen = (c, d) => AB.bogen(c, d), kartenBogen = (...a) => AB.kartenBogen(...a), BOGEN_BLATT = () => AB.BOGEN_BLATT();
/* Auswahl mit kleinen Symbolen (Motive, Sinne) – Klick schaltet um, Gruppen mit Zwischentitel */
const chipWahl = (d, k, ids, gruppen) => {
  const an = new Set(d[k] || []), W_ = W();
  const chip = id => `<button class="ab-wsym ${an.has(id) ? "an" : ""}" data-a="wsym" data-k="${k}" data-id="${id}" data-tip="${esc(W_.SYM[id][0])}"><svg viewBox="0 0 100 100">${W_.sym(id, 0, 0, 100)}</svg><span>${esc(W_.SYM[id][0])}</span></button>`;
  return gruppen.map(([name, g]) => { const l = ids.filter(id => W_.SYM[id][2] === g); return l.length ? `<div class="ab-wsym-gr">${name ? `<small>${esc(name)}</small>` : ""}<div class="ab-wsym-raster">${l.map(chip).join("")}</div></div>` : ""; }).join("");
};
const wsymAktion = (d, ds) => { const k = ds.k, l = new Set(d[k] || []); if (l.has(ds.id)) l.delete(ds.id); else l.add(ds.id); d[k] = (W().LISTE.map(x => x.id)).filter(id => l.has(id)); };

/* =====================================================================
   Wald-Bingo
   ===================================================================== */
const BINGO_IDS = () => W().LISTE.filter(x => ["pflanze", "tier", "sonst"].includes(x.gruppe)).map(x => x.id);
/* die 16 Motive des Handouts (Blume, Käfer, Zweig, Ameise, Vogel, bemooster Stein, Eichenblatt, Feder, Herbstblatt, Baum, Pilz, Zapfen, Bucheckern, Schmetterling, Müll, Tierspuren) */
const BINGO_HANDOUT = ["eichenblatt", "buchenblatt", "zapfen", "buchecker", "moos", "pilz", "blume", "zweig", "laubbaum", "kaefer", "ameise", "schmetterling", "vogel", "feder", "spuren", "muell"];
const BINGO_STD = [...BINGO_HANDOUT, "eichel", "ahornsamen", "farn", "stein", "schnecke", "spinnennetz"];
function bingoGen(d) {
  const n = +d.n || 4, k = Math.max(1, +d.karten || 1), pool = (d.motive || BINGO_STD).filter(id => W().SYM[id]);
  const mitte = d.joker && n % 2 === 1, braucht = n * n - (mitte ? 1 : 0);
  d.p = [];
  for (let i = 0; i < k; i++) {
    let l = mischen(pool).slice(0, braucht);
    while (l.length < braucht && pool.length) l.push(...mischen(pool).slice(0, braucht - l.length));
    if (mitte) l.splice(Math.floor(n * n / 2), 0, "*");
    d.p.push(l);
  }
}
function bingoKarte(d, c, w, h, liste) {
  const farbig = d.farbig !== false, n = +d.n || 4, pad = Math.max(3, w * .045);
  const titelH = d.titel === "" ? 0 : Math.min(14, Math.max(8, w * .085));
  const innenW = w - 2 * pad, innenH = h - 2 * pad - titelH - (titelH ? pad * .6 : 0);
  /* Felder füllen die Karte; leicht rechteckig ist erlaubt (Bild und Wort haben dann mehr Platz) */
  const zx0 = innenW / n, zy0 = innenH / n, zx = Math.min(zx0, zy0 * 1.3), zy = Math.min(zy0, zx * 1.3), z = Math.min(zx, zy), gap = z * .08;
  const x0 = (w - zx * n) / 2, y0 = pad + titelH + (titelH ? pad * .6 : 0) + (innenH - zy * n) / 2;
  let svg = farbig
    ? S.rect(0, 0, w, h, { fill: RAND, farbe: "none", rx: 5 }) + S.rect(1.6, 1.6, w - 3.2, h - 3.2, { fill: "#fff", farbe: "none", rx: 4 })
    : S.rect(.3, .3, w - .6, h - .6, { farbe: FARBE.linie, d: .5, rx: 4 });
  if (titelH) {
    const t = d.titel ?? "WALD-BINGO", fs = Math.min(titelH * .78 / PT, (w - 2 * pad) / Math.max(1, txtBreite(t, { fam: c.fam, size: 1, b: true })));
    svg += txt(w / 2, pad + titelH * .82, t, { fam: c.fam, size: fs, b: true, anchor: "mitte", farbe: farbig ? TITEL : FARBE.tinte, ohneHilfe: true });
  }
  const wortS = Math.min(c.size * .72, z * .16 / PT), mitWort = d.woerter !== false && wortS * PT > 1.6;
  liste.forEach((id, i) => {
    const sw = zx - gap, sh = zy - gap, s = Math.min(sw, sh), x = x0 + (i % n) * zx + gap / 2, y = y0 + Math.floor(i / n) * zy + gap / 2;
    svg += S.rect(x, y, sw, sh, farbig ? { fill: TOENE[(i + Math.floor(i / n)) % 2 ? 1 : 0], farbe: "none", rx: s * .16 } : { farbe: FARBE.hell, d: .3, rx: s * .16 });
    if (id === "*") { svg += txt(x + sw / 2, y + sh / 2 + s * .12, "★", { fam: c.fam, size: s * .5 / PT, anchor: "mitte", farbe: farbig ? "#e6b552" : FARBE.grau, ohneHilfe: true }); return; }
    const sy = W().SYM[id]; if (!sy) return;
    /* Bild und Wort als Block mittig im Feld */
    const g = mitWort ? Math.min(sw * .74, sh * .66) : s * .82, wh = mitWort ? wortS * PT * 1.25 : 0, blockH = g + wh, gy = y + (sh - blockH) / 2;
    svg += W().sym(id, x + (sw - g) / 2, gy, g, { farbig });
    if (mitWort) { const wo = sy[0], ws = Math.min(wortS, (sw - 1.5) / Math.max(1, txtBreite(wo, { fam: c.fam, size: 1 }))); svg += txt(x + sw / 2, gy + g + wh * .82, wo, { fam: c.fam, size: ws, anchor: "mitte", farbe: farbig ? "#3b4a42" : FARBE.tinte }); }
  });
  return svg;
}
baustein("waldbingo", {
  blatt: BOGEN_BLATT,
  name: "Wald-Bingo", kat: "sache", versteckt: true, ohneBeispiel: true,
  such: "bingo wald waldbingo exkursion suchen finden natur symbole karte ausschneiden draußen naturerfahrung",
  ic: "M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16",
  neu: () => ({ anw: "", n: 4, karten: 2, woerter: true, farbig: true, joker: false, titel: "WALD-BINGO", motive: BINGO_STD.slice() }),
  anw: "",
  f: [
    { t: "wahl", k: "n", l: "Felder", o: [["3", "3 × 3"], ["4", "4 × 4"], ["5", "5 × 5"]], gen: true },
    { t: "wahl", k: "karten", l: "Karten je Seite", o: [["1", "1"], ["2", "2"], ["4", "4"]], gen: true },
    { t: "an", k: "joker", l: "Freies Feld in der Mitte", gen: true, wenn: d => (+d.n || 4) % 2 === 1 },
    { t: "an", k: "woerter", l: "Wörter unter den Bildern", standard: true },
    { t: "an", k: "farbig", l: "Farbig", standard: true },
    { t: "text", k: "titel", l: "Überschrift der Karte" },
    { t: "eigen", k: "motive", l: "Motive", html: d => `${chipWahl(d, "motive", BINGO_IDS(), [["Pflanzen und Früchte", "pflanze"], ["Tiere und Tierspuren", "tier"], ["Sonstiges", "sonst"]])}
      <small class="ab-wsym-hw">${(d.motive || []).length} gewählt – jede Karte zieht ${(+d.n || 4) ** 2 - (d.joker && (+d.n || 4) % 2 ? 1 : 0)} davon in eigener Reihenfolge.</small>` },
    { t: "wuerfel", l: "Karten neu mischen" },
  ],
  aktion: { wsym(d, ds) { wsymAktion(d, ds); bingoGen(d); } },
  gen: bingoGen,
  render(d, c) {
    if (!d.p || d.p.length !== (+d.karten || 1) || d.p[0]?.length !== (+d.n || 4) ** 2) bingoGen(d);
    if (!d.p[0]?.length) return { h: 12, svg: satz("Bitte Motive auswählen.", { fam: c.fam, size: c.size * .85, w: c.w, x0: 0, y0: 2, farbe: FARBE.grau }).svg };
    const k = d.p.length, sp = k === 4 ? 2 : 1, zeilen = k === 1 ? 1 : 2, titelAnteil = d.titel === "" ? 0 : .1;
    /* Karte im Kasten: möglichst groß, mittig */
    return kartenBogen(c, d, sp, zeilen, k, (i, bw, bh) => {
      const kw = Math.min(bw, bh / (1 + titelAnteil) * 1.3), kh = Math.min(bh, kw * (1 + titelAnteil) * 1.3);
      return `<g transform="translate(${r2((bw - kw) / 2)} ${r2((bh - kh) / 2)})">${bingoKarte(d, c, kw, kh, d.p[i])}</g>`;
    });
  },
});

/* =====================================================================
   Sinneskarten für die Tüten („Wir werden Naturentdecker“)
   Aufträge aus dem Handout, sprachlich vereinheitlicht und auf Sicherheit geprüft; „Körper“ ist eine Ergänzung
   (Gleichgewichts- und Temperatursinn – das Handout weist darauf hin, dass es mehr als die fünf klassischen Sinne gibt).
   ===================================================================== */
const SINNE = {
  auge: ["Sehen", "#e6efe0", [
    "Finde etwas, das kleiner ist als dein Daumen.",
    "Finde einen Ort, der aussieht, als würden dort kleine Feen oder Kobolde wohnen.",
    "Finde ein Tier oder eine Spur von einem Tier. Schau es nur an.",
    "Finde etwas Rundes.",
    "Finde deinen Lieblingsbaum. Wie heißt der Baum?",
    "Finde etwas, das wie ein Gesicht aussieht.",
    "Finde einen Stock, der wie ein Zauberstab aussieht.",
    "Finde zwei Dinge in der gleichen Farbe.",
    "Finde drei verschiedene Blätter auf dem Boden. Zu welcher Pflanze gehören sie?",
    "Finde etwas Rotes. Pflücke es nicht und iss es nicht.",
  ]],
  ohr: ["Hören", "#f4efe1", [
    "Hörst du ein ganz leises Geräusch? Was ist es?",
    "Klopfe vorsichtig mit einem Stock an Bäume, auf den Boden und auf einen Stein. Klingt alles gleich?",
    "Sei ganz leise und gehe ein paar Schritte. Welche Geräusche machst du beim Gehen?",
    "Hörst du einen Vogel? Wie klingt er? Mache ihn nach.",
    "Finde etwas, mit dem man Musik machen kann.",
  ]],
  nase: ["Riechen", "#f6e9e1", [
    "Mache die Augen zu. Ein anderes Kind gibt dir etwas zum Riechen. Was ist es?",
    "Suche einen Ort, der ganz besonders riecht. Wie riecht es dort?",
    "Wie riecht Moos?",
    "Wie riecht Rinde?",
    "Wie riecht ein Stein?",
  ]],
  hand: ["Tasten", "#eef1e3", [
    "Finde etwas, das sich weich anfühlt.",
    "Finde etwas, das sich rau anfühlt.",
    "Finde etwas, das sich glatt anfühlt.",
    "Mache die Augen zu. Ein anderes Kind legt dir etwas in die Hand. Was ist es? Beschreibe, was du fühlst.",
  ]],
  stern: ["Extra", "#f7efd6", [
    "Lege ein Gesicht aus Dingen, die du unterwegs findest.",
    "Finde drei oder fünf Steine. Lege sie der Größe nach. Fange mit dem kleinsten an.",
    "Baue einen kleinen Barfußpfad und probiere ihn aus.",
  ]],
  koerper: ["Körper", "#e4eef2", [
    "Balanciere über einen Baumstamm, der fest am Boden liegt. Was hilft dir, das Gleichgewicht zu halten?",
    "Stehe mit geschlossenen Augen auf einem Bein. Wie lange schaffst du es?",
    "Finde etwas, das sich kühl anfühlt, und etwas, das sich warm anfühlt.",
  ]],
};
const SINN_IDS = Object.keys(SINNE);
AB.festeTexte = [...(AB.festeTexte || []), ...SINN_IDS.flatMap(k => [SINNE[k][0], ...SINNE[k][2]]), "Sehen", "Hören", "Riechen", "Tasten", "Extra", "Körper"];
const eigeneAuftraege = d => String(d.eigene || "").split("\n").map(z => z.trim()).filter(Boolean).map(z => {
  const m = z.match(/^(sehen|hören|hoeren|riechen|tasten|extra|stern|körper|koerper)\s*:\s*(.+)$/i);
  const map = { sehen: "auge", hören: "ohr", hoeren: "ohr", riechen: "nase", tasten: "hand", extra: "stern", stern: "stern", körper: "koerper", koerper: "koerper" };
  return m ? [map[m[1].toLowerCase()], m[2], 1] : ["stern", z, 1];
});
/* Kartenliste d.items = [[sinn, auftrag, eigen?], …] – jede Karte einzeln entfernbar (Rechtsklick, Auswahlrechteck + Entf, × an der Karte),
   Texte direkt auf der Karte bearbeitbar. Ältere Blätter (nur Sinne bzw. Textfeld „Sinn: Auftrag“) werden einmal umgestellt. */
const STD_SINNE = ["auge", "ohr", "nase", "hand", "stern"];
const sinnKarten = d => {
  if (!Array.isArray(d.items)) {
    const sinne = (d.sinne || STD_SINNE).filter(s => SINNE[s]);
    d.items = d.eigeneAn ? eigeneAuftraege(d) : sinne.flatMap(s => SINNE[s][2].map(t => [s, t]));
    delete d.eigeneAn; delete d.eigene;
  }
  d.items = d.items.filter(k => Array.isArray(k) && SINNE[k[0]]);
  return d.items;
};
/* neue Karte hinter die letzte Karte desselben (oder eines früheren) Sinns, damit die Sinne beisammenbleiben */
const kartenEinfuegen = (d, neu) => {
  const l = sinnKarten(d);
  for (const k of neu) { const r = SINN_IDS.indexOf(k[0]); let pos = 0; for (let i = l.length - 1; i >= 0; i--) if (SINN_IDS.indexOf(l[i][0]) <= r) { pos = i + 1; break; } l.splice(pos, 0, k); }
};
/* Anordnung je Seite: Spalten × Zeilen, Hoch- oder Querformat (das Format gilt für den Seitenabschnitt des Bogens) */
const RASTER = [["2x2", 2, 2], ["2x3", 2, 3], ["3x3", 3, 3], ["2x4", 2, 4], ["3x4", 3, 4]];
const rasterVon = d => {
  const r = RASTER.find(x => x[0] === d.raster);
  if (r) return d.rasterFmt === "quer" ? [r[2], r[1]] : [r[1], r[2]];
  const je = +d.je || 8; return je === 12 ? [3, 4] : je === 4 ? [2, 2] : [2, 4];
};
const rasterAkt = d => d.raster ? `${d.rasterFmt === "quer" ? "q" : "h"}-${d.raster}` : `h-${{ 12: "3x4", 4: "2x2" }[+d.je] || "2x4"}`;
const rasterHtml = d => {
  const akt = rasterAkt(d);
  const bild = (fmt, sp, zl) => { const W = fmt === "quer" ? 30 : 21, H = fmt === "quer" ? 21 : 30, g = 1.4, cw = (W - g * (sp + 1)) / sp, ch = (H - g * (zl + 1)) / zl;
    let r = `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="1.5" class="pap"/>`;
    for (let y = 0; y < zl; y++) for (let x = 0; x < sp; x++) r += `<rect x="${r2(g + x * (cw + g))}" y="${r2(g + y * (ch + g))}" width="${r2(cw)}" height="${r2(ch)}" rx=".8" class="kar"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;height:${H}px">${r}</svg>`; };
  const reihe = fmt => RASTER.map(([k, a, b]) => { const sp = fmt === "quer" ? b : a, zl = fmt === "quer" ? a : b, id = `${fmt[0]}-${k}`;
    return `<button class="${akt === id ? "an" : ""}" data-a="akRaster" data-v="${k}" data-fmt="${fmt}" data-tip="${sp * zl} Karten je Seite (${fmt === "quer" ? "Querformat" : "Hochformat"})">${bild(fmt, sp, zl)}<span>${sp * zl}</span></button>`; }).join("");
  return `<div class="ab-akraster"><small>Hoch</small><div>${reihe("hoch")}</div><small>Quer</small><div>${reihe("quer")}</div></div>`;
};
const neuHtml = d => {
  const s = SINNE[d.neuSinn] ? d.neuSinn : "auge", W_ = W();
  return `<div class="ab-akneu"><div class="ab-akneu-sinne">${SINN_IDS.map(id => `<button class="${id === s ? "an" : ""}" data-a="akSinn" data-id="${id}" data-tip="${esc(SINNE[id][0])}"><svg viewBox="0 0 100 100">${W_.sym(id, 0, 0, 100)}</svg></button>`).join("")}</div>
    <textarea data-k="neuText" data-enter="akDazu" rows="2" placeholder="Neuer Auftrag (${esc(SINNE[s][0])}) …">${esc(d.neuText || "")}</textarea>
    <button class="knopf" data-a="akDazu">Karte hinzufügen</button></div>`;
};
/* Kopf und Innenabstand der Karte (kompakt: schmaler Kopf, weniger Rand – mehr Platz für den Auftrag) */
const kopfH = (h, w) => Math.min(h * .22, Math.max(8, w * .12));
const padW = w => Math.max(2.6, w * .045);
function sinnKarte(d, c, w, h, sinn, text, gr, i, kopfFix) {
  const farbig = d.farbig !== false, [name, ton] = SINNE[sinn] || SINNE.stern, kopf = kopfFix || kopfH(h, w), pad = padW(w), rx = 3.5;
  /* Karte mit runden Ecken; der Kopf in der Farbe des Sinns */
  let svg = farbig
    ? `<path d="M0 ${r2(kopf)}V${rx}Q0 0 ${rx} 0H${r2(w - rx)}Q${r2(w)} 0 ${r2(w)} ${rx}V${r2(kopf)}Z" fill="${ton}"/>` + S.rect(.2, .2, w - .4, h - .4, { farbe: aufhellenHex(ton), d: .4, rx })
    : S.rect(.2, .2, w - .4, h - .4, { farbe: FARBE.hell, d: .35, rx }) + S.linie(0, kopf, w, kopf, { farbe: FARBE.hell, d: .3 });
  const g = kopf * .78;
  svg += W().sym(sinn, pad, (kopf - g) / 2, g, { farbig });
  svg += T(name, { fam: c.fam, size: Math.min(c.size * .95, kopf * .42 / PT), w: w - 2 * pad - g - 2, x0: pad + g + 2.5, y0: kopf / 2 - Math.min(c.size * .95, kopf * .42 / PT) * PT * .75, farbe: farbig ? TITEL : FARBE.tinte }, c).svg;
  /* Auftrag: so groß wie möglich, ohne überzulaufen */
  const verf = h - kopf - 2 * pad, t = T(text, { fam: c.fam, size: gr, w: w - 2 * pad, x0: pad, y0: 0 }, c);
  const ty = kopf + pad + Math.max(0, (verf - t.h) * .5);
  svg += `<g transform="translate(0 ${r2(ty)})">${t.svg}</g>`;
  if (i == null) return svg;
  /* Trefferfläche der Karte (einzeln markieren/entfernen), Auftrag direkt bearbeiten, × zum Entfernen */
  const zonen = [
    { t: "text", k: "items", plain: true, x: pad, y: Math.min(ty, kopf + pad), w: w - 2 * pad, h: Math.max(t.h, gr * PT * 1.45), size: gr, lh: 1.45,
      lies: b => b.items?.[i]?.[1] || "", schreib: (b, v) => { if (b.items?.[i]) b.items[i][1] = v; } },
    { t: "weg", x: w - 6.2, y: 1.2, w: 5, h: 5, klick: b => { if (b.items?.length > 1) b.items.splice(i, 1); } },
  ];
  return { svg: `<rect data-item="${i}" x="0" y="0" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>` + svg, zonen };
}
/* Rahmenfarbe zur Kopffarbe: etwas kräftiger als der helle Ton */
const aufhellenHex = f => { const n = parseInt(f.slice(1), 16), m = v => Math.round(v * .86); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; };
function sinnSchild(d, c, w, h, sinn) {
  const farbig = d.farbig !== false, [name, ton] = SINNE[sinn], g = Math.min(w * .6, h * .6);
  let svg = farbig ? S.rect(0, 0, w, h, { fill: ton, farbe: "none", rx: 5 }) : S.rect(.2, .2, w - .4, h - .4, { farbe: FARBE.hell, d: .35, rx: 5 });
  svg += W().sym(sinn, (w - g) / 2, h * .08, g, { farbig });
  const fs = Math.min(h * .13 / PT, 34, w * .8 / Math.max(1, txtBreite(name, { fam: c.fam, size: 1 })));
  svg += T(name, { fam: c.fam, size: fs, w: w * .9, x0: w * .05, y0: h * .74, align: "mitte", farbe: farbig ? TITEL : FARBE.tinte }, c).svg;
  return svg;
}
baustein("sinneskarten", {
  blatt: BOGEN_BLATT,
  name: "Aktionskarten (Naturentdecker)", kat: "sache", versteckt: true, ohneBeispiel: true,
  such: "sinne sinneskarten naturentdecker tüten auftragskarten wald exkursion sehen hören riechen tasten gleichgewicht karten ausschneiden",
  ic: "M3 5h8v14H3zM13 5h8v14h-8zM5.5 9h3M15.5 9h3",
  lasso: true,   // Ziehen auf den Karten zieht ein Auswahlrechteck (der Bogen füllt die Seite, Verschieben ergibt keinen Sinn)
  neu: () => ({ anw: "", art: "karten", sinne: STD_SINNE.slice(), raster: "2x4", rasterFmt: "hoch", groesse: "gleich", farbig: true, neuSinn: "auge" }),
  f: [
    { t: "wahl", k: "art", l: "Drucken", o: [["karten", "Aktionskarten"], ["schilder", "Schilder für die Tüten"]] },
    { t: "eigen", k: "sinne", l: "Sinne", html: d => chipWahl(d, "sinne", SINN_IDS, [["", "sinn"]]) + `<small class="ab-wsym-hw">„Körper“ ergänzt Gleichgewicht und Temperatur: Es gibt mehr als fünf Sinne.</small>` },
    { t: "wahl", k: "groesse", l: "Kartengröße", o: [["gleich", "Alle gleich"], ["passend", "Passend zum Text"]], wenn: d => d.art !== "schilder" },
    { t: "eigen", k: "raster", l: "Anordnung", html: rasterHtml, wenn: d => d.art !== "schilder" },
    { t: "eigen", k: "neuText", l: "Eigener Auftrag", html: neuHtml, wenn: d => d.art !== "schilder" },
    { t: "eigen", k: "anzahl", l: "", wenn: d => d.art !== "schilder", html: d => { const l = sinnKarten(d), e = l.filter(k => k[2]).length;
      return `<small class="ab-wsym-hw">${l.length} Karten${e ? ` (${e} eigene)` : ""}</small><button class="ab-aklink" data-a="akStandard">Entfernte Aufträge wiederherstellen</button>`; } },
    { t: "an", k: "farbig", l: "Farbig", standard: true },
  ],
  aktion: {
    wsym(d, ds) {
      const vorher = new Set(d.sinne || []); wsymAktion(d, ds); d.sinne = SINN_IDS.filter(s => (d.sinne || []).includes(s));
      if (!SINNE[ds.id] || d.art === "schilder") return;
      const l = sinnKarten(d);
      if (vorher.has(ds.id)) d.items = l.filter(k => k[0] !== ds.id || k[2]);   // Sinn abgewählt: seine Standardkarten raus, eigene bleiben
      else kartenEinfuegen(d, SINNE[ds.id][2].filter(t => !l.some(k => k[0] === ds.id && k[1] === t)).map(t => [ds.id, t]));
    },
    akRaster(d, ds) { d.raster = ds.v; d.rasterFmt = ds.fmt; delete d.je; },
    akSinn(d, ds) { d.neuSinn = ds.id; },
    akDazu(d) { const t = String(d.neuText || "").trim(); if (!t) return; kartenEinfuegen(d, [[SINNE[d.neuSinn] ? d.neuSinn : "auge", t, 1]]); d.neuText = ""; },
    akStandard(d) { const l = sinnKarten(d); kartenEinfuegen(d, (d.sinne || []).filter(s => SINNE[s]).flatMap(s => SINNE[s][2].filter(t => !l.some(k => k[0] === s && k[1] === t)).map(t => [s, t]))); },
  },
  render(d, c) {
    if (d.art === "schilder") {
      /* sechs Schilder je Blatt (2 × 3): alle Sinne auf einem Bogen */
      const l = (d.sinne || []).filter(s => SINNE[s]); if (!l.length) return { h: 12, svg: satz("Bitte Sinne auswählen.", { fam: c.fam, size: c.size * .85, w: c.w, x0: 0, y0: 2, farbe: FARBE.grau }).svg };
      return kartenBogen(c, d, 2, 3, l.length, (i, bw, bh) => sinnSchild(d, c, bw, bh, l[i]));
    }
    const karten = sinnKarten(d); if (!karten.length) return { h: 12, svg: satz("Keine Aufträge ausgewählt.", { fam: c.fam, size: c.size * .85, w: c.w, x0: 0, y0: 2, farbe: FARBE.grau }).svg };
    const [sp, zj] = rasterVon(d);
    /* Kastengröße wie im Bogen, damit die gemeinsame Schriftgröße passt */
    const B = bogen(c, d), kw = B.ok ? B.W / sp - 2 * B.m : c.w / sp - 6, kh = B.ok ? B.H / zj - 2 * B.m : B.Hc / zj - 6;
    /* Schriftgröße: eine gemeinsame, die für fast alle Aufträge passt; nur die wenigen langen werden kleiner (statt alle klein) */
    /* Schrift: höchstens zwei Größen, die kleinere höchstens 20 % kleiner; schmaler Kopf, damit der Auftrag möglichst groß dasteht */
    const kopf = kopfH(kh, kw), pad = padW(kw), verf = kh - kopf - 2 * pad, tw = kw - 2 * pad;
    const hoehe = (t, g) => T(t, { fam: c.fam, size: g, w: tw, x0: 0, y0: 0 }, c).h;
    const passt = t => { let g = Math.min(c.size * 1.4, 21); for (; g > 7; g -= .25) if (hoehe(t, g) <= verf * .97) break; return g; };
    const fit = karten.map(([, t]) => passt(t)), sortiert = [...fit].sort((a, b) => a - b), min = sortiert[0];
    const gemeinsam = Math.min(sortiert[Math.min(sortiert.length - 1, Math.floor(sortiert.length * .15))], min / .8);
    const klein = Math.min(...fit.filter(g => g < gemeinsam), gemeinsam);
    let r;
    if (d.groesse === "passend") {
      /* Karten passend zum Text: eine Schrift für alle, jede Reihe so hoch wie ihr längster Auftrag.
         Innerhalb eines Sinns stehen ähnlich lange Aufträge nebeneinander, damit wenig Platz verloren geht. */
      const g = Math.max(gemeinsam, Math.min(c.size * 1.2, 18)), minH = Math.max(kopf + 2 * pad + g * PT * 2.9, kw * .42);
      const noetig = karten.map(([, t]) => Math.max(minH, kopf + 2 * pad + hoehe(t, g) / .97));
      const ord = karten.map((_, i) => i).sort((a, b) => SINN_IDS.indexOf(karten[a][0]) - SINN_IDS.indexOf(karten[b][0]) || noetig[b] - noetig[a] || a - b);
      const hoehen = []; for (let k = 0; k < ord.length; k += sp) hoehen.push(Math.max(...ord.slice(k, k + sp).map(i => noetig[i])));
      r = AB.kartenBogenVar(c, d, sp, ord.length, hoehen, (k, bw, bh) => sinnKarte(d, c, bw, bh, karten[ord[k]][0], karten[ord[k]][1], g, ord[k], kopf));
    } else r = kartenBogen(c, d, sp, zj, karten.length, (i, bw, bh) => sinnKarte(d, c, bw, bh, karten[i][0], karten[i][1], fit[i] >= gemeinsam ? gemeinsam : klein, i));
    return { ...r, svg: r.svg + `<desc data-teile-nein="1"></desc>` };
  },
});

/* =====================================================================
   Naturschatzkiste: der Eierkarton als Bild (für die Anleitung)
   Die Fächer selbst sind ausgemalt; Fundstücke wahlweise in keinem, einem oder allen Fächern.
   ===================================================================== */
const SCHATZ_FARBEN = [
  ["dgruen", "Dunkelgrün", "#3f7a52"], ["hgruen", "Hellgrün", "#8fbf72"], ["gelb", "Gelb", "#e9c24a"], ["orange", "Orange", "#e0843f"],
  ["rot", "Rot", "#cf4a3c"], ["rosa", "Rosa", "#eba7b5"], ["lila", "Lila", "#9a78b8"], ["hbraun", "Hellbraun", "#c9955c"],
  ["dbraun", "Dunkelbraun", "#6b4a34"], ["grau", "Grau", "#9aa39e"], ["schwarz", "Schwarz", "#26302b"], ["weiss", "Weiß", "#ffffff"],
];
AB.festeTexte = [...AB.festeTexte, ...SCHATZ_FARBEN.map(f => f[1])];
const SCHATZ_STD = ["dgruen", "hgruen", "gelb", "orange", "rot", "hbraun", "dbraun", "grau", "schwarz", "weiss"];
/* Beispiel-Fundstück je Farbe (nur Dinge, die man aufheben darf) */
const SCHATZ_FUND = { dgruen: "farn", hgruen: "moos", gelb: "ahornsamen", orange: "buchenblatt", rot: "ahornblatt", hbraun: "eichel", dbraun: "zapfen", grau: "stein", weiss: "blume" };
const aufhellen = (f, k = .55) => { const n = parseInt(f.slice(1), 16), m = v => Math.round(v + (255 - v) * k); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; };
/* Kiste in Breite w (Höhe ergibt sich); d.felder, d.farben, d.inhalt, d.namen, farbig */
function kisteSvg(d, c, w, hMax, farbig) {
  const n = +d.felder || 10, sp = n / 2, farben = (d.farben || SCHATZ_STD).map(k => SCHATZ_FARBEN.find(f => f[0] === k)).filter(Boolean).slice(0, n);
  const namen = d.namen !== false, PULP = farbig ? "#efe6d2" : "#fff", PULP2 = farbig ? "#e2d6ba" : "#fff", LIN = FARBE.linie;
  /* Farbnamen: für alle Fächer gleich groß und lesbar. Wird es eng, stehen „Dunkel-“ und „grün“ untereinander (wenn die Höhe reicht), und die Kiste nutzt die ganze Breite. */
  const pad = 4, LESBAR = 9, zMax = (w - 2 * pad) / sp, namenL = farben.map(f => f[1]), sprache = AB.blattSprache?.(c);
  const teilen = t => { const m = /^(Dunkel|Hell)(.+)$/.exec(t); return m ? [m[1] + "-", m[2]] : [t]; };
  const laengster = l => Math.max(1, ...l.map(t => txtBreite(t, { fam: c.fam, size: 1 }))), passt = l => Math.min(Math.max(LESBAR, c.size * .7), (zMax - 1.2) / laengster(l));
  const hoehe = nh => hMax ? Math.min(zMax, (hMax - 2 * pad - 3) / 2 - nh) : zMax;   // Höhe eines Fachs ohne Namen
  const geteilt = namenL.flatMap(teilen), zwei = namen && !sprache && passt(namenL) < LESBAR && geteilt.length > namenL.length && hoehe(passt(geteilt) * PT * 2.24 + .8) >= (passt(namenL) < 6.5 ? 5.5 : 9), stuecke = zwei ? geteilt : namenL;
  const fs = passt(stuecke), zeile = fs * PT * 1.12, nh = namen ? zeile * (zwei ? 2 : 1) + .8 : 0;
  const z = Math.max(4, hoehe(nh));
  const zx = namen ? Math.min(zMax, Math.max(z, fs * laengster(stuecke) + 1.6)) : z;   // Fach darf breiter sein als hoch
  const kw = zx * sp + 2 * pad, zh = z + nh, th = 2 * zh + 2 * pad, x0 = (w - kw) / 2;
  const inhalt = d.inhalt || "eins", erstes = farben.findIndex(f => SCHATZ_FUND[f[0]]);
  let s = "";
  for (const lx of [kw * .3, kw * .7]) s += S.rect(x0 + lx - 7, th - 2, 14, 5, { fill: PULP2, farbe: LIN, d: .4, rx: 2 });
  s += S.rect(x0, 0, kw, th, { fill: PULP2, farbe: LIN, d: .45, rx: 5 }) + S.rect(x0 + 1.4, 1.4, kw - 2.8, th - 2.8, { fill: PULP, farbe: "none", rx: 4 });
  for (let i = 1; i < sp; i++) s += S.kreis(x0 + pad + i * zx, th / 2, Math.max(.8, z * .04), { fill: PULP2, farbe: LIN, d: .25 });
  for (let i = 0; i < n; i++) {
    const cx = x0 + pad + (i % sp + .5) * zx, cy = pad + Math.floor(i / sp) * zh + z / 2, f = farben[i], r = z * .4;
    s += S.kreis(cx, cy, r, { fill: f && farbig ? f[2] : "#fff", farbe: LIN, d: .45 });
    if (f && farbig) s += S.kreis(cx, cy + r * .08, r * .74, { fill: aufhellen(f[2]), farbe: "none" });
    const fund = f && SCHATZ_FUND[f[0]];
    if (fund && (inhalt === "alle" || inhalt === "eins" && i === erstes)) { const g = r * 1.5; s += W().sym(fund, cx - g / 2, cy - g / 2, g, { farbig }); }
    if (f && namen) {
      if (sprache) s += T(f[1], { fam: c.fam, size: fs, w: zx - 1, x0: cx - zx / 2 + .5, y0: cy + r + .2, align: "mitte" }, c).svg;
      else (zwei ? teilen(f[1]) : [f[1]]).forEach((t, q) => { s += txt(cx, cy + r + .4 + zeile * (q + .8), t, { fam: c.fam, size: fs, anchor: "mitte", farbe: FARBE.tinte }); });
    }
  }
  return { svg: s, h: th + 3 };
}

/* =====================================================================
   Spielanleitungen für die Kinder – ganz-, halb- oder viertelseitig zum Ausschneiden
   Texte nach den Handouts (Abschnitt Exkursion auf der Themenseite), kindgerecht und einheitlich:
   Titel · Bild · Das braucht ihr · So geht's (4 Schritte) · Achtung.
   ===================================================================== */
const SPIELE = {
  naturentdecker: { titel: "Wir werden Naturentdecker", bild: "naturentdecker",
    braucht: "Tüten mit Aktionskarten",
    schritte: ["Zieh eine Karte aus einer Tüte.", "Das Bild auf der Tüte zeigt dir, welchen Sinn du brauchst.", "Erfülle deinen Auftrag, bis die Zeit um ist.", "Erzählt euch: Was habt ihr entdeckt? Wie hat es sich angefühlt?"],
    achtung: "Nimm nichts in den Mund. Tiere schaust du nur an." },
  bingo: { titel: "Wald-Bingo", bild: "bingo",
    braucht: "Bingo-Karte und Stift",
    schritte: ["Geht durch den Wald und sucht die Dinge auf eurer Karte.", "Habt ihr etwas gefunden? Kreuzt es an.", "Ist eine Reihe voll? Ruft: „Bingo!“", "Zeigt euch, was ihr gefunden habt."],
    achtung: "Tiere und Pflanzen nur anschauen. Müll nicht anfassen, sondern zeigen." },
  memory: { titel: "Wald-Memory", bild: "memory",
    braucht: "gute Augen und ein gutes Gedächtnis",
    schritte: ["Unter dem Tuch liegen Dinge aus dem Wald. Schaut sie euch genau an.", "Das Tuch kommt wieder darüber. Merkt euch alles!", "Sucht im Wald genau diese Dinge.", "Vergleicht: Was habt ihr gefunden? Was war schwer?"],
    achtung: "Sammelt nur, was schon am Boden liegt." },
  schatzkiste: { titel: "Naturschatzkiste", bild: "kiste",
    braucht: "einen Eierkarton mit Farben",
    schritte: ["Schaut euch die Farben in eurem Eierkarton an.", "Sucht kleine Wald-Schätze in diesen Farben.", "Legt jeden Schatz in das Fach mit seiner Farbe.", "Zeigt euch eure Schatzkisten."],
    achtung: "Nehmt nur, was schon am Boden liegt. Nichts Lebendiges!" },
  alphabet: { titel: "Waldalphabet", bild: "alphabet",
    braucht: "einen Gruppennamen",
    schritte: ["Denkt euch einen Gruppennamen aus, zum Beispiel REH.", "Sucht zu jedem Buchstaben etwas im Wald: R wie Rinde, E wie Eichel, H wie Holz.", "Legt euren Namen mit den Fundstücken.", "Die anderen Gruppen raten euren Namen."],
    achtung: "Sammelt nur, was schon am Boden liegt." },
  barfuss: { titel: "Barfußpfad", bild: "barfuss",
    braucht: "Dinge vom Waldboden",
    schritte: ["Sammelt Steine, Rinde, Blätter, Zapfen und Moos.", "Legt daraus einen Pfad mit mehreren Feldern.", "Zieht am besten Schuhe und Strümpfe aus. Geht langsam über den Pfad.", "Was hat sich am schönsten angefühlt? Wie hast du dich gefühlt?"],
    achtung: "Schaut vorher nach Scherben und Dornen. Sucht danach eure Füße nach Zecken ab." },
};
const SPIEL_NAMEN = Object.entries(SPIELE).map(([k, v]) => [k, v.titel]);
AB.festeTexte = [...AB.festeTexte, "Das braucht ihr:", "So geht's:", "Achtung:", ...Object.values(SPIELE).flatMap(v => [v.titel, v.braucht, ...v.schritte, v.achtung])];
const BILD_VERH = 200 / 320;
const spielListe = d => { const l = (d.spiele || [d.spiel || "bingo"]).filter(k => SPIELE[k]); return l.length ? l : ["bingo"]; };
/* Bild des Spiels in Breite w (Höhe höchstens hMax) */
function spielBild(d, c, sp, w, hMax, farbig) {
  if (sp.bild === "kiste") return kisteSvg(d, c, w, hMax, farbig);
  let bw = w, bh = w * BILD_VERH; if (hMax && bh > hMax) { bh = hMax; bw = bh / BILD_VERH; }
  const x = (w - bw) / 2, src = `bilder/sachunterricht/exkursion/${sp.bild}${farbig ? "" : "-sw"}.webp`;
  return { svg: `<g>${S.bild(src, x, 0, bw, bh)}${S.rect(x, 0, bw, bh, { farbe: farbig ? "none" : FARBE.hell, d: .25, rx: 3 })}</g>`, h: bh, clip: [x, 0, bw, bh] };
}
/* Text-Teil (Titel, braucht, Schritte, Achtung) in Breite w bei Grundgröße fs → { svg, h } */
function spielText(d, c, sp, w, fs, farbig) {
  const o = { fam: c.fam }, grn = farbig ? TITEL : FARBE.tinte, eng = w < 120 ? .7 : 1; let y = 0, svg = "";
  const satzT = (text, size, x0, ww, extra = {}) => { const t = T(text, { ...o, size, w: ww, x0, y0: y, ...extra }, c); return t; };
  if (d.titelAn !== false) { const t = satzT(`**${sp.titel}**`, fs * (eng < 1 ? 1.3 : 1.45), 0, w, { farbe: grn }); svg += t.svg; y += t.h + fs * PT * .5 * eng; }
  if (d.braucht !== false) {
    const lab = T("Das braucht ihr:", { ...o, size: fs * .82, w, x0: 0, y0: y, farbe: FARBE.grau }, c); svg += lab.svg; y += lab.h + fs * PT * .1;
    const t = satzT(sp.braucht, fs, 0, w); svg += t.svg; y += t.h + fs * PT * .55 * eng;
  }
  const lab = T("So geht's:", { ...o, size: fs * .82, w, x0: 0, y0: y, farbe: FARBE.grau }, c); svg += lab.svg; y += lab.h + fs * PT * .15;
  const r = fs * PT * .62, ein = r * 2 + fs * PT * .45;
  sp.schritte.forEach((st, i) => {
    const t = satzT(st, fs, ein, w - ein), cy = y + fs * PT * .62;
    svg += S.kreis(r, cy, r, farbig ? { fill: "#5c9a5e", farbe: "none" } : { farbe: FARBE.linie, d: .3 });
    svg += txt(r, cy + r * .42, String(i + 1), { fam: c.fam, size: fs * .78, b: true, anchor: "mitte", farbe: farbig ? "#fff" : FARBE.tinte, ohneHilfe: true });
    svg += t.svg; y += t.h + fs * PT * .3 * eng;
  });
  if (d.achtungAn !== false) {
    y += fs * PT * .35 * eng;
    const pad = fs * PT * .45, ic = fs * PT * 1.05, t = T(sp.achtung, { ...o, size: fs * .92, w: w - 2 * pad - ic - pad, x0: pad + ic + pad, y0: y + pad }, c);
    const h = t.h + 2 * pad;
    svg += S.rect(0, y, w, h, farbig ? { fill: "#fbf1dc", farbe: "none", rx: 2.5 } : { farbe: FARBE.linie, d: .3, rx: 2.5 });
    /* Warndreieck */
    const tx = pad, ty = y + pad + .2;
    svg += `<path d="M${r2(tx + ic / 2)} ${r2(ty)}L${r2(tx + ic)} ${r2(ty + ic * .9)}H${r2(tx)}Z" fill="${farbig ? "#e6b552" : "#fff"}" stroke="${FARBE.linie}" stroke-width=".3" stroke-linejoin="round"/>`;
    svg += txt(tx + ic / 2, ty + ic * .78, "!", { fam: c.fam, size: ic * .62 / PT, b: true, anchor: "mitte", ohneHilfe: true });
    svg += t.svg; y += h;
  }
  return { svg, h: y };
}
/* eine Anleitung im Kasten w × h; Aufbau je nach Form: hoch (Bild oben) oder quer (Bild links) */
function anleitung(d, c, w, h, aussen) {
  const sp = SPIELE[d.spiel] || SPIELE.bingo, farbig = d.farbig !== false, pad = Math.min(8, Math.max(4, w * .045)), ap = aussen ?? pad, iw = w - 2 * ap, ih = h - 2 * ap;
  const quer = w > h * 1.15, mitBild = d.bildAn !== false;
  let best = null;
  for (let fs = Math.min(c.size * 1.6, 24); fs >= 7; fs -= .5) {
    if (quer) {
      const bw = mitBild ? iw * .46 : 0, gap = mitBild ? pad : 0, tw = iw - bw - gap, t = spielText(d, c, sp, tw, fs, farbig);
      if (t.h <= ih) { const b = mitBild ? spielBild(d, c, sp, bw, ih, farbig) : null; best = { fs, svg: (b ? `<g transform="translate(${r2(ap)} ${r2(ap + Math.max(0, (ih - b.h) / 2))})">${b.svg}</g>` : "") + `<g transform="translate(${r2(ap + bw + gap)} ${r2(ap + (ih - t.h) * .35)})">${t.svg}</g>` }; break; }
    } else {
      const t = spielText(d, c, sp, iw, fs, farbig), rest = ih - t.h - pad * .8;
      if (!mitBild && rest >= 0) { best = { fs, svg: `<g transform="translate(${r2(ap)} ${r2(ap + rest * .35)})">${t.svg}</g>` }; break; }
      if (mitBild && rest >= Math.min(ih * (h > 200 ? .4 : sp.bild === "kiste" && d.namen !== false ? .36 : .3), iw * BILD_VERH * (w < 120 ? (sp.bild === "kiste" && d.namen !== false ? .7 : .42) : .62))) {
        const b = spielBild(d, c, sp, iw, Math.min(rest, iw * BILD_VERH * 1.05), farbig), frei = rest - b.h;
        best = { fs, svg: `<g transform="translate(${r2(ap)} ${r2(ap + frei * .3)})">${b.svg}</g><g transform="translate(${r2(ap)} ${r2(ap + frei * .3 + b.h + pad * .8)})">${t.svg}</g>` }; break;
      }
    }
  }
  return best ? best.svg : "";
}
baustein("waldspiel", {
  blatt: BOGEN_BLATT,
  name: "Spielanleitung Wald", kat: "sache", versteckt: true, ohneBeispiel: true,
  such: "spielanleitung anleitung wald exkursion spiel naturentdecker bingo memory naturschatzkiste eierkarton waldalphabet barfußpfad karte ausschneiden",
  ic: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",
  neu: () => ({ anw: "", spiel: "schatzkiste", groesse: "halb", fuellen: true, farbig: true, bildAn: true, titelAn: true, braucht: true, achtungAn: true, inhalt: "eins", felder: "10", farben: SCHATZ_STD.slice(), namen: true }),
  f: [
    { t: "eigen", k: "spiele", l: "Spiele", html: d => { const an = spielListe(d); return `<div class="ab-wspiele">${SPIEL_NAMEN.map(([k, n]) => `<button class="${an.includes(k) ? "an" : ""}" data-a="spiel" data-id="${k}"><img src="bilder/sachunterricht/exkursion/${k === "schatzkiste" ? "schatzkiste" : SPIELE[k].bild}.webp" alt="">${an.includes(k) && an.length > 1 ? `<b>${an.indexOf(k) + 1}</b>` : ""}<span>${n}</span></button>`).join("")}</div>`; } },
    { t: "wahl", k: "groesse", l: "Größe", o: [["ganz", "Ganze Seite"], ["halb", "Halbe Seite"], ["viertel", "Viertel"]] },
    { t: "an", k: "fuellen", l: "Seite mit Kopien füllen", standard: true, wenn: d => d.groesse !== "ganz" },
    { t: "an", k: "bildAn", l: "Bild", standard: true },
    { t: "an", k: "braucht", l: "Das braucht ihr", standard: true },
    { t: "an", k: "achtungAn", l: "Achtung", standard: true },
    { t: "an", k: "farbig", l: "Farbig", standard: true },
    { t: "wahl", k: "inhalt", l: "Fundstücke im Bild", o: [["leer", "Leer"], ["eins", "Ein Fach"], ["alle", "Alle Fächer"]], wenn: d => spielListe(d).includes("schatzkiste") && d.bildAn !== false },
    { t: "wahl", k: "felder", l: "Fächer", o: [["6", "6"], ["10", "10"], ["12", "12"]], wenn: d => spielListe(d).includes("schatzkiste") && d.bildAn !== false },
    { t: "eigen", k: "farben", l: "Farben", wenn: d => spielListe(d).includes("schatzkiste") && d.bildAn !== false, html: d => { const an = d.farben || []; return `<div class="ab-wfarben">${SCHATZ_FARBEN.map(([k, n, f]) => `<button class="${an.includes(k) ? "an" : ""}" data-a="farbe" data-id="${k}" data-tip="${n}"><i style="background:${f}"></i>${n}</button>`).join("")}</div>`; } },
    { t: "an", k: "namen", l: "Farbnamen", standard: true, wenn: d => spielListe(d).includes("schatzkiste") && d.bildAn !== false },
  ],
  /* Noch eine Anleitung derselben Größe einfügen: kommt in die vorhandene (füllt die freien Felder, keine zweite Schneidekante) */
  zusammen(nb, b) {
    const g = nb.groesse || "halb"; if (g === "ganz" || (b.groesse || "halb") !== g) return false;
    nb.spiele = [...spielListe(nb), ...spielListe(b)]; nb.spiel = nb.spiele[0]; nb.fuellen = false; return true;
  },
  aktion: { farbe(d, ds) { const l = new Set(d.farben || []); if (l.has(ds.id)) l.delete(ds.id); else l.add(ds.id); d.farben = SCHATZ_FARBEN.map(f => f[0]).filter(k => l.has(k)); },
    /* Spiele an- und abwählen: mehrere Anleitungen teilen sich die Seite (Reihenfolge = Reihenfolge der Wahl) */
    spiel(d, ds) { const l = spielListe(d); d.spiele = l.includes(ds.id) ? (l.length > 1 ? l.filter(x => x !== ds.id) : l) : [...l, ds.id]; d.spiel = d.spiele[0]; } },
  render(d, c) {
    const gr = d.groesse || "halb", liste = spielListe(d);
    const sp = gr === "viertel" ? 2 : 1, zeilen = gr === "ganz" ? 1 : 2, proSeite = sp * zeilen;
    /* mehrere Spiele nacheinander; „Seite füllen“ wiederholt sie, bis die letzte Seite voll ist */
    const anzahl = d.fuellen === false || gr === "ganz" ? liste.length : Math.max(proSeite, Math.ceil(liste.length / proSeite) * proSeite);
    const cache = {};
    return kartenBogen(c, d, sp, zeilen, anzahl, (i, bw, bh) => { const k = liste[i % liste.length]; return cache[k] ||= anleitung({ ...d, spiel: k }, c, bw, bh, 0); });
  },
});

/* ---------- Im Editor: Sachunterricht → Lebensraum Wald ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "wald", themaName: "Lebensraum Wald", eintraege: [
  ...Object.entries(SPIELE).map(([k, v]) => E("Anleitung: " + v.titel, "waldspiel", { spiel: k })),
  E("Wald-Bingo: Karten", "waldbingo", { karten: 2, n: 4 }),
  E("Wald-Bingo: 4 kleine Karten (3 × 3)", "waldbingo", { karten: 4, n: 3 }),
  E("Naturentdecker: Aktionskarten", "sinneskarten", { art: "karten" }),
  E("Naturentdecker: Schilder für die Tüten", "sinneskarten", { art: "schilder" }),
] });
})();
