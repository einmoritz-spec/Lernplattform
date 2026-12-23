/* Arbeitsblatt – Schall und Hören (Sachunterricht): Der Weg des Schalls, Was schwingt?, Wie weit ist das Gewitter weg?
   Inhalte nach Jonen u. a. (2008), KiNT-Box „Schall – was ist das?“, S. 12 (Instrumente), S. 15–16 (Weg des Schalls), S. 16–17 (Gewitterregel).
   Das Ohr beschriften: bausteine-ohr.js (nur mit Code). */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;
const fsz = c => c.size * PT;
const g = (x, y, s) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`;
const hit = (i, x, y, w, h) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const punkt = (x, y) => S.kreis(x, y, 1, { fill: FARBE.linie, farbe: "none" });
const kreuz = (cx, cy, s) => S.linie(cx - s * .35, cy - s * .35, cx + s * .35, cy + s * .35, { farbe: L, d: .6 }) + S.linie(cx + s * .35, cy - s * .35, cx - s * .35, cy + s * .35, { farbe: L, d: .6 });
const BUCH = "Jonen u. a. (2008), Schall – was ist das?, S. ";
const quelle = (d, c, r, s) => {
  if (d.quelle === false) return r;
  const q = satz("Quelle: " + BUCH + s, { w: c.w, fam: c.fam, size: c.size * .58, farbe: FARBE.grau, lh: 1.25, x0: 0, y0: r.h + fsz(c) * .6, ohneHilfe: true });
  return { h: r.h + q.h + fsz(c) * .7, svg: r.svg + q.svg, br: r.br };
};
const QUELLE_F = { t: "an", k: "quelle", l: "Quelle angeben" };
const anwSym = (d, anws, syms, a, s) => { if (!d.anw || anws.includes(d.anw)) d.anw = a; if (!d.sym || !d.sym.length || (d.sym.length === 1 && syms.includes(d.sym[0]))) d.sym = [s]; };
/* Mischen, möglichst ohne dass etwas an seinem Platz bleibt */
const versetzt = n => { let p, k = 0; do p = mischen([...Array(n).keys()]); while (n > 2 && ++k < 40 && p.some((x, i) => x === i)); return p; };

/* =====================================================================
   1. Der Weg des Schalls: 5 bis 9 Schritte in die richtige Reihenfolge bringen
   ===================================================================== */
const TON = {
  trommel: ["Trommel", "Das Fell der Trommel schwingt.", "Das Gehirn erkennt: Das war eine Trommel."],
  gitarre: ["Gitarre", "Die Saite der Gitarre schwingt.", "Das Gehirn erkennt: Das war eine Gitarre."],
  triangel: ["Triangel", "Das Metall der Triangel schwingt.", "Das Gehirn erkennt: Das war eine Triangel."],
};
/* [Satz, ab wie vielen Schritten er dabei ist] */
const WEG = [
  ["", 5], ["Die Luft schwingt mit.", 5], ["Die Ohrmuschel fängt den Schall auf.", 7], ["Das Trommelfell schwingt.", 5],
  ["Hammer, Amboss und Steigbügel schwingen.", 5], ["Das ovale Fenster schwingt.", 9], ["Die Flüssigkeit in der Hörschnecke schwingt.", 6],
  ["Nervenzellen schicken Signale zum Gehirn.", 8], ["", 5],
];
const wegVon = d => { const t = TON[d.ton] || TON.trommel, n = Math.max(5, Math.min(9, +d.n || 7)); return WEG.map((w, i) => [i === 0 ? t[1] : i === 8 ? t[2] : w[0], w[1]]).filter(w => w[1] <= n).map(w => w[0]); };
const WEG_ANW = ["Wie kommt der Ton ins Gehirn? Nummeriere."];
baustein("schallweg", {
  name: "Der Weg des Schalls", kat: "sache", versteckt: true, such: "schall hören ohr weg reihenfolge ordnen trommel trommelfell hammer amboss steigbügel hörschnecke gehirn schwingung",
  ic: "M4 9v6h3l5 4V5L7 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
  neu: () => ({ anw: WEG_ANW[0], sym: ["nummerieren"], ton: "trommel", n: 7, erste: true, nrFeld: "frei", quelle: true }),
  anw: WEG_ANW[0],
  stufen: { leicht: { n: 5 }, mittel: { n: 7 }, knifflig: { n: 9 } },
  f: [
    { t: "wahl", k: "ton", l: "Was klingt?", o: Object.entries(TON).map(([k, v]) => [k, v[0]]) },
    { t: "zahl", k: "n", l: "Schritte", min: 5, max: 9, gen: true },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben" },
    { t: "wahl", k: "nrFeld", l: "Zahlen schreiben", o: [["frei", "In Kästchen"], ["k5", "Kariert"]] },
    QUELLE_F,
  ],
  gen(d) { d.n = Math.max(5, Math.min(9, +d.n || 7)); d.perm = versetzt(d.n); },
  render(d, c) {
    const st = wegVon(d); if (!d.perm || d.perm.length !== st.length) this.gen(d);
    const o = { fam: c.fam, size: c.size }, s = Math.max(6, Math.min(8, fsz(c) * 2)), kw = d.nrFeld === "k5" ? 10 : s, kh = d.nrFeld === "k5" ? 5 : s;
    let y = 0, svg = ""; const br = [];
    d.perm.forEach(k => {
      const t = satz(st[k], { w: c.w - kw - 4, ...o, x0: 0, y0: 0 }), rh = Math.max(s + 3, t.h + 4), vor = d.erste !== false && k === 0;
      svg += AB.nrKasten(d.nrFeld, 0, y + (rh - kh) / 2, s, vor && !c.loes ? "" : k + 1, c, c.loes).svg;
      if (vor && !c.loes) svg += txt(d.nrFeld === "k5" ? 7.5 : s / 2, y + rh / 2 + fsz(c) * .34, "1", { ...o, b: true, anchor: "mitte" });
      svg += g(kw + 4, y + (rh - t.h) / 2, t.svg) + S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 });
      y += rh; br.push(y);
    });
    return quelle(d, c, { h: y, svg, br }, "15–16");
  },
});

/* =====================================================================
   2. Was schwingt? Instrumente und schwingende Teile (S. 12)
   ===================================================================== */
const TEILE = ["Saite", "Fell", "Metall", "Holz", "Luft", "Rohrblatt"];
const KLINGT = [
  ["Gitarre", 0], ["Geige", 0], ["Klavier", 0], ["Harfe", 0], ["Trommel", 1], ["Pauke", 1], ["Triangel", 2], ["Glockenspiel", 2], ["Becken", 2], ["Stimmgabel", 2],
  ["Xylofon", 3], ["Flöte", 4], ["Klarinette", 5], ["Oboe", 5], ["Saxofon", 5],
];
const TEIL = Object.fromEntries(KLINGT);
const WS_MODI = [["verbinden", "Verbinden", "Was schwingt? Verbinde.", "verbinden"], ["tabelle", "Ankreuzen", "Was schwingt? Kreuze an.", "ankreuzen"]];
const WS_ANWS = WS_MODI.map(m => m[2]), WS_SYMS = WS_MODI.map(m => m[3]);
const wsPool = d => KLINGT.map(x => x[0]).filter(x => d.rohr || TEIL[x] !== 5);
/* ausgewogen: reihum aus jeder Gruppe */
const wsWaehle = (pool, n) => { const nach = mischen(TEILE.map((_, i) => mischen(pool.filter(x => TEIL[x] === i))).filter(a => a.length)), out = []; let k = 0; while (out.length < n && nach.some(a => a.length)) { const a = nach[k++ % nach.length]; if (a.length) out.push(a.shift()); } return mischen(out); };
const wsSig = d => JSON.stringify([d.items, +d.n, AB.behalten(d), !!d.rohr]);
baustein("wasschwingt", {
  name: "Was schwingt?", kat: "sache", versteckt: true, such: "schall schwingung instrumente musik gitarre trommel triangel xylofon flöte saite fell schallquelle",
  ic: "M3 12c1.5-7 3-7 4.5 0s3 7 4.5 0 3-7 4.5 0 3 7 4.5 0",
  neu: () => ({ anw: WS_ANWS[0], sym: ["verbinden"], modus: "verbinden", n: 5, items: [], fest: false, rohr: false, quelle: true }),
  anw: WS_ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: WS_MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 15, gen: true },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "eigen", k: "items", l: "Auswahl", html: d => { const an = new Set(d.items || []); return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="items">${wsPool(d).map(p => `<button data-v="${p}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "wahlFest", l: "Auswahl beim Mischen behalten", gen: true },
    { t: "an", k: "rohr", l: "Auch Rohrblatt-Instrumente", gen: true },
    QUELLE_F,
  ],
  gen(d) {
    const pool = wsPool(d), m = WS_MODI.find(x => x[0] === d.modus) || WS_MODI[0];
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.wahlFest = true;
    const n = Math.max(2, Math.min(pool.length, +d.n || 5)), nochmal = wsSig(d) === d._sig && d._modus === d.modus;
    let l = (d.items || []).filter(x => pool.includes(x));
    if (!l.length || (nochmal && !AB.behalten(d)) || (d._rohr != null && d._rohr !== !!d.rohr && !AB.behalten(d))) l = wsWaehle(pool, n);
    else if (nochmal) l = mischen(l);
    else if (d._n != null && +d.n !== d._n) l = n < l.length ? l.slice(0, n) : [...l, ...wsWaehle(pool.filter(x => !l.includes(x)), n - l.length)];
    d.items = l; d.n = l.length; d.mix = Array.from({ length: 6 }, () => Math.random());
    d._items = [...l]; d._n = d.n; d._rohr = !!d.rohr; d._modus = d.modus; d._sig = wsSig(d);
    anwSym(d, WS_ANWS, WS_SYMS, m[2], m[3]);
  },
  render(d, c) {
    if (!d.items?.length || !d.mix) this.gen(d);
    else if (JSON.stringify(d.items) !== JSON.stringify(d._items)) { d.wahlFest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; d._sig = wsSig(d); }
    const l = d.items.filter(x => x in TEIL), da = [...new Set(l.map(x => TEIL[x]))].sort((a, b) => a - b);
    if (d.modus === "tabelle") return quelle(d, c, AB.kreuzTabelle(c, l.map(x => [x, da.indexOf(TEIL[x])]), da.map(i => TEILE[i])), "12");
    const o = { fam: c.fam, size: c.size }, lw = Math.max(...l.map(x => txtBreite(x, o))), rw = Math.max(...da.map(i => txtBreite(TEILE[i], o)));
    /* Verbindungsstrecke höchstens so breit, dass die Linien gut zu ziehen sind; Aufgabe mittig */
    const strecke = Math.min(c.w - lw - rw - 14, 70), x0 = Math.max(0, (c.w - lw - rw - 14 - strecke) / 2), xl = x0 + lw + 3.5, xr = xl + strecke + 4;
    const rh = Math.max(9, fsz(c) * 2.4), H = Math.max(l.length, da.length) * rh, recht = [...da].sort((a, b) => d.mix[a] - d.mix[b]);
    let svg = ""; const yl = i => (i + .5) * H / l.length, yr = i => (recht.indexOf(i) + .5) * H / recht.length;
    l.forEach((x, i) => { svg += hit(i, x0, yl(i) - rh / 2, lw + 6, rh) + txt(x0 + lw, yl(i) + fsz(c) * .33, x, { ...o, anchor: "rechts" }) + punkt(xl, yl(i)); });
    recht.forEach(i => { svg += punkt(xr, yr(i)) + txt(xr + 3.5, yr(i) + fsz(c) * .33, TEILE[i], o); });
    if (c.loes) l.forEach((x, i) => { svg += S.linie(xl + 1.2, yl(i), xr - 1.2, yr(TEIL[x]), { farbe: L, d: .45 }); });
    return quelle(d, c, { h: H, svg, br: [] }, "12");
  },
});

