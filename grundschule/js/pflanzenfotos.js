/* Pflanzenfotos: Foto-Datenbank von botanikus.de (Uwe Lochstampfer, über 9500 Fotos zu über 3500 Arten) in der App.
   Gesucht wird über den Worker (Hefte.holen → /grundschule/pflanzenfotos, siehe botanikus.js im privaten Repo), die Fotos selbst
   kommen direkt von botanikus.de. Nichts davon liegt im Repo: Das Urheberrecht bleibt beim Fotografen, Schulen dürfen die
   Bilder für rein schulische Zwecke kostenlos verwenden. Ohne Freischaltung führt die Suche auf die Seite selbst.
   Drei Einstiege mit derselben Oberfläche (flaeche): im Reiter „Pflanzen“ auf den Themenseiten (einbau, THEMEN, js/mediathek.js), als Fenster
   aus den Steckbriefen von Pflanzen (auf, js/artenbrowser.js) und beim Einfügen eines Bilds im Arbeitsblatt und in der Tafelkarte „Bild“ (waehlen).
   Aufs Arbeitsblatt und an die Tafel kommt ein Foto über js/fremdbild.js: eingebettet und mit Quelle. Der Worker reicht es dafür
   durch (/grundschule/pflanzenfotos/bild), weil botanikus.de anderen Seiten das Auslesen nicht erlaubt.
   Vorschläge: „Anzeige=Suchwort“; die Suchworte sind am 25.12.2026 geprüft, jedes liefert Treffer. */
