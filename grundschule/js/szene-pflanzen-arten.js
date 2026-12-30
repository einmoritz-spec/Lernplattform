/* Pflanzen der Startseite: Arten und Zustände, reine Daten. Gebraucht von js/szene-pflanzen.js und tools/pflanze3d/bilder.js.
   n Name · t [Blüte von, bis] als Monat.Tag · h Höhe in cm · m Größe des Trupps · vor/nach Tage Austrieb und Fruchtstand
   wo: „wald“ nur Wald mit Lichtung, „strand“ nur Küste, „schilf“ nur Schilflandschaft (setzt js/szene-schilf.js selbst) · wald: true wächst auch im Wald, duene auch an der Küste, schilf auch im Schilf · pilz: keine Pflanze
   ort: nass (am Wasser), wald (bei den Bäumen), hoch (hinten), duene, farn/pilz/klein/busch (Lichtung), sonst Wiese · uhr: [auf, zu] in Winterzeit oder „sonne“
   Die Kennungen nicht umbenennen, daran hängen Funde in der Sammlung.
   Aussehen: js/pflanzen3d/<id>.js. Daraus rechnet tools/pflanze3d/bilder.js die kleinen Bilder bilder/pflanzen/<id>.webp, eines je Zustand aus STUFEN. */
globalThis.SzArten = (() => {
"use strict";
const ART = {
  schneegloeckchen: { n: "Schneeglöckchen", l: "Galanthus nivalis", wo: "beides", t: [1.25, 3.18], h: 15, m: [5, 9], vor: 16, nach: 8, ort: "wald", oft: 1, wald: true },
  winterling: { n: "Winterling", l: "Eranthis hyemalis", wo: "beides", t: [2.02, 3.12], h: 9, m: [6, 11], vor: 10, nach: 10, ort: "wald", uhr: "sonne" },
  maerzenbecher: { n: "Märzenbecher", l: "Leucojum vernum", wo: "beides", t: [2.22, 4.06], h: 20, m: [4, 7], vor: 14, nach: 8, ort: "nass", wald: true },
  krokus: { n: "Krokus", l: "Crocus", wo: "beides", t: [2.16, 4.04], h: 11, m: [6, 10], vor: 10, nach: 6, uhr: "sonne" },
  huflattich: { n: "Huflattich", l: "Tussilago farfara", wo: "beides", t: [3.01, 4.18], h: 13, m: [4, 8], vor: 8, nach: 14, uhr: [7, 16] },
  veilchen: { n: "März-Veilchen", l: "Viola odorata", wo: "beides", t: [3.08, 4.22], h: 8, m: [5, 9], vor: 9, nach: 6, ort: "wald", wald: true },
  leberbluemchen: { n: "Leberblümchen", l: "Hepatica nobilis", wo: "beides", t: [3.05, 4.25], h: 10, m: [5, 8], vor: 10, nach: 8, ort: "wald", uhr: "sonne", wald: true },
  buschwindroeschen: { n: "Buschwindröschen", l: "Anemone nemorosa", wo: "beides", t: [3.20, 5.01], h: 16, m: [7, 12], vor: 10, nach: 8, ort: "wald", uhr: "sonne", oft: 1, wald: true },
  scharbockskraut: { n: "Scharbockskraut", l: "Ficaria verna", wo: "beides", t: [3.12, 5.02], h: 9, m: [6, 10], vor: 10, nach: 6, ort: "nass", uhr: "sonne", wald: true },
  osterglocke: { n: "Osterglocke", l: "Narcissus pseudonarcissus", wo: "beides", t: [3.16, 4.24], h: 32, m: [4, 7], vor: 14, nach: 8 },
  schluesselblume: { n: "Schlüsselblume", l: "Primula veris", wo: "beides", t: [4.01, 5.16], h: 18, m: [3, 6], vor: 12, nach: 12 },
  traubenhyazinthe: { n: "Traubenhyazinthe", l: "Muscari", wo: "beides", t: [4.02, 5.08], h: 15, m: [5, 9], vor: 10, nach: 8 },
  schachbrettblume: { n: "Schachbrettblume", l: "Fritillaria meleagris", wo: "beides", t: [4.08, 5.12], h: 24, m: [4, 7], vor: 12, nach: 6, ort: "nass" },
  loewenzahn: { n: "Löwenzahn", l: "Taraxacum officinale", wo: "beides", t: [4.06, 5.31], h: 20, m: [4, 8], vor: 9, nach: 12, uhr: [6, 17], oft: 1 },
  gaensebluemchen: { n: "Gänseblümchen", l: "Bellis perennis", wo: "beides", t: [3.01, 11.12], h: 9, m: [6, 12], vor: 7, nach: 3, uhr: "sonne", dauer: 34, oft: 1 },
  wiesenschaumkraut: { n: "Wiesen-Schaumkraut", l: "Cardamine pratensis", wo: "beides", t: [4.16, 5.28], h: 34, m: [5, 9], vor: 12, nach: 8, ort: "nass" },
  sumpfdotterblume: { n: "Sumpfdotterblume", l: "Caltha palustris", wo: "beides", t: [4.01, 5.30], h: 24, m: [2, 4], vor: 12, nach: 8, ort: "nass", schilf: true },
  vergissmeinnicht: { n: "Sumpf-Vergissmeinnicht", l: "Myosotis scorpioides", wo: "beides", t: [5.05, 7.08], h: 24, m: [4, 7], vor: 12, nach: 5, ort: "nass", schilf: true },
  hahnenfuss: { n: "Scharfer Hahnenfuß", l: "Ranunculus acris", wo: "beides", t: [5.06, 7.10], h: 55, m: [4, 8], vor: 14, nach: 6 },
  lichtnelke: { n: "Kuckucks-Lichtnelke", l: "Silene flos-cuculi", wo: "beides", t: [5.12, 7.14], h: 50, m: [4, 7], vor: 14, nach: 6, ort: "nass" },
  schwertlilie: { n: "Sumpf-Schwertlilie", l: "Iris pseudacorus", wo: "beides", t: [5.20, 6.28], h: 85, m: [2, 4], vor: 20, nach: 25, ort: "nass", schilf: true },
  margerite: { n: "Margerite", l: "Leucanthemum vulgare", wo: "beides", t: [5.22, 9.08], h: 48, m: [4, 8], vor: 14, nach: 6, dauer: 40, oft: 1 },
  klatschmohn: { n: "Klatschmohn", l: "Papaver rhoeas", wo: "beides", t: [5.24, 7.28], h: 55, m: [4, 7], vor: 14, nach: 14, uhr: [5, 18], oft: 1 },
  kornblume: { n: "Kornblume", l: "Centaurea cyanus", wo: "beides", t: [6.02, 8.30], h: 58, m: [5, 8], vor: 14, nach: 6 },
  wiesensalbei: { n: "Wiesen-Salbei", l: "Salvia pratensis", wo: "beides", t: [5.16, 7.26], h: 48, m: [4, 7], vor: 14, nach: 8 },
  glockenblume: { n: "Wiesen-Glockenblume", l: "Campanula patula", wo: "beides", t: [5.28, 8.10], h: 45, m: [4, 7], vor: 14, nach: 6 },
  rotklee: { n: "Rotklee", l: "Trifolium pratense", wo: "beides", t: [5.18, 10.10], h: 26, m: [5, 9], vor: 12, nach: 8, dauer: 36 },
  schafgarbe: { n: "Schafgarbe", l: "Achillea millefolium", wo: "beides", t: [6.12, 10.20], h: 48, m: [3, 6], vor: 16, nach: 40, dauer: 45, oft: 1 },
  moehre: { n: "Wilde Möhre", l: "Daucus carota", wo: "beides", t: [6.18, 9.26], h: 70, m: [3, 6], vor: 16, nach: 45, dauer: 45, ort: "hoch" },
  wegwarte: { n: "Wegwarte", l: "Cichorium intybus", wo: "beides", t: [7.02, 10.08], h: 75, m: [3, 5], vor: 16, nach: 14, dauer: 45, uhr: [5, 14] },
  blutweiderich: { n: "Blutweiderich", l: "Lythrum salicaria", wo: "beides", t: [6.26, 9.12], h: 95, m: [4, 7], vor: 18, nach: 30, dauer: 45, ort: "nass", schilf: true },
  koenigskerze: { n: "Königskerze", l: "Verbascum densiflorum", wo: "beides", t: [7.02, 9.14], h: 140, m: [1, 3], vor: 22, nach: 60, ort: "hoch", dauer: 50 },
  nachtkerze: { n: "Nachtkerze", l: "Oenothera biennis", wo: "beides", t: [6.18, 9.24], h: 95, m: [2, 4], vor: 18, nach: 40, dauer: 45, ort: "hoch", uhr: [20, 6], duene: 1 },
  karde: { n: "Wilde Karde", l: "Dipsacus fullonum", wo: "beides", t: [7.12, 8.30], h: 125, m: [2, 4], vor: 24, nach: 175, ort: "hoch", oft: 1 },
  sonnenblume: { n: "Sonnenblume", l: "Helianthus annuus", wo: "beides", t: [7.26, 10.04], h: 165, m: [1, 3], vor: 30, nach: 12, ort: "hoch", dauer: 45 },
  rainfarn: { n: "Rainfarn", l: "Tanacetum vulgare", wo: "beides", t: [7.12, 10.04], h: 80, m: [4, 6], vor: 18, nach: 50, dauer: 45, ort: "hoch" },
  heidekraut: { n: "Besenheide", l: "Calluna vulgaris", wo: "beides", t: [8.06, 10.18], h: 30, m: [4, 7], vor: 14, nach: 70, wald: true },
  herbstzeitlose: { n: "Herbstzeitlose", l: "Colchicum autumnale", wo: "beides", t: [8.24, 10.16], h: 14, m: [5, 9], vor: 5, nach: 4, ort: "nass", dauer: 26, oft: 1 },
  herbstaster: { n: "Herbstaster", l: "Symphyotrichum novi-belgii", wo: "beides", t: [9.02, 11.06], h: 60, m: [2, 4], vor: 16, nach: 10, uhr: "sonne" },
  hundsrose: { n: "Hundsrose", l: "Rosa canina", wo: "beides", t: [6.01, 6.28], h: 120, m: [1, 1], vor: 25, nach: 235, ort: "hoch", oft: 1, wald: true },
  rohrkolben: { n: "Rohrkolben", l: "Typha latifolia", wo: "beides", t: [6.25, 8.10], h: 150, m: [3, 5], vor: 25, nach: 215, ort: "nass", oft: 1, schilf: true },
  christrose: { n: "Christrose", l: "Helleborus niger", wo: "beides", t: [12.01, 2.26], h: 22, m: [2, 4], vor: 12, nach: 5, ort: "wald", dauer: 70, oft: 1 },
  fliegenpilz: { n: "Fliegenpilz", l: "Amanita muscaria", wo: "beides", t: [9.12, 11.08], h: 15, m: [2, 4], vor: 6, nach: 4, ort: "wald", dauer: 16, wald: true, pilz: true },
  stranddistel: { n: "Stranddistel", l: "Eryngium maritimum", wo: "strand", t: [6.22, 9.22], h: 40, m: [3, 5], vor: 18, nach: 25, ort: "duene", dauer: 60, oft: 1 },
  grasnelke: { n: "Strand-Grasnelke", l: "Armeria maritima", wo: "strand", t: [5.14, 9.06], h: 18, m: [3, 6], vor: 14, nach: 20, ort: "salz", dauer: 60, oft: 1 },
  strandroggen: { n: "Strandroggen", l: "Leymus arenarius", wo: "strand", t: [6.05, 8.10], h: 105, m: [3, 5], vor: 40, nach: 70, ort: "duene", oft: 1 },
  meersenf: { n: "Europäischer Meersenf", l: "Cakile maritima", wo: "strand", t: [6.25, 10.15], h: 30, m: [2, 4], vor: 22, nach: 16, dauer: 60, ort: "fuss", oft: 1 },
  strandflieder: { n: "Strandflieder", l: "Limonium vulgare", wo: "strand", t: [7.24, 9.24], h: 32, m: [3, 6], vor: 24, nach: 40, ort: "salz", oft: 1 },
  queller: { n: "Queller", l: "Salicornia europaea", wo: "strand", t: [8.01, 10.25], h: 22, m: [7, 12], vor: 80, nach: 16, ort: "watt", oft: 1 },
  strandaster: { n: "Strandaster", l: "Tripolium pannonicum", wo: "strand", t: [8.05, 10.12], h: 55, m: [2, 4], vor: 30, nach: 24, dauer: 50, ort: "salz" },
  sanddorn: { n: "Sanddorn", l: "Hippophae rhamnoides", wo: "strand", t: [8.18, 12.20], h: 165, m: [1, 2], vor: 135, nach: 68, ort: "busch", oft: 1, strauch: 1 },
  kartoffelrose: { n: "Kartoffelrose", l: "Rosa rugosa", wo: "strand", t: [6.02, 9.08], h: 95, m: [1, 2], vor: 45, nach: 62, ort: "busch", oft: 1, strauch: 1 },
  waldmeister: { n: "Waldmeister", l: "Galium odoratum", wo: "wald", t: [4.25, 6.10], h: 22, m: [6, 10], vor: 20, nach: 20, ort: "klein", oft: 1 },
  baerlauch: { n: "Bärlauch", l: "Allium ursinum", wo: "wald", t: [4.05, 5.31], h: 35, m: [6, 11], vor: 35, nach: 20, ort: "wald", oft: 1 },
  maigloeckchen: { n: "Maiglöckchen", l: "Convallaria majalis", wo: "wald", t: [5.01, 6.05], h: 24, m: [4, 8], vor: 25, nach: 95, ort: "wald", oft: 1 },
  lerchensporn: { n: "Hohler Lerchensporn", l: "Corydalis cava", wo: "wald", t: [3.15, 5.05], h: 24, m: [4, 8], vor: 16, nach: 18, ort: "klein", oft: 1 },
  waldsauerklee: { n: "Waldsauerklee", l: "Oxalis acetosella", wo: "wald", t: [4.01, 5.31], h: 11, m: [5, 9], vor: 15, nach: 14, ort: "klein", uhr: "sonne", oft: 1 },
  weisswurz: { n: "Vielblütige Weißwurz", l: "Polygonatum multiflorum", wo: "wald", t: [5.01, 6.10], h: 58, m: [2, 4], vor: 25, nach: 90, ort: "wald", oft: 1 },
  fingerhut: { n: "Roter Fingerhut", l: "Digitalis purpurea", wo: "wald", t: [6.10, 8.20], h: 110, m: [1, 4], vor: 30, nach: 45, ort: "hoch", oft: 1 },
  weidenroeschen: { n: "Schmalblättriges Weidenröschen", l: "Epilobium angustifolium", wo: "wald", t: [7.01, 8.25], h: 125, m: [3, 6], vor: 35, nach: 55, ort: "hoch", oft: 1 },
  tuerkenbund: { n: "Türkenbund-Lilie", l: "Lilium martagon", wo: "wald", t: [6.10, 7.31], h: 88, m: [1, 2], vor: 30, nach: 45, ort: "hoch" },
  aronstab: { n: "Gefleckter Aronstab", l: "Arum maculatum", wo: "wald", t: [4.15, 5.25], h: 32, m: [1, 3], vor: 30, nach: 110, ort: "wald" },
  walderdbeere: { n: "Wald-Erdbeere", l: "Fragaria vesca", wo: "wald", t: [5.01, 6.15], h: 17, m: [3, 6], vor: 20, nach: 45, ort: "klein", oft: 1 },
  heidelbeere: { n: "Heidelbeere", l: "Vaccinium myrtillus", wo: "wald", t: [5.01, 6.05], h: 40, m: [1, 2], vor: 25, nach: 105, ort: "busch", strauch: 1, oft: 1 },
  himbeere: { n: "Himbeere", l: "Rubus idaeus", wo: "wald", t: [5.20, 6.20], h: 125, m: [1, 2], vor: 40, nach: 85, ort: "busch", strauch: 1, oft: 1 },
  wurmfarn: { n: "Echter Wurmfarn", l: "Dryopteris filix-mas", wo: "wald", t: [5.08, 11.15], h: 95, m: [1, 2], vor: 32, nach: 100, ort: "farn", oft: 1, staffel: 8 },
  adlerfarn: { n: "Adlerfarn", l: "Pteridium aquilinum", wo: "wald", t: [5.25, 10.20], h: 135, m: [1, 3], vor: 30, nach: 110, ort: "farn", oft: 1, staffel: 10 },
  waldschachtelhalm: { n: "Wald-Schachtelhalm", l: "Equisetum sylvaticum", wo: "wald", t: [4.20, 9.30], h: 48, m: [3, 6], vor: 20, nach: 30, ort: "farn", staffel: 10 },
  frauenhaarmoos: { n: "Schönes Frauenhaarmoos", l: "Polytrichum formosum", wo: "wald", t: [3.01, 12.10], h: 8, m: [2, 4], vor: 10, nach: 60, ort: "klein", oft: 1, staffel: 5 },
  steinpilz: { n: "Steinpilz", l: "Boletus edulis", wo: "wald", pilz: true, t: [7.01, 10.31], h: 16, m: [1, 3], vor: 7, nach: 5, dauer: 16 },
  pfifferling: { n: "Echter Pfifferling", l: "Cantharellus cibarius", wo: "wald", pilz: true, t: [6.15, 10.31], h: 8, m: [3, 6], vor: 7, nach: 5, dauer: 20, oft: 1 },
  parasol: { n: "Parasol (Riesenschirmling)", l: "Macrolepiota procera", wo: "wald", pilz: true, t: [7.15, 10.31], h: 32, m: [1, 2], vor: 7, nach: 5, dauer: 14 },
  stockschwaemmchen: { n: "Stockschwämmchen", l: "Kuehneromyces mutabilis", wo: "wald", pilz: true, t: [5.01, 11.20], h: 12, m: [1, 2], vor: 8, nach: 5, dauer: 18 },
  schilfrohr: { n: "Schilfrohr", l: "Phragmites australis", wo: "schilf", t: [7.25, 9.30], h: 240, m: [1, 3], vor: 90, nach: 150 },
  seerose: { n: "Weiße Seerose", l: "Nymphaea alba", wo: "schilf", t: [6.01, 9.10], h: 9, m: [3, 6], vor: 45, nach: 40, uhr: "sonne" },
  teichrose: { n: "Gelbe Teichrose", l: "Nuphar lutea", wo: "schilf", t: [6.01, 9.10], h: 11, m: [3, 6], vor: 45, nach: 50 },
  wasserlinse: { n: "Kleine Wasserlinse", l: "Lemna minor", wo: "schilf", t: [5.15, 10.31], h: 1, m: [6, 12], vor: 30, nach: 30 },
  froschbiss: { n: "Froschbiss", l: "Hydrocharis morsus-ranae", wo: "schilf", t: [7.01, 9.05], h: 4.5, m: [4, 8], vor: 45, nach: 60 },
  wasserknoeterich: { n: "Wasser-Knöterich", l: "Persicaria amphibia", wo: "schilf", t: [7.01, 9.20], h: 12, m: [3, 5], vor: 45, nach: 50 },
  teichbinse: { n: "Gewöhnliche Teichbinse", l: "Schoenoplectus lacustris", wo: "schilf", t: [6.05, 8.15], h: 180, m: [1, 2], vor: 55, nach: 180 },
  schmalrohrkolben: { n: "Schmalblättriger Rohrkolben", l: "Typha angustifolia", wo: "schilf", t: [7.01, 8.15], h: 200, m: [1, 2], vor: 70, nach: 200 },
  schwanenblume: { n: "Schwanenblume", l: "Butomus umbellatus", wo: "schilf", t: [6.20, 9.05], h: 105, m: [1, 3], vor: 60, nach: 60 },
  pfeilkraut: { n: "Gewöhnliches Pfeilkraut", l: "Sagittaria sagittifolia", wo: "schilf", t: [6.20, 9.05], h: 65, m: [2, 4], vor: 45, nach: 60 },
  froschloeffel: { n: "Gewöhnlicher Froschlöffel", l: "Alisma plantago-aquatica", wo: "schilf", t: [6.25, 9.15], h: 80, m: [1, 3], vor: 60, nach: 150 },
  zaunwinde: { n: "Echte Zaunwinde", l: "Calystegia sepium", wo: "schilf", t: [6.25, 9.20], h: 150, m: [1, 2], vor: 50, nach: 60 }
};
/* Zustände, für die es Bilder gibt: q wie in den Datenblättern (g Wuchs, b Blüte offen, auf zur Tageszeit, v verblüht, s Frucht, leer Pusteblume) */
const STUFEN = { a: { g: .4, b: 0 }, t: { g: .75, b: 0 }, k: { b: 0 }, h: { b: .45 }, o: {}, z: { auf: 0 }, v: { b: .6, v: .8 }, f: { b: 0, v: 1, s: .3 }, r: { b: 0, v: 1, s: .75 }, y: { b: 0, v: 1, s: .75, leer: .5 }, x: { b: 0, v: 1, s: .75, leer: 1 } };
const stufen = id => ["a", "t", "k", "h", "o", ...(ART[id].uhr ? ["z"] : []), "v", "f", "r", ...(id === "loewenzahn" ? ["y", "x"] : [])];
/* Welcher Zustand zeigt die Pflanze am besten */
const stufe = (id, { g, b, v, s }, auf = 1, leer = 0) => s > .1 ? id === "loewenzahn" && leer > .2 ? leer > .75 ? "x" : "y" : s < .5 ? "f" : "r" : g < .55 ? "a" : g < .93 ? "t" : v > .4 ? "v" : b < .2 ? "k" : ART[id].uhr && auf < .3 ? "z" : b * auf < .7 ? "h" : "o";
/* Monat, in dem der Zustand vorkommt: Beeren färben sich danach */
const monat = (id, k) => { const a = ART[id], T = x => Math.floor(x) * 30.4 + Math.round(x * 100) % 100, von = T(a.t[0]), bis = T(a.t[1]) + (a.t[1] < a.t[0] ? 365 : 0), q = STUFEN[k], d = q.s ? bis + q.s * a.nach : k === "v" ? bis - 3 : k === "o" || k === "z" ? (von + bis) / 2 : k === "a" ? von - a.vor * .6 : von; return (Math.floor((d - 1) / 30.4) - 1 + 24) % 12 + 1; };
return { ART, STUFEN, stufen, stufe, monat };
})();
