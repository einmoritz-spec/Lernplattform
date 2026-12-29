import { aussagen, begriffe, bild } from '../helfer.js';
const B = begriffe([
  ['Stressor', 'Reiz oder Situation, die Stress auslöst'],
  ['Adrenalin', 'Hormon des Nebennierenmarks, wirkt in Sekunden'],
  ['Cortisol', 'Hormon der Nebennierenrinde, stellt bei Stress länger Energie bereit'],
  ['Sympathikus', 'Teil des vegetativen Nervensystems, der auf Leistung schaltet'],
  ['Parasympathikus', 'Teil des vegetativen Nervensystems, der für Erholung sorgt'],
  ['Dopamin', 'Botenstoff im Belohnungssystem'],
  ['Toleranz', 'Gewöhnung, bei der für die gleiche Wirkung immer mehr nötig ist'],
  ['Entzugserscheinungen', 'Beschwerden, wenn ein Suchtmittel fehlt'],
]);
const A = aussagen([
  'Adrenalin erhöht die Herzfrequenz.',
  'Der Parasympathikus fördert die Verdauung.',
  'Dauerstress schwächt das Immunsystem.',
  'Suchtmittel wirken auf das Belohnungssystem.',
  'Auch Glücksspiel kann süchtig machen.',
], [
  ['Stress ist immer schädlich.', 'Kurzer Stress steigert die Leistung. Gefährlich wird er, wenn die Erholung fehlt.'],
  ['Wer süchtig ist, will nur nicht aufhören.', 'Sucht verändert das Gehirn. Betroffene verlieren die Kontrolle und brauchen meist Unterstützung.'],
  ['Cortisol wirkt schneller als Adrenalin.', 'Adrenalin wirkt in Sekunden, Cortisol erst nach Minuten, dafür länger.'],
  ['Der Sympathikus sorgt für guten Schlaf.', 'Er schaltet auf Leistung. Für Ruhe sorgt der Parasympathikus.'],
]);
export default {
  einstieg: 'Herzklopfen vor der Klassenarbeit: Dein Körper bereitet sich auf Kampf oder Flucht vor.',
  abschnitte: [
    { titel: 'Was bei Stress passiert', teile: [
      'Ein **Stressor** ist alles, was der Körper als Herausforderung bewertet: Gefahr, Lärm, Streit, Zeitdruck.',
      { art: 'tabelle', kopf: ['Phase', 'Was abläuft'], zeilen: [['Alarm (Sekunden)', 'Der **Sympathikus** wird aktiv, das Nebennierenmark gibt **Adrenalin** ab'], ['Widerstand (Minuten bis Stunden)', 'Die Nebennierenrinde gibt **Cortisol** ab, mehr Glucose steht bereit'], ['Erschöpfung (Wochen)', 'Der Körper kommt nicht zur Ruhe, Reserven schwinden']] },
      bild('nebenniere', 'Die Nebenniere sitzt auf der Niere.'),
      'Adrenalin lässt Herz und Atmung schneller werden und weitet Bronchien und Muskelgefäße. Verdauung und Fortpflanzung werden gebremst. Danach sorgt der **Parasympathikus** für Erholung.',
      { art: 'tabelle', kopf: ['Sympathikus', 'Parasympathikus'], zeilen: [['Herz schlägt schneller', 'Herz schlägt langsamer'], ['Pupillen weit', 'Pupillen eng'], ['Verdauung gehemmt', 'Verdauung angeregt']] },
      'Stress, den du als Herausforderung erlebst (**Eustress**), macht leistungsfähig. Belastender Stress (**Disstress**) schwächt auf Dauer die Abwehr, stört Schlaf und Lernen und erhöht den Blutdruck. Bewegung, Schlaf, Pausen und Gespräche helfen.',
      { art: 'merke', text: 'Adrenalin wirkt in Sekunden, Cortisol hält die Energie länger bereit.' },
    ] },
    { titel: 'Sucht', teile: [
      'Im Gehirn gibt es ein **Belohnungssystem**. Der Botenstoff **Dopamin** meldet: Das war gut, mach es wieder. Suchtmittel setzen viel mehr davon frei als Essen oder Lob. Das Gehirn passt sich an und braucht immer mehr, das ist die **Toleranz**.',
      { art: 'tabelle', kopf: ['Zeichen einer Abhängigkeit'], zeilen: [['starkes Verlangen'], ['Kontrollverlust: mehr als geplant'], ['Steigerung der Menge'], ['Entzugserscheinungen'], ['anderes wird vernachlässigt']] },
      'Auch Verhalten kann süchtig machen, etwa Glücksspiel oder Computerspiele. **Hilfe:** Suchtberatungsstellen, Schulsozialarbeit, Nummer gegen Kummer 116 111 oder die Sucht- und Drogenhotline.',
      { art: 'merke', text: 'Sucht ist eine Krankheit, keine Charakterschwäche. Je früher man Hilfe holt, desto besser.' },
    ] },
    { titel: 'Häufige Irrtümer', teile: [
      { art: 'irrtum', falsch: 'Stress ist immer schädlich.', richtig: 'Kurzer Stress steigert die Leistung. Gefährlich wird er, wenn die Erholung fehlt.' },
      { art: 'irrtum', falsch: 'Wer süchtig ist, will nur nicht aufhören.', richtig: 'Sucht verändert das Gehirn. Betroffene verlieren die Kontrolle und brauchen meist Unterstützung.' },
    ] },
  ],
  versuche: [
    { titel: 'Puls bei Belastung und Entspannung', frage: 'Lässt sich der Puls durch ruhiges Atmen senken?', material: ['Stoppuhr', 'Tabelle'], schritte: ['Miss deinen Ruhepuls.', 'Löse zwei Minuten unter Zeitdruck Kopfrechenaufgaben, jemand zählt laut herunter. Miss sofort den Puls.', 'Atme danach zwei Minuten lang vier Sekunden ein und sechs Sekunden aus. Miss wieder.', 'Vergleicht die Werte in der Gruppe.'], beobachtung: 'Unter Zeitdruck steigt der Puls bei vielen an, beim langsamen Atmen sinkt er.', auswertung: ['Zeitdruck aktiviert den Sympathikus. Langes Ausatmen fördert den Parasympathikus. Die Werte schwanken stark, deshalb vergleicht man Mittelwerte.'], sicherheit: 'Niemand muss seine Werte zeigen.' },
  ],
  merken: [
    { titel: 'Das Wichtigste', teile: [{ art: 'liste', punkte: ['Adrenalin wirkt in Sekunden, Cortisol hält die Energie länger bereit.', 'Sucht ist eine Krankheit, keine Charakterschwäche. Je früher man Hilfe holt, desto besser.'] }] },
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
        { art: 'sortieren', frage: 'Sympathikus oder Parasympathikus?', gruppen: { Sympathikus: ['Herz schneller', 'Pupillen weit', 'Flucht'], Parasympathikus: ['Verdauung angeregt', 'Herz langsamer', 'Schlaf'] } },
        { frage: 'Welches Hormon wirkt in der Alarmphase sofort?', richtig: 'Adrenalin', falsch: ['Cortisol', 'Insulin', 'Östrogen'] },
        { art: 'zuordnen', frage: 'Zu welchem Zeichen der Sucht passt das Beispiel?', paare: [['„Nur noch eine Runde“ und dann werden es fünf Stunden', 'Kontrollverlust'], ['ohne Zigarette zittrig sein', 'Entzugserscheinung'], ['immer mehr trinken müssen', 'Toleranz']] },
        A.eine,
      ],
      mittel: [
        { art: 'reihenfolge', frage: 'Ordne die Stressreaktion.', folge: ['Hund springt dich an', 'Gehirn bewertet die Lage als gefährlich', 'Sympathikus wird aktiv', 'Nebennierenmark gibt Adrenalin ab', 'Cortisol hält Energie bereit'] },
        { frage: 'Welchen Nutzen hatte es früher, dass bei Stress die Verdauung gehemmt wird?', richtig: 'Mehr Blut und Energie standen den Muskeln zur Verfügung.', falsch: ['Man wurde schneller satt.', 'Der Magen konnte sich erholen.', 'Es entstand mehr Insulin.'] },
        { frage: 'Was hilft nachweislich gegen Dauerstress?', richtig: ['Bewegung', 'ausreichend Schlaf', 'Gespräche mit Freunden'], falsch: ['Alkohol am Abend', 'Pausen streichen'] },
        A.mehrere,
      ],
      schwer: [
        { art: 'offen', frage: 'Vor einer Prüfung hat Tim einen „Blackout“. Danach fällt ihm alles wieder ein. Erkläre und nenne eine Hilfe.', muster: 'Unter starkem Stress stören Botenstoffe wie Noradrenalin und Cortisol das Abrufen aus dem Gedächtnis, der Körper ist auf Flucht eingestellt. Lässt der Stress nach, gelingt der Abruf wieder. Helfen können langsames Ausatmen, zuerst leichte Aufgaben und Üben unter Prüfungsbedingungen.' },
        { art: 'offen', frage: 'Vergleiche, wie Lob und eine Droge auf das Belohnungssystem wirken, und erkläre, warum nur eines davon süchtig macht.', muster: 'Beide führen zur Ausschüttung von Dopamin. Lob oder Essen lösen eine mäßige, kurze Ausschüttung aus. Drogen setzen sehr viel frei oder verhindern den Abbau. Das Gehirn verringert daraufhin die Empfindlichkeit. Normale Freuden wirken kaum noch, und die Dosis muss steigen.' },
        A.berichtige,
      ] },
  ],
};
