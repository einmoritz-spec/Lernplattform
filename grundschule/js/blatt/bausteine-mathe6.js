/* Arbeitsblatt – Mathematik (neue Formate): Einmaleins, Kombinatorik, Zerlegen, Körper, Messen, Rechenwege, Aufgabenfamilien,
   Vergleichen, Überschlag, Lage, Ornament, Vergrößern, Ablesen, Kalender, Zuordnung, Römische Zahlen */
(() => {
"use strict";
/* feste Texte auf dem Blatt – übersetzt in der Blattsprache (tools/sprachen_pruefen.py prüft sie) */
AB.festeTexte = [...(AB.festeTexte || []), "Wer hat richtig gerechnet?", "Das erkläre ich:"];
const { txt, txtBreite, satz, S, FARBE, PT, r2, baustein, lineatur, LINEATUR, mischen, zufall, umbrechen } = AB;
const esc = s => String(s ?? "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[ch]);
const L = FARBE.loes, G = FARBE.grau, T = FARBE.tinte;
const K = c => c.size * PT; // Schrifthöhe in mm
/* Aufgabenstellung je Aufgabe: Standardtexte werden beim Umschalten ersetzt, eigene bleiben (siehe AB.anwAbgleich) */
const anwJe = (d, tab, k) => { if (!d.anw || Object.values(tab).includes(d.anw)) d.anw = tab[k] ?? Object.values(tab)[0]; };
const EM_ANW = { tafel: "Ergänze die Einmaleinstafel.", zerlegen: "Zerlege die Aufgabe in Kernaufgaben. Rechne.", nachbar: "Nutze die Kernaufgabe. Rechne die Nachbaraufgaben.", alt: "Rechne." };
const ZL_ANW = { box: "Wie viele sind versteckt? Ergänze.", tabelle: "Ergänze die Zerlegungstabelle.", fuenf: "Nutze die Fünf. Ergänze." };
const MS_ANW = { messen: "Miss die Strecken mit dem Lineal.", zeichnen: "Zeichne die Strecken mit dem Lineal.", lineal: "Lies am Lineal ab. Worauf zeigt der Pfeil?" };
const RW_ANW = { rechnen: "Rechne mit dem Rechenweg.", vergleichen: "Vergleiche die Rechenwege." };
const FA_ANW = { schreiben: "Schreibe die Aufgabenfamilie auf.", ergaenzen: "Ergänze die Aufgabenfamilie." };
const g = (x, y, inner) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const hit = (i, x, y, w, h) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
/* Antwortkästchen; im Lösungsblatt mit Inhalt */
const kasten = (x, y, w, h, wert, c, o = {}) => S.rect(x, y, w, h, { d: .35, rx: 1, fill: o.fill }) + (c.loes && wert !== undefined && wert !== "" ? txt(x + w / 2, y + h / 2 + K(c) * .35, String(wert), { fam: c.fam, size: Math.min(c.size, o.max || c.size), farbe: L, anchor: "mitte" }) : "");
/* Zeile aus Textstücken und Kästchen: tokens = "Text" | { k: Lösung, w? } ; Rückgabe Breite */
function reihe(tokens, x, y, h, c, o = {}) {
  let svg = "", xx = x; const kh = h, to = { fam: c.fam, size: o.size || c.size }, bw = o.bw || 10;
  tokens.forEach(t => {
    if (typeof t === "object") { const w = t.w || bw; svg += kasten(xx, y, w, kh, t.k, c, { max: o.size }); xx += w + 1.5; }
    else { const w = txtBreite(t, to); svg += txt(xx, y + kh / 2 + K(c) * .35, t, to); xx += w + 1.5; }
  });
  return { svg, w: xx - x };
}
/* Elemente in Rasterzeilen; draw(item, i, breite) → { svg, h } */
function zellen(c, items, zw, draw, abst = 6, vgap = 5) {
  if (!items.length) return { h: 10, svg: "", br: [] };
  const r = AB.raster(items.length, c.w, zw, abst), cells = items.map((it, i) => draw(it, i, r.zw)), rows = [];
  cells.forEach((cl, i) => { const z = r.pos(i).z; rows[z] = Math.max(rows[z] || 0, cl.h); });
  const ys = []; let y = 0; rows.forEach((h, z) => { ys[z] = y; y += h + vgap; });
  const lw = r.lw || 0;
  let svg = ""; cells.forEach((cl, i) => { const p = r.pos(i); svg += hit(i, p.x - lw, ys[p.z], r.zw + lw, rows[p.z]) + g(p.x, ys[p.z], cl.svg); });
  return { h: y - vgap, svg, br: [], teilLw: lw };
}
const klassenFelder = (arr) => arr;

/* =====================================================================
   Einmaleins
   ===================================================================== */
baustein("einmaleins", {
  name: "Einmaleins", kat: "mathe", such: "einmaleins malaufgaben reihen malkreuz einmaleinstafel nachbaraufgaben zerlegen kernaufgaben multiplizieren",
  ic: "M5 5l5 5m0-5l-5 5M14 6h6M14 9h6M5 15h6M5 18h6M14 14l5 5m0-5l-5 5",
  neu: () => ({ anw: EM_ANW.tafel, modus: "tafel", reihen: ["2", "3", "4", "5", "6", "7", "8", "9", "10"], n: 6, luecken: 40, items: [], blank: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["tafel", "Einmaleinstafel ergänzen"], ["zerlegen", "Aufgabe zerlegen (Kernaufgaben)"], ["nachbar", "Nachbaraufgaben"]], gen: true },
    { t: "eigen", k: "reihen", l: "Reihen", html: d => `<div class="ab-seg mehr raster" style="--sp:5" data-mehrliste="reihen">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => `<button data-v="${v}" class="${(d.reihen || []).map(String).includes(String(v)) ? "an" : ""}">${v}</button>`).join("")}</div>` },
    { t: "zahl", k: "luecken", l: "Lücken in der Tafel (%)", min: 10, max: 100, gen: true, wenn: d => d.modus === "tafel" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 16, gen: true, wenn: d => d.modus !== "tafel" }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigEm", l: "Aufgaben (je Zeile eine)", z: 5, modi: ["zerlegen", "nachbar"], beispiel: "7 · 8\n6 · 9\n8 · 4\n9 · 7", platzhalter: "z. B. 7 · 8" }],
    hinweis: "Je Zeile eine Malaufgabe, z. B. 7 · 8 (bis 10 · 10).",
    apply(d) { const fehl = [], ok = []; for (const z0 of AB.eLesen.eZeilen(d.eigEm)) { const m = z0.replace(/\s/g, "").match(/^(\d+)[·x×*](\d+)$/i); if (!m || +m[1] < 1 || +m[1] > 10 || +m[2] < 1 || +m[2] > 10) fehl.push(z0); else ok.push([+m[1], +m[2]]); } if (ok.length) d.items = ok; return fehl; },
  },
  gen(d) {
    anwJe(d, EM_ANW, d.modus || "tafel");
    const re = (d.reihen && d.reihen.length ? d.reihen : [2, 3, 4, 5, 6, 7, 8, 9, 10]).map(Number);
    if (d.modus === "tafel") { const all = []; re.slice().sort((a, b) => a - b).forEach(r => { for (let k = 1; k <= 10; k++) all.push(r + "," + k); }); d.blank = mischen(all).slice(0, Math.round(all.length * (d.luecken || 40) / 100)); return; }
    const mx = d.n || 6, a = [];
    for (let i = 0; i < mx * 4 && a.length < mx; i++) { const x = re[zufall(0, re.length - 1)], y = d.modus === "zerlegen" ? zufall(3, 9) : zufall(2, 9); if (!a.some(t => t[0] === x && t[1] === y)) a.push([x, y]); }
    d.items = a;
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, h = K(c) * 1.2 + 3;
    if (d.modus === "tafel") {
      const re = (d.reihen && d.reihen.length ? d.reihen : [2, 3, 4, 5, 6, 7, 8, 9, 10]).map(Number).sort((a, b) => a - b), cwMin = Math.max(10.5, txtBreite("100", { ...o, size: c.size * .9 }) + 4), cw = Math.max(cwMin, Math.min(14, (c.w - 12) / 11)), ch = Math.max(8, K(c) * 1.2 + 3), bl = new Set(d.blank || []);
      let svg = S.rect(0, 0, 12, ch, { fill: "#eef1f4", d: .3 }) + txt(6, ch / 2 + K(c) * .35, "·", { ...o, anchor: "mitte", b: true });
      for (let k = 1; k <= 10; k++) svg += S.rect(12 + (k - 1) * cw, 0, cw, ch, { fill: "#eef1f4", d: .3 }) + txt(12 + (k - .5) * cw, ch / 2 + K(c) * .35, String(k), { ...o, anchor: "mitte", b: true, farbe: "#2d6cdf" });
      re.forEach((r, i) => {
        const y = (i + 1) * ch; svg += S.rect(0, y, 12, ch, { fill: "#eef1f4", d: .3 }) + txt(6, y + ch / 2 + K(c) * .35, String(r), { ...o, anchor: "mitte", b: true, farbe: "#2d6cdf" });
        for (let k = 1; k <= 10; k++) { const leer = bl.has(r + "," + k); svg += S.rect(12 + (k - 1) * cw, y, cw, ch, { d: .3 }) + (!leer || c.loes ? txt(12 + (k - .5) * cw, y + ch / 2 + K(c) * .35, String(r * k), { ...o, size: c.size * .9, anchor: "mitte", farbe: leer ? L : T }) : ""); }
      });
      return { h: (re.length + 1) * ch, svg, br: [] };
    }
    const items = d.items || [];
    if (d.modus === "zerlegen") return zellen(c, items, 74, ([a, b], i, w) => {
      const b1 = b > 5 ? 5 : 2, b2 = b - b1, bh = K(c) * 1.2 + 2.5;
      let svg = txt(0, bh * .5 + K(c) * .35, `${a} · ${b}`, { ...o, b: true }) + txt(txtBreite(`${a} · ${b}`, { ...o, b: true }) + 2, bh * .5 + K(c) * .35, "=", o);
      svg += reihe([`${a} ·`, { k: b1, w: 8 }, "+", `${a} ·`, { k: b2, w: 8 }], 0, bh + 2, bh, c).svg;
      svg += reihe([{ k: a * b1, w: 10 }, "+", { k: a * b2, w: 10 }, "=", { k: a * b, w: 11 }], 0, 2 * bh + 4, bh, c).svg;
      return { svg, h: 3 * bh + 4 };
    });
    return zellen(c, items, 62, ([a, b], i, w) => {
      const bh = K(c) * 1.2 + 2.5, up = b < 10 && (i % 2 === 0), n1 = up ? b + 1 : b - 1, n2 = up ? b - 1 : b + 1;
      let svg = txt(0, bh / 2 + K(c) * .35, `${a} · ${b} = ${a * b}`, { ...o, b: true, farbe: "#2d6cdf" });
      svg += reihe([`${a} · ${n1} =`, { k: a * n1, w: 11 }], 0, bh + 1.5, bh, c).svg + reihe([`${a} · ${n2} =`, { k: a * n2, w: 11 }], 0, 2 * bh + 3, bh, c).svg;
      return { svg, h: 3 * bh + 3 };
    });
  },
});

/* =====================================================================
   Kombinatorik – alle Möglichkeiten finden
   ===================================================================== */
const SORTEN = ["Schoko", "Vanille", "Erdbeere", "Zitrone", "Himbeere"], NAMEN = ["Mia", "Ben", "Lea", "Tom", "Zoe"], HOSEN = ["blaue", "schwarze", "graue", "grüne", "braune"], SHIRTS = ["rotes", "weißes", "gelbes", "grünes"];
/* größte Anzahl je Aufgabe: mehr Ziffern oder höhere Türme ergeben zu viele Möglichkeiten für ein Blatt */
const KOMBI_MAX = { ziffern: 4, tuerme: 3 };
const kombiK = d => Math.max(2, Math.min(KOMBI_MAX[d.kontext] || 5, d.k || 3));
function kombis(d) {
  const k = kombiK(d), m = d.m || 3;
  if (d.kontext === "eis") { const s = SORTEN.slice(0, k), r = []; for (let i = 0; i < k; i++) for (let j = i; j < k; j++) if (i !== j || d.gleich) r.push(s[i] + " + " + s[j]); return r; }
  if (d.kontext === "kleidung") return null;
  if (d.kontext === "ziffern") { const z = (d.ziffern && d.ziffern.length === k ? d.ziffern : [2, 5, 7, 4].slice(0, k)), r = []; const perm = (a, p = []) => a.length ? a.flatMap((v, i) => perm([...a.slice(0, i), ...a.slice(i + 1)], [...p, v])) : [p.join("")]; return perm(z).map(Number).sort((a, b) => a - b).map(String); }
  if (d.kontext === "haende") { const n = NAMEN.slice(0, k), r = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) r.push(n[i] + " – " + n[j]); return r; }
  if (d.kontext === "tuerme") { const h = Math.max(2, Math.min(3, k)), r = []; for (let b = 0; b < 1 << h; b++) r.push([...Array(h).keys()].map(i => (b >> i) & 1)); return r; }
  return [];
}
baustein("kombinatorik", {
  name: "Kombinatorik", kat: "mathe", such: "kombinatorik möglichkeiten eis kugeln outfit hose shirt ziffern handschlag türme systematisch zählen wahrscheinlichkeit daten zufall",
  ic: "M12 4v6M12 10L5 16M12 10l7 6M4 16h2.5M17.5 16H20M10.5 16H13.5",
  neu: () => ({ anw: "Finde alle Möglichkeiten. Gehe der Reihe nach vor.", kontext: "eis", k: 3, m: 3, gleich: false, ziffern: [2, 5, 7] }),
  f: [{ t: "wahl", k: "kontext", l: "Aufgabe", o: [["eis", "Eis mit zwei Kugeln"], ["kleidung", "Hose und Shirt"], ["ziffern", "Zahlen aus Ziffernkarten"], ["haende", "Handschlag"], ["tuerme", "Türme aus Steckwürfeln"]], gen: true },
    ...[["eis", "Eissorten"], ["kleidung", "Anzahl Hosen"], ["ziffern", "Ziffernkarten"], ["haende", "Kinder"], ["tuerme", "Höhe der Türme"]].map(([kx, l]) => ({ t: "zahl", k: "k", l, min: 2, max: KOMBI_MAX[kx] || 5, gen: true, wenn: d => d.kontext === kx })), { t: "zahl", k: "m", l: "Anzahl Shirts", min: 2, max: 4, wenn: d => d.kontext === "kleidung" },
    { t: "an", k: "gleich", l: "Beide Kugeln dürfen gleich sein", wenn: d => d.kontext === "eis" }],
  gen(d) { d.k = kombiK(d); if (d.kontext === "ziffern") { const k = d.k; d.ziffern = mischen([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k); } },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, k = kombiK(d), m = Math.max(2, d.m || 3); let y = 0, svg = "";
    let text;
    if (d.kontext === "eis") text = `Beim Eisverkäufer gibt es ${k} Sorten: ${SORTEN.slice(0, k).join(", ")}. Ein Eisbecher hat zwei Kugeln. ${d.gleich ? "Beide Kugeln dürfen die gleiche Sorte sein." : "Die Kugeln müssen verschiedene Sorten sein."} Es kommt nicht darauf an, welche Kugel oben liegt.`;
    else if (d.kontext === "kleidung") text = `Du hast ${k} Hosen (${HOSEN.slice(0, k).join(", ")}) und ${m} Shirts (${SHIRTS.slice(0, m).join(", ")}). Wie viele verschiedene Outfits kannst du anziehen?`;
    else if (d.kontext === "ziffern") text = `Du hast die Ziffernkarten ${(d.ziffern || []).join(", ")}. Lege mit allen Karten Zahlen. Schreibe alle Zahlen auf.`;
    else if (d.kontext === "haende") text = `${k} Kinder (${NAMEN.slice(0, k).join(", ")}) begrüßen sich. Jedes Kind gibt jedem anderen Kind einmal die Hand. Welche Paare gibt es?`;
    else text = `Baue Türme aus ${Math.max(2, Math.min(3, k))} Steckwürfeln. Du hast rote und blaue Würfel. Wie viele verschiedene Türme gibt es?`;
    const s = satz(text, { w: c.w, size: c.size, fam: c.fam, y0: 0 }); svg += s.svg; y += s.h + 4;
    const lo = kombis(d);
    if (d.kontext === "kleidung") {
      const hw = 26, cw = Math.min(26, (c.w - hw) / m), ch = K(c) * 1.2 + 4, nz = HOSEN.slice(0, k), ns = SHIRTS.slice(0, m);
      for (let j = 0; j < m; j++) svg += S.rect(hw + j * cw, y, cw, ch, { fill: "#eef1f4", d: .3 }) + txt(hw + (j + .5) * cw, y + ch / 2 + K(c) * .33, ns[j].replace(/es$/, ""), { ...o, size: c.size * .8, anchor: "mitte" });
      for (let i = 0; i < k; i++) { const yy = y + ch * (i + 1) + 0; svg += S.rect(0, yy, hw, ch, { fill: "#eef1f4", d: .3 }) + txt(2, yy + ch / 2 + K(c) * .33, nz[i].replace(/e$/, ""), { ...o, size: c.size * .8 }); for (let j = 0; j < m; j++) svg += S.rect(hw + j * cw, yy, cw, ch, { d: .3 }) + (c.loes ? txt(hw + (j + .5) * cw, yy + ch / 2 + K(c) * .33, "✓", { ...o, size: c.size * .9, anchor: "mitte", farbe: L }) : ""); }
      y += ch * (k + 1) + 5;
    } else {
      const n = lo.length, tuerm = d.kontext === "tuerme", ih = tuerm ? 4.2 * Math.max(2, Math.min(3, k)) + 4 : K(c) * 1.2 + 3, cw = tuerm ? 14 : (d.kontext === "ziffern" ? 22 : 46), r = AB.raster(Math.max(n, 1), c.w, cw, 3), zeilen = Math.max(r.zeilen, 1), rh = ih + (tuerm ? 2 : 1.5);
      const fh = zeilen * rh + 6; svg += S.rect(0, y, c.w, fh, { d: .35, rx: 2, strich: "1.4 1" });
      if (c.loes) lo.forEach((t, i) => { const p = r.pos(i), x0 = 3 + p.x * (c.w - 6) / c.w, yy = y + 3 + p.z * rh;
        if (tuerm) t.forEach((b, q) => { svg += S.rect(x0 + 2, yy + (t.length - 1 - q) * 4.2, 5, 4.2, { fill: b ? "#7aa7ee" : "#f08a84", d: .3 }); });
        else svg += txt(x0, yy + ih / 2 + K(c) * .3, t, { ...o, size: c.size * .85, farbe: L }); });
      y += fh + 4;
    }
    const n = lo ? lo.length : k * m; svg += reihe(["Anzahl:", { k: n, w: 14 }], 0, y, K(c) * 1.2 + 2.5, c).svg; y += K(c) * 1.2 + 2.5;
    return { h: y, svg, br: [] };
  },
});

/* =====================================================================
   Zerlegen: Schüttelbox, Zerlegungstabelle, Kraft der Fünf
   ===================================================================== */
const punkte = (n, x, y, r, f, o = {}) => { let s = ""; for (let i = 0; i < n; i++) { const row = Math.floor(i / 5), col = i % 5; s += S.kreis(x + col * r * 2.3, y + row * r * 2.3, r, { fill: o.fill?.(i) || f, farbe: o.rand || "#4a5560", d: .25 }); } return s; };
baustein("zerlegen", {
  name: "Zerlegen", kat: "mathe", such: "zerlegen schüttelbox zerlegungstabelle kraft der fünf zahlzerlegung teile ganzes punkte",
  ic: "M4 6h16v12H4zM12 6v12M7 10a1 1 0 1 0 .01 0M16 14a1 1 0 1 0 .01 0",
  neu: () => ({ anw: "Wie viele sind versteckt? Ergänze.", modus: "box", zahl: 8, n: 6, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["box", "Schüttelbox (Deckel)"], ["tabelle", "Zerlegungstabelle"], ["fuenf", "Kraft der Fünf"]], gen: true },
    { t: "zahl", k: "zahl", l: "Zahl", min: 3, max: 20, gen: true, wenn: d => d.modus !== "fuenf" }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true, wenn: d => d.modus !== "tabelle" }, { t: "wuerfel", wenn: d => d.modus !== "tabelle" }],
  eigen: {
    felder: [{ k: "eigZl", l: "Zerlegungen (je Zeile eine)", z: 5, modi: ["box"], beispiel: "8 = 3 + 5\n8 = 6 + 2\n9 = 4 + 5\n7 = 1 + 6", platzhalter: "z. B. 8 = 3 + 5" },
      { k: "eigFuenf", l: "Zahlen von 6 bis 10", z: 2, modi: ["fuenf"], beispiel: "6, 8, 9, 7, 10", platzhalter: "z. B. 6, 8, 9" }],
    hinweis: d => d.modus === "fuenf" ? "Zahlen von 6 bis 10." : "Je Zeile: Zahl = sichtbarer Teil + versteckter Teil, z. B. 8 = 3 + 5.",
    apply(d) {
      const fehl = [], ok = [];
      if (d.modus === "fuenf") for (const t of AB.eLesen.eZahlen(d.eigFuenf)) { const v = AB.eLesen.eZahl(t); if (v == null || v < 6 || v > 10) fehl.push(t); else ok.push([v, 5]); }
      else for (const z0 of AB.eLesen.eZeilen(d.eigZl)) { const m = z0.replace(/\s/g, "").match(/^(\d+)=(\d+)\+(\d+)$/); if (!m || +m[2] + +m[3] !== +m[1] || +m[1] > 20) fehl.push(z0); else ok.push([+m[1], +m[2]]); }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  gen(d) {
    anwJe(d, ZL_ANW, d.modus || "box");
    const n = d.n || 6, z = d.zahl || 8;
    if (d.modus === "fuenf") d.items = Array.from({ length: n }, () => { const t = zufall(6, 10); return [t, 5]; });
    else { let topf = []; d.items = Array.from({ length: n }, () => { if (!topf.length) topf = mischen(Array.from({ length: Math.max(1, z - 1) }, (_, i) => i + 1)); return [z, topf.pop()]; }); }   // ohne Zurücklegen: erst alle Zerlegungen, dann wieder von vorn
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, bh = K(c) * 1.2 + 2.5, z = d.zahl || 8;
    if (d.modus === "tabelle") {
      const items = Array.from({ length: z + 1 }, (_, i) => i);
      return zellen(c, items, 40, (i, k, w) => ({ svg: reihe([`${z} =`, `${i} +`, { k: z - i, w: 10 }], 0, 0, bh, c).svg, h: bh }), 6, 2.5);
    }
    const items = d.items || [];
    if (d.modus === "fuenf") return zellen(c, items, 54, ([t, a], i, w) => {
      const r = 2.1; let svg = S.rect(0, 0, 5 * r * 2.3 + 1, 2 * r * 2.3 + 1, { d: .3, rx: 1 }) + punkte(t, r + .5, r + .5, r, "#fff", { fill: j => j < 5 ? "#7aa7ee" : "#f08a84" });
      svg += reihe(["5 +", { k: t - 5, w: 10 }, `= ${t}`], 0, 2 * r * 2.3 + 3, bh, c).svg; return { svg, h: 2 * r * 2.3 + 3 + bh };
    });
    return zellen(c, items, 52, ([t, a], i, w) => {
      const bw = Math.min(w, 46), r = Math.min(2.2, (bw / 2 - 3) / 11.5), hb = 2 * r * 2.3 + 3; let svg = S.rect(0, 0, bw, hb, { d: .4, rx: 1.5 }) + S.linie(bw / 2, 0, bw / 2, hb, { farbe: T, d: .3 });
      svg += punkte(a, 2 + r, 2 + r, r, "#fff", { fill: () => "#7aa7ee" });
      svg += S.rect(bw / 2, 0, bw / 2, hb, { fill: "#d9dee3", d: .3 }) + txt(bw * .75, hb / 2 + K(c) * .35, "?", { ...o, anchor: "mitte", b: true, farbe: "#7a8794" });
      svg += txt(bw / 2, -1, "", o) + reihe([`${t} =`, `${a} +`, { k: t - a, w: 10 }], 0, hb + 2, bh, c).svg; return { svg, h: hb + 2 + bh };
    });
  },
});

/* =====================================================================
   Figuren und Körper
   ===================================================================== */
function regelEcken(n) { return Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i + (n % 2 ? 0 : .5)) * 2 * Math.PI / n; return [Math.cos(a) * .44, Math.sin(a) * .44]; }); }
function vieleck(x, y, s, pts, f, fill) { return S.pfad("M" + pts.map(p => `${r2(x + p[0] * s)} ${r2(y + p[1] * s)}`).join("L") + "z", { farbe: f, d: .5, fill }); }
const EBENEN = {
  Dreieck: (x, y, s, f) => S.pfad(`M${r2(x)} ${r2(y - s * .42)}L${r2(x + s * .48)} ${r2(y + s * .38)}L${r2(x - s * .48)} ${r2(y + s * .38)}z`, { farbe: f, d: .5, fill: "#eaf2fd" }),
  Quadrat: (x, y, s, f) => S.rect(x - s * .36, y - s * .36, s * .72, s * .72, { farbe: f, d: .5, fill: "#fdf1e0" }),
  Rechteck: (x, y, s, f) => S.rect(x - s * .48, y - s * .27, s * .96, s * .54, { farbe: f, d: .5, fill: "#e8f6ec" }),
  Kreis: (x, y, s, f) => S.kreis(x, y, s * .4, { farbe: f, d: .5, fill: "#fbe9ee" }),
  Viereck: (x, y, s, f) => S.pfad(`M${r2(x - s * .42)} ${r2(y - s * .3)}L${r2(x + s * .3)} ${r2(y - s * .38)}L${r2(x + s * .44)} ${r2(y + s * .34)}L${r2(x - s * .3)} ${r2(y + s * .26)}z`, { farbe: f, d: .5, fill: "#f1ebfa" }),
  Raute: (x, y, s, f) => vieleck(x, y, s, [[0, -.44], [.3, 0], [0, .44], [-.3, 0]], f, "#e6f4f7"),
  Trapez: (x, y, s, f) => vieleck(x, y, s, [[-.26, -.26], [.26, -.26], [.48, .26], [-.48, .26]], f, "#fdf1e0"),
  Parallelogramm: (x, y, s, f) => vieleck(x, y, s, [[-.3, -.26], [.48, -.26], [.3, .26], [-.48, .26]], f, "#e8f6ec"),
  Fünfeck: (x, y, s, f) => vieleck(x, y, s, regelEcken(5), f, "#eaf2fd"),
  Sechseck: (x, y, s, f) => vieleck(x, y, s, regelEcken(6), f, "#fbe9ee"),
  Achteck: (x, y, s, f) => vieleck(x, y, s, regelEcken(8), f, "#f1ebfa"),
  Halbkreis: (x, y, s, f) => S.pfad(`M${r2(x - s * .44)} ${r2(y + s * .2)}A${r2(s * .44)} ${r2(s * .44)} 0 0 1 ${r2(x + s * .44)} ${r2(y + s * .2)}z`, { farbe: f, d: .5, fill: "#fdf1e0" }),
};
/* Wiederholte Figuren werden gedreht (ebene) bzw. anders proportioniert (Körper),
   damit mehr Aufgaben als Figuren möglich sind und die Kinder die Form auch in anderer Lage erkennen */
