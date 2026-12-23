/* Wörterbuch-Baustein: Aufgaben aus „So schreibe ich fehlerfrei“ (ssf) mit dem echten Duden Grundschulwörterbuch
   (Daten woerter/gwb.js, nur im Editor geladen). Die gezogenen Wörter samt Seiten werden im Baustein gespeichert –
   zum Anzeigen braucht es die Wörterbuch-Daten nicht. Aufgabenstellungen wörtlich aus dem Buch:
   abc        ssf S. 48  „Vorne? In der Mitte? Hinten?“             ungeordnet · nach dem Abc geordnet · Seitenzahl
   reihe      ssf S. 49  „Der zweite Buchstabe? Der dritte …“        Wörter an der richtigen Stelle eintragen
   grundform  ssf S. 52  „Eine veränderte Form“                      Personalform · Grundform · Seitenzahl
   Dazu aus gwb S. 5–7 („So schlägst du nach“) und ssf S. 44–45, 50, 56:
   nachbarn   gwb S. 5  „Kino steht nach Kilo und vor Kiosk“           Wort · steht nach · und vor · Seitenzahl
   haupt      ssf S. 44, 50 „Unter welchem Haupteintrag …“            Nebeneintrag → Haupteintrag · Seitenzahl
   zerlegen   ssf S. 56, gwb S. 5 „zerlege es und suche beide Wörter“  Wort · Teile · Seitenzahlen
   anfang     ssf S. 45, gwb S. 7 „Vase – musst du bei V suchen“       Wort · finde ich bei · nicht bei · Seitenzahl
   Feld „Wörterbuch“: Duden (mit echten Seitenzahlen) oder ohne Seitenzahlen (jedes Klassenwörterbuch).
   AB.wb(wort) schlägt ein Wort im Duden-Wörterverzeichnis nach (Artikel, Mehrzahl, Trennung, Seite, Haupteintrag); gibt es nur im Editor
   (die Daten woerter/gwb.js sind nicht im Startpaket) – wer es nutzt, braucht eine Rückfall-Lösung für „nicht gefunden“. */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, mischen } = AB;
const DEF = AB.B.woerterbuch; if (!DEF) return;
const K = c => c.size * PT;
const NEU = {
  abc: "Ich schreibe die Wörter nach dem Abc geordnet auf, suche sie der Reihe nach im Wörterbuch und trage die Seitenzahl ein.",
  reihe: "Ich trage die Wörter an der richtigen Stelle ein. Anschließend kontrolliere ich die Reihenfolge im Wörterbuch.",
  grundform: "Ich bilde die Grundform und schreibe sie auf. Dann suche ich die Grundform im Wörterbuch und suche dort den Nebeneintrag. Ich schreibe die Seitenzahl auf.",
  /* wörtlich aus gwb S. 5 und ssf S. 44, 45, 56 */
  nachbarn: "Sieh dir dann den zweiten und den dritten Buchstaben an. Vielleicht sogar den vierten und fünften. Kino steht nach Kilo und vor Kiosk.",
  haupt: "Unter welchem Haupteintrag könnte das Wort stehen?",
  zerlegen: "Ich zerlege jedes Wort in die Teile, nach denen ich im Wörterbuch suchen muss. Ich trage die Seitenzahlen ein.",
  anfang: "Für einige Laute gibt es verschiedene Schreibmöglichkeiten. Deshalb suche ich nach der richtigen Schreibweise an verschiedenen Stellen." };
