import { aussagen, begriffe } from '../helfer.js';
import { punktmutation } from '../generatoren.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  seq: tabelle({ titel: 'mRNA-Ausschnitte eines Gens: normales Allel und vier Varianten', modell: true, kopf: ['Allel', 'mRNA', 'Aminosäuren'], zeilen: [['normal', 'GAA UGG CUC', 'Glu Trp Leu'], ['A', 'GAG UGG CUC', 'Glu Trp Leu'], ['B', 'GAA UGA CUC', 'Glu Stopp'], ['C', 'GUA UGG CUC', 'Val Trp Leu'], ['D', 'GAA UGG UCG', 'Glu Trp Ser']] }),
  uv: linien({ titel: 'Zellkulturen mit und ohne UV-Bestrahlung', modell: true, x: 'Zeit nach Versuchsbeginn in h', y: 'Zellzahl (Start = 100)', reihen: [['p53 intakt, ohne UV', [[0, 100], [12, 140], [24, 200], [48, 390], [72, 750]]], ['p53 intakt, mit UV', [[0, 100], [12, 90], [24, 80], [48, 110], [72, 170]]], ['p53 defekt, mit UV', [[0, 100], [12, 125], [24, 175], [48, 320], [72, 590]]]] }),
};
const B = begriffe([
  ['Genmutation', 'Veränderung der Basenfolge eines Gens'],
  ['Translokation', 'Verlagerung eines Stücks auf ein anderes Chromosom'],
  ['Inversion', 'gedrehter Einbau eines Chromosomenstücks'],
  ['Polyploidie', 'Vervielfachung ganzer Chromosomensätze'],
  ['Modifikation', 'umweltbedingte, nicht erbliche Veränderung des Phänotyps'],
  ['Onkogen', 'verändertes Gen, das die Zellteilung dauernd antreibt'],
  ['Tumorsuppressorgen', 'Gen, dessen Produkt die Zellteilung bremst'],
  ['Metastase', 'Tochtergeschwulst an anderer Stelle im Körper'],
  ['Apoptose', 'programmierter Zelltod'],
]);
const A = aussagen([
  'Eine Deletion von drei Basen erhält das Leseraster.',
  'Das Protein p53 kann den Zelltod auslösen.',
  'Weizen ist polyploid.',
  'Mutationen in Körperzellen werden nicht an Kinder vererbt.',
  'Krebs entsteht meist durch mehrere Mutationen.',
], [
  ['Jede Mutation ist schädlich.', 'Viele sind neutral, manche nützlich. Sie sind Rohstoff der Evolution.'],
  ['Krebs wird immer vererbt.', 'Nur etwa 5 bis 10 Prozent der Fälle beruhen auf einer geerbten Veranlagung. Die meisten Mutationen entstehen im Lauf des Lebens.'],
  ['Eine missense-Mutation erzeugt ein Stoppcodon.', 'Das ist eine nonsense-Mutation. Missense führt zu einer anderen Aminosäure.'],
  ['Bodybuilding verändert die Gene der Kinder.', 'Trainierte Muskeln sind eine Modifikation und werden nicht vererbt.'],
]);
export default {
  einstieg: 'Jede deiner Zellen erleidet täglich Tausende DNA-Schäden. Fast alle werden repariert.',
  abschnitte: [
    { titel: 'Mutationstypen', teile: [
      { art: 'tabelle', kopf: ['Typ', 'Art', 'Folge'], zeilen: [['**Genmutation**', 'Substitution: stumm', 'gleiche Aminosäure'], ['', 'Substitution: missense', 'andere Aminosäure, zum Beispiel Sichelzellanämie'], ['', 'Substitution: nonsense', 'Stoppcodon, verkürztes Protein'], ['', 'Insertion, Deletion', 'Leseraster verschiebt sich, wenn nicht durch 3 teilbar'], ['**Chromosomenmutation**', 'Deletion, Duplikation, Inversion, Translokation', 'Stücke fehlen, sind doppelt, gedreht oder versetzt'], ['**Genommutation**', 'Aneuploidie, Polyploidie', 'einzelne Chromosomen oder ganze Sätze zu viel oder zu wenig']] },
      { art: 'bild', ...S.chromosomenmutation, unterschrift: 'Vier Arten der Chromosomenmutation' },
      '**Modifikation** ist keine Mutation: Umweltbedingte Unterschiede im Phänotyp ohne Änderung der Gene. Der Löwenzahn wächst im Gebirge klein, im Tal groß. Sie wird nicht vererbt.',
    ] },
    { titel: 'Wie Krebs entsteht', teile: [
      { art: 'tabelle', kopf: ['Gentyp', 'Normale Aufgabe', 'Fehler'], zeilen: [['**Proto-Onkogen**', 'fördert die Zellteilung bei Bedarf', 'wird zum **Onkogen**, dauernd aktiv (Gaspedal klemmt)'], ['**Tumorsuppressorgen** (früher Anti-Onkogen)', 'bremst die Teilung, löst Reparatur oder Zelltod aus, zum Beispiel p53', 'fällt aus (Bremse defekt)']] },
      'Bei Onkogenen reicht oft ein verändertes Allel (dominant auf Zellebene). Bei Tumorsuppressorgenen müssen meist beide ausfallen (**Zwei-Treffer-Hypothese**).',
      'Krebs entsteht in mehreren Schritten über Jahre. **Maligne** Tumoren wachsen in Gewebe ein und bilden **Metastasen**.',
      { art: 'merke', text: 'Krebs entsteht, wenn sich in einer Zelle mehrere Mutationen in Kontrollgenen ansammeln.' },
      '**Vorbeugen:** nicht rauchen, UV-Schutz, wenig Alkohol, Impfung gegen HPV, Früherkennung.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Jede Mutation ist schädlich.', richtig: 'Viele sind neutral, manche nützlich. Sie sind Rohstoff der Evolution.' },
      { art: 'irrtum', falsch: 'Krebs wird immer vererbt.', richtig: 'Nur etwa 5 bis 10 Prozent der Fälle beruhen auf einer geerbten Veranlagung. Die meisten Mutationen entstehen im Lauf des Lebens.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Krebs entsteht, wenn sich in einer Zelle mehrere Mutationen in Kontrollgenen ansammeln.'] }] },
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
        { art: 'sortieren', frage: 'Welcher Mutationstyp?', gruppen: { Genmutation: ['Austausch einer Base', 'Einschub einer Base'], Chromosomenmutation: ['Translokation', 'Inversion'], Genommutation: ['Trisomie 21', 'Polyploidie'] } },
        { art: 'zuordnen', frage: 'Gaspedal oder Bremse?', paare: [['Onkogen', 'treibt die Teilung dauernd an'], ['Tumorsuppressorgen', 'bremst die Teilung'], ['Reparaturgen', 'behebt DNA-Schäden']] },
        punktmutation(1),
        { frage: 'Aus der Genfolge ABCDEF wird auf einem Chromosom ABEDCF. Welche Chromosomenmutation ist das?', richtig: 'Inversion', falsch: ['Translokation', 'Duplikation', 'Deletion'], erkl: 'Das Stück CDE ist gedreht wieder eingebaut.' },
        { frage: 'Was erhöht das Risiko für Krebs?', richtig: ['Tabakrauch', 'starke UV-Strahlung'], falsch: ['Impfung gegen HPV', 'Früherkennung'], erkl: 'Rauch und UV-Strahlung schädigen die DNA. Impfung und Früherkennung dienen dem Schutz.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Ein verändertes Gen, das die Zellteilung dauernd antreibt, heißt {Onkogen}. Das Gen für p53 ist ein {Tumorsuppressorgen}. Tochtergeschwülste heißen {Metastasen}.', dazu: ['Modifikationen', 'Proto-Onkogen', 'Mutagen'] },
        A.eine,
      ],
      mittel: [
        punktmutation(2),
        { frage: 'Menschen mit einem geerbten defekten Allel eines Tumorsuppressorgens erkranken früher. Warum?', richtig: 'In jeder Zelle fehlt nur noch ein Treffer.', falsch: ['Sie haben mehr Chromosomen.', 'Das Gen ist ein Onkogen.', 'Alle Zellen sind bereits Krebszellen.'] },
        { frage: 'Teile einer Pflanze wachsen im Schatten mit größeren Blättern als Teile in der Sonne. Das ist eine', richtig: 'Modifikation', falsch: ['Genmutation', 'Genommutation', 'Selektion'] },
        { frage: 'In einer mRNA wird aus 5′ AUG CAG GUU 3′ die Folge 5′ AUG UAG GUU 3′. Welche Mutation liegt vor?', richtig: 'eine nonsense-Mutation', falsch: ['eine missense-Mutation', 'eine stumme Mutation', 'eine Rasterschubmutation'], erkl: 'UAG ist ein Stoppcodon, das Protein wird dadurch verkürzt.' },
        { art: 'zahl', frage: 'Ein Protein hat 200 Aminosäuren. Im Gen gehen 6 Basenpaare innerhalb des codierenden Bereichs verloren, ein Stoppcodon entsteht nicht. Wie viele Aminosäuren hat das neue Protein?', wert: 198, einheit: 'Aminosäuren', tol: 0.001, weg: ['6 Basen entsprechen 2 Tripletts', '200 minus 2 = 198'] },
        { frage: 'Ein Virus bildet ein Protein, das in befallenen Zellen den Abbau von p53 bewirkt. Welche Folge ist zu erwarten?', richtig: 'Geschädigte Zellen teilen sich eher weiter.', falsch: ['Geschädigte Zellen sterben häufiger ab.', 'Die Zellen reparieren ihre DNA gründlicher.', 'Die Zellen hören ganz auf, sich zu teilen.'], erkl: 'p53 hält geschädigte Zellen an, löst Reparatur oder Zelltod aus. Fehlt es, entfällt diese Bremse.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Bei der chronischen myeloischen Leukämie liegt eine Translokation zwischen Chromosom 9 und 22 vor. Es entsteht ein dauernd aktives Enzym, das Teilung auslöst. Ordne ein und erkläre, warum ein Hemmstoff genau dieses Enzyms gut verträglich ist.', muster: 'Es ist eine Chromosomenmutation, durch die ein Proto-Onkogen zum Onkogen wird. Das veränderte Enzym kommt nur in den Krebszellen vor. Ein Hemmstoff wie Imatinib schädigt gesunde Zellen deshalb deutlich weniger. Eine übliche Chemotherapie trifft dagegen alle teilungsaktiven Zellen.' },
        { art: 'offen', frage: 'Elefanten haben etwa 20 Kopien des Gens für p53 und bekommen trotz vieler Zellen selten Krebs. Stelle einen Zusammenhang her.', muster: 'Mehr Zellen und ein langes Leben bedeuten mehr Teilungen und damit mehr Mutationsmöglichkeiten. Mit vielen Kopien ist es unwahrscheinlich, dass alle ausfallen. Geschädigte Zellen gehen schneller in den Zelltod. Vermutlich wurden zusätzliche Kopien in der Evolution großer Tiere begünstigt. Der Zusammenhang allein ist noch kein Beweis.' },
        { art: 'reihenfolge', frage: 'Bringe die Entstehung eines bösartigen Tumors mit Metastasen in die richtige Reihenfolge.', folge: ['erste Mutation in einem Kontrollgen einer Zelle', 'ihre Nachkommen teilen sich häufiger als Nachbarzellen', 'eine dieser Zellen erhält weitere Mutationen', 'Zellen wachsen in das umliegende Gewebe ein', 'Zellen siedeln sich an anderen Stellen an'] },
        { frage: 'Ein Hemmstoff gegen ein Onkogen-Enzym wirkt zunächst gut. Nach Monaten wächst der Tumor wieder. Welche Erklärung passt am besten?', richtig: 'Zellen mit verändertem Enzym überlebten und vermehrten sich.', falsch: ['Zellen gewöhnten sich an den Stoff und lernten, ihn zu ertragen.', 'Der Wirkstoff machte aus dem Onkogen wieder ein Proto-Onkogen.', 'Gesunde Zellen gaben ihre Resistenzgene an den Tumor weiter.'], erkl: 'Durch zufällige Mutationen sind einzelne Zellen unempfindlich. Der Wirkstoff begünstigt sie durch Selektion.' },
        { art: 'offen', frage: 'Ein defektes Allel eines Tumorsuppressorgens wirkt in der Zelle rezessiv. Trotzdem sieht der Erbgang der Krebsveranlagung im Stammbaum oft dominant aus. Erkläre.', muster: 'Wer das defekte Allel erbt, hat es in jeder Körperzelle. In einer Zelle muss nur noch das zweite Allel ausfallen. Bei sehr vielen Zellen und Teilungen geschieht das mit hoher Wahrscheinlichkeit in mindestens einer. Deshalb erkranken die meisten Träger, und ein geerbtes Allel reicht für die Veranlagung.', punkte: ['Allel in jeder Zelle', 'zweiter Treffer nötig', 'hohe Wahrscheinlichkeit bei vielen Zellen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne den Varianten den Mutationstyp zu.', paare: [['Allel A', 'stumme Mutation'], ['Allel B', 'nonsense-Mutation'], ['Allel C', 'missense-Mutation']], bild: M.seq },
        { frage: 'Welche Kultur hat nach 24 Stunden weniger Zellen als zu Beginn?', richtig: 'p53 intakt, mit UV', falsch: ['p53 intakt, ohne UV', 'p53 defekt, mit UV', 'keine der drei Kulturen'], erkl: 'Nur diese Kurve liegt bei 24 Stunden unter dem Startwert 100.', bild: M.uv },
        { art: 'zahl', frage: 'Wie viele Zellen hat die unbestrahlte Kultur nach 48 Stunden, bezogen auf 100 Startzellen?', wert: 390, einheit: 'Zellen', tol: 0.0256, weg: ['Ablesen an der Kurve ohne UV bei 48 Stunden.'], bild: M.uv },
      ],
      mittel: [
        { frage: 'Welche Variante ist vermutlich durch den Verlust einer einzelnen Base entstanden?', richtig: 'Variante D', falsch: ['Variante A', 'Variante B', 'Variante C'], erkl: 'Ab dem dritten Triplett rückt die folgende Base nach, das Leseraster ist verschoben.', bild: M.seq },
        { art: 'zahl', frage: 'Auf das Wievielfache ist die Kultur mit defektem p53 nach 72 Stunden angewachsen?', wert: 5.9, einheit: '-fach', tol: 0.0169, weg: ['590 : 100 = 5,9'], bild: M.uv },
        { frage: 'Was zeigt der Vergleich der beiden bestrahlten Kulturen?', richtig: ['Mit intaktem p53 nimmt die Zellzahl zunächst ab.', 'Mit defektem p53 läuft die Teilung weitgehend weiter.'], falsch: ['Mit intaktem p53 entstehen durch UV keine DNA-Schäden.', 'Mit defektem p53 werden alle Schäden schneller repariert.'], erkl: 'p53 verhindert die Schäden nicht, es reagiert auf sie mit Teilungsstopp, Reparatur oder Zelltod.', bild: M.uv },
      ],
      schwer: [
        { frage: 'Jemand sagt: „Variante A kann sicher nichts bewirken, die Aminosäuren sind gleich.“ Wie bewertest du das?', richtig: 'Meist folgenlos, aber auch stumme Mutationen können das Spleißen stören.', falsch: ['Richtig, denn die Folge der Basen wird in der Zelle nicht weiter genutzt.', 'Falsch, denn jede veränderte Base tauscht auch eine Aminosäure aus.', 'Falsch, denn stumme Mutationen verschieben stets das Leseraster.'], erkl: 'Basen an bestimmten Stellen dienen auch als Signale für das Spleißen.', bild: M.seq },
        { art: 'offen', frage: 'Vergleiche die möglichen Folgen der Varianten B und C für das Protein und erkläre, wovon ihre Schwere abhängt.', muster: 'Bei B entsteht ein Stoppcodon, das Protein wird verkürzt und ist oft funktionslos. Bei C wird nur eine Aminosäure ausgetauscht, Glutaminsäure gegen Valin. Bei B kommt es darauf an, wie früh im Gen die Kette abbricht. Bei C kommt es darauf an, ob die Stelle für Faltung oder Funktion wichtig ist.', punkte: ['verkürztes Protein', 'Austausch einer Aminosäure', 'Lage im Gen', 'Bedeutung für Faltung und Funktion'], bild: M.seq },
        { frage: 'Welche Kultur fehlt, um die Wirkung der UV-Strahlung auf Zellen mit defektem p53 zu beurteilen?', richtig: 'p53 defekt, ohne UV', falsch: ['p53 intakt, mit mehr UV', 'p53 defekt, mit mehr UV', 'p53 intakt, ohne Nährstoffe'], erkl: 'Nur im Vergleich mit derselben Zellsorte ohne Bestrahlung zeigt sich, ob UV das Wachstum verändert.', bild: M.uv },
      ] },
  ],
};
