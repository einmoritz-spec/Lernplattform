/* „Vogelstimmen“ und „Tierfotos und Tierstimmen“: Fotos und Tonaufnahmen zu Tierarten, fest auf der Themenseite unter den Bildern und als Fenster,
   aufgebaut wie die Pflanzenfotos (css/pflanzenfotos.css). An die Tafel und aufs Arbeitsblatt über js/fremdbild.js.
   Je Tiergruppe eine Datei daten/arten/<sammlung>.json:
     { titel, gruppen: [[id, Name]], arten: [{ name, latein, kx, key, g: [gruppen], fotos: [{ id, w, l, o, was, g }], toene: [{ u, art, s, w, l, o }] }] }
   key = Nummer der Art bei GBIF, w = Urheber, l = Lizenz, o = Seite des Originals, s = Sekunden,
   kx = Artikel im Klexikon zu diesem Tier oder seiner Gruppe (freiwillig, danach python3 tools/klexikon.py),
   was = was das Foto zeigt, wenn es nicht das Tier selbst ist (freiwillig, z. B. „Abdruck im Schnee“). Sammlung ohne Töne: toene: [].
   gift = Warnung auf Kachel und Großansicht (freiwillig, z. B. „giftig“). folge = Entwicklungsreihe [[Nummer des Fotos, „Raupe“], …] in der richtigen
   Reihenfolge (freiwillig), null statt der Nummer, wenn es zu einem Stadium kein gutes freies Foto gibt.
   g am Foto = Gruppen, zu denen genau dieses Foto gehört (freiwillig, z. B. „federn“): Ist so eine Gruppe gewählt, steht es vorn.
   Fotos: iNaturalist, nur CC BY und CC0, von Hand ausgesucht. Töne: bei Vögeln xeno-canto, ausgesucht mit tools/artenstimmen.py,
   bei den übrigen Tieren iNaturalist (js: woher). Tiere ohne Aufnahme haben toene: [] und zeigen nur Fotos.
   Nichts davon liegt im Repo, der Browser lädt beides erst beim Ansehen und Abspielen.
   Feste Sammlungen (Wolken, Verkehrszeichen; tools/bildsammlungen.py) haben am Foto statt id ein n: Pfad unter bilder/. Bei ihnen ist latein die Unterzeile,
   dazu kommen x (kurzer Text für die Großansicht) und wort (weitere Suchwörter). was am Foto sagt bei allen Sammlungen, was es zeigt.
   Andere Vögel findet die Suche live über die offene Datenbank GBIF (ohne Schlüssel). Bei den übrigen Tieren nicht (live: false):
   Dort sind unter den Treffern viele tote Tiere, deshalb gibt es nur die ausgesuchten. */
window.Artenstimmen = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").replace(/[\s-]+/g, "");
const GBIF = "https://api.gbif.org/v1/", BILDER = "https://inaturalist-open-data.s3.amazonaws.com/photos/";
const TON = "b1047888-ae52-4179-9dd5-5448ea342a24", FOTO = "50c9509d-22c7-4a22-a47d-8c48425ef4a7", TAXA = "d7dddbf4-2cf0-4f39-9b2a-bb099caae36c";

/* Zeichen der Knöpfe in js/mediathek.js */
const ZEICHEN = {
  vogel: '<svg viewBox="0 0 24 24"><path d="M20.5 8.5 17.6 7A4.3 4.3 0 0 0 9.5 8.7c0 1.7-1.3 2.5-3 3.5L3 14.3c1.7 3 4.5 4.7 8 4.7 4.3 0 7-3 7-7.2V9.6z"/><path d="M14.3 7.7v.1M10.5 19v2M13.5 18.7V21"/></svg>',
  pilz: '<svg viewBox="0 0 24 24"><path d="M3.5 12.3C3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 8.3c0 .7-.5 1.2-1.2 1.2H4.7c-.7 0-1.2-.5-1.2-1.2z"/><path d="M9.7 13.5c.2 2.2-.1 3.9-.9 5.4-.3.6.1 1.3.8 1.3h4.8c.7 0 1.1-.7.8-1.3-.8-1.5-1.1-3.2-.9-5.4M9 8.3v.1M14.7 9.6v.1"/></svg>',
  tier: '<svg viewBox="0 0 24 24"><path d="M5.5 10 4.7 4.3l4.5 2.5a9 9 0 0 1 5.6 0l4.5-2.5-.8 5.7c.7 1 1 2 1 3.2 0 3.8-3.3 6.5-7.5 6.5s-7.5-2.7-7.5-6.5c0-1.2.3-2.2 1-3.2z"/><path d="M9.3 12.3v.1M14.7 12.3v.1M10.9 15.7 12 16.6l1.1-.9"/></svg>',
  wolke: '<svg viewBox="0 0 24 24"><path d="M7 18.5a4 4 0 0 1-.4-8 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 17 18.5z"/></svg>',
  /* Foto mit Zeitpfeil */
  damals: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5M4 4v4.5h4.5"/><path d="M12 7.8V12l3 2"/></svg>',
  note: '<svg viewBox="0 0 24 24"><path d="M9 17.5V5.5l10-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/></svg>',
  schild: '<svg viewBox="0 0 24 24"><path d="M12 3.6 21 19H3z"/><path d="M12 9.2v4.6M12 16.3v.1"/></svg>',
  spur: '<svg viewBox="0 0 24 24"><path d="M12 12.2c-2.6 0-5 2.6-5 5 0 1.7 1.2 2.8 2.7 2.8.9 0 1.5-.4 2.3-.4s1.4.4 2.3.4c1.5 0 2.7-1.1 2.7-2.8 0-2.4-2.4-5-5-5z"/><ellipse cx="5.3" cy="11.3" rx="1.6" ry="2.2" transform="rotate(-20 5.3 11.3)"/><ellipse cx="9.3" cy="6.3" rx="1.7" ry="2.5"/><ellipse cx="14.7" cy="6.3" rx="1.7" ry="2.5"/><ellipse cx="18.7" cy="11.3" rx="1.6" ry="2.2" transform="rotate(20 18.7 11.3)"/></svg>',
};
/* Sammlungen: Reiter, Zeichen und ob es Töne gibt (für js/mediathek.js), Beschriftung, Themen mit der Gruppe, die zuerst offen ist (weitere mit Komma stehen gleich dahinter), und die Tierklasse für die freie Suche.
   paar: Sammlungen, zu denen die Großansicht einen Knopf zeigt, wenn dieselbe Art (latein) auch dort steht; „hin“ ist die Aufschrift dieses Knopfs.
   teil: Aufschrift auf der gemeinsamen Karte, sonst „Foto“ oder was das Foto zeigt. hinweis: Satz, der in der ganzen Sammlung stehen bleibt. */
