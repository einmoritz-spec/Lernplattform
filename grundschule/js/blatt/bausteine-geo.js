/* Arbeitsblatt – Geometrie und Größen: Würfelnetze, Ansichten, Wege im Gitter, Geobrett, Größen umwandeln */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, wahl, baustein, raster, zahl } = AB;
const L = FARBE.loes, FLAECHE = "#dbe7f7", LINIE = FARBE.linie;
function standards(d, anw, frage, key) {
  if (!d.anw || Object.values(anw).includes(d.anw)) d.anw = anw[key];
  if (frage && (!d.frageText || Object.values(frage).includes(d.frageText))) d.frageText = frage[key];
}
const haken = (x, y) => `<path d="M${r2(x + .6)} ${r2(y + 1.8)}l1.1 1.2 2-2.6" fill="none" stroke="${L}" stroke-width=".5"/>`;
const janein = (x, y, ok, c) => { const o = { fam: c.fam, size: c.size * .8 }; let s = ""; [["ja", true], ["nein", false]].forEach(([t, v], m) => { const xx = x + m * 15; s += S.rect(xx, y - 3.2, 3.6, 3.6, { d: .35, rx: .5 }) + txt(xx + 5, y, t, o); if (c.loes && v === ok) s += haken(xx, y - 3.2); }); return s; };

/* =====================================================================
   Würfelnetze – Faltprüfung durch Abrollen eines Würfels über das Netz
   ===================================================================== */
