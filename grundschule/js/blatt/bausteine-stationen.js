/* Arbeitsblatt – Stationsarbeit: Karten für kleine Versuche (Station, Sozialform, Material, Versuche mit Fragen).
   Zwei Fassungen: „Großes Bild“ (ein Bild oben, Fragen rechts) und „Bildhilfen“ (ein Bild je Versuch); ganze oder halbe Seite.
   Daten: AB.STATIONEN aus js/blatt/stationen-*.js (nur mit Code). Regeln für neue Stationen: Lernplattform-Privat/plan/STATIONEN_PRUEFUNG.md –
   Die Anleitung sagt genau, was die Kinder tun; was dabei passiert, steht nur in der Lösung (loes). */
(() => {
"use strict";
const ALLE = () => AB.STATIONEN || [];
if (!ALLE().length) return;
const { txt, txtBreite, satz, S, FARBE, PT, r2, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const SW = "#111", TRENN = "#b9bec3", L = FARBE.loes;
const st = id => ALLE().find(s => s.id === id);
const liste = d => { const l = (d.karten || []).filter(st).sort((a, b) => st(a).nr - st(b).nr); return l.length ? l : [ALLE()[0].id]; };
/* Stationen ohne Bild je Versuch gibt es nur mit großem Bild, Stationen ohne großes Bild nur mit Bildhilfen */
const mitHilfen = s => s.versuche.every(v => v.bild);
/* Bild einer Station: Zeichnung mit eigenen Maßen { b, h, svg } auf die Breite w */
const bild = (B, x, y, w) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${Math.round(w / B.b * 1e4) / 1e4})">${B.svg}</g>`;
const sym = (pfade, x, y, g, d = 2.1) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${Math.round(g / 24 * 1e4) / 1e4})" fill="none" stroke="${SW}" stroke-width="${d}" stroke-linecap="round" stroke-linejoin="round">${pfade}</g>`;
/* Symbole: Tabler Icons (MIT) „user“, „users“, „arrows-exchange“ */
const SYM = {
  allein: '<path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/>',
  partner: '<path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0 -3 -3.85"/>',
  tausch: '<path d="M7 10h14l-4 -4M17 14h-14l4 4"/>',
};
const SOZ = { allein: "allein", partner: "zu zweit" };
AB.festeTexte = [...(AB.festeTexte || []), "Ihr braucht:", "Du brauchst:", ...Object.values(SOZ), ...ALLE().flatMap(s => [s.name, s.braucht, s.brauchtExtra, s.ende, ...s.versuche.flatMap(v => [...v.tun, v.frage, v.zusatz])]).filter(Boolean).map(t => t.replace(/\*\*/g, ""))];

/* Karte in gedachter Größe B × H (mm, Hochformat); die Schrift wird so groß, wie es passt */
const B = 194;
function karte(d, c, s, nr, H, klein) {
  const fam = d.schrift === "blatt" ? c.fam : "Andika", hilfen = mitHilfen(s) && (d.ansicht !== "gross" || !s.bild), rand = 11, iw = B - 2 * rand;
  /* Rahmen mit Reitern */
  let kopf = S.rect(.5, 6, B - 1, H - 6.5, { farbe: SW, d: .75, rx: 7 });
  const o0 = { fam, ohneHilfe: true }, nrT = String(nr), wS = txtBreite("Station", { ...o0, size: 18, b: true }), wN = txtBreite(nrT, { ...o0, size: 40, b: true }), wR = wS + wN + 16;
  kopf += S.rect(rand - 4, 0, wR, 17.5, { fill: SW, farbe: "none", rx: 4 }) + txt(rand + 2, 11.6, "Station", { ...o0, size: 18, b: true, farbe: "#fff" }) + txt(rand + 6 + wS, 14.2, nrT, { ...o0, size: 40, b: true, farbe: "#fff" });
  if (SOZ[s.sozial]) { const t = SOZ[s.sozial], w = txtBreite(t, { ...o0, size: 17, b: true }) + 20; kopf += S.rect(B - rand + 4 - w, .5, w, 11.5, { fill: "#fff", farbe: SW, d: .75, rx: 4 }) + sym(SYM[s.sozial], B - rand + 8.5 - w, 2.5, 7.5) + txt(B - rand + 18 - w, 8.4, t, { ...o0, size: 17, b: true, farbe: SW }); }
  /* Titel */
  const ts = Math.min(44, 44 * (iw - 4) / Math.max(1, txtBreite(s.name, { fam, size: 44, b: true })));
  const tt = T(`**${s.name}**`, { fam, size: ts, w: iw, x0: rand, y0: 20.5, align: "mitte", lh: 1.1, farbe: SW }, c); kopf += tt.svg;
  /* nur ein Versuch: ohne Nummer, dafür ein größeres Bild */
  const dabei = s.versuche.filter(v => !v.extra || d.extra), einer = dabei.length === 1;
  const yT = 20.5 + tt.h, fuss = s.ende ? 15 : 3;
  for (let fs = hilfen ? 17.5 : einer ? 19 : 16; fs >= 9; fs -= .5) {
    const e = fs * PT, o = { fam, size: fs, farbe: SW, lh: 1.4 };
    let y = yT, svg = "";
    if (!hilfen && s.bild) { const bw = Math.min((einer ? 140 : klein ? 66 : 76) * (s.bild.breit || 1), (einer ? 104 : klein ? 56 : 66) * s.bild.b / s.bild.h), bh = bw * s.bild.h / s.bild.b; y += 2.5; svg += bild(s.bild, (B - bw) / 2, y, bw); y += bh + 1; }
    const m = T(`**${s.sozial === "allein" ? "Du brauchst:" : "Ihr braucht:"}** ${d.extra && s.brauchtExtra || s.braucht}`, { ...o, w: iw, x0: rand, y0: y + 1.5, align: "mitte" }, c); svg += m.svg; y += m.h + 4.5;
    const unten = H - fuss - 3, r = 5, vorn = einer ? 0 : 2 * r + 5, xT = rand + vorn, fw = 77;
    /* Versuche: erst messen, dann den freien Platz gleichmäßig verteilen */
    const block = (texte, w, op) => { let yy = 0, sv = ""; texte.forEach((t, i) => { if (i) yy += e * .3; const q = T(t, { ...o, ...op, w, x0: 0, y0: yy }, c); sv += q.svg; yy += q.h; }); return { svg: sv, h: yy }; };
    const zeilen = dabei.map(v => {
      const pad = e * .75, wF = hilfen ? iw - vorn - 66 : fw, wi = wF - 2 * pad;
      const f = block([...v.frage.split("\n").map(t => `**${t}**`), ...(v.zusatz ? [v.zusatz] : [])], wi), ant = c.loes && v.loes ? T(v.loes, { ...o, size: fs * .85, farbe: L, w: wi, x0: 0, y0: f.h + e * .2 }, c) : null;
      const fh = f.h + (ant ? ant.h + e * .2 : 0) + 2 * pad * .7, fsvg = `<g transform="translate(${r2(pad)} ${r2(pad * .7)})">${f.svg}${ant ? ant.svg : ""}</g>`;
      if (hilfen) { const t = block(v.tun, wF), bw = v.bild.breit || 56, bh = bw * v.bild.h / v.bild.b;
        const kb = Math.min(wF, Math.max(...[v.frage, v.zusatz || ""].flatMap(x => x.split("\n")).map((x, i) => txtBreite(x, { fam, size: fs, b: true }))) + 2 * pad + 1), bl = ant || kb > wF * .92 || AB.blattSprache?.(c) ? wF : kb;
        return { h: Math.max(bh, t.h + e * .7 + fh), z: hh => bild(v.bild, xT + (60 - bw) / 2 - 2, (hh - bh) / 2, bw) + `<g transform="translate(${r2(xT + 66)} ${r2((hh - t.h - e * .7 - fh) / 2)})">${t.svg}<g transform="translate(0 ${r2(t.h + e * .7)})">${S.rect(0, 0, bl, fh, { farbe: SW, d: .6, rx: 4 })}${fsvg}</g></g>` }; }
      const t = block(v.tun, iw - vorn - fw - 8);
      return { h: Math.max(t.h, fh), z: hh => { const x = B - rand - fw, yf = (hh - fh) / 2, ym = hh / 2;
        /* Sprechblase mit Spitze zur Anleitung */
        return `<g transform="translate(${r2(xT)} ${r2((hh - t.h) / 2)})">${t.svg}</g><path d="M${r2(x + 4)} ${r2(yf)}H${r2(x + fw - 4)}a4 4 0 0 1 4 4V${r2(yf + fh - 4)}a4 4 0 0 1 -4 4H${r2(x + 4)}a4 4 0 0 1 -4 -4V${r2(Math.min(ym + 2.6, yf + fh - 4))}L${r2(x - 3)} ${r2(ym)}L${r2(x)} ${r2(Math.max(ym - 2.6, yf + 4))}V${r2(yf + 4)}a4 4 0 0 1 4 -4Z" fill="#fff" stroke="${SW}" stroke-width=".6" stroke-linejoin="round"/><g transform="translate(${r2(x)} ${r2(yf)})">${fsvg}</g>`; } };
    });
    const luft = 5, ges = zeilen.reduce((a, z) => a + z.h + luft, 0), frei = unten - y - ges;
    if (frei < 0 && fs > 9) continue;
    svg += S.linie(rand, y, B - rand, y, { farbe: SW, d: .5 });
    zeilen.forEach((z, i) => {
      const hh = z.h + luft + Math.max(0, frei) / zeilen.length;
      if (i) svg += S.linie(rand, y, B - rand, y, { farbe: TRENN, d: .45 });
      svg += `<g transform="translate(0 ${r2(y)})">${einer ? "" : S.kreis(rand + r, hh / 2, r, { farbe: SW, d: .6 }) + txt(rand + r, hh / 2 + 17 * PT * .355, String(i + 1), { ...o0, size: 17, b: true, anchor: "mitte", farbe: SW })}${z.z(hh)}</g>`; y += hh;
    });
    if (s.ende) { const f = Math.min(fs, 17, 17 * (iw - 12) / txtBreite(s.ende, { fam, size: 17 })), w = txtBreite(s.ende, { fam, size: f }), x = (B - w - 11) / 2, yF = unten + 7;
      const q = AB.blattSprache?.(c) ? T(s.ende, { ...o, size: Math.min(f, 12), w: iw - 12, x0: rand + 11, y0: unten + 1 }, c) : null;
      svg += S.linie(rand, unten, B - rand, unten, { farbe: SW, d: .5 }) + (q ? sym(SYM.tausch, rand, unten + 3, 8) + q.svg : sym(SYM.tausch, x, yF - 1.2, 8) + txt(x + 11, yF + 4.6, s.ende, { fam, size: f, farbe: SW })); }
    return kopf + svg;
  }
}
baustein("stationen", {
  name: "Stationsarbeit", kat: "sache", versteckt: true, ohneBeispiel: true,
  such: "station stationen stationsarbeit stationenlernen versuch versuche experiment karte werkstatt " + ALLE().map(s => s.name + " " + (s.such || "")).join(" ").toLowerCase(),
  ic: "M5 3h14v18H5zM5 8h14M9 12h6M9 16h6",
  /* halbe Seite: Blatt quer, damit zwei Karten aufrecht nebeneinander stehen */
  blatt: b => ({ ...AB.BOGEN_BLATT(), format: b.groesse === "halb" ? "quer" : "hoch" }), blattFolgt: true,
  neu: () => ({ anw: "", karten: [ALLE()[0].id], ansicht: "hilfen", groesse: "ganz", fuellen: true, extra: false, nr: 1, schrift: "andika", quelle: true }),
  f: [
    { t: "eigen", k: "karten", l: "Stationen", wenn: () => ALLE().length > 1, html: d => { const an = new Set(liste(d)); return `<div class="ab-seg mehr raster" style="--sp:1" data-mehrliste="karten">${ALLE().map(s => `<button data-v="${s.id}" class="${an.has(s.id) ? "an" : ""}">${s.name}</button>`).join("")}</div>`; } },
    { t: "wahl", k: "ansicht", l: "Fassung", o: [["hilfen", "Bildhilfen"], ["gross", "Großes Bild"]], wenn: d => liste(d).some(id => mitHilfen(st(id)) && st(id).bild) },
    { t: "wahl", k: "groesse", l: "Größe", o: [["ganz", "Ganze Seite"], ["halb", "Halbe Seite"]], gen: true },
    { t: "an", k: "fuellen", l: "Seite mit Kopien füllen", standard: true, wenn: d => d.groesse === "halb" },
    /* Versuche mit extra: true sind Zusatzversuche und nur auf Wunsch dabei */
    { t: "an", k: "extra", l: "Zusatzversuch", wenn: d => liste(d).some(id => st(id).versuche.some(v => v.extra)) },
    { t: "zahl", k: "nr", l: "Nummer", min: 1, max: 30, step: 1 },
    { t: "wahl", k: "schrift", l: "Schrift", o: [["andika", "Andika"], ["blatt", "Wie das Blatt"]] },
    { t: "an", k: "quelle", l: "Quelle angeben", standard: true, wenn: d => liste(d).some(id => st(id).quelle) },
  ],
  gen(d) { d.karten = liste(d); },
  render(d, c) {
    const l = liste(d), erste = st(l[0]).nr || 1;
    /* andere Auswahl: Nummern wieder wie vorgesehen (jede Station behält ihre eigene) */
    if (d._karten !== l.join()) { if (d._karten != null) d.nr = erste; d._karten = l.join(); }
    const halb = d.groesse === "halb", quer = AB.bogen(c, d).W > AB.bogen(c, d).H;
    const sp = halb && quer ? 2 : 1, zeilen = halb && !quer ? 2 : 1, n = halb && d.fuellen !== false ? Math.ceil(l.length / 2) * 2 : l.length;
    return AB.kartenBogen(c, d, sp, zeilen, n, (i, w, h) => {
      const j = i % l.length, s = st(l[j]), q = d.quelle !== false && s.quelle ? 3.6 : 0;
      /* liegt der Kasten quer, wird die Karte gedreht – geschnitten wird genauso */
      const dreh = w > h, bw = dreh ? h : w, bh = (dreh ? w : h) - q, k = bw / B, karteSvg = karte(d, c, s, (+d.nr || erste) + (s.nr || 1) - erste, bh / k, halb);
      const innen = `<g transform="scale(${Math.round(k * 1e5) / 1e5})">${karteSvg}</g>` + (q ? txt(1, bh + q - .4, "Nach: " + s.quelle, { fam: d.schrift === "blatt" ? c.fam : "Andika", size: 6.5, farbe: FARBE.grau, ohneHilfe: true }) : "");
      return dreh ? `<g transform="translate(${r2(w)} 0) rotate(90)">${innen}</g>` : innen;
    });
  },
});
/* Editor: beim jeweiligen Thema */
AB.themenBausteine ||= [];
for (const s of ALLE()) {
  const e = { name: "Station: " + s.name.replace(/^(Der|Die|Das) /, ""), such: s.such, typ: "stationen", ic: AB.B.stationen.ic, d: { karten: [s.id], nr: s.nr || 1 } };
  const t = AB.themenBausteine.find(t => t.fach === s.fach && t.thema === s.thema);
  if (t) t.eintraege.push(e);
}
})();
