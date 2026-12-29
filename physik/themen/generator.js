import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const kurve = (amp, farbe, name, x) => `<path d="M${Array.from({ length: 101 }, (_, i) => `${40 + i * 3} ${(90 - amp * Math.sin((i * Math.PI) / 25)).toFixed(1)}`).join('L')}" fill="none" stroke="var(${farbe})" stroke-width="3"/><text x="${x}" y="16" fill="var(${farbe})">${name}</text>`;
const UI = `<svg viewBox="0 0 360 195" font-size="14" fill="var(--text)"><path d="M40 20V165M40 90H350" stroke="var(--grau)" stroke-width="1.5" fill="none"/>${kurve(62, '--z-violett', 'Spannung u', 60)}${kurve(36, '--z-orange', 'Stromstärke i', 180)}<path d="M190 165V172M340 165V172" stroke="var(--grau)" stroke-width="1.5" fill="none"/><path d="M40 168H340" stroke="var(--grau)" stroke-width="1" fill="none"/><text x="40" y="188" text-anchor="middle">0</text><text x="190" y="188" text-anchor="middle">T/2</text><text x="340" y="188" text-anchor="middle">T</text><text x="265" y="188" text-anchor="middle">Zeit t</text></svg>`;
export default {
  einstieg: 'Aus der Steckdose kommt Strom, der 100-mal in jeder Sekunde seine Richtung wechselt. Der größte Teil davon entsteht dadurch, dass sich in Kraftwerken und Windrädern etwas dreht.',
  abschnitte: [
    { titel: 'Eine Schleife dreht sich', teile: [
      'Ein **Generator** wandelt Bewegungsenergie in elektrische Energie um. Im einfachsten Fall dreht sich eine Leiterschleife zwischen den Polen eines Magneten. Dabei ändert sich ständig die wirksame Fläche, und es wird eine Spannung induziert.',
      { art: 'modul', laden: () => import('../module/generator-schleife.js'), titel: 'Wechselstromgenerator', text: 'Du siehst die Schleife längs ihrer Achse. Ein Punkt im Leiter heißt: Strom kommt auf dich zu. Ein Kreuz heißt: Strom fließt von dir weg. Verändere die Drehfrequenz und die Windungszahl.' },
      'Steht die Schleife quer zu den Feldlinien, ist die wirksame Fläche am größten. Sie ändert sich in diesem Moment aber nicht, und die Spannung ist null. Liegt die Schleife längs zu den Feldlinien, ändert sich die wirksame Fläche am schnellsten, und die Spannung ist am größten.',
      { art: 'irrtum', falsch: 'Die Spannung ist am größten, wenn die meisten Feldlinien durch die Schleife gehen.', richtig: 'Es kommt auf die Änderung an. Gehen gerade die meisten Feldlinien hindurch, ist die Spannung null.' },
      'Damit sich die Kabel nicht verdrehen, wird die Spannung über zwei **Schleifringe** und Kohlebürsten abgegriffen. In großen Kraftwerken dreht sich meist der Magnet, und die Spulen stehen fest.',
    ] },
    { titel: 'Wechselspannung', teile: [
      'Nach jeder halben Umdrehung wechselt die Spannung ihr Vorzeichen, also ihre Richtung. So eine Spannung heißt **Wechselspannung**, der Strom **Wechselstrom**. Bei gleichmäßiger Drehung verläuft die Spannung wie eine Sinuskurve.',
      'Die Zeit für eine volle Schwingung heißt **Periodendauer** $T$. Die **Frequenz** $f$ gibt an, wie viele Schwingungen in einer Sekunde ablaufen. Der größte Wert der Spannung heißt **Scheitelwert** $\\hat{u}$.',
      { art: 'formel', tex: 'f = \\frac{1}{T}', groessen: [['f', 'Frequenz', 'Hz (Hertz) = 1/s'], ['T', 'Periodendauer', 's']] },
      'Liegt an der Spannung ein einfacher Widerstand, folgt die Stromstärke der Spannung im selben Takt: Beide sind gleichzeitig null und gleichzeitig am größten.',
      { art: 'bild', svg: UI, breit: 440, alt: 'Spannung und Stromstärke als zwei Sinuskurven mit gleichen Nulldurchgängen.', unterschrift: 'Spannung und Stromstärke an einem Widerstand' },
      'Das Stromnetz in Europa hat die Frequenz 50 Hz. Eine Periode dauert 20 ms, und die Richtung wechselt 100-mal in der Sekunde. Sichtbar macht man den Verlauf mit einem **Oszilloskop**.',
      { art: 'merke', text: 'Wird schneller gedreht, steigen die Frequenz und der Scheitelwert. Mehr Windungen, eine größere Fläche oder ein stärkeres Feld erhöhen nur den Scheitelwert.' },
    ] },
    { titel: 'Effektivwerte', teile: [
      'Eine Wechselspannung ändert sich ständig. Welchen Wert soll man angeben? Man vergleicht die Wirkung: Der **Effektivwert** ist so groß wie die Gleichspannung, die an demselben Widerstand im Mittel die gleiche Leistung liefert.',
      { art: 'modul', laden: () => import('../module/generator-effektiv.js'), titel: 'Gleich hell', text: 'Eine Lampe mit 10 Ω liegt an einer Wechselspannung mit 10 V Scheitelwert. Die gestrichelte Linie zeigt ihre mittlere Leistung. Stelle die Gleichspannung so ein, dass eine gleiche Lampe daran genauso viel Leistung bekommt.' },
      { art: 'formel', tex: 'U = \\frac{\\hat{u}}{\\sqrt{2}} \\qquad I = \\frac{\\hat{\\imath}}{\\sqrt{2}}', groessen: [['U', 'Effektivwert der Spannung', 'V'], ['I', 'Effektivwert der Stromstärke', 'A'], ['\\hat{u}, \\hat{\\imath}', 'Scheitelwerte', 'V, A']], text: 'Gilt für sinusförmige Verläufe. $\\frac{1}{\\sqrt{2}}$ ist etwa 0,707.' },
      'Messgeräte im Wechselstrombereich und Angaben auf Geräten meinen Effektivwerte. Die 230 V der Steckdose sind ein Effektivwert, der Scheitelwert beträgt etwa 325 V. Mit Effektivwerten rechnet man bei Widerständen wie bei Gleichstrom: $P = U \\cdot I$.',
    ] },
    { titel: 'Generatoren in Technik und Alltag', teile: [
      { art: 'tabelle', kopf: ['Anlage', 'Was den Generator dreht'], zeilen: [['Wasserkraftwerk', 'strömendes Wasser über eine Turbine'], ['Windkraftanlage', 'der Wind über die Flügel'], ['Kohle-, Gas- oder Kernkraftwerk', 'heißer Dampf oder heißes Gas über eine Turbine'], ['Fahrraddynamo', 'das Rad']] },
      'Je mehr elektrische Leistung entnommen wird, desto stärker bremst der Generator. Die Turbine muss dann mehr antreiben. Elektrische Energie entsteht also nicht von selbst, sie wird aus anderer Energie umgewandelt.',
      'Solarzellen sind eine Ausnahme: Sie liefern Spannung ohne Drehung und ohne Induktion, und zwar Gleichspannung.',
    ] },
  ],
  versuche: [
    { titel: 'Ein Motor als Generator', frage: 'Kann ein kleiner Elektromotor auch Spannung erzeugen?',
      material: ['ein kleiner Gleichstrommotor aus dem Baukasten', 'ein Spannungsmessgerät', 'zwei Kabel', 'ein Stück Schnur'],
      sicherheit: 'Schließe den Motor dabei an keine Spannungsquelle an.',
      schritte: ['Verbinde die Anschlüsse des Motors mit dem Messgerät.', 'Drehe die Achse langsam mit den Fingern, dann schnell.', 'Wickle die Schnur um die Achse und zieh sie kräftig ab.', 'Drehe in die andere Richtung.'],
      beobachtung: 'Das Messgerät zeigt eine Spannung, solange sich die Achse dreht. Schnelleres Drehen gibt mehr Spannung. Beim Drehen in die andere Richtung wechselt das Vorzeichen. Die Anzeige eines Digitalgeräts springt dabei.',
      auswertung: ['Im Motor drehen sich Spulen im Magnetfeld, dabei wird eine Spannung induziert. Weil der Gleichstrommotor einen Stromwender hat, liefert er beim Drehen in eine Richtung keine Wechselspannung, sondern eine pulsierende Gleichspannung.'] },
    { titel: 'Wechselstrom mit zwei Leuchtdioden', frage: 'Wie erkennt man, dass ein Fahrraddynamo Wechselspannung liefert?',
      material: ['ein Fahrrad mit Dynamo, bei dem du an die Kabel kommst', 'zwei verschiedenfarbige Leuchtdioden', 'ein Widerstand mit etwa 1 kΩ', 'Kabel mit Klemmen'],
      sicherheit: 'Greife nicht in die Speichen. Nimm für solche Versuche nie die Steckdose.',
      schritte: ['Schalte die beiden Leuchtdioden parallel, aber mit entgegengesetzter Richtung.', 'Schalte den Widerstand in Reihe davor und verbinde alles mit den Anschlüssen des Dynamos.', 'Hebe das Hinterrad an und drehe die Pedale zuerst sehr langsam, dann schneller.'],
      beobachtung: 'Beim langsamen Drehen blinken die beiden Leuchtdioden abwechselnd. Beim schnelleren Drehen leuchten beide scheinbar dauernd und heller.',
      auswertung: ['Jede Leuchtdiode lässt den Strom nur in eine Richtung durch. Dass sie abwechselnd leuchten, zeigt den ständigen Richtungswechsel. Bei hoher Frequenz ist das Auge zu träge für das Flackern.'] },
  ],
  merken: [
    { titel: 'Generator', text: 'Dreht sich eine Spule im Magnetfeld, ändert sich die wirksame Fläche und es entsteht eine Wechselspannung. Bewegungsenergie wird zu elektrischer Energie.' },
    { titel: 'Verlauf', text: 'Die Spannung ist sinusförmig. Sie ist null, wenn die Schleife quer zum Feld steht, und am größten, wenn sie längs zum Feld liegt.' },
    { titel: 'Frequenz', text: '$f = \\frac{1}{T}$. Im Stromnetz 50 Hz, also $T = 20\\,\\text{ms}$.' },
    { titel: 'Effektivwert', text: '$U = \\frac{\\hat{u}}{\\sqrt{2}}$. Er liefert die gleiche Leistung wie eine Gleichspannung dieser Größe. Netz: 230 V effektiv, 325 V Scheitelwert.' },
  ],
  uebungen: [
    { id: 'verlauf', titel: 'Generator und Kurve', text: 'Aufbau, Verlauf und Frequenz',
      leicht: [
        { frage: 'Welche Energieumwandlung findet im Generator statt?', richtig: 'Bewegungsenergie wird zu elektrischer Energie.', falsch: ['Elektrische Energie wird zu Bewegungsenergie.', 'Magnetische Energie wird verbraucht, bis der Magnet leer ist.'] },
        { art: 'zuordnen', frage: 'Ordne die Größen zu.', paare: [['Periodendauer', 'Zeit für eine Schwingung'], ['Frequenz', 'Schwingungen je Sekunde'], ['Scheitelwert', 'größter Wert der Spannung']], dazu: ['Zahl der Windungen'] },
        { frage: 'Welche Stellung der Schleife gehört zur Spannung null?', richtig: 'Die Schleife steht quer zu den Feldlinien.', falsch: ['Die Schleife liegt längs zu den Feldlinien.', 'Die Schleife steht schräg unter 45°.'] },
        { frage: 'Welche Frequenz hat das Stromnetz in Deutschland?', richtig: '50 Hz', falsch: ['230 Hz', '100 Hz'] },
        { art: 'sortieren', frage: 'Liefert die Quelle Wechselspannung oder Gleichspannung?', gruppen: { Wechselspannung: ['Steckdose', 'Fahrraddynamo'], Gleichspannung: ['Batterie', 'Solarzelle', 'Akku'] } },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Im Generator dreht sich eine Spule im {Magnetfeld}. Dabei ändert sich die wirksame {Fläche}, und es wird eine {Wechselspannung} induziert.', dazu: ['Masse', 'Gleichspannung'] },
      ],
      mittel: [
        () => { const T = z.aus([4, 5, 10, 20, 25, 40, 50]); return { art: 'zahl', frage: `Eine Wechselspannung hat die Periodendauer ${T} ms. Wie groß ist die Frequenz?`, gegeben: [['T', `${T} ms`]], sym: 'f', wert: 1000 / T, einheit: 'Hz', fallen: [{ wert: 1 / T, hinweis: 'Rechne die Millisekunden zuerst in Sekunden um.' }], weg: [`$T = ${tz(T / 1000)}\\,\\text{s}$`, `$f = \\frac{1}{T} = \\frac{1}{${tz(T / 1000)}\\,\\text{s}} = ${tz(1000 / T)}\\,\\text{Hz}$`] }; },
        () => { const f = z.aus([20, 25, 40, 50, 100, 200]); return { art: 'zahl', frage: `Wie lange dauert eine Periode bei ${f} Hz? Gib die Zeit in Millisekunden an.`, gegeben: [['f', `${f} Hz`]], sym: 'T', wert: 1000 / f, einheit: 'ms', fallen: [{ wert: 1 / f, hinweis: 'Das ist die Zeit in Sekunden.' }], weg: [`$T = \\frac{1}{f} = \\frac{1}{${f}}\\,\\text{s} = ${tz(1 / f)}\\,\\text{s}$`, `$T = ${tz(1000 / f)}\\,\\text{ms}$`] }; },
        { frage: 'Ein Generator wird doppelt so schnell gedreht. Was ändert sich?', richtig: 'Frequenz und Scheitelwert verdoppeln sich.', falsch: ['Nur die Frequenz verdoppelt sich.', 'Nur der Scheitelwert verdoppelt sich.'], warum: { 'Nur die Frequenz verdoppelt sich.': 'Schneller drehen heißt auch, dass sich die wirksame Fläche schneller ändert.' } },
        { frage: 'Die Windungszahl wird verdoppelt, die Drehzahl bleibt gleich. Was ändert sich?', richtig: 'der Scheitelwert', falsch: ['die Frequenz', 'Scheitelwert und Frequenz'] },
        { frage: 'An einem Widerstand liegt eine sinusförmige Wechselspannung. Was gilt für die Stromstärke, wenn die Spannung gerade null ist?', richtig: 'Sie ist auch null.', falsch: ['Sie ist gerade am größten.', 'Sie hat den Effektivwert.'] },
      ],
      schwer: [
        () => { const n = z.aus([600, 900, 1200, 1500, 3000]); return { art: 'zahl', frage: `Ein einfacher Generator mit einer Spule zwischen einem Nordpol und einem Südpol dreht sich ${de(n)}-mal in der Minute. Welche Frequenz hat die Wechselspannung?`, sym: 'f', wert: n / 60, einheit: 'Hz', tipp: 'Eine Umdrehung ergibt eine Periode.', fallen: [{ wert: n, hinweis: 'Das sind Umdrehungen je Minute. Hertz zählt je Sekunde.' }], weg: [`Umdrehungen je Sekunde: $${tz(n)} : 60 = ${tz(n / 60)}$`, `$f = ${tz(n / 60)}\\,\\text{Hz}$`] }; },
        () => { const f = z.aus([20, 50, 100]), t = z.aus([2, 3, 5]); return { art: 'zahl', frage: `Wie oft wechselt ein Wechselstrom mit ${f} Hz in ${t} s seine Richtung?`, wert: 2 * f * t, einheit: 'mal', fallen: [{ wert: f * t, hinweis: 'In jeder Periode wechselt die Richtung zweimal.' }], weg: [`Perioden: $${f} \\cdot ${t} = ${f * t}$`, `Richtungswechsel: $2 \\cdot ${f * t} = ${2 * f * t}$`] }; },
        { art: 'offen', frage: 'Beschreibe den Verlauf der Spannung während einer vollen Umdrehung. Beginne mit der Schleife quer zum Feld.', muster: 'Am Anfang ist die Spannung null. Nach einer Vierteldrehung ist sie am größten, nach einer halben Drehung wieder null. Danach ist sie negativ, nach drei Vierteln erreicht sie den negativen Scheitelwert und am Ende ist sie wieder null.', punkte: ['Start bei null', 'Maximum nach einer Vierteldrehung', 'null nach einer halben Drehung', 'danach umgekehrtes Vorzeichen'] },
      ] },
    { id: 'effektiv', titel: 'Effektivwerte', text: 'Scheitelwert, Effektivwert und Leistung',
      leicht: [
        { frage: 'Was bedeutet die Angabe 230 V an der Steckdose?', richtig: 'den Effektivwert der Spannung', falsch: ['den Scheitelwert der Spannung', 'den Mittelwert aus plus und minus'], warum: { 'den Mittelwert aus plus und minus': 'Der wäre bei einer Sinusspannung null.' } },
        { frage: 'Welcher Wert ist bei einer sinusförmigen Spannung größer?', richtig: 'der Scheitelwert', falsch: ['der Effektivwert', 'beide sind gleich'] },
        { frage: 'Eine Lampe leuchtet an 6 V Gleichspannung. An welcher Wechselspannung leuchtet sie genauso hell?', richtig: '6 V Effektivwert', falsch: ['6 V Scheitelwert', '12 V Effektivwert'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Bei Sinusspannung ist der Effektivwert der Scheitelwert {geteilt} durch die Wurzel aus {2}.', dazu: ['mal', '3'] },
        { frage: 'Wie groß ist der Scheitelwert der Netzspannung ungefähr?', richtig: '325 V', falsch: ['230 V', '163 V'] },
        { frage: 'Ein Messgerät im Wechselspannungsbereich zeigt 12 V. Was ist das?', richtig: 'der Effektivwert', falsch: ['der Scheitelwert', 'der Wert in genau diesem Augenblick'] },
      ],
      mittel: [
        () => { const u = z.aus([10, 12, 20, 24, 50, 100, 325]); return { art: 'zahl', frage: 'Berechne den Effektivwert der sinusförmigen Spannung.', gegeben: [['\\hat{u}', `${u} V`]], sym: 'U', wert: u / Math.SQRT2, einheit: 'V', st: 1, tol: 0.01, fallen: [{ wert: u / 2, hinweis: 'Geteilt wird durch die Wurzel aus 2, nicht durch 2.' }, { wert: u * Math.SQRT2, hinweis: 'Der Effektivwert ist kleiner als der Scheitelwert.' }], weg: ['$U = \\frac{\\hat{u}}{\\sqrt{2}}$', `$U = \\frac{${u}\\,\\text{V}}{\\sqrt{2}} \\approx ${tz(u / Math.SQRT2, 1)}\\,\\text{V}$`] }; },
        () => { const U = z.aus([6, 12, 24, 115, 230]); return { art: 'zahl', frage: `Wie groß ist der Scheitelwert einer sinusförmigen Wechselspannung mit ${U} V Effektivwert?`, gegeben: [['U', `${U} V`]], sym: '\\hat{u}', wert: U * Math.SQRT2, einheit: 'V', st: 1, tol: 0.01, fallen: [{ wert: U / Math.SQRT2, hinweis: 'Der Scheitelwert ist größer als der Effektivwert.' }, { wert: U * 2, hinweis: 'Der Faktor ist die Wurzel aus 2.' }], weg: ['$\\hat{u} = U \\cdot \\sqrt{2}$', `$\\hat{u} = ${U}\\,\\text{V} \\cdot \\sqrt{2} \\approx ${tz(U * Math.SQRT2, 1)}\\,\\text{V}$`] }; },
        () => { const I = z.aus([2, 4, 5, 10]); return { art: 'zahl', frage: `Ein Heizgerät ist an 230 V angeschlossen, es fließen ${I} A (beides Effektivwerte). Welche Leistung nimmt es auf?`, sym: 'P', wert: 230 * I, einheit: 'W', fallen: [{ wert: 230 / I, hinweis: 'Die Leistung ist Spannung mal Stromstärke.' }], weg: ['$P = U \\cdot I$', `$P = 230\\,\\text{V} \\cdot ${I}\\,\\text{A} = ${tz(230 * I)}\\,\\text{W}$`] }; },
      ],
      schwer: [
        () => { const u = z.aus([20, 30, 40]), R = z.aus([10, 20, 50]), P = (u * u) / 2 / R; return { art: 'zahl', frage: `An einem Widerstand von ${R} Ω liegt eine sinusförmige Spannung mit ${u} V Scheitelwert. Welche mittlere Leistung wird umgesetzt?`, gegeben: [['\\hat{u}', `${u} V`], ['R', `${R} Ω`]], sym: 'P', wert: P, einheit: 'W', fallen: [{ wert: (u * u) / R, hinweis: 'Du hast mit dem Scheitelwert gerechnet. Nimm den Effektivwert.' }], weg: [`$U = \\frac{${u}\\,\\text{V}}{\\sqrt{2}} \\approx ${tz(u / Math.SQRT2, 2)}\\,\\text{V}$`, `$I = \\frac{U}{R}$ und $P = U \\cdot I = \\frac{U^2}{R}$`, `$P = \\frac{(${tz(u / Math.SQRT2, 2)}\\,\\text{V})^2}{${R}\\,\\Omega} = ${tz(P)}\\,\\text{W}$`] }; },
        () => { const P = z.aus([460, 920, 1150, 1840, 2300]), i = (P / 230) * Math.SQRT2; return { art: 'zahl', frage: `Ein Heizgerät nimmt an 230 V (Effektivwert) die Leistung ${de(P)} W auf. Wie groß ist der Scheitelwert der Stromstärke?`, sym: '\\hat{\\imath}', wert: i, einheit: 'A', st: 2, tol: 0.01, fallen: [{ wert: P / 230, hinweis: 'Das ist der Effektivwert der Stromstärke. Gefragt ist der Scheitelwert.' }], weg: [`$I = \\frac{P}{U} = \\frac{${tz(P)}\\,\\text{W}}{230\\,\\text{V}} = ${tz(P / 230)}\\,\\text{A}$`, `$\\hat{\\imath} = I \\cdot \\sqrt{2} \\approx ${tz(i, 2)}\\,\\text{A}$`] }; },
        { art: 'offen', frage: 'Der Mittelwert einer sinusförmigen Spannung über eine Periode ist null. Warum wird eine Lampe trotzdem hell?', muster: 'Die Leistung hängt nicht von der Richtung des Stroms ab. In beiden Halbperioden gibt die Lampe Energie ab. Deshalb gibt man den Effektivwert an, der zur mittleren Leistung passt.', punkte: ['Lampe wirkt bei beiden Stromrichtungen', 'Leistung ist nie negativ', 'Effektivwert beschreibt die Wirkung'] },
      ] },
  ],
};