const DREH = [180, 90, 45, 30, 135, 270];
const SYMM = { Quadrat: 90, Rechteck: 180, Raute: 180, Parallelogramm: 180, Sechseck: 60, Achteck: 45 };  // Drehung, nach der die Figur gleich aussieht
const STRECK = [[1, 1], [.78, 1.2], [1.2, .8], [.7, .7], [.9, 1.3]];
function figurVariante(svg, x, y, v, eben, name) {
  if (!v) return svg;
  if (eben) { const sym = SYMM[name] || 360, wege = DREH.filter(a => a % sym), a = wege.length ? wege[(v - 1) % wege.length] : 0; return name === "Kreis" ? `<g transform="translate(${r2(x)} ${r2(y)}) scale(.75) translate(${r2(-x)} ${r2(-y)})">${svg}</g>` : `<g transform="rotate(${a} ${r2(x)} ${r2(y)})">${svg}</g>`; }
  const [sx, sy] = name === "Würfel" || name === "Kugel" ? [.75, .75] : STRECK[v % STRECK.length];
  return `<g transform="translate(${r2(x)} ${r2(y)}) scale(${sx} ${sy}) translate(${r2(-x)} ${r2(-y)})">${svg}</g>`;
}
/* Körper sauber in Schrägbild (Kavalierprojektion, Tiefe nach rechts oben, halb verkürzt):
   sichtbare Flächen hell gefüllt, sichtbare Kanten durchgezogen, verdeckte Kanten gestrichelt */
const SCHRAEG = (cx, cy, sk) => (p) => [cx + (p[0] + p[2] * .35) * sk, cy - (p[1] + p[2] * .35) * sk];
const kante = (a, b, f, verdeckt) => `<line x1="${r2(a[0])}" y1="${r2(a[1])}" x2="${r2(b[0])}" y2="${r2(b[1])}" stroke="${f}" stroke-width="${verdeckt ? .3 : .5}"${verdeckt ? ' stroke-dasharray="1 .8"' : ""} stroke-linecap="round"/>`;
const flaeche = (pts, fill) => `<path d="M${pts.map(q => `${r2(q[0])} ${r2(q[1])}`).join("L")}z" fill="${fill}" stroke="none"/>`;
function polyeder(x, y, s, f, ecken, sichtbar, kanten, verdeckt, fill) {
  // Ecken in Körperkoordinaten (x rechts, y oben, z Tiefe); zentriert und auf die Zellgröße skaliert
  const pr0 = SCHRAEG(0, 0, 1), q = ecken.map(pr0), minX = Math.min(...q.map(v => v[0])), maxX = Math.max(...q.map(v => v[0])), minY = Math.min(...q.map(v => v[1])), maxY = Math.max(...q.map(v => v[1]));
  const sk = s * .78 / Math.max(maxX - minX, maxY - minY), pr = SCHRAEG(x - (minX + maxX) / 2 * sk, y - (minY + maxY) / 2 * sk, sk), P = ecken.map(pr);
  return sichtbar.map(fl => flaeche(fl.map(i => P[i]), fill)).join("") + verdeckt.map(([a, b]) => kante(P[a], P[b], f, true)).join("") + kanten.map(([a, b]) => kante(P[a], P[b], f, false)).join("");
}
const ellipse = (cx, cy, rx, ry, f, teil) => teil === "vorn" ? `<path d="M${r2(cx - rx)} ${r2(cy)}A${r2(rx)} ${r2(ry)} 0 0 0 ${r2(cx + rx)} ${r2(cy)}" fill="none" stroke="${f}" stroke-width=".5"/>`
  : teil === "hinten" ? `<path d="M${r2(cx - rx)} ${r2(cy)}A${r2(rx)} ${r2(ry)} 0 0 1 ${r2(cx + rx)} ${r2(cy)}" fill="none" stroke="${f}" stroke-width=".3" stroke-dasharray="1 .8"/>`
  : `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="none" stroke="${f}" stroke-width=".5"/>`;
