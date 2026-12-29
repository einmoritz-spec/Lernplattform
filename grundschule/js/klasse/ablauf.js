/* Klassenwerkzeug Tagesplan (Ablauf): für Kinder lesbar gegliedert.
   Oben das Tagesband (1. Stunde, Pause, 2. Stunde … – Breite nach Dauer, die laufende Kachel füllt sich),
   darunter groß „Jetzt“ und „Danach“ (Erst-Dann-Prinzip). Stunden bekommen ihre Zeiten aus den Klingelzeiten,
   Pausen füllen die Lücke dazwischen. Bearbeiten: Liste mit Bild, Name, Art, Doppelstunde, Zeiten; nur heute oder je Wochentag.
   „Folgt dem Stundenplan“: Fächer und Klingelzeiten kommen aus der Stundenplanung (gsp.planung.klassen), Pausen und Rituale
   bleiben die des Tagesplans; das Thema der geplanten Stunde (gsp.planungen) steht auf der „Jetzt“-Karte. */
(() => {
  const { $, $$, ic, esc, heute, speichern } = KL;
  /* Symbolkarten: [Name, Farbe, Pfad(e) im 24er-Raster] */
  const S = {
    ankommen: ["Ankommen", "#7c8db5", "M4 21V4h11v17M15 21h5M11 12h1M2 21h20"],
    morgenkreis: ["Morgenkreis", "#e0901a", '<circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="3.8" r="1.8"/><circle cx="12" cy="20.2" r="1.8"/><circle cx="3.8" cy="12" r="1.8"/><circle cx="20.2" cy="12" r="1.8"/><circle cx="6.2" cy="6.2" r="1.8"/><circle cx="17.8" cy="17.8" r="1.8"/><circle cx="17.8" cy="6.2" r="1.8"/><circle cx="6.2" cy="17.8" r="1.8"/>'],
    mathe: ["Mathematik", "#2d6cdf", "M7 3v8M3 7h8M14 7h7M15 15l5 5M20 15l-5 5M3 17.5h8M7 14.5v.1M7 20.5v.1"],
    deutsch: ["Deutsch", "#e2513b", "M3 19l5-14 5 14M5 14h6M15 13.5a3 3 0 1 1 3 3h3v-6"],
    sachunterricht: ["Sachunterricht", "#23935a", '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21M7.5 10.5c1-2.5 3-3 5-3"/>'],
    englisch: ["Englisch", "#c2412d", "M4 5h16v11H10l-5 4v-4H4zM8 9v4M8 11h3M11 9v4M14 9v4"],
    kunst: ["Kunst", "#9a4ec9", '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H18a3 3 0 0 0 3-3c0-5.5-4-10.5-9-10.5z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10.5" cy="7" r="1.3"/><circle cx="15" cy="7.5" r="1.3"/>'],
    musik: ["Musik", "#d9729c", '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'],
    sport: ["Sport", "#1f8fbf", '<circle cx="12" cy="12" r="9"/><path d="M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18M3.5 9h17M3.5 15h17"/>'],
    religion: ["Religion / Ethik", "#b07a2c", "M12 20s-8-4.5-8-10.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 3.5C20 15.5 12 20 12 20z"],
    werken: ["Werken", "#a0742c", "M14 4l6 6-3 3-6-6zM11 7l-8 8 3 3 8-8M3 21h7"],
    schulgarten: ["Schulgarten", "#5c9e2e", "M12 21v-9M12 12c0-4 3-7 8-7 0 4-3 7-8 7zM12 15c0-3-2.5-5-7-5 0 3 2.5 5 7 5zM5 21h14"],
    lesen: ["Lesezeit", "#3a5fc0", "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14"],
    fruehstueck: ["Frühstück", "#d9533b", "M12 7c-1.5-1.5-6-2-7 2.5S7 20 9.5 20c1.2 0 1.6-.7 2.5-.7s1.3.7 2.5.7C17 20 20 14 19 9.5S13.5 5.5 12 7zM12 7c0-2 1-3.5 3-4"],
    pause: ["Hofpause", "#2f8a5f", '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'],
    mittag: ["Mittagessen", "#c98a4c", '<circle cx="13" cy="13" r="7"/><circle cx="13" cy="13" r="3.5"/><path d="M3 3v6a2 2 0 0 0 2 2v10M5 3v5M3 8h4"/>'],
    freiarbeit: ["Freiarbeit", "#4aa3c4", "M4 9h4a2 2 0 1 1 4 0h4v4a2 2 0 1 0 0 4v4H4v-4a2 2 0 1 1 0-4z"],
    wochenplan: ["Wochenplan", "#7c4ee0", "M5 3h14v18H5zM8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8h2M14 14h2"],
    projekt: ["Projekt", "#e0761a", "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"],
    computer: ["Computer", "#5a6b8c", "M3 4h18v12H3zM8 20h8M12 16v4"],
    schwimmen: ["Schwimmen", "#1f8fbf", "M2 17c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 21c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 13l4-6 4 3M16.5 6.5a1.5 1.5 0 1 0 0-.1"],
    ausflug: ["Ausflug", "#c2412d", '<path d="M4 17V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11zM4 11h16M8 4v7"/><circle cx="7.5" cy="18.5" r="1.8"/><circle cx="16.5" cy="18.5" r="1.8"/>'],
    foerder: ["Förderstunde", "#3a8f7d", "M4 20h4v-5h4v-5h4V5h4"],
    aufraeumen: ["Aufräumen", "#8a7a5c", "M4 10h16l-1.5 10h-13zM3 7h18M9 13v4M15 13v4"],
    hausaufgaben: ["Hausaufgaben", "#6a7fbf", "M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5"],
    abschluss: ["Abschlusskreis", "#e0901a", "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"],
    bewegung: ["Bewegungspause", "#e0761a", '<circle cx="14" cy="4.5" r="2"/><path d="M8 21l3.5-6 3 2.5V22M5 12l3.5-3.5 4.5.5 3 3.5h3.5M11.5 15l-1.5-3.5"/>'],
    eigen: ["Eigene Karte", "#7c8db5", '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12h8M12 8v8"/>'],
  };
  const svgS = k => { const d = S[k]?.[2] || S.eigen[2]; return `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`; };
  const WT = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const WT_K = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  const PAUSEN = new Set(["fruehstueck", "pause", "mittag", "bewegung"]);
  const SONST = new Set(["ankommen", "morgenkreis", "abschluss", "aufraeumen", "hausaufgaben", "ausflug"]);
  const artVon = s => PAUSEN.has(s) ? "pause" : SONST.has(s) ? "sonst" : "stunde";
  const RASTER_STD = [["08:00", "08:45"], ["08:50", "09:35"], ["09:55", "10:40"], ["10:45", "11:30"], ["11:50", "12:35"], ["12:40", "13:25"]];
  const BEISPIEL = [{ s: "ankommen", von: "07:45", bis: "08:00" }, { s: "deutsch" }, { s: "mathe" }, { s: "fruehstueck" }, { s: "pause" }, { s: "sachunterricht" }, { s: "sport", doppel: false }, { s: "abschluss", von: "11:30", bis: "11:40" }];
  let el, uhrT, bearbeiten = false, ziel = "heute";

  /* Tagesplan der gewählten Klasse (jede Klasse hat ihren eigenen Plan und eigene Klingelzeiten) */
  function A() {
    const a = KL.ablauf();
    a.vorlagen ||= {}; a.tage ||= {};
    /* einmalig: ältere Pläne hatten an jeder Karte eigene Zeiten – die bleiben erhalten */
    if (!a.v2) {
      const alt = l => (l || []).forEach(k => { if (k.von || k.bis) k.zeitEigen = true; });
      Object.values(a.vorlagen).forEach(alt); Object.values(a.tage).forEach(t => alt(t.karten));
      a.v2 = true; speichern();
    }
    return a;
  }
  const raster = () => (A().raster ||= structuredClone(RASTER_STD));
  const tagNr = () => new Date().getDay();
  const min = s => { if (!/^\d{1,2}:\d{2}$/.test(s || "")) return null; const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const hhmm = m => { if (m == null) return ""; m = Math.round(m); return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
  const jetztMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes() + n.getSeconds() / 60; };

  /* ---------- Stundenplan aus der Planung ---------- */
  const PL_LS = "gsp.planung.klassen";
  const lies = (k, std) => { try { return JSON.parse(localStorage.getItem(k)) || std; } catch { return std; } };
  const norm = s => String(s || "").trim().toLowerCase();
  const planKlassen = () => lies(PL_LS, {}).liste || [];
  const hatPlan = k => [k, ...(k.wechsel || [])].some(v => Object.values(v.plan || {}).some(t => t?.some(Boolean)));
  /* die Planungs-Klasse zu dieser Tafel-Klasse: von Hand gewählt, verknüpft oder gleich benannt */
  function planKlasse(liste = planKlassen()) {
    const tk = KL.klasse(), tafel = new Set(KL.D.klassen.map(k => k.id));
    return liste.find(x => x.id === A().planKlasse) || liste.find(x => x.tafel === tk?.id)
      || liste.find(x => (!x.tafel || !tafel.has(x.tafel)) && norm(x.name) === norm(tk?.name)) || null;
  }
  const quelle = () => planKlasse(planKlassen().filter(hatPlan));
  /* der an diesem Tag gültige Plan („Neuer Plan ab …“) */
  const versionAm = (k, s) => { let v = k; for (const w of k.wechsel || []) if (w.ab <= s) v = w; return v; };
  const zeitenAm = (k, s) => { const z = versionAm(k, s).zeiten; return z?.length ? z : RASTER_STD; };
  /* das nächste Datum dieses Wochentags (heute zählt mit) */
  const naechster = wt => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + (wt - d.getDay() + 7) % 7); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const faecherAm = (k, wt) => { const f = [...(versionAm(k, naechster(wt)).plan?.[wt] || [])].map(x => x || ""); while (f.length && !f[f.length - 1]) f.pop(); return f; };

  const istStunde = k => (k.art || artVon(k.s)) === "stunde";
  const bekannt = f => f !== "eigen" && Object.hasOwn(S, f);
  const fachKarte = f => !f ? { s: "eigen", text: "Frei", leer: true } : !bekannt(f) ? { s: "eigen", text: f } : artVon(f) === "stunde" ? { s: f } : { s: f, art: "stunde" };
  const passt = (k, f) => !f ? !!k.leer : !k.leer && (bekannt(f) ? k.s === f : k.s === "eigen" && (k.text || "") === f);
  const RITUALE_ENDE = new Set(["abschluss", "aufraeumen", "hausaufgaben"]);
  /* Fächer des Stundenplans in den Tagesplan setzen: Pausen und Rituale bleiben, wo sie sind */
  function mischen(alt, faecher) {
    const neu = []; let i = 0;
    for (const k of alt) {
      if (!istStunde(k)) { neu.push(k); continue; }
      if (i >= faecher.length) continue;
      const f = faecher[i], doppel = !!k.doppel && !!f && faecher[i + 1] === f;
      const x = passt(k, f) ? { ...k } : fachKarte(f);
      delete x.zeitEigen; delete x.von; delete x.bis;
      if (doppel) x.doppel = true; else delete x.doppel;
      neu.push(x); i += doppel ? 2 : 1;
    }
    let j = neu.length; while (j && !istStunde(neu[j - 1]) && RITUALE_ENDE.has(neu[j - 1].s)) j--;
    neu.splice(j, 0, ...faecher.slice(i).map(fachKarte));
    return neu;
  }
  const gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const zeitenKurz = z => z.map(x => [x[0], x[1]]);
  /* ohne eigene Wahl: folgen, wenn der Tagesplan schon dazu passt (oder leer ist) – sichtbar ändert sich dabei nichts */
  function folgtVonSelbst(k) {
    const a = A(), tage = [1, 2, 3, 4, 5].filter(d => faecherAm(k, d).length);
    if (!tage.length) return false;
    if (Object.values(a.vorlagen).every(l => !l?.length)) return true;
    const kern = l => l.map(x => [x.s, x.text || "", !!x.doppel]);
    const n = Math.max(...tage.map(d => faecherAm(k, d).length));
    return tage.every(d => gleich(kern(mischen(a.vorlagen[d] || [], faecherAm(k, d))), kern(a.vorlagen[d] || [])))
      && gleich(zeitenKurz(a.raster || RASTER_STD).slice(0, n), zeitenKurz(zeitenAm(k, heute())).slice(0, n));
  }
  const folgt = () => !!A().folgt && !!quelle();
  /* Tagesplan auf den Stand des Stundenplans bringen; speichert nur, wenn sich etwas ändert */
  function abgleich() {
    const k = quelle(); if (!k) return;
    const a = A(); let geaendert = false;
    if (a.folgt === undefined) { a.folgt = folgtVonSelbst(k); geaendert = true; }
    if (a.folgt) {
      for (let d = 1; d <= 5; d++) {
        const f = faecherAm(k, d); if (!f.length) continue;   // leerer Tag im Stundenplan: nichts wegnehmen
        const alt = a.vorlagen[d] || [], neu = mischen(alt, f);
        if (gleich(alt, neu)) continue;
        /* „Nur heute“, an dem nichts geändert ist (nur angetippt), zieht mit */
        const t = d === tagNr() ? a.tage[heute()] : null;
        if (t && gleich(t.karten, alt)) { t.karten = structuredClone(neu); t.jetzt = -1; }
        a.vorlagen[d] = neu; geaendert = true;
      }
      const z = zeitenKurz(zeitenAm(k, heute()));
      if (!gleich(zeitenKurz(a.raster || []), z)) { a.raster = z; geaendert = true; }
    }
    if (geaendert) speichern();
  }

  /* ---------- Thema der geplanten Stunde ---------- */
  let themen = null, themenLaden = null;
  function themaVon(x) {
    if (x.art !== "stunde" || x.k.leer) return "";
    const k = planKlasse(); if (!k) return "";
    const fach = x.k.s === "eigen" ? x.k.text : x.k.s, tag = heute(), zeiten = zeitenAm(k, tag);
    const stufeEinzig = planKlassen().filter(y => y.stufe === k.stufe).length <= 1;
    const p = lies("gsp.planungen", []).find(p => {
      if (p.datum !== tag || (p.thema ? p.thema.split("/")[0] : p.fach) !== fach) return false;
      if (p.kl ? p.kl !== k.id : !p.klasse || p.klasse !== k.stufe || !stufeEinzig) return false;
      const nr = +p.std || zeiten.findIndex(z => min(z[0]) === min(p.beginn)) + 1;
      return nr >= x.nr && nr <= x.nrBis;
    });
    if (!p) return "";
    if (p.titel) return p.titel;
    if (!p.thema) return "";
    if (!themen) { themenLaden ||= fetch("daten/index.json").then(r => r.json()).then(d => { themen = d; zeichne(); }).catch(() => { themenLaden = null; }); return ""; }
    return String(themen.find(t => t.fach + "/" + t.id === p.thema)?.titel || "").split(" – ")[0];
  }

  /* ---------- Daten: heute (eigener Plan oder Vorlage des Wochentags) ---------- */
  function plan() {
    const t = A().tage[heute()];
    if (t) return t;
    return { karten: structuredClone(A().vorlagen[tagNr()] || []), jetzt: -1, eigen: false };
  }
  function planSpeichern(p) {
    p.eigen = true; A().tage = Object.fromEntries(Object.entries(A().tage).filter(([d]) => d >= heute())); // alte Tage aufräumen
    A().tage[heute()] = p; speichern();
  }
  /* Karten mit berechneten Angaben: Art, Stundennummer, Zeiten */
  function aufbereiten(karten) {
    const r = raster(), out = []; let nr = 0;
    karten.forEach((k, i) => {
      const art = k.art || artVon(k.s), name = k.text || S[k.s]?.[0] || "";
      let von = min(k.von), bis = min(k.bis), nrText = "";
      if (art === "stunde") {
        const a = nr + 1, b = nr + (k.doppel ? 2 : 1); nr = b;
        nrText = a === b ? `${a}. Stunde` : `${a}. und ${b}. Stunde`;
        if (r[a - 1] && !k.zeitEigen) { von = min(r[a - 1][0]); bis = min((r[b - 1] || r[a - 1])[1]); }
        out.push({ k, i, art, name, von, bis, nr: a, nrBis: b, nrText });
      } else out.push({ k, i, art, name, von, bis, nrText: art === "pause" ? "Pause" : "" });
    });
    // Pausen ohne eigene Zeiten füllen die Lücke zwischen den Nachbarn
    out.forEach((x, j) => {
      if (x.art !== "pause" || x.k.zeitEigen || x.geteilt) return;
      if (x.von == null) x.von = out[j - 1]?.bis ?? null;
      if (x.bis == null) x.bis = out.slice(j + 1).find(y => y.von != null)?.von ?? null;
      // mehrere Pausen hintereinander (Frühstück, Hofpause): die Lücke teilen
      const folge = []; let q = j; while (out[q + 1]?.art === "pause" && !out[q + 1].k.zeitEigen) folge.push(++q);
      if (folge.length && x.von != null && x.bis != null && !x.k.von && !x.k.bis) {
        const teile = folge.length + 1, d = (x.bis - x.von) / teile; x.bis = x.von + d;
        folge.forEach((f, t) => { out[f].von = x.von + d * (t + 1); out[f].bis = x.von + d * (t + 2); out[f].geteilt = true; });
      }
    });
    return out;
  }
  /* Wo stehen wir? { i: aktuelle Karte oder -1, zustand: "vor" | "jetzt" | "wechsel" | "nach" | "hand" } */
  function stand(p, liste) {
    const t = jetztMin();
    if (p.jetzt != null && p.jetzt >= 0 && p.jetzt < liste.length && (p.bisWann == null || t < p.bisWann)) return { i: p.jetzt, zustand: "hand" };
    const mitZeit = liste.filter(x => x.von != null);
    if (!mitZeit.length) return { i: -1, zustand: "ohne" };
    if (t < mitZeit[0].von) return { i: -1, zustand: "vor", naechste: mitZeit[0].i };
    for (const x of liste) if (x.von != null && x.bis != null && t >= x.von && t < x.bis) return { i: x.i, zustand: "jetzt" };
    const naechste = mitZeit.find(x => x.von > t);
    if (naechste) return { i: -1, zustand: "wechsel", naechste: naechste.i };
    return { i: liste.length, zustand: "nach" };
  }

  /* Wie lange gilt eine angetippte Karte? Bis zu ihrem Ende; ist das schon vorbei (überzogen), bis zum nächsten Wechsel im Plan.
     Ohne Uhrzeiten (null) bleibt sie stehen. */
  function haltenBis(liste, i) {
    const t = jetztMin(), x = liste[i];
    if (x?.bis != null && x.bis > t) return x.bis;
    const wechsel = liste.flatMap(y => [y.von, y.bis]).filter(m => m != null && m > t);
    return wechsel.length ? Math.min(...wechsel) : null;
  }

  /* ---------- Ansicht ---------- */
  function analog(d) {
    const h = d.getHours() % 12, m = d.getMinutes(), s = d.getSeconds();
    const zeiger = (grad, l, kl) => `<line x1="50" y1="50" x2="${(50 + l * Math.sin(grad * Math.PI / 180)).toFixed(1)}" y2="${(50 - l * Math.cos(grad * Math.PI / 180)).toFixed(1)}" class="${kl}"/>`;
    let striche = ""; for (let i = 0; i < 60; i++) { const g = i * 6 * Math.PI / 180, l = i % 5 ? 3 : 7; striche += `<line x1="${(50 + 44 * Math.sin(g)).toFixed(1)}" y1="${(50 - 44 * Math.cos(g)).toFixed(1)}" x2="${(50 + (44 - l) * Math.sin(g)).toFixed(1)}" y2="${(50 - (44 - l) * Math.cos(g)).toFixed(1)}" class="${i % 5 ? "k" : "g"}"/>`; }
    return `<svg viewBox="0 0 100 100" class="kw-ab-analog" aria-hidden="true"><circle cx="50" cy="50" r="48" class="blatt"/>${striche}
      ${zeiger((h + m / 60) * 30, 25, "std")}${zeiger((m + s / 60) * 6, 36, "min")}${zeiger(s * 6, 38, "sek")}<circle cx="50" cy="50" r="3.2" class="mitte"/></svg>`;
  }
  function uhr() { const d = new Date(); return analog(d) + `<span>${d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}</span>`; }
  const farbe = k => S[k.s]?.[1] || S.eigen[1];
  const zeitText = x => x.von != null ? `${hhmm(x.von)}${x.bis != null ? " – " + hhmm(x.bis) : ""}` : "";
  function band(liste, st) {
    const t = jetztMin();
    return liste.map(x => {
      const dauer = x.von != null && x.bis != null ? x.bis - x.von : x.art === "pause" ? 15 : 45;
      const grow = Math.max(x.art === "pause" ? 14 : 30, dauer);
      const vorbei = st.zustand === "nach" || (st.zustand === "hand" ? x.i < st.i : (x.bis != null ? t >= x.bis : x.i < st.i));
      const jetzt = x.i === st.i, fort = jetzt && st.zustand === "jetzt" && x.bis > x.von ? Math.min(100, (t - x.von) / (x.bis - x.von) * 100) : 0;
      const nrB = x.art === "stunde" ? `<i class="kw-tp-nr">${x.nr}${x.nrBis !== x.nr ? "–" + x.nrBis : ""}</i>` : "";
      return `<button class="kw-tp-kachel ${esc(x.art)} ${vorbei && !jetzt ? "vorbei" : ""} ${jetzt ? "jetzt" : ""}" data-i="${x.i}" style="--f:${farbe(x.k)};flex-grow:${grow};--fort:${fort.toFixed(1)}%" data-tip="${esc(x.nrText ? x.nrText + ": " : "")}${esc(x.name)}${zeitText(x) ? " · " + zeitText(x) : ""}">
        ${nrB}<span class="kw-tp-sym">${svgS(x.k.s)}</span><b>${esc(x.name)}</b>${vorbei && !jetzt ? `<i class="kw-tp-haken">${ic("M5 12l5 5 9-10")}</i>` : ""}</button>`;
    }).join("");
  }
  function fokusKarte(x, rolle, liste, st) {
    if (!x) return "";
    const t = jetztMin(), laufend = rolle === "jetzt" && st.zustand === "jetzt" && x.von != null && x.bis != null;
    const thema = rolle === "jetzt" ? themaVon(x) : "";
    const noch = laufend ? Math.max(1, Math.ceil(x.bis - t)) : 0, fort = laufend ? Math.min(100, (t - x.von) / (x.bis - x.von) * 100) : 0;
    const unter = rolle === "danach" ? (x.von != null ? `ab ${hhmm(x.von)} Uhr` : "") : zeitText(x) ? zeitText(x) + " Uhr" : "";
    return `<div class="kw-tp-fokus-karte ${rolle} ${esc(x.art)}" style="--f:${farbe(x.k)}">
      <span class="kw-tp-rolle">${rolle === "jetzt" ? "Jetzt" : "Danach"}</span>
      <div class="kw-tp-gross">${svgS(x.k.s)}</div>
      <div class="kw-tp-text">${x.nrText ? `<span class="kw-tp-art">${x.art === "stunde" ? `<i>${x.nr}${x.nrBis !== x.nr ? "–" + x.nrBis : ""}</i>` : ""}${esc(x.nrText)}</span>` : ""}
        <b>${esc(x.name)}</b>${thema ? `<em class="kw-tp-thema">${esc(thema)}</em>` : ""}${unter ? `<small>${unter}</small>` : ""}
        ${laufend ? `<div class="kw-tp-rest"><div class="kw-tp-fort"><i style="width:${fort.toFixed(1)}%"></i></div><span>noch ${noch} ${noch === 1 ? "Minute" : "Minuten"}</span></div>` : ""}</div></div>`;
  }
  const sonderKarte = (rolle, titel, text, pfad, f) => `<div class="kw-tp-fokus-karte ${rolle} sonder" style="--f:${f}"><span class="kw-tp-rolle">${rolle === "jetzt" ? "Jetzt" : "Danach"}</span>
    <div class="kw-tp-gross">${ic(pfad)}</div><div class="kw-tp-text"><b>${titel}</b>${text ? `<small>${text}</small>` : ""}</div></div>`;
  const SONNE = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>';
  const HAUS = "M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5";
  const WECHSEL = "M4 8h13l-3-3M20 16H7l3 3";
  function fokus(liste, st) {
    const nach = i => liste[i + 1] || null;
    if (st.zustand === "ohne") return "";
    if (st.zustand === "vor") return sonderKarte("jetzt", "Guten Morgen!", "Gleich geht es los.", SONNE, "#e0901a") + fokusKarte(liste[st.naechste], "danach", liste, st);
    if (st.zustand === "nach") return sonderKarte("jetzt", "Schulschluss", [5, 6].includes(tagNr()) ? "Schönes Wochenende!" : "Bis morgen!", HAUS, "#5f86d6");
    if (st.zustand === "wechsel") return sonderKarte("jetzt", "Kurze Pause", "Gleich geht es weiter.", WECHSEL, "#7c8db5") + fokusKarte(liste[st.naechste], "danach", liste, st);
    const x = liste[st.i]; if (!x) return "";
    return fokusKarte(x, "jetzt", liste, st) + (nach(st.i) ? fokusKarte(nach(st.i), "danach", liste, st) : sonderKarte("danach", "Schulschluss", "", HAUS, "#5f86d6"));
  }

  function zeichne() {
    if (!el) return;
    if (bearbeiten) return zeichneEditor();
    abgleich();
    const p = plan(), liste = aufbereiten(p.karten), st = stand(p, liste), d = new Date();
    el.innerHTML = `<div class="kw-werk kw-ablauf">
      <div class="kw-tp-kopf">
        <div class="kw-tp-tag"><b>${WT[d.getDay()]}</b><span>${d.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })}</span></div>
        <div class="kw-ab-uhr" id="kwUhr">${uhr()}</div>
      </div>
      ${liste.length ? `<div class="kw-tp-band">${band(liste, st)}</div>
        <div class="kw-tp-fokus ${st.zustand === "nach" ? "allein" : ""}">${fokus(liste, st)}</div>`
        : `<div class="kw-buehne"><div class="kw-tp-leer">${svgS("eigen")}<b>Noch kein Tagesplan für ${WT[d.getDay()]}</b>
          <div><button class="kw-knopf haupt" id="kwTpBeispiel">${ic("M5 12l5 5 9-10")}Mit einem Beispieltag beginnen</button>
          <button class="kw-knopf" id="kwTpLeer">${ic("M12 5v14M5 12h14")}Leer anlegen</button>${uebernahmeKnoepfe(d.getDay())}</div></div></div>`}
      <div class="kw-dock">
        <button class="kw-knopf haupt gross" id="kwTpEdit">${ic("M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4")}Plan bearbeiten</button>
        ${st.zustand === "hand" ? `<button class="kw-knopf" id="kwTpAuto" data-tip="Wieder nach der Uhrzeit">${ic(UHR_IC)}Nach Uhrzeit</button>` : ""}
      </div></div>`;
    if (!liste.length) window.LeerSzene?.leine($(".kw-tp-kopf", el));
    const auf = (sel, f) => { const x = $(sel, el); if (x) x.onclick = f; };
    auf("#kwTpEdit", () => { bearbeiten = true; ziel = zielStart(); zeichne(); });
    auf("#kwTpAuto", () => { const p2 = plan(); p2.jetzt = -1; planSpeichern(p2); zeichne(); });
    auf("#kwTpBeispiel", () => { A().vorlagen[tagNr()] = structuredClone(BEISPIEL); speichern(); zeichne(); });
    auf("#kwTpLeer", () => { bearbeiten = true; ziel = zielStart(); zeichne(); });
    $$("[data-uebernehmen]", el).forEach(b => b.onclick = () => { uebertragen(A().vorlagen[+b.dataset.uebernehmen], [tagNr()]); delete A().tage[heute()]; speichern(); zeichne(); });
    /* Kachel antippen: diese ist jetzt dran (ohne Uhrzeit oder zum Überspringen); nochmal antippen = nächste */
    $(".kw-tp-band", el)?.addEventListener("click", ev => {
      const b = ev.target.closest(".kw-tp-kachel"); if (!b) return;
      const p2 = plan(), i = +b.dataset.i, l2 = aufbereiten(p2.karten), jetzt = stand(p2, l2);
      p2.jetzt = jetzt.zustand === "hand" && jetzt.i === i ? Math.min(i + 1, p2.karten.length - 1) : i;
      p2.bisWann = haltenBis(l2, p2.jetzt); planSpeichern(p2); zeichne();
    });
  }
  const UHR_IC = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';

  /* ---------- Bearbeiten ---------- */
  const zielStart = () => A().tage[heute()] ? "heute" : (tagNr() >= 1 && tagNr() <= 5 ? String(tagNr()) : "heute");
  function zielKarten() { return ziel === "heute" ? plan().karten : (A().vorlagen[+ziel] ||= []); }
  function zielSpeichern(karten) {
    if (ziel === "heute") { const p = plan(); p.karten = karten; p.jetzt = -1; planSpeichern(p); }
    else { A().vorlagen[+ziel] = karten; speichern(); }
  }
  /* ---------- Auf andere Wochentage übertragen ---------- */
  const uebernahmeKnoepfe = nach => [1, 2, 3, 4, 5].filter(d => d !== nach && A().vorlagen[d]?.length)
    .map(d => `<button class="kw-knopf" data-uebernehmen="${d}">${ic(KOPIE)}Von ${WT[d]} übernehmen</button>`).join("");
  const KOPIE = "M8 8h12v12H8zM4 16V4h12";
  function uebertragen(karten, tage) {
    const a = A(), tag = heute(), alt = structuredClone({ vorlagen: a.vorlagen, heute: a.tage[tag] });
    for (const d of tage) {
      /* ein „Nur heute“, an dem nichts geändert ist, zieht mit */
      if (d === tagNr() && a.tage[tag] && (!a.tage[tag].karten.length || gleich(a.tage[tag].karten, a.vorlagen[d] || []))) delete a.tage[tag];
      a.vorlagen[d] = structuredClone(karten);
    }
    speichern();
    return () => {
      for (const d of tage) a.vorlagen[d] = alt.vorlagen[d] || [];
      if (alt.heute) a.tage[tag] = alt.heute;
      speichern(); zeichne();
    };
  }
  function tageWaehlen(knopf) {
    const karten = structuredClone(zielKarten()), tage = [1, 2, 3, 4, 5].filter(d => String(d) !== ziel);
    KL.pop(knopf, `<div class="kw-pop-titel">Übertragen auf …</div>${tage.map(d => { const voll = A().vorlagen[d]?.length; return `<label class="kw-pop-schalter"><input type="checkbox" data-tag="${d}" ${voll ? "" : "checked"}><span></span>${WT[d]}${voll ? "<small>ersetzen</small>" : ""}</label>`; }).join("")}<button class="kw-knopf haupt" data-ok>${ic(KOPIE)}Übertragen</button>`, p => {
      const ok = $("[data-ok]", p), wahl = () => $$("[data-tag]:checked", p).map(x => +x.dataset.tag);
      p.onchange = () => { ok.disabled = !wahl().length; }; p.onchange();
      ok.onclick = () => { const w = wahl(); p.remove(); const zurueck = uebertragen(karten, w); zeichne(); ABFrage.rueckgaengig(`Plan auf ${w.map(d => WT_K[d]).join(", ")} übertragen`, zurueck); };
    });
  }
  const KALENDER = '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>';
  let vorFolgen = null;   // Stand vor dem Einschalten: gleich wieder aus holt ihn zurück
  function folgeSchalten(an) {
    const a = A();
    if (an) {
      vorFolgen = structuredClone({ vorlagen: a.vorlagen, raster: a.raster, tage: a.tage });
      a.folgt = true;
    } else {
      if (vorFolgen) Object.assign(a, vorFolgen);
      a.folgt = false; vorFolgen = null;
    }
    speichern(); zeichneEditor();
  }
  function klasseWaehlen(knopf) {
    const l = planKlassen().filter(hatPlan);
    KL.pop(knopf, `<div class="kw-pop-titel">Stundenplan von …</div><div class="kw-fw-liste">${l.map(k => `<button data-k="${esc(k.id)}">${ic(KALENDER)}${esc(k.name)}</button>`).join("")}</div>`, pop => {
      pop.onclick = ev => { const b = ev.target.closest("[data-k]"); if (!b) return; A().planKlasse = b.dataset.k; pop.remove(); folgeSchalten(true); };
    });
  }
  function zeichneEditor() {
    abgleich();
    const karten = zielKarten(), liste = aufbereiten(karten), r = raster(), wt = tagNr();
    /* fest: in den Wochentagen bestimmt der Stundenplan die Stunden; „Nur heute“ bleibt frei */
    const folgen = folgt(), fest = folgen && ziel !== "heute", mitPlan = planKlassen().some(hatPlan);
    const stunden = liste.filter(x => x.art === "stunde");
    const naechste = x => stunden[stunden.indexOf(x) + 1];
    const doppelFeld = x => `<label class="kw-tp-doppel"><input type="checkbox" data-doppel="${x.i}" ${x.k.doppel ? "checked" : ""}>Doppelstunde</label>`;
    el.innerHTML = `<div class="kw-werk kw-ablauf bearbeiten">
      <div class="kw-tp-kopf"><div class="kw-tp-tag"><b>Tagesplan bearbeiten</b></div>
        ${mitPlan ? `<button class="kw-tp-folgt" id="kwTpFolgt" role="switch" aria-checked="${folgen}"><i></i>Folgt dem Stundenplan</button>` : ""}
        <div class="kw-seg" id="kwTpZiel"><button data-z="heute" class="${ziel === "heute" ? "an" : ""}">Nur heute</button>${[1, 2, 3, 4, 5].map(w => `<button data-z="${w}" class="${ziel === String(w) ? "an" : ""}">${w === wt ? "Jeden " : ""}${WT_K[w]}</button>`).join("")}</div></div>
      <div class="kw-tp-edit">
        <section class="kw-tp-liste">${liste.map(x => fest && x.art === "stunde" ? `
          <div class="kw-tp-zeile stunde fest" data-i="${x.i}" style="--f:${farbe(x.k)}">
            <span class="kw-tp-symwahl">${svgS(x.k.s)}</span>
            <input class="kw-tp-name" value="${esc(x.k.text || "")}" placeholder="${esc(S[x.k.s]?.[0] || "")}" aria-label="Name" readonly tabindex="-1">
            <span class="kw-tp-aus">${ic(KALENDER)}Stundenplan</span>
            <div class="kw-tp-zeit"><span class="kw-tp-auto">${esc(x.nrText)}${x.von != null ? " · " + zeitText(x) : ""}</span>${x.k.doppel || (naechste(x) && !x.k.leer && naechste(x).k.s === x.k.s && naechste(x).name === x.name) ? doppelFeld(x) : ""}</div>
            <div class="kw-tp-bed"></div>
          </div>` : `
          <div class="kw-tp-zeile ${esc(x.art)}" data-i="${x.i}" style="--f:${farbe(x.k)}">
            <button class="kw-tp-symwahl" data-sym="${x.i}" data-tip="Bild ändern">${svgS(x.k.s)}</button>
            <input class="kw-tp-name" data-name="${x.i}" value="${esc(x.k.text || "")}" placeholder="${esc(S[x.k.s]?.[0] || "")}" aria-label="Name">
            <div class="kw-seg klein" data-art="${x.i}">${[["stunde", "Stunde"], ["pause", "Pause"], ["sonst", "Sonstiges"]].map(([a, t]) => `<button data-a="${a}" class="${x.art === a ? "an" : ""}" ${fest && a === "stunde" ? "disabled" : ""}>${t}</button>`).join("")}</div>
            <div class="kw-tp-zeit">${x.art === "stunde" && !x.k.zeitEigen && r[x.nr - 1]
              ? `<span class="kw-tp-auto" data-tip="Aus den Klingelzeiten">${esc(x.nrText)} · ${zeitText(x)}</span><label class="kw-tp-doppel"><input type="checkbox" data-doppel="${x.i}" ${x.k.doppel ? "checked" : ""}>Doppelstunde</label>`
              : `<input type="time" data-von="${x.i}" value="${hhmm(x.von)}" aria-label="von"><span>–</span><input type="time" data-bis="${x.i}" value="${hhmm(x.bis)}" aria-label="bis">${x.art === "stunde" ? `<label class="kw-tp-doppel"><input type="checkbox" data-doppel="${x.i}" ${x.k.doppel ? "checked" : ""}>Doppelstunde</label>` : ""}${x.k.zeitEigen ? `<button class="kw-mini" data-autozeit="${x.i}" data-tip="Zeit wieder automatisch">${ic(UHR_IC)}</button>` : ""}`}</div>
            <div class="kw-tp-bed"><button data-hoch="${x.i}" data-tip="Nach oben">${ic("M6 15l6-6 6 6")}</button><button data-runter="${x.i}" data-tip="Nach unten">${ic("M6 9l6 6 6-6")}</button><button data-weg="${x.i}" data-tip="Entfernen">${ic("M6 6l12 12M18 6L6 18")}</button></div>
          </div>`).join("") || `<div class="kw-tp-leer-liste">Noch leer – rechts Karten hinzufügen.<div>${uebernahmeKnoepfe(ziel === "heute" ? 0 : +ziel)}</div></div>`}
          ${karten.length ? `<button class="kw-knopf leise" id="kwTpKopie">${ic(KOPIE)}Auf andere Tage übertragen</button>` : ""}
          ${ziel === "heute" && A().tage[heute()] && (A().vorlagen[wt] || []).length ? `<button class="kw-knopf leise" id="kwTpReset">${ic("M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4")}Heute wieder wie jeden ${WT[wt]}</button>` : ""}
        </section>
        <aside class="kw-tp-seite">
          <div class="kw-tp-box"><h3>Hinzufügen</h3><div class="kw-ab-palette">${Object.entries(S).map(([k, v]) => `<button data-neu="${k}" style="--f:${v[1]}" ${fest && artVon(k) === "stunde" ? "disabled" : ""}>${svgS(k)}<small>${v[0]}</small></button>`).join("")}</div></div>
          ${folgen ? `<div class="kw-tp-box"><h3>Klingelzeiten</h3><div class="kw-tp-klingel fest">${r.map(([v, b], i) => `<div><span>${i + 1}.</span>${v} – ${b}</div>`).join("")}</div><p class="kw-tp-aus">${ic(KALENDER)}Stundenplan</p></div>` : `
          <div class="kw-tp-box"><h3>Klingelzeiten</h3><div class="kw-tp-klingel">${r.map(([v, b], i) => `<div><span>${i + 1}.</span><input type="time" data-kv="${i}" value="${v}" aria-label="${i + 1}. Stunde von"><span>–</span><input type="time" data-kb="${i}" value="${b}" aria-label="${i + 1}. Stunde bis"></div>`).join("")}</div>
            <div class="kw-tp-klingel-bed"><button class="kw-mini" id="kwKlMinus" data-tip="Letzte Stunde entfernen">${ic("M5 12h14")}</button><button class="kw-mini" id="kwKlPlus" data-tip="Stunde hinzufügen">${ic("M12 5v14M5 12h14")}</button></div></div>`}
        </aside>
      </div>
      <div class="kw-dock"><button class="kw-knopf haupt gross" id="kwTpFertig">${ic("M5 12l5 5 9-10")}Fertig</button></div></div>`;
    const neu = () => structuredClone(zielKarten());
    $("#kwTpZiel", el).onclick = ev => { const b = ev.target.closest("[data-z]"); if (!b) return; ziel = b.dataset.z; if (ziel === "heute" && !A().tage[heute()]) planSpeichern(plan()); zeichneEditor(); };
    $("#kwTpFertig", el).onclick = () => { bearbeiten = false; vorFolgen = null; zeichne(); };
    $("#kwTpFolgt", el)?.addEventListener("click", ev => {
      if (folgen) return folgeSchalten(false);
      if (quelle()) return folgeSchalten(true);
      klasseWaehlen(ev.currentTarget);
    });
    $("#kwTpKopie", el)?.addEventListener("click", ev => tageWaehlen(ev.currentTarget));
    $$("[data-uebernehmen]", el).forEach(b => b.onclick = ev => {
      ev.stopPropagation(); const k = A().vorlagen[+b.dataset.uebernehmen];
      if (ziel === "heute") zielSpeichern(structuredClone(k)); else uebertragen(k, [+ziel]);
      zeichneEditor();
    });
    $("#kwTpReset", el)?.addEventListener("click", () => { delete A().tage[heute()]; speichern(); ziel = String(wt); zeichneEditor(); });
    const liste2 = $(".kw-tp-liste", el);
    liste2.onclick = ev => {
      const t = ev.target, k = neu(), nimm = a => t.closest(`[data-${a}]`)?.dataset[a];
      let i;
      if ((i = nimm("weg")) != null) { k.splice(+i, 1); zielSpeichern(k); return zeichneEditor(); }
      if ((i = nimm("hoch")) != null) { i = +i; if (i > 0) [k[i - 1], k[i]] = [k[i], k[i - 1]]; zielSpeichern(k); return zeichneEditor(); }
      if ((i = nimm("runter")) != null) { i = +i; if (i < k.length - 1) [k[i + 1], k[i]] = [k[i], k[i + 1]]; zielSpeichern(k); return zeichneEditor(); }
      if ((i = nimm("autozeit")) != null) { delete k[+i].zeitEigen; delete k[+i].von; delete k[+i].bis; zielSpeichern(k); return zeichneEditor(); }
      const art = t.closest("[data-art] button"); if (art) { i = +art.parentElement.dataset.art; k[i].art = art.dataset.a; zielSpeichern(k); return zeichneEditor(); }
      const sym = t.closest("[data-sym]");
      if (sym) {
        i = +sym.dataset.sym;
        KL.pop(sym, `<div class="kw-pop-titel">Bild</div><div class="kw-ab-palette klein">${Object.entries(S).filter(([kk]) => !fest || artVon(kk) !== "stunde").map(([kk, v]) => `<button data-w="${kk}" style="--f:${v[1]}">${svgS(kk)}<small>${v[0]}</small></button>`).join("")}</div>`, pop => {
          pop.onclick = e2 => { const w = e2.target.closest("[data-w]"); if (!w) return; const k2 = neu(); k2[i].s = w.dataset.w; if (!k2[i].artEigen) delete k2[i].art; zielSpeichern(k2); pop.remove(); zeichneEditor(); };
        });
      }
    };
    liste2.onchange = ev => {
      const t = ev.target, k = neu();
      if (t.dataset.doppel != null) {
        const i = +t.dataset.doppel; k[i].doppel = t.checked;
        /* dem Stundenplan folgend: die zweite Stunde desselben Fachs geht in der Doppelstunde auf (bzw. kommt wieder) */
        if (fest) {
          if (!t.checked) k.splice(i + 1, 0, { ...k[i], doppel: false });
          else { const j = k.findIndex((x, n) => n > i && istStunde(x)); if (j > 0) k.splice(j, 1); }
        }
        zielSpeichern(k); return zeichneEditor();
      }
      if (t.dataset.von != null) { const x = k[+t.dataset.von]; x.von = t.value; x.zeitEigen = true; const b = $(`[data-bis="${t.dataset.von}"]`, el); if (b?.value) x.bis = b.value; zielSpeichern(k); return zeichneEditor(); }
      if (t.dataset.bis != null) { const x = k[+t.dataset.bis]; x.bis = t.value; x.zeitEigen = true; const v = $(`[data-von="${t.dataset.bis}"]`, el); if (v?.value) x.von = v.value; zielSpeichern(k); return zeichneEditor(); }
    };
    $$("[data-name]", el).forEach(inp => {
      inp.onchange = () => { const k = neu(); k[+inp.dataset.name].text = inp.value.trim(); zielSpeichern(k); };
      inp.onkeydown = e => { if (e.key === "Enter" || e.key === "Escape") { e.stopPropagation(); inp.blur(); } };
    });
    // Art von Hand gesetzt: merken, damit ein Bildwechsel sie nicht überschreibt
    $$("[data-art] button", el).forEach(b => b.addEventListener("click", () => { const k = neu(); const i = +b.parentElement.dataset.art; k[i].art = b.dataset.a; k[i].artEigen = true; zielSpeichern(k); }, { capture: true }));
    $(".kw-tp-seite .kw-ab-palette", el).onclick = ev => {
      const b = ev.target.closest("[data-neu]"); if (!b) return;
      const k = neu(); k.push({ s: b.dataset.neu }); zielSpeichern(k); zeichneEditor();
      $(".kw-tp-liste", el).lastElementChild?.previousElementSibling?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    };
    if (folgen) return;
    $(".kw-tp-klingel", el).onchange = ev => {
      const t = ev.target, rr = raster();
      if (t.dataset.kv != null) rr[+t.dataset.kv][0] = t.value;
      if (t.dataset.kb != null) rr[+t.dataset.kb][1] = t.value;
      speichern(); zeichneEditor();
    };
    $("#kwKlPlus", el).onclick = () => { const rr = raster(), l = rr[rr.length - 1], b = min(l?.[1]) ?? 480; rr.push([hhmm(b + 5), hhmm(b + 50)]); speichern(); zeichneEditor(); };
    $("#kwKlMinus", el).onclick = () => { const rr = raster(); if (rr.length > 1) rr.pop(); speichern(); zeichneEditor(); };
  }

  addEventListener("storage", e => { if (e.key === PL_LS && el?.isConnected && !$(".kw-pop")) zeichne(); });

  KL.werkzeug("ablauf", {
    name: "Tagesplan", ic: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h4M7 17h7"/>',
    zeige(seite) {
      el = seite; bearbeiten = false; zeichne();
      clearInterval(uhrT);
      let letzte = -1;
      uhrT = setInterval(() => {
        if (!el || bearbeiten) return;
        const u = $("#kwUhr", el); if (u) u.innerHTML = uhr();
        const n = new Date(), viertel = n.getMinutes() * 4 + Math.floor(n.getSeconds() / 15);
        if (viertel !== letzte) { letzte = viertel; if (!$(".kw-pop")) zeichne(); }
      }, 1000);
    },
    weg() { clearInterval(uhrT); el = null; },
  });
})();
