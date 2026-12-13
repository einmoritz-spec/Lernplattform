/* Arbeitsblatt – Bild und Wort: Bildersätze (z. B. Gartengeräte) für Verbinden, Beschriften, Zeichnen, Auswählen, Lücken und Kärtchen */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein, lineatur, lineaturGroesse, LINEATUR, raster } = AB;
const L = FARBE.loes;

/* ---------- Bildersätze ----------
   w = Wort, a = Artikel, z = wofür (nur mit Beleg), f = Dateiname */
const SAETZE = AB.bildsaetze = AB.bildsaetze || {};
AB.bildsatz = (id, def) => { SAETZE[id] = def; };
AB.bildsatz("gartengeraete", {
  name: "Gartengeräte", ordner: "bilder/schulgarten/geraete/", quelle: "Abb. nach Lehnert u. a. 2016, S. 29",
  items: [
    { f: "spaten", w: "Spaten", a: "der", z: "Erde umgraben" },
    { f: "schaufel", w: "Schaufel", a: "die", z: "lockere Erde und Kompost umschichten" },
    { f: "grabegabel", w: "Grabegabel", a: "die", z: "Boden lockern" },
    { f: "mistgabel", w: "Mistgabel", a: "die", z: "Heu aufnehmen, Kompost umsetzen" },
    { f: "harke", w: "Harke", a: "die", z: "Beet vorbereiten, Erde fein krümeln" },
    { f: "grubber", w: "Grubber", a: "der", z: "Boden oben lockern" },
    { f: "kleiner-krail", w: "Krail", a: "der", z: "Boden lockern und zerkrümeln" },
    { f: "sauzahn", w: "Sauzahn", a: "der", z: "Boden tief lockern, ohne ihn umzudrehen" },
    { f: "buegelhacke", w: "Bügelhacke", a: "die", z: "jäten und Wege pflegen" },
    { f: "hacke", w: "Hacke", a: "die", z: "fest verwurzelte Pflanzen entfernen" },
    { f: "laubbesen", w: "Laubbesen", a: "der", z: "Laub zusammenfegen" },
    { f: "pflanzschaufel", w: "Pflanzschaufel", a: "die", z: "Pflanzen setzen" },
    { f: "pflanzschnur", w: "Pflanzschnur", a: "die", z: "gerade Beetreihen anlegen" },
    { f: "giesskanne", w: "Gießkanne", a: "die", z: "Pflanzen gießen" },
    { f: "gartenschere", w: "Gartenschere", a: "die", z: "dünne Zweige schneiden" },
    { f: "astschere", w: "Astschere", a: "die", z: "dicke Äste schneiden" },
    { f: "baumsaege", w: "Baumsäge", a: "die", z: "dicke Äste sägen" },
    { f: "handrechen", w: "Handrechen", a: "der" },
  ],
});
const satzVon = d => SAETZE[d.satz] || Object.values(SAETZE)[0];
const quelle = (s, it) => s.ordner + it.f + ".png";
AB.bildsatzBilder = () => Object.values(SAETZE).flatMap(s => s.items.map(it => ({ src: quelle(s, it), titel: it.w, such: (it.w + " " + s.name).toLowerCase() })));

