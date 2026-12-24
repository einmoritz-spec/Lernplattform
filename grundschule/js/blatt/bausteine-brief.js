/* Arbeitsblatt – Briefe (Deutsch): Was stimmt hier nicht?, An wen schreibst du?, Der Briefumschlag, E-Mail und Postkarte
   Aufbau persönlicher und förmlicher Briefe, Betreff nach Kroll-Gabriel 2019 (S. 49–56, 68–69), Umschlag nach Deutsche Post. Texte, Namen, Adressen und Zeichnungen: eigene (erfunden). */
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
  return { svg: (c.aufgabeNr ? txt(1.5, y + 6.6, AB.teilName(nr - 1), { fam: c.fam, size: c.size }) : kr(5, y + 4.4, 4, { d: .6 }) + txt(5, y + 6.6, String(nr), { fam: c.fam, size: c.size, anchor: "mitte" })) + t.svg, h };
}

const mm = (c, t, k = 1) => AB.txtBreite(t, { fam: c.fam, size: c.size * k });
const TX = (c, x, y, t, o = {}) => txt(x, y, t, { fam: c.fam, size: c.size, ...o });
const li = (a, y, b) => S.linie(a, y, b, y, { d: .3 });

/* =====================================================================
   1. Was stimmt hier nicht? – Fehler im Brief finden
   Zeilen aus Wörtern; Korrektur in der Lösung: ["Wort", Art, neu]
   gross = ersten Buchstaben ersetzen, komma = Komma fehlt, zuviel = letztes Zeichen weg, weg = streichen, neu = fehlt
   ===================================================================== */
const DATUM = "Erfurt, 12. Mai 2027";
const w = t => t.split(" ");
const BRIEF = {
  privat: { von: "Mia schreibt an ihre Oma.", datum: false, auf: "Findest du alle fünf Fehler? Markiere sie.", z: [
    ["Liebe", ["Oma", "komma"]], 0, [["Danke", "gross", "d"], ...w("für dein Paket. Der Schal ist so weich!")], w("Am Samstag habe ich ein Fußballspiel."), w("Kommst du zuschauen?"), 0, ["Viele", ["Grüße,", "zuviel"]], [["", "neu", "Deine Mia"]]] },
  amt: { von: "Die Klasse 4b schreibt an die Bürgermeisterin.", datum: true, auf: "Vier Stellen passen nicht. Findest du sie? Markiere sie.", z: [
    [["Hallo Frau Krüger,", "weg", "Sehr geehrte Frau Krüger,"]], 0, [...w("unser Spielplatz ist kaputt. Können"), ["sie", "gross", "S"], ...w("uns helfen?")], [...w("Wir möchten"), ["ihnen", "gross", "I"], ...w("gern zeigen, was fehlt.")], 0, [["Tschüss", "weg", "Mit freundlichen Grüßen"]], w("Klasse 4b")] },
};
const BF_ANW = "Lies den Brief.", ABSCHR = "Schreibe den Brief richtig auf ein Blatt.";
baustein("brieffehler", {
  name: "Was stimmt hier nicht?", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "brief fehler anrede gruß komma höflichkeitsform sie ihnen überarbeiten förmlich persönlich",
  ic: "M5 3h10l4 4v14H5zM15 3v4h4M8 11h8M8 15h5M15 14l3 3M18 14l-3 3",
  neu: () => ({ anw: BF_ANW, sym: ["lesen", "schreiben"], brief: "privat", abschr: true, auftrag2: "" }),
  anw: BF_ANW,
  f: [{ t: "wahl", k: "brief", l: "Brief", o: [["privat", "An die Oma"], ["amt", "An die Bürgermeisterin"]], std: "privat" }, { t: "an", k: "abschr", l: "Zweiter Auftrag", standard: true }, { t: "text", k: "auftrag2", l: "Text des zweiten Auftrags", platzhalter: ABSCHR, wenn: d => d.abschr !== false }],
  render(d, c) {
    const halb = c.w < 120, B = BRIEF[d.brief] || BRIEF.privat, rand = halb ? 5 : 10, k = halb ? 1 : 1.08, zh = halb ? 11.5 : 13, lz = mm(c, "a b", k) - mm(c, "ab", k);
    const kopf = satzT(c, B.von, 0, 0, c.w), y0 = kopf.h + 3;
    let innen = "", y = y0 + 11;
    if (B.datum || c.loes) innen += TX(c, c.w - (halb ? 15 : 20) - mm(c, DATUM), y, DATUM, { farbe: B.datum ? undefined : L });
    y += halb ? 11 : 10;
    for (const zeile of B.z) {
      if (!zeile) { y += halb ? 2.5 : 5; continue; }
      let x = rand;
      for (const teil of zeile) {
        const [t, art, neu] = Array.isArray(teil) ? teil : [teil], b = mm(c, t, k);
        if (x > rand && x + b > c.w - 4) { x = rand; y += zh - 2; }
        innen += t ? TX(c, x, y, t, { size: c.size * k }) : "";
        if (c.loes && art) {
          const st = { farbe: L, d: .9 };
          if (art === "komma") innen += pf(`M${r2(x + b + 1)} ${r2(y - .4)} l-.8 2.4`, st);
          if (art === "gross") innen += pf(`M${r2(x)} ${r2(y + 1.6)} h${r2(mm(c, t[0], k))}`, st) + TX(c, x, y - 5.2, neu, { farbe: L });
          if (art === "zuviel") innen += pf(`M${r2(x + b - 1.2)} ${r2(y - 1.6)} l3 4 m0 -4 l-3 4`, st);
          if (art === "neu") innen += TX(c, x, y, neu, { farbe: L });
          if (art === "weg") {
            innen += pf(`M${r2(x - .5)} ${r2(y - 1.5)} h${r2(b + 1)}`, st);
            const passt = x + b + 3 + mm(c, neu) < c.w - 4; innen += TX(c, passt ? x + b + 3 : x, passt ? y : y + 6.8, neu, { farbe: L }); if (!passt) y += 6;
          }
        }
        x += b + lz;
      }
      y += zh;
    }
    y -= zh - 7;
    let s = kopf.svg + re(.4, y0, c.w - .8, y - y0, { rx: 2, d: .7 }) + pf(`M${r2(c.w - 13)} ${r2(y0)} v12 h12.600 z`, { fill: GR }) + innen;
    y += 5;
    for (const [n, t] of (d.abschr === false ? [[1, B.auf]] : [[1, B.auf], [2, String(d.auftrag2 || "").trim() || ABSCHR]])) { const q = schritt(c, n, t, y); s += q.svg; y += q.h + 2; }
    return { h: y, svg: s };
  },
});

