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
  };
  const PHASEN = ["Einstieg", "Erarbeitung", "Sicherung", "Reflexion", "Abschluss", "Übung", "Transfer", "Hinführung", "Präsentation", "Bewegungspause"];
  const SOZIAL = ["", "Plenum", "Sitzkreis", "Unterrichtsgespräch", "Einzelarbeit", "Partnerarbeit", "Gruppenarbeit", "Stationen", "Lehrervortrag"];
  const WERKZEUGE = [["timer", "Timer"], ["laut", "Lautstärke-Ampel"], ["arbeit", "Arbeitsform"], ["ablauf", "Tagesablauf"], ["ziehen", "Namen ziehen"], ["gruppen", "Gruppen bilden"]];
  const FACHNAME = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };

  let P; try { P = JSON.parse(localStorage.getItem(LS)) || []; } catch { P = []; }
  let speicherT = 0;
  const speichern = () => { clearTimeout(speicherT); speicherT = setTimeout(() => { try { localStorage.setItem(LS, JSON.stringify(P)); } catch { } }, 250); };
  addEventListener("pagehide", () => { try { localStorage.setItem(LS, JSON.stringify(P)); } catch { } });

  let C; // Kontext aus app.js: { Z, LAENDER, thema(fach,id), lib(pfad) }
  const neu = () => {
    const d = new Date();
    return { id: uid(), titel: "", thema: "", klasse: "", datum: d.toISOString().slice(0, 10), beginn: "08:00", dauer: 45,
      ziele: [""], bezug: null, phasen: [["Einstieg", 5], ["Erarbeitung", 20], ["Sicherung", 15], ["Reflexion", 5]].map(([p, m]) => ({ id: uid(), phase: p, min: m, lehrer: "", kinder: "", sozial: "", medien: [] })),
      material: "", notizen: "", sachanalyse: "", geaendert: Date.now() };
  };
  const fuer = id => P.find(p => p.id === id);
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
    el.innerHTML = `<div class="seite pl-ueber">
      <div class="pl-ue-kopf"><button class="pl-knopf haupt" id="plNeu">${IC.plus}Neue Stunde</button></div>
      ${liste.length ? `<div class="pl-raster">${liste.map(p => { const t = themaVon(p); return `
        <a class="pl-karte" href="#/gestalten/planung/${p.id}" style="--f:var(--${t?.fach || "zs-fm"})">
          <b>${esc(p.titel || t?.titel || "Ohne Titel")}</b>
          <span>${[t && p.titel ? t.titel : "", p.klasse ? "Kl. " + p.klasse : "", p.dauer + " Min."].filter(Boolean).map(esc).join(" · ")}</span>
          <small>${esc(datumDe(p.datum))}</small>
          <span class="pl-karte-k"><button data-kopie="${p.id}" data-tip="Kopie anlegen">${IC.kopie}</button><button data-weg="${p.id}" data-tip="Löschen">${IC.muell}</button></span></a>`; }).join("")}</div>`
        : `<button class="pl-leer" id="plNeu2">${IC.plus}<b>Erste Stunde planen</b></button>`}</div>`;
    const anlegen = () => { const p = neu(); P.push(p); speichern(); location.hash = "#/gestalten/planung/" + p.id; };
    $("#plNeu", el).onclick = anlegen; $("#plNeu2", el)?.addEventListener("click", anlegen);
    el.onclick = e => {
      const k = e.target.closest("[data-kopie]"), w = e.target.closest("[data-weg]");
      if (k) { e.preventDefault(); const q = structuredClone(fuer(k.dataset.kopie)); q.id = uid(); q.titel = (q.titel || "Stunde") + " (Kopie)"; q.geaendert = Date.now(); P.push(q); speichern(); uebersicht(el); }
      if (w) {
        e.preventDefault();
        const kn = w.closest(".pl-karte-k"); if (kn.classList.contains("frage")) { P = P.filter(p => p.id !== w.dataset.weg); speichern(); uebersicht(el); return; }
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
    el.innerHTML = `<div class="seite pl-ed" style="--f:var(--${t?.fach || "zs-fm"})">
      <div class="pl-kopf">
        <div class="pl-titelzeile">
          <h1 contenteditable="plaintext-only" spellcheck="true" data-leer="${esc(t?.titel || "Titel der Stunde")}" id="plTitel">${esc(p.titel)}</h1>
          <div class="pl-export"><button class="pl-rund" id="plWord" data-tip="Als Word-Datei">${IC.word}</button><button class="pl-rund" id="plDruck" data-tip="Drucken / PDF">${IC.druck}</button></div>
        </div>
        <div class="pl-meta">
          <button class="pl-thema ${t ? "da" : ""}" id="plThema">${IC.buch}${t ? `<span><small>${esc(FACHNAME[t.fach] || t.fach)}</small>${esc(t.titel)}</span>` : "<span>Thema wählen</span>"}${IC.zu}</button>
          <label class="pl-feld"><span>Klasse</span><div class="pl-seg" id="plKlasse">${[1, 2, 3, 4].map(k => `<button data-k="${k}" class="${+p.klasse === k ? "an" : ""}">${k}</button>`).join("")}</div></label>
          <label class="pl-feld"><span>Datum</span><input type="date" id="plDatum" value="${esc(p.datum)}"></label>
          <label class="pl-feld"><span>Beginn</span><input type="time" id="plBeginn" value="${esc(p.beginn)}"></label>
          <label class="pl-feld"><span>Dauer</span><div class="pl-seg" id="plDauer">${[45, 90].map(d => `<button data-d="${d}" class="${p.dauer === d ? "an" : ""}">${d} Min.</button>`).join("")}<input type="number" min="5" max="300" step="5" value="${p.dauer}" id="plDauerFrei" aria-label="Dauer in Minuten"></div></label>
        </div>
      </div>
      <div class="pl-drei">
        <section class="pl-box"><h3>Lernziele</h3><div class="pl-ziele" id="plZiele">${p.ziele.map((z, i) => `<div class="pl-ziel"><span>•</span><div contenteditable="plaintext-only" data-z="${i}" data-leer="Die Kinder können …">${esc(z)}</div></div>`).join("")}</div>
          <button class="pl-klein" id="plZielNeu">${IC.plus}Ziel</button></section>
        <section class="pl-box"><h3>Lehrplanbezug</h3>${bz.length ? `<div class="pl-bezug">${bz.map(b => `<a href="${b.href}"><i>${esc(b.kurz)}</i><span><b>${esc(b.titel)}</b><small>${esc(b.info)}</small></span></a>`).join("")}</div>` : `<div class="pl-hinweis">${t ? "Zu diesem Thema sind keine Bezüge hinterlegt." : "Kommt mit dem Thema."}</div>`}</section>
        <section class="pl-box"><h3>Material</h3><div class="pl-material">${[...new Map(p.phasen.flatMap(x => x.medien).map(m => [m.typ + m.ref + m.name, m])).values()].map(m => chip(m)).join("")}</div>
          <div contenteditable="plaintext-only" class="pl-frei" id="plMaterial" data-leer="Weiteres Material …">${esc(p.material)}</div></section>
      </div>
      <section class="pl-verlauf">
        <div class="pl-v-kopf"><h3>Verlauf</h3><span class="pl-summe ${summe === p.dauer ? "ok" : "ab"}">${summe} / ${p.dauer} Min.</span></div>
        <table><thead><tr><th class="z">Zeit</th><th class="ph">Phase</th><th>Lehrkraft</th><th>Kinder</th><th class="so">Sozialform</th><th class="me">Medien / Material</th><th class="ak"></th></tr></thead>
        <tbody>${p.phasen.map((x, i) => { const von = zeit; zeit += +x.min || 0; return `<tr data-i="${i}">
          <td class="z"><input type="number" min="0" max="240" value="${x.min}" data-f="min" aria-label="Minuten"><small>${uhr(p.beginn, von)}</small></td>
          <td class="ph"><input list="plPhasen" value="${esc(x.phase)}" data-f="phase" aria-label="Phase"></td>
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
        <section class="pl-box"><h3>Notizen</h3><div contenteditable="plaintext-only" class="pl-frei gross" id="plNotizen" data-leer="Didaktische Überlegungen, Differenzierung, Reflexion …">${esc(p.notizen)}</div></section>
      </div>
    </div>`;

    const aendern = (neuZeichnen) => { p.geaendert = Date.now(); speichern(); if (neuZeichnen) editor(el, p); };
    const t1 = $("#plTitel", el); t1.oninput = () => { p.titel = t1.innerText.trim(); aendern(); }; t1.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); t1.blur(); } };
    $("#plKlasse", el).onclick = e => { const b = e.target.closest("button"); if (!b) return; p.klasse = p.klasse === b.dataset.k ? "" : b.dataset.k; aendern(true); };
    $("#plDauer", el).onclick = e => { const b = e.target.closest("button"); if (!b) return; p.dauer = +b.dataset.d; aendern(true); };
    $("#plDauerFrei", el).onchange = e => { p.dauer = Math.max(5, +e.target.value || 45); aendern(true); };
    $("#plDatum", el).onchange = e => { p.datum = e.target.value; aendern(); };
    $("#plBeginn", el).onchange = e => { p.beginn = e.target.value || "08:00"; aendern(true); };
    $("#plZiele", el).oninput = e => { const z = e.target.closest("[data-z]"); if (z) { p.ziele[+z.dataset.z] = z.innerText.trim(); aendern(); } };
    $("#plZiele", el).onkeydown = e => {
      const z = e.target.closest("[data-z]"); if (!z) return;
      if (e.key === "Enter") { e.preventDefault(); p.ziele.splice(+z.dataset.z + 1, 0, ""); aendern(true); $$("[data-z]", el)[+z.dataset.z + 1]?.focus(); }
      if (e.key === "Backspace" && !z.innerText.trim() && p.ziele.length > 1) { e.preventDefault(); p.ziele.splice(+z.dataset.z, 1); aendern(true); $$("[data-z]", el)[Math.max(0, +z.dataset.z - 1)]?.focus(); }
    };
    $("#plZielNeu", el).onclick = () => { p.ziele.push(""); aendern(true); $$("[data-z]", el).pop()?.focus(); };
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
      else if ((i = nimm("medium")) != null) mediumWaehlen(e.target.closest("[data-medium]"), p, p.phasen[+i], () => aendern(true));
      else if (e.target.closest(".pl-chip-weg")) { e.preventDefault(); const c = e.target.closest(".pl-chip"); p.phasen[+c.closest("tr").dataset.i].medien.splice(+c.dataset.mi, 1); aendern(true); }
    };
    $("#plPhaseNeu", el).onclick = () => { p.phasen.push({ id: uid(), phase: "", min: 5, lehrer: "", kinder: "", sozial: "", medien: [] }); aendern(true); };
    $("#plThema", el).onclick = e => themaWaehlen(e.currentTarget, p, () => aendern(true));
    $("#plWord", el).onclick = () => word(p, td, bz, sachHtml);
    $("#plDruck", el).onclick = () => drucken(p, t, bz, sachHtml);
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
  function themaWaehlen(knopf, p, fertig) {
    const alle = C.Z.index;
    pop(knopf, `<div class="pl-pop-such">${IC.such}<input placeholder="Thema suchen …" id="plTSuch"></div><div class="pl-pop-liste" id="plTListe"></div>${p.thema ? `<button class="pl-pop-eintrag leise" data-t="">${IC.weg}Kein Thema</button>` : ""}`, pp => {
      const zeichne = q => {
        q = q.trim().toLowerCase();
        $("#plTListe", pp).innerHTML = Object.keys(FACHNAME).map(f => {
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
  async function word(p, td, bz, sachHtml) {
    if (!window.docx) await new Promise((ok, fehl) => { const s = document.createElement("script"); s.src = "../gemeinsam/lib/docx.iife.js"; s.onload = ok; s.onerror = fehl; document.head.append(s); });
    const D = window.docx, t = themaVon(p);
    const T = (s, o = {}) => new D.TextRun({ text: s, font: "Calibri", size: o.size || 20, bold: o.bold, color: o.color });
    const absatz = (s, o = {}) => new D.Paragraph({ children: [T(s, o)], spacing: { after: o.after ?? 80 } });
    const ueber = s => new D.Paragraph({ children: [T(s, { bold: true, size: 24, color: "2D6CDF" })], spacing: { before: 200, after: 80 } });
    const zelle = (s, o = {}) => new D.TableCell({ children: String(s || "").split("\n").map(z => new D.Paragraph({ children: [T(z, { bold: o.kopf, size: 18 })] })),
      shading: o.kopf ? { fill: "E8F0FD" } : undefined, width: o.w ? { size: o.w, type: D.WidthType.PERCENTAGE } : undefined, margins: { top: 60, bottom: 60, left: 80, right: 80 } });
    let z = 0;
    const zeilen = [new D.TableRow({ tableHeader: true, children: ["Zeit", "Phase", "Lehrkraft", "Kinder", "Sozialform", "Medien / Material"].map((s, i) => zelle(s, { kopf: true, w: [8, 12, 27, 27, 11, 15][i] })) }),
      ...p.phasen.map(x => { const von = z; z += +x.min || 0; return new D.TableRow({ children: [`${uhr(p.beginn, von)}\n${x.min} Min.`, x.phase, x.lehrer, x.kinder, x.sozial, x.medien.map(m => m.name).join("\n")].map(s => zelle(s)) }); })];
    const kinder = [
      new D.Paragraph({ children: [T(p.titel || t?.titel || "Unterrichtsstunde", { bold: true, size: 32 })], spacing: { after: 60 } }),
      absatz(kopfzeile(p, t), { color: "6B7280", after: 160 }),
      ...(p.ziele.some(Boolean) ? [ueber("Lernziele"), ...p.ziele.filter(Boolean).map(s => new D.Paragraph({ children: [T(s)], bullet: { level: 0 } }))] : []),
      ...(bz.length ? [ueber("Lehrplanbezug"), ...bz.map(b => new D.Paragraph({ children: [T(b.kurz + ": ", { bold: true }), T(b.titel + " (" + b.info + ")")], bullet: { level: 0 } }))] : []),
      ueber("Verlauf"), new D.Table({ rows: zeilen, width: { size: 100, type: D.WidthType.PERCENTAGE } }),
      ...(p.material ? [ueber("Weiteres Material"), absatz(p.material)] : []),
      ...(p.sachanalyse || sachHtml ? [ueber("Sachanalyse"), ...(p.sachanalyse || text(sachHtml)).split(/\n+/).map(s => absatz(s))] : []),
      ...(p.notizen ? [ueber("Notizen"), ...p.notizen.split(/\n+/).map(s => absatz(s))] : []),
    ];
    const doc = new D.Document({ sections: [{ properties: { page: { size: { orientation: D.PageOrientation.LANDSCAPE, width: 11906, height: 16838 }, margin: { top: 850, bottom: 850, left: 850, right: 850 } } }, children: kinder }] });
    const blob = await D.Packer.toBlob(doc);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `Verlaufsplan ${(p.titel || t?.titel || "Stunde").replace(/[^\p{L}\d ._-]/gu, "")}.docx`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  function drucken(p, t, bz, sachHtml) {
    let z = 0;
    const d = document.createElement("div"); d.className = "pl-druck";
    d.innerHTML = `<h1>${esc(p.titel || t?.titel || "Unterrichtsstunde")}</h1><div class="pl-d-meta">${esc(kopfzeile(p, t))}</div>
      <div class="pl-d-zwei">${p.ziele.some(Boolean) ? `<div><h2>Lernziele</h2><ul>${p.ziele.filter(Boolean).map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : ""}
      ${bz.length ? `<div><h2>Lehrplanbezug</h2><ul>${bz.map(b => `<li><b>${esc(b.kurz)}:</b> ${esc(b.titel)} <small>(${esc(b.info)})</small></li>`).join("")}</ul></div>` : ""}</div>
      <h2>Verlauf</h2><table><thead><tr><th>Zeit</th><th>Phase</th><th>Lehrkraft</th><th>Kinder</th><th>Sozialform</th><th>Medien / Material</th></tr></thead><tbody>
      ${p.phasen.map(x => { const von = z; z += +x.min || 0; return `<tr><td>${uhr(p.beginn, von)}<br><small>${x.min} Min.</small></td><td>${esc(x.phase)}</td><td>${esc(x.lehrer).replace(/\n/g, "<br>")}</td><td>${esc(x.kinder).replace(/\n/g, "<br>")}</td><td>${esc(x.sozial)}</td><td>${x.medien.map(m => esc(m.name)).join("<br>")}</td></tr>`; }).join("")}</tbody></table>
      ${p.material ? `<h2>Weiteres Material</h2><p>${esc(p.material).replace(/\n/g, "<br>")}</p>` : ""}
      ${p.sachanalyse || sachHtml ? `<h2>Sachanalyse</h2>${p.sachanalyse ? `<p>${esc(p.sachanalyse).replace(/\n/g, "<br>")}</p>` : `<div>${sachHtml}</div>`}` : ""}
      ${p.notizen ? `<h2>Notizen</h2><p>${esc(p.notizen).replace(/\n/g, "<br>")}</p>` : ""}`;
    $$(".seite-link, .quelle, button", d).forEach(x => x.remove());
    document.body.append(d); document.body.classList.add("pl-drucken");
    const weg = () => { d.remove(); document.body.classList.remove("pl-drucken"); removeEventListener("afterprint", weg); };
    addEventListener("afterprint", weg); setTimeout(() => print(), 50);
  }

  window.Planung = {
    zeige(el, id, ctx) { C = ctx; if (!C.Z.kl) fetch("daten/klassenleben.json").then(r => r.json()).then(d => { C.Z.kl ||= d; }).catch(() => { }); const p = id && fuer(id); if (id && !p) { location.replace("#/gestalten/planung"); return; } p ? editor(el, p) : uebersicht(el); },
    anzahl: () => P.length,
    liste: () => P,
  };
})();