// Flächen: 0 unten, 1 oben, 2 Norden, 3 Süden, 4 Osten, 5 Westen (Gegenüber: 0–1, 2–3, 4–5)
const ROLL = { o: f => [f[4], f[5], f[2], f[3], f[1], f[0]], w: f => [f[5], f[4], f[2], f[3], f[0], f[1]], n: f => [f[2], f[3], f[1], f[0], f[4], f[5]], s: f => [f[3], f[2], f[0], f[1], f[4], f[5]] };
function falten(zellen) {
  const key = (x, y) => x + "," + y, set = new Set(zellen.map(([x, y]) => key(x, y))), lage = new Map();
  const [x0, y0] = zellen[0]; lage.set(key(x0, y0), [0, 1, 2, 3, 4, 5]); const st = [[x0, y0]];
  while (st.length) {
    const [x, y] = st.pop(), f = lage.get(key(x, y));
    for (const [dx, dy, r] of [[1, 0, "o"], [-1, 0, "w"], [0, -1, "n"], [0, 1, "s"]]) { const k = key(x + dx, y + dy); if (set.has(k) && !lage.has(k)) { lage.set(k, ROLL[r](f)); st.push([x + dx, y + dy]); } }
  }
  const unten = zellen.map(([x, y]) => lage.get(key(x, y))[0]);
  return { ok: new Set(unten).size === 6, unten };
}
const norm = zs => { const mx = Math.min(...zs.map(p => p[0])), my = Math.min(...zs.map(p => p[1])); return zs.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
function sechsling() {
  const zs = [[0, 0]], set = new Set(["0,0"]);
  while (zs.length < 6) { const [x, y] = wahl(zs), [dx, dy] = wahl([[1, 0], [-1, 0], [0, 1], [0, -1]]), k = (x + dx) + "," + (y + dy); if (!set.has(k)) { set.add(k); zs.push([x + dx, y + dy]); } }
  return norm(zs);
}
function netz(gueltig) {
  for (let t = 0; t < 4000; t++) {
    const zs = sechsling(), w = Math.max(...zs.map(p => p[0])) + 1, h = Math.max(...zs.map(p => p[1])) + 1;
    if (w > 4 || h > 4) continue;
    if (falten(zs).ok === gueltig) return zs;
  }
  return [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
}
const AUGEN = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.27, .27], [.5, .5], [.73, .73]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.27, .25], [.73, .25], [.27, .5], [.73, .5], [.27, .75], [.73, .75]] };
const augen = (x, y, k, n, farbe) => (AUGEN[n] || []).map(([a, b]) => S.kreis(x + a * k, y + b * k, k * .085, { fill: farbe, farbe: "none" })).join("");
const WN_ANW = { erkennen: "Ist es ein Würfelnetz? Kreuze an.", gegenueber: "Male die Fläche an, die beim Würfel gegenüber liegt.", augen: "Ergänze die Augen. Gegenüberliegende Augen ergeben zusammen 7." };
const WN_FRAGE = { erkennen: "Woran erkennst du, ob es ein Würfelnetz ist?", gegenueber: "Wie findest du die gegenüberliegende Fläche?", augen: "Wie hast du die Augenzahlen gefunden?" };
function wnGen(d) {
  const auf = d.aufbau || "erkennen"; standards(d, WN_ANW, WN_FRAGE, auf);
  d.items = Array.from({ length: d.n || 6 }, (_, i) => {
    const ok = auf !== "erkennen" || (i % 3 !== 2 ? Math.random() < .6 : false);
    const zs = netz(ok), f = falten(zs);
    if (auf === "gegenueber") { const a = z(0, 5), geg = f.unten.indexOf([1, 0, 3, 2, 5, 4][f.unten[a]]); return { zs, ok, mark: a, loes: [geg] }; }
    if (auf === "augen") {
      // Augenzahl je Fläche: 1–6, Gegenüber ergibt 7; drei Flächen ohne Gegenüber werden vorgegeben
      const paare = mischen([[0, 1], [2, 3], [4, 5]]), wert = {}; const zahlen = mischen([[1, 6], [2, 5], [3, 4]]);
      paare.forEach(([a, b], j) => { const [p, q] = Math.random() < .5 ? zahlen[j] : [...zahlen[j]].reverse(); wert[a] = p; wert[b] = q; });
      const aug = f.unten.map(u => wert[u]), sicht = []; const gesehen = new Set();
      mischen(f.unten.map((u, j) => [u, j])).forEach(([u, j]) => { const g = [1, 0, 3, 2, 5, 4][u]; if (!gesehen.has(g) && sicht.length < 3) { sicht.push(j); gesehen.add(u); } });
      return { zs, ok, aug, sicht };
    }
    return { zs, ok };
  });
  if (auf === "erkennen") {
    /* immer mindestens ein richtiges und ein falsches Netz */
    if (d.items.length > 1 && !d.items.some(x => x.ok)) d.items[0] = { zs: netz(true), ok: true };
    if (d.items.length > 1 && d.items.every(x => x.ok)) d.items[0] = { zs: netz(false), ok: false };
    d.items = mischen(d.items);
  }
}
baustein("wuerfelnetz", {
  name: "Würfelnetze", kat: "mathe", such: "würfelnetz netz würfel falten gegenüber augen raumvorstellung geometrie",
  ic: "M9 3h6v6H9zM3 9h6v6H3zM9 9h6v6H9zM15 9h6v6h-6zM9 15h6v6H9z",
  neu: () => ({ anw: WN_ANW.erkennen, aufbau: "erkennen", n: 6, frage: false, fz: 2 }),
  anw: WN_ANW.erkennen,
  f: [{ t: "wahl", k: "aufbau", l: "Aufgabe", o: [["erkennen", "Netz oder nicht?"], ["gegenueber", "Gegenüber finden"], ["augen", "Spielwürfel-Augen"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "wuerfel" }],
  gen: wnGen,
  render(d, c) {
    if (!d.items) wnGen(d);
    const k = 8, iw = 4 * k + 2, ih = 4 * k + (d.aufbau === "erkennen" ? 7 : 2), gap = 7;
    const R = raster(d.items.length, c.w, iw, gap);
    const zeilenH = R.zeilen ? Array.from({ length: R.zeilen }, (_, zi) => Math.max(...d.items.filter((_, i) => R.pos(i).z === zi).map(it => (Math.max(...it.zs.map(p => p[1])) + 1) * k)) + (d.aufbau === "erkennen" ? 8 : 2)) : [];
    let svg = ""; const br = []; let y = 0;
    for (let zi = 0; zi < R.zeilen; zi++) {
      d.items.forEach((it, i) => {
        const p = R.pos(i); if (p.z !== zi) return;
        const w = (Math.max(...it.zs.map(q => q[0])) + 1) * k, hN = (Math.max(...it.zs.map(q => q[1])) + 1) * k, ox = p.x + (R.zw - w) / 2;
        const yN = y + (zeilenH[zi] - (d.aufbau === "erkennen" ? 8 : 2)) - hN; // Netze einer Reihe stehen auf gemeinsamer Grundlinie
        it.zs.forEach(([x, yy], j) => {
          const fill = d.aufbau === "gegenueber" ? (j === it.mark ? "#f6c945" : c.loes && it.loes.includes(j) ? "#f7c0bd" : "#fff") : "#fff";
          svg += S.rect(ox + x * k, yN + yy * k, k, k, { d: .4, fill });
          if (d.aufbau === "augen" && (it.sicht.includes(j) || c.loes)) svg += augen(ox + x * k, yN + yy * k, k, it.aug[j], it.sicht.includes(j) ? FARBE.tinte : L);
        });
        if (d.aufbau === "erkennen") svg += janein(p.x + (R.zw - 33) / 2, y + zeilenH[zi] - 2, it.ok, c);
      });
      y += zeilenH[zi] + gap; br.push(y - gap);
    }
    void ih;
    return { h: Math.max(0, y - gap), svg, br };
  },
});

/* =====================================================================
   Ansichten von Würfelgebäuden: von vorne, von rechts, von oben
   ===================================================================== */
const AN_ANW = "Wie sieht das Würfelgebäude von vorne, von rechts und von oben aus?\nMale die Kästchen an.";
const AN_ANW_ALT = "Wie sieht das Würfelgebäude von vorne, von rechts und von oben aus? Male die Kästchen an.";
function ansichtGen(d) { if (d.eigen && Array.isArray(d.items) && d.items.length) { d.n = d.items.length; return; } delete d.eigen; d.items = Array.from({ length: d.n || 2 }, () => AB.wuerfelGen({ feld: d.feld || "3", stufe: d.stufe || "mittel" })); }
const AN_EIG = AB.wgEigen("items");
baustein("ansichten", {
  name: "Ansichten", kat: "mathe", such: "ansicht vorne oben rechts seitenansicht draufsicht würfelgebäude raumvorstellung geometrie",
  ic: "M4 14l4-3 4 3-4 3zM4 14v5l4 3v-5M12 14v5l-4 3M15 4h5v5h-5zM15 11h5v5h-5z",
  neu: () => ({ anw: AN_ANW, feld: "3", stufe: "mittel", n: 2, frage: false, fz: 2 }),
  anw: AN_ANW,
  f: [AN_EIG.feld, { t: "wahl", k: "feld", l: "Grundfläche", o: [["2", "2 × 2"], ["3", "3 × 3"], ["4", "4 × 4"]], gen: true, wenn: d => !d.eigen },
    { t: "wahl", k: "stufe", l: "Schwierigkeit", o: [["leicht", "Leicht"], ["mittel", "Mittel"], ["knifflig", "Knifflig"]], gen: true, wenn: d => !d.eigen },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 4, gen: true, wenn: d => !d.eigen }, { t: "wuerfel" }],
  aktion: AN_EIG.aktion,
  gen: ansichtGen,
  render(d, c) {
    if (!d.items) ansichtGen(d);
    const k = 5.5, gk = 5, o = { fam: c.fam, size: c.size * .75 };
    if (d.anw === AN_ANW_ALT) d.anw = AN_ANW; // alte Blätter: zweiter Satz in eine neue Zeile
    // jedes Gebäude mit seinen drei Ansichten als Einheit; so viele Einheiten nebeneinander, wie hineinpassen
    const teile = d.items.map((h, i) => {
      const n = h.length, hm = Math.max(1, ...h.flat()), sb = AB.wuerfelBild(h, k, d.eigen ? d.itemsBlick?.[i] : null);
      let s = `<g transform="translate(0 ${r2(-sb.y0)})">${sb.svg}</g>`;
      // Ansichten: vorne = Spalten (max über Reihen), rechts = Reihen von vorne nach hinten (max über Spalten), oben = belegte Felder
      const vorne = Array.from({ length: n }, (_, sp) => Math.max(...h.map(r => r[sp])));
      const rechts = Array.from({ length: n }, (_, j) => Math.max(...h[n - 1 - j]));
      const ans = [["von vorne", n, hm, (sp, zz) => vorne[sp] > hm - 1 - zz], ["von rechts", n, hm, (j, zz) => rechts[j] > hm - 1 - zz], ["von oben", n, n, (sp, r) => h[r][sp] > 0]];
      let x = sb.w + 6; const hoch = Math.max(hm, n) * gk;
      ans.forEach(([t, bw, bh, voll]) => {
        const oy = 5 + (hoch - bh * gk), tw = AB.txtBreite(t, o), mitte = x + Math.max(bw * gk, tw) / 2;
        s += txt(mitte, 3, t, { ...o, anchor: "mitte", farbe: FARBE.grau });
        for (let a = 0; a < bw; a++) for (let b = 0; b < bh; b++) s += S.rect(mitte - bw * gk / 2 + a * gk, oy + b * gk, gk, gk, { d: .25, farbe: "#9fb0bf", fill: c.loes && voll(a, b) ? "#f7c0bd" : "#fff" });
        x += Math.max(bw * gk, tw) + 4;
      });
      return { svg: s, w: x - 4, h: Math.max(sb.h + 2, hoch + 7) };
    });
    const iw = Math.max(...teile.map(t => t.w)), sp = Math.max(1, Math.min(teile.length, Math.floor((c.w + 8) / (iw + 8))));
    const ab = sp > 1 ? (c.w - sp * iw) / (sp - 1) : 0;
    let svg = "", y = 0; const br = [];
    for (let i = 0; i < teile.length; i += sp) {
      const reihe = teile.slice(i, i + sp), rh = Math.max(...reihe.map(t => t.h));
      reihe.forEach((t, j) => { svg += `<g transform="translate(${r2(j * (iw + ab))} ${r2(y)})">${t.svg}</g>`; });
      y += rh + 8; br.push(y - 8);
    }
    return { h: Math.max(0, y - 8), svg, br };
  },
});

/* =====================================================================
   Wege im Gitter: Pfeilwege und Koordinaten
   ===================================================================== */
const FIG = [["Stern", "#f0b400"], ["Kreis", "#e5484d"], ["Dreieck", "#22a35a"], ["Quadrat", "#2d6cdf"], ["Raute", "#8b5cf6"], ["Herz", "#e0567a"]];
function figur(name, cx, cy, r, f) {
  const P = pts => `<path d="M${pts.map(p => r2(cx + p[0] * r) + " " + r2(cy + p[1] * r)).join("L")}Z" fill="${f}" stroke="${LINIE}" stroke-width=".25" stroke-linejoin="round"/>`;
  if (name === "Stern") return AB.stern(cx, cy, r * 1.05, f, LINIE);
  if (name === "Kreis") return S.kreis(cx, cy, r * .8, { fill: f, farbe: LINIE, d: .25 });
  if (name === "Dreieck") return P([[0, -.9], [.9, .7], [-.9, .7]]);
  if (name === "Quadrat") return P([[-.72, -.72], [.72, -.72], [.72, .72], [-.72, .72]]);
  if (name === "Raute") return P([[0, -.95], [.75, 0], [0, .95], [-.75, 0]]);
  return `<path d="M${r2(cx)} ${r2(cy + .85 * r)}C${r2(cx - 1.4 * r)} ${r2(cy - .1 * r)} ${r2(cx - .55 * r)} ${r2(cy - 1.05 * r)} ${r2(cx)} ${r2(cy - .35 * r)}C${r2(cx + .55 * r)} ${r2(cy - 1.05 * r)} ${r2(cx + 1.4 * r)} ${r2(cy - .1 * r)} ${r2(cx)} ${r2(cy + .85 * r)}Z" fill="${f}" stroke="${LINIE}" stroke-width=".25"/>`;
}
const BUCH = "ABCDEFGHIJKL";
const WG_ANW = { folgen: "Gehe vom Start aus den Pfeilen nach. Wo kommst du an?", beschreiben: "Beschreibe den Weg vom Start zur Figur mit Pfeilen.", koordinaten: "Wo liegen die Figuren? Was liegt dort?" };
const pfeilweg = (dx, dy) => { const t = []; if (dx) t.push((dx > 0 ? "→" : "←") + Math.abs(dx)); if (dy) t.push((dy > 0 ? "↓" : "↑") + Math.abs(dy)); return mischen(t).join("  "); };
function wegGen(d) {
  const auf = d.aufbau || "folgen"; standards(d, WG_ANW, null, auf);
  const B = +d.breite || 8, H = +d.hoehe || 6, belegt = new Set(), frei = () => { for (;;) { const p = [z(0, B - 1), z(0, H - 1)]; if (!belegt.has(p.join())) { belegt.add(p.join()); return p; } } };
  d.start = frei();
  d.figuren = mischen(FIG).slice(0, Math.min(6, d.n || 5)).map(([name]) => ({ name, p: frei() }));
  d.fragen = mischen(d.figuren).map((f, i) => {
    const dx = f.p[0] - d.start[0], dy = f.p[1] - d.start[1];
    if (auf === "folgen") {
      // Umweg in zwei bis drei Schritten, der genau bei der Figur endet
      let teile = [];
      if (d.umweg !== false && Math.random() < .7) { const zx = z(0, B - 1), zy = z(0, H - 1); teile = [pfeilweg(zx - d.start[0], zy - d.start[1]), pfeilweg(f.p[0] - zx, f.p[1] - zy)].filter(Boolean); }
      // gleiche Pfeile hintereinander zusammenfassen (↑1 ↑1 → ↑2)
      const tok = (teile.length ? teile.join("  ") : pfeilweg(dx, dy)).split(/\s+/).filter(Boolean), zus = [];
      for (const t of tok) { const l = zus[zus.length - 1]; if (l && l[0] === t[0]) zus[zus.length - 1] = t[0] + (+l.slice(1) + +t.slice(1)); else zus.push(t); }
      return { t: zus.join("  "), l: f.name };
    }
    if (auf === "beschreiben") return { t: f.name, l: pfeilweg(dx, dy) || "–", fig: f.name };
    const art = { Stern: "der", Kreis: "der", Dreieck: "das", Quadrat: "das", Raute: "die", Herz: "das" }[f.name];
    return i % 2 ? { t: `Was liegt bei ${BUCH[f.p[0]]}${f.p[1] + 1}?`, l: f.name } : { t: `Wo liegt ${art} ${f.name}?`, l: `${BUCH[f.p[0]]}${f.p[1] + 1}`, fig: f.name };
  });
}
baustein("wege", {
  name: "Wege im Gitter", kat: "mathe", such: "wege gitter pfeile pfeilweg orientierung koordinaten planquadrat lage raum karte geometrie",
  ic: "M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16M6.5 17.5h5.5v-6h5.5",
  neu: () => ({ anw: WG_ANW.folgen, aufbau: "folgen", breite: 8, hoehe: 6, n: 5, umweg: true }),
  anw: WG_ANW.folgen,
  f: [{ t: "wahl", k: "aufbau", l: "Aufgabe", o: [["folgen", "Pfeilweg folgen"], ["beschreiben", "Weg beschreiben"], ["koordinaten", "Koordinaten"]], gen: true },
    { t: "zahl", k: "breite", l: "Breite (Felder)", min: 4, max: 12, gen: true }, { t: "zahl", k: "hoehe", l: "Höhe (Felder)", min: 3, max: 9, gen: true },
    { t: "an", k: "umweg", l: "Wege mit Umweg", gen: true, wenn: d => d.aufbau === "folgen" },
    { t: "zahl", k: "n", l: "Figuren", min: 2, max: 6, gen: true }, { t: "wuerfel" }],
  gen: wegGen,
  render(d, c) {
    if (!d.figuren) wegGen(d);
    const B = +d.breite || 8, H = +d.hoehe || 6, k = Math.min(9, (c.w * .55) / B), kx = d.aufbau === "koordinaten" ? 5 : 0, gx = kx, gy = kx;
    let svg = "";
    for (let i = 0; i <= B; i++) svg += S.linie(gx + i * k, gy, gx + i * k, gy + H * k, { d: .25, farbe: "#9fb0bf" });
    for (let j = 0; j <= H; j++) svg += S.linie(gx, gy + j * k, gx + B * k, gy + j * k, { d: .25, farbe: "#9fb0bf" });
    svg += S.rect(gx, gy, B * k, H * k, { d: .45 });
    if (kx) { for (let i = 0; i < B; i++) svg += txt(gx + i * k + k / 2, gy - 1.3, BUCH[i], { fam: AB.bs(), size: 7, anchor: "mitte", farbe: FARBE.grau }); for (let j = 0; j < H; j++) svg += txt(gx - 2.5, gy + j * k + k * .62, String(j + 1), { fam: AB.bs(), size: 7, anchor: "mitte", farbe: FARBE.grau }); }
    else { const [sx, sy] = d.start; svg += S.kreis(gx + sx * k + k / 2, gy + sy * k + k / 2, k * .36, { fill: "#22a35a", farbe: "none" }) + txt(gx + sx * k + k / 2, gy + sy * k + k / 2 + 1.1, "S", { fam: AB.bs(), size: k * .95, anchor: "mitte", b: true, farbe: "#fff" }); }
    const farbe = Object.fromEntries(FIG);
    d.figuren.forEach(f => { svg += figur(f.name, gx + f.p[0] * k + k / 2, gy + f.p[1] * k + k / 2, k * .36, farbe[f.name]); });
    // Fragen rechts neben dem Gitter
    const x0 = gx + B * k + 7, w = c.w - x0, o = { fam: c.fam, size: c.size * .9 };
    let y = gy;
    d.fragen.forEach((q, i) => {
      let s = txt(x0, y + 5, `${i + 1}.`, o), x = x0 + 6;
      if (q.fig) { s += figur(q.fig, x + 2.6, y + 3.6, 2.6, farbe[q.fig]); x += 7; }
      const t = q.fig && d.aufbau === "beschreiben" ? "" : q.t;
      if (t) { const tw = txtBreite(t, { ...o, fam: /[→←↑↓]/.test(t) ? "Andika" : c.fam }); s += txt(x, y + 5, t, { ...o, fam: /[→←↑↓]/.test(t) ? "Andika" : c.fam }); x += tw + 3; }
      const lw = Math.max(18, x0 + w - x);
      if (lw > 14 && x + 14 <= x0 + w) { s += S.linie(x, y + 6, x0 + w, y + 6, { d: .3 }); if (c.loes) s += txt(x + 2, y + 5, q.l, { ...o, fam: /[→←↑↓]/.test(q.l) ? "Andika" : c.fam, farbe: L }); y += 9; }
      else { y += 7; s += S.linie(x0 + 6, y + 6, x0 + w, y + 6, { d: .3 }); if (c.loes) s += txt(x0 + 8, y + 5, q.l, { ...o, fam: /[→←↑↓]/.test(q.l) ? "Andika" : c.fam, farbe: L }); y += 9; }
      svg += s;
    });
    const h = Math.max(gy + H * k, y);
    return { h, svg, br: [h] };
  },
});

/* =====================================================================
   Geobrett: Figuren nachspannen, Flächen bestimmen, Figuren erfinden
   ===================================================================== */
const GB_ANW = { nachspannen: "Spanne die Figur nach.", flaeche: "Wie viele Kästchen groß ist die Figur?", ecken: "Zähle die Ecken und Seiten.", erfinden: "Spanne Figuren mit dieser Fläche." };
const GB_FRAGE = { nachspannen: "Wie bist du vorgegangen?", flaeche: "Wie hast du die Kästchen gezählt?", ecken: "Was fällt dir bei der Anzahl der Ecken und Seiten auf?", erfinden: "Vergleiche deine Figuren. Was fällt dir auf?" };
/* Umriss einer zusammenhängenden Kästchenfigur (ohne Löcher) als Eckenliste, gerade Zwischenpunkte entfernt */
function umriss(zellen) {
  const set = new Set(zellen.map(([x, y]) => x + "," + y)), kanten = new Map();
  const add = (a, b) => kanten.set(a.join(","), b);
  for (const [x, y] of zellen) {
    if (!set.has(x + "," + (y - 1))) add([x, y], [x + 1, y]);
    if (!set.has((x + 1) + "," + y)) add([x + 1, y], [x + 1, y + 1]);
    if (!set.has(x + "," + (y + 1))) add([x + 1, y + 1], [x, y + 1]);
    if (!set.has((x - 1) + "," + y)) add([x, y + 1], [x, y]);
  }
  const start = kanten.keys().next().value, pkte = []; let k = start;
  for (let i = 0; i < 400; i++) { pkte.push(k.split(",").map(Number)); k = kanten.get(k).join(","); if (k === start) break; }
  return pkte.filter((p, i) => { const a = pkte[(i + pkte.length - 1) % pkte.length], b = pkte[(i + 1) % pkte.length]; return (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]) !== 0; });
}
const ECKNAME = { 3: "Dreieck", 4: "Viereck", 5: "Fünfeck", 6: "Sechseck", 7: "Siebeneck", 8: "Achteck", 9: "Neuneck", 10: "Zehneck", 11: "Elfeck", 12: "Zwölfeck" };
function eckName(p) {
  if (p.length === 4) {
    const l = p.map((a, i) => { const b = p[(i + 1) % 4]; return (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2; });
    const rw = p.every((a, i) => { const b = p[(i + 1) % 4], c = p[(i + 2) % 4]; return (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]) === 0; });
    if (rw) return l.every(x => x === l[0]) ? "Quadrat" : "Rechteck";
  }
  return ECKNAME[p.length] || p.length + "-Eck";
}
function huelle(pts) {
  pts = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const kr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
  for (const p of pts) { while (lo.length >= 2 && kr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of [...pts].reverse()) { while (hi.length >= 2 && kr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  return lo.slice(0, -1).concat(hi.slice(0, -1));
}
const flaeche = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const halb = v => (Math.floor(v) ? Math.floor(v) : "") + (v % 1 ? "½" : "") || "0";
function gbGen(d) {
  const auf = d.aufbau || "nachspannen", n = +d.brett || 5;
  for (const k of ["anw", "frageText"]) if (["Zähle die Ecken und Kanten.", "Was fällt dir bei der Anzahl der Ecken und Kanten auf?"].includes(d[k])) d[k] = d[k].replace("Kanten", "Seiten");   // ältere Blätter
  standards(d, GB_ANW, GB_FRAGE, auf);
  { // kombinierte Aufgaben: Anweisung aus den gewählten Teilen zusammensetzen
    const teile = [auf === "nachspannen" ? GB_ANW.nachspannen : null, (auf === "ecken" || (d.zEcken && auf !== "erfinden")) ? GB_ANW.ecken : null, (auf === "flaeche" || (d.zFlaeche && auf !== "erfinden")) ? GB_ANW.flaeche : null].filter(Boolean);
    const komb = auf === "erfinden" ? GB_ANW.erfinden : teile.length > 1 ? teile.join(" ") : GB_ANW[auf];
    if (!d.anw || d._auto === d.anw || Object.values(GB_ANW).includes(d.anw)) d.anw = komb; d._auto = komb;
  }
  // eigene Figuren auf dem Nagelraster gespannt
  if (d.eigeneAn && auf !== "erfinden") { d.items = AB.figEd.fertig(d, "gbFig", false).map(e => ({ poly: e.p.map(q => [...q]), a: flaeche(e.p) })); return; }
  d.items = Array.from({ length: d.n || 3 }, () => {
    if (auf === "erfinden") return { poly: null, ziel: +d.ziel || 4 };
    if (d.stufe === "knifflig") {
      // eingebuchtete Figuren aus Kästchen (L-, T-, Treppenformen): mehr Ecken, Ecken nach innen
      for (let t = 0; t < 500; t++) {
        const zs = [[z(0, n - 2), z(0, n - 2)]], ziel = z(3, Math.min(7, (n - 1) ** 2 - 2));
        while (zs.length < ziel) { const [x, y] = wahl(zs), [dx, dy] = wahl([[1, 0], [-1, 0], [0, 1], [0, -1]]), q = [x + dx, y + dy]; if (q[0] >= 0 && q[1] >= 0 && q[0] < n - 1 && q[1] < n - 1 && !zs.some(c => c[0] === q[0] && c[1] === q[1])) zs.push(q); }
        const p = umriss(zs); if (p.length >= 6 && p.length <= 10) return { poly: p, a: zs.length };
      }
    }
    const ziel = z(3, n >= 5 ? 6 : 5);
    for (let t = 0; t < 500; t++) {
      const m = z(3, d.stufe === "leicht" ? 4 : 6), pts = Array.from({ length: m }, () => [z(0, n - 1), z(0, n - 1)]), p = huelle(pts), a = flaeche(p);
      const schraeg = p.some((q, i) => { const r = p[(i + 1) % p.length]; return q[0] !== r[0] && q[1] !== r[1]; });
      // „Gerade Kanten“: nur waagerechte und senkrechte Kanten; beim Ecken-Zählen verschiedene Eckenzahlen anstreben
      if (auf === "ecken" && d.stufe !== "leicht" && t < 300 && p.length !== ziel) continue;
      if (p.length >= 3 && a >= 1.5 && a <= (n - 1) ** 2 * .6 && (d.stufe !== "leicht" || !schraeg)) return { poly: p, a };
    }
    return { poly: [[0, 0], [2, 0], [2, 2], [0, 2]], a: 4 };
  });
}
baustein("geobrett", {
  name: "Geobrett", kat: "mathe", such: "geobrett punktraster figuren spannen fläche flächeninhalt kästchen zählen geometrie",
  ic: "M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01M5 5l7 14 7-7z",
  neu: () => ({ anw: GB_ANW.nachspannen, aufbau: "nachspannen", brett: "5", stufe: "mittel", ziel: 4, n: 4, frage: false, fz: 2 }),
  anw: GB_ANW.nachspannen,
  f: [{ t: "wahl", k: "aufbau", l: "Aufgabe", o: [["nachspannen", "Nachspannen"], ["flaeche", "Fläche bestimmen"], ["ecken", "Ecken und Seiten zählen"], ["erfinden", "Figuren erfinden"]], gen: true },
    { t: "wahl", k: "brett", l: "Geobrett", o: [["3", "3 × 3"], ["4", "4 × 4"], ["5", "5 × 5"]], gen: true },
    { t: "an", k: "eigeneAn", l: "Eigene Figuren", gen: true, wenn: d => d.aufbau !== "erfinden" },
    { t: "eigen", k: "gbFig", l: "Figuren auf dem Geobrett", wenn: d => d.aufbau !== "erfinden" && !!d.eigeneAn, html: d => AB.figEd.html(d, "gbFig", { w: (+d.brett || 5) - 1, h: (+d.brett || 5) - 1, wort: "Figur", brett: true }) },
    { t: "wahl", k: "stufe", l: "Figuren", o: [["leicht", "Gerade Seiten"], ["mittel", "Auch schräge Seiten"], ["knifflig", "Mit Einbuchtungen"]], gen: true, wenn: d => d.aufbau !== "erfinden" && !d.eigeneAn },
    { t: "an", k: "zEcken", l: "Zusätzlich: Ecken und Seiten zählen", gen: true, wenn: d => d.aufbau === "nachspannen" || d.aufbau === "flaeche" },
    { t: "an", k: "zFlaeche", l: "Zusätzlich: Fläche bestimmen", gen: true, wenn: d => d.aufbau === "nachspannen" || d.aufbau === "ecken" },
    { t: "an", k: "nameFrage", l: "Nach dem Namen der Figur fragen", wenn: d => d.aufbau === "ecken" || (d.zEcken && d.aufbau !== "erfinden") },
    // Differenzierung: weniger Nägel auf dem Brett, auf dem gearbeitet wird = schwieriger; Hilfen = leichter
    { t: "wahl", k: "punkte", l: "Nägel auf dem Arbeitsbrett", o: [["alle", "Alle"], ["rand", "Nur Rand"], ["ecken", "Nur Ecken"], ["keine", "Keine"]], std: "alle" },
    { t: "an", k: "start", l: "Startpunkt vorgeben", wenn: d => d.aufbau === "nachspannen" },
    { t: "an", k: "gitter", l: "Kästchen als Hilfe einzeichnen", wenn: d => d.aufbau === "flaeche" || d.aufbau === "erfinden" },
    { t: "zahl", k: "ziel", l: "Fläche (Kästchen)", min: 1, max: 16, gen: true, wenn: d => d.aufbau === "erfinden" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 9, gen: true, wenn: d => !d.eigeneAn || d.aufbau === "erfinden" }, { t: "wuerfel", wenn: d => !d.eigeneAn || d.aufbau === "erfinden" }],
  gen: gbGen,
  aktion: AB.figEd.aktion,
  render(d, c) {
    if (!d.items) gbGen(d);
    if (!d.items.length) return { h: 8, svg: txt(0, 5, "Spanne rechts eine Figur auf dem Geobrett.", { fam: c.fam, size: c.size * .75, farbe: FARBE.grau }) };
    const n = +d.brett || 5, k = 7, bw = (n - 1) * k + 6, doppelt = d.aufbau === "nachspannen", er = d.aufbau !== "erfinden" && (d.aufbau === "ecken" || d.zEcken), fl = d.aufbau !== "erfinden" && (d.aufbau === "flaeche" || d.zFlaeche), gap = 8;
    const o = { fam: c.fam, size: c.size * .8 }, zh = c.size * PT * 1.7, nZeilen = (er ? 2 + (d.nameFrage ? 1 : 0) : 0) + (fl ? 1 : 0), lw = Math.max(doppelt ? 2 * bw + 6 : bw, nZeilen ? 44 : 0), iw = lw;
    const unten = d.aufbau === "erfinden" ? 9 : nZeilen ? 5 + zh * nZeilen : 0;
    const R = raster(d.items.length, c.w, iw, gap), ih = bw + unten;
    // arbeit = das Brett, auf dem die Kinder arbeiten: dort gelten „Nägel ausblenden“, Startpunkt und Kästchenhilfe
    const brett = (x, y, poly, farbe, arbeit, start) => {
      let s = S.rect(x, y, bw, bw, { d: .35, rx: 1.5, fill: "#f7f4ee", farbe: "#c8b99a" });
      if (arbeit && d.gitter && (d.aufbau === "flaeche" || d.aufbau === "erfinden")) for (let i = 1; i < n - 1; i++) s += S.linie(x + 3 + i * k, y + 3, x + 3 + i * k, y + 3 + (n - 1) * k, { d: .2, farbe: "#b9a98e" }) + S.linie(x + 3, y + 3 + i * k, x + 3 + (n - 1) * k, y + 3 + i * k, { d: .2, farbe: "#b9a98e" });
      if (poly) s += `<path d="M${poly.map(p => r2(x + 3 + p[0] * k) + " " + r2(y + 3 + p[1] * k)).join("L")}Z" fill="${farbe}" fill-opacity=".25" stroke="${farbe}" stroke-width=".6" stroke-linejoin="round"/>`;
      const art = arbeit ? d.punkte || "alle" : "alle";
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const rand = i === 0 || j === 0 || i === n - 1 || j === n - 1, ecke = (i === 0 || i === n - 1) && (j === 0 || j === n - 1);
        const sicht = art === "alle" || (art === "rand" && rand) || (art === "ecken" && ecke);
        if (sicht || (poly && poly.some(p => p[0] === i && p[1] === j) && arbeit)) s += S.kreis(x + 3 + i * k, y + 3 + j * k, .55, { fill: "#5b4a33", farbe: "none" });
      }
      if (start) s += S.kreis(x + 3 + start[0] * k, y + 3 + start[1] * k, 1.3, { fill: "#2d6cdf", farbe: "none" });
      return s;
    };
    const linie = (x, y, l, xEnde, loes) => { const tw = txtBreite(l, o); return txt(x, y, l, o) + S.linie(x + tw + 1.5, y + .8, xEnde, y + .8, { d: .3 }) + (c.loes && loes != null ? txt(x + tw + 3, y, String(loes), { ...o, farbe: L }) : ""); };
    const kt = /Kanten/.test(d.anw || "");   // Aufgabenstellung spricht von Kanten (ältere Blätter): gleiche Beschriftung
    let svg = "";
    d.items.forEach((it, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - iw) / 2, oy = p.z * (ih + gap);
      if (d.aufbau === "erfinden") { svg += brett(ox, oy, null, null, true) + txt(ox + bw / 2, oy + bw + 6, `Fläche: ${it.ziel} Kästchen`, { ...o, anchor: "mitte" }); return; }
      const bx0 = ox + (iw - (doppelt ? 2 * bw + 6 : bw)) / 2;
      if (doppelt) svg += brett(bx0, oy, it.poly, "#2d6cdf", false) + brett(bx0 + bw + 6, oy, c.loes ? it.poly : null, L, true, d.start && it.poly ? it.poly[0] : null);
      else svg += brett(bx0, oy, it.poly, "#2d6cdf", true);
      let y1 = oy + bw + 6; const W = Math.min(iw, 44), bx = ox + (iw - W) / 2;
      if (er) { svg += linie(bx, y1, "Ecken:", bx + W, it.poly.length) + linie(bx, y1 + zh, kt ? "Kanten:" : "Seiten:", bx + W, it.poly.length); y1 += 2 * zh; if (d.nameFrage) { svg += linie(bx, y1, "Das ist ein", bx + W, eckName(it.poly)); y1 += zh; } }
      if (fl) svg += linie(bx, y1, "Fläche:", bx + W, halb(it.a) + " Kästchen");
    });
    return { h: R.zeilen * (ih + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (ih + gap) - gap) };
  },
});

/* =====================================================================
   Größen umwandeln (Länge, Gewicht, Zeit, Hohlmaße, Geld)
   Umrechnungszahlen: 1 km = 1000 m, 1 m = 10 dm = 100 cm, 1 cm = 10 mm, 1 t = 1000 kg, 1 kg = 1000 g,
   1 Tag = 24 h, 1 h = 60 min, 1 min = 60 s, 1 l = 1000 ml, 1 € = 100 ct. Kommaschreibweise nie bei Zeit.
   ===================================================================== */
const PAARE = {
  laenge: [["km", "m", 1000], ["m", "cm", 100], ["m", "dm", 10], ["dm", "cm", 10], ["cm", "mm", 10]],
  gewicht: [["kg", "g", 1000], ["t", "kg", 1000]],
  zeit: [["h", "min", 60], ["min", "s", 60], ["Tag", "h", 24]],
  hohl: [["l", "ml", 1000]],
  geld: [["€", "ct", 100]],
};
const BRUECHE = { laenge: [["½ m", 50, "cm"], ["¼ m", 25, "cm"], ["½ km", 500, "m"], ["¼ km", 250, "m"], ["¾ km", 750, "m"]], gewicht: [["½ kg", 500, "g"], ["¼ kg", 250, "g"], ["¾ kg", 750, "g"], ["½ t", 500, "kg"]], zeit: [["½ h", 30, "min"], ["¼ h", 15, "min"], ["¾ h", 45, "min"], ["½ min", 30, "s"], ["½ Tag", 12, "h"]], hohl: [["½ l", 500, "ml"], ["¼ l", 250, "ml"], ["¾ l", 750, "ml"]], geld: [["½ €", 50, "ct"]] };
const kom = (v, stellen) => v.toFixed(stellen).replace(".", ",");
const ein = (v, e) => e === "Tag" && v !== 1 ? "Tage" : e;      // 2 Tage, 1 Tag
function groessenAufgabe(bereich, art, gross) {
  // Kommaschreibweise nur bei Umrechnungszahl 100 oder 1000 (m/cm, km/m, kg/g, l/ml, €/ct)
  const paare = art === "komma" && bereich !== "zeit" ? PAARE[bereich].filter(p => p[2] >= 100) : PAARE[bereich];
  const [g, k, f] = wahl(paare.length ? paare : PAARE[bereich]);
  // bei der Zeit natürliche Grenzen: höchstens 23 h, 59 min, 30 Tage
  const max = bereich === "zeit" ? Math.min(gross ? 99 : 9, { h: 23, min: 59, Tag: 30 }[g] || 99) : gross ? 99 : 9;
  if (art === "bruch") { const b = BRUECHE[bereich]; if (!b) return groessenAufgabe(bereich, "einfach", gross); const [t, v, e] = wahl(b); return { t: `${t} = {} ${e}`, l: [zahl(v)] }; }
  if (art === "vergleich") {
    const a = z(1, max), rest = z(0, f - 1), links = a * f + rest, rechtsV = Math.random() < .3 ? links : links + wahl([-1, 1]) * z(1, Math.max(1, Math.floor(f / 2))) * (f >= 100 ? 1 : 1);
    const r = Math.max(1, rechtsV), zeichen = links < r ? "<" : links > r ? ">" : "=";
    const lt = rest ? `${a} ${ein(a, g)} ${rest} ${k}` : `${a} ${ein(a, g)}`;
    return { t: `${lt} {o} ${zahl(r)} ${k}`, l: [zeichen] };
  }
  if (art === "komma" && bereich !== "zeit") {
    const st = String(f).length - 1, a = z(0, max), rest = z(1, f - 1), v = a + rest / f;
    return Math.random() < .5 ? { t: `${kom(v, st)} ${g} = {} ${k}`, l: [zahl(a * f + rest)] } : { t: `${zahl(a * f + rest)} ${k} = {} ${g}`, l: [kom(v, st)] };
  }
  if (art === "gemischt" || (art === "komma" && bereich === "zeit")) {
    const a = z(1, max), rest = z(1, f - 1);
    return Math.random() < .5 ? { t: `${a} ${ein(a, g)} ${rest} ${k} = {} ${k}`, l: [zahl(a * f + rest)] } : { t: `${zahl(a * f + rest)} ${k} = {} ${ein(a, g)} {} ${k}`, l: [a, rest] };
  }
  const a = z(1, max);
  return Math.random() < .5 ? { t: `${a} ${ein(a, g)} = {} ${k}`, l: [zahl(a * f)] } : { t: `${zahl(a * f)} ${k} = {} ${ein(a, g)}`, l: [a] };
}
/* Größen ausrechnen: „3 m 25 cm = {} cm“, „325 cm = {} m {} cm“, „2,5 kg = {} g“, „3 m {o} 250 cm“ (für eigene Aufgaben
   und für Änderungen direkt auf dem Blatt) */
const EINHEIT = { mm: ["l", 1], cm: ["l", 10], dm: ["l", 100], m: ["l", 1000], km: ["l", 1e6], g: ["g", 1], kg: ["g", 1000], t: ["g", 1e6],
  s: ["z", 1], sek: ["z", 1], min: ["z", 60], h: ["z", 3600], std: ["z", 3600], tag: ["z", 86400], tage: ["z", 86400], ml: ["h", 1], l: ["h", 1000], ct: ["c", 1], cent: ["c", 1], "€": ["c", 100], euro: ["c", 100] };
const einheitVon = e => EINHEIT[String(e).toLowerCase()] || null;
const BRUCH = { "½": .5, "¼": .25, "¾": .75 };
function menge(s) {
  // „3 m 25 cm“, „1.000 m“, „2,5 kg“, „½ kg“ → { v: Wert in der kleinsten Einheit, art }
  const teile = [...String(s).matchAll(/(\d[\d.\u202f ]*(?:,\d+)?\s*[½¼¾]?|[½¼¾])\s*(€|[A-Za-zäöü]+)/g)];
  if (!teile.length || String(s).replace(/(\d[\d.\u202f ]*(?:,\d+)?\s*[½¼¾]?|[½¼¾])\s*(€|[A-Za-zäöü]+)/g, "").trim()) return null;
  let v = 0, art = null;
  for (const [, n, e] of teile) {
    const E = einheitVon(e); if (!E || (art && art !== E[0])) return null; art = E[0];
    const b = n.match(/[½¼¾]/), roh = n.replace(/[½¼¾]/g, "").replace(/[\s.\u202f]/g, "").replace(",", ".");
    const x = (roh ? +roh : 0) + (b ? BRUCH[b[0]] : 0); if (!isFinite(x)) return null; v += x * E[1];
  }
  return { v: Math.round(v * 1e6) / 1e6, art };
}
const deZahl = x => { const r = Math.round(x * 1000) / 1000; return Number.isInteger(r) ? zahl(r) : r.toLocaleString("de-DE", { maximumFractionDigits: 3 }); };
function loeseGroesse(t) {
  t = String(t || "");
  if (t.includes("{o}")) { const [a, b] = t.split("{o}").map(menge); if (!a || !b || a.art !== b.art) return null; return [a.v < b.v ? "<" : a.v > b.v ? ">" : "="]; }
  let [l, r] = t.split("="); if (r == null) return null;
  if (l.includes("{}") && !r.includes("{}")) [l, r] = [r, l];
  const q = menge(l); if (!q) return null;
  const slots = [...r.matchAll(/\{\}\s*(€|[A-Za-zäöü]+)/g)].map(m => einheitVon(m[1])); if (!slots.length || slots.length !== (r.match(/\{\}/g) || []).length || slots.some(e => !e || e[0] !== q.art)) return null;
  if (slots.length === 1) { const x = q.v / slots[0][1]; if (q.art === "z" && !Number.isInteger(Math.round(x * 1e6) / 1e6)) return null; return [deZahl(x)]; }
  const out = []; let rest = q.v;
  slots.forEach((e, i) => { const x = i === slots.length - 1 ? rest / e[1] : Math.floor(rest / e[1] + 1e-9); out.push(x); rest -= x * e[1]; });
  return out.every(x => Number.isInteger(Math.round(x * 1e6) / 1e6) && x >= 0) ? out.map(deZahl) : null;
}
/* eigene Zeile: „3 m = cm“, „325 cm = m cm“, „3 m = 300 cm“, „3 m ? 250 cm“, „3 m < 250 cm“, „½ kg = g“ */
function groesseZeile(s) {
  s = s.trim();
  if (/\{/.test(s)) { const l = loeseGroesse(s); return l ? { t: s.replace(/\{[^}]*\}/g, m => /^\{\s*[<>=?]?\s*\}$/.test(m) && !s.includes("=") ? "{o}" : "{}"), l } : null; }
  if (!s.includes("=")) { const m = s.match(/^(.+?)\s*(\?|<|>|○|_+)\s*(.+)$/); if (!m) return null; const t = `${m[1].trim()} {o} ${m[3].trim()}`, l = loeseGroesse(t); return l ? { t, l } : null; }
  let [a, b] = s.split("="); a = a.trim(); b = b.trim();
  // rechte Seite: Zahlen werden zu Lücken (die Lösung steht in der Lösung), sonst steht vor jeder Einheit eine Lücke
  const r = /\d/.test(b) ? b.replace(/(\d[\d.\u202f ]*(?:,\d+)?)\s*(€|[A-Za-zäöü]+)/g, "{} $2") : b.replace(/(€|[A-Za-zäöü]+)/g, "{} $1");
  const t = `${a} = ${r.replace(/\s+/g, " ").trim()}`, l = loeseGroesse(t);
  return l ? { t, l } : null;
}
const GR_ANW = { einfach: "Wandle um.", gemischt: "Wandle um.", komma: "Wandle um.", bruch: "Wandle um.", vergleich: "Setze ein: <, > oder =" };
function groessenGen(d) {
  const art = d.art || "einfach"; standards(d, GR_ANW, null, art);
  const bs = (d.bereiche || []).filter(b => PAARE[b]); if (!bs.length) bs.push("laenge");
  const out = [], ges = new Set();
  for (let i = 0; out.length < (d.n || 12) && i < 400; i++) { const it = groessenAufgabe(bs[i % bs.length], art, d.gross); if (ges.has(it.t)) continue; ges.add(it.t); out.push(it); }
  d.items = out;
}
const BEREICHE = [["laenge", "Längen"], ["gewicht", "Gewichte"], ["zeit", "Zeit"], ["hohl", "Hohlmaße"], ["geld", "Geld"]];
baustein("groessen", {
  name: "Größen umwandeln", kat: "mathe", such: "größen umwandeln einheiten länge meter zentimeter gewicht kilogramm gramm zeit stunde minute liter milliliter geld komma",
  ic: "M3 16h18v4H3zM6 16v2M9 16v3M12 16v2M15 16v3M18 16v2M7 4l3 8M17 4l-3 8M9 8h6",
  neu: () => ({ anw: GR_ANW.einfach, art: "einfach", bereiche: ["laenge", "gewicht"], gross: false, n: 12, sp: 2, frage: false, fz: 2 }),
  anw: GR_ANW.einfach,
  f: [{ t: "eigen", k: "bereiche", l: "Größenbereiche", html: d => `<div class="ab-seg mehr raster" style="--sp:3" data-mehrliste="bereiche">${BEREICHE.map(([v, t]) => `<button data-v="${v}" class="${(d.bereiche || []).includes(v) ? "an" : ""}">${t}</button>`).join("")}</div>`, gen: true },
    { t: "wahl", k: "art", l: "Aufgaben", o: [["einfach", "Einfach (3 m = 300 cm)"], ["gemischt", "Zwei Einheiten (3 m 25 cm)"], ["komma", "Kommaschreibweise"], ["bruch", "Brüche (½ kg)"], ["vergleich", "Vergleichen"]], gen: true },
    { t: "an", k: "gross", l: "Größere Zahlen", gen: true, wenn: d => d.art !== "bruch" },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 30, gen: true }, { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 3 }, { t: "wuerfel" }],
  gen: groessenGen,
  loeseAufgabe: loeseGroesse,
  eigen: {
    titel: "Eigene Aufgaben", ohne: ["n", "art", "bereiche", "gross"], modusK: "eigenOben",
    felder: [{ k: "eigGr", l: "Eigene Aufgaben", z: 7, beispiel: "3 m = cm\n3 m 25 cm = cm\n325 cm = m cm\n2,5 kg = g\n½ h = min\n3 m ? 250 cm", platzhalter: "je Zeile eine Aufgabe" }],
    hinweis: "Rechts nur die Einheiten: 325 cm = m cm · Vergleichen: 3 m ? 250 cm",
    apply(d) { const fehl = [], ok = []; for (const z0 of AB.eLesen.eZeilen(d.eigGr)) { const it = groesseZeile(z0); if (it) ok.push(it); else fehl.push(z0); } d.items = ok; return fehl; },
  },
  render(d, c) {
    if (!d.items) groessenGen(d);
    const gap = 6, o = { fam: c.fam, size: c.size, loes: c.loes, kasten: false, minW: c.size * PT * 3 }, lh = c.size * PT * 2;
    const its = d.items, sp = Math.max(1, Math.min(d.sp || 2, its.length)), cw = (c.w - gap * (sp - 1)) / sp, proSp = Math.ceil(its.length / sp);
    let svg = "";
    for (let s = 0; s < sp; s++) its.slice(s * proSp, (s + 1) * proSp).forEach((it, i) => {
      AB.txMeta(loeseGroesse(it.t) ? { frei: true, aufgabe: s * proSp + i } : null);
      svg += AB.zeichneAufgabe(it, s * (cw + gap), i * lh + lh * .68, o).svg; AB.txMeta(null);
    });
    return { h: proSp * lh, svg, br: Array.from({ length: proSp }, (_, i) => (i + 1) * lh) };
  },
});

