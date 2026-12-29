import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';
const f = (frage, richtig, falsch, erkl) => ({ frage, richtig, falsch: falsch.map((x) => x[0]), warum: Object.fromEntries(falsch.filter((x) => x[1])), ...(erkl ? { erkl } : {}) });
const G = 6.6743e-11;
const svg = (b, h, inhalt) => `<svg viewBox="0 0 ${b} ${h}" font-family="Inter, system-ui, sans-serif" font-size="13" fill="var(--text)">${inhalt}</svg>`;
const pfeil = (x1, y1, x2, y2, farbe) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${(x2 - 8 * Math.cos(a + d)).toFixed(1)},${(y2 - 8 * Math.sin(a + d)).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${farbe}" stroke-width="2"/><polygon fill="${farbe}" points="${x2},${y2} ${p(0.45)} ${p(-0.45)}"/>`; };
const felder = svg(360, 210,
  Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a), x = 95, y = 95; return pfeil(x + 85 * c, y + 85 * s, x + 24 * c, y + 24 * s, 'var(--z-rot)'); }).join('') +
  [40, 62].map((r) => `<circle cx="95" cy="95" r="${r}" fill="none" stroke="var(--z-violett)" stroke-width="1.5" stroke-dasharray="5 4"/>`).join('') +
  '<circle cx="95" cy="95" r="22" fill="var(--z-blau)"/>' +
  [215, 245, 275, 305, 335].map((x) => pfeil(x, 20, x, 162, 'var(--z-rot)')).join('') +
  [55, 92, 129].map((y) => `<line x1="200" y1="${y}" x2="350" y2="${y}" stroke="var(--z-violett)" stroke-width="1.5" stroke-dasharray="5 4"/>`).join('') +
  '<rect x="200" y="164" width="150" height="10" fill="var(--z-braun)"/>' +
  '<text x="95" y="200" text-anchor="middle">radialsymmetrisch</text><text x="275" y="200" text-anchor="middle">homogen</text>');

