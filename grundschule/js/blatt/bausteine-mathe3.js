/* Arbeitsblatt – substanzielle Aufgabenformate: Zahlenketten, Zahlengitter, Mal-Plus-Haus
   Grundlage: PIKAS (pikas.dzlm.de) – Zahlenketten (Fünferkette, Zielzahl 2a+3b), Zahlengitter (3×3, Start oben links,
   Pluszahlen nach rechts und unten, Zielzahl unten rechts), Mal-Plus-Haus (Keller a b c, Wohnung a·b und b·c, Dach b·(a+c)) */
(() => {
"use strict";
const { txt, S, FARBE, PT, r2, zufall: z, mischen, baustein, raster, zahl } = AB;
const L = FARBE.loes, KELLER = "#eef1f4";

/* gegeben/gesucht: aus zwei bekannten Werten einer Beziehung folgt der dritte (Schritt für Schritt, ohne Gleichungen) */
function schrittweise(n, beziehungen, bekannt) {
  const k = new Set(bekannt); let neu = true;
  while (neu) { neu = false; for (const b of beziehungen) { const m = b.filter(i => k.has(i)).length; if (m === 2) { b.forEach(i => k.add(i)); neu = true; } } }
  return k.size === n;
}
function luecken(n, beziehungen, anzahl, erlaubt = null) {
  const pool = erlaubt || [...Array(n).keys()];
  for (let t = 0; t < 500; t++) { const w = mischen(pool).slice(0, anzahl); if (schrittweise(n, beziehungen, w)) return w; }
  return pool.slice(0, anzahl);
}
function standards(d, anw, frage, key) {
  if (!d.anw || Object.values(anw).includes(d.anw)) d.anw = anw[key];
  if (!d.frageText || Object.values(frage).includes(d.frageText)) d.frageText = frage[key];
}
const feld = (x, y, w, h, v, zeigen, loes, fs, fam, o = {}) =>
  S.rect(x, y, w, h, { d: o.dick ? .7 : .4, fill: o.fill || "#fff" }) + (v != null && (zeigen || loes) ? txt(x + w / 2, y + h / 2 + fs * PT * .35, zahl(v), { fam, size: fs, anchor: "mitte", farbe: zeigen ? FARBE.tinte : L }) : "");
/* Feld beim Selbst-Eintragen: anklickbar, leere Felder bekommen einen unsichtbaren Platzhalter zum Hineintippen */
const selbstFeld = (aktiv, i, key, x, y, w, h, v, zeigen, c, fs, o) => {
  if (!aktiv) return feld(x, y, w, h, v, zeigen, c.loes, fs, c.fam, o);
  AB.txMeta({ z: [i, key] }); let r = feld(x, y, w, h, v, zeigen, c.loes, fs, c.fam, o);
  if (!zeigen && !(c.loes && v != null)) { AB.txMeta({ z: [i, key], leer: true }); r += txt(x + w / 2, y + h / 2 + fs * PT * .35, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
  AB.txMeta(null); return r;
};
// Lösungen für „Zielzahl treffen“ als rote Liste unter dem Block
function loesListe(liste, c, y, titel = "Lösungen: ") {
  if (!c.loes || !liste.length) return { svg: "", h: 0 };
  const s = AB.satz([{ t: titel, b: true, farbe: L }, { t: liste.join("   "), farbe: L }], { w: c.w, size: c.size * .8, fam: c.fam, y0: y + 2 });
  return { svg: s.svg, h: s.h + 3 };
}

/* =====================================================================
   Zahlenketten
   ===================================================================== */
const KETTE_ANW = { rechnen: "Rechne die Zahlenketten aus.", luecken: "Finde die fehlenden Zahlen.", start1: "Rechne die Zahlenketten aus.", start2: "Rechne die Zahlenketten aus.", gleich: "Rechne die Zahlenketten aus.", startfinden: "Finde die Startzahlen.", ziel: "Finde verschiedene Zahlenketten mit dieser Zielzahl." };
const KETTE_FRAGE = { rechnen: "Was fällt dir auf?", luecken: "Wie hast du die fehlenden Zahlen gefunden?", start1: "Was passiert mit der Zielzahl, wenn die erste Startzahl größer wird? Begründe.", start2: "Was passiert mit der Zielzahl, wenn die zweite Startzahl größer wird? Begründe.", gleich: "Was fällt dir bei der Zielzahl auf? Begründe.", startfinden: "Wie hast du die Startzahlen gefunden?", ziel: "Hast du alle Ketten gefunden? Wie bist du vorgegangen?" };
const kette = (a, b, n) => { const k = [a, b]; while (k.length < n) k.push(k[k.length - 1] + k[k.length - 2]); return k; };
// Faktoren der Startzahlen in der Zielzahl (Fibonacci): Vierer 1a+2b, Fünfer 2a+3b, Sechser 3a+5b
const kZiel = n => { const f = [[1, 0], [0, 1]]; while (f.length < n) f.push([f[f.length - 1][0] + f[f.length - 2][0], f[f.length - 1][1] + f[f.length - 2][1]]); return f[n - 1]; };
function ketteGen(d) {
  const n = +d.laenge || 5, max = +d.max || 100, auf = d.aufbau || "rechnen", sch = +d.schritt || 1, anz = d.n || 4;
  standards(d, KETTE_ANW, KETTE_FRAGE, auf);
  d.passt = null;
  const [fa, fb] = kZiel(n), bez = Array.from({ length: n - 2 }, (_, i) => [i, i + 1, i + 2]);
  const passt = (a, b) => a * fa + b * fb <= max;
  const start = () => { for (let t = 0; t < 400; t++) { const a = z(0, Math.max(1, Math.floor(max / (fa + fb))) * 2), b = z(0, Math.max(1, Math.floor(max / (fa + fb)))); if (passt(a, b) && a * fa + b * fb >= max * .3) return [a, b]; } return [1, 1]; };
  if (auf === "ziel") {
    const ziel = Math.max(fa + fb, +d.ziel || 50), alle = [];
    for (let b = 0; b * fb <= ziel; b++) if ((ziel - b * fb) % fa === 0) alle.push([(ziel - b * fb) / fa, b]);
    // Lösungen stehen auf dem Lösungsblatt direkt in den Ketten, übrige darunter
    const gem = mischen(alle);
    d.items = Array.from({ length: anz }, (_, i) => ({ k: gem[i] ? kette(...gem[i], n) : Array(n).fill(null).map((_, j) => j === n - 1 ? ziel : null), sicht: [n - 1] }));
    d.loesungen = gem.slice(anz).sort((x, y) => x[1] - y[1]).map(([a, b]) => `(${kette(a, b, n).join(", ")})`);
    return;
  }
  d.loesungen = null;
  if (["start1", "start2", "gleich"].includes(auf)) {
    /* Anzahl und Schritt an „Zielzahl bis“ koppeln: auch die letzte Kette bleibt darunter */
    const zuw = auf === "start1" ? fa : auf === "start2" ? fb : fa + fb, [k, st] = AB.imRaum(anz, sch, (k, s) => (k - 1) * s * zuw <= max);
    let [a, b] = start();
    if (auf === "gleich") { const m = Math.max(1, Math.floor(max / (fa + fb) / k)); a = b = z(1, m); }
    for (let t = 0; t < 2000 && !passt(a + (auf !== "start2" ? (k - 1) * st : 0), b + (auf !== "start1" ? (k - 1) * st : 0)); t++) [a, b] = [Math.max(0, a - 1), Math.max(0, b - 1)];
    d.passt = k < anz || st < sch ? [k, st] : null;
    d.items = Array.from({ length: k }, (_, i) => {
      const aa = auf === "start2" ? a : a + i * st, bb = auf === "start1" ? b : b + i * st;
      return { k: kette(aa, bb, n), sicht: [0, 1] };
    });
    return;
  }
  d.items = Array.from({ length: anz }, () => {
    const [a, b] = start(), k = kette(a, b, n);
    const sicht = auf === "luecken" ? luecken(n, bez, 2) : auf === "startfinden" ? [n - 3, n - 2, n - 1] : [0, 1];
    return { k, sicht };
  });
}
/* Selbst eintragen: Unbekannte sind die beiden Startzahlen, jede weitere Zahl = Summe der beiden davor */
const KETTE_SELBST = AB.linSelbst({
  wort: ["Kette", "Ketten"], aus: ["aufbau", "schritt", "ziel"], lo: 0,
  sig: d => "k" + (+d.laenge || 5), vars: () => 2,
  zellen: d => Object.fromEntries(Array.from({ length: +d.laenge || 5 }, (_, j) => [String(j), kZiel(j + 1)])),
  hi: d => { const [fa, fb] = kZiel(+d.laenge || 5); return Math.max(3, Math.floor((+d.max || 100) / (fa + fb))); },
});
baustein("zahlenkette", {
  name: "Zahlenketten", kat: "mathe", such: "zahlenkette startzahl zielzahl fünferkette viererkette pikas substanziell",
  ic: "M3 10h3v4H3zM8.5 10h3v4h-3zM14 10h3v4h-3zM19.5 10h2v4h-2M6 12h2.5M11.5 12h2.5M17 12h2.5",
  neu: () => ({ anw: KETTE_ANW.rechnen, aufbau: "rechnen", laenge: "5", max: "100", n: 4, schritt: "1", ziel: 50, frage: false, fz: 2 }),
  anw: KETTE_ANW.rechnen,
  f: [{ t: "selbst" }, { t: "katwahl", k: "aufbau", l: "Aufbau", o: [["Rechnen", [["rechnen", "Startzahlen gegeben"], ["luecken", "Lücken finden"], ["startfinden", "Startzahlen finden"]]], ["Entdecken", [["start1", "Erste Startzahl wächst"], ["start2", "Zweite Startzahl wächst"], ["gleich", "Gleiche Startzahlen"]]], ["Forschen", [["ziel", "Zielzahl treffen"]]]], gen: true },
    { t: "wahl", k: "schritt", l: "Um wie viel?", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"]], gen: true, wenn: d => ["start1", "start2", "gleich"].includes(d.aufbau) },
    { t: "zahl", k: "ziel", l: "Zielzahl", min: 2, max: 10000, gen: true, wenn: d => d.aufbau === "ziel" },
    { t: "wahl", k: "laenge", l: "Länge", o: [["4", "4 Zahlen"], ["5", "5 Zahlen"], ["6", "6 Zahlen"]], gen: true },
    { t: "wahl", k: "max", l: "Zielzahl bis", o: [["20", "20"], ["50", "50"], ["100", "100"], ["1000", "1 000"]], gen: true, wenn: d => d.aufbau !== "ziel" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "wuerfel" }],
  selbst: KETTE_SELBST,
  gen: ketteGen,
  warnung: d => AB.raumWarnung(d),
  render(d, c) {
    if (!d.items) ketteGen(d);
    const eigen = !!d.eigen, its = d.items.map(it => { if (!(eigen && it?.eig)) return it; const W = KETTE_SELBST.werte(d, it), n0 = +d.laenge || 5; return { k: Array.from({ length: n0 }, (_, j) => W[j] ?? null), sicht: Object.keys(it.eig).map(Number) }; });
    const n = its[0].k.length, stellen = String(Math.max(...its.flatMap(it => it.k.filter(v => v != null)), 10)).length;
    const fs = Math.min(c.size, 5.6 / PT), bw = Math.max(11, stellen * 3.3 + 5), bh = 9, gap = 2.6, kw = n * bw + (n - 1) * gap, zg = 6;
    const R = raster(its.length, c.w, kw, 10);
    let svg = "";
    its.forEach((it, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - kw) / 2, oy = p.z * (bh + zg);
      it.k.forEach((v, j) => {
        const x = ox + j * (bw + gap);
        if (j) svg += S.linie(x - gap, oy + bh / 2, x, oy + bh / 2, { d: .35 });
        svg += selbstFeld(eigen, i, String(j), x, oy, bw, bh, v, it.sicht.includes(j), c, fs, { fill: j < 2 ? KELLER : "#fff", dick: j === n - 1 });
      });
    });
    const h = R.zeilen * (bh + zg) - zg, l = loesListe(d.loesungen || [], c, h, "Weitere Lösungen: ");
    return { h: h + l.h, svg: svg + l.svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (bh + zg) - zg) };
  },
});

/* =====================================================================
   Zahlengitter (3×3)
   ===================================================================== */
const GITTER_ANW = { rechnen: "Rechne die Zahlengitter aus.", luecken: "Finde die fehlenden Zahlen.", start: "Rechne die Zahlengitter aus.", rechts: "Rechne die Zahlengitter aus.", unten: "Rechne die Zahlengitter aus.", beide: "Rechne die Zahlengitter aus.", tausch: "Rechne die Zahlengitter aus.", ziel: "Finde verschiedene Zahlengitter mit dieser Zielzahl." };
const GITTER_FRAGE = { rechnen: "Was fällt dir auf?", luecken: "Wie hast du die fehlenden Zahlen gefunden?", start: "Was passiert mit der Zielzahl, wenn die Startzahl größer wird? Begründe.", rechts: "Was passiert mit der Zielzahl, wenn die Pluszahl nach rechts größer wird? Begründe.", unten: "Was passiert mit der Zielzahl, wenn die Pluszahl nach unten größer wird? Begründe.", beide: "Was passiert mit der Zielzahl, wenn beide Pluszahlen größer werden? Begründe.", tausch: "Was passiert, wenn man die Pluszahlen tauscht? Begründe.", ziel: "Hast du alle Gitter gefunden? Wie bist du vorgegangen?" };
// Knoten: 0–8 Felder (Zeile·3+Spalte), 9 = Pluszahl rechts, 10 = Pluszahl unten
const G_BEZ = (() => { const b = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) b.push([i * 3 + j, 9, i * 3 + j + 1]); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) b.push([i * 3 + j, 10, (i + 1) * 3 + j]); return b; })();
const gitter = (s, r, u) => [...Array.from({ length: 9 }, (_, k) => s + (k % 3) * r + Math.floor(k / 3) * u), r, u];
function gitterGen(d) {
  const max = +d.max || 100, auf = d.aufbau || "rechnen", sch = +d.schritt || 1, anz = d.n || 4;
  standards(d, GITTER_ANW, GITTER_FRAGE, auf);
  const pz = () => z(0, Math.max(1, Math.floor(max / 5)));
  const neu = () => { for (let t = 0; t < 400; t++) { const s = d.start0 ? 0 : z(0, Math.floor(max / 3)), r = pz(), u = pz(); const zz = s + 2 * r + 2 * u; if (zz <= max && zz >= max * .3) return [s, r, u]; } return [0, 1, 2]; };
  d.loesungen = null; d.passt = null;
  if (auf === "ziel") {
    let ziel = Math.max(2, +d.ziel || 20); if (ziel % 2) ziel++;
    d.ziel = ziel;
    const alle = []; for (let r = 0; r <= ziel / 2; r++) alle.push([r, ziel / 2 - r]);
    const reihe = mischen(alle);
    d.items = Array.from({ length: anz }, (_, i) => ({ g: reihe[i] ? gitter(0, ...reihe[i]) : [0, ...Array(7).fill(null), ziel, null, null], sicht: [0, 8] }));
    d.loesungen = reihe.slice(anz).sort((a, b) => a[0] - b[0]).map(([r, u]) => `+${r}/+${u}`);
    return;
  }
  if (["start", "rechts", "unten", "beide", "tausch"].includes(auf)) {
    let [s, r, u] = neu();
    const plus = auf === "start" ? 1 : auf === "beide" ? 4 : 2;
    const [k, st] = auf === "tausch" ? [anz, sch] : AB.imRaum(anz, sch, (k, q) => (k - 1) * q * plus <= max);
    d.passt = k < anz || st < sch ? [k, st] : null;
    for (let t = 0; t < 2000 && s + 2 * r + 2 * u + (k - 1) * st * plus > max; t++) { s = Math.max(0, s - 1); r = Math.max(0, r - 1); u = Math.max(0, u - 1); }
    if (auf === "tausch") {
      // Paare: das zweite Gitter hat die getauschten Pluszahlen
      d.items = [];
      while (d.items.length < Math.max(2, anz + anz % 2)) { let [s0, r0, u0] = neu(); if (r0 === u0) { u0 = r0 ? r0 - 1 : 1; s0 = Math.max(0, Math.min(s0, max - 2 * r0 - 2 * u0)); } d.items.push({ g: gitter(s0, r0, u0), sicht: [0, 9, 10] }, { g: gitter(s0, u0, r0), sicht: [0, 9, 10] }); }
      return;
    }
    d.items = Array.from({ length: k }, (_, i) => ({ g: gitter(s + (auf === "start" ? i * st : 0), r + (auf === "rechts" || auf === "beide" ? i * st : 0), u + (auf === "unten" || auf === "beide" ? i * st : 0)), sicht: [0, 9, 10] }));
    return;
  }
  d.items = Array.from({ length: anz }, () => {
    const g = gitter(...neu());
    return { g, sicht: auf === "luecken" ? luecken(11, G_BEZ, d.vorgabe || 3) : [0, 9, 10] };
  });
}
/* Selbst eintragen: Unbekannte sind Startzahl s und die Pluszahlen r (rechts) und u (unten) */
const GITTER_SELBST = AB.linSelbst({
  wort: ["Gitter", "Gitter"], aus: ["aufbau", "vorgabe", "schritt", "ziel", "start0"], lo: 0,
  sig: () => "g", vars: () => 3,
  zellen: () => { const Z = {}; for (let k = 0; k < 9; k++) Z[k] = [1, k % 3, Math.floor(k / 3)]; Z[9] = [0, 1, 0]; Z[10] = [0, 0, 1]; return Z; },
  felder: () => ["0", "9", "10", "1", "2", "3", "4", "5", "6", "7", "8"],
  hi: d => Math.max(2, Math.floor((+d.max || 100) / 5)),
});
baustein("zahlengitter", {
  name: "Zahlengitter", kat: "mathe", such: "zahlengitter startzahl pluszahl zielzahl mittelzahl pikas substanziell",
  ic: "M5 5h3v3H5zM10.5 5h3v3h-3zM16 5h3v3h-3zM5 10.5h3v3H5zM10.5 10.5h3v3h-3zM16 10.5h3v3h-3zM5 16h3v3H5zM10.5 16h3v3h-3zM16 16h3v3h-3z",
  neu: () => ({ anw: GITTER_ANW.rechnen, aufbau: "rechnen", max: "100", n: 4, schritt: "1", ziel: 20, vorgabe: 3, start0: false, frage: false, fz: 2 }),
  anw: GITTER_ANW.rechnen,
  f: [{ t: "selbst" }, { t: "katwahl", k: "aufbau", l: "Aufbau", o: [["Rechnen", [["rechnen", "Start- und Pluszahlen gegeben"], ["luecken", "Lücken finden"]]], ["Entdecken", [["start", "Startzahl wächst"], ["rechts", "Pluszahl nach rechts wächst"], ["unten", "Pluszahl nach unten wächst"], ["beide", "Beide Pluszahlen wachsen"], ["tausch", "Pluszahlen tauschen"]]], ["Forschen", [["ziel", "Zielzahl treffen (Startzahl 0)"]]]], gen: true },
    { t: "zahl", k: "vorgabe", l: "Vorgegebene Zahlen", min: 3, max: 6, gen: true, wenn: d => d.aufbau === "luecken" },
    { t: "wahl", k: "schritt", l: "Um wie viel?", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"]], gen: true, wenn: d => ["start", "rechts", "unten", "beide"].includes(d.aufbau) },
    { t: "zahl", k: "ziel", l: "Zielzahl (gerade)", min: 2, max: 10000, step: 2, gen: true, wenn: d => d.aufbau === "ziel" },
    { t: "wahl", k: "max", l: "Zielzahl bis", o: [["20", "20"], ["50", "50"], ["100", "100"], ["1000", "1 000"]], gen: true, wenn: d => d.aufbau !== "ziel" },
    { t: "an", k: "start0", l: "Startzahl 0", gen: true, wenn: d => d.aufbau !== "ziel" && d.aufbau !== "start" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "wuerfel" }],
  selbst: GITTER_SELBST,
  warnung: d => AB.raumWarnung(d),
  gen: gitterGen,
  render(d, c) {
    if (!d.items) gitterGen(d);
    const eigen = !!d.eigen, its = d.items.map(it => { if (!(eigen && it?.eig)) return it; const W = GITTER_SELBST.werte(d, it); return { g: Array.from({ length: 11 }, (_, k) => W[k] ?? null), sicht: Object.keys(it.eig).map(Number) }; });
    const stellen = String(Math.max(...its.flatMap(it => it.g.filter(v => v != null)), 10)).length;
    const fs = Math.min(c.size, 5.6 / PT), bw = Math.max(11, stellen * 3.3 + 5), bh = 9, gx = 5, gy = 4.5;
    const pw = Math.max(9, stellen * 3 + 6), ph = 7, rand = pw + 4, oben = ph + 4;           // Pluszahl-Kästchen und Platz dafür
    const gw = 3 * bw + 2 * gx, gh = 3 * bh + 2 * gy, iw = rand + gw, ih = oben + gh, gap = 9;
    const R = raster(its.length, c.w, iw, gap);
    let svg = "";
    const pfeil = (x1, y1, x2, y2) => { const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1); return S.linie(x1, y1, x2, y2, { d: .35 }) + S.pfad(`M${r2(x2 - dx * 1.6 - dy * 1.1)} ${r2(y2 - dy * 1.6 - dx * 1.1)}L${r2(x2)} ${r2(y2)}L${r2(x2 - dx * 1.6 + dy * 1.1)} ${r2(y2 - dy * 1.6 + dx * 1.1)}`, { d: .35 }); };
    its.forEach((it, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - iw) / 2 + rand, oy = p.z * (ih + gap) + oben;
      // Pluszahl nach rechts (oben) und nach unten (links)
      svg += pfeil(ox + bw / 2, oy - ph / 2 - 1.5, ox + gw - bw / 2, oy - ph / 2 - 1.5);
      const plusTxt = (x, y, v, zeigen, key) => {
        let r = S.rect(x, y, pw, ph, { d: .35, fill: "#fff", rx: 1.2 }) + txt(x + 2.1, y + ph / 2 + fs * .8 * PT * .35, "+", { fam: c.fam, size: fs * .8 });
        const zx = x + pw / 2 + 1.2, zy = y + ph / 2 + fs * .8 * PT * .35;
        if (eigen) AB.txMeta({ z: [i, key] });
        if (v != null && (zeigen || c.loes)) r += txt(zx, zy, zahl(v), { fam: c.fam, size: fs * .8, anchor: "mitte", farbe: zeigen ? FARBE.tinte : L });
        else if (eigen) { AB.txMeta({ z: [i, key], leer: true }); r += txt(zx, zy, "0", { fam: c.fam, size: fs * .8, anchor: "mitte", farbe: "transparent" }); }
        if (eigen) AB.txMeta(null);
        return r;
      };
      svg += plusTxt(ox + gw / 2 - pw / 2, oy - ph - 1.5, it.g[9], it.sicht.includes(9), "9");
      svg += pfeil(ox - rand + pw / 2, oy + bh / 2, ox - rand + pw / 2, oy + gh - bh / 2);
      svg += plusTxt(ox - rand, oy + gh / 2 - ph / 2, it.g[10], it.sicht.includes(10), "10");
      for (let k = 0; k < 9; k++) {
        const zi = Math.floor(k / 3), sp = k % 3, x = ox + sp * (bw + gx), y = oy + zi * (bh + gy);
        if (sp < 2) svg += S.linie(x + bw, y + bh / 2, x + bw + gx, y + bh / 2, { d: .35 });
        if (zi < 2) svg += S.linie(x + bw / 2, y + bh, x + bw / 2, y + bh + gy, { d: .35 });
        svg += selbstFeld(eigen, i, String(k), x, y, bw, bh, it.g[k], it.sicht.includes(k), c, fs, { fill: k === 0 ? KELLER : "#fff", dick: k === 8 });
      }
    });
    const h = R.zeilen * (ih + gap) - gap, l = loesListe(d.loesungen || [], c, h, "Weitere Pluszahlen (rechts/unten): ");
    return { h: h + l.h, svg: svg + l.svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (ih + gap) - gap) };
  },
});

