import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { balken, linien } from '../diagramm.js';
const M = {
  hefe: linien({ titel: 'Gasbildung von Bäckerhefe ohne Luft mit drei Zuckern', modell: true, x: 'Zeit in min', y: 'CO₂ in ml', reihen: [['Glucose', [[0, 0], [10, 4], [20, 11], [30, 19]]], ['Saccharose', [[0, 0], [10, 3], [20, 9], [30, 17]]], ['Lactose', [[0, 0], [10, 0], [20, 0.5], [30, 0.5]]]] }),
  lauf: balken({ titel: 'Anteile an der ATP-Bereitstellung beim Laufen', modell: true, y: 'Anteil in %', namen: ['100 m', '400 m', '1500 m', 'Marathon'], reihen: [['Kreatinphosphat', [55, 12, 5, 1]], ['Gärung', [40, 50, 20, 1]], ['Zellatmung', [5, 38, 75, 98]]] }),
};
const B = begriffe([
  ['Gärung', 'Abbau von Glucose ohne Sauerstoff zu energiereichen Endprodukten'],
  ['Lactat', 'Salz der Milchsäure, Endprodukt im arbeitenden Muskel'],
  ['Kreatinphosphat', 'schneller Energiespeicher im Muskel, der ADP zu ATP auflädt'],
  ['Sarkomer', 'kleinste arbeitende Einheit des Muskels'],
  ['Aktin', 'dünnes Filament des Muskels'],
  ['Myosin', 'dickes Filament mit beweglichen Köpfen'],
  ['Totenstarre', 'Versteifung nach dem Tod, weil ATP zum Lösen der Myosinköpfe fehlt'],
  ['Sauerstoffschuld', 'erhöhter Sauerstoffbedarf nach starker Belastung'],
]);
const A = aussagen([
  'Bei der Milchsäuregärung entsteht kein Kohlenstoffdioxid.',
  'Calcium-Ionen lösen die Kontraktion aus.',
  'ATP löst Myosin vom Aktin.',
  'Die Gärung regeneriert NAD⁺.',
  'Hefe kann mit und ohne Sauerstoff Energie gewinnen.',
], [
  ['Milchsäure verursacht Muskelkater.', 'Lactat ist nach ein bis zwei Stunden abgebaut, Muskelkater kommt erst am nächsten Tag. Ursache sind feine Verletzungen der Fasern.'],
  ['Aktin und Myosin werden bei der Kontraktion kürzer.', 'Die Filamente behalten ihre Länge und gleiten ineinander.'],
  ['Bei der Gärung entsteht das ATP in der Atmungskette.', 'Es entsteht nur in der Glykolyse. Die Atmungskette steht still.'],
  ['Die Milchsäuregärung liefert mehr ATP je Glucose als die Zellatmung.', 'Sie liefert nur 2 ATP, aber sehr schnell.'],
]);
export default {
  einstieg: 'Beim 400-Meter-Lauf fehlt den Muskeln auf den letzten Metern der Sauerstoff. Weiter geht es trotzdem.',
  abschnitte: [
    { titel: 'Energie ohne Sauerstoff', teile: [
      'Fehlt Sauerstoff, stoppt die Atmungskette und NADH staut sich. Die Glykolyse braucht aber NAD⁺. **Gärungen** regenerieren es.',
      { art: 'formel', tex: '\\ce{C6H12O6 -> 2 C3H6O3}', text: 'Milchsäuregärung: aus Glucose entsteht Milchsäure, dazu 2 ATP.' },
      { art: 'formel', tex: '\\ce{C6H12O6 -> 2 C2H5OH + 2 CO2}', text: 'Alkoholische Gärung der Hefe: Ethanol und Kohlenstoffdioxid, dazu 2 ATP.' },
      { art: 'tabelle', kopf: ['Merkmal', 'Zellatmung', 'Milchsäuregärung'], zeilen: [['Sauerstoff', 'nötig', 'nicht nötig'], ['ATP je Glucose', 'etwa 30 bis 32', '2'], ['Endprodukte', 'Kohlenstoffdioxid, Wasser', 'Lactat'], ['Tempo der ATP-Bildung', 'langsamer', 'sehr schnell']] },
      'Lactat ist kein Abfall: Herz, andere Muskeln und Leber verwerten es weiter. Muskelkater kommt nicht von Milchsäure, sondern von winzigen Rissen in den Muskelfasern.',
    ] },
    { titel: 'Energie beim Sport', teile: [
      { art: 'tabelle', kopf: ['Quelle', 'Reicht etwa', 'Beispiel'], zeilen: [['vorhandenes ATP und Kreatinphosphat', 'bis 10 Sekunden', 'Sprint, Sprung'], ['Milchsäuregärung', '1 bis 2 Minuten', '400-Meter-Lauf'], ['Zellatmung mit Glucose', 'bis rund 90 Minuten', 'Fußballspiel'], ['Zellatmung mit Fetten', 'viele Stunden', 'Wandern']] },
      'Die Übergänge sind fließend.',
    ] },
    { titel: 'So verkürzt sich ein Muskel', teile: [
      bild('muskel', 'Sarkomer: Aktin und Myosin gleiten ineinander.'),
      { art: 'liste', nummern: true, punkte: ['Ein Aktionspotenzial setzt Calcium-Ionen aus dem sarkoplasmatischen Retikulum frei.', 'Calcium gibt die Bindungsstellen am **Aktin** frei.', '**Myosinköpfe** binden und klappen um. Die Filamente gleiten ineinander.', 'Neues ATP löst die Myosinköpfe wieder vom Aktin.', 'Die Spaltung von ATP spannt die Köpfe erneut.'] },
      bild('muskel-zyklus', 'Querbrückenzyklus'),
      { art: 'merke', text: 'Gärung regeneriert NAD⁺, damit die Glykolyse weiterlaufen kann. Sie liefert nur 2 ATP je Glucose.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Milchsäure verursacht Muskelkater.', richtig: 'Lactat ist nach ein bis zwei Stunden abgebaut, Muskelkater kommt erst am nächsten Tag. Ursache sind feine Verletzungen der Fasern.' },
      { art: 'irrtum', falsch: 'Aktin und Myosin werden bei der Kontraktion kürzer.', richtig: 'Die Filamente behalten ihre Länge und gleiten ineinander.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Gärung regeneriert NAD⁺, damit die Glykolyse weiterlaufen kann. Sie liefert nur 2 ATP je Glucose.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('muskel', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('muskel'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('muskel', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Welche Art der Energiegewinnung?', gruppen: { 'alkoholische Gärung': ['Hefeteig', 'Weinherstellung'], 'Milchsäuregärung': ['Joghurt', 'Endspurt im Muskel'], Zellatmung: ['Dauerlauf'] } },
        { frage: 'Wozu dient die Gärung der Zelle?', richtig: 'NAD⁺ für die Glykolyse zurückgewinnen', falsch: ['Sauerstoff herstellen', 'Glucose aufbauen', 'Wasser speichern'] },
        { frage: 'Welche Produkte entstehen bei der alkoholischen Gärung der Hefe?', richtig: 'Ethanol und Kohlenstoffdioxid', falsch: ['Lactat und Kohlenstoffdioxid', 'Ethanol und Sauerstoff', 'Lactat und Wasser'], erkl: 'Aus Glucose entstehen zwei Moleküle Ethanol und zwei Moleküle Kohlenstoffdioxid.' },
        { art: 'zuordnen', frage: 'Ordne den Begriffen die passende Beschreibung zu.', paare: [['Aktin', 'dünnes Filament'], ['Myosin', 'dickes Filament mit Köpfen'], ['Sarkomer', 'kleinste arbeitende Einheit'], ['sarkoplasmatisches Retikulum', 'Speicher für Calcium-Ionen']] },
        { frage: 'Welche Aussagen über Lactat sind richtig?', richtig: ['Der Herzmuskel kann es als Brennstoff nutzen.', 'Die Leber kann es weiterverwerten.'], falsch: ['Es verursacht den Muskelkater am nächsten Tag.', 'Es entsteht bei der alkoholischen Gärung.'], erkl: 'Lactat ist ein verwertbarer Stoff. Muskelkater beruht auf feinen Rissen in den Muskelfasern.' },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Muskelkontraktion.', folge: ['Aktionspotenzial erreicht die Muskelfaser', 'Calcium wird freigesetzt', 'Bindungsstellen am Aktin werden frei', 'Myosinköpfe binden', 'Köpfe klappen um', 'ATP löst die Köpfe'] },
        { art: 'zahl', frage: 'Eine Hefezelle braucht 60 ATP. Wie viele Moleküle Glucose verbraucht sie dafür durch Gärung?', wert: 30, einheit: 'Moleküle', tol: 0.001, weg: ['Je Glucose 2 ATP.', '60 : 2 = 30'] },
        { frage: 'Pasteur sah: Hefe verbraucht unter Luftabschluss viel mehr Zucker als mit Luft. Warum?', richtig: 'Gärung liefert je Glucose weit weniger ATP.', falsch: ['Hefe wächst ohne Luft schneller.', 'Ohne Luft ist Zucker giftig.', 'Sauerstoff hemmt die Aufnahme von Wasser.'] },
        { frage: 'Beim Herstellen von Sauerkraut wird der Kohl fest eingestampft und abgedeckt. Warum?', richtig: 'Ohne Luft vergären die Milchsäurebakterien Zucker zu Milchsäure.', falsch: ['Ohne Luft bilden die Milchsäurebakterien Ethanol zum Haltbarmachen.', 'Durch den Druck entsteht Milchsäure auch ohne jedes Lebewesen.', 'Mit wenig Luft betreiben die Bakterien mehr Zellatmung und säuern.'], erkl: 'Unter Luftabschluss läuft die Milchsäuregärung, die Säure hemmt andere Mikroorganismen.' },
        { frage: 'Ein Gewichtheber stemmt eine Last in etwa 3 Sekunden. Woher stammt das ATP vor allem?', richtig: 'aus vorhandenem ATP und Kreatinphosphat', falsch: ['aus der Zellatmung mit Fettsäuren', 'aus der alkoholischen Gärung im Muskel', 'aus der Zellatmung mit Leberglykogen'], erkl: 'Für wenige Sekunden reichen die sofort verfügbaren Speicher im Muskel.' },
        { art: 'zahl', frage: 'Ein Muskel braucht 600 ATP. Wie viele Glucosemoleküle mehr verbraucht er bei Gärung als bei Zellatmung mit 30 ATP je Glucose?', wert: 280, einheit: 'Moleküle', tol: 0.001, weg: ['Gärung: 600 : 2 = 300', 'Zellatmung: 600 : 30 = 20', '300 − 20 = 280'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Die Totenstarre setzt einige Stunden nach dem Tod ein und löst sich nach Tagen wieder. Erkläre beides.', muster: 'Nach dem Tod endet die ATP-Bildung. Calcium tritt aus, Myosin bindet an Aktin und kann ohne ATP nicht gelöst werden: Der Muskel bleibt starr. Später zersetzen Enzyme die Proteine, dadurch löst sich die Starre.' },
        { art: 'offen', frage: 'Marathonläufer nehmen unterwegs Kohlenhydrate zu sich, obwohl sie reichlich Fett gespeichert haben. Begründe.', muster: 'Glykogen reicht bei hohem Tempo etwa 90 Minuten. Fett liefert viel Energie, aber langsamer und mit mehr Sauerstoff je ATP. Ist das Glykogen verbraucht, sinkt das Tempo stark. Zugeführte Glucose verzögert das und versorgt auch das Gehirn.' },
        { art: 'offen', frage: 'Ein Gift verhindert, dass Calcium-Ionen in das sarkoplasmatische Retikulum zurückgepumpt werden. Erläutere die Folgen für den Muskel.', muster: 'Calcium bleibt im Zellplasma, die Bindungsstellen am Aktin bleiben frei. Die Myosinköpfe binden immer wieder, solange ATP vorhanden ist, und der Muskel kann nicht erschlaffen. Der dauernde ATP-Verbrauch erschöpft die Speicher. Ohne ATP bleiben die Köpfe am Aktin gebunden.', punkte: ['Calcium bleibt im Zellplasma', 'dauernde Kontraktion', 'hoher ATP-Verbrauch', 'keine Lösung ohne ATP'] },
        { frage: 'Einer Hefe fehlt durch eine Mutation das Enzym, das Ethanal zu Ethanol reduziert. Was folgt unter Luftabschluss?', richtig: 'Die Glykolyse kommt zum Erliegen, weil kein NAD⁺ zurückgewonnen wird.', falsch: ['Die Glykolyse läuft unverändert, weil sie ohne NAD⁺ auskommen kann.', 'Die Hefe bildet nun mehr ATP, weil ein Reaktionsschritt eingespart wird.', 'Die Hefe atmet nun, weil sie dafür keinen Sauerstoff mehr benötigt.'], erkl: 'Bei der Reduktion von Ethanal wird NADH zu NAD⁺ oxidiert, das die Glykolyse braucht.' },
        { frage: 'Welche Vorgänge im Muskel benötigen unmittelbar ATP?', richtig: ['das Lösen der Myosinköpfe vom Aktin', 'das Zurückpumpen von Calcium in das Retikulum'], falsch: ['das Binden eines gespannten Kopfes an Aktin', 'das Ausströmen von Calcium aus dem Retikulum'], erkl: 'Calcium strömt mit seinem Gefälle aus, und der gespannte Kopf bindet ohne weiteres ATP. Lösen und Zurückpumpen kosten ATP.' },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viel Gas ist mit Glucose nach 30 Minuten entstanden?', wert: 19, einheit: 'ml', tol: 0.0263, weg: ['Bei 30 min liegt der Punkt für Glucose bei 19 ml.'], bild: M.hefe },
        { frage: 'Mit welchem Zucker bildet die Hefe fast kein Kohlenstoffdioxid?', richtig: 'Lactose', falsch: ['Glucose', 'Saccharose', 'mit keinem davon'], erkl: 'Die Kurve für Lactose bleibt nahe null.', bild: M.hefe },
        { frage: 'Welcher Weg liefert beim 400-m-Lauf den größten Anteil?', richtig: 'Gärung', falsch: ['Zellatmung', 'Kreatinphosphat', 'alle gleich viel'], erkl: 'Beim 400-m-Lauf entfallen 50 % auf die Gärung.', bild: M.lauf },
      ],
      mittel: [
        { art: 'zahl', frage: 'Berechne die mittlere Gasbildung je Minute mit Glucose zwischen Minute 10 und 30.', wert: 0.75, einheit: 'ml pro min', tol: 0.0667, weg: ['19 ml − 4 ml = 15 ml', '15 : 20 = 0,75 ml pro min'], bild: M.hefe },
        { frage: 'Ein Schwimmwettkampf dauert etwa 15 Minuten. Welchem Lauf im Diagramm ähnelt die Energiebereitstellung dabei am ehesten?', richtig: 'dem Marathon, weil bei langer Dauer die Zellatmung überwiegt', falsch: ['dem 100-m-Lauf, weil im Wasser vor allem Kreatinphosphat dient', 'dem 400-m-Lauf, weil bei langer Dauer die Gärung überwiegt', 'keinem, weil beim Schwimmen keine Zellatmung möglich ist'], erkl: 'Bei 15 Minuten Dauer können Kreatinphosphat und Gärung nur einen kleinen Teil liefern.', bild: M.lauf },
        { frage: 'Welche Aussagen lassen sich aus dem Diagramm ablesen?', richtig: ['Mit längerer Strecke steigt der Anteil der Zellatmung.', 'Schon beim 100-m-Lauf findet Gärung statt.'], falsch: ['Beim Marathon findet überhaupt keine Gärung statt.', 'Beim 400-m-Lauf spielt die Zellatmung keine Rolle.'], erkl: 'Alle Wege laufen nebeneinander, nur ihre Anteile verschieben sich.', bild: M.lauf },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre die Unterschiede zwischen den drei Kurven mit den Eigenschaften von Enzymen.', muster: 'Glucose kann direkt in die Glykolyse eingehen. Saccharose muss erst durch ein Enzym in Glucose und Fructose gespalten werden, deshalb ist die Gasbildung etwas langsamer. Lactose kann Bäckerhefe nicht spalten und kaum aufnehmen, weil ihr passende Proteine fehlen. Enzyme und Transporter sind substratspezifisch.', punkte: ['Glucose direkt nutzbar', 'Saccharose muss gespalten werden', 'kein passendes Enzym für Lactose', 'Substratspezifität'], bild: M.hefe },
        { frage: 'Jemand behauptet, das Gas könne auch aus der Hefe selbst oder aus dem Wasser stammen. Welche Kontrolle prüft das?', richtig: 'Hefe in Wasser ohne Zucker unter gleichen Bedingungen', falsch: ['Zuckerlösung ohne Hefe bei doppelt so hoher Temperatur', 'Hefe mit Glucose in einem offenen Gefäß an der Luft', 'Hefe mit der doppelten Menge Glucose im gleichen Gefäß'], erkl: 'Nur der Zucker wird weggelassen. Entsteht dann kaum Gas, stammt es aus dem Abbau des zugegebenen Zuckers.', bild: M.hefe },
        { art: 'offen', frage: 'Beurteile mithilfe des Diagramms die Aussage: „Beim Sprint nutzt der Muskel nur Kreatinphosphat, beim Marathon nur die Zellatmung.“', muster: 'Die Aussage ist zu einfach. Beim 100-m-Lauf liefert Kreatinphosphat zwar den größten Teil, die Gärung trägt aber mit etwa 40 % stark bei. Beim Marathon stammt fast alles aus der Zellatmung, kleine Anteile kommen dennoch aus den anderen Wegen. Die Wege laufen gleichzeitig und gehen fließend ineinander über.', punkte: ['Gärung beim Sprint', 'Zellatmung beim Marathon fast vollständig', 'fließende Übergänge'], bild: M.lauf },
      ] },
  ],
};
