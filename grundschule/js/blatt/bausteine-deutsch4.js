/* Arbeitsblatt – Satzglieder (Umstellprobe) und Bildergeschichte */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, mischen, baustein, lineatur, LINEATUR, x: esc } = AB;
const SV = p => `<svg viewBox="0 0 24 24"><path d="${p}"/></svg>`, BG_IC = { hoch: SV("M12 16V4M7 9l5-5 5 5M5 20h14"), gal: SV("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"), weg: SV("M6 6l12 12M18 6L6 18") };
const L = FARBE.loes;
const zeilen = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const gT = (y, inner, x = 0) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;

/* =====================================================================
   Satzglieder: Umstellprobe, Satzglieder trennen, Satzglieder bestimmen
   Ein Satz: Satzglieder mit | getrennt, die Art in geschweiften Klammern
   S Subjekt, P Prädikat, D Dativobjekt, A Akkusativobjekt, G Genitivobjekt, O Ortsangabe, Z Zeitangabe, B Grund, W Art und Weise
   Feld „Bezeichnungen“: Standard „Ortsangabe/Zeitangabe“, alternativ „adverbiale Bestimmung des Ortes/der Zeit/des Grundes/der Art und Weise“ (Duden Grundschulgrammatik S. 100–105; Prädikat dort „Prädikat (Satzaussage)“)
   ===================================================================== */
