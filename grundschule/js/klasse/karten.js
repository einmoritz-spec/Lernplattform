/* Klassenwerkzeug Karten: Karten aus dem Druckmaterial (js/druckmaterial.js) einzeln groß an der Tafel, allein oder in der Anordnung.
   Gibt es nur mit Zugangscode. Tippen, Leertaste oder → zeigt die nächste Karte, Mischen zieht ohne Wiederholung, „Alle Karten“ zeigt sie zum Aussuchen.
   Das Druckfenster legt den Satz unter gsp.karten.zurTafel ab. Auswahl je Klasse (einst „karten“, weitere Felder „karten2“ …). Plan: plan/DRUCKMATERIAL.md */
(() => {
  if (!window.Druckmaterial?.frei()) return;
  const { $, ic, esc, einst, speichern } = KL, DM = window.Druckmaterial;
  const alle = new Map(), ICON = "M8 7h11v13H8zM5 16V4h11";
  const mischen = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

  function Instanz(el, nr) {
    const E = () => einst("karten" + (nr ? nr + 1 : ""), { satz: "", i: 0, folge: [] });
    let m = null, ro = null, roT = 0, lauf = 0; const fertig = new Map(), I = { el };
    const folge = () => { const f = E().folge, n = m.karten.length; return Array.isArray(f) && f.length === n && new Set(f).size === n && f.every(x => Number.isInteger(x) && x >= 0 && x < n) ? f : [...Array(n).keys()]; };
    const stelle = () => Math.max(0, Math.min(m.karten.length - 1, E().i | 0));

    function saetze() {
      m = null; const l = DM.liste().filter(x => x.karten?.length);
      el.innerHTML = `<div class="kla-wahl"><h2>Karten wählen</h2><div class="kw-ka-satz">${l.map(x => DM.karte(x).replace("data-druckmaterial=", "data-satz=").replace(/<small>.*<\/small>/, `<small>${x.karten.length} Karten</small>`)).join("")}</div></div>`;
      $(".kla-wahl", el).onclick = ev => { const k = ev.target.closest("[data-satz]"); if (k) nimm(k.dataset.satz); };
    }
    function nimm(id) { fertig.clear(); Object.assign(E(), { satz: id, i: 0, folge: [] }); speichern(); zeichne(); }
    function dock(raster) {
      const gemischt = E().folge?.length > 0;
      return `<div class="kw-dock">
        ${raster ? "" : `<button class="kw-rund" data-t="zurueck" data-tip="Vorige Karte (←)" aria-label="Vorige Karte">${ic("M15 5l-7 7 7 7")}</button><span class="kw-ka-zahl"></span>
        <button class="kw-rund" data-t="vor" data-tip="Nächste Karte (→)" aria-label="Nächste Karte">${ic("M9 5l7 7-7 7")}</button>
        <button class="kw-rund leise${gemischt ? " an" : ""}" data-t="mischen" data-tip="Mischen" aria-label="Mischen" aria-pressed="${gemischt}">${ic("M4 7h3.5c3.5 0 5.5 10 9 10H20M17.5 14.5L20 17l-2.5 2.5M4 17h3.5c1.3 0 2.4-1.4 3.4-3.2M13.1 10.2c1-1.8 2.1-3.2 3.4-3.2H20M17.5 4.5L20 7l-2.5 2.5")}</button>`}
        <button class="kw-rund leise${raster ? " an" : ""}" data-t="alle" data-tip="Alle Karten" aria-label="Alle Karten">${ic("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z")}</button>
        <button class="kw-rund leise" data-t="saetze" data-tip="Andere Karten" aria-label="Andere Karten">${ic(ICON)}</button></div>`;
    }
    function zeichne() {
      m = DM.finde(E().satz); if (!m?.karten?.length) return saetze();
      el.innerHTML = `<div class="kw-werk kw-ka"><div class="kw-buehne"></div>${dock(false)}</div>`;
      $(".kw-buehne", el).onclick = () => { if (!KL.stift?.zeichnet) weiter(1); };
      $(".kw-dock", el).onclick = tippen; zeige();
    }
    function raster() {
      const jetzt = folge()[stelle()];
      /* Ausschnitt aus der kleinen Vorschau der Seite */
      const klein = ([s, x0, y0, x1, y1]) => { const b = x1 - x0, h = y1 - y0, [B, H] = m.mass[s]; return `<span style="aspect-ratio:${B * b}/${H * h}"><img alt="" loading="lazy" src="${DM.bild(m, s)}" style="width:${100 / b}%;left:${-x0 / b * 100}%;top:${-y0 / h * 100}%"></span>`; };
      el.innerHTML = `<div class="kw-werk kw-ka"><div class="kw-ka-alle">${m.karten.map((k, i) => `<button data-i="${i}" class="${i === jetzt ? "an" : ""}" aria-label="Karte ${i + 1}">${klein(k)}</button>`).join("")}</div>${dock(true)}</div>`;
      $(".kw-ka-alle", el).onclick = ev => { const b = ev.target.closest("[data-i]"); if (!b) return; E().i = folge().indexOf(+b.dataset.i); speichern(); zeichne(); };
      $(".kw-dock", el).onclick = tippen;
    }
    function tippen(ev) {
      const t = ev.target.closest("[data-t]")?.dataset.t;
      if (t === "vor" || t === "zurueck") weiter(t === "vor" ? 1 : -1);
      else if (t === "mischen") { const e = E(); if (e.folge?.length) { e.i = folge()[stelle()]; e.folge = []; } else { e.folge = mischen([...m.karten.keys()]); e.i = 0; } speichern(); zeichne(); }
      else if (t === "alle") $(".kw-ka-alle", el) ? zeichne() : raster();
      else if (t === "saetze") { E().satz = ""; speichern(); saetze(); }
    }
    function weiter(d) { const n = m.karten.length, j = stelle() + d; E().i = (j + n) % n; speichern(); zeige(); }
    /* Karte in der Größe der Bühne rendern; die nächste wird schon vorbereitet */
    function malen(k) {
      const bu = $(".kw-buehne", el), f = Math.min(2, devicePixelRatio || 1), b = Math.round(bu.clientWidth * .97), h = Math.round(bu.clientHeight * .97), s = [m.id, k, b, h].join();
      if (!fertig.has(s)) { const p = DM.kartenbild(m, k, b * f, h * f).then(c => { c.style.width = c.width / f + "px"; c.style.height = c.height / f + "px"; return c; }); fertig.set(s, p); p.catch(() => fertig.delete(s)); while (fertig.size > 4) fertig.delete(fertig.keys().next().value); }
      return fertig.get(s);
    }
    async function zeige() {
      const bu = $(".kw-buehne", el), mein = ++lauf; if (!bu || !bu.clientWidth || !bu.clientHeight) return;
      const f = folge(), i = stelle(), z = $(".kw-ka-zahl", el); if (z) z.textContent = `${i + 1} von ${f.length}`;
      const warte = setTimeout(() => { if (mein === lauf && !bu.firstElementChild) bu.innerHTML = `<div class="kw-leer"><b>Karte wird geladen …</b></div>`; }, 250);
      try {
        const c = await malen(f[i]); clearTimeout(warte); if (mein !== lauf || !bu.isConnected) return;
        bu.replaceChildren(c); malen(f[(i + 1) % f.length]).catch(() => { });
      } catch (e) {
        clearTimeout(warte); if (mein !== lauf || !bu.isConnected) return; console.error(e);
        bu.innerHTML = `<div class="kw-leer"><b>${navigator.onLine === false ? "Ohne Internet gehen die Karten nicht." : "Die Karte ließ sich nicht laden."}</b><button class="kw-knopf leise">Noch einmal versuchen</button></div>`;
        $("button", bu).onclick = ev => { ev.stopPropagation(); bu.innerHTML = ""; zeige(); };
      }
    }
    I.taste = ev => {
      if (!m || $(".kw-ka-alle", el)) return false;
      if (ev.key === "ArrowRight" || ev.key === " ") { if (ev.key === " " && ev.target.closest?.("button, a")) return false; weiter(1); return true; }
      if (ev.key === "ArrowLeft") { weiter(-1); return true; }
      return false;
    };
    I.start = async () => {
      el.innerHTML = `<div class="kw-leer"><b>Karten werden geladen …</b></div>`;
      const l = await DM.daten(); if (alle.get(el) !== I) return;
      if (!l.length) { el.innerHTML = `<div class="kw-leer"><b>Die Karten konnten nicht geladen werden.</b><button class="kw-knopf leise">Noch einmal versuchen</button></div>`; $("button", el).onclick = I.start; return; }
      try { const neu = !nr && localStorage.getItem("gsp.karten.zurTafel"); if (neu) { localStorage.removeItem("gsp.karten.zurTafel"); Object.assign(E(), { satz: neu, i: 0, folge: [] }); speichern(); } } catch { }
      zeichne(); ro?.disconnect(); ro = new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(() => { if ($(".kw-buehne", el)) zeige(); }, 120); }); ro.observe(el);
    };
    I.weg = () => { lauf++; ro?.disconnect(); clearTimeout(roT); fertig.clear(); };
    return I;
  }

  function fokusInstanz() {
    if (KL.aktiv === "karten") return [...alle.values()].find(i => i.el.isConnected);
    if (KL.aktiv !== "raster") return null;
    return [...alle.values()].find(i => i.el.closest(".kw-feld")?.classList.contains("fokus"));
  }
  addEventListener("keydown", ev => {
    if (!alle.size || !/^#\/klasse/.test(location.hash) || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if ($(".kw-ov") || $(".kw-pop") || $(".overlay:not([hidden])")) return;
    const i = fokusInstanz(); if (i?.taste(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  KL.werkzeug("karten", {
    name: "Karten", ic: ICON, mehrfach: true, tasten: [["→ / Leertaste", "Nächste Karte"], ["←", "Vorige Karte"]],
    zeige(seite, ctx) {
      for (const [e, i] of alle) if (!e.isConnected || e === seite) { i.weg(); alle.delete(e); }
      const i = Instanz(seite, ctx?.nr || 0); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
