/* Suche in den Zeitschriften: eine Liste statt Heft für Heft.
   Oben Hefte, deren Titel passt, darunter die passenden Beiträge nach Rubrik (Unterrichtsideen zuerst) mit festen Spalten:
   Titel · worum es geht · Zeitschrift · Klasse · Seiten · Material. Der gesuchte Begriff ist markiert; kommt er weder im Titel
   noch im Kurztext vor, steht dort das Thema, über das der Beitrag gefunden wurde. */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KURZ_ZEIGEN = 8;   // je Rubrik, solange es mehrere gibt
  const OHNE = "Ohne Klassenangabe";

  /* ---------- Vergleichen: Umlaute wie a/o/u, dazu die Grundform („Vögel“ = „Vogel“, „Rechtschreiben“ = „Rechtschreibung“) ---------- */
  const glatt = s => String(s ?? "").toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const teile = s => String(s ?? "").replace(/<[^>]+>/g, " ").normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  function stamm(wort) {
    const t = glatt(wort), ab = (re, rest) => { const k = t.replace(re, ""); return k !== t && k.length >= rest ? k : ""; };
    if (/[^aeiouäöü]chen$/.test(wort)) return t;   // Märchen, Mädchen
    return ab(/ung(en)?$/, 5) || (/[äöü]/.test(wort) ? ab(/(ern|er|en|e|n)$/, 3) : ab(/(en|e)$/, 4) || ab(/(?<=er)n$/, 4) || ab(/(?<=[aoiuy])s$/, 4)) || t;
  }
  /* Textfeld zum Durchsuchen: Wörter und ihre Grundformen, jedes zwischen Leerzeichen */
  const feld = (...s) => { const l = s.flatMap(teile); return { w: ` ${l.map(glatt).join(" ")} `, s: ` ${l.map(stamm).join(" ")} ` }; };
  const AUCH = { "1x1": "einmaleins", uhrzeit: "uhr", uhrzeiten: "uhr" };
  /* gesuchtes Wort → Schreibweisen [{ x, s }]; ae/oe/ue gelten auch als Umlaut */
  function begriff(wort) {
    const f = [wort, AUCH[wort], /[aou]e/.test(wort) && wort.replace(/ae/g, "ä").replace(/oe/g, "ö").replace(/ue/g, "ü")].filter(Boolean);
    return f.map(v => ({ x: glatt(v), s: stamm(v) }));
  }
  /* Eingabe → { w: Begriffe, kl: „Klasse 2“ im Text } */
  function zerlegen(q) {
    let kl = 0; const rest = String(q ?? "").replace(/(^|\s)(?:klasse|kl\.?)\s*([1-4])(?=\s|$)/i, (_, a, k) => { kl = +k; return a; });
    return { kl, w: teile(rest).map(begriff), zusammen: teile(rest).join("") };
  }
  /* 0 = ganzes Wort, 1 = Wortanfang, 2 = mittendrin oder am Ende, -1 = nicht da. Kurze Wörter zählen nicht mittendrin, „KI“ nicht in „Kinder“ */
  function stufe(b, f) {
    let best = -1; const gilt = n => { if (best < 0 || n < best) best = n; };
    for (const { x, s, lose } of b) {
      if (f.w.includes(` ${x} `) || s.length > 2 && f.s.includes(` ${s} `)) return 0;
      if ((x.length > 2 || lose) && !/^\d+$/.test(x) && f.w.includes(" " + x) || s.length > 4 && f.s.includes(" " + s)) gilt(1);
      else if (x.length > 3 && f.w.includes(x) || s.length > 3 && f.s.includes(s + " ")) gilt(2);
    }
    return best;
  }
  /* „ab 3“ gilt bis Klasse 4 */
  const klassen = a => { const m = String(a.klassen || "").match(/(ab\s+)?(\d+)(?:\s*[–-]\s*(\d+))?/); return m ? [+m[2], m[1] ? 99 : +(m[3] || m[2])] : null; };

  /* → { w, hefte: [Heft], beitraege: [{ a, h, rang }], ohne: [dasselbe, ohne Klassenangabe] }, das Beste zuerst: Begriff im Titel, dann über ein Thema, dann im Kurztext */
  function suchen(D, { q, kl }, themaName, neueste) {
    const z = zerlegen(q); kl ||= z.kl;
    const passt = a => { const k = klassen(a); return !kl || k && kl >= k[0] && kl <= k[1]; };
    const RANG = [[0, 1, 3], [2, 2, 4], [5, 6, 7]];
    function rang(a, w) {
      const F = a._f ??= [feld(a.titel, a.ut), feld(...(a.themen || []).map(themaName)), feld(a.text, a.material), feld(a.autor)];
      let r = 0;
      for (const b of w) {
        let n = 99; RANG.forEach((p, i) => { const s = stufe(b, F[i]); if (s >= 0) n = Math.min(n, p[s]); });
        if (n === 99 && stufe(b, F[3]) === 0) n = 8;   // Namen nur ganz: „Wasser“ meint nicht Frau Wassermann
        if (n === 99) return -1;
        r = Math.max(r, n);
      }
      return r;
    }
    /* Heft: Begriff im Titel oder Zeitschrift mit Nummer, Jahr oder Titelwort („Grundschulmagazin 3 2026“, „gm 88“) */
    function heftPasst(h, w) {
      const t = h._t ??= feld(h.titel), e = h._e ??= feld(h.titel, h.nr, h.heftnr, h.jahr, ZSStart.nr(h)), r = h._r ??= feld(h.reihenname, h.reihe);
      const da = (b, f) => stufe(b, f) >= 0;
      return w.every(b => da(b, t)) || w.length > 1 && w.some(b => da(b, r)) && w.some(b => da(b, e)) && w.every(b => da(b, e) || da(b, r));
    }
    function lauf(w) {
      const b = [], ohne = [], sort = l => l.sort((x, y) => x.rang - y.rang || neueste(x.h, y.h) || x.a.seite - y.a.seite);
      D.forEach(h => h.artikel.forEach(a => {
        const ok = passt(a); if (!ok && (!w.length || klassen(a))) return;
        const r = rang(a, w); if (r >= 0) (ok ? b : ohne).push({ a, h, rang: r });
      }));
      const hefte = w.length ? D.filter(h => heftPasst(h, w) && (!kl || h.artikel.some(passt))).sort(neueste) : [];
      return { w, hefte, beitraege: sort(b), ohne: sort(ohne) };
    }
    const leer = t => !t.hefte.length && !t.beitraege.length && !t.ohne.length;
    let t = lauf(z.w);
    if (leer(t) && z.w.length > 1) t = lauf([begriff(z.zusammen)]);   // „ein mal eins“
    if (leer(t) && z.w.some(b => b[0].x.length < 3)) t = lauf(z.w.map(b => b.map(v => ({ ...v, lose: true }))));   // noch beim Tippen
    return t;
  }

  /* Begriffe markieren, nur im Text, nie in HTML-Auszeichnungen */
  const VOKAL = { a: "(?:ae|ä|a)", o: "(?:oe|ö|o)", u: "(?:ue|ü|u)", ss: "(?:ss|ß)" }, muster = x => x.replace(/ss|[aou]/g, m => VOKAL[m]);
  const ANFANG = "(?<![\\p{L}\\p{N}])", ENDE = "(?![\\p{L}\\p{N}])";
  function marke(html, w) {
    if (!w.length) return html;
    const l = w.flat().flatMap(({ x, s, lose }) => [
      s !== x || s.length > 3 ? (s.length < 4 ? ANFANG : "") + muster(s) + "(?:ungen|ung|ern|er|en|e|n|s)?" + ENDE : "",
      (x.length < 4 ? ANFANG : "") + muster(x) + (x.length < 3 && !lose || /^\d+$/.test(x) ? ENDE : ""),
      s !== x && s.length > 4 ? ANFANG + muster(s) : ""]).filter(Boolean);
    const re = new RegExp(`(${l.join("|")})`, "giu");
    return html.split(/(<[^>]*>|&\w+;)/).map((t, i) => i % 2 ? t : t.replace(re, "<mark>$1</mark>")).join("");
  }

  function zeile({ a, h }, w, themaName) {
    const Z = window.ZSStart, titel = marke(esc(a.titel), w);
    let text = glatt(a.text) === glatt(a.titel) ? "" : marke(a.text || "", w);
    if (w.length && !titel.includes("<mark>") && !text.includes("<mark>")) {
      const t = [a.ut, ...(a.themen || []).map(themaName), ...String(a.material || "").split(/[;,] |: /)].find(t => t && w.some(b => stufe(b, feld(t)) >= 0)) || a.autor && w.some(b => !stufe(b, feld(a.autor))) && a.autor;
      if (t) text = `<b>${marke(esc(t), w)}</b> ${text}`;
    }
    const n = Z.nr(h), kl = a.klassen ? `Kl. ${esc(a.klassen.replace(/\s*[–-]\s*/, "–"))}` : "";
    return `<div class="zs-tr" data-zs="${h.id}|${a.seite}"><a class="zfu-c" href="#/zeitschriften/${h.id}" tabindex="-1" aria-hidden="true">${Z.cover(h)}</a>
      <a class="zfu-t" href="#" data-zs="${h.id}|${a.seite}" lang="de">${titel}</a><p>${text}</p>
      <a class="zfu-h" href="#/zeitschriften/${h.id}">${esc(h.reihenname)}<small>${n ? n + ", " : ""}${esc(h.jahr)}</small></a>
      <span class="zfu-k">${kl}</span><span class="zfu-s">${Z.seiten(a)}</span><span class="zfu-m">${h.mat?.[a.seite] ? HeftMaterial.knopfHtml(h.id, a.seite, h.mat[a.seite]) : ""}</span></div>`;
  }

  /* offen: Rubriken, die ganz gezeigt werden */
  function html({ w, hefte, beitraege, ohne }, { offen }, themaName) {
    const Z = window.ZSStart, gruppen = Z.ARTEN.map(([art, name]) => [name || art, beitraege.filter(b => b.a.art === art)]).filter(g => g[1].length);
    const zeigen = offen.has(OHNE) || !beitraege.length;   // Beiträge ohne Klassenangabe: nur bei gewählter Klasse und Suche
    const kopf = (name, n, knopf = "") => `<header class="zr-kopf"><h2>${esc(name)}</h2><span>${n}</span></header>${knopf}`;
    return `${hefte.length ? `<section class="zfu">${kopf("Hefte", hefte.length)}<div class="zfu-hefte">${hefte.map(h => `<a href="#/zeitschriften/${h.id}">${Z.cover(h)}<span><b lang="de">${marke(esc(h.titel), w)}</b><small>${esc(h.reihenname)} <span>${Z.nr(h) ? Z.nr(h) + ", " : ""}${esc(h.jahr)}</span></small></span></a>`).join("")}</div></section>` : ""}
      ${gruppen.map(([name, l]) => {
        const kurz = gruppen.length > 1 && l.length > KURZ_ZEIGEN + 2 && !offen.has(name);
        return `<section class="zfu">${kopf(name, l.length, kurz ? `<button class="zr-alle" data-rubrik="${esc(name)}" aria-label="Alle ansehen: ${esc(name)}">Alle ansehen</button>` : "")}<div class="zfu-l">${(kurz ? l.slice(0, KURZ_ZEIGEN) : l).map(b => zeile(b, w, themaName)).join("")}</div></section>`;
      }).join("")}${ohne.length ? `<section class="zfu">${kopf(OHNE, ohne.length, zeigen ? "" : `<button class="zr-alle" data-rubrik="${OHNE}" aria-label="Beiträge ohne Klassenangabe ansehen">Ansehen</button>`)}${zeigen ? `<div class="zfu-l">${ohne.map(b => zeile(b, w, themaName)).join("")}</div>` : ""}</section>` : ""}`;
  }
  window.ZSSuche = { suchen, html, zerlegen };
})();