const MODI = [
  ["verbinden", "Bild und Wort verbinden", "Verbinde das Bild mit dem passenden Wort.", "verbinden"],
  ["wofuer", "Wofür braucht man das?", "Wofür braucht man das? Verbinde.", "verbinden"],
  ["beschriften", "Bilder beschriften", "Wie heißt das? Schreibe das Wort unter das Bild.", "schreiben"],
  ["zeichnen", "Zum Wort zeichnen", "Lies das Wort. Male das passende Bild.", "malen"],
  ["bildwahl", "Richtiges Bild einkreisen", "Lies das Wort. Kreise das passende Bild ein.", "einkreisen"],
  ["wortwahl", "Richtiges Wort ankreuzen", "Wie heißt das? Kreuze das richtige Wort an.", "ankreuzen"],
  ["luecke", "Fehlende Buchstaben", "Setze die fehlenden Buchstaben ein.", "schreiben"],
  ["karten", "Kärtchen zum Ausschneiden", "Schneide die Karten aus.", "schneiden"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const ANW = MODI.map(m => m[2]);
const SYMS = MODI.map(m => m[3]);
const STD_GR = { verbinden: 24, wofuer: 18, beschriften: 30, zeichnen: 34, bildwahl: 22, wortwahl: 22, luecke: 28, karten: 42 };

/* ausgewählte Bilder: feste Auswahl, sonst der Zufall */
function auswahl(d) {
  const s = satzVon(d), passt = it => d.modus !== "wofuer" || it.z;
  const fest = s.items.filter(it => d.aus?.[it.f] && passt(it));
  const l = fest.length >= 2 ? fest : (d.zuf || []).map(f => s.items.find(it => it.f === f)).filter(it => it && passt(it));
  return l;
}
function ergaenze(d, l) {
  const s = satzVon(d);
  d.mix ||= []; while (d.mix.length < 40) d.mix.push(Math.random());
  d.abl ||= {}; d.pos ||= {};
  for (const it of l) {
    const andere = s.items.filter(x => x.f !== it.f).map(x => x.f);
    if (!d.abl[it.f] || d.abl[it.f].some(f => !andere.includes(f))) d.abl[it.f] = mischen(andere).slice(0, 2);
    if (d.pos[it.f] == null) d.pos[it.f] = Math.floor(Math.random() * 3);
  }
}
/* Reihenfolge innerhalb einer Gruppe mischen, ohne dass alles an seinem Platz bleibt */
function gemischt(idx, mix) {
  const o = [...idx].sort((a, b) => mix[a] - mix[b]), n = o.length;
  for (let r = 0; r < 4 && n > 1; r++) for (let i = 0; i < n; i++) if (o[i] === idx[i]) { const j = (i + 1) % n; [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}
const wort = (it, d) => d.artikel ? it.a + " " + it.w : it.w;
const zeige = (t, d) => d.gross === "gross" ? t.toUpperCase() : t;

/* ---------- Lücken ---------- */
const VOK = "aeiouäöüAEIOUÄÖÜ";
function lueckenVon(w, art, seed) {
  const b = [...w];
  if (art === "anfang") return b.map((_, i) => i === 0);
  if (art === "vokale") return b.map(ch => VOK.includes(ch));
  // zufällig: etwa jeder dritte Buchstabe, stabil pro Wort
  let h = seed; for (const ch of w) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  const buchst = b.map((ch, i) => /\p{L}/u.test(ch) ? i : -1).filter(i => i >= 0);
  const n = Math.max(1, Math.round(buchst.length / 3)), wahl = new Set();
  for (const i of buchst.map(i => [i, (h = (h * 7919 + 17) % 9973)]).sort((a, b) => a[1] - b[1]).slice(0, n)) wahl.add(i[0]);
  return b.map((_, i) => wahl.has(i));
}

baustein("bildwort", {
  name: "Bild und Wort", kat: "sache", such: "bild wort bilder verbinden beschriften zeichnen malen einkreisen ankreuzen memory kärtchen karten gartengeräte garten werkzeug wortschatz bildkarten",
  ic: "M3 4h8v8H3zM5.5 9.5l1.5-2 2 2.5M14 6h7M14 9h5M3 16h18M3 20h12",
  neu: () => ({ anw: ANW[0], sym: ["verbinden"], satz: "gartengeraete", modus: "verbinden", n: 6, aus: {}, artikel: false, speicher: true, luecken: "vokale", kart: "paare", gr: 0, gross: "normal" }),
  anw: ANW[0],
  f: [
    { t: "wahl", k: "satz", l: "Bilder", o: Object.entries(SAETZE).map(([k, v]) => [k, v.name]), gen: true, wenn: () => Object.keys(SAETZE).length > 1 },
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 18, gen: true, wenn: d => !Object.values(d.aus || {}).filter(Boolean).length },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "mehr", k: "aus", l: "Bestimmte Bilder (sonst zufällig)", o: Object.values(SAETZE).flatMap(x => x.items.map(it => [it.f, it.w])) },
    { t: "an", k: "artikel", l: "Mit Artikel (der, die, das)", wenn: d => d.modus !== "wofuer" },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: d => d.modus === "beschriften" },
    { t: "wahl", k: "luecken", l: "Lücken", o: [["vokale", "Selbstlaute"], ["anfang", "Anfangsbuchstabe"], ["zufall", "Zufällig"]], wenn: d => d.modus === "luecke" },
    { t: "wahl", k: "kart", l: "Karten", o: [["paare", "Bild- und Wortkarten"], ["mitwort", "Bild mit Wort"], ["bild", "Nur Bilder"]], wenn: d => d.modus === "karten" },
    { t: "wahl", k: "gross", l: "Schreibweise", o: [["normal", "Normal"], ["gross", "GROSSBUCHSTABEN"]], wenn: d => d.modus !== "wofuer" },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "beschriften" },
    { t: "zahl", k: "gr", l: "Bildgröße (mm)", min: 12, max: 60, step: 2 },
  ],
  gen(d) {
    const s = satzVon(d), pool = s.items.filter(it => d.modus !== "wofuer" || it.z);
    const n = Math.max(2, Math.min(pool.length, +d.n || 6));
    d.zuf = mischen(pool).slice(0, n).map(it => it.f);
    d.mix = Array.from({ length: 40 }, () => Math.random()); d.abl = {}; d.pos = {};
    const m = MODUS[d.modus] || MODI[0];
    if (!d.anw || ANW.includes(d.anw)) d.anw = m[2];
    if (!+d.gr || Object.values(STD_GR).includes(+d.gr)) d.gr = STD_GR[m[0]];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
  },
  render(d, c) {
    const s = satzVon(d), l = auswahl(d);
    if (l.length < 2) { this.gen(d); return this.render(d, c); }
    ergaenze(d, l);
    const g = +d.gr || STD_GR[d.modus] || 24, src = it => quelle(s, it);
    const fn = MODUS[d.modus] ? R[d.modus] : R.verbinden;
    return fn(d, c, l, g, src, s);
  },
});

