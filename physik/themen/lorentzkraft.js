import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

const e = 1.602e-19, me = 9.109e-31, mp = 1.673e-27, u = 1.6605e-27;
const F = 'font-family="Inter, system-ui, sans-serif"';
// Hall-Effekt: Strom nach rechts, B ins Bild, Elektronen driften nach links und werden nach oben gedrängt
const hall = (() => {
  let s = '';
  for (let x = 70; x <= 290; x += 44) for (const y of [70, 130]) s += `<g stroke="var(--z-tuerkis)" stroke-width="1.5" fill="none"><circle cx="${x}" cy="${y}" r="7"/><path d="M${x - 4} ${y - 4}l8 8M${x - 4} ${y + 4}l8 -8"/></g>`;
  const t = (x, y, txt, farbe, gr = 16) => `<text x="${x}" y="${y}" font-size="${gr}" font-weight="700" text-anchor="middle" fill="var(${farbe})" ${F}>${txt}</text>`;
  for (let x = 70; x <= 290; x += 44) s += t(x, 58, '−', '--z-blau', 20) + t(x, 152, '+', '--z-rot', 20);
  return `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="40" width="280" height="120" fill="var(--hell)" stroke="var(--linie-stark)" stroke-width="2"/>${s}<path d="M4 100H30" stroke="var(--z-orange)" stroke-width="4"/><polygon points="40,100 27,93 27,107" fill="var(--z-orange)"/>${t(18, 86, 'I', '--z-orange')}<circle cx="200" cy="102" r="11" fill="var(--z-blau)"/>${t(200, 108, '−', '--flaeche', 18)}<path d="M188 102H146" stroke="var(--z-blau)" stroke-width="3"/><polygon points="134,102 148,95 148,109" fill="var(--z-blau)"/>${t(128, 107, 'v', '--z-blau')}<path d="M200 91V76" stroke="var(--z-rot)" stroke-width="3.5"/><polygon points="200,64 193,78 207,78" fill="var(--z-rot)"/>${t(217, 92, 'F', '--z-rot')}<path d="M180 32V40M180 160V168" stroke="var(--text)" stroke-width="2"/>${t(180, 26, 'Messanschluss oben', '--text', 13)}${t(180, 184, 'Messanschluss unten', '--text', 13)}${t(280, 204, 'B zeigt ins Bild', '--z-tuerkis', 13)}</svg>`;
})();