const ROLLE = {
  S: ["Subjekt", "Wer oder was?"], P: ["Prädikat", "Was tut …?"], D: ["Dativobjekt", "Wem?"],
  A: ["Akkusativobjekt", "Wen oder was?"], G: ["Genitivobjekt", "Wessen?"], O: ["Ortsangabe", "Wo?"], Z: ["Zeitangabe", "Wann?"], B: ["Grund", "Warum?"], W: ["Art und Weise", "Wie?"],
};
const ROLLE_ADV = { P: ["Prädikat (Satzaussage)"], O: ["adverbiale Bestimmung des Ortes"], Z: ["adverbiale Bestimmung der Zeit"], B: ["adverbiale Bestimmung des Grundes"], W: ["adverbiale Bestimmung der Art und Weise"] };
/* Name einer Satzglied-Art in Zeilen (lange Namen werden vor „des/der“ umbrochen, damit die Kärtchen schmal bleiben) und die Frage dazu */
const rolle = (d, r) => { const a = d.bez === "adverbial" && ROLLE_ADV[r] ? ROLLE_ADV[r][0] : ROLLE[r]?.[0] || "", m = /^(adverbiale Bestimmung) (d.*)$/.exec(a); return { zl: m ? [m[1], m[2]] : [a], name: a, frage: ROLLE[r]?.[1] || "" }; };
const SG_SAETZE = {
  leicht: [
    "Die Katze {S} | fängt {P} | eine Maus {A}.", "Lena {S} | liest {P} | ein spannendes Buch {A}.", "Der kleine Igel {S} | schläft {P} | im Laub {O}.",
    "Opa {S} | gießt {P} | die Blumen {A}.", "Die Kinder {S} | spielen {P} | auf dem Schulhof {O}.", "Tim {S} | malt {P} | einen bunten Drachen {A}.",
    "Der Bäcker {S} | backt {P} | frische Brötchen {A}.", "Die Vögel {S} | singen {P} | am Morgen {Z}.", "Der Hund {S} | wartet {P} | vor der Tür {O}.",
    "Meine Schwester {S} | trinkt {P} | warmen Kakao {A}.",
  ],
  mittel: [
    "Die Lehrerin {S} | erklärt {P} | den Kindern {D} | die Aufgabe {A}.", "Mia {S} | schenkt {P} | ihrer Mutter {D} | eine Blume {A}.",
    "Der Briefträger {S} | bringt {P} | uns {D} | ein Paket {A}.", "Am Nachmittag {Z} | füttert {P} | Paul {S} | die Hühner {A}.",
    "Die Oma {S} | erzählt {P} | den Enkeln {D} | eine Geschichte {A}.", "Im Herbst {Z} | sammeln {P} | die Kinder {S} | Kastanien {A}.",
    "Ben {S} | leiht {P} | seinem Freund {D} | sein Fahrrad {A}.", "Der Tierarzt {S} | untersucht {P} | im Stall {O} | das Pferd {A}.",
  ],
  knifflig: [
    "Am Montag {Z} | zeigt {P} | Frau Klein {S} | der Klasse {D} | einen Film {A}.", "Der Fuchs {S} | sucht {P} | in der Nacht {Z} | im Wald {O} | Futter {A}.",
    "Heute {Z} | backen {P} | wir {S} | im Klassenzimmer {O} | Waffeln {A}.", "Nach der Schule {Z} | schreibt {P} | Lea {S} | ihrer Freundin {D} | einen Brief {A}.",
    "Im Sommer {Z} | bauen {P} | die Schwalben {S} | unter dem Dach {O} | ihre Nester {A}.", "Der Zoowärter {S} | gibt {P} | den Affen {D} | am Mittag {Z} | Bananen {A}.",
  ],
};
const SG_ANW = { trennen: "Trenne die Satzglieder durch Striche.", umstellen: "Stelle die Satzglieder um. Schreibe den neuen Satz auf.", bestimmen: "Bestimme die Satzglieder. Frage danach." };
const KLEIN = new Set("der die das den dem des ein eine einen einem einer wir ich du er sie es ihr am im nach heute in auf vor unter meine mein seine sein ihre alle manchmal unterm aus wegen aufgrund geduldig".split(" "));
function sgParse(s) {
  const m = /([.!?])\s*$/.exec(s), punkt = m ? m[1] : ".", rumpf = m ? s.slice(0, m.index) : s;
  const teile = rumpf.split("|").map(t => { const r = /\{([SPDAGOZBW])\}/.exec(t); return { t: t.replace(/\{[A-Z]\}/g, "").trim(), r: r ? r[1] : "" }; }).filter(t => t.t);
  return { teile, punkt };
}
const gross1 = t => t.charAt(0).toUpperCase() + t.slice(1);
const klein1 = t => { const w = t.split(" ")[0]; return KLEIN.has(w.toLowerCase()) ? t.charAt(0).toLowerCase() + t.slice(1) : t; };
/* Umgestellter Satz für die Lösung: ein anderes Satzglied nach vorn, Prädikat bleibt an zweiter Stelle */
function umgestellt(p) {
  const t = p.teile; if (t.length < 3) return "";
  const pi = t.findIndex(x => x.r === "P"), verb = pi >= 0 ? pi : 1;
  const kand = (t[0].r === "S" ? ["Z", "B", "W", "O", "D", "A", "G"] : ["S", "Z", "B", "W", "O", "D", "A", "G"]).map(r => t.findIndex((x, i) => i !== 0 && i !== verb && x.r === r)).find(i => i >= 0) ?? t.findIndex((_, i) => i !== 0 && i !== verb);
  if (kand < 0) return "";
  const rest = t.filter((_, i) => i !== kand && i !== verb).map((x, i) => i === 0 && t[0] === x ? klein1(x.t) : x.t);
  return [gross1(t[kand].t), t[verb].t, ...rest].join(" ") + p.punkt;
}
function sgGen(d) {
  if (!d.anw || Object.values(SG_ANW).includes(d.anw)) d.anw = SG_ANW[d.modus || "trennen"];
  const gsg = AB.gsgIst(d.saetze) ? AB.gsgWahl("sg", d.saetze, d.n || 4) : null;   // Duden Grundschulgrammatik
  AB.gsgHerkunft(d, gsg);
  if (gsg) { d.liste = gsg.items.map(e => e[0]); return; }
  const pool = d.saetze === "eigen" ? zeilen(d.text) : SG_SAETZE[d.saetze || "leicht"] || SG_SAETZE.leicht;
  d.liste = d.saetze === "eigen" ? pool.slice(0, d.n || 4) : mischen(pool.slice()).slice(0, Math.min(d.n || 4, pool.length));
}
baustein("satzglieder", {
  name: "Satzglieder", kat: "deutsch", such: "satzglieder umstellprobe subjekt prädikat objekt satz grammatik ortsangabe zeitangabe adverbiale bestimmung genitivobjekt grund art und weise satzaussage",
  ic: "M3 8h5v8H3zM10 8h4v8h-4zM16 8h5v8h-5z",
  neu: () => ({ anw: SG_ANW.trennen, modus: "trennen", bez: "ortzeit", saetze: "leicht", n: 4, zl: 1, hilfe: true, text: "Die Katze {S} | fängt {P} | eine Maus {A}.\nIm Garten {O} | blühen {P} | die Tulpen {S}." }),
  anw: SG_ANW.trennen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["trennen", "Satzglieder trennen"], ["umstellen", "Umstellprobe"], ["bestimmen", "Satzglieder bestimmen"]], gen: true },
    { t: "wahl", k: "saetze", l: "Sätze", get o() { return [["leicht", "Drei Satzglieder"], ["mittel", "Mit Objekten"], ["knifflig", "Mit Orts- und Zeitangaben"], ...AB.gsgOptionen("sg"), ["eigen", "Eigene Sätze"]]; }, gen: true },
    { t: "lang", k: "text", l: "Sätze (Satzglieder mit | trennen, Art in Klammern: {S} {P} {D} {A} {G} {O} {Z} {B} {W})", zeilen: 5, gen: true, wenn: d => d.saetze === "eigen" },
    { t: "zahl", k: "n", l: "Anzahl Sätze", min: 1, max: 8, gen: true },
    { t: "zahl", k: "zl", l: "Zeilen je Satz", min: 1, max: 3, wenn: d => d.modus === "umstellen" },
    { t: "an", k: "hilfe", l: "Fragen als Hilfe", wenn: d => d.modus === "bestimmen" },
    { t: "wahl", k: "bez", l: "Bezeichnungen", o: [["ortzeit", "Ortsangabe / Zeitangabe"], ["adverbial", "adverbiale Bestimmung des Ortes / der Zeit"]], std: "ortzeit", wenn: d => d.modus === "bestimmen" }, { t: "wuerfel" }],
  stufen: { leicht: { saetze: "leicht", modus: "trennen" }, mittel: { saetze: "mittel", modus: "umstellen" }, knifflig: { saetze: "knifflig", modus: "bestimmen" } },
  gen: sgGen,
  render(d, c) {
    if (!d.liste) sgGen(d);
    const o = { fam: c.fam, size: c.size }, fs = c.size * PT, saetze = d.liste.map(sgParse);
    let y = 0, svg = ""; const br = [];
    if (d.modus === "bestimmen" && d.hilfe !== false) {
      const da = [..."SPDAGOZBW"].filter(r => saetze.some(p => p.teile.some(t => t.r === r)));
      const text = da.map(r => `${rolle(d, r).name}: ${ROLLE[r][1]}`).join("   ·   ");
      const s = satz(text, { w: c.w, size: c.size * .72, fam: c.fam, farbe: FARBE.grau, y0: 0 });
      svg += s.svg; y = s.h + 2.5; br.push(y);
    }
    saetze.forEach((p, si) => {
      if (d.modus === "trennen") {
        // alle Wörter gleich weit auseinander, damit die Grenzen nicht verraten werden
        const gap = Math.max(4, fs * 1.1), lh = fs * 2.1; let xx = 0, zy = y + lh * .62;
        const woerter = []; p.teile.forEach((t, ti) => t.t.split(/\s+/).forEach((w, wi, arr) => woerter.push({ w: w + (ti === p.teile.length - 1 && wi === arr.length - 1 ? p.punkt : ""), ende: wi === arr.length - 1 && ti < p.teile.length - 1 })));
        woerter.forEach(({ w, ende }) => {
          const bw = txtBreite(w, o);
          if (xx + bw > c.w && xx > 0) { xx = 0; zy += lh; }
          svg += txt(xx, zy, w, o);
          if (ende && c.loes) svg += S.linie(xx + bw + gap / 2, zy - fs * .95, xx + bw + gap / 2, zy + fs * .3, { farbe: L, d: .6, rund: true });
          xx += bw + gap;
        });
        y = zy + lh * .35;
      } else {
        // Satzglieder als Kärtchen
        const pad = 2.2, ch = fs * 1.65, lab = c.size * .72, lh = lab * PT * 1.15, nl = Math.max(1, ...p.teile.map(t => rolle(d, t.r).zl.length)), unter = d.modus === "bestimmen" ? fs * 1.9 + (nl - 1) * lh : 0;
        let xx = 0, zy = y;
        p.teile.forEach((t, ti) => {
          const tt = t.t + (ti === p.teile.length - 1 ? p.punkt : ""), labW = d.modus === "bestimmen" ? Math.max(0, ...rolle(d, t.r).zl.map(z => txtBreite(z, { fam: c.fam, size: lab }))) + 2 : 0;
          const w = Math.max(txtBreite(tt, o) + 2 * pad, labW, 12);
          if (xx + w > c.w && xx > 0) { xx = 0; zy += ch + unter + 3; }
          svg += S.rect(xx, zy, w, ch, { d: .35, rx: 1.5, fill: "#fbfaf6", farbe: "#9aa3ad" }) + txt(xx + w / 2, zy + ch * .68, tt, { ...o, anchor: "mitte" });
          if (unter) {
            svg += S.linie(xx + 1, zy + ch + unter - 1.5, xx + w - 1, zy + ch + unter - 1.5, { farbe: "#9aa3ad", d: .25 });
            if (c.loes && t.r) rolle(d, t.r).zl.forEach((z, zi, za) => { svg += txt(xx + w / 2, zy + ch + unter - 2.6 - (za.length - 1 - zi) * lh, z, { fam: c.fam, size: lab, anchor: "mitte", farbe: L }); });
          }
          xx += w + 2.5;
        });
        y = zy + ch + unter + 2;
        if (d.modus === "umstellen") {
          const art = linArt(d, c), zl0 = Math.max(1, d.zl || 1);
          let Lz = lineatur(art, c.w, zl0);
          { /* längere Sätze (z. B. aus dem Buch): so viele Zeilen, wie die Lösung braucht */
            let n = 1, z = ""; const lo = { fam: c.fam, size: AB.lineaturGroesse(art, c.fam, c.size) };
            for (const w of umgestellt(p).split(" ")) { const neu = z ? z + " " + w : w; if (z && txtBreite(neu, lo) > c.w - 2 - (Lz.x0 || 0)) { n++; z = w; } else z = neu; }
            if (n > zl0) Lz = lineatur(art, c.w, n);
          }
          svg += gT(y + 1, Lz.svg);
          if (c.loes) {
            // Lösung in der Lineatur: Schriftgröße passend zum Mittelband, auf der Grundlinie, bei Bedarf in die nächste Zeile
            const u = umgestellt(p), lo = { fam: c.fam, size: AB.lineaturGroesse(art, c.fam, c.size), farbe: L };
            let zeile = "", zi = 0;
            const raus = () => { if (zeile && zi < Lz.grund.length) svg += txt(1 + (Lz.x0 || 0), y + 1 + Lz.grund[zi], zeile, lo); zi++; zeile = ""; };
            for (const w of u.split(" ")) { const neu = zeile ? zeile + " " + w : w; if (zeile && txtBreite(neu, lo) > c.w - 2 - (Lz.x0 || 0)) { raus(); zeile = w; } else zeile = neu; }
            raus();
          }
          y += Lz.h + 1;
        }
      }
      y += si < saetze.length - 1 ? 3.5 : 0; br.push(y);
    });
    return { h: y, svg, br };
  },
});

