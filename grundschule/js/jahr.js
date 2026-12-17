/* Jahresplanung (Unterricht gestalten → Jahresplan): Schuljahr als Wochenraster mit Ferien und Feiertagen des gewählten
   Bundeslands (daten/kalender.json, aus OpenHolidays), Themen je Fach in Wochen ziehen, Termine je Woche,
   Lehrplan-Abdeckung (HE, TH, LSA). Mehrere Pläne je Klassenstufe (Parallelklassen). Gespeichert im Browser (localStorage „gsp.jahresplaene“). Plan: Etappe 4. */
(() => {
  const LS = "gsp.jahresplaene";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = { plus: ic("M12 5v14M5 12h14"), weg: ic("M6 6l12 12M18 6L6 18"), druck: ic("M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"),
    such: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), auf: ic("M7 17L17 7M9 7h8v8"), minus: ic("M5 12h14") };
  const FACH_KURZ = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };
  const PORTAL_LAND = { HE: "he", TH: "th", ST: "lsa" };
  const tag = 864e5;
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const datum = s => new Date(s + "T12:00");
  const kurz = s => { const d = datum(s); return `${d.getDate()}.${d.getMonth() + 1}.`; };
  const montag = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
  const kw = d => { const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - n); const j = new Date(Date.UTC(x.getUTCFullYear(), 0, 1)); return Math.ceil(((x - j) / tag + 1) / 7); };
  const WT = ["Mo", "Di", "Mi", "Do", "Fr"];

  let S; try { S = { einst: {}, plaene: {}, ...JSON.parse(localStorage.getItem(LS)) }; } catch { S = { einst: {}, plaene: {} }; }
  let st = 0; const speichern = () => { clearTimeout(st); st = setTimeout(() => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch { } }, 250); };
  let C, K = null, el;

  function schuljahrJetzt() { const d = new Date(); return d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1; }
  function einst() {
    const e = S.einst;
    if (!e.land) e.land = { he: "HE", th: "TH", lsa: "ST" }[C.Z.land] || "TH";
    if (!e.jahr) e.jahr = schuljahrJetzt();
    if (!e.klasse) e.klasse = "3";
    return e;
  }
  /* Mehrere Pläne je Klassenstufe (Parallelklassen 3a, 3b …): der erste Plan liegt unter „Land-Jahr-Stufe“ (wie bisher),
     weitere unter „Land-Jahr-Stufe~id“; welcher gerade offen ist, merkt sich einst.aktiv je Stufe. */
  const stufeKey = e => `${e.land}-${e.jahr}-${e.klasse}`;
  const planListe = e => { const b = stufeKey(e); return Object.keys(S.plaene).filter(k => k === b || k.startsWith(b + "~")).sort((a, c) => (S.plaene[a].t || 0) - (S.plaene[c].t || 0)); };
  const planKey = e => { const b = stufeKey(e), a = (e.aktiv ||= {})[b]; return a && S.plaene[a] ? a : (planListe(e)[0] || b); };
  const plan = e => (S.plaene[planKey(e)] ||= { eintraege: [], termine: {} });
  const planName = (e, k) => S.plaene[k]?.name || `Klasse ${e.klasse}`;
  // Namen aus dem Tafeltool (Klassenwerkzeuge) als Vorschläge, passend zur Stufe
  function tafelKlassen(e) {
    try { const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"); return (D.klassen || []).map(k => String(k.name || "").trim()).filter(n => new RegExp(`^(klasse\\s*)?${e.klasse}(\\D|$)`, "i").test(n)); } catch { return []; }
  }
  function faecher(e) { return ["mathe", "deutsch", "sachunterricht", ...(e.land === "TH" ? ["schulgarten", "werken"] : [])]; }

  /* ---------- Kalender ---------- */
  function schuljahr(e) {
    const L = K.laender[e.land]; const fer = L?.ferien || [];
    const sommer = j => fer.find(f => /Sommerferien/.test(f[2]) && f[0].startsWith(String(j)));
    const s1 = sommer(e.jahr), s2 = sommer(e.jahr + 1);
    let start = s1 ? new Date(datum(s1[1]).getTime() + tag) : new Date(e.jahr, 7, 1, 12);
    while (start.getDay() === 0 || start.getDay() === 6) start = new Date(start.getTime() + tag); // erster Schultag ist ein Werktag
    let ende = s2 ? new Date(datum(s2[0]).getTime() - tag) : new Date(e.jahr + 1, 6, 31, 12);
    while (ende.getDay() === 0 || ende.getDay() === 6) ende = new Date(ende.getTime() - tag); // letzter Schultag ist ein Werktag
    const feier = K.feiertage.filter(f => !f[2].length || f[2].includes(e.land));
    const wochen = [];
    for (let m = montag(start); m <= ende; m = new Date(m.getTime() + 7 * tag)) {
      const tage = WT.map((n, i) => {
        const d = new Date(m.getTime() + i * tag), s = iso(d);
        const ferien = fer.find(f => s >= f[0] && s <= f[1]);
        const feiertag = feier.find(f => f[0] === s);
        const ausserhalb = d < start || d > ende;
        return { s, n, ferien: ferien?.[2], feiertag: feiertag ? feiertag[1] + (feiertag[3] ? " (regional)" : "") : "", frei: !!(ferien || feiertag || ausserhalb) };
      });
      wochen.push({ mo: iso(m), kw: kw(m), tage, schultage: tage.filter(t => !t.frei).length });
    }
    return { start, ende, wochen, quelle: K.quelle, stand: K.stand };
  }

  /* ---------- Ansicht ---------- */
  function zeichne() {
    const e = einst(), p = plan(e), sj = schuljahr(e), F = faecher(e);
    const heuteMo = iso(montag(new Date()));
    const themen = new Map(C.Z.index.map(t => [t.fach + "/" + t.id, t]));
    // Ferienwochen zu Bändern zusammenfassen
    const zeilen = [];
    const erste = sj.wochen.findIndex(w => w.schultage > 0), letzte = sj.wochen.length - 1 - [...sj.wochen].reverse().findIndex(w => w.schultage > 0);
    const fer = K.laender[e.land]?.ferien || [];
    for (const w of sj.wochen.slice(erste, letzte + 1)) {
      if (w.schultage === 0) {
        const name = w.tage.find(t => t.ferien)?.ferien || w.tage.find(t => t.feiertag)?.feiertag || "schulfrei";
        const vor = zeilen[zeilen.length - 1];
        if (vor?.band && vor.name === name) vor.bis = w;
        else { const f = fer.find(x => x[2] === name && x[0] <= w.tage[4].s && x[1] >= w.mo); zeilen.push({ band: true, name, von: w, bis: w, zeit: f ? [f[0], f[1]] : null }); }
      } else zeilen.push({ w });
    }
    const schulwochen = sj.wochen.filter(w => w.schultage > 0).length;
    const planung = window.Planung?.liste?.() || [];
    const mf = F.includes(e.mFach) ? e.mFach : F[0];
    const zelle = (w, f) => {
      const hier = p.eintraege.filter(x => x.fach === f && x.woche === w.mo);
      const laeuft = p.eintraege.filter(x => x.fach === f && x.woche < w.mo && wochenZwischen(sj, x.woche, w.mo) < x.wochen);
      return `<td class="jp-z ${f === mf ? "zeige" : ""}" data-woche="${w.mo}" data-fach="${f}">
        ${laeuft.map(x => `<span class="jp-weiter" style="--f:var(--${f})" title="${esc(themen.get(x.thema)?.titel || x.text || "")}">${esc(themen.get(x.thema)?.titel || x.text || "")}</span>`).join("")}
        ${hier.map(x => { const t = themen.get(x.thema); return `<button class="jp-chip" data-id="${x.id}" style="--f:var(--${f})">${esc(t?.titel || x.text || "?")}${x.wochen > 1 ? `<small>${x.wochen} Wo.</small>` : ""}</button>`; }).join("")}
        <button class="jp-plus" data-neu aria-label="Thema hinzufügen">${IC.plus}</button></td>`;
    };
    el.innerHTML = `<div class="seite jp">
      <div class="jp-kopf">
        <label class="jp-feld"><span>Bundesland</span><select id="jpLand">${Object.entries(K.laender).sort((a, b) => a[1].name.localeCompare(b[1].name, "de")).map(([k, l]) => `<option value="${k}" ${k === e.land ? "selected" : ""}>${esc(l.name)}</option>`).join("")}</select></label>
        <label class="jp-feld"><span>Schuljahr</span><select id="jpJahr">${[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(j => `<option value="${j}" ${j === e.jahr ? "selected" : ""}>${j}/${String(j + 1).slice(2)}</option>`).join("")}</select></label>
        <label class="jp-feld"><span>Klasse</span><div class="jp-seg" id="jpKlasse">${[1, 2, 3, 4].map(k => `<button data-k="${k}" class="${String(k) === e.klasse ? "an" : ""}">${k}</button>`).join("")}</div></label>
        <div class="jp-feld"><span>Plan</span><div class="jp-seg jp-plaene" id="jpPlaene">${(() => { const l = planListe(e), ak = planKey(e); return (l.length ? l : [ak]).map(k => `<button data-p="${esc(k)}" class="${k === ak ? "an" : ""}" data-tip="${k === ak ? "Umbenennen, kopieren, löschen" : "Plan öffnen"}">${esc(planName(e, k))}</button>`).join(""); })()}<button class="jp-pneu" data-pneu data-tip="Weitere Klasse anlegen">${IC.plus}</button></div></div>
        <h2 class="jp-drucktitel">Jahresplan ${esc(planName(e, planKey(e)))} · ${e.jahr}/${String(e.jahr + 1).slice(2)}</h2>
        <div class="jp-info"><b>${schulwochen}</b> Schulwochen · ${kurz(iso(sj.start))}${sj.start.getFullYear()} – ${kurz(iso(sj.ende))}${sj.ende.getFullYear()}</div>
        <button class="jp-rund" id="jpDruck" data-tip="Drucken / PDF">${IC.druck}</button>
      </div>
      <div class="jp-seg jp-mfach" id="jpMFach">${F.map(f => `<button data-f="${f}" class="${f === mf ? "an" : ""}" style="--f:var(--${f})">${FACH_KURZ[f]}</button>`).join("")}</div>
      <div class="jp-tabelle"><table style="--n:${F.length}">
        <thead><tr><th class="jp-w">Woche</th>${F.map(f => `<th style="--f:var(--${f})" class="${f === mf ? "zeige" : ""}">${FACH_KURZ[f]}</th>`).join("")}<th class="jp-t">Termine</th></tr></thead>
        <tbody>${zeilen.map(z => z.band ? `<tr class="jp-band"><td colspan="${F.length + 2}"><b>${esc(z.name)}</b><span>${z.zeit ? (z.zeit[0] === z.zeit[1] ? kurz(z.zeit[0]) : `${kurz(z.zeit[0])} – ${kurz(z.zeit[1])}`) : `${kurz(z.von.mo)} – ${kurz(z.bis.tage[4].s)}`}</span></td></tr>` : (() => {
          const w = z.w, frei = w.tage.filter(t => t.frei && (t.ferien || t.feiertag));
          const pl = planung.filter(x => x.datum && x.datum >= w.mo && x.datum <= w.tage[4].s);
          return `<tr class="${w.mo === heuteMo ? "jetzt" : ""}">
            <td class="jp-w"><b>KW ${w.kw}</b><span>${kurz(w.mo)} – ${kurz(w.tage[4].s)}</span>
              ${frei.length ? `<i class="jp-frei" title="${esc(frei.map(t => `${t.n} ${kurz(t.s)}: ${t.feiertag || t.ferien}`).join("\n"))}">${frei.map(t => t.n).join(", ")} frei</i>` : ""}
              ${pl.length ? `<a class="jp-pl" href="#/gestalten/planung/${pl[0].id}" title="${esc(pl.map(x => x.titel || "Stunde").join("\n"))}">${pl.length} Stunde${pl.length > 1 ? "n" : ""}</a>` : ""}</td>
            ${F.map(f => zelle(w, f)).join("")}
            <td class="jp-t"><div contenteditable="plaintext-only" data-termin="${w.mo}">${esc(p.termine[w.mo] || "")}</div></td></tr>`;
        })()).join("")}</tbody></table></div>
      ${abdeckung(e, p, themen)}
      <div class="jp-quelle">Ferien und Feiertage: ${esc(sj.quelle)}, Stand ${esc(sj.stand)} · ohne bewegliche Ferientage der Schule</div>
    </div>`;
    $("#jpLand", el).onchange = ev => { e.land = ev.target.value; speichern(); zeichne(); };
    $("#jpJahr", el).onchange = ev => { e.jahr = +ev.target.value; speichern(); zeichne(); };
    $("#jpMFach", el).onclick = ev => { const b = ev.target.closest("button"); if (b) { e.mFach = b.dataset.f; speichern(); zeichne(); } };
    $("#jpKlasse", el).onclick = ev => { const b = ev.target.closest("button"); if (b) { e.klasse = b.dataset.k; speichern(); zeichne(); } };
    $("#jpPlaene", el).onclick = ev => {
      const b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.pneu !== undefined) return planNeu(b, e);
      if (b.classList.contains("an")) return planMenue(b, e);
      (e.aktiv ||= {})[stufeKey(e)] = b.dataset.p; speichern(); zeichne();
    };
    $("#jpDruck", el).onclick = () => { document.body.classList.add("jp-drucken"); const weg = () => { document.body.classList.remove("jp-drucken"); removeEventListener("afterprint", weg); }; addEventListener("afterprint", weg); setTimeout(() => print(), 50); };
    const tb = $("tbody", el);
    tb.oninput = ev => { const t = ev.target.closest("[data-termin]"); if (t) { const v = t.innerText.trim(); if (v) p.termine[t.dataset.termin] = v; else delete p.termine[t.dataset.termin]; speichern(); } };
    tb.onclick = ev => {
      const n = ev.target.closest("[data-neu]"), c = ev.target.closest(".jp-chip");
      if (n) { const z = n.closest(".jp-z"); themaWaehlen(n, e, z.dataset.fach, id => { const frei = id.startsWith("frei:"); p.eintraege.push({ id: uid(), fach: z.dataset.fach, thema: frei ? "" : id, text: frei ? id.slice(5) : "", woche: z.dataset.woche, wochen: 1 }); speichern(); zeichne(); }); }
      else if (c && !c.dataset.gezogen) chipMenue(c, p, themen);
    };
    ziehenBinden(tb, p, sj);
  }
  function wochenZwischen(sj, von, bis) { // Schulwochen zwischen zwei Montagen (Ferienwochen zählen nicht)
    return sj.wochen.filter(w => w.mo >= von && w.mo < bis && w.schultage > 0).length;
  }

  /* Lehrplan-Abdeckung: welche Lehrplanpunkte des Landes decken die eingeplanten Themen ab? */
  function abdeckung(e, p, themen) {
    const pl = PORTAL_LAND[e.land]; if (!pl) return "";
    const bloecke = faecher(e).map(f => {
      // nur Kompetenzen/Inhalte der aktuellen Fassung (keine Grundlagen, keine Leistungseinschätzung); LSA nach Doppeljahrgang
      const kl = +e.klasse, passtStufe = st => !/Grundlagen|Leistungseinsch/.test(st) && (pl !== "lsa" || (kl <= 2 ? /Schuleingang/.test(st) : /3 und 4/.test(st)));
      // eingeschaltete Fassung (Einstellungen › Länder und Lehrpläne), bei mehreren die neueste
      const an = k => window.Portal?.planAn ? Portal.planAn(pl, k) : !k.includes("~");
      const keys = [...new Set(Object.values(C.Z.knoten).filter(r => r.land === pl && r.fach === f).map(r => r.key))].filter(an);
      const key = keys.find(k => !k.includes("~")) || keys[0];
      const alle = Object.entries(C.Z.knoten).filter(([, r]) => r.land === pl && r.fach === f && r.key === key && passtStufe(r.stufe));
      if (!alle.length) return "";
      const geplant = new Set(p.eintraege.filter(x => x.fach === f).flatMap(x => themen.get(x.thema)?.lehrplan || []));
      const da = alle.filter(([id]) => geplant.has(id)), fehlt = alle.filter(([id]) => !geplant.has(id));
      const pz = Math.round(da.length / alle.length * 100);
      return `<details class="jp-ab" style="--f:var(--${f})"><summary><b>${FACH_KURZ[f]}</b><span class="jp-balken"><i style="width:${pz}%"></i></span><small>${da.length} von ${alle.length}</small></summary>
        <div class="jp-ab-liste">${fehlt.map(([id, r]) => `<a href="#/lehrplan/${r.key}/${r.land}/${r.k.id}"><b>${esc(r.k.titel)}</b><small>${esc([r.stufe, r.bereich].filter(Boolean).join(" · "))}</small></a>`).join("") || `<div class="jp-hinweis">Alles abgedeckt</div>`}</div></details>`;
    }).join("");
    return bloecke ? `<section class="jp-abdeckung"><h3>Lehrplan ${esc(C.LAENDER[pl]?.[0] || "")}: abgedeckte Punkte</h3><div class="jp-ab-raster">${bloecke}</div></section>` : "";
  }

  /* ---------- Pläne (Parallelklassen) ---------- */
  function planNeu(knopf, e) {
    const vor = plan(e), alt = planKey(e), namen = planListe(e).map(k => planName(e, k).toLowerCase());
    const vorschlag = tafelKlassen(e).filter(n => !namen.includes(n.toLowerCase()));
    pop(knopf, `<div class="pl-pop-titel">Weitere Klasse ${e.klasse}</div>
      <div class="pl-pop-neu"><input id="jpPName" placeholder="Name, z. B. ${e.klasse}b" maxlength="30"></div>
      ${vorschlag.length ? `<div class="jp-vorschlag">${vorschlag.map(n => `<button data-n="${esc(n)}">${esc(n)}</button>`).join("")}</div>` : ""}
      <div class="jp-start"><button class="an" data-art="leer">Leer</button><button data-art="kopie" ${vor.eintraege.length || Object.keys(vor.termine).length ? "" : "disabled"}>Kopie von ${esc(planName(e, alt))}</button></div>
      <button class="pl-knopf haupt jp-anlegen" data-anlegen>Anlegen</button>`, pp => {
      const i = $("#jpPName", pp); i.focus();
      const anlegen = () => {
        const name = i.value.trim(); if (!name) { i.focus(); return; }
        const b = stufeKey(e), k = S.plaene[b] ? b + "~" + uid() : b; // der erste Plan bleibt unter dem alten Schlüssel
        const kopie = $(".jp-start .an", pp).dataset.art === "kopie";
        S.plaene[k] = { name, t: Date.now(), eintraege: kopie ? vor.eintraege.map(x => ({ ...x, id: uid() })) : [], termine: kopie ? { ...vor.termine } : {} };
        (e.aktiv ||= {})[b] = k; speichern(); pp.remove(); zeichne();
      };
      i.onkeydown = ev => { if (ev.key === "Enter") anlegen(); };
      pp.onclick = ev => {
        const n = ev.target.closest("[data-n]"); if (n) { i.value = n.dataset.n; i.focus(); }
        const a = ev.target.closest("[data-art]"); if (a && !a.disabled) { $$(".jp-start button", pp).forEach(x => x.classList.toggle("an", x === a)); }
        if (ev.target.closest("[data-anlegen]")) anlegen();
      };
    });
  }
  function planMenue(knopf, e) {
    const k = planKey(e), p = plan(e), viele = planListe(e).length > 1;
    pop(knopf, `<div class="pl-pop-neu"><input id="jpPName" value="${esc(p.name || "")}" placeholder="Name, z. B. ${e.klasse}a" maxlength="30"></div>
      <button class="pl-pop-eintrag leise" data-weg>${IC.weg}<span>${viele ? "Plan löschen" : "Plan leeren"}</span></button>`, pp => {
      const i = $("#jpPName", pp); i.focus(); i.select();
      const umben = () => { const v = i.value.trim(); if (v) p.name = v; else delete p.name; speichern(); };
      i.oninput = () => { umben(); knopf.textContent = planName(e, k); const h = $(".jp-drucktitel", el); if (h) h.textContent = `Jahresplan ${planName(e, k)} · ${e.jahr}/${String(e.jahr + 1).slice(2)}`; };
      i.onkeydown = ev => { if (ev.key === "Enter") { pp.remove(); zeichne(); } };
      pp.onclick = ev => {
        const w = ev.target.closest("[data-weg]"); if (!w) return;
        if (!w.classList.contains("sicher")) { w.classList.add("sicher"); $("span", w).textContent = `Wirklich ${viele ? "löschen" : "leeren"}? Nicht rückgängig zu machen`; return; }
        if (viele) { delete S.plaene[k]; delete e.aktiv[stufeKey(e)]; } else { p.eintraege = []; p.termine = {}; }
        speichern(); pp.remove(); zeichne();
      };
    });
  }

  /* ---------- Popover ---------- */
  function pop(knopf, html, bind) {
    $(".jp-pop")?.remove();
    const p = document.createElement("div"); p.className = "pl-pop jp-pop"; p.innerHTML = html; document.body.append(p);
    const r = knopf.getBoundingClientRect(), w = p.offsetWidth;
    p.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + "px";
    p.style.top = Math.max(8, Math.min(r.bottom + 6, innerHeight - p.offsetHeight - 8)) + "px";
    const zu = ev => { if (!p.contains(ev.target) && !knopf.contains(ev.target)) { p.remove(); document.removeEventListener("pointerdown", zu, true); } };
    setTimeout(() => document.addEventListener("pointerdown", zu, true));
    p.addEventListener("keydown", ev => { if (ev.key === "Escape") { ev.stopPropagation(); p.remove(); } });
    bind(p); return p;
  }
  function themaWaehlen(knopf, e, fach, fertig) {
    const bereiche = C.FAECHER[fach]?.bereiche || [];
    const liste = C.Z.index.filter(t => t.fach === fach);
    pop(knopf, `<div class="pl-pop-titel" style="color:var(--${fach})">${FACH_KURZ[fach]}</div>
      <div class="pl-pop-such">${IC.such}<input placeholder="Thema suchen …" id="jpSuch"></div><div id="jpListe"></div>
      <div class="pl-pop-neu"><input id="jpFrei" placeholder="Eigener Eintrag, z. B. Lernstandserhebung"><button class="pl-knopf haupt" data-frei>${IC.plus}</button></div>`, pp => {
      const zeichneL = q => {
        q = q.trim().toLowerCase();
        const passt = t => !q || t.titel.toLowerCase().includes(q);
        const klasse = t => t.klassen?.includes(+e.klasse);
        $("#jpListe", pp).innerHTML = [["__kl", `Klasse ${e.klasse}`, liste.filter(t => klasse(t) && passt(t))], ...bereiche.map(([b, n]) => [b, n, liste.filter(t => t.bereich === b && passt(t))])]
          .filter(g => g[2].length).map(([b, n, l]) => `<details ${q || b === "__kl" ? "open" : ""}><summary>${esc(n)}<small>${l.length}</small></summary>${l.map(t => `<button class="pl-pop-eintrag" data-t="${t.fach}/${t.id}">${esc(t.titel)}<small>${t.klassen?.length ? "Kl. " + t.klassen.join("/") : ""}</small></button>`).join("")}</details>`).join("") || `<div class="pl-hinweis">Nichts gefunden</div>`;
      };
      zeichneL(""); const i = $("#jpSuch", pp); i.oninput = () => zeichneL(i.value); i.focus();
      const frei = () => { const v = $("#jpFrei", pp).value.trim(); if (v) { pp.remove(); fertig("frei:" + v); } };
      $("#jpFrei", pp).onkeydown = ev => { if (ev.key === "Enter") frei(); };
      pp.onclick = ev => { if (ev.target.closest("[data-frei]")) return frei(); const b = ev.target.closest("[data-t]"); if (b) { pp.remove(); fertig(b.dataset.t); } };
    });
  }
  function chipMenue(c, p, themen) {
    const x = p.eintraege.find(y => y.id === c.dataset.id), t = themen.get(x.thema);
    pop(c, `<div class="pl-pop-titel">${esc(t?.titel || x.text)}</div>
      <div class="jp-dauer"><span>Dauer</span><button data-d="-1">${IC.minus}</button><b>${x.wochen} ${x.wochen === 1 ? "Woche" : "Wochen"}</b><button data-d="1">${IC.plus}</button></div>
      ${t ? `<a class="pl-pop-eintrag leise" href="#/thema/${t.fach}/${t.id}">${IC.auf}Thema öffnen</a>` : ""}
      <button class="pl-pop-eintrag leise" data-weg>${IC.weg}Entfernen</button>`, pp => {
      pp.onclick = ev => {
        const d = ev.target.closest("[data-d]");
        if (d) { x.wochen = Math.max(1, Math.min(20, x.wochen + +d.dataset.d)); speichern(); $(".jp-dauer b", pp).textContent = `${x.wochen} ${x.wochen === 1 ? "Woche" : "Wochen"}`; zeichneLeise(); }
        if (ev.target.closest("[data-weg]")) { p.eintraege = p.eintraege.filter(y => y !== x); speichern(); pp.remove(); zeichne(); }
        if (ev.target.closest("a")) pp.remove();
      };
    });
  }
  // neu zeichnen, ohne das offene Popover zu schließen
  function zeichneLeise() { const pp = $(".jp-pop"); pp?.remove(); const y = scrollY; zeichne(); scrollTo(0, y); if (pp) document.body.append(pp); }

  /* Chips in eine andere Woche (oder ein anderes Fach-Feld derselben Spalte) ziehen */
  function ziehenBinden(tb, p, sj) {
    tb.onpointerdown = ev => {
      const c = ev.target.closest(".jp-chip"); if (!c || ev.button !== 0) return;
      const x0 = ev.clientX, y0 = ev.clientY; let geist = null, ziel = null;
      const mv = e2 => {
        if (!geist && Math.hypot(e2.clientX - x0, e2.clientY - y0) < 6) return;
        if (!geist) { geist = c.cloneNode(true); geist.classList.add("jp-geist"); document.body.append(geist); c.classList.add("weg"); c.dataset.gezogen = "1"; }
        geist.style.left = (e2.clientX - 20) + "px"; geist.style.top = (e2.clientY - 14) + "px";
        const z = document.elementsFromPoint(e2.clientX, e2.clientY).find(n => n.classList?.contains("jp-z"));
        $$(".jp-z.ziel", tb).forEach(n => n !== z && n.classList.remove("ziel"));
        ziel = z && z.dataset.fach === p.eintraege.find(y => y.id === c.dataset.id)?.fach ? z : null; ziel?.classList.add("ziel");
      };
      const up = () => {
        removeEventListener("pointermove", mv); removeEventListener("pointerup", up);
        if (!geist) return;
        geist.remove();
        if (ziel) { p.eintraege.find(y => y.id === c.dataset.id).woche = ziel.dataset.woche; speichern(); }
        setTimeout(zeichne);
      };
      addEventListener("pointermove", mv); addEventListener("pointerup", up);
    };
  }

  window.Jahresplan = {
    async zeige(ziel, ctx) {
      C = ctx; el = ziel;
      if (!K) { try { K = await fetch("daten/kalender.json").then(r => r.json()); } catch { el.innerHTML = `<div class="seite leer">Der Ferienkalender konnte nicht geladen werden.</div>`; return; } }
      zeichne();
    },
  };
})();
