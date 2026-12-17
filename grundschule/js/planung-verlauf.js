/* Stundenplanung · Verlauf (Artikulationstabelle)
   Zeitleiste zum Ziehen, Sozialform getrennt von Methode (Handlungsmuster) und Raum, Vorlagen für die Artikulation,
   wählbare Spalten; liefert die Tabelle auch für Word, PDF und Entwurf (artikulation()).

   Begriffe (Meyer, Unterrichtsmethoden I): Sozialformen „regeln die Beziehungsstruktur des Unterrichts“ – es gibt vier:
   Klassenunterricht (hier „Plenum“), Gruppen-, Partner- und Einzelarbeit. Unterrichtsgespräch, Lehrervortrag, Kreisgespräch,
   Experiment usw. sind Handlungsmuster (Methoden); Sitzkreis, Kinositz, Tischgruppen sind Raum- bzw. Sitzordnungen;
   Stationenlernen, Wochenplan, Freiarbeit sind Lernarrangements (Meyer: Grundformen). */
(() => {
  const L = () => window.PL;
  const SOZ = [["kl", "Plenum", "Plenum", "Klassenunterricht – die ganze Klasse gemeinsam"], ["ea", "Einzelarbeit", "EA"], ["pa", "Partnerarbeit", "PA"], ["ga", "Gruppenarbeit", "GA"]];
  const SOZ_NAME = Object.fromEntries(SOZ.map(([k, n]) => [k, n])), SOZ_KURZ = Object.fromEntries(SOZ.map(([k, , s]) => [k, s]));
  const ORTE = ["Sitzkreis", "Halbkreis", "Kinositz", "am Platz", "Tischgruppen", "an Stationen", "draußen"];

  /* Methoden (Handlungsmuster und Lernformen): [Name, kurze Beschreibung, vorgeschlagene Sozialform(en), Raum] */
  const METHODEN = [
    ["Darbieten", [
      ["Lehrervortrag", "Lehrkraft erklärt oder informiert zusammenhängend", ["kl"]],
      ["Erzählen", "Lehrkraft erzählt eine Geschichte oder Situation", ["kl"]],
      ["Vorlesen", "Text oder Bilderbuch vorlesen", ["kl"]],
      ["Vormachen", "Vorgehen, Handgriff oder Versuch zeigen", ["kl"]],
      ["Präsentation", "Kinder stellen ihre Ergebnisse vor", ["kl"]]]],
    ["Gespräch", [
      ["Unterrichtsgespräch", "von der Lehrkraft gelenktes Gespräch", ["kl"]],
      ["Kreisgespräch", "Kinder sprechen im Kreis miteinander", ["kl"], "Sitzkreis"],
      ["Erzählkreis", "Kinder erzählen reihum", ["kl"], "Sitzkreis"],
      ["Stummer Impuls", "Bild, Gegenstand oder Wort wortlos zeigen", ["kl"]],
      ["Brainstorming", "Ideen sammeln, zunächst ohne Bewertung", ["kl"]],
      ["Blitzlicht", "jedes Kind äußert sich kurz in einem Satz", ["kl"], "Sitzkreis"],
      ["Mathekonferenz", "Kinder vergleichen und besprechen ihre Lösungswege", ["ga"]]]],
    ["Selbsttätig arbeiten", [
      ["Aufgaben bearbeiten", "Arbeitsblatt, Buch oder Heft", ["ea"]],
      ["Versuch", "vermuten, ausprobieren, beobachten, auswerten", ["ga"]],
      ["Beobachten", "Lebewesen, Dinge oder Vorgänge genau betrachten", []],
      ["Erkunden", "Ort, Gegenstand oder Material untersuchen", []],
      ["Recherche", "Informationen in Büchern oder Medien suchen", []],
      ["Textarbeit", "Text lesen und erschließen", ["ea"]],
      ["Schreiben", "eigenen Text verfassen", ["ea"]],
      ["Zeichnen und Gestalten", "", []],
      ["Bauen und Werken", "", []],
      ["Lernspiel", "Inhalte spielerisch üben", []],
      ["Rollenspiel", "Situation darstellen und nachspielen", ["ga"]]]],
    ["Kooperative Lernformen", [
      ["Think-Pair-Share", "allein nachdenken, mit Partner austauschen, in der Klasse vorstellen", ["ea", "pa", "kl"]],
      ["Lerntempoduett", "wer fertig ist, tauscht sich mit dem nächsten fertigen Kind aus", ["ea", "pa"]],
      ["Partnerinterview", "sich gegenseitig befragen", ["pa"]],
      ["Kugellager", "Innen- und Außenkreis, Gesprächspartner wechseln", ["pa"]],
      ["Placemat", "erst allein ins eigene Feld, dann in der Mitte einigen", ["ea", "ga"]],
      ["Gruppenpuzzle", "Expertengruppen erarbeiten Teile, Stammgruppen setzen zusammen", ["ga"]],
      ["Galeriegang", "Gruppen betrachten nacheinander die Ergebnisse der anderen", ["ga"]]]],
    ["Offene Lernformen", [
      ["Stationenlernen", "selbstständig an verschiedenen Stationen", [], "an Stationen"],
      ["Lernwerkstatt", "Auswahl aus bereitgestelltem Material", []],
      ["Wochenplan", "Pflicht- und Wahlaufgaben im eigenen Tempo", []],
      ["Freiarbeit", "Aufgabe, Material und Tempo frei gewählt", []]]],
    ["Sichern und Üben", [
      ["Tafelbild entwickeln", "Ergebnisse gemeinsam an der Tafel festhalten", ["kl"]],
      ["Hefteintrag", "Ergebnis ins Heft übernehmen", ["ea"]],
      ["Selbstkontrolle", "Ergebnisse mit der Lösung vergleichen", ["ea"]],
      ["Partnerkontrolle", "Ergebnisse gegenseitig prüfen", ["pa"]]]],
    ["Reflexion und Rückmeldung", [
      ["Daumenprobe", "Einschätzung mit dem Daumen: hoch, waagerecht, runter", ["kl"]],
      ["Zielscheibe", "Einschätzung als Punkt auf der Zielscheibe", ["kl"]],
      ["Smileys", "Selbsteinschätzung mit Gesichtern oder Farben", ["ea"]],
      ["Exit-Ticket", "kurze Abschlussfrage, schriftlich beantwortet", ["ea"]]]],
    ["Bewegung", [
      ["Bewegungspause", "", ["kl"]],
      ["Bewegungsspiel", "", ["kl"]]]],
  ];
  const METHODE = new Map(METHODEN.flatMap(([, l]) => l.map(m => [m[0], m])));

  /* Art einer Phase (für Farbe in der Zeitleiste und Methoden-Vorschläge) */
  const ART = [["bewegung", /bewegung|pause/i], ["einstieg", /einstieg|hinführ|motivation|ankommen|einstimm|vorwissen|anknüpf|problemstellung|fragestellung|zielangabe|zielorientierung|transparenz/i],
    ["reflexion", /reflexion|abschluss|feedback|rückblick|rückmeld/i], ["sicherung", /sicherung|präsent|auswert|ergebnis|behalten|vorstell/i],
    ["uebung", /übung|üben|einüben|transfer|übertrag|anwend|vertief|bereitstell/i], ["erarbeitung", /erarbeit|schwierigkeit|lösung|informier|verarbeit|tun|ausführ|durchführ|untersuch|arbeitsphase|versuch/i]];
  const art = name => (ART.find(([, r]) => r.test(name || "")) || ["sonst"])[0];
  const VORSCHLAG = {
    einstieg: ["Stummer Impuls", "Erzählkreis", "Kreisgespräch", "Vorlesen"],
    erarbeitung: ["Aufgaben bearbeiten", "Versuch", "Think-Pair-Share", "Gruppenpuzzle"],
    sicherung: ["Präsentation", "Tafelbild entwickeln", "Unterrichtsgespräch", "Galeriegang"],
    uebung: ["Aufgaben bearbeiten", "Lernspiel", "Partnerkontrolle", "Lerntempoduett"],
    reflexion: ["Daumenprobe", "Blitzlicht", "Zielscheibe", "Exit-Ticket"],
    bewegung: ["Bewegungspause", "Bewegungsspiel"],
  };

  /* Artikulationsschemata (Minuten für 45 Min., werden auf die Dauer umgerechnet) */
  const VORLAGEN = [
    { id: "grund", name: "Einstieg – Erarbeitung – Sicherung", quelle: "Grundrhythmus nach Meyer, mit Reflexion", ph: [["Einstieg", 5], ["Erarbeitung", 20], ["Sicherung", 15], ["Reflexion", 5]] },
    { id: "roth", name: "Formalstufen nach Roth", quelle: "Roth (1957): sechs Lernstufen", ph: [["Motivation", 5], ["Schwierigkeiten", 5], ["Lösung", 10], ["Tun und Ausführen", 10], ["Behalten und Einüben", 10], ["Bereitstellen und Übertragen", 5]] },
    { id: "aviva", name: "AVIVA", quelle: "Städeli u. a. (2010)", ph: [["Ankommen und einstimmen", 3], ["Vorwissen aktivieren", 7], ["Informieren", 10], ["Verarbeiten", 20], ["Auswerten", 5]] },
    { id: "seminar", name: "Studienseminar", quelle: "Studienseminar Erfurt: Phasen nach ihrer Funktion benennen, Reflexion ca. 8 Min.", ph: [["Einstieg", 5], ["Zielangabe", 3], ["Erarbeitung", 15], ["Übung", 8], ["Ergebnissicherung", 6], ["Reflexion", 8]] },
    { id: "bewegt", name: "Mit Bewegungspause", quelle: "Grundrhythmus, Erarbeitung geteilt", ph: [["Einstieg", 5], ["Erarbeitung", 12], ["Bewegungspause", 3], ["Erarbeitung", 10], ["Sicherung", 10], ["Reflexion", 5]] },
  ];
  const PHASEN = [...new Set(["Einstieg", "Hinführung", "Erarbeitung", "Sicherung", "Übung", "Transfer", "Präsentation", "Reflexion", "Abschluss", "Bewegungspause", ...VORLAGEN.flatMap(v => v.ph.map(x => x[0]))])];

  const BESCHRIFTUNG = { kurz: ["Lehrkraft", "Kinder"], taetig: ["Lehrertätigkeit", "Schülertätigkeit"], verhalten: ["Geplantes Lehrerverhalten", "Erwartetes Schülerverhalten"] };
  const LS_SP = "gsp.planung.spalten", LS_VL = "gsp.planung.vorlagen";
  const lesen = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const schreiben = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const SP_STANDARD = { methode: true, medien: true, kommentar: false, kurz: false, beschriftung: "kurz" };
  const spalten = p => ({ ...SP_STANDARD, ...lesen(LS_SP, {}), ...(p.spalten || {}) });

  /* ---------- Daten ---------- */
  const ALT = { Plenum: [["kl"]], Sitzkreis: [["kl"], "Sitzkreis"], Unterrichtsgespräch: [["kl"], "", "Unterrichtsgespräch"], Lehrervortrag: [["kl"], "", "Lehrervortrag"],
    Einzelarbeit: [["ea"]], Partnerarbeit: [["pa"]], Gruppenarbeit: [["ga"]], Stationen: [[], "an Stationen", "Stationenlernen"] };
  function migrieren(p) {
    for (const x of p.phasen || []) {
      if (!Array.isArray(x.soz)) {
        const a = ALT[x.sozial]; x.soz = a ? [...a[0]] : []; x.ort = x.ort || a?.[1] || ""; x.methoden ||= [];
        if (a?.[2] && !x.methoden.includes(a[2])) x.methoden.push(a[2]);
        if (x.sozial && !a) x.methoden.push(x.sozial); // Unbekanntes geht nicht verloren
      }
      x.methoden ||= []; x.ort ||= ""; x.kommentar ||= ""; x.medien ||= []; x.id ||= L().uid();
      delete x.sozial;
    }
    return p;
  }
  const sozialText = (x, kurz) => {
    const s = (x.soz || []).map(k => (kurz ? SOZ_KURZ : SOZ_NAME)[k]).filter(Boolean).join(" → ");
    return s && x.ort ? `${s} (${x.ort})` : s || x.ort || "";
  };
  const neuePhase = (phase = "", min = 5) => ({ id: L().uid(), phase, min, lehrer: "", kinder: "", soz: [], ort: "", methoden: [], medien: [], kommentar: "" });

  /* Tabelle für die Exporte: gleiche Spalten wie im Editor */
  function artikulation(p) {
    const sp = spalten(p), [lk, ki] = BESCHRIFTUNG[sp.beschriftung] || BESCHRIFTUNG.kurz, { uhr, tzText } = L();
    const sps = [["zeit", "Zeit", 1], ["phase", "Phase", 1.45], ["lehrer", lk, 3], ["kinder", ki, 3], ["sozial", "Sozialform", 1.35],
      sp.methode && ["methode", "Methode", 1.55], sp.medien && ["medien", "Medien / Material", 1.75], sp.kommentar && ["kommentar", "Kommentar", 2.4]].filter(Boolean);
    let z = 0;
    const zeilen = p.phasen.map(x => {
      const von = z; z += +x.min || 0;
      const w = { zeit: `${uhr(p.beginn, von)}\n${x.min} Min.`, phase: [x.phase, tzText(p, x)].filter(Boolean).join("\n"), lehrer: x.lehrer, kinder: x.kinder,
        sozial: sozialText(x, sp.kurz), methode: x.methoden.join("\n"), medien: x.medien.map(m => m.name).join("\n"), kommentar: x.kommentar };
      return sps.map(([k]) => w[k] || "");
    });
    const genutzt = [...new Set(p.phasen.flatMap(x => x.soz || []))].filter(k => k !== "kl");
    return { kopf: sps.map(s => s[1]), schluessel: sps.map(s => s[0]), gewichte: sps.map(s => s[2]), zeilen,
      legende: sp.kurz && genutzt.length ? genutzt.map(k => `${SOZ_KURZ[k]} = ${SOZ_NAME[k]}`).join(", ") : "" };
  }

  /* ---------- Editor ---------- */
  let S; // { sec, p, aendern, voll, meta }
  let offen = null; // Handy: aufgeklappte Phase (id)
  const fmt = n => n + " Min.";
  function html(p, meta) {
    const { esc, IC, uhr } = L(), sp = spalten(p), [lk, ki] = BESCHRIFTUNG[sp.beschriftung] || BESCHRIFTUNG.kurz;
    const summe = p.phasen.reduce((a, x) => a + (+x.min || 0), 0), spaltenZahl = 7 + !!sp.methode + !!sp.medien + !!sp.kommentar;
    let zeit = 0;
    const zeile = (x, i) => {
      const von = zeit; zeit += +x.min || 0;
      const tz = p.ziele.some(Boolean) ? `<div class="sv-tz">${p.ziele.map((z, j) => z ? `<button data-tz="${meta[j].id}" class="${(x.tz || []).includes(meta[j].id) ? "an" : ""}" data-tip="Teilziel ${j + 1}">${j + 1}</button>` : "").join("")}</div>` : "";
      const soz = SOZ.map(([k, n, s, t]) => { const pos = x.soz.indexOf(k); return `<button data-soz="${k}" class="${pos >= 0 ? "an" : ""}" data-tip="${esc(t || n)}">${s}${pos >= 0 && x.soz.length > 1 ? `<sup>${pos + 1}</sup>` : ""}</button>`; }).join("");
      const vorschau = [x.lehrer, x.kinder].filter(Boolean).join(" → "), tags = [sozialText(x, true), ...x.methoden].filter(Boolean);
      return `<tr data-i="${i}" data-art="${art(x.phase)}" class="${offen === x.id ? "offen" : ""}">
        <td class="sv-kurz"><button class="sv-kurz-b" data-auf aria-expanded="false"><span class="sv-k-zeit"><b>${uhr(p.beginn, von)}</b><small>${x.min} Min.</small></span>
          <span class="sv-k-mitte"><b>${esc(x.phase || "Phase")}</b>${vorschau ? `<span class="sv-k-text">${esc(vorschau)}</span>` : `<span class="sv-k-text leer">Antippen zum Planen</span>`}${tags.length ? `<span class="sv-k-tags">${tags.map(t => `<i>${esc(t)}</i>`).join("")}</span>` : ""}</span>
          <span class="sv-k-pfeil">${IC.zu}</span></button></td>
        <td class="sv-g"><button class="sv-zieh" data-tip="Ziehen zum Verschieben" aria-label="Verschieben">${IC.griff}</button></td>
        <td class="sv-z"><div class="sv-min"><button class="sv-step" data-step="-1" aria-label="Eine Minute weniger">−</button><input type="number" inputmode="numeric" min="1" max="240" value="${x.min}" data-f="min" aria-label="Minuten"><span>Min.</span><button class="sv-step" data-step="1" aria-label="Eine Minute mehr">+</button></div><small>${uhr(p.beginn, von)}–${uhr(p.beginn, von + (+x.min || 0))}</small></td>
        <td class="sv-ph"><input list="svPhasen" value="${esc(x.phase)}" data-f="phase" placeholder="Phase" aria-label="Phase">${tz}</td>
        <td class="sv-lk" data-l="${esc(lk)}"><div contenteditable="plaintext-only" data-f="lehrer" data-leer="${esc(lk)} …">${esc(x.lehrer)}</div></td>
        <td class="sv-ki" data-l="${esc(ki)}"><div contenteditable="plaintext-only" data-f="kinder" data-leer="${esc(ki)} …">${esc(x.kinder)}</div></td>
        <td class="sv-so" data-l="Sozialform"><button class="sv-soz-k ${x.soz.length || x.ort ? "da" : ""}" data-sozwahl>${x.soz.length || x.ort ? esc(sozialText(x, true)) : `${IC.plus}<span>Sozialform</span>`}</button><div class="sv-soz">${soz}</div><button class="sv-ort ${x.ort ? "da" : ""}" data-ort>${x.ort ? esc(x.ort) : `${IC.plus}Raum`}</button></td>
        ${sp.methode ? `<td class="sv-mt" data-l="Methode"><div class="sv-chips">${x.methoden.map((m, mi) => `<span class="sv-m" data-mi="${mi}"><span>${esc(m)}</span><button class="sv-m-weg" aria-label="Entfernen">${IC.weg}</button></span>`).join("")}<button class="pl-plus" data-methode data-tip="Methode wählen">${IC.plus}</button></div></td>` : ""}
        ${sp.medien ? `<td class="sv-me" data-l="Material"><div class="pl-chips">${x.medien.map((m, mi) => L().chip(m, mi)).join("")}<button class="pl-plus" data-medium data-tip="Material hinzufügen">${IC.plus}</button></div></td>` : ""}
        ${sp.kommentar ? `<td class="sv-ko" data-l="Kommentar"><div contenteditable="plaintext-only" data-f="kommentar" data-leer="Begründung …">${esc(x.kommentar)}</div></td>` : ""}
        <td class="sv-ak"><button class="sv-m-nur" data-schieb="-1" aria-label="Nach oben">${IC.hoch}</button><button class="sv-m-nur" data-schieb="1" aria-label="Nach unten">${IC.runter}</button><button data-kopie data-tip="Duplizieren" aria-label="Duplizieren">${IC.kopie}</button><button data-weg data-tip="Entfernen" aria-label="Entfernen">${IC.muell}</button><button class="sv-m-nur sv-fertig" data-auf>Fertig</button></td></tr>
        <tr class="sv-zw" data-nach="${i}"><td colspan="${spaltenZahl}"><button data-einfuegen="${i}" aria-label="Phase einfügen">${IC.plus}</button></td></tr>`;
    };
    const kopf = [["sv-g", ""], ["sv-z", "Zeit"], ["sv-ph", "Phase"], ["", lk], ["", ki], ["sv-so", "Sozialform", "Plenum, Einzel-, Partner- oder Gruppenarbeit"],
      sp.methode && ["sv-mt", "Methode", "Handlungsmuster, z. B. Unterrichtsgespräch, Versuch"], sp.medien && ["sv-me", "Medien / Material"], sp.kommentar && ["sv-ko", "Kommentar", "Didaktisch-methodische Begründung"], ["sv-ak", ""]].filter(Boolean);
    return `<div class="sv-kopf"><h3>Verlauf</h3><span class="pl-summe ${summe === p.dauer ? "ok" : "ab"}" data-tip="${summe < p.dauer ? `Noch ${p.dauer - summe} Min. frei` : summe > p.dauer ? `${summe - p.dauer} Min. zu viel` : "Passt genau"}">${summe} / ${p.dauer} Min.</span>
        <span class="sv-knoepfe"><button class="sv-k" id="svVorlage" data-tip="Artikulation aus Vorlage">${IC.vorlage}<span>Vorlage</span></button><button class="sv-k" id="svSpalten" data-tip="Spalten und Beschriftung">${IC.spalten}<span>Spalten</span></button></span></div>
      ${leiste(p, summe)}
      <div class="sv-tab"><table class="sv-t"><thead><tr>${kopf.map(([c, n, t]) => `<th class="${c}">${t ? `<span data-tip="${t}">${n}</span>` : n}</th>`).join("")}</tr></thead>
      <tbody>${p.phasen.map(zeile).join("")}</tbody></table></div>
      <datalist id="svPhasen">${PHASEN.map(x => `<option value="${x}">`).join("")}</datalist>
      <button class="pl-klein" id="svNeu">${IC.plus}Phase</button>`;
  }
  /* Zeitleiste: Phasen als Abschnitte in Zeitlänge; Grenzen ziehen ändert die Minuten */
  function leiste(p, summe) {
    const { esc, uhr } = L(), gesamt = Math.max(summe, p.dauer) || 1;
    return `<div class="sv-leiste-w"><span class="sv-uhr">${uhr(p.beginn, 0)}</span><div class="sv-leiste" id="svLeiste">
      ${p.phasen.map((x, i) => `<div class="sv-seg" data-i="${i}" data-art="${art(x.phase)}" style="flex:${+x.min || 0.0001} 1 0"><span><b>${esc(x.phase || "Phase")}</b><small>${x.min}</small></span><i class="sv-grenze" data-g="${i}"></i></div>`).join("")}
      ${summe < p.dauer ? `<div class="sv-seg frei" style="flex:${p.dauer - summe} 1 0"><span><small>${p.dauer - summe} frei</small></span></div>` : ""}
      ${summe > p.dauer ? `<div class="sv-ende" style="left:${p.dauer / gesamt * 100}%" data-tip="Stundenende"></div>` : ""}
      </div><span class="sv-uhr">${uhr(p.beginn, p.dauer)}</span></div>`;
  }

  function zeigen(sec, p, opt) {
    S = { sec, p, ...opt };
    sec.innerHTML = html(p, opt.meta);
    binden();
  }
  const neu = () => zeigen(S.sec, S.p, S);
  const geaendert = (neuZeichnen) => { S.aendern(); if (neuZeichnen) neu(); };
  const zeitNachziehen = () => {
    const { uhr } = L(), p = S.p; let z = 0;
    L().$$("tbody tr[data-i]", S.sec).forEach((tr, i) => { const m = +p.phasen[i].min || 0; L().$(".sv-z small", tr).textContent = `${uhr(p.beginn, z)}–${uhr(p.beginn, z + m)}`; const k = L().$(".sv-k-zeit", tr); if (k) k.innerHTML = `<b>${uhr(p.beginn, z)}</b><small>${m} Min.</small>`; z += m; });
    const s = L().$(".pl-summe", S.sec); s.textContent = `${z} / ${p.dauer} Min.`; s.className = `pl-summe ${z === p.dauer ? "ok" : "ab"}`;
    const alt = L().$(".sv-leiste-w", S.sec); const d = document.createElement("div"); d.innerHTML = leiste(p, z); alt.replaceWith(d.firstElementChild); leisteBinden();
  };

  function binden() {
    const { $, $$ } = L(), sec = S.sec, p = S.p, tb = $("tbody", sec);
    const zeileVon = e => { const tr = e.target.closest("tr[data-i]"); return tr ? [+tr.dataset.i, p.phasen[+tr.dataset.i], tr] : [-1]; };
    tb.oninput = e => {
      const f = e.target.dataset.f, [, x, tr] = zeileVon(e); if (!f || !x) return;
      if (f === "min") { x.min = Math.max(0, Math.round(+e.target.value) || 0); S.aendern(); zeitNachziehen(); return; }
      x[f] = e.target.isContentEditable ? e.target.innerText.trim() : e.target.value;
      if (f === "phase") { tr.dataset.art = art(x.phase); const seg = $(`.sv-seg[data-i="${tr.dataset.i}"]`, sec); if (seg) { seg.dataset.art = tr.dataset.art; $("b", seg).textContent = x.phase || "Phase"; } }
      S.aendern();
    };
    tb.onclick = e => {
      const [i, x] = zeileVon(e), nimm = a => e.target.closest(`[data-${a}]`);
      let b;
      if ((b = nimm("einfuegen"))) { const n = +b.dataset.einfuegen, np = neuePhase("", 5); p.phasen.splice(n + 1, 0, np); offen = np.id; geaendert(true); fokus(n + 1, "phase"); return; }
      if (!x) return;
      if (nimm("auf")) { offen = offen === x.id ? null : x.id; neu(); if (offen) { const tr = L().$$("tbody tr[data-i]", S.sec)[i]; tr?.scrollIntoView({ block: "start", behavior: "smooth" }); } return; }
      if ((b = nimm("step"))) { x.min = Math.max(1, Math.min(240, (+x.min || 0) + +b.dataset.step)); L().$('[data-f="min"]', b.closest("tr")).value = x.min; S.aendern(); zeitNachziehen(); return; }
      if ((b = nimm("schieb"))) { const j = i + +b.dataset.schieb; if (j < 0 || j >= p.phasen.length) return; p.phasen.splice(j, 0, p.phasen.splice(i, 1)[0]); geaendert(true); return; }
      if ((b = nimm("soz"))) { const k = b.dataset.soz; x.soz = x.soz.includes(k) ? x.soz.filter(y => y !== k) : [...x.soz, k]; geaendert(true); }
      else if (nimm("sozwahl")) sozWaehlen(nimm("sozwahl"), x);
      else if (nimm("ort")) ortWaehlen(nimm("ort"), x);
      else if (nimm("methode")) methodeWaehlen(nimm("methode"), x);
      else if (e.target.closest(".sv-m-weg")) { x.methoden.splice(+e.target.closest(".sv-m").dataset.mi, 1); geaendert(true); }
      else if ((b = nimm("tz"))) { const id = b.dataset.tz; x.tz = (x.tz || []).includes(id) ? x.tz.filter(y => y !== id) : [...(x.tz || []), id]; S.aendern(); S.voll(); }
      else if (nimm("medium")) L().mediumWaehlen(nimm("medium"), p, x, () => { S.aendern(); S.voll(); });
      else if (e.target.closest(".pl-chip-weg")) { e.preventDefault(); x.medien.splice(+e.target.closest(".pl-chip").dataset.mi, 1); S.aendern(); S.voll(); }
      else if (nimm("kopie")) { const k = structuredClone(x); k.id = L().uid(); p.phasen.splice(i + 1, 0, k); geaendert(true); }
      else if (nimm("weg")) { const weg = p.phasen.splice(i, 1)[0]; geaendert(true); hinweis(`„${weg.phase || "Phase"}“ entfernt`, () => { p.phasen.splice(i, 0, weg); geaendert(true); }); }
    };
    /* Tastatur: Strg+Enter neue Phase darunter, Alt+↑/↓ verschieben */
    tb.onkeydown = e => {
      const [i] = zeileVon(e); if (i < 0) return;
      const f = e.target.dataset.f;
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); p.phasen.splice(i + 1, 0, neuePhase("", 5)); geaendert(true); fokus(i + 1, "phase"); }
      else if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); const j = i + (e.key === "ArrowUp" ? -1 : 1); if (j < 0 || j >= p.phasen.length) return; p.phasen.splice(j, 0, p.phasen.splice(i, 1)[0]); geaendert(true); fokus(j, f); }
      else if (e.key === "Enter" && f === "phase") { e.preventDefault(); fokus(i, "lehrer"); }
    };
    tb.addEventListener("pointerdown", ziehenStart);
    $("#svNeu", sec).onclick = () => { const r = Math.max(5, p.dauer - p.phasen.reduce((a, x) => a + (+x.min || 0), 0)), np = neuePhase("", Math.min(r, 20)); p.phasen.push(np); offen = np.id; geaendert(true); fokus(p.phasen.length - 1, "phase"); };
    $("#svVorlage", sec).onclick = e => vorlageWaehlen(e.currentTarget);
    $("#svSpalten", sec).onclick = e => spaltenWaehlen(e.currentTarget);
    leisteBinden();
  }
  const fokus = (i, f) => { const tr = L().$$("tbody tr[data-i]", S.sec)[i]; const el = tr && L().$(`[data-f="${f || "phase"}"]`, tr); if (el) { el.focus(); if (el.isContentEditable) { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); } } };

  /* Zeitleiste: Grenze ziehen (verschiebt Minuten zwischen zwei Phasen; die letzte Grenze verlängert/verkürzt), Klick auf Abschnitt springt zur Zeile */
  function leisteBinden() {
    const { $, $$ } = L(), p = S.p, bar = $("#svLeiste", S.sec); if (!bar) return;
    bar.onclick = e => { if (e.target.closest(".sv-grenze")) return; const s = e.target.closest(".sv-seg[data-i]"); if (!s) return; if (window.Mobil?.handy?.()) { offen = p.phasen[+s.dataset.i]?.id; neu(); } const tr = $$("tbody tr[data-i]", S.sec)[+s.dataset.i]; tr?.scrollIntoView({ block: "nearest", behavior: "smooth" }); tr?.classList.add("blink"); setTimeout(() => tr?.classList.remove("blink"), 900); };
    bar.onpointerdown = e => {
      const g = e.target.closest(".sv-grenze"); if (!g) return;
      e.preventDefault(); g.setPointerCapture(e.pointerId);
      const i = +g.dataset.g, letzte = i === p.phasen.length - 1, a0 = +p.phasen[i].min || 0, b0 = letzte ? 0 : +p.phasen[i + 1].min || 0;
      const proMin = bar.getBoundingClientRect().width / Math.max(p.phasen.reduce((a, x) => a + (+x.min || 0), 0), p.dauer), x0 = e.clientX;
      bar.classList.add("zieht"); document.body.style.cursor = "ew-resize";
      const segs = $$(".sv-seg[data-i]", bar);
      g.onpointermove = ev => {
        const d = Math.round((ev.clientX - x0) / proMin);
        const a = letzte ? Math.max(1, Math.min(240, a0 + d)) : Math.max(1, Math.min(a0 + b0 - 1, a0 + d));
        p.phasen[i].min = a; if (!letzte) p.phasen[i + 1].min = a0 + b0 - a;
        [i, i + 1].forEach(k => { if (!segs[k]) return; segs[k].style.flexGrow = p.phasen[k].min; $("small", segs[k]).textContent = p.phasen[k].min; const inp = $$("tbody tr[data-i]", S.sec)[k]?.querySelector('[data-f="min"]'); if (inp) inp.value = p.phasen[k].min; });
        const frei = $(".sv-seg.frei", bar); if (frei && letzte) { const r = p.dauer - p.phasen.reduce((s, x) => s + (+x.min || 0), 0); frei.style.flexGrow = Math.max(0, r); $("small", frei).textContent = r > 0 ? r + " frei" : ""; }
      };
      g.onpointerup = () => { g.onpointermove = g.onpointerup = null; bar.classList.remove("zieht"); document.body.style.cursor = ""; S.aendern(); zeitNachziehen(); };
    };
  }

  /* Zeilen ziehen am Griff */
  function ziehenStart(e) {
    const h = e.target.closest(".sv-zieh"); if (!h) return;
    e.preventDefault();
    const { $$ } = L(), p = S.p, tr = h.closest("tr"), von = +tr.dataset.i, zeilen = $$("tbody tr[data-i]", S.sec);
    const mitten = zeilen.map(z => { const r = z.getBoundingClientRect(); return r.top + r.height / 2; });
    const linie = document.createElement("div"); linie.className = "sv-ziel"; S.sec.append(linie);
    tr.classList.add("zieht"); let nach = von;
    const bewegen = ev => {
      nach = mitten.filter(m => m < ev.clientY).length; // Einfügestelle 0…n
      const ref = zeilen[Math.min(nach, zeilen.length - 1)].getBoundingClientRect(), sr = S.sec.getBoundingClientRect();
      linie.style.top = (nach >= zeilen.length ? ref.bottom : ref.top) - sr.top - 1 + "px";
    };
    const los = () => {
      removeEventListener("pointermove", bewegen); removeEventListener("pointerup", los); linie.remove(); tr.classList.remove("zieht");
      const ziel = nach > von ? nach - 1 : nach; if (ziel === von) return;
      p.phasen.splice(ziel, 0, p.phasen.splice(von, 1)[0]); geaendert(true);
    };
    addEventListener("pointermove", bewegen); addEventListener("pointerup", los); bewegen(e);
  }

  /* ---------- Auswahlfenster ---------- */
  /* Sozialform (mehrere in Reihenfolge, z. B. EA → PA) und Raum in einem Fenster */
  function sozWaehlen(knopf, x) {
    const { pop, esc, IC } = L();
    const inhalt = () => `<div class="pl-pop-titel">Sozialform</div><div class="sv-soz sv-soz-pop">${SOZ.map(([k, n, s, t]) => { const pos = x.soz.indexOf(k); return `<button data-soz="${k}" class="${pos >= 0 ? "an" : ""}" data-tip="${esc(t || n)}">${s}${pos >= 0 && x.soz.length > 1 ? `<sup>${pos + 1}</sup>` : ""}</button>`; }).join("")}</div>
      <div class="sv-soz-hin">Mehrere nacheinander antippen, z. B. EA → PA</div>
      <div class="pl-pop-titel">Raum und Sitzordnung</div><div class="sv-orte">${ORTE.map(o => `<button class="${x.ort === o ? "an" : ""}" data-o="${o}">${esc(o)}</button>`).join("")}</div>
      <div class="pl-pop-neu"><input id="svOrt2" placeholder="Eigener Ort, z. B. Schulgarten" value="${ORTE.includes(x.ort) ? "" : esc(x.ort)}"><button class="pl-knopf haupt" data-frei>${IC.haken}</button></div>`;
    pop(knopf, inhalt(), pp => {
      pp.classList.add("sv-pop-soz");
      const neu = () => { pp.innerHTML = inhalt(); S.aendern(); const k2 = knopf.closest("td")?.querySelector("[data-sozwahl]"); if (k2) { const t = sozialText(x, true); k2.classList.toggle("da", !!t); k2.innerHTML = t ? esc(t) : `${IC.plus}<span>Sozialform</span>`; } };
      pp.onclick = e => {
        const b = e.target.closest("[data-soz]"), o = e.target.closest("[data-o]");
        if (b) { const k = b.dataset.soz; x.soz = x.soz.includes(k) ? x.soz.filter(y => y !== k) : [...x.soz, k]; neu(); }
        else if (o) { x.ort = x.ort === o.dataset.o ? "" : o.dataset.o; neu(); }
        else if (e.target.closest("[data-frei]")) { x.ort = L().$("#svOrt2", pp).value.trim(); neu(); }
      };
      pp.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "svOrt2") { x.ort = e.target.value.trim(); neu(); } });
      pp.addEventListener("remove", () => { });
    });
  }
  function ortWaehlen(knopf, x) {
    const { pop, esc, IC } = L();
    pop(knopf, `<div class="pl-pop-titel">Raum und Sitzordnung</div>${ORTE.map(o => `<button class="pl-pop-eintrag sv-o ${x.ort === o ? "an" : ""}" data-o="${o}">${esc(o)}</button>`).join("")}
      <div class="pl-pop-neu"><input id="svOrt" placeholder="Eigener Ort, z. B. Schulgarten" value="${ORTE.includes(x.ort) ? "" : esc(x.ort)}"><button class="pl-knopf haupt" data-frei>${IC.haken}</button></div>
      ${x.ort ? `<button class="pl-pop-eintrag leise" data-o="">${IC.weg}Kein Raum</button>` : ""}`, pp => {
      pp.classList.add("sv-pop-klein");
      const setze = o => { x.ort = o; pp.remove(); geaendert(true); };
      pp.onclick = e => { const b = e.target.closest("[data-o]"); if (b) setze(b.dataset.o); if (e.target.closest("[data-frei]")) setze(L().$("#svOrt", pp).value.trim()); };
      L().$("#svOrt", pp).onkeydown = e => { if (e.key === "Enter") setze(e.target.value.trim()); };
    });
  }
  function methodeWaehlen(knopf, x) {
    const { pop, esc, IC, $, $$ } = L(), vor = (VORSCHLAG[art(x.phase)] || []).filter(m => !x.methoden.includes(m));
    const eintrag = m => `<button class="pl-pop-eintrag sv-me-e" data-m="${esc(m[0])}" data-such="${esc((m[0] + " " + m[1]).toLowerCase())}"><span><b>${esc(m[0])}</b>${m[1] ? `<small>${esc(m[1])}</small>` : ""}</span>${m[2].length ? `<i>${m[2].map(k => SOZ_KURZ[k]).join(" → ")}</i>` : ""}</button>`;
    pop(knopf, `<div class="pl-pop-such">${IC.such}<input id="svMSuch" placeholder="Methode suchen oder eigene eintragen"></div>
      <div id="svMListe">${vor.length ? `<div class="sv-vor"><div class="sv-vor-t">Passend zur Phase</div>${vor.map(n => eintrag(METHODE.get(n))).join("")}</div>` : ""}
      ${METHODEN.map(([g, l]) => `<details><summary>${esc(g)}<small>${l.length}</small></summary>${l.map(eintrag).join("")}</details>`).join("")}</div>
      <button class="pl-pop-eintrag leise" id="svMFrei" hidden></button>`, pp => {
      pp.classList.add("sv-pop-m");
      const inp = $("#svMSuch", pp), frei = $("#svMFrei", pp);
      if (matchMedia("(pointer:fine)").matches) inp.focus();
      inp.oninput = () => {
        const q = inp.value.trim().toLowerCase();
        $(".sv-vor", pp)?.toggleAttribute("hidden", !!q);
        $$("details", pp).forEach(d => { let n = 0; $$("[data-such]", d).forEach(b => { const ja = !q || b.dataset.such.includes(q); b.hidden = !ja; n += ja; }); d.hidden = !n; d.open = !!q && n > 0; });
        frei.hidden = !q || METHODE.has(inp.value.trim()); frei.innerHTML = `${IC.plus}„${esc(inp.value.trim())}“ eintragen`;
      };
      const nimm = name => {
        const m = METHODE.get(name);
        if (!x.methoden.includes(name)) x.methoden.push(name);
        /* Vorschlag für Sozialform und Raum – nur, wenn noch nichts gewählt ist */
        if (m && !x.soz.length && m[2].length) x.soz = [...m[2]];
        if (m && !x.ort && m[3]) x.ort = m[3];
        pp.remove(); geaendert(true);
      };
      inp.onkeydown = e => { if (e.key === "Enter" && inp.value.trim()) { const sicht = $$("[data-m]", pp).filter(b => !b.hidden && b.offsetParent); nimm(sicht.length === 1 ? sicht[0].dataset.m : inp.value.trim()); } };
      pp.onclick = e => { const b = e.target.closest("[data-m]"); if (b) nimm(b.dataset.m); if (e.target.closest("#svMFrei")) nimm(inp.value.trim()); };
    });
  }
  function vorlageWaehlen(knopf) {
    const { pop, esc, IC, $ } = L(), p = S.p, eigene = lesen(LS_VL, []);
    const inhalt = p.phasen.some(x => x.lehrer || x.kinder || x.medien.length || x.methoden.length || x.kommentar);
    const balken = ph => { const s = ph.reduce((a, x) => a + x[1], 0); return `<span class="sv-vl-b">${ph.map(([n, m]) => `<i data-art="${art(n)}" style="flex:${m}"></i>`).join("")}</span>`; };
    const karte = (v, eigen) => `<button class="sv-vl" data-v="${esc(v.id)}"><b>${esc(v.name)}</b>${balken(v.ph)}<small>${esc(v.ph.map(x => x[0]).join(" · "))}</small>${v.quelle ? `<small class="q">${esc(v.quelle)}</small>` : ""}${eigen ? `<span class="sv-vl-weg" data-vweg="${esc(v.id)}" data-tip="Vorlage löschen">${IC.muell}</span>` : ""}</button>`;
    pop(knopf, `<div class="pl-pop-titel">Artikulation</div>${VORLAGEN.map(v => karte(v)).join("")}
      ${eigene.length ? `<div class="sv-vor-t">Eigene Vorlagen</div>${eigene.map(v => karte(v, true)).join("")}` : ""}
      <button class="pl-pop-eintrag leise" id="svVlSpeichern">${IC.plus}Diesen Verlauf als Vorlage speichern</button>`, pp => {
      pp.classList.add("sv-pop-vl");
      pp.onclick = e => {
        const w = e.target.closest("[data-vweg]");
        if (w) { e.stopPropagation(); schreiben(LS_VL, lesen(LS_VL, []).filter(v => v.id !== w.dataset.vweg)); w.closest(".sv-vl").remove(); return; }
        if (e.target.closest("#svVlSpeichern")) {
          const b = e.target.closest("#svVlSpeichern"); if (b.querySelector("input")) return;
          b.innerHTML = `<input placeholder="Name der Vorlage" value="${esc(p.titel ? "Wie „" + p.titel + "“" : "Meine Artikulation")}">`; const i = b.querySelector("input"); i.focus(); i.select();
          i.onkeydown = ev => { if (ev.key !== "Enter") return; const v = { id: L().uid(), name: i.value.trim() || "Meine Artikulation", quelle: "", ph: p.phasen.map(x => [x.phase || "Phase", +x.min || 0]), voll: p.phasen.map(x => ({ phase: x.phase, min: x.min, soz: x.soz, ort: x.ort, methoden: x.methoden })) };
            schreiben(LS_VL, [...lesen(LS_VL, []), v]); pp.remove(); hinweis(`Vorlage „${v.name}“ gespeichert`); };
          return;
        }
        const k = e.target.closest("[data-v]"); if (!k) return;
        const v = [...VORLAGEN, ...eigene].find(y => y.id === k.dataset.v);
        if (inhalt && !k.classList.contains("frage")) { k.classList.add("frage"); k.dataset.frage = `Ersetzt ${p.phasen.length} Phasen samt Einträgen – nochmal klicken`; return; }
        const alt = structuredClone(p.phasen);
        p.phasen = anwenden(v, p.dauer); pp.remove(); geaendert(true);
        if (inhalt) hinweis("Vorlage übernommen", () => { p.phasen = alt; geaendert(true); });
      };
    });
  }
  /* Minuten der Vorlage auf die Stundendauer umrechnen (Summe bleibt genau) */
  function anwenden(v, dauer) {
    const s = v.ph.reduce((a, x) => a + x[1], 0) || 1, f = dauer / s;
    const mins = v.ph.map(x => Math.max(1, Math.round(x[1] * f)));
    let diff = dauer - mins.reduce((a, b) => a + b, 0);
    const reihe = mins.map((m, i) => i).sort((a, b) => mins[b] - mins[a]);
    for (let k = 0; diff !== 0 && k < 200; k++) { const i = reihe[k % reihe.length]; if (diff > 0) { mins[i]++; diff--; } else if (mins[i] > 1) { mins[i]--; diff++; } }
    return v.ph.map((x, i) => { const p = neuePhase(x[0], mins[i]); const z = v.voll?.[i]; if (z) Object.assign(p, { soz: [...(z.soz || [])], ort: z.ort || "", methoden: [...(z.methoden || [])] }); return p; });
  }
  function spaltenWaehlen(knopf) {
    const { pop, esc } = L(), p = S.p, sp = spalten(p);
    const schalter = (k, n) => `<label class="sv-sch"><input type="checkbox" data-sp="${k}" ${sp[k] ? "checked" : ""}><span></span>${n}</label>`;
    pop(knopf, `<div class="pl-pop-titel">Spalten</div>${schalter("methode", "Methode")}${schalter("medien", "Medien / Material")}${schalter("kommentar", "Kommentar")}
      <div class="pl-pop-titel">Beschriftung</div>${Object.entries(BESCHRIFTUNG).map(([k, [a, b]]) => `<label class="sv-rad"><input type="radio" name="svBes" value="${k}" ${sp.beschriftung === k ? "checked" : ""}><span></span>${esc(a)} · ${esc(b)}</label>`).join("")}
      <div class="pl-pop-titel">Export</div>${schalter("kurz", "Sozialformen abkürzen (EA, PA, GA)")}`, pp => {
      pp.classList.add("sv-pop-sp");
      pp.onchange = e => {
        const t = e.target; p.spalten = { ...spalten(p), ...(t.dataset.sp ? { [t.dataset.sp]: t.checked } : { beschriftung: t.value }) };
        const { methode, medien, kommentar, kurz, beschriftung } = p.spalten; schreiben(LS_SP, { methode, medien, kommentar, kurz, beschriftung }); // gilt auch für neue Stunden
        geaendert(true); L().$("#svSpalten", S.sec)?.click();
      };
    });
  }
  /* Kurzer Hinweis unten mit „Rückgängig“ */
  function hinweis(text, zurueck) {
    document.querySelector(".sv-toast")?.remove();
    const t = document.createElement("div"); t.className = "sv-toast"; t.innerHTML = `<span>${L().esc(text)}</span>${zurueck ? `<button>Rückgängig</button>` : ""}`;
    document.body.append(t); requestAnimationFrame(() => t.classList.add("da"));
    const weg = () => { t.classList.remove("da"); setTimeout(() => t.remove(), 250); };
    if (zurueck) t.querySelector("button").onclick = () => { weg(); zurueck(); };
    setTimeout(weg, 6000);
  }

  window.PlanungVerlauf = { zeigen, migrieren, sozialText, artikulation, neuePhase, art, SOZ_NAME, METHODE };
})();
