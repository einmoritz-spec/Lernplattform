// Trainer: Stetigkeit – abschnittsweise definierte Funktionen, Parameter für Stetigkeit, hebbare Lücken, knickfreie Übergänge

import { Polynom } from '../../core/polynom.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, dezTex } from '../gemeinsam.js';
const d = (v) => dezTex(v, 3);
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Stetigkeit';
export const stufen = ['leicht', 'mittel', 'schwer'];

const P = (k) => new Polynom(k);
const k = (v) => (v < 0 ? `(${d(v)})` : d(v));
const faelle = (g, h, x0) => `f(x) = \\begin{cases} ${g} & \\text{für } x < ${x0} \\\\ ${h} & \\text{für } x \\ge ${x0} \\end{cases}`;
const offen = (x, y, farbe) => [{ x, y, farbe, r: 5.5 }, { x, y, farbe: '#ffffff', r: 3 }];
const anders = (liste, soll) => liste.filter((e) => e.werte.every((v, i) => Number.isFinite(v) && Math.abs(v - soll[i]) > 0.05));
const STETIG = [{ id: 'ja', text: 'stetig an der Stelle' }, { id: 'nein', text: 'nicht stetig (Sprung)' }];

function bild(g, h, x0, mitPunkten = true) {
  const yg = g(x0), yh = h(x0);
  return {
    funktionen: [{ f: (x) => (x < x0 ? g(x) : NaN), farbe: FARBEN[0] }, { f: (x) => (x >= x0 ? h(x) : NaN), farbe: FARBEN[0] }],
    punkte: mitPunkten ? [...(Math.abs(yg - yh) > 1e-9 ? offen(x0, yg, FARBEN[0]) : []), { x: x0, y: yh, farbe: FARBEN[0], r: 5.5 }] : [],
    mitte: { x: x0, y: (yg + yh) / 2 }, einheiten: { x: 12, y: 12 },
  };
}

// zwei Teile, stetig oder mit Sprung
function sprung() {
  const x0 = zufall(-2, 3), stetig = Math.random() < 0.5;
  const g = Math.random() < 0.5 ? P([zufall(-3, 3), nichtNull(-2, 2)]) : P([zufall(-3, 3), 0, wahl([1, -1, 0.5])]);
  const m = nichtNull(-3, 3), soll = g.wert(x0) + (stetig ? 0 : nichtNull(-3, 3));
  const h = P([soll - m * x0, m]);
  const a = folge({
    text: 'Prüfe, ob \\(f\\) an der Nahtstelle stetig ist.', tex: faelle(g.tex(), h.tex(), x0),
    schritte: [
      zahlSchritt({ id: 'li', titel: 'Linksseitiger Grenzwert', frage: `Bestimme \\(\\lim\\limits_{x \\to ${x0}^-} f(x)\\).`, felder: [{ label: `\\lim\\limits_{x \\to ${x0}^-} f(x) =`, soll: g.wert(x0) }], tipps: [`Links von \\(${x0}\\) gilt der obere Term: \\(${x0}\\) in \\(${g.tex()}\\) einsetzen.`, `Ersetze jedes \\(x\\) durch \\(${k(x0)}\\) – Klammern bei negativen Zahlen – und rechne Potenz vor Punkt vor Strich.`], loesung: `\\(\\lim\\limits_{x \\to ${x0}^-} f(x) = ${d(g.wert(x0))}\\)`,
        falsch: anders([{ werte: [h.wert(x0)], hinweis: 'Das ist der rechte Term – links gilt der obere.' }, { werte: [g.koef(0).wert + [1, 2, 3, 4].reduce((sum, i) => sum + (g.koef(i).wert || 0) * x0, 0)], hinweis: 'Beim Einsetzen die Potenz nicht vergessen: \\(x^2\\) heißt \\(x \\cdot x\\), nicht nur \\(x\\).' }, { werte: [g.ableitung().wert(x0)], hinweis: 'Das ist die Steigung (Ableitung). Für den Grenzwert wird nur eingesetzt, nicht abgeleitet.' }], [g.wert(x0)]) }),
      zahlSchritt({ id: 're', titel: 'Funktionswert', frage: `Bestimme \\(f(${x0})\\) (= rechtsseitiger Grenzwert).`, felder: [{ label: `f(${x0}) =`, soll: h.wert(x0) }], tipps: [`Für \\(x \\ge ${x0}\\) gilt der untere Term \\(${h.tex()}\\).`, `Setze \\(x = ${x0}\\) in den unteren Term ein: \\(${d(m)} \\cdot ${k(x0)} ${(h.koef(0).wert < 0 ? '-' : '+')} ${d(Math.abs(h.koef(0).wert))}\\).`], loesung: `\\(f(${x0}) = ${d(h.wert(x0))}\\)`,
        falsch: anders([{ werte: [g.wert(x0)], hinweis: 'Das ist der obere Term. Für \\(x \\ge ' + x0 + '\\) – also auch für \\(x = ' + x0 + '\\) – gilt der untere.' }], [h.wert(x0)]) }),
      auswahlSchritt({ id: 'st', titel: 'Stetig?', frage: `Ist \\(f\\) an der Stelle \\(x = ${x0}\\) stetig?`, optionen: STETIG, soll: stetig ? 'ja' : 'nein', tipps: ['Stetig heißt: linksseitiger Grenzwert = Funktionswert (der Graph hat keinen Sprung).', `Vergleiche deine beiden Ergebnisse aus den Schritten davor: den linksseitigen Grenzwert bei \\(x = ${x0}\\) und \\(f(${x0})\\). Sind es dieselben Zahlen?`],
        hinweise: stetig ? { nein: 'Die beiden Werte sind gleich – der Graph springt dort nicht. Sprung heißt: verschiedene Werte.' } : { ja: 'Dass \\(f\\) an der Stelle definiert ist, reicht nicht: Der Funktionswert muss auch zum linksseitigen Grenzwert passen. Vergleiche beide Zahlen noch einmal.' }, loesung: stetig ? 'Stetig – beide Werte stimmen überein.' : `Nicht stetig – \\(${d(g.wert(x0))} \\ne ${d(h.wert(x0))}\\), der Graph springt.` }),
    ],
  });
  const gez = new Set(), B = () => bild((x) => g.wert(x), (x) => h.wert(x), x0, gez.has('st'));
  a.grafik = B();
  a.nachSchritt = (s) => { gez.add(s); const b = B(); return { funktionen: b.funktionen, punkte: b.punkte }; };
  return a;
}

