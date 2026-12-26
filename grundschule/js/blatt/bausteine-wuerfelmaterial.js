/* Arbeitsblatt – Zahlen mit Würfelmaterial (Einerwürfel, Zehnerstange, Hunderterplatte, Tausenderwürfel … bis zur Million) als 3D-Zeichnung.
   Farben je Stelle wie in der Stellenwerttafel und im 3D-Modell „Stellenwerte“ (modelle/stellenwerte). Aufgaben: Zahl ablesen, Zahl zeichnen, bündeln, vergleichen, Übersicht der Teile. */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, baustein, raster, zahl } = AB;
const L = FARBE.loes;
const KLEINER = "Ab Tausend ist alles zehnmal kleiner gezeichnet.";
AB.festeTexte = [...(AB.festeTexte || []), "Zahl", KLEINER];
const STELLEN = { ZE: 2, HZE: 3, THZE: 4, ZTTHZE: 5, HTZTTHZE: 6 }, KURZ = ["E", "Z", "H", "T", "ZT", "HT", "M"], NAMEN = ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender", "Million"];
const ANW = { lesen: "Welche Zahl ist das? Trage ein.", zeichnen: "Zeichne das passende Bild zur Zahl.", buendeln: "Bündle. Welche Zahl ist es?", vergleichen: "Vergleiche. Setze <, > oder = ein.", teile: "So sehen die Stellenwerte aus." };
const FRAGE = { lesen: "Wie hast du die Zahl erkannt?", zeichnen: "Wie viele Teile hast du gebraucht?", buendeln: "Was passiert, wenn du bündelst? Erkläre.", vergleichen: "Worauf hast du zuerst geschaut? Begründe.", teile: "Was fällt dir auf?" };
/* [vorn, oben, Seite, Linie]; Tausender dunkler, damit sie sich von den Einern abheben */
const TON = [["#bfe8cb", "#dcf4e3", "#93d0a6", "#1f7f42"], ["#bfd6fb", "#dce9fe", "#93b7f0", "#1f57b8"], ["#f9c6c1", "#fde1de", "#eda099", "#b32c25"], ["#7fc296", "#a9dab9", "#57a573", "#14612f"], ["#84a9ea", "#aec7f4", "#5d88d6", "#173d8f"], ["#e08e87", "#efb5b0", "#c9675f", "#8a1d19"], ["#5fa87a", "#8cc5a1", "#3f8a5c", "#0f4a27"]];
const GRAU = ["#ffffff", "#ffffff", "#e9edf1", "#4a5560"], GRAU2 = ["#dde2e7", "#eceff2", "#c3cad1", "#2f3a46"];
const ziffern = (v, n) => Array.from({ length: n }, (_, e) => Math.floor(v / 10 ** e) % 10);
const wert = n => n.reduce((s, k, e) => s + k * 10 ** e, 0);

