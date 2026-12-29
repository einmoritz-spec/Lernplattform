import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  ruf: balken({ titel: 'Antwort weiblicher Frösche auf Rufe aus dem Lautsprecher', modell: true, y: 'Weibchen, die sich nähern, in %', namen: ['Ruf Typ A', 'Ruf Typ B', 'Rauschen'], reihen: [['Weibchen A', [85, 15, 5]], ['Weibchen B', [20, 80, 5]]] }),
  kreuz: tabelle({ titel: 'Kreuzungsversuche mit vier Fruchtfliegenstämmen', modell: true, kopf: ['Paar', 'Paarungen', 'Junge', 'Junge fruchtbar'], zeilen: [['K mit L', 'häufig', 'viele', 'ja'], ['K mit M', 'häufig', 'viele', 'nein'], ['K mit N', 'keine', 'keine', 'entfällt']] }),
};
const B = begriffe([
  ['biologischer Artbegriff', 'Gruppe von Lebewesen, die fruchtbare Nachkommen miteinander haben'],
  ['allopatrische Artbildung', 'Artbildung nach geografischer Trennung'],
  ['sympatrische Artbildung', 'Artbildung im selben Gebiet'],
  ['reproduktive Isolation', 'Fortpflanzungsschranke zwischen Populationen'],
  ['adaptive Radiation', 'schnelle Auffächerung einer Stammart in viele angepasste Arten'],
  ['präzygotische Isolation', 'Schranke, die eine Befruchtung verhindert'],
  ['postzygotische Isolation', 'Schranke, die nach der Befruchtung wirkt'],
]);
const A = aussagen([
  'Geografische Trennung unterbricht den Genfluss.',
  'Maultiere sind fast immer unfruchtbar.',
  'Polyploidie kann bei Pflanzen in einer Generation zu einer neuen Art führen.',
  'Freie Nischen begünstigen eine adaptive Radiation.',
  'Verschiedener Gesang kann Arten trennen.',
], [
  ['Sobald zwei Gruppen räumlich getrennt sind, sind es zwei Arten.', 'Erst wenn sich beide auch bei Kontakt nicht mehr fruchtbar fortpflanzen, sind es nach dem biologischen Artbegriff zwei Arten.'],
  ['Die Darwinfinken bildeten ihre Schnäbel, weil sie sie brauchten.', 'Unterschiede entstanden zufällig. Passende Schnäbel brachten mehr Nachkommen.'],
  ['Löwe und Tiger sind eine Art, weil sie im Zoo Junge bekommen können.', 'In der Natur paaren sie sich nicht, und die Bastarde sind meist unfruchtbar.'],
  ['Sympatrische Artbildung setzt ein trennendes Gebirge voraus.', 'Das ist die allopatrische.'],
]);
export default {
  einstieg: 'In einem einzigen See in Ostafrika leben mehrere Hundert Arten von Buntbarschen, entstanden in wenigen Hunderttausend Jahren.',
  abschnitte: [
    { titel: 'Was ist eine Art?', teile: [
      '**Biologischer Artbegriff:** Alle Individuen, die sich unter natürlichen Bedingungen miteinander fortpflanzen und fruchtbare Nachkommen haben. Er versagt bei Fossilien und bei Arten ohne sexuelle Fortpflanzung. **Morphologischer Artbegriff:** Übereinstimmung in wesentlichen Merkmalen des Baus.',
    ] },
    { titel: 'Zwei Wege', teile: [
      { art: 'tabelle', kopf: ['**Allopatrisch**', '**Sympatrisch**'], zeilen: [['geografische Trennung (Gebirge, Meer, Eis)', 'im selben Gebiet'], ['unterschiedliche Mutationen, Selektion und Gendrift', 'oft durch Polyploidie oder unterschiedliche Partnerwahl'], ['häufigster Weg bei Tieren', 'häufig bei Pflanzen']] },
      { art: 'bild', ...S.allopatrisch, unterschrift: 'Allopatrische Artbildung in vier Schritten' },
      { art: 'modul', id: 'artbildung', titel: 'Eine Art oder zwei?', text: 'Entferne die Barriere früh oder spät und vergleiche.' },
      'Ablauf der allopatrischen Artbildung:',
      { art: 'liste', nummern: true, punkte: ['Eine Population wird räumlich getrennt, der Genfluss endet.', 'In beiden Teilen wirken eigene Mutationen, Selektion und Gendrift.', 'Die Genpools unterscheiden sich immer stärker.', '**Reproduktive Isolation** entsteht. Auch nach neuem Kontakt gibt es keine fruchtbaren Nachkommen.'] },
      { art: 'merke', text: 'Ohne Unterbrechung des Genflusses entsteht keine neue Art.' },
    ] },
    { titel: 'Isolationsmechanismen', teile: [
      { art: 'tabelle', kopf: ['Vor der Befruchtung (präzygotisch)', 'Nach der Befruchtung (postzygotisch)'], zeilen: [['zeitlich: Grasfrosch und Wasserfrosch laichen zu anderer Zeit', 'Keim stirbt ab'], ['ethologisch: anderer Gesang bei Zilpzalp und Fitis', 'Bastarde sterben früh'], ['ökologisch: anderer Lebensraum', 'Bastarde unfruchtbar, zum Beispiel das Maultier'], ['mechanisch: Organe passen nicht zusammen', '']] },
    ] },
    { titel: 'Adaptive Radiation', teile: [
      'Aus einer Stammart entstehen in kurzer Zeit viele Arten mit verschiedenen Nischen. Voraussetzungen sind freie Nischen und wenig Konkurrenz. Beispiele: **Darwinfinken** auf Galápagos, Beuteltiere in Australien.',
      bild('finken', 'Schnäbel der Darwinfinken'),
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Sobald zwei Gruppen räumlich getrennt sind, sind es zwei Arten.', richtig: 'Erst wenn sich beide auch bei Kontakt nicht mehr fruchtbar fortpflanzen, sind es nach dem biologischen Artbegriff zwei Arten.' },
      { art: 'irrtum', falsch: 'Die Darwinfinken bildeten ihre Schnäbel, weil sie sie brauchten.', richtig: 'Unterschiede entstanden zufällig. Passende Schnäbel brachten mehr Nachkommen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Ohne Unterbrechung des Genflusses entsteht keine neue Art.'] }] },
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
        { art: 'reihenfolge', frage: 'Ordne die allopatrische Artbildung.', folge: ['eine Population mit gemeinsamem Genpool', 'geografische Trennung', 'verschiedene Mutationen und Selektion', 'Genpools unterscheiden sich', 'reproduktive Isolation'] },
        { art: 'sortieren', frage: 'Vor oder nach der Befruchtung?', gruppen: { 'präzygotisch': ['andere Paarungszeit', 'anderer Gesang'], postzygotisch: ['unfruchtbare Bastarde', 'Keim stirbt ab'] } },
        { art: 'zuordnen', frage: 'Welche Art der Isolation?', paare: [['andere Laichzeit', 'zeitlich'], ['anderer Balzgesang', 'ethologisch'], ['anderer Lebensraum', 'ökologisch']] },
        { frage: 'Welche Isolation liegt vor, wenn die Begattungsorgane zweier Arten nicht zusammenpassen?', richtig: 'mechanische Isolation', falsch: ['zeitliche Isolation', 'ökologische Isolation', 'geografische Isolation'], erkl: 'Der Bau verhindert die Paarung, deshalb kommt es nicht zur Befruchtung.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Artbildung nach räumlicher Trennung heißt {allopatrisch}, Artbildung im selben Gebiet {sympatrisch}.', dazu: ['analog', 'homolog'] },
        { frage: 'Welche Gegebenheiten können Populationen geografisch trennen?', richtig: ['ein neu entstandenes Gebirge', 'ein steigender Meeresspiegel', 'vorrückende Gletscher'], falsch: ['ein abweichender Balzgesang', 'eine verschobene Blütezeit'], erkl: 'Gesang und Blütezeit sind Eigenschaften der Lebewesen und keine räumlichen Barrieren.' },
        A.eine,
      ],
      mittel: [
        { frage: 'Raben- und Nebelkrähe wurden in der Eiszeit getrennt. An der Elbe bilden sie heute fruchtbare Mischlinge. Was folgt?', richtig: 'Die reproduktive Isolation ist noch nicht vollständig.', falsch: ['Es sind seit Langem getrennte Arten ohne Genfluss.', 'Es liegt Polyploidie vor.', 'Sie sind nicht verwandt.'] },
        { frage: 'Eine Pflanze mit 2n = 14 bildet durch einen Fehler Nachkommen mit 4n = 28. Warum ist das der Anfang einer neuen Art?', richtig: 'Kreuzungen mit der Ausgangsart ergeben meist unfruchtbare Pflanzen mit 21 Chromosomen.', falsch: ['Sie ist größer.', '28 ist eine gerade Zahl.', 'Sie kann nicht mehr blühen.'] },
        { frage: 'Was begünstigt eine adaptive Radiation?', richtig: ['viele freie Nischen', 'wenig Konkurrenz', 'verschiedene Lebensräume'], falsch: ['starker Genfluss zwischen allen Gruppen', 'sehr viele überlegene Konkurrenten'] },
        { frage: 'Zwei Orchideen wachsen nebeneinander, werden aber von verschiedenen Insekten bestäubt und bilden keine Mischlinge. Welche Schranke wirkt?', richtig: 'eine Schranke vor der Befruchtung', falsch: ['eine Schranke nach der Befruchtung', 'eine geografische Trennung', 'eine Unfruchtbarkeit der Bastarde'], erkl: 'Gelangt der Pollen nicht auf die Narbe der anderen Art, findet keine Befruchtung statt.' },
        { frage: 'Eine Pflanzenart vermehrt sich nur ungeschlechtlich, eine andere ist nur als Fossil bekannt. Welche Aussagen treffen zu?', richtig: ['Der biologische Artbegriff lässt sich auf beide kaum anwenden.', 'Fossilien werden meist nach Merkmalen des Baus eingeordnet.', 'Auch Erbgutvergleiche helfen bei lebenden Pflanzen.'], falsch: ['Beide gelten deshalb nicht als Lebewesen einer Art.', 'Bei Fossilien wird geprüft, ob sie fruchtbare Nachkommen haben.'], erkl: 'Fortpflanzungsfähigkeit lässt sich hier nicht prüfen. Man nutzt andere Kriterien.' },
        { art: 'reihenfolge', frage: 'Ordne die sympatrische Artbildung durch Polyploidie.', folge: ['Fehler bei der Meiose führt zu diploiden Keimzellen', 'Verschmelzung ergibt eine tetraploide Pflanze', 'Tetraploide vermehren sich untereinander', 'über Generationen entsteht ein eigener Genpool'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre die Entstehung der Darwinfinken aus einer Stammart in vollständiger Argumentation.', muster: 'Wenige Finken gelangten vom Festland auf eine Insel (Gründereffekt). Es gab kaum Konkurrenz und viele freie Nischen. Mutation und Rekombination führten zu verschiedenen Schnäbeln. Auf den Inseln wirkten unterschiedliche Nahrung und damit Selektion, die Trennung durch das Meer verhinderte Genfluss. Es entstanden reproduktiv isolierte Arten. Bei erneutem Kontakt verringerte unterschiedliche Nahrung die Konkurrenz.', punkte: ['Gründereffekt', 'Variabilität', 'Isolation', 'Selektion', 'Einnischung'] },
        { art: 'offen', frage: 'Eine neue Autobahn teilt einen Wald und damit eine Population von Laufkäfern. Beurteile, ob neue Arten entstehen.', muster: 'Die Straße unterbricht den Genfluss weitgehend. Theoretisch können sich die Genpools auseinanderentwickeln. Dafür braucht es sehr viele Generationen und dauerhafte Trennung. Wahrscheinlicher ist, dass kleine Teilpopulationen durch Gendrift und Inzucht verarmen und aussterben. Grünbrücken erhalten den Genfluss.' },
        { frage: 'Forschende wollen prüfen, ob zwei getrennte Fliegenpopulationen reproduktiv isoliert sind. Sie setzen Tiere beider Gruppen gemeinsam ein und finden keine Paarung. Welche Kontrolle fehlt?', richtig: 'Ob sich die Tiere unter diesen Bedingungen innerhalb ihrer Gruppe paaren.', falsch: ['Ob die Tiere beider Gruppen dieselbe Zahl von Chromosomenpaaren besitzen.', 'Ob die Tiere beider Gruppen ursprünglich aus demselben Land stammen.', 'Ob die Tiere nach dem Versuch wieder getrennt voneinander leben können.'], erkl: 'Vielleicht verhindern die Haltungsbedingungen jede Paarung. Dann sagt das Ergebnis nichts über Isolation.' },
        { frage: 'Bastarde zweier Krötenarten sind fruchtbar, überleben aber deutlich schlechter als die Eltern. Was ist langfristig zu erwarten?', richtig: 'Selektion fördert Tiere, die nur Partner der eigenen Art wählen.', falsch: ['Selektion fördert Tiere, die möglichst viele Bastarde zeugen.', 'Die Bastarde verdrängen rasch beide Elternarten aus dem Gebiet.', 'Die Unterschiede verschwinden, weil Bastarde schlechter überleben.'], erkl: 'Wer Energie in wenig überlebensfähige Junge steckt, hat geringere Fitness. Präzygotische Schranken können so verstärkt werden.' },
        { art: 'offen', frage: 'Durch den Bau eines Kanals werden zwei Meeresgebiete verbunden, die lange getrennt waren. Zwei nah verwandte Garnelen treffen sich wieder. Beschreibe, wie man den Artstatus prüft, und nenne mögliche Ergebnisse.', muster: 'Man beobachtet, ob sich Tiere beider Herkünfte paaren, ob Nachkommen entstehen und ob diese fruchtbar sind, am besten im Freiland und ergänzt durch Erbgutanalysen. Entstehen fruchtbare Mischlinge und vermischen sich die Genpools, ist die Artbildung nicht abgeschlossen. Fehlen fruchtbare Nachkommen oder meiden sich die Tiere, liegen nach dem biologischen Artbegriff zwei Arten vor. Eine schmale Mischzone spricht für unvollständige Isolation.', punkte: ['Paarungsverhalten', 'fruchtbare Nachkommen', 'genetische Analyse', 'reproduktive Isolation'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viel Prozent der Weibchen A nähern sich dem Ruf vom Typ A?', wert: 85, einheit: '%', tol: 0.001, weg: ['Der Balken der Weibchen A beim Ruf Typ A reicht bis 85.'], bild: M.ruf },
        { frage: 'Mit welchem Stamm bildet K fruchtbare Nachkommen?', richtig: 'mit Stamm L', falsch: ['mit Stamm M', 'mit Stamm N', 'mit keinem Stamm'], erkl: 'Nur in der Zeile K mit L sind die Jungen fruchtbar.', bild: M.kreuz },
        { frage: 'Welchem Ruf folgen Weibchen B überwiegend?', richtig: 'dem Ruf vom Typ B', falsch: ['dem Ruf vom Typ A', 'dem Rauschen', 'allen gleich stark'], erkl: '80 % der Weibchen B nähern sich dem Ruf vom Typ B.', bild: M.ruf },
      ],
      mittel: [
        { frage: 'Welche Isolation kann zwischen beiden Gruppen wirken?', richtig: 'ethologische Isolation', falsch: ['zeitliche Isolation', 'mechanische Isolation', 'postzygotische Isolation'], erkl: 'Die Weibchen bevorzugen den Ruf der eigenen Gruppe, das Verhalten begrenzt die Paarung.', bild: M.ruf },
        { art: 'sortieren', frage: 'Wo liegt die Schranke?', gruppen: { postzygotisch: ['K mit M'], 'präzygotisch': ['K mit N'], 'keine nachweisbar': ['K mit L'] }, bild: M.kreuz },
        { frage: 'Welche zwei Stämme gehören nach dem biologischen Artbegriff zu einer Art?', richtig: 'K und L', falsch: ['K und M', 'K und N', 'keines der Paare'], erkl: 'Zu einer Art zählt, was miteinander fruchtbare Nachkommen hat.', bild: M.kreuz },
      ],
      schwer: [
        { frage: 'Wozu dient im Versuch das Rauschen?', richtig: 'Es zeigt, wie oft sich Weibchen auch ohne passenden Ruf nähern.', falsch: ['Es zeigt, welcher der beiden Rufe von Männchen häufiger genutzt wird.', 'Es erhöht die Zahl der Weibchen, die auf die echten Rufe reagieren.', 'Es beweist, dass die Jungen beider Gruppen unfruchtbar sein werden.'], erkl: 'Die Kontrolle liefert den Zufallswert, mit dem man die Reaktionen auf die Rufe vergleicht.', bild: M.ruf },
        { frage: 'Welche Folgerungen sind durch die Daten gedeckt?', richtig: ['Allein der Ruf kann lenken, wohin sich Weibchen bewegen.', 'Die Trennung ist nicht vollständig.', 'Ein Teil der Weibchen nähert sich auch dem fremden Ruf.'], falsch: ['Bastarde beider Gruppen wären sicher unfruchtbar.', 'Die Gruppen leben in verschiedenen Lebensräumen.'], erkl: 'Geprüft wurde nur die Reaktion auf Rufe. Über Nachkommen und Lebensraum sagt der Versuch nichts.', bild: M.ruf },
        { art: 'offen', frage: 'Stamm K und Stamm M paaren sich häufig. Erkläre, warum sie trotzdem als getrennte Arten gelten können und welche Selektion nun zu erwarten ist, wenn beide im selben Gebiet leben.', muster: 'Die Nachkommen sind unfruchtbar, es findet also kein dauerhafter Genfluss zwischen den Genpools statt. Das ist eine postzygotische Isolation. Die Paarung mit dem anderen Stamm kostet Zeit und Energie ohne Enkel. Tiere, die Partner des eigenen Stamms erkennen und bevorzugen, haben höhere Fitness, sodass sich präzygotische Schranken verstärken können.', punkte: ['kein Genfluss', 'postzygotisch', 'Kosten für die Fitness', 'Verstärkung präzygotischer Schranken'], bild: M.kreuz },
      ] },
  ],
};
