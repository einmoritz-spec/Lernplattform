import { aussagen, begriffe } from '../helfer.js';
import { punktmutation } from '../generatoren.js';
const B = begriffe([
  ['Mutation', 'bleibende Veränderung der Erbinformation'],
  ['Modifikation', 'nicht erbliche, umweltbedingte Veränderung des Phänotyps'],
  ['Mutagen', 'Einfluss, der die Mutationsrate erhöht'],
  ['Punktmutation', 'Veränderung einer einzelnen Base'],
  ['Genommutation', 'Veränderung der Chromosomenzahl'],
  ['Reaktionsnorm', 'erblich festgelegter Bereich, in dem ein Merkmal schwanken kann'],
  ['somatisch', 'die Körperzellen betreffend'],
  ['Metastase', 'Tochtergeschwulst eines bösartigen Tumors'],
]);
const A = aussagen([
  'Trisomie 21 ist eine Genommutation.',
  'Modifikationen werden nicht vererbt.',
  'UV-Strahlung ist ein Mutagen.',
  'Mutationen in Hautzellen werden nicht an Kinder weitergegeben.',
  'Krebs entsteht meist durch mehrere Mutationen in einer Zelle.',
], [
  ['Mutationen sind immer schädlich.', 'Viele sind neutral, einige wenige nützen. Ohne Mutationen gäbe es keine Evolution.'],
  ['Giraffen bekamen lange Hälse, weil sie sich streckten.', 'Durch Gebrauch verändert sich nicht das Erbgut. Es überlebten häufiger Tiere, die zufällig längere Hälse geerbt hatten.'],
  ['Trainierte Muskeln werden an die Kinder vererbt.', 'Das ist eine Modifikation, die Gene bleiben gleich.'],
  ['Lebewesen mutieren gezielt, wenn sich die Umwelt ändert.', 'Mutationen geschehen zufällig. Erst die Auslese bestimmt, was sich hält.'],
]);
export default {
  einstieg: 'Sonnenbräune vererbt sich nicht. Ein Sonnenbrand kann trotzdem das Erbgut einer Hautzelle verändern.',
  abschnitte: [
    { titel: 'Mutationen verändern das Erbgut', teile: [
      'Eine **Mutation** ist eine bleibende, ungerichtete Veränderung der Erbinformation.',
      { art: 'tabelle', kopf: ['Typ', 'Was sich ändert', 'Beispiel'], zeilen: [['**Punktmutation** (Genmutation)', 'eine Base wird ausgetauscht, eingefügt oder entfernt', 'Sichelzellkrankheit'], ['**Chromosomenmutation**', 'ein Stück eines Chromosoms fehlt, ist doppelt oder versetzt', 'Katzenschrei-Syndrom'], ['**Genommutation**', 'Zahl der Chromosomen ist verändert', 'Trisomie 21']] },
      '**Mutagene** erhöhen die Häufigkeit: UV-Strahlung, Röntgenstrahlung, Tabakrauch, manche Chemikalien. Viele Mutationen haben keine Folgen, weil die Zelle sie repariert oder das Protein gleich bleibt. Manche schaden, sehr wenige nützen.',
      'Nur Mutationen in **Keimzellen** werden an Kinder vererbt. Mutationen in Körperzellen (**somatisch**) nicht.',
      { art: 'merke', text: 'Mutationen entstehen zufällig. Sie sind die Quelle neuer Allele.' },
    ] },
    { titel: 'Modifikation: Die Umwelt wirkt', teile: [
      'Eine **Modifikation** ist eine Veränderung des Phänotyps durch die Umwelt. Die Gene bleiben gleich. Sie wird nicht vererbt. Die Gene legen den Bereich fest, in dem sich ein Merkmal ändern kann (**Reaktionsnorm**).',
      { art: 'tabelle', kopf: ['Fließende Modifikation', 'Umschlagende Modifikation'], zeilen: [['viele Übergänge', 'nur zwei Formen'], ['Größe von Buchenblättern, Hautbräune', 'Blütenfarbe der Chinesischen Primel: unter 30 °C rot, darüber weiß']] },
      { art: 'tabelle', kopf: ['Merkmal', 'Mutation', 'Modifikation'], zeilen: [['Genotyp', 'verändert', 'unverändert'], ['erblich', 'ja, wenn in Keimzellen', 'nein'], ['Ursache', 'Zufall, Mutagene', 'Umwelt wie Licht, Nahrung']] },
    ] },
    { titel: 'Krebs', teile: [
      'Zellen teilen sich nur auf Signale hin. Gene regeln das wie Gas und Bremse. Häufen sich in einer Zelle mehrere Mutationen in diesen Genen, teilt sie sich ungebremst. Ein **bösartiger Tumor** wächst in Nachbargewebe ein und kann Tochtergeschwülste (**Metastasen**) bilden. Risiken sind Rauchen, UV-Strahlung, Alkohol, Übergewicht, manche Viren und das Alter. Einige Menschen erben eine **Veranlagung**. Die HPV-Impfung schützt vor Gebärmutterhalskrebs.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Mutationen sind immer schädlich.', richtig: 'Viele sind neutral, einige wenige nützen. Ohne Mutationen gäbe es keine Evolution.' },
      { art: 'irrtum', falsch: 'Giraffen bekamen lange Hälse, weil sie sich streckten.', richtig: 'Durch Gebrauch verändert sich nicht das Erbgut. Es überlebten häufiger Tiere, die zufällig längere Hälse geerbt hatten.' },
    ] },
  ],
  versuche: [
    { titel: 'Wie verschieden sind Blätter eines Baumes?', frage: 'Wie verteilen sich die Blattlängen an einem Baum?', material: ['100 Blätter eines einzigen Baumes', 'Lineal', 'Tabelle'], schritte: ['Miss die Länge jedes Blattes ohne Stiel.', 'Teile die Werte in Klassen von 1 cm ein und zähle.', 'Zeichne ein Säulendiagramm.', 'Berechne den Mittelwert.', 'Vergleiche Blätter von der Sonnen- und der Schattenseite.'], beobachtung: 'Mittlere Längen sind am häufigsten, sehr kurze und sehr lange selten. Das Diagramm hat ungefähr die Form einer Glocke.', auswertung: ['Alle Blätter haben dieselben Gene. Licht, Wasser und Lage am Zweig beeinflussen die Größe. Es ist eine fließende Modifikation.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Mutationen entstehen zufällig. Sie sind die Quelle neuer Allele.'] }] },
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
        { art: 'sortieren', frage: 'Mutation oder Modifikation?', gruppen: { Mutation: ['Albino-Amsel', 'Trisomie 21', 'Sichelzellkrankheit'], Modifikation: ['Sonnenbräune', 'kräftige Muskeln durch Training'] } },
        { art: 'zuordnen', frage: 'Welcher Mutationstyp?', paare: [['eine Base ausgetauscht', 'Punktmutation'], ['Stück eines Chromosoms fehlt', 'Chromosomenmutation'], ['ein Chromosom zu viel', 'Genommutation']] },
        { frage: 'Welche Einflüsse sind Mutagene?', richtig: ['UV-Strahlung', 'Tabakrauch', 'Röntgenstrahlung'], falsch: ['Sauerstoffmangel beim Tauchen', 'laute Musik'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Zwei Stecklinge derselben Pflanze wachsen auf einem Berg und im Tal. Die Bergpflanze bleibt klein. Ihre Samen werden im Tal ausgesät. Was erwartest du?', richtig: 'Die Pflanzen werden normal groß.', falsch: ['Die Pflanzen bleiben klein.', 'Die Hälfte bleibt klein.', 'Die Samen keimen nicht.'] },
        { frage: 'In einem Gen wird eine Base ausgetauscht, das Protein bleibt aber gleich. Wie ist das möglich?', richtig: 'Mehrere Codons stehen für dieselbe Aminosäure.', falsch: ['Das Gen wird nicht mehr gebraucht.', 'Proteine bestehen nicht aus Aminosäuren.', 'Die Base kehrt von selbst zurück.'] },
        punktmutation(1),
        A.mehrere,
      ],
      schwer: [
        { frage: 'Welche Punktmutation verändert ein Protein meist am stärksten?', richtig: 'Eine Base geht am Anfang des Gens verloren.', falsch: ['Die letzte Base eines Codons wird getauscht.', 'Eine Base in einem nicht abgelesenen Abschnitt wird getauscht.', 'Eine Base wird durch dieselbe ersetzt.'] },
        { art: 'offen', frage: 'Bei Himalayakaninchen sind Ohren, Pfoten und Nase schwarz, der Rest weiß. Rasiert man eine Stelle am Rücken und kühlt sie, wächst dort schwarzes Fell nach. Erkläre.', muster: 'Das Enzym für den schwarzen Farbstoff arbeitet nur bei niedriger Temperatur. Ohren, Pfoten und Nase sind kühler. Kühlt man den Rücken, wird das Enzym auch dort wirksam. Die Gene sind überall gleich, die Temperatur bestimmt die Ausprägung. Das ist eine Modifikation.' },
        { art: 'offen', frage: 'Warum steigt das Krebsrisiko mit dem Alter stark an?', muster: 'Für Krebs müssen sich in einer Zelle meist mehrere Mutationen ansammeln. Das braucht Zeit. Mit jedem Jahr kommen Zellteilungen und Kontakte mit Mutagenen hinzu. Außerdem lassen Reparatur und Immunabwehr im Alter nach.' },
        punktmutation(2),
        A.berichtige,
      ] },
  ],
};
