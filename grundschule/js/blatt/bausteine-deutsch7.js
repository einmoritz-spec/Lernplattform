/* Arbeitsblatt – Deutsch: neue Modi vorhandener Bausteine aus Duden „Die Grundschulgrammatik“ (gsg)
   Keine neuen Bausteine: Nomen (Vier Fälle, Fall bestimmen), Lückentext (Artikel, Adjektiv, Pronomen, Bindewörter,
   Relativsatz, indirekter Fragesatz), Im Text markieren (Haupt-/Nebensatz), Sätze umschreiben (indirekter Fragesatz),
   Wörter sortieren (Konkreta und Abstrakta), Wortbausteine (Wortartwechsel).
   Alle Sätze stehen wörtlich im Buch (Seite je Eintrag); die Lösung rechnet der Baustein selbst aus.
   Die Modi gibt es nur, solange das Buch „gsg“ nicht ausgeblendet ist (AB.gsgAn). */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, mischen } = AB;
const L = FARBE.loes, G = FARBE.grau;
const B = AB.B;
const an = () => !!AB.gsgAn?.();
const nimm = (liste, n) => mischen(liste.slice()).slice(0, Math.max(1, n || 1));
/* Anzahl-Einträge in Buchreihenfolge */
const nimmGeordnet = (liste, n) => { const idx = nimm(liste.map((_, i) => i), n).sort((a, b) => a - b); return idx.map(i => liste[i]); };
const alsSeiten = t => String(t).split(",").map(Number).filter(Number.isFinite);
const setzeAnw = (d, bekannt, neu) => { if (!d.anw || bekannt.includes(d.anw)) d.anw = neu; };
const feld = (typ, k) => B[typ].f.find(f => f.k === k);
const vorEin = (typ, f, vorKey) => { const a = B[typ].f, i = vorKey ? a.findIndex(x => x.k === vorKey) : -1; a.splice(i < 0 ? a.length : i, 0, ...f); };
const nachEin = (typ, f, nachKey) => { const a = B[typ].f, i = a.findIndex(x => x.k === nachKey); a.splice(i < 0 ? a.length : i + 1, 0, ...f); };
/* Wahlliste eines Feldes um Einträge erweitern (sichtbar nur, solange das Buch an ist) */
const erweitereO = (typ, k, extra) => {
  const f = feld(typ, k), orig = f.o;
  Object.defineProperty(f, "o", { configurable: true, get: () => [...orig, ...(an() ? extra : [])] });
};

/* =====================================================================
   Nomen: „Vier Fälle“ und „Fall bestimmen“
   ===================================================================== */
const FALL = [["1. Fall", "Nominativ", "Wer? Was?"], ["2. Fall", "Genitiv", "Wessen?"], ["3. Fall", "Dativ", "Wem?"], ["4. Fall", "Akkusativ", "Wen? Was?"]];
/* Auswahl: id → Name im Baustein */
const FK = [["nomen", "Nomen"], ["artikel", "Artikel"], ["adjektiv", "Adjektiv"], ["pronomen", "Pronomen"]];
/* Sätze in den vier Fällen: [Kapitel, Seiten, Zahl, Art (b bestimmt, u unbestimmt, a Adjektiv, p Possessiv, d Demonstrativ), 4 Sätze];
   {…} = Wort(gruppe) im Fall; ein Eintrag ohne {…} ist nur die Wortgruppe */
