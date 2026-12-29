import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const mu0 = 4e-7 * Math.PI;
const F = 'font-family="Inter, system-ui, sans-serif"';
// Gerader Leiter von vorn gesehen (Strom kommt heraus) mit Feldlinienkreisen gegen den Uhrzeigersinn
const leiter = (() => {
  let s = '';
  for (const r of [32, 58, 90]) s += `<circle cx="120" cy="110" r="${r}" fill="none" stroke="var(--z-tuerkis)" stroke-width="2"/><polygon points="${120 - 8},${110 - r} ${120 + 5},${110 - r - 7} ${120 + 5},${110 - r + 7}" fill="var(--z-tuerkis)"/>`;
  return `<svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg">${s}<circle cx="120" cy="110" r="13" fill="var(--flaeche)" stroke="var(--z-orange)" stroke-width="4"/><circle cx="120" cy="110" r="4" fill="var(--z-orange)"/><text x="139" y="115" font-size="16" font-weight="700" fill="var(--z-orange)" ${F}>I</text><text x="190" y="42" font-size="16" font-weight="700" fill="var(--z-tuerkis)" ${F}>B</text></svg>`;
})();
// Erdfeld in Deutschland: Zerlegung in Komponenten
const erde = `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="40" x2="270" y2="40" stroke="var(--linie-stark)" stroke-width="2"/><g stroke="var(--z-tuerkis)" stroke-width="3" fill="none"><path d="M60 40 L124 40"/><path d="M60 40 L60 186" /><path d="M60 40 L129 185" stroke-width="5"/></g><g fill="var(--z-tuerkis)"><polygon points="134,40 121,33 121,47"/><polygon points="60,196 53,183 67,183"/><polygon points="134,196 134.7,181.2 122.1,187.2"/></g><path d="M134 40 L134 196 L60 196" stroke="var(--grau)" stroke-width="1.5" stroke-dasharray="5 5" fill="none"/><path d="M95 40 A35 35 0 0 1 74 72" stroke="var(--text)" stroke-width="2" fill="none"/><g font-size="15" font-weight="700" fill="var(--text)" ${F}><text x="92" y="68">i</text><text x="142" y="32">B horizontal</text><text x="68" y="214">B vertikal</text><text x="142" y="150">B gesamt</text><text x="200" y="62" font-weight="400">nach Norden</text></g></svg>`;

