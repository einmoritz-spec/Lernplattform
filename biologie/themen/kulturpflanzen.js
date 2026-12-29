import { aussagen, begriffe, bild } from '../helfer.js';
import { tabelle } from '../diagramm.js';
const M = {
  proben: tabelle({ titel: 'Vier unbekannte Proben', modell: true, kopf: ['Probe', 'Lugolsche Lösung', 'Fleck trocken'], zeilen: [['A', 'blauschwarz', 'verschwindet'], ['B', 'gelbbraun', 'bleibt'], ['C', 'gelbbraun', 'verschwindet'], ['D', 'blauschwarz', 'bleibt']] }),
};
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
      bild('raps', 'Raps speichert Öl in seinen Samen. Daraus werden Speiseöl und Biodiesel.'),
      { art: 'tabelle', kopf: ['Speicherstoff', 'Pflanzen', 'Verwendung'], zeilen: [['Stärke', 'Weizen, Mais, Reis, Kartoffel', 'Brot, Nudeln, Papierkleber'], ['Zucker', 'Zuckerrübe, Zuckerrohr', 'Zucker, Bioethanol'], ['Fett (Öl)', 'Raps, Sonnenblume, Olive', 'Speiseöl, Biodiesel'], ['Eiweiß', 'Erbse, Bohne, Soja', 'Nahrung, Tierfutter']] },
      'Die Pflanze legt Vorräte für den Keimling oder den nächsten Austrieb an. Weizen, Mais und Reis liefern einen großen Teil der Nahrungsenergie der Menschheit.',
    ] },
    { titel: 'Vom Wildgras zum Weizen', teile: [
      'Vor über 10 000 Jahren begannen Menschen, Wildgräser anzubauen. Sie säten immer wieder die Körner der besten Pflanzen aus. So entstanden durch **Auslesezüchtung** große Ähren, deren Körner beim Ernten nicht ausfallen.',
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
        { frage: 'Aus welcher Pflanze gewinnt man in Deutschland vor allem Zucker?', richtig: 'Zuckerrübe', falsch: ['Sonnenblume', 'Weizen', 'Sojabohne'], erkl: 'Die Zuckerrübe speichert viel Zucker in ihrem verdickten unteren Teil.' },
        { frage: 'Welche Pflanzen nutzt man vor allem, um Speiseöl zu gewinnen?', richtig: ['Raps', 'Olive'], falsch: ['Reis', 'Kartoffel'], erkl: 'Raps und Olive speichern Fett, Reis und Kartoffel vor allem Stärke.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Weizen wurde aus {Wildgräsern} gezüchtet. Stärke färbt sich mit Lugolscher Lösung {blauschwarz|blau|schwarzviolett}.', dazu: ['Waldbäumen', 'ziegelrot'] },
        { frage: 'Welche Probe enthält Stärke, aber kaum Fett?', richtig: 'Probe A', falsch: ['Probe B', 'Probe C', 'Probe D'], erkl: 'Die blauschwarze Farbe zeigt Stärke, der verschwundene Fleck spricht gegen viel Fett.', bild: M.proben },
        A.eine,
      ],
      mittel: [
        { frage: 'Ein Fleck auf dem Filterpapier ist nach dem Trocknen verschwunden. Was bedeutet das?', richtig: 'Die Probe enthielt Wasser, aber kaum Fett.', falsch: ['Die Probe enthielt viel Fett.', 'Die Probe enthielt Stärke.', 'Der Versuch ist misslungen.'] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Iodlösung weist {Stärke} nach. Ein Feld mit nur einer Pflanzenart nennt man {Monokultur}.', dazu: [] },
        { frage: 'Was verringert den Einsatz von Pflanzenschutzmitteln?', richtig: ['Fruchtwechsel', 'Hecken für Nützlinge'], falsch: ['jedes Jahr dieselbe Pflanze', 'größere Felder ohne Ränder'] },
        { frage: 'Du reibst eine Walnuss auf Papier. Wie prüfst du richtig, ob der Fleck von Fett stammt?', richtig: 'Papier trocknen lassen und gegen das Licht halten', falsch: ['sofort gegen das Licht halten und Farbe ansehen', 'Iodlösung auf das Papier tropfen und abwarten', 'das Papier in Wasser legen und wieder wiegen'], erkl: 'Ein Wasserfleck verschwindet beim Trocknen, ein Fettfleck bleibt durchscheinend.' },
        { art: 'reihenfolge', frage: 'Ordne die Schritte der Auslesezüchtung.', folge: ['viele Pflanzen anbauen und vergleichen', 'Pflanzen mit den größten Körnern auswählen', 'deren Körner im nächsten Jahr aussäen', 'über viele Jahre wieder auswählen'] },
        { art: 'zuordnen', frage: 'Welche Maßnahme hat welchen Nutzen?', paare: [['Blühstreifen', 'Nahrung für Bestäuber'], ['Fruchtwechsel', 'Schädlinge finden schlechter ihre Pflanze'], ['Hecke', 'Versteck und Brutplatz für Nützlinge']] },
        { frage: 'Welche Probe könnten zerdrückte Rapssamen sein?', richtig: 'Probe B', falsch: ['Probe A', 'Probe C', 'Probe D'], erkl: 'Rapssamen speichern vor allem Fett und kaum Stärke.', bild: M.proben },
        A.mehrere,
      ],
      schwer: [
        { art: 'zahl', frage: '100 g Rapssamen enthalten etwa 40 g Öl. Wie viel Kilogramm Öl stecken in 250 kg Rapssamen?', wert: 100, einheit: 'kg', tol: 0.001, weg: ['40 % von 250 kg sind 100 kg.'] },
        { art: 'offen', frage: 'Auf Feldern kann man Raps für Biodiesel oder Weizen für Brot anbauen. Nenne je ein Argument und bewerte.', muster: 'Für Biodiesel: Raps ist nachwachsend und ersetzt einen Teil des Erdöls. Dagegen: Die Fläche fehlt für Nahrung, Dünger und Pflanzenschutz belasten die Umwelt, und die Spritmenge je Fläche ist gering. Für Weizen: Er ernährt Menschen direkt. Eine Bewertung nennt das Kriterium, zum Beispiel Ernährung geht vor.' },
        { art: 'zahl', frage: 'In 100 g Weizenmehl sind etwa 70 g Stärke. Ein Brötchen enthält 40 g Mehl. Wie viel Gramm Stärke stecken in 5 Brötchen?', wert: 140, einheit: 'g', tol: 0.001, weg: ['40 g Mehl enthalten 28 g Stärke', '5 mal 28 g sind 140 g'] },
        { frage: 'Ein Bauer baut fünf Jahre lang auf demselben großen Feld nur Mais an. Welche Folgen sind zu befürchten?', richtig: ['Schädlinge des Mais vermehren sich stark.', 'Dem Boden werden einseitig Mineralstoffe entzogen.'], falsch: ['Es stellen sich immer mehr verschiedene Tierarten ein.', 'Der Mais braucht nach und nach keinen Dünger mehr.'], erkl: 'Dieselbe Pflanze bietet ihren Schädlingen jedes Jahr Nahrung und verbraucht immer die gleichen Stoffe.' },
        { art: 'offen', frage: 'Sophie will zeigen, dass in einer Banane beim Reifen aus Stärke Zucker wird. Plane einen Versuch mit Vergleich und nenne das erwartete Ergebnis.', muster: 'Man nimmt eine grüne und eine reife, braun gefleckte Banane derselben Sorte. Auf gleich große Scheiben gibt man jeweils gleich viel Lugolsche Lösung. Die grüne Scheibe sollte sich stark blauschwarz färben, die reife deutlich schwächer. Das zeigt, dass die Stärke abnimmt. Zum Nachweis von Zucker bräuchte man noch einen eigenen Test.', punkte: ['Vergleich grün und reif', 'Lugolsche Lösung', 'erwartete Färbung', 'Grenze des Nachweises'] },
        { frage: 'Mara sagt: „Probe C enthält gar keine Speicherstoffe.“ Warum ist das voreilig?', richtig: 'Zucker und Eiweiß wurden nicht geprüft.', falsch: ['Die Iodlösung färbt auch Fett gelbbraun.', 'Ein verschwundener Fleck beweist viel Fett.', 'Stärke zeigt sich erst nach dem Trocknen.'], erkl: 'Die beiden Tests erfassen nur Stärke und Fett.', bild: M.proben },
        A.berichtige,
      ] },
  ],
};
