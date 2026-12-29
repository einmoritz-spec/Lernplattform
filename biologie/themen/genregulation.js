import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
const B = begriffe([
  ['Operon', 'Einheit aus Promotor, Operator und mehreren Strukturgenen'],
  ['Repressor', 'Protein, das die Transkription blockiert'],
  ['Operator', 'Bindungsstelle des Repressors'],
  ['Enhancer', 'DNA-Abschnitt, der die Transkription verstärkt'],
  ['Transkriptionsfaktor', 'Protein, das an DNA bindet und die Transkription steuert'],
  ['Epigenetik', 'Lehre von vererbbaren Änderungen der Genaktivität ohne Änderung der Basenfolge'],
  ['DNA-Methylierung', 'Anheften von Methylgruppen an Cytosin'],
  ['RNA-Interferenz', 'Stilllegung einer mRNA durch kurze RNA-Stücke'],
]);
const A = aussagen([
  'Starke Methylierung im Promotor hemmt meist ein Gen.',
  'Acetylierte Histone erleichtern die Transkription.',
  'Lactose schaltet das lac-Operon ein.',
  'Bei der RNA-Interferenz bleibt das Gen selbst unverändert.',
  'Enhancer können weit vom Gen entfernt liegen.',
], [
  ['In einer Hautzelle fehlen die Gene für Hämoglobin.', 'Sie sind vorhanden, aber stillgelegt.'],
  ['Epigenetische Marken werden immer an alle Nachkommen vererbt.', 'Bei Zellteilungen werden sie weitergegeben. In den Keimzellen und im frühen Embryo werden die meisten gelöscht.'],
  ['Der Repressor des lac-Operons bindet an die Ribosomen.', 'Er bindet an den Operator der DNA.'],
  ['Tryptophan schaltet das trp-Operon ein.', 'Viel Tryptophan aktiviert den Repressor und schaltet das Operon ab.'],
]);
export default {
  einstieg: 'Leberzelle und Nervenzelle enthalten dieselbe DNA. Der Unterschied liegt darin, welche Gene abgelesen werden.',
  abschnitte: [
    { titel: 'Bei Prokaryoten: das Operon', teile: [
      { art: 'bild', ...S.operon, unterschrift: 'Das lac-Operon ohne und mit Lactose' },
      '**Substratinduktion:** Ohne Lactose blockiert ein **Repressor** den Operator. Lactose (genauer Allolactose) verändert seine Form, er löst sich, die Gene für den Lactoseabbau werden abgelesen.',
      '**Endproduktrepression:** Beim trp-Operon wird der Repressor erst durch das Endprodukt Tryptophan aktiv und stoppt die Bildung.',
    ] },
    { titel: 'Bei Eukaryoten', teile: [
      { art: 'tabelle', kopf: ['Ebene', 'Mechanismus'], zeilen: [['Chromatin', '**DNA-Methylierung**, Histon-Acetylierung'], ['Transkription', '**Transkriptionsfaktoren** an Promotor, Enhancer, Silencer'], ['mRNA', 'alternatives Spleißen, **RNA-Interferenz**'], ['Protein', 'Abbau, Aktivierung durch Phosphatgruppen']] },
      '**DNA-Methylierung:** Methylgruppen an Cytosin im Promotor hemmen meist die Transkription.',
      '**Histon-Acetylierung** (erhöhtes Niveau): Acetylgruppen verringern die positive Ladung der Histone. Die DNA liegt lockerer und wird leichter abgelesen.',
      '**RNA-Interferenz** (erhöhtes Niveau): Doppelsträngige RNA wird vom Enzym **Dicer** in kurze Stücke geschnitten. Ein Strang führt den Komplex **RISC** zur passenden mRNA. Sie wird zerschnitten oder nicht übersetzt.',
      { art: 'merke', text: 'Epigenetik verändert, welche Gene aktiv sind, nicht die Reihenfolge der Basen.' },
      'Eineiige Zwillinge unterscheiden sich im Alter immer stärker in ihrem Methylierungsmuster. Umwelt und Lebensweise spielen mit.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'In einer Hautzelle fehlen die Gene für Hämoglobin.', richtig: 'Sie sind vorhanden, aber stillgelegt.' },
      { art: 'irrtum', falsch: 'Epigenetische Marken werden immer an alle Nachkommen vererbt.', richtig: 'Bei Zellteilungen werden sie weitergegeben. In den Keimzellen und im frühen Embryo werden die meisten gelöscht.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Epigenetik verändert, welche Gene aktiv sind, nicht die Reihenfolge der Basen.'] }] },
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
        { art: 'sortieren', frage: 'Wirkung auf die Transkription', gruppen: { 'fördert': ['Histon-Acetylierung', 'Enhancer'], hemmt: ['Methylierung des Promotors', 'Silencer', 'Repressor'] } },
        { art: 'zuordnen', frage: 'Welches Teil des Operons?', paare: [['Promotor', 'Bindung der RNA-Polymerase'], ['Operator', 'Bindung des Repressors'], ['Strukturgene', 'Bauplan der Enzyme']] },
        { frage: 'Was verändert die Epigenetik nicht?', richtig: 'die Basenfolge der DNA', falsch: ['die Genaktivität', 'die Verpackung der DNA', 'die Menge an mRNA'] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Substratinduktion.', folge: ['Lactose gelangt in die Zelle', 'Lactose bindet an den Repressor', 'Repressor löst sich vom Operator', 'RNA-Polymerase liest die Gene ab', 'Enzyme bauen Lactose ab'] },
        { frage: 'Ein Bakterium bildet durch Mutation einen Repressor, der Lactose nicht mehr binden kann. Folge?', richtig: 'Die Gene bleiben dauerhaft abgeschaltet.', falsch: ['Die Gene sind dauerhaft an.', 'Nichts ändert sich.', 'Lactose wird schneller abgebaut.'] },
        { frage: 'Was trifft auf RNA-Interferenz zu?', richtig: ['Sie wirkt nach der Transkription.', 'Sie braucht zur mRNA passende RNA-Stücke.'], falsch: ['Sie verändert die Basen des Gens.', 'Sie findet am Operator statt.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Aus genetisch gleichen Bienenlarven werden Königinnen, wenn sie dauerhaft Gelée royale erhalten. Hemmt man in Larven das Enzym für die DNA-Methylierung, entstehen ebenfalls viele Königinnen. Deute.', muster: 'Die Basenfolge ist gleich, der Unterschied ist epigenetisch. Bei normalen Arbeiterinnen werden bestimmte Gene methyliert und stillgelegt. Fehlt das Enzym, bleiben sie aktiv, es entsteht eine Königin. Die Ernährung wirkt also wohl über die Methylierung.' },
        { art: 'offen', frage: 'Krebszellen haben oft stark methylierte Promotoren bei Tumorsuppressorgenen. Leite eine Therapieidee und ein Risiko ab.', muster: 'Die Gene, die Teilung bremsen, sind abgeschaltet, ohne mutiert zu sein. Ein Hemmstoff der Methylierung könnte sie wieder aktivieren. Risiko: Er wirkt nicht gezielt, auch andere stillgelegte Gene könnten aktiv werden, etwa Onkogene.' },
        A.berichtige,
      ] },
  ],
};