/* ---------- Zeichnen: Schrägbild, Kante eines Einers = u mm, die Tiefe läuft nach rechts oben ---------- */
const TX = .36, TY = .3;
/* b × h × t kleine Würfel; teilung: Linien auf den Flächen; f = Farben */
function koerper(x, y, b, h, t, u, f, d, teilung = 1) {
  const B = b * u, H = h * u, dx = t * u * TX, dy = t * u * TY, P = (a, c) => `${r2(a)} ${r2(c)}`; let l = "";
  const fl = (p, fill) => `<path d="M${p.map(q => P(...q)).join("L")}Z" fill="${fill}" stroke="none"/>`;
  for (let i = teilung; i < b - .01; i += teilung) l += `M${P(x + i * u, y + H)}V${r2(y)}l${P(dx, -dy)}`;
  for (let i = teilung; i < h - .01; i += teilung) l += `M${P(x, y + i * u)}H${r2(x + B)}l${P(dx, -dy)}`;
  for (let i = teilung; i < t - .01; i += teilung) l += `M${P(x + i * u * TX, y - i * u * TY)}h${r2(B)}v${r2(H)}`;
  return fl([[x, y], [x + B, y], [x + B, y + H], [x, y + H]], f[0]) + fl([[x, y], [x + dx, y - dy], [x + B + dx, y - dy], [x + B, y]], f[1]) + fl([[x + B, y], [x + B + dx, y - dy], [x + B + dx, y + H - dy], [x + B, y + H]], f[2])
    + (l ? `<path d="${l}" fill="none" stroke="${f[3]}" stroke-width="${r2(d * .5)}" stroke-opacity=".75"/>` : "")
    + `<path d="M${P(x, y)}h${r2(B)}v${r2(H)}h${r2(-B)}ZM${P(x, y)}l${P(dx, -dy)}h${r2(B)}v${r2(H)}l${P(-dx, dy)}M${P(x + B, y)}l${P(dx, -dy)}" fill="none" stroke="${f[3]}" stroke-width="${r2(d)}" stroke-linejoin="round"/>`;
}
const farbe = (e, d) => d.farben === "aus" ? e > 2 ? GRAU2 : GRAU : TON[e];
/* Ein Teil der Stelle e, Ursprung links unten; gross: Tausender in richtiger Größe, so hoch wie die Platte (nur solange keine größeren Stellen dabei sind) */
function mass(e, u, gross) { const f = e % 3; const [b, h, t] = e === 6 || (e === 3 && gross) ? [10, 10, 10] : f === 0 ? [1, 1, 1] : f === 1 ? [1, 10, 1] : [10, 10, 1]; return { b, h, t, w: (b + t * TX) * u, hh: (h + t * TY) * u }; }
function teil(e, x, y, u, d, gross) { const m = mass(e, u, gross), dick = Math.max(.14, Math.min(.26, u * .13)); return koerper(x, y - m.h * u, m.b, m.h, m.t, u, farbe(e, d), dick); }
/* Strichbild wie an der Tafel: Quadrat, Strich, Punkt */
const Q = 4.6;
function einfach(e, x, y, u, d) {
  const o = { d: .45, farbe: d.farben === "aus" ? FARBE.tinte : TON[e][3] };
  if (e === 0) return S.kreis(x + .5 * u, y - .5 * u, .45 * u, { fill: o.farbe, farbe: "none" });
  if (e === 1) return S.linie(x + .5 * u, y, x + .5 * u, y - Q * u, { ...o, d: .7, rund: true });
  return S.rect(x, y - Q * u, Q * u, Q * u, o);
}
/* k Teile der Stelle e geordnet hinlegen (Fünfer bleiben sichtbar) → { w, h, svg(x, yUnten) } */
function menge(e, k, u, d, gross) {
  const strich = istStrich(d), f = e % 3, m = strich ? (e === 0 ? { w: u, hh: u } : e === 1 ? { w: u, hh: Q * u } : { w: Q * u, hh: Q * u }) : mass(e, u, gross), pos = [];
  if (e === 3 && gross) for (let i = 0; i < k; i++) pos.push([i * 4.1 * u + (i > 4 ? 1.2 * u : 0), -i * .55 * u]);
  else if (f === 0) { const s = strich ? 1.5 * u : m.w + .42 * u, sy = strich ? 1.6 * u : m.hh + .5 * u; for (let i = 0; i < k; i++) pos.push([(i % 5) * s, -Math.floor(i / 5) * sy - (i > 9 ? .6 * u : 0)]); }
  else if (f === 1) { const s = strich ? 1.35 * u : m.w + .12 * u; for (let i = 0; i < k; i++) { const j = i % 10; pos.push([j * s + (j > 4 ? .8 * u : 0), -Math.floor(i / 10) * (m.hh + .7 * u)]); } }
  else if (strich) for (let i = 0; i < k; i++) pos.push([(i % 5) * (Q + .7) * u, -Math.floor(i / 5) * (Q + .7) * u]);
  else for (let i = 0; i < k; i++) { const j = i % 10; pos.push([j * 1.15 * u + (j > 4 ? .7 * u : 0), -j * .42 * u - (j > 4 ? .2 * u : 0) - Math.floor(i / 10) * 15.5 * u]); }
  const w = k ? Math.max(...pos.map(p => p[0])) + m.w : 0, h = k ? Math.max(...pos.map(p => -p[1])) + m.hh : 0;
  /* Platten und Tausender stehen hintereinander: die hinterste zuerst. Würfel und Stangen von rechts nach links, damit die Seitenflächen richtig liegen */
  const reihe = pos.map((p, i) => i).sort((a, b) => (f === 2 && !strich) || (e === 3 && gross) ? b - a : pos[a][1] - pos[b][1] || pos[b][0] - pos[a][0]);
  return { w, h, svg: (x, y) => reihe.map(i => strich ? einfach(e, x + pos[i][0], y + pos[i][1], u, d) : teil(e, x + pos[i][0], y + pos[i][1], u, d, gross)).join("") };
}

