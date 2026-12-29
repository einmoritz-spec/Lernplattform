import { aussagen, begriffe, bild } from '../helfer.js';
import { uhr } from '../generatoren.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Homologie', 'Ähnlichkeit durch gemeinsame Abstammung'],
  ['Analogie', 'Ähnlichkeit durch gleiche Funktion ohne gemeinsamen Ursprung'],
  ['Konvergenz', 'unabhängige Entwicklung ähnlicher Merkmale'],
  ['Divergenz', 'Auseinanderentwicklung aus einem gemeinsamen Ursprung'],
  ['apomorph', 'abgeleitet, in dieser Linie neu entstanden'],
  ['plesiomorph', 'ursprünglich, vom fernen Vorfahren übernommen'],
  ['Synapomorphie', 'gemeinsames abgeleitetes Merkmal einer Gruppe'],
  ['monophyletisch', 'umfasst einen Vorfahren und alle seine Nachkommen'],
  ['molekulare Uhr', 'Schätzung von Trennungszeiten aus der Zahl der Mutationen'],
]);
const A = aussagen([
  'Der Arm des Menschen und der Vogelflügel sind als Vordergliedmaßen homolog.',
  'Analoge Merkmale entstehen durch Konvergenz.',
  'Vögel sind mit Krokodilen näher verwandt als Eidechsen es sind.',
  'Wenige Unterschiede in der DNA sprechen für nahe Verwandtschaft.',
  'Das Fell ist ein abgeleitetes Merkmal der Säugetiere.',
], [
  ['Der Mensch stammt vom Schimpansen ab.', 'Beide haben einen gemeinsamen Vorfahren, der vor etwa 6 bis 7 Millionen Jahren lebte.'],
  ['Lebewesen, die sich ähnlich sehen, sind eng verwandt.', 'Hai und Delfin sehen ähnlich aus, das beruht auf Konvergenz.'],
  ['Die Wirbelsäule zeigt, dass Hund und Katze näher verwandt sind als Hund und Forelle.', 'Sie ist bei allen drei vorhanden, also ursprünglich. Aussagekräftig ist zum Beispiel das Raubtiergebiss mit Brechschere.'],
  ['Arten an der rechten Seite eines Stammbaums sind höher entwickelt.', 'Die Äste lassen sich drehen. Alle heutigen Arten haben gleich lange Evolution hinter sich.'],
]);
export default {
  einstieg: 'Das Nilpferd ist mit dem Wal näher verwandt als mit dem Schwein.',
  abschnitte: [
    { titel: 'Homologie und Analogie', teile: [
      { art: 'tabelle', kopf: ['**Homologie**', '**Analogie**'], zeilen: [['gleicher Ursprung', 'gleiche Funktion, verschiedener Ursprung'], ['entsteht durch **Divergenz**', 'entsteht durch **Konvergenz**'], ['Arm des Menschen, Flosse des Wals', 'Grabbein der Maulwurfsgrille und des Maulwurfs'], ['belegt Verwandtschaft', 'belegt ähnliche Umweltbedingungen']] },
      bild('homologie', 'Vordergliedmaßen verschiedener Wirbeltiere'),
      '**Homologiekriterien:** Kriterium der **Lage** (gleiche Anordnung im Bauplan), der **Stetigkeit** (Zwischenformen verbinden), der **spezifischen Qualität** (viele gleiche Einzelheiten).',
    ] },
    { titel: 'Stammbäume lesen', teile: [
      { art: 'bild', ...S.kladogramm, unterschrift: 'Stammbaum einiger Wirbeltiere mit neu erworbenen Merkmalen' },
      { art: 'liste', punkte: ['**Ursprüngliches Merkmal** (plesiomorph): schon beim fernen Vorfahren vorhanden.', '**Abgeleitetes Merkmal** (apomorph): in dieser Linie neu entstanden.', '**Monophyletische Gruppe:** ein Vorfahr mit allen Nachkommen. Nur gemeinsame abgeleitete Merkmale (**Synapomorphien**) begründen sie.'] },
      'Kriechtiere ohne Vögel sind keine monophyletische Gruppe, denn Krokodile sind mit Vögeln näher verwandt als mit Eidechsen.',
      { art: 'merke', text: 'Verwandtschaft zeigt sich an gemeinsamen abgeleiteten Merkmalen, nicht an bloßer Ähnlichkeit.' },
    ] },
    { titel: 'Molekulare Belege', teile: [
      { art: 'tabelle', kopf: ['Verfahren', 'Aussage'], zeilen: [['Vergleich von Aminosäuren (Cytochrom c)', 'je weniger Unterschiede, desto näher verwandt'], ['DNA-Sequenzen', 'sehr genau, viele Merkmale'], ['Präzipitintest (historisch)', 'Ähnlichkeit von Proteinen im Serum']] },
      '**Molekulare Uhr:** Neutrale Mutationen sammeln sich in einem Gen ungefähr gleichmäßig an. Aus der Zahl der Unterschiede lässt sich die Zeit seit der Trennung schätzen. Geeicht wird mit datierten Fossilien.',
      { art: 'beispiel', aufgabe: 'Zwei Arten unterscheiden sich in 24 Basen. In jeder Linie ändern sich etwa 2 Basen in einer Million Jahren. Wann trennten sie sich?', schritte: ['Beide Linien sammeln Mutationen: 2 · 2 = 4 pro Million Jahre', '24 : 4 = 6', 'vor etwa 6 Millionen Jahren'] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der Mensch stammt vom Schimpansen ab.', richtig: 'Beide haben einen gemeinsamen Vorfahren, der vor etwa 6 bis 7 Millionen Jahren lebte.' },
      { art: 'irrtum', falsch: 'Lebewesen, die sich ähnlich sehen, sind eng verwandt.', richtig: 'Hai und Delfin sehen ähnlich aus, das beruht auf Konvergenz.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Verwandtschaft zeigt sich an gemeinsamen abgeleiteten Merkmalen, nicht an bloßer Ähnlichkeit.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe', text: 'Fachwörter kennen und erklären.',
      leicht: [
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Homolog oder analog?', gruppen: { homolog: ['Arm und Walflosse', 'Vogelflügel und Vorderbein des Pferdes'], analog: ['Flügel von Vogel und Libelle', 'Flosse von Hai und Delfin'] } },
        { art: 'zuordnen', frage: 'Welches Homologiekriterium?', paare: [['gleiche Stelle im Bauplan', 'Lage'], ['Zwischenformen vorhanden', 'Stetigkeit'], ['viele gleiche Einzelheiten', 'spezifische Qualität']] },
        { frage: 'Was belegt eine nahe Verwandtschaft?', richtig: 'gemeinsame abgeleitete Merkmale', falsch: ['gleiche Körpergröße', 'gleicher Lebensraum', 'gleiche Nahrung'] },
        A.eine,
      ],
      mittel: [
        uhr(1),
        { art: 'zuordnen', frage: 'Unterschiede zum Menschen in Cytochrom c. Welche Art passt?', paare: [['0', 'Schimpanse'], ['etwa 10', 'Hund'], ['etwa 13', 'Huhn'], ['über 40', 'Hefe']] },
        { frage: 'Dornen des Kaktus und Dornen der Euphorbie in Afrika sehen gleich aus. Die Pflanzenfamilien sind nicht nah verwandt. Das ist', richtig: 'Konvergenz', falsch: ['Divergenz', 'Homologie durch nahe Verwandtschaft', 'Gendrift'] },
        A.mehrere,
      ],
      schwer: [
        uhr(2),
        { art: 'offen', frage: 'Vogel- und Fledermausflügel: Erkläre, in welcher Hinsicht sie homolog und in welcher sie analog sind.', muster: 'Als Vordergliedmaßen sind sie homolog: Oberarm, Unterarm, Handwurzel, Mittelhand und Finger gehen auf den gemeinsamen Vorfahren zurück. Als Flügel sind sie analog: Die Flugfähigkeit entstand unabhängig. Beim Vogel bilden Federn die Fläche, bei der Fledermaus eine Flughaut zwischen verlängerten Fingern.' },
        A.berichtige,
      ] },
  ],
};
