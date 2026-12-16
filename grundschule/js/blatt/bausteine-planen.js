/* Arbeitsblatt – Lernen planen und Leistung (plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 6; Bedienung: plan/WOCHENPLAN_PLAN.md):
   Wochenplan (Pflicht- und Wahlaufgaben), Laufzettel für Stationen, Stationskarten (einzeln oder alle vom Laufzettel),
   Punkte je Aufgabe und Auswertung mit Notenschlüssel (zählt die Punkte des Blatts zusammen).
   Zellen sind direkt auf dem Blatt beschreibbar; in der Seitenleiste bearbeitet der Zeilen-Editor (Feldtyp „zeilen“) dieselben Daten. */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, smiley, stern } = AB;
const FEIN = "#9aa5b1";
const T = (text, o, c) => AB.satzSprache ? AB.satzSprache(text, o, c) : satz(text, o);
const TAGE = ["Mo", "Di", "Mi", "Do", "Fr"];
/* feste Texte für die Übersetzungsprüfung (tools/sprachen_pruefen.py) */
const FEST = ["Fach", "Aufgabe", "Material", "erledigt", "geprüft", "Station", "Pflichtaufgabe", "Wahlaufgabe", "Woche", "Unterschrift der Eltern", "Punkte", "Note", "Erreichte Punkte", "Tag", ...TAGE];
AB.festeTexte = [...(AB.festeTexte || []), ...FEST];

/* Zeilen „A | B | C“ – gespeichert bleibt Text (alte Blätter, Word-Export, Übersetzung).
   In einer Zelle: Zeilenumbruch als \n, ein | im Text wird zu / (sonst verrutschen die Spalten). */
const zeilenVon = (text, n) => String(text || "").split("\n").map(z => z.trim()).filter(Boolean).map(z => {
  const t = z.split("|").map(s => s.trim().replace(/\\n/g, "\n")); while (t.length < n) t.push(""); return t;
});
/* leere Zellen am Zeilenende fallen weg (mindestens zwei Zellen, damit eine leere Zeile erhalten bleibt) */
const zeilenText = rows => rows.map(r => { const t = Array.from(r, v => String(v ?? "").replace(/\|/g, "/").replace(/\r?\n/g, "\\n").trim()); while (t.length > 2 && !t[t.length - 1]) t.pop(); return t.join(" | "); }).join("\n");
AB.pipeZeilen = zeilenVon; AB.pipeText = zeilenText;
/* feste Kennung je Zeile (Platz 30, wird nirgends gedruckt): Zettel im Planer bleiben an der Aufgabe, auch nach dem Umsortieren */
const ID = 30; AB.PLAN_ID = ID;
AB.planIds = b => {
  const r = zeilenVon(b.zeilen, 6); let neu = false;
  r.forEach(t => { if (!t[ID]) { t[ID] = "z" + Math.random().toString(36).slice(2, 8); neu = true; } });
  if (neu) b.zeilen = zeilenText(r);
  return neu;
};
const istWahl = s => /^(w|wahl|★|\*)$/i.test(String(s || "").trim());

/* Fächer: Vorschläge für den Zeilen-Editor und zarte Pastelltöne (abschaltbar) */
const FAECHER = ["Deutsch", "Mathematik", "Sachunterricht", "Englisch", "Kunst", "Musik", "Sport", "Werken", "Schulgarten", "Ethik", "Religion", "Lesen", "Schreiben", "Rechtschreibung"];
const MATERIAL = ["Buch", "Arbeitsheft", "Heft", "Arbeitsblatt", "Sachbuch", "Wörterbuch", "Kartei", "Lineal", "Lernspiel", "Tablet", "Computer"];
const TOENE = [[/^(deu|les|schr|recht|gramm|aufs)/, "#f7ddd7"], [/^(mat|rech)/, "#d9e7f8"], [/^(sach|su$|natur|schulg|garten)/, "#dcefe0"], [/^eng/, "#e6dff5"],
  [/^(kun|werk|gest|tex)/, "#f9e4d1"], [/^mus/, "#f6edc8"], [/^(spo|beweg)/, "#d6eeec"], [/^(rel|eth|phil)/, "#ece4da"]];
const REST = ["#f1e0ea", "#e0eaf1", "#e6efdc", "#f1e9dc"];
const fachTon = f => {
  const s = String(f || "").trim().toLowerCase(); if (!s) return null;
  for (const [re, c] of TOENE) if (re.test(s)) return c;
  let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return REST[Math.abs(h) % REST.length];
};
AB.fachTon = fachTon;
AB.PLAN_VORSCHLAG = { fach: FAECHER, material: MATERIAL };
const SOZ_REIHE = ["", "allein", "partner", "gruppe"];
const sozWeiter = v => SOZ_REIHE[(SOZ_REIHE.indexOf(v || "") + 1) % SOZ_REIHE.length];

/* Tabelle mit Kopfzeile; Spalten: { k: Kopf, w: Breite (mm) oder 0 = Rest, art: "text" | "box" | "art" | "smiley" | "nr" | "soz",
   kopfSym: Symbol statt Kopftext, fill: (zeile) => Hintergrund der Zelle }. Liefert auch die Lage jeder Zelle (für die Klickflächen). */