const SAMMLUNG = {
  voegel: { reiter: "Vögel", zeichen: ZEICHEN.vogel, ton: true, paar: ["spuren"], hin: "Vogel ansehen", knopf: "Vogelstimmen", kurz: "Vogelstimmen", ic: "ton", live: true, tier: "Vogel", tiere: "Vögel", klasse: 212, themen: {
    "sachunterricht/voegel": "", "sachunterricht/tiere-winter": "garten", "sachunterricht/wald": "wald", "sachunterricht/wiese": "feld",
    "sachunterricht/wasservoegel": "wasser", "sachunterricht/teich-see": "wasser", "sachunterricht/bach-fluss": "wasser", "sachunterricht/meer-kueste": "wasser" } },
  tiere: { reiter: "Tiere", zeichen: ZEICHEN.tier, ton: true, paar: ["spuren"], hin: "Tier ansehen", knopf: "Tierfotos und Tierstimmen", kurz: "Tierfotos", ic: "foto", live: false, tier: "Tier", tiere: "Tiere", themen: {
    "sachunterricht/tiere-winter": "winter", "sachunterricht/haustiere": "haustiere", "sachunterricht/wiese": "wiese", "sachunterricht/insekten-bienen": "insekten,entwicklung", "sachunterricht/schmetterlinge": "entwicklung,insekten",
    "sachunterricht/wald": "wald", "sachunterricht/gewaesser": "wasser", "sachunterricht/teich-see": "wasser", "sachunterricht/bach-fluss": "wasser", "sachunterricht/gewaesser-erkunden": "wasser",
    "sachunterricht/meer-kueste": "meer,muscheln,krebse,quallen", "sachunterricht/saeugetiere-am-wasser": "wassersaeuger", "sachunterricht/amphibien": "amphibien,entwicklung", "sachunterricht/kleintiere-im-wasser": "wasserklein",
    "sachunterricht/nahrungskette": "", "sachunterricht/landwirtschaft": "hof", "sachunterricht/milch": "hof",
    "schulgarten/nuetzlinge": "garten,entwicklung", "schulgarten/bienenfreundlich": "insekten,entwicklung", "schulgarten/boden-kompost": "boden", "schulgarten/lebensraeume-biotope": "garten" } },
  pilze: { reiter: "Pilze", zeichen: ZEICHEN.pilz, ton: false, knopf: "Pilze", kurz: "Pilzfotos", ic: "foto", live: false, tier: "Pilz", tiere: "Pilze",
    hinweis: "Nicht zum Bestimmen von Speisepilzen. Fehlt der Hinweis „giftig“, heißt das nicht, dass ein Pilz essbar ist.", themen: {
    "sachunterricht/wald": "", "schulgarten/boden-kompost": "zersetzer" } },
  spuren: { reiter: "Spuren", teil: "Spur", zeichen: ZEICHEN.spur, ton: false, paar: ["tiere", "voegel"], hin: "Spuren ansehen", knopf: "Tierspuren", kurz: "Tierspuren", ic: "foto", live: false, tier: "Tier", tiere: "Tiere", themen: {
    "sachunterricht/tierspuren": "", "sachunterricht/tiere-winter": "schnee", "sachunterricht/wald": "wald", "sachunterricht/wiese": "wiese", "sachunterricht/voegel": "vogel",
    "sachunterricht/saeugetiere-am-wasser": "wasser", "schulgarten/lebensraeume-biotope": "garten" } },
  /* Feste Sammlungen mit eigenen Texten (tools/bildsammlungen.py), fuss = Fußzeile, zeichnung = Bilder ganz zeigen statt beschneiden */
  wolken: { reiter: "Wolken", teil: "Foto", zeichen: ZEICHEN.wolke, ton: false, knopf: "Wolken", kurz: "Wolken", ic: "foto", live: false, tier: "Wolke", tiere: "Wolken", themen: { "sachunterricht/wetter": "" },
    fuss: '<span>Fotos: <a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, Urheber und Lizenz stehen bei jedem Foto</span><span>Texte nach dem <a href="https://www.dwd.de/DE/service/lexikon/lexikon_node.html" target="_blank" rel="noopener noreferrer">Wetterlexikon des Deutschen Wetterdienstes</a></span>' },
  verkehrszeichen: { reiter: "Verkehrszeichen", zeichen: ZEICHEN.schild, ton: false, zeichnung: true, teil: "Zeichen", knopf: "Verkehrszeichen", kurz: "Verkehrszeichen", ic: "foto", live: false, tier: "Verkehrszeichen", tiere: "Verkehrszeichen",
    themen: { "sachunterricht/schulweg": "fuss", "sachunterricht/fahrrad": "rad" },
    fuss: '<span>Zeichnungen: <a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, gemeinfrei</span><span>Texte nach der <a href="https://www.gesetze-im-internet.de/stvo_2013/" target="_blank" rel="noopener noreferrer">Straßenverkehrs-Ordnung</a></span>' },
  /* Echte Instrumente mit Foto und Hörbeispiel (tools/instrumente.py) */
  instrumente: { reiter: "Instrumente", zeichen: ZEICHEN.note, ton: true, zeichnung: true, teil: "Instrument", knopf: "Instrumente", kurz: "Instrumente", ic: "ton", live: false, tier: "Instrument", tiere: "Instrumente",
    themen: { "musik/orchester": "streicher,holz,blech,schlag", "musik/band-welt": "band,welt", "musik/orff": "orff", "musik/genau-hoeren": "" },
    fuss: '<span>Fotos: The Metropolitan Museum of Art und <a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, Urheber und Lizenz stehen bei jedem Foto</span><span>Hörbeispiele aus einzeln aufgenommenen Tönen zusammengesetzt, Schlagwerk und Trommeln zum Teil als Rhythmus</span>' },
  /* Zeitreihen (tools/frueher.py): ein Eintrag je Sache, die Fotos vom ältesten zum neuesten, was = Jahr. reihe = Wörter für die Zeitreihe (folge) */
  frueher: { reiter: "Früher und heute", teil: "Damals", zeichen: ZEICHEN.damals, ton: false, zeiten: true, knopf: "Früher und heute", kurz: "Früher und heute", ic: "foto", live: false, tier: "Thema", tiere: "Themen", themen: {
    "sachunterricht/frueher-heute": "", "sachunterricht/ortsgeschichte": "orte", "sachunterricht/lebensgeschichte": "kindheit", "sachunterricht/erfindungen": "technik" },
    reihe: { titel: "Zeitreihe", anw: "Ordne die Bilder nach der Zeit. Das älteste Bild bekommt die 1. Schreibe die passende Jahreszahl darunter." },
    fuss: '<span>Alte Fotos: <a href="https://www.bundesarchiv.de" target="_blank" rel="noopener noreferrer">Bundesarchiv</a>, alle Fotos über <a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></span><span>Urheber und Lizenz stehen bei jedem Foto</span>' },
};

const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
const IC = {
  foto: svg('<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.3" cy="9.7" r="1.6"/><path d="m4 17.5 5-4.7 3.3 3 3.2-3.3 5 5"/>'),
  ton: svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>'),
  suche: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  zu: svg('<path d="M6 6l12 12M18 6 6 18"/>'), links: svg('<path d="m15 6-6 6 6 6"/>'), rechts: svg('<path d="m9 6 6 6-6 6"/>'),
  kopie: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>'),
  haken: svg('<path d="m5 12 5 5 9-10"/>'), blatt: svg('<path d="M6 3h8l4 4v14H6zM14 3v4h4M12 11v6M9 14h6"/>'), raus: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
  spiel: '<svg class="voll" viewBox="0 0 24 24"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L9.2 4.5a.8.8 0 0 0-1.2.7z"/></svg>',
  pause: '<svg class="voll" viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
};
const zeit = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const bildUrl = (f, gr) => f.n ? (gr === "small" || gr === "medium" ? window.kleinBild("bilder/" + f.n) : "bilder/" + f.n) : BILDER + f.id.replace(/(\d+)\.(\w+)$/, `$1/${gr}.$2`);
/* Foto als Bild für Arbeitsblatt und Tafel (js/fremdbild.js), an der Tafel mit Aufnahme t */
const nachweis = x => ({ a: "netz", w: x.w, l: x.l, u: web(x.o) });
const alsFremd = (a, f, t) => ({ id: bildUrl(f, "original"), ...(f.breite ? { breite: f.breite } : {}), titel: a.name + (f.was ? ": " + f.was : ""), bq: nachweis(f), ton: t ? { src: t.u, bq: nachweis(t) } : null,
  hole: async () => { const r = await fetch(bildUrl(f, "original"), { signal: AbortSignal.timeout?.(30000) }); if (!r.ok) throw new Error(r.status); return r.blob(); } });
