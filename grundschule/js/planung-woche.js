/* Stundenplanung · Klassen, Stundenplan und Wochenansicht
   Klassen mit eigenem Wochenstundenplan (gsp.planung.klassen). Beim ersten Öffnen werden die Klassen des Tafeltools
   samt Tagesplan (Vorlagen je Wochentag) und Klingelzeiten übernommen. Daraus kommen: Wochenansicht der Stundenplanung,
   vorbefüllte neue Stunden (Fach, Datum, Stunde, Uhrzeit, Thema aus dem Jahresplan), Stunden je Thema im Jahresplan
   und das Verschieben bei Unterrichtsausfall. Ferien und Feiertage aus daten/kalender.json. */
(() => {
  const L = () => window.PL;
  const LS = "gsp.planung.klassen", LS_WOCHE = "gsp.planung.woche";
  const tag = 864e5;
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const datum = s => new Date(s + "T12:00");
  const plusTage = (s, n) => iso(new Date(datum(s).getTime() + n * tag));
  const montag = s => { const d = datum(s); return iso(new Date(d.getTime() - ((d.getDay() + 6) % 7) * tag)); };
  const kw = s => { const d = datum(s), x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - n); const j = new Date(Date.UTC(x.getUTCFullYear(), 0, 1)); return Math.ceil(((x - j) / tag + 1) / 7); };
  const heute = () => iso(new Date());
  const WT = ["Mo", "Di", "Mi", "Do", "Fr"], WT_LANG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"];
  const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  const kurz = s => { const d = datum(s); return `${d.getDate()}.${d.getMonth() + 1}.`; };
  const minuten = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ""); return m ? +m[1] * 60 + +m[2] : null; };

  /* Fächer im Stundenplan: die des Portals (planbar mit Themen) und weitere (grau) */
  const PORTAL = ["mathe", "deutsch", "sachunterricht", "schulgarten", "werken"];
  const NAMEN = { mathe: "Mathematik", deutsch: "Deutsch", sachunterricht: "Sachunterricht", schulgarten: "Schulgarten", werken: "Werken",
    englisch: "Englisch", sport: "Sport", musik: "Musik", kunst: "Kunst", religion: "Religion / Ethik", foerder: "Förderstunde", freiarbeit: "Freiarbeit",
    schwimmen: "Schwimmen", wochenplan: "Wochenplan", lesen: "Lesezeit", projekt: "Projekt", computer: "Computer" };
  const KURZ = { mathe: "Mathe", sachunterricht: "HSK", schulgarten: "Garten", religion: "Reli/Ethik" };
  /* ganz kurz für schmale Bildschirme (Stundenplan-Raster am Handy) */
  const KUERZEL = { mathe: "Ma", deutsch: "De", sachunterricht: "HSK", schulgarten: "SG", werken: "We", englisch: "En", sport: "Sp", musik: "Mu", kunst: "Ku", religion: "Re", foerder: "Fö", freiarbeit: "FA", schwimmen: "Sw" };
  const ANDERE = ["englisch", "sport", "musik", "kunst", "religion", "foerder", "freiarbeit", "schwimmen"];
  const fachName = f => NAMEN[f] || f || "";
  const istPortal = f => PORTAL.includes(f);
  const ZEITEN = [["08:00", "08:45"], ["08:50", "09:35"], ["09:55", "10:40"], ["10:45", "11:30"], ["11:50", "12:35"], ["12:40", "13:25"]];
  /* Tafeltool: Arten der Symbolkarten (wie js/klasse/ablauf.js) */
  const PAUSEN = new Set(["fruehstueck", "pause", "mittag", "bewegung"]), SONST = new Set(["ankommen", "morgenkreis", "abschluss", "aufraeumen", "hausaufgaben", "ausflug"]);
  const artVon = s => PAUSEN.has(s) ? "pause" : SONST.has(s) ? "sonst" : "stunde";

  /* ---------- Daten ---------- */
  let D; try { D = { aktiv: null, liste: [], ...JSON.parse(localStorage.getItem(LS)) }; } catch { D = { aktiv: null, liste: [] }; }
  const abl = Zusammen.ablage(LS, () => D), sichern = () => abl.sichern();
  const tafelKlassen = () => { try { return JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}").klassen || []; } catch { return []; } };
  /* Klassenstufe: "3" oder bei Jahrgangsmischung "1/2", "1–3", "1–4" (immer zusammenhängend) */
  const stufenVon = s => { const d = (String(s || "").match(/[1-4]/g) || []).map(Number); if (!d.length) return []; const a = Math.min(...d), b = Math.max(...d); return Array.from({ length: b - a + 1 }, (_, i) => a + i); };
  const stufeFormat = l => !l.length ? "" : l.length === 1 ? String(l[0]) : l.length === 2 ? l.join("/") : l[0] + "–" + l[l.length - 1];
  const stufeAus = name => { const t = String(name || ""), m = /(?:^|\D)([1-4])\s*(?:[-–/+]|bis)\s*([1-4])(?:\D|$)/.exec(t); if (m) return stufeFormat(stufenVon(m[1] + m[2]));
    return (/(?:^|\D)([1-4])(?:\D|$)/.exec(t) || [])[1] || ""; };
  /* Auswahl 1–4 mit Schalter „gemischt“: ohne Mischung genau eine Stufe, mit Mischung ein zusammenhängender Bereich */
  const stufeHtml = (id, s, misch = stufenVon(s).length > 1) => { const l = stufenVon(s);
    return `<div class="pl-seg pw-stufen ${misch ? "misch" : ""}" id="${id}">${[1, 2, 3, 4].map(n => `<button data-s="${n}" class="${l.includes(n) ? "an" : ""}${l.includes(n - 1) && l.includes(n) ? " anl" : ""}${l.includes(n + 1) && l.includes(n) ? " anr" : ""}">${n}</button>`).join("")}<i></i><button data-misch class="pw-misch ${misch ? "an" : ""}" data-tip="Jahrgangsmischung, z. B. Klasse 1–3">gemischt</button></div>`; };
  const stufeKlick = (s, n, misch) => {
    n = +n; const l = stufenVon(s);
    if (!misch) return s === String(n) ? "" : String(n);
    if (!l.length) return String(n);
    const a = l[0], b = l[l.length - 1], r = (x, y) => stufeFormat(stufenVon(`${x}${y}`));
    if (!l.includes(n)) return r(Math.min(a, n), Math.max(b, n));
    if (l.length === 1) return "";
    return n === a ? r(a + 1, b) : n === b ? r(a, b - 1) : r(a, n);
  };
  const stufeMisch = (s, misch) => misch ? s : String(stufenVon(s)[0] || "");
  /* Jahrgänge und Halbjahr der Klasse – eine Stelle für alle Werkzeuge. Halbjahr nur bei eingeschaltetem „Halbjahr unterscheiden“ (gsp.halbjahr);
     k.hj = 1 | 2 legt es von Hand fest, sonst automatisch: 1. Hj ab Schuljahresbeginn, 2. Hj ab dem 1. Februar. */
  const hjAn = () => { try { return JSON.parse(localStorage.getItem("gsp.halbjahr")) === true; } catch { return false; } };
  const jahrgaenge = k => stufenVon(k?.stufe);
  const gemischt = k => jahrgaenge(k).length > 1;
  const halbjahr = (k, d = heute()) => !hjAn() ? null : k?.hj === 1 || k?.hj === 2 ? k.hj : (m => m >= 2 && m <= 7 ? 2 : 1)(+String(d).slice(5, 7));
  const stufeText = (k, d) => { const f = stufeFormat(jahrgaenge(k)); if (!f) return ""; const h = halbjahr(k, d); return "Kl. " + f + (h ? ", " + h + ". Hj" : ""); };
  /* Klassenanzeige einer Stunde oder Einheit (p.klasse, p.kl): nur bei gemischter Klasse oder eingeschaltetem Halbjahr über stufeText („Kl. 1/2“, „Kl. 1, 1. Hj“),
     sonst null – dann gilt der bisherige Text. lang: „Klasse 1/2“ statt „Kl. 1/2“. */
  const anzeige = (p, lang) => { const k = p?.kl && fuer(p.kl), kk = { stufe: p?.klasse || k?.stufe || "", hj: k?.hj };
    if (!kk.stufe || (!gemischt(kk) && !halbjahr(kk, p?.datum || undefined))) return null; const t = stufeText(kk, p?.datum || undefined); return lang ? t.replace(/^Kl\./, "Klasse") : t; };
  /* Tagesplan des Tafeltools → Stundenplan (Doppelstunde = zwei Stunden) */
  function ausTafel(tk) {
    const a = tk.ablauf || {}, plan = {};
    for (let d = 1; d <= 5; d++) {
      const l = [];
      for (const k of a.vorlagen?.[d] || []) { if ((k.art || artVon(k.s)) !== "stunde") continue; const f = k.leer ? "" : k.s === "eigen" ? (k.text || "") : k.s; l.push(f); if (k.doppel) l.push(f); }
      plan[d] = l;
    }
    const z = Array.isArray(a.raster) && a.raster.length ? a.raster.map(x => [x[0], x[1]]) : structuredClone(ZEITEN);
    return { plan, zeiten: z };
  }
  function importieren(nurNeue = true) {
    let n = 0;
    for (const tk of tafelKlassen()) {
      const da = D.liste.find(k => k.tafel === tk.id);
      if (da && (nurNeue || tk.ablauf?.folgt)) continue;   // folgt der Tagesplan dem Stundenplan, ist dieser die Quelle
      const { plan, zeiten } = ausTafel(tk);
      if (da) { if (Object.values(plan).some(l => l.length)) da.plan = plan; da.zeiten = zeiten; da.name = tk.name || da.name; n++; continue; }
      D.liste.push({ id: "k" + L().uid(), tafel: tk.id, name: tk.name || "Klasse", stufe: stufeAus(tk.name), plan, zeiten }); n++;
    }
    if (!D.aktiv && D.liste.length) D.aktiv = D.liste[0].id;
    sichern(); return n;
  }
  if (!D.liste.length && !D.importiert) { D.importiert = true; importieren(); }
  const liste = () => D.liste;
  const fuer = id => D.liste.find(k => k.id === id) || null;
  const aktiv = () => fuer(D.aktiv) || D.liste[0] || null;
  const setze = id => { D.aktiv = id; sichern(); };
  function anlegen(name, stufe) {
    const vor = aktiv();
    const k = { id: "k" + L().uid(), name: name || (stufe ? "Klasse " + stufe : "Meine Klasse"), stufe: stufe || stufeAus(name), plan: { 1: [], 2: [], 3: [], 4: [], 5: [] }, zeiten: structuredClone(vor?.zeiten || ZEITEN) };
    D.liste.push(k); D.aktiv = k.id; sichern(); return k;
  }
  /* Stundenplan-Zeiträume: k.plan/k.zeiten gilt von Anfang an, k.wechsel = [{ab, plan, zeiten}] (aufsteigend) jeweils ab diesem Tag */
  const versionen = k => [k, ...(k.wechsel || [])];
  const versionAm = (k, s = heute()) => { let v = k; for (const w of k.wechsel || []) if (w.ab <= s) v = w; return v; };
  const zv = v => v.zeiten?.length ? v.zeiten : ZEITEN;
  const zeilen = v => Math.max(4, ...Object.values(v.plan || {}).map(l => l.length));
  const zeitenVon = (k, s) => zv(versionAm(k, s));
  const stundenProTag = k => Math.max(...versionen(k).map(zeilen));
  /* Erster Schultag nach den Sommerferien vor dem Tag s (für die Beschriftung des ersten Zeitraums) */
  function sjBeginn(s) {
    const f = (K?.laender[land()]?.ferien || []).filter(x => /sommer/i.test(x[2]) && x[1] < s).sort((a, b) => a[1].localeCompare(b[1])).pop();
    if (!f) return ""; let d = plusTage(f[1], 1); for (let i = 0; i < 14 && frei(d); i++) d = plusTage(d, 1); return d;
  }
  const lang = s => { const d = datum(s); return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`; };

  /* ---------- Kalender ---------- */
  let K = null, kLaden = null;
  const kalender = () => K ? Promise.resolve(K) : (kLaden ||= fetch("daten/kalender.json").then(r => r.json()).then(d => (K = d)).catch(() => (K = { laender: {}, feiertage: [] })));
  function land() {
    try { const l = JSON.parse(localStorage.getItem("gsp.jahresplaene") || "{}").einst?.land; if (l) return l; } catch { }
    return { he: "HE", th: "TH", lsa: "ST" }[L()?.C?.Z?.land] || "TH";
  }
  /* Ist der Tag schulfrei? → Name (Ferien, Feiertag, Wochenende) oder "" */
  function frei(s, ld = land()) {
    const d = datum(s).getDay(); if (d === 0 || d === 6) return "Wochenende";
    if (!K) return "";
    const f = (K.laender[ld]?.ferien || []).find(x => s >= x[0] && s <= x[1]); if (f) return f[2];
    const t = K.feiertage.find(x => x[0] === s && (!x[2].length || x[2].includes(ld))); return t ? t[1] : "";
  }

  /* ---------- Stunden einer Klasse ---------- */
  const fachVon = p => L().themaVon(p)?.fach || p.fach || "";
  /* Platz im Stundenplan: gespeicherte Stundennummer, sonst nach Beginn */
  function nrVon(p, k) {
    if (p.std) return +p.std;
    const z = zeitenVon(k, p.datum), b = minuten(p.beginn); const i = z.findIndex(x => minuten(x[0]) === b);
    return i >= 0 ? i + 1 : null;
  }
  const gehoert = (p, k) => p.kl ? p.kl === k.id : !!p.klasse && p.klasse === k.stufe && D.liste.filter(x => x.stufe === k.stufe).length <= 1;
  const stundenVon = k => k ? L().P.filter(p => gehoert(p, k)) : [];
  /* Unterrichtsstunden eines Tages laut Plan: [{nr, fach, von, bis}] */
  function tagesStunden(k, s) {
    const wd = datum(s).getDay(); if (wd < 1 || wd > 5) return [];
    const v = versionAm(k, s), z = zv(v);
    return (v.plan?.[wd] || []).map((f, i) => ({ nr: i + 1, fach: f, von: z[i]?.[0] || "", bis: z[i]?.[1] || "" }));
  }
  /* Alle Stunden eines Fachs im Plan zwischen zwei Tagen (Schultage), in Reihenfolge */
  function fachStunden(k, fach, von, bis, ld = land()) {
    const out = []; if (!k) return out;
    for (let s = von; s <= bis; s = plusTage(s, 1)) { if (frei(s, ld)) continue; for (const x of tagesStunden(k, s)) if (x.fach === fach) out.push({ datum: s, ...x }); }
    return out;
  }
  const proWoche = (k, fach, s) => k ? Object.values(versionAm(k, s).plan || {}).flat().filter(f => f === fach).length : 0;
  const belegt = (k, s, nr, alle = stundenVon(k)) => alle.find(p => p.datum === s && nrVon(p, k) === nr);
  /* nächste freie Stunde eines Fachs ab Tag (und Stunde) */
  function naechsteFrei(k, fach, ab = heute(), abNr = 0, grenze = 200) {
    const alle = stundenVon(k);
    for (let i = 0, s = ab; i < grenze; i++, s = plusTage(s, 1)) {
      if (frei(s)) continue;
      for (const x of tagesStunden(k, s)) if (x.fach === fach && (s > ab || x.nr > abNr) && !belegt(k, s, x.nr, alle)) return { datum: s, ...x };
    }
    return null;
  }

  /* ---------- Neue Stunde in einem Platz ---------- */
  /* Länge einer Unterrichtsstunde laut Klingelzeiten (sonst 45) und Zahl der Plätze, die eine Planung belegt */
  const laenge = x => { const d = (minuten(x?.bis) ?? 0) - (minuten(x?.von) ?? 0); return minuten(x?.von) != null && d >= 30 && d <= 65 ? d : 45; };
  const plaetze = (p, x) => Math.max(1, Math.round((+p.dauer || 45) / laenge(x)));
  /* Plätze, die die Planung an diesem Tag wirklich überspannen darf: Folgeplätze nur, wenn sie frei sind oder dasselbe Fach haben */
  function spanne(k, s, x, p, fach, alle = stundenVon(k)) {
    const soll = plaetze(p, x), tag = tagesStunden(k, s); let n = 1;
    while (n < soll) { const y = tag.find(z => z.nr === x.nr + n), q = belegt(k, s, x.nr + n, alle); if ((y?.fach && y.fach !== fach) || (q && q !== p)) break; n++; }
    return n;
  }
  /* Fach, das einer Stunde dieser Länge im Weg steht (sonst "") */
  function imWeg(k, p) {
    const x = p.datum && tagesStunden(k, p.datum).find(y => y.nr === nrVon(p, k)); if (!x) return "";
    const n = spanne(k, p.datum, x, p, x.fach); if (n >= plaetze(p, x)) return "";
    return fachName(tagesStunden(k, p.datum).find(y => y.nr === x.nr + n)?.fach || x.fach);
  }
  /* nächste freie Stunde ab jetzt; bei 90 Minuten möglichst eine, in die die ganze Stunde passt */
  function naechstePassend(k, fach, dauer) {
    const hh = heute(), j = new Date(), jm = j.getHours() * 60 + j.getMinutes();
    let x = naechsteFrei(k, fach, hh, tagesStunden(k, hh).filter(y => minuten(y.von) != null && minuten(y.von) <= jm).length), erste = x;
    for (let i = 0; x && i < 30; i++, x = naechsteFrei(k, fach, x.datum, x.nr)) if (spanne(k, x.datum, x, { dauer }, fach) >= plaetze({ dauer }, x)) return { ...x, passt: true };
    return erste && { ...erste, passt: false };
  }
  /* Klassen, zu deren Stufe eine Stunde passt (die gewählte zuerst) */
  const klassenFuer = stufe => [aktiv(), ...D.liste.filter(k => k !== aktiv())].filter(k => k && (!stufe || stufenVon(k.stufe).includes(+stufe)));
  const platzText = x => `${WT[(datum(x.datum).getDay() + 6) % 7]}, ${kurz(x.datum)} · ${x.nr}. Stunde`;
  const setzePlatz = (p, k, x) => Object.assign(p, { kl: k.id, klasse: k.stufe || p.klasse, datum: x.datum, std: x.nr, beginn: x.von || p.beginn, geaendert: Date.now() });
  /* „Wohin damit?“: nächste freie Stunde je passender Klasse oder ohne Termin. wahl(klasse, platz | null) */
  async function platzWahl(knopf, klassen, fach, dauer, wahl) {
    const { esc, IC, pop } = L(); await kalender();
    const l = klassen.map(k => ({ k, x: naechstePassend(k, fach, dauer) })).filter(y => y.x).slice(0, 3);
    if (!l.length) return wahl(klassen.length === 1 ? klassen[0] : null, null);
    pop(knopf, `<div class="pl-pop-titel">Wann hältst du die Stunde?</div>
      ${l.map(({ k, x }, i) => `<button class="pl-pop-eintrag pw-neu-t" data-platz="${i}" style="--f:var(--${fach})">${IC.plus}<span><b>${platzText(x)}</b><small>${esc([k.name, "nächste freie Stunde " + fachName(fach), x.passt ? "" : `keine ${dauer} Min. am Stück`].filter(Boolean).join(" · "))}</small></span></button>`).join("")}
      <button class="pl-pop-eintrag leise" data-ohne>${IC.kal}<span><b>Ohne Termin</b></span></button>`, pp => {
      pp.classList.add("pw-neu-pop");
      pp.onclick = e => { const b = e.target.closest("[data-platz]"), o = e.target.closest("[data-ohne]"); if (!b && !o) return; pp.remove(); if (b) wahl(l[+b.dataset.platz].k, l[+b.dataset.platz].x); else wahl(klassen.length === 1 ? klassen[0] : null, null); };
    });
  }
  /* Planungen ohne Termin, die in die Woche dieser Klasse gehören können */
  const ohneTermin = k => L().P.filter(p => !p.datum && (p.kl === k.id || !fuer(p.kl))).sort((a, b) => b.geaendert - a.geaendert);

  function stundeNeu(k, slot, o = {}) {
    const P = L().P, p = L().neu();
    Object.assign(p, { kl: k.id, klasse: k.stufe || "", datum: slot.datum, std: slot.nr, beginn: slot.von || p.beginn, thema: o.thema || "", fach: slot.fach });
    const min = laenge(slot) * (o.doppel ? 2 : 1); if (min !== p.dauer) { p.dauer = min; window.PlanungVerlauf.skalieren(p.phasen, min); }
    if (o.einheit) { p.einheit = o.einheit; const e = L().E.find(x => x.id === o.einheit); if (e && !e.stunden.includes(p.id)) e.stunden.push(p.id); }
    P.push(p); L().speichern(); return p;
  }
  function kopieIn(k, slot, q) {
    const p = structuredClone(q); p.id = L().uid(); p.geaendert = Date.now(); p.reflexion = { module: [], werte: {} };
    Object.assign(p, { kl: k?.id || q.kl || "", klasse: k?.stufe || q.klasse, datum: slot?.datum || "", std: slot?.nr || null, beginn: slot?.von || q.beginn });
    if (!slot) p.titel = (q.titel || L().themaVon(q)?.titel || "Stunde") + " (Kopie)";
    p.phasen.forEach(x => { x.id = L().uid(); });
    const e = L().einheitVon(p); if (e) e.stunden.push(p.id);
    L().P.push(p); L().speichern(); return p;
  }

  /* ---------- Verschieben bei Ausfall ----------
     „alle“: diese und alle späteren Stunden des Fachs rücken je eine Fachstunde weiter (Lücken bleiben Lücken).
     „eine“: nur diese Stunde auf die nächste freie Stunde des Fachs. */
  function verschieben(p, modus) {
    const k = fuer(p.kl) || D.liste.find(x => gehoert(p, x)); if (!k || !p.datum) return { ok: false, grund: "Die Stunde hat keinen Platz im Stundenplan." };
    const nr = nrVon(p, k), fach = (tagesStunden(k, p.datum).find(x => x.nr === nr)?.fach) || fachVon(p);
    if (!nr || !fach) return { ok: false, grund: "Die Stunde liegt nicht in einer Stunde des Stundenplans." };
    const alt = new Map();
    const merke = q => alt.set(q.id, { datum: q.datum, std: q.std, beginn: q.beginn });
    if (modus === "eine") {
      const z = naechsteFrei(k, fach, p.datum, nr); if (!z) return { ok: false, grund: "Keine freie Stunde gefunden." };
      merke(p); Object.assign(p, { datum: z.datum, std: z.nr, beginn: z.von || p.beginn, geaendert: Date.now() });
    } else {
      const reihe = []; // Fachstunden ab dieser Stunde bis ein Jahr später
      for (let i = 0, s = p.datum; i < 400; i++, s = plusTage(s, 1)) { if (frei(s)) continue; for (const x of tagesStunden(k, s)) if (x.fach === fach && (s > p.datum || x.nr >= nr)) reihe.push({ datum: s, ...x }); }
      const pos = q => reihe.findIndex(r => r.datum === q.datum && r.nr === nrVon(q, k));
      const betroffen = stundenVon(k).map(q => [q, pos(q)]).filter(([q, i]) => i >= 0 && (fachVon(q) === fach || !fachVon(q))).sort((a, b) => b[1] - a[1]);
      for (const [q, i] of betroffen) { const z = reihe[i + 1]; if (!z) continue; merke(q); Object.assign(q, { datum: z.datum, std: z.nr, beginn: z.von || q.beginn, geaendert: Date.now() }); }
    }
    L().speichern();
    return { ok: true, n: alt.size, zurueck: () => { for (const q of L().P) { const a = alt.get(q.id); if (a) Object.assign(q, a); } L().speichern(); } };
  }

  /* ---------- Hinweis mit „Rückgängig“ ---------- */
  function hinweis(text, zurueck) {
    document.querySelector(".sv-toast")?.remove();
    const t = document.createElement("div"); t.className = "sv-toast"; t.innerHTML = `<span>${L().esc(text)}</span>${zurueck ? `<button>Rückgängig</button>` : ""}`;
    document.body.append(t); requestAnimationFrame(() => t.classList.add("da"));
    const weg = () => { t.classList.remove("da"); setTimeout(() => t.remove(), 250); };
    if (zurueck) t.querySelector("button").onclick = () => { weg(); zurueck(); };
    setTimeout(weg, 7000);
  }

  /* ---------- Klassen-Auswahl (Chip mit Menü) ---------- */
  const chip = k => `<button class="pw-klasse" data-klassenmenue>${k ? L().esc(k.name) : "Klasse anlegen"}${L().IC.zu}</button>`;
  function menue(knopf, nachher) {
    const { esc, IC, pop } = L(), k = aktiv(), tk = tafelKlassen().filter(t => !D.liste.some(x => x.tafel === t.id));
    pop(knopf, `${D.liste.map(x => `<button class="pl-pop-eintrag pw-kl ${x === k ? "an" : ""}" data-k="${x.id}">${esc(x.name)}<small>${x.stufe ? "Kl. " + x.stufe : ""}</small></button>`).join("")}
      ${D.liste.length ? `<div class="pw-trenn"></div>` : ""}
      ${k ? `<button class="pl-pop-eintrag leise" data-plan>${IC.tabelle}Stundenplan von ${esc(k.name)}</button>` : ""}
      ${tk.length ? `<button class="pl-pop-eintrag leise" data-tafel>${IC.werkz}Aus dem Tafeltool: ${tk.map(t => esc(t.name)).join(", ")}</button>` : ""}
      <div class="pl-pop-neu"><input id="pwKName" placeholder="Neue Klasse oder Gruppe, z. B. 3a" maxlength="30"><button class="pl-knopf haupt" data-neu aria-label="Anlegen">${IC.plus}</button></div>`, pp => {
      pp.classList.add("pw-menue");
      const neu = () => { const n = pp.querySelector("#pwKName").value.trim(); if (!n) return pp.querySelector("#pwKName").focus(); pp.remove(); const k2 = anlegen(n); editor(k2, nachher); };
      pp.querySelector("#pwKName").onkeydown = e => { if (e.key === "Enter") neu(); };
      pp.onclick = e => {
        const b = e.target.closest("[data-k]"); if (b) { setze(b.dataset.k); pp.remove(); nachher(); return; }
        if (e.target.closest("[data-plan]")) { pp.remove(); editor(k, nachher); }
        if (e.target.closest("[data-tafel]")) { pp.remove(); importieren(); nachher(); hinweis("Klassen aus dem Tafeltool übernommen"); }
        if (e.target.closest("[data-neu]")) neu();
      };
    });
  }

  /* ---------- Stundenplan bearbeiten (Seitenfenster) ---------- */
  /* Fach für einen Platz im Stundenplan wählen (Editor und leere Plätze der Woche) */
  function fachWahl(knopf, v, d, i, fertig) {
    const { esc, IC, pop } = L();
    const opt = f => `<button class="pw-f-opt ${istPortal(f) ? "portal" : ""}" data-f="${f}" style="--f:${istPortal(f) ? `var(--${f})` : "#a7a196"}">${esc(fachName(f))}</button>`;
    pop(knopf, `<div class="pl-pop-titel">${WT_LANG[d - 1]}, ${i + 1}. Stunde</div><div class="pw-f-opts">${PORTAL.map(opt).join("")}</div><div class="pw-f-opts">${ANDERE.map(opt).join("")}</div>
      <div class="pl-pop-neu"><input id="pwFrei" placeholder="Anderes Fach"><button class="pl-knopf haupt" data-fx>${IC.haken}</button></div>
      ${v.plan?.[d]?.[i] ? `<button class="pl-pop-eintrag leise" data-f="">${IC.weg}Frei</button>` : ""}`, pp => {
      pp.classList.add("pw-f-pop");
      const setze = f => { const l = ((v.plan ||= {})[d] ||= []); while (l.length <= i) l.push(""); l[i] = f; while (l.length && !l[l.length - 1]) l.pop(); sichern(); pp.remove(); fertig(); };
      pp.onclick = x => { const b = x.target.closest("[data-f]"); if (b) setze(b.dataset.f); if (x.target.closest("[data-fx]")) { const t = pp.querySelector("#pwFrei").value.trim(); if (t) setze(t); } };
      pp.querySelector("#pwFrei").onkeydown = x => { if (x.key === "Enter" && x.target.value.trim()) setze(x.target.value.trim()); };
    });
  }
  function editor(k, nachher, am) {
    const { esc, IC, $, $$, pop } = L();
    let v = versionAm(k, am || heute());
    let misch = stufenVon(k.stufe).length > 1;
    document.querySelector(".zw")?.remove();
    const el = document.createElement("div"); el.className = "zw pw-sp";
    el.innerHTML = `<div class="zw-grund"></div><aside class="zw-feld" role="dialog" aria-label="Stundenplan"><div class="zw-kopf"><b>Stundenplan</b><button class="zw-x" data-tip="Schließen">${IC.weg}</button></div><div class="zw-rumpf"></div>
      <div class="zw-fuss"><button class="pl-knopf pw-weg" data-weg>${IC.muell}Klasse löschen</button><span style="flex:1"></span><button class="pl-knopf haupt" data-ok>Fertig</button></div></aside>`;
    document.body.append(el); requestAnimationFrame(() => el.classList.add("auf"));
    const rumpf = $(".zw-rumpf", el);
    const zeichne = () => {
      const n = zeilen(v), z = zv(v), tk = k.tafel && tafelKlassen().find(t => t.id === k.tafel), vs = versionen(k), jetzt = versionAm(k);
      const chipV = (x, i) => { const nx = vs[i + 1], haupt = i ? "ab " + lang(x.ab) : (nx && sjBeginn(nx.ab) ? lang(sjBeginn(nx.ab)) : "Bisher");
        return `<button data-v="${i}" class="${x === v ? "an" : ""}"><span>${haupt}</span><small>${x === jetzt ? "aktuell" : nx ? "bis " + lang(plusTage(nx.ab, -1)) : "geplant"}</small></button>`; };
      rumpf.innerHTML = `<div class="pw-sp-kopf"><label><span>Name</span><input id="pwName" value="${esc(k.name)}" maxlength="30" placeholder="z. B. 3a oder Igelgruppe"></label>
          <label><span>Klassenstufe</span>${stufeHtml("pwStufe", k.stufe, misch)}</label>
          ${hjAn() ? `<label><span>Halbjahr</span><div class="pl-seg pw-hj" id="pwHj">${[["", "auto"], [1, "1. Hj"], [2, "2. Hj"]].map(([w, t]) => `<button data-hj="${w}" class="${(k.hj || "") === w ? "an" : ""}">${t}</button>`).join("")}</div></label>` : ""}</div>
        <div class="pw-gv">${vs.length > 1 ? `<span class="pw-gv-l">Gültig</span><div class="pl-seg pw-gv-seg">${vs.map(chipV).join("")}</div>` : ""}<button class="pl-klein" data-vneu>${IC.plus}Neuer Plan ab …</button></div>
        <div class="pw-sp-raster" style="--n:${n}">
          <div></div>${WT.map(w => `<b>${w}</b>`).join("")}
          ${Array.from({ length: n }, (_, i) => `<div class="pw-sp-zeit"><b>${i + 1}.</b><input type="time" data-z="${i}|0" value="${esc(z[i]?.[0] || "")}"><input type="time" data-z="${i}|1" value="${esc(z[i]?.[1] || "")}"></div>
            ${[1, 2, 3, 4, 5].map(d => { const f = v.plan?.[d]?.[i] || ""; return `<button class="pw-sp-f ${f ? "da" : ""} ${istPortal(f) ? "portal" : ""}" data-zelle="${d}|${i}" ${f ? `aria-label="${esc(fachName(f))}"` : ""} style="--f:${istPortal(f) ? `var(--${f})` : "#a7a196"}">${f ? `<span class="pw-sp-l">${esc(KURZ[f] || fachName(f))}</span><span class="pw-sp-k">${esc(KUERZEL[f] || fachName(f).slice(0, 3))}</span>` : IC.plus}</button>`; }).join("")}`).join("")}
        </div>
        <div class="pw-sp-unten"><button class="pl-klein" data-zeile>${IC.plus}Stunde</button>${n > 4 ? `<button class="pl-klein" data-zeileweg>${IC.weg}Letzte Stunde entfernen</button>` : ""}
          ${tk && !tk.ablauf?.folgt ? `<button class="pl-klein" data-tafelneu data-tip="Tagesplan und Klingelzeiten aus dem Tafeltool">${IC.werkz}Aus dem Tafeltool aktualisieren</button>` : ""}</div>`;
    };
    zeichne();
    const zu = () => { el.classList.remove("auf"); setTimeout(() => el.remove(), 200); removeEventListener("keydown", escT, true); nachher(); };
    const escT = e => { if (e.key === "Escape" && !document.querySelector(".pl-pop")) { e.stopPropagation(); zu(); } };
    addEventListener("keydown", escT, true);
    el.onclick = e => {
      if (e.target.closest(".zw-grund, .zw-x, [data-ok]")) return zu();
      const w = e.target.closest("[data-weg]");
      if (w) { if (!w.classList.contains("frage")) { w.classList.add("frage"); w.lastChild.textContent = "Wirklich löschen? Planungen bleiben"; return; } Papierkorb.hinein("klasse", k.name, { e: k }).then(da => { if (!da) return; D.liste = D.liste.filter(x => x.id !== k.id); if (D.aktiv === k.id) D.aktiv = D.liste[0]?.id || null; sichern(); zu(); }); return; }
      if (e.target.closest("[data-misch]")) { misch = !misch; k.stufe = stufeMisch(k.stufe, misch); sichern(); zeichne(); return; }
      const s = e.target.closest("[data-s]"); if (s) { k.stufe = stufeKlick(k.stufe, s.dataset.s, misch); sichern(); zeichne(); return; }
      const hb = e.target.closest("[data-hj]"); if (hb) { if (hb.dataset.hj) k.hj = +hb.dataset.hj; else delete k.hj; sichern(); zeichne(); return; }
      const vb = e.target.closest("[data-v]");
      if (vb) { const x = versionen(k)[+vb.dataset.v]; if (x !== v) { v = x; zeichne(); return; } if (x !== k) zeitraum(vb, x); return; }
      if (e.target.closest("[data-vneu]")) return neuerPlan(e.target.closest("[data-vneu]"));
      if (e.target.closest("[data-zeile]")) { const n = zeilen(v); v.zeiten = structuredClone(zv(v)); while (v.zeiten.length <= n) { const l = v.zeiten[v.zeiten.length - 1]; const b = minuten(l?.[1]) ?? 480; const f = x => `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`; v.zeiten.push([f(b + 5), f(b + 50)]); } for (let d = 1; d <= 5; d++) { (v.plan[d] ||= []); while (v.plan[d].length < n + 1) v.plan[d].push(""); } sichern(); zeichne(); return; }
      if (e.target.closest("[data-zeileweg]")) { const n = zeilen(v); v.plan ||= {}; for (let d = 1; d <= 5; d++) v.plan[d] = (v.plan[d] || []).slice(0, n - 1); sichern(); zeichne(); return; }
      if (e.target.closest("[data-tafelneu]")) { const tk = tafelKlassen().find(t => t.id === k.tafel); if (tk) { Object.assign(v, ausTafel(tk)); sichern(); zeichne(); hinweis("Aus dem Tafeltool übernommen"); } return; }
      const z = e.target.closest("[data-zelle]"); if (!z) return;
      const [d, i] = z.dataset.zelle.split("|").map(Number);
      fachWahl(z, v, d, i, zeichne);
    };
    const sortieren = () => k.wechsel.sort((a, b) => a.ab.localeCompare(b.ab));
    /* Neuer Zeitraum: ab Datum, auf Wunsch mit dem gezeigten Plan als Vorlage */
    const neuerPlan = knopf => {
      const vor = plusTage(montag(heute()), 7);
      pop(knopf, `<div class="pl-pop-titel">Neuer Stundenplan</div><div class="pl-pop-neu"><input type="date" id="pwVAb" value="${vor}"><button class="pl-knopf haupt" data-an>Anlegen</button></div>
        <label class="pw-gv-vorl"><input type="checkbox" id="pwVVorl" checked>Aktuellen Plan als Vorlage übernehmen</label>`, pp => {
        pp.classList.add("pw-gv-pop");
        const an = () => { const ab = pp.querySelector("#pwVAb").value; if (!ab) return;
          const da = (k.wechsel || []).find(w => w.ab === ab); if (da) { v = da; pp.remove(); return zeichne(); }
          const w = { ab, plan: pp.querySelector("#pwVVorl").checked ? structuredClone(v.plan || {}) : { 1: [], 2: [], 3: [], 4: [], 5: [] }, zeiten: structuredClone(zv(v)) };
          (k.wechsel ||= []).push(w); sortieren(); v = w; sichern(); pp.remove(); zeichne(); };
        pp.onclick = x => { if (x.target.closest("[data-an]")) an(); };
        pp.querySelector("#pwVAb").onkeydown = x => { if (x.key === "Enter") an(); };
      });
    };
    /* Gewählten Zeitraum verschieben oder entfernen (erneuter Klick auf den Chip) */
    const zeitraum = (knopf, w) => {
      pop(knopf, `<div class="pl-pop-titel">Gilt ab</div><div class="pl-pop-neu"><input type="date" id="pwVAb" value="${w.ab}"><button class="pl-knopf haupt" data-ok>${IC.haken}</button></div>
        <button class="pl-pop-eintrag leise" data-raus>${IC.muell}<span>Diesen Plan entfernen</span></button>`, pp => {
        pp.classList.add("pw-gv-pop");
        const ok = () => { const ab = pp.querySelector("#pwVAb").value; if (!ab || (k.wechsel.some(x => x !== w && x.ab === ab))) return; w.ab = ab; sortieren(); sichern(); pp.remove(); zeichne(); };
        pp.onclick = x => {
          if (x.target.closest("[data-ok]")) ok();
          const r = x.target.closest("[data-raus]"); if (!r) return;
          if (!r.classList.contains("frage")) { r.classList.add("frage"); r.querySelector("span").textContent = "Wirklich entfernen?"; return; }
          k.wechsel = k.wechsel.filter(x => x !== w); if (!k.wechsel.length) delete k.wechsel; v = versionAm(k); sichern(); pp.remove(); zeichne();
        };
        pp.querySelector("#pwVAb").onkeydown = x => { if (x.key === "Enter") ok(); };
      });
    };
    el.oninput = e => {
      if (e.target.id === "pwName") { k.name = e.target.value.trim() || k.name; { const s = stufeAus(k.name); if (s && s !== k.stufe) { k.stufe = s; misch = stufenVon(s).length > 1 || misch; $("#pwStufe", el).outerHTML = stufeHtml("pwStufe", k.stufe, misch); } } sichern(); return; }
      const z = e.target.closest("[data-z]"); if (z) { const [i, j] = z.dataset.z.split("|").map(Number); v.zeiten = structuredClone(zv(v)); while (v.zeiten.length <= i) v.zeiten.push(["", ""]); v.zeiten[i][j] = e.target.value; sichern(); }
    };
  }

  /* ---------- Einrichten (noch keine Klasse) ---------- */
  function einrichten(el, nachher) {
    const { esc, IC } = L(), tk = tafelKlassen(), n = L().P.length + L().E.length;
    el.innerHTML = `<div class="seite pw-start"><div class="pw-start-k">
      <div class="gest-start il">${window.Gestalten?.bild(/^#\/gestalten\/jahr/.test(location.hash) ? "jahr" : "planung") || ""}</div>
      <h2>Für welche Klasse planst du?</h2>
      ${tk.length ? `<button class="pl-knopf haupt" data-tafel>${IC.werkz}Aus dem Tafeltool übernehmen: ${tk.map(t => esc(t.name)).join(", ")}</button><div class="pw-oder">oder</div>` : ""}
      <div class="pw-start-neu"><input id="pwSName" placeholder="Name, z. B. 3a" maxlength="30">${stufeHtml("pwSStufe", "")}<button class="pl-knopf ${tk.length ? "" : "haupt"}" data-neu>Anlegen</button></div>
      <div class="pw-start-mehr">${n ? `<a class="pl-knopf" href="#/gestalten/planung/alle">${IC.tabelle}Meine Planungen (${n})</a>` : ""}<a class="pl-knopf" href="#/gestalten/planung/beispiele">${IC.vorlage}Fertige Beispielstunden ansehen</a></div></div></div>`;
    let stufe = "", misch = false;
    const seg = () => { el.querySelector("#pwSStufe").outerHTML = stufeHtml("pwSStufe", stufe, misch); };
    el.querySelector("#pwSName").oninput = e => { const s = stufeAus(e.target.value); if (s) { stufe = s; misch = stufenVon(s).length > 1 || misch; seg(); } };
    el.querySelector(".pw-start-k").onclick = e => {
      if (e.target.closest("[data-misch]")) { misch = !misch; stufe = stufeMisch(stufe, misch); seg(); return; }
      const s = e.target.closest("[data-s]"); if (s) { stufe = stufeKlick(stufe, s.dataset.s, misch); seg(); }
      if (e.target.closest("[data-tafel]")) { importieren(); nachher(); }
      if (e.target.closest("[data-neu]")) { const n = el.querySelector("#pwSName").value.trim(); if (!n && !stufe) return el.querySelector("#pwSName").focus(); const k = anlegen(n, stufe); editor(k, nachher); }
    };
  }

  /* ---------- Wochenansicht ---------- */
  let wocheMo = null; try { wocheMo = sessionStorage.getItem(LS_WOCHE); } catch { }
  let handyTag = null, wocheTaste = null;
  async function zeige(el) {
    const { esc, IC, $, $$, themaVon, reflektiert, P, E } = L();
    await kalender();
    if (!window.Jahresplan?.laufend) await new Promise(r => setTimeout(r, 0));
    const k = aktiv();
    if (!k) return einrichten(el, () => zeige(el));
    const mo = wocheMo || montag(heute()), tage = WT.map((_, i) => plusTage(mo, i)), so = plusTage(mo, 6);
    const jetzt = new Date(), hHeute = heute(), jetztMin = jetzt.getHours() * 60 + jetzt.getMinutes();
    const alle = stundenVon(k), n = stundenProTag(k), ld = land();
    const plan = tage.map(s => tagesStunden(k, s));
    const lauf = (await window.Jahresplan?.laufend?.(k, mo)) || [];
    const termine = (window.Jahresplan?.termin?.(k, mo) || "").trim();
    const ohnePlatz = alle.filter(p => p.datum >= mo && p.datum <= so && !tage.some((s, d) => s === p.datum && plan[d].some(x => x.nr === nrVon(p, k))));
    const offen = ohneTermin(k);
    const leerPlan = !versionen(k).some(x => Object.values(x.plan || {}).some(l => l.some(Boolean)));
    const wechsel = s => k.wechsel?.length && versionAm(k, s) !== versionAm(k, plusTage(s, -1)) ? ` wechsel" data-tip="Neuer Stundenplan ab hier` : "";
    if (!handyTag || !tage.includes(handyTag)) handyTag = tage.includes(hHeute) ? hHeute : tage[0];

    const zelle = (s, d, x) => {
      const p = belegt(k, s, x.nr, alle), t = p && themaVon(p), f = (p && t?.fach) || x.fach, portal = istPortal(f);
      const stil = `--f:${portal ? `var(--${f})` : "#bdb6aa"}`;
      if (p) {
        const vorbei = s < hHeute || (s === hHeute && minuten(x.bis) != null && minuten(x.bis) <= jetztMin);
        const laeuft = s === hHeute && minuten(x.von) <= jetztMin && jetztMin < minuten(x.bis);
        const ref = reflektiert(p), hoch = spanne(k, s, x, p, x.fach, alle), knapp = hoch < plaetze(p, x);
        const status = ref ? `<span class="pw-st ok" data-tip="Reflektiert">${IC.haken}</span>` : vorbei ? `<span class="pw-st offen" data-tip="Reflexion offen"></span>` : "";
        return `<a class="pw-s plan ${portal ? "" : "andere"} ${vorbei ? "vorbei" : ""} ${laeuft ? "laeuft" : ""}" href="#/gestalten/planung/${p.id}" data-p="${p.id}" style="${stil};grid-row:span ${Math.min(hoch, n - x.nr + 1)}">
          <b>${esc(p.titel || t?.titel || fachName(f) || "Stunde")}</b><small>${knapp ? p.dauer + " Min. · " : ""}${esc(p.titel && t ? t.titel : fachName(f))}</small>${laeuft ? `<span class="pw-jetzt">läuft</span>` : status}
          <button class="pw-mehr" data-mehr="${p.id}" aria-label="Mehr">${IC.mehr}</button></a>`;
      }
      if (!x.fach) return `<button class="pw-s leer-frei" data-fslot="${s}|${x.nr}" aria-label="Fach eintragen">${IC.plus}</button>`;
      const vor = lauf.filter(b => b.fach === x.fach)[0];
      return `<button class="pw-s offen ${portal ? "" : "andere"}" data-slot="${s}|${x.nr}" style="${stil}"><span class="pw-fach">${esc(fachName(x.fach))}</span>${portal ? `<span class="pw-plan">${IC.plus}Stunde planen${vor ? `<small>${esc(vor.titel)}</small>` : ""}</span>` : ""}</button>`;
    };
    const spalte = (s, d) => {
      const fr = frei(s, ld), ueber = new Set();
      return `<div class="pw-tag ${s === hHeute ? "heute" : ""} ${fr ? "frei" : ""} ${s === handyTag ? "h-an" : ""}" data-tag="${s}" style="grid-template-rows:repeat(${n},var(--zh))">
        ${fr ? `<div class="pw-frei" style="grid-row:1/-1">${esc(fr)}</div>` : Array.from({ length: n }, (_, i) => {
          if (ueber.has(i + 1)) return "";
          const x = plan[d].find(y => y.nr === i + 1) || { nr: i + 1, fach: "" };
          const p = belegt(k, s, x.nr, alle); if (p) for (let j = 1, h = spanne(k, s, x, p, x.fach, alle); j < h; j++) ueber.add(i + 1 + j);
          return zelle(s, d, x);
        }).join("")}</div>`;
    };
    const z = zeitenVon(k, tage[2]);
    el.innerHTML = `<div class="seite pw">
      <div class="pw-kopf">
        ${chip(k)}
        <div class="pw-wn"><button class="pw-p" data-w="-7" aria-label="Woche davor">${IC.links}</button><b>KW ${kw(mo)}</b><span>${tage[0].slice(8, 10) * 1}.${datum(tage[0]).getMonth() !== datum(tage[4]).getMonth() ? " " + MONATE[datum(tage[0]).getMonth()] : ""} – ${datum(tage[4]).getDate()}. ${MONATE[datum(tage[4]).getMonth()]}</span><button class="pw-p" data-w="7" aria-label="Woche danach">${IC.links}</button>${mo !== montag(hHeute) ? `<button class="pl-klein pw-heute" data-heute>Heute</button>` : ""}</div>
        <div class="pw-rechts"><a class="pl-knopf pw-alle" href="#/gestalten/planung/alle">${IC.tabelle}<span>Alle Planungen</span></a><a class="pl-knopf pw-bsp" href="#/gestalten/planung/beispiele">${IC.vorlage}<span>Beispielstunden</span></a><button class="pl-knopf" id="pwNeuE">${IC.einheit}<span>Neue Einheit</span></button><button class="pl-knopf haupt" id="pwNeu">${IC.plus}<span>Neue Stunde</span></button><button class="pl-rund" id="pwTeilen" data-tip="Teilen und Kalender">${IC.teilen}</button></div>
      </div>
      ${window.PlanKarten.faelligHtml(L().P.filter(p => !p.kl || p.kl === k.id), hHeute)}
      ${leerPlan ? `<button class="pw-leerplan" data-plan>${IC.tabelle}<span><b>Stundenplan von ${esc(k.name)} eintragen</b></span></button>` : ""}
      <div class="pw-hk">${tage.map((s, d) => `<button class="${s === handyTag ? "an" : ""} ${s === hHeute ? "heute" : ""}${wechsel(s)}" data-htag="${s}">${WT[d]}<small>${kurz(s)}</small></button>`).join("")}</div>
      <div class="karte pw-woche ${termine ? "mit-termin" : ""}" style="--n:${n}">
        <div class="pw-ecke"></div>${tage.map((s, d) => `<div class="pw-th ${s === hHeute ? "heute" : ""} ${s === handyTag ? "h-an" : ""}${wechsel(s)}" data-tag="${s}"><b>${WT[d]}</b><span>${kurz(s)}</span></div>`).join("")}
        ${termine ? `<div class="pw-termine"><span>${esc(termine)}</span></div>` : ""}
        <div class="pw-zeiten" style="grid-template-rows:repeat(${n},var(--zh))">${Array.from({ length: n }, (_, i) => `<div><b>${i + 1}. Std.</b><span>${esc(z[i]?.[0] || "")}</span></div>`).join("")}</div>
        ${tage.map(spalte).join("")}
      </div>
      <div class="pw-leg"><span><i class="ok">${IC.haken}</i>reflektiert</span><span><i class="offen"></i>Reflexion offen</span><button class="pl-klein" data-plan>${IC.tabelle}Stundenplan bearbeiten</button></div>
      ${offen.length ? `<div class="pw-ohne pw-offen"><span class="label">Noch ohne Termin</span>${offen.slice(0, 6).map(p => { const t = themaVon(p), f = fachVon(p), name = p.titel || t?.titel || "Stunde"; return `<span class="pw-o" style="--f:var(--${f || "zs-fm"})"><a href="#/gestalten/planung/${p.id}">${esc(name)}</a>${istPortal(f) ? `<button data-legen="${p.id}" aria-label="${esc(name)} in die Woche legen" data-tip="In die Woche legen">${IC.kal}</button>` : ""}</span>`; }).join("")}${offen.length > 6 ? `<a class="pw-o-alle" href="#/gestalten/planung/alle">alle ${offen.length}</a>` : ""}</div>` : ""}
      ${ohnePlatz.length ? `<div class="pw-ohne"><span class="label">Ohne Platz im Stundenplan</span>${ohnePlatz.map(p => `<a href="#/gestalten/planung/${p.id}" style="--f:var(--${themaVon(p)?.fach || "zs-fm"})">${esc(p.titel || themaVon(p)?.titel || "Stunde")}<small>${WT[(datum(p.datum).getDay() + 6) % 7]} ${kurz(p.datum)}</small></a>`).join("")}</div>` : ""}
      ${lauf.length ? `<h3 class="pw-h">Laufende Themen und Einheiten</h3><div class="pw-lauf">${lauf.map(b => {
        const ref = b.stunden.filter(p => p.datum < hHeute && !reflektiert(p)).length, nx = b.naechste;
        return `<button class="karte pw-l" data-lauf="${esc(b.id)}" style="--f:var(--${b.fach})"><span class="label" style="color:var(--f)">${esc(fachName(b.fach))}${b.einheit ? " · Einheit" : ""}</span><b>${esc(b.titel)}</b>
          <span class="pw-l-m">KW ${b.kwVon}${b.kwBis !== b.kwVon ? " – " + b.kwBis : ""}${nx ? ` · nächste: ${WT[(datum(nx.datum).getDay() + 6) % 7]}${nx.datum !== hHeute ? " " + kurz(nx.datum) : ""}, ${nx.nr}. Std.` : ""}</span>
          ${b.gesamt ? `<span class="pw-l-bal"><i style="width:${Math.min(100, Math.round(b.stunden.length / b.gesamt * 100))}%"></i></span>` : ""}
          <span class="pw-l-z"><span>${b.stunden.length}${b.gesamt ? " von " + b.gesamt : ""} ${b.gesamt === 1 ? "Stunde" : "Stunden"} geplant</span>${ref ? `<b>${ref} ${ref === 1 ? "Reflexion" : "Reflexionen"} offen</b>` : ""}</span></button>`; }).join("")}</div>` : ""}
    </div>`;

    const neu = () => zeige(el);
    window.PlanKarten.faelligBinden(el, neu);
    $$("[data-legen]", el).forEach(b => b.onclick = () => {
      const p = L().fuer(b.dataset.legen), alt = { kl: p.kl, klasse: p.klasse, datum: p.datum, std: p.std, beginn: p.beginn };
      const passend = p.kl === k.id || !p.klasse || stufenVon(k.stufe).includes(+p.klasse);
      platzWahl(b, passend ? [k] : [k, ...klassenFuer(p.klasse)], fachVon(p), p.dauer, (kl, x) => {
        if (!x) return;
        setzePlatz(p, kl, x); setze(kl.id); wocheMo = montag(x.datum); try { sessionStorage.setItem(LS_WOCHE, wocheMo); } catch { } L().speichern(); neu();
        hinweis(`Liegt jetzt auf ${platzText(x)}`, () => { Object.assign(p, alt); L().speichern(); neu(); });
      });
    });
    $(".pw-kopf", el).onclick = e => {
      if (e.target.closest("[data-klassenmenue]")) return menue(e.target.closest("[data-klassenmenue]"), neu);
      const w = e.target.closest("[data-w]"); if (w) { wocheMo = plusTage(mo, +w.dataset.w); try { sessionStorage.setItem(LS_WOCHE, wocheMo); } catch { } return neu(); }
      if (e.target.closest("[data-heute]")) { wocheMo = null; try { sessionStorage.removeItem(LS_WOCHE); } catch { } return neu(); }
    };
    $$("[data-plan]", el).forEach(b => b.onclick = () => editor(k, neu, mo < heute() && heute() <= so ? heute() : tage[2]));
    $("#pwNeu", el).onclick = e => neueStunde(e.currentTarget, k, null);
    $("#pwNeuE", el).onclick = () => { const e = window.PlanungEinheit.neu(); e.kl = k.id; e.klasse = k.stufe || ""; E.push(e); L().speichern(); location.hash = "#/gestalten/planung/" + e.id; };
    $("#pwTeilen", el).onclick = e => teilenMenue(e.currentTarget, k, mo);
    $(".pw-hk", el).onclick = e => { const b = e.target.closest("[data-htag]"); if (!b) return; handyTag = b.dataset.htag; $$(".pw-hk button", el).forEach(x => x.classList.toggle("an", x === b)); $$("[data-tag]", el).forEach(x => x.classList.toggle("h-an", x.dataset.tag === handyTag)); };
    $(".pw-woche", el).onclick = e => {
      const m = e.target.closest("[data-mehr]"); if (m) { e.preventDefault(); return stundenMenue(m, L().fuer(m.dataset.mehr), neu); }
      const fs = e.target.closest("[data-fslot]");
      if (fs) { const [s, nr] = fs.dataset.fslot.split("|"); return fachWahl(fs, versionAm(k, s), (datum(s).getDay() + 6) % 7 + 1, +nr - 1, neu); }
      const sl = e.target.closest("button[data-slot]"); if (!sl) return;
      const [s, nr] = sl.dataset.slot.split("|"), x = tagesStunden(k, s).find(y => y.nr === +nr);
      neueStunde(sl, k, { datum: s, ...x }, lauf.filter(b => b.fach === x.fach));
    };
    $(".pw-woche", el).oncontextmenu = e => { const a = e.target.closest("[data-p]"); if (!a) return; e.preventDefault(); stundenMenue(a, L().fuer(a.dataset.p), neu); };
    $(".pw-lauf", el)?.addEventListener("click", e => { const b = e.target.closest("[data-lauf]"); if (b) window.Jahresplan?.balkenPop?.(b, k, b.dataset.lauf, neu); });
    /* ←/→ blättern die Wochen (Unterleiste bleibt bei Strg+Pfeil) */
    const taste = e => {
      if (!el.isConnected || !el.querySelector(".pw")) return removeEventListener("keydown", taste, true);
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, [contenteditable]") || document.querySelector(".pl-pop, .zw")) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); wocheMo = plusTage(mo, e.key === "ArrowLeft" ? -7 : 7); try { sessionStorage.setItem(LS_WOCHE, wocheMo); } catch { } neu(); }
    };
    if (wocheTaste) removeEventListener("keydown", wocheTaste, true);   // je Wochenansicht nur einmal lauschen
    addEventListener("keydown", wocheTaste = taste, true);
  }

  /* Neue Stunde: im Platz (vorbefüllt) oder frei; wahlweise als Kopie einer früheren Stunde */
  function neueStunde(knopf, k, slot, lauf = []) {
    const { esc, IC, pop, themaVon, P } = L();
    const fach = slot?.fach;
    const fruehere = P.filter(p => !fach || fachVon(p) === fach).sort((a, b) => (b.datum || "").localeCompare(a.datum || "")).slice(0, 40);
    /* Doppelstunde: das Fach steht direkt danach noch einmal im Plan und der Platz ist frei */
    const danach = slot && tagesStunden(k, slot.datum).find(x => x.nr === slot.nr + 1), doppel = !!danach && istPortal(fach) && danach.fach === fach && !belegt(k, slot.datum, danach.nr);
    /* ohne Platz (Knopf „Neue Stunde“): je Fach die nächste freie Stunde laut Stundenplan */
    const jetzt = new Date(), jm = jetzt.getHours() * 60 + jetzt.getMinutes(), hh = heute(), ab = wocheMo && wocheMo > hh ? wocheMo : hh;
    const naechste = slot || !k ? [] : PORTAL.map(f => naechsteFrei(k, f, ab, ab === hh ? tagesStunden(k, hh).filter(x => minuten(x.von) != null && minuten(x.von) <= jm).length : 0)).filter(Boolean).sort((a, b) => a.datum.localeCompare(b.datum) || a.nr - b.nr);
    const oeffne = p => { location.hash = "#/gestalten/planung/" + p.id; };
    const kopf = slot ? `${WT_LANG[(datum(slot.datum).getDay() + 6) % 7]}, ${kurz(slot.datum)} · ${slot.nr}. Stunde · ${esc(fachName(fach))}` : `Neue Stunde · ${esc(k?.name || "")}`;
    pop(knopf, `<div class="pl-pop-titel">${kopf}</div>
      ${lauf.map(b => `<button class="pl-pop-eintrag pw-neu-t" data-lauf="${esc(b.id)}" style="--f:var(--${b.fach})">${IC.plus}<span><b>${esc(b.titel)}</b><small>${b.einheit ? "Einheit · " : ""}Stunde ${b.stunden.length + 1}${b.gesamt ? " von " + b.gesamt : ""}</small></span></button>`).join("")}
      ${naechste.map((x, i) => `<button class="pl-pop-eintrag pw-neu-t" data-naechste="${i}" style="--f:var(--${x.fach})">${IC.plus}<span><b>${esc(fachName(x.fach))}</b><small>${WT[(datum(x.datum).getDay() + 6) % 7]}, ${kurz(x.datum)} · ${x.nr}. Stunde</small></span></button>`).join("")}
      ${(slot && k ? ohneTermin(k).filter(p => fachVon(p) === fach).slice(0, 3) : []).map(p => `<button class="pl-pop-eintrag pw-neu-t" data-offen="${p.id}" style="--f:var(--${fach})">${IC.kal}<span><b>${esc(p.titel || themaVon(p)?.titel || "Stunde")}</b><small>noch ohne Termin · ${p.dauer} Min.</small></span></button>`).join("")}
      <button class="pl-pop-eintrag ${lauf.length || naechste.length ? "leise" : "pw-neu-t"}" data-leer>${IC.plus}<span><b>${lauf.length ? "Andere Stunde" : naechste.length ? "Ohne festen Platz" : "Neue Stunde"}</b>${lauf.length ? "" : `<small>${slot && istPortal(fach) ? "Thema danach wählen" : "Thema, Termin und Ziele danach festlegen"}</small>`}</span></button>
      <button class="pl-pop-eintrag leise" data-bsp>${IC.vorlage}<span><b>Beispielstunde</b><small>fertig geplant, zu jedem Thema</small></span></button>
      ${doppel ? `<label class="sv-sch pw-doppel"><input type="checkbox" id="pwDoppel"><span></span>Doppelstunde (${laenge(slot) * 2} Min.)</label>` : ""}
      ${fruehere.length ? `<details><summary>Kopie einer früheren Stunde<small>${fruehere.length}</small></summary><div class="pl-pop-such pw-kop-such">${IC.such}<input placeholder="Suchen …" id="pwKSuch"></div>${fruehere.map(p => { const t = themaVon(p); return `<button class="pl-pop-eintrag" data-kopie="${p.id}" data-such="${esc(((p.titel || "") + " " + (t?.titel || "")).toLowerCase())}">${IC.kopie}<span><b>${esc(p.titel || t?.titel || "Stunde")}</b><small>${esc([p.titel && t ? t.titel : "", p.datum ? L().datumDe(p.datum) : ""].filter(Boolean).join(" · "))}</small></span></button>`; }).join("")}</details>` : ""}`, pp => {
      pp.classList.add("pw-neu-pop");
      pp.oninput = e => { if (e.target.id !== "pwKSuch") return; const q = e.target.value.trim().toLowerCase(); pp.querySelectorAll("[data-such]").forEach(b => { b.hidden = q && !b.dataset.such.includes(q); }); };
      pp.onclick = e => {
        const b = e.target.closest("[data-lauf]"), lr = e.target.closest("[data-leer]"), kp = e.target.closest("[data-kopie]"), nx = e.target.closest("[data-naechste]"), zwei = !!pp.querySelector("#pwDoppel")?.checked;
        if (e.target.closest("[data-bsp]")) { pp.remove(); window.Beispielstunden.ziel({ k, slot, fach: istPortal(fach) ? fach : "" }); location.hash = "#/gestalten/planung/beispiele"; return; }
        if (nx) { pp.remove(); oeffne(stundeNeu(k, naechste[+nx.dataset.naechste])); return; }
        const of = e.target.closest("[data-offen]");
        if (of) { pp.remove(); const p = setzePlatz(L().fuer(of.dataset.offen), k, slot); L().speichern(); oeffne(p); const w = imWeg(k, p); if (w) hinweis(`Die Stunde dauert ${p.dauer} Min., danach steht ${w} im Plan`); return; }
        if (b) { const x = lauf.find(y => y.id === b.dataset.lauf); pp.remove(); oeffne(stundeNeu(k, slot, { thema: x.thema, einheit: x.einheit, doppel: zwei })); }
        else if (lr) { pp.remove(); if (slot) oeffne(stundeNeu(k, slot, { doppel: zwei })); else { const p = L().neu(); if (k) { p.kl = k.id; p.klasse = k.stufe || ""; } P.push(p); L().speichern(); oeffne(p); } }
        else if (kp) { pp.remove(); oeffne(kopieIn(k, slot, L().fuer(kp.dataset.kopie))); }
      };
    });
  }
  /* Menü einer geplanten Stunde (⋯ oder Rechtsklick) */
  function stundenMenue(knopf, p, nachher) {
    const { IC, pop } = L(); if (!p) return;
    pop(knopf, `<button class="pl-pop-eintrag leise" data-v="alle">${IC.runter}<span><b>Fällt aus</b><small>diese und alle folgenden Stunden des Fachs rücken eine Stunde weiter</small></span></button>
      <button class="pl-pop-eintrag leise" data-v="eine">${IC.kal}<span><b>Auf die nächste freie Stunde</b><small>nur diese Stunde verschieben</small></span></button>
      <button class="pl-pop-eintrag leise" data-v="kopie">${IC.kopie}<span><b>Als Vorlage kopieren</b><small>ohne Termin und Reflexion</small></span></button>
      <button class="pl-pop-eintrag leise" data-v="weg">${IC.muell}<span><b>Löschen</b><small>bleibt 30 Tage im Papierkorb</small></span></button>`, pp => {
      pp.classList.add("pw-st-pop");
      pp.onclick = e => {
        const b = e.target.closest("[data-v]"); if (!b) return; pp.remove();
        if (b.dataset.v === "weg") return L().loeschen(p, nachher, nachher);
        if (b.dataset.v === "kopie") { const q = kopieIn(null, null, p); location.hash = "#/gestalten/planung/" + q.id; return; }
        const r = verschieben(p, b.dataset.v);
        if (!r.ok) return hinweis(r.grund);
        nachher(); hinweis(r.n === 1 ? "1 Stunde verschoben" : `${r.n} Stunden verschoben`, () => { r.zurueck(); nachher(); });
      };
    });
  }

  /* ---------- Google Kalender ----------
     Kalenderdatei (.ics) für Google, Apple oder Outlook: geplante Stunden, auf Wunsch auch die übrigen Stunden laut Stundenplan
     und die Themen des Jahresplans (ganztägig). Feste UID je Stunde. Einzelne Stunde: Google Kalender mit vorausgefülltem Termin. */
  const ics = s => String(s ?? "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const enc = new TextEncoder();
  const falten = z => { const out = []; let zeile = "", n = 0; for (const c of z) { const b = enc.encode(c).length; if (n + b > 74) { out.push(zeile); zeile = " "; n = 1; } zeile += c; n += b; } out.push(zeile); return out.join("\r\n"); };
  const kompakt = (d, hm) => d.replace(/-/g, "") + "T" + (hm || "08:00").replace(":", "") + "00";
  const plus = (hm, m) => { const t = (minuten(hm) ?? 480) + m; return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };
  function stundeText(p, k) {
    const t = L().themaVon(p), f = fachVon(p) || "";
    const titel = [fachName(f), k?.name].filter(Boolean).join(" " ) + ": " + (p.titel || t?.titel || "Stunde");
    const besch = [t ? "Thema: " + t.titel : "", p.grobziel ? "Ziel: " + p.grobziel : "", p.kinderziel ? "Für die Kinder: " + p.kinderziel : "",
      (p.phasen || []).filter(x => +x.min).map(x => `${x.min}' ${x.phase || "Phase"}${x.kinder ? " – " + x.kinder : ""}`).join("\n"),
      (location.origin + location.pathname).replace(/\?.*$/, "") + "#/gestalten/planung/" + p.id].filter(Boolean).join("\n\n");
    return { titel, besch };
  }
  function googleLink(p) {
    const k = fuer(p.kl), { titel, besch } = stundeText(p, k), b = p.beginn || "08:00";
    const q = new URLSearchParams({ action: "TEMPLATE", text: titel, details: besch, dates: kompakt(p.datum, b) + "/" + kompakt(p.datum, plus(b, +p.dauer || 45)), ctz: "Europe/Berlin" });
    if (k?.name) q.set("location", k.name);
    return "https://calendar.google.com/calendar/render?" + q;
  }
  async function kalenderDatei(k, von, bis, o) {
    await kalender();
    const z = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Grundschulportal//Stundenplanung//DE", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:" + ics("Unterricht " + (k?.name || ""))];
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const ev = (uid, start, ende, titel, besch, ganz) => { z.push("BEGIN:VEVENT", "UID:" + uid + "@grundschulportal", "DTSTAMP:" + stamp,
      ganz ? "DTSTART;VALUE=DATE:" + start : "DTSTART:" + start, ganz ? "DTEND;VALUE=DATE:" + ende : "DTEND:" + ende, "SUMMARY:" + ics(titel), ...(besch ? ["DESCRIPTION:" + ics(besch)] : []), ...(k?.name && !ganz ? ["LOCATION:" + ics(k.name)] : []), "END:VEVENT"); };
    let n = 0;
    const alle = stundenVon(k).filter(p => p.datum && p.datum >= von && p.datum <= bis);
    if (o.stunden) for (const p of alle) { const { titel, besch } = stundeText(p, k), b = p.beginn || "08:00"; ev(p.id, kompakt(p.datum, b), kompakt(p.datum, plus(b, +p.dauer || 45)), titel, besch); n++; }
    if (o.plan) for (let s = von; s <= bis; s = plusTage(s, 1)) { if (frei(s)) continue; for (const x of tagesStunden(k, s)) { if (!x.fach || !x.von || alle.some(p => p.datum === s && nrVon(p, k) === x.nr)) continue; ev(`${k.id}-${s}-${x.nr}`, kompakt(s, x.von), kompakt(s, x.bis || plus(x.von, 45)), `${fachName(x.fach)} ${k.name}`, ""); n++; } }
    if (o.themen) for (const b of (await window.Jahresplan?.themenFuer?.(k, von, bis)) || []) { ev("jp-" + b.id, b.von.replace(/-/g, ""), plusTage(b.bis, 1).replace(/-/g, ""), `${fachName(b.fach)}: ${b.titel}`, `${k.name} · Jahresplan`, true); n++; }
    z.push("END:VCALENDAR");
    return { text: z.map(falten).join("\r\n") + "\r\n", n };
  }
  function kalenderMenue(knopf, k, mo) {
    const { IC, pop, esc } = L();
    const sjEnde = (() => { const d = datum(heute()), j = d.getMonth() >= 7 ? d.getFullYear() + 1 : d.getFullYear(); return `${j}-07-31`; })();
    const bereiche = { woche: [mo, plusTage(mo, 4), `KW ${kw(mo)}`], vier: [mo, plusTage(mo, 27), "4 Wochen"], jahr: [heute() < mo ? heute() : mo, sjEnde, "Bis Schuljahresende"] };
    pop(knopf, `<div class="pl-pop-titel">In den Kalender</div>
      <div class="pl-seg pl-pop-seg pw-kal-b">${Object.entries(bereiche).map(([id, b], i) => `<button data-b="${id}" class="${i ? "" : "an"}">${esc(b[2])}</button>`).join("")}</div>
      <label class="sv-sch"><input type="checkbox" data-o="stunden" checked><span></span>Geplante Stunden</label>
      <label class="sv-sch"><input type="checkbox" data-o="plan"><span></span>Übrige Stunden laut Stundenplan</label>
      <label class="sv-sch"><input type="checkbox" data-o="themen"><span></span>Themen aus dem Jahresplan (ganztägig)</label>
      <button class="pl-knopf haupt pw-kal-los" data-los>${IC.kal}Kalenderdatei laden</button>
      <a class="pw-kal-g" href="https://calendar.google.com/calendar/u/0/r/settings/export" target="_blank" rel="noopener">In Google Kalender: Einstellungen › Importieren</a>`, pp => {
      pp.classList.add("pw-kal-pop");
      let b = "woche";
      pp.onclick = async e => {
        const x = e.target.closest("[data-b]"); if (x) { b = x.dataset.b; pp.querySelectorAll("[data-b]").forEach(y => y.classList.toggle("an", y === x)); return; }
        if (!e.target.closest("[data-los]")) return;
        const o = Object.fromEntries([...pp.querySelectorAll("[data-o]")].map(c => [c.dataset.o, c.checked]));
        const [von, bis] = bereiche[b], r = await kalenderDatei(k, von, bis, o);
        if (!r.n) return hinweis("Im Zeitraum gibt es nichts einzutragen");
        L().herunterladen(new Blob([r.text], { type: "text/calendar;charset=utf-8" }), `Unterricht ${L().dateiname(k.name)} ${von}.ics`);
        pp.remove(); hinweis(r.n === 1 ? "1 Termin in der Kalenderdatei" : `${r.n} Termine in der Kalenderdatei`);
      };
    });
  }
  /* Teilen-Symbol der Woche: Link oder Kalender */
  function teilenMenue(knopf, k, mo) {
    const { IC, pop } = L();
    pop(knopf, `<button class="pl-pop-eintrag pl-exp-e" data-t="link">${IC.teilen}<span>Stundenplanung teilen<small class="pl-exp-u">als Link, mit oder ohne Planungen</small></span></button>
      <button class="pl-pop-eintrag pl-exp-e" data-t="kal">${IC.kal}<span>In den Kalender<small class="pl-exp-u">Google, Apple, Outlook – als Kalenderdatei</small></span></button>`, pp => {
      pp.classList.add("pl-exp-pop");
      pp.onclick = e => { const b = e.target.closest("[data-t]"); if (!b) return; pp.remove(); if (b.dataset.t === "link") L().teilen(null); else kalenderMenue(knopf, k, mo); };
    });
  }

  /* Bezeichnung für Kopfzeilen/Entwürfe: „Klasse 3“ bzw. bei Gruppennamen „Igelgruppe (Kl. 1–3)“ */
  const text = p => { const k = p?.kl && fuer(p.kl), st = p?.klasse || k?.stufe || "";
    const hj = halbjahr({ hj: k?.hj }, p?.datum || undefined), zu = hj ? `, ${hj}. Hj` : "";
    if (k && k.name && !/^\s*(klasse\s*)?[1-4]/i.test(k.name)) return k.name + (st ? ` (Kl. ${st}${zu})` : "");
    return st ? "Klasse " + st + zu : ""; };
  window.PlanKlassen = { stufenVon, stufeFormat, stufeAus, jahrgaenge, gemischt, halbjahr, stufeText, anzeige, text, googleLink, kalenderMenue, liste, aktiv, fuer, setze, anlegen, menue, chip, editor, einrichten, importieren, kalender, land, frei, tagesStunden, fachStunden, proWoche,
    naechsteFrei, naechstePassend, klassenFuer, platzWahl, platzText, imWeg, stundenVon, nrVon, gehoert, fachName, istPortal, stundeNeu, kopieIn, verschieben, hinweis, neueStunde, stundenMenue, zeitenVon, versionAm,
    iso, datum, plusTage, montag, kw, kurz, heute, WT, WT_LANG };
  window.PlanWoche = { zeige, setzeWoche: mo => { wocheMo = mo; try { sessionStorage.setItem(LS_WOCHE, mo); } catch { } } };
})();