function tabelle(c, spalten, zeilen, o = {}) {
  const fs = c.size, pad = 1.6, minH = o.minH || 9;
  const fest = spalten.reduce((a, s) => a + (s.w || 0), 0), rest = spalten.filter(s => !s.w).length;
  const ws = spalten.map(s => s.w || Math.max(14, (c.w - fest) / Math.max(1, rest)));
  const xs = ws.reduce((a, v) => (a.push(a[a.length - 1] + v), a), [0]);
  let svg = "", y = 0; const zellen = [];
  // Kopf
  const kopf = spalten.map((s, i) => s.k ? T(s.k, { fam: c.fam, size: fs * .82, w: ws[i] - 2 * pad, x0: 0, y0: 0, farbe: FARBE.tinte, align: s.art && s.art !== "text" ? "mitte" : "links" }, c) : null);
  const kh = Math.max(7, ...kopf.map(k => k ? k.h + 2 * pad : 0));
  svg += S.rect(0, 0, c.w, kh, { fill: FARBE.flaeche, farbe: "none" });
  kopf.forEach((k, i) => { if (k) svg += S.g(xs[i] + pad, (kh - k.h) / 2, k.svg); });
  spalten.forEach((s, i) => { if (s.kopfSym) { const g = Math.min(4.6, kh - 2.2, ws[i] - 2); svg += AB.symbol(s.kopfSym, xs[i] + (ws[i] - g) / 2, (kh - g) / 2, g, FARBE.linie); } });
  if (o.smileyKopf) spalten.forEach((s, i) => { if (s.art === "smiley") svg += smiley(xs[i] + ws[i] / 2, kh / 2, Math.min(3, kh / 2 - .8), s.smiley, FARBE.linie); });
  y = kh;
  const linien = [0, kh];
  zeilen.forEach((z, zi) => {
    const teile = spalten.map((s, i) => s.art === "text" || !s.art ? satz(String(z[i] ?? ""), { fam: c.fam, size: fs, w: ws[i] - 2 * pad, x0: 0, y0: 0, align: s.mitte ? "mitte" : undefined }) : null);
    const h = Math.max(minH, ...teile.map(t => t ? t.h + 2 * pad : 0));
    spalten.forEach((s, i) => { const f = s.fill?.(z, zi); if (f) svg += S.rect(xs[i], y, ws[i], h, { fill: f, farbe: "none" }); });
    spalten.forEach((s, i) => {
      const cx = xs[i] + ws[i] / 2, cy = y + h / 2;
      zellen.push({ zi, i, x: xs[i], y, w: ws[i], h });
      if (teile[i]) svg += S.g(xs[i] + pad, s.mitte ? y + (h - teile[i].h) / 2 : y + pad, teile[i].svg);
      else if (s.art === "box") svg += S.rect(cx - 2.5, cy - 2.5, 5, 5, { farbe: FARBE.linie, d: .35, rx: .6 });
      else if (s.art === "art") svg += z[i] === "-" ? "" : istWahl(z[i]) ? stern(cx, cy, 2.4, "none", FARBE.linie) : S.kreis(cx, cy, 1.6, { fill: FARBE.linie, farbe: FARBE.linie });
      else if (s.art === "smiley") svg += smiley(cx, cy, Math.min(2.8, h / 2 - 1), s.smiley, FEIN);
      else if (s.art === "soz" && AB.SYM[z[i]]) { const g = Math.min(5.6, h - 2.4, ws[i] - 2); svg += AB.symbol(z[i], cx - g / 2, cy - g / 2, g, FARBE.linie); }
      else if (s.art === "nr") { svg += S.kreis(cx, cy, 3.2, { farbe: FARBE.linie, d: .35 }); svg += txt(cx, cy + fs * PT * .33, String(z[i] ?? zi + 1), { fam: c.fam, size: fs * .9, anchor: "mitte", b: true }); }
    });
    y += h; linien.push(y);
  });
  svg += linien.map(l => S.linie(0, l, c.w, l, { d: l === 0 || l === y ? .4 : .25 })).join("");
  svg += xs.map(x0 => S.linie(x0, 0, x0, y, { d: x0 === 0 || x0 >= c.w - .01 ? .4 : .25 })).join("");
  return { svg, h: y, br: linien.slice(2, -1), zellen };
}
/* Klickflächen für die Zellen einer Tabelle: Text direkt schreiben (Tab weiter, Enter nach unten), Symbole per Klick umschalten */
function tabZonen(tab, sp, y0, c, o) {
  const zonen = [];
  tab.zellen.forEach(({ zi, i, x, y, w, h }) => {
    const s = sp[i]; if (s.feld == null) return;
    const ry = y + y0;
    if (s.art === "art") zonen.push({ t: "klick", x, y: ry, w, h, klick: b => o.setze(b, zi, s.feld, v => istWahl(v) ? "P" : "W") });
    else if (s.art === "soz") zonen.push({ t: "klick", x, y: ry, w, h, klick: b => o.setze(b, zi, s.feld, sozWeiter) });
    else if (s.wahl) zonen.push({ t: "klick", x, y: ry, w, h, klick: b => o.setze(b, zi, s.feld, wahlWeiter(s.wahl)) });
    else if (!s.art || s.art === "text") zonen.push({ t: "text", k: o.k, plain: true, einzeilig: !s.mehrzeilig, tab: true, x: x + .3, y: ry + .3, w: w - .6, h: h - .6, size: c.size, lh: 1.45,
      bg: s.fill?.(tab.zeile?.(zi) || [], zi) || undefined, zeile: zi, spalte: i, nachUnten: true,
      lies: b => o.lies(b)[zi]?.[s.feld] ?? "", schreib: (b, v) => o.setze(b, zi, s.feld, () => v), neueZeile: b => o.neueZeile(b, zi) });
  });
  return zonen;
}
/* Kopf mit Name und Woche; Fuß mit Legende und Unterschrift */
function namenZeile(c, y, mitWoche, woche) {
  const fs = c.size; let svg = txt(0, y + 5, "Name:", { fam: c.fam, size: fs });
  const nw = txtBreite("Name:", { fam: c.fam, size: fs }) + 2, ende = mitWoche ? c.w * .52 : c.w * .6;
  svg += S.linie(nw, y + 5.4, ende, y + 5.4, { farbe: FEIN, d: .3 });
  let zone = null;
  if (mitWoche) {
    const w = AB.satzSprache ? AB.satzSprache("Woche", { fam: c.fam, size: fs, w: 30, x0: 0, y0: 0 }, c) : satz("Woche", { fam: c.fam, size: fs, w: 30 });
    const x0 = ende + 5; svg += S.g(x0, y + 5 - fs * PT * .9, w.svg); const lx = x0 + txtBreite("Woche", { fam: c.fam, size: fs }) + 3;
    svg += S.linie(lx, y + 5.4, c.w, y + 5.4, { farbe: FEIN, d: .3 });
    if (wocheDruck(woche)) svg += satz(wocheDruck(woche), { fam: c.fam, size: fs, w: c.w - lx - 1, x0: lx + 1, y0: y + 5 - fs * PT * .9 }).svg;
    zone = { t: "text", k: "woche", plain: true, einzeilig: true, x: lx, y: y - .5, w: c.w - lx, h: 6.6, size: fs, lh: 1.2 };
  }
  return { svg, h: 9, zone };
}
function legende(c, y) {
  const fs = c.size * .82; let x0 = 0, svg = "";
  svg += S.kreis(x0 + 1.6, y + 2.4, 1.4, { fill: FARBE.linie, farbe: FARBE.linie }); x0 += 4.5;
  const a = T("Pflichtaufgabe", { fam: c.fam, size: fs, w: 60, x0, y0: y }, c); svg += a.svg; x0 += Math.min(60, txtBreite("Pflichtaufgabe", { fam: c.fam, size: fs })) + 8;
  svg += stern(x0 + 1.8, y + 2.4, 2.1, "none", FARBE.linie); x0 += 5;
  const b = T("Wahlaufgabe", { fam: c.fam, size: fs, w: 60, x0, y0: y }, c); svg += b.svg;
  return { svg, h: Math.max(a.h, b.h) + 1 };
}
function unterschrift(c, y) {
  const fs = c.size, t = T("Unterschrift der Eltern", { fam: c.fam, size: fs * .9, w: c.w * .45, x0: 0, y0: y + 2 }, c);
  const lx = Math.min(c.w * .45, txtBreite("Unterschrift der Eltern", { fam: c.fam, size: fs * .9 })) + 4;
  return { svg: t.svg + S.linie(lx, y + 6.5, c.w * .8, y + 6.5, { farbe: FEIN, d: .3 }), h: Math.max(10, t.h + 3) };
}
/* Breite der Abhak-Spalten: so, dass „erledigt“/„geprüft“ in einer Zeile stehen */
const BOX = c => Math.max(14, Math.min(24, Math.max(txtBreite("erledigt", { fam: c.fam, size: c.size * .82 }), txtBreite("geprüft", { fam: c.fam, size: c.size * .82 })) + 4));
/* Tagesspalten: so schmal wie möglich, aber breit genug für den Tag – auch für die Übersetzung darunter (Blatt mit Fremdsprache) */
const TAG_W = c => {
  const L = AB.blattSprache?.(c), ue = t => { const u = L && AB.uebersetze?.(t, L.code); return u ? txtBreite(u.t, { fam: c.fam, size: c.size * .82 * (L.nur ? 1 : .72) }) : 0; };
  return Math.max(7.5, Math.min(16, Math.max(...TAGE.map(t => Math.max(L?.nur ? 0 : txtBreite(t, { fam: c.fam, size: c.size * .82 }), ue(t)))) + 3.4));
};
const SMILEYS = ["gut", "mittel", "schlecht"].map(s => ({ k: "", w: 7.5, art: "smiley", smiley: s }));

