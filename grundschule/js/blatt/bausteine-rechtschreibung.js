/* Arbeitsblatt – Rechtschreibung (Deutsch): Haus und Garage, Treppensätze, Zerlegen und verlängern, Wo ist es schwierig?
   Häusermodell, Treppensätze, Testwort und zweischrittiges Vorgehen nach Betzel und Droll 2020 (S. 47–48, 53, 78–79, 97–99), schwierige Stellen nach Naumann 2008 (S. 137). Wörter, Sätze und Zeichnungen: eigene. */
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
const R = (c, x, y, t, o) => TX(c, x, y, t, { farbe: L, ...o });
const li = (a, y, b) => S.linie(a, y, b, y, { d: .3 });

const lab = (c, x, y, t, o = {}, wMax = 60) => AB.labelSprache ? AB.labelSprache(x, y, t, { fam: c.fam, size: c.size, ...o }, c, wMax) : { svg: TX(c, x, y, t, o), w: mm(c, t) };
const linie = (a, y, b) => `<path d="M${r2(a)} ${r2(y)} H${r2(b)}" stroke="#888" stroke-width=".35"/>`;
const zeilen = t => String(t || "").split("\n").map(q => q.trim()).filter(Boolean);
/* Antwort: Lösung in Rot oder Schreiblinien */
function antwort(c, x, y, n, loes) {
  if (c.loes && loes) { const t = satzT(c, loes, x, y, c.w - x, { farbe: L }); return { svg: t.svg, h: Math.max(n * 11, t.h + 2) }; }
  let s = ""; for (let i = 1; i <= n; i++) s += li(x, y + i * 11 - 2, c.w); return { svg: s, h: n * 11 };
}
const haken = (x, y) => pf(`M${r2(x + 1)} ${r2(y + 3)} l1.700 2 l3.300 -4.500`, { farbe: L, d: .9 });

/* =====================================================================
   1. Haus und Garage – betonte Silbe links (Haus), unbetonte rechts (Garage), je drei Zimmer
   ===================================================================== */