/* Fundort einer Aufnahme oder eines Fotos */
const woher = x => /^https:\/\/xeno-canto\.org\//.test(x.o || "") ? "xeno-canto" : /^https:\/\/commons\.wikimedia\.org\//.test(x.o || "") ? "Wikimedia Commons" : /metmuseum\.org/.test(x.o || "") ? "Metropolitan Museum of Art" : /versilstudios\.com/.test(x.o || "") ? "Versilian Studios" : /github\.com/.test(x.o || "") ? "GitHub" : "iNaturalist";
/* Suche: im Namen, in den Suchwörtern oder in dem, was ein Foto zeigt („Feder“) */
const passt = (a, w) => [a.name, a.latein, a.wort].some(x => norm(x).includes(w)), zeigt = (a, w) => !!a.fotos?.some(f => norm(f.was).includes(w));
/* Welches Foto einer Art vorn steht: das zum Suchwort w oder zur Gruppe g passende, sonst das erste */
const fotoNr = (a, g, w) => { const l = a.fotos || []; return Math.max(0, w && !passt(a, w) ? l.findIndex(f => norm(f.was).includes(w)) : g ? l.findIndex(f => f.g?.includes(g)) : 0); };
const web = u => /^https?:\/\//.test(u || "") ? u : "";

/* ---------- Daten ---------- */
const geladen = new Map(), merk = new Map();
const holeJson = async (u, wart = 20000) => { const r = await fetch(u, { signal: AbortSignal.timeout?.(wart) }); if (!r.ok) throw new Error(r.status); return r.json(); };
function daten(s) {
  if (!geladen.has(s)) geladen.set(s, holeJson(`daten/arten/${s}.json`).catch(e => { geladen.delete(s); throw e; }));
  return geladen.get(s);
}
const lizenz = u => /publicdomain\/zero/.test(u || "") ? "CC0" : (m => m ? `CC ${m[1].toUpperCase()} ${m[2]}` : "")(/licenses\/([a-z-]+)\/(\d\.\d)/.exec(u || ""));
const vorkommen = p => holeJson(GBIF + "occurrence/search?" + new URLSearchParams(p)).then(d => d.results || []);
const RUFE = { song: "Gesang", drumming: "Trommeln", call: "Ruf", "alarm call": "Warnruf", "flight call": "Flugruf", "begging call": "Bettelruf" };

/* Art ohne feste Auswahl: Aufnahmen und Fotos live bei GBIF suchen */
function nachladen(a) {
  if (a.toene && a.fotos) return Promise.resolve(a);
  if (!merk.has(a.key)) merk.set(a.key, (async () => {
    const land = (l, basis) => { const p = new URLSearchParams(basis); l.forEach(x => p.append("country", x)); return p; };
    const nah = ["DE", "AT", "CH", "NL", "DK", "PL", "FR", "GB"];
    const toene = async l => (await vorkommen(land(l, { datasetKey: TON, mediaType: "Sound", taxonKey: a.key, limit: 150 }))).flatMap(o => {
      const m = (o.media || []).find(x => x.type === "Sound" && x.format === "audio/mpeg"), art = RUFE[(o.behavior || "").trim().toLowerCase()], nr = /XC(\d+)/.exec(o.catalogNumber || "")?.[1], s = parseInt(m?.description) || 0;
      return m && art && nr && s >= 4 && s <= 150 && lizenz(m.license) && m.identifier.startsWith("https://xeno-canto.org/sounds/") ? [{ u: m.identifier, art, s, w: m.creator || o.recordedBy || "unbekannt", l: lizenz(m.license), o: "https://xeno-canto.org/" + nr }] : [];
    });
    const fotos = async l => (await vorkommen(land(l, [["datasetKey", FOTO], ["mediaType", "StillImage"], ["license", "CC_BY_4_0"], ["license", "CC0_1_0"], ["taxonKey", a.key], ["limit", 60]]))).flatMap(o => {
      const m = (o.media || [])[0], id = /open-data[^/]*\/photos\/(\d+)\/original\.(\w+)$/.exec(m?.identifier || ""), li = lizenz(m?.license);
      return id && /^CC(0| BY \d)/.test(li) && !/dead|tot/i.test(o.vitality || "") ? [{ id: id[1] + "." + id[2], w: m.rightsHolder || m.creator || "unbekannt", l: li, o: o.references || "" }] : [];
    });
    const [t, f] = await Promise.all([toene(nah).then(x => x.length > 2 ? x : toene([])), fotos(nah).then(x => x.length > 2 ? x : fotos([]))]);
    const je = {}, wer = new Set(), reihe = Object.values(RUFE);
    a.toene = t.sort((x, y) => Math.abs(x.s - 25) - Math.abs(y.s - 25)).filter(x => (je[x.art] = (je[x.art] || 0) + 1) <= 3).sort((x, y) => reihe.indexOf(x.art) - reihe.indexOf(y.art));
    a.fotos = f.filter(x => !wer.has(x.w) && wer.add(x.w)).slice(0, 6);
    return a;
  })().catch(e => { merk.delete(a.key); throw e; }));
  return merk.get(a.key);
}
async function fremde(q, S) {
  const d = await holeJson(GBIF + "species/search?" + new URLSearchParams([["rank", "SPECIES"], ["status", "ACCEPTED"], ["highertaxonKey", S.klasse], ["datasetKey", TAXA], ["qField", "VERNACULAR"], ["qField", "SCIENTIFIC"], ["limit", 30], ["q", q]]));
  const w = norm(q), aus = [];
  for (const x of d.results || []) {
    const de = (x.vernacularNames || []).filter(v => v.language === "deu").map(v => v.vernacularName), name = de.find(n => norm(n) === w) || de.find(n => norm(n).includes(w)) || (norm(x.canonicalName).includes(w) ? de[0] || x.canonicalName : "");
    if (name) aus.push({ name: name[0].toUpperCase() + name.slice(1), latein: x.canonicalName, key: x.key, g: [] });
  }
  return aus.sort((a, b) => (norm(b.name) === w) - (norm(a.name) === w) || a.name.length - b.name.length).slice(0, 12);
}

/* Fotos, Aufnahmen und Entwicklungsreihe einer Art für die große Ansicht (js/artenverbund.js) */
const paket = (id, a) => ({ toene: a.toene, fotos: a.fotos.map(f => ({ src: bildUrl(f, "large"), klein: bildUrl(f, "small"), titel: f.was || "", foto: `${f.w}, ${f.l}`, url: web(f.o), fremd: () => alsFremd(a, f, a.toene.includes(zuletzt) ? zuletzt : a.toene[0]) })),
  folge: a.folge ? { titel: SAMMLUNG[id].reihe?.titel || "Entwicklung", anw: SAMMLUNG[id].reihe?.anw, l: a.folge } : null });