/* ---------- Aufgaben ---------- */
const anzStellen = d => STELLEN[d.stellen] || 3;
const istStrich = d => d.bild === "strich" && anzStellen(d) <= 3 && d.modus !== "teile";
function neueZahl(st) { const a = Array.from({ length: st }, (_, i) => z(i ? 0 : 1, 9)); if (st > 2 && Math.random() < .3) a[z(1, st - 1)] = 0; return +a.join(""); }
/* zehn oder mehr Teile an ein bis zwei Stellen */
function entbuendelt(v, st) { const n = ziffern(v, st); let g = 0; for (const e of mischen(Array.from({ length: st - 1 }, (_, i) => i + 1))) if (g < (st > 2 ? 2 : 1) && n[e] > 0 && n[e - 1] < 10) { n[e]--; n[e - 1] += 10; g++; } return n; }
const geht = (v, st) => ziffern(v, st).slice(1).some(k => k > 0);
function gen(d) {
  const st = anzStellen(d), m = d.modus || "lesen", neu = new Set(); let gleich = false;
  if (!d.anw || Object.values(ANW).includes(d.anw)) d.anw = ANW[m]; if (!d.frageText || Object.values(FRAGE).includes(d.frageText)) d.frageText = FRAGE[m];
  const eine = () => { let v, t = 0; do { v = neueZahl(st); } while (neu.has(v) && ++t < 50); neu.add(v); return v; };
  d.items = m === "teile" ? [] : Array.from({ length: d.n || 4 }, () => {
    const v = eine(); if (m === "buendeln") return { n: entbuendelt(v, st) }; if (m !== "vergleichen") return { n: ziffern(v, st) };
    /* gleiche Ziffern, vertauscht: Man muss auf die Stelle achten, nicht auf die Anzahl der Teile */
    const a = ziffern(v, st); if (!gleich && Math.random() < .15) { gleich = true; return { n: a, b: [...a] }; }
    let b = mischen([...a]); if (Math.random() < .5 || !b[st - 1] || wert(b) === v) b = ziffern(eine(), st); return { n: a, b };
  });
}
const heil = (d, st) => Array.isArray(d.items) && d.items.length && d.items.every(it => Array.isArray(it?.n) && it.n.length === st && (d.modus !== "vergleichen" || it.b?.length === st));

