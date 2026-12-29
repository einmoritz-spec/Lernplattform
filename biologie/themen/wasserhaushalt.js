import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Turgor', 'Druck des Zellinhalts gegen die Zellwand'],
  ['Plasmolyse', 'Ablösen des Plasmas von der Zellwand durch Wasserverlust'],
  ['Transpiration', 'Verdunstung von Wasser über die Oberfläche der Pflanze'],
  ['Kohäsion', 'Zusammenhalt gleicher Teilchen, hier der Wassermoleküle'],
  ['Adhäsion', 'Haften verschiedener Stoffe aneinander'],
  ['Xerophyt', 'Pflanze trockener Standorte'],
  ['Hygrophyt', 'Pflanze feuchter Standorte'],
  ['Casparyscher Streifen', 'wasserdichte Einlagerung in Wänden der Endodermis'],
  ['hypertonisch', 'mit höherer Konzentration gelöster Teilchen'],
]);
const A = aussagen([
  'Wasser strömt osmotisch zur höheren Konzentration gelöster Teilchen.',
  'Der Transpirationssog braucht kein ATP der Pflanze.',
  'Xerophyten haben oft eingesenkte Spaltöffnungen.',
  'Bei Wassermangel schließen die Spaltöffnungen.',
  'Schattenblätter haben ein dünneres Palisadengewebe.',
], [
  ['Die Wurzel pumpt das Wasser bis in die Krone.', 'Der Wurzeldruck reicht nur wenige Meter. Hauptantrieb ist der Sog durch Verdunstung.'],
  ['Bei der Osmose wandert das Salz durch die Membran.', 'Vor allem Wasser gelangt hindurch. Die gelösten Teilchen werden zurückgehalten.'],
  ['In destilliertem Wasser platzen Pflanzenzellen.', 'Die Zellwand hält dem Druck stand. Tierische Zellen ohne Wand können platzen.'],
  ['Kakteen verdunsten am meisten, weil sie viel Sonne haben.', 'Blätter sind zu Dornen umgebildet, die Kutikula ist dick, viele öffnen ihre Spaltöffnungen nur nachts.'],
]);
export default {
  einstieg: 'Eine große Buche hebt an einem Sommertag mehrere Hundert Liter Wasser in die Krone, ganz ohne Pumpe.',
  abschnitte: [
    { titel: 'Osmose und Saugkraft', teile: [
      '**Osmose** ist die Diffusion von Wasser durch eine selektiv permeable Membran, vom Ort mit wenig gelösten Teilchen zum Ort mit vielen.',
      { art: 'modul', id: 'osmose', titel: 'Zelle in Salzlösung', text: 'Verändere die Salzkonzentration außen.' },
      { art: 'tabelle', kopf: ['Lösung außen', 'Fachwort', 'Folge für die Pflanzenzelle'], zeilen: [['weniger gelöste Teilchen', '**hypotonisch**', 'Wasser strömt ein, Turgor steigt'], ['gleich viele', '**isotonisch**', 'kein Nettostrom'], ['mehr', '**hypertonisch**', 'Wasser strömt aus, **Plasmolyse**']] },
      'Auf erhöhtem Niveau rechnet man mit der **Saugkraft**:',
      { art: 'formel', tex: 'S = O - W', text: 'Saugkraft S gleich osmotischer Wert O minus Wanddruck W' },
      'Bei voller Zelle ist O = W, dann nimmt sie kein Wasser mehr auf. Bei beginnender Plasmolyse ist W = 0 und S = O. **Deplasmolyse** heißt die Umkehr in hypotonischer Lösung.',
    ] },
    { titel: 'Der Weg des Wassers', teile: [
      { art: 'liste', nummern: true, punkte: ['**Wurzelhaare** nehmen Wasser osmotisch auf. Mineralsalz-Ionen werden aktiv aufgenommen.', 'Der **Casparysche Streifen** in der Endodermis zwingt Wasser und Ionen durch die Zellen und macht so eine Kontrolle möglich.', 'Im **Xylem** steigt eine zusammenhängende Wassersäule auf.', 'Durch die **Spaltöffnungen** verdunstet Wasser (**Transpiration**).'] },
      '**Transpirationssog** ist die treibende Kraft. **Kohäsion** hält die Wassermoleküle durch Wasserstoffbrücken zusammen, **Adhäsion** haftet sie an die Gefäßwände.',
      { art: 'merke', text: 'Die Sonne treibt den Wassertransport an: Verdunstung im Blatt zieht den Wasserfaden nach oben.' },
    ] },
    { titel: 'Blätter passen zum Standort', teile: [
      bild('blatt-quer', 'Laubblatt im Querschnitt'),
      { art: 'tabelle', kopf: ['Merkmal', '**Xerophyt** (trocken)', '**Hygrophyt** (feucht)'], zeilen: [['Beispiel', 'Oleander, Kiefer', 'Sumpfdotterblume, viele Regenwaldpflanzen'], ['Kutikula', 'dick', 'dünn'], ['Spaltöffnungen', 'eingesenkt, oft mit Haaren', 'herausgehoben'], ['Oberfläche', 'klein, manchmal Nadeln', 'groß und dünn'], ['Wurzeln', 'tief oder weit verzweigt', 'schwach'], ['Merkmal', '**Sonnenblatt**', '**Schattenblatt**'], ['Fläche', 'kleiner, dicker', 'größer, dünner'], ['Palisadengewebe', 'mehrschichtig', 'einschichtig'], ['Kompensationspunkt', 'höher', 'niedriger']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Wurzel pumpt das Wasser bis in die Krone.', richtig: 'Der Wurzeldruck reicht nur wenige Meter. Hauptantrieb ist der Sog durch Verdunstung.' },
      { art: 'irrtum', falsch: 'Bei der Osmose wandert das Salz durch die Membran.', richtig: 'Vor allem Wasser gelangt hindurch. Die gelösten Teilchen werden zurückgehalten.' },
    ] },
  ],
  versuche: [
    { titel: 'Plasmolyse bei der Küchenzwiebel', frage: 'Wie reagieren Zellen auf eine Salzlösung?', material: ['rote Zwiebel', 'Mikroskop', 'Objektträger', 'Deckgläser', 'Kochsalzlösung (5 %)', 'destilliertes Wasser', 'Filterpapier', 'Pinzette'], schritte: ['Lege ein Stück rote Zwiebelhaut in Wasser und mikroskopiere.', 'Gib Salzlösung an einen Rand des Deckglases und sauge am anderen mit Filterpapier.', 'Zeichne nach 5 Minuten eine Zelle.', 'Sauge nun Wasser durch.'], beobachtung: 'Der farbige Zellinhalt zieht sich von der Wand zurück. Im Wasser dehnt er sich wieder aus.', auswertung: ['Die Vakuole gibt osmotisch Wasser ab, das Plasma löst sich von der Wand. Die Wand ist durchlässig für Salz und formstabil. Die Umkehr zeigt, dass die Zelle noch lebt.'], sicherheit: 'Vorsicht mit der Klinge beim Schneiden.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Die Sonne treibt den Wassertransport an: Verdunstung im Blatt zieht den Wasserfaden nach oben.'] }] },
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
        { art: 'sortieren', frage: 'Xerophyt oder Hygrophyt?', gruppen: { Xerophyt: ['eingesenkte Spaltöffnungen', 'dicke Kutikula'], Hygrophyt: ['herausgehobene Spaltöffnungen', 'große dünne Blätter'] } },
        { art: 'reihenfolge', frage: 'Ordne den Weg des Wassers.', folge: ['Boden', 'Wurzelhaar', 'Endodermis', 'Xylem', 'Schwammgewebe', 'Spaltöffnung', 'Luft'] },
        { art: 'zuordnen', frage: 'Welche Folge hat die Lösung für die Zelle?', paare: [['hypotonisch', 'Turgor steigt'], ['isotonisch', 'kein Nettostrom'], ['hypertonisch', 'Plasmolyse']] },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Eine Zelle hat den osmotischen Wert 0,8 MPa und den Wanddruck 0,3 MPa. Berechne die Saugkraft.', wert: 0.5, einheit: 'MPa', tol: 0.02, weg: ['S = O − W', '0,8 − 0,3 = 0,5 MPa'] },
        { frage: 'Zelle A hat die Saugkraft 0,2 MPa, Nachbarzelle B 0,6 MPa. Wohin strömt Wasser?', richtig: 'von A nach B', falsch: ['von B nach A', 'gar nicht', 'nur nach außen'] },
        { frage: 'Warum darf man Zimmerpflanzen nicht zu stark düngen?', richtig: 'Die Bodenlösung wird hypertonisch, die Wurzel verliert Wasser.', falsch: ['Der Turgor steigt zu stark.', 'Die Spaltöffnungen fallen ab.', 'Dünger enthält zu viel Energie.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Oleanderblätter haben Spaltöffnungen in Einsenkungen mit Haaren. Erkläre die Wirkung mit dem Konzentrationsgefälle.', muster: 'In der Einsenkung sammelt sich feuchte Luft, die Haare bremsen den Wind. Das Gefälle der Wasserdampfkonzentration zwischen Blattinnerem und Außenluft wird flacher. Die Diffusion verläuft langsamer, die Transpiration sinkt. Kohlenstoffdioxid kann weiterhin eintreten, wenn auch langsamer.' },
        { art: 'offen', frage: 'Beschreibe ein Experiment, mit dem du die osmotische Konzentration von Kartoffelzellen bestimmst.', muster: 'Gleich große, gewogene Kartoffelstücke kommen für dieselbe Zeit in Zuckerlösungen verschiedener Konzentration. Danach trocknet man sie ab und wiegt erneut. In verdünnten Lösungen nimmt die Masse zu, in konzentrierten ab. Aus dem Diagramm liest man die Konzentration ohne Massenänderung ab. Dort ist die Lösung isotonisch.', punkte: ['gleiche Stücke', 'Konzentrationsreihe', 'Massenänderung', 'Ablesen bei null'] },
        A.berichtige,
      ] },
  ],
};