/* ---------- Abspielen: ein Ton für alles ---------- */
const ton = new Audio(); ton.preload = "none";
const extra = [];   // js/mediathek.js zeichnet seine Abspielknöpfe mit
const flaechen = () => [fenster, ...plaetze, ...extra].filter(Boolean), malen = () => flaechen().forEach(f => f.malen());
let laeuft = null;   // die Aufnahme, die gerade geladen ist
let zuletzt = null;   // zuletzt gehörte Aufnahme, sie geht mit dem Foto an die Tafel
function spiele(t) {
  zuletzt = t;
  if (laeuft === t && !ton.paused) { ton.pause(); return; }
  if (laeuft !== t) { laeuft = t; t.fehlt = false; ton.src = t.u; }
  ton.play().catch(e => { if (e.name !== "AbortError" && laeuft === t) { t.fehlt = true; malen(); } });
  malen();
}
function still() { ton.pause(); if (laeuft) { laeuft = null; ton.removeAttribute("src"); ton.load(); } malen(); }
["play", "pause", "waiting", "playing", "timeupdate", "ended", "error"].forEach(e => ton.addEventListener(e, () => { if (e === "error" && laeuft) laeuft.fehlt = true; if (e === "ended") ton.currentTime = 0; malen(); }));
/* ---------- Oberfläche, fest auf der Seite (ein) oder als Fenster ---------- */
const ERST = 12;   // so viele Tiere zeigt die Themenseite, bis alle verlangt werden
function css() { for (const h of ["css/pflanzenfotos.css", "css/artenstimmen.css"]) if (!document.querySelector(`link[href="${h}"]`)) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = h; document.head.appendChild(l); } }
function flaeche(el, ein, S) {
let lauf = 0, Zs = null, nimmt = null;
const $ = s => el.querySelector(s);
css(); el.classList.add("ast"); el.classList.toggle("ast-zeichnung", !!S.zeichnung);
el.innerHTML = `<div class="pfo${ein ? " ein" : ""}" ${ein ? "" : `role="dialog" aria-modal="true" aria-label="${esc(S.knopf)}"`}>
    <header class="pfo-kopf">${ein ? "" : `<h2 class="pfo-titel">${IC[S.ic]}<span>${esc(S.knopf)}</span></h2>`}
      <form class="pfo-suche" role="search">${IC.suche}<input type="search" maxlength="60" enterkeyhint="search" autocomplete="off" placeholder="${esc(S.tier)} suchen" aria-label="${esc(S.tier)} suchen${S.fuss ? "" : ", deutscher oder lateinischer Name"}"><button class="pfo-los">Suchen</button></form>
      ${ein ? "" : `<button class="pfo-zu" type="button" data-tip="Schließen (Esc)" aria-label="Schließen">${IC.zu}</button>`}</header>
    <div class="pfo-chips" role="group" aria-label="Gruppen"></div>
    ${S.hinweis ? `<p class="ast-hinweis">${esc(S.hinweis)}</p>` : ""}
    <div class="pfo-inhalt" tabindex="-1" aria-live="polite"></div>
    <div class="pfo-gross" hidden></div>
    <section class="ast-lex" hidden></section>
    <footer class="pfo-fuss">${S.fuss || `<span>${S.live ? `Aufnahmen: <a href="https://xeno-canto.org" target="_blank" rel="noopener noreferrer">xeno-canto.org</a>, Fotos: ` : S.ton ? "Fotos und Aufnahmen: " : "Fotos: "}<a href="https://www.inaturalist.org" target="_blank" rel="noopener noreferrer">iNaturalist</a></span><span>Urheber und Lizenz stehen bei jedem Foto${S.ton ? " und jeder Aufnahme" : ""}</span>`}</footer>
  </div>`;
el.addEventListener("click", klick);
$(".pfo-suche").addEventListener("submit", e => { e.preventDefault(); if (!Zs?.alle.length) return; const q = $(".pfo-suche input").value.trim(); if (q.length < 2) return $(".pfo-suche input").focus(); if (matchMedia("(hover:none)").matches) $(".pfo-suche input").blur(); suche(q); });
$(".pfo-suche input").addEventListener("input", e => { if (!Zs?.alle.length) return; const q = e.target.value.trim(); if (!q) gruppe(Zs.g); else if (q.length > 1) { const l = eigene(q); if (l.length) { zurueck(false); lauf++; chips(null); zeigeListe(l); } } });
el.addEventListener("input", e => { if (!e.target.matches(".ast-ton input") || !isFinite(ton.duration)) return; ton.currentTime = e.target.value / 1000 * ton.duration; });
el.addEventListener("error", e => { if (e.target.matches?.("img")) e.target.closest(".pfo-bild, .pfo-buehne, .pfo-streifen button, .ast-folge button")?.classList.add("fehlt"); }, true);
let x0 = null;   // Wischen in der Großansicht
el.addEventListener("touchstart", e => { x0 = e.touches.length === 1 && e.target.closest(".pfo-buehne") ? e.touches[0].clientX : null; }, { passive: true });
el.addEventListener("touchend", e => { if (x0 == null || !Zs?.art?.fotos) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) blaettern(d < 0 ? 1 : -1); }, { passive: true });

function malen() {
  if (!Zs) return;
  const an = laeuft && !ton.paused && !laeuft.fehlt;
  el.querySelectorAll("[data-ton]").forEach(k => {
    const t = tonVon(k), mein = t === laeuft, zeile = k.closest(".ast-ton"); if (!t) return;
    const auf = mein && an;
    if (k.dataset.an !== String(auf)) { k.dataset.an = auf; k.innerHTML = auf ? IC.pause : IC.spiel; k.setAttribute("aria-label", (auf ? "Anhalten: " : "Abspielen: ") + k.dataset.was); }
    k.classList.toggle("wartet", auf && ton.readyState < 3);
    if (!zeile) return k.classList.toggle("fehlt", !!t.fehlt);
    zeile.classList.toggle("an", mein && !t.fehlt); zeile.classList.toggle("fehlt", !!t.fehlt);
    const l = mein && ton.duration > 0 && isFinite(ton.duration) ? ton.duration : t.s, jetzt = mein ? ton.currentTime : 0;
    zeile.querySelector(".ast-zeit").textContent = mein && jetzt ? zeit(jetzt) + " / " + zeit(l) : zeit(l);
    const r = zeile.querySelector("input"); if (document.activeElement !== r || !r.matches(":active")) r.value = l ? jetzt / l * 1000 : 0; r.style.setProperty("--p", r.value / 10 + "%");
  });
}
const tonVon = k => { const [i, j] = k.dataset.ton.split("|"); return (i === "g" ? Zs?.art : Zs?.liste[i])?.toene?.[j]; };

/* o: { thema: "sachunterricht/wald", latein, name } – mit latein gleich die Großansicht dieser Art,
   nimmt(bild): Foto auswählen statt aufs Blatt legen */
async function start(o) {
  const nr = ++lauf, ein0 = $(".pfo-suche input"); nimmt = o.nimmt || null;
  const zuerst = (S.themen[o.thema] || "").split(","), rang = g => (zuerst.indexOf(g[0]) + 1) || 99;
  Zs = { g: zuerst[0], alle: [], liste: [], art: null, bild: 0 }; ein0.value = "";
  $(".pfo-gross").hidden = true; $(".pfo-gross").innerHTML = ""; lexZu(true); $(".pfo").classList.remove("mit-gross"); $(".pfo-chips").innerHTML = ""; lade();
  let d;
  try { d = await daten(S.id); } catch { if (nr === lauf) $(".pfo-inhalt").innerHTML = hinweis("Die Liste lässt sich gerade nicht laden", "", `<button type="button" class="knopf" data-neu>Noch einmal versuchen</button>`); Zs && (Zs.start = o); return; }
  if (nr !== lauf) return;
  Zs.alle = d.arten;
  /* Gruppen des Themas gleich hinter „Alle“, sonst liegen sie bei vielen Gruppen außer Sicht */
  $(".pfo-chips").innerHTML = [["", "Alle"], ...[...d.gruppen].sort((a, b) => rang(a) - rang(b))].map(([k, n]) => `<button type="button" data-g="${esc(k)}">${esc(n)}</button>`).join("");
  gruppe(Zs.g);
  if (o.latein) {
    const a = d.arten.find(x => x.latein === o.latein); if (a) return ein && VERBUND.has(S.id) ? verbund(a, o.foto) : gross(a, o.foto);
    ein0.value = o.name || o.latein; lade();
    try { const m = await holeJson(GBIF + "species/match?" + new URLSearchParams({ kingdom: "Animalia", name: o.latein })); if (nr !== lauf) return; if (!m.usageKey) throw 0; chips(null); const a = { name: o.name || o.latein, latein: o.latein, key: m.acceptedUsageKey || m.usageKey, g: [] }; zeigeListe([a]); ein ? verbund(a) : gross(a); }
    catch { if (nr === lauf) fehler(o.name || o.latein); }
  }
}
const hinweis = (titel, text, knoepfe = "") => `<div class="pfo-leer">${IC[S.ic]}<b>${titel}</b>${text ? `<p>${text}</p>` : ""}${knoepfe ? `<div>${knoepfe}</div>` : ""}</div>`;
const lade = () => { $(".pfo-inhalt").innerHTML = `<div class="pfo-raster lade" role="status" aria-label="Wird geladen">${'<span class="pfo-k"><span class="pfo-bild"></span><b></b><i></i></span>'.repeat(8)}</div>`; };
const fehler = q => { $(".pfo-inhalt").innerHTML = hinweis("Die Suche antwortet gerade nicht", navigator.onLine === false ? "Du bist offline." : "", `<button type="button" class="knopf" data-nochmal="${esc(q)}">Noch einmal versuchen</button>`); };
const chips = g => el.querySelectorAll(".pfo-chips button").forEach(b => { const an = b.dataset.g === g; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); });
const vorn = a => fotoNr(a, Zs.g, Zs.q);
const eigene = q => { const w = Zs.q = norm(q); return Zs.alle.filter(a => passt(a, w) || zeigt(a, w)).sort((a, b) => norm(b.name).startsWith(w) - norm(a.name).startsWith(w)); };

