/* Arbeitsblatt – weitere Mathe-Bausteine: Rechenstrich, Sachaufgabe, Daten, Zufall, Würfelgebäude, Muster
   Ausgerichtet an den Leitideen der Bildungsstandards und den Merkmalen guter Aufgaben (PIKAS):
   prozessbezogen, auf mehreren Niveaus lösbar, mit Raum für Eigenproduktionen und Begründungen. */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, wahl, baustein, lineatur } = AB;
const L = FARBE.loes;
const zahl = n => { const s = Math.abs(n).toString(); return (n < 0 ? "−" : "") + (s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s); };
const linien = (c, n, w = c.w) => lineatur(c.lin, w, Math.max(1, n));
const g = (y, inner, x = 0) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const nrKreis = (x, y, n, c) => txt(x - 2.4, y + 1.4, "abcdefghijklmnop"[n - 1] + ")", { fam: "Andika", size: c.size * .78, b: true, farbe: "#3b4652" });
/* Antwortlinie mit optionaler Lösung */
const antwort = (x, y, w, loes, c) => S.linie(x, y, x + w, y, { d: .3, farbe: "#6f7b87" }) + (c.loes && loes != null ? txt(x + w / 2, y - 1.2, String(loes), { fam: c.fam, size: c.size * .95, farbe: L, anchor: "mitte" }) : "");
const pfeilKopf = (x, y, ang, farbe, d = .35) => { const s = 1.6, a1 = ang + 2.6, a2 = ang - 2.6; return `<path d="M${r2(x + Math.cos(a1) * s)} ${r2(y + Math.sin(a1) * s)}L${r2(x)} ${r2(y)}L${r2(x + Math.cos(a2) * s)} ${r2(y + Math.sin(a2) * s)}" fill="none" stroke="${farbe}" stroke-width="${d}" stroke-linecap="round" stroke-linejoin="round"/>`; };

/* =====================================================================
   Rechenstrich – halbschriftlich addieren und subtrahieren
   Strategien nach DZLM/PIKAS: schrittweise, Ergänzen (nur Minus), Hilfsaufgabe
   ===================================================================== */
const RS_ANW = { leer: "Rechne am Rechenstrich.", spruenge: "Welche Aufgabe passt zum Rechenstrich? Schreibe sie auf.", wege: "Rechne auf zwei verschiedenen Wegen." };
function rsAufgabe(d) {
  const bis = +d.bis || 100, minus = d.op === "−" || (d.op === "±" && Math.random() < .5), st = d.strategie === "gemischt" ? wahl(minus ? ["schritt", "ergaenzen", "hilfs"] : ["schritt", "hilfs"]) : (d.strategie === "ergaenzen" && !minus ? "schritt" : d.strategie || "schritt");
  const gross = bis >= 1000;
  for (let t = 0; t < 200; t++) {
    let a, b;
    if (st === "hilfs") { b = gross ? z(1, 6) * 100 + z(1, 8) * 10 + wahl([8, 9]) : z(1, 6) * 10 + wahl([8, 9]); a = minus ? z(b + 10, bis - 1) : z(gross ? 101 : 11, bis - b - 1); }
    else if (st === "ergaenzen") { a = z(gross ? 300 : 40, bis - 1); b = a - z(gross ? 12 : 4, gross ? 90 : 25); }
    else { b = gross ? z(110, 480) : z(12, 59); a = minus ? z(b + 11, bis - 1) : z(gross ? 101 : 11, bis - b - 1); if (b % 10 === 0 || (gross && Math.floor(b / 10) % 10 === 0)) continue; }
    if (a <= 0 || b <= 0 || (minus ? a - b <= 0 : a + b >= bis)) continue;
    return { a, b, minus, st };
  }
  return { a: 34, b: 28, minus: false, st: "schritt" };
}
/* Sprünge einer Aufgabe: Startzahl, Sprünge (mit Vorzeichen), Ziel */
function rsSpruenge(it, st = it.st) {
  const { a, b, minus } = it, sp = [];
  if (st === "ergaenzen" && minus) {
    let x = b; const ziel = a;
    if (x % 10) { const n = Math.min(10 - x % 10, ziel - x); sp.push(n); x += n; }
    const zehner = Math.floor((ziel - x) / 10) * 10; if (zehner) { sp.push(zehner); x += zehner; }
    if (ziel - x) sp.push(ziel - x);
    return { start: b, sp, ziel: a, erg: a - b, ergaenzen: true };
  }
  if (st === "hilfs") { const rund = Math.ceil(b / 10) * 10, korr = rund - b; return { start: a, sp: minus ? [-rund, korr] : [rund, -korr], ziel: minus ? a - b : a + b, erg: minus ? a - b : a + b }; }
  const teile = [Math.floor(b / 100) * 100, Math.floor(b % 100 / 10) * 10, b % 10].filter(Boolean);
  return { start: a, sp: teile.map(t => minus ? -t : t), ziel: minus ? a - b : a + b, erg: minus ? a - b : a + b };
}
/* Rechenstrich zeichnen (nicht maßstabsgetreu, aber in richtiger Reihenfolge) */
function rsStrich(w, j, o) {
  const pts = [j.start]; let x = j.start; for (const s of j.sp) { x += s; pts.push(x); }
  const werte = [...new Set(pts)].sort((p, q) => p - q), lo = werte[0], hi = werte[werte.length - 1], rand = 7, gap = 13;
  // Abschnitte proportional, aber jeder mindestens „gap“ breit; Überschuss wird nur am proportionalen Teil gekürzt
  const W = w - 2 * rand, seg = werte.slice(1).map((v, i) => Math.max(gap, (v - werte[i]) / Math.max(1, hi - lo) * W));
  const summe = seg.reduce((a, b) => a + b, 0), red = seg.reduce((a, b) => a + b - gap, 0), f = summe > W && red > 0 ? Math.max(0, (red - (summe - W)) / red) : 1;
  const pos = [rand]; seg.forEach(sg => pos.push(pos[pos.length - 1] + gap + (sg - gap) * f));
  const X = v => pos[werte.indexOf(v)], yl = 13;
  let svg = S.linie(1, yl, w - 1, yl, { d: .45, farbe: FARBE.tinte });
  if (!o.zeige) return { svg, h: 22 };
  const farbe = o.farbe || FARBE.tinte;
  pts.forEach((v, i) => {
    svg += S.linie(X(v), yl - 1.6, X(v), yl + 1.6, { d: .4, farbe: FARBE.tinte });
    const leer = o.zielLeer && i === pts.length - 1;
    if (leer) svg += S.rect(X(v) - 7, yl + 2.6, 14, 6, { d: .3, rx: 1 }) + (o.loesZiel ? txt(X(v), yl + 7.2, zahl(v), { fam: o.fam, size: o.size * .85, farbe: L, anchor: "mitte" }) : "");
    else if (i === 0 || pts.indexOf(v) === i) svg += txt(X(v), yl + 6.6, zahl(v), { fam: o.fam, size: o.size * .85, farbe: i === 0 || !o.nurLoes ? FARBE.tinte : farbe, anchor: "mitte" });
  });
  for (let i = 0; i < j.sp.length; i++) {
    const x1 = X(pts[i]), x2 = X(pts[i + 1]), oben = Math.sign(j.sp[i]) === Math.sign(j.sp[0]), hoch = 8.5, ym = oben ? yl - hoch : yl + hoch, xm = (x1 + x2) / 2, vor = oben;
    const rechts = x2 > x1, ang = oben ? (rechts ? Math.PI * 1.25 : Math.PI * 1.75) : (rechts ? Math.PI * .75 : Math.PI * .25);
    svg += `<path d="M${r2(x1)} ${yl}Q${r2(xm)} ${r2(ym)} ${r2(x2)} ${yl}" fill="none" stroke="${farbe}" stroke-width=".4"/>` + pfeilKopf(x2, yl, ang, farbe);
    const lab = (j.sp[i] > 0 ? "+" : "−") + zahl(Math.abs(j.sp[i]));
    svg += txt(xm, vor ? yl - hoch / 2 - 2.2 : yl + 12.8, lab, { fam: o.fam, size: o.size * .8, farbe, anchor: "mitte" });
  }
  return { svg, h: j.sp.some(v => Math.sign(v) !== Math.sign(j.sp[0])) ? 28 : 24 };
}
baustein("rechenstrich", {
  name: "Rechenstrich", kat: "mathe", such: "halbschriftlich schrittweise ergänzen hilfsaufgabe zahlenstrahl leer sprünge",
  ic: "M3 14h18M5 14q3.5-7 7 0M12 14q3-5 6 0",
  neu: () => ({ anw: RS_ANW.leer, modus: "leer", op: "+", bis: "100", strategie: "schritt", n: 3 }),
  anw: RS_ANW.leer,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["leer", "Sprünge einzeichnen"], ["spruenge", "Aufgabe finden"], ["wege", "Zwei Wege"]], gen: true },
    { t: "wahl", k: "op", l: "Rechenart", o: [["+", "Plus"], ["−", "Minus"], ["±", "Gemischt"]], gen: true },
    { t: "wahl", k: "strategie", l: "Strategie (Lösung)", o: [["schritt", "Schrittweise"], ["ergaenzen", "Ergänzen"], ["hilfs", "Hilfsaufgabe"], ["gemischt", "Gemischt"]], gen: true },
    { t: "wahl", k: "bis", l: "Zahlenraum", o: [["100", "bis 100"], ["1000", "bis 1000"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true }, { t: "wuerfel" }],
  gen(d) { d.items = Array.from({ length: d.modus === "wege" ? Math.min(d.n, 3) : d.n }, () => rsAufgabe(d)); if (!d.anw || Object.values(RS_ANW).includes(d.anw)) d.anw = RS_ANW[d.modus] || RS_ANW.leer; },
  render(d, c) {
    if (!d.items || d.items.length !== (d.modus === "wege" ? Math.min(d.n, 3) : d.n)) this.gen(d);
    const o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    d.items.forEach((it, i) => {
      const j = rsSpruenge(it), op = it.minus ? "−" : "+";
      svg += nrKreis(2.6, y + 3.2, i + 1, c);
      if (d.modus === "spruenge") {
        svg += txt(8, y + 4.6, "Aufgabe:", { ...o, size: c.size * .85, farbe: FARBE.grau });
        const x0 = 8 + txtBreite("Aufgabe:", { ...o, size: c.size * .85 }) + 3;
        svg += antwort(x0, y + 5.2, 64, c.loes ? (j.ergaenzen ? `${zahl(j.start)} + ${zahl(j.erg)} = ${zahl(j.ziel)}  (${zahl(it.a)} − ${zahl(it.b)})` : `${zahl(it.a)} ${op} ${zahl(it.b)} = ${zahl(j.erg)}`) : null, c);
        const s = rsStrich(c.w, j, { zeige: true, zielLeer: true, loesZiel: c.loes, fam: c.fam, size: c.size });
        svg += g(y + 7, s.svg); y += 7 + s.h + 4;
      } else if (d.modus === "wege") {
        const aufg = `${zahl(it.a)} ${op} ${zahl(it.b)} = `;
        svg += txt(8, y + 4.6, aufg, o); svg += antwort(8 + txtBreite(aufg, o) + 1, y + 5.2, 16, c.loes ? zahl(j.erg) : null, c);
        y += 8;
        const zweit = it.minus ? (it.st === "ergaenzen" ? "schritt" : "ergaenzen") : (it.st === "hilfs" ? "schritt" : "hilfs");
        [[it.st, "Weg 1"], [zweit, "Weg 2"]].forEach(([st, lab]) => {
          svg += txt(8, y + 4, lab, { ...o, size: c.size * .78, farbe: FARBE.grau });
          const s = rsStrich(c.w - 22, rsSpruenge(it, st), { zeige: c.loes, fam: c.fam, size: c.size, farbe: L, nurLoes: true });
          svg += g(y - 2, s.svg, 22); y += s.h - 1;
        });
        y += 3;
      } else {
        const aufg = `${zahl(it.a)} ${op} ${zahl(it.b)} = `;
        svg += txt(8, y + 4.6, aufg, o); svg += antwort(8 + txtBreite(aufg, o) + 1, y + 5.2, 16, c.loes ? zahl(j.erg) : null, c);
        const s = rsStrich(c.w, j, { zeige: c.loes, fam: c.fam, size: c.size, farbe: L, nurLoes: true });
        svg += g(y + 5, s.svg); y += 5 + s.h + 3;
      }
      br.push(y - 1);
    });
    if (d.modus === "wege") {
      const t = satz("Welcher Weg ist für dich geschickter? Begründe.", { w: c.w, size: c.size, fam: c.fam, y0: y + 1 }), Lz = linien(c, 2);
      svg += t.svg + g(y + 2 + t.h, Lz.svg); y += 2 + t.h + Lz.h; br.push(y - 1);
    }
    return { h: y, svg, br };
  },
});