/* ohne Seitenzahlen: der Teil der Buchaufgabe, der ohne Seiten gilt (erster Satz bzw. erster Satzteil) */
const ANW_OHNE = { zerlegen: "Ich zerlege jedes Wort in die Teile, nach denen ich im Wörterbuch suchen muss.", abc: "Ich schreibe die Wörter nach dem Abc geordnet auf.", grundform: "Ich bilde die Grundform und schreibe sie auf." };
const GWB = () => AB.quelleAus?.("gwb") ? null : AB.GWB;
/* ---- AB.wb: Nachschlagen im Wörterverzeichnis ---- */
let idx = null;
const index = () => { const G = GWB(); if (!G) return null; if (idx && idx.G === G) return idx; const m = new Map();
  G.e.forEach((e, i) => { const k = e[0].toLowerCase(); (m.get(k) || m.set(k, []).get(k)).push(i); }); return idx = { G, m }; };
/* Mehrzahl aus der Formspalte: „die Hunde“, „(zum Binden), die Bänder“, „die Atlasse oder: Atlanten“ → erste Form */
const mehrzahlVon = f => { const m = /^die ([^,(]+?)(?:\s+oder:.*)?$/.exec(String(f || "").replace(/^\([^)]*\),?\s*/, "")); return m ? m[1].trim() : ""; };
function wb(wort, o = {}) {
  const I = index(); if (!I || !wort) return null;
  const w = String(wort).trim(), alle = (I.m.get(w.toLowerCase()) || []).map(i => ({ i, e: I.G.e[i] })); if (!alle.length) return null;
  /* gleiche Schreibweise bevorzugt (Essen/essen), dann Haupteinträge, bei Nomen solche mit Artikel */
  let k = alle.filter(a => a.e[0] === w); if (!k.length) k = alle;
  const h = k.filter(a => a.e[4] === -1); if (h.length) k = h;
  if (o.nomen) { const n = k.filter(a => a.e[2]); if (n.length) k = n; }
  const a = k[0], e = a.e, hi = e[4] === -1 ? e : I.G.e[e[4]], mehr = k.length > 1 && new Set(k.map(x => x.e[2] + "|" + x.e[3])).size > 1;
  return { wort: e[0], artikel: e[2] || hi[2] || "", mehrzahl: e[4] === -1 ? mehrzahlVon(e[3]) : "", form: e[3] || "", trennung: (e[1] || "").replace(/\|/g, "-"), seite: e[5], haupt: hi[0], neben: e[4] !== -1, mehrdeutig: mehr, i: a.i };
}
/* Teile eines zusammengesetzten Worts, nach denen man im Wörterbuch suchen muss (gwb S. 5: „zerlege es und suche beide Wörter“).
   Kürzeste Zerlegung in Wörter des Verzeichnisses, auch mit Fugen-s/-n/-en/-e; null, wenn das Wort selbst im Verzeichnis steht oder nichts passt. */
