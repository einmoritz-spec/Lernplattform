/* 3D-Modelle zum Drehen und Zerlegen. Jedes Modell ist ein eigener Ordner unter modelle/ mit einem ES-Modul; geladen wird erst beim Öffnen.
   Einstiege: Knopf „3D-Modelle“ in der Mediathek der Themenseiten (einbau) und die Tafelkarte „Modell“ (js/klasse/modell.js).
   Neues Modell: Eintrag in LISTE und ein Vorschaubild (16:9). Das Modul gibt eine Funktion heraus: fn(feld, { stand, beiRege, beiRuhe }) → { weg(), lage(), foto(), halt() }
     stand / lage()   was zu sehen ist, als flache einfache Werte. Das Modul prüft den Stand selbst, er kann aus einer Sicherung kommen
     beiRege, beiRuhe das Modell bewegt sich / steht still (bekommt lage())
     foto()           Promise<Blob>, das Bild ohne Bedienleisten fürs Arbeitsblatt
   Teilen: teilen(m, lauf) öffnet das Fenster mit Link und QR-Code. Der Link zeigt nur das Modell (modelle/zeigen/), ohne App und Anmeldung.
     aufgaben         (in LISTE) Teile, die sich einzeln teilen lassen. Das Modul bekommt { nur: id } und zeigt dann nur diese; aufgabe() nennt die gerade offene
   Das CSS des Modells gilt auf der ganzen Seite: nur eigene Klassen verwenden, nichts an html, body oder Tags hängen.
   Gestaltung (Moritz, 26.12.2026): wenig und kleiner Text, er soll nicht vom Modell ablenken. Plan: plan/MODELLE.md */
