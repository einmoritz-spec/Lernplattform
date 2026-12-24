/* Arbeitsblatt – Bewertungs- und Checklistenbögen (Checkliste, Smiley-Bogen, Bewertung je Kind, Klassenübersicht)
   Immer ein Stück: kein Seitenumbruch; die Schrift passt sich der Seitenhöhe an. */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, smiley, x: esc } = AB;
const FORMEN = [["check", "Checkliste für Kinder (erledigt)"], ["smiley", "Smiley-Bogen"], ["kind", "Bewertung je Kind (Punkte)"], ["klasse", "Klassenübersicht (quer)"]];
const THEMEN = () => [...Object.entries(AB.BEWERTUNG).map(([k, v]) => [k, v.name]), ["eigen", "Eigene Kriterien"]];
const LINIE = "#2f3a46", FEIN = "#9aa5b1";

/* Eigene Kriterien: je Zeile  Bereich | Kriterium | Punkte */
function eigenModell(d) {
  const zeilen = [];
  for (const z of String(d.text || "").split("\n").map(s => s.trim()).filter(z => z.replace(/\|/g, "").trim())) {
    const [b, t, p] = z.split("|").map(s => s.trim());
    zeilen.push({ b: t === undefined ? "" : b, k: [[t === undefined ? b : t, p === undefined || p === "" ? 1 : (/^\d+(-\d+)?$/.test(p) ? p : 1)]] });
  }
  const ges = zeilen.reduce((a, z) => a + z.k.reduce((s, k) => s + (parseInt(k[1]) || 0), 0), 0);
  return { name: "Eigene Kriterien", titel: d.titel || "Bewertung", ges: String(ges), zeilen };
}
const modell = d => d.thema === "eigen" ? eigenModell(d) : AB.BEWERTUNG[d.thema] || AB.BEWERTUNG.buch;
const textVon = z => z.k.map(k => k[0]).filter(Boolean).join(" ");
const ichListe = m => m.ich || m.zeilen.map(z => [z.b, textVon(z) || z.b]);
const ausListe = m => m.aus || m.zeilen.map(z => textVon(z) || z.b);

