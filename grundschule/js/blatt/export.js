/* Arbeitsblatt – Export als PDF (Vektor, Schriften eingebettet) und Word (bearbeitbar) */
(() => {
"use strict";
const { B, PT, FARBE, WORD_FONT, layout, mess, parse, ctxBasis, anweisung, ABSTAND, bruch } = AB;
const lib = p => new URL("../" + p, location.href).href;
const geladen = {};
const lade = src => geladen[src] ||= new Promise((ok, fehl) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fehl; document.head.appendChild(s); });

/* ---------- Schriften ---------- */
const SCHRIFTEN = [
  ["GS", "normal", "fonts/grundschrift.ttf"], ["GSL", "normal", "fonts/grundschrift-grundlinie.ttf"], ["GSB", "normal", "fonts/grundschrift-bilder.ttf"],
  ["Andika", "normal", "fonts/andika-400-normal.ttf"], ["Andika", "bold", "fonts/andika-700-normal.ttf"], ["Andika", "italic", "fonts/andika-400-italic.ttf"], ["Andika", "bolditalic", "fonts/andika-700-italic.ttf"],
  ["Krimi", "normal", "fonts/krimi-800.ttf"],
  ["Noto", "normal", "fonts/noto-sans-400-normal.ttf"], ["NotoAr", "normal", "fonts/noto-sans-arabic-400-normal.ttf"],
  ["Serif4", "normal", "fonts/source-serif-4-400-normal.ttf"], ["Serif4", "italic", "fonts/source-serif-4-400-italic.ttf"],
  ["Times", "normal", "fonts/times-400-normal.ttf"], ["Times", "bold", "fonts/times-700-normal.ttf"], ["Times", "italic", "fonts/times-400-italic.ttf"], ["Times", "bolditalic", "fonts/times-700-italic.ttf"],
];
const b64Cache = {};
async function b64(url) {
  if (b64Cache[url]) return b64Cache[url];
  const buf = await (await fetch(url)).arrayBuffer(), a = new Uint8Array(buf); let s = "";
  for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192));
  return (b64Cache[url] = btoa(s));
}
const pfad = p => new URL(p, location.href).href;

/* ---------- Bilder für PDF/Word in PNG/JPEG wandeln ---------- */
function rastern(src, wmm, hmm, dpmm = 10, durchsichtig = false) {
  return new Promise(ok => {
    const i = new Image(); i.crossOrigin = "anonymous";
    i.onload = () => {
      const c = document.createElement("canvas"); c.width = Math.max(4, Math.round(wmm * dpmm)); c.height = Math.max(4, Math.round(hmm * dpmm));
      const g = c.getContext("2d"); if (!durchsichtig) { g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); }
      const r = Math.min(c.width / (i.naturalWidth || c.width), c.height / (i.naturalHeight || c.height));
      const w = (i.naturalWidth || c.width) * r, h = (i.naturalHeight || c.height) * r;
      g.drawImage(i, (c.width - w) / 2, (c.height - h) / 2, w, h);
      ok(c.toDataURL(src.startsWith("data:image/jpeg") ? "image/jpeg" : "image/png", .9));
    };
    i.onerror = () => ok(null);
    i.src = src;
  });
}
async function bilderVorbereiten(el) {
  for (const img of el.querySelectorAll("image")) {
    const src = img.getAttribute("href") || img.getAttribute("xlink:href"); if (!src) continue;
    if (/^data:image\/(png|jpeg)/.test(src)) continue;
    const d = await rastern(pfad(src), +img.getAttribute("width"), +img.getAttribute("height"), 12);
    if (d) img.setAttribute("href", d); else img.remove();
  }
}

/* ---------- PDF ---------- */
AB.exportPdf = async (doc, { svgs, dims, felder, W, H }) => {
  const d = i => dims?.[i] || [W, H];
  await lade(lib("gemeinsam/lib/jspdf.umd.min.js")); await lade(lib("gemeinsam/lib/svg2pdf.umd.min.js"));
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ unit: "mm", format: d(0), orientation: d(0)[0] > d(0)[1] ? "landscape" : "portrait", compress: true });
  const alle = svgs.join("");
  for (const [fam, stil, datei] of SCHRIFTEN) {
    if (!alle.includes(`font-family="${fam}"`)) continue;
    const name = datei.split("/").pop();
    pdf.addFileToVFS(name, await b64(pfad(datei))); pdf.addFont(name, fam, stil);
  }
  pdf.setProperties({ title: doc.s.titel || doc.name || "Arbeitsblatt", creator: "Grundschulportal" });
  const box = document.createElement("div"); box.style.cssText = "position:fixed;left:-10000px;top:0;width:0;height:0;overflow:hidden";
  document.body.appendChild(box);
  try {
    for (let i = 0; i < svgs.length; i++) {
      box.innerHTML = svgs[i];
      const el = box.firstElementChild;
      await bilderVorbereiten(el);
      // Richtungszeichen nur für die Anzeige im Browser; die PDF-Ausgabe ordnet Arabisch/Persisch selbst
      for (const t of el.querySelectorAll("text")) if (t.textContent.includes("\u061c")) t.textContent = t.textContent.replace(/\u061c/g, "").replace(/^(.*?)([.!:]+)$/, "$2$1");
      const [w, h] = d(i), plaetze = felder?.[i] || [[0, 0, w, h]];
      // Umrisse von Text (fette Grundschrift) verkleinert svg2pdf nicht mit: Strichbreite selbst auf den Maßstab der Gruppe und der Seite (A5 aus A4) bringen
      const ganz = plaetze[0][2] / (el.viewBox?.baseVal?.width || plaetze[0][2]);
      const mass = q => { const m = q.getScreenCTM(); return m ? Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) : 0; }, seite = mass(el);
      if (seite) for (const t of el.querySelectorAll("text[stroke-width]")) { const f = mass(t) / seite * ganz; if (f && Math.abs(f - 1) > .01) t.setAttribute("stroke-width", +(t.getAttribute("stroke-width") * f).toFixed(3)); }
      if (i) pdf.addPage([w, h], w > h ? "landscape" : "portrait");
      for (const [x, y, b, t] of plaetze) await pdf.svg(el, { x, y, width: b, height: t });
      if (felder?.[i]) { const { farbe, breite, strich } = AB.SCHNEIDEN; pdf.setDrawColor(farbe); pdf.setLineWidth(breite); pdf.setLineCap("butt"); pdf.setLineDashPattern(strich, 0); pdf.line(...AB.schnittLinie([w, h])); pdf.setLineDashPattern([], 0); }
    }
  } finally { box.remove(); }
  return pdf.output("blob");
};

