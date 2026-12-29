import { aussagen, begriffe, bild } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  masse: linien({ titel: 'Kartoffelstücke nach 2 Stunden in Zuckerlösung', modell: true, x: 'Saccharose in mol/l', y: 'Massenänderung in %', reihen: [['Sorte A', [[0, 12], [0.2, 4], [0.4, -4], [0.6, -12], [0.8, -18]]], ['Sorte B', [[0, 18], [0.2, 11], [0.4, 4], [0.6, -3], [0.8, -10]]]] }),
  spalt: tabelle({ titel: 'Wasserabgabe von Blattstücken in einer Stunde', modell: true, kopf: ['Behandlung', 'Blatt 1 in mg', 'Blatt 2 in mg'], zeilen: [['ohne Vaseline', '120', '60'], ['Oberseite dicht', '105', '58'], ['Unterseite dicht', '20', '4'], ['beide dicht', '5', '2']] }),
};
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
      { art: 'bild', ...S.zustandsdiagramm, unterschrift: 'Osmotisches Zustandsdiagramm: Druck in Abhängigkeit vom Zellvolumen' },
      'So liest du es: Links ist die Zelle plasmolysiert, der Wanddruck ist null. Ab der Grenzplasmolyse gilt: Je mehr Wasser einströmt, desto stärker drückt der Zellinhalt gegen die Wand. Dabei sinkt der osmotische Wert leicht, weil der Zellsaft verdünnt wird. Wo sich O und W schneiden, ist die Saugkraft null.',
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
    { titel: 'Spaltöffnungen zählen', frage: 'Auf welcher Blattseite liegen mehr Spaltöffnungen?', material: ['Fliederblatt oder Efeublatt', 'farbloser Nagellack', 'durchsichtiges Klebeband', 'Objektträger', 'Mikroskop'], schritte: ['Streiche auf Ober- und Unterseite je eine kleine Fläche dünn mit Nagellack ein.', 'Lass ihn trocknen und ziehe ihn mit Klebeband ab.', 'Klebe beide Abdrücke auf einen Objektträger.', 'Zähle die Spaltöffnungen in je fünf Blickfeldern bei gleicher Vergrößerung.', 'Berechne die Mittelwerte und zeichne eine Spaltöffnung mit Schließzellen.'], beobachtung: 'Die Unterseite zeigt viele Spaltöffnungen, die Oberseite keine oder nur sehr wenige.', auswertung: ['Auf der schattigen Unterseite ist die Luft kühler und feuchter. Die Pflanze verliert dort weniger Wasser. Mehrere Blickfelder gleichen zufällige Unterschiede aus.'], sicherheit: 'Nagellack nur in einem gut gelüfteten Raum und nicht neben offenen Flammen verwenden.' },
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
        { frage: 'Welche Kraft hält die Wassersäule im Xylem in sich zusammen?', richtig: 'die Kohäsion zwischen Wassermolekülen', falsch: ['die Adhäsion zwischen Wasser und Salzen', 'der Turgor in den toten Gefäßzellen', 'der aktive Transport in den Gefäßen'], erkl: 'Wassermoleküle ziehen sich durch Wasserstoffbrücken gegenseitig an. Deshalb reißt der Wasserfaden unter Zug normalerweise nicht.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Lösen sich Plasma und Membran durch Wasserverlust von der Zellwand, heißt das {Plasmolyse}. Die Umkehr in einer hypotonischen Lösung ist die {Deplasmolyse}.', dazu: ['Transpiration', 'Osmose'] },
        { art: 'zuordnen', frage: 'Welches Gewebe hat welche Aufgabe beim Wassertransport?', paare: [['Wurzelhaar', 'Wasseraufnahme aus dem Boden'], ['Endodermis', 'Kontrolle der aufgenommenen Stoffe'], ['Xylem', 'Leitung des Wassers nach oben'], ['Schließzellen', 'Regelung der Wasserabgabe']] },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Eine Zelle hat den osmotischen Wert 0,8 MPa und den Wanddruck 0,3 MPa. Berechne die Saugkraft.', wert: 0.5, einheit: 'MPa', tol: 0.02, weg: ['S = O − W', '0,8 − 0,3 = 0,5 MPa'] },
        { frage: 'Zelle A hat die Saugkraft 0,2 MPa, Nachbarzelle B 0,6 MPa. Wohin strömt Wasser?', richtig: 'von A nach B', falsch: ['von B nach A', 'gar nicht', 'nur nach außen'] },
        { frage: 'Warum darf man Zimmerpflanzen nicht zu stark düngen?', richtig: 'Die Bodenlösung wird hypertonisch, die Wurzel verliert Wasser.', falsch: ['Der Turgor steigt zu stark.', 'Die Spaltöffnungen fallen ab.', 'Dünger enthält zu viel Energie.'] },
        { frage: 'Eine Gärtnerin schneidet Rosen unter Wasser an. Welche Begründung trifft zu?', richtig: 'Es gelangt keine Luft in die Gefäße, die Wassersäule bleibt durchgehend.', falsch: ['Die Gefäße nehmen so Zucker auf, der das Wasser aktiv nach oben pumpt.', 'Der Wurzeldruck wird ersetzt, weil das Wasser von unten hineindrückt.', 'Die Schnittfläche wird isotonisch, deshalb steigt kein Wasser mehr auf.'], erkl: 'Eine Luftblase unterbricht den Wasserfaden. Dann kann der Transpirationssog an dieser Stelle kein Wasser mehr nachziehen.' },
        { frage: 'Bei welchen Bedingungen transpiriert eine Pflanze mit offenen Spaltöffnungen stärker? Wähle aus.', richtig: ['Wind streicht über die Blätter', 'die Außenluft ist sehr trocken', 'die Blätter erwärmen sich in der Sonne'], falsch: ['die Luft ist mit Wasserdampf gesättigt', 'das Blatt ist in eine Plastiktüte gehüllt'], erkl: 'Entscheidend ist das Gefälle der Wasserdampfkonzentration vom Blattinneren zur Außenluft. Wind, Trockenheit und Wärme vergrößern es.' },
        { art: 'zahl', frage: 'Eine Zelle hat den osmotischen Wert 1,1 MPa und die Saugkraft 0,4 MPa. Wie groß ist der Wanddruck?', wert: 0.7, einheit: 'MPa', tol: 0.0143, weg: ['Aus S = O − W folgt W = O − S', '1,1 − 0,4 = 0,7 MPa'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Oleanderblätter haben Spaltöffnungen in Einsenkungen mit Haaren. Erkläre die Wirkung mit dem Konzentrationsgefälle.', muster: 'In der Einsenkung sammelt sich feuchte Luft, die Haare bremsen den Wind. Das Gefälle der Wasserdampfkonzentration zwischen Blattinnerem und Außenluft wird flacher. Die Diffusion verläuft langsamer, die Transpiration sinkt. Kohlenstoffdioxid kann weiterhin eintreten, wenn auch langsamer.' },
        { art: 'offen', frage: 'Beschreibe ein Experiment, mit dem du die osmotische Konzentration von Kartoffelzellen bestimmst.', muster: 'Gleich große, gewogene Kartoffelstücke kommen für dieselbe Zeit in Zuckerlösungen verschiedener Konzentration. Danach trocknet man sie ab und wiegt erneut. In verdünnten Lösungen nimmt die Masse zu, in konzentrierten ab. Aus dem Diagramm liest man die Konzentration ohne Massenänderung ab. Dort ist die Lösung isotonisch.', punkte: ['gleiche Stücke', 'Konzentrationsreihe', 'Massenänderung', 'Ablesen bei null'] },
        { frage: 'In eine Rinde wird rundum ein Ring geschnitten, der nur bis zum Holz reicht. Die Blätter welken zunächst nicht. Warum?', richtig: 'Das Xylem liegt im Holz und bleibt beim Ringeln unverletzt.', falsch: ['Die Rinde leitet das Wasser und wächst sofort wieder zusammen.', 'Die Blätter nehmen nun ihr gesamtes Wasser aus der Luft auf.', 'Der Wurzeldruck presst das Wasser außen an der Wunde vorbei.'], erkl: 'Wasser steigt im Xylem des Holzes auf. Mit der Rinde wird vor allem das Phloem durchtrennt, das Zucker transportiert.' },
        { frage: 'Ein Gift legt in den Wurzelzellen die ATP-Bildung lahm. Welche Folge ist zuerst zu erwarten?', richtig: 'Weniger Ionen werden aufgenommen, dadurch sinkt auch der Wassereinstrom.', falsch: ['Die Wassersäule im Xylem reißt, weil die Kohäsion ATP verbraucht.', 'Die Verdunstung im Blatt endet, weil Diffusion ATP aus der Wurzel braucht.', 'Mehr Ionen strömen ein, weil die Wurzel sie nicht mehr abhalten muss.'], erkl: 'Ionen werden aktiv aufgenommen und erzeugen das osmotische Gefälle, dem das Wasser folgt. Transpiration und Kohäsion brauchen selbst kein ATP.' },
        { art: 'offen', frage: 'Eine Schülerin will zeigen, dass Blätter die Wasseraufnahme antreiben. Sie stellt einen beblätterten Zweig in ein offenes Glas mit Wasser und misst nach zwei Tagen den gesunkenen Wasserstand. Beurteile den Versuchsaufbau und verbessere ihn.', muster: 'Das Wasser kann auch direkt von der offenen Oberfläche verdunsten, die Abnahme lässt sich deshalb nicht dem Zweig zuordnen. Die Oberfläche muss zum Beispiel mit Öl abgedeckt werden. Außerdem fehlt ein Vergleich: Ein gleicher Ansatz mit entblättertem Zweig prüft den Einfluss der Blätter. Beide stehen bei gleichen Bedingungen, mehrere Parallelansätze sichern das Ergebnis ab.', punkte: ['Verdunstung von der Oberfläche verhindern', 'Kontrollansatz ohne Blätter', 'gleiche Bedingungen', 'Wiederholungen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Um wie viel Prozent ändert sich die Masse von Sorte A in 0,6 mol/l Saccharose?', richtig: 'Sie nimmt um 12 % ab.', falsch: ['Sie nimmt um 12 % zu.', 'Sie nimmt um 4 % ab.', 'Sie nimmt um 18 % ab.'], erkl: 'Bei 0,6 mol/l liegt der Wert von Sorte A bei −12 %. Negative Werte bedeuten Wasserverlust.', bild: M.masse },
        { frage: 'Bei welcher Behandlung gibt Blatt 1 am wenigsten Wasser ab?', richtig: 'beide Seiten dicht', falsch: ['Unterseite dicht', 'Oberseite dicht', 'ohne Vaseline'], erkl: 'Sind beide Seiten bedeckt, ist die Verdunstung fast vollständig unterbunden.', bild: M.spalt },
        { art: 'zahl', frage: 'Wie viel mg Wasser gibt Blatt 1 ohne Vaseline in einer Stunde ab?', wert: 120, einheit: 'mg', tol: 0.001, weg: ['Der Wert steht in der Zeile ohne Vaseline in der Spalte für Blatt 1.'], bild: M.spalt },
      ],
      mittel: [
        { frage: 'In welcher Lösung ist Sorte A etwa isotonisch zu ihren Zellen?', richtig: 'etwa 0,3 mol/l', falsch: ['etwa 0,5 mol/l', 'etwa 0,1 mol/l', 'etwa 0,8 mol/l'], erkl: 'Die Kurve von Sorte A schneidet die Nulllinie zwischen 0,2 und 0,4 mol/l. Dort gibt es keinen Nettostrom von Wasser.', bild: M.masse },
        { frage: 'Wo liegen bei Blatt 1 die meisten Spaltöffnungen?', richtig: 'auf der Unterseite', falsch: ['auf der Oberseite', 'beidseitig gleich viele', 'nur am Blattstiel'], erkl: 'Wird die Unterseite bedeckt, sinkt die Wasserabgabe stark, beim Bedecken der Oberseite kaum.', bild: M.spalt },
        { frage: 'Welche Aussagen lassen sich für eine Lösung mit 0,4 mol/l ablesen?', richtig: ['Sorte A verliert an Masse.', 'Sorte B gewinnt an Masse.', 'Die Zellen von Sorte B haben den höheren osmotischen Wert.'], falsch: ['Die Lösung ist für beide Sorten isotonisch.', 'Sorte A nimmt netto Wasser auf.'], erkl: 'Bei 0,4 mol/l liegt Sorte A unter und Sorte B über null. Die Zellen von Sorte B enthalten also mehr gelöste Teilchen.', bild: M.masse },
      ],
      schwer: [
        { frage: 'Blatt 2 stammt von einer anderen Art mit gleich großen Blattstücken. Welche Deutung passt am besten?', richtig: 'Es schränkt die Verdunstung stärker ein, wie bei einem Xerophyten.', falsch: ['Es verdunstet stärker über die Oberseite, wie bei einer Schwimmblattpflanze.', 'Es hat mehr offene Spaltöffnungen, wie bei einem Hygrophyten.', 'Es besitzt keine Kutikula, deshalb verliert es besonders wenig Wasser.'], erkl: 'Blatt 2 gibt in jeder Behandlung weniger Wasser ab. Dazu passen eine dicke Kutikula und wenige oder eingesenkte Spaltöffnungen.', bild: M.spalt },
        { art: 'zahl', frage: 'Schätze aus Blatt 1: Wie viel mg Wasser pro Stunde gehen ohne Vaseline über die Unterseite ab? Ziehe den Wert mit dichter Unterseite vom unbehandelten Wert ab.', wert: 100, einheit: 'mg', tol: 0.001, weg: ['Mit dichter Unterseite verdunstet der Rest über die übrige Fläche: 20 mg', '120 − 20 = 100 mg'], bild: M.spalt },
        { art: 'offen', frage: 'Erkläre mit der Gleichung $S = O - W$, warum die Stücke in destilliertem Wasser nur begrenzt an Masse zunehmen.', muster: 'In destilliertem Wasser strömt Wasser in die Zellen, die Vakuole vergrößert sich und drückt das Plasma gegen die Wand. Mit zunehmender Füllung steigt der Wanddruck W, während der osmotische Wert O durch Verdünnung etwas sinkt. Die Saugkraft S nimmt ab. Bei W gleich O ist S null, es wird netto kein Wasser mehr aufgenommen, die Zellen platzen nicht.', punkte: ['Wanddruck steigt', 'Saugkraft sinkt', 'kein Nettoeinstrom bei S gleich null', 'feste Zellwand'], bild: M.masse },
      ] },
  ],
};
