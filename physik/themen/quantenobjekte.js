import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const H = 6.626e-34, ME = 9.109e-31, E = 1.602e-19;
const lam = (U) => (H / Math.sqrt(2 * ME * E * U)) * 1e12; // pm, U in V

// Zeiger zweier Wege bei verschiedenen Phasenunterschieden
function zeiger() {
  let s = '<defs><marker id="zq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>';
  [[0, 'Δφ = 0°', 'I = 4·I₁', 45], [90, 'Δφ = 90°', 'I = 2·I₁', 160], [180, 'Δφ = 180°', 'I = 0', 290]].forEach(([w, a, b, x]) => {
    const r = (w * Math.PI) / 180, L = 36, x0 = w === 180 ? x - 18 : x - (w === 0 ? 36 : 18), y0 = w === 90 ? 100 : 80;
    const x1 = x0 + L, x2 = x1 + L * Math.cos(r), y2 = y0 - L * Math.sin(r), dy = w === 180 ? 7 : 0;
    s += `<path d="M${x0} ${y0}H${x1}" stroke="var(--z-blau)" stroke-width="3" marker-end="url(#zq)"/><path d="M${x1} ${y0 + dy}L${x2} ${y2 + dy}" stroke="var(--z-orange)" stroke-width="3" marker-end="url(#zq)"/>`;
    if (w !== 180) s += `<path d="M${x0} ${y0}L${x2} ${y2}" stroke="var(--z-violett)" stroke-width="2.5" ${w ? '' : 'transform="translate(0 12)"'} marker-end="url(#zq)"/>`;
    s += `<g font-size="14" fill="var(--text)" text-anchor="middle"><text x="${x}" y="24">${a}</text><text x="${x}" y="132">${b}</text></g>`;
  });
  return `<svg viewBox="0 0 360 145">${s}</svg>`;
}

