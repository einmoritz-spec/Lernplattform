import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Muskelkontraktion.', folge: ['Aktionspotenzial erreicht die Muskelfaser', 'Calcium wird freigesetzt', 'Bindungsstellen am Aktin werden frei', 'Myosinköpfe binden', 'Köpfe klappen um', 'ATP löst die Köpfe'] },
        { art: 'zahl', frage: 'Eine Hefezelle braucht 60 ATP. Wie viele Moleküle Glucose verbraucht sie dafür durch Gärung?', wert: 30, einheit: 'Moleküle', tol: 0.001, weg: ['Je Glucose 2 ATP.', '60 : 2 = 30'] },
        { frage: 'Pasteur sah: Hefe verbraucht unter Luftabschluss viel mehr Zucker als mit Luft. Warum?', richtig: 'Gärung liefert je Glucose weit weniger ATP.', falsch: ['Hefe wächst ohne Luft schneller.', 'Ohne Luft ist Zucker giftig.', 'Sauerstoff hemmt die Aufnahme von Wasser.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Die Totenstarre setzt einige Stunden nach dem Tod ein und löst sich nach Tagen wieder. Erkläre beides.', muster: 'Nach dem Tod endet die ATP-Bildung. Calcium tritt aus, Myosin bindet an Aktin und kann ohne ATP nicht gelöst werden: Der Muskel bleibt starr. Später zersetzen Enzyme die Proteine, dadurch löst sich die Starre.' },
        { art: 'offen', frage: 'Marathonläufer nehmen unterwegs Kohlenhydrate zu sich, obwohl sie reichlich Fett gespeichert haben. Begründe.', muster: 'Glykogen reicht bei hohem Tempo etwa 90 Minuten. Fett liefert viel Energie, aber langsamer und mit mehr Sauerstoff je ATP. Ist das Glykogen verbraucht, sinkt das Tempo stark. Zugeführte Glucose verzögert das und versorgt auch das Gehirn.' },
        A.berichtige,
      ] },
  ],
};
