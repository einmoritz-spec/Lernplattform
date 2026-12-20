/* Arbeitsblatt – Regeln für Deutsch (Merkkästen) nach Duden „Die Grundschulgrammatik“ (gsg, 2013) und
   „So schreibe ich fehlerfrei“ (ssf, 2016). Drei Wege aufs Blatt:
   1. Schalter „Merkkasten“ an den Deutsch-Bausteinen: die Regel zum gewählten Modus steht über der Aufgabe.
   2. Baustein „Regel“ (nur über die Sammlung „Arbeitsblätter“ → Ansicht „Regeln“ eines Bereichs, nicht in der Liste).
   3. Themenseiten schlagen ein Blatt mit Merkkasten vor (vorschlaege.js).
   Titel und Text werden übersetzt (sprachen-neu-duden.js), das Beispiel bleibt deutsch. Beleg (q, s) steht nur hier. */
(() => {
"use strict";
const { satz, S, PT, r2, baustein } = AB;
const GELB = "#e0a400", HELL = "#fff8de";

/* Wortarten-Farben für alle Deutsch-Bausteine (an- und abschaltbar). Recherche 15.12.2026: Üblich in Grundschulen sind
   Nomen blau, Verben rot, Adjektive grün (z. B. Landesbildungsserver BW, ISB Bayern). Die übrigen Wortarten folgen
   den Montessori-Wortartensymbolen, wo das nicht mit Blau/Rot/Grün kollidiert: Artikel als Begleiter des Nomens hellblau
   (Montessori: kleine blaue Pyramide; Bayern unterstreicht Nomen, Artikel und Pronomen blau), Pronomen violett, Adverb orange
   (Beiwort zum Verb, nahe Rot), Konjunktion rosa. Präposition (Montessori grün) braun, weil Grün schon das Adjektiv ist;
   Zahlwort hellgrün (Zahladjektiv, nahe dem Adjektiv). */
const WF = AB.WORTART_FARBEN = {
  N: ["Nomen", "#2d6cdf"], Ar: ["Artikel", "#6aa8f2"], Pr: ["Pronomen", "#8e44ad"],
  V: ["Verb", "#e5484d"], Av: ["Adverb", "#f08c00"],
  A: ["Adjektiv", "#22a35a"], Z: ["Zahlwort", "#7cc35b"],
  P: ["Präposition", "#9a6b3f"], K: ["Konjunktion", "#d6336c"],
};
/* Fachwörter im Regeltext, die farbig werden */
const BEGRIFF = [[/^(Nomen|Namenw(ö|o)rt(er)?)$/, "N"], [/^(Artikel|Begleiter)$/, "Ar"], [/^Pronomen$/, "Pr"], [/^Verb(en|s)?$/, "V"], [/^Adverb(ien)?$/, "Av"],
  [/^Adjektiv(e|en)?$/, "A"], [/^Zahlw(ö|o)rt(er)?$/, "Z"], [/^Präposition(en)?$/, "P"], [/^Konjunktion(en)?$/, "K"], [/^Bindew(ö|o)rt(er)?$/, "K"], [/^Personalpronomen$/, "Pr"], [/^Possessivpronomen$/, "Pr"]];
/* Text → Läufe: Fachwörter farbig und fett; im Beispiel {N|Wort} farbig */
const farbLaeufe = (t, an, beispiel, fett = false) => {
  const runs = [], aus = Array.isArray(an) ? an : null, ein = k => an && !(aus && aus.includes(k));
  if (beispiel) {
    let r; const re = /\{(\w+)\|([^}]*)\}/g; let p = 0;
    while ((r = re.exec(t))) { if (r.index > p) runs.push({ t: t.slice(p, r.index), i: true, farbe: "#3d4a57" }); runs.push({ t: r[2], i: true, ziel: WF[r[1]] ? r[1] : null, ...(ein(r[1]) && WF[r[1]] ? { farbe: WF[r[1]][1], b: true } : { farbe: "#3d4a57" }) }); p = re.lastIndex; }
    if (p < t.length) runs.push({ t: t.slice(p), i: true, farbe: "#3d4a57" });
    return runs;
  }
  for (const teil of t.split(/(\s+|[,.:;?!()])/)) { if (!teil) continue; const k = BEGRIFF.find(([re]) => re.test(teil));
    runs.push(k ? { t: teil, ziel: k[1], ...(ein(k[1]) ? { b: true, farbe: WF[k[1]][1] } : fett ? { b: true } : {}) } : fett ? { t: teil, b: true } : { t: teil }); }
  return runs;
};
const ohneMarken = t => String(t || "").replace(/\{\w+\|([^}]*)\}/g, "$1");
AB.ohneWortartMarken = ohneMarken;

