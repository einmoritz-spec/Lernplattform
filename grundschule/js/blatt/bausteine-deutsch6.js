/* Arbeitsblatt – Deutsch-Bausteine (Dezember 2026, angeregt durch Duden „Basiswissen Grundschule Deutsch“):
   Im Text markieren */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, parse, raster } = AB;
const L = FARBE.loes;

/* =====================================================================
   Im Text markieren: Wörter oder Satzteile unterstreichen, einkreisen, umranden – auch nach Farben getrennt
   Text: [Wort] wird markiert, mit Farbe: [b:Wort] blau, [r:…] rot, [g:…] grün, [y:…] gelb, [o:…] orange, [l:…] lila
   ===================================================================== */
const MK_F = { b: "#2d6cdf", r: "#e5484d", g: "#22a35a", y: "#e0a800", o: "#f08c00", l: "#9b59b6" };
const MK_RE = /\[(?:([brgyol]):)?([^\]]+)\]/g;
const mkTeile = text => { const out = []; let last = 0, m; const t = String(text || ""); MK_RE.lastIndex = 0;
  while ((m = MK_RE.exec(t))) { if (m.index > last) out.push({ t: t.slice(last, m.index) }); out.push({ t: m[2], f: m[1] ? MK_F[m[1]] : L }); last = MK_RE.lastIndex; }
  if (last < t.length) out.push({ t: t.slice(last) }); return out; };
/* Markierung um ein Wortstück (Lösung) */
function mkZeichen(art, x, bl, w, d, f) {
  const sw = r2(d * .075);
  if (art === "kreis") return `<ellipse cx="${r2(x + w / 2)}" cy="${r2(bl - d * .3)}" rx="${r2(w / 2 + d * .28)}" ry="${r2(d * .66)}" fill="none" stroke="${f}" stroke-width="${sw}"/>`;
  if (art === "rahmen") return `<rect x="${r2(x - d * .15)}" y="${r2(bl - d * .9)}" width="${r2(w + d * .3)}" height="${r2(d * 1.2)}" rx="${r2(d * .12)}" fill="none" stroke="${f}" stroke-width="${sw}"/>`;
  if (art === "streichen") return `<line x1="${r2(x - .3)}" x2="${r2(x + w + .3)}" y1="${r2(bl - d * .3)}" y2="${r2(bl - d * .3)}" stroke="${f}" stroke-width="${sw}"/>`;
  return `<line x1="${r2(x)}" x2="${r2(x + w)}" y1="${r2(bl + d * .2)}" y2="${r2(bl + d * .2)}" stroke="${f}" stroke-width="${sw}"/>`;
}
const MK_ANW = { unter: "Unterstreiche die gesuchten Wörter.", kreis: "Kreise die gesuchten Wörter ein.", rahmen: "Umrande die gesuchten Wörter.", streichen: "Streiche die Wörter durch, die nicht passen." };
baustein("markieren", {
  name: "Im Text markieren", kat: "deutsch",
  such: "markieren unterstreichen einkreisen umranden durchstreichen text wörter finden suchen pronomen doppellaute umlaute satzglieder zeitangaben ortsangaben wichtige wörter",
  ic: "M4 8h7M14 8h6M4 14h4M11 14h9M4 20h9M14 18.5h5M5 9.6h5",
  neu: () => ({ anw: "Unterstreiche alle Nomen.", text: "Der [Hund] spielt mit dem [Ball] im [Garten].", art: "unter", liste: false }),
  anw: "Unterstreiche alle Nomen.",
  f: [{ t: "lang", k: "text", l: "Text ([Wort] wird markiert; farbig: [b:…] blau, [r:…] rot, [g:…] grün, [y:…] gelb)", rich: true, zeilen: 7 },
    { t: "wahl", k: "art", l: "Markierung", o: [["unter", "Unterstreichen"], ["kreis", "Einkreisen"], ["rahmen", "Umranden"], ["streichen", "Durchstreichen"]] },
    { t: "an", k: "liste", l: "Als Wortliste mit Abstand" }],
  render(d, c) {
    const teile = mkTeile(d.text), art = d.art || "unter";
    if (d.liste) {
      // Wortliste: Wörter mit Abstand in einem Raster (Komma oder Zeile trennt)
      const ws = []; for (const t of teile) { const st = t.f ? [t.t] : t.t.split(/[,\n;]+/); st.forEach(w => { w = w.trim(); if (w) ws.push({ t: w, f: t.f }); }); }
      const o = { fam: c.fam, size: c.size }, bw = Math.max(16, ...ws.map(w => txtBreite(w.t, o))) + 6, lh = c.size * PT * 2.1, R = raster(ws.length, c.w, bw, 4);
      let svg = "", d0 = c.size * PT;
      ws.forEach((w, i) => { const p = R.pos(i), x = p.x + (R.zw - txtBreite(w.t, o)) / 2, bl = p.z * lh + lh * .62;
        svg += txt(x, bl, w.t, o); if (c.loes && w.f) svg += mkZeichen(art, x, bl, txtBreite(w.t, o), d0, w.f); });
      return { h: R.zeilen * lh, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * lh) };
    }
    // mehrere markierte Wörter: Unterstreichen/Durchstreichen läuft über die Leerzeichen hinweg
    const runs = teile.flatMap(t => { if (!t.f) return parse(t.t); const ws = t.t.split(/(\s+)/).filter(Boolean), last = ws.map(w => /\S/.test(w)).lastIndexOf(true);
      return ws.flatMap((w, i) => /\S/.test(w) ? parse(w).map(r => ({ ...r, extra: { ...(r.extra || {}), mk: t.f, weiter: i < last } })) : [{ t: w }]); });
    const s = satz(runs, { w: c.w, size: c.size, fam: c.fam, lh: 1.85, nachStueck: c.loes ? (st, xx, bl, dd) => st.extra?.mk && st.t && st.t.trim()
      ? mkZeichen(art, xx, bl, st.w + (st.extra.weiter && (art === "unter" || art === "streichen") ? dd * .3 : 0), dd, st.extra.mk) : "" : null });
    return { h: s.h, svg: s.svg, br: s.zeilen.map(z => z.y1) };
  },
});