/* =====================================================================
   Sachaufgaben – Modellieren (Frage, Rechnung, Antwort)
   ===================================================================== */
const NAMEN = [["Mia", "sie"], ["Ben", "er"], ["Elif", "sie"], ["Noah", "er"], ["Lina", "sie"], ["Emil", "er"], ["Aylin", "sie"], ["Jonas", "er"], ["Fatma", "sie"], ["Leon", "er"], ["Sofia", "sie"], ["Mats", "er"]];
const gross = s => s[0].toUpperCase() + s.slice(1);
/* r(bis) liefert Zahlen passend zum Zahlenraum; op für „Welche Rechnung passt?“ */
const SACH = [
  { id: "sticker", r: b => { const a = z(2, b / 2), x = z(2, b - a - 1); return { a, b: x, e: a + x }; }, op: "+",
    text: v => `${v.n1} hat ${v.a} Sticker. Zum Geburtstag bekommt ${v.p1} ${v.b} Sticker dazu.`, frage: v => `Wie viele Sticker hat ${v.n1} jetzt?`, antw: v => `${v.n1} hat jetzt ${v.e} Sticker.`, extra: v => `${gross(v.p1)} wird ${z(7, 10)} Jahre alt.` },
  { id: "bus", r: b => { const a = z(Math.min(10, b / 2), b - 1), x = z(2, a - 1); return { a, b: x, e: a - x }; }, op: "−",
    text: v => `Im Schulbus sitzen ${v.a} Kinder. An der Haltestelle steigen ${v.b} Kinder aus.`, frage: () => "Wie viele Kinder sitzen jetzt noch im Bus?", antw: v => `Jetzt sitzen noch ${v.e} Kinder im Bus.`, extra: () => `Der Bus hat ${z(2, 4)} Türen.` },
  { id: "muffins", r: b => { const a = wahl(b <= 20 ? [2, 3, 4, 5] : [4, 6, 8, 10, 12]), x = z(2, Math.max(2, Math.min(9, Math.floor(b / a)))); return { a, b: x, e: a * x }; }, op: "·",
    text: v => `In eine Schachtel passen ${v.a} Muffins. ${v.n1} kauft ${v.b} Schachteln für das Klassenfest.`, frage: () => "Wie viele Muffins sind das?", antw: v => `Das sind ${v.e} Muffins.`, extra: () => `Eine Schachtel ist blau.` },
  { id: "tische", r: b => { const x = wahl([2, 3, 4, 5, 6]), q = z(2, Math.max(2, Math.min(9, Math.floor(b / x)))); return { a: x * q, b: x, e: q }; }, op: ":",
    text: v => `${v.a} Kinder verteilen sich gleichmäßig auf ${v.b} Gruppentische.`, frage: () => "Wie viele Kinder sitzen an jedem Tisch?", antw: v => `An jedem Tisch sitzen ${v.e} Kinder.`, extra: () => `Die Stunde dauert 45 Minuten.` },
  { id: "buch", r: b => { const a = z(Math.min(10, b / 2), b), x = z(2, a - 1); return { a, b: x, e: a - x }; }, op: "−",
    text: v => `${v.n1} hat ${v.a} € gespart. ${gross(v.p1)} kauft ein Buch für ${v.b} €.`, frage: () => "Wie viel Geld bleibt übrig?", antw: v => `Es bleiben ${v.e} € übrig.`, extra: v => `Das Buch hat ${z(40, 120)} Seiten.` },
  { id: "groesse", r: b => { const a = b >= 1000 ? z(125, 150) : z(115, 150), x = a - z(3, 15); return { a, b: x, e: a - x }; }, op: "−", groessen: true,
    text: v => `${v.n1} ist ${v.a} cm groß. ${v.n2} ist ${v.b} cm groß.`, frage: v => `Wie viel cm ist ${v.n1} größer als ${v.n2}?`, antw: v => `${v.n1} ist ${v.e} cm größer.`, extra: v => `${v.n2} hat ${z(2, 4)} Geschwister.` },
  { id: "kastanien", zwei: true, r: b => { const a = z(3, b / 3), x = z(3, b / 3), c = z(2, a + x - 1); return { a, b: x, c, e: a + x - c }; }, op: "+−",
    text: v => `Die Klasse sammelt Kastanien. Am Montag sind es ${v.a} Kastanien, am Dienstag ${v.b}. Zum Basteln brauchen die Kinder ${v.c} Kastanien.`, frage: () => "Wie viele Kastanien bleiben übrig?", rech: v => `${v.a} + ${v.b} − ${v.c} = ${v.e}`, antw: v => `Es bleiben ${v.e} Kastanien übrig.`, extra: () => `Es ist ein sonniger Herbsttag.` },
  { id: "kino", r: b => { const a = wahl(b <= 20 ? [2, 3, 4, 5] : [4, 5, 6, 7, 8]), x = z(2, Math.max(2, Math.min(9, Math.floor(b / a)))); return { a, b: x, e: a * x }; }, op: "·",
    text: v => `Eine Kinokarte kostet ${v.a} €. ${v.b} Kinder gehen zusammen ins Kino.`, frage: () => "Wie viel Euro bezahlen sie zusammen?", antw: v => `Sie bezahlen zusammen ${v.e} €.`, extra: () => `Der Film dauert 90 Minuten.` },
  { id: "lunch", r: b => { const a = z(Math.min(12, b / 2), Math.min(b, 30)), x = z(2, a - 1); return { a, b: x, e: a - x }; }, op: "−",
    text: v => `Für den Ausflug brauchen alle ${v.a} Kinder ein Lunchpaket. ${v.b} Lunchpakete sind schon fertig.`, frage: () => "Wie viele Lunchpakete fehlen noch?", antw: v => `Es fehlen noch ${v.e} Lunchpakete.`, extra: () => `Der Ausflug geht in den Zoo.` },
  { id: "salat", r: b => { const a = z(2, Math.min(9, Math.floor(b / 3))), x = z(2, Math.max(2, Math.min(9, Math.floor(b / a)))); return { a, b: x, e: a * x }; }, op: "·",
    text: v => `Im Schulgarten pflanzen die Kinder ${v.a} Reihen Salat. In jeder Reihe stehen ${v.b} Pflanzen.`, frage: () => "Wie viele Salatpflanzen sind es insgesamt?", antw: v => `Es sind ${v.e} Salatpflanzen.`, extra: () => `Das Beet ist neben dem Gartenhaus.` },
  { id: "schulweg", r: b => { const m = b >= 1000, a = m ? z(12, 49) * 10 : b <= 20 ? z(3, 9) : z(12, 45); return { a, b: 2, e: a * 2, m }; }, op: "·",
    text: v => `${v.n1} geht morgens zur Schule und mittags wieder nach Hause. ${v.m ? `Der Schulweg ist ${v.a} m lang.` : `Für einen Weg braucht ${v.p1} ${v.a} Minuten.`}`, frage: v => v.m ? `Wie viele Meter läuft ${v.n1} an einem Schultag?` : `Wie lange ist ${v.n1} an einem Schultag unterwegs?`, rech: v => `${zahl(v.a)} · 2 = ${zahl(v.e)}`, antw: v => v.m ? `${v.n1} läuft ${zahl(v.e)} m.` : `${v.n1} ist ${v.e} Minuten unterwegs.`, extra: v => `${gross(v.p1)} trägt einen roten Ranzen.` },
  { id: "buecherei", r: b => { const a = z(Math.min(10, b / 2), b), x = z(2, a - 1); return { a, b: x, e: a - x }; }, op: "−",
    text: v => `Die Schulbücherei hat ${v.a} Bücher. ${v.b} Bücher sind gerade ausgeliehen.`, frage: () => "Wie viele Bücher stehen im Regal?", antw: v => `Im Regal stehen ${v.e} Bücher.`, extra: () => `Die Bücherei ist dienstags geöffnet.` },
  { id: "eier", r: b => { const a = z(2, Math.max(2, Math.min(9, Math.floor(b / 6)))), x = wahl([5, 6]); return { a, b: x, e: a * x }; }, op: "·",
    text: v => `Auf dem Bauernhof leben ${v.a} Hühner. Jedes Huhn legt in einer Woche etwa ${v.b} Eier.`, frage: () => "Wie viele Eier sind das ungefähr in einer Woche?", antw: v => `Das sind ungefähr ${v.e} Eier.`, extra: () => `Der Hahn heißt Gustav.` },
  { id: "sportfest", zwei: true, r: b => { const a = z(2, Math.min(9, Math.floor(b / 4))), x = z(2, 5), c = z(1, Math.min(a * x - 1, 9)); return { a, b: x, c, e: a * x - c }; }, op: "·−",
    text: v => `Beim Sportfest bekommt jede Gruppe ${v.b} Bälle. Es gibt ${v.a} Gruppen. ${v.c} Bälle sind kaputt und werden aussortiert.`, frage: () => "Wie viele heile Bälle werden verteilt?", rech: v => `${v.a} · ${v.b} − ${v.c} = ${v.e}`, antw: v => `Es werden ${v.e} heile Bälle verteilt.`, extra: () => `Das Sportfest beginnt um 9 Uhr.` },
];
const SACH_ANW = { loesen: "Löse die Sachaufgabe.", frage: "Schreibe eine passende Frage auf und löse die Aufgabe.", zuviel: "Streiche, was du nicht brauchst. Löse dann die Aufgabe.", passt: "Welche Rechnung passt? Kreuze an.", erfinden: "Erfinde eine Rechengeschichte zur Aufgabe." };
function sachItem(d) {
  const bis = +d.bis || 100, t = wahl(SACH.filter(s => !(d.modus === "passt" && s.zwei))), [n1, p1] = wahl(NAMEN); let n2 = wahl(NAMEN)[0]; if (n2 === n1) n2 = NAMEN.find(n => n[0] !== n1)[0];
  const v = { ...t.r(bis), n1, p1, n2 }; if (t.eFn) v.e = t.eFn(v);
  return { id: t.id, v };
}
const rechnung = (t, v) => t.rech ? t.rech(v) : `${zahl(v.a)} ${t.op} ${zahl(v.b)} = ${zahl(v.e)}`;
baustein("sachaufgabe", {
  name: "Sachaufgabe", kat: "mathe", such: "sachrechnen rechengeschichte modellieren frage rechnung antwort textaufgabe",
  ic: "M5 4h10l4 4v12H5zM8 9h6M8 12h8M8 15h5",
  neu: () => ({ anw: SACH_ANW.loesen, modus: "loesen", bis: "100", n: 2, schema: true }),
  anw: SACH_ANW.loesen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["loesen", "Lösen"], ["frage", "Frage finden"], ["zuviel", "Überflüssiges streichen"], ["passt", "Welche Rechnung passt?"], ["erfinden", "Rechengeschichte erfinden"]], gen: true },
    { t: "wahl", k: "bis", l: "Zahlenraum", o: [["20", "bis 20"], ["100", "bis 100"], ["1000", "bis 1000"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 6, gen: true },
    { t: "an", k: "schema", l: "Frage, Rechnung, Antwort vorgeben", wenn: d => d.modus !== "passt" && d.modus !== "erfinden" }, { t: "wuerfel" }],
  gen(d) { d.items = Array.from({ length: d.n }, () => sachItem(d)); if (!d.anw || Object.values(SACH_ANW).includes(d.anw)) d.anw = SACH_ANW[d.modus] || SACH_ANW.loesen; },
  render(d, c) {
    if (!d.items || d.items.length !== d.n || d.items.some(i => !SACH.find(s => s.id === i.id))) this.gen(d);
    const o = { fam: c.fam, size: c.size }, lab = { ...o, size: c.size * .85, b: true, farbe: FARBE.grau };
    let y = 0, svg = ""; const br = [];
    d.items.forEach((it, i) => {
      const t = SACH.find(s => s.id === it.id), v = it.v, xT = 7, wT = c.w - xT;
      svg += nrKreis(2.6, y + 3.4, i + 1, c);
      if (d.modus === "erfinden") {
        const r = rechnung(t, v).replace(/ = \d[\d ]*$/, " = ");
        const s = satz(r, { w: wT, size: c.size * 1.1, fam: c.fam, x0: xT, y0: y }); svg += s.svg;
        svg += antwort(xT + txtBreite(r, { ...o, size: c.size * 1.1 }) + 1, y + s.h - 1.6, 16, c.loes ? zahl(v.e) : null, c);
        const Lz = linien(c, 4, wT); svg += g(y + s.h + 1, Lz.svg, xT); y += s.h + 1 + Lz.h + 4; br.push(y - 1); return;
      }
      // Text; im Modus „zuviel“ mit überflüssiger Angabe an zufälliger Stelle
      const teile = [t.text(v)];
      if (d.modus === "zuviel") teile.splice(it.id.length % 2 ? 0 : 1, 0, "__X__");
      let text = teile.join(" ");
      if (d.modus !== "frage") text += " " + t.frage(v);
      const extra = t.extra(v), runs = [];
      for (const [k, stueck] of text.split("__X__").entries()) { if (k) runs.push({ t: extra, ...(c.loes ? { farbe: L, u: true } : {}) }, { t: " " }); runs.push({ t: stueck }); }
      const s = satz(runs, { w: wT, size: c.size, fam: c.fam, x0: xT, y0: y, lh: 1.4 });
      svg += s.svg; y += s.h + 2;
      if (d.modus === "passt") {
        const richtig = rechnung(t, v).replace(/ = .*/, ""), falsch1 = `${zahl(v.a)} ${t.op === "+" ? "−" : t.op === "−" ? "+" : t.op === "·" ? "+" : t.op === ":" ? "·" : "+"} ${zahl(v.b)}`, falsch2 = t.zwei ? `${zahl(v.a)} + ${zahl(v.b)}` : `${zahl(v.e)} ${t.op === "·" ? ":" : t.op} ${zahl(v.b)}`;
        const opts = [...new Set([richtig, falsch1, falsch2])]; if (!it.reihe || it.reihe.length !== opts.length) it.reihe = mischen(opts.map((_, k) => k));
        let xx = xT;
        it.reihe.forEach(k => { const ok = opts[k] === richtig; svg += S.rect(xx, y + .6, 3.8, 3.8, { d: .3, rx: .5 }) + (c.loes && ok ? `<path d="M${r2(xx + .7)} ${r2(y + 2.6)}l1.1 1.2 2-2.6" fill="none" stroke="${L}" stroke-width=".5"/>` : "") + txt(xx + 5.6, y + 4.1, opts[k], o); xx += txtBreite(opts[k], o) + 14; });
        y += 8; br.push(y - 1); return;
      }
      const zeilen = d.schema === false ? [["", 3]] : (d.modus === "frage" ? [["F:", 1, t.frage(v)], ["R:", 1, rechnung(t, v)], ["A:", 1, t.antw(v)]] : [["F:", 0], ["R:", 1, rechnung(t, v)], ["A:", 1, t.antw(v)]]).filter(z0 => z0[1]);
      for (const [l, n, loes] of zeilen) {
        /* Rechnung: Rechenfläche kariert (oben), Antwort und Frage liniert (darunter) */
        const lw = l ? 7 : 0, karo = l === "R:" && !AB.LINEATUR[c.lin]?.karo, art = karo ? (c.lin === "1" || c.lin === "2" ? "k7" : "k5") : c.lin;
        const Lz = lineatur(art, wT - lw, karo ? (art === "k7" ? 3 : 4) * n : Math.max(1, n));
        svg += (l ? txt(xT, y + Lz.grund[0] + .2, l, lab) : "") + g(y, Lz.svg + (c.loes && loes ? AB.loesAufLinien(loes, Lz, art, { ...c, w: wT - lw }) : ""), xT + lw);
        y += Lz.h + 1;
      }
      y += 3; br.push(y - 1);
    });
    return { h: Math.max(0, y - 3), svg, br };
  },
});