const VOK = /[aeiouäöüyAEIOUÄÖÜ]/;
const zimmer = s => { let a = 0; while (a < s.length && !VOK.test(s[a])) a++; let b = a; while (b < s.length && VOK.test(s[b])) b++; return [s.slice(0, a), s.slice(a, b), s.slice(b)]; };
const WH = { lang: { name: "Hüte und Hütte", bsp: ["Na-se", "Lam-pe"], w: "Ha-se\nTan-te\nHü-te\nHüt-te\nRo-sen\nRol-len", l: "Zum Beispiel: Ist das Zimmer leer, klingt der Selbstlaut lang. Ist es besetzt, klingt er kurz." }, ie: { name: "Biene und Birne", bsp: ["Wie-se", "Kin-der"], w: "Bie-ne\nBir-ne\nZie-ge\nHil-fe\nFlie-gen\nFin-ger", l: "Zum Beispiel: Ist das Zimmer leer, steht ie. Ist es besetzt, steht i." } };
const WH_ANW = "Schreibe die Wörter in die Häuser.", WHF = ["Bei welchen Wörtern bleibt das dritte Zimmer im Haus leer?", "Lies die Wörter laut. Was fällt dir auf?"];
function haus(c, x, y, b, w, loes) {
  const h = b * 1.360, gh = b * 1.140, yg = y + h - gh; let s = pf(`M${r2(x - b * .18)} ${r2(y)} L${r2(x + b * 1.500)} ${r2(y - b)} L${r2(x + b * 3.180)} ${r2(y)}`, { d: .7 }) + re(x, y, b * 3, h, { rx: 0, d: .7 }) + re(x + b * 3, yg, b * 3, gh, { rx: 0, d: .7 });
  [1, 2, 4, 5].forEach(i => s += `<path d="M${r2(x + b * i)} ${r2(i > 3 ? yg : y)} V${r2(y + h)}" stroke="${i % 3 === 1 ? G : "#999"}" stroke-width=".45"${i % 3 === 2 ? ' stroke-dasharray="1.4 1.3"' : ""}/>`);
  if (w) w.forEach((t, i) => { const k = b / 11 * 1.250 * (t.length > 2 ? .72 : t.length > 1 ? .9 : 1); s += TX(c, x + b * (i + .5), y + h - b * .32, t, { anchor: "mitte", size: c.size * k, farbe: loes ? L : undefined }); });
  return s;
}
baustein("worthaus", {
  name: "Haus und Garage", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "silbenhaus häuschen silbenhäuschen offene geschlossene silbe langer kurzer vokal selbstlaut doppelkonsonant doppelter mitlaut ie i rechtschreibung",
  ic: "M2 12l6-6 6 6v8H3v-8M14 14h8v6h-8M8 12v8M18 14v6",
  neu: () => ({ anw: WH_ANW, sym: ["schreiben", "forschen"], satz: "lang", text: WH.lang.w }),
  anw: WH_ANW,
  f: [{ t: "wahl", k: "satz", l: "Wörter", o: [["lang", WH.lang.name], ["ie", WH.ie.name], ["eigen", "Eigene Wörter"]], std: "lang" }, { t: "lang", k: "text", l: "Wörter mit Trennstrich (Ha-se)", zeilen: 6, wenn: d => d.satz === "eigen" }],
  render(d, c) {
    const halb = c.w < 120, P = WH[d.satz], wt = zeilen(P ? P.w : d.text).map(q => q.split("-")).filter(q => q.length === 2).slice(0, halb ? 4 : 8), br = [], W = wt.map(q => [...zimmer(q[0]), ...zimmer(q[1])]);
    const bs = halb ? 6 : 10; let s = "", y = bs * 2.500 + 5;
    /* zwei fertige Beispiele: Wort steht ganz über der Garage, darunter in den Zimmern */
    (P || WH.lang).bsp.forEach((t, i) => { const q = t.split("-"), hx = i ? c.w / 2 + bs * .3 : bs * .3; s += haus(c, hx, bs + 1, bs, [...zimmer(q[0]), ...zimmer(q[1])]) + TX(c, hx + bs * 3.500, bs * .9 - .5, q.join(""), { size: c.size * (halb ? 1 : 1.200) }); });
    /* Wortspeicher */
    let x = 5, yy = y + 9; const g0 = halb ? 7 : 11; let bank = "";
    for (const q of wt) { const t = q.join(""), b = mm(c, t); if (x > 5 && x + b > c.w - 4) { x = 5; yy += 9; } bank += TX(c, x, yy, t); x += b + g0; }
    s += re(.3, y, c.w - .6, yy - y + 5, { rx: 3, farbe: "#777" }) + bank; y = yy + 10;
    const sp = halb ? 1 : 2, b = halb ? 9.200 : 11.800, zh = b * 2.360 + (halb ? 3 : 5);
    W.forEach((w, i) => { s += haus(c, b * .3 + (i % sp) * (c.w / 2 + 2), y + b + Math.floor(i / sp) * zh, b, c.loes ? w : null, true); if (i % sp === sp - 1) br.push(y + (Math.floor(i / sp) + 1) * zh - 1); });
    y += Math.ceil(W.length / sp) * zh + 2;
    const leer = wt.filter((_, i) => !W[i][2]).map(q => q.join("")).join(", ");
    WHF.forEach((f, i) => { const q = schritt(c, i + 1, f, y); s += q.svg; y += q.h + 1; const a = i || !c.loes ? antwort(c, 12, y, i ? (halb ? 1 : 2) : 1, P ? P.l : WH.lang.l) : { svg: satzT({ ...c }, "", 0, 0, 10).svg + TX(c, 12, y + 5, leer, { farbe: L }), h: 11 }; s += a.svg; y += a.h + 3; });
    return { h: y - 2, svg: s, br };
  },
});

/* =====================================================================
   2. Treppensätze – Wortgruppe wächst, das letzte Wort bleibt am Ende; Fassung „gross“: Testwort
   ===================================================================== */