/* =====================================================================
   Mal-Plus-Haus
   ===================================================================== */
const HAUS_R = "Rechne die Mal-Plus-Häuser aus.";
const HAUS_ANW = { rechnen: HAUS_R, luecken: "Finde die fehlenden Zahlen.", links: HAUS_R, rechts: HAUS_R, aussen: HAUS_R, gegen: HAUS_R, mitte: HAUS_R, doppelt: HAUS_R, tausch: HAUS_R, gleichemitte: HAUS_R,
  ziel: "Finde verschiedene Mal-Plus-Häuser mit dieser Dachzahl.", mittedach: "Finde die Kellerzahlen. Die Mittelzahl und die Dachzahl sind gegeben.", zehner: "Finde Mal-Plus-Häuser, deren Dachzahl eine Zehnerzahl ist." };
const HAUS_FRAGE = { rechnen: "Was fällt dir auf?", luecken: "Wie hast du die fehlenden Zahlen gefunden?",
  links: "Was passiert mit der Dachzahl, wenn die linke Kellerzahl größer wird? Begründe.", rechts: "Was passiert mit der Dachzahl, wenn die rechte Kellerzahl größer wird? Begründe.",
  aussen: "Was passiert mit der Dachzahl, wenn beide äußeren Kellerzahlen größer werden? Begründe.", gegen: "Die linke Kellerzahl wird größer, die rechte kleiner. Was passiert mit der Dachzahl? Begründe.",
  mitte: "Was passiert mit der Dachzahl, wenn die mittlere Kellerzahl größer wird? Begründe.", doppelt: "Die Mittelzahl wird verdoppelt. Was passiert mit der Dachzahl? Begründe.",
  tausch: "Was passiert, wenn man die äußeren Kellerzahlen tauscht? Begründe.", gleichemitte: "Alle Häuser haben dieselbe Mittelzahl. Was fällt dir bei den Dachzahlen auf? Begründe.",
  ziel: "Hast du alle Häuser gefunden? Wie bist du vorgegangen?", mittedach: "Gibt es mehrere Lösungen? Wie findest du sie?", zehner: "Wann ist die Dachzahl eine Zehnerzahl? Beschreibe deinen Trick." };