/* ---------- Woche weiterschieben: „KW 51 · 14.–18.12.“ → „KW 52 · 21.–25.12.“ ---------- */
const kw = dt => { const t = new Date(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate())), n = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - n); const j = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - j) / 864e5 + 1) / 7); };
const dm = (dt, jahr) => `${dt.getDate()}.${dt.getMonth() + 1}.${jahr ? dt.getFullYear() : ""}`;
const plus = (dt, n) => { const x = new Date(dt); x.setDate(x.getDate() + n); return x; };
function wocheAb(mo) { const fr = plus(mo, 4); return `KW ${kw(mo)} · ${mo.getMonth() === fr.getMonth() ? `${mo.getDate()}.` : dm(mo)}–${dm(fr)}`; }
function wocheWeiter(text) {
  const s = String(text || "").trim(), heute = new Date();
  if (!s) { const mo = plus(heute, 1 - (heute.getDay() || 7)); return wocheAb(heute.getDay() === 6 || heute.getDay() === 0 ? plus(mo, 7) : mo); }
  const jahrZu = (m, j) => j ? (+j < 100 ? 2000 + +j : +j) : heute.getFullYear() + (m < heute.getMonth() + 1 - 6 ? 1 : m > heute.getMonth() + 1 + 6 ? -1 : 0);
  let erstes = null;
  // Zeitraum „14.–18.12.“ (erster Tag ohne Monat)
  let neu = s.replace(/(\d{1,2})\.\s*([–-])\s*(\d{1,2})\.(\d{1,2})\.(\d{2,4})?/, (_, d1, strich, d2, m, j) => {
    const bis = new Date(jahrZu(+m, j), +m - 1, +d2), von = new Date(bis.getFullYear(), +d1 > +d2 ? +m - 2 : +m - 1, +d1);
    const v = plus(von, 7), b = plus(bis, 7); erstes ||= v;
    return `${v.getMonth() === b.getMonth() ? `${v.getDate()}.` : dm(v, false)}${strich}${dm(b, !!j)}`;
  });
  if (neu === s) neu = s.replace(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})?/g, (_, d, m, j) => { const v = plus(new Date(jahrZu(+m, j), +m - 1, +d), 7); erstes ||= v; return dm(v, !!j); });
  return neu.replace(/(KW\s*)(\d{1,2})/i, (_, k, n) => k + (erstes ? kw(erstes) : +n >= 52 ? 1 : +n + 1));
}
AB.wocheWeiter = wocheWeiter;

/* ---------- Eigene Spalten (plan/WOCHENPLAN_VOLLBILD_PLAN.md) ----------
   d.spalten = [{ id, name, art: "text" | "box" | "wahl", o: "Mo, Di", i: Platz in der Zeile }]; Werte stehen im Zeilentext ab Platz 6 (Wochenplan: 7, Platz 6 = Tag) */
const nVon = (b, basis) => Math.max(basis, ...(b.spalten || []).map(s => +s.i + 1), b.tag ? 7 : 0);
const optionen = s => String(s.o || "").split(",").map(x => x.trim()).filter(Boolean);
const wahlWeiter = opts => v => { const l = ["", ...opts], i = l.indexOf(String(v || "").trim()); return l[(i + 1) % l.length]; };
function eigeneSpalten(d, roh, c) {
  const kopfB = t => txtBreite(t, { fam: c.fam, size: c.size * .82 }) + 3.4, inhB = i => Math.max(0, ...roh.map(t => txtBreite(String(t[i] || ""), { fam: c.fam, size: c.size }))) + 3.4;
  return (d.spalten || []).filter(s => s && String(s.name || "").trim() || s?.art === "box").map(s => {
    const k = String(s.name || "").trim();
    if (s.art === "box") return { k, w: Math.max(9, Math.min(26, kopfB(k))), art: "box" };
    const opts = s.art === "wahl" ? optionen(s) : null;
    const w = Math.max(10, Math.min(Math.max(26, c.w * .16), Math.max(kopfB(k), inhB(s.i), opts ? Math.max(0, ...opts.map(o => txtBreite(o, { fam: c.fam, size: c.size }) + 3.4)) : 0)));
    return { k, w, feld: +s.i, wahl: opts, mitte: !!opts, eigen: true };
  });
}
AB.planNeueSpalte = (d, basis) => { const i = Math.max(basis, ...(d.spalten || []).map(s => +s.i + 1)); return { id: Math.random().toString(36).slice(2, 8), name: "", art: "text", o: "", i }; };

