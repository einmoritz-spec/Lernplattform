/* Arbeitsblatt – Saatgut und Vermehrung (Schulgarten): Reihenfolgen, Vermehrungsarten, Aussagen prüfen, Begriffe, Samentüte.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 2.6 (S. 50–58) und Material 1.13. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
const BILD = i => `bilder/schulgarten/buch/okulieren-${i}-lkb57.png`;
const OKU = [["Juli", "Ein Auge der Edelsorte wird unter die Rinde der Unterlage geschoben."], ["August", "Das Rindenstück ist angewachsen. Der Blattstielrest löst sich ab."],
  ["November", "Die Unterlage wird 10 cm über der Veredlung abgeschnitten und mit Baumwachs verstrichen."], ["Mai", "Der Trieb aus der Knospe wird am Stummel der Unterlage angebunden."],
  ["Herbst", "Der Stummel wird weggeschnitten und die Wunde mit Baumwachs verstrichen."]];

const REIHEN = {
  zyklus: ["Entwicklungszyklus einer Pflanze", ["Der Same keimt.", "Die Keimpflanze wächst.", "Die Pflanze blüht.", "Insekten oder der Wind bestäuben die Blüten.", "Die Eizelle wird befruchtet.", "In der Frucht reifen neue Samen.", "Die Samen werden verbreitet."]],
  saatgut: ["Saatgut selbst gewinnen", ["Die Früchte ausreifen lassen.", "Die fast trockenen Früchte flach und luftig ausbreiten.", "Die trockenen Samen in Tüten verpacken.", "Die Tüte mit Erntejahr und Sorte beschriften.", "Die Tüten kühl, trocken und tiersicher aufbewahren."]],
  kopf: ["Kopfsteckling", ["Löcher in feuchten Sand im Töpfchen vorbohren.", "Einen nicht blühenden Trieb mit vier voll entwickelten Blättern abschneiden.", "Direkt unter dem unteren Blattknoten sauber nachschneiden.", "Die beiden unteren Blätter entfernen.", "Den Steckling in den Sand stecken und andrücken.", "Das Töpfchen hell, aber nicht sonnig ins Kleingewächshaus stellen.", "Bei neuen Blättern einzeln eintopfen."]],
  steckholz: ["Steckholz der Johannisbeere", ["Bleistiftstarke, ausgereifte Triebe tief am Boden abschneiden.", "Die Triebe mit der Gartenschere zerteilen.", "Das untere Ende schräg von der Knospe weg anschneiden.", "Oben 2–3 cm über der fünften Knospe gerade abschneiden.", "Das Steckholz drei Knospen tief in den Boden stecken.", "Die Erde seitlich festdrücken.", "Im Herbst an den Standort verpflanzen."]],
  okulieren: ["Okulieren (Text)", OKU.map(o => `${o[0]}: ${o[1]}`)],
};

/* Pflanze → Vermehrungsart (Buch S. 52–57) */
const ARTEN = { samen: "Samen", knolle: "Knolle oder Zwiebel", teilen: "Teilen", auslaeufer: "Ausläufer", kopf: "Kopfsteckling", holz: "Steckholz", absenker: "Absenker", oku: "Okulieren" };
const PFLANZEN = [["Sonnenblume", "samen"], ["Erbse", "samen"], ["Gartenbohne", "samen"], ["Kornblume", "samen"], ["Kürbis", "samen"], ["Basilikum", "samen"],
  ["Kartoffel", "knolle"], ["Dahlie", "knolle"], ["Gladiole", "knolle"], ["Knoblauch", "knolle"], ["Tulpe", "knolle"], ["Narzisse", "knolle"],
  ["Phlox", "teilen"], ["Schwertlilie", "teilen"], ["Rittersporn", "teilen"], ["Sonnenhut", "teilen"],
  ["Erdbeere", "auslaeufer"], ["Himbeere", "auslaeufer"], ["Minze", "auslaeufer"],
  ["Lavendel", "kopf"], ["Thymian", "kopf"], ["Rosmarin", "kopf"], ["Salbei", "kopf"],
  ["Johannisbeere", "holz"], ["Forsythie", "holz"], ["Holunder", "holz"], ["Weide", "holz"],
  ["Eibe", "absenker"], ["Wacholder", "absenker"], ["Rhododendron", "absenker"],
  ["Apfelbaum", "oku"], ["Pflaume", "oku"], ["Edelrose", "oku"]];
const PNAMEN = PFLANZEN.map(p => p[0]);
const PART = n => PFLANZEN.find(p => p[0] === n)?.[1];

