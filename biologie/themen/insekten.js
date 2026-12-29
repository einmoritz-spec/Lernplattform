import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  heu: linien({ titel: 'Körperlänge einer jungen Heuschrecke', modell: true, x: 'Zeit in Tagen', y: 'Körperlänge in mm', reihen: [['ein Tier', [[0, 8], [9, 8], [10, 11], [19, 11], [20, 15], [29, 15], [30, 20], [39, 20], [40, 27], [49, 27], [50, 40], [60, 40]]]] }),
};
const B = begriffe([
  ['Chitin', 'fester, leichter Stoff des Außenskeletts'],
  ['Außenskelett', 'feste Hülle, die den Körper von außen stützt und schützt'],
  ['Tracheen', 'Röhren, die Luft direkt zu den Organen leiten'],
  ['Facettenauge', 'Auge aus vielen Einzelaugen'],
  ['Metamorphose', 'Umwandlung von der Larve zum erwachsenen Tier'],
  ['Puppe', 'Ruhestadium, in dem der Körper umgebaut wird'],
  ['Häutung', 'Abstreifen des zu klein gewordenen Außenskeletts'],
  ['offener Blutkreislauf', 'Kreislauf, bei dem das Blut die Organe frei umspült'],
]);
const A = aussagen([
  'Insekten haben sechs Beine.',
  'Die Flügel sitzen an der Brust.',
  'Käfer haben ein Puppenstadium.',
  'Tracheen bringen Luft direkt zu den Organen.',
  'Insekten müssen sich beim Wachsen häuten.',
], [
  ['Spinnen sind Insekten.', 'Spinnen haben acht Beine, keine Flügel und keinen abgesetzten Kopf. Sie bilden eine eigene Gruppe.'],
  ['Ein kleiner Käfer wächst noch zu einem großen heran.', 'Nach dem Schlüpfen aus der Puppe wächst ein Käfer nicht mehr. Nur die Larven wachsen.'],
  ['Das Blut der Insekten versorgt die Muskeln mit Sauerstoff.', 'Den Sauerstoff bringen die Tracheen, das Blut transportiert Nährstoffe.'],
  ['Heuschrecken verpuppen sich.', 'Heuschrecken haben eine unvollständige Metamorphose ohne Puppe.'],
]);
export default {
  einstieg: 'Mehr als die Hälfte aller bekannten Tierarten sind Insekten. Ihr Bauplan ist ein Erfolgsmodell.',
  abschnitte: [
    { titel: 'Der Bauplan', teile: [
      bild('heuschrecke', 'Wanderheuschrecke'),
      'Der Körper eines **Insekts** besteht aus Kopf, Brust und Hinterleib. An der Brust sitzen **drei Beinpaare** und meist zwei Flügelpaare. Ein **Außenskelett** aus **Chitin** stützt und schützt. Es wächst nicht mit, deshalb müssen sich Insekten häuten.',
      { art: 'tabelle', kopf: ['Merkmal', 'Insekt', 'Wirbeltier'], zeilen: [['Skelett', 'außen, aus Chitin', 'innen, aus Knochen oder Knorpel'], ['Atmung', 'Tracheen', 'Kiemen, Lunge oder Haut'], ['Blutkreislauf', 'offen, Blut umspült die Organe', 'geschlossen, Blut in Gefäßen'], ['Nervensystem', 'Strickleiternervensystem am Bauch', 'Rückenmark am Rücken']] },
      '**Tracheen** sind feine Röhren. Durch Öffnungen an Brust und Hinterleib gelangt Luft hinein und direkt zu allen Organen. Das Blut transportiert deshalb kaum Sauerstoff.',
      { art: 'merke', text: 'Insekten haben Kopf, Brust und Hinterleib, sechs Beine, ein Außenskelett und Tracheen.' },
    ] },
    { titel: 'Angepasst', teile: [
      'Mundwerkzeuge passen zur Nahrung: Käfer beißen, Schmetterlinge saugen mit einem Rüssel, Stechmücken stechen und saugen, Fliegen tupfen und lecken. Auch die Beine sind verschieden: Laufbein, Sprungbein, Grabbein, Schwimmbein oder Sammelbein der Biene.',
    ] },
    { titel: 'Vom Ei zum fertigen Insekt', teile: [
      { art: 'tabelle', kopf: ['Vollständige Metamorphose', 'Unvollständige Metamorphose'], zeilen: [['Ei, Larve, **Puppe**, erwachsenes Tier', 'Ei, Larve, erwachsenes Tier'], ['Larve sieht ganz anders aus', 'Larve ähnelt dem erwachsenen Tier'], ['Biene, Käfer, Schmetterling, Fliege', 'Heuschrecke, Libelle, Wanze, Ohrwurm']] },
      bild('f-pfauenauge', 'Tagpfauenauge: Aus der Raupe wird in der Puppe ein Falter.'),
      'Raupe und Schmetterling fressen Verschiedenes. So machen sie sich gegenseitig keine Konkurrenz.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Spinnen sind Insekten.', richtig: 'Spinnen haben acht Beine, keine Flügel und keinen abgesetzten Kopf. Sie bilden eine eigene Gruppe.' },
      { art: 'irrtum', falsch: 'Ein kleiner Käfer wächst noch zu einem großen heran.', richtig: 'Nach dem Schlüpfen aus der Puppe wächst ein Käfer nicht mehr. Nur die Larven wachsen.' },
    ] },
  ],
  versuche: [
    { titel: 'Wohin laufen Asseln?', frage: 'Bevorzugen Asseln feuchte oder trockene Orte?', material: ['flache Schale mit Deckel', 'Filterpapier', 'Wasser', '10 Kellerasseln', 'Stoppuhr', 'Pinsel'], schritte: ['Lege die eine Hälfte der Schale mit feuchtem, die andere mit trockenem Filterpapier aus.', 'Setze die Asseln mit dem Pinsel in die Mitte und decke die Schale dunkel ab.', 'Zähle nach 2, 4, 6, 8 und 10 Minuten, wie viele Tiere auf jeder Seite sitzen.', 'Bringe die Tiere danach an ihren Fundort zurück.'], beobachtung: 'Nach wenigen Minuten sitzen die meisten Asseln auf der feuchten Seite.', auswertung: ['Asseln sind Krebstiere und atmen mit kiemenartigen Organen. Sie müssen feucht bleiben. Licht und Temperatur waren auf beiden Seiten gleich, deshalb liegt der Unterschied an der Feuchtigkeit.'], sicherheit: 'Mit lebenden Tieren behutsam umgehen, Hände waschen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Insekten haben Kopf, Brust und Hinterleib, sechs Beine, ein Außenskelett und Tracheen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('heuschrecke', 4),
        besch('biene', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('heuschrecke'),
        besch('biene'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('heuschrecke', 9, 3),
        besch('biene', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Welche Metamorphose hat das Tier?', gruppen: { 'vollständig': ['Schmetterling', 'Käfer', 'Biene'], 'unvollständig': ['Heuschrecke', 'Libelle', 'Wanze'] } },
        { art: 'reihenfolge', frage: 'Ordne die Entwicklung des Tagpfauenauges.', folge: ['Ei', 'Raupe', 'Puppe', 'Falter'] },
        { frage: 'Wie viele Beine hat ein Insekt?', richtig: 'sechs', falsch: ['acht', 'vier', 'zehn'] },
        { frage: 'Aus welchem Stoff besteht das Außenskelett der Insekten hauptsächlich?', richtig: 'aus Chitin', falsch: ['aus Knochen', 'aus Knorpel', 'aus Holz'], erkl: 'Chitin ist fest und leicht.' },
        { frage: 'Welche Teile sitzen bei einem Insekt an der Brust?', richtig: ['drei Beinpaare', 'die Flügel'], falsch: ['die Fühler', 'die Facettenaugen', 'die Mundwerkzeuge'], erkl: 'Fühler, Augen und Mundwerkzeuge gehören zum Kopf.' },
        { art: 'zuordnen', frage: 'Welcher Beintyp passt zum Tier?', paare: [['Heuschrecke', 'Sprungbein'], ['Maulwurfsgrille', 'Grabbein'], ['Gelbrandkäfer', 'Schwimmbein'], ['Honigbiene', 'Sammelbein']] },
        { frage: 'Wie lang ist das Tier am 25. Tag?', richtig: '15 mm', falsch: ['11 mm', '20 mm', '25 mm'], erkl: 'Zwischen Tag 20 und Tag 29 bleibt die Länge bei 15 mm.', bild: M.heu },
        A.eine,
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Welches Mundwerkzeug passt?', paare: [['Schmetterling', 'Saugrüssel'], ['Maikäfer', 'beißend-kauend'], ['Stechmücke', 'stechend-saugend'], ['Stubenfliege', 'tupfend-leckend']] },
        { frage: 'Du findest ein Tier mit drei Körperabschnitten, sechs Beinen und zwei Flügeln. Was ist es?', richtig: 'ein Insekt', falsch: ['eine Spinne', 'ein Krebstier', 'ein Ringelwurm'], erkl: 'Fliegen und Mücken haben nur ein Flügelpaar, das zweite ist zu Schwingkölbchen umgebildet.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Insekten atmen mit {Tracheen}. Ihr Außenskelett besteht aus {Chitin}. Zwischen Larve und Käfer liegt die {Puppe}.', dazu: ['Kiemen', 'Kalk'] },
        { frage: 'Du findest ein Tier, dessen Junge wie kleine Erwachsene ohne fertige Flügel aussehen. Was folgt daraus?', richtig: 'Seine Metamorphose ist unvollständig.', falsch: ['Seine Metamorphose ist vollständig.', 'Es verpuppt sich vor der letzten Häutung.', 'Es gehört nicht zu den Insekten.'], erkl: 'Ähnelt die Larve dem erwachsenen Tier und fehlt die Puppe, ist die Verwandlung unvollständig.' },
        { art: 'reihenfolge', frage: 'Ordne, was bei der Häutung einer jungen Heuschrecke geschieht.', folge: ['Die alte Hülle wird zu eng', 'Darunter entsteht eine neue, weiche Hülle', 'Die alte Hülle platzt auf und wird abgestreift', 'Das Tier dehnt sich, solange die Hülle weich ist', 'Die neue Hülle härtet aus'] },
        { frage: 'Ein Tier atmet durch Tracheen. Was folgt daraus für seinen Körper?', richtig: ['Luft gelangt durch Öffnungen an Brust und Hinterleib hinein.', 'Das Blut muss kaum Sauerstoff transportieren.'], falsch: ['Es braucht eine Lunge im Brustabschnitt.', 'Es atmet vor allem durch den Mund.', 'Sein Blut fließt nur in geschlossenen Gefäßen.'], erkl: 'Die Röhren leiten die Luft direkt zu den Organen.' },
        { art: 'zahl', frage: 'Wie oft hat sich das Tier in den 60 Tagen gehäutet, wenn jeder Längensprung eine Häutung ist?', wert: 5, einheit: 'Häutungen', tol: 0.001, weg: ['Die Länge springt von 8 auf 11, 15, 20, 27 und 40 mm.'], bild: M.heu },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Vor 300 Millionen Jahren gab es Libellen mit 70 cm Flügelspannweite. Damals enthielt die Luft viel mehr Sauerstoff. Warum können heutige Insekten nicht so groß werden?', muster: 'Eine verbreitete Erklärung lautet: Tracheen leiten Sauerstoff über weite Strecken nur langsam. In großen Körpern käme bei heutigem Sauerstoffgehalt zu wenig Sauerstoff innen an. Außerdem würde ein sehr großes Außenskelett zu schwer.' },
        { art: 'offen', frage: 'Raupen fressen Blätter, Schmetterlinge trinken Nektar. Welcher Vorteil ergibt sich für die Art?', muster: 'Jungtiere und erwachsene Tiere nutzen verschiedene Nahrung und konkurrieren nicht miteinander. Die Raupe ist auf Fressen und Wachsen spezialisiert, der Falter auf Ausbreitung und Fortpflanzung.' },
        { frage: 'Eine Wespe wird mit dem Kopf unter Wasser gehalten, Brust und Hinterleib bleiben an der Luft. Was ist zu erwarten?', richtig: 'Sie kann weiter atmen, denn die Öffnungen sind frei.', falsch: ['Sie erstickt sofort, denn sie atmet durch den Mund.', 'Sie atmet nun das Wasser mit ihren Kiemen am Kopf.', 'Sie erstickt, weil das Blut keinen Kopf erreicht.'], erkl: 'Die Atemöffnungen der Tracheen liegen an Brust und Hinterleib, nicht am Kopf.' },
        { frage: 'Ein Mittel verhindert, dass Raupen neues Chitin bilden. Warum sterben die Raupen beim Wachsen?', richtig: 'Nach der Häutung fehlt ihnen eine stabile Hülle.', falsch: ['Ohne Chitin können sie keine Blätter verdauen.', 'Ihr Außenskelett wächst dann ohne Ende weiter.', 'Ihre inneren Knochen werden dabei nicht hart.'], erkl: 'Wachsende Raupen müssen sich häuten und dabei jedes Mal eine neue Hülle aus Chitin bilden.' },
        { art: 'offen', frage: 'Jemand behauptet: „Die kleine Fliege dort ist noch ein Kind und wird bald zur großen Fliege.“ Beurteile das.', muster: 'Das ist falsch. Fliegen haben eine vollständige Metamorphose, die Jungtiere sind Maden. Hat ein Tier Flügel und ist aus der Puppe geschlüpft, wächst es nicht mehr, weil das Außenskelett fest ist. Die kleine Fliege gehört wohl zu einer kleineren Art oder bekam als Larve wenig Nahrung.', punkte: ['Larve ist eine Made', 'erwachsene Insekten wachsen nicht', 'andere Art oder wenig Nahrung als Larve'] },
        { art: 'offen', frage: 'Erkläre, warum die Kurve wie eine Treppe aussieht und nicht gleichmäßig ansteigt.', muster: 'Das Außenskelett aus Chitin wächst nicht mit. Zwischen den Häutungen kann das Tier deshalb kaum länger werden, obwohl es Masse aufbaut. Direkt nach der Häutung ist die neue Hülle weich und dehnt sich, dann härtet sie aus.', punkte: ['festes Außenskelett', 'Längenzunahme nur bei der Häutung', 'neue Hülle zunächst weich und dehnbar'], bild: M.heu },
        A.berichtige,
      ] },
  ],
};