/* =====================================================================
   Daten und Diagramme – Strichliste, Tabelle, Säulendiagramm
   ===================================================================== */
const DATEN = [
  { id: "obst", frage: "Welches Obst essen die Kinder der Klasse am liebsten?", kat: ["Apfel", "Banane", "Erdbeere", "Weintraube", "Mango"], wer: "Kinder" },
  { id: "weg", frage: "Wie kommen die Kinder zur Schule?", kat: ["zu Fuß", "Fahrrad", "Bus", "Auto", "Roller"], wer: "Kinder" },
  { id: "tier", frage: "Welches Haustier haben die Kinder?", kat: ["Hund", "Katze", "Fische", "Kaninchen", "keines"], wer: "Kinder" },
  { id: "sport", frage: "Welchen Sport machen die Kinder am liebsten?", kat: ["Fußball", "Schwimmen", "Turnen", "Tanzen", "Radfahren"], wer: "Kinder" },
  { id: "wetter", frage: "Wie war das Wetter an den Tagen im April?", kat: ["sonnig", "bewölkt", "Regen", "Gewitter"], wer: "Tage" },
  { id: "vogel", frage: "Welche Vögel kamen in einer Stunde ans Futterhaus?", kat: ["Meise", "Amsel", "Spatz", "Rotkehlchen", "Buchfink"], wer: "Vögel" },
];
const DATEN_ANW = { strichliste: "Zähle die Striche. Trage die Anzahl in die Tabelle ein.", diagramm: "Zeichne zur Tabelle ein Säulendiagramm.", lesen: "Lies das Diagramm und beantworte die Fragen.", umfrage: "Macht eine Umfrage in eurer Klasse. Führt eine Strichliste und zeichnet ein Säulendiagramm." };
function datenGen(d) {
  const t = DATEN.find(x => x.id === d.thema) || DATEN[0], n = Math.min(+d.kategorien || 4, t.kat.length), max = +d.max || 10;
  const werte = Array.from({ length: n }, () => z(1, max));
  if (new Set(werte).size < n) werte[z(0, n - 1)] = Math.min(max, Math.max(...werte) + 1); // klares Maximum hilft beim Vergleichen
  d.werte = werte; d.kat = t.kat.slice(0, n);
}
const strichSvg = (x, y, n, farbe = FARBE.tinte) => { let s = "", xx = x; for (let i = 0; i < n; i++) { const im = i % 5; if (im === 4) { s += S.linie(xx - 4 * 1.6 - .8, y + 4.2, xx + .4, y + .4, { d: .4, farbe }); xx += 2.4; } else { s += S.linie(xx, y, xx, y + 4.6, { d: .4, farbe }); xx += 1.6; } } return s; };
function diagrammSvg(c, kat, werte, o) {
  const max = Math.max(o.skalaMax || 0, ...werte.map(v => v || 0)), schritt = max > 12 ? 2 : 1, top = Math.ceil(max / schritt) * schritt + (o.leer ? schritt : 0);
  const links = 9, unten = 12, hoch = o.h || 58, breite = Math.min(c.w - links - 2, kat.length * 22), ky = hoch / top, sw = breite / kat.length;
  let svg = "";
  for (let v = 0; v <= top; v += schritt) { const yy = hoch - v * ky; svg += S.linie(links, yy, links + breite, yy, { d: v ? .15 : .4, farbe: v ? "#c4ccd4" : FARBE.tinte }) + txt(links - 1.6, yy + 1.2, String(v), { fam: "Andika", size: 7.5, anchor: "rechts", farbe: FARBE.grau }); }
  svg += S.linie(links, 0, links, hoch, { d: .4, farbe: FARBE.tinte });
  kat.forEach((k, i) => {
    const xm = links + sw * (i + .5);
    svg += txt(xm, hoch + 5, k, { fam: c.fam, size: Math.min(c.size * .8, 11), anchor: "mitte" });
    const v = werte[i];
    if (v != null && (!o.leer || o.loes)) svg += S.rect(xm - sw * .3, hoch - v * ky, sw * .6, v * ky, { fill: o.leer ? "none" : "#cfe0f7", farbe: o.leer ? L : "#2d6cdf", d: o.leer ? .5 : .35 });
  });
  return { svg, h: hoch + unten, w: links + breite };
}
baustein("daten", {
  name: "Daten und Diagramme", kat: "mathe", such: "strichliste tabelle säulendiagramm umfrage daten häufigkeit statistik",
  ic: "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3",
  neu: () => ({ anw: DATEN_ANW.strichliste, modus: "strichliste", thema: "obst", kategorien: 4, max: 10, fragen: true }),
  anw: DATEN_ANW.strichliste,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["strichliste", "Strichliste auszählen"], ["diagramm", "Diagramm zeichnen"], ["lesen", "Diagramm lesen"], ["umfrage", "Eigene Umfrage"]], gen: true },
    { t: "wahl", k: "thema", l: "Thema", o: DATEN.map(t => [t.id, t.frage]), gen: true, wenn: d => d.modus !== "umfrage" },
    { t: "zahl", k: "kategorien", l: "Kategorien", min: 2, max: 5, gen: true },
    { t: "wahl", k: "max", l: "Höchstens je Kategorie", o: [["5", "5"], ["10", "10"], ["20", "20"]], gen: true, wenn: d => d.modus !== "umfrage" },
    { t: "an", k: "fragen", l: "Fragen zum Auswerten", wenn: d => d.modus !== "lesen" }, { t: "wuerfel", wenn: d => d.modus !== "umfrage" }],
  gen(d) { datenGen(d); if (!d.anw || Object.values(DATEN_ANW).includes(d.anw)) d.anw = DATEN_ANW[d.modus] || DATEN_ANW.strichliste; },
  render(d, c) {
    if (!d.werte || d.werte.length !== Math.min(+d.kategorien || 4, (DATEN.find(x => x.id === d.thema) || DATEN[0]).kat.length)) datenGen(d);
    const t = DATEN.find(x => x.id === d.thema) || DATEN[0], o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    const umfrage = d.modus === "umfrage", kat = umfrage ? Array(+d.kategorien || 4).fill("") : d.kat, werte = umfrage ? kat.map(() => null) : d.werte;
    // Frage der Umfrage
    if (umfrage) { const lw = txtBreite("Unsere Frage:", { ...o, b: true }) + 3, Lz = linien(c, 1, c.w - lw); svg += g(y, Lz.svg, lw) + txt(0, y + Lz.grund[0], "Unsere Frage:", { ...o, b: true }); y += Lz.h + 3; }
    else { const s = satz([{ t: t.frage, b: true }], { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s.svg; y += s.h + 2; }
    // Tabelle (Strichliste/Anzahl)
    if (d.modus !== "lesen") {
      const sp = [Math.min(46, c.w * .35), Math.min(60, c.w * .4), 22], zh = 9, x0 = 0, cols = [["Antwort", sp[0]], ["Strichliste", sp[1]], ["Anzahl", sp[2]]];
      let xx = x0; for (const [n, w] of cols) { svg += S.rect(xx, y, w, zh, { fill: "#eef1f4", d: .35 }) + txt(xx + w / 2, y + 6, n, { ...o, size: c.size * .85, b: true, anchor: "mitte" }); xx += w; }
      kat.forEach((k, i) => {
        const yy = y + zh * (i + 1); xx = x0;
        cols.forEach(([, w], j) => { svg += S.rect(xx, yy, w, zh, { d: .3 }); xx += w; });
        if (k) svg += txt(x0 + 2.5, yy + 6, k, o);
        if (d.modus === "strichliste" && werte[i] != null) svg += strichSvg(x0 + sp[0] + 3, yy + 2.2, werte[i]);
        if (d.modus === "diagramm" && werte[i] != null) { svg += strichSvg(x0 + sp[0] + 3, yy + 2.2, werte[i]); svg += txt(x0 + sp[0] + sp[1] + sp[2] / 2, yy + 6, String(werte[i]), { ...o, anchor: "mitte" }); }
        else if (c.loes && werte[i] != null) svg += txt(x0 + sp[0] + sp[1] + sp[2] / 2, yy + 6, String(werte[i]), { ...o, anchor: "mitte", farbe: L });
      });
      y += zh * (kat.length + 1) + 5; br.push(y - 1);
    }
    // Diagramm
    if (d.modus !== "strichliste" || umfrage) {
      const D = diagrammSvg(c, kat.map(k => k || ""), werte, { leer: d.modus !== "lesen", loes: c.loes, skalaMax: umfrage ? 12 : (+d.max || 10) });
      svg += g(y, D.svg); y += D.h + 4; br.push(y - 1);
    }
    // Fragen
    if (!umfrage && (d.fragen !== false || d.modus === "lesen")) {
      const imax = werte.indexOf(Math.max(...werte)), imin = werte.indexOf(Math.min(...werte));
      let i1 = 0, i2 = 1; for (let a = 0; a < werte.length; a++) for (let b = 0; b < werte.length; b++) if (werte[a] > werte[b] && werte[a] - werte[b] > werte[i1] - werte[i2]) { i1 = a; i2 = b; }
      const summe = werte.reduce((a, b) => a + b, 0), wer = t.wer;
      const fr = [
        [`Wie viele ${wer} haben „${kat[i2]}“ gewählt?`, `${werte[i2]}`],
        [`Was wurde am häufigsten genannt?`, kat[imax]],
        [`Wie viele ${wer} mehr haben „${kat[i1]}“ als „${kat[i2]}“?`, `${werte[i1]} − ${werte[i2]} = ${werte[i1] - werte[i2]}`],
        [`Wie viele ${wer} sind es insgesamt?`, `${summe}`],
      ];
      if (t.wer === "Tage") fr[0][0] = `An wie vielen Tagen war es „${kat[i2]}“?`, fr[2][0] = `Wie viele Tage mehr war es „${kat[i1]}“ als „${kat[i2]}“?`;
      void imin;
      fr.forEach(([f, a], k) => {
        const s = satz(`${k + 1}. ${f}`, { w: c.w, size: c.size * .95, fam: c.fam, y0: y }); svg += s.svg; y += s.h + .5;
        const Lz = linien(c, 1, c.w - 6); svg += g(y, Lz.svg + (c.loes ? AB.loesAufLinien(a, Lz, c.lin, { ...c, w: c.w - 6 }) : ""), 6); y += Lz.h + 1.5;
      });
      const s = satz(`Was fällt dir noch auf? Schreibe eine eigene Frage ${d.modus === "strichliste" ? "zur Tabelle" : "zum Diagramm"}.`, { w: c.w, size: c.size * .95, fam: c.fam, y0: y }); svg += s.svg; y += s.h + .5;
      const Lz = linien(c, 2, c.w - 6); svg += g(y, Lz.svg, 6); y += Lz.h; br.push(y - 1);
    }
    return { h: y, svg, br };
  },
});

