// Kurztexte und Anleitungen je Schulform: Im Realschulgang steht dort nur, was der Lehrplan verlangt.
// Ohne eigenen Eintrag gilt der allgemeine Text aus kurz.js bzw. erklaerungen.js.
import { istReal } from '../schulform.js';
import { KURZ } from './kurz.js';
import { ERKLAERUNGEN } from './erklaerungen.js';

export const REAL_KURZ = {
  winkelbeziehungen: 'Nebenwinkel, Scheitelwinkel, Winkelsumme im Dreieck',
  dreieckspunkte: 'Umkreis und Inkreis, Mittelsenkrechte, Winkelhalbierende, Seitenhalbierende, Höhe',
  dreieckskonstruktion: 'Dreiecke konstruieren, Dreiecksungleichung, Kongruenzsätze',
  abbildungen: 'Verschieben und Spiegeln im Koordinatensystem',
  zahlbereiche: 'Natürliche, ganze, rationale und reelle Zahlen unterscheiden',
  wurzeln: 'Quadratwurzeln ziehen, schätzen und vereinfachen',
  betragsgleichungen: 'Verhältnisgleichungen aufstellen und lösen',
  'text-prozent': 'Rabatt, Mehrwertsteuer, Zinsen, Zinseszins, Promille',
  'text-gleichungen': 'Zahlenrätsel, Alter, Rechteck, Treffpunkt, Geld aufteilen',
  gleichungen: 'Lineare Gleichungen lösen, auch mit Klammern und Brüchen',
  potenzen: 'Potenzgesetze mit ganzen Exponenten, Zehnerpotenzen',
  binomisch: 'Binomische Formeln vorwärts und rückwärts, geschickt rechnen',
  kreis: 'Umfang und Flächeninhalt, Anwendungen',
  kreiswinkel: 'Rechter Winkel über dem Durchmesser',
  kreistangenten: 'Die Tangente steht senkrecht auf dem Radius',
  pythagoras2: 'Ist das Dreieck rechtwinklig? Raumdiagonale, Höhe der Pyramide',
  koerper: 'Volumen und Oberfläche, zusammengesetzte Körper, rückwärts rechnen',
  'text-koerper': 'Kegel, Pyramiden und Kugeln im Alltag',
  streckung: 'Bildpunkte, Streckungsfaktor, Längen',
  trigonometrie: 'Sinus, Kosinus, Tangens, Sinussatz, Kosinussatz, Flächeninhalt',
  'lineare-eigenschaften': 'Nullstelle, steigend oder fallend, Wertetabelle, Graph und Gleichung',
  geradenlage: 'Liegt der Punkt auf der Geraden? Parallele durch einen Punkt',
  'text-lgs2': 'Eintritt, Tarife, Münzen, Rechteck, Zahlenrätsel',
  wachstum: 'Wachstum und Abnahme berechnen, linear oder exponentiell',
  'quadratische-gleichungen': 'Lösungsformel, Ausklammern, Anzahl der Lösungen',
  laplace: 'Wahrscheinlichkeiten mit Würfeln, Karten und Kugeln',
  baumdiagramm: 'Zweistufige Versuche, mit und ohne Zurücklegen',
};

