/* Tafel auf dem zweiten Bildschirm (Laptop per HDMI, Tablet mit DeX)
   Fenster 1 (dieses Portal): normale App + kleines Steuerfenster („Pult“) mit Live-Bild der Tafel.
   Fenster 2 (…/grundschule/?tafel&bildschirm): nur die Tafel, ohne Leisten, im Vollbild auf dem anderen Bildschirm.
   Vom Pult aus lässt sich auf der Tafel tippen, ziehen, rollen und mit dem Stift schreiben – die Zeigerbewegungen werden dort nachgespielt.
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
      const st = KL.stift?.stand();
      const s = {
        t: "stand", stift: st && { ...st, hex: KL.stift.FARBEN[st.farbe][1] }, w, name: KL.W[w]?.name || "", liste: KL.liste(), b: innerWidth, h: innerHeight,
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

    /* Zeiger vom Live-Bild des Pults → hier nachspielen: tippen, ziehen (Kinder, Tische, Teiler), mit dem Stift schreiben.
       Nachgespielte Zeiger kennt der Browser nicht, darum wird das „Festhalten“ (Pointer Capture) für sie hier selbst geführt. */
    const FERN = 77, proto = Element.prototype;
    const { setPointerCapture: halte, releasePointerCapture: lasse, hasPointerCapture: haelt } = proto;
    let fang = null, unten = null, kette = Promise.resolve();
    proto.setPointerCapture = function (id) { if (id === FERN) fang = this; else halte.call(this, id); };
    proto.releasePointerCapture = function (id) { if (id === FERN) { if (fang === this) fang = null; } else lasse.call(this, id); };
    proto.hasPointerCapture = function (id) { return id === FERN ? fang === this : haelt.call(this, id); };
    const ereignis = (ziel, art, p, extra) => {
      const o = { clientX: p[0] * innerWidth, clientY: p[1] * innerHeight, bubbles: true, cancelable: true, composed: true, view: window, button: 0, buttons: 1, pointerId: FERN, pointerType: "mouse", isPrimary: true, width: 1, height: 1, ...extra };
      ziel.dispatchEvent(art.startsWith("pointer") ? new PointerEvent(art, o) : new MouseEvent(art, o));
    };
    const darunter = p => document.elementFromPoint(p[0] * innerWidth, p[1] * innerHeight);
    async function zeiger(m) {
      if (m.a === "runter") {
        ereignis(darunter(m.p) || document.body, "pointermove", m.p, { buttons: 0 });   // weckt ausgeblendete Bedienelemente
        await new Promise(ok => setTimeout(ok, 20));
        const el = darunter(m.p); if (!el) return;
        unten = el; fang = null;
        ereignis(el, "pointerdown", m.p); ereignis(el, "mousedown", m.p);
        if (el.matches("input, textarea, select, [contenteditable]")) el.focus();
        return;
      }
      if (!unten) return;
      const ziel = fang?.isConnected ? fang : unten.isConnected ? unten : document.body;
      if (m.a === "zieht") { m.punkte.forEach(p => { ereignis(ziel, "pointermove", p); ereignis(ziel, "mousemove", p); }); return; }
      const hoch = m.a === "hoch", war = unten, gehalten = fang;
      ereignis(ziel, hoch ? "pointerup" : "pointercancel", m.p, { buttons: 0 }); ereignis(ziel, "mouseup", m.p, { buttons: 0 });
      unten = null; fang = null;
      if (!hoch) return;
      /* Klick wie beim echten Zeiger: auf das gemeinsame Element von Anfang und Ende */
      let k = gehalten?.isConnected ? gehalten : war.isConnected ? war : null;
      const ende = darunter(m.p);
      if (k && k !== gehalten) while (k && !k.contains(ende)) k = k.parentElement;
      if (k) ereignis(k, "click", m.p, { buttons: 0 });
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
      else if (m.t === "zeiger") kette = kette.then(() => zeiger(m)).catch(e => console.error(e));
      else if (m.t === "stift") KL.stift?.fern(m.tun, m.wert);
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
  let fenster = null, zuletzt = 0, S = null, kopfDa = null, pult = null, frame = null, stiftBreite = 0, stiftWar = false;
  const verbunden = () => Date.now() - zuletzt < 4000;
  const LSK = "gsp.bsPult";
  const lage = () => { try { return { r: 20, u: 20, breite: 300, zu: false, ...(JSON.parse(localStorage.getItem(LSK)) || {}) }; } catch { return { r: 20, u: 20, breite: 300, zu: false }; } };
  const lageSpeichern = l => { try { localStorage.setItem(LSK, JSON.stringify(l)); } catch { } };

  /* zweites Fenster öffnen – auf dem anderen Bildschirm, wenn der Browser die Bildschirme kennt (Chrome, Edge) */
  async function starten(werkzeug) {
    const w = werkzeug || window.KL?.aktiv || (() => { try { return JSON.parse(localStorage.getItem("gsp.klasseZuletzt")); } catch { return ""; } })() || "uebersicht";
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
    neu: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.500V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.9-6-2.300l-3.600-3.600a2 2 0 0 1 2.800-2.800L7 15"/>',
    stift: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
    marker: '<rect x="9" y="2.5" width="6" height="11" rx="1.5"/><path d="M9 13.5l1 3h4l1-3M10.5 16.5v2.5l3-1.2v-1.3M4 21.500h16"/>',
    radierer: "M8 20h12M5 15l9-9 5 5-9 9H8z", dick: "M5 12h14",
    rueck: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3", leeren: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
  };
  const STIFT_FARBEN = [["Schwarz", "#1e2633"], ["Rot", "#d63a2f"], ["Blau", "#2d6cdf"], ["Grün", "#1f9a5a"]];
  const stiftKnopf = (tun, tip, wert) => `<button data-st="${tun}"${wert != null ? ` data-v="${wert}"` : ""} data-tip="${tip}">${icon(IC[wert && IC[wert] ? wert : tun])}</button>`;
  const stiftReihe = () => stiftKnopf("hand", "Hand: aufdecken und blättern") + stiftKnopf("wz", "Stift", "stift") + stiftKnopf("wz", "Marker", "marker") + stiftKnopf("wz", "Radierer", "radierer") + "<i></i>" +
    STIFT_FARBEN.map(([n, hex], i) => `<button data-st="farbe" data-v="${i}" class="farbe" style="--f:${hex}" data-tip="${n}"><span></span></button>`).join("") +
    "<i></i>" + stiftKnopf("dick", "Dick / dünn") + stiftKnopf("rueck", "Rückgängig") + stiftKnopf("leeren", "Alles löschen");
  function pultZeigen() {
    if (!verbunden()) return;
    if (!pult) {
      pult = document.createElement("div"); pult.className = "bs-pult"; pult.id = "bsPult";
      pult.innerHTML = `<div class="bs-rand" data-tip="Breite ändern"></div>
        <div class="bs-kopf"><span class="bs-griff">${icon(IC.griff)}</span><span class="bs-titel"><i class="bs-punkt"></i><b>Tafel</b><span class="bs-wname"></span></span>
          <span class="bs-pille-info"></span>
          <button class="bs-k bs-stift" data-tip="Auf der Tafel schreiben">${icon(IC.stift)}</button>
          <button class="bs-k bs-klein" data-tip="Verkleinern">${icon(IC.klein)}</button><button class="bs-k bs-ende" data-tip="Zweiten Bildschirm beenden">${icon(IC.zu)}</button></div>
        <div class="bs-bild"><div class="bs-rahmen"></div><svg class="bs-vor"></svg><div class="bs-fang"></div><div class="bs-uhr" hidden></div></div>
        <div class="bs-st" hidden>${stiftReihe()}</div>
        <nav class="bs-wz"></nav>`;
      document.body.append(pult);
      bedienung();
    }
    if (!frame && kopfDa) rahmenBauen();
    zeichnen(); setzeLage();
  }
  function pultWeg() { pult?.remove(); pult = null; frame = null; stiftBreite = 0; stiftWar = false; }

  function zeichnen() {
    if (!pult || !S) return;
    const L = lage();
    pult.classList.toggle("zu", !!L.zu);
    $(".bs-klein", pult).innerHTML = icon(L.zu ? IC.gross : IC.klein);
    $(".bs-klein", pult).dataset.tip = L.zu ? "Vergrößern" : "Verkleinern";
    $(".bs-wname", pult).textContent = S.name ? "· " + S.name : "";
    // Stift: Reihe unter dem Bild; zum Schreiben wird das Pult einmal breiter
    const st = S.stift, an = !!st?.an;
    $(".bs-stift", pult).classList.toggle("an", an);
    $(".bs-st", pult).hidden = !an || !!L.zu;
    pult.classList.toggle("schreibt", an && !st.hand);
    if (an) pult.querySelectorAll(".bs-st button").forEach(b => { const t = b.dataset.st;
      b.classList.toggle("an", t === "hand" ? st.hand : t === "wz" ? !st.hand && b.dataset.v === st.werkzeug : t === "farbe" ? +b.dataset.v === st.farbe : t === "dick" && st.dick); });
    if (an !== stiftWar) { stiftWar = an; stiftBreite = an && L.breite < 520 ? 520 : 0; setzeLage(); }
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
    const breite = Math.max(240, Math.min(Math.min(760, innerWidth - 16), stiftBreite || L.breite));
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
    $(".bs-rand", pult).addEventListener("pointerdown", e => { const b = pult.offsetWidth; if (stiftBreite) { stiftBreite = 0; const L = lage(); L.breite = b; lageSpeichern(L); } ziehen(e, "breite"); });
    $(".bs-klein", pult).onclick = () => { const L = lage(); L.zu = !L.zu; lageSpeichern(L); zeichnen(); setzeLage(); };
    $(".bs-ende", pult).onclick = beenden;
    $(".bs-stift", pult).onclick = () => senden({ t: "stift", tun: S?.stift?.an ? "aus" : "an" });
    $(".bs-st", pult).onclick = e => { const b = e.target.closest("[data-st]"); if (b) senden({ t: "stift", tun: b.dataset.st, wert: b.dataset.st === "farbe" ? +b.dataset.v : b.dataset.v }); };
    $(".bs-wz", pult).onclick = e => { const b = e.target.closest("[data-w]"); if (b) senden({ t: "geh", w: b.dataset.w }); };
    pult.addEventListener("click", e => {
      const b = e.target.closest("[data-u]"); if (!b) return;
      e.stopPropagation(); const a = b.dataset.u;
      senden(a === "plus" ? { t: "uhr", a: "plus", m: 1 } : a === "minus" ? { t: "uhr", a: "plus", m: -1 } : { t: "uhr", a });
    });
    /* Antippen, Ziehen, Schreiben und Rollen im Live-Bild wirken auf der Tafel */
    const fang = $(".bs-fang", pult), vor = $(".bs-vor", pult);
    const lagePkt = e => { const r = fang.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    let finger = null, punkte = [], takt = 0, strich = null, stiftGesehen = 0;
    const schicken = () => { takt = 0; if (punkte.length) { senden({ t: "zeiger", a: "zieht", punkte }); punkte = []; } };
    /* sofort im Pult mitzeichnen – das Live-Bild kommt erst einen Moment später */
    const vorZeichnen = e => { if (!strich) return; const r = fang.getBoundingClientRect(); strich.d += `${strich.d ? "L" : "M"}${(e.clientX - r.left).toFixed(1)} ${(e.clientY - r.top).toFixed(1)}`; strich.el.setAttribute("d", strich.d + "h.1"); };
    fang.addEventListener("pointerdown", e => {
      if (e.button > 0 || finger !== null) return;
      const st = S?.stift, schreibt = st?.an && !st.hand;
      if (schreibt) {   // Handballen: beim Schreiben mit echtem Stift Berührungen überhören
        if (e.pointerType === "pen") stiftGesehen = Date.now();
        else if (e.pointerType === "touch" && (Date.now() - stiftGesehen < 4000 || e.width > 40 || e.height > 40)) return;
      }
      e.preventDefault(); finger = e.pointerId; try { fang.setPointerCapture(e.pointerId); } catch { }
      senden({ t: "zeiger", a: "runter", p: lagePkt(e) });
      if (schreibt && st.werkzeug !== "radierer") {
        const marker = st.werkzeug === "marker", b = (marker ? (st.dick ? 30 : 18) : (st.dick ? 7 : 3.6)) * fang.clientWidth / (S.b || 1920);
        const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
        el.setAttribute("style", `stroke:${st.hex};stroke-width:${Math.max(1, b).toFixed(1)}px;opacity:${marker ? .38 : 1}`);
        vor.append(el); strich = { el, d: "" }; vorZeichnen(e);
      }
    });
    fang.addEventListener("pointermove", e => {
      if (e.pointerId !== finger) return;
      const l = e.getCoalescedEvents?.(); (l?.length ? l : [e]).forEach(x => { punkte.push(lagePkt(x)); vorZeichnen(x); });
      takt ||= requestAnimationFrame(schicken);
    });
    const los = e => {
      if (e.pointerId !== finger) return;
      cancelAnimationFrame(takt); schicken(); finger = null;
      senden({ t: "zeiger", a: e.type === "pointerup" ? "hoch" : "ab", p: lagePkt(e) });
      if (strich) { const el = strich.el; strich = null; setTimeout(() => el.remove(), 700); }
    };
    fang.addEventListener("pointerup", los); fang.addEventListener("pointercancel", los);
    fang.addEventListener("wheel", e => { e.preventDefault(); const [x, y] = lagePkt(e); senden({ t: "rollen", x, y, dy: e.deltaY * ((S?.b || 1920) / fang.clientWidth) * .5 }); }, { passive: false });
    /* Pfeiltasten (Folien, Bilder …) gehen an die Tafel, solange die Maus über dem Pult ist */
    let drueber = false;
    pult.addEventListener("pointerenter", () => drueber = true); pult.addEventListener("pointerleave", () => drueber = false);
    addEventListener("keydown", e => {
      if (drueber && pult && S?.stift?.an && e.key.toLowerCase() === "z" && !e.altKey) { e.preventDefault(); e.stopImmediatePropagation(); senden({ t: "stift", tun: "rueck" }); return; }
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
