/* Arbeitsblatt – weitere Mathe-Bausteine: Rechenstrich, Sachaufgabe, Daten, Zufall, Würfelgebäude, Muster
   Ausgerichtet an den Leitideen der Bildungsstandards und den Merkmalen guter Aufgaben (PIKAS):
   prozessbezogen, auf mehreren Niveaus lösbar, mit Raum für Eigenproduktionen und Begründungen. */
(() => {
"use strict";
/* feste Texte auf dem Blatt – übersetzt in der Blattsprache (tools/sprachen_pruefen.py prüft sie) */
AB.festeTexte = [...(AB.festeTexte || []), "Welcher Weg ist für dich geschickter? Begründe.", "Was vermutest du: Welche Augenzahl kommt am häufigsten?", "Vergleiche mit deiner Vermutung. Was stellst du fest?", "Erkläre, warum dein Glücksrad passt.", "Wie hast du die Anzahl für Figur 10 herausgefunden? Erkläre.", "Unsere Frage:"];
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, wahl, baustein, lineatur } = AB;
const L = FARBE.loes;
const zahl = n => { const s = Math.abs(n).toString(); return (n < 0 ? "−" : "") + (s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s); };
const linien = (c, n, w = c.w) => lineatur(c.lin, w, Math.max(1, n));
const g = (y, inner, x = 0) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const nrKreis = (x, y, n, c) => txt(x - 2.4, y + 1.4, AB.teilName(n - 1), { fam: AB.bs(), size: c.size * .78, b: true, farbe: "#3b4652" });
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
/* eigene oder auf dem Blatt geänderte Aufgabe: Strategie wie eingestellt (Ergänzen nur beim Minus) */
function rsEigen(d, zs, op) {
  if (zs.length !== 2 || (op !== "+" && op !== "−")) return "Am Rechenstrich nur Plus und Minus mit zwei Zahlen";
  const [a, b] = zs, minus = op === "−";
  if (!(a > 0 && b > 0)) return "Bitte Zahlen größer als 0";
  if (minus && a <= b) return "Beim Minus muss die erste Zahl größer sein";
  if (a > 100000 || b > 100000) return "Höchstens 100 000";
  let st = d.strategie === "gemischt" ? wahl(minus ? ["schritt", "ergaenzen", "hilfs"] : ["schritt", "hilfs"]) : d.strategie || "schritt";
  if (st === "ergaenzen" && !minus) st = "schritt";
  if (st === "hilfs" && b % 10 === 0) st = "schritt";
  return { a, b, minus, st };
}
/* Sprünge einer Aufgabe: Startzahl, Sprünge (mit Vorzeichen), Ziel */
function rsSpruenge(it, st = it.st) {
  const { a, b, minus } = it, sp = [];
  if (st === "ergaenzen" && minus) {
    let x = b; const ziel = a;
    if (x % 10) { const n = Math.min(10 - x % 10, ziel - x); sp.push(n); x += n; }
    /* stellengerecht: bis zum Zehner, bis zum Hunderter, ganze Hunderter, Zehner, Einer */
    const spring = n => { if (n > 0) { sp.push(n); x += n; } };
    if (x % 100 && Math.ceil(x / 100) * 100 <= ziel) spring(100 - x % 100);
    spring(Math.floor((ziel - x) / 100) * 100); spring(Math.floor((ziel - x) / 10) * 10); spring(ziel - x);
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
  aufgabeSetzen(d, i, neu) { const a = AB.leseAufgabe(neu); if (!a) return "Bitte so schreiben: 34 + 28"; const it = rsEigen(d, a.zs, a.op); if (typeof it === "string") return it; d.items[i] = it; return true; },
  eigen: {
    titel: "Eigene Aufgaben", modusK: "modus", ohne: ["n", "bis"],
    felder: [{ k: "eigRs", l: "Eigene Aufgaben", z: 4, beispiel: "34 + 28\n72 − 35\n56 + 39", platzhalter: "je Zeile eine Aufgabe" }],
    hinweis: d => d.modus === "wege" ? "Plus oder Minus, höchstens drei Aufgaben" : "Plus oder Minus",
    apply(d) { const fehl = [], ok = []; for (const z0 of AB.eLesen.eZeilen(d.eigRs)) { const a = AB.leseAufgabe(z0), it = a && rsEigen(d, a.zs, a.op); if (it && typeof it !== "string") ok.push(it); else fehl.push(z0); } d.items = d.modus === "wege" ? ok.slice(0, 3) : ok; return fehl; },
  },
  gen(d) { d.items = Array.from({ length: d.modus === "wege" ? Math.min(d.n, 3) : d.n }, () => rsAufgabe(d)); if (!d.anw || Object.values(RS_ANW).includes(d.anw)) d.anw = RS_ANW[d.modus] || RS_ANW.leer; },
  render(d, c) {
    if (!d.items || (!d.eigenAn && d.items.length !== (d.modus === "wege" ? Math.min(d.n, 3) : d.n))) this.gen(d);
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
        AB.txMeta({ frei: true, aufgabe: i }); svg += txt(8, y + 4.6, aufg, o); AB.txMeta(null); svg += antwort(8 + txtBreite(aufg, o) + 1, y + 5.2, 16, c.loes ? zahl(j.erg) : null, c);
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
        AB.txMeta({ frei: true, aufgabe: i }); svg += txt(8, y + 4.6, aufg, o); AB.txMeta(null); svg += antwort(8 + txtBreite(aufg, o) + 1, y + 5.2, 16, c.loes ? zahl(j.erg) : null, c);
        const s = rsStrich(c.w, j, { zeige: c.loes, fam: c.fam, size: c.size, farbe: L, nurLoes: true });
        svg += g(y + 5, s.svg); y += 5 + s.h + 3;
      }
      br.push(y - 1);
    });
    if (d.modus === "wege") {
      const t = AB.kopfSprache("Welcher Weg ist für dich geschickter? Begründe.", null, { w: c.w, size: c.size, fam: c.fam, y0: y + 1 }, c), Lz = linien(c, 2);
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
    if (br.length > 1) svg += `<rect data-bsp="1" x="0" y="0" width="${r2(c.w)}" height="${r2(br[0])}" fill="none" stroke="none"/>`; // Beispiel = ganze erste Sachaufgabe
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
const DATEN_LESEN_OHNE = "Lies das Diagramm.";
function datenGen(d) {
  const t = DATEN.find(x => x.id === d.thema) || DATEN[0], n = Math.min(+d.kategorien || 4, t.kat.length), max = +d.max || 10;
  /* genau ein häufigster Wert; bei Tagen höchstens so viele, wie der Monat hat */
  const tage = t.wer === "Tage", hi = tage ? Math.min(max, 30 - (n - 1)) : max;
  let werte;
  for (let v = 0; v < 500; v++) {
    werte = Array.from({ length: n }, () => z(1, hi));
    const top = Math.max(...werte);
    if (werte.filter(x => x === top).length === 1 && (!tage || werte.reduce((a, b) => a + b) <= 30)) break;
  }
  d.werte = werte; d.kat = t.kat.slice(0, n);
}
const strichSvg = (x, y, n, farbe = FARBE.tinte) => { let s = "", xx = x; for (let i = 0; i < n; i++) { const im = i % 5; if (im === 4) { s += S.linie(xx - 4 * 1.6 - .8, y + 4.2, xx + .4, y + .4, { d: .4, farbe }); xx += 2.4; } else { s += S.linie(xx, y, xx, y + 4.6, { d: .4, farbe }); xx += 1.6; } } return s; };
function diagrammSvg(c, kat, werte, o) {
  const max = Math.max(o.skalaMax || 0, ...werte.map(v => v || 0)), schritt = max > 12 ? 2 : 1, top = Math.ceil(max / schritt) * schritt + (o.leer ? schritt : 0);
  const links = 9, unten = 12, hoch = o.h || 58, breite = Math.min(c.w - links - 2, kat.length * 22), ky = hoch / top, sw = breite / kat.length;
  let svg = "";
  for (let v = 0; v <= top; v += schritt) { const yy = hoch - v * ky; svg += S.linie(links, yy, links + breite, yy, { d: v ? .15 : .4, farbe: v ? "#c4ccd4" : FARBE.tinte }) + txt(links - 1.6, yy + 1.2, String(v), { fam: AB.bs(), size: 7.5, anchor: "rechts", farbe: FARBE.grau }); }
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
  neu: () => ({ anw: DATEN_ANW.strichliste, modus: "strichliste", thema: "obst", kategorien: 4, max: 10, fragen: true, leseFragen: true }),
  anw: DATEN_ANW.strichliste,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["strichliste", "Strichliste auszählen"], ["diagramm", "Diagramm zeichnen"], ["lesen", "Diagramm lesen"], ["umfrage", "Eigene Umfrage"]], gen: true },
    { t: "wahl", k: "thema", l: "Thema", o: DATEN.map(t => [t.id, t.frage]), gen: true, wenn: d => d.modus !== "umfrage" },
    { t: "zahl", k: "kategorien", l: "Kategorien", min: 2, max: 5, gen: true },
    { t: "wahl", k: "max", l: "Höchstens je Kategorie", o: [["5", "5"], ["10", "10"], ["20", "20"]], gen: true, wenn: d => d.modus !== "umfrage" },
    { t: "an", k: "fragen", l: "Fragen zum Auswerten", wenn: d => d.modus !== "lesen" && d.modus !== "umfrage" },
    { t: "an", k: "leseFragen", l: "Fragen zum Auswerten", standard: true, gen: true, wenn: d => d.modus === "lesen" }, { t: "wuerfel", wenn: d => d.modus !== "umfrage" }],
  gen(d) {
    /* der Schalter „Fragen“ beim Diagrammlesen ändert nur die Anweisung, nicht die Zahlen */
    const ohne = d.leseFragen === false;
    if (!d.werte || ohne === !!d.lohne) datenGen(d);
    d.lohne = ohne;
    const anw = d.modus === "lesen" && ohne ? DATEN_LESEN_OHNE : DATEN_ANW[d.modus] || DATEN_ANW.strichliste;
    if (!d.anw || d.anw === DATEN_LESEN_OHNE || Object.values(DATEN_ANW).includes(d.anw)) d.anw = anw;
  },
  eigen: {
    titel: "Eigene Daten", modusK: "modus", modi: ["strichliste", "diagramm", "lesen"], ohne: ["thema", "kategorien", "max"],
    felder: [{ k: "eigDaten", l: "Antworten und Anzahlen", z: 6, beispiel: "Apfel 7\nBanane 4\nErdbeere 9\nMango 3", platzhalter: "z. B. Apfel 7" }],
    extra: [{ t: "text", k: "eigFrage", l: "Frage", platzhalter: "Welches Obst essen die Kinder am liebsten?" }, { t: "text", k: "eigWer", l: "Gezählt wurden", platzhalter: "Kinder" }],
    hinweis: "2 bis 6 Antworten, je höchstens 25",
    apply(d) {
      const fehl = [], kat = [], werte = [];
      for (const z0 of AB.eLesen.eZeilen(d.eigDaten)) { const m = z0.match(/^(.+?)[\s:=–-]+(\d+)$/); if (!m || +m[2] > 25 || kat.length >= 6) fehl.push(z0); else { kat.push(m[1].trim()); werte.push(+m[2]); } }
      if (kat.length >= 2) { d.kat = kat; d.werte = werte; } else if (!fehl.length) fehl.push("mindestens zwei Zeilen");
      if (d.eigFrage == null) d.eigFrage = "Welches Obst essen die Kinder am liebsten?";
      return fehl;
    },
  },
  render(d, c) {
    const eig = d.eigenAn && d.modus !== "umfrage" && d.kat?.length >= 2;
    if (!eig && (!d.werte || d.werte.length !== Math.min(+d.kategorien || 4, (DATEN.find(x => x.id === d.thema) || DATEN[0]).kat.length))) datenGen(d);
    const t0 = DATEN.find(x => x.id === d.thema) || DATEN[0], t = eig ? { frage: d.eigFrage || "", wer: (d.eigWer || "").trim() || "Kinder" } : t0, o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    const umfrage = d.modus === "umfrage", kat = umfrage ? Array(+d.kategorien || 4).fill("") : d.kat, werte = umfrage ? kat.map(() => null) : d.werte;
    // Frage der Umfrage
    if (umfrage) { const lab = AB.labelSprache(0, 0, "Unsere Frage:", { ...o, b: true }, c, c.w * .5), lw = lab.w + 3, Lz = linien(c, 1, c.w - lw); svg += g(y, Lz.svg, lw) + AB.labelSprache(0, y + Lz.grund[0], "Unsere Frage:", { ...o, b: true }, c, c.w * .5).svg; y += Lz.h + 3; }
    else if (t.frage) { const s = satz([{ t: t.frage, b: true }], { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s.svg; y += s.h + 2; }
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
      const D = diagrammSvg(c, kat.map(k => k || ""), werte, { leer: d.modus !== "lesen", loes: c.loes, skalaMax: umfrage ? 12 : eig ? 0 : (+d.max || 10) });
      svg += g(y, D.svg); y += D.h + 4; br.push(y - 1);
    }
    // Fragen
    if (!umfrage && (d.modus === "lesen" ? d.leseFragen : d.fragen) !== false) {
      const imax = werte.indexOf(Math.max(...werte)), imin = werte.indexOf(Math.min(...werte));
      let i1 = 0, i2 = 1; for (let a = 0; a < werte.length; a++) for (let b = 0; b < werte.length; b++) if (werte[a] > werte[b] && werte[a] - werte[b] > werte[i1] - werte[i2]) { i1 = a; i2 = b; }
      const summe = werte.reduce((a, b) => a + b, 0), wer = t.wer;
      const fr = [
        [`Wie viele ${wer} haben „${kat[i2]}“ gewählt?`, `${werte[i2]}`],
        [`Was wurde am häufigsten genannt?`, kat.filter((_, i) => werte[i] === werte[imax]).join(" und ")],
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
      const s = AB.kopfSprache("Was vermutest du: Welche Augenzahl kommt am häufigsten?", null, { w: c.w, size: c.size, fam: c.fam }, c); svg += s.svg; y += s.h;
      const L1 = linien(c, 1); svg += g(y, L1.svg); y += L1.h + 3;
      const zh = 9, sp = [txtBreite("Augenzahl", { ...o, size: c.size * .85, b: true }) + 5, Math.min(80, c.w - 60), 22]; let xx = 0;
      ["Augenzahl", "Strichliste", "Anzahl"].forEach((n, i) => { svg += S.rect(xx, y, sp[i], zh, { fill: "#eef1f4", d: .35 }) + txt(xx + sp[i] / 2, y + 6, n, { ...o, size: c.size * .85, b: true, anchor: "mitte" }); xx += sp[i]; });
      for (let a = 1; a <= 6; a++) { const yy = y + zh * a; xx = 0; sp.forEach(w => { svg += S.rect(xx, yy, w, zh, { d: .3 }); xx += w; }); svg += S.rect(sp[0] / 2 - 3.2, yy + 1.3, 6.4, 6.4, { d: .35, rx: 1 }); const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[a]; for (const [px, py] of P) svg += S.kreis(sp[0] / 2 + px * 1.8, yy + 4.5 + py * 1.8, .55, { fill: FARBE.tinte, farbe: "none" }); }
      y += zh * 7 + 4;
      const s2 = AB.kopfSprache("Vergleiche mit deiner Vermutung. Was stellst du fest?", null, { w: c.w, size: c.size, fam: c.fam, y0: y }, c); svg += s2.svg; y += s2.h;
      const L2 = linien(c, 2); svg += g(y, L2.svg); y += L2.h;
      return { h: y, svg, br: [y] };
    }
    if (d.modus === "gestalten") {
      const s = satz([{ t: "Bedingungen:", b: true }], { w: c.w, size: c.size, fam: c.fam }); svg += s.svg; y += s.h;
      d.bedingung.forEach(b => { const t = satz("• " + b, { w: c.w - 64, size: c.size, fam: c.fam, y0: y }); svg += t.svg; y += t.h; });
      const felder = Array(8).fill(null);
      svg += radSvg(c.w - 30, 30, 22, felder) + txt(c.w - 30, 60, "Glücksrad", { ...o, size: c.size * .8, anchor: "mitte", farbe: FARBE.grau });
      y = Math.max(y + 4, 64);
      const s2 = AB.kopfSprache("Erkläre, warum dein Glücksrad passt.", null, { w: c.w, size: c.size, fam: c.fam, y0: y }, c); svg += s2.svg; y += s2.h;
      const L2 = linien(c, 2); svg += g(y, L2.svg); y += L2.h;
      return { h: y, svg, br: [y] };
    }
    // Säckchen oder Glücksrad + Tabelle „sicher – möglich – unmöglich“
    const bild = 48;
    if (d.modus === "rad") { const felder = mischen(d.farben.flatMap((f, i) => Array(d.anz[i]).fill(f))); if (!d.felder || d.felder.length !== felder.length) d.felder = felder; svg += radSvg(bild / 2, 30, 21, d.felder); }
    else svg += kugelnSvg(bild / 2, 18, d.farben, d.anz);
    // Tabelle „sicher – möglich – unmöglich“: neben dem Bild, wenn genug Platz ist, sonst darunter
    const aus = zufAussagen(d), ST = ["sicher", "möglich", "unmöglich"], bildH = d.modus === "rad" ? 56 : 50;
    const neben = c.w - bild - 6 >= 85, x0 = neben ? bild + 6 : 0, tw = c.w - x0;
    const T = AB.kreuzTabelle({ ...c, w: tw, size: c.size * .88 }, aus.map(([a, l]) => [a, ST.indexOf(l)]), ST, { zeile: 8 });
    const ty = neben ? 0 : bildH + 2;
    svg += `<g transform="translate(${r2(x0)} ${r2(ty)})">${T.svg.replace(/data-item="\d+"/g, "")}</g>`;
    y = neben ? Math.max(bildH, T.h + 3) : ty + T.h + 3;
    const fx = d.farben[d.anz.indexOf(Math.max(...d.anz))];
    const s2 = satz(`Welche Farbe ${d.modus === "rad" ? "kommt" : "ziehst du"} am wahrscheinlichsten? Begründe.`, { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s2.svg; y += s2.h;
    const L2 = linien(c, 2); svg += g(y, L2.svg + (c.loes ? AB.loesAufLinien(d.modus === "rad" ? `${gross(FARBEN[fx][1])}, weil es die meisten Felder hat.` : `${gross(FARBEN[fx][1])}, weil es davon die meisten Kugeln gibt.`, L2, c.lin, c) : "")); y += L2.h;
    return { h: y, svg, br: [y] };
  },
});

/* =====================================================================
   Würfelgebäude – Schrägbild und Bauplan (Raumvorstellung)
   ===================================================================== */
const WG_ANW = { bauplan: "Schreibe den Bauplan.", bauen: "Baue das Würfelgebäude nach dem Bauplan. Wie viele Würfel brauchst du?", zaehlen: "Wie viele Würfel sind es?",
  quader: "Ergänze das Würfelgebäude zu einem Quader. Wie viele Würfel fehlen?", passt: "Welcher Bauplan passt zum Würfelgebäude? Kreuze an.",
  fehler: "Im Bauplan ist ein Fehler. Kreise ihn ein.", zuordnen: "Von wo aus wurde das Würfelgebäude angesehen? Schreibe vorne, rechts oder oben dazu.",
  schraeg: "Zeichne das Würfelgebäude ins Kästchenpapier." };
/* Höhen so, dass im Schrägbild alle Würfel erkennbar sind: hintere Stapel nie niedriger als die davor */
function wgGen(d) {
  const n = +d.feld || 3, min = d.stufe === "knifflig" ? (n === 4 ? 14 : 9) : n === 2 ? 4 : n === 4 ? 10 : 6, max = d.stufe === "leicht" ? (n === 4 ? 12 : 8) : n === 4 ? 22 : 14, hmax = d.stufe === "leicht" ? 2 : n === 4 ? 4 : 3;
  for (let t = 0; t < 800; t++) {
    const h = Array.from({ length: n }, () => Array(n).fill(0));
    for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) h[r][s] = z(0, r ? h[r - 1][s] : hmax);
    const sum = h.flat().reduce((a, b) => a + b, 0), voll = h.flat().filter(Boolean).length;
    // zusammenhängend über die Grundfläche (keine schwebenden Inseln)
    const besucht = new Set(), start = h.flat().findIndex(Boolean); if (start < 0) continue;
    const stapel = [[Math.floor(start / n), start % n]];
    while (stapel.length) { const [r, s0] = stapel.pop(), k = r * n + s0; if (besucht.has(k) || !h[r]?.[s0]) continue; besucht.add(k); stapel.push([r + 1, s0], [r - 1, s0], [r, s0 + 1], [r, s0 - 1]); }
    if (sum >= min && sum <= max && voll >= n && besucht.size === voll) return h;
  }
  return n === 2 ? [[2, 2], [1, 0]] : n === 4 ? [[3, 2, 2, 1], [2, 2, 1, 0], [2, 1, 0, 0], [1, 0, 0, 0]] : [[3, 2, 2], [2, 1, 0], [1, 0, 0]];
}
/* Schrägbild (Kavalierprojektion wie im Schulbuch): Zeile 0 = hinten, Spalte 0 = links; o.tiefe: Verkürzung (½ = Kästchenpapier) */
function wgSvg(h, k, farbe = "#dbe7f7", o = {}) {
  const n = h.length, t = o.tiefe ?? .42, dx = k * t, dy = k * t, hmax = Math.max(1, ...h.flat()), strich = o.strich || "#2f3a46", fo = o.oben || "#fff", fr = o.rechts || "#a9c2e6";
  const P = (s, r, zz) => [s * k + (n - 1 - r) * dx, (hmax - zz) * k + r * dy];
  const wuerfel = [];
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) for (let zz = 0; zz < h[r][s]; zz++) wuerfel.push([s, r, zz]);
  wuerfel.sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[0] - b[0]);
  const poly = (pts, f) => `<path d="M${pts.map(p => r2(p[0]) + " " + r2(p[1])).join("L")}Z" fill="${f}" stroke="${strich}" stroke-width="${o.d || .3}" stroke-linejoin="round"/>`;
  let svg = "";
  for (const [s, r, zz] of wuerfel) {
    const [x, y] = P(s, r, zz + 1); // vordere obere linke Ecke
    svg += poly([[x, y], [x + dx, y - dy], [x + k + dx, y - dy], [x + k, y]], fo)
      + poly([[x + k, y], [x + k + dx, y - dy], [x + k + dx, y + k - dy], [x + k, y + k]], fr)
      + poly([[x, y], [x + k, y], [x + k, y + k], [x, y + k]], farbe);
  }
  return { svg, w: n * k + n * dx, h: hmax * k + n * dy, y0: -dy };
}
function bauplanSvg(h, k, o) {
  const n = h.length; let svg = "";
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) {
    svg += S.rect(s * k, r * k, k, k, { d: .35, farbe: FARBE.tinte });
    const v = o.werte ? o.werte[r][s] : h[r][s];
    if ((o.zeige || o.loes) && v) { svg += txt(s * k + k / 2, r * k + k * .68, String(v), { fam: o.fam, size: k * .55 / PT, anchor: "mitte", farbe: o.zeige ? FARBE.tinte : L }); }
  }
  return svg + (o.ohneVorne ? "" : txt(n * k / 2, n * k + 4.2, "vorne", { fam: AB.bs(), size: 8, anchor: "mitte", farbe: FARBE.grau }));
}
/* Ansichten: vorne = Spalten (max über Reihen), rechts = Reihen von vorne nach hinten (max über Spalten), oben = belegte Felder */
function wgAnsichten(h) {
  const n = h.length, hm = Math.max(1, ...h.flat());
  const vorne = Array.from({ length: n }, (_, sp) => Math.max(...h.map(r => r[sp])));
  const rechts = Array.from({ length: n }, (_, j) => Math.max(...h[n - 1 - j]));
  return { vorne: [n, hm, (a, b) => vorne[a] > hm - 1 - b], rechts: [n, hm, (a, b) => rechts[a] > hm - 1 - b], oben: [n, n, (a, b) => h[b][a] > 0] };
}
const ANSICHT_WORT = { vorne: "vorne", rechts: "rechts", oben: "oben" };
/* ---------- Gebäude aus beliebigem Blickwinkel (wie im Bauwerkzeug: Axonometrie mit yaw/pitch) ---------- */
const RAD = Math.PI / 180, WG_FARBE = { o: "#ffffff", v: "#dbe7f7", h: "#dbe7f7", l: "#c3d5ef", r: "#a9c2e6" };
/* Flächen in Zeichenreihenfolge (hinten → vorne); ohne blick: Schrägbild (Kavalier wie wgSvg); o.fest: feste Höhe 4 (Vergleich) */
function wgFlaechen(h, k, blick, o = {}) {
  const n = h.length, F = [], nb = (r, s) => r < 0 || s < 0 || r >= n || s >= n ? 0 : h[r][s];
  if (!blick) {
    const t = .42, dx = k * t, dy = k * t, hmax = o.fest ? 4 : Math.max(1, ...h.flat()), P = (s, r, zz) => [s * k + (n - 1 - r) * dx, (hmax - zz) * k + r * dy];
    const w = []; for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) for (let zz = 0; zz < h[r][s]; zz++) w.push([s, r, zz]);
    w.sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[0] - b[0]);
    for (const [s, r, zz] of w) { const [x, y] = P(s, r, zz + 1);
      F.push({ id: `${s},${r},${zz},o`, seite: "o", q: [[x, y], [x + dx, y - dy], [x + k + dx, y - dy], [x + k, y]] }, { id: `${s},${r},${zz},r`, seite: "r", q: [[x + k, y], [x + k + dx, y - dy], [x + k + dx, y + k - dy], [x + k, y + k]] }, { id: `${s},${r},${zz},v`, seite: "v", q: [[x, y], [x + k, y], [x + k, y + k], [x, y + k]] }); }
    return F;
  }
  const cy = Math.cos(blick.yaw * RAD), sy = Math.sin(blick.yaw * RAD), cp = Math.cos(blick.pitch * RAD), sp = Math.sin(blick.pitch * RAD);
  const pr = (x, y, z) => { const X = x - n / 2, Z = z - n / 2, x1 = X * cy - Z * sy, z1 = X * sy + Z * cy; return [x1 * k, -(y * cp - z1 * sp) * k, y * sp + z1 * cp]; };
  const NV = { o: [0, 1, 0], v: [0, 0, 1], h: [0, 0, -1], l: [-1, 0, 0], r: [1, 0, 0] }, sicht = v => v[1] * sp + (v[0] * sy + v[2] * cy) * cp > 1e-6;
  for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) for (let z = 0; z < h[r][s]; z++) {
    const frei = { o: z === h[r][s] - 1, v: nb(r + 1, s) <= z, h: nb(r - 1, s) <= z, l: nb(r, s - 1) <= z, r: nb(r, s + 1) <= z };
    const P = { o: [[s, z + 1, r], [s + 1, z + 1, r], [s + 1, z + 1, r + 1], [s, z + 1, r + 1]], v: [[s, z, r + 1], [s + 1, z, r + 1], [s + 1, z + 1, r + 1], [s, z + 1, r + 1]], h: [[s, z, r], [s + 1, z, r], [s + 1, z + 1, r], [s, z + 1, r]], l: [[s, z, r], [s, z, r + 1], [s, z + 1, r + 1], [s, z + 1, r]], r: [[s + 1, z, r], [s + 1, z, r + 1], [s + 1, z + 1, r + 1], [s + 1, z + 1, r]] };
    for (const seite of "ovhlr") if (frei[seite] && sicht(NV[seite])) { const q = P[seite].map(v => pr(...v)); F.push({ id: `${s},${r},${z},${seite}`, seite, q: q.map(p => [p[0], p[1]]), t: q.reduce((a, p) => a + p[2], 0) / 4 }); }
  }
  return F.sort((a, b) => a.t - b.t);
}
/* Bild fürs Blatt: mit Blick wie im Bauwerkzeug gedreht, sonst klassisches Schrägbild */
function wgBild(h, k, blick, farbe) {
  if (!blick) return wgSvg(h, k, farbe);
  const F = wgFlaechen(h, k, blick), xs = F.flatMap(f => f.q.map(p => p[0])), ys = F.flatMap(f => f.q.map(p => p[1]));
  if (!F.length) return { svg: "", w: k, h: k, y0: 0 };
  const x0 = Math.min(...xs), y0 = Math.min(...ys);
  const svg = F.map(f => `<path d="M${f.q.map(p => r2(p[0] - x0) + " " + r2(p[1] - y0)).join("L")}Z" fill="${f.seite === "v" || f.seite === "h" ? (farbe || WG_FARBE.v) : WG_FARBE[f.seite]}" stroke="#2f3a46" stroke-width=".3" stroke-linejoin="round"/>`).join("");
  return { svg, w: Math.max(...xs) - x0, h: Math.max(...ys) - y0, y0: 0 };
}
/* Sehen zwei Baupläne im Bild gleich aus? (verdeckte Würfel) – Abtasten: vorderste Fläche je Punkt vergleichen */
function wgGleich(h1, h2, blick) {
  if (JSON.stringify(h1) === JSON.stringify(h2)) return true;
  if (h1.length !== h2.length) return false;
  const A = wgFlaechen(h1, 1, blick, { fest: true }), B = wgFlaechen(h2, 1, blick, { fest: true });
  const box = L => L.forEach(f => { f.bx = [Math.min(...f.q.map(p => p[0])), Math.max(...f.q.map(p => p[0])), Math.min(...f.q.map(p => p[1])), Math.max(...f.q.map(p => p[1]))]; });
  box(A); box(B);
  const alle = [...A, ...B]; if (!alle.length) return true;
  const X0 = Math.min(...alle.map(f => f.bx[0])), X1 = Math.max(...alle.map(f => f.bx[1])), Y0 = Math.min(...alle.map(f => f.bx[2])), Y1 = Math.max(...alle.map(f => f.bx[3]));
  const oben = (L, x, y) => { for (let i = L.length - 1; i >= 0; i--) { const f = L[i], b = f.bx; if (x < b[0] || x > b[1] || y < b[2] || y > b[3]) continue; const q = f.q; let d = false; for (let a = 0, c = q.length - 1; a < q.length; c = a++) if ((q[a][1] > y) !== (q[c][1] > y) && x < (q[c][0] - q[a][0]) * (y - q[a][1]) / (q[c][1] - q[a][1]) + q[a][0]) d = !d; if (d) return f.id; } return ""; };
  const N = 64;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = X0 + (i + .5) / N * (X1 - X0), y = Y0 + (j + .5) / N * (Y1 - Y0); if (oben(A, x, y) !== oben(B, x, y)) return false; }
  return true;
}
/* Ablenker und Fehler je Gebäude (fest gespeichert, damit das Blatt beim Neuzeichnen gleich bleibt).
   „passt“: anz Baupläne, davon einer das Gebäude; ok[j] = von Hand gesetzt (true/false) oder null = automatisch (sieht gleich aus) */
