/* Arbeitsblatt – Luft (Sachunterricht): Woraus besteht die Luft?, Was denkt ihr?, Wie stark weht der Wind?
   Zahlen: DWD (Luft), Larsen 2016 (ausgeatmete Luft); Aussagen nach Schülervorstellungen aus Adamina u. a. 2018 (Schubert S. 147–148, Hardy & Meschede S. 28);
   Windstärken nach der Beaufort-Skala des DWD. Zeichnungen: eigene. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const L = FARBE.loes, G = "#222", fsz = c => c.size * PT;
const pf = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .45}" stroke-linecap="round" stroke-linejoin="round"/>`;
const kr = (x, y, r, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .45}"/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${o.rx ?? 1.6}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .45}"/>`;
const satzT = (c, s, x, y, w, o = {}) => T(s, { w, fam: c.fam, size: o.size || c.size, x0: x, y0: y, lh: 1.3, farbe: o.farbe, align: o.align }, c);

/* =====================================================================
   1. Woraus besteht die Luft? – Hunderterfeld
   ===================================================================== */
// [Bezeichnung, Kästchen, Farbe in der Lösung]
const GRAU = "#b9c4cc", DUNKEL = "#4d5a66";
const FELD = { luft: [["Stickstoff", 78, GRAU], ["Sauerstoff", 21, DUNKEL], ["andere Gase", 1, L]],
  ein: [["Stickstoff und Rest", 79, GRAU], ["Sauerstoff", 21, DUNKEL]],
  aus: [["Stickstoff und Rest", 80, GRAU], ["Sauerstoff", 16, DUNKEL], ["Kohlenstoffdioxid", 4, L]] };
const EINS = "1 Kästchen = 1 von 100", FAST = "Kohlenstoffdioxid: fast keins", EIN = "Das atmest du ein.", AUS = "Das atmest du aus.";
function gitter(x, y, z, teile, loes) {
  let s = "", i = 0; const farben = teile.flatMap(([, n, f]) => Array(n).fill(f));
  for (let r = 0; r < 10; r++) for (let k = 0; k < 10; k++, i++) s += re(x + k * z, y + r * z, z, z, { rx: 0, d: .25, farbe: "#555", fill: loes ? farben[i] : "#fff" });
  return s + re(x, y, 10 * z, 10 * z, { rx: .6, d: .6 });
}
function legende(c, x, y, w, teile) {
  let s = "", yy = y;
  for (const [n, anz, f] of teile) {
    s += re(x, yy, 8, 8, { d: .5, rx: 1.4, fill: c.loes ? f : "#fff" }) + txt(x + 12, yy + 6.4, String(anz), { fam: c.fam, size: c.size });
    const zx = x + 12 + txtBreite(String(anz), { fam: c.fam, size: c.size }) + 2.5, t = satzT(c, n, zx, yy + 6.4 - fsz(c), x + w - zx);
    s += t.svg; yy += Math.max(12, t.h + 4);
  }
  return { svg: s, h: yy - y };
}
const LF_ANW = "Wähle für jedes Gas eine Farbe. Male so viele Kästchen an, wie dabei steht.";
baustein("luftfeld", {
  name: "Woraus besteht die Luft?", kat: "sache", versteckt: true, ohneBeispiel: true, such: "luft gase sauerstoff stickstoff kohlenstoffdioxid atmen einatmen ausatmen hunderterfeld prozent anteile",
  ic: "M4 4h16v16H4zM4 9h16M4 15h16M9 4v16M15 4v16",
  neu: () => ({ anw: LF_ANW, sym: ["schreiben"], modus: "luft" }),
  anw: LF_ANW,
  f: [{ t: "wahl", k: "modus", l: "Vergleich", o: [["luft", "Die Luft"], ["atem", "Einatmen und Ausatmen"]], std: "luft" }],
  render(d, c) {
    const halb = c.w < 120; let s = "";
    if (d.modus === "atem") {
      const sp = halb ? 1 : 2, cw = c.w / sp, z = halb ? 6 : 7.4;
      let y = 0, hmax = 0; const br = [];
      [[EIN, FELD.ein, FAST], [AUS, FELD.aus, ""]].forEach(([titel, teile, extra], i) => {
        const x = halb ? 0 : i * cw, y0 = halb ? y : 0, t = satzT(c, titel, x, y0, cw - 6);
        let yy = y0 + t.h + 2; s += t.svg + gitter(x, yy, z, teile, c.loes); yy += 10 * z + 5;
        const lg = legende(c, x, yy, cw - 4, teile); s += lg.svg; yy += lg.h;
        if (extra) { const e = satzT(c, extra, x, yy, cw - 6, { size: c.size * .85 }); s += e.svg; yy += e.h; }
        if (halb) { y = yy + 6; br.push(yy + 3); } else hmax = Math.max(hmax, yy);
      });
      return { h: halb ? y - 6 : hmax, svg: s, br };
    }
    const z = halb ? 7 : 10;
    s += gitter(0, 0, z, FELD.luft, c.loes);
    const lx = halb ? 0 : 108, ly = halb ? 10 * z + 5 : 4, lw = halb ? c.w : c.w - 108;
    const lg = legende(c, lx, ly, lw, FELD.luft); s += lg.svg;
    const e = satzT(c, EINS, lx, ly + lg.h + 3, lw); s += e.svg;
    return { h: Math.max(10 * z, ly + lg.h + 3 + e.h), svg: s };
  },
});

