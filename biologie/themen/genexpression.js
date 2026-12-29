import { aussagen, begriffe, bild } from '../helfer.js';
import { code } from '../generatoren.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Promotor', 'Startstelle, an der die RNA-Polymerase bindet'],
  ['codogener Strang', 'DNA-Strang, der bei der Transkription abgelesen wird'],
  ['Exon', 'Abschnitt, der in der reifen mRNA bleibt'],
  ['Intron', 'Abschnitt, der beim Spleißen entfernt wird'],
  ['Codon', 'Basentriplett der mRNA'],
  ['Anticodon', 'Basentriplett der tRNA, das zum Codon passt'],
  ['Polygenie', 'mehrere Gene beeinflussen ein Merkmal'],
  ['Polyphänie', 'ein Gen beeinflusst mehrere Merkmale'],
]);
const A = aussagen([
  'Die mRNA entsteht in Richtung 5′ nach 3′.',
  'Bei Prokaryoten sind Transkription und Translation nicht räumlich getrennt.',
  'Der genetische Code ist degeneriert.',
  'Alternatives Spleißen ermöglicht mehrere Proteine je Gen.',
  'Stoppcodons stehen für keine Aminosäure.',
], [
  ['Degeneriert heißt, der Code ist fehlerhaft.', 'Es heißt, dass mehrere Codons für dieselbe Aminosäure stehen. Das puffert Mutationen ab.'],
  ['Jedes Gen bestimmt genau ein Merkmal.', 'Viele Merkmale hängen von mehreren Genen und der Umwelt ab.'],
  ['Die tRNA enthält das Codon.', 'Das Codon liegt auf der mRNA, die tRNA trägt das passende Anticodon.'],
  ['Beim Spleißen werden die Exons entfernt.', 'Entfernt werden die Introns.'],
]);
export default {
  einstieg: 'Der Mensch hat rund 20 000 Gene für Proteine, aber weit mehr verschiedene Proteine. Der Trick heißt Spleißen.',
  abschnitte: [
    { titel: 'Transkription und Prozessierung', teile: [
      { art: 'liste', nummern: true, punkte: ['**RNA-Polymerase** bindet am **Promotor** und öffnet die DNA.', 'Sie liest den **codogenen Strang** von 3′ nach 5′ und bildet RNA von 5′ nach 3′.', 'Bei Eukaryoten entsteht **prä-mRNA**. Sie wird **prozessiert**: 5′-Kappe, Poly-A-Schwanz und **Spleißen**.', 'Beim Spleißen werden **Introns** entfernt und **Exons** verbunden. **Alternatives Spleißen** liefert aus einem Gen mehrere Proteine.'] },
    ] },
    { titel: 'Translation', teile: [
      bild('trna', 'tRNA mit Anticodon'),
      'Die mRNA wird am **Ribosom** in Basentripletts (**Codons**) gelesen. **tRNA** bringt die passende Aminosäure. Am Startcodon AUG beginnt die Kette, an einem Stoppcodon endet sie.',
      { art: 'modul', id: 'codesonne', titel: 'Codesonne', text: 'Tippe Basen an und lies die Aminosäure ab.' },
      { art: 'tabelle', kopf: ['Eigenschaft des Codes', 'Bedeutung'], zeilen: [['Triplett-Code', 'drei Basen für eine Aminosäure'], ['eindeutig', 'ein Codon steht für genau eine Aminosäure'], ['degeneriert', 'mehrere Codons für dieselbe Aminosäure'], ['kommafrei, nicht überlappend', 'fortlaufend gelesen'], ['nahezu universell', 'gilt bei fast allen Lebewesen']] },
    ] },
    { titel: 'Prokaryoten und Eukaryoten', teile: [
      { art: 'tabelle', kopf: ['Prokaryoten', 'Eukaryoten'], zeilen: [['Transkription und Translation gleichzeitig im Zellplasma', 'räumlich getrennt: Zellkern und Zellplasma'], ['kein Spleißen', 'Spleißen, Kappe, Poly-A-Schwanz']] },
    ] },
    { titel: 'Ein Gen und seine Wirkung', teile: [
      'Beadle und Tatum fanden die Ein-Gen-ein-Enzym-Hypothese. Heute sagt man genauer **Ein-Gen-ein-Polypeptid**, und auch das ist wegen des alternativen Spleißens vereinfacht.',
      { art: 'bild', ...S.genwirkkette, unterschrift: 'Eine Genwirkkette: Fällt ein Enzym aus, fehlen alle folgenden Stoffe.' },
      { art: 'liste', punkte: ['**Polygenie:** Mehrere Gene beeinflussen ein Merkmal, zum Beispiel die Hautfarbe oder Körpergröße.', '**Polyphänie:** Ein Gen beeinflusst mehrere Merkmale, zum Beispiel beim Marfan-Syndrom.'] },
      { art: 'merke', text: 'DNA wird in mRNA umgeschrieben, mRNA am Ribosom in Protein übersetzt.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Degeneriert heißt, der Code ist fehlerhaft.', richtig: 'Es heißt, dass mehrere Codons für dieselbe Aminosäure stehen. Das puffert Mutationen ab.' },
      { art: 'irrtum', falsch: 'Jedes Gen bestimmt genau ein Merkmal.', richtig: 'Viele Merkmale hängen von mehreren Genen und der Umwelt ab.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['DNA wird in mRNA umgeschrieben, mRNA am Ribosom in Protein übersetzt.'] }] },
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
        { art: 'zuordnen', frage: 'Ordne zu.', paare: [['mRNA', 'Codon'], ['tRNA', 'Anticodon'], ['DNA', 'Promotor'], ['prä-mRNA', 'Introns']] },
        code(1),
        { art: 'sortieren', frage: 'Polygenie oder Polyphänie?', gruppen: { Polygenie: ['Körpergröße durch viele Gene', 'Hautfarbe des Menschen'], 'Polyphänie': ['ein Gen wirkt auf Skelett, Auge und Herz'] } },
        A.eine,
      ],
      mittel: [
        code(2),
        { frage: 'Pilzstamm X wächst mit Citrullin oder Arginin, nicht mit Ornithin. Kette: Vorstufe, Ornithin, Citrullin, Arginin. Welcher Schritt fehlt?', richtig: 'Ornithin zu Citrullin', falsch: ['Vorstufe zu Ornithin', 'Citrullin zu Arginin', 'keiner'] },
        { art: 'zahl', frage: 'Eine reife mRNA enthält vom Startcodon bis zum Stoppcodon 453 Basen. Aus wie vielen Aminosäuren besteht das Polypeptid zunächst?', wert: 150, einheit: 'Aminosäuren', tol: 0.001, weg: ['453 : 3 = 151 Codons', 'das Stoppcodon zählt nicht: 150'] },
        A.mehrere,
      ],
      schwer: [
        code(3),
        { art: 'offen', frage: 'Man baut ein menschliches Gen direkt aus dem Zellkern in Bakterien ein. Es entsteht ein falsches Protein. Erkläre und nenne eine Lösung.', muster: 'Das Gen enthält Introns. Bakterien können nicht spleißen, die Introns werden mit übersetzt. Lösung: Man nimmt reife mRNA und stellt mit dem Enzym Reverse Transkriptase eine cDNA ohne Introns her. Dazu braucht es einen bakteriellen Promotor.' },
        A.berichtige,
      ] },
  ],
};
