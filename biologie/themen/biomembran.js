import { aussagen, begriffe } from '../helfer.js';
import * as S from '../schemata.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Die Aufnahme eines Stoffes steigt mit der Konzentration erst an und bleibt dann konstant. Zugabe eines ATP-Hemmstoffs ändert nichts. Welcher Transport?', richtig: 'erleichterte Diffusion über Carrier', falsch: ['einfache Diffusion', 'primär aktiver Transport', 'Endocytose'] },
        { art: 'zahl', frage: 'Eine Natrium-Kalium-Pumpe spaltet 100 ATP pro Sekunde. Wie viele Natrium-Ionen befördert sie pro Minute nach außen?', wert: 18000, einheit: 'Ionen', tol: 0.001, weg: ['Je ATP 3 Na⁺: 100 · 3 = 300 pro Sekunde', '300 · 60 = 18 000'] },
        { frage: 'Warum können fettlösliche Stoffe wie Alkohol schnell ins Gehirn gelangen?', richtig: 'Sie lösen sich in der Lipidschicht und diffundieren hindurch.', falsch: ['Sie werden aktiv gepumpt.', 'Sie zerstören alle Membranen.', 'Sie passen in jeden Ionenkanal.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Stoffwechselgift stoppt die ATP-Bildung in Darmzellen. Erkläre, warum auch die Glucoseaufnahme zusammenbricht, obwohl der Symporter selbst kein ATP spaltet.', muster: 'Der Symporter nutzt das Gefälle von Na⁺. Dieses Gefälle hält die Natrium-Kalium-Pumpe unter ATP-Verbrauch aufrecht. Ohne ATP gleicht es sich aus, und die treibende Kraft fehlt. Das ist sekundär aktiver Transport.' },
        { art: 'offen', frage: 'Plane ein Experiment, mit dem du entscheidest, ob ein Farbstoff aktiv oder passiv in Hefezellen gelangt.', muster: 'Hypothese: Der Farbstoff wird aktiv aufgenommen. Zwei gleiche Ansätze mit Hefe und Farbstoff, einer mit einem Hemmstoff der ATP-Bildung oder mit abgekochter Hefe. Konstant: Temperatur, Zeit, Konzentrationen. Gemessen wird die Farbe in den Zellen. Nimmt nur der ungehemmte Ansatz gegen das Gefälle auf, spricht das für aktiven Transport.', punkte: ['Hypothese', 'Kontrollansatz', 'konstante Größen', 'erwartetes Ergebnis'] },
        A.berichtige,
      ] },
  ],
};
