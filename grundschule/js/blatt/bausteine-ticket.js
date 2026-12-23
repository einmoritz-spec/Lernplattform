/* Arbeitsblatt – Exit-Ticket: kleine Karten für die letzten Minuten einer Stunde, mehrere je Blatt zum Ausschneiden */
(() => {
"use strict";
const { S, FARBE, PT, baustein } = AB;
const ARTEN = {
  dze: { name: "Drei, zwei, eins", teile: [["3 wichtige Wörter", 1], ["2 Dinge, die ich jetzt weiß", 2], ["1 Frage, die ich noch habe", 1]] },
  woerter: { name: "Vier Wörter, ein Satz", teile: [["Schreibe einen Satz mit allen Wörtern.", 3]] },
  frage: { name: "Eine Frage", teile: [["", 3]] },
};
const NAME = "Name:";
baustein("ticket", {
  name: "Exit-Ticket", kat: "bewertung", ic: "M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM9 10h6M9 14h4",
  such: "exit ticket stundenabschluss abschluss reflexion rückblick feedback karten drei zwei eins 3 2 1 pyramide zettel lernstand",
  neu: () => ({ art: "dze", woerter: "", frage: "Was hast du heute Neues gelernt?", sp: 2, n: 4, name: true }),
  f: [
    { t: "wahl", k: "art", l: "Art", o: Object.entries(ARTEN).map(([k, a]) => [k, a.name]) },
    { t: "text", k: "woerter", l: "Vier Wörter (mit Komma; leer = selbst eintragen)", wenn: d => d.art === "woerter" },
    { t: "lang", k: "frage", l: "Frage", zeilen: 2, wenn: d => d.art === "frage" },
    { t: "zahl", k: "sp", l: "Karten nebeneinander", min: 1, max: 2 },
    { t: "zahl", k: "n", l: "Anzahl der Karten", min: 1, max: 12 },
    { t: "an", k: "name", l: "Zeile für den Namen", standard: true },
  ],
  render(d, c) {
    const art = ARTEN[d.art] || ARTEN.dze, sp = Math.max(1, Math.min(2, d.sp || 2)), n = Math.max(1, Math.min(12, d.n || 4));
    const cw = c.w / sp, pad = 4, w = cw - 2 * pad, fz = c.size * PT, o = { fam: c.fam, size: c.size * .95 };
    const teil = (t, x0, y0, ww = w) => AB.satzSprache(t, { ...o, w: ww, align: "links", x0, y0 }, c);
    /* eine Karte ab (x, y); gibt Zeichnung und Höhe zurück */
    const karte = (x, y) => {
      let yy = y + pad, svg = "";
      if (d.name !== false) { const k = teil(NAME, x + pad, yy, 30); svg += k.svg + S.linie(x + pad + 17, yy + fz * 1.2, x + cw - pad, yy + fz * 1.2, { farbe: FARBE.linie, d: .3 }); yy += k.h + 3; }
      if (d.art === "woerter") {
        const W = String(d.woerter || "").split(/[,;\n]/).map(s => s.trim()).filter(Boolean).slice(0, 4), bw = (w - 3) / 2, bh = Math.max(9, fz * 1.9);
        for (let i = 0; i < 4; i++) {
          const bx = x + pad + (i % 2) * (bw + 3), by = yy + Math.floor(i / 2) * (bh + 3);
          svg += S.rect(bx, by, bw, bh, { farbe: FARBE.linie, d: .35, rx: 2 });
          if (W[i]) { const t = AB.satz(W[i], { ...o, w: bw - 3, align: "mitte", x0: bx + 1.5, y0: by }); svg += `<g transform="translate(0 ${AB.r2((bh - t.h) / 2)})">${t.svg}</g>`; }
        }
        yy += 2 * bh + 7;
      }
      for (const [t, z] of art.teile) {
        const text = d.art === "frage" ? d.frage || "" : t;
        if (text) { const k = teil(text, x + pad, yy); svg += k.svg; yy += k.h + 1; }
        for (let i = 0; i < z; i++) { yy += 8.5; svg += S.linie(x + pad, yy, x + cw - pad, yy, { farbe: FARBE.linie, d: .3 }); }
        yy += 4;
      }
      return { svg, h: yy - y };
    };
    const h = karte(0, 0).h, br = []; let svg = "";
    for (let i = 0; i < n; i++) {
      const x = (i % sp) * cw, y = Math.floor(i / sp) * h;
      svg += S.rect(x + .5, y + .5, cw - 1, h - 1, { farbe: FARBE.linie, d: .35, strich: "1.6 1.2", rx: 2 }) + karte(x, y).svg;
      if (i % sp === sp - 1 || i === n - 1) br.push(y + h);
    }
    return { h: Math.ceil(n / sp) * h, svg, br: br.slice(0, -1) };
  },
});
})();