const KOERPER = {
  // Ecken: 0–3 vorne (unten links, unten rechts, oben rechts, oben links), 4–7 hinten
  Würfel: (x, y, s, f) => polyeder(x, y, s, f, [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]],
    [[0, 1, 2, 3], [3, 2, 6, 7], [1, 5, 6, 2]], [[0, 1], [1, 2], [2, 3], [3, 0], [3, 7], [2, 6], [1, 5], [7, 6], [6, 5]], [[0, 4], [4, 5], [4, 7]], "#eaf2fd"),
  Quader: (x, y, s, f) => polyeder(x, y, s, f, [[0, 0, 0], [1.6, 0, 0], [1.6, .8, 0], [0, .8, 0], [0, 0, 1], [1.6, 0, 1], [1.6, .8, 1], [0, .8, 1]],
    [[0, 1, 2, 3], [3, 2, 6, 7], [1, 5, 6, 2]], [[0, 1], [1, 2], [2, 3], [3, 0], [3, 7], [2, 6], [1, 5], [7, 6], [6, 5]], [[0, 4], [4, 5], [4, 7]], "#eaf2fd"),
  // quadratische Grundfläche 0–3 (vorn links, vorn rechts, hinten rechts, hinten links), Spitze 4 mittig darüber
  Pyramide: (x, y, s, f) => polyeder(x, y, s, f, [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], [.5, 1.1, .5]],
    [[0, 1, 4], [1, 2, 4]], [[0, 1], [1, 2], [0, 4], [1, 4], [2, 4]], [[2, 3], [3, 0], [3, 4]], "#f1ebfa"),
  // liegendes Dreiecksprisma: vorn 0–2, hinten 3–5
  Prisma: (x, y, s, f) => polyeder(x, y, s, f, [[0, 0, 0], [1.2, 0, 0], [.6, .9, 0], [0, 0, 1], [1.2, 0, 1], [.6, .9, 1]],
    [[0, 1, 2], [1, 4, 5, 2]], [[0, 1], [1, 2], [2, 0], [1, 4], [2, 5], [4, 5]], [[0, 3], [3, 4], [3, 5]], "#eaf2fd"),
  Kugel: (x, y, s, f) => { const r = s * .38; return S.kreis(x, y, r, { farbe: f, d: .5, fill: "#fbe9ee" }) + ellipse(x, y, r, r * .28, f, "vorn") + ellipse(x, y, r, r * .28, f, "hinten"); },
  Zylinder: (x, y, s, f) => { const w = s * .3, h = s * .56, ry = w * .32, top = y - h / 2, bot = y + h / 2;
    return `<path d="M${r2(x - w)} ${r2(top)}V${r2(bot)}A${r2(w)} ${r2(ry)} 0 0 0 ${r2(x + w)} ${r2(bot)}V${r2(top)}z" fill="#e8f6ec" stroke="none"/>` + ellipse(x, top, w, ry, f) + ellipse(x, bot, w, ry, f, "vorn") + ellipse(x, bot, w, ry, f, "hinten")
      + kante([x - w, top], [x - w, bot], f) + kante([x + w, top], [x + w, bot], f); },
  Kegel: (x, y, s, f) => { const w = s * .32, ry = w * .32, bot = y + s * .3, sp = y - s * .38;
    return `<path d="M${r2(x - w)} ${r2(bot)}L${r2(x)} ${r2(sp)}L${r2(x + w)} ${r2(bot)}A${r2(w)} ${r2(ry)} 0 0 1 ${r2(x - w)} ${r2(bot)}z" fill="#fdf1e0" stroke="none"/>` + ellipse(x, bot, w, ry, f, "vorn") + ellipse(x, bot, w, ry, f, "hinten")
      + kante([x - w, bot], [x, sp], f) + kante([x + w, bot], [x, sp], f); },
};
const FKANTEN = { Würfel: [8, 12, 6], Quader: [8, 12, 6], Pyramide: [5, 8, 5], Prisma: [6, 9, 5] }, KNAME = { Prisma: "Dreiecksprisma", Pyramide: "Pyramide (Quadratgrund)" };
const koeWahlHtml = (k, keys, d) => `<div class="ab-seg mehr raster" style="--sp:${k === "ebenenWahl" ? 2 : 3}" data-mehrliste="${k}">${keys.map(x => `<button data-v="${x}" class="${(d[k] || []).includes(x) ? "an" : ""}">${KNAME[x] && x === "Pyramide" ? x : KNAME[x] || x}</button>`).join("")}</div>`;
baustein("koerper", {
  name: "Figuren und Körper", kat: "mathe", such: "körper figuren würfel quader kugel zylinder kegel pyramide dreieck viereck kreis ecken kanten flächen benennen geometrie",
  ic: "M12 3l7 4v8l-7 4-7-4V7zM5 7l7 4 7-4M12 11v8",
  neu: () => ({ anw: "Wie heißt die Figur? Schreibe den Namen.", modus: "ebenen", wahl: "alle", n: 4, items: [], wortspeicher: true, lin: "" }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["ebenen", "Ebene Figuren benennen"], ["koerper", "Körper benennen"], ["zaehlen", "Ecken, Kanten, Flächen zählen"]], gen: true },
    // mehr Aufgaben als Figuren: erst jede einmal, dann Wiederholungen in anderer Lage bzw. Form
    { t: "wahl", k: "wahl", l: "Welche Figuren?", o: [["alle", "Alle gemischt"], ["selbst", "Selbst auswählen"]], gen: true, wenn: d => d.modus !== "zaehlen" },
    { t: "eigen", k: "ebenenWahl", l: "", wenn: d => d.modus === "ebenen" && d.wahl === "selbst", html: d => koeWahlHtml("ebenenWahl", Object.keys(EBENEN), d) },
    { t: "eigen", k: "koerperWahl", l: "", wenn: d => d.modus === "koerper" && d.wahl === "selbst", html: d => koeWahlHtml("koerperWahl", Object.keys(KOERPER), d) },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 24, gen: true, wenn: d => d.modus !== "zaehlen" }, { t: "wuerfel", wenn: d => d.modus !== "zaehlen" },
    { t: "an", k: "wortspeicher", l: "Wortspeicher", wenn: d => d.modus !== "zaehlen" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus !== "zaehlen" }],
  gen(d) {
    const alle = d.modus === "ebenen" ? Object.keys(EBENEN) : Object.keys(KOERPER), wk = d.modus === "ebenen" ? "ebenenWahl" : "koerperWahl";
    if (d.wahl === "selbst" && !(d[wk] || []).some(k => alle.includes(k))) d[wk] = alle.slice(0, 4);
    const pool = d.wahl === "selbst" ? alle.filter(k => d[wk].includes(k)) : alle; const n = Math.max(2, d.n || 4); d.n = n; const it = [];
    while (it.length < n) { const m = mischen(pool); if (it.length && m[0] === it[it.length - 1]) m.push(m.shift()); it.push(...m); } d.items = it.slice(0, n);
    // Aufgabenstellung passend zur Aufgabe (eigene Formulierungen bleiben)
    const STD = { ebenen: "Wie heißt die Figur? Schreibe den Namen.", koerper: "Wie heißt der Körper? Schreibe den Namen.", zaehlen: "Zähle die Ecken, Kanten und Flächen." };
    if (!d.anw || Object.values(STD).includes(d.anw)) d.anw = STD[d.modus] || STD.ebenen;
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, art = d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
    if (d.modus === "zaehlen") {
      const ks = Object.keys(FKANTEN), kh = K(c) * 1.2 + 3, rh = 22, nw = Math.min(40, c.w * .3), cw = (c.w - nw) / 3; let svg = "";
      ["Ecken", "Kanten", "Flächen"].forEach((t, i) => svg += S.rect(nw + i * cw, 0, cw, kh, { fill: "#eef1f4", d: .3 }) + txt(nw + (i + .5) * cw, kh / 2 + K(c) * .33, t, { ...o, size: c.size * .85, b: true, anchor: "mitte" }));
      ks.forEach((k, i) => { const y = kh + i * rh; svg += S.rect(0, y, nw, rh, { d: .3 }) + KOERPER[k](nw / 2, y + rh * .46, 16, FARBE.tinte) + txt(nw / 2, y + rh - 1.6, KNAME[k] || k, { ...o, size: c.size * .6, anchor: "mitte", farbe: G }); FKANTEN[k].forEach((v, q) => svg += kasten(nw + q * cw, y, cw, rh, v, c, {})); });
      return { h: kh + ks.length * rh, svg, br: [] };
    }
    const items = d.items || [], F = d.modus === "ebenen" ? EBENEN : KOERPER, Lz = lineatur(art, 36, 1), sz = AB.lineaturGroesse(art, c.fam, c.size);
    const r = zellen(c, items, 38, (k, i, w) => { if (!F[k]) return { svg: "", h: 0 }; const v = items.slice(0, i).filter(x => x === k).length; let svg = S.rect(0, 0, w, 24, { d: .3, rx: 1.5 }) + figurVariante(F[k](w / 2, 12, 20, FARBE.tinte), w / 2, 12, v, F === EBENEN, k); const Lw = lineatur(art, w, 1); svg += g(0, 26, Lw.svg); if (c.loes) svg += txt((Lw.x0 || 0) + 1.5, 26 + (Lw.grund[0] ?? 0), k, { fam: c.fam, size: Math.min(sz, sz * (w - (Lw.x0 || 0) - 2) / Math.max(1, txtBreite(k, { fam: c.fam, size: sz }))), farbe: L }); return { svg, h: 26 + Lw.h }; });
    let svg = r.svg, h = r.h;
    if (d.wortspeicher !== false) { const ws = satz([{ t: "Wortspeicher: ", b: true }, { t: [...new Set(items)].sort((a, b) => a.localeCompare(b)).join(" · ") }], { w: c.w - 6, size: c.size * .9, fam: c.fam, x0: 3, y0: h + 6.5 }); svg += S.rect(0, h + 4, c.w, ws.h + 5, { fill: "#fff8de", farbe: "#e0a400", d: .35, rx: 2 }) + ws.svg; h += ws.h + 9; }
    return { h, svg, br: [] };
  },
});

/* =====================================================================
   Messen am Lineal (Maße in mm – beim Drucken 100 % einstellen)
   ===================================================================== */
function lineal(x, y, cm, c, zeiger) {
  const w = cm * 10, h = 10; let s = S.rect(x, y, w + 3, h, { fill: "#fff6d6", farbe: "#c9a227", d: .3 });
  for (let i = 0; i <= cm * 10; i++) { const x0 = x + 1.5 + i, l = i % 10 === 0 ? 4 : i % 5 === 0 ? 3 : 1.8; s += S.linie(x0, y, x0, y + l, { farbe: "#6b5a14", d: i % 10 === 0 ? .3 : .2 }); if (i % 10 === 0) s += txt(x0, y + 8.2, String(i / 10), { fam: c.fam, size: 8, anchor: "mitte", farbe: "#6b5a14" }); }
  if (zeiger != null) { const px = x + 1.5 + zeiger; s += `<path d="M${r2(px)} ${r2(y - 1)}l-1.8 -4.5h3.6z" fill="#e5484d"/>` + S.linie(px, y, px, y - 1, { farbe: "#e5484d", d: .4 }); }
  return s;
}
baustein("messen", {
  name: "Messen am Lineal", kat: "mathe", such: "messen lineal strecke länge zentimeter millimeter zeichnen schätzen cm mm größen",
  ic: "M3 9h18v6H3zM7 9v3M11 9v2M15 9v3M19 9v2",
  neu: () => ({ anw: "Miss die Strecken mit dem Lineal.", modus: "messen", genau: "cm", n: 4, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["messen", "Strecken messen"], ["zeichnen", "Strecken zeichnen"], ["lineal", "Am Lineal ablesen"]], gen: true },
    { t: "wahl", k: "genau", l: "Genauigkeit", o: [["cm", "ganze cm"], ["halb", "halbe cm"], ["mm", "cm und mm"]], gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true }, { t: "wuerfel" }],
  warnung: () => "Beim Drucken 100 % einstellen",
  eigen: {
    titel: "Eigene Längen", modusK: "modus", ohne: ["n"],
    felder: [{ k: "eigMess", l: "Längen", z: 3, beispiel: "7 cm, 4 cm, 12 cm, 9 cm", platzhalter: "z. B. 7 cm, 4,5 cm, 12 cm 3 mm" }],
    hinweis: d => `3 bis ${d.modus === "lineal" ? 14 : 13} cm · Genauigkeit passt sich an`,
    apply(d) {
      const fehl = [], ok = [], max = d.modus === "lineal" ? 140 : 130;
      for (const t of String(d.eigMess || "").split(/\n|;|,(?!\d)/).map(x => x.trim()).filter(Boolean)) {
        const m = t.replace(/\s+/g, " ").trim().match(/^(\d+(?:,\d+)?)\s*(cm|mm)?(?:\s+(\d)\s*mm)?$/i);
        if (!m) { fehl.push(t); continue; }
        const mm = Math.round((m[2]?.toLowerCase() === "mm" ? +m[1].replace(",", ".") : +m[1].replace(",", ".") * 10) + (m[3] ? +m[3] : 0));
        if (mm < 30 || mm > max) fehl.push(t); else ok.push(mm);
      }
      if (ok.length) { d.items = ok; const g = ok.some(v => v % 5) ? "mm" : ok.some(v => v % 10) ? "halb" : null; if (g === "mm" || (g === "halb" && d.genau === "cm")) d.genau = g; }
      return fehl;
    },
  },
  gen(d) {
    anwJe(d, MS_ANW, d.modus || "messen");
    const st = d.genau === "mm" ? 1 : d.genau === "halb" ? 5 : 10, n = d.n || 4, a = [];
    for (let i = 0; i < n * 5 && a.length < n; i++) { const mm = (d.modus === "lineal" ? zufall(3, 14) : zufall(3, 13)) * 10 + (st < 10 ? zufall(0, 9 / st | 0) * st : 0); if (st === 5 && mm % 10 !== 0 && mm % 10 !== 5) continue; if (!a.includes(mm) && mm <= 145) a.push(mm); }
    d.items = a;
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, items = d.items || [], bh = K(c) * 1.2 + 2.5, maxcm = Math.max(5, Math.min(16, Math.floor((c.w - 6) / 10)));
    let svg = "", y = 0; const ant = (mm) => d.genau === "mm" ? [`${Math.floor(mm / 10)} cm`, { k: mm % 10, w: 9 }, "mm"] : d.genau === "halb" ? [{ k: (mm / 10).toLocaleString("de-DE"), w: 14 }, "cm"] : [{ k: Math.round(mm / 10), w: 12 }, "cm"];
    const antw = (mm) => d.genau === "mm" ? [{ k: Math.floor(mm / 10), w: 11 }, "cm", { k: mm % 10, w: 9 }, "mm"] : d.genau === "halb" ? [{ k: (mm / 10).toLocaleString("de-DE"), w: 16 }, "cm"] : [{ k: Math.round(mm / 10), w: 12 }, "cm"];
    items.forEach((mm0, i) => {
      const mm = Math.min(mm0, maxcm * 10 - 10); svg += hit(i, 0, y, c.w, 20);
      if (d.modus === "messen") { svg += txt(0, y + 5, String.fromCharCode(97 + i) + ")", { ...o, b: true, farbe: "#2d6cdf" }) + S.linie(8, y + 4, 8 + mm, y + 4, { farbe: T, d: .5 }) + S.linie(8, y + 1.5, 8, y + 6.5, { farbe: T, d: .5 }) + S.linie(8 + mm, y + 1.5, 8 + mm, y + 6.5, { farbe: T, d: .5 }); svg += reihe(["Länge:", ...antw(mm)], 8, y + 7.5, bh, c).svg; y += 8 + bh + 5; }
      else if (d.modus === "zeichnen") { const t = d.genau === "mm" ? `${Math.floor(mm / 10)} cm ${mm % 10} mm` : (mm / 10).toLocaleString("de-DE") + " cm"; svg += txt(0, y + 5, `${String.fromCharCode(97 + i)}) Zeichne eine Strecke von ${t}.`, o) + S.kreis(8, y + 12, .8, { fill: T, farbe: T, d: .2 }); if (c.loes) svg += S.linie(8, y + 12, 8 + mm, y + 12, { farbe: L, d: .6 }) + S.linie(8 + mm, y + 10, 8 + mm, y + 14, { farbe: L, d: .6 }); y += 20; }
      else { svg += txt(0, y + 5, String.fromCharCode(97 + i) + ")", { ...o, b: true, farbe: "#2d6cdf" }); svg += lineal(8, y + 8, maxcm, c, mm); svg += reihe(["Der Pfeil zeigt auf", ...antw(mm)], 8, y + 21, bh, c).svg; y += 22 + bh + 5; }
    });
    return { h: Math.max(10, y - 3), svg, br: [] };
  },
});