function zeigeListe(l) {
  Zs.liste = l; const box = $(".pfo-inhalt"), kurz = ein && l.length > ERST + 3 && !Zs.ganz; box.scrollTop = 0;
  box.innerHTML = `<div class="pfo-raster">${l.slice(0, kurz ? ERST : l.length).map(karte).join("")}</div>${kurz ? `<button type="button" class="knopf pfo-mehr">Alle ${l.length} ${esc(S.tiere)} zeigen</button>` : ""}`;
  malen();
}
const karte = (a, i) => { const f = a.fotos?.[vorn(a)], t = a.toene?.[0], an = f && !nimmt && Fremdbild.istDrauf(alsFremd(a, f)); return `<div class="ast-k">
    <button type="button" class="pfo-k" data-i="${i}"><span class="pfo-bild${f ? f.was ? " mitte" : "" : " ohne"}">${f ? `<img src="${esc(bildUrl(f, "medium"))}" alt="" loading="lazy" referrerpolicy="no-referrer">` : IC.ton}${a.gift ? `<small class="ast-gift">${esc(a.gift)}</small>` : ""}</span><b>${esc(a.name)}</b>${a.folge && Zs.g === "entwicklung" ? `<i class="ast-stadien">${esc(a.folge.filter(x => x[0] != null).map(x => x[1]).join(", "))}</i>` : f?.was && !S.zeiten ? `<i class="was">${esc(f.was)}</i>` : `<i>${esc(a.latein)}</i>`}</button>
    ${f ? `<span class="bild-kn">${Fremdbild.knoepfe(a.name, { tafel: nimmt ? "" : `data-tafel="${i}"`, blatt: `data-nimm="${i}"`, an, text: nehmText() })}</span>` : ""}
    ${t ? `<button type="button" class="ast-spiel" data-ton="${i}|0" data-was="${esc(a.name)}, ${esc(t.art)}"></button>` : ""}</div>`; };
const nehmText = () => nimmt ? "Einfügen" : "Aufs Arbeitsblatt";
function gruppe(g) { lauf++; zurueck(false); still(); Zs.g = g; Zs.q = ""; $(".pfo-suche input").value = ""; chips(g); zeigeListe(g ? Zs.alle.filter(a => a.g.includes(g)) : Zs.alle); }
async function suche(q) {
  zurueck(false); still(); chips(null); const nr = ++lauf, l = eigene(q);
  if (l.length) { zeigeListe(l); if (l.length === 1 && !(ein && VERBUND.has(S.id))) gross(l[0]); return; }
  if (!S.live) { $(".pfo-inhalt").innerHTML = hinweis(`„${esc(q)}“ ist nicht in der Sammlung`, `Die Sammlung enthält ${Zs.alle.length} ausgesuchte ${esc(S.tiere)}. Versuch es mit einem Teil des Namens.`, `<button type="button" class="knopf" data-g="">Alle ${esc(S.tiere)} zeigen</button>`); return; }
  lade();
  try {
    const f = await fremde(q, S); if (nr !== lauf) return;
    if (!f.length) { $(".pfo-inhalt").innerHTML = hinweis(`Kein ${esc(S.tier)} mit dem Namen „${esc(q)}“ gefunden`, "Versuch es mit einem Teil des Namens oder mit dem lateinischen Namen."); return; }
    zeigeListe(f); if (f.length === 1 && !(ein && VERBUND.has(S.id))) gross(f[0]);
  } catch { if (nr === lauf) fehler(q); }
}

/* Auf der Themenseite öffnet jedes Tier die eine große Ansicht mit Steckbrief, Stimmen und Klexikon (js/artenverbund.js).
   Die Großansicht hier unten bleibt für das Fenster zum Aussuchen und für die festen Sammlungen (Wolken, Verkehrszeichen …) */
