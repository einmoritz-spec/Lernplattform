/* Arbeitsblatt – Handschrift (Deutsch): Wo hebst du den Stift?, Gleicher Schwung, Wo schreibst du am besten?, Schau auf deine Schrift
   Bewegungsgruppen, Schriftgespräch, Lineaturen nach Bartnitzky 2016 (S. 22–23, 29–35), Verbindungen auch nach Brügelmann 2016 (S. 65). Texte, Sätze und Zeichnungen: eigene. */
(() => {
"use strict";
const { txt, satz, S, FARBE, PT, r2, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const L = FARBE.loes, G = "#222", GR = "#dfe5ea", fsz = c => c.size * PT;
const pf = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}" stroke-linecap="round" stroke-linejoin="round"${o.s ? ` stroke-dasharray="${o.s}"` : ""}/>`;
const kr = (x, y, r, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}"/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${o.rx ?? 1.2}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}"/>`;
const satzT = (c, s, x, y, w, o = {}) => T(s, { w, fam: c.fam, size: o.size || c.size, x0: x, y0: y, lh: 1.3, farbe: o.farbe, align: o.align }, c);
const g = (x, y, k, t) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(k * 1000) / 1000})">${t}</g>`;
/* Nummer im Kreis mit Text daneben */
function schritt(c, nr, text, y) {
  const t = satzT(c, text, 12, y + 1.2, c.w - 12), h = Math.max(9, t.h + 1.2);
  return { svg: kr(5, y + 4.4, 4, { d: .6 }) + txt(5, y + 6.6, String(nr), { fam: c.fam, size: c.size, anchor: "mitte" }) + t.svg, h };
}

const mm = (c, t, k = 1) => AB.txtBreite(t, { fam: c.fam, size: c.size * k });
const TX = (c, x, y, t, o = {}) => txt(x, y, t, { fam: c.fam, size: c.size, ...o });
const R = (c, x, y, t, o) => TX(c, x, y, t, { farbe: L, ...o });
const li = (a, y, b) => S.linie(a, y, b, y, { d: .3 });

const lab = (c, x, y, t, o = {}, wMax = 60) => AB.labelSprache ? AB.labelSprache(x, y, t, { fam: c.fam, size: c.size, ...o }, c, wMax) : { svg: TX(c, x, y, t, o), w: mm(c, t) };
const stern = (x, y, r) => { let p = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p += (i ? "L" : "M") + r2(x + q * Math.cos(a)) + " " + r2(y + q * Math.sin(a)); } return pf(p + "z"); };
/* Satz zum Abschreiben im Kasten (bleibt deutsch) */
function vorlage(c, t) {
  const s = satz(t || " ", { w: c.w - 10, fam: c.fam, size: c.size * 1.2, x0: 5, y0: 4.500, lh: 1.3, align: "mitte" }), h = Math.max(16, s.h + 8);
  return { svg: re(.3, .3, c.w - .6, h, { rx: 3.500, d: .7 }) + s.svg, h };
}
const wahlSatz = (d, halb, lang, kurz) => !d.satz || (halb && d.satz === lang) ? (halb ? kurz : lang) : d.satz;

/* =====================================================================
   1. Wo hebst du den Stift?
   ===================================================================== */
const WORT = "Regenbogenfarben", AH = ["Schreibe das Wort dreimal, so schnell es geht.", "Wo hast du den Stift gehoben? Zeichne dort einen Strich.", "Vergleiche mit einem anderen Kind. Was fällt euch auf?", "Verbinde die Buchstaben. Was geht leicht? Kreise ein."];
const AH_L = ["Zum Beispiel: Jeder hebt den Stift an anderen Stellen.", "Zum Beispiel. Bei dir kann es anders sein."], AH_ANW = "Untersuche deine Schrift.", PAARE = ["ch", "ie", "nd", "el", "la", "in"], LEICHT = ["ch", "ie", "el", "in"];
baustein("absetzen", {
  name: "Wo hebst du den Stift?", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "handschrift schrift absetzen verbinden verbindung stift heben schwung flüssig schreiben teilverbunden",
  ic: "M3 16q3-7 5 0t5 0M15 13l5-8 2 1.500-5 8-2.500 1zM15 19h5",
  neu: () => ({ anw: AH_ANW, sym: ["schreiben", "forschen"], wort: WORT, paare: true }),
  anw: AH_ANW,
  f: [{ t: "text", k: "wort", l: "Wort" }, { t: "an", k: "paare", l: "Buchstaben verbinden", standard: true }],
  render(d, c) {
    const halb = c.w < 120, br = [], wort = (d.wort || WORT).trim(), zh = 13, k = Math.min(1.400, (c.w - 14) / mm(c, wort)); let s = "", y = 0, q;
    q = schritt(c, 1, AH[0], y); s += q.svg; y += q.h + 2;
    const kh = 11 + zh * 3 + 5; s += re(.3, y, c.w - .6, kh, { rx: 3 }) + TX(c, c.w / 2, y + 8.500, wort, { anchor: "mitte", size: c.size * Math.min(1.250, k) });
    for (let i = 0; i < 3; i++) s += li(5, y + 11 + zh * (i + 1), c.w - 5);
    if (c.loes) {
      s += R(c, 7, y + 10 + zh, wort, { size: c.size * k });
      if (wort === WORT) for (const t of ["Re", "Regen", "Regenbo", "Regenbogen", "Regenbogenfar"]) s += pf(`M${r2(7 + mm(c, t, k))} ${r2(y + 2 + zh)} v11`, { farbe: L, d: .45 });
    }
    y += kh + 5; br.push(y - 2);
    q = schritt(c, 2, AH[1], y); s += q.svg; y += q.h + 3;
    q = schritt(c, 3, AH[2], y); s += q.svg; y += q.h + 1;
    if (c.loes) { const t = satzT(c, AH_L[0], 12, y, c.w - 12, { farbe: L }); s += t.svg; y += Math.max(halb ? 13 : 24, t.h + 3); } else { s += li(0, y + 9, c.w) + (halb ? "" : li(0, y + 20, c.w)); y += halb ? 13 : 24; }
    if (d.paare === false) return { h: y - 2, svg: s, br };
    y += 3; br.push(y - 2);
    q = schritt(c, 4, AH[3], y); s += q.svg; y += q.h + 2;
    const sp = halb && !AB.blattSprache(c) ? 3 : 6, bw = (c.w + (halb ? 1.500 : 2.500)) / sp, bh = halb ? 22 : 34;
    PAARE.forEach((t, i) => {
      const x = (i % sp) * bw, yy = y + Math.floor(i / sp) * (bh + 2.500), m = x + (bw - (halb ? 1.500 : 2.500)) / 2;
      s += re(x + .3, yy, bw - (halb ? 2.100 : 3.100), bh, { rx: 2.500, d: .4, farbe: "#777" }) + TX(c, m, yy + 10, t, { anchor: "mitte", size: c.size * 1.300 }) + li(x + (halb ? 2 : 3), yy + bh - (halb ? 3 : 6), x + bw - (halb ? 3.500 : 5.800));
      if (c.loes && LEICHT.includes(t)) s += `<ellipse cx="${r2(m)}" cy="${r2(yy + 8)}" rx="${halb ? 5.800 : 8}" ry="6.500" fill="none" stroke="${L}" stroke-width=".9"/>`;
    });
    y += (6 / sp) * (bh + 2.500);
    if (c.loes) { const t = satzT(c, AH_L[1], 0, y, c.w, { farbe: L }); s += t.svg; y += t.h; }
    return { h: y + 1, svg: s, br };
  },
});

/* =====================================================================
   2. Gleicher Schwung – Buchstaben nach der Bewegung ordnen oder üben
   Schreibweg wie in Schreiblehrgängen: breiter Buchstabe, Startpunkt, je Richtungswechsel ein nummerierter Pfeil.
   Maße: Grundlinie y = 0, Mittelband 20, Formen nach der Grundschrift. k = Körper, s = Schritte [Weg, Ziffer x, y, Zwischenpfeil nach oben]
   ===================================================================== */
const WEG = {
  o: { b: 23.500, k: "M14 -18 C8 -19.500 3.500 -15 3.500 -9.500 C3.500 -4.500 7 -2 11.500 -2 C16.500 -2 20 -6 20 -10.500 C20 -15 17.500 -17.500 14 -18", s: [["M12.500 -18 C7.500 -18.500 3.500 -14.500 3.500 -9.500 C3.500 -4.500 7 -2 11.500 -2 C16.500 -2 20 -6 20 -10.500 C20 -13 19.200 -14.800 18 -16", 14.500, -22]] },
  a: { b: 28, k: "M18.500 -16 C15 -19.500 3.500 -18.500 3.500 -8.500 C3.500 -3.500 6.500 -2 9 -2 C14 -2 18.500 -7 18.500 -16 V-6.500 C18.500 -1.500 22 -1 25.500 -4.500", s: [["M17 -17 C13 -19 3.500 -17.500 3.500 -8.500 C3.500 -3.500 6.500 -2 9 -2 C12.500 -2 16.300 -6 16.900 -12.500", 17, -22], ["M20 -15.500 L20 -6.500 C20 -2 22.500 -1.800 25.300 -4.300", 23, -13]] },
  d: { b: 28, h: 1, k: "M18.500 -16 C15 -19.500 3.500 -18.500 3.500 -8.500 C3.500 -3.500 6.500 -2 9 -2 C14 -2 18.500 -7 18.500 -16 V-32 V-6.500 C18.500 -1.500 22 -1 25.500 -4.500", st: [17, -17], s: [["M15.500 -17.500 C11.500 -18.500 3.500 -17 3.500 -8.500 C3.500 -3.500 6.500 -2 9 -2 C12 -2 15.300 -4.500 16.700 -9", 9, -22], ["M17 -11.500 L17 -30.500", 13.500, -27], ["M20 -30.500 L20 -6.500 C20 -2 22.500 -1.800 25.300 -4.300", 24, -27]] },
  g: { b: 23, u: 1, k: "M18.500 -16 C15 -19.500 3.500 -18.500 3.500 -8.500 C3.500 -3.500 6.500 -2 9 -2 C14 -2 18.500 -7 18.500 -16 V3 C18.500 10.500 9.500 13 4 8", s: [["M17 -17 C13 -19 3.500 -17.500 3.500 -8.500 C3.500 -3.500 6.500 -2 9 -2 C12.500 -2 16.300 -6 16.900 -12.500", 17, -22], ["M20 -15.500 L20 3 C20 10.500 9.500 12.500 4.500 8.300", 23, -13]] },
  c: { b: 23, k: "M18.500 -16.500 C14 -20 3.500 -18.500 3.500 -9 C3.500 -1 12.500 .5 20 -5", s: [["M17 -17.200 C12.500 -19 3.500 -17.500 3.500 -9 C3.500 -1 12.500 .3 19.300 -4.500", 19, -22]] },
  n: { b: 26, k: "M4 -18 V-2 V-9 C5 -14 9 -18 12.500 -18 C16 -18 16.500 -14.500 16.500 -11 V-6.500 C16.500 -1.500 20 -1 23.500 -4.500", s: [["M2.500 -15.500 L2.500 -1.800", -1, -11], ["M5.500 -1.800 L5.500 -8.500 C6.300 -13 9 -18 12.500 -18 C13.500 -18 14.500 -17.600 15.200 -16.700", 9.800, -4, [5.500, -10]], ["M16.500 -14 L16.500 -6.500 C16.500 -1.700 20 -1.300 23.300 -4.300", 20.500, -13]] },
  h: { b: 26, h: 1, k: "M4 -32 V-2 V-9 C5 -14 9 -18 12.500 -18 C16 -18 16.500 -14.500 16.500 -11 V-6.500 C16.500 -1.500 20 -1 23.500 -4.500", s: [["M2.500 -29.500 L2.500 -1.800", -1, -24], ["M5.500 -1.800 L5.500 -8.500 C6.300 -13 9 -18 12.500 -18 C13.500 -18 14.500 -17.600 15.200 -16.700", 9.800, -4, [5.500, -10]], ["M16.500 -14 L16.500 -6.500 C16.500 -1.700 20 -1.300 23.300 -4.300", 20.500, -13]] },
  m: { b: 39.500, k: "M4 -18 V-2 V-9 C5 -14 9 -18 12.500 -18 C16 -18 17 -15 17 -11 V-2 V-9 C18 -14 22 -18 25.500 -18 C29 -18 30 -14.500 30 -11 V-6.500 C30 -1.500 33.500 -1 37 -4.500", s: [["M2.500 -15.500 L2.500 -1.800", -1, -11], ["M5.500 -1.800 L5.500 -8.500 C6.300 -13 9 -18 12.500 -18 C13.500 -18 14.300 -17.600 15 -16.700", 9.800, -4, [5.500, -10]], ["M15.500 -14 L15.500 -1.800", 12, -11], ["M18.500 -1.800 L18.500 -8.500 C19.300 -13 22 -18 25.500 -18 C26.500 -18 27.700 -17.600 28.500 -16.700", 23, -4, [18.500, -10]], ["M30 -14 L30 -6.500 C30 -1.700 33.500 -1.300 36.800 -4.300", 34, -13]] },
  r: { b: 19, k: "M4 -18 V-2 V-9 C5 -14 10 -19.500 16 -16.500", s: [["M2.500 -15.500 L2.500 -1.800", -1, -11], ["M5.500 -1.800 L5.500 -8.500 C6.300 -13 10 -18.800 15.700 -16.700", 9.800, -4, [5.500, -10]]] },
  v: { b: 23, k: "M3 -18 L11.500 -2 L20 -18", s: [["M3.600 -16 L10.600 -3", 2, -8], ["M12.500 -4 L19.300 -16.700", 20, -8]] },
  w: { b: 33, k: "M3 -18 L9.500 -2 L16.500 -18 L23.500 -2 L30 -18", s: [["M3.500 -16 L8.800 -3.200", 1.500, -8], ["M10.300 -4 L15.600 -16", 9.500, -14.500], ["M17.300 -16 L22.500 -4", 16.500, -5], ["M24.300 -4 L29.500 -16.700", 31, -8]] },
  V: { b: 28, h: 1, k: "M3 -32 L14 -2 L25 -32", s: [["M3.600 -30 L13.200 -3.800", 2, -16], ["M14.900 -4.500 L24.400 -30.500", 26, -16]] },
  W: { b: 43, h: 1, k: "M3 -32 L12 -2 L21.500 -32 L31 -2 L40 -32", s: [["M3.500 -30 L11.200 -4", 2, -16], ["M12.900 -5 L20.700 -29.500", 12.300, -24], ["M22.200 -29.500 L30.100 -5", 21.500, -10], ["M31.900 -4.500 L39.500 -30.500", 41.500, -16]] },
};
/* z = Breite je Einheit in mm; nur = blasser Buchstabe zum Nachspuren ohne Pfeile */
function weg(c, t, x, y, z, nur) {
  const W = WEG[t], [sx, sy] = W.st || W.k.match(/-?[\d.]+/g).slice(0, 2).map(Number), P = (u, v) => [x + u * z, y + v * z];
  let s = pf(W.k, { d: 5.600, farbe: nur ? "#eceff2" : "#d9dfe5" });
  if (nur) return g(x, y, z, s);
  const d = Math.max(.55, .42 / z), ps = Math.max(2, 1.350 / z);
  const spitze = (u, v, a) => { const e = f => `${r2(u - ps * Math.cos(a + f))} ${r2(v - ps * Math.sin(a + f))}`; return pf(`M${e(.62)} L${u} ${v} L${e(-.62)}`, { d }); };
  for (const [w, , , hoch] of W.s) {
    const q = w.match(/-?[\d.]+/g).map(Number), [x1, y1, x2, y2] = q.slice(-4);
    s += pf(w, { d }) + spitze(x2, y2, Math.atan2(y2 - y1, x2 - x1)) + (hoch ? spitze(...hoch, -Math.PI / 2) : "");
  }
  s = g(x, y, z, s) + kr(...P(sx, sy), Math.max(.8, 1.500 * z), { fill: G, d: 0 });
  const gr = Math.max(.52, Math.min(.8, z * .95));
  if (W.s.length > 1) W.s.forEach(([, nx, ny], i) => { const [px, py] = P(nx, ny); s += TX(c, px, py + 1.100 * gr / .6, String(i + 1), { anchor: "mitte", size: c.size * gr }); });
  return s;
}
const GRUPPE = { o: ["a", "c", "d", "g", "o"], n: ["h", "m", "n", "r"], v: ["v", "w"] }, UEBEN = { o: ["a", "d", "g", "c"], n: ["n", "m", "h", "r"], v: ["v", "w", "V", "W"] };
const ZEIG = { o: "o", n: "n", v: "w" }, KARTEN = "a h v c n w d m g r o".split(" "), SW_ANW = "Welche Buchstaben haben den gleichen Schwung? Sortiere.", SU_ANW = "Übe mit Schwung.";
const SW = ["Findest du noch mehr Buchstaben? Schreibe sie dazu.", "Der Punkt zeigt, wo du anfängst. Folge den Zahlen.", "Welcher Buchstabe ist dir am besten gelungen? Kreise ihn ein."];
baustein("schwungsort", {
  name: "Gleicher Schwung", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "handschrift buchstaben bewegung bewegungsgruppen schwung sortieren üben schreibrichtung startpunkt",
  ic: "M9 5a4 6 0 1 0 1 7M14 5v12M14 10q3-4 6 0v7",
  neu: () => ({ anw: SW_ANW, sym: ["schreiben"], art: "sort", gruppe: "o" }),
  anw: SW_ANW,
  f: [{ t: "wahl", k: "art", l: "Aufgabe", o: [["sort", "Sortieren"], ["ueben", "Üben"]], std: "sort" }, { t: "wahl", k: "gruppe", l: "Bewegung", o: [["o", "wie o"], ["n", "wie n"], ["v", "wie w"]], std: "o", wenn: d => d.art === "ueben" }],
  render(d, c) {
    const halb = c.w < 120; let s = "", y = 0;
    if (d.art !== "ueben") {
      const sp = halb ? 6 : 11, kw = (c.w + 2) / sp;
      KARTEN.forEach((t, i) => { const x = (i % sp) * kw, yy = Math.floor(i / sp) * 16; s += re(x + .3, yy + .3, kw - 2.600, 14, { rx: 2.500 }) + TX(c, x + kw / 2 - 1, yy + 10, t, { anchor: "mitte", size: c.size * 1.400 }); });
      y = Math.ceil(KARTEN.length / sp) * 16 + 5;
      const bw = (c.w + 3) / 3, k = halb ? .6 : 1.200, kh = halb ? 24 : 40, zh = 15;
      Object.keys(GRUPPE).forEach((q, i) => {
        const x = i * bw, b = bw - 3.500, sp2 = halb ? 11 : 20;
        s += re(x + .3, y, b, kh + zh * 4 + 6, { rx: 3, d: .6 }) + weg(c, ZEIG[q], x + (b - WEG[ZEIG[q]].b * k) / 2, y + kh / 2 + 9.500 * k, k) + pf(`M${r2(x + .3)} ${r2(y + kh)} h${r2(b)}`, { d: .4, farbe: "#777" });
        for (let j = 1; j <= 4; j++) s += li(x + (halb ? 3 : 6), y + kh + zh * j, x + b - (halb ? 3 : 6));
        if (c.loes) GRUPPE[q].forEach((t, j) => s += R(c, x + (halb ? 5 : 12) + (j % 2) * sp2, y + kh - 1 + zh * (1 + (j >> 1)), t, { size: c.size * 1.300 }));
        if (c.loes) ({ o: ["e", "q"], n: ["b", "p"] }[q] || []).forEach((t, j) => s += TX(c, x + (halb ? 5 : 12) + j * sp2, y + kh - 1 + zh * 4, t, { size: c.size * 1.300, farbe: L }));
      });
      y += kh + zh * 4 + 10; const t = satzT(c, SW[0], 0, y, c.w); s += t.svg;
      return { h: y + t.h, svg: s, br: [Math.ceil(KARTEN.length / sp) * 16 + 2] };
    }
    const q = UEBEN[d.gruppe] ? d.gruppe : "o", br = [], Z = ZEIG[q], kb = WEG[Z].b * 1.150;
    const t = satzT(c, SW[1], 0, 0, c.w); s += t.svg; y = t.h + 4;
    s += re(.3, y, c.w - .6, 34, { rx: 3 }) + weg(c, Z, 5, y + 29, 1.150) + weg(c, Z, 5 + kb + 4, y + 29, 1.150, true); y += 38; br.push(y - 2);
    const m = .75, sp = Math.max(...UEBEN[q].map(b => WEG[b].b)) * m + 5;
    for (const b of UEBEN[q]) {
      const W = WEG[b], gy = y + (W.h ? 26.500 : 17.500);
      s += weg(c, b, 2.800, gy, m) + li(sp, gy, c.w) + TX(c, sp + 2, gy - .3, b, { size: c.size * 1.900, farbe: "#b6bcc4" });
      y = gy + (W.u ? 11.500 : 4); br.push(y);
    }
    const e = satzT(c, SW[2], 0, y + 3, c.w); s += e.svg;
    return { h: y + 3 + e.h, svg: s, br };
  },
});

/* =====================================================================
   3. Wo schreibst du am besten? – ohne Linie, eine Linie, Band, vier Linien
   ===================================================================== */
const LW_ANW = "Schreibe den Satz viermal.", FUCHS = "Der kleine Fuchs hüpft über den Bach.", FUCHS2 = "Der Fuchs hüpft.", LWN = ["ohne Linie", "auf einer Linie", "mit einem Band", "mit vier Linien"], LW = ["Male den Stern bei deiner besten Schrift aus.", "Dort schreibe ich am besten, weil"];
baustein("linienwahl", {
  name: "Wo schreibst du am besten?", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "handschrift lineatur linien ohne linie grundlinie mittelband schreiben ausprobieren",
  ic: "M3 5h18M3 11h18v3H3zM3 20h11M18 17l1 2 2 .3-1.500 1.400.4 2-1.900-1",
  neu: () => ({ anw: LW_ANW, sym: ["schreiben"], satz: FUCHS }),
  anw: LW_ANW,
  f: [{ t: "text", k: "satz", l: "Satz" }],
  render(d, c) {
    const halb = c.w < 120, V = vorlage(c, wahlSatz(d, halb, FUCHS, FUCHS2)), h = 24, br = [], r = c.w - 5; let s = V.svg, y = V.h + 5;
    LWN.forEach((n, a) => {
      s += lab(c, 1, y + 5, n, { size: c.size * .85 }, c.w - 14).svg + stern(c.w - 5, y + 3.800, 4); y += 9;
      s += re(.3, y, c.w - .6, h, { rx: 3, d: .4, farbe: "#777" });
      if (a === 1) s += li(5, y + 16, r);
      if (a === 2) s += `<rect x="5" y="${r2(y + 9)}" width="${r2(c.w - 10)}" height="6.500" fill="${GR}"/>`;
      if (a === 3) for (const q of [4.500, 9.500, 14.500, 19.500]) s += li(5, y + q, r);
      y += h + 4; br.push(y - 1);
    });
    let t = satzT(c, LW[0], 0, y, c.w); s += t.svg; y += t.h + 3;
    t = satzT(c, LW[1], 0, y, c.w); s += t.svg; y += t.h; s += li(0, y + 9, c.w) + (halb ? li(0, y + 20, c.w) : "");
    return { h: y + (halb ? 21 : 10), svg: s, br };
  },
});

/* =====================================================================
   4. Schau auf deine Schrift – Schriftgespräch oder Schreiben auf Zeit
   ===================================================================== */
const SC_ANW = "Schreibe den Satz.", EULE = "Am Abend sitzt die Eule still im Baum.", EULE2 = "Die Eule sitzt im Baum.", FR = ["Kann man jeden Buchstaben erkennen?", "Kann man jedes Wort gut lesen?", "Ist es mit Schwung geschrieben?"];
const SC = ["Unterstreiche dein schönstes Wort.", "Ich", "Partnerkind", "Das gelingt mir schon gut:", "Das übe ich:"], ZT = ["Schreibe den Satz eine Minute lang immer wieder.", "Streiche Wörter durch, die man nicht gut lesen kann.", "Was hat sich verändert?", "Wörter:", "gut lesbar:", "Datum:"];
baustein("schriftcheck", {
  name: "Schau auf deine Schrift", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "handschrift schriftgespräch leserlich lesbar formklar flüssig tempo minute schnell schreiben partner bewerten",
  ic: "M4 5h9M4 9h6M4 13h5M15 11a4 4 0 1 0 .01 0M18 18l3 3",
  neu: () => ({ anw: SC_ANW, sym: ["schreiben", "sprechen"], art: "gespraech", satz: EULE }),
  anw: SC_ANW,
  f: [{ t: "wahl", k: "art", l: "Aufgabe", o: [["gespraech", "Schriftgespräch"], ["zeit", "Schnell und gut lesbar"]], std: "gespraech" }, { t: "text", k: "satz", l: "Satz" }],
  render(d, c) {
    const halb = c.w < 120, V = vorlage(c, wahlSatz(d, halb, EULE, EULE2)), br = []; let s = V.svg, y = V.h + 3, t;
    if (d.art === "zeit") {
      t = satzT(c, ZT[0], 0, y, c.w); s += t.svg; y += t.h + 3;
      const zn = halb ? 2 : 3, zh = 12.500, bh = zn * zh + 5 + (halb ? 13 : 0), m = halb ? c.w - 4 : 113;
      for (let i = 1; i <= 3; i++) {
        s += re(.3, y, c.w - .6, bh, { rx: 3 }) + kr(8, y + 7.500, 4, { d: .6 }) + TX(c, 8, y + 9.700, String(i), { anchor: "mitte" });
        for (let j = 1; j <= zn; j++) s += li(j === 1 ? 15 : 5, y + zh * j, m);
        const o = { size: c.size * .7 }, fs = halb ? [ZT[3], ZT[4]] : [ZT[3], ZT[4], ZT[5]];
        s += halb ? pf(`M.3 ${r2(y + zn * zh + 4)} h${r2(c.w - .6)}`, { d: .4, farbe: "#777" }) : pf(`M117 ${r2(y)} v${r2(bh)}`, { d: .4, farbe: "#777" });
        fs.forEach((f, j) => { const x = halb ? 4 + j * (c.w / 2 - 2) : 121, yy = halb ? y + bh - 4 : y + zh * (j + 1) - .5, e = halb ? x + c.w / 2 - 7 : c.w - 4, q = lab(c, x, yy, f, o, halb ? c.w / 2 - 17 : 42); s += q.svg + li(Math.min(x + q.w + 2, e - 8), yy + .8, e); });
        y += bh + 4; br.push(y - 1);
      }
      t = satzT(c, ZT[1], 0, y, c.w); s += t.svg; y += t.h + 2;
      t = satzT(c, ZT[2], 0, y, c.w); s += t.svg; y += t.h;
      return { h: y + 10, svg: s + li(0, y + 9, c.w), br };
    }
    const n = halb ? 2 : 3; for (let i = 1; i <= n; i++) s += li(0, y + i * 14 - 2, c.w);
    y += n * 14 + 3; s += stern(4.500, y + 3.800, 4); t = satzT(c, SC[0], 12, y + .6, c.w - 12); s += t.svg; y += t.h + 6; br.push(y - 3);
    const xs = halb ? [4, c.w / 2 + 3] : [c.w - 74, c.w - 37], o = { size: c.size * .8 };
    if (!halb) { SC.slice(1, 3).forEach((n, i) => s += lab(c, xs[i] + (AB.blattSprache(c) ? 0 : i ? 1 : 8), y + 3, n, o, 37).svg); y += AB.blattSprache(c) ? 11 : 6; }
    for (const f of FR) {
      t = satzT(c, f, 4, y + 3.500, halb ? c.w - 6 : xs[0] - 8, { size: c.size * (halb ? .93 : 1) });
      const h = halb ? t.h + 17 : Math.max(14, t.h + 7), sy = halb ? y + h - 5.500 : y + h / 2;
      s += re(.3, y, c.w - .6, h, { rx: 2.500, d: .4, farbe: "#777" }) + t.svg;
      xs.forEach((x, i) => { let x0 = x; if (halb) { const q = lab(c, x, sy + 1.500, i ? "Kind 2" : SC[1], { size: c.size * .7 }, 14); s += q.svg; x0 = x + 14; } for (let j = 0; j < 3; j++) s += stern(x0 + 4 + j * (halb ? 7.500 : 9), sy, halb ? 3.100 : 3.600); });
      y += h + 3; br.push(y - 1.500);
    }
    for (const f of SC.slice(3)) { t = satzT(c, f, 0, y + 1, c.w); s += t.svg; y += t.h + 1; s += li(0, y + 9, c.w); y += 13; }
    return { h: y - 3, svg: s, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), ...AH, ...AH_L, ...SW, ...LWN, ...LW, ...FR, ...SC, ...ZT];

/* ---------- Im Editor: Deutsch → Handschrift ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "deutsch", fachName: "Deutsch", thema: "handschrift", themaName: "Handschrift", eintraege: [
  E("Wo hebst du den Stift?", "absetzen", {}),
  E("Gleicher Schwung: sortieren", "schwungsort", {}),
  E("Gleicher Schwung: üben wie o", "schwungsort", { art: "ueben", gruppe: "o", anw: SU_ANW }),
  E("Gleicher Schwung: üben wie n", "schwungsort", { art: "ueben", gruppe: "n", anw: SU_ANW }),
  E("Gleicher Schwung: üben wie w", "schwungsort", { art: "ueben", gruppe: "v", anw: SU_ANW }),
  E("Wo schreibst du am besten?", "linienwahl", {}),
  E("Schau auf deine Schrift", "schriftcheck", {}),
  E("Schnell und gut lesbar", "schriftcheck", { art: "zeit" }),
] });
})();
