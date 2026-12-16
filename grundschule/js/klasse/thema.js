/* Klassenwerkzeug Thema: die Tafelfolien eines Themas (Kindertext, Bilder, Merksätze, Versuche, Wörter) in einem Feld der Tafel –
   allein oder in der Anordnung, auch mehrfach. Folien kommen aus js/tafel.js (Tafel.folienAus), Inhalte bleiben auf der Themenseite.
   Aus der Tafelansicht eines Themas: „Ins Tafeltool legen“. Auswahl je Klasse (einst „thema“, weitere Felder „thema2“ …).
   Tasten: →/← nächste/vorige Folie. Plan: plan/TAFELTOOL_PLAN.md, Abschnitt 5. */
(() => {
  const { $, $$, ic, esc, einst, speichern } = KL;
  const FACH = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const alle = new Map();
  let index = null, laden = null, zuletzt = "";
  const cache = new Map();

  const vorbereiten = () => laden ||= fetch("daten/index.json").then(r => r.json()).then(d => { index = d; window.Tafel?.cssLaden(); });
  const holen = async (fach, id) => {
    const k = fach + "/" + id;
    if (!cache.has(k)) cache.set(k, fetch(`daten/themen/${fach}/${id}.json`).then(r => { if (!r.ok) throw 0; return r.json(); }));
    return cache.get(k);
  };

  function Instanz(el, nr) {
    const E = () => einst(nr ? "thema" + (nr + 1) : "thema", { fach: "", id: "", i: 0 });
    let folien = [], t = null, ro = null, roT = 0;
    const I = { el };

    function wahl() {
      const faecher = Object.keys(FACH).map(f => [f, index.filter(x => x.fach === f).sort((a, b) => a.titel.localeCompare(b.titel, "de"))]).filter(x => x[1].length);
      el.innerHTML = `<div class="kla-wahl"><h2>Thema wählen</h2>
        <input class="kla-such" placeholder="Suchen …" autocomplete="off" spellcheck="false">
        <div class="kla-liste">${faecher.map(([f, l]) => `<details data-f="${f}"${zuletzt === f ? " open" : ""}><summary>${esc(FACH[f])}<small>${l.length}</small></summary>
          <div>${l.map(x => `<button data-fach="${f}" data-id="${esc(x.id)}" data-s="${esc(norm(x.titel + " " + (x.kurz || "")))}"><b>${esc(x.titel)}</b><small>${x.klassen?.length ? "Kl. " + x.klassen.join("/") : ""}</small></button>`).join("")}</div></details>`).join("")}</div></div>`;
      const such = $(".kla-such", el);
      such.oninput = () => { const q = norm(such.value.trim());
        $$("details", el).forEach(d => { let n = 0; $$("button", d).forEach(b => { const ja = !q || b.dataset.s.includes(q); b.hidden = !ja; n += ja; }); d.hidden = !n; if (q) d.open = n > 0; }); };
      such.onkeydown = ev => ev.stopPropagation();
      $(".kla-liste", el).onclick = ev => {
        const b = ev.target.closest("[data-id]"); if (!b) return;
        zuletzt = b.dataset.fach; Object.assign(E(), { fach: b.dataset.fach, id: b.dataset.id, i: 0, art: "", nr: 0 }); speichern(); laden_();
      };
    }

    async function laden_() {
      const e = E();
      if (!e.fach || !e.id) return wahl();
      try { t = await holen(e.fach, e.id); } catch { e.id = ""; return wahl(); }
      if (!alle.has(el)) return;
      folien = window.Tafel.folienAus(t);
      /* aus der Tafelansicht: Folienart + Nummer → Index */
      if (e.art) { const l = folien.map((f, i) => [f, i]).filter(([f]) => f.art === e.art); e.i = (l[e.nr || 0] || l[0] || [0, 0])[1]; delete e.art; delete e.nr; speichern(); }
      zeichne();
    }

    function zeichne() {
      const e = E(), arten = [...new Set(folien.map(f => f.art))];
      e.i = Math.max(0, Math.min(folien.length - 1, e.i || 0));
      el.innerHTML = `<div class="kw-werk kw-thema">
        <div class="kw-buehne"><div class="tf-folie"></div></div>
        <div class="kw-dock">
          <button class="kw-rund" data-t="zurueck" data-tip="Vorige Folie (←)">${ic("M15 5l-7 7 7 7")}</button>
          <span class="kw-bl-stand"></span>
          <button class="kw-rund" data-t="vor" data-tip="Nächste Folie (→)">${ic("M9 5l7 7-7 7")}</button>
          ${arten.length > 1 ? `<div class="kw-seg klein kw-th-arten">${arten.map(a => `<button data-art="${a}">${esc(Tafel.ARTEN[a] || a)}</button>`).join("")}</div>` : ""}
          <button class="kw-rund leise" data-t="wahl" data-tip="Anderes Thema">${ic("M4 6h16M4 12h16M4 18h10")}</button>
        </div></div>`;
      $(".kw-dock", el).onclick = ev => {
        const a = ev.target.closest("[data-art]")?.dataset.art, k = ev.target.closest("[data-t]")?.dataset.t;
        if (a) gehe(folien.findIndex(f => f.art === a));
        else if (k === "vor") gehe(E().i + 1); else if (k === "zurueck") gehe(E().i - 1);
        else if (k === "wahl") { zuletzt = E().fach; E().id = ""; speichern(); wahl(); }
      };
      folie();
    }
    function folie() {
      const e = E(), fo = folien[e.i], box = $(".tf-folie", el); if (!fo || !box) return;
      box.className = `tf-folie tf-f-${fo.art} kw-stift-ziel`;
      box.dataset.stiftK = `thema:${e.fach}/${e.id}:${e.i}`;
      box.innerHTML = `<div class="tf-inhalt">${fo.html}</div>`;
      $(".kw-bl-stand", el).textContent = `${e.i + 1} / ${folien.length}`;
      $('[data-t="zurueck"]', el).disabled = e.i <= 0; $('[data-t="vor"]', el).disabled = e.i >= folien.length - 1;
      $$("[data-art]", el).forEach(b => b.classList.toggle("an", b.dataset.art === fo.art));
      passen();
      $$("img", box).forEach(im => im.complete || im.addEventListener("load", passen, { once: true }));
    }
    const passen = () => { const box = $(".tf-folie", el), fo = folien[E().i]; if (box && fo && fo.art !== "bild" && fo.art !== "titel") requestAnimationFrame(() => Tafel.einpassen(box)); };
    function gehe(i) { if (i < 0 || i >= folien.length || i === E().i) return; E().i = i; speichern(); folie(); }

    I.taste = ev => {
      if (!folien.length || !$(".tf-folie", el)) return false;
      if (ev.key === "ArrowRight" || ev.key === "PageDown") { gehe(E().i + 1); return true; }
      if (ev.key === "ArrowLeft" || ev.key === "PageUp") { gehe(E().i - 1); return true; }
      return false;
    };
    I.start = () => {
      el.innerHTML = `<div class="kw-leer"><b>Themen werden geladen …</b></div>`;
      vorbereiten().then(() => { if (!alle.has(el)) return; laden_(); ro?.disconnect(); let alt = "";
        ro = new ResizeObserver(() => { const r = el.getBoundingClientRect(), k = Math.round(r.width / 8) + "x" + Math.round(r.height / 8); if (k === alt) return; alt = k; clearTimeout(roT); roT = setTimeout(passen, 120); });
        ro.observe(el); })
        .catch(() => { laden = null; if (alle.has(el)) el.innerHTML = `<div class="kw-leer"><b>Die Themen konnten nicht geladen werden.</b></div>`; });
    };
    I.weg = () => { ro?.disconnect(); clearTimeout(roT); };
    return I;
  }

  function fokusInstanz() {
    if (KL.aktiv === "thema") return [...alle.values()][0];
    if (KL.aktiv !== "raster") return null;
    return [...alle.values()].find(i => i.el.closest(".kw-feld")?.classList.contains("fokus"));
  }
  addEventListener("keydown", ev => {
    if (!alle.size || !/^#\/klasse/.test(location.hash) || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if ($(".kw-ov") || $(".kw-pop")) return;
    const i = fokusInstanz(); if (i?.taste(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  KL.werkzeug("thema", {
    name: "Thema", ic: "M4 5h16v11H4zM9 20l3-4 3 4M8 9h8M8 12h5", mehrfach: true,
    tasten: [["→ / ←", "Nächste / vorige Folie"]],
    zeige(seite, ctx) {
      for (const [f, i] of alle) if (!f.isConnected || f === seite) { i.weg(); alle.delete(f); }
      const i = Instanz(seite, ctx?.nr || 0); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
