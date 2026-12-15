/* Tafelansicht eines Themas: Kindertext, Bilder, Merksätze, Versuche und Wortschatz als große Folien für Smartboard/Beamer.
   Liest die fertig gezeichnete Themenseite aus (keine eigene Datenquelle). Plan: plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 2b.
   Bedienung: ←/→ bzw. Tippen links/rechts, Esc schließt, Ziffern springen zu einer Folienart. */
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ARTEN = { titel: "Thema", text: "Text", bild: "Bilder", merke: "Merksätze", versuch: "Versuche", wort: "Wörter" };
  let folien = [], i = 0, el = null, ruheT = 0;
  let cssDa = false;

  /* reiner Inhalt ohne Seitenangaben, Belege, Knöpfe */
  function sauber(knoten, aussen = false) {
    const k = knoten.cloneNode(true);
    $$(".seite-link, .quelle, .quellen-oben, button, .zt-ebene, .lupe-knopf", k).forEach(x => x.remove());
    [k, ...$$("[style]", k)].forEach(x => x.removeAttribute?.("style"));
    return (aussen ? k.outerHTML : k.innerHTML).trim();
  }
  function sammeln(t) {
    const h = $("#haupt"), f = [];
    f.push({ art: "titel", html: `${t.bild ? `<img src="${esc(t.bild)}" alt="">` : ""}<h1>${esc(t.titel)}</h1>` });
    // Kindertext: Absätze zu Folien bündeln (höchstens ~650 Zeichen je Folie)
    const kinder = $("#a-kinder .text", h);
    if (kinder) {
      let stapel = [], laenge = 0;
      const raus = () => { if (stapel.length) f.push({ art: "text", html: stapel.join("") }); stapel = []; laenge = 0; };
      [...kinder.children].forEach(c => {
        const html = sauber(c, true);
        const l = c.textContent.length;
        if (laenge && laenge + l > 650) raus();
        stapel.push(html); laenge += l;
      });
      raus();
    }
    $$("#a-bilder figure", h).forEach(fig => {
      const img = $("img", fig); if (!img) return;
      const src = img.dataset.gross || img.currentSrc || img.src;
      f.push({ art: "bild", html: `<img src="${esc(src)}" alt="">${$("figcaption", fig) ? `<p>${esc($("figcaption", fig).textContent.trim())}</p>` : ""}` });
    });
    $$(".merke", h).forEach(m => f.push({ art: "merke", html: `<div class="tf-merke">${sauber(m)}</div>` }));
    $$("#a-versuche .versuch", h).forEach(v => f.push({ art: "versuch", html: sauber(v) }));
    const woerter = $$("#a-wortschatz dl.wort > div", h).map(d => [sauber($("dt", d) || d), sauber($("dd", d) || d)]);
    for (let s = 0; s < woerter.length; s += 6)
      f.push({ art: "wort", html: `<div class="tf-woerter n${Math.min(6, woerter.length - s)}">${woerter.slice(s, s + 6).map(([w, e]) => `<div><b>${w}</b><span>${e}</span></div>`).join("")}</div>` });
    return f;
  }

  /* Schrift so groß wie möglich, ohne dass etwas überläuft */
  function einpassen(box) {
    const inhalt = $(".tf-inhalt", box); if (!inhalt) return;
    let lo = 14, hi = 96;
    for (let n = 0; n < 9; n++) {
      const mid = (lo + hi) / 2; inhalt.style.fontSize = mid + "px";
      if (inhalt.scrollHeight <= box.clientHeight * .94 && inhalt.scrollWidth <= box.clientWidth + 1) lo = mid; else hi = mid;
    }
    inhalt.style.fontSize = Math.floor(lo) + "px";
  }
  function zeige(n) {
    i = Math.max(0, Math.min(folien.length - 1, n));
    const fo = folien[i];
    $(".tf-folie", el).className = `tf-folie tf-f-${fo.art}`;
    $(".tf-folie", el).innerHTML = `<div class="tf-inhalt">${fo.html}</div>`;
    $(".tf-zahl", el).textContent = `${i + 1} / ${folien.length}`;
    $$(".tf-arten button", el).forEach(b => b.classList.toggle("an", b.dataset.art === fo.art));
    $(".tf-balken i", el).style.width = ((i + 1) / folien.length * 100) + "%";
    const box = $(".tf-folie", el);
    if (fo.art === "text" || fo.art === "merke" || fo.art === "versuch" || fo.art === "wort") requestAnimationFrame(() => einpassen(box));
    $$("img", box).forEach(im => im.complete || im.addEventListener("load", () => einpassen(box), { once: true }));
  }
  function ruhig() { el?.classList.remove("ruhe"); clearTimeout(ruheT); ruheT = setTimeout(() => el?.classList.add("ruhe"), 2500); }
  function taste(e) {
    if (!el) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); zu(); return; }
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); zeige(i + 1); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); zeige(i - 1); }
    else if (e.key === "Home") zeige(0);
    else if (e.key === "End") zeige(folien.length - 1);
    else if (/^[1-6]$/.test(e.key)) { const a = $$(".tf-arten button", el)[+e.key - 1]; a?.click(); }
    ruhig();
  }
  function zu() {
    document.removeEventListener("keydown", taste, true);
    removeEventListener("resize", passen);
    if (document.fullscreenElement) document.exitFullscreen?.();
    el?.remove(); el = null; document.body.classList.remove("tf-offen");
  }
  const passen = () => el && einpassen($(".tf-folie", el));

  function auf(t) {
    if (!cssDa) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "css/tafel.css"; document.head.append(l); cssDa = true; }
    folien = sammeln(t);
    const arten = [...new Set(folien.map(f => f.art))];
    el = document.createElement("div"); el.className = "tf"; el.setAttribute("role", "dialog");
    el.innerHTML = `<div class="tf-oben">
        <b class="tf-titel">${esc(t.titel)}</b>
        <div class="tf-arten">${arten.map(a => `<button data-art="${a}">${ARTEN[a]}</button>`).join("")}</div>
        <span class="tf-zahl"></span>
        <button class="tf-k" data-tun="voll" data-tip="Vollbild">${ic("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")}</button>
        <button class="tf-k" data-tun="zu" data-tip="Schließen (Esc)">${ic("M6 6l12 12M18 6L6 18")}</button></div>
      <div class="tf-folie"></div>
      <button class="tf-pfeil links" data-tun="zurueck" aria-label="Zurück">${ic("M15 5l-7 7 7 7")}</button>
      <button class="tf-pfeil rechts" data-tun="weiter" aria-label="Weiter">${ic("M9 5l7 7-7 7")}</button>
      <div class="tf-balken"><i></i></div>`;
    document.body.append(el); document.body.classList.add("tf-offen");
    el.onclick = e => {
      const b = e.target.closest("[data-tun], [data-art]");
      if (b?.dataset.art) zeige(folien.findIndex(f => f.art === b.dataset.art));
      else if (b?.dataset.tun === "zu") zu();
      else if (b?.dataset.tun === "weiter") zeige(i + 1);
      else if (b?.dataset.tun === "zurueck") zeige(i - 1);
      else if (b?.dataset.tun === "voll") document.fullscreenElement ? document.exitFullscreen?.() : el.requestFullscreen?.().catch(() => { });
      ruhig();
    };
    // Wischen auf Tablet/Handy
    let x0 = null;
    el.addEventListener("pointerdown", e => { x0 = e.clientX; });
    el.addEventListener("pointerup", e => { if (x0 != null && Math.abs(e.clientX - x0) > 60 && !e.target.closest("button")) zeige(i + (e.clientX < x0 ? 1 : -1)); x0 = null; });
    el.addEventListener("pointermove", ruhig);
    document.addEventListener("keydown", taste, true);
    addEventListener("resize", passen);
    zeige(0); ruhig();
  }
  window.Tafel = { auf, offen: () => !!el };
})();
