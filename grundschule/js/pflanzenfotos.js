/* Pflanzenfotos: Foto-Datenbank von botanikus.de (Uwe Lochstampfer, über 9500 Fotos zu über 3500 Arten) in der App.
   Gesucht wird über den Worker (Hefte.holen → /grundschule/pflanzenfotos, siehe botanikus.js im privaten Repo), die Fotos selbst
   kommen direkt von botanikus.de. Nichts davon liegt im Repo: Das Urheberrecht bleibt beim Fotografen, Schulen dürfen die
   Bilder für rein schulische Zwecke kostenlos verwenden. Ohne Freischaltung führt die Suche auf die Seite selbst.
   Drei Einstiege mit derselben Oberfläche (flaeche): im Reiter „Pflanzen“ auf den Themenseiten (einbau, THEMEN, js/mediathek.js), als Fenster
   aus den Steckbriefen von Pflanzen (auf, js/artenbrowser.js) und beim Einfügen eines Bilds im Arbeitsblatt und in der Tafelkarte „Bild“ (waehlen).
   Aufs Arbeitsblatt und an die Tafel kommt ein Foto über js/fremdbild.js: eingebettet und mit Quelle. Der Worker reicht es dafür
   durch (/grundschule/pflanzenfotos/bild), weil botanikus.de anderen Seiten das Auslesen nicht erlaubt.
   Bäume, Sträucher, Obst und Gemüse sind fest ausgesucht und nach Teilen sortiert (Blatt, Blüte, Frucht, Rinde …): daten/arten/pflanzen.json,
     { arten: [{ name, latein, auch?, kx?: Artikel im Klexikon, g: [Sorten], teile?: { frucht: "Zapfen" }, fotos: [{ t: Teil, was?, … }] }] }, je Foto entweder
     b, k = Botanikus (Pfade unter fileadmin/, groß und klein) oder id, w, l, o = iNaturalist (Urheber, Lizenz, Seite des Originals)
     oder p, w, l, o = Pl@ntNet (vor allem Rinde; kommt wie Botanikus über den Worker aufs Blatt, weil die Seite das Auslesen nicht erlaubt). „was“ sagt, was zu sehen ist, wenn der Name des Teils nicht reicht. Ohne Freischaltung bleiben die Fotos von iNaturalist.
   Vorschläge: „Anzeige=Suchwort“ oder „Anzeige=#Sorte“, „#Sorte/Teil“ öffnet gleich diesen Teil; die Suchworte sind am 25.12.2026 geprüft, jedes liefert Treffer. */
