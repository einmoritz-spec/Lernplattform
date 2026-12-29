import { aussagen, begriffe, bild } from '../helfer.js';
import { balken, tabelle } from '../diagramm.js';
const M = {
  eier: balken({ titel: 'Verworfene fremde Eier beim Rohrsänger', modell: true, y: 'Anteil verworfener Eier in %', namen: ['sehr ähnlich', 'etwas ähnlich', 'unähnlich'], reihen: [['mit Kuckucken', [20, 60, 95]], ['ohne Kuckucke', [5, 20, 55]]] }),
  fuchs: tabelle({ titel: 'Maße verwandter Fuchsarten', modell: true, kopf: ['Art', 'Klima', 'Gewicht', 'Ohrlänge'], zeilen: [['Polarfuchs', 'kalt', '5 kg', '6 cm'], ['Rotfuchs', 'gemäßigt', '6 kg', '9 cm'], ['Fennek', 'heiß', '1,2 kg', '12 cm']] }),
};
const B = begriffe([
  ['Coevolution', 'wechselseitige Anpassung zweier Arten'],
  ['Mimikry', 'Nachahmung eines wehrhaften Vorbilds'],
  ['Mimese', 'Nachahmung der Umgebung zur Tarnung'],
  ['Warntracht', 'auffällige Färbung wehrhafter Tiere'],
  ['Red-Queen-Hypothese', 'ständige Veränderung ist nötig, um gegenüber dem Gegenspieler zu bestehen'],
  ['Bergmannsche Regel', 'gleichwarme Tiere kalter Gebiete sind größer als nahe Verwandte in warmen'],
  ['Allensche Regel', 'Körperanhänge sind bei gleichwarmen Tieren kalter Gebiete kleiner'],
  ['Spezialisierung', 'Anpassung an besondere Bedingungen oder Partner'],
]);
const A = aussagen([
  'Bei der Coevolution wirken beide Arten als Selektionsfaktor aufeinander.',
  'Schwebfliegen haben keinen Stachel.',
  'Große Körper haben je Volumen eine kleinere Oberfläche.',
  'Die Allensche Regel gilt für gleichwarme Tiere.',
  'Spezialisierte Bestäuber sind vom Bestand ihrer Pflanzen abhängig.',
], [
  ['Blüte und Insekt haben sich absichtlich aufeinander eingestellt.', 'Zufällige Varianten mit besserer Passung hatten mehr Nachkommen, auf beiden Seiten.'],
  ['Große Tiere verlieren weniger Wärme als kleine.', 'Insgesamt verlieren sie mehr, aber weniger je Kilogramm Körpermasse.'],
  ['Tarnung und Mimikry sind dasselbe.', 'Tarnung macht unauffällig, Mimikry ahmt ein auffälliges, wehrhaftes Vorbild nach.'],
  ['Nach der Allenschen Regel haben Wüstentiere kleine Ohren.', 'Sie haben oft große Ohren, über die sie Wärme abgeben.'],
]);
export default {
  einstieg: '1862 sah Darwin eine Orchidee mit 30 Zentimeter langem Sporn und sagte einen Falter mit ebenso langem Rüssel voraus. Gefunden wurde er erst nach seinem Tod.',
  abschnitte: [
    { titel: 'Wechselseitige Anpassung', teile: [
      '**Coevolution** ist die wechselseitige Anpassung zweier Arten, die füreinander starke Selektionsfaktoren sind.',
      { art: 'tabelle', kopf: ['Beziehung', 'Beispiel', 'Was sich gegenseitig verändert'], zeilen: [['Blüte und Bestäuber', 'Salbei und Hummel', 'Form der Blüte, Körperbau und Rüssel'], ['Räuber und Beute', 'Fledermaus und Nachtfalter', 'Echoortung, Gehör und Ausweichflug'], ['Parasit und Wirt', 'Kuckuck und Teichrohrsänger', 'Eimuster, Erkennen fremder Eier'], ['Pflanze und Pflanzenfresser', 'Wolfsmilch und Raupe', 'Gift, Entgiftung']] },
      'Bei Parasit und Wirt spricht man vom **Wettrüsten**. Die **Red-Queen-Hypothese** sagt: Beide müssen sich ständig verändern, um im Verhältnis zueinander gleich gut zu bleiben. Sexuelle Fortpflanzung liefert dafür immer neue Kombinationen.',
      bild('schwebfliege', 'Schwebfliege: harmlos, aber gefärbt wie eine Wespe'),
      { art: 'tabelle', kopf: ['Täuschung', 'Beispiel'], zeilen: [['**Tarnung** (Mimese)', 'Wandelndes Blatt'], ['**Warntracht**', 'Wespe, Feuersalamander'], ['**Mimikry** (Scheinwarntracht)', 'Schwebfliege ahmt Wespe nach']] },
      'Mimikry wirkt nur, solange die Nachahmer nicht viel häufiger sind als das Vorbild.',
      { art: 'merke', text: 'Spezialisierung mindert Konkurrenz, macht aber abhängig vom Partner.' },
    ] },
    { titel: 'Klimaregeln (erhöhtes Niveau)', teile: [
      'Sie gelten für nah verwandte gleichwarme Tiere.',
      { art: 'tabelle', kopf: ['Regel', 'Aussage', 'Beispiel', 'Erklärung'], zeilen: [['**Bergmann**', 'in kalten Gebieten größer', 'Kaiserpinguin und Galápagospinguin', 'größeres Volumen je Oberfläche, weniger Wärmeverlust'], ['**Allen**', 'in kalten Gebieten kleinere Körperanhänge', 'Polarfuchs und Wüstenfuchs', 'kleine Ohren geben weniger Wärme ab']] },
      bild('polarfuchs', 'Polarfuchs mit kleinen Ohren'),
      bild('fennek', 'Wüstenfuchs (Fennek) mit großen Ohren'),
      { art: 'beispiel', aufgabe: 'Vergleiche Würfel mit 1 cm und 2 cm Kantenlänge.', schritte: ['Kleiner Würfel: Oberfläche 6 cm², Volumen 1 cm³, Verhältnis 6', 'Großer Würfel: Oberfläche 24 cm², Volumen 8 cm³, Verhältnis 3', 'Der große verliert je Volumen halb so viel Wärme.'] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Blüte und Insekt haben sich absichtlich aufeinander eingestellt.', richtig: 'Zufällige Varianten mit besserer Passung hatten mehr Nachkommen, auf beiden Seiten.' },
      { art: 'irrtum', falsch: 'Große Tiere verlieren weniger Wärme als kleine.', richtig: 'Insgesamt verlieren sie mehr, aber weniger je Kilogramm Körpermasse.' },
    ] },
  ],
  versuche: [
    { titel: 'Große und kleine Pinguine', frage: 'Kühlt ein großer Körper langsamer aus als ein kleiner?', material: ['ein großer und ein kleiner Rundkolben (oder Gläser gleicher Form)', 'heißes Wasser (60 °C)', '2 Thermometer', 'Stoppuhr'], schritte: ['Fülle beide Gefäße ganz mit gleich heißem Wasser.', 'Verschließe sie und stecke Thermometer hinein.', 'Lies 20 Minuten lang alle 2 Minuten ab.', 'Zeichne beide Kurven in ein Diagramm.'], beobachtung: 'Das Wasser im kleinen Gefäß kühlt schneller ab.', auswertung: ['Das kleine Gefäß hat im Verhältnis zum Volumen eine größere Oberfläche. Das Modell stützt die Bergmannsche Regel. Es berücksichtigt aber weder Fell noch Verhalten.'], sicherheit: 'Vorsicht mit heißem Wasser.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Spezialisierung mindert Konkurrenz, macht aber abhängig vom Partner.'] }] },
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
        { art: 'zuordnen', frage: 'Welcher Begriff?', paare: [['Schwebfliege sieht aus wie eine Wespe', 'Mimikry'], ['Insekt sieht aus wie ein Blatt', 'Mimese'], ['Wespe ist gelb-schwarz', 'Warntracht']] },
        { art: 'sortieren', frage: 'Bergmann oder Allen?', gruppen: { 'Bergmannsche Regel': ['Kaiserpinguin ist größer als Galápagospinguin'], 'Allensche Regel': ['kurze Ohren beim Polarfuchs', 'große Ohren beim Fennek'] } },
        { frage: 'Was ist Coevolution?', richtig: 'gegenseitige Anpassung von Kolibri und Blüte', falsch: ['Anpassung eines Kaktus an Trockenheit', 'Züchtung von Hunden', 'Erstarren der Eidechse bei Kälte'] },
        { frage: 'Eine ungiftige Schlange trägt das Muster einer giftigen. Wie heißt das?', richtig: 'Mimikry', falsch: ['Mimese', 'Warntracht', 'Allensche Regel'], erkl: 'Ein harmloses Tier ahmt ein wehrhaftes Vorbild nach.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Das ständige Hin und Her zwischen Parasit und Wirt nennt man {Wettrüsten}. Die zugehörige Hypothese heißt {Red-Queen-Hypothese}.', dazu: ['Konvergenz', 'Bergmannsche Regel'] },
        { art: 'sortieren', frage: 'Coevolution oder nicht?', gruppen: { Coevolution: ['Feigen und Feigenwespen', 'Schmarotzer und sein Wirt'], 'keine Coevolution': ['Fischform von Hai und Delfin', 'dichtes Winterfell beim Fuchs'] } },
        A.eine,
      ],
      mittel: [
        { frage: 'Schwebfliegen werden in einem Jahr viel häufiger als Wespen. Was erwartet man?', richtig: 'Vögel lernen die Warnfarbe schlechter, der Schutz sinkt.', falsch: ['Der Schutz der Schwebfliegen steigt.', 'Die Wespen verlieren ihren Stachel.', 'Nichts, Färbung wirkt immer gleich.'] },
        { art: 'zahl', frage: 'Ein würfelförmiger Körper hat 3 cm Kantenlänge. Berechne Oberfläche geteilt durch Volumen.', wert: 2, einheit: 'je cm', tol: 0.005, weg: ['Oberfläche: 6 · 9 = 54 cm²', 'Volumen: 27 cm³', '54 : 27 = 2 je cm'] },
        { art: 'reihenfolge', frage: 'Ordne ein Wettrüsten zwischen Kuckuck und Wirt.', folge: ['Kuckuck legt Eier in fremde Nester', 'Wirte, die fremde Eier erkennen, haben mehr Nachkommen', 'Erkennen wird häufiger', 'Kuckucke mit ähnlicheren Eiern haben mehr Erfolg'] },
        { frage: 'Ein Hasenverwandter aus der Arktis und einer aus der Wüste werden verglichen. Was sagt die Allensche Regel voraus?', richtig: 'Die arktische Art hat kürzere Ohren.', falsch: ['Die arktische Art hat längere Beine.', 'Die Wüstenart hat einen größeren Körper.', 'Beide Arten haben gleich große Ohren.'], erkl: 'Kurze Körperanhänge verringern die Oberfläche und damit den Wärmeverlust.' },
        { frage: 'Ein junger Vogel wurde beim Fressen einer Wespe gestochen. Wie verhält er sich danach wahrscheinlich gegenüber Schwebfliegen?', richtig: 'Er meidet sie eher, weil sie dem Vorbild ähnlich sehen.', falsch: ['Er frisst sie eher, weil er nun ihr Muster gut erkennt.', 'Er meidet sie eher, weil sie ihn ebenfalls stechen können.', 'Er verhält sich wie zuvor, weil Vögel Farben nicht lernen.'], erkl: 'Der Vogel verbindet die Färbung mit der schlechten Erfahrung. Davon profitiert die harmlose Nachahmerin.' },
        { frage: 'Eine Pflanze bildet ein Gift, eine Raupenart kann es entgiften. Welche Folgen sind nach der Coevolution denkbar?', richtig: ['Pflanzen mit abgewandeltem Gift werden häufiger.', 'Raupen mit passenden Entgiftungsenzymen haben mehr Nachkommen.', 'Die Raupe spezialisiert sich auf diese Pflanze.'], falsch: ['Die Pflanze plant ein neues Gift, sobald sie angefressen wird.', 'Jede Raupe vererbt Abwehrstoffe, die sie beim Fressen erlernt hat.'], erkl: 'Varianten entstehen zufällig. Selektion auf beiden Seiten verändert ihre Häufigkeit.' },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Manche Nachtfalter hören Fledermäuse, einige senden sogar Klicklaute. Entwirf eine Erklärung als Coevolution.', muster: 'Fledermäuse orten Falter mit Ultraschall und sind ein Selektionsfaktor. Falter mit zufällig empfindlichem Gehör wichen besser aus und hatten mehr Nachkommen. Das erhöhte den Druck auf die Fledermäuse, etwa leiser oder in anderer Frequenz zu rufen. Klicks der Falter stören die Ortung oder warnen vor schlechtem Geschmack. Jede Veränderung der einen Seite verändert die Selektion auf der anderen.' },
        { art: 'offen', frage: 'Der Kanadische Luchs ist viel kleiner als der Eurasische Luchs, obwohl er in ähnlich kaltem Klima lebt. Widerlegt das die Bergmannsche Regel?', muster: 'Eine Regel beschreibt eine häufige Tendenz, kein Naturgesetz. Auch Beutegröße, Fellisolierung, Konkurrenz und Verwandtschaft bestimmen die Körpergröße. Ein Luchs, der vor allem Schneeschuhhasen jagt und auf Schnee läuft, profitiert von geringem Gewicht. Ein einzelnes Gegenbeispiel widerlegt die Regel nicht, zeigt aber ihre Grenze.' },
        { frage: 'Auf einer Inselgruppe mit langröhrigen Blüten leben Falter mit langem Rüssel, ohne diese Blüten sind die Rüssel kürzer. Was fehlt noch, um Coevolution zu belegen?', richtig: 'Nachweis, dass auch die Blüten durch die Falter selektiert werden.', falsch: ['Nachweis, dass alle Falter der Inseln gleich viel Nektar trinken.', 'Nachweis, dass die Inseln alle gleich weit vom Festland liegen.', 'Nachweis, dass die Blüten in jeder Jahreszeit gleich duften.'], erkl: 'Coevolution verlangt wechselseitige Anpassung. Angepasste Falter allein könnten sich auch einseitig entwickelt haben.' },
        { frage: 'Zwei giftige, ähnlich gemusterte Schmetterlingsarten leben im selben Wald. Welchen Vorteil hat die Ähnlichkeit für beide?', richtig: 'Fressfeinde lernen das Muster, und jede Art verliert dabei weniger Tiere.', falsch: ['Fressfeinde verwechseln beide mit Blättern und übersehen sie dadurch.', 'Beide Arten tauschen Gene aus und werden deshalb noch giftiger.', 'Eine Art kann auf ihr Gift verzichten, ohne dass Nachteile entstehen.'], erkl: 'Die Lernkosten der Feinde verteilen sich auf mehr Tiere. Anders als bei der Scheinwarntracht sind beide wehrhaft.' },
        { art: 'offen', frage: 'Ein Parasit befällt vor allem den häufigsten Genotyp einer Schnecke, die sich teils sexuell, teils ungeschlechtlich fortpflanzt. Erkläre, warum Sexualität hier nützen kann.', muster: 'Ungeschlechtliche Linien erzeugen viele genetisch gleiche Nachkommen. Wird ein solcher Genotyp häufig, passen sich Parasiten an ihn an und er leidet stark. Sexuelle Fortpflanzung bildet durch Rekombination ständig neue Kombinationen, darunter seltene, gegen die der Parasit weniger angepasst ist. Nach der Red-Queen-Hypothese müssen sich beide Seiten laufend verändern.', punkte: ['häufiger Genotyp wird befallen', 'Rekombination', 'seltene Genotypen im Vorteil', 'Red Queen'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie viel Prozent der unähnlichen Eier werden in Gebieten mit Kuckucken verworfen?', wert: 95, einheit: '%', tol: 0.001, weg: ['Der Balken mit Kuckucken bei unähnlichen Eiern reicht bis 95.'], bild: M.eier },
        { art: 'zahl', frage: 'Wie lang sind die Ohren des Rotfuchses laut Tabelle?', wert: 9, einheit: 'cm', tol: 0.001, weg: ['Der Wert steht in der Zeile Rotfuchs in der Spalte Ohrlänge.'], bild: M.fuchs },
        { frage: 'Welche fremden Eier werden am seltensten verworfen?', richtig: 'sehr ähnliche', falsch: ['etwas ähnliche', 'unähnliche', 'alle gleich oft'], erkl: 'Sehr ähnliche Eier werden schwerer erkannt.', bild: M.eier },
      ],
      mittel: [
        { frage: 'Welcher Vorteil ergibt sich für den Kuckuck?', richtig: 'Eier, die dem Wirtsei stark gleichen, bleiben häufiger im Nest.', falsch: ['Eier, die dem Wirtsei wenig gleichen, bleiben häufiger im Nest.', 'Jedes Kuckucksei bleibt unabhängig vom Muster im Nest.', 'Eier in Gebieten mit Kuckucken werden gar nicht mehr erkannt.'], erkl: 'Je ähnlicher das Ei, desto seltener wird es verworfen. Das ist ein Selektionsvorteil.', bild: M.eier },
        { frage: 'Welche Aussage passt zur Allenschen Regel?', richtig: 'Je wärmer das Klima, desto länger sind hier die Ohren.', falsch: ['Je wärmer das Klima, desto schwerer sind hier die Füchse.', 'Je kälter das Klima, desto länger sind hier die Ohren.', 'Je kälter das Klima, desto leichter sind hier die Füchse.'], erkl: 'Die Ohrlänge steigt von 6 über 9 auf 12 cm mit wärmerem Klima.', bild: M.fuchs },
        { art: 'zahl', frage: 'Um wie viele Prozentpunkte verwerfen Rohrsänger etwas ähnliche Eier mit Kuckucken häufiger als ohne?', wert: 40, einheit: '| 0', tol: 0.02, weg: ['60 % − 20 % = 40 Prozentpunkte'], bild: M.eier },
      ],
      schwer: [
        { frage: 'Welche Untersuchung prüft am besten, ob die großen Ohren des Fenneks der Wärmeabgabe dienen?', richtig: 'die Messung von Durchblutung und Temperatur der Ohren bei Hitze und Kühle', falsch: ['die Messung der Ohrlänge bei noch mehr Fenneks aus demselben Gebiet', 'die Zählung der Beutetiere, die ein Fennek in einer Nacht fangen kann', 'der Vergleich der Fellfarbe von Fennek, Rotfuchs und Polarfuchs im Sommer'], erkl: 'Werden die Ohren bei Hitze stärker durchblutet und geben mehr Wärme ab, stützt das die Erklärung. Die Länge allein zeigt die Funktion nicht.', bild: M.fuchs },
        { frage: 'Welche Deutungen sind mit dem Vergleich der beiden Gebiete vereinbar?', richtig: ['Kuckucke wirken als Selektionsfaktor auf die Erkennung fremder Eier.', 'Ohne Kuckucke kann Verwerfen Nachteile haben, etwa beim eigenen Ei.', 'Erkennen ist auch ohne Kuckucke noch teilweise vorhanden.'], falsch: ['Jeder Vogel erbt die Erfahrungen seiner Eltern mit Kuckuckseiern.', 'Ohne Kuckucke verwerfen die Vögel häufiger als mit Kuckucken.'], erkl: 'Wo Parasiten fehlen, bringt strenges Verwerfen keinen Nutzen, kann aber eigene Eier kosten.', bild: M.eier },
        { art: 'offen', frage: 'Entwickle eine Vorhersage, wie sich die Werte in einem neu von Kuckucken besiedelten Gebiet über viele Generationen ändern, und nenne die Folge für die Kuckuckseier.', muster: 'Zunächst verwerfen wenige Vögel ähnliche Eier. Rohrsänger mit erblich besserer Erkennung ziehen mehr eigene Junge auf, sodass die Anteile des Verwerfens steigen. Dadurch haben Kuckucke, deren Eier den Wirtseiern sehr gleichen, mehr Erfolg, und diese Eimuster werden häufiger. Es entsteht ein Wettrüsten, wobei strenges Verwerfen durch das Risiko begrenzt wird, eigene Eier zu entfernen.', punkte: ['erbliche Unterschiede', 'steigende Verwerfungsrate', 'ähnlichere Kuckuckseier', 'Kosten der Fehler'], bild: M.eier },
      ] },
  ],
};
