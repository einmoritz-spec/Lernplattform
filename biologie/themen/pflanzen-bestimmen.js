import { aussagen, begriffe } from '../helfer.js';
const B = begriffe([
  ['Bestimmungsschlüssel', 'Folge von Fragen, die zum Namen einer Art führt'],
  ['Pflanzenfamilie', 'Gruppe verwandter Pflanzen mit ähnlichem Blütenbau'],
  ['Herbarium', 'Sammlung getrockneter und beschrifteter Pflanzen'],
  ['Kreuzblütler', 'Familie mit vier Kronblättern im Kreuz, zum Beispiel Raps'],
  ['Schmetterlingsblütler', 'Familie mit Fahne, Flügeln und Schiffchen, zum Beispiel Erbse'],
  ['Korbblütler', 'Familie, bei der viele kleine Blüten in einem Korb stehen'],
]);
const A = aussagen([
  'Raps ist ein Kreuzblütler.',
  'Was beim Löwenzahn wie eine Blüte aussieht, besteht aus vielen einzelnen Blüten.',
  'Pflanzen einer Familie haben einen ähnlichen Blütenbau.',
  'Geschützte Pflanzen dürfen nicht gepflückt werden.',
  'Laubbäume lassen sich an ihren Blättern bestimmen.',
], [
  ['Ein Gänseblümchen ist eine einzelne Blüte.', 'Es ist ein Blütenstand aus vielen kleinen Zungen- und Röhrenblüten.'],
  ['Die App hat immer recht.', 'Sie nennt nur die wahrscheinlichste Art. Vor allem bei essbaren und giftigen Pflanzen darf man sich nie auf sie verlassen.'],
  ['Alle Pflanzen mit gelben Blüten gehören zu einer Familie.', 'Entscheidend ist der Bau der Blüte, nicht ihre Farbe.'],
  ['Bärlauch kann man mit keiner anderen Pflanze verwechseln.', 'Er ähnelt den giftigen Blättern von Maiglöckchen und Herbstzeitlose.'],
  ['Nadelbäume verlieren niemals ihre Nadeln.', 'Sie erneuern sie nach und nach, die Lärche wirft sie jeden Herbst ab.'],
]);
export default {
  einstieg: 'Mit genauem Hinsehen und einem Bestimmungsschlüssel zum richtigen Namen.',
  abschnitte: [
    { titel: 'Worauf man achtet', teile: [
      { art: 'liste', punkte: ['**Blattform:** einfach oder zusammengesetzt, rund, gelappt, nadelförmig', '**Blattrand:** glatt, gesägt, gezähnt, gebuchtet', '**Stellung:** gegenständig, wechselständig oder in einer Rosette', '**Blüte:** Anzahl und Form der Kronblätter, Zahl der Staubblätter'] },
    ] },
    { titel: 'Pflanzenfamilien', teile: [
      { art: 'tabelle', kopf: ['Familie', 'Erkennungszeichen', 'Beispiele'], zeilen: [['Kreuzblütler', '4 Kronblätter über Kreuz, 4 lange und 2 kurze Staubblätter', 'Raps, Kohl, Kresse'], ['Rosengewächse', 'meist 5 Kronblätter, viele Staubblätter', 'Apfel, Kirsche, Erdbeere, Hundsrose'], ['Lippenblütler', 'Ober- und Unterlippe, vierkantiger Stängel, Blätter gegenständig', 'Taubnessel, Salbei, Minze'], ['Schmetterlingsblütler', 'Fahne, Flügel, Schiffchen, Hülsenfrucht', 'Erbse, Klee, Bohne'], ['Korbblütler', 'viele kleine Blüten bilden einen Korb', 'Sonnenblume, Löwenzahn, Gänseblümchen']] },
      { art: 'merke', text: 'Wer zu einer Familie gehört, entscheidet vor allem der Bau der Blüte, nicht Größe oder Farbe.' },
    ] },
    { titel: 'Der Bestimmungsschlüssel', teile: [
      'Bei jedem Schritt wählst du zwischen zwei Möglichkeiten, bis nur ein Name übrig bleibt. Apps erkennen Pflanzen auf Fotos. Prüfe den Vorschlag trotzdem an den Merkmalen und am Fundort.',
      { art: 'modul', id: 'schluessel-baum' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Ein Gänseblümchen ist eine einzelne Blüte.', richtig: 'Es ist ein Blütenstand aus vielen kleinen Zungen- und Röhrenblüten.' },
      { art: 'irrtum', falsch: 'Die App hat immer recht.', richtig: 'Sie nennt nur die wahrscheinlichste Art. Vor allem bei essbaren und giftigen Pflanzen darf man sich nie auf sie verlassen.' },
    ] },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Wer zu einer Familie gehört, entscheidet vor allem der Bau der Blüte, nicht Größe oder Farbe.'] }] },
    { titel: 'Wichtige Begriffe', teile: [B.tabelle] },
  ],
  uebungen: [
    { id: 'begriffe', titel: 'Begriffe', text: 'Fachwörter kennen und erklären.',
      leicht: [
        B.welcher,
        B.zuordnen,
      ],
      mittel: [
        B.bedeutung,
        B.zuordnen6,
      ],
      schwer: [
        B.erklaere,
        A.fehler,
        B.paar,
      ] },
    { id: 'anwenden', titel: 'Verstehen und anwenden', text: 'Aussagen prüfen, Beispiele deuten, begründen.',
      leicht: [
        { art: 'zuordnen', frage: 'Ordne die Pflanze ihrer Familie zu.', paare: [['Raps', 'Kreuzblütler'], ['Apfel', 'Rosengewächse'], ['Erbse', 'Schmetterlingsblütler'], ['Sonnenblume', 'Korbblütler'], ['Taubnessel', 'Lippenblütler']] },
        { frage: 'Eine Blüte hat vier Kronblätter in Kreuzform. Welche Familie ist es wahrscheinlich?', richtig: 'Kreuzblütler', falsch: ['Korbblütler', 'Lippenblütler', 'Rosengewächse'] },
        A.eine,
      ],
      mittel: [
        { frage: 'Welche Merkmale passen zu Lippenblütlern?', richtig: ['vierkantiger Stängel', 'Ober- und Unterlippe'], falsch: ['vier Kronblätter über Kreuz', 'Hülsenfrucht'] },
        { frage: 'Weshalb gehören Erdbeere und Apfelbaum zur selben Familie, obwohl sie so verschieden aussehen?', richtig: 'Ihre Blüten sind gleich gebaut.', falsch: ['Beide tragen rote Früchte.', 'Beide wachsen im Garten.', 'Beide schmecken süß.'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Bärlauch riecht nach Knoblauch, das giftige Maiglöckchen sieht im Blatt sehr ähnlich aus. Warum reicht ein Foto in der App nicht, und wie kannst du sie unterscheiden?', muster: 'Eine Verwechslung kann tödlich sein, und die App nennt nur eine Wahrscheinlichkeit. Beim Bärlauch hat jedes Blatt einen eigenen Stiel aus dem Boden, die Unterseite ist matt. Beim Maiglöckchen sitzen meist zwei Blätter an einem gemeinsamen Stängel, die Unterseite glänzt. Der Geruch täuscht, weil er an den Fingern haften bleibt. Im Zweifel stehen lassen.' },
        { art: 'offen', frage: 'Schreibe einen Schlüssel mit höchstens drei Fragen für Eiche, Rosskastanie, Fichte und Birke.', muster: 'Zum Beispiel: 1. Nadeln? ja: Fichte, nein: weiter zu 2. 2. Blatt aus mehreren Teilblättern zusammengesetzt? ja: Rosskastanie, nein: weiter zu 3. 3. Blattrand rund gebuchtet? ja: Eiche, nein (doppelt gesägt, dreieckig bis rautenförmig): Birke. Jede Frage hat genau zwei Antworten.' },
        A.berichtige,
      ] },
  ],
};