window.Pflanzenfotos = (() => {
"use strict";
const SEITE = "https://botanikus.de/bilder-filme/foto-datenbank";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ausgesuchte Pflanzen: Teile in der Reihenfolge der Knöpfe */
const SORTEN = {
  baum: { viele: "Bäume", teile: { blatt: "Blatt", bluete: "Blüte", frucht: "Frucht", rinde: "Rinde", knospe: "Knospe", ganz: "Ganzer Baum" } },
  strauch: { viele: "Sträucher", teile: { blatt: "Blatt", bluete: "Blüte", frucht: "Frucht", ganz: "Ganzer Strauch" } },
  obst: { viele: "Obstsorten", teile: { frucht: "Frucht", bluete: "Blüte", blatt: "Blatt", ganz: "Ganze Pflanze" } },
  gemuese: { viele: "Gemüsesorten", teile: { frucht: "Ernte", bluete: "Blüte", blatt: "Blatt", ganz: "Ganze Pflanze" } },
};
const SONST = { rinde: "Rinde", keimling: "Keimling", samen: "Samen" };
const FEST = { baum: "Bäume=#baum", strauch: "Sträucher=#strauch", obst: "Obst=#obst", gemuese: "Gemüse=#gemuese" };

const FRUEH = "Schneeglöckchen=Galanthus nivalis|Krokus=Crocus|Winterling=Eranthis|Märzenbecher=Leucojum vernum|Buschwindröschen=Anemone nemorosa|Leberblümchen=Hepatica nobilis|Schlüsselblume=Primula elatior|Scharbockskraut=Ficaria|Lerchensporn=Corydalis cava|Huflattich=Tussilago|Veilchen=Viola odorata|Narzisse=Narcissus|Tulpe=Tulipa|Hyazinthe=Hyacinthus|Bärlauch=Allium ursinum";
const BAEUME = FEST.baum + "|" + FEST.strauch;
const WIESE = "Gänseblümchen=Bellis perennis|Löwenzahn=Ruderalia|Margerite=Leucanthemum|Rotklee=Trifolium pratense|Weißklee=Trifolium repens|Scharfer Hahnenfuß=Ranunculus acris|Schafgarbe=Achillea millefolium|Spitzwegerich=Plantago lanceolata|Sauerampfer=Rumex acetosa|Flockenblume=Centaurea jacea|Wiesensalbei=Salvia pratensis|Wiesenschaumkraut=Cardamine pratensis|Kornblume=Centaurea cyanus";
const WALD = BAEUME + "|Buschwindröschen=Anemone nemorosa|Waldmeister=Galium odoratum|Sauerklee=Oxalis acetosella|Heidelbeere=Vaccinium myrtillus|Himbeere=Rubus idaeus|Wurmfarn=Dryopteris filix-mas|Efeu=Hedera helix|Fingerhut=Digitalis purpurea|Tollkirsche=Atropa";
const WASSER = "Seerose=Nymphaea alba|Teichrose=Nuphar lutea|Rohrkolben=Typha latifolia|Schilf=Phragmites|Wasserlinse=Lemna|Pfeilkraut=Sagittaria|Gelbe Schwertlilie=Iris pseudacorus|Sumpfdotterblume=Caltha palustris|Blutweiderich=Lythrum salicaria|Schwarzerle=Alnus glutinosa";
const GETREIDE = "Weizen=Triticum aestivum|Dinkel=Triticum spelta|Roggen=Secale cereale|Gerste=Hordeum vulgare|Hafer=Avena sativa|Mais=Zea mays|Hirse=Panicum miliaceum|Reis=Oryza";
const KRAEUTER = "Schnittlauch=Allium schoenoprasum|Petersilie=Petroselinum|Basilikum=Ocimum basilicum|Minze=Mentha|Thymian=Thymus|Rosmarin=Rosmarinus|Salbei=Salvia officinalis|Zitronenmelisse=Melissa officinalis|Lavendel=Lavandula|Dill=Anethum|Kresse=Lepidium sativum";
const WILDKRAEUTER = "Brennnessel=Urtica dioica|Taubnessel=Lamium album|Giersch=Aegopodium|Gundermann=Glechoma|Breitwegerich=Plantago major|Kamille=Matricaria|Löwenzahn=Ruderalia";
const FAERBE = "Färberwaid=Isatis tinctoria|Färberkrapp=Rubia tinctorum|Färberwau=Reseda luteola|Färberkamille=Anthemis tinctoria|Färberdistel=Carthamus|Lein (Flachs)=Linum usitatissimum|Hanf=Cannabis|Baumwolle=Gossypium|Raps=Brassica napus|Sonnenblume=Helianthus annuus";
const BLUMEN = "Sonnenblume=Helianthus annuus|Ringelblume=Calendula officinalis|Kapuzinerkresse=Tropaeolum|Studentenblume=Tagetes|Kornblume=Centaurea cyanus|Löwenmäulchen=Antirrhinum|Schmuckkörbchen=Cosmos|Dahlie=Dahlia|Vergissmeinnicht=Myosotis|Geranie=Pelargonium|Tulpe=Tulipa|Narzisse=Narcissus";
const KLETTER = "Efeu=Hedera helix|Wilder Wein=Parthenocissus|Waldrebe=Clematis|Hopfen=Humulus lupulus|Blauregen=Wisteria|Geißblatt=Lonicera|Prunkwinde=Ipomoea|Gartenwicke=Lathyrus odoratus|Feuerbohne=Phaseolus coccineus|Kapuzinerkresse=Tropaeolum";
const BIENEN = "Natternkopf=Echium vulgare|Bienenfreund=Phacelia|Dost=Origanum vulgare|Steppensalbei=Salvia nemorosa|Wegwarte=Cichorium intybus|Kornblume=Centaurea cyanus|Lavendel=Lavandula|Borretsch=Borago|Wilde Malve=Malva sylvestris|Fetthenne=Sedum|Krokus=Crocus|Sonnenblume=Helianthus annuus";
const KEIMEN = "Gartenkresse=Lepidium sativum|Feuerbohne=Phaseolus coccineus|Gartenbohne=Phaseolus vulgaris|Dicke Bohne=Vicia faba|Sonnenblume=Helianthus annuus|Mais=Zea mays|Kürbis=Cucurbita|Radieschen und Rettich=Raphanus";
const mal = (l, n) => l.split("|").slice(0, n).join("|");
const THEMEN = {
  "sachunterricht/pflanzen-wachstum": KEIMEN + "|Löwenzahn=Ruderalia|Tulpe=Tulipa",
  "sachunterricht/fotosynthese": "Rotbuche=Fagus sylvatica|Sonnenblume=Helianthus annuus|Efeu=Hedera helix|Mais=Zea mays|Seerose=Nymphaea alba|Wurmfarn=Dryopteris filix-mas",
  "sachunterricht/fruehblueher": FRUEH,
  "sachunterricht/baeume": BAEUME,
  "sachunterricht/wiese": WIESE,
  "sachunterricht/insekten-bienen": BIENEN,
  "sachunterricht/wald": WALD,
  "sachunterricht/gewaesser": WASSER,
  "sachunterricht/gewaesser-erkunden": WASSER,
  "sachunterricht/teich-see": WASSER,
  "sachunterricht/wasserpflanzen": WASSER + "|Brunnenkresse=Nasturtium officinale|Mädesüß=Filipendula ulmaria",
  "sachunterricht/bach-fluss": "Schwarzerle=Alnus glutinosa|Weide=Salix alba|Pestwurz=Petasites hybridus|Mädesüß=Filipendula ulmaria|Blutweiderich=Lythrum salicaria|Sumpfdotterblume=Caltha palustris|Brunnenkresse=Nasturtium officinale|Drüsiges Springkraut=Impatiens glandulifera",
  "sachunterricht/meer-kueste": "Strandhafer=Ammophila|Strandaster=Tripolium|Grasnelke=Armeria maritima|Sanddorn=Hippophae|Kartoffelrose=Rosa rugosa",
  "sachunterricht/landwirtschaft": GETREIDE + "|Kartoffel=Solanum tuberosum|Raps=Brassica napus|Zuckerrübe=Beta vulgaris|Sonnenblume=Helianthus annuus|Hopfen=Humulus lupulus|Weinrebe=Vitis vinifera",
  "sachunterricht/nutzpflanzen": FEST.gemuese + "|" + FEST.obst + "|" + GETREIDE,
  "sachunterricht/obst-gemuese": FEST.obst + "|" + FEST.gemuese,
  "sachunterricht/saison-region": FEST.obst + "|" + FEST.gemuese,
  "sachunterricht/ernaehrung": FEST.obst + "|" + FEST.gemuese,
  "sachunterricht/kochen": FEST.gemuese + "|" + FEST.obst,
  "sachunterricht/getreide-brot": GETREIDE,
  "schulgarten/blumen-zierpflanzen": BLUMEN,
  "schulgarten/kletterpflanzen": KLETTER,
  "schulgarten/aussaat-keimung": KEIMEN + "|Ringelblume=Calendula officinalis|Möhre=Daucus carota",
  "schulgarten/gemueseanbau": FEST.gemuese,
  "schulgarten/kraeuter-wildpflanzen": KRAEUTER + "|" + WILDKRAEUTER,
  "schulgarten/obst-beeren": FEST.obst,
  "schulgarten/faerbe-faser-oelpflanzen": FAERBE,
  "schulgarten/saatgut-vermehrung": "Ringelblume=Calendula officinalis|Sonnenblume=Helianthus annuus|Tomate=Solanum lycopersicum|Bohne=Phaseolus|Studentenblume=Tagetes|Löwenzahn=Ruderalia|Erdbeere=Fragaria|Kartoffel=Solanum tuberosum|Tulpe=Tulipa",
  "schulgarten/bienenfreundlich": BIENEN,
  "schulgarten/lebensraeume-biotope": "Seerose=Nymphaea alba|Sumpfdotterblume=Caltha palustris|Brennnessel=Urtica dioica|Holunder=Sambucus nigra|Schlehe=Prunus spinosa|Weißdorn=Crataegus|Natternkopf=Echium vulgare|Fetthenne=Sedum",
  "schulgarten/garten-sinne": "Lavendel=Lavandula|Minze=Mentha|Zitronenmelisse=Melissa officinalis|Thymian=Thymus|Wollziest=Stachys byzantina|Rosmarin=Rosmarinus|Kapuzinerkresse=Tropaeolum|Erdbeere=Fragaria",
  "schulgarten/gaertnern-ohne-garten": mal(KRAEUTER, 7) + "|Kresse=Lepidium sativum|Radieschen und Rettich=Raphanus|Salat=Lactuca sativa|Tomate=Solanum lycopersicum|Erdbeere=Fragaria",
  "schulgarten/forschen-im-garten": WILDKRAEUTER + "|Gänseblümchen=Bellis perennis|Ringelblume=Calendula officinalis|Kapuzinerkresse=Tropaeolum",
  "schulgarten/ernte-verwertung": FEST.gemuese + "|" + FEST.obst,
  "werken/holz-baum-brett": "Bäume=#baum/rinde",
};
const MISCHUNG = [...Object.values(FEST), ...[FRUEH, WIESE, WASSER].map(l => mal(l, 6)), mal(GETREIDE, 4)].join("|");
const vorschlaege = (thema, sonst = "") => (THEMEN[thema] || sonst).split("|").filter(Boolean).map(x => x.split("="));

const IC = {
  foto: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.3" cy="9.7" r="1.6"/><path d="m4 17.5 5-4.7 3.3 3 3.2-3.3 5 5"/></svg>',
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  links: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  rechts: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  kopie: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/></svg>',
  blatt: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/></svg>',
  buch: '<svg viewBox="0 0 24 24"><path d="M12 6.5C10 5 7 4.6 3.5 5v13.5c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5zM12 6.5V20"/></svg>',
  haken: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>',
  raus: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
};

/* ---------- Namen ---------- */
/* Erster Name als Überschrift, die übrigen als „auch: …“. Kommas in Klammern trennen nicht. */
function namen(t) {
  const teile = (t.name || "").replace(/\((falsch|Dies)[^)]*\)/gi, "").split(/,(?![^(]*\))/).map(x => x.trim()).filter(Boolean);
  const eins = [...new Set(teile)];
  return { haupt: eins[0] || t.latein, auch: eins.slice(1).map(x => x.replace(/^\((.*)\)$/, "$1")).join(", ") };
}
/* Die Datenbank schreibt Zusammensetzungen mit Bindestrich („Hasen-Klee“) und findet „Hasenklee“ sonst nicht */
const ENDEN = "ahorn akelei ampfer apfel aster balsamine bartnelke beere binse birke birne blume bohne brombeere buche distel dotterblume eibe eiche enzian erle esche farn fichte fingerhut flockenblume gerste glockenblume gras hafer hahnenfuß hasel heide heidelbeere holunder hopfen johannisbeere kamille kastanie kiefer kirsche klee knöterich kohl kraut kresse kürbis lattich lauch lein lichtnelke lilie linde löwenzahn malve melde miere minze möhre mohn moos nelke nessel orchidee pappel platterbse primel rebe rettich ringelblume rose rübe salat salbei schafgarbe schaumkraut schlüsselblume schwertlilie segge senf springkraut stiefmütterchen storchschnabel storchenschnabel sumpfdotterblume tanne taubnessel thymian tulpe ulme veilchen vergissmeinnicht wegerich weide weidenröschen wein weizen wicke wiesenknopf windröschen winde wolfsmilch zahn ziest zwiebel".split(" ").sort((a, b) => b.length - a.length);
function mitStrich(q) {
  const w = q.toLowerCase();
  if (/[\s-]/.test(w)) return "";
  const e = ENDEN.find(x => w.endsWith(x) && w.length - x.length >= 3);
  return e ? q.slice(0, q.length - e.length) + "-" + e[0].toUpperCase() + e.slice(1) : "";
}
const sucheBei = q => SEITE + (q ? "?" + new URLSearchParams({ "tx_botanikusfoto_btoanikusfoto[searchterm]": q }) : "");

/* ---------- Suchen ---------- */
const merk = new Map();
async function hole(q, seite = 1) {
  const k = q.toLowerCase() + "|" + seite;
  if (merk.has(k)) return merk.get(k);
  const r = await window.Hefte.holen("grundschule/pflanzenfotos?" + new URLSearchParams({ q, seite }));
  if (r.status === 401) throw new Error("gesperrt");
  if (!r.ok) throw new Error("fehler");
  const d = await r.json();
  if (!Array.isArray(d?.treffer)) throw new Error("fehler");
  const ok = u => typeof u === "string" && u.startsWith("https://botanikus.de/fileadmin/");
  d.treffer = d.treffer.map(t => ({ ...t, bilder: (t.bilder || []).filter(b => ok(b.klein) && ok(b.gross)) })).filter(t => t.bilder.length);
  merk.set(k, d); return d;
}

/* ---------- Ausgesuchte Pflanzen ---------- */
let geholt = null;
const BOTANIKUS = "https://botanikus.de/fileadmin/", INAT = "https://inaturalist-open-data.s3.amazonaws.com/photos/", PLANTNET = "https://bs.plantnet.org/image/";
function feste() {
  geholt ||= fetch("daten/arten/pflanzen.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { geholt = null; throw e; });
  return geholt.then(d => { const alles = frei(); return d.arten.map(a => festeArt(a, alles)).filter(t => t.bilder.length); });
}
function festeArt(a, alles) {
  const teile = { ...SONST, ...SORTEN[a.g[0]].teile, ...a.teile };
  return { name: [a.name, a.auch].filter(Boolean).join(", "), latein: a.latein, familie: "", kx: a.kx, g: a.g, fest: true, beiBotanikus: a.fotos.some(f => f.b), bilder: a.fotos.filter(f => f.id || alles).map(f => {
    const x = { t: f.t, teil: teile[f.t], was: f.was || teile[f.t], w: f.w, l: f.l, o: f.o };
    if (f.b) return { ...x, klein: BOTANIKUS + (f.k || f.b), gross: BOTANIKUS + f.b };
    if (f.p) return { ...x, klein: PLANTNET + "m/" + f.p, gross: PLANTNET + "o/" + f.p, original: PLANTNET + "o/" + f.p, weg: "plantnet/bild", ort: "Pl@ntNet" };
    const u = g => INAT + f.id.replace(".", "/" + g + ".");
    return { ...x, klein: u("medium"), gross: u("large"), original: u("original"), ort: "iNaturalist" };
  }) };
}
const glatt = s => String(s || "").toLowerCase().replace(/[\s-]+/g, "");
/* Pflanzen einer Sorte, j = Foto, das vorn liegt. Ohne Teil der wichtigste der Sorte: beim Obst die Frucht, auch wenn die Walnuss sonst als Baum geführt wird */
function ausSorte(l, id, teil) {
  const vorn = t => Math.max(0, t.bilder.findIndex(b => b.t === Object.keys(SORTEN[id].teile)[0])), eigen = t => t.g[0] === id ? 0 : 1;
  return l.filter(t => t.g.includes(id)).map(t => ({ ...t, j: teil ? t.bilder.findIndex(b => b.t === teil) : vorn(t) })).filter(t => t.j >= 0).sort((a, b) => eigen(a) - eigen(b));
}
/* Treffer unter den ausgesuchten, genaue Namen zuerst; botanische Namen vom Anfang an */
async function festeSuche(q) {
  const w = glatt(q); if (w.length < 3) return [];
  const rang = t => { const n = t.name.split(", ").map(glatt); return n.includes(w) ? 0 : n.some(x => x.startsWith(w)) ? 1 : n.some(x => x.includes(w)) || glatt(t.latein).startsWith(w) ? 2 : 9; };
  return (await feste()).map(t => [rang(t), t]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}

/* gesuchter Name zuerst („Krokus“ vor „Echter Safran“), sonst Reihenfolge der Datenbank */
function ordnen(l, name) {
  const w = name.toLowerCase(), rang = t => { const h = namen(t).haupt.toLowerCase(), alle = (t.name + " " + t.latein).toLowerCase(); return h === w ? 0 : h.includes(w) ? 1 : alle.includes(w) ? 2 : 3; };
  return [...l].sort((a, b) => rang(a) - rang(b));
}

/* ---------- Für Arbeitsblatt und Tafel (js/fremdbild.js) ---------- */
const titel = (t, b) => namen(t).haupt + (b.was && !(b.was === b.teil && /^(frucht|ganz)$/.test(b.t)) ? ": " + b.was : "");
const alsFremd = (t, b) => b.w ? {
  id: b.original, titel: titel(t, b), bq: { a: "netz", w: b.w, l: b.l, u: b.o },
  hole: async () => { const r = b.weg ? await window.Hefte.holen("grundschule/" + b.weg + "?" + new URLSearchParams({ u: b.original })) : await fetch(b.original, { signal: AbortSignal.timeout?.(30000) }); if (!r.ok) throw new Error(r.status); return r.blob(); },
} : ({
  id: b.gross, titel: titel(t, b), bq: { a: "netz", w: "Uwe Lochstampfer", l: "", u: b.gross },
  hole: async () => { const r = await window.Hefte.holen("grundschule/pflanzenfotos/bild?" + new URLSearchParams({ u: b.gross })); if (!r.ok) throw new Error("fehler"); return r.blob(); },
});

/* ---------- Oberfläche ---------- */
const frei = () => !!window.Hefte?.frei?.() && !!window.Hefte.holen;
const css = () => { if (document.querySelector('link[href="css/pflanzenfotos.css"]')) return; const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "css/pflanzenfotos.css"; document.head.appendChild(l); };

/* el: Fenster (.overlay) oder Platz auf der Themenseite (ein = true) */
function flaeche(el, ein) {
let lauf = 0, Zs = null, nimmt = null;
const $ = s => el.querySelector(s);
css();
el.innerHTML = `<div class="pfo${ein ? " ein" : ""}" ${ein ? "" : 'role="dialog" aria-modal="true" aria-label="Pflanzenfotos"'}>
    <header class="pfo-kopf">
      ${ein ? "" : `<h2 class="pfo-titel">${IC.foto}<span>Pflanzenfotos</span></h2>`}
      <form class="pfo-suche" role="search">${IC.suche}<input type="search" maxlength="60" enterkeyhint="search" autocomplete="off" placeholder="Pflanze suchen" aria-label="Pflanze suchen, deutscher oder botanischer Name"><button class="pfo-los">Suchen</button></form>
      ${ein ? "" : `<button class="pfo-zu" type="button" data-tip="Schließen (Esc)" aria-label="Schließen">${IC.zu}</button>`}
    </header>
    <div class="pfo-chips" role="group" aria-label="Vorschläge"></div>
    <div class="pfo-inhalt" tabindex="-1" aria-live="polite"></div>
    <div class="pfo-gross" hidden></div>
    <footer class="pfo-fuss"><span>Fotos: © Uwe Lochstampfer, <a href="${SEITE}" target="_blank" rel="noopener noreferrer">botanikus.de</a></span><span>Für rein schulische Zwecke kostenlos</span><span class="pfo-frei" hidden>Weitere Fotos: iNaturalist und Pl@ntNet, Urheber und Lizenz stehen beim Foto</span></footer>
  </div>`;
el.addEventListener("click", klick);
$(".pfo-suche").addEventListener("submit", e => { e.preventDefault(); const q = $("input").value.trim(); if (q.length < 2) return $("input").focus(); if (matchMedia("(hover:none)").matches) $("input").blur(); suche(q); });
el.addEventListener("error", e => { if (e.target.matches?.("img")) e.target.closest(".pfo-bild, .pfo-buehne, .pfo-streifen button")?.classList.add("fehlt"); }, true);
let x0 = null;   // Wischen in der Großansicht
el.addEventListener("touchstart", e => { x0 = e.touches.length === 1 && e.target.closest(".pfo-buehne") ? e.touches[0].clientX : null; }, { passive: true });
el.addEventListener("touchend", e => { if (x0 == null || !Zs || Zs.akt < 0) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) blaettern(d < 0 ? 1 : -1); }, { passive: true });

/* o: { thema: "sachunterricht/wiese" } für die Vorschläge, q: Suchwort, name: Anzeige im Suchfeld,
   genau: { name, teil } = ausgesuchte Pflanze gleich groß zeigen, bei diesem Teil,
   nimmt(foto): Foto auswählen statt aufs Blatt legen */
function start(o) {
  nimmt = o.nimmt || null;
  Zs = { v: o.nimmt ? vorschlaege(o.thema, MISCHUNG) : vorschlaege(o.thema), q: "", treffer: [], seite: 1, seiten: 1, akt: -1, bild: 0 };
  $(".pfo-chips").innerHTML = Zs.v.map(([n, q]) => `<button type="button" data-q="${esc(q)}">${esc(n)}</button>`).join("");
  $(".pfo-chips").hidden = !Zs.v.length || (Zs.v.length === 1 && Zs.v[0][1][0] === "#"); $(".pfo-chips").scrollLeft = 0;
  $(".pfo-gross").hidden = true; $("input").value = "";
  if (o.q) suche(o.q, o.name, false, o.genau); else if (Zs.v.length) suche(Zs.v[0][1], Zs.v[0][0], true);
  else $(".pfo-inhalt").innerHTML = "";
}
const ende = () => { lauf++; Zs = null; };

const hinweis = (titel, text, knoepfe) => `<div class="pfo-leer">${IC.foto}<b>${titel}</b>${text ? `<p>${text}</p>` : ""}<div>${knoepfe}</div></div>`;
const extern = (q, text = "Bei Botanikus suchen") => `<a class="knopf" href="${esc(sucheBei(q))}" target="_blank" rel="noopener noreferrer">${esc(text)}${IC.raus}</a>`;
/* Knopf „Aufs Arbeitsblatt“ am Foto: j = Nummer des Fotos bei Pflanze i */
const nehmText = () => nimmt ? "Einfügen" : "Aufs Arbeitsblatt";
const karte = (t, i) => { const n = namen(t), b = t.bilder[t.j || 0], an = !nimmt && Fremdbild.istDrauf(alsFremd(t, b)); return `<div class="pfo-karte"><button type="button" class="pfo-k" data-i="${i}">
    <span class="pfo-bild"><img src="${esc(b.klein)}"${t.fest && !b.w ? ` data-voll="${esc(b.gross)}"` : ""} alt="" loading="lazy" referrerpolicy="no-referrer">${t.bilder.length > 1 ? `<small>${IC.foto}${t.bilder.length}</small>` : ""}</span>
    <b>${esc(n.haupt)}</b><i>${esc(t.latein.split(" (")[0])}</i></button><button type="button" class="pfo-plus${an ? " an" : ""}" data-nimm="${i}" data-tip="${an ? "Auf dem Arbeitsblatt" : nehmText()}" aria-label="${esc(n.haupt)}: ${an ? "auf dem Arbeitsblatt" : nehmText()}">${an ? IC.haken : IC.blatt}</button></div>`; };

/* Von den meisten Botanikus-Fotos gibt es klein nur ein Bildchen von 135 Pixeln: Das große kommt nach, sobald die Karte zu sehen ist */
const schaerfer = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const i = e.target, u = i.dataset.voll; schaerfer.unobserve(i);
  const v = new Image(); v.referrerPolicy = "no-referrer"; v.onload = () => { if (i.isConnected) { i.src = u; i.closest(".pfo-bild")?.classList.remove("fehlt"); } }; v.src = u;
}));

