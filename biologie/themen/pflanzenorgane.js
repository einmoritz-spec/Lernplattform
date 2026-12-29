import { aussagen, begriffe, besch, bild } from '../helfer.js';
const B = begriffe([
  ['Sprossachse', 'Stängel oder Stamm, trägt Blätter und Blüten'],
  ['Wurzelhaare', 'feine Fortsätze, die Wasser und Mineralstoffe aufnehmen'],
  ['Leitungsbahnen', 'dünne Röhren, in denen Wasser und Nährstoffe fließen'],
  ['Spaltöffnungen', 'kleine Öffnungen im Blatt für Gase und Wasserdampf'],
  ['Fotosynthese', 'Herstellung von Traubenzucker aus Kohlenstoffdioxid und Wasser mit Licht'],
  ['Chlorophyll', 'grüner Blattfarbstoff, der Licht aufnimmt'],
  ['Mineralstoffe', 'Stoffe aus dem Boden, die die Pflanze in kleinen Mengen braucht'],
]);
const A = aussagen([
  'Bei der Fotosynthese entsteht Sauerstoff.',
  'Wurzelhaare vergrößern die Oberfläche der Wurzel.',
  'Der Stamm eines Baumes ist eine verholzte Sprossachse.',
  'Die Möhre ist eine Wurzel.',
  'Pflanzen nehmen Kohlenstoffdioxid aus der Luft auf.',
], [
  ['Pflanzen ernähren sich von Erde.', 'Aus dem Boden kommen nur Wasser und Mineralstoffe. Den größten Teil ihres Körpers bauen sie aus Kohlenstoffdioxid und Wasser auf.'],
  ['Die Kartoffel ist eine Wurzel.', 'Sie ist eine Sprossknolle, erkennbar an den „Augen“, aus denen neue Triebe wachsen. Die Möhre ist dagegen eine Wurzel.'],
  ['Dünger ist die Nahrung der Pflanzen.', 'Dünger liefert nur Mineralstoffe. Ihre Nährstoffe stellt die Pflanze selbst her.'],
  ['Blätter nehmen das Gießwasser auf und leiten es zur Wurzel.', 'Das Wasser wird von den Wurzeln aufgenommen und steigt zu den Blättern.'],
  ['Pflanzen atmen nur, Tiere machen Fotosynthese.', 'Fotosynthese betreiben grüne Pflanzen. Atmen müssen beide.'],
]);
export default {
  einstieg: 'Wurzel, Sprossachse und Blatt arbeiten zusammen.',
  abschnitte: [
    { titel: 'Die Organe', teile: [
      bild('bohnenpflanze', 'Junge Pflanze mit Wurzel, Sprossachse und Blättern'),
      { art: 'tabelle', kopf: ['Organ', 'Aufgabe'], zeilen: [['Wurzel', 'verankert die Pflanze, nimmt Wasser und Mineralstoffe auf, speichert manchmal Nährstoffe'], ['Sprossachse', 'trägt Blätter und Blüten, leitet Wasser und Nährstoffe'], ['Laubblatt', 'stellt mit Licht Traubenzucker her, gibt Wasserdampf ab'], ['Blüte', 'dient der Fortpflanzung']] },
      'Sprossachse und Blätter bilden zusammen den **Spross**. Bei Bäumen ist die Sprossachse der verholzte Stamm.',
    ] },
    { titel: 'Wasser auf dem Weg nach oben', teile: [
      'Feine **Wurzelhaare** nehmen Wasser und darin gelöste Mineralstoffe auf. In dünnen Röhren, den **Leitungsbahnen**, steigt das Wasser bis in die Blätter. Dort verdunstet es durch kleine Öffnungen, die **Spaltöffnungen**. Dadurch wird Wasser nachgezogen.',
    ] },
    { titel: 'Pflanzen stellen ihre Nahrung selbst her', teile: [
      'Aus **Wasser** und **Kohlenstoffdioxid** bilden grüne Blätter mithilfe von **Licht** Traubenzucker. Dabei wird **Sauerstoff** frei. Der Vorgang heißt **Fotosynthese**. Der grüne Farbstoff **Chlorophyll** nimmt das Licht auf. Aus Traubenzucker macht die Pflanze Stärke, Fett und mit Mineralstoffen auch Eiweiß.',
      { art: 'merke', text: 'Kohlenstoffdioxid + Wasser → Traubenzucker + Sauerstoff, mithilfe von Licht und Chlorophyll.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Pflanzen ernähren sich von Erde.', richtig: 'Aus dem Boden kommen nur Wasser und Mineralstoffe. Den größten Teil ihres Körpers bauen sie aus Kohlenstoffdioxid und Wasser auf.' },
      { art: 'irrtum', falsch: 'Die Kartoffel ist eine Wurzel.', richtig: 'Sie ist eine Sprossknolle, erkennbar an den „Augen“, aus denen neue Triebe wachsen. Die Möhre ist dagegen eine Wurzel.' },
    ] },
  ],
  versuche: [
    { titel: 'Wasser steigt in der Sprossachse', material: ['weiße Tulpe oder Stangensellerie mit Blättern', 'Glas', 'Wasser', 'Tinte oder Lebensmittelfarbe', 'Messer', 'Lupe'], schritte: ['Färbe das Wasser kräftig.', 'Schneide den Stängel frisch an und stelle ihn hinein.', 'Warte einen Tag.', 'Schneide den Stängel quer durch und betrachte ihn mit der Lupe.'], beobachtung: 'Blätter oder Blüte verfärben sich. Im Querschnitt sieht man einzelne farbige Punkte.', auswertung: ['Das Wasser steigt nur in bestimmten Bahnen, den Leitungsbahnen, nicht im ganzen Stängel.'], sicherheit: 'Vorsicht beim Schneiden.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Kohlenstoffdioxid + Wasser → Traubenzucker + Sauerstoff, mithilfe von Licht und Chlorophyll.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('bohnenpflanze', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('bohnenpflanze'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('bohnenpflanze', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welches Organ macht was?', paare: [['Wurzel', 'Wasser aufnehmen'], ['Sprossachse', 'Blätter tragen und Stoffe leiten'], ['Laubblatt', 'Traubenzucker herstellen'], ['Blüte', 'Fortpflanzung']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Für die Fotosynthese braucht die Pflanze {Licht}, Wasser und {Kohlenstoffdioxid}. Es entstehen Traubenzucker und {Sauerstoff}.', dazu: [] },
        A.eine,
      ],
      mittel: [
        { frage: 'Bei welchen Gemüsen isst du die Wurzel?', richtig: ['Möhre', 'Rettich'], falsch: ['Kartoffel', 'Kopfsalat', 'Tomate'] },
        { frage: 'Eine umgepflanzte Pflanze welkt oft, obwohl sie gegossen wird. Warum?', richtig: 'Beim Umpflanzen sind viele Wurzelhaare abgerissen.', falsch: ['Sie bekommt zu viel Kohlenstoffdioxid.', 'Neue Erde enthält kein Wasser.', 'Blätter brauchen im neuen Topf kein Licht.'] },
        { art: 'reihenfolge', frage: 'Ordne den Weg des Wassers.', folge: ['Wurzelhaar', 'Leitungsbahn der Wurzel', 'Leitungsbahn der Sprossachse', 'Blattader', 'Spaltöffnung'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Ein Forscher pflanzte eine Weide von 2,3 kg in einen Kübel mit 90,7 kg trockener Erde und goss nur. Nach fünf Jahren wog der Baum 76,7 kg. Die Erde hatte nur etwa 0,06 kg verloren. Um wie viel Kilogramm war die Weide schwerer geworden?', wert: 74.4, einheit: 'kg', tol: 0.0013, weg: ['Der Versuch stammt von Johan Baptista van Helmont (17. Jahrhundert, Werte umgerechnet). Der Zuwachs kann also nicht aus der Erde stammen.'] },
        { art: 'offen', frage: 'Helmont schloss aus seinem Weidenversuch, die Pflanze bestehe nur aus Wasser. Was hat er richtig erkannt, was fehlte ihm?', muster: 'Richtig: Die Masse stammt nicht aus der Erde, und Wasser ist beteiligt. Er wusste noch nicht, dass Pflanzen Kohlenstoffdioxid aus der Luft aufnehmen. Daraus und aus Wasser bilden sie Traubenzucker und bauen ihren Körper auf. Auch die kleine Abnahme der Erde ist wichtig: Das sind die Mineralstoffe.' },
        A.berichtige,
      ] },
  ],
};
