// Schulform: Gymnasium (alles, Klasse 5–12) oder Realschule (Klasse 5–10).
// Der Realschulgang folgt dem Fachlehrplan Mathematik Sekundarschule Sachsen-Anhalt (2019), Bildungsgang Realschulabschluss.
// Hier steht, welche Themen es gibt, welche Übungen dazugehören und welche Aufgabenarten in welchen Stufen passen.

import { mitSamen } from './core/samen.js';

let form = 'gym';
export const istReal = () => form === 'real';
export const setzeForm = (f) => { form = f === 'real' ? 'real' : 'gym'; };

// „w:Name“ = Werkzeug. Übungen heißen wie in den Gymnasialthemen, wenn hier kein eigener Titel steht.
const T = (id, basis, jahrgang, titel, inhalte, module) => ({ id: `r-${id}`, basis, jahrgang, titel, inhalte, module });
export const REAL_THEMEN = {
  zahlen: [
    T('natuerliche-zahlen', 'natuerliche-zahlen', '5-6', 'Natürliche Zahlen', 'Große Zahlen, Rechenregeln, Teilbarkeit, römische Zahlen', ['grosszahlen', 'schriftlich', 'rechenregeln', 'teilbarkeit', 'ggtkgv', 'roemisch', 'text-natuerlich', 'w:Zahlenrechner']),
    T('gleichungen56', 'einfache-gleichungen', '5-6', 'Gleichungen', 'Terme, Umkehraufgaben, einfache Ungleichungen', ['umkehraufgabe', 'terme56', 'w:Löser']),
    T('brueche', 'brueche', '5-6', 'Brüche', 'Bruchteile, Kürzen, Vergleichen, Rechnen mit Brüchen', ['bruchteile', 'zahlenstrahl', 'gemischtezahlen', 'bruchrechnen', 'bruchdezimal', 'text-brueche', 'w:Bruchrechner']),
    T('dezimalbrueche', 'dezimalbrueche', '5-6', 'Dezimalbrüche', 'Stellenwerte, Runden, Rechnen mit Dezimalbrüchen', ['stellenwert', 'dezimal']),
    T('groessen', 'groessen', '5-6', 'Größen', 'Länge, Masse, Zeit, Geld, Maßstab', ['einheiten', 'massstab', 'text-groessen']),
    T('rationale-zahlen', 'rationale-zahlen-und-wurzeln', '7-8', 'Rationale und reelle Zahlen', 'Negative Zahlen, Zahlbereiche, Quadrat- und Kubikwurzeln', ['ganzezahlen', 'rationale', 'zahlbereiche', 'wurzeln']),
    T('prozentrechnung', 'prozentrechnung', '7-8', 'Prozent- und Zinsrechnung', 'Grundwert, Prozentwert, Prozentsatz, Zinsen, Promille', ['prozent', 'text-prozent', 'w:Prozentrechner']),
    T('gleichungen', 'gleichungen-und-ungleichungen', '7-8', 'Gleichungen und Formeln', 'Lineare Gleichungen, Verhältnisgleichungen, Formeln umstellen', ['gleichungen', 'betragsgleichungen', 'formeln', 'text-gleichungen', 'w:Löser']),
    T('variablen', 'arbeiten-mit-variablen', '7-8', 'Terme mit Variablen', 'Zusammenfassen, Klammern auflösen, Ausklammern, Termwerte', ['terme', 'w:Löser']),
    T('potenzen', 'potenzen-und-logarithmen', '9', 'Potenzen und binomische Formeln', 'Potenzgesetze, Zehnerpotenzen, binomische Formeln', ['potenzen', 'expneg', 'binomisch', 'w:Löser']),
  ],
  raum: [
    T('grundbegriffe', 'grundbegriffe-und-abbildungen', '5-6', 'Grundbegriffe und Symmetrie', 'Strecken und Geraden, Koordinaten, Spiegeln, Verschieben, Winkel', ['linien', 'koordinaten', 'winkelarten', 'symmetrie', 'abbildungen', 'w:Geometrie']),
    T('umfang-flaeche-volumen', 'umfang-flaeche-volumen', '5-6', 'Umfang, Fläche, Volumen', 'Rechteck, Quader, Würfel, Netze', ['flaechen56', 'koerper56', 'wuerfel']),
    T('winkel', 'winkelbeziehungen', '5-6', 'Winkelbeziehungen', 'Scheitelwinkel, Nebenwinkel, Winkelsumme', ['winkelbeziehungen']),
    T('dreiecke', 'dreiecke-und-vierecke', '5-6', 'Dreiecke', 'Dreiecksarten, Konstruktion, Kongruenz, besondere Linien', ['dreiecke', 'dreieckskonstruktion', 'dreieckspunkte']),
    T('vierecke', 'dreiecke-und-vierecke', '7-8', 'Vierecke', 'Eigenschaften, Umfang und Flächeninhalt', ['vierecke', 'parallelogramm']),
    T('kreise', 'kreise', '7-8', 'Kreise', 'Umfang, Flächeninhalt, Tangente, Satz des Thales', ['kreis', 'kreiswinkel', 'kreistangenten']),
    T('prismen', 'koerper', '7-8', 'Prismen und Zylinder', 'Netze, Schrägbild, Zweitafelbild, Volumen und Oberfläche', ['koerperdarstellung', 'prisma56', 'koerper78', 'w:3D']),
    T('pythagoras', 'satzgruppe-des-pythagoras', '7-8', 'Satz des Pythagoras', 'Seiten berechnen, Umkehrung, Anwendungen', ['pythagoras', 'pythagoras2', 'text-pythagoras']),
    T('koerper', 'koerper', '9', 'Pyramide, Kegel, Kugel', 'Volumen, Oberfläche, zusammengesetzte Körper', ['koerper', 'text-koerper', 'w:3D']),
    T('aehnlichkeit', 'aehnlichkeit', '10', 'Ähnlichkeit', 'Zentrische Streckung, ähnliche Dreiecke, Streckenverhältnisse', ['streckung', 'aehnliche-dreiecke']),
    T('trigonometrie', 'trigonometrie', '10', 'Trigonometrie', 'Sinus, Kosinus, Tangens, Sinussatz, Kosinussatz, Flächensatz', ['trigonometrie', 'text-trigonometrie', 'w:Dreiecksrechner']),
  ],
  funktionen: [
    T('zuordnungen', 'proportionalitaet', '5-6', 'Zuordnungen', 'Proportional, umgekehrt proportional, Dreisatz', ['zuordnungen', 'dreisatz', 'w:Grafik']),
    T('lineare-funktionen', 'lineare-funktionen', '7-8', 'Lineare Funktionen', 'Anstieg, Schnitt mit der y-Achse, Nullstelle, Graph', ['steigung', 'lineare-eigenschaften', 'geradengleichung', 'geradenlage', 'text-lineare-funktionen', 'w:Grafik']),
    T('gleichungssysteme', 'gleichungssysteme-zwei-variablen', '9', 'Lineare Gleichungssysteme', 'Einsetzungsverfahren, grafisch lösen, Lösbarkeit', ['einsetzungsverfahren', 'text-lgs2', 'w:LGS-Rechner']),
    T('potenzfunktionen', 'funktionsklassen', '9', 'Potenzfunktionen und Wachstum', 'y = x², x³, 1/x, 1/x², y = 2ˣ, lineares und exponentielles Wachstum', ['einfache-potenzfunktionen', 'wachstum', 'w:Grafik']),
    T('quadratisch', 'quadratische-gleichungen-und-funktionen', '10', 'Quadratische Gleichungen und Funktionen', 'Lösungsformel, Scheitelpunkt, Nullstellen, Parabeln', ['quadratische-gleichungen', 'normalparabeln', 'text-quadratisch', 'w:Löser', 'w:Grafik']),
    T('sinusfunktion', 'funktionsklassen', '10', 'Sinusfunktion', 'y = a · sin x, Periode, Nullstellen, Bogenmaß', ['einfache-sinusfunktion', 'w:Grafik']),
  ],
  daten: [
    T('daten', 'daten-darstellen', '5-6', 'Daten darstellen', 'Strichlisten, Diagramme, arithmetisches Mittel', ['diagramme', 'kreisdiagramm', 'kenngroessen', 'w:Statistik']),
    T('wahrscheinlichkeit', 'wahrscheinlichkeit', '7-8', 'Häufigkeit und Wahrscheinlichkeit', 'Relative Häufigkeit, Zufallsversuche, Gegenereignis', ['zufall56', 'haeufigkeiten', 'laplace', 'w:Wahrscheinlichkeit']),
    T('tabellen', 'daten-darstellen', '7-8', 'Tabellenkalkulation', 'Zellen, Formeln, Summe und Mittelwert', ['tabellenkalkulation']),
    T('haeufigkeitsverteilungen', 'haeufigkeitsverteilungen', '9', 'Häufigkeitsverteilungen', 'Klassen, Mittelwert, Median, Spannweite, Abweichung', ['histogramm', 'abweichung', 'w:Statistik']),
    T('zweistufig', 'mehrstufige-zufallsversuche', '9', 'Zweistufige Zufallsversuche', 'Baumdiagramm, Produktregel, Summenregel', ['baumdiagramm', 'text-wahrscheinlichkeit', 'w:Baumdiagramm-Rechner']),
  ],
};

