/* Arbeitsblatt – Färbe-, Faser- und Ölpflanzen (Schulgarten): Stoffarten zuordnen, Färbeverfahren in die richtige Reihenfolge bringen, Aussagen prüfen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 4.2.5 (S. 105–107). */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
/* Stoffe laut S. 106: 0 pflanzliche Zellulosefaser, 1 tierisch, aus Eiweiß */
const STOFF = [["Baumwolle", 0], ["Leinen", 0], ["Nessel", 0], ["Wolle", 1], ["Seide", 1]];
const STOFFT = ["pflanzlich (Zellulose)", "tierisch (Eiweiß)"];
/* Einfaches Färbeverfahren (S. 106) */
const ABLAUF = ["Die Pflanzenteile zerkleinern und über Nacht in Wasser einweichen.", "Den Auszug etwa 1 Stunde kochen.", "Den Auszug abkühlen lassen und durchsieben.", "Den vorgebeizten Stoff in der Flotte langsam erhitzen und etwa 1 Stunde färben.", "Den Stoff nach dem Abkühlen auswaschen und spülen, bis das Wasser klar abläuft.", "Bei Bedarf das Färben wiederholen, bis der Farbton passt."];
const RF = [
  ["Für 100 g Stoff braucht man etwa 400 g Pflanzenteile.", 1],
  ["Baumwolle besteht aus Eiweiß.", 0, "Baumwolle besteht aus Zellulosefasern. Wolle und Seide bestehen aus Eiweiß."],
  ["Wolle und Seide sind Fasern tierischen Ursprungs.", 1],
  ["Stoffe werden vor dem Färben meist gebeizt, damit die Färbung von Dauer ist.", 1],
  ["Die Färberröte kann man schon im ersten Jahr ernten.", 0, "Sie muss drei Jahre wachsen und die Wurzeln lagern ein Jahr."],
  ["Das „Blaumachen“ stammt aus der Waidfärberei.", 1],
  ["Wolle stammt von Pflanzen.", 0, "Wolle stammt vom Schaf, sie ist eine tierische Faser."],
  ["Leinen wird aus Baumwolle gemacht.", 0, "Leinen wird aus den Fasern des Saat-Leins gemacht."],
  ["Baumwolle kann man bei uns im Schulgarten anbauen.", 0, "Baumwolle kann bei uns nicht angebaut werden."],
  ["Aus der Fasernessel wird noch heute Nesselgewebe hergestellt.", 1],
  ["Saat-Lein ist leicht zu verarbeiten.", 0, "Er ist schwierig zu verarbeiten und im Schulgarten vor allem ein Blickfang."],
  ["Aus 5 kg Sonnenblumenkernen gewinnt man höchstens einen Liter Öl.", 1],
  ["Der Ölgehalt von Samen lässt sich mit einer Fettfleckprobe zeigen.", 1],
  ["Oliven lassen sich im Kübel kultivieren.", 1],
  ["Färbepflanzen kann man alle in dasselbe Beet pflanzen.", 0, "Die Bodenansprüche sind sehr unterschiedlich."],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };


const MODI = [
  ["stoffe", "Pflanzlich oder tierisch?", "Kreuze an: Woraus besteht der Stoff?", "ankreuzen", "M4 12h16M12 4v16"],
  ["ablauf", "Mit Pflanzen färben: Reihenfolge", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const MIT_AUSWAHL = ["stoffe", "richtig"];
const STD_N = { stoffe: 5, richtig: 8 };
const poolVon = d => d.modus === "stoffe" ? STOFF.map(x => x[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : [];
const ist = (...m) => d => m.includes(d.modus);
const sigVon = d => JSON.stringify([d.items, d.modus, +d.n, !!d.fest]);
const FIX = { ablauf: ABLAUF };

baustein("faerben", {
  name: "Färbe-, Faser- und Ölpflanzen", kat: "sache", versteckt: true, such: "färben färbepflanzen naturfarben faser brennnessel lein öl sonnenblume wolle baumwolle beizen schulgarten",
  ic: "M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "stoffe", n: 5, items: [], fest: false, pro: 3, speicher: true, korr: false, erste: false, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("ablauf") },
    { t: "an", k: "korr", l: "Falsche Aussagen berichtigen", wenn: ist("richtig") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0], pool = poolVon(d);
    const nochmal = sigVon(d) === d._sig;
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.fest = true;
    const nmax = MIT_AUSWAHL.includes(d.modus) ? pool.length : 14, n = Math.max(2, Math.min(nmax, +d.n || STD_N[d.modus] || 6));
    if (MIT_AUSWAHL.includes(d.modus)) {
      let l = (d.items || []).filter(x => pool.includes(x));
      if (!l.length || (nochmal && !d.fest)) l = waehle(d, pool, n);
      else if (nochmal) l = mischen(l);
      else if (d._n != null && +d.n !== d._n) { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(pool.filter(x => !l.includes(x))).slice(0, n - l.length)]; }
      d.items = l; d.n = l.length;
    }
    const len = FIX[d.modus] ? FIX[d.modus].length : Math.max((d.items || []).length, 2);
    let p; do { p = mischen([...Array(len).keys()]); } while (len > 2 && p.every((x, i) => x === i));
    d.perm = p; d.perm2 = mischen([...Array(len).keys()]);
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._items = [...(d.items || [])]; d._n = d.n; d._sig = sigVon(d);
  },
  render(d, c) {
    if (!d.perm || (MIT_AUSWAHL.includes(d.modus) && (!d.items || !d.items.length))) this.gen(d);
    else if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items) && MIT_AUSWAHL.includes(d.modus)) { d.fest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; d.perm = mischen([...Array(Math.max(d.items.length, 2)).keys()]); d.perm2 = mischen([...Array(Math.max(d.items.length, 2)).keys()]); }
    return (R[d.modus] || R.stoffe)(d, c);
  },
});

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const kreuz = (cx, cy, s, f = L) => S.linie(cx - s * .35, cy - s * .35, cx + s * .35, cy + s * .35, { farbe: f, d: .6 }) + S.linie(cx + s * .35, cy - s * .35, cx - s * .35, cy + s * .35, { farbe: f, d: .6 });
const kasten = (x, y, s) => S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
const linie0 = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.linie, d: .3 });
const hit = (i, y, h, w) => `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const BUCH = "ABCDEFGHIJKLMNOP";

/* Wörterkasten: gemischte Wörter in einem Rahmen */
function woerter(c, w, os) {
  const t = satz(mischen(w).join("  ·  "), { w: c.w - 8, ...os, x0: 4, y0: 3, align: "mitte" });
  return { h: t.h + 11, svg: S.rect(.2, .2, c.w - .4, t.h + 6, { farbe: FARBE.hell, rx: 2.5, d: .35 }) + t.svg };
}
/* Text links (umbrochen), Schreiblinie rechts */
function zuordnen(d, c, paare) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, lw = c.w * .56, aw = c.w - lw - 3;
  let y = 0, svg = ""; const br = [];
  if (d.speicher !== false) { const k = woerter(c, [...new Set(paare.map(p => p[1]))], os); svg += k.svg; y += k.h; }
  paare.forEach(([p, a], i) => {
    const t = satz(p, { w: lw - 2, ...o, x0: 0, y0: 0 }), rh = Math.max(11, t.h + 5);
    svg += hit(i, y, rh, c.w) + `<g transform="translate(0 ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + linie0(lw + 3, y + rh - 2.4, c.w);
    if (c.loes) { const sz = Math.min(c.size, (aw - 2) / Math.max(1, txtBreite(a, { ...o, size: 1 }))); svg += txt(lw + 4, y + rh - 3.6, a, { ...o, size: sz, farbe: L }); }
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}