/* =====================================================================
   Zufall – sicher, möglich, unmöglich; wahrscheinlich; Würfelexperiment
   ===================================================================== */
const FARBEN = { rot: ["#e5484d", "rot"], blau: ["#3b82f6", "blau"], gelb: ["#facc15", "gelb"], gruen: ["#22a35a", "grün"] };
const ZUF_ANW = { saeckchen: "Du ziehst ohne hinzusehen eine Kugel. Kreuze an.", rad: "Das Glücksrad wird gedreht. Kreuze an.", gestalten: "Male so an, dass alle Aussagen stimmen.", wuerfeln: "Würfle 30-mal. Mache eine Strichliste." };
function zufGen(d) {
  const farben = mischen(Object.keys(FARBEN)).slice(0, z(2, 3));
  const anz = farben.map(() => z(1, d.modus === "rad" ? 4 : 5)); if (new Set(anz).size === 1) anz[0]++;
  d.farben = farben; d.anz = anz; d.fehlt = Object.keys(FARBEN).find(f => !farben.includes(f));
  const max = anz.indexOf(Math.max(...anz)), min = anz.indexOf(Math.min(...anz));
  const f = (k) => FARBEN[k][1];
  d.bedingung = wahl([
    [`${gross(f(farben[0]))} ist am wahrscheinlichsten.`, `${gross(f(d.fehlt))} ist unmöglich.`],
    [`${gross(f(farben[0]))} und ${f(farben[1])} sind gleich wahrscheinlich.`, `${gross(f(farben[2] || d.fehlt))} ist am unwahrscheinlichsten.`],
    [`Es ist sicher, dass du nicht ${f(d.fehlt)} bekommst.`, `${gross(f(farben[1]))} ist wahrscheinlicher als ${f(farben[0])}.`],
  ]);
  void max; void min;
}
function zufAussagen(d) {
  const ges = d.anz.reduce((a, b) => a + b, 0), out = [];
  const name = d.modus === "rad" ? "Das Rad bleibt auf" : "Du ziehst eine", suf = d.modus === "rad" ? "stehen" : "Kugel";
  d.farben.forEach((f, i) => out.push([`${name} ${FARBEN[f][1]}${d.modus === "rad" ? "" : "e"} ${suf}.`.replace("auf rot ", "auf Rot ").replace("auf blau ", "auf Blau ").replace("auf gelb ", "auf Gelb ").replace("auf grün ", "auf Grün "), d.anz[i] === ges ? "sicher" : "möglich"]));
  out.push([`${name} ${FARBEN[d.fehlt][1]}${d.modus === "rad" ? "" : "e"} ${suf}.`.replace(/auf (\w)/, (m, b) => "auf " + b.toUpperCase()), "unmöglich"]);
  out.push([d.modus === "rad" ? "Das Rad bleibt auf einem bunten Feld stehen." : "Du ziehst eine Kugel.", "sicher"]);
  return out;
}
const kugelnSvg = (cx, cy, farben, anz, leer) => {
  let s = `<path d="M${r2(cx - 16)} ${r2(cy - 6)}Q${r2(cx - 20)} ${r2(cy + 18)} ${r2(cx)} ${r2(cy + 19)}Q${r2(cx + 20)} ${r2(cy + 18)} ${r2(cx + 16)} ${r2(cy - 6)}Q${r2(cx)} ${r2(cy - 10)} ${r2(cx - 16)} ${r2(cy - 6)}Z" fill="#f4ede0" stroke="#7a6a52" stroke-width=".45"/>` + S.pfad(`M${r2(cx - 9)} ${r2(cy - 9)}q9 -5 18 0`, { farbe: "#7a6a52", d: .5 });
  const alle = leer ? Array(8).fill(null) : farben.flatMap((f, i) => Array(anz[i]).fill(f));
  const pos = mischen(alle.map((_, i) => i));
  alle.forEach((f, i) => { const k = pos[i], r = 3, xx = cx - 11 + (k % 4) * 7.3 + (Math.floor(k / 4) % 2) * 1.5, yy = cy - 1 + Math.floor(k / 4) * 6.2; if (yy > cy + 16) return; s += S.kreis(xx, yy, r, { fill: f ? FARBEN[f][0] : "#fff", farbe: f ? "#333" : "#9aa6b2", d: .3 }); });
  return s;
};
const radSvg = (cx, cy, r, felder) => {
  let s = ""; const n = felder.length;
  felder.forEach((f, i) => { const a1 = -Math.PI / 2 + i * 2 * Math.PI / n, a2 = a1 + 2 * Math.PI / n; s += `<path d="M${r2(cx)} ${r2(cy)}L${r2(cx + r * Math.cos(a1))} ${r2(cy + r * Math.sin(a1))}A${r} ${r} 0 0 1 ${r2(cx + r * Math.cos(a2))} ${r2(cy + r * Math.sin(a2))}Z" fill="${f ? FARBEN[f][0] : "#fff"}" stroke="#333" stroke-width=".35"/>`; });
  return s + S.kreis(cx, cy, 1.4, { fill: "#333", farbe: "none" }) + `<path d="M${r2(cx)} ${r2(cy - r - 4)}l-2 -3h4z" fill="#333"/>`;
};
baustein("zufall", {
  name: "Zufall", kat: "mathe", such: "sicher möglich unmöglich wahrscheinlich glücksrad würfel kugeln säckchen zufall",
  ic: "M5 5h14v14H5zM9 9h.01M15 15h.01M15 9h.01M9 15h.01",
  neu: () => ({ anw: ZUF_ANW.saeckchen, modus: "saeckchen" }),
  anw: ZUF_ANW.saeckchen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["saeckchen", "Kugeln im Säckchen"], ["rad", "Glücksrad"], ["gestalten", "Selbst gestalten"], ["wuerfeln", "Würfelexperiment"]], gen: true }, { t: "wuerfel", wenn: d => d.modus !== "wuerfeln" }],
  gen(d) { zufGen(d); if (!d.anw || Object.values(ZUF_ANW).includes(d.anw)) d.anw = ZUF_ANW[d.modus] || ZUF_ANW.saeckchen; },
  render(d, c) {
    if (!d.farben) zufGen(d);
    const o = { fam: c.fam, size: c.size };
    let y = 0, svg = "";
    if (d.modus === "wuerfeln") {
      const s = satz("Was vermutest du: Welche Augenzahl kommt am häufigsten?", { w: c.w, size: c.size, fam: c.fam }); svg += s.svg; y += s.h;
      const L1 = linien(c, 1); svg += g(y, L1.svg); y += L1.h + 3;
      const zh = 9, sp = [txtBreite("Augenzahl", { ...o, size: c.size * .85, b: true }) + 5, Math.min(80, c.w - 60), 22]; let xx = 0;
      ["Augenzahl", "Strichliste", "Anzahl"].forEach((n, i) => { svg += S.rect(xx, y, sp[i], zh, { fill: "#eef1f4", d: .35 }) + txt(xx + sp[i] / 2, y + 6, n, { ...o, size: c.size * .85, b: true, anchor: "mitte" }); xx += sp[i]; });
      for (let a = 1; a <= 6; a++) { const yy = y + zh * a; xx = 0; sp.forEach(w => { svg += S.rect(xx, yy, w, zh, { d: .3 }); xx += w; }); svg += S.rect(sp[0] / 2 - 3.2, yy + 1.3, 6.4, 6.4, { d: .35, rx: 1 }); const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[a]; for (const [px, py] of P) svg += S.kreis(sp[0] / 2 + px * 1.8, yy + 4.5 + py * 1.8, .55, { fill: FARBE.tinte, farbe: "none" }); }
      y += zh * 7 + 4;
      const s2 = satz("Vergleiche mit deiner Vermutung. Was stellst du fest?", { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s2.svg; y += s2.h;
      const L2 = linien(c, 2); svg += g(y, L2.svg); y += L2.h;
      return { h: y, svg, br: [y] };
    }
    if (d.modus === "gestalten") {
      const s = satz([{ t: "Bedingungen:", b: true }], { w: c.w, size: c.size, fam: c.fam }); svg += s.svg; y += s.h;
      d.bedingung.forEach(b => { const t = satz("• " + b, { w: c.w - 64, size: c.size, fam: c.fam, y0: y }); svg += t.svg; y += t.h; });
      const felder = Array(8).fill(null);
      svg += radSvg(c.w - 30, 30, 22, felder) + txt(c.w - 30, 60, "Glücksrad", { ...o, size: c.size * .8, anchor: "mitte", farbe: FARBE.grau });
      y = Math.max(y + 4, 64);
      const s2 = satz("Erkläre, warum dein Glücksrad passt.", { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s2.svg; y += s2.h;
      const L2 = linien(c, 2); svg += g(y, L2.svg); y += L2.h;
      return { h: y, svg, br: [y] };
    }
    // Säckchen oder Glücksrad + Tabelle „sicher – möglich – unmöglich“
    const bild = 48;
    if (d.modus === "rad") { const felder = mischen(d.farben.flatMap((f, i) => Array(d.anz[i]).fill(f))); if (!d.felder || d.felder.length !== felder.length) d.felder = felder; svg += radSvg(bild / 2, 30, 21, d.felder); }
    else svg += kugelnSvg(bild / 2, 18, d.farben, d.anz);
    const aus = zufAussagen(d), x0 = bild + 6, sw = 17, tw = c.w - x0 - 3 * sw, zh = 8.2;
    ["sicher", "möglich", "unmöglich"].forEach((n, i) => { svg += txt(x0 + tw + sw * (i + .5), 5, n, { ...o, size: c.size * .72, b: true, anchor: "mitte" }); });
    aus.forEach(([a, l], i) => {
      const yy = 7 + i * zh;
      svg += S.linie(x0, yy, c.w, yy, { d: .2, farbe: "#c4ccd4" });
      const s = satz(a, { w: tw - 2, size: c.size * .88, fam: c.fam, x0, y0: yy + .4, lh: 1.15 }); svg += s.svg;
      ["sicher", "möglich", "unmöglich"].forEach((n, k) => { const bx = x0 + tw + sw * (k + .5) - 2; svg += S.rect(bx, yy + 2.1, 4, 4, { d: .3, rx: .5 }); if (c.loes && n === l) svg += `<path d="M${r2(bx + .7)} ${r2(yy + 4.1)}l1.1 1.2 2-2.6" fill="none" stroke="${L}" stroke-width=".5"/>`; });
    });
    y = Math.max(d.modus === "rad" ? 56 : 50, 7 + aus.length * zh + 3);
    const fx = d.farben[d.anz.indexOf(Math.max(...d.anz))];
    const s2 = satz(`Welche Farbe ${d.modus === "rad" ? "kommt" : "ziehst du"} am wahrscheinlichsten? Begründe.`, { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s2.svg; y += s2.h;
    const L2 = linien(c, 2); svg += g(y, L2.svg + (c.loes ? AB.loesAufLinien(d.modus === "rad" ? `${gross(FARBEN[fx][1])}, weil es die meisten Felder hat.` : `${gross(FARBEN[fx][1])}, weil es davon die meisten Kugeln gibt.`, L2, c.lin, c) : "")); y += L2.h;
    return { h: y, svg, br: [y] };
  },
});

/* =====================================================================
   Würfelgebäude – Schrägbild und Bauplan (Raumvorstellung)
   ===================================================================== */
const WG_ANW = { bauplan: "Schreibe den Bauplan.", bauen: "Baue das Würfelgebäude nach dem Bauplan. Wie viele Würfel brauchst du?", zaehlen: "Wie viele Würfel sind es?" };
/* Höhen so, dass im Schrägbild alle Würfel erkennbar sind: hintere Stapel nie niedriger als die davor */
function wgGen(d) {
  const n = +d.feld || 3, min = d.stufe === "knifflig" ? 9 : n === 2 ? 4 : 6, max = d.stufe === "leicht" ? 8 : 14, hmax = d.stufe === "leicht" ? 2 : 3;
  for (let t = 0; t < 500; t++) {
    const h = Array.from({ length: n }, () => Array(n).fill(0));
    for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) h[r][s] = z(0, r ? h[r - 1][s] : hmax);
    const sum = h.flat().reduce((a, b) => a + b, 0), voll = h.flat().filter(Boolean).length;
    // zusammenhängend über die Grundfläche (keine schwebenden Inseln)
    const besucht = new Set(), start = h.flat().findIndex(Boolean); if (start < 0) continue;
    const stapel = [[Math.floor(start / n), start % n]];
    while (stapel.length) { const [r, s0] = stapel.pop(), k = r * n + s0; if (besucht.has(k) || !h[r]?.[s0]) continue; besucht.add(k); stapel.push([r + 1, s0], [r - 1, s0], [r, s0 + 1], [r, s0 - 1]); }
    if (sum >= min && sum <= max && voll >= n && besucht.size === voll) return h;
  }
  return n === 2 ? [[2, 2], [1, 0]] : [[3, 2, 2], [2, 1, 0], [1, 0, 0]];
}
/* Schrägbild (Kavalierprojektion wie im Schulbuch): Zeile 0 = hinten, Spalte 0 = links */
function wgSvg(h, k, farbe = "#dbe7f7") {
  const n = h.length, dx = k * .42, dy = k * .42, hmax = Math.max(1, ...h.flat());
  const P = (s, r, zz) => [s * k + (n - 1 - r) * dx, (hmax - zz) * k + r * dy];
  const wuerfel = [];
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) for (let zz = 0; zz < h[r][s]; zz++) wuerfel.push([s, r, zz]);
  wuerfel.sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[0] - b[0]);
  const poly = (pts, f) => `<path d="M${pts.map(p => r2(p[0]) + " " + r2(p[1])).join("L")}Z" fill="${f}" stroke="#2f3a46" stroke-width=".3" stroke-linejoin="round"/>`;
  let svg = "";
  for (const [s, r, zz] of wuerfel) {
    const [x, y] = P(s, r, zz + 1); // vordere obere linke Ecke
    svg += poly([[x, y], [x + dx, y - dy], [x + k + dx, y - dy], [x + k, y]], "#fff")
      + poly([[x + k, y], [x + k + dx, y - dy], [x + k + dx, y + k - dy], [x + k, y + k]], "#a9c2e6")
      + poly([[x, y], [x + k, y], [x + k, y + k], [x, y + k]], farbe);
  }
  return { svg, w: n * k + n * dx, h: hmax * k + n * dy, y0: -dy };
}
function bauplanSvg(h, k, o) {
  const n = h.length; let svg = "";
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) {
    svg += S.rect(s * k, r * k, k, k, { d: .35, farbe: FARBE.tinte });
    if (o.zeige || o.loes) { const v = h[r][s]; if (o.zeige || v) svg += txt(s * k + k / 2, r * k + k * .68, String(v), { fam: o.fam, size: k * .55 / PT, anchor: "mitte", farbe: o.zeige ? FARBE.tinte : L }); }
  }
  return svg + txt(n * k / 2, n * k + 4.2, "vorne", { fam: "Andika", size: 8, anchor: "mitte", farbe: FARBE.grau });
}
baustein("wuerfelbau", {
  name: "Würfelgebäude", kat: "mathe", such: "würfel bauplan schrägbild raumvorstellung geometrie bauen",
  ic: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
  neu: () => ({ anw: WG_ANW.bauplan, modus: "bauplan", feld: "3", n: 3, stufe: "mittel" }),
  anw: WG_ANW.bauplan,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["bauplan", "Bauplan schreiben"], ["bauen", "Nach Bauplan bauen"], ["zaehlen", "Würfel zählen"]], gen: true },
    { t: "wahl", k: "feld", l: "Grundfläche", o: [["2", "2 × 2"], ["3", "3 × 3"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 6, gen: true }, { t: "wuerfel" }],
  gen(d) { d.geb = Array.from({ length: d.n }, () => wgGen(d)); if (!d.anw || Object.values(WG_ANW).includes(d.anw)) d.anw = WG_ANW[d.modus] || WG_ANW.bauplan; },
  render(d, c) {
    if (!d.geb || d.geb.length !== d.n || d.geb[0].length !== (+d.feld || 3)) this.gen(d);
    const k = 7.5, n = +d.feld || 3, zw = Math.max(n * k * 1.74 + 4, n * 9 + 4), R = AB.raster(d.geb.length, c.w, zw, 6), pro = R.sp, sp = R.zw, ga = c.w > sp * pro ? (c.w - sp * pro) / Math.max(1, pro - 1) : 6;
    let svg = "", y = 0; const br = [];
    for (let i = 0; i < d.geb.length; i += pro) {
      let hz = 0;
      d.geb.slice(i, i + pro).forEach((h, j) => {
        const x0 = j * (sp + ga), sum = h.flat().reduce((a, b) => a + b, 0);
        svg += nrKreis(x0 + 2.6, y + 2.8, i + j + 1, { size: c.size });
        let yy = y + 6;
        const zeigGeb = d.modus !== "bauen" || c.loes;
        if (zeigGeb) { const W = wgSvg(h, k); svg += g(yy - W.y0, W.svg, x0 + (sp - W.w) / 2); yy += W.h - W.y0 + 3; }
        if (d.modus !== "zaehlen") { const bk = 9; svg += g(yy, bauplanSvg(h, bk, { zeige: d.modus === "bauen", loes: c.loes, fam: c.fam }), x0 + (sp - n * bk) / 2); yy += n * bk + 7; }
        const lab = "Würfel: "; svg += txt(x0 + 4, yy + 4.5, lab, { fam: c.fam, size: c.size * .9 }) + antwort(x0 + 4 + txtBreite(lab, { fam: c.fam, size: c.size * .9 }), yy + 5, 12, c.loes ? sum : null, c);
        hz = Math.max(hz, yy + 8 - y);
      });
      y += hz + 4; br.push(y - 1);
    }
    return { h: y - 4, svg, br };
  },
});