export default {
  einstieg: 'Der Mond kreist seit Milliarden Jahren um die Erde, ein Apfel fällt vom Baum. Newton erkannte, dass hinter beidem dieselbe Kraft steckt.',
  abschnitte: [
    { titel: 'Das Gravitationsgesetz', teile: [
      'Alle Körper ziehen sich allein wegen ihrer Masse an. Diese Anziehung heißt **Gravitation**. Zwischen zwei Personen ist sie unmessbar klein, weil ihre Massen klein sind. Bei Himmelskörpern bestimmt sie alle Bewegungen.',
      { art: 'formel', tex: 'F_G = \\gamma \\cdot \\frac{m_1 \\cdot m_2}{r^2}', groessen: [['F_G', 'Gravitationskraft', 'N'], ['\\gamma', 'Gravitationskonstante, 6,6743 · 10⁻¹¹', 'N·m²/kg²'], ['m_1, m_2', 'Massen der Körper', 'kg'], ['r', 'Abstand der Mittelpunkte', 'm']] },
      'Beide Körper ziehen gleich stark aneinander, in entgegengesetzte Richtungen (Wechselwirkungsgesetz). Bei Kugeln darf man sich die Masse im Mittelpunkt vereinigt denken. Deshalb ist $r$ der Abstand der **Mittelpunkte**, nicht der Oberflächen. Bei doppeltem Abstand ist die Kraft nur noch ein Viertel.',
      { art: 'modul', laden: () => import('../module/gravitation-kraft.js'), titel: 'Zwei Massen', text: 'Ändere Abstand und Massen. Was passiert mit der Kraft, wenn du den Abstand halbierst, und was, wenn du beide Massen verdoppelst? Die Pfeile sind nicht maßstäblich, lies die Zahlen ab.' },
      'Die Konstante $\\gamma$ hat Henry Cavendish 1798 erstmals im Labor zugänglich gemacht. Mit einer Drehwaage maß er, wie stark sich Bleikugeln anziehen, und bestimmte damit die Dichte der Erde.',
      { art: 'irrtum', falsch: 'Die Erde zieht den Mond stärker an als der Mond die Erde.', richtig: 'Beide Kräfte sind gleich groß. Der Mond wird nur stärker beschleunigt, weil seine Masse kleiner ist.' },
    ] },
    { titel: 'Das Gravitationsfeld', teile: [
      'Um jede Masse gibt es ein **Gravitationsfeld**: Ein anderer Körper erfährt darin an jedem Ort eine Kraft. **Feldlinien** zeigen die Richtung dieser Kraft. Wo sie dicht liegen, ist das Feld stark. Linien, längs derer man ohne Arbeit gegen die Gravitation einen Körper verschieben kann, heißen **Äquipotenziallinien**. Sie stehen senkrecht auf den Feldlinien.',
      { art: 'bild', svg: felder, alt: 'Links Feldlinien, die von allen Seiten auf eine Kugel zulaufen, mit kreisförmigen Äquipotenziallinien. Rechts parallele Feldlinien nach unten mit waagerechten Äquipotenziallinien.', unterschrift: 'Feldlinien (rot) und Äquipotenziallinien (violett, gestrichelt). Rechts ein kleiner Ausschnitt dicht über dem Boden.' },
      'Um eine Kugel ist das Feld **radialsymmetrisch**: Alle Linien laufen auf den Mittelpunkt zu, nach außen wird es schwächer. In einem kleinen Gebiet, etwa in einem Zimmer, verlaufen die Linien praktisch parallel und gleich dicht. Dort ist das Feld **homogen**, und die Formeln $F_G = m \\cdot g$ und $E = m \\cdot g \\cdot h$ gelten.',
    ] },
    { titel: 'Feldstärke und Ortsfaktor', teile: [
      'Die **Gravitationsfeldstärke** $\\vec g$ gibt an, welche Kraft je Kilogramm an einem Ort wirkt. Sie ist eine vektorielle Größe: Sie hat einen Betrag und eine Richtung, zum Zentrum hin.',
      { art: 'formel', tex: 'g = \\frac{F_G}{m} = \\gamma \\cdot \\frac{M}{r^2}', groessen: [['g', 'Gravitationsfeldstärke', 'N/kg = m/s²'], ['M', 'Masse des Zentralkörpers', 'kg'], ['r', 'Abstand vom Mittelpunkt', 'm']] },
      'Die Masse des Probekörpers kürzt sich heraus. Der **Ortsfaktor**, den du aus früheren Klassen kennst, ist nichts anderes als die Feldstärke an der Oberfläche. Er ist zugleich die Fallbeschleunigung.',
      { art: 'tabelle', kopf: ['Himmelskörper', 'Masse', 'Radius', 'g an der Oberfläche'], zeilen: [['Erde', '5,972 · 10²⁴ kg', '6371 km', '9,81 m/s²'], ['Mond', '7,35 · 10²² kg', '1737 km', '1,62 m/s²'], ['Mars', '6,42 · 10²³ kg', '3390 km', '3,73 m/s²'], ['Jupiter', '1,898 · 10²⁷ kg', '69 911 km', 'etwa 25 m/s²']] },
      { art: 'modul', laden: () => import('../module/gravitation-feld.js'), titel: 'Feldstärke mit der Höhe', text: 'Ziehe die Sonde vom Himmelskörper weg. Lies ab, in welcher Höhe die Feldstärke nur noch ein Viertel beträgt.' },
      { art: 'beispiel', aufgabe: 'Wie groß ist die Feldstärke in 400 km Höhe über der Erde, der Höhe der Raumstation ISS?', schritte: ['$r = 6371\\,\\text{km} + 400\\,\\text{km} = 6771\\,\\text{km} = 6{,}771 \\cdot 10^6\\,\\text{m}$', '$g = \\gamma \\cdot \\frac{M}{r^2} = 6{,}6743 \\cdot 10^{-11} \\cdot \\frac{5{,}972 \\cdot 10^{24}}{(6{,}771 \\cdot 10^6)^2}\\,\\tfrac{\\text{m}}{\\text{s}^2} \\approx 8{,}7\\,\\tfrac{\\text{m}}{\\text{s}^2}$', 'Die Astronauten schweben also nicht, weil dort keine Gravitation wirkt, sondern weil sie samt Station ständig im freien Fall um die Erde sind.'] },
    ] },
    { titel: 'Gezeiten', teile: [
      'Die Anziehung des Mondes ist auf der mondnahen Seite der Erde etwas stärker und auf der fernen Seite etwas schwächer als im Erdmittelpunkt. Dieser Unterschied zieht die Meere zu **zwei** Flutbergen auseinander, einem zum Mond hin und einem auf der Gegenseite. Die Erde dreht sich darunter weg. So gibt es an vielen Küsten zweimal am Tag Ebbe und Flut. Auch die Sonne wirkt mit: Stehen Sonne, Erde und Mond in einer Linie, ist die Flut besonders hoch.',
      { art: 'bild', src: 'bilder/gravitation.webp', breit: 560, alt: 'Fischerboote liegen in einem Hafen fast auf dem trockenen Grund.',
        unterschrift: 'Hafen von Alma an der Bay of Fundy (Kanada) beim Einsetzen der Flut: Die Boote stehen noch auf dem Grund. Hier ist der Tidenhub besonders groß.',
        quelle: { titel: 'Alma - NB - Harbour', urheber: 'Wladyslaw (Taxiarchos228)', lizenz: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Alma_-_NB_-_Harbour.jpg', aenderung: 'verkleinert' } },
    ] },
  ],
  versuche: [
    { titel: 'Den Ortsfaktor bestimmen', frage: 'Wie groß ist die Feldstärke an deinem Ort?',
      material: ['Federkraftmesser (2,5 N oder 5 N)', 'Massestücke mit bekannter Masse: 100 g, 200 g, 300 g, 400 g', 'Stativ', 'Heft'],
      schritte: ['Hänge den Kraftmesser senkrecht auf und stelle ihn auf null.', 'Hänge nacheinander die Massestücke an und lies die Gewichtskraft ab.', 'Teile jeweils die Kraft durch die Masse.', 'Trage die Kraft über der Masse in ein Diagramm ein.'],
      beobachtung: 'Die Quotienten liegen alle in der Nähe von 10 N/kg, mit Abweichungen von einigen Prozent wegen der Ablesegenauigkeit. Im Diagramm liegen die Punkte nahezu auf einer Ursprungsgeraden.',
      auswertung: ['Die Steigung der Geraden ist die Feldstärke $g$. In Deutschland ist sie etwa 9,81 N/kg. Die kleinen Unterschiede zwischen Orten kann ein Schulkraftmesser nicht zeigen.'] },
  ],
  merken: [
    { titel: 'Gravitationsgesetz', text: '$F_G = \\gamma \\cdot \\frac{m_1 m_2}{r^2}$ mit $r$ als Abstand der Mittelpunkte.' },
    { titel: 'Feldstärke', text: '$g = F_G / m = \\gamma M / r^2$. Sie ist ein Vektor zum Zentrum hin.' },
    { titel: 'Feldformen', text: 'Um eine Kugel ist das Feld radialsymmetrisch, in einem kleinen Gebiet nahezu homogen.' },
    { titel: 'Ortsfaktor', text: 'Der Ortsfaktor ist die Gravitationsfeldstärke an einem Ort.' },
    { titel: 'Abstandsquadrat', text: 'Doppelter Abstand vom Mittelpunkt: ein Viertel der Kraft.' },
  ],
  uebungen: [
    { id: 'feld', titel: 'Kraft und Feld', text: 'Zusammenhänge verstehen',
      leicht: [
        f('Wovon hängt die Gravitationskraft zwischen zwei Körpern ab?', 'von beiden Massen und ihrem Abstand', [['nur von der größeren der beiden Massen', 'Im Gesetz steht das Produkt beider Massen.'], ['vom Volumen der Körper und dem Abstand', 'Nicht das Volumen, die Masse zählt.'], ['davon, ob zwischen ihnen Luft ist', 'Gravitation wirkt auch durch das Vakuum.']]),
        f('Von wo bis wo misst man r bei zwei Kugeln?', 'von Mittelpunkt zu Mittelpunkt', [['von Oberfläche zu Oberfläche', 'Man denkt sich die Masse im Mittelpunkt.'], ['von Oberfläche zu Mittelpunkt', 'Beide Massen zählen von ihrer Mitte aus.']]),
        f('Wohin zeigen die Feldlinien im Gravitationsfeld der Erde?', 'zum Mittelpunkt der Erde hin', [['vom Mittelpunkt der Erde weg', 'Gravitation zieht immer an.'], ['von Norden nach Süden', 'Das erinnert an das Magnetfeld.']]),
        { art: 'zuordnen', frage: 'Was passt zusammen?', paare: [['Feld in einem Zimmer', 'homogen'], ['Feld um die ganze Erde', 'radialsymmetrisch'], ['Linien senkrecht zu den Feldlinien', 'Äquipotenziallinien']], dazu: ['Gezeitenlinien'] },
        { art: 'luecken', frage: 'Setze die Wörter ein.', text: 'Die Gravitationsfeldstärke ist die Kraft je {Masse}. Wo die Feldlinien {dicht} liegen, ist das Feld stark.', dazu: ['Fläche', 'krumm'] },
        f('Die Erde zieht dich mit 600 N an. Wie stark ziehst du die Erde an?', 'ebenfalls mit 600 N', [['fast gar nicht, nahe 0 N', 'Kraft und Gegenkraft sind immer gleich groß.'], ['mit 60 N, deiner Masse wegen', 'Die Kräfte sind gleich groß, nur die Beschleunigungen nicht.']]),
      ],
      mittel: [
        f('Der Abstand zweier Körper wird verdreifacht. Die Kraft beträgt dann …', 'ein Neuntel', [['ein Drittel', 'Der Abstand steht im Quadrat.'], ['ein Sechstel', 'Quadrieren heißt 3 mal 3.'], ['das Neunfache', 'Weiter weg wird die Kraft kleiner.']]),
        f('Beide Massen werden verdoppelt und der Abstand auch. Die Kraft …', 'bleibt gleich', [['verdoppelt sich', 'Zähler mal 4, Nenner mal 4.'], ['vervierfacht sich', 'Auch der Abstand ändert sich.'], ['halbiert sich', 'Zähler mal 4, Nenner mal 4.']]),
        f('Warum schweben Astronauten in der Raumstation?', 'Sie fallen mit der Station um die Erde', [['In dieser Höhe wirkt keine Gravitation', 'In 400 km Höhe sind es noch rund 89 % des Werts am Boden.'], ['Die Anziehung des Mondes hebt sie auf', 'Sie ist dort winzig.'], ['Im Vakuum haben sie keine Masse', 'Masse hat ein Körper überall.']]),
        f('Ein Planet hat die doppelte Masse und den doppelten Radius der Erde. Sein Ortsfaktor ist …', 'halb so groß wie auf der Erde', [['genauso groß wie auf der Erde', 'Der Radius wird quadriert.'], ['doppelt so groß wie auf der Erde', 'Auch der Radius ändert sich.'], ['viermal so groß wie auf der Erde', 'Rechne 2 durch 2².']]),
        f('Wie entstehen die zwei Flutberge?', 'Die Mondanziehung ist nah stärker als fern', [['Sonne und Mond ziehen je einen Berg hoch', 'Schon der Mond allein erzeugt zwei Flutberge.'], ['Der Mond zieht nur auf der nahen Seite', 'Dann gäbe es nur einen Berg.'], ['Die Erddrehung allein staut das Wasser', 'Ohne den Unterschied der Anziehung gäbe es keine Gezeiten.']]),
        { art: 'reihenfolge', frage: 'Ordne nach dem Ortsfaktor, der kleinste zuerst.', folge: ['Mond', 'Mars', 'Erde', 'Jupiter'] },
      ],
      schwer: [
        { art: 'offen', frage: 'Ein Hammer und eine Feder fallen auf dem Mond gleich schnell. Begründe mit dem Gravitationsgesetz.', muster: 'Die Kraft ist proportional zur Masse m des Körpers. Die Beschleunigung ist a = F/m, dabei kürzt sich m heraus: a = γM/r². Sie hängt nur vom Mond ab. Ohne Luft bremst nichts die Feder.', punkte: ['Kraft proportional zur Masse', 'Masse kürzt sich', 'keine Luft auf dem Mond'] },
        { art: 'offen', frage: 'Wann darfst du mit E = m · g · h rechnen, und wann nicht mehr?', muster: 'Nur wenn g über den ganzen Höhenunterschied praktisch gleich bleibt, also im homogenen Feld: h muss klein gegen den Erdradius sein. Bei Höhen von hunderten Kilometern nimmt g merklich ab.', punkte: ['g muss nahezu konstant sein', 'h klein gegen den Erdradius', 'bei großen Höhen nimmt g ab'] },
        f('Wo auf der Strecke Erde–Mond heben sich beide Anziehungen auf?', 'viel näher am Mond als an der Erde', [['genau in der Mitte der Strecke', 'Die Erde hat viel mehr Masse.'], ['viel näher an der Erde als am Mond', 'Bei der kleineren Masse muss man näher sein, um gleich stark angezogen zu werden.'], ['nirgends auf der ganzen Strecke', 'Die Kräfte zeigen entgegengesetzt und ändern ihr Größenverhältnis.']]),
        f('Wie viel Arbeit gegen die Gravitation ist nötig, um einen Körper auf einer Äquipotenziallinie zu verschieben?', 'gar keine', [['so viel wie beim Anheben', 'Auf der Linie ändert sich die Lageenergie nicht.'], ['umso mehr, je weiter er kommt', 'Die Kraft steht senkrecht zum Weg.']]),
        { art: 'offen', frage: 'Skizziere in Worten den Verlauf der Kraft auf eine Sonde, die sich von der Erdoberfläche (Abstand R vom Mittelpunkt) auf 2R, 3R und 4R entfernt, und beschreibe das Diagramm.', muster: 'Die Kraft sinkt von F auf F/4, F/9 und F/16. Im F-r-Diagramm ergibt sich eine Kurve, die zuerst steil und dann immer flacher fällt und sich der r-Achse nähert, ohne null zu werden.', punkte: ['F/4, F/9, F/16', 'erst steil, dann flach', 'wird nie genau null'] },
        { art: 'offen', frage: 'Warum ziehst du deinen Sitznachbarn spürbar nicht an, obwohl das Gravitationsgesetz auch für euch gilt? Schätze die Kraft ab (je 60 kg, 1 m Abstand).', muster: 'F = γ · 60 kg · 60 kg / (1 m)² ≈ 2,4 · 10⁻⁷ N. Das ist etwa der 2,5-milliardste Teil der Gewichtskraft von rund 590 N und geht in Reibung und anderen Kräften völlig unter.', punkte: ['etwa 2 · 10⁻⁷ N', 'Vergleich mit der Gewichtskraft', 'γ ist sehr klein'] },
      ] },
    { id: 'rechnen', titel: 'Mit dem Gesetz rechnen', text: 'Kraft, Feldstärke, Masse, Abstand',
      leicht: [
        () => { const m1 = z.aus([2, 3, 4, 5, 8]), m2 = z.aus([3, 5, 6]), r = z.aus([2, 4, 5, 10]); const F = G * m1 * m2 * 1e10 / (r * r); return { art: 'zahl', frage: `Zwei Asteroiden mit ${m1}·10⁶ kg und ${m2}·10⁶ kg haben den Mittelpunktsabstand ${r * 10} m. Wie groß ist die Gravitationskraft in N? (γ = 6,6743·10⁻¹¹ N·m²/kg²)`, sym: 'F', wert: F, einheit: 'N', st: 3, fallen: [{ wert: F * r * 10, hinweis: 'Der Abstand muss quadriert werden.' }], weg: [`$F = \\gamma \\frac{m_1 m_2}{r^2} = 6{,}6743 \\cdot 10^{-11} \\cdot \\frac{${m1} \\cdot 10^6 \\cdot ${m2} \\cdot 10^6}{${r * 10}^2}\\,\\text{N}$`, `$F \\approx ${tz(F, 3)}\\,\\text{N}$`] }; },
        () => { const F = z.aus([180, 360, 720, 900]), k = z.aus([2, 3]); return { art: 'zahl', frage: `Eine Sonde wird im Abstand r vom Planetenmittelpunkt mit ${F} N angezogen. Wie groß ist die Kraft im Abstand ${k}r?`, sym: 'F_2', wert: F / (k * k), einheit: 'N', fallen: [{ wert: F / k, hinweis: 'Der Abstand geht im Quadrat ein.' }], weg: [`$F_2 = \\frac{${F}\\,\\text{N}}{${k}^2} = ${tz(F / (k * k))}\\,\\text{N}$`] }; },
      ],
      mittel: [
        () => { const [name, M, R] = z.aus([['Venus', 4.87e24, 6052], ['Merkur', 3.30e23, 2440], ['Titan', 1.345e23, 2575], ['Ganymed', 1.482e23, 2634]]); const g = G * M / (R * 1000) ** 2; const e = Math.floor(Math.log10(M)), v = M / 10 ** e; return { art: 'zahl', frage: `${name} hat die Masse ${de(v, 3)}·10^${e} kg und den Radius ${R} km. Wie groß ist die Feldstärke an der Oberfläche?`, gegeben: [['M', `${de(v, 3)}·10^${e} kg`], ['R', `${R} km`]], sym: 'g', wert: g, einheit: 'm/s²', st: 2, fallen: [{ wert: g * 1e6, hinweis: 'Der Radius muss in Meter umgerechnet werden.' }], weg: [`$R = ${tz(R / 1000)} \\cdot 10^6\\,\\text{m}$`, `$g = \\gamma \\frac{M}{R^2} = 6{,}6743 \\cdot 10^{-11} \\cdot \\frac{${tz(v, 3)} \\cdot 10^{${e}}}{(${tz(R / 1000)} \\cdot 10^6)^2}\\,\\tfrac{\\text{m}}{\\text{s}^2} \\approx ${tz(g, 2)}\\,\\tfrac{\\text{m}}{\\text{s}^2}$`] }; },
        { art: 'zahl', frage: 'An der Oberfläche eines Kleinplaneten mit Radius 500 km misst man g = 0,30 m/s². Wie groß ist seine Masse, angegeben in 10²¹ kg?', sym: 'M', wert: 1.124, einheit: '·10²¹ kg', st: 2, fallen: [{ wert: 0.000002248, hinweis: 'Der Radius wird quadriert.' }], weg: ['$M = \\frac{g R^2}{\\gamma} = \\frac{0{,}30 \\cdot (5 \\cdot 10^5)^2}{6{,}6743 \\cdot 10^{-11}}\\,\\text{kg} \\approx 1{,}12 \\cdot 10^{21}\\,\\text{kg}$'] },
      ],
      schwer: [
        () => { const h = z.aus([1000, 2000, 3000, 20200, 35786]); const r = 6371 + h, g = 9.82 * (6371 / r) ** 2; return { art: 'zahl', frage: `Wie groß ist die Feldstärke in ${de(h, 0)} km Höhe über der Erde? (Erdradius 6371 km, an der Oberfläche g = 9,82 m/s²)`, sym: 'g', wert: g, einheit: 'm/s²', st: 2, fallen: [{ wert: 9.82 * (6371 / h) ** 2, hinweis: 'Man braucht den Abstand vom Mittelpunkt, also Radius plus Höhe.' }, { wert: 9.82 * 6371 / r, hinweis: 'Das Verhältnis der Abstände wird quadriert.' }], weg: [`$r = 6371\\,\\text{km} + ${h}\\,\\text{km} = ${r}\\,\\text{km}$`, `$g = 9{,}82\\,\\tfrac{\\text{m}}{\\text{s}^2} \\cdot \\left(\\frac{6371}{${r}}\\right)^2 = ${tz(g, 2)}\\,\\tfrac{\\text{m}}{\\text{s}^2}$`] }; },
        { art: 'zahl', frage: 'Der Mond hat den Abstand 384 400 km von der Erde. Die Erde hat 81-mal so viel Masse wie der Mond. In welchem Abstand vom Erdmittelpunkt heben sich beide Anziehungen auf?', sym: 'x', wert: 345960, einheit: 'km', st: 0, tol: 0.01, fallen: [{ wert: 379712, hinweis: 'Die Abstände verhalten sich wie die Wurzeln der Massen, nicht wie die Massen.' }, { wert: 38440, hinweis: 'Das ist der Abstand vom Mond aus.' }], weg: ['$\\gamma \\frac{81 m}{x^2} = \\gamma \\frac{m}{(d - x)^2}$', 'Wurzel ziehen: $\\frac{9}{x} = \\frac{1}{d - x}$, also $x = 0{,}9 \\cdot d$', '$x = 0{,}9 \\cdot 384\\,400\\,\\text{km} = 345\\,960\\,\\text{km}$'] },
      ] },
  ],
};
