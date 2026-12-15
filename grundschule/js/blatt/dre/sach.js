/* Duden „150 Rechenübungen“ – Kapitel 5 Daten und Sachsituationen (S. 133–138), siehe dre/kern.js.
   Die Merkkästen verweisen im Buch auf „Seite 133“; auf dem Blatt stehen die neun Lösungsschritte deshalb jeweils selbst im Kasten. */
(() => {
"use strict";
const { ta } = AB.DREH, blatt = AB.dreBlatt, SR = "Sachrechnen", GR = "Sachaufgaben lösen", K = "150 Rechenübungen: Sachaufgaben";
const SCHRITTE = { k: "Tipps für Lösungsschritte:", t: ["1. Genau lesen", "2. Wichtige Angaben unterstreichen", "3. Text nacherzählen", "4. Eine Frage finden", "5. Eine Zeichnung oder Skizze anfertigen", "6. Rechenschritte aufschreiben", "7. Rechenschritte ausrechnen", "8. Ergebnis mit Probeaufgabe kontrollieren", "9. Die Frage noch einmal lesen und die Antwort aufschreiben"] };
const ENTNEHMEN = "Sachaufgaben stehen häufig in Textform. Lies die Texte genau, damit du die richtigen Daten für deine Rechnung findest. Die 9 Lösungsschritte helfen dir beim Lösen der Textaufgaben.";
const ENTNEHMEN2 = "Sachaufgaben stehen häufig in Textform. Du musst den Text genau lesen, um die richtigen Daten für die Rechnung herauszufinden. Die 9 Lösungsschritte helfen dir dabei, Textaufgaben sicher zu lösen.";

blatt({ s: 133, ue: [1], titel: "Daten aus Texten entschlüsseln – Lösungsschritte", kl: "2–4", bereich: SR, gruppe: GR, thema: "sachaufgaben",
  regel: { text: "Häufig sind Sachaufgaben in Textform geschrieben. Du musst die Texte genau lesen, damit du die richtigen Daten für die Rechnung herausfindest.", bsp: [SCHRITTE] },
  aufgaben: [ta("dre-133", K, "S. 133 MP3-Player", "Verena möchte sich einen MP3-Player für 85 € kaufen. Zu ihrem Geburtstag hat sie 60 € bekommen. Von wem hat sie die 60 € bekommen? Wie alt ist Verena geworden? Wie viel Geld fehlt ihr noch? Wie viel Geld bekommt sie zurück?",
    "Verena fehlen noch 25 €.", ["T: Berechnen kann man nur: Wie viel Geld fehlt ihr noch?", "85 € − 60 € = 25 €"], { anw: "Unterstreiche zuerst die Fragen, die du berechnen sollst. Rechne dann die Aufgabe aus.", hoehe: 22 })] });

blatt({ s: 134, ue: [2, 3], titel: "Textaufgaben – Lösungsschritte", kl: "2–4", bereich: SR, gruppe: GR, thema: "sachaufgaben",
  regel: { text: "Sieh dir noch einmal die einzelnen Lösungsschritte an.", bsp: [SCHRITTE] },
  aufgaben: [ta("dre-134a", K, "S. 134 Schwimmtraining", "Laura ist im Schwimmverein und trainiert im Schwimmerbecken. Das Becken ist 50 m lang. Laura schwimmt zum Aufwärmen 4 Bahnen. Wie lange braucht Laura für die 4 Bahnen? Wie viele Meter ist Laura geschwommen? Wie lang ist das Nichtschwimmerbecken? Wie viele Bahnen muss Laura noch schwimmen?",
      "Laura ist 200 Meter geschwommen.", ["T: Berechnen kann man nur: Wie viele Meter ist Laura geschwommen?", "4 · 50 m = 200 m"], { anw: "Löse die Aufgabe. Unterstreiche wichtige Angaben.", hoehe: 22 }),
    ta("dre-134b", K, "S. 134 Luisenpark", "Der Luisenpark hat neue Eintrittspreise. Kinder bezahlen 1,20 € und Erwachsene 1,80 €. Familie Braun fährt am Samstag um 11 Uhr mit ihren 4 Kindern in den Park. Herr Braun bezahlt mit einem 20-€-Schein. Was bekommt er zurück?",
      "Herr Braun bekommt 11,60 € zurück.", ["4 · 1,20 € = 4,80 €", "2 · 1,80 € = 3,60 €", "4,80 € + 3,60 € = 8,40 €", "20,00 € − 8,40 € = 11,60 €"], { anw: "Halte dich an die Lösungsschritte und löse die Aufgabe." })] });

blatt({ s: 135, ue: [4, 5], titel: "Daten aus Texten entnehmen – Lösungsschritte", kl: "3", bereich: SR, gruppe: GR, thema: "sachaufgaben",
  regel: { text: ENTNEHMEN, bsp: [SCHRITTE] },
  aufgaben: [ta("dre-135a", K, "S. 135 Urlaubsfahrt", "Zwei Familien fahren zusammen in Urlaub. Jede Familie fährt mit ihrem eigenen Auto. Frau Fuchs fährt das Auto. Sie fährt 126 km in einer Stunde. Herr Schnecke fährt das andere Auto. Er fährt nur 96 km in der Stunde. Beide Familien fahren gleichzeitig ab. Wie weit sind die beiden Autos nach 3 ½ Stunden voneinander entfernt?",
      "Die beiden Autos sind nach 3 ½ Stunden 105 km voneinander entfernt.", ["3 · 126 km = 378 km", "126 km : 2 = 63 km", "378 km + 63 km = 441 km", "3 · 96 km = 288 km", "96 km : 2 = 48 km", "288 km + 48 km = 336 km", "441 km − 336 km = 105 km"], { anw: "Wende die Lösungsschritte an und löse die Aufgaben.", hoehe: 40 }),
    ta("dre-135b", K, "S. 135 Bälle vom Preisgeld", "Bei einem Wettbewerb gewinnt eine Schule 250 €. Sie kauft für das ganze Geld neue Bälle für den Sportunterricht: 2 Fußbälle zu je 25 €, 3 Handbälle zu je 35 €, 1 Medizinball für 45 € und Schlagbälle zu je 5 €. Wie viele Schlagbälle kann sich die Schule von dem Preisgeld kaufen?",
      "Die Schule kann sich vom Preisgeld 10 Schlagbälle kaufen.", ["2 · 25 € = 50 €", "3 · 35 € = 105 €", "50 € + 105 € + 45 € = 200 €", "250 € − 200 € = 50 €", "50 € : 5 € = 10"], { anw: "Löse die Aufgabe und schreibe die Antwort auf." })] });

blatt({ s: 136, ue: [6], titel: "Daten aus Texten entnehmen – Lösungsschritte", kl: "3", bereich: SR, gruppe: GR, thema: "sachaufgaben",
  regel: { text: ENTNEHMEN, bsp: [SCHRITTE] },
  aufgaben: [ta("dre-136", K, "S. 136 Fähre", "Vor einer Fähre warten auf die Überfahrt: ein Lkw mit 8 t Gewicht und einem Anhänger von 1 t 500 kg, außerdem 3 PKW mit je 1 t sowie 2 schwere Motorräder mit je 500 kg Gewicht. Die 6 Fahrer wiegen zusammen 560 kg und die 10 anderen Personen, die auch mit der Fähre fahren wollen, wiegen zusammen 760 kg. Die Fähre kann mit 18 t beladen werden. a) Können alle Personen und Fahrzeuge mitfahren? b) Wie schwer ist die Fähre beladen?",
    "a) Es können alle Personen und Fahrzeuge mitfahren. b) Die Fähre ist mit 14,820 t beladen.", ["8 000 kg + 1 500 kg = 9 500 kg", "3 · 1 000 kg = 3 000 kg", "2 · 500 kg = 1 000 kg", "560 kg + 760 kg = 1 320 kg", "9 500 + 3 000 + 1 000 + 1 320 = 14 820", "T: 14 820 kg = 14,820 t < 18 t"], { anw: "Löse die Aufgabe und schreibe die Antwort auf.", hoehe: 40, az: 3 })] });

blatt({ s: 137, ue: [7, 8], titel: "Daten aus Texten entnehmen – Lösungsschritte", kl: "4", bereich: SR, gruppe: GR, thema: "sachaufgaben",
  regel: { text: ENTNEHMEN2, bsp: [SCHRITTE] },
  aufgaben: [ta("dre-137a", K, "S. 137 Rechenrätsel", "Vergrößere 8 395 um das 8-Fache von 6 135 und subtrahiere von diesem Ergebnis den 7. Teil von 151 123. Subtrahiere dieses Ergebnis von 100 000. Wie lautet das Endergebnis?",
      "Das Endergebnis lautet 64 114.", ["8 · 6 135 = 49 080", "8 395 + 49 080 = 57 475", "151 123 : 7 = 21 589", "57 475 − 21 589 = 35 886", "100 000 − 35 886 = 64 114"], { anw: "Löse die Textaufgabe. Nutze dabei die Lösungsschritte und schreibe die Antwort auf.", hoehe: 40 }),
    ta("dre-137b", K, "S. 137 Handytarif", "Eva hat ein Handy. Der letzten Rechnung lag ein Angebot bei. Alter Tarif: Grundgebühr: 4,95 €; Hauptzeit: 1 Gesprächseinheit kostet 38 ct; Nebenzeit: 1 Gesprächseinheit kostet 23 ct. Neuer Tarif: Grundgebühr 25 € mit 100 freien Gesprächseinheiten. Jede weitere Einheit kostet 46 ct. Eva hat im letzten Monat 45 Einheiten in der Hauptzeit und 50 Einheiten in der Nebenzeit telefoniert. Müsste sie nach dem neuen Tarif weniger zahlen?",
      "Ja. Nach dem neuen Tarif würde Eva im Monat 8,55 € weniger bezahlen (alter Tarif: 33,55 €, neuer Tarif: 25 €).", ["45 · 38 ct = 1 710 ct", "50 · 23 ct = 1 150 ct", "4,95 € + 17,10 € + 11,50 € = 33,55 €", "T: 45 + 50 = 95 Einheiten – alle frei im neuen Tarif", "33,55 € − 25,00 € = 8,55 €"], { anw: "Löse die Aufgabe.", hoehe: 40, az: 3 })] });

blatt({ s: 138, ue: [9, 10], titel: "Daten aus Texten entnehmen – Lösungsschritte", kl: "4", bereich: SR, gruppe: GR, thema: "sachaufgaben",
  regel: { text: ENTNEHMEN2, bsp: [SCHRITTE] },
  aufgaben: [ta("dre-138a", K, "S. 138 Bowle", "Zu seiner Geburtstagsparty wünscht sich Timo eine Bowle. Die Mutter gießt in eine Bowlenschüssel: 1,5 l Orangensaft, 0,75 l Grapefruitsaft, 0,5 l Johannisbeersaft und 2,25 l Zitronenlimonade. Wie viele Gläser können gefüllt werden, wenn in jedes Glas 0,2 l passen?",
      "Es können 25 Gläser mit 0,2 l gefüllt werden.", ["1 500 ml + 750 ml + 500 ml + 2 250 ml = 5 000 ml", "5 000 ml : 200 ml = 25"], { anw: "Finde die Lösung und schreibe die Antwort auf." }),
    ta("dre-138b", K, "S. 138 Erbschaft", "Familie Weiß hat 3 118,50 € geerbt. Hans Weiß bekommt doppelt so viel wie seine Schwester Andrea. Robert erhält halb so viel wie Andrea. Wie viel bekommt jeder?",
      "Hans bekommt 1 782,00 €, Andrea 891,00 € und Robert 445,50 €.", ["T: Hans 4 Teile, Andrea 2 Teile, Robert 1 Teil: zusammen 7 Teile", "3 118,50 € : 7 = 445,50 €", "2 · 445,50 € = 891,00 €", "4 · 445,50 € = 1 782,00 €"], { anw: "Rechne aus und schreibe die Antwort auf.", az: 3 })] });
})();