/* =====================================================================
   2. Was denkt ihr? – Sprechblasen zu einer Frage
   ===================================================================== */
const DENK = {
  wind: { frage: "Woher kommt der Wind?", a: ["Die Bäume wackeln und machen den Wind.", "Die Wolken bringen den Wind mit.", "Die Sonne wärmt die Erde ungleich. Dann strömt die Luft.", "Das Meer macht den Wind mit seinen Wellen."], r: 2 },
  glas: { frage: "Was ist in dem Glas?", a: ["Nichts. Das Glas ist leer.", "Da ist Luft drin.", "Luft ist doch nichts.", "Wenn man das Glas umdreht, fällt die Luft heraus."], r: 1 },
  halm: { frage: "Warum steigt der Saft im Halm?", a: ["Ich ziehe den Saft mit dem Mund hoch.", "Der leere Raum im Halm zieht den Saft an.", "Die Luft außen drückt auf den Saft und schiebt ihn hoch.", "Der Halm saugt den Saft selbst auf."], r: 2 },
  /* Wasser: Vorstellungen nach Lange-Schubert u. a. 2017 (S. 30) und Schubert 2018 (S. 146–147) */
  dose: { frage: "Woher kommen die Tropfen an der kalten Dose?", a: ["Die Dose ist nicht dicht.", "Das Wasser kommt oben aus der Öffnung.", "Das Wasser kommt aus der Luft.", "Das Wasser kommt aus den Wolken."], r: 2 },
  pfuetze: { frage: "Wo ist die Pfütze hin?", a: ["Das Wasser ist einfach weg.", "Der Boden hat alles aufgesaugt.", "Die Sonne hat es getrunken.", "Ein Teil ist jetzt unsichtbar in der Luft."], r: 3 },
  regen: { frage: "Wann regnet es?", a: ["Wenn eine Wolke aufplatzt.", "Wenn zwei Wolken zusammenstoßen.", "Wenn die Tropfen in der Wolke zu schwer zum Schweben werden.", "Wenn die Wolke schwarz ist."], r: 2 },
  /* Schiff: Vorstellungen nach Möller und Wyssen 2017 (S. 35); in halber Breite nur vier Aussagen (kurz) */
  schiff: { frage: "Warum schwimmt ein großes Schiff aus Eisen?", a: ["Der Motor hält es oben.", "Es ist vorne spitz.", "Der Kapitän lenkt es gut.", "Es ist Luft darin.", "Es drückt viel Wasser weg.", "Es ist so groß."], r: 4, kurz: [0, 1, 3, 4] },
};
const ICH = "Ich denke:", WEIL = "weil";
const kopf = (x, y, i) => kr(x, y, 4.6, { d: .55, fill: "#fff" }) + kr(x - 1.6, y - .6, .45, { fill: G }) + kr(x + 1.6, y - .6, .45, { fill: G }) + pf(`M${r2(x-1.6)} ${r2(y+1.7)} q1.6 1.4 3.2 0`) +
  [pf(`M${r2(x-4.4)} ${r2(y-1.6)} q4.4 -5.6 8.8 0`, { d: 1.3 }), pf(`M${r2(x-4.6)} ${r2(y+1)} q-1 -7 4.6 -6 q5.6 -1 4.6 6`, { d: 1.3 }), pf(`M${r2(x-4)} ${r2(y-2.6)} q2 -1 3 -3 q1.6 2.6 5 3`, { d: 1.3 }), kr(x + 4.6, y - 3.6, 2, { fill: G }) + pf(`M${r2(x-4.4)} ${r2(y-1.6)} q4.4 -5.6 8.8 0`, { d: 1.3 })][i % 4] +
  pf(`M${r2(x-6.5)} ${r2(y+11)} q0 -5.5 6.5 -5.5 q6.5 0 6.5 5.5`, { d: .55 });
