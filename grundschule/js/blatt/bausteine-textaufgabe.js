/* Arbeitsblatt – Textaufgaben (Aufgaben nach Duden „Textaufgaben 4. Klasse“): Text, Illustration, Rechenfeld (kariert/Linien/Pfeilbild), Antwortzeile, Lösung */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, baustein, lineatur } = AB;
const DATA = () => AB.TEXTAUFGABEN || [];
const OPT = () => { const g = new Map([["Eigene Aufgabe", [["eigen", "Eigener Text"]]]]); DATA().forEach(t => { if (!g.has(t[1])) g.set(t[1], []); g.get(t[1]).push([t[0], t[2]]); }); return [...g]; };
const nebenAn = d => !d.neben || d.neben === "auto" ? !!SPEZ(d.aufgabe).neben : d.neben === "ja";
const RECHNEN = [["auto", "wie in der Vorlage"], ["karo", "Karokästchen"], ["linien", "Linien"], ["kette", "Pfeilbild (Zahlenrätsel)"], ["strahl", "Pfeilbild (Zeitstrahl)"], ["keine", "kein Rechenfeld"]];
const SPEZ = id => (AB.TA_PFEIL || {})[id] || {};
const artVon = (d, T) => { let a = d.rechnen === "auto" || !d.rechnen ? (T ? T[4] : "karo") : d.rechnen; if (a === "pfeil") a = T && T[1] === "Zeit" ? "strahl" : "kette"; return a; };
const istPfeil = a => a === "kette" || a === "strahl";

/* ---------- Pfeilbilder wie im Duden-Heft ----------
   kette: Kästchen mit Rechenpfeilen (oben hin, unten Umkehrung) – für Zahlenrätsel
   strahl: Zeitstrahl mit Bögen von Zeitpunkt zu Zeitpunkt – für Zeitspannen und Zeitpunkte
   o = { n, werte[], ops[], inv[], rueck, punkte[], spruenge[], gew[], size, fam, zeigen (Werte schwarz), loes (Werte rot) } */
