import { aussagen, begriffe } from '../helfer.js';
import { linien, tabelle } from '../diagramm.js';
const M = {
  kalium: linien({ titel: 'Ruhespannung eines Axons bei verändertem K⁺ außen', modell: true, x: 'K⁺ außen in mmol/l', y: 'Membranspannung in mV', reihen: [['gemessenes Axon', [[2.5, -75], [5, -70], [10, -60], [20, -48], [40, -32], [80, -16], [150, -2]]]] }),
  stoffe: tabelle({ titel: 'Aktionspotenzial eines Axons nach Zugabe von Stoffen', modell: true, kopf: ['Ansatz', 'Spitze', 'Dauer'], zeilen: [['ohne Stoff', '+30 mV', '2 ms'], ['Stoff X', 'keine', 'keine'], ['Stoff Y', '+30 mV', '8 ms']] }),
};
const B = begriffe([
  ['Ruhepotenzial', 'Spannung an der Membran einer nicht erregten Zelle'],
  ['Aktionspotenzial', 'kurze, gleichförmige Umkehr der Membranspannung'],
  ['Depolarisation', 'Verringerung der Spannung durch Einstrom positiver Ionen'],
  ['Repolarisation', 'Rückkehr zum Ruhepotenzial durch Ausstrom von Kalium-Ionen'],
  ['Hyperpolarisation', 'Spannung negativer als das Ruhepotenzial'],
  ['Refraktärzeit', 'Zeit, in der eine Membranstelle nicht oder schwer erregbar ist'],
  ['Schwellenpotenzial', 'Spannung, ab der ein Aktionspotenzial ausgelöst wird'],
  ['Natrium-Kalium-Pumpe', 'Protein, das unter ATP-Verbrauch die Ionengefälle erhält'],
]);
const A = aussagen([
  'In Ruhe ist die Membran vor allem für Kalium-Ionen durchlässig.',
  'Bei der Depolarisation strömen Natrium-Ionen ein.',
  'Die Reizstärke wird durch die Frequenz der Aktionspotenziale codiert.',
  'Ein unterschwelliger Reiz löst kein Aktionspotenzial aus.',
  'Die Natrium-Kalium-Pumpe verbraucht ATP.',
], [
  ['Die Natrium-Kalium-Pumpe erzeugt die Repolarisation.', 'Die Repolarisation beruht auf dem Ausstrom von K⁺ durch Kanäle. Die Pumpe erhält nur langfristig die Gefälle.'],
  ['Bei einem Aktionspotenzial tauschen alle Natrium- und Kalium-Ionen die Seite.', 'Nur ein winziger Bruchteil wandert. Die Konzentrationen ändern sich kaum.'],
  ['Ein stärkerer Reiz führt zu einem höheren Aktionspotenzial.', 'Nach dem Alles-oder-nichts-Gesetz bleibt die Höhe gleich, die Frequenz steigt.'],
  ['Das Ruhepotenzial entsteht, weil Natrium-Ionen ausströmen.', 'Es beruht vor allem auf Kalium-Ionen, die nach außen diffundieren.'],
]);
export default {
  einstieg: 'Jeder Gedanke beruht darauf, dass Natrium- und Kalium-Ionen für eine tausendstel Sekunde die Seite wechseln.',
  abschnitte: [
    { titel: 'Das Ruhepotenzial', teile: [
      'Zwischen Innen- und Außenseite einer ruhenden Nervenzelle misst man etwa **−70 mV**. Innen ist negativ.',
      { art: 'tabelle', kopf: ['Ion', 'innen (mmol/l)', 'außen (mmol/l)'], zeilen: [['K⁺', 'etwa 150', '5'], ['Na⁺', '15', '145'], ['Cl⁻', '10', '120'], ['organische Anionen', 'viele', 'kaum']] },
      { art: 'liste', nummern: true, punkte: ['Die Membran ist in Ruhe vor allem für **K⁺** durchlässig (Kalium-Hintergrundkanäle).', 'K⁺ strömt entlang seines Konzentrationsgefälles nach außen. Die großen Anionen bleiben zurück.', 'Innen wird es negativ. Diese Ladung hält weitere K⁺ zurück, es stellt sich ein Gleichgewicht ein.', 'Etwas Na⁺ sickert ein. Die **Natrium-Kalium-Pumpe** gleicht das aus: 3 Na⁺ hinaus, 2 K⁺ hinein.'] },
      { art: 'merke', text: 'Das Ruhepotenzial beruht vor allem auf dem Ausstrom von Kalium-Ionen.' },
    ] },
    { titel: 'Das Aktionspotenzial', teile: [
      { art: 'modul', id: 'aktionspotenzial', titel: 'Aktionspotenzial auslösen', text: 'Verändere die Reizstärke und beobachte Spannung und Kanäle.' },
      { art: 'tabelle', kopf: ['Phase', 'Kanäle', 'Spannung'], zeilen: [['Ruhe', 'spannungsgesteuerte Kanäle geschlossen', '−70 mV'], ['Schwelle', 'ab etwa −50 mV öffnen Na⁺-Kanäle lawinenartig', '−50 mV'], ['**Depolarisation**', 'Na⁺ strömt ein', 'bis +30 mV'], ['**Repolarisation**', 'Na⁺-Kanäle inaktiv, K⁺-Kanäle offen, K⁺ strömt aus', 'zurück zu −70 mV'], ['**Hyperpolarisation**', 'K⁺-Kanäle schließen langsam', 'kurz unter −70 mV']] },
      '**Alles-oder-nichts-Gesetz:** Wird die Schwelle erreicht, läuft das Aktionspotenzial immer gleich ab. Ein stärkerer Reiz führt zu mehr Aktionspotenzialen je Sekunde (**Frequenz**), nicht zu höheren.',
      'In der **absoluten Refraktärzeit** (1 bis 2 ms) sind die Na⁺-Kanäle inaktiv, es ist kein neues Aktionspotenzial möglich. In der **relativen** braucht es einen stärkeren Reiz.',
      'Gemessen wird mit einer feinen Mikroelektrode in der Zelle und einer Bezugselektrode außen.',
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Die Natrium-Kalium-Pumpe erzeugt die Repolarisation.', richtig: 'Die Repolarisation beruht auf dem Ausstrom von K⁺ durch Kanäle. Die Pumpe erhält nur langfristig die Gefälle.' },
      { art: 'irrtum', falsch: 'Bei einem Aktionspotenzial tauschen alle Natrium- und Kalium-Ionen die Seite.', richtig: 'Nur ein winziger Bruchteil wandert. Die Konzentrationen ändern sich kaum.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Das Ruhepotenzial beruht vor allem auf dem Ausstrom von Kalium-Ionen.'] }] },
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
        { art: 'zuordnen', frage: 'Welche Ionen bewegen sich?', paare: [['Depolarisation', 'Na⁺ strömt ein'], ['Repolarisation', 'K⁺ strömt aus'], ['Pumpe', '3 Na⁺ hinaus, 2 K⁺ hinein']] },
        { art: 'reihenfolge', frage: 'Ordne den Ablauf.', folge: ['Ruhepotenzial', 'Schwelle wird erreicht', 'Depolarisation', 'Repolarisation', 'Hyperpolarisation', 'Ruhepotenzial wieder erreicht'] },
        { frage: 'Wie hoch ist das Ruhepotenzial einer typischen Nervenzelle?', richtig: '−70 mV', falsch: ['+30 mV', '0 mV', '−7 V'] },
        { frage: 'Welche Ionen sind in einer ruhenden Nervenzelle innen viel höher konzentriert als außen?', richtig: 'Kalium-Ionen', falsch: ['Natrium-Ionen', 'Chlorid-Ionen', 'Calcium-Ionen'], erkl: 'Innen liegen etwa 150 mmol/l K⁺ vor, außen nur etwa 5 mmol/l.' },
        { frage: 'Was gilt während der absoluten Refraktärzeit?', richtig: ['Ein neues Aktionspotenzial ist nicht auslösbar.', 'Die spannungsgesteuerten Na⁺-Kanäle sind inaktiv.'], falsch: ['Ein sehr starker Reiz löst ein Aktionspotenzial aus.', 'Die Membranstelle ruht etwa eine ganze Sekunde.'], erkl: 'Die inaktivierten Na⁺-Kanäle können für 1 bis 2 ms nicht öffnen, auch nicht durch starke Reize.' },
        { art: 'luecken', frage: 'Ergänze die Lücken.', text: 'Erreicht die Spannung das {Schwellenpotenzial}, öffnen lawinenartig die {Natrium}-Kanäle.', dazu: ['Ruhepotenzial', 'Chlorid'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Man erhöht die Kaliumkonzentration außen stark. Was geschieht mit dem Ruhepotenzial?', richtig: 'Es wird weniger negativ.', falsch: ['Es wird negativer.', 'Es bleibt genau gleich.', 'Es wird sofort +30 mV.'] },
        { frage: 'Das Gift des Kugelfisches (Tetrodotoxin) blockiert spannungsgesteuerte Na⁺-Kanäle. Welche Folge?', richtig: 'Es entstehen keine Aktionspotenziale, Muskeln werden gelähmt.', falsch: ['Aktionspotenziale dauern länger.', 'Das Ruhepotenzial verschwindet sofort.', 'Die Pumpe arbeitet rückwärts.'] },
        { art: 'zahl', frage: 'Die absolute Refraktärzeit einer Nervenzelle beträgt 2 ms. Wie viele Aktionspotenziale sind höchstens in einer Sekunde möglich?', wert: 500, einheit: 'Aktionspotenziale', tol: 0.002, weg: ['1 s = 1000 ms', '1000 : 2 = 500'] },
        { frage: 'Du drückst erst leicht, dann fest auf deine Haut. Wie unterscheiden sich die Signale im Axon der Sinneszelle?', richtig: 'Beim festen Druck folgen mehr Aktionspotenziale je Sekunde.', falsch: ['Beim festen Druck sind die einzelnen Aktionspotenziale höher.', 'Beim festen Druck dauert jedes einzelne Aktionspotenzial länger.', 'Beim festen Druck liegt das Schwellenpotenzial deutlich höher.'], erkl: 'Die Reizstärke wird durch die Frequenz codiert, die Form der Aktionspotenziale bleibt gleich.' },
        { art: 'zahl', frage: 'Innen liegen 150 mmol/l K⁺ vor, außen 5 mmol/l. Wievielmal so hoch ist die Konzentration innen wie außen?', wert: 30, einheit: '', tol: 0.001, weg: ['150 : 5 = 30'] },
        { frage: 'Ein örtliches Betäubungsmittel blockiert spannungsgesteuerte Na⁺-Kanäle. Warum spürst du beim Zahnarzt keinen Schmerz?', richtig: 'In den Schmerzfasern entstehen keine Aktionspotenziale mehr.', falsch: ['Das Ruhepotenzial der Schmerzfasern bricht vollständig zusammen.', 'Die Schmerzfasern bilden nur noch sehr hohe Aktionspotenziale.', 'Die Natrium-Kalium-Pumpe der Schmerzfasern läuft rückwärts.'], erkl: 'Ohne Na⁺-Einstrom gibt es keine Depolarisation, die Erregung wird nicht weitergeleitet.' },
        A.mehrere,
      ],
      schwer: [
        { frage: 'Ein Stoff verlangsamt nur das Öffnen der spannungsgesteuerten K⁺-Kanäle. Wie verändert sich das Aktionspotenzial?', richtig: 'Die Repolarisation verläuft langsamer.', falsch: ['Die Depolarisation bleibt aus.', 'Der Gipfel liegt bei −90 mV.', 'Die Schwelle verschwindet.'] },
        { art: 'offen', frage: 'Vergiftet man ein Axon mit einem Hemmstoff der ATP-Bildung, lassen sich noch Tausende Aktionspotenziale auslösen, bevor es unerregbar wird. Erkläre.', muster: 'Aktionspotenziale beruhen auf passiven Ionenströmen durch Kanäle, dafür ist kein ATP nötig. Je Aktionspotenzial wandern nur sehr wenige Ionen. Ohne ATP arbeitet die Natrium-Kalium-Pumpe nicht, die Gefälle nehmen langsam ab. Erst nach sehr vielen Erregungen reichen sie nicht mehr.' },
        { art: 'offen', frage: 'Begründe mit Zahlen aus der Tabelle, warum Na⁺ beim Öffnen der Kanäle so stark einströmt.', muster: 'Außen ist die Konzentration mit 145 mmol/l etwa zehnmal so hoch wie innen (15 mmol/l), es gibt also ein starkes chemisches Gefälle nach innen. Dazu ist das Zellinnere mit −70 mV negativ, das zieht positive Ionen an. Beide Kräfte wirken in dieselbe Richtung.' },
        { frage: 'Die Na⁺-Konzentration außen wird auf die Hälfte gesenkt. Wie verändert sich das Aktionspotenzial vor allem?', richtig: 'Die Spitze wird niedriger, weil das Na⁺-Gefälle kleiner ist.', falsch: ['Die Spitze wird höher, weil nun weniger Na⁺ aus der Zelle strömt.', 'Die Repolarisation entfällt, weil kein K⁺ mehr ausströmen kann.', 'Das Ruhepotenzial steigt auf null, weil es allein vom Na⁺ abhängt.'], erkl: 'Ein kleineres Gefälle lässt weniger Na⁺ einströmen. Das Ruhepotenzial hängt vor allem vom K⁺ ab.' },
        { frage: 'Ein Gift verhindert, dass sich die spannungsgesteuerten Na⁺-Kanäle inaktivieren. Welche Folgen erwartest du?', richtig: ['Die Depolarisation hält länger an.', 'Die Repolarisation wird verzögert.'], falsch: ['Das Ruhepotenzial wird deutlich negativer.', 'Das Schwellenpotenzial wird ganz bedeutungslos.'], erkl: 'Bleiben die Kanäle offen, strömt weiter Na⁺ ein und wirkt dem Ausstrom von K⁺ entgegen.' },
        { art: 'offen', frage: 'Sehr starke Dauerreize erhöhen die Frequenz der Aktionspotenziale nur bis zu einem Höchstwert. Begründe mit den Refraktärzeiten.', muster: 'Während der absoluten Refraktärzeit sind die Na⁺-Kanäle inaktiv, deshalb kann kein neues Aktionspotenzial entstehen. Das begrenzt die höchste Frequenz. In der relativen Refraktärzeit reicht nur ein starker Reiz. Ein stärkerer Dauerreiz löst deshalb schon früher in dieser Phase das nächste Aktionspotenzial aus, bis die absolute Refraktärzeit die Grenze setzt.', punkte: ['absolute Refraktärzeit begrenzt', 'relative Refraktärzeit braucht stärkeren Reiz', 'Frequenz codiert die Reizstärke'] },
        A.berichtige,
      ] },
    { id: 'material', titel: 'Material auswerten', text: 'Diagramme und Tabellen lesen, deuten und erklären.',
      leicht: [
        { art: 'zahl', frage: 'Welche Membranspannung liegt bei 20 mmol/l K⁺ außen vor?', wert: -48, einheit: 'mV', tol: 0.0208, weg: ['Bei 20 mmol/l liegt der Punkt bei −48 mV.'], bild: M.kalium },
        { frage: 'In welchem Ansatz entsteht kein Aktionspotenzial?', richtig: 'mit Stoff X', falsch: ['mit Stoff Y', 'ohne Stoff', 'in jedem Ansatz entsteht eines'], erkl: 'In der Zeile für Stoff X ist weder eine Spitze noch eine Dauer angegeben.', bild: M.stoffe },
        { art: 'zahl', frage: 'Wie lange dauert das Aktionspotenzial mit Stoff Y?', wert: 8, einheit: 'ms', tol: 0.001, weg: ['Zeile „Stoff Y“ ablesen: 8 ms'], bild: M.stoffe },
      ],
      mittel: [
        { frage: 'Wie verändert sich das Ruhepotenzial, wenn die K⁺-Konzentration außen steigt?', richtig: 'Es wird immer weniger negativ.', falsch: ['Es wird immer stärker negativ.', 'Es bleibt unverändert bei −70 mV.', 'Es schwankt ohne erkennbare Regel.'], erkl: 'Das Gefälle für K⁺ nach außen wird kleiner, deshalb strömt weniger K⁺ aus.', bild: M.kalium },
        { frage: 'Welche Kanäle blockiert Stoff X am wahrscheinlichsten?', richtig: 'spannungsgesteuerte Na⁺-Kanäle', falsch: ['spannungsgesteuerte K⁺-Kanäle', 'Ca²⁺-Kanäle im Endknöpfchen', 'Rezeptorkanäle der Muskelfaser'], erkl: 'Ohne Na⁺-Einstrom kann keine Depolarisation zum Aktionspotenzial entstehen.', bild: M.stoffe },
        { frage: 'Welche Wirkung von Stoff Y erklärt die Werte am besten?', richtig: 'Er behindert die Öffnung der K⁺-Kanäle.', falsch: ['Er behindert die Öffnung der Na⁺-Kanäle.', 'Er beschleunigt die Inaktivierung der Na⁺-Kanäle.', 'Er beschleunigt den Ausstrom von K⁺ aus der Zelle.'], erkl: 'Die Spitze bleibt gleich, aber die Repolarisation dauert viel länger.', bild: M.stoffe },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre den Verlauf der Kurve mit dem Konzentrationsgefälle und der elektrischen Anziehung der K⁺-Ionen.', muster: 'K⁺ strömt entlang seines Konzentrationsgefälles nach außen und hinterlässt innen negative Ladung. Diese zieht K⁺ zurück, bis sich beide Wirkungen ausgleichen. Steigt K⁺ außen, wird das Gefälle kleiner. Dann genügt schon eine schwächere negative Spannung für das Gleichgewicht.', punkte: ['Konzentrationsgefälle nach außen', 'elektrische Anziehung nach innen', 'kleineres Gefälle', 'weniger negative Spannung'], bild: M.kalium },
        { frage: 'Jemand vertritt die Hypothese, das Ruhepotenzial beruhe vor allem auf Na⁺. Welcher Befund spricht am stärksten dagegen?', richtig: 'Die Spannung ändert sich stark, wenn man nur K⁺ außen ändert.', falsch: ['Die Spannung ist bei 150 mmol/l K⁺ außen noch knapp negativ.', 'Die Spannung beträgt bei 5 mmol/l K⁺ außen genau −70 mV.', 'Die Messung wurde nur an einem einzigen Axon durchgeführt.'], erkl: 'Wäre vor allem Na⁺ verantwortlich, dürfte die Änderung von K⁺ kaum wirken.', bild: M.kalium },
        { frage: 'Welche Schlussfolgerungen zu Stoff Y sind berechtigt?', richtig: ['Die Repolarisation ist stärker betroffen als die Depolarisation.', 'Die höchstmögliche Frequenz der Aktionspotenziale sinkt vermutlich.'], falsch: ['Die Natrium-Kalium-Pumpe ist durch den Stoff ausgefallen.', 'Die Reizstärke wird nun durch die Höhe der Spitze codiert.'], erkl: 'Die unveränderte Spitze zeigt eine normale Depolarisation. Längere Aktionspotenziale verlängern auch die Zeit bis zur nächsten Erregung.', bild: M.stoffe },
      ] },
  ],
};
