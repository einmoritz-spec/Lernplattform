import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// F(s)-Diagramm als SVG mit schraffierter Fläche, p: [[s, F], …]
function fs(p, { sMax, FMax, ds, dF, alt }) {
  const X = (s) => 46 + (s / sMax) * 296, Y = (F) => 224 - (F / FMax) * 196;
  const T = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" fill="var(--text)">${t}</text>`;
  const L = (x1, y1, x2, y2, f, w = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}"/>`;
  const P = p.map(([s, F]) => `${X(s)},${Y(F)}`).join(' ');
  let g = `<polygon points="${X(p[0][0])},224 ${P} ${X(p.at(-1)[0])},224" fill="var(--z-rot)" opacity="0.18"/>`;
  for (let s = 0; s <= sMax; s += ds) g += L(X(s), 28, X(s), 224, 'var(--linie-stark)') + T(X(s), 242, de(s));
  for (let F = 0; F <= FMax; F += dF) g += L(46, Y(F), 342, Y(F), 'var(--linie-stark)') + (F ? T(40, Y(F) + 5, de(F), 'end') : '');
  g += L(46, 224, 350, 224, 'var(--text)', 2) + L(46, 224, 46, 20, 'var(--text)', 2) + T(352, 258, 's in m', 'end') + T(8, 16, 'F in N', 'start');
  g += `<polyline points="${P}" fill="none" stroke="var(--z-rot)" stroke-width="3.5" stroke-linejoin="round"/>`;
  return { svg: `<svg viewBox="0 0 360 264" role="img" aria-label="${alt}">${g}</svg>`, alt, breit: 380 };
}
const STUFEN = fs([[0, 40], [3, 40], [5, 0]], { sMax: 6, FMax: 50, ds: 1, dF: 10, alt: 'F(s)-Diagramm: Von 0 bis 3 m ist die Kraft 40 N, von 3 m bis 5 m fällt sie gleichmäßig auf null.' });
const FEDER = fs([[0, 0], [0.2, 60]], { sMax: 0.25, FMax: 70, ds: 0.05, dF: 10, alt: 'F(s)-Diagramm einer Feder: Die Kraft wächst gleichmäßig von 0 N bei 0 m auf 60 N bei 0,2 m.' });

