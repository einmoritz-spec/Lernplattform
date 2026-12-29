import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const grad = (r) => (r * 180) / Math.PI, bogen = (g) => (g * Math.PI) / 180;
const aufbau = {
  svg: `<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-size="14" fill="var(--text)">
  <line x1="60" y1="10" x2="60" y2="84" stroke="var(--text)" stroke-width="5"/><line x1="60" y1="94" x2="60" y2="106" stroke="var(--text)" stroke-width="5"/><line x1="60" y1="116" x2="60" y2="190" stroke="var(--text)" stroke-width="5"/>
  <line x1="300" y1="10" x2="300" y2="190" stroke="var(--z-metall)" stroke-width="7"/>
  <line x1="6" y1="100" x2="52" y2="100" stroke="var(--z-rot)" stroke-width="4"/>
  <line x1="62" y1="100" x2="297" y2="100" stroke="var(--grau)" stroke-width="1.5" stroke-dasharray="6 4"/>
  <line x1="62" y1="100" x2="297" y2="40" stroke="var(--z-rot)" stroke-width="2.5"/>
  <circle cx="300" cy="100" r="6" fill="var(--z-rot)"/><circle cx="300" cy="40" r="6" fill="var(--z-rot)"/><circle cx="300" cy="160" r="6" fill="var(--z-rot)"/>
  <path d="M132 100 A70 70 0 0 0 130 83" fill="none" stroke="var(--text)" stroke-width="1.5"/><text x="140" y="94">α</text>
  <text x="312" y="105">k = 0</text><text x="312" y="45">k = 1</text><text x="312" y="165">k = 1</text>
  <line x1="286" y1="100" x2="286" y2="40" stroke="var(--text)" stroke-width="1.5"/><text x="272" y="78">a</text>
  <line x1="60" y1="185" x2="297" y2="185" stroke="var(--text)" stroke-width="1.5"/><text x="178" y="178" text-anchor="middle">e</text><text x="34" y="135" text-anchor="middle">Spalte</text></svg>`,
  alt: 'Aufbau: Ein Laserstrahl trifft zwei Spalte. Auf dem Schirm im Abstand e liegen die Maxima, das erste im Abstand a neben der Mitte unter dem Winkel alpha.',
  unterschrift: 'e: Abstand Spalte bis Schirm, a: Abstand eines Maximums von der Mitte',
};