/* ---------- Word ---------- */
let fontStil = null;
async function svgFontStil(svg) {
  let css = "";
  const fams = { GS: "fonts/grundschrift.ttf", GSL: "fonts/grundschrift-grundlinie.ttf", GSB: "fonts/grundschrift-bilder.ttf", Krimi: "fonts/krimi-800.ttf" };
  for (const [f, d] of Object.entries(fams)) if (svg.includes(`font-family="${f}"`)) css += `@font-face{font-family:${f};src:url(data:font/ttf;base64,${await b64(pfad(d))})}`;
  if (svg.includes('font-family="Andika"')) {
    css += `@font-face{font-family:Andika;font-weight:400;src:url(data:font/ttf;base64,${await b64(pfad("fonts/andika-400-normal.ttf"))})}`;
    if (svg.includes('font-weight="bold"')) css += `@font-face{font-family:Andika;font-weight:700;src:url(data:font/ttf;base64,${await b64(pfad("fonts/andika-700-normal.ttf"))})}`;
  }
  if (svg.includes('font-family="Times"')) {
    const st = [["400", "normal", "400-normal"], ["700", "normal", "700-normal"], ["400", "italic", "400-italic"], ["700", "italic", "700-italic"]];
    for (const [w, i, d] of st) if ((w === "400" || svg.includes('font-weight="bold"')) && (i === "normal" || svg.includes('font-style="italic"'))) css += `@font-face{font-family:Times;font-weight:${w};font-style:${i};src:url(data:font/ttf;base64,${await b64(pfad("fonts/times-" + d + ".ttf"))})}`;
  }
  return css;
}
void fontStil;
/* SVG-Ausschnitt (mm) als PNG-Bytes */
async function svgPng(inhalt, w, h, o = {}) {
  if (typeof o === "string") o = { bg: o };
  const dp = o.dpmm || 10;   // Pixel je mm
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * dp}" height="${h * dp}" fill="#16202b" stroke="none">${inhalt}</svg>`;
  const css = await svgFontStil(svg);
  if (css) svg = svg.replace(">", `><style>${css}</style>`);
  // eingebettete Bilder vorher in Daten-URLs wandeln
  const box = document.createElement("div"); box.innerHTML = svg; const el = box.firstElementChild;
  for (const img of el.querySelectorAll("image")) { const src = img.getAttribute("href"); if (src && !src.startsWith("data:")) { const dd = await rastern(pfad(src), +img.getAttribute("width"), +img.getAttribute("height"), 10, o.durchsichtig); if (dd) img.setAttribute("href", dd); } }
  svg = new XMLSerializer().serializeToString(el);
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const bild = await new Promise((ok, fehl) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { console.error("SVG-Bild fehlerhaft: " + svg.slice(0, 300).replace(/base64,[^)]*/g, "…") + " … " + svg.slice(-300)); fehl(new Error("Bild")); }; i.src = url; });
    await new Promise(r => setTimeout(r, 30));
    const c = document.createElement("canvas"); c.width = Math.ceil(w * dp); c.height = Math.ceil(h * dp);
    const g = c.getContext("2d"); if (!o.durchsichtig) { g.fillStyle = o.bg || "#fff"; g.fillRect(0, 0, c.width, c.height); } g.drawImage(bild, 0, 0, c.width, c.height);
    const foto = !o.durchsichtig && svg.includes("<image");
    const blob = await new Promise(r => c.toBlob(r, foto ? "image/jpeg" : "image/png", .9));
    const data = new Uint8Array(await blob.arrayBuffer()); data.typ = foto ? "jpg" : "png";
    return data;
  } finally { URL.revokeObjectURL(url); }
}

/* ---------- Word: Texte aus der Grafik lösen, damit sie in Word bearbeitbar bleiben ----------
   Linien, Kästen und Zeichen bleiben ein Bild; jedes Wort und jede Zahl liegt als Textfeld genau darüber. */
