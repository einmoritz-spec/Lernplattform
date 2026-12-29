import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
import { zeichen, leitung, knoten, schaltplan, schrift } from '../module/schaltzeichen.js';

const plan = schaltplan(360, 230,
  leitung([158, 40], [50, 40], [50, 130], [310, 130], [310, 40], [202, 40]) + leitung([120, 130], [120, 190], [240, 190], [240, 130]) + knoten(120, 130) + knoten(240, 130)
  + zeichen('quelle', 180, 40) + zeichen('amperemeter', 310, 85, 90) + zeichen('widerstand', 180, 130) + zeichen('voltmeter', 180, 190)
  + schrift(180, 18, 'Netzgerät, einstellbar') + schrift(180, 108, 'Bauteil'));
// Kennlinien zweier Widerstände für Ableseaufgaben
const achsen = (() => {
  const X = (u) => 50 + u * 47, Y = (i) => 190 - i * 1.55;
  let s = '';
  for (let u = 0; u <= 6; u++) s += `<line x1="${X(u)}" y1="${Y(0)}" x2="${X(u)}" y2="${Y(100)}" stroke="var(--linie-stark)" stroke-width="1"/>${schrift(X(u), 208, u, { gr: 13 })}`;
  for (let i = 0; i <= 100; i += 20) s += `<line x1="${X(0)}" y1="${Y(i)}" x2="${X(6)}" y2="${Y(i)}" stroke="var(--linie-stark)" stroke-width="1"/>${schrift(42, Y(i) + 5, i, { gr: 13, aus: 'end' })}`;
  s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(5)}" y2="${Y(100)}" stroke="var(--z-blau)" stroke-width="3"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(6)}" y2="${Y(40)}" stroke="var(--z-rot)" stroke-width="3"/>`;
  return schaltplan(360, 236, s + schrift(X(4) - 8, Y(80) - 6, 'P', { fett: true, gr: 16, farbe: 'var(--z-blau)' }) + schrift(X(5), Y(33) - 10, 'Q', { fett: true, gr: 16, farbe: 'var(--z-rot)' }) + schrift(8, 18, 'I in mA', { aus: 'start', gr: 13 }) + schrift(332, 229, 'U in V', { aus: 'end', gr: 13 }));
})();
const kennbild = { svg: achsen, alt: 'Zwei Ursprungsgeraden: P geht durch 5 V und 100 mA, Q durch 6 V und 40 mA.', breit: 420 };

export default {
  einstieg: 'Am selben Netzgerät fließt durch ein Kabel sehr viel Strom, durch eine Bleistiftlinie fast keiner. Wie stark ein Bauteil den Strom hemmt, kann man als Zahl angeben.',
  abschnitte: [
    { titel: 'Widerstand im Teilchenmodell', teile: [
      'Ein Metall besteht aus einem Gitter von **Atomrümpfen**. Das sind die Atome ohne ihre äußersten Elektronen. Diese Elektronen sind frei beweglich. Liegt eine Spannung an, wandern sie zum Pluspol.',
      'Dabei stoßen sie ständig mit den Atomrümpfen zusammen und werden gebremst. Diese Hemmung heißt **elektrischer Widerstand**. Bei den Stößen geben die Elektronen Energie ab, der Draht wird warm.',
      'Wird ein Metall heißer, schwingen die Atomrümpfe stärker. Die Elektronen stoßen öfter an, der Widerstand wächst.',
      { art: 'modul', laden: () => import('../module/widerstand-teilchen.js'), titel: 'Elektronen im Draht', text: 'Stelle die Spannung ein und erhöhe dann die Temperatur. Die Bewegung ist stark vereinfacht und viel langsamer gezeichnet, als sich die Elektronen ungeordnet bewegen.' },
    ] },
    { titel: 'Widerstand berechnen', teile: [
      'Je größer der Widerstand, desto mehr Spannung braucht man für dieselbe Stromstärke. Deshalb legt man fest:',
      { art: 'formel', tex: 'R = \\dfrac{U}{I}', groessen: [['R', 'Widerstand', 'Ω (Ohm)'], ['U', 'Spannung am Bauteil', 'V'], ['I', 'Stromstärke durch das Bauteil', 'A']], text: '$1\\,\\Omega = 1\\,\\tfrac{\\text{V}}{\\text{A}}$. Umgestellt: $U = R \\cdot I$ und $I = \\dfrac{U}{R}$.' },
      { art: 'beispiel', aufgabe: 'An einem Bauteil liegen 6 V, es fließen 150 mA. Wie groß ist sein Widerstand?', schritte: ['Umrechnen: $150\\,\\text{mA} = 0{,}15\\,\\text{A}$', '$R = \\dfrac{U}{I} = \\dfrac{6\\,\\text{V}}{0{,}15\\,\\text{A}} = 40\\,\\Omega$'] },
      'Das Wort Widerstand steht auch für das Bauteil, das einen bestimmten Widerstandswert hat.',
    ] },
    { titel: 'Kennlinie und ohmsches Gesetz', teile: [
      'Misst du für viele Spannungen die Stromstärke und zeichnest $I$ über $U$, erhältst du die **Kennlinie** des Bauteils.',
      { art: 'merke', titel: 'Ohmsches Gesetz', text: 'Bei konstanter Temperatur ist in einem metallischen Leiter die Stromstärke proportional zur Spannung: $I \\sim U$. Der Widerstand $R = \\dfrac{U}{I}$ ist dann bei jeder Spannung gleich.' },
      'Die Kennlinie ist dann eine Gerade durch den Ursprung. Je steiler sie im $I$-$U$-Diagramm verläuft, desto kleiner ist der Widerstand. Bei einer Glühlampe krümmt sich die Kennlinie, weil der Glühdraht mit wachsender Spannung sehr heiß wird.',
      { art: 'modul', laden: () => import('../module/widerstand-kennlinie.js'), titel: 'Kennlinien aufnehmen', text: 'Stelle nacheinander mehrere Spannungen ein, für alle drei Bauteile. Vergleiche, wo die Punkte liegen, und blende dann die Kennlinie ein.' },
      { art: 'irrtum', falsch: '$R = \\frac{U}{I}$ ist das ohmsche Gesetz und gilt nur für Drähte.', richtig: '$R = \\frac{U}{I}$ ist die Festlegung des Widerstands und gilt für jedes Bauteil. Das ohmsche Gesetz sagt zusätzlich, dass dieser Wert konstant ist, und das trifft nicht auf jedes Bauteil zu.' },
      'Kein Messwert liegt ganz genau auf der Kurve. **Zufällige Messabweichungen** streuen mal nach oben, mal nach unten, etwa beim Ablesen eines Zeigers oder durch wackelnde Kontakte. Mehrfaches Messen und eine ausgleichende Gerade verringern ihren Einfluss. **Systematische Messabweichungen** verfälschen alle Werte in dieselbe Richtung, etwa wenn ein Messgerät ohne Strom nicht auf null steht oder das Voltmeter selbst etwas Strom durchlässt, den das Amperemeter mitmisst. Mitteln hilft dagegen nicht.',
    ] },
    { titel: 'Das Widerstandsgesetz', teile: [
      'Bei einem geraden Draht hängt der Widerstand von drei Dingen ab: Er ist proportional zur **Länge** $l$, umgekehrt proportional zur **Querschnittsfläche** $A$ und hängt vom **Material** ab. Für das Material steht der **spezifische Widerstand** $\\rho$ (sprich: rho). Die Temperatur muss dabei gleich bleiben.',
      { art: 'formel', tex: 'R = \\rho \\cdot \\dfrac{l}{A}', groessen: [['R', 'Widerstand', 'Ω'], ['ρ', 'spezifischer Widerstand', 'Ω·mm²/m'], ['l', 'Länge', 'm'], ['A', 'Querschnittsfläche', 'mm²']] },
      { art: 'tabelle', titel: 'Spezifischer Widerstand bei 20 °C', kopf: ['Material', 'ρ in Ω·mm²/m'], zeilen: [['Silber', '0,016'], ['Kupfer', '0,017'], ['Aluminium', '0,028'], ['Wolfram', '0,055'], ['Eisen', '0,10'], ['Konstantan', '0,50']] },
      'Kupfer leitet sehr gut und steckt deshalb in den meisten Kabeln. **Konstantan** ist eine Legierung, deren Widerstand sich mit der Temperatur kaum ändert.',
      { art: 'modul', laden: () => import('../module/widerstand-draht.js'), titel: 'Drähte vergleichen', text: 'Verdopple die Länge und dann den Querschnitt. Beobachte den Widerstand und die Steigung der Geraden.' },
    ] },
  ],
  versuche: [
    { titel: 'Kennlinie eines Bauelements', frage: 'Wie hängt die Stromstärke von der Spannung ab, bei einem Widerstand und bei einer Glühlampe?',
      material: ['Schulnetzgerät für Gleichspannung bis 6 V', 'Widerstand 100 Ω (belastbar mit mindestens 0,5 W)', 'Glühlämpchen für 6 V', 'zwei Vielfachmessgeräte', 'Kabel'],
      sicherheit: 'Höchstens 6 V einstellen. Widerstände können warm werden.',
      bild: { svg: plan, alt: 'Schaltplan: Netzgerät, Bauteil, Amperemeter in Reihe, Voltmeter parallel zum Bauteil.', breit: 420 },
      schritte: ['Baue die Schaltung mit dem Widerstand auf.', 'Stelle nacheinander 0 V, 1 V, 2 V bis 6 V ein und notiere jeweils die Stromstärke.', 'Ersetze den Widerstand durch das Lämpchen und wiederhole. Warte bei jedem Wert kurz.', 'Trage beide Messreihen in ein $I$-$U$-Diagramm ein und zeichne ausgleichende Linien.', 'Berechne zu jedem Wertepaar $R = \\frac{U}{I}$.'],
      beobachtung: 'Die Punkte des Widerstands liegen nahe an einer Ursprungsgeraden, mit kleiner Streuung. Beim Lämpchen wird die Kurve mit wachsender Spannung flacher. Der berechnete Widerstand des Lämpchens steigt.',
      auswertung: ['Für den Widerstand gilt $I \\sim U$, er ist etwa 100 Ω groß. Der Glühdraht wird heiß, sein Widerstand wächst, deshalb gilt für die Lampe das ohmsche Gesetz nicht.'] },
    { titel: 'Widerstand einer Bleistiftlinie', frage: 'Wie hängt der Widerstand von der Länge ab?',
      material: ['weicher Bleistift (6B oder ähnlich)', 'Papier und Lineal', 'Vielfachmessgerät mit Widerstandsbereich'],
      schritte: ['Zeichne einen 1 cm breiten und 12 cm langen Streifen und male ihn mehrmals kräftig aus.', 'Stelle das Messgerät auf den Widerstandsbereich.', 'Setze die Messspitzen im Abstand von 2 cm, 4 cm, 6 cm, 8 cm und 10 cm auf.', 'Notiere die Werte und zeichne $R$ über $l$.'],
      beobachtung: 'Der Widerstand liegt meist im Bereich von Kiloohm und wächst mit dem Abstand. Die Werte streuen deutlich, weil die Schicht ungleichmäßig ist und der Kontaktdruck wechselt.',
      auswertung: ['Die längere Strecke hemmt stärker. Wenn die Gerade nicht durch den Ursprung geht, liegt das am Übergangswiderstand der Messspitzen, einer systematischen Abweichung.'] },
  ],
  merken: [
    { titel: 'Widerstand', text: 'Der Widerstand gibt an, wie stark ein Bauteil den Strom hemmt: $R = \\dfrac{U}{I}$ in Ohm.' },
    { titel: 'Teilchenmodell', text: 'Elektronen stoßen mit den schwingenden Atomrümpfen zusammen. In heißen Metallen geschieht das öfter.' },
    { titel: 'Ohmsches Gesetz', text: 'Bei konstanter Temperatur gilt für metallische Leiter $I \\sim U$.' },
    { titel: 'Kennlinie', text: 'Eine Ursprungsgerade bedeutet konstanten Widerstand. Die Glühlampe hat eine gekrümmte Kennlinie.' },
    { titel: 'Widerstandsgesetz', text: '$R = \\rho \\cdot \\dfrac{l}{A}$. Doppelte Länge gibt doppelten, doppelter Querschnitt halben Widerstand.' },
    { titel: 'Messabweichungen', text: 'Zufällige streuen um den Wert, systematische verschieben alle Werte in eine Richtung.' },
  ],
  uebungen: [
    { id: 'rechnen', titel: 'R, U und I', text: 'Mit R = U : I rechnen',
      leicht: [
        () => { const R = z.aus([10, 20, 25, 40, 50, 100]), I = z.aus([0.1, 0.2, 0.3, 0.4, 0.5]), U = +(R * I).toFixed(2); return { art: 'zahl', frage: `An einem Bauteil liegen ${de(U)} V, es fließen ${de(I)} A. Wie groß ist der Widerstand?`, gegeben: [['U', `${de(U)} V`], ['I', `${de(I)} A`]], sym: 'R', wert: R, einheit: 'Ω', weg: [`$R = \\dfrac{U}{I} = \\dfrac{${tz(U)}\\,\\text{V}}{${tz(I)}\\,\\text{A}} = ${R}\\,\\Omega$`], fallen: [{ wert: U * I, hinweis: 'Teile die Spannung durch die Stromstärke.' }, { wert: I / U, hinweis: 'Vertauscht: Die Spannung steht oben.' }] }; },
        { frage: 'In welcher Einheit wird der Widerstand angegeben?', richtig: 'Ohm', falsch: ['Volt je Sekunde', 'Ampere'] },
        { frage: 'Welche Formel legt den Widerstand fest?', richtig: '$R = \\dfrac{U}{I}$', falsch: ['$R = U \\cdot I$', '$R = \\dfrac{I}{U}$'] },
        { frage: 'Bei gleicher Spannung fließt durch Bauteil A mehr Strom als durch B. Was gilt?', richtig: 'A hat den kleineren Widerstand.', falsch: ['A hat den größeren Widerstand.', 'Beide haben denselben Widerstand.'] },
      ],
      mittel: [
        () => { const R = z.aus([20, 40, 50, 60, 120, 150, 200, 300]), U = z.aus([6, 9, 12, 24]), I = (U / R) * 1000; return { art: 'zahl', frage: `Ein Widerstand von ${R} Ω liegt an ${U} V. Wie groß ist die Stromstärke in Milliampere?`, gegeben: [['R', `${R} Ω`], ['U', `${U} V`]], sym: 'I', wert: I, einheit: 'mA', weg: [`$I = \\dfrac{U}{R} = \\dfrac{${U}\\,\\text{V}}{${R}\\,\\Omega} = ${tz(U / R, 4)}\\,\\text{A}$`, `$= ${tz(I, 1)}\\,\\text{mA}$`], st: 1, fallen: [{ wert: U / R, hinweis: 'Das ist der Wert in Ampere. Gefragt sind Milliampere.' }, { wert: U * R, hinweis: 'Stelle um: I = U : R.' }] }; },
        () => { const R = z.aus([100, 220, 330, 470, 1000]), I = z.aus([10, 20, 30, 50]), U = (R * I) / 1000; return { art: 'zahl', frage: `Durch einen Widerstand von ${R} Ω sollen ${I} mA fließen. Welche Spannung ist nötig?`, gegeben: [['R', `${R} Ω`], ['I', `${I} mA`]], sym: 'U', wert: U, einheit: 'V', st: 2, weg: [`$I = ${I}\\,\\text{mA} = ${tz(I / 1000)}\\,\\text{A}$`, `$U = R \\cdot I = ${R}\\,\\Omega \\cdot ${tz(I / 1000)}\\,\\text{A} = ${tz(U, 2)}\\,\\text{V}$`], fallen: [{ wert: R * I, hinweis: 'Rechne die Milliampere zuerst in Ampere um.' }] }; },
      ],
      schwer: [
        () => { const R = z.aus([20, 30, 50, 60]), U1 = z.aus([3, 6]), k = z.aus([2, 3]), I1 = (U1 / R) * 1000, I2 = I1 * k; return { art: 'zahl', frage: `Bei ${U1} V fließen durch einen Draht ${de(I1)} mA. Die Temperatur bleibt gleich. Welche Spannung brauchst du für ${de(I2)} mA?`, gegeben: [['U₁', `${U1} V`], ['I₁', `${de(I1)} mA`], ['I₂', `${de(I2)} mA`]], sym: 'U₂', wert: U1 * k, einheit: 'V', weg: [`$I_2 : I_1 = ${tz(I2)} : ${tz(I1)} = ${k}$`, `Wegen $I \\sim U$ ist auch die Spannung ${k}-mal so groß: $U_2 = ${U1 * k}\\,\\text{V}$`] }; },
        () => { const U = 230, R = z.aus([23, 46, 115]), pr = z.aus([5, 10]), f = 1 - pr / 100; return { art: 'zahl', frage: `Der Heizdraht eines Geräts hat im Betrieb ${R} Ω und liegt an ${U} V. Kalt hat er einen um ${pr} Prozent kleineren Widerstand. Wie groß ist die Stromstärke im ersten Augenblick?`, wert: U / (R * f), einheit: 'A', st: 1, tol: 0.02, weg: [`Kalter Widerstand: $${R}\\,\\Omega \\cdot ${tz(f)} = ${tz(R * f)}\\,\\Omega$`, `$I = \\dfrac{U}{R} = \\dfrac{230\\,\\text{V}}{${tz(R * f)}\\,\\Omega} \\approx ${tz(U / (R * f), 1)}\\,\\text{A}$`], fallen: [{ wert: U / R, hinweis: 'Das ist der Strom bei heißem Draht. Verwende den kalten Widerstand.' }] }; },
        { art: 'offen', frage: 'Warum brennen Glühlampen häufig gerade beim Einschalten durch?', muster: 'Der kalte Glühdraht hat einen viel kleineren Widerstand als der heiße. Beim Einschalten fließt deshalb kurz ein viel größerer Strom, der eine dünn gewordene Stelle überlastet.', punkte: ['kalter Draht hat kleineren Widerstand', 'großer Einschaltstrom'] },
      ] },
    { id: 'kennlinie', titel: 'Kennlinien und Messen', text: 'Diagramme lesen, Modell, Abweichungen',
      leicht: [
        { frage: 'Wie sieht die Kennlinie eines Bauteils mit konstantem Widerstand aus?', richtig: 'eine Gerade durch den Ursprung', falsch: ['eine waagerechte Gerade', 'eine Kurve, die flacher wird'] },
        { frage: 'Welche Gerade gehört zum größeren Widerstand?', bild: kennbild, richtig: 'Q', falsch: ['P', 'Beide sind gleich groß.'], warum: { P: 'Bei P fließt schon bei kleiner Spannung viel Strom. Das spricht für einen kleinen Widerstand.' } },
        () => { const u = z.ganz(1, 5); return { art: 'zahl', frage: `Lies ab: Wie groß ist die Stromstärke bei der Geraden P, wenn ${u} V anliegen?`, bild: kennbild, wert: 20 * u, einheit: 'mA', weg: [`P steigt je Volt um 20 mA. Bei ${u} V sind es ${20 * u} mA.`] }; },
        { frage: 'Was passiert mit dem Widerstand eines Metalldrahtes, wenn er heiß wird?', richtig: 'Er wird größer.', falsch: ['Er wird kleiner.', 'Er ändert sich bei keinem Metall.'] },
      ],
      mittel: [
        { art: 'zahl', frage: 'Bestimme aus dem Diagramm den Widerstand zur Geraden P.', bild: kennbild, wert: 50, einheit: 'Ω', weg: ['Ablesen: 5 V und 100 mA = 0,1 A', '$R = 5\\,\\text{V} : 0{,}1\\,\\text{A} = 50\\,\\Omega$'], fallen: [{ wert: 0.05, hinweis: 'Rechne die Milliampere in Ampere um.' }] },
        { art: 'zahl', frage: 'Bestimme aus dem Diagramm den Widerstand zur Geraden Q.', bild: kennbild, wert: 150, einheit: 'Ω', weg: ['Ablesen: 6 V und 40 mA = 0,04 A', '$R = 6\\,\\text{V} : 0{,}04\\,\\text{A} = 150\\,\\Omega$'], fallen: [{ wert: 0.15, hinweis: 'Rechne die Milliampere in Ampere um.' }] },
        { art: 'sortieren', frage: 'Zufällige oder systematische Messabweichung?', gruppen: { 'zufällig': ['schräger Blick auf den Zeiger, mal von links, mal von rechts', 'Kontakt wackelt'], 'systematisch': ['Messgerät steht ohne Strom auf 2 mA', 'Lineal beginnt erst bei 0,5 cm und das wird übersehen'] } },
        { art: 'reihenfolge', frage: 'Ordne die Erklärung, warum die Kennlinie der Glühlampe flacher wird.', folge: ['Die Spannung wird erhöht.', 'Der Glühdraht wird heißer.', 'Die Atomrümpfe schwingen stärker.', 'Die Elektronen stoßen öfter an, der Widerstand steigt.'] },
        { frage: 'Jemand misst an einer Lampe bei 1 V und bei 6 V den Widerstand $U : I$ und erhält verschiedene Werte. Was stimmt?', richtig: 'Beide Werte können richtig sein, die Lampe hat keinen konstanten Widerstand.', falsch: ['Einer der beiden Werte muss falsch gemessen sein, denn ein Bauteil hat nur einen Widerstand.', 'Die Formel $R = U : I$ gilt für Lampen nicht, deshalb sind beide Werte ohne Bedeutung.'] },
        { art: 'offen', frage: 'Beschreibe den elektrischen Widerstand mit dem Teilchenmodell.', muster: 'Im Metall wandern freie Elektronen zwischen den Atomrümpfen zum Pluspol. Sie stoßen mit den Rümpfen zusammen und werden dabei gehemmt. Dabei geben sie Energie ab, der Draht erwärmt sich.', punkte: ['freie Elektronen und Atomrümpfe', 'Stöße hemmen die Bewegung', 'Erwärmung oder stärkere Schwingung'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Beim Aufnehmen einer Kennlinie liegen die Messpunkte nicht genau auf einer Geraden. Wie zeichnest du die Kennlinie und warum?', muster: 'Ich zeichne eine ausgleichende Ursprungsgerade, so dass die Punkte möglichst gleichmäßig darüber und darunter liegen. Die Streuung kommt von zufälligen Messabweichungen, ich verbinde die Punkte nicht im Zickzack.', punkte: ['ausgleichende Gerade', 'Punkte verteilen sich beidseitig', 'zufällige Messabweichungen'] },
        { frage: 'Das Voltmeter liegt parallel zum Bauteil, das Amperemeter misst den Strom vor der Verzweigung. Wie weicht der berechnete Widerstand ab?', richtig: 'Er ist etwas zu klein, weil der Strom durch das Voltmeter mitgemessen wird.', falsch: ['Er ist etwas zu groß, weil das Voltmeter einen Teil der Spannung für sich verbraucht.', 'Er weicht nicht ab, weil das Voltmeter nur misst und den Stromkreis nicht verändert.'] },
        { frage: 'Im $U$-$I$-Diagramm ist $U$ nach oben und $I$ nach rechts aufgetragen. Was bedeutet eine steilere Gerade?', richtig: 'einen größeren Widerstand', falsch: ['einen kleineren Widerstand', 'eine höhere Temperatur bei gleichem Widerstand'], erkl: 'Die Achsen sind hier vertauscht gegenüber der Kennlinie.' },
        { art: 'offen', frage: 'Wie könntest du nachprüfen, ob für einen Konstantandraht das ohmsche Gesetz gilt?', muster: 'Ich messe für mehrere Spannungen die Stromstärke und trage I über U auf. Liegen die Punkte auf einer Ursprungsgeraden oder ist U durch I immer etwa gleich, gilt das Gesetz.', punkte: ['mehrere Wertepaare messen', 'Ursprungsgerade oder konstanter Quotient'] },
      ] },
    { id: 'draht', titel: 'Widerstandsgesetz', text: 'Länge, Querschnitt, Material',
      leicht: [
        { frage: 'Ein Draht wird doppelt so lang, sonst bleibt alles gleich. Sein Widerstand', richtig: 'verdoppelt sich.', falsch: ['halbiert sich.', 'vervierfacht sich.'] },
        { frage: 'Ein Draht hat den doppelten Querschnitt, sonst bleibt alles gleich. Sein Widerstand', richtig: 'halbiert sich.', falsch: ['verdoppelt sich.', 'bleibt gleich.'], warum: { 'verdoppelt sich.': 'Ein dickerer Draht bietet den Elektronen mehr Platz.' } },
        { frage: 'Welches Material leitet bei gleichen Maßen am besten?', richtig: 'Kupfer', falsch: ['Eisen', 'Konstantan'] },
        () => { const l = z.ganz(2, 20) * 5; return { art: 'zahl', frage: `Wie groß ist der Widerstand eines Kupferdrahtes von ${l} m Länge und 1 mm² Querschnitt? ($\\rho = 0{,}017\\,\\Omega\\,\\text{mm}^2/\\text{m}$)`, wert: 0.017 * l, einheit: 'Ω', st: 3, weg: [`$R = \\rho \\cdot \\dfrac{l}{A} = 0{,}017 \\cdot \\dfrac{${l}}{1}\\,\\Omega = ${tz(0.017 * l)}\\,\\Omega$`] }; },
      ],
      mittel: [
        () => { const l = z.ganz(2, 20), A = z.aus([0.1, 0.2, 0.25, 0.5]), R = (0.5 * l) / A; return { art: 'zahl', frage: `Ein Konstantandraht ist ${l} m lang und hat den Querschnitt ${de(A)} mm². Berechne den Widerstand. ($\\rho = 0{,}50\\,\\Omega\\,\\text{mm}^2/\\text{m}$)`, gegeben: [['l', `${l} m`], ['A', `${de(A)} mm²`], ['ρ', '0,50 Ω·mm²/m']], sym: 'R', wert: R, einheit: 'Ω', st: 2, weg: [`$R = \\rho \\cdot \\dfrac{l}{A} = 0{,}50 \\cdot \\dfrac{${l}}{${tz(A)}}\\,\\Omega = ${tz(R, 2)}\\,\\Omega$`], fallen: [{ wert: 0.5 * l * A, hinweis: 'Durch den Querschnitt wird geteilt.' }] }; },
        () => { const A = z.aus([0.5, 1, 1.5]), R = z.aus([1, 2, 5]), l = (R * A) / 0.017; return { art: 'zahl', frage: `Wie lang ist ein Kupferdraht mit ${de(A)} mm² Querschnitt, der den Widerstand ${R} Ω hat? ($\\rho = 0{,}017\\,\\Omega\\,\\text{mm}^2/\\text{m}$)`, gegeben: [['R', `${R} Ω`], ['A', `${de(A)} mm²`]], sym: 'l', wert: l, einheit: 'm', st: 0, weg: [`$l = \\dfrac{R \\cdot A}{\\rho} = \\dfrac{${R} \\cdot ${tz(A)}}{0{,}017}\\,\\text{m} \\approx ${tz(l, 0)}\\,\\text{m}$`], fallen: A === 1 ? [] : [{ wert: R / A / 0.017, hinweis: 'Stelle um: l = R · A : ρ.' }] }; },
      ],
      schwer: [
        () => { const s = z.aus([20, 30, 50]), A = z.aus([0.75, 1.5, 2.5]), R = (0.017 * 2 * s) / A; return { art: 'zahl', frage: `Eine Verlängerungsleitung ist ${s} m lang und hat zwei Kupferadern mit je ${de(A)} mm² Querschnitt, eine hin und eine zurück. Wie groß ist der Widerstand beider Adern zusammen? ($\\rho = 0{,}017\\,\\Omega\\,\\text{mm}^2/\\text{m}$)`, wert: R, einheit: 'Ω', st: 3, weg: [`Stromweg: $l = 2 \\cdot ${s}\\,\\text{m} = ${2 * s}\\,\\text{m}$`, `$R = 0{,}017 \\cdot \\dfrac{${2 * s}}{${tz(A)}}\\,\\Omega \\approx ${tz(R)}\\,\\Omega$`], fallen: [{ wert: R / 2, hinweis: 'Der Strom läuft hin und zurück. Die Länge zählt doppelt.' }] }; },
        () => { const k = z.aus([2, 3, 4]), R = z.ganz(2, 9) * 2; return { art: 'zahl', frage: `Ein Draht hat ${R} Ω. Ein zweiter Draht aus demselben Material ist ${k}-mal so lang und hat den doppelten Durchmesser. Welchen Widerstand hat er?`, wert: (R * k) / 4, einheit: 'Ω', tipp: 'Doppelter Durchmesser heißt vierfache Querschnittsfläche.', weg: [`Länge ${k}-fach: Widerstand ${k}-fach.`, 'Durchmesser doppelt: Fläche vierfach, Widerstand ein Viertel.', `$R = ${R}\\,\\Omega \\cdot ${k} : 4 = ${tz((R * k) / 4)}\\,\\Omega$`], fallen: [{ wert: (R * k) / 2, hinweis: 'Bei doppeltem Durchmesser wächst die Fläche auf das Vierfache.' }] }; },
        { art: 'offen', frage: 'Warum nimmt man für lange Zuleitungen zu starken Geräten dicke Kupferkabel?', muster: 'Ein kleiner Widerstand der Zuleitung bedeutet wenig Erwärmung und wenig Spannung, die am Kabel verloren geht. Kupfer hat einen kleinen spezifischen Widerstand, ein großer Querschnitt senkt den Widerstand weiter.', punkte: ['kleiner Widerstand', 'weniger Erwärmung oder weniger Spannungsverlust', 'Material und Querschnitt'] },
      ] },
  ],
};
