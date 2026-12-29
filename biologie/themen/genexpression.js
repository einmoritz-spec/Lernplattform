import { aussagen, begriffe, bild } from '../helfer.js';
import { code } from '../generatoren.js';
import * as S from '../schemata.js';
import { tabelle } from '../diagramm.js';
const M = {
  stamm: tabelle({ titel: 'Wachstum von Pilzstämmen auf Minimalmedium mit einem Zusatz', modell: true, kopf: ['Stamm', 'Stoff X', 'Stoff Y', 'Stoff Z'], zeilen: [['1', 'ja', 'nein', 'ja'], ['2', 'ja', 'ja', 'ja'], ['3', 'nein', 'nein', 'ja']] }),
  exon: tabelle({ titel: 'Exons eines Gens in der reifen mRNA zweier Gewebe', modell: true, kopf: ['Exon', 'Basen', 'Muskel', 'Leber'], zeilen: [['1', '90', 'ja', 'ja'], ['2', '60', 'ja', 'nein'], ['3', '120', 'nein', 'ja'], ['4', '150', 'ja', 'ja']] }),
};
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
      { art: 'modul', id: 'translation', titel: 'Am Ribosom', text: 'Gehe Codon für Codon weiter und vergleiche mit einer Mutation.' },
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
        { art: 'reihenfolge', frage: 'Bringe die Schritte vom Gen zum Protein bei Eukaryoten in die richtige Reihenfolge.', folge: ['Transkription im Zellkern', 'Spleißen der prä-mRNA', 'Transport der mRNA aus dem Kern', 'Translation am Ribosom'] },
        { frage: 'Wo wird bei Eukaryoten die prä-mRNA gespleißt?', richtig: 'im Zellkern', falsch: ['am Ribosom', 'im Zellplasma', 'an der Zellmembran'], erkl: 'Die mRNA wird fertig bearbeitet, bevor sie den Kern verlässt.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die RNA-Polymerase bindet am {Promotor}. Beim Spleißen werden die {Introns} entfernt. Am Ribosom bringt die {tRNA} die passende Aminosäure.', dazu: ['Exons', 'Operator', 'Helicase'] },
        A.eine,
      ],
      mittel: [
        code(2),
        { frage: 'Pilzstamm X wächst mit Citrullin oder Arginin, nicht mit Ornithin. Kette: Vorstufe, Ornithin, Citrullin, Arginin. Welcher Schritt fehlt?', richtig: 'Ornithin zu Citrullin', falsch: ['Vorstufe zu Ornithin', 'Citrullin zu Arginin', 'keiner'] },
        { art: 'zahl', frage: 'Eine reife mRNA enthält vom Startcodon bis zum Stoppcodon 453 Basen. Aus wie vielen Aminosäuren besteht das Polypeptid zunächst?', wert: 150, einheit: 'Aminosäuren', tol: 0.001, weg: ['453 : 3 = 151 Codons', 'das Stoppcodon zählt nicht: 150'] },
        { frage: 'Der codogene Strang lautet 3′ TACGGATTT 5′. Welche mRNA entsteht?', richtig: '5′ AUGCCUAAA 3′', falsch: ['5′ ATGCCTAAA 3′', '5′ UACGGAUUU 3′', '5′ AAAUCCGUA 3′'], erkl: 'Die mRNA ist komplementär und antiparallel zum codogenen Strang und enthält U statt T.' },
        { frage: 'Welches Anticodon der tRNA passt zum Codon 5′ GCA 3′?', richtig: '3′ CGU 5′', falsch: ['3′ GCA 5′', '3′ CGT 5′', '5′ CGU 3′'], erkl: 'Codon und Anticodon paaren antiparallel, und RNA enthält Uracil.' },
        { art: 'zahl', frage: 'Ein Gen hat fünf Exons. Exon 1 und 5 sind immer in der mRNA, die Exons 2 bis 4 können unabhängig voneinander fehlen. Wie viele verschiedene mRNAs sind möglich?', wert: 8, einheit: 'mRNAs', tol: 0.001, weg: ['Für jedes der drei Exons gibt es zwei Möglichkeiten', '2³ = 8'] },
        A.mehrere,
      ],
      schwer: [
        code(3),
        { art: 'offen', frage: 'Man baut ein menschliches Gen direkt aus dem Zellkern in Bakterien ein. Es entsteht ein falsches Protein. Erkläre und nenne eine Lösung.', muster: 'Das Gen enthält Introns. Bakterien können nicht spleißen, die Introns werden mit übersetzt. Lösung: Man nimmt reife mRNA und stellt mit dem Enzym Reverse Transkriptase eine cDNA ohne Introns her. Dazu braucht es einen bakteriellen Promotor.' },
        { frage: 'Eine Mutation zerstört die Erkennungsstelle am Anfang eines Introns. Was ist am wahrscheinlichsten?', richtig: 'Das Intron bleibt in der mRNA und verändert das Protein.', falsch: ['Die DNA kann an dieser Stelle nicht mehr abgelesen werden.', 'Die tRNA bindet an dieser Stelle die falsche Aminosäure.', 'Es ändert sich nichts, weil Introns nie übersetzt werden.'], erkl: 'Ohne Erkennungsstelle wird nicht richtig gespleißt. Das verbliebene Stück wird dann mit übersetzt.' },
        { frage: 'Eine mRNA lautet 5′ AUG UUU GGC UGA 3′. Direkt hinter AUG wird ein U eingefügt. Was geschieht mit dem Stoppcodon UGA?', richtig: 'Es wird versetzt gelesen und beendet die Kette dort nicht mehr.', falsch: ['Es beendet die Kette genau wie vorher nach drei Aminosäuren.', 'Es wird zum Startcodon für ein zweites, kürzeres Polypeptid.', 'Es rückt nach vorn und wird zum zweiten Codon.'], erkl: 'Die neue Einteilung ist AUG UUU UGG CUG A. Durch die Verschiebung des Leserasters taucht UGA nicht mehr als Triplett auf.' },
        { art: 'offen', frage: 'In ein zellfreies System mit Ribosomen, tRNAs und Aminosäuren gibt man eine künstliche RNA, die nur Uracil enthält. Es entstehen Ketten aus Phenylalanin. Deute das Ergebnis und nenne eine Grenze des Versuchs.', muster: 'Die RNA dient als mRNA und bestimmt, welche Aminosäure eingebaut wird. Bei einem Triplett-Code steht also UUU für Phenylalanin. Der Versuch allein zeigt aber nicht, dass ein Codon aus genau drei Basen besteht, denn eine reine U-Folge passt zu jeder Codonlänge.', punkte: ['RNA als Vorlage', 'UUU steht für Phenylalanin', 'Codonlänge wird nicht bewiesen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welcher Stamm wächst nur mit dem Zusatz Z?', richtig: 'Stamm 3', falsch: ['Stamm 1', 'Stamm 2', 'Stamm 1 und 3'], erkl: 'Stamm 3 wächst weder mit X noch mit Y.', bild: M.stamm },
        { frage: 'Welche Exons enthält die reife mRNA der Leber?', richtig: ['Exon 1', 'Exon 3', 'Exon 4'], falsch: ['Exon 2'], erkl: 'In der Spalte Leber steht nur bei Exon 2 ein Nein.', bild: M.exon },
        { art: 'zahl', frage: 'Wie viele Basen haben alle Exons der mRNA im Muskel zusammen?', wert: 300, einheit: 'Basen', tol: 0.001, weg: ['90 + 60 + 150 = 300'], bild: M.exon },
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Z ist das Endprodukt. Ordne die Stoffe der Genwirkkette.', folge: ['Vorstufe', 'Stoff Y', 'Stoff X', 'Stoff Z'], bild: M.stamm },
        { art: 'zahl', frage: 'Die Exons sind vollständig codierend. Das Stoppcodon bildet die letzten drei Basen von Exon 4. Wie viele Aminosäuren hat das Protein im Muskel?', wert: 99, einheit: 'Aminosäuren', tol: 0.001, weg: ['300 Basen : 3 = 100 Codons', 'das Stoppcodon liefert keine Aminosäure: 99'], bild: M.exon },
        { frage: 'Wie entstehen die unterschiedlichen mRNAs in Muskel und Leber?', richtig: 'durch alternatives Spleißen der prä-mRNA', falsch: ['durch Verlust einzelner Exons aus der DNA', 'durch verschiedene genetische Codes der Gewebe', 'durch Mutationen beim Aufbau der Gewebe'], erkl: 'Beide Zellen haben dasselbe Gen, sie verbinden nur unterschiedliche Exons.', bild: M.exon },
      ],
      schwer: [
        { frage: 'Welcher Stoff reichert sich in Stamm 3 wahrscheinlich an, wenn die Vorstufe reichlich vorhanden ist?', richtig: 'Stoff X', falsch: ['Stoff Y', 'Stoff Z', 'die Vorstufe'], erkl: 'Stamm 3 kann X nicht in Z umwandeln. Die Schritte davor laufen noch ab.', bild: M.stamm },
        { art: 'offen', frage: 'Ein neuer Stamm trägt die Defekte von Stamm 1 und Stamm 2 zugleich. Leite ab, mit welchen Zusätzen er wächst, und begründe.', muster: 'Stamm 2 kann die Vorstufe nicht zu Y umsetzen, Stamm 1 kann Y nicht zu X umsetzen. Der Doppelmutant wächst mit X oder Z, weil beide hinter den zwei Blockaden liegen. Mit Y wächst er nicht, weil die Umwandlung von Y zu X fehlt.', punkte: ['Lage beider Blockaden', 'Wachstum mit X und Z', 'kein Wachstum mit Y'], bild: M.stamm },
        { frage: 'In Exon 2 geht durch Mutation eine Base verloren. Welche Proteine sind davon betroffen?', richtig: 'nur das im Muskel, ab Exon 2 mit verschobenem Leseraster', falsch: ['beide, jeweils ab Exon 2 mit verschobenem Leseraster', 'nur das in der Leber, ab Exon 3 mit verschobenem Leseraster', 'keines, weil Exon 2 beim Spleißen immer entfernt wird'], erkl: 'Exon 2 kommt nur in der mRNA des Muskels vor. Eine einzelne fehlende Base verschiebt dort das Raster.', bild: M.exon },
      ] },
  ],
};