/* Aussagen: [Text, Antwort 0/1, Berichtigung] */
const GV = [["Sonnenblumenkerne in die Erde legen", 0], ["Erdbeer-Ausläufer einpflanzen", 1], ["Kartoffelknollen legen", 1], ["Erbsen aus der Eigenernte säen", 0],
  ["Eine Staude mit dem Spaten teilen", 1], ["Ein Steckholz der Johannisbeere stecken", 1], ["Kornblumen säen", 0], ["Brutzwiebeln der Tulpe pflanzen", 1],
  ["Einen Absenker anlegen", 1], ["Basilikumsamen aussäen", 0], ["Knoblauchzehen stecken", 1], ["Einen Kopfsteckling von Lavendel schneiden", 1], ["Gartenbohnen aus der Tüte säen", 0]];
const GVT = ["Samen (generativ)", "Pflanzenteil (vegetativ)"];
const RF = [
  ["Aus Samen von F1-Sorten wachsen wieder genau die gleichen Pflanzen.", 0, "Die Tochterpflanzen haben andere Eigenschaften."],
  ["Samenfeste Sorten kann man selbst vermehren.", 1],
  ["Samen bewahrt man kühl, trocken und sicher vor Tieren auf.", 1],
  ["Auf die Samentüte gehören mindestens Erntejahr und Sorte.", 1],
  ["Um Saatgut zu gewinnen, baut man mehrere Sorten einer Art nebeneinander an.", 0, "Man baut nur eine Sorte pro Art an, sonst entstehen nicht definierte Kreuzungen."],
  ["Die Samen saftiger Früchte wie Tomaten werden im Sieb gewaschen und getrocknet.", 1],
  ["Eine Pflanze aus einem Steckling ist genetisch gleich wie die Mutterpflanze.", 1],
  ["Tulpen aus Brutzwiebeln haben die Eigenschaften der Mutterpflanze.", 1],
  ["Giersch kann aus kleinsten unterirdischen Rhizomen neu austreiben.", 1],
  ["Bei der Bestäubung gelangt Pollen auf die Narbe.", 1],
  ["Pollen wird nur vom Wind übertragen.", 0, "Auch Tiere, z. B. Bienen, tragen Pollen von Blüte zu Blüte."],
  ["Beim Okulieren darf man die Schnittflächen mit den Fingern berühren.", 0, "Nein, sonst droht eine Pilzinfektion."],
  ["Im Frühling blühende Stauden teilt man im Herbst.", 1],
  ["Steckhölzer der Johannisbeere schneidet man im Spätherbst.", 1],
  ["Ist das Haltbarkeitsdatum abgelaufen, keimen die Samen nie mehr.", 0, "Viele Samen keimen noch Jahre später; die Keimprobe zeigt es."],
  ["Aus den Kernen eines Apfels wächst immer derselbe Apfel.", 0, "Es entsteht ein Zufallssämling mit neu gemischten Eigenschaften."],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };


const BEGRIFFE = [
  ["Ausläufer", "läuft unter- oder oberirdisch und bildet weit entfernt Tochterpflanzen"], ["Ableger", "legt sich auf den Boden ab und bewurzelt sich"],
  ["Absenker", "senkt sich von oben auf den Boden und bildet Wurzeln"], ["Steckling", "Triebstück, das man in den Boden steckt"],
  ["Steckholz", "ähnlich wie ein Steckling, stammt aber von einer holzigen Pflanze"], ["Brutzwiebel", "kleine Tochterzwiebel"],
  ["Unterlage", "unterer Teil eines veredelten Baums"], ["Edelsorte", "oberer Teil eines veredelten Baums"],
  ["Kallus", "Wundgewebe, aus dem Wurzeln entstehen"], ["Staude", "mehrjährige Pflanze mit Überwinterungsknospen"],
  ["Samenfest", "aus den Samen wachsen wieder Pflanzen mit den Sorteneigenschaften"], ["Befruchtung", "der Kern aus dem Pollen verschmilzt mit der Eizelle"]];

const TUETEN = [["Erbse", "Kleine Rheinländerin"], ["Gartenbohne", "Saxa"], ["Kürbis", "Hokkaido"], ["Zuckermais", "Bantam-Mais"]];