const TR_ANW = "Baue Treppen.", GK_ANW = "Groß oder klein? Probiere aus.", TRF = ["Fülle die Treppen. Jede Stufe bekommt ein Wort mehr.", "Welches Wort steht immer am Ende? Was fällt dir auf?"];
const TRS = { katze: ["Die Katze | jagt | einen Ball", [["kleine", "freche", "graue"], ["roten", "dicken", "weichen"]]], hund: ["Der Hund | sucht | seinen Knochen", [["müde", "alte", "braune"], ["großen", "weißen", "harten"]]] };
const TR_L = "Zum Beispiel: Das Wort am Ende bleibt immer gleich. Es ist großgeschrieben.", GKT = ["Passt es davor?", "Ich schreibe:", "ja", "nein", "Wann schreibst du das Wort groß?"], TEST = ["große", "großer", "großes", "großen"], GK_L = "Zum Beispiel: Wenn eines der Wörter im Kasten davor passt.";
const GKS = "Tim hat *Angst* vor dem Hund.\nDer Hund will *laufen*.\nDas *Lachen* steckt alle an.\nDer Ball ist *rund*.\nLea hört *Musik*.\nIch höre ein *Bellen*.\nWir haben *Glück*.";
baustein("treppensatz", {
  name: "Treppensätze", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "treppengedicht großschreibung nomen erweiterungsprobe wortgruppe nominalgruppe adjektiv testwort groß klein",
  ic: "M3 6h6M3 11h11M3 16h17M9 4v4M14 9v4M20 14v4",
  neu: () => ({ anw: TR_ANW, sym: ["schreiben", "forschen"], art: "treppe", satz: "katze", eigen: "Das Kind | malt | ein Bild", text: GKS }),
  anw: TR_ANW,
  f: [{ t: "wahl", k: "art", l: "Aufgabe", o: [["treppe", "Treppen bauen"], ["gross", "Groß oder klein?"]], std: "treppe" }, { t: "wahl", k: "satz", l: "Satz", o: [["katze", "Die Katze jagt einen Ball"], ["hund", "Der Hund sucht seinen Knochen"], ["eigen", "Eigener Satz"]], std: "katze", wenn: d => d.art !== "gross" },
    { t: "text", k: "eigen", l: "Satz (Teile mit | trennen)", wenn: d => d.art !== "gross" && d.satz === "eigen" }, { t: "lang", k: "text", l: "Sätze (*Wort* markieren, richtig geschrieben)", zeilen: 7, wenn: d => d.art === "gross" }],
  render(d, c) {
    const halb = c.w < 120, br = []; let s = "", y = 0;
    if (d.art === "gross") {
      const cw = (c.w - 10) / 4; s += re(.3, .3, c.w - .6, 13, { rx: 3, farbe: "#777" }) + TEST.map((t, i) => TX(c, 5 + cw * (i + .5), 9, t, { anchor: "mitte", size: c.size * (halb ? .95 : 1.100) })).join(""); y = 17;
      const o = { size: c.size * .82 }, X = [c.w - 72, c.w - 34];
      if (!halb) { const q = [satzT(c, GKT[0], X[0], y, 36, o), satzT(c, GKT[1], X[1], y, 34, o)]; s += q[0].svg + q[1].svg; y += Math.max(q[0].h, q[1].h) + 1.500; }
      else { const q = satzT(c, GKT[0], 0, y, c.w, o); s += q.svg; y += q.h + 2; }
      for (const z of zeilen(d.text).slice(0, halb ? 5 : 9)) {
        const m = z.match(/^(.*?)\*(.+?)\*(.*)$/); if (!m) continue;
        const gr = /^[A-ZÄÖÜ]/.test(m[2]), t = satz(m[1] + m[2].toUpperCase().replace(/ß/g, "SS") + m[3], { w: halb ? c.w - 8 : X[0] - 8, fam: c.fam, size: c.size, x0: 4, y0: y + 4, lh: 1.3 }), h = halb ? t.h + 18 : Math.max(14, t.h + 7), cy = halb ? y + t.h + 7 : y + h / 2 - 3, x = halb ? 4 : X[0];
        s += re(.3, y, c.w - .6, h, { rx: 2.500, d: .4, farbe: "#777" }) + t.svg + re(x, cy, 5.500, 5.500, { rx: 1 }) + TX(c, x + 7, cy + 4.600, GKT[2], { size: c.size * .85 }) + re(x + 14, cy, 5.500, 5.500, { rx: 1 }) + TX(c, x + 21, cy + 4.600, GKT[3], { size: c.size * .85 });
        const xl = halb ? 42 : X[1]; s += li(xl, cy + 6, c.w - 4); if (c.loes) s += haken(gr ? x : x + 14, cy) + TX(c, xl + 1.500, cy + 4.800, m[2], { farbe: L });
        y += h + 2.500; br.push(y - 1);
      }
      y += 2; const t = satzT(c, GKT[4], 0, y, c.w); s += t.svg; y += t.h; const a = antwort(c, 0, y, halb ? 1 : 2, GK_L);
      return { h: y + a.h, svg: s + a.svg, br };
    }
    const P = TRS[d.satz], teile = (P ? P[0] : d.eigen || "").split("|").map(q => q.trim()).filter(Boolean), n = halb ? 3 : 4, sh = halb ? 12 : 13;
    teile.forEach((t, i) => {
      const w = t.split(/\s+/);
      if (w.length < 2) { const b = Math.max(24, mm(c, t) + 14); s += re(.3, y, b, 12, { rx: 6, d: .7 }) + TX(c, b / 2, y + 8, t, { anchor: "mitte" }); y += 16; return; }
      const ende = w.pop(), vor = w.join(" "), eb = mm(c, ende) + 9, vb = mm(c, vor) + 6, b0 = vb + eb + 3, loes = P?.[1][i ? 1 : 0] || [];
      for (let k = 0; k < n; k++) {
        const b = b0 + (c.w - .6 - b0) * k / (n - 1); s += re(.3, y, b, sh, { rx: 0, d: .6 }) + re(.3 + b - eb, y, eb, sh, { rx: 0, d: .6 }) + TX(c, 4, y + sh - 4.200, vor) + TX(c, .3 + b - eb / 2, y + sh - 4.200, ende, { anchor: "mitte" });
        if (k) { s += linie(vb + 1, y + sh - 3, b - eb - 2); if (c.loes) { const l = loes.slice(0, k).join(", "), pl = b - eb - vb - 4; s += TX(c, vb + 1.500, y + sh - 4.200, l, { farbe: L, size: c.size * Math.min(1, pl / Math.max(1, mm(c, l))) }); } }
        y += sh;
      }
      y += 4; br.push(y - 2);
    });
    y += 1; let q = schritt(c, 1, TRF[0], y); s += q.svg; y += q.h + 2; q = schritt(c, 2, TRF[1], y); s += q.svg; y += q.h + 1;
    const a = antwort(c, 12, y, halb ? 1 : 2, TR_L);
    return { h: y + a.h, svg: s + a.svg, br };
  },
});