const wgSchluessel = (h, blick) => JSON.stringify([h, blick || null]);
function wgVariante(h, blick, anz = 3) {
  const n = h.length, gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b), kopie = () => h.map(r => r.slice());
  const zellen = []; for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) zellen.push([r, s]);
  // ohne Blick (Schrägbild) sicher sichtbar: vordere Reihe und rechte Spalte; mit Blick: geprüft, dass das Bild anders aussieht
  const sicht = blick ? zellen : (() => { const a = []; for (let s = 0; s < n; s++) a.push([n - 1, s]); for (let r = 0; r < n - 1; r++) a.push([r, n - 1]); return a; })();
  const anders = x => !gleich(x, h) && (!blick || !wgGleich(x, h, blick));
  const aendern = (verbot = []) => { for (let t = 0; t < 60; t++) { const x = kopie(), [r, s] = sicht[z(0, sicht.length - 1)], dv = wahl([-1, 1, 1]); x[r][s] = Math.max(0, Math.min(4, x[r][s] + dv)); if (!verbot.some(v => gleich(v, x)) && anders(x)) return x; } const x = kopie(); x[n - 1][0] = Math.min(4, x[n - 1][0] + 1); return x; };
  const spiegel = h.map(r => r.slice().reverse()), abl = [];
  if (anders(spiegel)) abl.push(spiegel);
  while (abl.length < anz - 1) abl.push(aendern(abl));
  const plaene = mischen([h, ...abl.slice(0, anz - 1)]);
  let fehler; for (let t = 0; t < 80; t++) { const [r, s] = sicht[z(0, sicht.length - 1)], v = h[r][s] + wahl([-1, 1, 2]); if (v < 0 || v > 4 || v === h[r][s]) continue; const x = kopie(); x[r][s] = v; if (anders(x)) { fehler = { r, s, v }; break; } }
  return { fuer: wgSchluessel(h, blick), plaene, ok: plaene.map(() => null), auto: plaene.map(p => gleich(p, h) || (blick ? wgGleich(p, h, blick) : wgGleich(p, h, null))), fehler: fehler || { r: n - 1, s: 0, v: h[n - 1][0] + 1 }, ans: mischen(["vorne", "rechts", "oben"]) };
}
const wgRichtig = (v, j) => v.ok?.[j] ?? v.auto?.[j] ?? false;
const wgQuader = h => {
  const n = h.length, rs = [], ss = []; for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) if (h[r][s]) { rs.push(r); ss.push(s); }
  if (!rs.length) return { fehlt: 0, q: [0, 0, 0] };
  const q = [Math.max(...ss) - Math.min(...ss) + 1, Math.max(...rs) - Math.min(...rs) + 1, Math.max(...h.flat())];
  return { fehlt: q[0] * q[1] * q[2] - h.flat().reduce((a, b) => a + b, 0), q };
};