/* ---------- gemeinsame Helfer für Zahlen ---------- */
const bw = n => Math.max(9, txtBreite(fmt(n), { fam: AB.bs(), size: 15 }) + 5);
const nz = (a, b) => zufall(a, b);

/* =====================================================================
   Rechenwege (halbschriftlich)
   ===================================================================== */
const WEGE = { plus: [["schritt", "Schrittweise"], ["stellen", "Stellenweise"], ["hilfs", "Hilfsaufgabe"]], minus: [["schritt", "Schrittweise"], ["ergaenzen", "Ergänzen"], ["hilfs", "Hilfsaufgabe"]], mal: [["stellen", "Stellenweise (Zerlegen)"]] };
const WTIPP = { schritt: "Zerlege die zweite Zahl.", stellen: "Rechne Zehner und Einer getrennt.", hilfs: "Runde auf den nächsten Zehner und gleiche aus.", ergaenzen: "Ergänze bis zum Zehner, dann bis zur größeren Zahl." };
function wegRows(op, weg, a, b) {
  const b10 = b - b % 10, b1 = b % 10, a10 = a - a % 10, a1 = a % 10, n = Math.ceil(b / 10) * 10, dd = n - b;
  if (op === "mal") return [[a10, "·", b, "=", a10 * b], [a1, "·", b, "=", a1 * b], [a10 * b, "+", a1 * b, "=", a * b]];
  if (op === "plus") return weg === "schritt" ? [[a, "+", b10, "=", a + b10], [a + b10, "+", b1, "=", a + b]] : weg === "stellen" ? [[a10, "+", b10, "=", a10 + b10], [a1, "+", b1, "=", a1 + b1], [a10 + b10, "+", a1 + b1, "=", a + b]] : [[a, "+", n, "=", a + n], [a + n, "−", dd, "=", a + b]];
  if (weg === "schritt") return [[a, "−", b10, "=", a - b10], [a - b10, "−", b1, "=", a - b]];
  if (weg === "ergaenzen") { const t = Math.ceil(b / 10) * 10, r = [[b, "+", t - b, "=", t]]; if (a10 > t) r.push([t, "+", a10 - t, "=", a10]); r.push([a10, "+", a - a10, "=", a]); return r; }
  return [[a, "−", n, "=", a - n], [a - n, "+", dd, "=", a - b]];
}
function rwEigen(d, zs, op) {
  const soll = { plus: "+", minus: "−", mal: "·" }[d.op || "plus"], name = { "+": "Plusaufgaben", "−": "Minusaufgaben", "·": "Malaufgaben" }[soll];
  if (zs.length !== 2 || op !== soll) return `Hier sind es ${name} – die Rechenart oben umstellen`;
  const [a, b] = zs; if (!(a > 0 && b > 0)) return "Bitte Zahlen größer als 0";
  if (soll === "−" && a <= b) return "Beim Minus muss die erste Zahl größer sein";
  if (soll === "·" && (a < 10 || a > 99 || b > 9)) return "Zweistellige Zahl mal einstellige Zahl, z. B. 23 · 4";
  if (a > 9999 || b > 9999) return "Höchstens 9 999";
  return [a, b];
}
const NAMEN2 = ["Mia", "Ben", "Lea", "Tom", "Zoe", "Paul"];
baustein("rechenwege", {
  name: "Rechenwege", kat: "mathe", such: "rechenwege halbschriftlich schrittweise stellenweise hilfsaufgabe ergänzen rechnen strategie rechenweg vergleichen",
  ic: "M4 18h4v-4h4v-4h4V6h4M4 21h16",
  neu: () => ({ anw: "Rechne mit dem Rechenweg.", op: "plus", weg: "schritt", modus: "rechnen", bis: "100", n: 4, items: [], fehler: true }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["rechnen", "Rechenweg ausfüllen"], ["vergleichen", "Rechenwege vergleichen"]], gen: true },
    { t: "wahl", k: "op", l: "Rechenart", o: [["plus", "Plus"], ["minus", "Minus"], ["mal", "Mal"]], gen: true },
    { t: "wahl", k: "weg", l: "Rechenweg", o: [["schritt", "Schrittweise"], ["stellen", "Stellenweise"], ["hilfs", "Hilfsaufgabe"], ["ergaenzen", "Ergänzen"]], wenn: d => d.modus === "rechnen" },
    { t: "wahl", k: "bis", l: "Zahlenraum", o: [["100", "bis 100"], ["1000", "bis 1 000"]], gen: true, wenn: d => d.op !== "mal" }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true },
    { t: "an", k: "fehler", l: "Ein Weg enthält einen Fehler", wenn: d => d.modus === "vergleichen" }, { t: "wuerfel" }],
  aufgabeSetzen(d, i, neu) { const a = AB.leseAufgabe(neu); if (!a) return "Bitte so schreiben: 45 + 37"; const r = rwEigen(d, a.zs, a.op); if (typeof r === "string") return r; d.items[i] = r; return true; },
  eigen: {
    titel: "Eigene Aufgaben", modusK: "modus", modi: ["rechnen"], ohne: ["n", "bis"],
    felder: [{ k: "eigRw", l: "Eigene Aufgaben", z: 5, beispiel: d => ({ plus: "45 + 37\n28 + 46\n63 + 29", minus: "82 − 37\n71 − 26\n94 − 58", mal: "23 · 4\n36 · 5\n47 · 3" })[d.op || "plus"], platzhalter: "je Zeile eine Aufgabe" }],
    hinweis: d => d.op === "mal" ? "Zweistellig mal einstellig" : "",
    apply(d) { const fehl = [], ok = []; for (const z0 of AB.eLesen.eZeilen(d.eigRw)) { const a = AB.leseAufgabe(z0), r = a && rwEigen(d, a.zs, a.op); if (r && typeof r !== "string") ok.push(r); else fehl.push(z0); } d.items = ok; return fehl; },
  },
  gen(d) {
    anwJe(d, RW_ANW, d.modus || "rechnen");
    const a = [], n = d.n || 4, gr = d.bis === "1000";
    for (let i = 0; i < n * 6 && a.length < n; i++) {
      let x, y;
      if (d.op === "mal") { x = nz(12, 49); y = nz(3, 9); if (x % 10 === 0) continue; }
      else if (d.op === "plus") { x = gr ? nz(120, 790) : nz(21, 69); y = gr ? nz(21, 99) : nz(11, 99 - x); if (y % 10 === 0 || (!gr && x + y > 100)) continue; }
      else { x = gr ? nz(300, 990) : nz(41, 99); y = gr ? nz(21, 99) : nz(11, x - 10); if (y % 10 === 0 || x - y < 10) continue; }
      if (!a.some(t => t[0] === x && t[1] === y)) a.push([x, y]);
    }
    d.items = a;
    if (d.modus === "rechnen" && !WEGE[d.op].some(w => w[0] === d.weg)) d.weg = WEGE[d.op][0][0];
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, op = d.op || "plus", sym = { plus: "+", minus: "−", mal: "·" }[op], bh = K(c) * 1.2 + 2.5, items = d.items || [];
    let svg = "", y = 0;
    if (d.modus === "vergleichen") {
      const ws = op === "minus" ? ["schritt", "hilfs"] : op === "mal" ? ["stellen", "stellen"] : ["schritt", "stellen"];
      items.slice(0, 3).forEach(([a, b], i) => {
        const fe = d.fehler !== false ? (i % 2) : -1; let yy = y; svg += hit(i, 0, yy, c.w, 60) + txt(0, yy + 5, `${String.fromCharCode(97 + i)}) ${a} ${sym} ${b} = ${op === "plus" ? a + b : op === "minus" ? a - b : a * b}`, { ...o, b: true, farbe: "#2d6cdf" }); yy += 8;
        ws.forEach((w, k) => { const rows = wegRows(op, w, a, b).map(r => r.slice()); if (k === fe) { const last = rows[rows.length - 1]; last[4] += 10; } const kk = NAMEN2[(i * 2 + k) % 6]; let xx = 24, tx2 = ""; rows.forEach(r => { const t1 = `${fmt(r[0])} ${r[1]} ${fmt(r[2])} = ${fmt(r[4])}`; tx2 += txt(xx, yy + (bh + 3) / 2 + K(c) * .35, t1, { ...o, size: c.size * .85 }); xx += txtBreite(t1, { ...o, size: c.size * .85 }) + 9; });
          svg += S.rect(0, yy, c.w, bh + 3, { d: .3, rx: 1.5, fill: "#f8fafc" }) + txt(2.5, yy + (bh + 3) / 2 + K(c) * .35, kk + ":", { ...o, b: true, size: c.size * .85 }) + tx2; yy += bh + 5; });
        const cw = 20; let x = 0; const wl = AB.labelSprache(0, yy + bh * .6 + K(c) * .3, "Wer hat richtig gerechnet?", { ...o, size: c.size * .85 }, c, c.w * .45); svg += wl.svg; x = wl.w + 4;
        [NAMEN2[(i * 2) % 6], NAMEN2[(i * 2 + 1) % 6], "beide"].forEach((nm, q) => { svg += S.rect(x + q * (cw + 1.5), yy, cw, bh, { d: .3, rx: 1 }) + txt(x + q * (cw + 1.5) + cw / 2, yy + bh / 2 + K(c) * .3, nm, { ...o, size: c.size * .8, anchor: "mitte" }); const ok = fe < 0 ? 2 : (fe === 0 ? 1 : 0); if (c.loes && q === ok) svg += S.rect(x + q * (cw + 1.5) - .4, yy - .4, cw + .8, bh + .8, { farbe: L, d: .8, rx: 1.2 }); });
        yy += bh + 3; svg += AB.labelSprache(0, yy + 4, "Das erkläre ich:", { ...o, size: c.size * .85, farbe: G }, c, c.w).svg; const Lz = lineatur(c.lin, c.w, 1); svg += g(0, yy + 5, Lz.svg); y = yy + 5 + Lz.h + 6; });
      return { h: Math.max(10, y - 6), svg, br: [] };
    }
    const w = d.weg || WEGE[op][0][0], name = WEGE[op].find(x => x[0] === w)?.[1] || "";
    svg += txt(0, 4.5, name + ": ", { ...o, b: true, size: c.size * .9, farbe: "#2d6cdf" }) + txt(txtBreite(name + ": ", { ...o, b: true, size: c.size * .9 }), 4.5, WTIPP[w] || "", { ...o, size: c.size * .8, farbe: G }); y = 8;
    const r = zellen(c, items, 86, ([a, b], i) => {
      AB.txMeta({ frei: true, aufgabe: i }); let s2 = txt(0, bh / 2 + K(c) * .35, `${a} ${sym} ${b} =`, { ...o, b: true }); AB.txMeta(null); s2 = s2 + kasten(txtBreite(`${a} ${sym} ${b} =`, { ...o, b: true }) + 3, 0, bw(op === "plus" ? a + b : op === "minus" ? a - b : a * b), bh, op === "plus" ? a + b : op === "minus" ? a - b : a * b, c); let yy = bh + 3;
      wegRows(op, w, a, b).forEach((row, q) => { const toks = row.map((v, k) => k === 1 || k === 3 ? String(v) : (q === 0 && k === 0 && (v === a || v === b) ? String(v) : { k: fmt(v), w: bw(v) })); s2 += reihe(toks, 4, yy, bh, c).svg; yy += bh + 2; });
      return { svg: s2, h: yy };
    }, 8, 6);
    return { h: y + r.h, svg: svg + g(0, y, r.svg), br: [] };
  },
});

/* =====================================================================
   Aufgabenfamilien
   ===================================================================== */
/* Aufgabenfamilie: eine Zahl im Dreieck ändern – oben das Ergebnis, unten die zwei Zahlen */
function famSetze(d, [a, b, t], k, v) {
  const mal = d.op === "mal";
  if (k === 0) a = v; else if (k === 1) b = v;
  else { t = v; if (mal) { if (t % a === 0) b = t / a; else if (t % b === 0) a = t / b; else return `${t} lässt sich nicht durch ${a} oder ${b} teilen`; } else { if (t > a) b = t - a; else if (t > b) a = t - b; else return "Oben steht das Ergebnis – es muss größer sein als die Zahlen unten"; } }
  if (k !== 2) t = mal ? a * b : a + b;
  if (a === b) return "Bei gleichen Zahlen gibt es keine ganze Familie – zwei verschiedene Zahlen wählen";
  return [a, b, t];
}
baustein("familie", {
  name: "Aufgabenfamilien", kat: "mathe", such: "aufgabenfamilie umkehraufgabe tauschaufgabe dreieck plus minus mal geteilt zusammenhang",
  ic: "M12 4l7 14H5zM12 4v4M9 18v-3M15 18v-3",
  neu: () => ({ anw: "Schreibe die Aufgabenfamilie auf.", op: "plus", modus: "schreiben", max: "20", n: 4, items: [] }),
  f: [{ t: "wahl", k: "op", l: "Rechenart", o: [["plus", "Plus und Minus"], ["mal", "Mal und Geteilt"]], gen: true }, { t: "wahl", k: "modus", l: "Aufgabe", o: [["schreiben", "Aufgaben schreiben"], ["ergaenzen", "Lücken ergänzen"]] },
    { t: "wahl", k: "max", l: "Zahlenraum", o: [["10", "bis 10"], ["20", "bis 20"], ["100", "bis 100"]], gen: true, wenn: d => d.op === "plus" }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true }, { t: "wuerfel" }],
  zahlEdit(d, [i, k], v) {
    const it = d.items?.[i]; if (!it) return false; if (!Number.isInteger(v) || v < 1) return "Bitte eine ganze Zahl ab 1";
    const r = famSetze(d, it, k, v); if (typeof r === "string") return r; d.items[i] = r; return true;
  },
  eigen: {
    titel: "Eigene Aufgaben", modusK: "modus", ohne: ["n", "max"],
    felder: [{ k: "eigFam", l: "Eigene Aufgaben", z: 4, beispiel: d => d.op === "mal" ? "3 · 7\n4 · 6\n8 · 5" : "8 + 5\n6 + 9\n12 + 7", platzhalter: "z. B. 8 + 5" }],
    hinweis: "",
    apply(d) { const fehl = [], ok = []; for (const z0 of AB.eLesen.eZeilen(d.eigFam)) { const zs = (z0.match(/\d+/g) || []).map(Number); if (zs.length !== 2 || zs.some(x => x < 1) || zs[0] === zs[1]) fehl.push(z0); else ok.push([zs[0], zs[1], d.op === "mal" ? zs[0] * zs[1] : zs[0] + zs[1]]); } d.items = ok; return fehl; },
  },
  gen(d) {
    anwJe(d, FA_ANW, d.modus || "schreiben");
    const n = d.n || 4, a = [], mx = +d.max || 20;
    for (let i = 0; i < n * 8 && a.length < n; i++) { let x, y; if (d.op === "mal") { x = nz(2, 9); y = nz(2, 9); } else { x = nz(2, mx - 3); y = nz(2, mx - x); } if (x === y || a.some(t => t[0] === x && t[1] === y || t[0] === y && t[1] === x)) continue; a.push([x, y, d.op === "mal" ? x * y : x + y]); }
    d.items = a;
  },
  render(d, c) {
    const bh = K(c) * 1.2 + 2.5, mal = d.op === "mal", pl = mal ? "·" : "+", mi = mal ? ":" : "−";
    return zellen(c, d.items || [], 78, ([a, b, t], i) => {
      let svg = S.pfad("M2 24L12 2L22 24z", { farbe: T, d: .45, fill: "#f4f8fe" }), o = { fam: c.fam, size: c.size, anchor: "mitte", b: true };
      [[12, 9, t, 2], [6, 22, a, 0], [18, 22, b, 1]].forEach(([x, y, v, k]) => { svg += S.kreis(x, y, 4.2, { fill: "#fff", d: .35 }); AB.txMeta({ z: [i, k] }); svg += txt(x, y + K(c) * .3, String(v), { ...o, size: c.size * .8 }); AB.txMeta(null); });
      const eq = [[a, pl, b, t], [b, pl, a, t], [t, mi, a, b], [t, mi, b, a]]; let y = 0;
      eq.forEach((e, q) => { const bk = [0, 2, 4][(q + i) % 3]; const parts = [e[0], e[1], e[2], "=", e[3]].map((v, k) => k === 1 || k === 3 ? String(v) : (d.modus === "ergaenzen" && k !== bk ? String(v) : { k: v, w: 10 })); svg += reihe(parts, 30, y, bh, c).svg; y += bh + 2; });
      return { svg, h: Math.max(26, y) };
    }, 8, 6);
  },
});