const FAELLE = [
  ["nomen", "18,19", "sg", "b", ["{Der Affe} ist traurig.", "Die Frau {des Affen} ist weg.", "Das gefällt {dem Affen} nicht.", "Wir trösten {den Affen}."]],
  ["artikel", "22", "sg", "b", ["{Der Kater} schnurrt.", "Das Fell {des Katers} ist weich.", "{Dem Kater} geht es gut.", "Ich streichle {den Kater}."]],
  ["artikel", "22", "sg", "b", ["{Die Katze} schnurrt.", "Das Fell {der Katze} ist weich.", "{Der Katze} geht es gut.", "Ich streichle {die Katze}."]],
  ["artikel", "22", "sg", "b", ["{Das Kätzchen} schnurrt.", "Das Fell {des Kätzchens} ist weich.", "{Dem Kätzchen} geht es gut.", "Ich streichle {das Kätzchen}."]],
  ["artikel", "23", "pl", "b", ["{Die Kater} schnurren.", "Das Fell {der Kater} ist weich.", "{Den Katern} geht es gut.", "Ich streichle {die Kater}."]],
  ["artikel", "23", "pl", "b", ["{Die Katzen} schnurren.", "Das Fell {der Katzen} ist weich.", "{Den Katzen} geht es gut.", "Ich streichle {die Katzen}."]],
  ["artikel", "23", "pl", "b", ["{Die Kätzchen} schnurren.", "Das Fell {der Kätzchen} ist weich.", "{Den Kätzchen} geht es gut.", "Ich streichle {die Kätzchen}."]],
  ["artikel", "24", "sg", "u", ["{Ein Kater} hat Krallen.", "Die Krallen {eines Katers} sind scharf.", "Die Krallen helfen {einem Kater} sich zu verteidigen.", "Ich ärgere deshalb nie {einen Kater}."]],
  ["artikel", "24", "sg", "u", ["{Eine Katze} hat Krallen.", "Die Krallen {einer Katze} sind scharf.", "Die Krallen helfen {einer Katze} sich zu verteidigen.", "Ich ärgere deshalb nie {eine Katze}."]],
  ["artikel", "24", "sg", "u", ["{Ein Kätzchen} hat Krallen.", "Die Krallen {eines Kätzchens} sind scharf.", "Die Krallen helfen {einem Kätzchen} sich zu verteidigen.", "Ich ärgere deshalb nie einen Kater / eine Katze / und noch nicht einmal {ein Kätzchen}."]],
  ["adjektiv", "27", "sg", "a", ["{Der alte Esel} schreit.", "Das Fell {des alten Esels} ist struppig.", "{Dem alten Esel} fällt das Tragen schwer.", "{Den alten Esel} will keiner mehr."]],
  ["adjektiv", "27", "sg", "a", ["{Die alte Gans} schnattert.", "Das Gefieder {der alten Gans} ist stumpf.", "{Der alten Gans} fällt das Fliegen schwer.", "{Die alte Gans} will keiner mehr."]],
  ["adjektiv", "28", "sg", "a", ["{Das alte Schaf} blökt.", "Die Wolle {des alten Schafes} ist dünn.", "{Dem alten Schaf} fällt das Gehen schwer.", "{Das alte Schaf} will keiner mehr."]],
  ["adjektiv", "28", "pl", "a", ["die alten Esel", "der alten Esel", "den alten Eseln", "die alten Esel"]],
  ["adjektiv", "28", "pl", "a", ["die alten Gänse", "der alten Gänse", "den alten Gänsen", "die alten Gänse"]],
  ["adjektiv", "28", "pl", "a", ["die alten Schafe", "der alten Schafe", "den alten Schafen", "die alten Schafe"]],
  ["pronomen", "56", "sg", "p", ["{Mein Freund} ist witzig.", "Über die Späße {meines Freundes} lachen alle.", "Mit {meinem Freund} übe ich Zauberkunststücke.", "Bald melde ich {meinen Freund} und mich im Zirkus an."]],
  ["pronomen", "56", "sg", "p", ["{Meine Freundin} ist witzig.", "Über die Späße {meiner Freundin} lachen alle.", "Mit {meiner Freundin} übe ich Zauberkunststücke.", "Bald melde ich {meine Freundin} und mich im Zirkus an."]],
  ["pronomen", "56", "sg", "p", ["{Mein Kaninchen} ist witzig.", "Über die Späße {meines Kaninchens} lachen alle.", "Mit {meinem Kaninchen} übe ich Zauberkunststücke.", "Bald melde ich {mein Kaninchen} und mich im Zirkus an."]],
  ["pronomen", "57", "pl", "p", ["{Meine Freunde} sind witzig.", "Über die Späße {meiner Freunde} lachen alle.", "Mit {meinen Freunden} übe ich Zauberkunststücke.", "Bald melde ich {meine Freunde} und mich im Zirkus an."]],
  ["pronomen", "57", "pl", "p", ["{Meine Freundinnen} sind witzig.", "Über die Späße {meiner Freundinnen} lachen alle.", "Mit {meinen Freundinnen} übe ich Zauberkunststücke.", "Bald melde ich {meine Freundinnen} und mich im Zirkus an."]],
  ["pronomen", "57", "pl", "p", ["{Meine Kaninchen} sind witzig.", "Über die Späße {meiner Kaninchen} lachen alle.", "Mit {meinen Kaninchen} übe ich Zauberkunststücke.", "Bald melde ich {meine Kaninchen} und mich im Zirkus an."]],
  ["pronomen", "59", "sg", "d", ["{Dieser Rock} ist zu eng.", "Die Farbe {dieses Rockes} ist zu grell.", "{Diesem Rock} fehlt ein Knopf.", "Ich sende {diesen Rock} zurück."]],
  ["pronomen", "59", "sg", "d", ["{Diese Hose} ist zu eng.", "Die Farbe {dieser Hose} ist zu grell.", "{Dieser Hose} fehlt ein Knopf.", "Ich sende {diese Hose} zurück."]],
  ["pronomen", "59", "sg", "d", ["{Dieses Hemd} ist zu eng.", "Die Farbe {dieses Hemdes} ist zu grell.", "{Diesem Hemd} fehlt ein Knopf.", "Ich sende {dieses Hemd} zurück."]],
  ["pronomen", "60", "pl", "d", ["{Diese Röcke} sind zu eng.", "Die Farben {dieser Röcke} sind zu grell.", "{Diesen Röcken} fehlt ein Knopf.", "Ich sende {diese Röcke} zurück."]],
  ["pronomen", "60", "pl", "d", ["{Diese Hosen} sind zu eng.", "Die Farben {dieser Hosen} sind zu grell.", "{Diesen Hosen} fehlt ein Knopf.", "Ich sende {diese Hosen} zurück."]],
  ["pronomen", "60", "pl", "d", ["{Diese Hemden} sind zu eng.", "Die Farben {dieser Hemden} sind zu grell.", "{Diesen Hemden} fehlt ein Knopf.", "Ich sende {diese Hemden} zurück."]],
];
/* Personalpronomen (nur 1., 3. und 4. Fall; der 2. Fall fehlt im Buch): [Seiten, 1. Fall, 3. Fall, 4. Fall] */
const PERSON = [
  ["51", "{Ich} singe in der Badewanne.", "{Mir} gefällt das.", "{Mich} hört ja keiner."],
  ["51", "{Du} singst in der Badewanne.", "{Dir} gefällt das.", "{Dich} hört ja keiner."],
  ["51", "{Er} singt in der Badewanne.", "{Ihm} gefällt das.", "{Ihn} hört ja keiner."],
  ["51", "{Sie} singt in der Badewanne.", "{Ihr} gefällt das.", "{Sie} hört ja keiner."],
  ["51", "{Es} singt in der Badewanne.", "{Ihm} gefällt das.", "{Es} hört ja keiner."],
  ["52", "{Wir} singen in der Badewanne.", "{Uns} gefällt das.", "{Uns} hört ja keiner."],
  ["52", "{Ihr} singt in der Badewanne.", "{Euch} gefällt das.", "{Euch} hört ja keiner."],
  ["52", "{Sie} singen in der Badewanne.", "{Ihnen} gefällt das.", "{Sie} hört ja keiner."],
];
const klam = t => t.replace(/[{}]/g, "");
const phrase = t => (/\{([^}]*)\}/.exec(t) || [, t])[1];