/* Blase mit Spitze nach links oder rechts */
function blase(x, y, w, h, links, farbe) {
  const m = y + Math.min(h / 2, 11), a = links ? "" : `V${r2(m - 3)} l5 3 -5 3`, b = links ? `V${r2(m + 3)} l-5 -3 5 -3` : "";
  return pf(`M${r2(x + 4)} ${r2(y)} H${r2(x + w - 4)} a4 4 0 0 1 4 4 ${a} V${r2(y + h - 4)} a4 4 0 0 1 -4 4 H${r2(x + 4)} a4 4 0 0 1 -4 -4 ${b} V${r2(y + 4)} a4 4 0 0 1 4 -4 z`, { d: .5, farbe });
}
const dbListe = d => d.thema === "eigene"
  ? { frage: d.frage || "", a: String(d.aussagen || "").split("\n").map(z => z.trim()).filter(Boolean).slice(0, 6), r: (+d.richtig || 0) - 1 }
  : DENK[d.thema] || DENK.wind;
const DB_ANW = "Lest, was die Kinder sagen. Was denkst du?";
baustein("denkblasen", {
  name: "Was denkt ihr?", kat: "sache", versteckt: true, ohneBeispiel: true, such: "concept cartoon sprechblasen vorstellungen meinungen vermuten diskutieren wind luft strohhalm glas wasser dose pfütze regen wolke verdunsten schiff schwimmen",
  ic: "M4 5h16v10H10l-4 4v-4H4zM8 10h.01M12 10h.01M16 10h.01",
  neu: () => ({ anw: DB_ANW, sym: ["sprechen", "schreiben"], thema: "wind", frage: "Warum fliegt der Drachen?", aussagen: "Der Wind trägt ihn.\nDie Schnur hält ihn oben.\nEr ist leichter als Luft.\nDie Sonne zieht ihn hoch.", richtig: 1, zeilen: true }),
  anw: DB_ANW,
  f: [
    { t: "wahl", k: "thema", l: "Frage", o: [["wind", "Wind"], ["glas", "Leeres Glas"], ["halm", "Strohhalm"], ["dose", "Kalte Dose"], ["pfuetze", "Pfütze"], ["regen", "Regen"], ["schiff", "Schiff"], ["eigene", "Eigene"]], std: "wind" },
    { t: "text", k: "frage", l: "Eigene Frage", wenn: d => d.thema === "eigene" },
    { t: "lang", k: "aussagen", l: "Je Zeile eine Aussage (höchstens sechs)", zeilen: 6, wenn: d => d.thema === "eigene" },
    { t: "zahl", k: "richtig", l: "Richtige Aussage in der Lösung (0 = keine)", min: 0, max: 6, wenn: d => d.thema === "eigene" },
    { t: "an", k: "zeilen", l: "Zeilen zum Antworten", standard: true },
  ],
  render(d, c) {
    const D0 = dbListe(d), halb = c.w < 120, D = halb && D0.kurz ? { frage: D0.frage, a: D0.kurz.map(i => D0.a[i]), r: D0.kurz.indexOf(D0.r) } : D0, knapp = halb && !!AB.blattSprache(c), br = [];   // halbe Breite mit Lesehilfe: enger, damit nichts unten abgeschnitten wird
    const q = satzT(c, D.frage, 4, 3.5, c.w - 8, { size: c.size * 1.2, align: "mitte" });
    const qh = Math.max(15, q.h + 7);
    let s = re(.3, .3, c.w - .6, qh, { rx: 4, d: .7 }) + q.svg, y = qh + 7; br.push(y - 3);
    const sp = halb ? 1 : 2, cw = c.w / sp, bw = cw - (halb ? 22 : 23);
    for (let i = 0; i < D.a.length; i += sp) {
      const paar = D.a.slice(i, i + sp).map((a, j) => {
        const n = i + j, links = halb || j === 0, bx = links ? j * cw + 19 : j * cw + 2, mark = c.loes && n === D.r;
        return { n, links, bx, mark, t: satzT(c, a, bx + 4, y + 3.5, bw - 8, { farbe: mark ? L : undefined }) };
      });
      const h = Math.max(24, ...paar.map(p => p.t.h + 8));
      for (const p of paar) {
        s += kopf(p.links ? p.bx - 11 : p.bx + bw + 11, y + 11, p.n) + blase(p.bx, y, bw, h, p.links, p.mark ? L : G) + p.t.svg;
        if (p.mark) s += pf(`M${r2(p.bx + bw - 9)} ${r2(y + 1)} l3 3 6 -7`, { d: 1.2, farbe: L });
      }
      y += h + (knapp ? 5 : 9); br.push(y - (knapp ? 2.5 : 4.5));
    }
    if (d.zeilen !== false) {
      for (const wort of [ICH, WEIL]) {
        const t = satzT(c, wort, 0, y, halb ? c.w : 40), eng = halb, lx = eng ? 0 : Math.max(14, txtBreite(wort, { fam: c.fam, size: c.size }) + 4), base = y + fsz(c) * 1.05;
        s += t.svg; const unten = eng ? y + t.h + 8 : Math.max(base + 1, y + t.h);
        s += S.linie(lx, unten, c.w, unten, { d: .3 }) + (knapp ? "" : S.linie(0, unten + 11, c.w, unten + 11, { d: .3 }));
        y = unten + (knapp ? 4 : 11 + 5); br.push(y - 2);
      }
    }
    return { h: y - 2, svg: s, br };
  },
});