window.Pflanzenfotos = (() => {
"use strict";
const SEITE = "https://botanikus.de/bilder-filme/foto-datenbank";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const FRUEH = "Schneeglöckchen=Galanthus nivalis|Krokus=Crocus|Winterling=Eranthis|Märzenbecher=Leucojum vernum|Buschwindröschen=Anemone nemorosa|Leberblümchen=Hepatica nobilis|Schlüsselblume=Primula elatior|Scharbockskraut=Ficaria|Lerchensporn=Corydalis cava|Huflattich=Tussilago|Veilchen=Viola odorata|Narzisse=Narcissus|Tulpe=Tulipa|Hyazinthe=Hyacinthus|Bärlauch=Allium ursinum";
const BAEUME = "Rotbuche=Fagus sylvatica|Eiche=Quercus robur|Birke=Betula pendula|Spitzahorn=Acer platanoides|Bergahorn=Acer pseudoplatanus|Linde=Tilia cordata|Rosskastanie=Aesculus hippocastanum|Esche=Fraxinus excelsior|Hainbuche=Carpinus betulus|Fichte=Picea abies|Tanne=Abies alba|Kiefer=Pinus sylvestris|Lärche=Larix decidua";
const STRAEUCHER = "Hasel=Corylus avellana|Holunder=Sambucus nigra|Weißdorn=Crataegus|Hundsrose=Rosa canina|Schlehe=Prunus spinosa|Eberesche=Sorbus aucuparia";
const WIESE = "Gänseblümchen=Bellis perennis|Löwenzahn=Ruderalia|Margerite=Leucanthemum|Rotklee=Trifolium pratense|Weißklee=Trifolium repens|Scharfer Hahnenfuß=Ranunculus acris|Schafgarbe=Achillea millefolium|Spitzwegerich=Plantago lanceolata|Sauerampfer=Rumex acetosa|Flockenblume=Centaurea jacea|Wiesensalbei=Salvia pratensis|Wiesenschaumkraut=Cardamine pratensis|Kornblume=Centaurea cyanus";
const WALD = "Rotbuche=Fagus sylvatica|Eiche=Quercus robur|Fichte=Picea abies|Kiefer=Pinus sylvestris|Buschwindröschen=Anemone nemorosa|Waldmeister=Galium odoratum|Sauerklee=Oxalis acetosella|Heidelbeere=Vaccinium myrtillus|Himbeere=Rubus idaeus|Wurmfarn=Dryopteris filix-mas|Efeu=Hedera helix|Fingerhut=Digitalis purpurea|Tollkirsche=Atropa";
const WASSER = "Seerose=Nymphaea alba|Teichrose=Nuphar lutea|Rohrkolben=Typha latifolia|Schilf=Phragmites|Wasserlinse=Lemna|Pfeilkraut=Sagittaria|Gelbe Schwertlilie=Iris pseudacorus|Sumpfdotterblume=Caltha palustris|Blutweiderich=Lythrum salicaria|Schwarzerle=Alnus glutinosa";
const GETREIDE = "Weizen=Triticum aestivum|Dinkel=Triticum spelta|Roggen=Secale cereale|Gerste=Hordeum vulgare|Hafer=Avena sativa|Mais=Zea mays|Hirse=Panicum miliaceum|Reis=Oryza";
const GEMUESE = "Kartoffel=Solanum tuberosum|Möhre=Daucus carota|Tomate=Solanum lycopersicum|Gurke=Cucumis sativus|Kürbis und Zucchini=Cucurbita|Radieschen und Rettich=Raphanus|Salat=Lactuca sativa|Bohne=Phaseolus|Zwiebel=Allium cepa|Porree=Allium porrum|Kohl=Brassica oleracea|Paprika=Capsicum annuum|Spinat=Spinacia|Rote Bete=Beta vulgaris";
const OBST = "Apfel=Malus domestica|Birne=Pyrus communis|Kirsche=Prunus avium|Pflaume=Prunus domestica|Erdbeere=Fragaria|Himbeere=Rubus idaeus|Brombeere=Rubus fruticosus|Rote Johannisbeere=Ribes rubrum|Schwarze Johannisbeere=Ribes nigrum|Stachelbeere=Ribes uva-crispa|Weinrebe=Vitis vinifera|Walnuss=Juglans regia";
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
  "sachunterricht/baeume": BAEUME + "|" + STRAEUCHER,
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
  "sachunterricht/nutzpflanzen": mal(GETREIDE, 6) + "|" + mal(GEMUESE, 6) + "|" + mal(OBST, 5),
  "sachunterricht/obst-gemuese": mal(OBST, 8) + "|" + mal(GEMUESE, 8),
  "sachunterricht/saison-region": mal(OBST, 7) + "|" + GEMUESE,
  "sachunterricht/getreide-brot": GETREIDE,
  "schulgarten/blumen-zierpflanzen": BLUMEN,
  "schulgarten/kletterpflanzen": KLETTER,
  "schulgarten/aussaat-keimung": KEIMEN + "|Ringelblume=Calendula officinalis|Möhre=Daucus carota",
  "schulgarten/gemueseanbau": GEMUESE,
  "schulgarten/kraeuter-wildpflanzen": KRAEUTER + "|" + WILDKRAEUTER,
  "schulgarten/obst-beeren": OBST,
  "schulgarten/faerbe-faser-oelpflanzen": FAERBE,
  "schulgarten/saatgut-vermehrung": "Ringelblume=Calendula officinalis|Sonnenblume=Helianthus annuus|Tomate=Solanum lycopersicum|Bohne=Phaseolus|Studentenblume=Tagetes|Löwenzahn=Ruderalia|Erdbeere=Fragaria|Kartoffel=Solanum tuberosum|Tulpe=Tulipa",
  "schulgarten/bienenfreundlich": BIENEN,
  "schulgarten/lebensraeume-biotope": "Seerose=Nymphaea alba|Sumpfdotterblume=Caltha palustris|Brennnessel=Urtica dioica|Holunder=Sambucus nigra|Schlehe=Prunus spinosa|Weißdorn=Crataegus|Natternkopf=Echium vulgare|Fetthenne=Sedum",
  "schulgarten/garten-sinne": "Lavendel=Lavandula|Minze=Mentha|Zitronenmelisse=Melissa officinalis|Thymian=Thymus|Wollziest=Stachys byzantina|Rosmarin=Rosmarinus|Kapuzinerkresse=Tropaeolum|Erdbeere=Fragaria",
  "schulgarten/gaertnern-ohne-garten": mal(KRAEUTER, 7) + "|Kresse=Lepidium sativum|Radieschen und Rettich=Raphanus|Salat=Lactuca sativa|Tomate=Solanum lycopersicum|Erdbeere=Fragaria",
  "schulgarten/forschen-im-garten": WILDKRAEUTER + "|Gänseblümchen=Bellis perennis|Ringelblume=Calendula officinalis|Kapuzinerkresse=Tropaeolum",
  "schulgarten/ernte-verwertung": mal(OBST, 6) + "|" + mal(GEMUESE, 7),
  "werken/holz-baum-brett": BAEUME,
};
const MISCHUNG = [FRUEH, BAEUME, WIESE, OBST, GEMUESE].map(l => mal(l, 5)).join("|");
const vorschlaege = (thema, sonst = "") => (THEMEN[thema] || sonst).split("|").filter(Boolean).map(x => x.split("="));

const IC = {
  foto: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.3" cy="9.7" r="1.6"/><path d="m4 17.5 5-4.7 3.3 3 3.2-3.3 5 5"/></svg>',
  suche: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  links: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  rechts: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  kopie: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/></svg>',
  blatt: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/></svg>',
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

/* ---------- Für Arbeitsblatt und Tafel (js/fremdbild.js) ---------- */
const alsFremd = (t, b) => ({
  id: b.gross, titel: namen(t).haupt, bq: { a: "netz", w: "Uwe Lochstampfer", l: "", u: b.gross },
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
    <footer class="pfo-fuss"><span>Fotos: © Uwe Lochstampfer, <a href="${SEITE}" target="_blank" rel="noopener noreferrer">botanikus.de</a></span><span>Für rein schulische Zwecke kostenlos</span></footer>
  </div>`;
el.addEventListener("click", klick);
$(".pfo-suche").addEventListener("submit", e => { e.preventDefault(); const q = $("input").value.trim(); if (q.length < 2) return $("input").focus(); if (matchMedia("(hover:none)").matches) $("input").blur(); suche(q); });
el.addEventListener("error", e => { if (e.target.matches?.("img")) e.target.closest(".pfo-bild, .pfo-buehne, .pfo-streifen button")?.classList.add("fehlt"); }, true);
let x0 = null;   // Wischen in der Großansicht
el.addEventListener("touchstart", e => { x0 = e.touches.length === 1 && e.target.closest(".pfo-buehne") ? e.touches[0].clientX : null; }, { passive: true });
el.addEventListener("touchend", e => { if (x0 == null || !Zs || Zs.akt < 0) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) blaettern(d < 0 ? 1 : -1); }, { passive: true });

/* o: { thema: "sachunterricht/wiese" } für die Vorschläge, q: Suchwort, name: Anzeige im Suchfeld,
   nimmt(foto): Foto auswählen statt aufs Blatt legen */
function start(o) {
  nimmt = o.nimmt || null;
  Zs = { v: o.nimmt ? vorschlaege(o.thema, MISCHUNG) : vorschlaege(o.thema), q: "", treffer: [], seite: 1, seiten: 1, akt: -1, bild: 0 };
  $(".pfo-chips").innerHTML = Zs.v.map(([n, q]) => `<button type="button" data-q="${esc(q)}">${esc(n)}</button>`).join("");
  $(".pfo-chips").hidden = !Zs.v.length; $(".pfo-chips").scrollLeft = 0;
  $(".pfo-gross").hidden = true; $("input").value = "";
  if (o.q) suche(o.q, o.name); else if (Zs.v.length) suche(Zs.v[0][1], Zs.v[0][0]);
  else $(".pfo-inhalt").innerHTML = "";
}
const ende = () => { lauf++; Zs = null; };

const hinweis = (titel, text, knoepfe) => `<div class="pfo-leer">${IC.foto}<b>${titel}</b>${text ? `<p>${text}</p>` : ""}<div>${knoepfe}</div></div>`;
const extern = (q, text = "Bei Botanikus suchen") => `<a class="knopf" href="${esc(sucheBei(q))}" target="_blank" rel="noopener noreferrer">${esc(text)}${IC.raus}</a>`;
/* Knopf „Aufs Arbeitsblatt“ am Foto: j = Nummer des Fotos bei Pflanze i */
const nehmText = () => nimmt ? "Einfügen" : "Aufs Arbeitsblatt";
const karte = (t, i) => { const n = namen(t), an = !nimmt && Fremdbild.istDrauf(alsFremd(t, t.bilder[0])); return `<div class="pfo-karte"><button type="button" class="pfo-k" data-i="${i}">
    <span class="pfo-bild"><img src="${esc(t.bilder[0].klein)}" alt="" loading="lazy" referrerpolicy="no-referrer">${t.bilder.length > 1 ? `<small>${IC.foto}${t.bilder.length}</small>` : ""}</span>
    <b>${esc(n.haupt)}</b><i>${esc(t.latein.split(" (")[0])}</i></button><button type="button" class="pfo-plus${an ? " an" : ""}" data-nimm="${i}" data-tip="${an ? "Auf dem Arbeitsblatt" : nehmText()}" aria-label="${esc(n.haupt)}: ${an ? "auf dem Arbeitsblatt" : nehmText()}">${an ? IC.haken : IC.blatt}</button></div>`; };

/* gesuchter Name zuerst („Krokus“ vor „Echter Safran“), sonst Reihenfolge der Datenbank */
function ordnen(l, name) {
  const w = name.toLowerCase(), rang = t => { const h = namen(t).haupt.toLowerCase(), alle = (t.name + " " + t.latein).toLowerCase(); return h === w ? 0 : h.includes(w) ? 1 : alle.includes(w) ? 2 : 3; };
  return [...l].sort((a, b) => rang(a) - rang(b));
}

async function suche(q, name) {
  const nr = ++lauf, box = $(".pfo-inhalt");
  zurueck();
  $("input").value = name || q; Zs.q = q; Zs.treffer = []; Zs.eine = false;
  let chip = null;
  el.querySelectorAll(".pfo-chips button").forEach(b => { const an = b.dataset.q === q; b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); if (an) chip = b; });
  if (chip) { const c = $(".pfo-chips"); c.scrollTo({ left: chip.offsetLeft - c.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" }); }
  box.scrollTop = 0;
  if (!frei()) { box.innerHTML = hinweis("Hier geht es bei Botanikus weiter", "Die Suche direkt in der App gibt es auf freigeschalteten Geräten.", extern(q)); return; }
  box.innerHTML = `<div class="pfo-raster lade" role="status" aria-label="Fotos werden gesucht">${'<span class="pfo-k"><span class="pfo-bild"></span><b></b><i></i></span>'.repeat(ein ? 4 : 8)}</div>`;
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
  Zs.akt = i; Zs.bild = 0;
  const t = Zs.treffer[i], n = namen(t), g = $(".pfo-gross"), viele = t.bilder.length > 1;
  g.innerHTML = `<div class="pfo-buehne"><img alt="" referrerpolicy="no-referrer"><span class="pfo-fehlt">Dieses Foto lässt sich nicht laden</span>
      ${viele ? `<button type="button" class="pfo-pf l" data-s="-1" aria-label="Voriges Foto">${IC.links}</button><button type="button" class="pfo-pf r" data-s="1" aria-label="Nächstes Foto">${IC.rechts}</button><span class="pfo-nr"></span>` : ""}</div>
    <aside class="pfo-seite">${Zs.eine ? "" : `<button type="button" class="pfo-zurueck">${IC.links}Alle Treffer</button>`}
      <h3>${esc(n.haupt)}</h3><i>${esc(t.latein)}</i>${t.familie ? `<p class="pfo-fam">${esc(t.familie)}</p>` : ""}${n.auch ? `<p class="pfo-auch">auch: ${esc(n.auch)}</p>` : ""}
      <div class="pfo-tun"><span class="pfo-ab"></span><button type="button" class="knopf" data-kopie>${IC.kopie}<span>Quelle kopieren</span></button><a class="knopf" data-voll target="_blank" rel="noopener noreferrer">${IC.raus}Foto öffnen</a></div>
      ${viele ? `<div class="pfo-streifen">${t.bilder.map((b, j) => `<button type="button" data-b="${j}" aria-label="Foto ${j + 1}"><img src="${esc(b.klein)}" alt="" loading="lazy" referrerpolicy="no-referrer"></button>`).join("")}</div>` : ""}</aside>`;
  g.hidden = false; $(".pfo").classList.add("mit-gross"); $(".pfo").classList.toggle("eine", !!Zs.eine); zeigeBild();
  if (el.contains(document.activeElement) || !ein) $(".pfo-zurueck")?.focus({ preventScroll: true });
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
    if (j === 0 && kn) { kn.disabled = false; kn.className = "pfo-plus an"; kn.innerHTML = IC.haken; kn.dataset.tip = "Auf dem Arbeitsblatt"; kn.setAttribute("aria-label", namen(Zs.treffer[i]).haupt + ": auf dem Arbeitsblatt"); }
    if (Zs.akt === i && Zs.bild === j) zeigeAb();
  } catch (e) {
    console.error(e); if (!k.isConnected) return;
    k.disabled = false; k.classList.remove("laeuft"); if (klein) k.dataset.tip = "Hat nicht geklappt, noch einmal versuchen"; else k.querySelector("span").textContent = "Noch einmal versuchen";
  }
}
function zeigeBild() {
  const t = Zs.treffer[Zs.akt], b = t.bilder[Zs.bild], img = $(".pfo-buehne img"), n = namen(t);
  $(".pfo-buehne").classList.remove("fehlt");
  /* das kleine Bild steht sofort da, das große ersetzt es, sobald es geladen ist */
  img.src = b.klein; img.alt = `${n.haupt} (${t.latein}), Foto ${Zs.bild + 1}`;
  const v = new Image(); v.referrerPolicy = "no-referrer"; v.onload = () => { if (Zs && Zs.akt >= 0 && Zs.treffer[Zs.akt]?.bilder[Zs.bild] === b) { img.src = b.gross; $(".pfo-buehne").classList.remove("fehlt"); } }; v.src = b.gross;
  $("[data-voll]").href = b.gross; zeigeAb();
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
  return `Foto: ${namen(t).haupt} (${t.latein}). © Uwe Lochstampfer, botanikus.de. ${t.bilder[Zs.bild].gross} (abgerufen am ${z(h.getDate())}.${z(h.getMonth() + 1)}.${h.getFullYear()})`;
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
  if (k = b(".pfo-chips button")) suche(k.dataset.q, k.textContent);
  else if (k = b(".pfo-k[data-i]")) gross(+k.dataset.i);
  else if (k = b("[data-nimm]")) k.dataset.nimm ? nimm(k, +k.dataset.nimm, 0) : nimm(k, Zs.akt, Zs.bild);
  else if (k = b("[data-tafel]")) nimm(k, Zs.akt, Zs.bild);
  else if (k = b(".pfo-mehr")) mehr(k);
  else if (ein && b(".pfo-buehne img")) { const f = Zs.treffer[Zs.akt]; window.Portal.lupe(f.bilder[Zs.bild].gross, namen(f).haupt); }
  else if (b("[data-nochmal]")) suche(Zs.q, $("input").value);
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
  const p = platz, b = new IntersectionObserver(es => { if (!es.some(x => x.isIntersecting)) return; b.disconnect(); if (el.isConnected) p.start({ thema }); }, { rootMargin: "500px" });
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
/* Karten für die gemeinsame Übersicht und Suche: je Vorschlag das erste Foto, nur auf freigeschalteten Geräten */
async function karten(thema, q) {
  if (!frei()) return [];
  const karte = (t, name) => t && { titel: name || namen(t).haupt, bild: t.bilder[0].klein, art: "Foto", o: { q: t.latein.split(" (")[0], name: name || namen(t).haupt }, fremd: () => alsFremd(t, t.bilder[0]) };
  if (q) { let d = await hole(q); if (!d.treffer.length && mitStrich(q)) d = await hole(mitStrich(q)); return ordnen(d.treffer, q).slice(0, 12).map(t => karte(t)); }
  const l = await Promise.all(vorschlaege(thema).slice(0, 6).map(([n, s]) => hole(s).then(d => { const k = karte(ordnen(d.treffer, n)[0], n); return k && { ...k, o: { q: s, name: n } }; }).catch(() => null)));
  return l.filter(Boolean);
}
const PFLANZE_IC = '<svg viewBox="0 0 24 24"><path d="M12 21v-9"/><path d="M12 13c0-4.2-2.8-6.6-7.5-6.8C4.5 10.6 7.2 13 12 13z"/><path d="M12 10.5c0-3.6 2.5-6.2 7.5-6.5 0 4.6-2.7 6.9-7.5 6.5z"/></svg>';
window.Mediathek.anmelden({ id: "pflanzen", name: "Pflanzen", titel: "Pflanzenfotos", ic: PFLANZE_IC, da: thema => thema in THEMEN, einbau, karten, zeige: (el, o, thema) => platz.start({ ...o, thema }) });
return { auf, waehlen, einbau, frei, suchwort, vorschlaege, THEMEN, mitStrich, namen };
})();