/* =====================================================================
   3. Zerlegen und verlängern – Wort zerlegen, Teil verlängern, schreiben
   ===================================================================== */
const ZV_ANW = "Welcher Buchstabe fehlt?", ZVS = ["Zerlege.", "Verlängere.", "Schreibe."], ZVF = "Findest du selbst ein solches Wort?", ZVL = "Rundweg (rund + Weg, runde)";
const ZVW = "Han[d] + tuch = Hände\nBur[g] + tor = Burgen\nWal[d] + weg = Wälder\nKor[b] + ball = Körbe\nZu[g] + fahrt = Züge\nBer[g] + werk = Berge", PAAR = { d: "d / t", t: "d / t", g: "g / k", k: "g / k", b: "b / p", p: "b / p" };
baustein("wortzerlegen", {
  name: "Zerlegen und verlängern", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "zusammengesetzte wörter wortbausteine auslautverhärtung verlängern d t g k b p handtuch rechtschreibstrategie morpheme",
  ic: "M3 5h8v6H3zM13 5h8v6h-8zM4 17h12M13 14l3 3-3 3",
  neu: () => ({ anw: ZV_ANW, sym: ["schreiben"], text: ZVW, frage: true }),
  anw: ZV_ANW,
  f: [{ t: "lang", k: "text", l: "Wörter: Han[d] + tuch = Hände", zeilen: 7 }, { t: "an", k: "frage", l: "Eigenes Wort finden", standard: true }],
  render(d, c) {
    const halb = c.w < 120, br = [], nr = (x, y, n, k = 1) => TX(c, x, y + 2.100 * k, "abc"[n - 1] + ")", { anchor: "mitte", size: c.size * k });   // Buchstaben, damit die Schritte nicht wie Aufgabennummern aussehen
    let s = "", y = 0;
    const X = halb ? [36, 7, 50] : [36, 88, 134];
    if (halb) { let x = 0; const o = { size: c.size * .88 }, q = ZVS.map((t, i) => { const b = mm(c, t, .88) + 1, u = satzT(c, t, x + 7, .6, Math.max(b, 17), o); s += nr(x + 3, 3.300, i + 1, .72) + u.svg; x += 7 + b + 2.500; return u.h; }); y = Math.max(...q) + 3; }
    else { const q = ZVS.map((t, i) => { const u = satzT(c, t, X[i] + 10, .8, i === 2 ? 30 : 36); s += nr(X[i] + 4, 4, i + 1) + u.svg; return u.h; }); y = Math.max(9, ...q) + 2; }
    for (const z of zeilen(d.text).slice(0, halb ? 5 : 8)) {
      const m = z.match(/^(.*?)\[(.)\](.*?)\s*\+\s*(.+?)\s*(?:=\s*(.*))?$/); if (!m) continue;
      const a = m[1] + m[2] + m[3], h = halb ? 32 : 21, bw = halb ? 23 : 23;
      s += re(.3, y, c.w - .6, h, { rx: 3, d: .4, farbe: "#777" }) + TX(c, 4, y + 9.500, m[1] + "_" + m[3] + m[4], { size: c.size * Math.min(1.100, 29 / mm(c, m[1] + "_" + m[3] + m[4])) }) + TX(c, 4, y + 17, PAAR[m[2]] || "", { size: c.size * .85, farbe: "#666" });
      const xb = X[0], yb = y + 4; s += re(xb, yb, bw, 12.500, { rx: 2 }) + re(xb + bw, yb, bw, 12.500, { rx: 2 });
      const yl = halb ? y + 28 : y + 15.500, l2 = halb ? [12, 42] : [88, 126], l3 = halb ? [54, c.w - 4] : [134, c.w - 4];
      if (halb) s += nr(6.500, yl - 3, 2, .72) + nr(48.500, yl - 3, 3, .72);
      s += li(l2[0], yl, l2[1]) + li(l3[0], yl, l3[1]);
      if (c.loes) { const pk = (t, b) => c.size * Math.min(1, b / mm(c, t)); s += TX(c, xb + bw / 2, yb + 8.500, a, { anchor: "mitte", farbe: L, size: pk(a, bw - 3) }) + TX(c, xb + bw * 1.500, yb + 8.500, m[4], { anchor: "mitte", farbe: L, size: pk(m[4], bw - 3) }) + TX(c, l2[0] + 1, yl - 1.300, m[5] || "", { farbe: L, size: pk(m[5] || "a", l2[1] - l2[0] - 2) }) + TX(c, l3[0] + 1, yl - 1.300, a + m[4], { farbe: L, size: pk(a + m[4], l3[1] - l3[0] - 2) }); }
      y += h + 2.500; br.push(y - 1);
    }
    if (d.frage === false) return { h: y - 2, svg: s, br };
    const t = satzT(c, ZVF, 0, y + 2, c.w); s += t.svg; y += t.h + 2; s += li(0, y + 9, c.w); if (c.loes) s += TX(c, 1, y + 7.700, ZVL, { farbe: L });
    return { h: y + 10, svg: s, br };
  },
});

