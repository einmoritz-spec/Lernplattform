import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { bakterien } from '../generatoren.js';
import { tabelle } from '../diagramm.js';
const M = {
  hemm: tabelle({ titel: 'Antibiogramm: Hemmhöfe um vier Plättchen', modell: true, kopf: ['Plättchen', 'Hemmhof'], zeilen: [['Mittel A', '4 mm'], ['Mittel B', '25 mm'], ['Mittel C', '0 mm'], ['Mittel D', '14 mm']] }),
};
const B = begriffe([
  ['Bakterium', 'Einzeller ohne Zellkern'],
  ['Zweiteilung', 'Vermehrung, bei der aus einer Zelle zwei gleiche werden'],
  ['Zersetzer', 'Lebewesen, die tote Stoffe zu Mineralstoffen abbauen'],
  ['Konservieren', 'Haltbarmachen, indem man Mikroorganismen am Wachsen hindert'],
  ['Antibiotikum', 'Medikament, das Bakterien tötet oder am Wachsen hindert'],
  ['Resistenz', 'Unempfindlichkeit von Bakterien gegen ein Antibiotikum'],
  ['Infektion', 'Eindringen und Vermehren von Krankheitserregern im Körper'],
]);
const A = aussagen([
  'Bakterien haben keinen Zellkern.',
  'Milchsäurebakterien machen aus Milch Joghurt.',
  'Kälte verlangsamt die Vermehrung von Bakterien.',
  'Bakterien im Boden zersetzen totes Laub.',
  'Resistente Bakterien überleben eine Behandlung mit dem Antibiotikum.',
], [
  ['Alle Bakterien machen krank.', 'Nur ein kleiner Teil ist gefährlich. Viele sind für Boden, Darm und Lebensmittel unentbehrlich.'],
  ['Durch Antibiotika wird der Mensch resistent.', 'Resistent werden nicht Menschen, sondern Bakterien.'],
  ['Antibiotika helfen gegen Erkältung und Grippe.', 'Beide werden durch Viren verursacht, Antibiotika wirken nur gegen Bakterien.'],
  ['Im Kühlschrank sterben alle Bakterien.', 'Sie vermehren sich nur langsamer und werden bei Wärme wieder aktiv.'],
]);
export default {
  einstieg: 'Auf und in deinem Körper leben etwa so viele Bakterien, wie du eigene Zellen hast. Die meisten nützen dir.',
  abschnitte: [
    { titel: 'Bau und Vermehrung', teile: [
      bild('bakterium'),
      '**Bakterien** sind Einzeller ohne Zellkern. Ihr Erbgut liegt frei im Zellplasma. Sie sind meist nur etwa ein Tausendstelmillimeter groß.',
      'Sie vermehren sich durch **Zweiteilung**, unter guten Bedingungen alle 20 bis 30 Minuten. Aus 1 werden 2, 4, 8, 16.',
      { art: 'modul', id: 'bakterienwachstum', titel: 'Bakterien vermehren sich', text: 'Verändere die Temperatur und beobachte die Kurve.' },
      'In einer geschlossenen Kultur endet das Wachstum: Die Nährstoffe werden knapp, Abfallstoffe häufen sich an.',
    ] },
    { titel: 'Was Bakterien brauchen', teile: [
      'Bakterien wachsen gut bei Wärme, Feuchtigkeit und Nährstoffen. **Konservieren** heißt, ihnen eine dieser Bedingungen zu nehmen.',
      { art: 'tabelle', kopf: ['Verfahren', 'Wirkung'], zeilen: [['Kühlen, Gefrieren', 'bremst die Vermehrung'], ['Erhitzen, Einkochen', 'tötet die meisten Keime'], ['Trocknen, Salzen, Zuckern', 'entzieht Wasser'], ['Säuern', 'die meisten Bakterien vertragen keine Säure']] },
    ] },
    { titel: 'Nützliche Bakterien', teile: [
      'Als **Zersetzer** bauen Bakterien tote Lebewesen ab. Dabei entstehen Humus und Mineralstoffe, die Pflanzen wieder aufnehmen. **Milchsäurebakterien** machen aus Milch Joghurt und aus Kohl Sauerkraut. Im Darm helfen Bakterien bei der Verdauung, in Kläranlagen reinigen sie Abwasser. Plastik können sie dagegen kaum abbauen.',
    ] },
    { titel: 'Krankheiten und Antibiotika', teile: [
      'Manche Bakterien verursachen Infektionen, zum Beispiel Scharlach oder Salmonellose. **Antibiotika** töten Bakterien oder hemmen ihr Wachstum. Gegen Viren wirken sie nicht.',
      bild('antibiogramm', 'Ein Antibiogramm zeigt, welches Mittel wirkt'),
      'Unter vielen Bakterien gibt es einzelne, denen ein Antibiotikum nichts ausmacht. Sie sind **resistent**, überleben die Behandlung und vermehren sich. Je mehr Antibiotika bei Menschen und in der Tierhaltung verwendet werden, desto häufiger werden resistente Bakterien.',
      { art: 'merke', text: 'Antibiotika helfen nur gegen Bakterien. Man nimmt sie nur, wenn sie verordnet sind, und genau nach Anweisung.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Alle Bakterien machen krank.', richtig: 'Nur ein kleiner Teil ist gefährlich. Viele sind für Boden, Darm und Lebensmittel unentbehrlich.' },
      { art: 'irrtum', falsch: 'Durch Antibiotika wird der Mensch resistent.', richtig: 'Resistent werden nicht Menschen, sondern Bakterien.' },
    ] },
  ],
  versuche: [
    { titel: 'Was baut der Boden ab?', material: ['Blumentopf mit feuchter Gartenerde', 'Apfelschale', 'Zeitungspapier', 'Laubblatt', 'Stück Plastiktüte', 'Aluminiumfolie', 'Schilder'], schritte: ['Vergrabe gleich große Stücke der Stoffe und markiere die Stellen.', 'Halte die Erde vier bis acht Wochen feucht.', 'Grabe alle zwei Wochen aus, fotografiere und protokolliere.'], beobachtung: 'Die Apfelschale verschwindet zuerst, Papier und Laub werden löchrig. Plastik und Aluminium bleiben unverändert.', auswertung: ['Bakterien und Pilze zersetzen Stoffe aus Lebewesen. Für Plastik fehlen ihnen passende Enzyme, deshalb bleibt es sehr lange in der Umwelt.'], sicherheit: 'Handschuhe tragen und danach Hände waschen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Antibiotika helfen nur gegen Bakterien. Man nimmt sie nur, wenn sie verordnet sind, und genau nach Anweisung.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('bakterium', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('bakterium'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('bakterium', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Welches Verfahren passt?', paare: [['Milch erhitzen', 'Keime abtöten'], ['Kräuter trocknen', 'Wasser entziehen'], ['Gurken in Essig einlegen', 'Säure'], ['Fleisch einfrieren', 'Kälte']] },
        { frage: 'Was unterscheidet eine Bakterienzelle von einer Pflanzenzelle?', richtig: 'Sie hat keinen Zellkern.', falsch: ['Sie hat keine Zellmembran.', 'Sie hat kein Erbgut.', 'Sie hat keine Zellwand.'] },
        { frage: 'Wie vermehren sich Bakterien?', richtig: 'durch Zweiteilung', falsch: ['durch Knospung', 'durch Samen', 'durch Eier'], erkl: 'Aus einer Bakterienzelle entstehen zwei gleiche.' },
        { frage: 'Unter welchen Bedingungen vermehren sich viele Bakterien gut?', richtig: ['bei Wärme', 'bei Feuchtigkeit', 'bei reichlich Nährstoffen'], falsch: ['bei starkem Frost', 'in konzentrierter Salzlösung'], erkl: 'Frost bremst die Vermehrung, und Salz entzieht den Bakterien Wasser.' },
        { art: 'sortieren', frage: 'Nützlich oder schädlich für den Menschen?', gruppen: { 'nützlich': ['Joghurt herstellen', 'Abwasser reinigen', 'Laub zersetzen'], 'schädlich': ['Scharlach auslösen', 'Salmonellose auslösen'] } },
        { frage: 'Gegen welches Mittel sind die Bakterien in diesem Test unempfindlich?', richtig: 'gegen Mittel C', falsch: ['gegen Mittel A', 'gegen Mittel B', 'gegen Mittel D'], erkl: 'Um das Plättchen mit Mittel C ist kein Hemmhof, die Bakterien wachsen bis dicht heran.', bild: M.hemm },
        A.eine,
      ],
      mittel: [
        bakterien(1),
        { frage: 'Im Antibiogramm wächst der Bakterienrasen bis dicht an ein Plättchen heran. Was bedeutet das?', richtig: 'Die Bakterien sind gegen dieses Mittel resistent.', falsch: ['Das Mittel wirkt besonders gut.', 'Dort gibt es keine Nährstoffe.', 'Die Bakterien sind Viren.'] },
        { art: 'reihenfolge', frage: 'Wie werden resistente Bakterien häufiger? Ordne.', folge: ['Unter vielen Bakterien ist zufällig ein resistentes.', 'Ein Antibiotikum wird eingesetzt.', 'Empfindliche Bakterien sterben.', 'Das resistente vermehrt sich ohne Konkurrenz.', 'Fast alle Bakterien sind resistent.'] },
        { frage: 'Warum hält sich Marmelade lange?', richtig: ['Der viele Zucker entzieht Bakterien Wasser.', 'Das Kochen tötet Keime.'], falsch: ['Obst enthält keine Nährstoffe.', 'Bakterien mögen keine rote Farbe.'] },
        { art: 'zahl', frage: 'Ein Bakterium teilt sich alle 20 Minuten. Wie viele Bakterien sind es nach 2 Stunden?', wert: 64, einheit: 'Bakterien', tol: 0.001, weg: ['2 Stunden sind 6 Teilungen.', '1, 2, 4, 8, 16, 32, 64'] },
        { frage: 'Warum verdirbt getrocknetes Obst viel langsamer als frisches?', richtig: 'Den Bakterien fehlt das Wasser zum Wachsen.', falsch: ['Den Bakterien fehlt der Zucker zum Wachsen.', 'Beim Trocknen entsteht Säure im Fruchtfleisch.', 'Trockene Früchte enthalten keine Nährstoffe.'], erkl: 'Trocknen entzieht Wasser, der Zucker bleibt im Obst.' },
        { frage: 'Jonas hat eine bakterielle Infektion und bekommt ein Antibiotikum. Wie verhält er sich richtig?', richtig: ['Er nimmt es so lange wie verordnet.', 'Er hält die Zeitabstände ein.'], falsch: ['Er hört auf, sobald er sich besser fühlt.', 'Er hebt Reste für die nächste Erkältung auf.', 'Er gibt seiner Schwester einige Tabletten ab.'], erkl: 'Zu kurze oder falsche Einnahme lässt Bakterien überleben und fördert Resistenzen.' },
        { frage: 'Ein größerer Hemmhof soll hier eine stärkere Wirkung anzeigen. Welches Mittel würdest du empfehlen?', richtig: 'Mittel B', falsch: ['Mittel A', 'Mittel C', 'Mittel D'], erkl: 'Mit 25 mm ist der Hemmhof um Mittel B am größten.', bild: M.hemm },
        A.mehrere,
      ],
      schwer: [
        bakterien(2),
        { art: 'offen', frage: 'In einer Hähnchenmast bekommen alle Tiere Antibiotika, sobald einige krank sind. Beurteile das.', muster: 'Dafür: Kranke Tiere leiden weniger, und eine Ausbreitung wird verhindert. Dagegen: Auch gesunde Tiere werden behandelt, dadurch überleben vermehrt resistente Bakterien. Sie können über Fleisch oder Gülle zum Menschen gelangen, wo das Mittel dann nicht mehr hilft. Besser sind mehr Platz, gute Hygiene und die gezielte Behandlung.' },
        { art: 'offen', frage: 'Kartoffelsalat steht bei 30 °C drei Stunden in der Sonne. Danach stellt ihn jemand in den Kühlschrank und meint, nun sei er wieder sicher. Stimmt das?', muster: 'Nein. In drei Stunden können sich Bakterien bei 30 °C sehr stark vermehren. Im Kühlschrank wachsen sie nur langsamer, sterben aber nicht ab. Auch Giftstoffe, die manche Bakterien schon gebildet haben, bleiben erhalten.' },
        { frage: 'Frische Milch wird kurz auf 72 °C erhitzt und dann gekühlt. Warum verdirbt sie trotzdem nach einiger Zeit?', richtig: 'Einige Keime überleben und vermehren sich langsam.', falsch: ['Beim Erhitzen entstehen in der Milch neue Keime.', 'Die Kälte weckt alle abgetöteten Keime wieder auf.', 'Abgetötete Keime teilen sich in der Kälte weiter.'], erkl: 'Kurzes Erhitzen tötet die meisten, aber nicht alle Keime. Kälte bremst den Rest nur.' },
        { frage: 'Eine Schülerin prüft, ob Wärme das Bakterienwachstum fördert. Schale 1 steht warm und offen, Schale 2 kalt und verschlossen. Was ist der Fehler?', richtig: 'Sie ändert zwei Bedingungen auf einmal.', falsch: ['Sie benutzt zwei Schalen statt nur einer.', 'Sie hätte beide Schalen kalt stellen müssen.', 'Sie darf keine Temperatur im Versuch ändern.'], erkl: 'Ob der Unterschied an der Wärme oder am Verschluss liegt, lässt sich so nicht entscheiden.' },
        { art: 'offen', frage: 'Ein Arzt gibt bei einem Schnupfen kein Antibiotikum, obwohl die Patientin darum bittet. Begründe seine Entscheidung.', muster: 'Schnupfen wird von Viren ausgelöst, gegen sie wirken Antibiotika nicht. Das Mittel hätte also keinen Nutzen, aber mögliche Nebenwirkungen. Außerdem würde es nützliche Bakterien schädigen und resistente Bakterien fördern.', punkte: ['Viren als Ursache', 'keine Wirkung gegen Viren', 'Schaden durch Resistenzen und Nebenwirkungen'] },
        { frage: 'Zusätzlich liegt ein Plättchen ohne Wirkstoff auf der Schale. Welche Aussagen dazu stimmen?', richtig: ['Es dient als Kontrolle.', 'Um dieses Plättchen sollte kein Hemmhof entstehen.', 'Ein Hemmhof dort würde auf einen Fehler hinweisen.'], falsch: ['Es soll die Bakterien zusätzlich ernähren.', 'Es ersetzt die Messung bei Mittel B.'], erkl: 'Die Kontrolle zeigt, dass wirklich der Wirkstoff und nicht das Plättchen selbst hemmt.', bild: M.hemm },
        A.berichtige,
      ] },
  ],
};
