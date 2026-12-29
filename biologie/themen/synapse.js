import { aussagen, begriffe, besch, bild } from '../helfer.js';
import { summation } from '../generatoren.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  calcium: linien({ titel: 'Endplattenpotenzial bei verschiedenem Ca²⁺ außen', modell: true, x: 'Ca²⁺ außen in mmol/l', y: 'Höhe des Potenzials in mV', reihen: [['Muskelfaser', [[0, 0], [0.25, 1], [0.5, 5], [1, 18], [1.5, 30], [2, 38]]]] }),
  mittel: tabelle({ titel: 'Muskelreaktion nach Zugabe von Stoffen', modell: true, kopf: ['Stoff', 'Nerv gereizt', 'Acetylcholin zugegeben'], zeilen: [['keiner', 'zuckt', 'zuckt'], ['P', 'keine Reaktion', 'zuckt'], ['Q', 'keine Reaktion', 'keine Reaktion'], ['R', 'zuckt lange', 'zuckt lange']] }),
};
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
        { frage: 'Welcher Transmitter wirkt an der motorischen Endplatte?', richtig: 'Acetylcholin', falsch: ['Glutamat', 'GABA', 'Glycin'], erkl: 'Am Skelettmuskel öffnet Acetylcholin Na⁺-Kanäle.' },
        { art: 'zuordnen', frage: 'Ordne die Begriffe richtig zu.', paare: [['EPSP', 'Depolarisation'], ['IPSP', 'Hyperpolarisation'], ['Acetylcholinesterase', 'spaltet Acetylcholin'], ['Vesikel', 'speichern den Transmitter']] },
        { frage: 'Welche Aussagen zur Summation treffen zu?', richtig: ['Räumlich wirken mehrere Synapsen gleichzeitig.', 'Zeitlich folgen Signale einer Synapse rasch.'], falsch: ['Verrechnet werden nur Aktionspotenziale.', 'Die Verrechnung erfolgt im Endknöpfchen.'], erkl: 'Am Axonhügel werden abgestufte postsynaptische Potenziale verrechnet.' },
        A.eine,
      ],
      mittel: [
        summation(1),
        { frage: 'Ein Bauer vergiftet sich mit einem Hemmstoff der Acetylcholinesterase und bekommt Krämpfe. Warum?', richtig: 'Acetylcholin bleibt im Spalt und erregt den Muskel dauernd.', falsch: ['Es wird kein Acetylcholin freigesetzt.', 'Die Rezeptoren sind blockiert.', 'Calcium fehlt im Muskel.'] },
        { frage: 'Bei der Krankheit Myasthenia gravis zerstören Antikörper Acetylcholinrezeptoren. Welches Mittel hilft?', richtig: 'ein schwacher Hemmstoff der Acetylcholinesterase', falsch: ['Curare', 'Botulinumtoxin', 'ein Calciumfänger'] },
        { art: 'zuordnen', frage: 'Wo greift der Stoff an?', paare: [['Botulinumtoxin', 'Freisetzung des Transmitters'], ['Curare', 'Rezeptor'], ['Sarin', 'Abbau im Spalt'], ['Tetrodotoxin', 'Natriumkanäle des Axons']] },
        { art: 'zahl', frage: 'Ruhepotenzial −70 mV, Schwelle −50 mV. Jedes EPSP hebt um 6 mV, jedes IPSP senkt um 4 mV. Wie viele gleichzeitige EPSP sind bei 2 IPSP mindestens nötig? Rechne einfach additiv.', wert: 5, einheit: 'EPSP', tol: 0.001, weg: ['Nötig sind 20 mV Anstieg und 8 mV Ausgleich, zusammen 28 mV.', '28 : 6 ≈ 4,7, also 5 EPSP'] },
        { frage: 'Ein Medikament verhindert, dass ein Transmitter wieder in das Endknöpfchen aufgenommen wird. Was folgt?', richtig: 'Der Transmitter wirkt länger auf die Rezeptoren im Spalt.', falsch: ['Der Transmitter wird gar nicht mehr aus den Vesikeln frei.', 'Die Rezeptoren der nächsten Zelle werden sofort zerstört.', 'Das Aktionspotenzial läuft nun rückwärts über den Spalt.'], erkl: 'Ohne Wiederaufnahme bleibt der Transmitter länger im synaptischen Spalt.' },
        { frage: 'Ein Beruhigungsmittel verstärkt an einer Synapse den Einstrom von Cl⁻ durch GABA. Wie wirkt das auf die Zelle?', richtig: 'Sie wird schwerer erregbar, weil die IPSP stärker ausfallen.', falsch: ['Sie wird leichter erregbar, weil die EPSP stärker ausfallen.', 'Sie bildet höhere Aktionspotenziale bei jeder Erregung.', 'Sie gibt keinen eigenen Transmitter mehr ab, weil Ca²⁺ fehlt.'], erkl: 'Der Einstrom negativer Ionen hyperpolarisiert oder stabilisiert die Membran unterhalb der Schwelle.' },
        A.mehrere,
      ],
      schwer: [
        summation(2),
        { art: 'offen', frage: 'Das Gift der Schwarzen Witwe lässt massenhaft Vesikel mit der Membran verschmelzen. Beschreibe und begründe, was an einem einzelnen Nerv-Muskel-Präparat nacheinander geschieht.', muster: 'Zuerst wird sehr viel Acetylcholin frei, die Muskeln verkrampfen. Danach sind die Vesikel geleert und werden nicht schnell genug aufgefüllt. Neue Aktionspotenziale setzen keinen Transmitter mehr frei, es folgt eine schlaffe Lähmung.' },
        { art: 'offen', frage: 'Atropin blockiert bestimmte Acetylcholinrezeptoren. Warum wird es bei Vergiftungen mit Alkylphosphaten gegeben, und worin liegt die Gefahr?', muster: 'Das Gift hemmt den Abbau, deshalb ist zu viel Acetylcholin im Spalt. Atropin konkurriert um die Rezeptoren und mindert die Übererregung an Herz und Drüsen. Zu viel Atropin blockiert selbst die Übertragung, mit Herzrasen und Verwirrung. Es wirkt außerdem nicht an der Skelettmuskulatur.' },
        { frage: 'Warum läuft die Übertragung an einer chemischen Synapse nur in eine Richtung?', richtig: 'Vesikel liegen nur vor, Rezeptoren nur hinter dem Spalt.', falsch: ['Der Spalt ist zu eng, um Ionen in die Gegenrichtung zu lassen.', 'Die nachgeschaltete Zelle ist nach jedem Signal dauerhaft refraktär.', 'Der Transmitter wird durch eine Spannung in eine Richtung gezogen.'], erkl: 'Die Freisetzung und der Empfang sind auf verschiedene Membranen verteilt, der Transmitter diffundiert nur.' },
        { frage: 'Strychnin blockiert Rezeptoren für den hemmenden Transmitter Glycin im Rückenmark. Welche Folgen erwartest du?', richtig: ['Hemmende Signale an Motoneuronen fallen weg.', 'Schon schwache Reize können Krämpfe auslösen.'], falsch: ['Die Muskeln werden durch stärkere IPSP schlaff.', 'Die Motoneuronen bilden höhere Aktionspotenziale.'], erkl: 'Fehlt die Hemmung, überwiegen die erregenden Signale und die Muskeln werden übermäßig angesteuert.' },
        { art: 'offen', frage: 'Ein Froschherz schlägt in Lösung. Reizt man seinen hemmenden Nerv und gibt die Lösung zu einem zweiten Herzen ohne Nerv, schlägt auch dieses langsamer. Deute den Versuch.', muster: 'Der gereizte Nerv gibt einen Stoff in die Lösung ab. Dieser Stoff überträgt die hemmende Wirkung auch ohne Nerv auf das zweite Herz. Die Übertragung erfolgt also chemisch durch einen Transmitter und nicht nur elektrisch. Als Kontrolle gibt man Lösung eines ungereizten Herzens zu.', punkte: ['Stoff wird freigesetzt', 'Wirkung ohne Nerv', 'chemische Übertragung', 'Kontrolle'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Wie hoch ist das Endplattenpotenzial bei 1 mmol/l Ca²⁺ außen?', wert: 18, einheit: 'mV', tol: 0.0556, weg: ['Bei 1 mmol/l liegt der Punkt bei 18 mV.'], bild: M.calcium },
        { frage: 'Was misst man ohne Ca²⁺ in der Außenlösung?', richtig: 'kein Endplattenpotenzial', falsch: ['ein maximales Potenzial', 'ein Potenzial von 18 mV', 'ein dauerhaftes Potenzial'], erkl: 'Die Kurve beginnt bei 0 mmol/l mit 0 mV.', bild: M.calcium },
        { frage: 'Bei welchem Stoff zuckt der Muskel nach Nervenreizung ungewöhnlich lange?', richtig: 'bei Stoff R', falsch: ['bei Stoff P', 'bei Stoff Q', 'ohne jeden Stoff'], erkl: 'In der Zeile R steht „zuckt lange“.', bild: M.mittel },
      ],
      mittel: [
        { frage: 'Warum wird das Potenzial mit steigendem Ca²⁺ außen größer?', richtig: 'Mehr Ca²⁺ strömt ein, mehr Vesikel geben Acetylcholin ab.', falsch: ['Mehr Ca²⁺ strömt in den Muskel und ersetzt dort das Na⁺.', 'Mehr Ca²⁺ bindet an die Rezeptoren und ersetzt Acetylcholin.', 'Mehr Ca²⁺ hemmt das Enzym, das Acetylcholin spaltet.'], erkl: 'Der Ca²⁺-Einstrom in das Endknöpfchen löst die Verschmelzung der Vesikel aus.', bild: M.calcium },
        { art: 'zuordnen', frage: 'Ordne jedem Stoff seine wahrscheinliche Wirkung zu.', paare: [['Stoff P', 'verhindert die Transmitterfreisetzung'], ['Stoff Q', 'blockiert die Rezeptoren'], ['Stoff R', 'hemmt die Acetylcholinesterase']], bild: M.mittel },
        { frage: 'Welcher Stoff wirkt am ehesten wie Curare?', richtig: 'Stoff Q', falsch: ['Stoff P', 'Stoff R', 'keiner der drei'], erkl: 'Curare blockiert die Rezeptoren, deshalb wirkt auch zugegebenes Acetylcholin nicht.', bild: M.mittel },
      ],
      schwer: [
        { art: 'offen', frage: 'Erläutere, was die Kurve über die Rolle von Ca²⁺ zeigt und warum das Endplattenpotenzial nicht dem Alles-oder-nichts-Gesetz folgt.', muster: 'Ohne Ca²⁺ außen gibt es kein Potenzial, Ca²⁺ ist also für die Übertragung nötig. Mit mehr Ca²⁺ werden mehr Vesikel entleert und mehr Rezeptorkanäle geöffnet. Das Potenzial wächst stufenweise mit der Transmittermenge. Es ist also abgestuft.', punkte: ['Ca²⁺ nötig', 'mehr Vesikel', 'mehr offene Rezeptorkanäle', 'abgestuftes Potenzial'], bild: M.calcium },
        { frage: 'Warum wird Acetylcholin im Versuch zusätzlich direkt auf den Muskel gegeben?', richtig: 'So erkennt man, ob ein Stoff vor oder nach dem Spalt wirkt.', falsch: ['So prüft man, ob der Nerv überhaupt Aktionspotenziale leitet.', 'So ersetzt man die Kontrolle ganz ohne zugegebene Stoffe.', 'So misst man, wie viele Vesikel im Endknöpfchen gespeichert sind.'], erkl: 'Reagiert der Muskel noch auf Acetylcholin, liegt der Angriffsort vor den Rezeptoren.', bild: M.mittel },
        { frage: 'Welche Schlüsse zu Stoff P lassen die Ergebnisse zu?', richtig: ['Die Rezeptoren der Muskelfaser sind funktionsfähig.', 'Der Angriffsort liegt vermutlich beim sendenden Neuron.'], falsch: ['Die Muskelfaser kann sich nicht mehr zusammenziehen.', 'Die Acetylcholinesterase ist sicher blockiert.'], erkl: 'Zugegebenes Acetylcholin wirkt normal, nur die Reizung über den Nerv bleibt erfolglos.', bild: M.mittel },
      ] },
  ],
};