const MODI = [
  ["okulieren", "Okulieren: Bilder ordnen", "Bringe die Bilder in die richtige Reihenfolge. Schreibe die Zahlen 1 bis 5.", "nummerieren", "M12 21v-8M12 13c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-5-5 0 3 2 5 5 5z"],
  ["reihe", "Reihenfolge ordnen", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["art", "Wie wird die Pflanze vermehrt?", "Wie vermehrt man diese Pflanzen? Schreibe die Vermehrungsart dazu.", "schreiben", "M12 21v-7M12 14c-3 0-5-2-5-5 3 0 5 2 5 5zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z"],
  ["gv", "Samen oder Pflanzenteil?", "Kreuze an: Entsteht die neue Pflanze aus Samen oder aus einem Pflanzenteil?", "ankreuzen", "M4 5h16v14H4zM4 10h16M13 5v14M9 13l1.5 1.5 3-3"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
  ["begriffe", "Begriffe erklären", "Was passt zusammen? Schreibe den Buchstaben in das Kästchen.", "verbinden", "M4 7h6M14 17h6M10 7c4 0 0 10 4 10"],
  ["tuete", "Samentüte beschriften", "Beschrifte die Samentüte. Schreibe Pflanze, Sorte und Erntejahr auf.", "schreiben", "M6 4h12v4H6zM7 8h10l1 12H6z"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const ist = (...m) => d => m.includes(d.modus);
const MIT_AUSWAHL = ["art", "gv", "richtig", "begriffe"];
const STD_N = { art: 8, gv: 8, richtig: 8, begriffe: 6, tuete: 2 };
const poolVon = d => d.modus === "art" ? PNAMEN : d.modus === "gv" ? GV.map(x => x[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : d.modus === "begriffe" ? BEGRIFFE.map(x => x[0]) : [];
const NMAX = { art: 14, gv: 13, richtig: 14, begriffe: 10, tuete: 4 };

baustein("saatgut", {
  name: "Saatgut und Vermehrung", kat: "sache", versteckt: true, such: "saatgut samen vermehrung steckling steckholz absenker ausläufer ableger teilung okulieren veredeln samentüte f1 samenfest bestäubung befruchtung schulgarten",
  ic: "M12 21v-7M12 14c-3 0-5-2-5-5 3 0 5 2 5 5zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "okulieren", n: 8, items: [], fest: false, was: "zyklus", texte: false, erste: false, korr: false, speicher: true, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "wahl", k: "was", l: "Thema", o: Object.entries(REIHEN).map(([k, v]) => [k, v[0]]), gen: true, wenn: ist("reihe") },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 14, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) || d.modus === "tuete" },
    { t: "wuerfel", l: "Neu mischen", wenn: d => d.modus !== "tuete" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${d.modus === "art" ? 2 : 1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "texte", l: "Beschreibungen zuordnen", gen: true, wenn: ist("okulieren") },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("reihe") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("art") },
    { t: "an", k: "korr", l: "Falsche Aussagen berichtigen", wenn: ist("richtig") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0], pool = poolVon(d);
    const sig = JSON.stringify([d.items, d.modus, +d.n, !!d.fest, d.was, !!d.texte]);
    const nochmal = sig === d._sig;
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.fest = true;
    const nmax = NMAX[d.modus] || 14, n = Math.max(2, Math.min(nmax, +d.n || STD_N[d.modus] || 6));
    if (MIT_AUSWAHL.includes(d.modus)) {
      let l = (d.items || []).filter(x => pool.includes(x));
      if (!l.length || (nochmal && !d.fest)) l = waehle(d, pool, n);
      else if (nochmal) l = mischen(l);
      else if (d._n != null && +d.n !== d._n) { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(pool.filter(x => !l.includes(x))).slice(0, n - l.length)]; }
      d.items = l; d.n = l.length;
    }
    const len = d.modus === "okulieren" ? 5 : d.modus === "reihe" ? REIHEN[d.was || "zyklus"][1].length : Math.max((d.items || []).length, 2);
    let p; do { p = mischen([...Array(len).keys()]); } while (len > 2 && p.every((x, i) => x === i));
    d.perm = p;
    d.perm2 = mischen([...Array(len).keys()]);
    d.mix = Array.from({ length: 30 }, () => Math.random());
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._items = [...(d.items || [])]; d._n = d.n; d._sig = JSON.stringify([d.items, d.modus, +d.n, !!d.fest, d.was, !!d.texte]);
  },
  render(d, c) {
    if (!d.perm || (MIT_AUSWAHL.includes(d.modus) && (!d.items || !d.items.length))) this.gen(d);
    else if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items) && MIT_AUSWAHL.includes(d.modus)) { d.fest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; d.perm = mischen([...Array(Math.max(d.items.length, 2)).keys()]); d.perm2 = mischen([...Array(Math.max(d.items.length, 2)).keys()]); }
    return (R[d.modus] || R.okulieren)(d, c);
  },
});

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const kreuz = (cx, cy, s, f = L) => S.linie(cx - s * .35, cy - s * .35, cx + s * .35, cy + s * .35, { farbe: f, d: .6 }) + S.linie(cx + s * .35, cy - s * .35, cx - s * .35, cy + s * .35, { farbe: f, d: .6 });
const kasten = (x, y, s) => S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
const linie0 = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.linie, d: .3 });
const hit = (i, y, h, w) => `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const BUCH = "ABCDEFGHIJKLMNOP";

const R = {
  okulieren(d, c) {
    const o = { fam: c.fam, size: c.size }, gap = 3, cw = (c.w - gap * 4) / 5, hh = Math.min(52, cw * 1.55), s = Math.min(9, fsz(c) * 2.2);
    let svg = "", y = 0; const br = [];
    d.perm.forEach((k, i) => {
      const x = i * (cw + gap);
      svg += `<rect data-item="${i}" x="${r2(x)}" y="0" width="${r2(cw)}" height="${r2(hh + s + 4)}" fill="#fff" fill-opacity="0"/>`;
      svg += S.bild(BILD(k + 1), x, 0, cw, hh);
      const bx = x + cw / 2 - s / 2 - (d.texte ? s * .7 : 0);
      svg += kasten(bx, hh + 3, s) + (c.loes ? txt(bx + s / 2, hh + 3 + s / 2 + fsz(c) * .35, String(k + 1), { ...o, anchor: "mitte", farbe: L, b: true }) : "");
      if (d.texte) { const tx = bx + s * 1.5; svg += kasten(tx, hh + 3, s) + (c.loes ? txt(tx + s / 2, hh + 3 + s / 2 + fsz(c) * .35, BUCH[d.perm2.indexOf(k)], { ...o, anchor: "mitte", farbe: L, b: true }) : ""); }
    });
    y = hh + s + 8;
    if (d.texte) {
      svg += txt(0, y + fsz(c) * .6, "Welcher Text passt zu welchem Bild?", { ...o, farbe: FARBE.grau, size: c.size * .85 }); y += fsz(c) * 1.4 + 2;
      d.perm2.forEach((k, j) => { const t = satz(`${BUCH[j]})  ${OKU[k][1]}`, { w: c.w - 2, ...o, x0: 0, y0: 0 }); svg += `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`; y += t.h + 2.5; });
    }
    br.push(d.texte ? y : hh + s + 6);
    return { h: y, svg, br };
  },
  reihe(d, c) {
    const o = { fam: c.fam, size: c.size }, st = REIHEN[d.was || "zyklus"][1], s = Math.min(8, fsz(c) * 2);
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
  art(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, rh = Math.max(10.5, fsz(c) * 2.6), pw = Math.max(...l.map(p => txtBreite(p, o))) + 6;
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) {
      const w = [...new Set(l.map(p => ARTEN[PART(p)]))], wm = mischen(w).join("  ·  "), t = satz(wm, { w: c.w - 8, ...os, x0: 4, y0: 3, align: "mitte" });
      svg += S.rect(.2, .2, c.w - .4, t.h + 6, { farbe: FARBE.hell, rx: 2.5, d: .35 }) + t.svg; y += t.h + 11;
    }
    l.forEach((p, i) => {
      svg += hit(i, y, rh, c.w) + txt(0, y + rh - 3.2, p, o) + linie0(pw, y + rh - 2.2, c.w);
      if (c.loes) svg += txt(pw + 2, y + rh - 3.4, ARTEN[PART(p)], { ...o, farbe: L });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  gv(d, c) { return zweiSpalten(d, c, d.items.map(t => [t, GV.find(x => x[0] === t)[1]]), GVT); },
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  begriffe(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, s = Math.min(8, fsz(c) * 2), lw = Math.max(...l.map(p => txtBreite(p, o))) + s + 8, rx = lw + 8, rw = c.w - rx;
    const sh = d.perm2.slice(0, l.length), pos = k => sh.indexOf(k);
    let y = 0, svg = ""; const br = [];
    l.forEach((p, i) => {
      const e = BEGRIFFE.find(b => b[0] === p), j = sh[i], ej = BEGRIFFE.find(b => b[0] === l[j]);
      void e;
      const t = satz(`${BUCH[i]})  ${ej[1]}`, { w: rw, ...o, x0: 0, y0: 0 }), rh = Math.max(s + 4, t.h + 4);
      svg += hit(i, y, rh, c.w) + txt(0, y + rh / 2 + fsz(c) * .35, p, o) + kasten(lw - s, y + (rh - s) / 2, s);
      if (c.loes) svg += txt(lw - s / 2, y + rh / 2 + fsz(c) * .36, BUCH[pos(i)], { ...o, anchor: "mitte", b: true, farbe: L });
      svg += `<g transform="translate(${r2(rx)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  tuete(d, c) {
    const n = Math.max(1, Math.min(4, +d.n || 2)), o = { fam: c.fam, size: Math.min(c.size, 12) }, gap = 8, sp = n === 1 ? 1 : 2, w = Math.min(86, (c.w - gap * (sp - 1)) / sp), h = 66, rows = Math.ceil(n / sp);
    const ex = mischen(TUETEN), jahr = String(new Date().getFullYear());
    let svg = ""; const br = [];
    for (let i = 0; i < n; i++) {
      const x = (n === 1 ? (c.w - w) / 2 : (i % sp) * (w + gap) + (sp === 2 ? 0 : 0)), y = Math.floor(i / sp) * (h + gap), fl = 9;
      svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
      svg += S.rect(x, y, w, h, { fill: "#fffdf3", farbe: FARBE.tinte, d: .45, rx: 1.5 }) + S.rect(x, y, w, fl, { fill: "#f1ead2", farbe: FARBE.tinte, d: .45, rx: 1.5 });
      svg += S.linie(x + 5, y + fl / 2, x + w - 5, y + fl / 2, { farbe: FARBE.hell, d: .35 });
      const rows2 = [["Pflanze", ex[i % ex.length][0]], ["Sorte", ex[i % ex.length][1]], ["Erntejahr", jahr], ["Aussaat", ""]];
      rows2.forEach(([l, e], k) => { const yy = y + fl + 9 + k * 11, lw = txtBreite(l + ":", { ...o, size: o.size * .85 }); svg += txt(x + 4, yy, l + ":", { ...o, size: o.size * .85, farbe: FARBE.grau }) + linie0(x + 6 + lw, yy + 1.2, x + w - 4); if (c.loes && e) svg += txt(x + 8 + lw, yy - .3, e, { ...o, farbe: L }); });
      svg += txt(x + w / 2, y + h - 3, "Samen nur kühl und trocken lagern", { ...o, size: o.size * .7, anchor: "mitte", farbe: FARBE.grau });
    }
    for (let r = 0; r < rows; r++) br.push(r * (h + gap) + h);
    return { h: rows * (h + gap) - gap, svg, br };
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
    if (korr) { const ly = y + Math.max(10, tt.h + 4) + 5.5, w0 = txtBreite("Berichtigung:", { ...os }); svg += txt(0, ly - 1, "Berichtigung:", { ...os, farbe: FARBE.grau }) + linie0(w0 + 2, ly, c.w); if (c.loes && a === 1 && k) { const av = c.w - w0 - 4, tb = txtBreite(k, os); svg += txt(w0 + 3.5, ly - 1.2, k, { ...os, size: tb > av ? os.size * av / tb : os.size, farbe: L }); } }
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}