/* Sorte der ausgesuchten Pflanzen, wahlweise nur ein Teil: jede Pflanze zeigt dann ein Foto davon */
const ERST = 12;   // so viele zeigt die Themenseite, bis alle verlangt werden
async function sorte(id, teil) {
  const nr = ++lauf, box = $(".pfo-inhalt"), S = SORTEN[id];
  let l; if (Zs.sorte !== id) box.innerHTML = LADE();
  try { l = (await feste()).filter(t => t.g.includes(id)); } catch { if (nr === lauf) box.innerHTML = hinweis("Die Fotos lassen sich gerade nicht laden", navigator.onLine === false ? "Du bist offline." : "", `<button type="button" class="knopf" data-nochmal>Noch einmal versuchen</button>`); return; }
  if (nr !== lauf) return;
  if (Zs.sorte !== id) Zs.ganz = !ein;
  const da = Object.entries(S.teile).filter(([k]) => l.some(t => t.bilder.some(b => b.t === k)));
  if (!da.some(x => x[0] === teil)) teil = "";
  Zs.sorte = id; Zs.teil = teil; Zs.treffer = ausSorte(l, id, teil);
  const kurz = !Zs.ganz && Zs.treffer.length > ERST + 3;
  box.innerHTML = `<div class="pfo-teile" role="group" aria-label="Teil der Pflanze">${[["", "Alles"], ...da].map(([k, n]) => `<button type="button" data-teil="${k}" class="${k === teil ? "an" : ""}" aria-pressed="${k === teil}">${n}</button>`).join("")}</div>
    <div class="pfo-raster">${Zs.treffer.slice(0, kurz ? ERST : undefined).map(karte).join("")}</div>${kurz ? `<button type="button" class="knopf pfo-mehr" data-alle>Alle ${Zs.treffer.length} ${S.viele} zeigen</button>` : ""}${frei() ? "" : `<p class="pfo-hinweis">Auf freigeschalteten Geräten gibt es hier noch mehr Fotos.</p>`}`;
  nachschaerfen();
}
const nachschaerfen = () => el.querySelectorAll(".pfo-raster img[data-voll]").forEach(i => schaerfer.observe(i));