/* Nomen für „Zufall“: Wort, Geschlecht, 2. Fall Einzahl, Mehrzahl, 3. Fall Mehrzahl */
const LEX = [
  ["Hund", "m", "Hundes", "Hunde", "Hunden"], ["Baum", "m", "Baumes", "Bäume", "Bäumen"], ["Vogel", "m", "Vogels", "Vögel", "Vögeln"], ["Apfel", "m", "Apfels", "Äpfel", "Äpfeln"],
  ["Tisch", "m", "Tisches", "Tische", "Tischen"], ["Fuchs", "m", "Fuchses", "Füchse", "Füchsen"],
  ["Katze", "w", "Katze", "Katzen", "Katzen"], ["Blume", "w", "Blume", "Blumen", "Blumen"], ["Schule", "w", "Schule", "Schulen", "Schulen"], ["Maus", "w", "Maus", "Mäuse", "Mäusen"],
  ["Hand", "w", "Hand", "Hände", "Händen"], ["Sonne", "w", "Sonne", "Sonnen", "Sonnen"],
  ["Haus", "s", "Hauses", "Häuser", "Häusern"], ["Kind", "s", "Kindes", "Kinder", "Kindern"], ["Buch", "s", "Buches", "Bücher", "Büchern"], ["Auto", "s", "Autos", "Autos", "Autos"],
  ["Ei", "s", "Eies", "Eier", "Eiern"], ["Schaf", "s", "Schafes", "Schafe", "Schafen"],
];
const BEST = { m: ["der", "des", "dem", "den"], w: ["die", "der", "der", "die"], s: ["das", "des", "dem", "das"] };
const UNBEST = { m: ["ein", "eines", "einem", "einen"], w: ["eine", "einer", "einer", "eine"], s: ["ein", "eines", "einem", "ein"] };
function lexPhrasen([w, g, gen, pl, datpl], zahl, art) {
  if (zahl === "pl") return [`die ${pl}`, `der ${pl}`, `den ${datpl}`, `die ${pl}`];
  const a = (art === "u" ? UNBEST : BEST)[g], f = [w, gen, w, w];
  return a.map((x, i) => `${x} ${f[i]}`);
}
const NO_ANW = { faelle: "Schreibe das Wort in allen vier Fällen auf.", fallbest: "In welchem Fall steht das unterstrichene Wort? Kreuze an." };
const MEIN = m => m === "faelle" || m === "fallbest";