/* =====================================================================
   2. An wen schreibst du? – Anrede, Bitte und Gruß passend wählen
   ===================================================================== */
const kopfB = { oma: x => kr(x, 13, 8, { d: .6, fill: "#fff" }) + pf(`M${x - 8} 12 q-2 -11 8 -10.500 q10 -.5 8 10.500 q-3 -6 -8 -5.500 q-5 -.5 -8 5.500z`, { d: .6, fill: GR }) + kr(x, .8, 2.800, { d: .6, fill: GR }) + kr(x - 3, 13, 2.200, { d: .4 }) + kr(x + 3, 13, 2.200, { d: .4 }) + pf(`M${x - 2.500} 17.500 q2.500 2 5 0`),
  ben: x => kr(x, 13, 8, { d: .6, fill: "#fff" }) + pf(`M${x - 8} 11 q1 -8 8 -8 q8 0 8 8 l-3 -3 -3 2 -3 -2 -3 2z`, { d: .6, fill: "#444" }) + kr(x - 3, 13, .7, { fill: G }) + kr(x + 3, 13, .7, { fill: G }) + pf(`M${x - 3} 16.500 q3 3 6 0`),
  frau: x => pf(`M${x - 9} 22 q-2 -19 9 -19 q11 0 9 19z`, { d: .6, fill: "#777" }) + kr(x, 13.500, 7.300, { d: .6, fill: "#fff" }) + pf(`M${x - 7} 12 q4 -1 6 -5 q3 4 8 5`, { d: .6, fill: "#777" }) + kr(x - 2.700, 14, .7, { fill: G }) + kr(x + 2.700, 14, .7, { fill: G }) + pf(`M${x - 2.500} 17.500 q2.500 1.500 5 0`) };