/* ---------- Wochen: jede Woche hat ihre eigene Liste (d.plaene, Schlüssel = Montag „JJJJ-MM-TT“); gezeigt und gedruckt wird d.zeilen ---------- */
const isoVon = dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
const ausIso = s => { const [j, m, t] = String(s).split("-").map(Number); return new Date(j, m - 1, t); };
const montag = dt => plus(dt, 1 - (dt.getDay() || 7));
function montagVon(d) {
  if (d.mo) return ausIso(d.mo);
  const m = String(d.woche || "").match(/(\d{1,2})\.\s*[–-]\s*(\d{1,2})\.(\d{1,2})\.|(\d{1,2})\.(\d{1,2})\./), heute = new Date();
  if (m) { const tag = +(m[1] || m[4]), mon = +(m[3] || m[5]), j = heute.getFullYear() + (mon < heute.getMonth() + 1 - 6 ? 1 : mon > heute.getMonth() + 1 + 6 ? -1 : 0); return montag(new Date(j, (m[1] && +m[1] > +m[2] ? mon - 2 : mon - 1), tag)); }
  return montag(heute.getDay() === 6 || heute.getDay() === 0 ? plus(heute, 2) : heute);
}
const PLAN_FELDER = ["zeilen", "leer"];
AB.planWoche = {
  montag: montagVon, kw, text: wocheAb, iso: isoVon,
  /* um n Wochen weiter: aktuelle Liste ablegen, Zielwoche laden – oder (neu) die aktuelle Liste als Vorlage behalten */
  wechsel(d, n) {
    const mo = montagVon(d), ziel = plus(mo, 7 * n), k0 = isoVon(mo), k1 = isoVon(ziel);
    d.plaene = { ...(d.plaene || {}) }; d.plaene[k0] = Object.fromEntries(PLAN_FELDER.map(f => [f, d[f]]));
    const neu = d.plaene[k1]; if (neu) { PLAN_FELDER.forEach(f => { if (neu[f] !== undefined) d[f] = neu[f]; }); delete d.plaene[k1]; }
    d.mo = k1; d.woche = wocheAb(ziel);
  },
  /* frühere/spätere Wochen dieses Plans (ohne die gezeigte) */
  liste: d => Object.entries(d.plaene || {}).sort((a, b) => b[0].localeCompare(a[0])).map(([k, p]) => ({ k, text: wocheAb(ausIso(k)), n: zeilenVon(p.zeilen, 6).length, p })),
  uebernehmen(d, k) { const p = d.plaene?.[k]; if (p) d.zeilen = p.zeilen; },
  /* gibt es für die Woche in n Wochen schon eine Liste? */
  hat(d, n) { const z = plus(montagVon(d), 7 * n); return !!d.plaene?.[isoVon(z)]; },
  zielText(d, n) { return wocheAb(plus(montagVon(d), 7 * n)); },
};
/* für wen ist der Plan? Klasse (3a), Variante (ganze Klasse, differenziert, ein Kind) – nur zum Ordnen und Drucken, nicht auf dem Blatt */
/* Klassennamen: „Klasse 3 A“, „3A“, „kl.3a“ → „3a“; jahrgangsgemischt „1/2“, „1-2b“ → „1/2“, „1/2b“; Namen wie „Igelklasse“ bleiben */
AB.klasseNorm = v => {
  let t = String(v ?? "").trim().replace(/^(klasse|kl\.?)\s*/i, "").trim();
  let m = /^(\d)\s*([a-zäöü])?$/i.exec(t); if (m) return m[1] + (m[2] || "").toLowerCase();
  m = /^(\d)\s*[\/+\-–]\s*(\d)\s*([a-zäöü])?$/i.exec(t); if (m) return `${m[1]}/${m[2]}${(m[3] || "").toLowerCase()}`;
  return t;
};
/* Kürzel für Dateinamen: Kl3, Kl3a, Kl1-2b – so findet „Kl3“ alles für die dritte Klasse, auch 3a und 3b */
AB.klasseCode = v => { const k = AB.klasseNorm(v); return !k ? "" : /^\d/.test(k) ? "Kl" + k.replace("/", "-") : k; };
AB.planGruppe = b => {
  const kl = AB.klasseNorm(b?.fuerKl), art = b?.fuerArt || "", zus = String(b?.fuerZus || "").trim();
  const extra = art === "diff" ? "differenziert" + (zus ? " · " + zus : "") : art === "kind" ? zus || "ein Kind" : "";
  const text = kl ? kl + (extra ? ` (${extra})` : "") : extra ? extra[0].toUpperCase() + extra.slice(1) : "";
  return { kl, art, zus, text, sort: [kl || "~", { "": 0, diff: 1, kind: 2 }[art] ?? 3, zus].join("|") };
};
/* „Für wen“ gehört zum ganzen Blatt (d.s); ältere Wochenpläne hatten es am Baustein */
AB.planGruppeDoc = d => {
  if (d?.s && (d.s.fuerKl || d.s.fuerArt)) return AB.planGruppe(d.s);
  const b = (d?.bs || []).find(x => x.typ === "wochenplan" && (x.fuerKl || x.fuerArt)); return b ? AB.planGruppe(b) : null;
};
AB.fuerUmziehen = d => {
  const b = (d?.bs || []).find(x => x.typ === "wochenplan" && (x.fuerKl || x.fuerArt || x.fuerZus)); if (!b) return false;
  if (!d.s.fuerKl && !d.s.fuerArt) ["fuerKl", "fuerArt", "fuerZus"].forEach(k => { if (b[k]) d.s[k] = b[k]; });
  for (const x of d.bs) ["fuerKl", "fuerArt", "fuerZus"].forEach(k => delete x[k]);
  return true;
};
/* alle bisher benutzten Klassen (für die Schnellauswahl) */
AB.planKlassen = () => [...new Set((window.ABSpeicher?.liste?.() || []).map(d => AB.planGruppeDoc(d)?.kl).filter(Boolean))].sort((a, b) => a.localeCompare(b, "de", { numeric: true }));
/* zuletzt bearbeiteter Wochenplan aus allen gespeicherten Blättern (Vorlage für einen neuen Plan) */
function letzterPlan() {
  try {
    const docs = [...(window.ABSpeicher?.liste?.() || [])].sort((a, b) => (b.geaendert || 0) - (a.geaendert || 0));
    for (const d of docs) { const w = (d.bs || []).filter(x => x.typ === "wochenplan" && String(x.zeilen || "").trim()); if (w.length) return w[w.length - 1]; }
  } catch {}
  return null;
}
/* auf dem Kinderblatt keine KW, nur die Daten */
const wocheDruck = s => String(s || "").replace(/^\s*KW\s*\d+\s*[·•,:–-]?\s*/i, "").trim();

