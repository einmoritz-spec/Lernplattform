# Lernapp Mathe

Mathe-Lernplattform für Gymnasium (Klasse 5–12) und Realschule (Klasse 5–10), umschaltbar im Menü: eigene Mathe-Werkzeuge wie bei GeoGebra und Übungen mit Schritt-für-Schritt-Kontrolle – vom Bruchrechnen bis zur kompletten Kurvendiskussion.

**Stand:** Klasse 5–12 weitgehend abgedeckt (188 Trainer) – Plattform-Gerüst, Mathe-Kern, Grafik-Werkzeug (wie GeoGebra), 3D-Werkzeug, Trainer: Quadratische Gleichungen, Parameter erkennen, Wachstum, Ableiten, Nullstellen, Kurvendiskussion, Tangente und Normale, Extremwert- und Steckbriefaufgaben, Stammfunktionen, Flächen, Gauß-Verfahren, Vektorrechnung, Erwartungswert, Lagebeziehungen, Abstände, Ebenenformen, Vierfeldertafel, Binomialverteilung, Gleichungen lösen, Potenzgesetze, Logarithmen, Exponentialgleichungen, Trigonometrie, Terme, binomische Formeln, Prozent und Zinsen, lineare Funktionen, Pythagoras, Körperberechnung, rationale Zahlen, Wurzeln, Bruchterme, Kreis, Strahlensätze, Parabeln, Laplace, Baumdiagramm, Boxplot, Normalverteilung, Kreisgleichung, Änderungsraten, grafisches Aufleiten, Winkel am Kreis (Thales), Tangenten am Kreis, Kreisbogen und Kreisausschnitt, Verhalten im Unendlichen, Stetigkeit, lineare Abhängigkeit, Vektorprodukt, Gleichungssysteme mit zwei Variablen (mit Textaufgaben).

**Starten:** `index.html` über GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`). Tests: `node tests/alle.js`.

| Dokument | Inhalt |
|---|---|
| [docs/PLAN.md](docs/PLAN.md) | Ziel, Grundsätze, Bausteine der Plattform |
| [docs/LEHRPLAN.md](docs/LEHRPLAN.md) | Lehrplan Sachsen-Anhalt → Module und Übungen |
| [docs/ARCHITEKTUR.md](docs/ARCHITEKTUR.md) | Technik, Ordnerstruktur, Aufgaben-Format |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Reihenfolge der Umsetzung in Phasen |
| [docs/KURVENDISKUSSION.md](docs/KURVENDISKUSSION.md) | Erstes großes Übungsmodul im Detail |

Das bestehende Tool „Grafisches Ableiten“ ([einmoritz-spec/Ableiten](https://github.com/einmoritz-spec/Ableiten)) bleibt eigenständig. Seine Ideen (Zufallsfunktionen, Mitmach-Lösungsweg, farbiges Prüfen) werden hier neu und allgemeiner umgesetzt.