/* ---------- Zeichnen ---------- */
function zeichne(d, c, fs, w, m, form, hoehe) {
  const o = { fam: c.fam, size: fs, lh: 1.25 }, pad = 1.6, min = form === "klasse" ? 7 : 7.5;
  const zelle = (t, cw, extra = {}) => satz(extra.b ? [{ t, b: true }] : String(t), { ...o, ...extra, w: Math.max(4, cw - 2 * pad), x0: 0, y0: 0 });
  let svg = "", y = 0;
  /* Kopf: Titel, Untertitel, Name */
  const titel = d.titelAn === false ? null : { check: "Checkliste – ", smiley: "Auswertungsbogen – ", kind: "Leistungsbewertung – ", klasse: "Übersicht Klasse – " }[form] + m.name;
  const tt = d.titelAn === false ? null : m.kind ? m.titel : titel;
  if (tt) { const t = satz([{ t: tt, b: true }], { ...o, size: fs * 1.35, w, x0: 0, y0: 0 }); svg += t.svg; y += t.h + 1; }
  if (m.unter && form !== "check" && form !== "smiley") { const t = satz(m.unter, { ...o, size: fs * .95, w, x0: 0, y0: 0, farbe: FARBE.grau }); svg += S.g(0, y, t.svg); y += t.h + 1; }
  if ((form === "kind" || form === "check") && d.name !== false) {
    const lw = 18; svg += txt(0, y + 6, "Name:", { fam: c.fam, size: fs }); svg += S.linie(lw + 2, y + 6.4, w * (form === "kind" ? .55 : .6), y + 6.4, { d: .3, farbe: FEIN }); y += 9;
  }
  y += 1;
  const zeigeP = d.punkte !== false && (form === "kind" || form === "klasse");
  const pBr = Math.max(14, ...[m.ges, ...(m.zeilen || []).flatMap(z => z.k.map(k => k[1]))].map(v => txtBreite("/ " + v, { fam: c.fam, size: fs }) + 2 * pad + 2));
  /* Spalten */
  let cols, kopf = null;
  if (form === "check") { const e = 17, b = Math.min(w * .3, 52); cols = [b, w - b - e, e]; kopf = ["", "", "erledigt"]; }
  else if (form === "smiley") { const e = 13; cols = [w - 3 * e, e, e, e]; kopf = ["Kriterien", "gut", "mittel", "schlecht"]; }
  else if (form === "kind") { const p = zeigeP ? pBr : 0, b = Math.min(w * .26, 44); cols = [b, w - b - p, ...(p ? [p] : [])]; kopf = m.kind ? ["Bereich", "Was muss ich beachten?", ...(p ? ["Punkte"] : [])] : ["Bereich", "Kriterium", ...(p ? ["Punkte"] : [])]; }
  else { const n = Math.max(1, Math.min(30, d.spalten || 12)), p = zeigeP ? pBr : 0, kw0 = Math.min(13, Math.max(6, (w - 120) / n)), kw = kw0, lab = w - n * kw; const b = Math.min(lab * .3, 44); cols = [b, lab - b - p, ...(p ? [p] : []), ...Array(n).fill(kw)]; kopf = null; }
  const xs = cols.reduce((a, v) => (a.push(a[a.length - 1] + v), a), [0]);
  const tabY0 = y; let zeilenSvg = "", horiz = [];
  const kidSp = form === "klasse" ? cols.length - (zeigeP ? 3 : 2) : 0;
  const zelleSvg = (t, i, yy, opt = {}) => { const s = zelle(t, cols[i], opt); return { h: s.h + 2 * pad, svg: S.g(xs[i] + pad, yy + pad, s.svg) }; };
  const pText = (p, i, yy, hh) => txt(xs[i + 1] - pad - 1, yy + hh / 2 + fs * PT * .33, "/ " + p, { fam: c.fam, size: fs, anchor: "rechts" });
  /* Kopfzeile */
  if (kopf) {
    const hs = kopf.map((t, i) => t && !(form === "smiley" && i > 0) ? zelle(t, cols[i], { b: true, size: fs * .9 }).h : 0), hh = Math.max(7, Math.max(...hs) + 2 * pad);
    kopf.forEach((t, i) => {
      if (!t) return;
      if (form === "smiley" && i > 0) zeilenSvg += smiley(xs[i] + cols[i] / 2, y + hh / 2, Math.min(4.2, hh / 2 - .8), ["", "gut", "mittel", "schlecht"][i], LINIE);
      else { const s = zelle(t, cols[i], { b: true, size: fs * .9 }); const cx = form === "check" && i === 2 ? xs[i] + (cols[i] - Math.min(cols[i] - 2 * pad, s.w || 0)) / 2 : xs[i] + pad; zeilenSvg += S.g(form === "check" ? xs[i] + pad : cx, y + (hh - s.h) / 2, s.svg); }
    });
    y += hh; horiz.push(y);
  }
  if (form === "klasse") {
    const hh = 6.5; zeilenSvg += txt(pad, y + hh / 2 + fs * PT * .33, "Name", { fam: c.fam, size: fs * .9 }); y += hh; horiz.push(y);
  }
  /* Zeilen */
  const gruppen = form === "check" ? ichListe(m).map(([b, t]) => ({ b, subs: [[t]] })) : form === "smiley" ? ausListe(m).map(t => ({ b: "", subs: [[t]] })) : m.zeilen.map(z => ({ b: z.b, subs: z.k.map(k => [k[0], k[1]]) }));
  const fest = hoehe && hoehe.zeile;  // feste Zeilenhöhe (aus der Anpassung)
  for (const g of gruppen) {
    const subs = g.subs.map(s => {
      let h = min;
      if (form === "check") h = Math.max(h, zelle(s[0], cols[1]).h + 2 * pad);
      else if (form === "smiley") h = Math.max(h, zelle(s[0], cols[0]).h + 2 * pad);
      else h = Math.max(h, zelle(s[0] || " ", cols[1]).h + 2 * pad);
      return h;
    });
    const bh = form === "smiley" ? 0 : (g.b ? zelle(g.b, cols[0], { b: true, size: fs * .9 }).h + 2 * pad : 0);
    const sum = subs.reduce((a, v) => a + v, 0);
    if (bh > sum) subs[subs.length - 1] += bh - sum;
    let yy = y;
    g.subs.forEach((s, j) => {
      const hh = subs[j];
      if (form === "check") {
        zeilenSvg += zelleSvg(g.b, 0, yy, { b: true, size: fs * .9 }).svg + zelleSvg(s[0], 1, yy).svg;
        zeilenSvg += S.rect(xs[2] + cols[2] / 2 - 2.6, yy + hh / 2 - 2.6, 5.2, 5.2, { d: .4, rx: .6, farbe: LINIE });
      } else if (form === "smiley") {
        zeilenSvg += zelleSvg(s[0], 0, yy).svg;
      } else {
        if (j === 0 && g.b) zeilenSvg += zelleSvg(g.b, 0, yy, { b: true, size: fs * .9 }).svg;
        if (s[0]) zeilenSvg += zelleSvg(s[0], 1, yy).svg;
        if (zeigeP) zeilenSvg += pText(s[1], 2, yy, hh);
      }
      if (j < g.subs.length - 1) { zeilenSvg += S.linie(form === "smiley" ? 0 : xs[1], yy + hh, w, yy + hh, { d: .15, farbe: FEIN }); }
      yy += hh;
    });
    y = yy; horiz.push(y);
  }
  if ((form === "kind" || form === "klasse") && m.ges) {
    const hh = 7; zeilenSvg += txt(xs[1] + pad, y + hh / 2 + fs * PT * .33, d.gesamtText || (form === "klasse" ? "Gesamtpunktzahl" : "Summe"), { fam: c.fam, size: fs, anchor: "start" });
    if (zeigeP) zeilenSvg += pText(m.ges, 2, y, hh); y += hh; horiz.push(y);
  }
  /* Rahmen und Linien */
  const tabH = y - tabY0; let gitter = S.rect(0, tabY0, w, tabH, { d: .5, farbe: LINIE });
  const vStart = form === "klasse" ? tabY0 : tabY0;
  for (let i = 1; i < cols.length; i++) gitter += S.linie(xs[i], vStart, xs[i], y, { d: .3, farbe: i > (form === "klasse" ? cols.length - kidSp - 1 : 99) ? FEIN : LINIE });
  for (const yy of horiz.slice(0, -1)) gitter += S.linie(0, yy, w, yy, { d: .3, farbe: LINIE });
  return { svg: svg + gitter + zeilenSvg, h: y };
}

