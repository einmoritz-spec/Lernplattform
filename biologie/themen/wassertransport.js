import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { balken } from '../diagramm.js';
const M = {
  mangel: balken({ titel: 'Wachstum in verschiedenen Nährlösungen', modell: true, y: 'Trockenmasse nach 4 Wochen in g', namen: ['alles enthalten', 'ohne Nitrat', 'ohne Phosphat', 'ohne Magnesium', 'nur Wasser'], reihen: [['Maispflanze', [10, 2, 3, 4, 1]]] }),
};
const B = begriffe([
  ['Xylem', 'Leitungsbahn für Wasser und Mineralstoffe'],
  ['Phloem', 'Leitungsbahn für Zucker und andere Nährstoffe'],
  ['Transpiration', 'Abgabe von Wasserdampf durch die Blätter'],
  ['Transpirationssog', 'Zug, der durch Verdunstung das Wasser nach oben befördert'],
  ['Spaltöffnung', 'regelbare Öffnung im Blatt für Gase'],
  ['Schließzellen', 'Zellpaar, das die Spaltöffnung öffnet und schließt'],
  ['Minimumgesetz', 'der knappste Mineralstoff begrenzt das Wachstum'],
  ['Kutikula', 'Wachsschicht, die das Blatt vor Wasserverlust schützt'],
]);
const A = aussagen([
  'Wurzelhaare nehmen Wasser durch Osmose auf.',
  'Im Phloem wird Zucker transportiert.',
  'Bei Wassermangel schließen sich die Spaltöffnungen.',
  'Transpiration kühlt das Blatt.',
  'Zu viel Dünger kann Gewässer belasten.',
], [
  ['Das Herz der Pflanze ist die Wurzel, sie pumpt alles nach oben.', 'Der größte Teil des Wassers wird durch die Verdunstung in den Blättern nach oben gezogen.'],
  ['Viel Dünger hilft viel.', 'Zu viele Salze im Boden entziehen den Wurzeln Wasser. Außerdem begrenzt immer der knappste Stoff das Wachstum.'],
  ['Spaltöffnungen dienen nur der Wasseraufnahme.', 'Durch sie gelangen Gase hinein und hinaus. Wasser wird über die Wurzeln aufgenommen.'],
  ['Xylem und Phloem transportieren dasselbe.', 'Xylem transportiert Wasser und Mineralstoffe, Phloem vor allem Zucker.'],
]);
export default {
  einstieg: 'Eine große Buche kann an einem Sommertag mehrere Hundert Liter Wasser verdunsten. Eine Pumpe hat sie nicht.',
  abschnitte: [
    { titel: 'Aufnahme durch die Wurzel', teile: [
      '**Wurzelhaare** sind Ausstülpungen einzelner Zellen. Sie vergrößern die Oberfläche. Ihr Zellsaft enthält mehr gelöste Stoffe als das Bodenwasser, deshalb strömt Wasser durch **Osmose** hinein. **Mineralstoffe** wie Nitrat und Phosphat werden gezielt und unter Energieaufwand aufgenommen.',
    ] },
    { titel: 'Transport in der Sprossachse', teile: [
      { art: 'tabelle', kopf: ['Leitungsbahn', 'Was sie transportiert', 'Richtung'], zeilen: [['**Xylem** (Holzteil)', 'Wasser und Mineralstoffe', 'von der Wurzel zu den Blättern'], ['**Phloem** (Siebteil)', 'Zucker und andere Nährstoffe', 'von den Blättern zu allen Verbrauchern']] },
      'Aus den Blättern verdunstet Wasser, das ist die **Transpiration**. Dadurch entsteht ein Sog, der die zusammenhängenden Wasserfäden im Xylem nach oben zieht. Dazu kommt ein schwächerer Druck aus der Wurzel.',
    ] },
    { titel: 'Das Laubblatt', teile: [
      bild('blatt-quer'),
      'Durch die **Spaltöffnungen** verlässt Wasserdampf das Blatt, zugleich kommt Kohlenstoffdioxid hinein. Zwei **Schließzellen** regeln die Öffnung. Sind sie prall mit Wasser gefüllt, ist der Spalt offen. Bei Wassermangel schließen sie ihn.',
      { art: 'merke', text: 'Die Verdunstung in den Blättern zieht das Wasser durch das Xylem nach oben.' },
      'Transpiration kühlt das Blatt und seine Umgebung. Unter Bäumen ist es deshalb im Sommer kühler als unter einem Sonnenschirm.',
    ] },
    { titel: 'Düngen', teile: [
      { art: 'tabelle', kopf: ['Mineralstoff', 'Wofür die Pflanze ihn braucht', 'Zeichen bei Mangel'], zeilen: [['Nitrat (Stickstoff)', 'Proteine, Chlorophyll', 'blasse, gelbe Blätter'], ['Phosphat', 'Erbgut, Energiehaushalt, Blüten', 'kümmerlicher Wuchs'], ['Kalium', 'Wasserhaushalt', 'braune Blattränder'], ['Magnesium', 'Chlorophyll', 'gelbe Flecken zwischen den Adern']] },
      'Schon Justus von Liebig machte bekannt: Der Stoff, von dem am wenigsten da ist, begrenzt das Wachstum (**Minimumgesetz**). Überschüssiges Nitrat gelangt ins Grundwasser und in Seen. Dort wachsen Algen zu stark.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Das Herz der Pflanze ist die Wurzel, sie pumpt alles nach oben.', richtig: 'Der größte Teil des Wassers wird durch die Verdunstung in den Blättern nach oben gezogen.' },
      { art: 'irrtum', falsch: 'Viel Dünger hilft viel.', richtig: 'Zu viele Salze im Boden entziehen den Wurzeln Wasser. Außerdem begrenzt immer der knappste Stoff das Wachstum.' },
    ] },
  ],
  versuche: [
    { titel: 'Wie viel Wasser verdunstet ein Zweig?', frage: 'Welchen Einfluss haben die Blätter auf die Wasseraufnahme?', material: ['3 gleiche schmale Messzylinder', '3 ähnliche Zweige (zum Beispiel Flieder)', 'Wasser', 'Speiseöl', 'Stift', 'Föhn'], schritte: ['Fülle die Messzylinder gleich hoch mit Wasser.', 'Stelle Zweig 1 mit allen Blättern, Zweig 2 mit halb so vielen und Zweig 3 ohne Blätter hinein.', 'Gib eine dünne Ölschicht auf das Wasser und markiere den Stand.', 'Lies nach 24 und 48 Stunden ab.', 'Zusatz: Wiederhole den Versuch mit Wind aus dem Föhn (kalt).'], beobachtung: 'Im Glas mit den meisten Blättern sinkt das Wasser am stärksten, ohne Blätter kaum. Wind verstärkt den Verlust.', auswertung: ['Wasser verdunstet vor allem über die Blätter. Die Ölschicht verhindert, dass es direkt aus dem Glas verdunstet. Wind trägt feuchte Luft fort, deshalb verdunstet mehr nach.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Die Verdunstung in den Blättern zieht das Wasser durch das Xylem nach oben.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('blatt-quer', 6),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('blatt-quer', 6),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('blatt-quer', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Was gehört zusammen?', paare: [['Xylem', 'Wasser und Mineralstoffe'], ['Phloem', 'Zucker'], ['Wurzelhaar', 'große Oberfläche'], ['Schließzellen', 'regeln die Spaltöffnung']] },
        { frage: 'Welcher Vorgang zieht das Wasser nach oben?', richtig: 'Transpiration', falsch: ['Fotosynthese', 'Bestäubung', 'Quellung'] },
        { art: 'reihenfolge', frage: 'Ordne den Weg des Wassers.', folge: ['Wurzelhaar', 'Xylem der Wurzel', 'Xylem der Sprossachse', 'Blattader', 'Schwammgewebe', 'Spaltöffnung'] },
        { frage: 'In welcher Leitungsbahn steigt das Wasser von der Wurzel nach oben?', richtig: 'im Xylem', falsch: ['im Phloem', 'im Wurzelhaar', 'in der Kutikula'], erkl: 'Das Xylem oder der Holzteil leitet Wasser und Mineralstoffe.' },
        { frage: 'Welche Stoffe nimmt eine Pflanze vor allem mit der Wurzel aus dem Boden auf?', richtig: ['Wasser', 'Nitrat', 'Phosphat'], falsch: ['Traubenzucker', 'Kohlenstoffdioxid'], erkl: 'Zucker stellt die Pflanze selbst her, Kohlenstoffdioxid kommt durch die Spaltöffnungen.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Wasserdampf verlässt das Blatt durch die {Spaltöffnungen}. Sie werden von zwei {Schließzellen} geregelt. Die Abgabe heißt {Transpiration}.', dazu: ['Wurzelhaare', 'Osmose'] },
        { frage: 'Ohne welchen einzelnen Mineralstoff wächst der Mais am schlechtesten?', richtig: 'ohne Nitrat', falsch: ['ohne Phosphat', 'ohne Magnesium'], erkl: 'Ohne Nitrat werden nur 2 g Trockenmasse gebildet.', bild: M.mangel },
        A.eine,
      ],
      mittel: [
        { frage: 'An welchen Tagen verdunstet eine Pflanze besonders viel?', richtig: ['bei Wind', 'bei trockener Luft', 'bei Wärme'], falsch: ['bei Nebel', 'bei Kälte'] },
        { frage: 'Bei einem Baum wird rundherum ein Ring Rinde mit dem Phloem entfernt. Was passiert?', richtig: 'Die Wurzeln bekommen keinen Zucker mehr und sterben nach einiger Zeit ab.', falsch: ['Die Blätter bekommen sofort kein Wasser mehr.', 'Nichts, die Rinde ist nur Schutz.', 'Der Baum wächst schneller.'] },
        { art: 'zahl', frage: 'Ein Messzylinder zeigt am Montag 80 ml, am Mittwoch 56 ml. Wie viel Milliliter verdunstet der Zweig durchschnittlich am Tag?', wert: 12, einheit: 'ml', tol: 0.0083, weg: ['80 ml − 56 ml = 24 ml', '24 ml : 2 Tage = 12 ml'] },
        { frage: 'Eine Gärtnerin pflanzt einen Strauch um und entfernt dabei viele Wurzelhaare. Warum welkt er?', richtig: 'Er kann weniger Wasser aufnehmen.', falsch: ['Er kann weniger Zucker aufnehmen.', 'Er verdunstet nun viel mehr Wasser.', 'Seine Blätter bilden mehr Wasser.'], erkl: 'Die Wurzelhaare liefern den größten Teil der Oberfläche für die Wasseraufnahme.' },
        { art: 'zuordnen', frage: 'Welcher Mangel passt zur Beobachtung?', paare: [['blasse, gelbe Blätter', 'zu wenig Nitrat'], ['braune Blattränder', 'zu wenig Kalium'], ['gelbe Flecken zwischen den Adern', 'zu wenig Magnesium'], ['kümmerlicher Wuchs, wenig Blüten', 'zu wenig Phosphat']] },
        { art: 'reihenfolge', frage: 'Die Sonne geht auf und erwärmt ein Blatt. Ordne die Folgen.', folge: ['Die Spaltöffnungen sind geöffnet', 'Wasserdampf verlässt das Blatt', 'In den Blattzellen entsteht ein Wassermangel', 'Wasser wird aus dem Xylem nachgezogen', 'Die Wurzel nimmt Wasser aus dem Boden auf'] },
        { frage: 'Wozu dient der Ansatz, der alle Mineralstoffe enthält?', richtig: 'als Kontrolle zum Vergleich mit den anderen', falsch: ['als Vorrat an Lösung für die anderen Gefäße', 'als Nachweis, dass Mais kein Licht braucht', 'als Ansatz, der die Messfehler ganz verhindert'], erkl: 'Erst der Vergleich zeigt, wie stark ein fehlender Stoff das Wachstum hemmt.', bild: M.mangel },
        A.mehrere,
      ],
      schwer: [
        { frage: 'Bei der Seerose liegen die Spaltöffnungen auf der Blattoberseite. Warum?', richtig: 'Die Unterseite liegt auf dem Wasser, dort gäbe es keinen Kontakt zur Luft.', falsch: ['Oben verdunstet weniger Wasser.', 'Die Unterseite hat keine Zellen.', 'So können Fische sie nicht fressen.'] },
        { art: 'offen', frage: 'Schnittblumen halten länger, wenn man sie schräg anschneidet und sofort ins Wasser stellt. Erkläre.', muster: 'Beim Schneiden an der Luft dringen Luftbläschen in das Xylem und unterbrechen die Wasserfäden. Der frische Schnitt entfernt verstopfte Bahnen. Die schräge Fläche ist größer und liegt nicht flach auf dem Glasboden auf.' },
        { art: 'offen', frage: 'Ein Feld bekommt sehr viel Nitrat, die Ernte steigt trotzdem kaum. Der Boden enthält fast kein Phosphat. Erkläre und gib einen Rat.', muster: 'Nach dem Minimumgesetz begrenzt der knappste Stoff das Wachstum, hier das Phosphat. Noch mehr Nitrat hilft nicht und belastet das Grundwasser. Man sollte den Boden untersuchen und gezielt Phosphat düngen.' },
        { frage: 'Auf die Blattunterseite eines Zweiges wird Vaseline gestrichen, bei einem zweiten auf die Oberseite. Der erste verliert viel weniger Wasser. Was folgt?', richtig: 'Die meisten Spaltöffnungen liegen unten.', falsch: ['Die meisten Spaltöffnungen liegen oben.', 'Vaseline wird nur unten vom Blatt verbraucht.', 'Das Wasser verlässt das Blatt nur am Stiel.'], erkl: 'Werden die Öffnungen unten verschlossen, kann dort kaum Wasserdampf entweichen.' },
        { frage: 'An einem heißen Mittag schließt eine Pflanze ihre Spaltöffnungen. Welchen Nachteil nimmt sie damit in Kauf?', richtig: 'Es gelangt weniger Kohlenstoffdioxid ins Blatt.', falsch: ['Es gelangt weniger Licht durch die Blattoberfläche.', 'Sie verliert dadurch deutlich mehr Wasser als zuvor.', 'Ihre Wurzeln geben dann Wasser an den Boden ab.'], erkl: 'Durch die Spalten gehen Wasserdampf und Kohlenstoffdioxid, ohne dieses sinkt die Fotosynthese.' },
        { art: 'offen', frage: 'Du stellst einen weißen Blütenstängel in rot gefärbtes Wasser. Was erwartest du, und was zeigt der Versuch?', muster: 'Nach einigen Stunden färben sich die Adern der Blütenblätter rot. Das Wasser wird mit dem Farbstoff im Xylem nach oben gezogen. Der Antrieb ist vor allem die Verdunstung an Blättern und Blüten.', punkte: ['Blüten färben sich', 'Transport im Xylem', 'Sog durch Verdunstung'] },
        { frage: 'Welche Bedingungen müssen in allen Gefäßen gleich sein, damit der Vergleich gilt?', richtig: ['Lichtmenge und Temperatur', 'Größe der Keimlinge zu Beginn', 'Menge der Lösung'], falsch: ['Gehalt an Nitrat', 'Trockenmasse am Ende'], erkl: 'Nur der untersuchte Mineralstoff darf sich unterscheiden, die Masse am Ende ist das Messergebnis.', bild: M.mangel },
        A.berichtige,
      ] },
  ],
};