/* =====================================================================
   Sätze umschreiben: Vorgabe – darunter Schreibzeilen, Lösung auf den Linien
   Je Zeile „Vorgabe = Lösung“ (Lösung kann fehlen, z. B. bei freien Antworten)
   ===================================================================== */
const zeilenVon = t => String(t || "").split("\n").map(z => z.trim()).filter(Boolean);
baustein("umschreiben", {
  name: "Sätze umschreiben", kat: "deutsch",
  such: "umschreiben umformen umstellen ersetzen verbinden bindewort zusammenfassen sätze abschreiben richtig schreiben wortfeld treffende wörter verbessern",
  ic: "M4 6h12M4 10h8M4 15h16M4 19h16M17 8l3 2-3 2",
  neu: () => ({ anw: "Schreibe die Sätze neu. Ersetze das Wort „machen“.", text: "Mama macht einen Pudding. = Mama kocht einen Pudding.\nPapa macht das Fenster auf. = Papa öffnet das Fenster.", zeilen: 0, nummern: true, lin: "" }),
  anw: "Schreibe die Sätze neu.",
  f: [{ t: "lang", k: "text", l: "Sätze (je Zeile „Vorgabe = Lösung“)", zeilen: 7 },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen je Satz (0 = passend)", min: 0, max: 6 },
    { t: "an", k: "nummern", l: "Nummern" }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const art = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin, o = { fam: c.fam, size: c.size };
    const items = zeilenVon(d.text).map(z => { const i = z.indexOf(" = "); return i < 0 ? [z, ""] : [z.slice(0, i).trim(), z.slice(i + 3).trim()]; });
    let y = 0, svg = ""; const br = [], zonen = [];
    items.forEach(([v, l], i) => {
      const runs = [...(d.nummern !== false && items.length > 1 ? [{ t: (i + 1) + ". ", b: true }] : []), ...parse(v)];
      const s = satz(runs, { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += s.svg; y += s.h + 1;
      const gr = AB.lineaturGroesse(art, c.fam, c.size), n = +d.zeilen || Math.max(1, Math.ceil(txtBreite(l || v, { fam: c.fam, size: gr }) * 1.08 / c.w));
      const Lt = AB.lineatur(art, c.w, n);
      svg += `<g transform="translate(0 ${r2(y)})">${Lt.svg}${c.loes && l ? AB.loesAufLinien(l, Lt, art, c) : ""}</g>`;
      zonen.push({ t: "lin", k: "lin", x: 0, y, w: c.w, h: Lt.h });
      y += Lt.h + 4; br.push(y - 4);
    });
    return { h: Math.max(8, y - 4), svg, br, zonen };
  },
});
})();
