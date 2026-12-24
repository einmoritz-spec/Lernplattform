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
      js("js/kl-figuren.js", window.KLFig), js("js/kl-tafel.js", window.KLTafel)]);
  }
  const mitTafel = e => e.tafel || e.kinder?.length;

  function wahl() {
    window.KLTafel?.schliesse();
    const kats = daten.kategorien.map(k => [k, daten.eintraege.filter(e => e.kategorie === k.id && mitTafel(e))]).filter(x => x[1].length);
    el.innerHTML = `<div class="kla-wahl"><h2>Aktivierung wählen</h2>
      <input class="kla-such" placeholder="Suchen …" autocomplete="off" spellcheck="false">
      <div class="kla-liste">${kats.map(([k, l]) => `<details style="--kl:${esc(k.farbe)}"${zuletztOffen === k.id ? " open" : ""} data-kat="${esc(k.id)}"><summary>${esc(k.name)}<small>${l.length}</small></summary>
        <div>${l.map(e => `<button data-e="${esc(e.id)}" data-s="${esc(norm(e.titel + " " + e.unter))}" class="w-${e.wirkung}"><i class="kl-punkt w-${e.wirkung}"></i><b>${esc(e.titel)}</b><small>${esc(e.dauer)} Min.</small></button>`).join("")}</div></details>`).join("")}</div></div>`;
    const such = $(".kla-such", el);
    such.oninput = () => { const q = norm(such.value.trim());
      $$("details", el).forEach(d => { let n = 0; $$("button", d).forEach(b => { const ja = !q || b.dataset.s.includes(q); b.hidden = !ja; n += ja; }); d.hidden = !n; if (q) d.open = n > 0; }); };
    such.onkeydown = ev => ev.stopPropagation();
    $(".kla-liste", el).onclick = ev => { const b = ev.target.closest("[data-e]"); if (!b) return; zuletztOffen = b.closest("details").dataset.kat; E().eintrag = b.dataset.e; speichern(); zeichne(); };
  }
  function zeichne() {
    if (!el) return;
    const e = daten.eintraege.find(x => x.id === E().eintrag && mitTafel(x));
    if (!e) return wahl();
    el.innerHTML = `<div class="kla-rahmen"></div>`;
    KLTafel.oeffne(e, { in: $(".kla-rahmen", el), wechseln: wahl });
  }

  KL.werkzeug("aktiv", {
    name: "Aktivierung", ic: '<circle cx="12" cy="5" r="2.2"/><path d="M12 8v7M12 10l-5-3M12 10l5-3M12 15l-3.5 6M12 15l3.5 6"/>',
    tasten: [["Leertaste", "Weiter"], ["→ / ←", "Vor / zurück"], ["1 – 9", "Ansicht wechseln"]],
    zeige(seite) {
      el = seite; el.classList.add("kla");
      try { const neu = localStorage.getItem("gsp.kl.zurTafel"); if (neu) { E().eintrag = neu; speichern(); localStorage.removeItem("gsp.kl.zurTafel"); } } catch { }
      vorbereiten().then(() => { if (el === seite) zeichne(); }).catch(() => { laden = null; if (el === seite) seite.innerHTML = `<div class="kla-wahl"><h2>Die Aktivierungen konnten nicht geladen werden.</h2></div>`; });
    },
    weg() { window.KLTafel?.schliesse(); el?.classList.remove("kla"); el = null; },
  });
})();
