import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// Messdiagramm: Entladekurve mit ablesbaren Werten, U0 = 12 V, Halbwertszeit 20 s
const entlade = (() => {
  const X = (t) => 46 + t * 3.5, Y = (u) => 200 - u * 14, schrift = 'font-family="Inter, system-ui, sans-serif" fill="var(--grau)" font-size="13"';
  let s = '';
  for (let t = 0; t <= 80; t += 10) s += `<line x1="${X(t)}" y1="${Y(12)}" x2="${X(t)}" y2="${Y(0)}" stroke="var(--linie-stark)" stroke-width="0.7"/>${t % 20 ? '' : `<text x="${X(t)}" y="218" text-anchor="middle" ${schrift}>${t}</text>`}`;
  for (let u = 0; u <= 12; u += 3) s += `<line x1="${X(0)}" y1="${Y(u)}" x2="${X(80)}" y2="${Y(u)}" stroke="var(--linie-stark)" stroke-width="0.7"/><text x="38" y="${Y(u) + 5}" text-anchor="end" ${schrift}>${u}</text>`;
  const p = []; for (let t = 0; t <= 80; t += 2) p.push(`${X(t).toFixed(1)},${Y(12 * 2 ** (-t / 20)).toFixed(1)}`);
  return `<svg viewBox="0 0 350 240" xmlns="http://www.w3.org/2000/svg">${s}<polyline points="${p.join(' ')}" fill="none" stroke="var(--z-violett)" stroke-width="3"/><text x="12" y="18" ${schrift}>U in V</text><text x="326" y="234" text-anchor="end" ${schrift}>t in s</text></svg>`;
})();
const entladeBild = { svg: entlade, alt: 'Entladekurve: Bei 0 Sekunden 12 Volt, bei 20 Sekunden 6 Volt, bei 40 Sekunden 3 Volt.', breit: 420 };