/* ---------- Darstellungen ---------- */
const bild = (src, x, y, w, h = w) => S.bild(src, x, y, w, h);
const fsz = c => c.size * PT; // Schrifthöhe in mm
const R = {
  /* Bilder oben, Wörter unten, verbinden */
  verbinden(d, c, l, g, src) {
    const o = { fam: c.fam, size: c.size }, ww = Math.max(...l.map(it => txtBreite(zeige(wort(it, d), d), o)));
    const zelle = Math.max(g + 4, ww + 5), k0 = Math.max(2, Math.min(l.length, 6, Math.floor(c.w / zelle)));
    const baender = Math.ceil(l.length / k0), k = Math.ceil(l.length / baender), luecke = Math.max(18, g * .8);
    let y = 0, svg = ""; const br = [];
    for (let b = 0; b < baender; b++) {
      const idx = l.map((_, i) => i).slice(b * k, b * k + k), n = idx.length, cw = c.w / Math.max(n, Math.min(k, l.length));
      const x0 = (c.w - n * cw) / 2, ord = gemischt(idx, d.mix);
      const yP = y, yD1 = y + g + 2.2, yD2 = yD1 + luecke, yW = yD2 + 2.5 + fsz(c) * 1.05;
      const pos = {};
      idx.forEach((i, j) => { const cx = x0 + (j + .5) * cw; svg += bild(src(l[i]), cx - g / 2, yP, g) + S.kreis(cx, yD1, 1, { fill: FARBE.linie, farbe: "none" }); pos[i] = cx; });
      ord.forEach((i, j) => { const cx = x0 + (j + .5) * cw; svg += S.kreis(cx, yD2, 1, { fill: FARBE.linie, farbe: "none" }) + txt(cx, yW, zeige(wort(l[i], d), d), { ...o, anchor: "mitte" });
        if (c.loes) svg += S.linie(pos[i], yD1 + 1.4, cx, yD2 - 1.4, { farbe: L, d: .45 }); });
      y = yW + fsz(c) * .45 + 6; br.push(y - 6);
    }
    return { h: y - 6, svg, br };
  },
  /* Bild mit Namen links, Verwendung rechts */
  wofuer(d, c, l, g, src) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: c.size * .92 };
    const nw = Math.max(...l.map(it => txtBreite(it.w, o))), lw = g + 2.5 + nw, luecke = Math.max(20, Math.min(40, c.w * .14));
    const ux = lw + 3 + luecke + 3, uw = Math.max(30, c.w - ux);
    const tex = l.map(it => satz(it.z, { w: uw, ...os, x0: ux, y0: 0 }));
    const rh = Math.max(g, ...tex.map(t => t.h)) + 3.5;
    const ord = gemischt(l.map((_, i) => i), d.mix);
    let svg = ""; const br = [];
    l.forEach((it, i) => {
      const y = i * rh, cy = y + g / 2;
      svg += bild(src(it), 0, y, g) + txt(g + 2.5, cy + fsz(c) * .33, it.w, o) + S.kreis(lw + 3, cy, 1, { fill: FARBE.linie, farbe: "none" });
      const j = ord[i], t = tex[j], ty = y + (g - t.h) / 2;
      svg += S.kreis(ux - 3, cy, 1, { fill: FARBE.linie, farbe: "none" }) + `<g transform="translate(0 ${r2(ty)})">${t.svg}</g>`;
      br.push(y + rh);
    });
    if (c.loes) l.forEach((_, i) => { const j = ord.indexOf(i); svg += S.linie(lw + 4.4, i * rh + g / 2, ux - 4.4, j * rh + g / 2, { farbe: L, d: .45 }); });
    return { h: l.length * rh - 3.5, svg, br };
  },
  /* Bild mit Schreiblinie */
  beschriften(d, c, l, g, src) {
    const art = d.lin && LINEATUR[d.lin] ? d.lin : c.lin, gs = lineaturGroesse(art, c.fam, c.size);
    const ww = Math.max(...l.map(it => txtBreite(zeige(wort(it, d), d), { fam: c.fam, size: gs })));
    const L0 = LINEATUR[art], hx = L0.sys && AB.hausAn(art) ? L0.sys[1] * 1.5 + 1.2 : 0;
    const zw = Math.max(g + 6, ww + 10 + hx), R0 = raster(l.length, c.w, zw, 8);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) {
      const ws = gemischt(l.map((_, i) => i), d.mix).map(i => zeige(wort(l[i], d), d)), o = { fam: c.fam, size: c.size }, abst = 9;
      const reihen = [[]]; let bx = 0;
      for (const w of ws) { const b = txtBreite(w, o); if (bx && bx + abst + b > c.w - 10) { reihen.push([]); bx = 0; } reihen[reihen.length - 1].push([w, b]); bx += (bx ? abst : 0) + b; }
      const lh = fsz(c) * 1.75, hh = reihen.length * lh + 3.5;
      svg += S.rect(.2, .2, c.w - .4, hh, { farbe: FARBE.hell, rx: 2.5, d: .35 });
      reihen.forEach((r, z) => { const ges = r.reduce((s2, [, b]) => s2 + b, 0) + abst * (r.length - 1); let x = (c.w - ges) / 2;
        for (const [w, b] of r) { svg += txt(x, 1.75 + z * lh + lh * .5 + fsz(c) * .38, w, o); x += b + abst; } });
      y = hh + 5;
    }
    const Lz = lineatur(art, R0.zw, 1), zh = g + 2 + Lz.h;
    for (let z = 0; z < R0.zeilen; z++) br.push(y + z * (zh + 6) + zh);
    l.forEach((it, i) => {
      const p = R0.pos(i), x = p.x, yy = y + p.z * (zh + 6);
      svg += bild(src(it), x + (R0.zw - g) / 2, yy, g) + `<g transform="translate(${r2(x)} ${r2(yy + g + 2)})">${Lz.svg}</g>`;
      if (c.loes) svg += txt(x + hx + (R0.zw - hx) / 2, yy + g + 2 + Lz.grund[0], zeige(wort(it, d), d), { fam: c.fam, size: gs, farbe: L, anchor: "mitte" });
    });
    return { h: y + R0.zeilen * (zh + 6) - 6, svg, br };
  },
  /* leerer Rahmen mit Wort darunter – Lösung: das Bild */
  zeichnen(d, c, l, g, src) {
    const o = { fam: c.fam, size: c.size * 1.1 }, ww = Math.max(...l.map(it => txtBreite(zeige(wort(it, d), d), o)));
    const zw = Math.max(g + 2, ww + 4), R0 = raster(l.length, c.w, zw, 6), zh = g + 3 + fsz(c) * 1.4;
    let svg = ""; const br = [];
    for (let z = 0; z < R0.zeilen; z++) br.push(z * (zh + 6) + zh);
    l.forEach((it, i) => {
      const p = R0.pos(i), cx = p.x + R0.zw / 2, y = p.z * (zh + 6);
      svg += S.rect(cx - g / 2, y, g, g, { rx: 2, d: .35, farbe: FARBE.hell });
      if (c.loes) svg += `<g opacity=".9">${bild(src(it), cx - g / 2 + 2, y + 2, g - 4)}</g>`;
      svg += txt(cx, y + g + 3 + fsz(c) * 1.1, zeige(wort(it, d), d), { ...o, anchor: "mitte" });
    });
    return { h: R0.zeilen * (zh + 6) - 6, svg, br };
  },
  /* Wort und drei Bilder – richtiges einkreisen */
  bildwahl(d, c, l, g, src, s) {
    const o = { fam: c.fam, size: c.size }, ww = Math.max(...l.map(it => txtBreite(zeige(wort(it, d), d), o))) + 8;
    const zw = ww + 3 * (g + 4), R0 = raster(l.length, c.w, zw, 12), zh = g + 2;
    let svg = ""; const br = [];
    for (let z = 0; z < R0.zeilen; z++) br.push(z * (zh + 5) + zh);
    l.forEach((it, i) => {
      const p = R0.pos(i), x = p.x, y = p.z * (zh + 5) + 1, cy = y + g / 2;
      const off = (R0.zw - zw) / 2;
      svg += txt(x + off, cy + fsz(c) * .33, zeige(wort(it, d), d), o);
      const drei = [...d.abl[it.f]]; drei.splice(d.pos[it.f], 0, it.f);
      const sx = x + off + ww;
      drei.forEach((f, j) => {
        const bx = sx + j * (g + 4); svg += bild(src(s.items.find(x => x.f === f)), bx, y, g);
        if (c.loes && f === it.f) svg += `<ellipse cx="${r2(bx + g / 2)}" cy="${r2(cy)}" rx="${r2(g * .58)}" ry="${r2(g * .56)}" fill="none" stroke="${L}" stroke-width=".5"/>`;
      });
    });
    return { h: R0.zeilen * (zh + 5) - 5, svg, br };
  },
  /* Bild und drei Wörter – richtiges ankreuzen */
  wortwahl(d, c, l, g, src, s) {
    const o = { fam: c.fam, size: c.size }, alle = l.flatMap(it => [it, ...d.abl[it.f].map(f => s.items.find(x => x.f === f))]);
    const ww = Math.max(...alle.map(it => txtBreite(zeige(wort(it, d), d), o)));
    const zw = g + 4 + 6 + ww + 2, R0 = raster(l.length, c.w, zw, 8), lh = Math.max(g / 3, fsz(c) * 1.75), zh = Math.max(g, 3 * lh);
    let svg = ""; const br = [];
    for (let z = 0; z < R0.zeilen; z++) br.push(z * (zh + 6) + zh);
    l.forEach((it, i) => {
      const p = R0.pos(i), x = p.x + (R0.zw - zw) / 2, y = p.z * (zh + 6);
      svg += bild(src(it), x, y + (zh - g) / 2, g);
      const drei = [...d.abl[it.f]]; drei.splice(d.pos[it.f], 0, it.f);
      drei.forEach((f, j) => {
        const yy = y + (zh - 3 * lh) / 2 + j * lh + lh / 2, bx = x + g + 4;
        svg += S.rect(bx, yy - 1.8, 3.6, 3.6, { d: .3, rx: .4 }) + txt(bx + 6, yy + fsz(c) * .33, zeige(wort(s.items.find(x => x.f === f), d), d), o);
        if (c.loes && f === it.f) svg += `<path d="M${r2(bx + .5)} ${r2(yy - 1.3)}l2.6 2.6M${r2(bx + 3.1)} ${r2(yy - 1.3)}l-2.6 2.6" stroke="${L}" stroke-width=".55" fill="none"/>`;
      });
    });
    return { h: R0.zeilen * (zh + 6) - 6, svg, br };
  },
  /* Bild und Wort mit Lücken */
  luecke(d, c, l, g, src) {
    const gs = c.size * 1.25, o = { fam: c.fam, size: gs }, extra = 1.6;
    const lb = ch => Math.max(txtBreite(ch, o), txtBreite("a", o)) + extra * 2;
    const breite = it => { const w = zeige(it.w, d), lk = lueckenVon(w, d.luecken, 7); return (d.artikel ? txtBreite(it.a + " ", o) : 0) + [...w].reduce((s, ch, i) => s + (lk[i] ? lb(ch) + 1.6 : txtBreite(ch, o)), 0); };
    const ww = Math.max(...l.map(breite)), zw = Math.max(g + 4, ww + 6), R0 = raster(l.length, c.w, zw, 6), zh = g + 3 + gs * PT * 1.5;
    let svg = ""; const br = [];
    for (let z = 0; z < R0.zeilen; z++) br.push(z * (zh + 6) + zh);
    l.forEach((it, i) => {
      const p = R0.pos(i), cx = p.x + R0.zw / 2, y = p.z * (zh + 6), w = zeige(it.w, d), lk = lueckenVon(w, d.luecken, 7);
      svg += bild(src(it), cx - g / 2, y, g);
      const base = y + g + 3 + gs * PT * 1.05;
      let x = cx - breite(it) / 2;
      if (d.artikel) { svg += txt(x, base, it.a, o); x += txtBreite(it.a + " ", o); }
      [...w].forEach((ch, k) => {
        const b = txtBreite(ch, o);
        if (lk[k]) { const bb = lb(ch); x += .8; svg += S.linie(x, base + .9, x + bb, base + .9, { d: .35 }); if (c.loes) svg += txt(x + (bb - b) / 2, base, ch, { ...o, farbe: L }); x += bb + .8; }
        else { svg += txt(x, base, ch, o); x += b; }
      });
    });
    return { h: R0.zeilen * (zh + 6) - 6, svg, br };
  },
  /* Kärtchen zum Ausschneiden (Memory, Bildkarten) */
  karten(d, c, l, g, src) {
    const k = g, sp = Math.max(1, Math.floor(c.w / k)), x0 = (c.w - sp * k) / 2, o = { fam: c.fam, size: Math.min(c.size * 1.35, k * .9) };
    const karten = d.kart === "paare" ? l.flatMap(it => [{ it, bild: true }, { it, wort: true }]) : l.map(it => ({ it, bild: true, mit: d.kart === "mitwort" }));
    const zeilen = Math.ceil(karten.length / sp);
    let svg = ""; const br = [];
    karten.forEach((ka, i) => {
      const x = x0 + (i % sp) * k, y = Math.floor(i / sp) * k, t = zeige(wort(ka.it, d), d);
      if (ka.bild) { const bg = ka.mit ? k * .62 : k * .78; svg += bild(src(ka.it), x + (k - bg) / 2, y + (ka.mit ? k * .08 : (k - bg) / 2), bg); if (ka.mit) svg += txt(x + k / 2, y + k * .9, t, { ...o, size: Math.min(o.size, (k - 8) / Math.max(1, txtBreite(t, { ...o, size: 1 }))), anchor: "mitte" }); }
      else { const sz = Math.min(o.size, (k - 9) / Math.max(1, txtBreite(t, { ...o, size: 1 }))); svg += txt(x + k / 2, y + k / 2 + sz * PT * .35, t, { ...o, size: sz, anchor: "mitte" }); }
    });
    // Schneidelinien
    const n = karten.length, voll = n % sp || sp;
    for (let z = 0; z <= zeilen; z++) { const bisSp = z === zeilen ? voll : z === 0 ? Math.min(sp, n) : sp; svg += S.linie(x0, z * k, x0 + bisSp * k, z * k, { strich: "1.5 1", d: .3, farbe: FARBE.grau }); }
    for (let s2 = 0; s2 <= Math.min(sp, n); s2++) { const tief = s2 <= voll ? zeilen : zeilen - 1; svg += S.linie(x0 + s2 * k, 0, x0 + s2 * k, tief * k, { strich: "1.5 1", d: .3, farbe: FARBE.grau }); }
    for (let z = 0; z < zeilen; z++) br.push((z + 1) * k);
    return { h: zeilen * k, svg, br };
  },
};
AB.lueckenVon = lueckenVon;
})();
