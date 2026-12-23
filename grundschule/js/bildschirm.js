/* Tafel auf dem zweiten Bildschirm (Laptop per HDMI, Tablet mit DeX)
   Fenster 1 (dieses Portal): normale App + kleines Steuerfenster („Pult“) mit Live-Bild der Tafel.
   Fenster 2 (…/grundschule/?tafel&bildschirm): nur die Tafel, ohne Leisten, im Vollbild auf dem anderen Bildschirm.
   Beide Fenster reden über einen BroadcastChannel – nur innerhalb dieses Browsers, nichts geht ins Netz.
   Alles, was im Portal „an die Tafel“ schickt (Thema, Bild, Arbeitsblatt, Klassenleben, Tafel-Knopf), landet auf dem zweiten Bildschirm. */
window.Bildschirm = (() => {
  "use strict";
  const Q = new URLSearchParams(location.search);
  const IST_TV = Q.has("bildschirm");
  const kanal = "BroadcastChannel" in window ? new BroadcastChannel("gsp-bildschirm") : null;
  const senden = m => { try { kanal?.postMessage(m); } catch { } };
  const $ = (s, el = document) => el.querySelector(s);
  const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${String(d).startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const TV_IC = '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>';
  if (!kanal) return { starten() { }, get verbunden() { return false; }, IC: TV_IC };

  /* =====================================================================
     Fenster 2: die Tafel auf dem großen Bildschirm
     ===================================================================== */
  if (IST_TV) {
    document.documentElement.classList.add("bs-tv");
    const bereit = () => !!window.KL?.liste;
    /* Vollbild braucht eine echte Berührung/Klick auf diesem Bildschirm */
    addEventListener("pointerdown", e => {
      if (!e.isTrusted || document.fullscreenElement) return;
      try { document.documentElement.requestFullscreen?.()?.catch?.(() => { }); } catch { }
    }, true);

    /* Stand für das Pult */
    let letzterStand = "", standT = 0;
    function stand(immer) {
      if (!bereit()) return;
      const T = KL.T, w = KL.aktiv;
      const s = {
        t: "stand", w, name: KL.W[w]?.name || "", liste: KL.liste(), b: innerWidth, h: innerHeight,
        uhr: { text: KL.anzeigeZeit(), laeuft: !!T.laeuft, fertig: !!T.fertig, ab: T.modus === "ab", zeigen: w === "timer" || T.laeuft || T.fertig || !!T.mini }
      };
      const j = JSON.stringify(s);
      if (immer || j !== letzterStand) { letzterStand = j; senden(s); }
    }
    setInterval(() => stand(false), 300);
    setInterval(() => stand(true), 1500);

    /* Live-Bild: die sichtbare Tafel als HTML (Stylesheets einmal), Leinwände als Bild */
    function kopf() {
      const stile = [...document.querySelectorAll('link[rel="stylesheet"], style')].map(e => e.tagName === "LINK" ? `<link rel="stylesheet" href="${e.href}">` : e.outerHTML).join("");
      senden({ t: "kopf", stile, b: innerWidth, h: innerHeight });
    }
    let bildT = 0, leinwandZeit = 0, leinwandCache = [];
    function bild() {
      bildT = 0;
      if (!bereit() || !document.body) return;
      const leinw = [...document.body.querySelectorAll("canvas")];
      if (leinw.length && Date.now() - leinwandZeit > 900) {
        leinwandZeit = Date.now();
        leinwandCache = leinw.map(c => { try { return c.width && c.height ? c.toDataURL("image/webp", .6) : ""; } catch { return ""; } });
      }
      const k = document.body.cloneNode(true);
      [...k.querySelectorAll("canvas")].forEach((c, i) => {
        const img = document.createElement("img"), o = leinw[i];
        img.src = leinwandCache[i] || ""; img.className = c.className; img.setAttribute("style", c.getAttribute("style") || "");
        if (o) { const r = o.getBoundingClientRect(); img.style.width = r.width + "px"; img.style.height = r.height + "px"; }
        c.replaceWith(img);
      });
      k.querySelectorAll("script, noscript, #kopf, #ladeLinie, .kw-vl, .kw-x, [hidden], input[type=file], .zt-geist").forEach(e => e.remove());
      // Eingaben zeigen ihren aktuellen Wert
      const ein = [...document.body.querySelectorAll("input, textarea")], einK = [...k.querySelectorAll("input, textarea")];
      if (ein.length === einK.length) einK.forEach((e, i) => { if (e.tagName === "TEXTAREA") e.textContent = ein[i].value; else e.setAttribute("value", ein[i].value); });
      senden({ t: "bild", html: k.innerHTML, body: document.body.className.replace(/\bkw-ruhig\b/g, ""), html_k: document.documentElement.className, html_s: document.documentElement.getAttribute("style") || "", b: innerWidth, h: innerHeight });
    }
    const bildBald = () => { if (!bildT) bildT = setTimeout(bild, 250); };
    new MutationObserver(bildBald).observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
    addEventListener("resize", () => { kopf(); bildBald(); });

    /* Antippen im Live-Bild → hier antippen */
    function tippen(fx, fy) {
      const x = fx * innerWidth, y = fy * innerHeight;
      const o = { clientX: x, clientY: y, bubbles: true, cancelable: true, composed: true, view: window, button: 0, buttons: 1, pointerId: 7, pointerType: "mouse", isPrimary: true };
      document.elementFromPoint(x, y)?.dispatchEvent(new PointerEvent("pointermove", { ...o, buttons: 0 }));   // weckt ausgeblendete Bedienelemente
      requestAnimationFrame(() => {
        const el = document.elementFromPoint(x, y); if (!el) return;
        el.dispatchEvent(new PointerEvent("pointerdown", o)); el.dispatchEvent(new MouseEvent("mousedown", o));
        if (el.matches("input, textarea, select, [contenteditable]")) el.focus();
        el.dispatchEvent(new PointerEvent("pointerup", { ...o, buttons: 0 })); el.dispatchEvent(new MouseEvent("mouseup", { ...o, buttons: 0 }));
        el.dispatchEvent(new MouseEvent("click", { ...o, buttons: 0 }));
      });
    }
    function rollen(fx, fy, dy) {
      let el = document.elementFromPoint(fx * innerWidth, fy * innerHeight);
      while (el && el !== document.body) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 2) { el.scrollBy({ top: dy }); return; }
        el = el.parentElement;
      }
      scrollBy({ top: dy });
    }
    kanal.onmessage = ({ data: m }) => {
      if (!m || !bereit() && m.t !== "wer" && m.t !== "ende") return;
      if (m.t === "wer") { kopf(); stand(true); bildBald(); }
      else if (m.t === "geh") {
        if (m.neu) KL.neuLaden();   // das Portal hat gerade etwas für die Tafel gespeichert (Thema, Bild, Blatt …)
        if (KL.aktiv === m.w) KL.neu(); else KL.geh("#/klasse/" + m.w);
      }
      else if (m.t === "uhr") { const B = KL.timerBedienen; if (!B) return; if (m.a === "plus") B.plus(m.m || 1); else B[m.a]?.(); }
      else if (m.t === "tippen") tippen(m.x, m.y);
      else if (m.t === "rollen") rollen(m.x, m.y, m.dy);
      else if (m.t === "taste") document.dispatchEvent(new KeyboardEvent("keydown", { key: m.key, code: m.code, bubbles: true, cancelable: true }));
      else if (m.t === "ende") { senden({ t: "weg" }); window.close(); }
    };
    addEventListener("pagehide", () => senden({ t: "weg" }));
    const warten = setInterval(() => { if (bereit()) { clearInterval(warten); kopf(); stand(true); bild(); } }, 200);
    return { starten() { }, get verbunden() { return true; }, IST_TV, IC: TV_IC };
  }

  /* =====================================================================
     Fenster 1: Portal mit Pult
     ===================================================================== */
  let fenster = null, zuletzt = 0, S = null, kopfDa = null, pult = null, frame = null;
  const verbunden = () => Date.now() - zuletzt < 4000;
  const LSK = "gsp.bsPult";
  const lage = () => { try { return { r: 20, u: 20, breite: 300, zu: false, ...(JSON.parse(localStorage.getItem(LSK)) || {}) }; } catch { return { r: 20, u: 20, breite: 300, zu: false }; } };
  const lageSpeichern = l => { try { localStorage.setItem(LSK, JSON.stringify(l)); } catch { } };

  /* zweites Fenster öffnen – auf dem anderen Bildschirm, wenn der Browser die Bildschirme kennt (Chrome, Edge) */
  async function starten(werkzeug) {
    const w = werkzeug || window.KL?.aktiv || (() => { try { return JSON.parse(localStorage.getItem("gsp.klasseZuletzt")); } catch { return ""; } })() || "timer";
    window.KL?.speichern?.(true);
    window.KL?.timerSichern?.();
    const url = location.pathname + "?tafel&bildschirm#/klasse/" + w;
    let f = "popup,width=1280,height=720";
    try {
      if ("getScreenDetails" in window) {
        const d = await getScreenDetails();
        const s = d.screens.find(x => x !== d.currentScreen) || null;
        if (s) f = `popup,fullscreen,left=${s.availLeft},top=${s.availTop},width=${s.availWidth},height=${s.availHeight}`;
      }
    } catch { }
    fenster = window.open(url, "gspBildschirm", f);
    if (!fenster) { hinweis("Das Fenster wurde blockiert – bitte noch einmal tippen."); return false; }
    zuletzt = Date.now(); pultZeigen();
    window.KL?.timerAbgeben?.();   // der laufende Timer gehört jetzt der Tafel
    return true;
  }
  function beenden() {
    senden({ t: "ende" });
    try { fenster?.close(); } catch { }
    fenster = null; zuletzt = 0; S = null; pultWeg();
    setTimeout(() => window.KL?.timerUebernehmen?.(), 300);   // lief dort ein Timer, läuft er hier weiter
  }

  /* Was im Portal an die Tafel geht, geht jetzt auf den zweiten Bildschirm – dieses Fenster bleibt, wo es war */
  let schluck = null;
  addEventListener("hashchange", e => {
    if (schluck && e.newURL === schluck) { schluck = null; e.stopImmediatePropagation(); return; }
    if (!verbunden()) return;
    const neu = location.hash, alt = new URL(e.oldURL).hash;
    const m = neu.match(/^#\/klasse\/([\w-]+)$/);
    if (!m || /^#\/klasse/.test(alt)) return;
    e.stopImmediatePropagation();
    window.KL?.speichern?.(true);
    senden({ t: "geh", w: m[1], neu: true });
    schluck = e.oldURL;
    if (window.GSP_ZURUECK) GSP_ZURUECK.seiteZurueck(alt || "#/"); else location.replace(alt || "#/");
  }, true);

  kanal.onmessage = ({ data: m }) => {
    if (!m) return;
    if (m.t === "weg") { zuletzt = 0; S = null; pultWeg(); return; }
    zuletzt = Date.now();
    if (m.t === "kopf") { kopfDa = m; rahmenBauen(); }
    else if (m.t === "stand") { S = m; if (!kopfDa) senden({ t: "wer" }); pultZeigen(); }
    else if (m.t === "bild") spiegeln(m);
  };
  setInterval(() => { if (pult && !verbunden()) pultWeg(); }, 1500);
  senden({ t: "wer" });   // nach Neuladen: läuft noch ein Tafelfenster?

  /* ---------- Pult ---------- */
  const IC = {
    griff: '<circle cx="9" cy="6.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="6.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="17.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="17.5" r="1.4" fill="currentColor" stroke="none"/>',
    klein: "M6 9l6 6 6-6", gross: "M6 15l6-6 6 6", zu: "M6.5 6.5l11 11M17.5 6.5l-11 11",
    pause: "M9 6v12M15 6v12", start: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', minus: "M6 12h12", plus: "M12 6v12M6 12h12",
    neu: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>'
  };
  function pultZeigen() {
    if (!verbunden()) return;
    if (!pult) {
      pult = document.createElement("div"); pult.className = "bs-pult"; pult.id = "bsPult";
      pult.innerHTML = `<div class="bs-rand" data-tip="Breite ändern"></div>
        <div class="bs-kopf"><span class="bs-griff">${icon(IC.griff)}</span><span class="bs-titel"><i class="bs-punkt"></i><b>Tafel</b><span class="bs-wname"></span></span>
          <span class="bs-pille-info"></span>
          <button class="bs-k bs-klein" data-tip="Verkleinern">${icon(IC.klein)}</button><button class="bs-k bs-ende" data-tip="Zweiten Bildschirm beenden">${icon(IC.zu)}</button></div>
        <div class="bs-bild"><div class="bs-rahmen"></div><div class="bs-fang"></div><div class="bs-uhr" hidden></div></div>
        <nav class="bs-wz"></nav>`;
      document.body.append(pult);
      bedienung();
    }
    if (!frame && kopfDa) rahmenBauen();
    zeichnen(); setzeLage();
  }
  function pultWeg() { pult?.remove(); pult = null; frame = null; }

  function zeichnen() {
    if (!pult || !S) return;
    const L = lage();
    pult.classList.toggle("zu", !!L.zu);
    $(".bs-klein", pult).innerHTML = icon(L.zu ? IC.gross : IC.klein);
    $(".bs-klein", pult).dataset.tip = L.zu ? "Vergrößern" : "Verkleinern";
    $(".bs-wname", pult).textContent = S.name ? "· " + S.name : "";
    // Werkzeugleiste
    const nav = $(".bs-wz", pult), sig = S.liste.map(x => x.w).join() + "|" + S.w;
    if (nav.dataset.sig !== sig) {
      nav.dataset.sig = sig;
      nav.innerHTML = S.liste.map(x => `<button data-w="${x.w}" class="${x.w === S.w ? "an" : ""}" data-tip="${x.name}">${icon(x.ic)}</button>`).join("");
    }
    // Timer: im Bild unten, eingeklappt in der Pille – Knöpfe bleiben stehen (sonst geht ein Klick mitten im Neuzeichnen verloren)
    const u = S.uhr, uhr = $(".bs-uhr", pult), info = $(".bs-pille-info", pult);
    uhr.hidden = !u.zeigen;
    uhr.classList.toggle("chip", S.w !== "timer");   // in anderen Werkzeugen nur klein in der Ecke
    if (!uhr.firstChild) uhr.innerHTML = `<b class="bs-zeit"></b><button class="bs-r" data-u="minus" data-tip="1 Minute weniger">${icon(IC.minus)}</button><button class="bs-r bs-haupt" data-u="startPause"></button><button class="bs-r" data-u="plus" data-tip="1 Minute mehr">${icon(IC.plus)}</button><button class="bs-r" data-u="zurueck" data-tip="Zurücksetzen">${icon(IC.neu)}</button>`;
    if (!info.firstChild) info.innerHTML = `<span class="bs-p-ic"></span><b></b><button class="bs-r bs-haupt" data-u="startPause"></button>`;
    pult.querySelectorAll("[data-u=minus], [data-u=plus]").forEach(b => b.hidden = !u.ab || S.w !== "timer");
    $("[data-u=zurueck]", uhr).hidden = S.w !== "timer";
    pult.querySelectorAll(".bs-haupt").forEach(b => { const k = u.laeuft ? "p" : "s"; if (b.dataset.k !== k) { b.dataset.k = k; b.innerHTML = icon(u.laeuft ? IC.pause : IC.start); b.dataset.tip = u.laeuft ? "Pause" : "Start"; } });
    const setze = (el, h) => { if (el.innerHTML !== h) el.innerHTML = h; };
    setze($(".bs-zeit", uhr), u.text);
    const akt = S.liste.find(x => x.w === S.w);
    setze($(".bs-p-ic", info), akt ? icon(akt.ic) : "");
    setze($("b", info), u.zeigen ? u.text : esc(S.name || "Tafel"));
    $(".bs-haupt", info).hidden = !u.zeigen;
    groesse();
  }

  /* Live-Bild: leeres Dokument mit den Stylesheets der Tafel, darin das HTML des zweiten Fensters */
  function rahmenBauen() {
    if (!pult || !kopfDa) return;
    const r = $(".bs-rahmen", pult); r.innerHTML = "";
    frame = document.createElement("iframe");
    frame.setAttribute("tabindex", "-1"); frame.setAttribute("aria-hidden", "true");
    frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8">${kopfDa.stile}<style>*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent}html,body{overflow:hidden!important;cursor:default!important}</style></head><body></body></html>`;
    frame.onload = () => { frame._bereit = true; if (frame._warte) spiegeln(frame._warte); };
    r.append(frame); groesse();
  }
  let letztesHtml = "";
  function spiegeln(m) {
    if (!frame) { if (pult && kopfDa) rahmenBauen(); return; }
    if (!frame._bereit) { frame._warte = m; return; }
    const d = frame.contentDocument; if (!d?.body) return;
    if (m.html_k !== d.documentElement.className) d.documentElement.className = m.html_k;
    if ((d.documentElement.getAttribute("style") || "") !== m.html_s) d.documentElement.setAttribute("style", m.html_s);
    if (d.body.className !== m.body) d.body.className = m.body;
    if (m.html !== letztesHtml) { letztesHtml = m.html; d.body.innerHTML = m.html; }
    if (S && (S.b !== m.b || S.h !== m.h)) { S.b = m.b; S.h = m.h; groesse(); }
  }
  function groesse() {
    if (!pult || !S) return;
    const box = $(".bs-bild", pult), bw = box.clientWidth || lage().breite - 16, tb = S.b || 1920, th = S.h || 1080;
    box.style.aspectRatio = `${tb} / ${th}`;
    if (frame) { frame.style.width = tb + "px"; frame.style.height = th + "px"; frame.style.transform = `scale(${bw / tb})`; }
  }

  function setzeLage() {
    if (!pult) return;
    const L = lage();
    const breite = Math.max(240, Math.min(Math.min(760, innerWidth - 16), L.breite));
    if (!L.zu) pult.style.width = breite + "px"; else pult.style.width = "";
    const w = pult.offsetWidth, h = pult.offsetHeight;
    const r = Math.max(6, Math.min(innerWidth - w - 6, L.r)), u = Math.max(6, Math.min(innerHeight - h - 6, L.u));
    pult.style.right = r + "px"; pult.style.bottom = u + "px";
    groesse();
  }
  addEventListener("resize", setzeLage);

  function bedienung() {
    /* Verschieben am Griff bzw. an der Kopfzeile, Breite am linken Rand */
    const ziehen = (e, art) => {
      if (e.button !== 0 || e.target.closest("button") && art === "weg") return;
      e.preventDefault();
      const L = lage(), x0 = e.clientX, y0 = e.clientY, r0 = parseFloat(pult.style.right) || L.r, u0 = parseFloat(pult.style.bottom) || L.u, b0 = pult.offsetWidth;
      pult.classList.add("zieht");
      const mv = ev => {
        if (art === "weg") { L.r = r0 - (ev.clientX - x0); L.u = u0 - (ev.clientY - y0); }
        else L.breite = Math.round(b0 - (ev.clientX - x0));
        lageSpeichern(L); setzeLage();
      };
      const up = () => { pult.classList.remove("zieht"); removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
      addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    };
    $(".bs-kopf", pult).addEventListener("pointerdown", e => ziehen(e, "weg"));
    $(".bs-rand", pult).addEventListener("pointerdown", e => ziehen(e, "breite"));
    $(".bs-klein", pult).onclick = () => { const L = lage(); L.zu = !L.zu; lageSpeichern(L); zeichnen(); setzeLage(); };
    $(".bs-ende", pult).onclick = beenden;
    $(".bs-wz", pult).onclick = e => { const b = e.target.closest("[data-w]"); if (b) senden({ t: "geh", w: b.dataset.w }); };
    pult.addEventListener("click", e => {
      const b = e.target.closest("[data-u]"); if (!b) return;
      e.stopPropagation(); const a = b.dataset.u;
      senden(a === "plus" ? { t: "uhr", a: "plus", m: 1 } : a === "minus" ? { t: "uhr", a: "plus", m: -1 } : { t: "uhr", a });
    });
    /* Antippen und Rollen im Live-Bild wirken auf der Tafel */
    const fang = $(".bs-fang", pult);
    const lagePkt = e => { const r = fang.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; };
    fang.addEventListener("click", e => { const p = lagePkt(e); senden({ t: "tippen", ...p }); });
    fang.addEventListener("wheel", e => { e.preventDefault(); const p = lagePkt(e); senden({ t: "rollen", ...p, dy: e.deltaY * ((S?.b || 1920) / fang.clientWidth) * .5 }); }, { passive: false });
    /* Pfeiltasten (Folien, Bilder …) gehen an die Tafel, solange die Maus über dem Pult ist */
    let drueber = false;
    pult.addEventListener("pointerenter", () => drueber = true); pult.addEventListener("pointerleave", () => drueber = false);
    addEventListener("keydown", e => {
      if (!drueber || !pult || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(e.key) || e.target.matches?.("input, textarea, select, [contenteditable]")) return;
      e.preventDefault(); e.stopImmediatePropagation(); senden({ t: "taste", key: e.key, code: e.code });
    }, true);
  }

  function hinweis(t) {
    const h = document.createElement("div"); h.className = "bs-hinweis"; h.textContent = t; document.body.append(h);
    setTimeout(() => h.classList.add("weg"), 3200); setTimeout(() => h.remove(), 3700);
  }

  return { starten, beenden, get verbunden() { return verbunden(); }, IC: TV_IC, IST_TV: false };
})();