// Parameter so wählen, dass f stetig ist
function parameter() {
  const x0 = wahl([-2, -1, 1, 2, 3]), art = wahl(['add', 'mal']);
  let g, h, gTex, hTex, a0, tipp, loes, falsch = [], wertFalsch = [], aFalsch = [];
  if (art === 'add') {
    const gp = P([zufall(-3, 3), zufall(-2, 2), wahl([1, -1])]), m = nichtNull(-3, 3);
    a0 = gp.wert(x0) - m * x0;
    g = (x) => gp.wert(x); h = (x) => m * x + a0; gTex = gp.tex(); hTex = `${m === 1 ? '' : m === -1 ? '-' : m}x + a`;
    tipp = `\\(${m} \\cdot ${k(x0)} + a = ${gp.wert(x0)}\\)`; loes = `\\(${m * x0} + a = ${gp.wert(x0)} \\Rightarrow a = ${a0}\\)`;
    falsch = [{ werte: [gp.wert(x0)], hinweis: 'Das ist der Wert, den der untere Term erreichen muss – nach \\(a\\) umstellen.' }, { werte: [gp.wert(x0) + m * x0], hinweis: 'Beim Umstellen von \\(' + m + ' \\cdot ' + k(x0) + ' + a = ' + gp.wert(x0) + '\\) wechselt \\(' + k(m * x0) + '\\) das Vorzeichen, wenn es auf die andere Seite wandert.' }, { werte: [m * x0], hinweis: 'Das ist nur der Teil \\(m x\\) des unteren Terms. Dazu kommt \\(a\\), und die Summe muss den Wert des oberen Terms ergeben.' }];
    wertFalsch = [{ werte: [m * x0 + 0], hinweis: 'Gefragt ist der Term ohne Parameter – das ist hier der obere Term.' }];
  } else {
    a0 = nichtNull(-2, 2); const hp = P([zufall(-4, 4), nichtNull(-3, 3)]);
    const c = hp.wert(x0) - a0 * x0 * x0;
    g = (x) => a0 * x * x + c; h = (x) => hp.wert(x); gTex = c ? `a x^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : 'a x^2'; hTex = hp.tex();
    tipp = `\\(a \\cdot ${k(x0)}^2 ${c ? `${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${hp.wert(x0)}\\)`; loes = `\\(${x0 * x0}a = ${hp.wert(x0) - c} \\Rightarrow a = ${a0}\\)`;
    falsch = [{ werte: [(hp.wert(x0) - c) / x0], hinweis: `Das Quadrat nicht vergessen: Vor \\(a\\) steht \\(${k(x0)}^2 = ${x0 * x0}\\), nicht \\(${x0}\\).` }, { werte: [hp.wert(x0) / (x0 * x0)], hinweis: 'Die Konstante im oberen Term muss erst auf die andere Seite gebracht werden, bevor du durch \\(' + x0 * x0 + '\\) teilst.' }, { werte: [(hp.wert(x0) + c) / (x0 * x0)], hinweis: 'Die Konstante wandert mit umgekehrtem Vorzeichen auf die andere Seite.' }];
    wertFalsch = [{ werte: [c], hinweis: 'Gefragt ist der Term ohne Parameter – das ist hier der untere Term.' }];
  }
  const ziel = h(x0);
  const a = folge({
    text: 'Bestimme den Parameter \\(a\\) so, dass \\(f\\) überall stetig ist.', tex: faelle(gTex, hTex, x0),
    schritte: [
      zahlSchritt({ id: 'wert', titel: 'Wert an der Nahtstelle', frage: `Welchen Wert hat der Term ohne Parameter an der Stelle \\(x = ${x0}\\)?`, felder: [{ label: art === 'add' ? `\\lim\\limits_{x \\to ${x0}^-} f(x) =` : `f(${x0}) =`, soll: art === 'add' ? g(x0) : ziel }], tipps: [`\\(${x0}\\) in \\(${art === 'add' ? gTex : hTex}\\) einsetzen.`, `Der Term \\(${art === 'add' ? gTex : hTex}\\) enthält kein \\(a\\) und lässt sich komplett ausrechnen. Ersetze \\(x\\) durch \\(${k(x0)}\\), Potenz vor Punkt vor Strich.`], loesung: `\\(${art === 'add' ? g(x0) : ziel}\\)`,
        falsch: wertFalsch.filter((e) => Math.abs(e.werte[0] - (art === 'add' ? g(x0) : ziel)) > 0.05) }),
      zahlSchritt({ id: 'a', titel: 'Parameter', frage: 'Für welches \\(a\\) passen beide Teile zusammen?', felder: [{ label: 'a =', soll: a0 }], tipps: ['Beide Terme müssen an der Nahtstelle denselben Wert haben.', tipp], loesung: loes, falsch: anders(falsch, [a0]) }),
    ],
  });
  const gez = new Set(), B = () => (gez.has('a') ? bild(g, h, x0) : { ...bild(art === 'add' ? g : () => NaN, art === 'add' ? () => NaN : h, x0, false) });
  a.grafik = B();
  a.nachSchritt = (s) => { gez.add(s); const b = B(); return { funktionen: b.funktionen, punkte: b.punkte }; };
  return a;
}

// Definitionslücke: hebbar oder Polstelle
function luecke() {
  const c = nichtNull(-3, 3), hebbar = Math.random() < 0.6;
  let Z, b;
  if (hebbar) { b = zufall(-4, 4); Z = P([b, 1]).mal(P([-c, 1])); }
  else { do Z = P([zufall(-6, 6), zufall(-3, 3), 1]); while (Math.abs(Z.wert(c)) < 1e-9); }
  const zc = Z.wert(c), grenz = hebbar ? c + b : null;
  const f = (x) => Z.wert(x) / (x - c);
  const schritte = [
    zahlSchritt({ id: 'dl', titel: 'Definitionslücke', frage: 'An welcher Stelle ist \\(f\\) nicht definiert?', felder: [{ label: 'x_0 =', soll: c }], tipps: ['Der Nenner darf nicht 0 werden.', `Setze den Nenner \\(${P([-c, 1]).tex()}\\) gleich 0 und löse nach \\(x\\) auf.`], loesung: `\\(x - ${k(c)} = 0 \\Rightarrow x_0 = ${c}\\)`, falsch: [{ werte: [-c], hinweis: 'Vorzeichen: \\(x - c = 0\\) heißt \\(x = c\\).' }] }),
    zahlSchritt({ id: 'z', titel: 'Zähler an der Lücke', frage: `Welchen Wert hat der Zähler an der Stelle \\(x_0 = ${c}\\)?`, felder: [{ label: `Z(${c}) =`, soll: zc }], tipps: [`\\(${c}\\) in \\(${Z.tex()}\\) einsetzen.`, `Ersetze jedes \\(x\\) im Zähler durch \\(${k(c)}\\) (Klammern bei negativen Zahlen) und rechne Schritt für Schritt: erst Potenz, dann Punkt, dann Strich.`], loesung: `\\(Z(${c}) = ${zc}\\)`,
      falsch: anders([{ werte: [Z.wert(-c)], hinweis: `Eingesetzt wird die Lücke \\(x_0 = ${c}\\), nicht \\(${-c}\\).` }], [zc]) }),
    auswahlSchritt({ id: 'art', titel: 'Art der Lücke', frage: 'Was liegt an der Stelle \\(x_0\\) vor?', optionen: [{ id: 'h', text: 'hebbare Definitionslücke' }, { id: 'p', text: 'Polstelle' }], soll: hebbar ? 'h' : 'p', tipps: ['Ist auch der Zähler 0, kann man \\((x - x_0)\\) kürzen: hebbar. Sonst wird \\(|f(x)|\\) beliebig groß: Polstelle.', `Schau auf dein Ergebnis aus dem Schritt davor: Ist \\(Z(${c})\\) gleich 0 oder nicht? Der Nenner ist an dieser Stelle ja 0.`],
        hinweise: hebbar ? { p: 'Wenn der Zähler an der Lücke ebenfalls 0 ist, steht dort \\(\\frac{0}{0}\\): Dann haben Zähler und Nenner den Faktor \\((x - x_0)\\) gemeinsam – er lässt sich kürzen. Eine Polstelle braucht einen Zähler ungleich 0.' } : { h: 'Hebbar ist die Lücke nur, wenn sich ein Faktor kürzen lässt – das setzt voraus, dass der Zähler an der Stelle 0 ist. Hier ist er es nicht, der Nenner wird 0 und \\(|f(x)|\\) wird beliebig groß.' }, loesung: hebbar ? 'Zähler und Nenner sind 0 – der Faktor kürzt sich weg: hebbar.' : 'Nur der Nenner ist 0: Polstelle.' }),
  ];
  if (hebbar) schritte.push(zahlSchritt({ id: 'gw', titel: 'Stetige Fortsetzung', frage: `Mit welchem Wert \\(f(${c})\\) wird \\(f\\) stetig fortgesetzt?`, felder: [{ label: `f(${c}) =`, soll: grenz }], tipps: ['Zähler in Linearfaktoren zerlegen, den Faktor aus dem Nenner kürzen und dann die Lücke in den gekürzten Term einsetzen.', `Zähler faktorisieren: \\(${Z.tex()} = (${P([b, 1]).tex()})(${P([-c, 1]).tex()})\\), dann kürzen.`], loesung: `\\(f(x) = ${P([b, 1]).tex()} \\Rightarrow \\lim\\limits_{x \\to ${c}} f(x) = ${grenz}\\)`,
    falsch: anders([{ werte: [0], hinweis: '\\(\\frac{0}{0}\\) ist kein Wert. Erst den gemeinsamen Faktor kürzen, dann einsetzen.' }, { werte: [b], hinweis: `Nach dem Kürzen bleibt \\(${P([b, 1]).tex()}\\) – hier musst du noch \\(x = ${c}\\) einsetzen.` }, { werte: [-b + c], hinweis: 'Setze die Lücke in den gekürzten Term ein: Aus \\(x + b\\) wird \\(x_0 + b\\) – prüfe das Vorzeichen von \\(b\\).' }], [grenz]) }));
  const a = folge({ text: 'Untersuche die Definitionslücke von \\(f\\).', tex: `f(x) = \\frac{${Z.tex()}}{${P([-c, 1]).tex()}}`, schritte });
  const gez = new Set();
  const B = () => ({ funktionen: [{ f: (x) => (Math.abs(x - c) < 1e-3 ? NaN : f(x)), farbe: FARBEN[0] }], punkte: hebbar && gez.has('gw') ? offen(c, grenz, FARBEN[0]) : [], mitte: { x: c, y: hebbar ? grenz : 0 }, einheiten: { x: 12, y: 12 } });
  a.grafik = B();
  a.nachSchritt = (s) => { gez.add(s); const x = B(); return { funktionen: x.funktionen, punkte: x.punkte }; };
  return a;
}

// stetig und ohne Knick (differenzierbar): Gerade an Parabel anschließen
function knick() {
  const x0 = wahl([-2, -1, 1, 2]), a2 = wahl([1, -1, 0.5, -0.5, 2]), c = zufall(-3, 3);
  const g = P([c, 0, a2]), m = g.ableitung().wert(x0), n = g.wert(x0) - m * x0;
  const a = folge({
    text: 'Bestimme \\(m\\) und \\(n\\) so, dass \\(f\\) an der Nahtstelle stetig ist und keinen Knick hat.', tex: faelle(g.tex(), 'mx + n', x0),
    schritte: [
      zahlSchritt({ id: 'm', titel: 'Gleiche Steigung', frage: 'Ohne Knick müssen die Steigungen übereinstimmen. Bestimme \\(m\\).', felder: [{ label: 'm =', soll: m }], tipps: [`\\(m = g'(${x0})\\) mit \\(g(x) = ${g.tex()}\\).`, `\\(g'(x) = ${g.ableitung().tex()}\\)`], loesung: `\\(m = g'(${x0}) = ${d(m)}\\)`, falsch: anders([{ werte: [g.wert(x0)], hinweis: 'Das ist der Funktionswert. Für die Steigung brauchst du die Ableitung.' }, { werte: [2 * a2], hinweis: `Die Ableitung von \\(x^2\\) ist \\(2x\\) – an der Stelle \\(x = ${x0}\\) musst du noch einsetzen: \\(g'(x) = ${g.ableitung().tex()}\\).` }, { werte: [a2 * x0], hinweis: 'Der Exponent 2 kommt beim Ableiten als Faktor nach vorne: \\((a x^2)\\\' = 2a x\\).' }], [m]) }),
      zahlSchritt({ id: 'n', titel: 'Gleicher Wert', frage: 'Stetig heißt: gleicher Wert an der Nahtstelle. Bestimme \\(n\\).', felder: [{ label: 'n =', soll: n }], tipps: ['Stetig heißt: Bei \\(x = ' + x0 + '\\) liefern beide Teile denselben Wert, also \\(m \\cdot ' + k(x0) + ' + n = g(' + x0 + ')\\). Setze das bekannte \\(m\\) ein und stelle nach \\(n\\) um.', `\\(${d(m)} \\cdot ${k(x0)} + n = g(${x0}) = ${d(g.wert(x0))}\\)`], loesung: `\\(n = ${d(g.wert(x0))} - ${k(m * x0)} = ${d(n)}\\)`,
      falsch: anders([{ werte: [g.wert(x0)], hinweis: 'Das ist der Funktionswert \\(g(x_0)\\). Der Achsenabschnitt \\(n\\) ist der Wert bei \\(x = 0\\): noch \\(m \\cdot x_0\\) abziehen.' }, { werte: [g.wert(x0) + m * x0], hinweis: 'Beim Umstellen von \\(m x_0 + n = g(x_0)\\) wird \\(m x_0\\) subtrahiert, nicht addiert.' }, { werte: [g.wert(x0) - m], hinweis: 'Eingesetzt wird die Stelle \\(x_0\\), nicht nur \\(m\\) allein: \\(m \\cdot x_0\\).' }], [n]) }),
    ],
  });
  const gez = new Set(), B = () => (gez.has('n') ? bild((x) => g.wert(x), (x) => m * x + n, x0) : bild((x) => g.wert(x), () => NaN, x0, false));
  a.grafik = B();
  a.nachSchritt = (s) => { gez.add(s); const b = B(); return { funktionen: b.funktionen, punkte: b.punkte }; };
  return a;
}

const VORRAT = { leicht: [sprung], mittel: [parameter, sprung], schwer: [luecke, knick, parameter] };
export const arten = [
  { id: 'sprung', titel: 'Sprungstellen erkennen' },
  { id: 'parameter', titel: 'Parameter für Stetigkeit bestimmen' },
  { id: 'luecke', titel: 'Definitionslücken' },
  { id: 'knick', titel: 'Stetig und ohne Knick (differenzierbar)' },
];
const ARTEN = { sprung, parameter, luecke, knick };
export const neueAufgabe = (stufe, art) => (ARTEN[art] || (art === 'mix' ? wahl(Object.values(ARTEN)) : wahl(VORRAT[stufe] || VORRAT.mittel)))();
