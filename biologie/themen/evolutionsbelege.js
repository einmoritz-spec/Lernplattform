import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  schicht: tabelle({ titel: 'Funde aus drei Gesteinsschichten', modell: true, kopf: ['Schicht', 'Alter in Mio.', 'Fund'], zeilen: [['A', '365', 'Tier mit vier Beinen'], ['B', '375', 'Fisch mit Armknochen'], ['C', '385', 'Fisch mit Flossen']] }),
  prot: balken({ titel: 'Unterschiede in einem Protein im Vergleich zum Menschen', modell: true, y: 'Anzahl unterschiedlicher Bausteine', namen: ['Rhesusaffe', 'Pferd', 'Huhn', 'Thunfisch', 'Hefe'], reihen: [['Unterschiede', [1, 12, 13, 21, 45]]] }),
};
const B = begriffe([
  ['Fossil', 'erhaltener Rest oder Spur eines Lebewesens aus früherer Zeit'],
  ['Mosaikform', 'Lebewesen mit Merkmalen zweier Gruppen'],
  ['homologe Organe', 'Organe mit gleichem Grundbauplan und gemeinsamer Herkunft'],
  ['analoge Organe', 'Organe mit gleicher Aufgabe, aber verschiedener Herkunft'],
  ['Rudiment', 'zurückgebildetes Organ'],
  ['Leitfossil', 'Fossil, das für einen bestimmten Zeitabschnitt typisch ist'],
  ['Spezialisierung', 'Angepasstheit an besondere Lebensbedingungen'],
]);
const A = aussagen([
  'Archaeopteryx hatte Federn und Zähne.',
  'Homologe Organe weisen auf gemeinsame Vorfahren hin.',
  'Tiefere Gesteinsschichten sind in der Regel älter.',
  'Vogelflügel und Insektenflügel sind analog.',
  'Nur sehr wenige Lebewesen werden zu Fossilien.',
], [
  ['Archaeopteryx ist der direkte Vorfahr aller Vögel.', 'Er zeigt, dass es Übergangsformen gab. Ob gerade er ein direkter Vorfahr war, ist nicht belegt.'],
  ['Fossile Lücken widerlegen die Evolution.', 'Versteinerung ist selten. Lücken sind zu erwarten, und immer neue Funde schließen sie.'],
  ['Haiflosse und Delfinflosse sind homolog als Flossen.', 'Als Flossen entstanden sie unabhängig. Die Delfinflosse ist ein umgewandeltes Vorderbein eines Landsäugetiers.'],
  ['Rudimente sind neu entstehende Organe.', 'Sie sind Reste von Organen, die bei Vorfahren eine größere Rolle spielten.'],
]);
export default {
  einstieg: 'In deinem Arm stecken dieselben Knochen wie in der Flosse eines Wals.',
  abschnitte: [
    { titel: 'Fossilien', teile: [
      bild('ammonit', 'Ammoniten starben vor 66 Millionen Jahren aus.'),
      '**Fossilien** sind Reste oder Spuren früherer Lebewesen. Meist werden sie schnell von Schlamm bedeckt, sodass wenig Sauerstoff herankommt. Harte Teile versteinern. Tiefere Gesteinsschichten sind normalerweise älter. Radioaktive Stoffe im Gestein liefern das Alter in Jahren.',
      { art: 'tabelle', kopf: ['Art des Fossils', 'Beispiel'], zeilen: [['Abdruck', 'Farnblatt in Schiefer'], ['Steinkern', 'Innenraum einer Muschel mit Stein gefüllt'], ['Einschluss', 'Insekt in Bernstein'], ['versteinerte Knochen', 'Saurierskelett']] },
    ] },
    { titel: 'Mosaikformen', teile: [
      bild('archaeopteryx', 'Archaeopteryx verbindet Merkmale von Reptilien und Vögeln.'),
      '**Mosaikformen** (Brückentiere) tragen Merkmale zweier Gruppen. Archaeopteryx lebte vor etwa 150 Millionen Jahren. Heute lebende Beispiele sind das Schnabeltier (legt Eier, säugt) und der Lungenfisch.',
      bild('ichthyostega', 'Ichthyostega hatte Beine und noch einen Fischschwanz.'),
    ] },
    { titel: 'Homologe Organe', teile: [
      bild('homologie', 'Gleicher Grundbauplan bei Mensch, Hund, Vogel und Wal'),
      '**Homologe** Organe haben denselben Grundbauplan, weil sie von einem gemeinsamen Vorfahren stammen, auch wenn sie Verschiedenes leisten. **Analoge** Organe leisten Ähnliches, haben aber verschiedenen Ursprung, zum Beispiel Vogelflügel und Insektenflügel. Sie sind kein Beleg für nahe Verwandtschaft.',
      { art: 'merke', text: 'Homolog: gleiche Herkunft. Analog: gleiche Aufgabe.' },
      '**Rudimente** sind zurückgebildete Organe wie die Beckenknochen der Wale oder das Steißbein des Menschen.',
    ] },
    { titel: 'Spezialisierung und DNA', teile: [
      'Aus wenig spezialisierten Vorfahren entstanden Arten mit besonderen Fähigkeiten: das Pferd mit einer Zehe für schnellen Lauf auf hartem Boden. Spezialisten nutzen eine Nische sehr gut, sind aber bei Veränderungen gefährdet.',
      'Je näher zwei Arten verwandt sind, desto ähnlicher sind DNA und Proteine. Alle Lebewesen nutzen DNA und fast denselben genetischen Code. Das spricht für einen gemeinsamen Ursprung.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Archaeopteryx ist der direkte Vorfahr aller Vögel.', richtig: 'Er zeigt, dass es Übergangsformen gab. Ob gerade er ein direkter Vorfahr war, ist nicht belegt.' },
      { art: 'irrtum', falsch: 'Fossile Lücken widerlegen die Evolution.', richtig: 'Versteinerung ist selten. Lücken sind zu erwarten, und immer neue Funde schließen sie.' },
    ] },
  ],
  versuche: [
    { titel: 'Fossilien nachbilden', frage: 'Wie entstehen Abdruck und Steinkern?', material: ['Muschelschale', 'Knete', 'Gips', 'Wasser', 'Becher', 'Vaseline', 'Pinsel'], schritte: ['Drücke die mit Vaseline bestrichene Schale in die Knete und nimm sie heraus. Das ist der Abdruck.', 'Rühre Gips an und gieße ihn in die Form.', 'Lass ihn 30 Minuten aushärten und löse die Knete.', 'Fülle eine zweite Schale innen mit Gips und löse ihn nach dem Aushärten heraus.'], beobachtung: 'Es entstehen ein Hohlabdruck, ein Abguss mit der Form der Außenseite und ein Steinkern mit der Innenseite.', auswertung: ['Knete steht für Schlamm, Gips für Gestein. In der Natur dauert das meist viele Jahrtausende, und nur wenige Lebewesen werden zu Fossilien.'], sicherheit: 'Gips wird beim Abbinden warm. Nicht in den Ausguss kippen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Homolog: gleiche Herkunft. Analog: gleiche Aufgabe.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('archaeopteryx', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('archaeopteryx'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('archaeopteryx', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Homolog oder analog?', gruppen: { homolog: ['Menschenarm und Walflosse', 'Vorderbein des Hundes und Fledermausflügel'], analog: ['Vogelflügel und Schmetterlingsflügel', 'Grabbein von Maulwurf und Maulwurfsgrille'] } },
        { art: 'zuordnen', frage: 'Welcher Beleg ist gemeint?', paare: [['Ammonit im Kalkstein', 'Fossil'], ['Tier mit Federn und Zähnen', 'Mosaikform'], ['Beckenknochen im Wal', 'Rudiment'], ['Knochen in Arm und Flügel', 'homologe Organe']] },
        { frage: 'Was ist ein Steinkern?', richtig: 'die versteinerte Füllung eines Hohlraums', falsch: ['ein in Harz eingeschlossenes Insekt', 'ein Abdruck eines Blattes im Schiefer', 'ein rundes Gestein aus dem Erdinneren'], erkl: 'Zum Beispiel füllt Schlamm eine Muschelschale und wird hart.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Organe mit gemeinsamer Herkunft heißen {homolog}. Organe mit gleicher Aufgabe, aber verschiedener Herkunft heißen {analog}.', dazu: ['rudimentär', 'fossil'] },
        { art: 'zuordnen', frage: 'Ordne jedem Fund die Art des Fossils zu.', paare: [['Farnwedel im Schiefer', 'Abdruck'], ['Mücke im Bernstein', 'Einschluss'], ['Dinosaurierskelett', 'versteinerte Knochen']] },
        A.eine,
      ],
      mittel: [
        { art: 'sortieren', frage: 'Reptilien- oder Vogelmerkmal bei Archaeopteryx?', gruppen: { Reptil: ['Zähne im Kiefer', 'lange Schwanzwirbelsäule', 'Krallen an den Fingern'], Vogel: ['Federn', 'Flügel'] } },
        { art: 'reihenfolge', frage: 'Ordne die Entstehung eines Fossils.', folge: ['Tier stirbt', 'Schlamm bedeckt es', 'weiche Teile verwesen', 'Minerale ersetzen harte Teile', 'Schichten darüber werden abgetragen', 'Fossil wird gefunden'] },
        { frage: 'Die Reihenfolge eines Proteins unterscheidet sich zwischen Mensch und Schimpanse an 0, zwischen Mensch und Pferd an 12, zwischen Mensch und Hefe an rund 45 Stellen. Was folgt?', richtig: 'Mensch und Schimpanse sind am nächsten verwandt.', falsch: ['Der Mensch stammt vom Pferd ab.', 'Hefe ist jünger als das Pferd.', 'Alle drei sind gleich nah verwandt.'] },
        { frage: 'Kartoffelknollen sind verdickte Sprosse, Knollen der Süßkartoffel verdickte Wurzeln. Beide speichern Stärke. Wie nennt man diese Organe zueinander?', richtig: 'analog', falsch: ['homolog', 'rudimentär', 'identisch'], erkl: 'Gleiche Aufgabe bei verschiedener Herkunft bedeutet Analogie.' },
        { frage: 'Das Schnabeltier gilt als lebende Mosaikform. Welches seiner Merkmale erinnert an Reptilien?', richtig: 'Es legt Eier.', falsch: ['Es hat ein Fell.', 'Es säugt Junge.', 'Es ist warmblütig.'], erkl: 'Eier legen auch Reptilien, die anderen Merkmale sind typisch für Säugetiere.' },
        { frage: 'Welche Beispiele sind Rudimente?', richtig: ['winzige Flügelreste beim Kiwi', 'Steißbein des Menschen'], falsch: ['Flossen eines Karpfens', 'Federn einer Amsel'], erkl: 'Rudimente sind zurückgebildete Organe, die bei Vorfahren eine größere Rolle spielten.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Fund zeigt einen Vierbeiner mit Knochen wie im Bein von Landtieren, dazu Schwanzflosse und Reste von Kiemen. Beurteile seine Bedeutung.', muster: 'Das Tier verbindet Merkmale von Fischen und Landwirbeltieren, ist also eine Mosaikform. Es stützt die Annahme, dass Landwirbeltiere von Fischen abstammen. Wichtig ist das Alter: Es sollte aus der Zeit stammen, in der der Übergang vermutet wird. Ein direkter Vorfahr muss es nicht sein.' },
        { art: 'offen', frage: 'Warum haben Embryonen von Walen kurzzeitig Anlagen für Hinterbeine?', muster: 'Wale stammen von vierbeinigen Landsäugetieren ab. Teile des Entwicklungsprogramms sind noch vorhanden. Die Anlagen werden angelegt, aber im weiteren Verlauf zurückgebildet. Zusammen mit Beckenresten und Fossilien ist das ein Beleg für die Abstammung.' },
        { art: 'zahl', frage: 'Von Kohlenstoff-14 zerfällt in 5730 Jahren jeweils die Hälfte. Ein Knochenrest enthält noch ein Viertel des ursprünglichen Anteils. Wie alt ist er?', wert: 11460, einheit: 'Jahre', tol: 0.001, weg: ['Ein Viertel bedeutet zwei Halbierungen.', '2 · 5730 = 11460'] },
        { art: 'reihenfolge', frage: 'Ordne die Wirbeltiergruppen nach ihrem ersten Auftreten, die älteste zuerst.', folge: ['Fische', 'Amphibien', 'Reptilien', 'Säugetiere', 'Vögel'], erkl: 'Die ersten Säugetiere sind aus Gesteinen bekannt, die deutlich älter sind als die ältesten Vogelfunde.' },
        { art: 'offen', frage: 'Beutelmull in Australien und Maulwurf in Europa sehen sich sehr ähnlich. Der eine ist ein Beuteltier, der andere nicht. Erkläre die Ähnlichkeit.', muster: 'Beide leben grabend im Boden. Unter ähnlichen Bedingungen hatten ähnliche Körperformen Vorteile und setzten sich durch Selektion unabhängig durch. Die Ähnlichkeit ist eine Analogie und kein Beleg für nahe Verwandtschaft. Fortpflanzung und DNA zeigen, dass die Vorfahren verschiedenen Linien angehören.', punkte: ['gleiche Lebensweise', 'unabhängige Selektion', 'Analogie statt naher Verwandtschaft'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welche Schicht ist die älteste?', richtig: 'Schicht C', falsch: ['Schicht B', 'Schicht A', 'alle gleich alt'], erkl: 'Schicht C ist mit 385 Millionen Jahren am ältesten.', bild: M.schicht },
        { art: 'zahl', frage: 'Wie viele Millionen Jahre liegen zwischen den Schichten C und A?', wert: 20, einheit: 'Mio. Jahre', tol: 0.001, weg: ['385 − 365 = 20'], bild: M.schicht },
        { art: 'zahl', frage: 'Lies ab: An wie vielen Stellen unterscheidet sich das Protein des Thunfischs von dem des Menschen?', wert: 21, einheit: 'Stellen', tol: 0.0476, weg: ['Der Balken beim Thunfisch reicht bis 21.'], bild: M.prot },
      ],
      mittel: [
        { frage: 'Welcher Fund verbindet am deutlichsten Merkmale zweier Gruppen?', richtig: 'der Fund aus Schicht B', falsch: ['der Fund aus Schicht C', 'keiner der drei Funde', 'alle drei gleich stark'], erkl: 'Ein Fisch mit Armknochen hat Merkmale von Fischen und von Landwirbeltieren.', bild: M.schicht },
        { art: 'reihenfolge', frage: 'Ordne nach der Verwandtschaft mit dem Menschen, die nächste zuerst. Nutze das Diagramm.', folge: ['Rhesusaffe', 'Pferd', 'Huhn', 'Thunfisch', 'Hefe'], erkl: 'Je weniger Unterschiede, desto näher die Verwandtschaft.', bild: M.prot },
        { frage: 'Warum hat die Hefe die meisten Unterschiede?', richtig: 'Ihr gemeinsamer Vorfahr mit uns ist sehr alt.', falsch: ['Ihr Protein hat eine völlig andere Aufgabe.', 'Sie hat einen ganz anderen genetischen Code.', 'Sie ist erst später als der Mensch entstanden.'], erkl: 'Je länger zwei Linien getrennt sind, desto mehr Veränderungen haben sich angesammelt.', bild: M.prot },
      ],
      schwer: [
        { frage: 'Ein weiterer Fund zeigt eindeutige Spuren eines Vierbeiners in 395 Millionen Jahre altem Gestein. Was folgt daraus?', richtig: 'Der Übergang begann früher als gedacht.', falsch: ['Die Evolution ist damit ganz widerlegt.', 'Die Schichtenfolge ist damit wertlos.', 'Vierbeiner entstanden vor allen Fischen.'], erkl: 'Neue Funde können den angenommenen Zeitpunkt verschieben. Fische gab es schon viel früher.', bild: M.schicht },
        { art: 'offen', frage: 'Jemand sagt: „Das Tier aus Schicht A stammt direkt vom Fisch aus Schicht B ab.“ Prüfe die Aussage.', muster: 'Die Reihenfolge der Schichten passt zu einem Übergang, weil B älter ist als A. Sie beweist aber keine direkte Abstammung. B kann ein Seitenzweig sein, der mit dem wirklichen Vorfahren nur nahe verwandt war. Die meisten Lebewesen wurden nie zu Fossilien.', punkte: ['Alter passt', 'direkter Vorfahr nicht belegbar', 'Lückenhaftigkeit der Funde'], bild: M.schicht },
        { frage: 'Pferd und Huhn unterscheiden sich vom Menschen fast gleich stark, obwohl das Pferd als Säugetier näher verwandt ist. Was ist die richtige Folgerung?', richtig: 'Ein einzelnes Protein reicht nicht für sichere Aussagen.', falsch: ['Huhn und Pferd sind gleich eng mit uns verwandt.', 'Das Huhn gehört deshalb auch zu den Säugetieren.', 'Proteine sagen grundsätzlich nichts über Verwandtschaft.'], erkl: 'Kleine Unterschiede schwanken zufällig, deshalb vergleicht man viele Gene.', bild: M.prot },
      ] },
  ],
};
