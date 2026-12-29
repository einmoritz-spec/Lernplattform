import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { vergroesserung } from '../generatoren.js';
const B = begriffe([
  ['Okular', 'Linse, durch die man in das Mikroskop schaut'],
  ['Objektiv', 'Linse dicht über dem Präparat'],
  ['Präparat', 'für das Mikroskop vorbereitetes Objekt auf einem Objektträger'],
  ['Frischpräparat', 'aus frischem Material hergestellt und nur kurz haltbar'],
  ['Dauerpräparat', 'haltbar gemachtes Objekt unter einem fest verklebten Deckglas'],
  ['Auflösung', 'kleinster Abstand, bei dem man zwei Punkte noch getrennt sieht'],
  ['Grobtrieb', 'großes Rad zum schnellen Bewegen des Objekttischs'],
  ['Blende', 'regelt Helligkeit und Kontrast des Bildes'],
]);
const A = aussagen([
  'Man beginnt mit der kleinsten Vergrößerung.',
  'Das Objekt muss so dünn sein, dass Licht hindurchgeht.',
  'Durch Färben wird der Zellkern besser sichtbar.',
  'Okular und Objektiv vergrößern beide.',
  'Eine mikroskopische Zeichnung zeigt nur, was man sieht.',
], [
  ['Man rechnet Okular plus Objektiv.', 'Die Vergrößerungen werden multipliziert, denn das Okular vergrößert das schon vergrößerte Bild.'],
  ['Je stärker die Vergrößerung, desto mehr sieht man immer.', 'Unterhalb der Auflösungsgrenze wird das Bild nur größer, aber unscharf. Außerdem wird der Ausschnitt kleiner und dunkler.'],
  ['Beim Scharfstellen dreht man das Objektiv zum Präparat hin, während man hindurchschaut.', 'Dabei kann das Deckglas zerbrechen. Man entfernt beide voneinander.'],
  ['Zwiebelhautzellen enthalten viele Chloroplasten.', 'Die Zwiebel wächst im Dunkeln, ihre Zellen haben keine Chloroplasten.'],
]);
export default {
  einstieg: 'Die meisten Zellen sind kleiner als ein Zehntelmillimeter. Ohne Mikroskop wüssten wir nicht, dass es sie gibt.',
  abschnitte: [
    { titel: 'Der Aufbau', teile: [
      bild('mikroskop', 'Tippe auf die Punkte.'),
      'Licht fällt von unten durch das Präparat. Das **Objektiv** erzeugt ein vergrößertes Bild, das **Okular** vergrößert dieses Bild noch einmal.',
      { art: 'formel', tex: '\\text{Gesamtvergrößerung} = \\text{Okular} \\cdot \\text{Objektiv}' },
      { art: 'beispiel', aufgabe: 'Ein Okular vergrößert 10-fach, das Objektiv 40-fach. Wie stark ist die Gesamtvergrößerung?', schritte: ['$10 \\cdot 40 = 400$', 'Das Bild erscheint 400-mal so groß wie das Original.'] },
      'Noch wichtiger als die Vergrößerung ist die **Auflösung**: Zwei Punkte müssen einen Mindestabstand haben, damit man sie getrennt sieht. Beim Lichtmikroskop sind das etwa 0,0002 mm.',
    ] },
    { titel: 'So stellst du scharf', teile: [
      { art: 'liste', nummern: true, punkte: ['Kleinstes Objektiv einstellen, Licht einschalten.', 'Präparat auf den Objekttisch legen, Objekt über die Öffnung schieben.', 'Von der Seite zusehen und den Tisch mit dem Grobtrieb ganz nach oben bewegen, ohne das Glas zu berühren.', 'Durch das Okular schauen und den Tisch langsam senken, bis das Bild scharf ist.', 'Mit dem Feintrieb nachstellen, dann erst stärker vergrößern.'] },
      { art: 'merke', text: 'Immer mit der kleinsten Vergrößerung beginnen und beim Scharfstellen Objekt und Objektiv voneinander entfernen.' },
    ] },
    { titel: 'Frischpräparat und Zeichnung', teile: [
      'Ein **Frischpräparat** wird aus frischem Material hergestellt und hält nur kurze Zeit. Ein **Dauerpräparat** ist haltbar gemacht. Das Objekt muss so dünn sein, dass Licht hindurchgeht.',
      'Eine mikroskopische Zeichnung ist mindestens eine halbe Seite groß, mit Bleistift gezeichnet und zeigt nur, was du wirklich siehst. Dazu gehören Überschrift, Vergrößerung und Beschriftung.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Man rechnet Okular plus Objektiv.', richtig: 'Die Vergrößerungen werden multipliziert, denn das Okular vergrößert das schon vergrößerte Bild.' },
      { art: 'irrtum', falsch: 'Je stärker die Vergrößerung, desto mehr sieht man immer.', richtig: 'Unterhalb der Auflösungsgrenze wird das Bild nur größer, aber unscharf. Außerdem wird der Ausschnitt kleiner und dunkler.' },
    ] },
  ],
  versuche: [
    { titel: 'Zwiebelhaut mikroskopieren', frage: 'Wie sehen die Zellen der Zwiebelhaut aus?', material: ['Küchenzwiebel', 'Messer', 'Pinzette', 'Objektträger', 'Deckglas', 'Pipette', 'Wasser', 'Methylenblau oder Lugolsche Lösung', 'Filterpapier'], schritte: ['Gib einen Tropfen Wasser auf den Objektträger.', 'Schneide in die Innenseite einer Zwiebelschuppe ein kleines Quadrat und ziehe die Haut mit der Pinzette ab.', 'Lege das Häutchen glatt in den Tropfen und senke das Deckglas schräg ab.', 'Mikroskopiere zuerst ungefärbt.', 'Gib Farblösung an den Rand des Deckglases und sauge sie mit Filterpapier von der anderen Seite durch.'], beobachtung: 'Lang gestreckte Zellen liegen dicht aneinander wie Steine in einer Mauer. Nach dem Färben hebt sich in jeder Zelle der Zellkern dunkel ab.', auswertung: ['Der Farbstoff lagert sich im Zellkern an, deshalb wird er sichtbar. Grüne Chloroplasten fehlen, denn die Zwiebel wächst im Dunkeln unter der Erde.'], sicherheit: 'Vorsicht beim Schneiden. Farblösungen nicht auf Haut und Kleidung bringen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Immer mit der kleinsten Vergrößerung beginnen und beim Scharfstellen Objekt und Objektiv voneinander entfernen.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('mikroskop', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('mikroskop'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('mikroskop', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { frage: 'Womit beginnst du beim Mikroskopieren?', richtig: 'mit dem kleinsten Objektiv', falsch: ['mit dem größten Objektiv', 'mit dem Feintrieb', 'mit dem Färben'], erkl: 'Beim kleinsten Objektiv siehst du den größten Ausschnitt und findest das Objekt schnell.' },
        { art: 'reihenfolge', frage: 'Bringe die Schritte für ein Frischpräparat in die richtige Reihenfolge.', folge: ['Wassertropfen auf den Objektträger', 'dünnes Häutchen abziehen', 'Häutchen in den Tropfen legen', 'Deckglas schräg absenken', 'mikroskopieren'] },
        vergroesserung(1),
        A.eine,
      ],
      mittel: [
        vergroesserung(2),
        { frage: 'Warum senkt man das Deckglas schräg ab?', richtig: 'damit keine Luftblasen eingeschlossen werden', falsch: ['damit das Objekt gefärbt wird', 'damit mehr Licht hindurchfällt', 'damit das Wasser nicht verdunstet'] },
        { frage: 'Was gehört auf eine mikroskopische Zeichnung?', richtig: ['Name des Objekts', 'Vergrößerung', 'Beschriftung'], falsch: ['Buntstiftfarben nach Gefallen', 'Dinge, die man nicht sieht, aber kennt'] },
        A.mehrere,
      ],
      schwer: [
        vergroesserung(3),
        { art: 'offen', frage: 'Jonas sieht im Mikroskop dunkle Ringe mit dickem schwarzem Rand und zeichnet sie als Zellen. Was hat er wahrscheinlich gezeichnet, und wie kann er das prüfen?', muster: 'Das sind Luftblasen. Sie sind rund, haben einen dicken dunklen Rand und innen keine Strukturen. Er kann ein neues Präparat herstellen und das Deckglas schräg absenken oder leicht auf das Deckglas tippen, dann bewegen sich die Blasen.' },
        { art: 'offen', frage: 'Warum bringt es nichts, bei einem Lichtmikroskop ein noch stärkeres Okular einzusetzen, um Viren zu sehen?', muster: 'Entscheidend ist die Auflösung. Viren sind kleiner als der Mindestabstand von etwa 0,0002 mm, den das Lichtmikroskop trennen kann. Ein stärkeres Okular würde nur ein größeres, aber unscharfes Bild liefern. Man braucht ein Elektronenmikroskop.' },
        A.berichtige,
      ] },
  ],
};