/* =====================================================================
   Zahlen vergleichen und ordnen
   ===================================================================== */
const rund = (x, st) => Math.floor(x / st + .5) * st;
baustein("vergleichen", {
  name: "Zahlen vergleichen und ordnen", kat: "mathe", such: "vergleichen ordnen kleiner größer zeichen vorgänger nachfolger nachbarzehner nachbarhunderter runden zahlen",
  ic: "M5 7l6 5-6 5M19 7l-6 5 6 5",
  neu: () => ({ anw: "Setze <, > oder = ein.", modus: "zeichen", bis: "100", schritt: "10", richtung: "auf", n: 6, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["zeichen", "<, > oder ="], ["ordnen", "Der Größe nach ordnen"], ["nachbar", "Vorgänger und Nachfolger"], ["nachbarzehner", "Nachbarzehner / -hunderter"], ["runden", "Runden"]], gen: true },
    { t: "wahl", k: "bis", l: "Zahlenraum", o: [["20", "bis 20"], ["100", "bis 100"], ["1000", "bis 1 000"], ["10000", "bis 10 000"], ["1000000", "bis 1 Million"]], gen: true },
    { t: "wahl", k: "schritt", l: "Auf …", o: [["10", "Zehner"], ["100", "Hunderter"], ["1000", "Tausender"]], gen: true, wenn: d => ["nachbarzehner", "runden"].includes(d.modus) && +d.bis >= 1000 },
    { t: "wahl", k: "richtung", l: "Reihenfolge", o: [["auf", "kleinste zuerst"], ["ab", "größte zuerst"]], wenn: d => d.modus === "ordnen" }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 16, gen: true }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigVgPaar", l: "Zahlenpaare (je Zeile zwei Zahlen)", z: 5, modi: ["zeichen"], beispiel: "345 354\n78 87\n600 599\n402 402", platzhalter: "z. B. 345 354" },
      { k: "eigVgReihe", l: "Zahlenreihen (je Zeile die Zahlen)", z: 3, modi: ["ordnen"], beispiel: "45, 54, 405, 450, 504\n89, 98, 908, 809, 890", platzhalter: "z. B. 45, 54, 405" },
      { k: "eigVgZahl", l: "Zahlen", z: 3, modi: ["nachbar", "nachbarzehner", "runden"], beispiel: "39, 100, 245, 701", platzhalter: "z. B. 39, 245" }],
    hinweis: d => d.modus === "zeichen" ? "Je Zeile zwei Zahlen, das Zeichen setzen die Kinder." : d.modus === "ordnen" ? "Je Zeile eine Reihe zum Ordnen." : "Zahlen mit Komma getrennt.",
    apply(d) {
      const fehl = [], ok = [], st = Math.max(10, +d.schritt || 10), zl = t => String(t).split(/[,;\s]+/).map(x => x.trim()).filter(Boolean).map(AB.eLesen.eZahl);
      if (d.modus === "zeichen") for (const z0 of AB.eLesen.eZeilen(d.eigVgPaar)) { const v = zl(z0.replace(/[<>=?]/g, " ")); if (v.length !== 2 || v.includes(null)) fehl.push(z0); else ok.push(v); }
      else if (d.modus === "ordnen") for (const z0 of AB.eLesen.eZeilen(d.eigVgReihe)) { const v = zl(z0); if (v.length < 2 || v.includes(null)) fehl.push(z0); else ok.push(v); }
      else for (const t of AB.eLesen.eZahlen(d.eigVgZahl)) { const v = AB.eLesen.eZahl(t); if (v == null || v < 1) fehl.push(t); else ok.push(d.modus === "nachbar" ? [v] : [v, st]); }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  gen(d) {
    const mx = +d.bis || 100, st = +d.schritt || 10, n = d.n || 8, rz = () => nz(Math.min(10, mx - 1), mx - 1), a = [];
    for (let i = 0; i < n; i++) {
      if (d.modus === "zeichen") { const x = rz(); let y = rz(); if (i % 5 === 4) y = x; else if (i % 3 === 0) y = x + (nz(0, 1) ? 1 : -1) * nz(1, 9) * Math.max(1, Math.round(mx / 100)); a.push([x, Math.max(1, Math.min(mx, y))]); }
      else if (d.modus === "ordnen") { const st = new Set(); while (st.size < 5) st.add(rz()); a.push(mischen([...st])); }
      else if (d.modus === "nachbar") a.push([rz()]);
      else { let x = rz(); const s2 = Math.min(st, Math.pow(10, String(mx).length - 2) || 10); const s3 = Math.max(10, s2); x = Math.max(x, s3 + 1); if (x % s3 === 0) x++; a.push([x, s3]); }
    }
    d.items = a;
    if (d.modus === "zeichen") d.anw = "Setze <, > oder = ein."; else if (d.modus === "ordnen") d.anw = "Ordne die Zahlen. Beginne mit der " + (d.richtung === "ab" ? "größten" : "kleinsten") + " Zahl."; else if (d.modus === "nachbar") d.anw = "Schreibe den Vorgänger und den Nachfolger auf."; else if (d.modus === "nachbarzehner") d.anw = "Schreibe die Nachbarzahlen auf."; else d.anw = "Runde.";
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, bh = K(c) * 1.2 + 2.5, items = d.items || [], mx = +d.bis || 100, W = bw(mx);
    const dpt = (n) => fmt(n);
    if (d.modus === "zeichen") return zellen(c, items, 2 * W + 18, ([a, b]) => ({ svg: txt(0, bh / 2 + K(c) * .35, dpt(a), o) + kasten(txtBreite(dpt(a), o) + 3, 0, 9, bh, a < b ? "<" : a > b ? ">" : "=", c) + txt(txtBreite(dpt(a), o) + 15, bh / 2 + K(c) * .35, dpt(b), o), h: bh }), 6, 3);
    if (d.modus === "ordnen") return zellen(c, items, 5 * W + 4 * 5 + 6, (arr) => {
      const srt = [...arr].sort((a, b) => d.richtung === "ab" ? b - a : a - b); let svg = "", x = 0; arr.forEach(v => { svg += S.rect(x, 0, W, bh, { fill: "#eef1f4", d: .3, rx: 1 }) + txt(x + W / 2, bh / 2 + K(c) * .35, dpt(v), { ...o, anchor: "mitte" }); x += W + 5; });
      x = 0; srt.forEach((v, i) => { svg += kasten(x, bh + 3, W, bh, dpt(v), c, { max: c.size }); if (i < 4) svg += txt(x + W + 2.5, bh + 3 + bh / 2 + K(c) * .33, d.richtung === "ab" ? ">" : "<", { ...o, anchor: "mitte", b: true }); x += W + 5; }); return { svg, h: 2 * bh + 3 };
    }, 6, 4);
    if (d.modus === "nachbar") return zellen(c, items, 3 * W + 16, ([x]) => ({ svg: kasten(0, 0, W, bh, dpt(x - 1), c) + txt(W + 2 + txtBreite(dpt(x), { ...o, b: true }) / 2, bh / 2 + K(c) * .35, dpt(x), { ...o, b: true, anchor: "mitte" }) + kasten(W + 4 + txtBreite(dpt(x), { ...o, b: true }), 0, W, bh, dpt(x + 1), c), h: bh }), 6, 3);
    if (d.modus === "nachbarzehner") return zellen(c, items, 3 * W + 16, ([x, st]) => { const u = Math.floor(x / st) * st, tw = txtBreite(dpt(x), { ...o, b: true }); return { svg: kasten(0, 0, W, bh, dpt(u), c) + txt(W + 2 + tw / 2, bh / 2 + K(c) * .35, dpt(x), { ...o, b: true, anchor: "mitte" }) + kasten(W + 4 + tw, 0, W, bh, dpt(u + st), c), h: bh }; }, 6, 3);
    return zellen(c, items, 2 * W + 24, ([x, st]) => { const tw = txtBreite(dpt(x), { ...o, b: true }); return { svg: txt(0, bh / 2 + K(c) * .35, dpt(x), { ...o, b: true }) + txt(tw + 2, bh / 2 + K(c) * .35, "≈", o) + kasten(tw + 9, 0, W, bh, dpt(rund(x, st)), c), h: bh }; }, 6, 3);
  },
});

/* =====================================================================
   Überschlag
   ===================================================================== */
