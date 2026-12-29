import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const e = 1.602e-19, me = 9.109e-31, mp = 1.673e-27;
const v6 = (U) => Math.sqrt((2 * e * U) / me) / 1e6; // Elektron, in 10^6 m/s

export default {
  einstieg: 'In alten Röhrenfernsehern zeichnete ein Elektronenstrahl das Bild, und in Kliniken erzeugen Beschleuniger schnelle Elektronen für die Strahlentherapie. In beiden Geräten werden geladene Teilchen mit elektrischen Feldern schnell gemacht.',
  abschnitte: [
    { titel: 'Beschleunigen im Längsfeld', teile: [
      'Ein Teilchen mit der Ladung $q$ erfährt im Feld die Kraft $F = q \\cdot E$. Zeigt seine Geschwindigkeit längs der Feldlinien, heißt das Feld **Längsfeld**. Ein positives Teilchen wird in Feldrichtung beschleunigt, ein Elektron entgegen der Feldrichtung, also zur positiven Elektrode. Im homogenen Feld ist $a = \\frac{|q| E}{m}$ konstant: Es ist eine gleichmäßig beschleunigte Bewegung.',
      'Die Gewichtskraft ist dabei meist vernachlässigbar. Auf ein Elektron wirkt schon bei $E = 1000\\,\\text{V/m}$ eine elektrische Kraft, die rund $10^{13}$-mal so groß ist wie sein Gewicht.',
      'Schneller als über die Kraft rechnest du über die Energie. Das Feld verrichtet die Arbeit $W = |q| \\cdot U$, und diese wird zu **kinetischer Energie**. Startet das Teilchen aus der Ruhe, gilt:',
      { art: 'formel', tex: '\\frac{1}{2} m v^2 = |q| \\cdot U \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{2 |q| U}{m}}', groessen: [['U', 'durchlaufene Beschleunigungsspannung', 'V'], ['m', 'Masse des Teilchens', 'kg'], ['v', 'Endgeschwindigkeit', 'm/s']], text: 'Weder der Plattenabstand noch die Form des Feldes kommen vor. Es zählt nur die durchlaufene Spannung.' },
      { art: 'tabelle', titel: 'Werte zum Rechnen', kopf: ['Teilchen', 'Ladung', 'Masse'], zeilen: [['Elektron', '$-e$', '$9{,}109 \\cdot 10^{-31}$ kg'], ['Proton', '$+e$', '$1{,}673 \\cdot 10^{-27}$ kg'], ['Alphateilchen', '$+2e$', '$6{,}645 \\cdot 10^{-27}$ kg']] },
      'Die Elementarladung ist $e = 1{,}602 \\cdot 10^{-19}\\,\\text{C}$. Die Formel gilt nur, solange $v$ klein gegen die Lichtgeschwindigkeit ist, als Faustregel bis etwa 10 % davon. Ein Elektron erreicht diese Grenze bei etwa 2,6 kV. Darüber muss man relativistisch rechnen.',
    ] },
    { titel: 'Das Elektronenvolt', teile: [
      'Die Energien einzelner Teilchen sind in Joule winzig. Deshalb benutzt man das **Elektronenvolt**: 1 eV ist die Energie, die ein Teilchen mit der Ladung $e$ beim Durchlaufen von 1 V gewinnt.',
      { art: 'formel', tex: '1\\,\\text{eV} = 1{,}602 \\cdot 10^{-19}\\,\\text{J}' },
      'Ein Proton, das 5000 V durchläuft, hat danach 5000 eV = 5 keV. Ein Alphateilchen hätte wegen seiner doppelten Ladung 10 keV.',
      { art: 'irrtum', falsch: 'Das Elektronenvolt ist eine Einheit der Spannung.', richtig: 'Es ist eine Einheit der Energie: Ladung mal Spannung.' },
    ] },
    { titel: 'Ablenken im Querfeld', teile: [
      'Fliegt ein Teilchen senkrecht zu den Feldlinien in ein homogenes Feld, spricht man vom **Querfeld**. In der ursprünglichen Richtung wirkt keine Kraft, dort bleibt $v_0$ konstant. Quer dazu wirkt die konstante Kraft $qE$. Beide Bewegungen überlagern sich ungestört, wie beim waagerechten Wurf.',
      { art: 'tabelle', kopf: ['', 'waagerechter Wurf', 'Querfeld'], zeilen: [['in Startrichtung', '$x = v_0 t$', '$x = v_0 t$'], ['quer dazu', '$y = \\frac12 g t^2$', '$y = \\frac12 a t^2$ mit $a = \\frac{|q| E}{m}$'], ['Bahn', 'Parabel', 'Parabel'], ['hängt von der Masse ab', 'nein', 'ja, bei gleichem $v_0$'], ['Richtung', 'nach unten', 'je nach Vorzeichen von q']] },
      'Setzt du $t = x/v_0$ ein und $E = U_y/d$, erhältst du die Bahngleichung. Wurde das Teilchen vorher mit $U_B$ beschleunigt, ist $m v_0^2 = 2|q| U_B$:',
      { art: 'formel', tex: 'y = \\frac{|q| U_y}{2 m d v_0^2} \\cdot x^2 = \\frac{U_y}{4 d U_B} \\cdot x^2', groessen: [['U_y', 'Ablenkspannung an den Platten', 'V'], ['d', 'Plattenabstand', 'm'], ['U_B', 'Beschleunigungsspannung', 'V'], ['x', 'Weg in den Platten', 'm']], text: 'In der zweiten Form sind Masse und Ladung herausgefallen: Teilchen, die aus der Ruhe mit derselben Spannung beschleunigt wurden, laufen auf gleich gekrümmten Bahnen.' },
      { art: 'modul', laden: () => import('../module/teilchen-e-feld-roehre.js'), titel: 'Ablenkröhre', text: 'Verändere nacheinander beide Spannungen. Wechsle dann das Teilchen: Was passiert mit der Richtung, was mit dem Betrag der Ablenkung und mit dem Tempo?' },
      'Nach den Platten fliegt das Teilchen geradlinig weiter, längs der Tangente an die Parabel. Auf einem Schirm ist die Ablenkung deshalb proportional zu $U_y$. So arbeitet die **Elektronenstrahlröhre** im Oszilloskop: Glühkathode, Anode mit Loch zum Beschleunigen, zwei Plattenpaare zum Ablenken und ein Leuchtschirm, alles im Vakuum.',
      { art: 'mehr', titel: 'Nur eA: elektrisches Feld und Schwerefeld zusammen', teile: [
        'Wirken beide Felder, addieren sich die Kräfte vektoriell. Eine geladene Kugel zwischen senkrechten Platten hat waagerecht die Beschleunigung $a_x = qE/m$ und senkrecht $a_y = g$. Aus der Ruhe gilt $x = \\frac12 a_x t^2$ und $y = \\frac12 g t^2$, also $x = \\frac{qE}{mg} y$. Die Bahn ist eine schräge Gerade. Mit einer Anfangsgeschwindigkeit wird daraus im Allgemeinen eine Parabel.',
      ] },
      { art: 'mehr', titel: 'Nur eA: Linearbeschleuniger', teile: [
        'Eine einzige sehr hohe Gleichspannung lässt sich schlecht isolieren. Im **Linearbeschleuniger** durchläuft das Teilchen dieselbe kleinere Spannung viele Male. Es fliegt durch eine Reihe von Röhren, die abwechselnd an den beiden Polen einer Wechselspannung mit **fester Frequenz** liegen.',
        'Im Inneren einer Röhre ist es feldfrei. Während das Teilchen dort fliegt, polt sich die Spannung um, sodass es im nächsten Spalt wieder beschleunigt wird. Weil die Flugzeit je Röhre gleich bleiben muss, werden die Röhren mit wachsender Geschwindigkeit länger. Nahe der Lichtgeschwindigkeit ändert sich die Länge kaum noch. Nach $n$ Spalten ist $E_\\text{kin} = n \\cdot |q| \\cdot U$.',
        'Die feste Frequenz macht die Technik einfach und zuverlässig, verlangt aber genau passende Röhrenlängen, und für sehr hohe Energien wird die Anlage kilometerlang. Solche Großforschungsanlagen, etwa der European XFEL bei Hamburg, werden von vielen Staaten gemeinsam gebaut und genutzt.',
      ] },
    ] },
    { titel: 'Die Elementarladung bestimmen', teile: [
      'Wie groß ist die kleinste Ladung? Robert Millikan und Harvey Fletcher haben das ab 1909 mit winzigen Öltröpfchen zwischen zwei waagerechten Platten untersucht. Das Verfahren heißt **Millikan-Versuch**. Die Bestimmung der Elementarladung mit diesem Versuch gehört zum erhöhten Niveau.',
      { art: 'mehr', titel: 'Nur eA: Millikan-Versuch', teile: [
        'Die Tröpfchen laden sich beim Zerstäuben auf. Man stellt die Spannung so ein, dass eines schwebt. Dann ist die elektrische Kraft so groß wie die Gewichtskraft (den kleinen Auftrieb in Luft vernachlässigen wir):',
        { art: 'formel', tex: 'q \\cdot \\frac{U}{d} = m \\cdot g \\quad\\Rightarrow\\quad q = \\frac{m g d}{U}' },
        'Die Masse ist nicht direkt wägbar. Man misst deshalb, wie schnell das Tröpfchen ohne Feld sinkt. Aus der Sinkgeschwindigkeit folgen über das stokessche Reibungsgesetz $F_R = 6\\pi\\eta r v$ der Radius und mit der Öldichte die Masse. Die Simulation gibt dir Radius und Masse fertig vor.',
        { art: 'modul', laden: () => import('../module/teilchen-e-feld-millikan.js'), titel: 'Tröpfchen zum Schweben bringen', text: 'Regle die Spannung, bis das Tröpfchen schwebt, und wiederhole das für alle sechs. Welche Werte kommen auf der Achse vor, welche nie?' },
        '**Statistische Auswertung:** Man misst sehr viele Tröpfchen und trägt die Ladungen in ein Häufigkeitsdiagramm ein. Die Werte häufen sich um Vielfache eines kleinsten Wertes, dazwischen bleiben Lücken. Teilt man jeden Wert durch die passende ganze Zahl und mittelt, erhält man $e$ genauer.',
        { art: 'merke', text: 'Ladung ist **gequantelt**: Jede frei vorkommende Ladung ist ein ganzzahliges Vielfaches von $e = 1{,}602 \\cdot 10^{-19}\\,\\text{C}$.' },
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Strahl in der Ablenkröhre', frage: 'Wie ändert sich die Bahn mit den beiden Spannungen?',
      material: ['Elektronenablenkröhre der Schulsammlung mit Leuchtschirm und Ablenkplatten', 'passende Netzgeräte für Heizung, Beschleunigung und Ablenkung', 'Sicherheitskabel'],
      sicherheit: 'Hohe Spannungen: Nur die Lehrkraft schaltet. Die evakuierte Röhre nicht stoßen, sie kann implodieren.',
      schritte: ['Schalte die Heizung ein und warte kurz.', 'Stelle eine Beschleunigungsspannung von einigen Kilovolt ein.', 'Lege eine Ablenkspannung an und lies die Bahn auf dem Schirm ab.', 'Verdopple erst die Ablenkspannung, dann die Beschleunigungsspannung.', 'Vertausche die Pole an den Ablenkplatten.'],
      beobachtung: 'Der Strahl läuft als gebogene Leuchtspur zur positiven Platte hin. Mehr Ablenkspannung biegt ihn stärker, mehr Beschleunigungsspannung schwächer. Beim Umpolen biegt er zur anderen Seite. Die Spur ist etwas unscharf.',
      auswertung: ['Die Teilchen sind negativ, denn sie werden zur positiven Platte gezogen. Lies einen Punkt $(x|y)$ ab und vergleiche mit $y = \\frac{U_y}{4 d U_B} x^2$. Kleine Abweichungen entstehen, weil das Feld am Plattenrand nicht homogen ist.'] },
    { titel: 'Modellversuch mit der schiefen Ebene', frage: 'Warum entsteht eine Parabel?',
      material: ['Brett, etwa 60 cm mal 40 cm, leicht schräg gestellt', 'Stahlkugel', 'kurze Rinne zum Anrollen', 'Kohlepapier und weißes Papier'],
      sicherheit: 'Fange die Stahlkugel unten auf, damit niemand auf ihr ausrutscht.',
      schritte: ['Lege weißes Papier und darauf Kohlepapier mit der Farbe nach unten auf das Brett.', 'Lass die Kugel aus der Rinne waagerecht auf die schräge Fläche rollen.', 'Wiederhole mit größerer Anlaufhöhe und mit steilerem Brett.'],
      beobachtung: 'Die Spur ist parabelförmig gebogen. Bei schnellerer Kugel ist sie flacher, bei steilerem Brett stärker gekrümmt. Durch Reibung weicht sie etwas von der idealen Parabel ab.',
      auswertung: ['Quer wirkt eine konstante Kraft, längs keine. Die schnellere Kugel entspricht einer größeren Beschleunigungsspannung, das steilere Brett einer größeren Ablenkspannung.'] },
  ],
  merken: [
    { titel: 'Längsfeld', text: 'Aus der Ruhe: $\\frac12 m v^2 = |q| U$. Es zählt nur die Spannung.' },
    { titel: 'Elektronenvolt', text: '1 eV = $1{,}602 \\cdot 10^{-19}$ J ist eine Einheit der Energie.' },
    { titel: 'Querfeld', text: 'Gleichförmig in Startrichtung, gleichmäßig beschleunigt quer dazu. Die Bahn ist eine Parabel.' },
    { titel: 'Richtung', text: 'Positive Teilchen werden zur negativen Platte abgelenkt, Elektronen zur positiven.' },
    { titel: 'Nach gleicher Beschleunigung', text: '$y = \\frac{U_y x^2}{4 d U_B}$: Der Betrag der Ablenkung hängt weder von Masse noch von Ladung ab, nur die Richtung vom Vorzeichen.' },
  ],
  uebungen: [
    { id: 'beschleunigen', titel: 'Beschleunigen', text: 'Energie, Geschwindigkeit, Elektronenvolt',
      leicht: [
        () => { const n = z.aus([1, 2]), U = z.schritt(200, 5000, 200), name = n === 1 ? 'Proton' : 'Alphateilchen'; return { art: 'zahl', frage: `Ein ${name} durchläuft aus der Ruhe die Spannung ${de(U)} V. Welche kinetische Energie in eV hat es danach?`, sym: 'E_\\text{kin}', wert: n * U, einheit: 'eV', st: 0, fallen: [{ wert: n === 2 ? U : 2 * U, hinweis: n === 2 ? 'Das Alphateilchen trägt die Ladung 2e.' : 'Das Proton trägt nur eine Elementarladung.' }], weg: [`Ladung: $${n === 1 ? '' : '2'}e$`, `$E_\\text{kin} = |q| U = ${n === 1 ? '' : `2 \\cdot ${tz(U)}\\,\\text{eV} = `}${tz(n * U)}\\,\\text{eV}$`] }; },
        { frage: 'Zwischen zwei Platten ruht ein Elektron. Wohin wird es beschleunigt?', richtig: 'zur positiven Platte', falsch: ['zur negativen Platte', 'parallel zu den Platten'] },
        { frage: 'Ein Proton und ein Elektron durchlaufen aus der Ruhe dieselbe Spannung. Was ist gleich?', richtig: 'die kinetische Energie', falsch: ['die Geschwindigkeit', 'die Beschleunigung', 'die Flugzeit'], erkl: 'Beide haben den Ladungsbetrag e. Das leichtere Elektron wird dabei viel schneller.' },
        { frage: 'Was misst das Elektronenvolt?', richtig: 'Energie', falsch: ['Spannung', 'Ladung', 'Stromstärke'] },
      ],
      mittel: [
        () => { const U = z.aus([100, 200, 400, 500, 900, 1500]); const v = v6(U); return { art: 'zahl', frage: `Berechne die Geschwindigkeit eines Elektrons nach der Beschleunigungsspannung ${de(U)} V (in 10⁶ m/s).`, gegeben: [['e', '1,602·10⁻¹⁹ C'], ['m_e', '9,109·10⁻³¹ kg']], sym: 'v', wert: v, einheit: '· 10⁶ m/s', st: 2, fallen: [{ wert: v / Math.SQRT2, hinweis: 'Die 2 unter der Wurzel fehlt.' }], weg: ['$v = \\sqrt{\\frac{2 e U}{m_e}}$', `$v = \\sqrt{\\frac{2 \\cdot 1{,}602 \\cdot 10^{-19} \\cdot ${U}}{9{,}109 \\cdot 10^{-31}}}\\,\\frac{\\text{m}}{\\text{s}} = ${tz(v, 2)} \\cdot 10^{6}\\,\\text{m/s}$`] }; },
        () => { const v = z.aus([5, 8, 10, 15, 20]); const U = (me * (v * 1e6) ** 2) / (2 * e); return { art: 'zahl', frage: `Welche Spannung braucht ein Elektron aus der Ruhe, um ${v} · 10⁶ m/s zu erreichen?`, sym: 'U', wert: U, einheit: 'V', st: 0, fallen: [{ wert: 2 * U, hinweis: 'Aus ½ m v² = e U folgt U = m v² / (2 e).' }], weg: ['$U = \\frac{m_e v^2}{2 e}$', `$U = \\frac{9{,}109 \\cdot 10^{-31} \\cdot (${v} \\cdot 10^6)^2}{2 \\cdot 1{,}602 \\cdot 10^{-19}}\\,\\text{V} = ${tz(U, 0)}\\,\\text{V}$`] }; },
        () => { const k = z.aus([2, 5, 8, 25]); return { art: 'zahl', frage: `Wie viel Joule sind ${k} keV? Gib das Ergebnis in 10⁻¹⁶ J an.`, sym: 'W', wert: k * 1000 * e * 1e16, einheit: '· 10⁻¹⁶ J', st: 2, fallen: [{ wert: (k * 1000 * e * 1e16) / 1000, hinweis: 'k steht für 1000.' }], weg: [`$${k}\\,\\text{keV} = ${tz(k * 1000)} \\cdot 1{,}602 \\cdot 10^{-19}\\,\\text{J} = ${tz(k * 1.602, 2)} \\cdot 10^{-16}\\,\\text{J}$`] }; },
      ],
      schwer: [
        () => { const U = z.aus([100, 200]), k = z.aus([4, 9]); return { art: 'zahl', frage: `Ein Elektron hat nach ${de(U)} V die Geschwindigkeit ${de(v6(U), 2)} · 10⁶ m/s. Wie schnell ist es nach der ${k}-fachen Spannung (in 10⁶ m/s)? Rechne, ohne e und die Masse zu benutzen.`, wert: v6(U) * Math.sqrt(k), einheit: '· 10⁶ m/s', st: 2, fallen: [{ wert: v6(U) * k, hinweis: 'v wächst mit der Wurzel aus der Spannung.' }], weg: ['$v \\sim \\sqrt{U}$', `$v_2 = \\sqrt{${k}} \\cdot ${tz(v6(U), 2)} \\cdot 10^6\\,\\text{m/s} = ${tz(v6(U) * Math.sqrt(k), 2)} \\cdot 10^6\\,\\text{m/s}$`] }; },
        () => { const U = z.aus([200, 400, 500]), d = z.aus([2, 4, 5]); const v = v6(U) * 1e6, t = (2 * (d / 100)) / v * 1e9; return { art: 'zahl', frage: `Ein Elektron startet an der negativen Platte aus der Ruhe und läuft zur ${d} cm entfernten positiven Platte (U = ${U} V). Wie lange dauert das in ns?`, sym: 't', wert: t, einheit: 'ns', st: 2, fallen: [{ wert: t / 2, hinweis: 'Das Elektron hat die Endgeschwindigkeit nicht von Anfang an. Die mittlere Geschwindigkeit ist v/2.' }], weg: [`Endgeschwindigkeit: $v = \\sqrt{2eU/m_e} = ${tz(v / 1e6, 2)} \\cdot 10^6\\,\\text{m/s}$`, 'Gleichmäßig beschleunigt: $d = \\frac{v}{2} t$', `$t = \\frac{2 d}{v} = ${tz(t, 2)}\\,\\text{ns}$`] }; },
        { art: 'offen', frage: 'Begründe, warum man die Endgeschwindigkeit im Längsfeld auch dann mit ½mv² = |q|U berechnen kann, wenn das Feld nicht homogen ist, die Bewegungsgleichungen der gleichmäßigen Beschleunigung aber nicht.', muster: 'Die Spannung ist definiert als Arbeit je Ladung. Die Arbeit zwischen zwei Punkten ist daher immer q U, egal wie das Feld dazwischen aussieht. Die Gleichungen s = ½at² und v = at setzen dagegen eine konstante Kraft voraus, die es nur im homogenen Feld gibt.', punkte: ['Arbeit = q·U für jedes elektrostatische Feld', 'Energieerhaltung', 'Kinematikgleichungen brauchen konstante Beschleunigung'] },
      ] },
    { id: 'ablenken', titel: 'Ablenken', text: 'Querfeld und Bahnkurve',
      leicht: [
        { frage: 'Ein Proton fliegt waagerecht zwischen zwei Platten, die obere ist positiv. Wohin wird es abgelenkt?', richtig: 'nach unten', falsch: ['nach oben', 'gar nicht'] },
        { frage: 'Ein Elektron fliegt waagerecht zwischen zwei Platten, die obere ist positiv. Wohin wird es abgelenkt?', richtig: 'nach oben', falsch: ['nach unten', 'gar nicht'] },
        { frage: 'Welche Form hat die Bahn im homogenen Querfeld?', richtig: 'eine Parabel', falsch: ['ein Kreisbogen', 'eine Gerade'] },
        { frage: 'Welche Bahn hat das Teilchen hinter den Platten, wo kein Feld mehr ist?', richtig: 'eine Gerade schräg zur alten Richtung', falsch: ['eine Parabel', 'eine Gerade in der ursprünglichen Richtung'] },
        { art: 'zuordnen', frage: 'Ordne zu.', paare: [['in Startrichtung', 'gleichförmige Bewegung'], ['quer dazu', 'gleichmäßig beschleunigte Bewegung'], ['nach den Platten', 'geradlinig gleichförmig']] },
        { frage: 'Die Ablenkspannung wird verdoppelt, sonst bleibt alles gleich. Wie ändert sich die Ablenkung am Plattenende?', richtig: 'Sie verdoppelt sich.', falsch: ['Sie vervierfacht sich.', 'Sie halbiert sich.'] },
      ],
      mittel: [
        () => { const Uy = z.aus([40, 50, 80, 100]), UB = z.aus([1000, 2000]), d = z.aus([2, 4]), l = z.aus([4, 5, 6]); const y = ((Uy * l * l) / (4 * d * UB)) * 10; return { art: 'zahl', frage: `Elektronen (U_B = ${de(UB)} V) durchlaufen Platten der Länge ${l} cm mit ${d} cm Abstand und ${Uy} V. Wie groß ist die Ablenkung am Plattenende in mm?`, sym: 'y', wert: y, einheit: 'mm', st: 2, fallen: [{ wert: 4 * y, hinweis: 'Im Nenner steht 4 d U_B.' }, { wert: y / l, hinweis: 'x wird quadriert.' }], weg: ['$y = \\frac{U_y l^2}{4 d U_B}$', `$y = \\frac{${Uy} \\cdot (${l}\\,\\text{cm})^2}{4 \\cdot ${d}\\,\\text{cm} \\cdot ${UB}} = ${tz(y, 2)}\\,\\text{mm}$`] }; },
        () => { const UB = z.aus([1000, 1500, 2000]), d = z.aus([2, 4]), l = z.aus([5, 10]), y = z.aus([2, 4, 5]); const Uy = (4 * d * UB * (y / 10)) / (l * l); return { art: 'zahl', frage: `Elektronen (U_B = ${de(UB)} V) sollen am Ende der ${l} cm langen Platten (Abstand ${d} cm) um ${y} mm abgelenkt sein. Welche Ablenkspannung brauchst du?`, sym: 'U_y', wert: Uy, einheit: 'V', st: 1, fallen: [{ wert: Uy * 10, hinweis: 'Achte auf die Einheiten: mm in cm umrechnen.' }], weg: ['$U_y = \\frac{4 d U_B y}{l^2}$', `$U_y = \\frac{4 \\cdot ${d}\\,\\text{cm} \\cdot ${UB}\\,\\text{V} \\cdot ${tz(y / 10)}\\,\\text{cm}}{(${l}\\,\\text{cm})^2} = ${tz(Uy, 1)}\\,\\text{V}$`] }; },
        { frage: 'Elektronen und Protonen werden mit derselben Spannung beschleunigt und durchlaufen dasselbe Querfeld. Wie unterscheiden sich die Bahnen?', richtig: 'gleich stark gekrümmt, aber zu verschiedenen Seiten', falsch: ['Protonen werden viel weniger abgelenkt.', 'Elektronen werden viel weniger abgelenkt.'], erkl: 'y = U_y x² / (4 d U_B) enthält weder Masse noch Ladungsbetrag.' },
      ],
      schwer: [
        () => { const Uy = z.aus([50, 60, 80]), UB = z.aus([1000, 2000]), L = z.aus([10, 15, 20]); const d = 2, l = 4, y1 = (Uy * l * l) / (4 * d * UB), ys = (y1 * (1 + (2 * L) / l)) * 10; return { art: 'zahl', frage: `Elektronen (U_B = ${de(UB)} V), Platten: Länge 4 cm, Abstand 2 cm, ${Uy} V. Der Schirm steht ${L} cm hinter dem Plattenende. Wie groß ist die Ablenkung am Schirm in mm?`, sym: 'y_S', wert: ys, einheit: 'mm', st: 1, fallen: [{ wert: y1 * 10, hinweis: 'Das ist die Ablenkung am Plattenende. Danach fliegt das Elektron schräg weiter.' }, { wert: ys - y1 * 10, hinweis: 'Die Ablenkung am Plattenende kommt noch dazu.' }], weg: [`Am Plattenende: $y_1 = \\frac{U_y l^2}{4 d U_B} = ${tz(y1 * 10, 2)}\\,\\text{mm}$`, 'Steigung dort: $\\tan\\alpha = \\frac{2 y_1}{l}$', `$y_S = y_1 + L \\tan\\alpha = ${tz(y1 * 10, 2)}\\,\\text{mm} \\cdot (1 + \\frac{2 \\cdot ${L}}{4}) = ${tz(ys, 1)}\\,\\text{mm}$`] }; },
        () => { const l = z.aus([4, 5, 6]), d = z.aus([1, 2]), UB = z.aus([500, 1000, 2000]); const U = (2 * d * d * UB) / (l * l); return { art: 'zahl', frage: `Elektronen (U_B = ${de(UB)} V) treten mittig in Platten der Länge ${l} cm und des Abstands ${d} cm ein. Ab welcher Ablenkspannung treffen sie eine Platte?`, sym: 'U_y', wert: U, einheit: 'V', st: 1, fallen: [{ wert: 2 * U, hinweis: 'Das Elektron startet in der Mitte. Es hat nur d/2 Platz.' }], weg: ['Grenzfall: $y(l) = \\frac{d}{2}$', '$\\frac{U_y l^2}{4 d U_B} = \\frac{d}{2} \\Rightarrow U_y = \\frac{2 d^2 U_B}{l^2}$', `$U_y = ${tz(U, 1)}\\,\\text{V}$`] }; },
        { art: 'offen', frage: 'Leite die Bahngleichung y(x) eines Teilchens im Querfeld aus den Bewegungsgleichungen her.', muster: 'In x-Richtung wirkt keine Kraft: x = v0 t, also t = x/v0. In y-Richtung wirkt F = q E, also a = q E / m und y = ½ a t². Einsetzen ergibt y = q E x² / (2 m v0²) mit E = U/d. Das ist eine Parabel.', punkte: ['x = v0·t', 'y = ½·(qE/m)·t²', 't eliminieren, Parabel'] },
      ] },
    { id: 'millikan', titel: 'Nur eA: Millikan', text: 'Schwebende Tröpfchen und gequantelte Ladung',
      leicht: [
        { frage: 'Ein Öltröpfchen schwebt zwischen waagerechten Platten. Was gilt?', richtig: 'Elektrische Kraft und Gewichtskraft sind gleich groß und entgegengesetzt.', falsch: ['Es wirkt keine Kraft.', 'Die elektrische Kraft ist etwas größer als die Gewichtskraft.'] },
        { frage: 'Ein negativ geladenes Tröpfchen soll schweben. Welche Platte muss positiv sein?', richtig: 'die obere', falsch: ['die untere', 'das ist egal'] },
        { art: 'sortieren', frage: 'Welche Ladungen kann ein Tröpfchen tragen? (e ≈ 1,6·10⁻¹⁹ C)', gruppen: { möglich: ['1,6·10⁻¹⁹ C', '4,8·10⁻¹⁹ C', '8,0·10⁻¹⁹ C'], 'nicht möglich': ['0,8·10⁻¹⁹ C', '2,4·10⁻¹⁹ C', '4,0·10⁻¹⁹ C'] } },
        { frage: 'Was bedeutet: Die Ladung ist gequantelt?', richtig: 'Sie kommt nur als ganzzahliges Vielfaches von e vor.', falsch: ['Sie kann jeden beliebigen Wert haben.', 'Sie ist bei allen Körpern gleich groß.'] },
        { frage: 'Die Spannung wird über den Schwebewert erhöht. Was macht das Tröpfchen?', richtig: 'Es steigt.', falsch: ['Es sinkt schneller.', 'Es schwebt weiter.'] },
        { frage: 'Von zwei gleich großen Tröpfchen schwebt A bei 300 V, B bei 150 V. Welches trägt mehr Ladung?', richtig: 'B', falsch: ['A', 'beide gleich viel'], erkl: 'q = mgd/U. Kleinere Schwebespannung heißt größere Ladung.' },
      ],
      mittel: [
        () => { const n = z.ganz(1, 6), m = z.aus([2, 3, 4, 5]), d = z.aus([5, 6, 8]); const U = Math.round((m * 1e-15 * 9.81 * d * 1e-3) / (n * e)); const q = (m * 1e-15 * 9.81 * d * 1e-3) / U; return { art: 'zahl', frage: `Ein Tröpfchen (m = ${m}·10⁻¹⁵ kg) schwebt bei ${de(U)} V zwischen Platten mit ${d} mm Abstand. Berechne seine Ladung in 10⁻¹⁹ C.`, sym: 'q', wert: q * 1e19, einheit: '· 10⁻¹⁹ C', st: 2, fallen: [{ wert: q * 1e19 * 1000, hinweis: 'Den Abstand in Meter einsetzen.' }], weg: ['$q = \\frac{m g d}{U}$', `$q = \\frac{${m} \\cdot 10^{-15} \\cdot 9{,}81 \\cdot ${tz(d / 1000)}}{${tz(U)}}\\,\\text{C} = ${tz(q * 1e19, 2)} \\cdot 10^{-19}\\,\\text{C}$`] }; },
        { frage: 'Ein Tröpfchen trägt 6,4·10⁻¹⁹ C. Wie viele Elementarladungen sind das?', richtig: '4', falsch: ['2', '6', '64'], weg: ['$6{,}4 : 1{,}6 = 4$'] },
        { frage: 'Warum misst man sehr viele Tröpfchen?', richtig: 'Erst viele Werte zeigen, dass sie sich um Vielfache eines kleinsten Werts häufen.', falsch: ['Jedes Tröpfchen liefert direkt den Wert e.', 'Damit die Spannung genauer wird.'] },
      ],
      schwer: [
        { frage: 'Gemessen wurden 4,8 · 10⁻¹⁹ C, 8,0 · 10⁻¹⁹ C und 11,2 · 10⁻¹⁹ C. Was ist der größte Wert für die Elementarladung, der zu allen passt?', richtig: '1,6·10⁻¹⁹ C', falsch: ['3,2·10⁻¹⁹ C', '4,8·10⁻¹⁹ C', '0,8·10⁻¹⁹ C'], erkl: '3, 5 und 7 mal 1,6. Ein Wert von 0,8 passt zwar auch, ist aber nicht der größte.' },
        { art: 'offen', frage: 'Erläutere, wie man beim Millikan-Versuch vorgeht und die Messwerte statistisch auswertet.', muster: 'Für viele Tröpfchen bestimmt man den Radius aus der Sinkgeschwindigkeit ohne Feld und die Schwebespannung. Daraus folgt q = m g d / U. Die Werte trägt man in ein Häufigkeitsdiagramm ein. Sie häufen sich bei Vielfachen eines kleinsten Wertes. Jeden Wert teilt man durch seine ganze Zahl und mittelt, daraus folgt e mit Unsicherheit.', punkte: ['Masse aus Sinkgeschwindigkeit', 'Ladung aus Schwebebedingung', 'Häufungen bei Vielfachen', 'Mittelwert für e'] },
        () => { const n = z.ganz(2, 6), U = z.aus([200, 300, 400]), k = z.aus([1, 2]); const U2 = (U * n) / (n + k); return { art: 'zahl', frage: `Ein Tröpfchen mit ${n} überzähligen Elektronen schwebt bei ${U} V. Durch Bestrahlung nimmt es ${k === 1 ? 'ein Elektron' : 'zwei Elektronen'} zusätzlich auf. Bei welcher Spannung schwebt es jetzt?`, sym: 'U_2', wert: U2, einheit: 'V', st: 1, fallen: [{ wert: (U * (n + k)) / n, hinweis: 'Mehr Ladung braucht ein schwächeres Feld.' }], weg: ['$q U = m g d$ bleibt gleich, also $q_1 U_1 = q_2 U_2$.', `$U_2 = ${U}\\,\\text{V} \\cdot \\frac{${n}}{${n + k}} = ${tz(U2, 1)}\\,\\text{V}$`] }; },
      ] },
  ],
};
