import { z, de, tz } from '../../gemeinsam/nawi/js/kern.js';

// s(t)-Diagramm als SVG. linien: [{ p: [[t, s], …], f: 'blau', name }]
function diagramm(linien, { tMax, sMax, dt, ds, breit = 380, alt }) {
  const X = (t) => 46 + (t / tMax) * 296, Y = (s) => 224 - (s / sMax) * 196;
  const T = (x, y, t, a = 'middle', f = 'var(--text)') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" fill="${f}">${t}</text>`;
  const L = (x1, y1, x2, y2, f, w = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${f}" stroke-width="${w}"/>`;
  let g = '';
  for (let t = 0; t <= tMax; t += dt) g += L(X(t), Y(0), X(t), Y(sMax), 'var(--linie-stark)') + T(X(t), 242, de(t));
  for (let s = 0; s <= sMax; s += ds) g += L(X(0), Y(s), X(tMax), Y(s), 'var(--linie-stark)') + (s && (sMax / ds <= 9 || Math.round(s / ds) % 2 === 0) ? T(40, Y(s) + 5, de(s), 'end') : '');
  g += L(46, 224, 350, 224, 'var(--text)', 2) + L(46, 224, 46, 20, 'var(--text)', 2) + T(352, 258, 't in s', 'end') + T(8, 16, 's in m', 'start');
  linien.forEach((l) => { g += `<polyline points="${l.p.map(([t, s]) => `${X(t)},${Y(s)}`).join(' ')}" fill="none" stroke="var(--z-${l.f || 'blau'})" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`; });
  linien.forEach((l) => { if (!l.name) return; const [t, s] = l.p.at(-1); g += `<circle cx="${X(t)}" cy="${Y(s)}" r="11" fill="var(--z-${l.f})"/><text x="${X(t)}" y="${Y(s) + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--flaeche)">${l.name}</text>`; });
  const text = alt || 'Weg-Zeit-Diagramm. ' + linien.map((l) => `${l.name ? `Linie ${l.name}: ` : 'Linie '}durch die Punkte ${l.p.map(([t, s]) => `(${de(t)} s | ${de(s)} m)`).join(', ')}`).join('. ');
  return { svg: `<svg viewBox="0 0 360 264" role="img" aria-label="${text}">${g}</svg>`, alt: text, breit };
}
const gerade = (v, tMax, f = 'blau', name = '') => ({ p: [[0, 0], [tMax, v * tMax]], f, name });
const DREI = diagramm([{ p: [[0, 0], [4, 16], [7, 16], [10, 22]] }], { tMax: 10, sMax: 24, dt: 1, ds: 2 });
const ZWEI = diagramm([gerade(5, 8, 'violett', 'A'), gerade(2, 8, 'orange', 'B')], { tMax: 10, sMax: 40, dt: 2, ds: 10 });
const KURVE = diagramm([{ p: [0, 1, 2, 3, 4, 5, 6].map((t) => [t, t * t]) }], { tMax: 6, sMax: 40, dt: 1, ds: 10, alt: 'Weg-Zeit-Diagramm mit einer Kurve, die immer steiler wird.' });

export default {
  einstieg: 'Eine Lauf-App zeichnet nach dem Training eine Linie, die mal steil und mal flach verläuft. Aus ihr kannst du ablesen, wann du schnell warst und wann du stehen geblieben bist.',
  abschnitte: [
    { titel: 'Vom Messen zum Diagramm', teile: [
      'Ein Läufer wird alle 2 Sekunden beobachtet. Für jeden Zeitpunkt notiert man, welchen Weg $s$ er seit dem Start zurückgelegt hat.',
      { art: 'tabelle', kopf: ['Zeit t in s', '0', '2', '4', '6', '8'], zeilen: [['Weg s in m', '0', '6', '12', '18', '24']] },
      'Jedes Wertepaar wird ein Punkt. Die Zeit kommt auf die waagerechte Achse, der Weg auf die senkrechte. Die Verbindung der Punkte ist das **Weg-Zeit-Diagramm**, kurz $s(t)$-Diagramm (gesprochen: s von t).',
      { art: 'bild', ...diagramm([{ p: [[0, 0], [2, 6], [4, 12], [6, 18], [8, 24]] }], { tMax: 10, sMax: 30, dt: 2, ds: 6 }) },
      { art: 'liste', nummern: true, punkte: ['Achsen zeichnen und mit Größe und Einheit beschriften.', 'Die Teilung so wählen, dass alle Werte Platz haben. Gleiche Schritte bedeuten gleiche Abstände.', 'Punkte genau eintragen.', 'Punkte verbinden.'] },
    ] },
    { titel: 'Läufer und Diagramm', teile: [
      { art: 'modul', laden: () => import('../module/bewegungsdiagramme-lauf.js'), titel: 'Ein Lauf in drei Abschnitten', text: 'Stelle drei Geschwindigkeiten ein und drücke Start. Probiere eine Pause (0 m/s) und vergleiche, wie steil die Abschnitte sind.' },
      { art: 'merke', text: 'Je **steiler** die Linie, desto größer die Geschwindigkeit. Eine **waagerechte** Linie heißt: Der Körper steht.' },
      { art: 'irrtum', falsch: 'Das Diagramm zeigt die Form des Weges. Eine ansteigende Linie bedeutet, dass es bergauf geht.', richtig: 'Das Diagramm ist keine Landkarte. Es zeigt nur, welcher Weg zu welcher Zeit geschafft ist.' },
    ] },
    { titel: 'Ablesen und Geschwindigkeit berechnen', teile: [
      'Zum Ablesen gehst du von der Zeit senkrecht nach oben bis zur Linie und dann waagerecht zur Weg-Achse. Umgekehrt findest du zu einem Weg die Zeit.',
      'Für die Geschwindigkeit liest du an einem Punkt Weg und Zeit ab und teilst: $v = \\dfrac{s}{t}$. Das geht so bei Geraden, die im Nullpunkt beginnen. Sonst nimmst du den Weg, der **in diesem Abschnitt** dazukommt, und die Zeit, die dabei vergeht.',
      { art: 'bild', ...DREI },
      { art: 'beispiel', aufgabe: 'Wie schnell ist der Körper im Diagramm in den drei Abschnitten?', schritte: ['0 s bis 4 s: 16 m in 4 s, also $4\\,\\frac{\\text{m}}{\\text{s}}$.', '4 s bis 7 s: Es kommt kein Weg dazu, also $0\\,\\frac{\\text{m}}{\\text{s}}$. Er steht.', '7 s bis 10 s: $22\\,\\text{m} - 16\\,\\text{m} = 6\\,\\text{m}$ in 3 s, also $2\\,\\frac{\\text{m}}{\\text{s}}$.'] },
    ] },
    { titel: 'Bewegungen vergleichen', teile: [
      'Eine **gleichförmige** Bewegung gibt im $s(t)$-Diagramm eine gerade Linie. Bei einer **ungleichförmigen** Bewegung ist die Linie gekrümmt oder geknickt. Zeichnet man zwei Bewegungen in dasselbe Diagramm, zeigt ein **Schnittpunkt**: Zur selben Zeit sind beide gleich weit gekommen.',
      { art: 'modul', laden: () => import('../module/bewegungsdiagramme-vergleich.js'), titel: 'Wer holt wen ein?', text: 'A startet mit Vorsprung. Verändere die beiden Geschwindigkeiten und den Vorsprung, bis B genau nach 10 s gleichauf ist.' },
      { art: 'mehr', titel: 'Diagramme mit dem Smartphone', teile: ['Manche Apps nehmen Bewegungen auf und zeichnen das Diagramm selbst, etwa aus einem Video oder mit dem Ortungsdienst beim Laufen. Sie messen nur Punkt für Punkt, deshalb ist die Linie oft etwas zackig, auch wenn du gleichmäßig gelaufen bist.'] },
    ] },
  ],
  versuche: [
    { titel: 'Dein Lauf als Diagramm', frage: 'Wie sieht dein eigener Weg im Diagramm aus?',
      material: ['Maßband', 'Kreide', 'Stoppuhr mit Zwischenzeiten (Rundentaste)', 'kariertes Papier, Lineal', 'eine zweite Person'],
      sicherheit: 'Nur auf einem freien Platz ohne Verkehr.',
      schritte: ['Zeichnet alle 5 m eine Marke, insgesamt 20 m.', 'Gehe die Strecke gleichmäßig. Die andere Person drückt bei jeder Marke die Zwischenzeit.', 'Wiederhole den Lauf: erst gehen, in der Mitte 5 s stehen, dann rennen.', 'Zeichne beide Läufe in ein Diagramm.'],
      beobachtung: 'Beim gleichmäßigen Gehen liegen die Punkte fast auf einer Geraden. Beim zweiten Lauf hat die Linie einen flachen Anfang, ein waagerechtes Stück und einen steilen Teil.',
      auswertung: ['Kleine Abweichungen von der Geraden kommen vom ungleichmäßigen Gehen und vom Stoppen mit der Hand. Die Steilheit zeigt dein Tempo.'] },
    { titel: 'Luftblase im Schlauch', frage: 'Bewegt sich eine Luftblase gleichförmig?',
      material: ['durchsichtiger Schlauch oder lange schmale Flasche mit Deckel', 'Wasser', 'Klebeband als Marken', 'Stoppuhr', 'Lineal'],
      schritte: ['Fülle das Gefäß fast ganz mit Wasser, sodass eine kleine Blase bleibt, und verschließe es.', 'Klebe alle 10 cm eine Marke an.', 'Stelle es senkrecht, drehe es um und stoppe die Zeiten an den Marken.', 'Zeichne das Diagramm.'],
      beobachtung: 'Nach einem kurzen Anfang braucht die Blase für jeden Abschnitt etwa gleich lang. In weiten Flaschen steigt sie sehr schnell und lässt sich schwer stoppen.',
      auswertung: ['Die Punkte liegen nahezu auf einer Geraden: Die Blase steigt fast gleichförmig.'] },
  ],
  merken: [
    { titel: 'Achsen', text: 'Waagerecht die Zeit $t$, senkrecht der Weg $s$, jeweils mit Einheit.' },
    { titel: 'Steilheit', text: 'Steiler heißt schneller. Waagerecht heißt Stillstand.' },
    { titel: 'Gleichförmig', text: 'Die Linie ist gerade. In doppelter Zeit kommt doppelt so viel Weg dazu.' },
    { titel: 'Geschwindigkeit', text: 'Dazugekommenen Weg durch die dafür gebrauchte Zeit teilen.' },
    { titel: 'Zwei Linien', text: 'Am Schnittpunkt sind beide zur selben Zeit am selben Ort, wenn beide vom selben Startpunkt aus messen und in dieselbe Richtung laufen.' },
  ],
  uebungen: [
    { id: 'ablesen', titel: 'Diagramme ablesen', text: 'Wege, Zeiten, Geschwindigkeiten',
      leicht: [
        () => { const v = z.ganz(2, 6), t = z.ganz(2, 8), was = z.aus(['s', 't']), bild = diagramm([gerade(v, 8)], { tMax: 10, sMax: v * 10, dt: 1, ds: v }); return was === 's' ? { art: 'zahl', frage: `Welcher Weg ist nach ${t} s geschafft?`, bild, wert: v * t, einheit: 'm', tol: 0.001, weg: [`Bei ${t} s senkrecht zur Linie, dann waagerecht zur Weg-Achse: ${v * t} m.`] } : { art: 'zahl', frage: `Nach welcher Zeit sind ${v * t} m geschafft?`, bild, wert: t, einheit: 's', tol: 0.001, weg: [`Bei ${v * t} m waagerecht zur Linie, dann senkrecht zur Zeit-Achse: ${t} s.`] }; },
      ],
      mittel: [
        () => { const v = z.ganz(2, 8), tE = z.aus([6, 8, 10]); return { art: 'zahl', frage: 'Wie groß ist die Geschwindigkeit?', bild: diagramm([gerade(v, tE)], { tMax: 10, sMax: v * 10, dt: 2, ds: v * 2 }), sym: 'v', wert: v, einheit: 'm/s', tol: 0.001, fallen: [{ wert: v * tE, hinweis: 'Das ist der Weg am Ende. Teile ihn durch die Zeit.' }, { wert: 1 / v, hinweis: 'Weg durch Zeit, nicht umgekehrt.' }], weg: [`Ablesen: nach ${tE} s sind es ${v * tE} m.`, `$v = \\dfrac{${v * tE}\\,\\text{m}}{${tE}\\,\\text{s}} = ${v}\\,\\frac{\\text{m}}{\\text{s}}$`] }; },
        () => { const a = z.ganz(4, 6), b = z.ganz(1, 3), erst = z.aus(['A', 'B']), va = erst === 'A' ? a : b, vb = erst === 'A' ? b : a, langsam = z.aus([false, true]), ant = langsam ? (erst === 'A' ? 'B' : 'A') : erst; return { frage: `Welcher Körper ist ${langsam ? 'langsamer' : 'schneller'}?`, bild: diagramm([gerade(va, 8, 'violett', 'A'), gerade(vb, 8, 'orange', 'B')], { tMax: 10, sMax: 50, dt: 2, ds: 10 }), richtig: ant, falsch: [ant === 'A' ? 'B' : 'A', 'beide gleich schnell'], warum: { [ant === 'A' ? 'B' : 'A']: 'Vergleiche, wie viel Weg bei jeder Linie in derselben Zeit dazukommt.', 'beide gleich schnell': 'Gleich schnell wären sie nur bei gleich steilen Linien.' }, reihenfolge: ['A', 'B', 'beide gleich schnell'], erkl: 'Die steilere Linie gehört zum schnelleren Körper, die flachere zum langsameren.' }; },
      ],
      schwer: [
        () => { const v1 = z.ganz(3, 5), v3 = z.ganz(1, 2), p = z.ganz(2, 3), was = z.aus([1, 3]), s1 = v1 * 4, t2 = 4 + p, s3 = s1 + v3 * 4, bild = diagramm([{ p: [[0, 0], [4, s1], [t2, s1], [t2 + 4, s3]] }], { tMax: 12, sMax: 28, dt: 1, ds: 2 }); return was === 1 ? { art: 'zahl', frage: 'Wie groß ist die Durchschnittsgeschwindigkeit über die ganze Bewegung? Runde auf eine Nachkommastelle.', bild, sym: 'v', wert: s3 / (t2 + 4), einheit: 'm/s', tol: 0.03, fallen: [{ wert: (v1 + v3) / 2, hinweis: 'Teile den ganzen Weg durch die ganze Zeit, die Pause zählt mit.' }, { wert: s3 / 8, hinweis: 'Die Pause gehört zur Gesamtzeit.' }], weg: [`Ganzer Weg: ${s3} m, ganze Zeit: ${t2 + 4} s.`, `$v = \\dfrac{${s3}\\,\\text{m}}{${t2 + 4}\\,\\text{s}} \\approx ${tz(s3 / (t2 + 4), 1)}\\,\\frac{\\text{m}}{\\text{s}}$`] } : { art: 'zahl', frage: 'Wie groß ist die Geschwindigkeit im letzten Abschnitt?', bild, sym: 'v', wert: v3, einheit: 'm/s', tol: 0.001, fallen: [{ wert: s3 / (t2 + 4), hinweis: 'Nimm nur den Weg und die Zeit des letzten Abschnitts.' }, { wert: s3 / 4, hinweis: 'Zieh den Weg ab, der schon vorher geschafft war.' }], weg: [`Weg im Abschnitt: $${s3}\\,\\text{m} - ${s1}\\,\\text{m} = ${s3 - s1}\\,\\text{m}$`, `Zeit im Abschnitt: $${t2 + 4}\\,\\text{s} - ${t2}\\,\\text{s} = 4\\,\\text{s}$`, `$v = \\dfrac{${s3 - s1}\\,\\text{m}}{4\\,\\text{s}} = ${v3}\\,\\frac{\\text{m}}{\\text{s}}$`] }; },
        () => { const va = z.ganz(1, 3), vb = va + z.ganz(1, 3), t = z.ganz(3, 7), d = (vb - va) * t; return { art: 'zahl', frage: 'B startet hinter A. Nach welcher Zeit hat B den Körper A eingeholt? Beide Wege werden von der Startstelle von B aus gemessen.', bild: diagramm([{ p: [[0, d], [8, d + va * 8]], f: 'violett', name: 'A' }, gerade(vb, 8, 'orange', 'B')], { tMax: 10, sMax: 50, dt: 1, ds: 5 }), wert: t, einheit: 's', tol: 0.001, weg: [`Die Linien schneiden sich bei ${t} s (und ${vb * t} m). Dort sind beide am selben Ort.`] }; },
      ] },
    { id: 'deuten', titel: 'Diagramme deuten', text: 'Linien in Worte fassen',
      leicht: [
        { frage: 'Was bedeutet ein waagerechtes Stück im $s(t)$-Diagramm?', richtig: 'Der Körper steht.', falsch: ['Er fährt gleichmäßig auf ebener Straße.', 'Er fährt sehr schnell.'], warum: { 'Er fährt gleichmäßig auf ebener Straße.': 'Waagerecht heißt: Die Zeit läuft weiter, aber es kommt kein Weg dazu.' }, erkl: 'Die Zeit läuft weiter, aber der Weg ändert sich nicht.' },
        { frage: 'Was steht auf der waagerechten Achse?', richtig: 'die Zeit', falsch: ['der Weg', 'die Geschwindigkeit'], warum: { 'der Weg': 'Der Weg steht auf der senkrechten Achse.', 'die Geschwindigkeit': 'Die Geschwindigkeit liest man aus der Steigung, sie hat hier keine eigene Achse.' }, erkl: 'Im $s(t)$-Diagramm steht die Zeit unten, der Weg nach oben.' },
        { frage: 'Zwei Geraden beginnen im Nullpunkt. Welche gehört zum schnelleren Körper?', richtig: 'die steilere', falsch: ['die flachere', 'die kürzere'], warum: { 'die flachere': 'Eine flachere Linie bedeutet weniger Weg pro Sekunde.', 'die kürzere': 'Die Länge der Linie zeigt nur, wie lange gemessen wurde.' }, erkl: 'Steiler heißt: in derselben Zeit mehr Weg.' },
        { frage: 'Welche Linie gehört zu einer gleichförmigen Bewegung?', richtig: 'eine ansteigende Gerade', falsch: ['eine Kurve, die immer steiler wird', 'eine Zickzacklinie'], warum: { 'eine Kurve, die immer steiler wird': 'Wird sie steiler, wächst die Geschwindigkeit.', 'eine Zickzacklinie': 'Im Zickzack ginge der Weg auch zurück, das Tempo ändert sich sprunghaft.' }, erkl: 'Gleiche Zeiten bringen gleiche Wege, deshalb steigt die Linie überall gleich steil.' },
        { frage: 'Im Diagramm: In welchem Zeitraum steht der Körper?', bild: DREI, richtig: 'von 4 s bis 7 s', falsch: ['von 0 s bis 4 s', 'von 7 s bis 10 s'], warum: { 'von 0 s bis 4 s': 'Von 0 s bis 4 s wächst der Weg, der Körper bewegt sich.', 'von 7 s bis 10 s': 'Von 7 s bis 10 s steigt die Linie wieder.' }, erkl: 'Dort verläuft die Linie waagerecht, der Weg bleibt bei 16 m.' },
        { frage: 'Welcher Körper ist nach 8 s weiter gekommen?', bild: ZWEI, richtig: 'A', falsch: ['B', 'beide gleich weit'], warum: { 'B': 'B hat nach 8 s erst 16 m geschafft.', 'beide gleich weit': 'Die Linien liegen bei 8 s verschieden hoch.' }, erkl: 'Der zurückgelegte Weg ist der Wert auf der senkrechten Achse bei 8 s.' },
      ],
      mittel: [
        { frage: 'Wie bewegt sich der Körper?', bild: KURVE, richtig: 'Er wird immer schneller.', falsch: ['Er fährt einen Berg hinauf.', 'Er wird immer langsamer.', 'Er bewegt sich gleichförmig.'], warum: { 'Er fährt einen Berg hinauf.': 'Das Diagramm ist keine Landschaft. Es zeigt Weg und Zeit.' }, erkl: 'Die Kurve wird immer steiler, also schafft er in jeder Sekunde mehr Weg als in der davor.' },
        { art: 'reihenfolge', frage: 'Ordne, was im Diagramm nacheinander passiert.', bild: DREI, folge: ['Der Körper bewegt sich schnell.', 'Er bleibt stehen.', 'Er bewegt sich langsamer als am Anfang.'], erkl: 'Lies von links nach rechts: steil, dann waagerecht, dann weniger steil.' },
        { art: 'zuordnen', frage: 'Ordne die Beschreibung der Linie zu.', paare: [['steht', 'waagerecht'], ['gleich schnell', 'ansteigende Gerade'], ['wird schneller', 'Kurve wird steiler'], ['wird langsamer', 'Kurve wird flacher']], erkl: 'Die Steigung der Linie ist die Geschwindigkeit. Ändert sie sich, ist die Linie gekrümmt.' },
        { art: 'offen', frage: 'Erzähle eine Geschichte zu diesem Diagramm, zum Beispiel über einen Schulweg.', bild: DREI, muster: 'Lisa läuft 4 s lang zügig 16 m bis zur Ampel. Dort wartet sie 3 s. Danach geht sie langsamer weiter und schafft in 3 s noch 6 m.', punkte: ['erst schnell', 'dann Stillstand', 'dann langsamer'], erkl: 'Jede Geschichte passt, die erst zügig, dann mit Pause und danach langsamer verläuft.' },
        { frage: 'Welche Geschwindigkeit hat B?', bild: ZWEI, richtig: '2 m/s', falsch: ['5 m/s', '16 m/s'], warum: { '5 m/s': '5 m/s ist die Geschwindigkeit von A.', '16 m/s': '16 ist der Weg in Metern, noch nicht durch die Zeit geteilt.' }, erkl: 'B schafft 16 m in 8 s, das sind in jeder Sekunde 2 m.' },
        { art: 'luecken', frage: 'Setze ein.', text: 'Bei einer gleichförmigen Bewegung gehört zur doppelten Zeit der {doppelte} Weg. Die Linie ist eine {Gerade}.', dazu: ['halbe', 'Kurve'], erkl: 'Weg und Zeit sind dann proportional.' },
      ],
      schwer: [
        { art: 'offen', frage: 'Nimm die Werte t: 0, 1, 2, 3, 4 s und s: 0, 3, 6, 9, 12 m. Zeichne das Diagramm ins Heft. Ist die Bewegung gleichförmig? Wie groß ist v?', muster: 'Die Punkte liegen auf einer Geraden durch den Nullpunkt. In jeder Sekunde kommen 3 m dazu. Die Bewegung ist gleichförmig mit 3 m/s.', punkte: ['Achsen mit t in s und s in m', 'Punkte auf einer Geraden', 'gleichförmig', '3 m/s'], erkl: 'Liegen die Punkte auf einer Geraden durch den Nullpunkt, ist der Quotient aus Weg und Zeit überall gleich.' },
        { frage: 'Kann eine Linie im Diagramm (Weg seit dem Start) wieder nach unten gehen?', richtig: 'Nein, der zurückgelegte Weg wird nie kleiner.', falsch: ['Ja, sobald es auf der Strecke bergab geht.', 'Ja, sobald der Körper wieder langsamer wird.'], warum: { 'Ja, sobald es auf der Strecke bergab geht.': 'Das Diagramm zeigt den Weg, nicht die Höhe in der Landschaft.', 'Ja, sobald der Körper wieder langsamer wird.': 'Langsamer werden macht die Linie nur flacher, sie steigt trotzdem weiter.' }, erkl: 'Auch wer zurückläuft, sammelt weiter Weg. Die Linie kann höchstens waagerecht werden.' },
        { frage: 'Zwei Linien im selben Diagramm kreuzen sich. Beide messen von derselben Stelle in dieselbe Richtung. Was heißt das?', richtig: 'Zu diesem Zeitpunkt sind beide am selben Ort.', falsch: ['Beide sind dort gleich schnell.', 'Beide stoßen dort immer zusammen.'], warum: { 'Beide sind dort gleich schnell.': 'Gleich schnell wären sie bei gleicher Steilheit.' }, erkl: 'Am Kreuzungspunkt gehört zur selben Zeit derselbe Weg.' },
        { art: 'offen', frage: 'Zwei Linien verlaufen parallel, die eine liegt höher. Was sagt das über die beiden Körper?', muster: 'Beide sind gleich schnell, weil die Linien gleich steil sind. Der eine hat einen Vorsprung, der gleich bleibt.', punkte: ['gleiche Geschwindigkeit', 'gleich bleibender Vorsprung'], erkl: 'Die Steigung zeigt das Tempo, die Höhe zeigt, wie weit jemand schon ist.' },
        { frage: 'A fährt mit 3 m/s, B mit 5 m/s. A hat 20 m Vorsprung. Wann holt B ihn ein?', richtig: 'nach 10 s', falsch: ['nach 4 s', 'nach 20 s'], erkl: 'B holt in jeder Sekunde 2 m auf, für 20 m braucht er 10 s.', warum: { 'nach 4 s': 'Du hast 20 m durch 5 m/s geteilt. Dabei läuft A in der Zeit aber weiter.', 'nach 20 s': '20 m durch 1 m/s passt nicht: Der Unterschied der Geschwindigkeiten ist 2 m/s.' } },
        { art: 'zahl', frage: 'Nach 6 s ist ein gleichförmig fahrendes Rad 27 m weit. Welchen Weg zeigt das Diagramm bei 10 s?', wert: 45, einheit: 'm', fallen: [{ wert: 31, hinweis: 'In jeder Sekunde kommt derselbe Weg dazu, nicht 1 m.' }], weg: ['In 1 s: $27\\,\\text{m} : 6 = 4{,}5\\,\\text{m}$', 'In 10 s: $10 \\cdot 4{,}5\\,\\text{m} = 45\\,\\text{m}$'] },
      ] },
  ],
};
