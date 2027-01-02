/* Startseite beim Laden: zwei Bilder, mehr nicht. Erst steht die ganze Seite schemenhaft da (Flächen, blasse Schrift, leere Kacheln), dann blendet alles
   zusammen auf: Symbole, Schrift, Landschaft, Pflanzen, Tiere, Schnee. Nichts davon darf einzeln erscheinen.
   1. kopf()   im <head>: Himmelsfarbe für das allererste Bild
   2. anfang() am Anfang von <body> (frueh-seite.js): Himmel und Flächen der Landschaft (szene-grund.js) oder der eigene Hintergrund
   3. seite()  in #haupt (lader.js): Datum, Suche, Fächer, Widgets als leere Karten in der Größe vom letzten Mal. Mit der Schrift zusammen wird das Schemen sichtbar
   4. fertig() aus app.js: die echte Seite steht an derselben Stelle, noch schemenhaft (body.vb-schemen)
   5. auf()    wenn bereit() (Symbole, Widgets, Ferien) erfüllt ist und szene.js die Landschaft samt Tieren fertig hat: alles blendet in einem Zug auf
   Der Aufbau der Seite (html) ist derselbe, den js/start.js benutzt, so springt beim Wechsel nichts. Schon hier Angetipptes gilt: Fächer öffnen sich, Knöpfe
   lösen aus, sobald die App da ist. Gemerkt wird je Gerät, in „lernplattform:vorab“: Größe der Widgets, eigener Hintergrund, Name des Festes. */
