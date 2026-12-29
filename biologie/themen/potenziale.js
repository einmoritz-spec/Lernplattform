import { aussagen, begriffe } from '../helfer.js';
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
        A.eine,
      ],
      mittel: [
        { frage: 'Man erhöht die Kaliumkonzentration außen stark. Was geschieht mit dem Ruhepotenzial?', richtig: 'Es wird weniger negativ.', falsch: ['Es wird negativer.', 'Es bleibt genau gleich.', 'Es wird sofort +30 mV.'] },
        { frage: 'Das Gift des Kugelfisches (Tetrodotoxin) blockiert spannungsgesteuerte Na⁺-Kanäle. Welche Folge?', richtig: 'Es entstehen keine Aktionspotenziale, Muskeln werden gelähmt.', falsch: ['Aktionspotenziale dauern länger.', 'Das Ruhepotenzial verschwindet sofort.', 'Die Pumpe arbeitet rückwärts.'] },
        { art: 'zahl', frage: 'Die absolute Refraktärzeit einer Nervenzelle beträgt 2 ms. Wie viele Aktionspotenziale sind höchstens in einer Sekunde möglich?', wert: 500, einheit: 'Aktionspotenziale', tol: 0.002, weg: ['1 s = 1000 ms', '1000 : 2 = 500'] },
        A.mehrere,
      ],
      schwer: [
        { frage: 'Ein Stoff verlangsamt nur das Öffnen der spannungsgesteuerten K⁺-Kanäle. Wie verändert sich das Aktionspotenzial?', richtig: 'Die Repolarisation verläuft langsamer.', falsch: ['Die Depolarisation bleibt aus.', 'Der Gipfel liegt bei −90 mV.', 'Die Schwelle verschwindet.'] },
        { art: 'offen', frage: 'Vergiftet man ein Axon mit einem Hemmstoff der ATP-Bildung, lassen sich noch Tausende Aktionspotenziale auslösen, bevor es unerregbar wird. Erkläre.', muster: 'Aktionspotenziale beruhen auf passiven Ionenströmen durch Kanäle, dafür ist kein ATP nötig. Je Aktionspotenzial wandern nur sehr wenige Ionen. Ohne ATP arbeitet die Natrium-Kalium-Pumpe nicht, die Gefälle nehmen langsam ab. Erst nach sehr vielen Erregungen reichen sie nicht mehr.' },
        { art: 'offen', frage: 'Begründe mit Zahlen aus der Tabelle, warum Na⁺ beim Öffnen der Kanäle so stark einströmt.', muster: 'Außen ist die Konzentration mit 145 mmol/l etwa zehnmal so hoch wie innen (15 mmol/l), es gibt also ein starkes chemisches Gefälle nach innen. Dazu ist das Zellinnere mit −70 mV negativ, das zieht positive Ionen an. Beide Kräfte wirken in dieselbe Richtung.' },
        A.berichtige,
      ] },
  ],
};