baustein("wuerfelmaterial", {
  name: "Zahlen mit Würfelmaterial", kat: "mathe", such: "stellenwert stellenwerttafel würfelmaterial dienes zehnerstange hunderterplatte tausenderwürfel einerwürfel bündeln entbündeln zahlbild 3d million mehrsystemblöcke",
  ic: "M4 9h9v9H4zM4 9l3-3h9l-3 3M16 6v9l-3 3M7 9v9M10 9v9M4 12h9M4 15h9M20 6v12",
  neu: () => ({ anw: ANW.lesen, modus: "lesen", stellen: "HZE", n: 4, tafel: true, namen: true, bild: "3d", farben: "an", gr: "m", frage: false, fz: 2 }),
  anw: ANW.lesen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["lesen", "Zahl ablesen"], ["zeichnen", "Zahl zeichnen"], ["buendeln", "Bündeln"], ["vergleichen", "Vergleichen"], ["teile", "Übersicht der Teile"]], gen: true },
    { t: "wahl", k: "stellen", l: "Stellen", o: [["ZE", "Z E"], ["HZE", "H Z E"], ["THZE", "T H Z E"], ["ZTTHZE", "bis ZT"], ["HTZTTHZE", "bis HT"]], gen: true },
    { t: "an", k: "mio", l: "Auch die Million", wenn: d => d.modus === "teile" && anzStellen(d) === 6 },
    { t: "info", wenn: d => anzStellen(d) > 4, html: () => `<div class="ab-warn"><small>Tausender und größere Teile sind zehnmal kleiner gezeichnet.</small></div>` },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true, wenn: d => d.modus !== "teile" },
    { t: "an", k: "namen", l: "Namen zeigen", wenn: d => d.modus === "teile" },
    { t: "an", k: "tafel", l: "Mit Stellenwerttafel", wenn: d => ["lesen", "buendeln", "zeichnen"].includes(d.modus || "lesen") && anzStellen(d) < 5 },
    { t: "wahl", k: "bild", l: "Darstellung", o: [["3d", "3D"], ["strich", "Quadrat, Strich, Punkt"]], std: "3d", wenn: d => d.modus !== "teile" && anzStellen(d) <= 3 },
    { t: "wahl", k: "gr", l: "Größe", o: [["k", "Klein"], ["m", "Mittel"], ["g", "Groß"]], std: "m" },
    { t: "wahl", k: "farben", l: "Farben je Stelle", o: [["an", "An"], ["aus", "Aus"]], std: "an" },
    ...AB.FRAGE_FELDER(), { t: "wuerfel", wenn: d => d.modus !== "teile" }],
  gen,
  eigen: {
    felder: [{ k: "eigWm", l: "Zahlen", z: 3, modi: ["lesen", "zeichnen", "buendeln"], beispiel: d => ({ ZE: "47, 80, 36", HZE: "352, 407, 690", THZE: "2 418, 3 056, 7 300" }[d.stellen] || "45 213, 70 806"), platzhalter: "z. B. 352, 407" }],
    modusK: "modus", ohne: ["n"], hinweis: d => `Zahlen mit höchstens ${anzStellen(d)} Stellen.`,
    apply(d) { const st = anzStellen(d), fehl = [], ok = []; for (const t of AB.eLesen.eZahlen(d.eigWm)) { const v = AB.eLesen.eZahl(t); if (v == null || v < 1 || v >= 10 ** st || (d.modus === "buendeln" && !geht(v, st))) fehl.push(t); else ok.push({ n: d.modus === "buendeln" ? entbuendelt(v, st) : ziffern(v, st) }); } if (ok.length) d.items = ok; return fehl; },
  },
  render(d, c) {
    const st = anzStellen(d), m = ANW[d.modus] ? d.modus : "lesen"; if (m !== "teile" && !heil(d, st)) gen(d);
    const r = m === "teile" ? uebersicht(d, c, st) : m === "vergleichen" ? vergleich(d, c, st) : aufgabe(d, c, st, m), f = AB.forscher(d, c, r.h);
    return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...r.br, r.h, ...f.br] } : r;
  },
});
const GR = { k: 1.35, m: 1.7, g: 2.3 }, einheit = d => (GR[d.gr] || GR.m) * (istStrich(d) ? .95 : 1);