export default {
  einstieg: 'Schießt man Elektronen einzeln auf einen Doppelspalt, erscheinen auf dem Schirm einzelne Punkte, scheinbar zufällig. Nach vielen tausend Punkten ist ein Streifenmuster zu sehen, wie man es von Wellen kennt.',
  abschnitte: [
    { titel: 'Materiewellen', teile: [
      'Licht zeigt Interferenz wie eine Welle und wird doch in Portionen nachgewiesen. Louis de Broglie vermutete 1924, dass auch umgekehrt jedes Teilchen Welleneigenschaften hat. Ihm ordnet man eine Wellenlänge zu:',
      { art: 'formel', tex: '\\lambda = \\frac{h}{p} = \\frac{h}{m \\cdot v}', groessen: [['\\lambda', '**de-Broglie-Wellenlänge**', 'm'], ['h', 'plancksches Wirkungsquantum, $6{,}626 \\cdot 10^{-34}$', 'J·s'], ['p', 'Impuls', 'kg·m/s']], text: 'Die Formel $p = mv$ gilt, solange die Geschwindigkeit deutlich kleiner als $c$ ist.' },
      'Elektronen, die mit der Spannung $U$ beschleunigt werden, haben die Energie $eU = \\frac{p^2}{2 m_e}$. Daraus folgt:',
      { art: 'formel', tex: '\\lambda = \\frac{h}{\\sqrt{2\\, m_e\\, e\\, U}}', groessen: [['m_e', 'Masse des Elektrons, $9{,}109 \\cdot 10^{-31}$', 'kg'], ['e', 'Elementarladung, $1{,}602 \\cdot 10^{-19}$', 'C'], ['U', 'Beschleunigungsspannung', 'V']] },
      { art: 'beispiel', aufgabe: 'Welche Wellenlänge haben Elektronen nach der Beschleunigung mit 5,0 kV?', schritte: ['$p = \\sqrt{2 m_e e U} = \\sqrt{2 \\cdot 9{,}109 \\cdot 10^{-31} \\cdot 1{,}602 \\cdot 10^{-19} \\cdot 5000}\\,\\text{kg·m/s} = 3{,}82 \\cdot 10^{-23}\\,\\text{kg·m/s}$', '$\\lambda = \\frac{h}{p} = 1{,}73 \\cdot 10^{-11}\\,\\text{m} = 17{,}3\\,\\text{pm}$', 'Das ist etwa der Abstand der Atome in einem Kristall geteilt durch zehn.'] },
      'Bei einem Fußball ist die Wellenlänge um viele Größenordnungen kleiner als ein Atomkern. Deshalb bemerkst du im Alltag nichts von ihr.',
      { art: 'bild', src: 'bilder/quantenobjekte.webp', breit: 410, alt: 'Schwarzweiße Fotoplatte mit einem hellen Fleck und mehreren feinen Ringen.',
        unterschrift: 'Originalaufnahme von G. P. Thomson: Elektronen wurden durch eine dünne Folie geschickt und bilden Beugungsringe, wie es nur Wellen tun.',
        quelle: { titel: 'A565 G P Thomson Electron Diffraction', urheber: 'Science Museum Group', lizenz: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:A565_G_P_Thomson_Electron_Diffraction.jpg', aenderung: 'verkleinert' } },
      { art: 'mehr', titel: 'Nur eA: Elektronenbeugungsröhre', teile: [
        'In der Röhre treffen beschleunigte Elektronen auf eine dünne Folie aus vielen kleinen Graphitkristallen. Die Atomebenen im Kristall wirken wie ein Gitter. Verstärkung gibt es nach Bragg für $2 d \\sin\\vartheta = n\\lambda$, wobei $d$ der Abstand der Ebenen und $\\vartheta$ der Winkel zwischen Strahl und Ebene ist. Der Strahl wird um $2\\vartheta$ abgelenkt. Weil die Kristalle in alle Richtungen gedreht liegen, entstehen Ringe.',
        { art: 'modul', laden: () => import('../module/quantenobjekte-roehre.js'), titel: 'Ringe und Spannung', text: 'Erhöhe die Spannung und beobachte die Ringe. Vergleiche Wellenlänge und Radius.' },
        'Höhere Spannung bedeutet größeren Impuls, kleinere Wellenlänge und kleinere Ringe. Für kleine Winkel gilt $r \\approx L \\cdot \\frac{\\lambda}{d}$, mit dem Abstand $L$ zum Schirm. Es folgt $r \\sim \\frac{1}{\\sqrt{U}}$.',
      ] },
    ] },
    { titel: 'Der Doppelspalt mit einzelnen Objekten', teile: [
      'Claus Jönsson wies 1961 in Tübingen mit Elektronen und sehr feinen Spalten ein Interferenzmuster nach. Spätere Versuche, etwa von Akira Tonomura 1989, ließen die Elektronen einzeln durch die Anordnung laufen. Das Muster entsteht trotzdem. Es kann also nicht davon kommen, dass sich Elektronen gegenseitig stoßen.',
      { art: 'modul', laden: () => import('../module/quantenobjekte-doppelspalt.js'), titel: 'Simulation zum Experiment von Jönsson', text: 'Warte, bis einige tausend Treffer da sind. Vergleiche Kügelchen und Elektronen, schalte dann die Weginformation ein.' },
      'Wo ein einzelnes Elektron landet, lässt sich nicht vorhersagen. Die Häufigkeit über viele Versuche dagegen liegt genau fest. Objekte mit solchem Verhalten, etwa Elektronen, Photonen, Atome und sogar große Moleküle, nennt man **Quantenobjekte**.',
      { art: 'tabelle', titel: 'Klassisches Objekt und Quantenobjekt am Doppelspalt', kopf: ['', 'klassisches Kügelchen', 'Elektron oder Photon'], zeilen: [['Nachweis', 'als Ganzes an einer Stelle', 'als Ganzes an einer Stelle'], ['Weg', 'durch genau einen Spalt, mit bestimmter Bahn', 'ohne Weginformation keinem Spalt zuzuordnen'], ['Vorhersage', 'bei genauer Kenntnis des Starts berechenbar', 'nur Wahrscheinlichkeiten'], ['Muster hinter zwei Spalten', 'Summe der Muster beider Einzelspalte', 'Interferenzstreifen']] },
      'Photon und Elektron verhalten sich hier gleich. Unterschiede gibt es trotzdem: Ein Elektron hat Ruhemasse und Ladung, ein Photon nicht. Für beide gilt $\\lambda = \\frac{h}{p}$.',
    ] },
    { titel: 'Wesenszüge der Quantenphysik', teile: [
      { art: 'liste', nummern: true, punkte: ['**Stochastische Vorhersagbarkeit:** Für das einzelne Objekt kann man nur Wahrscheinlichkeiten angeben. Die Verteilung vieler Ergebnisse ist dagegen genau bestimmt (**Determiniertheit der Zufallsverteilung**).', '**Superposition und Interferenz:** Gibt es für ein Ergebnis mehrere Möglichkeiten, die man nicht unterscheiden kann, überlagern sie sich. Sie können sich verstärken oder auslöschen.', '**Eindeutige Messergebnisse:** Eine Messung liefert immer ein bestimmtes Ergebnis, auch wenn das Objekt vorher in einer Überlagerung war.', '**Komplementarität:** Weginformation und Interferenzmuster schließen sich aus. Je sicherer man den Weg kennen kann, desto schwächer ist das Muster.'] },
      { art: 'irrtum', falsch: 'Das Elektron teilt sich und läuft halb durch jeden Spalt.', richtig: 'Man findet nie ein halbes Elektron. Misst man am Spalt, ist es ganz bei einem der beiden. Ohne Messung ist die Frage, durch welchen Spalt es ging, sinnlos.' },
      { art: 'irrtum', falsch: 'Die Streifen verschwinden nur, weil die Messung das Elektron anstößt.', richtig: 'Entscheidend ist, dass die Information über den Weg grundsätzlich vorhanden ist. Das kann auch ohne merklichen Stoß geschehen, etwa durch eine unterschiedliche Polarisation in den beiden Wegen. Niemand muss die Information ansehen.' },
      { art: 'mehr', titel: 'Nur eA: Zeigerformalismus und Wellenfunktion', teile: [
        'Jedem der beiden Wege ordnet man einen **Zeiger** zu, der sich beim Fortschreiten um eine volle Umdrehung je Wellenlänge dreht. Am Nachweisort setzt man die Zeiger aneinander. Das Quadrat der Länge des Summenzeigers ist proportional zur Nachweiswahrscheinlichkeit.',
        { art: 'bild', svg: zeiger(), alt: 'Zwei gleich lange Zeiger: gleichgerichtet ergeben sie die doppelte Länge und vierfache Intensität, im rechten Winkel die doppelte Intensität, entgegengesetzt null.' },
        'Am Doppelspalt mit Spaltabstand $g$ ist der Gangunterschied $\\Delta s = g \\sin\\alpha$ und der Phasenunterschied $\\Delta\\varphi = 2\\pi \\frac{\\Delta s}{\\lambda}$. Für schmale Spalte folgt:',
        { art: 'formel', tex: 'I(\\alpha) = 4 I_1 \\cos^2\\left(\\frac{\\pi\\, g \\sin\\alpha}{\\lambda}\\right)', groessen: [['I_1', 'Intensität durch einen Spalt allein', ''], ['g', 'Spaltabstand', 'm'], ['\\alpha', 'Winkel zur Mittelachse', '°']] },
        'Mit Weginformation werden nicht die Zeiger addiert, sondern die beiden Wahrscheinlichkeiten: $I = I_1 + I_1 = 2 I_1$, ohne Streifen.',
        'Die Quantenmechanik beschreibt einen Zustand durch die **Wellenfunktion** $\\psi$. Ihr Betragsquadrat $|\\psi|^2$ ist die **Nachweiswahrscheinlichkeitsdichte**: Wo es groß ist, findet man das Objekt häufig. $\\psi$ selbst ist keine Welle aus Materie und nicht direkt messbar. Vor der Messung ist das Objekt in einer Überlagerung der Möglichkeiten, die Messung liefert genau eine davon.',
      ] },
      { art: 'mehr', titel: 'Nur eA: Mach-Zehnder-Interferometer', teile: [
        'Ein **Strahlteiler** lässt Licht zur Hälfte durch und spiegelt die andere Hälfte. Im Mach-Zehnder-Interferometer trennt der erste Teiler das Licht auf zwei Wege, der zweite führt sie wieder zusammen. Ohne Weginformation hängt es vom Phasenunterschied $\\varphi$ ab, in welchem Detektor ein Photon ankommt. In der gezeichneten Anordnung gilt $P_1 = \\cos^2\\frac{\\varphi}{2}$ und $P_2 = \\sin^2\\frac{\\varphi}{2}$.',
        { art: 'modul', laden: () => import('../module/quantenobjekte-mzi.js'), titel: 'Einzelne Photonen im Interferometer', text: 'Stelle 0°, 90° und 180° ein. Markiere dann die Wege und verändere die Phase erneut.' },
        'Jedes Photon löst genau einen der beiden Detektoren aus. Trotzdem merkt man seiner Statistik an, dass beide Wege eine Rolle gespielt haben.',
      ] },
      { art: 'mehr', titel: 'Nur eA: Delayed Choice und Verschränkung', teile: [
        'John Wheeler schlug vor, erst dann zu entscheiden, ob der zweite Strahlteiler eingesetzt wird, wenn das Photon den ersten längst passiert hat (**Delayed-Choice-Experiment**). Versuche bestätigen: Mit zweitem Teiler zeigt sich Interferenz, ohne ihn verrät der Detektor den Weg, egal wann entschieden wurde. Das Photon kann sich also nicht schon am Anfang auf „Welle“ oder „Teilchen“ festgelegt haben.',
        'Zwei Quantenobjekte können **verschränkt** sein: Sie bilden einen gemeinsamen Zustand. Misst man zum Beispiel die Polarisation eines Photons, liegt das Ergebnis der gleichen Messung am Partner fest, auch wenn er weit entfernt ist. Jedes einzelne Ergebnis ist dabei zufällig. Deshalb lässt sich damit keine Nachricht schneller als das Licht übertragen. Diese **Nichtlokalität** ist in vielen Experimenten bestätigt und wird in der Quantenkryptografie genutzt.',
      ] },
    ] },
    { titel: 'Grenzen der Anschauung', teile: [
      'Begriffe wie „Teilchen“, „Welle“, „Bahn“ oder „Ort“ stammen aus der Welt, die wir sehen. In der Quantenwelt passen sie nur teilweise. Das Teilchenmodell erklärt den punktförmigen Nachweis, aber nicht die Streifen. Das Wellenmodell erklärt die Streifen, aber nicht, warum immer nur ganze Portionen an einer Stelle ankommen.',
      'Die Quantenphysik ersetzt den strengen Determinismus der klassischen Physik durch Wahrscheinlichkeitsaussagen. Dieser **Paradigmenwechsel** hat sich bewährt: Die Vorhersagen sind äußerst genau. Elektronenmikroskope, Laser, Halbleiterchips und die Magnetresonanztomografie beruhen darauf.',
      { art: 'mehr', titel: 'Nur eA: Unbestimmtheitsrelation', teile: [
        'Schickt man Elektronen durch einen Spalt der Breite $\\Delta x$, ist ihr Ort quer zum Strahl auf $\\Delta x$ festgelegt. Dahinter werden sie gebeugt, der Querimpuls $p_x$ streut also. Je enger der Spalt, desto breiter das Muster.',
        { art: 'formel', tex: '\\Delta x \\cdot \\Delta p_x \\geq h', groessen: [['\\Delta x', 'Unbestimmtheit des Ortes', 'm'], ['\\Delta p_x', 'Unbestimmtheit des Impulses in derselben Richtung', 'kg·m/s']], text: 'Dies ist eine Abschätzung in der Größenordnung. Mit streng definierten Streuungen lautet die Grenze $\\frac{h}{4\\pi}$.' },
        'Das ist keine Schwäche der Messgeräte. Man kann keinen Zustand herstellen, in dem Ort und Impuls zugleich genau festliegen. Misst man den Ort sehr genau, ist danach der Impuls entsprechend unbestimmt. Eine genaue Bahn wie in der klassischen Mechanik gibt es darum nicht.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Elektronenbeugung (Demonstration)', frage: 'Zeigen Elektronen Welleneigenschaften?',
      material: ['Elektronenbeugungsröhre mit Graphitfolie (Schulgerät)', 'Hochspannungsnetzgerät bis 7 kV mit Strombegrenzung', 'Messschieber', 'kleiner Magnet'],
      sicherheit: 'Hochspannung: Nur die Lehrkraft baut auf und bedient. Die Röhre ist evakuiert und darf nicht angestoßen werden.',
      schritte: ['Heize die Kathode vor und erhöhe die Spannung langsam.', 'Beobachte den Leuchtschirm im abgedunkelten Raum.', 'Miss die Ringdurchmesser bei mehreren Spannungen.', 'Halte den Magneten vorsichtig an den Röhrenhals.'],
      beobachtung: 'Um einen hellen Mittelfleck erscheinen zwei unscharfe grüne Ringe. Bei höherer Spannung werden sie kleiner. Der Magnet verschiebt das ganze Bild, also bestehen die Strahlen aus geladenen Teilchen. Die Ränder sind breit, die Messwerte streuen um einige Prozent.',
      auswertung: ['Ringe entstehen durch Interferenz, also haben die Elektronen eine Wellenlänge. Trage $r$ über $\\frac{1}{\\sqrt{U}}$ auf: Die Punkte liegen annähernd auf einer Ursprungsgeraden.'] },
    { titel: 'Doppelspalt mit sehr schwachem Licht (Modell zum Verstehen)', frage: 'Was bleibt von Interferenz, wenn du den Weg markierst?',
      material: ['Laserpointer (Klasse 1 oder 2)', 'Doppelspalt aus der Schulsammlung', 'vier Stücke Polarisationsfolie', 'Schirm in 2 m Abstand'],
      sicherheit: 'Nie in den Laserstrahl oder seine Spiegelungen blicken.',
      schritte: ['Stelle eine Folie mit der Durchlassrichtung unter 45° zwischen Laser und Doppelspalt und erzeuge das Streifenmuster am Schirm.', 'Klebe vor jeden Spalt eine Polarisationsfolie, beide mit senkrechter Durchlassrichtung.', 'Ersetze eine davon durch eine Folie mit waagerechter Durchlassrichtung.', 'Halte die vierte Folie unter 45° zwischen Spalt und Schirm.'],
      beobachtung: 'Bei gleicher Richtung bleiben die Streifen. Bei gekreuzten Folien verschwinden sie, übrig bleibt ein breiter heller Fleck. Mit der dritten Folie unter 45° kehren die Streifen schwächer zurück. Das Ankleben ist fummelig, kleine Überlappungen stören.',
      auswertung: ['Gekreuzte Folien machen die Wege unterscheidbar, also gibt es kein Muster. Die 45°-Folie löscht diese Unterscheidung wieder. Der Versuch nutzt viele Photonen zugleich, das Ergebnis gilt aber auch für einzelne.'] },
  ],
  merken: [
    { titel: 'de Broglie', text: 'Jedem Quantenobjekt mit Impuls $p$ gehört die Wellenlänge $\\lambda = \\frac{h}{p}$.' },
    { titel: 'Elektronen', text: 'Nach Beschleunigung mit $U$ gilt $\\lambda = \\frac{h}{\\sqrt{2 m_e e U}}$.' },
    { titel: 'Zufall mit Gesetz', text: 'Der einzelne Nachweisort ist zufällig, die Verteilung vieler Nachweise liegt fest.' },
    { titel: 'Superposition', text: 'Nicht unterscheidbare Möglichkeiten interferieren.' },
    { titel: 'Komplementarität', text: 'Weginformation und Interferenzmuster schließen sich aus.' },
    { titel: 'Modelle', text: 'Weder das Teilchenmodell noch das klassische Wellenmodell beschreibt ein Quantenobjekt vollständig.' },
    { titel: 'Nur eA', text: '$|\\psi|^2$ ist die Nachweiswahrscheinlichkeitsdichte. Es gilt $\\Delta x \\cdot \\Delta p_x \\geq h$.' },
  ],
  uebungen: [
    { id: 'materiewellen', titel: 'de-Broglie-Wellenlänge', text: 'Wellenlängen und Impulse berechnen',
      leicht: [
        () => { const v = z.aus([1, 2, 3, 5]), l = H / (ME * v * 1e6) * 1e9; return { art: 'zahl', frage: `Elektronen bewegen sich mit $${v} \\cdot 10^{6}$ m/s. Welche de-Broglie-Wellenlänge haben sie, in nm? ($m_e = 9{,}109 \\cdot 10^{-31}$ kg)`, sym: '\\lambda', wert: l, einheit: 'nm', st: 3, fallen: [{ wert: (H / (v * 1e6)) * 1e9, hinweis: 'Im Nenner steht der Impuls, also Masse mal Geschwindigkeit.' }], weg: [`$p = m v = 9{,}109 \\cdot 10^{-31} \\cdot ${v} \\cdot 10^{6}\\,\\text{kg·m/s} = ${tz(ME * v * 1e6 * 1e24, 3)} \\cdot 10^{-24}\\,\\text{kg·m/s}$`, `$\\lambda = \\frac{h}{p} = ${tz(l, 3)}\\,\\text{nm}$`] }; },
        { frage: 'Zwei Elektronen haben den Impuls $p$ und $2p$. Welches hat die größere Wellenlänge?', richtig: 'das mit dem Impuls p', falsch: ['das mit dem Impuls 2p', 'beide die gleiche'] },
        { frage: 'Warum bemerkt man die Welleneigenschaft eines Fußballs nicht?', richtig: 'Sein Impuls ist so groß, dass die Wellenlänge unmessbar klein ist.', falsch: ['Nur geladene Körper haben eine Wellenlänge, ein Fußball ist aber ungeladen.', 'Die Formel gilt nur für Licht.'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Je größer die Beschleunigungsspannung, desto {größer} der Impuls und desto {kleiner} die Wellenlänge.', dazu: ['gleich', 'konstanter'] },
      ],
      mittel: [
        () => { const U = z.aus([100, 150, 400, 1000, 2500, 5000]), l = lam(U); return { art: 'zahl', frage: `Elektronen werden aus der Ruhe mit ${de(U)} V beschleunigt. Welche Wellenlänge haben sie danach, in pm?`, sym: '\\lambda', wert: l, einheit: 'pm', st: 1, fallen: [{ wert: l * Math.SQRT2, hinweis: 'Unter der Wurzel steht $2 m_e e U$.' }, { wert: (H / (2 * ME * E * U)) * 1e12, hinweis: 'Die Wurzel fehlt.' }], weg: ['$\\lambda = \\frac{h}{\\sqrt{2 m_e e U}}$', `$\\sqrt{2 m_e e U} = ${tz(Math.sqrt(2 * ME * E * U) * 1e24, 2)} \\cdot 10^{-24}\\,\\text{kg·m/s}$`, `$\\lambda = ${tz(l, 1)}\\,\\text{pm}$`] }; },
        () => { const l = z.aus([10, 20, 50, 100]), U = H ** 2 / (2 * ME * E * (l * 1e-12) ** 2); return { art: 'zahl', frage: `Elektronen sollen die Wellenlänge ${l} pm haben. Welche Beschleunigungsspannung brauchst du?`, sym: 'U', wert: U, einheit: 'V', st: 0, fallen: [{ wert: U * 2, hinweis: 'Im Nenner steht $2 m_e e \\lambda^2$.' }], weg: ['Nach $U$ umstellen: $U = \\frac{h^2}{2 m_e e \\lambda^2}$', `$U = \\frac{(6{,}626 \\cdot 10^{-34})^2}{2 \\cdot 9{,}109 \\cdot 10^{-31} \\cdot 1{,}602 \\cdot 10^{-19} \\cdot (${l} \\cdot 10^{-12})^2}\\,\\text{V} = ${tz(U, 0)}\\,\\text{V}$`] }; },
        { frage: 'Die Beschleunigungsspannung wird vervierfacht. Wie ändert sich die Wellenlänge?', richtig: 'Sie halbiert sich.', falsch: ['Sie sinkt auf ein Viertel.', 'Sie verdoppelt sich.', 'Sie sinkt auf ein Sechzehntel.'], warum: { 'Sie sinkt auf ein Viertel.': 'Die Spannung steht unter der Wurzel.' } },
        { frage: 'Elektron und Proton haben dieselbe Geschwindigkeit. Wer hat die größere Wellenlänge?', richtig: 'das Elektron', falsch: ['das Proton', 'beide die gleiche'], erkl: 'Das Elektron hat die viel kleinere Masse, also den kleineren Impuls.' },
      ],
      schwer: [
        () => { const U = z.aus([200, 500, 1000, 2000]), l = lam(U), lp = l / Math.sqrt(1836.15); return { art: 'zahl', frage: `Ein Proton (1836-fache Elektronenmasse) und ein Elektron durchlaufen dieselbe Spannung ${U} V. Das Elektron hat ${de(l, 1)} pm Wellenlänge. Welche hat das Proton?`, sym: '\\lambda_p', wert: lp, einheit: 'pm', st: 3, fallen: [{ wert: l / 1836.15, hinweis: 'Bei gleicher Spannung ist die Energie gleich, nicht die Geschwindigkeit: $p = \\sqrt{2 m E}$.' }], weg: ['Gleiche Energie $eU$, also $p = \\sqrt{2 m e U}$ und $\\lambda \\sim \\frac{1}{\\sqrt m}$.', `$\\lambda_p = \\frac{${tz(l, 1)}\\,\\text{pm}}{\\sqrt{1836}} = ${tz(lp, 3)}\\,\\text{pm}$`] }; },
        () => { const U = z.aus([3, 4, 5, 6]), l = lam(U * 1000), r = (135 * l) / 213; return { art: 'zahl', frage: `Nur eA: In einer Beugungsröhre ist der Schirm 135 mm von der Graphitfolie entfernt, der Netzebenenabstand ist 213 pm. Welchen Radius hat der erste Ring bei ${U} kV? Nutze die Näherung für kleine Winkel.`, sym: 'r', wert: r, einheit: 'mm', tol: 0.02, st: 1, fallen: [{ wert: r / 2, hinweis: 'Der Strahl wird um $2\\vartheta$ abgelenkt, nicht um $\\vartheta$.' }], weg: [`$\\lambda = \\frac{h}{\\sqrt{2 m_e e U}} = ${tz(l, 2)}\\,\\text{pm}$`, '$2 d \\vartheta \\approx \\lambda$ und $r \\approx L \\cdot 2\\vartheta = L \\frac{\\lambda}{d}$', `$r = 135\\,\\text{mm} \\cdot \\frac{${tz(l, 2)}}{213} = ${tz(r, 1)}\\,\\text{mm}$`] }; },
        () => { const dx = z.aus([0.1, 0.2, 0.5, 1]), dv = H / (ME * dx * 1e-9) / 1000; return { art: 'zahl', frage: `Nur eA: Ein Elektron ist auf $\\Delta x = ${tz(dx)}$ nm eingeschränkt. Wie groß ist nach $\\Delta x \\cdot \\Delta p_x \\geq h$ mindestens die Unbestimmtheit seiner Geschwindigkeit, in km/s?`, sym: '\\Delta v', wert: dv, einheit: 'km/s', st: 0, weg: [`$\\Delta p = \\frac{h}{\\Delta x} = ${tz((H / (dx * 1e-9)) * 1e24, 3)} \\cdot 10^{-24}\\,\\text{kg·m/s}$`, `$\\Delta v = \\frac{\\Delta p}{m_e} = ${tz(dv, 0)}\\,\\text{km/s}$`] }; },
        { art: 'offen', frage: 'Leite die Formel für die de-Broglie-Wellenlänge von Elektronen her, die mit der Spannung U beschleunigt wurden.', muster: 'Energieerhaltung: eU = ½ m v². Mit p = m v folgt eU = p²/(2m), also p = √(2 m e U). Einsetzen in λ = h/p ergibt λ = h/√(2 m e U). Gültig, solange v deutlich kleiner als c ist.', punkte: ['eU gleich Bewegungsenergie', 'Impuls ausdrücken', 'in λ = h/p einsetzen', 'nichtrelativistische Näherung'] },
      ] },
    { id: 'doppelspalt', titel: 'Doppelspalt und Wesenszüge', text: 'Quantenobjekte beschreiben',
      leicht: [
        { frage: 'Was sieht man, wenn erst zehn Elektronen durch den Doppelspalt auf den Schirm gelangt sind?', richtig: 'zehn einzelne Punkte an scheinbar zufälligen Stellen', falsch: ['ein sehr schwaches, aber vollständiges Streifenmuster', 'zwei scharfe Striche hinter den Spalten'] },
        { frage: 'Was lässt sich für ein einzelnes Elektron vorhersagen?', richtig: 'nur die Wahrscheinlichkeit für die Nachweisorte', falsch: ['der genaue Nachweisort', 'gar nichts, auch keine Wahrscheinlichkeit'] },
        { art: 'sortieren', frage: 'Welches Verhalten gehört wozu?', gruppen: { 'nur klassisches Kügelchen': ['hat auf jedem Weg eine bestimmte Bahn', 'ergibt hinter zwei Spalten die Summe der Einzelmuster'], 'Elektron und Photon': ['ergibt ohne Weginformation Streifen', 'Nachweisort ist nur statistisch vorhersagbar'] } },
        { art: 'zuordnen', frage: 'Ordne die Wesenszüge zu.', paare: [['einzelne Treffer sind zufällig', 'stochastische Vorhersagbarkeit'], ['ununterscheidbare Möglichkeiten überlagern sich', 'Superposition'], ['Weg bekannt, Muster weg', 'Komplementarität'], ['viele Treffer bilden stets dieselbe Verteilung', 'Determiniertheit der Zufallsverteilung']] },
        { frage: 'Wer wies 1961 die Interferenz von Elektronen an mehreren Spalten nach?', richtig: 'Jönsson', falsch: ['Einstein', 'Compton', 'Rutherford'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Kennt man die {Weginformation}, verschwindet das {Interferenzmuster}.', dazu: ['Ladung', 'Wellenlänge'] },
      ],
      mittel: [
        { frage: 'Die Elektronen kommen so selten, dass nie zwei zugleich unterwegs sind. Was ergibt sich nach sehr vielen?', richtig: 'dasselbe Streifenmuster wie bei hoher Intensität', falsch: ['zwei Streifen ohne Interferenz', 'eine gleichmäßige Verteilung'], warum: { 'zwei Streifen ohne Interferenz': 'Interferenz braucht keine zwei Elektronen. Jedes einzelne gehorcht der Verteilung.' } },
        { frage: 'Ein Detektor an einem Spalt meldet, ob das Elektron dort durchging. Was zeigt der Schirm?', richtig: 'eine breite Verteilung ohne Streifen', falsch: ['die gleichen Streifen', 'nur noch Treffer hinter dem Spalt mit dem Detektor'] },
        { frage: 'Die Information über den Weg wird gespeichert, aber von niemandem gelesen. Gibt es Streifen?', richtig: 'nein', falsch: ['ja, weil niemand nachsieht', 'ja, aber nur bei Photonen'] },
        { frage: 'Welche Aussagen über Grenzen der Modelle stimmen?', richtig: ['Das Teilchenmodell erklärt die Streifen nicht.', 'Das klassische Wellenmodell erklärt den punktförmigen Nachweis nicht.'], falsch: ['Elektronen sind kleine Wellen aus Materie, die sich auf dem Schirm ausbreiten.', 'Das Teilchenmodell erklärt alles, wenn die Teilchen sich stoßen.'] },
        { art: 'offen', frage: 'Vergleiche ein Photon und ein Elektron als Quantenobjekte.', muster: 'Beide werden als Ganzes an einer Stelle nachgewiesen, interferieren ohne Weginformation und haben λ = h/p. Das Elektron hat Ruhemasse und Ladung und kann jede Geschwindigkeit unter c haben, das Photon hat keine Ruhemasse, keine Ladung und bewegt sich im Vakuum mit c.', punkte: ['eine Gemeinsamkeit beim Verhalten', 'λ = h/p für beide', 'ein Unterschied wie Masse oder Ladung'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Erkläre mit dem Zufall beim Einzelereignis und der festen Verteilung, wie aus Punkten Streifen werden.', muster: 'Jedes Elektron landet an einem zufälligen Ort, die Wahrscheinlichkeit dafür ist aber durch die Anordnung festgelegt: groß in den Maxima, fast null in den Minima. Bei vielen Elektronen nähern sich die Häufigkeiten dieser Verteilung an, die Streifen werden sichtbar.', punkte: ['einzelner Ort zufällig', 'Wahrscheinlichkeit fest', 'viele Treffer zeigen die Verteilung'] },
        { frage: 'Nur eA: An einem Ort stehen die beiden Zeiger gleicher Länge um 120° gegeneinander. Wie groß ist die Intensität im Vergleich zu einem Spalt allein ($I_1$)?', richtig: '$I_1$', falsch: ['$2 I_1$', '$0$', '$4 I_1$'], erkl: 'Die Zeiger bilden mit dem Summenzeiger ein gleichseitiges Dreieck.' },
        { frage: 'Nur eA: Mach-Zehnder, Phasenunterschied 180°, keine Weginformation. Wo kommen die Photonen an?', richtig: 'alle in Detektor 2', falsch: ['alle in Detektor 1', 'je zur Hälfte', 'in keinem, sie löschen sich aus'], warum: { 'in keinem, sie löschen sich aus': 'Was an einem Ausgang ausgelöscht wird, erscheint am anderen. Die Energie bleibt erhalten.' } },
        { frage: 'Nur eA: Was gilt für verschränkte Photonen?', richtig: ['Die Messergebnisse der Partner sind miteinander verknüpft.', 'Jedes einzelne Ergebnis ist zufällig.'], falsch: ['Man kann damit Nachrichten schneller als das Licht senden.', 'Die Verknüpfung endet ab einigen Metern Abstand.'] },
        { frage: 'Nur eA: Was bedeutet $\\Delta x \\cdot \\Delta p_x \\geq h$?', richtig: 'Ort und Impuls lassen sich nicht zugleich beliebig genau festlegen.', falsch: ['Unsere heutigen Messgeräte sind für so kleine Objekte noch nicht genau genug.', 'Jede Ortsmessung ist um h falsch.'] },
        { art: 'offen', frage: 'Warum spricht man bei der Quantenphysik von einem Paradigmenwechsel?', muster: 'Die klassische Physik geht von Objekten mit bestimmten Bahnen und vorhersagbarem Verhalten aus. Die Quantenphysik liefert für Einzelereignisse nur Wahrscheinlichkeiten, kennt Überlagerung der Möglichkeiten und keine Bahn. Das ändert grundlegende Annahmen und ist zugleich Grundlage moderner Technik.', punkte: ['klassisch: Bahn und Determinismus', 'quantenphysikalisch: Wahrscheinlichkeiten und Überlagerung', 'Bedeutung für Wissenschaft oder Technik'] },
      ] },
  ],
};