/* ---------- Bausteine nach Fach und Thema ---------- */
AB.themenBausteine ||= [];
const EIN = [
  ...["okulieren"].map(k => ({ name: MODUS[k][1], typ: "saatgut", ic: MODUS[k][4], d: { modus: k } })),
  { name: "Okulieren: Bilder und Texte zuordnen", typ: "saatgut", ic: MODUS.okulieren[4], d: { modus: "okulieren", texte: true } },
  { name: "Entwicklungszyklus ordnen", typ: "saatgut", ic: MODUS.reihe[4], d: { modus: "reihe", was: "zyklus" } },
  { name: "Saatgut gewinnen: Reihenfolge", typ: "saatgut", ic: MODUS.reihe[4], d: { modus: "reihe", was: "saatgut" } },
  { name: "Kopfsteckling: Reihenfolge", typ: "saatgut", ic: MODUS.reihe[4], d: { modus: "reihe", was: "kopf" } },
  { name: "Steckholz: Reihenfolge", typ: "saatgut", ic: MODUS.reihe[4], d: { modus: "reihe", was: "steckholz" } },
  ...["art", "gv", "richtig", "begriffe", "tuete"].map(k => ({ name: MODUS[k][1], typ: "saatgut", ic: MODUS[k][4], d: { modus: k, n: STD_N[k] } })),
];
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "saatgut-vermehrung", themaName: "Saatgut und Vermehrung", eintraege: EIN });
})();