/* ---------- Wochenplan ---------- */
const WP = 6; // Fach | Aufgabe | Material | P/W | Sozialform | Minuten (Platz 6 = Tag, ab 7 eigene Spalten)
const wpLeer = () => ["", "", "", "P", "", ""];
const wpSetze = (b, zi, feld, fn) => {
  const r = zeilenVon(b.zeilen, nVon(b, WP)); let neu = 0;
  while (r.length <= zi) { r.push(wpLeer()); neu++; }
  r[zi][feld] = fn(r[zi][feld]); if (neu) b.leer = Math.max(0, (+b.leer || 0) - neu);
  b.zeilen = zeilenText(r);
};
const wpNeueZeile = (b, zi) => {
  const r = zeilenVon(b.zeilen, nVon(b, WP)), leer = +b.leer || 0;
  if (zi < r.length + leer - 1) return;                 // nicht die letzte Zeile: Enter geht nur nach unten
  if (leer) b.leer = leer + 1; else { r.push(wpLeer()); b.zeilen = zeilenText(r); }
};
baustein("wochenplan", {
  name: "Wochenplan", kat: "material", ic: "M4 4h16v16H4zM4 9h16M9 9v11M13 13h4M13 16.5h3",
  such: "wochenplan arbeitsplan pflicht wahl freiarbeit lernplan abhaken",
  neu: () => {
    const heute = new Date(), mo = montag(heute.getDay() === 6 || heute.getDay() === 0 ? plus(heute, 2) : heute);
    const grund = { anw: "Bearbeite die Aufgaben. Hake ab, was du geschafft hast.", kopf: true, mo: isoVon(mo), woche: wocheAb(mo), zeilen: "",
      material: true, kontrolle: true, gefuehl: false, legende: true, eltern: false, leer: 5, fachFarbe: true, abhaken: "erledigt" };
    // kein Beispiel zum Löschen: der zuletzt bearbeitete Plan gibt Spalten und Einstellungen vor – keine Aufgaben (Moritz: „Aufgaben übernehmen ist doof“)
    const letzt = letzterPlan(); if (!letzt) return grund;
    const v = JSON.parse(JSON.stringify(letzt));
    ["id", "plaene", "mo", "woche", "fest", "ref", "iv", "tx", "bf", "br", "pos", "sk", "typ", "fuerKl", "fuerArt", "fuerZus"].forEach(k => delete v[k]);
    return { ...grund, ...v, zeilen: "", mo: grund.mo, woche: grund.woche, leer: Math.max(5, +v.leer || 0) };
  },
  f: [{ t: "zeilen", k: "zeilen", l: "Aufgaben", n: WP, neu: "Aufgabe", leerZeile: wpLeer(), vollbild: true, sp: [
      { i: 0, art: "vor", l: "Fach", vor: "fach", w: 108, ton: true },
      { i: 1, art: "text", l: "Aufgabe", haupt: true, vor: "aufgabe" },
      { i: 3, art: "pw" },
      { i: 2, art: "vor", l: "Material", vor: "material", mehr: true, spalte: "material" },
      { i: 4, art: "soz", l: "Sozialform", mehr: true, spalte: "sozial" },
      { i: 5, art: "zahl", l: "Minuten", mehr: true, spalte: "zeit" }] },
    { t: "text", k: "woche", l: "Woche", platzhalter: "z. B. KW 51 · 14.–18.12.", wenn: d => d.kopf !== false },
    { t: "eigen", k: "wpKnoepfe", l: "", html: () => `<div class="ab-zl-knoepfe"><button class="knopf" data-a="naechsteWoche">Nächste Woche</button><button class="knopf" data-a="aufgabenLeeren" data-tip="Fächer und Pflicht/Wahl bleiben stehen">Aufgaben leeren</button></div>` },
    { t: "zahl", k: "leer", l: "Leere Zeilen", min: 0, max: 10, step: 1 },
    { t: "wahl", k: "abhaken", l: "Abhaken", o: [["erledigt", "erledigt"], ["tage", "Mo – Fr"]] },
    { t: "an", k: "kopf", l: "Name und Woche" }, { t: "an", k: "fachFarbe", l: "Fächer farbig" }, { t: "an", k: "material", l: "Spalte Material" },
    { t: "an", k: "sozial", l: "Spalte Sozialform" }, { t: "an", k: "zeit", l: "Spalte Zeit (Minuten)" }, { t: "an", k: "tag", l: "Spalte Tag (Mo–Fr)" },
    { t: "an", k: "kontrolle", l: "Spalte „geprüft“ (Lehrkraft)" }, { t: "an", k: "gefuehl", l: "Smileys zur Selbsteinschätzung" },
    { t: "an", k: "legende", l: "Legende Pflicht/Wahl" }, { t: "an", k: "eltern", l: "Unterschrift der Eltern" }],
  aktion: {
    naechsteWoche(d) {   // neue (leere) Woche: nur die Fächer bleiben stehen
      const neu = !AB.planWoche.hat(d, 1); AB.planWoche.wechsel(d, 1); if (d.kopf === false) d.kopf = true;
      if (neu) d.zeilen = zeilenText(zeilenVon(d.zeilen, nVon(d, WP)).map(t => t.map((v, i) => i === 0 ? v : i === 3 ? "P" : "")));
    },
    aufgabenLeeren(d) { d.zeilen = zeilenText(zeilenVon(d.zeilen, nVon(d, WP)).map(t => [t[0], "", "", t[3] || "P", t[4], "", ...t.slice(6).map(() => "")])); },
  },
  render(d, c) {
    let svg = "", y = 0; const zonen = [];
    if (d.kopf !== false) { const k = namenZeile(c, y, true, d.woche); svg += k.svg; if (k.zone) zonen.push(k.zone); y += k.h + 2; }
    const roh = zeilenVon(d.zeilen, nVon(d, WP)), leer = Math.max(0, +d.leer || 0), mat = d.material !== false;
    const breit = (i, min, max) => Math.max(min, Math.min(max, Math.max(0, ...roh.map(t => txtBreite(t[i], { fam: c.fam, size: c.size }))) + 4));
    const ton = d.fachFarbe ? z => fachTon(z[0]) : null;
    const sp = [{ k: "Fach", w: breit(0, 22, Math.min(40, c.w * .24)), feld: 0, fill: ton }, { k: "Aufgabe", w: 0, feld: 1, mehrzeilig: true },
      ...(mat ? [{ k: "Material", w: breit(2, Math.min(20, c.w * .14), Math.min(32, c.w * .18)), feld: 2 }] : []),
      ...(d.sozial ? [{ k: "", w: 9, art: "soz", feld: 4 }] : []),
      ...(d.zeit ? [{ k: "", w: breit(5, 10, 16), kopfSym: "zeit", feld: 5, mitte: true }] : []),
      ...(d.tag ? [{ k: "Tag", w: Math.max(9, TAG_W(c) + 1.5), feld: 6, wahl: TAGE, mitte: true }] : []),
      ...eigeneSpalten(d, roh, c),
      { k: "", w: 8, art: "art", feld: 3 },
      ...(d.abhaken === "tage" ? TAGE.map(t => ({ k: t, w: TAG_W(c), art: "box" })) : [{ k: "erledigt", w: BOX(c), art: "box" }]),
      ...(d.kontrolle !== false ? [{ k: "geprüft", w: BOX(c), art: "box" }] : []), ...(d.gefuehl ? SMILEYS : [])];
    // Wird es eng (viele Spalten), behält „Aufgabe“ mindestens 30 % der Breite: Fach und Material rücken bis aufs längste Wort zusammen
    const wort = i => Math.max(12, Math.max(0, ...roh.map(t => Math.max(0, ...String(t[i] || "").split(/\s+/).map(w => txtBreite(w, { fam: c.fam, size: c.size }))))) + 5);
    const fest = () => sp.reduce((a, s) => a + (s.w || 0), 0), ziel = c.w * .3;
    if (c.w - fest() < ziel) for (const s of sp.filter(s => s.feld === 0 || s.feld === 2)) { const zuviel = ziel - (c.w - fest()); if (zuviel <= 0) break; s.w = Math.max(wort(s.feld), s.w - zuviel); }
    // immer noch eng: „geprüft“ als Symbol statt Wort
    const gp = sp.find(s => s.k === "geprüft"); if (gp && c.w - fest() < ziel) Object.assign(gp, { k: "", kopfSym: "pruefen", w: 8.5 });
    const eng = c.w - fest() < Math.min(ziel, 55) * .9;   // Aufgabe schmaler als ca. 5 cm   // für den Vollbild-Planer: Aufgabenspalte trotzdem zu schmal → Querformat oder kleinere Schrift vorschlagen
    // Spalten mit Feld: Inhalt aus der Zeile; leere Zeilen ohne Pflicht-Punkt (wird beim Eintragen gesetzt)
    const zeilen = [...roh.map(t => sp.map(s => s.feld == null ? "" : s.art === "art" ? t[3] || "P" : t[s.feld] ?? "")), ...Array.from({ length: leer }, () => sp.map(s => s.art === "art" ? "-" : ""))];
    const tab = tabelle(c, sp, zeilen, { smileyKopf: true });
    tab.zeile = zi => roh[zi];
    svg += S.g(0, y, tab.svg); const br = tab.br.map(b => b + y);
    zonen.push(...tabZonen(tab, sp, y, c, { k: "zeilen", lies: b => zeilenVon(b.zeilen, nVon(b, WP)), setze: wpSetze, neueZeile: wpNeueZeile }));
    y += tab.h + 2.5;
    if (d.legende !== false) { const l = legende(c, y); svg += l.svg; y += l.h + 1; }
    if (d.eltern) { const u = unterschrift(c, y); svg += u.svg; y += u.h; }
    return { h: y, svg, br, zonen, platzEng: eng, zieh: { name: "Leere Zeilen", min: 0, max: 20, schritt: 9, wert: b => +b.leer || 0, setze: (b, n) => { b.leer = n; } } };
  },
});