const VERBUND = new Set(["tiere", "voegel", "spuren", "pilze"]);
function verbund(a, foto) {
  const l = Zs.liste.includes(a) ? Zs.liste : [a], i = l.indexOf(a); still();
  window.Artenverbund.auf(l.map(e => ({ name: e.name, latein: e.latein, sammlung: S.id, e, klein: e.fotos?.[0] ? bildUrl(e.fotos[vorn(e)], "small") : "" })), i, { satz: S.id === "spuren" ? "spuren" : Zs.g === "entwicklung" && a.folge ? undefined : "fotos", reiter: Zs.g === "entwicklung" && a.folge ? "folge" : undefined, foto: foto ?? (a.fotos ? vorn(a) : 0) });
}
/* ---------- Großansicht ---------- */
async function gross(a, nr) {
  if (Zs.art !== a) still();
  Zs.art = a; Zs.bild = nr ?? (a.fotos ? vorn(a) : 0); const g = $(".pfo-gross");
  g.hidden = false; $(".pfo").classList.add("mit-gross"); $(".pfo-inhalt").scrollTop && (Zs.y = $(".pfo-inhalt").scrollTop);
  const hin = Zs.liste.length > 1 ? "Zur Übersicht" : "Alle " + esc(S.tiere), kopf = `<header class="pfo-gkopf"><button type="button" class="pfo-zurueck" aria-label="${hin}" data-tip="${hin}">${IC.links}</button><div><h3>${esc(a.name)}</h3>${a.latein ? `<i>${esc(a.latein)}</i>` : ""}${a.gift ? `<b class="ast-gift">${esc(a.gift)}</b>` : ""}</div><div class="pfo-tun">${nimmt && a.fotos?.length ? `<button type="button" class="knopf pfo-haupt" data-nimm>${IC.blatt}<span>Einfügen</span></button>` : ""}</div></header>`;
  if (!a.toene || !a.fotos) {
    g.innerHTML = `${kopf}<div class="pfo-buehne"></div><aside class="pfo-seite"><p role="status">Fotos und Aufnahmen werden gesucht …</p></aside>`;
    try { await nachladen(a); } catch { if (Zs?.art === a) $(".pfo-seite p").outerHTML = `<p>Die Suche antwortet gerade nicht.</p><div class="pfo-tun"><button type="button" class="knopf" data-wieder>Noch einmal versuchen</button></div>`; return; }
    if (Zs?.art !== a) return;
  }
  const viele = a.fotos.length > 1; let art = "";
  /* Weitere Fotos: neben Aufnahmen als Leiste unter dem Bild, sonst ist rechts Platz dafür */
  const leiste = viele && !(S.zeiten && a.folge) ? `<div class="pfo-streifen">${a.fotos.map((f, j) => `<button type="button" data-b="${j}" aria-label="Foto ${j + 1}"><img src="${esc(bildUrl(f, "small"))}" alt="" loading="lazy" referrerpolicy="no-referrer">${f.was ? `<small>${esc(f.was)}</small>` : ""}</button>`).join("")}</div>` : "", unten = a.toene.length || a.folge;
  g.innerHTML = `${kopf}<div class="pfo-buehne">${a.fotos.length ? `<img alt="" referrerpolicy="no-referrer"><span class="pfo-fehlt">Dieses Foto lässt sich nicht laden</span>
      ${viele ? `<button type="button" class="pfo-pf l" data-s="-1" aria-label="Voriges Foto">${IC.links}</button><button type="button" class="pfo-pf r" data-s="1" aria-label="Nächstes Foto">${IC.rechts}</button>` : ""}<span class="ast-foto"></span><span class="bild-kn"></span>` : `<span class="pfo-fehlt da">Kein freies Foto gefunden</span>`}</div>
    ${leiste && unten ? `<div class="pfo-leiste">${leiste}</div>` : ""}<aside class="pfo-seite">${a.x ? `<p class="ast-text">${esc(a.x)}</p>` : ""}${a.folge ? folge(a) : ""}<div class="ast-toene">${a.toene.map((t, j) => { const neu = t.art !== art; art = t.art; return `${neu ? `<h4>${esc(t.art)}</h4>` : ""}<div class="ast-ton"><button type="button" data-ton="g|${j}" data-was="${esc(t.art)}, ${esc(t.w)}"></button>
        <div><input type="range" min="0" max="1000" value="0" aria-label="Stelle in der Aufnahme"><span class="ast-wer"><a href="${esc(web(t.o))}" target="_blank" rel="noopener noreferrer" data-tip="Aufnahme bei ${woher(t)} öffnen">${esc(t.w)}</a>, ${esc(t.l)}</span></div>
        <span class="ast-zeit"></span><button type="button" class="ast-kopie" data-kopie="t${j}" aria-label="Quelle der Aufnahme kopieren" data-tip="Quelle kopieren">${IC.kopie}</button></div>`; }).join("") || (S.live ? `<p>Keine passende Aufnahme gefunden.</p>` : "")}</div>${leiste && !unten ? `<h4>Fotos</h4>${leiste}` : ""}</aside>`;
  if (a.fotos.length) { zeigeBild(); Fremdbild.anBild($(".pfo-buehne img"), $(".pfo-buehne .bild-kn")); } if (a.folge) folgeKnoepfe(a); malen(); paare(a); lexikon(a);
  $(".pfo-zurueck").focus({ preventScroll: true });
  if (ein) { const o = g.getBoundingClientRect().top; if (o < 130 || o > innerHeight - 200) el.scrollIntoView({ block: "center" }); }
}
/* Entwicklungsreihe: ein Foto je Stadium, als Ganzes aufs Arbeitsblatt (zum Ordnen) und an die Tafel (zum Blättern) */
const folge = a => `<h4>${S.reihe?.titel || "Entwicklung"}</h4><ol class="ast-folge">${a.folge.map(([j, n]) => `<li>${j == null ? `<span>kein freies Foto</span>` : `<button type="button" data-b="${j}" aria-label="${esc(n)} zeigen"><img src="${esc(bildUrl(a.fotos[j], "small"))}" alt="" loading="lazy" referrerpolicy="no-referrer"></button>`}<b>${esc(n)}</b></li>`).join("")}</ol>${nimmt ? "" : `<div class="pfo-tun ast-reihe"></div>`}`;
const reihe = a => a.folge.filter(x => x[0] != null).map(([j, n]) => ({ ...alsFremd(a, a.fotos[j]), titel: `${a.name}: ${n}`, wort: n }));
function folgeKnoepfe(a) {
  if (nimmt) return; const an = Fremdbild.reiheIstDrauf(reihe(a));
  $(".ast-reihe").innerHTML = (an ? `<span class="pfo-drauf" role="status">${IC.haken}Reihe auf dem Blatt</span><a class="knopf" href="#/arbeitsblatt">Öffnen</a>` : `<button type="button" class="knopf" data-reihe="blatt">${IC.blatt}<span>Reihe aufs Blatt</span></button>`)
    + `<button type="button" class="knopf" data-reihe="tafel" data-tip="Alle Bilder nacheinander, mit den Pfeilen blättern">${window.TafelBild.IC}<span>Reihe an die Tafel</span></button>`;
}
async function nimmReihe(k, a) {
  const nr = lauf, l = reihe(a), tafel = k.dataset.reihe === "tafel"; k.disabled = true; k.classList.add("laeuft"); k.querySelector("span").textContent = "Wird geholt …";
  try {
    if (tafel) { const b = await Fremdbild.reiheFuerTafel(l); if (nr === lauf && Zs?.art === a) { const quelle = location.hash; still(); if (!ein) el.hidden = true; Fremdbild.reiheSenden(b, quelle); } return; }
    await Fremdbild.reiheAufsBlatt(l, S.reihe?.anw);
    if (nr === lauf && Zs?.art === a) folgeKnoepfe(a);
  } catch (e) { console.error(e); if (k.isConnected) { k.disabled = false; k.classList.remove("laeuft"); k.querySelector("span").textContent = "Noch einmal versuchen"; } }
}
/* Artikel aus dem Klexikon zum selben Tier: ein Satz unter der Großansicht, der ganze Artikel klappt an Ort und Stelle auf */
let kx = null;
async function lexikon(a) {
  const box = $(".ast-lex"); lexZu(true); if (nimmt || !a.kx || !window.Klexikon) return;
  const [k] = await window.Klexikon.kacheln([a.kx]); if (Zs?.art !== a) return;
  box.innerHTML = `<header>${window.Klexikon.IC.buch}<div><b>Klexikon: ${esc(a.kx)}</b>${k.satz ? `<p>${esc(k.satz)}</p>` : ""}</div><button type="button" class="knopf" data-lex aria-expanded="false">Artikel lesen</button></header><div class="ast-lex-text"></div>`; box.hidden = false;
}
function lexAuf() {
  const k = $("[data-lex]"); if (kx) return lexZu();
  kx = window.Klexikon.einbau($(".ast-lex-text"), "", Zs.art.kx); $(".pfo").classList.add("liest"); k.textContent = ein ? "Zuklappen" : "Zu Fotos und Stimmen"; k.setAttribute("aria-expanded", true);
}
function lexZu(leer) {
  kx = null; $(".pfo").classList.remove("liest"); if (leer) { $(".ast-lex").hidden = true; $(".ast-lex").innerHTML = ""; return; }
  $(".ast-lex-text").replaceWith(Object.assign(document.createElement("div"), { className: "ast-lex-text" })); const k = $("[data-lex]"); k.textContent = "Artikel lesen"; k.setAttribute("aria-expanded", false); k.focus({ preventScroll: true });
}
/* Dieselbe Art in einer anderen Sammlung, z. B. die Spur zum Tier: Knopf unter den übrigen */
async function paare(a) {
  if (nimmt) return;
  for (const P of (S.paar || []).map(id => SAMMLUNG[id]).filter(Boolean)) {
    const d = await daten(P.id).catch(() => null), hier = Zs?.art === a && $(".pfo-tun");
    if (hier && d?.arten.some(x => x.latein === a.latein)) hier.insertAdjacentHTML("beforeend", `<button type="button" class="knopf" data-paar="${P.id}">${P.zeichen}<span>${esc(P.hin || P.reiter)}</span></button>`);
  }
}
function zumPaar(id) {
  const o = { latein: Zs.art.latein, name: Zs.art.name };
  if (!(ein && window.Mediathek?.oeffne(id, o))) auf({ ...o, sammlung: id });
}
/* Aufnahme für die Tafel: die zuletzt gehörte dieser Art, sonst die erste */
const tonDazu = a => a.toene?.includes(Zs.gehoert) ? Zs.gehoert : a.toene?.[0];
function zeigeAb() {
  if (nimmt) return; const a = Zs.art;
  $(".pfo-buehne .bild-kn").innerHTML = Fremdbild.knoepfe(a.name, { tafel: "data-tafel", blatt: "data-nimm", an: Fremdbild.istDrauf(alsFremd(a, a.fotos[Zs.bild])) });
}
/* Der Knopf zeigt, was gerade passiert; der Zustand am Ende kommt aus dem Blatt selbst */
async function nimm(k, a, j) {
  const f = alsFremd(a, a.fotos[j], tonDazu(a)), tafel = k.matches("[data-tafel]"), nr = lauf, offen = Zs.art;
  if (nimmt) { nimmt(f); return; }
  if (!tafel && Fremdbild.istDrauf(f)) { still(); if (!ein) el.hidden = true; location.hash = "#/arbeitsblatt"; return; }
  Fremdbild.knopfTut(k, async () => {
    if (tafel) { const b = await Fremdbild.fuerTafel(f); if (nr === lauf && Zs?.art === offen) { const quelle = location.hash; still(); if (!ein) el.hidden = true; window.TafelBild.senden({ ...b, quelle }); } return; }
    await Fremdbild.aufsBlatt(f); if (nr !== lauf || !Zs) return;
    if (j === vorn(a)) Fremdbild.knopfDrauf($(`.ast-k [data-nimm="${Zs.liste.indexOf(a)}"]`));
    if (Zs.art === a && Zs.bild === j) Fremdbild.knopfDrauf($(".pfo-buehne [data-nimm]"));
  });
}
function zeigeBild() {
  const a = Zs.art, f = a.fotos[Zs.bild], img = $(".pfo-buehne img");
  $(".pfo-buehne").classList.remove("fehlt");
  img.src = bildUrl(f, "medium"); img.alt = `${a.name}, ${f.was ? f.was + ", " : ""}Foto ${Zs.bild + 1}`;   // klein sofort, groß sobald geladen
  const v = new Image(); v.referrerPolicy = "no-referrer"; v.onload = () => { if (Zs?.art === a && a.fotos[Zs.bild] === f) { img.src = v.src; $(".pfo-buehne").classList.remove("fehlt"); } }; v.src = bildUrl(f, "large");
  $(".ast-foto").innerHTML = `${f.was ? `<b>${esc(f.was)}</b>` : ""}<a href="${esc(web(f.o))}" target="_blank" rel="noopener noreferrer">${S.zeichnung ? "Bild" : "Foto"}: ${esc(f.w)}, ${esc(f.l)}</a><button type="button" data-kopie="f" aria-label="Quelle des Fotos kopieren" data-tip="Quelle kopieren">${IC.kopie}</button>`;
  el.querySelectorAll("[data-b]").forEach(x => x.classList.toggle("an", +x.dataset.b === Zs.bild)); zeigeAb();
}
function blaettern(s) { const l = Zs.art.fotos.length; if (l < 2) return; Zs.bild = (Zs.bild + s + l) % l; zeigeBild(); }
function zurueck(hin = true) {
  const g = $(".pfo-gross"); if (g.hidden) return;
  const i = Zs.liste.indexOf(Zs.art); g.hidden = true; g.innerHTML = ""; lexZu(true); $(".pfo").classList.remove("mit-gross"); Zs.art = null; still();
  $(".pfo-inhalt").scrollTop = Zs.y || 0; Zs.y = 0; if (!hin) return;
  const k = $(`.pfo-k[data-i="${i}"]`); k?.focus({ preventScroll: true }); if (ein) k?.scrollIntoView({ block: "nearest" });
}
const heute = () => new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
const quelle = (a, x, was) => `${was}: ${a.name} (${S.zeiten ? x.was : a.latein}). ${x.w}, ${woher(x)}, ${x.l}. ${x.o} (abgerufen am ${heute()})`;
async function kopieren(k) {
  const a = Zs.art, w = k.dataset.kopie, text = w === "f" ? quelle(a, a.fotos[Zs.bild], S.zeichnung ? "Bild" : "Foto") : quelle(a, a.toene[+w.slice(1)], "Tonaufnahme");
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch { const f = document.createElement("textarea"); f.value = text; k.after(f); f.select(); try { ok = document.execCommand("copy"); } catch { } f.remove(); }
  if (ok) { k.innerHTML = IC.haken; setTimeout(() => { if (k.isConnected) k.innerHTML = IC.kopie; }, 1600); }
}

