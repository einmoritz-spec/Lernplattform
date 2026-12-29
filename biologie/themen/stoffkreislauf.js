import { aussagen, begriffe } from '../helfer.js';
import { energie } from '../generatoren.js';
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
      'Viele verbundene Nahrungsketten bilden ein **Nahrungsnetz**. Je dichter das Netz, desto eher gleicht es den Ausfall einer Art aus.',
    ] },
    { titel: 'Energie fließt, Stoffe kreisen', teile: [
      { art: 'modul', id: 'nahrungspyramide', titel: 'Nahrungspyramide', text: 'Verändere den Anteil, der weitergegeben wird.' },
      'Auf jeder Stufe geht der größte Teil der Energie als Wärme verloren oder wird für Bewegung und Atmung verbraucht. Als Faustregel gelangen nur etwa **10 Prozent** in die nächste Stufe. Deshalb gibt es wenige große Räuber.',
      { art: 'merke', text: 'Stoffe werden im Kreislauf geführt. Energie fließt hindurch und muss als Licht ständig nachgeliefert werden.' },
    ] },
    { titel: 'Der Kohlenstoffkreislauf', teile: [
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
        A.eine,
      ],
      mittel: [
        energie(1),
        { frage: 'Im Wald sterben fast alle Destruenten. Was geschieht zuerst?', richtig: 'Laub und Totholz häufen sich an, Mineralstoffe werden knapp.', falsch: ['Es gibt sofort keinen Sauerstoff mehr.', 'Die Bäume wachsen schneller.', 'Die Räuber vermehren sich.'] },
        { art: 'zuordnen', frage: 'Welcher Vorgang ist gemeint?', paare: [['Kohlenstoffdioxid wird zu Glucose', 'Fotosynthese'], ['Glucose wird zu Kohlenstoffdioxid', 'Zellatmung'], ['Totes Laub wird zu Mineralstoffen', 'Zersetzung'], ['Kohle wird zu Kohlenstoffdioxid', 'Verbrennung']] },
        A.mehrere,
      ],
      schwer: [
        energie(2),
        { art: 'offen', frage: 'Begründe mit dem Energiefluss, warum eine pflanzliche Ernährung weniger Ackerfläche braucht als eine mit viel Fleisch.', muster: 'Tiere verbrauchen den größten Teil der Futterenergie für Wärme, Bewegung und Atmung. Nur ein kleiner Teil steckt am Ende im Fleisch. Für dieselbe Energie müssen also viel mehr Pflanzen angebaut werden. Einschränkung: Weideland, das nicht als Acker taugt, können Tiere nutzen.' },
        A.berichtige,
      ] },
  ],
};