/* Ablesen, Zeichnen, Bündeln: je Zahl ein Kasten mit Spalten H | Z | E, darunter die Ziffern und die Zahl */
function aufgabe(d, c, st, m) {
  const tafel = d.tafel !== false || st > 4, gross = st === 4, es = Array.from({ length: st }, (_, i) => st - 1 - i), innen = 2.2, fs = Math.min(c.size, 5.4 / PT), o = { fam: c.fam, size: fs };
  let u = einheit(d), bw, hoch, W;
  /* Spalten so breit wie die größte Menge auf dem Blatt; ist alles zusammen zu breit, wird kleiner gezeichnet */
  const messe = () => { const alle = es.map(e => d.items.map(it => menge(e, it.n[e], u, d, gross))); bw = alle.map((l, i) => Math.max(m === "zeichnen" ? 18 : 9, menge(es[i], 1, u, d, gross).w + 2 * innen, txtBreite(KURZ[es[i]], o) + 4, ...l.map(q => q.w + 2 * innen))); hoch = Math.max(istStrich(d) ? 16 : 10 * u, ...alle.flat().map(q => q.h)) + 2 * innen; W = bw.reduce((a, b) => a + b, 0); };
  for (let i = 0; i < 6; i++) { messe(); if (W <= c.w) break; u *= Math.max(.6, (c.w - es.length * 2 * innen) / (W - es.length * 2 * innen)) * .995; }
  const kh = tafel ? 7.5 : 0, zh = tafel ? 9 : 0, uh = 11, H = kh + hoch + zh + uh, gap = 8, R = raster(d.items.length, c.w, W, gap);
  let svg = "";
  d.items.forEach((it, i) => {
    const p = R.pos(i), x0 = p.x + (R.zw - W) / 2, y0 = p.z * (H + gap), v = wert(it.n), zf = ziffern(v, st), zeigen = m !== "zeichnen" || c.loes; let x = x0;
    es.forEach((e, s) => {
      const b = bw[s], ton = d.farben === "aus" ? null : TON[e], tinte = ton ? ton[3] : FARBE.tinte;
      if (tafel) svg += S.rect(x, y0, b, kh, { fill: ton ? ton[1] : "#eef1f4", d: .35 }) + txt(x + b / 2, y0 + kh * .72, KURZ[e], { ...o, b: true, anchor: "mitte", farbe: tinte }) + S.rect(x, y0 + kh, b, hoch, { d: .35 }) + S.rect(x, y0 + kh + hoch, b, zh, { d: .35 });
      if (zeigen && it.n[e]) { const q = menge(e, it.n[e], u, d, gross), t = q.svg(x + (b - q.w) / 2, y0 + kh + hoch - innen); svg += m === "zeichnen" ? `<g data-loes="1">${t}</g>` : t; }
      const vorn = es.slice(0, s + 1).every(a => !zf[a]);
      if (tafel && c.loes && !vorn) svg += txt(x + b / 2, y0 + kh + hoch + zh * .72, String(zf[e]), { ...o, anchor: "mitte", farbe: L });
      x += b;
    });
    if (!tafel) svg += S.rect(x0, y0, W, hoch, { d: .3, rx: 1.5, farbe: FARBE.hell });
    /* „Zahl: ____“ */
    const y = y0 + kh + hoch + zh + 8.2, lt = "Zahl: ", lw = txtBreite(lt, o), zw = Math.max(24, txtBreite(zahl(10 ** st - 1), o) + 6), xx = x0 + (W - lw - zw) / 2;
    svg += txt(xx, y, lt, o); if (m === "zeichnen") svg += txt(xx + lw, y, zahl(v), { ...o, b: true }); else svg += S.linie(xx + lw, y + 1, xx + lw + zw, y + 1, { d: .3 }) + (c.loes ? txt(xx + lw + zw / 2, y, zahl(v), { ...o, anchor: "mitte", farbe: L }) : "");
    if (!i) svg += `<rect data-bsp="1" x="${r2(x0)}" y="${r2(y0)}" width="${r2(W)}" height="${r2(H)}" fill="#fff" fill-opacity="0"/>`;
  });
  return { h: R.zeilen * (H + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (H + gap) - gap) };
}