/* =====================================================================
   Muster und Folgen – Formenmuster, Zahlenfolgen, wachsende Muster
   ===================================================================== */
const MU_ANW = { formen: "Setze das Muster fort.", zahlen: "Setze die Zahlenfolge fort. Schreibe die Regel auf.", fehler: "Finde den Fehler in der Zahlenfolge.", wachsend: "Wie geht das Muster weiter? Zeichne die nächste Figur." };
const FORM = ["kreis", "dreieck", "quadrat", "stern"], FFARBE = ["#3b82f6", "#e5484d", "#facc15", "#22a35a"];
const formSvg = (art, cx, cy, r, f) => art === "kreis" ? S.kreis(cx, cy, r, { fill: f, farbe: "#333", d: .3 }) : art === "dreieck" ? `<path d="M${r2(cx)} ${r2(cy - r)}L${r2(cx + r)} ${r2(cy + r * .85)}L${r2(cx - r)} ${r2(cy + r * .85)}Z" fill="${f}" stroke="#333" stroke-width=".3"/>` : art === "quadrat" ? S.rect(cx - r * .85, cy - r * .85, r * 1.7, r * 1.7, { fill: f, farbe: "#333", d: .3 }) : AB.stern(cx, cy, r, f, "#333");
function folgeGen(art) {
  const typ = wahl(art === "fehler" ? ["plus", "minus", "doppel", "wachs"] : ["plus", "minus", "doppel", "wachs", "wechsel"]);
  let f;
  if (typ === "plus") { const s = z(1, 20), k = wahl([2, 3, 4, 5, 10, 25]); f = { a: Array.from({ length: 8 }, (_, i) => s + k * i), regel: `immer + ${k}` }; }
  else if (typ === "minus") { const k = wahl([2, 3, 4, 5, 10]), s = k * 8 + z(1, 30); f = { a: Array.from({ length: 8 }, (_, i) => s - k * i), regel: `immer − ${k}` }; }
  else if (typ === "doppel") { const s = z(1, 3); f = { a: Array.from({ length: 8 }, (_, i) => s * 2 ** i), regel: "immer das Doppelte" }; }
  else if (typ === "wachs") { const s = z(1, 10); let x = s; f = { a: Array.from({ length: 8 }, (_, i) => (i ? (x += i) : x)), regel: "+1, +2, +3, … (immer eins mehr)" }; }
  else { const p = wahl([3, 4, 5]), m = z(1, p - 1), s = z(5, 20); let x = s; f = { a: Array.from({ length: 8 }, (_, i) => (i ? (x += i % 2 ? p : -m) : x)), regel: `abwechselnd + ${p} und − ${m}` }; }
  return f;
}
/* wachsende Plättchenmuster: Figur n → Punkte */
const WACHS = {
  treppe: { name: "Treppe", n: k => k * (k + 1) / 2, pkt: k => { const p = []; for (let r = 0; r < k; r++) for (let s = 0; s <= r; s++) p.push([s, r]); return p; } },
  quadrat: { name: "Quadrat", n: k => k * k, pkt: k => { const p = []; for (let r = 0; r < k; r++) for (let s = 0; s < k; s++) p.push([s, r]); return p; } },
  winkel: { name: "Winkel", n: k => 2 * k - 1, pkt: k => { const p = [[0, k - 1]]; for (let i = 1; i < k; i++) p.push([0, k - 1 - i], [i, k - 1]); return p; } },
  doppelreihe: { name: "Doppelreihe", n: k => 2 * k, pkt: k => { const p = []; for (let s = 0; s < k; s++) p.push([s, 0], [s, 1]); return p; } },
  kreuz: { name: "Kreuz", n: k => 4 * k - 3, pkt: k => { const p = [[k - 1, k - 1]]; for (let i = 1; i < k; i++) p.push([k - 1 - i, k - 1], [k - 1 + i, k - 1], [k - 1, k - 1 - i], [k - 1, k - 1 + i]); return p; } },
};
baustein("muster", {
  name: "Muster und Folgen", kat: "mathe", such: "muster folge zahlenfolge regel fortsetzen wachsend plättchen figuren formen",
  ic: "M4 12h.01M8 12h.01M12 9l3 5H9zM18 10h3v3h-3z",
  neu: () => ({ anw: MU_ANW.formen, modus: "formen", n: 4, wachs: "treppe" }),
  anw: MU_ANW.formen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["formen", "Formenmuster"], ["zahlen", "Zahlenfolge"], ["fehler", "Fehler finden"], ["wachsend", "Wachsendes Muster"]], gen: true },
    { t: "wahl", k: "wachs", l: "Muster", o: Object.entries(WACHS).map(([k, v]) => [k, v.name]), wenn: d => d.modus === "wachsend" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true, wenn: d => d.modus !== "wachsend" }, { t: "wuerfel", wenn: d => d.modus !== "wachsend" }],
  gen(d) {
    if (d.modus === "formen") d.reihen = Array.from({ length: d.n }, () => { const kern = wahl(["AB", "ABB", "ABC", "AABB", "ABCB", "AAB"]), arten = mischen(FORM).slice(0, 3), farben = mischen(FFARBE).slice(0, 3), farbig = Math.random() < .5; return { kern, el: [0, 1, 2].map(i => [arten[farbig ? 0 : i], farben[i]]) }; });
    else d.reihen = Array.from({ length: d.n }, () => { const f = folgeGen(d.modus); if (d.modus === "fehler") { const i = z(2, 6); f.fi = i; f.falsch = f.a[i] + wahl([-2, -1, 1, 2, 10]); } return f; });
    if (!d.anw || Object.values(MU_ANW).includes(d.anw)) d.anw = MU_ANW[d.modus] || MU_ANW.formen;
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    if (d.modus === "wachsend") {
      const m = WACHS[d.wachs] || WACHS.treppe, k = 4.6, figW = Math.min(k * 7 + 4, (c.w - 18) / 4);
      for (let f = 1; f <= 4; f++) {
        const x0 = (f - 1) * (figW + 6);
        svg += txt(x0 + figW / 2, y + 4, `Figur ${f}`, { ...o, size: c.size * .8, anchor: "mitte", farbe: FARBE.grau });
        if (f === 4) svg += S.rect(x0, y + 6, figW, figW, { d: .3, strich: "1.2 1", rx: 1.5 });
        if (f < 4 || c.loes) { const pk = m.pkt(f), mx = Math.max(...pk.map(p => p[0])), my = Math.max(...pk.map(p => p[1])); for (const [px, py] of pk) svg += S.kreis(x0 + figW / 2 + (px - mx / 2) * k, y + 6 + figW / 2 + (py - my / 2) * k, k * .38, { fill: f < 4 ? "#3b82f6" : L, farbe: "none" }); }
      }
      y += figW + 10;
      const zh = 8, sw = Math.min(16, (c.w - 24) / 6); svg += S.rect(0, y, 24, zh, { fill: "#eef1f4", d: .3 }) + txt(2, y + 5.6, "Figur", { ...o, size: c.size * .85, b: true }) + S.rect(0, y + zh, 24, zh, { fill: "#eef1f4", d: .3 }) + txt(2, y + zh + 5.6, "Plättchen", { ...o, size: c.size * .85, b: true });
      [1, 2, 3, 4, 5, 10].forEach((f, i) => { const x = 24 + i * sw; svg += S.rect(x, y, sw, zh, { d: .3 }) + S.rect(x, y + zh, sw, zh, { d: .3 }) + txt(x + sw / 2, y + 5.6, String(f), { ...o, anchor: "mitte" }); if (f <= 3) svg += txt(x + sw / 2, y + zh + 5.6, String(m.n(f)), { ...o, anchor: "mitte" }); else if (c.loes) svg += txt(x + sw / 2, y + zh + 5.6, String(m.n(f)), { ...o, anchor: "mitte", farbe: L }); });
      y += 2 * zh + 4;
      const s = satz("Wie hast du die Anzahl für Figur 10 herausgefunden? Erkläre.", { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s.svg; y += s.h;
      const Lz = linien(c, 2); svg += g(y, Lz.svg); y += Lz.h;
      return { h: y, svg, br: [y] };
    }
    if (!d.reihen || d.reihen.length !== d.n || (d.modus === "formen") !== !!d.reihen[0]?.kern) this.gen(d);
    if (d.modus === "formen") {
      const r = 2.8, st = 8.2, anzahl = Math.floor((c.w - 2) / st);
      d.reihen.forEach((rh, i) => {
        const folge = Array.from({ length: anzahl }, (_, k) => rh.el["ABC".indexOf(rh.kern[k % rh.kern.length])]), sicht = Math.min(anzahl - 4, rh.kern.length * 2 + 1);
        folge.forEach(([art, f], k) => { const cx = 1 + st * k + st / 2; if (k < sicht) svg += formSvg(art, cx, y + 5, r, f); else { svg += S.rect(cx - st / 2 + .6, y + .6, st - 1.2, 8.8, { d: .25, farbe: "#c4ccd4", rx: 1 }); if (c.loes) svg += `<g opacity=".55">${formSvg(art, cx, y + 5, r, f)}</g>`; } });
        y += 13; br.push(y - 1);
      });
      return { h: y - 3, svg, br };
    }
    const kw = Math.min(16, (c.w - 4) / 8);
    d.reihen.forEach((f, i) => {
      const zeigen = d.modus === "fehler" ? 8 : 4;
      f.a.forEach((v, k) => {
        const x = k * kw; svg += S.rect(x, y, kw - 2, 8, { d: .3, rx: 1 });
        if (k < zeigen) { const wert = d.modus === "fehler" && k === f.fi ? f.falsch : v; svg += txt(x + (kw - 2) / 2, y + 5.6, zahl(wert), { ...o, size: c.size * (String(wert).length > 3 ? .8 : .95), anchor: "mitte" }); if (c.loes && d.modus === "fehler" && k === f.fi) svg += S.kreis(x + (kw - 2) / 2, y + 4, 4.6, { farbe: L, d: .45 }) + txt(x + (kw - 2) / 2, y + 12.8, zahl(v), { ...o, size: c.size * .8, anchor: "mitte", farbe: L }); }
        else if (c.loes) svg += txt(x + (kw - 2) / 2, y + 5.6, zahl(v), { ...o, size: c.size * (String(v).length > 3 ? .8 : .95), anchor: "mitte", farbe: L });
      });
      y += d.modus === "fehler" ? 15 : 10;
      if (d.modus === "zahlen") { const lab = "Regel: "; svg += txt(0, y + 4, lab, { ...o, size: c.size * .9, farbe: FARBE.grau }); svg += antwort(txtBreite(lab, { ...o, size: c.size * .9 }) + 1, y + 4.6, Math.min(80, c.w - 20), c.loes ? f.regel : null, c); y += 9; }
      y += 3; br.push(y - 1);
    });
    return { h: y - 3, svg, br };
  },
});