const PT = AB.PT || .3528;
const sp = (x, y, ux, uy, f = FARBE.tinte) => { const l = 2.1, b = .85; return `<path d="M${(x).toFixed(2)} ${(y).toFixed(2)}L${(x - ux * l - uy * b).toFixed(2)} ${(y - uy * l + ux * b).toFixed(2)}L${(x - ux * l + uy * b).toFixed(2)} ${(y - uy * l - ux * b).toFixed(2)}Z" fill="${f}"/>`; };
const schreib = (x1, x2, y) => S.linie(x1, y, x2, y, { farbe: FARBE.grau, d: .25, strich: ".8 1" });
const wert = (o, arr, i) => { const v = (arr || [])[i]; if (v == null || v === "") return null; return { t: v, farbe: o.zeigen ? FARBE.tinte : o.loes ? FARBE.loes : null }; };
function kette(w, o = {}) {
  const n = Math.max(2, Math.min(6, o.n || 4)), fs = (o.size || 14) * PT, ts = (o.size || 14) * .85, fam = o.fam;
  const bh = Math.max(8, fs * 1.6), lab = t => t ? AB.txtBreite(t, { fam, size: ts }) : 0;
  const lmax = Math.max(0, ...[...(o.ops || []), ...(o.rueck ? o.inv || [] : [])].slice(0).map(lab));
  const gmin = Math.max(fs * 3.6, lmax + 7);
  let g = Math.max(gmin, Math.min(30, w * .4 / (n - 1))), bw = (w - (n - 1) * g) / n;
  if (bw > 30) { bw = 30; g = Math.min(36, (w - n * bw) / (n - 1)); }
  if (bw < 12) { bw = 12; g = (w - n * bw) / (n - 1); }
  const yb = Math.max(2, 1.6 + ts * PT * .8 - bh * (o.rueck ? .3 : .5) + 1), ym = yb + bh / 2, ya = o.rueck ? ym - bh * .2 : ym, yr = ym + bh * .2;
  let svg = "";
  for (let i = 0; i < n; i++) {
    const x = i * (bw + g);
    svg += S.rect(x, yb, bw, bh, { d: .35, farbe: FARBE.tinte, rx: .6 });
    const v = wert(o, o.werte, i); if (v && v.farbe) svg += txt(x + bw / 2, ym + fs * .34, v.t, { fam, size: o.size, anchor: "mitte", farbe: v.farbe });
    if (i === n - 1) break;
    const x1 = x + bw + 1, x2 = x + bw + g - 1, xm = (x1 + x2) / 2;
    svg += S.linie(x1, ya, x2 - 1.5, ya, { farbe: FARBE.tinte, d: .3 }) + sp(x2, ya, 1, 0);
    const op = wert(o, o.ops, i);
    if (op && op.farbe) svg += txt(xm, ya - 1.4, op.t, { fam, size: ts, anchor: "mitte", farbe: op.farbe });
    if (o.rueck) {
      svg += S.linie(x1 + 1.5, yr, x2, yr, { farbe: FARBE.tinte, d: .3 }) + sp(x1, yr, -1, 0);
      const iv = wert(o, o.inv, i);
      if (iv && iv.farbe) svg += txt(xm, yr + ts * PT + 1.2, iv.t, { fam, size: ts, anchor: "mitte", farbe: iv.farbe });
    }
  }
  return { svg, h: yb + bh + (o.rueck ? ts * PT + 2.5 : 1), mitte: ym };
}
function strahl(w, o = {}) {
  const n = Math.max(2, Math.min(6, o.n || 3)), fs = (o.size || 14) * PT, ts = (o.size || 14) * .85, fam = o.fam;
  const pk = (o.punkte || []).slice(0, n), lw = pk.map(t => t ? AB.txtBreite(t, { fam, size: o.size }) : 0);
  while (lw.length < n) lw.push(0);
  const rand = Math.max(9, lw[0] / 2 + .5, lw[n - 1] / 2 + .5), innen = w - 2 * rand;
  const gew = o.gew && o.gew.length === n - 1 ? o.gew : Array(n - 1).fill(1), sum = gew.reduce((a, b) => a + b, 0);
  /* Abstände nach Gewicht, aber nie enger als die Beschriftungen */
  const min = gew.map((_, i) => Math.max(12, (lw[i] + lw[i + 1]) / 2 + 3));
  let seg = gew.map(g => innen * g / sum);
  for (let k = 0; k < 6; k++) {
    const fix = seg.map((s2, i) => s2 < min[i]); if (!fix.some(Boolean)) break;
    const fest = seg.reduce((a, s2, i) => a + (fix[i] ? min[i] : 0), 0), rest = gew.reduce((a, g, i) => a + (fix[i] ? 0 : g), 0);
    seg = gew.map((g, i) => fix[i] ? min[i] : Math.max(0, innen - fest) * g / (rest || 1));
  }
  const xs = [rand]; seg.forEach(s2 => xs.push(xs[xs.length - 1] + s2));
  const bogen = i => Math.min(11, (xs[i + 1] - xs[i]) * .3) + 2.5, hmax = Math.max(...seg.map((_, i) => bogen(i)));
  const y0 = ts * PT + 2 + hmax + 1;
  let svg = S.linie(0, y0, w, y0, { farbe: FARBE.tinte, d: .3 });
  xs.forEach((x, i) => {
    svg += S.linie(x, y0 - 1.3, x, y0 + 1.3, { farbe: FARBE.tinte, d: .3 });
    const v = wert(o, pk, i);
    if (v && v.farbe) svg += txt(x, y0 + fs + 1.6, v.t, { fam, size: o.size, anchor: "mitte", farbe: v.farbe });
    else { const l = Math.min(11, (i ? seg[i - 1] : seg[0]) * .45, (i < n - 1 ? seg[i] : seg[n - 2]) * .45); svg += schreib(Math.max(0, x - l), Math.min(w, x + l), y0 + fs + 2); }
  });
  for (let i = 0; i < n - 1; i++) {
    const x1 = xs[i] + .5, x2 = xs[i + 1] - .4, xm = (x1 + x2) / 2, h = bogen(i), yc = y0 - 2 * h;
    const ux = x2 - xm, uy = y0 - .5 - yc, l = Math.hypot(ux, uy);
    svg += S.pfad(`M${x1.toFixed(2)} ${(y0 - .4).toFixed(2)}Q${xm.toFixed(2)} ${yc.toFixed(2)} ${(x2 - ux / l * 1.6).toFixed(2)} ${(y0 - .5 - uy / l * 1.6).toFixed(2)}`, { farbe: FARBE.tinte, d: .3 }) + sp(x2, y0 - .5, ux / l, uy / l);
    const v = wert(o, o.spruenge, i), sl = Math.min(12, (x2 - x1) * .3);
    svg += v && v.farbe ? txt(xm, y0 - h - 1.3, v.t, { fam, size: ts, anchor: "mitte", farbe: v.farbe }) : schreib(xm - sl, xm + sl, y0 - h - 1.3);
  }
  return { svg, h: y0 + fs + 3.5 };
}
const pfeilbild = (art, w, o) => art === "strahl" ? strahl(w, o) : kette(w, o);
AB.taPfeil = pfeilbild;

