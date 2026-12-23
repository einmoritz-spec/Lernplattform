/* Arbeitsblatt – Bilderbücher (Deutsch): Was denken sie?
   Denkblasen füllen und eine Geschichte aus zwei Sichten erzählen, nach Eder, Seewald und Wildeisen (2017), S. 25–26. Zeichnungen und Beispiele: eigene. */
(() => {
"use strict";
const { txt, satz, S, FARBE, r2, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const L = FARBE.loes, G = "#222";
const pf = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}" stroke-linecap="round" stroke-linejoin="round"${o.s ? ` stroke-dasharray="${o.s}"` : ""}/>`;
const kr = (x, y, r, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}"/>`;
const satzT = (c, s, x, y, w, o = {}) => T(s, { w, fam: c.fam, size: o.size || c.size, x0: x, y0: y, lh: 1.3, farbe: o.farbe, align: o.align }, c);
const g = (x, y, k, t) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(k * 1000) / 1000})">${t}</g>`;
/* Nummer im Kreis mit Text daneben */
function schritt(c, nr, text, y) {
  const t = satzT(c, text, 12, y + 1.2, c.w - 12), h = Math.max(9, t.h + 1.2);
  return { svg: (c.aufgabeNr ? txt(1.5, y + 6.6, AB.teilName(nr - 1), { fam: c.fam, size: c.size }) : kr(5, y + 4.4, 4, { d: .6 }) + txt(5, y + 6.6, String(nr), { fam: c.fam, size: c.size, anchor: "mitte" })) + t.svg, h };
}

const li = (a, y, b) => S.linie(a, y, b, y, { d: .3 });
/* Antwort: Lösung in Rot oder Schreiblinien */
function antwort(c, x, y, n, loes) {
  if (c.loes && loes) { const t = satzT(c, loes, x, y, c.w - x, { farbe: L }); return { svg: t.svg, h: Math.max(n * 11, t.h + 2) }; }
  let s = ""; for (let i = 1; i <= n; i++) s += li(x, y + i * 11 - 2, c.w); return { svg: s, h: n * 11 };
}
const pt = (x, y, r = .9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G}"/>`;
/* Frage mit Nummer, darunter Lösung oder Schreiblinien */
function frage(c, nr, text, y, n, loes) { const q = schritt(c, nr, text, y); if (!n) return { svg: q.svg, h: q.h + 1.500 }; const a = antwort(c, 12, y + q.h, n, loes); return { svg: q.svg + a.svg, h: q.h + a.h + 3 }; }
const W = "#fff";
const vogel = pf("M-7 1 C-6 -3.500 -2 -4 0 -3.500 C.5 -6.500 4 -7.500 6 -5 C6.500 -4.300 6.700 -3.500 6.400 -2.500 C6 2 3 4.500 -1 4 C-3.500 3.700 -5.500 2.500 -7 1 Z M-7 1 L-11.500 -.5 L-10 2.500 L-5.500 2.500", { fill: W, d: .7 }) + pf("M6.500 -4.500 L9.300 -3.500 L6.500 -2.600", { fill: W, d: .6 }) + pt(4.200, -4.500, .55) + pf("M-3.500 .3 C-1.500 2 1 1.800 2.500 -.3", { d: .55 });
const wolke = (x, y, w, h) => { const n = Math.max(3, Math.round((w - 12) / 11)), m = 3; let p = `M${x + 6} ${y + 5}`; const sx = (w - 12) / n, sy = (h - 10) / m; for (let i = 0; i < n; i++) p += ` q${sx / 2} ${-Math.min(7, sx * .65)} ${sx} 0`; for (let i = 0; i < m; i++) p += ` q8 ${sy / 2} 0 ${sy}`; for (let i = 0; i < n; i++) p += ` q${-sx / 2} ${Math.min(7, sx * .65)} ${-sx} 0`; for (let i = 0; i < m; i++) p += ` q-8 ${-sy / 2} 0 ${-sy}`; return pf(p + "Z", { d: .7, fill: W }); };
const apfel = pf("M0 -8 C-4 -11.500 -12 -9 -11.500 0 C-11 8 -5.500 12 0 9.800 C5.500 12 11 8 11.500 0 C12 -9 4 -11.500 0 -8 Z", { fill: W, d: .9 }) + pf("M0 -8 C0 -11 1 -13 2.500 -15 M1.500 -12 C4 -15.500 8 -15.500 10 -13.500 C7.500 -10.500 4 -10.500 1.500 -12", { d: .7 });
const wurm = pf("M0 0 C3 -1 4 -4 3 -7 C2.300 -10 4 -12.500 6.800 -12 C9.500 -11.500 9.800 -8.500 7.800 -7.300 C7 -3 6 1 1.500 2.800", { fill: W, d: .8 }) + pt(6, -10, .5) + pt(8, -9.800, .5) + pf("M4 -4 l3 .8 M3.500 -7 l3.600 .3", { d: .45 });
const maus = pf("M-11 6 C-11 -2 -4 -6 3 -4 C8 -2.500 12 1 14 5 C10 7 -5 7.500 -11 6 Z", { fill: W, d: .8 }) + kr(4, -5, 3.200, { fill: W, d: .7 }) + kr(.5, -5.500, 2.600, { fill: W, d: .7 }) + pt(8.500, 1, .6) + pt(14, 5, .8) + pf("M-11 5 C-16 6 -17 1 -21 3 M11.500 5 l4 2 M11 6 l3 2.800", { d: .5 });
const katz = pf("M-11 -2 L-10.500 -12.500 L-4.500 -8 C-1.500 -8.800 1.500 -8.800 4.500 -8 L10.500 -12.500 L11 -2 C12 5.500 6 10.500 0 10.500 C-6 10.500 -12 5.500 -11 -2 Z", { fill: W, d: .9 }) + pt(-4.300, -.5, .9) + pt(4.300, -.5, .9) + pf("M-1.300 3 H1.300 L0 4.500 Z", { fill: G, d: .5 }) + pf("M0 4.500 C0 6.500 -2.500 7 -3.300 5.800 M0 4.500 C0 6.500 2.500 7 3.300 5.800 M-7 3.200 L-14 2 M-7 4.700 L-14 5.700 M7 3.200 L14 2 M7 4.700 L14 5.700", { d: .5 });
const flip = t => `<g transform="scale(-1 1)">${t}</g>`;
const blaeschen = (x, y, r) => kr(x, y + 3, 1.700) + kr(x + (r ? -2 : 2), y + 7, 1.100);