export const REAL_ERKLAERUNGEN = {
  winkelbeziehungen: { punkte: ['Nebenwinkel ergeben zusammen \\(180^\\circ\\).', 'Scheitelwinkel sind gleich groß.', 'Die Winkelsumme im Dreieck ist \\(180^\\circ\\).'], beispiel: '\\(\\alpha = 50^\\circ,\\ \\beta = 60^\\circ \\Rightarrow \\gamma = 180^\\circ - 110^\\circ = 70^\\circ\\)' },
  dreieckspunkte: { punkte: ['Umkreismittelpunkt: Schnittpunkt der Mittelsenkrechten. Er ist von allen Ecken gleich weit entfernt.', 'Inkreismittelpunkt: Schnittpunkt der Winkelhalbierenden. Er ist von allen Seiten gleich weit entfernt.', 'Seitenhalbierende: von der Ecke zur Mitte der Gegenseite. Höhe: von der Ecke senkrecht auf die Gegenseite.'] },
  abbildungen: { punkte: ['Verschieben: Alle Punkte wandern gleich weit in dieselbe Richtung.', 'An der x-Achse spiegeln: Das Vorzeichen von \\(y\\) ändert sich.', 'An der y-Achse spiegeln: Das Vorzeichen von \\(x\\) ändert sich.'], beispiel: '\\(P(3 \\mid 2)\\) an der x-Achse gespiegelt: \\(P\'(3 \\mid -2)\\)' },
  wurzeln: { punkte: ['\\(\\sqrt{a}\\) ist die nicht negative Zahl, die mit sich selbst multipliziert \\(a\\) ergibt.', 'Produkte darf man zerlegen: \\(\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}\\).', 'Gleiche Wurzeln zusammenfassen wie Variablen: \\(2\\sqrt{3} + 5\\sqrt{3} = 7\\sqrt{3}\\).'], beispiel: '\\(\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2} \\approx 7{,}07\\)' },
  betragsgleichungen: { punkte: ['Verhältnisgleichung: Aus \\(a : b = c : d\\) wird \\(a \\cdot d = b \\cdot c\\).', 'Danach wie eine lineare Gleichung lösen.', 'Probe: Beide Verhältnisse müssen denselben Wert haben.'], beispiel: '\\(x : 6 = 10 : 4 \\Rightarrow 4x = 60 \\Rightarrow x = 15\\)' },
  potenzen: { punkte: ['Gleiche Basis: \\(a^m \\cdot a^n = a^{m+n}\\) und \\(a^m : a^n = a^{m-n}\\).', 'Potenz einer Potenz: \\((a^m)^n = a^{m \\cdot n}\\).', 'Negativer Exponent: \\(a^{-n} = \\frac{1}{a^n}\\). Außerdem gilt \\(a^0 = 1\\).'], beispiel: '\\(2^3 \\cdot 2^4 = 2^7 = 128\\)' },
  binomisch: { punkte: ['1.: \\((a + b)^2 = a^2 + 2ab + b^2\\)', '2.: \\((a - b)^2 = a^2 - 2ab + b^2\\)', '3.: \\((a + b)(a - b) = a^2 - b^2\\)', 'Rückwärts: zwei Quadrate erkennen und das Glied \\(2ab\\) prüfen.'], beispiel: '\\((x + 5)^2 = x^2 + 10x + 25\\)' },
  kreis: { punkte: ['Umfang: \\(u = 2\\pi r = \\pi d\\).', 'Flächeninhalt: \\(A = \\pi r^2\\).', 'Achtung: Der Radius ist der halbe Durchmesser.'], beispiel: '\\(d = 10\\text{ cm}: \\ u \\approx 31{,}4\\text{ cm},\\ A \\approx 78{,}5\\text{ cm}^2\\)' },
  kreiswinkel: { punkte: ['Satz des Thales: Liegt \\(C\\) auf dem Kreis über dem Durchmesser \\(\\overline{AB}\\), dann ist der Winkel bei \\(C\\) ein rechter Winkel.', 'Für die beiden anderen Winkel gilt dann \\(\\alpha + \\beta = 90^\\circ\\).'], beispiel: '\\(\\alpha = 35^\\circ \\Rightarrow \\beta = 90^\\circ - 35^\\circ = 55^\\circ\\)' },
  kreistangenten: { punkte: ['Eine Tangente berührt den Kreis in genau einem Punkt.', 'Sie steht dort senkrecht auf dem Radius.', 'Das Dreieck aus Mittelpunkt, Berührungspunkt und Punkt auf der Tangente ist rechtwinklig. Also gilt der Satz des Pythagoras.'] },
  koerper: { punkte: ['Pyramide und Kegel: \\(V = \\frac{1}{3} \\cdot A_G \\cdot h\\).', 'Kugel: \\(V = \\frac{4}{3}\\pi r^3\\), \\(A_O = 4\\pi r^2\\).', 'Kegelmantel: \\(A_M = \\pi r s\\). Die Mantellinie \\(s\\) findest du mit dem Satz des Pythagoras.', 'Zusammengesetzte Körper in bekannte Körper zerlegen.'], beispiel: '\\(r = 3,\\ h = 4: \\ V = \\frac{1}{3} \\pi \\cdot 9 \\cdot 4 \\approx 37{,}7\\)' },
  streckung: { punkte: ['Bei einer zentrischen Streckung liegt jeder Bildpunkt auf dem Strahl vom Zentrum \\(Z\\) durch den Punkt.', 'Der Streckungsfaktor \\(k\\) sagt, wie viel mal so weit er entfernt ist: \\(\\overline{ZP\'} = k \\cdot \\overline{ZP}\\).', 'Alle Längen ändern sich mit dem Faktor \\(k\\), Winkel bleiben gleich.'], beispiel: '\\(k = 3,\\ \\overline{AB} = 4\\text{ cm} \\Rightarrow \\overline{A\'B\'} = 12\\text{ cm}\\)' },
  geradenlage: { punkte: ['Punktprobe: Setze die Koordinaten in die Gleichung ein. Stimmt sie, liegt der Punkt auf der Geraden.', 'Parallele Geraden haben denselben Anstieg \\(m\\).', 'Das \\(n\\) der Parallelen findest du, indem du den Punkt einsetzt.'], beispiel: '\\(P(2 \\mid 7),\\ y = 3x + 1: \\ 3 \\cdot 2 + 1 = 7\\), also liegt \\(P\\) darauf.' },
  geradengleichung: { punkte: ['Anstieg aus zwei Punkten: \\(m = \\frac{y_2 - y_1}{x_2 - x_1}\\).', 'Danach einen Punkt in \\(y = mx + n\\) einsetzen und \\(n\\) ausrechnen.'], beispiel: '\\(A(1 \\mid 2),\\ B(3 \\mid 8): \\ m = \\frac{6}{2} = 3,\\ n = -1\\)' },
  wachstum: { punkte: ['Lineares Wachstum: In jedem Schritt kommt gleich viel dazu. \\(y = mx + n\\)', 'Exponentielles Wachstum: In jedem Schritt wird mit demselben Faktor malgenommen. \\(y = a \\cdot b^x\\)', 'Zunahme um \\(p\\,\\%\\): \\(b = 1 + \\frac{p}{100}\\). Abnahme: \\(b = 1 - \\frac{p}{100}\\).', 'Tabelle prüfen: gleiche Differenzen heißt linear, gleiche Quotienten heißt exponentiell.'], beispiel: '\\(200\\), jedes Jahr \\(+10\\,\\%\\): nach 3 Jahren \\(200 \\cdot 1{,}1^3 = 266{,}2\\)' },
  'quadratische-gleichungen': { punkte: ['Normalform \\(x^2 + px + q = 0\\): \\(x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}\\).', 'Steht vor \\(x^2\\) eine Zahl, teile zuerst durch sie.', 'Zahl unter der Wurzel: positiv heißt 2 Lösungen, 0 heißt 1 Lösung, negativ heißt keine.', 'Ohne Zahl am Ende: \\(x\\) ausklammern. Ohne \\(x\\)-Glied: nach \\(x^2\\) umstellen.'], beispiel: '\\(x^2 - 6x + 5 = 0: \\ x_{1,2} = 3 \\pm \\sqrt{9 - 5} \\Rightarrow x_1 = 1,\\ x_2 = 5\\)' },
  'text-wahrscheinlichkeit': { punkte: ['Überlege zuerst, welche Stufen der Versuch hat, und skizziere ein Baumdiagramm.', 'Entlang eines Pfades multiplizieren, passende Pfade addieren.', '„Mindestens einmal“: 1 minus die Wahrscheinlichkeit für „kein einziges Mal“.'] },
  expneg: { punkte: ['\\(10^{-n}\\) heißt: Das Komma rückt um \\(n\\) Stellen nach links.', 'Schreibweise mit Zehnerpotenz: eine Zahl von 1 bis unter 10 mal eine Zehnerpotenz.', 'Beim Multiplizieren: Zahlen multiplizieren, Exponenten addieren.'], beispiel: '\\(0{,}00042 = 4{,}2 \\cdot 10^{-4}\\)' },
};

export const kurzVon = (id) => (istReal() && REAL_KURZ[id]) || KURZ[id] || '';
export const erklaerungVon = (id) => (istReal() && REAL_ERKLAERUNGEN[id]) || ERKLAERUNGEN[id] || null;
