import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { code } from '../generatoren.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  hemm: linien({ titel: 'Zellen nach Zugabe eines Transkriptionshemmers', modell: true, x: 'Zeit in Stunden', y: 'Menge in % des Startwerts', reihen: [['mRNA', [[0, 100], [1, 50], [2, 25], [3, 13], [4, 6]]], ['Protein', [[0, 100], [1, 98], [2, 93], [3, 86], [4, 78]]]] }),
  tafel: tabelle({ titel: 'Ausschnitt aus der Codetabelle (mRNA)', kopf: ['Codon', 'Aminosäure', 'Codon', 'Aminosäure'], zeilen: [['AUG', 'Met', 'GAA', 'Glu'], ['GGU', 'Gly', 'GUA', 'Val'], ['GGC', 'Gly', 'UGG', 'Trp'], ['AAA', 'Lys', 'UGA', 'Stopp'], ['GAG', 'Glu', 'UAA', 'Stopp']] }),
};
const B = begriffe([
  ['Transkription', 'Umschreiben eines Gens in mRNA'],
  ['Translation', 'Übersetzen der mRNA in eine Aminosäurekette'],
  ['mRNA', 'Abschrift eines Gens, die zum Ribosom gelangt'],
  ['tRNA', 'Molekül, das eine Aminosäure zum Ribosom bringt'],
  ['Codon', 'drei Basen der mRNA, die für eine Aminosäure stehen'],
  ['Anticodon', 'drei Basen der tRNA, die zum Codon passen'],
  ['Ribosom', 'Ort, an dem Proteine zusammengebaut werden'],
  ['Aminosäure', 'Baustein der Proteine'],
  ['Uracil', 'Base der RNA, die an der Stelle von Thymin steht'],
]);
const A = aussagen([
  'RNA enthält Uracil statt Thymin.',
  'Die Transkription findet bei Tieren im Zellkern statt.',
  'Drei Basen stehen für eine Aminosäure.',
  'Die Translation findet am Ribosom statt.',
  'Mehrere Codons können für dieselbe Aminosäure stehen.',
], [
  ['Die DNA wandert zum Ribosom.', 'Sie bleibt im Zellkern. Nur die Abschrift, die mRNA, verlässt ihn.'],
  ['Ein Gen ist für genau ein sichtbares Merkmal zuständig.', 'Die meisten Merkmale entstehen durch viele Gene und die Umwelt. Ein Gen kann auch mehrere Merkmale beeinflussen.'],
  ['Das Codon steht auf der tRNA.', 'Das Codon steht auf der mRNA, auf der tRNA steht das Anticodon.'],
  ['In der RNA paart Adenin mit Thymin.', 'RNA enthält Uracil. Adenin paart dort mit Uracil.'],
]);
export default {
  einstieg: 'Die DNA verlässt den Zellkern nie. Trotzdem weiß das Zellplasma, welche Proteine es bauen soll.',
  abschnitte: [
    { titel: 'Gene bestimmen Proteine', teile: [
      'Proteine sind Ketten aus 20 verschiedenen **Aminosäuren**. Als Enzyme, Farbstoffe oder Baustoffe prägen sie unsere Merkmale. Die Reihenfolge der Basen legt die Reihenfolge der Aminosäuren fest.',
      'Gen → mRNA → Protein → Merkmal',
    ] },
    { titel: 'Schritt 1: Transkription', teile: [
      bild('transkription', 'Im Zellkern wird ein Gen in mRNA umgeschrieben.'),
      'Im Zellkern wird der **codogene Strang** eines Gens in **mRNA** (Boten-RNA) umgeschrieben. RNA ist einsträngig und enthält statt Thymin die Base **Uracil (U)**.',
      { art: 'tabelle', kopf: ['DNA (codogener Strang)', 'mRNA'], zeilen: [['A', 'U'], ['T', 'A'], ['G', 'C'], ['C', 'G']] },
    ] },
    { titel: 'Schritt 2: Translation', teile: [
      bild('translation', 'Am Ribosom wird die mRNA in eine Aminosäurekette übersetzt.'),
      'Am **Ribosom** im Zellplasma wird die mRNA in Dreiergruppen gelesen. Jede Dreiergruppe heißt **Codon** und steht für eine Aminosäure. **tRNA**-Moleküle bringen die passende Aminosäure. Ihr **Anticodon** paart mit dem Codon. AUG ist der Start, bei UAA, UAG und UGA endet die Kette.',
      { art: 'modul', id: 'codesonne', titel: 'Codesonne', text: 'Setze drei Basen zusammen und lies die Aminosäure ab.' },
      { art: 'beispiel', aufgabe: 'Der codogene Strang lautet TAC AAA CGT ATT. Welche Aminosäuren entstehen?', schritte: ['mRNA bilden: AUG UUU GCA UAA', 'Codons nachschlagen: AUG = Methionin (Start), UUU = Phenylalanin, GCA = Alanin, UAA = Stopp', 'Kette: Methionin, Phenylalanin, Alanin'] },
      { art: 'merke', text: 'Transkription: DNA zu mRNA im Zellkern. Translation: mRNA zu Protein am Ribosom.' },
      'Der **genetische Code** ist fast **universell**: Bakterien, Pflanzen und Menschen lesen dieselben Codons gleich. Er ist auch **redundant**: Für viele Aminosäuren gibt es mehrere Codons.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die DNA wandert zum Ribosom.', richtig: 'Sie bleibt im Zellkern. Nur die Abschrift, die mRNA, verlässt ihn.' },
      { art: 'irrtum', falsch: 'Ein Gen ist für genau ein sichtbares Merkmal zuständig.', richtig: 'Die meisten Merkmale entstehen durch viele Gene und die Umwelt. Ein Gen kann auch mehrere Merkmale beeinflussen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Transkription: DNA zu mRNA im Zellkern. Translation: mRNA zu Protein am Ribosom.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('translation', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('translation'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('translation', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Weg vom Gen zum Merkmal.', folge: ['Gen auf der DNA', 'Transkription', 'mRNA verlässt den Kern', 'Translation am Ribosom', 'Protein', 'Merkmal'] },
        { art: 'sortieren', frage: 'Transkription oder Translation?', gruppen: { Transkription: ['im Zellkern', 'DNA dient als Vorlage', 'mRNA entsteht'], Translation: ['am Ribosom', 'tRNA beteiligt', 'Aminosäurekette entsteht'] } },
        code(1),
        { frage: 'Welches Molekül trägt das Anticodon?', richtig: 'die tRNA', falsch: ['die mRNA', 'die DNA', 'das Protein'], erkl: 'Das Anticodon der tRNA paart am Ribosom mit dem passenden Codon der mRNA.' },
        { art: 'zuordnen', frage: 'Ordne jedem Stoff seine Bausteine oder seine Aufgabe zu.', paare: [['Protein', 'Kette aus Aminosäuren'], ['mRNA', 'einsträngige Abschrift eines Gens'], ['DNA', 'doppelsträngiger Informationsspeicher']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die mRNA wird im Zellkern bei der {Transkription} gebildet und am {Ribosom} übersetzt.', dazu: ['Replikation', 'Chromosom'] },
        A.eine,
      ],
      mittel: [
        code(2),
        { art: 'zahl', frage: 'Ein Protein besteht aus 150 Aminosäuren. Wie viele Basen der mRNA codieren dafür (ohne Stopp-Codon)?', wert: 450, einheit: 'Basen', tol: 0.001, weg: ['Je Aminosäure ein Codon aus drei Basen.', '150 · 3 = 450'] },
        { frage: 'Wie viele verschiedene Codons aus drei der vier Basen gibt es?', richtig: '64', falsch: ['12', '20', '81'] },
        { art: 'zahl', frage: 'Eine mRNA besteht vom Start-Codon bis einschließlich Stopp-Codon aus 36 Basen. Wie viele Aminosäuren hat die Kette?', wert: 11, einheit: 'Aminosäuren', tol: 0.001, weg: ['36 : 3 = 12 Codons', 'Das Stopp-Codon liefert keine Aminosäure: 12 − 1 = 11'] },
        { frage: 'Ein codogener DNA-Abschnitt lautet G A T. Welches Anticodon hat die passende tRNA?', richtig: 'GAU', falsch: ['CUA', 'CTA', 'GAT'], erkl: 'Die mRNA lautet CUA, das Anticodon dazu ist GAU.' },
        { frage: 'Welche Stoffe oder Bestandteile werden für die Translation direkt gebraucht?', richtig: ['mRNA', 'tRNA mit Aminosäuren', 'Ribosomen'], falsch: ['DNA-Polymerase', 'freie DNA-Nukleotide'], erkl: 'DNA-Polymerase und DNA-Nukleotide gehören zur Replikation im Zellkern.' },
        A.mehrere,
      ],
      schwer: [
        code(3),
        { art: 'offen', frage: 'Bakterien können menschliches Insulin herstellen, wenn man ihnen das Gen einsetzt. Welche Eigenschaft des genetischen Codes macht das möglich?', muster: 'Der Code ist universell. Bakterien ordnen jedem Codon dieselbe Aminosäure zu wie menschliche Zellen. Deshalb bauen sie nach der menschlichen Anleitung dasselbe Protein.' },
        { art: 'offen', frage: 'Das Gift des Grünen Knollenblätterpilzes hemmt das Enzym der Transkription. Warum zeigen sich schwere Schäden erst nach Stunden bis Tagen, vor allem in der Leber?', muster: 'Ohne Transkription entsteht keine neue mRNA und damit kein neues Protein. Vorhandene mRNA und Proteine reichen noch eine Zeit. Die Leber bildet besonders viele Proteine und nimmt das Gift auf, deshalb versagt sie zuerst. Bei Verdacht sofort Giftnotruf oder 112.' },
        { frage: 'Hautzellen und Muskelzellen eines Menschen bilden unterschiedliche Proteine. Welche Erklärung trifft zu?', richtig: 'Sie transkribieren verschiedene Gene.', falsch: ['Sie besitzen verschiedene Gene.', 'Sie lesen Codons verschieden ab.', 'Sie nutzen verschiedene Aminosäurearten.'], erkl: 'Fast alle Körperzellen haben dieselbe DNA, aber es sind unterschiedliche Gene aktiv.' },
        { art: 'reihenfolge', frage: 'Ein Forscher gibt Zellen markierte RNA-Bausteine. Bringe die Orte und Ereignisse in die Reihenfolge, in der die Markierung zu erwarten ist.', folge: ['freie Bausteine gelangen in den Zellkern', 'mRNA wird an der DNA aufgebaut', 'markierte mRNA tritt aus dem Kern aus', 'markierte mRNA liegt an Ribosomen'], erkl: 'Die Bausteine werden erst bei der Transkription eingebaut, danach wandert die mRNA ins Zellplasma.' },
        { art: 'offen', frage: 'Ein Antibiotikum blockiert die Ribosomen von Bakterien, die Ribosomen des Menschen aber kaum. Erkläre, warum die Bakterien sich nicht mehr vermehren und der Mensch wenig geschädigt wird.', muster: 'Ohne arbeitende Ribosomen findet keine Translation statt. Die Bakterien können keine neuen Enzyme und Baustoffe bilden und deshalb nicht wachsen und sich teilen. Die Ribosomen des Menschen sind anders gebaut, das Mittel bindet an sie kaum. So läuft unsere Proteinbiosynthese im Zellplasma weiter.', punkte: ['keine Translation', 'keine neuen Proteine', 'unterschiedlicher Bau der Ribosomen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Lies ab: Wie viel Prozent der mRNA sind nach 2 Stunden noch vorhanden?', wert: 25, einheit: '%', tol: 0.04, weg: ['Die mRNA-Kurve liegt bei Stunde 2 bei 25 %.'], bild: M.hemm },
        { frage: 'Welche Menge nimmt nach Zugabe des Hemmstoffs schneller ab?', richtig: 'die Menge der mRNA', falsch: ['die Menge des Proteins', 'beide gleich schnell', 'keine der beiden'], erkl: 'Nach 4 Stunden sind noch 78 % des Proteins, aber nur 6 % der mRNA vorhanden.', bild: M.hemm },
        { frage: 'Welche Aminosäure wird vom Codon UGG codiert?', richtig: 'Trp', falsch: ['Gly', 'Glu', 'Stopp'], erkl: 'In der Tabelle steht neben UGG die Abkürzung Trp für Tryptophan.', bild: M.tafel },
      ],
      mittel: [
        { frage: 'Warum sinkt die Menge der mRNA?', richtig: 'Sie wird abgebaut und nicht mehr nachgebildet.', falsch: ['Sie wird bei der Translation in Protein umgebaut.', 'Sie wandert zurück in die DNA des Zellkerns.', 'Sie wird bei der Teilung der Zelle verdoppelt.'], erkl: 'Der Hemmstoff verhindert die Neubildung, der laufende Abbau geht weiter.', bild: M.hemm },
        { art: 'zahl', frage: 'In welcher Zeit halbiert sich die Menge der mRNA jeweils ungefähr?', wert: 1, einheit: 'Stunde', tol: 0.001, weg: ['Von 100 auf 50 % und von 50 auf 25 % vergeht jeweils eine Stunde.'], bild: M.hemm },
        { frage: 'Die mRNA lautet AUG AAA GGU UAA. Welche Aminosäurekette entsteht?', richtig: 'Met, Lys, Gly', falsch: ['Met, Phe, Gly', 'Met, Lys, Val', 'Met, Lys, Gly, Trp'], erkl: 'UAA ist ein Stopp-Codon, dort endet die Kette.', bild: M.tafel },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre, warum das Protein nach 4 Stunden noch reichlich vorhanden ist, obwohl kaum mRNA übrig ist.', muster: 'Bereits gebildete Proteine werden viel langsamer abgebaut als die mRNA. Außerdem konnte die noch vorhandene mRNA in den ersten Stunden weiter übersetzt werden, neu entstandenes Protein gleicht einen Teil des Abbaus aus. Die Wirkung eines Transkriptionshemmers auf die Zelle zeigt sich deshalb verzögert.', punkte: ['Protein stabiler als mRNA', 'vorhandene mRNA wird noch übersetzt', 'verzögerte Wirkung'], bild: M.hemm },
        { frage: 'Die mRNA lautet AUG GGU GAA UGG. Welche Basentausche ändern die Aminosäurekette?', richtig: ['GAA wird zu GUA.', 'GAA wird zu AAA.', 'UGG wird zu UGA.'], falsch: ['GGU wird zu GGC.', 'GAA wird zu GAG.'], erkl: 'GGU und GGC stehen beide für Gly, GAA und GAG beide für Glu.', bild: M.tafel },
        { frage: 'Im Codon GAA wird die erste Base G durch U ersetzt. Was ist die Folge?', richtig: 'Es entsteht ein vorzeitiges Stopp-Codon.', falsch: ['Glu wird durch Val in der Kette ersetzt.', 'Die Kette bleibt völlig unverändert.', 'Glu wird durch Lys in der Kette ersetzt.'], erkl: 'Aus GAA wird UAA, und UAA beendet die Kette.', bild: M.tafel },
        { frage: 'Der codogene Strang lautet TAC CCA CTT. Welche Aminosäurekette wird danach gebildet?', richtig: 'Met, Gly, Glu', falsch: ['Met, Gly, Lys', 'Met, Val, Glu', 'Met, Trp, Glu'], erkl: 'Die mRNA lautet AUG GGU GAA.', bild: M.tafel },
      ] },
  ],
};
