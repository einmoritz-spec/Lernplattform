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
  name: "Gartengeräte", kat: "Schulgarten", ordner: "bilder/schulgarten/geraete/", quelle: "Abb. nach Lehnert u. a. 2016, S. 29",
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
/* Symbole für ruhige Sitzpositionen (Praxis Grundschule 4/2025, „Zauberhafter Schulstart“, L2) – einzeln aus der Kopiervorlage ausgeschnitten;
   b = Beschreibung wie auf dem Blatt. Die Symbole sind Signalkarten für Sitzhaltungen, kein Wortschatz:
   Verbinden, Beschriften, Lücken usw. ergeben damit keinen Sinn → nur Kärtchen (modi), Voreinstellung wie die Symbolkarten (vor) */
AB.bildsatz("sitzpositionen", {
  name: "Ruhige Sitzpositionen", kat: "Schulstart", ordner: "bilder/praxis/sitzpositionen/", endung: ".webp", quelle: "Praxis Grundschule 4/2025, L2",
  modi: ["karten"], vor: { kart: "mitwort", spalten: "2", gr: 70 },
  items: [
    { f: "brezel", w: "Brezel", a: "die", b: "Die Kinder legen ihre Materialien weg, verschränken die Arme zu einer Brezel und schauen zur Lehrkraft." },
    { f: "kugelfisch", w: "Kugelfisch", a: "der", b: "Die Kinder blasen ihre Backen auf und unterbrechen somit sofort das Gespräch." },
    { f: "sattel", w: "Sattel", a: "der", b: "Die Kinder setzen sich auf ihre Hände und schauen zur Lehrkraft." },
    { f: "liegestuhl", w: "Liegestuhl", a: "der", b: "Die Kinder verschränken die Hände hinter dem Kopf und lehnen sich auf ihrem Stuhl zurück." },
    { f: "schluessel", w: "Schlüssel", a: "der", b: "Die Kinder sperren mit einem imaginären Schlüssel den Mund zu und sind ganz leise." },
    { f: "eiswuerfel", w: "Eiswürfel", a: "der", b: "Die Kinder „frieren ein“ und dürfen sich nicht mehr bewegen." },
  ],
});
/* Text an Leerzeichen oder Bindestrich in 2 oder 3 Zeilen teilen; je Zeilenzahl die Teilung mit der kürzesten längsten Zeile */
const zeilenTeilen = t => {
  const st = []; for (let i = 1; i < t.length - 1; i++) if (t[i] === " " || t[i - 1] === "-") st.push(i);
  const breit = z => Math.max(...z.map(x => txtBreite(x, { size: 1 })));
  const cut = (pos) => { const z = []; let a = 0; for (const p of pos) { z.push(t.slice(a, p).trim()); a = p; } z.push(t.slice(a).trim()); return z; };
  const out = [];
  for (const n of [2, 3]) {
    let best = null;
    const probe = pos => { const z = cut(pos), m = breit(z); if (!best || m < best.m) best = { z, m }; };
    if (n === 2) st.forEach(p => probe([p])); else st.forEach((p, a) => st.slice(a + 1).forEach(q => probe([p, q])));
    if (best) out.push(best.z);
  }
  return out;
};
const satzVon = d => SAETZE[d.satz] || Object.values(SAETZE)[0];
/* Bildersätze mit festen Aufgabenarten (modi): andere Aufgaben gar nicht erst anbieten bzw. auf die erlaubte umstellen */
const modusPruefen = d => { const s = satzVon(d); if (s.modi && !s.modi.includes(d.modus)) { d.modus = s.modi[0]; Object.assign(d, s.vor || {}); } };
AB.bildsatzStart = id => { const s = SAETZE[id]; return { satz: id, modus: s?.modi?.[0] || "verbinden", ...(s?.modi ? s.vor || {} : {}) }; };
const quelle = (s, it) => s.ordner + it.f + (s.endung || ".webp");
AB.bildsatzBilder = () => Object.values(SAETZE).flatMap(s => s.items.map(it => ({ src: quelle(s, it), titel: it.w, such: (it.w + " " + s.name).toLowerCase() })));