const OBERLAENGE = { GS: 1806 / 2048, GSL: 1806 / 2048, Andika: 2500 / 2048, Times: 1825 / 2048 };
function textAuszug(inhalt, w, h) {
  const box = document.createElement("div"); box.style.cssText = "position:fixed;left:-10000px;top:0;visibility:hidden";
  box.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inhalt}</svg>`;
  document.body.appendChild(box);
  const svg = box.firstElementChild, texte = [];
  try {
    const wurzel = svg.getScreenCTM()?.inverse(); if (!wurzel) return { svg: inhalt, texte };
    for (const el of [...svg.querySelectorAll("text")]) {
      if (el.closest("defs, clipPath, mask, pattern, symbol, [data-svgbild]")) continue;   // eingesetzte SVG-Bilder bleiben ganz
      const fam = el.getAttribute("font-family") || "GS"; if (!OBERLAENGE[fam]) continue;   // Bildzeichen bleiben im Bild
      if (el.querySelector("tspan")) continue;                                              // farbige Silben (Lesehilfe) bleiben im Bild
      if (/transparent/.test(el.getAttribute("fill") || "") || el.getAttribute("fill-opacity") === "0") continue;   // unsichtbare Platzhalter (Selbst eintragen)
      const t = el.textContent.replace(/\s+/g, " ").trim(); if (!t) continue;
      const m = wurzel.multiply(el.getScreenCTM());
      if (Math.abs(m.b) > .01 || m.a <= 0 || m.d <= 0) continue;                           // gedrehte Schrift bleibt im Bild
      const gr = parseFloat(el.getAttribute("font-size")) * m.d; if (!gr) continue;
      const p = new DOMPoint(parseFloat(el.getAttribute("x") || 0), parseFloat(el.getAttribute("y") || 0)).matrixTransform(m);
      const sizePt = gr / PT, strich = el.getAttribute("stroke");
      const fett = el.getAttribute("font-weight") === "bold" || (!!strich && strich !== "none");
      const kursiv = el.getAttribute("font-style") === "italic" || Math.abs(m.c / m.d) > .05;
      const breite = mess(t, fam, sizePt, fett, kursiv), anker = el.getAttribute("text-anchor");
      const links = p.x - (anker === "middle" ? breite / 2 : anker === "end" ? breite : 0);
      texte.push({ t, fam, sizePt, fett, kursiv, farbe: el.getAttribute("fill") || FARBE.tinte, links, grund: p.y, breite });
      el.remove();
    }
    return { svg: svg.innerHTML, texte };
  } finally { box.remove(); }
}
const xmlEsc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
let textfeldNr = 0, typDa = false;
function textfeldXml(tx, dy, mitTyp) {
  const pt = mm => (mm / 25.4 * 72).toFixed(2) + "pt";
  const oben = tx.grund - dy - OBERLAENGE[tx.fam] * tx.sizePt * PT;
  const font = xmlEsc(WORD_FONT[tx.fam] || "Grundschrift"), sz = Math.round(tx.sizePt * 2), farbe = (tx.farbe || FARBE.tinte).replace("#", "").toUpperCase();
  const typ = mitTyp ? `<v:shapetype id="_x0000_t202" coordsize="21600,21600" o:spt="202" path="m,l,21600r21600,l21600,xe"><v:stroke joinstyle="miter"/><v:path gradientshapeok="t" o:connecttype="rect"/></v:shapetype>` : "";
  return `<w:r><w:pict>${typ}<v:shape id="abText${++textfeldNr}" type="#_x0000_t202" filled="f" stroked="f" style="position:absolute;margin-left:${pt(tx.links)};margin-top:${pt(oben)};width:${pt(tx.breite * 1.04 + 1.2)};height:${pt(tx.sizePt * PT * 1.3)};z-index:${2000 + textfeldNr};mso-wrap-style:none;mso-position-horizontal-relative:text;mso-position-vertical-relative:text"><v:textbox inset="0,0,0,0" style="mso-fit-shape-to-text:t"><w:txbxContent><w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/><w:ind w:left="0" w:right="0" w:firstLine="0"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}" w:eastAsia="${font}"/>${tx.fett ? "<w:b/>" : ""}${tx.kursiv ? "<w:i/>" : ""}<w:color w:val="${farbe}"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${xmlEsc(tx.t)}</w:t></w:r></w:p></w:txbxContent></v:textbox></v:shape></w:pict></w:r>`;
}