const BANK = ["Hallo Ben,", "Mit freundlichen Grüßen", "Liebe Oma,", "Können Sie mir helfen?", "Bis bald", "Kannst du mir helfen?", "Sehr geehrte Frau Roth,", "Liebe Grüße"];
const WEN = [["Oma", "oma", ["Liebe Oma,", "Kannst du mir helfen?", "Liebe Grüße", "Deine Mia"]], ["dein Freund Ben", "ben", ["Hallo Ben,", "Kannst du mir helfen?", "Bis bald", "Mia"]], ["die Schulleiterin", "frau", ["Sehr geehrte Frau Roth,", "Können Sie mir helfen?", "Mit freundlichen Grüßen", "Mia Berger"]]];
const TEILE = ["Anrede", "Bitte", "Gruß", "Unterschrift"], BW_ANW = "Was passt zu wem? Schreibe auf.";
baustein("briefanrede", {
  name: "An wen schreibst du?", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "brief anrede gruß grußformel höflich förmlich persönlich du sie adressat",
  ic: "M4 5h16v12H4zM4 6l8 6 8-6M8 20h8",
  neu: () => ({ anw: BW_ANW, sym: ["schreiben"] }),
  anw: BW_ANW,
  f: [],
  render(d, c) {
    const halb = c.w < 120, lese = !!AB.blattSprache(c), br = [], k = halb ? .85 : 1;
    let s = "", x = 5, y = 8.5;
    for (const t of BANK) { const b = mm(c, t, k); if (x > 5 && x + b > c.w - 4) { x = 5; y += halb ? 7.5 : 9; } s += TX(c, x, y, t, { size: c.size * k }); x += b + (halb ? 6 : 12); }
    y += 4; s += re(.3, .3, c.w - .6, y, { rx: 3, farbe: "#777" }); y += halb ? 4 : 7; br.push(y - 2);
    for (const [n, wer, loes] of WEN) {
      const kx = halb ? 20 : 36, bw = c.w - kx - .4, zh = halb ? 13 : 11, kk = halb ? .72 : 1, h = zh * 4 + (halb ? 1 : 4);
      s += g(0, y + 4, kk, kopfB[wer](halb ? 11 : 15)) + satzT(c, n, 0, y + 4 + 25 * kk, kx - 3, { size: c.size * (halb ? .5 : .72), align: "mitte" }).svg + re(kx, y, bw, h, { rx: 2, d: .6 });
      TEILE.forEach((t, j) => {
        const ly = y + (halb ? 8 : 10) + j * zh, x1 = kx + (halb ? 3 : 6), x2 = halb ? c.w - 3 : 122, o = { fam: c.fam, size: c.size * (halb ? .55 : .75), farbe: "#777" };
        s += li(x1, ly, x2);
        const la = halb ? [x1, ly + 3.4, c.w - 3 - x1] : [126, ly - 1, c.w - 128];
        s += (AB.labelSprache ? AB.labelSprache(la[0], la[1], t, o, c, la[2]) : { svg: txt(la[0], la[1], t, o) }).svg;
        if (c.loes) s += TX(c, x1 + 1, ly - 1.4, loes[j], { farbe: L });
      });
      y += h + (halb ? 3 : 6); br.push(y - 2);
    }
    return { h: y - 2, svg: s, br };
  },
});

/* =====================================================================
   3. Der Briefumschlag – Adressen ordnen und eintragen
   ===================================================================== */