const MODI = [
  ["verbinden", "Bild und Wort verbinden", "Verbinde das Bild mit dem passenden Wort.", "verbinden", "M5 4.6a1.4 1.4 0 1 0 .01 0M19 16.6a1.4 1.4 0 1 0 .01 0M7.2 7.1C10.5 8.8 14 14 16.8 16"],
  ["wofuer", "Wofür braucht man das?", "Wofür braucht man das? Verbinde.", "verbinden", "M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"],
  ["beschriften", "Bilder beschriften", "Wie heißt das? Schreibe das Wort unter das Bild.", "schreiben", "M4 4h7v7H4zM4 16h16M4 20h16M14 6h6M14 9h4"],
  ["zeichnen", "Zum Wort zeichnen", "Lies das Wort. Male das passende Bild.", "malen", "M4 4h16v12H4zM8 20h8M15 7l-5 5-1 2 2-1 5-5z"],
  ["bildwahl", "Richtiges Bild einkreisen", "Lies das Wort. Kreise das passende Bild ein.", "einkreisen", "M3 12a5 4 0 1 0 10 0 5 4 0 0 0-10 0M15 9h6v6h-6z"],
  ["wortwahl", "Richtiges Wort ankreuzen", "Wie heißt das? Kreuze das richtige Wort an.", "ankreuzen", "M3 5h7v7H3zM13 5h3v3h-3zM13 11h3v3h-3zM13 17h3v3h-3zM18 6.5h3M18 12.5h3M18 18.5h3"],
  ["luecke", "Fehlende Buchstaben", "Setze die fehlenden Buchstaben ein.", "schreiben", "M3 4h8v8H3zM3 18h3M8 18h2M12 18h3M17 18h4"],
  ["karten", "Kärtchen zum Ausschneiden", "", "schneiden", "M3 4h8v8H3zM13 4h8v8h-8zM3 14h8v6H3zM13 14h8v6h-8z"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const ANW = [...MODI.map(m => m[2]).filter(Boolean), "Schneide die Karten aus."];   // frühere Voreinstellung der Kärtchen
const SYMS = MODI.map(m => m[3]);
const STD_GR = { verbinden: 20, wofuer: 18, beschriften: 30, zeichnen: 34, bildwahl: 22, wortwahl: 22, luecke: 28, karten: 42 };
const passt = d => it => d.modus !== "wofuer" || it.z;
const pool = d => satzVon(d).items.filter(passt(d)).map(it => it.f);
const finde = (s, f) => s.items.find(it => it.f === f);
const auswahl = d => { const s = satzVon(d); return (d.items || []).map(f => finde(s, f)).filter(it => it && passt(d)(it)); };

/* Ablenker und Positionen ergänzen (für fest gewählte oder per Rechtsklick geänderte Listen) */
function ergaenze(d, l) {
  const s = satzVon(d);
  d.mix ||= []; while (d.mix.length < 40) d.mix.push(Math.random());
  d.abl ||= {}; d.pos ||= {};
  for (const it of l) {
    const andere = s.items.filter(x => x.f !== it.f).map(x => x.f);
    if (!d.abl[it.f] || d.abl[it.f].length < 3 || d.abl[it.f].some(f => !andere.includes(f))) d.abl[it.f] = mischen(andere).slice(0, 3);
    if (d.pos[it.f] == null) d.pos[it.f] = Math.random();
  }
}
const wahlen = d => Math.max(2, Math.min(4, +d.wahlen || 3));
function optionen(d, it) { const k = wahlen(d), o = d.abl[it.f].slice(0, k - 1); o.splice(Math.floor(d.pos[it.f] * k), 0, it.f); return o; }
/* Reihenfolge mischen, möglichst ohne dass etwas an seinem Platz bleibt */
function gemischt(idx, mix) {
  const o = [...idx].sort((a, b) => mix[a] - mix[b]), n = o.length;
  for (let r = 0; r < 4 && n > 1; r++) for (let i = 0; i < n; i++) if (o[i] === idx[i]) { const j = (i + 1) % n; [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}
const wort = (it, d) => d.artikel ? it.a + " " + it.w : it.w;
const zeige = (t, d) => d.gross === "gross" ? t.toUpperCase() : t;
const W = (it, d) => zeige(wort(it, d), d);

/* ---------- Lücken ---------- */
const VOK = "aeiouäöüAEIOUÄÖÜ";
function lueckenVon(w, art, seed) {
  const b = [...w];
  if (art === "anfang") return b.map((_, i) => i === 0);
  if (art === "vokale") return b.map(ch => VOK.includes(ch));
  let h = seed; for (const ch of w) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  const buchst = b.map((ch, i) => /\p{L}/u.test(ch) ? i : -1).filter(i => i >= 0);
  const n = Math.max(1, Math.round(buchst.length / 3)), wahl = new Set();
  for (const i of buchst.map(i => [i, (h = (h * 7919 + 17) % 9973)]).sort((a, b) => a[1] - b[1]).slice(0, n)) wahl.add(i[0]);
  return b.map((_, i) => wahl.has(i));
}

/* Raster mit fester oder automatischer Spaltenzahl */
function gitter(n, w, zw, gap, sp) {
  // automatisch: Spalten gleichmäßig verteilen (6 bei Platz für 4 → 3 + 3), ohne zusätzliche Zeile
  if (!+sp) { const spMax = Math.max(1, Math.min(n, Math.floor((w + gap) / (zw + gap)))); sp = AB.gleichVerteilt(n, spMax); }
  else sp = +sp;
  const cw = (w - (sp - 1) * gap) / sp;
  return { sp, zw: cw, zeilen: Math.ceil(n / sp), pos: i => ({ x: (i % sp) * (cw + gap) + AB.restVersatz(n, sp, i, cw + gap), z: Math.floor(i / sp) }) };
}
/* unsichtbare Trefferfläche: Rechtsklick → „Dieses Element entfernen“ */
const hit = (i, x, y, w, h) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(1, w))}" height="${r2(Math.max(1, h))}" fill="#fff" fill-opacity="0"/>`;

/* Verbinden und Wofür stehen immer als Liste untereinander (Bilder links, Wörter rechts) – dort gibt es keine Spaltenwahl */
const SP = { t: "wahl", k: "spalten", l: "Pro Zeile", wenn: d => !["verbinden", "wofuer"].includes(d.modus), o: [["0", "Auto"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]] };
const ist = (...m) => d => m.includes(d.modus);

baustein("bildwort", {
  blatt: b => b.modus === "karten" ? AB.BOGEN_BLATT(6) : null,
  name: "Bild und Wort", kat: "sache", versteckt: true, such: "bild wort bilder verbinden beschriften zeichnen malen einkreisen ankreuzen memory kärtchen karten gartengeräte garten werkzeug wortschatz bildkarten",
  ic: "M3 4h8v8H3zM5.5 9.5l1.5-2 2 2.5M14 6h7M14 9h5M3 16h18M3 20h12",
  neu: () => ({ anw: ANW[0], sym: ["verbinden"], satz: "gartengeraete", modus: "verbinden", n: 6, items: [], fest: false, artikel: false, speicher: true, luecken: "vokale", kart: "paare", gr: 0, gross: "normal",
    spalten: "0", anordnung: "oben", lage: "unter", zeilen: 1, wahlen: 3, wortPos: "unten", rahmen: true, name: true }),
  anw: ANW[0],
  f: [
    { t: "katwahl", k: "satz", l: "Bilder", get o() { const g = {}; for (const [k, v] of Object.entries(SAETZE)) if (!AB.bildsatzAus?.(k, v)) (g[v.kat || "Weitere"] ||= []).push([k, v.name]); return Object.entries(g); }, gen: true, wenn: () => Object.keys(SAETZE).length > 1 },
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true, wenn: d => !satzVon(d).modi },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 18, gen: true },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "eigen", k: "items", l: "Bilder auswählen", html: d => { const s = satzVon(d), an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="items">${s.items.filter(passt(d)).map(it => `<button data-v="${it.f}" class="${an.has(it.f) ? "an" : ""}">${it.w}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true },
    SP,
    { t: "wahl", k: "lage", l: "Schreiblinie", o: [["unter", "Unter dem Bild"], ["neben", "Neben dem Bild"]], wenn: ist("beschriften") },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen", min: 1, max: 6, wenn: ist("beschriften") },
    { t: "lin", k: "lin", l: "Lineatur", wenn: ist("beschriften") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("beschriften", "luecke", "zeichnen") },
    { t: "wahl", k: "wahlen", l: "Auswahl", o: [["2", "2"], ["3", "3"], ["4", "4"]], wenn: ist("bildwahl", "wortwahl") },
    { t: "wahl", k: "wortPos", l: "Wort", o: [["unten", "Unter dem Rahmen"], ["oben", "Über dem Rahmen"]], wenn: ist("zeichnen") },
    { t: "an", k: "rahmen", l: "Rahmen zum Malen", standard: true, wenn: ist("zeichnen") },
    { t: "an", k: "name", l: "Namen beim Bild zeigen", standard: true, wenn: ist("wofuer") },
    { t: "wahl", k: "luecken", l: "Lücken", o: [["vokale", "Selbstlaute"], ["anfang", "Anfangsbuchstabe"], ["zufall", "Zufällig"]], wenn: ist("luecke") },
    { t: "wahl", k: "kart", l: "Karten", o: [["paare", "Bild- und Wortkarten"], ["mitwort", "Bild mit Wort"], ["bild", "Nur Bilder"]], wenn: ist("karten") },
    { t: "an", k: "artikel", l: "Mit Artikel (der, die, das)", wenn: d => d.modus !== "wofuer" },
    { t: "wahl", k: "gross", l: "Schreibweise", o: [["normal", "Normal"], ["gross", "GROSSBUCHSTABEN"]], wenn: d => d.modus !== "wofuer" },
    { t: "zahl", k: "gr", l: "Bildgröße (mm)", min: 12, max: 70, step: 2 },
  ],
  gen(d) {
    modusPruefen(d);
    const s = satzVon(d), p = pool(d), m = MODUS[d.modus] || MODI[0];
    const sig = JSON.stringify([d.items, d.modus, d.satz, +d.n, !!d.fest]);
    const nochmal = sig === d._sig;                           // nichts geändert → „Neu mischen“
    let l = (d.items || []).filter(f => p.includes(f));
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.fest = true; // Bilder selbst gewählt
    const n = Math.max(1, Math.min(p.length, +d.n || 6));
    if (!l.length || (nochmal && !d.fest)) l = mischen(p).slice(0, n);
    else {
      if (nochmal) l = mischen(l);
      if (d._n != null && +d.n !== d._n) { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(p.filter(f => !l.includes(f))).slice(0, n - l.length)]; }
    }
    d.items = l; d.n = l.length;
    if (nochmal || !d.mix) { d.mix = Array.from({ length: 40 }, () => Math.random()); d.abl = {}; d.pos = {}; }
    ergaenze(d, l.map(f => finde(s, f)));
    if (!d.anw || ANW.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    if (!+d.gr || [...Object.values(STD_GR), 24].includes(+d.gr)) d.gr = STD_GR[m[0]];   // 24 = frühere Voreinstellung „Bilder oben“
    d._items = [...d.items]; d._n = d.n; d._sig = JSON.stringify([d.items, d.modus, d.satz, +d.n, !!d.fest]);
  },
  render(d, c) {
    const s = satzVon(d);
    if (s.modi && !s.modi.includes(d.modus)) { delete d._sig; this.gen(d); }
    if (!pool(d).length) return { h: 10, svg: txt(0, 6, "Zu diesen Bildern gibt es keine Angabe, wofür man sie braucht.", { fam: c.fam, size: c.size * .85, farbe: FARBE.grau }), br: [] };
    if (!Array.isArray(d.items) || !d.items.length) this.gen(d);
    else if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) { // per Rechtsklick entfernt
      d.fest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; d._sig = JSON.stringify([d.items, d.modus, d.satz, +d.n, !!d.fest]); }
    const l = auswahl(d);
    if (!l.length) { delete d._sig; d.items = []; this.gen(d); return this.render(d, c); }
    ergaenze(d, l);
    const g = +d.gr || STD_GR[d.modus] || 24, src = it => quelle(s, it);
    return (R[d.modus] || R.verbinden)(d, c, l, g, src, s);
  },
});

/* ---------- Darstellungen ---------- */
const bild = (src, x, y, w, h = w) => S.bild(src, x, y, w, h);
const fsz = c => c.size * PT;
const punkt = (x, y) => S.kreis(x, y, 1, { fill: FARBE.linie, farbe: "none" });
/* Wörterkasten über der Aufgabe */
function speicher(d, c, l) {
  const ws = gemischt(l.map((_, i) => i), d.mix).map(i => W(l[i], d)), o = { fam: c.fam, size: c.size }, abst = 9;
  const reihen = [[]]; let bx = 0;
  for (const w of ws) { const b = txtBreite(w, o); if (bx && bx + abst + b > c.w - 10) { reihen.push([]); bx = 0; } reihen[reihen.length - 1].push([w, b]); bx += (bx ? abst : 0) + b; }
  const lh = fsz(c) * 1.75, hh = reihen.length * lh + 3.5;
  let svg = S.rect(.2, .2, c.w - .4, hh, { farbe: FARBE.hell, rx: 2.5, d: .35 });
  reihen.forEach((r, z) => { const ges = r.reduce((s2, [, b]) => s2 + b, 0) + abst * (r.length - 1); let x = (c.w - ges) / 2;
    for (const [w, b] of r) { svg += txt(x, 1.75 + z * lh + lh * .5 + fsz(c) * .38, w, o); x += b + abst; } });
  return { svg, h: hh + 5 };
}
const R = {
  /* immer Bilder links, Wörter rechts, untereinander – so lässt sich die Liste beliebig verlängern */
  verbinden(d, c, l, g, src) { return R.liste(d, c, l, g, src, it => W(it, d), false); },
  wofuer(d, c, l, g, src) { return R.liste(d, c, l, g, src, it => it.z, d.name !== false); },
  /* Bilder links (optional mit Namen), rechts gemischte Texte */
  liste(d, c, l, g, src, rechts, mitName) {
    const o = { fam: c.fam, size: c.size }, os = d.modus === "wofuer" ? { fam: c.fam, size: c.size * .95 } : o;
    const nw = mitName && d.modus === "wofuer" ? Math.max(...l.map(it => txtBreite(W(it, d), o))) + 2.5 : 0, lw = g + nw, luecke = Math.max(20, Math.min(40, c.w * .14));
    const ux = lw + 3 + luecke + 3, uw = Math.max(30, c.w - ux);
    const tex = l.map(it => satz(rechts(it), { w: uw, ...os, x0: ux, y0: 0 }));
    const rh = Math.max(g, ...tex.map(t => t.h)) + 3.5, ord = gemischt(l.map((_, i) => i), d.mix);
    let svg = ""; const br = [];
    l.forEach((it, i) => {
      const y = i * rh, cy = y + g / 2, j = ord[i], t = tex[j];
      svg += hit(i, 0, y, lw + 4, g) + bild(src(it), 0, y, g) + (nw ? txt(g + 2.5, cy + fsz(c) * .33, W(it, d), o) : "") + punkt(lw + 3, cy);
      svg += hit(j, ux - 4, y, uw + 4, g) + punkt(ux - 3, cy) + `<g transform="translate(0 ${r2(y + (g - t.h) / 2)})">${t.svg}</g>`;
      br.push(y + rh);
    });
    if (c.loes) l.forEach((_, i) => { const j = ord.indexOf(i); svg += S.linie(lw + 4.4, i * rh + g / 2, ux - 4.4, j * rh + g / 2, { farbe: L, d: .45 }); });
    return { h: l.length * rh - 3.5, svg, br };
  },
  beschriften(d, c, l, g, src) {
    const art = d.lin && LINEATUR[d.lin] ? d.lin : c.lin, gs = lineaturGroesse(art, c.fam, c.size), L0 = LINEATUR[art];
    const hx = L0.sys && AB.hausAn(art) ? L0.sys[1] * 1.5 + 1.2 : 0, neben = d.lage === "neben", z = Math.max(1, +d.zeilen || 1);
    const ww = Math.max(...l.map(it => txtBreite(W(it, d), { fam: c.fam, size: gs })));
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const sp = speicher(d, c, l); svg += sp.svg; y = sp.h; }
    /* Die Lösung steht immer in der Größe der Lineatur: Linien müssen lang genug für das längste Wort sein.
       Passen nicht so viele Bilder in eine Zeile wie gewählt, werden es entsprechend weniger. */
    const gap = 8, linMin = ww + 6 + hx, minW = neben ? Math.min(g, 18) + 4 + linMin : Math.max(g * .6 + 4, linMin);
    const maxSp = Math.max(1, Math.floor((c.w + gap) / (minW + gap)));
    const G = gitter(l.length, c.w, minW, gap, Math.min(+d.spalten || (neben ? 1 : 0), maxSp) || 0);
    const gg = neben ? Math.max(12, Math.min(g, G.zw - linMin - 4)) : Math.min(g, G.zw - 2);
    const Lz = lineatur(art, neben ? G.zw - gg - 4 : G.zw, z), x0 = Lz.x0 || 0, lw = (neben ? G.zw - gg - 4 : G.zw);
    const zh = neben ? Math.max(gg, Lz.h) : gg + 2 + Lz.h;
    l.forEach((it, i) => {
      const p = G.pos(i), x = p.x, yy = y + p.z * (zh + 6);
      svg += hit(i, x, yy, G.zw, zh);
      if (neben) {
        const ly = yy + (zh - Lz.h) / 2;
        svg += bild(src(it), x, yy + (zh - gg) / 2, gg) + `<g transform="translate(${r2(x + gg + 4)} ${r2(ly)})">${Lz.svg}</g>`;
        if (c.loes) svg += txt(x + gg + 4 + x0 + 1.5, ly + Lz.grund[0], W(it, d), { fam: c.fam, size: gs, farbe: L });
      } else {
        svg += bild(src(it), x + (G.zw - gg) / 2, yy, gg) + `<g transform="translate(${r2(x)} ${r2(yy + gg + 2)})">${Lz.svg}</g>`;
        if (c.loes) svg += txt(x + x0 + (lw - x0) / 2, yy + gg + 2 + Lz.grund[0], W(it, d), { fam: c.fam, size: gs, farbe: L, anchor: "mitte" });
      }
    });
    for (let r = 0; r < G.zeilen; r++) br.push(y + r * (zh + 6) + zh);
    return { h: y + G.zeilen * (zh + 6) - 6, svg, br };
  },
  zeichnen(d, c, l, g, src) {
    const o = { fam: c.fam, size: c.size * 1.1 }, ww = Math.max(...l.map(it => txtBreite(W(it, d), o)));
    let y0 = 0, svg = ""; const br = [];
    if (d.speicher) { const sp = speicher(d, c, l); svg += sp.svg; y0 = sp.h; }
    const G = gitter(l.length, c.w, Math.max(g + 2, ww + 4), 6, d.spalten), gg = Math.min(g, G.zw - 2), th = fsz(c) * 1.5, oben = d.wortPos === "oben";
    const zh = gg + 3 + th;
    l.forEach((it, i) => {
      const p = G.pos(i), cx = p.x + G.zw / 2, y = y0 + p.z * (zh + 6), ry = oben ? y + th + 3 : y;
      svg += hit(i, p.x, y, G.zw, zh);
      if (d.rahmen !== false) svg += S.rect(cx - gg / 2, ry, gg, gg, { rx: 2, d: .35, farbe: FARBE.hell });
      if (c.loes) svg += bild(src(it), cx - gg / 2 + 2, ry + 2, gg - 4);
      svg += txt(cx, oben ? y + th * .75 : y + gg + 3 + th * .75, W(it, d), { ...o, anchor: "mitte" });
    });
    for (let r = 0; r < G.zeilen; r++) br.push(y0 + r * (zh + 6) + zh);
    return { h: y0 + G.zeilen * (zh + 6) - 6, svg, br };
  },
  bildwahl(d, c, l, g, src, s) {
    const k = wahlen(d), o = { fam: c.fam, size: c.size }, ww = Math.max(...l.map(it => txtBreite(W(it, d), o))) + 8;
    const zw0 = ww + k * (g + 4), G = gitter(l.length, c.w, zw0, 12, d.spalten), gg = Math.min(g, (G.zw - ww) / k - 4), zw = ww + k * (gg + 4), zh = gg + 2;
    let svg = ""; const br = [];
    l.forEach((it, i) => {
      const p = G.pos(i), x = p.x + Math.max(0, (G.zw - zw) / 2), y = p.z * (zh + 5) + 1, cy = y + gg / 2;
      svg += hit(i, p.x, y - 1, G.zw, zh) + txt(x, cy + fsz(c) * .33, W(it, d), o);
      optionen(d, it).forEach((f, j) => {
        const bx = x + ww + j * (gg + 4); svg += bild(src(finde(s, f)), bx, y, gg);
        if (c.loes && f === it.f) svg += `<ellipse cx="${r2(bx + gg / 2)}" cy="${r2(cy)}" rx="${r2(gg * .58)}" ry="${r2(gg * .56)}" fill="none" stroke="${L}" stroke-width=".5"/>`;
      });
    });
    for (let r = 0; r < G.zeilen; r++) br.push(r * (zh + 5) + zh);
    return { h: G.zeilen * (zh + 5) - 5, svg, br };
  },
  wortwahl(d, c, l, g, src, s) {
    const k = wahlen(d), o = { fam: c.fam, size: c.size };
    const ww = Math.max(...l.flatMap(it => optionen(d, it).map(f => txtBreite(W(finde(s, f), d), o))));
    const G = gitter(l.length, c.w, g + 4 + 6 + ww + 2, 8, d.spalten), gg = Math.min(g, G.zw - ww - 12), lh = Math.max(gg / k, fsz(c) * 1.75), zh = Math.max(gg, k * lh);
    let svg = ""; const br = [];
    l.forEach((it, i) => {
      const p = G.pos(i), x = p.x + Math.max(0, (G.zw - (gg + 12 + ww)) / 2), y = p.z * (zh + 6);
      svg += hit(i, p.x, y, G.zw, zh) + bild(src(it), x, y + (zh - gg) / 2, gg);
      optionen(d, it).forEach((f, j) => {
        const yy = y + (zh - k * lh) / 2 + j * lh + lh / 2, bx = x + gg + 4;
        svg += S.rect(bx, yy - 1.8, 3.6, 3.6, { d: .3, rx: .4 }) + txt(bx + 6, yy + fsz(c) * .33, W(finde(s, f), d), o);
        if (c.loes && f === it.f) svg += `<path d="M${r2(bx + .5)} ${r2(yy - 1.3)}l2.6 2.6M${r2(bx + 3.1)} ${r2(yy - 1.3)}l-2.6 2.6" stroke="${L}" stroke-width=".55" fill="none"/>`;
      });
    });
    for (let r = 0; r < G.zeilen; r++) br.push(r * (zh + 6) + zh);
    return { h: G.zeilen * (zh + 6) - 6, svg, br };
  },
  luecke(d, c, l, g, src) {
    const gs = c.size * 1.25, o = { fam: c.fam, size: gs }, extra = 1.6;
    const lb = ch => Math.max(txtBreite(ch, o), txtBreite("a", o)) + extra * 2;
    const breite = it => { const w = zeige(it.w, d), lk = lueckenVon(w, d.luecken, 7); return (d.artikel ? txtBreite(it.a + " ", o) : 0) + [...w].reduce((s2, ch, i) => s2 + (lk[i] ? lb(ch) + 1.6 : txtBreite(ch, o)), 0); };
    let y0 = 0, svg = ""; const br = [];
    if (d.speicher) { const sp = speicher(d, c, l); svg += sp.svg; y0 = sp.h; }
    const ww = Math.max(...l.map(breite)), G = gitter(l.length, c.w, Math.max(g + 4, ww + 6), 6, d.spalten), gg = Math.min(g, G.zw - 2), zh = gg + 3 + gs * PT * 1.5;
    l.forEach((it, i) => {
      const p = G.pos(i), cx = p.x + G.zw / 2, y = y0 + p.z * (zh + 6), w = zeige(it.w, d), lk = lueckenVon(w, d.luecken, 7);
      svg += hit(i, p.x, y, G.zw, zh) + bild(src(it), cx - gg / 2, y, gg);
      const base = y + gg + 3 + gs * PT * 1.05;
      let x = cx - breite(it) / 2;
      if (d.artikel) { svg += txt(x, base, zeige(it.a, d), o); x += txtBreite(it.a + " ", o); }
      [...w].forEach((ch, k) => {
        const b = txtBreite(ch, o);
        if (lk[k]) { const bb = lb(ch); x += .8; svg += S.linie(x, base + .9, x + bb, base + .9, { d: .35 }); if (c.loes) svg += txt(x + (bb - b) / 2, base, ch, { ...o, farbe: L }); x += bb + .8; }
        else { svg += txt(x, base, ch, o); x += b; }
      });
    });
    for (let r = 0; r < G.zeilen; r++) br.push(y0 + r * (zh + 6) + zh);
    return { h: y0 + G.zeilen * (zh + 6) - 6, svg, br };
  },
  /* Ausschneidebogen auf dem Papierraster (nur innen schneiden): Karten etwa so groß wie „Bildgröße“, Zellen etwa quadratisch */
  karten(d, c, l, g, src) {
    const B0 = AB.bogen(c, d), Wt = B0.ok ? B0.W : c.w, Ht = B0.ok ? B0.H : B0.Hc, rand = B0.ok ? 2 * B0.m : 6;
    const sp = +d.spalten || Math.max(1, Math.round(Wt / (g + rand))), zeilen = Math.max(1, Math.round(Ht / (Wt / sp)));
    const K = AB.bogenKasten(c, d, sp, zeilen), k = Math.min(K.w, K.h), o = { fam: c.fam, size: Math.min(c.size * 1.35, k * .9) };
    const karten = d.kart === "paare" ? l.flatMap((it, i) => [{ it, i, bild: true }, { it, i, wort: true }]) : l.map((it, i) => ({ it, i, bild: true, mit: d.kart === "mitwort" }));
    const passend = (t, rand) => Math.min(o.size, (k - rand) / Math.max(1, txtBreite(t, { ...o, size: 1 })));
    /* eine Schriftgröße für alle Karten des Bogens: lange Namen dürfen zweizeilig werden, alle übrigen richten sich nach dem kleinsten */
    const wortWahl = t => { const sz = passend(t, 9); let wahl = { z: [t], g: sz };
      if (sz < o.size * .75) for (const z of zeilenTeilen(t)) { const g2 = Math.min(...z.map(x2 => passend(x2, 9)), (k - 8) / ((z.length * 1.2 + .1) * PT)); if (g2 > wahl.g * 1.1) wahl = { z, g: g2 }; }
      return wahl; };
    const gWort = Math.min(o.size, ...karten.filter(ka => ka.wort).map(ka => wortWahl(W(ka.it, d)).g));
    const gMit = Math.min(o.size, ...karten.filter(ka => ka.mit).map(ka => passend(W(ka.it, d), 8)));
    return AB.kartenBogen(c, d, sp, zeilen, karten.length, (n, w, h) => {
      const ka = karten[n], x = (w - k) / 2, y = (h - k) / 2, t = W(ka.it, d);
      let svg = hit(ka.i, x, y, k, k);
      if (ka.bild) { const bg = ka.mit ? k * .62 : k * .78; svg += bild(src(ka.it), x + (k - bg) / 2, y + (ka.mit ? k * .08 : (k - bg) / 2), bg); if (ka.mit) svg += txt(x + k / 2, y + k * .9, t, { ...o, size: gMit, anchor: "mitte" }); }
      else {
        /* lange Namen (z. B. „Gestreifte Guatemala-Vogelspinne“) lieber auf zwei Zeilen als winzig */
        const wahl = wortWahl(t); wahl.g = Math.min(wahl.g, gWort);
        const zh = wahl.g * PT * 1.2, y0 = y + k / 2 - (wahl.z.length - 1) * zh / 2 + wahl.g * PT * .35;
        wahl.z.forEach((z, j) => { svg += txt(x + k / 2, y0 + j * zh, z, { ...o, size: wahl.g, anchor: "mitte" }); });
      }
      return svg;
    });
  },
};
AB.lueckenVon = lueckenVon;

/* ---------- Bausteine nach Fach und Thema (Bibliothek: Fach → Thema → Bausteine) ---------- */
AB.themenBausteine ||= [];
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "gartengeraete", themaName: "Gartengeräte",
  eintraege: MODI.flatMap(m => m[0] === "karten"
    ? [{ name: "Memory-Kärtchen", typ: "bildwort", ic: m[4], d: { modus: "karten", kart: "paare", n: 6 } }, { name: "Bildkarten", typ: "bildwort", ic: m[4], d: { modus: "karten", kart: "mitwort", n: 8 } }]
    : [{ name: m[1], typ: "bildwort", ic: m[4], d: { modus: m[0], ...(m[0] === "zeichnen" ? { n: 4 } : m[0] === "wofuer" ? { n: 5 } : {}) } }]) });
})();