/* =====================================================================
   3. Wie stark weht der Wind? – Beobachtung nach der Beaufort-Skala (Stärke 0, 2, 4, 6, 8)
   ===================================================================== */
const STUFEN = ["still", "Blätter bewegen sich", "Zweige wackeln", "Äste schwanken", "Zweige brechen"];
function baum(x, y, k, i) {     // Bezugsgröße 33 x 28
  const neig = [0, .8, 1.8, 3, 4.2][i];
  let s = pf(`M2 27 H31`, { d: .7 }) + pf(`M22 27 Q22 19 ${22 + neig * .7} 13`, { d: 1.6 });
  s += `<g transform="translate(${r2(22 + neig * .7)} 13) scale(.76) translate(${r2(-19 - neig)} -12)">` + pf(`M${10 + neig} 12 q-2 -5 3 -6 q0 -5 5 -4 q4 -3 6 1 q5 0 3 5 q3 4 -2 6 q-1 4 -6 2 q-4 3 -6 -1 q-4 1 -3 -3z`, { d: .8, fill: "#fff" }) + `</g>`;
  s += pf(`M3 27 V7`, { d: .7 }) + pf(["M3 7 q2.5 3 1.5 10 q-1 -3 -1.5 -3", "M3 7 q5 2 5.5 8 q-3 -2 -5.5 -2", "M3 7 q4 -1 9 4 q-5 0 -9 2", "M3 7 q3 -2 5.5 0 t5.5 0 v5 q-2.8 -2 -5.5 0 t-5.5 0", "M3 7 h11 l-1.5 2.5 1.5 2.5 h-11"][i], { d: .6 });
  if (i === 1) s += pf("M27 3 l2 -1 M30 8 h2 M28 13 l2 .5");
  if (i === 2) s += pf("M9 21 l4 -2 1.5 3 -4 2z", { d: .5, fill: "#fff" }) + pf("M6 22 h2 M10 26 h3");
  if (i === 3) s += pf("M8 3 h9 M10 19 h6 M9 23 h5") + pf("M30 22 q3 -1 3 -4 M31 17 l2 2", { d: .4 });
  if (i === 4) s += pf("M10 19 l8 3 M13 20 l1 -3 M15 21 l3 -2", { d: 1 }) + pf("M8 3 h12 M6 23 h5 M26 24 h6");
  return `<g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(k * 1000) / 1000})">${s}</g>`;
}
const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"], WT_ANW = "Schau jeden Tag nach draußen. Kreise ein.";
baustein("windtagebuch", {
  name: "Wie stark weht der Wind?", kat: "sache", versteckt: true, such: "wind windstärke beaufort wetter beobachten wochenblatt tagebuch",
  ic: "M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8",
  neu: () => ({ anw: WT_ANW, sym: ["schreiben"], tage: "woche" }),
  anw: WT_ANW,
  f: [{ t: "wahl", k: "tage", l: "Zeilen", o: [["woche", "Montag bis Freitag"], ["sieben", "Ganze Woche"], ["leer", "Leer zum Eintragen"]], std: "woche" }],
  render(d, c) {
    const halb = c.w < 120, sp = halb ? 3 : 5, cw = c.w / sp; let s = "", y = 0; const br = [];
    for (let z = 0; z < 5; z += sp) {
      const teil = STUFEN.slice(z, z + sp).map((n, j) => ({ n, i: z + j, x: j * cw, t: satzT(c, n, j * cw + 1.5, y + 32, cw - 3, { size: c.size * .72, align: "mitte" }) }));
      const h = 32 + Math.max(...teil.map(p => p.t.h)) + 2.5;
      for (const p of teil) { const k = Math.min(.98, (cw - 3) / 34); s += re(p.x + .8, y, cw - 1.6, h, { rx: 3, d: .4, farbe: "#888" }) + baum(p.x + (cw - 33 * k) / 2, y + 2 + (28 - 28 * k), k, p.i) + p.t.svg; }
      y += h + 2; br.push(y - 1);
    }
    const tage = d.tage === "sieben" ? TAGE : d.tage === "leer" ? ["", "", "", "", ""] : TAGE.slice(0, 5);
    const spalte = halb ? 22 : 32, rest = (c.w - spalte) / 5, k = Math.min(.58, (rest - 1) / 33), zh = 28 * k + 1.2;
    const kopfT = satzT(c, "Tag", 0, y + 3, spalte); s += kopfT.svg; y += 3 + kopfT.h + 1; s += S.linie(0, y, c.w, y, { d: .5 });
    for (const name of tage) {
      let h = zh;
      if (name) { const t = satzT(c, name, 0, y + zh / 2 - fsz(c) * .75, spalte - 1, { size: Math.min(halb ? c.size * .78 : c.size, (spalte - 1.5) / txtBreite(name, { fam: c.fam, size: 1 })) }); s += t.svg; h = Math.max(zh, t.h + 3); }
      for (let i = 0; i < 5; i++) s += baum(spalte + i * rest + (rest - 33 * k) / 2, y + .6, k, i);
      y += h; s += S.linie(0, y, c.w, y, { d: .25 }); br.push(y);
    }
    return { h: y + 1, svg: s, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), ...FELD.luft.map(t => t[0]), ...FELD.aus.map(t => t[0]), EINS, FAST, EIN, AUS, ...Object.values(DENK).flatMap(D => [D.frage, ...D.a]), ICH, WEIL, "Tag", ...TAGE, ...STUFEN];

/* ---------- Im Editor: Sachunterricht → Luft ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "luft", themaName: "Luft", eintraege: [
  E("Woraus besteht die Luft?", "luftfeld", { modus: "luft" }),
  E("Einatmen und Ausatmen", "luftfeld", { modus: "atem" }),
  E("Was denkt ihr? Wind", "denkblasen", { thema: "wind" }),
  E("Was denkt ihr? Leeres Glas", "denkblasen", { thema: "glas" }),
  E("Was denkt ihr? Strohhalm", "denkblasen", { thema: "halm" }),
  E("Wie stark weht der Wind?", "windtagebuch", {}),
] });
})();
