/* Arbeitsblatt – Textaufgaben (Aufgaben nach Duden „Textaufgaben 4. Klasse“): Text, Illustration, Rechenfeld (kariert/Linien/Pfeilbild), Antwortzeile, Lösung */
(() => {
"use strict";
const { satz, txt, S, FARBE, baustein } = AB;
const DATA = () => AB.TEXTAUFGABEN || [];
const OPT = () => { const g = new Map([["Eigene Aufgabe", [["eigen", "Eigener Text"]]]]); DATA().forEach(t => { if (!g.has(t[1])) g.set(t[1], []); g.get(t[1]).push([t[0], t[2]]); }); return [...g]; };
const RECHNEN = [["auto", "wie in der Vorlage"], ["karo", "Karokästchen"], ["linien", "Linien"], ["pfeil", "Pfeilbild"], ["keine", "kein Rechenfeld"]];

function pfeil(w, h, c) {
  let svg = "", n = Math.max(2, Math.min(6, c.kaesten || 4)), bw = Math.min(28, w / 6), by = h - 11, g = (w - n * bw) / (n - 1);
  for (let i = 0; i < n; i++) svg += S.rect(i * (bw + g), by, bw, 9, { d: .35, rx: 1.5 });
  for (let i = 0; i < n - 1; i++) {
    const x1 = i * (bw + g) + bw + 1.5, x2 = (i + 1) * (bw + g) - 1.5, xm = (x1 + x2) / 2;
    svg += S.pfad(`M${x1} ${by + 4.5} Q${xm} ${by - 12} ${x2 - 2} ${by + .6}`, { d: .35 }) + S.pfad(`M${x2 - 3.6} ${by - .6} L${x2 - 1.2} ${by + .8} L${x2 - 4} ${by + 2.4}`, { d: .35 });
    svg += S.rect(xm - Math.min(g - 2, 18) / 2, by - 13.5, Math.min(g - 2, 18), 7, { d: .3, rx: 1.2 });
  }
  return svg;
}

AB.taPfeil = pfeil;

baustein("textaufgabe", {
  name: "Textaufgabe", kat: "mathe", ic: "M5 4h14v16H5zM8 8h8M8 11h8M8 14h4M13 16h3",
  such: "textaufgabe textaufgaben sachaufgabe sachaufgaben duden rechnung antwort antwortsatz überschlag pfeilbild kapitänsaufgabe geld längen gewichte rauminhalte zeit abschlusstest",
  neu: () => ({ aufgabe: "s06-1", rechnen: "auto", hoehe: 0, kaesten: 4, bild: true, antwort: true, nr: "" }),
  f: [
    { t: "katwahl", k: "aufgabe", l: "Aufgabe", o: OPT },
    { t: "lang", k: "text", l: "Aufgabentext (leer = Original)", zeilen: 4 },
    { t: "text", k: "nr", l: "Nummer (z. B. 1)" },
    { t: "wahl", k: "rechnen", l: "Rechenfeld", o: RECHNEN },
    { t: "zahl", k: "hoehe", l: "Höhe Rechenfeld (mm, 0 = Vorlage)", min: 0, max: 120, step: 2, wenn: d => d.rechnen !== "keine" },
    { t: "zahl", k: "kaesten", l: "Kästchen im Pfeilbild", min: 2, max: 6, step: 1, wenn: d => d.rechnen === "pfeil" || ((d.rechnen === "auto" || !d.rechnen) && (DATA().find(x => x[0] === d.aufgabe) || [])[4] === "pfeil") },
    { t: "an", k: "bild", l: "Illustration zeigen", wenn: d => { const t = DATA().find(x => x[0] === d.aufgabe); return !!(t && t[7]); } },
    { t: "an", k: "antwort", l: "Antwortzeile" },
  ],
  render(d, c) {
    const T = DATA().find(x => x[0] === d.aufgabe) || null, eigen = !T;
    const text = (d.text && d.text.trim()) || (T ? T[3] : "Hier steht deine Aufgabe …");
    const size = c.size, fam = c.fam;
    const bildOk = T && T[7] && d.bild !== false;
    let bw = 0, bh = 0;
    if (bildOk) { const r = T[8] || .75; bw = Math.min(c.w * .3, 48); bh = bw * r; if (bh > 42) { bh = 42; bw = bh / r; } }
    const tw = c.w - (bw ? bw + 5 : 0) - (d.nr ? 8 : 0);
    const tx0 = d.nr ? 8 : 0;
    const runs = text;
    const s = satz(runs, { w: tw, size, fam, align: "links", x0: tx0, y0: 0 });
    let svg = s.svg;
    if (d.nr) svg += S.kreis(3.2, size * .35 + .8, 3.2, { d: .4 }) + txt(3.2, size * .35 + 2.4, String(d.nr), { fam, size: size * .85, anchor: "mitte", fett: true });
    let y = Math.max(s.h, bh);
    if (bildOk) svg += S.bild("bilder/textaufgaben/" + T[7] + ".webp", c.w - bw, Math.max(0, (y - bh) / 2), bw, bh);
    y += 3;
    const art = d.rechnen === "auto" || !d.rechnen ? (T ? T[4] : "karo") : d.rechnen;
    if (art !== "keine") {
      const h = d.hoehe > 0 ? d.hoehe : (T ? T[5] : 30);
      svg += txt(0, y + size * .38, "Rechnung:", { fam, size: size * .9 });
      y += size * .5 + 2;
      if (art === "karo") svg += S.karo(0, y, c.w, h, 5, { farbe: "#c9d2db", d: .18 }) + S.rect(0, y, c.w, h, { d: .25, farbe: "#c9d2db" });
      else if (art === "linien") for (let i = 1; i <= Math.floor(h / 8); i++) svg += S.linie(0, y + i * 8, c.w, y + i * 8, { farbe: FARBE.hell, d: .3 });
      else svg += S.g(0, y, pfeil(c.w, h, { ...c, kaesten: d.kaesten }));
      y += h + 3;
    }
    if (d.antwort !== false) {
      const lw = txtLabel(size);
      svg += txt(0, y + size * .38 + 4, "Antwort:", { fam, size: size * .9 });
      const ax = lw + 1;
      let ah = 9;
      if (c.loes && T && T[6]) {
        const a = satz(T[6], { w: c.w - ax - 1, size: size * .9, fam, align: "links", x0: ax, y0: y + 1.2, farbe: FARBE.loes });
        svg += a.svg; ah = Math.max(9, a.h + 4);
        svg += S.linie(ax, y + ah, c.w, y + ah, { farbe: FARBE.hell, d: .3, strich: "1 1.2" });
      } else {
        svg += S.linie(ax, y + 8, c.w, y + 8, { farbe: FARBE.grau, d: .3, strich: "1 1.2" }) + S.linie(0, y + 16, c.w, y + 16, { farbe: FARBE.grau, d: .3, strich: "1 1.2" });
        ah = 17;
      }
      y += ah + 4;
    }
    return { h: y, svg };
  },
});
const txtLabel = size => size * 1.5;

AB.B.textaufgabe.word = async (d, c, W) => {
  const T = DATA().find(x => x[0] === d.aufgabe) || null;
  const text = (d.text && d.text.trim()) || (T ? T[3] : "Hier steht deine Aufgabe …");
  const bildOk = T && T[7] && d.bild !== false;
  const out = [];
  let bw = 0, bh = 0;
  if (bildOk) { const r = T[8] || .75; bw = Math.min(c.w * .3, 48); bh = bw * r; if (bh > 42) { bh = 42; bw = bh / r; } }
  const abs = W.text((d.nr ? d.nr + ")  " : "") + text, {});
  if (bildOk) {
    const img = await W.bild(AB.S.bild("bilder/textaufgaben/" + T[7] + ".webp", 0, 0, bw, bh), bw, bh, { align: "rechts" });
    out.push(W.tab([[{ inhalt: abs }, { inhalt: [img] }]], { breite: c.w, spalten: [c.w - bw - 6, bw + 6] }));
  } else out.push(...abs);
  const art = d.rechnen === "auto" || !d.rechnen ? (T ? T[4] : "karo") : d.rechnen;
  if (art !== "keine") {
    const h = d.hoehe > 0 ? d.hoehe : (T ? T[5] : 30), w = c.w;
    out.push(W.p("Rechnung:", { vor: 3, size: c.size * .9 }));
    let svg;
    if (art === "karo") svg = AB.S.karo(0, 0, w, h, 5, { farbe: "#c9d2db", d: .18 }) + AB.S.rect(0, 0, w, h, { d: .25, farbe: "#c9d2db" });
    else if (art === "linien") { svg = ""; for (let i = 1; i <= Math.floor(h / 8); i++) svg += AB.S.linie(0, i * 8, w, i * 8, { farbe: FARBE.hell, d: .3 }); }
    else svg = AB.S.g(0, 0, pfeil(w, h, { ...c, kaesten: d.kaesten }));
    out.push(await W.bild(svg, w, h));
  }
  if (d.antwort !== false) {
    const l = c.loes && T && T[6];
    out.push(W.p(l ? [{ t: "Antwort: ", }, { t: T[6], loes: "1" }] : [{ t: "Antwort: " }, { luecke: c.w - 24 }], { vor: 3, nach: l ? 0 : 4 }));
    if (!l) out.push(W.p([{ luecke: c.w - 4 }], { nach: 4, vor: 2 }));
  }
  out.push(W.leer(4));
  return out;
};
})();
