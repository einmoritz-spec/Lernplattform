import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { vergroesserung } from '../generatoren.js';
import { tabelle } from '../diagramm.js';
const M = {
  feld: tabelle({ titel: 'Sichtfeld bei verschiedenen Objektiven (Okular 10-fach)', modell: true, kopf: ['Objektiv', 'Gesamt', 'Sichtfeld'], zeilen: [['4-fach', '40-fach', '4,5 mm'], ['10-fach', '100-fach', '1,8 mm'], ['40-fach', '400-fach', '0,45 mm']] }),
};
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
        { frage: 'Welches Teil des Mikroskops regelt Helligkeit und Kontrast des Bildes?', richtig: 'die Blende', falsch: ['der Feintrieb', 'das Okular', 'der Objekttisch'], erkl: 'Mit der Blende stellst du ein, wie viel Licht durch das Präparat fällt.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Durch das {Okular} schaust du hinein. Dicht über dem Präparat sitzt das {Objektiv}. Das Präparat liegt auf dem {Objekttisch}.', dazu: ['Grobtrieb', 'Deckglas'] },
        { art: 'sortieren', frage: 'Haltbar oder nicht?', gruppen: { 'Frischpräparat': ['aus frischem Material', 'hält nur kurz'], 'Dauerpräparat': ['haltbar gemacht', 'Deckglas fest verklebt'] } },
        { frage: 'Wie breit ist der sichtbare Ausschnitt bei 100-facher Gesamtvergrößerung?', richtig: '1,8 mm', falsch: ['4,5 mm', '0,45 mm', '10 mm'], erkl: 'In der Zeile mit 100-facher Vergrößerung steht ein Sichtfeld von 1,8 mm.', bild: M.feld },
        A.eine,
      ],
      mittel: [
        vergroesserung(2),
        { frage: 'Warum senkt man das Deckglas schräg ab?', richtig: 'damit keine Luftblasen eingeschlossen werden', falsch: ['damit das Objekt gefärbt wird', 'damit mehr Licht hindurchfällt', 'damit das Wasser nicht verdunstet'] },
        { frage: 'Was gehört auf eine mikroskopische Zeichnung?', richtig: ['Name des Objekts', 'Vergrößerung', 'Beschriftung'], falsch: ['Buntstiftfarben nach Gefallen', 'Dinge, die man nicht sieht, aber kennt'] },
        { art: 'zahl', frage: 'Das Okular vergrößert 15-fach, das Objektiv 40-fach. Wie groß ist die Gesamtvergrößerung?', wert: 600, einheit: 'fach', tol: 0.001, weg: ['Die Vergrößerungen werden multipliziert.', '15 · 40 = 600'] },
        { frage: 'Du wechselst vom 10er zum 40er Objektiv. Wie verändert sich das Bild?', richtig: 'Der Ausschnitt wird kleiner und das Bild dunkler.', falsch: ['Der Ausschnitt wird größer und das Bild dunkler.', 'Der Ausschnitt wird kleiner und das Bild heller.', 'Der Ausschnitt wird größer und das Bild heller.'], erkl: 'Bei stärkerer Vergrößerung siehst du nur einen kleineren Teil des Präparats, und davon gelangt weniger Licht ins Auge.' },
        { frage: 'Du siehst im Mikroskop nur Schwarz oder sehr dunkles Grau. Was solltest du prüfen?', richtig: ['ob die Lampe eingeschaltet ist', 'ob die Blende weit genug geöffnet ist', 'ob das Objektiv richtig eingerastet ist'], falsch: ['ob die Zeichnung beschriftet ist', 'ob der Bleistift gespitzt ist'], erkl: 'Alle drei Ursachen verhindern, dass genug Licht vom Präparat ins Auge gelangt.' },
        { art: 'zahl', frage: 'Bei 100-facher Vergrößerung liegen genau 6 Zwiebelzellen der Länge nach quer durch das Sichtfeld. Wie lang ist eine Zelle?', wert: 0.3, einheit: 'mm', tol: 0.0333, weg: ['Das Sichtfeld ist 1,8 mm breit.', '1,8 mm : 6 = 0,3 mm'], bild: M.feld },
        A.mehrere,
      ],
      schwer: [
        vergroesserung(3),
        { art: 'offen', frage: 'Jonas sieht im Mikroskop dunkle Ringe mit dickem schwarzem Rand und zeichnet sie als Zellen. Was hat er wahrscheinlich gezeichnet, und wie kann er das prüfen?', muster: 'Das sind Luftblasen. Sie sind rund, haben einen dicken dunklen Rand und innen keine Strukturen. Er kann ein neues Präparat herstellen und das Deckglas schräg absenken oder leicht auf das Deckglas tippen, dann bewegen sich die Blasen.' },
        { art: 'offen', frage: 'Warum bringt es nichts, bei einem Lichtmikroskop ein noch stärkeres Okular einzusetzen, um Viren zu sehen?', muster: 'Entscheidend ist die Auflösung. Viren sind kleiner als der Mindestabstand von etwa 0,0002 mm, den das Lichtmikroskop trennen kann. Ein stärkeres Okular würde nur ein größeres, aber unscharfes Bild liefern. Man braucht ein Elektronenmikroskop.' },
        { frage: 'Lea will ein Stück Apfel mikroskopieren, sieht aber nur eine dunkle Fläche, obwohl die Lampe brennt. Was ist am wahrscheinlichsten?', richtig: 'Das Stück ist so dick, dass kaum Licht durchkommt.', falsch: ['Das Stück ist so dünn, dass kaum Licht durchkommt.', 'Das Okular vergrößert das Stück nicht noch einmal.', 'Der Apfel hat keine Zellen, die man sehen könnte.'], erkl: 'Beim Lichtmikroskop fällt das Licht durch das Objekt. Deshalb braucht man einen sehr dünnen Schnitt.' },
        { frage: 'Ben dreht beim 40er Objektiv den Tisch mit dem Grobtrieb nach oben und schaut dabei durch das Okular. Welche Kritik ist berechtigt?', richtig: ['Er kann so das Deckglas zerdrücken.', 'Er hätte mit dem kleinsten Objektiv beginnen sollen.', 'Beim starken Objektiv nutzt man den Feintrieb.'], falsch: ['Er müsste zuerst das Präparat färben.', 'Er müsste ein stärkeres Okular einsetzen.'], erkl: 'Beim starken Objektiv ist der Abstand zum Glas sehr klein, deshalb stellt man dort nur noch fein nach.' },
        { art: 'offen', frage: 'Unter dem Mikroskop wandert ein Pantoffeltierchen scheinbar nach links aus dem Bild. In welche Richtung musst du den Objektträger schieben? Begründe.', muster: 'Das Lichtmikroskop zeigt das Bild seitenverkehrt und auf dem Kopf stehend. Wenn das Tier scheinbar nach links wandert, bewegt es sich in Wirklichkeit nach rechts. Man schiebt den Objektträger also nach links, dann kommt es zurück zur Bildmitte.', punkte: ['Bild ist seitenverkehrt', 'Tier bewegt sich in Wirklichkeit nach rechts', 'Objektträger nach links schieben'] },
        { frage: 'Ein Objekt ist 1 mm lang. Du willst es vollständig sehen und so groß wie möglich. Welches Objektiv wählst du?', richtig: 'das 10-fache Objektiv', falsch: ['das 4-fache Objektiv', 'das 40-fache Objektiv', 'keines der drei passt'], erkl: 'Beim 10er Objektiv passt 1 mm in das 1,8 mm breite Sichtfeld, beim 40er nur 0,45 mm.', bild: M.feld },
        A.berichtige,
      ] },
  ],
};
