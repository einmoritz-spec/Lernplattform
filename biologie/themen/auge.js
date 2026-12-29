import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  nah: linien({ titel: 'Nahpunkt des Auges in verschiedenem Alter', modell: true, x: 'Alter in Jahren', y: 'kürzeste Sehweite in cm', reihen: [['Nahpunkt', [[10, 8], [20, 10], [30, 13], [40, 20], [50, 40], [60, 80]]]] }),
  dichte: linien({ titel: 'Sinneszellen neben dem gelben Fleck', modell: true, x: 'Abstand vom gelben Fleck in Grad', y: 'Tausend Zellen je mm²', reihen: [['Zapfen', [[0, 170], [5, 20], [10, 10], [20, 6], [30, 5], [40, 4]]], ['Stäbchen', [[0, 0], [5, 80], [10, 110], [20, 160], [30, 140], [40, 115]]]] }),
};
const B = begriffe([
  ['Netzhaut', 'Schicht mit den Lichtsinneszellen'],
  ['Stäbchen', 'Sinneszellen für Hell und Dunkel, sehr lichtempfindlich'],
  ['Zapfen', 'Sinneszellen für Farben'],
  ['Akkommodation', 'Scharfstellen durch Verändern der Linsenform'],
  ['Adaptation', 'Anpassung des Auges an die Helligkeit'],
  ['Iris', 'farbiger Muskelring, der die Pupille verengt und weitet'],
  ['blinder Fleck', 'Austrittsstelle des Sehnervs ohne Sinneszellen'],
  ['gelber Fleck', 'Stelle des schärfsten Sehens mit besonders vielen Zapfen'],
]);
const A = aussagen([
  'Das Bild auf der Netzhaut ist umgekehrt.',
  'Zapfen brauchen mehr Licht als Stäbchen.',
  'Beim Nahsehen ist die Linse stärker gekrümmt.',
  'Bei hellem Licht verengt sich die Pupille.',
  'Kurzsichtige brauchen eine Zerstreuungslinse.',
], [
  ['Wir sehen mit den Augen.', 'Das Auge nimmt Licht auf und wandelt es in Erregung um. Das Bild, das wir wahrnehmen, erzeugt das Gehirn.'],
  ['Lesen bei wenig Licht zerstört die Augen.', 'Es strengt an, schadet aber nicht direkt. Viel Nahsehen und wenig Tageslicht in der Kindheit fördern aber Kurzsichtigkeit.'],
  ['Kurzsichtige sehen in der Nähe schlecht.', 'Sie sehen in der Nähe gut und in der Ferne unscharf.'],
  ['Die Linse bricht das Licht am stärksten.', 'Den größten Teil der Brechung übernimmt die Hornhaut. Die Linse stellt fein ein.'],
]);
export default {
  einstieg: 'Auf deiner Netzhaut steht die Welt auf dem Kopf. Dein Gehirn macht daraus ein richtiges Bild.',
  abschnitte: [
    { titel: 'Der Bau', teile: [
      bild('auge'),
      { art: 'modell', id: 'auge' },
    ] },
    { titel: 'Vom Licht zum Bild', teile: [
      'Licht fällt durch Hornhaut, Pupille und Linse auf die **Netzhaut**. Es entsteht ein umgekehrtes, verkleinertes Bild. In der Netzhaut liegen etwa 120 Millionen **Stäbchen** für Hell und Dunkel und 6 Millionen **Zapfen** für Farben. Sie wandeln Licht in elektrische Erregung um. Der **Sehnerv** leitet sie ins Gehirn, erst dort entsteht der Seheindruck.',
      'Es gibt drei Zapfentypen, empfindlich vor allem für blaues, grünes und rotes Licht. In der Dämmerung reicht das Licht nur für die Stäbchen, deshalb sind „nachts alle Katzen grau“.',
    ] },
    { titel: 'Anpassen', teile: [
      { art: 'tabelle', kopf: ['Vorgang', 'Was passiert'], zeilen: [['**Adaptation**', 'Die Iris verengt oder weitet die Pupille, die Sinneszellen passen ihre Empfindlichkeit an'], ['**Akkommodation**', 'Der Ziliarmuskel verändert die Linse: Nähe stark gekrümmt, Ferne flach']] },
      { art: 'merke', text: 'Beim Blick in die Nähe zieht sich der Ziliarmuskel zusammen, die Linsenbänder werden locker und die Linse kugelt sich ab.' },
    ] },
    { titel: 'Fehlsichtig', teile: [
      bild('auge-kurz', 'Kurzsichtig: Das scharfe Bild entsteht vor der Netzhaut.'),
      bild('auge-weit', 'Weitsichtig: Das scharfe Bild würde erst hinter der Netzhaut entstehen.'),
      { art: 'tabelle', kopf: ['Fehler', 'Ursache', 'Hilfe'], zeilen: [['Kurzsichtigkeit', 'Augapfel zu lang', 'Zerstreuungslinse'], ['Weitsichtigkeit', 'Augapfel zu kurz', 'Sammellinse'], ['Alterssichtigkeit', 'Linse wird steif', 'Sammellinse zum Lesen']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Wir sehen mit den Augen.', richtig: 'Das Auge nimmt Licht auf und wandelt es in Erregung um. Das Bild, das wir wahrnehmen, erzeugt das Gehirn.' },
      { art: 'irrtum', falsch: 'Lesen bei wenig Licht zerstört die Augen.', richtig: 'Es strengt an, schadet aber nicht direkt. Viel Nahsehen und wenig Tageslicht in der Kindheit fördern aber Kurzsichtigkeit.' },
    ] },
  ],
  versuche: [
    { titel: 'Den blinden Fleck finden', material: ['Karteikarte', 'Stift'], schritte: ['Zeichne links ein Kreuz und rechts im Abstand von 7 cm einen Punkt von 5 mm.', 'Halte die Karte auf Armlänge und schließe das linke Auge.', 'Schau mit dem rechten Auge fest auf das Kreuz.', 'Bewege die Karte langsam auf dich zu.'], beobachtung: 'In etwa 20 bis 30 cm Entfernung verschwindet der Punkt und taucht danach wieder auf.', auswertung: ['Das Bild des Punktes fällt auf die Stelle, an der der Sehnerv das Auge verlässt. Dort gibt es keine Sinneszellen. Im Alltag ergänzt das Gehirn die Lücke.'] },
    { titel: 'Ein Schweineauge sezieren', material: ['Schweineauge vom Schlachthof', 'Präparierschale', 'Schere', 'Skalpell', 'Pinzette', 'Handschuhe', 'Zeitungspapier'], schritte: ['Entferne Fett und Muskelreste und suche den Sehnerv.', 'Schneide die Hornhaut an und beobachte die austretende Flüssigkeit.', 'Schneide den Augapfel rundherum auf und hebe die vordere Hälfte ab.', 'Löse die Linse heraus und lege sie auf die Zeitung.', 'Suche Glaskörper, Netzhaut und blinden Fleck.'], beobachtung: 'Die Linse ist klar und fest und vergrößert die Buchstaben. Die Netzhaut ist ein dünnes Häutchen, das am blinden Fleck festhängt.', auswertung: ['Die Linse bricht das Licht wie eine Lupe. Hornhaut, Linse und Glaskörper sind durchsichtig, damit Licht die Netzhaut erreicht.'], sicherheit: 'Schutzbrille und Handschuhe tragen, Skalpell vom Körper weg führen, Reste nach Anweisung entsorgen. Wer nicht mitmachen möchte, arbeitet am 3D-Modell.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Beim Blick in die Nähe zieht sich der Ziliarmuskel zusammen, die Linsenbänder werden locker und die Linse kugelt sich ab.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('auge', 6),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('auge', 6),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('auge', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'sortieren', frage: 'Stäbchen oder Zapfen?', gruppen: { 'Stäbchen': ['sehen in der Dämmerung', 'etwa 120 Millionen', 'Hell und Dunkel'], Zapfen: ['sehen Farben', 'brauchen viel Licht', 'dicht im gelben Fleck'] } },
        { frage: 'Wo liegen die Lichtsinneszellen?', richtig: 'in der Netzhaut', falsch: ['in der Linse', 'in der Hornhaut', 'im Glaskörper'] },
        { art: 'reihenfolge', frage: 'Ordne den Weg des Lichts.', folge: ['Hornhaut', 'Pupille', 'Linse', 'Glaskörper', 'Netzhaut'] },
        { art: 'zuordnen', frage: 'Welche Aufgabe hat der Teil des Auges?', paare: [['Iris', 'regelt die Größe der Pupille'], ['Linse', 'stellt das Bild fein scharf'], ['Netzhaut', 'wandelt Licht in Erregung um'], ['Sehnerv', 'leitet Erregung zum Gehirn']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Anpassung an die Helligkeit heißt {Adaptation}, das Scharfstellen auf nah oder fern heißt {Akkommodation}.', dazu: ['Akkumulation', 'Reflexion'] },
        { frage: 'Wie ist das Bild, das auf der Netzhaut entsteht?', richtig: 'umgekehrt und verkleinert', falsch: ['aufrecht und verkleinert', 'umgekehrt und vergrößert', 'aufrecht und gleich groß'], erkl: 'Die Lichtstrahlen kreuzen sich im Auge, deshalb steht das kleine Bild auf dem Kopf.' },
        A.eine,
      ],
      mittel: [
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Beim Blick auf ein Buch ist der Ziliarmuskel {angespannt} und die Linse {stark gekrümmt}.', dazu: ['entspannt', 'flach'] },
        { frage: 'Lea sieht die Tafel unscharf, ihr Heft scharf. Welche Brille hilft?', richtig: 'eine Zerstreuungslinse', falsch: ['eine Sammellinse', 'eine Lesebrille', 'eine getönte Brille'] },
        { frage: 'Du kommst aus der Sonne in einen dunklen Raum und siehst erst nach Minuten gut. Warum dauert das so lange?', richtig: 'Die Stäbchen müssen ihren lichtempfindlichen Farbstoff erst wieder aufbauen.', falsch: ['Die Pupille weitet sich nur sehr langsam über Minuten.', 'Die Linse muss sich drehen.', 'Der Sehnerv wird länger.'] },
        { art: 'reihenfolge', frage: 'Du schaust vom Heft auf einen fernen Kirchturm. Ordne die Vorgänge.', folge: ['Ziliarmuskel erschlafft', 'Linsenbänder werden straff gezogen', 'Linse wird flacher', 'Licht wird weniger stark gebrochen', 'scharfes Bild entsteht auf der Netzhaut'] },
        { frage: 'Du gehst aus dem dunklen Keller ins Sonnenlicht. Was tut deine Iris?', richtig: 'Sie verengt die Pupille, weniger Licht fällt ein.', falsch: ['Sie weitet die Pupille, mehr Licht fällt ein.', 'Sie krümmt die Linse, das Licht wird gebrochen.', 'Sie verschiebt die Netzhaut, das Bild wird scharf.'], erkl: 'Bei viel Licht wird die Pupille eng und schützt die Sinneszellen vor Blendung.' },
        { art: 'sortieren', frage: 'Welcher Sehfehler liegt vor?', gruppen: { Kurzsichtigkeit: ['Augapfel zu lang', 'Busnummer in der Ferne unscharf'], Weitsichtigkeit: ['Augapfel zu kurz', 'Sammellinse schon beim Kind'] } },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Schwache Sterne siehst du besser, wenn du knapp daneben schaust. Erkläre.', muster: 'Im gelben Fleck liegen nur Zapfen, die viel Licht brauchen. Daneben gibt es viele Stäbchen, die schon auf sehr schwaches Licht reagieren. Schaut man knapp vorbei, fällt das Sternlicht auf Stäbchen.' },
        { art: 'offen', frage: 'Im Alter wird die Linse steifer. Warum halten viele ältere Menschen die Zeitung weit weg, sehen aber in der Ferne gut?', muster: 'Die steife Linse kugelt sich beim Nahsehen nicht mehr genug ab, nahe Bilder werden unscharf. In größerer Entfernung reicht die schwächere Krümmung. Für die Ferne muss die Linse flach sein, das gelingt weiterhin. Eine Sammellinse gleicht die fehlende Brechkraft in der Nähe aus.' },
        { frage: 'Bei einem Menschen fallen alle Zapfen aus, die Stäbchen arbeiten normal. Was ist zu erwarten?', richtig: 'keine Farben und unscharfes Sehen beim direkten Hinschauen', falsch: ['keine Farben und völlige Blindheit bei schwachem Licht', 'normale Farben und unscharfes Sehen am Rand des Blickfelds', 'normale Farben und schlechtes Sehen in der Dämmerung'], erkl: 'Zapfen ermöglichen das Farbensehen und liegen dicht im gelben Fleck, auf den beim Hinschauen das Bild fällt.' },
        { frage: 'Ein kurzsichtiger Mensch bekommt versehentlich eine Sammellinse. Was geschieht beim Blick in die Ferne?', richtig: ['Das scharfe Bild liegt noch weiter vor der Netzhaut.', 'Die Ferne erscheint unschärfer als ohne Brille.'], falsch: ['Das scharfe Bild rückt genau auf die Netzhaut.', 'Der Ziliarmuskel kann den Fehler ausgleichen.'], erkl: 'Die Sammellinse erhöht die Brechung, obwohl sie beim langen Augapfel schon zu stark ist. Weniger als ganz flach kann die Linse nicht werden.' },
        { art: 'offen', frage: 'Beim blinden Fleck siehst du im Alltag kein Loch, obwohl dort Sinneszellen fehlen. Erkläre mit zwei Gründen.', muster: 'Wir sehen mit zwei Augen, und die blinden Flecken erfassen verschiedene Stellen des Blickfelds, sodass das andere Auge die Lücke deckt. Außerdem ergänzt das Gehirn die fehlende Stelle aus der Umgebung. Die Augen bewegen sich zudem ständig.', punkte: ['zweites Auge', 'Ergänzung durch das Gehirn', 'Seheindruck entsteht im Gehirn'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'In welcher Entfernung liegt der Nahpunkt mit 40 Jahren?', wert: 20, einheit: 'cm', tol: 0.05, weg: ['Bei 40 Jahren zeigt die Kurve 20 cm.'], bild: M.nah },
        { frage: 'Welche Sinneszellen kommen direkt im gelben Fleck (0 Grad) vor?', richtig: 'nur Zapfen', falsch: ['nur Stäbchen', 'beide gleich häufig', 'keine von beiden'], erkl: 'Bei 0 Grad liegt die Zahl der Stäbchen bei null, die der Zapfen am höchsten.', bild: M.dichte },
        { frage: 'Bei welchem Abstand sind die Stäbchen am dichtesten?', richtig: 'bei etwa 20 Grad', falsch: ['bei etwa 0 Grad', 'bei etwa 5 Grad', 'bei etwa 40 Grad'], erkl: 'Die Stäbchenkurve erreicht bei 20 Grad ihren höchsten Wert.', bild: M.dichte },
      ],
      mittel: [
        { frage: 'Ein 50-Jähriger will ein Buch in 25 cm Abstand lesen. Was folgt aus dem Diagramm?', richtig: 'Er sieht es unscharf und braucht eine Lesehilfe.', falsch: ['Er sieht es scharf, weil 25 cm unter 40 cm liegen.', 'Er sieht es scharf, wenn die Linse flacher wird.', 'Er sieht es unscharf, weil die Pupille zu eng ist.'], erkl: 'Näher als sein Nahpunkt von 40 cm kann er ohne Hilfe nicht scharf stellen.', bild: M.nah },
        { art: 'zahl', frage: 'Wie viele Male weiter entfernt liegt der Nahpunkt mit 60 Jahren als mit 20 Jahren?', wert: 8, einheit: '', tol: 0.001, weg: ['80 cm : 10 cm = 8'], bild: M.nah },
        { art: 'zahl', frage: 'Wie viele Male mehr Stäbchen als Zapfen liegen 10 Grad neben dem gelben Fleck?', wert: 11, einheit: '', tol: 0.001, weg: ['110 000 Stäbchen : 10 000 Zapfen je mm² = 11'], bild: M.dichte },
      ],
      schwer: [
        { frage: 'Welche Schlüsse sind mit dem Diagramm und deinem Wissen begründet?', richtig: ['Die Linse verliert schon vor 40 an Verformbarkeit.', 'Ab 40 rückt der Nahpunkt besonders schnell weg.'], falsch: ['Ab 40 wird der Augapfel jedes Jahr kürzer.', 'Mit dem Alter sieht man die Ferne unscharf.'], erkl: 'Der Nahpunkt wächst schon von 10 bis 30 Jahren, danach viel steiler. Ursache ist die steifer werdende Linse, über die Ferne sagt das Diagramm nichts.', bild: M.nah },
        { art: 'offen', frage: 'Erkläre mit dem Diagramm, warum du beim Lesen den Blick von Wort zu Wort bewegen musst.', muster: 'Feine Einzelheiten wie Buchstaben erkennt man dort, wo die Zapfen sehr dicht stehen, also im gelben Fleck. Schon 5 Grad daneben sinkt ihre Dichte von etwa 170 000 auf 20 000 je Quadratmillimeter. Die vielen Stäbchen dort liefern kein so scharfes Bild. Deshalb muss jedes Wort nacheinander auf den gelben Fleck abgebildet werden.', punkte: ['Zapfendichte im gelben Fleck', 'steiler Abfall mit Werten', 'Blickbewegung'], bild: M.dichte },
        { frage: 'Eine Gruppe prüft das Farbensehen am Rand: Die Testperson schaut geradeaus, ein roter Stift wird von der Seite ins Blickfeld geschoben. Was macht den Test wertlos?', richtig: 'Die Person kennt die Farbe des Stifts schon vorher.', falsch: ['Die Person hält den Kopf während des Versuchs still.', 'Die Person nennt die Farbe erst, wenn sie sie erkennt.', 'Die Person wird an beiden Augen nacheinander geprüft.'], erkl: 'Wer die Farbe kennt, nennt sie aus dem Gedächtnis. Verschiedene, vorher unbekannte Farben prüfen wirklich die Zapfen am Rand.', bild: M.dichte },
      ] },
  ],
};