function klick(e) {
  const t = e.target, b = s => t.closest(s); let k;
  if (!ein && (t === el || b(".pfo-zu, .ast-reihe a"))) el.hidden = true;
  else if (k = b("[data-ton]")) { const x = tonVon(k); if (x) { if (k.dataset.ton[0] === "g" || k.closest(".ast-k")) Zs.gehoert = x; spiele(x); } }
  else if (k = b("[data-nimm], [data-tafel]")) { const a = Zs.liste[k.dataset.nimm || k.dataset.tafel || -1]; a ? nimm(k, a, vorn(a)) : nimm(k, Zs.art, Zs.bild); }
  else if (k = b("[data-reihe]")) nimmReihe(k, Zs.art);
  else if (k = b("[data-paar]")) zumPaar(k.dataset.paar);
  else if (b("[data-lex]")) lexAuf();
  else if (b(".pfo-mehr")) { Zs.ganz = true; zeigeListe(Zs.liste); $(`.pfo-k[data-i="${ERST}"]`)?.focus({ preventScroll: true }); }
  else if (ein && b(".pfo-buehne img")) window.Portal.lupe(bildUrl(Zs.art.fotos[Zs.bild], "large"), Zs.art.name);
  else if (k = b("[data-g]")) gruppe(k.dataset.g);
  else if (k = b(".pfo-k[data-i]")) ein && VERBUND.has(S.id) ? verbund(Zs.liste[+k.dataset.i]) : gross(Zs.liste[+k.dataset.i]);
  else if (b(".pfo-zurueck")) Zs.liste.length > 1 ? zurueck() : gruppe(Zs.g);
  else if (k = b("[data-s]")) blaettern(+k.dataset.s);
  else if (k = b("[data-b]")) { Zs.bild = +k.dataset.b; zeigeBild(); }
  else if (k = b("[data-kopie]")) kopieren(k);
  else if (k = b("[data-nochmal]")) suche(k.dataset.nochmal);
  else if (b("[data-wieder]")) gross(Zs.art);
  else if (b("[data-neu]")) start(Zs.start);
}
/* true = Taste verbraucht */
function taste(e) {
  const offen = !$(".pfo-gross").hidden, pfeil = e.key === "ArrowLeft" || e.key === "ArrowRight";
  if (offen && pfeil && !e.target.matches?.("input") && Zs.art?.fotos && (!ein || $(".pfo-gross").matches(":hover, :focus-within"))) { blaettern(e.key === "ArrowRight" ? 1 : -1); return true; }
  if (e.key === "Escape" && kx && $(".ast-lex").contains(e.target)) { kx.zurueck() || lexZu(); return true; }
  if (e.key === "Escape" && offen && (!ein || $(".pfo-gross").matches(":focus-within"))) { zurueck(); return true; }
  return false;
}
return { el, S, start, malen, taste, ende: () => { lauf++; still(); Zs = null; }, laeuft: () => !!Zs };
}

