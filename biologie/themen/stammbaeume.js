import { aussagen, begriffe, bild } from '../helfer.js';
import { uhr } from '../generatoren.js';
import * as S from '../schemata.js';
import { tabelle } from '../diagramm.js';
const M = {
  merk: tabelle({ titel: 'Merkmale von vier Wirbeltieren', kopf: ['Tier', 'Kiefer', 'vier Beine', 'Fell'], zeilen: [['Neunauge', 'nein', 'nein', 'nein'], ['Forelle', 'ja', 'nein', 'nein'], ['Frosch', 'ja', 'ja', 'nein'], ['Maus', 'ja', 'ja', 'ja']] }),
  seq: tabelle({ titel: 'Kurzer DNA-Abschnitt von vier Arten', modell: true, kopf: ['Art', 'Basenfolge'], zeilen: [['P', 'ATGCCGTAGC'], ['Q', 'ATGCCGTAGT'], ['R', 'ATTTCGTAGA'], ['S', 'GTATCGCAAT']] }),
};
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
        { frage: 'Wie heißt ein in einer Linie neu entstandenes Merkmal?', richtig: 'apomorph', falsch: ['plesiomorph', 'analog', 'monophyletisch'], erkl: 'Plesiomorphe Merkmale stammen dagegen schon von einem fernen Vorfahren.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Ähnlichkeit durch gemeinsame Abstammung heißt {Homologie}. Ähnlichkeit durch gleiche Funktion ohne gemeinsamen Ursprung heißt {Analogie}.', dazu: ['Divergenz', 'Synapomorphie'] },
        { frage: 'Welche Daten eignen sich für molekulare Stammbäume?', richtig: ['Basenfolgen der DNA', 'Aminosäurefolgen von Proteinen', 'Basenfolgen der ribosomalen RNA'], falsch: ['die Körpermasse der Tiere', 'die Farbe des Fells'], erkl: 'Sequenzen liefern viele erbliche Merkmale, die sich Position für Position vergleichen lassen.' },
        A.eine,
      ],
      mittel: [
        uhr(1),
        { art: 'zuordnen', frage: 'Unterschiede zum Menschen in Cytochrom c. Welche Art passt?', paare: [['0', 'Schimpanse'], ['etwa 10', 'Hund'], ['etwa 13', 'Huhn'], ['über 40', 'Hefe']] },
        { frage: 'Dornen des Kaktus und Dornen der Euphorbie in Afrika sehen gleich aus. Die Pflanzenfamilien sind nicht nah verwandt. Das ist', richtig: 'Konvergenz', falsch: ['Divergenz', 'Homologie durch nahe Verwandtschaft', 'Gendrift'] },
        { frage: 'Seehunde und Pinguine haben beide flossenartige Vorderglieder. Wie ist die Flossenform zu deuten?', richtig: 'als Anpassung durch Konvergenz', falsch: ['als Erbe eines flossentragenden Vorfahren', 'als Zeichen für sehr nahe Verwandtschaft', 'als Ergebnis von Gendrift in beiden Gruppen'], erkl: 'Säugetier und Vogel entwickelten die Flossenform unabhängig beim Leben im Wasser.' },
        { art: 'zahl', frage: 'Zwei Arten unterscheiden sich in 36 Basen eines Gens. In jeder Linie ändern sich 3 Basen je Million Jahre. Vor wie vielen Millionen Jahren trennten sie sich?', wert: 6, einheit: 'Millionen Jahre', tol: 0.001, weg: ['Beide Linien zusammen: 2 · 3 = 6 Basen je Million Jahre', '36 : 6 = 6'] },
        { frage: 'Welche Gruppen sind monophyletisch?', richtig: ['Säugetiere', 'Vögel', 'Vögel zusammen mit Krokodilen'], falsch: ['Kriechtiere ohne die Vögel', 'alle gleichwarmen Tiere'], erkl: 'Eine monophyletische Gruppe enthält einen Vorfahren mit allen Nachkommen. Gleichwarmheit entstand bei Vögeln und Säugern unabhängig.' },
        A.mehrere,
      ],
      schwer: [
        uhr(2),
        { art: 'offen', frage: 'Vogel- und Fledermausflügel: Erkläre, in welcher Hinsicht sie homolog und in welcher sie analog sind.', muster: 'Als Vordergliedmaßen sind sie homolog: Oberarm, Unterarm, Handwurzel, Mittelhand und Finger gehen auf den gemeinsamen Vorfahren zurück. Als Flügel sind sie analog: Die Flugfähigkeit entstand unabhängig. Beim Vogel bilden Federn die Fläche, bei der Fledermaus eine Flughaut zwischen verlängerten Fingern.' },
        { frage: 'Zwei Methoden liefern verschiedene Stammbäume: Der Körperbau gruppiert Art X mit Art Y, viele Gene gruppieren X mit Z. Was ist am plausibelsten?', richtig: 'X und Y ähneln sich durch Konvergenz, X ist näher mit Z verwandt.', falsch: ['X und Y sind näher verwandt, weil Gene nichts über Abstammung sagen.', 'X und Z ähneln sich durch Konvergenz in allen untersuchten Genen.', 'X stammt von Y ab und hat seine Gene später von Z übernommen.'], erkl: 'Dass viele unabhängige Gene zufällig gleich irreführen, ist wenig wahrscheinlich. Ähnlicher Bau entsteht leicht durch gleiche Selektion.' },
        { frage: 'Ein Gen für ein lebenswichtiges Protein zeigt viel weniger Unterschiede als ein Abschnitt ohne bekannte Funktion. Warum?', richtig: 'Die meisten Änderungen im Gen schaden und werden durch Selektion entfernt.', falsch: ['Im Gen treten wegen seiner Bedeutung grundsätzlich keine Mutationen auf.', 'Im Abschnitt ohne Funktion wirkt eine besonders starke Selektion.', 'Das Gen ist erst viel später als der funktionslose Abschnitt entstanden.'], erkl: 'Mutationen geschehen in beiden Bereichen. Im wichtigen Gen setzen sich nur wenige durch.' },
        { art: 'offen', frage: 'Eidechse und Mensch haben an den Vordergliedmaßen denselben Grundbauplan mit fünf Fingern, auch Walflossen enthalten diese Knochen. Begründe mit den Homologiekriterien, dass Flosse und Menschenarm homolog sind.', muster: 'Nach dem Kriterium der Lage entsprechen Oberarmknochen, Elle, Speiche, Handwurzel und Finger in ihrer Anordnung einander. Das Kriterium der Stetigkeit ist erfüllt, weil fossile Zwischenformen von Walvorfahren mit Beinen zur Flosse vermitteln und auch die Embryonalentwicklung ähnlich verläuft. Viele übereinstimmende Einzelheiten stützen dies. Unterschiede in Form und Funktion sind durch Divergenz entstanden.', punkte: ['Lage', 'Stetigkeit', 'spezifische Qualität', 'Divergenz'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welches Merkmal haben Forelle, Frosch und Maus gemeinsam?', richtig: 'Kiefer', falsch: ['vier Beine', 'Fell', 'keines davon'], erkl: 'Nur die Spalte Kiefer enthält bei allen drei Tieren ein Ja.', bild: M.merk },
        { art: 'zahl', frage: 'An wie vielen Stellen unterscheiden sich die Abschnitte von P und Q?', wert: 1, einheit: 'Stellen', tol: 0.001, weg: ['Nur die letzte Base ist verschieden.'], bild: M.seq },
        { frage: 'Welche Art ist nach diesem Abschnitt am nächsten mit P verwandt?', richtig: 'Art Q', falsch: ['Art R', 'Art S', 'Art R und S'], erkl: 'Q weicht an nur einer Stelle von P ab.', bild: M.seq },
      ],
      mittel: [
        { frage: 'Welche zwei Tiere sind nach diesen Merkmalen am nächsten verwandt?', richtig: 'Frosch und Maus', falsch: ['Forelle und Frosch', 'Neunauge und Forelle', 'Forelle und Maus'], erkl: 'Vier Beine sind ein gemeinsames abgeleitetes Merkmal nur dieser beiden.', bild: M.merk },
        { art: 'reihenfolge', frage: 'Ordne die Tiere so, wie sie sich im Stammbaum nacheinander abzweigen.', folge: ['Neunauge', 'Forelle', 'Frosch und Maus', 'innerhalb dieser Gruppe entsteht Fell'], bild: M.merk },
        { art: 'zahl', frage: 'An wie vielen Stellen unterscheiden sich die Abschnitte von P und R?', wert: 3, einheit: 'Stellen', tol: 0.001, weg: ['Die Unterschiede liegen an der dritten, vierten und zehnten Base.'], bild: M.seq },
      ],
      schwer: [
        { frage: 'Warum eignet sich das Fehlen von Fell nicht, um Neunauge, Forelle und Frosch zu einer Gruppe zu vereinen?', richtig: 'Es ist ein ursprünglicher Zustand und belegt keine eigene Abstammung.', falsch: ['Es ist ein abgeleiteter Zustand, der nur bei Wassertieren vorkommt.', 'Es ist ein analoges Merkmal, das durch Fressfeinde entstanden ist.', 'Es lässt sich bei Fossilien grundsätzlich nicht feststellen.'], erkl: 'Nur gemeinsame abgeleitete Merkmale begründen eine monophyletische Gruppe.', bild: M.merk },
        { frage: 'P und Q trennten sich vor 2 Millionen Jahren. Die Uhr gilt für alle Linien gleich. Wann etwa trennte sich R von P?', richtig: 'vor etwa 6 Millionen Jahren', falsch: ['vor etwa 2 Millionen Jahren', 'vor etwa 3 Millionen Jahren', 'vor etwa 12 Millionen Jahren'], erkl: 'Ein Unterschied entspricht 2 Millionen Jahren Trennung. P und R haben drei Unterschiede.', bild: M.seq },
        { art: 'offen', frage: 'Beurteile, wie sicher ein Stammbaum ist, der nur auf diesem Abschnitt beruht, und schlage Verbesserungen vor.', muster: 'Zehn Basen sind sehr wenig, schon eine einzelne zufällige Mutation oder eine Rückmutation verändert das Ergebnis. Gleiche Basen können auch unabhängig entstanden sein. Sicherer wird der Stammbaum mit langen Sequenzen, mehreren unabhängigen Genen und mehreren Individuen je Art. Ergänzend vergleicht man mit Fossilien und Körperbau.', punkte: ['zu kurze Sequenz', 'Rückmutationen und Zufall', 'mehrere Gene', 'weitere Belege'], bild: M.seq },
      ] },
  ],
};