/* Kraut links, Ankreuzspalten rechts (ohne Bild) */
function textTabelle(d, c, l, kopf, hinweis) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.max(7, c.size * .8) }, s = 5, rh = 10;
  const bw = kopf.map(t => Math.max(txtBreite(t, os), s) + 4), tot = bw.reduce((a, b) => a + b, 0) + 3 * kopf.length;
  const xs = []; let x = c.w - tot; kopf.forEach((t, k) => { xs.push(x); x += bw[k] + 3; });
  let y = 0, svg = ""; const br = [];
  if (hinweis) { svg += txt(0, 4, hinweis, { ...os, b: true, farbe: FARBE.grau }); y = 8; }
  kopf.forEach((t, k) => { svg += txt(xs[k] + bw[k] / 2, y + 4, t, { ...os, anchor: "mitte", farbe: FARBE.grau }); });
  y += 8;
  l.forEach(([n, a], i) => {
    const my = y + rh / 2, sz = Math.min(c.size, (xs[0] - 4) / Math.max(1, txtBreite(n, { ...o, size: 1 })));
    svg += hit(i, y, rh, c.w) + txt(0, my + fsz(c) * .35, n, { ...o, size: sz });
    xs.forEach((x0, q) => { const cx = x0 + bw[q] / 2 - s / 2; svg += kasten(cx, my - s / 2, s); if (c.loes && a === q) svg += kreuz(cx + s / 2, my, s * 1.3); });
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}

const R = {
  stoffe(d, c) { return textTabelle(d, c, d.items.map(n => [n, STOFF.find(x => x[0] === n)[1]]), STOFFT); },
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  ablauf(d, c) {
    const o = { fam: c.fam, size: c.size }, st = ABLAUF, s = Math.min(8, fsz(c) * 2);
    let y = 0, svg = ""; const br = [];
    d.perm.forEach((k, i) => {
      const t = satz(st[k], { w: c.w - s - 6, ...o, x0: 0, y0: 0 }), rh = Math.max(s + 3, t.h + 4);
      svg += hit(i, y, rh, c.w) + kasten(0, y + (rh - s) / 2, s);
      if (c.loes || (d.erste && k === 0)) svg += txt(s / 2, y + rh / 2 + fsz(c) * .36, String(k + 1), { ...o, anchor: "mitte", b: true, farbe: c.loes ? L : FARBE.tinte });
      svg += `<g transform="translate(${r2(s + 4)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>`;
      svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
};

/* gemeinsames Layout: Aussage links, zwei Ankreuzspalten rechts */
function zweiSpalten(d, c, l, kopf, korr) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: c.size * .85 }, s = 5;
  const bw = kopf.map(t => txtBreite(t, os) + s + 4), sp1 = c.w - bw[1], sp0 = sp1 - bw[0] - 4, tw = sp0 - 5;
  let y = 0, svg = ""; const br = [];
  kopf.forEach((t, k) => { const x = k ? sp1 : sp0; svg += txt(x, 4, t, { ...os, farbe: FARBE.grau }); });
  y = 8;
  l.forEach(([t, a, k], i) => {
    const tt = satz(t, { w: tw, ...o, x0: 0, y0: 0 }), rh = Math.max(10, tt.h + 4) + (korr ? 8 : 0), my = y + (Math.max(10, tt.h + 4)) / 2;
    svg += hit(i, y, rh, c.w) + `<g transform="translate(0 ${r2(y + (Math.max(10, tt.h + 4) - tt.h) / 2)})">${tt.svg}</g>`;
    [sp0, sp1].forEach((x, q) => { svg += kasten(x, my - s / 2, s); if (c.loes && a === q) svg += kreuz(x + s / 2, my, s * 1.3); });
    if (korr) {
      const ly = y + Math.max(10, tt.h + 4) + 5.5, w0 = txtBreite("Berichtigung:", { ...os });
      svg += txt(0, ly - 1, "Berichtigung:", { ...os, farbe: FARBE.grau }) + linie0(w0 + 2, ly, c.w);
      if (c.loes && a === 1 && k) { const av = c.w - w0 - 4, sz = Math.min(c.size, av / Math.max(1, txtBreite(k, { ...o, size: 1 }))); svg += txt(w0 + 3, ly - 1.2, k, { ...o, size: sz, farbe: L }); }
    }
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}



/* ---------- Bausteine nach Fach und Thema ---------- */
AB.themenBausteine ||= [];
const bei = (k, name, extra = {}) => ({ name, typ: "faerben", ic: MODUS[k][4], d: { modus: k, ...extra } });
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "faerbe-faser-oelpflanzen", themaName: "Färbe-, Faser- und Ölpflanzen", eintraege: [
  bei("stoffe", "Pflanzlich oder tierisch?", { n: 5 }),
  bei("ablauf", "Mit Pflanzen färben: Reihenfolge"),
  bei("richtig", "Richtig oder falsch?", { n: 8 }),
] });
})();
