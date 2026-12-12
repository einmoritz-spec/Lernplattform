# Plan: Lernapp Mathe

## Ziel

Eine Plattform, mit der eine Schülerin den kompletten Mathe-Stoff des Gymnasiums (Klasse 5–12, Sachsen-Anhalt) selbstständig üben kann – über Jahre, auf Handy, Tablet und PC.

Drei Dinge zusammen, die es so nicht in einem Tool gibt:

1. **Werkzeuge** wie GeoGebra: Funktionen zeichnen, Punkte bestimmen, konstruieren, rechnen.
2. **Übungen mit Schritt-Kontrolle:** Nicht nur „Ergebnis richtig/falsch“, sondern jeder Zwischenschritt wird geprüft und erklärt.
3. **Lernpfad nach Lehrplan:** Jedes Thema ist einem Schuljahrgang zugeordnet, der Fortschritt wird sichtbar.

## Grundsätze

- **Selbst machen statt zuschauen.** Lösungen gibt es gestuft: erst Tipp, dann größerer Tipp, dann der Schritt. Wer die Lösung ansieht, sieht trotzdem, wie man darauf kommt.
- **Fehler erklären, nicht nur markieren.** Typische Fehler werden erkannt und benannt (z. B. Vorzeichenfehler in der pq-Formel, Ableitung von x² als x).
- **Exakt rechnen.** Ergebnisse wie ⅔, √3, ln 2 oder π/4 werden als solche erkannt; Näherungswerte nur, wo der Lehrplan sie vorsieht.
- **Schöne Aufgaben.** Aufgaben werden rückwärts konstruiert, damit „glatte“ Ergebnisse herauskommen – in Stufen von Leicht bis Abiturniveau (grundlegendes / erhöhtes Anforderungsniveau).
- **Alles auf Deutsch, Bedienung erklärt sich selbst**, knappe Texte.
- **Läuft überall:** Handy (eigene Handy-Ansicht), Tablet mit Stift und Zwei-Finger-Zoom, großer Monitor. Offline nutzbar.
- **Keine Anmeldung nötig.** Fortschritt bleibt auf dem Gerät und lässt sich als Datei sichern und auf ein anderes Gerät übertragen.

## Bausteine

### 1. Mathe-Kern (unsichtbar, Grundlage für alles)
- Terme einlesen (auch `2x`, `x²`, `½`, `√`, Komma als Dezimalzeichen)
- symbolisch ableiten, integrieren (Schulfälle), vereinfachen, ausmultiplizieren, faktorisieren
- Gleichungen exakt lösen: linear, quadratisch, biquadratisch, Ausklammern, Polynomdivision mit geratener Nullstelle, einfache Exponential-, Logarithmus- und trigonometrische Gleichungen; sonst numerisch
- Gleichwertigkeit prüfen: Ist die Eingabe der Schülerin derselbe Term wie die Lösung (z. B. `3x² - 6x` = `3x(x-2)`)?
- Formeln schön darstellen

### 2. Werkzeuge (frei nutzbar, auch in Übungen eingebettet)
| Werkzeug | Inhalt |
|---|---|
| **Grafik** | Beliebig viele Funktionen und Punkte; Liste links mit Farbe und Ein/Aus; Schieberegler für Parameter (Funktionenscharen); per Klick: Nullstelle, Extrempunkt, Wendepunkt, Schnittpunkt, Tangente/Normale, Fläche/Integral; Wertetabelle; Ableitungsgraph einblenden |
| **Geometrie** | Punkt, Strecke, Gerade, Kreis, Senkrechte, Parallele, Mittelpunkt, Winkel messen, Spiegeln, Drehen, Verschieben, zentrische Streckung; Längen und Flächen messen |
| **3D** | Punkte, Vektoren, Geraden, Ebenen, Körper; drehen und zoomen; Schnittpunkte, Abstände, Winkel |
| **Rechner (CAS)** | Terme vereinfachen, Gleichungen und Gleichungssysteme lösen, ableiten, integrieren – mit Rechenweg |
| **Statistik** | Daten eingeben, Diagramme, Boxplot, Lage- und Streumaße, Histogramm |
| **Wahrscheinlichkeit** | Baumdiagramm, Vierfeldertafel, Binomial- und Normalverteilung mit Diagramm, Simulationen (Würfel, Münze, Urne) |

Alle Werkzeuge: Lineal und Stift zum Freihandzeichnen, Teilen per Link, Export als Bild.

### 3. Übungen (Trainer)
Jeder Trainer = Aufgabengenerator + Schritte + Kontrolle + gestufte Hilfen. Beispiele:
- Bruchrechnen, Prozentrechnung, Terme umformen, binomische Formeln
- Gleichungen und Gleichungssysteme lösen (mit Wahl der Methode)
- Lineare und quadratische Funktionen: Steigung ablesen, Scheitelpunktform, Parameter erkennen
- Nullstellen bestimmen (Methode wählen → rechnen → prüfen)
- **Komplette Kurvendiskussion** (siehe [KURVENDISKUSSION.md](KURVENDISKUSSION.md))
- Grafisches Ableiten und Aufleiten
- Tangenten, Extremwertaufgaben, Steckbriefaufgaben, Flächen mit Integralen
- Geometrische Konstruktionen, Pythagoras, Trigonometrie
- Vektoren, Geraden, Ebenen, Lagebeziehungen, Abstände
- Baumdiagramme, bedingte Wahrscheinlichkeit, Binomialverteilung, Vertrauensintervalle

Eingabearten in Übungen: Zahl, Term, mehrere Lösungen, Auswahl, Punkt setzen, Graph zeichnen, Intervall, Vorzeichentabelle.

### 4. Lernen und Fortschritt
- Startseite: vier Bereiche (Zahlen und Größen · Raum und Form · Zuordnungen und Funktionen · Daten und Zufall) und Themen je Schuljahrgang
- Themenseite: kurzes Merkwissen, ein Beispiel, Übungen, passendes Werkzeug
- Fortschritt pro Thema, Wiederholung („Schwaches kommt öfter“), Serien
- Arbeitsblätter als PDF mit Lösungsblatt (für Nachhilfe und Unterricht)
- Prüfungsmodus: gemischte Aufgaben ohne Hilfen, mit Zeit

## Offene Entscheidungen

- **Bundesland:** geplant nach Sachsen-Anhalt (wie die Englisch-App). Falls doch Thüringen: Themen sind weitgehend gleich, nur die Zuordnung zu den Klassen ändert sich.
- **Konten:** vorerst keine. Später nur, wenn Fortschritt über mehrere Geräte automatisch abgeglichen werden soll (braucht Server und Datenschutz-Prüfung).
- **Start-Klasse:** In welcher Klasse ist die Schülerin gerade? Danach richtet sich, welche Module nach dem Fundament zuerst kommen.
