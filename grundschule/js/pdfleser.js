/* Eingebauter PDF-Leser für „S.“-Links.
   Öffnet die PDF als Fenster über dem Portal (Handy: Vollbild) direkt auf der Seite und markiert
   dezent die Stelle, zu der der angeklickte Link gehört – bis man in die PDF klickt.
   pdf.js wird erst beim ersten Öffnen geladen. */
(() => {
  "use strict";
  const LIB = new URL("../gemeinsam/lib/pdfjs/", document.baseURI).href;
  let pdfjsP = null;
  const pdfjs = () => pdfjsP ||= import(LIB + "pdf.min.mjs").then(m => { m.GlobalWorkerOptions.workerSrc = LIB + "pdf.worker.min.mjs"; return m; });
  const cssLaden = () => { if (document.getElementById("plCss")) return; const l = document.createElement("link"); l.id = "plCss"; l.rel = "stylesheet"; l.href = "css/pdfleser.css"; document.head.appendChild(l); };
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dokCache = new Map();   // URL → Promise<PDFDocumentProxy> (Blobs nicht)

  /* ---------- Stelle finden ---------- */
  const STOPP = new Set(("aber alle allem allen aller alles also amit andere anderen anders auch auf aus bei beim bereits besonders bevor bis bist bitte damit dann darf darauf daraus darin darum das dass dein deine dem den denen denn der deren des dessen dich die dies diese diesem diesen dieser dieses doch dort durch eine einem einen einer eines einige einmal etwa etwas euch euer fast für gegen genau gibt habe haben hat hatte hier hinter ihm ihn ihnen ihr ihre ihrem ihren ihrer immer indem ins ist jede jedem jeden jeder jedes jetzt kann kein keine können könnte machen macht man manche mehr mein meist mit muss müssen nach neben nicht nichts noch nun nur ob oder ohne schon sehr sein seine sich sie sind so soll sollen sollte sondern sowie über um und uns unser unter viel viele vom von vor war waren warum was weil weiter welche welcher wenn wer werden wie wieder will wir wird wo wurde wurden zum zur zwischen zwei drei vier fünf sowohl jedoch ebenso häufig oft dabei dafür dazu daher sodass kinder kind schüler schülerinnen").split(" "));
  const stamm = w => w.length > 7 ? w.slice(0, 7) : w;
  const woerter = t => (String(t).toLowerCase().replace(/ß/g, "ss").match(/[a-zäöü]{4,}/g) || []).filter(w => !STOPP.has(w)).map(stamm);

  /* Zeilen in Lesereihenfolge aus dem Text der Seite (in PDF-Punkten, Ursprung oben links) */
  function zeilenAus(text, hoehe) {
    const zeilen = []; let z = null;
    for (const it of text.items) {
      if (!it.str || !it.transform) { if (it.hasEOL && z) z.eol = true; continue; }
      const [a, b, , d, e, f] = it.transform, gr = Math.hypot(a, b) || Math.abs(d) || 10;
      const x = e, y = hoehe - f, w = it.width || 0;
      const neu = !z || z.eol || Math.abs(y - z.y) > gr * 0.6 || x < z.x1 - gr * 2 || x > z.x1 + gr * 3;
      if (neu) { z = { x0: x, x1: x + w, y, oben: y - gr, unten: y + gr * 0.25, gr, text: "", st: [] }; zeilen.push(z); }
      z.st.push({ a: z.text.length, L: it.str.length || 1, x, w });
      z.text += it.str; z.x0 = Math.min(z.x0, x); z.x1 = Math.max(z.x1, x + w);
      z.oben = Math.min(z.oben, y - gr); z.unten = Math.max(z.unten, y + gr * 0.25); z.eol = !!it.hasEOL;
    }
    return zeilen.filter(z => z.text.trim());
  }

  /* Bewertet die Zeilen einer Seite gegen den Kontext; liefert den besten zusammenhängenden Abschnitt */
  function bewerte(zeilen, kontext) {
    const K = new Set(woerter(kontext)); if (K.size < 3) return null;
    // Silbentrennung am Zeilenende zusammenfügen: Wort gehört zur Zeile, in der es beginnt
    const wz = zeilen.map(() => []);
    for (let i = 0; i < zeilen.length; i++) {
      let t = zeilen[i].text;
      const naechste = zeilen[i + 1]?.text || "";
      if (/[a-zäöüß]-\s*$/i.test(t)) { const m = naechste.match(/^\s*([a-zäöüß]+)/i); if (m) t = t.replace(/-\s*$/, "") + m[1]; }
      if (i > 0 && /[a-zäöüß]-\s*$/i.test(zeilen[i - 1].text)) t = t.replace(/^\s*[a-zäöüß]+/i, "");
      wz[i] = woerter(t);
    }
    const haeuf = new Map(); wz.flat().forEach(w => haeuf.set(w, (haeuf.get(w) || 0) + 1));
    const wert = wz.map(ws => { if (!ws.length) return 0; let s = 0, h = 0; for (const w of ws) if (K.has(w)) { s += 1 / Math.sqrt(haeuf.get(w)); h++; } return (h ? s : (ws.length >= 2 ? -0.7 : -0.2)) - 0.3; });
    // bester zusammenhängender Abschnitt (Maximum-Teilsumme)
    let best = 0, bi = -1, bj = -1, s = 0, start = 0;
    for (let i = 0; i < wert.length; i++) { if (s <= 0) { s = 0; start = i; } s += wert[i]; if (s > best) { best = s; bi = start; bj = i; } }
    if (bi < 0) return null;
    const treffer = new Set(); for (let i = bi; i <= bj; i++) wz[i].forEach(w => K.has(w) && treffer.add(w));
    // zu wenig gemeinsame Wörter: lieber nichts markieren als etwas Falsches
    if (treffer.size < Math.max(5, Math.ceil(K.size * 0.1))) return null;
    return { von: bi, bis: bj, punkte: best, treffer: treffer.size };
  }

  /* Rechtecke für den Abschnitt: je Spalte/Block eines */
  function flaechen(zeilen, von, bis) {
    const out = [];
    for (let i = von; i <= bis; i++) {
      const z = zeilen[i], r = out[out.length - 1];
      const passt = r && z.oben < r.unten + z.gr * 1.6 && z.x0 < r.x1 + z.gr && z.x1 > r.x0 - z.gr;
      if (passt) { r.x0 = Math.min(r.x0, z.x0); r.x1 = Math.max(r.x1, z.x1); r.oben = Math.min(r.oben, z.oben); r.unten = Math.max(r.unten, z.unten); }
      else out.push({ x0: z.x0, x1: z.x1, oben: z.oben, unten: z.unten });
    }
    return out.filter(r => (r.x1 - r.x0) > 8);
  }

  /* ---------- Fenster ---------- */
  let offen = null;
  const ICON = {
    minus: '<svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg>',
    druck: '<svg viewBox="0 0 24 24"><path d="M7 9V3.5h10V9M7 17.5H4.5v-7a1.5 1.5 0 0 1 1.5-1.5h12a1.5 1.5 0 0 1 1.5 1.5v7H17"/><path d="M7 14h10v6.5H7z"/></svg>',
    extern: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-8.5 8.5M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg>',
    zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lupe: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>',
    hoch: '<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',
    runter: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    weg: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>',
    zettel: '<svg viewBox="0 0 24 24"><path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/></svg>',
    zitat: '<svg viewBox="0 0 24 24"><path d="M9.5 7.5C7 8.3 5.5 10.3 5.5 13v4h5v-5h-3c0-1.6.9-2.7 2.5-3.2zM18.5 7.5c-2.5.8-4 2.8-4 5.5v4h5v-5h-3c0-1.6.9-2.7 2.5-3.2z"/></svg>',
    haken: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  /* eigene Markierungen: Textmarker-Töne passend zu den Zetteln */
  const FARBEN = ["#ffe56b", "#ffaaa0", "#a9df8a", "#9fc9f5"], FARB_NAME = ["Gelb", "Rot", "Grün", "Blau"];
  const LS_MARK = "gsp.pdfMarken";
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const slug = k => String(k).replace(/[^a-z0-9]+/gi, "_").slice(-60);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const marken = sch => (lsGet(LS_MARK, {})[sch] || []);
  const markenSetzen = (sch, l) => { const a = lsGet(LS_MARK, {}); if (l.length) a[sch] = l; else delete a[sch]; lsSet(LS_MARK, a); };

  const st_sch = o => o.schluessel || o.url || "datei";
  /* aus der Zettel-Sammlung: PDF an der Zettel-Seite öffnen */
  function oeffneZettel(a) {
    const p = a.pdf || {};
    if (p.sch && window.pdfNachSchluessel?.(p.sch, a.s)) return;
    if (p.url) oeffne({ url: p.url, seite: a.s, titel: p.titel, schluessel: p.sch || p.url });
  }
  async function oeffne(o) {
    cssLaden();
    const hatEintrag = !!offen?.verlauf; schliessen(true);   // Leser-Wechsel: Verlaufseintrag weiterverwenden
    const quelle = o.datei || o.url, url = o.datei ? URL.createObjectURL(o.datei) : o.url;
    const seiten = (o.seiten?.length ? o.seiten : [o.seite || 1]).map(n => Math.max(1, +n || 1));
    const el = document.createElement("div"); el.className = "pdl-pop"; el.id = "pdfLeser";
    el.innerHTML = `<div class="pdl-box" role="dialog" aria-label="${esc(o.titel || "PDF")}">
      <div class="pdl-kopf"><b>${esc(o.titel || "")}</b><span class="pdl-s">${esc(o.angabe || "")}</span>
        <span class="pdl-nr"></span>
        <label class="pdl-such" hidden>${ICON.lupe}<input type="search" placeholder="In der PDF suchen" enterkeyhint="search" autocomplete="off"><span class="pdl-sz"></span>
          <button class="pdl-k" data-a="vor" data-tip="Vorheriger (Umschalt+Enter)">${ICON.hoch}</button><button class="pdl-k" data-a="nach" data-tip="Nächster (Enter)">${ICON.runter}</button></label>
        <button class="pdl-k" data-a="suche" data-tip="Suchen (f)">${ICON.lupe}</button>
        <button class="pdl-k" data-a="minus" data-tip="Verkleinern">${ICON.minus}</button><button class="pdl-k" data-a="plus" data-tip="Vergrößern">${ICON.plus}</button>
        <button class="pdl-k" data-a="druck" data-tip="Drucken">${ICON.druck}</button><button class="pdl-k" data-a="extern" data-tip="Im Browser öffnen">${ICON.extern}</button>
        <button class="pdl-k pdl-zu" data-a="zu" data-tip="Schließen (Esc)">${ICON.zu}</button></div>
      <div class="pdl-fl" tabindex="-1"><div class="pdl-laden"><i></i></div></div></div>`;
    el.dataset.sch = st_sch(o);
    document.body.appendChild(el); document.documentElement.classList.add("pdl-auf");
    const fl = el.querySelector(".pdl-fl");
    const sch = st_sch(o);
    const st = offen = { el, fl, url, sch, o, titel: o.titel || "", zitat: o.zitat, blob: !!o.datei, zoom: 1, seitenEl: [], doc: null, beobachter: null, markiert: false, texte: new Map(), treffer: [], ti: -1 };

    el.addEventListener("click", e => {
      if (e.target === el) return zurueck(st);
      const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
      if (a === "zu") zurueck(st);
      else if (a === "plus" || a === "minus") zoome(st, a === "plus" ? 1.2 : 1 / 1.2);
      else if (a === "extern") window.open((o.original || url) + "#page=" + (aktuelleSeite(st) || seiten[0]), "_blank", "noopener");
      else if (a === "druck") drucken(url);
      else if (a === "suche") sucheAuf(st);
      else if (a === "vor" || a === "nach") trefferWeiter(st, a === "nach" ? 1 : -1);
    });
    const inp = el.querySelector(".pdl-such input");
    inp.addEventListener("input", () => { clearTimeout(st.sT); st.sT = setTimeout(() => suche(st, inp.value), 180); });
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); if (st.sT) { clearTimeout(st.sT); st.sT = 0; suche(st, inp.value).then(() => trefferWeiter(st, 0)); } else trefferWeiter(st, e.shiftKey ? -1 : 1); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); sucheZu(st); }
    });
    markierLeiste(st);
    // Markierung bleibt, bis man in die PDF klickt
    fl.addEventListener("pointerdown", () => { if (!st.markiert) return; st.markiert = false; fl.querySelectorAll(".pdl-mark.auto").forEach(m => { m.classList.add("weg"); setTimeout(() => m.remove(), 450); }); });
    for (const art of ["wheel", "touchmove", "pointerdown"]) fl.addEventListener(art, () => { st.bewegt = true; }, { passive: true });   // wer schon blättert, wird nicht mehr zur Stelle geholt
    fl.addEventListener("wheel", e => { if (e.ctrlKey) { e.preventDefault(); zoome(st, e.deltaY < 0 ? 1.1 : 1 / 1.1, e); } }, { passive: false });
    zweiFinger(st);
    st.taste = e => {
      if (offen !== st) return;
      const tippt = e.target.matches?.("input, textarea") || e.target.isContentEditable || e.target.closest?.(".zt-ebene");
      if ((e.key === "f" && !tippt && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f")) { e.preventDefault(); e.stopImmediatePropagation(); sucheAuf(st); return; }
      if (tippt) return;
      if ((e.ctrlKey || e.metaKey) && !e.altKey && /^[zy]$/i.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); const vor = e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey); zurueckSetzen(st, vor ? "vor" : "zurueck", vor ? "zurueck" : "vor"); return; }
      if ((e.key === "Delete" || e.key === "Backspace") && st.wahl?.id) { e.preventDefault(); e.stopImmediatePropagation(); entfernen(st, st.wahl.id); wahlZu(st); return; }
      if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); if (window.HeftMaterial?.zu()) return; if (!el.querySelector(".pdl-wahl").hidden) return wahlZu(st); if (!el.querySelector(".pdl-such").hidden) return sucheZu(st); zurueck(st); }
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "PageDown" || e.key === "PageUp") { e.preventDefault(); e.stopImmediatePropagation(); springe(st, aktuelleSeite(st) + (/Right|Down/.test(e.key) ? 1 : -1) * (st.doppel ? 2 : 1)); }
      else if ((e.key === "+" || e.key === "-") && !e.ctrlKey) { e.preventDefault(); zoome(st, e.key === "+" ? 1.2 : 1 / 1.2); }
    };
    window.addEventListener("keydown", st.taste, true);
    fl.focus({ preventScroll: true });
    // Zurück-Geste / Zurück-Taste schließt den Leser statt die Seite zu verlassen
    if (!hatEintrag) try { history.pushState({ ...(history.state || {}), pdl: 1 }, ""); } catch { }
    st.verlauf = true;

    try {
      const lib = await pdfjs();
      let p = !o.datei && dokCache.get(quelle);
      if (!p) {
        const quelleArg = o.datei ? { data: new Uint8Array(await o.datei.arrayBuffer()) } : { url };
        p = lib.getDocument({ ...quelleArg, standardFontDataUrl: LIB + "standard_fonts/", isEvalSupported: false }).promise;
        if (!o.datei) { dokCache.set(quelle, p); p.catch(() => dokCache.delete(quelle)); }
      }
      st.doc = await p;
    } catch (err) {
      if (offen !== st) return;
      if (o.original) {   // durchgereichtes Online-PDF nicht erreichbar: Link aufs Original (ein Fenster von selbst würde der Browser blockieren)
        fl.innerHTML = `<div class="pdl-fehlt"><p>Das PDF lässt sich hier gerade nicht laden.</p><a class="knopf" target="_blank" rel="noopener" href="${esc(o.original)}${o.suchen ? "" : "#page=" + seiten[0]}">Im Browser öffnen</a></div>`; return;
      }
      // geht nicht (z. B. alter Browser): wie früher im Browser öffnen
      schliessen(); window.open(url + "#page=" + seiten[0], "_blank"); return;
    }
    if (offen !== st) return;
    await aufbauen(st, o.suchen && seiten[0] > st.doc.numPages ? 1 : Math.min(seiten[0], st.doc.numPages));
    // Begleitmaterial der Zeitschriften (js/heftmaterial.js): Knöpfe neben „Material zum Download“
    if (o.material) window.HeftMaterial?.anbringen(st, o.material, s => oeffne({ ...o, seiten: [s], kontext: "" }));
    // ältere Markierungen auf der rechten Doppelseite hingen an der linken Seite: umhängen
    const alle = marken(st.sch); let geaendert = false;
    for (const m of alle) if (m.r.length && m.r.every(q => q[0] >= 0.98) && m.s < st.doc.numPages) { const d = 1 + 16 / st.breite; m.r = m.r.map(([x, y, w, h]) => [+(x - d).toFixed(5), y, w, h]); m.s++; geaendert = true; }
    if (geaendert) markenSetzen(st.sch, alle);
    if (offen !== st) return;
    if (o.kontext) await markiere(st, seiten.filter(n => n <= st.doc.numPages), o.kontext);
    if (o.kontext && o.suchen && !st.markiert && offen === st) { const n = await stelleSuchen(st, o.kontext); if (n && offen === st) { st.seitenEl[n - 1].scrollIntoView({ block: "start" }); await markiere(st, [n], o.kontext); } }
  }

  async function aufbauen(st, ziel) {
    const { doc, fl } = st;
    const erste = await doc.getPage(ziel), vp1 = erste.getViewport({ scale: 1 });
    st.basis = vp1.width;
    fl.innerHTML = "";
    const lauf = document.createElement("div"); lauf.className = "pdl-lauf"; fl.appendChild(lauf); st.lauf = lauf;
    for (let n = 1; n <= doc.numPages; n++) {
      const s = document.createElement("div"); s.className = "pdl-seite"; s.dataset.n = n; s.id = "pdl-" + slug(st.sch) + "-" + n;
      s.dataset.plTitel = st.titel; s.dataset.plUrl = st.blob ? "" : st.url;
      s.style.setProperty("--v", (vp1.height / vp1.width).toFixed(4));
      lauf.appendChild(s); st.seitenEl.push(s);
    }
    breiteSetzen(st);
    // Sichtbar / nah / weit: gezeichnet wird nur, was gleich zu sehen ist; weit entfernte Seiten werden wieder freigegeben
    st.sicht = new Set(); st.nah = new Set();
    const io = (set, margin, frei) => new IntersectionObserver(es => {
      for (const e of es) { const n = +e.target.dataset.n; if (e.isIntersecting) set?.add(n); else { set?.delete(n); if (frei) freigeben(st, n); } }
      plane(st); nrZeigen(st);
    }, { root: fl, rootMargin: margin });
    st.beobachter = [io(st.sicht, "0px"), io(st.nah, "120% 0px"), io(null, "300% 0px", true)];
    st.beobachter.forEach(b => st.seitenEl.forEach(x => b.observe(x)));
    await zeichne(st, ziel);
    st.seitenEl[ziel - 1].scrollIntoView({ block: "start" });
    // nur bei echter Größenänderung (der erste Aufruf kommt sofort und würde sonst wegspringen)
    let gr = fl.clientWidth + "x" + fl.clientHeight;
    st.ro = new ResizeObserver(() => { const neu = fl.clientWidth + "x" + fl.clientHeight; if (neu === gr) return; gr = neu; const n = aktuelleSeite(st); breiteSetzen(st); neuZeichnen(st); st.seitenEl[n - 1]?.scrollIntoView({ block: "start" }); });
    st.ro.observe(fl);
    fl.addEventListener("scroll", () => { st.scrollT = performance.now(); if (!st.nrRaf) st.nrRaf = requestAnimationFrame(() => { st.nrRaf = 0; nrZeigen(st); }); }, { passive: true });
    nrZeigen(st);
  }
  /* eine Seite nach der anderen: erst sichtbare, dann die nahen; beim schnellen Scrollen kurz warten */
  function plane(st) {
    if (offen !== st || st.laeuft || !st.sicht) return;
    const ruhe = performance.now() - (st.scrollT || 0);
    if (ruhe < 140) { clearTimeout(st.planT); st.planT = setTimeout(() => plane(st), 150 - ruhe); return; }
    const offenN = n => st.seitenEl[n - 1]?.dataset.gez !== String(st.breite);
    const mitte = aktuelleSeite(st), nachAbstand = l => [...l].sort((a, b) => Math.abs(a - mitte) - Math.abs(b - mitte));
    let n = nachAbstand(st.sicht).find(offenN) ?? nachAbstand(st.nah).find(offenN);
    if (n == null) { textebenen(st); return; }
    st.laeuft = true;
    zeichne(st, n).finally(() => { st.laeuft = false; setTimeout(() => plane(st), 0); });
  }
  function freigeben(st, n) {
    const s = st.seitenEl[n - 1]; if (!s || !s.dataset.gez) return;
    s._task?.cancel(); s.dataset.gez = ""; s.classList.remove("da");
    const c = s.querySelector("canvas"); if (c) { c.width = c.height = 0; c.remove(); }
    s.querySelector(".textLayer")?.remove();
  }
  /* Textebene (zum Auswählen) nur für sichtbare Seiten, wenn gerade nichts zu tun ist */
  function textebenen(st) {
    if (st.tlLauf) return;
    const n = [...st.sicht].find(k => { const s = st.seitenEl[k - 1]; return s?.dataset.gez && s.dataset.tl !== s.dataset.gez; });
    if (n == null) return;
    st.tlLauf = true;
    const los = () => textebene(st, n).finally(() => { st.tlLauf = false; if (performance.now() - (st.scrollT || 0) > 140) textebenen(st); else setTimeout(() => textebenen(st), 200); });
    (window.requestIdleCallback || (f => setTimeout(f, 30)))(los, { timeout: 400 });
  }
  async function textebene(st, n) {
    const s = st.seitenEl[n - 1]; if (!s?.dataset.gez || offen !== st) return;
    const stand = s.dataset.gez, page = await st.doc.getPage(n), massstab = st.breite / page.getViewport({ scale: 1 }).width;
    const tl = document.createElement("div"); tl.className = "textLayer";
    try {
      const lib = await pdfjs(), tc = await textVon(st, n);
      s.style.setProperty("--scale-factor", massstab);
      await new lib.TextLayer({ textContentSource: tc, container: tl, viewport: page.getViewport({ scale: massstab }) }).render();
      const ende = document.createElement("div"); ende.className = "endOfContent"; tl.append(ende);
    } catch { return; }
    if (offen !== st || s.dataset.gez !== stand) return;
    s.querySelector(".textLayer")?.remove(); s.appendChild(tl); s.dataset.tl = stand;
  }
  /* breite Bildschirme: Doppelseite (gerade Seiten links wie im Buch), sonst eine Seite in voller Breite */
  function breiteSetzen(st) {
    const platz = st.fl.clientWidth - (innerWidth < 700 ? 8 : 40), hoch = st.fl.clientHeight - 40;
    const v = parseFloat(st.seitenEl[0]?.style.getPropertyValue("--v")) || 1.414;
    const gross = Math.max(screen.width, screen.height) >= 1000 && innerWidth >= 700;
    // am Rechner/Tablet: ganze Seite passt in die Höhe; am Handy: volle Breite
    const basis = gross ? Math.min(platz, hoch / v) : platz;
    st.breite = Math.max(200, Math.round(basis * st.zoom));
    const doppel = gross && (st.doc?.numPages || 1) > 1 && st.breite * 2 + 16 <= platz;
    st.doppel = doppel;
    st.lauf.style.setProperty("--b", st.breite + "px");
    st.lauf.classList.toggle("doppel", doppel); st.lauf.classList.toggle("blaetter", !!st.o.blaetter);   // Arbeitsblätter: Seite 1 links, nicht wie im Heft rechts
  }

  // nach Zoom/Größenänderung: alte Bilder bleiben (skaliert) stehen, bis die neuen fertig sind
  function neuZeichnen(st) { st.seitenEl.forEach(s => { if (s.dataset.gez) s.dataset.gez = "alt"; }); plane(st); }

  async function zeichne(st, n) {
    const s = st.seitenEl[n - 1]; if (!s || s.dataset.gez === String(st.breite)) return;
    const stand = String(st.breite);
    const page = await st.doc.getPage(n); if (offen !== st) return;
    const vp0 = page.getViewport({ scale: 1 });
    s.style.setProperty("--v", (vp0.height / vp0.width).toFixed(4));
    const dpr = Math.min(window.devicePixelRatio || 1, 2), massstab = st.breite / vp0.width;
    let pix = massstab * dpr; if (vp0.width * pix * vp0.height * pix > 8e6) pix = Math.sqrt(8e6 / (vp0.width * vp0.height));
    const vp = page.getViewport({ scale: pix });
    const c = document.createElement("canvas"); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
    s._task?.cancel();
    const task = s._task = page.render({ canvasContext: c.getContext("2d", { alpha: false }), viewport: vp });
    try { await task.promise; } catch { return; }
    if (offen !== st || stand !== String(st.breite)) return;
    if (st.nah.size && !st.nah.has(n) && !st.sicht.has(n)) { c.width = c.height = 0; return; }   // inzwischen weggescrollt
    const alt = s.querySelector("canvas"); if (alt) { alt.width = alt.height = 0; alt.remove(); }
    s.prepend(c); s.dataset.gez = stand;
    s.classList.add("da");
    if (s.dataset.tl && s.dataset.tl !== stand) s.style.setProperty("--scale-factor", massstab);   // alte Textebene passt sich an, bis die neue da ist
    eigeneZeichnen(st, n);
    trefferZeichnen(st, n);
  }

  async function textVon(st, n) {
    if (!st.texte.has(n)) st.texte.set(n, st.doc.getPage(n).then(p => p.getTextContent()));
    return st.texte.get(n);
  }

  /* ---------- Suche (f) ---------- */
  const norm = t => String(t).toLowerCase().replace(/ß/g, "ss").replace(/[\u00ad]/g, "");
  function sucheAuf(st) {
    const l = st.el.querySelector(".pdl-such"), i = l.querySelector("input");
    l.hidden = false; st.el.classList.add("sucht"); i.focus(); i.select();
    if (!st.vorgeladen) { st.vorgeladen = true; vorladenText(st); }
  }
  function xBei(z, i) {
    let sg = z.st[0]; for (const t of z.st) { if (t.a <= i) sg = t; else break; }
    if (!sg) return z.x0;
    return sg.x + sg.w * Math.min(1, Math.max(0, (i - sg.a) / sg.L));
  }
  function sucheZu(st) {
    const l = st.el.querySelector(".pdl-such"); l.hidden = true; st.el.classList.remove("sucht");
    st.treffer = []; st.ti = -1; st.fl.querySelectorAll(".pdl-treffer").forEach(t => t.remove()); st.fl.focus({ preventScroll: true });
  }
  /* Seitentext als eine Zeichenkette (Silbentrennung am Zeilenende aufgehoben) mit Zuordnung zu den Zeilen */
  async function seitenText(st, n) {
    st.ganz ||= new Map();
    if (!st.ganz.has(n)) st.ganz.set(n, (async () => {
      const tc = await textVon(st, n), page = await st.doc.getPage(n), vp = page.getViewport({ scale: 1 });
      const zeilen = zeilenAus(tc, vp.height), teile = []; let t = "";
      zeilen.forEach((z, i) => {
        // normierter Text mit Rückzuordnung zum Original (ß → ss verlängert, weiches Trennzeichen fällt weg)
        let zt = "", karte = [];
        [...z.text].forEach((c, k) => { const n = c === "\u00ad" ? "" : c.toLowerCase() === "ß" ? "ss" : c.toLowerCase(); for (const _ of n) karte.push(k); zt += n; });
        const getrennt = /[a-zäöü]-$/.test(zt.trimEnd()) && i < zeilen.length - 1;
        if (getrennt) { zt = zt.trimEnd().slice(0, -1); karte = karte.slice(0, zt.length); }
        karte.push(z.text.length);
        teile.push({ von: t.length, bis: t.length + zt.length, z, L: zt.length || 1, off: j => karte[Math.min(j, karte.length - 1)] });
        t += zt + (getrennt ? "" : " ");
      });
      return { t, teile, w: vp.width, h: vp.height };
    })());
    return st.ganz.get(n);
  }
  function vorladenText(st) {
    let n = 0; const weiter = () => { if (offen !== st || ++n > st.doc.numPages) return; seitenText(st, n).catch(() => { }).then(() => setTimeout(weiter, 0)); };
    for (let i = 0; i < 3; i++) weiter();
  }
  async function suche(st, q) {
    st.sT = 0; const such = norm(q.trim()).replace(/\s+/g, " "); st.frage = such;
    st.fl.querySelectorAll(".pdl-treffer").forEach(t => t.remove());
    st.treffer = []; st.ti = -1;
    const anz = st.el.querySelector(".pdl-sz");
    if (such.length < 2 || !st.doc) { anz.textContent = ""; return; }
    anz.textContent = "…";
    const ab = aktuelleSeite(st), N = st.doc.numPages;
    const reihen = await Promise.all(Array.from({ length: N }, (_, i) => seitenText(st, i + 1).then(pt => {
      if (st.frage !== such) return [];
      const l = []; let i0 = pt.t.indexOf(such);
      while (i0 >= 0) {
        const e = i0 + such.length;
        for (const tl of pt.teile) {
          if (tl.bis <= i0 || tl.von >= e) continue;
          const a = Math.max(i0, tl.von) - tl.von, b = Math.min(e, tl.bis) - tl.von, z = tl.z;
          l.push({ n: i + 1, gruppe: i0, r: { x0: xBei(z, tl.off(a)), x1: xBei(z, tl.off(b)), oben: z.oben, unten: z.unten }, w: pt.w, h: pt.h });
        }
        i0 = pt.t.indexOf(such, e);
      }
      // schon während der Suche: erste Treffer ab der aktuellen Seite zeigen
      if (l.length && st.ti < 0 && i + 1 >= ab && st.frage === such) { st.treffer = l.slice(); st.ti = -1; trefferZeichnen(st, i + 1); trefferZeige(st, 0, true); }
      return l;
    }).catch(() => [])));
    if (st.frage !== such || offen !== st) return;
    // ein Treffer über zwei Zeilen zählt einmal; Kästen derselben Fundstelle hängen zusammen
    const alle = reihen.flat(), liste = [];
    for (const t of alle) { const p = liste[liste.length - 1]; if (p && p.n === t.n && p.gruppe === t.gruppe) p.extra.push(t.r); else liste.push({ ...t, extra: [] }); }
    const vorher = st.treffer[st.ti]; st.treffer = liste;
    st.seitenEl.forEach(s => s.classList.contains("da") && trefferZeichnen(st, +s.dataset.n));
    if (!liste.length) { anz.textContent = "0"; return; }
    let k = vorher ? liste.findIndex(t => t.n === vorher.n && t.gruppe === vorher.gruppe) : -1;
    if (k < 0) { k = liste.findIndex(t => t.n >= ab); if (k < 0) k = 0; }
    trefferZeige(st, k, false);
  }
  function trefferZeichnen(st, n) {
    const s = st.seitenEl[n - 1]; if (!s) return;
    s.querySelectorAll(".pdl-treffer").forEach(t => t.remove());
    st.treffer.forEach((t, i) => { if (t.n !== n) return; for (const r of [t.r, ...(t.extra || [])]) { const d = kasten("pdl-treffer" + (i === st.ti ? " jetzt" : ""), r, t.w, t.h, 1.5); d.dataset.i = i; s.appendChild(d); } });
  }
  function trefferWeiter(st, d) { if (!st.treffer.length) return; trefferZeige(st, (st.ti + d + st.treffer.length) % st.treffer.length); }
  function trefferZeige(st, i, vorlaeufig) {
    if (!st.treffer.length) return;
    st.ti = i; const t = st.treffer[i];
    st.el.querySelector(".pdl-sz").textContent = vorlaeufig ? "…" : `${i + 1} / ${st.treffer.length}`;
    st.fl.querySelectorAll(".pdl-treffer.jetzt").forEach(x => x.classList.remove("jetzt"));
    const s = st.seitenEl[t.n - 1];
    const ziel = () => { const ds = s.querySelectorAll(`.pdl-treffer[data-i="${i}"]`); ds.forEach(d => d.classList.add("jetzt")); return ds[0]; };
    let d = ziel();
    if (!d) { s.scrollIntoView({ block: "start" }); zeichne(st, t.n).then(() => { d = ziel(); d?.scrollIntoView({ block: "center" }); }); return; }
    const fr = st.fl.getBoundingClientRect(), r = d.getBoundingClientRect();
    if (r.top < fr.top + 30 || r.bottom > fr.bottom - 30) d.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  function kasten(kl, r, w, h, pad) {
    const d = document.createElement("div"); d.className = kl;
    d.style.cssText = `left:${(r.x0 - pad) / w * 100}%;top:${(r.oben - pad) / h * 100}%;width:${(r.x1 - r.x0 + pad * 2) / w * 100}%;height:${(r.unten - r.oben + pad * 2) / h * 100}%`;
    return d;
  }

  /* ---------- eigene Markierungen und Zettel ---------- */
  function eigeneZeichnen(st, n) {
    const s = st.seitenEl[n - 1]; if (!s) return;
    s.querySelectorAll(".pdl-um").forEach(t => t.remove());
    for (const m of marken(st.sch)) {
      if (m.s !== n) continue;
      for (const [x, y, w, h] of m.r) {
        const d = document.createElement("div"); d.className = "pdl-um"; d.dataset.id = m.id;
        d.style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%;--f:${FARBEN[m.c] || FARBEN[0]}`;
        s.appendChild(d);
      }
    }
  }
  function markierLeiste(st) {
    const w = document.createElement("div"); w.className = "pdl-wahl"; w.hidden = true;
    w.innerHTML = FARBEN.map((f, i) => `<button class="pdl-f" data-c="${i}" style="--f:${f}" data-tip="${FARB_NAME[i]} markieren"></button>`).join("")
      + `<button class="pdl-k" data-w="zitat" data-tip="Als Zitat kopieren (APA)">${ICON.zitat}</button><button class="pdl-k" data-w="zettel" data-tip="Zettel (n)">${ICON.zettel}</button><button class="pdl-k" data-w="weg" data-tip="Entfernen (Entf)">${ICON.weg}</button>`;
    st.el.querySelector(".pdl-box").appendChild(w);
    w.addEventListener("pointerdown", e => e.preventDefault());   // Auswahl nicht verlieren
    w.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.c != null) { st.wahl?.id ? umfaerben(st, st.wahl.id, +b.dataset.c) : neueMarke(st, +b.dataset.c); }
      else if (b.dataset.w === "weg" && st.wahl?.id) entfernen(st, st.wahl.id);
      else if (b.dataset.w === "zitat") { zitatKopieren(st, b); return; }
      else if (b.dataset.w === "zettel") { const r = w.getBoundingClientRect(), p = st.wahl?.punkt || { x: r.left, y: r.bottom + 8 }; wahlZu(st); window.getSelection()?.removeAllRanges(); window.Zettel?.neu?.(p.x, p.y); return; }
      wahlZu(st);
    });
    const zeigen = () => {
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.rangeCount && st.fl.contains(sel.anchorNode) && sel.toString().trim()) {
        const r = sel.getRangeAt(0), rs = [...r.getClientRects()].filter(q => q.width > 1);
        if (!rs.length) return;
        const letzte = rs[rs.length - 1];
        st.wahl = { range: r.cloneRange(), punkt: { x: Math.min(letzte.right + 6, innerWidth - 200), y: letzte.bottom + 6 } };
        leisteAn(st, rs[0], false);
      }
    };
    st.fl.addEventListener("pointerdown", e => { const tl = e.target.closest?.(".textLayer"); if (tl && e.button === 0) tl.classList.add("selecting"); });
    const loslassen = () => st.fl.querySelectorAll(".textLayer.selecting").forEach(t => t.classList.remove("selecting"));
    window.addEventListener("pointerup", loslassen); st.aufraeumen = () => window.removeEventListener("pointerup", loslassen);
    st.fl.addEventListener("pointerup", () => setTimeout(zeigen, 10));
    st.fl.addEventListener("keyup", e => { if (e.shiftKey) zeigen(); });
    // Klick auf eine eigene Markierung: Farbe ändern oder entfernen
    st.fl.addEventListener("click", e => {
      const sel = window.getSelection(); if (sel && !sel.isCollapsed) return;
      const s = e.target.closest(".pdl-seite"); if (!s) return;
      const um = [...s.querySelectorAll(".pdl-um")].find(d => { const q = d.getBoundingClientRect(); return e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom; });
      if (!um) { wahlZu(st); return; }
      st.wahl = { id: um.dataset.id, punkt: { x: e.clientX, y: e.clientY + 14 } };
      leisteAn(st, um.getBoundingClientRect(), true);
    });
    st.fl.addEventListener("scroll", () => { if (!w.hidden) wahlZu(st); }, { passive: true });
  }
  /* Auswahl (oder angeklickte Markierung) als APA-Zitat in die Zwischenablage */
  function zitatRoh(st) {
    let text = "";
    const frag = st.wahl.range.cloneContents(), w = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.nodeType === 3) text += n.data; else if (n.tagName === "BR") text += "\n"; }
    return text;
  }
  function zitatText(st) {
    let text = "", seiten = [];
    if (st.wahl?.range) {
      // Zeilenenden (<br> der Textebene) mitnehmen, damit Silbentrennung erkannt wird
      const frag = st.wahl.range.cloneContents(), w = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.nodeType === 3) text += n.data; else if (n.tagName === "BR") text += "\n"; }
      for (const q of st.wahl.range.getClientRects()) {
        if (q.width < 1.5) continue;
        const cx = q.left + q.width / 2, cy = q.top + q.height / 2;
        const s = [...st.sicht].map(k => st.seitenEl[k - 1]).find(x => { const b = x.getBoundingClientRect(); return cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom; });
        if (s && !seiten.includes(+s.dataset.n)) seiten.push(+s.dataset.n);
      }
    } else if (st.wahl?.id) { const m = marken(st.sch).find(x => x.id === st.wahl.id); if (m) { text = m.t; seiten = [m.s]; } }
    text = text.trim(); if (!text) return "";
    if (st.zitat === false) return "„" + text + "“";   // Auszug ohne geprüfte Seitenzählung: keine S.-Angabe erfinden
    seiten.sort((a, b) => a - b);
    const info = seiten.map(n => st.zitat?.(n)).filter(Boolean);
    const k = info[0]?.k || { wer: st.titel, jahr: "o. J." };
    return window.APA ? APA.zitat(text, k, info.length ? info.map(i => i.seite) : seiten) : "„" + text + "“";
  }
  async function zitatKopieren(st, knopf) {
    const t = zitatText(st); if (!t) return;
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch { }
    if (!ok) { const ta = document.createElement("textarea"); ta.value = t; ta.style.cssText = "position:fixed;left:-9999px"; document.body.appendChild(ta); ta.select(); try { ok = document.execCommand("copy"); } catch { } ta.remove(); }
    if (!ok) return;
    knopf.innerHTML = ICON.haken; knopf.classList.add("ok"); knopf.dataset.tip = "Kopiert";
    setTimeout(() => { window.getSelection()?.removeAllRanges(); wahlZu(st); knopf.innerHTML = ICON.zitat; knopf.classList.remove("ok"); knopf.dataset.tip = "Als Zitat kopieren (APA)"; }, 700);
  }
  function leisteAn(st, r, mitWeg) {
    const w = st.el.querySelector(".pdl-wahl"), box = st.el.querySelector(".pdl-box").getBoundingClientRect();
    w.classList.toggle("mit-weg", mitWeg); w.hidden = false;
    const ww = w.offsetWidth, wh = w.offsetHeight;
    let x = r.left + r.width / 2 - ww / 2, y = r.top - wh - 8;
    if (y < box.top + 52) y = r.bottom + 8;
    y = Math.max(box.top + 52, Math.min(y, box.bottom - wh - 8));
    x = Math.max(box.left + 6, Math.min(x, box.right - ww - 6));
    w.style.left = (x - box.left) + "px"; w.style.top = (y - box.top) + "px";
  }
  function wahlZu(st) { const w = st.el.querySelector(".pdl-wahl"); if (w) w.hidden = true; st.wahl = null; }
  function neueMarke(st, c) {
    const r = st.wahl?.range; if (!r) return;
    const proSeite = new Map();
    for (const q of r.getClientRects()) {
      if (q.width < 1.5 || q.height < 2) continue;
      const cx = q.left + q.width / 2, cy = q.top + q.height / 2;
      const s = [...st.sicht].map(k => st.seitenEl[k - 1]).find(x => { const b = x.getBoundingClientRect(); return cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom; }); if (!s) continue;
      const b = s.getBoundingClientRect(), l = proSeite.get(s) || []; proSeite.set(s, l);
      l.push([(q.left - b.left) / b.width, (q.top - b.top) / b.height, q.width / b.width, q.height / b.height]);
    }
    if (!proSeite.size) return;
    merken(st);
    st.wahl = { ...st.wahl, range: r }; const roh = zitatRoh(st);
    const alle = marken(st.sch), text = roh.slice(0, 2000);
    for (const [s, rs] of proSeite) {
      // Teilstücke derselben Zeile zusammenfassen
      rs.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      const z = [];
      for (const q of rs) { const p = z[z.length - 1]; if (p && Math.abs(p[1] - q[1]) < q[3] * 0.5 && q[0] <= p[0] + p[2] + 0.02) { const re = Math.max(p[0] + p[2], q[0] + q[2]); p[3] = Math.max(p[1] + p[3], q[1] + q[3]) - Math.min(p[1], q[1]); p[1] = Math.min(p[1], q[1]); p[2] = re - p[0]; } else z.push([...q]); }
      alle.push({ id: uid(), s: +s.dataset.n, c, r: z.map(q => q.map(v => +v.toFixed(5))), t: text, at: Date.now() });
      eigeneZeichnenNach(st, alle, +s.dataset.n, true);
    }
    window.getSelection()?.removeAllRanges();
  }
  /* Strg+Z / Strg+Y: Markierungen dieser PDF */
  const kopie = l => JSON.parse(JSON.stringify(l));
  function merken(st) { (st.zurueck ||= []).push(kopie(marken(st.sch))); if (st.zurueck.length > 50) st.zurueck.shift(); st.vor = []; }
  function zurueckSetzen(st, von, nach) {
    const l = st[von]?.pop(); if (!l) return;
    (st[nach] ||= []).push(kopie(marken(st.sch)));
    markenSetzen(st.sch, l); wahlZu(st);
    st.seitenEl.forEach(x => x.classList.contains("da") && eigeneZeichnen(st, +x.dataset.n));
  }
  function eigeneZeichnenNach(st, alle, n, ohneMerken) { if (!ohneMerken) merken(st); markenSetzen(st.sch, alle); eigeneZeichnen(st, n); }
  function umfaerben(st, id, c) { const alle = marken(st.sch), m = alle.find(x => x.id === id); if (!m) return; m.c = c; eigeneZeichnenNach(st, alle, m.s); }
  function entfernen(st, id) { const alle = marken(st.sch), m = alle.find(x => x.id === id); if (!m) return; eigeneZeichnenNach(st, alle.filter(x => x !== m), m.s); }

  function aktuelleSeite(st) {
    if (!st.seitenEl.length) return 1;
    const mitte = st.fl.getBoundingClientRect().top + st.fl.clientHeight * 0.35;
    const kand = st.sicht?.size ? [...st.sicht].sort((a, b) => a - b).map(n => st.seitenEl[n - 1]) : st.seitenEl;
    let best = kand[0] ? +kand[0].dataset.n : 1, top = -Infinity; for (const s of kand) { const t = s.getBoundingClientRect().top; if (t <= mitte) { if (t > top + 1) { best = +s.dataset.n; top = t; } } else break; }
    return best;
  }
  function nrZeigen(st) { const n = aktuelleSeite(st); if (n === st.letzteNr) return; st.letzteNr = n; const r = st.doppel && (n > 1 || st.o.blaetter) && n < st.doc.numPages ? `${n}–${n + 1}` : n; st.el.querySelector(".pdl-nr").textContent = `${r} / ${st.doc.numPages}`; }
  function springe(st, n) { n = Math.max(1, Math.min(st.doc?.numPages || 1, n)); st.seitenEl[n - 1]?.scrollIntoView({ block: "start", behavior: "smooth" }); }

  function zoome(st, f, ev) {
    if (!st.lauf) return;
    const alt = st.zoom; st.zoom = Math.max(0.5, Math.min(4, st.zoom * f)); if (alt === st.zoom) return;
    const fl = st.fl, r = fl.getBoundingClientRect();
    const px = ev ? ev.clientX - r.left : fl.clientWidth / 2, py = ev ? ev.clientY - r.top : fl.clientHeight / 2;
    const fx = (fl.scrollLeft + px) / fl.scrollWidth, fy = (fl.scrollTop + py) / fl.scrollHeight;
    breiteSetzen(st);
    fl.scrollLeft = fx * fl.scrollWidth - px; fl.scrollTop = fy * fl.scrollHeight - py;
    clearTimeout(st.zt); st.zt = setTimeout(() => neuZeichnen(st), 120);
  }
  // Zwei Finger: zoomen (Tablet/Handy)
  function zweiFinger(st) {
    const p = new Map(); let start = 0;
    const abst = () => { const [a, b] = [...p.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    st.fl.addEventListener("pointerdown", e => { if (e.pointerType !== "touch") return; p.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (p.size === 2) start = abst(); });
    st.fl.addEventListener("pointermove", e => {
      if (!p.has(e.pointerId)) return; p.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (p.size === 2 && start) { const d = abst(); if (Math.abs(d / start - 1) > 0.08) { const [a, b] = [...p.values()]; zoome(st, d / start, { clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }); start = d; } }
    });
    const weg = e => { p.delete(e.pointerId); if (p.size < 2) start = 0; };
    st.fl.addEventListener("pointerup", weg); st.fl.addEventListener("pointercancel", weg);
  }

  /* Seite mit der besten Übereinstimmung im ganzen Dokument (höchstens 150 Seiten), 0 = nichts Passendes */
  async function stelleSuchen(st, kontext) {
    let beste = 0, punkte = 0;
    for (let n = 1; n <= Math.min(st.doc.numPages, 150); n++) {
      if (offen !== st || st.bewegt) return 0;
      let text; try { text = await textVon(st, n); } catch { continue; }
      const b = bewerte(zeilenAus(text, (await st.doc.getPage(n)).getViewport({ scale: 1 }).height), kontext);
      if (b && b.punkte > punkte) { punkte = b.punkte; beste = n; }
    }
    return beste;
  }
  async function markiere(st, seiten, kontext) {
    const funde = [];
    for (const n of [...new Set(seiten)].slice(0, 6)) {
      const page = await st.doc.getPage(n); const vp = page.getViewport({ scale: 1 });
      let text; try { text = await textVon(st, n); } catch { continue; }
      const zeilen = zeilenAus(text, vp.height), b = bewerte(zeilen, kontext);
      if (b) funde.push({ n, b, rects: flaechen(zeilen, b.von, b.bis), w: vp.width, h: vp.height });
    }
    if (offen !== st || !funde.length) return;
    const bester = Math.max(...funde.map(f => f.b.punkte));
    const nehmen = funde.filter(f => f.b.punkte >= bester * (seiten.length > 1 ? 0.25 : 0.6));
    for (const f of nehmen) {
      const s = st.seitenEl[f.n - 1];
      for (const r of f.rects) {
        s.appendChild(kasten("pdl-mark auto", r, f.w, f.h, 4));
      }
    }
    st.markiert = true;
    // erste Markierung gut in den Blick holen
    const m = st.fl.querySelector(".pdl-mark.auto");
    if (m) { const fr = st.fl.getBoundingClientRect(), mr = m.getBoundingClientRect(); if (mr.top < fr.top + 20 || mr.bottom > fr.bottom - 20) st.fl.scrollBy({ top: mr.top - fr.top - Math.min(fr.height * 0.25, 160), behavior: "smooth" }); }
  }

  /* Browser ohne eingebaute PDF-Anzeige (Android): Seiten als Bilder drucken, Blattformat wie in der PDF */
  async function druckenAlsBilder(url) {
    const doc = await (await pdfjs()).getDocument({ url, standardFontDataUrl: LIB + "standard_fonts/", isEvalSupported: false }).promise, bilder = [];
    let mass = null;
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n), v = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: Math.min(200 / 72, 2400 / Math.max(v.width, v.height)) }); mass ||= v;
      const c = document.createElement("canvas"); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      await page.render({ canvasContext: c.getContext("2d", { alpha: false }), viewport: vp }).promise;
      bilder.push(await new Promise(ok => c.toBlob(b => ok(URL.createObjectURL(b)), "image/jpeg", .92))); c.width = c.height = 0;
    }
    doc.destroy();
    const f = document.createElement("iframe"); f.className = "pdl-druck"; document.body.appendChild(f);
    const d = f.contentDocument; d.open();
    d.write(`<style>@page{size:${mass.width}pt ${mass.height}pt;margin:0}html,body{margin:0}div{width:100vw;height:100vh;display:grid;place-items:center;break-after:page;overflow:hidden}div:last-child{break-after:auto}img{max-width:100%;max-height:100%}</style>` + bilder.map(b => `<div><img src="${b}"></div>`).join("")); d.close();
    await Promise.all([...d.images].map(i => i.decode().catch(() => { })));
    f.contentWindow.focus(); f.contentWindow.print();
    setTimeout(() => { f.remove(); bilder.forEach(b => URL.revokeObjectURL(b)); }, 60000);
  }
  function drucken(url) {
    if (navigator.pdfViewerEnabled === false) return druckenAlsBilder(url).catch(() => window.open(url, "_blank"));
    const f = document.createElement("iframe"); f.className = "pdl-druck"; f.src = url;
    f.onload = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch { window.open(url, "_blank"); } setTimeout(() => f.remove(), 60000); };
    document.body.appendChild(f);
  }

  /* aus dem Heft geöffnetes Material: Schließen führt zurück ins Heft */
  function zurueck(st) { if (st.o.danach) st.o.danach(); else schliessen(); }

  function schliessen(behalten) {
    window.HeftMaterial?.zu();
    const st = offen; if (!st) return; offen = null;
    /* zuletzt gelesene Stelle: Vorschlag, wenn danach ein Ausschnitt aufs Arbeitsblatt kommt (js/blatt/quelle-fragen.js) */
    try { const z = st.zitat && st.zitat(aktuelleSeite(st)); if (z?.k) localStorage.setItem("gsp.leserZuletzt", JSON.stringify({ t: [z.k.wer.replace(" et al.", " u. a."), z.k.jahr].filter(Boolean).join(" "), s: z.seite, z: Date.now() })); } catch { }
    if (st.verlauf && !behalten && history.state?.pdl) { zurueckIgnorieren++; history.back(); }
    window.removeEventListener("keydown", st.taste, true); st.aufraeumen?.();
    st.beobachter?.forEach(b => b.disconnect()); st.ro?.disconnect(); clearTimeout(st.planT);
    if (st.blob) { st.doc?.destroy?.(); setTimeout(() => URL.revokeObjectURL(st.url), 60000); }
    st.el.classList.add("zu"); document.documentElement.classList.remove("pdl-auf");
    setTimeout(() => st.el.remove(), 160);
  }

  let zurueckIgnorieren = 0;
  addEventListener("popstate", () => {
    if (zurueckIgnorieren) { zurueckIgnorieren--; return; }
    if (offen?.verlauf && window.HeftMaterial?.zu()) { history.pushState({ ...(history.state || {}), pdl: 1 }, ""); return; }   // erst die Materialliste schließen
    if (offen?.verlauf) { offen.verlauf = false; zurueck(offen); }
  });
  // Esc immer zuerst beim Leser (vor später angemeldeten Seiten-Tasten)
  window.addEventListener("keydown", e => { if (offen && e.key === "Escape") offen.taste(e); }, true);

  /* Kontext eines angeklickten Links: der Text, zu dem die Seitenangabe gehört */
  function kontextVon(a) {
    if (!a || a.closest(".im-buch, .meta, .chip-gruppe, .quellen-oben")) return "";   // Quellen-Chips gelten fürs ganze Thema
    const teile = [];
    const z = window.belegZiele?.(a) || [];
    z.forEach(e => teile.push(e.textContent));
    const h = a.closest("h4, h3"); if (h) teile.push(h.textContent);
    if (!teile.length) { const e = a.closest("tr, li, p, .lp-knoten, [id^='k-'], .karte"); if (e) teile.push(e.textContent); }
    return teile.join(" ").replace(/\bS\.\s*[\d–-]+/g, " ").slice(0, 15000);
  }

  /* PDF nur zum Rendern (js/druckmaterial.js): holt bloß die gebrauchten Teile der Datei */
  const dokument = async url => (await pdfjs()).getDocument({ url, standardFontDataUrl: LIB + "standard_fonts/", isEvalSupported: false, disableAutoFetch: true, disableStream: true, rangeChunkSize: 524288 }).promise;

  window.PdfLeser = { oeffne, dokument, drucken, oeffneZettel, schliessen, kontextVon, vorladen: () => { pdfjs().catch(() => { }); cssLaden(); }, _test: { zeilenAus, bewerte, flaechen, woerter } };
})();
