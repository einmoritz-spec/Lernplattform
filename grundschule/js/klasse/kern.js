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
  const einst = (werkzeug, std) => (D.einst[werkzeug] = { ...std, ...(D.einst[werkzeug] || {}) });

  /* ---------- Werkzeuge ---------- */
  const W = {}, REIHE = [];
  function werkzeug(id, def) { W[id] = def; if (!REIHE.includes(id)) REIHE.push(id); }
  let aktivW = null, ctx = null;

  const IC = {
    voll: ic("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"),
    vollAus: ic("M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"),
  };

  function zeige(id, c) {
    ctx = c;
    if (!W[id]) id = REIHE[0];
    if (aktivW && aktivW !== id) W[aktivW].weg?.();
    aktivW = id;
    document.body.classList.add("kw-modus");
    c.kopf("");
    const k = klasse();
    c.unterleiste(REIHE.map(w => `<a href="#/klasse/${w}" class="ul-l ${w === id ? "aktiv" : ""}">${W[w].name}</a>`).join("")
      + `<div class="rechts kw-rechts">${D.klassen.length > 1 ? `<label class="kw-klassenwahl">${ic("M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6")}<select id="kwKlasse">${D.klassen.map(x => `<option value="${x.id}" ${x === k ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>` : ""}
        <button class="kw-ul-knopf" id="kwVoll" data-tip="Vollbild">${document.fullscreenElement ? IC.vollAus : IC.voll}</button></div>`);
    $("#kwKlasse")?.addEventListener("change", e => { D.aktiv = e.target.value; speichern(); zeige(aktivW, ctx); });
    $("#kwVoll").onclick = () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(() => { }); };
    const h = c.haupt();
    h.innerHTML = `<div class="kw-seite kw-${id}" id="kwSeite"></div>`;
    W[id].zeige($("#kwSeite"), { klasse: klasse(), c });
    timerChip();
  }
  document.addEventListener("fullscreenchange", () => { const b = $("#kwVoll"); if (b) b.innerHTML = document.fullscreenElement ? IC.vollAus : IC.voll; });
  /* Seite verlassen: Werkzeug aufräumen (Mikrofon aus usw.) */
  addEventListener("hashchange", () => {
    if (!/^#\/klasse/.test(location.hash)) { if (aktivW) W[aktivW].weg?.(); aktivW = null; document.body.classList.remove("kw-modus"); }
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
    let chip = $("#kwTimerChip");
    const zeigen = (T.laeuft || T.fertig) && aktivW !== "timer";
    if (!chip && zeigen) {
      chip = document.createElement("a"); chip.id = "kwTimerChip"; chip.className = "kw-timer-chip"; chip.href = "#/klasse/timer"; chip.dataset.tip = "Timer";
      $(".kopf-zeile .knoepfe")?.prepend(chip);
    }
    if (!chip) return;
    chip.hidden = !zeigen;
    if (zeigen) { chip.classList.toggle("fertig", T.fertig); chip.innerHTML = ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>') + `<b>${T.fertig ? "0:00" : zeit(T.modus === "ab" ? T.rest : T.gelaufen)}</b>`; }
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
    p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + "px"; p.style.top = (r.bottom + 8) + "px";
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
    get aktiv() { return aktivW; }, neu: () => zeige(aktivW, ctx) };
  timerTakt();
})();