baustein("textaufgabe", {
  name: "Textaufgabe", kat: "mathe", nummer: true, ic: "M5 4h14v16H5zM8 8h8M8 11h8M8 14h4M13 16h3",
  such: "textaufgabe textaufgaben sachaufgabe sachaufgaben duden rechnung antwort antwortsatz überschlag pfeilbild kapitänsaufgabe geld längen gewichte rauminhalte zeit abschlusstest",
  neu: () => ({ lin: klassenLin(), aufgabe: "s06-1", rechnen: "auto", hoehe: 0, kaesten: 0, umkehr: true, neben: "auto", bild: true, antwort: true, nr: "" }),
  f: [
    { t: "katwahl", k: "aufgabe", l: "Aufgabe", o: OPT },
    { t: "lang", k: "text", l: "Aufgabentext (leer = Original)", zeilen: 4 },
    { t: "wahl", k: "layout", l: "Gestaltung", o: [["frage", "Infos und Frage getrennt"], ["liste", "Infos als Liste, Frage getrennt"], ["fliess", "Alles als ein Text"]] },
    { t: "wahl", k: "gliederung", l: "Zeilen", o: [["satz", "Jeder Satz in neuer Zeile"], ["frage", "Nur die Frage in neuer Zeile"], ["fliess", "Fließtext"]] },
    { t: "text", k: "nr", l: "Eigene Nummer (leer = automatisch)" },
    { t: "wahl", k: "rechnen", l: "Rechenfeld", o: RECHNEN },
    { t: "zahl", k: "hoehe", l: "Höhe Rechenfeld (mm, 0 = Vorlage)", min: 0, max: 120, step: 2, wenn: d => { const a = artVon(d, DATA().find(x => x[0] === d.aufgabe)); return a !== "keine" && (!istPfeil(a) || nebenAn(d)); } },
    { t: "zahl", k: "kaesten", l: "Felder im Pfeilbild (0 = Vorlage)", min: 0, max: 6, step: 1, wenn: d => istPfeil(artVon(d, DATA().find(x => x[0] === d.aufgabe))) },
    { t: "an", k: "umkehr", l: "Umkehrpfeile", wenn: d => artVon(d, DATA().find(x => x[0] === d.aufgabe)) === "kette" },
    { t: "wahl", k: "neben", l: "Kästchen für Nebenrechnungen", o: [["auto", "wie in der Vorlage"], ["ja", "ja"], ["nein", "nein"]], wenn: d => istPfeil(artVon(d, DATA().find(x => x[0] === d.aufgabe))) },
    { t: "an", k: "bild", l: "Illustration zeigen", wenn: d => { const t = DATA().find(x => x[0] === d.aufgabe); return !!(t && t[7]); } },
    { t: "an", k: "antwort", l: "Antwortzeilen" },
    { t: "zahl", k: "az", l: "Anzahl Antwortzeilen", min: 1, max: 6, std: 2, wenn: d => d.antwort !== false },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.antwort !== false || artVon(d, DATA().find(x => x[0] === d.aufgabe)) === "linien" },
  ],
  render(d, c) {
    const T = DATA().find(x => x[0] === d.aufgabe) || null, eigen = !T;
    const text0 = (d.text && d.text.trim()) || (T ? T[3] : "Hier steht deine Aufgabe …");
    const text = gliedere(d, text0);
    const size = c.size, fam = c.fam;
    const bildOk = T && T[7] && d.bild !== false;
    // Nummer wie bei allen Aufgaben: automatisch fortlaufend (aus mit „Aufgaben nummerieren“), eigene Nummer überschreibt
    const nr = c.nr ? (String(d.nr || "").trim() || c.nr) : "";
    const dm = size * .3528, rr = dm * .56;
    const tx0 = nr ? 2 * rr + 2.2 : 0, tw = c.w - tx0;
    const lay = d.layout || "frage";
    const [info, frage] = lay === "fliess" ? [text, ""] : infoFrage(text0);
    const infoT = lay === "liste" ? saetzeUntereinander(info).split("\n").filter(Boolean).map(z => "- " + z).join("\n") : lay === "fliess" ? text : gliedere(d, info);
    // Kopf (Infos, Frage) für eine Bildgröße setzen; Text fließt um das Bild: daneben schmaler, darunter volle Breite
    const kopf = (bw, bh) => {
      const umfluss = bw ? { h: bh + 1, w: c.w - tx0 - bw - 5 } : null;
      let svg = "", yy = 0;
      if (info) { const s = satz(infoT, { w: tw, umfluss, size, fam, align: "links", x0: tx0, y0: 0 }); svg += s.svg; yy = s.h + (frage ? 2.5 : 0); }
      if (frage) {
        // Frage hervorgehoben: heller Kasten, fett
        const pad = 1.6, neben = bw && yy < bh - .5, wq = (neben ? c.w - bw - 5 : c.w) - tx0;
        const f = satz([{ t: frage, b: true }], { w: wq - 2 * pad, size, fam, align: "links", x0: tx0 + pad, y0: yy + pad });
        const hq = f.h + 2 * pad;
        svg += S.rect(tx0 - pad, yy, wq + 2 * pad, hq, { fill: "#eef3f9", farbe: "none", rx: 2 }) + f.svg; yy += hq;
      }
      return { svg, yText: yy };
    };
    // Bildgröße je Aufgabe: möglichst groß, solange der Aufgabenkopf dadurch kaum höher wird
    let bw = 0, bh = 0;
    if (bildOk) {
      const r = T[8] || .75, maxW = Math.min(c.w * .34, 62, 48 / r), minW = Math.min(24, maxW);
      // alle Größen durchprobieren: kleinste Gesamthöhe zählt, das größte Bild, das höchstens 3 mm mehr Höhe kostet, gewinnt
      const kand = [];
      for (let w = maxW; w >= minW - .01; w -= 2) { const h = w * r, k = AB.txPause ? AB.txPause(() => kopf(w, h)) : kopf(w, h); kand.push({ w, h, ges: Math.max(k.yText, h) }); }
      const minG = Math.min(...kand.map(k => k.ges)), best = kand.find(k => k.ges <= minG + 3);
      bw = best.w; bh = best.h;
    }
    const kk = kopf(bw, bh);
    let svg = kk.svg, yText = kk.yText;
    if (nr) svg += S.kreis(rr, dm * .62, rr, { d: .35 }) + txt(rr, dm * .62 + dm * .3, String(nr), { fam: "Andika", size: size * .78, b: true, anchor: "mitte" });
    // Bild klein oben rechts neben dem Text; Rechenfeld darunter über die ganze Breite
    if (bildOk) svg += S.bild("bilder/textaufgaben/" + T[7] + ".webp", c.w - bw, 0, bw, bh);
    let y = Math.max(yText, bh) + 2;
    const art = artVon(d, T), wF = c.w;
    if (art !== "keine") {
      const h = d.hoehe > 0 ? d.hoehe : (T ? T[5] : 30);
      svg += txt(0, y + size * .38, istPfeil(art) ? "Pfeilbild:" : "Rechnung:", { fam, size: size * .9 });
      y += size * .5 + 1.5;
      if (art === "karo") { const k = S.rechenKaro(0, y, wF, h); svg += k.svg; y += k.h + 3; }
      else if (art === "linien") { const la = antwortLin(c, d), Lr = lineatur(la, wF, Math.max(1, Math.round(h / AB.LINEATUR[la].raster)), { ohneHaus: true }); svg += S.g(0, y, Lr.svg); y += Lr.h + 3; }
      else {
        const pb = pfeilbild(art, wF, pfeilOpt(d, T, art, c));
        svg += S.g(0, y + 1, pb.svg); y += pb.h + 4;
        if (nebenAn(d)) {
          const nh = d.hoehe > 0 ? d.hoehe : (SPEZ(d.aufgabe).nh || 20);
          svg += txt(0, y + size * .38, "Nebenrechnung:", { fam, size: size * .9 }); y += size * .5 + 2;
          const k = S.rechenKaro(0, y, c.w, nh); svg += k.svg; y += k.h + 3;
        }
      }
    }
    if (d.antwort !== false) {
      // Antwortsatz auf der Lineatur des Blatts (Schreibhaus, Bänder) – zum richtigen Schreiben; bei Karo-Blättern Lineatur 4
      const art = antwortLin(c, d), lw = txtBreite("Antwort:", { fam, size: size * .9 }) + 3;
      const Lz = lineatur(art, c.w - lw, Math.max(1, Math.min(6, +d.az || 2)), { ohneHaus: true });
      svg += txt(0, y + Lz.grund[0], "Antwort:", { fam, size: size * .9 });
      svg += S.g(lw, y, Lz.svg + (c.loes && T && T[6] ? AB.loesAufLinien(T[6], Lz, art, { ...c, w: c.w - lw }) : ""));
      y += Lz.h + 2;
    }
    return { h: y, svg };
  },
});
const txtLabel = size => size * 1.5;
/* Frage bzw. Arbeitsauftrag in eine eigene Zeile: Kinder finden sie so schneller (Lösungshilfe „Frage finden“) */
/* jeder Satz in einer neuen Zeile (Sinnschritt-Gliederung, gut lesbar für Kinder) */
function saetzeUntereinander(t) {
  // Satzende: . ! ? vor einem Großbuchstaben/Zahl – nicht bei Abkürzungen (z. B., S.) und Ordnungszahlen (3. Mai)
  return t.split("\n").map(a => a.replace(/([.!?]["“)]?) (?=[A-ZÄÖÜ„(\d])/g, (m, p, i) => {
    const vor = a.slice(0, i + 1);
    return /(^|[\s(])([A-Za-zÄÖÜäöü]|ca|bzw|usw|etc|Nr|Std|Min|vgl|Mio|Mrd|Tsd|evtl|Hbf)\.$/.test(vor) || /(^|\s)\d{1,2}\.$/.test(vor) ? m : p + "\n";
  })).join("\n");
}
const gliedere = (d, t) => { const g = d.gliederung || (d.frage === false ? "fliess" : "satz"); return g === "satz" ? saetzeUntereinander(t) : g === "frage" ? frageAbsetzen(t) : t; };
/* Text in Informationen und Frage/Auftrag teilen */
function infoFrage(t) {
  const a = frageAbsetzen(t), i = a.indexOf("\n");
  return a === t || i < 0 ? (/[?]\s*$/.test(t) && !/[.!] /.test(t) ? ["", t] : [t, ""]) : [a.slice(0, i), a.slice(i + 1)];
}
function frageAbsetzen(t) {
  // Frage (…?) oder, wenn es keine gibt, der Arbeitsauftrag (Berechne …, Gib … an)
  let q = t.indexOf("?");
  if (q < 0) { const m = /[.!:] (Berechne|Gib|Rechne|Wandle|Bestimme|Finde|Ermittle|Überlege|Prüfe|Schreibe|Trage|Zeichne|Vergleiche|Runde)\b/.exec(t); if (!m) return t; q = m.index + 2; }
  let ab = -1; const re = /[.!:] (?=[A-ZÄÖÜ„(])/g; let m;
  while ((m = re.exec(t)) && m.index < q) { if (!/(^|[\s(])[A-Za-zÄÖÜäöü]$/.test(t.slice(0, m.index))) ab = m.index + 2; }
  return ab > 0 ? t.slice(0, ab - 1) + "\n" + t.slice(ab) : t;
}
/* Lineatur der Schreibzeilen: Standard nach der Klassenstufe der Aufgaben (Duden „Textaufgaben 4. Klasse“ → Lineatur 4),
   „Blatt“ übernimmt die Lineatur des Blatts (bei Karo-Blättern Lineatur 4) */
const TA_KLASSE = 4;
const klassenLin = () => AB.KLASSE_BLATT?.[TA_KLASSE]?.lin || "4";
const antwortLin = (c, d = {}) => d.lin === undefined ? klassenLin() : d.lin && AB.LINEATUR[d.lin] ? d.lin : AB.LINEATUR[c.lin] && !AB.LINEATUR[c.lin].karo ? c.lin : klassenLin();
function pfeilOpt(d, T, art, c) {
  const sp = T ? SPEZ(T[0]) : {}, passt = sp.art === art;
  const n = d.kaesten > 0 ? d.kaesten : passt ? sp.n : art === "strahl" ? 3 : 4;
  const mit = passt && n === sp.n && c.loes;
  return { n, rueck: art === "kette" && d.umkehr !== false, size: c.size, fam: c.fam, loes: mit, werte: sp.werte, ops: sp.ops, inv: sp.inv, punkte: sp.punkte, spruenge: sp.spruenge, gew: passt && n === sp.n ? sp.gew : null };
}

AB.B.textaufgabe.word = async (d, c, W) => {
  const T = DATA().find(x => x[0] === d.aufgabe) || null;
  const text0 = (d.text && d.text.trim()) || (T ? T[3] : "Hier steht deine Aufgabe …");
  const text = gliedere(d, text0);
  const bildOk = T && T[7] && d.bild !== false;
  const out = [];
  let bw = 0, bh = 0;
  if (bildOk) { const r = T[8] || .75; bw = Math.min(c.w * .3, 50); bh = bw * r; if (bh > 40) { bh = 40; bw = bh / r; } }
  const nr = c.nr ? (String(d.nr || "").trim() || c.nr) : "";
  const lay = d.layout || "frage", [info, frage] = lay === "fliess" ? [text, ""] : infoFrage(text0);
  const infoT = lay === "liste" ? saetzeUntereinander(info).split("\n").filter(Boolean).map(z => "• " + z).join("\n") : lay === "fliess" ? text : gliedere(d, info);
  const abs = [...(info ? W.text((nr ? nr + ")  " : "") + infoT, {}) : []), ...(frage ? [W.p([{ t: (!info && nr ? nr + ")  " : "") + frage, b: true }], { vor: 2 })] : [])];
  if (bildOk) {
    const img = await W.bild(AB.S.bild("bilder/textaufgaben/" + T[7] + ".webp", 0, 0, bw, bh), bw, bh, { align: "rechts" });
    out.push(W.tab([[{ inhalt: abs }, { inhalt: [img] }]], { breite: c.w, spalten: [c.w - bw - 6, bw + 6] }));
  } else out.push(...abs);
  const art = artVon(d, T);
  if (art !== "keine") {
    const h = d.hoehe > 0 ? d.hoehe : (T ? T[5] : 30), w = c.w;
    out.push(W.p(istPfeil(art) ? "Pfeilbild:" : "Rechnung:", { vor: 3, size: c.size * .9 }));
    const karo = async hh => { const k = AB.S.rechenKaro(0, 0, w, hh); return W.bild(k.svg, w, k.h); };
    if (art === "karo") out.push(await karo(h));
    else if (art === "linien") { const la = antwortLin(c, d), Lr = lineatur(la, w, Math.max(1, Math.round(h / AB.LINEATUR[la].raster)), { ohneHaus: true, ohneErweiterung: true }); out.push(await W.bild(Lr.svg, w, Lr.h)); }
    else {
      const pb = pfeilbild(art, w, pfeilOpt(d, T, art, c));
      out.push(await W.bild(pb.svg, w, pb.h));
      if (nebenAn(d)) { const nh = d.hoehe > 0 ? d.hoehe : (SPEZ(d.aufgabe).nh || 20); out.push(W.p("Nebenrechnung:", { vor: 2, size: c.size * .9 }), await karo(nh)); }
    }
  }
  if (d.antwort !== false) {
    const art = antwortLin(c, d), Lz = lineatur(art, c.w, Math.max(1, Math.min(6, +d.az || 2)), { ohneHaus: true, ohneErweiterung: true });
    out.push(W.p("Antwort:", { vor: 3, size: c.size * .9 }));
    out.push(await W.bild(Lz.svg + (c.loes && T && T[6] ? AB.loesAufLinien(T[6], Lz, art, c) : ""), c.w, Lz.h));
  }
  out.push(W.leer(4));
  return out;
};
})();
