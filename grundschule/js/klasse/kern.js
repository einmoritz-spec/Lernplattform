/* Klassenwerkzeuge – Grundgerüst: Klassenliste (nur im Browser), Werkzeug-Register, Unterleiste, Timer-Zustand.
   Plan: plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 2. Jedes Werkzeug liegt in einer eigenen Datei und meldet sich mit KL.werkzeug() an. */
(() => {
  const LS = "gsp.klassenwerkzeuge";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const heute = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const ic = (d, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true"${extra}>${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;

  /* ---------- Daten ---------- */
  const leer = () => ({ aktiv: null, klassen: [], ablauf: { vorlagen: {}, tage: {} }, einst: {} });
  let D;
  try { D = { ...leer(), ...(JSON.parse(localStorage.getItem(LS)) || {}) }; } catch { D = leer(); }
  let speicherT = 0;
  const speichern = sofort => { clearTimeout(speicherT); const f = () => { try { localStorage.setItem(LS, JSON.stringify(D)); } catch { } }; sofort ? f() : (speicherT = setTimeout(f, 200)); };
  addEventListener("pagehide", () => speichern(true));

  const neueKlasse = name => ({ id: uid(), name: name || "Meine Klasse", kinder: [], spalten: [{ id: "allg", name: "Allgemein" }],
    regeln: [], weg: { datum: "", ids: [] }, gezogen: [], verlauf: [], teams: [] });
  function klasse() {
    let k = D.klassen.find(x => x.id === D.aktiv);
    if (!k && D.klassen.length) { k = D.klassen[0]; D.aktiv = k.id; }
    return k || null;
  }
  function klasseAnlegen(name) { const k = neueKlasse(name); D.klassen.push(k); D.aktiv = k.id; speichern(); return k; }
  /* „heute abwesend“ gilt nur für den Tag */
  function weg(k = klasse()) { if (!k) return new Set(); if (k.weg.datum !== heute()) k.weg = { datum: heute(), ids: [] }; return new Set(k.weg.ids); }
  function wegSetzen(id, an, k = klasse()) { const w = weg(k); an ? w.add(id) : w.delete(id); k.weg = { datum: heute(), ids: [...w] }; speichern(); }
  const anwesend = (k = klasse()) => { if (!k) return []; const w = weg(k); return k.kinder.filter(c => !w.has(c.id)); };
  const niveau = (kind, spalte = "allg") => kind.n?.[spalte] ?? kind.n?.allg ?? 3;
  // immer dasselbe gespeicherte Objekt zurückgeben (fehlende Werte nur ergänzen) – sonst geht z. B. „E().x = !E().x“ ins Leere
  const einst = (werkzeug, std) => { const e = D.einst[werkzeug] ||= {}; for (const k in std) if (!(k in e)) e[k] = std[k]; return e; };

  /* ---------- Werkzeuge ---------- */
  const W = {}, REIHE = [];
  function werkzeug(id, def) { W[id] = def; if (!REIHE.includes(id)) REIHE.push(id); }
  let aktivW = null, ctx = null;

  const IC = {
    voll: ic("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"),
    vollAus: ic("M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"),
  };
  const ICON_EINST = '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>';
  const AUGE = '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
  const AUGE_ZU = '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.2 6.3C3.6 8 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>';
  const UHR = '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>';

  function zeige(id, c) {
    ctx = c;
    if (!W[id]) id = REIHE[0];
    const neuDa = !aktivW;
    if (aktivW && aktivW !== id) W[aktivW].weg?.();
    $(".kw-pop")?.remove();
    aktivW = id;
    /* Klassenwerkzeuge sind immer Tafelansicht: ohne Portal-Kopf; beim Hereinkommen wenn möglich echtes Vollbild */
    document.body.classList.add("kw-modus", "kw-voll");
    // echtes Vollbild nur automatisch an Geräten mit Maus (Tafel-PC, Laptop); am Handy/Tablet zeigt der Browser sonst dauernd einen Hinweis
    if (neuDa && !matchMedia("(pointer: coarse)").matches) echt(true);
    c.kopf("");
    c.unterleiste(REIHE.map(w => `<a href="#/klasse/${w}" class="ul-l ${w === id ? "aktiv" : ""}">${W[w].name}</a>`).join(""));
    const h = c.haupt();
    h.innerHTML = `<div class="kw-seite kw-${id}" id="kwSeite"></div>`;
    W[id].zeige($("#kwSeite"), { klasse: klasse(), c });
    try { localStorage.setItem("gsp.kwOffen", "#/klasse/" + id); } catch { } // nach einem Neustart der App wieder hierher
    oben(); timerChip(); wach();
  }

  /* ---------- Tafelansicht ----------
     Nur das Werkzeug. Maus an den oberen Rand (oder Antippen): Werkzeugwahl und Schließen-Knopf erscheinen.
     Esc schließt die Klassenwerkzeuge und führt zurück zur Seite davor. „v“ schaltet das echte Vollbild des Browsers. */
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const fsGeht = () => !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  let echtesVoll = false, fsSelbst = false;
  function echt(an) {
    const de = document.documentElement;
    try {
      if (an && !fsEl()) { const r = (de.requestFullscreen || de.webkitRequestFullscreen)?.call(de); r?.catch?.(() => { }); }
      if (!an && fsEl()) { fsSelbst = true; const r = (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); r?.catch?.(() => { }); }
    } catch { }
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, () => {
    if (fsEl()) { echtesVoll = true; }
    else if (echtesVoll) echtesVoll = false; // endet das Vollbild (App gewechselt, Esc, Wischgeste), bleibt die Tafelansicht offen
    fsSelbst = false; oben(); dispatchEvent(new Event("resize"));
  }));
  /* geschlossen wird nur mit Esc oder dem X – dann merkt sich das Portal nicht mehr, dass die Tafelansicht offen war */
  function verlassen() {
    try { localStorage.removeItem("gsp.kwOffen"); } catch { }
    let ziel = sessionStorage.getItem("gsp.kwZurueck") || "#/";
    if (/^#\/klasse/.test(ziel)) ziel = "#/";
    location.hash = ziel;
  }
  /* obere Leiste: Werkzeuge in der Mitte, rechts Vollbild-Schalter und Schließen */
  function oben() {
    let l = $("#kwVL"), x = $("#kwX");
    if (!l) { l = document.createElement("div"); l.id = "kwVL"; l.className = "kw-vl"; document.body.append(l); }
    if (!x) { x = document.createElement("div"); x.id = "kwX"; x.className = "kw-x"; document.body.append(x); }
    if (!aktivW) { l.hidden = x.hidden = true; return; }
    l.hidden = x.hidden = false;
    const k = klasse();
    l.innerHTML = `<nav>${REIHE.map(w => `<a href="#/klasse/${w}" class="${w === aktivW ? "aktiv" : ""}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${W[w].name}</span></a>`).join("")}</nav>
      ${D.klassen.length > 1 ? `<label class="kw-klassenwahl">${ic("M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6")}<select id="kwKlasse">${D.klassen.map(x => `<option value="${x.id}" ${x === k ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>` : ""}`;
    x.innerHTML = `${fsGeht() ? `<button class="kw-x-voll" data-tip="${fsEl() ? "Vollbild verlassen (v)" : "Vollbild (v)"}">${fsEl() ? IC.vollAus : IC.voll}</button>` : ""}
      <button class="kw-x-zu" data-tip="Schließen (Esc)" aria-label="Schließen">${ic("M6 6l12 12M18 6 6 18")}</button>`;
    $("#kwKlasse", l)?.addEventListener("change", e => { D.aktiv = e.target.value; speichern(); zeige(aktivW, ctx); });
    x.style.setProperty("--kw-xn", x.querySelectorAll("button").length); l.style.setProperty("--kw-xn", x.querySelectorAll("button").length);
    $(".kw-x-zu", x).onclick = verlassen;
    $(".kw-x-voll", x)?.addEventListener("click", () => echt(!fsEl()));
  }
  /* oberen Rand beobachten */
  let obenT = 0;
  function obenZeigen(an, dauer) {
    clearTimeout(obenT);
    if (an) { document.body.classList.add("kw-oben"); if (dauer) obenT = setTimeout(() => obenZeigen(false), dauer); }
    else obenT = setTimeout(() => { if (!$(".kw-vl:hover, .kw-x:hover") && !$("#kwKlasse:focus")) document.body.classList.remove("kw-oben"); else obenZeigen(true, 1500); }, 700);
  }
  addEventListener("pointermove", e => {
    if (!aktivW || e.pointerType === "touch") return;
    if (e.clientY < 70) obenZeigen(true); else if (e.clientY > 150 && document.body.classList.contains("kw-oben")) obenZeigen(false);
  }, { passive: true });
  document.addEventListener("pointerleave", e => { if (aktivW && e.clientY <= 4) obenZeigen(true); });
  addEventListener("pointerdown", e => { if (aktivW && e.pointerType === "touch" && !e.target.closest?.(".kw-vl, .kw-x")) obenZeigen(true, 4000); }, { passive: true, capture: true });

  /* Ruhe: nach 3,5 s ohne Bewegung Steuerleiste und Mauszeiger ausblenden */
  let ruheT = 0;
  function wach() {
    document.body.classList.remove("kw-ruhig"); clearTimeout(ruheT);
    if (!aktivW) return;
    ruheT = setTimeout(function ruhe() {
      // nur ein offenes Einstellungsfenster oder ein Eingabefeld hält die Leisten offen – sonst zählt allein, ob sich etwas bewegt
      if ($(".kw-pop") || document.activeElement?.matches?.("input, textarea, select, [contenteditable]")) { ruheT = setTimeout(ruhe, 2000); return; }
      document.activeElement?.blur?.(); document.body.classList.remove("kw-oben"); document.body.classList.add("kw-ruhig");
    }, 3500);
  }
  ["pointermove", "pointerdown", "keydown", "wheel"].forEach(ev => addEventListener(ev, () => { if (aktivW) wach(); }, { passive: true, capture: true }));
  /* Esc schließt (offenes Popover zuerst), „v“ schaltet das Vollbild des Browsers */
  document.addEventListener("keydown", e => {
    if (!aktivW || !/^#\/klasse/.test(location.hash)) return;
    if (e.target.matches?.("input, textarea, select") || e.target.isContentEditable || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); if ($(".kw-pop")) $(".kw-pop").remove(); else verlassen(); }
    else if (e.key === "v") { e.preventDefault(); echt(!fsEl()); }
  }, true);
  /* Seite verlassen: Werkzeug aufräumen (Mikrofon aus usw.), Tafelansicht und Vollbild beenden */
  addEventListener("hashchange", () => {
    if (!/^#\/klasse/.test(location.hash)) {
      if (aktivW) W[aktivW].weg?.(); aktivW = null;
      try { localStorage.removeItem("gsp.kwOffen"); } catch { }
      document.body.classList.remove("kw-modus", "kw-voll", "kw-ruhig", "kw-oben");
      if (fsEl()) echt(false);
      $(".kw-pop")?.remove(); oben();
    }
    timerChip();
  });

  /* ---------- Timer-Zustand (läuft über Seitenwechsel weiter) ---------- */
  const T = { dauer: 5 * 60e3, ende: 0, rest: 5 * 60e3, laeuft: false, modus: "ab", start: 0, gelaufen: 0, fertig: false, hoerer: new Set() };
  let tick = 0;
  function timerTakt() {
    clearInterval(tick);
    tick = setInterval(() => {
      if (!T.laeuft) return;
      if (T.modus === "ab") {
        T.rest = Math.max(0, T.ende - Date.now());
        if (T.rest <= 0) { T.laeuft = false; T.fertig = true; T.hoerer.forEach(f => f("ende")); }
      } else T.gelaufen = Date.now() - T.start;
      T.hoerer.forEach(f => f("tick")); timerChip();
    }, 200);
  }
  const zeit = ms => { const s = Math.ceil(ms / 1000), m = Math.floor(s / 60); return m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${m}:${String(s % 60).padStart(2, "0")}`; };
  function timerChip() {
    /* im Vollbild fehlt die Kopfzeile: dort zeigt eine kleine Uhr oben rechts den laufenden Timer */
    let mini = $("#kwMini");
    if (!mini) { mini = document.createElement("a"); mini.id = "kwMini"; mini.className = "kw-mini-timer"; mini.href = "#/klasse/timer"; document.body.append(mini); }
    const miniZeigen = aktivW && aktivW !== "timer" && (T.laeuft || T.fertig);
    mini.hidden = !miniZeigen;
    if (miniZeigen) { mini.classList.toggle("fertig", T.fertig); mini.innerHTML = ic(UHR) + `<b>${T.fertig ? "0:00" : zeit(T.modus === "ab" ? T.rest : T.gelaufen)}</b>`; }
    let chip = $("#kwTimerChip");
    const zeigen = (T.laeuft || T.fertig) && aktivW !== "timer";
    if (!chip && zeigen) {
      chip = document.createElement("a"); chip.id = "kwTimerChip"; chip.className = "kw-timer-chip"; chip.href = "#/klasse/timer"; chip.dataset.tip = "Timer";
      $(".kopf-zeile .knoepfe")?.prepend(chip);
    }
    if (!chip) return;
    chip.hidden = !zeigen;
    if (zeigen) { chip.classList.toggle("fertig", T.fertig); chip.innerHTML = ic(UHR) + `<b>${T.fertig ? "0:00" : zeit(T.modus === "ab" ? T.rest : T.gelaufen)}</b>`; }
  }

  /* ---------- Kleinteile für die Werkzeuge ---------- */
  /* ruhiger Gong (Web Audio), keine Tondatei nötig */
  let ac;
  function gong(stark = 1) {
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime;
      [[523.25, 0], [659.25, .18], [783.99, .36]].forEach(([f, d]) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.22 * stark, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + 1.8);
        o.start(t + d); o.stop(t + d + 1.9);
      });
    } catch { }
  }
  /* Popover für Einstellungen: öffnet unter dem Knopf, zweiter Klick schließt */
  function pop(knopf, html, bind) {
    const alt = $(".kw-pop"); const war = alt?.dataset.fuer === knopf.id; alt?.remove();
    if (war) return null;
    const p = document.createElement("div"); p.className = "kw-pop"; p.dataset.fuer = knopf.id; p.innerHTML = html;
    document.body.append(p);
    const r = knopf.getBoundingClientRect(), w = p.offsetWidth;
    const hoch = p.offsetHeight, oben = r.bottom + 8 + hoch > innerHeight - 8 && r.top - 8 - hoch > 8;
    p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; p.style.top = (oben ? r.top - 8 - hoch : Math.min(r.bottom + 8, innerHeight - hoch - 8)) + "px";
    p.classList.toggle("oben", oben);
    const zu = e => { if (!p.contains(e.target) && !knopf.contains(e.target)) { p.remove(); document.removeEventListener("pointerdown", zu, true); } };
    setTimeout(() => document.addEventListener("pointerdown", zu, true));
    bind?.(p);
    return p;
  }
  /* Hinweis, wenn noch keine Klasse da ist */
  function ohneKlasse(el, was) {
    el.innerHTML = `<div class="kw-leer">${ic("M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6")}
      <b>${esc(was)}</b><a class="kw-knopf haupt" href="#/klasse/liste">${ic("M12 5v14M5 12h14")}Klassenliste anlegen</a></div>`;
  }
  /* Farben der Gruppen: eine ruhige Pastell-Familie */
  const FARBEN = ["#dbe7fc", "#fde1d8", "#d7f0e0", "#fdf0c4", "#e9defb", "#d6eef6", "#fbe0ec", "#e8ecd2", "#f6e3cf", "#dfe4f2"];
  const FARB_RAND = ["#5b8fe6", "#e58466", "#4fae7a", "#d9a92c", "#9473db", "#4aa3c4", "#d9729c", "#8f9a4c", "#c98a4c", "#7182b3"];

  window.KL = { D, $, $$, esc, ic, uid, heute, speichern, klasse, klasseAnlegen, weg, wegSetzen, anwesend, niveau, einst,
    werkzeug, zeige, W, REIHE, T, timerTakt, timerChip, zeit, gong, pop, ohneKlasse, FARBEN, FARB_RAND,
    get aktiv() { return aktivW; }, neu: () => zeige(aktivW, ctx), verlassen, ICON_EINST, AUGE, AUGE_ZU };
  timerTakt();
})();
