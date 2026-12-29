import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'sortieren', frage: 'Reptilien- oder Vogelmerkmal bei Archaeopteryx?', gruppen: { Reptil: ['Zähne im Kiefer', 'lange Schwanzwirbelsäule', 'Krallen an den Fingern'], Vogel: ['Federn', 'Flügel'] } },
        { art: 'reihenfolge', frage: 'Ordne die Entstehung eines Fossils.', folge: ['Tier stirbt', 'Schlamm bedeckt es', 'weiche Teile verwesen', 'Minerale ersetzen harte Teile', 'Schichten darüber werden abgetragen', 'Fossil wird gefunden'] },
        { frage: 'Die Reihenfolge eines Proteins unterscheidet sich zwischen Mensch und Schimpanse an 0, zwischen Mensch und Pferd an 12, zwischen Mensch und Hefe an rund 45 Stellen. Was folgt?', richtig: 'Mensch und Schimpanse sind am nächsten verwandt.', falsch: ['Der Mensch stammt vom Pferd ab.', 'Hefe ist jünger als das Pferd.', 'Alle drei sind gleich nah verwandt.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Fund zeigt einen Vierbeiner mit Knochen wie im Bein von Landtieren, dazu Schwanzflosse und Reste von Kiemen. Beurteile seine Bedeutung.', muster: 'Das Tier verbindet Merkmale von Fischen und Landwirbeltieren, ist also eine Mosaikform. Es stützt die Annahme, dass Landwirbeltiere von Fischen abstammen. Wichtig ist das Alter: Es sollte aus der Zeit stammen, in der der Übergang vermutet wird. Ein direkter Vorfahr muss es nicht sein.' },
        { art: 'offen', frage: 'Warum haben Embryonen von Walen kurzzeitig Anlagen für Hinterbeine?', muster: 'Wale stammen von vierbeinigen Landsäugetieren ab. Teile des Entwicklungsprogramms sind noch vorhanden. Die Anlagen werden angelegt, aber im weiteren Verlauf zurückgebildet. Zusammen mit Beckenresten und Fossilien ist das ein Beleg für die Abstammung.' },
        A.berichtige,
      ] },
  ],
};