/* ---------- eigene Gebäude (gemeinsam für „Würfelgebäude“ und „Ansichten“) ----------
   key: Liste der Gebäude im Baustein (d.geb bzw. d.items); im Bearbeiten-Bereich als Kacheln mit kleinem Schrägbild */
const wgMini = (h, blick) => { const W = blick ? wgBild(h, 6, blick) : wgSvg(h, 6, "#dbe7f7", { d: .5 }); return `<svg viewBox="${r2(-1)} ${r2(W.y0 - 1)} ${r2(W.w + 2)} ${r2(W.h + 2)}">${W.svg}</svg>`; };
const PLUS_IC = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const wgEigen = key => ({
  feld: { t: "eigen", k: "wgEig", l: "Gebäude", html: d => {
    const an = !!d.eigen, liste = Array.isArray(d[key]) ? d[key] : [];
    let h = `<div class="ab-seg" style="margin-bottom:10px"><button data-a="wgArt" data-v="0" class="${an ? "" : "an"}">Zufällig</button><button data-a="wgArt" data-v="1" class="${an ? "an" : ""}">Selbst bauen</button></div>`;
    if (an) h += `<div class="wg-kacheln">${liste.map((g, i) => `<span style="position:relative"><button class="wg-kachel" data-a="wgBauen" data-i="${i}" data-tip="Gebäude ${i + 1} bauen"><b>${i + 1}</b>${wgMini(g, d[key + "Blick"]?.[i])}</button>${liste.length > 1 ? `<button class="wg-kachel-weg" data-a="wgWeg" data-i="${i}" data-tip="Entfernen">×</button>` : ""}</span>`).join("")}<button class="wg-kachel plus" data-a="wgBauen" data-i="neu" data-tip="Neues Gebäude bauen">${PLUS_IC}</button></div>`;
    return h;
  } },
  aktion: {
    wgArt(d, ds) {
      const an = ds.v === "1"; if (!!d.eigen === an) return;
      if (an) { d.eigen = true; if (!Array.isArray(d[key]) || !d[key].length) d[key] = [wgGen(d)]; }
      else { delete d.eigen; }
      AB.B[d.typ].gen(d);
    },
    wgWeg(d, ds) { if (d[key]?.length > 1) { d[key].splice(+ds.i, 1); d[key + "Blick"]?.splice(+ds.i, 1); d.n = d[key].length; AB.B[d.typ].gen(d); } },
    wgBauen(d, ds) {
      const neu = ds.i === "neu", i = neu ? d[key].length : +ds.i, alt = neu ? null : d[key][i], bk = key + "Blick";
      AB.wuerfelEd?.oeffnen(alt, { n: alt?.length || d[key][d[key].length - 1]?.length || 3, blick: neu ? null : d[bk]?.[i], titel: `Würfelgebäude ${i + 1}`, fertig: (h, blick) => {
        AB.blattMerken?.(); d[key][i] = h; (d[bk] ||= [])[i] = blick; d.n = d[key].length; AB.B[d.typ].gen(d); AB.blattGeaendert?.();
      } });
    },
  },
});
AB.wgEigen = wgEigen; AB.wuerfelBild = wgBild; AB.wuerfelGleich = wgGleich;
const WG_EIG = wgEigen("geb");