/* =====================================================================
   3. Wie weit ist das Gewitter weg? 3 Sekunden ≈ 1 Kilometer (S. 16–17)
   ===================================================================== */
const GW_MODI = [
  ["km", "Kilometer ausrechnen", "Wie weit ist das Gewitter weg? Rechne."],
  ["sek", "Sekunden ausrechnen", "Wie viele Sekunden dauert es vom Blitz bis zum Donner? Rechne."],
  ["beides", "Gemischt", "Ergänze die Tabelle."],
];
const GW_ANWS = GW_MODI.map(m => m[2]);
const REGEL = "Zähle die Sekunden vom Blitz bis zum Donner. 3 Sekunden bedeuten ungefähr 1 Kilometer.", KOMMT = "Kommt das Gewitter näher?";
AB.festeTexte = [...(AB.festeTexte || []), KOMMT];
const BLITZ = "M13 2 5 13h6l-2 9 9-12h-6z";
baustein("gewitter", {
  name: "Wie weit ist das Gewitter weg?", kat: "sache", versteckt: true, such: "gewitter blitz donner entfernung sekunden kilometer schallgeschwindigkeit schall rechnen",
  ic: BLITZ,
  neu: () => ({ anw: GW_ANWS[0], sym: ["schreiben"], modus: "km", n: 5, max: 10, regel: true, frage: true, quelle: true }),
  anw: GW_ANWS[0],
  stufen: { leicht: { modus: "km", max: 5 }, mittel: { modus: "km", max: 10 }, knifflig: { modus: "beides", max: 15 } },
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: GW_MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Zeilen", min: 1, max: 10, gen: true },
    { t: "zahl", k: "max", l: "Höchstens (km)", min: 3, max: 20, gen: true },
    { t: "wuerfel", l: "Neue Zahlen" },
    { t: "an", k: "regel", l: "Regel zeigen" },
    { t: "an", k: "frage", l: "Frage „Kommt es näher?“" },
    QUELLE_F,
  ],
  gen(d) {
    const max = Math.max(3, Math.min(20, +d.max || 10)), n = Math.max(1, Math.min(10, max, +d.n || 5));
    d.max = max; d.n = n; d.werte = mischen(Array.from({ length: max }, (_, i) => i + 1)).slice(0, n);
    d.offen = d.werte.map((_, i) => d.modus === "beides" ? i % 2 : d.modus === "sek" ? 1 : 0); if (d.modus === "beides") d.offen = mischen(d.offen);
    let a, b; do { [a, b] = mischen(Array.from({ length: max }, (_, i) => i + 1)); } while (Math.abs(a - b) < Math.min(2, max - 1)); d.paar = [a * 3, b * 3];
    const m = GW_MODI.find(x => x[0] === d.modus) || GW_MODI[0]; anwSym(d, GW_ANWS, ["schreiben"], m[2], "schreiben");
  },
  render(d, c) {
    if (!d.werte?.length || !d.paar) this.gen(d);
    const o = { fam: c.fam, size: c.size }; let y = 0, svg = ""; const br = [];
    if (d.regel !== false) { const t = satz(REGEL, { w: c.w - 16, ...o, x0: 12, y0: 2.5 }), h = t.h + 5;
      svg += S.rect(.2, .2, c.w - .4, h, { fill: "#fff8de", farbe: "#e0a400", d: .35, rx: 2 }) + `<g transform="translate(2.5 ${r2(h / 2 - 3.6)}) scale(.3)"><path d="${BLITZ}" fill="#f2b705" stroke="#b98900" stroke-width="1" stroke-linejoin="round"/></g>` + t.svg; y = h + 4; br.push(y - 1); }
    const W = Math.min(c.w, 120), x0 = (c.w - W) / 2, rh = Math.max(10, fsz(c) * 2.3), kopf = ["Blitz bis Donner", "Entfernung"], ok = { ...o, size: c.size * .85, b: true, farbe: FARBE.grau, anchor: "mitte" };
    kopf.forEach((t, k) => { svg += txt(x0 + W * (k + .5) / 2, y + fsz(c), t, ok); }); y += fsz(c) * 1.7;
    const y1 = y;
    d.werte.forEach((km, i) => {
      [[km * 3, km * 3 === 1 ? "Sekunde" : "Sekunden", 1], [km, "km", 0]].forEach(([z, eh, off], k) => {
        const cx = x0 + W * (k + .5) / 2, bw = 11, we = txtBreite(eh, o), xz = cx - (bw + 2 + we) / 2, bl = y + rh / 2 + fsz(c) * .35, frei = d.offen[i] === off;
        if (frei) svg += S.linie(xz, bl + .9, xz + bw, bl + .9, { farbe: FARBE.linie, d: .3 });
        if (!frei || c.loes) svg += txt(xz + bw - 1.5, bl, String(z), { ...o, anchor: "rechts", farbe: frei ? L : FARBE.tinte });
        svg += txt(xz + bw + 2, bl, eh, o);
      });
      svg += S.linie(x0, y, x0 + W, y, { farbe: FARBE.hell, d: .3 }); y += rh; br.push(y);
    });
    svg += S.linie(x0, y, x0 + W, y, { farbe: FARBE.hell, d: .3 }) + S.linie(x0 + W / 2, y1, x0 + W / 2, y, { farbe: FARBE.hell, d: .3 });
    if (d.frage !== false) {
      y += 5; const [a, b] = d.paar, t = satz(`Zuerst zählst du ${a} Sekunden, ein paar Minuten später ${b} Sekunden.`, { w: c.w, ...o, x0: 0, y0: y }); svg += t.svg; y += t.h + 1.5;
      const s = 5, bl = y + s * .5 + fsz(c) * .35, q = AB.labelSprache(0, bl, KOMMT, { ...o, b: true }, c, c.w * .7); svg += q.svg; const jn = [["ja", b < a], ["nein", b > a]], jb = jn.reduce((q, [w]) => q + s + 7.8 + txtBreite(w, o), -6), um = q.w + 6 + jb > c.w, dy = um ? s + 3 : 0; let x = um ? 0 : q.w + 6;
      y += dy;
      jn.forEach(([w, r]) => { svg += S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 }) + (c.loes && r ? kreuz(x + s / 2, y + s / 2, s * 1.3) : "") + txt(x + s + 1.8, bl + dy, w, o); x += s + 1.8 + txtBreite(w, o) + 6; });
      y += s + 2;
    }
    return quelle(d, c, { h: y, svg, br }, "16–17");
  },
});

/* ---------- Im Editor: Sachunterricht → Schall und Hören ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "schall", themaName: "Schall und Hören", eintraege: [
  E("Der Weg des Schalls: ordnen", "schallweg", { n: 7 }),
  E("Was schwingt? Verbinden", "wasschwingt", { modus: "verbinden" }),
  E("Was schwingt? Ankreuzen", "wasschwingt", { modus: "tabelle" }),
  E("Wie weit ist das Gewitter weg?", "gewitter", { modus: "km" }),
] });
})();