function fGen(d) {
  delete d.eigenAn;
  setzeAnw(d, [...Object.values(NO_ANW), "Schreibe die Mehrzahl auf.", "Welcher Artikel passt? Kreuze an.", "Setze die Nomen zusammen. Der Artikel richtet sich nach dem letzten Nomen."], NO_ANW[d.modus]);
  if (d.modus === "fallbest") {
    const alle = !AB.gsgIst(d.gsgs) || d.gsgs === "gsg:alle", kap = alle ? FK.map(k => k[0]) : [d.gsgs.slice(4)];
    let pool = []; const seiten = [];
    for (const e of FAELLE) if (kap.includes(e[0])) e[4].forEach((s, f) => { if (s.includes("{")) pool.push([s, f, e[1]]); });
    if (kap.includes("pronomen")) for (const p of PERSON) [0, 2, 3].forEach((f, i) => pool.push([p[i + 1], f, p[0]]));
    const w = nimm(pool, d.ns || 6);
    d.items = w.map(([s, f]) => [s.replace(/\{([^}]*)\}/, "__$1__"), f]); w.forEach(e => seiten.push(...alsSeiten(e[2])));
    AB.gsgHerkunft(d, { seiten }); return;
  }
  const buch = AB.gsgIst(d.gsgf) ? d.gsgf.slice(4) : "", n = Math.min(4, d.nf || 2), unb = d.fart === "u" && (!buch || buch === "artikel");
  const zahlWunsch = unb ? "sg" : d.fzahl || "sg";
  if (buch) {
    let pool = FAELLE.filter(e => e[0] === buch);
    if (buch === "artikel") pool = pool.filter(e => e[3] === (d.fart === "u" ? "u" : "b"));
    const pz = zahlWunsch === "misch" ? pool : pool.filter(e => e[2] === zahlWunsch); if (pz.length) pool = pz;
    const w = nimm(pool, n);
    d.items = w.map(e => ({ r: e[4].map(phrase), s: e[4][0].includes("{") ? e[4] : null }));
    AB.gsgHerkunft(d, { seiten: w.flatMap(e => alsSeiten(e[1])) }); return;
  }
  const w = nimm(LEX, n);
  d.items = w.map((l, i) => ({ r: lexPhrasen(l, zahlWunsch === "misch" ? (i % 2 ? "pl" : "sg") : zahlWunsch, d.fart), s: null }));
  AB.gsgHerkunft(d, null);
}
function fRender(d, c) {
  if (!d.items) fGen(d);
  const it = d.items, o = { fam: c.fam, size: c.size }, fs = c.size * PT, frage = d.ffrage !== false, vorg = d.fvorg !== false;
  if (d.modus === "fallbest") {
    const kopf = FALL.map(f => frage ? `${f[0]}\n${f[2]}` : f[0]);
    const tb = AB.kreuzTabelle(c, it.map(([t, f]) => [t, f]), kopf, { zeile: 10 }); return { h: tb.h, svg: tb.svg, br: [] };
  }
  const lo = { ...o, size: c.size * .8, b: true }, ln = { ...o, size: c.size * .8 }, qo = { ...o, size: c.size * .72, farbe: G };
  const lw = Math.max(...FALL.map(f => txtBreite(f[0], lo) + 1.5 + txtBreite("(" + f[1] + ")", ln))) + 2, sx = lw + 3, avail = c.w - sx, rh = fs * (frage ? 2.35 : 1.9);
  const sp = txtBreite("a a", o) - txtBreite("aa", o);
  let y = 0, svg = ""; const br = [];
  it.forEach((e, ii) => {
    FALL.forEach((f, i) => {
      const bl = y + rh * (frage ? .4 : .7);
      svg += txt(0, bl, f[0], lo) + txt(txtBreite(f[0], lo) + 1.5, bl, "(" + f[1] + ")", ln);
      if (frage) svg += txt(0, y + rh * .82, f[2], qo);
      const bs = y + rh * .74, geg = i === 0 && vorg;
      if (e.s) {
        const m = /^(.*?)\{([^}]*)\}(.*)$/.exec(e.s[i]), pre = m[1].trim(), ph = m[2], suf = m[3].trim(), spa = suf && /^[\p{L}]/u.test(suf);
        const gw = geg ? txtBreite(ph, o) : Math.max(txtBreite(ph, o) + 8, 28);
        const tot = (pre ? txtBreite(pre, o) + sp : 0) + gw + (suf ? txtBreite(suf, o) + (spa ? sp : 0) : 0), k = Math.max(.72, Math.min(1, avail / tot)), ok = { ...o, size: c.size * k };
        let x = sx;
        if (pre) { svg += txt(x, bs, pre, ok); x += txtBreite(pre, ok) + sp * k; }
        if (geg) svg += txt(x, bs, ph, ok);
        else { svg += S.linie(x, bs + 1.2, x + gw * k, bs + 1.2, { d: .3, farbe: "#6f7b87" }); if (c.loes) svg += txt(x + 1.5, bs - .2, ph, { ...ok, farbe: L }); }
        x += (geg ? txtBreite(ph, ok) : gw * k) + (suf && spa ? sp * k : 0);
        if (suf) svg += txt(x, bs, suf, ok);
      } else if (geg) svg += txt(sx, bs, e.r[i], o);
      else { const gw = Math.min(avail, 72); svg += S.linie(sx, bs + 1.2, sx + gw, bs + 1.2, { d: .3, farbe: "#6f7b87" }); if (c.loes) svg += txt(sx + 1.5, bs - .2, e.r[i], { ...o, farbe: L }); }
      y += rh;
    });
    br.push(y); if (ii < it.length - 1) y += 5;
  });
  return { h: y, svg, br };
}
{
  const N = B.nomen, g0 = N.gen, r0 = N.render, neu0 = N.neu;
  N.neu = () => ({ ...neu0(), nf: 2, ns: 6, fzahl: "sg", fart: "b", gsgf: "", gsgs: "gsg:alle", fvorg: true, ffrage: true });
  N.gen = function (d, ...r) {
    if (d.buch) return;
    if (MEIN(d.modus)) return fGen(d);
    if (d.anw && Object.values(NO_ANW).includes(d.anw)) delete d.anw;   // zurück zu den Standard-Aufgaben der anderen Modi
    return g0.call(this, d, ...r);
  };
  N.render = function (d, c) { return MEIN(d.modus) ? fRender(d, c) : r0.call(this, d, c); };
  N.such += " fälle fall nominativ genitiv dativ akkusativ kasus fragewörter wer wessen wem wen";
  const nm = f => feld("nomen", f);
  /* „Vier Fälle“ geht auch mit Zufallswörtern, „Fall bestimmen“ nur mit den Buchsätzen */
  { const f = nm("modus"), orig = f.o; Object.defineProperty(f, "o", { configurable: true, get: () => [...orig, ["faelle", "Vier Fälle"], ...(an() ? [["fallbest", "Fall bestimmen"]] : [])] }); }
  for (const k of ["gsg", "n"]) { const f = nm(k), w0 = f.wenn; f.wenn = d => !MEIN(d.modus) && (!w0 || w0(d)); }
  { const f = nm("eigenAn"); if (f) { const w0 = f.wenn; f.wenn = d => !MEIN(d.modus) && (!w0 || w0(d)); } }
  const buchAuswahl = (extra = []) => [...extra, ...FK.map(([id, n]) => ["gsg:" + id, "Duden Grammatik: " + n])];
  const ua = d => d.fart === "u" && (!AB.gsgIst(d.gsgf) || d.gsgf === "gsg:artikel");
  vorEin("nomen", [
    { t: "wahl", k: "gsgf", l: "Wörter", std: "", get o() { return buchAuswahl([["", "Zufall"]]).filter(x => an() || !x[0]); }, gen: true, wenn: d => d.modus === "faelle" && an() },
    { t: "wahl", k: "gsgs", l: "Sätze", std: "gsg:alle", get o() { return buchAuswahl([["gsg:alle", "Duden Grammatik: Alle"]]); }, gen: true, wenn: d => d.modus === "fallbest" },
    { t: "wahl", k: "fart", l: "Artikel", std: "b", o: [["b", "Bestimmter Artikel"], ["u", "Unbestimmter Artikel"]], gen: true, wenn: d => d.modus === "faelle" && (!AB.gsgIst(d.gsgf) || d.gsgf === "gsg:artikel") },
    { t: "wahl", k: "fzahl", l: "Zahl", std: "sg", o: [["sg", "Einzahl"], ["pl", "Mehrzahl"], ["misch", "Gemischt"]], gen: true, wenn: d => d.modus === "faelle" && !ua(d) },
    { t: "zahl", k: "nf", l: "Anzahl Wörter", min: 1, max: 4, gen: true, wenn: d => d.modus === "faelle" },
    { t: "zahl", k: "ns", l: "Anzahl Sätze", min: 2, max: 12, gen: true, wenn: d => d.modus === "fallbest" },
    { t: "an", k: "fvorg", l: "1. Fall vorgegeben", wenn: d => d.modus === "faelle" },
    { t: "an", k: "ffrage", l: "Fragewörter als Hilfe", wenn: d => MEIN(d.modus) },
  ], "n");
}

/* =====================================================================
   Lückentext: Sätze aus dem Buch – Artikel, Adjektiv, Pronomen, Bindewörter, Relativsatz, indirekter Fragesatz
   [Wort] = Lücke; Wortspeicher mit den Lösungen
   ===================================================================== */