export default {
  einstieg: 'Eine Kompassnadel zeigt nach Norden. Hältst du sie neben ein Kabel, durch das ein starker Gleichstrom fließt, dreht sie sich plötzlich weg.',
  abschnitte: [
    { titel: 'Woher Magnetfelder kommen', teile: [
      'Ein **magnetisches Feld** besteht um Dauermagnete und um bewegte Ladungen, also um jeden stromdurchflossenen Leiter. Man weist es mit Kompassnadeln, Eisenfeilspänen oder einer Messsonde nach.',
      'Die **Feldlinien** zeigen die Richtung, in die der Nordpol einer kleinen Kompassnadel weist. Außerhalb eines Magneten laufen sie vom Nord- zum Südpol, im Inneren zurück. Sie sind immer geschlossen, denn es gibt keine einzelnen magnetischen Ladungen.',
      'Hans Christian Oersted entdeckte 1820, dass ein Strom eine Kompassnadel ablenkt. Um einen geraden Leiter sind die Feldlinien konzentrische Kreise.',
      { art: 'bild', svg: leiter, alt: 'Ein Leiter zeigt aus dem Bild heraus. Kreisförmige Feldlinien laufen gegen den Uhrzeigersinn um ihn.', breit: 280, unterschrift: 'Der Punkt heißt: Der Strom kommt dir entgegen. Ein Kreuz hieße: Er fließt von dir weg.' },
      { art: 'merke', titel: 'Rechte-Faust-Regel', text: 'Zeigt der Daumen der rechten Hand in die technische Stromrichtung (von plus nach minus), geben die gekrümmten Finger die Richtung der Feldlinien an.' },
      'Wickelt man den Draht zu einer **Spule**, addieren sich die Felder der Windungen. Innen entsteht ein starkes, fast **homogenes** Feld, außen gleicht das Feld dem eines Stabmagneten. Für die Spule zeigen die gekrümmten Finger der rechten Hand in Stromrichtung, der Daumen zeigt zum Nordpol. Ein Eisenkern verstärkt das Feld sehr.',
      { art: 'modul', laden: () => import('../module/b-feld-spule.js'), titel: 'Feld einer Spule', text: 'Verändere Stromstärke, Windungszahl und Länge und lies die Flussdichte ab. Kehre dann den Strom um.' },
      { art: 'mehr', titel: 'Wie gut ist das Modell?', teile: [
        'Ein exakt homogenes Feld gibt es nicht. In der Mitte einer langen Spule ist die Näherung sehr gut, an den Enden sinkt die Feldstärke ungefähr auf die Hälfte. Außen ist das Feld schwach, aber nicht null. Zwei dünne Spulen im Abstand ihres Radius, ein **Helmholtzspulenpaar**, erzeugen in der Mitte ein sehr gleichmäßiges und gut zugängliches Feld.',
      ] },
    ] },
    { titel: 'Kraft auf einen Leiter und magnetische Flussdichte', teile: [
      'Hängt ein stromdurchflossener Leiter quer in einem Magnetfeld, wird er zur Seite gedrückt. Auf diesem **elektromotorischen Prinzip** beruht der Elektromotor. Im **Schaukelversuch** hängt ein gerades Leiterstück an zwei biegsamen Zuleitungen zwischen den Polen.',
      { art: 'merke', titel: 'UVW-Regel (rechte Hand)', text: 'Daumen: Ursache, die Stromrichtung. Zeigefinger: Vermittlung, das Magnetfeld von Nord nach Süd. Mittelfinger: Wirkung, die Kraft. Die drei Finger stehen rechtwinklig zueinander.' },
      { art: 'modul', laden: () => import('../module/b-feld-schaukel.js'), titel: 'Leiterschaukel', text: 'Sage vor jedem Umpolen mit der UVW-Regel voraus, wohin die Stange schwingt: erst den Strom umkehren, dann die Magnetpole, dann beides.' },
      'Die Kraft ist proportional zur Stromstärke $I$ und zur Länge $l$ des Leiterstücks im Feld. Deshalb eignet sich $\\frac{F}{I \\cdot l}$ als Maß für die Stärke des Feldes: die **magnetische Flussdichte** $B$.',
      { art: 'formel', tex: 'B = \\frac{F}{I \\cdot l} \\qquad (\\vec I \\perp \\vec B)', groessen: [['B', 'magnetische Flussdichte', 'T (Tesla)'], ['F', 'Kraft auf den Leiter', 'N'], ['I', 'Stromstärke', 'A'], ['l', 'Länge des Leiters im Feld', 'm']], text: '$1\\,\\text{T} = 1\\,\\frac{\\text{N}}{\\text{A}\\,\\text{m}}$. $\\vec B$ zeigt in Richtung der Feldlinien, und $\\vec F$ steht senkrecht auf dem Leiter und auf $\\vec B$.' },
      'Verläuft der Leiter **parallel** zum Feld, wirkt keine Kraft. Liegt er schräg, zählt nur der Anteil des Feldes, der senkrecht zum Leiter steht.',
      { art: 'tabelle', titel: 'Größenordnungen', kopf: ['Feld', 'Flussdichte etwa'], zeilen: [['Erdfeld in Deutschland', '50 µT'], ['Kühlschrankmagnet, an der Oberfläche', 'einige mT'], ['starker Neodymmagnet, an der Oberfläche', 'um 0,5 T'], ['Kernspintomograf', '1,5 bis 3 T']] },
      { art: 'mehr', titel: 'Nur eA: Flussdichte einer langen Spule', teile: [
        'Für eine lange, schlanke Spule gilt im Inneren:',
        { art: 'formel', tex: 'B = \\mu_0 \\cdot \\mu_r \\cdot \\frac{N \\cdot I}{l}', groessen: [['\\mu_0', 'magnetische Feldkonstante, 1,2566·10⁻⁶', 'Vs/(Am)'], ['\\mu_r', 'Permeabilitätszahl des Kerns (Luft praktisch 1)', ''], ['N', 'Windungszahl', ''], ['l', 'Länge der Spule', 'm']] },
        'Der Durchmesser der Spule kommt nicht vor, solange sie viel länger als dick ist. Bei Eisen ist $\\mu_r$ sehr groß, hängt aber von der Sorte und der Stromstärke ab. Außerdem sättigt Eisen: Mehr als etwa 2 T liefert es auch bei größerem Strom kaum. Die Simulation rechnet mit dem Beispielwert 500 und bricht bei 1,8 T ab.',
        'Für den geraden Leiter gilt im Abstand $r$: $B = \\frac{\\mu_0 I}{2\\pi r}$.',
      ] },
    ] },
    { titel: 'Energie im Magnetfeld', teile: [
      'Um das Feld einer Spule aufzubauen, muss die Quelle Arbeit verrichten. Diese Energie steckt im **Magnetfeld**. Schaltet man den Strom ab, wird sie wieder frei: Am Schalter springt ein Funke, oder eine parallele Glimmlampe blitzt auf, obwohl die Batterie zu schwach dafür wäre.',
      { art: 'mehr', titel: 'Wie viel Energie ist das?', teile: [
        'Für eine Spule mit der **Induktivität** $L$, die du beim Induktionsgesetz genauer kennenlernst, gilt $W = \\frac12 L I^2$. Das entspricht beim Kondensator $W = \\frac12 C U^2$.',
      ] },
    ] },
    { titel: 'Das Magnetfeld der Erde', teile: [
      'Die Erde ist selbst von einem Magnetfeld umgeben. Es entsteht durch Ströme im flüssigen Eisen des äußeren Erdkerns. Nahe dem geografischen Nordpol liegt ein magnetischer **Südpol**, deshalb zeigt der Nordpol der Kompassnadel dorthin.',
      'Die Feldlinien verlaufen bei uns schräg in den Boden. Man zerlegt die Flussdichte in eine **Horizontalkomponente** (etwa 20 µT) und eine **Vertikalkomponente** (etwa 45 µT). Ein gewöhnlicher Kompass reagiert nur auf die Horizontalkomponente. Der Winkel zur Waagerechten heißt **Inklination** und beträgt in Deutschland rund 64° bis 70°.',
      { art: 'bild', svg: erde, alt: 'Der Feldvektor zeigt schräg nach Norden unten. Er ist in einen waagerechten und einen größeren senkrechten Anteil zerlegt. Der Winkel zur Waagerechten ist i.', breit: 340 },
      'Das Erdfeld wirkt als Schutzschild: Es lenkt viele geladene Teilchen des Sonnenwinds und der kosmischen Strahlung ab. In Polnähe dringen einige entlang der Feldlinien in die Atmosphäre ein und erzeugen Polarlichter. Ohne diesen Schutz und ohne die Atmosphäre wäre die Strahlenbelastung am Boden höher, und der Sonnenwind könnte die Atmosphäre nach und nach abtragen. Das Feld gehört damit zu den Bedingungen, die Leben an Land begünstigen.',
      { art: 'mehr', titel: 'Nur eA: Horizontalkomponente bestimmen', teile: [
        'Stelle eine Kompassnadel in die Mitte eines Helmholtzspulenpaars oder einer kurzen Spule. Die Spulenachse liegt waagerecht in Ost-West-Richtung. Ohne Strom zeigt die Nadel nach Norden. Mit Strom addiert sich das Spulenfeld $B_S$ senkrecht zum Erdfeld, und die Nadel dreht sich um den Winkel $\\alpha$:',
        { art: 'formel', tex: '\\tan\\alpha = \\frac{B_S}{B_h} \\quad\\Rightarrow\\quad B_h = \\frac{B_S}{\\tan\\alpha}' },
        'Misst man $\\alpha$ für mehrere Stromstärken und trägt $\\tan\\alpha$ über $B_S$ auf, ist die Steigung der Geraden $1/B_h$. Statt der Nadel kann auch der Magnetfeldsensor eines Smartphones mit einer Mess-App dienen.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Oersted-Versuch', frage: 'Wie dreht sich eine Kompassnadel neben einem Strom?',
      material: ['Netzgerät mit Strombegrenzung', 'ein langer gerader Draht', 'Kompass', 'zwei Stative oder Bücher als Halter'],
      sicherheit: 'Nur Kleinspannung verwenden, Strom auf wenige Ampere begrenzen und nur kurz einschalten. Der Draht wird heiß.',
      schritte: ['Richte den Draht in Nord-Süd-Richtung aus, parallel zur ruhenden Nadel.', 'Lege den Kompass unter den Draht und schalte kurz ein.', 'Polt das Netzgerät um und wiederhole.', 'Halte den Kompass über den Draht.'],
      beobachtung: 'Die Nadel dreht sich, aber nicht ganz quer zum Draht. Beim Umpolen dreht sie zur anderen Seite, ebenso wenn der Kompass über statt unter dem Draht liegt.',
      auswertung: ['Der Strom erzeugt ein Feld, dessen Linien den Draht umkreisen. Die Nadel stellt sich in die Summe aus diesem Feld und der Horizontalkomponente des Erdfeldes ein, deshalb erreicht sie keine 90°.'] },
    { titel: 'Schaukelversuch', frage: 'In welche Richtung wirkt die Kraft auf den Leiter?',
      material: ['Hufeisenmagnet', 'Leiterschaukel aus der Schulsammlung', 'Netzgerät', 'Kabel'],
      sicherheit: 'Strom nur kurz einschalten. Starke Magnete von Herzschrittmachern und Datenträgern fernhalten.',
      schritte: ['Hänge die Schaukel so auf, dass das untere Leiterstück zwischen den Polen liegt.', 'Bestimme Stromrichtung und Feldrichtung und sage die Bewegung voraus.', 'Schalte ein. Polt dann erst den Strom um, dann drehe den Magneten.', 'Erhöhe die Stromstärke.'],
      beobachtung: 'Die Schaukel wird quer zum Leiter und quer zum Feld ausgelenkt. Umpolen oder Drehen des Magneten kehrt die Richtung um, beides zusammen nicht. Bei größerem Strom ist der Ausschlag größer.',
      auswertung: ['Die Richtungen folgen der UVW-Regel. Die Kraft wächst mit der Stromstärke.'] },
  ],
  merken: [
    { titel: 'Ursprung', text: 'Magnetfelder entstehen um Dauermagnete und um bewegte Ladungen. Feldlinien sind geschlossen.' },
    { titel: 'Leiter und Spule', text: 'Um den geraden Leiter Kreise, in der Spule ein fast homogenes Feld. Richtung mit der rechten Faust.' },
    { titel: 'Flussdichte', text: '$B = F/(I \\cdot l)$ für Leiter quer zum Feld, Einheit Tesla.' },
    { titel: 'Kraftrichtung', text: 'UVW-Regel: Strom, Feld und Kraft stehen paarweise wie drei Finger der rechten Hand.' },
    { titel: 'Erdfeld', text: 'Horizontal- und Vertikalkomponente. Es schützt vor geladenen Teilchen aus dem All.' },
  ],
  uebungen: [
    { id: 'felder', titel: 'Feldformen und Richtungen', text: 'Feldlinien, rechte Hand, Erdfeld',
      leicht: [
        { frage: 'Wie sehen die Feldlinien um einen geraden stromdurchflossenen Leiter aus?', richtig: 'konzentrische Kreise um den Leiter', falsch: ['Strahlen vom Leiter weg', 'Geraden parallel zum Leiter'] },
        { frage: 'Wo ist das Feld einer langen Spule fast homogen?', richtig: 'im Inneren', falsch: ['neben der Spule', 'an den Enden'] },
        { frage: 'Was liegt nahe dem geografischen Nordpol der Erde?', richtig: 'ein magnetischer Südpol', falsch: ['ein magnetischer Nordpol', 'gar kein Pol'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Außerhalb eines Magneten laufen die Feldlinien vom {Nordpol} zum {Südpol}. Sie sind immer {geschlossen}.', dazu: ['offen'] },
        { frage: 'Was verstärkt das Feld einer Spule?', richtig: ['größere Stromstärke', 'mehr Windungen bei gleicher Länge', 'ein Eisenkern'], falsch: ['eine längere Spule bei gleicher Windungszahl'] },
        { art: 'sortieren', frage: 'Entsteht ein Magnetfeld?', gruppen: { ja: ['Dauermagnet', 'Draht mit Gleichstrom', 'bewegte Elektronen im Vakuum'], nein: ['ruhende geladene Kugel', 'abgeschaltete Spule ohne Eisenkern'] } },
      ],
      mittel: [
        { frage: 'Welche Richtung haben die Feldlinien im Bild direkt über dem Leiter?', bild: { svg: leiter, alt: 'Leiter mit Strom aus dem Bild heraus und kreisförmigen Feldlinien mit Pfeilen.', breit: 260 }, richtig: 'nach links', falsch: ['nach rechts', 'aus dem Bild heraus'] },
        { frage: 'Der Strom in einem senkrechten Draht fließt nach oben. Du schaust von oben darauf. Wie laufen die Feldlinien?', richtig: 'gegen den Uhrzeigersinn', falsch: ['im Uhrzeigersinn', 'nach außen'] },
        { frage: 'Nordpol oben, Südpol unten, der Strom fließt auf dich zu. Wohin wirkt die Kraft auf den Leiter?', richtig: 'nach rechts', falsch: ['nach links', 'nach oben', 'nach unten'], tipp: 'Daumen zu dir, Zeigefinger nach unten.' },
        { frage: 'Ein Leiter liegt genau parallel zu den Feldlinien. Wie groß ist die Kraft auf ihn?', richtig: 'null', falsch: ['B · I · l', 'die Hälfte von B · I · l'] },
        { frage: 'Im Schaukelversuch werden Strom und Magnetpole gleichzeitig umgekehrt. Was passiert?', richtig: 'Die Auslenkung bleibt in derselben Richtung.', falsch: ['Die Auslenkung kehrt sich um.', 'Die Schaukel bleibt in Ruhe.'] },
        { frage: 'Warum dreht sich eine gewöhnliche Kompassnadel nicht nach unten, obwohl das Erdfeld schräg in den Boden zeigt?', richtig: 'Sie ist so gelagert, dass sie sich nur waagerecht drehen kann.', falsch: ['Die Vertikalkomponente des Erdfeldes ist in Deutschland praktisch null.', 'Die Vertikalkomponente wirkt nur auf Eisen, nicht auf einen Dauermagneten.'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Zwei parallele Drähte führen Strom in dieselbe Richtung. Ziehen sie sich an oder stoßen sie sich ab? Begründe mit Feld und UVW-Regel.', muster: 'Sie ziehen sich an. Draht 1 erzeugt am Ort von Draht 2 ein Feld, das quer zu Draht 2 steht. Die UVW-Regel für den Strom in Draht 2 in diesem Feld ergibt eine Kraft zu Draht 1 hin. Umgekehrt ebenso.', punkte: ['Anziehung', 'Feld des einen am Ort des anderen', 'UVW-Regel zeigt zum anderen Draht'] },
        { frage: 'Eine Kompassnadel liegt in einer Spule, deren Achse in Ost-West-Richtung zeigt. Das Spulenfeld ist genauso groß wie die Horizontalkomponente. Um welchen Winkel dreht sich die Nadel aus der Nordrichtung?', richtig: '45°', falsch: ['90°', '30°', '60°'], weg: ['$\\tan\\alpha = B_S / B_h = 1$'] },
        { art: 'offen', frage: 'Vergleiche das Modell des homogenen Feldes einer Spule mit der Wirklichkeit.', muster: 'Im Modell verlaufen innen parallele Linien mit gleichem Abstand und außen ist kein Feld. Wirklich ist das Feld nur in der Mitte einer langen Spule nahezu gleichmäßig. An den Enden laufen die Linien auseinander und das Feld ist etwa halb so stark. Außen gibt es ein schwaches Feld, die Linien schließen sich.', punkte: ['nur in der Mitte gut', 'an den Enden schwächer', 'außen nicht null, Linien geschlossen'] },
        { frage: 'Warum sind Polarlichter vor allem in Polnähe zu sehen?', richtig: 'Dort laufen die Feldlinien steil zur Erde und führen geladene Teilchen in die Atmosphäre.', falsch: ['Nur dort ist es kalt genug, damit die Luft in großer Höhe von selbst zu leuchten beginnt.', 'Dort gibt es kein Magnetfeld, deshalb treffen alle Teilchen des Sonnenwinds ungehindert ein.'] },
        { art: 'offen', frage: 'Begründe, welche Bedeutung das Erdmagnetfeld für das Leben auf der Erde hat. Nenne auch eine Grenze dieses Schutzes.', muster: 'Es lenkt viele geladene Teilchen des Sonnenwinds und der kosmischen Strahlung ab und schützt so auch die Atmosphäre. Das verringert die Strahlung, die Lebewesen schadet. Grenzen: Sehr energiereiche Teilchen kommen trotzdem durch, an den Polen dringen Teilchen ein, und gegen elektromagnetische Strahlung wie UV hilft es nicht.', punkte: ['lenkt geladene Teilchen ab', 'schützt Lebewesen und Atmosphäre', 'eine Grenze genannt'] },
        { frage: 'Eine Spule wird auf die doppelte Länge auseinandergezogen, N und I bleiben. Wie ändert sich B innen näherungsweise, solange sie lang bleibt?', richtig: 'B halbiert sich.', falsch: ['B verdoppelt sich.', 'B bleibt gleich.'] },
      ] },
    { id: 'kraft', titel: 'Flussdichte berechnen', text: 'Rechnen mit F = B·I·l',
      leicht: [
        () => { const B = z.aus([50, 80, 100, 200, 300]), I = z.ganz(2, 9), l = z.aus([4, 5, 10, 20]); const f = (B * I * l) / 100; return { art: 'zahl', frage: `Ein ${l} cm langes Leiterstück liegt quer in einem Feld von ${B} mT und führt ${I} A. Wie groß ist die Kraft in mN?`, gegeben: [['B', `${B} mT`], ['I', `${I} A`], ['l', `${l} cm`]], sym: 'F', wert: f, einheit: 'mN', st: 1, fallen: [{ wert: f * 100, hinweis: 'Die Länge in Meter umrechnen.' }], weg: ['$F = B I l$', `$F = ${tz(B / 1000)}\\,\\text{T} \\cdot ${I}\\,\\text{A} \\cdot ${tz(l / 100)}\\,\\text{m} = ${tz(f / 1000, 4)}\\,\\text{N}$`] }; },
        { frage: 'Welche Einheit ist gleich 1 Tesla?', richtig: 'N/(A·m)', falsch: ['N·A·m', 'A·m/N', 'N/C'] },
        { frage: 'Die Stromstärke im Leiter wird verdreifacht. Was passiert mit F und mit B?', richtig: 'F verdreifacht sich, B bleibt.', falsch: ['F und B verdreifachen sich.', 'B wird ein Drittel, F bleibt.'], erkl: 'B beschreibt das Feld des Magneten, nicht den Probeleiter.' },
      ],
      mittel: [
        () => { const F1 = z.aus([12, 18, 24, 36]), I = z.aus([2, 3, 4, 6]), l = z.aus([4, 5, 8]); const B = F1 / (I * l / 100); return { art: 'zahl', frage: `Auf ein ${l} cm langes Leiterstück wirkt bei ${I} A die Kraft ${F1} mN. Wie groß ist die Flussdichte in mT?`, sym: 'B', wert: B, einheit: 'mT', st: 1, fallen: [{ wert: B / 100, hinweis: 'Die Länge in Meter einsetzen.' }, { wert: (F1 * I * l) / 100, hinweis: 'B = F / (I·l).' }], weg: ['$B = \\frac{F}{I l}$', `$B = \\frac{${tz(F1 / 1000)}\\,\\text{N}}{${I}\\,\\text{A} \\cdot ${tz(l / 100)}\\,\\text{m}} = ${tz(B / 1000, 4)}\\,\\text{T}$`] }; },
        () => { const B = z.aus([50, 100, 200]), l = z.aus([5, 10]), F1 = z.aus([20, 30, 40, 60]); const I = F1 / ((B * l) / 100); return { art: 'zahl', frage: `Eine Leiterschaukel (${l} cm im Feld, B = ${B} mT) soll mit ${F1} mN ausgelenkt werden. Welche Stromstärke ist nötig?`, sym: 'I', wert: I, einheit: 'A', st: 2, fallen: [{ wert: I / 100, hinweis: 'Die Länge in Meter einsetzen.' }], weg: ['$I = \\frac{F}{B l}$', `$I = \\frac{${tz(F1 / 1000)}\\,\\text{N}}{${tz(B / 1000)}\\,\\text{T} \\cdot ${tz(l / 100)}\\,\\text{m}} = ${tz(I, 2)}\\,\\text{A}$`] }; },
        { art: 'offen', frage: 'Beschreibe, wie du mit Schaukel, Kraftmesser und Strommesser die Flussdichte eines Magneten bestimmst.', muster: 'Ich hänge den Leiter an einen empfindlichen Kraftmesser quer ins Feld, messe die Kraft für mehrere Stromstärken und die Länge im Feld. Die Gewichtskraft ziehe ich ab. Im F-I-Diagramm ist die Steigung B·l, also B = Steigung / l.', punkte: ['Leiter quer zum Feld', 'F für mehrere I messen', 'B = F/(I·l) oder aus der Steigung'] },
      ],
      schwer: [
        () => { const m = z.aus([2, 4, 5]), l = z.aus([5, 8, 10]), B = z.aus([100, 150, 200]); const I = (m / 1000) * 9.81 / ((B / 1000) * (l / 100)); return { art: 'zahl', frage: `Ein waagerechter Stab (${m} g) soll in einem waagerechten Feld von ${B} mT schweben. ${l} cm des Stabes liegen quer im Feld. Welche Stromstärke ist nötig?`, sym: 'I', wert: I, einheit: 'A', st: 2, fallen: [{ wert: I / 9.81, hinweis: 'Die Kraft muss die Gewichtskraft m·g ausgleichen, nicht die Masse.' }], weg: ['Schweben: $B I l = m g$', `$I = \\frac{${tz(m / 1000)} \\cdot 9{,}81}{${tz(B / 1000)} \\cdot ${tz(l / 100)}}\\,\\text{A} = ${tz(I, 2)}\\,\\text{A}$`] }; },
        () => { const N = z.aus([200, 500, 800, 1000]), l = z.aus([20, 40, 50]), I = z.aus([1, 2, 5]); const B = (mu0 * N * I) / (l / 100) * 1000; return { art: 'zahl', frage: `Nur eA: Eine lange Luftspule hat ${de(N)} Windungen auf ${l} cm und führt ${I} A. Wie groß ist B im Inneren in mT?`, sym: 'B', wert: B, einheit: 'mT', st: 2, fallen: [{ wert: B / 100, hinweis: 'Die Länge in Meter einsetzen.' }], weg: ['$B = \\mu_0 \\frac{N I}{l}$', `$B = 1{,}2566 \\cdot 10^{-6} \\cdot \\frac{${N} \\cdot ${I}}{${tz(l / 100)}}\\,\\text{T} = ${tz(B, 2)}\\,\\text{mT}$`] }; },
        () => { const Bs = z.aus([10, 15, 25, 30, 35]), a = Math.round((Math.atan(Bs / 20) * 180) / Math.PI); const Bh = Bs / Math.tan((a * Math.PI) / 180); return { art: 'zahl', frage: `Nur eA: Bei einem Spulenfeld von ${Bs} µT quer zum Erdfeld dreht sich eine Nadel um ${a}°. Welche Horizontalkomponente folgt daraus (in µT)?`, sym: 'B_h', wert: Bh, einheit: 'µT', st: 1, fallen: [{ wert: Bs * Math.tan((a * Math.PI) / 180), hinweis: 'tan α = B_S / B_h.' }], weg: ['$B_h = \\frac{B_S}{\\tan\\alpha}$', `$B_h = \\frac{${Bs}}{\\tan ${a}^\\circ}\\,\\mu\\text{T} = ${tz(Bh, 1)}\\,\\mu\\text{T}$`] }; },
      ] },
  ],
};
