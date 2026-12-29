import { aussagen, begriffe, besch, bild } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Beim Blick auf ein Buch ist der Ziliarmuskel {angespannt} und die Linse {stark gekrümmt}.', dazu: ['entspannt', 'flach'] },
        { frage: 'Lea sieht die Tafel unscharf, ihr Heft scharf. Welche Brille hilft?', richtig: 'eine Zerstreuungslinse', falsch: ['eine Sammellinse', 'eine Lesebrille', 'eine getönte Brille'] },
        { frage: 'Du kommst aus der Sonne in einen dunklen Raum und siehst erst nach Minuten gut. Warum dauert das so lange?', richtig: 'Die Stäbchen müssen ihren lichtempfindlichen Farbstoff erst wieder aufbauen.', falsch: ['Die Pupille weitet sich nur sehr langsam über Minuten.', 'Die Linse muss sich drehen.', 'Der Sehnerv wird länger.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Schwache Sterne siehst du besser, wenn du knapp daneben schaust. Erkläre.', muster: 'Im gelben Fleck liegen nur Zapfen, die viel Licht brauchen. Daneben gibt es viele Stäbchen, die schon auf sehr schwaches Licht reagieren. Schaut man knapp vorbei, fällt das Sternlicht auf Stäbchen.' },
        { art: 'offen', frage: 'Im Alter wird die Linse steifer. Warum halten viele ältere Menschen die Zeitung weit weg, sehen aber in der Ferne gut?', muster: 'Die steife Linse kugelt sich beim Nahsehen nicht mehr genug ab, nahe Bilder werden unscharf. In größerer Entfernung reicht die schwächere Krümmung. Für die Ferne muss die Linse flach sein, das gelingt weiterhin. Eine Sammellinse gleicht die fehlende Brechkraft in der Nähe aus.' },
        A.berichtige,
      ] },
  ],
};