export default {
  einstieg: 'Im anfahrenden Aufzug fühlst du dich für einen Moment schwerer, obwohl du kein Gramm zugenommen hast. Mit den Kräften und der Energie lässt sich das sauber klären.',
  abschnitte: [
    { titel: 'Newtons Gesetze und die Kräftebilanz', teile: [
      'Für die folgenden Überlegungen reicht meist das Modell **Punktmasse**: Alle Kräfte greifen an einem Punkt an, Drehungen bleiben außer Betracht.',
      { art: 'liste', punkte: ['**Trägheitsgesetz:** Ist die resultierende Kraft null, ruht ein Körper oder bewegt sich geradlinig gleichförmig.', '**Grundgesetz:** $\\vec F_{res} = m \\cdot \\vec a$. Die Beschleunigung zeigt in Richtung der resultierenden Kraft.', '**Wechselwirkungsgesetz:** Übt A auf B die Kraft $\\vec F$ aus, so übt B auf A die Kraft $-\\vec F$ aus. Die beiden Kräfte greifen an verschiedenen Körpern an.'] },
      'Eine **Kräftebilanz** stellst du in vier Schritten auf: Körper wählen, alle Kräfte auf genau diesen Körper einzeichnen, eine positive Richtung festlegen, die Summe gleich $m a$ setzen.',
      { art: 'beispiel', aufgabe: 'Eine Person (60 kg) steht in einem Aufzug, der mit 1,5 m/s² nach oben anfährt. Was zeigt eine Waage unter ihren Füßen an Kraft?', schritte: ['Auf die Person wirken die Gewichtskraft $m g$ nach unten und die Kraft $F_B$ des Bodens nach oben.', 'Nach oben positiv: $F_B - m g = m a$', '$F_B = m (g + a) = 60\\,\\text{kg} \\cdot 11{,}31\\,\\text{m/s}^2 \\approx 679\\,\\text{N}$', 'Die Waage drückt mit 679 N, sie zeigt also mehr als die 589 N in Ruhe.'] },
      { art: 'modul', laden: () => import('../module/kraftbilanz-aufzug.js'), titel: 'Kräfte im Aufzug', text: 'Verändere die Beschleunigung. Schalte zwischen den beiden Beobachtern um und vergleiche, welche Kräfte sie einzeichnen.' },
      'Wer im Aufzug mitfährt, beschreibt die Person als ruhend. Damit die Bilanz aufgeht, muss er eine **Trägheitskraft** $-m a$ einzeichnen. Sie hat keinen Körper, der sie ausübt, und tritt nur in beschleunigten Bezugssystemen auf. Vom Gebäude aus gesehen, einem Inertialsystem, gibt es sie nicht.',
      { art: 'irrtum', falsch: 'Gewichtskraft und Kraft des Bodens sind ein Wechselwirkungspaar.', richtig: 'Beide wirken auf dieselbe Person. Die Gegenkraft zur Gewichtskraft ist die Kraft, mit der die Person die Erde anzieht.' },
    ] },
    { titel: 'Arbeit als Fläche im F(s)-Diagramm', teile: [
      '**Arbeit** wird verrichtet, wenn eine Kraft längs eines Weges wirkt. Sie ist eine **Prozessgröße**: Sie beschreibt einen Vorgang, bei dem Energie übertragen oder umgewandelt wird.',
      { art: 'formel', tex: 'W = F \\cdot s \\cdot \\cos\\alpha', groessen: [['W', 'Arbeit', 'J = N·m'], ['\\alpha', 'Winkel zwischen Kraft und Weg', '']], text: 'Gilt für eine konstante Kraft. Steht sie senkrecht zum Weg, ist die Arbeit null.' },
      'Ändert sich die Kraft unterwegs, ist die Arbeit die **Fläche unter dem Graphen** im $F(s)$-Diagramm. Du zerlegst die Fläche in Rechtecke und Dreiecke oder zählst Kästchen.',
      { art: 'tabelle', kopf: ['Art der Arbeit', 'Kraft', 'Arbeit'], zeilen: [['Hubarbeit', '$m g$, konstant', '$W = m g h$'], ['Beschleunigungsarbeit', '$m a$', '$W = \\frac{m}{2} (v_2^2 - v_1^2)$'], ['Spannarbeit', '$D s$, wächst mit $s$', '$W = \\frac{D}{2} s^2$'], ['Reibungsarbeit', '$\\mu F_N$, gegen die Bewegung', '$W = \\mu F_N s$']] },
      { art: 'modul', laden: () => import('../module/kraftbilanz-fs.js'), titel: 'Arbeit im Diagramm', text: 'Wähle eine Art der Arbeit und schiebe den Weg nach vorn. Verdopple bei der Feder den Weg und vergleiche die Flächen.' },
      { art: 'mehr', titel: 'Nur eA: Arbeit als Integral', teile: [
        'Für eine beliebige Kraft in Wegrichtung ist $W = \\int_{s_1}^{s_2} F(s)\\,\\mathrm{d}s$. Für die Feder: $W = \\int_0^s D x\\,\\mathrm{d}x = \\frac{D}{2} s^2$.',
      ] },
    ] },
    { titel: 'Energiebilanzen', teile: [
      '**Energie** ist eine **Zustandsgröße**: Sie beschreibt, was in einem System in diesem Augenblick steckt.',
      { art: 'formel', tex: '\\begin{gathered}E_{pot} = m g h\\\\[4pt] E_{kin} = \\tfrac{m}{2} v^2\\\\[4pt] E_{Sp} = \\tfrac{D}{2} s^2\\end{gathered}', groessen: [['h', 'Höhe über dem Nullniveau', 'm'], ['D', 'Federkonstante', 'N/m']] },
      'Ein System heißt **abgeschlossen**, wenn keine Energie über seine Grenze geht. Dann bleibt seine Gesamtenergie gleich.',
      { art: 'merke', titel: 'Energieerhaltung', text: 'Mechanik ohne Reibung: $E_{pot} + E_{kin} + E_{Sp}$ ist konstant. Allgemein gilt: In einem abgeschlossenen System bleibt die Summe aller Energien gleich, auch wenn ein Teil in thermische Energie übergeht.' },
      'Ob ein System abgeschlossen ist, entscheidest du mit seiner Grenze. Eine rollende Kugel allein ist es nicht. Kugel, Bahn, Luft und Erde zusammen sind es in guter Näherung.',
      'Eine Bilanzgleichung vergleicht zwei Zustände: $E_{vorher} + W_{zu} = E_{nachher} + E_{therm}$. Dabei ist $W_{zu}$ die von außen zugeführte Arbeit und $E_{therm}$ das, was durch Reibung warm geworden ist, bei Gleitreibung $F_R \\cdot s$.',
      { art: 'beispiel', aufgabe: 'Ein Schlitten startet aus der Ruhe 5,0 m höher und fährt 30 m Hang hinunter. Mit dem Fahrer wiegt er 50 kg, die Reibungskraft ist 40 N. Wie schnell ist er unten?', schritte: ['$m g h = \\frac{m}{2} v^2 + F_R s$', '$50 \\cdot 9{,}81 \\cdot 5{,}0\\,\\text{J} = 2453\\,\\text{J}$ Lageenergie, davon $40\\,\\text{N} \\cdot 30\\,\\text{m} = 1200\\,\\text{J}$ Reibung', '$\\frac{50\\,\\text{kg}}{2} v^2 = 1253\\,\\text{J}$', '$v \\approx 7{,}1\\,\\text{m/s}$'] },
    ] },
  ],
  versuche: [
    { titel: 'Aufzug auf der Waage', frage: 'Wie ändert sich die Anzeige einer Waage beim Anfahren und Bremsen?',
      material: ['Personenwaage mit Zeiger oder Smartphone mit App für den Beschleunigungssensor', 'Aufzug', 'Notizblock'],
      sicherheit: 'Halte niemanden auf und hüpfe nicht im Aufzug.',
      schritte: ['Stelle dich im Erdgeschoss auf die Waage und lies den Wert ab.', 'Fahre nach oben und beobachte die Anzeige beim Anfahren, während der Fahrt und beim Halten.', 'Fahre wieder hinunter und wiederhole.'],
      beobachtung: 'Beim Anfahren nach oben zeigt die Waage kurz mehr an, beim Halten oben kurz weniger. Abwärts ist es umgekehrt. Während der gleichförmigen Fahrt steht der Ruhewert da. Eine digitale Waage reagiert oft zu träge, dann ist die Sensor-App besser.',
      auswertung: ['Aus der Anzeige folgt die Kraft des Bodens $F_B$. Mit $F_B - m g = m a$ berechnest du $a$. Typisch sind Beträge um 1 m/s².'] },
    { titel: 'Spannarbeit eines Gummibands', frage: 'Wie groß ist die Arbeit, wenn die Kraft nicht proportional zum Weg wächst?',
      material: ['breites Haushaltsgummi', 'Federkraftmesser 5 N oder 10 N', 'Lineal', 'kariertes Papier'],
      sicherheit: 'Trage eine Schutzbrille, ein reißendes Gummi kann ins Auge schnellen.',
      schritte: ['Hänge das Gummiband an einen festen Haken.', 'Dehne es in Schritten von 2 cm und lies jedes Mal die Kraft ab.', 'Zeichne das $F(s)$-Diagramm und bestimme die Fläche durch Kästchenzählen.'],
      beobachtung: 'Die Messpunkte liegen nicht auf einer Geraden. Beim Entlasten sind die Kräfte bei gleicher Dehnung etwas kleiner als beim Dehnen.',
      auswertung: ['Die Arbeit ist die Fläche unter dem Graphen, die Formel $\\frac{D}{2}s^2$ passt hier nicht. Die Fläche zwischen Dehnen und Entlasten ist Energie, die im Gummi zu Wärme wird.'] },
  ],
  merken: [
    { titel: 'Grundgesetz', text: '$\\vec F_{res} = m \\vec a$. In die Bilanz gehören nur Kräfte, die auf den gewählten Körper wirken.' },
    { titel: 'Beschleunigte Systeme', text: 'Wer mitbeschleunigt, muss zusätzlich eine Trägheitskraft $-m\\vec a$ ansetzen. In einem Inertialsystem gibt es sie nicht.' },
    { titel: 'Arbeit', text: '$W = F s \\cos\\alpha$. Allgemein ist sie die Fläche unter dem Graphen im $F(s)$-Diagramm.' },
    { titel: 'Energieformen', text: '$E_{pot} = m g h$, $E_{kin} = \\frac{m}{2}v^2$, $E_{Sp} = \\frac{D}{2}s^2$.' },
    { titel: 'Energieerhaltung', text: 'In einem abgeschlossenen System bleibt die Gesamtenergie gleich. Reibung wandelt mechanische in thermische Energie um.' },
  ],
  uebungen: [
    { id: 'kraefte', titel: 'Kräftebilanzen', text: 'Newtons Gesetze anwenden',
      leicht: [
        () => { const m = z.ganz(2, 20), a = z.ganz(2, 6); return { art: 'zahl', frage: `Welche resultierende Kraft beschleunigt einen Körper von ${m} kg mit ${a} m/s²?`, sym: 'F', wert: m * a, einheit: 'N', fallen: [{ wert: m / a, hinweis: '$F = m \\cdot a$.' }], weg: [`$F = m a = ${m}\\,\\text{kg} \\cdot ${a}\\,\\text{m/s}^2 = ${m * a}\\,\\text{N}$`] }; },
        { frage: 'Ein Auto fährt mit konstanter Geschwindigkeit geradeaus. Wie groß ist die resultierende Kraft?', richtig: 'null', falsch: ['so groß wie die Antriebskraft', 'in Fahrtrichtung, aber klein'], warum: { 'so groß wie die Antriebskraft': 'Die Antriebskraft wird durch die Fahrwiderstände ausgeglichen.' } },
        { frage: 'Ein Buch liegt auf dem Tisch. Welche Kraft ist die Gegenkraft zur Kraft, mit der das Buch auf den Tisch drückt?', richtig: 'die Kraft, mit der der Tisch das Buch nach oben drückt', falsch: ['die Gewichtskraft, mit der die Erde das Buch anzieht', 'die Kraft, mit der der Boden den Tisch nach oben drückt'], warum: { 'die Gewichtskraft, mit der die Erde das Buch anzieht': 'Sie wirkt auf dasselbe Buch. Kraft und Gegenkraft wirken auf verschiedene Körper.' } },
        { frage: 'In welchem Bezugssystem tritt eine Trägheitskraft auf?', richtig: 'in einem bremsenden Bus', falsch: ['in einem gleichförmig fahrenden Zug', 'auf dem ruhenden Bahnsteig'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Kraft und Gegenkraft sind gleich {groß}, {entgegengesetzt} gerichtet und wirken an {verschiedenen} Körpern.', dazu: ['gleich', 'demselben'] },
      ],
      mittel: [
        () => { const m = z.aus([50, 60, 70, 80]), a = z.aus([1, 1.5, 2]), auf = z.aus([true, false]); const F = m * (9.81 + (auf ? a : -a)); return { art: 'zahl', frage: `Eine Person (${m} kg) fährt im Aufzug. Er fährt nach ${auf ? 'oben an' : 'unten an'} mit ${de(a)} m/s². Mit welcher Kraft drückt sie auf den Boden?`, sym: 'F_B', wert: F, einheit: 'N', tol: 0.01, st: 0, fallen: [{ wert: m * (9.81 + (auf ? -a : a)), hinweis: 'Prüfe die Richtung der Beschleunigung.' }, { wert: m * a, hinweis: 'Die Gewichtskraft fehlt in der Bilanz.' }], weg: ['Nach oben positiv: $F_B - m g = m a$', `$a = ${auf ? '+' : '-'}${tz(a)}\\,\\text{m/s}^2$`, `$F_B = ${m}\\,\\text{kg} \\cdot (9{,}81 ${auf ? '+' : '-'} ${tz(a)})\\,\\text{m/s}^2 \\approx ${tz(F, 0)}\\,\\text{N}$`] }; },
        () => { const m = z.aus([800, 1000, 1200]), a = z.aus([1.5, 2, 2.5]), r = z.aus([300, 400, 500]); return { art: 'zahl', frage: `Ein Auto (${m} kg) beschleunigt mit ${de(a)} m/s². Die Fahrwiderstände betragen ${r} N. Wie groß muss die Antriebskraft sein?`, sym: 'F_A', wert: m * a + r, einheit: 'N', tol: 0.005, st: 0, fallen: [{ wert: m * a - r, hinweis: 'Der Antrieb muss die Widerstände zusätzlich ausgleichen.' }, { wert: m * a, hinweis: 'Das ist die resultierende Kraft.' }], weg: ['$F_A - F_W = m a$', `$F_A = ${m} \\cdot ${tz(a)}\\,\\text{N} + ${r}\\,\\text{N} = ${tz(m * a + r, 0)}\\,\\text{N}$`] }; },
        { frage: 'Ein Fallschirmspringer sinkt mit konstanter Geschwindigkeit. Was gilt?', richtig: 'Luftwiderstand und Gewichtskraft sind gleich groß.', falsch: ['Der Luftwiderstand ist größer als die Gewichtskraft.', 'Die Gewichtskraft ist größer, sonst würde er nicht sinken.'], warum: { 'Die Gewichtskraft ist größer, sonst würde er nicht sinken.': 'Bewegung braucht keine resultierende Kraft, nur eine Änderung der Bewegung.' } },
      ],
      schwer: [
        () => { const m1 = z.aus([2, 3, 4]), m2 = z.aus([1, 2]), a = (m2 * 9.81) / (m1 + m2); return { art: 'zahl', frage: `Ein Wagen (${m1} kg) auf waagerechter Bahn wird über eine Rolle von einem hängenden Körper (${m2} kg) gezogen. Reibung und Rolle kannst du vernachlässigen. Wie groß ist die Beschleunigung?`, sym: 'a', wert: a, einheit: 'm/s²', st: 2, fallen: [{ wert: (m2 * 9.81) / m1, hinweis: 'Auch der hängende Körper muss beschleunigt werden.' }], weg: ['Antreibend wirkt nur die Gewichtskraft des hängenden Körpers, beschleunigt werden beide Massen.', `$m_2 g = (m_1 + m_2) a$`, `$a = \\frac{${m2} \\cdot 9{,}81}{${m1 + m2}}\\,\\text{m/s}^2 = ${tz(a, 2)}\\,\\text{m/s}^2$`] }; },
        () => { const v = z.aus([15, 20, 25]), s = z.aus([40, 50, 60]), m = z.aus([60, 75]), F = (m * v * v) / (2 * s); return { art: 'zahl', frage: `Ein Auto bremst aus ${v} m/s auf ${s} m bis zum Stillstand. Welche mittlere Kraft muss der Gurt ungefähr auf den Fahrer (${m} kg) ausüben, damit er mitgebremst wird?`, sym: 'F', wert: F, einheit: 'N', st: 0, fallen: [{ wert: F * 2, hinweis: 'Aus $v^2 = 2 a s$ folgt $a = v^2/(2s)$.' }], weg: [`$a = \\frac{v^2}{2 s} = \\frac{${v}^2}{2 \\cdot ${s}}\\,\\text{m/s}^2 = ${tz((v * v) / (2 * s), 2)}\\,\\text{m/s}^2$`, `$F = m a = ${tz(F, 0)}\\,\\text{N}$`] }; },
        { art: 'offen', frage: 'Ein Pferd zieht einen Wagen. Nach dem Wechselwirkungsgesetz zieht der Wagen ebenso stark am Pferd. Erkläre, warum sich beide trotzdem in Bewegung setzen können.', muster: 'Die beiden Kräfte wirken auf verschiedene Körper und heben sich nicht auf. Auf den Wagen wirken der Zug des Pferdes und die Fahrwiderstände. Ist der Zug größer, beschleunigt er. Auf das Pferd wirken der Zug des Wagens nach hinten und die Haftreibung des Bodens nach vorn. Ist diese größer, beschleunigt das Pferd.', punkte: ['Kräfte an verschiedenen Körpern', 'Bilanz für jeden Körper einzeln', 'Boden schiebt das Pferd nach vorn'] },
        { art: 'offen', frage: 'Begründe mit den Newton’schen Gesetzen, warum Ladung im Auto gesichert werden muss.', muster: 'Bremst das Auto, wirkt die Bremskraft nur auf das Auto. Lose Ladung bewegt sich nach dem Trägheitsgesetz mit der alten Geschwindigkeit weiter, bis eine Kraft sie bremst. Ohne Sicherung ist das der Aufprall auf Sitze oder Insassen mit sehr kurzem Weg und deshalb großer Kraft.', punkte: ['Trägheitsgesetz', 'Kraft zum Mitbremsen nötig', 'kurzer Weg bedeutet große Kraft'] },
      ] },
    { id: 'arbeit', titel: 'Arbeit und F(s)-Diagramm', text: 'Flächen bestimmen und deuten',
      leicht: [
        () => { const F = z.ganz(2, 15) * 10, s = z.ganz(2, 12); return { art: 'zahl', frage: `Du schiebst eine Kiste mit ${F} N waagerecht ${s} m weit. Welche Arbeit verrichtest du?`, sym: 'W', wert: F * s, einheit: 'J', fallen: [{ wert: F / s, hinweis: 'Arbeit ist Kraft mal Weg.' }], weg: [`$W = F s = ${F}\\,\\text{N} \\cdot ${s}\\,\\text{m} = ${F * s}\\,\\text{J}$`] }; },
        { bild: STUFEN, frage: 'Was gibt die rot unterlegte Fläche an?', richtig: 'die verrichtete Arbeit', falsch: ['die Leistung', 'die Beschleunigung', 'die mittlere Kraft'] },
        { frage: 'Du trägst einen Koffer waagerecht durch die Halle. Welche Arbeit verrichtet die Haltekraft an ihm, wenn du gleichmäßig gehst?', richtig: 'keine, weil Kraft und Weg senkrecht zueinander stehen', falsch: ['Gewichtskraft mal zurückgelegter Weg in der Halle', 'Gewichtskraft mal Höhe des Koffers über dem Boden'], erkl: 'Deine Muskeln brauchen trotzdem Energie. Sie geht in den Muskel, nicht auf den Koffer.' },
        { art: 'zuordnen', frage: 'Ordne jedem Vorgang die Art der Arbeit zu.', paare: [['Kiste auf ein Regal heben', 'Hubarbeit'], ['Bogen spannen', 'Spannarbeit'], ['Auto anschieben, ohne Reibung', 'Beschleunigungsarbeit'], ['Schrank mit gleichbleibendem Tempo über den Boden ziehen', 'Reibungsarbeit']] },
      ],
      mittel: [
        { art: 'zahl', bild: STUFEN, frage: 'Wie groß ist die auf den 5 m insgesamt verrichtete Arbeit?', sym: 'W', wert: 160, einheit: 'J', fallen: [{ wert: 200, hinweis: 'Ab 3 m nimmt die Kraft ab, der zweite Teil ist ein Dreieck.' }], weg: ['Rechteck: $40\\,\\text{N} \\cdot 3\\,\\text{m} = 120\\,\\text{J}$', 'Dreieck: $\\frac{1}{2} \\cdot 40\\,\\text{N} \\cdot 2\\,\\text{m} = 40\\,\\text{J}$', 'Summe: $160\\,\\text{J}$'] },
        { art: 'zahl', bild: FEDER, frage: 'Welche Spannarbeit steckt nach 0,2 m Dehnung in der Feder?', sym: 'W', wert: 6, einheit: 'J', fallen: [{ wert: 12, hinweis: 'Die Kraft ist nicht von Anfang an 60 N. Die Fläche ist ein Dreieck.' }], weg: ['$W = \\frac{1}{2} \\cdot 60\\,\\text{N} \\cdot 0{,}2\\,\\text{m} = 6\\,\\text{J}$'] },
        () => { const D = z.aus([200, 400, 500, 800]), cm = z.aus([5, 8, 10, 15, 20]), s = cm / 100; return { art: 'zahl', frage: `Eine Feder mit $D = ${D}\\,\\text{N/m}$ wird um ${cm} cm gespannt. Welche Energie speichert sie?`, sym: 'E_{Sp}', wert: (D * s * s) / 2, einheit: 'J', st: 2, fallen: [{ wert: (D * cm * cm) / 2, hinweis: 'Rechne cm in m um.' }, { wert: D * s * s, hinweis: 'Der Faktor $\\frac{1}{2}$ fehlt.' }], weg: [`$s = ${tz(s)}\\,\\text{m}$`, `$E_{Sp} = \\frac{${D}\\,\\text{N/m}}{2} \\cdot (${tz(s)}\\,\\text{m})^2 = ${tz((D * s * s) / 2, 2)}\\,\\text{J}$`] }; },
        { bild: FEDER, frage: 'Wie groß ist die Federkonstante?', richtig: '300 N/m', falsch: ['12 N/m', '60 N/m', '150 N/m'], weg: ['$D = \\frac{F}{s} = \\frac{60\\,\\text{N}}{0{,}2\\,\\text{m}} = 300\\,\\text{N/m}$'] },
      ],
      schwer: [
        () => { const F = z.aus([50, 80, 100]), w = z.aus([30, 40, 60]), s = z.aus([10, 20, 50]), W = F * s * Math.cos((w * Math.PI) / 180); return { art: 'zahl', frage: `Ein Schlitten wird an einem Seil mit ${F} N gezogen. Das Seil bildet ${w}° mit dem waagerechten Boden. Welche Arbeit wird auf ${s} m verrichtet?`, sym: 'W', wert: W, einheit: 'J', st: 0, fallen: [{ wert: F * s, hinweis: 'Nur der Anteil der Kraft in Wegrichtung verrichtet Arbeit.' }], weg: ['$W = F s \\cos\\alpha$', `$W = ${F} \\cdot ${s} \\cdot \\cos ${w}^\\circ\\,\\text{J} = ${tz(W, 0)}\\,\\text{J}$`] }; },
        () => { const D = z.aus([300, 500]), a = z.aus([0.1, 0.2]), W = (D / 2) * (4 * a * a - a * a); return { art: 'zahl', frage: `Eine Feder ($D = ${D}\\,\\text{N/m}$) ist schon um ${de(a)} m gespannt. Welche Arbeit ist nötig, um sie weiter auf ${de(2 * a)} m zu spannen?`, sym: 'W', wert: W, einheit: 'J', st: 2, fallen: [{ wert: (D / 2) * a * a, hinweis: 'Der zweite Abschnitt kostet mehr als der erste, weil die Kraft schon größer ist.' }], weg: [`$W = \\frac{D}{2} (s_2^2 - s_1^2)$`, `$W = \\frac{${D}}{2} (${tz(2 * a)}^2 - ${tz(a)}^2)\\,\\text{J} = ${tz(W, 2)}\\,\\text{J}$`] }; },
        { art: 'offen', frage: 'Erkläre am $F(s)$-Diagramm, warum die Spannarbeit $\\frac{D}{2}s^2$ ist und nicht $D s^2$.', muster: 'Nach Hooke ist F = D·s, der Graph ist eine Ursprungsgerade. Die Arbeit ist die Fläche darunter, ein Dreieck mit der Grundseite s und der Höhe D·s. Seine Fläche ist die Hälfte von s mal D·s.', punkte: ['Kraft wächst von null an', 'Fläche ist ein Dreieck', 'halbes Produkt aus Grundseite und Höhe'] },
      ] },
    { id: 'energie', titel: 'Energiebilanzen', text: 'Zustände vergleichen',
      leicht: [
        () => { const m = z.ganz(2, 20), h = z.ganz(2, 15); return { art: 'zahl', frage: `Welche Lageenergie hat ein Körper von ${m} kg, der ${h} m über dem Boden liegt, bezogen auf den Boden?`, sym: 'E_{pot}', wert: m * 9.81 * h, einheit: 'J', st: 0, fallen: [{ wert: m * h, hinweis: 'Der Ortsfaktor $g$ fehlt.' }], weg: [`$E_{pot} = m g h = ${m} \\cdot 9{,}81 \\cdot ${h}\\,\\text{J} \\approx ${tz(m * 9.81 * h, 0)}\\,\\text{J}$`] }; },
        { frage: 'Ein Auto fährt doppelt so schnell. Wie ändert sich seine Bewegungsenergie?', richtig: 'Sie vervierfacht sich.', falsch: ['Sie verdoppelt sich.', 'Sie bleibt gleich.'] },
        { frage: 'Welche Größe ist eine Zustandsgröße?', richtig: 'Energie', falsch: ['Arbeit', 'Keine von beiden'] },
        { frage: 'Ein Pendel schwingt und kommt nach einiger Zeit zur Ruhe. Was ist mit der Energie geschehen?', richtig: 'Sie ist als thermische Energie an Luft und Aufhängung übergegangen.', falsch: ['Sie ist durch die Reibung verbraucht worden und nicht mehr vorhanden.', 'Sie steckt vollständig als Lageenergie im ruhenden Pendel am tiefsten Punkt.'] },
      ],
      mittel: [
        () => { const h = z.aus([0.8, 1.25, 1.8, 3.2, 5]), v = Math.sqrt(19.62 * h); return { art: 'zahl', frage: `Ein Körper gleitet reibungsfrei aus ${de(h)} m Höhe eine krumme Bahn hinab, Start aus der Ruhe. Wie schnell ist er unten?`, sym: 'v', wert: v, einheit: 'm/s', st: 2, fallen: [{ wert: Math.sqrt(9.81 * h), hinweis: 'Aus $\\frac{m}{2}v^2 = m g h$ folgt $v = \\sqrt{2 g h}$.' }, { wert: 19.62 * h, hinweis: 'Die Wurzel fehlt.' }], weg: ['$m g h = \\frac{m}{2} v^2$', `$v = \\sqrt{2 g h} = \\sqrt{2 \\cdot 9{,}81 \\cdot ${tz(h)}}\\,\\text{m/s} = ${tz(v, 2)}\\,\\text{m/s}$`, 'Die Masse und die Form der Bahn spielen keine Rolle.'] }; },
        () => { const D = z.aus([400, 800, 1000]), cm = z.aus([5, 10]), m = z.aus([0.1, 0.2, 0.5]), v = (cm / 100) * Math.sqrt(D / m); return { art: 'zahl', frage: `Eine um ${cm} cm gestauchte Feder ($D = ${D}\\,\\text{N/m}$) schießt eine Kugel von ${de(m)} kg waagerecht ab. Wie schnell wird die Kugel ohne Verluste?`, sym: 'v', wert: v, einheit: 'm/s', st: 2, fallen: [{ wert: v * v, hinweis: 'Ziehe noch die Wurzel.' }, { wert: v * 100, hinweis: 'Rechne cm in m um.' }], weg: ['$\\frac{D}{2} s^2 = \\frac{m}{2} v^2$', `$v = s \\sqrt{\\frac{D}{m}} = ${tz(cm / 100)}\\,\\text{m} \\cdot \\sqrt{\\frac{${D}}{${tz(m)}}}\\,\\text{s}^{-1} = ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        { frage: 'Welches System ist für die Energiebilanz eines Schlittens auf rauem Hang näherungsweise abgeschlossen?', richtig: 'Schlitten, Hang, Luft und Erde zusammen', falsch: ['der Schlitten allein, ohne seine Umgebung', 'der Schlitten zusammen mit seinem Fahrer'] },
      ],
      schwer: [
        () => { const v = z.aus([10, 15, 20]), mu = z.aus([0.4, 0.5, 0.8]), s = (v * v) / (2 * mu * 9.81); return { art: 'zahl', frage: `Ein Auto rutscht mit blockierten Rädern aus ${v} m/s bis zum Stillstand. Die Gleitreibungszahl ist ${de(mu)}, die Straße waagerecht. Wie lang ist die Spur?`, sym: 's', wert: s, einheit: 'm', st: 1, fallen: [{ wert: (v * v) / (mu * 9.81), hinweis: 'Die Bewegungsenergie ist $\\frac{m}{2}v^2$.' }], weg: ['$\\frac{m}{2} v^2 = \\mu m g s$', `$s = \\frac{v^2}{2 \\mu g} = \\frac{${v}^2}{2 \\cdot ${tz(mu)} \\cdot 9{,}81}\\,\\text{m} = ${tz(s, 1)}\\,\\text{m}$`] }; },
        () => { const h = z.aus([10, 15, 20]), p = z.aus([10, 20, 25]), v = Math.sqrt(19.62 * h * (1 - p / 100)); return { art: 'zahl', frage: `Ein Achterbahnwagen startet aus der Ruhe ${h} m über dem tiefsten Punkt. Unterwegs werden ${p} % der anfänglichen Lageenergie zu Wärme. Wie schnell ist er unten?`, sym: 'v', wert: v, einheit: 'm/s', st: 1, fallen: [{ wert: Math.sqrt(19.62 * h), hinweis: 'Ohne Verluste wäre das richtig.' }, { wert: Math.sqrt(19.62 * h) * (1 - p / 100), hinweis: 'Der Anteil geht an der Energie ab, nicht an der Geschwindigkeit.' }], weg: [`$\\frac{m}{2} v^2 = ${tz(1 - p / 100)} \\cdot m g h$`, `$v = \\sqrt{2 \\cdot ${tz(1 - p / 100)} \\cdot 9{,}81 \\cdot ${h}}\\,\\text{m/s} = ${tz(v, 1)}\\,\\text{m/s}$`] }; },
        { art: 'offen', frage: 'Ein Ball springt nach jedem Aufprall weniger hoch. Jemand sagt, dann gelte die Energieerhaltung nicht. Nimm Stellung.', muster: 'Der Ball allein ist kein abgeschlossenes System, und die mechanische Energie bleibt nur ohne Reibung und Verformungsverluste gleich. Beim Aufprall und in der Luft wird ein Teil zu thermischer Energie von Ball, Boden und Luft und zu Schall. Die Gesamtenergie aller Beteiligten bleibt gleich.', punkte: ['mechanische Energie nimmt ab', 'Umwandlung in Wärme und Schall', 'Gesamtenergie im abgeschlossenen System bleibt'] },
      ] },
  ],
};
