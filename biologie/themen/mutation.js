import { aussagen, begriffe } from '../helfer.js';
import { punktmutation } from '../generatoren.js';
import * as S from '../schemata.js';
import { balken, linien } from '../diagramm.js';
const M = {
  uv: linien({ titel: 'Mutierte Hefezellen nach UV-Bestrahlung', modell: true, x: 'UV-Dosis in J/m²', y: 'Mutanten je 1 Million Zellen', reihen: [['Stamm normal', [[0, 2], [10, 5], [20, 10], [30, 18], [40, 28]]], ['Stamm ohne Reparatur', [[0, 3], [10, 25], [20, 55], [30, 90], [40, 130]]]] }),
  klon: balken({ titel: 'Pflanzenhöhe zweier Klone an drei Standorten', modell: true, y: 'Höhe in cm', namen: ['Tal', 'Hang', 'Berg'], reihen: [['Klon A', [60, 45, 25]], ['Klon B', [40, 32, 18]]] }),
};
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
      { art: 'bild', ...S.genmutation, unterschrift: 'Zwei Genmutationen und ihre Folge für das Protein' },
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
        { frage: 'Welche Veränderung ist eine Modifikation?', richtig: 'Haut wird im Sommer brauner', falsch: ['Eine Base der DNA wird ausgetauscht', 'Eine Zelle hat ein Chromosom zu viel', 'Ein Stück Chromosom geht verloren'], erkl: 'Die Bräunung ist eine Reaktion auf die Umwelt, die Gene bleiben gleich.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Eine {Mutation} verändert die Erbinformation. Nur wenn sie in {Keimzellen} auftritt, kann sie an Kinder vererbt werden.', dazu: ['Modifikation', 'Hautzellen'] },
        { frage: 'Welche Maßnahmen verringern dein Risiko für Mutationen in Körperzellen?', richtig: ['Sonnenschutz benutzen', 'nicht rauchen'], falsch: ['viel Wasser trinken', 'Muskeln regelmäßig trainieren'], erkl: 'UV-Strahlung und Tabakrauch sind Mutagene.' },
        A.eine,
      ],
      mittel: [
        { frage: 'Zwei Stecklinge derselben Pflanze wachsen auf einem Berg und im Tal. Die Bergpflanze bleibt klein. Ihre Samen werden im Tal ausgesät. Was erwartest du?', richtig: 'Die Pflanzen werden normal groß.', falsch: ['Die Pflanzen bleiben klein.', 'Die Hälfte bleibt klein.', 'Die Samen keimen nicht.'] },
        { frage: 'In einem Gen wird eine Base ausgetauscht, das Protein bleibt aber gleich. Wie ist das möglich?', richtig: 'Mehrere Codons stehen für dieselbe Aminosäure.', falsch: ['Das Gen wird nicht mehr gebraucht.', 'Proteine bestehen nicht aus Aminosäuren.', 'Die Base kehrt von selbst zurück.'] },
        punktmutation(1),
        { frage: 'Ein Flamingo bekommt im Zoo ohne farbstoffhaltiges Futter nach und nach blasse Federn. Was liegt vor?', richtig: 'eine Modifikation durch die Ernährung', falsch: ['eine Punktmutation in den Federzellen', 'eine Genommutation im ganzen Tier', 'eine Mutation in den Keimzellen'], erkl: 'Die Farbe hängt von Stoffen in der Nahrung ab und kehrt bei passendem Futter zurück.' },
        { art: 'sortieren', frage: 'Vererbbar an Kinder oder nicht?', gruppen: { 'kann vererbt werden': ['Mutation in einer Spermienzelle', 'Mutation in einer Eizelle'], 'wird nicht vererbt': ['Mutation in einer Hautzelle', 'im Training gewachsene Muskeln'] } },
        { art: 'zahl', frage: 'Bei einer Bakterienart trägt im Mittel eine von 100 000 Zellen eine neue Mutation in einem bestimmten Gen. Wie viele solche Zellen erwartest du unter 3 000 000 Zellen?', wert: 30, einheit: 'Zellen', tol: 0.001, weg: ['3 000 000 : 100 000 = 30'] },
        A.mehrere,
      ],
      schwer: [
        { frage: 'Welche Punktmutation verändert ein Protein meist am stärksten?', richtig: 'Eine Base geht am Anfang des Gens verloren.', falsch: ['Die letzte Base eines Codons wird getauscht.', 'Eine Base in einem nicht abgelesenen Abschnitt wird getauscht.', 'Eine Base wird durch dieselbe ersetzt.'] },
        { art: 'offen', frage: 'Bei Himalayakaninchen sind Ohren, Pfoten und Nase schwarz, der Rest weiß. Rasiert man eine Stelle am Rücken und kühlt sie, wächst dort schwarzes Fell nach. Erkläre.', muster: 'Das Enzym für den schwarzen Farbstoff arbeitet nur bei niedriger Temperatur. Ohren, Pfoten und Nase sind kühler. Kühlt man den Rücken, wird das Enzym auch dort wirksam. Die Gene sind überall gleich, die Temperatur bestimmt die Ausprägung. Das ist eine Modifikation.' },
        { art: 'offen', frage: 'Warum steigt das Krebsrisiko mit dem Alter stark an?', muster: 'Für Krebs müssen sich in einer Zelle meist mehrere Mutationen ansammeln. Das braucht Zeit. Mit jedem Jahr kommen Zellteilungen und Kontakte mit Mutagenen hinzu. Außerdem lassen Reparatur und Immunabwehr im Alter nach.' },
        punktmutation(2),
        { frage: 'In eineiigen Zwillingen unterscheidet sich nach vielen Jahren die Hautfarbe: Einer arbeitet draußen, einer im Büro. Was lässt sich folgern?', richtig: 'Die Umwelt prägt das Merkmal mit.', falsch: ['Die Gene bestimmen das Merkmal gar nicht.', 'Einer hat in den Keimzellen eine Mutation.', 'Beide waren von Geburt an genetisch verschieden.'], erkl: 'Bei nahezu gleichen Genen geht der Unterschied auf die Umwelt zurück, die Gene legen nur den Bereich fest.' },
        { frage: 'In einer Hautzelle ist durch UV-Strahlung eine Mutation entstanden. Welche Aussagen sind richtig?', richtig: ['Tochterzellen der Hautzelle können sie tragen.', 'Die Zelle kann viele UV-Schäden der DNA reparieren.'], falsch: ['Die Mutation gelangt in die Spermienzellen.', 'Jede solche Mutation führt sofort zu Krebs.'], erkl: 'Somatische Mutationen werden nur an Tochterzellen weitergegeben, und für Krebs braucht es meist mehrere.' },
        { art: 'offen', frage: 'Nach einer Behandlung von Gerstenkörnern mit Röntgenstrahlung wachsen einige Pflanzen kleiner. Plane einen Versuch, der zeigt, ob eine Mutation oder eine Modifikation vorliegt.', muster: 'Man sammelt Samen der kleinen Pflanzen und der normalen Pflanzen. Beide Gruppen zieht man unter gleichen Bedingungen an, also gleiche Erde, Licht, Wasser und Temperatur. Bleiben die Nachkommen der kleinen Pflanzen klein, ist das Merkmal erblich und spricht für eine Mutation. Werden sie normal groß, lag eine Modifikation vor.', punkte: ['Nachkommen untersuchen', 'gleiche Bedingungen mit Kontrolle', 'Deutung beider Ergebnisse'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Wie verändert sich die Zahl der Mutanten mit steigender UV-Dosis?', richtig: 'Sie nimmt bei beiden Stämmen zu.', falsch: ['Sie nimmt bei beiden Stämmen ab.', 'Sie steigt nur beim normalen Stamm.', 'Sie bleibt bei beiden Stämmen gleich.'], erkl: 'Beide Kurven steigen an.', bild: M.uv },
        { art: 'zahl', frage: 'Lies ab: Wie viele Mutanten je 1 Million Zellen hat der Stamm ohne Reparatur bei 20 J/m²?', wert: 55, einheit: '', tol: 0.0364, weg: ['Die obere Kurve hat bei 20 J/m² den Wert 55.'], bild: M.uv },
        { frage: 'An welchem Standort werden beide Klone am höchsten?', richtig: 'im Tal', falsch: ['am Hang', 'auf dem Berg', 'überall gleich'], erkl: 'Im Tal erreichen Klon A 60 cm und Klon B 40 cm.', bild: M.klon },
      ],
      mittel: [
        { art: 'zahl', frage: 'Um wie viele Mutanten je 1 Million Zellen liegt der Stamm ohne Reparatur bei 40 J/m² über dem normalen Stamm?', wert: 102, einheit: '', tol: 0.0294, weg: ['130 − 28 = 102'], bild: M.uv },
        { frage: 'Warum gibt es auch ohne Bestrahlung einige Mutanten?', richtig: 'Mutationen entstehen auch spontan.', falsch: ['Die Zellen wollen sich anpassen.', 'Die Hefe wird erst beim Zählen verändert.', 'Reparatur erzeugt stets neue Gene.'], erkl: 'Auch ohne Mutagen passieren zum Beispiel beim Kopieren der DNA einzelne Fehler.', bild: M.uv },
        { frage: 'Worauf beruht der Höhenunterschied von Klon A zwischen Tal und Berg?', richtig: 'auf den verschiedenen Umweltbedingungen', falsch: ['auf verschiedenen Genen der Teilstücke', 'auf einer Mutation bei jedem Umpflanzen', 'auf der Vererbung der Höhe über Samen'], erkl: 'Die Pflanzen eines Klons haben dieselben Gene, nur der Standort ist verschieden.', bild: M.klon },
      ],
      schwer: [
        { frage: 'Welche Folgerung ist durch den Vergleich der beiden Stämme begründet?', richtig: 'Reparatur beseitigt viele UV-Schäden.', falsch: ['Reparatur verhindert jede UV-Mutation.', 'Ohne Reparatur wirkt UV gar nicht.', 'UV schaltet die Reparatur gezielt ein.'], erkl: 'Mit Reparatur entstehen bei gleicher Dosis deutlich weniger, aber nicht gar keine Mutanten.', bild: M.uv },
        { art: 'offen', frage: 'Erkläre mit dem Diagramm, was man unter der Reaktionsnorm versteht und warum beide Klone verschiedene haben.', muster: 'Die Reaktionsnorm ist der erblich festgelegte Bereich, in dem die Umwelt ein Merkmal verändern kann. Klon A erreicht an den drei Standorten 25 bis 60 cm, Klon B 18 bis 40 cm. Da beide an denselben Orten wuchsen, beruht der Unterschied zwischen den Klonen auf ihren Genen.', punkte: ['erblich festgelegter Bereich', 'Werte beider Klone', 'gleiche Standorte, verschiedene Gene'], bild: M.klon },
        { frage: 'Jemand pflanzt Klon A auf den Berg und Klon B ins Tal und findet 25 cm und 40 cm. Er folgert: „B hat die besseren Wachstumsgene.“ Was ist der Fehler?', richtig: 'Gene und Standort wurden zugleich verändert.', falsch: ['Es wurde nur ein Klon untersucht.', 'Die Höhe ist gar nicht von Genen abhängig.', 'Klone dürfen nicht verglichen werden.'], erkl: 'Bei gleichem Standort ist Klon A stets höher, der Vergleich braucht gleiche Bedingungen.', bild: M.klon },
      ] },
  ],
};