function bogen(d, c) {
  const m = modell(d), form = d.form || "check", W0 = c.w;
  const s = c.doc?.s || {}, M = AB.masse ? AB.masse(s) : { W: 210, H: 297 }, rand = (s.rand ?? 14) + (s.loch ? 6 : 0);
  const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, W0).h : 0;
  const frei = M.H - 2 * rand - kopfH - 4, doppelt = !!d.doppelt && (form === "check" || form === "smiley");
  const ziel = doppelt ? (frei - 8) / 2 : frei;
  let fs = d.gr === "normal" ? c.size : Math.min(c.size * .8, 13), r;   // passt der Bogen nicht auf die Seite, wird die Schrift kleiner
  for (; fs >= 6.4; fs -= .5) { r = zeichne(d, c, fs, W0, m, form); if (r.h <= ziel) break; }
  if (!r) r = zeichne(d, c, 6.4, W0, m, form);
  if (!doppelt) return { h: r.h, svg: r.svg };
  const gap = 8, svg2 = r.svg + `<g transform="translate(0 ${r2(r.h + gap)})">${r.svg}</g>` + S.linie(0, r.h + gap / 2, W0, r.h + gap / 2, { d: .25, farbe: FEIN, strich: "2 2" });
  return { h: 2 * r.h + gap, svg: svg2 };
}

baustein("bewertung", {
  name: "Bewertungsbogen", kat: "bewertung", ic: "M5 4h14v16H5zM8 9l1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9.5h3M14 15.5h3",
  such: "bewertung checkliste bewertungsbogen auswertung leistungsbewertung kriterien punkte selbsteinschätzung smiley klassenübersicht notenbogen buchvorstellung gedicht plakat präsentation vortrag geschichte",
  neu: () => ({ thema: "buch", form: "check", titelAn: true, punkte: true, name: true, spalten: 12 }),
  f: [
    { t: "wahl", k: "thema", l: "Thema", o: THEMEN() },
    { t: "wahl", k: "form", l: "Form", o: FORMEN },
    { t: "wahl", k: "gr", l: "Schrift", o: [["", "Klein"], ["normal", "Wie das Blatt"]], std: "", gruppe: "aussehen" },
    { t: "an", k: "titelAn", l: "Überschrift", standard: true, gruppe: "aussehen" },
    { t: "an", k: "punkte", l: "Punkte anzeigen", wenn: d => d.form === "kind" || d.form === "klasse" },
    { t: "an", k: "name", l: "Namenszeile", wenn: d => d.form === "kind" || d.form === "check" },
    { t: "zahl", k: "spalten", l: "Spalten für Kinder", min: 3, max: 30, wenn: d => d.form === "klasse" },
    { t: "an", k: "doppelt", l: "Zweimal auf dem Blatt (zum Ausschneiden)", wenn: d => d.form === "check" || d.form === "smiley" },
    { t: "zeilen", k: "text", l: "Eigene Kriterien", n: 3, neu: "Kriterium", leerZeile: ["", "", "1"], wenn: d => d.thema === "eigen", sp: [
      { i: 0, art: "text", l: "Bereich" }, { i: 2, art: "zahl", l: "Punkte", e: "P." }, { i: 1, art: "text", l: "Kriterium", haupt: true }] },
  ],
  render: bogen,
});