/* Bild je Paar, 174 mm breit; y = 0 liegt an der Unterkante der Denkblasen */
const BD_PAARE = [
  { k: "vw", h: 45, b: ["Mein Frühstück!", "Hoffentlich sieht er mich nicht!"],
    s: g(46, 24, 2, vogel) + g(122, 27, 1.250, apfel) + g(118, 28, 1.150, flip(wurm)) + pf("M22 36.500 C50 33 66 35 76 36 M30 36 l-3 5", { d: .9 }) + pf("M44 32 v3.500 M49 32 v3.500", { d: .7 }) + blaeschen(52, 1, false) + blaeschen(112, 1, true) },
  { k: "km", h: 45, b: ["Die hole ich mir!", "Mmh, Käse!"],
    s: g(49, 26, 1.150, pf("M-7 8 C-12 -4 -30 -6 -31 6 C-31.500 10 -30 13 -28 13 H8 M-31 8 C-36 9 -38 2 -34.500 -1", { fill: W, d: .9 }) + katz) + g(124, 29, 1.250, flip(maus)) + pf("M87 36 L100 36 L100 29 L87 34 Z", { fill: W, d: .8 }) + kr(91.500, 34.300, .8) + kr(96.500, 32.800, 1) + pf("M10 41.200 H164", { d: .5, farbe: "#888" }) + blaeschen(55, 1, false) + blaeschen(116, 1, true) },
];
const BD_ANW = "Was denken sie?", BDF = ["Schreibe in die Blasen, was sie denken. Jede Sprache geht.", "Wähle ein Bild.", "Erzähle die Geschichte erst vom einen Tier aus, dann vom anderen. Was ändert sich?"], BD_L = "Zum Beispiel: Ein Tier freut sich. Das andere hat Angst.";
baustein("wasdenken", {
  name: "Was denken sie?", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "denkblase denkblasen gedanken perspektive perspektivwechsel sichtweise bilderbuch textfrei textlos mehrsprachig erzählen vogel wurm katze maus",
  ic: "M4 5h16v8H4zM9 16h.01M7 19h.01M15 16h.01M17 19h.01",
  neu: () => ({ anw: BD_ANW, sym: ["schreiben", "sprechen"], vw: true, km: true, sicht: true }),
  anw: BD_ANW,
  f: [{ t: "an", k: "vw", l: "Vogel und Wurm", standard: true }, { t: "an", k: "km", l: "Katze und Maus", standard: true }, { t: "an", k: "sicht", l: "Aus zwei Sichten erzählen", standard: true }],
  render(d, c) {
    const halb = c.w < 120, k = c.w / 174, br = [], bw = halb ? c.w / 2 - 3.500 : 78, bh = halb ? 36 : 32; let P = BD_PAARE.filter(p => d[p.k] !== false), s = "", y = 0; if (!P.length) P = [BD_PAARE[0]];
    for (const p of P) {
      [0, 1].forEach(i => { const x = i ? c.w - bw - 1.500 : 1.500; s += g(x, y + 2.500, 1, wolke(0, 0, bw, bh));
        if (c.loes) { const t = satz(p.b[i], { w: bw - 13, fam: c.fam, size: c.size, x0: x + 7, y0: 0, lh: 1.300, align: "mitte", farbe: L }); s += g(0, y + 2.500 + (bh - t.h) / 2, 1, t.svg); } });
      s += g(0, y + bh + 2.500, k, p.s); y += bh + 2.500 + p.h * k + 2; br.push(y - 1);
    }
    let q = frage(c, 1, BDF[0], y, 0); s += q.svg; y += q.h; br.push(y - 1);
    if (d.sicht !== false) { q = frage(c, 2, (P.length > 1 ? BDF[1] + " " : "") + BDF[2], y, 1, BD_L); s += q.svg; y += q.h; }
    return { h: y - 2, svg: s, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), ...BDF, BD_L];

/* ---------- Im Editor: Deutsch → Bilderbücher ---------- */
AB.themenBausteine ||= [];
AB.themenBausteine.push({ fach: "deutsch", fachName: "Deutsch", thema: "bilderbuch", themaName: "Bilderbücher", eintraege: [{ name: "Was denken sie?", typ: "wasdenken", ic: AB.B.wasdenken.ic, d: {} }] });
})();
