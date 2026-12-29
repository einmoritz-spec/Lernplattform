import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// y(t)-Diagramm einer Sinusschwingung als SVG
function yt({ amp, T, tMax, dt, alt }) {
  const X = (t) => 46 + (t / tMax) * 296, Y = (y) => 122 - (y / amp) * 80;
  const Tx = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" fill="var(--text)">${t}</text>`;
  const L = (x1, y1, x2, y2, f, w = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}"/>`;
  let g = '';
  for (let t = 0; t <= tMax + 1e-9; t += dt) g += L(X(t), 36, X(t), 208, 'var(--linie-stark)') + Tx(X(t), 226, de(t));
  for (const y of [-amp, 0, amp]) g += L(46, Y(y), 342, Y(y), y ? 'var(--linie-stark)' : 'var(--text)', y ? 1 : 1.5) + Tx(40, Y(y) + 5, de(y), 'end');
  g += L(46, 30, 46, 208, 'var(--text)', 2) + Tx(352, 244, 't in s', 'end') + Tx(8, 20, 'y in cm', 'start');
  g += `<polyline points="${Array.from({ length: 121 }, (_, i) => (i / 120) * tMax).map((t) => `${X(t)},${Y(amp * Math.sin((2 * Math.PI * t) / T))}`).join(' ')}" fill="none" stroke="var(--z-violett)" stroke-width="3.5"/>`;
  return { svg: `<svg viewBox="0 0 360 252" role="img" aria-label="${alt}">${g}</svg>`, alt, breit: 380 };
}
const D1 = yt({ amp: 4, T: 0.8, tMax: 2, dt: 0.2, alt: 'y(t)-Diagramm: Sinuskurve, die bei null beginnt, Ausschläge bis plus und minus 4 cm, nach 0,2 s erstmals plus 4 cm, nach 0,8 s eine volle Schwingung.' });

