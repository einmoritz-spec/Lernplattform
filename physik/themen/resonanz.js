import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// Resonanzkurven zum Ablesen
function kurven() {
  const X = (f) => 46 + (f / 4) * 296, Y = (a) => 224 - (a / 6) * 196;
  const T = (x, y, t, a = 'middle', f = 'var(--text)') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" fill="${f}">${t}</text>`;
  const L = (x1, y1, x2, y2, f, w = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}"/>`;
  let g = '';
  for (let f = 0; f <= 4; f++) g += L(X(f), 28, X(f), 224, 'var(--linie-stark)') + T(X(f), 242, f);
  for (let a = 1; a <= 6; a++) g += L(46, Y(a), 342, Y(a), 'var(--linie-stark)') + T(40, Y(a) + 5, a, 'end');
  g += L(46, 224, 350, 224, 'var(--text)', 2) + L(46, 224, 46, 20, 'var(--text)', 2) + T(352, 258, 'Erregerfrequenz in Hz', 'end') + T(8, 16, 'Amplitude in cm', 'start');
  const kurve = (d, farbe, strich) => `<polyline points="${Array.from({ length: 201 }, (_, i) => i / 50).map((f) => `${X(f)},${Y(1 / Math.hypot(1 - (f / 2) ** 2, d * (f / 2)))}`).join(' ')}" fill="none" stroke="var(--z-${farbe})" stroke-width="3"${strich ? ' stroke-dasharray="7 4"' : ''}/>`;
  g += kurve(0.2, 'violett') + kurve(0.5, 'orange', true) + T(X(2) + 16, Y(5) + 4, 'A', 'start', 'var(--z-violett)') + T(X(2) + 34, Y(1.9), 'B', 'start', 'var(--z-orange)');
  const alt = 'Zwei Resonanzkurven über der Erregerfrequenz von 0 bis 4 Hz. Beide beginnen bei 1 cm. Kurve A hat ein hohes, schmales Maximum von etwa 5 cm nahe 2 Hz, Kurve B gestrichelt ein breites Maximum von etwa 2 cm etwas unter 2 Hz.';
  return { svg: `<svg viewBox="0 0 360 264" role="img" aria-label="${alt}">${g}</svg>`, alt, breit: 380 };
}
const RK = kurven();