/* Zwei Mengen, dazwischen ein Kreis für <, > oder = */
function vergleich(d, c, st) {
  const es = Array.from({ length: st }, (_, i) => st - 1 - i), gross = st === 4, r = 5.5, luft = 3; let u = einheit(d), b, h;
  const bau = n => { const l = es.filter(e => n[e]).map(e => menge(e, n[e], u, d, gross)); return { l, w: l.reduce((s, q) => s + q.w, 0) + luft * u * Math.max(0, l.length - 1), h: Math.max(0, ...l.map(q => q.h)) }; };
  for (let i = 0; i < 6; i++) { const a = d.items.flatMap(it => [bau(it.n), bau(it.b)]); b = Math.max(...a.map(q => q.w)) + 6; h = Math.max(...a.map(q => q.h)) + 5; if (2 * b + 2 * r + 8 <= c.w) break; u *= Math.max(.55, (c.w - 2 * r - 20) / (2 * b - 12)) * .99; }
  const W = 2 * b + 2 * r + 8, gap = 7, R = raster(d.items.length, c.w, W, gap); let svg = "";
  d.items.forEach((it, i) => {
    const p = R.pos(i), x0 = p.x + (R.zw - W) / 2, y0 = p.z * (h + gap);
    [it.n, it.b].forEach((n, s) => { const q = bau(n), xk = x0 + s * (b + 2 * r + 8); let x = xk + (b - q.w) / 2; svg += S.rect(xk, y0, b, h, { d: .3, rx: 1.5, farbe: FARBE.hell }); for (const t of q.l) { svg += t.svg(x, y0 + h - 2.5); x += t.w + luft * u; } });
    const cx = x0 + W / 2, cy = y0 + h / 2, a = wert(it.n), w = wert(it.b); svg += S.kreis(cx, cy, r, { d: .4 }) + (c.loes ? txt(cx, cy + 8 * .35, a < w ? "<" : a > w ? ">" : "=", { fam: c.fam, size: 8 / PT, b: true, anchor: "mitte", farbe: L }) : "");
    if (!i) svg += `<rect data-bsp="1" x="${r2(cx - r)}" y="${r2(cy - r)}" width="${2 * r}" height="${2 * r}" fill="#fff" fill-opacity="0"/>`;
  });
  return { h: R.zeilen * (h + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (h + gap) - gap) };
}

/* Merkbild: von jeder Stelle ein Teil, darunter Zahl und Name (oder Linien zum Beschriften) */
function uebersicht(d, c, st) {
  const n = st === 6 && d.mio ? 7 : st, gross = st === 4, es = Array.from({ length: n }, (_, i) => n - 1 - i), u = einheit(d) * 1.15, namen = d.namen !== false, wort = e => "1 " + NAMEN[e];
  const oz = { fam: c.fam, size: Math.min(c.size, 5 / PT), b: true }, on = { fam: c.fam, size: Math.min(c.size * .85, 4.2 / PT) }, breite = e => Math.max(mass(e, u, gross).w, txtBreite(wort(e), on), txtBreite(zahl(10 ** e), oz), namen ? 0 : 24) + 5;
  /* passt es nicht in eine Zeile, kommen die Einer, Zehner und Hunderter in die zweite */
  const zeilen = es.reduce((s, e) => s + breite(e), 0) <= c.w ? [es] : [es.filter(e => e > 2), es.filter(e => e < 3)].filter(l => l.length); let svg = "", y = 0; const br = [];
  for (const l of zeilen) {
    const sum = l.reduce((s, e) => s + breite(e), 0), f = Math.min(1, c.w / sum), rest = Math.min(12, Math.max(0, (c.w - sum * f) / l.length)), h = Math.max(...l.map(e => mass(e, u * f, gross).hh)); let x = (c.w - sum * f - rest * l.length) / 2;
    for (const e of l) { const b = breite(e) * f + rest, k = mass(e, u * f, gross), mi = x + b / 2, tinte = d.farben === "aus" ? FARBE.tinte : TON[e][3];
      svg += teil(e, mi - k.w / 2, y + h, u * f, d, gross) + txt(mi, y + h + 7, zahl(10 ** e), { ...oz, size: oz.size * f, anchor: "mitte", farbe: tinte });
      svg += namen ? txt(mi, y + h + 12.5, wort(e), { ...on, size: on.size * f, anchor: "mitte" }) : S.linie(mi - (b - 6) / 2, y + h + 17, mi + (b - 6) / 2, y + h + 17, { d: .3 }) + (c.loes ? txt(mi, y + h + 15.8, wort(e), { ...on, size: on.size * f, anchor: "mitte", farbe: L }) : ""); x += b; }
    y += h + (namen ? 14.5 : 18);
    if (l[l.length - 1] > 2 || (l[0] > 3 && zeilen.length < 2)) { svg += txt(c.w / 2, y + 3.8, KLEINER, { ...on, size: on.size * .8, anchor: "mitte", farbe: "#5d6873" }); y += 5; }
    br.push(y); y += 5;
  }
  return { h: y - 5, svg, br };
}
AB.B.wuerfelmaterial.stufen = { leicht: { stellen: "ZE", modus: "lesen" }, mittel: { stellen: "HZE", modus: "lesen" }, knifflig: { stellen: "HZE", modus: "buendeln" } };
})();
