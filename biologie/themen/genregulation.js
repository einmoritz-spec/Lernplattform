import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, linien } from '../diagramm.js';
const M = {
  lac: linien({ titel: 'lac-Operon: Lactose wird zugegeben (Medium ohne Glucose)', modell: true, x: 'Zeit in min', y: 'Menge (relativ)', reihen: [['Lactose im Medium', [[0, 0], [10, 0], [11, 100], [20, 90], [30, 70], [40, 40], [50, 0], [60, 0]]], ['lac-mRNA', [[0, 2], [10, 2], [14, 60], [20, 90], [40, 90], [50, 70], [54, 25], [60, 4]]], ['β-Galactosidase', [[0, 1], [10, 1], [14, 12], [20, 45], [30, 80], [40, 95], [50, 97], [60, 93]]]] }),
  meth: balken({ titel: 'Methylierung des Promotors und mRNA-Menge eines Gens', modell: true, y: 'Wert in %', namen: ['Leber', 'Haut', 'Haut + Hemmstoff'], reihen: [['Methylierung', [10, 85, 30]], ['mRNA-Menge', [90, 5, 60]]] }),
};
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
      { art: 'bild', ...S.epigenetik, unterschrift: 'Acetylierung öffnet das Chromatin, Methylierung schaltet Gene stumm.' },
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
        { frage: 'Welcher Stoff macht den Repressor des trp-Operons aktiv?', richtig: 'Tryptophan', falsch: ['Lactose', 'Allolactose', 'Glucose'], erkl: 'Erst mit dem Endprodukt bindet der Repressor an den Operator.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei der RNA-Interferenz zerschneidet das Enzym {Dicer} doppelsträngige RNA. Der Komplex {RISC} findet damit die passende {mRNA}.', dazu: ['tRNA', 'Ligase', 'Operon'] },
        { art: 'zuordnen', frage: 'Ordne jeder Veränderung ihre Folge zu.', paare: [['Methylgruppen an Cytosin im Promotor', 'Gen wird meist nicht abgelesen'], ['Acetylgruppen an Histonen', 'DNA liegt lockerer'], ['kurze RNA im RISC passt zur mRNA', 'Protein wird nicht gebildet']] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Substratinduktion.', folge: ['Lactose gelangt in die Zelle', 'Lactose bindet an den Repressor', 'Repressor löst sich vom Operator', 'RNA-Polymerase liest die Gene ab', 'Enzyme bauen Lactose ab'] },
        { frage: 'Ein Bakterium bildet durch Mutation einen Repressor, der Lactose nicht mehr binden kann. Folge?', richtig: 'Die Gene bleiben dauerhaft abgeschaltet.', falsch: ['Die Gene sind dauerhaft an.', 'Nichts ändert sich.', 'Lactose wird schneller abgebaut.'] },
        { frage: 'Was trifft auf RNA-Interferenz zu?', richtig: ['Sie wirkt nach der Transkription.', 'Sie braucht zur mRNA passende RNA-Stücke.'], falsch: ['Sie verändert die Basen des Gens.', 'Sie findet am Operator statt.'] },
        { frage: 'Durch eine Mutation kann der Repressor nicht mehr an den Operator des lac-Operons binden. Was folgt?', richtig: 'Die Enzyme werden mit und ohne Lactose gebildet.', falsch: ['Die Enzyme werden nur noch ohne Lactose gebildet.', 'Die Enzyme werden mit und ohne Lactose nicht gebildet.', 'Die Enzyme werden nur noch mit Lactose gebildet.'], erkl: 'Ohne Bindung am Operator kann der Repressor die Transkription nie blockieren.' },
        { frage: 'Die Gene zur Herstellung der Aminosäure Histidin werden durch Endproduktrepression geregelt. Was erwartest du?', richtig: 'Viel Histidin im Medium schaltet die Gene ab.', falsch: ['Viel Histidin im Medium schaltet die Gene an.', 'Ohne Histidin bindet der Repressor an den Operator.', 'Die Menge an Histidin wirkt nicht auf die Gene.'], erkl: 'Ist das Endprodukt vorhanden, muss die Zelle es nicht selbst herstellen.' },
        { frage: 'Ein Mittel hemmt die Enzyme, die Acetylgruppen von Histonen entfernen. Was erwartest du?', richtig: ['Die Histone bleiben stärker acetyliert.', 'Manche Gene werden stärker abgelesen.'], falsch: ['Die Basenfolge dieser Gene ändert sich.', 'Die DNA wird dichter verpackt.'], erkl: 'Acetylgruppen lockern die Verpackung. Die Basenfolge bleibt unberührt.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Aus genetisch gleichen Bienenlarven werden Königinnen, wenn sie dauerhaft Gelée royale erhalten. Hemmt man in Larven das Enzym für die DNA-Methylierung, entstehen ebenfalls viele Königinnen. Deute.', muster: 'Die Basenfolge ist gleich, der Unterschied ist epigenetisch. Bei normalen Arbeiterinnen werden bestimmte Gene methyliert und stillgelegt. Fehlt das Enzym, bleiben sie aktiv, es entsteht eine Königin. Die Ernährung wirkt also wohl über die Methylierung.' },
        { art: 'offen', frage: 'Krebszellen haben oft stark methylierte Promotoren bei Tumorsuppressorgenen. Leite eine Therapieidee und ein Risiko ab.', muster: 'Die Gene, die Teilung bremsen, sind abgeschaltet, ohne mutiert zu sein. Ein Hemmstoff der Methylierung könnte sie wieder aktivieren. Risiko: Er wirkt nicht gezielt, auch andere stillgelegte Gene könnten aktiv werden, etwa Onkogene.' },
        { frage: 'Ein mutierter Repressor des trp-Operons bindet auch ohne Tryptophan fest an den Operator. Was geschieht auf einem Medium ohne Tryptophan?', richtig: 'Die Bakterien wachsen nicht, weil ihnen Tryptophan fehlt.', falsch: ['Die Bakterien bilden viel Tryptophan und wachsen schneller.', 'Die Bakterien wachsen normal, weil der Repressor inaktiv ist.', 'Die Bakterien wachsen normal, weil Lactose das Operon öffnet.'], erkl: 'Das Operon bleibt dauerhaft abgeschaltet, und aus dem Medium kommt kein Tryptophan.' },
        { frage: 'Zellen erhalten einmalig doppelsträngige RNA gegen ein Gen. Das Protein verschwindet fast, ist nach zwei Wochen aber wieder da. Welche Erklärung passt?', richtig: 'Die kurzen RNAs gehen verloren, das Gen liefert weiter neue mRNA.', falsch: ['Das zerschnittene Gen wurde durch Reparaturenzyme neu aufgebaut.', 'Die Zellen haben die Basenfolge ihres Gens an die RNA angepasst.', 'Die Methylierung des Promotors hat das Gen wieder eingeschaltet.'], erkl: 'RNA-Interferenz wirkt auf die mRNA und lässt die DNA unverändert. Ohne Nachschub lässt die Wirkung nach.' },
        { art: 'offen', frage: 'Beurteile die Aussage: „Epigenetische Marken sind umkehrbar, also kann man mit gesunder Lebensweise jede Krankheit abschalten.“', muster: 'Die Aussage ist überzogen. Ernährung, Bewegung oder Rauchen können Methylierungsmuster mit beeinflussen, und manche Marken sind umkehrbar. Viele Krankheiten beruhen aber auf Veränderungen der Basenfolge oder auf vielen Ursachen. Auch lässt sich meist nicht gezielt steuern, welches Gen sich ändert.', punkte: ['Umwelt kann Marken beeinflussen', 'Basenfolge bleibt unverändert', 'keine gezielte Steuerung', 'begründetes Urteil'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Zu welcher Minute wurde die Lactose zugegeben?', wert: 10, einheit: 'min', tol: 0.1, weg: ['Bei Minute 10 steigt der Lactosegehalt im Medium sprunghaft an.'], bild: M.lac },
        { frage: 'In welcher Probe liegt am meisten mRNA des Gens vor?', richtig: 'in der Leberprobe', falsch: ['in der Hautprobe', 'in der Haut mit Hemmstoff', 'in allen Proben gleich viel'], erkl: 'Dort ist der Balken der mRNA-Menge am höchsten.', bild: M.meth },
        { art: 'zahl', frage: 'Wie hoch ist die Methylierung in der Hautprobe ohne Hemmstoff?', wert: 85, einheit: '%', tol: 0.0235, weg: ['Ablesen am Balken der Methylierung bei Haut.'], bild: M.meth },
      ],
      mittel: [
        { art: 'zahl', frage: 'Auf das Wievielfache steigt die Menge der lac-mRNA von Minute 10 bis Minute 20?', wert: 45, einheit: '-fach', tol: 0.0444, weg: ['90 : 2 = 45'], bild: M.lac },
        { frage: 'Warum sinkt die lac-mRNA ab etwa Minute 50 schnell?', richtig: 'Der Repressor bindet wieder, und vorhandene mRNA wird abgebaut.', falsch: ['Der Repressor ist nun frei und zerschneidet die lac-mRNA im Plasma.', 'Die β-Galactosidase baut nach der Lactose auch die lac-mRNA ab.', 'Das lac-Operon wurde durch die viele Lactose dauerhaft verändert.'], erkl: 'Ohne Lactose blockiert der Repressor die Transkription. Bakterielle mRNA ist nur wenige Minuten haltbar.', bild: M.lac },
        { frage: 'Welche Aussagen lassen sich aus dem Diagramm ableiten?', richtig: ['Starke Methylierung geht hier mit wenig mRNA einher.', 'Der Hemmstoff senkt die Methylierung in Hautzellen.'], falsch: ['Der Hemmstoff verändert die Basenfolge des Gens.', 'Leberzellen besitzen mehr Kopien des Gens als Hautzellen.'], erkl: 'Das Diagramm zeigt nur Methylierung und mRNA. Über Basenfolge und Genzahl sagt es nichts.', bild: M.meth },
      ],
      schwer: [
        { frage: 'Ein Mutant kann keinen funktionsfähigen Repressor bilden. Wie verläuft seine lac-mRNA-Menge im gleichen Versuch?', richtig: 'hoch, schon vor Minute 10 und auch nach Minute 50', falsch: ['niedrig, vor Minute 10 und ebenso nach Minute 50', 'niedrig bis Minute 10, danach dauerhaft hoch', 'hoch bis Minute 10, danach dauerhaft niedrig'], erkl: 'Ohne Repressor wird das Operon unabhängig von Lactose abgelesen.', bild: M.lac },
        { art: 'offen', frage: 'Erkläre, warum lac-mRNA und β-Galactosidase nach Minute 50 so unterschiedlich verlaufen.', muster: 'Ohne Lactose bindet der Repressor wieder, es entsteht keine neue mRNA. Die vorhandene bakterielle mRNA wird rasch abgebaut. Das Enzym ist als Protein viel haltbarer und bleibt zunächst erhalten. Seine Menge je Zelle sinkt erst langsam durch Abbau und Zellteilungen.', punkte: ['Repressor stoppt Transkription', 'kurze Lebensdauer der mRNA', 'Enzym ist haltbarer'], bild: M.lac },
        { frage: 'Jemand behauptet, den Hautzellen fehle das Gen. Welcher Befund widerlegt das am direktesten?', richtig: 'Mit Hemmstoff bilden Hautzellen die mRNA dieses Gens.', falsch: ['In Leberzellen ist der Promotor nur schwach methyliert.', 'In Hautzellen ist der Promotor sehr stark methyliert.', 'In Hautzellen liegt nur sehr wenig mRNA des Gens vor.'], erkl: 'Eine mRNA kann nur entstehen, wenn das Gen vorhanden ist.', bild: M.meth },
      ] },
  ],
};