baustein("ueberschlag", {
  name: "Überschlag", kat: "mathe", such: "überschlag überschlagen runden schätzen ergebnis kontrolle rechnen",
  ic: "M4 17c3-9 5-9 8 0s5 9 8 0M4 12h16",
  neu: () => ({ anw: "Überschlage erst, rechne dann genau.", op: "plus", modus: "rechnen", n: 4, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["rechnen", "Überschlagen und genau rechnen"], ["pruefen", "Passendes Ergebnis ankreuzen"]], gen: true }, { t: "wahl", k: "op", l: "Rechenart", o: [["plus", "Plus"], ["minus", "Minus"], ["mal", "Mal"]], gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigUe", l: "Aufgaben (je Zeile eine)", z: 4, beispiel: d => d.op === "mal" ? "38 · 6\n71 · 4\n49 · 8" : d.op === "minus" ? "812 − 389\n645 − 218\n930 − 471" : "387 + 412\n259 + 638\n471 + 326", platzhalter: "z. B. 387 + 412" }],
    modusK: "modus", hinweis: d => `Je Zeile eine Aufgabe mit ${d.op === "mal" ? "·" : d.op === "minus" ? "−" : "+"} (Rechenart oben wählen).`,
    apply(d) {
      const fehl = [], ok = [], zeichen = d.op === "mal" ? /[·x×*]/i : d.op === "minus" ? /[-−–]/ : /\+/;
      for (const z0 of AB.eLesen.eZeilen(d.eigUe)) { const t = z0.replace(/\s/g, ""), m = t.match(/^(\d+)(.)(\d+)$/); if (!m || !zeichen.test(m[2]) || (d.op === "minus" && +m[3] >= +m[1])) fehl.push(z0); else ok.push([+m[1], +m[3]]); }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  gen(d) {
    const n = d.n || 4, a = [];
    for (let i = 0; i < n * 6 && a.length < n; i++) {
      let x, y; if (d.op === "mal") { x = nz(21, 79); y = nz(3, 9); if (x % 10 === 0) continue; } else if (d.op === "plus") { x = nz(120, 790); y = nz(120, 990 - x); if (y < 100) continue; } else { x = nz(320, 990); y = nz(110, x - 110); }
      if (x % 100 === 0 || y % 100 === 0) continue; a.push([x, y]);
    }
    d.items = a;
    d.anw = d.modus === "pruefen" ? "Überschlage. Welches Ergebnis passt? Kreuze an." : "Überschlage erst, rechne dann genau.";
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, bh = K(c) * 1.2 + 2.5, op = d.op || "plus", sym = { plus: "+", minus: "−", mal: "·" }[op], f = (x, y) => op === "plus" ? x + y : op === "minus" ? x - y : x * y;
    const r = (x) => op === "mal" ? rund(x, 10) : rund(x, 100);
    return zellen(c, d.items || [], 78, ([x, y], i) => {
      const e = f(x, y), rx = r(x), ry = op === "mal" ? y : r(y), ue = f(rx, ry); let svg = txt(0, bh / 2 + K(c) * .35, `${fmt(x)} ${sym} ${y} `.replace(" ", " "), { ...o, b: true });
      if (d.modus === "pruefen") {
        const opt = mischen([e, e + (op === "mal" ? 100 : 200) * (i % 2 ? 1 : 1), op === "mal" ? e * 10 : Math.round(e / 10) || e + 1000]); const cw = 24; opt.forEach((v, q) => { svg += S.rect(q * (cw + 2), bh + 3, cw, bh, { d: .3, rx: 1 }) + txt(q * (cw + 2) + cw / 2, bh + 3 + bh / 2 + K(c) * .33, fmt(v), { ...o, anchor: "mitte", size: c.size * .9 }); if (c.loes && v === e) svg += S.rect(q * (cw + 2) - .4, bh + 2.6, cw + .8, bh + .8, { farbe: L, d: .8, rx: 1.2 }); }); return { svg, h: 2 * bh + 3 };
      }
      svg += reihe(["Überschlag:", { k: fmt(rx), w: bw(rx) }, sym, { k: ry, w: bw(ry) }, "≈", { k: fmt(ue), w: bw(ue) }], 0, bh + 2, bh, c, { size: c.size * .9 }).svg + reihe(["genau:", { k: fmt(e), w: bw(e) + 2 }], 0, 2 * bh + 4, bh, c, { size: c.size * .9 }).svg; return { svg, h: 3 * bh + 4 };
    }, 8, 6);
  },
});

/* =====================================================================
   Lagebeziehungen
   ===================================================================== */
const FORMEN2 = { Kreis: (x, y, s, f) => S.kreis(x, y, s * .4, { fill: f, d: .4 }), Quadrat: (x, y, s, f) => S.rect(x - s * .36, y - s * .36, s * .72, s * .72, { fill: f, d: .4 }), Dreieck: (x, y, s, f) => S.pfad(`M${r2(x)} ${r2(y - s * .42)}L${r2(x + s * .46)} ${r2(y + s * .36)}L${r2(x - s * .46)} ${r2(y + s * .36)}z`, { fill: f, d: .4 }), Stern: (x, y, s, f) => AB.stern(x, y, s * .44, f, FARBE.tinte) };
const FFARBE = { Kreis: "#f4a6a0", Quadrat: "#9ec5f0", Dreieck: "#ffd966", Stern: "#a7dfa9" }, FDAT = { Kreis: "dem Kreis", Quadrat: "dem Quadrat", Dreieck: "dem Dreieck", Stern: "dem Stern" }, FNOM = { Kreis: "der Kreis", Quadrat: "das Quadrat", Dreieck: "das Dreieck", Stern: "der Stern" };
baustein("lage", {
  name: "Lagebeziehungen", kat: "mathe", such: "lage links rechts oben unten über unter zwischen neben orientierung räumlich formen",
  ic: "M4 4h6v6H4zM14 14h6v6h-6zM14 5l3 3 3-3M7 14v6",
  neu: () => ({ anw: "Schau genau. Kreuze an.", modus: "ankreuzen", ordnung: "reihe", szene: [], fragen: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["ankreuzen", "Richtig oder falsch"], ["wo", "Was liegt wo?"]], gen: true }, { t: "wahl", k: "ordnung", l: "Anordnung", o: [["reihe", "nebeneinander"], ["spalte", "übereinander"]], gen: true, wenn: d => d.modus === "wo" }, { t: "wuerfel" }],
  gen(d) {
    const N = Object.keys(FORMEN2);
    if (d.modus === "wo") {
      const s = mischen(N).slice(0, 3); d.szene = s; const pos = d.ordnung === "spalte" ? ["oben", "in der Mitte", "unten"] : ["links", "in der Mitte", "rechts"]; const q = [];
      q.push([`Was liegt zwischen ${FDAT[s[0]]} und ${FDAT[s[2]]}?`, s[1]]); q.push([d.ordnung === "spalte" ? `Was liegt ganz oben?` : `Was liegt ganz links?`, s[0]]); q.push([d.ordnung === "spalte" ? `Was liegt unter ${FDAT[s[1]]}?` : `Was liegt rechts neben ${FDAT[s[1]]}?`, s[2]]);
      d.fragen = q; d.anw = "Schau genau. Schreibe auf."; return;
    }
    const sh = mischen(N), cells = [[0, 0], [1, 0], [0, 1], [1, 1]]; d.szene = sh.map((n, i) => [n, ...cells[i]]); const f = [];
    for (let i = 0; i < 4; i++) {
      const [A, B] = i % 2 ? [d.szene[0], d.szene[2]] : [d.szene[0], d.szene[1]], horizontal = i % 2 === 0, [P, Q] = (i < 2 ? [d.szene[0], horizontal ? d.szene[1] : d.szene[2]] : [d.szene[3], horizontal ? d.szene[2] : d.szene[1]]);
      const rel = horizontal ? (P[1] < Q[1] ? "links von" : "rechts von") : (P[2] < Q[2] ? "über" : "unter"), wahr = Math.random() < .5, flip = { "links von": "rechts von", "rechts von": "links von", "über": "unter", "unter": "über" };
      f.push([`${FNOM[P[0]][0].toUpperCase() + FNOM[P[0]].slice(1)} liegt ${wahr ? rel : flip[rel]} ${FDAT[Q[0]]}.`.replace(/^./, m => m), wahr ? 0 : 1]);
    }
    d.fragen = mischen(f); d.anw = "Schau genau. Stimmt der Satz? Kreuze an.";
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, s = d.szene || []; let svg = "", y = 0;
    if (d.modus === "wo") {
      const sp = d.ordnung === "spalte", cs = 22; const bw2 = sp ? cs + 4 : 3 * cs + 8, bh2 = sp ? 3 * cs + 8 : cs + 4; svg += S.rect(0, 0, bw2, bh2, { d: .35, rx: 2, fill: "#fafcff" });
      s.forEach((n, i) => svg += FORMEN2[n](sp ? bw2 / 2 : 4 + cs * (i + .5), sp ? 4 + cs * (i + .5) : bh2 / 2, cs * .85, FFARBE[n])); y = bh2 + 6;
      (d.fragen || []).forEach(([q, a], i) => { svg += txt(0, y + 5, `${i + 1}) ${q}`, o); const x0 = txtBreite(`${i + 1}) ${q}`, o) + 3; svg += S.linie(x0, y + 5.3, x0 + 34, y + 5.3, { farbe: FARBE.linie, d: .3 }); if (c.loes) svg += txt(x0 + 1.5, y + 4.2, a, { ...o, farbe: L }); y += 10; }); return { h: y - 3, svg, br: [] };
    }
    const cs = 22, bw2 = 2 * cs + 20, bh2 = 2 * cs + 8; svg += S.rect(0, 0, bw2, bh2, { d: .35, rx: 2, fill: "#fafcff" }); s.forEach(([n, cx, cy]) => svg += FORMEN2[n](10 + cs * (cx + .5) + cx * 0, 4 + cs * (cy + .5), cs * .85, FFARBE[n]));
    const tw = Math.max(40, c.w - bw2 - 8), wide = tw > 70; const T0 = AB.kreuzTabelle({ ...c, w: wide ? c.w - bw2 - 8 : c.w }, (d.fragen || []).map(f => [f[0], f[1]]), ["richtig", "falsch"], { zeile: 9 });
    if (wide) { svg += g(bw2 + 8, 0, T0.svg); y = Math.max(bh2, T0.h); } else { y = bh2 + 6; svg += g(0, y, T0.svg); y += T0.h; }
    return { h: y, svg, br: [] };
  },
});

/* =====================================================================
   Ornamente (Bandmuster auf Karopapier)
   ===================================================================== */
const MUSTER = { zickzack: ["Zickzack", [0, 1, 2, 1]], treppe: ["Treppe", [0, 0, 1, 1, 2, 2, 1, 1]], zacken: ["Spitze Zacken", [0, 2, 0, 2]], dach: ["Dächer", [0, 1, 1, 0, -1, -1]] };
baustein("ornament", {
  name: "Ornamente", kat: "mathe", such: "ornament bandornament muster fortsetzen karo symmetrie fehler finden zickzack geometrie",
  ic: "M3 16l4-8 4 8 4-8 4 8M3 20h18",
  neu: () => ({ anw: "Setze das Muster fort.", modus: "fortsetzen", muster: "mix", n: 3, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["fortsetzen", "Muster fortsetzen"], ["fehler", "Fehler finden"]], gen: true },
    { t: "wahl", k: "muster", l: "Muster", o: [["mix", "gemischt"], ...Object.entries(MUSTER).map(([k, v]) => [k, v[0]])], gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 6, gen: true }, { t: "wuerfel" }],
  gen(d) {
    const keys = Object.keys(MUSTER), n = d.n || 3, a = [], sel = d.muster && d.muster !== "mix" ? [d.muster] : mischen(keys);
    for (let i = 0; i < n; i++) { const k = sel[i % sel.length]; a.push([k, zufall(3, 18), zufall(0, 1) ? 1 : -1]); }
    d.items = a; d.anw = d.modus === "fehler" ? "Im Muster steckt ein Fehler. Kreise ihn ein." : "Setze das Muster fort.";
  },
  render(d, c) {
    const cs = 5, cols = Math.floor(c.w / cs), W = cols * cs; let svg = "", y = 0;
    (d.items || []).forEach(([k, e, dl], i) => {
      const pat = (MUSTER[k] || MUSTER.zickzack)[1], mn = Math.min(...pat), mxv = Math.max(...pat), rows = mxv - mn + 3, H = rows * cs;
      const val = x => pat[x % pat.length], py = v => (mxv - v + 1) * cs, ptz = x => `${r2(x * cs)} ${r2(py(val(x)))}`;
      let b = ""; for (let r = 0; r <= rows; r++) b += S.linie(0, r * cs, W, r * cs, { farbe: "#b9c9de", d: .18 }); for (let q = 0; q <= cols; q++) b += S.linie(q * cs, 0, q * cs, H, { farbe: "#b9c9de", d: .18 });
      let line = "";
      if (d.modus === "fehler") {
        const wrong = x => x === e ? Math.max(mn - 1, Math.min(mxv + 1, val(x) + dl)) : val(x), pts = []; for (let x = 0; x <= cols; x++) pts.push(`${r2(x * cs)} ${r2(py(wrong(x)))}`);
        line = S.pfad("M" + pts.join("L"), { farbe: T, d: .6, fill: "none" });
        if (c.loes) line += S.kreis(e * cs, py(wrong(e)), 4, { farbe: L, d: .8, fill: "none" });
      } else {
        const show = Math.min(cols, pat.length * 2), pts = []; for (let x = 0; x <= show; x++) pts.push(ptz(x));
        line = S.pfad("M" + pts.join("L"), { farbe: T, d: .6, fill: "none" });
        if (c.loes && show < cols) { const q = []; for (let x = show; x <= cols; x++) q.push(ptz(x)); line += S.pfad("M" + q.join("L"), { farbe: L, d: .6, fill: "none" }); }
      }
      svg += hit(i, 0, y, W, H) + g(0, y, b + line); y += H + 5;
    });
    return { h: Math.max(10, y - 5), svg, br: [] };
  },
});

/* =====================================================================
   Vergrößern und Verkleinern auf dem Gitter
   ===================================================================== */
/* Figuren auf Gitterpunkten (x nach rechts, y nach oben), alle Ecken auf Kästchenecken */
const FIG = {
  haus: ["Haus", [[0, 0], [4, 0], [4, 3], [2, 5], [0, 3]]],
  pfeil: ["Pfeil", [[0, 1], [3, 1], [3, 0], [5, 2], [3, 4], [3, 3], [0, 3]]],
  treppe: ["Treppe", [[0, 0], [4, 0], [4, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 4], [0, 4]]],
  fisch: ["Fisch", [[0, 1], [1, 0], [3, 0], [4, 1], [5, 0], [5, 3], [4, 2], [3, 3], [1, 3], [0, 2]]],
  kreuz: ["Kreuz", [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]]],
  boot: ["Segelboot", [[1, 0], [4, 0], [5, 1], [3, 1], [3, 4], [1, 1], [0, 1]]],
  baum: ["Tanne", [[2, 0], [4, 0], [4, 1], [6, 1], [4, 3], [5, 3], [3, 5], [1, 3], [2, 3], [0, 1], [2, 1]]],
  rakete: ["Rakete", [[0, 0], [1, 1], [1, 4], [2, 6], [3, 4], [3, 1], [4, 0]]],
  winkel: ["Winkel", [[0, 0], [3, 0], [3, 1], [1, 1], [1, 4], [0, 4]]],
  krone: ["Krone", [[0, 0], [6, 0], [6, 4], [5, 2], [4, 4], [3, 2], [2, 4], [1, 2], [0, 4]]],
};
// Faktor „n/m“: links steht die Figur m-fach, gezeichnet wird sie n-fach
const FAKTOR = [["2", "Doppelt so groß"], ["3", "Dreimal so groß"], ["1/2", "Halb so groß"], ["1/3", "Ein Drittel so groß"], ["1", "Genau abzeichnen"]];
const faktorVon = d => { const f = d.faktor || (d.modus === "halb" ? "1/2" : "2"); const [n, m = 1] = f.split("/").map(Number); return { f, n, m }; };
const FAKTOR_TXT = { "2": "doppelt so groß", "3": "dreimal so groß", "1/2": "halb so groß", "1/3": "ein Drittel so groß", "1": "genau ab" };
/* eigene Figur prüfen: geschlossen, mindestens drei Ecken, keine sich kreuzenden Seiten, Fläche > 0 */
function figurPruefen(p, zu) {
  if (!p || p.length < 3) return "Setze mindestens drei Eckpunkte.";
  if (!zu) return "Klicke zum Schließen wieder auf den ersten Punkt.";
  const n = p.length, kreuz = (a, b, c2, d2) => { const o = (p1, p2, p3) => Math.sign((p2[0] - p1[0]) * (p3[1] - p1[1]) - (p2[1] - p1[1]) * (p3[0] - p1[0])); return o(a, b, c2) * o(a, b, d2) < 0 && o(c2, d2, a) * o(c2, d2, b) < 0; };
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (kreuz(p[i], p[(i + 1) % n], p[j], p[(j + 1) % n])) return "Zwei Seiten kreuzen sich."; }
  let a = 0; for (let i = 0; i < n; i++) { const q = p[i], r = p[(i + 1) % n]; a += q[0] * r[1] - r[0] * q[1]; }
  if (Math.abs(a) < .5) return "Die Figur hat keine Fläche.";
  return "";
}
const EG = { w: 10, h: 8 };   // Zeichenfläche für eigene Figuren (Kästchen)
/* eigene Figuren: d.eigene = [{ p: [[x, y] …], zu }], d.eigIdx = gerade bearbeitete Figur.
   Ältere Blätter mit „Figur: Eigene Figur zeichnen“ (eigenFig/eigenZu) werden übernommen. */