const LT = {
  artikel: ["Bestimmter und unbestimmter Artikel", "Setze den passenden Artikel ein.", [
    ["21", "Zu unserem Haus gehört [ein] Garten. [Der] Garten ist klein. An seinem Ende steht [eine] Mauer. [Die] Mauer ist alt und etwas baufällig. Auf der Mauer liegt [ein] Häuschen. [Das] Häuschen gehört einer Schnecke."],
    ["21", "Ich habe [kein] Häuschen."],
    ["25", "[der] Kuss, [ein] Kuss, [kein] Kuss"], ["25", "[die] Liebe, [eine] Liebe, [keine] Liebe"], ["25", "[das] Lied, [ein] Lied, [kein] Lied"]]],
  adjektiv: ["Adjektiv vor dem Nomen", "Setze die passende Form des Adjektivs ein.", [
    ["27", "Der [alte] Esel schreit. Das Fell des [alten] Esels ist struppig. Dem [alten] Esel fällt das Tragen schwer. Den [alten] Esel will keiner mehr."],
    ["27", "Die [alte] Gans schnattert. Das Gefieder der [alten] Gans ist stumpf. Der [alten] Gans fällt das Fliegen schwer. Die [alte] Gans will keiner mehr."],
    ["28", "Das [alte] Schaf blökt. Die Wolle des [alten] Schafes ist dünn. Dem [alten] Schaf fällt das Gehen schwer. Das [alte] Schaf will keiner mehr."],
    ["28", "Es waren einmal ein [alter] Esel, ein [altes] Schaf, eine [alte] Gans, die ..."],
    ["25", "der [erste] Kuss, ein [erster] Kuss, kein [erster] Kuss"], ["25", "die [große] Liebe, eine [große] Liebe, keine [große] Liebe"], ["25", "das [schöne] Lied, ein [schönes] Lied, kein [schönes] Lied"]]],
  pronomen: ["Personalpronomen ersetzen", "Setze das passende Pronomen ein.", [
    ["53", "Sina holt mich zum Fußball ab. [Sie] steht vor der Tür."], ["53", "Ich suche mein Trikot. [Es] hängt noch im Bad."], ["53", "Wo ist mein Ball? [Er] liegt unter meinem Bett."],
    ["53", "Am Himmel ziehen Regenwolken auf. [Sie] stören uns nicht."], ["53", "Ich gehe mit Sina raus. [Wir] sind ja nicht aus Zucker."], ["53", "[Es] schneit. [Es] donnert. [Es] blitzt. [Es] regnet."]]],
  personal: ["Personalpronomen in den Fällen", "Setze das passende Pronomen ein.",
    PERSON.map(p => [p[0], [1, 2, 3].map(i => p[i]).map(s => s.replace(/\{([^}]*)\}/, "[$1]")).join(" ")])],
  demo: ["Demonstrativpronomen", "Setze das passende Pronomen ein.", [
    ["61", "Ich brauche einen Mantel. [Dieser] ist zu klein. Passt der Mantel? [Jener] neulich passte besser."], ["61", "Ich brauche eine Hose. [Diese] ist zu eng. Passt die Hose? [Jene] neulich passte besser."],
    ["61", "Ich brauche ein T-Shirt. [Dieses] ist zu weit. Passt das T-Shirt? [Jenes] neulich passte besser."]]],
  bindewort: ["Bindewörter im Nebensatz", "Setze das passende Bindewort ein.", [
    ["114", "Luzie macht Experimente [und] ihre Freundin kocht Tee."], ["114", "Luzie macht Experimente, [während] ihre Freundin Tee kocht."],
    ["116", "Luzie forscht in ihrem Labor, [wo] alle ihre Geräte stehen."], ["116", "Luzie forscht in ihrem Labor, [seit] ihr Opa es finanziert hat."], ["116", "Luzie forscht in ihrem Labor, [weil] sie dort ungestört arbeiten kann."],
    ["116", "Luzie forscht in ihrem Labor, [indem] sie sich immer wieder neue Fragen stellt."], ["116", "Luzie forscht in ihrem Labor, [obwohl] sie Mathe üben müsste."],
    ["116", "Luzie forscht in ihrem Labor, [damit] sie nicht die Küche verwüstet."], ["116", "Luzie forscht in ihrem Labor, [wenn] sie Zeit hat."],
    ["117", "Das Skagerrak ist da, [wo] sich Nordsee und Ostsee treffen."], ["117", "Man sieht dort genau, [woher] der Wind weht."], ["117", "Ich beobachte täglich, [wohin] die Schiffe fahren."],
    ["117", "Wir machen Wanderungen, [seit] ich laufen kann."], ["117", "Wir waren durchgefroren, [als] wir neulich nach Hause kamen."], ["117", "Es gab heiße Schokolade, [nachdem] ich geduscht hatte."],
    ["117", "Mama duschte, [während] ich es mir gemütlich machte."], ["117", "Ich stibitzte ihre Wolldecke, [bevor] sie aus dem Bad kam."],
    ["118", "Der Igel hat kaum Feinde, [weil] er spitze Stacheln hat."], ["118", "Nur Autos sind seine Feinde, [da] er bei Gefahr nicht wegläuft."],
    ["118", "Es ist erstaunlich, [wie] sich manche Tiere tarnen."], ["118", "Der Schneehase tarnt sich, [indem] er mit den Jahreszeiten die Farbe seines Felles wechselt."],
    ["118", "Der Adventskranz brannte, [obwohl] wir aufgepasst hatten."], ["118", "Das war ein Schreck, [auch wenn] dabei nichts passiert ist."],
    ["119", "Das Sicherheitsschloss wurde eingebaut, [damit] Einbrecher keine Chance haben."], ["119", "Wir hoffen, [dass] sich der Einbau lohnt."],
    ["119", "Das Schloss ist sogar elektronisch gesichert, [sodass] bestimmt nichts mehr passieren wird."], ["119", "Rufe mich an, [falls] du Hilfe brauchst."],
    ["119", "Ich komme, [wenn] ich mit meiner Arbeit fertig bin."], ["119", "Die wird schnell erledigt sein, [sofern] nichts dazwischenkommt."]]],
  relativ: ["Relativsatz", "Setze das passende Relativpronomen ein.", [
    ["120", "Dort sitzt ein Junge, [der] auf den Bus wartet."], ["120", "Dort steht eine Frau, [die] auf den Bus wartet."], ["120", "Dort hüpft ein Mädchen herum, [das] auf den Bus wartet."],
    ["120", "Die Jungen, [die] warten, sitzen auf dem Bürgersteig."], ["120", "Einige, [die] auf den Bus warten, sitzen auf einer Bank."], ["120", "Es gibt keinen, [der] meckert."],
    ["121", "Der Bus, [der] Verspätung hat, kommt endlich."], ["121", "Der Bus, [dessen] Windschutzscheibe zerbrochen ist, wird repariert."],
    ["121", "Der Bus, [dem] eine neue Scheibe eingesetzt werden muss, wird ausgewechselt."], ["121", "Der Ersatzbus, [den] alle erwarten, ist total voll."],
    ["121", "Die Frau, neben [der] ich auf den Bus gewartet habe, steigt als Erste ein."], ["121", "Der Platz, auf [dem] ich sonst sitze, ist besetzt."],
    ["121", "Einige, mit [denen] ich auf den Bus gewartet habe, gehen zu Fuß."]]],
  indirekt: ["Indirekter Fragesatz", "Setze das passende Fragewort ein.", [
    ["122", "Schreib mir auf, [was] ich in der Stadt besorgen soll."], ["122", "Entscheidet euch, [wer] von euch mitfahren will."], ["122", "Ich weiß nicht, [wie] spät es ist."],
    ["122", "Ich habe dir schon gesagt, [wann] der Bus kommt."], ["122", "Sage mir schnell, [wie viele] Minuten es bis zur Haltestelle sind."],
    ["122", "Ich frage mich, [warum] du immer so spät dran bist."], ["122", "Ich sage euch Bescheid, [ob] ich den Bus erreicht habe."]]],
};
const LT_ANW = Object.values(LT).map(v => v[1]);
{
  const T = B.lueckentext, g0 = T.gen;
  vorEin("lueckentext", [
    { t: "wahl", k: "gsgl", l: "Text", std: "", get o() { return [["", "Eigener Text"], ...Object.entries(LT).map(([k, v]) => ["gsg:" + k, "Duden Grammatik: " + v[0]])]; }, gen: true, wenn: () => an() },
    { t: "zahl", k: "lzahl", l: "Anzahl Sätze", min: 1, max: 12, std: 4, gen: true, wenn: d => AB.gsgIst(d.gsgl) },
  ], "text");
  { const n0 = T.neu; T.neu = () => ({ ...n0(), gsgl: "", lzahl: 4 }); }
  T.gen = function (d, ...r) {
    if (!d.buch && AB.gsgIst(d.gsgl) && LT[d.gsgl.slice(4)]) {
      const key = d.gsgl + "|" + (d.lzahl || 4);
      if (d._gk === key && d.text !== d._gt) { d.gsgl = ""; AB.gsgHerkunft(d, null); delete d._gk; delete d._gt; }   // Text selbst geändert: nicht überschreiben
      else {
        const [, anw, eintraege] = LT[d.gsgl.slice(4)], w = nimmGeordnet(eintraege, d.lzahl || 4);
        d.text = d._gt = w.map(e => e[1]).join("\n"); d._gk = key;
        if (d._gl !== d.gsgl) { d.einmal = true; d._gl = d.gsgl; }
        setzeAnw(d, ["Setze die passenden Wörter ein.", ...LT_ANW], anw);
        AB.gsgHerkunft(d, { seiten: w.flatMap(e => alsSeiten(e[0])) });
      }
    }
    return g0.call(this, d, ...r);
  };
}

