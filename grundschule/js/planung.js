/* Stundenplanung (Unterricht gestalten → Planung): Verlaufsplan mit Thema, Lernzielen, Lehrplanbezug, Phasen,
   Material aus dem Portal (Arbeitsblätter, Zeitschriften, Klassenwerkzeuge), Sachanalyse aus dem Thema; Export Word und Drucken/PDF.
   Gespeichert im Browser (localStorage „gsp.planungen“). Plan: plan/UNTERRICHT_GESTALTEN_PLAN.md, Etappe 3. */
(() => {
  const LS = "gsp.planungen";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = {
    karten: ic("M4 7h11v13H4zM8 7V4h12v13h-5"),
    plus: ic("M12 5v14M5 12h14"), weg: ic("M6 6l12 12M18 6L6 18"), hoch: ic("M6 15l6-6 6 6"), runter: ic("M6 9l6 6 6-6"),
    kopie: ic("M8 8h12v12H8zM4 16V4h12"), muell: ic("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"),
    word: ic("M6 2h9l5 5v15H6zM14 2v6h6M8.5 12l1.5 6 2-4.5 2 4.5 1.5-6"), druck: ic("M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"),
    buch: ic("M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"),
    blatt: ic("M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6"), heft: ic("M4 4h12v16H6a2 2 0 0 1-2-2zM16 8h4v10a2 2 0 0 1-4 0M7 8h6M7 12h6"),
    werkz: ic('<rect x="3" y="3.5" width="18" height="12" rx="1.5"/><path d="M7.5 21l2.5-5.5M16.5 21L14 15.5"/>'), stern: ic("M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"),
    such: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), zu: ic("M6 9l6 6 6-6"),
    ueber: ic('<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 12h8M9 15.5h8M9 19h5"/>'), tabelle: ic('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 10h18M9 10v9"/>'),
    einheit: ic('<path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>'), links: ic("M15 6l-6 6 6 6"),
    bogen: ic('<path d="M6 2h12v20H6z"/><path d="M9 7h6M9 11h6M9 15h4"/>'),
    zauber: ic('<path d="M4 20l11-11M14 4v3M12.5 5.5h3M19 9v3M17.5 10.5h3M9 3v2M8 4h2"/><path d="M13 8l3 3"/>'),
    griff: ic('<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>'),
    vorlage: ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 9v11M14 9v11"/>'), spalten: ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>'),
    haken: ic("M5 12.5l4.5 4.5L19 7"),
    zu2: ic("M6 9l6 6 6-6"),
    teilen: ic('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'),
    mehr: ic('<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>'),
    play: ic("M8 5.5v13l10.5-6.5z"), kal: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'), uhr: ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    entwurf: ic('<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 12h3M9 15.5h7M9 19h7"/><path d="M15.5 10.5l1.5 1.5"/>'),
  };
  const WERKZEUGE = [["timer", "Timer"], ["laut", "Lautstärke-Ampel"], ["arbeit", "Arbeitsform"], ["ablauf", "Tagesablauf"], ["ziehen", "Namen ziehen"], ["gruppen", "Gruppen bilden"]];
  const FACHNAME = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };

  let P; try { P = JSON.parse(localStorage.getItem(LS)) || []; } catch { P = []; }
  /* Einheiten (GUS, nur Sachunterricht/Schulgarten): js/planung-einheit.js */
  const LSE = "gsp.einheiten";
  let E; try { E = JSON.parse(localStorage.getItem(LSE)) || []; } catch { E = []; }
  let speicherT = 0;
  /* Ablage: schreibt nur Geändertes und mischt, was ein anderes Fenster inzwischen gespeichert hat (gemeinsam/zusammen.js) */
  const ablP = Zusammen.ablage(LS, () => P), ablE = Zusammen.ablage(LSE, () => E);
  const allesSichern = () => { clearTimeout(speicherT); ablP.sichern(); ablE.sichern(); };
  const speichern = () => { clearTimeout(speicherT); speicherT = setTimeout(allesSichern, 250); };
  addEventListener("pagehide", allesSichern);
  let LIT = null; // daten/planung-literatur.json (GUS-Reflexionsfragen, Kahlert-Module, Klafki)
  const litLaden = () => LIT ? Promise.resolve(LIT) : fetch("daten/planung-literatur.json").then(r => r.json()).then(d => (LIT = d));
  const sLink = (buch, seite, tip) => `<a class="pl-s" href="#" data-buch="${buch}|${esc(seite)}" data-tip="${esc(tip || "")}">S. ${esc(seite)}</a>`;
  let ansicht = "planung"; // Planung | Reflexion (je Sitzung)

  let C; // Kontext aus app.js: { Z, LAENDER, thema(fach,id), lib(pfad) }
  const neu = () => {
    const d = new Date();
    return { id: uid(), titel: "", thema: "", klasse: "", datum: window.PlanKlassen?.heute() || d.toISOString().slice(0, 10), beginn: "08:00", dauer: 45,
      ziele: [""], bezug: null, phasen: [["Einstieg", 5], ["Erarbeitung", 20], ["Sicherung", 15], ["Reflexion", 5]].map(([p, m]) => window.PlanungVerlauf.neuePhase(p, m)), vorlage: "standard",
      material: "", notizen: "", sachanalyse: "", lernvoraussetzungen: "", einheit: "", reflexion: { module: [], werte: {} }, kl: "", std: null, fach: "", geaendert: Date.now() };
  };
  const fuer = id => P.find(p => p.id === id);
  const einheitVon = p => p.einheit ? E.find(e => e.id === p.einheit) : null;
  /* Fach der Stunde: vom Thema, sonst selbst gewählt (oder aus dem Stundenplan), sonst von der Einheit – nie stillschweigend Sachunterricht */
  const fachVon = p => themaVon(p)?.fach || p.fach || (p.einheit ? (themaVon(einheitVon(p) || {})?.fach || einheitVon(p)?.fach) : "") || "";
  /* Lernziel-Metadaten (Werkstatt) parallel zu p.ziele; jede Teilziel-Zeile hat eine feste id für die Zuordnung im Verlauf */
  const zielMeta = p => { p.zieleMeta ||= []; while (p.zieleMeta.length < p.ziele.length) p.zieleMeta.push({}); p.zieleMeta.length = p.ziele.length; p.zieleMeta.forEach(m => { m.id ||= uid(); }); return p.zieleMeta; };
  const reflektiert = p => Object.values(p.reflexion?.werte || {}).some(v => v !== "" && v != null);
  const themaVon = p => p.thema ? C.Z.index.find(t => t.fach + "/" + t.id === p.thema) : null;
  const uhr = (start, plus) => { const [h, m] = (start || "08:00").split(":").map(Number); const t = h * 60 + m + plus; return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };
  const datumDe = d => d ? new Date(d + "T12:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";
  const text = html => { const d = document.createElement("div"); d.innerHTML = html; $$(".seite-link, .quelle, button", d).forEach(x => x.remove()); return d.innerText.replace(/\n{3,}/g, "\n\n").trim(); };

  /* Lehrplan-, KMK- und Perspektivrahmen-Bezüge eines Themas (Land wie im Portal gewählt) */
  const gilt = r => (!C.planAn || C.planAn(r.land, r.key)) && (r.land === "kmk" || r.land === "pr" || C.Z.land === "alle" || r.land === C.Z.land); // nur, was in den Einstellungen an ist
  function bezuege(t, p) { // p: auch die Quellen der Hauptziele, falls sie nicht am Thema stehen
    if (!t) return [];
    return [...new Set([...(t.lehrplan || []), p?.grobMeta?.quelle?.id, p?.grobMeta2?.quelle?.id])].filter(Boolean).map(id => C.Z.knoten[id] && { ...C.Z.knoten[id], id }).filter(Boolean)
      .filter(gilt)
      .map(r => ({ id: r.id, kurz: r.land === "kmk" ? "KMK" : r.land === "pr" ? "PR" : (C.LAENDER[r.land]?.[1] || r.land) + (r.plan?.fassung ? " " + r.plan.fassung : ""),
        titel: r.k.titel, info: [r.stufe, r.bereich].filter(Boolean).join(" · ") + (r.k.seite ? ` · S. ${r.k.seite}` : ""), href: `#/lehrplan/${r.key}/${r.land}/${r.k.id}` }));
  }

  /* Lehrplanbezüge, die für diese Stunde nicht passen, blendet man aus (p.bezugAus = ids) – gilt auch für Übersicht und Entwurf */
  const bezugGilt = (p, id) => !(p.bezugAus || []).includes(id);
  /* Sachinformation des Themas in Abschnitte zerlegt (je Zwischenüberschrift): [{ titel, html }] */
  function sachTeile(html) {
    const d = document.createElement("template"), teile = []; d.innerHTML = html || "";
    for (const c of d.content.children) {
      if (/^H[1-6]$/.test(c.tagName)) { const k = c.cloneNode(true); $$(".h-q, .quelle, button", k).forEach(x => x.remove()); teile.push({ titel: k.textContent.replace(/\s+/g, " ").trim(), html: c.outerHTML }); }
      else if (c.classList.contains("quellen-oben")) continue;
      else { if (!teile.length) teile.push({ titel: "", html: "" }); teile[teile.length - 1].html += c.outerHTML; }
    }
    return teile;
  }
  /* Für den Entwurf gewählte Abschnitte (p.sachTeile = Überschriften) als HTML; "" = nichts gewählt */
  const sachGewaehlt = (p, html) => p.sachTeile?.length ? sachTeile(html).filter(x => p.sachTeile.includes(x.titel)).map(x => x.html).join("") : "";
  const sachinfoVon = (td, land) => td ? (td.abschnitte.find(a => a.key === "sachinfo" && (!a.land || C.Z.land === "alle" || a.land === land))?.html || "") : "";

  /* Stunde löschen (landet im Papierkorb), mit „Rückgängig“ */
  async function loeschen(p, danach, zurueckgeholt) {
    const korb = Papierkorb.hinein("stunde", p.titel || themaVon(p)?.titel, { e: p }); if (!await korb) return;
    const platz = E.filter(x => (x.stunden || []).includes(p.id)).map(x => [x, x.stunden.indexOf(p.id)]);
    P = P.filter(x => x.id !== p.id); platz.forEach(([x]) => { x.stunden = x.stunden.filter(s => s !== p.id); });
    allesSichern(); danach?.();
    window.PlanKlassen.hinweis(`„${p.titel || themaVon(p)?.titel || "Stunde"}“ gelöscht`, () => {
      if (!fuer(p.id)) P.push(p); platz.forEach(([x, i]) => { if (!x.stunden.includes(p.id)) x.stunden.splice(i, 0, p.id); });
      p.geaendert = Date.now(); allesSichern(); Papierkorb.vergessen(korb); zurueckgeholt?.();
    });
  }

  /* ---------- Übersicht ---------- */
  function uebersicht(el) {
    const liste = [...P].sort((a, b) => (b.datum || "").localeCompare(a.datum || "") || b.geaendert - a.geaendert);
    const einheiten = [...E].sort((a, b) => b.geaendert - a.geaendert);
    const karteStunde = p => { const t = themaVon(p), e = einheitVon(p); return `
        <a class="pl-karte" href="#/gestalten/planung/${esc(p.id)}" style="--f:var(--${t?.fach || "zs-fm"})">
          <b>${esc(p.titel || t?.titel || "Ohne Titel")}</b>
          <span>${[t && p.titel ? t.titel : "", window.PlanKlassen?.anzeige(p) || (p.klasse ? "Kl. " + p.klasse : ""), p.dauer + " Min."].filter(Boolean).map(esc).join(" · ")}</span>
          <small>${esc(datumDe(p.datum))}${e ? ` · <i class="pl-k-einheit">${IC.einheit}${esc(e.titel || themaVon(e)?.titel || "Einheit")}</i>` : ""}${reflektiert(p) ? ` · <i class="pl-k-ref">reflektiert</i>` : ""}</small>
          <span class="pl-karte-k"><button data-kopie="${esc(p.id)}" data-tip="Kopie anlegen">${IC.kopie}</button><button data-weg="${esc(p.id)}" data-tip="Löschen">${IC.muell}</button></span></a>`; };
    const karteEinheit = e => { const t = themaVon(e), n = (e.stunden || []).filter(fuer).length; return `
        <a class="pl-karte pl-karte-e" href="#/gestalten/planung/${esc(e.id)}" style="--f:var(--${esc(t?.fach || e.fach || "sachunterricht")})">
          <b>${esc(e.titel || t?.titel || "Neue Einheit")}</b>
          <span>${[FACHNAME[t?.fach || e.fach] || "", window.PlanKlassen?.anzeige(e) || (e.klasse ? "Kl. " + e.klasse : ""), n + (n === 1 ? " Stunde" : " Stunden")].filter(Boolean).map(esc).join(" · ")}</span>
          <small>${IC.einheit}Einheit${e.zeitraum ? " · " + esc(e.zeitraum) : ""}</small>
          <span class="pl-karte-k"><button data-weg="${esc(e.id)}" data-tip="Löschen">${IC.muell}</button></span></a>`; };
    el.innerHTML = `<div class="seite pl-ueber">
      <div class="pl-ue-kopf"><a class="pl-knopf pl-ue-woche" href="#/gestalten/planung">${IC.links}Meine Woche</a><span style="flex:1"></span><a class="pl-knopf" href="#/gestalten/planung/beispiele">${IC.vorlage}Beispielstunden</a><button class="pl-knopf" id="plNeuE">${IC.einheit}Neue Einheit</button><button class="pl-knopf haupt" id="plNeu">${IC.plus}Neue Stunde</button><button class="pl-rund" id="plTeilenU" data-tip="Stundenplanung teilen">${IC.teilen}</button></div>
      ${window.PlanKarten.faelligHtml(P, window.PlanKlassen?.heute() || new Date().toISOString().slice(0, 10))}
      ${einheiten.length ? `<h3 class="pl-ue-h">Einheiten</h3><div class="pl-raster">${einheiten.map(karteEinheit).join("")}</div>${liste.length ? `<h3 class="pl-ue-h">Stunden</h3>` : ""}` : ""}
      ${liste.length ? `<div class="pl-raster">${liste.map(karteStunde).join("")}</div>`
        : einheiten.length ? "" : `<button class="pl-leer" id="plNeu2">${IC.plus}<b>Erste Stunde planen</b></button>`}</div>`;
    const anlegen = () => { const p = neu(), k = window.PlanKlassen?.aktiv(); if (k) { p.kl = k.id; p.klasse = k.stufe || ""; } P.push(p); speichern(); location.hash = "#/gestalten/planung/" + p.id; };
    $("#plNeu", el).onclick = anlegen; $("#plNeu2", el)?.addEventListener("click", anlegen);
    window.PlanKarten.faelligBinden(el, () => uebersicht(el));
    $("#plTeilenU", el).onclick = () => teilen(null);
    $("#plNeuE", el).onclick = () => { const e = window.PlanungEinheit.neu(); E.push(e); speichern(); location.hash = "#/gestalten/planung/" + e.id; };
    el.onclick = e => {
      const k = e.target.closest("[data-kopie]"), w = e.target.closest("[data-weg]");
      if (k) { e.preventDefault(); const q = structuredClone(fuer(k.dataset.kopie)); q.id = uid(); q.titel = (q.titel || "Stunde") + " (Kopie)"; q.geaendert = Date.now(); q.reflexion = { module: [], werte: {} }; q.phasen.forEach(x => { x.id = uid(); }); P.push(q); const ei = einheitVon(q); if (ei) ei.stunden.push(q.id); speichern(); uebersicht(el); }
      if (w) {
        e.preventDefault();
        const kn = w.closest(".pl-karte-k"); if (kn.classList.contains("frage")) {
          const id = w.dataset.weg;
          const wegE = E.find(x => x.id === id), wegP = wegE ? null : fuer(id);
          Papierkorb.hinein(wegE ? "einheit" : "stunde", (wegE || wegP).titel || themaVon(wegE || wegP)?.titel, { e: wegE || wegP }).then(da => { if (!da) return;
          if (wegE) { E = E.filter(x => x.id !== id); P.forEach(p => { if (p.einheit === id) p.einheit = ""; }); }
          else { P = P.filter(p => p.id !== id); E.forEach(x => { x.stunden = (x.stunden || []).filter(s => s !== id); }); }
          speichern(); uebersicht(el); });
          return;
        }
        kn.classList.add("frage"); w.dataset.tip = "Wirklich löschen?"; setTimeout(() => kn.classList.remove("frage"), 3000);
      }
    };
  }

  /* ---------- Editor ---------- */
  /* Rückgängig/Wiederholen (Strg+Z, Strg+Y bzw. Strg+Umschalt+Z) für die ganze Planung: Schnappschüsse des Plans, Tippen innerhalb von 0,7 s zählt als ein Schritt */
  const VERLAUF = new WeakMap(); let AKTIV = null;
  const histVon = p => { let h = VERLAUF.get(p); if (!h) VERLAUF.set(p, h = { u: [], r: [], cur: JSON.stringify(p), t: 0 }); return h; };
  const histErfassen = p => { const h = histVon(p), neu = JSON.stringify(p); if (neu === h.cur) return; if (!h.t) { h.u.push(h.cur); if (h.u.length > 200) h.u.shift(); h.r.length = 0; } clearTimeout(h.t); h.t = setTimeout(() => { h.t = 0; }, 700); h.cur = neu; };
  function histSchritt(richtung) {
    if (!AKTIV || !AKTIV.el.isConnected) return false;
    const { el, p, neuZeichnen } = AKTIV, h = histVon(p), von = richtung < 0 ? h.u : h.r, nach = richtung < 0 ? h.r : h.u;
    clearTimeout(h.t); h.t = 0; histErfassen(p);   // noch nicht erfasste Änderungen zuerst festhalten
    const roh = x => x.replace(/"geaendert":\d+,?/g, "");
    while (von.length && roh(von[von.length - 1]) === roh(h.cur)) von.pop();   // Schritte ohne sichtbare Änderung überspringen
    if (!von.length) return true;
    nach.push(h.cur); const stand = von.pop();
    Object.keys(p).forEach(k => delete p[k]); Object.assign(p, JSON.parse(stand)); p.geaendert = Date.now(); h.cur = JSON.stringify(p); speichern();
    /* Fokus merken: Feld in einer Verlaufszeile oder Feld mit Kennung */
    const a = document.activeElement, tr = a?.closest?.("tr[data-i]"), merk = a && el.contains(a) ? { id: a.id || "", f: a.dataset?.f || "", i: tr ? tr.dataset.i : "" } : null;
    const y = scrollY;
    Promise.resolve(neuZeichnen()).then(() => {
      scrollTo(0, y);
      if (!merk) return;
      const g = merk.id ? el.querySelector("#" + merk.id) : merk.f && merk.i !== "" ? el.querySelector(`tr[data-i="${merk.i}"] [data-f="${merk.f}"]`) : null;
      if (g) { g.focus(); if (g.isContentEditable) { const r = document.createRange(); r.selectNodeContents(g); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); } }
    });
    return true;
  }
  document.addEventListener("keydown", e => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || !AKTIV || !AKTIV.el.isConnected) return;
    const k = e.key.toLowerCase(); if (k !== "z" && k !== "y") return;
    if (!AKTIV.el.contains(e.target) && e.target !== document.body) return;   // Eingaben in Auswahlfenstern bleiben unberührt
    if (histSchritt(k === "y" || e.shiftKey ? 1 : -1)) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  let zuletzt = null; // andere Stunde geöffnet: wieder mit der Planung beginnen
  /* Ein Layout für alles: lesen = { kopf, knopf, blatt(ref), oeffneBlatt(ref) } zeigt dieselbe Seite nur zum Ansehen (Beispielstunden).
     Alles, was hier oder im CSS geändert wird, gilt damit für eigene Planungen und Beispiele zugleich. */
  async function editor(el, p, lesen = null) {
    if (zuletzt !== p.id) { zuletzt = p.id; ansicht = "planung"; }
    const t = themaVon(p);
    let td = null; if (t) { try { td = await C.thema(t.fach, t.id); } catch { } }
    const bzAlle = bezuege(td || t, p), bz = bzAlle.filter(b => bezugGilt(p, b.id)), bzAus = bzAlle.length - bz.length;
    const sachHtml = sachinfoVon(td, C.Z.land);
    const ei = einheitVon(p);
    const ZW = window.ZielWerkstatt, LVW = window.LernVoraussetzungen; await Promise.all([ZW.laden(), LVW.laden()]);
    const meta = zielMeta(p), fachP = fachVon(p);
    /* Studienseminar: Deutsch plant integrativ mit zwei Lernbereichen und je einem Hauptziel */
    const sem = ZW.sem(), zweiHz = sem && fachP === "deutsch";
    const LBKURZ = { "Sich mit Texten und anderen Medien auseinandersetzen": "Texte und Medien", "Sprache und Sprachgebrauch untersuchen": "Sprache untersuchen", "Hör-/Hör-Sehverstehen": "Hör-/Hör-Sehv.", "Leseverstehen": "Lesev.", "Über Sprache, Sprachverwendung und Sprachenlernen reflektieren": "Über Sprache reflektieren" };
    const hzListe = [{ k: "grob", name: !sem ? "Stundenziel" : zweiHz ? "Hauptziel 1" : "Hauptziel", feld: "plGrob", text: "grobziel", meta: "grobMeta", rolle: zweiHz ? "im Mittelpunkt" : "", leer: sem ? (fachP === "mathe" ? "Hauptanliegen der Stunde …" : ZW.platzhalter(fachP)) : "Die Kinder können …" },
      ...(zweiHz ? [{ k: "grob2", name: "Hauptziel 2", feld: "plGrob2", text: "grobziel2", meta: "grobMeta2", rolle: "dient Hauptziel 1", leer: ZW.platzhalter(fachP) }] : [])];
    const bereichHtml = h => { if (!sem) return ""; const b = ZW.bereich(p[h.meta], p[h.text], fachP); if (!b.name && !b.seite) return h.rolle ? `<div class="pl-lb"><small>${esc(h.rolle)}</small></div>` : "";
      return `<div class="pl-lb"><b>${esc(b.name)}</b>${h.rolle ? `<small>${b.name ? "· " : ""}${esc(h.rolle)}</small>` : ""}${b.seite && gilt(C.Z.knoten[p[h.meta].quelle.id]) ? `<a class="pl-s" href="#" data-pdf="${esc(b.lp)}|${esc(b.seite)}" data-tip="${b.zitat ? "Zitat aus dem Lehrplan" : "Lehrplanbezug des Hauptziels"}">${b.zitat ? "" : "vgl. "}LP S. ${esc(b.seite)}</a>` : ""}</div>`; };
    const zieleAlle = () => [...hzListe.map(h => ({ text: p[h.text], meta: p[h.meta] })), ...p.ziele.map((z, i) => ({ text: z, meta: meta[i] }))];
    const abd = () => ZW.abdeckung(zieleAlle(), fachP, { haupt: hzListe.length, amk: p.amk || [], lb: hzListe.map(h => p[h.meta]?.kb) });
    const KL = window.PlanKlassen, kl = p.kl ? KL?.fuer(p.kl) : null;
    const slot = kl && p.datum ? KL.tagesStunden(kl, p.datum).find(x => x.nr === KL.nrVon(p, kl)) : null;
    const terminText = p.datum ? [new Date(p.datum + "T12:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" }).replace(",", ""), slot ? slot.nr + ". Std." : "", p.beginn].filter(Boolean).join(" · ") : "Termin wählen";
    const nav = navEintraege(p, t, bz, sachHtml);
    if (p.bsp) window.Beispielstunden?.merken(p.bsp);
    const DI = window.PlanDida, bsp = !lesen && t && window.Beispielstunden?.leer(p) ? (l => { const k = l.filter(x => String(x.klasse) === String(p.klasse)); return k.length ? k : l; })(await window.Beispielstunden.eintraege(p.thema)) : []; // fertige Stunden zum Thema (zur gewählten Klasse), solange hier noch nichts steht
    const navZu = (() => { try { const v = localStorage.getItem("gsp.planung.navzu"); return v ? v === "1" : fachP === "deutsch" && innerWidth < 1500; /* zwei Kommentarspalten brauchen den Platz */ } catch { return false; } })();
    el.innerHTML = `<div class="seite pl-ed ${lesen ? "pl-lesen" : ""}" style="--f:var(--${t?.fach || "zs-fm"})">
      ${lesen?.kopf || ""}<div class="pl-kopf">
        <div class="pl-titelzeile">
          <h1 contenteditable="plaintext-only" spellcheck="true" data-leer="${esc(t?.titel || "Titel der Stunde")}" id="plTitel">${esc(p.titel)}</h1>
          <div class="pl-seg pl-ansicht" id="plAnsicht"><button data-a="planung" class="${ansicht === "planung" ? "an" : ""}">Planung</button><button data-a="reflexion" class="${ansicht === "reflexion" ? "an" : ""}">Reflexion</button></div>
          <button class="pl-knopf pl-halten" id="plHalten" data-tip="Phasen mit Timer an der Tafel zeigen">${IC.play}<span>An der Tafel halten</span></button>
          <button class="pl-knopf haupt pl-exp" id="plExport">Exportieren${IC.zu}</button>
          <button class="pl-rund pl-mehr" id="plMehr" aria-label="Exportieren und Teilen">${IC.mehr}</button>${lesen?.knopf || ""}
        </div>
        <div class="pl-meta">
          <button class="pl-thema ${t ? "da" : ""}" id="plThema">${IC.buch}${t ? `<span><small>${esc(FACHNAME[t.fach] || t.fach)}</small>${esc(t.titel)}</span>` : "<span>Thema wählen</span>"}${IC.zu}</button>
          ${t ? "" : `<button class="pl-mchip ${fachP ? "" : "leer"}" id="plFach" data-l="Fach"><span>${esc(FACHNAME[fachP] || "Fach wählen")}</span>${IC.zu}</button>`}
          <button class="pl-mchip" id="plKlasse" data-l="Klasse"><span>${esc(kl ? kl.name : p.klasse ? (window.PlanKlassen?.anzeige(p, true) || "Klasse " + p.klasse) : "Klasse wählen")}</span>${IC.zu}</button>
          <button class="pl-mchip ${p.datum ? "" : "leer"}" id="plTermin" data-l="Termin">${IC.kal}<span>${esc(terminText)}</span>${IC.zu}</button>
          <button class="pl-mchip" id="plDauer" data-l="Dauer"><span>${esc(p.dauer)} Min.</span>${IC.zu}</button>
          ${ei ? `<a class="pl-einheit-chip" href="#/gestalten/planung/${esc(ei.id)}" data-tip="Zur Einheit">${IC.einheit}<span><small>Einheit · Stunde ${ei.stunden.indexOf(p.id) + 1} von ${ei.stunden.length}</small>${esc(ei.titel || themaVon(ei)?.titel || "Einheit")}</span></a>` : ""}
        </div>
      </div>
      ${bsp.map(x => `<div class="pl-bsp"><span><small>Beispielstunde zu diesem Thema · Klasse ${esc(x.klasse)} · ${x.dauer} Min.</small>${esc(x.titel)}</span><a href="${window.Beispielstunden.adresse(x.id)}">Ansehen</a><button class="pl-knopf haupt" data-plbsp="${esc(x.id)}">${IC.plus}Übernehmen</button></div>`).join("")}
      <div class="pl-rumpf ${navZu ? "nav-zu" : ""}">
        <nav class="pl-nav" id="plNav"><button class="pl-nav-zu" data-navzu data-tip="Einklappen (<)">${IC.links}</button>
          ${nav.map(n => `<a href="#" data-n="${esc(n.id)}" class="${n.id === "reflexion" ? (ansicht === "reflexion" ? "an" : "") : ansicht === "planung" && n === nav[0] ? "an" : ""}"><i class="pl-st ${n.st}" role="checkbox" aria-checked="${n.st === "ok"}" data-tip="${n.st === "ok" ? "Haken entfernen" : "Als erledigt abhaken"}">${n.st === "ok" ? IC.haken : ""}</i><span>${esc(n.name)}</span></a>${n.unter ? `<div class="pl-nav-unter" data-u="${esc(n.id)}">${n.unter.map(esc).join(" · ")}</div>` : ""}`).join("")}
          <div class="pl-nav-fort" data-tip="Von dir abgehakte Teile des Unterrichtsentwurfs">Unterrichtsentwurf: ${nav.filter(n => n.st === "ok").length} von ${nav.length}<i><i style="width:${Math.round(nav.filter(n => n.st === "ok").length / nav.length * 100)}%"></i></i></div></nav>
        <button class="pl-nav-auf" data-navauf data-tip="Seitenleiste (<)">${IC.links}</button>
      <div id="plKoerper">${ansicht === "reflexion" ? "" : `<nav class="pl-sprung" id="plSprung">${[["plZielBox", "Ziele"], ["svVerlauf", "Verlauf"], ["plSachBox", "Analyse"], ["plDidaBox", "Didaktik"]].map(([i, n], k) => `<a href="#" data-s="${i}" class="${k ? "" : "an"}">${n}</a>`).join("")}</nav><div class="pl-koerper">
        <section class="pl-box pl-lz" id="plZielBox"><h3>Lernziele</h3><div class="pl-lz-g"><div class="pl-lz-haupt">
          ${sem && fachP === "mathe" ? `<div class="pl-lz-k pl-lz-kz">Allg. math. Kompetenzen<i>i. d. R. 2</i>${sLink(ZW.LZ.seminar.mathe.amk.buch, ZW.LZ.seminar.mathe.amk.seite, "Hinweise zur Unterrichtsplanung: allgemeine mathematische Kompetenzen")}</div>
            <div class="zw-chips klein pl-amk">${ZW.LZ.mathe.pk.liste.map(k => `<button class="zw-chip ${(p.amk || []).includes(k.name) ? "an" : ""}" data-amk="${esc(k.name)}" data-tip="${esc(k.name)}">${esc(k.kurz)}</button>`).join("")}</div>` : ""}
          <div class="pl-hz">${hzListe.map(h => `<div>
            <div class="pl-lz-k">${esc(h.name)}</div>${bereichHtml(h)}
            <div class="pl-ziel grob"><div contenteditable="plaintext-only" id="${h.feld}" data-g="${h.k}" data-leer="${esc(h.leer)}">${esc(p[h.text] || "")}</div><span class="pl-lz-r" data-r="${h.k}">${ZW.ring(p[h.text], fachP, { art: "haupt", meta: p[h.meta] })}</span><button class="pl-zw" data-zw="${h.k}" data-tip="Lernziel-Werkstatt">${IC.zauber}</button></div></div>`).join("")}</div>
          <div class="pl-lz-k pl-kz-k" data-tip="${esc(ZW.LZ.transparenz.tip)}">Für die Kinder</div>
          <div class="pl-ziel pl-kz"><div contenteditable="plaintext-only" id="plKinderziel" data-leer="Ziel oder Frage der Stunde für die Kinder …">${esc(p.kinderziel || "")}</div></div></div>
          <div class="pl-lz-teil"><div class="pl-lz-k">Teilziele</div>
          <div class="pl-ziele" id="plZiele">${p.ziele.map((z, i) => { const m = meta[i], drin = p.phasen.some(x => (x.tz || []).includes(m.id)); const kk = sem ? ZW.kuerzel(m) : "", lbk = sem && fachP === "deutsch" && m.kb ? m.kb : "";
            return `<div class="pl-ziel pl-tz ${lbk ? "mit-lb" : ""}"><span>${i + 1}</span><div contenteditable="plaintext-only" data-z="${i}" data-leer="${esc(ZW.platzhalter(fachP))}">${esc(z)}</div>${kk || lbk ? `<span class="pl-tz-m">${lbk ? `<i class="pl-tz-lb" data-tip="Lernbereich: ${esc(lbk)}">${esc(LBKURZ[lbk] || lbk)}</i>` : ""}${kk ? `<i class="pl-tz-k">${esc(kk)}</i>` : ""}</span>` : ""}${z && !drin ? `<i class="pl-lz-frei" data-tip="Kommt im Verlauf noch nicht vor"></i>` : ""}<span class="pl-lz-r" data-r="${i}">${ZW.ring(z, fachP, { art: "teil", meta: m })}</span><button class="pl-zw" data-zw="${i}" data-tip="Lernziel-Werkstatt">${IC.zauber}</button></div>`; }).join("")}</div>
          <div class="pl-lz-fuss"><button class="pl-klein" id="plZielNeu">${IC.plus}Teilziel</button>${abd()}</div></div></div></section>
      <div class="pl-zwei pl-bezugmat">
        <section class="pl-box" id="plLpBox"><h3>Lehrplanbezug</h3>${bz.length ? `<div class="pl-bezug">${bz.map(b => `<div class="pl-bz"><a href="${b.href}"><i>${esc(b.kurz)}</i><span><b>${esc(b.titel)}</b><small>${esc(b.info)}</small></span></a><button data-bzaus="${esc(b.id)}" aria-label="Passt nicht zu dieser Stunde" title="Passt nicht zu dieser Stunde">${IC.weg}</button></div>`).join("")}</div>` : bzAus ? "" : `<div class="pl-hinweis">${t ? "Zu diesem Thema sind keine Bezüge hinterlegt." : "Kommt mit dem Thema."}</div>`}${bzAus ? `<button class="pl-klein" id="plBzAlle">${bzAus} ausgeblendet · alle zeigen</button>` : ""}</section>
        <section class="pl-box" id="plMatBox"><h3>Material</h3><div class="pl-material">${[...new Map(alleMedien(p).map(m => [m.typ + m.ref + m.name, m])).values()].map(m => chip(m)).join("")}</div>
          <div contenteditable="plaintext-only" class="pl-frei" id="plMaterial" data-leer="Weiteres Material …">${esc(p.material)}</div></section>
      </div>
      <section class="pl-verlauf sv" id="svVerlauf"></section>
      ${window.PlanKarten.kaesten(p)}
      ${DI.blaetterBox(p)}
      <div class="pl-zwei">
        <section class="pl-box" id="plSachBox"><h3>Sachanalyse</h3>
          ${sachHtml ? `<details class="pl-sach"><summary>Sachinformation aus dem Thema</summary><div class="text">${sachTeile(sachHtml).map((x, i) => `<section class="pl-sa ${(p.sachTeile || []).includes(x.titel) ? "an" : ""}"><button class="pl-sa-k" data-sa="${i}" aria-pressed="${(p.sachTeile || []).includes(x.titel)}"></button>${x.html}</section>`).join("")}</div></details><div class="pl-sa-stand" id="plSaStand"></div>` : ""}
          <div contenteditable="plaintext-only" class="pl-frei gross" id="plSach" data-leer="Eigene Sachanalyse …">${esc(p.sachanalyse)}</div></section>
        <div class="pl-spalte">
          <section class="pl-box pl-lv-box" id="plLvBox"><h3>Lernvoraussetzungen<button class="pl-zw" data-lvtab="gruppe" data-tip="Lernvoraussetzungen-Werkstatt">${IC.zauber}</button></h3>${LVW.box(p, esc, IC)}<div contenteditable="plaintext-only" class="pl-frei" id="plLv" data-leer="Weitere Überlegungen …">${esc(p.lernvoraussetzungen || "")}</div></section>
        </div>
      </div>
      ${DI.box(p, fachP)}
      <section class="pl-box" id="plNotizBox"><h3>Notizen</h3><div contenteditable="plaintext-only" class="pl-frei gross" id="plNotizen" data-leer="Organisation, Plan B, Beobachtungen …">${esc(p.notizen)}</div></section></div>`}</div></div>
    </div>`;

    if (lesen) return nurLesen(el, p, t, bz, meta, lesen);
    { const h = histVon(p); if (!h.t) h.cur = JSON.stringify(p); }
    AKTIV = { el, p, neuZeichnen: () => editor(el, p) };
    const aendern = (neuZeichnen) => { histErfassen(p); p.geaendert = Date.now(); if (ei) ei.geaendert = p.geaendert; speichern(); return neuZeichnen ? editor(el, p) : Promise.resolve(); };
    /* nach dem Neuzeichnen wieder in die Teilziel-Zeile, Cursor ans Ende */
    const inZiel = i => { const z = $(`[data-z="${i}"]`, el); if (!z) return; z.focus(); const r = document.createRange(); r.selectNodeContents(z); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); };
    $("#plAnsicht", el).onclick = e => { const b = e.target.closest("[data-a]"); if (!b || b.dataset.a === ansicht) return; ansicht = b.dataset.a; editor(el, p); };
    const aktion = aktionen(el, p, t, bz, () => editor(el, p));
    $$("[data-plbsp]", el).forEach(k => k.addEventListener("click", async () => { $$("[data-plbsp]", el).forEach(x => { x.disabled = true; }); try { await window.Beispielstunden.uebernehmen(k.dataset.plbsp, { in: p }); } catch (err) { console.error(err); window.PlanKlassen?.hinweis("Das Übernehmen hat nicht geklappt"); } aendern(true); }));
    $("#plExport", el).onclick = e => exportMenue(e.currentTarget, p, aktion);
    $("#plHalten", el).onclick = () => aktion.halten();
    $("#plMehr", el).onclick = () => mehrBlatt(p, aktion);
    sprungBinden(el); navBinden(el, p);
    const t1 = $("#plTitel", el); t1.oninput = () => { p.titel = t1.innerText.trim(); aendern(); }; t1.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); t1.blur(); } };
    $("#plKlasse", el).onclick = e => klasseWaehlen(e.currentTarget, p, () => aendern(true));
    $("#plTermin", el).onclick = e => terminWaehlen(e.currentTarget, p, () => aendern(true));
    $("#plDauer", el).onclick = e => dauerWaehlen(e.currentTarget, p, () => aendern(true));
    $("#plThema", el).onclick = e => themaWaehlen(e.currentTarget, p, () => { const tt = themaVon(p); if (tt) p.fach = tt.fach; aendern(true); });
    const fachWaehlen = (knopf, fertig) => pop(knopf, `<div class="pl-pop-titel">Fach</div>${Object.entries(FACHNAME).map(([k, n]) => `<button class="pl-pop-eintrag ${p.fach === k ? "an" : ""}" data-fach="${k}" style="--f:var(--${k})">${esc(n)}</button>`).join("")}`, pp => {
      pp.onclick = e => { const b = e.target.closest("[data-fach]"); if (!b) return; p.fach = b.dataset.fach; pp.remove(); aendern(true); fertig?.(); };
    });
    $("#plFach", el)?.addEventListener("click", e => fachWaehlen(e.currentTarget));
    if (ansicht === "reflexion") { await litLaden(); window.PlanungReflexion.zeige($("#plKoerper", el), p, { LIT, ei, aendern, sLink, esc, IC, $, $$ }); return; }
    $("#plLv", el).oninput = e => { p.lernvoraussetzungen = e.target.innerText.trim(); aendern(); };
    $(".pl-lv-box", el).addEventListener("click", e => { const b = e.target.closest("[data-lvtab]"); if (!b) return; LVW.oeffnen({ p, t, td, tab: b.dataset.lvtab, aendern: () => aendern(), zu: () => { const y = scrollY; editor(el, p).then(() => scrollTo(0, y)); } }); });
    const ringNeu = (k, txt) => {
      const hz = hzListe.find(h => h.k === k);
      const r = $(`[data-r="${k}"]`, el); if (r) r.innerHTML = ZW.ring(txt, fachP, hz ? { art: "haupt", meta: p[hz.meta] } : { art: "teil", meta: meta[+k] });
      const fuss = $(".pl-lz-fuss", el); if (fuss) { $(".zw-abd", fuss)?.remove(); fuss.insertAdjacentHTML("beforeend", abd()); }
    };
    $(".pl-hz", el).oninput = e => { const g = e.target.closest("[data-g]"); if (!g) return; const hz = hzListe.find(h => h.k === g.dataset.g); p[hz.text] = g.innerText.trim(); ringNeu(hz.k, p[hz.text]); aendern(); };
    $(".pl-amk", el)?.addEventListener("click", e => { const b = e.target.closest("[data-amk]"); if (!b) return; const l = p.amk || []; p.amk = l.includes(b.dataset.amk) ? l.filter(x => x !== b.dataset.amk) : [...l, b.dataset.amk]; aendern(true); });
    $("#plKinderziel", el).oninput = e => { p.kinderziel = e.target.innerText.trim(); aendern(); };
    $("#plZiele", el).oninput = e => { const z = e.target.closest("[data-z]"); if (z) { p.ziele[+z.dataset.z] = z.innerText.trim(); ringNeu(z.dataset.z, p.ziele[+z.dataset.z]); aendern(); } };
    $("#plZiele", el).onkeydown = e => {
      const z = e.target.closest("[data-z]"); if (!z) return;
      const i = +z.dataset.z;
      if (e.key === "Enter") { e.preventDefault(); p.ziele.splice(i + 1, 0, ""); meta.splice(i + 1, 0, { id: uid() }); aendern(true).then(() => inZiel(i + 1)); }
      if (e.key === "Backspace" && !z.innerText.trim() && p.ziele.length > 1) { e.preventDefault(); const weg = meta[i].id; p.ziele.splice(i, 1); meta.splice(i, 1); p.phasen.forEach(x => { x.tz = (x.tz || []).filter(y => y !== weg); }); aendern(true).then(() => inZiel(Math.max(0, i - 1))); }
    };
    $("#plZielNeu", el).onclick = () => { p.ziele.push(""); meta.push({ id: uid() }); aendern(true).then(() => inZiel(p.ziele.length - 1)); };
    $(".pl-lz", el).addEventListener("click", e => {
      const b = e.target.closest("[data-zw]"); if (!b) return;
      const hz = hzListe.find(h => h.k === b.dataset.zw), grob = !!hz, i = +b.dataset.zw;
      const neuZeichnen = () => { const y = scrollY; editor(el, p).then(() => scrollTo(0, y)); };
      const oeffnen = () => ZW.oeffnen({ titel: grob ? hz.name : `Teilziel ${i + 1}`, art: grob ? "haupt" : "teil", text: grob ? p[hz.text] : p.ziele[i], meta: grob ? p[hz.meta] : meta[i], fach: fachVon(p), td, klasse: p.klasse, beiModus: neuZeichnen,
        speichern: (txt, m) => { if (grob) { p[hz.text] = txt; p[hz.meta] = m; } else { p.ziele[i] = txt; meta[i] = { ...m, id: meta[i].id }; } aendern(true); } });
      if (fachVon(p)) oeffnen(); else fachWaehlen($("#plFach", el) || b, () => setTimeout(oeffnen, 60));
    });
    $("#plMaterial", el).oninput = e => { p.material = e.target.innerText.trim(); aendern(); };
    $("#plLpBox", el).onclick = e => {
      const b = e.target.closest("[data-bzaus]"); if (b) { p.bezugAus = [...(p.bezugAus || []), b.dataset.bzaus]; aendern(true); }
      if (e.target.closest("#plBzAlle")) { delete p.bezugAus; aendern(true); }
    };
    /* Sachanalyse: was im Entwurf steht – gewählte Abschnitte aus dem Thema (mit Quellen) und der eigene Text */
    const saStand = () => {
      const s = $("#plSaStand", el); if (!s) return; const teile = sachTeile(sachHtml), n = teile.filter(x => (p.sachTeile || []).includes(x.titel)).length;
      s.textContent = "Im Entwurf: " + (n ? `${n} ${n === 1 ? "Abschnitt" : "Abschnitte"} aus dem Thema mit Quellen${p.sachanalyse ? " und dein Text" : ""}` : p.sachanalyse ? "nur dein Text" : ei?.felder?.sachklaerung ? "Sachklärung der Einheit" : "die ganze Sachinformation mit Quellen");
      $$(".pl-sa", el).forEach((x, i) => { const an = (p.sachTeile || []).includes(teile[i].titel), k = $(".pl-sa-k", x); x.classList.toggle("an", an); k.setAttribute("aria-pressed", an); k.innerHTML = an ? `${IC.haken}Im Entwurf` : `${IC.plus}In den Entwurf`; });
    };
    saStand();
    $(".pl-sach .text", el)?.addEventListener("click", e => {
      const b = e.target.closest("[data-sa]"); if (!b) return; const n = sachTeile(sachHtml)[+b.dataset.sa].titel, l = p.sachTeile || [];
      p.sachTeile = l.includes(n) ? l.filter(x => x !== n) : [...l, n]; if (!p.sachTeile.length) delete p.sachTeile; aendern(); saStand();
    });
    $("#plSach", el).oninput = e => { p.sachanalyse = e.target.innerText.trim(); aendern(); saStand(); };
    $("#plNotizen", el).oninput = e => { p.notizen = e.target.innerText.trim(); aendern(); };
    DI.binden(el, p, fachP, { aendern: () => aendern() }); DI.blaetterZeichnen(el, r => window.ABSpeicher?.holen?.(r) || window.ABSpeicher?.liste?.().find(d => d.id === r), r => { location.hash = "#/arbeitsblatt/" + r; });
    window.PlanKarten.binden(el, p, { aendern: () => aendern(), voll: () => { const y = scrollY; return editor(el, p).then(() => scrollTo(0, y)); } });
    window.PlanungVerlauf.zeigen($("#svVerlauf", el), p, { meta, aendern: () => aendern(), voll: () => { const y = scrollY; editor(el, p).then(() => scrollTo(0, y)); } });
  }
  const alleMedien = p => [...p.phasen, ...(p.reserve ? [p.reserve] : [])].flatMap(x => x.medien || []);
  /* Dieselbe Seite nur zum Ansehen: Felder sind gesperrt, Leeres und reine Bearbeiten-Knöpfe verschwinden.
     Es gilt eine allgemeine Regel statt einer Liste, damit neue Knöpfe und Felder von selbst passen:
     Sichtbar bleibt, was einen Zustand zeigt (an, da, voll …), was im Kopf steht oder data-ansehen trägt. */
  function nurLesen(el, p, t, bz, meta, o) {
    window.PlanungVerlauf.zeigen($("#svVerlauf", el), p, { meta, lesen: true });
    const w = $(".pl-ed", el), frei = "[data-ansehen],[data-karten],[data-auftrag].teil,[data-auftrag].voll,[data-auf],[data-navzu],[data-navauf],#plHalten,#plExport,#plMehr,#plThema,#pkAlle,.pl-ab,.pl-bk *", zustand = ".pk-wann,.an,.da,.teil,.voll,.ok,.pl-mchip:not(.leer)";
    $("#plAnsicht", w)?.remove(); $$('[data-n="reflexion"],.pl-nav-fort,.pl-nav i.pl-st,.sv-pr,.zw-abd,.pl-lz-r,.pl-lz-frei', w).forEach(x => x.remove());
    $$("[contenteditable]", w).forEach(x => { x.setAttribute("contenteditable", "false"); if (!x.textContent.trim()) x.hidden = true; });
    $$("input", w).forEach(x => { x.readOnly = true; x.tabIndex = -1; }); $$("td[tabindex]", w).forEach(x => x.removeAttribute("tabindex"));
    $$("button", w).forEach(b => { if (b.matches(frei)) return; if (b.matches(zustand)) { b.tabIndex = -1; b.classList.add("fest"); } else b.hidden = true; });
    $$(".pl-lv-z", w).forEach(b => { if (b.classList.contains("leer")) return; b.hidden = false; b.classList.add("fest"); });
    const belegt = x => [...x.querySelectorAll("*")].some(y => !y.children.length && !y.closest("h3,[hidden]") && y.textContent.trim());
    $$(".pl-box", w).forEach(b => { if (belegt(b) || $("img,svg.da,.pl-ab", b)) return; b.hidden = true; $(`[data-n="${esc(b.id)}"]`, w)?.remove(); $(`[data-s="${esc(b.id)}"]`, w)?.remove(); });
    $$(".pl-zwei,.pl-spalte", w).forEach(z => { const n = [...z.children].filter(x => !x.hidden && !(x.matches(".pl-spalte") && ![...x.children].some(y => !y.hidden))).length; z.hidden = !n; z.classList.toggle("eine", n === 1); });
    const a = aktionen(el, p, t, bz, () => { }, o.oeffneBlatt);
    $("#plHalten", w).onclick = () => a.halten(); $("#plExport", w).onclick = e => exportMenue(e.currentTarget, p, a, true); $("#plMehr", w).onclick = () => mehrBlatt(p, a, true);
    $("#plThema", w).onclick = () => { if (p.thema) location.hash = "#/thema/" + p.thema; };
    sprungBinden(el); navBinden(el, p);
    w.addEventListener("click", e => {
      const k = e.target.closest("[data-karten]"), b = e.target.closest('a[href^="#/arbeitsblatt/"]');
      if (k) { e.preventDefault(); const x = (p.karten || []).find(y => y.id === k.dataset.karten); if (x) window.PlanKarten.oeffnen(x); }
      else if (e.target.closest("#pkAlle")) window.PlanKarten.drucken(p.karten);
      else if (b) { e.preventDefault(); o.oeffneBlatt(b.getAttribute("href").slice(15)); }
      else if (e.target.closest(".fest")) e.preventDefault();
    });
    window.PlanDida.blaetterZeichnen(el, o.blatt, o.oeffneBlatt);
  }
  function chip(m, mi) {
    const icon = m.typ === "blatt" ? IC.blatt : m.typ === "heft" ? IC.heft : m.typ === "karten" ? IC.karten : m.typ === "werkz" ? IC.werkz : m.typ === "kl" ? IC.stern : m.typ === "thema" ? IC.buch : "";
    const href = m.typ === "blatt" ? `#/arbeitsblatt/${m.ref}` : m.typ === "heft" ? `#/zeitschriften/${String(m.ref).split("|")[0]}` : m.typ === "werkz" ? `#/klasse/${m.ref}` : m.typ === "kl" ? `#/gestalten/klassenleben/${m.ref}` : m.typ === "thema" ? `#/thema/${m.ref}` : "";
    const inhalt = `${icon}<span>${esc(m.name)}</span>`;
    return `<span class="pl-chip" data-mi="${mi ?? ""}">${m.typ === "karten" ? `<a href="#" data-karten="${esc(m.ref)}">${inhalt}</a>` : href ? `<a href="${esc(href)}">${inhalt}</a>` : inhalt}${mi != null ? `<button class="pl-chip-weg" aria-label="Entfernen">${IC.weg}</button>` : ""}</span>`;
  }

  /* ---------- Auswahl-Popover (Thema, Material) ---------- */
  function pop(knopf, html, bind) {
    $(".pl-pop")?.remove();
    /* Handy: als Blatt von unten (wie die übrigen Auswahllisten im Portal) */
    if (window.Mobil?.handy?.()) {
      const p = document.createElement("div"); p.className = "pl-pop pl-pop-blatt"; p.innerHTML = html;
      Mobil.blatt("", p, { klasse: "pl-blatt" });
      p.remove = () => Mobil.blattZu();
      bind(p); return p;
    }
    const p = document.createElement("div"); p.className = "pl-pop"; p.innerHTML = html; document.body.append(p);
    const r = knopf.getBoundingClientRect(), w = p.offsetWidth;
    p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + "px";
    /* unter dem Knopf; passt es dort nicht, darüber – nie über den Knopf selbst */
    const h = p.offsetHeight, unten = innerHeight - r.bottom - 14, oben = r.top - 14;
    p.style.top = (h <= unten || unten >= oben ? Math.min(r.bottom + 6, innerHeight - h - 8) : Math.max(8, r.top - 6 - h)) + "px";
    const weg = () => { p.remove(); document.removeEventListener("pointerdown", zu, true); removeEventListener("keydown", esc, true); };
    const zu = e => { if (!p.contains(e.target) && !knopf.contains(e.target)) weg(); };
    /* Esc schließt nur das Fenster (nicht „zurück“ im Portal), egal wo der Fokus ist */
    const esc = e => { if (e.key === "Escape" && p.isConnected) { e.stopPropagation(); e.preventDefault(); weg(); knopf.isConnected && knopf.focus?.(); } };
    setTimeout(() => document.addEventListener("pointerdown", zu, true));
    addEventListener("keydown", esc, true);
    bind(p); return p;
  }
  /* Thema: Suche über alle Themen, Fächer als einklappbare Gruppen (zugeklappt, bei Suche offen) */
  function themaWaehlen(knopf, p, fertig, faecher = Object.keys(FACHNAME)) {
    const alle = C.Z.index;
    pop(knopf, `<div class="pl-pop-such">${IC.such}<input placeholder="Thema suchen …" id="plTSuch"></div><div class="pl-pop-liste" id="plTListe"></div>${p.thema ? `<button class="pl-pop-eintrag leise" data-t="">${IC.weg}Kein Thema</button>` : ""}`, pp => {
      const zeichne = q => {
        q = q.trim().toLowerCase();
        $("#plTListe", pp).innerHTML = faecher.map(f => {
          const l = alle.filter(t => t.fach === f && (!q || t.titel.toLowerCase().includes(q)));
          if (!l.length) return "";
          return `<details ${q ? "open" : ""}><summary style="--f:var(--${f})">${FACHNAME[f]}<small>${l.length}</small></summary>${l.map(t => `<button class="pl-pop-eintrag" data-t="${esc(t.fach)}/${esc(t.id)}">${esc(t.titel)}<small>${t.klassen?.length ? "Kl. " + t.klassen.join("/") : ""}</small></button>`).join("")}</details>`;
        }).join("") || `<div class="pl-hinweis">Nichts gefunden</div>`;
      };
      zeichne(""); const i = $("#plTSuch", pp); i.oninput = () => zeichne(i.value);
      pp.onclick = e => { const b = e.target.closest("[data-t]"); if (!b) return; p.thema = b.dataset.t; const t = themaVon(p); if (t && !p.klasse && t.klassen?.length === 1) p.klasse = String(t.klassen[0]); pp.remove(); fertig(); };
    });
  }
  /* Meine Arbeitsblätter: eigener Browser (Suche, Klasse, Sortierung, Ordner einklappbar, echte Vorschau);
     Klick legt ein Blatt in die Phase oder nimmt es wieder heraus – das Fenster bleibt offen */
  const abVorschau = new Map();
  let abAnsicht = (() => { try { return JSON.parse(localStorage.getItem("gsp.planung.abBrowser")) || {}; } catch { return {}; } })();
  async function blattBrowser(p, phase, fertig) {
    try { await window.Portal?.blattKern?.(); } catch { }
    const AB = window.AB, docs = ABSpeicher.liste().filter(d => d.bs?.length);
    const FN = { mathe: "Mathe", deutsch: "Deutsch", sache: "Sache" };
    const fachVon = d => { const n = new Set((d.bs || []).map(b => AB?.B?.[b.typ]?.kat).filter(k => FN[k])); return n.size === 1 ? FN[[...n][0]] : n.size > 1 ? "Gemischt" : ""; };
    const klasseVon = d => String(d.s?.klasse || (AB?.planGruppeDoc?.(d)?.kl || "").match(/^\d/)?.[0] || "");
    const datum = t => t ? new Date(t).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: new Date(t).getFullYear() === new Date().getFullYear() ? undefined : "numeric" }) : "";
    const drin = id => phase.medien.some(m => m.typ === "blatt" && m.ref === id);
    const offeneOrdner = new Set();
    const merke = () => { try { localStorage.setItem("gsp.planung.abBrowser", JSON.stringify(abAnsicht)); } catch { } };
    abAnsicht = { sort: "geaendert", klasse: "", ...abAnsicht, q: "" };
    $(".pl-abb-hg")?.remove();
    const hg = document.createElement("div"); hg.className = "pl-abb-hg";
    hg.innerHTML = `<div class="pl-abb" role="dialog" aria-label="Meine Arbeitsblätter">
      <div class="pl-abb-kopf"><b>Meine Arbeitsblätter</b>
        <label class="pl-abb-such">${IC.such}<input type="search" placeholder="Blätter suchen" spellcheck="false" autocomplete="off"></label>
        <div class="pl-abb-seg" data-k="klasse">${[["", "Alle"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]].map(([v, n]) => `<button data-v="${v}" class="${abAnsicht.klasse === v ? "an" : ""}">${n}</button>`).join("")}</div>
        <select class="pl-abb-sort"><option value="geaendert">Zuletzt bearbeitet</option><option value="erstellt">Neueste zuerst</option><option value="name">Name</option></select>
        <button class="pl-abb-x" data-tip="Schließen (Esc)">${IC.weg}</button></div>
      <div class="pl-abb-liste"></div>
      <div class="pl-abb-fuss"><span></span><button class="pl-knopf haupt" data-fertig>Fertig</button></div></div>`;
    document.body.append(hg);
    const box = $(".pl-abb", hg), liste = $(".pl-abb-liste", hg), such = $(".pl-abb-such input", hg);
    $(".pl-abb-sort", hg).value = abAnsicht.sort;
    const fuss = () => { const n = phase.medien.filter(m => m.typ === "blatt").length; $(".pl-abb-fuss span", hg).textContent = n ? `${n} ${n === 1 ? "Blatt" : "Blätter"} in „${phase.phase || "dieser Phase"}“` : "Blatt anklicken, um es der Phase hinzuzufügen"; };
    const karte = d => `<button class="pl-abb-k ${drin(d.id) ? "an" : ""}" data-id="${esc(d.id)}"><span class="pl-abb-bild" data-v="${esc(d.id)}"></span><span class="pl-abb-haken">${IC.haken}</span>
      <b>${esc(d.name || "Arbeitsblatt")}</b><small>${[klasseVon(d) ? "Kl. " + klasseVon(d) : "", fachVon(d), datum(d.geaendert)].filter(Boolean).map(esc).join(" · ")}</small></button>`;
    const zeichne = () => {
      const q = norm(abAnsicht.q).toLowerCase();
      let ds = docs.filter(d => (!abAnsicht.klasse || klasseVon(d) === abAnsicht.klasse) && (!q || [d.name, d.s?.titel, d.s?.ordner].join(" ").toLowerCase().includes(q)));
      const sort = { geaendert: (a, b) => (b.geaendert || 0) - (a.geaendert || 0), erstellt: (a, b) => (b.erstellt || 0) - (a.erstellt || 0), name: (a, b) => (a.name || "").localeCompare(b.name || "", "de") }[abAnsicht.sort];
      ds.sort(sort);
      if (!ds.length) { liste.innerHTML = `<div class="pl-abb-leer">Keine Blätter gefunden</div>`; return; }
      const gruppen = new Map(); for (const d of ds) { const o = (d.s?.ordner || "").trim(); if (!gruppen.has(o)) gruppen.set(o, []); gruppen.get(o).push(d); }
      const namen = [...gruppen.keys()].sort((a, b) => !a ? 1 : !b ? -1 : a.localeCompare(b, "de"));
      const nurEine = namen.length === 1;
      /* ohne Suche: die zuletzt bearbeiteten oben, darunter die Ordner (zugeklappt); mit Suche: alle Treffer offen */
      const zuletzt = !q && !nurEine && abAnsicht.sort === "geaendert" ? ds.slice(0, 6) : [];
      liste.innerHTML = (zuletzt.length ? `<section class="pl-abb-gr"><h4>Zuletzt bearbeitet</h4><div class="pl-abb-raster">${zuletzt.map(karte).join("")}</div></section>` : "")
        + namen.map(n => { const l = gruppen.get(n), auf = nurEine || q || offeneOrdner.has(n);
          return `<section class="pl-abb-gr ${auf ? "" : "zu"}" data-o="${esc(n)}">${nurEine && !n ? "" : `<h4><button data-ordner="${esc(n)}">${IC.zu}${esc(n || "Ohne Ordner")}<small>${l.length}</small></button></h4>`}${auf ? `<div class="pl-abb-raster">${l.map(karte).join("")}</div>` : ""}</section>`; }).join("");
      /* Vorschauen erst zeichnen, wenn sie sichtbar werden */
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        const d = ABSpeicher.holen(e.target.dataset.v); if (!d || !AB?.layout) return;
        const key = d.id + ":" + (d.geaendert || 0);
        if (!abVorschau.has(key)) { let svg = ""; try { const Lx = AB.layout(d, { loes: false }); svg = Lx.seiten.length ? AB.seiteSvg(Lx, Lx.seiten[0], d, { id: "pv" + key.replace(/\W/g, "") }) : ""; } catch (err) { console.error(err); } abVorschau.set(key, svg); }
        e.target.innerHTML = abVorschau.get(key);
      }), { root: liste, rootMargin: "300px" });
      $$("[data-v]", liste).forEach(el => io.observe(el));
    };
    const zu = () => { hg.remove(); removeEventListener("keydown", taste, true); fertig(); };
    const taste = e => { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); if (such.value && document.activeElement === such) { such.value = ""; abAnsicht.q = ""; zeichne(); } else zu(); } };
    addEventListener("keydown", taste, true);
    hg.onpointerdown = e => { if (e.target === hg) zu(); };
    such.oninput = () => { abAnsicht.q = such.value; zeichne(); };
    $(".pl-abb-sort", hg).onchange = e => { abAnsicht.sort = e.target.value; merke(); zeichne(); };
    box.onclick = e => {
      if (e.target.closest(".pl-abb-x, [data-fertig]")) { zu(); return; }
      const sg = e.target.closest(".pl-abb-seg button"); if (sg) { abAnsicht.klasse = sg.dataset.v; merke(); $$(".pl-abb-seg button", hg).forEach(x => x.classList.toggle("an", x === sg)); zeichne(); return; }
      const o = e.target.closest("[data-ordner]"); if (o) { const n = o.dataset.ordner; offeneOrdner.has(n) ? offeneOrdner.delete(n) : offeneOrdner.add(n); zeichne(); return; }
      const k = e.target.closest(".pl-abb-k"); if (!k) return;
      const d = ABSpeicher.holen(k.dataset.id); if (!d) return;
      if (drin(d.id)) phase.medien = phase.medien.filter(m => !(m.typ === "blatt" && m.ref === d.id));
      else phase.medien.push({ typ: "blatt", ref: d.id, name: d.name || "Arbeitsblatt" });
      $$(`.pl-abb-k[data-id="${esc(d.id)}"]`, liste).forEach(x => x.classList.toggle("an", drin(d.id))); fuss();
    };
    zeichne(); fuss();
    if (matchMedia("(pointer:fine)").matches) such.focus();
  }
  const norm = t => String(t || "").replace(/\s+/g, " ").trim();
  /* Versuche, Ideen, Spiele … des Themas zum Anklicken: Titel = Zwischenüberschriften, sonst die fett gesetzten Listenanfänge */
  const TEILE_THEMA = [["versuche", "Versuche"], ["ideen", "Unterrichtsideen"], ["spiele", "Spiele und Methoden"], ["rezepte", "Rezepte"]];
  function themaMaterial(td) {
    return TEILE_THEMA.map(([key, name]) => {
      const titel = td.abschnitte.filter(a => a.key === key && (!a.land || C.Z.land === "alle" || a.land === C.Z.land)).flatMap(a => {
        const d = document.createElement("template"); d.innerHTML = a.html; $$(".h-q, .quelle, .seite-link, button", d.content).forEach(x => x.remove());
        const h = $$("h4", d.content), l = h.length ? h : $$("li", d.content).map(li => li.firstElementChild?.tagName === "STRONG" && !norm(li.textContent).indexOf(norm(li.firstElementChild.textContent)) ? li.firstElementChild : null).filter(Boolean);
        return l.map(x => norm(x.textContent).replace(/[.:]$/, "")).filter(Boolean);
      });
      return { key, name, titel: [...new Set(titel)] };
    }).filter(x => x.titel.length);
  }
  function mediumWaehlen(knopf, p, phase, fertig) {
    const blaetter = window.ABSpeicher ? ABSpeicher.liste().filter(d => d.bs?.length) : [];
    const t = themaVon(p), hefte = t ? (C.Z.zsThema[t.id] || []) : [];
    pop(knopf, `<div class="pl-pop-titel">Material</div>
      <div class="pl-pop-neu"><input id="plMFrei" placeholder="Eigenes Material, z. B. Wendeplättchen"><button class="pl-knopf haupt" data-frei>${IC.plus}</button></div>
      ${blaetter.length ? `<button class="pl-pop-eintrag pl-ab-auf" data-abb>${IC.blatt}<b>Meine Arbeitsblätter</b><small>${blaetter.length}</small>${IC.links}</button>` : ""}
      <details class="pl-karten-w" ${p.karten?.length ? "open" : ""}><summary>Karten und Texte${p.karten?.length ? `<small>${p.karten.length}</small>` : ""}</summary>${(p.karten || []).filter(k => !phase.medien.some(m => m.typ === "karten" && m.ref === k.id)).map(k => `<button class="pl-pop-eintrag" data-m="karten|${esc(k.id)}|${esc(k.name || "Karten")}">${IC.karten}${esc(k.name || "Karten")}</button>`).join("")}<button class="pl-pop-eintrag leise" data-kneu="karten">${IC.plus}Neue Karten</button><button class="pl-pop-eintrag leise" data-kneu="text">${IC.plus}Neuer Text</button></details>
      ${t ? `<div data-austhema></div>` : ""}
      ${hefte.length ? `<details><summary>Zeitschriften zum Thema<small>${hefte.length}</small></summary>${hefte.map(a => `<button class="pl-pop-eintrag" data-m="heft|${esc(a.heft.id)}|${esc(a.titel)}">${IC.heft}${esc(a.titel)}</button>`).join("")}</details>` : ""}
      <details><summary>Klassenwerkzeuge<small>${WERKZEUGE.length}</small></summary>${WERKZEUGE.map(([k, n]) => `<button class="pl-pop-eintrag" data-m="werkz|${k}|${n}">${IC.werkz}${n}</button>`).join("")}</details>
      ${(C.Z.kl?.kategorien || []).map(k => { const es = C.Z.kl.eintraege.filter(e => e.kategorie === k.id && e.art !== "wissen"); return es.length ? `<details class="pl-kl"><summary>${esc(k.name)}<small>${es.length}</small></summary>${es.map(e => `<button class="pl-pop-eintrag" data-kl="${esc((e.titel + " " + e.unter).toLowerCase())}" data-m="kl|${esc(k.id)}/${esc(e.id)}|${esc(e.titel)}">${IC.stern}${esc(e.titel)}<small>${esc(e.dauer)} Min.</small></button>`).join("")}</details>` : ""; }).join("")}`, pp => {
      if (t) C.thema(t.fach, t.id).then(td => {
        const box = $("[data-austhema]", pp); if (!box) return;
        box.outerHTML = themaMaterial(td).map(g => `<details class="pl-kl"><summary>${g.name} zum Thema<small>${g.titel.length}</small></summary>${g.titel.map(n => `<button class="pl-pop-eintrag" data-kl="${esc(n.toLowerCase())}" data-m="thema|${esc(t.fach)}/${esc(t.id)}?abschnitt=${g.key}|${esc(n)}">${IC.buch}${esc(n)}</button>`).join("")}</details>`).join("");
        $("#plMFrei", pp)?.dispatchEvent(new Event("input", { bubbles: true }));
      }).catch(() => { });
      const frei = () => { const v = $("#plMFrei", pp).value.trim(); if (v) { phase.medien.push({ typ: "frei", ref: "", name: v }); pp.remove(); fertig(); } };
      if (matchMedia("(pointer:fine)").matches) $("#plMFrei", pp).focus(); $("#plMFrei", pp).onkeydown = e => { if (e.key === "Enter") frei(); };
      /* Tippen filtert zugleich die Ideen aus dem Klassenleben (Spiele, Rituale, Bewegungspausen …) */
      $("#plMFrei", pp).oninput = e => {
        const q = e.target.value.trim().toLowerCase();
        $$(".pl-kl", pp).forEach(d => { let n = 0; $$("[data-kl]", d).forEach(b => { const ja = !q || b.dataset.kl.includes(q); b.hidden = !ja; n += ja; }); d.hidden = !n; d.open = !!q && n > 0; });
      };
      pp.onclick = e => {
        if (e.target.closest("[data-frei]")) { frei(); return; }
        if (e.target.closest("[data-abb]")) { pp.remove(); blattBrowser(p, phase, fertig); return; }
        const kn = e.target.closest("[data-kneu]"); if (kn) { const k = window.PlanKarten.anlegen(p, kn.dataset.kneu); phase.medien.push({ typ: "karten", ref: k.id, name: kn.dataset.kneu === "text" ? "Text" : "Karten" }); pp.remove(); window.PlanKarten.bearbeiten(p, k.id, () => { p.geaendert = Date.now(); speichern(); }, fertig); return; }
        const b = e.target.closest("[data-m]"); if (!b) return;
        const [typ, ref, ...n] = b.dataset.m.split("|"); phase.medien.push({ typ, ref, name: n.join("|") }); pp.remove(); fertig();
      };
    });
  }

  /* ---------- Seitenleiste mit Ausfüllstand ---------- */
  function navEintraege(p, t, bz, sachHtml) {
    /* Haken setzt nur der Mensch (Klick auf den Kreis) – nie automatisch aus dem Ausfüllstand */
    const ok = id => (p.navok || {})[id] ? "ok" : "";
    const phasen = p.phasen || [];
    return [
      { id: "plZielBox", name: "Lernziele", st: ok("plZielBox") },
      { id: "plLpBox", name: "Lehrplanbezug", st: ok("plLpBox") },
      { id: "plMatBox", name: "Material", st: ok("plMatBox") },
      { id: "svVerlauf", name: "Verlauf", st: ok("svVerlauf"), unter: phasen.map(x => x.phase || "Phase") },
      { id: "plVorherBox", name: "Vorher erledigen", st: ok("plVorherBox") },
      { id: "plKartenBox", name: "Karten und Texte", st: ok("plKartenBox") },
      ...(alleMedien(p).some(m => m.typ === "blatt") ? [{ id: "plBlattBox", name: "Arbeitsblätter", st: ok("plBlattBox") }] : []),
      { id: "plSachBox", name: "Sachanalyse", st: ok("plSachBox") },
      { id: "plLvBox", name: "Lernvoraussetzungen", st: ok("plLvBox") },
      { id: "plDidaBox", name: "Didaktische Überlegungen", st: ok("plDidaBox") },
      { id: "plNotizBox", name: "Notizen", st: ok("plNotizBox") },
      { id: "reflexion", name: "Reflexion", st: ok("reflexion") },
    ];
  }
  function navBinden(el, p) {
    const nav = $("#plNav", el); if (!nav) return;
    const rumpf = $(".pl-rumpf", el);
    const zu = an => { rumpf.classList.toggle("nav-zu", an); try { localStorage.setItem("gsp.planung.navzu", an ? "1" : "0"); } catch { } };
    el.querySelector("[data-navauf]").onclick = () => zu(false);
    const springe = id => {
      if (id === "reflexion") { if (ansicht !== "reflexion") { ansicht = "reflexion"; editor(el, p); } return; }
      if (ansicht === "reflexion") { ansicht = "planung"; editor(el, p).then(() => springe(id)); return; }
      const z = $("#" + id, el); if (!z) return;
      const oben = ($("#kopf")?.offsetHeight || 100) + 14;
      scrollTo({ top: z.getBoundingClientRect().top + scrollY - oben, behavior: "smooth" });
      z.classList.add("blink"); setTimeout(() => z.classList.remove("blink"), 900);
    };
    nav.onclick = e => { if (e.target.closest("[data-navzu]")) return zu(true);
      const hk = e.target.closest("i.pl-st"); if (hk) { e.preventDefault(); const id = hk.closest("[data-n]").dataset.n, h = p.navok ||= {}; if (h[id]) delete h[id]; else h[id] = true; p.geaendert = Date.now(); speichern(); const an = !!h[id]; hk.classList.toggle("ok", an); hk.innerHTML = an ? IC.haken : ""; hk.dataset.tip = an ? "Haken entfernen" : "Als erledigt abhaken";
        const n = $$("i.pl-st.ok", nav).length, tot = $$("i.pl-st", nav).length, f = $(".pl-nav-fort", nav); if (f) { f.firstChild.nodeValue = `Unterrichtsentwurf: ${n} von ${tot}`; const b = $("i > i", f); if (b) b.style.width = Math.round(n / tot * 100) + "%"; } return; }
      const a = e.target.closest("[data-n]"); if (!a) return; e.preventDefault(); springe(a.dataset.n); };
    const teile = $$("[data-n]", nav).filter(a => a.dataset.n !== "reflexion").map(a => [a, $("#" + a.dataset.n, el)]).filter(x => x[1]);
    let rf = 0;
    const pruefen = () => {
      rf = 0; if (!nav.isConnected) { removeEventListener("scroll", beiScroll); removeEventListener("keydown", taste, true); return; }
      if (ansicht === "reflexion" || !teile.length) return;
      const grenze = Math.max(($("#kopf")?.offsetHeight || 100) + 60, innerHeight * .4); let akt = teile[0];
      /* Kästen nebeneinander (gleiche Höhe): der erste der Reihe gilt */
      const oben = x => x[1].getBoundingClientRect().top;
      for (const x of teile) if (oben(x) < grenze && oben(x) > oben(akt) + 8) akt = x;
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) akt = teile[teile.length - 1];
      $$("[data-n]", nav).forEach(a => a.classList.toggle("an", a === akt[0]));
      $$(".pl-nav-unter", nav).forEach(u => u.classList.toggle("zeigen", u.dataset.u === akt[0].dataset.n));
    };
    const beiScroll = () => { if (!rf) rf = requestAnimationFrame(pruefen); };
    /* ↑/↓ springen zwischen den Einträgen, „<“ klappt die Seitenleiste ein und aus */
    const taste = e => {
      if (!nav.isConnected) return removeEventListener("keydown", taste, true);
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, [contenteditable]") || document.querySelector(".pl-pop, .zw, .ph")) return;
      if (e.key === "<") { e.preventDefault(); e.stopPropagation(); zu(!rumpf.classList.contains("nav-zu")); return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      if (getComputedStyle(nav).display === "none") return;
      const as = $$("[data-n]", nav), i = as.findIndex(a => a.classList.contains("an")), j = Math.max(0, Math.min(as.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)));
      e.preventDefault(); e.stopPropagation(); springe(as[j].dataset.n);
    };
    addEventListener("scroll", beiScroll, { passive: true }); addEventListener("keydown", taste, true); pruefen();
  }

  /* ---------- Aktionen der Stunde (Exportieren-Menü, Handy-Blatt) ---------- */
  const ei0 = p => p.einheit && einheitVon(p) ? "/" + p.einheit : window.PlanKlassen?.aktiv() ? "" : "/alle"; // wohin nach dem Löschen
  function aktionen(el, p, t, bz, neu, blattZeigen) {
    const KL = window.PlanKlassen;
    return {
      ueber: async () => { await litLaden(); let td = null; try { td = t && await C.thema(t.fach, t.id); } catch { } await window.ZielWerkstatt.laden(); await window.LernVoraussetzungen.laden(); uebersichtDrucken(p, t, bz, sachGewaehlt(p, sachinfoVon(td, C.Z.land))); },
      druck: () => drucken(p, t),
      word: () => word(p, t),
      entwurf: async () => { await litLaden(); if (!window.APA) await new Promise((ok, f) => { const sc = document.createElement("script"); sc.src = "js/apa.js"; sc.onload = ok; sc.onerror = f; document.head.append(sc); }); window.PlanungEntwurf.dialog($("#plExport", el) || $("#plMehr", el), p); },
      teilen: () => teilen(p),
      halten: async () => { if (!window.PlanungHalten) await new Promise((ok, f) => { const sc = document.createElement("script"); sc.src = "js/planung-halten.js"; sc.onload = ok; sc.onerror = f; document.head.append(sc); }); window.PlanungHalten.start(p, t, blattZeigen); },
      vorlage: () => { const q = KL.kopieIn(null, null, p); location.hash = "#/gestalten/planung/" + q.id; KL.hinweis("Kopie angelegt – Termin und Reflexion sind leer"); },
      verschieben: modus => { const r = KL.verschieben(p, modus); if (!r.ok) return KL.hinweis(r.grund); neu(); KL.hinweis(r.n === 1 ? "1 Stunde verschoben" : `${r.n} Stunden verschoben`, () => { r.zurueck(); neu(); }); },
      loeschen: () => { const ziel = ei0(p); loeschen(p, () => { location.hash = "#/gestalten/planung" + ziel; }, () => { location.hash = "#/gestalten/planung/" + p.id; }); },
      kannVerschieben: () => !!(p.datum && (p.kl || p.std)),
      gkal: () => { if (!p.datum) return KL.hinweis("Erst einen Termin wählen"); open(KL.googleLink(p), "_blank", "noopener"); },
    };
  }
  const MENUE = [["ueber", "ueber", "Übersicht", "PDF"], ["druck", "tabelle", "Verlaufsplan", "PDF"], ["word", "word", "Verlaufsplan", "Word"], ["entwurf", "entwurf", "Unterrichtsentwurf", "Word"]];
  function exportMenue(knopf, p, a, nur) {
    pop(knopf, `${MENUE.map(([k, i, n, f]) => `<button class="pl-pop-eintrag pl-exp-e" data-a="${k}">${IC[i]}<span>${n}</span><small>${f}</small></button>`).join("")}${nur ? "" : `
      <div class="pw-trenn"></div>
      <button class="pl-pop-eintrag pl-exp-e" data-a="teilen">${IC.teilen}<span>Teilen</span></button>
      ${p.datum ? `<button class="pl-pop-eintrag pl-exp-e" data-a="gkal">${IC.kal}<span>In Google Kalender eintragen</span></button>` : ""}
      <button class="pl-pop-eintrag pl-exp-e" data-a="vorlage">${IC.kopie}<span>Als Vorlage kopieren</span></button>
      ${a.kannVerschieben() ? `<div class="pw-trenn"></div><button class="pl-pop-eintrag pl-exp-e" data-v="alle">${IC.runter}<span>Fällt aus<small class="pl-exp-u">diese und folgende Stunden verschieben</small></span></button>
      <button class="pl-pop-eintrag pl-exp-e" data-v="eine">${IC.kal}<span>Auf die nächste freie Stunde</span></button>` : ""}
      <div class="pw-trenn"></div><button class="pl-pop-eintrag pl-exp-e" data-a="loeschen">${IC.muell}<span>Stunde löschen</span></button>`}`, pp => {
      pp.classList.add("pl-exp-pop");
      pp.onclick = e => { const b = e.target.closest("[data-a]"), v = e.target.closest("[data-v]"); if (!b && !v) return; pp.remove(); if (v) a.verschieben(v.dataset.v); else a[b.dataset.a](); };
    });
  }
  /* Handy: „⋯“ als Blatt von unten */
  function mehrBlatt(p, a, nur) {
    const z = (id, ic, n, k) => `<button class="m-zeile pl-m-zeile" data-z="${id}">${ic}<span>${n}${k ? `<small>${k}</small>` : ""}</span></button>`;
    const b = Mobil.blatt("Stunde", `<div class="m-liste">
      ${z("halten", IC.play, "An der Tafel halten", "Phasen mit Timer zeigen")}<div class="m-trenn"></div>
      ${z("ueber", IC.ueber, "Übersicht als PDF", "Ziele, Analyse, Verlauf auf A4")}${z("druck", IC.tabelle, "Verlaufsplan als PDF", "Artikulationstabelle, A4 quer")}
      ${z("word", IC.word, "Verlaufsplan als Word", "zum Weiterbearbeiten")}${z("entwurf", IC.entwurf, "Entwurf als Word", "Unterrichtsentwurf mit Gliederung")}${nur ? "" : `
      <div class="m-trenn"></div>${z("teilen", IC.teilen, "Teilen", "nur die Stundenplanung, mit oder ohne Stunden")}${p.datum ? z("gkal", IC.kal, "In Google Kalender eintragen", "öffnet Google Kalender mit dieser Stunde") : ""}${z("vorlage", IC.kopie, "Als Vorlage kopieren", "ohne Termin und Reflexion")}
      ${a.kannVerschieben() ? `<div class="m-trenn"></div>${z("v:alle", IC.runter, "Fällt aus", "diese und folgende Stunden verschieben")}${z("v:eine", IC.kal, "Auf die nächste freie Stunde")}` : ""}<div class="m-trenn"></div>${z("loeschen", IC.muell, "Stunde löschen")}`}</div>`, { klasse: "pl-blatt" });
    b.onclick = e => { const k = e.target.closest("[data-z]"); if (!k) return; Mobil.blattZu(true); const id = k.dataset.z; if (id.startsWith("v:")) a.verschieben(id.slice(2)); else a[id](); };
  }

  /* ---------- Kopf: Klasse, Termin, Dauer ---------- */
  function klasseWaehlen(knopf, p, fertig) {
    const KL = window.PlanKlassen, l = KL?.liste() || [];
    pop(knopf, `${l.length ? `<div class="pl-pop-titel">Klasse</div>${l.map(k => `<button class="pl-pop-eintrag pw-kl ${p.kl === k.id ? "an" : ""}" data-k="${esc(k.id)}">${esc(k.name)}<small>${k.stufe ? "Kl. " + k.stufe : ""}</small></button>`).join("")}<div class="pw-trenn"></div>` : ""}
      <div class="pl-pop-titel">${l.length ? "Nur Klassenstufe" : "Klassenstufe"}</div><div class="pl-seg pl-pop-seg">${[1, 2, 3, 4].map(k => `<button data-s="${k}" class="${!p.kl && p.klasse === String(k) ? "an" : ""}">${k}</button>`).join("")}</div>`, pp => {
      pp.onclick = e => {
        const k = e.target.closest("[data-k]"), st = e.target.closest("[data-s]");
        if (k) { const x = KL.fuer(k.dataset.k); p.kl = x.id; p.klasse = x.stufe || p.klasse; }
        else if (st) { p.kl = ""; p.klasse = p.klasse === st.dataset.s && !p.kl ? "" : st.dataset.s; }
        else return;
        pp.remove(); fertig();
      };
    });
  }
  function terminWaehlen(knopf, p, fertig) {
    const KL = window.PlanKlassen, kl = p.kl ? KL.fuer(p.kl) : null;
    const optionen = d => kl && d ? KL.tagesStunden(kl, d).filter(x => x.fach).map(x => `<option value="${x.nr}" ${KL.nrVon(p, kl) === x.nr && p.datum === d ? "selected" : ""}>${x.nr}. Std. · ${esc(KL.fachName(x.fach))}</option>`).join("") : "";
    pop(knopf, `<div class="pl-pop-titel">Termin</div>
      <label class="pl-t-z"><span>Datum</span><input type="date" id="plTD" value="${esc(p.datum)}"></label>
      ${kl ? `<label class="pl-t-z"><span>Stunde</span><select id="plTS"><option value="">frei wählen</option>${optionen(p.datum)}</select></label>` : ""}
      <label class="pl-t-z"><span>Beginn</span><input type="time" id="plTB" value="${esc(p.beginn)}"></label>
      ${kl ? "" : `<div class="pl-hinweis">Mit einer Klasse samt Stundenplan wählst du hier die Stunde.</div>`}
      <button class="pl-knopf haupt pl-t-ok" data-ok>Übernehmen</button>`, pp => {
      const d = $("#plTD", pp), s = $("#plTS", pp), b = $("#plTB", pp);
      d.onchange = () => { if (s) { s.innerHTML = `<option value="">frei wählen</option>` + optionen(d.value); } };
      if (s) s.onchange = () => { const x = KL.tagesStunden(kl, d.value).find(y => y.nr === +s.value); if (x?.von) b.value = x.von; };
      pp.onclick = e => { if (!e.target.closest("[data-ok]")) return; p.datum = d.value; p.std = s?.value ? +s.value : null; p.beginn = b.value || p.beginn; pp.remove(); fertig(); };
      pp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); pp.querySelector("[data-ok]").click(); } };
    });
  }
  function dauerWaehlen(knopf, p, fertig0) {
    const alt = p.dauer, fertig = () => { fertig0(); window.PlanungVerlauf?.dauerGeaendert?.(p, alt, fertig0); };
    pop(knopf, `<div class="pl-pop-titel">Dauer</div><div class="pl-seg pl-pop-seg">${[45, 90].map(d => `<button data-d="${d}" class="${p.dauer === d ? "an" : ""}">${d} Min.</button>`).join("")}<input type="number" min="5" max="300" step="5" value="${p.dauer}" id="plDF" aria-label="Dauer in Minuten"></div>`, pp => {
      pp.onclick = e => { const b = e.target.closest("[data-d]"); if (!b) return; p.dauer = +b.dataset.d; pp.remove(); fertig(); };
      $("#plDF", pp).onchange = e => { p.dauer = Math.max(5, +e.target.value || 45); pp.remove(); fertig(); };
    });
  }
  function sprungBinden(el) {
    const nav = $("#plSprung", el); if (!nav) return;
    nav.onclick = e => { const a = e.target.closest("[data-s]"); if (!a) return; e.preventDefault(); const z = $("#" + a.dataset.s, el); if (!z) return;
      const oben = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--kopf-h")) || 96) + nav.offsetHeight + 8;
      scrollTo({ top: z.getBoundingClientRect().top + scrollY - oben, behavior: "smooth" }); };
    const teile = $$("[data-s]", nav).map(a => [a, $("#" + a.dataset.s, el)]).filter(x => x[1]);
    let rf = 0;
    const pruefen = () => { rf = 0; if (!nav.isConnected) { removeEventListener("scroll", beiScroll); return; }
      const grenze = nav.getBoundingClientRect().bottom + 40; let akt = teile[0];
      for (const x of teile) if (x[1].getBoundingClientRect().top < grenze) akt = x;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) akt = teile[teile.length - 1];
      teile.forEach(([a]) => a.classList.toggle("an", a === akt[0])); };
    const beiScroll = () => { if (!rf) rf = requestAnimationFrame(pruefen); };
    addEventListener("scroll", beiScroll, { passive: true }); pruefen();
  }

  /* ---------- Teilen: nur die Stundenplanung (…/grundschule/?planung), leer, mit dieser Stunde oder mit allen Planungen.
     Empfangene Stunden und Einheiten kommen als neue Einträge dazu und überschreiben nie etwas. ---------- */
  const b64u = buf => { let s = ""; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const vonB64u = s => { const b = atob(s.replace(/-/g, "+").replace(/_/g, "/")); const a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
  async function packen(o) { const st = new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream("deflate-raw")); return b64u(await new Response(st).arrayBuffer()); }
  async function entpacken(t) { const st = new Blob([vonB64u(t)]).stream().pipeThrough(new DecompressionStream("deflate-raw")); return JSON.parse(await new Response(st).text()); }
  const sauber = p => { const q = structuredClone(p); delete q.quelle; return q; };
  /* Arbeitsblätter der geteilten Stunden: unveränderte Beispielblätter nur als Kennung, eigene ganz (ohne sie, wenn der Link zu groß würde) */
  const LINK_MAX = 100000;
  async function blaetterFuer(stunden) {
    const refs = [...new Set(stunden.flatMap(alleMedien).filter(m => m.typ === "blatt" && m.ref).map(m => m.ref))], bl = {}, eigene = [];
    if (refs.length) await window.ABSpeicher.init();
    for (const r of refs) {
      const d = ABSpeicher.holen(r); if (!d) continue;
      if (await window.Beispielstunden.unveraendert(d)) bl[r] = { bsp: d.bsp };
      else { const { id, quelle, ...rest } = d; bl[r] = { d: rest }; eigene.push(r); }
    }
    return { bl, eigene };
  }
  async function paket(stunden, einheiten) {
    const s = stunden.map(sauber), e = einheiten.map(sauber), { bl, eigene } = await blaetterFuer(s), n = Object.keys(bl).length;
    let daten = await packen(n ? { s, e, bl } : { s, e }), ohne = 0;
    if (daten.length > LINK_MAX && eigene.length) { eigene.forEach(r => { bl[r] = { fehlt: 1 }; }); ohne = eigene.length; daten = await packen({ s, e, bl }); }
    return { daten, mit: n - ohne, ohne };
  }
  const blattHinweis = x => x.ohne ? (x.ohne === 1 ? "1 Arbeitsblatt ist zu groß und fehlt im Link" : `${x.ohne} Arbeitsblätter sind zu groß und fehlen im Link`)
    : x.mit ? (x.mit === 1 ? "mit 1 Arbeitsblatt" : `mit ${x.mit} Arbeitsblättern`) : "";
  async function teilen(p) {
    const basis = (window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname) + "?planung";
    const nS = P.length, nE = E.length;
    const zahl = [nS && nS + (nS === 1 ? " Stunde" : " Stunden"), nE && nE + (nE === 1 ? " Einheit" : " Einheiten")].filter(Boolean).join(", ");
    const pakete = {};
    if (p) pakete.stunde = await paket([{ ...p, einheit: "" }], []);
    if (nS + nE > (p ? 1 : 0)) pakete.alle = await paket(P, E);
    const klein = (text, x) => [text, blattHinweis(x)].filter(Boolean).join(" · ");
    const wahl = [{ id: "leer", titel: "Nur die Stundenplanung", klein: "leer, ohne deine Planungen", icon: IC.tabelle },
      ...(pakete.stunde ? [{ id: "stunde", titel: "Mit dieser Stunde", klein: klein(p.titel || themaVon(p)?.titel || "die aktuelle Stunde", pakete.stunde), icon: IC.ueber }] : []),
      ...(pakete.alle ? [{ id: "alle", titel: "Mit allen Planungen", klein: klein(zahl, pakete.alle), icon: IC.einheit }] : [])];
    const link = async id => basis + "#/gestalten/planung" + (id === "leer" ? "" : "/teilen/" + pakete[id].daten);
    const opt = { titel: "Stundenplanung teilen", titelSenden: p?.titel || "Stundenplanung", akzent: "var(--akzent, #2d6cdf)", start: p ? "stunde" : wahl.length > 1 ? "alle" : "leer", wahl, link };
    if (window.LernplattformTeilen?.werkzeug) { window.LernplattformTeilen.werkzeug(opt); return; }
    link(opt.start).then(async u => { try { await navigator.clipboard.writeText(u); } catch { prompt("Link zum Teilen:", u); } });
  }
  /* Mitgeschickte Blätter anlegen und die Verweise der Stunden darauf umstellen; fehlende bleiben als Name stehen */
  async function blaetterEmpfangen(bl, stunden, marke) {
    await window.ABSpeicher.init(); const vorher = ABSpeicher.aktuell()?.id, neu = new Map();
    for (const [alt, x] of Object.entries(bl)) {
      try {
        if (x.bsp) {
          const [id, blatt] = x.bsp.split("|"), b = await window.Beispielstunden.holen(id), v = b.blaetter.find(y => y.id === blatt);
          neu.set(alt, (await window.Beispielstunden.blaetterAnlegen({ ...b, blaetter: [v] }, b.titel)).get(blatt).id);
        } else if (x.d) neu.set(alt, (await ABSpeicher.neu({ ...LPPruefen.blatt(x.d), id: uid(), quelle: marke })).id);
      } catch (e) { console.error(e); }
    }
    if (vorher) ABSpeicher.setze(vorher);
    let fehlt = 0;
    for (const s of stunden) for (const ph of [...(s.phasen || []), ...(s.reserve ? [s.reserve] : [])]) ph.medien = (ph.medien || []).map(m => {
      if (m.typ !== "blatt" || !m.ref) return m;
      if (neu.has(m.ref)) return { ...m, ref: neu.get(m.ref) };
      fehlt++; return { typ: "frei", ref: "", name: m.name + " (Blatt fehlt)" };
    });
    return fehlt;
  }
  async function empfangen(daten) {
    const marke = daten.slice(0, 48) + daten.length;
    const schon = P.find(x => x.quelle === marke) || E.find(x => x.quelle === marke);
    if (schon) return schon.id;
    let d; try { d = await entpacken(daten); if (!d || typeof d !== "object") throw 0; } catch { window.PlanKlassen?.hinweis("Der Link ist leider beschädigt"); return null; }
    const liste = l => (Array.isArray(l) ? l : []).filter(x => x && typeof x === "object");
    d = { s: liste(LPPruefen.wert(LS, d.s)), e: liste(LPPruefen.wert(LSE, d.e)), bl: d.bl && typeof d.bl === "object" ? d.bl : null };
    if (!d.s.length && !d.e.length) return null;
    /* Fremdes kommt nur nach Rückfrage dazu */
    const zahl = (n, ein, viele) => `${n} ${n === 1 ? ein : viele}`, nB = Object.keys(d.bl || {}).length, was = [d.e.length ? zahl(d.e.length, "Einheit", "Einheiten") : "", d.s.length ? zahl(d.s.length, "Stunde", "Stunden") : "", nB ? zahl(nB, "Arbeitsblatt", "Arbeitsblätter") : ""].filter(Boolean);
    const name = String(d.e[0]?.titel || (d.s.length === 1 && d.s[0].titel) || "").slice(0, 80);
    if (!await ABFrage.frage({ titel: "Geteilte Planung übernehmen?", text: `${name ? `„${name}“: ` : ""}${was.join(", ").replace(/, ([^,]*)$/, " und $1")}. Deine eigenen Planungen bleiben unverändert.`, ja: "Übernehmen" })) return null;
    const neuId = new Map();
    for (const x of [...(d.s || []), ...(d.e || [])]) neuId.set(x.id, uid());
    const es = (d.e || []).map(e => ({ ...e, id: neuId.get(e.id), quelle: marke, stunden: (e.stunden || []).map(id => neuId.get(id)).filter(Boolean), geaendert: Date.now() }));
    const ps = (d.s || []).map(x => { const q = { ...x, id: neuId.get(x.id), quelle: marke, einheit: x.einheit ? neuId.get(x.einheit) || "" : "", geaendert: Date.now() }; window.PlanungVerlauf.migrieren(q); return q; });
    /* die Klasse des Absenders gibt es hier nicht: Stufe und Termin bleiben */
    ps.concat(es).forEach(x => { if (x.kl && !window.PlanKlassen?.fuer(x.kl)) x.kl = ""; });
    const fehlt = d.bl ? await blaetterEmpfangen(d.bl, ps, marke) : 0;
    P.push(...ps); E.push(...es); allesSichern();
    if (fehlt) window.PlanKlassen?.hinweis("Nicht alle Arbeitsblätter wurden mitgeschickt");
    return ps.length + es.length === 1 ? (ps[0] || es[0]).id : "";
  }

  /* ---------- Export ---------- */
  const kopfzeile = (p, t) => [t ? (FACHNAME[t.fach] || t.fach) + ": " + t.titel : "", (window.PlanKlassen?.text(p) || (p.klasse ? "Klasse " + p.klasse : "")), datumDe(p.datum), `${p.beginn}–${uhr(p.beginn, p.dauer)} (${p.dauer} Min.)`].filter(Boolean).join(" · ");
  const tzText = (p, x) => { const m = zielMeta(p); const n = (x.tz || []).map(id => m.findIndex(y => y.id === id) + 1).filter(n => n > 0 && p.ziele[n - 1]).sort((a, b) => a - b); return n.length ? "TZ " + n.join(", ") : ""; };
  const dateiname = s => String(s || "").replace(/[^\p{L}\d ._-]/gu, "").trim();
  /* Zeilen mit „– “ am Anfang werden eine Liste, eine kurze Zeile direkt davor deren Überschrift */
  const STRICH = /^\s*[–•]\s+/;
  const absaetze = s => esc(s).split(/\n{2,}/).map(a => {
    const aus = []; let text = [], liste = null; const z = a.split("\n"), zu = () => { if (text.length) aus.push(`<p>${text.join("<br>")}</p>`); text = []; };
    z.forEach((x, i) => {
      if (STRICH.test(x)) { zu(); if (!liste) aus.push(liste = []); liste.push(`<li>${x.replace(STRICH, "")}</li>`); return; }
      liste = null; if (!STRICH.test(z[i + 1] || "") || x.length > 90) { text.push(x); return; }
      zu(); aus.push(`<p class="pl-zw-h">${x}</p>`);
    });
    zu(); return aus.map(x => Array.isArray(x) ? `<ul>${x.join("")}</ul>` : x).join("");
  }).join("");
  async function docxLaden() { if (!window.docx) await new Promise((ok, fehl) => { const s = document.createElement("script"); s.src = "../gemeinsam/lib/docx.iife.js"; s.onload = ok; s.onerror = fehl; document.head.append(s); }); return window.docx; }
  function herunterladen(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }
  /* Verlaufsplan als Word: nur Kopf und Tabelle, A4 quer, alles als echter Text und echte Tabelle bearbeitbar */
  async function word(p, t) {
    const D = await docxLaden();
    const T = (s, o = {}) => new D.TextRun({ text: window.LernVoraussetzungen?.anonym ? window.LernVoraussetzungen.anonym(s) : s, font: "Times New Roman", size: o.size || 22, bold: o.bold, color: o.color });
    const zelle = (s, o = {}) => new D.TableCell({ children: String(s || "").split("\n").map(z => new D.Paragraph({ children: [T(z, { bold: o.kopf, size: 21 })] })),
      shading: o.kopf ? { fill: "EDEDED", type: D.ShadingType.CLEAR, color: "auto" } : undefined, width: { size: o.w, type: D.WidthType.DXA }, margins: { top: 60, bottom: 60, left: 90, right: 90 } });
    const A = window.PlanungVerlauf.artikulation(p), breiten = twips(A.gewichte, 14850); // A4 quer, 2 cm Ränder
    const zeilen = [new D.TableRow({ tableHeader: true, children: A.kopf.map((s, i) => zelle(s, { kopf: true, w: breiten[i] })) }),
      ...A.zeilen.map(r => new D.TableRow({ cantSplit: true, children: r.map((s, i) => zelle(s, { w: breiten[i] })) }))];
    const doc = new D.Document({ styles: { default: { document: { run: { font: "Times New Roman", size: 22 } } } }, sections: [{ properties: { page: { size: { orientation: D.PageOrientation.LANDSCAPE, width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children: [
      new D.Paragraph({ children: [T("Verlaufsplan: " + (p.titel || t?.titel || "Unterrichtsstunde"), { bold: true, size: 28 })], spacing: { after: 60 } }),
      new D.Paragraph({ children: [T(kopfzeile(p, t))], spacing: { after: 200 } }),
      new D.Table({ rows: zeilen, columnWidths: breiten, width: { size: 14850, type: D.WidthType.DXA }, layout: D.TableLayoutType.FIXED }),
      ...(A.legende ? [new D.Paragraph({ children: [T(A.legende, { size: 18, color: "666666" })], spacing: { before: 120 } })] : []),
    ] }] });
    herunterladen(await D.Packer.toBlob(doc), `Verlaufsplan ${dateiname(p.titel || t?.titel || "Stunde")}.docx`);
  }
  /* Spaltenbreiten in Twips nach Gewichten, Summe genau */
  const twips = (g, ges) => { const s = g.reduce((a, b) => a + b, 0), w = g.map(x => Math.round(x / s * ges)); w[w.length - 1] += ges - w.reduce((a, b) => a + b, 0); return w; };
  /* Druckhilfe: hoch = A4 hoch (Übersichten, Beobachtungsbogen), sonst A4 quer.
     Gedruckt wird aus einem eigenen, unsichtbaren Rahmen – nur mit dem Druckinhalt und den Planungs-Stilen –,
     damit nichts von der Seite dahinter (Scrollstand, Zettel, Ebenen, Zoom) den Druck leer machen kann. */
  function druckeHtml(html, hoch, titel) {
    const d = document.createElement("div"); d.innerHTML = html;
    $$(".seite-link, .quelle, button", d).forEach(x => x.remove());
    window.LernVoraussetzungen?.anonymDom?.(d); // Datenschutz: in jedem Ausdruck nur Anfangsbuchstaben statt Vornamen
    $$("#plDruckRahmen").forEach(x => x.remove());
    const f = document.createElement("iframe"); f.id = "plDruckRahmen"; f.setAttribute("aria-hidden", "true");
    f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0;visibility:hidden";
    const basis = new URL(".", location.href).href;
    const name = titel || (d.querySelector("h1")?.textContent || "Planung").trim();
    f.srcdoc = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><base href="${esc(basis)}"><title>${esc(name)}</title>
      <link rel="stylesheet" href="css/app.css"><link rel="stylesheet" href="css/planung.css"><link rel="stylesheet" href="css/planung-gus.css"><style>.pk-vorher-l{list-style:none;padding:0}.pk-vorher-l li{display:grid;grid-template-columns:34mm 1fr}.pl-auf dl{display:grid;grid-template-columns:34mm 1fr;margin:1mm 0 4mm}.pl-auf dt{font-weight:700}.pl-auf dd{margin:0}</style>
      <style>/* Seitenrand 0: dann druckt der Browser keine Kopf-/Fußzeile (Titel, Adresse, Seitenzahl, Datum). Den Rand halten oben/unten wiederholte Abstandszeilen, seitlich ein Innenabstand. */
      @page{size:A4 ${hoch ? "portrait" : "landscape"};margin:0}html,body{background:#fff!important;margin:0}
      table.pl-rand{width:100%;border-collapse:collapse;border-spacing:0}
      table.pl-rand>thead>tr>td,table.pl-rand>tfoot>tr>td,table.pl-rand>tbody>tr>td{border:0;padding:0;background:none}
      table.pl-rand>tbody>tr>td{padding:0 ${hoch ? 17 : 12}mm;vertical-align:top}
      table.pl-rand>thead>tr>td>div{height:${hoch ? 16 : 12}mm}table.pl-rand>tfoot>tr>td>div{height:${hoch ? 15 : 12}mm}</style>
      </head><body class="pl-drucken"><table class="pl-rand"><thead><tr><td><div></div></td></tr></thead><tbody><tr><td><div class="pl-druck${hoch ? " hoch" : ""}">${d.innerHTML}</div></td></tr></tbody><tfoot><tr><td><div></div></td></tr></tfoot></table></body></html>`;
    f.onload = async () => {
      const w = f.contentWindow, doc = f.contentDocument;
      try { await doc.fonts.ready; } catch { }
      await new Promise(ok => setTimeout(ok, 50));
      w.addEventListener("afterprint", () => setTimeout(() => f.remove(), 500));
      w.focus(); w.print();
    };
    document.body.append(f);
  }
  /* hoch (A4 hoch): Sozialform und Methode in einer Spalte wie im Editor, sonst bleibt für Lehrkraft und Kinder zu wenig Platz */
  const verlaufTabelle = (p, hoch) => { const A = window.PlanungVerlauf.artikulation(p), im = A.schluessel.indexOf("methode"), is = A.schluessel.indexOf("sozial");
    if (hoch && im > 0) { A.kopf[is] += " / " + A.kopf[im]; A.gewichte[is] = 1.9; A.zeilen.forEach(r => { r[is] = [r[is], r[im]].filter(Boolean).join("\n"); }); for (const l of [A.kopf, A.schluessel, A.gewichte, ...A.zeilen]) l.splice(im, 1); }
    if (hoch) A.gewichte[0] = 1.25;
    const br = s => esc(s).replace(/\n/g, "<br>"), ges = A.gewichte.reduce((a, b) => a + b, 0);
    return `<table class="pl-d-verlauf"><colgroup>${A.gewichte.map(g => `<col style="width:${(g / ges * 100).toFixed(1)}%">`).join("")}</colgroup><thead><tr>${A.kopf.map(k => `<th>${esc(k)}</th>`).join("")}</tr></thead><tbody>
      ${A.zeilen.map(r => `<tr>${r.map((v, i) => { const k = A.schluessel[i]; if (k === "zeit") { const [u, m] = v.split("\n"); return `<td>${esc(u)}<br><small>${esc(m)}</small></td>`; } if (k === "phase") { const [ph, ...tz] = v.split("\n"); return `<td><b>${esc(ph)}</b>${tz.length ? `<br><small>${esc(tz.join(" "))}</small>` : ""}</td>`; } return `<td>${br(v)}</td>`; }).join("")}</tr>`).join("")}</tbody></table>${A.legende ? `<div class="pl-d-legende">${esc(A.legende)}</div>` : ""}`; };
  /* Verlaufsplan als PDF: nur Kopf und Tabelle, A4 quer */
  function drucken(p, t) {
    druckeHtml(`<h1>Verlaufsplan: ${esc(p.titel || t?.titel || "Unterrichtsstunde")}</h1><div class="pl-d-meta">${esc(kopfzeile(p, t))}</div>${verlaufTabelle(p)}`);
  }
  /* Übersicht der Stunde: A4 hoch, ruhig gestaltet – nur, was ausgefüllt ist */
  function uebersichtDrucken(p, t, bz, sachThema = "") {
    const ei = einheitVon(p), f = t?.fach || "zs-fm";
    const ziele = p.ziele.filter(Boolean);
    const ref = window.PlanungReflexion?.druckZusammenfassung(p, LIT) || "";
    const kasten = (titel, inhalt) => inhalt ? `<section class="pl-u-k"><h2>${titel}</h2>${inhalt}</section>` : "";
    druckeHtml(`<div class="pl-u" style="--f:var(--${f})">
      <header class="pl-u-kopf"><div class="pl-u-ober">${esc([FACHNAME[t?.fach] || "", (window.PlanKlassen?.text(p) || (p.klasse ? "Klasse " + p.klasse : "")), ei ? "Einheit „" + (ei.titel || themaVon(ei)?.titel || "") + "“ · Stunde " + (ei.stunden.indexOf(p.id) + 1) : ""].filter(Boolean).join(" · "))}</div>
        <h1>${esc(p.titel || t?.titel || "Unterrichtsstunde")}</h1>
        <div class="pl-u-meta">${esc([t && p.titel ? t.titel : "", datumDe(p.datum), `${p.beginn}–${uhr(p.beginn, p.dauer)} Uhr`, p.dauer + " Min."].filter(Boolean).join(" · "))}</div></header>
      <div class="pl-u-zwei">
        ${kasten("Lernziele", (p.grobziel ? `<p class="pl-u-grob">${esc(p.grobziel)}${(e => e ? ` <small>${esc(e)}</small>` : "")(window.ZielWerkstatt?.etikett(p.grobMeta, t?.fach))}</p>` : "") + (p.kinderziel ? `<p class="pl-u-kz"><small>Für die Kinder</small>${esc(p.kinderziel)}</p>` : "") + (ziele.length ? `<ol class="pl-u-tz">${p.ziele.map((s, i) => s ? `<li>${esc(s)}${(e => e ? ` <small>${esc(e)}</small>` : "")(window.ZielWerkstatt?.etikett(zielMeta(p)[i], t?.fach))}</li>` : "").join("")}</ol>` : ""))}
        ${kasten("Lehrplanbezug", bz.length ? `<ul class="pl-u-bezug">${bz.map(b => `<li><i>${esc(b.kurz)}</i> ${esc(b.titel)}</li>`).join("")}</ul>` : "")}
      </div>
      ${kasten("Lernvoraussetzungen", window.LernVoraussetzungen ? window.LernVoraussetzungen.uebersicht(p, esc) : p.lernvoraussetzungen ? absaetze(p.lernvoraussetzungen) : "")}
      ${kasten("Sachanalyse", sachThema + (p.sachanalyse ? absaetze(p.sachanalyse) : ""))}
      <section class="pl-u-k"><h2>Verlauf</h2>${verlaufTabelle(p, true)}</section>
      ${kasten("Material", alleMedien(p).length || p.material ? `<p>${[...new Set(alleMedien(p).map(m => m.name))].map(esc).join(" · ")}${p.material ? (alleMedien(p).length ? "<br>" : "") + esc(p.material).replace(/\n/g, "<br>") : ""}</p>` : "")}
      ${kasten("Vorher erledigen", window.PlanKarten.vorherListe(p))}
      ${kasten("Arbeitsaufträge", window.PlanungVerlauf.auftraegeHtml(p))}
      ${kasten("Didaktische Überlegungen", window.PlanDida.liste(p, t?.fach).map(([n, x]) => `<p><b>${esc(n)}:</b> ${esc(x).replace(/\n/g, "<br>")}</p>`).join(""))}
      ${kasten("Notizen", p.notizen ? absaetze(p.notizen) : "")}
      ${ref}
    </div>`, true);
  }

  window.PL = {
    get C() { return C; }, get P() { return P; }, get E() { return E; }, get LIT() { return LIT; },
    esc, uid, ic, IC, $, $$, FACHNAME, speichern, fuer, neu, themaVon, einheitVon, fachVon, reflektiert, themaWaehlen, bezuege, litLaden, sLink, datumDe, uhr,
    druckeHtml, absaetze, docxLaden, herunterladen, dateiname, pop, zielMeta, tzText, chip, mediumWaehlen, twips, teilen, klasseWaehlen, loeschen, bezugGilt, gilt, sachGewaehlt, verlaufTabelle, editor, alleMedien,
  };

  window.Planung = {
    zeige(el, id, ctx) {
      C = ctx; P.forEach(window.PlanungVerlauf.migrieren);
      if (id === "teilen" && ctx.daten) { empfangen(ctx.daten).catch(e => { console.error(e); return null; }).then(z => { if (/planung\/teilen/.test(location.hash)) location.replace("#/gestalten/planung" + (z ? "/" + z : "")); }); el.innerHTML = `<div class="seite leer">Geteilte Planung wird geöffnet …</div>`; return; }
      if (!C.Z.kl) fetch("daten/klassenleben.json").then(r => r.json()).then(d => { C.Z.kl ||= d; }).catch(() => { });
      if (id === "beispiele") return window.Beispielstunden.zeige(el, ctx.beispiel);
      window.Beispielstunden.ziel(null); // der aus der Woche gemerkte Platz gilt nur für diesen Besuch der Beispiele
      const e = id && E.find(x => x.id === id); if (e) { litLaden().then(() => window.PlanungEinheit.editor(el, e)); return; }
      if (id === "alle") return uebersicht(el);
      const p = id && fuer(id); if (id && !p) { location.replace("#/gestalten/planung"); return; }
      if (p) return editor(el, p);
      window.PlanWoche ? window.PlanWoche.zeige(el) : uebersicht(el);
    },
    /* Knopf „Stunde planen“ der Themenseite (nach init): neue Stunde mit Thema und Fach, noch ohne Termin; eine leere wird wiederverwendet */
    neuZuThema(key) {
      let p = P.find(x => x.thema === key && !x.datum && window.Beispielstunden.leer(x));
      if (!p) {
        p = neu(); p.thema = key; p.fach = key.split("/")[0]; p.datum = "";
        const stufen = themaVon(p)?.klassen || [], k = window.PlanKlassen?.liste().length ? window.PlanKlassen.klassenFuer("").find(x => window.PlanKlassen.stufenVon(x.stufe).some(n => stufen.map(String).includes(String(n)))) : null;
        if (k) { p.kl = k.id; p.klasse = k.stufe; } else if (stufen.length === 1) p.klasse = String(stufen[0]);
        P.push(p); allesSichern();
      }
      return p.id;
    },
    /* ohne Anzeige vorbereiten (Startseiten-Widgets) */
    init(ctx) { C = ctx; P.forEach(window.PlanungVerlauf.migrieren); if (!C.Z.kl) fetch("daten/klassenleben.json").then(r => r.json()).then(d => { C.Z.kl ||= d; }).catch(() => { }); },
    anzahl: () => P.length,
    liste: () => P,
  };
})();