/* ---------- Laufzettel für Stationen (zugleich Inhalt der Stationskarten) ---------- */
const LZ = 6; // Station | P/W | Auftrag | Material | Sozialform | Minuten
const lzLeer = () => ["", "P", "", "", "", ""];
const lzSetze = (b, zi, feld, fn) => { const r = zeilenVon(b.zeilen, nVon(b, LZ)); while (r.length <= zi) r.push(lzLeer()); r[zi][feld] = fn(r[zi][feld]); b.zeilen = zeilenText(r); };
const lzNeueZeile = (b, zi) => { const r = zeilenVon(b.zeilen, nVon(b, LZ)); if (zi < r.length - 1) return; r.push(lzLeer()); b.zeilen = zeilenText(r); };
baustein("laufzettel", {
  name: "Laufzettel", kat: "material", ic: "M6 3h12v18H6zM9 7h.01M12 7h4M9 11h.01M12 11h4M9 15h.01M12 15h4",
  such: "laufzettel stationen stationenlernen lernzirkel werkstatt abhaken stationskarten",
  neu: () => ({ anw: "Bearbeite die Stationen. Hake ab, was du geschafft hast.", kopf: true,
    zeilen: "Messen mit dem Lineal | P | Miss die Länge von fünf Gegenständen auf deinem Tisch.\\nSchreibe die Ergebnisse in dein Heft. | Lineal, Heft | allein | 10\nLängen schätzen | P | Schätze zuerst, dann miss nach. | Maßband | partner | 15\nMaßband-Rallye | W | Findet etwas, das genau 1 m lang ist. | Maßband | gruppe | 15",
    kontrolle: true, gefuehl: true, legende: true }),
  f: [{ t: "zeilen", k: "zeilen", l: "Stationen", n: LZ, neu: "Station", leerZeile: lzLeer(), nr: true, vollbild: true, sp: [
      { i: 0, art: "text", l: "Station", haupt: true, vor: "station" },
      { i: 1, art: "pw" },
      { i: 2, art: "lang", l: "Auftrag (für die Stationskarte)", mehr: true },
      { i: 3, art: "vor", l: "Material", vor: "material", mehr: true },
      { i: 4, art: "soz", l: "Sozialform", mehr: true },
      { i: 5, art: "zahl", l: "Minuten", mehr: true }] },
    { t: "eigen", k: "lzKarten", l: "", html: () => `<div class="ab-zl-knoepfe"><button class="knopf" data-a="stationenDazu">Stationskarten dazu</button></div>` },
    { t: "an", k: "kopf", l: "Name" }, { t: "an", k: "sozial", l: "Spalte Sozialform" }, { t: "an", k: "kontrolle", l: "Spalte „geprüft“ (Lehrkraft)" },
    { t: "an", k: "gefuehl", l: "Smileys zur Selbsteinschätzung" }, { t: "an", k: "legende", l: "Legende Pflicht/Wahl" }],
  render(d, c) {
    let svg = "", y = 0;
    if (d.kopf !== false) { const k = namenZeile(c, y, false); svg += k.svg; y += k.h + 2; }
    const roh = zeilenVon(d.zeilen, nVon(d, LZ));
    const sp = [{ k: "", w: 10, art: "nr" }, { k: "Station", w: 0, feld: 0 }, ...(d.sozial ? [{ k: "", w: 9, art: "soz", feld: 4 }] : []), ...eigeneSpalten(d, roh, c), { k: "", w: 8, art: "art", feld: 1 }, { k: "erledigt", w: BOX(c), art: "box" },
      ...(d.kontrolle !== false ? [{ k: "geprüft", w: BOX(c), art: "box" }] : []), ...(d.gefuehl !== false ? SMILEYS : [])];
    const zeilen = roh.map((t, i) => sp.map(s => s.art === "nr" ? String(i + 1) : s.feld == null ? "" : s.art === "art" ? t[1] || "P" : t[s.feld]));
    const tab = tabelle(c, sp, zeilen, { smileyKopf: true, minH: 10 }), eng = c.w - sp.reduce((x, q) => x + (q.w || 0), 0) < Math.min(c.w * .3, 50);
    svg += S.g(0, y, tab.svg); const br = tab.br.map(b => b + y);
    const zonen = tabZonen(tab, sp, y, c, { k: "zeilen", lies: b => zeilenVon(b.zeilen, nVon(b, LZ)), setze: lzSetze, neueZeile: lzNeueZeile });
    y += tab.h + 2.5;
    if (d.legende !== false) { const l = legende(c, y); svg += l.svg; y += l.h + 1; }
    return { h: y, svg, br, zonen, platzEng: eng };
  },
});