export default {
  einstieg: 'Der Blitz einer Kamera gibt in weniger als einer Tausendstelsekunde viel Energie ab, obwohl die kleine Batterie das gar nicht so schnell könnte. Vorher hat sie einige Sekunden lang einen Kondensator geladen.',
  abschnitte: [
    { titel: 'Ladung speichern', teile: [
      'Ein **Kondensator** besteht aus zwei Leitern, die durch einen Isolator getrennt sind. Die einfachste Form ist der **Plattenkondensator**. Legst du eine Spannung $U$ an, wandern Elektronen von der einen Platte über die Quelle zur anderen. Eine Platte trägt dann die Ladung $+Q$, die andere $-Q$. Durch den Isolator fließt dabei nichts.',
      'Zwischen den Platten ist das elektrische Feld homogen: parallele Feldlinien von der positiven zur negativen Platte, außen fast kein Feld. Nur am Rand wölben sich die Linien. Es gilt $E = U/d$.',
      'Ladung und Spannung sind proportional. Ihr Quotient heißt **Kapazität** $C$. Sie sagt, wie viel Ladung der Kondensator je Volt speichert.',
      { art: 'formel', tex: 'C = \\frac{Q}{U}', groessen: [['C', 'Kapazität', 'F (Farad)'], ['Q', 'Ladung auf einer Platte', 'C'], ['U', 'Spannung', 'V']], text: '$1\\,\\text{F} = 1\\,\\text{C/V}$. Üblich sind viel kleinere Werte: µF ($10^{-6}$ F), nF ($10^{-9}$ F), pF ($10^{-12}$ F).' },
    ] },
    { titel: 'Wovon die Kapazität abhängt', teile: [
      'Die Kapazität hängt nur vom Aufbau ab: von der Plattenfläche $A$, dem Abstand $d$ und dem Stoff zwischen den Platten.',
      { art: 'formel', tex: 'C = \\varepsilon_0 \\cdot \\varepsilon_r \\cdot \\frac{A}{d}', groessen: [['\\varepsilon_0', 'elektrische Feldkonstante, 8,854·10⁻¹²', 'As/(Vm)'], ['\\varepsilon_r', 'Dielektrizitätszahl des Stoffes (Luft praktisch 1)', ''], ['A', 'Fläche, in der sich die Platten gegenüberstehen', 'm²'], ['d', 'Plattenabstand', 'm']] },
      'Den Isolator im Kondensator nennt man **Dielektrikum**. Er vergrößert die Kapazität um den Faktor $\\varepsilon_r$. Für Papier liegt $\\varepsilon_r$ je nach Sorte etwa bei 2 bis 4, für Glas etwa bei 5 bis 10, für Wasser bei rund 80.',
      { art: 'modul', laden: () => import('../module/kondensator-platten.js'), titel: 'Plattenkondensator verändern', text: 'Vergrößere den Abstand einmal mit angeschlossener und einmal mit abgetrennter Quelle. Schiebe dann Glas zwischen die Platten. Welche Größe bleibt jeweils gleich?' },
      { art: 'tabelle', titel: 'Was bleibt gleich?', kopf: ['', 'Quelle angeschlossen', 'Quelle abgetrennt'], zeilen: [['fest', 'Spannung U', 'Ladung Q'], ['d verdoppeln', 'C, Q und E halbieren sich', 'C halbiert sich, U verdoppelt sich, E bleibt'], ['Dielektrikum einschieben', 'Q wächst, E bleibt', 'U und E sinken']] },
      { art: 'mehr', titel: 'Nur eA: Wirkung des Dielektrikums', teile: [
        'Im Feld wird das Dielektrikum **polarisiert**: In seinen Molekülen verschieben sich die Ladungen oder vorhandene Dipole drehen sich. An der Oberfläche zur positiven Platte entsteht eine negative, gegenüber eine positive Ladung. Deren Feld zeigt dem äußeren entgegen und schwächt es.',
        'Bei abgetrennter Quelle sinken deshalb Feldstärke und Spannung auf den $\\varepsilon_r$-ten Teil, und $C = Q/U$ wird $\\varepsilon_r$-mal so groß. Bleibt die Quelle angeschlossen, liefert sie Ladung nach, bis das Feld wieder $U/d$ beträgt.',
      ] },
    ] },
    { titel: 'Energie im Kondensator', teile: [
      'Beim Laden muss jede weitere Portion Ladung gegen die Spannung transportiert werden, die schon da ist. Die Spannung wächst gleichmäßig mit der Ladung. Die Arbeit ist die Fläche unter der Geraden, wenn du $U$ über $Q$ aufträgst, also ein Dreieck:',
      { art: 'formel', tex: 'W = \\frac{1}{2} Q U = \\frac{1}{2} C U^2 = \\frac{Q^2}{2C}', groessen: [['W', 'Energie des geladenen Kondensators', 'J']] },
      'Diese Energie steckt im **elektrischen Feld** zwischen den Platten. Deshalb ist der Kondensator ein **Energiespeicher**. Er kann viel weniger Energie speichern als ein Akku gleicher Größe, sie aber sehr schnell abgeben und sehr oft neu geladen werden: im Fotoblitz, im Defibrillator oder im Standlicht eines Fahrrads.',
      { art: 'irrtum', falsch: 'Beim doppelten Spannungswert speichert ein Kondensator doppelt so viel Energie.', richtig: 'Er speichert viermal so viel, denn die Ladung verdoppelt sich und jede Ladung bringt auch die doppelte Energie mit: $W = \\frac12 C U^2$.' },
      { art: 'mehr', titel: 'Standlicht am Fahrrad: reicht das?', teile: [
        'Ein Speicherkondensator im Rücklicht lädt sich während der Fahrt und versorgt die LED an der Ampel weiter. Für die Verkehrssicherheit ist das ein Gewinn, weil du im Stehen gesehen wirst. Grenzen: Die Helligkeit nimmt mit der Zeit ab, nach kurzer Fahrt ist der Speicher nicht voll, und nach einigen Minuten Stehen ist er weitgehend leer. Wer länger im Dunkeln hält, braucht Reflektoren oder ein Akkulicht.',
      ] },
    ] },
    { titel: 'Laden und Entladen', teile: [
      'Verbindest du einen geladenen Kondensator über einen Widerstand $R$, fließt die Ladung ab. Am Anfang ist die Spannung groß, also auch der Strom. Mit sinkender Ladung sinken Spannung und Strom, und das Entladen wird immer langsamer.',
      { art: 'modul', laden: () => import('../module/kondensator-entladen.js'), titel: 'Entladekurve aufnehmen', text: 'Starte das Entladen. Verdopple dann R oder C und vergleiche, wann die Spannung auf 3,7 V gefallen ist. Sieh dir auch die Stromrichtung beim Laden und beim Entladen an.' },
      'Beim Entladen gilt:',
      { art: 'formel', tex: 'U(t) = U_0 \\cdot e^{-\\frac{t}{RC}}', groessen: [['U_0', 'Spannung zu Beginn', 'V'], ['R', 'Widerstand', 'Ω'], ['C', 'Kapazität', 'F'], ['t', 'Zeit', 's']], text: 'Ebenso fallen $Q(t)$ und der Betrag von $I(t) = I_0 \\cdot e^{-t/(RC)}$ mit $I_0 = U_0/R$. Der Entladestrom fließt entgegengesetzt zum Ladestrom.' },
      'Das Produkt $\\tau = R \\cdot C$ heißt **Zeitkonstante**. Nach der Zeit $\\tau$ ist die Spannung auf $1/e$, also rund 37 % gesunken. Die **Halbwertszeit** $T_{1/2} = RC \\cdot \\ln 2 \\approx 0{,}693 \\cdot RC$ ist die Zeit, in der sie sich halbiert.',
      'Beim Laden steigt die Spannung zuerst schnell, dann immer langsamer auf die Spannung der Quelle: $U(t) = U_0 \\cdot \\left(1 - e^{-t/(RC)}\\right)$. Der Ladestrom beginnt bei $U_0/R$ und geht gegen null.',
      { art: 'mehr', titel: 'Messreihe auswerten', teile: [
        'Logarithmierst du die Entladegleichung, erhältst du $\\ln\\frac{U}{U_0} = -\\frac{t}{RC}$. Trägst du $\\ln(U/U_0)$ über $t$ auf, liegen die Messpunkte auf einer Ursprungsgeraden mit der Steigung $-\\frac{1}{RC}$. Aus der Ausgleichsgeraden folgt $C$, wenn du $R$ kennst.',
        'Die Ladung lässt sich auch als Fläche unter dem $I(t)$-Graphen bestimmen, denn $Q = \\int I\\,\\text{d}t$.',
      ] },
      { art: 'mehr', titel: 'Nur eA: Herleitung der e-Funktion', teile: [
        'Beim Entladen liegt am Widerstand die Kondensatorspannung: $R \\cdot I = \\frac{Q}{C}$. Der Strom ist die Abnahme der Ladung je Zeit, $I = -\\frac{\\text{d}Q}{\\text{d}t}$. Zusammen:',
        { art: 'formel', tex: '\\begin{gathered} \\frac{\\text{d}Q}{\\text{d}t} = -\\frac{1}{RC} \\cdot Q \\\\[4pt] \\Rightarrow\\quad Q(t) = Q_0 \\cdot e^{-\\frac{t}{RC}} \\end{gathered}' },
        'Die Änderung ist also in jedem Moment proportional zum vorhandenen Wert. Das ist das Kennzeichen exponentieller Vorgänge.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Entladekurve aufnehmen', frage: 'Nach welchem Gesetz sinkt die Spannung beim Entladen?',
      material: ['Elektrolytkondensator 1000 µF (mindestens 16 V)', 'Widerstand 47 kΩ', 'Netzgerät oder 9-V-Block', 'digitales Spannungsmessgerät', 'Stoppuhr', 'Kabel'],
      sicherheit: 'Elektrolytkondensatoren nur richtig gepolt und nie über der aufgedruckten Spannung betreiben, sonst können sie platzen. Niemals Kondensatoren aus Netzgeräten oder Fotoblitzen verwenden.',
      schritte: ['Lade den Kondensator an der Quelle. Achte auf Plus und Minus.', 'Schalte das Messgerät parallel zum Kondensator.', 'Trenne die Quelle, schließe den Widerstand parallel an und starte die Uhr.', 'Notiere alle 10 s die Spannung, etwa 2 Minuten lang.', 'Zeichne $U$ über $t$ und dann $\\ln(U/U_0)$ über $t$.', 'Schätze die Messunsicherheiten: Ablesezeitpunkt, Messgerät, Toleranz von R und C.'],
      beobachtung: 'Die Spannung fällt zuerst schnell, dann immer langsamer. Nach rund 47 s ist noch gut ein Drittel da. Im zweiten Diagramm liegen die Punkte annähernd auf einer Geraden. Die Zeitkonstante weicht oft deutlich von 47 s ab, weil Elektrolytkondensatoren große Fertigungstoleranzen haben.',
      auswertung: ['Die Gerade bestätigt den exponentiellen Verlauf. Aus ihrer Steigung $-1/(RC)$ lässt sich die wirkliche Kapazität berechnen. Das Messgerät mit etwa 10 MΩ Innenwiderstand stört hier kaum.'] },
    { titel: 'LED als Speicherlicht', frage: 'Wie lange leuchtet eine LED aus einem Kondensator?',
      material: ['Kondensatoren 470 µF und 1000 µF (mindestens 16 V)', 'rote LED', 'Vorwiderstand 1 kΩ', '9-V-Block', 'Kabel'],
      sicherheit: 'Auf die Polung von Kondensator und LED achten. Die Batterie nie kurzschließen.',
      schritte: ['Lade den kleineren Kondensator kurz an der Batterie.', 'Trenne die Batterie und schließe LED mit Vorwiderstand an.', 'Schätze, wie lange die LED sichtbar leuchtet.', 'Wiederhole mit 1000 µF und mit beiden Kondensatoren parallel.'],
      beobachtung: 'Die LED leuchtet hell auf und wird in wenigen Sekunden schwächer. Mit mehr Kapazität leuchtet sie länger. Ganz genau lässt sich das Ende nicht festlegen, weil das Licht langsam verblasst.',
      auswertung: ['Mehr Kapazität speichert bei gleicher Spannung mehr Ladung und Energie. Die LED leitet unter etwa 2 V kaum noch, ein Rest der Ladung bleibt deshalb im Kondensator. Ihre Entladung folgt nicht genau der e-Funktion, weil die LED kein ohmscher Widerstand ist.'] },
  ],
  merken: [
    { titel: 'Kapazität', text: '$C = Q/U$, Einheit Farad. Plattenkondensator: $C = \\varepsilon_0 \\varepsilon_r A/d$.' },
    { titel: 'Feld', text: 'Zwischen den Platten ist das Feld homogen mit $E = U/d$.' },
    { titel: 'Energie', text: '$W = \\frac12 C U^2$. Sie steckt im elektrischen Feld.' },
    { titel: 'Quelle an oder ab', text: 'Angeschlossen bleibt U gleich, abgetrennt bleibt Q gleich.' },
    { titel: 'Entladung', text: '$U(t) = U_0 e^{-t/(RC)}$. Nach $\\tau = RC$ sind noch 37 % da, nach $RC\\ln 2$ noch die Hälfte.' },
  ],
  uebungen: [
    { id: 'kapazitaet', titel: 'Kapazität und Energie', text: 'Rechnen am Kondensator',
      leicht: [
        () => { const C = z.aus([100, 220, 470, 1000]), U = z.aus([5, 9, 12, 20]); return { art: 'zahl', frage: `Ein Kondensator mit ${C} µF wird auf ${U} V geladen. Welche Ladung speichert er in mC?`, gegeben: [['C', `${C} µF`], ['U', `${U} V`]], sym: 'Q', wert: (C * U) / 1000, einheit: 'mC', st: 2, fallen: [{ wert: C / U / 1000, hinweis: 'Aus C = Q/U folgt Q = C · U.' }], weg: ['$Q = C \\cdot U$', `$Q = ${C} \\cdot 10^{-6}\\,\\text{F} \\cdot ${U}\\,\\text{V} = ${tz((C * U) / 1000)} \\cdot 10^{-3}\\,\\text{C}$`] }; },
        () => { const U = z.aus([10, 20, 40, 50]), Q = z.aus([2, 4, 6, 8]); return { art: 'zahl', frage: `Bei ${U} V sitzt auf einem Kondensator die Ladung ${Q} µC. Wie groß ist seine Kapazität in nF?`, sym: 'C', wert: (Q * 1000) / U, einheit: 'nF', st: 0, fallen: [{ wert: Q * U * 1000, hinweis: 'C = Q/U.' }], weg: [`$C = \\frac{Q}{U} = \\frac{${Q} \\cdot 10^{-6}\\,\\text{C}}{${U}\\,\\text{V}} = ${tz((Q * 1000) / U)} \\cdot 10^{-9}\\,\\text{F}$`] }; },
        { frage: 'Was verändert die Kapazität eines Plattenkondensators?', richtig: ['die Plattenfläche', 'der Plattenabstand', 'der Stoff zwischen den Platten'], falsch: ['die angelegte Spannung'], warum: { 'die angelegte Spannung': 'Bei doppelter Spannung verdoppelt sich auch Q, der Quotient bleibt gleich.' }, erkl: '$C = \\varepsilon \\frac{A}{d}$.' },
      ],
      mittel: [
        () => { const A = z.aus([200, 300, 500]), d = z.aus([1, 2, 4]), e = z.aus([2, 3, 5]); const C = (8.854e-12 * e * A * 1e-4) / (d * 1e-3) * 1e12; return { art: 'zahl', frage: `Ein Plattenkondensator hat ${A} cm² Plattenfläche, ${d} mm Abstand und ein Dielektrikum mit εr = ${e}. Berechne die Kapazität in pF.`, sym: 'C', wert: C, einheit: 'pF', st: 0, fallen: [{ wert: C * 1e4, hinweis: '1 cm² sind 0,0001 m².' }, { wert: C / e, hinweis: 'εr fehlt.' }], weg: ['$C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}$', `$A = ${tz(A / 10000, 4)}\\,\\text{m}^2$, $d = ${tz(d / 1000, 4)}\\,\\text{m}$`, `$C = 8{,}854 \\cdot 10^{-12} \\cdot ${e} \\cdot \\frac{${tz(A / 10000, 4)}}{${tz(d / 1000, 4)}}\\,\\text{F} = ${tz(C, 0)}\\,\\text{pF}$`] }; },
        () => { const C = z.aus([100, 220, 470, 1000]), U = z.aus([10, 16, 25, 300]); const W = (C * 1e-6 * U * U) / 2; return { art: 'zahl', frage: `Wie viel Energie in Joule speichert ein Kondensator mit ${C} µF bei ${U} V?`, sym: 'W', wert: W, einheit: 'J', st: 4, fallen: [{ wert: 2 * W, hinweis: 'Der Faktor ½ fehlt.' }, { wert: (C * 1e-6 * U) / 2, hinweis: 'Die Spannung muss quadriert werden.' }], weg: ['$W = \\frac12 C U^2$', `$W = \\frac12 \\cdot ${C} \\cdot 10^{-6}\\,\\text{F} \\cdot (${U}\\,\\text{V})^2 = ${tz(W, 4)}\\,\\text{J}$`] }; },
        () => { const C = z.aus([200, 500, 1000, 2000]), W = z.aus([4, 9, 16, 25]); const U = Math.sqrt((2 * W) / (C * 1e-6)); return { art: 'zahl', frage: `Ein Blitzkondensator (${C} µF) soll ${W} J speichern. Auf welche Spannung muss er geladen werden?`, sym: 'U', wert: U, einheit: 'V', st: 0, fallen: [{ wert: (2 * W) / (C * 1e-6), hinweis: 'Am Ende die Wurzel ziehen.' }, { wert: Math.sqrt(W / (C * 1e-6)), hinweis: 'Die 2 aus dem Faktor ½ fehlt.' }], weg: ['$W = \\frac12 C U^2 \\Rightarrow U = \\sqrt{\\frac{2W}{C}}$', `$U = \\sqrt{\\frac{2 \\cdot ${W}\\,\\text{J}}{${C} \\cdot 10^{-6}\\,\\text{F}}} = ${tz(U, 0)}\\,\\text{V}$`] }; },
      ],
      schwer: [
        () => { const U = z.aus([100, 150, 200]), k = z.aus([2, 3, 4]); return { art: 'zahl', frage: `Ein Plattenkondensator wird auf ${U} V geladen und von der Quelle getrennt. Dann wird der Plattenabstand auf das ${k}-Fache vergrößert. Welche Spannung liegt jetzt an?`, sym: 'U', wert: U * k, einheit: 'V', st: 0, fallen: [{ wert: U / k, hinweis: 'Die Kapazität sinkt. Bei gleicher Ladung steigt die Spannung.' }, { wert: U, hinweis: 'Ohne Quelle bleibt die Ladung gleich, nicht die Spannung.' }], weg: [`Q bleibt gleich, C sinkt auf den ${k}. Teil.`, `$U = Q/C$ wird ${k}-mal so groß: $${k} \\cdot ${U}\\,\\text{V} = ${k * U}\\,\\text{V}$`] }; },
        () => { const C = z.aus([2, 4, 6]), U = z.aus([100, 200]), e = z.aus([3, 4, 5]); const W = (C * 1e-9 * U * U) / 2 * 1e6, W2 = W / e; return { art: 'zahl', frage: `Ein Kondensator (${C} nF, Luft) wird auf ${U} V geladen und abgetrennt. Dann füllt eine Platte mit εr = ${e} den Zwischenraum ganz aus. Welche Energie in µJ speichert er danach?`, sym: 'W', wert: W2, einheit: 'µJ', st: 2, fallen: [{ wert: W * e, hinweis: 'Q bleibt gleich, also W = Q²/(2C). Mit größerem C sinkt W.' }, { wert: W, hinweis: 'Das ist die Energie vorher.' }], weg: [`Vorher: $W_0 = \\frac12 C U^2 = ${tz(W, 2)}\\,\\mu\\text{J}$`, `Q bleibt gleich, C wird ${e}-mal so groß.`, `$W = \\frac{Q^2}{2C} = \\frac{W_0}{${e}} = ${tz(W2, 2)}\\,\\mu\\text{J}$`, 'Die fehlende Energie wird beim Einziehen der Platte als Arbeit abgegeben.'] }; },
        { art: 'offen', frage: 'Ein Kondensator bleibt an der Quelle, während du die Platten auseinanderziehst. Was geschieht mit C, Q, E und der gespeicherten Energie? Wohin fließt Ladung?', muster: 'U bleibt. C sinkt, also sinkt auch Q = C U. E = U/d sinkt. W = ½ C U² sinkt. Ladung fließt von den Platten durch die Quelle zurück.', punkte: ['U bleibt gleich', 'C, Q, E und W sinken', 'Ladung fließt zur Quelle zurück'], erkl: 'Die Quelle hält die Spannung fest, also muss sich die Ladung der neuen Kapazität anpassen.' },
      ] },
    { id: 'entladen', titel: 'Laden und Entladen', text: 'Zeitkonstante, Halbwertszeit, Diagramme',
      leicht: [
        { frage: 'Wie groß ist die Halbwertszeit dieser Entladung?', bild: entladeBild, richtig: '20 s', falsch: ['40 s', '80 s', '10 s'], erkl: 'Von 12 V auf 6 V dauert es 20 s, von 6 V auf 3 V wieder 20 s.', warum: { '40 s': 'Die Halbwertszeit ist die Zeit bis zur Hälfte, nicht bis zum Viertel.', '80 s': 'Nach 80 s wäre nur noch etwa ein Sechzehntel übrig.', '10 s': 'Nach 10 s sind noch etwa 8,5 V da.' } },
        { frage: 'Welche Spannung zeigt die Kurve nach 40 s?', bild: entladeBild, richtig: '3 V', falsch: ['4 V', '0 V', '6 V'], warum: { '4 V': 'Du hast durch 3 geteilt, jedes Mal wird aber halbiert.', '0 V': 'Nach endlicher Zeit ist es nie ganz null.', '6 V': 'Das ist nach nur einer Halbwertszeit.' }, erkl: 'Zwei Halbwertszeiten: von 12 auf 6 auf 3 V.' },
        { frage: 'Du verdoppelst den Widerstand. Wie ändert sich die Entladung?', richtig: 'Sie dauert doppelt so lange.', falsch: ['Sie dauert halb so lange.', 'Die Anfangsspannung verdoppelt sich.'], erkl: 'τ = R·C.', warum: { 'Sie dauert halb so lange.': '$\\tau = R C$ wird doppelt so groß, also langsamer.', 'Die Anfangsspannung verdoppelt sich.': 'Die Anfangsspannung legt die Ladung fest, nicht der Widerstand.' } },
        { frage: 'Wie ist der Entladestrom gerichtet?', richtig: 'entgegengesetzt zum Ladestrom', falsch: ['wie der Ladestrom', 'quer durch das Dielektrikum'], warum: { 'wie der Ladestrom': 'Gleiche Richtung würde weiter laden.', 'quer durch das Dielektrikum': 'Durch das Dielektrikum fließt kein Strom.' }, erkl: 'Beim Entladen fließt die Ladung zurück.' },
        { art: 'luecken', frage: 'Setze ein.', text: 'Beim Laden steigt die Spannung am Kondensator, und die Stromstärke {sinkt}. Beim Entladen {sinkt} die Spannung, und die Stromstärke {sinkt}.', dazu: ['steigt', 'bleibt gleich'], erkl: 'Die Ladung auf den Platten wächst oder schwindet, damit auch die Spannung.' },
        { frage: 'Wann ist der Ladestrom am größten?', richtig: 'direkt nach dem Einschalten', falsch: ['wenn der Kondensator halb voll ist', 'wenn der Kondensator voll ist'], warum: { 'wenn der Kondensator halb voll ist': 'Bei halber Ladung ist die Gegenspannung schon halb so groß.', 'wenn der Kondensator voll ist': 'Am Ende ist die Gegenspannung gleich der Quelle, der Strom ist null.' }, erkl: 'Der leere Kondensator hat noch keine Gegenspannung.' },
      ],
      mittel: [
        () => { const R = z.aus([10, 22, 47, 100]), C = z.aus([100, 220, 470, 1000]); return { art: 'zahl', frage: `Berechne die Zeitkonstante für R = ${R} kΩ und C = ${C} µF.`, sym: '\\tau', wert: (R * C) / 1000, einheit: 's', st: 2, fallen: [{ wert: R * C, hinweis: 'kΩ und µF umrechnen: 10³ · 10⁻⁶ = 10⁻³.' }], weg: [`$\\tau = R C = ${R} \\cdot 10^3\\,\\Omega \\cdot ${C} \\cdot 10^{-6}\\,\\text{F} = ${tz((R * C) / 1000)}\\,\\text{s}$`] }; },
        () => { const U = z.aus([6, 9, 12]), tau = z.aus([10, 20, 25]), k = z.aus([0.5, 1, 1.5, 2, 3]); const t = k * tau, u = U * Math.exp(-k); return { art: 'zahl', frage: `Ein Kondensator (U₀ = ${U} V) entlädt sich mit τ = ${tau} s. Welche Spannung hat er nach ${de(t)} s?`, sym: 'U', wert: u, einheit: 'V', st: 2, fallen: [{ wert: U / 2 ** k, hinweis: 'τ ist nicht die Halbwertszeit. Rechne mit e.' }, ...(k < 1 ? [{ wert: U * (1 - k), hinweis: 'Die Spannung sinkt nicht linear.' }] : [])], weg: [`$U = U_0 e^{-t/\\tau} = ${U}\\,\\text{V} \\cdot e^{-${tz(k)}} = ${tz(u, 2)}\\,\\text{V}$`] }; },
        () => { const R = z.aus([22, 47, 100]), T = z.aus([7, 14, 35, 69]); const C = (T / (Math.LN2 * R * 1000)) * 1e6; return { art: 'zahl', frage: `Beim Entladen über ${R} kΩ misst du die Halbwertszeit ${T} s. Wie groß ist die Kapazität in µF?`, sym: 'C', wert: C, einheit: 'µF', st: 0, fallen: [{ wert: (T / (R * 1000)) * 1e6, hinweis: 'T½ = R·C·ln 2. Der Faktor ln 2 fehlt.' }], weg: ['$T_{1/2} = R C \\ln 2 \\Rightarrow C = \\frac{T_{1/2}}{R \\ln 2}$', `$C = \\frac{${T}\\,\\text{s}}{${R} \\cdot 10^3\\,\\Omega \\cdot 0{,}693} = ${tz(C, 0)}\\,\\mu\\text{F}$`] }; },
      ],
      schwer: [
        () => { const tau = z.aus([20, 30, 45, 60]), p = z.aus([10, 20, 25, 5]); const t = -tau * Math.log(p / 100); return { art: 'zahl', frage: `Nach welcher Zeit ist die Spannung eines Kondensators mit τ = ${tau} s auf ${p} % des Anfangswerts gesunken?`, sym: 't', wert: t, einheit: 's', st: 1, fallen: [{ wert: tau * (1 - p / 100), hinweis: 'Die Entladung ist nicht linear. Löse die e-Funktion mit ln auf.' }], weg: [`$\\frac{U}{U_0} = e^{-t/\\tau} = ${tz(p / 100)}$`, `$t = -\\tau \\ln ${tz(p / 100)} = ${tz(t, 1)}\\,\\text{s}$`] }; },
        () => { const U0 = z.aus([10, 12]), t = z.aus([20, 30, 40]), tau = z.aus([25, 35, 50]), R = z.aus([22, 47]); const U = +(U0 * Math.exp(-t / tau)).toFixed(2); const C = (t / Math.log(U0 / U) / (R * 1000)) * 1e6; return { art: 'zahl', frage: `Messung beim Entladen über ${R} kΩ: Zu Beginn ${U0} V, nach ${t} s noch ${de(U, 2)} V. Bestimme die Kapazität in µF.`, sym: 'C', wert: C, einheit: 'µF', st: 0, fallen: [{ wert: (t / (R * 1000)) * 1e6, hinweis: 'τ ist hier nicht die gemessene Zeit. Berechne es mit dem Logarithmus.' }], weg: [`$\\ln\\frac{U}{U_0} = -\\frac{t}{RC} \\Rightarrow C = \\frac{t}{R \\ln(U_0/U)}$`, `$C = \\frac{${t}\\,\\text{s}}{${R} \\cdot 10^3\\,\\Omega \\cdot \\ln(${U0}/${tz(U, 2)})} = ${tz(C, 0)}\\,\\mu\\text{F}$`] }; },
        { art: 'offen', frage: 'Du hast eine Messreihe U(t) beim Entladen. Wie prüfst du, ob sie exponentiell ist, und wie bestimmst du daraus C? Nenne zwei Ursachen für Messunsicherheit.', muster: 'Ich trage ln(U/U0) über t auf. Liegen die Punkte auf einer Geraden durch den Ursprung, ist der Verlauf exponentiell. Die Steigung ist −1/(RC), also C = −1/(R·Steigung). Unsicher sind zum Beispiel der Ablesezeitpunkt, die Toleranz des Widerstands, die Anzeige des Messgeräts und Leckströme.', punkte: ['ln U über t auftragen, Gerade', 'Steigung −1/(RC)', 'zwei Unsicherheitsquellen'], erkl: 'Eine Gerade erkennt man mit dem Auge viel sicherer als eine passende Kurve.' },
      ] },
  ],
};
