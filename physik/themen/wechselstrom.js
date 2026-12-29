import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const zeigerSvg = '<svg viewBox="0 0 360 220" font-size="15" fill="var(--text)"><g stroke-width="4" fill="none"><path d="M90 150H230" stroke="var(--z-gruen)"/><path d="M90 150V30" stroke="var(--z-tuerkis)"/><path d="M90 150V200" stroke="var(--z-braun)"/><path d="M90 150L230 80" stroke="var(--z-violett)"/><path d="M230 150V80M90 80H230" stroke="var(--linie-stark)" stroke-width="2" stroke-dasharray="6 5"/></g><g fill="var(--z-gruen)"><path d="M234 150l-12-6v12z"/></g><path d="M90 26l-6 12h12z" fill="var(--z-tuerkis)"/><path d="M90 204l-6-12h12z" fill="var(--z-braun)"/><path d="M234 78l-14 0 6 11z" fill="var(--z-violett)"/><path d="M140 150a50 50 0 0 0-5-22" fill="none" stroke="var(--text)" stroke-width="2"/><text x="160" y="138">φ</text><text x="130" y="174">U<tspan font-size="13" dy="4">R</tspan><tspan dy="-4">, Richtung von I</tspan></text><text x="46" y="40">U<tspan font-size="13" dy="4">L</tspan><tspan dy="-4"></tspan></text><text x="46" y="200">U<tspan font-size="13" dy="4">C</tspan><tspan dy="-4"></tspan></text><text x="96" y="70">U<tspan font-size="13" dy="4">L</tspan><tspan dy="-4"> − U</tspan><tspan font-size="13" dy="4">C</tspan></text><text x="240" y="76">U</text></svg>';
export default {
  einstieg: 'Aus der Steckdose kommt Wechselspannung, die 50-mal in der Sekunde hin und her schwingt. Schließt du daran eine Spule oder einen Kondensator, verhalten sie sich ganz anders als an einer Batterie.',
  abschnitte: [
    { titel: 'Wechselspannung und Wechselstrom', teile: [
      'Dreht sich eine Spule gleichmäßig in einem homogenen Magnetfeld, ändert sich der Fluss durch sie wie eine Kosinusfunktion. Nach dem Induktionsgesetz entsteht eine sinusförmige **Wechselspannung**. So arbeiten die Generatoren der Kraftwerke.',
      { art: 'formel', tex: '\\begin{gathered} u(t) = \\hat u \\cdot \\sin(\\omega t) \\\\ i(t) = \\hat\\imath \\cdot \\sin(\\omega t - \\varphi) \\end{gathered}', groessen: [['u, i', 'Momentanwerte', 'V, A'], ['\\hat u, \\hat\\imath', 'Scheitelwerte (Amplituden)', 'V, A'], ['\\omega = 2\\pi f', 'Kreisfrequenz', '1/s'], ['\\varphi', 'Phasenverschiebung zwischen Spannung und Strom', 'rad oder °']] },
      'Der **Effektivwert** ist der Wert einer Gleichgröße, die an einem ohmschen Widerstand im Mittel dieselbe Leistung umsetzt. Messgeräte zeigen ihn an.',
      { art: 'merke', text: 'Bei sinusförmigem Verlauf gilt $U = \\dfrac{\\hat u}{\\sqrt 2}$ und $I = \\dfrac{\\hat\\imath}{\\sqrt 2}$. Die Netzspannung von 230 V hat den Scheitelwert 325 V.' },
      { art: 'mehr', titel: 'Woher kommt die Wurzel aus 2?', teile: [
        'An einem Widerstand ist die Momentanleistung $p = \\dfrac{u^2}{R} = \\dfrac{\\hat u^2}{R} \\sin^2(\\omega t)$. Der Mittelwert von $\\sin^2$ über eine Periode ist $\\tfrac12$.',
        'Also ist $\\bar P = \\dfrac{\\hat u^2}{2R}$. Eine Gleichspannung $U$ liefert $U^2/R$. Gleichsetzen ergibt $U = \\hat u/\\sqrt2$.',
      ] },
      { art: 'tabelle', titel: 'Gleich- oder Wechselstrom?', kopf: ['', 'Stärken', 'Grenzen'], zeilen: [['Wechselstrom', 'lässt sich mit Transformatoren umspannen, Generatoren und Motoren sind einfach und robust', 'Spulen, Kondensatoren und Kabel wirken als zusätzliche Widerstände, Akkus lassen sich nicht direkt laden'], ['Gleichstrom', 'Akkus, Elektronik, Solarzellen, verlustarme sehr lange Leitungen (Hochspannungs-Gleichstrom-Übertragung)', 'Umspannen braucht Leistungselektronik, Schalter müssen Lichtbögen schwerer löschen']] },
    ] },
    { titel: 'Spule im Wechselstromkreis', teile: [
      'Der Wechselstrom ändert sich ständig. In der Spule entsteht deshalb dauernd eine Selbstinduktionsspannung, die der Änderung entgegenwirkt. Die Spule begrenzt den Strom stärker, als es ihr Drahtwiderstand allein täte. Diesen Widerstand nennt man **induktiven Widerstand** $X_L$.',
      { art: 'formel', tex: 'X_L = \\dfrac{U_L}{I} = \\omega L = 2\\pi f L', groessen: [['X_L', 'induktiver Widerstand', 'Ω'], ['L', 'Induktivität', 'H']] },
      { art: 'merke', text: 'An der idealen Spule eilt die Spannung dem Strom um 90° voraus. $X_L$ wächst proportional zur Frequenz.' },
      { art: 'mehr', titel: 'Herleitung', teile: [
        'Ideale Spule: Die angelegte Spannung gleicht die Selbstinduktion aus, $u = L \\dot i$. Mit $i = \\hat\\imath \\sin(\\omega t)$ folgt $u = \\omega L \\hat\\imath \\cos(\\omega t) = \\omega L \\hat\\imath \\sin(\\omega t + 90°)$.',
        'Die Amplituden verhalten sich wie $\\hat u / \\hat\\imath = \\omega L$.',
      ] },
    ] },
    { titel: 'Kondensator im Wechselstromkreis', teile: [
      'Ein Kondensator sperrt Gleichstrom. Bei Wechselspannung wird er ständig geladen, entladen und umgeladen. In den Zuleitungen fließt deshalb ein Wechselstrom, obwohl keine Ladung durch den Isolator wandert. Der **kapazitive Widerstand** $X_C$ ist umso kleiner, je größer Frequenz und Kapazität sind.',
      { art: 'formel', tex: 'X_C = \\dfrac{U_C}{I} = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}', groessen: [['X_C', 'kapazitiver Widerstand', 'Ω'], ['C', 'Kapazität', 'F']] },
      { art: 'merke', text: 'Am Kondensator eilt der Strom der Spannung um 90° voraus. Erst fließt Ladung, dann steigt die Spannung.' },
      { art: 'mehr', titel: 'Herleitung', teile: ['Mit $q = C u$ und $i = \\dot q$ ist $i = C \\dot u$. Für $u = \\hat u \\sin(\\omega t)$ folgt $i = \\omega C \\hat u \\cos(\\omega t)$. Der Strom ist um 90° voraus und $\\hat u/\\hat\\imath = 1/(\\omega C)$.'] },
      'Spule und Kondensator heißen **Blindwiderstände**: Sie speichern Energie im Feld und geben sie in derselben Periode zurück. Im idealen Fall wird an ihnen im Mittel keine Leistung umgesetzt.',
    ] },
    { titel: 'Reihenschaltung und Zeigerdiagramm', teile: [
      'In der Reihenschaltung fließt durch alle Bauteile derselbe Strom. Die Spannungen erreichen ihre Höchstwerte aber nicht gleichzeitig, deshalb darfst du die Effektivwerte nicht einfach addieren. Im **Zeigerdiagramm** wird jede Sinusgröße als Pfeil dargestellt, der mit $\\omega$ gegen den Uhrzeigersinn rotiert. Seine Länge ist die Amplitude, seine senkrechte Projektion der Momentanwert.',
      { art: 'bild', svg: zeigerSvg, alt: 'Zeigerdiagramm: U_R in Richtung des Stroms, U_L nach oben, U_C nach unten, die Gesamtspannung ist die Vektorsumme', quelle: 'eigen' },
      { art: 'formel', tex: '\\begin{gathered} Z = \\sqrt{R^2 + (X_L - X_C)^2} \\\\ \\tan\\varphi = \\dfrac{X_L - X_C}{R} \\end{gathered}', groessen: [['Z = U/I', 'Scheinwiderstand (Impedanz)', 'Ω'], ['\\varphi', 'Winkel, um den die Spannung dem Strom vorauseilt', '°']] },
      { art: 'modul', laden: () => import('../module/wechselstrom-zeiger.js'), titel: 'Zeiger in Bewegung', text: 'Starte und verfolge, wie die Zeiger die Kurven erzeugen. Stelle dann L, C oder f so ein, dass Spannung und Strom in Phase sind.' },
      { art: 'modul', laden: () => import('../module/wechselstrom-frequenz.js'), titel: 'Widerstände und Frequenz', text: 'Verändere f und beobachte, wer groß und wer klein wird. Bei welcher Frequenz ist Z am kleinsten, und wie groß ist es dort?' },
      'Bei $X_L = X_C$ heben sich die Spannungen an Spule und Kondensator auf. Dann ist $Z = R$, der Strom am größten und $\\varphi = 0$. Das ist die **Resonanz**. Frequenzabhängige Widerstände nutzt man in Frequenzweichen von Lautsprechern: Eine Spule lässt vor allem tiefe, ein Kondensator vor allem hohe Töne durch.',
      { art: 'mehr', titel: 'Leistung im Wechselstromkreis', teile: ['Im Mittel wird nur im Widerstand Energie umgesetzt: $P = U \\cdot I \\cdot \\cos\\varphi$. Bei $\\varphi = 90°$ fließt Strom, aber die mittlere Leistung ist null. Der Strom belastet trotzdem die Leitungen.'] },
    ] },
  ],
  versuche: [
    { titel: 'Kapazitiven Widerstand messen', frage: 'Wie hängt $X_C$ von der Frequenz ab?',
      material: ['Sinusgenerator mit Leistungsausgang (höchstens 10 V)', 'Kondensator 10 µF, für Wechselspannung geeignet (ungepolt)', 'Vielfachmessgeräte für Wechselspannung und Wechselstrom', 'Kabel'],
      sicherheit: 'Nur mit Kleinspannung arbeiten, niemals mit Netzspannung. Gepolte Elektrolytkondensatoren dürfen nicht an Wechselspannung, sie können platzen.',
      schritte: ['Schalte Generator, Strommesser und Kondensator in Reihe, den Spannungsmesser parallel zum Kondensator.', 'Stelle nacheinander 50, 100, 200, 300 und 400 Hz ein und miss $U$ und $I$.', 'Berechne $X_C = U/I$ und trage $X_C$ über $1/f$ auf.'],
      beobachtung: 'Bei 10 µF erhält man etwa 320 Ω bei 50 Hz und 40 Ω bei 400 Hz. Die Punkte im $X_C$-$1/f$-Diagramm liegen nahezu auf einer Ursprungsgeraden. Manche Messgeräte werden oberhalb einiger hundert Hertz ungenau, dann weichen die Werte ab.',
      auswertung: ['Die Steigung der Geraden ist $\\dfrac{1}{2\\pi C}$. Berechne daraus $C$ und vergleiche mit dem Aufdruck. Kondensatoren haben oft Toleranzen von 5 bis 20 %.'] },
    { titel: 'Spule als Stromdrossel', frage: 'Warum wird die Lampe dunkler, wenn ein Eisenkern in die Spule kommt?',
      material: ['Netzgerät mit 6 V Gleich- und Wechselspannung', 'Glühlampe 6 V', 'Spule mit etwa 600 Windungen, U-Kern mit Joch', 'Kabel'],
      sicherheit: 'Nur das Netzgerät mit Kleinspannung verwenden.',
      schritte: ['Schalte Spule und Lampe in Reihe.', 'Lege Gleichspannung an und schiebe den Kern in die Spule.', 'Wiederhole alles mit Wechselspannung gleichen Effektivwerts.'],
      beobachtung: 'Bei Gleichspannung ändert der Kern die Helligkeit nicht (höchstens kurz beim Bewegen). Bei Wechselspannung leuchtet die Lampe schwächer als bei Gleichspannung und wird mit geschlossenem Kern fast oder ganz dunkel.',
      auswertung: ['Gleichstrom spürt nur den Drahtwiderstand. Bei Wechselstrom kommt $X_L = \\omega L$ dazu, und der Kern vergrößert $L$ stark.'] },
  ],
  merken: [
    { titel: 'Effektivwerte', text: '$U = \\hat u/\\sqrt2$, $I = \\hat\\imath/\\sqrt2$ bei Sinusform.' },
    { titel: 'Spule', text: '$X_L = 2\\pi f L$. Die Spannung eilt dem Strom um 90° voraus.' },
    { titel: 'Kondensator', text: '$X_C = 1/(2\\pi f C)$. Der Strom eilt der Spannung um 90° voraus.' },
    { titel: 'Reihenschaltung', text: '$Z = \\sqrt{R^2 + (X_L - X_C)^2}$, Spannungen als Zeiger addieren.' },
    { titel: 'Resonanz', text: 'Bei $X_L = X_C$ ist $Z = R$, der Strom maximal und $\\varphi = 0$.' },
  ],
  uebungen: [
    { id: 'groessen', titel: 'Kenngrößen der Wechselspannung', text: 'Scheitelwert, Effektivwert, Frequenz',
      leicht: [
        () => { const u = z.ganz(2, 30) * 10, e = +(u / Math.SQRT2).toFixed(1); return { art: 'zahl', frage: `Eine sinusförmige Spannung hat den Scheitelwert ${u} V. Wie groß ist der Effektivwert?`, sym: 'U', wert: e, einheit: 'V', tol: 0.01, st: 1, fallen: [{ wert: +(u * Math.SQRT2).toFixed(1), hinweis: 'Der Effektivwert ist kleiner als der Scheitelwert.' }, { wert: u / 2, hinweis: 'Teile durch √2, nicht durch 2.' }], weg: [`$U = \\hat u/\\sqrt2 = ${u}\\,\\text{V}/1{,}414 = ${tz(e, 1)}\\,\\text{V}$`] }; },
        { frage: 'Ein Wechselstrommessgerät zeigt 2 A. Was ist das?', richtig: 'der Effektivwert', falsch: ['der Scheitelwert', 'der Momentanwert'], warum: { 'der Momentanwert': 'Er steigt 100-mal je Sekunde von null bis zum Höchstbetrag und zurück. So schnell folgt keine Anzeige.' } },
        { frage: 'Wie viele Perioden hat der Netzstrom in einer Sekunde?', richtig: '50', falsch: ['100', '25'], warum: { '100': 'So oft wechselt die Richtung. Eine Periode enthält zwei Richtungswechsel.' } },
      ],
      mittel: [
        () => { const f = z.aus([50, 100, 200, 400]), T = 1000 / f, U = z.aus([10, 20, 30]), t = T / 8, w = +(U * Math.sin(Math.PI / 4)).toFixed(2); return { art: 'zahl', frage: `u(t) = û·sin(ωt) mit û = ${U} V und f = ${f} Hz. Wie groß ist der Momentanwert bei t = ${de(t, 4)} ms?`, sym: 'u', wert: w, einheit: 'V', st: 2, tipp: 'Der Taschenrechner muss auf Bogenmaß (RAD) stehen.', fallen: [{ wert: +(U * Math.sin((Math.PI / 4) * Math.PI / 180)).toFixed(4), hinweis: 'Taschenrechner auf RAD stellen.' }], weg: [`$\\omega t = 2\\pi \\cdot ${f}\\,\\text{Hz} \\cdot ${tz(t, 4)} \\cdot 10^{-3}\\,\\text{s} = \\pi/4$`, `$u = ${U}\\,\\text{V} \\cdot \\sin(\\pi/4) = ${tz(w, 2)}\\,\\text{V}$`] }; },
        () => { const P = z.aus([460, 690, 920, 1150, 1380, 1840, 2300]), I = +(P / 230).toFixed(3), sp = +(I * Math.SQRT2).toFixed(2); return { art: 'zahl', frage: `Ein Heizgerät nimmt an 230 V die Leistung ${P} W auf. Wie groß ist der Scheitelwert der Stromstärke?`, sym: '\\hat\\imath', wert: sp, einheit: 'A', tol: 0.01, st: 2, fallen: [{ wert: I, hinweis: 'Das ist der Effektivwert.' }], weg: [`$I = P/U = ${tz(I)}\\,\\text{A}$`, `$\\hat\\imath = \\sqrt2 \\cdot I = ${tz(sp, 2)}\\,\\text{A}$`] }; },
        { frage: 'Welche Aufgabe kann Gleichstrom nicht ohne zusätzliche Elektronik leisten?', richtig: 'über einen einfachen Transformator umgespannt werden', falsch: ['einen Akku laden', 'eine LED betreiben'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Zwei gleiche Lampen: eine an 12 V Gleichspannung, eine an sinusförmiger Wechselspannung mit Scheitelwert 12 V. Vergleiche die Helligkeit und begründe.', muster: 'Die Lampe an der Wechselspannung ist dunkler. Ihr Effektivwert ist nur 12 V/√2 = 8,5 V, die mittlere Leistung halb so groß wie bei Gleichspannung (wenn man den Widerstand als gleich annimmt).', punkte: ['Wechsellampe dunkler', 'Effektivwert etwa 8,5 V', 'mittlere Leistung geringer'] },
        () => { const U = z.aus([6, 12, 24]), u = +(U * Math.SQRT2).toFixed(1), R = z.aus([10, 20, 50]), P = +(u * u / R).toFixed(1); return { art: 'zahl', frage: `An R = ${R} Ω liegt eine Wechselspannung mit dem Effektivwert ${U} V. Wie groß ist die höchste Momentanleistung?`, sym: '\\hat p', wert: +((2 * U * U) / R).toFixed(2), einheit: 'W', st: 2, fallen: [{ wert: (U * U) / R, hinweis: 'Das ist die mittlere Leistung. Am Scheitel ist sie doppelt so groß.' }], weg: [`$\\hat u = \\sqrt2 \\cdot ${U}\\,\\text{V} = ${tz(u, 1)}\\,\\text{V}$`, `$\\hat p = \\hat u^2/R = 2 U^2/R = ${tz((2 * U * U) / R, 2)}\\,\\text{W}$`] }; },
        { frage: 'Warum kann man Effektivwerte von Teilspannungen in einer Reihenschaltung aus R und L nicht einfach addieren?', richtig: 'Die Teilspannungen erreichen ihre Höchstwerte zu verschiedenen Zeiten.', falsch: ['Die Stromstärke ist in Spule und Widerstand verschieden.', 'An der Spule gibt es keine Spannung.'], warum: { 'Die Stromstärke ist in Spule und Widerstand verschieden.': 'In der Reihenschaltung ist der Strom überall gleich.' } },
      ] },
    { id: 'blind', titel: 'Blindwiderstände', text: '$X_L$ und $X_C$ berechnen und verstehen',
      leicht: [
        () => { const f = z.aus([50, 100, 500]), L = z.aus([0.2, 0.5, 2]), X = +(2 * Math.PI * f * L).toFixed(1); return { art: 'zahl', frage: `Wie groß ist der induktive Widerstand einer Spule mit L = ${de(L)} H bei ${f} Hz?`, sym: 'X_L', wert: X, einheit: 'Ω', tol: 0.01, st: 1, fallen: [{ wert: f * L, hinweis: '2π fehlt.' }], weg: [`$X_L = 2\\pi f L = 2\\pi \\cdot ${f} \\cdot ${tz(L)}\\,\\Omega = ${tz(X, 1)}\\,\\Omega$`] }; },
        { frage: 'Die Frequenz wird verdoppelt. Was passiert mit $X_C$?', richtig: 'halbiert sich', falsch: ['verdoppelt sich', 'bleibt gleich'], warum: { 'verdoppelt sich': 'Das gilt für $X_L$. Beim Kondensator steht f im Nenner.' } },
        { art: 'zuordnen', frage: 'Welche Phasenbeziehung gehört wozu?', paare: [['ohmscher Widerstand', 'Spannung und Strom in Phase'], ['ideale Spule', 'Spannung 90° voraus'], ['idealer Kondensator', 'Strom 90° voraus']] },
      ],
      mittel: [
        () => { const f = z.aus([50, 100, 200]), C = z.aus([4.7, 10, 22, 47]), X = +(1 / (2 * Math.PI * f * C * 1e-6)).toFixed(1); return { art: 'zahl', frage: `Berechne $X_C$ für C = ${de(C)} µF bei ${f} Hz.`, sym: 'X_C', wert: X, einheit: 'Ω', tol: 0.01, st: 1, fallen: [{ wert: X * 1e-6, hinweis: 'µF in F umrechnen: 10⁻⁶.' }, { wert: +(2 * Math.PI * f * C * 1e-6).toFixed(6), hinweis: 'Kehrwert vergessen.' }], weg: [`$C = ${tz(C)} \\cdot 10^{-6}\\,\\text{F}$`, `$X_C = \\dfrac{1}{2\\pi f C} = ${tz(X, 1)}\\,\\Omega$`] }; },
        () => { const U = z.aus([6, 12]), I = z.aus([20, 40, 60]), f = z.aus([50, 100]), L = +(U / (I / 1000) / (2 * Math.PI * f)).toFixed(4); return { art: 'zahl', frage: `Durch eine Spule mit vernachlässigbarem Drahtwiderstand fließen bei ${U} V und ${f} Hz genau ${I} mA. Wie groß ist L?`, sym: 'L', wert: L, einheit: 'H', tol: 0.01, st: 3, fallen: [{ wert: U / (I / 1000), hinweis: 'Das ist $X_L$. Teile noch durch 2πf.' }], weg: [`$X_L = U/I = ${tz(U / (I / 1000), 1)}\\,\\Omega$`, `$L = \\dfrac{X_L}{2\\pi f} = ${tz(L, 3)}\\,\\text{H}$`] }; },
        { frage: 'Warum fließt in den Zuleitungen eines Kondensators Wechselstrom?', richtig: 'Er wird ständig ge- und umgeladen.', falsch: ['Die Elektronen springen durch den Isolator.', 'Der Isolator wird durch die Frequenz leitend.'] },
      ],
      schwer: [
        { frage: 'Ein Diagramm zeigt: Die Stromkurve erreicht ihr Maximum eine Viertelperiode vor der Spannungskurve. Welches Bauteil?', richtig: 'Kondensator', falsch: ['Spule', 'ohmscher Widerstand'], warum: { 'Spule': 'Dort läuft der Strom der Spannung hinterher.' } },
        () => { const C = z.aus([10, 20, 40]), R = z.aus([100, 200, 400]), f = +(1 / (2 * Math.PI * R * C * 1e-6)).toFixed(2); return { art: 'zahl', frage: `Bei welcher Frequenz hat ein Kondensator mit ${C} µF denselben Widerstandswert wie ein ohmscher Widerstand von ${R} Ω?`, sym: 'f', wert: f, einheit: 'Hz', tol: 0.01, st: 1, weg: [`$R = \\dfrac{1}{2\\pi f C}$, also $f = \\dfrac{1}{2\\pi R C}$`, `$f = \\dfrac{1}{2\\pi \\cdot ${R} \\cdot ${C} \\cdot 10^{-6}}\\,\\text{Hz} = ${tz(f, 1)}\\,\\text{Hz}$`] }; },
        { art: 'offen', frage: 'Bei einer Messreihe an einer Spule liegen die Werte $Z = U/I$ über $f$ nicht auf einer Ursprungsgeraden: Bei kleinen Frequenzen bleibt ein Rest. Erkläre.', muster: 'Die reale Spule hat auch einen Drahtwiderstand R. Gemessen wird Z = √(R² + (2πfL)²). Für f gegen null bleibt R übrig, erst bei großen Frequenzen ist Z etwa proportional zu f. Trägt man Z² über f² auf, erhält man eine Gerade mit Achsenabschnitt R².', punkte: ['Drahtwiderstand', '$Z = \\sqrt{R^2 + X_L^2}$', 'Linearisierung Z² über f²'] },
      ] },
    { id: 'reihe', titel: 'Reihenschaltung', text: 'Zeiger, Scheinwiderstand und Phasenwinkel',
      leicht: [
        { frage: 'Welche Größe ist in der Reihenschaltung für alle Bauteile gleich?', richtig: 'die Stromstärke', falsch: ['die Spannung', 'die Phasenverschiebung zur Gesamtspannung'] },
        { frage: 'Wie liegen im Zeigerdiagramm die Zeiger von $U_L$ und $U_C$ zueinander?', richtig: 'entgegengesetzt', falsch: ['parallel in gleicher Richtung', 'senkrecht zueinander'], warum: { 'senkrecht zueinander': 'Jeder steht senkrecht zum Strom, aber nach verschiedenen Seiten.' } },
        { frage: 'Was gilt bei Resonanz?', richtig: ['$X_L = X_C$', '$Z = R$', 'Spannung und Strom sind in Phase'], falsch: ['Der Strom ist null.'] },
      ],
      mittel: [
        () => { const [R, X, Zz] = z.aus([[30, 40, 50], [60, 80, 100], [50, 120, 130], [80, 150, 170]]); return { art: 'zahl', frage: `In Reihe liegen R = ${R} Ω und eine ideale Spule mit $X_L$ = ${X} Ω. Wie groß ist der Scheinwiderstand?`, sym: 'Z', wert: Zz, einheit: 'Ω', fallen: [{ wert: R + X, hinweis: 'Nicht einfach addieren, die Zeiger stehen senkrecht.' }, { wert: R * R + X * X, hinweis: 'Wurzel vergessen.' }], weg: [`$Z = \\sqrt{R^2 + X_L^2} = \\sqrt{${R}^2 + ${X}^2}\\,\\Omega = ${Zz}\\,\\Omega$`] }; },
        () => { const R = z.aus([50, 100, 200]), XL = z.aus([150, 200, 300]), XC = z.aus([50, 100, 400]), p = +((Math.atan((XL - XC) / R) * 180) / Math.PI).toFixed(1); return { art: 'zahl', frage: `R = ${R} Ω, $X_L$ = ${XL} Ω, $X_C$ = ${XC} Ω in Reihe. Wie groß ist der Phasenwinkel φ (negativ, wenn der Strom voraus ist)?`, sym: '\\varphi', wert: p, einheit: '°', tol: 0.02, st: 1, weg: [`$\\tan\\varphi = \\dfrac{X_L - X_C}{R} = \\dfrac{${XL} - ${XC}}{${R}} = ${tz((XL - XC) / R, 2)}$`, `$\\varphi = ${tz(p, 1)}°$`] }; },
        { frage: 'In einer Reihenschaltung ist $X_C > X_L$. Was folgt?', richtig: 'Der Strom eilt der Gesamtspannung voraus.', falsch: ['Die Gesamtspannung eilt dem Strom voraus.', 'Z ist kleiner als R.'], warum: { 'Z ist kleiner als R.': 'Unter der Wurzel steht R² plus etwas Positives, Z ist mindestens R.' } },
      ],
      schwer: [
        () => { const U = z.aus([10, 20]), R = z.aus([30, 60]), k = R / 30, XL = 90 * k, XC = 50 * k, Zz = 50 * k, UL = +((U / Zz) * XL).toFixed(2); return { art: 'zahl', frage: `An einer Reihenschaltung aus R = ${R} Ω, $X_L$ = ${XL} Ω und $X_C$ = ${XC} Ω liegen ${U} V (effektiv). Wie groß ist die Spannung an der Spule?`, sym: 'U_L', wert: UL, einheit: 'V', tol: 0.01, st: 1, tipp: 'Erst Z, dann I.', fallen: [{ wert: +((U * XL) / (R + XL + XC)).toFixed(2), hinweis: 'Die Widerstände dürfen nicht einfach addiert werden.' }], weg: [`$Z = \\sqrt{${R}^2 + (${XL} - ${XC})^2}\\,\\Omega = ${Zz}\\,\\Omega$`, `$I = U/Z = ${tz(U / Zz)}\\,\\text{A}$`, `$U_L = I \\cdot X_L = ${tz(UL, 1)}\\,\\text{V}$, also mehr als die angelegte Spannung.`] }; },
        () => { const L = z.aus([0.1, 0.4, 0.5]), C = z.aus([10, 40, 100]), f = +(1 / (2 * Math.PI * Math.sqrt(L * C * 1e-6))).toFixed(2); return { art: 'zahl', frage: `Bei welcher Frequenz ist eine Reihenschaltung mit L = ${de(L)} H und C = ${C} µF in Resonanz?`, sym: 'f_0', wert: f, einheit: 'Hz', tol: 0.01, st: 1, fallen: [{ wert: +(1 / Math.sqrt(L * C * 1e-6)).toFixed(2), hinweis: 'Das ist ω, teile noch durch 2π.' }], weg: ['$2\\pi f L = \\dfrac{1}{2\\pi f C}$', `$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = ${tz(f, 1)}\\,\\text{Hz}$`] }; },
        { art: 'offen', frage: 'In einer Resonanzschaltung liegen an Spule und Kondensator je 80 V, angelegt sind nur 10 V. Ist das ein Widerspruch zur Maschenregel?', muster: 'Nein. Die Maschenregel gilt für die Momentanwerte. Die Spannungen an Spule und Kondensator sind gegenphasig und heben sich in jedem Augenblick auf, an R liegt die volle angelegte Spannung. Die hohen Einzelspannungen kommen von der Energie, die zwischen Spule und Kondensator hin und her pendelt.', punkte: ['Maschenregel für Momentanwerte', '$U_L$ und $U_C$ gegenphasig', 'Energie pendelt'] },
      ] },
  ],
};
