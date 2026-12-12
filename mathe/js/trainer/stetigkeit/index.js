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
      zahlSchritt({ id: 'li', titel: 'Linksseitiger Grenzwert', frage: `Bestimme \\(\\lim\\limits_{x \\to ${x0}^-} f(x)\\).`, felder: [{ label: `\\lim\\limits_{x \\to ${x0}^-} f(x) =`, soll: g.wert(x0) }], tipps: [`Links von \\(${x0}\\) gilt der obere Term: \\(${x0}\\) in \\(${g.tex()}\\) einsetzen.`], loesung: `\\(\\lim\\limits_{x \\to ${x0}^-} f(x) = ${d(g.wert(x0))}\\)`, falsch: [{ werte: [h.wert(x0)], hinweis: 'Das ist der rechte Term – links gilt der obere.' }] }),
      zahlSchritt({ id: 're', titel: 'Funktionswert', frage: `Bestimme \\(f(${x0})\\) (= rechtsseitiger Grenzwert).`, felder: [{ label: `f(${x0}) =`, soll: h.wert(x0) }], tipps: [`Für \\(x \\ge ${x0}\\) gilt der untere Term \\(${h.tex()}\\).`], loesung: `\\(f(${x0}) = ${d(h.wert(x0))}\\)` }),
      auswahlSchritt({ id: 'st', titel: 'Stetig?', frage: `Ist \\(f\\) an der Stelle \\(x = ${x0}\\) stetig?`, optionen: STETIG, soll: stetig ? 'ja' : 'nein', tipps: ['Stetig heißt: linksseitiger Grenzwert = Funktionswert (der Graph hat keinen Sprung).'], loesung: stetig ? 'Stetig – beide Werte stimmen überein.' : `Nicht stetig – \\(${d(g.wert(x0))} \\ne ${d(h.wert(x0))}\\), der Graph springt.` }),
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
  let g, h, gTex, hTex, a0, tipp, loes, falsch = [];
  if (art === 'add') {
    const gp = P([zufall(-3, 3), zufall(-2, 2), wahl([1, -1])]), m = nichtNull(-3, 3);
    a0 = gp.wert(x0) - m * x0;
    g = (x) => gp.wert(x); h = (x) => m * x + a0; gTex = gp.tex(); hTex = `${m === 1 ? '' : m === -1 ? '-' : m}x + a`;
    tipp = `\\(${m} \\cdot ${k(x0)} + a = ${gp.wert(x0)}\\)`; loes = `\\(${m * x0} + a = ${gp.wert(x0)} \\Rightarrow a = ${a0}\\)`;
    falsch = [{ werte: [gp.wert(x0)], hinweis: 'Das ist der Wert, den der untere Term erreichen muss – nach \\(a\\) umstellen.' }];
  } else {
    a0 = nichtNull(-2, 2); const hp = P([zufall(-4, 4), nichtNull(-3, 3)]);
    const c = hp.wert(x0) - a0 * x0 * x0;
    g = (x) => a0 * x * x + c; h = (x) => hp.wert(x); gTex = c ? `a x^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : 'a x^2'; hTex = hp.tex();
    tipp = `\\(a \\cdot ${k(x0)}^2 ${c ? `${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${hp.wert(x0)}\\)`; loes = `\\(${x0 * x0}a = ${hp.wert(x0) - c} \\Rightarrow a = ${a0}\\)`;
  }
  const ziel = h(x0);
  const a = folge({
    text: 'Bestimme den Parameter \\(a\\) so, dass \\(f\\) überall stetig ist.', tex: faelle(gTex, hTex, x0),
    schritte: [
      zahlSchritt({ id: 'wert', titel: 'Wert an der Nahtstelle', frage: `Welchen Wert hat der Term ohne Parameter an der Stelle \\(x = ${x0}\\)?`, felder: [{ label: art === 'add' ? `\\lim\\limits_{x \\to ${x0}^-} f(x) =` : `f(${x0}) =`, soll: art === 'add' ? g(x0) : ziel }], tipps: [`\\(${x0}\\) in \\(${art === 'add' ? gTex : hTex}\\) einsetzen.`], loesung: `\\(${art === 'add' ? g(x0) : ziel}\\)` }),
      zahlSchritt({ id: 'a', titel: 'Parameter', frage: 'Für welches \\(a\\) passen beide Teile zusammen?', felder: [{ label: 'a =', soll: a0 }], tipps: ['Beide Terme müssen an der Nahtstelle denselben Wert haben.', tipp], loesung: loes, falsch }),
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
    zahlSchritt({ id: 'dl', titel: 'Definitionslücke', frage: 'An welcher Stelle ist \\(f\\) nicht definiert?', felder: [{ label: 'x_0 =', soll: c }], tipps: ['Der Nenner darf nicht 0 werden.'], loesung: `\\(x - ${k(c)} = 0 \\Rightarrow x_0 = ${c}\\)`, falsch: [{ werte: [-c], hinweis: 'Vorzeichen: \\(x - c = 0\\) heißt \\(x = c\\).' }] }),
    zahlSchritt({ id: 'z', titel: 'Zähler an der Lücke', frage: `Welchen Wert hat der Zähler an der Stelle \\(x_0 = ${c}\\)?`, felder: [{ label: `Z(${c}) =`, soll: zc }], tipps: [`\\(${c}\\) in \\(${Z.tex()}\\) einsetzen.`], loesung: `\\(Z(${c}) = ${zc}\\)` }),
    auswahlSchritt({ id: 'art', titel: 'Art der Lücke', frage: 'Was liegt an der Stelle \\(x_0\\) vor?', optionen: [{ id: 'h', text: 'hebbare Definitionslücke' }, { id: 'p', text: 'Polstelle' }], soll: hebbar ? 'h' : 'p', tipps: ['Ist auch der Zähler 0, kann man \\((x - x_0)\\) kürzen: hebbar. Sonst wird \\(|f(x)|\\) beliebig groß: Polstelle.'], loesung: hebbar ? 'Zähler und Nenner sind 0 – der Faktor kürzt sich weg: hebbar.' : 'Nur der Nenner ist 0: Polstelle.' }),
  ];
  if (hebbar) schritte.push(zahlSchritt({ id: 'gw', titel: 'Stetige Fortsetzung', frage: `Mit welchem Wert \\(f(${c})\\) wird \\(f\\) stetig fortgesetzt?`, felder: [{ label: `f(${c}) =`, soll: grenz }], tipps: [`Zähler faktorisieren: \\(${Z.tex()} = (${P([b, 1]).tex()})(${P([-c, 1]).tex()})\\), dann kürzen.`], loesung: `\\(f(x) = ${P([b, 1]).tex()} \\Rightarrow \\lim\\limits_{x \\to ${c}} f(x) = ${grenz}\\)` }));
  const a = folge({ text: 'Untersuche die Definitionslücke von \\(f\\).', tex: `f(x) = \\frac{${Z.tex()}}{${P([-c, 1]).tex()}}`, schritte });
  const gez = new Set();
  const B = () => ({ funktionen: [{ f: (x) => (Math.abs(x - c) < 1e-3 ? NaN : f(x)), farbe: FARBEN[0] }], punkte: hebbar && gez.has('art') ? offen(c, grenz, FARBEN[0]) : [], mitte: { x: c, y: hebbar ? grenz : 0 }, einheiten: { x: 12, y: 12 } });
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
      zahlSchritt({ id: 'm', titel: 'Gleiche Steigung', frage: 'Ohne Knick müssen die Steigungen übereinstimmen. Bestimme \\(m\\).', felder: [{ label: 'm =', soll: m }], tipps: [`\\(m = g'(${x0})\\) mit \\(g(x) = ${g.tex()}\\).`, `\\(g'(x) = ${g.ableitung().tex()}\\)`], loesung: `\\(m = g'(${x0}) = ${d(m)}\\)`, falsch: [{ werte: [g.wert(x0)], hinweis: 'Das ist der Funktionswert. Für die Steigung brauchst du die Ableitung.' }] }),
      zahlSchritt({ id: 'n', titel: 'Gleicher Wert', frage: 'Stetig heißt: gleicher Wert an der Nahtstelle. Bestimme \\(n\\).', felder: [{ label: 'n =', soll: n }], tipps: [`\\(${d(m)} \\cdot ${k(x0)} + n = g(${x0}) = ${d(g.wert(x0))}\\)`], loesung: `\\(n = ${d(g.wert(x0))} - ${k(m * x0)} = ${d(n)}\\)` }),
    ],
  });
  const gez = new Set(), B = () => (gez.has('n') ? bild((x) => g.wert(x), (x) => m * x + n, x0) : bild((x) => g.wert(x), () => NaN, x0, false));
  a.grafik = B();
  a.nachSchritt = (s) => { gez.add(s); const b = B(); return { funktionen: b.funktionen, punkte: b.punkte }; };
  return a;
}

const VORRAT = { leicht: [sprung], mittel: [parameter, sprung], schwer: [luecke, knick, parameter] };
export const neueAufgabe = (stufe) => wahl(VORRAT[stufe] || VORRAT.mittel)();