/* Word: echte Tabelle (Punkte und Kästchen als Text) */
AB.B.bewertung.word = (d, c, W) => {
  const m = modell(d), form = d.form || "check", zeigeP = d.punkte !== false;
  const klein = m.zeilen.reduce((a, z) => a + z.k.length, 0) > 14 ? c.size * .8 : null, kopf = t => [W.p([{ t, b: true }], klein ? { size: klein, zeilenabstand: 1 } : {})], zl = t => W.text(String(t || ""), klein ? { size: klein, zeilenabstand: 1 } : {});
  const tit = m.kind ? m.titel : ({ check: "Checkliste – ", smiley: "Auswertungsbogen – ", kind: "Leistungsbewertung – ", klasse: "Übersicht Klasse – " }[form] + m.name);
  const out = d.titelAn === false ? [] : [W.p([{ t: tit, b: true, size: c.size * 1.3 }])];
  if (m.unter && form !== "check" && form !== "smiley") out.push(W.p([{ t: m.unter, grau: true }]));
  if (d.name !== false && (form === "kind" || form === "check")) out.push(W.p("Name: ______________________________"));
  let rows, spalten;
  if (form === "check") { rows = [[{ inhalt: [W.p("")] }, { inhalt: [W.p("")] }, { inhalt: kopf("erledigt") }], ...ichListe(m).map(([b, t]) => [{ inhalt: kopf(b) }, { inhalt: zl(t) }, { inhalt: [W.p([{ t: "☐", font: "Segoe UI Symbol", size: c.size * 1.2 }], { align: "mitte" })] }])]; spalten = [c.w * .27, c.w * .6, c.w * .13]; }
  else if (form === "smiley") { rows = [[{ inhalt: kopf("Kriterien") }, ...["☺", "😐", "☹"].map(t => ({ inhalt: [W.p([{ t, font: "Segoe UI Symbol", size: c.size * 1.2 }], { align: "mitte" })] }))], ...ausListe(m).map(t => [{ inhalt: zl(t) }, { inhalt: [W.p("")] }, { inhalt: [W.p("")] }, { inhalt: [W.p("")] }])]; spalten = [c.w - 36, 12, 12, 12]; }
  else {
    const n = form === "klasse" ? Math.max(1, Math.min(30, d.spalten || 12)) : 0, kw = form === "klasse" ? Math.min(9, Math.max(6, (c.w - 120) / n)) : 0;
    const flach = []; for (const z of m.zeilen) z.k.forEach((k, j) => flach.push([j === 0 ? z.b : "", k[0], k[1]]));
    const kid = Array.from({ length: n }, () => ({ inhalt: [W.p("")] }));
    rows = [form === "kind" ? [{ inhalt: kopf("Bereich") }, { inhalt: kopf(m.kind ? "Was muss ich beachten?" : "Kriterium") }, ...(zeigeP ? [{ inhalt: kopf("Punkte") }] : [])] : [{ inhalt: kopf("Name") }, { inhalt: [W.p("")] }, ...(zeigeP ? [{ inhalt: [W.p("")] }] : []), ...kid],
      ...flach.map(([b, t, p]) => [{ inhalt: kopf(b) }, { inhalt: zl(t) }, ...(zeigeP ? [{ inhalt: [W.p("/ " + p, { align: "rechts", ...(klein ? { size: klein } : {}) })] }] : []), ...kid]),
      [{ inhalt: [W.p("")] }, { inhalt: kopf(form === "klasse" ? "Gesamtpunktzahl" : "Summe") }, ...(zeigeP ? [{ inhalt: [W.p("/ " + m.ges, { align: "rechts", ...(klein ? { size: klein } : {}) })] }] : []), ...kid]];
    const lab = c.w - n * kw, p = zeigeP ? 14 : 0, lw = Math.max(...m.zeilen.map(z => Math.max(0, ...String(z.b || '').split(/[\s\/-]+/).map(x => x.length)))), b = Math.min(lab * .4, Math.max(46, lw * 3.3 + 6)); spalten = [b, lab - b - p, ...(p ? [p] : []), ...Array(n).fill(kw)];
  }
  out.push(W.tab(rows, { breite: c.w, spalten, rahmen: true, linien: true, zeilenH: klein ? 4.5 : 8 }));
  return out;
};
})();