/* =====================================================================
   4. Wo ist es schwierig? – schwierige Stellen im Wort finden und Hilfe aufschreiben
   ===================================================================== */
const WS_ANW = "Kreise die schwierigen Stellen ein. Schreibe auf, was dir hilft.", HILFE = ["verlängern", "zerlegen", "verwandtes Wort", "merken"], WSF = "Vergleiche mit einem anderen Kind. Habt ihr dieselben Stellen?";
const WSW = "Fa[h][rr]a[d] = h: merken; rr: zerlegen, Fahr + rad; d: verlängern, Räder\nB[äu]me = äu: verwandtes Wort, Baum\n[V]ogel = V: merken\nt[ä][g]lich = ä: verwandtes Wort, Tag; g: verlängern, Tage\nko[mm]t = mm: verlängern, kommen";
baustein("wortstelle", {
  name: "Wo ist es schwierig?", kat: "deutsch", versteckt: true, ohneBeispiel: true, such: "rechtschreibgespräch stolperstelle merkstelle rechtschreibstrategie nachdenken merken verlängern ableiten zerlegen fahrrad",
  ic: "M4 9h4M12 9a3 3 0 1 0 .01 0M17 9h4M4 17h16",
  neu: () => ({ anw: WS_ANW, sym: ["schreiben", "sprechen"], text: WSW }),
  anw: WS_ANW,
  f: [{ t: "lang", k: "text", l: "Wörter: B[äu]me = äu: verwandtes Wort, Baum", zeilen: 7 }],
  render(d, c) {
    const halb = c.w < 120, br = [], sp = halb ? 2 : 4, cw = (c.w - 4) / sp; let s = "", y = 3;
    for (let i = 0; i < 4; i += sp) { const q = HILFE.slice(i, i + sp).map((t, j) => { const u = satzT(c, t, 2 + j * cw, y, cw, { align: "mitte" }); s += u.svg; return u.h; }); y += Math.max(...q) + 1; }
    s += re(.3, .3, c.w - .6, y + 1, { rx: 3, farbe: "#777" }); y += 5; br.push(y - 1);
    for (const z of zeilen(d.text).slice(0, halb ? 4 : 7)) {
      const [roh, l = ""] = z.split(/\s*=\s*(.*)/s), wort = roh.replace(/[[\]]/g, ""), L2 = l.split(/\s*;\s*/).filter(Boolean), k = Math.min(1.800, 48 / mm(c, wort)), xl = halb ? 4 : 62, yo = halb ? y + 15.500 : y;
      const h = halb ? Math.max(37, c.loes ? L2.length * 7.300 + 21 : 0) : Math.max(27, c.loes ? L2.length * 7.500 + 5 : 0);
      s += re(.3, y, c.w - .6, h, { rx: 3, d: .5 }) + TX(c, 6, y + (halb ? 13 : h / 2 + 3.500), wort, { size: c.size * k }) + (halb ? "" : pf(`M57 ${r2(y)} v${r2(h)}`, { d: .4, farbe: "#999" }));
      if (c.loes) {
        let vor = ""; const ym = halb ? y + 10 : y + h / 2 + .5;
        roh.split(/(\[[^\]]*\])/).forEach(t => { const o = t.replace(/[[\]]/g, ""); if (t[0] === "[") { const x = 6 + (vor ? mm(c, vor, k) : 0), b = mm(c, vor + o, k) - (vor ? mm(c, vor, k) : 0); s += `<ellipse cx="${r2(x + b / 2)}" cy="${r2(ym)}" rx="${r2(b / 2 + .2)}" ry="5.900" fill="none" stroke="${L}" stroke-width=".7"/>`; } vor += o; });
        L2.forEach((t, i) => s += TX(c, xl, yo + 7.500 + i * 7.300, t, { farbe: L, size: c.size * Math.min(.95, (c.w - xl - 3) / mm(c, t)) }));
      } else s += li(xl, yo + (halb ? 8.500 : 10.500), c.w - 4) + li(xl, yo + (halb ? 18.500 : 21), c.w - 4);
      y += h + 3; br.push(y - 1.500);
    }
    const t = satzT(c, WSF, 0, y + 1, c.w); return { h: y + 1 + t.h, svg: s + t.svg, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), ...WHF, WH.lang.l, WH.ie.l, ...TRF, TR_L, GK_ANW, ...GKT.filter(t => t.length > 4), GK_L, ...ZVS, ZVF, ...HILFE, WSF];

/* ---------- Im Editor: Deutsch → Rechtschreibung ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "deutsch", fachName: "Deutsch", thema: "rechtschreibstrategien", themaName: "Rechtschreibung erforschen", eintraege: [
  E("Haus und Garage: Hüte und Hütte", "worthaus", {}),
  E("Haus und Garage: ie oder i", "worthaus", { satz: "ie" }),
  E("Treppensätze", "treppensatz", {}),
  E("Groß oder klein? Mit Testwort", "treppensatz", { art: "gross", anw: GK_ANW }),
  E("Zerlegen und verlängern", "wortzerlegen", {}),
  E("Wo ist es schwierig?", "wortstelle", {}),
] });
})();