function wgTeil(d, c, h, v, i) {
  const k = 7.5, n = h.length, modus = d.modus || "bauplan", o = { fam: c.fam, size: c.size * .9 }, blick = d.eigen ? d.gebBlick?.[i] : null;
  const sb = (kk = k, x = 0, y = 0) => { const W = wgBild(h, kk, blick); return { svg: g(y - W.y0, W.svg, x), w: W.w, h: W.h - W.y0 }; };
  let svg = "", y = 0, w = 0;
  const zeile = (t, wert, x = 0) => { const lw = txtBreite(t, o); svg += txt(x, y + 4.5, t, o) + antwort(x + lw, y + 5, 12, c.loes ? wert : null, c); w = Math.max(w, x + lw + 14); y += 8; };
  const plan = (werte, zeige, x, yy, bk = 9) => g(yy, bauplanSvg(h, bk, { werte, zeige, loes: c.loes, fam: c.fam }), x);
  const summe = h.flat().reduce((a, b) => a + b, 0);
  let hBild = 0;
  if (modus === "bauplan" || modus === "zaehlen" || modus === "quader" || modus === "passt" || modus === "fehler" || modus === "zuordnen") { const B0 = sb(); svg += B0.svg; w = B0.w; y = B0.h + 3; hBild = y; }
  if (modus === "bauplan") { const bk = 9; svg += plan(null, false, (w - n * bk) / 2, y, bk); y += n * bk + 7; zeile("Würfel: ", summe); }
  else if (modus === "bauen") {
    const bk = 9; if (c.loes) { const B0 = sb(); svg += B0.svg; w = B0.w; y = B0.h + 3; hBild = y; }
    w = Math.max(w, n * bk); svg += plan(null, true, (w - n * bk) / 2, y, bk); y += n * bk + 7; zeile("Würfel: ", summe);
  }
  else if (modus === "zaehlen") zeile("Würfel: ", summe);
  else if (modus === "quader") { const Q = wgQuader(h); zeile("Es fehlen: ", Q.fehlt); }
  else if (modus === "passt" && v) {
    const np = v.plaene.length, bk = np > 3 ? 5.5 : 6.5, ab = 5, gw = np * n * bk + (np - 1) * ab, x0 = Math.max(0, (w - gw) / 2); w = Math.max(w, gw);
    v.plaene.forEach((p, j) => {
      const x = x0 + j * (n * bk + ab); svg += g(y, bauplanSvg(p, bk, { werte: p, zeige: true, fam: c.fam, ohneVorne: true }), x);
      const kx = x + n * bk / 2 - 1.8, ky = y + n * bk + 2; svg += S.rect(kx, ky, 3.6, 3.6, { d: .35, rx: .5 });
      if (c.loes && wgRichtig(v, j)) svg += `<path d="M${r2(kx + .6)} ${r2(ky + 1.9)}l1.1 1.2 2-2.6" fill="none" stroke="${L}" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    y += n * bk + 8;
  }
  else if (modus === "fehler" && v) {
    const bk = 9, x0 = (w - n * bk) / 2, werte = h.map(r => r.slice()); werte[v.fehler.r][v.fehler.s] = v.fehler.v;
    svg += g(y, bauplanSvg(h, bk, { werte, zeige: true, fam: c.fam }), x0);
    if (c.loes) { const cx = x0 + v.fehler.s * bk + bk / 2, cy = y + v.fehler.r * bk + bk / 2; svg += S.kreis(cx, cy, bk * .44, { farbe: L, d: .45 }) + txt(cx + bk * .5 + 1, cy - bk * .5 + 1, String(h[v.fehler.r][v.fehler.s]), { fam: c.fam, size: c.size * .85, farbe: L }); }
    y += n * bk + 7;
  }
  else if (modus === "zuordnen" && v) {
    const A = wgAnsichten(h), gk = 4.5, ab = 6, br = v.ans.map(a => Math.max(A[a][0] * gk, txtBreite("von ______", o))), ges = br.reduce((a, b) => a + b, 0) + ab * 2;
    let x = Math.max(0, (w - ges) / 2); w = Math.max(w, ges); const hoch = Math.max(...v.ans.map(a => A[a][1])) * gk;
    v.ans.forEach((a, j) => {
      const [bw, bh, voll] = A[a], ox = x + (br[j] - bw * gk) / 2, oy = y + hoch - bh * gk;
      for (let p = 0; p < bw; p++) for (let q = 0; q < bh; q++) svg += S.rect(ox + p * gk, oy + q * gk, gk, gk, { d: .25, farbe: "#9fb0bf", fill: voll(p, q) ? "#c9d6e6" : "#fff" });
      const ly = y + hoch + 6; svg += txt(x, ly, "von ", o) + antwort(x + txtBreite("von ", o), ly + .5, br[j] - txtBreite("von ", o), c.loes ? ANSICHT_WORT[a] : null, c);
      x += br[j] + ab;
    });
    y += hoch + 10;
  }
  else if (modus === "schraeg") {
    const bk = 8, gk = 5, hm = Math.max(1, ...h.flat()), sp = Math.ceil(n * 1.5) + 2, ze = Math.ceil(hm + n * .5) + 2;
    svg += plan(null, true, 0, 0, bk); const px = n * bk + 8;
    for (let a = 0; a <= sp; a++) svg += S.linie(px + a * gk, 0, px + a * gk, ze * gk, { d: .15, farbe: "#b9c6d3" });
    for (let b = 0; b <= ze; b++) svg += S.linie(px, b * gk, px + sp * gk, b * gk, { d: .15, farbe: "#b9c6d3" });
    if (c.loes) { const W = wgSvg(h, gk, "#fff", { tiefe: .5, strich: L, oben: "#fff", rechts: "#fff", d: .4 }); svg += g(gk - W.y0 + (ze - 2 - (W.h - W.y0) / gk > 0 ? 0 : 0), W.svg, px + gk); }
    w = px + sp * gk; y = Math.max(n * bk + 7, ze * gk + 2);
  }
  return { svg, w: Math.max(w, 30), h: y, hBild };
}
/* „Welcher Bauplan passt?“: Baupläne im Bearbeiten-Bereich ändern (Klick = +1, Rechtsklick = −1) und als richtig markieren.
   Automatisch richtig ist ein Plan, der im Bild genauso aussieht (verdeckte Würfel); von Hand lässt sich jeder umstellen. */
function wgPassHtml(d) {
  if (!Array.isArray(d.var) || !d.var.length) return "";
  const gi = Math.min(d.var.length - 1, +d.passIdx || 0), v = d.var[gi];
  const chips = d.var.length > 1 ? `<div class="ab-seg" style="margin-bottom:8px">${d.var.map((_, i) => `<button data-a="wgPassWahl" data-i="${i}" class="${i === gi ? "an" : ""}">Gebäude ${i + 1}</button>`).join("")}</div>` : "";
  const plan = (p, j) => { const n = p.length, ok = wgRichtig(v, j), hand = v.ok?.[j] != null;
    return `<div class="wg-pe"><div class="wg-pe-plan" style="grid-template-columns:repeat(${n},${Math.floor(84 / n)}px);grid-auto-rows:${Math.floor(84 / n)}px">${p.map((z, r) => z.map((x, s) => `<button data-a="wgPlanZelle" data-rechts="wgPlanZelleWeg" data-p="${j}" data-r="${r}" data-s="${s}">${x || ""}</button>`).join("")).join("")}</div>
      <button class="wg-pe-ok ${ok ? "an" : ""} ${hand ? "hand" : ""}" data-a="wgPlanOk" data-p="${j}" data-tip="${hand ? "Von Hand festgelegt – klicken zum Umschalten" : ok ? "Sieht im Bild gleich aus – passt" : "Passt nicht – klicken, um ihn trotzdem als richtig zu zählen"}"><i></i>${ok ? "passt" : "passt nicht"}</button></div>`; };
  return chips + `<div class="wg-pe-reihe">${v.plaene.map(plan).join("")}</div><button class="knopf" data-a="wgPlanNeu" style="margin-top:8px">Andere Ablenker würfeln</button>`;
}
const WG_PASS_AKTION = {
  wgPassWahl(d, ds) { d.passIdx = +ds.i; },
  wgPlanZelle(d, ds, schritt = 1) {
    const gi = Math.min(d.var.length - 1, +d.passIdx || 0), v = d.var[gi], p = v.plaene[+ds.p], r = +ds.r, s0 = +ds.s, h = d.geb[gi];
    const neu = Math.max(0, Math.min(4, p[r][s0] + schritt)); if (neu === p[r][s0]) return;
    p[r][s0] = neu;
    v.auto[+ds.p] = wgGleich(p, h, d.eigen ? d.gebBlick?.[gi] : null); v.ok[+ds.p] = null;
  },
  wgPlanZelleWeg(d, ds) { WG_PASS_AKTION.wgPlanZelle(d, ds, -1); },
  wgPlanOk(d, ds) { const gi = Math.min(d.var.length - 1, +d.passIdx || 0), v = d.var[gi], j = +ds.p, neu = !wgRichtig(v, j); v.ok[j] = neu === !!v.auto[j] ? null : neu; },
  wgPlanNeu(d) { const gi = Math.min(d.var.length - 1, +d.passIdx || 0), h = d.geb[gi]; d.var[gi] = wgVariante(h, d.eigen ? d.gebBlick?.[gi] : null, +d.planN || 3); },
};
baustein("wuerfelbau", {
  name: "Würfelgebäude", kat: "mathe", such: "würfel bauplan schrägbild raumvorstellung geometrie bauen quader ansichten selbst bauen 3d",
  ic: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
  neu: () => ({ anw: WG_ANW.bauplan, modus: "bauplan", feld: "3", n: 3, stufe: "mittel", planN: "3" }),
  anw: WG_ANW.bauplan,
  f: [WG_EIG.feld,
    { t: "katwahl", k: "modus", l: "Aufgabe", o: [["Bauen und zählen", [["bauplan", "Bauplan schreiben"], ["bauen", "Nach Bauplan bauen"], ["zaehlen", "Würfel zählen"], ["quader", "Zum Quader ergänzen"]]],
      ["Vergleichen", [["passt", "Welcher Bauplan passt?"], ["fehler", "Fehler im Bauplan finden"], ["zuordnen", "Ansichten zuordnen"]]], ["Zeichnen", [["schraeg", "Schrägbild zeichnen"]]]], gen: true },
    { t: "wahl", k: "planN", l: "Baupläne zur Auswahl", o: [["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]], gen: true, wenn: d => d.modus === "passt" },
    { t: "eigen", k: "wgPassEd", l: "Baupläne", wenn: d => d.modus === "passt", html: wgPassHtml },
    { t: "wahl", k: "feld", l: "Grundfläche", o: [["2", "2 × 2"], ["3", "3 × 3"], ["4", "4 × 4"]], gen: true, wenn: d => !d.eigen },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 6, gen: true, wenn: d => !d.eigen }, { t: "wuerfel" }],
  aktion: { ...WG_EIG.aktion, ...WG_PASS_AKTION },
  gen(d) {
    const eigen = d.eigen && Array.isArray(d.geb) && d.geb.length;
    if (eigen) d.n = d.geb.length;
    else { delete d.eigen; d.geb = Array.from({ length: d.n }, () => wgGen(d)); }
    // bearbeitete Baupläne bleiben, solange Gebäude, Blick und Anzahl gleich sind
    const anz = +d.planN || 3, alt = Array.isArray(d.var) ? d.var : [];
    d.var = d.geb.map((h, i) => { const bl = eigen ? d.gebBlick?.[i] : null, v = alt[i]; return eigen && v?.fuer === wgSchluessel(h, bl) && v.plaene?.length === anz ? v : wgVariante(h, bl, anz); });
    if (!d.anw || Object.values(WG_ANW).includes(d.anw)) d.anw = WG_ANW[d.modus] || WG_ANW.bauplan;
  },
  render(d, c) {
    if (d.geb?.some(h => h.some(z => z.some(v => !(Number.isInteger(v) && v >= 0 && v <= 20))))) d.geb = d.geb.map(h => h.map(z => z.map(v => Math.max(0, Math.min(20, Math.round(+v) || 0)))));
    if (!d.geb || (!d.eigen && (d.geb.length !== d.n || d.geb[0].length !== (+d.feld || 3))) || !d.var || d.var.length !== d.geb.length) this.gen(d);
    const teile = d.geb.map((h, i) => wgTeil(d, c, h, d.var[i], i));
    const iw = Math.max(...teile.map(t => t.w)) + 6, sp = Math.max(1, Math.min(teile.length, Math.floor((c.w + 8) / (iw + 8)))), ab = sp > 1 ? (c.w - sp * iw) / (sp - 1) : 0;
    let svg = "", y = 0; const br = [];
    for (let i = 0; i < teile.length; i += sp) {
      // Schrägbilder einer Reihe stehen unten bündig, damit Bauplan und Antwortzeilen auf einer Höhe liegen
      const reihe = teile.slice(i, i + sp), mb = Math.max(...reihe.map(t => t.hBild)), rh = Math.max(...reihe.map(t => mb - t.hBild + t.h)) + 6;
      reihe.forEach((t, j) => { const x0 = j * (iw + ab) + AB.restVersatz(teile.length, sp, i + j, iw + ab); svg += nrKreis(x0 + 2.6, y + 2.8, i + j + 1, { size: c.size }) + g(y + 6 + mb - t.hBild, t.svg, x0 + 6 + (iw - 6 - t.w) / 2); });
      y += rh + 4; br.push(y - 1);
    }
    return { h: y - 4, svg, br };
  },
});

/* =====================================================================
   Muster und Folgen – Formenmuster, Zahlenfolgen, wachsende Muster
   ===================================================================== */
const MU_ANW = { formen: "Setze das Muster fort.", zahlen: "Setze die Zahlenfolge fort. Schreibe die Regel auf.", luecken: "Ergänze die Zahlenfolge. Schreibe die Regel auf.", fehler: "Finde den Fehler in der Zahlenfolge.", wachsend: "Wie geht das Muster weiter? Zeichne die nächste Figur." };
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
/* eigene Zahlenfolge: „3, 6, 9, 12“ oder mit Lücken „3, 6, ?, 12, ?, 18“; die Regel wird erkannt */
function folgeRegel(a) {
  const ix = a.map((v, i) => v == null ? -1 : i).filter(i => i >= 0), d1 = [];
  for (let i = 1; i < a.length; i++) if (a[i] != null && a[i - 1] != null) d1.push([i, a[i] - a[i - 1]]);
  const passt = f => a.every((v, i) => v == null || v === f(i));
  // gleiche Schritte
  if (d1.length) { const k = d1[0][1]; const s0 = a[ix[0]] - k * ix[0]; if (k && passt(i => s0 + k * i)) return { f: i => s0 + k * i, regel: k > 0 ? `immer + ${k}` : `immer − ${-k}` }; }
  // Doppelte / Hälfte
  for (const [q, r] of [[2, "immer das Doppelte"], [.5, "immer die Hälfte"]]) { const s0 = a[ix[0]] / q ** ix[0]; if (passt(i => s0 * q ** i)) return { f: i => s0 * q ** i, regel: r }; }
  // wachsende Schritte +1, +2, +3, …
  if (a[0] != null && a[1] != null) { const s0 = a[0], k0 = a[1] - a[0], f = i => s0 + k0 * i + i * (i - 1) / 2; if (passt(f)) return { f, regel: `+${k0}, +${k0 + 1}, +${k0 + 2}, … (immer eins mehr)` }; }
  // abwechselnd
  if (a[0] != null && a[1] != null && a[2] != null) { const p = a[1] - a[0], m = a[2] - a[1], f = i => a[0] + Math.ceil(i / 2) * p + Math.floor(i / 2) * m; if (p !== m && passt(f)) return { f, regel: `abwechselnd ${p > 0 ? "+ " + p : "− " + -p} und ${m > 0 ? "+ " + m : "− " + -m}` }; }
  return null;
}
function folgeEigen(zeile) {
  const t = zeile.split(/[,;]|\s{2,}|\s(?=[?_])|(?<=[?_])\s/).map(x => x.trim()).filter(Boolean);
  if (t.length < 4 || t.length > 8) return null;
  const a = t.map(x => /^[?_]+$/.test(x) ? null : /^-?\d+$/.test(x.replace(/[−–]/g, "-").replace(/\s/g, "")) ? +x.replace(/[−–]/g, "-").replace(/\s/g, "") : NaN);
  if (a.some(v => Number.isNaN(v))) return null;
  const R = folgeRegel(a), luecken = a.some(v => v == null);
  if (luecken && !R) return null;
  const voll = a.map((v, i) => v ?? R.f(i));
  if (voll.some(v => !Number.isInteger(v) || v < 0)) return null;
  return { a: voll, regel: R?.regel || "", sicht: luecken ? a.map((v, i) => v == null ? -1 : i).filter(i => i >= 0) : null };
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
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true, wenn: d => d.modus !== "wachsend" }, { t: "zahl", k: "sh", l: "Kästchengröße (mm, 0 = passend)", min: 0, max: 20, gruppe: "aussehen", wenn: d => d.modus !== "wachsend" }, { t: "wuerfel", wenn: d => d.modus !== "wachsend" }],
  eigen: {
    titel: "Eigene Zahlenfolgen", modusK: "modus", modi: ["zahlen"],
    felder: [{ k: "eigFolge", l: "Zahlenfolgen", z: 4, beispiel: "3, 6, 9, 12, 15, 18, 21, 24\n50, 45, ?, 35, ?, ?, 20\n1, 2, 4, 8, 16, 32", platzhalter: "je Zeile eine Folge" }],
    hinweis: "4 bis 8 Zahlen · ? für Lücken, sonst bleiben die ersten vier stehen",
    apply(d) {
      const fehl = [], ok = []; for (const z0 of AB.eLesen.eZeilen(d.eigFolge)) { const f = folgeEigen(z0); if (f) ok.push(f); else fehl.push(z0); } d.reihen = ok;
      // Lücken mitten in der Folge: „Ergänze …“ statt „Setze … fort“
      if (Object.values(MU_ANW).includes(d.anw)) d.anw = ok.some(f => f.sicht && f.sicht.some((k, i) => k !== i)) ? MU_ANW.luecken : MU_ANW.zahlen;
      return fehl;
    },
  },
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
      const s = AB.kopfSprache("Wie hast du die Anzahl für Figur 10 herausgefunden? Erkläre.", null, { w: c.w, size: c.size, fam: c.fam, y0: y }, c); svg += s.svg; y += s.h;
      const Lz = linien(c, 2); svg += g(y, Lz.svg); y += Lz.h;
      return { h: y, svg, br: [y] };
    }
    if (!d.reihen || (!(d.eigenAn && d.modus === "zahlen") && d.reihen.length !== d.n) || (d.modus === "formen") !== !!d.reihen[0]?.kern) this.gen(d);
    if (d.modus === "formen") {
      const kg = +d.sh > 0 ? Math.max(6, +d.sh) : 0, f0 = kg ? kg / 7 : 1, r = 2.8 * f0, st = kg ? kg + 1.2 : 8.2, kh = kg || 8.8, anzahl = Math.max(6, Math.floor((c.w - 2) / st));
      d.reihen.forEach((rh, i) => {
        const folge = Array.from({ length: anzahl }, (_, k) => rh.el["ABC".indexOf(rh.kern[k % rh.kern.length])]), sicht = Math.min(anzahl - 4, rh.kern.length * 2 + 1);
        folge.forEach(([art, f], k) => { const cx = 1 + st * k + st / 2; if (k < sicht) svg += formSvg(art, cx, y + .6 + kh / 2, r, f); else { svg += S.rect(cx - st / 2 + .6, y + .6, st - 1.2, kh, { d: .25, farbe: "#c4ccd4", rx: 1 }); if (c.loes) svg += `<g opacity=".55">${formSvg(art, cx, y + .6 + kh / 2, r, f)}</g>`; } });
        y += kh + 4.2; br.push(y - 1);
      });
      return { h: y - 3, svg, br };
    }
    const kh = +d.sh > 0 ? Math.max(6, +d.sh) : 8, kw = Math.min(Math.max(16, kh * 1.4 + 2), (c.w - 4) / 8), ty = kh / 2 + 1.6;
    d.reihen.forEach((f, i) => {
      const zeigen = d.modus === "fehler" ? 8 : 4;
      f.a.forEach((v, k) => {
        const x = k * kw; svg += S.rect(x, y, kw - 2, kh, { d: .3, rx: 1 });
        if (f.sicht ? f.sicht.includes(k) : k < zeigen) { const wert = d.modus === "fehler" && k === f.fi ? f.falsch : v; svg += txt(x + (kw - 2) / 2, y + ty, zahl(wert), { ...o, size: c.size * (String(wert).length > 3 ? .8 : .95), anchor: "mitte" }); if (c.loes && d.modus === "fehler" && k === f.fi) svg += S.kreis(x + (kw - 2) / 2, y + kh / 2, 4.6, { farbe: L, d: .45 }) + txt(x + (kw - 2) / 2, y + kh + 4.8, zahl(v), { ...o, size: c.size * .8, anchor: "mitte", farbe: L }); }
        else if (c.loes) svg += txt(x + (kw - 2) / 2, y + ty, zahl(v), { ...o, size: c.size * (String(v).length > 3 ? .8 : .95), anchor: "mitte", farbe: L });
      });
      y += kh + (d.modus === "fehler" ? 7 : 2);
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
