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
  const speichern = sofort => { clearTimeout(speicherT); const f = () => abl.sichern(); sofort ? f() : (speicherT = setTimeout(f, 200)); };
  addEventListener("pagehide", () => speichern(true));
  /* zweites Fenster (Tafel auf dem zweiten Bildschirm) hat gespeichert: dessen Stand mit dem eigenen mischen (gemeinsam/zusammen.js) –
     sonst würde dieses Fenster den älteren Stand zurückschreiben */
  function ergaenzen() {
    for (const [k, v] of Object.entries(leer())) D[k] ??= v;
    D.klassen.forEach(k => { k.einst ||= structuredClone(D.einst); k.ablauf ||= structuredClone(D.ablauf); });
  }
  const abl = Zusammen.ablage(LS, () => D, ergaenzen);
  const neuLaden = () => abl.sichern();

  /* Alles gilt je Klasse: Einstellungen der Werkzeuge (Ampel, Timer, Gruppen …) und der Tagesplan liegen in der Klasse.
     D.einst / D.ablauf bleiben nur für „noch keine Klasse“ und als Vorlage. Ältere Daten: jede Klasse bekommt einmalig eine Kopie. */
  const leerAblauf = () => ({ vorlagen: {}, tage: {} });
  D.einst ||= {}; D.ablauf ||= leerAblauf();
  D.klassen.forEach(k => { k.einst ||= structuredClone(D.einst); k.ablauf ||= structuredClone(D.ablauf); });

  const neueKlasse = name => ({ id: uid(), name: name || "Meine Klasse", kinder: [], spalten: [{ id: "allg", name: "Allgemein" }],
    regeln: [], weg: { datum: "", ids: [] }, gezogen: [], verlauf: [], teams: [], einst: {}, ablauf: leerAblauf() });
  function klasse() {
    let k = D.klassen.find(x => x.id === D.aktiv);
    if (!k && D.klassen.length) { k = D.klassen[0]; D.aktiv = k.id; }
    if (k) { k.einst ||= structuredClone(D.einst); k.ablauf ||= structuredClone(D.ablauf); }
    return k || null;
  }
  /* neue Klasse: Einstellungen und Klingelzeiten der bisherigen Klasse als Start, Tagesplan leer */
  function klasseAnlegen(name) {
    const vor = klasse(), k = neueKlasse(name);
    k.einst = structuredClone(vor?.einst || D.einst);
    const r = (vor?.ablauf || D.ablauf).raster; if (r) k.ablauf.raster = structuredClone(r);
    k.ablauf.v2 = true;
    D.klassen.push(k); D.aktiv = k.id; speichern(); return k;
  }
  const ablauf = () => klasse()?.ablauf || D.ablauf;
  /* „heute abwesend“ gilt nur für den Tag */
  function weg(k = klasse()) { if (!k) return new Set(); if (k.weg.datum !== heute()) k.weg = { datum: heute(), ids: [] }; return new Set(k.weg.ids); }
  function wegSetzen(id, an, k = klasse()) { const w = weg(k); an ? w.add(id) : w.delete(id); k.weg = { datum: heute(), ids: [...w] }; speichern(); }
  const anwesend = (k = klasse()) => { if (!k) return []; const w = weg(k); return k.kinder.filter(c => !w.has(c.id)); };
  const niveau = (kind, spalte = "allg") => kind.n?.[spalte] ?? kind.n?.allg ?? 3;
  /* Jahrgang je Kind (optional, nur bei gemischter Klasse): c.j = 1–4, fehlt = nicht angegeben; c.js = Schuljahr des Eintrags (rückt automatisch auf). Nie auf der Tafel sichtbar (wie Niveaus). */
  const jgNorm = j => window.Schuljahr.norm(j);
  /* Jahrgang eines Kindes am Tag datum (Standard heute): rückt mit dem Schuljahr auf (c.j + c.js, js/schuljahr.js); 1–4, 5 = weitere Schule */
  const jahrgang = (c, datum) => window.Schuljahr.jahrgang(c, datum);
  /* wie jahrgang, aber nur 1–4 – „weitere Schule“ zählt in keiner Jahrgangs-Gruppierung */
  const jgZaehlt = (c, datum) => { const j = jahrgang(c, datum); return j && j <= 4 ? j : undefined; };
  const bereich = d => { d = d.filter(Boolean); if (!d.length) return []; const a = Math.min(...d), b = Math.max(...d); return Array.from({ length: b - a + 1 }, (_, i) => a + i); };
  /* Jahrgänge der Klasse: aus der verknüpften Planungs-Klasse (k.tafel), sonst aus dem Namen („1/2“, „1–3“), sonst aus den Jahrgängen der Kinder */
  function jahrgaenge(k = klasse()) {
    if (!k) return [];
    try {
      const z = (JSON.parse(localStorage.getItem("gsp.planung.klassen")) || {}).liste?.find(x => x.tafel === k.id);
      if (z?.stufe) return bereich((String(z.stufe).match(/[1-4]/g) || []).map(Number));
    } catch { }
    const m = /(?:^|\D)([1-4])\s*(?:[-–/+]|bis)\s*([1-4])(?:\D|$)/.exec(String(k.name || ""));
    if (m) return bereich([+m[1], +m[2]]);
    return bereich((k.kinder || []).map(c => jgZaehlt(c)));
  }
  // immer dasselbe gespeicherte Objekt zurückgeben (fehlende Werte nur ergänzen) – sonst geht z. B. „E().x = !E().x“ ins Leere
  const einst = (werkzeug, std) => { const ort = klasse()?.einst || D.einst, e = ort[werkzeug] ||= {}; for (const k in std) if (!(k in e)) e[k] = std[k]; return e; };

  /* Breite eines Namens in Vielfachen der Schriftgröße (Andika fett), damit lange Namen in Karten und Plätze passen */
  let messen = null;
  const namenBreite = n => { messen ||= document.createElement("canvas").getContext("2d"); messen.font = "700 100px Andika, Nunito, sans-serif"; return messen.measureText(n).width / 100; };

  /* ---------- Werkzeuge ---------- */
  const W = {}, REIHE = [];
  /* Gruppen für Übersicht (uebersicht.js), Menü oben links und die Auswahl je Feld (raster.js); ein neues Werkzeug ohne Eintrag steht unter „Zeigen und spielen“ */
  const GRUPPEN = [["zeit", "Zeit und Ablauf", ["timer", "ablauf", "arbeit", "laut"]], ["kinder", "Kinder", ["ziehen", "gruppen", "sitzplan", "liste"]],
    ["zeigen", "Zeigen und spielen", ["brett", "bild", "film", "thema", "blatt", "karten", "klexikon", "modell", "aktiv"]], ["mehrere", "Mehreres zugleich", ["raster"]]];
  const FOLGE = GRUPPEN.flatMap(g => g[2]), platz = w => { const i = FOLGE.indexOf(w); return i < 0 ? 99 : i; };
  function werkzeug(id, def) { W[id] = def; if (!REIHE.includes(id)) { REIHE.push(id); REIHE.sort((a, b) => platz(a) - platz(b)); } }
  const gruppen = (dabei = inLeisteZeigen) => GRUPPEN.map(([id, name, l], i) => ({ id, name, werkzeuge: REIHE.filter(w => dabei(w) && (l.includes(w) || (i === 2 && !FOLGE.includes(w)))) })).filter(g => g.werkzeuge.length);
  /* zuletzt benutzte Werkzeuge (nur dieses Gerät): stehen am Computer mit Namen neben dem Menüknopf */
  const LS_Z = "gsp.kwZuletzt";
  const zuletzt = () => { try { const l = JSON.parse(localStorage.getItem(LS_Z)); return Array.isArray(l) ? l.filter(w => REIHE.includes(w)) : []; } catch { return []; } };
  function merken(w) { if (REIHE.includes(w)) try { localStorage.setItem(LS_Z, JSON.stringify([w, ...zuletzt().filter(x => x !== w)].slice(0, 6))); } catch { } }
  /* Werkzeuge oben ausblenden (Rechtsklick in der Leiste), wieder einblenden in den Einstellungen des Portals.
     Gilt fürs Gerät, nicht je Klasse; reist mit einer geteilten Einrichtung mit. */
  const ausListe = () => (Array.isArray(D.aus) ? D.aus : (D.aus = []));
  const zeigbar = w => !ausListe().includes(w);
  const inLeisteZeigen = w => zeigbar(w) || w === aktivW;
  function ausblenden(w, an = true) {
    if (!W[w]) return;
    if (an && REIHE.filter(x => x !== w && zeigbar(x)).length === 0) return; // eines bleibt immer
    D.aus = ausListe().filter(x => x !== w && W[x]); if (an) D.aus.push(w);
    speichern();
    if (!aktivW) return;
    if (aktivW === "uebersicht") { zeige("uebersicht", ctx); return; }
    if (an && w === aktivW) { geh("#/klasse/" + REIHE.find(zeigbar)); return; }
    oben(); ctx?.unterleiste(REIHE.filter(inLeisteZeigen).map(x => `<a href="#/klasse/${x}" class="ul-l ${x === aktivW ? "aktiv" : ""}">${W[x].name}</a>`).join(""));
  }
  let aktivW = null, ctx = null;
  /* Wechsel innerhalb der Tafel ohne neuen Verlaufsschritt („Zurück“ schließt die Tafel in einem Schritt) */
  const geh = h => window.GSP_ZURUECK ? GSP_ZURUECK.tafelGehe(h) : (location.hash = h);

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
    if (!W[id]) id = "uebersicht";
    /* geteilte Einrichtung im Link (…?k=…): als neue Klasse übernehmen, dann den Link aufräumen */
    const paket = location.hash.match(/[?&]k=([^&]+)/);
    if (paket) { history.replaceState(history.state, "", location.pathname + location.search + "#/klasse/" + id); uebernehmen(paket[1], true); }
    const neuDa = !aktivW;
    if (aktivW && aktivW !== id) W[aktivW].weg?.();
    $(".kw-pop")?.remove();
    aktivW = id; merken(id);
    document.body.classList.toggle("kw-uebersicht", id === "uebersicht"); // Übersicht: Klasse und Knöpfe bleiben stehen
    /* Klassenwerkzeuge sind immer Tafelansicht: ohne Portal-Kopf; beim Hereinkommen wenn möglich echtes Vollbild */
    document.body.classList.add("kw-modus", "kw-voll");
    // echtes Vollbild nur automatisch an Geräten mit Maus (Tafel-PC, Laptop); am Handy/Tablet zeigt der Browser sonst dauernd einen Hinweis
    if (neuDa && !matchMedia("(pointer: coarse)").matches) echt(true);
    c.kopf("");
    c.unterleiste(REIHE.filter(inLeisteZeigen).map(w => `<a href="#/klasse/${w}" class="ul-l ${w === id ? "aktiv" : ""}">${W[w].name}</a>`).join(""));
    const h = c.haupt();
    h.innerHTML = `<div class="kw-seite kw-${id}" id="kwSeite"></div>`;
    W[id].zeige($("#kwSeite"), { klasse: klasse(), c });
    try { localStorage.setItem("gsp.kwOffen", "#/klasse/" + id); } catch { } // nach einem Neustart der App wieder hierher
    oben(); timerChip(); wach(); bildschirmAn();
    if (neuDa && !istHandy()) { obenHalt = Date.now() + 2500; obenZeigen(true); } // beim Öffnen kurz zeigen, wo die Werkzeuge sind (geht in Ruhe wieder weg)
  }

  /* ---------- Display wach halten ----------
     Solange die Tafel offen ist, geht der Bildschirm nicht aus (Screen Wake Lock). Der Browser löst die Sperre, sobald die Seite
     verdeckt ist – beim Zurückkommen wird sie neu geholt. Kennt ein Gerät das nicht, bleibt alles wie vorher. */
  let sperre = null, sperreHolt = false;
  async function bildschirmAn() {
    if (!aktivW || sperre || sperreHolt || document.visibilityState !== "visible" || !navigator.wakeLock) return;
    sperreHolt = true;
    try {
      const s = await navigator.wakeLock.request("screen");
      if (!aktivW) s.release?.();
      else { sperre = s; s.addEventListener("release", () => { if (sperre === s) sperre = null; }); }
    } catch { /* z. B. Energiesparmodus: beim nächsten Antippen noch einmal */ }
    sperreHolt = false;
  }
  const bildschirmAus = () => { const s = sperre; sperre = null; s?.release?.()?.catch?.(() => { }); };
  document.addEventListener("visibilitychange", bildschirmAn);
  addEventListener("pointerdown", bildschirmAn, { passive: true });

  /* ---------- Tafelansicht ----------
     Nur das Werkzeug. Maus an den oberen Rand (oder Antippen): Werkzeugwahl und Schließen-Knopf erscheinen.
     Esc schließt die Tafel und führt zurück zur Seite davor. „v“ schaltet das echte Vollbild des Browsers. */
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
    // im Vollbild fängt sonst der Browser Esc ab (beendet nur das Vollbild) – so schließt Esc wie gewohnt Fenster und Tafel; Vollbild verlassen: Esc gedrückt halten oder „v“
    try { if (fsEl()) navigator.keyboard?.lock?.(["Escape"])?.catch?.(() => { }); else navigator.keyboard?.unlock?.(); } catch { }
    if (fsEl()) { echtesVoll = true; }
    else if (echtesVoll) echtesVoll = false; // endet das Vollbild (App gewechselt, Esc, Wischgeste), bleibt die Tafelansicht offen
    fsSelbst = false; oben(); dispatchEvent(new Event("resize"));
  }));
  /* geschlossen wird nur mit Esc oder dem X – dann merkt sich das Portal nicht mehr, dass die Tafelansicht offen war */
  function verlassen() {
    if (nurTafel()) return; // geteiltes Tafeltool: es gibt nichts dahinter
    try { localStorage.removeItem("gsp.kwOffen"); } catch { }
    let ziel = sessionStorage.getItem("gsp.kwZurueck") || "#/";
    if (/^#\/klasse/.test(ziel)) ziel = "#/";
    // im Verlauf zurück (dann öffnet „Zurück“ danach nicht wieder die Tafel); nur wenn es keine Seite davor gibt, zum gemerkten Ziel
    if (window.GSP_ZURUECK) GSP_ZURUECK.seiteZurueck(ziel); else location.hash = ziel;
  }
  /* Tafel auf den zweiten Bildschirm (js/bildschirm.js): dort weiter, hier zurück ins Portal */
  const tvGeht = () => !!window.Bildschirm && !Bildschirm.IST_TV && !nurTafel() && "BroadcastChannel" in window;
  async function aufTv() {
    $(".kw-pop")?.remove();
    if (fsEl()) echt(false);
    if (await Bildschirm.starten(aktivW)) verlassen();
  }
  /* obere Leiste: Werkzeuge in der Mitte, rechts Vollbild-Schalter und Schließen */
  function oben() {
    let l = $("#kwVL"), x = $("#kwX");
    if (!l) { l = document.createElement("div"); l.id = "kwVL"; l.className = "kw-vl"; document.body.append(l); }
    if (!x) { x = document.createElement("div"); x.id = "kwX"; x.className = "kw-x"; document.body.append(x); }
    if (!aktivW) { l.hidden = x.hidden = true; return; }
    l.hidden = x.hidden = false;
    const k = klasse(), handy = istHandy(); warHandy = handy;
    document.body.classList.toggle("kw-handy", handy); l.classList.toggle("knapp", handy && $("#kwMini")?.hidden === false);
    if (aktivW === "uebersicht") l.classList.remove("links", "menue"), document.body.classList.remove("kw-oben-links"), l.hidden = handy || !k;
    if (handy) { l.classList.remove("links", "menue"); document.body.classList.remove("kw-oben-links"); obenHandy(l, x); return; }
    l.innerHTML = `${menueKnopf()}<nav>${REIHE.filter(inLeisteZeigen).map(w => `<a href="#/klasse/${w}" id="kwVL-${w}" data-w="${w}" class="${w === aktivW ? "aktiv" : ""}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${W[w].name}</span></a>`).join("")}</nav>
      <div class="kw-vl-zuletzt">${zuletztOben().map(w => `<a href="#/klasse/${w}" data-w="${w}">${ic(W[w].ic || "M4 4h16v16H4z")}<span>${esc(W[w].name)}</span></a>`).join("")}</div>
      ${aktivW === "raster" && KL.rasterWahl ? `<button class="kw-ra-knopf" id="kwRaWahl" data-tip="Anordnung wählen">${KL.rasterBild()}${ic("M7 10l5 5 5-5", ' class="pf"')}</button>` : ""}
      ${k ? `<button class="kw-klassenwahl" id="kwKlasse" data-tip="Klasse wechseln (k)">${ic(KIDS)}<b>${esc(k.name)}</b>${ic("M7 10l5 5 5-5", ' class="pf"')}</button>` : ""}`;
    const da = aktivW !== "uebersicht";
    x.innerHTML = `${da && !sichtbar("timer") && $("#kwMini")?.hidden !== false ? `<button class="kw-x-uhr" data-tip="Timer hier einblenden (t)">${ic(UHR)}</button>` : ""}${da && KL.stift ? `<button class="kw-x-stift ${KL.stift.an ? "an" : ""}" data-tip="Stift (s)">${ic(KL.stift.ic)}</button>` : ""}${tvGeht() ? `<button class="kw-x-tv" data-tip="Auf zweitem Bildschirm zeigen">${ic(Bildschirm.IC)}</button>` : ""}<button class="kw-x-teilen" data-tip="Tafel teilen">${ic(TEILEN)}</button>${fsGeht() ? `<button class="kw-x-voll" data-tip="${fsEl() ? "Vollbild verlassen (v)" : "Vollbild (v)"}">${fsEl() ? IC.vollAus : IC.voll}</button>` : ""}
      ${nurTafel() ? "" : `<button class="kw-x-zu" data-tip="Schließen (Esc)" aria-label="Schließen">${ic("M6 6l12 12M18 6 6 18")}</button>`}`;
    $("#kwMenue", l).onclick = e => menueHandy(e.currentTarget);
    $("#kwKlasse", l)?.addEventListener("click", e => klassenWahl(e.currentTarget));
    l.oncontextmenu = e => { const a = e.target.closest("a[data-w]"); if (a) { e.preventDefault(); werkzeugMenue(a); } };
    $("#kwRaWahl", l)?.addEventListener("click", e => KL.rasterWahl(e.currentTarget));
    x.style.setProperty("--kw-xn", x.querySelectorAll("button").length); l.style.setProperty("--kw-xn", x.querySelectorAll("button").length);
    eng();
    $(".kw-x-zu", x)?.addEventListener("click", verlassen);
    $(".kw-x-teilen", x)?.addEventListener("click", teilen);
    $(".kw-x-tv", x)?.addEventListener("click", aufTv);
    $(".kw-x-stift", x)?.addEventListener("click", () => KL.stift.schalten());
    $(".kw-x-uhr", x)?.addEventListener("click", () => miniAuf());
    $(".kw-x-voll", x)?.addEventListener("click", () => echt(!fsEl()));
  }
  /* Handy: statt der Leiste oben links ein Knopf mit dem Werkzeugnamen und Pfeil, rechts nur Schließen.
     Der Pfeil klappt alles andere auf: Werkzeuge, Anordnung, Klasse, Timer, Stift, zweiter Bildschirm, Teilen, Vollbild. */
  const PFEIL = "M7 10l5 5 5-5";
  const menueKnopf = () => `<button class="kw-menue-knopf" id="kwMenue" aria-haspopup="true" aria-label="${esc(W[aktivW].name)}, Menü öffnen">${ic(W[aktivW].ic || "M4 4h16v16H4z")}<b>${esc(W[aktivW].name)}</b>${ic(PFEIL, ' class="pf"')}</button>`;
  function obenHandy(l, x) {
    l.innerHTML = menueKnopf();
    x.innerHTML = nurTafel() ? "" : `<button class="kw-x-zu" aria-label="Schließen">${ic("M6 6l12 12M18 6 6 18")}</button>`;
    $("#kwMenue", l).onclick = e => menueHandy(e.currentTarget);
    $(".kw-x-zu", x)?.addEventListener("click", verlassen);
  }
  /* Tablet und Computer: Derselbe Knopf klappt nur die Werkzeuge auf; alles andere steht daneben (eng) */
  function menueHandy(knopf) {
    const k = klasse(), tun = { uhr: miniAuf, stift: () => KL.stift.schalten(), tv: aufTv, teilen, voll: () => echt(!fsEl()), klasse: () => klassenWahl(knopf), raster: () => KL.rasterWahl(knopf) };
    const unten = [
      !sichtbar("timer") && $("#kwMini")?.hidden !== false && ["uhr", ic(UHR), "Timer"],
      KL.stift && ["stift", ic(KL.stift.ic), KL.stift.an ? "Stift aus" : "Stift"],
      tvGeht() && ["tv", ic(Bildschirm.IC), "Bildschirm"],
      ["teilen", ic(TEILEN), "Teilen"],
      fsGeht() && ["voll", fsEl() ? IC.vollAus : IC.voll, fsEl() ? "Verkleinern" : "Vollbild"],
    ].filter(Boolean);
    pop(knopf, `${gruppen().map(g => `<section class="kw-me-gruppe"><h4>${esc(g.name)}</h4><nav class="kw-me-werkz">${g.werkzeuge.map(w => `<a href="#/klasse/${w}" data-w="${w}"${w === aktivW ? ' class="aktiv" aria-current="page"' : ""}>${ic(W[w].ic || "M4 4h16v16H4z")}<span>${esc(W[w].name)}</span></a>`).join("")}</nav></section>`).join("")}
      ${!warHandy ? "" : `${aktivW === "raster" || k ? `<div class="kw-me-zeilen">${aktivW === "raster" ? `<button data-m="raster">${KL.rasterBild()}<span>Anordnung wählen</span>${ic(PFEIL, ' class="pf"')}</button>` : ""}
        ${k ? `<button data-m="klasse">${ic(KIDS)}<span>${esc(k.name)}</span>${ic(PFEIL, ' class="pf"')}</button>` : ""}</div>` : ""}
      <div class="kw-me-tun">${unten.map(([m, bild, t]) => `<button data-m="${m}"${m === "stift" && KL.stift.an ? ' class="an"' : ""}>${bild}<span>${t}</span></button>`).join("")}</div>`}`, p => {
      p.classList.add("kw-me-pop");
      p.style.left = p.style.top = ""; p.classList.remove("oben"); // Platz steht im CSS: immer unter dem Pfeil
      p.onclick = ev => {
        if (ev.target.closest("a")) { p.remove(); return; }
        const b = ev.target.closest("[data-m]"); if (!b) return; p.remove(); tun[b.dataset.m]();
      };
      p.oncontextmenu = ev => { const a = ev.target.closest("a[data-w]"); if (a) { ev.preventDefault(); werkzeugMenue(a); } }; // lange drücken: ausblenden
    });
  }
  /* Rechtsklick auf ein Werkzeug oben: ausblenden. Im geteilten Tafeltool gibt es keine Portal-Einstellungen –
     dort stehen die ausgeblendeten Werkzeuge zum Wiedereinblenden mit im Menü. */
  function werkzeugMenue(a) {
    const w = a.dataset.w, letztes = REIHE.filter(x => x !== w && zeigbar(x)).length === 0;
    const weg = nurTafel() ? ausListe().filter(x => W[x]) : [];
    const r = a.getBoundingClientRect(); // vorher messen: am Handy verschwindet das Menü, in dem a steht
    pop(a, `<div class="kw-fw-liste">
        <button data-aus ${letztes ? "disabled" : ""}>${ic(AUGE_ZU)}<span>Ausblenden</span></button>
        ${weg.map(x => `<button data-ein="${x}">${ic(W[x].ic || "M4 4h16v16H4z")}<span>${esc(W[x].name)} einblenden</span></button>`).join("")}</div>`, p => {
      p.classList.add("kw-fw-pop", "kw-wz-pop");
      p.style.top = Math.max(8, Math.min(innerHeight - p.offsetHeight - 8, r.bottom + 8)) + "px";
      p.style.left = Math.max(8, Math.min(innerWidth - p.offsetWidth - 8, r.left + r.width / 2 - p.offsetWidth / 2)) + "px"; // schmaler als üblich: neu mittig unter das Symbol
      p.onclick = ev => {
        const b = ev.target.closest("button"); if (!b || b.disabled) return; p.remove();
        if (b.hasAttribute("data-aus")) ausblenden(w); else ausblenden(b.dataset.ein, false);
      };
    });
  }
  /* ---------- Teilen ----------
     Link öffnet nur das Tafeltool (?tafel): ohne Portal, ohne Schließen; Empfänger legen eigene Klassen an –
     Namen der eigenen Kinder werden nie mitgeschickt. */
  const TEILEN = '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>';
  const nurTafel = () => new URLSearchParams(location.search).has("tafel");
  /* Teilen-Fenster: nur das Werkzeug, mit Einrichtung (ohne Namen) oder mit der ganzen Klasse.
     Die Daten stecken gepackt hinter dem # im Link – sie gehen an keinen Server, nur an den, der den Link bekommt. */
  const b64u = buf => { let t = ""; new Uint8Array(buf).forEach(b => t += String.fromCharCode(b)); return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const vonB64u = t => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  async function packen(obj) {
    const roh = new Blob([JSON.stringify(obj)]);
    if (!window.CompressionStream) return "j" + b64u(await roh.arrayBuffer());
    return "z" + b64u(await new Response(roh.stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer());
  }
  async function entpacken(t) {
    const b = new Blob([vonB64u(t.slice(1))]);
    return JSON.parse(await (t[0] === "z" ? new Response(b.stream().pipeThrough(new DecompressionStream("deflate-raw"))) : new Response(b)).text());
  }
  /* Links mit Namen sind immer verschlüsselt (AES-GCM, Schlüssel aus dem Passwort per PBKDF2) –
     im Link steht dann nur Zufallssalat, auch der Klassenname ist nicht lesbar. Kennzeichen „v“. */
  const kannKrypto = () => !!(window.crypto?.subtle);
  const RUNDEN = 250000;
  async function schluessel(pw, salz) {
    const roh = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salz, iterations: RUNDEN, hash: "SHA-256" }, roh, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function verschluesseln(obj, pw) {
    const klar = new TextEncoder().encode(await packen(obj));
    const salz = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const geheim = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await schluessel(pw, salz), klar));
    const alles = new Uint8Array(28 + geheim.length); alles.set(salz); alles.set(iv, 16); alles.set(geheim, 28);
    return "v" + b64u(alles);
  }
  async function entschluesseln(text, pw) {
    const alles = vonB64u(text.slice(1));
    const klar = await crypto.subtle.decrypt({ name: "AES-GCM", iv: alles.slice(16, 28) }, await schluessel(pw, alles.slice(0, 16)), alles.slice(28));
    return entpacken(new TextDecoder().decode(klar));
  }
  /* Empfang eines verschlüsselten Links: Passwort eintippen */
  function passwortFragen(text) {
    const o = ov(`<div class="kw-ov-kopf"><b>Passwort</b><button class="kw-ov-zu" aria-label="Schließen">${ic("M6 6l12 12M18 6 6 18")}</button></div>
      <div class="kw-pw"><input type="password" id="kwPw" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Passwort der geteilten Klasse">
        <button class="kw-knopf haupt" data-ok>${ic("M5 12l5 5 9-10")}Öffnen</button></div><div class="kw-pw-fehler" hidden>Das Passwort stimmt nicht.</div>`, "kw-teilen kw-pwf");
    const ein = $("#kwPw", o), ok = async () => {
      if (!ein.value) return;
      $("[data-ok]", o).disabled = true;
      try { const p = await entschluesseln(text, ein.value); ovZu(true); await einbauen(p); }
      catch { $("[data-ok]", o).disabled = false; $(".kw-pw-fehler", o).hidden = false; ein.select(); }
    };
    $("[data-ok]", o).onclick = ok; $(".kw-ov-zu", o).onclick = () => ovZu(true);
    ein.onkeydown = e => { if (e.key === "Enter") ok(); if (e.key === "Escape") { e.stopPropagation(); ovZu(true); } };
    setTimeout(() => ein.focus(), 50);
  }
  function paketVon(k, art) {
    const a = k.ablauf || {}, t = a.tage?.[heute()];
    const p = { v: 1, name: k.name, einst: k.einst || {}, ablauf: { raster: a.raster, vorlagen: a.vorlagen || {}, tage: t ? { [heute()]: t } : {}, v2: true } };
    if (ausListe().length) p.aus = [...ausListe()];
    /* Sitzplan: ohne Namen nur die Tische, mit Klasse auch, wer wo sitzt */
    if (k.sitz?.plaene?.length) p.sitz = { aktiv: k.sitz.aktiv, plaene: k.sitz.plaene.map(q => ({ id: q.id, name: q.name, tische: q.tische, ...(art === "klasse" ? { wer: q.wer, fest: q.fest } : {}) })) };
    if (art === "klasse") Object.assign(p, { kinder: k.kinder, spalten: k.spalten, regeln: k.regeln, teams: k.teams || [], fest: k.fest || null, weg: k.weg });
    return p;
  }
  /* ---------- Blätter und eigene Bilder, die die Einrichtung zeigt ----------
     Die Karten merken sich nur Verweise (Blatt-Nummer, „idb:…“). Beim Teilen geht der Inhalt selbst mit. */
  const ersetzeTexte = (o, f) => {
    if (typeof o === "string") return f(o);
    if (Array.isArray(o)) return o.map(x => ersetzeTexte(x, f));
    if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, ersetzeTexte(v, f)]));
    return o;
  };
  async function beigaben(p) {
    await window.ABSpeicher?.init().catch(() => { });
    const ids = new Set((window.ABSpeicher?.liste() || []).map(d => d.id)), blaetter = new Set(), bilder = new Set();
    ersetzeTexte([p.einst, p.ablauf], t => { if (t.startsWith("idb:")) bilder.add(t); else if (ids.has(t)) blaetter.add(t); return t; });
    const out = {};
    if (blaetter.size) out.blaetter = [...blaetter].map(id => ABSpeicher.holen(id));
    const daten = {};
    for (const src of bilder) { const d = await window.TafelBild?.url(src).catch(() => ""); if (d) daten[src] = d; }
    if (Object.keys(daten).length) out.bilder = daten;
    return out;
  }
  const gleichesBlatt = (a, b) => JSON.stringify([a.name, a.s, a.bs, a.frei]) === JSON.stringify([b.name, b.s, b.bs, b.frei]);
  /* mitgeschickte Blätter und Bilder hier ablegen; Vorhandenes wird nie überschrieben */
  async function beigabenHolen(p) {
    const neu = new Map();
    for (const [src, d] of Object.entries(p.bilder || {}).slice(0, 60)) {
      if (!/^idb:[a-z0-9]+$/i.test(src) || !/^data:image\/[\w+.-]+;base64,/.test(d)) continue;
      const hier = await window.TafelBild?.ablegen(src, d).catch(() => null);
      if (hier && hier !== src) neu.set(src, hier);
    }
    const blaetter = Array.isArray(p.blaetter) ? p.blaetter.slice(0, 40) : [];
    if (blaetter.length && window.ABSpeicher) {
      await ABSpeicher.init();
      for (const roh of blaetter) {
        if (!roh || !/^[\w-]+$/.test(roh.id)) continue;
        let d; try { d = LPPruefen.blatt(roh); } catch { continue; }
        const da = ABSpeicher.holen(d.id);
        if (da) { if (gleichesBlatt(da, d)) continue; d.id = uid(); neu.set(roh.id, d.id); }
        await ABSpeicher.zurueck(d);
      }
    }
    const um = o => ersetzeTexte(o, t => neu.get(t) || t);
    if (p.einst) p.einst = um(p.einst);
    if (p.ablauf) p.ablauf = um(p.ablauf);
    /* eigene Bilder auch unter „Zuletzt an der Tafel“ führen */
    const bilder = o => { if (!o || typeof o !== "object") return; if (typeof o.src === "string" && o.src.startsWith("idb:")) window.TafelBild?.aufnehmen(o); Object.values(o).forEach(bilder); };
    bilder(p.einst);
  }
  /* Sitzpläne aus einem Link oder einer Datei: nur bekannte Felder */
  function sitzPruefen(s) {
    if (!s || !Array.isArray(s.plaene)) return null;
    const plaene = s.plaene.filter(q => q && Array.isArray(q.tische)).slice(0, 30).map(q => ({ id: String(q.id || uid()), name: String(q.name || "Sitzplan").slice(0, 30),
      tische: q.tische.filter(t => t && /^[ezvskp]$/.test(t.a) && isFinite(t.x) && isFinite(t.y)).slice(0, 80).map(t => ({ id: String(t.id).replace(/[^\w-]/g, ""), a: t.a, x: +t.x, y: +t.y, r: [90, 180, 270].includes(t.r) ? t.r : 0 })),
      wer: q.wer && typeof q.wer === "object" ? Object.fromEntries(Object.entries(q.wer).map(([a, b]) => [String(a), String(b)])) : {}, fest: Array.isArray(q.fest) ? q.fest.map(String) : [] }));
    return plaene.length ? { aktiv: String(s.aktiv || plaene[0].id), plaene } : null;
  }
  /* übernommen wird immer als neue Klasse – vorhandene werden nie überschrieben */
  async function uebernehmen(text, ausLink) {
    if (text[0] === "v") { if (kannKrypto()) passwortFragen(text); else hinweis("Hier nicht möglich", TEILEN); return; }
    try {
      const p = await entpacken(text);
      if (ausLink && !await ABFrage.frage({ titel: "Geteilte Tafel übernehmen?", text: `„${String(p?.name || "Geteilte Klasse").slice(0, 40)}“ kommt als neue Klasse dazu. Deine Klassen bleiben unverändert.`, ja: "Übernehmen" })) return;
      await einbauen(p);
    } catch { hinweis("Link unvollständig", TEILEN); }
  }
  async function einbauen(p) {
    try {
      if (!p || typeof p !== "object") throw 0;
      { const { blaetter, bilder, ...rest } = p; p = { ...LPPruefen.wert(LS, rest), blaetter, bilder }; }
      await beigabenHolen(p).catch(e => console.error(e));
      const k = neueKlasse(String(p.name || "Geteilte Klasse").slice(0, 40));
      if (D.klassen.some(x => x.name === k.name)) k.name += " (geteilt)";
      if (p.einst && typeof p.einst === "object") k.einst = p.einst;
      if (Array.isArray(p.aus)) D.aus = p.aus.filter(x => typeof x === "string").slice(0, 40);
      if (p.ablauf && typeof p.ablauf === "object") k.ablauf = { raster: p.ablauf.raster, vorlagen: p.ablauf.vorlagen || {}, tage: p.ablauf.tage || {}, v2: true };
      if (sitzPruefen(p.sitz)) k.sitz = sitzPruefen(p.sitz);
      if (Array.isArray(p.kinder)) {
        k.kinder = p.kinder.filter(c => c && c.id && c.name).map(c => ({ id: String(c.id), name: String(c.name).slice(0, 60), n: c.n && typeof c.n === "object" ? c.n : {}, ...(jgNorm(c.j) ? { j: jgNorm(c.j), ...(window.Schuljahr.gueltig(c.js) ? { js: c.js } : {}) } : {}) }));
        if (Array.isArray(p.spalten) && p.spalten.length) k.spalten = p.spalten;
        k.regeln = Array.isArray(p.regeln) ? p.regeln : []; k.teams = Array.isArray(p.teams) ? p.teams : [];
        if (p.fest && typeof p.fest === "object" && p.fest.g && typeof p.fest.g === "object") k.fest = { an: !!p.fest.an, g: p.fest.g };
        if (p.weg?.datum === heute() && Array.isArray(p.weg.ids)) k.weg = p.weg;
      }
      D.klassen.push(k); D.aktiv = k.id; speichern(true);
      if (aktivW) zeige(aktivW, ctx);
      hinweis(k.name);
    } catch { hinweis("Link unvollständig", TEILEN); }
  }
  let qrLaden = null;
  const qrLib = () => typeof qrcode === "function" ? Promise.resolve() : (qrLaden ||= new Promise(ok => { const sk = document.createElement("script"); sk.src = "js/blatt/qrcode-lib.js"; sk.onload = sk.onerror = ok; document.head.append(sk); }));
  function qrSvg(text) {
    try {
      const q = qrcode(0, "L"); q.addData(text, "Byte"); q.make();
      const n = q.getModuleCount(); let d = "";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
      return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
    } catch { return ""; }
  }
  /* online die eigene Adresse; in der Windows-App (app://) die Website, sonst wäre der QR-Code am Handy nutzlos (gemeinsam/fachwahl.js) */
  const tafelBasis = () => window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname;
  /* Links bis hierhin kommen auch durch Messenger heil an; alles Größere geht als Datei */
  const LINKMAX = 60000;
  const dateiName = k => ("Tafel " + (k?.name || "")).replace(/[^\p{L}\p{N} _.-]+/gu, " ").replace(/\s+/g, " ").trim();
  function dateiOeffnen() {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".tafel,.txt,text/plain";
    inp.onchange = async () => {
      const t = (await inp.files[0]?.text().catch(() => ""))?.trim();
      if (!t) return;
      if (!/^[vzj][\w-]+$/.test(t)) { hinweis("Keine Tafel-Datei", TEILEN); return; }
      ovZu(true); uebernehmen(t);
    };
    inp.click();
  }
  function teilen() {
    const k = klasse(), kannSenden = !!navigator.share;
    let art = k ? "einr" : "tool", nur = true, url = "", datei = "", lauf = 0;
    const probe = () => new File(["x"], "Tafel.txt", { type: "text/plain" });
    const kannDatei = !!navigator.canShare?.({ files: [probe()] });
    const zahl = (n, ein, viele) => `${n} ${n === 1 ? ein : viele}`;
    const o = ov(`<div class="kw-ov-kopf"><b>Teilen</b><button class="kw-ov-zu" aria-label="Schließen">${ic("M6 6l12 12M18 6 6 18")}</button></div>
      <div class="kw-te">
        <div class="kw-te-links">
          <div class="kw-te-wahl">
            <button data-a="tool"><b>Nur die Tafel</b><small>leer</small></button>
            ${k ? `<button data-a="einr"><b>Mit Einrichtung</b><small>Einstellungen, Tagesplan, Tische, Blätter · ohne Namensliste</small></button>
            ${kannKrypto() ? `<button data-a="klasse"><b>Mit ${/^klasse\b/i.test(k.name) ? "" : "Klasse "}${esc(k.name)}</b><small>alles, auch die ${k.kinder.length} Namen · verschlüsselt</small></button>` : ""}` : ""}
          </div>
          <div class="kw-pw" data-pwzeile hidden><input type="password" id="kwTePw" autocomplete="new-password" autocapitalize="off" spellcheck="false" placeholder="Passwort festlegen (mind. 6 Zeichen)">
            <button class="kw-rund" data-auge data-tip="Passwort zeigen">${ic(AUGE)}</button></div>
          <label class="kw-pop-schalter"><input type="checkbox" checked data-nur><span></span>Öffnet nur die Tafel, ohne Portal</label>
          <div class="kw-te-dabei" hidden></div>
          <div class="kw-te-knoepfe" data-dateizeile hidden><button class="kw-knopf haupt" data-datei>${ic("M12 4v11M7 11l5 5 5-5M4 19h16")}Datei speichern</button>
            ${kannDatei ? `<button class="kw-knopf" data-dateisenden>${ic(TEILEN)}Datei senden</button>` : ""}</div>
          <div class="kw-te-knoepfe"><button class="kw-knopf haupt" data-kopieren>${ic("M9 9h10v11H9zM5 15V4h10")}<span>Link kopieren</span></button>
            ${kannSenden ? `<button class="kw-knopf" data-senden>${ic(TEILEN)}Senden</button>` : ""}</div>
          <button class="kw-te-oeffnen" data-oeffnen>Datei öffnen</button>
        </div>
        <div class="kw-te-qr"></div>
      </div>`, "kw-teilen");
    const bereit = an => { $$("[data-kopieren], [data-senden], [data-datei], [data-dateisenden]", o).forEach(b => b.disabled = !an); if (!an) { url = ""; $(".kw-te-qr", o).innerHTML = ""; } };
    /* Was geht mit? Passt es nicht in einen Link, gibt es die Datei (vollständig) und daneben den Link ohne Blätter und Bilder */
    const zeigeDabei = (p, zuGross) => {
      const d = $(".kw-te-dabei", o), namen = (p?.blaetter || []).map(b => `„${b.s?.titel || b.name}“`), n = Object.keys(p?.bilder || {}).length;
      const liste = [namen.length > 3 ? zahl(namen.length, "Blatt", "Blätter") : namen.join(", "), n ? zahl(n, "Bild", "Bilder") : ""].filter(Boolean).join(", ");
      d.hidden = !liste; d.textContent = zuGross ? `Zu groß für einen Link: ${liste}` : `Dabei: ${liste}`; d.classList.toggle("gross", zuGross);
      $("[data-dateizeile]", o).hidden = !zuGross;
      $("[data-senden]", o)?.toggleAttribute("hidden", zuGross);   // „Senden“ und QR-Code gäben unbemerkt nur den Teil ohne sie weiter
      $("[data-kopieren]", o).classList.toggle("haupt", !zuGross);
      $("[data-kopieren] span", o).textContent = zuGross ? "Link ohne sie" : "Link kopieren";
    };
    async function neu() {
      const meins = ++lauf;
      $$("[data-a]", o).forEach(b => b.classList.toggle("an", b.dataset.a === art));
      $("[data-pwzeile]", o).hidden = art !== "klasse";
      const pw = $("#kwTePw", o).value;
      if (art === "klasse" && pw.length < 6) { bereit(false); zeigeDabei(null, false); return; } // ohne Passwort gibt es keinen Link mit Namen
      bereit(false); datei = "";
      const basis = tafelBasis() + (nur ? "?tafel" : "") + "#/klasse/" + (aktivW || "uebersicht");
      let u = basis, voll = null, zuGross = false;
      if (art !== "tool" && k) {
        const nackt = paketVon(k, art), dazu = await beigaben(nackt), fest = p => art === "klasse" ? verschluesseln(p, pw) : packen(p);
        voll = { ...nackt, ...dazu };
        let daten = await fest(voll);
        if ((dazu.blaetter || dazu.bilder) && basis.length + daten.length > LINKMAX) { zuGross = true; datei = daten; daten = await fest(nackt); }
        u = basis + "?k=" + daten;
      }
      if (meins !== lauf) return;
      zeigeDabei(voll, zuGross);
      await qrLib(); if (meins !== lauf) return;
      url = u; $$("[data-kopieren], [data-senden], [data-datei], [data-dateisenden]", o).forEach(b => b.disabled = false);
      $(".kw-te-qr", o).innerHTML = typeof qrcode === "function" && !zuGross ? qrSvg(u) : "";
    }
    let pwT = 0;
    $("#kwTePw", o).oninput = () => { clearTimeout(pwT); bereit(false); ++lauf; pwT = setTimeout(neu, 400); };
    $("#kwTePw", o).onkeydown = e => { if (e.key === "Escape") { e.stopPropagation(); ovZu(); } };
    o.onclick = async e => {
      const a = e.target.closest("[data-a]"); if (a) { art = a.dataset.a; neu(); if (art === "klasse") $("#kwTePw", o).focus(); return; }
      if (e.target.closest("[data-auge]")) { const i = $("#kwTePw", o); i.type = i.type === "password" ? "text" : "password"; return; }
      if (!url && e.target.closest("[data-kopieren], [data-senden], [data-datei], [data-dateisenden]")) return;
      if (e.target.closest(".kw-ov-zu")) { ovZu(); return; }
      if (e.target.closest("[data-oeffnen]")) { dateiOeffnen(); return; }
      if (e.target.closest("[data-datei]")) {
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([datei], { type: "text/plain" })); a.download = dateiName(k) + ".tafel"; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000); ovZu(); hinweis("Datei gespeichert", TEILEN); return;
      }
      if (e.target.closest("[data-dateisenden]")) { try { await navigator.share({ title: "Tafel", files: [new File([datei], dateiName(k) + ".txt", { type: "text/plain" })] }); ovZu(); } catch { } return; }
      if (e.target.closest("[data-kopieren]")) { try { await navigator.clipboard.writeText(url); ovZu(); hinweis("Link kopiert", TEILEN); } catch { prompt("Link:", url); } }
      if (e.target.closest("[data-senden]")) { try { await navigator.share({ title: "Tafel", url }); ovZu(); } catch { } }
    };
    o.onchange = e => { if (e.target.matches("[data-nur]")) { nur = e.target.checked; neu(); } };
    neu();
  }

  /* ---------- Klasse wechseln ----------
     Knopf mit dem Klassennamen in der oberen Leiste (oder Taste „k“): Liste aller Klassen, neue Klasse, Klassenliste.
     Nach dem Wechsel gilt alles für die gewählte Klasse – Kinder, Einstellungen, Tagesplan; kurz erscheint der Name groß. */
  const KIDS = "M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6";
  function klasseWechseln(id) {
    if (!D.klassen.some(x => x.id === id)) return;
    const neu = id !== klasse()?.id;
    if (aktivW && neu && !W[aktivW].bleibt) W[aktivW].weg?.(); // aufräumen, solange noch die alte Klasse gilt
    D.aktiv = id; speichern();
    if (aktivW) zeige(aktivW, ctx);
    if (neu) hinweis(klasse().name);
  }
  let hinweisT = 0;
  function hinweis(text, symbol = KIDS) {
    let h = $("#kwKlHinweis");
    if (!h) { h = document.createElement("div"); h.id = "kwKlHinweis"; h.className = "kw-kl-hinweis"; document.body.append(h); }
    h.innerHTML = `${ic(symbol)}<b>${esc(text)}</b>`;
    h.classList.remove("an"); void h.offsetWidth; h.classList.add("an");
    clearTimeout(hinweisT); hinweisT = setTimeout(() => h.classList.remove("an"), 1400);
  }
  function klassenWahl(knopf) {
    const k = klasse();
    return pop(knopf, `<div class="kw-kw-liste">${D.klassen.map((x, i) => `<button class="kw-kw-eintrag ${x === k ? "an" : ""}" data-k="${esc(x.id)}">
        <span class="nr">${i < 9 ? i + 1 : ""}</span><b>${esc(x.name)}</b><small>${x.kinder.length} ${x.kinder.length === 1 ? "Kind" : "Kinder"}</small>${x === k ? ic("M5 12l5 5 9-10", ' class="ok"') : ""}</button>`).join("")}</div>
      <div class="kw-pop-neu"><input id="kwKwName" placeholder="Neue Klasse, z. B. 3a" autocomplete="off"><button class="kw-knopf haupt" data-neu>${ic("M12 5v14M5 12h14")}</button></div>
      ${k?.kinder.length ? `<button class="kw-kw-verwalten" data-da>${ic(KIDS)}Wer fehlt heute?<small>${weg(k).size ? weg(k).size + " fehlen" : "alle da"}</small></button>` : ""}
      <a class="kw-kw-verwalten" href="#/klasse/liste">${ic("M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1")}Klassenliste bearbeiten</a>`, p => {
      p.classList.add("kw-kw-pop");
      p.onclick = e => {
        const b = e.target.closest("[data-k]"); if (b) { p.remove(); klasseWechseln(b.dataset.k); return; }
        if (e.target.closest("[data-neu]")) neu();
        if (e.target.closest("[data-da]")) { p.remove(); anwesenheit(); return; }
        if (e.target.closest(".kw-kw-verwalten")) p.remove();
      };
      const neu = () => { const n = $("#kwKwName", p).value.trim(); if (!n) { $("#kwKwName", p).focus(); return; } p.remove(); klasseAnlegen(n); if (aktivW) zeige(aktivW === "liste" ? "liste" : aktivW, ctx); hinweis(n); };
      $("#kwKwName", p).onkeydown = e => { if (e.key === "Enter") neu(); };
      // Ziffern 1–9 wählen direkt, solange die Liste offen ist
      p.addEventListener("keydown", e => { if (/^[1-9]$/.test(e.key) && e.target.id !== "kwKwName") { const x = D.klassen[+e.key - 1]; if (x) { p.remove(); klasseWechseln(x.id); } } });
      $(".kw-kw-eintrag.an", p)?.focus();
    });
  }

  /* ---------- Großfenster (Anwesenheit, Tastenhilfe) ---------- */
  let ovNachher = null;
  function ov(html, klasse = "") {
    ovZu(true);
    const o = document.createElement("div"); o.className = "kw-ov " + klasse;
    o.innerHTML = `<div class="kw-ov-karte">${html}</div>`;
    o.addEventListener("pointerdown", e => { if (e.target === o) ovZu(); });
    document.body.append(o); wach();
    return o;
  }
  function ovZu(still) { const o = $(".kw-ov"); if (!o) return; o.remove(); const f = ovNachher; ovNachher = null; if (!still) f?.(); }

  /* Wer fehlt heute? – Namen antippen, fehlende werden durchgestrichen (gilt nur heute) */
  function anwesenheit() {
    const k = klasse(); if (!k?.kinder.length) return;
    const male = o => {
      const w = weg(k);
      $(".kw-an-namen", o).innerHTML = k.kinder.map(c => `<button data-id="${esc(c.id)}" class="${w.has(c.id) ? "fehlt" : ""}">${esc(c.name)}</button>`).join("");
      $(".kw-an-zahl", o).textContent = w.size ? `${k.kinder.length - w.size} von ${k.kinder.length} da` : `alle ${k.kinder.length} da`;
    };
    const o = ov(`<div class="kw-ov-kopf"><b>Wer fehlt heute?</b><span class="kw-an-zahl"></span>
        <button class="kw-ov-zu" aria-label="Fertig">${ic("M5 12l5 5 9-10")}</button></div>
      <div class="kw-an-namen"></div>`, "kw-an");
    male(o);
    $(".kw-an-namen", o).onclick = e => { const b = e.target.closest("[data-id]"); if (!b) return; wegSetzen(b.dataset.id, !b.classList.contains("fehlt"), k); male(o); };
    $(".kw-ov-zu", o).onclick = () => ovZu();
    ovNachher = () => { if (aktivW) zeige(aktivW, ctx); };
  }

  /* Tastenhilfe (?) – allgemeine Kürzel und die des offenen Werkzeugs */
  function hilfe() {
    if ($(".kw-ov.kw-hilfe")) { ovZu(); return; }
    const kb = t => t.split(" ").map(x => `<kbd>${esc(x)}</kbd>`).join("");
    const zeile = ([t, was]) => `<div>${kb(t)}<span>${esc(was)}</span></div>`;
    const alle = [["k", "Klasse wechseln"], ["a", "Wer fehlt heute?"], ["t", "Timer hier einblenden"], ["s", "Stift (z oder Strg+Z = rückgängig)"], ["v", "Vollbild"], ["?", "Diese Übersicht"]];
    if (!nurTafel()) alle.push(["Esc", "Tafel schließen (auch Zurück)"]);
    const tw = aktivW === "raster" ? KL.rasterFokus?.() : aktivW, eigen = W[tw]?.tasten || [];
    const o = ov(`<div class="kw-ov-kopf"><b>Tastenkürzel</b><button class="kw-ov-zu" aria-label="Schließen">${ic("M6 6l12 12M18 6 6 18")}</button></div>
      <div class="kw-hi-spalten">${eigen.length ? `<section><h4>${esc(W[tw].name)}</h4>${eigen.map(zeile).join("")}</section>` : ""}<section><h4>Überall</h4>${alle.map(zeile).join("")}</section></div>`, "kw-hilfe");
    $(".kw-ov-zu", o).onclick = () => ovZu();
  }

  /* Timer neben jedem Werkzeug: kleine Uhr oben links, Bedienung im Popover (timer.js) */
  function miniAuf() {
    if (sichtbar("timer")) return;
    T.mini = true; timerChip();
    const m = $("#kwMini"); if (m && KL.miniTimer) KL.miniTimer(m);
  }

  /* ist ein Werkzeug gerade zu sehen (allein oder in der Anordnung)? */
  const sichtbar = w => aktivW === w || (aktivW === "raster" && !!KL.inRaster?.(w));

  /* Nie Symbole ohne Wort: Passen alle Werkzeuge mit Namen in die Leiste (z. B. weil viele ausgeblendet sind), stehen sie dort mittig.
     Sonst links ein Knopf mit Pfeil wie am Handy, daneben die zuletzt benutzten, soweit Platz ist. */
  const zuletztOben = () => { const l = zuletzt().filter(w => w !== aktivW && zeigbar(w)).slice(0, 4); return REIHE.filter(w => l.includes(w)); }; // feste Reihenfolge, damit nichts springt
  function eng() {
    const l = $("#kwVL"), nav = l && $("nav", l); if (!nav || aktivW === "uebersicht") return;
    l.classList.remove("links", "menue");
    const a = nav.lastElementChild;
    if (a && a.getBoundingClientRect().right > nav.getBoundingClientRect().right + 1) {
      l.classList.add("links", "menue", "misst"); // misst: nichts darf schrumpfen, sonst sähe alles passend aus (nicht scrollWidth: darin zählen Namensschilder mit)
      const z = $$(".kw-vl-zuletzt a", l), alt = zuletzt(); z.forEach(x => { x.hidden = false; });
      for (const x of [...z].sort((p, q) => alt.indexOf(q.dataset.w) - alt.indexOf(p.dataset.w))) { if (l.lastElementChild.getBoundingClientRect().right <= l.getBoundingClientRect().right) break; x.hidden = true; } // älteste zuerst weg
      l.classList.remove("misst");
    }
    document.body.classList.toggle("kw-oben-links", l.classList.contains("links"));
    if (!l.classList.contains("menue")) $(".kw-me-pop")?.remove();
  }
  const istHandy = () => matchMedia("(max-width:600px), (max-height:500px) and (pointer:coarse)").matches; // hochkant und quer
  let warHandy = false;
  addEventListener("resize", () => { if (!aktivW) return; if (istHandy() !== warHandy) { $(".kw-me-pop")?.remove(); oben(); } else if (!warHandy) eng(); });

  /* oberen Rand beobachten */
  let obenT = 0, obenWeg = false, obenHalt = 0;
  function obenZeigen(an, dauer, warte = 700) {
    if (!an && obenWeg) return; // Ausblenden läuft schon – jede weitere Mausbewegung soll es nicht immer wieder hinausschieben
    clearTimeout(obenT); obenWeg = !an;
    if (an) { document.body.classList.add("kw-oben"); if (dauer) obenT = setTimeout(() => obenZeigen(false), dauer); }
    else obenT = setTimeout(() => { obenWeg = false; if (!$(".kw-vl:hover, .kw-x:hover, .kw-kw-pop, .kw-me-pop")) document.body.classList.remove("kw-oben"); else obenZeigen(true, 1500); }, warte);
  }
  /* Die Leiste erscheint nur ganz am oberen Rand (Maus an den Bildschirmrand), nicht schon über den Bedienelementen der Werkzeuge
     darunter (z. B. Reiter „Rufer | Regeln“ einer Aktivierung) – sonst schiebt sie sich genau über das, was man anklicken will.
     Geht die Maus auf ein Bedienelement des Werkzeugs oder weiter nach unten, verschwindet sie wieder. */
  const BEDIEN = "button, a, input, select, textarea, label, summary, [contenteditable], [role=button], [data-tip], [tabindex]";
  const inLeiste = t => !!t?.closest?.(".kw-vl, .kw-x, .kw-pop, .kw-kw-pop");
  addEventListener("pointermove", e => {
    if (!aktivW || e.pointerType === "touch") return;
    const da = document.body.classList.contains("kw-oben");
    if (e.clientY <= 10 || inLeiste(e.target)) { if (e.clientY <= 10 || da) obenZeigen(true); return; }
    if (Date.now() < obenHalt) return;
    if (da && e.target.closest?.(BEDIEN)) obenZeigen(false, 0, 150); else if (da && e.clientY > 90) obenZeigen(false, 0, 350);
  }, { passive: true });
  document.addEventListener("pointerleave", e => { if (aktivW && e.clientY <= 10) obenZeigen(true); });
  addEventListener("pointerdown", e => { if (aktivW && e.pointerType === "touch" && !inLeiste(e.target) && !e.target.closest?.(BEDIEN)) obenZeigen(true, 4000); }, { passive: true, capture: true });

  /* Ruhe: nach 3,5 s ohne Bewegung Steuerleiste und Mauszeiger ausblenden */
  let ruheT = 0;
  function wach() {
    document.body.classList.remove("kw-ruhig"); clearTimeout(ruheT);
    if (!aktivW) return;
    ruheT = setTimeout(function ruhe() {
      // nur ein offenes Einstellungsfenster oder ein Eingabefeld hält die Leisten offen – sonst zählt allein, ob sich etwas bewegt
      if ($(".kw-pop, .kw-ov") || document.activeElement?.matches?.("input, textarea, select, [contenteditable]")) { ruheT = setTimeout(ruhe, 2000); return; }
      document.activeElement?.blur?.(); document.body.classList.remove("kw-oben"); document.body.classList.add("kw-ruhig");
    }, 3500);
  }
  ["pointermove", "pointerdown", "keydown", "wheel"].forEach(ev => addEventListener(ev, () => { if (aktivW) wach(); }, { passive: true, capture: true }));
  /* Esc schließt (offenes Popover zuerst), „v“ schaltet das Vollbild des Browsers */
  document.addEventListener("keydown", e => {
    if (!aktivW || !/^#\/klasse/.test(location.hash) || document.querySelector(".bb-fenster")) return; // Bildbrowser-Fenster bedient sich selbst
    /* Schalter/Farbwähler in einem Popover: Esc schließt nur das Popover */
    if (e.key === "Escape" && e.target.closest?.(".kw-pop") && e.target.matches?.("input[type=checkbox], input[type=color]")) { e.preventDefault(); e.stopImmediatePropagation(); e.target.closest(".kw-pop").remove(); return; }
    if (e.target.matches?.("input, textarea, select") || e.target.isContentEditable || e.ctrlKey || e.altKey || e.metaKey) return;
    if ($(".kw-ov") && e.key !== "Escape") { if ($(".kw-ov.kw-an") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ovZu(); } e.stopImmediatePropagation(); return; }
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); if ($(".kw-pop")) $(".kw-pop").remove(); else if ($(".kw-ov")) ovZu(); else if (KL.stift?.an) KL.stift.schalten(false); else if (!nurTafel()) verlassen(); }
    else if (e.key === "v") { e.preventDefault(); e.stopPropagation(); echt(!fsEl()); }
    else if (e.key === "a" && klasse()?.kinder.length) { e.preventDefault(); e.stopPropagation(); anwesenheit(); }
    else if (e.key === "t" && !sichtbar("timer")) { e.preventDefault(); e.stopPropagation(); miniAuf(); }
    else if (e.key === "?" || (e.key === "ß" && e.shiftKey)) { e.preventDefault(); e.stopPropagation(); hilfe(); }
    else if (e.key === "k" && D.klassen.length) {
      e.preventDefault(); e.stopPropagation(); const da = document.body.classList.contains("kw-oben"); obenZeigen(true);
      setTimeout(() => { const b = $("#kwKlasse") || $("#kwMenue"); if (b) klassenWahl(b); else geh("#/klasse/liste"); }, da ? 0 : 260);
    }
  }, true);
  /* Seite verlassen: Werkzeug aufräumen (Mikrofon aus usw.), Tafelansicht und Vollbild beenden */
  addEventListener("hashchange", () => {
    if (!/^#\/klasse/.test(location.hash)) {
      if (aktivW) W[aktivW].weg?.(); aktivW = null; bildschirmAus();
      try { localStorage.removeItem("gsp.kwOffen"); } catch { }
      document.body.classList.remove("kw-modus", "kw-voll", "kw-ruhig", "kw-oben", "kw-oben-links", "kw-handy", "kw-uebersicht");
      if (fsEl()) echt(false);
      $(".kw-pop")?.remove(); $(".kw-ov")?.remove(); oben();
    }
    timerChip();
  });

  /* ---------- Timer-Zustand (läuft über Seitenwechsel weiter) ---------- */
  const T = { dauer: 5 * 60e3, ende: 0, rest: 5 * 60e3, laeuft: false, modus: "ab", start: 0, gelaufen: 0, fertig: false, hoerer: new Set() };
  /* Ein angefangener Timer übersteht das Neuladen und wandert mit auf den zweiten Bildschirm (js/bildschirm.js).
     Gespeichert wird nur, wenn sich etwas ändert (nicht bei jedem Takt); nach einem halben Tag gilt er nicht mehr. */
  const LS_T = "gsp.kwTimer", IST_TV = new URLSearchParams(location.search).has("bildschirm");
  const angefangen = () => T.laeuft || T.fertig || (T.modus === "ab" ? T.rest < T.dauer : T.gelaufen > 0);
  const kennung = () => angefangen() ? [T.modus, T.dauer, T.laeuft, T.fertig, T.modus === "ab" ? (T.laeuft ? T.ende : T.rest) : (T.laeuft ? T.start : T.gelaufen)].join() : "";
  let gemerkt = "";
  function timerSichern() {
    const k = kennung(); if (k === gemerkt) return;
    gemerkt = k;
    try {
      if (!k) localStorage.removeItem(LS_T);
      else localStorage.setItem(LS_T, JSON.stringify({ dauer: T.dauer, ende: T.ende, rest: T.rest, laeuft: T.laeuft, modus: T.modus, start: T.start, gelaufen: T.gelaufen, fertig: T.fertig, mini: !!T.mini, bilder: T.bilder, tv: IST_TV, stand: Date.now() }));
    } catch { }
  }
  /* uebergabe: vom anderen Fenster übernehmen (egal, wer ihn zuletzt hatte) */
  function timerHolen(uebergabe) {
    let s; try { s = JSON.parse(localStorage.getItem(LS_T)); } catch { }
    if (!s || !(s.dauer > 0) || Date.now() - s.stand > 12 * 3600e3) return;
    if (!uebergabe && s.tv && !IST_TV) return; // gehört dem zweiten Bildschirm – sonst liefe er doppelt
    const { tv, stand, ...rest } = s; Object.assign(T, rest);
    if (T.laeuft && T.modus === "ab") {
      T.rest = Math.max(0, T.ende - Date.now());
      if (!T.rest) { if (Date.now() - T.ende > 30 * 60e3) { zuruecksetzen(); return; } T.laeuft = false; T.fertig = true; }
    } else if (T.laeuft) T.gelaufen = Date.now() - T.start;
    gemerkt = ""; timerSichern(); // gleich mit „wem er jetzt gehört“ festhalten
  }
  const zuruecksetzen = () => { Object.assign(T, { laeuft: false, fertig: false, gelaufen: 0, rest: T.dauer, mini: false }); };
  /* an den zweiten Bildschirm abgegeben: hier anhalten, ohne den gespeicherten Stand zu löschen */
  function timerAbgeben() { zuruecksetzen(); gemerkt = ""; T.hoerer.forEach(f => f("tick")); timerChip(); }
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
  /* die kleine Uhr sitzt fest oben links: liegt sie über dem Tagesplan-Titel (Wochentag), rückt der so weit wie nötig ein */
  function uhrFrei(mini, zeigen) {
    $$(".kw-tp-tag").forEach(t => {
      const alt = parseFloat(t.style.marginLeft) || 0; let neu = 0;
      if (zeigen) {
        const a = mini.getBoundingClientRect(), b = t.getBoundingClientRect(), l = b.left - alt;
        if (a.bottom + 4 > b.top && a.top < b.bottom && a.right + 8 > l && a.left < l + b.width) neu = Math.ceil(a.right - l + 14);
      }
      if (Math.abs(neu - alt) > 1) t.style.marginLeft = neu ? neu + "px" : "";
    });
  }
  /* Timer-Zeit für kleine Uhr und Kopfzeile: hochzählend die vergangene Zeit (dazu klein die Dauer), ablaufend die Restzeit */
  const anzeigeZeit = () => {
    if (T.modus !== "ab") return zeit(Math.floor(T.gelaufen / 1000) * 1000);
    if (KL.timerHoch?.() ?? true) return zeit(Math.floor((T.fertig ? T.dauer : Math.max(0, T.dauer - T.rest)) / 1000) * 1000);
    return T.fertig ? "0:00" : zeit(T.rest);
  };
  const zielZeit = () => T.modus === "ab" && !T.fertig && (KL.timerHoch?.() ?? true) ? `<small>/ ${zeit(T.dauer)}</small>` : "";
  function timerChip() {
    timerSichern();
    /* im Vollbild fehlt die Kopfzeile: dort zeigt eine kleine Uhr oben links den Timer – antippen öffnet die Bedienung */
    let mini = $("#kwMini");
    if (!mini) {
      mini = document.createElement("button"); mini.id = "kwMini"; mini.className = "kw-mini-timer"; mini.dataset.tip = "Timer (t)"; document.body.append(mini);
      mini.onclick = () => KL.miniTimer?.(mini);
    }
    const angefangen = T.laeuft || T.fertig || (T.modus === "ab" ? T.rest < T.dauer : T.gelaufen > 0);
    const miniZeigen = aktivW && !sichtbar("timer") && (angefangen || T.mini);
    if (mini.hidden !== !miniZeigen) { mini.hidden = !miniZeigen; if (aktivW) oben(); }
    if (miniZeigen) {
      /* wie der große Timer: leer am Anfang, füllt sich bis zum Ende */
      const hoch = KL.timerHoch?.() ?? true, rest = Math.max(0, Math.min(1, T.rest / T.dauer));
      const anteil = T.modus === "ab" ? (hoch ? (T.fertig ? 1 : 1 - rest) : (T.fertig ? 0 : rest)) : (T.gelaufen / 1000 % 60) / 60;
      mini.classList.toggle("fertig", T.fertig); mini.classList.toggle("pause", !T.laeuft && !T.fertig);
      mini.innerHTML = `<i class="torte" style="--a:${anteil.toFixed(4)}" aria-hidden="true"></i><b>${anzeigeZeit()}</b>${zielZeit()}${T.fertig ? `<span class="um">Die Zeit ist um!</span>` : ""}`;
    }
    uhrFrei(mini, miniZeigen);
    KL.timerExtra?.(); // Rand-Timer, Form/Farbe der kleinen Uhr (timer.js)
    let chip = $("#kwTimerChip");
    const zeigen = (T.laeuft || T.fertig) && aktivW !== "timer";
    if (!chip && zeigen) {
      chip = document.createElement("a"); chip.id = "kwTimerChip"; chip.className = "kw-timer-chip"; chip.href = "#/klasse/timer"; chip.dataset.tip = "Timer";
      $(".kopf-zeile .knoepfe")?.prepend(chip);
    }
    if (!chip) return;
    chip.hidden = !zeigen;
    if (zeigen) { chip.classList.toggle("fertig", T.fertig); chip.innerHTML = ic(UHR) + `<b>${anzeigeZeit()}</b>${zielZeit()}`; }
  }

  /* ---------- Kleinteile für die Werkzeuge ---------- */
  /* ruhiger Gong (Web Audio), keine Tondatei nötig */
  let ac;
  /* iPad und iPhone lassen Töne nur zu, wenn der Ton bei einer Berührung geweckt wurde – der Gong kommt aber erst Minuten später */
  function tonWecken() { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== "running") ac.resume()?.catch?.(() => { }); } catch { } }
  addEventListener("pointerup", () => { if (aktivW && ac?.state !== "running") tonWecken(); }, { passive: true, capture: true });
  function gong(stark = 1) {
    try {
      tonWecken();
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
    const k = klasse();
    el.innerHTML = `<div class="kw-leer">${ic(KIDS)}<b>${esc(was)}</b>
      ${k ? `<a class="kw-knopf haupt" href="#/klasse/liste">${ic("M12 5v14M5 12h14")}Namen eintragen</a>`
        : `<div class="kw-l-neu"><input id="kwOkName" placeholder="Name der Klasse, z. B. 4b" autocomplete="off"><button class="kw-knopf haupt" id="kwOkAn">${ic("M12 5v14M5 12h14")}Anlegen</button></div>`}</div>`;
    const an = () => { klasseAnlegen($("#kwOkName", el).value.trim() || "Meine Klasse"); geh("#/klasse/liste"); };
    $("#kwOkAn", el)?.addEventListener("click", an);
    $("#kwOkName", el)?.addEventListener("keydown", e => { if (e.key === "Enter") an(); });
  }
  /* Farben der Gruppen: eine ruhige Pastell-Familie */
  const FARBEN = ["#dbe7fc", "#fde1d8", "#d7f0e0", "#fdf0c4", "#e9defb", "#d6eef6", "#fbe0ec", "#e8ecd2", "#f6e3cf", "#dfe4f2"];
  const FARB_RAND = ["#5b8fe6", "#e58466", "#4fae7a", "#d9a92c", "#9473db", "#4aa3c4", "#d9729c", "#8f9a4c", "#c98a4c", "#7182b3"];

  window.KL = { hinweis, timerSichern, timerAbgeben, timerUebernehmen: () => { timerHolen(true); T.hoerer.forEach(f => f("tick")); timerChip(); }, sitzPruefen, D, $, $$, esc, ic, uid, heute, speichern, klasse, klasseAnlegen, klasseWechseln, ablauf, weg, wegSetzen, anwesend, niveau, jahrgang, jgZaehlt, jgNorm, jahrgaenge, einst, namenBreite,
    werkzeug, zeige, W, REIHE, gruppen, werkzeugMenue, T, timerTakt, timerChip, zeit, gong, pop, ohneKlasse, FARBEN, FARB_RAND,
    get aktiv() { return aktivW; }, sichtbar, zeigbar, ausblenden, get ausgeblendet() { return [...ausListe()]; }, obenNeu: () => oben(), nurTafel, anwesenheit, hilfe, neu: () => zeige(aktivW, ctx), verlassen, geh, neuLaden, anzeigeZeit,
    liste: () => REIHE.filter(inLeisteZeigen).map(w => ({ w, name: W[w].name, ic: W[w].ic || "M4 4h16v16H4z" })), ICON_EINST, AUGE, AUGE_ZU };
  timerHolen();
  timerTakt();
})();