function eigeneVon(d) {
  if (d.figur === "eigen") { d.eigeneAn = true; d.figur = "mix"; if (!d.eigene && d.eigenFig) d.eigene = [{ p: d.eigenFig, zu: !!d.eigenZu }]; delete d.eigenFig; delete d.eigenZu; }
  if (!Array.isArray(d.eigene) || !d.eigene.length) d.eigene = [{ p: [], zu: false }];
  d.eigIdx = Math.max(0, Math.min(d.eigene.length - 1, +d.eigIdx || 0));
  return d.eigene;
}
const eigeneFertig = d => eigeneVon(d).map((e, i) => [e, i]).filter(([e]) => e.zu && !figurPruefen(e.p, true)).map(([, i]) => i);
const KAESTCHEN = [["5", "5 mm (wie im Heft)"], ["4", "4 mm"], ["3", "3 mm"]];
baustein("vergroessern", {
  name: "Vergrößern und Verkleinern", kat: "mathe", such: "vergrößern verkleinern gitter maßstab abzeichnen figur doppelt halb dreimal drittel geometrie karo eigene figur",
  ic: "M4 4h8v8H4zM12 12h8v8h-8z",
  neu: () => ({ anw: "Zeichne die Figur doppelt so groß. Beginne am Punkt.", faktor: "2", figur: "mix", n: 2, start: true, items: [], anordnung: "auto", kaestchen: "5" }),
  f: [{ t: "wahl", k: "faktor", l: "Aufgabe", o: FAKTOR, gen: true },
    { t: "an", k: "eigeneAn", l: "Eigene Figuren", gen: true },
    { t: "wahl", k: "figur", l: "Figuren", o: [["mix", "Zufällig gemischt"], ["auswahl", "Selbst auswählen"]], gen: true, wenn: d => !d.eigeneAn },
    { t: "eigen", k: "figuren", l: "Welche Figuren?", wenn: d => !d.eigeneAn && d.figur === "auswahl", html: d => `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="figuren">${Object.entries(FIG).map(([k, v]) => `<button data-v="${k}" class="${(d.figuren || []).includes(k) ? "an" : ""}">${v[0]}</button>`).join("")}</div>` },
    { t: "eigen", k: "eigene", l: "Eigene Figuren", wenn: d => !!d.eigeneAn, html: d => {
      const alle = eigeneVon(d), ix = d.eigIdx, akt = alle[ix], p = akt.p || [], zu = !!akt.zu, cs = 22, W = EG.w * cs, H = EG.h * cs, fehler = figurPruefen(p, zu);
      const reiter = alle.map((e, i) => { const okE = e.zu && !figurPruefen(e.p, true); return `<button class="knopf ab-fig-reiter${i === ix ? " an" : ""}${okE ? "" : " offen"}" data-a="figWahl" data-i="${i}" title="${okE ? "fertig" : "noch nicht geschlossen"}">Figur ${i + 1}</button>`; }).join("");
      const pfad = p.length ? `<path d="M${p.map(q => `${q[0] * cs} ${q[1] * cs}`).join("L")}${zu ? "z" : ""}" fill="${zu && !fehler ? "rgba(45,108,223,.08)" : "none"}" stroke="#1d2733" stroke-width="2" stroke-linejoin="round"/>` : "";
      let pk = ""; for (let y = 0; y <= EG.h; y++) for (let x = 0; x <= EG.w; x++) { const i = p.findIndex(q => q[0] === x && q[1] === y); pk += `<button class="ab-fig-pkt${i === 0 ? " start" : i > 0 ? " an" : ""}" data-a="figPunkt" data-x="${x}" data-y="${y}" style="left:${x * cs}px;top:${y * cs}px" aria-label="Punkt ${x}|${y}"></button>`; }
      let gitter = ""; for (let x = 0; x <= EG.w; x++) gitter += `<line x1="${x * cs}" y1="0" x2="${x * cs}" y2="${H}"/>`; for (let y = 0; y <= EG.h; y++) gitter += `<line x1="0" y1="${y * cs}" x2="${W}" y2="${y * cs}"/>`;
      const ok = zu && !fehler;
      return `<div class="ab-fig-knoepfe ab-fig-reihe">${reiter}<button class="knopf" data-a="figPlus" title="Weitere Figur zeichnen">+ Figur</button></div>
        <div class="ab-fig-ed" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g stroke="#c8d3e0" stroke-width="1">${gitter}</g>${pfad}</svg>${pk}</div>
        <div class="ab-fig-status ${ok ? "ok" : ""}">${ok ? `Figur ${ix + 1} ist geschlossen und passt.` : esc(fehler)}</div>
        <div class="ab-fig-knoepfe"><button class="knopf" data-a="figZurueck" ${p.length ? "" : "disabled"}>Letzten Punkt weg</button><button class="knopf" data-a="figNeu" ${p.length ? "" : "disabled"}>Neu zeichnen</button>${alle.length > 1 ? `<button class="knopf" data-a="figWeg">Figur ${ix + 1} löschen</button>` : ""}</div>`;
    } },
    // jede Figur höchstens einmal: Maximum = Zahl der vorhandenen Figuren
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: Object.keys(FIG).length, fest: true, gen: true, wenn: d => !d.eigeneAn && d.figur !== "auswahl" },
    { t: "an", k: "start", l: "Startpunkt vorgeben", standard: true },
    { t: "wahl", k: "anordnung", l: "Nebeneinander", o: [["auto", "Wenn Platz ist"], ["paar", "Immer zwei nebeneinander"], ["einzeln", "Jede Aufgabe einzeln"]] },
    { t: "wahl", k: "kaestchen", l: "Kästchengröße", o: KAESTCHEN },
    { t: "wuerfel", wenn: d => !d.eigeneAn }],
  aktion: {
    figPunkt(d, ds) {
      const e = eigeneVon(d)[d.eigIdx], x = +ds.x, y = +ds.y, p = e.p = [...(e.p || [])];
      if (e.zu) { e.p = [[x, y]]; e.zu = false; return; }
      if (p.length >= 3 && p[0][0] === x && p[0][1] === y) { e.zu = true; return; }
      if (p.some(q => q[0] === x && q[1] === y)) return;
      p.push([x, y]);
    },
    figZurueck(d) { const e = eigeneVon(d)[d.eigIdx]; if (e.zu) e.zu = false; else e.p = (e.p || []).slice(0, -1); },
    figNeu(d) { const e = eigeneVon(d)[d.eigIdx]; e.p = []; e.zu = false; },
    figWahl(d, ds) { eigeneVon(d); d.eigIdx = Math.max(0, Math.min(d.eigene.length - 1, +ds.i || 0)); },
    figPlus(d) { const alle = eigeneVon(d); alle.push({ p: [], zu: false }); d.eigIdx = alle.length - 1; },
    figWeg(d) { const alle = eigeneVon(d); if (alle.length > 1) { alle.splice(d.eigIdx, 1); d.eigIdx = Math.max(0, d.eigIdx - 1); } },
  },
  gen(d) {
    if (d.figur === "eigen" || d.eigeneAn) eigeneVon(d);
    // ältere Blätter: eine einzelne gewählte Figur wird zur Auswahl mit dieser Figur
    if (FIG[d.figur]) { d.figuren = [d.figur]; d.figur = "auswahl"; }
    if (d.figur === "auswahl" && !(d.figuren || []).some(k => FIG[k])) d.figuren = ["haus"];
    if (d.eigeneAn) d.items = eigeneFertig(d).map(i => ["eigen:" + i]);
    else {
      const keys = Object.keys(FIG);
      if (d.figur === "auswahl") d.items = keys.filter(k => d.figuren.includes(k)).map(k => [k]);
      else { const n = Math.max(1, Math.min(keys.length, d.n || 2)); d.n = n; d.items = mischen(keys).slice(0, n).map(k => [k]); }
    }
    const { f } = faktorVon(d), st = d.start !== false ? " Beginne am Punkt." : "", mehr = d.items.length > 1;
    d.anw = f === "1" ? `Zeichne ${mehr ? "die Figuren" : "die Figur"} genau ab.` + st : `Zeichne ${mehr ? "die Figuren" : "die Figur"} ${FAKTOR_TXT[f]}.` + st;
  },
  warnung(d) { if (!d.eigeneAn) return null; const alle = eigeneVon(d), off = alle.map((e, i) => figurPruefen(e.p, e.zu) ? i + 1 : 0).filter(Boolean); return off.length ? (alle.length === 1 ? figurPruefen(alle[0].p, alle[0].zu) : `Figur ${off.join(", ")} ist noch nicht fertig.`) : null; },
  render(d, c) {
    // Karopapier wie im Heft (5-mm-Kästchen): links die Figur, rechts Platz zum Zeichnen – bewusst großzügiger als nötig,
    // damit der Platz die Lösung nicht verrät. Der erste Eckpunkt ist auf Wunsch als Startpunkt vorgegeben.
    const { n: sR, m: sL } = faktorVon(d); let cs = +d.kaestchen || 5;
    const figVon = k => {
      if (String(k).startsWith("eigen")) {
        const e = d.eigene?.[+String(k).split(":")[1] || 0] || { p: d.eigenFig, zu: d.eigenZu }, p = e.p || []; if (!e.zu || figurPruefen(p, true)) return null;
        const my0 = Math.max(...p.map(q => q[1])); return p.map(q => [q[0], my0 - q[1]]);
      }
      return (FIG[k] || FIG.haus)[1];
    };
    const teile = (d.items || []).map(([k]) => {
      const roh = figVon(k); if (!roh) return null;
      const x0 = Math.min(...roh.map(q => q[0])), y0 = Math.min(...roh.map(q => q[1])), pts = roh.map(q => [q[0] - x0, q[1] - y0]);
      const mx = Math.max(...pts.map(q => q[0])), my = Math.max(...pts.map(q => q[1]));
      // Höhe: so hoch wie die größere Figur (Vorlage oder gezeichnete), darüber 2 Kästchenreihen Luft, darunter 1
      const platzR = mx * sR + Math.max(3, Math.ceil(mx * sR * .5)), hoch = Math.max(my * sL, my * sR);
      return { pts, mx, my, rows: Math.ceil(hoch) + 3, cols: 1 + mx * sL + 3 + platzR + 1 };
    }).filter(Boolean);
    if (!teile.length) return { h: 12, svg: txt(0, 7, "Zeichne rechts eine geschlossene Figur.", { fam: c.fam, size: c.size * .8, farbe: G }), br: [] };
    // „Immer zwei nebeneinander“: passen zwei Aufgaben nicht auf eine Breite, werden die Kästchen kleiner (in 0,5-mm-Schritten, mindestens 2,5 mm)
    const anord = d.anordnung || "auto";
    // Für eine Trennlinie genau in der Mitte braucht jede Hälfte Platz für die breitere der beiden Aufgaben
    if (anord === "paar") for (let i = 0; i + 1 < teile.length; i += 2) { const bed = 2 * Math.max(teile[i].cols, teile[i + 1].cols) + 1; cs = Math.min(cs, Math.max(2.5, Math.floor(c.w / bed * 2) / 2)); }
    // Karopapier über die ganze Blattbreite; passen mehrere Aufgaben nebeneinander, teilen sie sich ein Karofeld
    // (durch eine kräftigere Linie getrennt). Teilaufgaben a), b) … stehen oben links im jeweiligen Bereich.
    const maxCols = Math.floor((c.w + .01) / cs), mitBu = d.teile && teile.length > 1, mitTeil = mitBu || (AB.teilSymAn(d) && teile.length > 1), art = d.teileArt || "teil";
    teile.forEach(t => { t.cols = Math.min(t.cols, maxCols); });
    const streifen = []; let belegt = 0;
    teile.forEach((t, i) => {
      const voll = !streifen.length || belegt + 1 + t.cols > maxCols || anord === "einzeln" || (anord === "paar" && streifen[streifen.length - 1].length >= 2);
      if (voll) { streifen.push([]); belegt = 0; } else belegt += 1; streifen[streifen.length - 1].push(i); t.x0 = belegt; belegt += t.cols;
    });
    // Zwei Aufgaben in einem Karofeld: wenn beide in eine Hälfte passen, steht die Trennlinie genau in der Mitte
    const halb = Math.floor(maxCols / 2);
    streifen.forEach(r => { const x2 = Math.ceil(maxCols / 2); if (r.length === 2 && teile[r[0]].cols <= halb && teile[r[1]].cols <= maxCols - x2) {
      const b2 = teile[r[1]]; b2.x0 = x2; b2.trenn = maxCols / 2; b2.cols = maxCols - x2; teile[r[0]].cols = halb; } });
    const zeichne = (t, rows) => {
      const { pts, mx } = t, xR = t.x0 + 1 + mx * sL + 3;
      const pt = (p, s, x0) => [(x0 + p[0] * s) * cs, (rows - 1 - p[1] * s) * cs];
      const poly = (s, x0, col) => S.pfad("M" + pts.map(p => pt(p, s, x0).map(r2).join(" ")).join("L") + "z", { farbe: col, d: .6, fill: "none" });
      let b = poly(sL, t.x0 + 1, T);
      const st = pt(pts[0], sR, xR);
      if (d.start !== false) b += S.kreis(st[0], st[1], .8, { fill: T, farbe: T });
      if (c.loes) b += poly(sR, xR, L);
      return b;
    };
    let svg = "", y = 0, nr = 0;
    streifen.forEach((r, ri) => {
      const rows = Math.max(...r.map(i => teile[i].rows)), H = rows * cs;   // a), b) stehen in der freien Reihe oben
      let b = S.karo(0, 0, maxCols * cs, H, cs, { farbe: "#b9c9de", d: .18 });
      r.forEach((i, k) => {
        const t = teile[i];
        if (k > 0) { const lx = (t.trenn ?? t.x0 - .5) * cs; b += S.linie(lx, 0, lx, H, { farbe: "#7f93ab", d: .35 }); }
        b += zeichne(t, rows);
        const ti = art === "reihe" ? ri : nr;
        if (art !== "reihe" || k === 0) {
          const bw = mitBu ? AB.txtBreite(AB.teilName(ti), { fam: AB.bs(), size: 11, b: true }) + .8 : 0, sx = t.x0 * cs + 1 + bw, sy = cs * .8 - 4.1;
          // Buchstabe auf weißem Grund, damit er sich vom Karo abhebt
          if (mitBu) b += S.rect(t.x0 * cs + .5, .3, bw + 1, Math.max(cs * .8 + 1, 4.6), { fill: "#fff", farbe: "none" }) + txt(t.x0 * cs + 1, Math.max(cs * .8, 3.9), AB.teilName(ti), { fam: AB.bs(), size: 11, b: true, ohneTx: true });
          if (d.teilSym?.[ti]) b += AB.symbol(d.teilSym[ti], sx, sy, 4.4);
          svg += `<desc data-tslot="${ti}" data-x="${(sx).toFixed(2)}" data-y="${(y + sy).toFixed(2)}"></desc>`;
        }
        nr++;
        svg += hit(i, t.x0 * cs, y, t.cols * cs, H);
      });
      svg += g(0, y, b); y += H + (ri < streifen.length - 1 ? 5 : 0);
    });
    if (mitTeil) svg += `<desc data-teile-r="${streifen.length}" data-teile-s="1"></desc>`;
    return { h: Math.max(10, y), svg, br: [] };
  },
});

/* =====================================================================
   Ablesen (Thermometer, Messbecher, Zeigerwaage)
   ===================================================================== */