const LADE = () => `<div class="pfo-raster lade" role="status" aria-label="Fotos werden gesucht">${'<span class="pfo-k"><span class="pfo-bild"></span><b></b><i></i></span>'.repeat(ein ? 4 : 8)}</div>`;
/* live = gleich bei Botanikus suchen, sonst zuerst unter den ausgesuchten Pflanzen */
async function suche(q, name, live, genau) {
  let nr = ++lauf; const box = $(".pfo-inhalt"), fest = q[0] === "#";
  zurueck();
  if (!fest) Zs.sorte = null;
  $(".pfo-frei").hidden = !fest;
  $("input").value = fest ? "" : name || q; Zs.q = q; Zs.treffer = []; Zs.eine = false;
  let chip = null;
  el.querySelectorAll(".pfo-chips button").forEach(b => { const an = b.dataset.q === q; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); if (an) chip = b; });
  if (chip) { const c = $(".pfo-chips"); c.scrollTo({ left: chip.offsetLeft - c.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" }); }
  box.scrollTop = 0;
  if (fest) { const [id, teil] = q.slice(1).split("/"); return sorte(id, teil || Zs.teil || ""); }
  if (!live) {
    box.innerHTML = LADE();
    const l = await (genau ? feste().then(l => l.filter(t => namen(t).haupt === genau.name).map(t => ({ ...t, j: Math.max(0, t.bilder.findIndex(b => b.t === genau.teil)) }))) : festeSuche(q)).catch(() => []); if (nr !== lauf) return;
    if (l.length) {
      Zs.treffer = l; Zs.seite = Zs.seiten = 1; $(".pfo-frei").hidden = false;
      box.innerHTML = `<div class="pfo-raster">${l.map(karte).join("")}</div>${frei() ? `<button type="button" class="knopf pfo-mehr" data-live>Alle Treffer bei Botanikus suchen</button>` : ""}`; nachschaerfen();
      Zs.eine = l.length === 1; if (Zs.eine) gross(0);
      return;
    }
  }
  if (!frei()) { box.innerHTML = hinweis("Hier geht es bei Botanikus weiter", "Die Suche direkt in der App gibt es auf freigeschalteten Geräten.", extern(q)); return; }
  box.innerHTML = LADE();
  try {
    let d = await hole(q), suchwort = q;
    const strich = d.treffer.length ? "" : mitStrich(q);
    if (strich && nr === lauf) { d = await hole(strich); suchwort = strich; }
    if (nr !== lauf) return;
    Zs.q = suchwort; Zs.treffer = ordnen(d.treffer, name || q); Zs.seite = 1; Zs.seiten = d.seiten;
    if (!d.treffer.length) {
      box.innerHTML = hinweis(`Keine Fotos zu „${esc(name || q)}“`, "Versuch es mit einem Teil des Namens oder mit dem botanischen Namen. Zusammengesetzte Namen stehen dort meist mit Bindestrich, zum Beispiel „Hasen-Klee“.", extern(q));
      return;
    }
    box.innerHTML = `<div class="pfo-raster">${Zs.treffer.map(karte).join("")}</div>`; mehrKnopf();
    Zs.eine = d.treffer.length === 1 && d.seiten === 1;
    if (Zs.eine) gross(0);   // nur eine Pflanze gefunden: gleich groß zeigen
  } catch (e) {
    if (nr !== lauf) return;
    const zu = e.message === "gesperrt";
    box.innerHTML = zu ? hinweis("Dieses Gerät ist nicht mehr freigeschaltet", "", extern(q))
      : hinweis("Die Fotos lassen sich gerade nicht laden", navigator.onLine === false ? "Du bist offline." : "Botanikus antwortet nicht auf diese Suche.", `<button type="button" class="knopf" data-nochmal>Noch einmal versuchen</button>${extern(q)}`);
  }
}
function mehrKnopf() {
  $(".pfo-mehr")?.remove();
  if (Zs.seite < Zs.seiten) $(".pfo-inhalt").insertAdjacentHTML("beforeend", `<button type="button" class="knopf pfo-mehr">Weitere Pflanzen zeigen</button>`);
}
async function mehr(k) {
  const nr = lauf; k.disabled = true; k.textContent = "Wird geladen …";
  try {
    const d = await hole(Zs.q, Zs.seite + 1); if (nr !== lauf) return;
    const ab = Zs.treffer.length; Zs.seite++; Zs.treffer.push(...d.treffer);
    $(".pfo-raster").insertAdjacentHTML("beforeend", d.treffer.map((t, i) => karte(t, ab + i)).join("")); mehrKnopf();
    $(`.pfo-k[data-i="${ab}"]`)?.focus({ preventScroll: true });
  } catch { if (nr === lauf) { k.disabled = false; k.textContent = "Noch einmal versuchen"; } }
}

/* ---------- Großansicht ---------- */
function gross(i) {
  Zs.akt = i; Zs.bild = Zs.treffer[i].j || 0;
  const t = Zs.treffer[i], n = namen(t), g = $(".pfo-gross"), viele = t.bilder.length > 1;
  g.innerHTML = `<div class="pfo-buehne"><img alt="" referrerpolicy="no-referrer"><span class="pfo-fehlt">Dieses Foto lässt sich nicht laden</span>
      ${viele ? `<button type="button" class="pfo-pf l" data-s="-1" aria-label="Voriges Foto">${IC.links}</button><button type="button" class="pfo-pf r" data-s="1" aria-label="Nächstes Foto">${IC.rechts}</button><span class="pfo-nr"></span>` : ""}</div>
    <aside class="pfo-seite">${Zs.eine ? "" : `<button type="button" class="pfo-zurueck">${IC.links}Alle Treffer</button>`}
      <h3>${esc(n.haupt)}</h3><i>${esc(t.latein)}</i>${t.familie ? `<p class="pfo-fam">${esc(t.familie)}</p>` : ""}${n.auch ? `<p class="pfo-auch">auch: ${esc(n.auch)}</p>` : ""}
      ${t.fest ? `<p class="pfo-was"></p>` : ""}<div class="pfo-tun"><span class="pfo-ab"></span><button type="button" class="knopf" data-kopie>${IC.kopie}<span>Quelle kopieren</span></button><a class="knopf" data-voll target="_blank" rel="noopener noreferrer">${IC.raus}Foto öffnen</a></div>
      ${viele ? streifen(t) : ""}${t.beiBotanikus && frei() ? `<button type="button" class="knopf pfo-mehrbot" data-live>${IC.suche}<span>Mehr bei Botanikus</span></button>` : ""}${ein && t.kx && window.Mediathek.hat("klexikon") ? `<button type="button" class="knopf pfo-mehrbot" data-lexikon>${IC.buch}<span>Klexikon: ${esc(t.kx)}</span></button>` : ""}</aside>`;
  g.hidden = false; $(".pfo").classList.add("mit-gross"); $(".pfo").classList.toggle("eine", !!Zs.eine); zeigeBild();
  if (el.contains(document.activeElement) || !ein) $(".pfo-zurueck")?.focus({ preventScroll: true });
}
/* Weitere Fotos, bei den ausgesuchten Pflanzen je Teil mit Überschrift */
function streifen(t) {
  const knopf = (b, j) => `<button type="button" data-b="${j}" aria-label="${esc(b.was || "Foto " + (j + 1))}"${b.was ? ` data-tip="${esc(b.was)}"` : ""}><img src="${esc(b.klein)}" alt="" loading="lazy" referrerpolicy="no-referrer"></button>`;
  if (!t.fest) return `<div class="pfo-streifen">${t.bilder.map(knopf).join("")}</div>`;
  const teile = [...new Set(t.bilder.map(b => b.t))];
  return `<div class="pfo-gruppen">${teile.map(k => `<div><h4>${esc(t.bilder.find(b => b.t === k).teil)}</h4><div class="pfo-streifen">${t.bilder.map((b, j) => b.t === k ? knopf(b, j) : "").join("")}</div></div>`).join("")}</div>`;
}
function zeigeAb() {
  const t = Zs.treffer[Zs.akt], an = !nimmt && Fremdbild.istDrauf(alsFremd(t, t.bilder[Zs.bild]));
  $(".pfo-ab").innerHTML = an ? `<span class="pfo-drauf" role="status">${IC.haken}Auf dem Arbeitsblatt</span><a class="knopf" href="#/arbeitsblatt">Öffnen</a>`
    : `<button type="button" class="knopf pfo-haupt" data-nimm>${IC.blatt}<span>${nehmText()}</span></button>`;
  if (!nimmt) $(".pfo-ab").insertAdjacentHTML("beforeend", `<button type="button" class="knopf pfo-tafel" data-tafel>${window.TafelBild.IC}<span>An die Tafel</span></button>`);
}
/* i, j: Pflanze und Foto. Der Knopf zeigt, was gerade passiert; der Zustand am Ende kommt aus dem Blatt selbst */
async function nimm(k, i, j) {
  const f = alsFremd(Zs.treffer[i], Zs.treffer[i].bilder[j]), klein = k.classList.contains("pfo-plus"), tafel = k.matches("[data-tafel]");
  if (!nimmt && !tafel && Fremdbild.istDrauf(f)) { if (klein) gross(i); return; }
  const nr = lauf; k.disabled = true; k.classList.add("laeuft"); if (!klein) k.querySelector("span").textContent = "Wird geholt …";
  try {
    if (nimmt) { nimmt(f); return; }
    if (tafel) { const b = await Fremdbild.fuerTafel(f); if (nr === lauf && Zs.akt === i) { const quelle = location.hash; if (!ein) el.hidden = true; window.TafelBild.senden({ ...b, quelle }); } return; }
    await Fremdbild.aufsBlatt(f);
    if (nr !== lauf) return;
    const kn = $(`.pfo-plus[data-nimm="${i}"]`);
    if (j === (Zs.treffer[i].j || 0) && kn) { kn.disabled = false; kn.className = "pfo-plus an"; kn.innerHTML = IC.haken; kn.dataset.tip = "Auf dem Arbeitsblatt"; kn.setAttribute("aria-label", namen(Zs.treffer[i]).haupt + ": auf dem Arbeitsblatt"); }
    if (Zs.akt === i && Zs.bild === j) { zeigeAb(); if (document.activeElement === document.body) $(".pfo-ab a")?.focus({ preventScroll: true }); }   // der Knopf ist weg, sonst liefe Esc ins Leere
  } catch (e) {
    console.error(e); if (!k.isConnected) return;
    k.disabled = false; k.classList.remove("laeuft"); if (klein) k.dataset.tip = "Hat nicht geklappt, noch einmal versuchen"; else k.querySelector("span").textContent = "Noch einmal versuchen";
  }
}
function zeigeBild() {
  const t = Zs.treffer[Zs.akt], b = t.bilder[Zs.bild], img = $(".pfo-buehne img"), n = namen(t);
  $(".pfo-buehne").classList.remove("fehlt");
  /* das kleine Bild steht sofort da, das große ersetzt es, sobald es geladen ist */
  img.src = b.klein; img.alt = `${n.haupt} (${t.latein}), ${b.was ? b.was + ", " : ""}Foto ${Zs.bild + 1}`;
  const v = new Image(); v.referrerPolicy = "no-referrer"; v.onload = () => { if (Zs && Zs.akt >= 0 && Zs.treffer[Zs.akt]?.bilder[Zs.bild] === b) { img.src = b.gross; $(".pfo-buehne").classList.remove("fehlt"); } }; v.src = b.gross;
  $("a[data-voll]").href = b.o || b.gross; zeigeAb();
  if ($(".pfo-was")) $(".pfo-was").innerHTML = `<b>${esc(b.was)}</b>Foto: ${b.w ? `${esc(b.w)}, ${esc(b.l)}, ${esc(b.ort)}` : "Uwe Lochstampfer, botanikus.de"}`;
  if ($(".pfo-nr")) $(".pfo-nr").textContent = `${Zs.bild + 1} / ${t.bilder.length}`;
  const s = $(".pfo-streifen");
  s?.querySelectorAll("button").forEach((x, j) => { x.classList.toggle("an", j === Zs.bild); if (j === Zs.bild && !ein && !matchMedia("(max-width:900px)").matches) x.scrollIntoView({ block: "nearest", inline: "nearest" }); });
}
function blaettern(s) { const l = Zs.treffer[Zs.akt].bilder.length; if (l < 2) return; Zs.bild = (Zs.bild + s + l) % l; zeigeBild(); }
function zurueck() {
  const g = $(".pfo-gross"); if (g.hidden) return;
  const i = Zs.akt; g.hidden = true; g.innerHTML = ""; $(".pfo").classList.remove("mit-gross", "eine"); Zs.akt = -1;
  $(`.pfo-k[data-i="${i}"]`)?.focus();
}
function quelle() {
  const t = Zs.treffer[Zs.akt], h = new Date(), z = x => String(x).padStart(2, "0");
  const b = t.bilder[Zs.bild], am = `(abgerufen am ${z(h.getDate())}.${z(h.getMonth() + 1)}.${h.getFullYear()})`;
  if (b.w) return `Foto: ${titel(t, b)} (${t.latein}). ${b.w}, ${b.ort}, ${b.l}. ${b.o} ${am}`;
  return `Foto: ${namen(t).haupt} (${t.latein}). © Uwe Lochstampfer, botanikus.de. ${t.bilder[Zs.bild].gross} ${am}`;
}
async function kopieren(k) {
  let ok = false; const text = quelle();
  try { await navigator.clipboard.writeText(text); ok = true; } catch { const f = document.createElement("textarea"); f.value = text; k.after(f); f.select(); try { ok = document.execCommand("copy"); } catch { } f.remove(); }
  k.innerHTML = (ok ? IC.haken : IC.kopie) + `<span>${ok ? "Kopiert" : "Nicht möglich"}</span>`;
  setTimeout(() => { if (k.isConnected) k.innerHTML = IC.kopie + "<span>Quelle kopieren</span>"; }, 1800);
}

function klick(e) {
  const t = e.target, b = s => t.closest(s);
  if (!ein && (t === el || b(".pfo-zu, .pfo-ab a"))) { el.hidden = true; return; }
  let k;
  if (k = b(".pfo-chips button")) suche(k.dataset.q, k.textContent, true);
  else if (k = b(".pfo-k[data-i]")) gross(+k.dataset.i);
  else if (k = b("[data-nimm]")) k.dataset.nimm ? nimm(k, +k.dataset.nimm, Zs.treffer[+k.dataset.nimm].j || 0) : nimm(k, Zs.akt, Zs.bild);
  else if (k = b("[data-tafel]")) nimm(k, Zs.akt, Zs.bild);
  else if (k = b("[data-teil]")) sorte(Zs.sorte, k.dataset.teil).then(() => $(`[data-teil="${k.dataset.teil}"]`)?.focus({ preventScroll: true }));
  else if (b("[data-live]")) { const f = Zs.akt >= 0 && Zs.treffer[Zs.akt]; f ? suche(f.latein.replace(/ (subsp|var|sect)\..*|'.*|[×]/g, "").replace(/\s+/g, " ").trim(), namen(f).haupt, true) : suche(Zs.q, "", true); }
  else if (b("[data-lexikon]")) window.Mediathek.oeffne("klexikon", { titel: Zs.treffer[Zs.akt].kx });
  else if (b("[data-alle]")) { Zs.ganz = true; sorte(Zs.sorte, Zs.teil).then(() => $(`.pfo-k[data-i="${ERST}"]`)?.focus({ preventScroll: true })); }
  else if (k = b(".pfo-mehr")) mehr(k);
  else if (ein && b(".pfo-buehne img")) { const f = Zs.treffer[Zs.akt]; window.Portal.lupe(f.bilder[Zs.bild].gross, namen(f).haupt); }
  else if (b("[data-nochmal]")) suche(Zs.q, $("input").value, true);
  else if (b(".pfo-zurueck")) zurueck();
  else if (k = b("[data-s]")) blaettern(+k.dataset.s);
  else if (k = b("[data-b]")) { Zs.bild = +k.dataset.b; zeigeBild(); }
  else if (k = b("[data-kopie]")) kopieren(k);
}
/* true = Taste verbraucht */
function taste(e) {
  const offen = !$(".pfo-gross").hidden, pfeil = e.key === "ArrowLeft" || e.key === "ArrowRight";
  if (offen && pfeil && !e.target.matches?.("input") && (!ein || $(".pfo-gross").matches(":hover, :focus-within"))) { blaettern(e.key === "ArrowRight" ? 1 : -1); return true; }
  if (e.key === "Escape" && offen && !Zs.eine && (!ein || $(".pfo-gross").matches(":focus-within"))) { zurueck(); return true; }
  return false;
}
return { el, start, ende, taste, laeuft: () => !!Zs };
}

/* ---------- Als Fenster ---------- */
let fenster = null, vorher = null, beiZu = null;
function auf(o = {}) {
  if (!fenster) {
    const el = document.createElement("div"); el.className = "overlay"; el.id = "pflanzenfotos"; el.hidden = true; document.body.appendChild(el);
    fenster = flaeche(el, false);
    new MutationObserver(() => { if (!el.hidden || !fenster.laeuft()) return; fenster.ende(); beiZu?.(); beiZu = null; vorher?.isConnected && vorher.focus({ preventScroll: true }); }).observe(el, { attributes: true, attributeFilter: ["hidden"] });
  }
  vorher = document.activeElement; const el = fenster.el;
  el.hidden = false; fenster.start(o);
  el.querySelector(matchMedia("(hover:none)").matches ? ".pfo-inhalt" : "input").focus({ preventScroll: true });
}
/* Foto aussuchen, für Arbeitsblatt und Tafel → Bild wie in js/fremdbild.js oder null */
const waehlen = () => new Promise(ok => { auf({ nimmt: b => { beiZu = null; fenster.el.hidden = true; ok(b); } }); beiZu = () => ok(null); });

/* ---------- Auf der Themenseite, eine Fläche in js/mediathek.js ---------- */
let platz = null;
function einbau(el, thema) {
  platz = flaeche(el, true);
  const p = platz, b = new IntersectionObserver(es => { if (!es.some(x => x.isIntersecting)) return; b.disconnect(); if (el.isConnected && !p.laeuft()) p.start({ thema }); }, { rootMargin: "500px" });
  b.observe(el);
}

/* Vor den Tasten der Seite: Esc (auch die Zurück-Taste) schließt erst die Großansicht, ←/→ blättert */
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
  } else if (platz?.el.isConnected && platz.laeuft() && !document.querySelector(".overlay:not([hidden])") && platz.taste(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

/* ---------- Steckbriefe ---------- */
/* Steckbrief einer Pflanze: Suchwort aus dem botanischen Namen (Gattung und Art), sonst leer */
const PFLANZE = /^Pflanzen$|bäume|getreide|nutzpflanzen|grünland|ackerkräuter|gemüse|kohl und|^obst$|wein und|blumen|beeren|baumobst|ureinwohner|stauden|kräuter|giftpflanzen/i;
function suchwort(a) {
  if (!a.latein || !PFLANZE.test(a.gruppe || "")) return "";
  if (/Ruderalia/.test(a.latein)) return "Ruderalia";
  const w = a.latein.split(/[,(]/)[0].replace(/\b(spec|sect|spp|sp)\b\.?|[×]|\bx\b/g, " ").trim().split(/\s+/);
  return /[×]|\bx\b/.test(a.latein) ? w[0] : w.slice(0, 2).join(" ");
}
window.Fremdbild.anmelden({ id: "pflanzenfotos", name: "Pflanzenfotos", ic: IC.foto, da: frei, waehlen });
/* Karten für die gemeinsame Übersicht und Suche: zuerst die ausgesuchten Pflanzen, von den übrigen Vorschlägen je das erste Foto.
   Bei Botanikus gesucht wird nur auf freigeschalteten Geräten */
const festKarte = (t, teil) => { const b = t.bilder[t.j || 0], name = namen(t).haupt; return { titel: name, bild: b.w ? b.klein : b.gross, art: teil ? b.teil : "Foto", kx: t.kx, o: { q: name, genau: { name, teil: b.t } }, fremd: () => alsFremd(t, b) }; };
const liveKarte = (t, o) => { const name = o?.name || namen(t).haupt; return { titel: name, bild: t.bilder[0].klein, art: "Foto", o: o || { q: t.latein.split(" (")[0], name }, fremd: () => alsFremd(t, t.bilder[0]) }; };
async function karten(thema, q) {
  if (q) {
    const l = (await festeSuche(q)).map(t => festKarte(t)); if (!frei()) return l;
    let d; try { d = await hole(q); if (!d.treffer.length && mitStrich(q)) d = await hole(mitStrich(q)); } catch (e) { if (l.length) return l; throw e; }
    const da = new Set(l.map(k => glatt(k.titel)));
    return [...l, ...ordnen(d.treffer, q).map(t => liveKarte(t)).filter(k => !da.has(glatt(k.titel)))].slice(0, Math.max(12, l.length));
  }
  const v = vorschlaege(thema), fest = v.filter(x => x[1][0] === "#"), arten = fest.length ? await feste() : [];
  const reihen = fest.map(([, s]) => { const [id, teil] = s.slice(1).split("/"); return ausSorte(arten, id, teil).map(t => festKarte(t, teil)); }), l = [], da = new Set();
  for (let i = 0; reihen.some(r => i < r.length); i++) for (const r of reihen) if (r[i] && !da.has(r[i].titel)) { da.add(r[i].titel); l.push(r[i]); }
  if (!frei()) return l;
  /* Botanikus antwortet manchmal langsam: Die ausgesuchten warten darauf höchstens eine Sekunde */
  const live = [], alle = Promise.all(v.filter(x => x[1][0] !== "#").slice(0, 6).map(([name, s], i) => hole(s).then(d => { const t = ordnen(d.treffer, name)[0]; if (t) live[i] = liveKarte(t, { q: s, name }); }).catch(() => { })));
  await (l.length ? Promise.race([alle, new Promise(ok => setTimeout(ok, 1000))]) : alle);
  return [...l, ...live.filter(Boolean)];
}
/* Für den Bildbrowser (js/bilddatenbanken.js): alle ausgesuchten Fotos nach Sorte, bei der Suche dazu Botanikus */
async function fotos() {
  return { gruppen: Object.entries(SORTEN).map(([id, s]) => [id, FEST[id].split("=")[0] || s.viele]), bilder: (await feste()).flatMap(t => t.bilder.map(b => ({
    titel: titel(t, b), kopf: namen(t).haupt, kurz: b.was || b.teil || "", auch: t.name + " " + t.latein + " " + (b.teil || ""), g: t.g, klein: b.klein, gross: b.gross, fremd: () => alsFremd(t, b) }))) };
}
async function live(q) {
  if (!frei()) return [];
  let d = await hole(q); if (!d.treffer.length && mitStrich(q)) d = await hole(mitStrich(q));
  return ordnen(d.treffer, q).slice(0, 8).flatMap(t => t.bilder.slice(0, 6).map(b => ({ titel: titel(t, b), kopf: namen(t).haupt, kurz: "", klein: b.klein, gross: b.gross, fremd: () => alsFremd(t, b) })));
}
const PFLANZE_IC = '<svg viewBox="0 0 24 24"><path d="M12 21v-9"/><path d="M12 13c0-4.2-2.8-6.6-7.5-6.8C4.5 10.6 7.2 13 12 13z"/><path d="M12 10.5c0-3.6 2.5-6.2 7.5-6.5 0 4.6-2.7 6.9-7.5 6.5z"/></svg>';
window.Mediathek.anmelden({ id: "pflanzen", fotos, live, mehr: { id: "pflanzenfotos", text: "Bei Botanikus suchen" }, name: "Pflanzen", titel: "Pflanzenfotos", ic: PFLANZE_IC, da: thema => thema in THEMEN, einbau, karten, zeige: (el, o, thema) => platz.start({ ...o, thema }) });
return { auf, waehlen, einbau, karten, frei, suchwort, vorschlaege, THEMEN, mitStrich, namen };
})();