/* =====================================================================
   Bildergeschichte: Bilder (eigene oder aus der Galerie) mit Schreiblinien,
   zum Ordnen, für Stichwörter oder leere Felder zum Malen
   ===================================================================== */
const BG_ANW = { schreiben: "Schau dir die Bilder genau an. Schreibe zu jedem Bild, was passiert.", ordnen: "Bringe die Bilder in die richtige Reihenfolge. Nummeriere.", stichwoerter: "Schreibe zu jedem Bild Stichwörter auf. Schreibe dann die Geschichte in dein Heft.", malen: "Male die Geschichte weiter und schreibe dazu." };
/* Fertige Bildfolgen aus dem Material (Reihenfolge = richtige Geschichte); ratio = Höhe/Breite */
const BG_VORLAGEN = {
  tannenbaum: { name: "Ein Tannenbaum für das Weihnachtsfest", quelle: "Abbildungen: Christian Junklewitz, Zebrafanclub (Klett 2025)", ratio: .93, n: 4, ws: "Schlitten, Vater und Sohn, Schnee" },
  hebel: { name: "Rico und Rita: Der große Stein (Hebel)", quelle: "Lesen mit Rico Schnabel, Heft 9–11 (Mildenberger), S. 22–23", ratio: 1.38, n: 8, ws: "" },
};
AB.BG_VORLAGEN = BG_VORLAGEN;
function bgVorlage(d) {
  if ((d.vorlage || "") === (d._vl || "")) return;
  d._vl = d.vorlage || "";
  const v = BG_VORLAGEN[d.vorlage]; if (!v) return;
  d.anzahl = v.n; d.sp = v.n > 4 ? 4 : 2;
  d.bilder = Array.from({ length: v.n }, (_, i) => ({ src: `bilder/deutsch/bildergeschichten/${d.vorlage}-${i + 1}.webp`, ratio: v.ratio }));
  if (v.ws && !d.wortspeicher) d.wortspeicher = v.ws;
}
function bgGen(d) {
  bgVorlage(d);
  if (!d.anw || Object.values(BG_ANW).includes(d.anw)) d.anw = BG_ANW[d.modus || "schreiben"];
  const n = d.anzahl || 4; let r;
  do r = mischen([...Array(n).keys()]); while (n > 2 && r.every((v, i) => v === i));
  d.reihe = r;
}
baustein("bildergeschichte", {
  name: "Bildergeschichte", kat: "deutsch", such: "bildergeschichte bilder geschichte schreiben erzählen reihenfolge ordnen stichwörter aufsatz tannenbaum weihnachten hebel rico",
  ic: "M3 4h8v7H3zM13 4h8v7h-8zM3 15h8M13 15h8M3 19h8M13 19h8",
  neu: () => ({ anw: BG_ANW.schreiben, modus: "schreiben", anzahl: 4, sp: 2, zl: 3, ueber: true, bilder: [], wortspeicher: "" }),
  anw: BG_ANW.schreiben,
  f: [{ t: "eigen", k: "bilder", l: "Bilder", html: d => `<div class="ab-bg-bilder">${Array.from({ length: d.anzahl || 4 }, (_, i) => { const b = (d.bilder || [])[i]; return `<div class="ab-bg-slot ${b?.src ? "" : "leer"}">${b?.src ? `<img src="${esc(b.src)}" alt="">` : `<span>${i + 1}</span>`}<div class="ab-bg-wz"><button data-a="bgHoch" data-i="${i}" data-tip="Hochladen">${BG_IC.hoch}</button><button data-a="bgGalerie" data-i="${i}" data-tip="Aus der Galerie">${BG_IC.gal}</button>${b?.src ? `<button data-a="bgWeg" data-i="${i}" data-tip="Entfernen">${BG_IC.weg}</button>` : ""}</div></div>`; }).join("")}</div>` },
    { t: "wahl", k: "vorlage", l: "Bildfolge", o: [["", "Eigene Bilder"], ...Object.entries(BG_VORLAGEN).map(([k, v]) => [k, v.name])], std: "", gen: true },
    { t: "wahl", k: "modus", l: "Aufgabe", o: [["schreiben", "Zu jedem Bild schreiben"], ["stichwoerter", "Stichwörter sammeln"], ["ordnen", "Bilder ordnen"], ["malen", "Felder zum Malen"]], gen: true },
    { t: "zahl", k: "anzahl", l: "Bilder", min: 2, max: 8, gen: true }, { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 4 },
    { t: "zahl", k: "zl", l: "Zeilen je Bild", min: 0, max: 8 },
    { t: "an", k: "ueber", l: "Zeile für die Überschrift" }, { t: "lang", k: "wortspeicher", l: "Wortspeicher (mit Komma getrennt)", zeilen: 2 },
    { t: "wuerfel", l: "Neu mischen", wenn: d => d.modus === "ordnen" }],
  gen: bgGen,
  aktion: {},
  render(d, c) {
    if (!d.reihe || d.reihe.length !== (d.anzahl || 4)) bgGen(d);
    const n = d.anzahl || 4, sp = Math.max(1, Math.min(d.sp || 2, n)), gap = 6, cw = (c.w - gap * (sp - 1)) / sp;
    /* Feldhöhe nach den Bildern: Hochformat-Bilder bekommen höhere Felder (höchstens quadratisch), statt winzig im Querformat zu stehen */
    const ras = (d.bilder || []).slice(0, n).map(b => b?.src && b.ratio).filter(Boolean), bh = cw * (ras.length ? Math.min(1, Math.max(.68, Math.min(...ras) * .95)) : .68);
    const o = { fam: c.fam, size: c.size }, fs = c.size * PT;
    let y = 0, svg = ""; const br = [];
    if (d.ueber) {
      const l = "Überschrift:", lw = txtBreite(l, o);
      svg += txt(0, fs * 1.2, l, o) + S.linie(lw + 3, fs * 1.4, c.w, fs * 1.4, { farbe: "#6f7b87", d: .3 });
      y = fs * 1.4 + 5; br.push(y);
    }
    const ws = String(d.wortspeicher || "").split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
    if (ws.length) {
      const pad = 3, lh = fs * 1.6; let xx = pad, zy = pad, inner = "";
      inner += txt(pad, zy + lh * .7, "Wortspeicher:", { ...o, size: c.size * .8, farbe: FARBE.grau }); xx += txtBreite("Wortspeicher:", { ...o, size: c.size * .8 }) + 6;
      for (const w of ws) { const bw = txtBreite(w, o); if (xx + bw > c.w - pad && xx > pad) { xx = pad; zy += lh; } inner += txt(xx, zy + lh * .7, w, o); xx += bw + 7; }
      const h = zy + lh + pad;
      svg += gT(y, S.rect(.2, .2, c.w - .4, h, { d: .35, rx: 2, strich: "1.6 1.1" }) + inner); y += h + 5; br.push(y);
    }
    const Lz = d.zl ? lineatur(linArt(d, c), cw, d.zl) : null;
    const reihen = Math.ceil(n / sp), zellH = bh + (Lz ? Lz.h + 2 : 0);
    for (let r = 0; r < reihen; r++) {
      for (let s = 0; s < sp; s++) {
        const i = r * sp + s; if (i >= n) break;
        const bildNr = d.modus === "ordnen" ? d.reihe[i] : i, b = (d.bilder || [])[bildNr];
        const x0 = s * (cw + gap), y0 = y;
        if (b?.src && d.modus !== "malen") {
          const ra = b.ratio || .75; let w = cw, h = cw * ra; if (h > bh) { h = bh; w = bh / ra; }
          svg += S.bild(b.src, x0 + (cw - w) / 2, y0 + (bh - h) / 2, w, h);
        }
        svg += S.rect(x0, y0, cw, bh, { d: .4, rx: 1.5 });
        if (!b?.src && d.modus !== "malen") svg += txt(x0 + cw / 2, y0 + bh / 2 + 1.5, "Bild " + (bildNr + 1), { fam: AB.bs(), size: 10, farbe: FARBE.hell, anchor: "mitte" });
        // Nummer: vorgegeben oder (beim Ordnen) leeres Kästchen
        const kb = fs * 1.5;
        svg += S.rect(x0 + 1.5, y0 + 1.5, kb, kb, { d: .35, rx: kb / 2, fill: "#fff" });
        if (d.modus !== "ordnen") svg += txt(x0 + 1.5 + kb / 2, y0 + 1.5 + kb * .72, String(i + 1), { ...o, size: c.size * .9, anchor: "mitte" });
        else if (c.loes) svg += txt(x0 + 1.5 + kb / 2, y0 + 1.5 + kb * .72, String(bildNr + 1), { ...o, size: c.size * .9, anchor: "mitte", farbe: L });
        if (Lz) svg += gT(y0 + bh + 2, Lz.svg, x0);
      }
      y += zellH; br.push(y); if (r < reihen - 1) y += 5;
    }
    return { h: y, svg, br };
  },
});
})();

