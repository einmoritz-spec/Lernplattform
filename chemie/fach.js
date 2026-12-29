// Chemie Gymnasium, Themen nach dem Fachlehrplan Sachsen-Anhalt (Stand 01.08.2022), siehe docs/LEHRPLAN.md. Gerüst: gemeinsam/nawi/ANLEITUNG.md
import { arten } from './js/arten.js';
import { anmelden } from './js/tastatur.js';
if (typeof document !== 'undefined') { anmelden(); document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="${new URL('./css/module.css', import.meta.url).href}">`); }
const t = (id, stufe, bereich, titel, inhalte, stichworte = '', ea = false) => ({ id, stufe, bereich, titel, inhalte, stichworte, ea, laden: () => import(`./themen/${id}.js`) });
// Module der Chemie: export function zeige(el, einstellungen), geben eine Aufräumfunktion zurück
const modul = (n) => () => import(`./js/module/${n}.js`).then((m) => ({ default: (el, e) => m.zeige(el, e?.opt || {}) }));
const NAMEN = ['periodensystem', 'schalenmodell', 'teilchen', 'molekuele', 'ausgleichen', 'gitter', 'ionenbildung', 'energie', 'elektrolyse-wasser', 'titration', 'kohlenstoff', 'homolog', 'destillation', 'gleichgewicht', 'ammoniak', 'orbitale', 'galvanisch', 'stoss', 'mechanismus', 'rechner'];

export default {
  id: 'chemie', name: 'Chemie', farbe: '#c2410c', klasse: 7,
  stufen: [{ id: '7-8', titel: '7/8', klassen: [7, 8] }, { id: '9', titel: '9', klassen: [9] }, { id: '10', titel: '10', klassen: [10] }, { id: '11-12', titel: '11/12', klassen: [11, 12] }],
  bereiche: [
    { id: 'stoffe', titel: 'Stoffe und Teilchen', farbe: '#7c3aed' },
    { id: 'reaktionen', titel: 'Chemische Reaktionen', farbe: '#c2410c' },
    { id: 'energie', titel: 'Energie und Gleichgewicht', farbe: '#b45309' },
    { id: 'salze', titel: 'Säuren, Basen, Salze', farbe: '#0f766e' },
    { id: 'elektro', titel: 'Elektrochemie', farbe: '#1d4ed8' },
    { id: 'organik', titel: 'Organische Chemie', farbe: '#15803d' },
  ],
  themen: [
    t('stoffe', '7-8', 'stoffe', 'Stoffe und ihre Eigenschaften', 'Reinstoffe, Gemische, Dichte, Steckbrief', 'homogen heterogen löslichkeit schmelztemperatur'),
    t('labor', '7-8', 'stoffe', 'Arbeiten im Labor', 'Geräte, Gasbrenner, Sicherheit, Protokoll', 'gefahrstoffe ghs piktogramme'),
    t('teilchenmodell', '7-8', 'stoffe', 'Teilchenmodell', 'Fest, flüssig, gasförmig und Diffusion', 'aggregatzustand schmelzen sieden'),
    t('trennen', '7-8', 'stoffe', 'Stoffgemische trennen', 'Filtrieren, Destillieren, Chromatografie', 'eindampfen extrahieren'),
    t('metalle', '7-8', 'stoffe', 'Metalle', 'Eigenschaften, edel und unedel, Legierungen', 'lithium kupfer eisen gold'),
    t('atombau', '7-8', 'stoffe', 'Atombau und Periodensystem', 'Kern, Hülle, Perioden und Gruppen', 'proton neutron elektron schalen pse isotop'),
    t('metallbindung', '7-8', 'stoffe', 'Metallbindung', 'Atomrümpfe, Elektronengas, Leitfähigkeit', 'metallgitter'),
    t('luft', '7-8', 'reaktionen', 'Luft', 'Zusammensetzung, Sauerstoff, Schadstoffe', 'stickstoff glimmspanprobe feinstaub'),
    t('oxidation', '7-8', 'reaktionen', 'Chemische Reaktion und Oxidation', 'Neue Stoffe, Energie, Oxide, Feuer', 'exotherm endotherm verbrennung aktivierungsenergie löschen'),
    t('formeln', '7-8', 'reaktionen', 'Formeln und Reaktionsgleichungen', 'Moleküle, Wertigkeit, Ausgleichen', 'massenerhaltung reaktionsgleichung'),
    t('stoffmenge', '7-8', 'reaktionen', 'Stoffmenge und molare Masse', 'Das Mol und Rechnen mit Gleichungen', 'mol avogadro stöchiometrie'),
    t('wasser', '7-8', 'stoffe', 'Wasser und Atombindung', 'Elektronenpaare, polare Moleküle, Dipol', 'elektronegativität wasserstoffbrücken löslichkeit'),
    t('wasserstoff', '7-8', 'reaktionen', 'Wasserstoff und Reaktionswärme', 'Wasser zerlegen und bilden, Energieträger', 'elektrolyse knallgasprobe grüner wasserstoff'),
    t('ionen', '7-8', 'salze', 'Ionen', 'Ionenbildung, Kochsalz lösen, Leitfähigkeit', 'kation anion hydrathülle natriumchlorid'),
    t('saeuren', '7-8', 'salze', 'Säuren', 'Wasserstoff-Ionen, Schwefelsäure, saurer Regen', 'arrhenius indikator salzsäure'),
    t('basen', '7-8', 'salze', 'Basen und pH-Wert', 'Metallhydroxide, Laugen, pH-Skala', 'natronlauge kalkwasser hydroxid'),
    t('neutralisation', '7-8', 'salze', 'Neutralisation und Salze', 'Säure und Base reagieren, Ionengitter', 'ionenbindung salzformeln'),
    t('salzbildung', '7-8', 'salze', 'Salzbildung und Reaktionsgeschwindigkeit', 'Metalle, Oxide, Carbonate und Säuren', 'ionengleichung zerteilungsgrad'),
    t('nachweise', '7-8', 'salze', 'Ionen und Gase nachweisen', 'Chlorid, Sulfat, Carbonat, Kohlenstoffdioxid', 'fällung niederschlag silbernitrat bariumchlorid kalkwasser'),

    t('kohlenstoff', '9', 'stoffe', 'Diamant, Graphit, Nanotubes', 'Kohlenstoff in vielen Formen', 'modifikation fulleren graphen atomgitter'),
    t('kohlenstoffoxide', '9', 'reaktionen', 'Kohlenstoffoxide und Klima', 'Verbrennung, Kohlenstoffmonooxid, Treibhauseffekt', 'kohlenstoffkreislauf co2'),
    t('alkane', '9', 'organik', 'Alkane', 'Homologe Reihe, Isomerie, Siedetemperaturen', 'methan van der waals nomenklatur'),
    t('erdoel', '9', 'organik', 'Erdöl und Erdgas', 'Entstehung, Destillation, Cracken', 'fraktionen benzin raffinerie octanzahl'),
    t('alkene', '9', 'organik', 'Alkene und Alkine', 'Mehrfachbindung, Addition, Eliminierung', 'ethen ethin bromwasser substitution'),
    t('alkanole', '9', 'organik', 'Alkanole', 'Hydroxygruppe, Ethanol, Gärung', 'alkohol methanol glycerin'),
    t('alkansaeuren', '9', 'organik', 'Vom Alkohol zur Säure', 'Ethanal, Ethansäure, Aldehydnachweis', 'essigsäure carboxygruppe fehling tollens aldehyd'),
    t('ester', '9', 'organik', 'Ester und Fette', 'Veresterung, Aromastoffe, Fettsäuren', 'seife hydrolyse ungesättigt'),

    t('ammoniak', '10', 'salze', 'Ammoniak', 'Molekülbau, Protonenübergang, umkehrbare Reaktion', 'epa modell lewis freies elektronenpaar'),
    t('ammoniumsalze', '10', 'salze', 'Ammoniumsalze und Dünger', 'Stickstoffkreislauf, Düngung, Nachweis', 'nitrat eutrophierung'),
    t('stoechiometrie', '10', 'reaktionen', 'Rechnen mit Volumen und Konzentration', 'Molares Volumen, Gehalt, Ausbeute', 'stoffmengenkonzentration avogadro maßlösung'),
    t('redox', '10', 'reaktionen', 'Redoxreaktionen', 'Elektronenübergang, Oxidationszahlen', 'reduktion oxidationsmittel'),
    t('katalyse', '10', 'reaktionen', 'Katalyse', 'Aktivierungsenergie senken, Abgase reinigen', 'enzym katalysator adblue scr'),
    t('technik', '10', 'reaktionen', 'Eisen und Ammoniak herstellen', 'Hochofen und Haber-Bosch-Verfahren', 'stahl roheisen großtechnik'),
    t('aminosaeuren', '10', 'organik', 'Aminosäuren und Eiweiße', 'Zwitterion, Chiralität, Peptidbindung', 'protein spiegelbild denaturierung'),

    t('konfiguration', '11-12', 'stoffe', 'Elektronenkonfiguration', 'Orbitale, Hund, Pauli, Ionen der Nebengruppen', 'quantenzahl orbital'),
    t('enthalpie', '11-12', 'energie', 'Reaktionsenergie und Enthalpie', 'Kalorimetrie, Bildungsenthalpie, Satz von Hess', 'heizwert thermochemie brennwert'),
    t('entropie', '11-12', 'energie', 'Entropie und freie Enthalpie', 'Wann läuft eine Reaktion ab?', 'gibbs helmholtz freiwillig', true),
    t('geschwindigkeit', '11-12', 'energie', 'Reaktionsgeschwindigkeit', 'Stoßtheorie, Temperatur, Konzentration', 'rgt regel katalysator kinetik'),
    t('gleichgewicht', '11-12', 'energie', 'Chemisches Gleichgewicht', 'Massenwirkungsgesetz, Le Chatelier', 'gleichgewichtskonstante prinzip vom zwang'),
    t('loeslichkeit', '11-12', 'energie', 'Löslichkeitsgleichgewicht', 'Löslichkeitsprodukt und Fällung', 'gesättigte lösung kl', true),
    t('saeure-base', '11-12', 'salze', 'Säure-Base-Reaktionen nach Brönsted', 'Protonenübergang, pKs, pH-Berechnung', 'autoprotolyse ampholyt oxonium'),
    t('puffer', '11-12', 'salze', 'Puffer', 'Henderson-Hasselbalch, Blut', 'hydrogencarbonat', true),
    t('titration', '11-12', 'salze', 'Säure-Base-Titration', 'Titrationskurven, Äquivalenzpunkt, Indikator', 'maßanalyse'),
    t('galvanisch', '11-12', 'elektro', 'Galvanische Zellen', 'Spannungsreihe, Zellspannung, Nernst', 'daniell element standardpotential'),
    t('elektrolyse', '11-12', 'elektro', 'Elektrolyse', 'Zersetzungsspannung, Chlor, Kupfer reinigen', 'faraday überspannung'),
    t('spannungsquellen', '11-12', 'elektro', 'Akkus, Brennstoffzellen, Korrosion', 'Bleiakku, Lithium-Ionen, Rostschutz', 'batterie zink luft opferanode'),
    t('mechanismen', '11-12', 'organik', 'Reaktionsmechanismen', 'Radikalische Substitution, elektrophile Addition', 'homolytisch heterolytisch nucleophil'),
    t('oxidierbarkeit', '11-12', 'organik', 'Alkanole und Carbonylverbindungen', 'Primär, sekundär, tertiär, Oxidation', 'aldehyd keton induktiver effekt'),
    t('kunststoffe', '11-12', 'organik', 'Kunststoffe', 'Polymerisation, Eigenschaften, Recycling', 'pe pvc thermoplast duroplast elastomer'),
    t('aromaten', '11-12', 'organik', 'Benzol und Aromaten', 'Mesomerie, elektrophile Substitution', 'delokalisiert phenol', true),
  ],
  module: Object.fromEntries(NAMEN.map((n) => [n, modul(n)])),
  werkzeuge: [
    { id: 'rechner', titel: 'Formelrechner', text: 'Molare Masse, Ausgleichen, Umsatz berechnen', laden: modul('rechner') },
    { id: 'periodensystem', titel: 'Periodensystem', text: 'Alle 118 Elemente mit Daten', laden: modul('periodensystem') },
    { id: 'molekuele', titel: 'Moleküle ansehen', text: 'Kugeln, Struktur und Winkel', laden: modul('molekuele') },
    { id: 'ausgleichen', titel: 'Gleichungen ausgleichen', text: 'Mit Teilchenbild und Zählhilfe', laden: modul('ausgleichen') },
  ],
  arten,
};
