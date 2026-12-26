/* Arbeitsblatt – weitere Aufgabenformate: Zauberdreieck, Zauberquadrat, Rechenschlange, Ziffernkarten, Zahlenrätsel */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, wahl, baustein, raster, zahl } = AB;
const L = FARBE.loes, GRAU = "#eef1f4";
function standards(d, anw, frage, key) {
  if (!d.anw || Object.values(anw).includes(d.anw)) d.anw = anw[key];
  if (!d.frageText || Object.values(frage).includes(d.frageText)) d.frageText = frage[key];
}
const zahlTxt = (x, y, v, zeigen, c, fs, o = {}) => v != null && (zeigen || c.loes) ? txt(x, y + fs * PT * .35, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: zeigen ? FARBE.tinte : L, ...o }) : "";

/* =====================================================================
   Zauberdreieck: Zahlen so in die Kreise, dass jede Seite dieselbe Summe hat
   ===================================================================== */
const ZD_ANW = { ecken: "Setze die Zahlen so ein, dass jede Seite die Zaubersumme ergibt.", seiten: "Setze die Zahlen so ein, dass jede Seite die Zaubersumme ergibt.", summe: "Setze die Zahlen so ein, dass jede Seite die Zaubersumme ergibt.", finden: "Finde Zauberdreiecke mit verschiedenen Zaubersummen." };
const ZD_FRAGE = { ecken: "Wie hast du die fehlenden Zahlen gefunden?", seiten: "Wie hast du die Zahlen in den Ecken gefunden?", summe: "Welche Zahlen hast du zuerst eingesetzt? Warum?", finden: "Welche Zaubersummen hast du gefunden? Was fällt dir bei den Zahlen in den Ecken auf?" };
// Plätze: 0–2 Ecken (oben, links, rechts), danach die Seitenfelder; Seiten als Listen von Plätzen
function zdSeiten(k) {
  const e = k - 2;                                     // Felder je Seite ohne Ecken
  const seite = (a, b, s) => [a, ...Array.from({ length: e }, (_, i) => 3 + s * e + i), b];
  return [seite(0, 1, 0), seite(1, 2, 1), seite(2, 0, 2)];
}
// Alle Lösungen: erst die Ecken wählen, dann für jede Seite passende Zahlen aus dem Rest (schnell auch bei 9 Zahlen)
function zdLoesungen(zahlen, seiten) {
  const n = zahlen.length, e = seiten[0].length - 2, out = [];
  const teilmengen = (rest, k, ziel) => { const r = []; const rek = (i, wahl, s) => { if (wahl.length === k) { if (s === ziel) r.push([...wahl]); return; } for (let j = i; j < rest.length; j++) { if (s + rest[j] > ziel && rest[j] > 0) continue; wahl.push(rest[j]); rek(j + 1, wahl, s + rest[j]); wahl.pop(); } }; rek(0, [], 0); return r; };
  const permus = a => a.length <= 1 ? [a] : a.flatMap((x, i) => permus([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    if (i === j || j === k || i === k) continue;
    const ecken = [zahlen[i], zahlen[j], zahlen[k]], rest0 = zahlen.filter((_, x) => x !== i && x !== j && x !== k);
    const summeRest = rest0.reduce((a, b) => a + b, 0), eckSumme = ecken[0] + ecken[1] + ecken[2];
    if ((summeRest + 2 * eckSumme) % 3) continue;                 // 3·S = Summe aller Zahlen + Summe der Ecken
    const S = (summeRest + 2 * eckSumme) / 3;
    const paare = [[0, 1], [1, 2], [2, 0]];
    const rek = (si, rest, belegt) => {
      if (si === 3) { out.push(belegt); return; }
      const [a, b] = paare[si];
      for (const t of teilmengen(rest, e, S - ecken[a] - ecken[b])) for (const p of permus(t)) {
        const nb = [...belegt]; seiten[si].slice(1, -1).forEach((pos, q) => nb[pos] = p[q]);
        rek(si + 1, rest.filter(x => !t.includes(x)), nb);
      }
    };
    rek(0, rest0, [...ecken, ...Array(n - 3).fill(null)]);
  }
  return out;
}
function zauberdreieckGen(d) {
  const k = +d.felder === 4 ? 4 : 3, n = 3 * k - 3, st = +d.start || 1, sch = +d.schritt || 1, auf = d.aufbau || "ecken";
  standards(d, ZD_ANW, ZD_FRAGE, auf);
  const zahlen = Array.from({ length: n }, (_, i) => st + i * sch), seiten = zdSeiten(k);
  const alle = zdLoesungen(zahlen, seiten);
  const summe = l => seiten[0].reduce((a, i) => a + l[i], 0);
  const nachSumme = {}; alle.forEach(l => (nachSumme[summe(l)] ||= []).push(l));
  const summen = Object.keys(nachSumme).map(Number).sort((a, b) => a - b);
  d.zahlen = zahlen; d.k = k;
  if (auf === "finden") {
    d.items = Array.from({ length: d.n || 4 }, (_, i) => { const s = summen[i % summen.length]; return { l: wahl(nachSumme[s]), sicht: [], summe: null, loesSumme: s }; });
    return;
  }
  d.items = Array.from({ length: d.n || 2 }, () => {
    const s = wahl(summen), l = wahl(nachSumme[s]);
    const sicht = auf === "ecken" ? [0, 1, 2] : auf === "seiten" ? Array.from({ length: n - 3 }, (_, i) => 3 + i) : [];
    return { l, sicht, summe: s };
  });
}
baustein("zauberdreieck", {
  name: "Zauberdreieck", kat: "mathe", such: "zauberdreieck magisches dreieck seitensumme knobeln",
  ic: "M12 4L4 19h16zM12 4v0M8 11.5v0M16 11.5v0M12 19v0",
  neu: () => ({ anw: ZD_ANW.ecken, aufbau: "ecken", felder: "3", start: 1, schritt: "1", n: 2, zahlenZeigen: true, frage: false, fz: 2 }),
  anw: ZD_ANW.ecken,
  f: [{ t: "wahl", k: "aufbau", l: "Vorgegeben", o: [["ecken", "Ecken"], ["seiten", "Seitenmitten"], ["summe", "Nur Zaubersumme"], ["finden", "Summen finden"]], gen: true },
    { t: "wahl", k: "felder", l: "Kreise je Seite", o: [["3", "3 (6 Zahlen)"], ["4", "4 (9 Zahlen)"]], gen: true },
    { t: "zahl", k: "start", l: "Kleinste Zahl", min: 0, max: 1000, gen: true },
    { t: "wahl", k: "schritt", l: "Abstand der Zahlen", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"], ["100", "100"]], gen: true },
    { t: "an", k: "zahlenZeigen", l: "Zahlen zum Einsetzen zeigen" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true }, { t: "wuerfel" }],
  gen: zauberdreieckGen,
  render(d, c) {
    if (!d.items || !d.zahlen || ![3, 4].includes(+d.k)) zauberdreieckGen(d);
    const k = d.k, n = d.zahlen.length, stellen = String(Math.max(...d.zahlen)).length, fs = Math.min(c.size, 5.4 / PT);
    const r = Math.max(4.4, stellen * 1.7 + 2.2), sd = (k - 1) * r * 3.4, hd = sd * Math.sqrt(3) / 2, iw = sd + 2 * r, ih = hd + 2 * r + 7, gap = 8;
    const lbW = txtBreite("Zaubersumme " + zahl(Math.max(...d.items.map(it => it.summe ?? it.loesSumme ?? 0))), { fam: c.fam, size: c.size * .8 }) + 14;
    const R = raster(d.items.length, c.w, Math.max(iw, lbW), gap);
    const ecke = [[sd / 2, 0], [0, hd], [sd, hd]], pos = Array(n);
    ecke.forEach((e, i) => pos[i] = e);
    zdSeiten(k).forEach(sd2 => { const [a, b] = [ecke[sd2[0]], ecke[sd2[sd2.length - 1]]]; sd2.slice(1, -1).forEach((p, j) => { const t = (j + 1) / (k - 1); pos[p] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }); });
    let svg = "";
    d.items.forEach((it, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - iw) / 2 + r, oy = p.z * (ih + gap) + r;
      svg += S.pfad(`M${r2(ox + ecke[0][0])} ${r2(oy + ecke[0][1])}L${r2(ox + ecke[1][0])} ${r2(oy + ecke[1][1])}L${r2(ox + ecke[2][0])} ${r2(oy + ecke[2][1])}Z`, { d: .4 });
      pos.forEach(([x, y], j) => { svg += S.kreis(ox + x, oy + y, r, { d: .45, fill: j < 3 ? GRAU : "#fff" }) + zahlTxt(ox + x, oy + y, it.l[j], it.sicht.includes(j), c, fs); });
      // Zaubersumme unter dem Dreieck
      const yy = oy + hd + r + 5.5, s = it.summe ?? it.loesSumme, o = { fam: c.fam, size: c.size * .8 };
      if (it.summe != null) svg += txt(ox + sd / 2, yy, "Zaubersumme " + zahl(s), { ...o, anchor: "mitte" });
      else { const lw = txtBreite("Zaubersumme ", o), x0 = ox + sd / 2 - (lw + 12) / 2; svg += txt(x0, yy, "Zaubersumme", o) + S.linie(x0 + lw, yy + .8, x0 + lw + 12, yy + .8, { d: .3 }) + (c.loes ? txt(x0 + lw + 6, yy, zahl(s), { ...o, anchor: "mitte", farbe: L }) : ""); }
    });
    let h = R.zeilen * (ih + gap) - gap; const br = Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (ih + gap) - gap);
    if (d.zahlenZeigen !== false) {
      const t = satz([{ t: "Zahlen: ", b: true }, { t: d.zahlen.map(zahl).join(", ") }], { w: c.w, size: c.size * .9, fam: c.fam, y0: h + 3 });
      svg += t.svg; h += t.h + 3; br.push(h);
    }
    return { h, svg, br };
  },
});

/* =====================================================================
   Zauberquadrat 3×3 (Lo-Shu-Quadrat, verschoben/vervielfacht)
   ===================================================================== */
const ZQ_ANW = { ergaenzen: "Ergänze die Zauberquadrate.", pruefen: "Ist es ein Zauberquadrat? Kreuze an.", entdecken: "Ergänze die Zauberquadrate." };
const ZQ_FRAGE = { ergaenzen: "Wie hast du die fehlenden Zahlen gefunden?", pruefen: "Woran erkennst du ein Zauberquadrat?", entdecken: "Vergleiche die Zauberquadrate. Was passiert mit der Zaubersumme? Begründe." };
const LOSHU = [2, 7, 6, 9, 5, 1, 4, 3, 8];
const ZQ_LINIEN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const dreh = q => [6, 3, 0, 7, 4, 1, 8, 5, 2].map(i => q[i]), spiegel = q => [2, 1, 0, 5, 4, 3, 8, 7, 6].map(i => q[i]);
function zqBasis() { let q = LOSHU; for (let i = z(0, 3); i > 0; i--) q = dreh(q); return Math.random() < .5 ? spiegel(q) : q; }
// Lücken: aus einer Linie mit zwei bekannten Zahlen folgt die dritte (Zaubersumme bekannt)
function zqSicht(anzahl) {
  for (let t = 0; t < 500; t++) {
    const w = mischen([...Array(9).keys()]).slice(0, anzahl), k = new Set(w); let neu = true;
    while (neu) { neu = false; for (const l of ZQ_LINIEN) if (l.filter(i => k.has(i)).length === 2) { l.forEach(i => k.add(i)); neu = true; } }
    if (k.size === 9) return w;
  }
  return [0, 1, 2, 4];
}
function zqGen(d) {
  const auf = d.aufbau || "ergaenzen", st = +d.start || 1, f = +d.faktor || 1, anz = d.n || 3;
  standards(d, ZQ_ANW, ZQ_FRAGE, auf);
  const werte = (q, plus = 0) => q.map(x => (x - 1) * f + st + plus);
  if (auf === "pruefen") {
    d.items = Array.from({ length: anz }, (_, i) => {
      const q = werte(zqBasis()), echt = i % 2 === 0 ? Math.random() < .7 : Math.random() < .3;
      if (!echt) { const [a, b] = mischen([0, 1, 2, 3, 5, 6, 7, 8]); [q[a], q[b]] = [q[b], q[a]]; }
      const ok = ZQ_LINIEN.every(l => l.reduce((s, i) => s + q[i], 0) === 3 * q[4]) && ZQ_LINIEN.every(l => l.reduce((s, i) => s + q[i], 0) === ZQ_LINIEN[0].reduce((s, i) => s + q[i], 0));
      return { q, sicht: [...Array(9).keys()], summe: null, ok };
    });
    d.items = mischen(d.items);
    return;
  }
  const basis = zqBasis(), sch = +d.schritt || 1;
  d.items = Array.from({ length: anz }, (_, i) => {
    const q = auf === "entdecken" ? werte(basis, i * sch) : werte(zqBasis());
    return { q, sicht: zqSicht(+d.vorgabe || 4), summe: 3 * q[4] };
  });
}
/* Selbst eintragen: alle 3×3-Zauberquadrate aus drei Zahlen – Ecke links oben (q0), Ecke rechts oben (q2), Mitte (q4);
   Zaubersumme = 3 · Mitte. Keine Zahl doppelt, keine negativen Zahlen. */
const ZQ_SELBST = AB.linSelbst({
  wort: ["Quadrat", "Quadrate"], aus: ["aufbau", "vorgabe", "schritt"], lo: 0,
  sig: () => "z", vars: () => 3,
  zellen: () => ({ 0: [1, 0, 0], 1: [-1, -1, 3], 2: [0, 1, 0], 3: [-1, 1, 1], 4: [0, 0, 1], 5: [1, -1, 1], 6: [0, -1, 2], 7: [1, 1, -1], 8: [-1, 0, 2] }),
  ok: (d, u) => { const [a, b, m] = u, q = [a, 3 * m - a - b, b, m - a + b, m, a - b + m, 2 * m - b, a + b - m, 2 * m - a]; return new Set(q).size === 9; },
  hi: d => (+d.start || 1) + 8 * (+d.faktor || 1),
});
baustein("zauberquadrat", {
  name: "Zauberquadrat", kat: "mathe", such: "zauberquadrat magisches quadrat zaubersumme knobeln",
  ic: "M5 5h14v14H5zM9.7 5v14M14.3 5v14M5 9.7h14M5 14.3h14",
  neu: () => ({ anw: ZQ_ANW.ergaenzen, aufbau: "ergaenzen", start: 1, faktor: "1", vorgabe: 4, schritt: "1", n: 3, summeZeigen: true, frage: false, fz: 2 }),
  anw: ZQ_ANW.ergaenzen,
  f: [{ t: "selbst" }, { t: "wahl", k: "aufbau", l: "Aufbau", o: [["ergaenzen", "Ergänzen"], ["entdecken", "Alle Zahlen wachsen"], ["pruefen", "Prüfen"]], gen: true },
    { t: "zahl", k: "vorgabe", l: "Vorgegebene Zahlen", min: 3, max: 7, gen: true, wenn: d => d.aufbau !== "pruefen" },
    { t: "wahl", k: "schritt", l: "Jede Zahl wächst um", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"]], gen: true, wenn: d => d.aufbau === "entdecken" },
    { t: "zahl", k: "start", l: "Kleinste Zahl", min: 0, max: 1000, gen: true },
    { t: "wahl", k: "faktor", l: "Abstand der Zahlen", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"], ["100", "100"]], gen: true },
    { t: "an", k: "summeZeigen", l: "Zaubersumme angeben", wenn: d => d.aufbau !== "pruefen" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 9, gen: true }, { t: "wuerfel" }],
  selbst: ZQ_SELBST,
  gen: zqGen,
  render(d, c) {
    if (!d.items) zqGen(d);
    const eigen = !!d.eigen, its = d.items.map(it => { if (!(eigen && it?.eig)) return it; const W = ZQ_SELBST.werte(d, it); return { q: Array.from({ length: 9 }, (_, j) => W[j] ?? null), sicht: Object.keys(it.eig).map(Number), summe: it.los ? 3 * W[4] : null }; });
    const stellen = String(Math.max(10, ...its.flatMap(it => it.q.filter(v => v != null)))).length, fs = Math.min(c.size, 5.6 / PT);
    const k = Math.max(9.5, stellen * 3.3 + 4.5), qw = 3 * k, unten = 9, gap = 8, ih = qw + unten;
    const lbW = txtBreite("Zaubersumme " + zahl(Math.max(...its.map(it => it.summe || 0))), { fam: c.fam, size: c.size * .8 }) + 2;
    const R = raster(its.length, c.w, Math.max(qw, lbW), gap);
    let svg = "";
    its.forEach((it, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - qw) / 2, oy = p.z * (ih + gap);
      for (let j = 0; j < 9; j++) {
        const x = ox + (j % 3) * k, y = oy + Math.floor(j / 3) * k, g = it.sicht.includes(j);
        svg += S.rect(x, y, k, k, { d: .35, fill: "#fff" });
        if (eigen) AB.txMeta({ z: [i, String(j)] });
        if (eigen && !g && !(c.loes && it.q[j] != null)) { AB.txMeta({ z: [i, String(j)], leer: true }); svg += txt(x + k / 2, y + k / 2 + fs * PT * .35, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
        else svg += zahlTxt(x + k / 2, y + k / 2, it.q[j], g, c, fs);
        if (eigen) AB.txMeta(null);
      }
      svg += S.rect(ox, oy, qw, qw, { d: .7 });
      const yy = oy + qw + 6;
      if (eigen) { if (d.summeZeigen !== false && it.summe != null) svg += txt(ox + qw / 2, yy, "Zaubersumme " + zahl(it.summe), { fam: c.fam, size: c.size * .8, anchor: "mitte" }); }
      else if (d.aufbau === "pruefen") {
        const o = { fam: c.fam, size: c.size * .8 };
        [["ja", true], ["nein", false]].forEach(([t, v], m) => { const x = ox + m * qw / 2 + 1; svg += S.rect(x, yy - 3.4, 3.6, 3.6, { d: .35, rx: .5 }) + txt(x + 5, yy, t, o); if (c.loes && v === it.ok) svg += `<path d="M${r2(x + .6)} ${r2(yy - 1.6)}l1.1 1.2 2-2.6" fill="none" stroke="${L}" stroke-width=".5"/>`; });
      } else if (d.summeZeigen !== false) svg += txt(ox + qw / 2, yy, "Zaubersumme " + zahl(it.summe), { fam: c.fam, size: c.size * .8, anchor: "mitte" });
      else svg += txt(ox, yy, "Zaubersumme:", { fam: c.fam, size: c.size * .8 }) + (c.loes ? txt(ox + qw, yy, zahl(it.summe), { fam: c.fam, size: c.size * .8, anchor: "rechts", farbe: L }) : S.linie(ox + qw * .62, yy + .8, ox + qw, yy + .8, { d: .3 }));
    });
    return { h: R.zeilen * (ih + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (ih + gap) - gap) };
  },
});

/* =====================================================================
   Rechenschlange: Startzahl → Rechenschritte → Zielzahl
   ===================================================================== */
const RS_ANW = { vorwaerts: "Rechne immer weiter.", rueckwaerts: "Rechne rückwärts. Finde die Startzahl.", operator: "Wie wurde gerechnet? Ergänze.", gemischt: "Finde die fehlenden Zahlen." };
const RS_FRAGE = { vorwaerts: "Wie hast du gerechnet?", rueckwaerts: "Wie rechnest du rückwärts? Erkläre.", operator: "Wie hast du die Rechenschritte gefunden?", gemischt: "Wie bist du vorgegangen?" };
const OPS = { pm: ["+", "−"], mal: ["·", ":"], alle: ["+", "−", "·", ":"] };
function schlange(max, schritte, ops) {
  for (let t = 0; t < 500; t++) {
    let v = z(1, Math.max(2, Math.floor(max / 2))); const k = [v], o = [];
    let ok = true;
    for (let s = 0; s < schritte && ok; s++) {
      const kand = mischen(ops);
      let gesetzt = false;
      for (const op of kand) {
        let w;
        if (op === "+") { w = z(1, Math.max(1, Math.min(max - v, Math.ceil(max / 3)))); if (v + w > max || w < 1) continue; o.push([op, w]); v += w; }
        else if (op === "−") { if (v < 2) continue; w = z(1, Math.min(v - 1, Math.ceil(max / 3))); o.push([op, w]); v -= w; }
        else if (op === "·") { const m = [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(m => v * m <= max); if (!m.length) continue; w = wahl(m); o.push([op, w]); v *= w; }
        else { const m = [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(m => v % m === 0 && v / m >= 1); if (!m.length) continue; w = wahl(m); o.push([op, w]); v /= w; }
        k.push(v); gesetzt = true; break;
      }
      if (!gesetzt) ok = false;
    }
    if (ok) return { k, o };
  }
  return { k: [1, 2], o: [["+", 1]] };
}
function rsGen(d) {
  const auf = d.aufbau || "vorwaerts"; standards(d, RS_ANW, RS_FRAGE, auf);
  d.items = Array.from({ length: d.n || 3 }, () => {
    const s = schlange(+d.max || 100, d.schritte || 4, OPS[d.ops] || OPS.pm), m = s.k.length;
    // Sichtbar: Zahlen (k0…km) und Rechenschritte (o0…)
    let zs, os;
    if (auf === "vorwaerts") { zs = [0]; os = s.o.map((_, i) => i); }
    else if (auf === "rueckwaerts") { zs = [m - 1]; os = s.o.map((_, i) => i); }
    else if (auf === "operator") { zs = s.k.map((_, i) => i); os = []; }
    else { const luecke = z(1, m - 2); zs = s.k.map((_, i) => i).filter(i => i !== luecke && i !== m - 1 && (i === 0 || Math.random() < .5)); os = s.o.map((_, i) => i); if (!zs.length) zs = [0]; }
    return { ...s, zs, os };
  });
}
baustein("rechenschlange", {
  name: "Rechenschlange", kat: "mathe", such: "rechenschlange rechenkette kettenaufgabe rückwärts rechnen umkehraufgabe operator",
  ic: "M3 12h3M9 12h3M15 12h3M21 12h0M6 10.5l1.5 1.5L6 13.5M12 10.5l1.5 1.5-1.5 1.5M18 10.5l1.5 1.5-1.5 1.5",
  neu: () => ({ anw: RS_ANW.vorwaerts, aufbau: "vorwaerts", ops: "pm", max: "100", schritte: 4, n: 3, frage: false, fz: 2 }),
  anw: RS_ANW.vorwaerts,
  f: [{ t: "wahl", k: "aufbau", l: "Aufbau", o: [["vorwaerts", "Vorwärts"], ["rueckwaerts", "Rückwärts"], ["operator", "Rechenschritte finden"], ["gemischt", "Gemischt"]], gen: true },
    { t: "wahl", k: "ops", l: "Rechenarten", o: [["pm", "Plus/Minus"], ["mal", "Mal/Geteilt"], ["alle", "Alle"]], gen: true },
    { t: "wahl", k: "max", l: "Zahlen bis", o: [["20", "20"], ["100", "100"], ["1000", "1 000"], ["10000", "10 000"]], gen: true },
    { t: "zahl", k: "schritte", l: "Rechenschritte", min: 2, max: 8, gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 10, gen: true }, { t: "wuerfel" }],
  gen: rsGen,
  eigen: {
    felder: [{ k: "eigRs", l: "Rechenschlangen (je Zeile: Startzahl und Rechenschritte)", z: 4, beispiel: "12 +5 −3 ·2\n40 :4 +6 −9\n7 ·3 +9 :5", platzhalter: "z. B. 12 +5 −3 ·2" }],
    modusK: "aufbau", ohne: ["n", "max", "schritte", "ops"],
    hinweis: "Startzahl, dann die Schritte mit +, −, · oder :, z. B. 12 +5 −3 ·2. Alle Zwischenergebnisse müssen ganze Zahlen ab 0 sein.",
    apply(d) {
      const fehl = [], ok = [], auf = d.aufbau || "vorwaerts";
      for (const z0 of AB.eLesen.eZeilen(d.eigRs)) {
        const t = z0.replace(/[−–]/g, "-").replace(/[x×*]/gi, "·").replace(/[\/÷]/g, ":").match(/^\s*(\d+)((?:\s*[-+·:]\s*\d+)+)\s*$/);
        if (!t) { fehl.push(z0); continue; }
        let v = +t[1], gut = true; const k = [v], o = [];
        for (const [, op, w0] of t[2].matchAll(/([-+·:])\s*(\d+)/g)) { const w = +w0, sym = op === "-" ? "−" : op; v = sym === "+" ? v + w : sym === "−" ? v - w : sym === "·" ? v * w : v / w; if (!Number.isInteger(v) || v < 0 || w === 0 && sym === ":") gut = false; o.push([sym, w]); k.push(v); }
        if (!gut || !o.length) { fehl.push(z0); continue; }
        const m = k.length; let zs, os;
        if (auf === "rueckwaerts") { zs = [m - 1]; os = o.map((_, i) => i); } else if (auf === "operator") { zs = k.map((_, i) => i); os = []; }
        else if (auf === "gemischt") { zs = [0]; os = o.map((_, i) => i); } else { zs = [0]; os = o.map((_, i) => i); }
        ok.push({ k, o, zs, os });
      }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  render(d, c) {
    if (!d.items) rsGen(d);
    const stellen = String(Math.max(...d.items.flatMap(it => it.k))).length, fs = Math.min(c.size, 5.6 / PT);
    const bw = Math.max(11, stellen * 3.3 + 5), bh = 9, pw = Math.max(13, stellen * 3 + 9), oh = 6.5, zh = bh + oh + 2, gap = 6;
    let svg = "", y = 0; const br = [];
    d.items.forEach(it => {
      // Kästchen und Pfeile, bei Platzmangel Umbruch in die nächste Zeile
      let x = 0, zeileY = y;
      it.k.forEach((v, i) => {
        if (i) {
          if (x + pw + bw > c.w) { x = 0; zeileY += zh + 2; }
          const ax = x, [op, w] = it.o[i - 1], sicht = it.os.includes(i - 1);
          svg += S.linie(ax + 1, zeileY + oh + bh / 2, ax + pw - 1, zeileY + oh + bh / 2, { d: .35 }) + S.pfad(`M${r2(ax + pw - 2.6)} ${r2(zeileY + oh + bh / 2 - 1.3)}L${r2(ax + pw - 1)} ${r2(zeileY + oh + bh / 2)}L${r2(ax + pw - 2.6)} ${r2(zeileY + oh + bh / 2 + 1.3)}`, { d: .35 });
          if (sicht || c.loes) svg += txt(ax + pw / 2, zeileY + oh - .4, `${op} ${zahl(w)}`, { fam: c.fam, size: fs * .85, anchor: "mitte", farbe: sicht ? FARBE.tinte : L });
          if (!sicht) svg += S.rect(ax + 1.5, zeileY + .2, pw - 3, oh - .6, { d: .3, rx: 1 });
          x += pw;
        }
        const sicht = it.zs.includes(i);
        svg += S.rect(x, zeileY + oh, bw, bh, { d: i === 0 || i === it.k.length - 1 ? .7 : .4, fill: i === 0 ? GRAU : "#fff", rx: 1.2 }) + zahlTxt(x + bw / 2, zeileY + oh + bh / 2, v, sicht, c, fs);
        x += bw;
      });
      y = zeileY + zh + gap; br.push(y - gap);
    });
    return { h: y - gap, svg, br };
  },
});

/* =====================================================================
   Ziffernkarten: Zahlen legen
   ===================================================================== */
const ZK_FRAGEN = [
  ["gross", "Lege die größte Zahl."], ["klein", "Lege die kleinste Zahl."], ["gerade", "Lege die größte gerade Zahl."], ["ungerade", "Lege die kleinste ungerade Zahl."],
  ["nah", "Lege eine Zahl, die möglichst nah an {z} liegt."], ["alle", "Lege alle Zahlen. Ordne sie der Größe nach."],
];
const permu = a => a.length <= 1 ? [a] : a.flatMap((x, i) => permu([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
function zkGen(d) {
  const n = +d.karten || 4;
  for (let t = 0; t < 200; t++) { const ziff = mischen(d.null !== false ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] : [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n); if (ziff.some(x => x % 2 === 0 && x !== 0) && ziff.some(x => x % 2)) { d.ziffern = ziff; break; } }
  const zahlen = [...new Set(permu(d.ziffern).filter(p => p[0] !== 0).map(p => +p.join("")))].sort((a, b) => a - b);
  const g = zahlen[zahlen.length - 1], k = zahlen[0], ziel = Math.round((k + (g - k) * (.3 + Math.random() * .4)) / 10 ** (n - 1)) * 10 ** (n - 1);
  d.ziel = ziel;
  const ger = zahlen.filter(x => x % 2 === 0), ung = zahlen.filter(x => x % 2);
  const nah = zahlen.reduce((b, x) => Math.abs(x - ziel) < Math.abs(b - ziel) ? x : b, zahlen[0]);
  d.loes = { gross: [g], klein: [k], gerade: ger.length ? [ger[ger.length - 1]] : [], ungerade: ung.length ? [ung[0]] : [], nah: [nah], alle: zahlen };
}
baustein("ziffernkarten", {
  name: "Ziffernkarten", kat: "mathe", such: "ziffernkarten zahlen legen größte kleinste zahl stellenwert ziffern kombinieren",
  ic: "M4 6h5v8H4zM10.5 6h5v8h-5zM17 6h3v8h-3M6.5 17v1M13 17v1",
  neu: () => ({ anw: "Lege mit den Ziffernkarten Zahlen. Nutze jede Karte genau einmal.", karten: "4", null: true, fragen: ["gross", "klein", "gerade", "ungerade", "nah"], frage: false, fz: 2 }),
  anw: "Lege mit den Ziffernkarten Zahlen. Nutze jede Karte genau einmal.",
  f: [{ t: "wahl", k: "karten", l: "Karten", o: [["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]], gen: true },
    { t: "an", k: "null", l: "Auch die 0", gen: true },
    { t: "eigen", k: "fragen", l: "Aufgaben", html: d => `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="fragen">${ZK_FRAGEN.map(([v, t]) => `<button data-v="${v}" class="${(d.fragen || []).includes(v) ? "an" : ""}">${AB.x(t.replace(" {z}", "…").replace("Lege ", "").replace(/\.$/, ""))}</button>`).join("")}</div>` },
    { t: "wuerfel", l: "Neue Karten" }],
  gen: zkGen,
  render(d, c) {
    if (!d.ziffern) zkGen(d);
    const kw = 11, kh = 15, o = { fam: c.fam, size: c.size };
    let svg = "", y = 0; const br = [];
    d.ziffern.forEach((zf, i) => { const x = i * (kw + 3); svg += S.rect(x, 0, kw, kh, { d: .5, rx: 1.8, fill: "#fff8de", farbe: "#e0a400" }) + txt(x + kw / 2, kh * .7, String(zf), { fam: c.fam, size: kh * .62 / PT, anchor: "mitte" }); });
    y = kh + 5; br.push(y - 2);
    const n = d.ziffern.length, fragen = ZK_FRAGEN.filter(([k]) => (d.fragen || []).includes(k) && !(k === "alle" && n > 3) && (d.loes[k] || []).length);
    fragen.forEach(([k, t], i) => {
      const s = (AB.satzSprache || ((x, oo) => satz(x, oo)))(`${i + 1}. ${t.replace("{z}", zahl(d.ziel))}`, { w: c.w * .58, size: o.size, fam: c.fam, y0: y }, c, { schluessel: t, form: u => `${i + 1}. ${u.replace("{z}", zahl(d.ziel))}` });
      svg += s.svg;
      const lsg = d.loes[k], x0 = c.w * .6;
      if (k === "alle") {
        const bw = Math.max(12, n * 3.4 + 3), sp = Math.max(1, Math.floor((c.w - x0) / (bw + 2)));
        lsg.forEach((v, j) => { const xx = x0 + (j % sp) * (bw + 2), yy = y + Math.floor(j / sp) * 9; svg += S.rect(xx, yy, bw, 7.5, { d: .35 }) + (c.loes ? txt(xx + bw / 2, yy + 5.5, zahl(v), { fam: c.fam, size: o.size * .9, anchor: "mitte", farbe: L }) : ""); });
        y += Math.max(s.h, Math.ceil(lsg.length / sp) * 9) + 3;
      } else {
        const bw = n * 6.5; svg += S.rect(x0, y, bw, 8, { d: .35 });
        if (!i) svg += `<rect data-bsp="1" x="${r2(x0)}" y="${r2(y)}" width="${r2(bw)}" height="${r2(8)}" fill="none" stroke="none"/>`; // Beispiel = ganze erste Zahl
        for (let j = 1; j < n; j++) svg += S.linie(x0 + j * 6.5, y, x0 + j * 6.5, y + 8, { d: .2, farbe: FARBE.hell });
        if (c.loes) String(lsg[0]).split("").forEach((ch, j) => { svg += txt(x0 + j * 6.5 + 3.25, y + 6, ch, { fam: c.fam, size: o.size, anchor: "mitte", farbe: L }); });
        y += Math.max(s.h, 8) + 3;
      }
      br.push(y - 1);
    });
    return { h: y - 3, svg, br };
  },
});

/* =====================================================================
   Zahlenrätsel „Wer bin ich?“
   ===================================================================== */
const quersumme = x => String(x).split("").reduce((a, b) => a + +b, 0);
function hinweise(x, max) {
  const e = x % 10, zz = Math.floor(x / 10) % 10, h = Math.floor(x / 100) % 10, out = [];
  const breite = Math.max(4, Math.round(max / 8 / (max > 100 ? 10 : 1)) * (max > 100 ? 10 : 1));
  const a = Math.max(0, Math.floor((x - z(1, breite - 1)) / (max > 100 ? 10 : 1)) * (max > 100 ? 10 : 1)), b = Math.min(max, a + breite + (max > 100 ? 10 : 2));
  out.push({ t: `Ich liege zwischen ${zahl(a)} und ${zahl(b)}.`, f: v => v > a && v < b, rang: 0 });
  out.push({ t: x % 2 ? "Ich bin ungerade." : "Ich bin gerade.", f: v => v % 2 === x % 2, rang: 1 });
  if (x >= 10) out.push({ t: `Meine Einerziffer ist ${e}.`, f: v => v >= 10 && v % 10 === e, rang: 1 });
  if (x >= 10) out.push({ t: `Ich habe ${zz} Zehner.`, f: v => v >= 10 && Math.floor(v / 10) % 10 === zz, rang: 1 });
  if (x >= 100) out.push({ t: `Ich habe ${h} Hunderter.`, f: v => Math.floor(v / 100) % 10 === h, rang: 1 });
  if (x >= 10 && x < 100) out.push({ t: e > zz ? "Meine Einerziffer ist größer als meine Zehnerziffer." : e < zz ? "Meine Zehnerziffer ist größer als meine Einerziffer." : "Meine beiden Ziffern sind gleich.", f: v => v >= 10 && v < 100 && Math.sign(v % 10 - Math.floor(v / 10)) === Math.sign(e - zz), rang: 2 });
  if (x >= 10 && max >= 100) out.push({ t: `Meine Quersumme ist ${quersumme(x)}.`, f: v => quersumme(v) === quersumme(x), rang: 2 });
  for (const k of [2, 3, 4, 5, 6, 7, 8, 9, 10]) if (x > 0 && x % k === 0 && x / k <= 10) { out.push({ t: `Ich bin eine Zahl aus der ${k}er-Reihe.`, f: v => v > 0 && v % k === 0 && v / k <= 10, rang: 1 }); }
  const n = z(1, 9) * (max > 100 ? 10 : 1);
  if (x - n >= 0) out.push({ t: `Ich bin ${zahl(n)} größer als ${zahl(x - n)}.`, f: v => v === x, rang: 9 });
  return out;
}
/* eigene Rätsel prüfen: bekannte Hinweise verstehen und zählen, welche Zahlen passen (unbekannte Sätze werden übersprungen) */
function hinweisTest(t) {
  const n = s => +String(s).replace(/\D/g, ""), z0 = t.trim().replace(/\s+/g, " ");
  let m;
  if ((m = z0.match(/zwischen ([\d .]+) und ([\d .]+)/i))) { const a = n(m[1]), b = n(m[2]); return v => v > a && v < b; }
  if ((m = z0.match(/(?:bin |ist )?(kleiner|größer) als ([\d .]+)\.?$/i)) && !/ziffer/i.test(z0)) { const a = n(m[2]); return m[1].toLowerCase() === "kleiner" ? v => v < a : v => v > a; }
  if (/\bungerade\b/i.test(z0)) return v => v % 2 === 1;
  if (/\bgerade\b/i.test(z0)) return v => v % 2 === 0;
  if ((m = z0.match(/Einerziffer ist (\d)\b/i))) { const e = +m[1]; return v => v % 10 === e; }
  if ((m = z0.match(/Zehnerziffer ist (\d)\b/i)) || (m = z0.match(/habe (\d+) Zehner/i))) { const e = +m[1]; return v => v >= 10 && Math.floor(v / 10) % 10 === e; }
  if ((m = z0.match(/habe (\d+) Hunderter/i))) { const e = +m[1]; return v => Math.floor(v / 100) % 10 === e; }
  if ((m = z0.match(/habe (\d+) Einer/i))) { const e = +m[1]; return v => v % 10 === e; }
  if ((m = z0.match(/Quersumme ist (\d+)/i))) { const q = +m[1]; return v => quersumme(v) === q; }
  if ((m = z0.match(/aus der (\d+)er-Reihe/i))) { const k = +m[1]; return v => v > 0 && v % k === 0 && v / k <= 10; }
  if ((m = z0.match(/durch (\d+) teilbar/i))) { const k = +m[1]; return v => v % k === 0; }
  if (/Einerziffer ist größer als meine Zehnerziffer/i.test(z0)) return v => v % 10 > Math.floor(v / 10) % 10;
  if (/Zehnerziffer ist größer als meine Einerziffer/i.test(z0)) return v => v % 10 < Math.floor(v / 10) % 10;
  if (/beiden Ziffern sind gleich/i.test(z0)) return v => v >= 10 && v < 100 && v % 11 === 0;
  if ((m = z0.match(/([\d .]+) größer als ([\d .]+)/i))) { const z = n(m[1]) + n(m[2]); return v => v === z; }
  if ((m = z0.match(/([\d .]+) kleiner als ([\d .]+)/i))) { const z = n(m[2]) - n(m[1]); return v => v === z; }
  if ((m = z0.match(/(?:das )?Doppelte von ([\d .]+)/i))) { const z = 2 * n(m[1]); return v => v === z; }
  if ((m = z0.match(/(?:die )?Hälfte von ([\d .]+)/i))) { const z = n(m[1]) / 2; return v => v === z; }
  return null;
}
function raetselPruefen(it, max, nr) {
  const tests = it.h.map(hinweisTest), bek = tests.filter(Boolean);
  if (!bek.length) return "";
  if (!bek.every(f => f(it.x))) return `Rätsel ${nr}: Die Hinweise passen nicht zu ${zahl(it.x)}.`;
  if (tests.some(f => !f)) return ""; // nicht alle Sätze verstanden: keine Aussage über weitere Lösungen
  const auch = Array.from({ length: Math.max(max, it.x) * 2 + 1 }, (_, v) => v).filter(v => v !== it.x && bek.every(f => f(v)));
  return auch.length ? `Rätsel ${nr} passt auch auf ${auch.slice(0, 3).map(zahl).join(", ")}${auch.length > 3 ? " …" : ""}.` : "";
}
/* Hinweise für eine vorgegebene Zahl: so wenige, dass sie eindeutig ist */
function wbiFuer(x, max) {
  const alleZ = Array.from({ length: max + 1 }, (_, v) => v), eindeutig = hs2 => alleZ.filter(v => hs2.every(h => h.f(v))).length === 1;
  for (let t = 0; t < 200; t++) {
    const hs = hinweise(x, max).filter(h => h.rang < 9), start = hs[0], rest = mischen(hs.slice(1)).sort((a, b) => a.rang - b.rang + (Math.random() - .5) * 1.5);
    const gew = [start]; let kand = alleZ.filter(start.f);
    for (const h of rest) { if (kand.length === 1) break; const neu = kand.filter(h.f); if (neu.length < kand.length) { gew.push(h); kand = neu; } }
    if (kand.length !== 1) continue;
    for (let i = gew.length - 1; i >= 1; i--) { const ohne = gew.filter((_, j) => j !== i); if (eindeutig(ohne)) gew.splice(i, 1); }
    if (gew.length >= 2 && gew.length <= 5) return { x, h: gew.map(h => h.t) };
  }
  return null;
}
function wbiGen(d) {
  const max = +d.max || 100, min = max > 20 ? 10 : 1;
  d.items = Array.from({ length: d.n || 4 }, () => {
    for (let t = 0; t < 300; t++) {
      const x = z(min, max - 1), hs = hinweise(x, max).filter(h => h.rang < 9);
      const start = hs[0], rest = mischen(hs.slice(1)).sort((a, b) => a.rang - b.rang + (Math.random() - .5) * 1.5);
      const gew = [start]; let kand = Array.from({ length: max + 1 }, (_, v) => v).filter(start.f);
      for (const h of rest) { if (kand.length === 1) break; const neu = kand.filter(h.f); if (neu.length < kand.length) { gew.push(h); kand = neu; } }
      if (kand.length !== 1) continue;
      // überflüssige Hinweise wieder streichen (der erste bleibt)
      const alleZ = Array.from({ length: max + 1 }, (_, v) => v), eindeutig = hs2 => alleZ.filter(v => hs2.every(h => h.f(v))).length === 1;
      for (let i = gew.length - 1; i >= 1; i--) { const ohne = gew.filter((_, j) => j !== i); if (eindeutig(ohne)) gew.splice(i, 1); }
      if (gew.length >= 2 && gew.length <= 4) return { x, h: gew.map(h => h.t) };
    }
    const x = z(min, max - 1); return { x, h: hinweise(x, max).filter(h => h.rang === 9).map(h => h.t) };
  });
}
baustein("werbinich", {
  name: "Zahlenrätsel", kat: "mathe", such: "wer bin ich zahlenrätsel rätsel zahl finden eigenschaften gerade ungerade einer zehner quersumme",
  ic: "M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.7V14M12 17.5v.5M4 4h16v16H4z",
  neu: () => ({ anw: "Wer bin ich? Finde die Zahl.", max: "100", n: 4, sp: "2" }),
  anw: "Wer bin ich? Finde die Zahl.",
  f: [{ t: "wahl", k: "max", l: "Zahlen bis", o: [["20", "20"], ["100", "100"], ["1000", "1 000"]], gen: true },
    { t: "wahl", k: "sp", l: "Spalten", o: [["1", "1"], ["2", "2"]] },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 10, gen: true }, { t: "wuerfel" }],
  gen: wbiGen,
  eigen: {
    titel: "Eigene Rätsel", modusK: "max", ohne: ["n"],
    felder: [{ k: "eigWbi", l: "Gesuchte Zahlen oder eigene Rätsel", z: 5, beispiel: "24\n57\nIch bin gerade. Ich liege zwischen 30 und 40. Meine Einerziffer ist 6. = 36", platzhalter: "je Zeile eine Zahl oder ein Rätsel" }],
    hinweis: "Nur eine Zahl: Hinweise entstehen von selbst · Eigenes Rätsel: Sätze, dann = Lösung",
    apply(d) {
      const fehl = [], ok = [], max = +d.max || 100;
      for (const z0 of AB.eLesen.eZeilen(d.eigWbi)) {
        const nur = AB.eLesen.eZahl(z0);
        if (nur != null) { const it = nur >= 1 && nur < max ? wbiFuer(nur, max) : null; if (it) ok.push(it); else fehl.push(z0); continue; }
        const m = z0.match(/^(.+?)\s*=\s*(\d[\d .]*)$/); if (!m) { fehl.push(z0); continue; }
        const h = m[1].split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(Boolean), it = { x: +m[2].replace(/\D/g, ""), h }; ok.push(it);
        const w = raetselPruefen(it, max, ok.length); if (w) (d.eigenWarn ||= []).push(w);
      }
      d.items = ok; return fehl;
    },
  },
  render(d, c) {
    if (!d.items) wbiGen(d);
    const sp = d.sp === "1" ? 1 : 2, gap = 6, bw = (c.w - (sp - 1) * gap) / sp, pad = 3, o = { fam: c.fam, size: c.size * .92 };
    const hMin = Math.max(0, ...d.items.map(it => pad + it.h.reduce((a, h) => a + AB.txPause(() => satz("• " + h, { w: bw - 2 * pad, size: o.size, fam: c.fam, lh: 1.3 })).h, 0) + 2 + 7.5 + pad));
    let svg = "", y = 0; const br = [];
    for (let i = 0; i < d.items.length; i += sp) {
      // allein stehende letzte Karte mittig; die Antwortzeile steht in allen Karten unten auf gleicher Höhe
      const teil = d.items.slice(i, i + sp), versatz = (sp - teil.length) * (bw + gap) / 2;
      const reihe = teil.map((it, k) => {
        const x0 = versatz + k * (bw + gap); let yy = y + pad, s = "";
        it.h.forEach(h => { const t = satz("• " + h, { w: bw - 2 * pad, size: o.size, fam: c.fam, x0: x0 + pad, y0: yy, lh: 1.3 }); s += t.svg; yy += t.h; });
        return { s, h: yy - y + 2 + 7.5 + pad, x0, it };
      });
      const hh = Math.max(hMin, ...reihe.map(r => r.h)), lab = "Ich bin die Zahl", lw = txtBreite(lab, o) + 2, ya = y + hh - pad - 7.5;
      reihe.forEach(r => { svg += S.rect(r.x0, y, bw, hh, { d: .35, rx: 2.5, farbe: "#c3c9d0" }) + r.s
        + txt(r.x0 + pad, ya + 5.5, lab, o) + S.rect(r.x0 + pad + lw, ya, 16, 7.5, { d: .4 }) + (c.loes ? txt(r.x0 + pad + lw + 8, ya + 5.6, zahl(r.it.x), { ...o, anchor: "mitte", farbe: L }) : ""); });
      y += hh + 4; br.push(y - 2);
    }
    return { h: y - 4, svg, br };
  },
});

/* Forscherfrage und Schwierigkeitsstufen */
for (const typ of ["zauberdreieck", "zauberquadrat", "rechenschlange", "ziffernkarten"]) {
  const def = AB.B[typ], orig = def.render;
  const w = def.f.findIndex(f => f.t === "wuerfel"); def.f.splice(w < 0 ? def.f.length : w, 0, ...AB.FRAGE_FELDER());
  def.render = function (d, c) { const r = orig.call(this, d, c), f = AB.forscher(d, c, r.h); return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...(r.br || []), r.h, ...f.br] } : r; };
}
Object.assign(AB.B.zauberdreieck, { stufen: { leicht: { felder: "3", aufbau: "ecken" }, mittel: { felder: "3", aufbau: "seiten" }, knifflig: { felder: "3", aufbau: "summe" } } });
Object.assign(AB.B.zauberquadrat, { stufen: { leicht: { vorgabe: 6, faktor: "1" }, mittel: { vorgabe: 4, faktor: "1" }, knifflig: { vorgabe: 3, faktor: "10" } } });
Object.assign(AB.B.rechenschlange, { stufen: { leicht: { max: "20", ops: "pm", aufbau: "vorwaerts" }, mittel: { max: "100", ops: "alle", aufbau: "vorwaerts" }, knifflig: { max: "100", ops: "alle", aufbau: "rueckwaerts" } } });
Object.assign(AB.B.ziffernkarten, { stufen: { leicht: { karten: "2" }, mittel: { karten: "3" }, knifflig: { karten: "4" } } });
Object.assign(AB.B.werbinich, { stufen: { leicht: { max: "20" }, mittel: { max: "100" }, knifflig: { max: "1000" } } });
})();