/* ---------- Als Fenster ---------- */
let fenster = null, plaetze = [], vorher = null, beiZu = null;
/* o: { sammlung: "voegel", … } und alles, was start() kennt */
function auf(o = {}) {
  const S = SAMMLUNG[o.sammlung || "voegel"];
  if (fenster?.S !== S) {
    fenster?.el.remove();
    const el = document.createElement("div"); el.className = "overlay"; el.id = "artenstimmen"; el.hidden = true; document.body.appendChild(el);
    const f = fenster = flaeche(el, false, S);
    new MutationObserver(() => { if (!el.hidden || !f.laeuft()) return; f.ende(); beiZu?.(); beiZu = null; vorher?.isConnected && vorher.focus({ preventScroll: true }); }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
  }
  still(); vorher = document.activeElement; fenster.el.hidden = false; fenster.start(o);
  fenster.el.querySelector(".pfo-inhalt").focus({ preventScroll: true });
}
/* Foto aussuchen, für Arbeitsblatt und Tafel → Bild wie in js/fremdbild.js oder null */
const waehlen = sammlung => new Promise(ok => { auf({ sammlung, nimmt: b => { beiZu = null; fenster.el.hidden = true; ok(b); } }); beiZu = () => ok(null); });

/* ---------- Auf der Themenseite, eine Fläche in js/mediathek.js ---------- */
function einbau(el, thema) {
  const S = SAMMLUNG[el.dataset.sammlung], p = flaeche(el, true, S);
  plaetze = plaetze.filter(x => x.el.isConnected); plaetze.push(p);
  const b = new IntersectionObserver(es => { if (!es.some(x => x.isIntersecting)) return; b.disconnect(); if (el.isConnected && !p.laeuft()) p.start({ thema }); }, { rootMargin: "500px" });
  b.observe(el);
}
/* Fläche auf der Themenseite gleich bei einer Art öffnen */
function zeige(el, o) { plaetze.find(p => p.el === el)?.start(o); }
addEventListener("hashchange", still);

/* Vor den Tasten der Seite: Esc (auch die Zurück-Taste) schließt erst die Großansicht, ←/→ blättert durch die Fotos */
document.addEventListener("keydown", e => {
  if (fenster && !fenster.el.hidden) {
    const el = fenster.el;
    if (fenster.taste(e)) e.preventDefault();
    else if (e.key === "Escape") { e.preventDefault(); el.hidden = true; }
    else if (e.key === "Tab") {   // im Fenster bleiben
      const l = [...el.querySelectorAll("a[href], button, input")].filter(x => !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== "hidden"), i = l.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); l.at(-1)?.focus(); } else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0]?.focus(); }
    }
    e.stopImmediatePropagation();   // sonst löscht z. B. die Rücktaste den gewählten Baustein im Blatt dahinter
  } else if (!document.querySelector(".overlay:not([hidden])")) { const p = plaetze.find(x => x.el.isConnected && x.laeuft() && x.taste(e)); if (p) { e.preventDefault(); e.stopImmediatePropagation(); } }
}, true);

/* Steckbrief: { sammlung, latein } (Gattung und Art), wenn das Tier zu einer Sammlung gehört, sonst null.
   Bei Vögeln reicht die Gruppe, bei den übrigen Tieren muss es in der Liste stehen: vorher bereit() abwarten. */
let inTiere = new Set();
const bereit = () => daten("tiere").then(d => { inTiere = new Set(d.arten.map(a => a.latein)); }).catch(() => {});
function suchwort(a) {
  const latein = (a.latein || "").split(/[,(]/)[0].trim().split(/\s+/).slice(0, 2).join(" ");
  return !latein ? null : a.gruppe === "Vögel" ? { sammlung: "voegel", latein } : inTiere.has(latein) ? { sammlung: "tiere", latein } : null;
}
/* Tiere, zu denen ein Klexikon-Artikel gehört → [{ sammlung, latein, name, bild }] */
async function zuArtikel(titel) {
  const l = await Promise.all(Object.values(SAMMLUNG).filter(S => S.ton).map(async S => (await daten(S.id)).arten.filter(a => a.kx === titel && a.fotos.length).map(a => ({ sammlung: S.id, latein: a.latein, name: a.name, bild: bildUrl(a.fotos[0], "small") }))));
  return l.flat();
}
/* Karten für die gemeinsame Übersicht und Suche (js/mediathek.js) */
async function karten(S, thema, q) {
  const { arten } = await daten(S.id), [g] = (S.themen[thema] || "").split(","), w = norm(q);
  const l = q ? arten.filter(a => passt(a, w) || zeigt(a, w)) : arten.filter(a => !g || a.g.includes(g));
  return l.filter(a => a.fotos.length).map(a => { const nr = fotoNr(a, g, w), f = a.fotos[nr]; return { titel: a.name, bild: bildUrl(f, "medium"), ganz: !!S.zeichnung, art: (S.teil || f.was || "Foto") + (a.gift ? ", " + a.gift : ""), o: { latein: a.latein, name: a.name, foto: nr }, fremd: () => alsFremd(a, f, a.toene?.[0]), ton: a.toene?.[0], kx: a.kx }; });
}
/* Alle Fotos für den Bildbrowser (js/bilddatenbanken.js). Zeigt ein Foto nur eine der Gruppen seiner Art (g am Foto), steht es nur dort */
async function fotos(S) {
  const { gruppen, arten } = await daten(S.id);
  return { gruppen, hinweis: S.hinweis, bilder: arten.flatMap(a => { const eigen = new Set((a.fotos || []).flatMap(f => f.g || [])); return (a.fotos || []).map(f => ({
    titel: a.name + (f.was ? ": " + f.was : ""), kopf: a.name, kurz: f.was || "", auch: [a.latein, a.wort].filter(Boolean).join(" "), g: a.g.filter(g => !eigen.has(g) || f.g?.includes(g)),
    klein: bildUrl(f, "medium"), gross: bildUrl(f, "large"), ganz: !!S.zeichnung, warnung: a.gift || "", fremd: () => alsFremd(a, f, a.toene?.[0]) })); }) };
}
for (const [id, S] of Object.entries(SAMMLUNG)) {
  S.id = id; window.Mediathek.anmelden({ id, fotos: () => fotos(S), mehr: { id: "artenstimmen-" + id, text: S.live ? "Andere " + S.tiere + " suchen" : "" }, name: S.reiter, titel: S.knopf, ic: S.zeichen, da: thema => thema in S.themen, karten: (thema, q) => karten(S, thema, q), still, zeige: (el, o, thema) => zeige(el, { ...o, thema }),
    einbau: (el, thema) => { el.dataset.sammlung = id; einbau(el, thema); } }); window.Fremdbild.anmelden({ id: "artenstimmen-" + id, name: S.knopf, ic: IC[S.ic], da: () => true, waehlen: () => waehlen(id) }); }
const spielt = () => laeuft && !ton.paused && !laeuft.fehlt ? laeuft : null;
const stelle = t => laeuft === t ? { zeit: ton.currentTime, dauer: ton.duration || t.s || 0, an: !ton.paused && !t.fehlt, wartet: !ton.paused && ton.readyState < 3 } : null, springe = (t, x) => { if (laeuft === t && ton.duration) ton.currentTime = x * ton.duration; };
return { daten, nachladen, paket, woher, stelle, springe, auf, waehlen, zuArtikel, still, spiele, spielt, beiTon: malen => extra.push({ malen }), suchwort, bereit, SAMMLUNG };
})();