// Knoten: 0–2 Keller (a, b, c), 3–4 Wohnung (a·b, b·c), 5 Dach (a·b + b·c)
const H_BEZ = [[0, 1, 3], [1, 2, 4], [3, 4, 5]];
const haus = (a, b, cc) => [a, b, cc, a * b, b * cc, a * b + b * cc];
function malPlusGen(d) {
  const k = +d.keller || 9, auf = d.aufbau || "rechnen", anz = d.n || 4;
  standards(d, HAUS_ANW, HAUS_FRAGE, auf);
  const kz = (lo = 1, hi = k) => z(lo, hi);
  d.loesungen = null;
  if (auf === "ziel") {
    const dach = Math.max(2, +d.ziel || 24), alle = [];
    for (let b = 1; b <= k; b++) if (dach % b === 0) { const s = dach / b; for (let a = 1; a <= k; a++) { const cc = s - a; if (cc >= a && cc >= 1 && cc <= k) alle.push([a, b, cc]); } }
    // in die Häuser: erst verschiedene, dann gespiegelte; übrige als Liste
    const gem = mischen(alle), reihe = [...gem, ...gem.filter(([a, , cc]) => a !== cc).map(([a, b, cc]) => [cc, b, a])];
    d.items = Array.from({ length: anz }, (_, i) => ({ h: reihe[i] ? haus(...reihe[i]) : [null, null, null, null, null, dach], sicht: [5] }));
    d.loesungen = gem.slice(anz).sort((x, y) => x[1] - y[1] || x[0] - y[0]).map(([a, b, cc]) => `(${a}, ${b}, ${cc})`);
    return;
  }
  if (["links", "rechts", "aussen", "gegen", "mitte", "doppelt", "tausch", "gleichemitte"].includes(auf)) {
    // Schrittweite und Anzahl so begrenzen, dass alle Kellerzahlen im gewählten Bereich bleiben
    const n2 = Math.min(anz, k), sch = Math.max(1, Math.min(+d.schritt || 1, Math.floor((k - 1) / Math.max(1, n2 - 1)))), platz = (n2 - 1) * sch;
    if (auf === "tausch") { const paare = []; while (paare.length < Math.max(2, anz)) { const x = kz(1, k); let y = kz(1, k); if (x === y) y = x % k + 1; const m = kz(2, k); paare.push(haus(x, m, y), haus(y, m, x)); } d.items = paare.slice(0, Math.max(2, anz + anz % 2)).map(h => ({ h, sicht: [0, 1, 2] })); return; }
    if (auf === "gleichemitte") { const m = kz(2, k), ges = new Set(); d.items = []; for (let t = 0; d.items.length < anz && t < 200; t++) { const a = kz(1, k), c2 = kz(1, k); if (ges.has(a + c2)) continue; ges.add(a + c2); d.items.push({ h: haus(a, m, c2), sicht: [0, 1, 2] }); } return; }
    if (auf === "doppelt") { const a = kz(1, k), c2 = kz(1, k); d.items = Array.from({ length: Math.min(anz, 4) }, (_, i) => ({ h: haus(a, 2 ** i, c2), sicht: [0, 1, 2] })); return; }
    // Startwerte so, dass alle Zahlen im gewählten Bereich bleiben
    const a = kz(1, Math.max(1, k - platz)), b = kz(2, Math.max(2, Math.min(k, 9) - (auf === "mitte" ? platz : 0))), cc = auf === "gegen" ? kz(Math.min(k, 1 + platz), k) : kz(1, Math.max(1, k - platz));
    d.items = Array.from({ length: n2 }, (_, i) => {
      const da = ["links", "aussen", "gegen"].includes(auf) ? i * sch : 0, dc = auf === "rechts" || auf === "aussen" ? i * sch : auf === "gegen" ? -i * sch : 0, db = auf === "mitte" ? i * sch : 0;
      return { h: haus(a + da, b + db, Math.max(1, cc + dc)), sicht: [0, 1, 2] };
    });
    return;
  }
  if (auf === "mittedach") {
    d.items = Array.from({ length: anz }, () => { const b = kz(2, k), a = kz(1, k), c2 = kz(1, k); return { h: haus(a, b, c2), sicht: [1, 5] }; });
    return;
  }
  if (auf === "zehner") {
    // eine Lösung je Haus mit Dachzahl als Zehnerzahl (b·(a+c) durch 10 teilbar)
    d.items = []; const ges = new Set();
    for (let t = 0; d.items.length < anz && t < 500; t++) { const a = kz(1, k), b = kz(1, k), c2 = kz(1, k); const h = haus(a, b, c2); if (h[5] % 10 || ges.has(h.join())) continue; ges.add(h.join()); d.items.push({ h, sicht: [] }); }
    return;
  }
  d.items = Array.from({ length: anz }, () => {
    const h = haus(kz(), kz(), kz());
    return { h, sicht: auf === "luecken" ? luecken(6, H_BEZ, 3) : [0, 1, 2] };
  });
}
const hausRegeln = [
  w => w[0] != null && w[1] != null ? [[3, w[0] * w[1]]] : w[3] != null && w[0] > 0 && w[3] % w[0] === 0 ? [[1, w[3] / w[0]]] : w[3] != null && w[1] > 0 && w[3] % w[1] === 0 ? [[0, w[3] / w[1]]] : null,
  w => w[1] != null && w[2] != null ? [[4, w[1] * w[2]]] : w[4] != null && w[2] > 0 && w[4] % w[2] === 0 ? [[1, w[4] / w[2]]] : w[4] != null && w[1] > 0 && w[4] % w[1] === 0 ? [[2, w[4] / w[1]]] : null,
  w => w[3] != null && w[4] != null ? [[5, w[3] + w[4]]] : w[5] != null && w[3] != null ? [[4, w[5] - w[3]]] : w[5] != null && w[4] != null ? [[3, w[5] - w[4]]] : null,
];
/* Selbst eintragen: Felder 0–2 Keller, 3–4 Wohnungen, 5 Dach; der Rest folgt aus den Regeln, freie Kellerzahlen werden gewürfelt */
const MPH_SELBST = {
  wort: ["Haus", "Häuser"], aus: ["aufbau", "schritt", "ziel"], min: 1,
  leer: () => ({ h: [null, null, null, null, null, null], sicht: [], eig: {} }),
  passt: () => true, felder: () => ["0", "1", "2", "3", "4", "5"],
  fertig: (d, it) => !!it.zus, offen: it => { delete it.zus; },
  loesen(d, it, opt = {}) {
    if (opt.pref && it.zus) { const E = AB.propagiere(hausRegeln, { ...(it.vl || {}), ...it.eig, ...it.zus }); if (!E.konflikt && [0, 1, 2, 3, 4, 5].every(k => E.werte[k] != null)) return true; }
    const k = +d.keller || 9, gross = Math.max(k, ...Object.values(it.eig), ...Object.values(it.vl || {}));
    const e = { ...(it.vl || {}), ...it.eig }, ex = AB.ergaenzeZufall(hausRegeln, e, [0, 1, 2], 1, k, [0, 1, 2, 3, 4, 5]) || AB.ergaenzeZufall(hausRegeln, e, [0, 1, 2], 1, gross, [0, 1, 2, 3, 4, 5]);
    if (ex) { it.zus = ex; return true; } delete it.zus; return false;
  },
  pruefe: (d, it, eig) => AB.propagiere(hausRegeln, eig).konflikt != null ? "widerspruch" : "",
  alle(d, it) { const e = { ...(it.vl || {}), ...it.eig }, C = Math.min(100, Math.max(+d.keller || 9, ...Object.values(e).map(Number)) + 1); return AB.propAlle(hausRegeln, e, [0, 1, 2], 1, C, [0, 1, 2, 3, 4, 5], w => [0, 1, 2, 3, 4, 5].every(k => w[k] >= 1)); },
  setze(it, x) { it.zus = x; },
};
baustein("malplushaus", {
  name: "Mal-Plus-Haus", kat: "mathe", such: "mal plus haus malplushaus keller wohnung dach einmaleins pikas substanziell",
  ic: "M12 3l8 6H4zM4 9h16v5H4zM12 9v5M4 14h16v6H4zM9.3 14v6M14.7 14v6",
  neu: () => ({ anw: HAUS_ANW.rechnen, aufbau: "rechnen", keller: "9", n: 4, ziel: 24, frage: false, fz: 2 }),
  anw: HAUS_ANW.rechnen,
  f: [{ t: "selbst" }, { t: "katwahl", k: "aufbau", l: "Aufbau", o: [["Rechnen", [["rechnen", "Keller gegeben"], ["luecken", "Lücken finden"]]], ["Entdecken", [["links", "Linke Kellerzahl wächst"], ["rechts", "Rechte Kellerzahl wächst"], ["aussen", "Beide äußeren Kellerzahlen wachsen"], ["gegen", "Links wächst, rechts schrumpft"], ["mitte", "Mittlere Kellerzahl wächst"], ["doppelt", "Mittlere Kellerzahl verdoppelt sich"], ["tausch", "Äußere Kellerzahlen tauschen"], ["gleichemitte", "Gleiche Mittelzahl"]]], ["Forschen", [["ziel", "Dachzahl treffen"], ["mittedach", "Mittel- und Dachzahl gegeben"], ["zehner", "Dachzahl ist eine Zehnerzahl"]]]], gen: true },
    { t: "wahl", k: "schritt", l: "Um wie viel?", o: [["1", "1"], ["2", "2"], ["3", "3"]], std: "1", gen: true, wenn: d => ["links", "rechts", "aussen", "gegen", "mitte"].includes(d.aufbau) },
    { t: "zahl", k: "ziel", l: "Dachzahl", min: 2, max: 1000, gen: true, wenn: d => d.aufbau === "ziel" },
    { t: "wahl", k: "keller", l: "Kellerzahlen bis", o: [["5", "5"], ["9", "9"], ["10", "10"], ["20", "20"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true },
    { t: "wuerfel" }],
  selbst: MPH_SELBST,
  gen: malPlusGen,
  /* Zahl im Haus ändern: die übrigen Zahlen rechnen sich mit; bei Entdeckermustern bleibt es gesperrt */
  zahlSperre: d => !["rechnen", "luecken", "mittedach"].includes(d.aufbau || "rechnen"),
  zahlEdit(d, [i, k], v) {
    const it = d.items?.[i];
    if (it?.eig) { const neu = { ...it.eig, [k]: v }; if (!Number.isInteger(v) || v < 1 || AB.propagiere(hausRegeln, { ...neu, ...(it.zus || {}) }).konflikt) return false; it.eig = neu; return true; }
    if (!it || !Number.isFinite(v) || v < 1 || it.h.some(x => x == null)) return false;
    let [a, b, cc] = it.h; const ok = (x, m = 1) => Number.isInteger(x) && x >= m;
    if (k === 0) a = v; else if (k === 1) b = v; else if (k === 2) cc = v;
    else if (k === 3) { if (ok(v / a)) b = v / a; else if (ok(v / b)) a = v / b; else return false; }
    else if (k === 4) { if (ok(v / cc)) b = v / cc; else if (ok(v / b)) cc = v / b; else return false; }
    else { if (ok(v / b - a)) cc = v / b - a; else if (ok(v / b - cc)) a = v / b - cc; else return false; }
    it.h = haus(a, b, cc); return true;
  },
  render(d, c) {
    if (!d.items) malPlusGen(d);
    const stellen = String(Math.max(...d.items.flatMap(it => it.h.filter(v => v != null)), 10)).length;
    const fs = Math.min(c.size, 5.6 / PT), kw = Math.max(10, stellen * 3 + 4), bh = 9, hw = 3 * kw, dachH = 18, gap = 9;
    const ih = dachH + 2 * bh, R = raster(d.items.length, c.w, hw + 4, gap);
    let svg = "";
    d.items.forEach((it, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - hw) / 2, oy = p.z * (ih + gap);
      const E = it.eig ? AB.propagiere(hausRegeln, { ...(it.vl || {}), ...it.eig, ...(it.zus || {}) }) : null, hv = E ? [0, 1, 2, 3, 4, 5].map(k => E.werte[k] ?? null) : it.h;
      const [a, b, cc, w1, w2, dach] = hv, s = k => E ? it.eig[k] != null : it.sicht.includes(k);
      svg += S.pfad(`M${r2(ox - 2)} ${r2(oy + dachH)}L${r2(ox + hw / 2)} ${r2(oy + .5)}L${r2(ox + hw + 2)} ${r2(oy + dachH)}Z`, { d: .45, fill: "#fff" });
      const dw = Math.max(kw, stellen * 3 + 5);
      /* Zelle zeichnen; im Eintrage-Modus zusätzlich unsichtbarer Platzhalter zum Anklicken */
      const zelle = (k, x, y, wz, hz, v, o) => {
        AB.txMeta({ z: [i, k] }); let r_ = feld(x, y, wz, hz, v, s(k), c.loes, fs, c.fam, o);
        if (E && !s(k) && !(c.loes && v != null)) { AB.txMeta({ z: [i, k], leer: true }); r_ += txt(x + wz / 2, y + hz / 2 + fs * PT * .35, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
        AB.txMeta(null); return r_;
      };
      svg += zelle(5, ox + hw / 2 - dw / 2, oy + dachH - bh - .6, dw, bh - .4, dach);
      svg += zelle(3, ox, oy + dachH, hw / 2, bh, w1) + zelle(4, ox + hw / 2, oy + dachH, hw / 2, bh, w2);
      [a, b, cc].forEach((v, k) => { svg += zelle(k, ox + k * kw, oy + dachH + bh, kw, bh, v, { fill: KELLER }); });
      if (i === 0 && d.erkl === "element" && AB.erklEl) svg += AB.erklEl("malplushaus", { ox, oy, kw, hw, bh, dachH, fam: c.fam });
    });
    const h = R.zeilen * (ih + gap) - gap, l = loesListe(d.loesungen || [], c, h, "Weitere Kellerzahlen (auch gespiegelt): ");
    return { h: h + l.h, svg: svg + l.svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (ih + gap) - gap) };
  },
});

/* Forscherfrage und Schwierigkeitsstufen wie bei den anderen Mathe-Bausteinen */
for (const typ of ["zahlenkette", "zahlengitter", "malplushaus"]) {
  const def = AB.B[typ], orig = def.render;
  const w = def.f.findIndex(f => f.t === "wuerfel"); def.f.splice(w < 0 ? def.f.length : w, 0, ...AB.FRAGE_FELDER());
  def.render = function (d, c) { const r = orig.call(this, d, c), f = AB.forscher(d, c, r.h); return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...(r.br || []), r.h, ...f.br] } : r; };
}
Object.assign(AB.B.zahlenkette, { stufen: { leicht: { laenge: "4", max: "20", aufbau: "rechnen" }, mittel: { laenge: "5", max: "100", aufbau: "rechnen" }, knifflig: { laenge: "5", max: "100", aufbau: "luecken" } } });
Object.assign(AB.B.zahlengitter, { stufen: { leicht: { max: "20", aufbau: "rechnen", start0: true }, mittel: { max: "100", aufbau: "rechnen" }, knifflig: { max: "100", aufbau: "luecken", vorgabe: 3 } } });
Object.assign(AB.B.malplushaus, { stufen: { leicht: { keller: "5", aufbau: "rechnen" }, mittel: { keller: "9", aufbau: "rechnen" }, knifflig: { keller: "9", aufbau: "luecken" } } });
void mischen;
})();
