import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { summation } from '../generatoren.js';
const B = begriffe([
  ['Transmitter', 'Botenstoff, der ein Signal über den synaptischen Spalt überträgt'],
  ['synaptischer Spalt', 'schmaler Raum zwischen zwei Zellen an der Synapse'],
  ['EPSP', 'erregendes postsynaptisches Potenzial'],
  ['IPSP', 'hemmendes postsynaptisches Potenzial'],
  ['räumliche Summation', 'Verrechnung gleichzeitiger Signale mehrerer Synapsen'],
  ['zeitliche Summation', 'Verrechnung schnell aufeinanderfolgender Signale einer Synapse'],
  ['Acetylcholinesterase', 'Enzym, das Acetylcholin im Spalt spaltet'],
  ['Rezeptor', 'Protein, an das ein Botenstoff bindet'],
]);
const A = aussagen([
  'Calcium-Ionen lösen die Freisetzung des Transmitters aus.',
  'An einer chemischen Synapse läuft das Signal nur in eine Richtung.',
  'IPSP erschweren die Bildung eines Aktionspotenzials.',
  'Curare verhindert die Erregung des Muskels.',
  'Postsynaptische Potenziale können verschieden hoch sein.',
], [
  ['Der elektrische Funke springt über den Spalt.', 'Ein Botenstoff diffundiert hinüber. Erst an der nächsten Zelle entsteht wieder ein elektrisches Signal.'],
  ['Der Transmitter wandert in die nächste Zelle hinein.', 'Er bindet außen am Rezeptor. In die Zelle strömen Ionen.'],
  ['Eine hemmende Synapse gibt keinen Transmitter ab.', 'Sie gibt Transmitter wie GABA ab, der die nächste Zelle hyperpolarisiert.'],
  ['EPSP folgen dem Alles-oder-nichts-Gesetz.', 'Sie sind abgestuft. Das Alles-oder-nichts-Gesetz gilt für Aktionspotenziale.'],
]);
export default {
  einstieg: 'Im Gehirn gibt es weit über hundert Billionen Synapsen. An jeder wird Strom in Chemie und wieder in Strom übersetzt.',
  abschnitte: [
    { titel: 'Ablauf an der Synapse', teile: [
      bild('synapse'),
      { art: 'liste', nummern: true, punkte: ['Ein Aktionspotenzial erreicht das **Endknöpfchen**.', 'Spannungsgesteuerte **Calciumkanäle** öffnen, Ca²⁺ strömt ein.', 'Vesikel verschmelzen mit der Membran und geben **Transmitter** in den Spalt ab.', 'Der Transmitter diffundiert zur **postsynaptischen Membran** und bindet an Rezeptoren.', 'Ionenkanäle öffnen, es entsteht ein postsynaptisches Potenzial.', 'Der Transmitter wird abgebaut oder wieder aufgenommen, das Signal endet.'] },
    ] },
    { titel: 'Die neuromuskuläre Synapse', teile: [
      bild('endplatte', 'Motorische Endplatte'),
      'Transmitter ist **Acetylcholin**. Es öffnet Na⁺-Kanäle, ein Endplattenpotenzial entsteht und die Muskelfaser zieht sich zusammen. Das Enzym **Acetylcholinesterase** spaltet Acetylcholin in Acetat und Cholin.',
    ] },
    { titel: 'Erregend oder hemmend', teile: [
      { art: 'tabelle', kopf: ['Erregende Synapse', 'Hemmende Synapse'], zeilen: [['Na⁺ strömt ein', 'Cl⁻ strömt ein oder K⁺ aus'], ['**EPSP**: Depolarisation', '**IPSP**: Hyperpolarisation'], ['Glutamat, Acetylcholin am Muskel', 'GABA, Glycin']] },
      'Postsynaptische Potenziale sind **abgestuft** und werden mit der Entfernung schwächer. Am Axonhügel werden sie verrechnet (**Summation**, erhöhtes Niveau). **Räumlich:** Signale mehrerer Synapsen treffen zusammen. **Zeitlich:** Signale einer Synapse folgen rasch aufeinander.',
      { art: 'modul', id: 'verrechnung', titel: 'Verrechnung am Axonhügel', text: 'Schalte Synapsen ein und erreiche die Schwelle.' },
      { art: 'merke', text: 'Ob ein Aktionspotenzial entsteht, entscheidet die Summe aller EPSP und IPSP am Axonhügel.' },
    ] },
    { titel: 'Gifte, Medikamente, Drogen', teile: [
      { art: 'tabelle', kopf: ['Stoff', 'Angriffsort', 'Wirkung'], zeilen: [['Curare', 'blockiert Acetylcholinrezeptoren', 'schlaffe Lähmung'], ['Botulinumtoxin', 'verhindert Freisetzung von Acetylcholin', 'schlaffe Lähmung'], ['Alkylphosphate (E 605, Sarin)', 'hemmen Acetylcholinesterase', 'Krämpfe, Atemlähmung'], ['Nikotin', 'aktiviert Acetylcholinrezeptoren', 'erregend, macht abhängig'], ['Benzodiazepine', 'verstärken GABA-Wirkung', 'beruhigend, Suchtgefahr']] },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Der elektrische Funke springt über den Spalt.', richtig: 'Ein Botenstoff diffundiert hinüber. Erst an der nächsten Zelle entsteht wieder ein elektrisches Signal.' },
      { art: 'irrtum', falsch: 'Der Transmitter wandert in die nächste Zelle hinein.', richtig: 'Er bindet außen am Rezeptor. In die Zelle strömen Ionen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Ob ein Aktionspotenzial entsteht, entscheidet die Summe aller EPSP und IPSP am Axonhügel.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe und Bilder', text: 'Fachwörter kennen und Abbildungen beschriften.',
      leicht: [
        besch('synapse', 4),
        besch('endplatte', 4),
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        besch('synapse'),
        besch('endplatte'),
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        besch('synapse', 9, 3),
        besch('endplatte', 9, 3),
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne die Vorgänge.', folge: ['Aktionspotenzial am Endknöpfchen', 'Calcium strömt ein', 'Transmitter wird freigesetzt', 'Transmitter bindet an Rezeptoren', 'Ionenkanäle öffnen', 'postsynaptisches Potenzial'] },
        { art: 'sortieren', frage: 'Erregend oder hemmend?', gruppen: { erregend: ['Na⁺-Einstrom', 'EPSP'], hemmend: ['Cl⁻-Einstrom', 'IPSP', 'GABA'] } },
        A.eine,
      ],
      mittel: [
        summation(1),
        { frage: 'Ein Bauer vergiftet sich mit einem Hemmstoff der Acetylcholinesterase und bekommt Krämpfe. Warum?', richtig: 'Acetylcholin bleibt im Spalt und erregt den Muskel dauernd.', falsch: ['Es wird kein Acetylcholin freigesetzt.', 'Die Rezeptoren sind blockiert.', 'Calcium fehlt im Muskel.'] },
        { frage: 'Bei der Krankheit Myasthenia gravis zerstören Antikörper Acetylcholinrezeptoren. Welches Mittel hilft?', richtig: 'ein schwacher Hemmstoff der Acetylcholinesterase', falsch: ['Curare', 'Botulinumtoxin', 'ein Calciumfänger'] },
        { art: 'zuordnen', frage: 'Wo greift der Stoff an?', paare: [['Botulinumtoxin', 'Freisetzung des Transmitters'], ['Curare', 'Rezeptor'], ['Sarin', 'Abbau im Spalt'], ['Tetrodotoxin', 'Natriumkanäle des Axons']] },
        A.mehrere,
      ],
      schwer: [
        summation(2),
        { art: 'offen', frage: 'Das Gift der Schwarzen Witwe lässt massenhaft Vesikel mit der Membran verschmelzen. Beschreibe und begründe, was an einem einzelnen Nerv-Muskel-Präparat nacheinander geschieht.', muster: 'Zuerst wird sehr viel Acetylcholin frei, die Muskeln verkrampfen. Danach sind die Vesikel geleert und werden nicht schnell genug aufgefüllt. Neue Aktionspotenziale setzen keinen Transmitter mehr frei, es folgt eine schlaffe Lähmung.' },
        { art: 'offen', frage: 'Atropin blockiert bestimmte Acetylcholinrezeptoren. Warum wird es bei Vergiftungen mit Alkylphosphaten gegeben, und worin liegt die Gefahr?', muster: 'Das Gift hemmt den Abbau, deshalb ist zu viel Acetylcholin im Spalt. Atropin konkurriert um die Rezeptoren und mindert die Übererregung an Herz und Drüsen. Zu viel Atropin blockiert selbst die Übertragung, mit Herzrasen und Verwirrung. Es wirkt außerdem nicht an der Skelettmuskulatur.' },
        A.berichtige,
      ] },
  ],
};