function zerlegen(wort) {
  const I = index(); if (!I || !wort) return null; const w = String(wort).trim(), W = w.toLowerCase();
  if ((I.m.get(W) || []).length) return null;
  /* Teil = Eintrag im Verzeichnis; Verbstamm und -er-Nomen führen zum Verb (Wisch → wischen, Bremse → bremsen, Taucher → tauchen) */
  const KURZ = new Set(["ab", "an", "auf", "aus", "bei", "ein", "mit", "vor", "zu", "um", "los", "weg"]);
  const teil = t => { const a = wb(t); if (a && (!a.neben || t.length >= 5) && (t.length >= 3 || KURZ.has(t))) return a;   // auch Nebeneinträge (Feuerwehr unter Feuer), die man im Wörterbuch findet
    if (t.length >= 4) for (const v of [t + "en", /e$/.test(t) ? t.slice(0, -1) + "en" : "", /er$/.test(t) ? t.slice(0, -2) + "en" : ""]) { const b = v && wb(v); if (b && !b.neben && !b.artikel && b.wort === v) return b; }
    return null; };
  const memo = new Map();
  const los = (von) => {   // beste Zerlegung des Rests ab Index von: Liste von [wort, seite]
    if (memo.has(von)) return memo.get(von);
    const rest = W.slice(von); let best = null;
    const ganz = teil(rest); if (ganz && von > 0) best = [[ganz.wort, ganz.seite]];
    for (let j = von + 2; j < W.length - 1; j++) {
      const a = teil(W.slice(von, j)); let l = a ? [a, j] : null;
      for (const f of ["s", "n", "en", "e", "es"]) if (!l && W.slice(j - f.length, j) === f) { const a2 = teil(W.slice(von, j - f.length)); if (a2 && W.slice(von, j - f.length).length >= 3) l = [a2, j]; }
      if (!l) continue; const r = los(j); if (!r) continue;
      const cand = [[l[0].wort, l[0].seite], ...r]; if (!best || cand.length < best.length) best = cand;
    }
    memo.set(von, best); return best;
  };
  const r = los(0); return r && r.length >= 2 ? r : null;
}
/* Haupteintrag-Nachbarn eines Worts im Verzeichnis (davor, danach) */
function nachbarn(wort) {
  const I = index(), a = wb(wort); if (!I || !a) return null; const E = I.G.e;
  const hz = i => { const w = E[i][0]; return E[i][4] === -1 && /^[A-Za-zÄÖÜäöüß-]+$/.test(w); };
  let p = a.i - 1; while (p >= 0 && (!hz(p) || E[p][0] === E[a.i][0])) p--;
  let n = a.i + 1; while (n < E.length && (!hz(n) || E[n][0] === E[a.i][0])) n++;
  return p >= 0 && n < E.length ? { davor: E[p][0], danach: E[n][0], seite: E[a.i][5] } : null;
}
AB.wb = Object.assign(wb, { zerlegen, nachbarn, da: () => !!index() });
const einfach = w => /^[A-Za-zÄÖÜäöüß]{3,10}$/.test(w);
/* Standard: nur Stichwörter, die auch in den Wortlisten des Portals stehen (gut 1100 bekannte Wörter); „seltene“: jedes Stichwort */
let bek = null;
const bekannt = () => bek ||= new Set(Object.values(AB.WORT?.themen || {}).flatMap(t => t.paare.map(p => p.w.toLowerCase())));
const haupt = d => { const E = GWB()?.e || [], B = d.wbAlle ? null : bekannt(), out = [];
  E.forEach((e, i) => { if (e[4] === -1 && einfach(e[0]) && (!B || B.has(e[0].toLowerCase()))) out.push(i); });
  return out.length > 30 ? out : E.map((e, i) => i).filter(i => E[i][4] === -1 && einfach(E[i][0])); };
const mitArtikel = e => (e[2] ? e[2] + " " : "") + e[0];
const vergleich = (a, b) => a.localeCompare(b, "de", { sensitivity: "base" });
const ALT_ANW = ["Schau auf die Wörterbuchseite. Steht das Wort auf dieser Seite?", "Auf welcher Seite steht das Wort? Schreibe den Buchstaben."];

/* zerlegen: die Wörter von ssf S. 56 und gwb S. 5, dazu weitere Zusammensetzungen, die nicht selbst im Wörterverzeichnis stehen (Teile und Seiten kommen aus dem Verzeichnis) */
const ZERLEGEN = "Zimtstern, eiskalt, Absprung, Löwenmähne, Waldweg, kleinkariert, Hinterradbremse, Windeleimerdeckel, Meerwasserbecken, Buntspecht, Kopfsteinpflaster, giftgrün, honiggelb, Scheibenwischanlage, Feuersalamander, Unterwassertaucher, Türschloss, aufschieben, grasgrün, Kartoffelsuppe, Schneemann, Tischbein, Haustür, Gartenzaun, Handtasche, Wasserball, Eisbecher, Haustier, Fahrradweg, Hundehütte, Katzenfutter, Wintermantel, Klassenzimmer, Blumentopf, Geburtstagskuchen, Brieftasche, Vogelnest, Gummistiefel, Schneeflocke, Taschenlampe, Fensterbank, Heimweg, Abendbrot, himmelblau, feuerrot, tiefrot, einsteigen, weglaufen".split(", ");
/* anfang (gwb S. 7): Wort, Anfang im Wörterbuch, „nicht bei“ */
const ANFANG = [["V", "W", "Vase Vulkan Villa Vitamin Video Violine Vampir Ventilator Vokal Vanille"], ["V", "F", "Vogel Vater Vers Vieh viel vier Volk voll von vor"], ["C", "K", "Clown Computer Comic Cousin Cola Container Creme"], ["Ph", "F", "Pharao Phantasie Physik Phantom"], ["Qu", "Kw", "Qualle Quadrat Quark Quelle Quiz Quatsch quaken Quartett Qualm"]]
  .flatMap(([a, n, ws]) => ws.split(" ").map(w => [w, w[0] === w[0].toLowerCase() ? a.toLowerCase() : a, n]));
