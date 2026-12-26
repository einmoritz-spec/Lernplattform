/* Klassenwerkzeug Anordnung: mehrere Werkzeuge gleichzeitig auf der Tafel – nebeneinander, untereinander, groß + klein,
   drei nebeneinander, groß + zwei, Viererraster. Jedes Feld ist ein eigener Container (die Werkzeuge skalieren mit cqw/cqh).
   Bedienleisten erscheinen nur am Feld, das man gerade anfasst; Tasten (Leertaste usw.) gehen an dieses Feld.
   Anordnung und Belegung gelten je Klasse (einst „raster“). */
(() => {
  const { $, $$, ic, esc, einst, speichern, W } = KL;

  /* Anordnungen: Raster-Spalten/-Zeilen und Bereiche; „bild“ ist das kleine Symbol im 24er-Raster */
  const ARTEN = {
    zwei:  { name: "Nebeneinander",       n: 2, cols: "1fr 1fr",         rows: "1fr",     areas: ["'a b'"],           bild: '<rect x="3" y="5" width="8.5" height="14" rx="1.6"/><rect x="12.5" y="5" width="8.5" height="14" rx="1.6"/>' },
    unter: { name: "Untereinander",       n: 2, cols: "1fr",             rows: "1fr 1fr", areas: ["'a'", "'b'"],      bild: '<rect x="3" y="5" width="18" height="6.5" rx="1.6"/><rect x="3" y="12.5" width="18" height="6.5" rx="1.6"/>' },
    gk:    { name: "Groß und klein",      n: 2, cols: "2.1fr 1fr",       rows: "1fr",     areas: ["'a b'"],           bild: '<rect x="3" y="5" width="11.5" height="14" rx="1.6"/><rect x="15.5" y="5" width="5.5" height="14" rx="1.6"/>' },
    drei:  { name: "Drei nebeneinander",  n: 3, cols: "1fr 1fr 1fr",     rows: "1fr",     areas: ["'a b c'"],         bild: '<rect x="3" y="5" width="5.3" height="14" rx="1.4"/><rect x="9.35" y="5" width="5.3" height="14" rx="1.4"/><rect x="15.7" y="5" width="5.3" height="14" rx="1.4"/>' },
    g2:    { name: "Groß und zwei",       n: 3, cols: "1.7fr 1fr",       rows: "1fr 1fr", areas: ["'a b'", "'a c'"],  bild: '<rect x="3" y="5" width="10.5" height="14" rx="1.6"/><rect x="14.5" y="5" width="6.5" height="6.5" rx="1.4"/><rect x="14.5" y="12.5" width="6.5" height="6.5" rx="1.4"/>' },
    vier:  { name: "Viererraster",        n: 4, cols: "1fr 1fr",         rows: "1fr 1fr", areas: ["'a b'", "'c d'"],  bild: '<rect x="3" y="5" width="8.5" height="6.5" rx="1.4"/><rect x="12.5" y="5" width="8.5" height="6.5" rx="1.4"/><rect x="3" y="12.5" width="8.5" height="6.5" rx="1.4"/><rect x="12.5" y="12.5" width="8.5" height="6.5" rx="1.4"/>' },
  };
  const FELD = "abcd";
  const NICHT = new Set(["raster", "liste"]); // Klassenliste ist kein Tafel-Werkzeug
  const VORRANG = ["arbeit", "timer", "ablauf", "laut", "ziehen", "gruppen"];
  const E = () => einst("raster", { art: "zwei", felder: ["arbeit", "timer"] });
  const waehlbar = () => KL.REIHE.filter(w => !NICHT.has(w) && KL.zeigbar(w));

  let el = null, offen = [], fokus = null, fokusI = 0;
  const IC_GROSS = "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5";

  /* Belegung passend zur Anordnung: vorhandene bleiben, fehlende nach Vorrang auffüllen */
  function belegung(e) {
    const n = ARTEN[e.art]?.n || 2;
    const f = (e.felder || []).filter(w => W[w] && !NICHT.has(w)).filter((w, i, l) => W[w].mehrfach || l.indexOf(w) === i).slice(0, n); // „mehrfach“ (Arbeitsblatt) darf in mehreren Feldern stehen
    for (const w of [...VORRANG, ...waehlbar()]) { if (f.length >= n) break; if (!f.includes(w) && W[w]) f.push(w); }
    return f;
  }
  /* „bleibt“-Werkzeuge (Ampel mit Mikrofon) laufen weiter, wenn sie in der neuen Anordnung wieder vorkommen */
  function aufraeumen(bleiben = []) { offen.forEach(w => { if (!(W[w]?.bleibt && bleiben.includes(w))) W[w]?.weg?.(); }); offen = []; }

  /* Mittelleiste: bei zwei Spalten (bzw. Zeilen) lässt sich die Grenze verschieben – je Anordnung gemerkt (einst „raster“.teil) */
  const anteil = s => { const [x, y] = s.split(" ").map(parseFloat); return x / (x + y); };
  const SPALTEN = new Set(["zwei", "gk", "g2", "vier"]), ZEILEN = new Set(["unter", "vier"]);
  const teil = (e, r) => { const a = ARTEN[e.art], w = e.teil?.[e.art]?.[r]; return typeof w === "number" ? w : anteil(r === "c" ? a.cols : a.rows); };
  const spur = p => `${p.toFixed(4)}fr ${(1 - p).toFixed(4)}fr`;
  function vorlage(e) { const a = ARTEN[e.art]; return { cols: SPALTEN.has(e.art) ? spur(teil(e, "c")) : a.cols, rows: ZEILEN.has(e.art) ? spur(teil(e, "r")) : a.rows }; }

  function teilerSetzen() {
    const r = $(".kw-ra-raster", el); if (!r) return;
    const f = $$(".kw-feld", r), a = f[0]?.getBoundingClientRect(), b0 = r.getBoundingClientRect(); if (!a) return;
    $$(".kw-ra-teiler", r).forEach(t => {
      if (t.dataset.r === "c") { const b = f.find(x => x.getBoundingClientRect().left > a.right)?.getBoundingClientRect(); if (!b) return;
        t.style.left = ((a.right + b.left) / 2 - b0.left) + "px"; t.style.top = (a.top - b0.top) + "px"; t.style.height = (r.clientHeight - 2 * (a.top - b0.top)) + "px"; }
      else { const b = f.find(x => x.getBoundingClientRect().top > a.bottom)?.getBoundingClientRect(); if (!b) return;
        t.style.top = ((a.bottom + b.top) / 2 - b0.top) + "px"; t.style.left = (a.left - b0.left) + "px"; t.style.width = (r.clientWidth - 2 * (a.left - b0.left)) + "px"; }
    });
  }
  function teilerZiehen(t, ev) {
    const r = $(".kw-ra-raster", el), e = E(), quer = t.dataset.r === "c";
    const cs = getComputedStyle(r), pad = parseFloat(quer ? cs.paddingLeft : cs.paddingTop), gap = parseFloat(quer ? cs.columnGap : cs.rowGap);
    ev.preventDefault(); t.setPointerCapture(ev.pointerId); r.classList.add("zieht", quer ? "zieht-c" : "zieht-r"); t.classList.add("an");
    const bewegen = m => {
      const b = r.getBoundingClientRect(), ges = (quer ? b.width : b.height) - 2 * pad - gap;
      const p = Math.min(.78, Math.max(.22, ((quer ? m.clientX - b.left : m.clientY - b.top) - pad - gap / 2) / ges));
      ((e.teil ||= {})[e.art] ||= {})[t.dataset.r] = Math.round(p * 1000) / 1000;
      const v = vorlage(e); r.style.gridTemplateColumns = v.cols; r.style.gridTemplateRows = v.rows; teilerSetzen();
    };
    const los = () => { t.removeEventListener("pointermove", bewegen); r.classList.remove("zieht", "zieht-c", "zieht-r"); t.classList.remove("an"); speichern(); dispatchEvent(new Event("resize")); };
    t.addEventListener("pointermove", bewegen); t.addEventListener("pointerup", los, { once: true }); t.addEventListener("pointercancel", los, { once: true });
  }
  let beob = null;

  function zeichne() {
    const e = E(); if (!ARTEN[e.art]) e.art = { "2": "zwei", "2u": "unter", "3": "drei", "4": "vier" }[e.art] || "zwei";
    const a = ARTEN[e.art], v = vorlage(e); e.felder = belegung(e);
    aufraeumen(e.felder);
    if (e.felder[fokusI] !== fokus) { fokusI = Math.max(0, e.felder.indexOf(fokus)); fokus = e.felder[fokusI]; }
    el.innerHTML = `<div class="kw-ra-raster art-${esc(e.art)}" style="grid-template-columns:${v.cols};grid-template-rows:${v.rows};grid-template-areas:${a.areas.join(" ")}">
      ${e.felder.map((w, i) => `<section class="kw-feld ${i === fokusI ? "fokus" : ""}" data-w="${w}" data-i="${i}" data-k="${i}" style="grid-area:${FELD[i]}">
        <div class="kw-feld-kopf">
          <button class="kw-feld-wahl" data-i="${i}" id="kwFeld${i}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${esc(W[w].name)}</span>${ic("M7 10l5 5 5-5", ' class="pf"')}</button>
          <a class="kw-feld-gross" href="#/klasse/${w}" data-tip="Groß zeigen">${ic(IC_GROSS)}</a>
        </div>
        <div class="kw-feld-inhalt"></div></section>`).join("")}
      ${SPALTEN.has(e.art) ? `<div class="kw-ra-teiler senk" data-r="c" data-tip="Ziehen: Breite ändern · Doppelklick: zurücksetzen"><i></i></div>` : ""}
      ${ZEILEN.has(e.art) ? `<div class="kw-ra-teiler waag" data-r="r" data-tip="Ziehen: Höhe ändern · Doppelklick: zurücksetzen"><i></i></div>` : ""}</div>`;
    $$(".kw-ra-teiler", el).forEach(t => {
      t.addEventListener("pointerdown", ev => teilerZiehen(t, ev));
      t.addEventListener("dblclick", () => { const x = E(); if (x.teil?.[x.art]) delete x.teil[x.art][t.dataset.r]; speichern(); zeichne(); dispatchEvent(new Event("resize")); });
    });
    beob?.disconnect(); beob = new ResizeObserver(teilerSetzen); beob.observe($(".kw-ra-raster", el)); requestAnimationFrame(teilerSetzen);
    e.felder.forEach((w, i) => {
      const inhalt = $(`.kw-feld[data-i="${i}"] .kw-feld-inhalt`, el);
      W[w].zeige(inhalt, { klasse: KL.klasse(), c: null, feld: true, nr: e.felder.slice(0, i).filter(x => x === w).length, anzahl: e.felder.filter(x => x === w).length });
      offen.push(w);
    });
    /* Fokus: das zuletzt angefasste Feld bekommt Tasten und zeigt seine Bedienung */
    $(".kw-ra-raster", el).addEventListener("pointerdown", ev => {
      const f = ev.target.closest(".kw-feld"); if (!f) return;
      if (ev.pointerType === "touch") { $$(".kw-feld.tipp", el).forEach(x => x !== f && x.classList.remove("tipp")); f.classList.add("tipp"); clearTimeout(f._t); f._t = setTimeout(() => f.classList.remove("tipp"), 5000); }
      if (+f.dataset.i === fokusI) return;
      fokusI = +f.dataset.i; fokus = f.dataset.w; $$(".kw-feld", el).forEach(x => x.classList.toggle("fokus", x === f));
    }, true);
    $$(".kw-feld-wahl", el).forEach(b => b.onclick = () => wahl(b, +b.dataset.i));
    /* Rechtsklick auf ein Feld: ausblenden oder Werkzeug wechseln (Werkzeuge mit eigenem Menü, z. B. die Uhr des Timers, behalten ihres) */
    $(".kw-ra-raster", el).addEventListener("contextmenu", ev => {
      const f = ev.target.closest(".kw-feld"); if (!f || ev.target.closest(".kw-t-uhr, input, textarea, [contenteditable]")) return;
      ev.preventDefault(); feldMenue(ev.clientX, ev.clientY, +f.dataset.i);
    });
    KL.timerChip(); KL.obenNeu?.();
  }

  /* Mehrfach-Karten (Blatt, Bild, Tafel …) speichern ihren Inhalt nach Nummer („blatt“, „blatt2“ …). Ändert sich die Belegung, ziehen die
     Inhalte mit ihrem Feld um – sonst zeigte das rechte Blatt plötzlich das linke. her[j] = altes Feld des neuen Feldes j, -1 = neu dazu */
  function umziehen(alt, neu, her) {
    const ort = KL.klasse()?.einst || KL.D.einst;
    const nummer = (l, i) => l.slice(0, i).filter(x => x === l[i]).length, zahl = (l, w) => l.filter(x => x === w).length;
    for (const w of new Set([...alt, ...neu])) {
      const n = Math.max(zahl(alt, w), zahl(neu, w)); if (!W[w]?.mehrfach || n < 2) continue;
      const name = i => (EINST_NAME[w] || w) + (i ? i + 1 : "");
      const plan = neu.flatMap((x, j) => x !== w ? [] : [her[j] >= 0 && alt[her[j]] === w ? nummer(alt, her[j]) : null]);
      const frei = Array.from({ length: n }, (_, i) => i).filter(i => !plan.includes(i));
      const folge = [...plan.map(x => x ?? frei.shift()), ...frei], vorher = folge.map(i => ort[name(i)]);
      vorher.forEach((v, i) => { if (v === undefined) delete ort[name(i)]; else ort[name(i)] = v; });
    }
  }
  /* Feld ausblenden: die Anordnung wird um ein Feld kleiner (4 → drei nebeneinander, 3 → nebeneinander);
     bleibt nur ein Werkzeug übrig, wird es groß gezeigt */
  const KLEINER = { 4: "drei", 3: "zwei" };
  function ausblenden(i) {
    const e = E(), rest = e.felder.filter((_, j) => j !== i);
    $(".kw-pop")?.remove();
    umziehen(e.felder, rest, rest.map((_, j) => j < i ? j : j + 1));
    if (rest.length < 2) { speichern(); KL.geh("#/klasse/" + (rest[0] || "timer")); return; }
    e.art = KLEINER[rest.length + 1] || "zwei"; e.felder = rest; fokusI = 0; fokus = rest[0];
    speichern(); zeichne(); dispatchEvent(new Event("resize"));
  }
  function feldMenue(x, y, i) {
    $(".kw-pop")?.remove();
    const anker = { id: "kwFeldMenue", getBoundingClientRect: () => ({ left: x, right: x, top: y, bottom: y, width: 0, height: 0 }), contains: () => false };
    const w = E().felder[i];
    KL.pop(anker, `<button class="kw-pop-eintrag" data-tun="weg">${ic(KL.AUGE_ZU)}${esc(W[w].name)} ausblenden</button>
      <button class="kw-pop-eintrag" data-tun="wahl">${ic("M4 7h16M4 12h16M4 17h10")}Anderes Werkzeug</button>
      <a class="kw-pop-eintrag" href="#/klasse/${w}">${ic(IC_GROSS)}Groß zeigen</a>`, p => {
      p.classList.add("kw-feld-menue");
      p.onclick = ev => {
        const t = ev.target.closest("[data-tun]")?.dataset.tun;
        if (t === "weg") ausblenden(i);
        else if (t === "wahl") { p.remove(); const b = $(`#kwFeld${i}`, el); if (b) wahl(b, i); }
        else if (ev.target.closest("a")) p.remove();
      };
    });
  }

  /* Werkzeug eines Feldes wechseln; ein schon gezeigtes Werkzeug tauscht den Platz */
  function wahl(knopf, i) {
    const e = E();
    const INHALT = new Set(["aktiv", "blatt", "thema", "bild", "klexikon", "film", "modell", "karten"]), knopfHtml = w => `<button data-w="${w}" class="${e.felder[i] === w ? "an" : ""}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${esc(W[w].name)}</span>${e.felder.includes(w) && e.felder[i] !== w ? `<small>${W[w].mehrfach ? "noch eins" : "tauschen"}</small>` : ""}</button>`;
    const gruppe = (n, l) => l.length ? `<div class="kw-fw-gruppe">${n}</div>${l.map(knopfHtml).join("")}` : "";
    KL.pop(knopf, `<div class="kw-fw-liste">${gruppe("Werkzeuge", waehlbar().filter(w => !INHALT.has(w)))}${gruppe("Inhalte", waehlbar().filter(w => INHALT.has(w)))}</div>
      <button class="kw-pop-eintrag kw-fw-weg" data-ausblenden>${ic(KL.AUGE_ZU)}Feld ausblenden</button>`, p => {
      p.classList.add("kw-fw-pop");
      p.onclick = ev => {
        if (ev.target.closest("[data-ausblenden]")) return ausblenden(i);
        const b = ev.target.closest("[data-w]"); if (!b) return;
        const neu = b.dataset.w, alt = e.felder[i], j = e.felder.indexOf(neu);
        if (neu === alt) { p.remove(); return; }
        const vorher = [...e.felder], her = vorher.map((_, x) => x), tausch = j >= 0 && !W[neu].mehrfach;
        if (tausch) { e.felder[j] = alt; her[j] = i; }
        e.felder[i] = neu; her[i] = tausch ? j : -1; umziehen(vorher, e.felder, her); fokus = neu; fokusI = i; speichern(); p.remove(); zeichne();
      };
    });
  }

  /* Tafelbilder: die ganze Anordnung samt Inhalt der Felder (Blatt, Thema, Aktivierung …) je Klasse unter einem Namen sichern
     und mit einem Tipp wieder aufrufen. Liegen in einst „tafelbilder“ – gehen beim Teilen „mit Einrichtung“ mit. */
  const TB = () => einst("tafelbilder", { liste: [] });
  const EINST_NAME = { arbeit: "arbeitsform" }; // Werkzeug, dessen Einstellungen unter anderem Namen liegen
  const feldSchluessel = felder => [...new Set(felder.map((w, i) => { const n = felder.slice(0, i).filter(x => x === w).length, b = EINST_NAME[w] || w; return n ? b + (n + 1) : b; }))];
  const kopie = o => JSON.parse(JSON.stringify(o ?? {}));
  function tbSichern(name) {
    const e = E(), felder = belegung(e), ein = {};
    feldSchluessel(felder).forEach(k => { ein[k] = kopie(einst(k, {})); });
    TB().liste.push({ id: Math.random().toString(36).slice(2, 9), name, art: e.art, felder, teil: kopie(e.teil?.[e.art] || null), einst: ein });
    speichern();
  }
  function tbLaden(id) {
    const t = TB().liste.find(x => x.id === id); if (!t) return;
    /* beschriebene Tafelseiten, die in keinem Tafelbild stecken, gingen sonst verloren: sie bleiben hinter den gesicherten Seiten */
    const gesichert = new Set(TB().liste.flatMap(x => Object.values(x.einst || {}).flatMap(o => Array.isArray(o?.seiten) ? o.seiten.map(s => s.id) : [])));
    const e = E(); e.art = t.art; e.felder = [...t.felder];
    if (t.teil) (e.teil ||= {})[t.art] = kopie(t.teil); else if (e.teil) delete e.teil[t.art];
    for (const [k, v] of Object.entries(t.einst || {})) { 
      const o = einst(k, {}), behalten = /^brett\d*$/.test(k) ? (o.seiten || []).filter(s => !gesichert.has(s.id) && KL.stift?.hat("brett:" + s.id)) : [];
      Object.keys(o).forEach(x => delete o[x]); Object.assign(o, kopie(v)); if (behalten.length) o.seiten = [...(o.seiten || []), ...behalten];
    }
    speichern(); $(".kw-pop")?.remove();
    if (KL.aktiv === "raster" && el) { zeichne(); dispatchEvent(new Event("resize")); } else KL.geh("#/klasse/raster");
  }
  const tbHtml = () => { const l = TB().liste; return `<div class="kw-pop-titel kw-tb-titel">Tafelbilder</div><div class="kw-tb-liste">
    ${l.map(t => `<span class="kw-tb"><button data-tb="${esc(t.id)}" data-tip="${esc(ARTEN[t.art]?.name || "")}">${esc(t.name)}</button><button data-tbx="${esc(t.id)}" aria-label="Löschen" data-tip="Löschen">${ic("M6 6l12 12M18 6 6 18")}</button></span>`).join("")}
    <button class="kw-tb-neu" data-tbneu>${ic("M12 5v14M5 12h14")}${l.length ? "Sichern" : "Aktuelle Tafel sichern"}</button></div>`; };

  /* Auswahl der Anordnung (Knopf in der oberen Leiste) */
  KL.rasterWahl = knopf => {
    const e = E();
    KL.pop(knopf, `<div class="kw-pop-titel">Anordnung</div><div class="kw-ra-arten">${Object.entries(ARTEN).map(([k, a]) =>
      `<button data-a="${k}" class="${e.art === k ? "an" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true">${a.bild}</svg><span>${a.name}</span></button>`).join("")}</div>
      <div class="kw-tb-box">${tbHtml()}</div>`, p => {
      p.classList.add("kw-ra-pop");
      const neu = () => { $(".kw-tb-box", p).innerHTML = tbHtml(); };
      p.onclick = ev => {
        const b = ev.target.closest("[data-a]");
        if (b) { e.art = b.dataset.a; speichern(); p.remove(); if (KL.aktiv === "raster" && el) zeichne(); else KL.geh("#/klasse/raster"); return; }
        const t = ev.target.closest("[data-tb]"); if (t) return tbLaden(t.dataset.tb);
        const x = ev.target.closest("[data-tbx]"); if (x) {
          if (!x.classList.contains("sicher")) { x.classList.add("sicher"); x.textContent = "Löschen?"; return; }
          const l = TB().liste; l.splice(l.findIndex(y => y.id === x.dataset.tbx), 1); speichern(); return neu(); }
        if (ev.target.closest("[data-tbneu]")) {
          const k = ev.target.closest("[data-tbneu]"), f = document.createElement("input");
          f.className = "kw-tb-name"; f.value = "Tafelbild " + (TB().liste.length + 1); f.maxLength = 40;
          k.replaceWith(f); f.focus(); f.select();
          let fertigt = false; const fertig = ok => { if (fertigt) return; fertigt = true; if (ok && f.value.trim()) tbSichern(f.value.trim()); neu(); };
          f.onkeydown = ev2 => { ev2.stopPropagation(); if (ev2.key === "Enter") fertig(true); if (ev2.key === "Escape") fertig(false); };
          f.onblur = () => fertig(true);
        }
      };
    });
  };
  KL.rasterBild = () => { const a = ARTEN[E().art] || ARTEN.zwei; return `<svg viewBox="0 0 24 24" aria-hidden="true" class="voll">${a.bild}</svg>`; };
  /* welche Werkzeuge gerade zu sehen sind und wer die Tasten bekommt */
  KL.inRaster = w => !!el && offen.includes(w);
  KL.rasterFokus = () => fokus;
  KL.tastenFuer = w => KL.aktiv === w || (KL.aktiv === "raster" && fokus === w);

  KL.werkzeug("raster", {
    name: "Anordnung", ic: '<rect x="3.5" y="4" width="7.5" height="7" rx="1.5"/><rect x="13" y="4" width="7.5" height="7" rx="1.5"/><rect x="3.5" y="13" width="7.5" height="7" rx="1.5"/><rect x="13" y="13" width="7.5" height="7" rx="1.5"/>',
    zeige(seite) { el = seite; zeichne(); },
    weg() { aufraeumen(); beob?.disconnect(); beob = null; el = null; },
  });
})();