const VON = ["Mia Berger", "Lindenweg 4", "99084 Erfurt"], AN = ["Rosa Berger", "Gartenstraße 12", "04109 Leipzig"];
const U_VON = "Mia schreibt ihrer Oma einen Brief.", U1 = "Schreibe die Adressen an die richtige Stelle.", U2 = "Zeichne eine Briefmarke dazu.", UM_ANW = "Beschrifte den Briefumschlag.";
baustein("briefumschlag", {
  name: "Der Briefumschlag", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "brief umschlag adresse absender empfänger briefmarke postleitzahl beschriften",
  ic: "M3 6h18v12H3zM16 8.500h3v3h-3zM5.500 9h5M5.500 11h4M12 15h6",
  neu: () => ({ anw: UM_ANW, sym: ["schreiben"], adressen: "mia" }),
  anw: UM_ANW,
  f: [{ t: "wahl", k: "adressen", l: "Adressen", o: [["mia", "Mia und Oma"], ["leer", "Eigene (leerer Umschlag)"]], std: "mia" }],
  render(d, c) {
    const halb = c.w < 120, leer = d.adressen === "leer", k = halb ? .82 : 1; let s = "", y = 0;
    if (!leer) {
      const t = satzT(c, U_VON, 0, 0, c.w); s += t.svg; y = t.h + 2;
      const kw = c.w / 2 - 2, zh = halb ? 7 : 9;
      [["Mia", [2, 0, 1], VON, .3], ["Oma", [1, 2, 0], AN, c.w / 2 + 1.7]].forEach(([n, folge, a, x]) => {
        s += re(x, y, kw, zh * 4 + 4, { rx: 3, farbe: "#777" }) + TX(c, x + 4, y + 7, n, { size: c.size * k * .85, farbe: "#555" });
        folge.forEach((q, i) => s += TX(c, x + 4, y + 7 + (i + 1) * zh, a[q], { size: c.size * k }));
      });
      y += zh * 4 + 9;
      for (const [n, q] of [[1, U1], [2, U2]]) { const z = schritt(c, n, q, y); s += z.svg; y += z.h + 2; }
      y += 2;
    }
    const h = halb ? 58 : 108, f = halb ? .55 : 1;
    s += re(.4, y, c.w - .8, h, { rx: 2.5, d: .8 });
    if (c.loes && !leer) {
      VON.forEach((t, i) => s += TX(c, 8 * f, y + 12 * f + i * 8 * (halb ? .7 : 1), t, { farbe: L, size: c.size * (halb ? .75 : 1) }));
      AN.forEach((t, i) => s += TX(c, c.w * .54, y + 68 * f + i * 11 * (halb ? .7 : 1), t, { farbe: L, size: c.size * (halb ? .95 : 1.25) }));
      s += g(c.w - 30 * f, y + 7 * f, f, re(0, 0, 22, 27, { rx: 0, d: .7, farbe: L }) + re(2, 2, 18, 23, { rx: 0, d: .4, farbe: L }) + pf("M11 20 v-6 q-6 -1 -5 -6 q4 0 5 6 q1 -6 5 -6 q1 5 -5 6", { farbe: L, d: .6 }));
    }
    return { h: y + h + 1, svg: s };
  },
});

/* =====================================================================
   4. E-Mail und Postkarte – Schreibvorlagen
   ===================================================================== */