/* ---------- Stationskarte (halbe Seite = zwei Karten je Blatt, mit Schneidelinie) – eine eigene oder alle vom Laufzettel ---------- */
const SOZ = [["allein", "Einzelarbeit"], ["partner", "Partnerarbeit"], ["gruppe", "Gruppenarbeit"], ["", "ohne"]];
const nutzHoehe = c => {
  const s = c.doc?.s || {}, M = AB.masse ? AB.masse(s) : { W: 210, H: 297 }, rand = (s.rand ?? 14) + (s.loch ? 6 : 0);
  const kopfH = c.doc && AB.kopfRender ? AB.kopfRender(c.doc, c.w).h : 0;
  return M.H - 2 * rand - kopfH - 14;
};
const laufzettelVon = (d, c) => { const bs = c.doc?.bs || []; return bs.find(x => x.typ === "laufzettel" && x.id === d.lz) || bs.find(x => x.typ === "laufzettel") || null; };
/* eine Karte; k = { nr, titel, auftrag, material, sozial, zeit, wahl }; schreib(feld, v) für die Klickflächen */
function karte(c, k, H, y0, schreib) {
  const pad = 6, fs = c.size, zonen = [];
  let svg = S.rect(.3, y0 + .3, c.w - .6, H - .6, { farbe: FARBE.linie, d: .6, rx: 4 });
  // Kopf: Nummer im Kreis (Wahlstation mit Stern), Titel, Sozialform
  const r = 7.5; svg += S.kreis(pad + r, y0 + pad + r, r, { fill: FARBE.flaeche, farbe: FARBE.linie, d: .5 });
  svg += txt(pad + r, y0 + pad + r + fs * 1.5 * PT * .34, String(k.nr || 1), { fam: c.fam, size: fs * 1.5, anchor: "mitte", b: true });
  if (k.wahl) svg += stern(pad + 2 * r - 1, y0 + pad + 1.5, 2.6, "#fff", FARBE.linie);
  const symW = k.sozial ? 12 : 0, tx = pad + 2 * r + 5, tw = c.w - tx - pad - symW - 3;
  const t = satz([{ t: k.titel || "", b: true }], { fam: c.fam, size: fs * 1.35, w: tw, x0: tx, y0: y0 + pad + r - fs * 1.35 * PT * .75 });
  svg += t.svg;
  zonen.push({ t: "text", k: "titel", plain: true, einzeilig: true, b: true, x: tx - .5, y: y0 + pad + r - fs * 1.35 * PT * .95, w: tw + 1, h: Math.max(t.h, fs * 1.35 * PT * 1.3), size: fs * 1.35, lh: 1.45, lies: () => k.titel || "", schreib: (b, v) => schreib(b, "titel", v) });
  if (k.sozial) svg += AB.symbol(k.sozial, c.w - pad - symW, y0 + pad + r - symW / 2, symW, FARBE.linie);
  let y = y0 + pad + 2 * r + 4;
  svg += S.linie(pad, y, c.w - pad, y, { farbe: FARBE.hell, d: .3 }); y += 5;
  const a = satz(k.auftrag || "", { fam: c.fam, size: fs * 1.2, w: c.w - 2 * pad, x0: pad, y0: y, lh: 1.45 }); svg += a.svg;
  zonen.push({ t: "text", k: "auftrag", plain: true, x: pad - .5, y: y - .5, w: c.w - 2 * pad + 1, h: Math.max(a.h, fs * 1.2 * PT * 1.45) + 1, size: fs * 1.2, lh: 1.45, lies: () => k.auftrag || "", schreib: (b, v) => schreib(b, "auftrag", v) });
  // Fuß: Material und Zeit
  const fy = y0 + H - pad - 4;
  if (k.material) { svg += AB.symbol("material", pad, fy - 4.5, 6, FARBE.grau); svg += satz(k.material, { fam: c.fam, size: fs * .95, w: c.w * .6, x0: pad + 8, y0: fy - 4 }).svg; }
  if (+k.zeit) { const zt = `${k.zeit} Min.`, zw = txtBreite(zt, { fam: c.fam, size: fs * .95 }); svg += AB.symbol("zeit", c.w - pad - zw - 8, fy - 4.5, 6, FARBE.grau); svg += txt(c.w - pad, fy, zt, { fam: c.fam, size: fs * .95, anchor: "rechts" }); }
  return { svg, zonen };
}
const schnitt = (c, y) => AB.symbol("schneiden", 0, y + 1, 6) + S.linie(7, y + 4, c.w, y + 4, { strich: "1.5 1", d: .3 });
baustein("stationskarte", {
  name: "Stationskarte", kat: "material", ic: "M4 5h16v14H4zM8.5 9.5a1.8 1.8 0 1 0 0-.01M12 9h5M7 14h10",
  such: "station stationskarte stationskarten lernzirkel werkstatt auftragskarte laufzettel",
  neu: () => ({ nr: 1, titel: "Messen mit dem Lineal", auftrag: "Miss die Länge von fünf Gegenständen auf deinem Tisch.\nSchreibe die Ergebnisse in dein Heft.", material: "Lineal, Heft", sozial: "allein", zeit: 10, hoehe: "halb" }),
  f: [{ t: "wahl", k: "quelle", l: "Karten", o: [["", "Eigene"], ["laufzettel", "Vom Laufzettel", "Alle Stationen des Laufzettels auf diesem Blatt"]] },
    { t: "eigen", k: "lzInfo", l: "", wenn: d => d.quelle === "laufzettel", html: () => `<div class="ab-zl-knoepfe"><button class="knopf" data-a="zumLaufzettel">Stationen bearbeiten</button></div>` },
    { t: "zahl", k: "nr", l: "Nummer", min: 1, max: 30, step: 1, wenn: d => d.quelle !== "laufzettel" }, { t: "text", k: "titel", l: "Titel", wenn: d => d.quelle !== "laufzettel" },
    { t: "lang", k: "auftrag", l: "Auftrag", zeilen: 5, wenn: d => d.quelle !== "laufzettel" }, { t: "text", k: "material", l: "Material", wenn: d => d.quelle !== "laufzettel" },
    { t: "wahl", k: "sozial", l: "Sozialform", o: SOZ, wenn: d => d.quelle !== "laufzettel" }, { t: "zahl", k: "zeit", l: "Zeit (Min., 0 = ohne)", min: 0, max: 90, step: 5, wenn: d => d.quelle !== "laufzettel" },
    { t: "wahl", k: "hoehe", l: "Größe", o: [["halb", "Halbe Seite", "2 Karten je Blatt, mit Schneidelinie"], ["ganz", "Ganze Seite"]] }],
  render(d, c) {
    const halb = d.hoehe !== "ganz", H = halb ? (nutzHoehe(c) - 8) / 2 : nutzHoehe(c);
    if (d.quelle !== "laufzettel") {
      const k = karte(c, { nr: d.nr, titel: d.titel, auftrag: d.auftrag, material: d.material, sozial: d.sozial, zeit: d.zeit }, H, 0, (b, feld, v) => { b[feld] = v; });
      return { h: halb ? H + 8 : H, svg: k.svg + (halb ? schnitt(c, H) : ""), zonen: k.zonen };
    }
    const lz = laufzettelVon(d, c), st = lz ? zeilenVon(lz.zeilen, LZ) : [];
    if (!st.length) return { h: 12, svg: satz("Noch kein Laufzettel mit Stationen auf diesem Blatt.", { fam: c.fam, size: c.size * .85, w: c.w, x0: 0, y0: 2, farbe: FARBE.grau }).svg };
    let svg = "", y = 0; const zonen = [], br = [];
    st.forEach((t, i) => {
      const k = karte(c, { nr: i + 1, titel: t[0], auftrag: t[2], material: t[3], sozial: t[4], zeit: t[5], wahl: istWahl(t[1]) }, H, y, (b, feld, v) => {
        const z = (c.doc?.bs || []).find(x => x.id === lz.id); if (!z) return;
        lzSetze(z, i, feld === "titel" ? 0 : 2, () => v);
      });
      svg += k.svg; zonen.push(...k.zonen); y += H;
      if (halb && i % 2 === 0 && i < st.length - 1) { svg += schnitt(c, y); y += 8; }
      else if (i < st.length - 1) br.push(y);   // Seitenumbruch zwischen den Kartenpaaren bzw. ganzen Karten
    });
    return { h: y, svg, zonen, br };
  },
});