const EIGEN_MODI = ["abc", "nachbarn", "haupt", "zerlegen", "anfang"];
const BSP = { abc: "Hund\nApfel\nSonne\nFisch\nIgel\nZahn", nachbarn: "Kino\nHund\nSonne\nFisch", haupt: "gefährlich\nBlut\nSchlagsahne\nÄpfel", zerlegen: "Türschloss\naufschieben\nWaldweg\neiskalt", anfang: "Vase\nVogel\nClown\nPharao\nQualle" };
const nachbarnI = i => { const E = GWB()?.e; if (!E) return null; const hz = j => E[j][4] === -1 && /^[A-Za-zÄÖÜäöüß-]+$/.test(E[j][0]);
  let p = i - 1; while (p >= 0 && (!hz(p) || E[p][0].toLowerCase() === E[i][0].toLowerCase())) p--; let n = i + 1; while (n < E.length && (!hz(n) || E[n][0].toLowerCase() === E[i][0].toLowerCase())) n++;
  return p >= 0 && n < E.length ? [E[p][0], E[n][0]] : null; };
/* Zeilen „Wort“ je Modus in Aufgaben verwandeln; nicht Gefundenes kommt in die Liste „Nicht erkannt“ */
function eigeneWB(d, fehl) {
  const ws = String(d.eigenWB || "").split("\n").map(z => z.trim()).filter(Boolean), out = [], gross = w => /^[A-ZÄÖÜ]/.test(w);
  ws.forEach(w => {
    const a = AB.wb(w, { nomen: gross(w) });
    if (d.modus === "zerlegen") { const z = AB.wb.zerlegen(w); if (z) out.push([w, z.map(t => t[0]), z.map(t => t[1])]); else fehl.push(a ? w + " (steht selbst im Wörterbuch)" : w); return; }
    if (d.modus === "anfang") { const r = ANFANG.find(x => x[0].toLowerCase() === w.toLowerCase()), b = a && a.seite; if (r) out.push([...r, b || ""]); else fehl.push(w); return; }
    if (!a) { fehl.push(w); return; }
    if (d.modus === "abc") out.push([(a.artikel && gross(w) ? a.artikel + " " : "") + w, w, a.seite]);
    else if (d.modus === "haupt") { const h = AB.wb(a.haupt, { nomen: gross(a.haupt) }); out.push([(a.artikel && gross(w) ? a.artikel + " " : "") + w, (h?.artikel && gross(h.wort) ? h.artikel + " " : "") + a.haupt, a.seite]); }
    else if (d.modus === "nachbarn") { const nb = nachbarnI(a.i); if (nb) out.push([w, nb[0], nb[1], a.seite]); else fehl.push(w); }
  });
  d.items = out; return out;
}

