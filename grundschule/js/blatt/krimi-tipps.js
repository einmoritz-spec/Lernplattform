/* Arbeitsblatt – Tippkarten zum Krimi-Rätsel: je Schritt eine Karte zum Ausschneiden. Oben steht, wohin man schaut, darunter der Gedankengang, die Lösung steht unten auf dem Kopf.
   Die Schritte rechnet krimi/js/tipps.js. Hier: Fall des Bausteins übersetzen und die Karten zeichnen. Läuft zum Rechnen auch in Node (tools/test/krimi_test.js) */
(() => {
"use strict";
const T = typeof Tipps !== "undefined" ? Tipps : require("../../../krimi/js/tipps.js"), P = typeof KrimiPruefen !== "undefined" ? KrimiPruefen : require("./krimi-pruefen.js");
/* Fall des Bausteins → Fall für tipps.js. Eigene Sätze werden so genannt, wie sie auf der Karte stehen */
function uebersetzt(f, maske = t => t) {
  const gut = e => e.h && P.gueltig(f, e.h), H = id => (f.hinweise[id] || []).filter(gut), S = (f.spuren || []).filter(gut), nenne = (id, e) => e.t ? P.text(f, id, e, maske).replace(/<\/?b>|\*\*/g, "").trim().replace(/([^.!?])$/, "$1.") : undefined;
  return { ...(f.luege ? { luege: 1 } : {}), karte: f.karte, raeume: Object.fromEntries(Object.entries(f.raeume).map(([k, r]) => [k, { ...r, name: maske(r.name), in: maske(r.in) }])), dinge: f.dinge, ...(f.woerter ? { woerter: { ...f.woerter, text: Object.fromEntries(Object.entries(f.woerter.text || {}).map(([k, t]) => [k, maske(t)])) } } : {}), personen: f.personen, loesung: f.loesung, der: f.der,
    hinweise: Object.fromEntries(f.personen.map(id => [id, H(id).map(e => e.h)])), saetze: Object.fromEntries(f.personen.map(id => [id, H(id).map(e => nenne(id, e))])), spuren: S.map(e => e.h), spurSaetze: S.map(e => nenne(null, e)),
    ...(f.schilder ? { schilder: P.zahlen(f) } : {}), name: id => maske(f.wer[id].n), kind: id => P.kind(f, id) };
}
const merk = new WeakMap(), karten = (f, maske) => { let k = merk.get(f); if (!k) { try { k = T.karten(uebersetzt(f, maske)); } catch { k = []; } merk.set(f, k); } return k; };
const aus = { uebersetzt, karten };
if (typeof module !== "undefined") { module.exports = aus; return; }

/* ---------- Zeichnen ---------- */
const { PT, S, txt, txtBreite, r2, schuetze } = AB, FAM = "Krimi", INK = "#2b2030", fett = t => t.replace(/<\/?b>/g, "**");
const SCHERE = (x, y) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(.17)" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="5" r="3.2"/><circle cx="5" cy="17" r="3.2"/><path d="M8 7L24 16M8 15L24 6"/></g>`;
function karte(k, w, c, o) {
  const p = 3.2, iw = w - 2 * p, gr = c.size * 1.25, kopf = c.size * PT * 2.4; let s = "", y = kopf + 1.6;
  const satz = (t, x, yy, b, z = {}) => AB.satz(fett(t), { x0: x, y0: yy, w: b, fam: c.fam, size: c.size, lh: 1.26, einfach: true, ...z });
  if (k.kopf) { const z = satz(k.kopf, p, y, iw); s += z.svg; y += z.h + 1.4; }
  k.gedanken.forEach((t, i) => { const m = c.size * PT * 1.45, z = satz(t, p + m + 1.4, y, iw - m - 1.4); s += S.kreis(p + m / 2, y + c.size * PT * .72, m / 2, { fill: "#ffffff", farbe: INK, d: .3 }) + txt(p + m / 2, y + c.size * PT * .72 + c.size * PT * .28, String(i + 1), { fam: FAM, size: c.size * .82, anchor: "mitte", farbe: INK }) + z.svg; y += Math.max(z.h, m) + 1.2; });
  /* Lösung: auf den Kopf gestellt, damit niemand sie aus Versehen liest */
  const l = satz(k.loesung, 0, 0, iw), lh = l.h + 2.6, h0 = y + .6 + lh;
  return { h: h0, male(x, y0, h) {
    const F = o.sw ? INK : o.F[k.figur] || INK, t = "Tipp " + k.nr; let g = S.rect(x, y0, w, h, { fill: "#ffffff", farbe: INK, d: .35, strich: "2 1.4" }) + S.rect(x + 1.2, y0 + 1.2, w - 2.4, kopf - 1.4, { fill: o.sw ? "#ffffff" : "#f7ecd2", farbe: INK, d: .45, rx: 1.6 });
    g += txt(x + p, y0 + kopf / 2 + .5 + gr * PT * .32, t, { fam: FAM, size: gr, farbe: INK }) + SCHERE(x + w / 2, y0 - 1.9);
    /* Kopf der Figur, wenn die Karte ohnehin mit ihr anfängt */
    if (o.bild && o.f.wer[k.figur] && k.kopf.includes(schuetze(o.f.wer[k.figur].n))) { const u = o.bild(k.figur), d = kopf - 1.4; g += `<image href="${u.src}" x="${r2(x + w - 1.2 - d * 1.25)}" y="${r2(y0 + 1.2)}" width="${r2(d * 1.25)}" height="${r2(d)}" preserveAspectRatio="xMidYMid slice"/>` + S.rect(x + w - 1.2 - d * 1.25, y0 + 1.2, d * 1.25, d, { farbe: INK, d: .45, rx: .6 }); }
    const ly = y0 + h - lh; g += S.rect(x + 1.2, ly - .4, w - 2.4, lh - .8, { fill: o.sw ? "#ffffff" : "#efeaf0", farbe: INK, d: .3, rx: 1.4 }) + `<g transform="rotate(180 ${r2(x + w / 2)} ${r2(ly + lh / 2 - .8)})">${S.g(x + p, ly + .5, l.svg)}</g>`;
    return g + S.g(x, y0, s);
  } };
}
/* Alle Karten in Spalten, immer in die kürzeste Spalte einer Zeile. Zeilen sind gleich hoch, dazwischen kann die Seite enden */
aus.blatt = (f, c0, W, o) => { let r = null; for (const g of [12.5, 11.5, 10.5]) { const q = blatt(f, c0, W, o, g); if (!q) return null; r ||= q; if (q.h <= (W >= 215 ? 168 : 240)) return q; } return r; };   // möglichst alles auf eine Seite
const blatt = (f, c0, W, o, gr) => {
  const l = karten(f, schuetze); if (!l.length) return null; const sp = W >= 215 ? 3 : W >= 130 ? 2 : 1, c = { ...c0, size: Math.max(10, Math.min(c0.size, gr)) }, ab = 5, w = (W - (sp - 1) * ab) / sp; let svg = "", y = 0; const br = [];
  const titel = c.size * 1.7; y += titel * PT * 1.05; svg += txt(0, y - titel * PT * .2, "Tippkarten" + (f.titel.trim() ? ": " + f.titel : ""), { fam: FAM, size: Math.min(titel, titel * W / Math.max(1, txtBreite("Tippkarten: " + f.titel, { fam: FAM, size: titel }))), farbe: INK });
  const e = AB.satz("Die Karten gehören der Reihe nach zusammen. Nimm die nächste erst, wenn du nicht weiterkommst. Lies immer nur einen Gedanken und schau dann in den Plan. Die Zahlen am Plan zeigen dir Zeile und Spalte.", { x0: 0, y0: y + .5, w: W, fam: c.fam, size: c.size, lh: 1.3, einfach: true }); svg += e.svg; y += e.h + 5;
  const K = l.map(k => karte(k, w, c, o));
  for (let i = 0; i < K.length; i += sp) { const z = K.slice(i, i + sp), h = Math.max(...z.map(q => q.h)); z.forEach((q, j) => { svg += q.male(j * (w + ab), y, h); }); y += h + ab; if (i + sp < K.length) br.push(y - ab / 2 - .1); }
  return { svg, h: y - ab + 1, br };
};
window.KrimiTipps = aus;
})();
