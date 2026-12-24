/* Arbeitsblatt – Deutsch-Bausteine (Dezember 2026, angeregt durch Duden „Basiswissen Grundschule Deutsch“):
   Im Text markieren */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, baustein, parse, raster, mischen } = AB;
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
  if (art === "trennen") return `<line x1="${r2(x + w)}" x2="${r2(x + w)}" y1="${r2(bl - d * 1.2)}" y2="${r2(bl + d * .45)}" stroke="${f}" stroke-width="${sw}"/>`;   // senkrechter Strich hinter dem markierten Teil
  if (art === "streichen") return `<line x1="${r2(x - .3)}" x2="${r2(x + w + .3)}" y1="${r2(bl - d * .3)}" y2="${r2(bl - d * .3)}" stroke="${f}" stroke-width="${sw}"/>`;
  return `<line x1="${r2(x)}" x2="${r2(x + w)}" y1="${r2(bl + d * .2)}" y2="${r2(bl + d * .2)}" stroke="${f}" stroke-width="${sw}"/>`;
}
const MK_STD = "Unterstreiche alle Nomen.";
const MK_ANW = { unter: "Unterstreiche die gesuchten Wörter.", kreis: "Kreise die gesuchten Wörter ein.", rahmen: "Umrande die gesuchten Wörter.", streichen: "Streiche die Wörter durch, die nicht passen.", trennen: "Trenne die markierten Teile mit einem Strich ab." };
baustein("markieren", {
  name: "Im Text markieren", kat: "deutsch",
  such: "markieren unterstreichen einkreisen umranden durchstreichen text wörter finden suchen pronomen doppellaute umlaute satzglieder zeitangaben ortsangaben wichtige wörter",
  ic: "M4 8h7M14 8h6M4 14h4M11 14h9M4 20h9M14 18.5h5M5 9.6h5",
  neu: () => ({ anw: "Unterstreiche alle Nomen.", text: "Der [Hund] spielt mit dem [Ball] im [Garten].", art: "unter", liste: false }),
  anw: "Unterstreiche alle Nomen.",
  f: [{ t: "lang", k: "text", l: "Text ([Wort] wird markiert; farbig: [b:…] blau, [r:…] rot, [g:…] grün, [y:…] gelb)", rich: true, zeilen: 7 },
    { t: "wahl", k: "art", l: "Markierung", o: [["unter", "Unterstreichen"], ["kreis", "Einkreisen"], ["rahmen", "Umranden"], ["streichen", "Durchstreichen"], ["trennen", "Abtrennen (Strich dahinter)"]] },
    { t: "an", k: "liste", l: "Als Wortliste mit Abstand" }],
  /* Aufgabenstellung folgt der Markierung (Einkreisen, Umranden …); eigene Aufgabenstellungen bleiben */
  gen(d) { if (!d.anw || d.anw === MK_STD || Object.values(MK_ANW).includes(d.anw)) d.anw = (d.art || "unter") === "unter" ? MK_STD : MK_ANW[d.art] || MK_STD; },
  render(d, c) {
    const teile = mkTeile(d.text), art = d.art || "unter";
    if (d.liste) {
      // Wortliste: Wörter mit Abstand in einem Raster (Komma oder Zeile trennt)
      /* erst an Komma/Zeile trennen, dann je Eintrag die Markierungen – so geht auch ein Teil eines Wortes (T[r]isch) */
      const ws = String(d.text || "").split(d.trenn === "zeile" ? /\n+/ : /[,\n;]+/).map(x => x.trim()).filter(Boolean).map(x => ({ teile: mkTeile(x), t: mkTeile(x).map(q => q.t).join("") }));
      const o = { fam: c.fam, size: c.size }, bw = Math.max(16, ...ws.map(w => txtBreite(w.t, o))) + 6, lh = c.size * PT * 2.1, R = raster(ws.length, c.w, bw, 4);
      let svg = "", d0 = c.size * PT;
      ws.forEach((w, i) => { const p = R.pos(i), bl = p.z * lh + lh * .62; let x = d.trenn === "zeile" ? p.x : p.x + (R.zw - txtBreite(w.t, o)) / 2;
        svg += txt(x, bl, w.t, o);
        if (c.loes && d.boegen) { let bx = x; for (const sb of AB.silben(w.t)) { const bw = txtBreite(sb, o), y0 = bl + d0 * .42;   // Silbenbögen in der Lösung (z. B. ssf S. 26)
          svg += `<path d="M${r2(bx + .4)} ${r2(y0)} Q${r2(bx + bw / 2)} ${r2(y0 + Math.min(d0 * .5, Math.max(d0 * .3, bw * .3)))} ${r2(bx + bw - .4)} ${r2(y0)}" fill="none" stroke="${L}" stroke-width=".35" stroke-linecap="round"/>`; bx += bw; } }
        if (c.loes) for (const q of w.teile) { const qw = txtBreite(q.t, o); if (q.f) svg += mkZeichen(art, x, bl, qw, d0, q.f); x += qw; } });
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
    { t: "katwahl", k: "wfSpeicher", l: "Wortspeicher: Wortfeld", get o() { return [["Kein Wortfeld", [["", "ohne Wortfeld"]]], ...(AB.wfGruppen?.() || [])]; }, wenn: () => !!AB.wfGruppen },
    { t: "an", k: "nummern", l: "Nummern" }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const art = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin, o = { fam: c.fam, size: c.size };
    const items = zeilenVon(d.text).map(z => { const i = z.indexOf(" = "); return i < 0 ? [z, ""] : [z.slice(0, i).trim(), z.slice(i + 3).trim()]; });
    let y = 0, svg = ""; const br = [], zonen = [];
    /* Wortspeicher aus einem Wortfeld (Duden Grundschulwörterbuch S. 208–215, leichte Auswahl) */
    const ws = d.wfSpeicher && AB.wfWoerter ? AB.wfWoerter(d.wfSpeicher) : [];
    if (ws.length) { const s0 = satz([{ t: "Wortspeicher: ", b: true }, { t: ws.join(" · ") }], { w: c.w - 6, size: c.size * .9, fam: c.fam, x0: 3, y0: 2.5 });
      svg += S.rect(0, 0, c.w, s0.h + 5, { fill: "#fff8de", farbe: "#e0a400", d: .35, rx: 2 }) + s0.svg; y = s0.h + 8; br.push(y - 3); }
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

/* =====================================================================
   Wörterschlange: Wörter ohne Leerzeichen – Grenzen finden, Wörter oder Satz aufschreiben
   Je Zeile eine Schlange; Leerzeichen trennen die Wörter (bleiben auf dem Blatt unsichtbar)
   ===================================================================== */
const WS_ANW = { trennen: "Teile die einzelnen Wörter durch Striche voneinander ab.", schreiben: "Trenne die Wörter voneinander ab. Schreibe sie richtig auf." };
const wsSchreib = (t, sch) => sch === "gross" ? t.toUpperCase().replace(/ß/g, "ẞ") : sch === "klein" ? t.toLowerCase() : t;
baustein("woerterschlange", {
  name: "Wörterschlange", kat: "deutsch",
  such: "wörterschlange wortgrenzen wörter trennen striche leerzeichen großbuchstaben satz aufschreiben groß klein lesen wortschlange",
  ic: "M3 15c3 0 3-5 6-5s3 5 6 5 3-5 6-5M19 8.6v.01",
  neu: () => ({ anw: WS_ANW.trennen, modus: "trennen", text: "Ameise Affe Maus Tiger Elefant", schrift: "gross", form: "schlange", zeilen: 0, lin: "" }),
  anw: WS_ANW.trennen,
  f: [{ t: "lang", k: "text", l: "Schlangen (je Zeile eine; Leerzeichen trennen die Wörter)", zeilen: 5 },
    { t: "wahl", k: "modus", l: "Aufgabe", o: [["trennen", "Striche setzen"], ["schreiben", "Striche setzen und aufschreiben"]] },
    { t: "wahl", k: "schrift", l: "Buchstaben", o: [["gross", "GROSS"], ["wie", "Wie geschrieben"], ["klein", "klein"]] },
    { t: "wahl", k: "form", l: "Form", o: [["schlange", "Schlange"], ["zeile", "Zeile"]] },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen je Schlange (0 = passend)", min: 0, max: 6, wenn: d => d.modus === "schreiben" },
    { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "schreiben" }],
  gen(d) { if (!d.anw || Object.values(WS_ANW).includes(d.anw)) d.anw = WS_ANW[d.modus || "trennen"]; },
  render(d, c) {
    const items = zeilenVon(d.text), sch = d.schrift || "gross", art = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin;
    const size = c.size * 1.05, o = { fam: c.fam, size, b: true }, sp = c.size * .045, H = size * PT * 2.1;
    let y = 0, svg = ""; const br = [];
    items.forEach(z => {
      const woerter = z.split(/\s+/).map(w => w.replace(/[.,!?;:]+/g, "")).filter(Boolean).map(w => wsSchreib(w, sch)), kette = woerter.join("");
      const zeichen = [...kette], breiten = zeichen.map(ch => txtBreite(ch, o) + sp);
      // in Reihen aufteilen (lange Schlangen brechen an Wortgrenzen um)
      const kopf = d.form === "zeile" ? 0 : H * 1.3, schwanz = d.form === "zeile" ? 0 : H * .9, frei = c.w - kopf - schwanz - 4;
      // gleichmäßig auf so wenige Reihen wie nötig verteilen (keine kurze Restreihe)
      const wb = w => [...w].reduce((a, ch) => a + txtBreite(ch, o) + sp, 0), summe = woerter.reduce((a, w) => a + wb(w), 0);
      let nR = Math.max(1, Math.ceil(summe / frei)), reihen;
      for (;; nR++) { reihen = []; let akt = [], bAkt = 0; const ziel = summe / nR;
        woerter.forEach(w => { const bw = wb(w); if (akt.length && (bAkt + bw > frei || (reihen.length < nR - 1 && bAkt + bw / 2 > ziel))) { reihen.push(akt); akt = []; bAkt = 0; } akt.push(w); bAkt += bw; });
        if (akt.length) reihen.push(akt); if (reihen.length <= nR || nR > 12) break; }
      let akt = [];
      reihen.forEach((ws, ri) => {
        const bw = ws.join("").split("").reduce((a, ch) => a + txtBreite(ch, o) + sp, 0), x0 = schwanz + 2, x1 = x0 + bw + 2, my = y + H / 2;
        if (d.form !== "zeile") {
          // Körper: Band mit sanften Wellen, links Schwanzspitze, rechts Kopf mit Auge (nur in der letzten Reihe)
          const a = H * .5, w0 = ri === 0 ? 0 : x0 - 2, w1 = ri === reihen.length - 1 ? x1 + kopf : x1 + 2, n = Math.max(2, Math.round((w1 - w0) / 28));
          let ob = `M${r2(w0)} ${r2(my)}`, un = "";
          for (let k = 1; k <= n; k++) { const xa = w0 + (w1 - w0) * (k - .5) / n, xb = w0 + (w1 - w0) * k / n, dy = (k % 2 ? -1 : 1) * a * .25; ob += ` Q${r2(xa)} ${r2(my - a + dy)} ${r2(xb)} ${r2(my - a * (k === n ? .55 : 1))}`; }
          for (let k = n; k >= 1; k--) { const xa = w0 + (w1 - w0) * (k - .5) / n, xb = w0 + (w1 - w0) * (k - 1) / n, dy = (k % 2 ? -1 : 1) * a * .25; un += ` Q${r2(xa)} ${r2(my + a + dy)} ${r2(xb)} ${r2(k === 1 && ri === 0 ? my : my + a)}`; }
          const ende = ri === reihen.length - 1 ? ` Q${r2(w1 + a * .9)} ${r2(my)} ${r2(w1)} ${r2(my + a * .55)}` : ` L${r2(w1)} ${r2(my + a)}`;
          svg += `<path d="${ob}${ende}${un} Z" fill="#e8f3c8" stroke="#6f9a3a" stroke-width=".35"/>`;
          if (ri === reihen.length - 1) svg += S.kreis(w1 - a * .35, my - a * .25, a * .14, { fill: "#2b2b2b", farbe: "none" });
        } else svg += S.rect(x0 - 2, y, bw + 4, H, { d: .35, rx: 1.5, fill: "none" });
        let xx = x0, gesamt = 0;
        ws.forEach((w, wi) => { [...w].forEach(ch => { svg += txt(xx, my + size * PT * .36, ch, o); xx += txtBreite(ch, o) + sp; });
          if (c.loes && wi < ws.length - 1) svg += `<line x1="${r2(xx - sp / 2)}" x2="${r2(xx - sp / 2)}" y1="${r2(my - H * .42)}" y2="${r2(my + H * .42)}" stroke="${L}" stroke-width=".45"/>`;
          gesamt++; });
        y += H + 2.5;
      });
      if (d.modus === "schreiben") {
        const gr = AB.lineaturGroesse(art, c.fam, c.size), n = +d.zeilen || Math.max(1, Math.ceil(txtBreite(z, { fam: c.fam, size: gr }) * 1.1 / c.w)), Lt = AB.lineatur(art, c.w, n);
        svg += `<g transform="translate(0 ${r2(y)})">${Lt.svg}${c.loes ? AB.loesAufLinien(z, Lt, art, c) : ""}</g>`; y += Lt.h + 2;
      }
      y += 3; br.push(y - 5);
    });
    return { h: Math.max(8, y - 5), svg, br };
  },
});

/* =====================================================================
   Geheimschrift: Sätze verschlüsseln – Selbstlaute vertauscht, Buchstaben verschoben, Zahlen-Abc, rückwärts
   ===================================================================== */
const ABC = "abcdefghijklmnopqrstuvwxyz".split("");
const VOK = { a: "u", e: "a", i: "e", o: "i", u: "o", ä: "ü", ö: "ä", ü: "ö" };
const GS_ANW = { vokale: "Bei dieser Geheimschrift wurden alle Selbstlaute vertauscht. Kannst du den Satz lesen? Schreibe ihn richtig auf.",
  schieben: "Jeder Buchstabe ist um einen Platz im Abc weitergerückt. Wie heißt der Satz? Schreibe ihn richtig auf.",
  zahlen: "Hier sind alle Buchstaben durch Zahlen ausgetauscht. Setze die Buchstaben in die Kästchen ein.",
  rueckwaerts: "Hier ist alles rückwärts geschrieben. Schreibe den Satz richtig auf.", spiegel: "Diese Schrift ist gespiegelt. Schreibe den Satz richtig auf." };
const gross = (ch, wie) => wie === wie.toUpperCase() && wie !== wie.toLowerCase() ? ch.toUpperCase() : ch;
function gsCode(t, art, n) {
  if (art === "vokale") return [...t].map(ch => { const k = VOK[ch.toLowerCase()]; return k ? gross(k, ch) : ch; }).join("");
  if (art === "schieben") return [...t].map(ch => { const i = ABC.indexOf(ch.toLowerCase()); return i < 0 ? ch : gross(ABC[(i + n + 26) % 26], ch); }).join("");
  if (art === "rueckwaerts" || art === "spiegel") return [...t].reverse().join("");
  return t;
}
baustein("geheimschrift", {
  name: "Geheimschrift", kat: "deutsch",
  such: "geheimschrift geheimsprache code verschlüsselt zahlen abc rückwärts spiegelschrift spiegel selbstlaute vertauscht rätsel escape",
  ic: "M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3M12 14.5v2",
  neu: () => ({ anw: GS_ANW.vokale, art: "vokale", text: "Wer das lesen kann, ist schon ganz schön schlau!", schritt: 1, schluessel: true, zeilen: 0, lin: "" }),
  anw: GS_ANW.vokale,
  f: [{ t: "lang", k: "text", l: "Sätze im Klartext (je Zeile einer)", zeilen: 4 },
    { t: "wahl", k: "art", l: "Geheimschrift", o: [["vokale", "Selbstlaute vertauscht"], ["schieben", "Buchstaben verschoben"], ["zahlen", "Zahlen-Abc"], ["rueckwaerts", "Rückwärts"], ["spiegel", "Spiegelschrift"]] },
    { t: "zahl", k: "schritt", l: "Verschieben um", min: 1, max: 5, wenn: d => d.art === "schieben" },
    { t: "an", k: "schluessel", l: "Schlüssel zeigen", wenn: d => ["vokale", "schieben", "zahlen"].includes(d.art) },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen je Satz (0 = passend)", min: 0, max: 6, wenn: d => d.art !== "zahlen" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.art !== "zahlen" }],
  gen(d) { if (!d.anw || Object.values(GS_ANW).includes(d.anw)) d.anw = GS_ANW[d.art || "vokale"]; },
  render(d, c) {
    const art = d.art || "vokale", n = +d.schritt || 1, o = { fam: c.fam, size: c.size }, items = zeilenVon(d.text), la = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin;
    let y = 0, svg = ""; const br = [];
    if (d.schluessel !== false && ["vokale", "schieben", "zahlen"].includes(art)) {
      const paare = art === "vokale" ? Object.entries(VOK).map(([a, b]) => [b.toUpperCase(), a.toUpperCase()]) : art === "schieben" ? ABC.slice(0, 4).map(a => [ABC[(ABC.indexOf(a) + n) % 26], a]) : ABC.slice(0, 4).map((a, i) => [String(i + 1), a]);
      const t = paare.map(([g, k]) => `${g} → ${k}`).join("  ·  ") + (art !== "vokale" ? "  ·  …" : "");
      svg += S.rect(0, 0, c.w, c.size * PT * 2, { d: .3, rx: 1.5, fill: "#f6f7f9" }) + txt(3, c.size * PT * 1.35, t, { ...o, size: Math.min(c.size * .9, (c.w - 6) / txtBreite(t, { ...o, size: 1 })) }); y = c.size * PT * 2 + 3;
    }
    /* lauter Einzelwörter (Rückwärts, Spiegel, Selbstlaute …): als Raster mit kurzer Schreiblinie daneben */
    if (art !== "zahlen" && items.length > 2 && items.every(t => !/\s/.test(t))) {
      const sp = 3, gap = 5, cw = (c.w - gap * (sp - 1)) / sp, codes = items.map(t => gsCode(t, art, n)), ww = Math.max(...codes.map(t => txtBreite(t, o))) + 3;
      const Lt = AB.lineatur(la, Math.max(10, cw - ww), 1), zh = Math.max(Lt.h, c.size * PT * 1.6) + 3;
      items.forEach((t, i) => {
        const x = (i % sp) * (cw + gap), yy = y + Math.floor(i / sp) * zh, bl = yy + (Lt.grund?.[0] ?? Lt.h * .7);
        if (art === "spiegel") { const tw = txtBreite(codes[i], o); svg += `<g transform="translate(${r2(x + tw)} 0) scale(-1 1)">${txt(0, bl, codes[i], o)}</g>`; }
        else svg += AB.txPause(() => txt(x, bl, codes[i], o));
        svg += `<g transform="translate(${r2(x + ww)} ${r2(yy)})">${Lt.svg}${c.loes ? AB.loesAufLinien(t, Lt, la, { ...c, w: cw - ww }) : ""}</g>`;
        if (i % sp === sp - 1 || i === items.length - 1) br.push(yy + zh - 3);
      });
      y += Math.ceil(items.length / sp) * zh + 1;
      return { h: Math.max(8, y - 4), svg, br };
    }
    items.forEach(t => {
      if (art === "zahlen") {
        // je Buchstabe ein Kästchen mit Zahl darüber; Wörter durch Abstand getrennt, umbrechen an Wortgrenzen
        const bw = c.size * PT * 1.25, bh = c.size * PT * 1.5, nh = c.size * PT * .9; let xx = 0;
        for (const w of t.split(/\s+/).filter(Boolean)) {
          const bs = [...w]; if (xx + bs.length * (bw + .8) > c.w && xx > 0) { xx = 0; y += nh + bh + 4; }
          bs.forEach(ch => { const i = ABC.indexOf(ch.toLowerCase()), zz = i < 0 ? ch : String(i + 1);
            svg += txt(xx + bw / 2, y + nh * .8, zz, { ...o, size: c.size * .75, anchor: "mitte" }) + (i < 0 ? txt(xx + bw / 2, y + nh + bh * .72, ch, { ...o, anchor: "mitte" }) : S.rect(xx, y + nh, bw, bh, { d: .3, rx: .5 }));
            if (c.loes && i >= 0) svg += txt(xx + bw / 2, y + nh + bh * .72, ch, { ...o, anchor: "mitte", farbe: L }); xx += bw + .8; });
          xx += bw * .8;
        }
        y += nh + bh + 6; br.push(y - 6); return;
      }
      const code = gsCode(t, art, n);
      if (art === "spiegel") { const tw = txtBreite(code, o); svg += `<g transform="translate(${r2(tw)} 0) scale(-1 1)">${txt(0, y + c.size * PT * 1.1, code, o)}</g>`; y += c.size * PT * 1.6; }
      else { const s = satz(parse(code), { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += AB.txPause(() => s.svg); y += s.h + 1; }
      const gr = AB.lineaturGroesse(la, c.fam, c.size), z = +d.zeilen || Math.max(1, Math.ceil(txtBreite(t, { fam: c.fam, size: gr }) * 1.08 / c.w)), Lt = AB.lineatur(la, c.w, z);
      svg += `<g transform="translate(0 ${r2(y)})">${Lt.svg}${c.loes ? AB.loesAufLinien(t, Lt, la, c) : ""}</g>`; y += Lt.h + 4; br.push(y - 4);
    });
    return { h: Math.max(8, y - 4), svg, br };
  },
});

/* =====================================================================
   Kästchenwörter (Wortumrisse): je Buchstabe ein Kästchen in seiner Form (Ober-, Mittel-, Unterlänge)
   ===================================================================== */
const OBEN = new Set("bdfhklt".split("")), UNTEN = new Set("gjpqy".split(""));
baustein("umrisse", {
  name: "Kästchenwörter", kat: "deutsch",
  such: "kästchenwörter wortumrisse wortbild umriss kästchen oberlänge unterlänge rechtschreibung merkwörter einsetzen",
  ic: "M3 10h3v8H3zM7 13h3v5H7zM11 7h3v11h-3zM15 13h3v8h-3z",
  neu: () => ({ anw: "Welches Wort passt? Trage die Wörter in die Kästchen ein.", text: "Quark, Qualle, Quatsch, bequem, quaken, Quelle", speicher: true, mischen: true, reihe: [] }),
  anw: "Welches Wort passt? Trage die Wörter in die Kästchen ein.",
  f: [{ t: "lang", k: "text", l: "Wörter (mit Komma)", zeilen: 3, gen: true }, { t: "an", k: "speicher", l: "Wortspeicher" }, { t: "an", k: "mischen", l: "Umrisse mischen", gen: true }, { t: "wuerfel", l: "Neu mischen" }],
  gen(d) { const n = String(d.text || "").split(/[,\n]+/).filter(x => x.trim()).length; d.reihe = d.mischen === false ? [...Array(n).keys()] : mischen([...Array(n).keys()]); d.sreihe = mischen([...Array(n).keys()]); },
  render(d, c) {
    const ws = String(d.text || "").split(/[,\n]+/).map(w => w.trim()).filter(Boolean);
    if (!d.reihe || d.reihe.length !== ws.length || !d.sreihe || d.sreihe.length !== ws.length) this.gen(d);
    const o = { fam: c.fam, size: c.size }, bw = c.size * PT * .95, xh = c.size * PT * .9, lang = c.size * PT * .55, gap = .7;
    let y = 0, svg = "";
    if (d.speicher !== false) { const t = d.sreihe.map(i => ws[i]).join("    "); const s = satz([{ t }], { w: c.w - 6, size: c.size, fam: c.fam, x0: 3, y0: 2.5 }); svg += S.rect(0, 0, c.w, s.h + 5, { d: .35, rx: 2, strich: "1.6 1.1" }) + s.svg; y = s.h + 9; }
    const breite = w => [...w].length * (bw + gap) + 6, rh = xh + 2 * lang + 5; let xx = 0;
    d.reihe.map(i => ws[i]).filter(Boolean).forEach(w => {
      if (xx + breite(w) > c.w && xx > 0) { xx = 0; y += rh; }
      [...w].forEach(ch => { const gr = ch !== ch.toLowerCase() || OBEN.has(ch) || "äöüß".includes(ch), un = UNTEN.has(ch);
        const top = y + lang - (gr ? lang : 0), h = xh + (gr ? lang : 0) + (un ? lang : 0);
        svg += S.rect(xx, top, bw, h, { d: .35, rx: .3 }); if (c.loes) svg += txt(xx + bw / 2, y + lang + xh * .82, ch, { ...o, size: c.size * .85, anchor: "mitte", farbe: L }); xx += bw + gap; });
      xx += 6;
    });
    return { h: y + rh, svg, br: [] };
  },
});

/* =====================================================================
   Silbenrätsel: Silben in Kästchen – Wörter zusammensetzen (frei oder zu Hinweisen)
   Je Zeile ein Wort (Silben mit | festlegen, sonst automatisch), optional „Hinweis = Wort“
   ===================================================================== */
const sbTeile = w => w.includes("|") ? w.split("|").map(s => s.trim()).filter(Boolean) : (AB.silben ? AB.silben(w) : [w]);
baustein("silbenraetsel", {
  name: "Silbenrätsel", kat: "deutsch",
  such: "silbenrätsel silben zusammensetzen wörter bilden silbenkasten rätsel hinweise verwandte",
  ic: "M3 6h6v4H3zM11 6h4v4h-4zM17 6h4v4h-4zM5 14h8v4H5zM15 14h4v4h-4z",
  neu: () => ({ anw: "Setze die Silben zu Wörtern zusammen. Schreibe die Wörter auf.", text: "Ba|na|ne\nBut|ter\nTo|ma|te\nMilch\nSa|lat", hinweise: false, farbig: false, reihe: [], zeilen: 0, lin: "" }),
  anw: "Setze die Silben zu Wörtern zusammen. Schreibe die Wörter auf.",
  f: [{ t: "lang", k: "text", l: "Wörter (je Zeile eins; Silben mit |; mit Hinweis: „Hinweis = Wort“)", zeilen: 7, gen: true },
    { t: "an", k: "hinweise", l: "Hinweise zeigen (Zeilen „Hinweis = Wort“)" }, { t: "an", k: "farbig", l: "Silbenkästchen farbig" },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen (0 = passend)", min: 0, max: 10, wenn: d => !d.hinweise }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => !d.hinweise }, { t: "wuerfel", l: "Silben neu mischen" }],
  gen(d) { const n = sbItems(d).flatMap(x => x.s).length; d.reihe = mischen([...Array(n).keys()]); },
  render(d, c) {
    const it = sbItems(d), sil = it.flatMap(x => x.s); if (!d.reihe || d.reihe.length !== sil.length) this.gen(d);
    const o = { fam: c.fam, size: c.size }, bh = c.size * PT * 1.7, FB = ["#fde2e4", "#e2f0fb", "#e6f5d9", "#fff1cc", "#efe3fb", "#ffe4cf"];
    const bw = Math.max(...sil.map(s => txtBreite(s, o))) + 6, R = raster(sil.length, c.w, bw, 4);
    let svg = "", y = 0;
    d.reihe.forEach((k, i) => { const p = R.pos(i), yy = p.z * (bh + 3); svg += S.rect(p.x, yy, R.zw, bh, { d: .35, rx: 1, fill: d.farbig ? FB[k % FB.length] : "#fff" }) + txt(p.x + R.zw / 2, yy + bh * .68, sil[k], { ...o, anchor: "mitte" }); });
    y = R.zeilen * (bh + 3) + 3;
    const la = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin, br = [y];
    if (d.hinweise) {
      const hw = Math.max(...it.map(x => txtBreite(x.h, o))) + 4, lw = Math.min(70, c.w - hw - 2), lh = c.size * PT * 2;
      it.forEach(x => { y += lh; svg += txt(0, y - lh * .3, x.h, o) + S.linie(hw, y - lh * .22, hw + lw, y - lh * .22, { d: .3 }); if (c.loes) svg += txt(hw + 1.5, y - lh * .32, x.w, { ...o, farbe: L }); br.push(y); });
    } else {
      const gr = AB.lineaturGroesse(la, c.fam, c.size), loes = it.map(x => x.w).join(", "), z = +d.zeilen || Math.max(1, Math.ceil(txtBreite(loes, { fam: c.fam, size: gr }) * 1.15 / c.w)), Lt = AB.lineatur(la, c.w, z);
      svg += `<g transform="translate(0 ${r2(y)})">${Lt.svg}${c.loes ? AB.loesAufLinien(loes, Lt, la, c) : ""}</g>`; y += Lt.h; br.push(y);
    }
    return { h: y, svg, br };
  },
});
function sbItems(d) { return zeilenVon(d.text).map(z => { const i = z.indexOf(" = "), h = i < 0 ? "" : z.slice(0, i).trim(), w0 = (i < 0 ? z : z.slice(i + 3)).trim(); return { h, s: sbTeile(w0), w: w0.replace(/\|/g, "") }; }); }

/* =====================================================================
   Wortbausteine: Bausteinkasten (Vorsilben, Wortstämme, Endungen → Wörter bilden) und Wörter umbilden (Vorgabe → neues Wort)
   ===================================================================== */
const WB_ANW = { kasten: "Baue mit diesen Wortbausteinen möglichst viele sinnvolle Wörter. Schreibe sie auf.", umbilden: "Bilde neue Wörter. Schreibe sie auf." };
baustein("wortbausteine", {
  name: "Wortbausteine", kat: "deutsch",
  such: "wortbausteine vorsilben nachsilben endungen wortstamm wortbildung ung heit keit nis ig lich isch bar sam haft adjektive bilden nomen bilden verben vorangestellt nachgestellt zusammengesetzt",
  ic: "M3 9h5v6H3zM9.5 9h5v6h-5zM16 9h5v6h-5z",
  neu: () => ({ anw: WB_ANW.kasten, modus: "kasten", vorne: "ab, an, auf, aus, ein, weg", stamm: "bauen, fahren, geben, nehmen", hinten: "", loesung: "abbauen, anbauen, aufbauen, ausbauen, einbauen, abfahren, anfahren, auffahren, ausfahren, einfahren, wegfahren, abgeben, angeben, aufgeben, ausgeben, eingeben, weggeben, abnehmen, annehmen, aufnehmen, ausnehmen, einnehmen, wegnehmen", zeilen: 0, lin: "",
    paare: "der Mut = mutig\ndas Glück = glücklich\nder Tag = täglich", sp: 2 }),
  anw: WB_ANW.kasten,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["kasten", "Bausteinkasten"], ["umbilden", "Wörter umbilden"]] },
    { t: "text", k: "vorne", l: "Vorangestellte Bausteine (mit Komma)", wenn: d => d.modus !== "umbilden" },
    { t: "text", k: "stamm", l: "Wortstämme oder Wörter (mit Komma)", wenn: d => d.modus !== "umbilden" },
    { t: "text", k: "hinten", l: "Nachgestellte Bausteine (mit Komma)", wenn: d => d.modus !== "umbilden" },
    { t: "lang", k: "loesung", l: "Lösung: gebildete Wörter (mit Komma)", zeilen: 3, wenn: d => d.modus !== "umbilden" },
    { t: "zahl", k: "zeilen", l: "Schreibzeilen (0 = passend)", min: 0, max: 12, wenn: d => d.modus !== "umbilden" }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus !== "umbilden" },
    { t: "lang", k: "paare", l: "Je Zeile „Vorgabe = Lösung“", zeilen: 7, wenn: d => d.modus === "umbilden" },
    { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 4, wenn: d => d.modus === "umbilden" }],
  gen(d) { if (!d.anw || Object.values(WB_ANW).includes(d.anw)) d.anw = WB_ANW[d.modus || "kasten"]; },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, bh = c.size * PT * 1.6;
    if (d.modus === "umbilden") {
      const ps = zeilenVon(d.paare).map(z => { const i = z.indexOf("="); return i < 0 ? [z, ""] : [z.slice(0, i).trim(), z.slice(i + 1).trim()]; });
      const sp = Math.max(1, +d.sp || 2), cw = (c.w - (sp - 1) * 6) / sp, vw = Math.max(...ps.map(p => txtBreite(p[0], o))) + 2, lh = c.size * PT * 2.2;
      let svg = ""; const zeilen = Math.ceil(ps.length / sp);
      ps.forEach((p, i) => { const x = (i % sp) * (cw + 6), yy = Math.floor(i / sp) * lh, bl = yy + lh * .62;
        svg += txt(x, bl, p[0], o) + txt(x + vw + .5, bl, "→", o) + S.linie(x + vw + 6, bl + 1, x + cw, bl + 1, { d: .3 });
        if (c.loes && p[1]) svg += txt(x + vw + 7, bl - .2, p[1], { ...o, farbe: L }); });
      return { h: zeilen * lh, svg, br: Array.from({ length: zeilen }, (_, i) => (i + 1) * lh) };
    }
    const gruppen = [["vorne", "#fde2e4"], ["stamm", "#e2f0fb"], ["hinten", "#e6f5d9"]].map(([k, f]) => [String(d[k] || "").split(",").map(x => x.trim()).filter(Boolean), f]).filter(g => g[0].length);
    let svg = "", y = 0, xx = 0;
    gruppen.forEach(([ws, f], gi) => { const gb = ws.reduce((a, w) => a + txtBreite(w, o) + 7, 0) - 2; if (gi) { xx += 5; if (xx + gb > c.w) { xx = 0; y += bh + 2.5; } } ws.forEach(w => { const bw = txtBreite(w, o) + 5; if (xx + bw > c.w) { xx = 0; y += bh + 2.5; } svg += S.rect(xx, y, bw, bh, { d: .35, rx: .8, fill: f }) + txt(xx + 2.5, y + bh * .7, w, o); xx += bw + 2; }); });
    y += bh + 4;
    const la = d.lin && AB.LINEATUR[d.lin] ? d.lin : c.lin, gr = AB.lineaturGroesse(la, c.fam, c.size), loes = String(d.loesung || "");
    const z = +d.zeilen || Math.max(2, Math.ceil(txtBreite(loes, { fam: c.fam, size: gr }) * 1.15 / c.w)), Lt = AB.lineatur(la, c.w, z);
    svg += `<g transform="translate(0 ${r2(y)})">${Lt.svg}${c.loes ? AB.loesAufLinien(loes, Lt, la, c) : ""}</g>`;
    return { h: y + Lt.h, svg, br: [y, ...Lt.grund.map((_, i) => y + (i + 1) * Lt.l.raster)] };
  },
});
})();