const GER = { thermo: ["Thermometer", "°C"], becher: ["Messbecher", "ml"], waage: ["Zeigerwaage", "g"] };
baustein("ablesen", {
  name: "Ablesen und Einzeichnen", kat: "mathe", such: "ablesen thermometer messbecher waage temperatur milliliter gramm skala einzeichnen größen",
  ic: "M10 4a2 2 0 014 0v9.5a4 4 0 11-4 0zM12 8v7",
  neu: () => ({ anw: "Lies ab.", geraet: "thermo", modus: "ablesen", n: 4, items: [] }),
  f: [{ t: "wahl", k: "geraet", l: "Messgerät", o: Object.entries(GER).map(([k, v]) => [k, v[0]]), gen: true }, { t: "wahl", k: "modus", l: "Aufgabe", o: [["ablesen", "Ablesen"], ["einzeichnen", "Einzeichnen"]], gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true }, { t: "wuerfel" }],
  eigen: {
    titel: "Eigene Werte", modusK: "modus", ohne: ["n"],
    felder: [{ k: "eigAbl", l: "Werte", z: 3, beispiel: d => ({ thermo: "−5, 12, 21, 3", becher: "150, 400, 250", waage: "300, 750, 450" })[d.geraet || "thermo"], platzhalter: "z. B. 12, 25, −3" }],
    hinweis: d => ({ thermo: "−10 bis 30 °C", becher: "50 bis 500 ml, in 25er-Schritten", waage: "50 bis 950 g, in 25er-Schritten" })[d.geraet || "thermo"],
    apply(d) {
      const fehl = [], ok = [], ge = d.geraet || "thermo";
      for (const t of AB.eLesen.eZahlen(d.eigAbl)) {
        const m = t.replace(/\s/g, "").replace(/[−–]/g, "-").replace(/(°C|ml|g)$/i, "").match(/^-?\d+$/); const v = m ? +m[0] : null;
        const gut = v != null && (ge === "thermo" ? v >= -10 && v <= 30 : ge === "becher" ? v >= 50 && v <= 500 && v % 25 === 0 : v >= 50 && v <= 950 && v % 25 === 0);
        if (gut) ok.push(v); else fehl.push(t);
      }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  gen(d) {
    const n = d.n || 4, a = new Set(); let guard = 0;
    while (a.size < n && guard++ < 200) a.add(d.geraet === "thermo" ? zufall(-8, 28) : d.geraet === "becher" ? zufall(1, 9) * 50 : zufall(1, 19) * 50);
    d.items = [...a]; d.anw = d.modus === "ablesen" ? "Lies ab. Schreibe die Zahl mit Einheit auf." : "Zeichne den Wert ein.";
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, ge = d.geraet || "thermo", unit = GER[ge][1], ab = d.modus !== "einzeichnen", bh = K(c) * 1.2 + 2.5;
    return zellen(c, d.items || [], 42, (v, i) => {
      let svg = "", H = 54; const col = ge === "thermo" ? "#e0453a" : "#4aa3df", draw = ab || c.loes, fc = ab ? col : L;
      if (ge === "thermo") {
        const lo = -10, hi = 30, y0 = 50, y1 = 4, yy = t => y0 - (t - lo) / (hi - lo) * (y0 - y1), x0 = 14;
        svg += S.rect(x0 - 2.5, y1 - 2, 5, y0 - y1 + 4, { d: .4, rx: 2.5, fill: "#fff" }); if (draw) svg += S.rect(x0 - 1, yy(v), 2, y0 + 1 - yy(v), { fill: fc, d: 0 });
        for (let t = lo; t <= hi; t++) { const l = t % 10 === 0 ? 4 : t % 5 === 0 ? 3 : 1.8; svg += S.linie(x0 + 3, yy(t), x0 + 3 + l, yy(t), { farbe: T, d: t % 5 === 0 ? .35 : .2 }); if (t % 10 === 0) svg += txt(x0 + 8.5, yy(t) + 1.2, String(t), { ...o, size: c.size * .6 }); }
        svg += S.kreis(x0, y0 + 3, 3.2, { d: .4, fill: draw ? fc : "#fff" }); H = 58;
      } else if (ge === "becher") {
        const x0 = 4, w = 18, yb = 52, yt = 4, yy = t => yb - t / 500 * (yb - yt);
        svg += S.rect(x0, yt - 2, w, yb - yt + 2, { d: .4, rx: 1.5, fill: "#fff" }); if (draw) svg += S.rect(x0 + .4, yy(v), w - .8, yb - yy(v) - .4, { fill: ab ? "#bfe0f5" : "none", farbe: ab ? "#bfe0f5" : L, d: ab ? 0 : .5 });
        for (let t = 50; t <= 500; t += 50) { const l = t % 100 === 0 ? 6 : 3.5; svg += S.linie(x0 + w - l, yy(t), x0 + w, yy(t), { farbe: T, d: .3 }); if (t % 100 === 0) svg += txt(x0 + w + 1.5, yy(t) + 1.2, String(t), { ...o, size: c.size * .6 }); }
        svg += txt(x0 + 1, yt + 2, "ml", { ...o, size: c.size * .55 }); H = 56;
        if (!ab && c.loes) svg += S.linie(x0, yy(v), x0 + w, yy(v), { farbe: L, d: .8 });
      } else {
        const cx = 20, cy = 24, R = 19; svg += S.kreis(cx, cy, R, { d: .45, fill: "#fff" });
        const ang = t => t / 1000 * 2 * Math.PI, pt = (t, r) => [cx + r * Math.sin(ang(t)), cy - r * Math.cos(ang(t))];
        for (let t = 0; t < 1000; t += 50) { const a1 = pt(t, R - (t % 250 === 0 ? 4 : 2.2)), a2 = pt(t, R - .6); svg += S.linie(a1[0], a1[1], a2[0], a2[1], { farbe: T, d: t % 250 === 0 ? .4 : .22 }); }
        if (draw) { const q = pt(v, R - 3); svg += S.linie(cx, cy, q[0], q[1], { farbe: ab ? "#c0392b" : L, d: .6 }); }
        /* Zahlen über dem Zeiger, mit weißem Grund: bleiben lesbar */
        for (let t = 0; t < 1000; t += 250) { const q = pt(t, R - 7), zs = c.size * .55, zw = txtBreite(String(t), { ...o, size: zs }) + .8; svg += S.rect(q[0] - zw / 2, q[1] + 1.1 - zs * PT * .85, zw, zs * PT * 1.05, { fill: "#fff", farbe: "none" }) + txt(q[0], q[1] + 1.1, String(t), { ...o, size: zs, anchor: "mitte" }); }
        svg += txt(cx, cy + 9, "g", { ...o, size: c.size * .6, anchor: "mitte", farbe: G }); svg += S.kreis(cx, cy, 1.2, { fill: T, d: 0 });
        H = 46;
      }
      svg += ab ? kasten(2, H + 1, 20, bh, v, c, { max: c.size }) + txt(24, H + 1 + bh / 2 + K(c) * .33, unit, o) : txt(2, H + 1 + bh / 2 + K(c) * .33, `${v} ${unit}`, { ...o, b: true });
      return { svg, h: H + bh + 1 };
    }, 6, 6);
  },
});

/* =====================================================================
   Kalender
   ===================================================================== */
const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], WT = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const tage = (j, m) => new Date(j, m, 0).getDate(), wtag = (j, m, t) => (new Date(j, m - 1, t).getDay() + 6) % 7;
baustein("kalender", {
  name: "Kalender", kat: "mathe", such: "kalender monat wochentag zeitspannen tage datum jahr woche zeit",
  ic: "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4",
  neu: () => ({ anw: "Schau in den Kalender und antworte.", monat: new Date().getMonth() + 1, jahr: new Date().getFullYear(), modus: "fragen", fragen: [] }),
  f: [{ t: "wahl", k: "monat", l: "Monat", o: MON.map((m, i) => [i + 1, m]), gen: true }, { t: "zahl", k: "jahr", l: "Jahr", min: 1900, max: 2100, gen: true }, { t: "wahl", k: "modus", l: "Aufgabe", o: [["fragen", "Wochentage und Tage"], ["zeitspannen", "Zeitspannen"]], gen: true }, { t: "wuerfel" }],
  gen(d) {
    const m = +d.monat || 1, j = +d.jahr || 2026, nt = tage(j, m), q = [], rnd = (a, b) => zufall(a, b);
    if (d.modus === "zeitspannen") {
      const a = rnd(2, 10), b = rnd(a + 5, nt - 2), e = rnd(3, 8), z = rnd(2, nt - 12);
      q.push([`Der ${b}. ${MON[m - 1]} ist`, String(b - a), `Tage nach dem ${a}.`]); q.push([`Der ${z}. ist ein ${WT[wtag(j, m, z)]}. Der ${z + 7}. ist ein`, WT[wtag(j, m, z + 7)], ""]);
      q.push([`${e} Wochen sind`, String(e * 7), "Tage"]); q.push([`10 Tage nach dem ${z}. ${MON[m - 1]} ist der`, (z + 10) + ".", MON[m - 1]]);
    } else {
      const t1 = rnd(8, 27), cnt = WT.map((_, w) => { let k = 0; for (let t = 1; t <= nt; t++) if (wtag(j, m, t) === w) k++; return k; }), w = rnd(0, 4);
      q.push(["Der 1. ist ein", WT[wtag(j, m, 1)], ""]); q.push([`Welcher Wochentag ist der ${t1}.?`, WT[wtag(j, m, t1)], ""]); q.push(["Wie viele Tage hat der Monat?", String(nt), "Tage"]); q.push([`Wie oft gibt es einen ${WT[w]}?`, String(cnt[w]), "mal"]);
    }
    d.fragen = q;
  },
  render(d, c) {
    /* ältere Blätter: „Vom 3. bis zum 9. sind es … Tage“ ließ 6 und 7 zu */
    d.fragen = d.fragen?.map(f => { const m0 = /^Vom (\d+)\. bis zum (\d+)\. (\S+) sind es$/.exec(f[0]); return m0 ? [`Der ${m0[2]}. ${m0[3]} ist`, f[1], `Tage nach dem ${m0[1]}.`] : f; });
    const o = { fam: c.fam, size: c.size }, m = +d.monat || 1, j = +d.jahr || 2026, nt = tage(j, m), off = wtag(j, m, 1), cw = 13, ch = 8.5, rows = Math.ceil((off + nt) / 7);
    let svg = txt(0, 5, `${MON[m - 1]} ${j}`, { ...o, b: true, farbe: "#2d6cdf" }), y0 = 9;
    ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].forEach((t, i) => svg += S.rect(i * cw, y0, cw, ch, { fill: "#e6eef9", d: .3 }) + txt(i * cw + cw / 2, y0 + ch / 2 + K(c) * .3, t, { ...o, size: c.size * .8, anchor: "mitte", b: true }));
    for (let t = 1; t <= nt; t++) { const p = off + t - 1, x = (p % 7) * cw, y = y0 + ch + Math.floor(p / 7) * ch; svg += S.rect(x, y, cw, ch, { d: .3, fill: p % 7 > 4 ? "#f6f1e7" : "#fff" }) + txt(x + cw / 2, y + ch / 2 + K(c) * .33, String(t), { ...o, size: c.size * .9, anchor: "mitte" }); }
    let y = y0 + ch * (rows + 1) + 8; const bh = K(c) * 1.2 + 2.5;
    (d.fragen || []).forEach(([q, a, u], i) => { const tw = txtBreite(q, o), bwid = Math.max(14, txtBreite(a, o) + 6); svg += txt(0, y + bh / 2 + K(c) * .33, q, o) + kasten(tw + 3, y, bwid, bh, a, c, { max: c.size }) + (u ? txt(tw + 6 + bwid, y + bh / 2 + K(c) * .33, u, o) : ""); y += bh + 3.5; });
    return { h: y - 3.5, svg, br: [] };
  },
});

/* =====================================================================
   Zuordnungen (Tabellen)
   ===================================================================== */
const ZUO = { aepfel: ["Äpfel", "Menge in kg", "Preis in €", 3], heft: ["Hefte", "Anzahl", "Preis in €", 2], karte: ["Eintrittskarten", "Anzahl", "Preis in €", 4], rad: ["Fahrrad", "Zeit in h", "Weg in km", 12], wasser: ["Wasserhahn", "Zeit in min", "Wasser in l", 8] };
baustein("zuordnung", {
  name: "Zuordnungen", kat: "mathe", such: "zuordnung proportional tabelle preis menge doppelt halb dreisatz funktional zusammenhang",
  ic: "M4 6h16M4 12h16M4 18h16M10 4v16",
  neu: () => ({ anw: "Ergänze die Tabellen.", kontext: "mix", sp: 2, items: [] }),
  f: [{ t: "wahl", k: "kontext", l: "Sachsituation", o: [["mix", "gemischt"], ...Object.entries(ZUO).map(([k, v]) => [k, v[0]])], gen: true }, { t: "zahl", k: "sp", l: "Anzahl Tabellen", min: 1, max: 5, gen: true }, { t: "wuerfel" }],
  gen(d) {
    const keys = Object.keys(ZUO), n = d.sp || 2, sel = d.kontext && d.kontext !== "mix" ? [d.kontext] : mischen(keys), a = [];
    for (let i = 0; i < n; i++) {
      const xs = [1, ...mischen([2, 3, 4, 5, 6, 10]).slice(0, 4).sort((p, q) => p - q)];
      /* je Spalte fehlt genau ein Wert, sonst wäre die Tabelle nicht lösbar; zweimal oben, zweimal unten */
      const oben = mischen([0, 0, 1, 1]), bl = xs.slice(1).map((_, q) => [oben[q], q + 1]);
      a.push([sel[i % sel.length], xs, bl.map(b => b.join(","))]);
    }
    d.items = a;
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size * .95 }, rh = K(c) * 1.2 + 3, lw = 36, cwid = 15; let svg = "", y = 0;
    (d.items || []).forEach(([k, xs, bl], i) => {
      const z = ZUO[k], bs = new Set(bl); let t = txt(0, 4.5, z[0], { ...o, b: true, farbe: "#2d6cdf" }), yy = 8;
      [[z[1], 0], [z[2], 1]].forEach(([lab, row]) => {
        t += S.rect(0, yy + row * rh, lw, rh, { fill: "#eef1f4", d: .3 }) + txt(2, yy + row * rh + rh / 2 + K(c) * .3, lab, { ...o, size: c.size * .8 });
        xs.forEach((x, q) => { const v = row ? z[3] * x : x, leer = bs.has(row + "," + q); t += S.rect(lw + q * cwid, yy + row * rh, cwid, rh, { d: .3 }) + (!leer || c.loes ? txt(lw + q * cwid + cwid / 2, yy + row * rh + rh / 2 + K(c) * .33, String(v), { ...o, anchor: "mitte", farbe: leer ? L : T }) : ""); });
      });
      svg += hit(i, 0, y, lw + xs.length * cwid, 8 + 2 * rh) + g(0, y, t); y += 8 + 2 * rh + 6;
    });
    return { h: Math.max(10, y - 6), svg, br: [] };
  },
});

/* =====================================================================
   Römische Zahlen
   ===================================================================== */
const toRom = n => { let r = ""; [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].forEach(([v, s]) => { while (n >= v) { r += s; n -= v; } }); return r; };
baustein("roemisch", {
  name: "Römische Zahlen", kat: "mathe", such: "römische zahlen römisch ziffern I V X L C D M umwandeln zahlsystem",
  ic: "M5 5v14M10 5l4 14M14 5l-4 14M19 5v14",
  neu: () => ({ anw: "Schreibe als römische Zahl.", modus: "zuRoemisch", bis: "20", n: 6, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["zuRoemisch", "In römische Zahlen"], ["zuArabisch", "In unsere Zahlen"], ["gemischt", "Gemischt"]], gen: true }, { t: "wahl", k: "bis", l: "Zahlenraum", o: [["20", "bis 20"], ["100", "bis 100"], ["1000", "bis 1 000"]], gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 16, gen: true }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigRom", l: "Zahlen", z: 3, beispiel: "4, 9, 14, 19, 40, 99", platzhalter: "z. B. 4, 9, 14" }],
    hinweis: "Zahlen von 1 bis 3999.",
    apply(d) { const fehl = [], ok = []; let i = 0; for (const t of AB.eLesen.eZahlen(d.eigRom)) { const v = AB.eLesen.eZahl(t); if (v == null || v < 1 || v > 3999) fehl.push(t); else ok.push([v, d.modus === "gemischt" ? i++ % 2 : d.modus === "zuArabisch" ? 1 : 0]); } if (ok.length) d.items = ok; return fehl; },
  },
  gen(d) {
    const mx = +d.bis || 20, n = d.n || 8, st = new Set(); let gd = 0; while (st.size < n && gd++ < 300) st.add(mx === 20 ? zufall(2, 20) : mx === 100 ? zufall(6, 99) : zufall(21, 999));
    d.items = [...st].map((v, i) => [v, d.modus === "gemischt" ? i % 2 : d.modus === "zuArabisch" ? 1 : 0]);
    d.anw = d.modus === "zuArabisch" ? "Schreibe als Zahl." : d.modus === "gemischt" ? "Schreibe die Zahl auf die andere Art." : "Schreibe als römische Zahl.";
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, bh = K(c) * 1.2 + 2.5, mx = +d.bis || 20, wR = Math.max(18, txtBreite(toRom(mx === 20 ? 18 : mx === 100 ? 88 : 888), o) + 6, ...(d.items || []).map(([v]) => txtBreite(toRom(v), o) + 6));
    return zellen(c, d.items || [], 24 + wR + 12, ([v, rev]) => {
      const a = String(v), r = toRom(v), wa = Math.max(14, txtBreite(a, o) + 6);
      const L1 = rev ? kasten(0, 0, wa, bh, a, c, { max: c.size }) : txt(0, bh / 2 + K(c) * .35, a, { ...o, b: true }), w1 = rev ? wa : txtBreite(a, { ...o, b: true });
      return { svg: L1 + txt(w1 + 3, bh / 2 + K(c) * .35, "=", o) + (rev ? txt(w1 + 10, bh / 2 + K(c) * .35, r, { ...o, b: true }) : kasten(w1 + 9, 0, wR, bh, r, c, { max: c.size })), h: bh };
    }, 6, 3);
  },
});
})();

/* Schwierigkeitsstufen für „Fassungen“ (leicht / mittel / knifflig) – Begründung in plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 5.
   Es ändert sich nur, was fachlich die Schwierigkeit ausmacht (Zahlenraum, Genauigkeit, Hilfen); die Aufgabenart bleibt meist gleich. */
Object.assign(AB.B.einmaleins, { stufen: { leicht: { modus: "tafel", reihen: ["2", "5", "10"], luecken: 30 }, mittel: { modus: "tafel", reihen: ["2", "3", "4", "5", "6", "7", "8", "9", "10"], luecken: 50 }, knifflig: { modus: "nachbar", reihen: ["3", "4", "6", "7", "8", "9"], n: 6 } } });
Object.assign(AB.B.zerlegen, { stufen: { leicht: { zahl: 6 }, mittel: { zahl: 8 }, knifflig: { zahl: 10 } } });
Object.assign(AB.B.messen, { stufen: { leicht: { genau: "cm" }, mittel: { genau: "halb" }, knifflig: { genau: "mm" } } });
Object.assign(AB.B.rechenwege, { stufen: { leicht: { op: "plus", bis: "100" }, mittel: { op: "minus", bis: "100" }, knifflig: { op: "minus", bis: "1000" } } });
Object.assign(AB.B.familie, { stufen: { leicht: { max: "10" }, mittel: { max: "20" }, knifflig: { max: "100" } } });
Object.assign(AB.B.vergleichen, { stufen: { leicht: { bis: "20" }, mittel: { bis: "100" }, knifflig: { bis: "1000" } } });
Object.assign(AB.B.ueberschlag, { stufen: { leicht: { op: "plus" }, mittel: { op: "minus" }, knifflig: { op: "mal" } } });
Object.assign(AB.B.ornament, { stufen: { leicht: { modus: "fortsetzen", muster: "zickzack" }, mittel: { modus: "fortsetzen", muster: "mix" }, knifflig: { modus: "fehler", muster: "mix" } } });
Object.assign(AB.B.vergroessern, { stufen: { leicht: { faktor: "1", start: true }, mittel: { faktor: "2", start: true }, knifflig: { faktor: "1/2", start: false } } });
Object.assign(AB.B.roemisch, { stufen: { leicht: { modus: "zuArabisch", bis: "20" }, mittel: { modus: "zuRoemisch", bis: "100" }, knifflig: { modus: "gemischt", bis: "1000" } } });
Object.assign(AB.B.kombinatorik, { stufen: { leicht: { k: 3, m: 2 }, mittel: { k: 4, m: 3 }, knifflig: { k: 5, m: 4 } } });
