/* Lebendige Startseite ein- und ausschalten: Tageszeit, Jahreszeit, Feste (jedes für sich) und Bewegung.
   Gespeichert in localStorage „gsp.szene“ (wird mit den anderen Geräten abgeglichen), alles ist von Anfang an eingeschaltet.
   Die Landschaft selbst erscheint erst, wenn man sie wählt (js/hintergrund.js); voreingestellt ist der schlichte Hintergrund.
   js/hintergrund.js ruft zeige() auf, wenn weder Verlauf noch Foto noch „Ohne“ gewählt ist, sonst weg().
   Zeichnen: js/szene.js, Feste: js/szene-feste.js, Stile: css/szene.css */
window.SzeneStart = (() => {
  "use strict";
  const LS = "gsp.szene", E = Szene.E, NAMEN = ["zeit", "jahr", "blumen", "voegel", "tiere", "feste", "spiel", "namen"];   // namen: Wörter unter den Fächern
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  function laden() {
    const x = lies(LS) || {}; for (const k of NAMEN) E[k] = x[k] !== false;
    E.ort = Szene.ORTE.some(o => o.id === x.ort) ? x.ort : "";
    E.stil = window.SzBunt ? SzBunt.stil(x) : "leben";
    E.menge = x.menge >= 1 && x.menge <= 5 ? Math.round(x.menge) : 3;
    E.aus = Array.isArray(x.aus) ? SzFeste.LISTE.map(l => l[0]).filter(f => x.aus.includes(f)) : [];
  }
  const speichern = () => { try { localStorage.setItem(LS, JSON.stringify(E)); } catch { } };
  laden();

  /* Name des Festes neben der Kalenderwoche */
  function festName() { const n = E.feste ? SzFeste.name(Szene.jetzt()) : ""; $$(".st-fest").forEach(e => { const t = n || ""; if (e.textContent !== t) e.textContent = t; }); }

  /* Sommerferien des eigenen Bundeslandes */
  const land = () => { const plan = lies("gsp.jahresplaene")?.einst?.land; return plan || { he: "HE", th: "TH", lsa: "ST" }[lies("gsp.land")] || Schuljahr.land(); };
  let kal = "", holtFerien = null;
  async function ferien() {
    if (!E.feste) return; const l = land(); if (kal === l) return;
    const k = await Schuljahr.laden(); if (!k) return; kal = l;
    const s = {}; for (const [von, bis, name] of k.laender?.[l]?.ferien || []) if (/sommer/i.test(name)) s[von.slice(0, 4)] = [von, bis];
    /* neu zeichnen nur, wenn sich heute dadurch etwas ändert, sonst entstünde die Landschaft beim Laden zweimal */
    const fest = () => String(SzFeste.heute(Szene.jetzt())), vor = fest(); SzFeste.kalender(s);
    if (document.body.classList.contains("startseite")) { festName(); if (fest() !== vor) Szene.zeichne(); }
  }

  /* Neue Teile auf der Seite (Widgets, „Weiterarbeiten“); eigene Ebenen zählen nicht */
  let warte = 0;
  const eigen = n => n.nodeType !== 1 || /^sz/.test(n.id) || /^sz-/.test(n.className);
  const blick = new MutationObserver(l => { if (warte || !l.some(m => m.target.closest?.(".st-seite,#haupt") && [...m.addedNodes, ...m.removedNodes].some(n => !eigen(n)))) return;
    warte = setTimeout(() => { warte = 0; festName(); Szene.nachziehen(); }, 60); });

  function zeige() {
    festName(); holtFerien = ferien();
    if (!E.zeit && !E.jahr && !E.feste) return false;
    Szene.an(); blick.observe(document.body, { childList: true, subtree: true }); return true;
  }
  function weg() { blick.disconnect(); clearTimeout(warte); warte = 0; Szene.aus(); if (document.body.classList.contains("startseite")) { festName(); ferien(); } }
  const neu = () => { $$(".st-ohne").forEach(e => e.classList.toggle("st-namenlos", !E.namen)); Szene.leeren(); festName(); window.GSHg?.anwenden(); window.StartVorab?.symbole(); };
  addEventListener("storage", e => { if (e.key === LS) { laden(); neu(); einstellungen(); } });

  /* ---------- Einstellungen ---------- */
  const HAKEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
  const HAUPT = [["zeit", "Tageszeit", "Sonne, Mond und Farben des Himmels", '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'],
    ["jahr", "Jahreszeit", "Landschaft, Schnee und Laub", '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 20c2-5 5-8 9-10"/>'],
    ["blumen", "Blumen", "Wachsen, blühen und verblühen mit dem Kalender", '<circle cx="12" cy="8" r="2"/><path d="M12 6c-1.500-4 1.500-4 0 0M14 8c4-1.500 4 1.500 0 0M10 8c-4-1.500-4 1.500 0 0M12 10v11M12 17c-1-3-3.500-4-6-4 .5 3 3 4.500 6 4.500M12 19c1-2.500 3-3.500 5.500-3.500-.5 2.500-2.500 4-5.500 4"/><circle cx="12" cy="8" r="4.500"/>'],
    ["voegel", "Vögel", "Kommen und gehen mit Monat und Uhrzeit", '<path d="M3 14c4 0 6-1 8-4 1.500-2.500 3.500-4 6-4 1.700 0 2.800 1 3 2.500l2 1-2 1c0 5-4 8.500-9 8.500-3.500 0-6-2-8-5z"/><path d="M8 13.500c2 1.500 5 1.500 7-1"/><path d="M11 19v2.500M14 18.500V21"/><circle cx="17" cy="9" r=".6"/>'],
    ["tiere", "Säugetiere", "Rehe, Füchse und andere im Wald", '<path d="M8 21v-6M16.500 21v-6.500M8 15c3 .8 6 .6 8.500-.5 1.200-1 1.500-3 .3-4.500L9 10.500 7 5"/><path d="M7 5 3.500 7.500 4 9l3.500-.3L8 15M7 5l.5-3M7 5 9.500 3.500"/>'],
    ["feste", "Feste", "Kleine Zeichen an besonderen Tagen", '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>'],
    ["spiel", "Bewegung", "Schnee, Laub und alles, was sich regt", '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/>']];
  const NAMENSCHALTER = ["namen", "Namen der Fächer", "Stehen auf der Startseite unter den Symbolen", '<rect x="6.5" y="3" width="11" height="11" rx="3"/><path d="M4 18h16M8 21.5h8"/>'];
  const STILE = [["bunt", "Buntstift", "Ein gemaltes Bild mit Tieren, die sich langsam abwechseln. Braucht sehr wenig Leistung."], ["pixel", "Pixel", "Wie ein altes Videospiel, mit Tieren, die sich abwechseln. Braucht sehr wenig Leistung."], ["papier", "Papierschnitt", "Aus Papier geschnitten und geklebt, mit Tieren, die sich abwechseln. Braucht sehr wenig Leistung."], ["leben", "Lebendig", "Mit bewegtem Wasser, Schnee und vielen Tieren. Braucht am meisten Leistung."]];
  const ORTE = [["", "Zufällig"], ...Szene.ORTE.map(o => [o.id, o.n])];
  const MENGE = ["Nur ab und zu ein Tier", "Wenige Tiere", "Ein paar Tiere", "Viele Tiere, sie wechseln öfter", "Sehr viele Tiere, ständig kommen neue"];
  document.addEventListener("input", e => { const i = e.target; if (!i.matches?.("#ewStart [data-szm]")) return; E.menge = +i.value; speichern(); const t = MENGE[E.menge - 1], r = i.closest(".ew-regler"); i.setAttribute("aria-valuetext", t); r.style.setProperty("--p", (E.menge - 1) * 25 + "%"); $("b", r).textContent = E.menge; $("small", r).textContent = t; });
  function einstellungen() {
    const b = $("#ewStart"); if (!b) return;
    b.innerHTML = `${window.GSHg?.eigen() ? `<p class="ew-hin"><span>${GSHg.schlicht() ? "Gerade ist die Startseite schlicht, ohne Landschaft." : "Gerade ist ein eigener Hintergrund gewählt."}</span><button data-szland>Landschaft zeigen</button></p>` : ""}
      <div class="ew-feste ew-stil"${E.jahr ? "" : " inert"}><p>Welcher Stil?</p><span class="ew-chips">${STILE.map(([k, n]) => `<button class="ew-chip ${E.stil === k ? "an" : ""}" data-szs="${k}" aria-pressed="${E.stil === k}">${HAKEN}${n}</button>`).join("")}</span><small class="ew-quelle">${STILE.find(s => s[0] === E.stil)[2]}</small></div>
      <div class="ew-knoepfe">${(w => `<button class="ew-knopf ${w ? "an" : ""}" data-szw role="switch" aria-checked="${w}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg><span class="ew-kt"><b>Weiterarbeiten</b><small>Zuletzt geöffnete Stunden, Blätter, Themen</small></span><span class="m-schalter"><i></i></span></button>`)(!!window.Start?.weiter())}${[NAMENSCHALTER, ...HAUPT].map(([k, n, t, i]) => `<button class="ew-knopf ${E[k] ? "an" : ""}"${k === "blumen" && window.SzBunt?.an(E) ? " disabled" : ""} data-szk="${k}" role="switch" aria-checked="${E[k]}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><span class="ew-kt"><b>${n}</b><small>${t}</small></span><span class="m-schalter"><i></i></span></button>`).join("")}</div>
      <div class="ew-feste ew-menge"${E.voegel || E.tiere ? "" : " inert"}><p id="ewMenge">Wie viele Tiere?</p><div class="ew-regler" style="--p:${(E.menge - 1) * 25}%"><input type="range" min="1" max="5" step="1" value="${E.menge}" data-szm aria-labelledby="ewMenge" aria-valuetext="${MENGE[E.menge - 1]}"><b>${E.menge}</b><small>${MENGE[E.menge - 1]}</small></div></div>
      <div class="ew-feste"${E.jahr ? "" : " inert"}><p>Welche Landschaft?</p><span class="ew-chips">${ORTE.map(([k, n]) => `<button class="ew-chip ${E.ort === k ? "an" : ""}" data-szo="${k}" aria-pressed="${E.ort === k}">${HAKEN}${n}</button>`).join("")}</span>${E.ort === "alpen" ? `<small class="ew-quelle">Berge nach dem Höhenmodell Österreichs, data.gv.at (CC BY 4.0), über Terrain Tiles</small>` : ["kueste", "wald"].includes(E.ort) ? "" : `<small class="ew-quelle">Berge bei See und Wiese: Höhendaten © offene Daten Österreichs, DGM Österreich (CC BY 3.0 AT), Copernicus EU-DEM (Europäische Union), angepasst</small>`}</div>
      <div class="ew-feste"${E.feste ? "" : " inert"}><p>Welche Feste?</p><span class="ew-chips">${SzFeste.LISTE.map(([k, n]) => { const an = !E.aus.includes(k); return `<button class="ew-chip ${an ? "an" : ""}" data-szf="${k}" aria-pressed="${an}">${HAKEN}${n}</button>`; }).join("")}</span></div>`;
  }
  document.addEventListener("click", e => {
    const t = e.target.closest?.("#ewStart button"); if (!t) return;
    if ("szw" in t.dataset) { Start.weiter(!Start.weiter()); einstellungen(); $("#ewStart [data-szw]")?.focus({ preventScroll: true }); return; }
    if ("szs" in t.dataset) { E.stil = t.dataset.szs; speichern(); ausSchlicht(); neu(); einstellungen(); $(`#ewStart [data-szs="${E.stil}"]`)?.focus({ preventScroll: true }); return; }
    const k = t.dataset.szk, f = t.dataset.szf;
    if ("szo" in t.dataset); else if (k) E[k] = !E[k]; else if (f) E.aus = E.aus.includes(f) ? E.aus.filter(x => x !== f) : [...E.aus, f]; else { landschaftAn(); window.GSHg?.setze("ohne"); }
    if ("szo" in t.dataset) { E.ort = t.dataset.szo; speichern(); ausSchlicht(); neu(); einstellungen(); $(`#ewStart [data-szo="${E.ort}"]`)?.focus({ preventScroll: true }); return; }
    speichern(); neu(); einstellungen(); $(k ? `[data-szk="${k}"]` : f ? `[data-szf="${f}"]` : "[data-szk]", $("#ewStart"))?.focus({ preventScroll: true });
  });
  /* Pfeiltasten links und rechts: vorige oder nächste Landschaft, in der Reihenfolge der Einstellungen. Gilt wie die Wahl dort und bleibt gespeichert */
  document.addEventListener("keydown", e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key], hier = Szene.zustand()?.ort, k = document.body.classList;
    if (!d || !hier || e.defaultPrevented || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || !k.contains("startseite") || k.contains("hg-offen") || k.contains("st-bearb")) return;
    if (window.Nah?.offen() || $(".overlay:not([hidden])") || e.target.isContentEditable || e.target.matches?.("input, textarea, select")) return;
    const L = Szene.ORTE.filter(o => !o.da || o.da()), i = L.findIndex(o => o.id === hier); e.preventDefault();
    E.ort = L[(i + d + L.length) % L.length].id; speichern(); neu();
  });
  /* Kachel „Landschaft“ in der Hintergrundwahl */
  const landschaft = () => E.zeit || E.jahr;
  const landschaftAn = () => { if (!landschaft()) { E.zeit = E.jahr = true; speichern(); } };
  /* Wer bei schlichter Startseite einen Stil oder eine Landschaft antippt, will sie sehen */
  const ausSchlicht = () => { if (window.GSHg?.schlicht()) { landschaftAn(); GSHg.setze("ohne"); } };
  return { ferien: () => holtFerien, zeige, weg, einstellungen, landschaft, landschaftAn };
})();