export default {
  einstieg: 'Eine Schaukel braucht für jedes Hin und Her fast gleich lange, ob du weit oder nur ein wenig ausschwingst. Wovon die Zeit wirklich abhängt, zeigen ein Gewicht an einer Feder und ein Faden mit einer Schraube.',
  abschnitte: [
    { titel: 'Was schwingt und wie man es beschreibt', teile: [
      'Eine **mechanische Schwingung** ist eine Bewegung, bei der ein Körper sich immer wieder um eine Ruhelage hin und her bewegt und dabei in gleichen Zeiten denselben Zustand wieder erreicht. Damit sie entsteht, braucht es eine stabile Ruhelage, eine **Rückstellkraft** dorthin, die Trägheit des Körpers und eine Energiezufuhr zum Start.',
      'Beispiele sind Federschwinger, Pendel, schwingende Saiten und Drehschwingungen einer Unruh. Schwingt ein Pendel immer in derselben senkrechten Ebene, heißt diese seine **Schwingungsebene**.',
      { art: 'tabelle', kopf: ['Kenngröße', 'Bedeutung', 'Einheit'], zeilen: [['Elongation $y$', 'augenblickliche Auslenkung aus der Ruhelage, mit Vorzeichen', 'm'], ['Amplitude $y_{max}$', 'größte Auslenkung', 'm'], ['Periodendauer $T$', 'Zeit für eine volle Schwingung', 's'], ['Frequenz $f = \\frac1T$', 'Schwingungen je Sekunde', 'Hz'], ['Kreisfrequenz $\\omega = 2\\pi f$', 'Winkelgeschwindigkeit am Einheitskreis', '1/s']] },
      'Die Aufzeichnung der Elongation über der Zeit ist das $y(t)$-Diagramm. Eine volle Periode führt von der Ruhelage nach oben, zurück, nach unten und wieder zur Ruhelage.',
    ] },
    { titel: 'Harmonische Schwingung und Einheitskreis', teile: [
      'Läuft ein Punkt gleichförmig auf einem Kreis und betrachtest du nur seine Höhe, erhältst du eine **harmonische Schwingung**. Der Drehwinkel $\\varphi = \\omega t$ heißt **Phase**.',
      { art: 'formel', tex: 'y(t) = y_{max} \\cdot \\sin(\\omega t)', groessen: [['y_{max}', 'Amplitude', 'm'], ['\\omega', 'Kreisfrequenz', '1/s']], text: 'Start in der Ruhelage nach oben. Beim Start in der größten Auslenkung gilt $y = y_{max} \\cos(\\omega t)$. Rechne im Bogenmaß.' },
      { art: 'modul', laden: () => import('../module/schwingungen-kreis.js'), titel: 'Vom Kreis zur Sinuskurve', text: 'Starte die Bewegung. Ändere dann Amplitude, Periodendauer und Startphase einzeln und beobachte, was sich an der Kurve ändert.' },
      'Zwei Schwingungen gleicher Frequenz können gegeneinander verschoben sein. Die **Phasendifferenz** $\\Delta\\varphi$ gibt an, um welchen Winkel. Bei $\\Delta\\varphi = 0$ sind sie **gleichphasig**, bei $\\pi$ **gegenphasig**.',
      { art: 'mehr', titel: 'Nur eA: Anfangsphase und Ableitungen', teile: [
        'Startet die Schwingung irgendwo, schreibst du $y(t) = y_{max} \\sin(\\omega t + \\varphi_0)$ mit der **Anfangsphase** $\\varphi_0$.',
        'Ableiten liefert $v(t) = y_{max}\\,\\omega \\cos(\\omega t + \\varphi_0)$ und $a(t) = -y_{max}\\,\\omega^2 \\sin(\\omega t + \\varphi_0) = -\\omega^2 y(t)$.',
      ] },
    ] },
    { titel: 'Der Federschwinger', teile: [
      'An einer Feder mit der Federkonstante $D$ hängt oder liegt ein Körper der Masse $m$. Lenkst du ihn um $y$ aus, wirkt die Rückstellkraft $F = -D y$. Das Minus sagt: Die Kraft zeigt immer zur Ruhelage zurück.',
      { art: 'merke', titel: 'Lineares Kraftgesetz', text: 'Ist die Rückstellkraft proportional zur Auslenkung und ihr entgegen gerichtet, schwingt der Körper harmonisch. Ein solches System heißt **harmonischer Oszillator**.' },
      { art: 'formel', tex: 'T = 2\\pi \\sqrt{\\frac{m}{D}}', groessen: [['T', 'Periodendauer', 's'], ['m', 'Masse', 'kg'], ['D', 'Federkonstante', 'N/m']] },
      'Die Periodendauer hängt nicht von der Amplitude ab. Beim senkrechten Federschwinger verschiebt die Gewichtskraft nur die Ruhelage, die Formel bleibt.',
      'Beim Schwingen wandelt sich Energie um: In den Umkehrpunkten steckt alles als Spannenergie in der Feder, in der Ruhelage als Bewegungsenergie im Körper. Beim senkrechten Schwinger zählt die Höhenenergie mit, gerechnet wird dann ab der Ruhelage. Ohne Reibung bleibt die Summe $E = \\frac{D}{2} y_{max}^2 = \\frac{m}{2} v_{max}^2$ gleich.',
      { art: 'modul', laden: () => import('../module/schwingungen-feder.js'), titel: 'Federschwinger mit Energie', text: 'Vervierfache die Masse und vergleiche die Periodendauer. Ändere dann nur die Amplitude.' },
      'Das Modell hat Grenzen. Eine überdehnte Feder folgt nicht mehr dem hookeschen Gesetz, Reibung nimmt Energie weg, und eine schwere Feder schwingt selbst mit.',
      { art: 'mehr', titel: 'Herleitung der Periodendauer', teile: [
        'Die Bewegungsgleichung ist $m \\ddot y = -D y$. Mit $y = y_{max} \\sin\\omega t$ ist $\\ddot y = -\\omega^2 y$. Einsetzen ergibt $-m \\omega^2 y = -D y$, also $\\omega^2 = \\frac{D}{m}$ und $T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{m}{D}}$.',
      ] },
      { art: 'mehr', titel: 'Nur eA: Das Fadenpendel', teile: [
        'Beim Fadenpendel treibt der Anteil $-m g \\sin\\varphi$ der Gewichtskraft zurück. Für kleine Winkel (bis etwa 10°) gilt $\\sin\\varphi \\approx \\varphi = \\frac{s}{l}$, die **Kleinwinkelnäherung**. Dann ist $F = -\\frac{m g}{l} s$ linear, mit $D = \\frac{mg}{l}$.',
        { art: 'formel', tex: 'T = 2\\pi \\sqrt{\\frac{l}{g}}', groessen: [['l', 'Pendellänge bis zur Mitte des Pendelkörpers', 'm'], ['g', 'Fallbeschleunigung', 'm/s²']] },
        'Die Masse kürzt sich heraus. Bei großen Ausschlägen wird die Periodendauer etwas länger als nach der Formel.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Federschwinger', frage: 'Wie hängt die Periodendauer von der angehängten Masse ab?',
      material: ['Schraubenfeder aus der Schulsammlung', 'Stativ', 'Massestücke zu 50 g', 'Stoppuhr', 'Lineal'],
      sicherheit: 'Überlaste die Feder nicht und stelle das Stativ kippsicher auf.',
      schritte: ['Bestimme $D$ aus der Verlängerung bei bekannter Gewichtskraft.', 'Hänge 100 g an, lenke wenig aus und miss die Zeit für 10 Schwingungen.', 'Wiederhole für 150 g bis 300 g.', 'Trage $T^2$ über $m$ auf und zeichne eine Ausgleichsgerade.'],
      beobachtung: 'Die Periodendauer wächst mit der Masse, aber nicht proportional. $T^2$ über $m$ liegt nahe an einer Geraden, die oft nicht genau durch den Ursprung geht.',
      auswertung: ['Aus $T^2 = \\frac{4\\pi^2}{D} m$ ist die Steigung $\\frac{4\\pi^2}{D}$. Der Achsenabschnitt entsteht, weil ein Teil der Federmasse mitschwingt. Vergleiche das so bestimmte $D$ mit dem statisch gemessenen.'] },
    { titel: 'Schwingung per Video aufzeichnen', frage: 'Ist der Verlauf eines echten Pendels eine Sinuskurve?',
      material: ['Schnur von etwa 1 m', 'kleiner schwerer Körper', 'Smartphone auf festem Stand', 'Videoanalyse-App'],
      schritte: ['Lenke das Pendel um weniger als 10° aus und lass es los.', 'Filme einige Schwingungen von vorn.', 'Verfolge den Pendelkörper in der App und zeichne $y(t)$.', 'Lege eine Sinusfunktion darüber.'],
      beobachtung: 'Die Messpunkte folgen gut einer Sinuskurve. Über viele Schwingungen nimmt die Amplitude langsam ab. Verwackelte Bilder streuen die Punkte.',
      auswertung: ['Lies Amplitude und $T$ ab und vergleiche $T$ mit $2\\pi\\sqrt{l/g}$. Abweichungen kommen vor allem von der schwer messbaren Pendellänge und der Dämpfung.'] },
  ],
  merken: [
    { titel: 'Schwingung', text: 'Wiederkehrende Bewegung um eine Ruhelage durch Rückstellkraft und Trägheit.' },
    { titel: 'Kenngrößen', text: '$f = \\frac1T$, $\\omega = 2\\pi f$. Elongation ist der Augenblickswert, Amplitude der größte Wert.' },
    { titel: 'Sinusgesetz', text: '$y(t) = y_{max}\\sin(\\omega t)$, beim Start oben $y_{max} \\cos(\\omega t)$.' },
    { titel: 'Harmonischer Oszillator', text: 'Er entsteht durch ein lineares Kraftgesetz $F = -D y$.' },
    { titel: 'Federschwinger', text: '$T = 2\\pi\\sqrt{m/D}$, unabhängig von der Amplitude.' },
    { titel: 'Energie', text: 'Spann- und Bewegungsenergie wandeln sich ineinander um, $E = \\frac{D}{2}y_{max}^2$.' },
  ],
  uebungen: [
    { id: 'kenngroessen', titel: 'Kenngrößen und Diagramme', text: 'y(t)-Diagramme lesen, Sinusfunktion anwenden',
      leicht: [
        () => { const T = z.aus([0.2, 0.4, 0.5, 2, 4, 5]); return { art: 'zahl', frage: `Ein Pendel hat die Periodendauer ${de(T)} s. Wie groß ist die Frequenz?`, sym: 'f', wert: 1 / T, einheit: 'Hz', fallen: [{ wert: T, hinweis: 'Frequenz ist der Kehrwert der Periodendauer.' }], weg: [`$f = \\frac1T = \\frac{1}{${tz(T)}\\,\\text{s}} = ${tz(1 / T)}\\,\\text{Hz}$`] }; },
        { bild: D1, frage: 'Wie groß ist die Periodendauer?', richtig: '0,8 s', falsch: ['0,4 s', '0,2 s', '2 s'], warum: { '0,4 s': 'Nach 0,4 s ist erst eine halbe Schwingung vorbei: Der Körper bewegt sich dann nach unten.' }, erkl: 'Von null bis zur vollen Schwingung vergehen 0,8 s.' },
        { bild: D1, frage: 'Wie groß ist die Amplitude?', richtig: '4 cm', falsch: ['8 cm', '2 cm', '0 cm'], warum: { '8 cm': 'Das ist der Weg von ganz unten nach ganz oben. Die Amplitude zählt ab der Ruhelage.' }, erkl: 'Die Amplitude ist der größte Ausschlag von der Ruhelage aus.' },
        { art: 'zuordnen', frage: 'Ordne zu.', paare: [['Elongation', 'augenblickliche Auslenkung'], ['Amplitude', 'größte Auslenkung'], ['Periodendauer', 'Zeit für eine Schwingung'], ['Frequenz', 'Schwingungen je Sekunde']], erkl: 'Die Begriffe beschreiben Auslenkung und Zeitverlauf.' },
        { frage: 'Zwei gleiche Pendel schwingen gegenphasig. Was bedeutet das?', richtig: 'Ist eines ganz links, ist das andere ganz rechts.', falsch: ['Sie haben verschiedene Frequenzen.', 'Sie sind immer am selben Ort.'], warum: { 'Sie haben verschiedene Frequenzen.': 'Verschiedene Frequenzen geben keine feste Phasenlage.', 'Sie sind immer am selben Ort.': 'Am selben Ort sind sie nur beim Durchgang durch die Mitte.' }, erkl: 'Gegenphasig heißt um eine halbe Periode versetzt.' },
      ],
      mittel: [
        () => { const A = z.ganz(3, 10), T = z.aus([2, 4, 6, 12]), k = z.aus([1 / 12, 1 / 6, 1 / 8, 1 / 3]), t = k * T, y = A * Math.sin(2 * Math.PI * k); return { art: 'zahl', frage: `Eine Schwingung beginnt in der Ruhelage nach oben, $y_{max} = ${A}\\,\\text{cm}$, $T = ${T}\\,\\text{s}$. Wie groß ist die Elongation nach ${de(t, 3)} s?`, sym: 'y', wert: y, einheit: 'cm', st: 2, tol: 0.02, fallen: [{ wert: A * Math.sin((2 * Math.PI * k * Math.PI) / 180), hinweis: 'Der Taschenrechner muss im Bogenmaß rechnen.' }, { wert: A * k * 4, hinweis: 'Die Elongation wächst nicht gleichmäßig. Benutze den Sinus.' }], weg: [`$\\omega t = \\frac{2\\pi}{T} t = 2\\pi \\cdot \\frac{t}{T}$, hier $t/T = ${tz(k, 4)}$`, `$y = ${A}\\,\\text{cm} \\cdot \\sin(${tz(2 * Math.PI * k, 4)}) = ${tz(y, 2)}\\,\\text{cm}$`] }; },
        () => { const f = z.aus([2, 5, 10, 50]); return { art: 'zahl', frage: `Wie groß ist die Kreisfrequenz bei $f = ${f}\\,\\text{Hz}$?`, sym: '\\omega', wert: 2 * Math.PI * f, einheit: '1/s', st: 1, fallen: [{ wert: f / (2 * Math.PI), hinweis: '$\\omega = 2\\pi f$.' }], weg: [`$\\omega = 2\\pi \\cdot ${f}\\,\\text{Hz} = ${tz(2 * Math.PI * f, 1)}\\,\\text{s}^{-1}$`] }; },
        { bild: D1, frage: 'Zu welcher Zeit bewegt sich der Körper am schnellsten?', richtig: 'bei 0,4 s', falsch: ['bei 0,2 s', 'bei 0,6 s'], warum: { 'bei 0,2 s': 'Dort ist er im oberen Umkehrpunkt und steht für einen Augenblick.', 'bei 0,6 s': 'Auch das ist ein Umkehrpunkt.' }, erkl: 'Die Kurve ist beim Durchgang durch die Ruhelage am steilsten.' },
        { frage: 'Welche Funktion passt, wenn man den Körper ganz oben loslässt und dann die Zeit startet?', richtig: '$y = y_{max}\\cos(\\omega t)$', falsch: ['$y = y_{max}\\sin(\\omega t)$', '$y = -y_{max}\\cos(\\omega t)$'], warum: { '$y = y_{max}\\sin(\\omega t)$': 'Der Sinus beginnt bei null, also in der Ruhelage.', '$y = -y_{max}\\cos(\\omega t)$': 'Das wäre Loslassen ganz unten.' }, erkl: 'Der Kosinus beginnt bei $t = 0$ mit dem größten Wert.' },
      ],
      schwer: [
        () => { const A = z.aus([2, 5, 8]), f = z.aus([1, 2, 4]), v = 2 * Math.PI * f * A; return { art: 'zahl', frage: `Ein Körper schwingt harmonisch mit ${A} cm Amplitude und ${f} Hz. Wie groß ist seine größte Geschwindigkeit?`, sym: 'v_{max}', wert: v, einheit: 'cm/s', st: 1, fallen: [{ wert: f * A, hinweis: 'Es fehlt der Faktor $2\\pi$.' }, { wert: 4 * f * A, hinweis: 'Das ist die mittlere Geschwindigkeit. In der Ruhelage ist er schneller.' }], weg: ['$v_{max} = \\omega y_{max} = 2\\pi f y_{max}$', `$v_{max} = 2\\pi \\cdot ${f} \\cdot ${A}\\,\\text{cm/s} = ${tz(v, 1)}\\,\\text{cm/s}$`] }; },
        () => { const T = z.aus([1.2, 2.4, 3.6, 4.8, 6]); return { art: 'zahl', frage: `Eine Schwingung startet in der Ruhelage nach oben, $T = ${tz(T)}\\,\\text{s}$. Nach welcher Zeit ist die Elongation erstmals halb so groß wie die Amplitude?`, sym: 't', wert: T / 12, einheit: 's', st: 2, fallen: [{ wert: T / 8, hinweis: 'Die Elongation wächst nicht gleichmäßig. Löse $\\sin(\\omega t) = 0{,}5$.' }], weg: ['$\\sin(\\omega t) = \\frac12$, also $\\omega t = \\frac{\\pi}{6}$', `$t = \\frac{T}{12} = ${tz(T / 12, 2)}\\,\\text{s}$`] }; },
        { art: 'offen', frage: 'Erkläre mit Kraft und Trägheit, warum der Körper eines Federschwingers nicht in der Ruhelage stehen bleibt.', muster: 'Auf dem Weg zur Ruhelage beschleunigt ihn die Rückstellkraft. In der Ruhelage ist die Kraft null, er hat aber die größte Geschwindigkeit und bewegt sich wegen seiner Trägheit weiter. Danach bremst ihn die nun entgegengesetzte Kraft bis zum Umkehrpunkt und beschleunigt ihn zurück.', punkte: ['Kraft in der Ruhelage null', 'größte Geschwindigkeit, Trägheit', 'Rückstellkraft kehrt ihre Richtung um'], erkl: 'Eine Kraft von null bedeutet nur, dass sich die Geschwindigkeit gerade nicht ändert, nicht dass sie null ist.' },
      ] },
    { id: 'feder', titel: 'Federschwinger', text: 'Periodendauer und Energie',
      leicht: [
        { frage: 'Was geschieht mit der Frequenz, wenn du eine härtere Feder nimmst?', richtig: 'Sie wird größer.', falsch: ['Sie wird kleiner.', 'Sie bleibt gleich.'], warum: { 'Sie wird kleiner.': 'Langsamer wird sie bei weicherer Feder oder mehr Masse.', 'Sie bleibt gleich.': '$f$ hängt von $D$ ab.' }, erkl: 'Eine härtere Feder zieht stärker zurück, die Schwingung wird schneller.' },
        { frage: 'Du verdoppelst die Amplitude eines Federschwingers. Was passiert mit der Periodendauer?', richtig: 'Sie bleibt gleich.', falsch: ['Sie verdoppelt sich.', 'Sie halbiert sich.'], erkl: 'Der Weg ist länger, aber die Kräfte sind auch größer.', warum: { 'Sie verdoppelt sich.': 'Bei größerer Amplitude ist der Weg länger, die Kraft aber auch größer.', 'Sie halbiert sich.': 'Die Periodendauer ist von der Amplitude unabhängig.' } },
        { frage: 'Welche Änderung verlängert die Periodendauer?', richtig: ['eine größere Masse', 'eine weichere Feder'], falsch: ['eine härtere Feder', 'eine größere Amplitude'], warum: { 'eine härtere Feder': 'Härtere Feder verkürzt die Periode.', 'eine größere Amplitude': 'Die Amplitude ändert beim Federschwinger die Periode nicht.' }, erkl: '$T = 2\\pi \\sqrt{m/D}$.' },
        { frage: 'Wo ist die Bewegungsenergie am größten?', richtig: 'in der Ruhelage', falsch: ['in den Umkehrpunkten', 'überall gleich'], warum: { 'in den Umkehrpunkten': 'An den Umkehrpunkten steht er still.', 'überall gleich': 'Die Energie wechselt ständig zwischen beiden Formen.' }, erkl: 'Dort ist die Spannenergie null und alles ist Bewegung.' },
        { frage: 'Wohin zeigt die Rückstellkraft, wenn der Körper unterhalb der Ruhelage ist?', richtig: 'nach oben, zur Ruhelage', falsch: ['nach unten', 'in Bewegungsrichtung'], warum: { 'in Bewegungsrichtung': 'Sie hängt nur vom Ort ab, nicht davon, wohin er sich gerade bewegt.' }, erkl: 'Die Kraft zeigt immer entgegen der Auslenkung.' },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Beim harmonischen Oszillator ist die Rückstellkraft {proportional} zur Auslenkung und zeigt ihr {entgegen}.', dazu: ['umgekehrt proportional', 'nach'], erkl: 'Daraus folgt die sinusförmige Bewegung.' },
      ],
      mittel: [
        () => { const m = z.aus([0.1, 0.2, 0.5, 1]), D = z.aus([10, 20, 40, 80]), T = 2 * Math.PI * Math.sqrt(m / D); return { art: 'zahl', frage: `Welche Periodendauer hat ein Federschwinger mit $m = ${tz(m)}\\,\\text{kg}$ und $D = ${D}\\,\\text{N/m}$?`, sym: 'T', wert: T, einheit: 's', st: 2, fallen: [{ wert: 2 * Math.PI * Math.sqrt(D / m), hinweis: 'Unter der Wurzel steht $m/D$.' }, { wert: (2 * Math.PI * m) / D, hinweis: 'Die Wurzel fehlt.' }], weg: [`$T = 2\\pi\\sqrt{\\frac{m}{D}} = 2\\pi\\sqrt{\\frac{${tz(m)}}{${D}}}\\,\\text{s} = ${tz(T, 2)}\\,\\text{s}$`] }; },
        () => { const m = z.aus([100, 200, 250, 400]), T = z.aus([0.5, 0.8, 1.2]), D = (4 * Math.PI ** 2 * m) / 1000 / T ** 2; return { art: 'zahl', frage: `Mit ${m} g schwingt eine Feder mit der Periodendauer ${de(T)} s. Wie groß ist die Federkonstante?`, sym: 'D', wert: D, einheit: 'N/m', st: 1, fallen: [{ wert: D * 1000, hinweis: 'Gramm in Kilogramm umrechnen.' }, { wert: D * T, hinweis: '$T$ wird quadriert.' }], weg: ['$D = \\frac{4\\pi^2 m}{T^2}$', `$D = \\frac{4\\pi^2 \\cdot ${tz(m / 1000)}}{${tz(T)}^2}\\,\\text{N/m} = ${tz(D, 1)}\\,\\text{N/m}$`] }; },
        { frage: 'Die Masse eines Federschwingers wird vervierfacht. Wie ändert sich $T$?', richtig: 'auf das Doppelte', falsch: ['auf das Vierfache', 'auf die Hälfte', 'gar nicht'], warum: { 'auf das Vierfache': 'Vierfach wäre $T \\sim m$.', 'auf die Hälfte': 'Mehr Masse verlängert die Periode.', 'gar nicht': 'Die Masse ist in der Formel.' }, erkl: '$T \\sim \\sqrt{m}$, und $\\sqrt{4} = 2$.' },
      ],
      schwer: [
        () => { const D = z.aus([20, 50, 100]), m = z.aus([0.2, 0.5]), A = z.aus([4, 5, 10]), v = (A / 100) * Math.sqrt(D / m); return { art: 'zahl', frage: `Ein Federschwinger ($D = ${D}\\,\\text{N/m}$, $m = ${tz(m)}\\,\\text{kg}$) wird um ${A} cm ausgelenkt und losgelassen. Wie schnell ist der Körper in der Ruhelage?`, sym: 'v_{max}', wert: v, einheit: 'm/s', st: 2, fallen: [{ wert: v * 100, hinweis: 'cm in m umrechnen.' }], weg: ['$\\frac{D}{2} y_{max}^2 = \\frac{m}{2} v_{max}^2$', `$v_{max} = y_{max}\\sqrt{\\frac{D}{m}} = ${tz(A / 100)} \\cdot \\sqrt{\\frac{${D}}{${tz(m)}}}\\,\\text{m/s} = ${tz(v, 2)}\\,\\text{m/s}$`] }; },
        { art: 'zahl', frage: 'Bei welchem Bruchteil der Amplitude sind Spannenergie und Bewegungsenergie gleich groß? Gib $y / y_{max}$ an.', wert: Math.SQRT1_2, einheit: '', st: 3, fallen: [{ wert: 0.5, hinweis: 'Die Spannenergie wächst quadratisch mit $y$.' }], weg: ['$\\frac{D}{2} y^2 = \\frac12 \\cdot \\frac{D}{2} y_{max}^2$', '$\\frac{y}{y_{max}} = \\frac{1}{\\sqrt2} \\approx 0{,}707$'] },
        { art: 'offen', frage: 'Ein Astronaut soll in der Schwerelosigkeit seine Masse bestimmen. Erkläre, wie ein Federschwinger dabei hilft und warum eine gewöhnliche Waage versagt.', muster: 'Eine Waage misst die Kraft auf die Unterlage, die im freien Fall null ist. Ein an Federn befestigter Sitz schwingt auch ohne Gewichtskraft, denn die Federn liefern die Rückstellkraft. Aus T = 2π√(m/D) folgt m = D T²/(4π²), abzüglich der Sitzmasse.', punkte: ['Waage braucht Gewichtskraft', 'Schwingung braucht nur Federkraft und Trägheit', 'Masse aus T und D'], erkl: 'Die Schwingungsdauer hängt von der trägen Masse ab, und Trägheit verschwindet in der Schwerelosigkeit nicht.' },
      ] },
    { id: 'pendel', titel: 'Nur eA: Fadenpendel und Phase', text: 'Kleinwinkelnäherung und Anfangsphase',
      leicht: [
        { frage: 'Du hängst an ein Fadenpendel einen doppelt so schweren Körper gleicher Größe. Was passiert mit der Periodendauer?', richtig: 'Sie bleibt gleich.', falsch: ['Sie wird größer.', 'Sie wird kleiner.'], erkl: 'Mit der Masse wachsen Trägheit und Rückstellkraft gleich stark.', warum: { 'Sie wird größer.': 'Mehr Masse wird stärker gezogen, ist aber auch träger.', 'Sie wird kleiner.': 'Gleiches Verhältnis: Die Masse kürzt sich.' } },
        { frage: 'Wie ändert sich $T$, wenn die Pendellänge vervierfacht wird?', richtig: 'auf das Doppelte', falsch: ['auf das Vierfache', 'auf die Hälfte'], warum: { 'auf das Vierfache': 'Vierfach wäre linear.', 'auf die Hälfte': 'Längere Pendel schwingen langsamer.' }, erkl: '$T \\sim \\sqrt{l}$.' },
        { frage: 'Wovon hängt die Periodendauer eines Fadenpendels bei kleinen Ausschlägen ab?', richtig: ['von der Pendellänge', 'von der Fallbeschleunigung'], falsch: ['von der Masse', 'von der Amplitude'], warum: { 'von der Masse': 'Die Masse kürzt sich.', 'von der Amplitude': 'Bei kleinen Ausschlägen ist die Amplitude ohne Einfluss.' }, erkl: '$T = 2\\pi \\sqrt{l/g}$.' },
        { frage: 'Wann gilt $T = 2\\pi\\sqrt{l/g}$ gut?', richtig: 'bei kleinen Auslenkwinkeln', falsch: ['bei beliebig großen Ausschlägen', 'nur bei schweren Körpern'], warum: { 'bei beliebig großen Ausschlägen': 'Bei großen Ausschlägen wird $T$ länger.', 'nur bei schweren Körpern': 'Das Gewicht hat keinen Einfluss.' }, erkl: 'Nur dann gilt $\\sin\\varphi \\approx \\varphi$.' },
        { frage: 'Wie groß ist die Anfangsphase, wenn die Schwingung im oberen Umkehrpunkt beginnt (Sinusform)?', richtig: '$\\pi/2$', falsch: ['$0$', '$\\pi$', '$2\\pi$'], warum: { '$0$': 'Bei 0 beginnt sie in der Ruhelage.', '$\\pi$': 'Bei $\\pi$ beginnt sie in der Ruhelage nach unten.', '$2\\pi$': '$2\\pi$ ist dasselbe wie 0.' }, erkl: '$\\sin(\\pi/2) = 1$, also beginnt sie oben.' },
        { frage: 'Was passiert mit der Periodendauer eines Pendels auf dem Mond?', richtig: 'Sie wird größer.', falsch: ['Sie wird kleiner.', 'Sie bleibt gleich.'], warum: { 'Sie wird kleiner.': 'Schneller wäre es bei größerem $g$.', 'Sie bleibt gleich.': '$g$ steht in der Formel.' }, erkl: 'Kleineres $g$ zieht schwächer zurück.' },
      ],
      mittel: [
        () => { const l = z.aus([0.25, 0.5, 1.5, 2, 4]), T = 2 * Math.PI * Math.sqrt(l / 9.81); return { art: 'zahl', frage: `Wie groß ist die Periodendauer eines ${de(l)} m langen Fadenpendels?`, sym: 'T', wert: T, einheit: 's', st: 2, fallen: [{ wert: 2 * Math.PI * Math.sqrt(9.81 / l), hinweis: 'Unter der Wurzel steht $l/g$.' }], weg: [`$T = 2\\pi\\sqrt{\\frac{${tz(l)}}{9{,}81}}\\,\\text{s} = ${tz(T, 2)}\\,\\text{s}$`] }; },
        () => { const T = z.aus([1.5, 2, 3, 5]), l = (9.81 * T * T) / (4 * Math.PI ** 2); return { art: 'zahl', frage: `Wie lang muss ein Pendel sein, damit seine Periodendauer ${de(T)} s beträgt?`, sym: 'l', wert: l, einheit: 'm', st: 3, fallen: [{ wert: (9.81 * T) / (4 * Math.PI ** 2), hinweis: '$T$ wird quadriert.' }], weg: ['$l = \\frac{g T^2}{4\\pi^2}$', `$l = \\frac{9{,}81 \\cdot ${tz(T)}^2}{4\\pi^2}\\,\\text{m} = ${tz(l)}\\,\\text{m}$`] }; },
        { frage: '$y(t) = 3\\,\\text{cm} \\cdot \\sin(\\omega t + \\pi)$. Wie beginnt die Bewegung?', richtig: 'in der Ruhelage nach unten', falsch: ['in der Ruhelage nach oben', 'im oberen Umkehrpunkt', 'im unteren Umkehrpunkt'], warum: { 'in der Ruhelage nach oben': 'Ohne die Phase ginge es nach oben, mit $\\pi$ genau umgekehrt.', 'im oberen Umkehrpunkt': 'Oben wäre die Phase $\\pi/2$.', 'im unteren Umkehrpunkt': 'Unten wäre die Phase $3\\pi/2$.' }, erkl: 'Bei $t = 0$ ist $y = 3\\,\\text{cm} \\cdot \\sin\\pi = 0$, und dann wird der Wert negativ.' },
      ],
      schwer: [
        () => { const n = z.aus([10, 20]), l = z.aus([0.8, 1.2, 1.6]), g = z.aus([9.81, 3.73, 1.62]), t = +(n * 2 * Math.PI * Math.sqrt(l / g)).toFixed(1), W = (4 * Math.PI ** 2 * l * n * n) / (t * t); return { art: 'zahl', frage: `Auf einem unbekannten Himmelskörper braucht ein ${de(l)} m langes Pendel für ${n} Schwingungen ${de(t, 1)} s. Wie groß ist dort die Fallbeschleunigung?`, sym: 'g', wert: W, einheit: 'm/s²', st: 2, fallen: [{ wert: (4 * Math.PI ** 2 * l) / (t * t), hinweis: 'Teile erst die Zeit durch die Zahl der Schwingungen.' }], weg: [`$T = \\frac{${tz(t, 1)}\\,\\text{s}}{${n}} = ${tz(t / n)}\\,\\text{s}$`, `$g = \\frac{4\\pi^2 l}{T^2} = ${tz(W, 2)}\\,\\text{m/s}^2$`] }; },
        { art: 'offen', frage: 'Begründe mit dem linearen Kraftgesetz, warum ein Fadenpendel nur bei kleinen Ausschlägen harmonisch schwingt.', muster: 'Die Rückstellkraft ist F = −m g sin φ. Sie ist nur dann proportional zur Auslenkung s = l φ, wenn sin φ ≈ φ gilt. Bei großen Winkeln ist sin φ merklich kleiner als φ, die Kraft wächst schwächer als linear und die Periodendauer wird länger.', punkte: ['Rückstellkraft mit Sinus', 'Näherung sin φ ≈ φ', 'bei großen Winkeln nicht linear'], erkl: 'Harmonisch schwingt nur, was eine zur Auslenkung proportionale Rückstellkraft hat.' },
        { art: 'offen', frage: 'Entwickle einen Plan, mit dem du $g$ mit einem Fadenpendel möglichst genau bestimmst.', muster: 'Langes Pendel mit kleinem schwerem Körper, Länge bis zur Körpermitte messen. Kleine Auslenkung. Zeit für 20 Schwingungen mehrfach messen, beim Nulldurchgang starten und mitteln. Für mehrere Längen T² über l auftragen, aus der Steigung 4π²/g den Wert g bestimmen.', punkte: ['viele Schwingungen messen', 'kleine Amplitude', 'mehrere Längen und Ausgleichsgerade'], erkl: 'Viele Schwingungen und mehrere Längen verkleinern den Einfluss von Reaktionszeit und Ablesefehlern.' },
      ] },
  ],
};
