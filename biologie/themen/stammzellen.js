import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  genakt: tabelle({ titel: 'Aktivität von vier Genen in drei Zelltypen eines Menschen', modell: true, kopf: ['Gen für', 'iPS-Zelle', 'Leber', 'Nerv'], zeilen: [['Glykolyse', 'an', 'an', 'an'], ['Albumin', 'aus', 'an', 'aus'], ['Neurofilament', 'aus', 'aus', 'an'], ['Oct4', 'an', 'aus', 'aus']] }),
  blut: linien({ titel: 'Weiße Blutzellen bei stark bestrahlten Mäusen', modell: true, x: 'Tage nach der Bestrahlung', y: 'weiße Blutzellen (Start = 100)', reihen: [['mit Stammzellen', [[0, 100], [4, 10], [8, 5], [12, 18], [16, 45], [20, 70], [28, 90]]], ['ohne Stammzellen', [[0, 100], [4, 10], [8, 3], [12, 2]]]] }),
};
const B = begriffe([
  ['Präimplantationsdiagnostik', 'genetische Untersuchung eines Embryos vor der Übertragung'],
  ['personalisierte Medizin', 'Behandlung, die nach genetischen Merkmalen ausgewählt wird'],
  ['totipotent', 'kann einen ganzen Organismus bilden'],
  ['pluripotent', 'kann alle Zelltypen des Körpers bilden'],
  ['multipotent', 'kann mehrere Zelltypen eines Gewebes bilden'],
  ['Differenzierung', 'Spezialisierung einer Zelle'],
  ['iPS-Zelle', 'zurückprogrammierte Körperzelle mit pluripotenten Eigenschaften'],
  ['somatische Gentherapie', 'Veränderung von Genen in Körperzellen'],
  ['Keimbahn', 'Zellfolge, die zu Eizellen und Spermien führt'],
  ['ex vivo', 'Behandlung von Zellen außerhalb des Körpers'],
]);
const A = aussagen([
  'Differenzierte Zellen enthalten fast immer noch die gesamte DNA.',
  'iPS-Zellen lassen sich aus Hautzellen gewinnen.',
  'Blutstammzellen sind multipotent.',
  'Veränderungen der Keimbahn würden vererbt.',
  'Eine Knochenmarkspende ist eine Stammzelltherapie.',
], [
  ['Bei der Spezialisierung verlieren Zellen die überflüssigen Gene.', 'Die Gene bleiben, werden aber abgeschaltet. Das zeigen iPS-Zellen und das Klonschaf Dolly.'],
  ['Stammzellen gibt es nur im Embryo.', 'Adulte Stammzellen erneuern ein Leben lang Blut, Haut und Darm.'],
  ['Embryonale Stammzellen sind totipotent.', 'Sie sind pluripotent, eine Plazenta mit ganzem Organismus können sie nicht bilden.'],
  ['Eine somatische Gentherapie heilt auch die Kinder der Behandelten.', 'Die Keimzellen bleiben unverändert.'],
]);
export default {
  einstieg: 'Aus einer Zelle werden über 200 Zelltypen. Der Japaner Shinya Yamanaka drehte 2006 diese Uhr zurück.',
  abschnitte: [
    { titel: 'Differenzierung', teile: [
      'Alle Körperzellen enthalten nahezu dieselbe DNA. Durch **differentielle Genaktivität** spezialisieren sie sich.',
      { art: 'bild', ...S.potenzen, unterschrift: 'Von der Zygote zur spezialisierten Zelle' },
      'Stammzellen teilen sich oft in eine neue Stammzelle und eine Zelle, die sich differenziert.',
    ] },
    { titel: 'Quellen für Stammzellen', teile: [
      bild('stammz', 'Kolonie menschlicher embryonaler Stammzellen (Mitte) auf Nährzellen'),
      { art: 'tabelle', kopf: ['Zellen', 'Vorteil', 'Nachteil'], zeilen: [['embryonale', 'sehr vielseitig', 'Embryo wird zerstört, Abstoßung, Tumorgefahr'], ['adulte', 'eigene Zellen, ethisch wenig strittig, lange erprobt', 'begrenzte Möglichkeiten, schwer zu vermehren'], ['**iPS** (induzierte pluripotente)', 'eigene Körperzellen, vielseitig', 'Tumorgefahr, aufwendig']] },
      'In Deutschland verbietet das **Embryonenschutzgesetz**, Embryonen für die Forschung zu erzeugen oder zu zerstören. Das **Stammzellgesetz** erlaubt den Import bestimmter Zelllinien, die vor dem 1. Mai 2007 gewonnen wurden, nur für hochrangige Forschung.',
    ] },
    { titel: 'Gentherapie', teile: [
      'Ein intaktes Gen wird in Zellen gebracht oder ein Gen gezielt verändert. **In vivo** geschieht das im Körper, **ex vivo** an entnommenen Zellen. **Somatische** Gentherapie betrifft nur Körperzellen. Eingriffe in die **Keimbahn** würden vererbt und sind in Deutschland verboten.',
      'Beispiel: Seit 2024 ist in der EU eine Behandlung der Sichelzellkrankheit zugelassen, bei der eigene Blutstammzellen mit CRISPR/Cas verändert werden.',
      { art: 'merke', text: 'Je weiter eine Zelle differenziert ist, desto weniger Möglichkeiten hat sie noch.' },
    ] },
    { titel: 'Medizin, die zum Erbgut passt', teile: [
      '**Personalisierte Medizin** wählt Mittel nach genetischen Merkmalen aus. Vor manchen Krebstherapien prüft man zum Beispiel, ob der Tumor eine bestimmte Mutation trägt. Nur dann hilft das Mittel.',
      '**Reproduktionsmedizin:** Bei der **In-vitro-Fertilisation** (IVF) werden Eizellen im Labor befruchtet und die Embryonen in die Gebärmutter übertragen. Bei der **Präimplantationsdiagnostik** (PID) untersucht man Zellen des Embryos vorher auf schwere Erbkrankheiten. In Deutschland ist sie nur in Ausnahmefällen erlaubt, eine Ethikkommission muss zustimmen.',
      { art: 'tabelle', kopf: ['Dafür spricht', 'Dagegen spricht'], zeilen: [['Paare mit hohem Risiko können schweres Leid vermeiden', 'Embryonen werden ausgewählt und verworfen'], ['spätere Schwangerschaftsabbrüche werden seltener', 'Sorge vor Druck auf Menschen mit Behinderung']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Bei der Spezialisierung verlieren Zellen die überflüssigen Gene.', richtig: 'Die Gene bleiben, werden aber abgeschaltet. Das zeigen iPS-Zellen und das Klonschaf Dolly.' },
      { art: 'irrtum', falsch: 'Stammzellen gibt es nur im Embryo.', richtig: 'Adulte Stammzellen erneuern ein Leben lang Blut, Haut und Darm.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Je weiter eine Zelle differenziert ist, desto weniger Möglichkeiten hat sie noch.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne nach Entwicklungsfähigkeit, größte zuerst.', folge: ['totipotent', 'pluripotent', 'multipotent', 'unipotent'] },
        { art: 'zuordnen', frage: 'Welche Zelle passt?', paare: [['befruchtete Eizelle', 'totipotent'], ['embryonale Stammzelle', 'pluripotent'], ['Blutstammzelle', 'multipotent']] },
        { frage: 'Wodurch unterscheiden sich Leberzelle und Hautzelle eines Menschen vor allem?', richtig: 'durch die aktiven Gene', falsch: ['durch die vorhandenen Gene', 'durch die Chromosomenzahl', 'durch den genetischen Code'] },
        { frage: 'Welches deutsche Gesetz regelt den Import bestimmter embryonaler Stammzelllinien?', richtig: 'Stammzellgesetz', falsch: ['Embryonenschutzgesetz', 'Gendiagnostikgesetz', 'Transplantationsgesetz'], erkl: 'Es erlaubt den Import unter engen Bedingungen für hochrangige Forschung.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Bei der {Differenzierung} spezialisiert sich eine Zelle. Dabei sind je nach Zelltyp verschiedene {Gene} aktiv. Zurückprogrammierte Körperzellen heißen {iPS-Zellen}.', dazu: ['Chromosomen', 'Keimzellen', 'Mutation'] },
        { art: 'sortieren', frage: 'Gentherapie ex vivo oder in vivo?', gruppen: { 'ex vivo': ['Blutstammzellen im Labor verändern', 'entnommene Immunzellen mit Gen ausstatten'], 'in vivo': ['Genfähre direkt in den Muskel spritzen', 'Genfähre unter die Netzhaut spritzen'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'Warum werden Zellen, die aus eigenen iPS-Zellen gezüchtet sind, selten abgestoßen?', richtig: 'Sie tragen die eigenen Oberflächenmerkmale.', falsch: ['Sie haben keine DNA.', 'Sie sind totipotent.', 'Sie enthalten Medikamente.'] },
        { art: 'sortieren', frage: 'Für welches Verfahren trifft es zu?', gruppen: { 'somatische Gentherapie': ['wird nicht vererbt', 'in Deutschland erlaubt'], Keimbahneingriff: ['würde an Kinder weitergegeben', 'in Deutschland verboten'] } },
        { frage: 'Bei Leukämie zerstört man das Knochenmark und überträgt Blutstammzellen. Was leisten diese?', richtig: 'Sie bilden lebenslang neue Blutzellen.', falsch: ['Sie bilden eine neue Leber.', 'Sie liefern nur Antikörper für einige Tage.', 'Sie reparieren die DNA aller Körperzellen.'] },
        { frage: 'Stammzellen der Darmschleimhaut bilden mehrere Zelltypen des Darms, aber keine anderen Gewebe. Wie nennt man sie?', richtig: 'multipotent', falsch: ['totipotent', 'pluripotent', 'unipotent'], erkl: 'Sie können mehrere Zelltypen eines Gewebes bilden.' },
        { frage: 'Alle Stammzellen eines Gewebes teilen sich nur noch in zwei Zellen, die sich beide differenzieren. Was folgt auf lange Sicht?', richtig: 'Der Vorrat an Stammzellen geht zu Ende.', falsch: ['Die Zahl der Stammzellen bleibt gleich.', 'Der Vorrat an Stammzellen wächst stetig.', 'Die Tochterzellen werden totipotent.'], erkl: 'Zur Erhaltung des Vorrats muss bei Teilungen auch wieder eine Stammzelle entstehen.' },
        { frage: 'Eigene Blutstammzellen werden bei Sichelzellkrankheit außerhalb des Körpers genetisch verändert und zurückgegeben. Was trifft zu?', richtig: ['Eine Abstoßung der eigenen Zellen ist kaum zu erwarten.', 'Die daraus gebildeten Blutzellen tragen die Änderung.'], falsch: ['Kinder der behandelten Person erben die Änderung.', 'Danach tragen alle Körperzellen des Menschen die Änderung.'], erkl: 'Verändert werden nur Körperzellen der Blutbildung, nicht die Keimbahn.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Vergleiche embryonale Stammzellen und iPS-Zellen für die Behandlung von Parkinson und beurteile beide.', muster: 'Beide können Nervenzellen bilden, die Dopamin herstellen. Embryonale sind gut erforscht, aber für ihre Gewinnung wird ein Embryo zerstört und es droht Abstoßung. iPS stammen aus Körperzellen, das vermeidet beides. Sie können Mutationen tragen und Tumoren bilden, die Herstellung ist teuer. Ein begründetes Urteil wägt Nutzen, Sicherheit und den Schutz des Embryos ab.', punkte: ['medizinischer Nutzen', 'Risiken', 'ethische Werte', 'eigenes Urteil'] },
        { art: 'offen', frage: 'Aus dem Zellkern einer Froschdarmzelle entwickelte sich in einer entkernten Eizelle eine Kaulquappe. Was folgt daraus?', muster: 'Der Kern einer differenzierten Zelle enthält noch alle Gene für einen ganzen Organismus. Stoffe im Plasma der Eizelle können stillgelegte Gene wieder aktivieren. Differenzierung ist damit umkehrbar und beruht auf Genregulation, nicht auf Verlust von Genen.' },
        { frage: 'Womit lässt sich am besten belegen, dass neu erzeugte iPS-Zellen wirklich pluripotent sind?', richtig: 'Aus ihnen entstehen Nerven-, Muskel- und Darmzellen.', falsch: ['Sie teilen sich im Labor viele Wochen ohne Stillstand.', 'Sie enthalten dieselbe DNA wie die Ausgangszellen.', 'Aus ihnen entstehen große Mengen gleicher Hautzellen.'], erkl: 'Pluripotenz zeigt sich daran, dass sehr verschiedene Zelltypen des Körpers entstehen können.' },
        { art: 'reihenfolge', frage: 'Plane eine Behandlung mit Zellen aus eigenen iPS-Zellen. Ordne die Schritte.', folge: ['Körperzellen entnehmen', 'Zellen zur Pluripotenz zurückprogrammieren', 'iPS-Zellen vermehren', 'zum gewünschten Zelltyp differenzieren', 'geprüfte Zellen übertragen'] },
        { art: 'offen', frage: 'In einem Präparat aus Nervenzellen, das aus iPS-Zellen gezüchtet wurde, sind noch einige undifferenzierte Zellen. Beurteile das Risiko für den Einsatz.', muster: 'Undifferenzierte pluripotente Zellen können sich sehr oft teilen und verschiedene Zelltypen bilden. Im Körper können sie Tumoren erzeugen. Das Präparat sollte deshalb so nicht übertragen werden. Man muss die Restzellen entfernen und die Reinheit vor dem Einsatz prüfen.', punkte: ['hohe Teilungsfähigkeit', 'Tumorgefahr', 'Reinigung und Prüfung', 'Urteil'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne jedem Gen seine Aktivität zu.', paare: [['Glykolyse', 'in allen drei Zelltypen aktiv'], ['Albumin', 'nur in der Leberzelle aktiv'], ['Neurofilament', 'nur in der Nervenzelle aktiv'], ['Oct4', 'nur in der iPS-Zelle aktiv']], bild: M.genakt },
        { frage: 'Ab wann steigt die Zellzahl in der Gruppe mit Stammzellen wieder deutlich?', richtig: 'etwa ab Tag 8', falsch: ['gleich ab Tag 0', 'etwa ab Tag 4', 'erst ab Tag 20'], erkl: 'Bis Tag 8 sinkt die Kurve, danach steigt sie.', bild: M.blut },
        { art: 'zahl', frage: 'Welchen Wert erreicht die Gruppe mit Stammzellen an Tag 20?', wert: 70, einheit: '', tol: 0.0429, weg: ['Ablesen an der oberen Kurve bei Tag 20.'], bild: M.blut },
      ],
      mittel: [
        { frage: 'Eine Leberzelle wird zur iPS-Zelle zurückprogrammiert. Welches Muster erwartest du?', richtig: 'Oct4 an, Albumin aus, Neurofilament aus', falsch: ['Oct4 an, Albumin an, Neurofilament aus', 'Oct4 aus, Albumin an, Neurofilament an', 'Oct4 an, Albumin an, Neurofilament an'], erkl: 'Beim Zurückprogrammieren wird das Muster der Leberzelle gelöscht und das der Stammzelle hergestellt.', bild: M.genakt },
        { frage: 'Warum steigt die Zellzahl nicht sofort nach der Übertragung der Stammzellen?', richtig: 'Sie müssen sich erst ansiedeln, teilen und differenzieren.', falsch: ['Sie müssen erst die zerstörte DNA alter Blutzellen reparieren.', 'Sie sind zunächst totipotent und bilden erst einen Organismus.', 'Sie müssen erst neue Gene aus den Wirtszellen aufnehmen.'], erkl: 'Bis aus wenigen Stammzellen viele reife Blutzellen entstehen, vergehen mehrere Tage.', bild: M.blut },
        { art: 'zahl', frage: 'Auf das Wievielfache steigt die Zellzahl mit Stammzellen von Tag 8 bis Tag 28?', wert: 18, einheit: '-fach', tol: 0.0556, weg: ['90 : 5 = 18'], bild: M.blut },
      ],
      schwer: [
        { frage: 'Jemand meint: „Nervenzellen haben das Albumin-Gen verloren.“ Welcher Versuch prüft das am besten?', richtig: 'aus Nervenzellen iPS-Zellen, daraus Leberzellen bilden und Albumin suchen', falsch: ['in sehr vielen Nervenzellen nacheinander die Menge an Albumin-mRNA messen', 'Nervenzellen lange in einer Nährlösung mit viel Albumin halten', 'die Chromosomenzahl von Nervenzellen und Leberzellen vergleichen'], erkl: 'Bilden die Nachfahren Albumin, war das Gen in der Nervenzelle noch vorhanden.', bild: M.genakt },
        { art: 'offen', frage: 'Erläutere, wozu die Gruppe ohne Stammzellen dient und was die Kurven zusammen zeigen.', muster: 'Die Gruppe ohne Stammzellen ist die Kontrolle. Sie zeigt, dass sich die Blutbildung nach der starken Bestrahlung bis zum Ende ihrer Messung an Tag 12 nicht von selbst erholt. Die Erholung in der anderen Gruppe lässt sich deshalb auf die übertragenen Zellen zurückführen. Dass die neuen Zellen direkt von ihnen abstammen, müsste man mit einem Marker prüfen.', punkte: ['Kontrolle', 'keine Erholung ohne Stammzellen', 'Wirkung der Übertragung', 'Nachweis der Herkunft'], bild: M.blut },
        { frage: 'Wie lässt sich zeigen, dass die neuen Blutzellen von den übertragenen Stammzellen abstammen?', richtig: 'Spenderzellen erblich markieren und den Marker in Blutzellen suchen', falsch: ['die Zahl der Blutzellen über einen längeren Zeitraum messen', 'mehr Stammzellen übertragen und die Bestrahlung verstärken', 'die Form der neuen Blutzellen mit der Form der alten vergleichen'], erkl: 'Ein vererbbarer Marker wird bei jeder Teilung an die Tochterzellen weitergegeben.', bild: M.blut },
      ] },
  ],
};