const PB_ANW = "Schreibe eine Nachricht.", VOR = "Bevor du sendest:", VORN = "Die Vorderseite: Zeichne ein Bild.", PRUEF = ["Sagt der Betreff, worum es geht?", "Passen Anrede und Gruß?", "Stimmt die Adresse?", "Steht nichts Privates darin?"], ANF = ["Neue E-Mail", "An:", "Betreff:", "Senden"];
baustein("postblatt", {
  name: "E-Mail und Postkarte", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "e-mail email postkarte nachricht betreff schreiben vorlage karte",
  ic: "M3 5h13v9H3zM3 5.500l6.500 4.500L16 5.500M8 17h13v-7",
  neu: () => ({ anw: PB_ANW, sym: ["schreiben"], art: "mail", pruefen: true }),
  anw: PB_ANW,
  f: [{ t: "wahl", k: "art", l: "Art", o: [["mail", "E-Mail"], ["karte", "Postkarte"]], std: "mail" }, { t: "an", k: "pruefen", l: "Prüfliste darunter", standard: true, wenn: d => d.art !== "karte" }],
  render(d, c) {
    const halb = c.w < 120, lese = !!AB.blattSprache(c), br = [], r = c.w - (halb ? 4 : 8), l0 = halb ? 4 : 8; let s = "", y;
    const lab = (x, yy, t, o = {}, wMax = 60) => (AB.labelSprache ? AB.labelSprache(x, yy, t, { fam: c.fam, size: c.size, ...o }, c, wMax) : { svg: TX(c, x, yy, t, o), w: mm(c, t) });
    if (d.art === "karte") {
      const h = halb ? 62 : 112, m = c.w * .53;
      s += re(.4, .4, c.w - .8, h, { rx: 2, d: .8 }) + pf(`M${r2(m)} 6 V${h - 5}`);
      for (let i = 0, n = halb ? 5 : 9; i < n; i++) s += li(halb ? 3 : 7, 13 + i * 11, m - (halb ? 3 : 6));
      s += re(c.w - (halb ? 16 : 28), halb ? 4 : 7, halb ? 12 : 21, halb ? 15 : 26, { rx: 0, farbe: "#777" });
      for (let i = 0; i < 3; i++) s += li(m + (halb ? 3 : 7), h - (halb ? 28 : 40) + i * (halb ? 10 : 13), r);
      y = h + 6; const t = satzT(c, VORN, 0, y, c.w); s += t.svg; y += t.h + 2;
      const b = halb ? 60 : 78; return { h: y + b + 1, svg: s + re(.4, y, c.w - .8, b, { rx: 2, d: .8 }), br: [h + 3] };
    }
    const n = halb ? (lese ? 7 : 9) : lese ? 7 : 8, h = 57 + n * 11 + 6;
    s += re(.4, .4, c.w - .8, h, { rx: 4, d: .8 }) + pf(`M.4 12 H${r2(c.w - .4)}`, { d: .6 }) + [8, 15, 22].map(x => kr(halb ? x * .75 : x, 6.2, halb ? 1.5 : 1.9)).join("") + lab(halb ? 24 : 74, 8.3, ANF[0], { size: c.size * .85 }, c.w - 78).svg;
    [ANF[1], ANF[2]].forEach((t, i) => { const q = lab(l0, 25 + i * 13, t, {}, halb ? 40 : 60); s += q.svg + li(Math.max(halb ? 24 : 32, l0 + q.w + 3), 26 + i * 13, r); });
    s += pf(`M.4 46 H${r2(c.w - .4)}`, { d: .4, farbe: "#999" });
    for (let i = 0; i < n; i++) s += li(l0, 59 + i * 11, i === n - 1 ? r - 40 : r);
    const sy = 59 + (n - 1) * 11 - 7; s += re(r - 34, sy, 34, 11, { rx: 5.5, d: .6, fill: GR }); const sb = lab(0, 0, ANF[3], { size: c.size * .8 }, 32); s += g(r - 17 - sb.w / 2, sy + 7.4, 1, sb.svg);
    y = h + 5; br.push(y - 2);
    if (d.pruefen === false) return { h: h + 1, svg: s, br };
    const t = satzT(c, VOR, 0, y, c.w); s += t.svg; y += t.h + 2;
    const sp = halb ? 1 : 2, cw = c.w / sp;
    for (let i = 0; i < 4; i += sp) {
      const zl = PRUEF.slice(i, i + sp).map((q, j) => { const z = satzT(c, q, j * cw + 8, y, cw - 9, { size: c.size * .88 }); s += re(j * cw + .3, y + .5, 5, 5, { rx: 1 }) + z.svg; return z.h; });
      y += Math.max(7, ...zl) + (halb ? 1 : 2);
    }
    return { h: y, svg: s, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), BRIEF.privat.von, BRIEF.amt.von, BRIEF.privat.auf, BRIEF.amt.auf, ABSCHR, ...WEN.map(q => q[0]), ...TEILE, U_VON, U1, U2, VOR, VORN, ...PRUEF, ...ANF];

/* ---------- Im Editor: Deutsch → Briefe ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "deutsch", fachName: "Deutsch", thema: "brief", themaName: "Briefe, Einladungen und Nachrichten", eintraege: [
  E("Was stimmt hier nicht? Brief an Oma", "brieffehler", { brief: "privat" }),
  E("Was stimmt hier nicht? Förmlicher Brief", "brieffehler", { brief: "amt" }),
  E("An wen schreibst du?", "briefanrede", {}),
  E("Der Briefumschlag", "briefumschlag", {}),
  E("E-Mail schreiben", "postblatt", { art: "mail" }),
  E("Postkarte schreiben", "postblatt", { art: "karte" }),
] });
})();
