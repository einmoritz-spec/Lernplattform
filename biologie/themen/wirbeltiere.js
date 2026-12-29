import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Wirbelsäule', 'gemeinsames Merkmal aller Wirbeltiere, bewegliche Stütze aus Wirbeln'],
  ['Klasse', 'Gruppe von Tieren mit gemeinsamen Merkmalen, zum Beispiel die Vögel'],
  ['innere Befruchtung', 'Verschmelzung von Ei- und Spermienzelle im Körper des Weibchens'],
  ['Fossil', 'versteinerter Rest oder Spur eines Lebewesens aus früherer Zeit'],
  ['Übergangsform', 'Lebewesen mit Merkmalen zweier Gruppen'],
  ['Verwandtschaft', 'Abstammung von gemeinsamen Vorfahren'],
]);
const A = aussagen([
  'Alle Wirbeltiere haben eine Wirbelsäule.',
  'Vögel und Säugetiere sind gleichwarm.',
  'Die ersten Wirbeltiere lebten im Wasser.',
  'Fische befruchten ihre Eier meist außerhalb des Körpers.',
  'Kriechtiere atmen mit Lungen.',
], [
  ['Der Pfeil in der Nahrungskette zeigt vom Fresser zum Futter.', 'Er zeigt zum Fresser, in die Richtung, in die Stoffe und Energie weitergegeben werden.'],
  ['Wechselwarme Tiere haben immer kaltes Blut.', 'In der Sonne kann eine Eidechse über 30 °C warm sein.'],
  ['Schlangen sind keine Wirbeltiere, weil sie so biegsam sind.', 'Schlangen haben eine sehr lange Wirbelsäule mit vielen Wirbeln.'],
  ['Regenwürmer sind Wirbeltiere.', 'Sie haben weder Wirbelsäule noch Knochen.'],
  ['Alle Tiere, die Eier legen, sind Vögel.', 'Auch Fische, Lurche und die meisten Kriechtiere legen Eier.'],
]);
export default {
  einstieg: 'Fünf Klassen, ein Bauplan und eine gemeinsame Geschichte.',
  abschnitte: [
    { titel: 'Der gemeinsame Bauplan', teile: [
      'Alle Wirbeltiere haben ein Skelett im Körperinneren mit **Schädel** und **Wirbelsäule**. Der Körper gliedert sich meist in Kopf, Rumpf und Gliedmaßen, oft kommt ein Schwanz dazu.',
      { art: 'tabelle', kopf: ['Klasse', 'Haut', 'Atmung', 'Temperatur', 'Fortpflanzung'], zeilen: [['Fische', 'Schuppen und Schleim', 'Kiemen', 'wechselwarm', 'meist äußere Befruchtung, Laich'], ['Lurche', 'feucht, nackt', 'Larve Kiemen, später Lunge und Haut', 'wechselwarm', 'meist äußere Befruchtung, Laich im Wasser'], ['Kriechtiere', 'trockene Hornschuppen', 'Lunge', 'wechselwarm', 'innere Befruchtung, Eier an Land'], ['Vögel', 'Federn', 'Lunge mit Luftsäcken', 'gleichwarm', 'innere Befruchtung, Eier mit Kalkschale'], ['Säugetiere', 'Haare', 'Lunge', 'gleichwarm', 'innere Befruchtung, lebende Junge, Milch']] },
    ] },
    { titel: 'Gleichwarm oder wechselwarm', teile: [
      '**Gleichwarme** Tiere halten ihre Temperatur selbst. Sie können auch bei Kälte aktiv sein, brauchen aber viel Nahrung. **Wechselwarme** Tiere sind bei Kälte träge, kommen dafür mit wenig Futter aus.',
    ] },
    { titel: 'Vom Wasser aufs Land', teile: [
      bild('ichthyostega', 'Ichthyostega lebte vor etwa 365 Millionen Jahren. Es hatte noch Fischmerkmale, aber schon Beine.'),
      'Die ersten Wirbeltiere lebten im Wasser. Aus Fischen mit kräftigen, fleischigen Flossen entwickelten sich über sehr viele Generationen Tiere mit Beinen und Lungen. Fossilien wie **Ichthyostega** zeigen Merkmale von Fischen und Lurchen zugleich.',
      { art: 'merke', text: 'Gemeinsame Merkmale weisen auf gemeinsame Vorfahren hin.' },
    ] },
    { titel: 'Nahrungsketten', teile: [
      'Alge → Wasserfloh → Karpfen → Fischotter: Der Pfeil bedeutet **„wird gefressen von“**. Am Anfang steht immer eine Pflanze oder Alge.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der Pfeil in der Nahrungskette zeigt vom Fresser zum Futter.', richtig: 'Er zeigt zum Fresser, in die Richtung, in die Stoffe und Energie weitergegeben werden.' },
      { art: 'irrtum', falsch: 'Wechselwarme Tiere haben immer kaltes Blut.', richtig: 'In der Sonne kann eine Eidechse über 30 °C warm sein.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Gemeinsame Merkmale weisen auf gemeinsame Vorfahren hin.'] }] },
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
        { art: 'zuordnen', frage: 'Zu welcher Klasse gehört das Tier?', paare: [['Pinguin', 'Vögel'], ['Delfin', 'Säugetiere'], ['Hai', 'Fische'], ['Schildkröte', 'Kriechtiere'], ['Molch', 'Lurche']] },
        { frage: 'Welche Wirbeltierklassen sind gleichwarm?', richtig: ['Vögel', 'Säugetiere'], falsch: ['Fische', 'Lurche', 'Kriechtiere'] },
        { art: 'reihenfolge', frage: 'Baue eine Nahrungskette. Beginne mit dem, was gefressen wird.', folge: ['Alge', 'Wasserfloh', 'Karpfen', 'Fischotter'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Tier hat trockene Hornschuppen, atmet mit Lungen und legt Eier an Land. Es ist ein …', richtig: 'Kriechtier', falsch: ['Lurch', 'Fisch', 'Säugetier'] },
        { frage: 'Das Schnabeltier legt Eier. Warum zählt es trotzdem zu den Säugetieren?', richtig: 'Es hat ein Fell und säugt seine Jungen.', falsch: ['Es hat einen Schnabel.', 'Es lebt im Wasser.', 'Es ist wechselwarm.'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Alle Wirbeltiere haben eine {Wirbelsäule}. Tiere, deren Körpertemperatur von der Umgebung abhängt, heißen {wechselwarm}.', dazu: [] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Eine Spitzmaus frisst am Tag etwa so viel, wie sie wiegt. Eine Schlange kommt wochenlang ohne Nahrung aus. Erkläre.', muster: 'Die Spitzmaus ist gleichwarm und sehr klein. Im Verhältnis zu ihrem Volumen hat sie eine große Oberfläche und verliert viel Wärme. Die Energie dafür muss sie über die Nahrung aufnehmen. Die Schlange ist wechselwarm, sie heizt nicht und braucht viel weniger Energie.' },
        { art: 'offen', frage: 'Ichthyostega hatte einen Schwanz mit Flossensaum und vier Beine. Was lässt sich daraus über die Verwandtschaft von Fischen und Lurchen schließen?', muster: 'Es trägt Merkmale beider Gruppen. Das spricht dafür, dass Landwirbeltiere von fischartigen Vorfahren abstammen. Fische und Lurche haben also gemeinsame Vorfahren. Man darf nicht sagen, dass ein heutiger Fisch zum Lurch wurde.' },
        A.berichtige,
      ] },
  ],
};