// Eigene Titel im Realschulgang (sonst gilt der Titel der Übung)
export const REAL_TITEL = {
  betragsgleichungen: 'Verhältnisgleichungen', kreiswinkel: 'Satz des Thales', kreistangenten: 'Tangente am Kreis',
  koerper78: 'Prisma und Zylinder berechnen', koerper: 'Pyramide, Kegel, Kugel', wurzeln: 'Quadratwurzeln',
  trigonometrie: 'Dreiecksberechnung', geradengleichung: 'Geradengleichung aufstellen',
  einsetzungsverfahren: 'Einsetzungsverfahren', 'einfache-potenzfunktionen': 'Potenzfunktionen und y = 2ˣ', normalparabeln: 'Quadratische Funktionen',
  'einfache-sinusfunktion': 'Sinusfunktion', 'aehnliche-dreiecke': 'Ähnliche Dreiecke', abweichung: 'Kenngrößen und Abweichung', tabellenkalkulation: 'Tabellenkalkulation',
  pythagoras2: 'Umkehrung und Raumdiagonale', geradenlage: 'Punktprobe und Parallelen', expneg: 'Zehnerpotenzen',
};

// Welche Aufgabenarten in welchen Stufen gehören zum Realschulgang? l = leicht, m = mittel, s = schwer.
// Übungen ohne Eintrag bleiben, wie sie sind. Die Aufgaben selbst sind dieselben wie am Gymnasium.
const alle = (...ids) => Object.fromEntries(ids.map((id) => [id, 'lms']));
export const REAL_ARTEN = {
  teilbarkeit: { regeln: 'lm', prim: 'lms', zerlegung: 'lm' },
  ggtkgv: { ggt: 'lm', kgv: 'lm', sach: 'lm' },
  bruchrechnen: { kuerzen: 'lms', addieren: 'lms', multiplizieren: 'lms', anteile: 'lms', gemischt: 'lm', vergleichen: 'lms' },
  dreisatz: { prop: 'lms', anti: 'lms', erkennen: 'lms' },
  abbildungen: { verschieben: 'lms', spiegeln: 'lms' },
  winkelarten: { art: 'lms', messen: 'lms', berechnen: 'lm' },
  wuerfel: { vorderansicht: 'lm', ansichten: 'lm', hoehenplan: 'lm' },
  winkelbeziehungen: { geraden: 'lms', dreieck: 'lms' },
  dreieckspunkte: { begriffe: 'lm', winkel: 'l' },
  kenngroessen: { berechnen: 'lm', rueckwaerts: 'lm', ausreisser: 'lm' },
  rationale: { addsub: 'lms', multdiv: 'lms', vorrang: 'lm', potenz: 'lm', wurzel: 'lm' },
  wurzeln: { ziehen: 'lms' },
  prozent: alle('grund', 'alltag', 'grundwert', 'zinsen'),
  'text-prozent': { rabatt: 'lms', mwst: 'lms', grundwert: 'lm', veraendern: 'lm', zinsen: 'lm', zinseszins: 'lm', promille: 'lm' },
  gleichungen: { beiderseits: 'lms', klammern: 'lm', brueche: 'lm', loesbarkeit: 'lm' },
  betragsgleichungen: { verhaeltnis: 'lms' },
  'text-gleichungen': { zahlen: 'lms', alter: 'lm', geometrie: 'lms', bewegung: 'lm', aufteilen: 'lms' },
  terme: { zusammenfassen: 'lms', ausmultiplizieren: 'lm', faktorisieren: 'lm', aufstellen: 'lms', termwerte: 'lm' },
  potenzen: { basis: 'lm', klammer: 'lm', negativ: 'lm', zehner: 'lms' },
  expneg: { negativ: 'lm', wissenschaftlich: 'lms', rechnen: 'lms' },
  binomisch: { ausmultiplizieren: 'lms', rueckwaerts: 'lm', luecken: 'l', kopf: 'lm' },
  kreis: { grundlagen: 'lms', anwendung: 'lms' },
  kreiswinkel: { thales: 'lms' },
  kreistangenten: { eine: 'lm' },
  vierecke: { eigenschaften: 'lms', flaeche: 'lms', rueckwaerts: 'lm' },
  pythagoras2: { umkehrung: 'lms', raum: 'lms', pyramide: 'lm' },
  koerper: { spitz: 'lms', kugel: 'lms', zusammen: 'lms', rueckwaerts: 'lm' },
  'text-koerper': { kegel: 'lms', pyramide: 'lms', kugel: 'lms' },
  streckung: { bildpunkte: 'l', laengen: 'lms' },
  trigonometrie: { seite: 'lms', winkel: 'lms', sinussatz: 'lm', kosinussatz: 'lm', flaeche: 'lm' },
  'text-trigonometrie': { turm: 'lm', steigung: 'lms', leiter: 'lms', entfernung: 'lm', zweistandorte: 'l' },
  geradengleichung: { punktsteigung: 'lms', zweipunkte: 'lms' },
  geradenlage: { punktprobe: 'lms', parallele: 'lms' },
  'lineare-eigenschaften': { nullstelle: 'lms', monotonie: 'lm', zuordnen: 'lms', tabelle: 'lms', graph: 'lms' },
  'text-lgs2': { tiere: 'lm', zahlen: 'lm', eintritt: 'lms', tarif: 'lms', muenzen: 'lm', rechteck: 'lm' },
  wachstum: { wert: 'lm', modell: 'lm' },
  'quadratische-gleichungen': { rein: 'lms', ausklammern: 'lms', normal: 'lms', allgemein: 'lm', umstellen: 'lm', anzahl: 'lm' },
  'text-quadratisch': { wurf: 'lm', flaeche: 'l', bruecke: 'lm', gewinn: 'l' },
  laplace: { einfach: 'lms', gegenereignis: 'l', karten: 'lm' },
  haeufigkeiten: { relativ: 'lms', prognose: 'lm', gesetz: 'lm' },
  zufall56: { sicher: 'lms', urne: 'lms', gluecksrad: 'lms' },
  baumdiagramm: { mit: 'lm', ohne: 'lm', mindestens: 'l', ungleich: 'lm' },
  'text-wahrscheinlichkeit': { elfmeter: 'l', quiz: 'l', ampeln: 'l', mindestens: 'l' },
  zahlbereiche: { zuordnen: 'lm', rational: 'lm', genau: 'lm' },
};

