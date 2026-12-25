/* Klassenwerkzeug Film: kurze Filme von Terra X groß an der Tafel – allein oder in der Anordnung, auch mehrfach (Auswahl und Player: js/filme.js).
   Leertaste oder Tippen startet und hält an, ←/→ springen fünf Sekunden. Hält der Film an, lässt sich mit dem Stift auf das Bild zeichnen:
   Die Striche hängen am Film und an der Sekunde und sind weg, solange er läuft. „Standbild“ macht aus der Stelle ein Bild in der Tafelkarte „Bild“.
   Auswahl je Klasse (einst „film“, weitere Felder „film2“ …). Plan: plan/FILME.md */
(() => {
  const { $, $$, ic, esc, einst, speichern } = KL;
  const F = () => window.Filme;
  const alle = new Map(), stand = new Map();   // stand: Film → Stelle, damit er nach einem Umbau der Tafel dort weitergeht
  const ANSEHEN = 6, BILD = "M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4";

  function Instanz(el, nr) {
    const schl = nr ? "film" + (nr + 1) : "film";
    const E = () => einst(schl, { film: "", sek: 0, quelle: "", zuletzt: [] });
    let v = null, ro = null, roT = 0, f = null;
    const I = { el };
    const still = () => { if (v && f) { stand.set(schl + f.id, v.currentTime); v.pause(); } v = null; };

    function wahl() {
      still(); f = null;
      const l = (E().zuletzt || []).map(F().film).filter(Boolean);
      el.innerHTML = `<div class="kla-wahl kw-fi-wahl"><h2>Film wählen</h2>
        <div class="kw-bi-quellen"><button class="kw-knopf" data-t="suchen">${F().IC.film}Alle Filme</button></div>
        ${l.length ? `<h3>Zuletzt an der Tafel</h3><div class="kw-bi-raster">${l.map(x => `<button class="kw-bi-kachel" data-film="${esc(x.id)}"><img alt="" src="${F().poster(x)}"><span>${esc(x.t)}</span></button>`).join("")}</div>`
          : `<p class="kw-bl-nix">Kurze Filme von Terra X, zum Beispiel zu Wetter, Bienen und Strom. Du findest sie auch bei den Themen im Abschnitt „Filme“.</p>`}</div>`;
      el.querySelector(".kla-wahl").onclick = async ev => {
        const k = ev.target.closest("[data-film]"); if (k) return nimm(k.dataset.film);
        if (ev.target.closest("[data-t]")) { const x = await F().waehleFilm(); if (x && el.isConnected) nimm(x.id); }
      };
    }
    function nimm(id) { stand.delete(schl + id); Object.assign(E(), { film: id, sek: 0, quelle: "" }); speichern(); zeichne(); }

    function zeichne() {
      still(); const e = E(); f = F().film(e.film); if (!f) return wahl();
      const zuletzt = [f.id, ...(Array.isArray(e.zuletzt) ? e.zuletzt : []).filter(x => x !== f.id)].slice(0, ANSEHEN);
      if (zuletzt.join() !== (e.zuletzt || []).join()) { e.zuletzt = zuletzt; speichern(); }
      el.innerHTML = `<div class="kw-werk kw-film">
        <div class="kw-buehne"><div class="kw-bi-rahmen kw-stift-ziel"><small class="kw-bi-nachweis">${esc(`${f.von}, ${F().lizenz(f)}`)}</small></div></div>
        <div class="kw-dock">
          <button class="kw-rund" data-t="lauf" data-tip="Abspielen (Leertaste)" aria-label="Abspielen">${ic("M8 5v14l11-7z")}</button>
          <span class="kw-bi-titel">${esc(f.t)}</span>
          ${f.ut ? `<button class="kw-rund leise" data-t="ut" data-tip="Untertitel" aria-label="Untertitel" aria-pressed="false">${ic("M3 5h18v14H3zM7 11h4M13 11h4M7 15h7M16.5 15h.5")}</button>` : ""}
          <button class="kw-rund leise" data-t="bild" data-tip="Standbild: diese Stelle als Bild an die Tafel" aria-label="Standbild">${ic(BILD)}</button>
          ${LPPruefen.adresse(e.quelle) && /^#\/thema\//.test(e.quelle) ? `<a class="kw-rund leise" href="${esc(e.quelle)}" data-tip="Zum Thema" aria-label="Zum Thema">${ic("M14 4h6v6M20 4l-9 9M18 14v5H5V6h5")}</a>` : ""}
          <button class="kw-rund leise" data-t="wahl" data-tip="Anderer Film" aria-label="Anderer Film">${ic("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z")}</button>
        </div></div>`;
      const r = $(".kw-bi-rahmen", el), w = $(".kw-film", el), knopf = $('[data-t="lauf"]', el), mein = v = F().video(f, { gross: true });
      r.prepend(v); marke();
      const ab = stand.get(schl + f.id) ?? e.sek; e.sek = 0;
      if (ab > 1) v.addEventListener("loadedmetadata", () => { if (ab < mein.duration - 1) mein.currentTime = ab; }, { once: true });
      const lage = () => { if (v !== mein) return; const an = !mein.paused && !mein.ended; w.classList.toggle("laeuft", an); knopf.innerHTML = ic(an ? "M8 5v14M16 5v14" : "M8 5v14l11-7z"); knopf.dataset.tip = an ? "Anhalten (Leertaste)" : "Abspielen (Leertaste)"; knopf.setAttribute("aria-label", an ? "Anhalten" : "Abspielen"); marke(); };
      ["play", "pause", "ended", "seeked"].forEach(a => mein.addEventListener(a, lage));
      F().beiFehler(mein, () => { if (v !== mein || mein.readyState) return; v = null; w.classList.add("kaputt"); r.innerHTML = `<div class="kw-leer"><b>${navigator.onLine === false ? "Ohne Internet läuft der Film nicht." : "Der Film lässt sich gerade nicht laden."}</b><button class="kw-knopf leise" data-t="neu">Noch einmal versuchen</button></div>`; });
      w.onclick = ev => {
        const k = ev.target.closest("[data-t]"), t = k?.dataset.t;
        if (t === "lauf") lauf(); else if (t === "wahl") { E().film = ""; speichern(); wahl(); } else if (t === "neu") zeichne();
        else if (t === "ut" && v?.textTracks[0]) { const s = v.textTracks[0], an = s.mode !== "showing"; s.mode = an ? "showing" : "hidden"; k.classList.toggle("an", an); k.setAttribute("aria-pressed", an); }
        else if (t === "bild") standbild(k);
      };
      passen();
    }
    /* Striche gehören zur angehaltenen Stelle. Der leere Knoten lässt die Stift-Ebene neu nachsehen (js/klasse/stift.js) */
    function marke() {
      const r = $(".kw-bi-rahmen", el); if (!r || !v || !f) return;
      const k = `film:${f.id}:${Math.round(v.currentTime)}`; if (r.dataset.stiftK === k) return;
      r.dataset.stiftK = k; const t = document.createElement("i"); t.hidden = true; r.append(t); t.remove();
    }
    function lauf() { if (!v) return; if (v.paused || v.ended) v.play().catch(() => { }); else v.pause(); }
    async function standbild(k) {
      if (!v || k.disabled) return; v.pause(); k.disabled = true;
      const quelle = LPPruefen.adresse(E().quelle), hier = v, b = F().alsFremd(f, v.currentTime, v);
      KL.hinweis("Standbild wird geholt …", BILD);
      try { const t = await Fremdbild.fuerTafel(b); if (v === hier && el.isConnected) window.TafelBild.senden({ ...t, quelle }); }
      catch (e) { console.error(e); KL.hinweis("Das Standbild ließ sich nicht holen", BILD); }
      finally { k.disabled = false; }
    }
    /* Rahmen genau so groß wie der Film im Feld (damit die Stift-Ebene passt) */
    function passen() {
      const bu = $(".kw-buehne", el), r = $(".kw-bi-rahmen", el); if (!bu || !r) return;
      const b = Math.min(bu.clientWidth * .98, bu.clientHeight * .97 * 16 / 9); r.style.width = b + "px"; r.style.height = b * 9 / 16 + "px";
    }

    I.taste = ev => {
      if (!v) return false;
      if (ev.key === " ") { if (ev.target.closest?.("button, a")) return false; lauf(); return true; }
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { v.currentTime = Math.max(0, Math.min((v.duration || f.s) - .1, v.currentTime + (ev.key === "ArrowRight" ? 5 : -5))); return true; }
      return false;
    };
    I.start = async () => {
      el.innerHTML = `<div class="kw-leer"><b>Filme werden geladen …</b></div>`;
      try { await F().daten(); } catch { if (alle.get(el) === I) { el.innerHTML = `<div class="kw-leer"><b>Die Filme konnten nicht geladen werden.</b><button class="kw-knopf leise">Noch einmal versuchen</button></div>`; $("button", el).onclick = I.start; } return; }
      if (alle.get(el) !== I) return;
      zeichne(); ro?.disconnect();
      ro = new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(passen, 80); }); ro.observe(el);
    };
    I.weg = () => { still(); ro?.disconnect(); clearTimeout(roT); };
    return I;
  }

  function fokusInstanz() {
    if (KL.aktiv === "film" || KL.aktiv === "thema") return [...alle.values()].find(i => i.el.isConnected);
    if (KL.aktiv !== "raster") return null;
    return [...alle.values()].find(i => i.el.closest(".kw-feld")?.classList.contains("fokus"));
  }
  addEventListener("keydown", ev => {
    if (!alle.size || !/^#\/klasse/.test(location.hash) || ev.target.matches?.("input, textarea, select, video, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if ($(".kw-ov") || $(".kw-pop") || $(".overlay:not([hidden])")) return;
    const i = fokusInstanz(); if (i?.taste(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  KL.werkzeug("film", {
    name: "Film", ic: "M3 5h18v14H3zM10 9.2l4.7 2.8-4.7 2.8z", mehrfach: true,
    tasten: [["Leertaste", "Abspielen / anhalten"], ["→ / ←", "5 Sekunden vor / zurück"]],
    zeige(seite, ctx) {
      for (const [e, i] of alle) if (!e.isConnected || e === seite) { i.weg(); alle.delete(e); }
      const i = Instanz(seite, ctx?.nr || 0); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
