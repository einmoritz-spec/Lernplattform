import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
// Vier Phasen des Schwingkreises
const phase = (x, y, titel, oben, unten, strom) => `<g transform="translate(${x} ${y})"><text x="85" y="14" text-anchor="middle">${titel}</text><g stroke="var(--text)" stroke-width="2" fill="none"><path d="M40 68V35H130V55M40 82V115H130V95"/><path d="M22 68H58M22 82H58" stroke-width="4"/></g><path d="M130 55c14 0 14 10 0 10c14 0 14 10 0 10c14 0 14 10 0 10c14 0 14 10 0 10" stroke="var(--z-braun)" stroke-width="3" fill="none"/><text x="14" y="66" text-anchor="middle" font-size="18" fill="var(--z-violett)">${oben}</text><text x="14" y="96" text-anchor="middle" font-size="18" fill="var(--z-violett)">${unten}</text>${strom ? `<path d="${strom > 0 ? 'M70 35h30' : 'M100 35h-30'}" stroke="var(--z-orange)" stroke-width="4"/><path d="${strom > 0 ? 'M106 35l-11-6v12z' : 'M64 35l11-6v12z'}" fill="var(--z-orange)"/><text x="85" y="55" text-anchor="middle" fill="var(--z-orange)">I</text>` : ''}</g>`;
const phasenSvg = `<svg viewBox="0 0 360 270" font-size="13" fill="var(--text)">${phase(5, 5, 't = 0: geladen', '+', '−', 0)}${phase(185, 5, 't = T/4: Strom maximal', '', '', 1)}${phase(5, 140, 't = T/2: umgeladen', '−', '+', 0)}${phase(185, 140, 't = 3T/4: Strom zurück', '', '', -1)}</svg>`;
// B schwingt senkrecht zur Zeichenebene, schräg projiziert
const welle = (dx, dy) => Array.from({ length: 141 }, (_, i) => { const a = Math.sin((i / 140) * 4 * Math.PI) * 50; return `${(20 + i * 2 + dx * a).toFixed(1)},${(90 + dy * a).toFixed(1)}`; }).join(' ');
const wellenSvg = `<svg viewBox="0 0 360 175" font-size="13" fill="var(--text)"><path d="M20 90H335" stroke="var(--linie-stark)" stroke-width="2"/><path d="M330 85l12 5-12 5z"/><polyline points="${welle(0, -1)}" fill="none" stroke="var(--z-violett)" stroke-width="3"/><polyline points="${welle(-0.35, 0.45)}" fill="none" stroke="var(--z-orange)" stroke-width="3"/><path d="M55 163H195M55 157v12M195 157v12" stroke="var(--text)" stroke-width="1.5"/><text x="125" y="155" text-anchor="middle">Wellenlänge λ</text><text x="55" y="28" text-anchor="middle" fill="var(--z-violett)">E</text><text x="24" y="128" text-anchor="middle" fill="var(--z-orange)">B</text><text x="328" y="76" text-anchor="middle">c</text></svg>`;
export default {
  einstieg: 'Dein Radio empfängt Dutzende Sender gleichzeitig, spielt aber nur den, den du einstellst. Im Inneren steckt dafür eine Schaltung, in der Energie wie bei einem Pendel hin und her schwingt.',
  abschnitte: [
    { titel: 'Der Schwingkreis', teile: [
      'Ein **Schwingkreis** besteht aus einem Kondensator und einer Spule, die direkt miteinander verbunden sind. Lädst du den Kondensator und schließt dann den Kreis, entsteht eine **elektromagnetische Schwingung**: Ladung, Spannung und Stromstärke wechseln periodisch ihre Richtung.',
      { art: 'bild', svg: phasenSvg, alt: 'Vier Phasen des Schwingkreises: geladen, maximaler Strom, umgeladen, maximaler Strom in Gegenrichtung', quelle: 'eigen' },
      { art: 'liste', nummern: true, punkte: ['Der geladene Kondensator beginnt sich über die Spule zu entladen. Die Selbstinduktion lässt den Strom nur allmählich wachsen.', 'Ist der Kondensator leer, ist der Strom am größten und das Magnetfeld der Spule am stärksten.', 'Der Strom kann nicht plötzlich aufhören. Die Selbstinduktion treibt ihn weiter und lädt den Kondensator mit umgekehrter Polung.', 'Dann läuft alles in Gegenrichtung ab, bis der Anfangszustand wieder erreicht ist.'] },
    ] },
    { titel: 'Energie pendelt', teile: [
      'Im geladenen Kondensator steckt die Energie im **elektrischen Feld**, bei maximalem Strom steckt sie im **Magnetfeld** der Spule. Im idealen Schwingkreis ohne Widerstand bleibt die Summe konstant.',
      { art: 'tabelle', titel: 'Vergleich mit mechanischen Schwingungen', kopf: ['Schwingkreis', 'Federschwinger (waagerecht)', 'Fadenpendel'], zeilen: [['Ladung $q$', 'Auslenkung $s$', 'Auslenkwinkel'], ['Stromstärke $i$', 'Geschwindigkeit $v$', 'Bahngeschwindigkeit'], ['Induktivität $L$ (Trägheit)', 'Masse $m$', 'Masse $m$ des Pendelkörpers'], ['$1/C$', 'Federkonstante $D$', 'Rückstellung durch die Gewichtskraft ($mg/l$)'], ['Energie im elektrischen Feld', 'Spannenergie', 'Lageenergie'], ['Energie im Magnetfeld', 'Bewegungsenergie', 'Bewegungsenergie'], ['Drahtwiderstand $R$', 'Reibung', 'Luftwiderstand']] },
      { art: 'modul', laden: () => import('../module/schwingkreis-pendeln.js'), titel: 'Schwingkreis und Federschwinger', text: 'Starte und halte an verschiedenen Stellen an: Wo steckt die Energie? Verändere dann L, C und den Widerstand.' },
      { art: 'merke', text: 'Ein realer Schwingkreis schwingt gedämpft: Am Widerstand wird Energie in Wärme umgewandelt, ein Teil wird auch abgestrahlt. Für eine ungedämpfte Schwingung muss im richtigen Takt Energie nachgeliefert werden (Rückkopplung).' },
      { art: 'irrtum', falsch: 'Ist der Kondensator entladen, ist die Schwingung zu Ende.', richtig: 'In diesem Moment fließt der größte Strom. Die ganze Energie steckt im Magnetfeld und lädt den Kondensator erneut.' },
    ] },
    { titel: 'Wie schnell schwingt er?', teile: [
      'Eine große Kapazität nimmt viel Ladung auf, das Umladen dauert länger. Eine große Induktivität macht den Strom träge. Beides verlängert die **Periodendauer** $T$.',
      { art: 'mehr', titel: 'Nur eA: thomsonsche Schwingungsgleichung', teile: [
        { art: 'formel', tex: '\\begin{gathered} T = 2\\pi \\sqrt{L \\cdot C} \\\\ f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} \\end{gathered}', groessen: [['T', 'Periodendauer', 's'], ['f_0', 'Eigenfrequenz', 'Hz'], ['L', 'Induktivität', 'H'], ['C', 'Kapazität', 'F']] },
        'Herleitung: Die Spannungen an Spule und Kondensator ergeben zusammen null, $L \\ddot q + \\dfrac{q}{C} = 0$. Der Ansatz $q(t) = \\hat q \\cos(\\omega t)$ liefert $-L\\omega^2 + \\dfrac1C = 0$, also $\\omega = \\dfrac{1}{\\sqrt{LC}}$.',
        'Für den anfangs geladenen Kondensator gilt: $u(t) = \\hat u \\cos(\\omega t)$, $i(t) = -\\hat\\imath \\sin(\\omega t)$ mit $\\hat\\imath = \\omega C \\hat u$. Spannung und Strom sind um eine Viertelperiode verschoben.',
        'Die Energien sind $E_{el} = \\tfrac12 C u^2$ und $E_{mag} = \\tfrac12 L i^2$. Beide schwanken mit der doppelten Frequenz, und $\\tfrac12 C \\hat u^2 = \\tfrac12 L \\hat\\imath^2$.',
      ] },
    ] },
    { titel: 'Vom Schwingkreis zur Welle', teile: [
      'Biegt man die Kondensatorplatten weit auseinander und streckt die Spule zu einem Draht, bleibt ein gerader Leiter übrig: ein **Dipol**. In ihm schwingen die Elektronen sehr schnell hin und her. Seine Felder reichen weit in den Raum und lösen sich als **elektromagnetische Welle** ab.',
      'Ein sich änderndes elektrisches Feld erzeugt ein magnetisches Wirbelfeld und umgekehrt. So pflanzt sich die Welle auch durch den leeren Raum fort. Im Fernfeld stehen $E$, $B$ und die Ausbreitungsrichtung paarweise senkrecht, und $E$ und $B$ schwingen in Phase. Heinrich Hertz hat solche Wellen um 1887 nachgewiesen.',
      { art: 'bild', svg: wellenSvg, alt: 'Elektromagnetische Welle: elektrisches und magnetisches Feld schwingen in Phase, senkrecht zueinander (perspektivisch gezeichnet)', quelle: 'eigen', unterschrift: 'B schwingt senkrecht zur Zeichenebene, hier schräg angedeutet.' },
      { art: 'formel', tex: 'c = \\lambda \\cdot f', groessen: [['c', 'Lichtgeschwindigkeit, 299 792 458 im Vakuum', 'm/s'], ['\\lambda', 'Wellenlänge', 'm'], ['f', 'Frequenz', 'Hz']], text: 'Ein Dipol arbeitet besonders gut, wenn er etwa halb so lang wie die Wellenlänge ist.' },
      'Beim **Senden** wird dem Trägersignal die Information aufgeprägt (Modulation). Die **Empfangsantenne** wird von allen Wellen angeregt. Der Empfangsschwingkreis reagiert aber nur stark auf die Frequenz nahe seiner Eigenfrequenz. Das ist **Resonanz**.',
      { art: 'bild', src: 'bilder/schwingkreis.webp', breit: 480, alt: 'Drehkondensator mit ineinandergreifenden Metallplatten und einer Messingachse.',
        unterschrift: 'Ein Drehkondensator: Drehst du die Achse, greifen die Plattenpakete mehr oder weniger ineinander. So ändert sich die Kapazität und damit die Frequenz, auf die das Radio abgestimmt ist.',
        quelle: { titel: 'Air capacitor', urheber: 'מאירגוט', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Air_capacitor.jpg', aenderung: 'verkleinert' } },
      { art: 'modul', laden: () => import('../module/schwingkreis-abstimmen.js'), titel: 'Sender einstellen', text: 'Drehe am Kondensator und stelle nacheinander die Sender A, B und C ein. Was ändert eine höhere Güte?' },
    ] },
  ],
  versuche: [
    { titel: 'Schwingung sichtbar machen', frage: 'Wie verläuft die Spannung am Kondensator nach dem Zuschalten der Spule?',
      material: ['Spule mit 1000 Windungen mit geschlossenem Eisenkern', 'Kondensatoren 1 µF und 4 µF (ungepolt)', 'Batterie 4,5 V, Umschalter', 'Messwerterfassung oder Speicheroszilloskop'],
      sicherheit: 'Nur mit kleiner Spannung laden. Beim Umschalten an der Spule keine blanken Kontakte berühren, es können Induktionsspannungen entstehen.',
      schritte: ['Lade den Kondensator an der Batterie.', 'Lege ihn mit dem Umschalter an die Spule und zeichne die Spannung auf.', 'Wiederhole mit dem zweiten Kondensator.', 'Miss die Periodendauern über mehrere Perioden.'],
      beobachtung: 'Die Spannung schwingt um null und klingt rasch ab, oft sind nur einige Perioden deutlich zu sehen. Mit 4 µF ist die Periodendauer ungefähr doppelt so groß wie mit 1 µF. Die Periodendauern liegen je nach Spule im Bereich von Millisekunden.',
      auswertung: ['Die Dämpfung kommt vom Drahtwiderstand und von Verlusten im Eisenkern.', 'eA: Vierfache Kapazität verdoppelt $T$, wie $T = 2\\pi\\sqrt{LC}$ sagt. Aus $T$ und $C$ kannst du $L$ bestimmen. Mit Eisenkern hängt $L$ etwas von der Stromstärke ab, deshalb passt der Wert nur ungefähr.'] },
    { titel: 'Abschirmen', frage: 'Was geschieht mit dem Empfang in einer Metallhülle?',
      material: ['kleines Radio mit Teleskopantenne', 'Alufolie oder eine Metalldose mit Deckel', 'ein Karton'],
      schritte: ['Stelle einen Sender ein.', 'Stelle das laufende Radio in den Karton und höre hin.', 'Wickle es dann rundum in Alufolie.'],
      beobachtung: 'Im Karton ändert sich wenig. In der geschlossenen Folie wird der Empfang stark gestört oder verschwindet. Bei starken Sendern und Lücken in der Folie ist noch etwas zu hören.',
      auswertung: ['Die Welle treibt im Metall Ströme an, deren Felder sie im Inneren weitgehend auslöschen. Pappe enthält keine beweglichen Ladungen und lässt sie durch.'] },
  ],
  merken: [
    { titel: 'Schwingkreis', text: 'Kondensator und Spule: Energie pendelt zwischen elektrischem und magnetischem Feld.' },
    { titel: 'Analogie', text: '$q$ entspricht der Auslenkung, $i$ der Geschwindigkeit, $L$ der Masse, $1/C$ der Federkonstante.' },
    { titel: 'Dämpfung', text: 'Widerstand wandelt Energie in Wärme um, die Amplitude nimmt ab.' },
    { titel: 'Thomson (eA)', text: '$T = 2\\pi\\sqrt{LC}$.' },
    { titel: 'Wellen', text: 'Ein Dipol strahlt elektromagnetische Wellen ab, $c = \\lambda f$. Empfang gelingt durch Resonanz.' },
  ],
  uebungen: [
    { id: 'energie', titel: 'Ablauf und Energie', text: 'Phasen der Schwingung und Vergleich mit dem Pendel',
      leicht: [
        { art: 'reihenfolge', frage: 'Ordne den Ablauf, beginnend mit dem geladenen Kondensator.', folge: ['Kondensator geladen, kein Strom', 'Kondensator leer, Strom maximal', 'Kondensator umgekehrt geladen', 'Kondensator leer, Strom maximal in Gegenrichtung'] },
        { frage: 'Wo steckt die Energie, wenn der Strom am größten ist?', richtig: 'im Magnetfeld der Spule', falsch: ['im elektrischen Feld des Kondensators', 'sie ist vorübergehend verschwunden'], warum: { 'im elektrischen Feld des Kondensators': 'In diesem Moment ist der Kondensator ungeladen.' } },
        { art: 'zuordnen', frage: 'Was entspricht beim Federschwinger?', paare: [['Ladung', 'Auslenkung'], ['Stromstärke', 'Geschwindigkeit'], ['Induktivität', 'Masse'], ['Widerstand', 'Reibung']], dazu: ['Federlänge'] },
        { frage: 'Welche zwei Bauteile bilden einen Schwingkreis?', richtig: 'Kondensator und Spule', falsch: ['zwei Widerstände', 'Batterie und Lampe'] },
        { frage: 'Welche Erscheinung in der Spule sorgt dafür, dass der Strom nach dem Entladen weiterfließt?', richtig: 'Selbstinduktion', falsch: ['Influenz', 'der ohmsche Widerstand'], warum: { 'der ohmsche Widerstand': 'Er bremst den Strom nur und nimmt Energie heraus.' } },
        { art: 'sortieren', frage: 'Zu welcher Energieform gehört es?', gruppen: { 'elektrisches Feld': ['Kondensator maximal geladen', 'Pendel im Umkehrpunkt (Vergleich)'], 'Magnetfeld': ['Strom maximal', 'Pendel in der Ruhelage (Vergleich)'] } },
      ],
      mittel: [
        { frage: 'Welche Phase hat der Schwingkreis eine Viertelperiode nach „Kondensator voll geladen“?', richtig: 'Der Kondensator ist leer und der Strom maximal.', falsch: ['Der Kondensator ist umgekehrt geladen.', 'Spannung und Strom sind null.'], warum: { 'Der Kondensator ist umgekehrt geladen.': 'Das ist erst nach einer halben Periode so.' } },
        { frage: 'Wie oft je Periode ist die Energie im Kondensator maximal?', richtig: 'zweimal', falsch: ['einmal', 'viermal'], warum: { 'einmal': 'Die Energie hängt von u² ab. Auch bei umgekehrter Polung ist sie maximal.' } },
        { art: 'luecken', frage: 'Setze ein.', text: 'Beim Entladen wächst das {Magnetfeld} der Spule, das {elektrische} Feld des Kondensators nimmt ab. Durch den {Widerstand} geht Energie als {Wärme} verloren.', dazu: ['Gravitationsfeld', 'Licht'] },
        { frage: 'Ein u(t)-Diagramm zeigt eine Schwingung mit abnehmender Amplitude und gleicher Periodendauer. Was ist die Ursache der Abnahme?', richtig: 'Energie wird am Widerstand in Wärme umgewandelt.', falsch: ['Die Kapazität des Kondensators nimmt beim Umladen ständig ab.', 'Die Ladungen werden vernichtet.'], warum: { 'Die Ladungen werden vernichtet.': 'Ladung bleibt erhalten. Sie verteilt sich am Ende gleichmäßig.' } },
        { frage: 'Welche Größe entspricht dem Kehrwert der Kapazität?', richtig: 'die Federkonstante', falsch: ['die Masse', 'die Auslenkung'] },
        { frage: 'Wann ist beim Fadenpendel der Zustand erreicht, der dem geladenen Kondensator entspricht?', richtig: 'im Umkehrpunkt', falsch: ['beim Durchgang durch die Ruhelage', 'wenn es zum Stillstand gekommen ist'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Vergleiche Schwingkreis und waagerechten Federschwinger unter energetischen Aspekten über eine Periode.', muster: 'Beide wandeln zwei Energieformen periodisch ineinander um. Start: Spannenergie bzw. elektrische Feldenergie maximal. Nach T/4: Bewegungsenergie bzw. magnetische Feldenergie maximal. Nach T/2 wieder die erste Form, mit umgekehrter Auslenkung bzw. Polung. Ohne Reibung bzw. Widerstand ist die Summe konstant, sonst wird ein Teil zu Wärme.', punkte: ['zwei entsprechende Energiepaare', 'zeitlicher Ablauf mit T/4', 'Energieerhaltung im Idealfall', 'Dämpfung'] },
        { art: 'offen', frage: 'Erkläre, warum der Strom weiterfließt, obwohl der Kondensator schon entladen ist.', muster: 'Würde der Strom abnehmen, änderte sich der Fluss in der Spule. Die Selbstinduktionsspannung wirkt nach der lenzschen Regel der Abnahme entgegen und treibt den Strom in gleicher Richtung weiter. Die Energie dafür kommt aus dem Magnetfeld.', punkte: ['Selbstinduktion', 'lenzsche Regel', 'Energie aus dem Magnetfeld'] },
        { frage: 'Ein Empfänger ist auf einen Sender eingestellt. Was bedeutet das?', richtig: 'Die Eigenfrequenz des Schwingkreises stimmt mit der Sendefrequenz überein.', falsch: ['Die Antenne nimmt nur diese eine Welle auf.', 'Der Schwingkreis erzeugt die Welle des Senders selbst und verstärkt sie.'], warum: { 'Die Antenne nimmt nur diese eine Welle auf.': 'Die Antenne wird von allen Wellen angeregt. Erst die Resonanz wählt aus.' } },
        { frage: 'Die Spule wird bei gleichem Kondensator durch eine mit größerer Induktivität ersetzt. Was passiert?', richtig: 'Die Schwingung wird langsamer.', falsch: ['Die Schwingung wird schneller.', 'Nur die Dämpfung ändert sich, die Dauer nie.'] },
        { frage: 'Warum schwingen Elektronen in einem Dipol mit sehr hoher Frequenz?', richtig: 'Kapazität und Induktivität eines kurzen Leiters sind sehr klein.', falsch: ['Ein gerader Leiter hat fast keinen ohmschen Widerstand, der bremsen könnte.', 'Elektronen sind im Draht schneller als das Licht.'] },
        { art: 'offen', frage: 'Nenne die Gemeinsamkeiten und den wichtigsten Unterschied zwischen geschlossenem Schwingkreis und Dipol.', muster: 'Beide führen elektromagnetische Schwingungen mit einer Eigenfrequenz aus, in beiden wechseln sich Ladungstrennung und Strom ab. Beim geschlossenen Schwingkreis bleiben die Felder im Wesentlichen in Kondensator und Spule, der Dipol strahlt seine Energie gut in den Raum ab.', punkte: ['Eigenfrequenz', 'Wechsel von Ladung und Strom', 'Dipol strahlt ab'] },
      ] },
    { id: 'thomson', titel: 'Thomson-Gleichung und Wellen (eA)', text: 'Periodendauer, Frequenz, Wellenlänge',
      leicht: [
        () => { const f = z.ganz(88, 107) + z.aus([0, 0.2, 0.4, 0.6, 0.8]), l = +(299.792458 / f).toFixed(3); return { art: 'zahl', frage: `Ein UKW-Sender arbeitet bei ${de(f)} MHz. Wie groß ist die Wellenlänge?`, sym: '\\lambda', wert: l, einheit: 'm', tol: 0.01, st: 2, fallen: [{ wert: +(l * 1e6).toFixed(0), hinweis: 'MHz bedeutet 10⁶ Hz.' }], weg: [`$\\lambda = c/f = \\dfrac{2{,}998 \\cdot 10^8\\,\\text{m/s}}{${tz(f)} \\cdot 10^6\\,\\text{Hz}} = ${tz(l, 2)}\\,\\text{m}$`] }; },
        { frage: 'Die Kapazität wird vervierfacht. Wie ändert sich T?', richtig: 'verdoppelt sich', falsch: ['vervierfacht sich', 'halbiert sich'], warum: { 'vervierfacht sich': 'C steht unter der Wurzel.' } },
        { frage: 'Welche Formel gibt die Eigenfrequenz an?', richtig: '$f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$', falsch: ['$f_0 = 2\\pi\\sqrt{LC}$', '$f_0 = \\dfrac{1}{\\sqrt{2\\pi LC}}$'], warum: { '$f_0 = 2\\pi\\sqrt{LC}$': 'Das ist die Periodendauer.' } },
      ],
      mittel: [
        () => { const L = z.aus([0.5, 2, 5, 10]), C = z.aus([1, 2, 4, 10]), T = +(2 * Math.PI * Math.sqrt(L * C * 1e-6) * 1000).toFixed(3); return { art: 'zahl', frage: `Wie groß ist die Periodendauer eines Schwingkreises mit L = ${de(L)} H und C = ${C} µF in Millisekunden?`, sym: 'T', wert: T, einheit: 'ms', tol: 0.01, st: 2, fallen: [{ wert: +(T * 1000).toFixed(1), hinweis: 'µF in F umrechnen.' }, { wert: +(T / (2 * Math.PI)).toFixed(3), hinweis: '2π fehlt.' }], weg: [`$T = 2\\pi\\sqrt{LC} = 2\\pi\\sqrt{${tz(L)}\\,\\text{H} \\cdot ${C} \\cdot 10^{-6}\\,\\text{F}} = ${tz(T, 2)}\\,\\text{ms}$`] }; },
        () => { const f = z.aus([500, 800, 1000, 1500]), L = z.aus([100, 200, 300]), C = +(1 / ((2 * Math.PI * f * 1e3) ** 2 * L * 1e-6) * 1e12).toFixed(1); return { art: 'zahl', frage: `Ein Empfänger mit L = ${L} µH soll auf ${f} kHz abgestimmt werden. Welche Kapazität ist nötig (in pF)?`, sym: 'C', wert: C, einheit: 'pF', tol: 0.01, st: 1, fallen: [{ wert: +(C * 2 * Math.PI).toFixed(1), hinweis: 'Beim Quadrieren wird auch 2π quadriert.' }, { wert: +(C * (2 * Math.PI) ** 2).toFixed(1), hinweis: '2π fehlt.' }], weg: [`$C = \\dfrac{1}{(2\\pi f)^2 L}$`, `$C = \\dfrac{1}{(2\\pi \\cdot ${f} \\cdot 10^3)^2 \\cdot ${L} \\cdot 10^{-6}}\\,\\text{F} = ${tz(C, 1)}\\,\\text{pF}$`] }; },
        { frage: 'Wie lang sollte ein Empfangsdipol für eine Wellenlänge von 3 m etwa sein?', richtig: '1,5 m', falsch: ['3 m', '6 m'], warum: { '3 m': 'Günstig ist die halbe Wellenlänge.' } },
      ],
      schwer: [
        () => { const C = z.aus([1, 4, 10]), U = z.aus([10, 20]), L = z.aus([0.4, 2.5]), I = +(U * Math.sqrt((C * 1e-6) / L) * 1000).toFixed(3); return { art: 'zahl', frage: `Ein Kondensator (${C} µF) wird auf ${U} V geladen und dann mit einer Spule (${de(L)} H) verbunden. Wie groß ist die höchste Stromstärke in mA (ohne Verluste)?`, sym: '\\hat\\imath', wert: I, einheit: 'mA', tol: 0.01, st: 1, tipp: 'Energieerhaltung.', fallen: [{ wert: +(U * (C * 1e-6) / L * 1000).toFixed(6), hinweis: 'Die Wurzel fehlt.' }], weg: ['$\\tfrac12 C \\hat u^2 = \\tfrac12 L \\hat\\imath^2$', `$\\hat\\imath = \\hat u \\sqrt{C/L} = ${U}\\,\\text{V} \\cdot \\sqrt{\\dfrac{${C} \\cdot 10^{-6}}{${tz(L)}}}\\,\\tfrac{\\text{s}}{\\text{H}} = ${tz(I, 1)}\\,\\text{mA}$`] }; },
        () => { const T = z.aus([2, 4, 8]), C = z.aus([2, 4, 5]), L = +(((T * 1e-3) / (2 * Math.PI)) ** 2 / (C * 1e-6)).toFixed(4); return { art: 'zahl', frage: `Aus dem u(t)-Diagramm liest du ab: 5 Perioden dauern ${5 * T} ms. Der Kondensator hat ${C} µF. Bestimme L.`, sym: 'L', wert: L, einheit: 'H', tol: 0.01, st: 4, fallen: [{ wert: +(L * 25).toFixed(3), hinweis: 'Zuerst eine einzelne Periode bestimmen.' }], weg: [`$T = ${5 * T}\\,\\text{ms} / 5 = ${T}\\,\\text{ms}$`, `$L = \\dfrac{T^2}{4\\pi^2 C} = ${tz(L, 4)}\\,\\text{H}$`] }; },
        { frage: 'Zu welchem Zeitpunkt nach dem Start ist die Energie erstmals je zur Hälfte im elektrischen und im magnetischen Feld?', richtig: 'T/8', falsch: ['T/4', 'T/2'], warum: { 'T/4': 'Dann steckt alles im Magnetfeld.' }, tipp: 'Wann ist cos² = ½?' },
      ] },
  ],
};
