/* Tafelfolien eines Themas: Kindertext, Bilder, Merksätze, Versuche und Wortschatz als große Folien – gezeigt im Tafeltool
   (Karte „Thema“, js/klasse/thema.js). Folien entstehen aus den Themendaten, die Inhalte bleiben auf der Themenseite.
   Der Knopf „An die Tafel“ der Themenseite öffnet das Tafeltool mit diesem Thema (insTafeltool). Plan: plan/TAFELTOOL_PLAN.md. */
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ARTEN = { titel: "Thema", text: "Text", bild: "Bilder", merke: "Merksätze", versuch: "Versuche", wort: "Wörter" };
  let cssDa = false;

  /* reiner Inhalt ohne Seitenangaben, Belege, Knöpfe */
  function sauber(knoten, aussen = false) {
    const k = knoten.cloneNode(true);
    $$(".seite-link, .quelle, .quellen-oben, button, .zt-ebene, .lupe-knopf", k).forEach(x => x.remove());
    [k, ...$$("[style]", k)].forEach(x => x.removeAttribute?.("style"));
    return (aussen ? k.outerHTML : k.innerHTML).trim();
  }
  function sammeln(t, h = $("#haupt")) {
    const f = [];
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
  /* Thema (mit aktueller Folie) im Tafeltool zeigen: Werkzeug „Thema“ der aktiven Klasse */
  function insTafeltool(t, art = "", nr = 0) {
    const neu = { fach: t.fach, id: t.id, art: art || "", nr: Math.max(0, nr || 0) };
    if (window.KL?.einst) { Object.assign(KL.einst("thema", {}), neu); KL.speichern(); }
    else try {
      const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"), k = (D.klassen || []).find(x => x.id === D.aktiv), ort = k ? (k.einst ||= {}) : (D.einst ||= {});
      ort.thema = { ...(ort.thema || {}), ...neu }; localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify(D));
    } catch (e) { console.error(e); }
    location.hash = "#/klasse/thema";
  }
  /* Folien ohne gezeichnete Themenseite, direkt aus den Themendaten (fürs Tafeltool, js/klasse/thema.js) */
  function folienAus(t, land) {
    const h = document.createElement("div"), ab = (t.abschnitte || []).filter(a => !a.land || a.land === land || !land);
    const erst = new Map(); ab.forEach(a => { if (!erst.has(a.key) || (!a.land && erst.get(a.key).land)) erst.set(a.key, a); });
    const nimm = k => (t.abschnitte || []).filter(a => a.key === k && (!a.land || a.land === (erst.get(k)?.land)));
    h.innerHTML = ["kinder", "versuche"].map(k => nimm(k).map(a => `<section id="a-${k}"><div class="text">${a.html}</div></section>`).join("")).join("")
      + nimm("bilder").map(a => `<section id="a-bilder"><div class="bilder">${a.html}</div></section>`).join("")
      + ab.filter(a => !["kinder", "versuche", "bilder"].includes(a.key)).map(a => `<div hidden>${a.html}</div>`).join("")
      + ((t.wortschatz || []).length ? `<section id="a-wortschatz"><dl class="wort">${t.wortschatz.map(w => `<div><dt>${esc(w.wort)}</dt><dd>${w.erkl}</dd></div>`).join("")}</dl></section>` : "");
    $$("img[data-src]", h).forEach(i => { i.src = i.dataset.src; });
    return sammeln(t, h);
  }
  const cssLaden = () => { if (!cssDa && !document.querySelector('link[href="css/tafel.css"]')) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "css/tafel.css"; document.head.append(l); } cssDa = true; };
  window.Tafel = { insTafeltool, folienAus, einpassen, cssLaden, ARTEN };
})();
