import { aussagen, begriffe, bild } from '../helfer.js';
import { balken } from '../diagramm.js';
const M = {
  winter: balken({ titel: 'Körpertemperatur im Jahreslauf', modell: true, y: 'Körpertemperatur in °C', namen: ['September', 'November', 'Januar', 'März', 'Mai'], reihen: [['Igel', [35, 15, 5, 8, 35]], ['Eichhörnchen', [38, 38, 37, 38, 38]]] }),
};
const B = begriffe([
  ['Säugen', 'Ernähren der Jungen mit Muttermilch'],
  ['gleichwarm', 'mit fast gleichbleibender Körpertemperatur, unabhängig von der Umgebung'],
  ['Gebärmutter', 'Organ der Mutter, in dem sich das Junge entwickelt'],
  ['Fangzahn', 'langer, spitzer Eckzahn zum Festhalten der Beute'],
  ['Winterschlaf', 'Ruhezustand im Winter mit stark gesenkter Körpertemperatur'],
  ['Winterruhe', 'langer Schlaf im Winter mit Unterbrechungen und kaum gesenkter Körpertemperatur'],
  ['Fluchttier', 'Tier, das sich bei Gefahr durch schnelles Weglaufen schützt'],
]);
const A = aussagen([
  'Säugetiere säugen ihre Jungen mit Milch.',
  'Säugetiere sind gleichwarm.',
  'Fledermäuse sind Säugetiere.',
  'Delfine atmen mit Lungen.',
  'Igel halten Winterschlaf.',
], [
  ['Wale sind Fische.', 'Wale und Delfine sind Säugetiere. Sie atmen mit Lungen und säugen ihre Jungen.'],
  ['Das Fell erzeugt Wärme.', 'Wärme erzeugt der Körper. Das Fell hält sie nur zurück.'],
  ['Delfine sind Fische, weil sie im Wasser leben.', 'Sie atmen mit Lungen, säugen ihre Jungen und sind gleichwarm. Damit sind sie Säugetiere.'],
  ['Fledermäuse sind Vögel, weil sie fliegen.', 'Sie haben Fell statt Federn und säugen ihre Jungen.'],
  ['Eichhörnchen halten Winterschlaf.', 'Sie halten Winterruhe: Sie wachen auf und fressen von ihren Vorräten.'],
]);
export default {
  einstieg: 'Wie Gebiss, Beine und Fell zur Lebensweise passen.',
  abschnitte: [
    { titel: 'Was Säugetiere gemeinsam haben', teile: [
      'Säugetiere haben ein **Fell** oder Haare, atmen mit **Lungen** und sind **gleichwarm**: Ihre Körpertemperatur bleibt auch bei Kälte etwa gleich. Die Jungen entwickeln sich im Körper der Mutter, werden lebend geboren und mit **Milch** gesäugt. Nur wenige Ausnahmen wie das Schnabeltier legen Eier.',
      { art: 'merke', text: 'Säugetiere: Haare, Lungenatmung, gleichwarm, lebend geborene Junge, die gesäugt werden.' },
    ] },
    { titel: 'Das Gebiss verrät die Nahrung', teile: [
      { art: 'tabelle', kopf: ['Gebiss', 'Merkmale', 'Beispiele'], zeilen: [['Fleischfresser', 'lange, spitze Eckzähne zum Festhalten, scharfe Reißzähne', 'Hund, Katze, Fuchs'], ['Pflanzenfresser', 'breite Mahlzähne mit rauer Oberfläche', 'Rind, Pferd, Reh'], ['Allesfresser', 'vorn schneidende, hinten höckerige Backenzähne', 'Wildschwein, Mensch'], ['Nagetier', 'ständig nachwachsende Nagezähne', 'Eichhörnchen, Biber']] },
      'Das **Rind** ist ein Wiederkäuer. Der Magen besteht aus vier Teilen: Pansen, Netzmagen, Blättermagen und Labmagen. Bakterien und andere Einzeller im Pansen helfen, Gras zu verdauen.',
    ] },
    { titel: 'Beine für jeden Zweck', teile: [
      bild('fledermaus', 'Bei der Fledermaus spannt sich die Flughaut zwischen den verlängerten Fingern.'),
      'Pferde treten nur mit der Spitze eines Zehs auf und laufen schnell und ausdauernd. Maulwürfe haben schaufelförmige Grabhände. Beim Delfin sind die Arme zu Flossen umgebildet. Der Grundbauplan der Knochen ist überall gleich: Oberarm, Unterarm, Hand.',
    ] },
    { titel: 'Fell gegen Kälte', teile: [
      'Zwischen den Haaren bleibt **Luft** stehen. Luft leitet Wärme schlecht und isoliert deshalb. Im Winter wird das Fell dichter. Robben und Wale schützt eine dicke Fettschicht.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Wale sind Fische.', richtig: 'Wale und Delfine sind Säugetiere. Sie atmen mit Lungen und säugen ihre Jungen.' },
      { art: 'irrtum', falsch: 'Das Fell erzeugt Wärme.', richtig: 'Wärme erzeugt der Körper. Das Fell hält sie nur zurück.' },
    ] },
  ],
  versuche: [
    { titel: 'Hält Fell warm?', material: ['2 gleiche Gläser', 'Watte oder Wolle', '2 Thermometer', 'warmes Wasser', 'Uhr'], schritte: ['Umwickle ein Glas dick mit Watte.', 'Fülle in beide Gläser gleich viel Wasser von etwa 50 °C.', 'Miss alle 5 Minuten die Temperatur, 20 Minuten lang.'], beobachtung: 'Das Wasser im umwickelten Glas kühlt langsamer ab.', auswertung: ['Die Watte steht für das Fell, das warme Wasser für den Körper. Die Luft zwischen den Fasern isoliert. Anders als beim Tier wird im Glas keine neue Wärme erzeugt, das Modell vereinfacht also.'], sicherheit: 'Vorsicht mit heißem Wasser.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Säugetiere: Haare, Lungenatmung, gleichwarm, lebend geborene Junge, die gesäugt werden.'] }] },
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
        { frage: 'Welche Merkmale haben Säugetiere?', richtig: ['Haare', 'Lungenatmung', 'Junge werden gesäugt'], falsch: ['Kiemen', 'Schuppen aus Horn am ganzen Körper'] },
        { art: 'zuordnen', frage: 'Ordne die Tiere dem Gebisstyp zu.', paare: [['Katze', 'Fleischfressergebiss'], ['Pferd', 'Pflanzenfressergebiss'], ['Biber', 'Nagetiergebiss'], ['Wildschwein', 'Allesfressergebiss']] },
        { frage: 'Welches Tier ist ein Säugetier?', richtig: 'Fledermaus', falsch: ['Pinguin', 'Hai', 'Salamander'] },
        { art: 'zuordnen', frage: 'Ordne dem Körperteil seine Aufgabe zu.', paare: [['Reißzahn', 'Fleisch zerschneiden'], ['Mahlzahn', 'Pflanzen zerreiben'], ['Nagezahn', 'harte Schalen aufraspeln'], ['Grabhand', 'Erde zur Seite schaufeln']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Säugetiere sind {gleichwarm} und atmen mit {Lungen}. Ihre Jungen werden mit {Milch} gesäugt.', dazu: ['wechselwarm', 'Kiemen'] },
        { frage: 'Wohin gelangt das Gras beim Rind nach dem ersten groben Kauen?', richtig: 'Pansen', falsch: ['Labmagen', 'Blättermagen', 'Dünndarm'], erkl: 'Das Gras gelangt nach dem groben Zerkleinern zuerst in den Pansen, wo Kleinstlebewesen es abbauen.' },
        { frage: 'Welche Körpertemperatur hat der Igel im Januar?', richtig: '5 °C', falsch: ['15 °C', '35 °C', '37 °C'], erkl: 'Die Säule des Igels im Januar reicht bis 5 °C.', bild: M.winter },
        A.eine,
      ],
      mittel: [
        { frage: 'Bei einem Schädel findest du lange, spitze Eckzähne und scharfkantige Backenzähne. Was fraß das Tier wohl?', richtig: 'vor allem Fleisch', falsch: ['Gras', 'Nüsse und Rinde', 'Plankton'] },
        { art: 'reihenfolge', frage: 'Bringe den Weg des Grases durch das Rind in die richtige Reihenfolge.', folge: ['Maul: grob zerkleinern', 'Pansen: Bakterien bauen ab', 'Netzmagen: Ballen formen', 'Maul: noch einmal gründlich kauen', 'Blättermagen: Brei fein zerreiben, Wasser entziehen', 'Labmagen: verdauen'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die {Luft} zwischen den Haaren leitet Wärme schlecht. Deshalb {isoliert|schützt} das Fell. Tiere mit fast gleicher Körpertemperatur nennt man {gleichwarm}.', dazu: [] },
        { frage: 'Ein Schädel hat vorn zwei große, gebogene Zähne oben und unten, dahinter eine breite Lücke und keine Eckzähne. Zu welchem Tier passt er?', richtig: 'Biber', falsch: ['Fuchs', 'Katze', 'Wildschwein'], erkl: 'Große Nagezähne und eine Lücke ohne Eckzähne sind typisch für Nagetiere.' },
        { frage: 'Die Robbe lebt im eiskalten Meer. Was hilft ihr, nicht auszukühlen?', richtig: ['eine dicke Fettschicht unter der Haut', 'ein Körper mit wenig abstehenden Teilen'], falsch: ['große, dünne Ohrmuscheln', 'eine sehr dünne Haut ohne Fett'], erkl: 'Fett isoliert. Kleine Anhänge geben wenig Wärme an das kalte Wasser ab.' },
        { art: 'sortieren', frage: 'Sortiere die Tiere nach dem Lebensraum, an den ihre Gliedmaßen angepasst sind.', gruppen: { 'zum Schwimmen': ['Delfin', 'Robbe'], 'zum Graben': ['Maulwurf'], 'zum Fliegen': ['Fledermaus'], 'zum schnellen Laufen': ['Pferd', 'Reh'] } },
        { frage: 'Ein drittes Tier schläft im Winter lange, wacht oft auf, frisst Vorräte und bleibt fast so warm wie im Sommer. Wem gleicht seine Kurve?', richtig: 'dem Eichhörnchen mit Winterruhe', falsch: ['dem Igel mit seinem Winterschlaf', 'dem Igel, aber nur in den Monaten März', 'keinem, denn es müsste stark abkühlen'], erkl: 'Bei der Winterruhe sinkt die Körpertemperatur kaum.', bild: M.winter },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Im Versuch kühlt das Wasser ohne Watte in 20 Minuten von 50 °C auf 34 °C ab, mit Watte auf 42 °C. Um wie viel Grad weniger kühlt das umwickelte Glas ab?', wert: 8, einheit: '°C', tol: 0.001, weg: ['Ohne Watte 16 °C Abkühlung, mit Watte 8 °C. Der Unterschied beträgt 8 °C.'] },
        { art: 'offen', frage: 'Der Eisbär lebt in der Arktis. Erkläre zwei Angepasstheiten an die Kälte.', muster: 'Dichtes Fell mit viel stehender Luft und eine dicke Fettschicht isolieren. Kleine Ohren und ein kurzer Schwanz geben wenig Wärme ab. Behaarte Sohlen schützen vor Kälte und Ausrutschen. Wichtig ist jeweils: Merkmal nennen und die Funktion erklären.' },
        { art: 'offen', frage: 'Delfin und Hai haben eine ähnliche Körperform, sind aber nicht nah verwandt. Erkläre.', muster: 'Beide schwimmen schnell. Eine Stromlinienform verringert den Wasserwiderstand und ist für beide günstig. Der Delfin ist aber ein Säugetier mit Lungen und gesäugten Jungen, der Hai ein Fisch mit Kiemen. Die Ähnlichkeit kommt von der gleichen Lebensweise, nicht von enger Verwandtschaft.' },
        { frage: 'Ein Schüler findet: „Der Maulwurf hat Grabhände, der Mensch Greifhände. Ihre Arme haben also nichts gemeinsam.“ Was widerlegt das am besten?', richtig: 'Beide Arme haben Oberarm, Unterarm und Handknochen.', falsch: ['Beide können mit ihren Händen Erde bewegen.', 'Beide leben an Land und atmen mit den Lungen.', 'Beide Hände sind außen von einer Haut bedeckt.'], erkl: 'Der gleiche Grundbauplan der Knochen zeigt die Gemeinsamkeit, auch wenn die Form an verschiedene Aufgaben angepasst ist.' },
        { art: 'zahl', frage: 'Eine Kuh frisst am Tag 60 kg frisches Gras. Davon sind 80 % Wasser. Wie viel Kilogramm trockene Pflanzenstoffe nimmt sie in einer Woche auf?', wert: 84, einheit: 'kg', tol: 0.001, weg: ['20 % von 60 kg sind 12 kg am Tag', '7 mal 12 kg sind 84 kg'] },
        { art: 'offen', frage: 'Ein Rind kann von Gras leben, ein Hund nicht. Erkläre das mit Gebiss und Verdauung.', muster: 'Das Rind zerreibt das Gras mit breiten Mahlzähnen und kaut es ein zweites Mal. Im Pansen helfen Bakterien und andere Einzeller, die festen Pflanzenteile abzubauen. Der Hund hat ein Gebiss zum Festhalten und Zerschneiden von Fleisch. Ihm fehlen ein solcher Pansen und die großen Mahlflächen.', punkte: ['Mahlzähne und Wiederkäuen', 'Kleinstlebewesen im Pansen', 'Hundegebiss für Fleisch'] },
        { art: 'offen', frage: 'Erkläre mit dem Diagramm, warum der Igel den Winter ohne Futter übersteht und warum häufiges Wecken für ihn gefährlich ist.', muster: 'Die Körpertemperatur des Igels sinkt im Winter stark, bis auf etwa 5 °C. Dadurch verbraucht er nur sehr wenig Energie und kommt mit seinem Fettvorrat aus. Beim Wecken muss er sich wieder auf etwa 35 °C aufheizen. Das kostet viel Fett, das ihm später fehlen kann.', punkte: ['Absinken der Temperatur', 'wenig Energie, Fettvorrat', 'Aufwärmen verbraucht viel Energie'], bild: M.winter },
        A.berichtige,
      ] },
  ],
};