/* =====================================================================
   Im Text markieren: Haupt- und Nebensatz, Bindewort, Relativpronomen, Fragewort
   Eintrag: Hauptsatz ~Nebensatz mit {Bindewort}~ Hauptsatz
   ===================================================================== */
const MK = {
  nebensatz: ["Haupt- und Nebensatz", "Bindewort", [
    ["114", "Luzie macht Experimente, ~{während} ihre Freundin Tee kocht~."],
    ["116", "Luzie forscht in ihrem Labor, ~{wo} alle ihre Geräte stehen~."], ["116", "Luzie forscht in ihrem Labor, ~{seit} ihr Opa es finanziert hat~."],
    ["116", "Luzie forscht in ihrem Labor, ~{weil} sie dort ungestört arbeiten kann~."], ["116", "Luzie forscht in ihrem Labor, ~{indem} sie sich immer wieder neue Fragen stellt~."],
    ["116", "Luzie forscht in ihrem Labor, ~{obwohl} sie Mathe üben müsste~."], ["116", "Luzie forscht in ihrem Labor, ~{damit} sie nicht die Küche verwüstet~."],
    ["116", "Luzie forscht in ihrem Labor, ~{wenn} sie Zeit hat~."],
    ["117", "Das Skagerrak ist da, ~{wo} sich Nordsee und Ostsee treffen~."], ["117", "Man sieht dort genau, ~{woher} der Wind weht~."], ["117", "Ich beobachte täglich, ~{wohin} die Schiffe fahren~."],
    ["117", "Wir machen Wanderungen, ~{seit} ich laufen kann~."], ["117", "Wir waren durchgefroren, ~{als} wir neulich nach Hause kamen~."], ["117", "Es gab heiße Schokolade, ~{nachdem} ich geduscht hatte~."],
    ["117", "Mama duschte, ~{während} ich es mir gemütlich machte~."], ["117", "Ich stibitzte ihre Wolldecke, ~{bevor} sie aus dem Bad kam~."],
    ["118", "Der Igel hat kaum Feinde, ~{weil} er spitze Stacheln hat~."], ["118", "Nur Autos sind seine Feinde, ~{da} er bei Gefahr nicht wegläuft~."],
    ["118", "Es ist erstaunlich, ~{wie} sich manche Tiere tarnen~."], ["118", "Der Schneehase tarnt sich, ~{indem} er mit den Jahreszeiten die Farbe seines Felles wechselt~."],
    ["118", "Der Adventskranz brannte, ~{obwohl} wir aufgepasst hatten~."], ["118", "Das war ein Schreck, ~{auch wenn} dabei nichts passiert ist~."],
    ["119", "Das Sicherheitsschloss wurde eingebaut, ~{damit} Einbrecher keine Chance haben~."], ["119", "Wir hoffen, ~{dass} sich der Einbau lohnt~."],
    ["119", "Das Schloss ist sogar elektronisch gesichert, ~{sodass} bestimmt nichts mehr passieren wird~."], ["119", "Rufe mich an, ~{falls} du Hilfe brauchst~."],
    ["119", "Ich komme, ~{wenn} ich mit meiner Arbeit fertig bin~."], ["119", "Die wird schnell erledigt sein, ~{sofern} nichts dazwischenkommt~."]]],
  relativ: ["Relativsatz", "Relativpronomen", [
    ["120", "Dort sitzt ein Junge, ~{der} auf den Bus wartet~."], ["120", "Dort steht eine Frau, ~{die} auf den Bus wartet~."], ["120", "Dort hüpft ein Mädchen herum, ~{das} auf den Bus wartet~."],
    ["120", "Die Jungen, ~{die} warten~, sitzen auf dem Bürgersteig."], ["120", "Einige, ~{die} auf den Bus warten~, sitzen auf einer Bank."], ["120", "Es gibt keinen, ~{der} meckert~."],
    ["121", "Der Bus, ~{der} Verspätung hat~, kommt endlich."], ["121", "Der Bus, ~{dessen} Windschutzscheibe zerbrochen ist~, wird repariert."],
    ["121", "Der Bus, ~{dem} eine neue Scheibe eingesetzt werden muss~, wird ausgewechselt."], ["121", "Der Ersatzbus, ~{den} alle erwarten~, ist total voll."],
    ["121", "Die Frau, ~neben {der} ich auf den Bus gewartet habe~, steigt als Erste ein."], ["121", "Der Platz, ~auf {dem} ich sonst sitze~, ist besetzt."],
    ["121", "Einige, ~mit {denen} ich auf den Bus gewartet habe~, gehen zu Fuß."]]],
  indirekt: ["Indirekter Fragesatz", "Fragewort", [
    ["122", "Schreib mir auf, ~{was} ich in der Stadt besorgen soll~."], ["122", "Entscheidet euch, ~{wer} von euch mitfahren will~."], ["122", "Ich weiß nicht, ~{wie} spät es ist~."],
    ["122", "Ich habe dir schon gesagt, ~{wann} der Bus kommt~."], ["122", "Sage mir schnell, ~{wie viele} Minuten es bis zur Haltestelle sind~."],
    ["122", "Ich frage mich, ~{warum} du immer so spät dran bist~."], ["122", "Ich sage euch Bescheid, ~{ob} ich den Bus erreicht habe~."]]],
};
const MK_ANW = { haupt: "Unterstreiche den Hauptsatz blau und den Nebensatz rot.", Bindewort: "Kreise das Bindewort ein.", Relativpronomen: "Kreise das Relativpronomen ein.", Fragewort: "Kreise das Fragewort ein." };
{
  const seg = (t, f) => { const m = /^([\s,]*)([\s\S]*?)([\s,.!?]*)$/.exec(t); return m[2] ? `${m[1]}[${f}:${m[2]}]${m[3]}` : t; };
  const mkSatz = (e, modus) => {
    const p = e.split("~");
    if (modus === "wort") return p.join("").replace(/\{([^}]*)\}/, "[$1]").replace(/\{([^}]*)\}/g, "$1");
    return p.map((t, i) => seg(t.replace(/[{}]/g, ""), i % 2 ? "r" : "b")).join("");
  };
  const mkGen0 = B.markieren.gen;
  B.markieren.gen = function (d) {
    if (d.buch || !AB.gsgIst(d.gsgm) || !MK[d.gsgm.slice(4)]) return mkGen0?.call(this, d);
    const [, wortArt, eintraege] = MK[d.gsgm.slice(4)], w = nimm(eintraege, d.mzahl || 4);
    d.text = w.map(e => mkSatz(e[1], d.mkmodus === "wort" ? "wort" : "haupt")).join("\n");
    d.art = d.mkmodus === "wort" ? "kreis" : "unter"; d.liste = false;
    setzeAnw(d, ["Unterstreiche alle Nomen.", ...Object.values(MK_ANW)], d.mkmodus === "wort" ? MK_ANW[wortArt] : MK_ANW.haupt);
    AB.gsgHerkunft(d, { seiten: w.flatMap(e => alsSeiten(e[0])) });
  };
  vorEin("markieren", [
    { t: "wahl", k: "gsgm", l: "Sätze", std: "", get o() { return [["", "Eigener Text"], ...Object.entries(MK).map(([k, v]) => ["gsg:" + k, "Duden Grammatik: " + v[0]])]; }, gen: true, wenn: () => an() },
    { t: "wahl", k: "mkmodus", l: "Aufgabe", std: "haupt", o: [["haupt", "Hauptsatz und Nebensatz"], ["wort", "Wort im Nebensatz"]], gen: true, wenn: d => AB.gsgIst(d.gsgm) },
    { t: "zahl", k: "mzahl", l: "Anzahl Sätze", min: 1, max: 8, std: 4, gen: true, wenn: d => AB.gsgIst(d.gsgm) },
    { t: "wuerfel", l: "Neue Sätze", wenn: d => AB.gsgIst(d.gsgm) },
  ], "text");
  { const n0 = B.markieren.neu; B.markieren.neu = () => ({ ...n0(), gsgm: "", mkmodus: "haupt", mzahl: 4 }); }
}

