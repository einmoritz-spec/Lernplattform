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
  const ORTE = ["Sitzkreis", "Halbkreis", "Kinositz", "am Platz", "Tischgruppen", "an Stationen", "im Schulhaus", "draußen"];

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
      ["Philosophisches Gespräch", "gemeinsam über eine offene Frage nachdenken und Gründe prüfen", ["kl"], "Sitzkreis"],
      ["Mathekonferenz", "Kinder vergleichen und besprechen ihre Lösungswege", ["ga"]]]],
    ["Selbsttätig arbeiten", [
      ["Aufgaben bearbeiten", "Arbeitsblatt, Buch oder Heft", ["ea"]],
      ["Versuch", "vermuten, ausprobieren, beobachten, auswerten", ["ga"]],
      ["Beobachten", "Lebewesen, Dinge oder Vorgänge genau betrachten", []],
      ["Erkunden", "Ort, Gegenstand oder Material untersuchen", []],
      ["Lerngang", "die Klasse sucht einen Ort im Schulhaus oder draußen auf", ["kl"]],
      ["Interview", "eine Person befragen, z. B. einen Gast", ["kl"]],
      ["Recherche", "Informationen in Büchern oder Medien suchen", []],
      ["Textarbeit", "Text lesen und erschließen", ["ea"]],
      ["Schreiben", "eigenen Text verfassen", ["ea"]],
      ["Zeichnen und Gestalten", "", []],
      ["Bauen und Werken", "", []],
      ["Lernspiel", "Inhalte spielerisch üben", []],
      ["Rollenspiel", "Situation darstellen und nachspielen", ["ga"]],
      ["Standbild", "eine Szene mit dem Körper stellen, die anderen deuten sie", ["ga"]],
      ["Singen und Musizieren", "Lied, Sprechgesang, Klanggeschichte", ["kl"]]]],
    ["Kooperative Lernformen", [
      ["Think-Pair-Share", "allein nachdenken, mit Partner austauschen, in der Klasse vorstellen", ["ea", "pa", "kl"]],
      ["Lerntempoduett", "wer fertig ist, tauscht sich mit dem nächsten fertigen Kind aus", ["ea", "pa"]],
      ["Partnerinterview", "sich gegenseitig befragen", ["pa"]],
      ["Kugellager", "Innen- und Außenkreis, Gesprächspartner wechseln", ["pa"]],
      ["Vier Ecken", "Kinder stellen sich zu einer Antwort oder Meinung und tauschen sich dort aus", ["ga"]],
      ["Gruppentausch", "zwei Gruppen tauschen Ergebnisse und prüfen sie", ["ga"]],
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
  const ART = [["bewegung", /bewegung|pause/i], ["einstieg", /einstieg|hinführ|motivation|ankommen|einstimm|vorwissen|anknüpf|problemstellung|fragestellung|zielangabe|zielorientierung|transparenz|vorphase|aktivierung|problemsituation|problemformulierung|bewusstmachung|aufgabenstellung|lautgewinnung|benutzen/i],
    ["reflexion", /reflexion|abschluss|feedback|rückblick|rückmeld|ausklang|ausblick/i], ["sicherung", /sicherung|präsent|auswert|ergebnis|behalten|vorstell|zusammenfass|generalisier|bezeichnen|nach dem hören|anschluss/i],
    ["uebung", /übung|üben|einüben|transfer|übertrag|anwend|vertief|bereitstell/i], ["erarbeitung", /erarbeit|schwierigkeit|lösung|informier|verarbeit|tun|ausführ|durchführ|untersuch|arbeitsphase|versuch|auseinandersetz|aneignung|hörphase|verstehens|bearbeitung|probier|erforsch|betrachten|begründen|erzähl|schreib|formulier|planung|ideenfindung|einführung|leseübung/i]];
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
  /* Artikulation nach den Fachseminaren (Studienseminar): Phasennamen wörtlich; Minuten nur Startwerte (belegt ist nur „Reflexion ca. 8 Min.“).
     lb: Lernbereiche (Deutsch, LP 2010 und 2026), zu denen eine Stufenfolge gehört – nur zum Sortieren */
  const DE_ST = "ref-de-startseminar", HSK_PH = { buch: "ref-hsk-planung-von-unterricht", seite: "33", name: "Planung Heimat- und Sachkunde",
    gruppen: [["Einstieg", ["Einstieg", "Motivation / Motivationsrahmen", "Problemsituation schaffen", "Problemformulierung", "Zielangabe / Bewusstmachung"]],
      ["Auseinandersetzung", ["Erarbeitung", "Problemlösung", "Aneignung"]],
      ["Anwendung / Reflexion", ["Ergebnisformulierung", "Ergebnissicherung", "Präsentation", "Zusammenfassung", "Transfer", "Übung / Kontrolle", "Ausklang / Ausblick / Hausaufgabe"]]] };
  const SEM_ALLG = { id: "sem-allg", name: "Studienseminar", quelle: "Hinweise zur Unterrichtsplanung", buch: "ref-ma-hinweise-unterrichtsplanung", seite: "6–8", ph: [["Einstieg", 5], ["Zielangabe", 3], ["Erarbeitung", 15], ["Übung", 8], ["Ergebnissicherung", 6], ["Reflexion", 8]] };
  const HSK_VL = { id: "sem-hsk", name: "Einstieg – Auseinandersetzung – Anwendung/Reflexion", quelle: HSK_PH.name, buch: HSK_PH.buch, seite: HSK_PH.seite, ph: [["Einstieg", 10], ["Auseinandersetzung", 25], ["Anwendung / Reflexion", 10]] };
  const FACH_VL = {
    mathe: [{ ...SEM_ALLG, id: "sem-ma", quelle: "Fachseminar Mathematik", buch: "ref-ma-fachseminar-1", seite: "10" },
      { id: "sem-rasch1", name: "Entdeckendes Lernen (Rasch) – herausfordernde Situation", quelle: "Modelle für „problemorientiertes“ und „aktiv-entdeckendes“ Lernen", buch: "ref-forschendes-lernen-modelle", seite: "1",
        ph: [["Einstieg", 8], ["Bearbeitungsphase", 17], ["Präsentationsphase", 10], ["Ergebnissicherung", 10]],
        tips: ["Angebot einer „herausfordernden Situation“", "Die Schüler eigenständig Lösungen finden lassen", "Vorstellen der Ergebnisse durch die Schüler", "Arbeitsergebnisse bündeln, ordnen"] },
      { id: "sem-rasch2", name: "Entdeckendes Lernen (Rasch) – Aufgabenstellung", quelle: "Fachseminar Mathematik: mögliche Strukturphasen", buch: "ref-ma-fachseminar-1", seite: "64",
        ph: [["Aufgabenstellung", 6], ["Probier- und Experimentierphase", 14], ["Systematisches Erforschen", 14], ["Generalisierung und Begründung", 11]] }],
    deutsch: [
      { id: "de-hoeren", name: "Hör-/Hör-Sehverstehen – Erschließung von Hörtexten", lb: ["Zuhören", "Hör-/Hör-Sehverstehen"], seite: "8", ph: [["Vorphase", 8], ["Hörphase", 22], ["Nach dem Hören", 15]],
        tips: ["Pre-listening phase", "While-listening phase: erste Hörphase globales Erfassen, zweite Hörphase detailliertes Erfassen", "Post-listening phase"] },
      { id: "de-lesen", name: "Leseverstehen – Drei-Phasen-Modell (Storch)", lb: ["Lesen", "Leseverstehen", "Sich mit Texten und anderen Medien auseinandersetzen"], seite: "11", ph: [["Aktivierungs- und Hinführungsphase", 10], ["Verstehensphase", 22], ["Anschlussphase", 13]] },
      { id: "de-erzaehlen", name: "Sprechen – Erzählen", lb: ["Sprechen"], seite: "10", ph: [["Hinführung", 5], ["Erzählanlass", 8], ["Erzählvorbereitung", 12], ["Erzählen", 12], ["Reflexion", 8]] },
      { id: "de-rs", name: "Richtig schreiben – induktive Wortschatzarbeit", lb: ["Schreiben"], seite: "9", ph: [["induktive Einführung", 15], ["Phase des Übens", 20], ["Integration", 10]] },
      { id: "de-schreibprozess", name: "Texte schreiben – Der Schreibprozess", lb: ["Schreiben"], seite: "12", ph: [["Motivation", 5], ["Ideenfindung", 7], ["Bilden einer Zielvorstellung", 5], ["Umsetzung der Idee in Schriftsprache", 7], ["Aufschreiben", 10], ["Überarbeitende Tätigkeiten", 6], ["Präsentation", 5]] },
      { id: "de-textproduktion", name: "Drei Schritte der Textproduktion", lb: ["Schreiben"], seite: "12", ph: [["Planung", 12], ["Formulierung", 18], ["Überarbeitung", 10], ["Präsentation", 5]], tips: ["", "", "", "auch: Präsentation"] },
      { id: "de-grammatik", name: "Grammatik – die 4 „B“", lb: ["Sprache und Sprachgebrauch untersuchen", "Über Sprache, Sprachverwendung und Sprachenlernen reflektieren"], seite: "13", ph: [["Benutzen", 10], ["Betrachten", 12], ["Begründen", 12], ["Bezeichnen", 11]] },
      { id: "de-buchstabe", name: "Anfangsunterricht – Buchstabenerarbeitung", lb: [], seite: "14–16", ph: [["Lautgewinnung", 15], ["Leseübungen mit dem neuen Buchstaben", 15], ["Schreiben des neuen Buchstabens", 15]] },
    ].map(v => ({ ...v, quelle: "Startseminar Deutsch: didaktische Stufenfolgen", buch: DE_ST })).concat([SEM_ALLG]),
    sachunterricht: [HSK_VL, SEM_ALLG], schulgarten: [HSK_VL, SEM_ALLG], werken: [SEM_ALLG],
  };
  const PHASEN = [...new Set(["Einstieg", "Hinführung", "Erarbeitung", "Sicherung", "Übung", "Transfer", "Präsentation", "Reflexion", "Abschluss", "Bewegungspause", ...VORLAGEN.flatMap(v => v.ph.map(x => x[0])), ...Object.values(FACH_VL).flat().flatMap(v => v.ph.map(x => x[0]))])];
  /* Studienseminar-Modus und Fach der Stunde */
  const sem = () => !!window.ZielWerkstatt?.sem?.();
  const fachVon = p => L().fachVon?.(p) || "";
  const AUFTRAG = ["Zeit?", "Wie?", "Mit wem?", "Welche Hilfe?", "Fertig, wenn…", "Ergebniskontrolle?", "Was?"]; // Fachseminar Mathematik, S. 15 (Reihenfolge wie dort)

  const BESCHRIFTUNG = { kurz: ["Lehrkraft", "Kinder"], taetig: ["Lehrertätigkeit", "Schülertätigkeit"], verhalten: ["Geplantes Lehrerverhalten", "Erwartetes Schülerverhalten"] };
  const LS_SP = "gsp.planung.spalten", LS_VL = "gsp.planung.vorlagen";
  const lesen = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const schreiben = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const SP_STANDARD = { methode: true, medien: true, kommentar: false, kurz: false, beschriftung: "kurz" };
  /* Studienseminar: fachdidaktischer Kommentar ist eine eigene Spalte; Deutsch zusätzlich allgemeinpädagogischer Kommentar (Startseminar S. 31) */
  const spalten = p => { const s2 = { ...SP_STANDARD, ...(sem() ? { kommentar: true } : {}), ...lesen(LS_SP, {}), ...(p.spalten || {}) };
    if (s2.kommentarAp == null) s2.kommentarAp = sem() && fachVon(p) === "deutsch"; if (fachVon(p) !== "deutsch") s2.kommentarAp = false;
    /* Deutsch mit beiden Kommentaren: Methoden gehören laut Startseminar nicht in eine eigene Spalte – ausgeblendet, solange für die Stunde nichts anderes gewählt ist */
    if (s2.kommentarAp && p.spalten?.methode == null) s2.methode = false; return s2; };
  const koName = () => sem() ? "Fachdidaktischer Kommentar" : "Kommentar";

  /* ---------- Daten ---------- */
  const ALT = { Plenum: [["kl"]], Sitzkreis: [["kl"], "Sitzkreis"], Unterrichtsgespräch: [["kl"], "", "Unterrichtsgespräch"], Lehrervortrag: [["kl"], "", "Lehrervortrag"],
    Einzelarbeit: [["ea"]], Partnerarbeit: [["pa"]], Gruppenarbeit: [["ga"]], Stationen: [[], "an Stationen", "Stationenlernen"] };
  function migrieren(p) {
    for (const x of [...(p.phasen || []), ...(p.reserve ? [p.reserve] : [])]) {
      if (!Array.isArray(x.soz)) {
        const a = ALT[x.sozial]; x.soz = a ? [...a[0]] : []; x.ort = x.ort || a?.[1] || ""; x.methoden ||= [];
        if (a?.[2] && !x.methoden.includes(a[2])) x.methoden.push(a[2]);
        if (x.sozial && !a) x.methoden.push(x.sozial); // Unbekanntes geht nicht verloren
      }
      x.methoden ||= []; x.ort ||= ""; x.kommentar ||= ""; x.kommentarAp ||= ""; x.medien ||= []; x.id ||= L().uid();
      delete x.sozial;
      /* früher: Liste abgehakter Aspekte (Zahlen); jetzt je Aspekt Text oder true (nur abgehakt) */
      if (x.auftrag?.length && x.auftrag.every(y => typeof y === "number")) { const an = new Set(x.auftrag); x.auftrag = AUFTRAG.map((_, i) => an.has(i) || ""); }
    }
    return p;
  }
  const sozialText = (x, kurz) => {
    const s = (x.soz || []).map(k => (kurz ? SOZ_KURZ : SOZ_NAME)[k]).filter(Boolean).join(" → ");
    return s && x.ort ? `${s} (${x.ort})` : s || x.ort || "";
  };
  /* Jahrgänge der Klasse der Stunde (nur bei gemischter Klasse, sonst []) und Phasen „nur für Kl. 1“ (x.jg = ["1"], fehlt = alle) – Plan: plan/JAHRGANG_PLAN.md, Etappe 4 */
  const jgListe = p => { const PK = window.PlanKlassen, st = p?.klasse || (p?.kl && PK?.fuer(p.kl)?.stufe) || "", l = PK ? PK.stufenVon(st) : []; return l.length > 1 ? l : []; };
  const jgText = (x, p) => { const l = jgListe(p), a = (x.jg || []).filter(n => l.includes(+n)); return a.length && a.length < l.length ? "nur Kl. " + a.join("/") : ""; };
  /* Teilgruppen einer Phase (Basis/Erweitert, Stationen, Rollen): x.teile = [{ n, t }]; für Ausgaben hinter der Kindertätigkeit */
  const teileText = x => (x.teile || []).filter(y => y.n || y.t).map(y => [y.n, y.t].filter(Boolean).join(": "));
  const kinderText = x => [x.kinder, ...teileText(x)].filter(Boolean).join("\n");
  /* ausgeschriebene Arbeitsaufträge: „Was?“ zuerst */
  const auftragListe = x => [6, 0, 1, 2, 3, 4, 5].filter(i => typeof x.auftrag?.[i] === "string" && x.auftrag[i].trim()).map(i => [AUFTRAG[i], x.auftrag[i]]);
  const auftraegeHtml = p => { const { esc } = L(); return [...p.phasen, ...(p.reserve ? [p.reserve] : [])].filter(x => auftragListe(x).length).map(x => `<div class="pl-auf"><b>${esc(x.phase)}</b><dl>${auftragListe(x).map(([n, t]) => `<dt>${esc(n)}</dt><dd>${esc(t)}</dd>`).join("")}</dl></div>`).join(""); };
  const neuePhase = (phase = "", min = 5) => ({ id: L().uid(), phase, min, lehrer: "", kinder: "", soz: [], ort: "", methoden: [], medien: [], kommentar: "", kommentarAp: "" });

  /* Tabelle für die Exporte: gleiche Spalten wie im Editor */
  const RESERVE = "Didaktische Reserve";
  function artikulation(p) {
    const sp = spalten(p), [lk, ki] = BESCHRIFTUNG[sp.beschriftung] || BESCHRIFTUNG.kurz, { uhr, tzText } = L();
    const sps = [["zeit", "Zeit", 1], ["phase", "Phase", 1.6], ["lehrer", lk, 3.9], ["kinder", ki, 3.7], ["sozial", "Sozialform", 1.3],
      sp.methode && ["methode", "Methode", 1.4], sp.medien && ["medien", "Medien / Material", 1.7], sp.kommentar && ["kommentar", koName(), 2.2], sp.kommentarAp && ["kommentarAp", "Allgemeinpädagogischer Kommentar", 2.4]].filter(Boolean);
    let z = 0;
    const zeilen = [...p.phasen, ...(p.reserve ? [p.reserve] : [])].map(x => {
      const von = z, res = x === p.reserve; if (!res) z += +x.min || 0;
      const w = { zeit: res ? `Reserve\n+${x.min} Min.` : `${uhr(p.beginn, von)}\n${x.min} Min.`, phase: [x.phase, tzText(p, x), jgText(x, p)].filter(Boolean).join("\n"), lehrer: x.lehrer, kinder: kinderText(x),
        sozial: sozialText(x, sp.kurz), methode: x.methoden.join("\n"), medien: x.medien.map(m => m.name).join("\n"), kommentar: x.kommentar, kommentarAp: x.kommentarAp || "" };
      return sps.map(([k]) => w[k] || "");
    });
    const genutzt = [...new Set(p.phasen.flatMap(x => x.soz || []))].filter(k => k !== "kl");
    return { kopf: sps.map(s => s[1]), schluessel: sps.map(s => s[0]), gewichte: sps.map(s => s[2]), zeilen,
      legende: sp.kurz && genutzt.length ? genutzt.map(k => `${SOZ_KURZ[k]} = ${SOZ_NAME[k]}`).join(", ") : "" };
  }

  /* ---------- Editor ---------- */
  const ZEILEN = "tbody tr[data-i]:not(.sv-res)"; // Phasen ohne die didaktische Reserve
  let S; // { sec, p, aendern, voll, meta }
  let offen = null; // Handy: aufgeklappte Phase (id)
  const fmt = n => n + " Min.";
  function html(p, meta) {
    const { esc, IC, uhr } = L(), sp = spalten(p), [lk, ki] = BESCHRIFTUNG[sp.beschriftung] || BESCHRIFTUNG.kurz;
    const summe = p.phasen.reduce((a, x) => a + (+x.min || 0), 0), spaltenZahl = 7 + !!sp.methode + !!sp.medien + !!sp.kommentar + !!sp.kommentarAp, S2 = sem();
    const koLeer = fachVon(p) === "deutsch" && S2 ? "z. B. Textbegegnung, stilles Erlesen …" : S2 ? "Fachliche Schwerpunktsetzung …" : "Begründung …";
    const eng = spaltenZahl >= 9, breit = spaltenZahl - (eng && sp.methode ? 1 : 0), methodeHtml = x => `<div class="sv-chips">${x.methoden.map((m, mi) => `<span class="sv-m" data-mi="${mi}"><span>${esc(m)}</span><button class="sv-m-weg" aria-label="Entfernen">${IC.weg}</button></span>`).join("")}<button class="pl-plus" data-methode data-tip="Methode wählen">${IC.plus}</button></div>`;
    let zeit = 0;
    const zeile = (x, i) => {
      const res = i === "r", von = zeit; if (!res) zeit += +x.min || 0;
      const tz = p.ziele.some(Boolean) ? `<div class="sv-tz">${p.ziele.map((z, j) => z ? `<button data-tz="${esc(meta[j].id)}" class="${(x.tz || []).includes(meta[j].id) ? "an" : ""}" data-tip="Teilziel ${j + 1}">${j + 1}</button>` : "").join("")}</div>` : "";
      const soz = SOZ.map(([k, n, s, t]) => { const pos = x.soz.indexOf(k); return `<button data-soz="${k}" class="${pos >= 0 ? "an" : ""}" data-tip="${esc(t || n)}">${s}${pos >= 0 && x.soz.length > 1 ? `<sup>${pos + 1}</sup>` : ""}</button>`; }).join("");
      const jgs = jgListe(p), jgx = jgText(x, p);
      const jg = jgs.length ? `<div class="sv-jg">${[...jgs].sort((a, b) => (x.jg || []).includes(String(b)) - (x.jg || []).includes(String(a))).map(n => { const an = (x.jg || []).includes(String(n)); return `<button data-jg="${n}" class="${an ? "an" : ""}" data-tip="${an ? "Nur für Klasse " + n + " – antippen zum Ändern" : "Phase nur für Klasse " + n}">${an ? "" : IC.plus}Kl. ${n}</button>`; }).join("")}</div>` : "";
      const vorschau = [x.lehrer, x.kinder].filter(Boolean).join(" → "), tags = [jgx, sozialText(x, true), ...x.methoden].filter(Boolean);
      return `<tr data-i="${i}" data-art="${res ? "reserve" : art(x.phase)}" class="${res ? "sv-res " : ""}${offen === x.id ? "offen" : ""}">
        <td class="sv-kurz"><button class="sv-kurz-b" data-auf aria-expanded="false"><span class="sv-k-zeit"><b>${res ? "+" + (+x.min || 0) : uhr(p.beginn, von)}</b><small>${res ? "" : (+x.min || 0) + " "}Min.</small></span>
          <span class="sv-k-mitte"><b>${esc(x.phase || "Phase")}</b>${vorschau ? `<span class="sv-k-text">${esc(vorschau)}</span>` : `<span class="sv-k-text leer">Antippen zum Planen</span>`}${tags.length ? `<span class="sv-k-tags">${tags.map(t => `<i>${esc(t)}</i>`).join("")}</span>` : ""}</span>
          <span class="sv-k-pfeil">${IC.zu}</span></button></td>
        <td class="sv-g">${res ? "" : `<button class="sv-zieh" data-tip="Ziehen zum Verschieben" aria-label="Verschieben">${IC.griff}</button>`}</td>
        <td class="sv-z"><div class="sv-min"><button class="sv-step" data-step="-1" aria-label="Eine Minute weniger">−</button><input type="number" inputmode="numeric" min="1" max="240" value="${esc(x.min)}" data-f="min" aria-label="Minuten"><span>Min.</span><button class="sv-step" data-step="1" aria-label="Eine Minute mehr">+</button></div><small>${res ? "wenn Zeit bleibt" : `${uhr(p.beginn, von)}–${uhr(p.beginn, von + (+x.min || 0))}`}</small></td>
        <td class="sv-ph"><div contenteditable="plaintext-only" class="sv-ph-n" spellcheck="false" data-f="phase" data-leer="Phase" role="textbox" aria-label="Phase">${esc(x.phase || (res ? RESERVE : ""))}</div>${tz}${jg}</td>
        <td class="sv-lk" data-l="${esc(lk)}"><div contenteditable="plaintext-only" data-f="lehrer" data-leer="${esc(lk)} …">${esc(x.lehrer)}</div>${auftragKnopf(x)}</td>
        <td class="sv-ki" data-l="${esc(ki)}"><div contenteditable="plaintext-only" data-f="kinder" data-leer="${esc(ki)} …">${esc(x.kinder)}</div>${x.teile?.length ? "" : `<button class="sv-7 sv-tl-neu" data-teileneu data-tip="Basis und Erweitert, Stationen, Rollen">${IC.plus}Gruppen</button>`}</td>
        <td class="sv-so" data-l="${eng && sp.methode ? "Sozialform und Methode" : "Sozialform"}" tabindex="0"><button class="sv-soz-k ${x.soz.length || x.ort ? "da" : ""}" data-sozwahl>${x.soz.length || x.ort ? esc(sozialText(x, true)) : `${IC.plus}<span>Sozialform</span>`}</button><div class="sv-soz">${soz}</div><button class="sv-ort ${x.ort ? "da" : ""}" data-ort>${x.ort ? esc(x.ort) : `${IC.plus}Raum`}</button>${eng && sp.methode ? `<div class="sv-mt-in">${methodeHtml(x)}</div>` : ""}</td>
        ${sp.methode && !eng ? `<td class="sv-mt" data-l="Methode" tabindex="0">${methodeHtml(x)}</td>` : ""}
        ${sp.medien ? `<td class="sv-me" data-l="Material" tabindex="0"><div class="pl-chips">${x.medien.map((m, mi) => L().chip(m, mi)).join("")}<button class="pl-plus" data-medium data-tip="Material hinzufügen">${IC.plus}</button></div></td>` : ""}
        ${sp.kommentar ? `<td class="sv-ko" data-l="${koName()}"><div contenteditable="plaintext-only" data-f="kommentar" data-leer="${koLeer}">${esc(x.kommentar)}</div></td>` : ""}
        ${sp.kommentarAp ? `<td class="sv-ko" data-l="Allgemeinpädagogischer Kommentar"><div contenteditable="plaintext-only" data-f="kommentarAp" data-leer="z. B. Motivation aufbauen …">${esc(x.kommentarAp || "")}</div></td>` : ""}
        <td class="sv-ak">${res ? "" : `<button class="sv-m-nur" data-schieb="-1" aria-label="Nach oben">${IC.hoch}</button><button class="sv-m-nur" data-schieb="1" aria-label="Nach unten">${IC.runter}</button><button data-kopie data-tip="Duplizieren" aria-label="Duplizieren">${IC.kopie}</button>`}<button data-weg data-tip="Entfernen" aria-label="Entfernen">${IC.muell}</button><button class="sv-m-nur sv-fertig" data-auf>Fertig</button></td></tr>
        ${x.teile?.length ? `<tr class="sv-tl ${offen === x.id ? "offen" : ""}" data-tl="${i}"><td colspan="${breit}"><div class="sv-teile">${x.teile.map((y, j) => `<div class="sv-teil" data-j="${j}"><div contenteditable="plaintext-only" class="sv-teil-n" data-tf="n" data-leer="Gruppe">${esc(y.n)}</div><div contenteditable="plaintext-only" data-tf="t" data-leer="Was tut diese Gruppe?">${esc(y.t)}</div><button class="sv-m-weg" data-teilweg aria-label="Gruppe entfernen">${IC.weg}</button></div>`).join("")}<button class="pl-plus" data-teilplus aria-label="Gruppe hinzufügen" data-tip="Gruppe">${IC.plus}</button></div></td></tr>` : ""}
        ${res ? "" : `<tr class="sv-zw" data-nach="${i}"><td colspan="${breit}"><button data-einfuegen="${i}" aria-label="Phase einfügen">${IC.plus}</button></td></tr>`}`;
    };
    const kopf = [["sv-g", ""], ["sv-z", "Zeit"], ["sv-ph", "Phase"], ["", lk], ["", ki], ["sv-so", eng && sp.methode ? "Sozialform / Methode" : "Sozialform", "Plenum, Einzel-, Partner- oder Gruppenarbeit"],
      sp.methode && !eng && ["sv-mt", "Methode", "Handlungsmuster, z. B. Unterrichtsgespräch, Versuch"], sp.medien && ["sv-me", "Medien / Material"], sp.kommentar && ["sv-ko", koName(), S2 ? "Schwerpunktsetzung der Fachlichkeit" : "Didaktisch-methodische Begründung"], sp.kommentarAp && ["sv-ko", "Allgemeinpädagogischer Kommentar", "Allgemeinpädagogische Bezüge"], ["sv-ak", ""]].filter(Boolean);
    return `<div class="sv-kopf"><h3>Verlauf</h3><span class="pl-summe ${summe === p.dauer ? "ok" : "ab"}" data-tip="${summe < p.dauer ? `Noch ${p.dauer - summe} Min. frei` : summe > p.dauer ? `${summe - p.dauer} Min. zu viel` : "Passt genau"}">${summe} / ${p.dauer} Min.</span>
        <span class="sv-knoepfe"><button class="sv-k" id="svVorlage" data-tip="Artikulation aus Vorlage">${IC.vorlage}<span>Vorlage</span></button><button class="sv-k" id="svSpalten" data-tip="Spalten und Beschriftung">${IC.spalten}<span>Spalten</span></button></span></div>
      ${leiste(p, summe)}
      <div class="sv-tab"><table class="sv-t ${eng ? "eng" : ""}"><thead><tr>${kopf.map(([c, n, t]) => `<th class="${c}">${t ? `<span data-tip="${t}">${n}</span>` : n}</th>`).join("")}</tr></thead>
      <tbody>${p.phasen.map(zeile).join("")}${p.reserve ? zeile(p.reserve, "r") : ""}</tbody></table></div>
      <div class="sv-fuss"><button class="pl-klein" id="svNeu">${IC.plus}Phase</button>${p.reserve ? "" : `<button class="pl-klein" id="svReserve" data-tip="Zählt nicht zur Dauer">${IC.plus}Didaktische Reserve</button>`}${S2 ? pruefpunkte(p, meta) : ""}</div>`;
  }
  /* Vollständiger Arbeitsauftrag: 7 Aspekte zum Ausschreiben oder Abhaken (Fachseminar Mathematik, S. 15) */
  const auftragZahl = x => (x.auftrag || []).filter(Boolean).length;
  const auftragKnopf = x => { const n = auftragZahl(x); return `<button class="sv-7 ${n && n < 7 ? "teil" : n === 7 ? "voll" : ""}" data-auftrag data-tip="Vollständiger Arbeitsauftrag (7 Aspekte)">Auftrag${n ? ` ${n}/7` : ""}</button>`; };
  /* Prüfpunkte nach den Hinweisen des Studienseminars */
  function pruefpunkte(p, meta) {
    const { esc, sLink } = L(), f = fachVon(p), ph = p.phasen.filter(x => norm(x.phase) || +x.min), aus = [];
    const pk = (ok, opt, name, tip, key) => { const hand = key && !ok && (p.haken || {})[key]; ok = ok || hand; return `<span class="zw-p ${ok ? "ok" : ""} ${opt ? "opt" : ""} ${key ? "klick" : ""}" ${key ? `data-haken="${key}" role="button" tabindex="0"` : ""} data-tip="${esc(key ? (hand ? "Selbst abgehakt – klicken zum Entfernen" : ok ? tip : tip + " · klicken zum Abhaken") : tip)}">${ok ? "✓" : opt ? "○" : "!"} ${esc(name)}</span>`; };
    const tzIds = p.ziele.map((z, i) => z && norm(z) ? meta[i]?.id : null).filter(Boolean);
    if (tzIds.length) aus.push(pk(tzIds.every(id => ph.some(x => (x.tz || []).includes(id))), false, "Teilziele zugeordnet", "Teilziele in der Planungstabelle der Phase der Stunde zuordnen"));
    if (ph.length) aus.push(pk(["reflexion", "sicherung"].includes(art(ph[ph.length - 1].phase)) && !/^(nach dem hören|anschlussphase|bezeichnen|generalisierung)/i.test(ph[ph.length - 1].phase), false, "Abschluss", "Jede Stunde muss zwingend mit einem Abschluss/Feedback enden: Ergebnissicherung, abschließende Würdigung/Rückmeldung durch den Lehrenden an die SuS sowie ein Ausblick auf den folgenden Unterricht"));
    const refl = ph.find(x => /reflexion/i.test(x.phase));
    if (ph.length) aus.push(pk(!!refl && +refl.min >= 6 && +refl.min <= 10, true, "Reflexion ca. 8 Min.", "Zeit einplanen: ca. 8 Minuten – nicht jede Stunde beinhaltet eine ausführliche Reflexion", "reflexion"));
    if (f === "deutsch") {
      const lb = [p.grobMeta?.kb, p.grobMeta2?.kb].filter(Boolean);
      if (lb.length === 2 && tzIds.length) { const imVerlauf = new Set(ph.flatMap(x => (x.tz || []).map(id => meta.find(m => m.id === id)?.kb)).filter(Boolean)); aus.push(pk(lb.every(b => imVerlauf.has(b)), false, "beide Lernbereiche im Verlauf", "Beide Lernbereiche müssen ersichtlich sein (über die zugeordneten Teilziele)")); }
    }
    return aus.length ? `<span class="sv-pr">${aus.join("")}${sLink("ref-ma-hinweise-unterrichtsplanung", "6–8", "Hinweise zur Unterrichtsplanung: Verlaufsplanung, Einstieg, Reflexion und Abschluss")}</span>` : "";
  }
  const norm = t => String(t || "").replace(/\s+/g, " ").trim();

  /* Zeitleiste: Phasen als Abschnitte in Zeitlänge; Grenzen ziehen ändert die Minuten */
  function leiste(p, summe) {
    const { esc, uhr } = L(), gesamt = Math.max(summe, p.dauer) || 1;
    return `<div class="sv-leiste-w"><span class="sv-uhr">${uhr(p.beginn, 0)}</span><div class="sv-leiste" id="svLeiste">
      ${p.phasen.map((x, i) => `<div class="sv-seg" data-i="${i}" data-art="${art(x.phase)}" style="flex:${+x.min || 0.0001} 1 0"><span><b>${esc(x.phase || "Phase")}</b><small>${x.min}</small></span><i class="sv-grenze" data-g="${i}"></i></div>`).join("")}
      ${summe < p.dauer ? `<div class="sv-seg frei" style="flex:${p.dauer - summe} 1 0"><span><small>${p.dauer - summe} frei</small></span></div>` : ""}
      ${summe > p.dauer ? `<div class="sv-ende" style="left:${p.dauer / gesamt * 100}%" data-tip="Stundenende"></div>` : ""}
      </div><span class="sv-uhr">${uhr(p.beginn, p.dauer)}</span>${p.reserve ? `<div class="sv-leiste-res" data-res style="flex:0 1 ${Math.min(25, (+p.reserve.min || 5) / gesamt * 100).toFixed(1)}%" data-tip="Didaktische Reserve, wenn Zeit bleibt"><span><b>Reserve</b><small>${+p.reserve.min || 0}</small></span></div>` : ""}</div>`;
  }

  function zeigen(sec, p, opt) {
    S = { sec, p, ...opt };
    sec.innerHTML = html(p, opt.meta);
    if (opt.lesen) lesenBinden(); else binden();
  }
  const neu = () => zeigen(S.sec, S.p, S);
  const geaendert = (neuZeichnen) => { S.aendern(); if (neuZeichnen) neu(); };
  const zeitNachziehen = () => {
    const { uhr } = L(), p = S.p; let z = 0;
    L().$$(ZEILEN, S.sec).forEach((tr, i) => { const m = +p.phasen[i].min || 0; L().$(".sv-z small", tr).textContent = `${uhr(p.beginn, z)}–${uhr(p.beginn, z + m)}`; const k = L().$(".sv-k-zeit", tr); if (k) k.innerHTML = `<b>${uhr(p.beginn, z)}</b><small>${m} Min.</small>`; z += m; });
    const s = L().$(".pl-summe", S.sec); s.textContent = `${z} / ${p.dauer} Min.`; s.className = `pl-summe ${z === p.dauer ? "ok" : "ab"}`;
    const alt = L().$(".sv-leiste-w", S.sec); const d = document.createElement("div"); d.innerHTML = leiste(p, z); alt.replaceWith(d.firstElementChild); leisteBinden(); pruefNachziehen();
  };

  const pruefNachziehen = () => {
    const f = L().$(".sv-fuss", S.sec); if (!f || !sem()) return;
    const alt = L().$(".sv-pr", f), d = document.createElement("div"); d.innerHTML = pruefpunkte(S.p, S.meta);
    if (alt) alt.replaceWith(...d.childNodes); else f.append(...d.childNodes);
  };

  /* Nur ansehen: Zeitleiste springt zur Phase, Handy klappt auf, Aufträge lassen sich lesen */
  function lesenBinden() {
    const { $, $$ } = L(), sec = S.sec, p = S.p, von = i => i === "r" ? p.reserve : p.phasen[+i];
    $("tbody", sec).onclick = e => {
      const tr = e.target.closest("tr[data-i]"), x = tr && von(tr.dataset.i); if (!x) return;
      if (e.target.closest("[data-auf]")) { const auf = offen !== x.id; offen = auf ? x.id : null; $$("tbody tr", sec).forEach(r => r.classList.toggle("offen", auf && (r === tr || r.dataset.tl === tr.dataset.i))); }
      else if (e.target.closest("[data-auftrag]")) auftragLesen(e.target.closest("[data-auftrag]"), x);
    };
    leisteBinden();
  }
  function binden() {
    const { $, $$ } = L(), sec = S.sec, p = S.p, tb = $("tbody", sec);
    const fuss = $(".sv-fuss", sec);
    if (fuss) { const haken = e => { const h = e.target.closest("[data-haken]"); if (!h) return; p.haken = { ...(p.haken || {}) }; if (p.haken[h.dataset.haken]) delete p.haken[h.dataset.haken]; else p.haken[h.dataset.haken] = true; S.aendern(); pruefNachziehen(); };
      fuss.onclick = haken; fuss.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); haken(e); } }; }
    const zeileVon = e => { const tr = e.target.closest("tr[data-i]"); return !tr ? [-1] : tr.dataset.i === "r" ? [-1, p.reserve, tr] : [+tr.dataset.i, p.phasen[+tr.dataset.i], tr]; };
    tb.oninput = e => {
      const tf = e.target.dataset.tf; if (tf) { (k => k === "r" ? p.reserve : p.phasen[+k])(e.target.closest("[data-tl]").dataset.tl).teile[+e.target.closest("[data-j]").dataset.j][tf] = e.target.innerText.trim(); S.aendern(); return; }
      const f = e.target.dataset.f, [, x, tr] = zeileVon(e); if (!f || !x) return;
      if (f === "min") { x.min = Math.max(0, Math.round(+e.target.value) || 0); S.aendern(); zeitNachziehen(); return; }
      x[f] = e.target.isContentEditable ? e.target.innerText.trim() : e.target.value;
      if (f === "phase" && x !== p.reserve) { tr.dataset.art = art(x.phase); const seg = $(`.sv-seg[data-i="${tr.dataset.i}"]`, sec); if (seg) { seg.dataset.art = tr.dataset.art; $("b", seg).textContent = x.phase || "Phase"; } pruefNachziehen(); }
      S.aendern();
    };
    tb.onclick = e => {
      const [i, x] = zeileVon(e), nimm = a => e.target.closest(`[data-${a}]`);
      let b;
      if ((b = nimm("einfuegen"))) { const n = +b.dataset.einfuegen, np = neuePhase("", 5); p.phasen.splice(n + 1, 0, np); offen = np.id; geaendert(true); fokus(n + 1, "phase"); return; }
      const tl = e.target.closest("[data-tl]"); if (tl) { const y = tl.dataset.tl === "r" ? p.reserve : p.phasen[+tl.dataset.tl];
        if (nimm("teilplus")) { y.teile.push({ n: "", t: "" }); geaendert(true); L().$$(`[data-tl="${tl.dataset.tl}"] .sv-teil-n`, S.sec).at(-1)?.focus(); }
        else if (nimm("teilweg")) { y.teile.splice(+e.target.closest("[data-j]").dataset.j, 1); if (!y.teile.length) delete y.teile; geaendert(true); }
        return; }
      if (!x) return;
      if (nimm("teileneu")) { teileWaehlen(nimm("teileneu"), x, i); return; }
      if (nimm("auf")) { offen = offen === x.id ? null : x.id; neu(); if (offen) { const tr = L().$(`tbody tr[data-i="${i < 0 ? "r" : i}"]`, S.sec); tr?.scrollIntoView({ block: "start", behavior: "smooth" }); } return; }
      if ((b = nimm("step"))) { x.min = Math.max(1, Math.min(240, (+x.min || 0) + +b.dataset.step)); L().$('[data-f="min"]', b.closest("tr")).value = x.min; S.aendern(); zeitNachziehen(); return; }
      if ((b = nimm("schieb"))) { const j = i + +b.dataset.schieb; if (j < 0 || j >= p.phasen.length) return; p.phasen.splice(j, 0, p.phasen.splice(i, 1)[0]); geaendert(true); return; }
      if ((b = nimm("soz"))) { const k = b.dataset.soz; x.soz = x.soz.includes(k) ? x.soz.filter(y => y !== k) : [...x.soz, k]; geaendert(true); }
      else if (nimm("sozwahl")) sozWaehlen(nimm("sozwahl"), x);
      else if (nimm("ort")) ortWaehlen(nimm("ort"), x);
      else if (nimm("methode")) methodeWaehlen(nimm("methode"), x);
      else if (e.target.closest(".sv-m-weg")) { x.methoden.splice(+e.target.closest(".sv-m").dataset.mi, 1); geaendert(true); }
      else if ((b = nimm("tz"))) { const id = b.dataset.tz; x.tz = (x.tz || []).includes(id) ? x.tz.filter(y => y !== id) : [...(x.tz || []), id]; S.aendern(); S.voll(); }
      else if ((b = nimm("jg"))) { const l = jgListe(p), s2 = new Set((x.jg || []).map(String)); s2.has(b.dataset.jg) ? s2.delete(b.dataset.jg) : s2.add(b.dataset.jg); if (!s2.size || l.every(n => s2.has(String(n)))) delete x.jg; else x.jg = [...s2].sort(); geaendert(true); }
      else if ((b = nimm("auftrag"))) auftragWaehlen(b, x);
      else if (nimm("medium")) L().mediumWaehlen(nimm("medium"), p, x, () => { S.aendern(); S.voll(); });
      else if (e.target.closest(".pl-chip-weg")) { e.preventDefault(); x.medien.splice(+e.target.closest(".pl-chip").dataset.mi, 1); S.aendern(); S.voll(); }
      else if (nimm("kopie")) { const k = structuredClone(x); k.id = L().uid(); p.phasen.splice(i + 1, 0, k); geaendert(true); }
      else if (nimm("weg") && x === p.reserve) { delete p.reserve; geaendert(true); hinweis("Didaktische Reserve entfernt", () => { p.reserve = x; geaendert(true); }); }
      else if (nimm("weg")) { const weg = p.phasen.splice(i, 1)[0]; geaendert(true); hinweis(`„${weg.phase || "Phase"}“ entfernt`, () => { p.phasen.splice(i, 0, weg); geaendert(true); }); }
      /* Auswahlfelder (Sozialform, Methode, Material): ein Klick irgendwo in die Zelle öffnet die Auswahl */
      else if (!e.target.closest("a,input,.sv-m,.pl-chip")) { const td = e.target.closest("td.sv-so,td.sv-mt,td.sv-me"); if (td) zelleOeffnen(td, x, "", !!e.target.closest(".sv-mt-in")); else fokusZelle(e.target); }
    };
    /* Klick neben das Textfeld einer Zelle (Rand, Leerraum): Cursor ins Feld */
    const fokusZelle = ziel => { const td = ziel.closest("td.sv-lk,td.sv-ki,td.sv-ko"); const d = td && !ziel.closest("[contenteditable],button") && td.querySelector("[contenteditable]"); if (d) { d.focus(); const r = document.createRange(); r.selectNodeContents(d); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); } };
    /* Auswahlzelle öffnen; mit „taste“ (erstes getipptes Zeichen) landet es direkt im Suchfeld der Auswahl */
    const zelleOeffnen = (td, x, taste, inMethode) => {
      if (inMethode) { methodeWaehlen(td, x); return; }
      if (td.classList.contains("sv-so")) { if (matchMedia("(max-width:700px)").matches) return; sozWaehlen(td, x); return; }
      if (td.classList.contains("sv-mt")) methodeWaehlen(td, x);
      else L().mediumWaehlen(td, S.p, x, () => { S.aendern(); S.voll(); });
      if (taste) { const inp = document.querySelector(".pl-pop input[type=text],.pl-pop input:not([type])"); if (inp) { inp.value = taste; inp.focus(); inp.dispatchEvent(new Event("input", { bubbles: true })); } }
    };
    /* Tastatur: Strg+Enter neue Phase darunter, Alt+↑/↓ verschieben */
    tb.onkeydown = e => {
      const [i, xz] = zeileVon(e); if (i < 0) return;
      const f = e.target.dataset.f;
      if (e.target.matches?.("td.sv-so,td.sv-mt,td.sv-me") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); zelleOeffnen(e.target, xz); return; }
        if (e.key.length === 1 && !e.target.classList.contains("sv-so")) { e.preventDefault(); zelleOeffnen(e.target, xz, e.key); return; }
      }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); p.phasen.splice(i + 1, 0, neuePhase("", 5)); geaendert(true); fokus(i + 1, "phase"); }
      else if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); const j = i + (e.key === "ArrowUp" ? -1 : 1); if (j < 0 || j >= p.phasen.length) return; p.phasen.splice(j, 0, p.phasen.splice(i, 1)[0]); geaendert(true); fokus(j, f); }
      else if (e.key === "Enter" && f === "phase") { e.preventDefault(); fokus(i, "lehrer"); }
    };
    tb.addEventListener("pointerdown", ziehenStart);
    tb.addEventListener("focusin", e => { const n = e.target.closest(".sv-ph-n"); if (n && !window.Mobil?.handy?.()) phaseVorschlag(n, false); });
    tb.addEventListener("input", e => { const n = e.target.closest(".sv-ph-n"); if (n && document.querySelector(".pl-pop.sv-pop-ph")) phaseVorschlag(n, true); });
    $("#svNeu", sec).onclick = () => { const r = Math.max(5, p.dauer - p.phasen.reduce((a, x) => a + (+x.min || 0), 0)), np = neuePhase("", Math.min(r, 20)); p.phasen.push(np); offen = np.id; geaendert(true); fokus(p.phasen.length - 1, "phase"); };
    $("#svReserve", sec)?.addEventListener("click", () => { p.reserve = neuePhase(RESERVE, 5); offen = p.reserve.id; geaendert(true); $('tr.sv-res [data-f="kinder"]', sec)?.focus(); });
    $("#svVorlage", sec).onclick = e => vorlageWaehlen(e.currentTarget);
    $("#svSpalten", sec).onclick = e => spaltenWaehlen(e.currentTarget);
    leisteBinden();
  }
  const fokus = (i, f) => { const tr = L().$$(ZEILEN, S.sec)[i]; const el = tr && L().$(`[data-f="${f || "phase"}"]`, tr); if (el) { el.focus(); if (el.isContentEditable) { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); getSelection().removeAllRanges(); getSelection().addRange(r); } } };

  /* Zeitleiste: Grenze ziehen (verschiebt Minuten zwischen zwei Phasen; die letzte Grenze verlängert/verkürzt), Klick auf Abschnitt springt zur Zeile */
  function leisteBinden() {
    const { $, $$ } = L(), p = S.p, bar = $("#svLeiste", S.sec); if (!bar) return;
    const resB = $("[data-res]", S.sec); if (resB) resB.onclick = () => { if (window.Mobil?.handy?.()) { offen = p.reserve.id; $("tr.sv-res", S.sec)?.classList.add("offen"); } const tr = $("tr.sv-res", S.sec); tr?.scrollIntoView({ block: "nearest", behavior: "smooth" }); tr?.classList.add("blink"); setTimeout(() => tr?.classList.remove("blink"), 900); };
    bar.onclick = e => { if (e.target.closest(".sv-grenze")) return; const s = e.target.closest(".sv-seg[data-i]"); if (!s) return; if (window.Mobil?.handy?.()) { offen = p.phasen[+s.dataset.i]?.id; if (S.lesen) $$("tbody tr", S.sec).forEach(r => r.classList.toggle("offen", r.dataset.i === s.dataset.i || r.dataset.tl === s.dataset.i)); else neu(); } const tr = $$(ZEILEN, S.sec)[+s.dataset.i]; tr?.scrollIntoView({ block: "nearest", behavior: "smooth" }); tr?.classList.add("blink"); setTimeout(() => tr?.classList.remove("blink"), 900); };
    if (!S.lesen) bar.onpointerdown = e => {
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
        [i, i + 1].forEach(k => { if (!segs[k]) return; segs[k].style.flexGrow = p.phasen[k].min; $("small", segs[k]).textContent = p.phasen[k].min; const inp = $$(ZEILEN, S.sec)[k]?.querySelector('[data-f="min"]'); if (inp) inp.value = p.phasen[k].min; });
        const frei = $(".sv-seg.frei", bar); if (frei && letzte) { const r = p.dauer - p.phasen.reduce((s, x) => s + (+x.min || 0), 0); frei.style.flexGrow = Math.max(0, r); $("small", frei).textContent = r > 0 ? r + " frei" : ""; }
      };
      g.onpointerup = () => { g.onpointermove = g.onpointerup = null; bar.classList.remove("zieht"); document.body.style.cursor = ""; S.aendern(); zeitNachziehen(); };
    };
  }

  /* Zeilen ziehen am Griff */
  function ziehenStart(e) {
    const h = e.target.closest(".sv-zieh"); if (!h) return;
    e.preventDefault();
    const { $$ } = L(), p = S.p, tr = h.closest("tr"), von = +tr.dataset.i, zeilen = $$(ZEILEN, S.sec);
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
  function teileWaehlen(knopf, x, i) {
    const { pop, esc } = L(), V = [["Basis", "Erweitert"], ["Station 1", "Station 2", "Station 3"], ["Halbe Klasse A", "Halbe Klasse B"], ["Gruppe 1", "Gruppe 2"]];
    pop(knopf, `<div class="pl-pop-titel">Nicht alle tun dasselbe</div>${V.map((v, j) => `<button class="pl-pop-eintrag" data-v="${j}">${esc(v.join(" · "))}</button>`).join("")}`, pp => {
      pp.onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; x.teile = V[+b.dataset.v].map(n => ({ n, t: "" })); pp.remove(); geaendert(true); L().$(`[data-tl="${i}"] [data-tf="t"]`, S.sec)?.focus(); };
    });
  }
  function auftragLesen(knopf, x) {
    const { pop, esc } = L();
    pop(knopf, `<div class="pl-pop-titel sv-pop-k">Arbeitsauftrag</div><dl class="sv-7l">${auftragListe(x).map(([n, t]) => `<dt>${esc(n)}</dt><dd>${esc(t)}</dd>`).join("")}</dl>`, pp => pp.classList.add("sv-pop-7"));
  }
  function auftragWaehlen(knopf, x) {
    const { pop, esc } = L(), wert = i => x.auftrag?.[i] || "";
    pop(knopf, `<div class="pl-pop-titel sv-pop-k">Arbeitsauftrag${L().sLink("ref-ma-fachseminar-1", "15", "Fachseminar Mathematik: vollständige Arbeitsaufträge/Instruktionen beinhalten folgende 7 Aspekte")}</div>
      ${[6, 0, 1, 2, 3, 4, 5].map(i => `<div class="sv-7z"><label class="sv-sch"><input type="checkbox" data-a="${i}" ${wert(i) ? "checked" : ""}><span></span>${esc(AUFTRAG[i])}</label><textarea rows="1" data-at="${i}" aria-label="${esc(AUFTRAG[i])}">${esc(typeof wert(i) === "string" ? wert(i) : "")}</textarea></div>`).join("")}`, pp => {
      pp.classList.add("sv-pop-7");
      const hoehe = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; }; L().$$("textarea", pp).forEach(hoehe);
      const setze = (i, w) => { const l = AUFTRAG.map((_, j) => j === i ? w : wert(j)); if (l.some(Boolean)) x.auftrag = l; else delete x.auftrag; S.aendern();
        const n = auftragZahl(x); knopf.textContent = "Auftrag" + (n ? ` ${n}/7` : ""); knopf.className = `sv-7 ${n && n < 7 ? "teil" : n === 7 ? "voll" : ""}`; };
      pp.oninput = e => { const i = e.target.dataset.at; if (i == null) return; hoehe(e.target); setze(+i, e.target.value.trim()); pp.querySelector(`[data-a="${i}"]`).checked = !!e.target.value.trim(); };
      pp.onchange = e => { const i = e.target.dataset.a; if (i == null) return; const t = pp.querySelector(`[data-at="${i}"]`); if (e.target.checked) { setze(+i, t.value.trim() || true); if (!t.value.trim()) t.focus(); } else { t.value = ""; hoehe(t); setze(+i, ""); } };
    });
  }
  /* Phasennamen: HSK-Begriffe (Sachunterricht/Schulgarten) gruppiert, sonst die Phasen der Fach-Vorlagen und die allgemeinen */
  function phaseVorschlag(feld, filtern) {
    const { pop, esc, IC } = L(), p = S.p, f = fachVon(p);
    const hsk = sem() && ["sachunterricht", "schulgarten"].includes(f);
    const aktuell = norm(feld.innerText);
    const roh = hsk ? HSK_PH.gruppen.map(([g, l]) => [g, l])
      : [[sem() ? "Studienseminar" : "Phasen", [...new Set((sem() ? (FACH_VL[f] || [SEM_ALLG]) : VORLAGEN).flatMap(v => v.ph.map(x => x[0])))]], ["Weitere", PHASEN]];
    const schon = new Set(); roh.forEach(g => { g[1] = g[1].filter(n => !schon.has(n) && schon.add(n)); });
    const liste = q => {
      q = q.toLowerCase();
      const gr = roh.map(([g, l]) => [g, q ? l.filter(n => n.toLowerCase().includes(q)) : l]).filter(g => g[1].length);
      if (!gr.length) return `<div class="sv-ph-leer">Keine passende Phase</div>`;
      const zu = g => !q && !hsk && g === "Weitere" && !(roh[1]?.[1] || []).includes(aktuell);
      return `<div class="sv-ph-g ${hsk ? "drei" : ""}">${gr.map(([g, l]) => `<div class="sv-ph-gr ${zu(g) ? "zu" : ""}"><h6>${zu(g) || g === "Weitere" && !hsk ? `<button class="sv-ph-auf" data-auf>${esc(g)}<i>${l.length}</i>${IC.runter || ""}</button>` : esc(g)}</h6><div class="sv-ph-l">${l.map(n => `<button data-phn="${esc(n)}" class="${n === aktuell ? "an" : ""}">${esc(n)}</button>`).join("")}</div></div>`).join("")}</div>`;
    };
    const offenPop = document.querySelector(".pl-pop.sv-pop-ph");
    if (offenPop && offenPop.dataset.feld === feld.closest("tr").dataset.i) {
      if (filtern) { const q = norm(feld.innerText); const e = offenPop.querySelector(".sv-ph-liste"); if (e) e.innerHTML = liste(q); }
      return;
    }
    const html = `<div class="sv-ph-kopf"><label class="sv-ph-such"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="Phase suchen" spellcheck="false" autocomplete="off"></label>${hsk ? `<span class="sv-ph-q">${f === "schulgarten" ? "Schulgarten" : "Sachunterricht"} ${L().sLink(HSK_PH.buch, HSK_PH.seite, HSK_PH.name)}</span>` : ""}</div>
      <div class="sv-ph-liste">${liste("")}</div>`;
    pop(feld, html, pp => {
      pp.classList.add("sv-pop-ph"); pp.dataset.feld = feld.closest("tr").dataset.i;
      const such = pp.querySelector(".sv-ph-such input"), box = pp.querySelector(".sv-ph-liste");
      const nehmen = n => { feld.innerText = n; feld.dispatchEvent(new Event("input", { bubbles: true })); pp.remove(); fokus(+feld.closest("tr").dataset.i, "lehrer"); };
      such.oninput = () => { box.innerHTML = liste(norm(such.value)); };
      such.onkeydown = e => {
        if (e.key === "Enter") { e.preventDefault(); const b = box.querySelector("[data-phn]:not(.sv-ph-gr.zu *)"); if (b) nehmen(b.dataset.phn); else if (norm(such.value)) nehmen(norm(such.value)); }
        if (e.key === "Escape") { e.stopPropagation(); pp.remove(); }
      };
      pp.addEventListener("pointerdown", e => { if (e.target.closest("[data-phn],[data-auf]")) e.preventDefault(); });
      pp.onclick = e => {
        const a = e.target.closest("[data-auf]"); if (a) { a.closest(".sv-ph-gr").classList.toggle("zu"); return; }
        const b = e.target.closest("[data-phn]"); if (b) nehmen(b.dataset.phn);
      };
    });
  }
  function vorlageWaehlen(knopf) {
    const { pop, esc, IC, $ } = L(), p = S.p, eigene = lesen(LS_VL, []);
    const inhalt = p.phasen.some(x => x.lehrer || x.kinder || x.medien.length || x.methoden.length || x.kommentar);
    const balken = ph => { const s = ph.reduce((a, x) => a + x[1], 0); return `<span class="sv-vl-b">${ph.map(([n, m]) => `<i data-art="${art(n)}" style="flex:${m}"></i>`).join("")}</span>`; };
    const karte = (v, eigen) => `<div class="sv-vl" role="button" tabindex="0" data-v="${esc(v.id)}"><b>${esc(v.name)}</b>${balken(v.ph)}<small>${esc(v.ph.map(x => x[0]).join(" · "))}</small>${v.quelle ? `<small class="q">${esc(v.quelle)}${v.buch ? L().sLink(v.buch, v.seite, v.quelle) : ""}</small>` : ""}${eigen ? `<span class="sv-vl-weg" data-vweg="${esc(v.id)}" data-tip="Vorlage löschen">${IC.muell}</span>` : ""}</div>`;
    /* Studienseminar: Vorlagen des Fachs zuerst (Deutsch: Lernbereiche dieser Stunde vorn), die allgemeinen darunter */
    const f = fachVon(p), FN = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken" };
    let fachHtml = "";
    if (sem() && FACH_VL[f]) {
      const lbS = [p.grobMeta?.kb, p.grobMeta2?.kb].filter(Boolean), l = FACH_VL[f];
      const vorn = f === "deutsch" && lbS.length ? l.filter(v => (v.lb || []).some(b => lbS.includes(b))) : [];
      fachHtml = vorn.length ? `<div class="sv-vor-t">${FN[f]} · Lernbereiche dieser Stunde</div>${vorn.map(v => karte(v)).join("")}<div class="sv-vor-t">${FN[f]} · weitere</div>${l.filter(v => !vorn.includes(v)).map(v => karte(v)).join("")}`
        : `<div class="sv-vor-t">${FN[f] || "Studienseminar"}</div>${l.map(v => karte(v)).join("")}`;
    }
    pop(knopf, `<div class="pl-pop-titel">Artikulation</div>${fachHtml}${fachHtml ? `<div class="sv-vor-t">Allgemein</div>` : ""}${VORLAGEN.filter(v => !fachHtml || v.id !== "seminar").map(v => karte(v)).join("")}
      ${eigene.length ? `<div class="sv-vor-t">Eigene Vorlagen</div>${eigene.map(v => karte(v, true)).join("")}` : ""}
      <button class="pl-pop-eintrag leise" id="svVlSpeichern">${IC.plus}Diesen Verlauf als Vorlage speichern</button>`, pp => {
      pp.classList.add("sv-pop-vl");
      pp.onkeydown = e => { if (e.key === "Enter" && e.target.matches(".sv-vl")) { e.preventDefault(); e.target.click(); } };
      pp.onclick = e => {
        if (e.target.closest(".pl-s")) return;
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
        const v = [...VORLAGEN, ...Object.values(FACH_VL).flat(), ...eigene].find(y => y.id === k.dataset.v);
        if (inhalt && !k.classList.contains("frage")) { k.classList.add("frage"); k.dataset.frage = `Ersetzt ${p.phasen.length} Phasen samt Einträgen – nochmal klicken`; return; }
        const alt = structuredClone(p.phasen);
        p.phasen = anwenden(v, p.dauer); p.vorlage = v.id; pp.remove(); geaendert(true);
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
    pop(knopf, `<div class="pl-pop-titel">Spalten</div>${schalter("methode", "Methode")}${schalter("medien", "Medien / Material")}${schalter("kommentar", koName())}${fachVon(p) === "deutsch" ? schalter("kommentarAp", "Allgemeinpädagogischer Kommentar") : ""}
      <div class="pl-pop-titel">Beschriftung</div>${Object.entries(BESCHRIFTUNG).map(([k, [a, b]]) => `<label class="sv-rad"><input type="radio" name="svBes" value="${k}" ${sp.beschriftung === k ? "checked" : ""}><span></span>${esc(a)} · ${esc(b)}</label>`).join("")}
      <div class="pl-pop-titel">Export</div>${schalter("kurz", "Sozialformen abkürzen (EA, PA, GA)")}`, pp => {
      pp.classList.add("sv-pop-sp");
      pp.onchange = e => {
        const t = e.target; p.spalten = { ...spalten(p), ...(t.dataset.sp ? { [t.dataset.sp]: t.checked } : { beschriftung: t.value }) };
        const { methode, medien, kommentar, kurz, beschriftung } = p.spalten; schreiben(LS_SP, { methode, medien, kommentar, kurz, beschriftung }); // kommentarAp gilt je Stunde (nur Deutsch) // gilt auch für neue Stunden
        geaendert(true); L().$("#svSpalten", S.sec)?.click();
      };
    });
  }
  /* Minuten der Phasen im gleichen Verhältnis auf eine neue Summe bringen */
  function skalieren(phasen, ziel) {
    const f = ziel / (phasen.reduce((a, x) => a + (+x.min || 0), 0) || 1), mins = phasen.map(x => Math.max(1, Math.round((+x.min || 0) * f)));
    let diff = ziel - mins.reduce((a, b) => a + b, 0);
    const reihe = mins.map((m, i) => i).sort((a, b) => mins[b] - mins[a]);
    for (let k = 0; diff !== 0 && k < 500; k++) { const i = reihe[k % reihe.length]; if (diff > 0) { mins[i]++; diff--; } else if (mins[i] > 1) { mins[i]--; diff++; } }
    phasen.forEach((x, i) => x.min = mins[i]);
  }
  /* Dauer geändert, Verlauf stammt aus einer Vorlage: kurz nachfragen, ob die Minuten mitgehen sollen */
  function dauerGeaendert(p, alt, fertig) {
    if (!p.vorlage || !p.phasen?.length || alt === p.dauer) return;
    const summe = p.phasen.reduce((a, x) => a + (+x.min || 0), 0); if (!summe) return;
    const ziel = summe === alt ? p.dauer : Math.max(p.phasen.length, Math.round(summe * p.dauer / alt));
    document.querySelector(".sv-toast")?.remove();
    const t = document.createElement("div"); t.className = "sv-toast sv-frage";
    t.innerHTML = `<span>Phasen auf ${p.dauer} Min. anpassen?</span><button data-ja>Anpassen</button><button data-nein class="nein">Nein</button>`;
    document.body.append(t); requestAnimationFrame(() => t.classList.add("da"));
    const weg = () => { t.classList.remove("da"); setTimeout(() => t.remove(), 250); }, zeit = setTimeout(weg, 10000);
    t.querySelector("[data-nein]").onclick = () => { clearTimeout(zeit); weg(); };
    t.querySelector("[data-ja]").onclick = () => {
      clearTimeout(zeit); weg();
      const vorher = p.phasen.map(x => x.min); skalieren(p.phasen, ziel); fertig();
      setTimeout(() => hinweis("Phasen angepasst", () => { p.phasen.forEach((x, i) => x.min = vorher[i]); fertig(); }), 260);
    };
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

  window.PlanungVerlauf = { kinderText, auftragListe, auftraegeHtml, zeigen, dauerGeaendert, skalieren, migrieren, sozialText, artikulation, neuePhase, art, SOZ_NAME, METHODE };
})();