export default {
  einstieg: 'Gibst du einer Schaukel im richtigen Takt kleine Schubse, schwingt sie immer höher. Schubst du zu schnell oder zu langsam, passiert wenig.',
  abschnitte: [
    { titel: 'Gedämpfte Schwingungen', teile: [
      'Jede wirkliche Schwingung, der keine Energie zugeführt wird, klingt ab. Das heißt **Dämpfung**. Ursachen sind Luftwiderstand, Reibung in Lagern, innere Reibung im Material und Wirbelströme. Die mechanische Energie wird dabei nach und nach zu thermischer Energie.',
      'Weil die Energie zum Quadrat der Amplitude gehört ($E = \\frac{D}{2} y_{max}^2$), ist sie bei halber Amplitude schon auf ein Viertel gesunken.',
      { art: 'modul', laden: () => import('../module/resonanz-daempfung.js'), titel: 'Abklingende Schwingung', text: 'Verändere die Dämpfung. Vergleiche die Höhe aufeinanderfolgender Maxima und lies die Halbwertszeit der Amplitude ab.' },
      'Bei schwacher Dämpfung liegen die Maxima auf einer abklingenden Kurve, der **Einhüllenden**. Die Periodendauer bleibt fast so groß wie ohne Dämpfung. Bei sehr starker Dämpfung schwingt der Körper gar nicht mehr, sondern kriecht zur Ruhelage zurück.',
      'Manchmal ist Dämpfung erwünscht: Stoßdämpfer im Auto, Türschließer und Zeigerinstrumente sollen rasch zur Ruhe kommen.',
      { art: 'mehr', titel: 'Nur eA: Geschwindigkeitsproportionale Dämpfung', teile: [
        'Ist die Reibungskraft $F_R = -b v$, lautet die Bewegungsgleichung $m \\ddot y = -D y - b \\dot y$. Ihre Lösung bei schwacher Dämpfung ist:',
        { art: 'formel', tex: 'y(t) = y_{max} \\cdot e^{-\\delta t} \\cdot \\sin(\\omega t)', groessen: [['\\delta = \\frac{b}{2m}', 'Abklingkonstante', '1/s'], ['\\omega = \\sqrt{\\omega_0^2 - \\delta^2}', 'Kreisfrequenz mit Dämpfung', '1/s'], ['\\omega_0 = \\sqrt{D/m}', 'Kreisfrequenz ohne Dämpfung', '1/s']] },
        'Die Einhüllende ist $\\pm y_{max} e^{-\\delta t}$. Zwei Maxima im Abstand $T$ stehen immer im gleichen Verhältnis $e^{-\\delta T}$. Die Amplitude halbiert sich in der Zeit $t_{1/2} = \\frac{\\ln 2}{\\delta}$.',
        'Bei Gleitreibung ist die Kraft nicht proportional zu $v$. Dann nimmt die Amplitude je Periode um den gleichen Betrag ab, die Einhüllende ist eine Gerade.',
      ] },
    ] },
    { titel: 'Erzwungene Schwingungen und Resonanz', teile: [
      'Lenkst du einen Schwinger einmal aus und überlässt ihn sich selbst, führt er eine **freie Schwingung** oder Eigenschwingung mit seiner **Eigenfrequenz** $f_0$ aus. Wirkt dagegen von außen dauernd eine periodische Kraft, entsteht eine **erzwungene Schwingung**. Nach einer Einschwingzeit schwingt der Körper mit der **Erregerfrequenz** $f$, nicht mit seiner eigenen.',
      'Wie groß die Amplitude wird, hängt von $f$ ab. Liegt $f$ nahe bei $f_0$, führt der Erreger dem Schwinger in jeder Periode im richtigen Takt Energie zu. Die Amplitude wird groß. Das heißt **Resonanz**.',
      { art: 'modul', laden: () => import('../module/resonanz-kurve.js'), titel: 'Resonanzkurve', text: 'Fahre die Erregerfrequenz langsam durch. Wiederhole das bei kleiner und großer Dämpfung.' },
      { art: 'liste', punkte: ['$f$ viel kleiner als $f_0$: Der Körper folgt dem Erreger fast genau, gleiche Amplitude, gleichphasig.', '$f$ etwa $f_0$: größte Amplitude. Der Erreger läuft dem Körper um eine Viertelperiode voraus.', '$f$ viel größer als $f_0$: Der Körper kommt nicht mehr mit, die Amplitude ist sehr klein, nahezu gegenphasig.'] },
      'Das Diagramm der Amplitude über der Erregerfrequenz heißt **Resonanzkurve**. Je schwächer die Dämpfung, desto höher und schmaler ist sie. Die Amplitude wächst so lange, bis in jeder Periode so viel Energie durch Dämpfung verloren geht, wie der Erreger zuführt.',
      { art: 'irrtum', falsch: 'Im Resonanzfall entsteht Energie, deshalb wird die Amplitude so groß.', richtig: 'Die gesamte Energie kommt vom Erreger. Sie sammelt sich über viele Perioden im Schwinger an.' },
    ] },
    { titel: 'Resonanz nutzen und vermeiden', teile: [
      'Genutzt wird Resonanz bei Musikinstrumenten, deren Körper oder Luftsäulen mitschwingen, beim Abstimmen eines Radios und in der Quarzuhr.',
      'Gefährlich wird sie, wenn Maschinen, Wind oder Menschen ein Bauwerk in seiner Eigenfrequenz anregen. Die Londoner Millennium Bridge schwankte im Jahr 2000 stark seitlich. Die Fußgänger glichen die Bewegung beim Gehen unbewusst aus und führten der Brücke dabei Energie zu, viele gerieten auch in denselben Takt. Sie bekam nachträglich Dämpfer. Der Einsturz der Tacoma-Brücke 1940 wird oft als Resonanz erzählt. Genauer war es eine vom Wind selbst angefachte Schwingung: Die Bewegung der Fahrbahn bestimmte, wann der Wind sie antrieb.',
      { art: 'bild', src: 'bilder/resonanz.webp', breit: 560, alt: 'Riesige gelbe Kugel aus Stahlplatten hängt an dicken Seilen im Inneren eines Hochhauses.',
        unterschrift: 'Der Schwingungstilger im Wolkenkratzer Taipei 101: Die aufgehängte Kugel schwingt bei Sturm und Erdbeben gegen den Turm, und Dämpfer nehmen die Energie auf.',
        quelle: { titel: '2012-07-01 Taipei 101 Damper Ball', urheber: 'Ray Terrill', lizenz: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:2012-07-01_Taipei_101_Damper_Ball.jpg', aenderung: 'verkleinert' } },
      { art: 'liste', punkte: ['**Verstimmen:** Eigenfrequenz durch mehr oder weniger Masse oder Steifigkeit weg von der Erregerfrequenz legen.', '**Dämpfen:** Energie durch Reibung oder Flüssigkeitsdämpfer abführen.', '**Tilgen:** Ein zusätzlicher Schwinger, etwa ein großes Pendel in einem Hochhaus, nimmt die Schwingung auf.', '**Meiden:** Kritische Drehzahlen beim Hochfahren rasch durchlaufen.'] },
    ] },
    { titel: 'Gekoppelte Schwingungen', teile: [
      'Verbindet man zwei Pendel durch eine weiche Feder oder einen Faden mit angehängtem Gewicht, sind sie **gekoppelt**: Jedes übt eine periodische Kraft auf das andere aus. Stößt du eines an, wandert die Energie nach und nach ins andere und wieder zurück.',
      'Bei zwei gleichen Pendeln geschieht die Übergabe vollständig. Je stärker die Kopplung, desto schneller geht sie. Schwingen beide genau gleichphasig oder genau gegenphasig, bleibt die Energie dagegen verteilt.',
      { art: 'modul', laden: () => import('../module/resonanz-kopplung.js'), titel: 'Zwei gekoppelte Pendel', text: 'Lenke erst nur ein Pendel aus und verändere die Kopplung. Probiere dann den gleichsinnigen und den gegensinnigen Start.' },
      'Manche gekoppelte Systeme verhalten sich **chaotisch**, zum Beispiel ein Doppelpendel bei großen Ausschlägen. Sie folgen festen Gesetzen, doch winzige Unterschiede am Start führen bald zu völlig verschiedenen Bewegungen.',
    ] },
  ],
  versuche: [
    { titel: 'Erzwungene Schwingung von Hand', frage: 'Bei welchem Takt schwingt ein Gewicht am Gummi am stärksten?',
      material: ['Gummiband oder weiche Feder', 'kleiner Becher mit einigen Münzen', 'Stoppuhr'],
      sicherheit: 'Halte Abstand zum Gesicht, das Gewicht kann herausschnellen.',
      schritte: ['Halte das obere Ende, lenke den Becher aus und bestimme die Periodendauer der freien Schwingung.', 'Bewege nun die Hand wenige Zentimeter gleichmäßig auf und ab: erst sehr langsam, dann im Eigentakt, dann sehr schnell.', 'Beobachte jeweils Ausschlag und Takt des Bechers.'],
      beobachtung: 'Langsam bewegt folgt der Becher der Hand. Im Eigentakt wird der Ausschlag groß, obwohl die Hand sich kaum bewegt. Sehr schnell bewegt bleibt der Becher fast stehen. Den Takt genau zu halten ist schwer, der Ausschlag schwankt deshalb.',
      auswertung: ['Resonanz tritt auf, wenn die Erregerfrequenz nahe der Eigenfrequenz liegt.'] },
    { titel: 'Gekoppelte Pendel', frage: 'Wie wandert die Energie zwischen zwei Pendeln?',
      material: ['zwei Stühle', 'eine Schnur, etwa waagerecht zwischen die Lehnen gespannt', 'zwei gleich lange Fäden mit gleich schweren Körpern'],
      schritte: ['Knote die beiden Pendel nebeneinander an die waagerechte Schnur.', 'Lenke ein Pendel quer zur Schnur aus und lass es los.', 'Miss die Zeit, bis das erste Pendel wieder fast ruht.', 'Spanne die Schnur straffer oder lockerer und wiederhole.'],
      beobachtung: 'Das zweite Pendel beginnt zu schwingen, das erste wird langsamer und ruht fast, dann läuft es umgekehrt. Bei lockerer Schnur geht die Übergabe schneller. Die Ausschläge werden insgesamt kleiner.',
      auswertung: ['Die Schnur koppelt die Pendel. Eine lockere Schnur gibt stärker nach und koppelt hier stärker. Die Abnahme im Ganzen kommt von der Dämpfung.'] },
  ],
  merken: [
    { titel: 'Dämpfung', text: 'Reibung und Widerstand entziehen Energie, die Amplitude nimmt ab. Bei schwacher geschwindigkeitsproportionaler Dämpfung gilt eine abklingende e-Funktion als Einhüllende.' },
    { titel: 'Freie Schwingung', text: 'Nach einmaligem Anstoß schwingt ein System mit seiner Eigenfrequenz.' },
    { titel: 'Erzwungene Schwingung', text: 'Ein periodischer Erreger zwingt dem System seine Frequenz auf.' },
    { titel: 'Resonanz', text: 'Liegt die Erregerfrequenz nahe der Eigenfrequenz, wird die Amplitude groß, umso mehr, je schwächer die Dämpfung ist.' },
    { titel: 'Schutz', text: 'Verstimmen, dämpfen, tilgen oder kritische Frequenzen rasch durchlaufen.' },
    { titel: 'Kopplung', text: 'Gekoppelte Schwinger tauschen Energie aus. Bei gleichen Pendeln kann sie ganz übergehen.' },
  ],
  uebungen: [
    { id: 'resonanz', titel: 'Resonanz und Kopplung', text: 'Erzwungene Schwingungen und Resonanzkurven deuten',
      leicht: [
        { frage: 'Mit welcher Frequenz schwingt ein Körper bei einer erzwungenen Schwingung nach dem Einschwingen?', richtig: 'mit der Erregerfrequenz', falsch: ['mit seiner Eigenfrequenz', 'mit der Summe beider'], warum: { 'mit seiner Eigenfrequenz': 'Das gilt für die freie Schwingung. Hier gibt der Erreger den Takt vor.' } },
        { frage: 'Wann tritt Resonanz auf?', richtig: 'wenn die Erregerfrequenz nahe der Eigenfrequenz liegt', falsch: ['wenn die Erregerfrequenz möglichst weit über der Eigenfrequenz liegt', 'wenn die Dämpfung möglichst stark ist'] },
        { bild: RK, frage: 'Welche Kurve gehört zur stärkeren Dämpfung?', richtig: 'Kurve B', falsch: ['Kurve A', 'keine, beide sind gleich gedämpft'] },
        { bild: RK, frage: 'Wie groß ist die Eigenfrequenz des Systems ungefähr?', richtig: '2 Hz', falsch: ['0 Hz', '1 Hz', '4 Hz'] },
        { art: 'sortieren', frage: 'Ist Resonanz hier erwünscht oder unerwünscht?', gruppen: { erwünscht: ['Resonanzkörper einer Gitarre', 'Sender am Radio einstellen', 'Schaukel anschubsen'], unerwünscht: ['Brücke schwankt im Schritttakt', 'Autoblech dröhnt bei einer Drehzahl', 'Waschmaschine wandert beim Schleudern'] } },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Je schwächer die Dämpfung, desto {höher} und {schmaler} ist die Resonanzkurve.', dazu: ['niedriger', 'breiter'] },
      ],
      mittel: [
        { bild: RK, frage: 'Wie groß ist die Amplitude bei sehr kleiner Erregerfrequenz, und warum?', richtig: '1 cm, weil der Körper dem Erreger einfach folgt', falsch: ['0 cm, weil sich nichts bewegt', '5 cm, weil viel Zeit für die Energiezufuhr bleibt'] },
        { frage: 'Eine Waschmaschine rüttelt beim Hochdrehen kurz heftig und läuft dann ruhig. Warum?', richtig: 'Die Drehfrequenz durchläuft die Eigenfrequenz der aufgehängten Trommel und liegt danach weit darüber.', falsch: ['Die Wäsche verliert beim Schleudern Wasser, wird leichter und kann deshalb gar nicht mehr schwingen.', 'Bei hoher Drehzahl verteilt sich die Wäsche so gleichmäßig, dass es überhaupt keine Unwucht mehr gibt.'] },
        () => { const L = z.aus([0.6, 0.7, 0.8]), v = z.aus([1.2, 1.4, 1.5, 1.6]); return { art: 'zahl', frage: `Kaffee in einer Tasse schwappt mit einer Eigenfrequenz, die etwa deinem Schritt entspricht. Du gehst mit ${de(v)} m/s bei einer Schrittlänge von ${de(L)} m. Mit welcher Frequenz regst du die Tasse an (ein Stoß je Schritt)?`, sym: 'f', wert: v / L, einheit: 'Hz', st: 2, fallen: [{ wert: L / v, hinweis: 'Das ist die Zeit für einen Schritt.' }], weg: [`Zeit je Schritt: $T = \\frac{${tz(L)}}{${tz(v)}}\\,\\text{s}$`, `$f = \\frac{v}{L} = ${tz(v / L, 2)}\\,\\text{Hz}$`] }; },
        { frage: 'Zwei gleiche Pendel sind gekoppelt, nur eines wird angestoßen. Was passiert?', richtig: 'Die Energie wandert abwechselnd ganz hinüber und zurück.', falsch: ['Beide schwingen sofort gleich stark.', 'Nur das angestoßene schwingt weiter.'] },
        { frage: 'Du verstärkst die Kopplung zweier Pendel. Was ändert sich?', richtig: 'Die Energie wird schneller übergeben.', falsch: ['Es wird mehr Energie erzeugt.', 'Die Übergabe wird langsamer.'] },
      ],
      schwer: [
        () => { const l = z.aus([20, 30, 45, 60]), f = z.aus([1.6, 1.8, 2, 2.2]); return { art: 'zahl', frage: `Eine Fußgängerbrücke schwingt senkrecht wie ein Federschwinger mit $D = ${l}\\,\\text{MN/m}$. Ihre Eigenfrequenz ist ${de(f)} Hz. Wie groß ist die schwingende Masse in Tonnen?`, sym: 'm', wert: (l * 1e6) / (2 * Math.PI * f) ** 2 / 1000, einheit: 't', st: 0, fallen: [{ wert: (l * 1e6) / f ** 2 / 1000, hinweis: 'Es fehlt $4\\pi^2$: $f_0 = \\frac{1}{2\\pi}\\sqrt{D/m}$.' }], weg: [`$D = ${l}\\,\\text{MN/m} = ${l} \\cdot 10^6\\,\\text{N/m}$`, `$m = \\frac{D}{4\\pi^2 f^2} = ${tz((l * 1e6) / (2 * Math.PI * f) ** 2 / 1000, 0)}\\,\\text{t}$`] }; },
        { art: 'offen', frage: 'Ein Maschinenfundament schwingt bei der Betriebsdrehzahl stark mit. Nenne zwei Maßnahmen und begründe sie.', muster: 'Verstimmen: zusätzliche Masse oder steifere oder weichere Lager verschieben die Eigenfrequenz weg von der Drehfrequenz. Dämpfen: Dämpfungselemente führen Energie ab und senken das Maximum der Resonanzkurve.', punkte: ['Eigenfrequenz verschieben', 'Dämpfung erhöhen', 'Begründung mit der Resonanzkurve'] },
        { art: 'offen', frage: 'Erkläre, warum die Amplitude im Resonanzfall nicht beliebig wächst.', muster: 'Mit der Amplitude wächst die Geschwindigkeit und damit der Energieverlust je Periode durch Dämpfung. Die Amplitude wächst, bis der Verlust so groß ist wie die vom Erreger zugeführte Energie. Ohne Dämpfung gäbe es im Modell keine Grenze, in Wirklichkeit bricht vorher etwas oder die Feder verhält sich nicht mehr linear.', punkte: ['Verluste wachsen mit der Amplitude', 'Gleichgewicht von Zufuhr und Verlust'] },
        { frage: 'Ein Schwinger wird weit oberhalb seiner Eigenfrequenz angeregt. Du verdoppelst die Masse. Was passiert mit der Eigenfrequenz und mit der Amplitude der erzwungenen Schwingung?', richtig: 'Die Eigenfrequenz sinkt, die Amplitude wird noch kleiner.', falsch: ['Die Eigenfrequenz steigt, die Amplitude wird größer.', 'Beides bleibt gleich.'], tipp: '$f_0$ hängt von $D/m$ ab.' },
      ] },
    { id: 'daempfung', titel: 'Dämpfung', text: 'Abklingende Schwingungen auswerten',
      leicht: [
        { frage: 'Wie heißt die Kurve, auf der die Maxima einer gedämpften Schwingung liegen?', richtig: 'Einhüllende', falsch: ['Resonanzkurve', 'Bahnkurve'] },
        { art: 'sortieren', frage: 'Was dämpft eine Schwingung, was nicht?', gruppen: { dämpft: ['Luftwiderstand', 'Reibung im Lager', 'Wirbelströme im Metall'], 'dämpft nicht': ['die Rückstellkraft der Feder', 'die Trägheit des Körpers'] } },
        { frage: 'Was bewirkt Dämpfung?', richtig: 'Die Amplitude nimmt mit der Zeit ab.', falsch: ['Die Frequenz wird immer größer.', 'Die Ruhelage wandert.'] },
        { frage: 'Wohin geht die mechanische Energie eines gedämpften Pendels?', richtig: 'Sie wird zu thermischer Energie.', falsch: ['Sie verschwindet.', 'Sie bleibt als Spannenergie gespeichert.'] },
        { frage: 'Wo ist starke Dämpfung erwünscht?', richtig: ['im Stoßdämpfer', 'am Zeigerinstrument'], falsch: ['in der Pendeluhr', 'bei der Stimmgabel'] },
        { frage: 'Die Amplitude halbiert sich. Welcher Anteil der Schwingungsenergie ist noch da?', richtig: 'ein Viertel', falsch: ['die Hälfte', 'ein Achtel', 'alles'] },
      ],
      mittel: [
        () => { const A = z.aus([8, 10, 12]), q = z.aus([0.8, 0.7, 0.5]), n = z.aus([2, 3, 4]); return { art: 'zahl', frage: `Die Amplitude beträgt anfangs ${A} cm und sinkt in jeder Periode auf das ${de(q)}-Fache. Wie groß ist sie nach ${n} Perioden?`, sym: 'y_n', wert: A * q ** n, einheit: 'cm', st: 2, fallen: [{ wert: A - n * A * (1 - q), hinweis: 'Jede Periode verliert denselben Anteil, nicht denselben Betrag.' }, { wert: A * q * n, hinweis: 'Der Faktor wird potenziert.' }], weg: [`$y_n = ${A}\\,\\text{cm} \\cdot ${tz(q)}^{${n}} = ${tz(A * q ** n, 2)}\\,\\text{cm}$`] }; },
        { frage: 'Die Maxima einer Schwingung sind 8 cm, 6 cm, 4,5 cm. Welche Art des Abklingens liegt vor?', richtig: 'exponentiell, das Verhältnis ist immer 0,75', falsch: ['linear, es fehlt immer gleich viel', 'gar keine Dämpfung'] },
        { frage: 'Die Maxima sind 8 cm, 6 cm, 4 cm, 2 cm. Welche Reibung passt dazu?', richtig: 'eine konstante Gleitreibung', falsch: ['eine zur Geschwindigkeit proportionale Reibung', 'keine Reibung'] },
      ],
      schwer: [
        () => { const d = z.aus([0.1, 0.2, 0.5, 0.05]); return { art: 'zahl', frage: `Nur eA: Die Abklingkonstante ist $\\delta = ${tz(d)}\\,\\text{s}^{-1}$. Nach welcher Zeit ist die Amplitude halb so groß?`, sym: 't_{1/2}', wert: Math.LN2 / d, einheit: 's', st: 2, fallen: [{ wert: 0.5 / d, hinweis: 'Aus $e^{-\\delta t} = \\frac12$ folgt $t = \\ln 2 / \\delta$.' }], weg: ['$e^{-\\delta t} = \\frac12$', `$t = \\frac{\\ln 2}{\\delta} = ${tz(Math.LN2 / d, 2)}\\,\\text{s}$`] }; },
        () => { const A = z.aus([6, 8, 10]), A2 = z.aus([2, 3, 4]), t = z.aus([5, 10, 20]), d = Math.log(A / A2) / t; return { art: 'zahl', frage: `Nur eA: Die Amplitude einer gedämpften Schwingung sinkt in ${t} s von ${A} cm auf ${A2} cm. Wie groß ist die Abklingkonstante?`, sym: '\\delta', wert: d, einheit: '1/s', st: 4, fallen: [{ wert: (A - A2) / t, hinweis: 'Das Abklingen ist exponentiell. Benutze den Logarithmus.' }], weg: [`$${A2} = ${A} \\cdot e^{-\\delta \\cdot ${t}\\,\\text{s}}$`, `$\\delta = \\frac{\\ln(${A}/${A2})}{${t}\\,\\text{s}} = ${tz(d, 4)}\\,\\text{s}^{-1}$`] }; },
        { art: 'offen', frage: 'Ein Auto mit defekten Stoßdämpfern fährt über Bodenwellen mit gleichem Abstand. Warum kann das bei einem bestimmten Tempo gefährlich werden?', muster: 'Die Wellen regen die gefederte Karosserie periodisch an, die Erregerfrequenz ist v/Wellenabstand. Stimmt sie mit der Eigenfrequenz überein, gibt es Resonanz. Ohne Dämpfung wird die Amplitude sehr groß, die Räder verlieren zeitweise den Kontakt und das Auto lässt sich schlecht lenken und bremsen.', punkte: ['periodische Anregung, Frequenz aus Tempo', 'Resonanz bei Eigenfrequenz', 'fehlende Dämpfung, Verlust der Bodenhaftung'] },
      ] },
  ],
};