window.Modelle = (() => {
"use strict";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/></svg>';

/* themen: Thema → Stand, mit dem das Modell dort beginnt */
const LISTE = [
  { id: "erde-mond", t: "Sonne, Erde und Mond", ordner: "modelle/erde-mond/", datei: "erde-mond.js", fn: "erdeMond", css: "erde-mond.css", bild: "vorschau.webp",
    w: ["Weltraum", "Planet", "Mondphasen", "Vollmond", "Neumond", "Sonnenfinsternis", "Mondfinsternis", "Blutmond", "Kernschatten", "Schatten", "Lufthülle", "Atmosphäre", "Lichtbrechung", "Jahreszeiten", "Tag und Nacht", "Kontinente", "Globus", "Magnetfeld", "Feldlinien", "Magnetpol", "Sonnenwind", "Sonnensturm", "Polarlicht", "Nordlicht", "Südlicht", "Aurora"],
    bq: { a: "netz", w: "3D-Modell mit Bildern der NASA (Earth Observatory, Scientific Visualization Studio, SDO, STEREO)", l: "", u: "https://svs.gsfc.nasa.gov/4720" },
    themen: { "sachunterricht/sonnensystem": null, "sachunterricht/licht-schatten": { ansicht: "alle", modus: "sofi" }, "sachunterricht/magnetismus": { magnet: true } } },
  { id: "koerpernetze", t: "Körpernetze", ordner: "modelle/koerpernetze/", datei: "koerpernetze.js", fn: "koerpernetze", css: "koerpernetze.css", bild: "vorschau.webp",
    w: ["Würfel", "Würfelnetz", "Quader", "Prisma", "Pyramide", "Zylinder", "Kegel", "Falten", "Geometrie", "Kanten", "Flächen"], bq: { a: "eigen" },
    aufgaben: [{ id: "koerper", t: "Körper falten" }, { id: "netze", t: "Die elf Würfelnetze" }, { id: "finden", t: "Alle elf Netze finden" }, { id: "wuerfel", t: "Würfel oder nicht?" }, { id: "gegen", t: "Was liegt gegenüber?" }, { id: "raten", t: "Welcher Körper?" }],
    themen: { "mathe/koerpernetze": null, "mathe/koerper": null } },
  { id: "stellenwerte", t: "Stellenwerte", ordner: "modelle/stellenwerte/", datei: "stellenwerte.js", fn: "stellenwerte", css: "stellenwerte.css", bild: "vorschau.webp",
    w: ["Stellenwerttafel", "Würfelmaterial", "Dienes", "Zehner-System-Blöcke", "Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender", "Million", "Bündeln", "Entbündeln", "große Zahlen", "Zahlenraum", "Zahlwort"], bq: { a: "eigen" },
    aufgaben: [...[["100", "bis 100"], ["1000", "bis 1 000"], ["1000000", "bis 1 000 000"]].flatMap(([r, t]) => [["frei", "Zahlen legen"], ["lesen", "Welche Zahl ist das?"], ["buendeln", "Erst bündeln, dann lesen"], ["legen", "Lege die Zahl"]].map(([id, n]) => ({ id: id + r, t: `${n} (${t})` }))), { id: "groesse", t: "Echte Größe" }],
    themen: { "mathe/zahlenraum-100": { raum: 100 }, "mathe/zahlenraum-1000": { raum: 1000 }, "mathe/zahlenraum-million": { raum: 1000000 } } },
  { id: "wuerfelgebaeude", t: "Würfelgebäude", ordner: "modelle/wuerfelgebaeude/", datei: "wuerfelgebaeude.js", fn: "wuerfelgebaeude", css: "wuerfelgebaeude.css", bild: "vorschau.webp",
    w: ["Würfel", "Bauplan", "Ansichten", "Seitenansicht", "Vorderansicht", "Draufsicht", "Grundriss", "Bauen", "Stockwerke", "Raumvorstellung", "Geometrie", "Perspektive"], bq: { a: "eigen" },
    aufgaben: [{ id: "frei", t: "Frei bauen" }, { id: "seiten", t: "Ansichten von allen Seiten" }, { id: "r-plan", t: "Welcher Bauplan passt?" }, { id: "r-bauen", t: "Baue nach dem Bauplan" }, { id: "r-ansicht", t: "Von wo sieht es so aus?" }, { id: "r-zaehlen", t: "Wie viele Würfel sind es?" }, { id: "r-ansichtbau", t: "Baue nach zwei Ansichten" }],
    themen: { "mathe/wuerfelgebaeude": null, "mathe/orientierung-raum": { ansicht: "seiten" } } },
  { id: "koerper", t: "Mein Körper", ordner: "modelle/koerper/", datei: "koerper.js", fn: "koerper", css: "../zerleg/zerleg.css", bild: "vorschau.webp",
    w: ["Organe", "Skelett", "Knochen", "Gehirn", "Herz", "Lunge", "Leber", "Magen", "Darm", "Niere", "Blase", "Speiseröhre", "Luftröhre", "Schädel", "Rippen", "Wirbelsäule", "Becken", "Atmung", "Verdauung", "Anatomie"],
    bq: { a: "netz", w: "3D-Modell nach BodyParts3D (© The Database Center for Life Science) und Human Reference Atlas (HuBMAP), vereinfacht und eingefärbt", l: "CC BY 4.0", u: "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" },
    themen: { "sachunterricht/koerper-sinne": { ansicht: "organe" }, "sachunterricht/skelett-bewegung": { ansicht: "skelett" }, "sachunterricht/ernaehrung": { ansicht: "organe" } } },
  { id: "auge", t: "Auge", ordner: "modelle/auge/", datei: "auge.js", fn: "auge", css: "../zerleg/zerleg.css", bild: "vorschau.webp",
    w: ["Sinne", "Sinnesorgan", "Sehen", "Licht", "Pupille", "Iris", "Regenbogenhaut", "Hornhaut", "Linse", "Glaskörper", "Netzhaut", "Aderhaut", "Lederhaut", "Sehnerv", "Ziliarmuskel", "blinder Fleck", "Augapfel"],
    bq: { a: "netz", w: "3D-Modell nach dem Human Reference Atlas (HuBMAP), aufgeschnitten, vereinfacht und eingefärbt", l: "CC BY 4.0", u: "https://humanatlas.io/3d-reference-library" },
    themen: { "sachunterricht/koerper-sinne": null, "sachunterricht/licht-schatten": null } },
  { id: "ohr", t: "Ohr", ordner: "modelle/ohr/", datei: "ohr.js", fn: "ohr", css: "../zerleg/zerleg.css", bild: "vorschau.webp",
    w: ["Sinne", "Sinnesorgan", "Hören", "Schall", "Ohrmuschel", "Gehörgang", "Trommelfell", "Hammer", "Amboss", "Steigbügel", "Gehörknöchelchen", "Schnecke", "Hörschnecke", "Bogengänge", "Gleichgewicht", "Hörnerv", "Ohrtrompete", "Eustachische Röhre", "Außenohr", "Mittelohr", "Innenohr"],
    bq: { a: "netz", w: "3D-Modell nach OpenEar (D. Sieber, S. Andersen, M. Sørensen, P. Mikkelsen) und BodyParts3D (© The Database Center for Life Science), zusammengesetzt und bearbeitet", l: "CC BY 4.0", u: "https://zenodo.org/records/4362584" },
    themen: { "sachunterricht/koerper-sinne": null, "sachunterricht/schall": null } },
  { id: "zahn", t: "Zahn von innen", ordner: "modelle/zahn/", datei: "zahn.js", fn: "zahn", css: "../zerleg/zerleg.css", bild: "vorschau.webp",
    w: ["Zähne", "Backenzahn", "Zahnschmelz", "Zahnbein", "Zahnmark", "Zahnfleisch", "Kieferknochen", "Zahnwurzel", "Karies", "Nerv", "Gebiss"],
    bq: { a: "netz", w: "3D-Modell nach „Inside my Tooth“ von R-LAB (Sketchfab), stark bearbeitet", l: "CC BY 4.0", u: "https://sketchfab.com/3d-models/inside-my-tooth-5ebeadf0b40940ca93a4ced5cfe0abb2" },
    themen: { "sachunterricht/zaehne": null } },
  { id: "berge", t: "Berge und Karte", ordner: "modelle/berge/", datei: "berge.js", fn: "berge", css: "berge.css", bild: "vorschau.webp",
    w: ["Höhenlinien", "Höhenschichten", "Landkarte", "Kartenlesen", "Relief", "Landschaft", "Gebirge", "Mittelgebirge", "Gipfel", "Höhe", "Brocken", "Harz", "Inselsberg", "Thüringer Wald", "Wasserkuppe", "Rhön", "Satellitenbild", "Maßstab"],
    bq: { a: "netz", w: "3D-Modell. Höhen: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. Bild: enthält veränderte Copernicus-Sentinel-Daten 2018 und 2019", l: "", u: "https://registry.opendata.aws/copernicus-dem/" },
    aufgaben: [{ id: "finden", t: "Wo steht die Fahne?" }, { id: "hoeher", t: "Welcher Punkt liegt höher?" }, { id: "steil", t: "Welcher Weg ist steiler?" }, { id: "passt", t: "Welche Karte passt zum Berg?" }],
    themen: { "sachunterricht/plaene-karten": null, "sachunterricht/bundesland-lsa": { ort: "brocken" }, "sachunterricht/bundesland-th": { ort: "inselsberg" }, "sachunterricht/bundesland-he": { ort: "wasserkuppe" }, "sachunterricht/deutschland": null } },
  { id: "dampfmaschine", t: "Dampfmaschine", ordner: "modelle/dampfmaschine/", datei: "dampfmaschine.js", fn: "dampfmaschine", css: "../zerleg/zerleg.css", bild: "vorschau.webp",
    w: ["Dampf", "James Watt", "Erfindung", "Kolben", "Zylinder", "Schwungrad", "Kurbel", "Pleuelstange", "Balancier", "Kondensator", "Maschine", "Industrie"],
    bq: { a: "netz", w: "3D-Modell nach „Model of the Watt Steam Engine“ von Virtual Museums of Małopolska (Sketchfab), verkleinert und bearbeitet", l: "CC BY 4.0", u: "https://sketchfab.com/3d-models/model-of-the-watt-steam-engine-with-animation-36e57c231b6546b7bdd19bf4dba8063d" },
    themen: { "sachunterricht/erfindungen": null, "werken/motor-getriebe": null } },
  { id: "bluete", t: "Blüte", ordner: "modelle/bluete/", datei: "bluete.js", fn: "bluete", css: "../zerleg/zerleg.css", bild: "vorschau.webp",
    w: ["Pflanze", "Blume", "Blütenblatt", "Kelchblatt", "Staubblatt", "Stempel", "Narbe", "Griffel", "Fruchtknoten", "Samenanlagen", "Bestäubung", "Pollen"],
    bq: { a: "netz", w: "3D-Modell nach „Anatomy of a flower“ von arloopa (Sketchfab), in Teile zerlegt und bearbeitet", l: "CC BY 4.0", u: "https://sketchfab.com/3d-models/anatomy-of-a-flower-4ce0afd091d742e286a0de156e183d95" },
    themen: { "sachunterricht/pflanzen-wachstum": null, "sachunterricht/fruehblueher": null, "sachunterricht/insekten-bienen": null, "schulgarten/blumen-zierpflanzen": null } },
  { id: "bohne", t: "Eine Bohne wächst", ordner: "modelle/bohne/", datei: "bohne.js", fn: "bohne", css: "bohne.css", bild: "vorschau.webp",
    w: ["Pflanze", "Samen", "Keimung", "keimen", "Keimling", "Keimwurzel", "Keimblatt", "Samenschale", "Wurzel", "Stängel", "Laubblatt", "Blüte", "Hülse", "Buschbohne", "Gartenbohne", "Wachstum", "Erde", "Boden", "Lebenskreislauf"], bq: { a: "eigen" },
    themen: { "sachunterricht/pflanzen-wachstum": null, "schulgarten/aussaat-keimung": null, "schulgarten/gemueseanbau": { tag: 58 }, "schulgarten/saatgut-vermehrung": { tag: 100 } } },
];
const modell = id => LISTE.find(m => m.id === id);
const vonThema = thema => LISTE.filter(m => thema in m.themen);
const bild = m => m.ordner + m.bild;

const css = href => {
  const da = document.querySelector(`link[href="${href}"]`); if (da) return da._fertig || Promise.resolve();
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; l._fertig = new Promise(ok => { l.onload = l.onerror = ok; }); document.head.append(l); return l._fertig;
};
/* → das laufende Modell, oder null, wenn das Feld inzwischen weg ist */
async function starte(feld, m, o = {}) {
  const [mod] = await Promise.all([import(new URL(m.ordner + m.datei, document.baseURI).href), css(m.ordner + m.css)]);
  return feld.isConnected ? mod[m.fn](feld, o) : null;
}

/* Bild der Ansicht fürs Arbeitsblatt (js/fremdbild.js); ohne laufendes Modell das Vorschaubild. modell: Die Mediathek bringt damit das Modell selbst an die Tafel */
function alsFremd(m, lauf, stand) {
  const l = lauf?.lage();
  return { id: `modell:${m.id}:${l ? JSON.stringify(l) : ""}`, titel: m.t, bq: m.bq, modell: { id: m.id, stand: l || stand || null },
    hole: () => lauf ? lauf.foto() : fetch(bild(m)).then(r => { if (!r.ok) throw new Error("kein Bild"); return r.blob(); }) };
}

/* ---------- Teilen ---------- */
/* Ansicht im Link, kurz und lesbar: „ansicht:mond,az:12.5“. Das Modell prüft beim Öffnen jeden Wert selbst */
const standText = l => Object.entries(l).filter(([, v]) => ["string", "number", "boolean"].includes(typeof v) && !/[:,]/.test(v)).map(([k, v]) => `${k}:${v}`).join(",");
function standLesen(t) {
  if (!t) return null; const o = {};
  for (const x of t.slice(0, 2000).split(",")) { const i = x.indexOf(":"), v = x.slice(i + 1); if (i > 0) o[x.slice(0, i)] = v === "true" ? true : v === "false" ? false : /^-?\d+(\.\d+)?(e-?\d+)?$/.test(v) ? +v : v; }
  return o;
}
function link(m, { nur = "", stand = null } = {}) {
  const basis = /^https?:$/.test(location.protocol) ? document.baseURI : "https://einmoritz-spec.github.io/Lernplattform/grundschule/";
  return new URL("modelle/zeigen/", basis).href + "?m=" + m.id + (nur ? "&nur=" + nur : "") + (stand ? "&s=" + encodeURIComponent(standText(stand)).replace(/%3A/g, ":").replace(/%2C/g, ",") : "");
}
function teilen(m, lauf) {
  const l = m.aufgaben ? null : lauf?.lage(), wahl = [{ id: "", titel: "Ganzes Modell" }, ...(m.aufgaben || []).map(a => ({ id: a.id, titel: a.t })), ...(l ? [{ id: "ansicht", titel: "Ganzes Modell, diese Ansicht zuerst" }] : [])];
  const adresse = id => link(m, id === "ansicht" ? { stand: l } : { nur: id });
  const start = m.aufgaben ? lauf?.aufgabe?.() || "" : "";
  if (window.LernplattformTeilen?.werkzeug) return LernplattformTeilen.werkzeug({ titel: m.t + " teilen", titelSenden: m.t, akzent: "var(--akzent, #2d6cdf)", flaeche: "var(--flaeche)", start, wahl, link: async id => adresse(id) });
  prompt("Link zum Teilen:", adresse(start));
}

/* ---------- An die Tafel ---------- */
function anDieTafel(id, stand = null) {
  const neu = { modell: id, stand, quelle: location.hash };
  if (window.KL?.einst) { Object.assign(KL.einst("modell", {}), neu); KL.speichern(); }
  else try {
    const D = JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"), k = (D.klassen || []).find(x => x.id === D.aktiv), ort = k ? (k.einst ||= {}) : (D.einst ||= {});
    ort.modell = { ...(ort.modell || {}), ...neu }; localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify(D));
  } catch (e) { console.error(e); }
  location.hash = "#/klasse/modell";
}

/* ---------- Auf der Themenseite ---------- */
let laufend = [];
const aufraeumen = alles => { laufend = laufend.filter(x => { if (!alles && x.platz.isConnected) return true; x.lauf.weg(); return false; }); };
function einbau(el, thema) {
  aufraeumen(); css("css/modelle.css"); css("css/pflanzenfotos.css");
  const l = vonThema(thema);
  el.innerHTML = l.map(m => `<div class="mod" data-modell="${m.id}"><button type="button" class="mod-start"><img src="${bild(m)}" alt="" loading="lazy"><span>${IC}${esc(m.t)}</span></button><span class="bild-kn mod-kn">${Fremdbild.knoepfe(m.t, { tafel: "data-tafel", blatt: "data-blatt", text: "Diese Ansicht aufs Arbeitsblatt" })}<button type="button" class="pfo-plus" data-teilen data-tip="Teilen" aria-label="${esc(m.t)}: Teilen"><i class="z-teilen"></i></button></span></div>`).join("");
  const von = p => laufend.find(x => x.platz === p)?.lauf;
  async function oeffne(p) {
    const m = modell(p.dataset.modell), k = p.querySelector(".mod-start"); if (!k || k.disabled) return; k.disabled = true; k.classList.add("laedt");
    try {
      const feld = document.createElement("div"); feld.className = "mod-feld"; p.prepend(feld);
      const lauf = await starte(feld, m, { stand: m.themen[thema], beiRuhe: () => blattNeu(p, m, lauf) }); if (!lauf) return;
      if (lauf.fehler) throw lauf.fehler;
      laufend.push({ platz: p, lauf }); k.remove(); p.classList.add("offen");
    } catch (e) { console.error(e); p.querySelector(".mod-feld")?.remove(); k.disabled = false; k.classList.remove("laedt"); k.querySelector("span").textContent = "Das Modell lässt sich hier nicht öffnen"; }
  }
  /* andere Ansicht: Sie liegt noch nicht auf dem Blatt */
  function blattNeu(p, m, lauf) {
    const k = p.querySelector("[data-blatt]"); if (!k?.classList.contains("an") || !lauf || Fremdbild.istDrauf(alsFremd(m, lauf))) return;
    const t = document.createElement("template"); t.innerHTML = Fremdbild.knoepfe(m.t, { blatt: "data-blatt", text: "Diese Ansicht aufs Arbeitsblatt" }); k.replaceWith(t.content);
  }
  el.onclick = e => {
    const p = e.target.closest(".mod"); if (!p) return; const m = modell(p.dataset.modell), lauf = von(p); let k;
    if (e.target.closest(".mod-start")) oeffne(p);
    else if (e.target.closest("[data-teilen]")) teilen(m, lauf);
    else if (e.target.closest("[data-tafel]")) anDieTafel(m.id, lauf?.lage() || m.themen[thema]);
    else if (k = e.target.closest("[data-blatt]")) {
      const f = alsFremd(m, lauf); if (Fremdbild.istDrauf(f)) { location.hash = "#/arbeitsblatt"; return; }
      Fremdbild.knopfTut(k, async () => { await Fremdbild.aufsBlatt(f); Fremdbild.knopfDrauf(k); });
    }
  };
  return { zeige: id => { const p = el.querySelector(`[data-modell="${id}"]`); if (p) oeffne(p); } };
}
for (const n of ["hashchange", "gs-seite"]) addEventListener(n, () => setTimeout(aufraeumen, 0));

const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
window.Mediathek?.anmelden({ id: "modelle", name: "3D-Modelle", titel: "3D-Modelle", ic: IC, da: thema => vonThema(thema).length > 0,
  karten: async (thema, q) => vonThema(thema).filter(m => !q || norm(q).split(/\s+/).filter(Boolean).every(w => norm([m.t, ...m.w].join(" ")).includes(w)))
    .map(m => ({ titel: m.t, bild: bild(m), art: "3D-Modell", dunkel: true, o: { modell: m.id }, fremd: () => alsFremd(m, null, m.themen[thema]) })),
  einbau: (el, thema) => einbau(el, thema), zeige: (el, o, thema, f) => f.zeige(o.modell), still: () => laufend.forEach(x => x.lauf.halt()) });
return { LISTE, IC, modell, vonThema, bild, starte, alsFremd, anDieTafel, teilen, standLesen, einbau };
})();