/* =====================================================================
   Sätze umschreiben: direkter Fragesatz → indirekter Fragesatz (gsg S. 122)
   ===================================================================== */
const UM_INDIREKT = [
  ["Was soll ich in der Stadt besorgen?", "Schreib mir auf, …", "Schreib mir auf, was ich in der Stadt besorgen soll."],
  ["Wer von euch will mitfahren?", "Entscheidet euch, …", "Entscheidet euch, wer von euch mitfahren will."],
  ["Wie spät ist es?", "Ich weiß nicht, …", "Ich weiß nicht, wie spät es ist."],
  ["Wann kommt der Bus?", "Ich habe dir schon gesagt, …", "Ich habe dir schon gesagt, wann der Bus kommt."],
  ["Wie viele Minuten sind es bis zur Haltestelle?", "Sage mir schnell, …", "Sage mir schnell, wie viele Minuten es bis zur Haltestelle sind."],
  ["Warum bist du immer so spät dran?", "Ich frage mich, …", "Ich frage mich, warum du immer so spät dran bist."],
];
const UM_ANW = "Schreibe den Satz als indirekten Fragesatz auf.";
{
  B.umschreiben.gen = function (d) {
    if (d.buch || !AB.gsgIst(d.gsgu)) return;
    const w = nimm(UM_INDIREKT, d.uzahl || 3);
    d.text = w.map(([f, a, l]) => `${f}  →  ${a} = ${l}`).join("\n"); d.zeilen = 0;
    setzeAnw(d, ["Schreibe die Sätze neu.", "Schreibe die Sätze neu. Ersetze das Wort „machen“."], UM_ANW);
    AB.gsgHerkunft(d, { seiten: [122] });
  };
  vorEin("umschreiben", [
    { t: "wahl", k: "gsgu", l: "Sätze", std: "", get o() { return [["", "Eigene Sätze"], ["gsg:indirekt", "Duden Grammatik: Indirekter Fragesatz"]]; }, gen: true, wenn: () => an() },
    { t: "zahl", k: "uzahl", l: "Anzahl Sätze", min: 1, max: 6, std: 3, gen: true, wenn: d => AB.gsgIst(d.gsgu) },
    { t: "wuerfel", l: "Neue Sätze", wenn: d => AB.gsgIst(d.gsgu) },
  ], "text");
  { const n0 = B.umschreiben.neu; B.umschreiben.neu = () => ({ ...n0(), gsgu: "", uzahl: 3 }); }
}

