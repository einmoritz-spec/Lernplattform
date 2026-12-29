import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
  ['Speicherstoff', 'Nährstoff, den eine Pflanze als Vorrat anlegt'],
  ['Kulturpflanze', 'vom Menschen gezüchtete und angebaute Pflanze'],
  ['Lugolsche Lösung', 'Lösung mit Iod, färbt Stärke blau bis schwarzviolett'],
  ['Fettfleckprobe', 'Nachweis von Fett durch einen bleibenden durchscheinenden Fleck'],
  ['Monokultur', 'Anbau nur einer Pflanzenart auf großer Fläche'],
  ['Auslesezüchtung', 'Vermehren nur der Pflanzen mit den gewünschten Eigenschaften'],
]);
const A = aussagen([
  'Kartoffeln speichern Stärke.',
  'Raps und Sonnenblume speichern Fett.',
  'Lugolsche Lösung färbt Stärke dunkel.',
  'Erbsen und Bohnen enthalten viel Eiweiß.',
  'Weizen stammt von Wildgräsern ab.',
], [
  ['In Obst ist immer viel Stärke.', 'Reife Äpfel enthalten vor allem Zucker. Unreife Äpfel enthalten noch Stärke.'],
  ['Ein Papierfleck beweist Fett.', 'Auch Wasser macht Flecken. Erst nach dem Trocknen sieht man den Unterschied.'],
  ['Ein Wasserfleck auf Papier zeigt Fett an.', 'Ein Wasserfleck trocknet und verschwindet, ein Fettfleck bleibt.'],
  ['Zucker wird mit Lugolscher Lösung blau.', 'Lugolsche Lösung färbt nur Stärke blauschwarz.'],
  ['In einer Monokultur leben besonders viele Tierarten.', 'Weil nur eine Pflanzenart wächst, finden dort wenige Arten Nahrung und Schutz.'],
]);
export default {
  einstieg: 'Warum wir von gespeicherten Nährstoffen leben und wie man sie nachweist.',
  abschnitte: [
    { titel: 'Pflanzen speichern Vorräte', teile: [
      { art: 'tabelle', kopf: ['Speicherstoff', 'Pflanzen', 'Verwendung'], zeilen: [['Stärke', 'Weizen, Mais, Reis, Kartoffel', 'Brot, Nudeln, Papierkleber'], ['Zucker', 'Zuckerrübe, Zuckerrohr', 'Zucker, Bioethanol'], ['Fett (Öl)', 'Raps, Sonnenblume, Olive', 'Speiseöl, Biodiesel'], ['Eiweiß', 'Erbse, Bohne, Soja', 'Nahrung, Tierfutter']] },
      'Die Pflanze legt Vorräte für den Keimling oder den nächsten Austrieb an. Weizen, Mais und Reis liefern einen großen Teil der Nahrungsenergie der Menschheit.',
    ] },
    { titel: 'Vom Wildgras zum Weizen', teile: [
      'Vor über 10 000 Jahren begannen Menschen, Wildgräser anzubauen. Sie säten immer wieder die Körner der besten Pflanzen aus. So entstanden durch **Auslesezüchtung** große Ähren, deren Körner beim Ernten nicht ausfallen.',
    ] },
    { titel: 'Stärke und Fett nachweisen', teile: [
      { art: 'merke', text: 'Iod-Kaliumiodid-Lösung (Lugolsche Lösung) färbt Stärke blau bis schwarzviolett. Fett hinterlässt auf Papier einen durchscheinenden Fleck, der beim Trocknen bleibt.' },
    ] },
    { titel: 'Anbau und Umwelt', teile: [
      'Große Felder mit nur einer Pflanze (**Monokultur**) lassen sich leicht bearbeiten, bieten aber wenigen Tieren Lebensraum. Schädlinge vermehren sich dort schnell. **Pflanzenschutzmittel** sichern die Ernte, können aber auch nützliche Insekten treffen. Fruchtwechsel, Hecken und Blühstreifen helfen, mit weniger Mitteln auszukommen.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'In Obst ist immer viel Stärke.', richtig: 'Reife Äpfel enthalten vor allem Zucker. Unreife Äpfel enthalten noch Stärke.' },
      { art: 'irrtum', falsch: 'Ein Papierfleck beweist Fett.', richtig: 'Auch Wasser macht Flecken. Erst nach dem Trocknen sieht man den Unterschied.' },
    ] },
  ],
  versuche: [
    { titel: 'Stärke und Fett in Lebensmitteln', material: ['Kartoffel', 'Brot', 'Apfel', 'Sonnenblumenkerne', 'Käse', 'Gurke', 'Lugolsche Lösung mit Tropfpipette', 'Filterpapier'], schritte: ['Gib auf jede Probe einen Tropfen Lugolsche Lösung und notiere die Farbe.', 'Reibe von jeder Probe etwas auf Filterpapier, setze daneben einen Tropfen Wasser.', 'Lass das Papier trocknen und halte es gegen das Licht.'], beobachtung: 'Kartoffel und Brot werden blauschwarz. Kerne und Käse hinterlassen einen bleibenden Fleck, der Wasserfleck verschwindet.', auswertung: ['Kartoffel und Brot enthalten Stärke, Sonnenblumenkerne und Käse Fett. Der Wassertropfen ist die Kontrolle.'], sicherheit: 'Schutzbrille tragen, die Lösung macht Flecken. Proben danach nicht essen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Iod-Kaliumiodid-Lösung (Lugolsche Lösung) färbt Stärke blau bis schwarzviolett. Fett hinterlässt auf Papier einen durchscheinenden Fleck, der beim Trocknen bleibt.'] }] },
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
        { art: 'zuordnen', frage: 'Welcher Speicherstoff überwiegt?', paare: [['Weizen', 'Stärke'], ['Raps', 'Fett'], ['Zuckerrübe', 'Zucker'], ['Soja', 'Eiweiß']] },
        { frage: 'Welche Farbe zeigt die Lugolsche Lösung bei Stärke?', richtig: 'blauschwarz', falsch: ['grün', 'ziegelrot', 'farblos'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Fleck auf dem Filterpapier ist nach dem Trocknen verschwunden. Was bedeutet das?', richtig: 'Die Probe enthielt Wasser, aber kaum Fett.', falsch: ['Die Probe enthielt viel Fett.', 'Die Probe enthielt Stärke.', 'Der Versuch ist misslungen.'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Iodlösung weist {Stärke} nach. Ein Feld mit nur einer Pflanzenart nennt man {Monokultur}.', dazu: [] },
        { frage: 'Was verringert den Einsatz von Pflanzenschutzmitteln?', richtig: ['Fruchtwechsel', 'Hecken für Nützlinge'], falsch: ['jedes Jahr dieselbe Pflanze', 'größere Felder ohne Ränder'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: '100 g Rapssamen enthalten etwa 40 g Öl. Wie viel Kilogramm Öl stecken in 250 kg Rapssamen?', wert: 100, einheit: 'kg', tol: 0.001, weg: ['40 % von 250 kg sind 100 kg.'] },
        { art: 'offen', frage: 'Auf Feldern kann man Raps für Biodiesel oder Weizen für Brot anbauen. Nenne je ein Argument und bewerte.', muster: 'Für Biodiesel: Raps ist nachwachsend und ersetzt einen Teil des Erdöls. Dagegen: Die Fläche fehlt für Nahrung, Dünger und Pflanzenschutz belasten die Umwelt, und die Spritmenge je Fläche ist gering. Für Weizen: Er ernährt Menschen direkt. Eine Bewertung nennt das Kriterium, zum Beispiel Ernährung geht vor.' },
        A.berichtige,
      ] },
  ],
};