const BUCHSTABE = { leicht: 'l', mittel: 'm', schwer: 's' };
const ALLE_STUFEN = ['leicht', 'mittel', 'schwer'];

// Stufen, die es für eine Übung (und eine bestimmte Aufgabenart) gibt
export function stufenFuer(id, art = null, real = istReal()) {
  const e = real ? REAL_ARTEN[id] : null;
  if (!e) return ALLE_STUFEN;
  const erlaubt = art && art !== 'mix' && e[art] ? e[art] : Object.values(e).join('');
  return ALLE_STUFEN.filter((s) => erlaubt.includes(BUCHSTABE[s]));
}
// Nächste vorhandene Stufe, lieber eine leichtere
export function passendeStufe(id, stufe, art = null, real = istReal()) {
  const da = stufenFuer(id, art, real);
  if (da.includes(stufe)) return stufe;
  const i = ALLE_STUFEN.indexOf(stufe);
  return [...da].reverse().find((s) => ALLE_STUFEN.indexOf(s) < i) || da[0];
}
// Aufgabenarten, die es im Realschulgang auf dieser Stufe gibt (ohne Stufe: auf irgendeiner)
export function artenFuer(id, arten, stufe = null, real = istReal()) {
  const e = real ? REAL_ARTEN[id] : null;
  if (!e || !arten) return arten;
  return arten.filter((a) => e[a.id] && (!stufe || e[a.id].includes(BUCHSTABE[stufe])));
}
// Im Realschulgang wird „Alle Aufgabenarten“ schon vor dem Erzeugen auf eine passende Art festgelegt.
// Sie hängt nur vom Samen ab und steht im Verlauf und im Link, damit überall dieselbe Aufgabe entsteht.
export function konkreteArt(id, arten, stufe, art, samen, real = istReal()) {
  if (!real || !arten || !REAL_ARTEN[id]) return art;
  const da = artenFuer(id, arten, stufe, true);
  if (!da.length || (art && art !== 'mix' && da.some((a) => a.id === art))) return art;
  return mitSamen((samen ^ 0x5bd1e995) >>> 0, () => da[Math.floor(Math.random() * da.length)].id);
}

// Übungen je Realschulthema (für die Klassenarbeiten)
export const REAL_UEBUNGEN = Object.fromEntries(Object.values(REAL_THEMEN).flat().map((t) => [t.id, t.module.filter((m) => !m.startsWith('w:'))]));

// Werkzeuge, die erst am Gymnasium gebraucht werden
export const NUR_GYM_WERKZEUGE = ['integral', 'matrix', 'vektor', 'kurve', 'binomial', 'ableiten'];
