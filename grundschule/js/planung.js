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
    entwurf: ic('<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 12h3M9 15.5h7M9 19h7"/><path d="M15.5 10.5l1.5 1.5"/>'),
  };
  const PHASEN = ["Einstieg", "Erarbeitung", "Sicherung", "Reflexion", "Abschluss", "Übung", "Transfer", "Hinführung", "Präsentation", "Bewegungspause"];
  const SOZIAL = ["", "Plenum", "Sitzkreis", "Unterrichtsgespräch", "Einzelarbeit", "Partnerarbeit", "Gruppenarbeit", "Stationen", "Lehrervortrag"];
  const WERKZEUGE = [["timer", "Timer"], ["laut", "Lautstärke-Ampel"], ["arbeit", "Arbeitsform"], ["ablauf", "Tagesablauf"], ["ziehen", "Namen ziehen"], ["gruppen", "Gruppen bilden"]];
  const FACHNAME = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };

  let P; try { P = JSON.parse(localStorage.getItem(LS)) || []; } catch { P = []; }
  /* Einheiten (GUS, nur Sachunterricht/Schulgarten): js/planung-einheit.js */
  const LSE = "gsp.einheiten";
  let E; try { E = JSON.parse(localStorage.getItem(LSE)) || []; } catch { E = []; }
  let speicherT = 0;
  const allesSichern = () => { try { localStorage.setItem(LS, JSON.stringify(P)); localStorage.setItem(LSE, JSON.stringify(E)); } catch { } };
  const speichern = () => { clearTimeout(speicherT); speicherT = setTimeout(allesSichern, 250); };
  addEventListener("pagehide", allesSichern);
  let LIT = null; // daten/planung-literatur.json (GUS-Reflexionsfragen, Kahlert-Module, Klafki)
  const litLaden = () => LIT ? Promise.resolve(LIT) : fetch("daten/planung-literatur.json").then(r => r.json()).then(d => (LIT = d));
  const sLink = (buch, seite, tip) => `<a class="pl-s" href="#" data-buch="${buch}|${esc(seite)}" data-tip="${esc(tip || "")}">S. ${esc(seite)}</a>`;
  let ansicht = "planung"; // Planung | Reflexion (je Sitzung)

  let C; // Kontext aus app.js: { Z, LAENDER, thema(fach,id), lib(pfad) }
  const neu = () => {
    const d = new Date();
    return { id: uid(), titel: "", thema: "", klasse: "", datum: d.toISOString().slice(0, 10), beginn: "08:00", dauer: 45,
      ziele: [""], bezug: null, phasen: [["Einstieg", 5], ["Erarbeitung", 20], ["Sicherung", 15], ["Reflexion", 5]].map(([p, m]) => ({ id: uid(), phase: p, min: m, lehrer: "", kinder: "", sozial: "", medien: [] })),
      material: "", notizen: "", sachanalyse: "", lernvoraussetzungen: "", einheit: "", reflexion: { module: [], werte: {} }, geaendert: Date.now() };
  };
  const fuer = id => P.find(p => p.id === id);
  const einheitVon = p => p.einheit ? E.find(e => e.id === p.einheit) : null;
  /* Lernziel-Metadaten (Werkstatt) parallel zu p.ziele; jede Teilziel-Zeile hat eine feste id für die Zuordnung im Verlauf */
  const zielMeta = p => { p.zieleMeta ||= []; while (p.zieleMeta.length < p.ziele.length) p.zieleMeta.push({}); p.zieleMeta.length = p.ziele.length; p.zieleMeta.forEach(m => { m.id ||= uid(); }); return p.zieleMeta; };
  const reflektiert = p => Object.values(p.reflexion?.werte || {}).some(v => v !== "" && v != null);
  const themaVon = p => p.thema ? C.Z.index.find(t => t.fach + "/" + t.id === p.thema) : null;
  const uhr = (start, plus) => { const [h, m] = (start || "08:00").split(":").map(Number); const t = h * 60 + m + plus; return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };
  const datumDe = d => d ? new Date(d + "T12:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";
  const text = html => { const d = document.createElement("div"); d.innerHTML = html; $$(".seite-link, .quelle, button", d).forEach(x => x.remove()); return d.innerText.replace(/\n{3,}/g, "\n\n").trim(); };

  /* Lehrplan-, KMK- und Perspektivrahmen-Bezüge eines Themas (Land wie im Portal gewählt) */
  function bezuege(t) {
    if (!t) return [];
    return (t.lehrplan || []).map(id => C.Z.knoten[id]).filter(Boolean)
      .filter(r => r.land === "kmk" || r.land === "pr" || C.Z.land === "alle" || r.land === C.Z.land)
      .map(r => ({ kurz: r.land === "kmk" ? "KMK" : r.land === "pr" ? "PR" : (C.LAENDER[r.land]?.[1] || r.land) + (r.plan?.fassung ? " " + r.plan.fassung : ""),
        titel: r.k.titel, info: [r.stufe, r.bereich].filter(Boolean).join(" · ") + (r.k.seite ? ` · S. ${r.k.seite}` : ""), href: `#/lehrplan/${r.key}/${r.land}/${r.k.id}` }));
  }

  /* ---------- Übersicht ---------- */
  function uebersicht(el) {
    const liste = [...P].sort((a, b) => (b.datum || "").localeCompare(a.datum || "") || b.geaendert - a.geaendert);
    const einheiten = [...E].sort((a, b) => b.geaendert - a.geaendert);
    const karteStunde = p => { const t = themaVon(p), e = einheitVon(p); return `
        <a class="pl-karte" href="#/gestalten/planung/${p.id}" style="--f:var(--${t?.fach || "zs-fm"})">
          <b>${esc(p.titel || t?.titel || "Ohne Titel")}</b>
          <span>${[t && p.titel ? t.titel : "", p.klasse ? "Kl. " + p.klasse : "", p.dauer + " Min."].filter(Boolean).map(esc).join(" · ")}</span>
          <small>${esc(datumDe(p.datum))}${e ? ` · <i class="pl-k-einheit">${IC.einheit}${esc(e.titel || themaVon(e)?.titel || "Einheit")}</i>` : ""}${reflektiert(p) ? ` · <i class="pl-k-ref">reflektiert</i>` : ""}</small>
          <span class="pl-karte-k"><button data-kopie="${p.id}" data-tip="Kopie anlegen">${IC.kopie}</button><button data-weg="${p.id}" data-tip="Löschen">${IC.muell}</button></span></a>`; };
    const karteEinheit = e => { const t = themaVon(e), n = (e.stunden || []).filter(fuer).length; return `
        <a class="pl-karte pl-karte-e" href="#/gestalten/planung/${e.id}" style="--f:var(--${t?.fach || e.fach || "sachunterricht"})">
          <b>${esc(e.titel || t?.titel || "Neue Einheit")}</b>
          <span>${[FACHNAME[t?.fach || e.fach] || "", e.klasse ? "Kl. " + e.klasse : "", n + (n === 1 ? " Stunde" : " Stunden")].filter(Boolean).map(esc).join(" · ")}</span>
          <small>${IC.einheit}Einheit${e.zeitraum ? " · " + esc(e.zeitraum) : ""}</small>
          <span class="pl-karte-k"><button data-weg="${e.id}" data-tip="Löschen">${IC.muell}</button></span></a>`; };
    el.innerHTML = `<div class="seite pl-ueber">
      <div class="pl-ue-kopf"><button class="pl-knopf" id="plNeuE">${IC.einheit}Neue Einheit</button><button class="pl-knopf haupt" id="plNeu">${IC.plus}Neue Stunde</button></div>
      ${einheiten.length ? `<h3 class="pl-ue-h">Einheiten</h3><div class="pl-raster">${einheiten.map(karteEinheit).join("")}</div>${liste.length ? `<h3 class="pl-ue-h">Stunden</h3>` : ""}` : ""}
      ${liste.length ? `<div class="pl-raster">${liste.map(karteStunde).join("")}</div>`
        : einheiten.length ? "" : `<button class="pl-leer" id="plNeu2">${IC.plus}<b>Erste Stunde planen</b></button>`}</div>`;
    const anlegen = () => { const p = neu(); P.push(p); speichern(); location.hash = "#/gestalten/planung/" + p.id; };
    $("#plNeu", el).onclick = anlegen; $("#plNeu2", el)?.addEventListener("click", anlegen);
    $("#plNeuE", el).onclick = () => { const e = window.PlanungEinheit.neu(); E.push(e); speichern(); location.hash = "#/gestalten/planung/" + e.id; };
    el.onclick = e => {
      const k = e.target.closest("[data-kopie]"), w = e.target.closest("[data-weg]");
      if (k) { e.preventDefault(); const q = structuredClone(fuer(k.dataset.kopie)); q.id = uid(); q.titel = (q.titel || "Stunde") + " (Kopie)"; q.geaendert = Date.now(); q.reflexion = { module: [], werte: {} }; P.push(q); const ei = einheitVon(q); if (ei) ei.stunden.push(q.id); speichern(); uebersicht(el); }
      if (w) {
        e.preventDefault();
        const kn = w.closest(".pl-karte-k"); if (kn.classList.contains("frage")) {
          const id = w.dataset.weg;
          if (E.some(x => x.id === id)) { E = E.filter(x => x.id !== id); P.forEach(p => { if (p.einheit === id) p.einheit = ""; }); }
          else { P = P.filter(p => p.id !== id); E.forEach(x => { x.stunden = (x.stunden || []).filter(s => s !== id); }); }
          speichern(); uebersicht(el); return;
        }
        kn.classList.add("frage"); w.dataset.tip = "Wirklich löschen?"; setTimeout(() => kn.classList.remove("frage"), 3000);
      }
    };
  }

  /* ---------- Editor ---------- */
  async function editor(el, p) {
    const t = themaVon(p);
    let td = null; if (t) { try { td = await C.thema(t.fach, t.id); } catch { } }
    const bz = bezuege(td || t);
    const summe = p.phasen.reduce((a, x) => a + (+x.min || 0), 0);
    let zeit = 0;
    const sachHtml = td ? (td.abschnitte.find(a => a.key === "sachinfo" && (!a.land || C.Z.land === "alle" || a.land === C.Z.land))?.html || "") : "";
    const ei = einheitVon(p);
    const ZW = window.ZielWerkstatt, LVW = window.LernVoraussetzungen; await Promise.all([ZW.laden(), LVW.laden()]);
    const meta = zielMeta(p), fachP = t?.fach || "sachunterricht";
    el.innerHTML = `<div class="seite pl-ed" style="--f:var(--${t?.fach || "zs-fm"})">
      <div class="pl-kopf">
        <div class="pl-titelzeile">
          <h1 contenteditable="plaintext-only" spellcheck="true" data-leer="${esc(t?.titel || "Titel der Stunde")}" id="plTitel">${esc(p.titel)}</h1>
          <div class="pl-seg pl-ansicht" id="plAnsicht"><button data-a="planung" class="${ansicht === "planung" ? "an" : ""}">Planung</button><button data-a="reflexion" class="${ansicht === "reflexion" ? "an" : ""}">Reflexion</button></div>
          <div class="pl-export"><button class="pl-rund" id="plUeber" data-tip="Übersicht als PDF">${IC.ueber}</button><button class="pl-rund" id="plDruck" data-tip="Verlaufsplan als PDF">${IC.tabelle}</button><button class="pl-rund" id="plWord" data-tip="Verlaufsplan als Word-Datei">${IC.word}</button><button class="pl-rund" id="plEntwurf" data-tip="Entwurf als Word-Datei">${IC.entwurf}</button></div>
        </div>
        <div class="pl-meta">
          <button class="pl-thema ${t ? "da" : ""}" id="plThema">${IC.buch}${t ? `<span><small>${esc(FACHNAME[t.fach] || t.fach)}</small>${esc(t.titel)}</span>` : "<span>Thema wählen</span>"}${IC.zu}</button>
          ${ei ? `<a class="pl-einheit-chip" href="#/gestalten/planung/${ei.id}" data-tip="Zur Einheit">${IC.einheit}<span><small>Einheit · Stunde ${ei.stunden.indexOf(p.id) + 1}</small>${esc(ei.titel || themaVon(ei)?.titel || "Einheit")}</span></a>` : ""}
          <label class="pl-feld"><span>Klasse</span><div class="pl-seg" id="plKlasse">${[1, 2, 3, 4].map(k => `<button data-k="${k}" class="${+p.klasse === k ? "an" : ""}">${k}</button>`).join("")}</div></label>
          <label class="pl-feld"><span>Datum</span><input type="date" id="plDatum" value="${esc(p.datum)}"></label>
          <label class="pl-feld"><span>Beginn</span><input type="time" id="plBeginn" value="${esc(p.beginn)}"></label>
          <label class="pl-feld"><span>Dauer</span><div class="pl-seg" id="plDauer">${[45, 90].map(d => `<button data-d="${d}" class="${p.dauer === d ? "an" : ""}">${d} Min.</button>`).join("")}<input type="number" min="5" max="300" step="5" value="${p.dauer}" id="plDauerFrei" aria-label="Dauer in Minuten"></div></label>
        </div>
      </div>
      <div id="plKoerper">${ansicht === "reflexion" ? "" : `<div class="pl-koerper">
      <div class="pl-drei">
        <section class="pl-box pl-lz"><h3>Lernziele</h3>
          <div class="pl-lz-k">Stundenziel</div>
          <div class="pl-ziel grob"><div contenteditable="plaintext-only" id="plGrob" data-leer="Die Kinder können …">${esc(p.grobziel || "")}</div><span class="pl-lz-r" data-r="grob">${ZW.ring(p.grobziel, fachP)}</span><button class="pl-zw" data-zw="grob" data-tip="Lernziel-Werkstatt">${IC.zauber}</button></div>
          <div class="pl-lz-k">Teilziele</div>
          <div class="pl-ziele" id="plZiele">${p.ziele.map((z, i) => { const m = meta[i], drin = p.phasen.some(x => (x.tz || []).includes(m.id)); return `<div class="pl-ziel"><span>${i + 1}</span><div contenteditable="plaintext-only" data-z="${i}" data-leer="Die Kinder können …">${esc(z)}</div>${z && !drin ? `<i class="pl-lz-frei" data-tip="Kommt im Verlauf noch nicht vor"></i>` : ""}<span class="pl-lz-r" data-r="${i}">${ZW.ring(z, fachP)}</span><button class="pl-zw" data-zw="${i}" data-tip="Lernziel-Werkstatt">${IC.zauber}</button></div>`; }).join("")}</div>
          <button class="pl-klein" id="plZielNeu">${IC.plus}Teilziel</button></section>
        <section class="pl-box"><h3>Lehrplanbezug</h3>${bz.length ? `<div class="pl-bezug">${bz.map(b => `<a href="${b.href}"><i>${esc(b.kurz)}</i><span><b>${esc(b.titel)}</b><small>${esc(b.info)}</small></span></a>`).join("")}</div>` : `<div class="pl-hinweis">${t ? "Zu diesem Thema sind keine Bezüge hinterlegt." : "Kommt mit dem Thema."}</div>`}</section>
        <section class="pl-box"><h3>Material</h3><div class="pl-material">${[...new Map(p.phasen.flatMap(x => x.medien).map(m => [m.typ + m.ref + m.name, m])).values()].map(m => chip(m)).join("")}</div>
          <div contenteditable="plaintext-only" class="pl-frei" id="plMaterial" data-leer="Weiteres Material …">${esc(p.material)}</div></section>
      </div>
      <section class="pl-verlauf">
        <div class="pl-v-kopf"><h3>Verlauf</h3><span class="pl-summe ${summe === p.dauer ? "ok" : "ab"}">${summe} / ${p.dauer} Min.</span></div>
        <table><thead><tr><th class="z">Zeit</th><th class="ph">Phase</th><th>Lehrkraft</th><th>Kinder</th><th class="so">Sozialform</th><th class="me">Medien / Material</th><th class="ak"></th></tr></thead>
        <tbody>${p.phasen.map((x, i) => { const von = zeit; zeit += +x.min || 0; return `<tr data-i="${i}">
          <td class="z"><input type="number" min="0" max="240" value="${x.min}" data-f="min" aria-label="Minuten"><small>${uhr(p.beginn, von)}</small></td>
          <td class="ph"><input list="plPhasen" value="${esc(x.phase)}" data-f="phase" aria-label="Phase">${p.ziele.some(Boolean) ? `<div class="pl-tz">${p.ziele.map((z, j) => z ? `<button data-tz="${i}|${meta[j].id}" class="${(x.tz || []).includes(meta[j].id) ? "an" : ""}" data-tip="Teilziel ${j + 1}">${j + 1}</button>` : "").join("")}</div>` : ""}</td>
          <td><div contenteditable="plaintext-only" data-f="lehrer" data-leer="…">${esc(x.lehrer)}</div></td>
          <td><div contenteditable="plaintext-only" data-f="kinder" data-leer="…">${esc(x.kinder)}</div></td>
          <td class="so"><select data-f="sozial" aria-label="Sozialform">${SOZIAL.map(s => `<option ${x.sozial === s ? "selected" : ""}>${s}</option>`).join("")}</select></td>
          <td class="me"><div class="pl-chips">${x.medien.map((m, mi) => chip(m, mi)).join("")}<button class="pl-plus" data-medium="${i}" data-tip="Material hinzufügen">${IC.plus}</button></div></td>
          <td class="ak"><button data-hoch="${i}" data-tip="Nach oben">${IC.hoch}</button><button data-runter="${i}" data-tip="Nach unten">${IC.runter}</button><button data-weg="${i}" data-tip="Entfernen">${IC.weg}</button></td></tr>`; }).join("")}</tbody></table>
        <datalist id="plPhasen">${PHASEN.map(x => `<option value="${x}">`).join("")}</datalist>
        <button class="pl-klein" id="plPhaseNeu">${IC.plus}Phase</button>
      </section>
      <div class="pl-zwei">
        <section class="pl-box"><h3>Sachanalyse</h3>
          ${sachHtml ? `<details class="pl-sach"><summary>Sachinformation aus dem Thema</summary><div class="text">${sachHtml}</div></details>` : ""}
          <div contenteditable="plaintext-only" class="pl-frei gross" id="plSach" data-leer="Eigene Sachanalyse …">${esc(p.sachanalyse)}</div></section>
        <div class="pl-spalte">
          <section class="pl-box pl-lv-box"><h3>Lernvoraussetzungen<button class="pl-zw" data-lvtab="gruppe" data-tip="Lernvoraussetzungen-Werkstatt">${IC.zauber}</button></h3>${LVW.box(p, esc, IC)}<div contenteditable="plaintext-only" class="pl-frei" id="plLv" data-leer="Weitere Überlegungen …">${esc(p.lernvoraussetzungen || "")}</div></section>
          <section class="pl-box"><h3>Notizen</h3><div contenteditable="plaintext-only" class="pl-frei gross" id="plNotizen" data-leer="Didaktische Überlegungen, Differenzierung …">${esc(p.notizen)}</div></section>
        </div>
      </div></div>`}</div>
    </div>`;

    const aendern = (neuZeichnen) => { p.geaendert = Date.now(); if (ei) ei.geaendert = p.geaendert; speichern(); if (neuZeichnen) editor(el, p); };
    $("#plAnsicht", el).onclick = e => { const b = e.target.closest("[data-a]"); if (!b || b.dataset.a === ansicht) return; ansicht = b.dataset.a; editor(el, p); };
    $("#plUeber", el).onclick = async () => { await litLaden(); await window.ZielWerkstatt.laden(); await window.LernVoraussetzungen.laden(); uebersichtDrucken(p, t, bz); };
    $("#plWord", el).onclick = () => word(p, t);
    $("#plEntwurf", el).onclick = async e => { const k = e.currentTarget; await litLaden(); if (!window.APA) await new Promise((ok, f) => { const sc = document.createElement("script"); sc.src = "js/apa.js"; sc.onload = ok; sc.onerror = f; document.head.append(sc); }); window.PlanungEntwurf.dialog(k, p); };
    $("#plDruck", el).onclick = () => drucken(p, t);
    const t1 = $("#plTitel", el); t1.oninput = () => { p.titel = t1.innerText.trim(); aendern(); }; t1.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); t1.blur(); } };
    $("#plKlasse", el).onclick = e => { const b = e.target.closest("button"); if (!b) return; p.klasse = p.klasse === b.dataset.k ? "" : b.dataset.k; aendern(true); };
    $("#plDauer", el).onclick = e => { const b = e.target.closest("button"); if (!b) return; p.dauer = +b.dataset.d; aendern(true); };
    $("#plDauerFrei", el).onchange = e => { p.dauer = Math.max(5, +e.target.value || 45); aendern(true); };
    $("#plDatum", el).onchange = e => { p.datum = e.target.value; aendern(); };
    $("#plBeginn", el).onchange = e => { p.beginn = e.target.value || "08:00"; aendern(true); };
    $("#plThema", el).onclick = e => themaWaehlen(e.currentTarget, p, () => aendern(true));
    if (ansicht === "reflexion") { await litLaden(); window.PlanungReflexion.zeige($("#plKoerper", el), p, { LIT, ei, aendern, sLink, esc, IC, $, $$ }); return; }
    $("#plLv", el).oninput = e => { p.lernvoraussetzungen = e.target.innerText.trim(); aendern(); };
    $(".pl-lv-box", el).addEventListener("click", e => { const b = e.target.closest("[data-lvtab]"); if (!b) return; LVW.oeffnen({ p, t, td, tab: b.dataset.lvtab, aendern: () => aendern(), zu: () => { const y = scrollY; editor(el, p).then(() => scrollTo(0, y)); } }); });
    const ringNeu = (k, txt) => { const r = $(`[data-r="${k}"]`, el); if (r) r.innerHTML = ZW.ring(txt, fachP); };
    $("#plGrob", el).oninput = e => { p.grobziel = e.target.innerText.trim(); ringNeu("grob", p.grobziel); aendern(); };
    $("#plZiele", el).oninput = e => { const z = e.target.closest("[data-z]"); if (z) { p.ziele[+z.dataset.z] = z.innerText.trim(); ringNeu(z.dataset.z, p.ziele[+z.dataset.z]); aendern(); } };
    $("#plZiele", el).onkeydown = e => {
      const z = e.target.closest("[data-z]"); if (!z) return;
      const i = +z.dataset.z;
      if (e.key === "Enter") { e.preventDefault(); p.ziele.splice(i + 1, 0, ""); meta.splice(i + 1, 0, { id: uid() }); aendern(true); $$("[data-z]", el)[i + 1]?.focus(); }
      if (e.key === "Backspace" && !z.innerText.trim() && p.ziele.length > 1) { e.preventDefault(); const weg = meta[i].id; p.ziele.splice(i, 1); meta.splice(i, 1); p.phasen.forEach(x => { x.tz = (x.tz || []).filter(y => y !== weg); }); aendern(true); $$("[data-z]", el)[Math.max(0, i - 1)]?.focus(); }
    };
    $("#plZielNeu", el).onclick = () => { p.ziele.push(""); meta.push({ id: uid() }); aendern(true); $$("[data-z]", el).pop()?.focus(); };
    $(".pl-lz", el).addEventListener("click", e => {
      const b = e.target.closest("[data-zw]"); if (!b) return;
      const grob = b.dataset.zw === "grob", i = +b.dataset.zw;
      ZW.oeffnen({ titel: grob ? "Stundenziel" : `Teilziel ${i + 1}`, text: grob ? p.grobziel : p.ziele[i], meta: grob ? p.grobMeta : meta[i], fach: fachP, td,
        speichern: (txt, m) => { if (grob) { p.grobziel = txt; p.grobMeta = m; } else { p.ziele[i] = txt; meta[i] = { ...m, id: meta[i].id }; } aendern(true); } });
    });
    $("#plMaterial", el).oninput = e => { p.material = e.target.innerText.trim(); aendern(); };
    $("#plSach", el).oninput = e => { p.sachanalyse = e.target.innerText.trim(); aendern(); };
    $("#plNotizen", el).oninput = e => { p.notizen = e.target.innerText.trim(); aendern(); };
    const tb = $("tbody", el);
    tb.oninput = e => {
      const f = e.target.dataset.f, x = p.phasen[+e.target.closest("tr").dataset.i]; if (!f) return;
      x[f] = e.target.isContentEditable ? e.target.innerText.trim() : f === "min" ? Math.max(0, +e.target.value || 0) : e.target.value;
      aendern();
      if (f === "min") { // Uhrzeiten und Summe nachziehen, ohne neu zu zeichnen (Fokus bleibt)
        let z = 0; $$("tr", tb).forEach((tr, i) => { $("small", tr).textContent = uhr(p.beginn, z); z += +p.phasen[i].min || 0; });
        const s = $(".pl-summe", el); s.textContent = `${z} / ${p.dauer} Min.`; s.className = `pl-summe ${z === p.dauer ? "ok" : "ab"}`;
      }
    };
    tb.onchange = e => { if (e.target.dataset.f === "sozial") { p.phasen[+e.target.closest("tr").dataset.i].sozial = e.target.value; aendern(); } };
    tb.onclick = e => {
      const nimm = a => e.target.closest(`[data-${a}]`)?.dataset[a];
      let i;
      if ((i = nimm("weg")) != null) { p.phasen.splice(+i, 1); aendern(true); }
      else if ((i = nimm("hoch")) != null && +i > 0) { [p.phasen[+i - 1], p.phasen[+i]] = [p.phasen[+i], p.phasen[+i - 1]]; aendern(true); }
      else if ((i = nimm("runter")) != null && +i < p.phasen.length - 1) { [p.phasen[+i + 1], p.phasen[+i]] = [p.phasen[+i], p.phasen[+i + 1]]; aendern(true); }
      else if ((i = nimm("tz")) != null) { const [r, id] = i.split("|"), x = p.phasen[+r]; x.tz = (x.tz || []).includes(id) ? x.tz.filter(y => y !== id) : [...(x.tz || []), id]; aendern(true); }
      else if ((i = nimm("medium")) != null) mediumWaehlen(e.target.closest("[data-medium]"), p, p.phasen[+i], () => aendern(true));
      else if (e.target.closest(".pl-chip-weg")) { e.preventDefault(); const c = e.target.closest(".pl-chip"); p.phasen[+c.closest("tr").dataset.i].medien.splice(+c.dataset.mi, 1); aendern(true); }
    };
    $("#plPhaseNeu", el).onclick = () => { p.phasen.push({ id: uid(), phase: "", min: 5, lehrer: "", kinder: "", sozial: "", medien: [] }); aendern(true); };
  }
  function chip(m, mi) {
    const icon = m.typ === "blatt" ? IC.blatt : m.typ === "heft" ? IC.heft : m.typ === "werkz" ? IC.werkz : m.typ === "kl" ? IC.stern : "";
    const href = m.typ === "blatt" ? `#/arbeitsblatt/${m.ref}` : m.typ === "heft" ? `#/zeitschriften/${m.ref.split("|")[0]}` : m.typ === "werkz" ? `#/klasse/${m.ref}` : m.typ === "kl" ? `#/gestalten/klassenleben/${m.ref}` : "";
    const inhalt = `${icon}<span>${esc(m.name)}</span>`;
    return `<span class="pl-chip" data-mi="${mi ?? ""}">${href ? `<a href="${href}">${inhalt}</a>` : inhalt}${mi != null ? `<button class="pl-chip-weg" aria-label="Entfernen">${IC.weg}</button>` : ""}</span>`;
  }

  /* ---------- Auswahl-Popover (Thema, Material) ---------- */
  function pop(knopf, html, bind) {
    $(".pl-pop")?.remove();
    const p = document.createElement("div"); p.className = "pl-pop"; p.innerHTML = html; document.body.append(p);
    const r = knopf.getBoundingClientRect(), w = p.offsetWidth;
    p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + "px";
    p.style.top = Math.min(r.bottom + 6, innerHeight - p.offsetHeight - 8) + "px";
    const zu = e => { if (!p.contains(e.target) && !knopf.contains(e.target)) { p.remove(); document.removeEventListener("pointerdown", zu, true); } };
    setTimeout(() => document.addEventListener("pointerdown", zu, true));
    p.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); p.remove(); } });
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
          return `<details ${q ? "open" : ""}><summary style="--f:var(--${f})">${FACHNAME[f]}<small>${l.length}</small></summary>${l.map(t => `<button class="pl-pop-eintrag" data-t="${t.fach}/${t.id}">${esc(t.titel)}<small>${t.klassen?.length ? "Kl. " + t.klassen.join("/") : ""}</small></button>`).join("")}</details>`;
        }).join("") || `<div class="pl-hinweis">Nichts gefunden</div>`;
      };
      zeichne(""); const i = $("#plTSuch", pp); i.oninput = () => zeichne(i.value);
      pp.onclick = e => { const b = e.target.closest("[data-t]"); if (!b) return; p.thema = b.dataset.t; const t = themaVon(p); if (t && !p.klasse && t.klassen?.length === 1) p.klasse = String(t.klassen[0]); pp.remove(); fertig(); };
    });
  }
  function mediumWaehlen(knopf, p, phase, fertig) {
    const blaetter = window.ABSpeicher ? ABSpeicher.liste().filter(d => d.bs?.length) : [];
    const t = themaVon(p), hefte = t ? (C.Z.zsThema[t.id] || []) : [];
    pop(knopf, `<div class="pl-pop-titel">Material</div>
      <div class="pl-pop-neu"><input id="plMFrei" placeholder="Eigenes Material, z. B. Wendeplättchen"><button class="pl-knopf haupt" data-frei>${IC.plus}</button></div>
      ${blaetter.length ? `<details open><summary>Meine Arbeitsblätter<small>${blaetter.length}</small></summary>${blaetter.map(d => `<button class="pl-pop-eintrag" data-m="blatt|${d.id}|${esc(d.name || "Arbeitsblatt")}">${IC.blatt}${esc(d.name || "Arbeitsblatt")}</button>`).join("")}</details>` : ""}
      ${hefte.length ? `<details><summary>Zeitschriften zum Thema<small>${hefte.length}</small></summary>${hefte.map(a => `<button class="pl-pop-eintrag" data-m="heft|${a.heft.id}|${esc(a.titel)}">${IC.heft}${esc(a.titel)}</button>`).join("")}</details>` : ""}
      <details><summary>Klassenwerkzeuge<small>${WERKZEUGE.length}</small></summary>${WERKZEUGE.map(([k, n]) => `<button class="pl-pop-eintrag" data-m="werkz|${k}|${n}">${IC.werkz}${n}</button>`).join("")}</details>
      ${(C.Z.kl?.kategorien || []).map(k => { const es = C.Z.kl.eintraege.filter(e => e.kategorie === k.id); return es.length ? `<details class="pl-kl"><summary>${esc(k.name)}<small>${es.length}</small></summary>${es.map(e => `<button class="pl-pop-eintrag" data-kl="${esc((e.titel + " " + e.unter).toLowerCase())}" data-m="kl|${k.id}/${e.id}|${esc(e.titel)}">${IC.stern}${esc(e.titel)}<small>${esc(e.dauer)} Min.</small></button>`).join("")}</details>` : ""; }).join("")}`, pp => {
      const frei = () => { const v = $("#plMFrei", pp).value.trim(); if (v) { phase.medien.push({ typ: "frei", ref: "", name: v }); pp.remove(); fertig(); } };
      $("#plMFrei", pp).focus(); $("#plMFrei", pp).onkeydown = e => { if (e.key === "Enter") frei(); };
      /* Tippen filtert zugleich die Ideen aus dem Klassenleben (Spiele, Rituale, Bewegungspausen …) */
      $("#plMFrei", pp).oninput = e => {
        const q = e.target.value.trim().toLowerCase();
        $$(".pl-kl", pp).forEach(d => { let n = 0; $$("[data-kl]", d).forEach(b => { const ja = !q || b.dataset.kl.includes(q); b.hidden = !ja; n += ja; }); d.hidden = !n; d.open = !!q && n > 0; });
      };
      pp.onclick = e => {
        if (e.target.closest("[data-frei]")) { frei(); return; }
        const b = e.target.closest("[data-m]"); if (!b) return;
        const [typ, ref, ...n] = b.dataset.m.split("|"); phase.medien.push({ typ, ref, name: n.join("|") }); pp.remove(); fertig();
      };
    });
  }

  /* ---------- Export ---------- */
  const kopfzeile = (p, t) => [t ? (FACHNAME[t.fach] || t.fach) + ": " + t.titel : "", p.klasse ? "Klasse " + p.klasse : "", datumDe(p.datum), `${p.beginn}–${uhr(p.beginn, p.dauer)} (${p.dauer} Min.)`].filter(Boolean).join(" · ");
  const tzText = (p, x) => { const m = zielMeta(p); const n = (x.tz || []).map(id => m.findIndex(y => y.id === id) + 1).filter(n => n > 0 && p.ziele[n - 1]).sort((a, b) => a - b); return n.length ? "TZ " + n.join(", ") : ""; };
  const dateiname = s => String(s || "").replace(/[^\p{L}\d ._-]/gu, "").trim();
  const absaetze = s => esc(s).split(/\n{2,}/).map(a => `<p>${a.replace(/\n/g, "<br>")}</p>`).join("");
  async function docxLaden() { if (!window.docx) await new Promise((ok, fehl) => { const s = document.createElement("script"); s.src = "../gemeinsam/lib/docx.iife.js"; s.onload = ok; s.onerror = fehl; document.head.append(s); }); return window.docx; }
  function herunterladen(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }
  /* Verlaufsplan als Word: nur Kopf und Tabelle, A4 quer, alles als echter Text und echte Tabelle bearbeitbar */
  async function word(p, t) {
    const D = await docxLaden();
    const T = (s, o = {}) => new D.TextRun({ text: s, font: "Times New Roman", size: o.size || 22, bold: o.bold, color: o.color });
    const zelle = (s, o = {}) => new D.TableCell({ children: String(s || "").split("\n").map(z => new D.Paragraph({ children: [T(z, { bold: o.kopf, size: 21 })] })),
      shading: o.kopf ? { fill: "EDEDED", type: D.ShadingType.CLEAR, color: "auto" } : undefined, width: { size: o.w, type: D.WidthType.DXA }, margins: { top: 60, bottom: 60, left: 90, right: 90 } });
    const breiten = [1250, 1750, 3950, 3950, 1650, 2300]; // Summe = 14850 Twips (A4 quer, 2 cm Ränder)
    let z = 0;
    const zeilen = [new D.TableRow({ tableHeader: true, children: ["Zeit", "Phase", "Lehrkraft", "Kinder", "Sozialform", "Medien / Material"].map((s, i) => zelle(s, { kopf: true, w: breiten[i] })) }),
      ...p.phasen.map(x => { const von = z; z += +x.min || 0; return new D.TableRow({ cantSplit: true, children: [`${uhr(p.beginn, von)}\n${x.min} Min.`, [x.phase, tzText(p, x)].filter(Boolean).join("\n"), x.lehrer, x.kinder, x.sozial, x.medien.map(m => m.name).join("\n")].map((s, i) => zelle(s, { w: breiten[i] })) }); })];
    const doc = new D.Document({ styles: { default: { document: { run: { font: "Times New Roman", size: 22 } } } }, sections: [{ properties: { page: { size: { orientation: D.PageOrientation.LANDSCAPE, width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children: [
      new D.Paragraph({ children: [T("Verlaufsplan: " + (p.titel || t?.titel || "Unterrichtsstunde"), { bold: true, size: 28 })], spacing: { after: 60 } }),
      new D.Paragraph({ children: [T(kopfzeile(p, t))], spacing: { after: 200 } }),
      new D.Table({ rows: zeilen, columnWidths: breiten, width: { size: 14850, type: D.WidthType.DXA }, layout: D.TableLayoutType.FIXED }),
    ] }] });
    herunterladen(await D.Packer.toBlob(doc), `Verlaufsplan ${dateiname(p.titel || t?.titel || "Stunde")}.docx`);
  }
  /* Druckhilfe: hoch = A4 hoch (Übersichten, Beobachtungsbogen), sonst A4 quer.
     Gedruckt wird aus einem eigenen, unsichtbaren Rahmen – nur mit dem Druckinhalt und den Planungs-Stilen –,
     damit nichts von der Seite dahinter (Scrollstand, Zettel, Ebenen, Zoom) den Druck leer machen kann. */
  function druckeHtml(html, hoch, titel) {
    const d = document.createElement("div"); d.innerHTML = html;
    $$(".seite-link, .quelle, button", d).forEach(x => x.remove());
    $$("#plDruckRahmen").forEach(x => x.remove());
    const f = document.createElement("iframe"); f.id = "plDruckRahmen"; f.setAttribute("aria-hidden", "true");
    f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0;visibility:hidden";
    const basis = new URL(".", location.href).href;
    const name = titel || (d.querySelector("h1")?.textContent || "Planung").trim();
    f.srcdoc = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><base href="${esc(basis)}"><title>${esc(name)}</title>
      <link rel="stylesheet" href="css/app.css"><link rel="stylesheet" href="css/planung.css"><link rel="stylesheet" href="css/planung-gus.css">
      <style>${hoch ? "@page{size:A4 portrait;margin:16mm 17mm 15mm}" : "@page{size:A4 landscape;margin:12mm}"}html,body{background:#fff!important;margin:0}</style>
      </head><body class="pl-drucken"><div class="pl-druck${hoch ? " hoch" : ""}">${d.innerHTML}</div></body></html>`;
    f.onload = async () => {
      const w = f.contentWindow, doc = f.contentDocument;
      try { await doc.fonts.ready; } catch { }
      await new Promise(ok => setTimeout(ok, 50));
      w.addEventListener("afterprint", () => setTimeout(() => f.remove(), 500));
      w.focus(); w.print();
    };
    document.body.append(f);
  }
  const verlaufTabelle = p => { let z = 0; return `<table class="pl-d-verlauf"><thead><tr><th>Zeit</th><th>Phase</th><th>Lehrkraft</th><th>Kinder</th><th>Sozialform</th><th>Medien / Material</th></tr></thead><tbody>
      ${p.phasen.map(x => { const von = z; z += +x.min || 0; return `<tr><td>${uhr(p.beginn, von)}<br><small>${x.min} Min.</small></td><td><b>${esc(x.phase)}</b>${tzText(p, x) ? `<br><small>${tzText(p, x)}</small>` : ""}</td><td>${esc(x.lehrer).replace(/\n/g, "<br>")}</td><td>${esc(x.kinder).replace(/\n/g, "<br>")}</td><td>${esc(x.sozial)}</td><td>${x.medien.map(m => esc(m.name)).join("<br>")}</td></tr>`; }).join("")}</tbody></table>`; };
  /* Verlaufsplan als PDF: nur Kopf und Tabelle, A4 quer */
  function drucken(p, t) {
    druckeHtml(`<h1>Verlaufsplan: ${esc(p.titel || t?.titel || "Unterrichtsstunde")}</h1><div class="pl-d-meta">${esc(kopfzeile(p, t))}</div>${verlaufTabelle(p)}`);
  }
  /* Übersicht der Stunde: A4 hoch, ruhig gestaltet – nur, was ausgefüllt ist */
  function uebersichtDrucken(p, t, bz) {
    const ei = einheitVon(p), f = t?.fach || "zs-fm";
    const ziele = p.ziele.filter(Boolean);
    const ref = window.PlanungReflexion?.druckZusammenfassung(p, LIT) || "";
    const kasten = (titel, inhalt) => inhalt ? `<section class="pl-u-k"><h2>${titel}</h2>${inhalt}</section>` : "";
    druckeHtml(`<div class="pl-u" style="--f:var(--${f})">
      <header class="pl-u-kopf"><div class="pl-u-ober">${esc([FACHNAME[t?.fach] || "", p.klasse ? "Klasse " + p.klasse : "", ei ? "Einheit „" + (ei.titel || themaVon(ei)?.titel || "") + "“ · Stunde " + (ei.stunden.indexOf(p.id) + 1) : ""].filter(Boolean).join(" · "))}</div>
        <h1>${esc(p.titel || t?.titel || "Unterrichtsstunde")}</h1>
        <div class="pl-u-meta">${esc([t && p.titel ? t.titel : "", datumDe(p.datum), `${p.beginn}–${uhr(p.beginn, p.dauer)} Uhr`, p.dauer + " Min."].filter(Boolean).join(" · "))}</div></header>
      <div class="pl-u-zwei">
        ${kasten("Lernziele", (p.grobziel ? `<p class="pl-u-grob">${esc(p.grobziel)}</p>` : "") + (ziele.length ? `<ol class="pl-u-tz">${p.ziele.map((s, i) => s ? `<li>${esc(s)}${(e => e ? ` <small>${esc(e)}</small>` : "")(window.ZielWerkstatt?.etikett(zielMeta(p)[i], t?.fach))}</li>` : "").join("")}</ol>` : ""))}
        ${kasten("Lehrplanbezug", bz.length ? `<ul class="pl-u-bezug">${bz.map(b => `<li><i>${esc(b.kurz)}</i> ${esc(b.titel)}</li>`).join("")}</ul>` : "")}
      </div>
      ${kasten("Lernvoraussetzungen", window.LernVoraussetzungen ? window.LernVoraussetzungen.uebersicht(p, esc) : p.lernvoraussetzungen ? absaetze(p.lernvoraussetzungen) : "")}
      ${kasten("Sachanalyse", p.sachanalyse ? absaetze(p.sachanalyse) : "")}
      <section class="pl-u-k"><h2>Verlauf</h2>${verlaufTabelle(p)}</section>
      ${kasten("Material", [...new Set(p.phasen.flatMap(x => x.medien.map(m => m.name)))].length || p.material ? `<p>${[...new Set(p.phasen.flatMap(x => x.medien.map(m => m.name)))].map(esc).join(" · ")}${p.material ? (p.phasen.some(x => x.medien.length) ? "<br>" : "") + esc(p.material).replace(/\n/g, "<br>") : ""}</p>` : "")}
      ${kasten("Notizen", p.notizen ? absaetze(p.notizen) : "")}
      ${ref}
    </div>`, true);
  }

  window.PL = {
    get C() { return C; }, get P() { return P; }, get E() { return E; }, get LIT() { return LIT; },
    esc, uid, ic, IC, $, $$, FACHNAME, speichern, fuer, neu, themaVon, einheitVon, reflektiert, themaWaehlen, bezuege, litLaden, sLink, datumDe, uhr,
    druckeHtml, absaetze, docxLaden, herunterladen, dateiname, pop, zielMeta, tzText,
  };

  window.Planung = {
    zeige(el, id, ctx) {
      C = ctx; if (!C.Z.kl) fetch("daten/klassenleben.json").then(r => r.json()).then(d => { C.Z.kl ||= d; }).catch(() => { });
      const e = id && E.find(x => x.id === id); if (e) { litLaden().then(() => window.PlanungEinheit.editor(el, e)); return; }
      const p = id && fuer(id); if (id && !p) { location.replace("#/gestalten/planung"); return; } p ? editor(el, p) : uebersicht(el);
    },
    anzahl: () => P.length,
    liste: () => P,
  };
})();
