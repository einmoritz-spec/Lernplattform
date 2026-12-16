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
const SCHNITT = { strich: "1.2 1.2", d: .2, farbe: "#9aa3ab" };
/* Farbfamilie Wald (Salbei, Sand) – hell genug für den Druck, alles abschaltbar */
const TOENE = ["#eef4e6", "#f4efe1", "#e6efe0", "#f1f2e4"];
const RAND = "#9fbf83", TITEL = "#2f5d3f";
const nutzHoehe = c => {
  const s = c.doc?.s || {}, M = AB.masse ? AB.masse(s) : { W: 210, H: 297 }, rand = (s.rand ?? 14) + (s.loch ? 6 : 0);
  const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
  return M.H - 2 * rand - kopfH - 14;
};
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
  const z = Math.min(innenW / n, innenH / n), gap = z * .08, x0 = (w - z * n) / 2, y0 = pad + titelH + (titelH ? pad * .6 : 0) + (innenH - z * n) / 2;
  let svg = farbig
    ? S.rect(0, 0, w, h, { fill: RAND, farbe: "none", rx: 5 }) + S.rect(1.6, 1.6, w - 3.2, h - 3.2, { fill: "#fff", farbe: "none", rx: 4 })
    : S.rect(.3, .3, w - .6, h - .6, { farbe: FARBE.linie, d: .5, rx: 4 });
  if (titelH) {
    const t = d.titel ?? "WALD-BINGO", fs = Math.min(titelH * .78 / PT, (w - 2 * pad) / Math.max(1, txtBreite(t, { fam: c.fam, size: 1, b: true })));
    svg += txt(w / 2, pad + titelH * .82, t, { fam: c.fam, size: fs, b: true, anchor: "mitte", farbe: farbig ? TITEL : FARBE.tinte, ohneHilfe: true });
  }
  const wortS = Math.min(c.size * .72, z * .16 / PT), mitWort = d.woerter !== false && wortS * PT > 1.6;
  liste.forEach((id, i) => {
    const x = x0 + (i % n) * z + gap / 2, y = y0 + Math.floor(i / n) * z + gap / 2, s = z - gap;
    svg += S.rect(x, y, s, s, farbig ? { fill: TOENE[(i + Math.floor(i / n)) % 2 ? 1 : 0], farbe: "none", rx: s * .16 } : { farbe: FARBE.hell, d: .3, rx: s * .16 });
    if (id === "*") { svg += txt(x + s / 2, y + s * .62, "★", { fam: c.fam, size: s * .5 / PT, anchor: "mitte", farbe: farbig ? "#e6b552" : FARBE.grau, ohneHilfe: true }); return; }
    const sy = W().SYM[id]; if (!sy) return;
    const g = mitWort ? s * .7 : s * .82, gx = x + (s - g) / 2, gy = y + (mitWort ? s * .05 : (s - g) / 2);
    svg += W().sym(id, gx, gy, g, { farbig });
    if (mitWort) { const wo = sy[0], ws = Math.min(wortS, (s - 1.5) / Math.max(1, txtBreite(wo, { fam: c.fam, size: 1 }))); svg += txt(x + s / 2, y + s * .94, wo, { fam: c.fam, size: ws, anchor: "mitte", farbe: farbig ? "#3b4a42" : FARBE.tinte }); }
  });
  return svg;
}
baustein("waldbingo", {
  blatt: () => ({ kopfAn: false }),
  name: "Wald-Bingo", kat: "sache", ohneBeispiel: true,
  such: "bingo wald waldbingo exkursion suchen finden natur symbole karte ausschneiden draußen naturerfahrung",
  ic: "M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16",
  neu: () => ({ anw: "Sucht im Wald, was auf eurer Karte abgebildet ist. Kreuzt an, was ihr gefunden habt. Ist eine Reihe voll, ruft ihr: „Bingo!“", n: 4, karten: 2, woerter: true, farbig: true, joker: false, titel: "WALD-BINGO", motive: BINGO_STD.slice() }),
  anw: "Sucht im Wald, was auf eurer Karte abgebildet ist. Kreuzt an, was ihr gefunden habt. Ist eine Reihe voll, ruft ihr: „Bingo!“",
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
    const k = d.p.length, sp = k === 4 ? 2 : 1, zeilen = Math.ceil(k / sp), gapX = sp > 1 ? 8 : 0, gapY = 8;
    const verf = nutzHoehe(c) - 22, cw = (c.w - gapX) / sp;
    const titelAnteil = d.titel === "" ? 0 : .1, kh = Math.min((verf - (zeilen - 1) * gapY) / zeilen, cw * (1 + titelAnteil));
    const kw = Math.min(cw, kh / (1 + titelAnteil)), xL = (c.w - (kw * sp + gapX * (sp - 1))) / 2;
    let svg = ""; const br = [];
    d.p.forEach((l, i) => {
      const x = xL + (i % sp) * (kw + gapX), y = Math.floor(i / sp) * (kh + gapY);
      svg += `<g transform="translate(${r2(x)} ${r2(y)})">${bingoKarte(d, c, kw, kh, l)}</g>`;
    });
    for (let z = 1; z < zeilen; z++) { const y = z * (kh + gapY) - gapY / 2; svg += S.linie(0, y, c.w, y, SCHNITT); br.push(y); }
    if (sp > 1) { const x = c.w / 2; svg += S.linie(x, 0, x, zeilen * (kh + gapY) - gapY, SCHNITT); }
    return { h: zeilen * (kh + gapY) - gapY, svg, br };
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
  return m ? [map[m[1].toLowerCase()], m[2]] : ["stern", z];
});
const sinnKarten = d => {
  const sinne = (d.sinne || ["auge", "ohr", "nase", "hand", "stern"]).filter(s => SINNE[s]);
  const l = d.eigeneAn ? eigeneAuftraege(d) : sinne.flatMap(s => SINNE[s][2].map(t => [s, t]));
  return l.filter(([s]) => d.eigeneAn || sinne.includes(s));
};
function sinnKarte(d, c, w, h, sinn, text, gr) {
  const farbig = d.farbig !== false, [name, ton] = SINNE[sinn] || SINNE.stern, kopf = Math.min(h * .3, Math.max(9, w * .17)), pad = Math.max(2.4, w * .05);
  let svg = farbig ? S.rect(0, 0, w, kopf, { fill: ton, farbe: "none" }) : S.linie(0, kopf, w, kopf, { farbe: FARBE.hell, d: .3 });
  const g = kopf * .78;
  svg += W().sym(sinn, pad, (kopf - g) / 2, g, { farbig });
  svg += T(name, { fam: c.fam, size: Math.min(c.size * .95, kopf * .42 / PT), w: w - 2 * pad - g - 2, x0: pad + g + 2.5, y0: kopf / 2 - Math.min(c.size * .95, kopf * .42 / PT) * PT * .75, farbe: farbig ? TITEL : FARBE.tinte }, c).svg;
  /* Auftrag: so groß wie möglich, ohne überzulaufen */
  const verf = h - kopf - 2 * pad, t = T(text, { fam: c.fam, size: gr, w: w - 2 * pad, x0: pad, y0: 0 }, c);
  svg += `<g transform="translate(0 ${r2(kopf + pad + Math.max(0, (verf - t.h) * .42))})">${t.svg}</g>`;
  return svg;
}
function sinnSchild(d, c, w, h, sinn) {
  const farbig = d.farbig !== false, [name, ton] = SINNE[sinn], g = Math.min(w * .62, h * .62);
  let svg = farbig ? S.rect(w * .1, h * .06, w * .8, h * .74, { fill: ton, farbe: "none", rx: 6 }) : "";
  svg += W().sym(sinn, (w - g) / 2, h * .1, g, { farbig });
  const fs = Math.min(h * .11 / PT, 34);
  svg += T(name, { fam: c.fam, size: fs, w: w * .9, x0: w * .05, y0: h * .79, align: "mitte", farbe: farbig ? TITEL : FARBE.tinte }, c).svg;
  return svg;
}
baustein("sinneskarten", {
  blatt: () => ({ kopfAn: false }),
  name: "Aktionskarten (Naturentdecker)", kat: "sache", ohneBeispiel: true,
  such: "sinne sinneskarten naturentdecker tüten auftragskarten wald exkursion sehen hören riechen tasten gleichgewicht karten ausschneiden",
  ic: "M3 5h8v14H3zM13 5h8v14h-8zM5.5 9h3M15.5 9h3",
  neu: () => ({ anw: "", art: "karten", sinne: ["auge", "ohr", "nase", "hand", "stern"], je: "8", farbig: true, eigeneAn: false,
    eigene: "Sehen: Finde etwas, das glitzert.\nHören: Wie klingt der Wind in den Blättern?\nKörper: Laufe zehn Schritte rückwärts." }),
  f: [
    { t: "wahl", k: "art", l: "Drucken", o: [["karten", "Aktionskarten"], ["schilder", "Schilder für die Tüten"]] },
    { t: "eigen", k: "sinne", l: "Sinne", html: d => chipWahl(d, "sinne", SINN_IDS, [["", "sinn"]]) + `<small class="ab-wsym-hw">„Körper“ ergänzt Gleichgewicht und Temperatur: Es gibt mehr als fünf Sinne.</small>` },
    { t: "wahl", k: "je", l: "Karten je Seite", o: [["4", "4"], ["8", "8"], ["12", "12"]], wenn: d => d.art !== "schilder" },
    { t: "an", k: "eigeneAn", l: "Eigene Aufträge", wenn: d => d.art !== "schilder" },
    { t: "lang", k: "eigene", l: "Eine Zeile je Karte – Sinn: Auftrag", zeilen: 6, wenn: d => d.eigeneAn && d.art !== "schilder" },
    { t: "an", k: "farbig", l: "Farbig", standard: true },
  ],
  aktion: { wsym(d, ds) { wsymAktion(d, ds); if (ds.id === "fuss") return; d.sinne = SINN_IDS.filter(s => (d.sinne || []).includes(s)); } },
  render(d, c) {
    const H = nutzHoehe(c) - 4;
    if (d.art === "schilder") {
      const l = (d.sinne || []).filter(s => SINNE[s]); if (!l.length) return { h: 12, svg: satz("Bitte Sinne auswählen.", { fam: c.fam, size: c.size * .85, w: c.w, x0: 0, y0: 2, farbe: FARBE.grau }).svg };
      const kw = c.w / 2, kh = Math.min(H / 2, kw * 1.12); let svg = ""; const br = [];
      l.forEach((s, i) => { const x = (i % 2) * kw, y = Math.floor(i / 2) * kh; svg += `<g transform="translate(${r2(x)} ${r2(y)})">${sinnSchild(d, c, kw, kh, s)}</g>`; });
      const z = Math.ceil(l.length / 2);
      for (let r = 0; r <= z; r++) svg += S.linie(0, r * kh, r === z && l.length % 2 ? kw : c.w, r * kh, SCHNITT);
      for (let s = 0; s <= 2; s++) svg += S.linie(s * kw, 0, s * kw, (s === 2 && l.length % 2 ? z - 1 : z) * kh, SCHNITT);
      for (let r = 1; r < z; r++) br.push(r * kh);
      return { h: z * kh, svg, br, kante: true };
    }
    const karten = sinnKarten(d); if (!karten.length) return { h: 12, svg: satz("Keine Aufträge ausgewählt.", { fam: c.fam, size: c.size * .85, w: c.w, x0: 0, y0: 2, farbe: FARBE.grau }).svg };
    const je = +d.je || 8, sp = je === 12 ? 3 : 2, zj = Math.ceil(je / sp), kw = c.w / sp, kh = H / zj;
    let svg = ""; const br = [];
    /* eine gemeinsame Schriftgröße für alle Karten: die größte, bei der auch der längste Auftrag passt */
    const kopf = Math.min(kh * .3, Math.max(9, kw * .17)), pad = Math.max(2.4, kw * .05), verf = kh - kopf - 2 * pad;
    let gr = Math.min(c.size * 1.4, 21);
    for (; gr > 7; gr -= .5) if (karten.every(([, t]) => T(t, { fam: c.fam, size: gr, w: kw - 2 * pad, x0: 0, y0: 0 }, c).h <= verf * .92)) break;
    karten.forEach(([s, t], i) => { const x = (i % sp) * kw, y = Math.floor(i / sp) * kh; svg += `<g transform="translate(${r2(x)} ${r2(y)})">${sinnKarte(d, c, kw, kh, s, t, gr)}</g>`; });
    const zeilen = Math.ceil(karten.length / sp), rest = karten.length % sp;
    for (let r = 0; r <= zeilen; r++) svg += S.linie(0, r * kh, r === zeilen && rest ? rest * kw : c.w, r * kh, SCHNITT);
    for (let s = 0; s <= sp; s++) svg += S.linie(s * kw, 0, s * kw, (rest && s > rest ? zeilen - 1 : zeilen) * kh, SCHNITT);
    for (let r = 1; r < zeilen; r++) br.push(r * kh);
    return { h: zeilen * kh, svg, br, kante: true };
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
  let z = (w - 8) / sp; const nh = () => namen ? Math.max(2.6, z * .13) : 0;
  if (hMax) z = Math.min(z, (hMax - 8 - 5) / (2 + 2 * (namen ? .13 : 0)));
  const pad = 4, kw = z * sp + 2 * pad, zh = z + nh(), th = 2 * zh + 2 * pad, x0 = (w - kw) / 2;
  const inhalt = d.inhalt || "eins", erstes = farben.findIndex(f => SCHATZ_FUND[f[0]]);
  let s = "";
  for (const lx of [kw * .3, kw * .7]) s += S.rect(x0 + lx - 7, th - 2, 14, 5, { fill: PULP2, farbe: LIN, d: .4, rx: 2 });
  s += S.rect(x0, 0, kw, th, { fill: PULP2, farbe: LIN, d: .45, rx: 5 }) + S.rect(x0 + 1.4, 1.4, kw - 2.8, th - 2.8, { fill: PULP, farbe: "none", rx: 4 });
  for (let i = 1; i < sp; i++) s += S.kreis(x0 + pad + i * z, th / 2, Math.max(.8, z * .04), { fill: PULP2, farbe: LIN, d: .25 });
  for (let i = 0; i < n; i++) {
    const cx = x0 + pad + (i % sp + .5) * z, cy = pad + Math.floor(i / sp) * zh + z / 2, f = farben[i], r = z * .4;
    s += S.kreis(cx, cy, r, { fill: f && farbig ? f[2] : "#fff", farbe: LIN, d: .45 });
    if (f && farbig) s += S.kreis(cx, cy + r * .08, r * .74, { fill: aufhellen(f[2]), farbe: "none" });
    const fund = f && SCHATZ_FUND[f[0]];
    if (fund && (inhalt === "alle" || inhalt === "eins" && i === erstes)) { const g = r * 1.5; s += W().sym(fund, cx - g / 2, cy - g / 2, g, { farbig }); }
    if (f && namen) { const fs = Math.min(c.size * .7, nh() * .85 / PT, (z - 1.5) / Math.max(1, txtBreite(f[1], { fam: c.fam, size: 1 }))); s += T(f[1], { fam: c.fam, size: fs, w: z - 1, x0: cx - z / 2 + .5, y0: cy + r + .2, align: "mitte" }, c).svg; }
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
    braucht: "Steine, Rinde, Blätter, Zapfen und Moos vom Boden",
    schritte: ["Sammelt verschiedene Dinge vom Waldboden.", "Legt daraus einen Pfad mit mehreren Feldern.", "Zieht am besten Schuhe und Strümpfe aus. Geht langsam über den Pfad.", "Was hat sich am schönsten angefühlt? Wie hast du dich gefühlt?"],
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
  const o = { fam: c.fam }, grn = farbig ? TITEL : FARBE.tinte; let y = 0, svg = "";
  const satzT = (text, size, x0, ww, extra = {}) => { const t = T(text, { ...o, size, w: ww, x0, y0: y, ...extra }, c); return t; };
  if (d.titelAn !== false) { const t = satzT(`**${sp.titel}**`, fs * 1.45, 0, w, { farbe: grn }); svg += t.svg; y += t.h + fs * PT * .5; }
  if (d.braucht !== false) {
    const lab = T("Das braucht ihr:", { ...o, size: fs * .82, w, x0: 0, y0: y, farbe: FARBE.grau }, c); svg += lab.svg; y += lab.h + fs * PT * .1;
    const t = satzT(sp.braucht, fs, 0, w); svg += t.svg; y += t.h + fs * PT * .55;
  }
  const lab = T("So geht's:", { ...o, size: fs * .82, w, x0: 0, y0: y, farbe: FARBE.grau }, c); svg += lab.svg; y += lab.h + fs * PT * .15;
  const r = fs * PT * .62, ein = r * 2 + fs * PT * .45;
  sp.schritte.forEach((st, i) => {
    const t = satzT(st, fs, ein, w - ein), cy = y + fs * PT * .62;
    svg += S.kreis(r, cy, r, farbig ? { fill: "#5c9a5e", farbe: "none" } : { farbe: FARBE.linie, d: .3 });
    svg += txt(r, cy + r * .42, String(i + 1), { fam: c.fam, size: fs * .78, b: true, anchor: "mitte", farbe: farbig ? "#fff" : FARBE.tinte, ohneHilfe: true });
    svg += t.svg; y += t.h + fs * PT * .3;
  });
  if (d.achtungAn !== false) {
    y += fs * PT * .35;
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
function anleitung(d, c, w, h) {
  const sp = SPIELE[d.spiel] || SPIELE.bingo, farbig = d.farbig !== false, pad = Math.min(8, Math.max(4, w * .045)), iw = w - 2 * pad, ih = h - 2 * pad;
  const quer = w > h * 1.15, mitBild = d.bildAn !== false;
  let best = null;
  for (let fs = Math.min(c.size * 1.6, 24); fs >= 7; fs -= .5) {
    if (quer) {
      const bw = mitBild ? iw * .46 : 0, gap = mitBild ? pad : 0, tw = iw - bw - gap, t = spielText(d, c, sp, tw, fs, farbig);
      if (t.h <= ih) { const b = mitBild ? spielBild(d, c, sp, bw, ih, farbig) : null; best = { fs, svg: (b ? `<g transform="translate(${r2(pad)} ${r2(pad + Math.max(0, (ih - b.h) / 2))})">${b.svg}</g>` : "") + `<g transform="translate(${r2(pad + bw + gap)} ${r2(pad + (ih - t.h) * .35)})">${t.svg}</g>` }; break; }
    } else {
      const t = spielText(d, c, sp, iw, fs, farbig), rest = ih - t.h - pad * .8;
      if (!mitBild && rest >= 0) { best = { fs, svg: `<g transform="translate(${r2(pad)} ${r2(pad + rest * .35)})">${t.svg}</g>` }; break; }
      if (mitBild && rest >= ih * (h > 200 ? .4 : .3)) {
        const b = spielBild(d, c, sp, iw, Math.min(rest, iw * BILD_VERH * 1.05), farbig), frei = rest - b.h;
        best = { fs, svg: `<g transform="translate(${r2(pad)} ${r2(pad + frei * .3)})">${b.svg}</g><g transform="translate(${r2(pad)} ${r2(pad + frei * .3 + b.h + pad * .8)})">${t.svg}</g>` }; break;
      }
    }
  }
  return best ? best.svg : "";
}
baustein("waldspiel", {
  blatt: () => ({ kopfAn: false }),
  name: "Spielanleitung Wald", kat: "sache", ohneBeispiel: true,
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
    const H = nutzHoehe(c), gr = d.groesse || "halb", liste = spielListe(d);
    const sp = gr === "viertel" ? 2 : 1, zeilen = gr === "ganz" ? 1 : 2;
    const kw = c.w / sp, kh = gr === "ganz" ? H : H / 2, proSeite = gr === "ganz" ? 1 : sp * zeilen;
    /* mehrere Spiele nacheinander; „Seite füllen“ wiederholt sie, bis die letzte Seite voll ist */
    const anzahl = d.fuellen === false || gr === "ganz" ? liste.length : Math.max(proSeite, Math.ceil(liste.length / proSeite) * proSeite);
    const n = Math.ceil(anzahl / sp), cache = {};
    let svg = ""; const br = [];
    for (let i = 0; i < anzahl; i++) { const k = liste[i % liste.length]; cache[k] ||= anleitung({ ...d, spiel: k }, c, kw, kh);
      svg += `<g transform="translate(${r2((i % sp) * kw)} ${r2(Math.floor(i / sp) * kh)})">${cache[k]}</g>`; }
    const anz = anzahl;
    if (gr !== "ganz") {
      /* feine Schneidelinien: rundherum und dazwischen */
      for (let r = 0; r <= n; r++) svg += S.linie(0, r * kh, anz === 1 && sp === 2 ? kw : c.w, r * kh, SCHNITT);
      for (let s = 0; s <= sp; s++) { const bis = s === sp && anz % sp ? n - 1 : n; if (!(anz === 1 && s === 2)) svg += S.linie(s * kw, 0, s * kw, bis * kh, SCHNITT); }
      for (let r = 1; r < n; r++) br.push(r * kh);
    } else for (let r = 1; r < n; r++) br.push(r * kh);
    return { h: n * kh, svg, br, kante: gr !== "ganz" };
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
