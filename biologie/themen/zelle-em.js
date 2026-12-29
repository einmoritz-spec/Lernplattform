import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  anteil: tabelle({ titel: 'Anteil am Zellvolumen in Prozent', modell: true, kopf: ['Organell', 'Zelle A', 'Zelle B', 'Zelle C'], zeilen: [['Raues ER', '22', '3', '1'], ['Glattes ER', '1', '28', '2'], ['Golgi', '9', '3', '1'], ['Mitochondrien', '8', '12', '35']] }),
  puls: linien({ titel: 'Ort markierter Proteine nach kurzem Angebot markierter Aminosäuren', modell: true, x: 'Zeit in min', y: 'Anteil der Markierung in %', reihen: [['Raues ER', [[3, 85], [10, 55], [20, 30], [40, 15], [90, 8]]], ['Golgi-Apparat', [[3, 5], [10, 30], [20, 45], [40, 20], [90, 7]]], ['Vesikel', [[3, 2], [10, 5], [20, 15], [40, 55], [90, 60]]]] }),
};
const B = begriffe([
  ['Kompartiment', 'durch Membranen abgegrenzter Reaktionsraum'],
  ['raues ER', 'Membransystem mit Ribosomen, bildet Export- und Membranproteine'],
  ['Golgi-Apparat', 'Membranstapel, der Proteine verändert, sortiert und verpackt'],
  ['Lysosom', 'Vesikel mit Verdauungsenzymen'],
  ['Eucyte', 'Zelle mit Zellkern'],
  ['Procyte', 'Zelle ohne Zellkern'],
  ['Endosymbiontentheorie', 'Erklärung der Herkunft von Mitochondrien und Chloroplasten aus aufgenommenen Prokaryoten'],
  ['Histone', 'Proteine, um die sich die DNA der Eukaryoten wickelt'],
]);
const A = aussagen([
  'Ribosomen besitzen keine Membran.',
  'Mitochondrien enthalten eigene DNA.',
  'Lysosomen haben einen sauren Innenraum.',
  'Das glatte ER bildet Lipide.',
  'Pflanzenzellen besitzen auch Mitochondrien.',
], [
  ['Pflanzenzellen haben Chloroplasten anstelle von Mitochondrien.', 'Sie haben beides. Auch Pflanzen gewinnen ATP durch Zellatmung.'],
  ['Prokaryoten sind primitive Zellen ohne Stoffwechselleistung.', 'Sie besitzen sehr vielfältige Stoffwechselwege und besiedeln fast alle Lebensräume.'],
  ['Exportproteine entstehen an freien Ribosomen und verlassen die Zelle direkt.', 'Sie entstehen am rauen ER und gelangen über den Golgi-Apparat in Vesikeln zur Zellmembran.'],
  ['Ribosomen sind von einer Membran umgeben.', 'Sie bestehen aus rRNA und Proteinen, ohne Membran.'],
]);
export default {
  einstieg: 'Ein Elektronenmikroskop zeigt Einzelheiten, die tausendmal feiner sind als ein Haar. In der Zelle öffnet sich eine Fabrik mit getrennten Abteilungen.',
  abschnitte: [
    { titel: 'Bau der tierischen Zelle', teile: [
      bild('tierzelle-schema', 'Tierische Zelle, wie man sie aus elektronenmikroskopischen Bildern kennt'),
      { art: 'tabelle', kopf: ['Organell', 'Membran', 'Aufgabe'], zeilen: [['Zellkern', 'doppelt', 'enthält die DNA, Ort von Replikation und Transkription'], ['Mitochondrium', 'doppelt', 'Zellatmung, ATP-Bildung'], ['raues ER', 'einfach', 'Bildung von Membran- und Exportproteinen an Ribosomen'], ['glattes ER', 'einfach', 'Lipidsynthese, Entgiftung, Calciumspeicher'], ['Golgi-Apparat', 'einfach', 'verändert, sortiert und verpackt Proteine'], ['Lysosom', 'einfach', 'Abbau mit Enzymen bei saurem pH-Wert'], ['Ribosom', 'keine', 'Translation'], ['Zentriolen', 'keine', 'beteiligt am Spindelapparat']] },
      'Pflanzenzellen besitzen zusätzlich Zellwand, Zentralvakuole und Plastiden wie **Chloroplasten**.',
    ] },
    { titel: 'Kompartimentierung', teile: [
      'Membranen teilen die Zelle in **Kompartimente**, also Reaktionsräume. Vorteile:',
      { art: 'liste', punkte: ['Gegenläufige Vorgänge laufen gleichzeitig ab, etwa Aufbau und Abbau.', 'Jeder Raum hat eigene Bedingungen, zum Beispiel pH 5 im Lysosom.', 'Enzyme und Substrate sind an einem Ort konzentriert.', 'An Membranen lassen sich Konzentrationsgefälle aufbauen.'] },
      '**Oberflächenvergrößerung** steigert den Umsatz: Cristae im Mitochondrium, Thylakoide im Chloroplasten, Mikrovilli der Darmzelle.',
      { art: 'merke', text: 'Kompartimentierung ermöglicht, dass in einer Zelle viele verschiedene Reaktionen ungestört nebeneinander ablaufen.' },
    ] },
    { titel: 'Endosymbiontentheorie', teile: [
      'Mitochondrien und Chloroplasten stammen von aufgenommenen Prokaryoten ab. Dafür sprechen die doppelte Membran, eigene ringförmige DNA, eigene 70S-Ribosomen und die Vermehrung durch Teilung.',
      { art: 'tabelle', kopf: ['Merkmal', 'Procyte', 'Eucyte'], zeilen: [['Größe', 'etwa 1 bis 10 µm', 'etwa 10 bis 100 µm'], ['Erbgut', 'ringförmige DNA im Zellplasma, oft Plasmide', 'lineare DNA mit Histonen im Zellkern'], ['Ribosomen', '70S', '80S im Zellplasma'], ['Kompartimente', 'kaum', 'viele']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pflanzenzellen haben Chloroplasten anstelle von Mitochondrien.', richtig: 'Sie haben beides. Auch Pflanzen gewinnen ATP durch Zellatmung.' },
      { art: 'irrtum', falsch: 'Prokaryoten sind primitive Zellen ohne Stoffwechselleistung.', richtig: 'Sie besitzen sehr vielfältige Stoffwechselwege und besiedeln fast alle Lebensräume.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Kompartimentierung ermöglicht, dass in einer Zelle viele verschiedene Reaktionen ungestört nebeneinander ablaufen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('tierzelle-schema', 6),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('tierzelle-schema', 6),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('tierzelle-schema', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Wie viele Membranen umgeben das Organell?', gruppen: { zwei: ['Zellkern', 'Mitochondrium', 'Chloroplast'], eine: ['Lysosom', 'Golgi-Apparat'], keine: ['Ribosom'] } },
        { art: 'zuordnen', frage: 'Wo läuft der Vorgang ab?', paare: [['Zellatmung', 'Mitochondrium'], ['Translation', 'Ribosom'], ['Fotosynthese', 'Chloroplast'], ['Abbau alter Zellteile', 'Lysosom']] },
        { art: 'zuordnen', frage: 'Ordne jedem Zellbestandteil seine Aufgabe zu.', paare: [['glattes ER', 'Lipidsynthese und Calciumspeicher'], ['Golgi-Apparat', 'Sortieren und Verpacken von Proteinen'], ['Zentriolen', 'beteiligt am Spindelapparat'], ['Zellkern', 'Replikation und Transkription']] },
        { frage: 'Welche Struktur vergrößert im Mitochondrium die innere Oberfläche?', richtig: 'Cristae', falsch: ['Thylakoide', 'Mikrovilli', 'Zentriolen'], erkl: 'Cristae sind Einfaltungen der inneren Mitochondrienmembran.' },
        { frage: 'Welche Merkmale sind typisch für eine Procyte?', richtig: ['ringförmige DNA im Zellplasma', 'Ribosomen vom Typ 70S'], falsch: ['Zellkern mit doppelter Membran', 'Mitochondrien mit Cristae'], erkl: 'Procyten besitzen weder Zellkern noch membranumhüllte Organellen wie Mitochondrien.' },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne den Weg eines Exportproteins.', folge: ['Gen im Zellkern', 'mRNA im Zellplasma', 'Ribosom am rauen ER', 'Golgi-Apparat', 'Vesikel', 'Exocytose'] },
        { frage: 'Zellen der Bauchspeicheldrüse, die Verdauungsenzyme abgeben, haben besonders viel', richtig: 'raues ER', falsch: ['glattes ER', 'Zellwand', 'Chloroplasten'] },
        { frage: 'Welche Befunde stützen die Endosymbiontentheorie?', richtig: ['Mitochondrien besitzen ringförmige DNA.', 'Chloroplasten enthalten 70S-Ribosomen.', 'Mitochondrien vermehren sich durch Teilung.'], falsch: ['Der Zellkern enthält Histone.', 'Lysosomen sind sauer.'] },
        { frage: 'Zellen der Nierenkanälchen pumpen ständig Ionen gegen ein Gefälle. Was erwartest du im Elektronenmikroskop?', richtig: 'besonders viele Mitochondrien', falsch: ['besonders viele Lysosomen', 'besonders viel glattes ER', 'besonders viele Zentriolen'], erkl: 'Aktiver Transport verbraucht viel ATP, das vor allem in Mitochondrien gebildet wird.' },
        { frage: 'Ein Stoff macht die Membranen der Lysosomen durchlässig. Welche Folgen sind zu erwarten?', richtig: ['Verdauungsenzyme gelangen ins Zellplasma.', 'Der pH-Wert in den Lysosomen steigt an.'], falsch: ['Die Enzyme arbeiten im Zellplasma noch schneller.', 'Die Lysosomen bilden nun selbst Proteine.'], erkl: 'Mit der Membran geht das saure Milieu verloren. Die ausgetretenen Enzyme arbeiten bei neutralem pH schlechter, können aber dennoch Schaden anrichten.' },
        { art: 'sortieren', frage: 'Procyte oder Eucyte?', gruppen: { Procyte: ['Darmbakterium E. coli', 'Cyanobakterium'], Eucyte: ['Bäckerhefe', 'Pantoffeltierchen', 'Zelle eines Moosblatts'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Antibiotika wie Tetracyclin hemmen 70S-Ribosomen. Erkläre, warum sie Bakterien treffen und trotzdem Nebenwirkungen beim Menschen denkbar sind.', muster: 'Bakterien besitzen 70S-Ribosomen, ihre Translation wird gehemmt. Im Zellplasma menschlicher Zellen liegen 80S-Ribosomen. Mitochondrien enthalten aber Ribosomen, die den bakteriellen ähneln. Ihre Proteinbildung kann gestört werden, besonders in Zellen mit hohem Energiebedarf.' },
        { art: 'offen', frage: 'Vergleiche eine Herzmuskelzelle und eine weiße Fettzelle nach ihrer Zahl an Mitochondrien und begründe.', muster: 'Herzmuskelzellen arbeiten ununterbrochen und brauchen viel ATP. Sie enthalten Tausende Mitochondrien mit vielen Cristae. Weiße Fettzellen speichern vor allem Fett, ihr ATP-Bedarf ist gering, sie haben nur wenige.' },
        { frage: 'Viele Proteine der Mitochondrien werden von Genen im Zellkern codiert. Wie passt das zur Endosymbiontentheorie?', richtig: 'Gene wanderten im Lauf der Evolution vom Endosymbionten in den Zellkern.', falsch: ['Der Zellkern entstand im Lauf der Evolution aus einem Mitochondrium.', 'Mitochondrien verloren ihre DNA vollständig und stammen nicht von Bakterien ab.', 'Die Wirtszelle erfand Mitochondrien aus Teilen ihres eigenen rauen ER.'], erkl: 'Ein Gentransfer in den Zellkern erklärt, warum Mitochondrien heute nicht mehr selbstständig leben können. Sie besitzen aber noch eigene DNA.' },
        { frage: 'Eine Leberzelle baut Fettsäuren auf und an anderer Stelle Fettsäuren ab. Welche Aussagen begründen den Vorteil der Kompartimentierung?', richtig: ['Aufbau und Abbau stören sich in getrennten Räumen weniger.', 'Jeder Raum kann eigene Enzyme und Bedingungen besitzen.'], falsch: ['Membranen liefern selbst die Energie für beide Vorgänge.', 'In jedem Kompartiment läuft nur eine einzige Reaktion ab.'], erkl: 'Getrennte Reaktionsräume erlauben gegenläufige Stoffwechselwege zur gleichen Zeit. Energiequelle sind die Membranen nicht.' },
        { art: 'offen', frage: 'Reife rote Blutkörperchen des Menschen besitzen weder Zellkern noch Mitochondrien. Beurteile die Aussage, sie seien deshalb Procyten.', muster: 'Die Aussage ist falsch. Rote Blutkörperchen entstehen aus kernhaltigen Vorläuferzellen im Knochenmark und verlieren Kern und Organellen erst bei der Reifung. Ihnen fehlen auch Merkmale von Bakterien wie ringförmige DNA, 70S-Ribosomen und Zellwand. Sie sind spezialisierte Eucyten.', punkte: ['Aussage wird zurückgewiesen', 'Verlust bei der Reifung', 'fehlende Merkmale von Procyten'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welche Zelle hat den größten Volumenanteil an Mitochondrien?', richtig: 'Zelle C', falsch: ['Zelle A', 'Zelle B', 'alle gleich'], erkl: 'In Zelle C nehmen die Mitochondrien 35 % des Volumens ein.', bild: M.anteil },
        { art: 'zahl', frage: 'Wie groß ist der Volumenanteil des glatten ER in Zelle B?', wert: 28, einheit: '%', tol: 0.001, weg: ['Zeile „Glattes ER“ und Spalte „Zelle B“ ablesen: 28 %'], bild: M.anteil },
        { frage: 'Wo befindet sich 3 Minuten nach dem Angebot der größte Teil der Markierung?', richtig: 'im rauen ER', falsch: ['im Golgi-Apparat', 'in den Vesikeln', 'außerhalb der Zelle'], erkl: 'Nach 3 Minuten liegen 85 % im rauen ER, wo die markierten Aminosäuren in Proteine eingebaut wurden.', bild: M.puls },
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Ordne jeder Zelle ihre wahrscheinliche Funktion zu.', paare: [['Zelle A', 'gibt Verdauungsenzyme ab'], ['Zelle B', 'bildet Steroidhormone'], ['Zelle C', 'arbeitet als Herzmuskelzelle']], bild: M.anteil },
        { art: 'reihenfolge', frage: 'Ordne die Stationen nach dem Zeitpunkt, zu dem sie am stärksten markiert sind.', folge: ['raues ER', 'Golgi-Apparat', 'Vesikel'], bild: M.puls },
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte sinkt der Anteil im rauen ER zwischen Minute 3 und Minute 40?', wert: 70, einheit: 'Prozentpunkte', tol: 0.0143, weg: ['Minute 3: 85 %', 'Minute 40: 15 %', '85 − 15 = 70 Prozentpunkte'], bild: M.puls },
      ],
      schwer: [
        { art: 'offen', frage: 'Deute den Verlauf und begründe, warum die markierten Aminosäuren nur kurz angeboten werden.', muster: 'Die Markierung erscheint nacheinander im rauen ER, im Golgi-Apparat und in Vesikeln. Das zeigt den Weg von Exportproteinen. Durch das kurze Angebot wird nur eine Gruppe gleichzeitig gebildeter Proteine markiert, die man verfolgen kann. Bei dauerhaftem Angebot wären bald alle Stationen markiert und die Reihenfolge nicht mehr erkennbar.', punkte: ['Reihenfolge der Stationen', 'Weg der Exportproteine', 'Begründung des kurzen Angebots'], bild: M.puls },
        { frage: 'Ein Stoff verhindert die Abschnürung von Vesikeln am rauen ER. Welches Ergebnis erwartest du?', richtig: 'Die Markierung bleibt im rauen ER, Golgi und Vesikel bleiben fast leer.', falsch: ['Die Markierung springt vom rauen ER direkt in die Vesikel des Golgi.', 'Die Markierung sammelt sich im Golgi und gelangt nicht in Vesikel.', 'Die Markierung erscheint gar nicht, weil keine Proteine gebildet werden.'], erkl: 'Die Translation läuft weiter, aber die Proteine können das raue ER nicht verlassen.', bild: M.puls },
        { frage: 'Nach 90 Minuten ergeben die drei Anteile zusammen nur 75 %. Welche Erklärungen sind gut möglich?', richtig: ['Ein Teil der Proteine wurde schon aus der Zelle abgegeben.', 'Ein Teil der Proteine befindet sich an anderen Orten der Zelle.'], falsch: ['Die Proteine wurden im Golgi-Apparat zu DNA umgebaut.', 'Die Ribosomen haben die Markierung wieder gelöscht.'], erkl: 'Exocytose und Verteilung auf nicht erfasste Orte erklären den fehlenden Anteil. Ein Umbau zu DNA oder ein Löschen der Markierung findet nicht statt.', bild: M.puls },
      ] },
  ],
};
