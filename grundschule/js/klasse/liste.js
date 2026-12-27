/* Klassenwerkzeug Klassenliste: Klassen, Vornamen, Niveaus 1–5 (je Spalte, standardmäßig verdeckt), heute abwesend, Regeln,
   feste Einteilung (Gruppe je Kind, ebenfalls verdeckt – „Zufällig“ im Werkzeug Gruppen ergibt dann genau diese Gruppen).
   Alles bleibt im Browser dieses Geräts. Sichern/Laden als Datei; Laden legt immer eine neue Klasse an. */
(() => {
  const { D, $, $$, ic, esc, uid, speichern, klasse, klasseAnlegen, weg, wegSetzen, niveau } = KL;
  const DRUCK = "M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z";
  let el, auge = false, regelTyp = "nein";

  function aufraeumen(k, id) {
    k.regeln = k.regeln.filter(r => r.a !== id && r.b !== id);
    if (k.fest?.g) delete k.fest.g[id];
    k.gezogen = k.gezogen.filter(x => x !== id);
    KL.sitz?.kindWeg(k, id);
    if (k.aktuell) k.aktuell.gruppen = k.aktuell.gruppen.map(g => g.filter(x => x !== id)).filter(g => g.length);
    (k.teams || []).forEach(t => t.gruppen = t.gruppen.map(g => g.filter(x => x !== id)).filter(g => g.length));
  }
  /* Eingefügte Namen: je Zeile ein Kind; „Nachname, Vorname“ und Tabellenzeilen werden erkannt, Nummern und Aufzählungszeichen fallen weg.
     Nur wenn alles in einer Zeile steht, trennen Komma und Strichpunkt mehrere Kinder. Der Nachname wird nicht gespeichert. */
  const rein = s => s.replace(/^[\s"]*(?:(?:[-–—*•·‣◦▪○●☐□]|\d{1,3}\s*[.):]|\d{1,3}(?=\s))\s*)*/, "").replace(/["\s]+$/, "").replace(/\s+/g, " ");
  function zerlegen(text) {
    const zeilen = text.split(/\r?\n/).filter(z => z.trim()), nur = vor => ({ vor, nach: "" });
    if (zeilen.length === 1 && !zeilen[0].includes("\t")) return zeilen[0].split(/[,;]/).map(rein).filter(Boolean).map(nur);
    let iVor = 1, iNach = 0;
    return zeilen.flatMap((z, nr) => {
      const tab = z.includes("\t"), t = z.split(tab ? "\t" : /[,;]/).map(rein).filter(c => c && !/^(\d.*|[mwd])$/i.test(c));
      if (!nr && t.some(c => /^(vorname|nachname|familienname)$/i.test(c))) { // Kopfzeile bestimmt die Reihenfolge
        iVor = Math.max(0, t.findIndex(c => /^vorname$/i.test(c))); iNach = t.findIndex(c => /name$/i.test(c) && !/^vorname$/i.test(c)); return [];
      }
      if (t.length < 2 || (!tab && t.length > 2)) return t.map(nur);
      return [{ vor: t[iVor] || t[0], nach: t[iNach] || "" }];
    });
  }
  /* Wer schon in der Klasse ist, kommt nicht noch einmal dazu. Gleiche Vornamen bleiben erhalten und werden unterscheidbar: „Leon M.“, sonst „Leon 2“. */
  function hinzu(k, text) {
    const L = s => s.toLowerCase(), liste = zerlegen(text), frei = new Set(k.kinder), neu = [], schon = [];
    const passt = (c, e) => {
      const n = L(c.name), v = L(e.vor); if (n === v) return 2; if (!n.startsWith(v + " ")) return 0;
      const rest = n.slice(v.length + 1); if (/^\d+$/.test(rest)) return 1;
      return !/^\p{L}{1,3}\.$/u.test(rest) ? 0 : !e.nach ? 1 : L(e.nach).startsWith(rest.slice(0, -1)) ? 3 : 0;
    };
    for (const stufe of [3, 2, 1]) for (const e of liste) { const c = !e.da && [...frei].find(c => passt(c, e) === stufe); if (c) { e.da = c; frei.delete(c); } }
    const namen = new Set(k.kinder.map(c => L(c.name)));
    for (const e of liste) {
      if (e.da) { schon.push(e.da.name); continue; }
      const gleiche = liste.filter(x => L(x.vor) === L(e.vor)), mehrfach = gleiche.length > 1 || k.kinder.some(c => passt(c, { vor: e.vor, nach: "" }));
      let name = e.vor;
      if (mehrfach && e.nach) {
        let l = 1; while (l < 3 && gleiche.some(x => x !== e && x.nach && L(x.nach) !== L(e.nach) && L(x.nach).startsWith(L(e.nach.slice(0, l))))) l++;
        name = `${e.vor} ${e.nach.slice(0, l)}.`;
      }
      const basis = name; for (let i = 2; namen.has(L(name)); i++) name = `${basis.replace(/\.$/, "")} ${i}`;
      namen.add(L(name)); const c = { id: uid(), name, n: {} }; k.kinder.push(c); neu.push({ c, vor: L(e.vor) });
    }
    if (neu.length) speichern();
    melden(k, neu, schon);
  }
  function melden(k, neu, schon) {
    const kurz = l => l.slice(0, 6).join(", ") + (l.length > 6 ? ` und ${l.length - 6} weitere` : "");
    const vornamen = new Set(neu.map(x => x.vor));
    const doppelt = k.kinder.map(c => c.name).filter(n => [...vornamen].some(v => { const l = n.toLowerCase(); return (l === v || l.startsWith(v + " ")) && k.kinder.filter(c => { const m = c.name.toLowerCase(); return m === v || m.startsWith(v + " "); }).length > 1; }));
    const teile = [];
    if (schon.length) teile.push(schon.length === 1 && !neu.length ? `${schon[0]} ist schon in der Liste. Zweites Kind? Schreib z. B. „${schon[0]} K.“` : `Schon in der Liste: ${kurz(schon)}`);
    if (doppelt.length) teile.push(`Gleicher Vorname: ${kurz(doppelt)}`);
    if (!teile.length) return;
    $(".ab-meldung")?.remove();
    const m = document.createElement("div"); m.className = "ab-meldung kw-li-meldung"; m.setAttribute("role", "status"); m.textContent = teile.join(" · ");
    document.body.append(m); setTimeout(() => m.remove(), 6000);
  }
  /* Kind entfernen, mit „Rückgängig“: Platz in der Liste, Regeln, Gruppen und Sitzplätze kommen zurück */
  const BETROFFEN = ["regeln", "fest", "gezogen", "sitz", "aktuell", "teams"];
  function entfernen(k, c) {
    const stelle = k.kinder.indexOf(c), alt = structuredClone(Object.fromEntries(BETROFFEN.map(f => [f, k[f]])));
    k.kinder = k.kinder.filter(x => x !== c); aufraeumen(k, c.id); speichern(); zeichne();
    ABFrage.rueckgaengig(`${c.name} entfernt`, () => {
      if (k.kinder.some(x => x.id === c.id)) return;
      k.kinder.splice(stelle, 0, c); for (const f of BETROFFEN) if (alt[f] !== undefined) k[f] = alt[f];
      speichern(); if (el) zeichne();
    });
  }

  /* ---------- Namens- und Abhakliste drucken: A4 hoch, Namen und leere Spalten ---------- */
  const SPALTEN = 6;
  function druckPop(knopf, k) {
    const e = KL.einst("liste", { titel: "", koepfe: [] });
    KL.pop(knopf, `<div class="kw-pop-titel">Namensliste drucken</div><div class="kw-pop-neu"><input data-titel placeholder="Titel, z. B. Wandertag" maxlength="50" value="${esc(e.titel)}" aria-label="Titel"></div>
      <div class="kw-li-koepfe">${Array.from({ length: SPALTEN }, (_, i) => `<input data-i="${i}" maxlength="14" value="${esc(e.koepfe[i] || "")}" placeholder="Spalte ${i + 1}" aria-label="Überschrift Spalte ${i + 1}">`).join("")}</div>
      <button class="kw-knopf haupt" data-los>${ic(DRUCK)}Drucken</button>`, p => {
      p.oninput = ev => { const t = ev.target; if (t.dataset.titel != null) e.titel = t.value; else e.koepfe = $$("[data-i]", p).map(x => x.value); speichern(); };
      const los = () => { p.remove(); drucken(k, e); };
      $("[data-los]", p).onclick = los; p.onkeydown = ev => { if (ev.key === "Enter" && ev.target.matches("input")) los(); };
    });
  }
  function druckHtml(k, e) {
    const kl = /^klasse\b/i.test(k.name) ? k.name : "Klasse " + k.name, titel = [kl, e.titel.trim()].filter(Boolean).join(" · ");
    const leer = "<td></td>".repeat(SPALTEN);
    return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><base href="${esc(new URL(".", location.href).href)}"><title>${esc(titel)}</title><style>@font-face{font-family:Andika;src:url(fonts/andika-latin-400-normal.woff2)}@font-face{font-family:Nunito;font-weight:800;src:url(fonts/nunito-latin-800-normal.woff2)}
@page{size:A4 portrait;margin:12mm 14mm}html,body{margin:0}body{font-family:Andika,sans-serif;color:#111}h1{margin:0 0 5mm;font:800 15pt Nunito,sans-serif;text-align:left}
table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:.25mm solid #555;height:7.6mm;padding:0 2mm;font-size:11.5pt;font-weight:400;text-align:left;overflow:hidden;white-space:nowrap}
thead th{font:800 9pt Nunito,sans-serif;height:9mm;white-space:normal;overflow-wrap:anywhere;vertical-align:bottom;padding-bottom:1mm}.nr{width:9mm;text-align:right}.n{width:48mm}tr{break-inside:avoid}</style></head><body><h1>${esc(titel)}</h1>
<table><thead><tr><th class="nr"></th><th class="n">Name</th>${Array.from({ length: SPALTEN }, (_, i) => `<th>${esc(e.koepfe[i] || "")}</th>`).join("")}</tr></thead><tbody>${k.kinder.map((c, i) => `<tr><td class="nr">${i + 1}</td><td class="n">${esc(c.name)}</td>${leer}</tr>`).join("")}</tbody></table></body></html>`;
  }
  function drucken(k, e) {
    const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0"; f.srcdoc = druckHtml(k, e);
    f.onload = async () => { const w = f.contentWindow; try { await f.contentDocument.fonts?.ready; } catch { } const alt = document.title; document.title = f.contentDocument.title; try { w.focus(); w.print(); } finally { document.title = alt; } setTimeout(() => f.remove(), 60000); };
    document.body.append(f);
  }

  /* nach dem Aufrücken: wer nicht mehr zum Bereich der Klasse passt (nur gemischte Klasse, nur dezent; nichts wird umgestellt) */
  const jgHinweis = (c, jg) => { const j = KL.jahrgang(c); return !j || jg.includes(j) ? "" : j === 5 ? `<i class="kw-jg-aus" data-tip="Weitere Schule – nur von Hand entfernen">weiter</i>` : `<i class="kw-jg-aus" data-tip="Jahrgang ${j} – gehört nicht mehr zum Bereich dieser Klasse">${j}</i>`; };
  function sichern(k) {
    const daten = { art: "klassenliste", version: 2, klasse: { name: k.name, kinder: k.kinder, spalten: k.spalten, regeln: k.regeln, teams: k.teams || [], fest: k.fest || null, sitz: k.sitz || null, einst: k.einst || {}, ablauf: { raster: k.ablauf?.raster, vorlagen: k.ablauf?.vorlagen || {} } } };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(daten, null, 1)], { type: "application/json" }));
    a.download = `Klasse ${k.name}.json`.replace(/[^\p{L}\d ._-]/gu, ""); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function laden(datei) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result), q = LPPruefen.wert("gsp.klassenwerkzeuge", d.klasse || d);
        if (!Array.isArray(q.kinder)) throw 0;
        const k = klasseAnlegen(q.name ? `${q.name}` : "Geladene Klasse");
        if (D.klassen.some(x => x !== k && x.name === k.name)) k.name += " (geladen)";
        Object.assign(k, { kinder: q.kinder, spalten: Array.isArray(q.spalten) && q.spalten.length ? q.spalten : k.spalten, regeln: Array.isArray(q.regeln) ? q.regeln : [], teams: Array.isArray(q.teams) ? q.teams : [], fest: q.fest && typeof q.fest === "object" ? q.fest : undefined });
        k.kinder.forEach(c => Schuljahr.bereinige(c));
        const sitz = KL.sitzPruefen(q.sitz); if (sitz) k.sitz = sitz;
        // ab Version 2 reisen Einstellungen (Ampel, Timer …) und Tagesplan mit
        if (q.einst && typeof q.einst === "object") k.einst = q.einst;
        if (q.ablauf?.vorlagen) k.ablauf = { raster: q.ablauf.raster || k.ablauf.raster, vorlagen: q.ablauf.vorlagen, tage: {}, v2: true };
        speichern(); KL.neu();
      } catch { alert("Die Datei ist keine Klassenliste."); }
    };
    r.readAsText(datei);
  }

  function zeichne() {
    let k = klasse();
    if (!k) {
      el.innerHTML = `<div class="kw-leer">${ic("M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6")}
        <b>Noch keine Klasse</b><div class="kw-l-neu"><input id="kwKlName" placeholder="Name der Klasse, z. B. 4b"><button class="kw-knopf haupt" id="kwKlAn">${ic("M12 5v14M5 12h14")}Anlegen</button></div>
        <button class="kw-knopf leise" id="kwKlLaden">${ic("M12 19V7M7 12l5-5 5 5M5 3h14")}Klassenliste laden</button><input type="file" accept=".json,application/json" id="kwKlDatei" hidden></div>`;
      const an = () => { klasseAnlegen($("#kwKlName", el).value.trim() || "Meine Klasse"); KL.neu(); };
      $("#kwKlAn", el).onclick = an; $("#kwKlName", el).onkeydown = e => { if (e.key === "Enter") an(); };
      $("#kwKlLaden", el).onclick = () => $("#kwKlDatei", el).click();
      $("#kwKlDatei", el).onchange = e => e.target.files[0] && laden(e.target.files[0]);
      $("#kwKlName", el).focus();
      return;
    }
    const w = weg(k), sp = k.spalten, jg = auge ? KL.jahrgaenge(k) : [], jgAn = jg.length > 1;
    const nameV = new Map(k.kinder.map(c => [c.id, c.name]));
    /* feste Einteilung: Gruppennummer je Kind; zur Auswahl stehen die vergebenen Nummern und eine neue */
    const fg = k.fest?.g || {}, fest = [...new Set(k.kinder.map(c => fg[c.id]).filter(Boolean))].sort((a, b) => a - b).map(g => [g, k.kinder.filter(c => fg[c.id] === g).map(c => c.id)]);
    const grMax = Math.min(15, Math.max(1, ...fest.map(x => x[0])) + 1);
    const grWahl = c => `<option value="">–</option>` + Array.from({ length: grMax }, (_, i) => `<option value="${i + 1}" ${fg[c.id] === i + 1 ? "selected" : ""}>${i + 1}</option>`).join("");
    el.innerHTML = `<div class="kw-liste">
      <div class="kw-li-kopf">
        <div class="kw-li-klassen">${D.klassen.map(x => `<button class="kw-li-klasse ${x === k ? "an" : ""}" data-k="${esc(x.id)}">${esc(x.name)}<small>${x.kinder.length}</small></button>`).join("")}
          <button class="kw-rund" id="kwLiNeuK" data-tip="Neue Klasse">${ic("M12 5v14M5 12h14")}</button></div>
        <div class="kw-li-werkz">
          <button class="kw-knopf ${auge ? "an" : ""}" id="kwLiAuge">${ic(auge ? KL.AUGE : KL.AUGE_ZU)}${auge ? "Niveaus und Gruppen ausblenden" : "Niveaus und Gruppen zeigen"}</button>
          ${k.kinder.length ? `<button class="kw-rund" id="kwLiDruck" data-tip="Namensliste drucken" aria-label="Namensliste drucken">${ic(DRUCK)}</button>` : ""}
          <button class="kw-rund" id="kwLiUmb" data-tip="Klasse umbenennen">${ic("M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4")}</button>
          <button class="kw-rund" id="kwLiSichern" data-tip="Als Datei sichern">${ic("M12 4v12M7 11l5 5 5-5M5 21h14")}</button>
          <button class="kw-rund" id="kwLiLaden" data-tip="Datei laden (neue Klasse)">${ic("M12 20V8M7 13l5-5 5 5M5 3h14")}</button>
          <button class="kw-rund" id="kwLiLoesch" data-tip="Klasse löschen">${ic("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3")}</button>
          <span class="kw-li-geraet" data-tip="Die Klassenliste bleibt nur auf diesem Gerät">${ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')}</span>
          <input type="file" accept=".json,application/json" id="kwLiDatei" hidden>
        </div>
      </div>
      <div class="kw-li-raster">
        <section class="kw-li-kinder">
          <table class="${auge ? "" : "gitter"}"><thead><tr><th class="name">${k.kinder.length} Kinder${w.size ? ` · ${w.size} heute nicht da` : ""} <button class="kw-mini" id="kwLiSort" data-tip="Nach Namen sortieren">A–Z</button></th>
            ${auge ? sp.map(s => `<th class="niv"><button class="kw-li-spalte" data-sp="${esc(s.id)}" data-tip="Umbenennen oder entfernen">${esc(s.name)}</button></th>`).join("") + `<th class="niv-plus"><button class="kw-mini" id="kwLiSpNeu" data-tip="Niveau-Spalte hinzufügen, z. B. Mathe">${ic("M12 5v14M5 12h14")}</button></th><th class="gr">Gruppe</th>${jgAn ? `<th class="jg">Jahrgang</th>` : ""}` : ""}
            <th class="da">Heute da</th><th></th></tr></thead>
          <tbody>${k.kinder.map(c => `<tr data-id="${esc(c.id)}" class="${w.has(c.id) ? "fehlt" : ""}${jgAn && KL.jahrgang(c) === 5 ? " weiter" : ""}">
            <td class="name"><span contenteditable="plaintext-only" spellcheck="false" data-name>${esc(c.name)}</span></td>
            ${auge ? sp.map(s => `<td class="niv"><div class="kw-punkte${c.n?.[s.id] == null ? " offen" : ""}" data-sp="${esc(s.id)}">${[1, 2, 3, 4, 5].map(v => `<button data-v="${v}" class="${v <= niveau(c, s.id) ? "an" : ""}" aria-label="Niveau ${v}"></button>`).join("")}${c.n?.[s.id] == null ? `<i class="kw-std" data-tip="noch nicht eingestellt">?</i>` : ""}</div></td>`).join("") + `<td></td><td class="gr"><select data-gr aria-label="Feste Gruppe">${grWahl(c)}</select></td>${jgAn ? `<td class="jg"><div class="kw-seg klein" data-jg>${jg.map(n => `<button data-j="${n}" class="${KL.jahrgang(c) === n ? "an" : ""}">${n}</button>`).join("")}</div>${jgHinweis(c, jg)}</td>` : ""}` : ""}
            <td class="da"><label class="kw-schalter" data-tip="Heute da"><input type="checkbox" ${w.has(c.id) ? "" : "checked"} data-da><span></span></label></td>
            <td><button class="kw-mini" data-weg data-tip="Entfernen">${ic("M6 6l12 12M18 6L6 18")}</button></td></tr>`).join("")}</tbody></table>
          <div class="kw-li-hinzu">
            <input id="kwLiName" placeholder="Vorname hinzufügen …" autocomplete="off">
            <button class="kw-knopf" id="kwLiMehrere">${ic("M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1")}Mehrere einfügen</button>
          </div>
        </section>
        <section class="kw-li-regeln">
          <h3>Regeln für Gruppen</h3>
          <div class="kw-li-regelliste">${k.regeln.map((r, i) => `<div class="kw-li-regel ${esc(r.typ)}"><span>${esc(nameV.get(r.a))}</span><i>${r.typ === "nein" ? "nicht mit" : "mit"}</i><span>${esc(nameV.get(r.b))}</span><button class="kw-mini" data-rweg="${i}" data-tip="Entfernen">${ic("M6 6l12 12M18 6L6 18")}</button></div>`).join("") || `<div class="kw-li-leer">Noch keine</div>`}</div>
          ${k.kinder.length > 1 ? `<div class="kw-li-regelneu">
            <select id="kwRA">${k.kinder.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select>
            <div class="kw-seg klein" id="kwRTyp"><button data-t="nein" class="${regelTyp === "nein" ? "an" : ""}">nicht mit</button><button data-t="ja" class="${regelTyp === "ja" ? "an" : ""}">mit</button></div>
            <select id="kwRB">${k.kinder.map((c, i) => `<option value="${esc(c.id)}" ${i === 1 ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
            <button class="kw-knopf haupt" id="kwRNeu">${ic("M12 5v14M5 12h14")}Regel</button></div>` : ""}
          <h3 class="kw-li-fest-t">Feste Einteilung</h3>
          <label class="kw-pop-schalter"><input type="checkbox" id="kwFestAn" ${k.fest?.an ? "checked" : ""}><span></span>„Zufällig“ ergibt immer diese Gruppen</label>
          ${auge ? (fest.length ? `<div class="kw-li-fest">${fest.map(([g, ids]) => `<div><b>${g}</b>${ids.map(id => esc(nameV.get(id))).join(", ")}</div>`).join("")}</div>` : `<div class="kw-li-leer">In der Spalte „Gruppe“ festlegen.</div>`)
            : `<div class="kw-li-leer">${fest.length ? `${fest.length} Gruppen festgelegt (verdeckt)` : "Noch keine – mit „Niveaus und Gruppen zeigen“ festlegen."}</div>`}
        </section>
      </div></div>`;

    /* Klassen */
    $(".kw-li-klassen", el).onclick = e => { const b = e.target.closest("[data-k]"); if (b) KL.klasseWechseln(b.dataset.k); };
    $("#kwLiNeuK", el).onclick = ev => KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Neue Klasse</div><div class="kw-pop-neu"><input id="kwPName" placeholder="z. B. 3a"><button class="kw-knopf haupt" data-ok>Anlegen</button></div>`, p => {
      const ok = () => { klasseAnlegen($("#kwPName", p).value.trim() || "Neue Klasse"); p.remove(); KL.neu(); };
      $("[data-ok]", p).onclick = ok; $("#kwPName", p).onkeydown = e => { if (e.key === "Enter") ok(); }; $("#kwPName", p).focus();
    });
    $("#kwLiUmb", el).onclick = ev => KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Klasse umbenennen</div><div class="kw-pop-neu"><input id="kwPName" value="${esc(k.name)}"><button class="kw-knopf haupt" data-ok>OK</button></div>`, p => {
      const ok = () => { k.name = $("#kwPName", p).value.trim() || k.name; speichern(); p.remove(); KL.neu(); };
      $("[data-ok]", p).onclick = ok; $("#kwPName", p).onkeydown = e => { if (e.key === "Enter") ok(); }; $("#kwPName", p).select();
    });
    $("#kwLiLoesch", el).onclick = ev => KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Klasse „${esc(k.name)}“ löschen?</div><div class="kw-pop-text">Alle Namen, Niveaus, Regeln, Teams, Sitzpläne, Einstellungen und der Tagesplan dieser Klasse kommen für 30 Tage in den Papierkorb (Einstellungen › Papierkorb) und werden dann gelöscht.</div><button class="kw-knopf gefahr" data-ok>${ic("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3")}Löschen</button>`, p => {
      $("[data-ok]", p).onclick = () => { Papierkorb.hinein("tafelklasse", k.name, { e: k }).then(da => { if (!da) return; D.klassen = D.klassen.filter(x => x.id !== k.id); D.aktiv = D.klassen[0]?.id || null; speichern(); p.remove(); KL.neu(); }); };
    });
    $("#kwLiDruck", el)?.addEventListener("click", ev => druckPop(ev.currentTarget, k));
    $("#kwLiSichern", el).onclick = () => sichern(k);
    $("#kwLiLaden", el).onclick = () => $("#kwLiDatei", el).click();
    $("#kwLiDatei", el).onchange = e => e.target.files[0] && laden(e.target.files[0]);

    /* Kinder */
    const tb = $("tbody", el);
    tb.onclick = e => {
      const tr = e.target.closest("tr"); if (!tr) return;
      const c = k.kinder.find(x => x.id === tr.dataset.id);
      const jb = e.target.closest("[data-jg] button");
      if (jb) { const n = +jb.dataset.j; if (KL.jahrgang(c) === n) Schuljahr.loesche(c); else Schuljahr.setze(c, n); speichern(); zeichne(); return; }
      const p = e.target.closest(".kw-punkte button");
      if (p) { c.n = { ...(c.n || {}), [p.parentElement.dataset.sp]: +p.dataset.v }; speichern(); zeichne(); return; }
      if (e.target.closest("[data-weg]")) entfernen(k, c);
    };
    tb.onchange = e => {
      if (e.target.matches("[data-da]")) { const id = e.target.closest("tr").dataset.id; wegSetzen(id, !e.target.checked, k); zeichne(); }
      if (e.target.matches("[data-gr]")) {
        const id = e.target.closest("tr").dataset.id, v = +e.target.value;
        k.fest = { an: k.fest?.an ?? true, g: { ...(k.fest?.g || {}) } };
        if (v) k.fest.g[id] = v; else delete k.fest.g[id];
        speichern(); zeichne();
      }
    };
    $("#kwFestAn", el).onchange = e => { k.fest = { g: {}, ...(k.fest || {}), an: e.target.checked }; speichern(); };
    $$("[data-name]", tb).forEach(s => {
      s.onblur = () => { const c = k.kinder.find(x => x.id === s.closest("tr").dataset.id); const v = s.innerText.trim(); if (v) { c.name = v; speichern(); } else s.textContent = c.name; };
      s.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); s.blur(); } if (e.key === "Escape") { e.stopPropagation(); s.blur(); } };
    });
    $("#kwLiSort", el).onclick = () => { k.kinder.sort((a, b) => a.name.localeCompare(b.name, "de")); speichern(); zeichne(); };
    $("#kwLiAuge", el).onclick = () => { auge = !auge; zeichne(); };
    const ni = $("#kwLiName", el);
    ni.onkeydown = e => { if (e.key === "Enter" && ni.value.trim()) { hinzu(k, ni.value); zeichne(); $("#kwLiName", el).focus(); } };
    $("#kwLiMehrere", el).onclick = ev => KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Namen einfügen</div><textarea id="kwPNamen" rows="9" placeholder="Ein Vorname pro Zeile"></textarea><button class="kw-knopf haupt" data-ok>${ic("M12 5v14M5 12h14")}Hinzufügen</button>`, p => {
      $("#kwPNamen", p).focus();
      $("[data-ok]", p).onclick = () => { hinzu(k, $("#kwPNamen", p).value); p.remove(); zeichne(); };
    });
    $("#kwLiSpNeu", el)?.addEventListener("click", ev => KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Niveau-Spalte</div><div class="kw-pop-neu"><input id="kwPName" placeholder="z. B. Mathe"><button class="kw-knopf haupt" data-ok>OK</button></div>`, p => {
      const ok = () => { const n = $("#kwPName", p).value.trim(); if (n) { k.spalten.push({ id: uid(), name: n }); auge = true; speichern(); } p.remove(); zeichne(); };
      $("[data-ok]", p).onclick = ok; $("#kwPName", p).onkeydown = e => { if (e.key === "Enter") ok(); }; $("#kwPName", p).focus();
    }));
    $$(".kw-li-spalte", el).forEach(b => b.onclick = ev => {
      const s = k.spalten.find(x => x.id === b.dataset.sp);
      KL.pop(ev.currentTarget, `<div class="kw-pop-titel">Spalte</div><div class="kw-pop-neu"><input id="kwPName" value="${esc(s.name)}"><button class="kw-knopf haupt" data-ok>OK</button></div>${s.id !== "allg" ? `<button class="kw-pop-eintrag gefahr" data-weg>${ic("M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3")}Spalte entfernen</button>` : ""}`, p => {
        const ok = () => { s.name = $("#kwPName", p).value.trim() || s.name; speichern(); p.remove(); zeichne(); };
        $("[data-ok]", p).onclick = ok; $("#kwPName", p).onkeydown = e => { if (e.key === "Enter") ok(); };
        $("[data-weg]", p)?.addEventListener("click", () => { k.spalten = k.spalten.filter(x => x !== s); k.kinder.forEach(c => { if (c.n) delete c.n[s.id]; }); speichern(); p.remove(); zeichne(); });
      });
    });

    /* Regeln */
    $("#kwRTyp", el)?.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; regelTyp = b.dataset.t; $$("#kwRTyp button", el).forEach(x => x.classList.toggle("an", x === b)); });
    $("#kwRNeu", el)?.addEventListener("click", () => {
      const a = $("#kwRA", el).value, b = $("#kwRB", el).value;
      if (a === b) return;
      k.regeln = k.regeln.filter(r => !((r.a === a && r.b === b) || (r.a === b && r.b === a)));
      k.regeln.push({ typ: regelTyp, a, b }); speichern(); zeichne();
    });
    $(".kw-li-regelliste", el).onclick = e => { const b = e.target.closest("[data-rweg]"); if (b) { k.regeln.splice(+b.dataset.rweg, 1); speichern(); zeichne(); } };
  }

  KL.werkzeug("liste", {
    name: "Klassenliste", ic: "M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1",
    zeige(seite) { el = seite; auge = false; zeichne(); },
    weg() { el = null; },
  });
})();
