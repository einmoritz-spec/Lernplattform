import { aussagen, begriffe } from '../helfer.js';
import { energie } from '../generatoren.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  gift: tabelle({ titel: 'Ein schwer abbaubares Gift in einem See', modell: true, kopf: ['Stufe', 'Gift in mg je kg'], zeilen: [['Wasser', '0,00005'], ['Plankton', '0,04'], ['Kleinfische', '0,5'], ['Raubfische', '2'], ['Fischadler', '20']] }),
  kohle: linien({ titel: 'CO₂ in der Luft: Schwankung im Jahr (Nordhalbkugel)', modell: true, x: 'Monat (1 = Januar)', y: 'Abweichung vom Jahresmittel in ppm', reihen: [['CO₂', [[1, 2], [2, 3], [3, 4], [4, 5], [5, 4], [6, 0], [7, -4], [8, -7], [9, -6], [10, -3], [11, 0], [12, 2]]]] }),
};
const B = begriffe([
  ['Produzent', 'Lebewesen, das energiereiche Stoffe durch Fotosynthese herstellt'],
  ['Konsument', 'Lebewesen, das sich von anderen Lebewesen ernährt'],
  ['Destruent', 'Lebewesen, das tote Stoffe zu Mineralstoffen abbaut'],
  ['Nahrungsnetz', 'Verknüpfung vieler Nahrungsketten'],
  ['autotroph', 'ernährt sich selbst aus energiearmen Stoffen'],
  ['heterotroph', 'braucht energiereiche Stoffe anderer Lebewesen'],
  ['Biomasse', 'Masse aller Lebewesen oder ihrer Stoffe in einem Gebiet'],
  ['Trophiestufe', 'Stufe in der Nahrungskette'],
]);
const A = aussagen([
  'Destruenten geben Mineralstoffe an den Boden zurück.',
  'Energie geht auf jeder Stufe als Wärme verloren.',
  'Pflanzen sind autotroph.',
  'Bei der Zellatmung entsteht Kohlenstoffdioxid.',
  'Dichte Nahrungsnetze sind oft stabiler als einfache Ketten.',
], [
  ['Energie bewegt sich im Kreislauf.', 'Nur Stoffe kreisen. Energie wird am Ende zu Wärme und muss als Licht nachgeliefert werden.'],
  ['Humus ist die Nahrung der Bäume.', 'Bäume stellen ihre Nahrung durch Fotosynthese her. Aus dem Boden brauchen sie Wasser und Mineralstoffe.'],
  ['Regenwürmer sind die einzigen Zersetzer.', 'Sie zerkleinern vor allem. Den vollständigen Abbau leisten Bakterien und Pilze.'],
  ['Die Pfeile einer Nahrungskette zeigen auf die Nahrung.', 'Sie zeigen vom Gefressenen zum Fresser, in Richtung des Stoff- und Energieflusses.'],
]);
export default {
  einstieg: 'Ein Kohlenstoffatom in deinem Finger war vielleicht schon einmal Teil eines Farns oder eines Sauriers.',
  abschnitte: [
    { titel: 'Wer frisst wen?', teile: [
      '**Produzenten** (Pflanzen) stellen energiereiche Stoffe selbst her (**autotroph**). **Konsumenten** (Tiere) leben von anderen (**heterotroph**). **Destruenten** (Bakterien, Pilze) zersetzen Totes zu Mineralstoffen, Kohlenstoffdioxid und Wasser.',
      { art: 'tabelle', kopf: ['Nahrungskette', 'Rolle'], zeilen: [['Eichenblatt', 'Produzent'], ['Raupe', 'Konsument 1. Ordnung'], ['Kohlmeise', 'Konsument 2. Ordnung'], ['Sperber', 'Konsument 3. Ordnung']] },
      { art: 'bild', ...S.nahrungsnetz, unterschrift: 'Ausschnitt aus dem Nahrungsnetz eines Laubwaldes' },
      'Viele verbundene Nahrungsketten bilden ein **Nahrungsnetz**. Je dichter das Netz, desto eher gleicht es den Ausfall einer Art aus.',
    ] },
    { titel: 'Energie fließt, Stoffe kreisen', teile: [
      { art: 'modul', id: 'nahrungspyramide', titel: 'Nahrungspyramide', text: 'Verändere den Anteil, der weitergegeben wird.' },
      'Auf jeder Stufe geht der größte Teil der Energie als Wärme verloren oder wird für Bewegung und Atmung verbraucht. Als Faustregel gelangen nur etwa **10 Prozent** in die nächste Stufe. Deshalb gibt es wenige große Räuber.',
      { art: 'merke', text: 'Stoffe werden im Kreislauf geführt. Energie fließt hindurch und muss als Licht ständig nachgeliefert werden.' },
    ] },
    { titel: 'Der Kohlenstoffkreislauf', teile: [
      { art: 'bild', ...S.kohlenstoff, unterschrift: 'Der Weg des Kohlenstoffs' },
      { art: 'liste', nummern: true, punkte: ['Pflanzen nehmen Kohlenstoffdioxid auf und bauen Glucose (**Fotosynthese**).', 'Tiere fressen Pflanzen und bauen daraus eigene Stoffe auf.', 'Alle geben Kohlenstoffdioxid durch **Zellatmung** ab.', 'Destruenten bauen Laub, Holz und tote Tiere ab. Dabei entsteht wieder Kohlenstoffdioxid.', 'Ein kleiner Teil bleibt lange gespeichert: in Holz, Humus, Torf, Kohle und Erdöl.'] },
      'Verbrennen Menschen Kohle, Öl und Gas, gelangt Kohlenstoff in die Luft, der Millionen Jahre gebunden war. Das verstärkt den **Treibhauseffekt**.',
    ] },
    { titel: 'Gifte reichern sich an', teile: [
      'Schwer abbaubare Stoffe bleiben im Körper und sammeln sich von Stufe zu Stufe. Das Insektengift **DDT** machte die Eierschalen von Greifvögeln dünn, sie zerbrachen beim Brüten. Nach dem Verbot erholten sich Seeadler und Wanderfalke.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Energie bewegt sich im Kreislauf.', richtig: 'Nur Stoffe kreisen. Energie wird am Ende zu Wärme und muss als Licht nachgeliefert werden.' },
      { art: 'irrtum', falsch: 'Humus ist die Nahrung der Bäume.', richtig: 'Bäume stellen ihre Nahrung durch Fotosynthese her. Aus dem Boden brauchen sie Wasser und Mineralstoffe.' },
    ] },
  ],
  versuche: [
    { titel: 'Wer zersetzt das Laub?', frage: 'Wer zerkleinert Blätter im Boden schneller?', material: ['2 Netzbeutel mit feinen Maschen (0,1 mm)', '2 mit groben Maschen (5 mm)', 'je 5 g trockenes Laub', 'Waage', 'Schaufel'], schritte: ['Fülle jeden Beutel mit genau 5 g Laub.', 'Vergrabe je einen feinen und einen groben Beutel an zwei Stellen in 5 cm Tiefe.', 'Grabe nach acht Wochen aus, entferne Erde und trockne das Laub.', 'Wiege den Rest.'], beobachtung: 'In den groben Beuteln ist deutlich mehr Laub verschwunden.', auswertung: ['Durch grobe Maschen kommen Regenwürmer, Asseln und Schnecken. Sie zerkleinern das Laub. In feine Beutel gelangen nur Bakterien, Pilze und Winzlinge.'] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Stoffe werden im Kreislauf geführt. Energie fließt hindurch und muss als Licht ständig nachgeliefert werden.'] }] },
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
        { art: 'sortieren', frage: 'Welche Rolle hat das Lebewesen?', gruppen: { Produzent: ['Buche', 'Moos', 'Brombeere'], Konsument: ['Reh', 'Kreuzspinne', 'Habicht'], Destruent: ['Holzpilz', 'Bodenbakterien'] } },
        { art: 'reihenfolge', frage: 'Bilde eine Nahrungskette. Beginne beim Produzenten.', folge: ['Haselnuss', 'Waldmaus', 'Fuchs'] },
        { frage: 'Was bedeutet der Pfeil in „Blatt → Raupe“?', richtig: 'Das Blatt wird von der Raupe gefressen.', falsch: ['Das Blatt frisst die Raupe.', 'Das Blatt wird zur Raupe.', 'Die Raupe sitzt auf dem Blatt.'] },
        { frage: 'Welche Lebewesen sind Produzenten?', richtig: 'Pflanzen', falsch: ['Pilze', 'Pflanzenfresser', 'Raubtiere'], erkl: 'Pflanzen bauen energiereiche Stoffe selbst auf.' },
        { art: 'zuordnen', frage: 'Ordne die Begriffe zu.', paare: [['Produzent', 'stellt Glucose selbst her'], ['Konsument', 'frisst andere Lebewesen'], ['Destruent', 'zersetzt Totes'], ['Nahrungsnetz', 'verknüpfte Nahrungsketten']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Lebewesen, die sich selbst aus energiearmen Stoffen ernähren, sind {autotroph}. Tiere sind {heterotroph}.', dazu: ['intraspezifisch', 'abiotisch'] },
        A.eine,
      ],
      mittel: [
        energie(1),
        { frage: 'Im Wald sterben fast alle Destruenten. Was geschieht zuerst?', richtig: 'Laub und Totholz häufen sich an, Mineralstoffe werden knapp.', falsch: ['Es gibt sofort keinen Sauerstoff mehr.', 'Die Bäume wachsen schneller.', 'Die Räuber vermehren sich.'] },
        { art: 'zuordnen', frage: 'Welcher Vorgang ist gemeint?', paare: [['Kohlenstoffdioxid wird zu Glucose', 'Fotosynthese'], ['Glucose wird zu Kohlenstoffdioxid', 'Zellatmung'], ['Totes Laub wird zu Mineralstoffen', 'Zersetzung'], ['Kohle wird zu Kohlenstoffdioxid', 'Verbrennung']] },
        { art: 'reihenfolge', frage: 'Ordne die Nahrungskette in einem Teich. Beginne beim Produzenten.', folge: ['Alge', 'Wasserfloh', 'kleiner Fisch', 'Hecht', 'Fischotter'] },
        { art: 'zahl', frage: 'Die Pflanzen einer Wiese speichern 20 000 kJ. Wie viele kJ erreichen nach der 10-Prozent-Faustregel die Konsumenten 2. Ordnung?', wert: 200, einheit: 'kJ', tol: 0.005, weg: ['20 000 kJ : 10 = 2000 kJ für Pflanzenfresser', '2000 kJ : 10 = 200 kJ'] },
        { frage: 'Du verbrennst Holz aus einem nachhaltig genutzten Wald. Woher stammt der Kohlenstoff im entstehenden Gas?', richtig: 'aus dem CO₂, das der Baum aus der Luft aufnahm', falsch: ['aus dem Humus, den der Baum durch Wurzeln aufnahm', 'aus dem Wasser, das der Baum im Stamm leitete', 'aus den Mineralstoffen, die im Boden gelöst waren'], erkl: 'Die Biomasse eines Baums baut ihren Kohlenstoff aus dem Kohlenstoffdioxid der Fotosynthese auf.' },
        A.mehrere,
      ],
      schwer: [
        energie(2),
        { art: 'offen', frage: 'Begründe mit dem Energiefluss, warum eine pflanzliche Ernährung weniger Ackerfläche braucht als eine mit viel Fleisch.', muster: 'Tiere verbrauchen den größten Teil der Futterenergie für Wärme, Bewegung und Atmung. Nur ein kleiner Teil steckt am Ende im Fleisch. Für dieselbe Energie müssen also viel mehr Pflanzen angebaut werden. Einschränkung: Weideland, das nicht als Acker taugt, können Tiere nutzen.' },
        { frage: 'In einem See werden alle Raubfische weggefangen. Die Kleinfische fressen Wasserflöhe, diese fressen Algen. Was ist zu erwarten?', richtig: 'mehr Kleinfische, weniger Wasserflöhe, mehr Algen', falsch: ['mehr Kleinfische, mehr Wasserflöhe, weniger Algen', 'weniger Kleinfische, mehr Wasserflöhe, weniger Algen', 'mehr Kleinfische, weniger Wasserflöhe, weniger Algen'], erkl: 'Ohne Feinde nehmen die Kleinfische zu und fressen mehr Wasserflöhe. Dann werden weniger Algen gefressen.' },
        { frage: 'In einer dicht verschlossenen Glaskugel leben Algen, kleine Krebse und Bakterien über Monate. Was ist dafür nötig?', richtig: ['Von außen gelangt Licht hinein.', 'Destruenten setzen Mineralstoffe frei.'], falsch: ['Von außen gelangen neue Stoffe hinein.', 'Die Energie wird im Glas wiederverwendet.'], erkl: 'Stoffe können in der Kugel kreisen. Energie muss dagegen ständig als Licht nachkommen.' },
        { art: 'offen', frage: 'Ein Mitschüler sagt: „Nur Tiere atmen, Pflanzen machen dafür Fotosynthese.“ Prüfe die Aussage und beschreibe die Folge für den Kohlenstoffkreislauf.', muster: 'Die Aussage ist falsch: Auch Pflanzen betreiben Zellatmung, und zwar Tag und Nacht. Bei Licht nehmen sie insgesamt mehr Kohlenstoffdioxid auf, als sie abgeben. Im Dunkeln geben sie nur ab. Im Kreislauf führen also Pflanzen, Tiere und Destruenten Kohlenstoffdioxid in die Luft zurück, aufgenommen wird es durch die Fotosynthese.', punkte: ['Pflanzen atmen auch', 'Tag und Nacht', 'Aufnahme und Abgabe im Kreislauf'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Bei welchem Glied der Tabelle ist die Giftmenge je Kilogramm am größten?', richtig: 'beim Fischadler', falsch: ['beim Plankton', 'bei den Raubfischen', 'bei den Kleinfischen'], erkl: 'Er steht am Ende der Nahrungskette und hat mit 20 mg je kg den höchsten Wert.', bild: M.gift },
        { frage: 'In welchem Monat liegt der CO₂-Wert am tiefsten?', richtig: 'im Monat 8', falsch: ['im Monat 4', 'im Monat 6', 'im Monat 12'], erkl: 'Die Kurve erreicht im Monat 8 mit 7 ppm unter dem Mittel ihren Tiefpunkt.', bild: M.kohle },
        { art: 'zahl', frage: 'Wie viele ppm liegt der Wert im Monat 4 über dem Jahresmittel?', wert: 5, einheit: 'ppm', tol: 0.1, weg: ['Wert bei Monat 4 ablesen'], bild: M.kohle },
      ],
      mittel: [
        { art: 'zahl', frage: 'Auf das Wievielfache steigt die Giftmenge von den Kleinfischen zum Fischadler?', wert: 40, einheit: '', tol: 0.001, weg: ['20 : 0,5 = 40'], bild: M.gift },
        { frage: 'Warum enthält der Fischadler mehr Gift je Kilogramm als seine Beute?', richtig: 'Er frisst viel Beute und baut das Gift kaum ab.', falsch: ['Er frisst wenig Beute und bildet das Gift selbst.', 'Er trinkt viel Wasser und nimmt nur dort Gift auf.', 'Er atmet viel Luft und nimmt nur dort Gift auf.'], erkl: 'Über lange Zeit sammelt sich der Stoff aus sehr viel Nahrung im Körper an.', bild: M.gift },
        { frage: 'Warum sinkt die Kurve von Monat 5 bis Monat 8?', richtig: 'Die Pflanzen nehmen mehr CO₂ auf, als abgegeben wird.', falsch: ['Die Pflanzen geben mehr CO₂ ab, als aufgenommen wird.', 'Die Tiere hören im Sommer fast ganz auf zu atmen.', 'Die Destruenten arbeiten im Sommer gar nicht mehr.'], erkl: 'Im Sommer überwiegt auf der Nordhalbkugel die Fotosynthese gegenüber Atmung und Zersetzung.', bild: M.kohle },
      ],
      schwer: [
        { frage: 'Jemand sagt: „Im Sommer sinkt das CO₂, also löst sich das Klimaproblem jedes Jahr von selbst.“ Was ist falsch daran?', richtig: 'Im Winter steigt es wieder, langfristig nimmt das Mittel zu.', falsch: ['Im Winter sinkt es noch weiter, das Mittel bleibt aber gleich.', 'Im Sommer wird gar kein CO₂ durch Fotosynthese gebunden.', 'Im Sommer entsteht durch Menschen überhaupt kein CO₂ mehr.'], erkl: 'Die Grafik zeigt nur die Schwankung um das Jahresmittel. Das Mittel selbst steigt seit Jahrzehnten durch das Verbrennen fossiler Stoffe.', bild: M.kohle },
        { art: 'zahl', frage: 'Wie viele Male höher ist die Konzentration im Fischadler als im Wasser?', wert: 400000, einheit: '', tol: 0.001, weg: ['20 mg : 0,00005 mg = 400 000'], bild: M.gift },
        { frage: 'Welche Folgerungen sind begründet?', richtig: ['Endglieder der Kette sind besonders gefährdet.', 'Eine Wasserprobe allein unterschätzt die Gefahr.'], falsch: ['Das Gift wird in jeder Stufe zum Teil abgebaut.', 'Plankton enthält genauso viel Gift wie das Wasser.'], erkl: 'Schon das Plankton enthält viel mehr als das Wasser, und die Werte steigen von Stufe zu Stufe.', bild: M.gift },
        { art: 'offen', frage: 'Die Kurve der Südhalbkugel schwankt viel schwächer und ihre Jahreszeiten sind vertauscht. Erkläre beides.', muster: 'Auf der Südhalbkugel ist Sommer, wenn auf der Nordhalbkugel Winter ist, deshalb ist dort die Fotosynthese zu anderen Monaten am stärksten. Außerdem gibt es im Süden viel weniger Landfläche in Gebieten mit ausgeprägten Jahreszeiten. Es wachsen dort also weniger Pflanzen, die im Jahr abwechselnd viel und wenig CO₂ binden. Die Schwankung fällt deshalb kleiner aus.', punkte: ['vertauschte Jahreszeiten', 'weniger Landfläche und Vegetation', 'Fotosynthese als Ursache'], bild: M.kohle },
      ] },
  ],
};