/* =====================================================================
   Wörter sortieren: Konkreta und Abstrakta (gsg S. 8–9)
   ===================================================================== */
const KONKRET = ["das Kind", "die Spinne", "das Buch", "der Baum", "die Frau", "die Tulpe", "der Kater", "der Korb", "die Henne", "der Hahn", "die Kiste", "die Tasche", "das Bild", "Max", "Mannheim", "Rhein", "Berlin", "Frankreich", "Insekten", "Möbel", "Obst", "Wasser", "Salz", "Wolle"];
const ABSTRAKT = ["die Freude", "das Glück", "die Klugheit", "die Kunst", "die Wut", "der Traum", "die Musik", "die Jugend", "der Reichtum", "die Liebe", "die Freundschaft", "die Fröhlichkeit", "die Sauberkeit", "die Kindheit", "die Schönheit"];
{
  const S0 = B.sortieren, g0 = S0.gen;
  S0.gen = function (d, ...r) {
    if (d.art === "nomenart" && !d.buch) {
      const je = Math.min(d.jena || 5, ABSTRAKT.length);
      d.kat = [["Konkreta", nimm(KONKRET, je)], ["Abstrakta", nimm(ABSTRAKT, je)]]; d.mix = mischen(d.kat.flatMap(([, w]) => w));
      setzeAnw(d, ["Sortiere die Wörter.", "Nomen werden großgeschrieben. Für ein Nomen gibt es Beweise. Ich trage die Nomen in die passende Spalte ein."], "Sortiere die Wörter.");
      AB.gsgHerkunft(d, { seiten: [8, 9] }); return;
    }
    return g0.call(this, d, ...r);
  };
  erweitereO("sortieren", "art", [["nomenart", "Konkreta und Abstrakta"]]);
  nachEin("sortieren", [{ t: "zahl", k: "jena", l: "Wörter je Spalte", min: 3, max: 10, std: 5, gen: true, wenn: d => d.art === "nomenart" }], "anzahl");
  { const n0 = S0.neu; S0.neu = () => ({ ...n0(), jena: 5 }); }
}

/* =====================================================================
   Wortbausteine: Wortartwechsel (gsg S. 82)
   ===================================================================== */
const WAW = {
  vn: ["Verb → Nomen", ["rufen = der Ruf", "fallen = der Fall", "stoßen = der Stoß", "knallen = der Knall"]],
  av: ["Adjektiv → Verb", ["welk = welken", "sicher = sichern", "gesund = gesunden", "locker = lockern"]],
  nv: ["Nomen → Verb", ["der Test = testen", "der Bagger = baggern", "die Rast = rasten", "der Hunger = hungern"]],
};
{
  const W = B.wortbausteine, g0 = W.gen;
  W.gen = function (d, ...r) {
    const res = g0.call(this, d, ...r);
    if (!d.buch && d.modus === "umbilden" && AB.gsgIst(d.gsgw)) {
      const k = d.gsgw.slice(4);
      d.paare = (k === "alle" ? Object.values(WAW).flatMap(v => nimm(v[1], 2)) : WAW[k]?.[1] || []).join("\n"); d.sp = 2;
      AB.gsgHerkunft(d, { seiten: [82] });
    }
    return res;
  };
  nachEin("wortbausteine", [{ t: "wahl", k: "gsgw", l: "Wörter", std: "", get o() { return [["", "Eigene Wörter"], ...Object.entries(WAW).map(([k, v]) => ["gsg:" + k, "Duden Grammatik: " + v[0]]), ["gsg:alle", "Duden Grammatik: Wortartwechsel gemischt"]]; }, gen: true, wenn: d => d.modus === "umbilden" && an() }], "modus");
  { const n0 = W.neu; W.neu = () => ({ ...n0(), gsgw: "" }); }
}
})();
