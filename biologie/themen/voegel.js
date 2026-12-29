import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { linien } from '../diagramm.js';
const M = {
  brut: linien({ titel: 'Masse eines bebrüteten Hühnereis', modell: true, x: 'Bebrütung in Tagen', y: 'Masse des Eis in g', reihen: [['ein Ei', [[0, 60], [6, 58], [12, 56], [18, 53]]]] }),
};
const B = begriffe([
  ['Schwungfeder', 'lange Feder am Flügel, bildet die Tragfläche'],
  ['Daunenfeder', 'weiche Feder, die Luft festhält und wärmt'],
  ['Luftsäcke', 'Anhänge der Lunge, die den Vogel mit Frischluft versorgen'],
  ['Brustbeinkamm', 'Knochenleiste, an der die Flugmuskeln ansetzen'],
  ['Keimscheibe', 'Stelle auf dem Dotter, aus der sich das Küken entwickelt'],
  ['Dotter', 'gelber Nährstoffvorrat im Ei'],
  ['Hagelschnur', 'gedrehter Eiweißstrang, der den Dotter in der Mitte hält'],
]);
const A = aussagen([
  'Vögel sind gleichwarm.',
  'Vögel haben hohle, leichte Knochen.',
  'Das Küken entwickelt sich aus der Keimscheibe.',
  'Daunenfedern halten warm.',
  'Alle Vögel legen Eier.',
], [
  ['Aus dem Dotter wird das Küken.', 'Das Küken entsteht aus der Keimscheibe. Der Dotter ist sein Nährstoffvorrat.'],
  ['Aus jedem Frühstücksei könnte ein Küken schlüpfen.', 'Nur aus befruchteten Eiern, die bebrütet werden.'],
  ['Alle Vögel können fliegen.', 'Strauß und Pinguin können es nicht, sind aber Vögel.'],
  ['Die Schale des Eis ist luftdicht.', 'Sie hat feine Poren, durch die Sauerstoff hineingelangt.'],
  ['Pinguine sind keine Vögel, weil sie schwimmen.', 'Sie haben Federn und Schnabel und legen Eier, also sind sie Vögel.'],
]);
export default {
  einstieg: 'Wie der Körper der Vögel zum Fliegen passt und wie ein Küken im Ei heranwächst.',
  abschnitte: [
    { titel: 'Leicht gebaut', teile: [
      'Zum Fliegen muss ein Vogel leicht sein und viel Kraft haben.',
      { art: 'liste', punkte: ['**Knochen:** Viele Knochen sind hohl und mit Luft gefüllt.', '**Schnabel** aus Horn statt schwerer Zähne.', '**Luftsäcke** an der Lunge versorgen den Körper beim Fliegen mit viel Sauerstoff.', '**Brustbeinkamm:** Hier setzen die kräftigen Flugmuskeln an.', '**Stromlinienform:** wenig Luftwiderstand.'] },
      bild('taube', 'Taube'),
    ] },
    { titel: 'Federn', teile: [
      'Die **Schwungfedern** am Flügel tragen beim Fliegen, die **Steuerfedern** am Schwanz lenken. **Deckfedern** geben die glatte Form, **Daunenfedern** wärmen. In der Fahne einer Feder sind Äste durch Häkchen und Bögen verbunden wie bei einem Klettverschluss. Streicht der Vogel mit dem Schnabel darüber, schließt sie sich wieder.',
      { art: 'merke', text: 'Flügel sind gewölbt. Strömt Luft darüber, entsteht Auftrieb.' },
    ] },
    { titel: 'Das Ei', teile: [
      bild('ei', 'Aufbau des Hühnereis'),
      'Vögel legen Eier mit einer harten **Kalkschale**. Durch feine Poren gelangt Sauerstoff hinein. Auf dem Dotter liegt die **Keimscheibe**, aus ihr entsteht im befruchteten Ei das Küken. **Dotter** und **Eiklar** liefern Nährstoffe und Wasser, die **Hagelschnüre** halten den Dotter in der Mitte. Beim Huhn schlüpft das Küken nach etwa 21 Tagen.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Aus dem Dotter wird das Küken.', richtig: 'Das Küken entsteht aus der Keimscheibe. Der Dotter ist sein Nährstoffvorrat.' },
      { art: 'irrtum', falsch: 'Aus jedem Frühstücksei könnte ein Küken schlüpfen.', richtig: 'Nur aus befruchteten Eiern, die bebrütet werden.' },
    ] },
  ],
  versuche: [
    { titel: 'Ein Hühnerei untersuchen', material: ['rohes Ei', 'Schale', 'Pinzette', 'Lupe'], schritte: ['Betrachte die Schale mit der Lupe.', 'Schlage das Ei vorsichtig in die Schale auf.', 'Suche Eihaut, Luftkammer, Dotter, Keimscheibe, Hagelschnüre und Eiklar.', 'Zeichne und beschrifte.'], beobachtung: 'In der Schale sind kleine Poren. Am stumpfen Ende liegt die Luftkammer. Der helle Fleck auf dem Dotter ist die Keimscheibe.', auswertung: ['Jeder Teil hat eine Aufgabe für das Küken: schützen, ernähren, mit Luft versorgen.'], sicherheit: 'Danach Hände und Geräte gründlich waschen, rohe Eier können Salmonellen enthalten.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Flügel sind gewölbt. Strömt Luft darüber, entsteht Auftrieb.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('ei', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('ei'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('ei', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welche Feder hat welche Aufgabe?', paare: [['Schwungfeder', 'tragen beim Fliegen'], ['Steuerfeder', 'lenken'], ['Daunenfeder', 'wärmen'], ['Deckfeder', 'glatte Körperform']] },
        { frage: 'Was macht Vögel leicht?', richtig: ['hohle Knochen', 'Schnabel ohne Zähne'], falsch: ['dicke Fettschicht', 'schwere Kalkschuppen'] },
        { art: 'zuordnen', frage: 'Welcher Teil des Vogels dient wozu?', paare: [['Brustbeinkamm', 'Ansatz der Flugmuskeln'], ['Luftsäcke', 'Versorgung mit frischer Luft'], ['Hornschnabel', 'leichter Ersatz für Zähne'], ['hohle Knochen', 'geringes Gewicht']] },
        { frage: 'Wo liegt im Hühnerei die Luftkammer?', richtig: 'am stumpfen Ende', falsch: ['am spitzen Ende', 'mitten im Dotter', 'außen auf der Schale'], erkl: 'Die Luftkammer liegt zwischen den Eihäuten am stumpfen Ende.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Fahne einer Feder hält zusammen, weil sich {Häkchen} in Bögen einhängen. Ein Hühnerküken schlüpft nach etwa {21} Tagen.', dazu: ['Poren', '100'] },
        { frage: 'Wie schwer ist das Ei am Tag 12?', richtig: '56 g', falsch: ['53 g', '58 g', '60 g'], erkl: 'Am Tag 12 liegt der Punkt bei 56 g.', bild: M.brut },
        A.eine,
      ],
      mittel: [
        { frage: 'Woraus entwickelt sich das Küken?', richtig: 'aus der Keimscheibe', falsch: ['aus dem Dotter', 'aus dem Eiklar', 'aus der Luftkammer'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Sauerstoff gelangt durch feine {Poren} in der Kalkschale ins Ei. Die {Hagelschnüre} halten den Dotter in der Mitte.', dazu: [] },
        { frage: 'Der Specht hat einen meißelförmigen, der Greifvogel einen hakenförmigen Schnabel. Was zeigt das?', richtig: 'Der Schnabel ist an die Ernährung angepasst.', falsch: ['Die Vögel sind verschieden alt.', 'Der Schnabel wächst durch häufiges Benutzen so.', 'Greifvögel brauchen ihn nur zum Kämpfen.'] },
        { frage: 'Ein Vogel hat eine Feder mit zerzauster Fahne und streicht sie mit dem Schnabel glatt. Was geschieht dabei?', richtig: 'Häkchen und Bögen greifen wieder ineinander.', falsch: ['Die Feder wächst an der offenen Stelle nach.', 'Der Speichel klebt die Äste fest zusammen.', 'Neue Äste schieben sich aus dem Schaft heraus.'], erkl: 'Die Äste sind wie bei einem Klettverschluss verbunden und lassen sich wieder schließen.' },
        { frage: 'Eine Ente sitzt im kalten Wasser und friert nicht. Was trägt dazu bei?', richtig: ['Daunen halten eine Schicht Luft fest.', 'Gefettete Deckfedern lassen kaum Wasser durch.'], falsch: ['Die Schwungfedern erzeugen Wärme.', 'Hohle Knochen leiten Wärme nach innen.'], erkl: 'Stehende Luft isoliert, und das Fett hält die Daunen trocken. Wärme erzeugt der Körper selbst.' },
        { art: 'reihenfolge', frage: 'Ordne die Teile des Hühnereis von außen nach innen.', folge: ['Kalkschale', 'Eihaut', 'Eiklar', 'Dotter'] },
        { art: 'zahl', frage: 'Wie viel Gramm Masse hat das Ei vom Legen bis zum Tag 18 verloren?', wert: 7, einheit: 'g', tol: 0.001, weg: ['Am Anfang 60 g, am Tag 18 noch 53 g', '60 g minus 53 g sind 7 g'], bild: M.brut },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: 'Ein Mäusebussard wiegt etwa 900 g. Sein Skelett macht rund 7 % davon aus. Wie schwer ist es ungefähr?', wert: 63, einheit: 'g', tol: 0.0159, weg: ['1 % von 900 g sind 9 g, 7 % sind 63 g.'] },
        { art: 'offen', frage: 'Strauße können nicht fliegen. Welche Merkmale würdest du beim Strauß im Vergleich zur Taube erwarten? Begründe.', muster: 'Kein ausgeprägter Brustbeinkamm, weil keine großen Flugmuskeln ansetzen. Kleine Flügel mit lockeren Federn, die keine geschlossene Tragfläche bilden. Dafür lange, kräftige Beine zum schnellen Laufen. Ein hohes Gewicht ist möglich, weil der Vogel nicht abheben muss.' },
        { art: 'offen', frage: 'Vögel mit ölverschmiertem Gefieder können nicht mehr fliegen und kühlen aus. Erkläre beides.', muster: 'Öl verklebt die Federn. Die Fahnen schließen nicht mehr, die Tragfläche fehlt. Zwischen verklebten Daunen kann keine Luft mehr stehen, die Isolierung ist weg. Außerdem wird das Gefieder schwer und saugt sich mit Wasser voll.' },
        { frage: 'Ein Ei wird vor dem Bebrüten rundum dick mit Öl bestrichen. Das Küken entwickelt sich nicht. Welche Erklärung passt am besten?', richtig: 'Das Öl verschließt die Poren, es fehlt Sauerstoff.', falsch: ['Das Öl macht die Schale weich, das Ei läuft aus.', 'Das Öl lässt kein Licht an die Keimscheibe dringen.', 'Das Öl verhindert, dass der Dotter Nährstoffe bildet.'], erkl: 'Durch die Poren gelangt Sauerstoff zum Embryo. Sind sie verstopft, kann er nicht atmen.' },
        { art: 'zahl', frage: 'Eine Meise wiegt 18 g und frisst an einem Wintertag 6 g Futter. Wie viel Kilogramm müsste ein Mensch von 36 kg essen, wenn er im Verhältnis gleich viel fressen würde?', wert: 12, einheit: 'kg', tol: 0.001, weg: ['6 g von 18 g ist ein Drittel des Körpergewichts', 'ein Drittel von 36 kg sind 12 kg'] },
        { art: 'offen', frage: 'Erkläre, warum ein Vogel mit Zähnen, markgefüllten Knochen und ohne Brustbeinkamm schlecht fliegen könnte.', muster: 'Zähne und schwere Kiefer sowie gefüllte Knochen erhöhen das Gewicht. Dann braucht der Vogel mehr Kraft, um abzuheben. Ohne Brustbeinkamm fehlt die große Ansatzfläche für die Flugmuskeln. Er hätte also mehr Gewicht und weniger Kraft.', punkte: ['höheres Gewicht', 'kleine Ansatzfläche für Muskeln', 'Folge für das Fliegen'] },
        { frage: 'Von außen kommt nichts hinzu außer Wärme und Sauerstoff. Warum wird das Ei trotzdem leichter?', richtig: 'Wasser verdunstet durch die Poren der Schale.', falsch: ['Der wachsende Embryo ist leichter als der Dotter.', 'Die Schale löst sich durch die Wärme langsam auf.', 'Der Dotter wird verbraucht und verschwindet ganz.'], erkl: 'Durch die Poren entweicht Wasserdampf, deshalb wird auch die Luftkammer größer.', bild: M.brut },
        A.berichtige,
      ] },
  ],
};
