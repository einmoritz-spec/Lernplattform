import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  aufn: linien({ titel: 'Aufnahme zweier Stoffe in Zellen', modell: true, x: 'Konzentration außen in mmol/l', y: 'Aufnahme in nmol pro min', reihen: [['Stoff X', [[0, 0], [2, 20], [4, 34], [8, 48], [16, 56], [32, 58]]], ['Stoff Y', [[0, 0], [2, 4], [4, 8], [8, 16], [16, 32], [32, 64]]]] }),
  wurzel: tabelle({ titel: 'Kaliumaufnahme von Wurzeln in vier Ansätzen', modell: true, kopf: ['Ansatz', 'Begasung', 'Temperatur', 'Aufnahme'], zeilen: [['A', 'Luft', '20 °C', '100 %'], ['B', 'Stickstoff', '20 °C', '22 %'], ['C', 'Luft', '5 °C', '30 %'], ['D', 'Luft und Atmungsgift', '20 °C', '12 %']] }),
};
const B = begriffe([
  ['Phospholipid', 'Molekül mit hydrophilem Kopf und zwei hydrophoben Schwänzen'],
  ['Flüssig-Mosaik-Modell', 'Modell der Membran als bewegliche Lipidschicht mit eingelagerten Proteinen'],
  ['Carrier', 'Transportprotein, das seine Form ändert und Stoffe hindurchschleust'],
  ['aktiver Transport', 'Transport gegen ein Gefälle unter Energieverbrauch'],
  ['Symport', 'gleichzeitiger Transport zweier Stoffe in dieselbe Richtung'],
  ['Antiport', 'gleichzeitiger Transport zweier Stoffe in entgegengesetzte Richtung'],
  ['Endocytose', 'Aufnahme von Stoffen in Vesikeln'],
  ['Exocytose', 'Abgabe von Stoffen aus Vesikeln nach außen'],
  ['Glykokalyx', 'Zuckerketten außen an der Zellmembran'],
]);
const A = aussagen([
  'Sauerstoff diffundiert direkt durch die Lipidschicht.',
  'Carrier zeigen eine Sättigung.',
  'Die Natrium-Kalium-Pumpe verbraucht ATP.',
  'Die Schwänze der Phospholipide sind hydrophob.',
  'Bei der Exocytose verschmilzt ein Vesikel mit der Zellmembran.',
], [
  ['Kanalproteine pumpen Ionen in die Zelle.', 'Durch Kanäle strömen Ionen nur mit ihrem Gefälle. Pumpen sind besondere Carrier, die Energie verbrauchen.'],
  ['Eine Biomembran ist eine starre Wand.', 'Lipide und viele Proteine bewegen sich seitlich, die Membran ist zähflüssig.'],
  ['Erleichterte Diffusion verbraucht ATP.', 'Sie folgt dem Gefälle und braucht nur ein Transportprotein.'],
  ['Ionen gelangen wegen ihrer geringen Größe leicht durch die Lipidschicht.', 'Ihre Ladung und Wasserhülle verhindern das. Sie brauchen Kanäle oder Carrier.'],
]);
export default {
  einstieg: 'Nur sieben bis zehn Nanometer dünn und doch entscheidet sie, was in die Zelle hineindarf.',
  abschnitte: [
    { titel: 'Flüssig-Mosaik-Modell', teile: [
      'Die Biomembran besteht aus einer **Phospholipid-Doppelschicht**. Die wasserliebenden (**hydrophilen**) Köpfe zeigen nach außen, die wasserabweisenden (**hydrophoben**) Schwänze nach innen. Darin schwimmen Proteine wie in einem beweglichen Mosaik (Singer und Nicolson, 1972).',
      { art: 'bild', ...S.membran, unterschrift: 'Schema der Biomembran mit Transportwegen' },
      { art: 'tabelle', kopf: ['Bestandteil', 'Aufgabe'], zeilen: [['Phospholipide', 'Grundgerüst, Barriere für Ionen und polare Stoffe'], ['Cholesterin (Tierzellen)', 'stabilisiert die Beweglichkeit'], ['integrale Proteine', 'Kanäle, Carrier, Rezeptoren'], ['periphere Proteine', 'Anheftung, Signalweitergabe'], ['Glykokalyx (Zuckerketten außen)', 'Zellerkennung, zum Beispiel Blutgruppen']] },
    ] },
    { titel: 'Passiver Transport', teile: [
      { art: 'modul', id: 'transport', titel: 'Wege durch die Membran', text: 'Wähle einen Weg und vergleiche den Verlauf.' },
      'Er folgt dem Konzentrationsgefälle und braucht kein ATP.',
      { art: 'tabelle', kopf: ['Weg', 'Für wen'], zeilen: [['einfache Diffusion', 'kleine unpolare Moleküle wie Sauerstoff, Kohlenstoffdioxid'], ['Kanalproteine', 'Ionen, Wasser (Aquaporine)'], ['Carrier (erleichterte Diffusion)', 'größere polare Stoffe wie Glucose']] },
      'Bei der einfachen Diffusion steigt die Geschwindigkeit gleichmäßig mit dem Gefälle. Carrier zeigen eine **Sättigung**: Sind alle besetzt, geht es nicht schneller.',
    ] },
    { titel: 'Aktiver Transport', teile: [
      'Er läuft gegen das Gefälle und braucht Energie. **Primär aktiv** nutzt ATP direkt, zum Beispiel die **Natrium-Kalium-Pumpe**: 3 Na⁺ hinaus, 2 K⁺ hinein. **Sekundär aktiv** nutzt ein Ionengefälle, das eine Pumpe aufgebaut hat. So gelangt Glucose zusammen mit Na⁺ in die Darmzelle (**Symport**). Läuft der zweite Stoff entgegen, heißt es **Antiport**.',
      { art: 'merke', text: 'Passiv: mit dem Gefälle, ohne ATP. Aktiv: gegen das Gefälle, mit Energie.' },
    ] },
    { titel: 'Membranfluss', teile: [
      'Große Teilchen werden in Vesikel verpackt: **Endocytose** (feste Stoffe: Phagocytose, Flüssigkeit: Pinocytose) und **Exocytose**. Dabei gehen Membranen von ER, Golgi-Apparat und Zellmembran ineinander über.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Kanalproteine pumpen Ionen in die Zelle.', richtig: 'Durch Kanäle strömen Ionen nur mit ihrem Gefälle. Pumpen sind besondere Carrier, die Energie verbrauchen.' },
      { art: 'irrtum', falsch: 'Eine Biomembran ist eine starre Wand.', richtig: 'Lipide und viele Proteine bewegen sich seitlich, die Membran ist zähflüssig.' },
    ] },
  ],
  versuche: [
    { titel: 'Wann verliert Rote Bete ihre Farbe?', frage: 'Wie wirkt Temperatur auf die Durchlässigkeit von Membranen?', material: ['Rote Bete', 'Messer', 'Wasserbad', '6 Reagenzgläser', 'Thermometer', 'destilliertes Wasser'], schritte: ['Schneide sechs gleiche Würfel und spüle sie, bis das Wasser klar bleibt.', 'Gib je einen in Wasser mit 20, 30, 40, 50, 60 und 70 °C.', 'Nimm alle nach 10 Minuten heraus.', 'Vergleiche die Farbe oder miss sie im Fotometer.', 'Plane einen Kontrollansatz.'], beobachtung: 'Bis etwa 40 °C bleibt das Wasser fast farblos, ab 50 bis 60 °C wird es stark rot.', auswertung: ['Der Farbstoff Betanin liegt in der Vakuole. Hitze denaturiert Membranproteine und stört die Lipidschicht, die Membranen werden undicht. Konstante Größen sind Würfelgröße, Zeit und Wassermenge, die Temperatur ist die variable Größe.'], sicherheit: 'Vorsicht mit heißem Wasser.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Passiv: mit dem Gefälle, ohne ATP. Aktiv: gegen das Gefälle, mit Energie.'] }] },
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
        { art: 'sortieren', frage: 'Aktiv oder passiv?', gruppen: { passiv: ['Osmose', 'Sauerstoff in die Zelle', 'Glucose durch Carrier mit dem Gefälle'], aktiv: ['Natrium-Kalium-Pumpe', 'Ionenaufnahme der Wurzel gegen das Gefälle'] } },
        { art: 'zuordnen', frage: 'Wie gelangt der Stoff durch die Membran?', paare: [['Kohlenstoffdioxid', 'einfache Diffusion'], ['Wasser', 'Aquaporin'], ['Bakterium in eine Fresszelle', 'Phagocytose'], ['Hormon in Vesikeln nach außen', 'Exocytose']] },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Die Köpfe der Phospholipide sind {hydrophil}, die Schwänze {hydrophob}.', dazu: ['negativ', 'löslich'] },
        { art: 'sortieren', frage: 'Gelangt der Stoff direkt durch die Lipidschicht oder braucht er ein Transportprotein?', gruppen: { direkt: ['Sauerstoff', 'Kohlenstoffdioxid'], 'mit Transportprotein': ['Natrium-Ionen', 'Glucose', 'Chlorid-Ionen'] } },
        { frage: 'Was befördert die Natrium-Kalium-Pumpe je gespaltenem ATP?', richtig: '3 Na⁺ hinaus und 2 K⁺ hinein', falsch: ['2 Na⁺ hinaus und 3 K⁺ hinein', '3 Na⁺ hinein und 2 K⁺ hinaus', '3 K⁺ hinaus und 2 Na⁺ hinein'], erkl: 'Die Pumpe arbeitet gegen beide Gefälle und bringt Natrium hinaus und Kalium hinein.' },
        { frage: 'Welche Bestandteile gehören zur Zellmembran einer Tierzelle?', richtig: ['Cholesterin', 'Proteine mit Zuckerketten'], falsch: ['Cellulosefasern', 'Stärkekörner'], erkl: 'Cellulose bildet die Zellwand der Pflanzen, Stärke ist ein Speicherstoff und kein Membranbaustein.' },
        A.eine,
      ],
      mittel: [
        { frage: 'Die Aufnahme eines Stoffes steigt mit der Konzentration erst an und bleibt dann konstant. Zugabe eines ATP-Hemmstoffs ändert nichts. Welcher Transport?', richtig: 'erleichterte Diffusion über Carrier', falsch: ['einfache Diffusion', 'primär aktiver Transport', 'Endocytose'] },
        { art: 'zahl', frage: 'Eine Natrium-Kalium-Pumpe spaltet 100 ATP pro Sekunde. Wie viele Natrium-Ionen befördert sie pro Minute nach außen?', wert: 18000, einheit: 'Ionen', tol: 0.001, weg: ['Je ATP 3 Na⁺: 100 · 3 = 300 pro Sekunde', '300 · 60 = 18 000'] },
        { frage: 'Warum können fettlösliche Stoffe wie Alkohol schnell ins Gehirn gelangen?', richtig: 'Sie lösen sich in der Lipidschicht und diffundieren hindurch.', falsch: ['Sie werden aktiv gepumpt.', 'Sie zerstören alle Membranen.', 'Sie passen in jeden Ionenkanal.'] },
        { frage: 'Rote Blutkörperchen werden in destilliertes Wasser gegeben. Was geschieht und warum?', richtig: 'Sie platzen, weil durch Osmose Wasser einströmt.', falsch: ['Sie schrumpfen, weil durch Osmose Wasser ausströmt.', 'Sie bleiben gleich, weil Wasser die Membran nicht passiert.', 'Sie platzen, weil Salze von außen in die Zellen strömen.'], erkl: 'Innen ist die Konzentration gelöster Stoffe höher als außen. Wasser strömt ein, und ohne Zellwand reißt die Membran.' },
        { art: 'zuordnen', frage: 'Welcher Vorgang liegt vor?', paare: [['Fresszelle umschließt ein Bakterium', 'Phagocytose'], ['Zelle nimmt Flüssigkeitströpfchen auf', 'Pinocytose'], ['Drüsenzelle gibt Enzyme ab', 'Exocytose'], ['Niere holt Glucose mit Na⁺ zurück', 'sekundär aktiver Symport']] },
        { art: 'zahl', frage: 'Eine Zelle nimmt in einer Sekunde 600 K⁺ über Natrium-Kalium-Pumpen auf. Wie viele ATP-Moleküle werden dabei gespalten?', wert: 300, einheit: 'Moleküle', tol: 0.001, weg: ['Je ATP gelangen 2 K⁺ hinein.', '600 : 2 = 300'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Stoffwechselgift stoppt die ATP-Bildung in Darmzellen. Erkläre, warum auch die Glucoseaufnahme zusammenbricht, obwohl der Symporter selbst kein ATP spaltet.', muster: 'Der Symporter nutzt das Gefälle von Na⁺. Dieses Gefälle hält die Natrium-Kalium-Pumpe unter ATP-Verbrauch aufrecht. Ohne ATP gleicht es sich aus, und die treibende Kraft fehlt. Das ist sekundär aktiver Transport.' },
        { art: 'offen', frage: 'Plane ein Experiment, mit dem du entscheidest, ob ein Farbstoff aktiv oder passiv in Hefezellen gelangt.', muster: 'Hypothese: Der Farbstoff wird aktiv aufgenommen. Zwei gleiche Ansätze mit Hefe und Farbstoff, einer mit einem Hemmstoff der ATP-Bildung. Konstant: Temperatur, Zeit, Konzentrationen. Gemessen wird die Farbe in den Zellen. Nimmt nur der ungehemmte Ansatz gegen das Gefälle auf, spricht das für aktiven Transport.', punkte: ['Hypothese', 'Kontrollansatz', 'konstante Größen', 'erwartetes Ergebnis'] },
        { frage: 'Ein Austauscher befördert Ca²⁺ aus der Zelle, angetrieben vom Einstrom von Na⁺. Was folgt, wenn die Natrium-Kalium-Pumpe ausfällt?', richtig: 'In der Zelle reichert sich Ca²⁺ an, weil das Na⁺-Gefälle schwindet.', falsch: ['In der Zelle sinkt Ca²⁺, weil der Austauscher nun schneller arbeitet.', 'Nichts ändert sich, weil der Austauscher selbst kein ATP verbraucht.', 'Der Austauscher spaltet nun selbst ATP und pumpt Ca²⁺ wie bisher.'], erkl: 'Der Antiport ist sekundär aktiv. Ohne Pumpe fehlt auf Dauer das Na⁺-Gefälle, das ihn antreibt.' },
        { frage: 'Eine Maus- und eine Menschenzelle werden verschmolzen. Bei 37 °C mischen sich ihre Membranproteine in 40 Minuten, bei 4 °C kaum. Hemmstoffe der ATP- und der Proteinbildung ändern nichts. Welche Schlüsse sind zulässig?', richtig: ['Membranproteine können sich seitlich bewegen.', 'Die Beweglichkeit der Membran hängt von der Temperatur ab.'], falsch: ['Die Proteine werden unter ATP-Verbrauch verschoben.', 'Die Mischung beruht auf neu gebildeten Proteinen.'], erkl: 'Die Hemmstoffe schließen ATP und Neubildung als Ursache aus. Das Ergebnis stützt das Flüssig-Mosaik-Modell.' },
        { art: 'offen', frage: 'Fische in sehr kaltem Wasser haben in ihren Membranen viele ungesättigte Fettsäuren mit Knicken in den Ketten. Erkläre den Vorteil.', muster: 'Bei Kälte bewegen sich die Lipide weniger und die Membran wird zäher. Die Knicke verhindern, dass sich die Fettsäureketten dicht zusammenlagern. So bleibt die Membran auch bei niedriger Temperatur beweglich. Transportproteine und Vesikel können weiter arbeiten.', punkte: ['Kälte macht die Membran zäher', 'Knicke verhindern dichte Packung', 'Funktion der Membranproteine bleibt erhalten'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { frage: 'Welcher Stoff zeigt im Diagramm eine Sättigung?', richtig: 'nur Stoff X', falsch: ['nur Stoff Y', 'beide Stoffe', 'keiner der Stoffe'], erkl: 'Die Kurve von X nähert sich einem Höchstwert, die von Y steigt gleichmäßig weiter.', bild: M.aufn },
        { art: 'zahl', frage: 'Lies ab: Wie groß ist die Aufnahme von Stoff Y bei 16 mmol/l?', wert: 32, einheit: 'nmol pro min', tol: 0.0313, weg: ['Bei 16 mmol/l liegt der Punkt von Y bei 32 nmol pro min.'], bild: M.aufn },
        { frage: 'In welchem Ansatz nehmen die Wurzeln am meisten Kalium auf?', richtig: 'Ansatz A', falsch: ['Ansatz B', 'Ansatz C', 'Ansatz D'], erkl: 'Mit Luft, bei 20 °C und ohne Gift ist die Aufnahme am höchsten.', bild: M.wurzel },
      ],
      mittel: [
        { frage: 'Welche Transportart passt im gemessenen Bereich am besten zu Stoff Y?', richtig: 'einfache Diffusion durch die Lipidschicht', falsch: ['erleichterte Diffusion über wenige Carrier', 'sekundär aktiver Transport im Symport', 'primär aktiver Transport durch eine Pumpe'], erkl: 'Die Aufnahme steigt gleichmäßig mit der Konzentration und zeigt keine Sättigung.', bild: M.aufn },
        { art: 'zahl', frage: 'Welche Aufnahme erwartest du für Stoff Y bei 40 mmol/l, wenn sich der Zusammenhang fortsetzt?', wert: 80, einheit: 'nmol pro min', tol: 0.0125, weg: ['Je 1 mmol/l kommen 2 nmol pro min hinzu.', '40 · 2 = 80'], bild: M.aufn },
        { frage: 'Welche Aussagen lassen sich aus dem Vergleich der Ansätze A und B ableiten?', richtig: ['Die Kaliumaufnahme hängt vom Sauerstoff ab.', 'Die Zellatmung liefert vermutlich Energie für die Aufnahme.'], falsch: ['Kalium diffundiert allein durch die Lipidschicht.', 'Stickstoff löst die Zellmembran der Wurzelzellen auf.'], erkl: 'Ohne Sauerstoff kann weniger ATP gebildet werden, und die Aufnahme sinkt stark. Das spricht für aktiven Transport.', bild: M.wurzel },
      ],
      schwer: [
        { art: 'offen', frage: 'Erläutere den Verlauf der Kurve von Stoff X mit dem Carriermodell.', muster: 'Bei niedriger Konzentration sind viele Carrier frei, deshalb steigt die Aufnahme mit der Konzentration stark. Bei höherer Konzentration sind immer mehr Carrier besetzt, der Anstieg wird flacher. Sind fast alle ständig besetzt, begrenzt die Zahl der Carrier und ihre Arbeitsgeschwindigkeit die Aufnahme.', punkte: ['freie Carrier bei niedriger Konzentration', 'zunehmende Besetzung', 'Sättigung durch begrenzte Carrierzahl'], bild: M.aufn },
        { frage: 'Die Zellen erhalten durch eine gentechnische Veränderung doppelt so viele Carrier für Stoff X. Was erwartest du?', richtig: 'Der Höchstwert der Aufnahme liegt etwa doppelt so hoch.', falsch: ['Der Höchstwert bleibt gleich und wird nur später erreicht.', 'Die Kurve wird zu einer Geraden ohne jeden Höchstwert.', 'Die Aufnahme verdoppelt sich nur bei sehr kleiner Konzentration.'], erkl: 'Bei Sättigung begrenzt die Zahl der Carrier die Aufnahme. Doppelt so viele schleusen etwa doppelt so viel durch.', bild: M.aufn },
        { art: 'offen', frage: 'Eine Schülerin schließt allein aus den Ansätzen A und C, die Kaliumaufnahme sei aktiv. Beurteile diesen Schluss mithilfe der Tabelle.', muster: 'Der Schluss ist allein nicht zulässig, denn Kälte verlangsamt auch passive Vorgänge und macht die Membran zäher. Erst die Ansätze B und D zeigen, dass die Aufnahme von Sauerstoff und Zellatmung abhängt. Das spricht für einen Transport unter ATP-Verbrauch. Zusätzlich sollte man die Konzentrationen innen und außen kennen.', punkte: ['Temperatur wirkt auch auf passiven Transport', 'Ansätze B und D', 'Schluss auf ATP-Abhängigkeit'], bild: M.wurzel },
      ] },
  ],
};
