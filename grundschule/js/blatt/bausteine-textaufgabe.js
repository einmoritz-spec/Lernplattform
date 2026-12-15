/* Arbeitsblatt – Textaufgaben (Aufgaben nach Duden „Textaufgaben 4. Klasse“): Text, Illustration, Rechenfeld (kariert/Linien/Pfeilbild), Antwortzeile, Lösung */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, baustein, lineatur } = AB;
/* Duden „Textaufgaben 4. Klasse“ und die Textaufgaben aus „150 Rechenübungen“ (AB.DRE_TEXT, nur wenn das Buch eingeblendet ist) */
const DATA = () => [...(AB.TEXTAUFGABEN || []), ...(AB.DRE_TEXT && !AB.quelleAus?.("dre") ? AB.DRE_TEXT : [])];
const RECHNUNG = id => AB.TA_RECHNUNG?.[id] || AB.DRE_RECHNUNG?.[id];
const quelleVon = id => (AB.DRE_TEXT || []).some(x => x[0] === id) ? AB.DRE_QUELLE : QUELLE;
const ohneSeite = t => String(t).replace(/^S\.\s*\d+(\s*[–-]\s*\d+)?\s+/, "");
AB.taOhneSeite = ohneSeite;
const QUELLE = "Quelle: Duden – Textaufgaben 4. Klasse";
AB.TA_QUELLE = QUELLE;
const OPT = () => { const g = new Map([["Eigene Aufgabe", [["eigen", "Eigener Text"]]]]); DATA().forEach(t => { if (!g.has(t[1])) g.set(t[1], []); g.get(t[1]).push([t[0], ohneSeite(t[2])]); }); return [...g]; };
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
  name: "Textaufgabe", klasse: "4", kat: "mathe", nummer: true, anw: "", liste: { name: "Eigene Textaufgabe", vor: { aufgabe: "eigen" } }, ic: "M5 4h14v16H5zM8 8h8M8 11h8M8 14h4M13 16h3",
  such: "textaufgabe textaufgaben sachaufgabe sachaufgaben duden rechnung antwort antwortsatz überschlag pfeilbild kapitänsaufgabe geld längen gewichte rauminhalte zeit abschlusstest",
  neu: () => ({ lin: klassenLin(), aufgabe: "s06-1", rechnen: "auto", hoehe: 0, kaesten: 0, umkehr: true, neben: "auto", bild: true, antwort: true, nr: "" }),
  f: [
    { t: "katwahl", k: "aufgabe", l: "Aufgabe", o: OPT },
    { t: "lang", k: "text", l: "Aufgabentext", zeilen: 4, wenn: d => !DATA().some(x => x[0] === d.aufgabe) },
    { t: "wahl", k: "gliederung", l: "Neue Zeile", o: [["satz", "Satz", "Jeder Satz in neuer Zeile"], ["frage", "Frage", "Nur die Frage in neuer Zeile"], ["fliess", "Nie", "Fließtext"]], std: "satz" },
    { t: "text", k: "nr", l: "Nummer", platzhalter: "auto", reihe: true },
    { t: "wahl", k: "rechnen", l: "Rechenfeld", o: RECHNEN },
    { t: "zahl", k: "hoehe", l: "Höhe (mm)", min: 0, max: 120, step: 2, wenn: d => { const a = artVon(d, DATA().find(x => x[0] === d.aufgabe)); return a !== "keine" && (!istPfeil(a) || nebenAn(d)); } },
    { t: "zahl", k: "kaesten", l: "Felder", min: 0, max: 6, step: 1, wenn: d => istPfeil(artVon(d, DATA().find(x => x[0] === d.aufgabe))) },
    { t: "an", k: "umkehr", l: "Umkehrpfeile", wenn: d => artVon(d, DATA().find(x => x[0] === d.aufgabe)) === "kette" },
    { t: "wahl", k: "neben", l: "Nebenrechnung", o: [["auto", "Vorlage"], ["ja", "Ja"], ["nein", "Nein"]], wenn: d => istPfeil(artVon(d, DATA().find(x => x[0] === d.aufgabe))) },
    { t: "an", k: "bild", l: "Illustration zeigen", wenn: d => { const t = DATA().find(x => x[0] === d.aufgabe); return !!(t && t[7]); } },
    { t: "an", k: "antwort", l: "Antwortzeilen" },
    { t: "zahl", k: "az", l: "Anzahl", min: 1, max: 6, std: 2, wenn: d => d.antwort !== false },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.antwort !== false || artVon(d, DATA().find(x => x[0] === d.aufgabe)) === "linien" },
    { t: "an", k: "quelle", l: "Quelle angeben", wenn: d => DATA().some(x => x[0] === d.aufgabe) },
  ],
  render(d, c) {
    const T = DATA().find(x => x[0] === d.aufgabe) || null, eigen = !T;
    const text0 = (d.text && d.text.trim()) || (T ? T[3] : "Hier steht deine Aufgabe …");
    const text = gliedere(d, text0);
    const size = c.size, fam = c.fam;
    const bildOk = T && T[7] && d.bild !== false;
    // Nummer wie bei allen Aufgaben: automatisch fortlaufend (aus mit „Aufgaben nummerieren“), eigene Nummer überschreibt
    // mit Aufgabenstellung steht die Nummer dort (layout.js), nicht noch einmal am Text
    const nr = c.nr && !(d.anw || "").trim() ? (String(d.nr || "").trim() || c.nr) : "";
    const nn = nr ? AB.nummer(nr, c) : null;
    const tx0 = nn ? nn.w : 0, tw = c.w - tx0;
    const lay = "frage";
    const [info, frage] = lay === "fliess" ? [text, ""] : infoFrage(text0);
    const infoT = lay === "liste" ? saetzeUntereinander(info).split("\n").filter(Boolean).map(z => "- " + z).join("\n") : lay === "fliess" ? text : gliedere(d, info);
    // Kopf (Infos, Frage) für eine Bildgröße setzen; Text fließt um das Bild: daneben schmaler, darunter volle Breite
    const kopf = (bw, bh) => {
      const umfluss = bw ? { h: bh + 1, w: c.w - tx0 - bw - 5 } : null;
      let svg = "", yy = 0, frageNeben = false;
      if (info) { const s = knapp(sz => satz(infoT, { w: tw, umfluss, size: sz, fam, align: "links", x0: tx0, y0: 0 }), size); svg += s.svg; yy = s.h + (frage ? 2.5 : 0); }
      if (frage) {
        // Frage hervorgehoben: heller Kasten, fett
        const pad = 1.6, neben = bw && yy < bh - .5; frageNeben = !!neben; const wq = (neben ? c.w - bw - 5 : c.w) - tx0;
        const f = knapp(sz => satz([{ t: frage, b: true }], { w: wq - 2 * pad, size: sz, fam, align: "links", x0: tx0 + pad, y0: yy + pad }), size);
        const hq = f.h + 2 * pad;
        svg += S.rect(tx0 - pad, yy, wq + 2 * pad, hq, { fill: "#eef3f9", farbe: "none", rx: 2 }) + f.svg; yy += hq;
      }
      return { svg, yText: yy, frageNeben };
    };
    // Bildgröße je Aufgabe: möglichst groß, solange der Aufgabenkopf dadurch kaum höher wird
    let bw = 0, bh = 0;
    if (bildOk) {
      const r = T[8] || .75, maxW = Math.min(c.w * .34, 62, 48 / r), minW = Math.min(24, maxW);
      // alle Größen durchprobieren: kleinste Gesamthöhe zählt, das größte Bild, das höchstens 3 mm mehr Höhe kostet, gewinnt
      const kand = [];
      for (let w = maxW; w >= minW - .01; w -= 2) { const h = w * r, k = AB.txPause ? AB.txPause(() => kopf(w, h)) : kopf(w, h); kand.push({ w, h, ges: Math.max(k.yText, h), neben: k.frageNeben }); }
      const minG = Math.min(...kand.map(k => k.ges)), best = kand.find(k => k.ges <= minG + 3 && !k.neben) || kand.find(k => k.ges <= minG + 3);   // Frage-Kasten möglichst über die volle Breite unter dem Bild
      bw = best.w; bh = best.h;
    }
    const kk = kopf(bw, bh);
    let svg = kk.svg, yText = kk.yText;
    if (nn) svg += nn.svg;
    // Bild klein oben rechts neben dem Text; Rechenfeld darunter über die ganze Breite
    if (bildOk) svg += S.bild("bilder/textaufgaben/" + T[7] + ".webp", c.w - bw, 0, bw, bh);
    let y = Math.max(yText, bh) + 2;
    const art = artVon(d, T), wF = c.w;
    // Rechenfeld (Kästchen bzw. Linien) am unteren Rand größer und kleiner ziehen
    const hStd = T ? T[5] : 30, hAkt = () => d.hoehe > 0 ? d.hoehe : (istPfeil(art) ? (SPEZ(d.aufgabe).nh || 20) : hStd);
    let zieh = null;
    if (art === "karo" || (istPfeil(art) && nebenAn(d))) zieh = { name: "Rechenfeld (Kästchen)", min: 1, max: 24, schritt: 5, wert: () => Math.max(1, Math.round(hAkt() / 5)), setze: (b, n) => { b.hoehe = n * 5; } };
    else if (art === "linien") { const ra = AB.LINEATUR[antwortLin(c, d)].raster; zieh = { name: "Rechenfeld (Zeilen)", min: 1, max: 20, schritt: ra, wert: () => Math.max(1, Math.round(hAkt() / ra)), setze: (b, n) => { b.hoehe = Math.round(n * ra); } }; }
    if (art !== "keine") {
      const h = d.hoehe > 0 ? d.hoehe : (T ? T[5] : 30);
      svg += txt(0, y + size * .38, istPfeil(art) ? "Pfeilbild:" : "Rechnung:", { fam, size: size * .9 });
      y += size * .5 + 1.5;
      if (art === "karo") {
        // Lösungsblatt: Rechenweg in die Kästchen (bei Bedarf in zwei Spalten, notfalls mehr Zeilen)
        const rw = c.loes && RECHNUNG(d.aufgabe) ? rechenweg(RECHNUNG(d.aufgabe), wF, Math.max(1, Math.round(h / 5)), fam) : null;
        // Lösungsblatt: nur so viele Kästchen wie nötig
        const k = S.rechenKaro(0, y, wF, rw ? rw.zeilen * 5 : h); svg += k.svg + (rw ? S.g(0, y, rw.svg) : ""); y += k.h + 3;
      }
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
      // im Lösungsblatt so viele Zeilen, wie der Antwortsatz braucht
      const azL = c.loes && T && T[6] ? AB.umbrechen(T[6], c.w - lw - 3, { fam, size: AB.lineaturGroesse(art, fam, size) }).length : 0;
      const Lz = lineatur(art, c.w - lw, Math.max(1, Math.min(6, Math.max(+d.az || 2, azL))), { ohneHaus: true });
      svg += txt(0, y + Lz.grund[0], "Antwort:", { fam, size: size * .9 });
      svg += S.g(lw, y, Lz.svg + (c.loes && T && T[6] ? AB.loesAufLinien(T[6], Lz, art, { ...c, w: c.w - lw }) : ""));
      y += Lz.h + 2;
    }
    if (d.quelle && T) { svg += txt(0, y + size * .3528 * .7, quelleVon(T[0]), { fam, size: size * .62, farbe: FARBE.grau }); y += size * .3528 * 1.1; }
    return { h: y, svg, zieh, zonen: nn ? [{ t: "nr", x: -.5, y: 0, w: nn.w - 1, h: size * .3528 * 1.25 }] : [] };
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
/* Schrift minimal verkleinern (bis 90 %), wenn der Text dadurch eine Zeile weniger braucht – z. B. Frage in einer Zeile */
function knapp(setze, size) {
  const probe = sz => AB.txPause ? AB.txPause(() => setze(sz)) : setze(sz);
  const n = probe(size).zeilen.length;
  if (n >= 2) for (const f of [.96, .93, .9]) if (probe(size * f).zeilen.length < n) return setze(size * f);
  return setze(size);
}
const t0 = z => z.slice(2).trim();
/* Rechenweg in Kästchenschrift: ein Zeichen je 5-mm-Kästchen, schriftliche Rechnungen untereinander (Ergebnis berechnet) */
const KS = 5;
function rechenweg(zeilen, w, verfuegbar, fam) {
  const cols = Math.floor((w + .01) / KS), F = FARBE.loes, fs = 12;
  // Ziffern mittig im Kästchen (Grundlinie etwas unter der Mitte, wie im Heft)
  const zeichen = (ch, col, row) => ch === " " ? "" : txt(col * KS + KS / 2, row * KS + KS * .86, ch, { fam, size: fs, farbe: F, anchor: "mitte", ohneTx: true });
  // Komma ohne eigenes Kästchen: auf der Linie zwischen zwei Ziffern (an der Kästchengrenze)
  const komma = (col, row) => { const x = col * KS, y = row * KS + KS * .86; return `<path d="M${(x + .12).toFixed(2)} ${(y - .5).toFixed(2)}c.28.32.22.98-.55 1.45" fill="none" stroke="${F}" stroke-width=".55" stroke-linecap="round"/>`; };
  const zahl = t => parseFloat(String(t).replace(/\s/g, "").replace(",", "."));
  // Rechenzeilen, die man nicht im Kopf rechnet, werden schriftlich gerechnet (Addition, Subtraktion, Multiplikation, Division)
  zeilen = zeilen.flatMap(z => schriftlichAus(z));
  // Blöcke bilden: { breite (Kästchen), zeilen, zeichne(c0, r0) }
  const bloecke = zeilen.map(z => {
    if (/^\* /.test(z)) return malBlock(z.slice(2), zeichen, komma, F);
    if (/^: /.test(z)) return teilBlock(z.slice(2), zeichen, komma, F);
    if (/^T:/.test(z)) {
      // Text wie ins Heft geschrieben: jede Zeile steht auf einer Kästchenlinie
      const ts = 11.5, dd = ts * .3528, o = { w: (cols - 3) * KS, size: ts, fam, farbe: F, lh: KS / dd, ohneTx: true };
      const n = AB.txPause ? AB.txPause(() => satz(t0(z), o).zeilen.length) : satz(t0(z), o).zeilen.length;
      const auf = KS - ((KS - dd) / 2 + dd * .8) - .35;   // Grundlinie knapp über der Kästchenlinie
      return { art: "text", breite: cols - 2, zeilen: n, abstand: true, zeichne: (c0, r0) => satz(t0(z), { ...o, x0: c0 * KS + .6, y0: r0 * KS + auf }).svg };
    }
    if (/^[+-] /.test(z)) {
      const op = z[0], ns = z.slice(2).split("|").map(x => x.trim().replace(/\s/g, ""));
      const dez = Math.max(...ns.map(n => (n.split(",")[1] || "").length));
      let r = ns.map(zahl); r = op === "+" ? r.reduce((a, b) => a + b) : r.slice(1).reduce((a, b) => a - b, r[0]);
      const erg = r.toFixed(dez).replace(".", ",");
      const alle = [...ns, erg], ganz = Math.max(...alle.map(n => n.split(",")[0].length));
      const breite = 1 + ganz + dez + 1;
      return { art: "schriftlich", breite, zeilen: ns.length + 1, abstand: true, zeichne: (c0, r0) => {
        let o = "";
        alle.forEach((n, i) => {
          const [g, d0 = ""] = n.split(","), start = c0 + 1 + ganz - g.length;
          [...g].forEach((ch, j) => { o += zeichen(ch, start + j, r0 + i); });
          if (dez && d0) { o += komma(c0 + 1 + ganz, r0 + i); [...d0].forEach((ch, j) => { o += zeichen(ch, c0 + 1 + ganz + j, r0 + i); }); }
          if (i === ns.length - 1) o += zeichen(op === "-" ? "−" : "+", c0, r0 + i);
        });
        const yl = (r0 + ns.length) * KS;
        o += S.linie(c0 * KS + .5, yl, (c0 + breite - 1) * KS - .3, yl, { farbe: F, d: .45 });
        return o;
      } };
    }
    // Kästchenschrift ohne Lücken: Zahl, Rechenzeichen und Einheit direkt nebeneinander (nur „R“ für Rest bekommt Abstand)
    const t = z.replace(/^Ü:\s*/, "Ü:\u0002").replace(/ R /g, "\u0001").replace(/\s+/g, "").replace(/\u0001/g, " R ").replace(/\u0002/g, " ").replace(/-/g, "−");
    const b = { art: "zeile", breite: t.replace(/,(?=\d)/g, "").length, zeilen: 1, t, zeichne: (c0, r0) => {
      let o = "", col = c0;
      [...b.t].forEach((ch, j) => { if (ch === "," && /\d/.test(b.t[j - 1] || "") && /\d/.test(b.t[j + 1] || "")) o += komma(col, r0); else { o += zeichen(ch, col, r0); col++; } });
      return o;
    } };
    return b;
  });
  // anordnen wie im Heft, in der Reihenfolge des Lösungswegs: oben eine Zeile und links eine Spalte frei;
  // Rechenzeilen untereinander, schriftliche Rechnungen darunter (mehrere nebeneinander, wenn Platz ist), dann weiter darunter
  const pos = [], frei = cols - 1;
  let regal = null, max = 1;
  bloecke.forEach(b => {
    if (regal && b.art === "zeile" && regal.art === "zeile") { pos.push([1, regal.top + regal.h]); regal.h += 1; }
    else if (regal && b.art === "schriftlich" && regal.art === "schriftlich" && regal.x + 2 + b.breite <= frei) { pos.push([regal.x + 2, regal.top]); regal.x += 2 + b.breite; regal.h = Math.max(regal.h, b.zeilen); }
    else {
      const top = regal ? regal.top + regal.h + 1 : 1;
      regal = { art: b.art, top, h: b.zeilen, x: 1 + b.breite };
      pos.push([1, top]);
    }
    max = Math.max(max, regal.top + regal.h);
  });
  return { svg: bloecke.map((b, k) => b.zeichne(pos[k][0], pos[k][1])).join(""), zeilen: max + 1 };   // unten eine Zeile frei
}

/* ---------- schriftliche Rechenverfahren in Kästchenschrift ---------- */
const ohneEinheit = t => String(t).replace(/[^\d,]/g, "");
const dezVon = t => (String(t).split(",")[1] || "").length;
const sig = t => String(t).replace(/,/g, "").replace(/^0+/, "").replace(/0+$/, "").length || 1;
/* „A op B = C“ → schriftlicher Block, wenn man es nicht im Kopf rechnet */
function schriftlichAus(z) {
  if (/^(T:|[+\-*:] )/.test(z)) return [z];
  const m = /^\s*([\d\s.,]+?)\s*([a-zA-Z€²³]*)\s*([+\-−·:])\s*([\d\s.,]+?)\s*([a-zA-Z€²³]*)\s*=\s*([\d\s.,]+)\s*([a-zA-Z€²³]*)/.exec(z);
  if (!m) return [z];
  const e7 = m[7] === "R" ? "" : m[7];   // „12 R 9“: R ist der Rest, keine Einheit
  const a = ohneEinheit(m[1]), op = m[3], b = ohneEinheit(m[4]), c = ohneEinheit(m[6]), einheit = e7 || m[5] || m[2] || "";
  if (!a || !b || !c) return [z];
  const sa = sig(a), sb = sig(b);
  if (op === "+" || op === "-" || op === "−") { if (Math.max(sa, sb) <= 2) return [z]; return [(op === "+" ? "+ " : "- ") + a + " | " + b]; }
  if (op === "·") {
    if (Math.min(sa, sb) === 1 && Math.max(sa, sb) <= 2) return [z];
    // oben die Zahl mit mehr Ziffern, als zweiter Faktor die kürzere
    let [g, k] = sig(a) >= sig(b) ? [a, b] : [b, a];
    if (dezVon(k) && !dezVon(g)) [g, k] = [k, g];   // Kommazahl oben, ganze Zahl als zweiter Faktor
    if (dezVon(k)) return [z];   // beide mit Komma: in Klasse 4 nicht schriftlich
    return [`* ${g} | ${k} | ${einheit}`];
  }
  if (op === ":") {
    if (dezVon(b) || (sb === 1 && sa <= 2)) return [z];
    return [`: ${a} | ${b} | ${dezVon(c)} | ${einheit}`];
  }
  return [z];
}
/* Ziffernfolge mit Komma in Kästchen schreiben: rechtsbündig bis Spalte ende; Komma auf der Kästchengrenze */
function schreibZahl(n, ende, row, zeichen, komma) {
  const [g, d = ""] = String(n).split(","), alle = g + d;
  const start = ende - alle.length + 1; let o = "";
  [...alle].forEach((ch, j) => { o += zeichen(ch, start + j, row); });
  if (d) o += komma(start + g.length, row);
  return { o, start };
}
/* schriftliche Multiplikation: oben „a · b“, darunter die Teilprodukte (je Ziffer von b eine Stelle weiter rechts), Strich, Ergebnis */
function malBlock(arg, zeichen, komma, F) {
  const [a, b, einheit = ""] = arg.split("|").map(x => x.trim());
  const da = dezVon(a), A = BigInt(a.replace(",", "")), bs = [...b];
  const teile = bs.map(z => (A * BigInt(z)).toString());
  const ges = (A * BigInt(b)).toString(), dez = da;
  const mitKomma = t => dez ? (t.padStart(dez + 1, "0").slice(0, -dez) + "," + t.padStart(dez + 1, "0").slice(-dez)) : t;
  const erg = mitKomma(ges);
  const la = a.replace(",", "").length, endeA = 1 + la - 1;   // a beginnt in Spalte 1 (Spalte 0 für Rechenzeichen)
  const ende = endeA + bs.length - 1;
  const breite = Math.max(ende + 1, endeA + 2 + b.length + 1) + (einheit ? einheit.length : 0) + 1;
  const zeilen = 1 + (bs.length > 1 ? bs.length + 1 : 1);
  return { art: "schriftlich", breite, zeilen, abstand: true, zeichne: (c0, r0) => {
    let o = schreibZahl(a, c0 + endeA, r0, zeichen, komma).o;
    o += zeichen("·", c0 + endeA + 1, r0);
    [...b].forEach((ch, j) => { o += zeichen(ch, c0 + endeA + 2 + j, r0); });
    o += S.linie((c0 + 1) * KS - .2, (r0 + 1) * KS, (c0 + endeA + 3 + b.length) * KS - .3, (r0 + 1) * KS, { farbe: F, d: .45 });
    if (bs.length === 1) { const e = schreibZahl(erg, c0 + endeA, r0 + 1, zeichen, komma); o += e.o; if (einheit) [...einheit].forEach((ch, j) => { o += zeichen(ch, c0 + endeA + 2 + j, r0 + 1); }); return o; }
    const st = teile.map((t, i) => schreibZahl(t, c0 + endeA + i, r0 + 1 + i, zeichen, komma));
    st.forEach(x => { o += x.o; });
    o += zeichen("+", Math.min(...st.map(x => x.start)) - 1, r0 + teile.length);
    const yl = (r0 + 1 + teile.length) * KS;
    o += S.linie((c0 + 1) * KS - .2, yl, (c0 + ende + 1) * KS - .3, yl, { farbe: F, d: .45 });
    o += schreibZahl(erg, c0 + ende, r0 + 1 + teile.length, zeichen, komma).o;
    if (einheit) [...einheit].forEach((ch, j) => { o += zeichen(ch, c0 + ende + 2 + j, r0 + 1 + teile.length); });
    return o;
  } };
}
/* schriftliche Division: oben „a : b = q“, darunter je Stelle abziehen, Strich, Rest mit heruntergeholter Ziffer */
function teilBlock(arg, zeichen, komma, F) {
  const [a, b, qd = "0", einheit = ""] = arg.split("|").map(x => x.trim());
  const d = +b, [ag, ad0 = ""] = a.split(","), dez = Math.max(+qd || 0, ad0.length), ad = ad0.padEnd(dez, "0");
  const ziff = [...(ag + ad)].map(Number), n = ziff.length, kommaNach = ag.length;
  // erste Teilzahl: so viele Ziffern, bis sie mindestens so groß wie der Teiler ist
  let i0 = 0, cur = ziff[0];
  while (cur < d && i0 < n - 1) { i0++; cur = cur * 10 + ziff[i0]; }
  const schritte = [];
  for (let i = i0; i < n; i++) {
    const qz = Math.floor(cur / d), prod = qz * d, rest = cur - prod;
    schritte.push({ i, cur, qz, prod, rest });
    if (i < n - 1) cur = rest * 10 + ziff[i + 1];
  }
  let qd2 = schritte.map(x => x.qz).join("");
  if (qd2.length <= dez) qd2 = "0".repeat(dez - qd2.length + 1) + qd2;
  const q = dez ? qd2.slice(0, -dez) + "," + qd2.slice(-dez) : qd2;
  const rest = schritte.length ? schritte[schritte.length - 1].rest : 0;
  const oben = `:${b}=${q}` + (rest && !dez ? ` R ${rest}` : "");
  const breite = 1 + n + oben.replace(/,/g, "").length + (einheit ? einheit.length + 1 : 0) + 1;
  return { art: "schriftlich", breite, zeilen: 1 + schritte.length * 2, abstand: true, zeichne: (c0, r0) => {
    let o = "";
    ziff.forEach((zf, j) => { o += zeichen(String(zf), c0 + 1 + j, r0); });
    if (n > kommaNach) o += komma(c0 + 1 + kommaNach, r0);
    let col = c0 + 1 + n;
    [...oben].forEach((ch, j) => { if (ch === "," && /\d/.test(oben[j - 1] || "")) o += komma(col, r0); else { o += zeichen(ch, col, r0); col++; } });
    if (einheit) { col++; [...einheit].forEach(ch => { o += zeichen(ch, col++, r0); }); }
    schritte.forEach((st, k) => {
      const r = r0 + 1 + k * 2, e = c0 + 1 + st.i, p = String(st.prod), ps = e - p.length + 1;
      o += zeichen("−", ps - 1, r) + [...p].map((ch, j) => zeichen(ch, ps + j, r)).join("");
      o += S.linie((ps - 1) * KS + .4, (r + 1) * KS, (e + 1) * KS - .4, (r + 1) * KS, { farbe: F, d: .4 });
      // Rest, beim nächsten Schritt mit der heruntergeholten Ziffer dahinter
      const weiter = k < schritte.length - 1, t = weiter ? String(st.rest) + ziff[st.i + 1] : String(st.rest), te = weiter ? e + 1 : e;
      const tt = weiter && st.rest === 0 ? String(ziff[st.i + 1]) : t;
      [...tt].forEach((ch, j) => { o += zeichen(ch, te - tt.length + 1 + j, r + 1); });
    });
    return o;
  } };
}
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
  const nr = c.nr && !(d.anw || "").trim() ? (String(d.nr || "").trim() || c.nr) : "";
  const lay = "frage", [info, frage] = lay === "fliess" ? [text, ""] : infoFrage(text0);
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
