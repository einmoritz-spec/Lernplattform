/* Klassenwerkzeug Bild: ein Bild groß an der Tafel – allein oder in der Anordnung, auch mehrfach.
   Bilder kommen von überall aus der App („An die Tafel“ am Bild, js/tafelbild.js), aus allen Bildern (Bildbrowser) oder vom Gerät.
   Tippen zoomt an der Stelle heran (ziehen verschiebt), Tippen ohne Ziehen oder Esc wieder heraus; →/← blättern durch „Zuletzt an der Tafel“.
   Stift-Striche hängen am Bild. Auswahl je Klasse (einst „bild“, weitere Felder „bild2“ …). Plan: plan/TAFELTOOL_PLAN.md. */
(() => {
  const { $, $$, ic, esc, einst, speichern } = KL;
  const TB = () => window.TafelBild;
  const fremd = () => window.Fremdbild?.sammlungen() || [];   // Pflanzenfotos usw. (js/fremdbild.js)
  const IC_AN = ic("M8 5v14l11-7z"), IC_HALT = ic("M8 5v14M16 5v14");
  const alle = new Map();

  function Instanz(el, nr) {
    const E = () => einst(nr ? "bild" + (nr + 1) : "bild", { src: "", titel: "", quelle: "", bq: null, ton: null });
    let ro = null, roT = 0, nat = null, z = { s: 1, x: 0, y: 0 };
    const I = { el };

    /* ---------- Auswahl: zuletzt an der Tafel, alle Bilder, eigenes ---------- */
    async function wahl() {
      const l = TB().liste();
      el.innerHTML = `<div class="kla-wahl kw-bi-wahl"><h2>Bild wählen</h2>
        <div class="kw-bi-quellen">
          <button class="kw-knopf" data-q="alle">${ic("M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4")}Alle Bilder</button>
          <button class="kw-knopf leise" data-q="eigen">${ic("M12 16V4M7 9l5-5 5 5M4 17v2h16v-2")}Vom Gerät</button>
          ${fremd().map(s => `<button class="kw-knopf leise" data-fremd="${esc(s.id)}">${s.ic}${esc(s.name)}</button>`).join("")}
        </div>
        ${l.length ? `<h3>Zuletzt an der Tafel</h3><div class="kw-bi-raster">${l.map((b, i) => `<div class="kw-bi-kachel" data-i="${i}"><img alt="" data-s="${esc(b.src)}"><span>${esc(b.titel || "")}</span><button data-x="${i}" data-tip="Aus der Liste">${ic("M6 6l12 12M18 6 6 18")}</button></div>`).join("")}</div>`
          : `<p class="kw-bl-nix">Auch aus jedem Thema: im Abschnitt „Bilder“ ein Bild überfahren (auf dem Tablet lange drücken) und ${TB().IC.replace("<svg", '<svg class="kw-bi-inline"')} tippen.</p>`}</div>`;
      $$("img[data-s]", el).forEach(async im => { im.src = await TB().url(im.dataset.s); });
      el.querySelector(".kla-wahl").onclick = async ev => {
        const x = ev.target.closest("[data-x]");
        if (x) { ev.stopPropagation(); TB().entfernen(l[+x.dataset.x].src); return wahl(); }
        const k = ev.target.closest("[data-i]"); if (k) return nimm(l[+k.dataset.i]);
        const fr = ev.target.closest("[data-fremd]");
        if (fr) { const f = await fremd().find(s => s.id === fr.dataset.fremd).waehlen(); if (f) nimmFremd(f); return; }
        const q = ev.target.closest("[data-q]")?.dataset.q;
        if (q === "alle" && window.Bildbrowser) Bildbrowser.oeffnen({ hochladen: TB().hochladen, fremd: nimmFremd, waehlen: b => nimm({ src: b.src, titel: b.titel }) });
        else if (q === "alle" || q === "eigen") { const b = await TB().hochladen(); if (b) nimm(b); }
      };
    }
    function nimm(b) { TB().aufnehmen(b); Object.assign(E(), { src: b.src, titel: b.titel || "", quelle: b.quelle || "", bq: b.bq || null, ton: b.ton || null }); speichern(); zeichne(); }

    async function nimmFremd(f) {
      el.innerHTML = `<div class="kw-leer"><b>Das Bild wird geholt …</b></div>`;
      try { const b = await Fremdbild.fuerTafel(f); if (el.isConnected) nimm(b); } catch { if (el.isConnected) { await wahl(); KL.hinweis?.("Das Bild ließ sich nicht laden"); } }
    }

    /* ---------- Bild ---------- */
    async function zeichne() {
      const e = E(); if (!e.src) return wahl();
      const l = TB().liste(), i = l.findIndex(x => x.src === e.src), nachweis = window.Fremdbild?.nachweis(e.bq) || "";
      const ton = /^https:\/\//.test(e.ton?.src || "") ? e.ton.src : "", tonNachweis = ton && window.Fremdbild?.nachweis(e.ton.bq) || "";
      still();
      el.innerHTML = `<div class="kw-werk kw-bild">
        <div class="kw-buehne"><div class="kw-bi-rahmen kw-stift-ziel" data-stift-k="bild:${esc(e.src).slice(0, 200)}"><img alt="" draggable="false">${nachweis ? `<small class="kw-bi-nachweis">${esc(nachweis)}</small>` : ""}</div></div>
        <div class="kw-dock">
          <button class="kw-rund" data-t="zurueck" data-tip="Voriges Bild (←)" ${i > 0 ? "" : "disabled"}>${ic("M15 5l-7 7 7 7")}</button>
          <span class="kw-bi-titel">${esc(e.titel || "Bild")}</span>
          <button class="kw-rund" data-t="vor" data-tip="Nächstes Bild (→)" ${i >= 0 && i < l.length - 1 ? "" : "disabled"}>${ic("M9 5l7 7-7 7")}</button>
          ${LPPruefen.adresse(e.quelle) && !/^#\/klasse/.test(e.quelle) ? `<a class="kw-rund leise" href="${esc(e.quelle)}" data-tip="Zur Seite des Bildes">${ic("M14 4h6v6M20 4l-9 9M18 14v5H5V6h5")}</a>` : ""}
          ${ton ? `<button class="kw-rund" data-t="ton" data-tip="${esc("Anhören" + (tonNachweis ? ` (${tonNachweis})` : ""))}" aria-label="Anhören">${IC_AN}</button>` : ""}
          <button class="kw-rund leise" data-t="wahl" data-tip="Anderes Bild">${ic("M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4")}</button>
        </div></div>`;
      const img = $(".kw-bi-rahmen img", el);
      img.onload = () => { nat = [img.naturalWidth || 800, img.naturalHeight || 600]; passen(); };
      img.onerror = () => { if (img.isConnected) $(".kw-bi-rahmen", el).innerHTML = `<div class="kw-leer"><b>Das Bild ist nicht mehr da.</b></div>`; };
      img.src = await TB().url(e.src);
      $(".kw-dock", el).onclick = ev => {
        const t = ev.target.closest("[data-t]")?.dataset.t;
        if (t === "vor" || t === "zurueck") blaettern(t === "vor" ? 1 : -1);
        else if (t === "wahl") { still(); wahl(); }
        else if (t === "ton") spielen(ton, ev.target.closest("[data-t]"));
      };
      binden();
    }
    /* Aufnahme zum Bild (z. B. Vogelstimme): Tippen spielt ab, noch einmal hält an */
    let klang = null;
    const still = () => { klang?.pause(); klang = null; };
    function spielen(src, k) {
      if (klang && !klang.paused) { klang.pause(); return; }
      if (!klang) {
        klang = new Audio(src); klang.onplay = () => { k.innerHTML = IC_HALT; }; klang.onpause = () => { k.innerHTML = IC_AN; };
        klang.onended = () => { k.innerHTML = IC_AN; klang = null; };
      }
      klang.play().catch(e => { if (e.name === "AbortError") return; klang = null; k.innerHTML = IC_AN; k.dataset.tip = "Die Aufnahme lässt sich nicht laden"; });
    }
    /* Rahmen genau so groß wie das Bild im Feld (damit die Stift-Ebene zum Bild passt) */
    function passen() {
      const bu = $(".kw-buehne", el), r = $(".kw-bi-rahmen", el); if (!bu || !r || !nat) return;
      const W = bu.clientWidth * .96, H = bu.clientHeight * .96, s = Math.min(W / nat[0], H / nat[1], 6);
      r.style.width = nat[0] * s + "px"; r.style.height = nat[1] * s + "px";
      zoom(z.s > 1 ? z : { s: 1, x: 0, y: 0 }, false);
    }
    function zoom(n, weich = true) {
      const r = $(".kw-bi-rahmen", el); if (!r) return;
      const w = r.offsetWidth, h = r.offsetHeight;
      n.x = Math.min(0, Math.max(w - w * n.s, n.x)); n.y = Math.min(0, Math.max(h - h * n.s, n.y)); // nicht aus dem Bild schieben
      if (n.s <= 1) n = { s: 1, x: 0, y: 0 };
      z = n; r.classList.toggle("weich", weich); el.querySelector(".kw-bild")?.classList.toggle("gezoomt", z.s > 1);
      r.style.transform = z.s > 1 ? `translate(${z.x}px,${z.y}px) scale(${z.s})` : "";
    }
    /* Tippen: heran (2,5×) an der Stelle bzw. wieder heraus; herangezoomt ziehen = verschieben */
    function binden() {
      const r = $(".kw-bi-rahmen", el); let p = null;
      r.onpointerdown = ev => { if (KL.stift?.zeichnet) return; p = { x: ev.clientX, y: ev.clientY, zx: z.x, zy: z.y, weg: 0 }; r.setPointerCapture(ev.pointerId); };
      r.onpointermove = ev => { if (!p) return; const dx = ev.clientX - p.x, dy = ev.clientY - p.y; p.weg = Math.max(p.weg, Math.hypot(dx, dy)); if (z.s > 1 && p.weg > 6) zoom({ s: z.s, x: p.zx + dx, y: p.zy + dy }, false); };
      r.onpointerup = ev => {
        if (!p) return; const war = p; p = null; if (war.weg > 6) return;
        if (z.s > 1) return zoom({ s: 1, x: 0, y: 0 });
        const b = r.getBoundingClientRect(), s = 2.5, lx = ev.clientX - b.left, ly = ev.clientY - b.top;
        zoom({ s, x: r.offsetWidth / 2 - lx * s, y: r.offsetHeight / 2 - ly * s });
      };
      r.onpointercancel = () => { p = null; };
      $(".kw-buehne", el).onclick = ev => { if (z.s > 1 && !ev.target.closest(".kw-bi-rahmen")) zoom({ s: 1, x: 0, y: 0 }); };
    }
    function blaettern(d) {
      const l = TB().liste(), i = l.findIndex(x => x.src === E().src), b = l[i + d]; if (!b) return;
      Object.assign(E(), { src: b.src, titel: b.titel || "", quelle: b.quelle || "", bq: b.bq || null, ton: b.ton || null }); speichern(); z = { s: 1, x: 0, y: 0 }; zeichne();
    }

    I.taste = ev => {
      if (!$(".kw-bi-rahmen", el)) return false;
      if (ev.key === "Escape") { if (z.s <= 1) return false; zoom({ s: 1, x: 0, y: 0 }); return true; }
      if (ev.key === "ArrowRight") { blaettern(1); return true; }
      if (ev.key === "ArrowLeft") { blaettern(-1); return true; }
      return false;
    };
    I.start = () => {
      zeichne();
      ro = new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(passen, 80); }); ro.observe(el);
    };
    I.weg = () => { still(); ro?.disconnect(); clearTimeout(roT); };
    return I;
  }

  function fokusInstanz() {
    if (KL.aktiv === "bild") return [...alle.values()][0];
    if (KL.aktiv !== "raster") return null;
    return [...alle.values()].find(i => i.el.closest(".kw-feld")?.classList.contains("fokus"));
  }
  addEventListener("keydown", ev => {
    if (!alle.size || !/^#\/klasse/.test(location.hash) || ev.target.matches?.("input, textarea, select, [contenteditable]") || ev.ctrlKey || ev.altKey || ev.metaKey) return;
    if ($(".kw-ov") || $(".kw-pop") || $(".bb-ov, .bb-fenster") || (ev.key === "Escape" && KL.stift?.an)) return;
    const i = fokusInstanz(); if (i?.taste(ev)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  KL.werkzeug("bild", {
    name: "Bild", ic: "M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M15.5 9.5h.01", mehrfach: true,
    tasten: [["Tippen", "Heranzoomen / heraus"], ["→ / ←", "Nächstes / voriges Bild"], ["Esc", "Herauszoomen"]],
    zeige(seite, ctx) {
      for (const [f, i] of alle) if (!f.isConnected || f === seite) { i.weg(); alle.delete(f); }
      const i = Instanz(seite, ctx?.nr || 0); alle.set(seite, i); i.start();
    },
    weg() { alle.forEach(i => i.weg()); alle.clear(); },
  });
})();