AB.B.groessen.word = (d, c, W) => {
  if (!d.items) groessenGen(d);
  const o = { fam: c.fam, size: c.size, loes: c.loes, kasten: false, minW: c.size * PT * 3 }, its = d.items, sp = Math.max(1, Math.min(d.sp || 2, its.length)), proSp = Math.ceil(its.length / sp), zeilen = [];
  const runs = it => it ? AB.aufgabeRuns(it, o).map(r => r.kreis ? { kreis: true, loes: r.loes } : r) : [];
  for (let i = 0; i < proSp; i++) zeilen.push(Array.from({ length: sp }, (_, s) => ({ inhalt: [W.p(runs(its[s * proSp + i]), { loes: c.loes, nach: 4 })] })));
  return [W.tab(zeilen, { breite: c.w }), ...W.frage(d)];
};

/* Forscherfrage und Schwierigkeitsstufen */
for (const typ of ["wuerfelnetz", "ansichten", "geobrett", "groessen"]) {
  const def = AB.B[typ], orig = def.render;
  const w = def.f.findIndex(f => f.t === "wuerfel"); def.f.splice(w < 0 ? def.f.length : w, 0, ...AB.FRAGE_FELDER());
  def.render = function (d, c) { const r = orig.call(this, d, c), f = AB.forscher(d, c, r.h); return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...(r.br || []), r.h, ...f.br] } : r; };
}
Object.assign(AB.B.wuerfelnetz, { stufen: { leicht: { aufbau: "erkennen" }, mittel: { aufbau: "gegenueber" }, knifflig: { aufbau: "augen" } } });
Object.assign(AB.B.ansichten, { stufen: { leicht: { feld: "2", stufe: "leicht" }, mittel: { feld: "3", stufe: "mittel" }, knifflig: { feld: "3", stufe: "knifflig" } } });
Object.assign(AB.B.wege, { stufen: { leicht: { aufbau: "folgen", umweg: false, breite: 6, hoehe: 5 }, mittel: { aufbau: "folgen", umweg: true }, knifflig: { aufbau: "koordinaten" } } });
Object.assign(AB.B.geobrett, { stufen: { leicht: { stufe: "leicht", punkte: "alle", start: true, gitter: true }, mittel: { stufe: "mittel", punkte: "rand", start: false, gitter: false }, knifflig: { stufe: "knifflig", punkte: "ecken", start: false, gitter: false } } });
Object.assign(AB.B.groessen, { stufen: { leicht: { art: "einfach" }, mittel: { art: "gemischt" }, knifflig: { art: "komma", gross: true } } });
void zahl; void satz;
})();