export default {
  einstieg: 'Hält man einen Magneten an eine alte Bildröhre, verzerrt sich das Bild. Der Magnet lenkt die fliegenden Elektronen ab, ohne sie zu berühren.',
  abschnitte: [
    { titel: 'Kraft auf bewegte Ladungen', teile: [
      'Ein Strom besteht aus bewegten Ladungen. Die Kraft auf einen Leiter im Magnetfeld ist die Summe der Kräfte auf diese einzelnen Ladungsträger. Die Kraft auf eine **bewegte** Ladung im Magnetfeld heißt **Lorentzkraft**.',
      'Bewegt sich die Ladung senkrecht zum Feld, gilt für ihren Betrag:',
      { art: 'formel', tex: 'F_L = |q| \\cdot v \\cdot B', groessen: [['F_L', 'Lorentzkraft', 'N'], ['q', 'Ladung des Teilchens', 'C'], ['v', 'Geschwindigkeit, senkrecht zum Feld', 'm/s'], ['B', 'magnetische Flussdichte', 'T']] },
      { art: 'mehr', titel: 'Herleitung aus F = B·I·l', teile: [
        'In einem Leiterstück der Länge $l$ sind $N$ Elektronen mit der Driftgeschwindigkeit $v$. In der Zeit $t = l/v$ fließen alle einmal durch den Querschnitt, also ist $I = \\frac{N e}{t} = \\frac{N e v}{l}$. Damit wird $F = B I l = N \\cdot e v B$. Auf jedes Elektron entfällt $e v B$.',
      ] },
      'Auf ruhende Ladungen und auf Ladungen, die **parallel** zum Feld fliegen, wirkt keine Lorentzkraft.',
      { art: 'merke', titel: 'Richtung (UVW-Regel)', text: 'Rechte Hand: Daumen in Bewegungsrichtung der **positiven** Ladung (Ursache), Zeigefinger in Feldrichtung (Vermittlung), Mittelfinger zeigt die Kraft (Wirkung). Bei negativen Teilchen wie Elektronen zeigt die Kraft entgegengesetzt. Du kannst dann die linke Hand nehmen.' },
      'Die Lorentzkraft steht immer senkrecht auf der Geschwindigkeit. Sie verrichtet deshalb **keine Arbeit**: Sie ändert die Richtung, aber nicht den Betrag der Geschwindigkeit und nicht die kinetische Energie.',
      { art: 'irrtum', falsch: 'Ein starkes Magnetfeld kann ein Elektron aus der Ruhe beschleunigen.', richtig: 'Auf ein ruhendes Elektron wirkt im konstanten Magnetfeld keine Kraft. Und ein fliegendes wird nur umgelenkt, nicht schneller.' },
      { art: 'mehr', titel: 'Nur eA: Vektorschreibweise', teile: [
        { art: 'formel', tex: '\\vec F_L = q \\cdot (\\vec v \\times \\vec B)', text: 'Das Kreuzprodukt $\\vec v \\times \\vec B$ steht senkrecht auf beiden Vektoren und hat den Betrag $v B \\sin\\alpha$, wobei $\\alpha$ der Winkel zwischen ihnen ist. Ein negatives $q$ kehrt die Richtung um.' },
      ] },
    ] },
    { titel: 'Die Kreisbahn', teile: [
      'Fliegt ein geladenes Teilchen senkrecht in ein homogenes Magnetfeld, ist die Lorentzkraft immer gleich groß und quer zur Bahn gerichtet. Sie wirkt als **Radialkraft**, und das Teilchen läuft auf einem Kreis.',
      { art: 'modul', laden: () => import('../module/lorentzkraft-kreisbahn.js'), titel: 'Fadenstrahlrohr', text: 'Ändere U und B und beobachte Radius und Umlaufzeit. Wechsle dann das Teilchen und die Feldrichtung und prüfe die Kraftrichtung mit deiner Hand.' },
      'Aus der Simulation liest du ab: Schnellere Teilchen laufen auf größeren Kreisen, ein stärkeres Feld zwingt sie auf kleinere.',
      { art: 'formel', tex: '|q| v B = \\frac{m v^2}{r} \\quad\\Rightarrow\\quad r = \\frac{m v}{|q| B}', groessen: [['r', 'Bahnradius', 'm'], ['m', 'Masse', 'kg']] },
      'Für die Umlaufzeit folgt $T = \\frac{2\\pi r}{v} = \\frac{2\\pi m}{|q| B}$. Sie hängt **nicht** von der Geschwindigkeit ab: Ein schnelles Teilchen hat den längeren Weg, ist aber entsprechend schneller.',
      { art: 'mehr', titel: 'Schräger Einschuss', teile: [
        'Hat die Geschwindigkeit auch einen Anteil längs des Feldes, bleibt dieser unverändert. Quer dazu läuft das Teilchen im Kreis. Zusammen ergibt das eine **Schraubenbahn** um die Feldlinien. So bewegen sich die Teilchen des Sonnenwinds im Erdfeld zu den Polen, wo sie Polarlichter erzeugen. Quer zum Feld kommen sie dagegen schwer voran: Das Erdfeld schirmt viele von ihnen ab.',
      ] },
    ] },
    { titel: 'Die spezifische Ladung des Elektrons', teile: [
      'Im **Fadenstrahlrohr** beschleunigt eine Spannung $U$ Elektronen in ein Gas mit sehr kleinem Druck. Das Gas leuchtet entlang der Bahn. Zwei große Spulen (Helmholtzspulen) erzeugen das homogene Feld. Qualitativ reicht: Die Bahn ist ein Kreis, weil die Lorentzkraft immer zum Mittelpunkt zeigt.',
      { art: 'bild', src: 'bilder/lorentzkraft.webp', breit: 230, alt: 'Glaskolben, in dem ein bläulich grüner Lichtring leuchtet.',
        unterschrift: 'Fadenstrahlrohr: Das leuchtende Gas zeigt die Bahn der Elektronen. Die Lorentzkraft zwingt sie auf den Kreis.',
        quelle: { titel: 'Beam of electrons 2', urheber: 'AhmadElq', lizenz: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Beam_of_electrons_2.jpg', aenderung: 'verkleinert' } },
      { art: 'mehr', titel: 'Nur eA: e/m bestimmen', teile: [
        'Die **spezifische Ladung** ist der Quotient $e/m_e$. Aus $\\frac12 m v^2 = e U$ und $r = \\frac{m v}{e B}$ eliminierst du $v$:',
        { art: 'formel', tex: '\\frac{e}{m_e} = \\frac{2 U}{B^2 r^2}', groessen: [['U', 'Beschleunigungsspannung', 'V'], ['B', 'Flussdichte', 'T'], ['r', 'Bahnradius', 'm']] },
        'Man misst $r$ für verschiedene $U$ und trägt $r^2$ über $U$ auf. Die Steigung der Geraden ist $\\frac{2 m_e}{e B^2}$. Der Literaturwert ist $\\frac{e}{m_e} = 1{,}759 \\cdot 10^{11}\\,\\text{C/kg}$. Mit $e$ aus dem Millikan-Versuch folgt die Masse $m_e = 9{,}109 \\cdot 10^{-31}$ kg.',
      ] },
    ] },
    { titel: 'Anwendungen', teile: [
      'Elektrische und magnetische Felder zusammen sortieren Teilchen. Die folgenden Anwendungen gehören zum erhöhten Niveau.',
      { art: 'mehr', titel: 'Nur eA: Geschwindigkeitsfilter und Massenspektrograph', teile: [
        'Kreuzt man ein elektrisches und ein magnetisches Feld so, dass ihre Kräfte entgegengesetzt sind, fliegt ein Teilchen nur dann geradeaus, wenn $|q| E = |q| v B$ ist, also bei $v = E/B$. Schnellere und langsamere werden abgelenkt und bleiben an einer Blende hängen. Das ist ein **Geschwindigkeitsfilter**, auch wienscher Filter genannt.',
        'Im **Massenspektrographen** ionisiert man den Stoff, beschleunigt die Ionen, filtert sie auf eine Geschwindigkeit und lenkt sie dann nur im Magnetfeld ab. Bei gleicher Ladung ist $r = \\frac{m v}{q B}$ proportional zur Masse. Die Ionen treffen an verschiedenen Stellen auf eine Fotoplatte oder einen Detektor. So findet man **Isotope**, also Atome eines Elements mit verschiedener Masse.',
        { art: 'modul', laden: () => import('../module/lorentzkraft-spektrograph.js'), titel: 'Massenspektrograph', text: 'Vergleiche die Auftreffpunkte der beiden Isotope. Verändere E und B: Wovon hängt ihr Abstand ab?' },
      ] },
      { art: 'mehr', titel: 'Nur eA: Hall-Effekt', teile: [
        'Fließt Strom durch ein flaches Leiterplättchen, das quer in einem Magnetfeld liegt, drängt die Lorentzkraft die Ladungsträger an eine Kante. Zwischen den Kanten entsteht die **Hall-Spannung** $U_H$. Die getrennten Ladungen erzeugen ein Querfeld, bis seine Kraft die Lorentzkraft ausgleicht: $e \\frac{U_H}{b} = e v B$ mit der Plättchenbreite $b$.',
        { art: 'bild', svg: hall, alt: 'Plättchen mit Strom nach rechts und Magnetfeld ins Bild. Ein Elektron driftet nach links, die Lorentzkraft zeigt nach oben. Oben sammelt sich negative, unten positive Ladung.', breit: 420 },
        'Mit $I = n e v b d$ (Ladungsträgerdichte $n$, Dicke $d$) folgt:',
        { art: 'formel', tex: 'U_H = \\frac{I \\cdot B}{n \\cdot e \\cdot d}', groessen: [['U_H', 'Hall-Spannung', 'V'], ['n', 'Ladungsträger je Volumen', '1/m³'], ['d', 'Dicke in Feldrichtung', 'm']] },
        'Bei festem Strom ist $U_H$ proportional zu $B$. **Hall-Sonden** messen so Magnetfelder. Sie bestehen aus Halbleitern, weil dort $n$ klein und deshalb $U_H$ groß ist. Aus dem Vorzeichen von $U_H$ erkennt man, ob positive oder negative Ladungsträger den Strom tragen.',
      ] },
      { art: 'mehr', titel: 'Zyklotron', teile: [
        'Im **Zyklotron** laufen Ionen in zwei halbrunden, flachen Elektroden im Magnetfeld. Im Spalt dazwischen beschleunigt sie eine Wechselspannung, dadurch werden die Halbkreise immer größer. Weil $T$ nicht von $v$ abhängt, passt eine feste Frequenz $f = \\frac{|q| B}{2\\pi m}$, solange die Teilchen weit unter der Lichtgeschwindigkeit bleiben.',
      ] },
    ] },
  ],
  versuche: [
    { titel: 'Fadenstrahlrohr', frage: 'Wie hängt der Bahnradius von Spannung und Feld ab?',
      material: ['Fadenstrahlrohr mit Helmholtzspulen', 'Netzgeräte', 'Messgeräte für Spannung und Spulenstrom', 'Maßstab mit Spiegel zum Ablesen'],
      sicherheit: 'Versuch der Lehrkraft. Es liegen Hochspannungen an. Den Glaskolben nicht berühren oder stoßen.',
      schritte: ['Verdunkle den Raum und heize die Kathode vor.', 'Stelle die Beschleunigungsspannung und den Spulenstrom ein.', 'Lies den Durchmesser des leuchtenden Kreises ab.', 'Erhöhe erst U bei festem B, dann B bei festem U.'],
      beobachtung: 'Man sieht einen leuchtenden Kreis. Er wird bei größerer Spannung weiter und bei größerem Spulenstrom enger. Ohne Spulenstrom läuft der Strahl geradeaus. Der Rand ist etwas unscharf, das Ablesen auf wenige Millimeter genau.',
      auswertung: ['Der Kreis zeigt, dass die Kraft immer senkrecht zur Bewegung wirkt. Aus U, B und r lässt sich e/m berechnen. Unsicher ist vor allem der abgelesene Radius, der quadratisch eingeht.'] },
    { titel: 'Drehende Flüssigkeit', frage: 'Was macht ein Magnet mit bewegten Ionen?',
      material: ['flache Glasschale', 'starker Scheibenmagnet', 'Ring aus blankem Kupferdraht', 'Kupfernagel oder Kupferdrahtstück für die Mitte', 'Lösung aus Bittersalz in Wasser', '4,5-V-Batterie, Kabel', 'etwas Pfeffer'],
      sicherheit: 'Batterie nicht kurzschließen, die Elektroden dürfen sich nicht berühren. Lösung nicht trinken, Magnete von Kleinkindern fernhalten.',
      schritte: ['Stelle die Schale auf den Magneten.', 'Lege den Ring an den Rand, stelle das Kupferstück in die Mitte und fülle die Lösung ein.', 'Streue Pfeffer darauf und schließe die Batterie an.', 'Polt die Batterie um, dann drehe den Magneten um.'],
      beobachtung: 'Nach kurzer Zeit dreht sich die Flüssigkeit langsam um die Mitte. An den Elektroden entstehen wenige Gasbläschen, und die Lösung kann sich leicht bläulich färben. Umpolen oder Drehen des Magneten kehrt den Drehsinn um.',
      auswertung: ['Die Ionen wandern zwischen Mitte und Rand, quer zum senkrechten Feld des Magneten. Die Lorentzkraft lenkt positive und negative Ionen zur selben Seite, weil sie entgegengesetzt laufen. Sie nehmen das Wasser mit.'] },
  ],
  merken: [
    { titel: 'Lorentzkraft', text: '$F_L = |q| v B$ für Bewegung senkrecht zum Feld. Ruhend oder parallel zum Feld: keine Kraft.' },
    { titel: 'Richtung', text: 'UVW mit der rechten Hand für positive Ladungen, für Elektronen entgegengesetzt.' },
    { titel: 'Keine Arbeit', text: 'Die Lorentzkraft ändert nur die Richtung, nicht den Betrag der Geschwindigkeit.' },
    { titel: 'Kreisbahn', text: '$r = \\frac{m v}{|q| B}$, $T = \\frac{2\\pi m}{|q| B}$ unabhängig von v.' },
    { titel: 'Gekreuzte Felder', text: 'Geradeaus fliegt nur, wer $v = E/B$ hat.' },
  ],
  uebungen: [
    { id: 'richtung', titel: 'Richtung und Bahn', text: 'Kraftrichtung und Kreisbewegung',
      leicht: [
        { frage: 'Ein Proton fliegt nach rechts, das Magnetfeld zeigt ins Bild. Wohin wirkt die Kraft?', richtig: 'nach oben', falsch: ['nach unten', 'ins Bild', 'nach links'] },
        { frage: 'Ein Elektron fliegt nach rechts, das Magnetfeld zeigt ins Bild. Wohin wirkt die Kraft?', richtig: 'nach unten', falsch: ['nach oben', 'ins Bild', 'nach links'] },
        { frage: 'Ein Elektron ruht in einem starken, konstanten Magnetfeld. Wie groß ist die Lorentzkraft?', richtig: 'null', falsch: ['e · B', 'so groß wie die Gewichtskraft'] },
        { frage: 'Ein Proton fliegt genau längs der Feldlinien. Welche Bahn beschreibt es?', richtig: 'eine Gerade mit gleicher Geschwindigkeit', falsch: ['einen Kreis', 'eine Parabel', 'eine Gerade mit wachsender Geschwindigkeit'] },
        { art: 'luecken', frage: 'Setze ein.', text: 'Die Lorentzkraft steht {senkrecht} auf der Geschwindigkeit und {senkrecht} auf dem Magnetfeld. Sie verrichtet {keine} Arbeit.', dazu: ['parallel', 'viel'] },
        { frage: 'Welche Bahn hat ein Teilchen, das senkrecht in ein homogenes Magnetfeld fliegt?', richtig: 'Kreis', falsch: ['Parabel', 'Gerade'] },
      ],
      mittel: [
        { frage: 'Die Geschwindigkeit eines Teilchens auf der Kreisbahn wird verdoppelt. Was passiert?', richtig: 'Radius doppelt, Umlaufzeit gleich', falsch: ['Radius gleich, Umlaufzeit halb', 'Radius doppelt, Umlaufzeit doppelt', 'Radius vierfach, Umlaufzeit gleich'] },
        { frage: 'Die Flussdichte wird verdoppelt. Was passiert mit Radius und Umlaufzeit?', richtig: 'beide halbieren sich', falsch: ['beide verdoppeln sich', 'Radius halbiert, Umlaufzeit gleich'] },
        { frage: 'Ein Proton und ein Elektron haben dieselbe Geschwindigkeit im selben Feld. Was stimmt?', richtig: ['Sie werden zu verschiedenen Seiten abgelenkt.', 'Die Kraft ist gleich groß.', 'Der Radius des Protons ist viel größer.'], falsch: ['Die Umlaufzeiten sind gleich.'] },
        { frage: 'Elektronen laufen im Feld, das aus dem Bild zeigt, und starten nach rechts. In welchem Drehsinn kreisen sie?', richtig: 'gegen den Uhrzeigersinn', falsch: ['im Uhrzeigersinn'], erkl: 'Am Start wirkt die Kraft auf das Elektron nach oben.' },
        { frage: 'Warum ändert sich die kinetische Energie im reinen Magnetfeld nicht?', richtig: 'Die Kraft steht immer senkrecht zum Weg.', falsch: ['Die Lorentzkraft ist zu klein.', 'Die Masse nimmt dabei ab.'] },
        { art: 'zuordnen', frage: 'Welche Bahn im homogenen Feld?', paare: [['B-Feld, v senkrecht', 'Kreis'], ['B-Feld, v schräg', 'Schraubenlinie'], ['E-Feld, v senkrecht', 'Parabel'], ['B-Feld, v parallel', 'Gerade']] },
      ],
      schwer: [
        { art: 'offen', frage: 'Leite die Formel für die Umlaufzeit her und erkläre, warum sie nicht von der Geschwindigkeit abhängt.', muster: 'Die Lorentzkraft ist die Radialkraft: q v B = m v²/r, also r = m v/(q B). T = 2πr/v = 2π m/(q B). v kürzt sich, weil der Radius und damit der Weg proportional zu v wachsen.', punkte: ['Lorentzkraft = Radialkraft', 'T = 2πr/v', 'Weg wächst wie v'] },
        { frage: 'Ein Teilchen durchläuft in einer Nebelkammer im Magnetfeld eine Spirale, die immer enger wird. Warum?', richtig: 'Es verliert durch Stöße Energie und wird langsamer.', falsch: ['Das Magnetfeld bremst es durch Arbeit.', 'Seine Ladung nimmt zu.'] },
        { art: 'offen', frage: 'Erkläre, warum das Erdmagnetfeld einen Teil der geladenen Teilchen aus dem All fernhält und warum manche trotzdem nahe den Polen eintreffen.', muster: 'Teilchen, die quer zu den Feldlinien ankommen, werden durch die Lorentzkraft auf gekrümmte Bahnen gelenkt und zum Teil abgewiesen. Parallel zum Feld wirkt keine Kraft. Teilchen laufen deshalb auf Schraubenbahnen entlang der Feldlinien, die an den Polen zur Erde führen.', punkte: ['Lorentzkraft krümmt die Bahn quer zum Feld', 'längs keine Kraft', 'Feldlinien führen zu den Polen'] },
        { frage: 'Ein Elektron und ein Positron starten mit gleicher Geschwindigkeit nebeneinander in dieselbe Richtung senkrecht zum Feld. Wie sehen die Bahnen aus?', richtig: 'gleich große Kreise in entgegengesetztem Drehsinn', falsch: ['derselbe Kreis', 'verschieden große Kreise im selben Drehsinn'] },
        { frage: 'Ein Teilchen fliegt unter 30° zu den Feldlinien ein. Welcher Teil der Geschwindigkeit bestimmt den Radius der Schraubenbahn?', richtig: 'v · sin 30°', falsch: ['v · cos 30°', 'v'], erkl: 'Nur der Anteil senkrecht zum Feld führt zu einer Kraft.' },
        { art: 'offen', frage: 'Jemand sagt: „Mit einem Magnetfeld allein kann man Teilchen auf immer höhere Energie beschleunigen.“ Nimm Stellung.', muster: 'Das stimmt nicht. Die Lorentzkraft steht senkrecht zur Bewegung und verrichtet keine Arbeit. Das Magnetfeld kann die Teilchen nur auf Kreisbahnen halten. Die Energie muss ein elektrisches Feld liefern, wie im Spalt des Zyklotrons.', punkte: ['Aussage falsch', 'keine Arbeit', 'elektrisches Feld beschleunigt'] },
      ] },
    { id: 'rechnen', titel: 'Kraft und Radius', text: 'Rechnen mit Lorentzkraft und Kreisbahn',
      leicht: [
        () => { const v = z.aus([2, 3, 4, 5, 8]), B = z.aus([10, 20, 50, 100, 200]); const f = e * v * 1e6 * B * 1e-3 * 1e15; return { art: 'zahl', frage: `Ein Elektron fliegt mit ${v} · 10⁶ m/s senkrecht durch ein Feld von ${B} mT. Wie groß ist der Betrag der Lorentzkraft (in 10⁻¹⁵ N)?`, sym: 'F_L', wert: f, einheit: '· 10⁻¹⁵ N', st: 2, fallen: [{ wert: f * 1000, hinweis: 'mT in Tesla umrechnen.' }], weg: ['$F_L = e v B$', `$F_L = 1{,}602 \\cdot 10^{-19} \\cdot ${v} \\cdot 10^6 \\cdot ${tz(B / 1000)}\\,\\text{N} = ${tz(f, 2)} \\cdot 10^{-15}\\,\\text{N}$`] }; },
        { frage: 'Was macht den Kreisradius r = mv/(|q|B) größer?', richtig: ['größere Masse', 'größere Geschwindigkeit'], falsch: ['größere Ladung', 'größere Flussdichte'] },
        { frage: 'Welche Gleichung beschreibt die Kreisbahn im Magnetfeld?', richtig: '|q|vB = mv²/r', falsch: ['|q|E = mv²/r', '|q|vB = mg', '|q|U = mv²/r'] },
      ],
      mittel: [
        () => { const v = z.aus([1, 2, 5, 8]), B = z.aus([1, 2, 4, 5]); const r = (me * v * 1e6) / (e * B * 1e-3) * 100; return { art: 'zahl', frage: `Elektronen (v = ${v} · 10⁶ m/s) laufen senkrecht zu einem Feld von ${B} mT. Berechne den Bahnradius in cm.`, gegeben: [['m_e', '9,109·10⁻³¹ kg'], ['e', '1,602·10⁻¹⁹ C']], sym: 'r', wert: r, einheit: 'cm', st: 3, fallen: [{ wert: r / 100, hinweis: 'Das Ergebnis ist noch in Metern. Gefragt sind cm.' }, { wert: r / 1000, hinweis: 'mT in Tesla umrechnen.' }], weg: ['$r = \\frac{m_e v}{e B}$', `$r = \\frac{9{,}109 \\cdot 10^{-31} \\cdot ${v} \\cdot 10^6}{1{,}602 \\cdot 10^{-19} \\cdot ${tz(B / 1000)}}\\,\\text{m} = ${tz(r, 2)}\\,\\text{cm}$`] }; },
        () => { const r = z.aus([10, 20, 25, 50]), B = z.aus([0.1, 0.2, 0.5, 1]); const v = (e * B * (r / 100)) / mp / 1e6; return { art: 'zahl', frage: `Ein Proton läuft in einem Feld von ${de(B)} T auf einem Kreis mit ${r} cm Radius. Wie schnell ist es (in 10⁶ m/s)?`, gegeben: [['m_p', '1,673·10⁻²⁷ kg']], sym: 'v', wert: v, einheit: '· 10⁶ m/s', st: 2, fallen: [{ wert: v * 100, hinweis: 'Den Radius in Meter einsetzen.' }], weg: ['$v = \\frac{e B r}{m_p}$', `$v = \\frac{1{,}602 \\cdot 10^{-19} \\cdot ${tz(B)} \\cdot ${tz(r / 100)}}{1{,}673 \\cdot 10^{-27}}\\,\\frac{\\text{m}}{\\text{s}} = ${tz(v, 2)} \\cdot 10^6\\,\\text{m/s}$`] }; },
        () => { const B = z.aus([0.5, 1, 1.5, 2]); const f = (e * B) / (2 * Math.PI * mp) / 1e6; return { art: 'zahl', frage: `Mit welcher Frequenz kreisen Protonen in einem Zyklotron mit B = ${de(B)} T (in MHz)?`, sym: 'f', wert: f, einheit: 'MHz', st: 2, fallen: [{ wert: f * 2 * Math.PI, hinweis: 'f = 1/T mit T = 2πm/(eB). Das 2π fehlt.' }], weg: ['$f = \\frac{1}{T} = \\frac{e B}{2\\pi m_p}$', `$f = \\frac{1{,}602 \\cdot 10^{-19} \\cdot ${tz(B)}}{2\\pi \\cdot 1{,}673 \\cdot 10^{-27}}\\,\\text{Hz} = ${tz(f, 2)}\\,\\text{MHz}$`] }; },
      ],
      schwer: [
        () => { const U = z.aus([150, 200, 250, 300]), B = z.aus([0.8, 1, 1.2, 1.5]); const r = (Math.sqrt((2 * me * U) / e) / (B * 1e-3)) * 100; return { art: 'zahl', frage: `Elektronen werden aus der Ruhe mit ${U} V beschleunigt und treten senkrecht in ein Feld von ${de(B)} mT ein. Wie groß ist der Bahnradius in cm?`, sym: 'r', wert: r, einheit: 'cm', st: 2, fallen: [{ wert: r / Math.SQRT2, hinweis: 'Aus eU = ½mv² folgt v = √(2eU/m). Die 2 fehlt.' }], weg: [`$v = \\sqrt{\\frac{2 e U}{m_e}} = ${tz(Math.sqrt((2 * e * U) / me) / 1e6, 2)} \\cdot 10^6\\,\\text{m/s}$`, `$r = \\frac{m_e v}{e B} = ${tz(r, 2)}\\,\\text{cm}$`] }; },
        () => { const U = z.aus([500, 1000, 2000]), B = z.aus([50, 100]); const r = (Math.sqrt((2 * mp * U) / e) / (B * 1e-3)) * 100; return { art: 'zahl', frage: `Protonen (beschleunigt mit ${de(U)} V) laufen in einem Feld von ${B} mT. Welchen Durchmesser hat ihre Kreisbahn in cm?`, sym: 'd', wert: 2 * r, einheit: 'cm', st: 1, fallen: [{ wert: r, hinweis: 'Gefragt ist der Durchmesser.' }], weg: [`$v = \\sqrt{\\frac{2 e U}{m_p}} = ${tz(Math.sqrt((2 * e * U) / mp) / 1000, 0)}\\,\\text{km/s}$`, `$r = \\frac{m_p v}{e B} = ${tz(r, 2)}\\,\\text{cm}$`, `$d = 2 r = ${tz(2 * r, 1)}\\,\\text{cm}$`] }; },
        { art: 'offen', frage: 'Zeige, dass nach Beschleunigung mit derselben Spannung ein Alphateilchen auf einem größeren Kreis läuft als ein Proton, und bestimme das Verhältnis der Radien (m_α ≈ 4 m_p, q_α = 2e).', muster: 'Aus q U = ½ m v² und r = m v/(q B) folgt r = √(2 m U / q) / B. Das Verhältnis ist √(m_α/q_α) zu √(m_p/q_p) = √(4/2) = √2. Der Radius ist etwa 1,41-mal so groß.', punkte: ['r = √(2mU/q)/B', 'Verhältnis √2', 'Alphateilchen größer'] },
      ] },
    { id: 'anwendung', titel: 'Nur eA: Filter, e/m, Hall', text: 'Gekreuzte Felder und Messverfahren',
      leicht: [
        { frage: 'Welche Teilchen passieren einen Geschwindigkeitsfilter geradeaus?', richtig: 'alle mit v = E/B', falsch: ['alle mit der Masse E/B', 'nur Elektronen', 'alle mit v = B/E'] },
        { frage: 'Ein Teilchen ist schneller als E/B. Welche Kraft überwiegt im Filter?', richtig: 'die Lorentzkraft', falsch: ['die elektrische Kraft', 'keine, sie sind immer gleich'] },
        { frage: 'Welches Teilchen landet im Massenspektrographen bei gleicher Ladung und Geschwindigkeit weiter vom Eintrittsspalt entfernt?', richtig: 'das schwerere', falsch: ['das leichtere', 'beide an derselben Stelle'] },
        { frage: 'Wozu dient eine Hall-Sonde?', richtig: 'zum Messen der magnetischen Flussdichte', falsch: ['zum Messen der Temperatur', 'zum Erzeugen eines Magnetfeldes'] },
        { art: 'zuordnen', frage: 'Was bedeutet die Größe?', paare: [['e/m', 'spezifische Ladung'], ['E/B', 'durchgelassene Geschwindigkeit'], ['U_H', 'Spannung quer zum Strom']] },
        { frage: 'Warum bestehen Hall-Sonden aus Halbleitern?', richtig: 'Wenige Ladungsträger ergeben eine große Hall-Spannung.', falsch: ['Halbleiter sind magnetisch.', 'In Metallen gibt es keine Lorentzkraft.'] },
      ],
      mittel: [
        () => { const E = z.aus([10, 20, 30, 50]), B = z.aus([100, 200, 250, 500]); return { art: 'zahl', frage: `Ein Geschwindigkeitsfilter hat E = ${E} kV/m und B = ${B} mT. Welche Geschwindigkeit wird durchgelassen (in km/s)?`, sym: 'v', wert: (E / B) * 1000, einheit: 'km/s', st: 1, fallen: [{ wert: E * B / 1000, hinweis: 'v = E/B.' }], weg: ['$v = \\frac{E}{B}$', `$v = \\frac{${E} \\cdot 10^3\\,\\text{V/m}}{${tz(B / 1000)}\\,\\text{T}} = ${tz((E / B) * 1000, 1)} \\cdot 10^3\\,\\text{m/s}$`] }; },
        () => { const U = z.aus([200, 250, 300]), B = z.aus([1, 1.2]), r = +(Math.sqrt((2 * me * U) / e) / (B * 1e-3) * 100).toFixed(1); const q = (2 * U) / ((B * 1e-3) ** 2 * (r / 100) ** 2) / 1e11; return { art: 'zahl', frage: `Fadenstrahlrohr: U = ${U} V, B = ${de(B)} mT, gemessen r = ${de(r)} cm. Berechne e/m in 10¹¹ C/kg.`, sym: 'e/m', wert: q, einheit: '· 10¹¹ C/kg', st: 3, fallen: [{ wert: q / 2, hinweis: 'e/m = 2U/(B²r²). Die 2 fehlt.' }], weg: ['$\\frac{e}{m} = \\frac{2 U}{B^2 r^2}$', `$\\frac{e}{m} = \\frac{2 \\cdot ${U}}{(${tz(B)} \\cdot 10^{-3})^2 \\cdot (${tz(r / 100)})^2}\\,\\frac{\\text{C}}{\\text{kg}} = ${tz(q, 3)} \\cdot 10^{11}\\,\\text{C/kg}$`] }; },
        { frage: 'Im Fadenstrahlrohr wird r um 2 % zu groß abgelesen. Wie wirkt sich das auf e/m aus?', richtig: 'e/m kommt etwa 4 % zu klein heraus.', falsch: ['e/m kommt etwa 2 % zu groß heraus.', 'e/m kommt etwa 4 % zu groß heraus.', 'e/m ändert sich nicht.'] },
      ],
      schwer: [
        () => { const v = z.aus([100, 150, 200]), B = z.aus([200, 250, 400]), A = z.aus([[12, 14], [20, 22], [35, 37]]); const d = (2 * (A[1] - A[0]) * u * v * 1000) / (e * B * 1e-3) * 100; return { art: 'zahl', frage: `Einfach geladene Ionen mit ${A[0]} u und ${A[1]} u treten mit ${v} km/s in ein Feld von ${B} mT ein und durchlaufen Halbkreise. Wie weit liegen ihre Auftreffpunkte auseinander (in cm)?`, gegeben: [['u', '1,6605·10⁻²⁷ kg']], sym: '\\Delta x', wert: d, einheit: 'cm', st: 2, fallen: [{ wert: d / 2, hinweis: 'Nach einem Halbkreis liegt der Auftreffpunkt um den Durchmesser entfernt.' }], weg: ['$\\Delta x = 2 (r_2 - r_1) = \\frac{2 (m_2 - m_1) v}{e B}$', `$\\Delta x = \\frac{2 \\cdot ${A[1] - A[0]} \\cdot 1{,}6605 \\cdot 10^{-27} \\cdot ${v} \\cdot 10^3}{1{,}602 \\cdot 10^{-19} \\cdot ${tz(B / 1000)}}\\,\\text{m} = ${tz(d, 2)}\\,\\text{cm}$`] }; },
        () => { const I = z.aus([5, 10, 20]), B = z.aus([100, 200, 500]), n = z.aus([1, 2, 5]), d = z.aus([0.1, 0.2]); const U = (I * 1e-3 * B * 1e-3) / (n * 1e21 * e * d * 1e-3) * 1000; return { art: 'zahl', frage: `Eine Halbleitersonde (n = ${n} · 10²¹ m⁻³, Dicke ${de(d)} mm) führt ${I} mA in einem Feld von ${B} mT. Wie groß ist die Hall-Spannung in mV?`, sym: 'U_H', wert: U, einheit: 'mV', st: 2, fallen: [{ wert: U / 1000, hinweis: 'Das Ergebnis ist in Volt. Gefragt sind mV.' }], weg: ['$U_H = \\frac{I B}{n e d}$', `$U_H = \\frac{${tz(I / 1000)} \\cdot ${tz(B / 1000)}}{${n} \\cdot 10^{21} \\cdot 1{,}602 \\cdot 10^{-19} \\cdot ${tz(d / 1000, 4)}}\\,\\text{V} = ${tz(U, 2)}\\,\\text{mV}$`] }; },
        { art: 'offen', frage: 'Beschreibe Aufbau und Wirkungsweise eines Massenspektrographen.', muster: 'In der Ionenquelle entstehen Ionen, eine Spannung beschleunigt sie. Im Geschwindigkeitsfilter mit gekreuzten Feldern kommen nur Ionen mit v = E/B durch. Danach laufen sie im Magnetfeld auf Halbkreisen mit r = m v/(q B). Auf dem Detektor liegen verschiedene Massen bei gleicher Ladung an verschiedenen Stellen.', punkte: ['Ionenquelle und Beschleunigung', 'Filter v = E/B', 'Halbkreis, r proportional zu m/q', 'Detektor'] },
      ] },
  ],
};