export default {
  einstieg: 'Richtest du einen Laserpointer auf ein feines Gitter, siehst du an der Wand nicht einen Punkt, sondern eine ganze Reihe. Aus ihren Abständen kannst du mit einem Maßband die Wellenlänge des Lichts bestimmen.',
  abschnitte: [
    { titel: 'Der Doppelspalt', teile: [
      'Licht fällt auf zwei sehr schmale, eng benachbarte Spalte. Jeder Spalt wird nach dem huygensschen Prinzip zum Ausgangspunkt einer neuen Welle: Das Licht wird **gebeugt**. Beide Wellen stammen von derselben Wellenfront und sind deshalb kohärent.',
      'Auf dem Schirm siehst du helle und dunkle Streifen. Bestünde Licht aus gewöhnlichen kleinen Teilchen, die geradeaus fliegen, gäbe es nur zwei helle Streifen. Das Muster entsteht durch **Interferenz** und ist ein Beleg für die Welleneigenschaft des Lichts.',
      { art: 'modul', laden: () => import('../module/doppelspalt-weg.js'), titel: 'Der Gangunterschied', text: 'Vergrößere den Winkel von 0° an. Bei welchen Werten von Δs : λ addieren sich die Wellen, wann löschen sie sich aus?' },
      'Ist der Schirm sehr weit entfernt, laufen die beiden Strahlen zum selben Punkt fast parallel. Im kleinen rechtwinkligen Dreieck an den Spalten ist der Gangunterschied $\\Delta s = d \\cdot \\sin\\alpha$.',
      { art: 'formel', tex: 'd \\cdot \\sin\\alpha_k = k \\cdot \\lambda \\qquad (k = 0, 1, 2, \\dots)', groessen: [['d', 'Abstand der Spaltmitten', 'm'], ['\\alpha_k', 'Winkel zum k-ten Maximum', '°'], ['k', 'Ordnung des Maximums', ''], ['\\lambda', 'Wellenlänge', 'm']], text: 'Für dunkle Stellen gilt $d \\cdot \\sin\\alpha = (k + \\frac12) \\cdot \\lambda$.' },
    ] },
    { titel: 'Wellenlänge messen', teile: [
      { art: 'bild', ...aufbau },
      'Den Winkel bestimmst du aus zwei Längen:',
      { art: 'formel', tex: '\\tan\\alpha_k = \\frac{a_k}{e}', groessen: [['a_k', 'Abstand des k-ten Maximums von der Mitte', 'm'], ['e', 'Abstand Spalt bis Schirm', 'm']] },
      { art: 'beispiel', aufgabe: 'Gitter mit 500 Strichen je mm, Schirm in 1,20 m. Das 1. Maximum liegt 41,0 cm neben der Mitte. Wie groß ist die Wellenlänge?', schritte: ['$d = \\frac{1\\,\\text{mm}}{500} = 2{,}00 \\cdot 10^{-6}\\,\\text{m}$', '$\\tan\\alpha_1 = \\frac{41{,}0}{120} = 0{,}3417$, also $\\alpha_1 = 18{,}86°$', '$\\lambda = \\frac{d \\sin\\alpha_1}{1} = 2{,}00 \\cdot 10^{-6}\\,\\text{m} \\cdot 0{,}3233 \\approx 647\\,\\text{nm}$'] },
      'Für bessere Ergebnisse misst du den Abstand der beiden Maxima gleicher Ordnung links und rechts und halbierst ihn. Ein schief stehender Schirm fällt dann weniger ins Gewicht.',
      { art: 'mehr', titel: 'Nur eA: Kleinwinkelnäherung', teile: [
        'Für kleine Winkel sind $\\sin\\alpha$, $\\tan\\alpha$ und $\\alpha$ (im Bogenmaß) fast gleich. Dann darfst du $\\sin\\alpha_k \\approx \\frac{a_k}{e}$ setzen:',
        { art: 'formel', tex: 'a_k \\approx \\frac{k \\cdot \\lambda \\cdot e}{d}', groessen: [['a_k', 'Lage des k-ten Maximums', 'm']], text: 'Die Maxima haben dann gleiche Abstände $\\frac{\\lambda e}{d}$.' },
        { art: 'tabelle', titel: 'Wie gut ist die Näherung?', kopf: ['α', 'sin α', 'tan α', 'Unterschied'], zeilen: [['3°', '0,0523', '0,0524', '0,1 %'], ['8°', '0,1392', '0,1405', '1 %'], ['19°', '0,3256', '0,3443', '6 %'], ['30°', '0,5000', '0,5774', '15 %']] },
        'Beim Doppelspalt mit $d$ um 0,25 mm sind die Winkel winzig, die Näherung ist sehr gut. Beim Gitter mit 500 Strichen je mm liegt schon das erste Maximum bei etwa 19°: Hier rechnest du mit Tangens und Sinus.',
      ] },
    ] },
    { titel: 'Das Gitter', teile: [
      'Ein **optisches Gitter** hat sehr viele Spalte oder Rillen in gleichen Abständen. Der Abstand heißt **Gitterkonstante** $d$. Bei $N$ Strichen je Millimeter ist $d = \\frac{1\\,\\text{mm}}{N}$.',
      'Die Maxima liegen an denselben Stellen wie beim Doppelspalt mit gleichem $d$: $d \\sin\\alpha_k = k\\lambda$. Weil aber sehr viele Wellen zusammenwirken, löschen sie sich schon dicht neben diesen Richtungen aus. Die Maxima werden **scharf und hell**, die Messung wird genauer.',
      { art: 'modul', laden: () => import('../module/doppelspalt-schirm.js'), titel: 'Schirmbild', text: 'Erhöhe die Zahl der Spalte von 2 auf 20. Ändere dann d und λ. Schalte zum Schluss auf weißes Licht.' },
      'Weil $\\sin\\alpha_k \\le 1$ ist, gibt es nur Ordnungen mit $k \\le \\frac{d}{\\lambda}$.',
      { art: 'irrtum', falsch: 'Je enger die Spalte, desto enger liegen auch die Maxima.', richtig: 'Umgekehrt: Kleineres $d$ braucht für denselben Gangunterschied einen größeren Winkel. Die Maxima rücken auseinander.' },
    ] },
    { titel: 'Weißes Licht wird zum Spektrum', teile: [
      'Weißes Licht enthält viele Wellenlängen. Die Bedingung $d \\sin\\alpha = k\\lambda$ liefert für jede einen anderen Winkel. Nur in der Mitte ($k = 0$) ist $\\Delta s = 0$ für alle Farben: Dort bleibt der Fleck weiß.',
      'Daneben entstehen **Spektren**. Violett liegt innen, Rot außen, denn die längere Welle braucht den größeren Winkel. Beim Prisma wird dagegen Rot am wenigsten abgelenkt. Das gilt auch für den Doppelspalt, dort sind die Farbstreifen nur breit und lichtschwach.',
      { art: 'mehr', titel: 'Wenn die Spalte selbst nicht ganz schmal sind', teile: [
        'Auch ein einzelner Spalt beugt Licht und erzeugt ein eigenes Muster mit einem breiten Mittelstreifen. Beim echten Doppelspalt oder Gitter sind die Maxima deshalb verschieden hell, und einzelne können ganz fehlen. Ihre Lage ändert sich nicht.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Wellenlänge eines Laserpointers mit dem Gitter', frage: 'Wie groß ist die Wellenlänge des Laserlichts?',
      material: ['Laser oder Laserpointer der Klasse 1 oder 2', 'optisches Gitter mit bekannter Strichzahl aus der Sammlung', 'Halterungen', 'weißer Schirm oder Wand', 'Maßband und Lineal'],
      sicherheit: 'Nie in den Strahl oder seine Reflexe blicken. Strahl waagerecht unter Augenhöhe führen und am Ende auffangen. Spiegelnde Gegenstände entfernen.',
      schritte: ['Stelle das Gitter senkrecht zum Strahl etwa 1 m vor die Wand.', 'Miss den Abstand e vom Gitter zur Wand.', 'Markiere alle sichtbaren Lichtpunkte.', 'Miss für k = 1 und, wenn vorhanden, k = 2 den Abstand zwischen linkem und rechtem Punkt und halbiere ihn.', 'Berechne λ für jede Ordnung und bilde den Mittelwert.'],
      beobachtung: 'Neben dem hellen Mittelpunkt liegen symmetrisch weitere Punkte, nach außen schwächer. Bei einem roten Pointer ergeben sich Werte um 630 bis 670 nm. Die Ordnungen stimmen meist auf wenige Prozent überein. Die Punkte sind nicht beliebig scharf, und ein leicht schiefes Gitter macht die beiden Seiten ungleich.',
      auswertung: ['Aus $\\tan\\alpha_k = \\frac{a_k}{e}$ folgt $\\alpha_k$, daraus $\\lambda = \\frac{d \\sin\\alpha_k}{k}$. Vergleiche mit der Angabe auf dem Typenschild.'] },
    { titel: 'Die CD als Gitter', frage: 'Welche Farben entstehen an den Rillen einer CD?',
      material: ['eine alte CD', 'eine weiße Lampe mit kleiner Leuchtfläche', 'weißes Papier mit einem kleinen Loch', 'ein abgedunkelter Raum'],
      sicherheit: 'Lenke kein Sonnenlicht und keinen Laser mit der CD in Augen.',
      schritte: ['Halte das Papier mit dem Loch vor die Lampe.', 'Lass das Lichtbündel senkrecht auf die CD fallen.', 'Fange das zurückgeworfene Licht auf der Rückseite des Papiers auf.'],
      beobachtung: 'Um das direkt zurückgeworfene weiße Licht liegen farbige Bögen, innen violett, außen rot. Sie sind blasser und unschärfer als Laserpunkte.',
      auswertung: ['Die Spuren der CD haben etwa 1,6 µm Abstand und wirken als Reflexionsgitter. Große Wellenlängen erscheinen unter großen Winkeln.'] },
  ],
  merken: [
    { titel: 'Beugung und Interferenz', text: 'Hinter engen Spalten breitet sich Licht aus und überlagert sich. Die Streifen belegen die Welleneigenschaft.' },
    { titel: 'Maxima', text: '$d \\sin\\alpha_k = k\\lambda$ für Doppelspalt und Gitter, Minima beim Doppelspalt bei $(k + \\frac12)\\lambda$.' },
    { titel: 'Winkel messen', text: '$\\tan\\alpha_k = \\frac{a_k}{e}$. Nur für kleine Winkel darfst du $\\sin\\alpha \\approx \\tan\\alpha$ setzen.' },
    { titel: 'Gitter', text: '$d = \\frac{1\\,\\text{mm}}{N}$. Viele Spalte geben scharfe, helle Maxima an denselben Stellen.' },
    { titel: 'Weißes Licht', text: 'Mitte weiß, daneben Spektren mit Violett innen und Rot außen.' },
  ],
  uebungen: [
    { id: 'muster', titel: 'Das Muster verstehen', text: 'Lage und Farbe der Maxima',
      leicht: [
        { frage: 'Welcher Gangunterschied herrscht beim 2. Maximum neben der Mitte?', richtig: '2 λ', falsch: ['λ', 'λ/2', '4 λ'] },
        { frage: 'Du ersetzt am selben Gitter rotes durch grünes Licht. Was passiert mit den Maxima?', richtig: 'Sie rücken zur Mitte.', falsch: ['Sie rücken nach außen.', 'Sie bleiben, wo sie waren.', 'Nur das mittlere verschiebt sich.'] },
        { frage: 'Weißes Licht trifft ein Gitter. Wie sieht das 0. Maximum aus?', richtig: 'weiß', falsch: ['rot', 'violett', 'dunkel'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Ein Gitter mit 200 Strichen je mm hat die Gitterkonstante {5} µm. Verglichen mit dem Doppelspalt sind seine Maxima {schärfer}.', dazu: ['2', '200', 'breiter'] },
        { art: 'reihenfolge', frage: 'Ordne die Farben im Spektrum 1. Ordnung von innen nach außen.', folge: ['violett', 'blau', 'grün', 'gelb', 'rot'] },
      ],
      mittel: [
        { frage: 'Der Schirm wird doppelt so weit weg gestellt. Was passiert bei kleinen Winkeln?', richtig: 'Die Abstände der Maxima auf dem Schirm verdoppeln sich.', falsch: ['Die Abstände der Maxima auf dem Schirm halbieren sich.', 'Die Winkel zu den Maxima verdoppeln sich.', 'Auf dem Schirm ändert sich gar nichts.'] },
        { frage: 'Du nimmst einen Doppelspalt mit kleinerem Spaltabstand. Wie ändert sich das Muster?', richtig: 'Die Streifen liegen weiter auseinander.', falsch: ['Die Streifen rücken enger zusammen.', 'Es entstehen doppelt so viele Streifen.', 'Die Farbe des Lichts verschiebt sich.'] },
        { frage: 'Beim Doppelspalt deckst du einen Spalt ab. Was geschieht an einer Stelle, die vorher dunkel war?', richtig: 'Sie wird heller.', falsch: ['Sie bleibt genauso dunkel.', 'Sie wird noch dunkler.', 'Sie wechselt die Farbe.'], erkl: 'Ohne die zweite Welle gibt es dort keine Auslöschung mehr.' },
        { frage: 'Warum misst man Wellenlängen lieber mit einem Gitter als mit einem Doppelspalt?', richtig: 'Die Maxima sind heller, schärfer und liegen meist weiter auseinander.', falsch: ['Nur am Gitter gilt die Formel d · sin α = k · λ.', 'Am Gitter braucht man kein kohärentes Licht.', 'Am Doppelspalt entstehen keine Maxima höherer Ordnung.'] },
        { art: 'zuordnen', frage: 'Was bedeutet welches Zeichen?', paare: [['d', 'Abstand benachbarter Spalte'], ['e', 'Abstand Spalt bis Schirm'], ['a', 'Abstand Maximum bis Mitte'], ['k', 'Ordnung']], dazu: ['Breite des Schirms'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Stelle eine Hypothese auf, wie sich der Streifenabstand beim Doppelspalt mit λ und d ändert, und beschreibe einen Versuch, mit dem du sie prüfst.', muster: 'Hypothese: Der Streifenabstand wächst mit λ und ist umgekehrt proportional zu d. Versuch: Laser, verschiedene Doppelspalte und Schirm in festem Abstand. Zuerst bei gleichem λ nur d ändern und den Abstand über mehrere Streifen messen, dann bei gleichem d rotes und grünes Licht vergleichen. Das Produkt aus Streifenabstand und d sollte bei festem λ und e konstant sein.', punkte: ['prüfbare Hypothese mit beiden Abhängigkeiten', 'nur eine Größe ändern', 'über mehrere Streifen messen', 'Auswertung, z. B. Produkt konstant'] },
        { art: 'offen', frage: 'Warum sind zwei einzelne Laser hinter den beiden Spalten kein Ersatz für einen Laser vor beiden Spalten?', muster: 'Zwei Laser haben keine feste Phasenbeziehung, ihre Frequenzen und Phasen schwanken unabhängig. Das Streifenmuster würde sich sehr schnell verschieben, das Auge sieht nur eine gleichmäßige Mittelung. Ein Laser vor beiden Spalten liefert kohärente Wellen.', punkte: ['keine feste Phasenbeziehung', 'Muster verschiebt sich ständig', 'gemeinsame Quelle sorgt für Kohärenz'] },
        { frage: 'Die ganze Anordnung wird unter Wasser gestellt, die Wellenlänge im Vakuum ist dieselbe. Was passiert mit den Maxima?', richtig: 'Sie rücken zusammen, weil die Wellenlänge im Wasser kleiner ist.', falsch: ['Sie rücken auseinander, weil Wasser das Licht stärker beugt.', 'Sie bleiben liegen, weil die Frequenz sich nicht ändert.', 'Sie verschwinden, weil Wasser die Kohärenz zerstört.'] },
        { frage: 'Überlappen sich beim Gitter die sichtbaren Spektren (400 nm bis 750 nm) der 1. und 2. Ordnung?', richtig: 'nein, denn 2 · 400 nm ist größer als 750 nm', falsch: ['ja, sie überlappen sich vollständig', 'ja, aber nur bei sehr feinen Gittern', 'nein, weil die 2. Ordnung nie auftritt'], erkl: 'Die 2. und 3. Ordnung überlappen dagegen: 3 · 400 nm = 1200 nm ist kleiner als 2 · 750 nm = 1500 nm.' },
      ] },
    { id: 'rechnen', titel: 'Rechnen am Gitter', text: 'Winkel, Abstände, Wellenlänge',
      leicht: [
        () => { const N = z.aus([100, 200, 250, 300, 500, 600]); const d = +(1000 / N).toFixed(4); return { art: 'zahl', frage: `Ein Gitter hat ${N} Striche je Millimeter. Wie groß ist die Gitterkonstante?`, sym: 'd', wert: d, einheit: 'µm', st: 2, fallen: [{ wert: 1 / N, hinweis: 'Das ist der Wert in mm. Rechne in µm um.' }, { wert: N, hinweis: 'Das ist die Strichzahl. Gesucht ist der Abstand.' }], weg: [`$d = \\frac{1\\,\\text{mm}}{${N}} = \\frac{1000\\,\\text{µm}}{${N}} ${Number.isInteger(1000 / N) ? '=' : '\\approx'} ${tz(d, 2)}\\,\\text{µm}$`] }; },
        () => { const d = z.aus([2, 4, 5]), l = z.aus([450, 550, 650]); const al = +grad(Math.asin(l / (d * 1000))).toFixed(2); return { art: 'zahl', frage: `Licht mit ${l} nm trifft auf ein Gitter mit d = ${d} µm. Unter welchem Winkel liegt das 1. Maximum?`, sym: '\\alpha_1', wert: al, einheit: '°', st: 1, tol: 0.01, fallen: [{ wert: +(l / (d * 1000)).toFixed(3), hinweis: 'Das ist erst der Sinus des Winkels.' }], weg: [`$\\sin\\alpha_1 = \\frac{\\lambda}{d} = \\frac{${l}\\,\\text{nm}}{${d * 1000}\\,\\text{nm}} = ${tz(l / (d * 1000), 4)}$`, `$\\alpha_1 \\approx ${tz(al, 1)}°$`] }; },
        { frage: 'Mit welcher Gleichung berechnest du den Winkel zum k-ten Maximum eines Gitters?', richtig: '$d \\cdot \\sin\\alpha = k \\cdot \\lambda$', falsch: ['$d \\cdot \\lambda = k \\cdot \\sin\\alpha$', '$k \\cdot \\sin\\alpha = d \\cdot \\lambda$', '$d \\cdot \\tan\\alpha = k \\cdot \\lambda$'], warum: { '$d \\cdot \\tan\\alpha = k \\cdot \\lambda$': 'Der Tangens gehört zu den Längen auf dem Schirm, der Gangunterschied zum Sinus.' } },
      ],
      mittel: [
        () => { const N = z.aus([300, 500, 600]), l = z.aus([532, 589, 635]), e = z.aus([0.8, 1, 1.5]); const d = 1e-3 / N, al = Math.asin((l * 1e-9) / d), a = +(e * Math.tan(al) * 100).toFixed(2); return { art: 'zahl', frage: `Gitter mit ${N} Strichen je mm, λ = ${l} nm, Schirm in ${de(e)} m. Wie weit liegt das 1. Maximum neben der Mitte?`, sym: 'a_1', wert: a, einheit: 'cm', st: 1, tol: 0.01, fallen: [{ wert: +((e * l * 1e-9) / d * 100).toFixed(2), hinweis: 'Hier ist der Winkel zu groß für die Kleinwinkelnäherung: erst α, dann den Tangens.' }].filter((f) => Math.abs(f.wert - a) > a * 0.012), weg: [`$d = \\frac{1\\,\\text{mm}}{${N}} \\approx ${tz(d * 1e6, 3)}\\,\\text{µm}$`, `$\\sin\\alpha_1 = \\frac{\\lambda}{d} \\approx ${tz((l * 1e-9) / d, 4)}$, $\\alpha_1 \\approx ${tz(grad(al), 2)}°$`, `$a_1 = e \\cdot \\tan\\alpha_1 \\approx ${tz(a, 1)}\\,\\text{cm}$`] }; },
        () => { const d = z.aus([0.2, 0.25, 0.5]), l = z.aus([500, 600, 650]), e = z.aus([2, 3, 4]); const a = +((l * 1e-9 * e) / (d * 1e-3) * 1000).toFixed(3); return { art: 'zahl', frage: `Doppelspalt mit d = ${de(d)} mm, Schirm in ${e} m, λ = ${l} nm. Wie groß ist der Abstand benachbarter heller Streifen nahe der Mitte?`, sym: '\\Delta a', wert: a, einheit: 'mm', st: 1, fallen: [{ wert: a / 2, hinweis: 'Von hell zu hell ändert sich der Gangunterschied um ein ganzes λ.' }], weg: [`Kleine Winkel: $\\Delta a = \\frac{\\lambda e}{d}$`, `$\\Delta a = \\frac{${l} \\cdot 10^{-9}\\,\\text{m} \\cdot ${e}\\,\\text{m}}{${tz(d)} \\cdot 10^{-3}\\,\\text{m}} = ${tz(a, 1)}\\,\\text{mm}$`] }; },
        { art: 'zahl', frage: 'Am Gitter mit d = 2,50 µm liegt das 2. Maximum unter 28,0°. Wie groß ist die Wellenlänge?', sym: '\\lambda', wert: 587, einheit: 'nm', st: 0, tol: 0.006, fallen: [{ wert: 1174, hinweis: 'Teile noch durch die Ordnung k = 2.' }], weg: ['$\\lambda = \\frac{d \\sin\\alpha_2}{2}$', '$\\lambda = \\frac{2500\\,\\text{nm} \\cdot 0{,}4695}{2} \\approx 587\\,\\text{nm}$'] },
      ],
      schwer: [
        () => { const N = z.aus([200, 300, 500, 600]), l = z.aus([450, 532, 650]); const q = 1e6 / (N * l), k = Math.floor(q); return { art: 'zahl', frage: `Gitter mit ${N} Strichen je mm, λ = ${l} nm. Wie viele helle Punkte kann man höchstens sehen (beide Seiten und Mitte, sehr breiter Schirm)?`, wert: 2 * k + 1, einheit: '', st: 0, tol: 0, fallen: [{ wert: k, hinweis: 'Zähle beide Seiten und die Mitte.' }, { wert: 2 * k, hinweis: 'Das mittlere Maximum fehlt.' }], weg: [`$\\sin\\alpha \\le 1$, also $k \\le \\frac{d}{\\lambda}$`, `$\\frac{d}{\\lambda} = \\frac{1\\,\\text{mm}}{${N} \\cdot ${l}\\,\\text{nm}} \\approx ${tz(q, 2)}$, größtes $k = ${k}$`, `Anzahl $= 2 \\cdot ${k} + 1 = ${2 * k + 1}$`] }; },
        { art: 'zahl', frage: 'Weißes Licht (400 nm bis 750 nm) trifft ein Gitter mit 300 Strichen je mm, der Schirm steht 2,00 m entfernt. Wie breit ist das Spektrum 1. Ordnung auf dem Schirm?', sym: 'b', wert: 22.0, einheit: 'cm', st: 1, tol: 0.015, fallen: [{ wert: 46.2, hinweis: 'Das ist nur der Abstand von der Mitte bis Rot. Zieh die Lage von Violett ab.' }, { wert: 21, hinweis: 'Rechne mit Sinus und Tangens statt mit der Näherung.' }], weg: ['$d = \\frac{1\\,\\text{mm}}{300} = 3{,}33\\,\\text{µm}$', '$\\sin\\alpha_{v} = 0{,}120$, $a_v = 2\\,\\text{m} \\cdot \\tan\\alpha_v \\approx 24{,}2\\,\\text{cm}$', '$\\sin\\alpha_{r} = 0{,}225$, $a_r \\approx 46{,}2\\,\\text{cm}$', '$b = a_r - a_v \\approx 22{,}0\\,\\text{cm}$'] },
        { art: 'offen', frage: 'Eine Messreihe an einem Gitter (d = 2,00 µm) ergab: k = 1 bei 18,9°, k = 2 bei 40,3°, k = 3 bei 76,0°. Werte aus und beurteile die Genauigkeit.', muster: 'λ = d·sin α / k liefert 648 nm, 647 nm und 647 nm, Mittelwert etwa 647 nm. Die Werte stimmen sehr gut überein. Bei großen Winkeln ändert sich der Sinus nur noch wenig mit α, ein Winkelfehler wirkt dort weniger auf λ. Dafür ist der Punkt lichtschwach und auf dem Schirm weit außen und verzerrt, was die Winkelmessung erschwert.', punkte: ['λ für jede Ordnung berechnen', 'Mittelwert etwa 647 nm', 'Übereinstimmung beurteilen', 'Fehlerquellen nennen'] },
      ] },
  ],
};
