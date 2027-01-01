/* Portal-Suche (Taste f): Themen, Eigenes (Arbeitsblätter, Planungen, Zettel, Notizen), fertige Arbeitsblätter, Beispielstunden, Bausteine, Klassenleben,
   Referendariat, Arten, Lehrplan, Zeitschriften und Werkzeuge. „Alles“ zeigt je Bereich die besten Treffer, ein Chip (oder die Bereichszeile) alle eines Bereichs.
   Zustand und Helfer kommen aus app.js (Suche.binden). Bausteine: daten/bausteine-suche.json (tools/bausteine_index.py).
   Eigenes wird nur hier im Browser durchsucht; Beobachtungen zu Kindern (js/beobachtung/) tauchen hier absichtlich nie auf. */
window.Suche = (() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let Z, FAECHER, RAHMEN, themaKey, passtLand, planAn, fachAn, lpName, zsHeftName, zsKlasse, klassenleben;
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith("<") ? d : `<path d="${d}"/>`}</svg>`;
  const IC = {
    note: '<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
    krimi: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8.7 9a2 2 0 1 1 2.7 1.9q-.8.3-.8 1.1M10.6 13.6v.1"/>',
    sudoku: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/>',
    blatt: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6", kal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    einheit: "M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5", notiz: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4", rechts: "M9 6l6 6-6 6",
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/>', tafel: '<rect x="3" y="3.5" width="18" height="12" rx="1.5"/><path d="M7.5 21l2.5-5.5M16.5 21L14 15.5"/>',
    kinder: "M4 20v-1a5 5 0 0 1 10 0v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M17 20v-1a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6",
    sitz: '<rect x="4.5" y="9" width="15" height="6" rx="1.6"/><circle cx="8.6" cy="5.4" r="1.45"/><circle cx="15.4" cy="5.4" r="1.45"/><circle cx="8.6" cy="18.6" r="1.45"/><circle cx="15.4" cy="18.6" r="1.45"/>',
    verlauf: "M3 17l5-5 4 3 8-9M15 6h5v5",
    regler: '<path d="M4 7h10M4 17h6M18 7h2M14 17h6"/><circle cx="16" cy="7" r="2"/><circle cx="12" cy="17" r="2"/>', disk: "M5 3h11l3 3v15H5zM8 3v5h7V3M8 21v-7h8v7", wolke: "M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5M12 11v8M9 16l3 3 3-3", mond: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z", buch: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5", bild: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', lesez: "M6 3h12v18l-6-4-6 4z",
    korb: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3", teilen: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>', hilfe: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  };
  /* Bereiche in fester Reihenfolge; n = Treffer in „Alles“ */
  const BEREICHE = [["themen", "Themen", 6], ["auf", "Öffnen", 3], ["fertig", "Fertige Arbeitsblätter", 4], ["blaetter", "Meine Arbeitsblätter", 4], ["planung", "Meine Planungen", 4], ["zettel", "Zettel und Notizen", 4],
    ["stunden", "Beispielstunden", 3], ["bausteine", "Bausteine", 5], ["klassenleben", "Klassenleben", 4], ["druck", "Zum Ausdrucken", 4], ["referendariat", "Referendariat", 4], ["arten", "Arten", 4], ["lehrplan", "Lehrplan", 4], ["zeitschriften", "Zeitschriften", 4]];
  const KURZ = { fertig: "Fertige Blätter", blaetter: "Meine Blätter", planung: "Planungen", zettel: "Zettel" };
  /* Werkzeuge und Seiten: [Name, Adresse bzw. „@Knopf“, Zeichen, Stichwörter] */
  const SEITEN = [["Beispielstunden", "#/gestalten/planung/beispiele", "tafel", "beispielstunde fertige stunde unterrichtsentwurf stundenentwurf musterstunde vorlage"], ["Timer", "#/klasse/timer", "timer", "uhr stoppuhr zeit tafel"], ["Lautstärke-Ampel", "#/klasse/laut", "tafel", "laut leise mikrofon"], ["Arbeitsform", "#/klasse/arbeit", "tafel", "einzelarbeit partnerarbeit auftrag"],
    ["Tagesplan", "#/klasse/ablauf", "tafel", "tagesablauf stunden"], ["Namen ziehen", "#/klasse/ziehen", "kinder", "zufall kind auswählen"], ["Gruppen bilden", "#/klasse/gruppen", "kinder", "paare partner einteilen teams"],
    ["Sitzplan", "#/klasse/sitzplan", "sitz", "sitzordnung tische plätze"], ["Klassenliste", "#/klasse/liste", "kinder", "namen schüler regeln niveau"], ["Beobachtungen", "#/gestalten/beobachtungen", "verlauf", "lernstand elterngespräch zeugnis lernentwicklung kind"],
    ["Stundenplanung", "#/gestalten/planung", "kal", "stunde planen woche stundenplan entwurf"], ["Jahresplan", "#/gestalten/jahr", "kal", "stoffverteilung ferien"], ["Fertige Arbeitsblätter", "#/blaetter", "blatt", "blätter vorlagen kopiervorlage übersicht material drucken"], ["Meine Arbeitsblätter", "#/arbeitsblatt/alle", "blatt", "blätter übersicht"], ["Neues Arbeitsblatt", "#/arbeitsblatt/neu/leer", "blatt", "erstellen editor"],
    ["Merkliste", "#/merkliste", "lesez", "gemerkt"], ["Zettel", "#/zettel", "notiz", "notizen post-it"], ["Galerie", "#/galerie", "bild", "bilder fotos"], ["Sammlung", "#/sammlung", "bild", "entdeckte vögel pflanzen blumen startseite"], ["Referendariat", "#/referendariat", "buch", "seminar unterlagen prüfung formulare"],
    ["Einstellungen", "@#kFaecher", "regler", "bundesland länder lehrpläne fächer ausblenden ändern startseite tageszeit jahreszeit feste schnee landschaft"], ["Lehrplan", "@#kLehrplan", "buch", "lehrpläne kompetenzen bildungsstandards perspektivrahmen mathe deutsch sachunterricht"],
    ["Wortschatz", "@#kFach", "buch", "fachwörter wörter wortkarten"], ["Zeitschriften", "#/zeitschriften", "buch", "hefte grundschulmagazin artikel"], ["Sichern & Laden", "@#kSichern", "disk", "backup datensicherung speichern sync synchronisieren übertragen"],
    ["Offline", "@#kOffline", "wolke", "herunterladen ohne internet"], ["Papierkorb", "@#kKorb", "korb", "gelöschtes zurückholen wiederherstellen"], ["Teilen", "@#kTeilen", "teilen", "link qr code weitergeben"],
    ["Farbe", "@#kFarbe", "regler", "farben akzentfarbe darstellung"], ["Hintergrund", "@#kHintergrund", "bild", "verlauf foto startseite darstellung"], ["Hilfe", "@#kInfo", "hilfe", "info rundgang anleitung tastenkürzel tastatur quellen lizenz"], ["Sudoku", "@#kSudoku", "sudoku", "rätsel knobeln logik spiel zahlenrätsel denksport"], ["Krimi-Rätsel", "@#kKrimi", "krimi", "rätsel knobeln logik spiel detektiv fall täter murdoku denksport"], ["Dunkler Modus", "@#kMDunkel", "mond", "heller nachtmodus darstellung"]];

  /* Füllwörter sind keine Pflicht („Einmaleins Arbeitsblatt“, „die Uhr“), „Klasse 2“ sortiert nur */
  const FUELL = new Set("ab arbeitsblatt arbeitsblaetter klasse kl und oder der die das den dem des ein eine zum zur zu fuer im in am an mit von auf".split(" "));
  /* andere Wörter für dasselbe (alles in der Schreibweise von glatt): [Eingaben, Suchwörter, Vorrang] */
  const SYNONYME = [["1x1|1 x 1|1 1|einmal eins", "einmaleins"], ["malnehmen|malaufgaben", "einmaleins|multiplikation"], ["geteilt|geteiltaufgaben", "division"],
    ["grossschreibung|grosschreibung", "gross kleinschreibung"], ["st martin|martinstag|martinsfest", "sankt martin"],
    ["fahrradpruefung|radfahrpruefung|fahrradfuehrerschein", "radfahrausbildung"], ["sexualkunde|sexualerziehung|aufklaerung", "pubertaet|koerper gehoert"],
    ["unterrichtsbesuch", "hospitation|lehrprobe"], ["vertretungsstunde|vertretungsstunden", "vertretung"], ["stationenlernen|stationenarbeit", "stationen"],
    ["dunkelmodus|nachtmodus|darkmode", "dunkler modus"], ["namenwort|namenwoerter", "nomen"], ["tunwort|tunwoerter|tuwoerter", "verben"], ["wiewort|wiewoerter", "adjektive"],
    ["das dass|das und dass|das oder dass|dass das|dass", "kleine wortarten|haupt nebensatz", 10]];

  /* ---------- Vergleichen: Umlaute als ae/oe/ue (sonst fände „Uhr“ auch „geführt“), alles außer Buchstaben und Ziffern trennt ---------- */
  const UML = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
  const glatt = s => " " + String(s ?? "").toLowerCase().replace(/[äöüß]/g, c => UML[c]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
  const ohneHtml = s => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  /* Punkte je Wort: Titel (ganzes Wort > Wortanfang > mittendrin) vor Text; kurze Wörter zählen im Text nur am Wortanfang. null = passt nicht.
     rang: 2 = alle Wörter ganz im Titel (auch mit Endung), 1 = am Wortanfang, 0 = sonst */
  const ganz = (t, x) => ["", "n", "e", "s", "en"].some(e => t.includes(" " + x + e + " "));
  function punkte(w, ti, tx) {
    let s = 0, titel = true, rang = 2;
    for (const x of w) {
      if (ti.includes(" " + x)) { s += ti.includes(" " + x + " ") ? 13 : 10; if (rang > 1 && !ganz(ti, x)) rang = 1; }
      else if (ti.includes(x)) { s += 6; rang = 0; }
      else { titel = false; rang = 0; if (tx.includes(" " + x)) s += tx.includes(" " + x + " ") ? 2.2 : 2; else if (x.length > 3 && tx.includes(x)) s += .7; else return null; }
    }
    s /= w.length; if (titel && ti.startsWith(" " + w.join(" "))) s += 4;
    return { s, titel, rang };
  }
  /* Eingabe zerlegen: Klasse, Pflichtwörter, Füllwörter und Varianten aus den Synonymen */
  function frage(q) {
    let t = glatt(q).trim(), klasse = 0;
    const ohne = t.replace(/(^| )(?:(?:klasse|kl|jahrgang) ([1-4])|([1-4]) klasse)(?= |$)/, (m, a, b, c) => { klasse = +(b || c); return a; }).trim();
    if (ohne) t = ohne; else klasse = 0;
    const teile = s => { const alle = [...new Set(s.split(" ").filter(Boolean))].slice(0, 8), w = alle.filter(x => !FUELL.has(x)); return w.length ? { w, o: alle.filter(x => FUELL.has(x)) } : { w: alle, o: [] }; };
    const v = [{ ...teile(t), plus: 0 }];
    for (const [von, nach, plus = 0] of SYNONYME) {
      const m = von.split("|").sort((a, b) => b.length - a.length).find(x => ` ${t} `.includes(` ${x} `));
      if (m) for (const n of nach.split("|")) v.push({ ...teile(` ${t} `.replace(` ${m} `, ` ${n} `).trim()), plus });
    }
    return { klasse, w: v[0].w, v };
  }
  const inKlasse = (kl, k) => { const z = String(kl ?? "").match(/[1-4]/g); if (!z) return false; return /[-–]|bis/.test(kl) ? k >= +z[0] && k <= +z[z.length - 1] : z.includes(String(k)); };
  /* Fundstelle markieren – im Originaltext, mit und ohne Umlaut-Schreibweise */
  const reVon = x => x.replace(/ae|oe|ue|ss|[^]/g, m => ({ ae: "(?:ae|ä)", oe: "(?:oe|ö)", ue: "(?:ue|ü)", ss: "(?:ss|ß)" }[m] || m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  const markiere = (t, w) => { if (!w.length) return esc(t); let o = "", p = 0; for (const m of t.matchAll(new RegExp(`(?<![\\p{L}\\p{N}])${"(?:" + w.map(reVon).join("|") + ")"}|${w.filter(x => x.length > 3).map(reVon).join("|") || "(?!)"}`, "giu"))) { o += esc(t.slice(p, m.index)) + "<mark>" + esc(m[0]) + "</mark>"; p = m.index + m[0].length; } return o + esc(t.slice(p)); };
  function auszug(roh, w, vor = 45, nach = 95) {
    const m = new RegExp("(?<![\\p{L}\\p{N}])" + reVon(w[0]), "iu").exec(roh) || new RegExp(reVon(w[0]), "iu").exec(roh); if (!m) return "";
    let a = Math.max(0, m.index - vor), b = Math.min(roh.length, m.index + nach);
    if (a) a = roh.indexOf(" ", a) + 1 || a; if (b < roh.length) b = Math.max(m.index + m[0].length, roh.lastIndexOf(" ", b));
    return (a ? "… " : "") + markiere(roh.slice(a, b).replace(/ - /g, " · ").replace(/[\s·:–-]+$/, ""), w) + (b < roh.length ? " …" : "");
  }

  /* ---------- Quellen (einmal vorbereitet, Eigenes bei jedem Öffnen frisch) ---------- */
  let Q = {}, bs = null, volltextLaeuft = false, stundenRoh = null, blaetterRoh = null, refRoh = null, wegeRoh = null;
  const lies = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const feld = (o, titel, text) => Object.defineProperties(o, { titel0: { value: titel }, ti: { value: glatt(titel) }, tx: { value: glatt(text) } });
  const fachFarbe = f => FAECHER[f] ? `var(--${f})` : "var(--akzent)";
  const datumKurz = d => d ? new Date(String(d).length === 10 ? d + "T12:00" : d).toLocaleDateString("de-DE", { day: "numeric", month: "short", year: "numeric" }) : "";
  /* alle Texte eines Blatts (Aufgaben, Wörter, Überschriften), ohne Kennungen und Bilddaten */
  function blattText(d) {
    const out = [], namen = new Map((bs?.l || []).filter(e => e.k.startsWith("t:")).map(e => [e.k.slice(2), e.n]));
    let n = 0;
    const lauf = (v, k) => { if (n > 6000) return; if (typeof v === "string") { if (k !== "id" && k !== "ref" && k !== "src" && k !== "typ" && v.length > 2 && v.length < 4000 && !/^(data:|#|https?:|bilder\/)/.test(v)) { const t = ohneHtml(v); out.push(t); n += t.length; } } else if (v && typeof v === "object") for (const x of Object.keys(v)) lauf(v[x], Array.isArray(v) ? k : x); };
    for (const b of d.bs || []) { const nm = namen.get(b.typ) || window.AB?.B?.[b.typ]?.name; if (nm) out.unshift(nm); lauf(b, ""); }
    return out.join(" · ");
  }
  function eigenes() {
    Q.blaetter = (window.ABSpeicher?.liste?.() || []).filter(d => d.bs?.length).sort((a, b) => (b.geoeffnet || b.geaendert || 0) - (a.geoeffnet || a.geaendert || 0)).map(d => {
      const t = blattText(d), titel = [d.name, d.s?.titel && d.s.titel !== d.name ? d.s.titel : "", d.s?.ordner].filter(Boolean).join(" · ");
      return feld({ href: "#/arbeitsblatt/" + d.id, b: d.name || "Arbeitsblatt", roh: t, k: [d.s?.ordner, d.bs.length + (d.bs.length === 1 ? " Baustein" : " Bausteine"), datumKurz(d.geaendert)].filter(Boolean).join(" · "), ic: IC.blatt, f: "var(--akzent)" }, titel, t);
    });
    const thema = k => k && Z.index.find(t => themaKey(t) === k);
    const P = window.PL?.P || lies("gsp.planungen", []), E = window.PL?.E || lies("gsp.einheiten", []);
    const kl = p => p.klasse ? "Kl. " + p.klasse : "", fn = f => FAECHER[f]?.name || "";
    Q.planung = [
      ...[...P].sort((a, b) => String(b.datum || "").localeCompare(String(a.datum || ""))).map(p => { const t = thema(p.thema), f = t?.fach || p.fach;
        const tx = ohneHtml([p.grobziel, p.kinderziel, ...(p.ziele || []), p.notizen, p.material, ...(p.phasen || []).flatMap(x => [x.phase, x.lehrer, x.kinder, ...(x.methoden || []), ...(x.medien || []).map(m => m.name || m)]), p.sachanalyse].filter(Boolean).join(" · "));
        return feld({ kl: p.klasse, href: "#/gestalten/planung/" + p.id, b: p.titel || t?.titel || "Ohne Titel", roh: tx, k: ["Stunde", datumKurz(p.datum), kl(p), p.titel && t ? t.titel : fn(f)].filter(Boolean).join(" · "), ic: IC.kal, f: fachFarbe(f) }, (p.titel || "") + " " + (t?.titel || ""), tx + " " + fn(f)); }),
      ...E.map(e => { const t = thema(e.thema), f = t?.fach || e.fach; return feld({ href: "#/gestalten/planung/" + e.id, b: e.titel || t?.titel || "Einheit", roh: "", k: ["Einheit", kl(e), (e.stunden || []).length + ((e.stunden || []).length === 1 ? " Stunde" : " Stunden")].filter(Boolean).join(" · "), ic: IC.einheit, f: fachFarbe(f) }, (e.titel || "") + " " + (t?.titel || ""), "einheit " + fn(f)); })];
    const zt = (window.Zettel?.suchListe?.() || []).map(z => { const t = ohneHtml(z.text), z1 = t.slice(0, 70); return feld({ zettel: z.id, b: z1 + (t.length > 70 ? " …" : ""), roh: t.length > 70 ? t : "", k: z.wo || "Zettel", ic: "", f: z.farbe }, z1, t + " " + z.wo); });
    const nt = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k?.startsWith("gsp.notiz.")) continue; const v = ohneHtml(lies(k, "")), t = thema(k.slice(10)); if (v && t) nt.push(feld({ href: "#/thema/" + themaKey(t), b: v.slice(0, 70) + (v.length > 70 ? " …" : ""), roh: v.length > 70 ? v : "", k: "Notiz zu " + t.titel, ic: IC.notiz, f: fachFarbe(t.fach) }, v.slice(0, 70), v + " " + t.titel)); }
    Q.zettel = [...zt, ...nt];
  }
  /* Bausteine: aus dem geladenen Editor (mit eigenen Namen), sonst aus dem Verzeichnis – eigene Namen und Ausgeblendetes von Hand anwenden */
  const BFACH = { mathe: ["Mathe", "mathe"], deutsch: ["Deutsch", "deutsch"], sache: ["Sachunterricht", "sachunterricht"], "f:schulgarten": ["Schulgarten", "schulgarten"], "f:werken": ["Werken", "werken"], "f:musik": ["Musik", "musik"], "f:kunst": ["Kunst", "kunst"], "f:englisch": ["Englisch", "englisch"], text: ["Gestalten"], quiz: ["Rätsel"], bewertung: ["Bewerten"], material: ["Klasse"], eigene: ["Eigene"] };
  function bausteine() {
    let l = null; try { l = window.ABEditor?.bausteinListe?.(); } catch { }
    if (!l) {
      if (!bs) return;
      const nam = lies("gsp.abNamen", {}) || {}, z = lies("gsp.abBausteine", {}) || {}, aus = new Set([...(z.aus || []), ...(z.weg || [])]);
      l = [...bs.l.filter(e => !(e.k.startsWith("t:") && aus.has(e.k.slice(2)))).map(e => ({ ...e, ic: bs.ic[e.ic], n: nam[e.k] || e.n, s: nam[e.k] ? e.n + " " + (e.s || "") : e.s })),
        ...(window.ABSpeicher?.eigene?.("baustein") || []).map(e => ({ k: "eigen:" + e.id, n: e.name, f: "eigene", b: "Meine Bausteine", ic: "" })),
        ...(window.ABSpeicher?.eigene?.("format") || []).filter(e => !e.aus).map(e => ({ k: "r:" + ["eigen", "", JSON.stringify({ fmtId: e.id }), ""].join("|"), n: e.name || "Ohne Namen", f: e.fach || "text", b: e.bereich || "Eigene Formate", kl: e.kl || "", s: "eigenes format", ic: "" }))];
    }
    l = [...l, ...(window.ABSpeicher?.eigene?.("blatt") || []).map(e => ({ k: "", href: "#/arbeitsblatt/neu", n: e.name || "Vorlage", f: "eigene", b: "Eigene Vorlage", s: "vorlage", ic: IC.blatt }))];
    Q.bausteine = l.filter(e => !BFACH[e.f]?.[1] || fachAn(BFACH[e.f][1])).map(e => { const [fn, fach] = BFACH[e.f] || [""]; return feld({ href: e.href || "#/arbeitsblatt?baustein=" + encodeURIComponent(e.k), b: e.n, v: (e.v || []).map(x => [x, glatt(x)]), kl: e.kl, k: [fn, e.b !== fn && e.b, e.kl && "Kl. " + e.kl].filter(Boolean).join(" · "), ic: e.ic || "M5 5h14v14H5z", f: fachFarbe(fach) }, e.n, [e.s, e.b, fn, ...(e.v || [])].join(" ")); });
  }
  const themen = () => Q.themen ||= Z.index.map(t => feld({ t, kurz: glatt(t.kurz) }, t.titel, t.text));
  const lehrplan = () => Q.lehrplan ||= Object.values(Z.knoten).map(r => feld({ r }, r.k.titel, r.text));
  /* Lieder zum Anhören und Rhythmusbaukasten, nur wenn das Fach Musik an ist */
  let liederRoh = null;
  const lieder = () => !window.Faecher.an("musik") || !FAECHER.musik ? [] : Q.lieder ||= [["Rhythmusbaukasten", "rhythmus", "rhythmus noten klatschen takt instrumente silben"], ["Lieder anhören und mitsingen", "lieder", "lied singen noten liederbuch kanon"], ...(liederRoh || []).map(l => [l.t, "lieder/" + l.id, "lied noten singen " + l.g + " " + l.q])]
    .map(([b, h, s]) => feld({ href: "#/musik/" + h, b, ic: IC.note, f: "var(--musik)", k: h.startsWith("lieder/") ? "Lied" : "Musik" }, b, s));
  const auf = () => Q.auf ||= [...SEITEN, ...(window.Hefte?.frei() ? [["Nachschlagen", "#/nachschlagen", "buch", "duden wörterbuch grammatik wortfelder verbformen rechtschreibung mehrzahl artikel silbentrennung"]] : [])].map(([b, href, ic, s]) => feld({ href: href[0] === "@" ? "#" : href, knopf: href[0] === "@" ? href.slice(1) : "", b, ic: IC[ic], f: "var(--akzent)", k: /^#\/klasse/.test(href) ? "Tafeltool" : /^#\/gestalten/.test(href) ? "Unterricht gestalten" : "" }, b, s));
  /* Bücher der Literaturliste, die sich hier aufschlagen lassen (geschützte nur mit Code) */
  const buecher = () => Q.buecher ||= !Z.lit ? null : Z.lit.filter(b => b.pdf && b.reihe !== "ref" && (window.Hefte?.frei() || !b.pdf.startsWith("buecher/"))).map(b => feld({ href: "#", buch: b.id + "|1", b: b.titel, k: ["Buch", b.autoren].filter(Boolean).join(" · "), ic: IC.buch, f: "var(--akzent)" }, b.titel, [b.autoren, b.verlag, "buch literatur"].filter(Boolean).join(" ")));
  const druck = () => (window.Druckmaterial?.liste() || []).map(m => ({ m, ti: glatt(m.titel), tx: glatt(Druckmaterial.suchtext(m) + " ausdrucken druckmaterial kopiervorlage"), kl: m.klassen, titel0: m.titel }));   // nur mit Code
  const klassenl = () => Q.kl ||= !Z.kl?.eintraege ? null : Z.kl.eintraege.map(e => {
    const kat = [[e.kategorie, ""], ...(e.auch || [])].flatMap(([id, u]) => [Z.kl.kategorien.find(k => k.id === id)?.name, u]);
    const roh = ohneHtml([...(e.kinder || []), ...(e.abschnitte || []).map(a => a.html)].join(" · "));
    return feld({ e, roh, kl: e.klassen, kat: glatt(kat.join(" ")) }, e.titel, [e.kurz, e.unter, ...kat, ...(e.teile || []).map(t => t.titel), roh].join(" "));
  });
  const stunden = () => Q.stunden ||= !stundenRoh ? null : stundenRoh.filter(s => fachAn(s.thema.split("/")[0])).map(s => {
    const t = Z.index.find(t => themaKey(t) === s.thema);
    return feld({ s, t, kl: s.klasse, roh: s.kurz }, s.titel, s.kurz + " " + (t?.titel || ""));
  });
  /* fertige Blätter der Themen und Beispielstunden (js/thema-blaetter.js) */
  const fertige = () => Q.fertig ||= !blaetterRoh ? null : Z.index.filter(passtLand).flatMap(t => (blaetterRoh[themaKey(t)] || []).map(e => {
    const x = ThemaBlaetter.eintrag(e);
    return feld({ href: `#/blaetter/${x.von}/${x.id}`, kl: x.klasse, b: x.name, roh: x.kurz, k: `${t.titel} · Kl. ${x.klasse}`, ic: IC.blatt, f: fachFarbe(t.fach) }, x.name, x.kurz + " " + t.titel + " blatt blätter");
  }));
  /* Stationen des Referendariats (Schritte, „Gut zu wissen“, Teile des Entwurfs) und die Unterlagen */
  const refWege = () => {
    const f = (h, b, k, text) => feld({ href: "#/referendariat/" + h, b, k: "Referendariat · " + k, ic: IC.buch, f: "var(--zs-gsz)" }, b, text + " " + k + " referendariat");
    return !wegeRoh ? [] : [...wegeRoh.stationen.flatMap(s => [f(s.id, s.name, "Station", s.satz), ...s.schritte.map(x => f(`${s.id}/${x.id}`, x.titel, s.name, x.text + " " + (x.liste || []).join(" "))),
      ...s.wissen.map((x, i) => f(`${s.id}/w${i}`, x.titel, s.name, x.text))]), f("entwurf", "Entwurf", "Station", "unterrichtsentwurf lehrprobe prüfung gliederung"),
      ...wegeRoh.entwurf.teile.map(x => f("entwurf/" + x.id, x.name, "Entwurf", x.text + " " + (x.liste || []).join(" "))),
      f("pruefung/note", "Gesamtnote ausrechnen", "Praktische Prüfung", "notenrechner vornote punkte bestanden"), f("muendlich/fragen", "Fragen üben", "Mündliche Prüfung", "prüfungsfragen handlungsfelder"),
      f("lehrprobe/bild", "Woran die Note hängt", "Lehrprobe", "leistungsbild bewertung kriterien noten")];
  };
  const referendariat = () => Q.ref ||= !refRoh ? null : refWege().concat(refRoh.eintraege.map(e => {
    const titel = e.gruppe ? e.gruppe + " · " + e.kurz : e.titel, kat = refRoh.kategorien.find(k => k.id === e.kat)?.name || "";
    return feld({ href: e.word || "#", buch: e.word ? "" : `ref-${e.id}|${e.start || 1}`, lade: !!e.word, b: titel, k: [kat, e.word ? "Word-Vorlage" : e.seiten + " S."].join(" · "), ic: IC.blatt, f: "var(--akzent)" }, titel, [e.titel, kat, "referendariat"].join(" "));
  }));
  const arten = () => Q.arten ||= !Z.arten?.length ? null : Z.arten.map(x => feld({ x }, [x.a.name, ...x.a.alias, ...x.a.stichwort || []].join(" "), [x.a.latein, x.text].filter(Boolean).join(" ")));
  const hefte = () => Q.hefte ||= !Z.hefte?.length ? null : Z.hefte.flatMap(h => h.artikel.map(a => feld({ a }, a.titel, a.text + " " + a.material + " " + h.titel)));
  /* Texte der Themen liegen getrennt vom Verzeichnis, damit die App schneller startet (ältere index.json enthält sie noch) */
  let texteLaufen = false;
  async function themenTexte() {
    if (texteLaufen || Z.index.every(t => t.text != null)) return; texteLaufen = true;
    try {
      const d = await fetch("daten/index-suche.json").then(r => r.json());
      for (const t of Z.index) t.text ??= d[themaKey(t)] || "";
      Q.themen = null; nachladen();
    } catch { } texteLaufen = false;
  }
  /* Volltext der Hefte (groß): in kleinen Portionen vorbereiten, damit beim Tippen nichts hakt */
  async function volltext() {
    if (Z.vsuche || volltextLaeuft) return; volltextLaeuft = true;
    try {
      const d = await fetch("daten/volltext/suche.json").then(r => r.json()), ks = Object.keys(d), v = {};
      for (let i = 0; i < ks.length; i += 25) { for (const k of ks.slice(i, i + 25)) v[k] = { roh: d[k], n: glatt(d[k]) }; await new Promise(ok => setTimeout(ok)); }
      Z.vsuche = v; nachladen();
    } catch { } volltextLaeuft = false;
  }

  /* ---------- Suchen ---------- */
  /* bester Treffer über alle Varianten; teil = Notlösung: es reicht ein Teil der Wörter */
  function passt(F, ti, tx) {
    let best = null;
    if (F.teil) { let n = 0, s = 0; for (const x of F.w) { const p = punkte([x], ti, tx); if (p) { n++; s += p.s; } } return n ? { s: n * 20 + s / n, titel: false, rang: 0, w: F.w } : null; }
    for (const v of F.v) {
      const p = punkte(v.w, ti, tx); if (!p) continue;
      for (const o of v.o) if (ti.includes(" " + o + " ")) p.s += .5;
      p.s += v.plus; if (!best || p.s > best.s) best = { ...p, w: v.w };
    }
    return best;
  }
  const top = (liste, F, plus) => { const o = []; for (const x of liste || []) { const p = passt(F, x.ti, x.tx); if (p) o.push({ x, ...p, s: p.s + (plus?.(x, p.w) || 0) + (F.klasse && inKlasse(x.t ? x.t.klassen : x.kl, F.klasse) ? 2 : 0) }); } return o.sort((a, b) => b.s - a.s); };
  const zaehle = (t, x, max) => { let n = 0; for (let i = t.indexOf(x); i >= 0 && n < max; i = t.indexOf(x, i + x.length - 1)) n++; return n; };
  function finde(F) {
    const E = {};
    E.themen = top(themen().filter(x => passtLand(x.t)), F, (x, w) => { const g = zaehle(x.tx, " " + w[0] + " ", 8); return g * .3 + Math.min(4, zaehle(x.tx, " " + w[0], g + 4) - g) * .1 + (x.kurz.includes(" " + w[0]) ? 1.5 : 0); });
    for (const t of E.themen) t.ganz = t.w.every(x => zaehle(t.x.tx, " " + x + " ", 3) === 3);   // das Wort kommt im Thema oft vor
    E.auf = top([...auf(), ...lieder(), ...(buecher() || [])], F).filter(x => x.s >= 2);
    for (const k of ["blaetter", "planung", "zettel", "bausteine"]) E[k] = top(Q[k], F);
    E.stunden = top(stunden(), F);
    E.fertig = top(fertige(), F);
    E.klassenleben = top(klassenl(), F);
    /* Name der Kategorie („Vertretungsstunden“) zählt wie ein Titel */
    for (const t of E.klassenleben) if (t.w.every(x => t.x.kat.includes(" " + x))) { t.s += 6; t.rang = 2; }
    E.klassenleben.sort((a, b) => b.s - a.s);
    E.druck = top(druck(), F);
    E.referendariat = top(referendariat(), F);
    E.arten = top(arten(), F, x => x.x.a.kern ? .5 : 0);
    E.lehrplan = top(lehrplan().filter(({ r }) => (Z.land === "alle" || r.land === Z.land || RAHMEN[r.land]) && planAn(r.land, r.key) && !(r.fach && FAECHER[r.fach] && !fachAn(r.fach))), F);
    const hs = []; for (const x of hefte() || []) {
      let p = passt(F, x.ti, x.tx), v = null;
      if (!p) { v = Z.vsuche?.[`${x.a.heft.id}|${x.a.seite}`]; p = v && passt(F, x.ti, x.tx + v.n); if (p) p.s *= .4; }
      if (p) hs.push({ x, ...p, s: p.s + (x.a.art === "Unterrichtsidee" ? .3 : 0), v });
    }
    E.zeitschriften = hs.sort((a, b) => b.s - a.s);
    return E;
  }
  const leer = E => !Object.values(E).some(l => l.length);

  /* ---------- Tippfehler (nur wenn sonst nichts gefunden wird): ähnlichstes Wort aus Titeln und Kurztexten ---------- */
  const woerter = (liste, m = new Map()) => { for (const t of liste) for (const o of String(t || "").split(/[^\p{L}]+/u)) if (o.length > 3) { const k = glatt(o).trim(), alt = m.get(k); if (alt) alt.n++; else m.set(k, { o, n: 1 }); } return m; };
  /* Abstand zweier Wörter (ein Buchstabe fehlt, zu viel, falsch oder vertauscht zählt 1), abgebrochen über max */
  function abstand(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let v2 = [], v = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const z = [i]; let min = i;
      for (let j = 1; j <= b.length; j++) {
        z[j] = Math.min(v[j] + 1, z[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? v2[j - 2] + 1 : 99);
        if (z[j] < min) min = z[j];
      }
      if (min > max) return max + 1; v2 = v; v = z;
    }
    return v[b.length];
  }
  const vokabeln = () => woerter([...Z.index.map(t => t.titel + " " + t.kurz), ...lehrplan().map(x => x.titel0),
      ...[Q.bausteine, klassenl(), stunden(), fertige(), referendariat(), arten(), auf(), lieder(), Q.blaetter, Q.planung].flatMap(l => (l || []).map(x => x.titel0 + " " + (x.s?.kurz || "")))]);
  function aehnlich(w, vok) {
    if (w.length < 5 || vok.has(w)) return null;   // bekannte Wörter nicht „verbessern“
    const max = w.length > 9 ? 2 : 1;
    let best = null;
    for (const [k, v] of vok) { if (k[0] !== w[0] || k === w) continue; const d = abstand(w, k, max); if (d <= max && (!best || d < best.d || d === best.d && v.n > best.n)) best = { k, o: v.o, d, n: v.n }; }
    return best;
  }
  /* Suchen mit Notlösungen: Tippfehler verbessern, dann Teiltreffer */
  function ergebnis(q) {
    let F = frage(q), E = finde(F), hinweis = "";
    if (leer(E)) {
      const vok = vokabeln(), neu = F.w.map(x => aehnlich(x, vok));
      if (neu.some(Boolean)) {
        const G = frage(F.w.map((x, i) => neu[i]?.k || x).join(" ") + (F.klasse ? " klasse " + F.klasse : "")), H = finde(G);
        if (!leer(H)) { F = G; E = H; hinweis = `Treffer für „${neu.filter(Boolean).map(n => n.o).join(" ")}“`; }
      }
      if (leer(E) && F.w.length > 1) { F = { ...F, teil: true }; E = finde(F); if (!leer(E)) hinweis = "Nicht alle Wörter gefunden"; }
    }
    return { F, E, hinweis };
  }

  /* ---------- Zeilen ---------- */
  const kachel = (ic, f) => `<span class="su-k" style="--f:${f}">${ic ? svg(ic) : ""}</span>`;
  const zeile = (attr, bild, b, klein) => `<a ${attr}>${bild}<span class="su-t"><b>${b}</b>${klein ? `<small>${klein}</small>` : ""}</span></a>`;
  const fund = (x, w, titel) => !titel && x.roh ? auszug(x.roh, w) : "";
  const einfach = ({ x, titel }, w) => zeile(x.zettel ? `href="#" data-zettel="${esc(x.zettel)}"` : `href="${esc(x.href)}"${x.knopf ? ` data-knopf="${esc(x.knopf)}"` : ""}${x.buch ? ` data-buch="${esc(x.buch)}"` : ""}${x.lade ? " download" : ""}`, x.zettel ? `<span class="su-k zettel" style="--f:${x.f}"></span>` : kachel(x.ic, x.f), markiere(x.b, w), [esc(x.k), fund(x, w, titel)].filter(Boolean).join(" · "));
  const ZEILE = {
    themen: ({ x: { t }, titel }, w) => zeile(`href="#/thema/${t.fach}/${t.id}"`, `<span class="su-k ${window.Themenbild?.von(t) ? "foto" : "bild"}"><img src="${esc(window.Themenbild?.von(t)?.q || Themenbild.ersatz(t))}" alt="" loading="lazy"></span>`, markiere(t.titel, w), !titel && auszug(t.text || "", w) || esc(t.kurz)),
    bausteine: ({ x, titel }, w) => { const v = titel ? null : x.v.find(([, g]) => w.some(y => g.includes(y))); return zeile(`href="${esc(x.href)}"`, kachel(x.ic, x.f), markiere(x.b, w), esc(x.k) + (v ? " · " + markiere(ohneHtml(v[0]), w) : "")); },
    stunden: ({ x: { s, t }, titel }, w) => zeile(`href="#/gestalten/planung/beispiele/${s.id}"`, kachel(IC.tafel, fachFarbe(s.thema.split("/")[0])), markiere(s.titel, w), `${esc(t?.titel || "")} · Kl. ${esc(s.klasse)} · ${s.dauer} Min. · ${!titel && auszug(s.kurz, w) || esc(s.kurz)}`),
    klassenleben: ({ x: { e, roh }, titel }, w) => { const k = Z.kl.kategorien.find(y => y.id === e.kategorie); return zeile(`href="${e.sammlung ? `#/thema/${e.sammlung}?abschnitt=exkursion` : `#/gestalten/klassenleben/${e.kategorie}/${e.id}`}"`, `<span class="su-k foto"><img src="bilder/themen/gestalten/${e.kategorie}-q.svg" alt="" loading="lazy"></span>`, markiere(e.titel, w), `${esc(k?.name || "")} · ${esc(e.unter)} · ${!titel && !w.some(x => glatt(e.kurz).includes(x)) && auszug(roh, w) || esc(e.kurz)}`); },
    druck: ({ x: { m } }, w) => zeile(`href="#" data-druckmaterial="${esc(m.id)}"`, `<span class="su-k bild"><img src="${Druckmaterial.bild(m, m.teile[0][1][0])}" alt="" loading="lazy"></span>`, markiere(m.titel, w), `${esc(m.art)} · Klasse ${esc(m.klassen)} · ${esc(m.kurz)}`),
    arten: ({ x: { x: { a, thema } } }, w) => zeile(`href="#/thema/${thema.includes("/") ? thema : "sachunterricht/" + thema}?art=${encodeURIComponent(a.id)}"`, `<span class="su-k foto">${a.bilder[0] ? `<img src="${esc(a.bilder[0].src)}" alt="" loading="lazy">` : ""}</span>`, markiere(a.name, w), esc([a.latein, a.gruppe, a.untergruppe].filter(Boolean).join(" · "))),
    lehrplan: ({ x: { r } }, w) => zeile(`href="#/lehrplan/${r.key}/${r.land}/${r.k.id}"`, `<span class="su-k kurz" style="--f:${fachFarbe(r.fach)}">${lpName(r.land)[1]}</span>`, markiere(r.k.titel, w), `${r.plan.fassung ? esc(r.plan.fassung) + " · " : ""}${esc(r.stufe)} · ${auszug(r.text, w) || esc(r.bereich)}`),
    zeitschriften: ({ x: { a }, v }, w) => zeile(`href="#" data-zs="${a.heft.id}|${a.seite}"`, `<span class="su-k kurz" style="--f:var(--zs-${a.heft.reihe})">${zsHeftName(a.heft).replace(" ", "<br>")}</span>`, markiere(a.titel, w), `${esc(a.art)}${a.klassen ? " · " + zsKlasse(a) : ""} · ${v ? auszug(v.roh, w) : esc(ohneHtml(a.text).slice(0, 110)) + "…"}`),
  };

  /* ---------- Oberfläche ---------- */
  let bereich = "", auswahl = 0, letzte = "";
  const VIELE = 60;
  function zuletzt() {
    const th = Z.zuletzt.map(k => Z.index.find(t => themaKey(t) === k)).filter(Boolean).slice(0, 6), bl = (Q.blaetter || []).slice(0, 3);
    return th.length || bl.length ? `<div class="su-gr">Zuletzt</div>` + bl.map(x => einfach({ x, titel: true }, [])).join("") + th.map(t => ZEILE.themen({ x: { t }, titel: true }, [])).join("") : "";
  }
  function suchen(q, behalten) {
    const box = $("#suchTreffer"), ch = $("#suchChips");
    if (!behalten) auswahl = 0; letzte = q;
    if (!glatt(q).trim()) { bereich = ""; ch.hidden = true; box.innerHTML = zuletzt(); return waehle(); }
    const { F, E, hinweis } = ergebnis(q), da = BEREICHE.filter(([k]) => E[k]?.length);
    if (bereich && !E[bereich]?.length) bereich = "";
    ch.hidden = da.length < 2;
    ch.innerHTML = da.length < 2 ? "" : [["", "Alles"], ...da].map(([k, n]) => `<button data-b="${k}" class="${k === bereich ? "an" : ""}">${KURZ[k] || n}${k ? `<i>${E[k].length > 99 ? "99+" : E[k].length}</i>` : ""}</button>`).join("");
    const z = (k, l) => l.map(t => (ZEILE[k] || einfach)(t, t.w)).join("");
    if (bereich) box.innerHTML = z(bereich, E[bereich].slice(0, VIELE));
    else {
      /* Reihenfolge: ganzes Wort im Titel (Themen: irgendein Titeltreffer), dann Themen mit dem Wort im Text, dann Wortanfang im Titel; sonst fest */
      const stufe = k => k === "themen" ? (E[k].some(t => t.titel) ? 3 : E[k][0].ganz ? 2 : 0) : Math.max(...E[k].map(t => [0, 1, 3][t.rang]));
      const st = Object.fromEntries(da.map(([k]) => [k, k === "fertig" && /(^| )(ab|arbeitsblatt|arbeitsblaetter)( |$)/.test(glatt(q)) ? 4 : stufe(k)])), reihe = [...da].sort((a, b) => st[b[0]] - st[a[0]]);
      box.innerHTML = reihe.map(([k, n, m]) => { const l = E[k], titelZ = l.filter(t => t.titel).length, zeig = l.slice(0, titelZ ? Math.min(m, Math.max(titelZ, 2)) : Math.min(m, 3));
        return `<button class="su-gr" data-b="${k}" ${l.length > zeig.length ? "" : "disabled"}>${n}${l.length > zeig.length ? `<span>${l.length > 99 ? "99+" : l.length}${svg(IC.rechts)}</span>` : ""}</button>` + z(k, zeig); }).join("");
    }
    if (!box.innerHTML) box.innerHTML = `<div class="nix">Nichts gefunden.</div>`;
    else if (hinweis) box.insertAdjacentHTML("afterbegin", `<div class="su-hinweis">${esc(hinweis)}</div>`);
    waehle();
  }
  const zeilen = () => $$("#suchTreffer a");
  function waehle() { const as = zeilen(); auswahl = Math.max(0, Math.min(as.length - 1, auswahl)); as.forEach((a, i) => a.classList.toggle("sel", i === auswahl)); }
  const nachladen = () => { if (!$("#suche").hidden && letzte) suchen(letzte, true); };
  function bereichSetzen(b) { bereich = b; suchen($("#suchEingabe").value); $("#suchTreffer").scrollTop = 0; $("#suchChips .an")?.scrollIntoView({ block: "nearest", inline: "center" }); }
  function auf_() {
    const offen = !$("#suche").hidden && !geht; $("#suche").hidden = false; const i = $("#suchEingabe"); i.value = ""; bereich = ""; letzte = "";
    i.placeholder = innerWidth < 560 ? "Thema, Arbeitsblatt …" : "Thema, Baustein, Arbeitsblatt, Zettel …";
    eigenes(); if (window.ABEditor || bs) bausteine();
    suchen(""); knopf(); i.focus({ preventScroll: true }); if (!offen) bewege(true);
    clearTimeout(spaeter); vorher = vorbereiten; spaeter = setTimeout(() => vorher?.(), 340);   // Großes erst nach der Bewegung laden oder mit dem ersten Buchstaben
  }
  let spaeter = 0, vorher = null;
  function vorbereiten() {
    vorher = null; themen(); lehrplan();
    themenTexte();
    if (!bs) fetch("daten/bausteine-suche.json").then(r => r.json()).then(d => { bs = d; bausteine(); eigenes(); nachladen(); }).catch(() => { });
    if (window.Druckmaterial && !Druckmaterial.liste().length) Druckmaterial.daten().then(l => { if (l.length) nachladen(); });
    Q.themen = null;   // Fächer können ein- oder ausgeschaltet worden sein
    if (!liederRoh && window.Faecher.an("musik")) fetch("daten/lieder.json").then(r => r.json()).then(d => { liederRoh = d; Q.lieder = null; nachladen(); }).catch(() => { });
    if (!Z.kl) klassenleben().then(nachladen).catch(() => { });
    /* Beispielstunden und Referendariat erst jetzt laden */
    if (!stundenRoh) fetch("daten/beispielstunden.json").then(r => r.json()).then(d => { stundenRoh = d; Q.stunden = null; nachladen(); }).catch(() => { });
    else Q.stunden = null;   // ausgeblendete Fächer können sich geändert haben
    if (!blaetterRoh) window.ThemaBlaetter?.verzeichnis().then(d => { if (!Object.keys(d).length) return; blaetterRoh = d; Q.fertig = null; nachladen(); });
    else Q.fertig = null;
    if (!refRoh) fetch("daten/referendariat.json").then(r => r.json()).then(d => { refRoh = d; Q.ref = null; nachladen(); }).catch(() => { });
    if (!wegeRoh) fetch("daten/referendariat-wege.json").then(r => r.json()).then(d => { wegeRoh = d; Q.ref = null; nachladen(); }).catch(() => { });
    if (!Z.arten && window.Artenbrowser) { Z.arten = []; Artenbrowser.suchListe().then(l => { Z.arten = l; nachladen(); }).catch(() => { }); }
    volltext();
  }
  /* ---------- Öffnen und Schließen: Die Glasleiste der Startseite gleitet nach oben und wird zum Suchfeld, die Treffer blenden darunter ein ---------- */
  let geht = false, laufend = [], farbe = null;
  const ruhig = matchMedia("(prefers-reduced-motion:reduce)");
  function bewege(auf) {
    const o = $("#suche"), feld = $(".such-feld", o), karte = $(".su-karte", o); laufend.forEach(a => a.cancel()); laufend = []; geht = !auf; o.classList.toggle("geht", geht);
    const fertig = () => { laufend.forEach(a => a.cancel()); laufend = []; if (!auf) { geht = false; o.classList.remove("geht"); o.hidden = true; } };
    leiste(auf); if (ruhig.matches || !feld.animate) return fertig();
    const l = $(".st-such"), q = l?.getBoundingClientRect(), f = feld.getBoundingClientRect(), von = q && q.width && q.bottom > 0 && q.top < innerHeight, cs = getComputedStyle(feld), voll = cs.backgroundColor, r = cs.borderTopLeftRadius;
    if (auf && von) window.Szene?.fallen?.(l);
    const klein = von ? { transform: `translate(${q.left - f.left}px,${q.top - f.top}px)`, clipPath: `inset(0 ${Math.max(0, f.width - q.width)}px ${f.height - q.height}px 0 round ${getComputedStyle(l).borderTopLeftRadius})`, backgroundColor: "rgba(255,255,255,.3)" } : { transform: "translateY(-10px)", opacity: 0 },
      gross = von ? { transform: "none", clipPath: `inset(0 0 0 0 round ${r})`, backgroundColor: voll } : { transform: "none", opacity: 1 };
    const zeit = { duration: auf ? 340 : 240, easing: auf ? "cubic-bezier(.22,.9,.24,1)" : "cubic-bezier(.4,0,.2,1)", fill: "both" }, lauf = (e, a, b, mehr) => laufend.push(e.animate(auf ? [a, b] : [b, a], { ...zeit, ...mehr }));
    lauf(feld, klein, gross); lauf(o, { backgroundColor: "rgba(20,30,52,0)" }, { backgroundColor: getComputedStyle(o).backgroundColor });
    lauf(karte, { opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }, auf ? { delay: 70, duration: 300 } : { duration: 140 });
    for (const e of [$("input", feld), $("button", feld)]) lauf(e, { opacity: 0 }, { opacity: 1 }, auf ? { delay: 90, duration: 200 } : { duration: 110 });
    const dies = laufend; Promise.all(dies.map(a => a.finished)).then(() => { if (dies === laufend) fertig(); }).catch(() => { });
  }
  /* Statusleiste am Handy dunkelt mit ab */
  function leiste(auf) {
    const m = $('meta[name="theme-color"]'); if (!m) return;
    if (!auf) { if (farbe && m.content === farbe[1]) m.content = farbe[0]; farbe = null; return; }
    if (farbe) return; const t = document.createElement("i"); t.style.color = m.content; document.body.append(t); const a = getComputedStyle(t).color.match(/[\d.]+/g)?.map(Number), b = getComputedStyle($("#suche")).backgroundColor.match(/[\d.]+/g)?.map(Number); t.remove(); if (!a || !b) return;
    const k = b[3] ?? 1, neu = `rgb(${[0, 1, 2].map(i => Math.round(a[i] * (1 - k) + b[i] * k)).join(",")})`; farbe = [m.content, neu]; m.content = neu;
  }
  const knopf = () => $("#suchZu").setAttribute("aria-label", $("#suchEingabe").value ? "Eingabe löschen" : "Suche schließen");
  /* sofort: es folgt eine andere Seite oder ein anderes Fenster */
  const zu = sofort => { const o = $("#suche"); if (o.hidden || geht && !sofort) return; clearTimeout(spaeter); $("#suchEingabe").blur(); if (!sofort) return bewege(false); laufend.forEach(a => a.cancel()); laufend = []; geht = false; o.classList.remove("geht"); leiste(false); o.hidden = true; };
  function binden(C) {
    ({ Z, FAECHER, RAHMEN, themaKey, passtLand, planAn, fachAn, lpName, zsHeftName, zsKlasse, klassenleben } = C);
    const i = $("#suchEingabe"), box = $("#suchTreffer"), ch = $("#suchChips");
    new MutationObserver(() => { if ($("#suche").hidden) { laufend.forEach(a => a.cancel()); laufend = []; geht = false; $("#suche").classList.remove("geht"); leiste(false); } }).observe($("#suche"), { attributes: true, attributeFilter: ["hidden"] });
    $("#suchZu").onclick = () => { if (!i.value) return zu(); i.value = ""; suchen(""); knopf(); i.focus({ preventScroll: true }); };
    /* Treffer enden über der Bildschirmtastatur */
    const vv = window.visualViewport, hoch = () => $("#suche").style.setProperty("--su-h", Math.round(vv.height) + "px"); if (vv) { hoch(); vv.addEventListener("resize", hoch); }
    let t = 0; i.oninput = () => { vorher?.(); knopf(); clearTimeout(t); t = setTimeout(() => suchen(i.value), 60); };
    i.onkeydown = e => {
      const as = zeilen();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); auswahl += e.key === "ArrowDown" ? 1 : -1; waehle(); as[auswahl]?.scrollIntoView({ block: "nearest" }); }
      if (e.key === "Tab" && !ch.hidden) { e.preventDefault(); const bs = $$("button", ch), n = bs.findIndex(b => b.classList.contains("an")); bereichSetzen(bs[(n + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].dataset.b); }
      if (e.key === "Enter") { clearTimeout(t); if (i.value !== letzte) suchen(i.value); e.preventDefault(); zeilen()[auswahl]?.click(); }
    };
    ch.onclick = e => { const b = e.target.closest("[data-b]"); if (b) bereichSetzen(b.dataset.b); };
    box.onclick = e => {
      const g = e.target.closest(".su-gr[data-b]"); if (g) return bereichSetzen(g.dataset.b);
      const a = e.target.closest("a"); if (!a) return;
      if (a.dataset.knopf) { e.preventDefault(); zu(true); setTimeout(() => $(a.dataset.knopf)?.click()); return; }
      if (a.dataset.zettel) { e.preventDefault(); zu(true); window.Zettel?.springe?.(a.dataset.zettel); return; }
      if (!a.dataset.zs) zu(true); // Zeitschriften schließt die Suche selbst (app.js)
    };
  }
  /* für andere Listen (js/blaetter-uebersicht.js): Einträge mit ti (Titel) und tx (Text), beide durch glatt, mit derselben Sprache vergleichen */
  const vergleich = q => { const F = frage(q); return { klasse: F.klasse, punkte: x => passt(F, x.ti, x.tx) }; };
  /* Lehrpläne, Zeitschriften und die Skripte aus nachher.js sind erst jetzt da (app.js): neu suchen */
  const frisch = () => { Q.lehrplan = Q.hefte = null; vorbereiten(); nachladen(); };
  return { auf: auf_, zu, frisch, binden, glatt, vergleich };
})();
