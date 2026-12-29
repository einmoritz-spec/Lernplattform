import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { code } from '../generatoren.js';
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
        A.eine,
      ],
      mittel: [
        code(2),
        { art: 'zahl', frage: 'Ein Protein besteht aus 150 Aminosäuren. Wie viele Basen der mRNA codieren dafür (ohne Stopp-Codon)?', wert: 450, einheit: 'Basen', tol: 0.001, weg: ['Je Aminosäure ein Codon aus drei Basen.', '150 · 3 = 450'] },
        { frage: 'Wie viele verschiedene Codons aus drei der vier Basen gibt es?', richtig: '64', falsch: ['12', '20', '81'] },
        A.mehrere,
      ],
      schwer: [
        code(3),
        { art: 'offen', frage: 'Bakterien können menschliches Insulin herstellen, wenn man ihnen das Gen einsetzt. Welche Eigenschaft des genetischen Codes macht das möglich?', muster: 'Der Code ist universell. Bakterien ordnen jedem Codon dieselbe Aminosäure zu wie menschliche Zellen. Deshalb bauen sie nach der menschlichen Anleitung dasselbe Protein.' },
        { art: 'offen', frage: 'Das Gift des Grünen Knollenblätterpilzes hemmt das Enzym der Transkription. Warum zeigen sich schwere Schäden erst nach Stunden bis Tagen, vor allem in der Leber?', muster: 'Ohne Transkription entsteht keine neue mRNA und damit kein neues Protein. Vorhandene mRNA und Proteine reichen noch eine Zeit. Die Leber bildet besonders viele Proteine und nimmt das Gift auf, deshalb versagt sie zuerst. Bei Verdacht sofort Giftnotruf oder 112.' },
        A.berichtige,
      ] },
  ],
};
