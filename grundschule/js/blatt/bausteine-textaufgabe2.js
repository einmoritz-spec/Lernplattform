/* Arbeitsblatt – Duden „Textaufgaben 4. Klasse“: Wissen-Karten und „Bist du fit?“-Tests */
(() => {
"use strict";
/* feste Texte auf dem Blatt – übersetzt in der Blattsprache (tools/sprachen_pruefen.py prüft sie) */
AB.festeTexte = [...(AB.festeTexte || []), "Wissen:", "Lies den Text und löse die Aufgaben.", "Frage:", "Antwort:"];
const { satz, txt, S, FARBE, baustein } = AB;
const WISSEN = () => AB.TA_WISSEN || [], FIT = () => AB.TA_FIT || [];
const ohneS = t => AB.taOhneSeite ? AB.taOhneSeite(t) : t;
const grup = L => { const g = new Map(); L.forEach(t => { if (!g.has(t[1])) g.set(t[1], []); g.get(t[1]).push([t[0], ohneS(t[2])]); }); return [...g]; };
const quelleF = { t: "an", k: "quelle", l: "Quelle angeben" };
const quelleSvg = (d, c, y) => d.quelle ? { svg: txt(0, y + c.size * .3528 * 1.3, AB.TA_QUELLE || "Quelle: Duden – Textaufgaben 4. Klasse", { fam: c.fam, size: c.size * .62, farbe: FARBE.grau }), h: c.size * .3528 * 1.7 } : { svg: "", h: 0 };
const zeilen = (t, extra = []) => { const r = []; String(t).split("\n").forEach((z, i) => { if (i) r.push({ nl: true }); r.push({ t: z, ...extra }); }); return r; };
const FUELL = "#f1f6fb", RAND = "#9fb3c8";
const nummer = (n, size, fam) => S.kreis(3.2, size * .35 + .8, 3.2, { d: .4 }) + txt(3.2, size * .35 + 2.4, String(n), { fam, size: size * .85, anchor: "mitte", fett: true });

/* ---------- Wissen-Karte ---------- */
baustein("wissen", {
  name: "Wissen-Karte (Textaufgaben)", klasse: "4", kat: "mathe", nurSammlung: true, ic: "M5 4h14v16H5zM8 8h8M8 11h8M8 14h5",
  such: "wissen karte merkkasten regel lösungshilfe textaufgabe duden beispiel rechenweg kapitänsaufgabe zahlenrätsel pfeilbild bruchteile",
  neu: () => ({ karte: "w01", regel: true, beispiel: true, rechnung: true }),
  f: [
    { t: "katwahl", k: "karte", l: "Wissen", o: () => grup(WISSEN()) },
    { t: "an", k: "regel", l: "Erklärung zeigen" },
    { t: "an", k: "beispiel", l: "Beispielaufgabe zeigen" },
    { t: "an", k: "rechnung", l: "Rechenweg und Antwort zeigen", wenn: d => d.beispiel !== false }, quelleF,
  ],
  render(d, c) {
    const K = WISSEN().find(x => x[0] === d.karte) || WISSEN()[0]; if (!K) return { h: 10, svg: "" };
    const size = c.size, fam = c.fam, pad = 4, iw = c.w - 2 * pad;
    let y = pad, body = "";
    // Überschrift und Erklärung in der Blattsprache (Beispielaufgabe, Rechnung und Antwort bleiben deutsch – wie die Beispiele in den Merkkästen)
    const kopf = AB.kopfSprache(K[2], [{ t: "Wissen: ", b: true, farbe: "#3d6a99" }, { t: K[2], b: true }], { w: iw, size: size * 1.05, fam, align: "links", x0: pad, y0: y }, c,
      { fett: true, form: (t, code) => (AB.zeilenUebersetzung("Wissen:", code)?.t || "Wissen:") + " " + t });
    body += kopf.svg; y += kopf.h + 2;
    if (d.regel !== false) { const r = AB.zeilenSprache(K[3], { w: iw, size, fam, align: "links", x0: pad, y0: y }, c); body += r.svg; y += r.h + 3; }
    if (d.beispiel !== false) {
      const ix = pad, iw2 = iw - 2 * pad;
      const runs = [{ t: "Beispiel: ", b: true }, { t: K[4] }];
      const a = satz(runs, { w: iw2, size, fam, align: "links", x0: ix + pad, y0: y + pad });
      let h = pad + a.h, inner = a.svg;
      if (d.rechnung !== false) {
        const rr = [];
        K[5].forEach((z, i) => { if (i) rr.push({ nl: true }); else rr.push({ t: "Rechnung: ", b: true }); rr.push({ t: z }); });
        if (K[7]) {
          inner += txt(ix + pad, y + h + 1.5 + size * .38, "Pfeilbild:", { fam, size, b: true });
          const pb = AB.taPfeil(K[7].art, iw2, { ...K[7], size: size * .95, fam, zeigen: true });
          inner += S.g(ix + pad, y + h + 3 + size * .45, pb.svg); h += size * .45 + 3 + pb.h;
          rr.splice(0, rr.length); K[5].forEach((z, i) => { if (i) rr.push({ nl: true }); rr.push({ t: z }); });
        }
        if (K[5].length) { const r = satz(rr, { w: iw2, size, fam, align: "links", x0: ix + pad, y0: y + h + 1.5 }); inner += r.svg; h += r.h + 1.5; }
        const an = satz([{ t: "Antwort: ", b: true }, { t: K[6] }], { w: iw2, size, fam, align: "links", x0: ix + pad, y0: y + h + 1.5 });
        inner += an.svg; h += an.h + 1.5;
      }
      h += pad;
      body += S.rect(ix, y, iw - 0, h, { d: .3, fill: "#fff", farbe: RAND, rx: 2 }) + inner; y += h + pad;
    } else y += 1;
    const q = quelleSvg(d, c, y);
    return { h: y + q.h, svg: S.rect(0, 0, c.w, y, { d: .4, fill: FUELL, farbe: RAND, rx: 3 }) + body + q.svg };
  },
});

/* ---------- Bist du fit? ---------- */
baustein("fit", {
  name: "Bist du fit? (Textaufgaben-Test)", klasse: "4", kat: "mathe", nurSammlung: true, ic: "M5 4h14v16H5zM8 9l2 2 3-4M8 15h8",
  such: "bist du fit test testen überprüfen textaufgabe duden fragen ankreuzen unterstreichen überschlag antwortsatz kapitel",
  neu: () => ({ test: "f1", text: true, rechenfelder: true }),
  f: [
    { t: "katwahl", k: "test", l: "Test", o: () => grup(FIT()) },
    { t: "an", k: "text", l: "Aufgabentext zeigen" },
    { t: "an", k: "rechenfelder", l: "Rechenfelder (kariert) zeigen" }, quelleF,
  ],
  render(d, c) {
    const T = FIT().find(x => x[0] === d.test) || FIT()[0]; if (!T) return { h: 10, svg: "" };
    const size = c.size, fam = c.fam, br = [];
    let y = 0, svg = "";
    const kopf = AB.kopfSprache(T[2], [{ t: T[2], b: true }], { w: c.w, size: size * 1.15, fam, align: "links", x0: 0, y0: 0 }, c, { fett: true });
    svg += kopf.svg; y += kopf.h + 1;
    const hin = AB.kopfSprache("Lies den Text und löse die Aufgaben.", null, { w: c.w, size: size * .9, fam, align: "links", x0: 0, y0: y, farbe: FARBE.grau }, c); svg += hin.svg; y += hin.h + 2;
    if (d.text !== false) {
      const t = satz(T[3], { w: c.w - 8, size, fam, align: "links", x0: 4, y0: y + 3 });
      svg += S.rect(0, y, c.w, t.h + 6, { d: .3, fill: FUELL, farbe: RAND, rx: 2 }) + t.svg; y += t.h + 9;
    }
    T[4].forEach(([anw, art, opt, ok, hoehe, loes], i) => {
      if (i) br.push(y);
      const x0 = 8, w = c.w - x0;
      const a = AB.kopfSprache(anw, null, { w, size, fam, align: "links", x0, y0: y }, c);   // Teilaufgabe in der Blattsprache
      svg += S.g(0, y, nummer(i + 1, size, fam)) + a.svg; y += a.h + 1.5;
      if (art === "kreuz") opt.forEach((o, k) => {
        const rich = c.loes && ok.includes(k);
        const z = satz((rich ? "✓ " : "☐ ") + o, { w: w - 6, size, fam, align: "links", x0: x0 + 4, y0: y, farbe: rich ? FARBE.loes : undefined });
        svg += z.svg; y += z.h + .8;
      });
      if (art === "kreuzkette") opt.forEach(([werte, ops], k) => {
        const rich = c.loes && ok.includes(k), kw = w - 9;
        const pb = AB.taPfeil("kette", kw, { n: werte.length, werte, ops, size: size * .9, fam, zeigen: true });
        svg += S.g(x0 + 9, y, pb.svg);
        const by = y + pb.mitte;
        svg += S.rect(x0, by - 3, 6, 6, { d: .35, farbe: FARBE.tinte, rx: .5 });
        if (rich) svg += `<path d="M${x0 + 1.1} ${by}l1.7 1.9 3.3-4.2" fill="none" stroke="${FARBE.loes}" stroke-width=".7" stroke-linecap="round"/>`;
        y += pb.h + 1.5;
      });
      if (art === "strahl") {
        const pb = AB.taPfeil("strahl", w, { ...opt, size, fam, loes: c.loes });
        svg += txt(x0, y + size * .38 + 1, "Pfeilbild:", { fam, size: size * .9 }); y += size * .5 + 3;
        svg += S.g(x0, y, pb.svg); y += pb.h + 1;
      }
      if (art === "zuordnung") opt.forEach((o, k) => {
        const z = satz(o, { w: w - 22, size, fam, align: "links", x0: x0 + 4, y0: y });
        svg += z.svg + S.rect(c.w - 12, y + .4, 9, Math.max(7, z.h - .8), { d: .3, rx: 1 });
        if (c.loes && ok[k]) svg += txt(c.w - 7.5, y + Math.max(7, z.h) * .72, ok[k], { fam, size, anchor: "mitte", farbe: FARBE.loes, fett: true });
        y += Math.max(8, z.h) + .8;
      });
      if (art === "info" && c.loes && loes) { const z = satz(loes, { w: w - 4, size: size * .9, fam, align: "links", x0: x0 + 4, y0: y, farbe: FARBE.loes }); svg += z.svg; y += z.h + 1; }
      if (art === "kreuz" && c.loes && loes) { const z = satz(loes, { w: w - 4, size: size * .9, fam, align: "links", x0: x0 + 4, y0: y, farbe: FARBE.loes }); svg += z.svg; y += z.h + 1; }
      if (art === "feld") {
        if (d.rechenfelder === false && art === "feld") { y += 1; return; }
        let h = hoehe || 30, sol = null;
        y += 1;
        if (c.loes && loes) { sol = satz(zeilen(loes.replace(/ \| /g, "\n")), { w: c.w - x0 - 6, size: size * .9, fam, align: "links", x0: x0 + 3, y0: y + 2.5, farbe: FARBE.loes }); h = Math.max(h, sol.h + 6); }
        const kr = S.rechenKaro(x0, y, c.w - x0, h); svg += kr.svg;
        if (sol) svg += sol.svg;
        y += kr.h + 2;
      }
      if (art === "frage") {
        const fl = AB.labelSprache(x0, y + size * .38 + 3, "Frage:", { fam, size: size * .9 }, c, c.w * .4); svg += fl.svg;
        const lx = Math.max(x0 + size * 1.5 + 1, x0 + fl.w + 2);
        svg += S.linie(lx, y + 8, c.w, y + 8, { farbe: FARBE.grau, d: .3, strich: "1 1.2" });
        if (c.loes && loes) svg += satz(loes, { w: c.w - lx, size: size * .9, fam, align: "links", x0: lx, y0: y + 1.2, farbe: FARBE.loes }).svg;
        else svg += S.linie(x0, y + 16, c.w, y + 16, { farbe: FARBE.grau, d: .3, strich: "1 1.2" });
        y += 18;
      }
      if (art === "antwort") {
        const al = AB.labelSprache(x0, y + size * .38 + 4, "Antwort:", { fam, size: size * .9 }, c, c.w * .4), lx = Math.max(x0 + size * 1.5 + 1, x0 + al.w + 2);
        svg += al.svg;
        if (c.loes && loes) {
          const z = satz(loes, { w: c.w - lx, size: size * .9, fam, align: "links", x0: lx, y0: y + 1.2, farbe: FARBE.loes });
          svg += z.svg + S.linie(lx, y + Math.max(9, z.h + 3), c.w, y + Math.max(9, z.h + 3), { farbe: FARBE.hell, d: .3, strich: "1 1.2" }); y += Math.max(9, z.h + 3);
        } else { svg += S.linie(lx, y + 8, c.w, y + 8, { farbe: FARBE.grau, d: .3, strich: "1 1.2" }) + S.linie(x0, y + 16, c.w, y + 16, { farbe: FARBE.grau, d: .3, strich: "1 1.2" }); y += 17; }
      }
      y += 3;
    });
    const q = quelleSvg(d, c, y);
    return { h: y + q.h, svg: svg + q.svg, br };
  },
});

/* ---------- Word ---------- */
const hinweis = (W, t, o = {}) => W.p(t, o);
AB.B.wissen.word = async (d, c, W) => {
  const K = WISSEN().find(x => x[0] === d.karte) || WISSEN()[0]; if (!K) return [];
  if (AB.hatZeilenUebersetzung?.([K[2], K[3]], c)) return null;   // mit Übersetzung: wie auf dem Blatt (Bild mit Textfeldern)
  const inh = [W.p([{ t: "Wissen: " + K[2], b: true }])];
  if (d.regel !== false) inh.push(...W.text(K[3], { vor: 1 }));
  if (d.beispiel !== false) {
    inh.push(W.p([{ t: "Beispiel: ", b: true }, { t: K[4] }], { vor: 2 }));
    if (d.rechnung !== false) {
      if (K[7]) { const pb = AB.taPfeil(K[7].art, c.w - 12, { ...K[7], size: c.size * .95, fam: c.fam, zeigen: true }); inh.push(W.p([{ t: "Pfeilbild:", b: true }], { vor: 1 }), await W.bild(pb.svg, c.w - 12, pb.h)); }
      K[5].forEach((z, i) => inh.push(W.p(i || K[7] ? [{ t: z }] : [{ t: "Rechnung: ", b: true }, { t: z }])));
      inh.push(W.p([{ t: "Antwort: ", b: true }, { t: K[6] }]));
    }
  }
  return [W.kasten(inh, { breite: c.w, fill: FUELL, farbe: RAND }), W.leer(4)];
};
AB.B.fit.word = async (d, c, W) => {
  const T = FIT().find(x => x[0] === d.test) || FIT()[0]; if (!T) return [];
  if (AB.hatZeilenUebersetzung?.(["Lies den Text und löse die Aufgaben.", ...T[4].map(a => a[0])], c)) return null;   // mit Übersetzung: wie auf dem Blatt
  const out = [W.p([{ t: T[2], b: true, size: c.size * 1.15 }], { nach: 1 }), W.p([{ t: "Lies den Text und löse die Aufgaben.", grau: true }])];
  if (d.text !== false) out.push(W.kasten([W.p(T[3])], { breite: c.w, fill: FUELL, farbe: RAND }));
  for (const [i, [anw, art, opt, ok, hoehe, loes]] of T[4].entries()) {
    out.push(W.p([{ t: (i + 1) + "  ", b: true }, { t: anw }], { vor: 3 }));
    if (art === "kreuz") opt.forEach((o, k) => { const r = c.loes && ok.includes(k); out.push(W.p([{ t: r ? "☑ " : "☐ ", font: "Segoe UI Symbol", farbe: r ? FARBE.loes : undefined }, { t: o, loes: r ? "1" : undefined }], { einzug: 6 })); });
    if (art === "zuordnung") opt.forEach((o, k) => out.push(W.p([{ t: o + "   [ " }, { t: c.loes && ok[k] ? ok[k] : "   ", loes: c.loes && ok[k] ? "1" : undefined }, { t: " ]" }], { einzug: 6 })));
    if ((art === "info" || art === "kreuz") && c.loes && loes) out.push(W.p([{ t: loes, loes: "1" }], { einzug: 6 }));
    if (art === "kreuzkette") for (const [k, [werte, ops]] of opt.entries()) {
      const r = c.loes && ok.includes(k), kw = c.w - 14, pb = AB.taPfeil("kette", kw, { n: werte.length, werte, ops, size: c.size * .9, fam: c.fam, zeigen: true });
      out.push(W.tab([[{ inhalt: [W.p([{ t: r ? "☑" : "☐", font: "Segoe UI Symbol", farbe: r ? FARBE.loes : undefined }])] }, { inhalt: [await W.bild(pb.svg, kw, pb.h)] }]], { breite: c.w, spalten: [12, c.w - 12] }));
    }
    if (art === "strahl") { const pb = AB.taPfeil("strahl", c.w - 6, { ...opt, size: c.size, fam: c.fam, loes: c.loes }); out.push(W.p("Pfeilbild:", { einzug: 6 }), await W.bild(pb.svg, c.w - 6, pb.h)); }
    if (art === "feld") {
      if (c.loes && loes) loes.split(" | ").forEach(z => out.push(W.p([{ t: z, loes: "1" }], { einzug: 6 })));
      if (d.rechenfelder !== false) {
        const h = hoehe || 30, w = c.w;
        const kr = S.rechenKaro(0, 0, w, h);
        out.push(await W.bild(kr.svg, w, kr.h));
      }
    }
    if (art === "frage") out.push(W.p(c.loes && loes ? [{ t: "Frage: " }, { t: loes, loes: "1" }] : [{ t: "Frage: " }, { luecke: c.w - 20 }], { einzug: 6 }));
    if (art === "antwort") out.push(W.p(c.loes && loes ? [{ t: "Antwort: " }, { t: loes, loes: "1" }] : [{ t: "Antwort: " }, { luecke: c.w - 24 }], { einzug: 6, vor: 1, nach: 2 }));
  }
  out.push(W.leer(4));
  return out;
};
})();