/* id: { titel, text, bsp, bereich, gruppe, q, s } – Titel, Text und Beispiele wörtlich aus dem Buch (ganze Sätze, nur ausgewählt, nie umformuliert) */
const R = AB.REGELN = {
  "nomen-gross": { titel: "Nomen / Substantiv", text: "Wörter, die mit einem großen Anfangsbuchstaben geschrieben werden, sind Nomen. Mit Nomen bezeichnet man Lebewesen, Pflanzen und Gegenstände. Mit Nomen bezeichnet man auch etwas Nichtgegenständliches.",
    bsp: "{Ar|die} {N|Spinne}, {Ar|das} {N|Buch}, {N|Berlin}, {Ar|die} {N|Freude}, {Ar|der} {N|Traum}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "8–9" },
  "nomen-artikel": { titel: "Genus (Geschlecht des Nomens)", text: "Jedes Nomen hat ein Genus. Das Geschlecht des Nomens ist entweder männlich, weiblich oder sächlich. Man erkennt es an seinem Artikel (Begleiter).",
    bsp: "{Ar|der} {N|Kater}, {Ar|die} {N|Kiste}, {Ar|das} {N|Bild}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "10" },
  "nomen-zusammen": { titel: "Zusammengesetzte Nomen", text: "Zusammengesetzte Nomen bestehen aus Grund- und Bestimmungswort. Das Grundwort steht am Ende des zusammengesetzten Nomens und bestimmt sein Geschlecht.",
    bsp: "{Ar|die} {N|Hand} + {Ar|der} {N|Ball} → {Ar|der} {N|Handball}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "13" },
  "nomen-mehrzahl": { titel: "Numerus (Zahl des Nomens)", text: "Wenn etwas nur einmal vorhanden ist, wird der Singular (Einzahl) verwendet. Ist etwas mehrmals vorhanden, verwendet man den Plural (Mehrzahl). Die Pluralformen von Nomen werden auf verschiedene Weise gebildet: mit den Endungen -e, -n, -en, -er, -s, mit den Umlauten ä, ö, ü, mit Endung und Umlaut.",
    bsp: "{Ar|der} {N|Brief} – {Ar|die} {N|Briefe}; {Ar|die} {N|Feder} – {Ar|die} {N|Federn}; {Ar|der} {N|Apfel} – {Ar|die} {N|Äpfel}; {Ar|das} {N|Buch} – {Ar|die} {N|Bücher}", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "14, 16" },
  "nomen-faelle": { titel: "Kasus (Fall des Nomens)", text: "Wenn ein Nomen in einem Satz verwendet wird, verändert es seine Form. Es steht dann in einem bestimmten Kasus (Fall). Mit der Frageprobe kann man den Fall eines Nomens herausfinden.",
    bsp: "1. Fall (Wer? Was?): Der Affe ist traurig. 2. Fall (Wessen?): Die Frau des Affen ist weg. 3. Fall (Wem?): Das gefällt dem Affen nicht. 4. Fall (Wen? Was?): Wir trösten den Affen.", bereich: "Sprache untersuchen", gruppe: "Nomen", q: "gsg", s: "18–19" },
  "adj-was": { titel: "Adjektiv (Wiewort)", text: "Adjektive sagen, wie etwas ist. Sie bezeichnen Eigenschaften und Merkmale von Lebewesen, Gegenständen und Gefühlen.",
    bsp: "{Ar|eine} {A|lange} {N|Hose}, {Ar|der} {A|dicke} {N|Hund}, {Ar|das} {A|spannende} {N|Buch}", bereich: "Sprache untersuchen", gruppe: "Adjektive", q: "gsg", s: "26" },
  "adj-steigern": { titel: "Steigerung des Adjektivs", text: "Adjektive kann man steigern. Es gibt drei verschiedene Steigerungsstufen: den Positiv (Grundstufe), den Komparativ (1. Vergleichsstufe) und den Superlativ (2. Vergleichsstufe). Die 1. Vergleichsstufe wird mit -er und die 2. Vergleichsstufe mit -st gebildet. Einige wenige Adjektive haben ganz besondere Steigerungsformen.",
    bsp: "{A|schnell} – {A|schneller} – {A|am schnellsten}; {A|gut} – {A|besser} – {A|am besten}", bereich: "Sprache untersuchen", gruppe: "Adjektive", q: "gsg", s: "30–33" },
  "verb-was": { titel: "Verb (Tunwort)", text: "Mit Verben kann man ausdrücken, was jemand tut oder was geschieht oder in welchem Zustand sich jemand oder etwas befindet.",
    bsp: "{V|graben}, {V|regnen}, {V|schlafen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "34" },
  "verb-grundform": { titel: "Infinitiv (Grundform)", text: "In einem Wörterbuch findet man Verben im Infinitiv (Grundform). Verben bestehen aus mindestens zwei Teilen, dem Wortstamm und einer Endung.",
    bsp: "{V|lachen}, {V|weinen}, {V|stehen}, {V|sitzen}; {V|sing-en}, {V|bastel-n}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "35" },
  "verb-personal": { titel: "Konjugation (Beugung des Verbs)", text: "Wenn man ein Verb im Satz verwendet, verändert es seine Form, je nachdem wer etwas tut und wann etwas geschieht. Diese Veränderung nennt man Konjugation. Bei regelmäßigen Verben wird das Präsens aus dem Wortstamm und den Endungen -e, -st, -t, -en, -t, -en gebildet.",
    bsp: "{Pr|ich} {V|male}, {Pr|du} {V|malst}, {Pr|er} {V|malt}, {Pr|wir} {V|malen}, {Pr|ihr} {V|malt}, {Pr|sie} {V|malen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "35–36, 42" },
  "verb-zeitformen": { titel: "Tempus (Zeitform des Verbs)", text: "Es gibt die drei Zeitstufen früher, jetzt, später und dazu passende Zeitformen des Verbs (Tempus). Das Verb verändert seine Form, je nachdem in welcher Zeitstufe etwas geschieht oder stattfindet.",
    bsp: "früher: {Pr|ich} {V|malte}, {Pr|ich} {V|habe gemalt}; jetzt: {Pr|ich} {V|male}; später: {Pr|ich} {V|werde malen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "40" },
  "verb-praeteritum": { titel: "Präteritum (1. Vergangenheitsform)", text: "Das Präteritum (1. Vergangenheitsform) ist eine Zeitform, die verwendet wird, wenn man ausdrücken will, was schon einige Zeit zurückliegt, was vorbei ist. Das Präteritum wird vor allem in Märchen, Geschichten und Erzählungen verwendet. Bei regelmäßigen Verben wird das Präteritum aus dem Wortstamm und den Endungen -te, -test, -te, -ten, -tet, -ten gebildet.",
    bsp: "{Pr|ich} {V|malte}; {Pr|du} {V|maltest}; {Pr|er} {V|malte}; {V|lesen} → {Pr|sie} {V|las}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "43–44" },
  "verb-perfekt": { titel: "Perfekt (2. Vergangenheitsform)", text: "Das Perfekt (2. Vergangenheitsform) ist eine Zeitform, die meistens verwendet wird, wenn man über etwas Vergangenes spricht. Das Perfekt ist eine zusammengesetzte Zeitform. Sie wird mit den Hilfsverben haben oder sein gebildet. Verben, die eine Bewegung oder Veränderung ausdrücken, werden im Perfekt mit dem Hilfsverb sein gebildet.",
    bsp: "{Pr|ich} {V|habe gemalt}, {Pr|ich} {V|bin gefallen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "45–46" },
  "verb-futur": { titel: "Futur (Zukunftsform)", text: "Das Futur (Zukunftsform) ist eine Zeitform, die verwendet wird, wenn man ausdrücken will, was noch nicht stattgefunden hat. Das Futur ist eine zusammengesetzte Zeitform. Sie wird mit dem Hilfsverb werden gebildet.",
    bsp: "{Pr|ich} {V|werde malen}, {Pr|du} {V|wirst malen}", bereich: "Sprache untersuchen", gruppe: "Verben", q: "gsg", s: "47" },
  "pron-personal": { titel: "Personalpronomen (persönliches Fürwort)", text: "Personalpronomen sind ich, du, er, sie, es, wir, ihr, sie. Mit den Personalpronomen er, sie, es, wir, sie kann man Nomen ersetzen, die man bereits genannt hat und nicht wiederholen will.",
    bsp: "Wo ist {Pr|mein} {N|Ball}? {Pr|Er} liegt unter {Pr|meinem} {N|Bett}.", bereich: "Sprache untersuchen", gruppe: "Pronomen", q: "gsg", s: "50, 53" },
  "pron-possessiv": { titel: "Possessivpronomen (besitzanzeigendes Fürwort)", text: "Possessivpronomen sind mein, dein, sein, ihr, unser, euer, ihr. Mit ihnen kann man ausdrücken, wem etwas oder zu wem jemand gehört.",
    bsp: "{Pr|Meine} {N|Mutter} hat verschlafen. Ich verpasse bestimmt {Pr|meinen} {N|Bus}.", bereich: "Sprache untersuchen", gruppe: "Pronomen", q: "gsg", s: "54–55" },
  "praep": { titel: "Präposition (Verhältniswort)", text: "Präpositionen treten immer zusammen mit einem anderen Wort auf. Sie beschreiben Beziehungen, das heißt, sie drücken aus, in welchem Verhältnis Menschen oder Dinge zueinander stehen. Präpositionen verändern ihre Form nie. Sie bestimmen aber den Fall der Wörter, die danach folgen.",
    bsp: "{P|auf} dem Trapez, {P|ab} Montag, {P|trotz} des Gewitters, {P|mit} dem Fahrrad", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "62–64" },
  "praep-wo": { titel: "Präposition und nachfolgender Fall", text: "Präpositionen, die einen Ort oder eine Lage bezeichnen, werden mit dem 3. Fall (Dativ) verwendet. Bezeichnen sie eine Richtung, dann folgt der 4. Fall (Akkusativ).",
    bsp: "Wohin? Tim klettert {P|auf} den Turm. Wo? Er steht {P|auf} dem Turm.", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "65" },
  "adverb": { titel: "Adverb (Beiwort / Umstandswort)", text: "Adverbien liefern im Satz zusätzliche Informationen. Adverbien geben den Ort, die Zeit, den Grund und die Art und Weise an. Sie stehen oft beim Verb. Adverbien verändern ihre Form nicht.",
    bsp: "{Av|draußen} {V|spielen}, {Av|oft} {V|lachen}, {Av|deshalb} {V|feiern}, {Av|gern} {V|singen}", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "67–69" },
  "zahlwort": { titel: "Numerale (Zahlwort)", text: "Numeralien geben die Zahl oder die Menge an, in der etwas vorkommt oder gemacht wird. Die bestimmten Zahlwörter geben die genaue Zahl an. Die unbestimmten Zahlwörter bezeichnen eine nicht genaue, unbestimmte Menge.",
    bsp: "{Z|fünf} {N|Wünsche}, {Z|dreimal}, {Z|ein Viertel}; {Z|viele}, {Z|einige}, {Z|wenig}", bereich: "Sprache untersuchen", gruppe: "Kleine Wortarten", q: "gsg", s: "70–71" },
  "konjunktion": { titel: "Konjunktion (Bindewort)", text: "Hauptsätze können durch Kommas verbunden sein oder durch Konjunktionen (Bindewort), zum Beispiel und oder oder. Dann entfällt das Komma. Es gibt viele verschiedene Bindewörter. Je nachdem durch welches Bindewort ein Nebensatz eingeleitet wird, ändert sich der Inhalt des ganzen Satzgefüges.",
    bsp: "Magst du Kekse zum Tee {K|oder} magst du nur Tee? Der Igel hat kaum Feinde, {K|weil} er spitze Stacheln hat.", bereich: "Sprache untersuchen", gruppe: "Haupt- und Nebensatz", q: "gsg", s: "115–119" },
  "nebensatz": { titel: "Hauptsatz und Nebensatz", text: "Der Hauptsatz kann für sich alleine stehen und hängt von keinem anderen Satz ab. Der Nebensatz kann nicht für sich alleine stehen. Er ergibt nur einen Sinn, wenn er mit einem Hauptsatz verknüpft ist. Verknüpft wird er durch ein Bindewort. Diese Verknüpfung nennt man Satzgefüge. Die konjugierte Verbform steht im Nebensatz immer am Ende.",
    bsp: "Luzie forscht in ihrem Labor, {K|weil} sie dort ungestört arbeiten {V|kann}.", bereich: "Sprache untersuchen", gruppe: "Haupt- und Nebensatz", q: "gsg", s: "115–116" },
  "satzarten": { titel: "Satzarten", text: "Es gibt vier Satzarten. Sie sind unterschiedlich aufgebaut und haben verschiedene Satzschlusszeichen. Der Aussagesatz endet mit einem Punkt. Der Fragesatz endet mit einem Fragezeichen. Mit dem Aufforderungssatz spricht man Personen direkt an. Er endet mit einem Punkt. Mit einem Ausrufezeichen endet er, wenn man etwas sehr bestimmt ausdrücken will. Der Ausrufesatz endet immer mit einem Ausrufezeichen.",
    bsp: "Ich mache das Frühstück. Wer möchte ein Ei? Koch uns allen ein Ei. Lecker!", bereich: "Sprache untersuchen", gruppe: "Satzarten und Satzzeichen", q: "gsg", s: "106–113" },
  "wortfamilie": { titel: "Wortfamilie", text: "Eine Wortfamilie besteht aus Wörtern verschiedener Wortarten, die sprachlich miteinander verwandt sind. Sie haben alle den gleichen Wortstamm.",
    bsp: "{N|das Spiel}, {V|spielen}, {N|der Spieler}, {A|spielerisch}, {V|verspielen}", bereich: "Sprache untersuchen", gruppe: "Wortbausteine", q: "gsg", s: "73" },
  "wortbausteine": { titel: "Ableitung", text: "Wörter werden auch durch Ableitungen gebildet. Präfixe sind vorangestellte Wortbausteine, die nicht alleine stehen können. Suffixe sind nachgestellte Wortbausteine, die nicht alleine stehen können.",
    bsp: "bequem → {A|unbequem}, reißen → {V|zerreißen}, klein → {A|kleinlich}, {N|Kleid} → {N|Kleidchen}", bereich: "Sprache untersuchen", gruppe: "Wortbausteine", q: "gsg", s: "78–81" },
  "zusammensetzung": { titel: "Zusammensetzung", text: "Bei Zusammensetzungen werden zwei oder mehrere selbstständige Wörter miteinander verbunden. In zusammengesetzten Wörtern wird das letzte Wort als Grundwort bezeichnet. Es bestimmt die Wortart. Bildet ein Nomen den ersten Teil einer Zusammensetzung, werden oft die Buchstaben -e-, -n-, -en-, -es-, -s-, -ens-, -er- eingefügt. Diese nennt man Fugenzeichen.",
    bsp: "{N|der Hund} + {N|der Korb} → {N|der Hundekorb}; {V|fahren} + {N|die Bahn} → {N|die Fahrbahn}; {N|das Haus} + {A|hoch} → {A|haushoch}", bereich: "Sprache untersuchen", gruppe: "Wortbausteine", q: "gsg", s: "74–77" },
  "satz-umstellen": { titel: "Umstellprobe", text: "Satzglieder nennt man die Wörter und Wortgruppen, die man umstellen oder verschieben kann, ohne dass sich der Sinn des Satzes verändert. Mit der Umstellprobe kann man in einem Satz die Satzglieder herausfinden. Das Prädikat steht im Aussagesatz immer an der zweiten Stelle, unabhängig von der Länge des Satzes.",
    bsp: "Das Eichhörnchen | sammelt | im Herbst | viele Nüsse. → Im Herbst | sammelt | das Eichhörnchen | viele Nüsse.", bereich: "Sprache untersuchen", gruppe: "Satzglieder", q: "gsg", s: "85, 88" },
  "satz-fragen": { titel: "Satzglieder", text: "Das Prädikat gibt Antworten auf die Fragen: Was tut jemand? Was geschieht? Nach dem Subjekt fragt man mit wer oder was.",
    bsp: "Wen fragt er? → seine Freundin Lisa. Wem leiht Lisa die Säge? → ihrem Freund.", bereich: "Sprache untersuchen", gruppe: "Satzglieder", q: "gsg", s: "87, 90, 93, 102–103" },
  "wortarten": { titel: "Wortarten", text: "Wörter, die mit einem großen Anfangsbuchstaben geschrieben werden, sind Nomen. Mit Verben kann man ausdrücken, was jemand tut oder was geschieht oder in welchem Zustand sich jemand oder etwas befindet. Adjektive sagen, wie etwas ist.",
    bsp: "{Ar|das} {A|spannende} {N|Buch}, {Ar|der} {A|dicke} {N|Hund}; {V|graben}, {V|regnen}, {V|schlafen}", bereich: "Sprache untersuchen", gruppe: "Wortarten", q: "gsg", s: "8, 26, 34" },
  /* Rechtschreiben und Nachschlagen: „So schreibe ich fehlerfrei“ (ssf) und „Das Grundschulwörterbuch“ (gwb), Wortlaut der Bücher (Ich-/Du-Form wie dort) */
  "strat-nachdenken": { titel: "Nachdenken", text: "Nachdenken und Knobeln helfen mir, wenn ich nicht genau weiß, wie ein Wort geschrieben wird. Ich schaue mir das Problem an und entscheide dann.",
    bsp: "Kann ich das Wort verlängern, um den Laut besser zu hören? Kenne ich ein verwandtes Wort mit a oder au? Kann ich das Wort in seine Teile zerlegen? Höre ich einen langen oder einen kurzen Vokal?", bereich: "Rechtschreiben", gruppe: "Strategien", q: "ssf", s: "18–19" },
  "strat-merken": { titel: "Merken", text: "Manche Wörter muss ich mir merken. Dazu muss ich sie mir mehrmals genau anschauen, richtig abschreiben, auswendig aufschreiben und kontrollieren. Das Merken fällt mir leichter, wenn ich verschiedene Techniken anwende.",
    bereich: "Rechtschreiben", gruppe: "Strategien", q: "ssf", s: "34" },
  "rs-verlaengern": { titel: "b oder p, d oder t, g oder k?", text: "Ich höre den Laut am Ende eines Wortes oder einer Silbe besser, wenn ich das Wort verlängere.",
    bsp: "{Ar|die} {N|Hand} – {Ar|die} {N|Hände}; {A|mutig} – {A|mutiger}; {Pr|du} {V|schreibst} – {V|schreiben}", bereich: "Rechtschreiben", gruppe: "Verlängern und Ableiten", q: "ssf", s: "18, 23" },
  "rs-ableiten": { titel: "ä oder e, äu oder eu?", text: "Die Laute ä und e und die Laute äu und eu klingen ähnlich. Beim Schreiben helfe ich mir, indem ich verwandte Wörter mit a oder au suche.",
    bsp: "{Ar|die} {N|Äste} – {Ar|der} {N|Ast}; {Pr|sie} {V|träumt} – {Ar|der} {N|Traum}; {Pr|er} {V|läuft} – {V|laufen}; {Ar|die} {N|Länder} – {Ar|das} {N|Land}; {V|schnäuzen} – {Ar|die} {N|Schnauze}", bereich: "Rechtschreiben", gruppe: "Verlängern und Ableiten", q: "ssf", s: "19, 28" },
  "abc-suche": { titel: "So schlägst du nach", text: "Achte bei der Wörtersuche zuerst auf den Anfangsbuchstaben deines Wortes. Sieh dir dann den zweiten und den dritten Buchstaben an. Vielleicht sogar den vierten und fünften. Die Umlaute werden wie Vokale behandelt und entsprechend im Alphabet eingeordnet.",
    bsp: "Kino steht bei Ki und nicht bei Ka oder Ke. Kino steht nach Kilo und vor Kiosk. Ahorn vor Ähre, Mai vor März.", bereich: "Rechtschreiben", gruppe: "Nachschlagen", q: "gwb", s: "5–6" },
  "wb-abc": { titel: "Vorne? In der Mitte? Hinten?", text: "Im Wörterbuch sind die Wörter nach dem Alphabet geordnet. Wenn ich das Abc gut kenne, fällt mir das Nachschlagen leichter.",
    bereich: "Rechtschreiben", gruppe: "Nachschlagen", q: "ssf", s: "46" },
  "wb-reihe": { titel: "Der zweite Buchstabe? Der dritte Buchstabe?", text: "Bei gleichem Anfangsbuchstaben achte ich auf den zweiten und die nachfolgenden Buchstaben.",
    bereich: "Rechtschreiben", gruppe: "Nachschlagen", q: "ssf", s: "49" },
  "wb-grundform": { titel: "Eine veränderte Form", text: "Die Personalform eines Verbs suche ich im Wörterbuch unter der Grundform des Verbs.",
    bsp: "{Pr|du} {V|liest} – {V|lesen}", bereich: "Rechtschreiben", gruppe: "Nachschlagen", q: "ssf", s: "52" },
};
for (const [id, r] of Object.entries(R)) r.id = id;

/* welche Regel passt zu Baustein und Modus? */
const ZUORD = {
  nomen: d => ({ mehrzahl: "nomen-mehrzahl", artikel: "nomen-artikel", zusammen: "nomen-zusammen", faelle: "nomen-faelle", fallbest: "nomen-faelle" })[d.modus],
  steigern: d => d.modus === "gegensatz" ? "adj-was" : "adj-steigern",
  konjugieren: d => d.modus === "grundform" ? "verb-grundform" : "verb-personal",
  zeitformen: d => d.modus === "saetze" ? ({ praeteritum: "verb-praeteritum", perfekt: "verb-perfekt", futur: "verb-futur" })[d.nach] || "verb-zeitformen" : "verb-zeitformen",
  satzglieder: d => d.modus === "bestimmen" ? "satz-fragen" : "satz-umstellen",
  satzbau: () => "satz-umstellen",
  wortarten: () => "wortarten",
  satzzeichen: d => d.modus === "komma" ? null : "satzarten",
  wortbausteine: () => "wortbausteine",
  rechtschreibung: d => ({ wortfamilie: "wortfamilie", verlaengern: "rs-verlaengern", ableiten: "rs-ableiten" })[d.modus],
  strategien: d => d.system === "duden" && d.modus !== "uebersicht" ? "strat-nachdenken" : null,
  abschreiben: () => "strat-merken",
  abc: () => "abc-suche",
  woerterbuch: d => ({ reihe: "wb-reihe", grundform: "wb-grundform" })[d.modus] || "wb-abc",
};
const regelAus = id => !R[id] || AB.quelleAus?.(R[id].q);
AB.regelFuer = (typ, d) => { const id = ZUORD[typ]?.(d || {}); return id && !regelAus(id) ? id : null; };

/* ---------- der Kasten: Titel und Text übersetzt, Beispiel deutsch ---------- */
function regelKasten(r, c, o = {}) {
  const farbig = o.farbig === false ? false : o.aus?.length ? o.aus : true, zonen = [];
  const ziele = (dy = 0) => (s, xx, bl, d) => { if (s.ziel && WF[s.ziel]) zonen.push({ t: "umschalt", k: "waAus", v: s.ziel, x: xx - .4, y: bl - d * .9, w: s.w + .8, h: d * 1.2 }); return ""; };
  const pad = 3.2, w = c.w, tw = w - 2 * pad, fam = c.fam, sz = c.size * (o.klein ? .88 : .95);
  const sp = AB.satzSprache || ((t, x) => satz(t, x));
  const kf = o.farbe ? AB.kastenFarben?.(o.farbe) : null;
  const randF = kf ? kf.farbe : GELB, fillF = kf ? kf.fill : HELL, titelF = kf ? kf.titel : "#7a5a00";
  let y = pad, svg = "";
  const t1 = sp(farbLaeufe(r.titel, farbig, false, true), { w: tw, size: sz * 1.05, fam, lh: 1.25, x0: pad, y0: y, farbe: titelF, nachStueck: ziele() }, c, { schluessel: r.titel }); svg += t1.svg; y += t1.h + sz * PT * .15;
  const t2 = sp(farbLaeufe(r.text, farbig), { w: tw, size: sz, fam, lh: 1.3, x0: pad, y0: y, nachStueck: ziele() }, c, { schluessel: r.text }); svg += t2.svg; y += t2.h;
  if (r.bsp) { y += sz * PT * .3; const t3 = satz(farbLaeufe(r.bsp, farbig, true), { w: tw, size: sz * .95, fam, lh: 1.3, x0: pad, y0: y, nachStueck: ziele() }); svg += t3.svg; y += t3.h; }
  y += pad;
  return { h: y, svg: S.rect(.2, .2, w - .4, y - .4, { farbe: randF, fill: fillF, d: .5, rx: 2.5 }) + svg, zonen: farbig === false ? [] : zonen };
}
AB.regelKasten = regelKasten;

/* Stellung des Merkkastens: "" aus · "oben" über der Aufgabe · "neben" rechts daneben (ältere Blätter: regel: true = oben) */
const merkPos = b => { if (b.merk == null && b.regel === true) b.merk = "oben"; return b.merk || ""; };   // ältere Blätter (regel: true) zeigen im Feld „Über der Aufgabe“
/* Bausteine, deren Lösung in der schmaleren Spalte sonst abgeschnitten würde, bekommen daneben eine zweite Schreibzeile */
const NEBEN_D = { satzglieder: d => d.modus === "umstellen" && (d.zl || 1) < 2 ? { ...d, zl: 2 } : d };
const NEBEN_MIN = 140;  // mm: schmaler als das, lieber über der Aufgabe als eine zu enge Spalte
AB.merkFeld = typ => [{ t: "wahl", k: "merk", l: "Merkkasten", o: [["", "Aus"], ["oben", "Über der Aufgabe"], ["neben", "Daneben"]], std: "", wenn: d => !!AB.regelFuer(typ, d) },
  { t: "farbe", k: "merkFarbe", l: "Kastenfarbe", titel: "Merkkasten-Farbe", standard: "", standardLabel: "Standard (Gelb)", vorschau: () => GELB, wenn: d => !!(merkPos(d) && AB.regelFuer(typ, d)) },
  { t: "an", k: "wafarb", l: "Wortarten farbig", wenn: d => !!(merkPos(d) && AB.regelFuer(typ, d)) }];

/* einen gerenderten Baustein um den Merkkasten ergänzen (darüber, 3 mm Abstand – oder rechts daneben) */
function mitRegel(b, c, r, orig) {
  const pos = merkPos(b), id = pos && AB.regelFuer(b.typ, b); if (!id || !r) return r;
  const o = { klein: true, farbig: b.wafarb !== false, aus: b.waAus, farbe: b.merkFarbe };
  if (pos === "neben" && c.w >= NEBEN_MIN) {
    const gap = 5, kw = Math.round(c.w * .34), mw = c.w - kw - gap, k = regelKasten(R[id], { ...c, w: kw }, o), m = orig({ ...c, w: mw }, NEBEN_D[b.typ]?.(b));
    if (m) { const dx = mw + gap;
      return { ...m, h: Math.max(m.h, k.h), svg: m.svg + `<g transform="translate(${r2(dx)} 0)">${k.svg}</g>`, br: (m.br || []).filter(y => y >= k.h), zonen: [...(m.zonen || []), ...k.zonen.map(z => ({ ...z, x: (z.x || 0) + dx }))] }; }
  }
  const k = regelKasten(R[id], c, o), off = k.h + 3, sh = z => ({ ...z, y: (z.y || 0) + off });
  return { ...r, h: r.h + off, svg: k.svg + `<g transform="translate(0 ${r2(off)})">${r.svg}</g>`, br: (r.br || []).map(y => y + off), zonen: [...k.zonen, ...(r.zonen || []).map(sh)] };
}
/* Word: mit Blattsprache wie auf dem Blatt (Bild mit Textfeldern), sonst fehlt dort die Übersetzung */
const regelUebersetzt = (rg, c) => { const L = AB.blattSprache?.(c); return !!L && [rg.titel, rg.text].some(t => t && AB.uebersetze?.(t, L.code)); };
const wordKasten = (rg, W, farbig = true, farbe = "") => { const kf = farbe ? AB.kastenFarben?.(farbe) : null; const titelF = kf ? kf.titel : "#7a5a00";
  const L = l => l.map(({ ziel, ...x }) => x).map(x => x.farbe ? x : { ...x, farbe: x.b ? titelF : undefined });
  return W.kasten([W.p(L(farbLaeufe(rg.titel, farbig, false, true))), W.p(L(farbLaeufe(rg.text, farbig))), W.p(L(farbLaeufe(rg.bsp, farbig, true)))], { farbe: kf ? kf.farbe : GELB, fill: kf ? kf.fill : HELL }); };

/* Feld „Merkkasten“ an die Bausteine hängen (vor dem Würfel) */
for (const typ of Object.keys(ZUORD)) {
  const def = AB.B[typ]; if (!def || def.regelDran) continue; def.regelDran = true;
  const w = def.f.findIndex(x => x.t === "wuerfel");
  def.f.splice(w < 0 ? def.f.length : w, 0, ...AB.merkFeld(typ));
  if (def.neu) { const on = def.neu; def.neu = () => ({ ...on(), wafarb: true }); }
  const orig = def.render;
  def.render = function (d, c) { return mitRegel(d, c, orig.call(this, d, c), (cc, dd) => orig.call(this, dd || d, cc)); };
  if (def.word) { const ow = def.word; def.word = function (d, c, W) { const id = merkPos(d) && AB.regelFuer(typ, d); if (id && regelUebersetzt(R[id], c)) return null; const out = ow.call(this, d, c, W); return id ? [wordKasten(R[id], W, d.wafarb === false ? false : d.waAus?.length ? d.waAus : true, d.merkFarbe), ...out] : out; }; }
}

/* ---------- Baustein „Regel“ (nur über Sammlungen erreichbar) ---------- */
const gruppen = () => { const g = {}; for (const r of Object.values(R)) if (!regelAus(r.id)) (g[r.gruppe] ||= []).push([r.id, r.titel]); return Object.entries(g); };
baustein("regel", {
  name: "Regel", kat: "deutsch", nurSammlung: true, ic: "M4 5h16v14H4zM8 9h8M8 13h6",
  neu: () => ({ regel: "nomen-gross", wafarb: true }),
  f: [{ t: "katwahl", k: "regel", l: "Regel", get o() { return gruppen(); } },
    { t: "farbe", k: "merkFarbe", l: "Kastenfarbe", titel: "Merkkasten-Farbe", standard: "", standardLabel: "Standard (Gelb)", vorschau: () => GELB },
    { t: "an", k: "wafarb", l: "Wortarten farbig" }],
  render(d, c) { const r = R[d.regel] || Object.values(R)[0]; return regelKasten(r, c, { farbig: d.wafarb !== false, aus: d.waAus, farbe: d.merkFarbe }); },
  word: (d, c, W) => { const rg = R[d.regel] || Object.values(R)[0]; return regelUebersetzt(rg, c) ? null : [wordKasten(rg, W, d.wafarb === false ? false : d.waAus?.length ? d.waAus : true, d.merkFarbe)]; },
});

/* Einträge für die Sammlungen („Regeln“-Ansicht je Bereich) */
AB.regelnIn = bereich => Object.values(R).filter(r => r.bereich === bereich && !regelAus(r.id));
})();