/* ---------- Punkte je Aufgabe ---------- */
baustein("punkte", {
  name: "Punkte", kat: "bewertung", ic: "M4 8h16v8H4zM14 8v8",
  such: "punkte bewertung test lernzielkontrolle klassenarbeit",
  neu: () => ({ p: 4, align: "rechts" }),
  f: [{ t: "zahl", k: "p", l: "Höchstpunktzahl", min: .5, max: 50, step: .5 }, { t: "wahl", k: "align", l: "Ausrichtung", o: [["links", "Links"], ["rechts", "Rechts"]] }],
  render(d, c) {
    const fs = c.size * .9, t = `/ ${String(d.p).replace(".", ",")}`, tw = txtBreite(t, { fam: c.fam, size: fs }), w = tw + 14, h = 7.5;
    const x0 = d.align === "links" ? 0 : c.w - w;
    return { h: h + 1, svg: S.rect(x0, .5, w, h, { farbe: FARBE.linie, d: .35, rx: 1.2 }) + txt(x0 + w - 2.5, .5 + h / 2 + fs * PT * .33, t, { fam: c.fam, size: fs, anchor: "rechts" }) };
  },
});

/* ---------- Auswertung mit Notenschlüssel ---------- */
const punkteSumme = c => (c.doc?.bs || []).filter(b => b.typ === "punkte").reduce((a, b) => a + (+b.p || 0), 0);
baustein("auswertung", {
  name: "Auswertung und Notenschlüssel", kat: "bewertung", ic: "M4 4h16v16H4zM4 10h16M10 10v10M14 14h3M14 17h3",
  such: "notenschlüssel note punkte auswertung test lernzielkontrolle klassenarbeit",
  neu: () => ({ art: "noten", grenzen: "95, 80, 65, 50, 25", gesamt: 0, eltern: true }),
  f: [{ t: "wahl", k: "art", l: "Auswertung", o: [["noten", "Noten 1–6"], ["smileys", "Smileys (ohne Noten)"], ["punkte", "Nur Punkte"]] },
    { t: "text", k: "grenzen", l: "Mindestens erreichte Prozent für Note 1 bis 5 (wie an der Schule festgelegt)", wenn: d => d.art === "noten" },
    { t: "text", k: "grenzenS", l: "Mindestens erreichte Prozent für gut und mittel", wenn: d => d.art === "smileys" },
    { t: "zahl", k: "gesamt", l: "Gesamtpunkte (0 = aus den Punkte-Kästchen des Blatts)", min: 0, max: 300, step: .5 },
    { t: "an", k: "eltern", l: "Unterschrift der Eltern" }],
  render(d, c) {
    const fs = c.size, ges = +d.gesamt || punkteSumme(c), z = v => String(v).replace(".", ",");
    let svg = "", y = 0;
    // Erreichte Punkte
    const ep = T("Erreichte Punkte", { fam: c.fam, size: fs, w: c.w * .45, x0: 0, y0: 1 }, c); svg += ep.svg;
    const lx = Math.min(c.w * .45, txtBreite("Erreichte Punkte", { fam: c.fam, size: fs })) + 4;
    svg += S.rect(lx, 0, 22, 8, { farbe: FARBE.linie, d: .35, rx: 1.2 }) + txt(lx + 25, 5.6, `/ ${ges ? z(ges) : "___"}`, { fam: c.fam, size: fs });
    if (d.art === "noten") {
      const nx = c.w * .62, nt = T("Note", { fam: c.fam, size: fs, w: 30, x0: nx, y0: 1 }, c); svg += nt.svg;
      svg += S.rect(nx + txtBreite("Note", { fam: c.fam, size: fs }) + 4, 0, 12, 8, { farbe: FARBE.linie, d: .35, rx: 1.2 });
    }
    y = Math.max(9, ep.h + 2) + 3;
    if (d.art !== "punkte" && ges) {
      const pz = String(d.art === "noten" ? d.grenzen || "95, 80, 65, 50, 25" : d.grenzenS || "80, 50").split(/[,;\s]+/).map(Number).filter(v => v > 0 && v <= 100);
      const stufen = d.art === "noten" ? [1, 2, 3, 4, 5, 6] : ["gut", "mittel", "schlecht"];
      const ab = pz.map(p => Math.ceil(ges * p / 100 * 2 - 1e-9) / 2); // halbe Punkte zählen
      const bereiche = stufen.map((s, i) => { const hi = i === 0 ? ges : ab[i - 1] - .5, lo = i < ab.length ? ab[i] : 0; return [s, lo, hi]; }).filter(b => b[2] >= b[1]);
      const n = bereiche.length, kw = c.w / n, kh = 7, zh = 7.5;
      svg += S.rect(0, y, c.w, kh, { fill: FARBE.flaeche, farbe: "none" });
      bereiche.forEach(([s, lo, hi], i) => {
        const cx = i * kw + kw / 2;
        if (d.art === "noten") svg += txt(cx, y + kh / 2 + fs * .9 * PT * .33, String(s), { fam: c.fam, size: fs * .9, anchor: "mitte", b: true });
        else svg += smiley(cx, y + kh / 2, 2.6, s, FARBE.linie);
        svg += txt(cx, y + kh + zh / 2 + fs * .85 * PT * .33, lo === hi ? z(lo) : `${z(lo)} – ${z(hi)}`, { fam: c.fam, size: fs * .85, anchor: "mitte" });
      });
      for (let i = 0; i <= n; i++) svg += S.linie(i * kw, y, i * kw, y + kh + zh, { d: i === 0 || i === n ? .4 : .25 });
      svg += S.linie(0, y, c.w, y, { d: .4 }) + S.linie(0, y + kh, c.w, y + kh, { d: .25 }) + S.linie(0, y + kh + zh, c.w, y + kh + zh, { d: .4 });
      const pk = T("Punkte", { fam: c.fam, size: fs * .75, w: 40, x0: 0, y0: y + kh + zh + 1, farbe: FARBE.grau }, c);
      svg += pk.svg; y += kh + zh + pk.h + 3;
    }
    if (d.eltern !== false) { const u = unterschrift(c, y); svg += u.svg; y += u.h; }
    return { h: y, svg };
  },
});
})();