AB.exportWord = async (doc, art) => {
  try { await AB.sprachenBereit(doc); } catch (err) { console.error(err); }
  await lade(lib("gemeinsam/lib/docx.iife.js"));
  const D = window.docx;
  const s = doc.s, m = s.rand ?? 14, heft = s.loch ? Math.max(0, (s.heft ?? 25) - m) : 0, heftOben = s.lochSeite === "oben";
  // Hoch-/Querformat je Abschnitt (Seitenumbruch mit „Folgende Seiten“) → eigener Word-Abschnitt
  let quer, Wp, Hp, cw;
  const setzeFormat = f => { quer = f === "quer"; ({ W: Wp, H: Hp } = AB.masse({ format: f, papier: s.papier })); cw = Wp - 2 * m - (heftOben ? 0 : heft); };
  setzeFormat(s.format);
  const TW = mm => Math.round(mm * 56.6929), PX = mm => Math.round(mm / 25.4 * 96), EMU = mm => Math.round(mm * 36000);
  const hex = f => (f || FARBE.tinte).replace("#", "").toUpperCase();

  typDa = false; textfeldNr = 0;
  async function abschnitt(loes) {
    const c0 = ctxBasis(doc, loes), font = WORD_FONT[c0.fam] || "Grundschrift";
    const runFont = f => WORD_FONT[f] || font;
    /* --- Bausteine für Word --- */
    const W = {
      runs(inhalt, o = {}) {
        const runs = typeof inhalt === "string" ? parse(inhalt) : inhalt, out = [];
        const size = Math.round((o.size || c0.size) * 2);
        const spW = mess(" ", "Andika", o.size || c0.size) || 1;
        for (const r of runs) {
          if (r.nl) { out.push(new D.TextRun({ break: 1 })); continue; }
          if (r.luecke != null || r.box != null) {
            const zeig = (o.loes ?? c0.loes) && r.loes, breit = r.luecke ?? r.box;
            if (r.box != null) {
              const n = Math.max(2, Math.round(breit / spW));
              const t = zeig ? "\u00a0" + r.loes + "\u00a0" : "\u00a0".repeat(n);
              out.push(new D.TextRun({ text: t, font: zeig ? font : "Andika", size, color: zeig ? hex(FARBE.loes) : undefined, border: { style: D.BorderStyle.SINGLE, size: 4, color: "2F3A46", space: 1 } }), new D.TextRun({ text: "\u200b", size }));
            } else if (zeig) out.push(new D.TextRun({ text: "\u00a0" + r.loes + "\u00a0", font, size, color: hex(FARBE.loes), underline: { color: "2F3A46" } }));
            else { const uw = mess("_", "Andika", o.size || c0.size) || 1; out.push(new D.TextRun({ text: "_".repeat(Math.max(3, Math.round(breit / uw))), font: "Andika", size, color: "6B7680" })); }
            continue;
          }
          if (r.kreis) { out.push(new D.TextRun({ text: (o.loes ?? c0.loes) && r.loes ? ` ${r.loes} ` : "   ", font, size, color: hex(FARBE.loes), border: { style: D.BorderStyle.SINGLE, size: 4, color: "2F3A46", space: 1 } })); continue; }
          if (r.t == null) continue;
          if (W.ov) { // direkt auf dem Blatt formatierte oder geänderte Wörter übernehmen
            const teile = W.ov.has(r.t.trim()) ? [r.t] : r.t.split(/(\s+)/);
            for (const p of teile) {
              if (!p) continue;
              const v = p.trim() ? W.ovNimm(p.trim()) : null;
              const tt = v?.t != null ? p.replace(p.trim(), v.t.trim()) : p;
              out.push(new D.TextRun({ text: tt, font: runFont(r.fam), size: r.size ? Math.round(r.size * 2) : size, bold: !!(v?.b ?? r.b), italics: !!(v?.i ?? r.i), underline: (v?.u || r.u) ? {} : undefined, highlight: (v?.m || r.m) ? "yellow" : undefined, color: hex(v?.farbe || (r.loes != null ? FARBE.loes : r.grau ? FARBE.grau : r.farbe || o.farbe)) }));
            }
            continue;
          }
          out.push(new D.TextRun({ text: AB.binde ? AB.binde(r.t) : r.t, font: r.font || runFont(r.fam), size: r.size ? Math.round(r.size * 2) : size, bold: !!r.b, italics: !!r.i, underline: r.u ? {} : undefined, highlight: r.m ? "yellow" : undefined, color: hex(r.loes != null ? FARBE.loes : r.grau ? FARBE.grau : r.farbe || o.farbe) }));
        }
        return out;
      },
      p(inhalt, o = {}) {
        return new D.Paragraph({ children: W.runs(inhalt, o), alignment: o.align === "mitte" ? D.AlignmentType.CENTER : o.align === "rechts" ? D.AlignmentType.RIGHT : D.AlignmentType.LEFT,
          spacing: { after: Math.round((o.nach ?? 0) * 56.69), before: Math.round((o.vor ?? 0) * 56.69), line: Math.round(240 * (o.zeilenabstand || 1.25)) }, indent: o.einzug ? { left: TW(o.einzug), hanging: TW(o.haengend || 0) } : undefined });
      },
      text(inhalt, o = {}) {
        const runs = typeof inhalt === "string" ? parse(inhalt) : inhalt, abs = [[]];
        for (const r of runs) { if (r.nl) abs.push([]); else abs[abs.length - 1].push(r); }
        return abs.map(a => {
          const erst = a[0]?.t;
          if (erst && /^[-•] /.test(erst)) { a = [{ ...a[0], t: "•\t" + erst.slice(2) }, ...a.slice(1)]; return W.p(a, { ...o, einzug: 6, haengend: 6 }); }
          return W.p(a, o);
        });
      },
      tab(zeilen, o = {}) {
        const sp = Math.max(...zeilen.map(z => z.length)), breite = o.breite || cw;
        const spW = (o.spalten || Array(sp).fill(breite / sp)).map(TW);
        const rand = o.rahmen ? { style: D.BorderStyle.SINGLE, size: 4, color: "2F3A46" } : { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" };
        const hell = { style: D.BorderStyle.SINGLE, size: 2, color: "DDE2E7" };
        return new D.Table({
          width: { size: spW.reduce((a, b) => a + b, 0), type: D.WidthType.DXA }, columnWidths: spW, layout: D.TableLayoutType.FIXED, alignment: o.mitte ? D.AlignmentType.CENTER : undefined,
          borders: o.linien ? { top: rand, bottom: hell, left: rand, right: rand, insideHorizontal: hell, insideVertical: rand } : { top: rand, bottom: rand, left: rand, right: rand, insideHorizontal: rand, insideVertical: rand },
          rows: zeilen.map((z, ri) => new D.TableRow({ cantSplit: true, height: (ri === 0 && o.kopfH) || o.zeilenH ? { value: TW((ri === 0 && o.kopfH) || o.zeilenH), rule: D.HeightRule.ATLEAST } : undefined,
            children: z.map((zelle, si) => new D.TableCell({ width: { size: spW[si], type: D.WidthType.DXA }, verticalAlign: D.VerticalAlign.CENTER, shading: zelle.fill ? { type: D.ShadingType.CLEAR, fill: zelle.fill, color: "auto" } : undefined,
              margins: { top: 40, bottom: 40, left: 80, right: 80 }, children: zelle.inhalt?.length ? zelle.inhalt : [new D.Paragraph("")] })) })),
        });
      },
      kasten(kinder, o = {}) {
        const r = { style: o.strich ? D.BorderStyle.DASHED : D.BorderStyle.SINGLE, size: 8, color: hex(o.farbe || FARBE.linie) };
        return new D.Table({ width: { size: TW(o.breite || cw), type: D.WidthType.DXA }, columnWidths: [TW(o.breite || cw)], borders: { top: r, bottom: r, left: r, right: r, insideHorizontal: r, insideVertical: r },
          rows: [new D.TableRow({ cantSplit: true, children: [new D.TableCell({ width: { size: TW(o.breite || cw), type: D.WidthType.DXA }, shading: o.fill && o.fill !== "none" ? { type: D.ShadingType.CLEAR, fill: hex(o.fill), color: "auto" } : undefined, margins: { top: 120, bottom: 120, left: 160, right: 160 }, children: kinder })] })] });
      },
      /* Forscherfrage unter dem Baustein */
      frage(d) { return d.frage ? [W.p(d.frageText || "Was fällt dir auf? Beschreibe und begründe.", { vor: 4 }), ...Array.from({ length: d.fz ?? 2 }, () => W.p("_".repeat(60), { farbe: "#9AA3AD" }))] : []; },
      leer: h => new D.Paragraph({ spacing: { before: 0, after: 0, line: Math.max(20, TW(h)), lineRule: D.LineRuleType.EXACT }, children: [] }),
      /* Grafik als Bild, Texte als bearbeitbare Textfelder darüber (texte: aus textAuszug, dy: Versatz des Ausschnitts) */
      async bildMitText(inhalt, w, h, texte, dy = 0) {
        const data = await svgPng(inhalt, w, h, s.bg || "#fff");
        const kinder = [new D.ImageRun({ type: data.typ || "png", data, transformation: { width: PX(w), height: PX(h) } })];
        texte.filter(t => t.grund >= dy && t.grund < dy + h + .5).forEach((t, i) => kinder.push(D.ImportedXmlComponent.fromXmlString(textfeldXml(t, dy, i === 0 && !typDa)).root[0]));
        if (texte.length) typDa = true;
        return new D.Paragraph({ alignment: D.AlignmentType.LEFT, keepLines: true, spacing: { before: 0 }, children: kinder });
      },
      async bild(inhalt, w, h, o = {}) {
        const data = await svgPng(inhalt, w, h, s.bg || "#fff");
        return new D.Paragraph({ alignment: o.align === "mitte" ? D.AlignmentType.CENTER : D.AlignmentType.LEFT, keepLines: true, children: [new D.ImageRun({ type: data.typ || "png", data, transformation: { width: PX(w), height: PX(h) } })] });
      },
    };

    /* Kopf */
    const kinder = [];
    const k = s.kopf || {};
    const felder = [["name", "Name", 13], ["klasse", "Klasse", 5], ["datum", "Datum", 8], ["nr", "Nr.", 3]].filter(f => k[f[0]]);
    if (s.kopfAn !== false && (s.titel || felder.length)) {
      if (s.jg && s.jgMarke !== false) kinder.push(new D.Paragraph({ alignment: D.AlignmentType.RIGHT, spacing: { after: 0 }, children: [new D.TextRun({ text: "●".repeat(+s.jg), font: "Arial", size: 12, color: "6B7680" })] }));
      const kfs = Math.round(c0.size * .6 * 2), rand = s.kopfLinie === false ? undefined : { bottom: { style: D.BorderStyle.SINGLE, size: 10, color: "16202B", space: Math.min(31, Math.round(3 + (+s.kopfAbstand || 0) * 2.83)) } };
      if (felder.length) {
        // Felder klein in einer Zeile oben, über die ganze Breite
        const reihe = [];
        felder.forEach(([, l, n], i) => { reihe.push(new D.TextRun({ text: (i ? "    " : "") + l + ": ", font, size: kfs, color: "444444" }), new D.TextRun({ text: "_".repeat(Math.round(n * (l === "Name" ? 3 : 2.2))), font: "Andika", size: kfs, color: "6B7680" })); });
        kinder.push(new D.Paragraph({ spacing: { after: 80 }, children: reihe, ...(s.titel ? {} : { border: rand }) }));
      }
      if (s.titel) kinder.push(new D.Paragraph({ border: rand, spacing: { after: 240 + TW(+s.kopfAbstand || 0) * (s.kopfLinie === false ? 1 : 0) }, children: [new D.TextRun({ text: s.titel, font, bold: true, size: Math.round(c0.size * 1.45 * 2) })] }));
    }
    if (loes) kinder.push(new D.Paragraph({ alignment: D.AlignmentType.RIGHT, children: [new D.TextRun({ text: "Lösung", bold: true, color: hex(FARBE.loes), font: "Andika", size: 18 })] }));

    /* Zeilen wie im Layout bilden */
    const zeilen = []; let zeile = null, summe = 0, nr = 0;
    for (const b of doc.bs) {
      const def = B[b.typ]; if (!def) continue;
      if (def.umbruch) { zeilen.push({ umbruch: true, b }); zeile = null; continue; }
      const f = def.druckvorlage ? 1 : bruch(b);
      if (!zeile || summe + f > 1.001 || f > .999) { zeile = { teile: [] }; zeilen.push(zeile); summe = 0; }
      const hatNr = s.nummern !== false && b.nr !== false && (def.nummer || (def.anw !== undefined && (b.anw || "").trim()));
      zeile.teile.push({ b, f, nr: hatNr ? ++nr : 0 }); summe += f;
      if (b.typ === "linie" && b.art === "schere") nr = 0;   // wie im Layout: nach der Schnittlinie wieder bei 1
      if (f > .999) zeile = null;
    }
    /* freie Bilder: an den ersten Baustein ihrer Seite hängen */
    const Lx = layout(doc, { loes });
    const freiVor = new Map();
    for (const fr of doc.frei || []) {
      if (!fr.src) continue;
      const seite = Lx.seiten[fr.seite || 0]; const erst = seite?.stuecke.find(st => !st.umbruch);
      const key = erst ? erst.b.id : "_ende";
      if (!freiVor.has(key)) freiVor.set(key, []); freiVor.get(key).push(fr);
    }
    const freiAbsatz = async list => {
      const runs = [];
      for (const fr of list) {
        const h = fr.w * (fr.ratio || .75);
        const data = await svgPng(AB.S.bild(fr.src, 0, 0, fr.w, h), fr.w, h, s.bg || "#fff");
        runs.push(new D.ImageRun({ type: data.typ || "png", data, transformation: { width: PX(fr.w), height: PX(h) },
          floating: { horizontalPosition: { relative: D.HorizontalPositionRelativeFrom.PAGE, offset: EMU(fr.x) }, verticalPosition: { relative: D.VerticalPositionRelativeFrom.PAGE, offset: EMU(fr.y) }, wrap: { type: D.TextWrappingType.SQUARE, side: D.TextWrappingSide.BOTH_SIDES }, margins: { left: EMU(2), right: EMU(2) } } }));
      }
      return new D.Paragraph({ spacing: { after: 0, line: 20, lineRule: D.LineRuleType.EXACT }, children: runs });
    };

    async function baustein(t, w) {
      const b = t.b, def = B[b.typ], c = { ...AB.ctxBaustein(c0, b, w), ...(def.nummer ? { nr: t.nr || 0 } : {}) }, out = [], direkt = b.tx && Object.keys(b.tx).length;
      if (freiVor.has(b.id)) out.push(await freiAbsatz(freiVor.get(b.id)));
      // Arbeitsanweisung: Nummer und Symbole als kleines Bild, Text bearbeitbar
      const a = def.anw !== undefined ? anweisung({ ...b, anw: "", niveau: 0 }, { ...c, w: 200 }, t.nr) : null;
      const text = (b.anw || "").trim();
      if (text || (a && (t.nr || (b.sym || []).length))) {
        const kids = [];
        if (a && (t.nr || (b.sym || []).length)) {
          const d0 = c.size * PT, breite = (t.nr ? d0 * 1.12 + 2.2 : 0) + (b.sym || []).length * (d0 * 1.1 + 1.6);
          const data = await svgPng(`<g transform="translate(.3 .3)">${a.svg}</g>`, breite + 1, d0 * 1.3 + .6, s.bg || "#fff");
          kids.push(new D.ImageRun({ type: data.typ || "png", data, transformation: { width: PX(breite + 1), height: PX(d0 * 1.3 + .6) } }), new D.TextRun({ text: " " }));
        }
        const u = doc.s.sprache && AB.anwUebersetzung ? AB.anwUebersetzung(b, doc.s.sprache) : null, nur = u && u.voll && !!(doc.s.spracheNur || doc.s.spracheArt === "nur");
        const uRun = (gr, farbe) => new D.TextRun({ text: u.t, font: u.rtl ? "Noto Sans Arabic" : "Noto Sans", size: Math.round(gr * 2), color: farbe, rightToLeft: u.rtl });
        if (nur) kids.push(uRun(c.size, "16202B")); else kids.push(...W.runs(text));
        if (b.niveau) kids.push(new D.TextRun({ text: "  " + "★".repeat(b.niveau), color: "E0A400", size: Math.round(c.size * 1.4) }));
        out.push(new D.Paragraph({ children: kids, keepNext: true, spacing: { after: u && !nur ? 0 : 100 }, ...(nur && u.rtl ? { bidirectional: true } : {}) }));
        if (u && !nur) out.push(new D.Paragraph({ children: [uRun(c.size * .72, "6B7785")], keepNext: true, spacing: { after: 100 }, ...(u.rtl ? { bidirectional: true } : {}) }));
      }
      // mit Lesehilfe als Bild, damit Bögen und Farben auch in Word erhalten bleiben
      // direkt auf dem Blatt geänderte Texte: als Bild, damit die Änderungen sicher übernommen werden
      let nativ = null;
      // ganze Sätze direkt geändert: über das Bild mit Textfeldern, dort sind die Änderungen sicher drin
      if (def.word && !AB.lesehilfeVon?.(doc, b) && AB.skFaktor(b) === 1 && !Object.keys(b.tx || {}).some(k => k[0] === "s")) {
        // direkt geänderte Wörter: nach ihrem ursprünglichen Text zuordnen
        if (direkt) {
          W.ov = new Map();
          for (const [, v] of Object.entries(b.tx).sort((x, y) => x[0] - y[0])) { if (!v.o?.trim()) continue; const k = v.o.trim(); if (!W.ov.has(k)) W.ov.set(k, []); W.ov.get(k).push(v); }
          W.ovNimm = k => { const l = W.ov.get(k); return !l ? null : l.length > 1 ? l.shift() : l[0]; };
        }
        try { nativ = await def.word(b, c, W); } finally { W.ov = null; }
      }
      if (nativ) out.push(...nativ);
      else {
        AB.txStart(b, def); let r;
        try { r = AB.mitLesehilfe(AB.lesehilfeVon?.(doc, b), () => AB.skaliert(b, c, cc => def.render(b, cc))); } finally { AB.txEnde(); }
        if (r.h > 0) {
          // Texte herauslösen (bleiben in Word bearbeitbar), die Grafik wird zum Bild
          const { svg: grafik, texte } = textAuszug(r.svg, w, r.h);
          // sehr hohe Bausteine an den Umbruchstellen in Teile schneiden
          const max = Hp - 2 * m - 30;
          if (r.h <= max && !r.neueSeite || !(r.br || []).length) out.push(await W.bildMitText(grafik, w, Math.min(r.h, Hp - 2 * m - 10), texte));
          else {
            let off = 0;
            while (off < r.h - .5) {
              const bis = r.neueSeite > off + .5 && r.neueSeite - off <= max ? r.neueSeite : r.neueSeite && r.h - off <= max ? r.h : [...r.br].reverse().find(p => p > off + 10 && p - off <= max) ?? Math.min(r.h, off + max);
              const ob = off > 0 && r.kante ? .4 : 0; /* Ausschneide-Karten: obere Schnittlinie mitnehmen */
              out.push(await W.bildMitText(`<defs><clipPath id="k"><rect x="-2" y="0" width="${w + 4}" height="${bis - off + .4 + ob}"/></clipPath></defs><g clip-path="url(#k)"><g transform="translate(0 ${ob - off})">${grafik}</g></g>`, w, bis - off + .4 + ob, texte, off - ob));
              off = bis;
            }
          }
        }
      }
      return out;
    }

    setzeFormat(s.format);
    const teile = [];
    /* Bildquellen: Word bricht Seiten selbst um, deshalb stehen alle Quellen des Blatts in der Fußzeile jeder Seite */
    const quellen = AB.bq.zeile(Lx.seiten.flatMap(p => AB.bq.seite(doc, p).qs));
    const fuss = () => quellen ? { footers: { default: new D.Footer({ children: [new D.Paragraph({ spacing: { before: 0, after: 0 }, children: [new D.TextRun({ text: quellen, font: "Andika", size: 11, color: hex(FARBE.grau) })] })] }) } } : {};
    const props = () => ({ page: { size: { width: TW(AB.masse({ papier: s.papier }).W), height: TW(AB.masse({ papier: s.papier }).H), orientation: quer ? D.PageOrientation.LANDSCAPE : D.PageOrientation.PORTRAIT }, margin: { top: TW(m), bottom: TW(m), left: TW(m), right: TW(m), gutter: TW(heft), ...(quellen ? { footer: TW(Math.min(5, m * .6)) } : {}) } } });
    /* Druckvorlage: jede Seite ein eigener Abschnitt ohne Rand, das Bild füllt das Papier; beidseitig beginnt sie auf einer Vorderseite */
    const vorlage = async (b, zuerst) => {
      if (zuerst) kinder.length = 0;   // kein Blattkopf vor der Vorlage
      if (kinder.length) teile.push({ properties: props(), ...fuss(), children: kinder.splice(0) });
      const { W: w, H: h } = AB.masse({ papier: s.papier }), r = B[b.typ].render(b, { ...AB.ctxBaustein(c0, b, cw) });
      for (const [i, v] of (r.vorlage || []).entries()) {
        const kids = [];
        if (v) { const url = await rastern(pfad(v.src), w, h, 12 * 210 / w); if (!url) throw new Error("Bild fehlt: " + v.src);
          kids.push(new D.ImageRun({ type: "png", data: Uint8Array.from(atob(url.split(",")[1]), x => x.charCodeAt(0)), transformation: { width: PX(w), height: PX(h) },
            floating: { horizontalPosition: { relative: D.HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: D.VerticalPositionRelativeFrom.PAGE, offset: 0 }, wrap: { type: D.TextWrappingType.NONE } } })); }
        teile.push({ properties: { type: !i && r.beidseitig && teile.length ? D.SectionType.ODD_PAGE : D.SectionType.NEXT_PAGE, page: { size: { width: TW(w), height: TW(h) }, margin: { top: 0, bottom: 0, left: 0, right: 0, header: 0, footer: 0, gutter: 0 } } },
          footers: { default: new D.Footer({ children: [new D.Paragraph("")] }) }, children: [new D.Paragraph({ children: kids })] });
      }
    };
    for (const z of zeilen) {
      if (z.umbruch) {
        const f = z.b?.fmt;
        if ((f === "hoch" || f === "quer") && (f === "quer") !== quer) { teile.push({ properties: props(), ...fuss(), children: kinder.splice(0) }); setzeFormat(f); }
        else kinder.push(new D.Paragraph({ children: [new D.PageBreak()] }));
        continue;
      }
      if (B[z.teile[0].b.typ].druckvorlage) { await vorlage(z.teile[0].b, z === zeilen[0]); continue; }
      if (z.teile.length === 1 && z.teile[0].f > .999) kinder.push(...await baustein(z.teile[0], cw));
      else {
        const breiten = z.teile.map(t => t.f * (cw + ABSTAND) - ABSTAND), rest = cw - breiten.reduce((a, b) => a + b, 0) - ABSTAND * (z.teile.length - 1);
        const zellen = [], pos = z.teile[0].b.pos, vorn = pos === "mitte" ? rest / 2 : pos === "rechts" ? rest : 0;
        if (vorn > 1) zellen.push({ w: vorn - ABSTAND, inhalt: [] });
        for (let i = 0; i < z.teile.length; i++) zellen.push({ w: breiten[i], inhalt: await baustein(z.teile[i], breiten[i]) });
        if (rest - vorn > 1) zellen.push({ w: rest - vorn, inhalt: [] });
        const keine = { style: D.BorderStyle.NONE, size: 0, color: "FFFFFF" };
        kinder.push(new D.Table({ width: { size: TW(cw), type: D.WidthType.DXA }, columnWidths: zellen.map(zz => TW(zz.w + ABSTAND)), layout: D.TableLayoutType.FIXED,
          borders: { top: keine, bottom: keine, left: keine, right: keine, insideHorizontal: keine, insideVertical: keine },
          rows: [new D.TableRow({ cantSplit: true, children: zellen.map(zz => new D.TableCell({ width: { size: TW(zz.w + ABSTAND), type: D.WidthType.DXA }, margins: { left: 0, right: TW(ABSTAND), top: 0, bottom: 0 }, children: zz.inhalt.length ? zz.inhalt : [new D.Paragraph("")] })) })] }));
      }
      kinder.push(W.leer(4));
    }
    if (freiVor.has("_ende")) kinder.push(await freiAbsatz(freiVor.get("_ende")));
    if (kinder.length || !teile.length) teile.push({ properties: props(), ...fuss(), children: kinder });
    return teile;
  }

  const abschnitte = [];
  if (art !== "loes") abschnitte.push(...await abschnitt(false));
  if (art !== "blatt") abschnitte.push(...await abschnitt(true));
  const bgHex = AB.farbeNorm?.(s.bg);
  const dokument = new D.Document({
    creator: "Grundschulportal", title: s.titel || doc.name || "Arbeitsblatt",
    ...(bgHex && bgHex !== "#FFFFFF" ? { background: { color: hex(bgHex) } } : {}),
    styles: { default: { document: { run: { font: WORD_FONT[AB.FAM[s.schrift]] || "Grundschrift", size: Math.round((s.groesse || 15) * 2) } } } },
    sections: abschnitte,
  });
  // Lochrand: Bundsteg oben bzw. beim beidseitigen Druck gespiegelte Ränder (Bundsteg innen)
  try {
    const root = dokument.settings?.root;
    if (root && heft && (s.duplex || heftOben)) {
      const nach = n => { const i = root.findIndex(e => e?.rootKey === n); return i; };
      let i = Math.max(nach("w:displayBackgroundShape"), nach("w:embedTrueTypeFonts"), nach("w:saveSubsetFonts"));
      if (s.duplex && !heftOben) root.splice(++i, 0, new D.OnOffElement("w:mirrorMargins", true));
      if (heftOben) root.splice(++i, 0, new D.OnOffElement("w:gutterAtTop", true));
    }
  } catch (e) { console.warn("Word-Einstellungen", e); }
  return D.Packer.toBlob(dokument);
};

/* Strg+C auf Bausteinen: Bild (PNG mit durchsichtigem Hintergrund) für Word, PowerPoint, Mail … – teile: [{ svg, w, h }] in mm, untereinander */
AB.bausteinPng = async teile => {
  const luecke = 3, w = Math.max(...teile.map(t => t.w)), h = teile.reduce((a, t) => a + t.h, 0) + luecke * (teile.length - 1);
  let y = 0;
  const inhalt = teile.map(t => { const g = `<g transform="translate(1 ${(y + 1).toFixed(2)})">${t.svg}</g>`; y += t.h + luecke; return g; }).join("");
  const data = await svgPng(inhalt, w + 2, h + 2, { durchsichtig: true, dpmm: 300 / 25.4 });
  return new Blob([data], { type: "image/png" });
};
})();
