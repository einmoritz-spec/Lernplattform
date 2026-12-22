/* Arbeitsblatt – Anfangsunterricht (Deutsch): Laute legen, Wo hörst du den Laut?, Zauberwörter.
   Laute legen nach dem Trainingsplan bei Forster & Martschinke, Hexe Susi Bd. 2, S. 49–51; Lautposition nach „Phonologische Bewusstheit“ (Berlin 2005), S. 20;
   Zauberwörter nach Küspert & Schneider, Hören, lauschen, lernen, S. 46. Zeichnungen: eigene; Bilder: Grundschrift-Bilderschrift; Zeichen: Lucide (ISC). */
(() => {
"use strict";
const { txt, S, FARBE, r2, baustein } = AB, L = FARBE.loes;
// Bilder der Grundschrift-Bilderschrift: [Zeichen, Wort, Laute als Schreibung]
const W = { maus:["m","Maus","M au s"], schaf:["S","Schaf","Sch a f"], fisch:["f","Fisch","F i sch"], fuss:["ß","Fuß","F u ß"], auto:["A","Auto","Au t o"], buch:["C","Buch","B u ch"],
  sonne:["s","Sonne","S o nn e"], nest:["n","Nest","N e s t"], dino:["d","Dino","D i n o"], tasse:["t","Tasse","T a ss e"], puppe:["p","Puppe","P u pp e"], eule:["E","Eule","Eu l e"],
  lampe:["l","Lampe","L a m p e"], wolke:["w","Wolke","W o l k e"], spinne:["P","Spinne","S p i nn e"], rakete:["r","Rakete","R a k e t e"], ball:["b","Ball","B a ll"], affe:["a","Affe","A ff e"], ohr:["o","Ohr","O r"] };
const bild = (ch, x, y, br) => { const g = br / .6; return `<text x="${r2(x)}" y="${r2(y + g * .45)}" font-family="GSB" font-size="${r2(g)}">${ch}</text>`; };
const G = "#222";
const pf = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d || .45}" stroke-linecap="round" stroke-linejoin="round"/>`;
const kr = (x, y, r, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d || .45}" ${o.strich ? `stroke-dasharray="${o.strich}"` : ""}/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${o.rx ?? 1.6}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d || .45}"/>`;

/* Zeichen aus Lucide (ISC-Lizenz): ear, snail, pointer, check */
const LU = {
  ohr: `<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>`,
  schnecke: `<path d="M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"/><circle cx="10" cy="13" r="8"/><path d="M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"/><path d="m18 3 1.1 2.2"/><path d="m22 3-1.1 2.2"/>`,
  zeiger: `<path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>`,
  haken: `<path d="M20 6 9 17l-5-5"/>`,
  stein: `<circle cx="4" cy="14" r="3.4" fill="#222"/><circle cx="12" cy="14" r="3.4" fill="#222"/><circle cx="20" cy="14" r="3.4" stroke-dasharray="2.4 2"/><path d="M20 2.5v5.5m-2.6-2.4L20 8.200l2.6-2.6"/>`,
};
const lu = (k, x, y, g, w = 1.6) => `<g transform="translate(${r2(x - g/2)} ${r2(y - g/2)}) scale(${r2(g/24*1000)/1000})" fill="none" stroke="#222" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${LU[k]}</g>`;
const WORTE = ["hinhören","langsam","legen","tippen","prüfen"];
function planA(c, y) {           // Variante A: fünf Bildzeichen in Kreisen, verbunden
  const bw = c.w / 5, halb = c.w < 120, R = halb ? 7 : 10.5, g = halb ? 8.6 : 12.5;
  let s = S.linie(bw/2, y + R + 1, c.w - bw/2, y + R + 1, { d:.35, farbe:"#bbb" });
  ["ohr","schnecke","stein","zeiger","haken"].forEach((k, i) => {
    const x = i * bw + bw/2, my = y + R + 1;
    s += kr(x, my, R, { fill:"#fff", d:.45 }) + lu(k, x, my, k === "haken" ? g * 1.05 : g, k === "haken" ? 2.4 : 1.6);
    s += kr(x - R * .78, my - R * .72, halb ? 2.1 : 2.6, { fill:"#222", d:.3 }) + txt(x - R * .78, my - R * .72 + (halb ? 1 : 1.25), String(i+1), { fam:c.fam, size: halb ? 8 : 10, anchor:"mitte", farbe:"#fff" });
    s += txt(x, y + 2*R + 6.5, WORTE[i], { fam:c.fam, size: halb ? 9 : 12, anchor:"mitte" });
  });
  return { svg: s, h: 2*R + 8 };
}

/* ---------- gemeinsam ---------- */
const auswahl = (k, l, liste, sp = 3) => ({ t: "eigen", k, l, wenn: d => d.stufe === "eigene", html: d => { const an = new Set(d[k] || []); return `<div class="ab-seg mehr raster" style="--sp:${sp}" data-mehrliste="${k}">${liste.map(([v, n]) => `<button data-v="${v}" class="${an.has(v) ? "an" : ""}">${n}</button>`).join("")}</div>`; } });
const setzeAnw = (d, alle, neu) => { if (!d.anw || alle.includes(d.anw)) d.anw = neu; };

/* =====================================================================
   1. Laute legen
   ===================================================================== */
const STUFEN = { leicht: ["maus","schaf","fisch","fuss","auto","buch"], mittel: ["sonne","nest","dino","tasse","puppe","eule"], schwer: ["lampe","wolke","spinne","rakete"] };
const LEGBAR = Object.values(STUFEN).flat();
const LL_ANW = { mit: "Sprich langsam. Lege für jeden Laut einen Stein. Schreibe dann die Buchstaben.", ohne: "Sprich langsam. Lege für jeden Laut einen Stein." };
const llAnw = d => setzeAnw(d, Object.values(LL_ANW), LL_ANW[d.schreiben === false ? "ohne" : "mit"]);
baustein("lautelegen", {
  name: "Laute legen", kat: "deutsch", such: "laute hören legen steine lautanalyse anlaut wörter lautstraße elkonin phonologische bewusstheit erstes schreiben",
  ic: "M3 8h5v5H3zM9.5 8h5v5h-5zM16 8h5v5h-5zM4 17h3M10.5 17h3M17 17h3",
  neu: () => ({ anw: LL_ANW.mit, sym: ["sprechen", "schreiben"], stufe: "leicht", items: ["maus","sonne","lampe"], plan: true, kaesten: "passend", schreiben: true }),
  anw: LL_ANW.mit,
  f: [
    { t: "wahl", k: "stufe", l: "Wörter", o: [["leicht","Leicht"],["mittel","Mittel"],["schwer","Schwer"],["eigene","Auswählen"]] },
    auswahl("items", "Bilder", LEGBAR.map(k => [k, W[k][1]])),
    { t: "an", k: "plan", l: "Leiste mit den fünf Schritten", standard: true },
    { t: "wahl", k: "kaesten", l: "Kästchen", o: [["passend","So viele wie Laute"],["sechs","Immer sechs"]], std: "passend" },
    { t: "an", k: "schreiben", l: "Linien für die Buchstaben", standard: true, gen: true },
  ],
  gen: llAnw,
  render(d, c) {
    const keys = d.stufe === "eigene" ? LEGBAR.filter(k => (d.items || []).includes(k)) : STUFEN[d.stufe] || STUFEN.leicht;
    const items = keys.map(k => W[k]), halb = c.w < 120, sechs = d.kaesten === "sechs";
    const max = Math.max(3, ...items.map(([, , l]) => sechs ? 6 : l.split(" ").length));
    const sp = halb || max > 4 ? 1 : 2, cw = c.w / sp;
    let y = 0, s = ""; const br = [];
    if (d.plan !== false) { const p = planA(c, 0); s += p.svg; y = p.h + 6; br.push(y - 3); }
    const bw = halb ? 22 : 30, bh = bw * .75, kb = Math.min(halb ? 9.4 : (max > 4 ? 13 : 11.5), (cw - bw - 4) / max - .6), schr = d.schreiben !== false;
    const zh = schr ? Math.max(bh + 8, kb + 16) : bh + 6;
    items.forEach(([ch, , laute], i) => {
      const x = (i % sp) * cw, yy = y + Math.floor(i / sp) * zh, ls = laute.split(" "), n = sechs ? 6 : ls.length;
      s += bild(ch, x, yy, bw);
      if (!i) s += `<rect data-bsp="" x="${r2(x)}" y="${r2(yy)}" width="${r2(cw - 1)}" height="${r2(zh - 1)}" fill="none"/>`;
      for (let j = 0; j < n; j++) {
        const kx = x + bw + 3 + j * (kb + .6), ky = schr ? yy + .4 : yy + (bh - kb) / 2;
        s += re(kx, ky, kb, kb, { rx: 1.4, d: .4 }) + kr(kx + kb/2, ky + kb/2, kb * .3, { farbe: "#aaa", d: .3, strich: "1 .9" });
        if (c.loes && ls[j]) s += kr(kx + kb/2, ky + kb/2, kb * .3, { fill: L, farbe: L });
        if (schr) { s += S.linie(kx + .8, yy + kb + 9.6, kx + kb - .8, yy + kb + 9.6, { d: .3 }); if (c.loes && ls[j]) s += txt(kx + kb/2, yy + kb + 8.4, ls[j], { fam: c.fam, size: c.size * (halb ? .9 : 1.05), farbe: L, anchor: "mitte" }); }
      }
    });
    for (let i = 0; i < Math.ceil(items.length / sp); i++) br.push(y + (i + 1) * zh - 2);
    return { h: y + Math.max(0, Math.ceil(items.length / sp) * zh - 4), svg: s, br };
  },
});

/* =====================================================================
   2. Wo hörst du den Laut? – Zug: Lok rechts (fährt nach rechts), linker Wagen = Anfang
   ===================================================================== */
const LAUT = { l: ["Ll","l","lampe",["lampe","eule","ball","wolke"],["maus","fisch"]], t: ["Tt","t","tasse",["tasse","auto","nest","rakete"],["maus","buch"]],
  f: ["Ff","f","fisch",["fisch","affe","schaf","fuss"],["maus","nest"]], o: ["Oo","o","ohr",["ohr","sonne","auto","dino"],["maus","lampe"]], a: ["Aa","a","affe",["affe","ball","tasse","lampe"],["sonne","nest"]] };
const LW_ANW = "Wo hörst du den Laut? Kreuze den Wagen an.";
function zug(x, y, wahl, loes, kb) {
  let s = "";                                    // drei Wagen, Lok rechts: der Zug fährt nach rechts, linker Wagen = Anfang
  for (let j = 0; j < 3; j++) {
    const wx = x + j * (kb + 2);
    if (j) s += pf(`M${wx-2} ${y+8} h2`);
    s += re(wx, y, kb, 9.5, { rx:1.6, d:.45 }) + kr(wx+3, y+11, 1.6, { fill:"#fff" }) + kr(wx+kb-3, y+11, 1.6, { fill:"#fff" });
    if (loes && wahl === j) s += pf(`M${wx+kb/2-3} ${y+1.8} l6 6 M${wx+kb/2+3} ${y+1.8} l-6 6`, { farbe:L, d:.8 });
  }
  const lx = x + 3 * (kb + 2);
  s += pf(`M${lx-2} ${y+8} h3.4`);
  let l = pf(`M0 9 l1.4 -1.6 M1.4 9 v-3.4 a1.8 1.8 0 0 1 1.8 -1.8 h4 M1.4 9 h9.6 M2.6 3.8 v-2.6 h-.8 v-1.2 h3.2 v1.2 h-.8 v2.6`) + re(6.8, .6, 4.2, 8.4, { rx:.6 }) + re(7.8, 1.8, 2.2, 2.6, { rx:.4, d:.3 });
  l += kr(3.8, 10.8, 1.8, { fill:"#fff" }) + kr(8.8, 10.6, 2, { fill:"#fff" });
  return s + `<g transform="translate(${r2(lx + 11)} ${r2(y)}) scale(-1 1)">${l}</g>`;
}
baustein("lautwo", {
  name: "Wo hörst du den Laut?", kat: "deutsch", such: "lautposition anlaut inlaut auslaut anfang mitte ende zug lokomotive laute hören phonologische bewusstheit",
  ic: "M3 9h4v6H3zM9 9h4v6H9zM15 6h3v3h3v6h-6zM4.5 18h1M10.5 18h1M17.5 18h1",
  neu: () => ({ anw: LW_ANW, sym: ["sprechen"], laut: "l", ohne: false }),
  anw: LW_ANW,
  f: [
    { t: "wahl", k: "laut", l: "Laut", o: Object.entries(LAUT).map(([k, v]) => [k, v[0]]), std: "l" },
    { t: "an", k: "ohne", l: "Auch Wörter ohne den Laut" },
  ],
  render(d, c) {
    const [gross, laut, kopf, woerter, fremd] = LAUT[d.laut] || LAUT.l, keys = [...woerter];
    if (d.ohne) keys.splice(1, 0, fremd[0]), keys.splice(4, 0, fremd[1]);
    const halb = c.w < 120, sp = halb ? 1 : 2, cw = c.w / sp;
    const bw = halb ? (d.ohne ? 19 : 24) : (d.ohne ? 21 : 27), kb = halb ? (d.ohne ? 9.5 : 12) : (d.ohne ? 9.4 : 11), zh = bw * .75 + 6;
    let s = re(.3, .3, 34, 18, { rx: 4, d: .7 }) + txt(17.3, 13.4, `${gross[0]} ${gross[1]}`, { fam: c.fam, size: 30, anchor: "mitte", ohneHilfe: true }) + bild(W[kopf][0], 39, .3, 22);
    const y = 26, br = [22];
    keys.forEach((k, i) => {
      const [ch, , laute] = W[k], x = (i % sp) * cw, yy = y + Math.floor(i / sp) * zh, ls = laute.toLowerCase().split(" ");
      const n = ls.findIndex(t => t === laut || t === laut + laut), pos = n < 0 ? -1 : n === 0 ? 0 : n === ls.length - 1 ? 2 : 1;
      if (!i) s += `<rect data-bsp="" x="${r2(x)}" y="${r2(yy)}" width="${r2(cw - 1)}" height="${r2(zh - 1)}" fill="none"/>`;
      s += bild(ch, x, yy, bw) + zug(x + bw + 2, yy + (bw * .75 - 13) / 2, pos, c.loes, kb);
      if (d.ohne) { const ox = x + bw + 2 + 13 + 3 * (kb + 2) - .5, oy = yy + (bw * .75 - 13) / 2 + 1; s += re(ox, oy, 8, 8, { rx: 4, d: .4 }) + pf(`M${ox+1.4} ${oy+6.6} l5.2 -5.2`, { d: .4 }); if (c.loes && pos < 0) s += kr(ox + 4, oy + 4, 2.6, { fill: L, farbe: L }); }
    });
    for (let i = 0; i < Math.ceil(keys.length / sp); i++) br.push(y + (i + 1) * zh - 3);
    return { h: y + Math.ceil(keys.length / sp) * zh - 3, svg: s, br };
  },
});

/* =====================================================================
   3. Zauberwörter: Laut tauschen, wegnehmen, dazusetzen
   ===================================================================== */
const Z = { tauschen: [["Haus","H","M","Maus"],["Hose","H","R","Rose"],["Tisch","T","F","Fisch"],["Hand","H","S","Sand"],["Nase","N","H","Hase"],["Buch","B","T","Tuch"]],
  weg: [["Reis","R","","Eis"],["Maus","M","","aus"],["Glocke","G","","Locke"],["Schwein","Sch","","Wein"],["Brot","B","","rot"]],
  dazu: [["und","","H","Hund"],["aus","","M","Maus"],["Ohr","","R","Rohr"],["Eis","","R","Reis"],["rot","","B","Brot"]] };
const gemischt = () => [Z.tauschen[0], Z.weg[0], Z.dazu[0], Z.tauschen[1], Z.weg[2], Z.dazu[3]];
/* Eigenes Wortpaar „Haus - Maus“: gleichen Anfang und gleiches Ende abziehen, der Rest ist der getauschte Teil */
function paar(a, b) {
  const x = a.toLowerCase(), y = b.toLowerCase(); let v = 0, e = 0;
  while (v < x.length && v < y.length && x[v] === y[v]) v++;
  while (e < x.length - v && e < y.length - v && x[x.length - 1 - e] === y[y.length - 1 - e]) e++;
  return [a, a.slice(v, a.length - e), b.slice(v, b.length - e), b];
}
const ZW_ANW = "Zaubere ein neues Wort. Schreibe es auf.";
function stab(x, y) { return pf(`M${x} ${y+6} l7 -7`, { d: 1.3 }) + pf(`M${x+8.6} ${y-4.4} v3 M${x+7.1} ${y-2.9} h3 M${x+11} ${y+.6} v2 M${x+10} ${y+1.6} h2 M${x+4} ${y-4} v2 M${x+3} ${y-3} h2`, { d: .35 }); }
baustein("zauberwort", {
  name: "Zauberwörter", kat: "deutsch", such: "zauberwörter laute tauschen wegnehmen dazusetzen anlaut neues wort minimalpaare lesen",
  ic: "M4 20L15 9M17 4v4M15 6h4M20 11v2M19 12h2M9 4v2M8 5h2",
  neu: () => ({ anw: ZW_ANW, sym: ["schreiben"], modus: "tauschen", eigen: "Haus - Maus\nHose - Rose\nReis - Eis\nund - Hund" }),
  anw: ZW_ANW,
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: [["tauschen","Tauschen"],["weg","Wegnehmen"],["dazu","Dazusetzen"],["gemischt","Gemischt"],["eigene","Eigene"]], std: "tauschen" },
    { t: "lang", k: "eigen", l: "Je Zeile: altes Wort - neues Wort", zeilen: 6, wenn: d => d.modus === "eigene" },
  ],
  render(d, c) {
    const items = d.modus === "gemischt" ? gemischt() : d.modus === "eigene"
      ? String(d.eigen || "").split("\n").map(z => z.split(/\s*(?:,|;|–|-|=|>|→)\s*/).map(t => t.trim()).filter(Boolean)).filter(q => q.length === 2).map(q => paar(q[0], q[1]))
      : Z[d.modus] || Z.tauschen;
    const halb = c.w < 120, zh = 19, wb = halb ? 24 : 42, fs = halb ? 16 : 21;
    let s = ""; const br = [];
    items.forEach(([alt, von, nach, neu], i) => {
      const y = i * zh + 5;
      s += re(.3, y, wb, 13.5, { rx: 3, d: .5 }) + txt(wb/2 + .3, y + 9.6, alt, { fam: c.fam, size: fs, anchor: "mitte", ohneHilfe: true });
      const sx = wb + (halb ? 3 : 8); s += stab(sx, y + 4.5);
      const kx = sx + (halb ? 14 : 16), kw = halb ? 18 : 30, mx = kx + kw / 2, ko = { fam: c.fam, size: halb ? 11 : 15, ohneHilfe: true };
      s += re(kx, y + 2, kw, 9.5, { rx: 4.7, d: .35, fill: "#f0f0f0", farbe: "#888" });
      if (von && nach) {   // Pfeil gezeichnet: die Schreibschriften haben das Zeichen nicht (PDF)
        const a2 = halb ? 1.8 : 2.8, ab = halb ? 1 : 1.8;
        s += txt(mx - a2 - ab, y + 8.9, von, { ...ko, anchor: "rechts" }) + pf(`M${r2(mx - a2)} ${r2(y + 6.9)} h${r2(2 * a2)} m-1.4 -1.4 l1.4 1.4 -1.4 1.4`, { d: .35 }) + txt(mx + a2 + ab, y + 8.9, nach, ko);
      } else s += txt(mx, y + 8.9, von ? `ohne ${von}` : `+ ${nach}`, { ...ko, anchor: "mitte" });
      const lx = kx + kw + (halb ? 2 : 10);
      s += S.linie(lx, y + 11.5, c.w - .5, y + 11.5, { d: .35 });
      if (c.loes) s += txt(lx + 1.5, y + 9.8, neu, { fam: c.fam, size: fs, farbe: L, ohneHilfe: true });
      br.push(y + 16);
    });
    return { h: Math.max(10, items.length * zh), svg: s, br };
  },
});
})();
