import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
import { zeichen, leitung, knoten, schaltplan, schrift } from '../module/schaltzeichen.js';

const quelle = (t = 'U') => zeichen('quelle', 180, 35) + schrift(180, 14, t);
const reihePlan = (a = 'R₁', b = 'R₂', u = 'U') => ({ svg: schaltplan(360, 150, leitung([158, 35], [40, 35], [40, 110], [320, 110], [320, 35], [202, 35]) + quelle(u) + zeichen('widerstand', 125, 110) + zeichen('widerstand', 235, 110) + schrift(125, 140, a) + schrift(235, 140, b)), alt: `Reihenschaltung von ${a} und ${b} an ${u}.`, breit: 380 });
const parallelPlan = (a = 'R₁', b = 'R₂', u = 'U') => ({ svg: schaltplan(360, 190, leitung([158, 35], [60, 35], [60, 155], [300, 155], [300, 35], [202, 35]) + leitung([60, 95], [300, 95]) + knoten(60, 95) + knoten(300, 95) + quelle(u) + zeichen('widerstand', 180, 95) + zeichen('widerstand', 180, 155) + schrift(180, 80, a) + schrift(180, 182, b)), alt: `Parallelschaltung von ${a} und ${b} an ${u}.`, breit: 380 });
const potiPlan = { svg: schaltplan(360, 210,
  leitung([50, 83], [50, 35], [150, 35], [150, 62]) + leitung([50, 127], [50, 180], [260, 180], [260, 127]) + leitung([150, 148], [150, 180]) + leitung([164, 105], [200, 105], [200, 60], [260, 60], [260, 83]) + knoten(150, 180)
  + zeichen('quelle', 50, 105, 90)
  + '<rect x="141" y="62" width="18" height="86" fill="var(--flaeche)" stroke="var(--text)" stroke-width="2"/><path d="M159 105 L171 99 L171 111 Z" fill="var(--text)"/>'
  + zeichen('voltmeter', 260, 105, 90) + schrift(28, 92, '+', { fett: true, gr: 18 }) + schrift(130, 100, 'oben', { aus: 'end', gr: 13 }) + schrift(130, 118, 'unten', { aus: 'end', gr: 13 }) + schrift(150, 202, 'Potenziometer') + schrift(286, 110, 'U₂', { aus: 'start' })), alt: 'Potenziometer an einer Quelle, ein Voltmeter misst zwischen Schleifer und unterem Ende.', breit: 420 };

// runde Paare für die Parallelschaltung: [R1, R2, Ersatzwiderstand]
const PAARE = [[60, 30, 20], [100, 100, 50], [120, 60, 40], [200, 50, 40], [600, 300, 200], [90, 45, 30], [150, 100, 60], [300, 150, 100], [80, 20, 16], [40, 40, 20]];