window.StartVorab = (() => {
  "use strict";
  const LS = "lernplattform:vorab", $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const merken = x => { try { localStorage.setItem(LS, JSON.stringify({ ...lies(LS), ...x })); } catch { } };
  const dunkel = () => document.documentElement.classList.contains("gs-dunkel"), modus = () => dunkel() ? "dunkel" : "hell";
  const heute = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  let an = false, warte = null, st = null, schemen = false, steht = 0, frei; const danach = new Promise(ok => frei = ok);
  const pause = ms => new Promise(r => setTimeout(r, ms));

  /* Geht es überhaupt zur Startseite? Nicht bei geteilter Tafel, Planung, Arbeitsblatt und nicht, wenn zuletzt die Tafel offen war */
  function zurStartseite() {
    if (!/^(#\/?)?(\?.*)?$/.test(location.hash) || /[?&](tafel|planung|arbeitsblatt)\b/.test(location.search)) return false;
    try { return !/^#\/klasse\//.test(localStorage.getItem("gsp.kwOffen") || "") && sessionStorage.getItem("gsp.nurArbeitsblatt") !== "1"; } catch { return true; }
  }
  /* Einstellungen der Landschaft wie in szene-start.js, null = keine Landschaft */
  function landschaft() {
    const bg = lies("gsp.hg")?.[modus()]?.bg || window.SZ_HG || "nichts"; if (bg !== "ohne") return null;
    const x = lies("gsp.szene") || {}, E = { ort: x.ort || "", stil: window.SzBunt?.stil(x) }; for (const k of ["zeit", "jahr", "blumen", "voegel", "tiere", "feste", "spiel", "namen"]) E[k] = x[k] !== false;
    return E.zeit || E.jahr ? E : null;
  }
  const feste = E => { const v = lies(LS)?.fest; return E.feste && v?.tag === heute(new Date()) && Array.isArray(v.liste) ? v.liste : []; };
  const eigener = () => { const h = lies(LS)?.hg?.[modus()], bg = lies("gsp.hg")?.[modus()]?.bg; return h && h.bg === bg && !["ohne", "nichts", undefined].includes(bg) ? h : null; };

  /* Startet die Seite mit der gerechneten Landschaft (js/nachher.js, Landschaft)? */
  function lebendig() { const E = an && landschaft(); return !!E && !window.SzBunt?.an(E); }
  function kopf() {
    if (!zurStartseite()) return; an = true; const E = landschaft();
    /* Gerechnete Landschaft: ihre Dateien schon herunterladen, ausgeführt werden sie nach szene.js */
    if (lebendig()) for (const s of $$('script[type="text/landschaft"]')) { const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = s.getAttribute("src"); document.head.append(l); }
    if (!E || !E.zeit) return;
    const f = window.SzBunt?.an(E) ? SzBunt.himmel(new Date(), dunkel()) : SzGrund.licht(new Date(), E.jahr ? SzGrund.JAHR[new Date().getMonth()] : null).farben.map(c => dunkel() ? SzGrund.mix(c, [24, 32, 48], .7) : c);
    document.documentElement.style.backgroundImage = `linear-gradient(${SzGrund.css(f[0])},${SzGrund.css(f[1])} 48vh,${SzGrund.css(f[2])} 88vh)`;
  }
  function anfang() {
    if (!an) return; const b = document.body, E = landschaft(), h = eigener(); b.classList.add("startseite", "vorab", "vb-schemen", "vb-zu"); schemen = true; setTimeout(zeigen, 2500);
    try {
      if (E) { st = SzGrund.stell(new Date(), E, feste(E)); SzGrund.flaechen(st, Math.min(2, devicePixelRatio || 1));
        /* am Handy endet der Himmel vor dem ersten Bild schon dort, wo später die ruhige Fläche beginnt */
        if (st.held && E.zeit) { const f = (st.bunt?.farben || st.h.farben).map(c => SzGrund.css(c)), g = SzGrund.css(st.grund); document.documentElement.style.backgroundImage = `linear-gradient(${f[0]},${f[1]} ${Math.round(st.held * .5)}px,${f[2]} ${Math.round(st.held * .8)}px,${g} ${st.held}px)`; } }
      else if (h) { const e = document.createElement("div"); e.id = "hgEbene"; e.className = h.foto ? "foto" : ""; e.setAttribute("aria-hidden", "true"); e.style.background = h.hinter; e.style.setProperty("--hg-korn", h.korn); b.prepend(e);
        b.classList.add(...h.klassen.filter(k => /^hg(-[a-z]+)*$/.test(k))); b.style.setProperty("--hg-blur", h.blur); b.style.setProperty("--hg-dunkler", h.dunkler); const m = $('meta[name="theme-color"]'); if (m && h.rand) m.content = h.rand; }
    } catch (e) { console.error(e); }
  }

  /* Das Schemen erscheint als Ganzes, bis dahin steht nur der Himmel */
  function zeigen() { if (steht) return; steht = performance.now(); document.body.classList.remove("vb-zu"); setTimeout(() => { document.documentElement.style.backgroundImage = ""; }, 400); }

  /* ---------- Aufbau der Startseite, für js/start.js und die Vorschau ---------- */
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = { such: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), plus: ic("M12 5v14M5 12h14"), rechts: ic("M9 6l6 6-6 6"), haken: ic("M5 12.5l4.5 4.5L19 7"),
    regler: ic('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M18 18h2"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>'),
    kal: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'), blatt: ic("M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6"), tafel: ic('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20l4-4 4 4M7 9h6M7 12h4"/>') };
  /* Fläche der Kacheln (--k, css/start.css). Die Symbole (bilder/symbol-…-frei.svg) haben selbst keine: so steht die Kachel schon, bevor das Bild da ist, und kann aus Glas sein */
  const KACHEL = { mathe: ["#e0e9fa", "#273650"], deutsch: ["#fbe5e2", "#4b302f"], sachunterricht: ["#deefe6", "#253d35"], schulgarten: ["#ebeedd", "#363d29"], werken: ["#f4e8df", "#41342c"], musik: ["#f7ecd9", "#463a23"], kunst: ["#f7e1ec", "#462c3d"], englisch: ["#dbedf3", "#213b46"], gestalten: ["#ede7f7", "#39324b"], arbeitsblatt: ["#e4e6e8", "#2c3138"] };
  const bunt = () => { const E = landschaft(); return E?.stil === "bunt" && !!window.SzBunt?.an(E); }, adresse = (id, d, b) => b && KACHEL[id] ? `${BILDORT}bilder/buntstift/symbol-${id}.webp` : `bilder/symbol-${id}-frei${d ? "-dunkel" : ""}.svg`, LEER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  /* helles und dunkles Symbol; css/start.css blendet je nach Modus eines aus */
  const symbol = (id, vorab, b = bunt()) => [0, 1].map(d => `<img class="sym-${d ? "d" : "h"}" data-fach="${id}" ${vorab ? `src="${LEER}" data-sym="${adresse(id, d, b)}"` : `src="${adresse(id, d, b)}"`} alt=""${d && !vorab ? ' loading="lazy"' : ""}${KACHEL[id] ? ` style="--k:${KACHEL[id][d]}"` : ""}>`).join("");
  /* Stil gewechselt: Symbole austauschen. Lässt sich ein gemaltes nicht laden, kommt das gewöhnliche */
  const symbole = () => { const b = bunt(); for (const i of $$(":is(.st-app,.st-dock) img[data-fach]")) { const a = adresse(i.dataset.fach, i.classList.contains("sym-d"), b); if (i.getAttribute("src") !== a) i.src = a; } };
  document.addEventListener("error", e => { const i = e.target; if (i.matches?.("img[data-fach]") && /buntstift/.test(i.src)) i.src = adresse(i.dataset.fach, i.classList.contains("sym-d")); }, true);
  const WT = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"], MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  /* Schnellzugriffe: volles Wort am Computer, kurzes in der schwebenden Pille am Handy (css/start.css) */
  const kurz = (lang, k) => `<span><i class="lang">${lang}</i><i class="kurz">${k}</i></span>`;
  /* faecher: [{ id, name, ziel }], leer: ohne Widgets, bearbeiten: Widgets werden gerade angeordnet, vorab: Symbole noch nicht einsetzen, fest: Text neben der Woche */
  function html({ faecher, leer, bearbeiten, vorab, fest = "" }) {
    const d = new Date(), tag = `${WT[d.getDay()]}, ${d.getDate()}. ${MON[d.getMonth()]}`, woche = `<span class="st-fest">${esc(fest)}</span>`;   // Name des Festes, sonst leer
    const such = `<button class="st-such" id="suchStart" aria-label="Suchen" title="Suchen (Taste F)">${IC.such}</button>`;
    if (leer) return `<div class="st-seite st-ohne${lies("gsp.szene")?.namen === false ? " st-namenlos" : ""}"><div class="st-mitte"><span class="st-kw">${woche}</span><h1>${tag}</h1>${such}
        <section class="st-weiter" id="stWeiter" aria-label="Weiterarbeiten"${weiterAnzahl() ? "" : " hidden"}>${weiterAnzahl() ? `<h2>Weiterarbeiten</h2><div class="st-wk vb-leer">${"<a><span></span></a>".repeat(weiterAnzahl())}</div>` : ""}</section>
        <nav class="st-apps">${faecher.map(f => `${f.id === "gestalten" ? `<i class="st-trenn"></i>` : ""}<a href="#/${f.ziel || f.id}" class="st-app">${symbol(f.id, vorab)}<b>${esc(f.name)}</b></a>`).join("")}</nav>
        <div class="st-akt"><a href="#/arbeitsblatt/neu/leer">${IC.blatt}${kurz("Neues Arbeitsblatt", "Neues Blatt")}${IC.rechts}</a><button data-tafel-auf>${IC.tafel}${kurz("Tafel öffnen", "Tafel")}${IC.rechts}</button><a href="#/gestalten/planung">${IC.kal}${kurz("Stunde planen", "Planen")}${IC.rechts}</a><button class="st-wplus" id="stAnpassen">${IC.plus}${kurz("Widgets hinzufügen", "Widgets")}</button></div>
      </div></div>`;
    return `<div class="st-seite">
        <div class="st-kopf"><div><h1>${tag}</h1><p>${woche}</p></div>${such}
          <button class="st-anpassen ${bearbeiten ? "an" : ""}" id="stAnpassen" data-tip="Widgets hinzufügen, anordnen, Größe">${bearbeiten ? IC.haken : IC.regler}<span>${bearbeiten ? "Fertig" : "Anpassen"}</span></button></div>
        <div class="st-raster" id="stRaster">${vorab ? widgets() : ""}</div>
        <nav class="st-dock">${faecher.map(f => `${f.id === "gestalten" ? "<i></i>" : ""}<a href="#/${f.ziel || f.id}" data-name="${esc(f.name)}" aria-label="${esc(f.name)}">${symbol(f.id, vorab)}</a>`).join("")}</nav></div>`;
  }

  /* ---------- Was vom letzten Mal bekannt ist ---------- */
  const reihe = () => { const w = lies("gsp.start")?.w; return Array.isArray(w) ? w.filter(x => x && typeof x.id === "string") : []; };
  const platz = () => { const p = lies(LS)?.platz; return p && Math.abs(p.breite - innerWidth) < 2 && Array.isArray(p.w) ? p.w : []; };
  /* Höhe, die ein Widget zuletzt hatte: hält seinen Platz, bis der Inhalt da ist */
  const hoehe = (id, g) => { const p = platz().find(x => x.id === id && (!g || x.g === g)); return p ? Math.min(1600, +p.h || 0) : 0; };
  function widgets() { return reihe().map(w => { const p = platz().find(x => x.id === w.id); return `<section class="stw g${/^[SML]$/.test(w.g) ? w.g : "S"} vb-leer" style="${p ? `min-height:${+p.h || 0}px` : ""}"></section>`; }).join(""); }
  const weiterAnzahl = () => lies("gsp.start")?.reihe && (lies("gsp.zuletzt") || []).length ? Math.min(matchMedia("(max-width:560px)").matches ? 3 : 4, +lies(LS)?.weiter || 0) : 0;
  /* Beim Weggehen merken */
  function sichern() {
    if (an || !document.body.classList.contains("startseite") || document.body.classList.contains("st-bearb")) return;
    const f = $(".st-fest")?.textContent || "", z = window.Szene?.zustand(), w = $$("#stRaster>.stw").filter(s => !s.querySelector(".stw-lade"));
    merken({ faecher: $$(".st-app").length || lies(LS)?.faecher, fest: { tag: heute(new Date()), name: f, liste: z?.feste || [] }, weiter: $$("#stWeiter:not([hidden]) .st-wk>a").length, ...(w.length ? { platz: { breite: innerWidth, w: w.map(s => ({ id: s.dataset.id, g: (/\bg([SML])\b/.exec(s.className) || [])[1], h: s.offsetHeight })) } } : {}) });
  }
  addEventListener("pagehide", sichern); addEventListener("hashchange", () => sichern()); document.addEventListener("visibilitychange", () => document.hidden && sichern());

  /* ---------- Vorschau ---------- */
  function seite() {
    if (!an) return false; const h = $("#haupt"), land = lies("gsp.land"), v = lies(LS)?.fest;
    const faecher = [...Faecher.sichtbar().map(f => ({ id: f, name: Faecher.name(f, land) })), { id: "gestalten", name: "Unterricht gestalten" }, { id: "arbeitsblatt", name: "Arbeitsblätter", ziel: "blaetter" }];
    h.innerHTML = html({ faecher, leer: !reihe().length, vorab: true, fest: v?.tag === heute(new Date()) ? v.name : "" }) + `<p class="vb-hinweis" role="status"><span class="nur-vorlesen">Startseite wird geladen.</span><span class="lader-hinweis" aria-hidden="true">Das dauert länger als sonst – vermutlich ist die Verbindung langsam.</span></p>`;
    /* Karten wie zuletzt gepackt */ if (reihe().length) window.StartRaster?.an($("#stRaster")); if (st) SzGrund.ton();
    /* Symbole schon holen, gezeigt werden sie erst mit allem anderen */
    for (const i of $$("img[data-sym]", h)) if (getComputedStyle(i).display !== "none") new Image().src = i.dataset.sym;
    Promise.race([Promise.all(["700 14px Nunito", "800 14px Nunito"].map(f => document.fonts.load(f))).catch(() => { }), pause(700)]).then(() => requestAnimationFrame(zeigen));
    h.addEventListener("click", tipp); addEventListener("hashchange", anders); return true;
  }
  function tipp(e) { const k = e.target.closest(".st-such,[data-tafel-auf],#stAnpassen"); if (!k || !an) return; warte = k.matches("[data-tafel-auf]") ? "[data-tafel-auf]" : "#" + k.id; k.classList.add("vb-warte"); }
  /* Vor dem Fertigwerden ein Fach angetippt: die Landschaft räumt den Platz für die Ladeanzeige der neuen Seite */
  function anders() { if (!an || zurStartseite()) return; weg(); if (!window.Portal) $("#haupt").innerHTML = GSLader.html(GSLader.art()); }
  function weg() {
    frei(); if (schemen) { schemen = false; zeigen(); document.body.classList.remove("vb-schemen"); } if (!an) return; an = false; const b = document.body; removeEventListener("hashchange", anders); b.classList.remove("vorab", "startseite", "hg-klar", "hg-rauch", ...SzGrund.KLASSEN); b.style.removeProperty("--hg-blur"); b.style.removeProperty("--hg-dunkler");
    $("#szHimmel")?.remove(); $("#szRand")?.remove(); const e = $("#hgEbene"); if (e) e.style.background = ""; document.documentElement.style.background = ""; const m = $('meta[name="theme-color"]'); if (m) m.content = dunkel() ? "#1b1d20" : "#faf8f4";
  }
  /* Die echte Startseite steht. Ab jetzt sind hintergrund.js und szene.js zuständig */
  function fertig() {
    if (!an) return; an = false; removeEventListener("hashchange", anders); const b = document.body; b.classList.remove("vorab"); b.classList.add("vb-eben"); setTimeout(() => b.classList.remove("vb-eben"), 1500);
    bereit().then(() => { if (!landschaft() || !window.Szene) auf(); }); setTimeout(auf, 12000);   // sonst öffnet szene.js, spätestens nach zwölf Sekunden geht es ohne Landschaft weiter
    if (warte) { const w = warte; warte = null; setTimeout(() => $(w)?.click(), 0); }
  }
  /* Ist die Seite selbst vollständig? Symbole geladen, Widgets gefüllt, Ferien bekannt (Name des Festes). Wartet höchstens fünf Sekunden */
  const sichtbar = () => $$(".st-app img,.st-dock img").filter(i => i.offsetWidth);
  async function bereit() {
    if (!schemen) return; const ende = performance.now() + 5000;
    while (schemen && performance.now() < ende && (an || $(".vb-leer") || $("#stRaster .stw-lade") || sichtbar().some(i => !i.complete))) await pause(40);
    if (!schemen) return; await Promise.race([Promise.all([window.SzeneStart?.ferien?.(), ...sichtbar().map(i => i.decode().catch(() => { }))]), pause(Math.max(0, ende - performance.now()))]);
    await pause(Math.max(0, 500 - (performance.now() - steht)));   // ein Schemen, das nur kurz aufblitzt, wirkt wie ein Flackern
  }
  /* Alles zusammen aufblenden. Über jedem Symbol liegt dafür kurz sein Bild, die Kachel darunter bleibt stehen */
  function auf() {
    if (!schemen) return; schemen = false; zeigen(); const ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!ruhig) for (const i of sichtbar()) { if (!i.naturalWidth) continue; const s = document.createElement("span"), a = i.getBoundingClientRect(), p = i.parentElement.getBoundingClientRect(); s.className = "sz-sym"; s.style.cssText = `left:${a.left - p.left}px;top:${a.top - p.top}px;width:${a.width}px;height:${a.height}px;border-radius:${getComputedStyle(i).borderRadius};background-image:url("${i.src}")`; i.classList.add("vb-warten"); i.after(s); setTimeout(() => { i.classList.remove("vb-warten"); requestAnimationFrame(() => s.remove()); }, 950); }
    document.body.classList.add("vb-auf"); document.body.classList.remove("vb-schemen"); setTimeout(() => { document.body.classList.remove("vb-auf"); frei(); }, 1000);
  }
  kopf();
  /* danach: erfüllt, wenn die Startseite aufgeblendet ist oder es woandershin geht. Bis dahin lädt nichts, was sie nicht braucht.
     mit("voegel"): Zeigt die Startseite, die gerade lädt, eine Landschaft mit Vögeln? Dann holt szene-voegel.js sein Verzeichnis sofort */
  const mit = was => an && !bunt() && !!landschaft()?.[was];
  return { danach, mit, lebendig, bereit, auf, anfang, seite, fertig, weg, html, symbol, symbole, hoehe, merken, laeuft: () => an };
})();
