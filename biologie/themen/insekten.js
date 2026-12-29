import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'zuordnen', frage: 'Welches Mundwerkzeug passt?', paare: [['Schmetterling', 'Saugrüssel'], ['Maikäfer', 'beißend-kauend'], ['Stechmücke', 'stechend-saugend'], ['Stubenfliege', 'tupfend-leckend']] },
        { frage: 'Du findest ein Tier mit drei Körperabschnitten, sechs Beinen und zwei Flügeln. Was ist es?', richtig: 'ein Insekt', falsch: ['eine Spinne', 'ein Krebstier', 'ein Ringelwurm'], erkl: 'Fliegen und Mücken haben nur ein Flügelpaar, das zweite ist zu Schwingkölbchen umgebildet.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Insekten atmen mit {Tracheen}. Ihr Außenskelett besteht aus {Chitin}. Zwischen Larve und Käfer liegt die {Puppe}.', dazu: ['Kiemen', 'Kalk'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Vor 300 Millionen Jahren gab es Libellen mit 70 cm Flügelspannweite. Damals enthielt die Luft viel mehr Sauerstoff. Warum können heutige Insekten nicht so groß werden?', muster: 'Tracheen leiten die Luft über weite Strecken nur langsam. In großen Körpern käme bei heutigem Sauerstoffgehalt zu wenig Sauerstoff innen an. Außerdem würde ein sehr großes Außenskelett zu schwer.' },
        { art: 'offen', frage: 'Raupen fressen Blätter, Schmetterlinge trinken Nektar. Welcher Vorteil ergibt sich für die Art?', muster: 'Jungtiere und erwachsene Tiere nutzen verschiedene Nahrung und konkurrieren nicht miteinander. Die Raupe ist auf Fressen und Wachsen spezialisiert, der Falter auf Ausbreitung und Fortpflanzung.' },
        A.berichtige,
      ] },
  ],
};