/* Schwierigkeitsstufen */
Object.assign(AB.B.rechenstrich, { stufen: { leicht: { bis: "100", op: "+", strategie: "schritt" }, mittel: { bis: "100", op: "±", strategie: "gemischt" }, knifflig: { bis: "1000", op: "±", strategie: "gemischt", modus: "wege" } } });
Object.assign(AB.B.sachaufgabe, { stufen: { leicht: { bis: "20", modus: "loesen", schema: true }, mittel: { bis: "100", modus: "frage" }, knifflig: { bis: "1000", modus: "zuviel" } } });
Object.assign(AB.B.daten, { stufen: { leicht: { kategorien: 3, max: "5" }, mittel: { kategorien: 4, max: "10" }, knifflig: { kategorien: 5, max: "20" } } });
Object.assign(AB.B.wuerfelbau, { stufen: { leicht: { feld: "2", stufe: "leicht" }, mittel: { feld: "3", stufe: "mittel" }, knifflig: { feld: "3", stufe: "knifflig" } } });
// Forscherfrage wie bei den anderen Mathe-Bausteinen
for (const typ of ["rechenstrich", "wuerfelbau", "muster"]) {
  const def = AB.B[typ], orig = def.render;
  if (!def.f.some(f => f.k === "frage")) { const w = def.f.findIndex(f => f.t === "wuerfel"); def.f.splice(w < 0 ? def.f.length : w, 0, ...AB.FRAGE_FELDER()); }
  def.render = function (d, c) { const r = orig.call(this, d, c), f = AB.forscher(d, c, r.h); return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...(r.br || []), r.h, ...f.br] } : r; };
}
AB.wuerfelGen = wgGen; AB.wuerfelSvg = wgSvg;
})();