function gen(d) {
  if (!d.anw || [...Object.values(NEU), ...Object.values(ANW_OHNE), ...ALT_ANW].includes(d.anw)) d.anw = d.wbBuch === "ohne" && ANW_OHNE[d.modus] || NEU[d.modus];
  const E = GWB()?.e; if (!E) { d.items = []; return; }
  if (d.eigenAn && EIGEN_MODI.includes(d.modus)) { if (d.eigenWB === undefined) d.eigenWB = BSP[d.modus]; const fehl = []; eigeneWB(d, fehl); d.eigenFehl = fehl; return; }
  const H = haupt(d), n = d.n || 8;
  if (d.modus === "nachbarn") {
    const it = []; mischen(H).forEach(i => { if (it.length >= n) return; const nb = nachbarnI(i); if (nb && E[i][0].length >= 3) it.push([E[i][0], nb[0], nb[1], E[i][5]]); }); d.items = it;
  } else if (d.modus === "haupt") {
    const B = d.wbAlle ? null : bekannt(), gesehen = new Set(), c = [];
    E.forEach((e, i) => { if (e[4] === -1 || !einfach(e[0])) return; const h = E[e[4]]; if (!einfach(h[0]) || h[0].toLowerCase() === e[0].toLowerCase() || (B && !B.has(h[0].toLowerCase()))) return; c.push(i); });
    const it = []; mischen(c).forEach(i => { const e = E[i], h = E[e[4]]; if (it.length >= n || gesehen.has(e[4])) return; gesehen.add(e[4]); it.push([mitArtikel(e), mitArtikel(h), e[5]]); }); d.items = it;
  } else if (d.modus === "zerlegen") {
    const it = []; mischen(ZERLEGEN).forEach(w => { if (it.length >= n) return; const z = AB.wb.zerlegen(w); if (z) it.push([w, z.map(t => t[0]), z.map(t => t[1])]); }); d.items = it;
  } else if (d.modus === "anfang") {
    const it = []; mischen(ANFANG).forEach(r => { if (it.length >= n) return; const a = AB.wb(r[0]); if (a && a.seite) it.push([...r, a.seite]); }); d.items = it;
  } else if (d.modus === "abc") d.items = mischen(H).slice(0, n).map(i => [mitArtikel(E[i]), E[i][0], E[i][5]]);
  else if (d.modus === "reihe") {
    /* wie ssf S. 49: Wörter mit gleichem Anfang – es kommt auf den zweiten und dritten Buchstaben an. Bekannte Stichwörter mit
       denselben zwei Anfangsbuchstaben, nach dem Abc geordnet; jedes zweite fehlt und steht im Wortspeicher */
    const lang = Math.max(5, Math.min(n, 8) * 2 - 1), gruppen = {};
    H.forEach(i => { const k = E[i][0].slice(0, 2).toLowerCase(); (gruppen[k] ||= []).push(i); });
    const gut = Object.values(gruppen).filter(g => g.length >= lang), g = gut.length ? gut[Math.floor(Math.random() * gut.length)] : Object.values(gruppen).sort((a, b) => b.length - a.length)[0] || [];
    d.items = mischen(g).slice(0, lang).sort((a, b) => vergleich(E[a][0], E[b][0]) || a - b).map((j, k) => [E[j][0], k % 2 === 1 ? 1 : 0, E[j][5]]);
  } else {
    /* wie ssf S. 52: Personalformen (Gegenwart, 1. und 2. Vergangenheit) → Grundform; Formen aus der Verbliste des Portals
       (darin die „Schwierigen Verbformen“ des Wörterbuchs), Seite aus dem Wörterbuch. Bevorzugt unregelmäßige Verben. */
    const seite = new Map(); E.forEach(e => { if (e[4] === -1 && !seite.has(e[0])) seite.set(e[0], e[5]); });
    const PR = ["ich", "du", "er", "sie", "es", "wir", "ihr"], du = v => { const e = E.find(x => x[0] === v[0] && x[4] === -1); const m = e && /^du ([^ ,]+)(?:,|$)/.exec(e[3]); return m ? "du " + m[1] : ""; };
    const ok = [];
    (d.wbAlle ? Object.values(AB.VERBEN_ALLE || {}) : AB.VERBEN || []).forEach(v => { if (v[5] || !seite.has(v[0])) return;   // Standard: Grundverbliste des Portals, „seltene“: alle
      const p = PR[Math.floor(Math.random() * PR.length)], r = Math.random(), z = r < .25 ? 0 : r < .62 ? 1 : 2;   // wie im Buch: meist Vergangenheitsformen
      const f = z === 0 ? du(v) : z === 1 ? (["er", "sie", "es"].includes(p) ? p + " " + v[2] : "er " + v[2]) : "sie " + v[3] + " " + v[4];
      if (f) ok.push([f, v[0], seite.get(v[0])]); });
    const seen = new Set(); d.items = mischen(ok).filter(r => !seen.has(r[1]) && seen.add(r[1])).slice(0, n);
  }
}