/* ---------- Im Editor: Deutsch → Lesen lernen (Förderheft Lesen 3, Mildenberger, S. 63) ---------- */
(() => {
AB.themenBausteine ||= [];
const SAETZE = ["Mo spielt im [auf] Wald.", "Er entdeckt eine [wo] seltsame Tür.", "Sie befindet sich [verstecken] hinter einer Eiche.", "Mo ist neugierig und geht durch die [dreizehn] Tür.",
  "Die Tür führt in [wunderbar] eine fremde Welt.", "In dieser Welt können die Tiere sprechen [Zauber].", "Ein Fuchs begrüßt Mo [Wichtel] freundlich.", "Ein Rabe erklärt, dass Mo nun im Wunderwald [diese] ist.",
  "Eine kleine Fee flattert hin und [Blüte] her.", "Zwei Sonnenblumen singen ein schönes [spricht] Lied.", "[Wald] Mo entdeckt ein Einhorn auf einer Wiese.", "Das Einhorn frisst saftiges Gras [warum].",
  "Das Horn des Einhorns ist [fliegen] gedreht.", "Mo schaut in [zwei] den Himmel und staunt.", "Ein Pferd mit Flügeln fliegt auf ihn zu [Wesen].", "So ein Wesen nennt man [unter] Pegasus.",
  "Das geflügelte [ein] Pferd lächelt Mo an.", "Es fragt, ob Mo mit ihm fliegen möchte [Wunderwald].", "Mo nickt [auf] und steigt auf den Rücken des Pegasus.", "Beide [immer] sausen über den Wunderwald und lachen."];
AB.stolperMo = { saetze: SAETZE, herkunft: "Das Förderheft Lesen 3 (Mildenberger), S. 63" };   // Satzauswahl „Mo im Wunderwald“ in „Stolperwörter“
AB.themenBausteine.push({ fach: "deutsch", fachName: "Deutsch", thema: "lesen-lernen", themaName: "Lesen lernen", eintraege: [
  { name: "Blitzlesen: In jedem Satz ist ein Wort zu viel (Mo im Wunderwald)", typ: "markieren", ic: AB.B.markieren?.ic,
    d: { anw: "In jedem Satz ist ein Wort zu viel. Streiche es.", art: "streichen", text: SAETZE.join("\n"), herkunft: "Das Förderheft Lesen 3 (Mildenberger), S. 63" } },
] });
})();
