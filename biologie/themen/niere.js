import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { tabelle } from '../diagramm.js';
const M = {
  harn: tabelle({ titel: 'Stoffmengen in Gramm je Liter', modell: true, kopf: ['Stoff', 'Blutplasma', 'Primärharn', 'Urin'], zeilen: [['Eiweiß', '75', '0', '0'], ['Glucose', '1', '1', '0'], ['Harnstoff', '0,3', '0,3', '20']] }),
};
const B = begriffe([
  ['Harnstoff', 'Abfallstoff aus dem Abbau von Proteinen'],
  ['Nephron', 'kleinste Filtereinheit der Niere'],
  ['Primärharn', 'Flüssigkeit, die beim Filtern des Blutes entsteht'],
  ['Endharn', 'Urin, der übrig bleibt, nachdem Brauchbares zurückgeholt wurde'],
  ['Harnleiter', 'führt den Urin von der Niere zur Blase'],
  ['Harnröhre', 'führt den Urin aus der Blase nach außen'],
  ['Dialyse', 'künstliche Reinigung des Blutes'],
]);
const A = aussagen([
  'Die Nieren scheiden Harnstoff aus.',
  'Gesunder Urin enthält kaum Glucose.',
  'Aus 180 Litern Primärharn wird nur etwa ein Hundertstel Urin.',
  'Der Harnleiter verbindet Niere und Blase.',
  'Blutzellen gelangen bei Gesunden nicht in den Primärharn.',
], [
  ['Die Blase filtert das Blut.', 'Die Blase speichert nur. Gefiltert wird in den Nieren.'],
  ['Urin besteht aus dem, was man getrunken hat.', 'Getränke gelangen zuerst im Darm ins Blut. Urin wird aus dem Blut gebildet.'],
  ['Harnleiter und Harnröhre sind dasselbe.', 'Der Harnleiter führt von der Niere zur Blase, die Harnröhre von der Blase nach außen.'],
  ['Alles, was in den Primärharn gelangt, wird ausgeschieden.', 'Fast alles Wasser, die Glucose und viele Salze werden zurückgeholt.'],
]);
export default {
  einstieg: 'Alle paar Minuten läuft dein gesamtes Blut einmal durch die Nieren. Sie sind Filter und Sparmeister zugleich.',
  abschnitte: [
    { titel: 'Die Harnorgane', teile: [
      bild('harnwege', 'Nieren und Harnwege'),
      'Beim Abbau von Proteinen entsteht **Harnstoff**. Er ist in großen Mengen giftig und muss hinaus. Das übernehmen vor allem die beiden **Nieren**. Kohlenstoffdioxid verlässt den Körper über die Lunge, Wasser und Salze auch über die Haut.',
    ] },
    { titel: 'So arbeitet die Niere', teile: [
      bild('niere'),
      'Jede Niere enthält etwa eine Million winzige Filtereinheiten, die **Nephronen**.',
      bild('nephron', 'Ein Nephron'),
      { art: 'liste', nummern: true, punkte: ['**Filtern:** Im Nierenkörperchen presst der Blutdruck Wasser und kleine Teilchen durch ein feines Sieb. Es entsteht **Primärharn**, etwa 180 Liter am Tag. Blutzellen und große Proteine bleiben im Blut.', '**Zurückholen:** Im Nierenkanälchen gelangen Glucose, die meisten Salze und fast alles Wasser zurück ins Blut.', '**Ausscheiden:** Übrig bleiben etwa 1,5 Liter **Endharn** (Urin) mit Harnstoff.'] },
      { art: 'merke', text: 'Die Niere filtert zuerst fast alles Kleine heraus und holt dann das Brauchbare zurück.' },
    ] },
    { titel: 'Wenn Nieren versagen', teile: [
      'Bei der **Dialyse** reinigt ein Gerät das Blut, meist dreimal in der Woche für mehrere Stunden. Eine gespendete Niere kann das ersetzen. In Deutschland warten Tausende Menschen darauf. Deshalb ist es sinnvoll, die eigene Entscheidung zur **Organspende** festzuhalten, egal wie sie ausfällt.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Blase filtert das Blut.', richtig: 'Die Blase speichert nur. Gefiltert wird in den Nieren.' },
      { art: 'irrtum', falsch: 'Urin besteht aus dem, was man getrunken hat.', richtig: 'Getränke gelangen zuerst im Darm ins Blut. Urin wird aus dem Blut gebildet.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Die Niere filtert zuerst fast alles Kleine heraus und holt dann das Brauchbare zurück.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('harnwege', 4),
        besch('nephron', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('harnwege'),
        besch('nephron'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('harnwege', 9, 3),
        besch('nephron', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Weg des Harnstoffs aus dem Körper.', folge: ['Blut', 'Niere', 'Harnleiter', 'Harnblase', 'Harnröhre'] },
        { art: 'sortieren', frage: 'Was bleibt im Blut, was gelangt in den Primärharn?', gruppen: { 'bleibt im Blut': ['rote Blutkörperchen', 'große Proteine'], 'gelangt in den Primärharn': ['Wasser', 'Glucose', 'Harnstoff'] } },
        { frage: 'Welcher Stoff entsteht beim Abbau von Proteinen und muss ausgeschieden werden?', richtig: 'Harnstoff', falsch: ['Glucose', 'Sauerstoff', 'Stärke'] },
        { frage: 'Wie heißen die kleinsten Filtereinheiten der Niere?', richtig: 'Nephronen', falsch: ['Darmzotten', 'Lungenbläschen', 'Kapillaren'], erkl: 'Jede Niere enthält etwa eine Million davon.' },
        { art: 'reihenfolge', frage: 'Ordne die Arbeitsschritte im Nephron.', folge: ['Blut gelangt in das Nierenkörperchen', 'Primärharn wird abgepresst', 'brauchbare Stoffe werden zurückgeholt', 'Endharn fließt zum Nierenbecken'] },
        { frage: 'Auf welchen Wegen verlässt Wasser den Körper?', richtig: ['mit dem Urin', 'mit dem Schweiß', 'mit der Ausatemluft'], falsch: ['durch die Wand der Blutgefäße nach außen', 'über das Zwerchfell'], erkl: 'Niere, Haut und Lunge geben Wasser ab.' },
        { frage: 'Welcher Stoff gelangt bei einem Gesunden nicht in den Primärharn?', richtig: 'Eiweiß', falsch: ['Glucose', 'Harnstoff', 'keiner davon'], erkl: 'Im Primärharn steht beim Eiweiß der Wert 0.', bild: M.harn },
        A.eine,
      ],
      mittel: [
        { art: 'zahl', frage: 'Am Tag entstehen 180 l Primärharn und 1,8 l Endharn. Wie viel Prozent des Primärharns werden ausgeschieden?', wert: 1, einheit: '%', tol: 0.05, weg: ['1,8 : 180 = 0,01 = 1 %'] },
        { frage: 'Im Urin eines Patienten findet man viel Glucose. Worauf deutet das hin?', richtig: 'Der Blutzucker ist so hoch, dass die Niere nicht alles zurückholen kann.', falsch: ['Er hat zu wenig getrunken.', 'Die Blase bildet Zucker.', 'Das Filtern ist ausgefallen.'] },
        { frage: 'Du hast sehr viel Wasser getrunken. Wie reagiert die Niere?', richtig: 'Sie holt weniger Wasser zurück ins Blut.', falsch: ['Sie holt mehr Wasser zurück ins Blut.', 'Sie stellt das Filtern des Blutes ein.', 'Sie holt keine Glucose mehr zurück.'], erkl: 'Überschüssiges Wasser wird ausgeschieden, der Urin ist dann hell.' },
        { art: 'zahl', frage: 'Aus 180 l Primärharn werden am Tag 1,5 l Endharn. Wie viele Liter holt die Niere zurück?', wert: 178.5, einheit: 'l', tol: 0.001, weg: ['180 l − 1,5 l = 178,5 l'] },
        { art: 'zuordnen', frage: 'Welche Störung passt zum Befund?', paare: [['Blutzellen im Urin', 'Filter im Nierenkörperchen geschädigt'], ['viel Glucose im Urin', 'Blutzucker stark erhöht'], ['Harnstoff staut sich im Blut', 'Nieren arbeiten zu wenig']] },
        { frage: 'Die Glucose ist im Primärharn vorhanden, im Urin aber nicht. Was ist mit ihr geschehen?', richtig: 'Sie wurde ins Blut zurückgeholt.', falsch: ['Sie wurde in der Blase zu Harnstoff.', 'Sie wurde vom Sieb zurückgehalten.', 'Sie ist in der Niere verdunstet.'], erkl: 'Sie passiert das Sieb und wird im Nierenkanälchen vollständig zurückgewonnen.', bild: M.harn },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'An einem heißen Tag ist der Urin dunkler und weniger. Erkläre.', muster: 'Durch das Schwitzen verliert der Körper viel Wasser. Die Nieren holen deshalb besonders viel Wasser zurück ins Blut. Die gleiche Menge Abfallstoffe ist in weniger Wasser gelöst, der Urin ist dunkler.' },
        { art: 'offen', frage: 'Schiffbrüchige sollen kein Meerwasser trinken. Die Niere kann höchstens etwa 2 % Salz im Urin erreichen, Meerwasser enthält 3,5 %. Begründe.', muster: 'Um das aufgenommene Salz auszuscheiden, braucht die Niere mehr Wasser, als mit dem Meerwasser getrunken wurde. Der Körper verliert also zusätzlich eigenes Wasser und trocknet schneller aus.' },
        { frage: 'Der Blutdruck fällt nach starkem Blutverlust sehr tief ab. Welche Folge hat das für die Niere?', richtig: 'Es entsteht kaum noch Primärharn.', falsch: ['Es entsteht viel mehr Primärharn.', 'Die Blutzellen werden ausgeschieden.', 'Die Blase übernimmt nun das Filtern.'], erkl: 'Der Blutdruck presst die Flüssigkeit durch das Sieb, ohne ihn stockt das Filtern.' },
        { frage: 'Ein Medikament verhindert, dass im Nierenkanälchen Wasser zurückgeholt wird. Was ist die Folge?', richtig: 'Es entsteht viel mehr Urin als sonst.', falsch: ['Es entsteht viel weniger Urin als sonst.', 'Das Blut bekommt mehr Wasser als sonst.', 'Es entsteht gar kein Primärharn mehr.'], erkl: 'Wasser, das nicht ins Blut zurückgelangt, fließt mit dem Urin ab.' },
        { art: 'offen', frage: 'Ein Dialysepatient darf zwischen zwei Behandlungen nur wenig trinken und soll salzarm essen. Begründe.', muster: 'Seine Nieren scheiden kaum Wasser und Salz aus. Beides sammelt sich bis zur nächsten Dialyse im Körper an. Zu viel Flüssigkeit belastet Herz und Kreislauf, und Salz macht Durst.', punkte: ['Nieren scheiden kaum aus', 'Ansammlung bis zur Dialyse', 'Belastung für Herz und Kreislauf'] },
        { art: 'offen', frage: 'Im Urin ist Harnstoff viel stärker konzentriert als im Primärharn. Erkläre, wie das zustande kommt.', muster: 'Im Nierenkanälchen wird fast alles Wasser ins Blut zurückgeholt, der Harnstoff bleibt zum großen Teil zurück. Er ist dann in viel weniger Flüssigkeit gelöst, seine Konzentration steigt stark an.', punkte: ['Wasser wird zurückgeholt', 'Harnstoff bleibt großenteils im Harn', 'Konzentration steigt'], bild: M.harn },
        A.berichtige,
      ] },
  ],
};