export default {
  einstieg: 'Fällt in einer alten Lichterkette ein Lämpchen aus, bleibt oft die ganze Kette dunkel. Zu Hause kannst du dagegen jede Lampe einzeln ausschalten. Die Geräte sind verschieden zusammengeschaltet.',
  abschnitte: [
    { titel: 'Reihenschaltung', teile: [
      'Bei der **Reihenschaltung** liegen die Bauteile hintereinander im selben Stromweg. Es gibt keine Verzweigung. Ist der Weg an einer Stelle unterbrochen, fließt nirgends Strom.',
      { art: 'bild', ...reihePlan() },
      { art: 'liste', punkte: ['Die Stromstärke ist überall gleich: $I = I_1 = I_2$', 'Die Teilspannungen ergeben zusammen die Quellenspannung: $U = U_1 + U_2$. Das heißt auch **Maschenregel**.', 'Die Widerstände addieren sich: $R = R_1 + R_2$'] },
      '$R$ ist der **Ersatzwiderstand**: Ein einzelner Widerstand dieser Größe lässt bei gleicher Spannung denselben Strom fließen.',
      'Am größeren Widerstand liegt die größere Spannung: $\\dfrac{U_1}{U_2} = \\dfrac{R_1}{R_2}$',
      { art: 'beispiel', aufgabe: '$R_1 = 40\\,\\Omega$ und $R_2 = 80\\,\\Omega$ liegen in Reihe an 6 V. Berechne $I$, $U_1$ und $U_2$.', schritte: ['$R = 40\\,\\Omega + 80\\,\\Omega = 120\\,\\Omega$', '$I = \\dfrac{U}{R} = \\dfrac{6\\,\\text{V}}{120\\,\\Omega} = 0{,}05\\,\\text{A}$', '$U_1 = R_1 \\cdot I = 2\\,\\text{V}$ und $U_2 = R_2 \\cdot I = 4\\,\\text{V}$. Probe: $2\\,\\text{V} + 4\\,\\text{V} = 6\\,\\text{V}$'] },
    ] },
    { titel: 'Parallelschaltung', teile: [
      'Bei der **Parallelschaltung** liegt jedes Bauteil in einem eigenen Zweig zwischen denselben beiden Punkten. Jeder Zweig kann für sich unterbrochen werden, die anderen arbeiten weiter. So sind die Steckdosen im Haus geschaltet.',
      { art: 'bild', ...parallelPlan() },
      { art: 'liste', punkte: ['An jedem Zweig liegt dieselbe Spannung: $U = U_1 = U_2$', 'Die Teilströme ergeben zusammen den Gesamtstrom: $I = I_1 + I_2$. Das ist die **Knotenregel**: In einen Verzweigungspunkt fließt so viel hinein wie heraus.', 'Für den Ersatzwiderstand gilt $\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$'] },
      'Durch den kleineren Widerstand fließt der größere Strom: $\\dfrac{I_1}{I_2} = \\dfrac{R_2}{R_1}$. Der Ersatzwiderstand ist immer kleiner als der kleinste Einzelwiderstand, denn jeder neue Zweig ist ein zusätzlicher Weg.',
      { art: 'beispiel', aufgabe: '$R_1 = 60\\,\\Omega$ und $R_2 = 30\\,\\Omega$ liegen parallel an 6 V. Berechne die Ströme und den Ersatzwiderstand.', schritte: ['$I_1 = \\dfrac{6\\,\\text{V}}{60\\,\\Omega} = 0{,}1\\,\\text{A}$ und $I_2 = \\dfrac{6\\,\\text{V}}{30\\,\\Omega} = 0{,}2\\,\\text{A}$', '$I = I_1 + I_2 = 0{,}3\\,\\text{A}$', '$\\dfrac{1}{R} = \\dfrac{1}{60\\,\\Omega} + \\dfrac{1}{30\\,\\Omega} = \\dfrac{3}{60\\,\\Omega}$, also $R = 20\\,\\Omega$'] },
      { art: 'irrtum', falsch: 'Mehr Widerstände bedeuten immer mehr Gesamtwiderstand.', richtig: 'Das stimmt nur in Reihe. Parallel dazugeschaltete Widerstände machen den Gesamtwiderstand kleiner.' },
    ] },
    { titel: 'Wie sich die Energie aufteilt', teile: [
      'Jedes Bauteil wandelt in jeder Sekunde eine bestimmte Menge elektrischer Energie um. Das ist seine **Leistung** $P = U \\cdot I$ in Watt (W). Die Quelle liefert so viel, wie alle Bauteile zusammen umwandeln: $P = P_1 + P_2$.',
      { art: 'tabelle', kopf: ['', 'Reihe', 'Parallel'], zeilen: [['gleich an beiden', 'Stromstärke', 'Spannung'], ['mehr Leistung hat', 'der größere Widerstand', 'der kleinere Widerstand']] },
      { art: 'modul', laden: () => import('../module/schaltungen-netz.js'), titel: 'Reihe und parallel vergleichen', text: 'Stelle zwei verschiedene Widerstände ein und wechsle zwischen den Schaltungen. Prüfe nach, was sich zu den Gesamtwerten addiert und welcher Widerstand die größere Leistung hat.' },
    ] },
    { titel: 'Spannungsteiler und Potenziometer', teile: [
      'Zwei Widerstände in Reihe teilen die Spannung im Verhältnis ihrer Werte. So eine Schaltung heißt **Spannungsteiler**. Greifst du an $R_2$ ab, erhältst du:',
      { art: 'formel', tex: 'U_2 = U \\cdot \\dfrac{R_2}{R_1 + R_2}', groessen: [['U', 'Quellenspannung', 'V'], ['U₂', 'abgegriffene Spannung', 'V'], ['R₁, R₂', 'Teilwiderstände', 'Ω']] },
      'Ein **Potenziometer** ist ein Widerstand mit drei Anschlüssen. Ein verschiebbarer Kontakt, der **Schleifer**, teilt ihn in zwei Teile. Damit kannst du jede Spannung zwischen 0 und $U$ abgreifen. Man nutzt das zum Beispiel für Lautstärkeregler und in Joysticks.',
      { art: 'modul', laden: () => import('../module/schaltungen-poti.js'), titel: 'Potenziometer', text: 'Verschiebe den Schleifer. Schließe dann den Verbraucher an und vergleiche die violette Kurve mit der gestrichelten.' },
      { art: 'mehr', titel: 'Warum die Spannung mit Verbraucher sinkt', teile: ['Der Verbraucher liegt parallel zum unteren Teil des Potenziometers. Parallel geschaltet ist der gemeinsame Widerstand kleiner als der untere Teil allein. Auf diesen Abschnitt entfällt dann ein kleinerer Anteil der Spannung. Die Formel oben gilt deshalb nur, wenn am Abgriff kein nennenswerter Strom entnommen wird.'] },
    ] },
  ],
  versuche: [
    { titel: 'Reihe und parallel nachmessen', frage: 'Welche Gesetze gelten für Spannungen und Stromstärken?',
      material: ['Schulnetzgerät oder Flachbatterie 4,5 V', 'zwei verschiedene Widerstände, zum Beispiel 100 Ω und 220 Ω', 'zwei Vielfachmessgeräte', 'Kabel und Steckbrett'],
      sicherheit: 'Nur Kleinspannung. Vor dem Umbauen die Quelle ausschalten, das Amperemeter nie parallel zur Quelle legen.',
      bild: parallelPlan(),
      schritte: ['Schalte die Widerstände in Reihe.', 'Miss die Quellenspannung, beide Teilspannungen und die Stromstärke an zwei Stellen.', 'Schalte die Widerstände parallel.', 'Miss die Spannung an jedem Zweig, die beiden Teilströme und den Gesamtstrom.', 'Berechne aus $U$ und $I$ jeweils den Ersatzwiderstand.'],
      beobachtung: 'In Reihe ergeben die Teilspannungen zusammen ungefähr die Quellenspannung. Parallel ergeben die Teilströme ungefähr den Gesamtstrom. Kleine Abweichungen bleiben.',
      auswertung: ['Mit 100 Ω und 220 Ω ergibt sich in Reihe etwa 320 Ω und parallel etwa 69 Ω. Abweichungen kommen von den Toleranzen der Widerstände, vom Ablesen und von den Messgeräten selbst.'] },
    { titel: 'Spannung stufenlos einstellen', frage: 'Wie ändert sich die abgegriffene Spannung beim Drehen?',
      material: ['Flachbatterie 4,5 V', 'Potenziometer 1 kΩ (linear)', 'Vielfachmessgerät', 'Kabel mit Klemmen'],
      sicherheit: 'Verbinde die beiden Pole der Batterie nur mit den äußeren Anschlüssen, nie mit dem Schleifer. Sonst kann ein Kurzschluss entstehen.',
      bild: potiPlan,
      schritte: ['Verbinde die äußeren Anschlüsse des Potenziometers mit den Polen der Batterie.', 'Schließe das Voltmeter zwischen dem mittleren und einem äußeren Anschluss an.', 'Drehe von einem Anschlag zum anderen und lies bei Viertelschritten ab.'],
      beobachtung: 'Die Spannung steigt gleichmäßig von etwa 0 V bis zur Batteriespannung, in der Mitte zeigt das Gerät etwa die Hälfte.',
      auswertung: ['Der Schleifer teilt den Widerstand in zwei Teile. Die Spannung teilt sich im selben Verhältnis.'] },
  ],
  merken: [
    { titel: 'Reihenschaltung', text: '$I$ ist überall gleich. $U = U_1 + U_2$ und $R = R_1 + R_2$.' },
    { titel: 'Parallelschaltung', text: '$U$ ist überall gleich. $I = I_1 + I_2$ und $\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$.' },
    { titel: 'Aufteilung', text: 'In Reihe: größerer Widerstand, größere Spannung. Parallel: kleinerer Widerstand, größerer Strom.' },
    { titel: 'Leistung', text: '$P = U \\cdot I$. Die Leistungen der Bauteile ergeben zusammen die Leistung der Quelle.' },
    { titel: 'Potenziometer', text: 'Ein Spannungsteiler mit Schleifer. Ohne Belastung gilt $U_2 = U \\cdot \\dfrac{R_2}{R_1 + R_2}$.' },
  ],
  uebungen: [
    { id: 'reihe', titel: 'Reihenschaltung', text: 'Spannungen teilen, Widerstände addieren',
      leicht: [
        () => { const a = z.ganz(1, 20) * 10, b = z.ganz(1, 20) * 10; return { art: 'zahl', frage: `${a} Ω und ${b} Ω sind in Reihe geschaltet. Wie groß ist der Ersatzwiderstand?`, bild: reihePlan(`${a} Ω`, `${b} Ω`), wert: a + b, einheit: 'Ω', weg: [`$R = R_1 + R_2 = ${a}\\,\\Omega + ${b}\\,\\Omega = ${a + b}\\,\\Omega$`], fallen: [{ wert: (a * b) / (a + b), hinweis: 'Das wäre die Parallelschaltung. In Reihe wird addiert.' }] }; },
        { frage: 'Was ist in der Reihenschaltung an jedem Bauteil gleich?', richtig: 'die Stromstärke', falsch: ['die Spannung', 'die Leistung'] },
        { frage: 'Zwei Lämpchen sind in Reihe geschaltet, eines wird herausgeschraubt. Was macht das andere?', richtig: 'Es geht aus.', falsch: ['Es leuchtet heller.', 'Es leuchtet unverändert.'] },
        () => { const a = z.ganz(1, 8), b = z.ganz(1, 8); return { art: 'zahl', frage: `In einer Reihenschaltung liegen an R₁ ${a} V und an R₂ ${b} V. Wie groß ist die Quellenspannung?`, wert: a + b, einheit: 'V', weg: [`$U = U_1 + U_2 = ${a}\\,\\text{V} + ${b}\\,\\text{V} = ${a + b}\\,\\text{V}$`] }; },
      ],
      mittel: [
        () => { const k = z.ganz(1, 5) * 10, a = z.ganz(1, 4) * k, b = z.ganz(1, 4) * k, i = z.aus([0.02, 0.05, 0.1]), U = +((a + b) * i).toFixed(2); return { art: 'zahl', frage: `${a} Ω und ${b} Ω liegen in Reihe an ${de(U)} V. Wie groß ist die Stromstärke in Milliampere?`, bild: reihePlan(`${a} Ω`, `${b} Ω`, `${de(U)} V`), wert: i * 1000, einheit: 'mA', weg: [`$R = ${a}\\,\\Omega + ${b}\\,\\Omega = ${a + b}\\,\\Omega$`, `$I = \\dfrac{U}{R} = \\dfrac{${tz(U)}\\,\\text{V}}{${a + b}\\,\\Omega} = ${tz(i)}\\,\\text{A} = ${tz(i * 1000)}\\,\\text{mA}$`], fallen: [{ wert: (U / a) * 1000, hinweis: 'Du hast nur R₁ verwendet. Der Strom muss durch beide Widerstände.' }, { wert: i, hinweis: 'Das ist der Wert in Ampere.' }] }; },
        () => { const k = z.aus([10, 20, 50]), m = z.ganz(1, 4), n = z.ganz(1, 4), U = (m + n) * z.aus([1, 1.5, 2]); const U2 = (U * n) / (m + n); return { art: 'zahl', frage: `${m * k} Ω (R₁) und ${n * k} Ω (R₂) liegen in Reihe an ${de(U)} V. Welche Spannung liegt an R₂?`, wert: U2, einheit: 'V', st: 2, weg: [`$R = ${(m + n) * k}\\,\\Omega$, $I = \\dfrac{U}{R} = \\dfrac{${tz(U)}}{${(m + n) * k}}\\,\\text{A}$`, `$U_2 = R_2 \\cdot I = U \\cdot \\dfrac{R_2}{R} = ${tz(U2, 2)}\\,\\text{V}$`], fallen: m === n ? [] : [{ wert: (U * m) / (m + n), hinweis: 'Das ist die Spannung an R₁.' }] }; },
        { frage: '$R_1$ ist dreimal so groß wie $R_2$, beide liegen in Reihe an 8 V. Welche Spannung liegt an $R_1$?', richtig: '6 V', falsch: ['2 V', '4 V'], warum: { '4 V': 'Die Spannung teilt sich nicht gleich, sondern im Verhältnis 3 zu 1.' } },
      ],
      schwer: [
        () => { const U = z.aus([9, 12]), Ul = z.aus([2, 3]), I = z.aus([10, 20]), R = ((U - Ul) / I) * 1000; return { art: 'zahl', frage: `Eine Leuchtdiode soll mit ${Ul} V und ${I} mA betrieben werden. Die Quelle liefert ${U} V. Welcher Vorwiderstand muss in Reihe geschaltet werden?`, wert: R, einheit: 'Ω', st: 0, weg: [`Am Vorwiderstand: $U_R = ${U}\\,\\text{V} - ${Ul}\\,\\text{V} = ${U - Ul}\\,\\text{V}$`, `Gleicher Strom: $I = ${I}\\,\\text{mA} = ${tz(I / 1000)}\\,\\text{A}$`, `$R = \\dfrac{U_R}{I} = ${tz(R)}\\,\\Omega$`], fallen: [{ wert: (U / I) * 1000, hinweis: 'Am Widerstand liegt nur der Rest der Spannung.' }] }; },
        () => { const R1 = z.aus([20, 30, 40, 60]), I = z.aus([0.05, 0.1]), R2 = z.aus([50, 80, 100]), U = +((R1 + R2) * I).toFixed(2); return { art: 'zahl', frage: `An ${de(U)} V liegen R₁ = ${R1} Ω und ein unbekannter R₂ in Reihe. Es fließen ${de(I * 1000)} mA. Wie groß ist R₂?`, wert: R2, einheit: 'Ω', weg: [`$R = \\dfrac{U}{I} = \\dfrac{${tz(U)}\\,\\text{V}}{${tz(I)}\\,\\text{A}} = ${R1 + R2}\\,\\Omega$`, `$R_2 = R - R_1 = ${R2}\\,\\Omega$`], fallen: [{ wert: R1 + R2, hinweis: 'Das ist der Ersatzwiderstand. Ziehe R₁ ab.' }] }; },
        { art: 'offen', frage: 'Zwei Glühlampen für 6 V und eine Quelle mit 6 V: Warum leuchten die Lampen in Reihe nur schwach?', muster: 'In Reihe teilen sich die Lampen die 6 V, an jeder liegen nur 3 V. Der Gesamtwiderstand ist größer, der Strom kleiner. Jede Lampe erhält viel weniger Leistung.', punkte: ['Spannung teilt sich', 'kleinerer Strom', 'weniger Leistung'] },
      ] },
    { id: 'parallel', titel: 'Parallelschaltung', text: 'Ströme teilen, Ersatzwiderstand',
      leicht: [
        () => { const a = z.ganz(2, 20) * 10, b = z.ganz(2, 20) * 10; return { art: 'zahl', frage: `In zwei parallelen Zweigen fließen ${a} mA und ${b} mA. Wie groß ist der Gesamtstrom?`, wert: a + b, einheit: 'mA', weg: [`$I = I_1 + I_2 = ${a}\\,\\text{mA} + ${b}\\,\\text{mA} = ${a + b}\\,\\text{mA}$`] }; },
        { frage: 'Was ist in der Parallelschaltung an jedem Zweig gleich?', richtig: 'die Spannung', falsch: ['die Stromstärke', 'der Widerstand'] },
        { frage: 'Zwei Lampen sind parallel geschaltet, eine brennt durch. Was macht die andere?', richtig: 'Sie leuchtet weiter.', falsch: ['Sie geht aus.', 'Sie brennt auch durch.'] },
        { frage: 'Wie sind die Steckdosen in einer Wohnung geschaltet?', richtig: 'parallel', falsch: ['in Reihe', 'gar nicht miteinander verbunden'] },
        { frage: 'Welche Aussage über den Ersatzwiderstand einer Parallelschaltung stimmt?', richtig: 'Er ist kleiner als jeder Einzelwiderstand.', falsch: ['Er ist die Summe der Widerstände.', 'Er ist der Mittelwert der Widerstände.'], bild: parallelPlan() },
      ],
      mittel: [
        () => { const [a, b, R] = z.aus(PAARE); return { art: 'zahl', frage: `${a} Ω und ${b} Ω sind parallel geschaltet. Wie groß ist der Ersatzwiderstand?`, bild: parallelPlan(`${a} Ω`, `${b} Ω`), wert: R, einheit: 'Ω', weg: [`$\\dfrac{1}{R} = \\dfrac{1}{${a}\\,\\Omega} + \\dfrac{1}{${b}\\,\\Omega}$`, `$R = \\dfrac{R_1 \\cdot R_2}{R_1 + R_2} = \\dfrac{${a} \\cdot ${b}}{${a + b}}\\,\\Omega = ${R}\\,\\Omega$`], fallen: [{ wert: a + b, hinweis: 'Das wäre die Reihenschaltung.' }, { wert: 1 / a + 1 / b, hinweis: 'Das ist 1 durch R. Bilde noch den Kehrwert.' }] }; },
        () => { const [a, b] = z.aus(PAARE), U = z.aus([6, 12]), I = (U / a + U / b) * 1000; return { art: 'zahl', frage: `${a} Ω und ${b} Ω liegen parallel an ${U} V. Wie groß ist der Gesamtstrom in Milliampere?`, wert: I, einheit: 'mA', st: 0, weg: [`$I_1 = \\dfrac{${U}}{${a}}\\,\\text{A} \\approx ${tz((U / a) * 1000, 1)}\\,\\text{mA}$`, `$I_2 = \\dfrac{${U}}{${b}}\\,\\text{A} \\approx ${tz((U / b) * 1000, 1)}\\,\\text{mA}$`, `$I = I_1 + I_2 \\approx ${tz(I, 0)}\\,\\text{mA}$`], fallen: [{ wert: (U / (a + b)) * 1000, hinweis: 'Du hast die Widerstände addiert. Berechne jeden Zweig für sich.' }] }; },
        { frage: 'Durch $R_1$ fließen 0,3 A, $R_2$ ist parallel dazu und dreimal so groß. Wie viel fließt durch $R_2$?', richtig: '0,1 A', falsch: ['0,9 A', '0,3 A'], warum: { '0,9 A': 'Der größere Widerstand lässt weniger Strom durch.' } },
      ],
      schwer: [
        () => { const [a, b, R] = z.aus(PAARE.filter((p) => p[0] !== p[1])); return { art: 'zahl', frage: `Zu ${a} Ω wird ein Widerstand parallel geschaltet. Der Ersatzwiderstand beträgt danach ${R} Ω. Wie groß ist der zweite Widerstand?`, wert: b, einheit: 'Ω', weg: [`$\\dfrac{1}{R_2} = \\dfrac{1}{R} - \\dfrac{1}{R_1} = \\dfrac{1}{${R}\\,\\Omega} - \\dfrac{1}{${a}\\,\\Omega}$`, `$R_2 = ${b}\\,\\Omega$`], fallen: [{ wert: a - R, hinweis: 'Widerstände darfst du hier nicht abziehen. Rechne mit den Kehrwerten.' }] }; },
        () => { const Rv = z.aus([30, 40, 50]), [a, b, R] = z.aus(PAARE), I = z.aus([0.1, 0.2]), U = +((Rv + R) * I).toFixed(2); return { art: 'zahl', frage: `${a} Ω und ${b} Ω sind parallel geschaltet. In Reihe dazu liegt ein Widerstand von ${Rv} Ω. Das Ganze liegt an ${de(U)} V. Wie groß ist der Gesamtstrom?`, wert: I, einheit: 'A', st: 2, weg: [`Parallelteil: $R_p = \\dfrac{${a} \\cdot ${b}}{${a + b}}\\,\\Omega = ${R}\\,\\Omega$`, `Gesamt: $R = ${Rv}\\,\\Omega + ${R}\\,\\Omega = ${Rv + R}\\,\\Omega$`, `$I = \\dfrac{${tz(U)}\\,\\text{V}}{${Rv + R}\\,\\Omega} = ${tz(I)}\\,\\text{A}$`], fallen: [{ wert: U / (Rv + a + b), hinweis: 'Fasse zuerst die beiden parallelen Widerstände zusammen.' }] }; },
        { art: 'offen', frage: 'Warum löst die Sicherung aus, wenn man an eine Steckdosenleiste immer mehr Heizgeräte anschließt?', muster: 'Die Geräte liegen parallel. Jedes zieht seinen Strom, in der gemeinsamen Zuleitung addieren sich die Teilströme. Wird die Summe größer als der Wert der Sicherung, unterbricht sie den Kreis.', punkte: ['Parallelschaltung', 'Ströme addieren sich', 'Sicherung schützt die Leitung'] },
      ] },
    { id: 'teiler', titel: 'Potenziometer und Leistung', text: 'Spannungsteiler und Energieaufteilung',
      leicht: [
        { frage: 'Wie viele Anschlüsse hat ein Potenziometer?', richtig: 'drei', falsch: ['zwei', 'einen'] },
        { frage: 'Der Schleifer eines unbelasteten Potenziometers an 6 V steht genau in der Mitte. Welche Spannung greifst du ab?', richtig: '3 V', falsch: ['6 V', '0 V'], bild: potiPlan },
        { frage: 'Du schiebst den Schleifer ganz zum unteren Anschluss. Welche Spannung liegt zwischen Schleifer und unterem Anschluss?', richtig: '0 V', falsch: ['die ganze Quellenspannung', 'die halbe Quellenspannung'], bild: potiPlan },
        () => { const u = z.ganz(2, 12), i = z.ganz(1, 9) / 10; return { art: 'zahl', frage: `An einem Bauteil liegen ${u} V, es fließen ${de(i)} A. Wie groß ist seine Leistung?`, wert: u * i, einheit: 'W', weg: [`$P = U \\cdot I = ${u}\\,\\text{V} \\cdot ${tz(i)}\\,\\text{A} = ${tz(u * i)}\\,\\text{W}$`], fallen: [{ wert: u / i, hinweis: 'Das wäre der Widerstand. Die Leistung ist U mal I.' }] }; },
      ],
      mittel: [
        () => { const U = z.aus([6, 9, 12]), R = 1000, u = z.ganz(1, 9) * 100; return { art: 'zahl', frage: `Ein Potenziometer von 1000 Ω liegt an ${U} V. Zwischen Schleifer und unterem Ende sind ${u} Ω. Welche Spannung wird unbelastet abgegriffen?`, wert: (U * u) / R, einheit: 'V', st: 2, weg: [`$U_2 = U \\cdot \\dfrac{R_2}{R} = ${U}\\,\\text{V} \\cdot \\dfrac{${u}}{1000} = ${tz((U * u) / R, 2)}\\,\\text{V}$`], fallen: u === 500 ? [] : [{ wert: (U * (R - u)) / R, hinweis: 'Das ist die Spannung am oberen Teil.' }] }; },
        { frage: 'Zwei verschiedene Widerstände liegen in Reihe. Welcher wandelt mehr Leistung um?', richtig: 'der größere', falsch: ['der kleinere', 'beide gleich viel'], erkl: 'Gleicher Strom, am größeren Widerstand liegt mehr Spannung.' },
        { frage: 'Zwei verschiedene Widerstände liegen parallel. Welcher wandelt mehr Leistung um?', richtig: 'der kleinere', falsch: ['der größere', 'beide gleich viel'], erkl: 'Gleiche Spannung, durch den kleineren Widerstand fließt mehr Strom.' },
      ],
      schwer: [
        () => { const U = z.aus([6, 10, 12]), R = z.aus([100, 200, 400]); const unten = R / 2, p = unten / 2, U2 = (U * p) / (unten + p); return { art: 'zahl', frage: `Ein Potenziometer von ${R} Ω liegt an ${U} V, der Schleifer steht in der Mitte. Zwischen Schleifer und unterem Ende wird ein Verbraucher mit ${R / 2} Ω angeschlossen. Welche Spannung liegt an ihm?`, wert: U2, einheit: 'V', st: 2, weg: [`Unterer Teil und Verbraucher parallel: je ${unten} Ω, zusammen ${p} Ω`, `Gesamt: ${unten} Ω + ${p} Ω = ${unten + p} Ω`, `$U_2 = ${U}\\,\\text{V} \\cdot \\dfrac{${p}}{${unten + p}} = ${tz(U2, 2)}\\,\\text{V}$`], fallen: [{ wert: U / 2, hinweis: 'So wäre es ohne Verbraucher. Er liegt parallel zum unteren Teil.' }] }; },
        { art: 'offen', frage: 'Warum ist ein Spannungsteiler schlecht geeignet, um einen Motor mit Energie zu versorgen?', muster: 'Der Motor liegt parallel zum unteren Teil und senkt die abgegriffene Spannung, die vom Strom des Motors abhängt. Außerdem wandelt das Potenziometer selbst ständig Energie in Wärme um und kann überhitzen.', punkte: ['Spannung sinkt unter Belastung', 'Verluste durch Wärme im Potenziometer'] },
        { art: 'offen', frage: 'Du willst die abgegriffene Spannung eines Potenziometers von 0 V an gleichmäßig erhöhen. Was tust du, und was geschieht dabei mit den beiden Teilwiderständen?', muster: 'Ich schiebe den Schleifer vom unteren Ende nach oben. Der untere Teilwiderstand wächst, der obere wird um denselben Betrag kleiner, die Summe bleibt gleich. Unbelastet wächst die Spannung proportional zum unteren Teil.', punkte: ['Schleifer vom unteren Ende wegschieben', 'ein Teil wächst, der andere nimmt ab, Summe gleich', 'Spannung wächst im gleichen Verhältnis'] },
      ] },
  ],
};