/* Tabelle wie im Buch, über den Tabellen-Baustein gezeichnet: [x] = Lücke mit Lösung */
const tab = (kopf, zeilen) => ({ zellen: [kopf, ...zeilen], zl: zeilen.length + 1, sp: kopf.length, kopf: true, zh: 9, align: "links", breiten: "gleich", linien: "alle", farbe: "grau" });
const ohneKl = t => String(t).replace(/[\[\]]/g, "");
function tabelle(d) {
  const it = d.items || [], mit = d.wbBuch !== "ohne", sz = (kopf, zeilen) => mit ? [[...kopf, "Seitenzahl"], zeilen.map(z => [...z.slice(0, -1), z[z.length - 1] === "" ? "" : `[${z[z.length - 1]}]`])] : [kopf, zeilen.map(z => z.slice(0, -1))];
  const bau = (kopf, zeilen) => { const [k, z] = sz(kopf, zeilen); return tab(k, z); };
  if (d.modus === "abc") { const sort = [...it].sort((a, b) => vergleich(a[1], b[1]));
    return bau(["ungeordnet", "nach dem Abc geordnet"], it.map((r, i) => [ohneKl(r[0]), `[${ohneKl(sort[i][0])}]`, sort[i][2] ?? ""])); }
  if (d.modus === "nachbarn") return bau(["Wort", "steht nach", "und vor"], it.map(r => [r[0], d.wbBuch === "ohne" ? "" : `[${r[1]}]`, d.wbBuch === "ohne" ? "" : `[${r[2]}]`, r[3]]));
  if (d.modus === "haupt") return bau(["Wort", "Haupteintrag"], it.map(r => [ohneKl(r[0]), `[${ohneKl(r[1])}]`, r[2]]));
  if (d.modus === "zerlegen") return tab(mit ? ["Wort", "Teile", "Seitenzahlen"] : ["Wort", "Teile"], it.map(r => [r[0], `[${r[1].join(" | ")}]`, ...(mit ? [`[${r[2].map(n => "S. " + n).join(" · ")}]`] : [])]));
  if (d.modus === "anfang") return bau(["Wort", "finde ich bei", "nicht bei"], it.map(r => [r[0], `[${r[1]}]`, `[${r[2]}]`, r[3]]));
  return bau(["Personalform", "Grundform"], it.map(r => [ohneKl(r[0]), `[${ohneKl(r[1])}]`, r[2]]));
}
function reihe(d, c) {
  const it = d.items || [], o = { fam: c.fam, size: c.size }, zh = K(c) * 1.2 + 2.5, fehlt = [...it.filter(r => r[1]).map(r => r[0])].sort((a, b) => a.length - b.length || vergleich(b, a));
  let svg = "", x = 0, y = 0; const hk = K(c) * 1.2 + 3;
  fehlt.forEach(w => { const bw = txtBreite(w, o) + 6; if (x + bw > c.w) { x = 0; y += hk + 2; } svg += S.rect(x, y, bw, hk, { d: .35, rx: 1.2, fill: "#f4f6f8" }) + txt(x + 3, y + hk / 2 + K(c) * .35, w, o); x += bw + 3; });
  y += hk + 5;
  const lw = Math.min(60, c.w * .6);
  it.forEach(([w, leer]) => { const base = y + zh - 2;
    svg += leer ? S.linie(0, base + .8, lw, base + .8, { d: .3 }) + (c.loes ? txt(2, base - .2, w, { ...o, farbe: FARBE.loes }) : "") : txt(0, base, w, o);
    y += zh; });
  return { h: y, svg, br: [] };
}

