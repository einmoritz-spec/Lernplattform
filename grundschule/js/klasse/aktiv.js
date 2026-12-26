/* Klassenwerkzeug Aktivierung: eine Idee aus dem Klassenleben (Spiel, Bewegungspause, Ritual …) mit ihrer Tafelansicht –
   allein oder als Feld in der Anordnung. Auswahl je Klasse gespeichert (einst „aktiv“). Daten: daten/klassenleben.json,
   Ansicht: js/kl-tafel.js (eingebettet). Aus der Detailkarte im Klassenleben kommt man mit „Ins Tafeltool“ direkt hierher. */
(() => {
  const { $, $$, ic, esc, einst, speichern } = KL;
  const E = () => einst("aktiv", { eintrag: "" });
  let el = null, daten = null, laden = null, zuletztOffen = null;
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function vorbereiten() {
    const teil = (tag, attr) => new Promise((ok, fehl) => { const x = document.createElement(tag); Object.assign(x, attr); x.onload = ok; x.onerror = fehl; document.head.append(x); });
    const css = h => document.querySelector(`link[href="${h}"]`) ? null : teil("link", { rel: "stylesheet", href: h });
    const js = (s, da) => da ? null : teil("script", { src: s });
    return laden ||= Promise.all([fetch("daten/klassenleben.json").then(r => r.json()).then(d => { daten = d; }), css("css/klassenleben.css"), css("css/kl-tafel.css"),
      js("js/kl-figuren.js", window.KLFig), js("js/kl-tafel.js", window.KLTafel)]).then(() => KLTafel.bereit);
  }
  const mitTafel = e => e.tafel || e.kinder?.length;
  const WIRK = { aktivierend: "Wach", konzentrierend: "Konzentriert", beruhigend: "Ruhig" };
  const WERKZEUG = ic('<rect x="3.5" y="4.5" width="17" height="12" rx="1.6"/><path d="M8.5 20h7M10.5 8l4 2.5-4 2.5z"/>'), WUERFEL = ic('<path d="M4 7h3.5c3.5 0 5.5 10 9 10H20M17.5 14.5L20 17l-2.5 2.5"/><path d="M4 17h3.5c1.3 0 2.4-1.4 3.4-3.2M13.1 10.2c1-1.8 2.1-3.2 3.4-3.2H20M17.5 4.5L20 7l-2.5 2.5"/>');
  const F = { kurz: false, wirkung: "", ohne: false };   // Filter der Auswahl, gelten bis zum Neuladen
  const zuletzt = () => (E().zuletzt ||= []);
  function nimm(id) { E().eintrag = id; E().zuletzt = [id, ...zuletzt().filter(x => x !== id)].slice(0, 6); speichern(); zeichne(); }

  function wahl() {
    window.KLTafel?.schliesse();
    const alle = daten.eintraege.filter(mitTafel);
    const knopf = e => `<button data-e="${esc(e.id)}" class="w-${e.wirkung}"><i class="kl-punkt w-${e.wirkung}"></i><span><b>${esc(e.titel)}${e.tafel ? `<i class="kla-wz" title="mit eigenem Werkzeug">${WERKZEUG}</i>` : ""}</b><em>${esc(e.kurz)}</em></span><small>${esc(e.dauer)} Min.</small></button>`;
    el.innerHTML = `<div class="kla-wahl"><div class="kla-kopf"><h2>Spiele, Rituale, Einstiege</h2><input class="kla-such" placeholder="Suchen …" autocomplete="off" spellcheck="false" aria-label="Suchen"></div>
      <div class="kla-filter"><button data-f="kurz">bis 5 Min.</button>${Object.entries(WIRK).map(([w, n]) => `<button data-f="wirkung" data-w="${w}"><i class="kl-punkt w-${w}"></i>${n}</button>`).join("")}<button data-f="ohne">ohne Material</button><button class="zufall" data-zufall>${WUERFEL}Zufall</button></div>
      <div class="kla-liste"></div></div>`;
    const such = $(".kla-such", el);
    const treffer = () => { const w = norm(such.value.trim()).split(/\s+/).filter(Boolean);
      return alle.filter(e => (!F.kurz || e.dmin <= 5) && (!F.wirkung || e.wirkung === F.wirkung) && (!F.ohne || e.ohneMaterial) && w.every(x => norm(e.titel + " " + e.unter + " " + e.kurz).includes(x))); };
    const malen = () => {
      const l = treffer(), sucht = !!such.value.trim(), offen = new Set($$("details[open]", el).map(d => d.dataset.kat)); if (zuletztOffen) offen.add(zuletztOffen);
      const letzte = sucht ? [] : zuletzt().map(id => l.find(e => e.id === id)).filter(Boolean);
      const kats = daten.kategorien.map(k => [k, l.filter(e => e.kategorie === k.id || (e.auch || []).some(a => a[0] === k.id))]).filter(x => x[1].length);
      $(".kla-liste", el).innerHTML = (letzte.length ? `<section><h3>Zuletzt</h3><div>${letzte.map(knopf).join("")}</div></section>` : "")
        + (sucht ? `<section><div>${l.map(knopf).join("")}</div></section>` : kats.map(([k, x]) => `<details style="--kl:${esc(k.farbe)}"${offen.has(k.id) ? " open" : ""} data-kat="${esc(k.id)}"><summary>${esc(k.name)}<small>${x.length}</small></summary><div>${x.map(knopf).join("")}</div></details>`).join(""))
        + (l.length ? "" : `<p class="kla-nichts">Nichts gefunden.</p>`);
      $$("[data-f]", el).forEach(b => b.classList.toggle("an", b.dataset.f === "wirkung" ? F.wirkung === b.dataset.w : F[b.dataset.f]));
      $("[data-zufall]", el).disabled = !l.length;
    };
    such.oninput = malen;
    such.onkeydown = ev => ev.stopPropagation();
    $(".kla-filter", el).onclick = ev => {
      if (ev.target.closest("[data-zufall]")) { const l = treffer(); if (l.length) nimm(l[Math.floor(Math.random() * l.length)].id); return; }
      const b = ev.target.closest("[data-f]"); if (!b) return;
      if (b.dataset.f === "wirkung") F.wirkung = F.wirkung === b.dataset.w ? "" : b.dataset.w; else F[b.dataset.f] = !F[b.dataset.f];
      malen();
    };
    $(".kla-liste", el).onclick = ev => { const b = ev.target.closest("[data-e]"); if (!b) return; zuletztOffen = b.closest("details")?.dataset.kat || null; nimm(b.dataset.e); };
    malen();
  }
  function zeichne() {
    if (!el) return;
    const e = daten.eintraege.find(x => x.id === E().eintrag && mitTafel(x));
    if (!e) return wahl();
    el.innerHTML = `<div class="kla-rahmen"></div>`;
    KLTafel.oeffne(e, { in: $(".kla-rahmen", el), wechseln: wahl });
  }

  KL.werkzeug("aktiv", {
    name: "Spiele und Rituale", ic: '<circle cx="12" cy="5" r="2.2"/><path d="M12 8v7M12 10l-5-3M12 10l5-3M12 15l-3.5 6M12 15l3.5 6"/>',
    tasten: [["Leertaste", "Weiter"], ["→ / ←", "Vor / zurück"], ["1 – 9", "Ansicht wechseln"]],
    zeige(seite) {
      el = seite; el.classList.add("kla");
      try { const neu = localStorage.getItem("gsp.kl.zurTafel"); if (neu) { E().eintrag = neu; E().zuletzt = [neu, ...zuletzt().filter(x => x !== neu)].slice(0, 6); speichern(); localStorage.removeItem("gsp.kl.zurTafel"); } } catch { }
      vorbereiten().then(() => { if (el === seite) zeichne(); }).catch(() => { laden = null; if (el === seite) seite.innerHTML = `<div class="kla-wahl"><h2>Die Aktivierungen konnten nicht geladen werden.</h2></div>`; });
    },
    weg() { window.KLTafel?.schliesse(); el?.classList.remove("kla"); el = null; },
  });
})();
