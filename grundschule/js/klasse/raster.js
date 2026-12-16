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
  const waehlbar = () => KL.REIHE.filter(w => !NICHT.has(w));

  let el = null, offen = [], fokus = null;
  const IC_GROSS = "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5";

  /* Belegung passend zur Anordnung: vorhandene bleiben, fehlende nach Vorrang auffüllen */
  function belegung(e) {
    const n = ARTEN[e.art]?.n || 2;
    const f = (e.felder || []).filter(w => W[w] && !NICHT.has(w)).filter((w, i, l) => l.indexOf(w) === i).slice(0, n);
    for (const w of [...VORRANG, ...waehlbar()]) { if (f.length >= n) break; if (!f.includes(w) && W[w]) f.push(w); }
    return f;
  }
  /* „bleibt“-Werkzeuge (Ampel mit Mikrofon) laufen weiter, wenn sie in der neuen Anordnung wieder vorkommen */
  function aufraeumen(bleiben = []) { offen.forEach(w => { if (!(W[w]?.bleibt && bleiben.includes(w))) W[w]?.weg?.(); }); offen = []; }

  function zeichne() {
    const e = E(); if (!ARTEN[e.art]) e.art = { "2": "zwei", "2u": "unter", "3": "drei", "4": "vier" }[e.art] || "zwei";
    const a = ARTEN[e.art]; e.felder = belegung(e);
    aufraeumen(e.felder);
    if (!e.felder.includes(fokus)) fokus = e.felder[0];
    el.innerHTML = `<div class="kw-ra-raster art-${e.art}" style="grid-template-columns:${a.cols};grid-template-rows:${a.rows};grid-template-areas:${a.areas.join(" ")}">
      ${e.felder.map((w, i) => `<section class="kw-feld ${w === fokus ? "fokus" : ""}" data-w="${w}" style="grid-area:${FELD[i]}">
        <div class="kw-feld-kopf">
          <button class="kw-feld-wahl" data-i="${i}" id="kwFeld${i}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${esc(W[w].name)}</span>${ic("M7 10l5 5 5-5", ' class="pf"')}</button>
          <a class="kw-feld-gross" href="#/klasse/${w}" data-tip="Groß zeigen">${ic(IC_GROSS)}</a>
        </div>
        <div class="kw-feld-inhalt"></div></section>`).join("")}</div>`;
    e.felder.forEach((w, i) => {
      const inhalt = $(`.kw-feld[data-w="${w}"] .kw-feld-inhalt`, el);
      W[w].zeige(inhalt, { klasse: KL.klasse(), c: null, feld: true });
      offen.push(w);
    });
    /* Fokus: das zuletzt angefasste Feld bekommt Tasten und zeigt seine Bedienung */
    $(".kw-ra-raster", el).addEventListener("pointerdown", ev => {
      const f = ev.target.closest(".kw-feld"); if (!f) return;
      if (ev.pointerType === "touch") { $$(".kw-feld.tipp", el).forEach(x => x !== f && x.classList.remove("tipp")); f.classList.add("tipp"); clearTimeout(f._t); f._t = setTimeout(() => f.classList.remove("tipp"), 5000); }
      if (f.dataset.w === fokus) return;
      fokus = f.dataset.w; $$(".kw-feld", el).forEach(x => x.classList.toggle("fokus", x === f));
    }, true);
    $$(".kw-feld-wahl", el).forEach(b => b.onclick = () => wahl(b, +b.dataset.i));
    KL.timerChip(); KL.obenNeu?.();
  }

  /* Werkzeug eines Feldes wechseln; ein schon gezeigtes Werkzeug tauscht den Platz */
  function wahl(knopf, i) {
    const e = E();
    KL.pop(knopf, `<div class="kw-fw-liste">${waehlbar().map(w => `<button data-w="${w}" class="${e.felder[i] === w ? "an" : ""}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${esc(W[w].name)}</span>${e.felder.includes(w) && e.felder[i] !== w ? `<small>tauschen</small>` : ""}</button>`).join("")}</div>`, p => {
      p.classList.add("kw-fw-pop");
      p.onclick = ev => {
        const b = ev.target.closest("[data-w]"); if (!b) return;
        const neu = b.dataset.w, alt = e.felder[i], j = e.felder.indexOf(neu);
        if (j >= 0) e.felder[j] = alt;
        e.felder[i] = neu; fokus = neu; speichern(); p.remove(); zeichne();
      };
    });
  }

  /* Auswahl der Anordnung (Knopf in der oberen Leiste) */
  KL.rasterWahl = knopf => {
    const e = E();
    KL.pop(knopf, `<div class="kw-pop-titel">Anordnung</div><div class="kw-ra-arten">${Object.entries(ARTEN).map(([k, a]) =>
      `<button data-a="${k}" class="${e.art === k ? "an" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true">${a.bild}</svg><span>${a.name}</span></button>`).join("")}</div>`, p => {
      p.classList.add("kw-ra-pop");
      p.onclick = ev => { const b = ev.target.closest("[data-a]"); if (!b) return; e.art = b.dataset.a; speichern(); p.remove(); zeichne(); };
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
    weg() { aufraeumen(); el = null; },
  });
})();