/* in den vorhandenen Baustein einhängen */
const ist = d => d.modus in NEU;
const modus = DEF.f.find(x => x.k === "modus"), alt = modus.o;
modus.o = [...alt, ["abc", "Nach dem Abc ordnen, Seite finden (Duden)"], ["reihe", "An der richtigen Stelle eintragen (Duden)"], ["grundform", "Grundform und Seite finden (Duden)"],
  ["nachbarn", "Steht nach … und vor … (Duden)"], ["haupt", "Unter welchem Haupteintrag? (Duden)"], ["zerlegen", "Wort zerlegen (Duden)"], ["anfang", "Schwieriger Anfang (Duden)"]];
const nPos = DEF.f.findIndex(x => x.k === "n");
DEF.f.splice(nPos + 1, 0, { t: "wahl", k: "wbBuch", l: "Wörterbuch", std: "duden", o: [["duden", "Duden (mit Seitenzahlen)"], ["ohne", "ohne Seitenzahlen"]], gen: true, wenn: d => ist(d) && d.modus !== "reihe" },
  { t: "an", k: "wbAlle", l: "Auch seltene Wörter", gen: true, wenn: d => ist(d) && !d.eigenAn && d.modus !== "zerlegen" && d.modus !== "anfang" });

{ const k = DEF.f.findIndex(x => x.k === "eigenAn"); if (k >= 0) { const e = DEF.f[k], w0 = e.wenn; e.wenn = d => (!ist(d) || EIGEN_MODI.includes(d.modus)) && (!w0 || w0(d));
  DEF.f.splice(k + 1, 0, { t: "lang", k: "eigenWB", l: "Wörter (je Zeile eins)", zeilen: 5, gen: true, platzhalter: "Ein Wort pro Zeile", wenn: d => d.eigenAn && EIGEN_MODI.includes(d.modus) && AB.wb.da() }); } }
/* Hinweis unter „Eigene Einträge“ für die Duden-Modi mit eigenen Wörtern */
if (DEF.eigen) { const h0 = DEF.eigen.hinweis; DEF.eigen.hinweis = d => ist(d) && EIGEN_MODI.includes(d.modus) ? "" : typeof h0 === "function" ? h0(d) : h0; }
(DEF.eigen?.felder || []).forEach(f => { f.modi ||= alt.map(o => o[0]); });
const g0 = DEF.gen, r0 = DEF.render;
DEF.gen = d => { if (ist(d)) return gen(d); if (Object.values(NEU).includes(d.anw)) d.anw = ""; return g0(d); };
DEF.render = function (d, c) {
  if (!ist(d)) return r0.call(this, d, c);
  if (!d.items || !d.items.length || !Array.isArray(d.items[0]) || d.items[0].length < 3) gen(d);
  if (d.modus === "reihe") return reihe(d, c);
  const r = AB.B.tabelle.render(tabelle(d), c); return { h: r.h, svg: r.svg, br: r.br };
};
if (DEF.word) { const w0 = DEF.word; DEF.word = function (d, c, W) {
  if (!ist(d)) return w0.call(this, d, c, W);
  if (d.modus === "reihe") return [W.p((d.items || []).filter(r => r[1]).map(r => r[0]).join("   ")), ...(d.items || []).map(r => W.p(r[1] ? (c.loes ? r[0] : "______________") : r[0]))];
  return AB.B.tabelle.word(tabelle(d), c, W); }; }
})();
