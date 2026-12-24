// Trainer: Lineare Abhängigkeit und Unabhängigkeit von Vektoren (Klasse 10)

import { wahl, zufall, nichtNull, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { gl } from '../lgs2/term.js';

export const titel = 'Lineare Abhängigkeit';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vt = (u) => `\\begin{pmatrix} ${u.map((x) => dezTex(x, 3)).join(' \\\\ ')} \\end{pmatrix}`;
const k = (v) => (v < 0 ? `(${dezTex(v, 3)})` : dezTex(v, 3));
const mal = (s, u) => u.map((x) => s * x);
const add = (u, v) => u.map((x, i) => x + v[i]);
const vec = () => [nichtNull(-4, 4), zufall(-4, 4), zufall(-4, 4)];
const fa = (soll, v, hinweis) => (Math.abs(v - soll) > 0.02 ? [{ werte: [v], hinweis }] : []);
const URTEIL = [{ id: 'ab', text: 'linear abhängig' }, { id: 'un', text: 'linear unabhängig' }];
const FARBE = ['#2563eb', '#e11d48', '#0d9488'];

function mitRaum(a, vs, namen, nach = null) {
  const gez = new Set();
  const bild = () => vs.map((v, i) => ({ art: 'vektor', von: [0, 0, 0], v: typeof v === 'function' ? v(gez) : v, farbe: FARBE[i], name: namen[i] })).filter((o) => o.v);
  a.raum = { objekte: bild() };
  a.nachSchritt = (s) => { gez.add(s); return { raum: bild() }; };
  void nach;
  return a;
}

// schwer: fehlende Koordinaten so bestimmen, dass die Vektoren kollinear sind
function zweiRueckwaerts() {
  const b = [nichtNull(-3, 3), nichtNull(-3, 3), nichtNull(-3, 3)].map((x) => 2 * x), f = wahl([0.5, -0.5, 1.5, -1.5, -2, 2.5]);
  const a = mal(f, b); // a = f · b, ganzzahlig
  const spalte = (x, y, z) => `\\begin{pmatrix} ${x} \\\\ ${y} \\\\ ${z} \\end{pmatrix}`;
  return mitRaum(folge({
    text: 'Bestimme \\(t\\) und \\(u\\) so, dass die Vektoren linear abhängig sind.', tex: [`\\vec{a} = ${spalte(a[0], 't', a[2])}`, `\\vec{b} = ${spalte(b[0], b[1], 'u')}`],
    schritte: [
      zahlSchritt({ id: 'k', titel: 'Faktor', frage: 'Es muss \\(\\vec{a} = k \\cdot \\vec{b}\\) gelten. Bestimme \\(k\\).', felder: [{ label: 'k =', soll: f }], tol: 1e-6, tipps: ['Nur in einer Zeile sind beide Zahlen bekannt.', `\\(${a[0]} = k \\cdot ${k(b[0])}\\)`], loesung: `\\(k = \\frac{${a[0]}}{${b[0]}} = ${dezTex(f, 3)}\\)`, falsch: fa(f, 1 / f, 'Umgekehrt: Teile die Zahl aus \\(\\vec{a}\\) durch die aus \\(\\vec{b}\\).') }),
      zahlSchritt({ id: 'tu', titel: 'Fehlende Zahlen', frage: 'Berechne \\(t\\) und \\(u\\).', felder: [{ label: 't =', soll: f * b[1] }, { label: 'u =', soll: a[2] / f }], tipps: ['Der gleiche Faktor gilt in der zweiten und dritten Zeile.', `\\(t = k \\cdot ${k(b[1])}\\) und \\(${a[2]} = k \\cdot u\\)`], loesung: `\\(t = ${dezTex(f * b[1], 3)},\\ u = ${a[2]} : ${k(f)} = ${dezTex(a[2] / f, 3)}\\)` }),
    ],
  }), [(g) => (g.has('tu') ? a : null), (g) => (g.has('tu') ? b : null)], ['a', 'b']);
}

// zwei Vektoren: Vielfache?
function zwei(stufe = 'leicht') {
  if (stufe === 'schwer') return zweiRueckwaerts();
  let a, kk;
  if (stufe === 'leicht') { a = vec(); kk = wahl([2, 3, 4]); }
  else { a = vec().map((x) => 2 * x); kk = wahl([0.5, -0.5, 1.5, -1.5, -2, -3, 2.5]); }
  const abh = Math.random() < 0.5, b = mal(kk, a);
  // mittel und schwer: die Abweichung steckt erst in der dritten Zeile (schwer: sie ist klein)
  if (!abh) { const j = stufe === 'leicht' ? wahl([1, 2]) : 2; b[j] += stufe === 'schwer' ? wahl([-1, 1]) : nichtNull(-2, 2); }
  const zeilen = a.map((x, i) => `${k(b[i])} = k \\cdot ${k(x)}`);
  return mitRaum(folge({
    text: 'Untersuche, ob die Vektoren linear abhängig (kollinear) sind.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`],
    schritte: [
      zahlSchritt({ id: 'k', titel: 'Faktor aus der ersten Zeile', frage: 'Bestimme \\(k\\) aus der ersten Koordinate von \\(\\vec{b} = k \\cdot \\vec{a}\\).', felder: [{ label: 'k =', soll: b[0] / a[0] }], tol: 1e-6, tipps: [`\\(${zeilen[0]}\\)`, `Löse nach \\(k\\) auf: Teile \\(${k(b[0])}\\) durch \\(${k(a[0])}\\).`], loesung: `\\(k = \\frac{${b[0]}}{${a[0]}} = ${dezTex(b[0] / a[0], 3)}\\)`, falsch: [{ werte: [a[0] / b[0]], hinweis: 'Umgekehrt: \\(b_1 = k \\cdot a_1\\), also \\(k = \\frac{b_1}{a_1}\\).' }, ...fa(b[0] / a[0], b[0] - a[0], 'Der Faktor \\(k\\) ist ein Quotient, keine Differenz: \\(b_1 = k \\cdot a_1\\) wird durch Teilen gelöst.')] }),
      auswahlSchritt({ id: 'u', titel: 'Entscheidung', frage: 'Passt dieser Faktor in allen Koordinaten?', optionen: URTEIL, soll: abh ? 'ab' : 'un', tipps: ['Prüfe \\(b_2 = k \\cdot a_2\\) und \\(b_3 = k \\cdot a_3\\). Nur wenn alle stimmen, ist \\(\\vec{b}\\) ein Vielfaches von \\(\\vec{a}\\).', `Rechne \\(k \\cdot a_2 = ${dezTex(b[0] / a[0], 3)} \\cdot ${k(a[1])}\\) und \\(k \\cdot a_3 = ${dezTex(b[0] / a[0], 3)} \\cdot ${k(a[2])}\\) und vergleiche mit \\(b_2 = ${k(b[1])}\\) und \\(b_3 = ${k(b[2])}\\).`],
        hinweise: abh ? { un: 'Der Faktor passt in allen drei Koordinaten – dann ist \\(\\vec{b}\\) ein Vielfaches von \\(\\vec{a}\\), also linear abhängig.' } : { ab: 'Es reicht nicht, dass der Faktor in einer Koordinate passt: Er muss in allen drei Zeilen stimmen. Hier passt er nicht überall.' },
        loesung: abh ? `\\(\\vec{b} = ${k(kk)} \\cdot \\vec{a}\\) – linear abhängig (parallel).` : 'In mindestens einer Koordinate passt der Faktor nicht – linear unabhängig.' }),
    ],
  }), [a, b], ['a', 'b']);
}

// drei Vektoren: c = r·a + s·b?
function drei(stufe) {
  let a, b, r, s, c;
  do {
    a = vec(); b = vec(); r = nichtNull(-3, 3); s = nichtNull(-3, 3);
    // leicht: eine Zeile enthält nur eine Unbekannte; schwer: r und s sind halbe Zahlen
    if (stufe === 'leicht') { b[0] = 0; r = nichtNull(-2, 3); s = nichtNull(-2, 3); }
    if (stufe === 'schwer') { a = a.map((x) => 2 * x); b = b.map((x) => 2 * x); r = wahl([-1.5, -0.5, 0.5, 1.5, 2.5]); s = wahl([-1.5, -0.5, 0.5, 1.5, 2.5]); }
    c = add(mal(r, a), mal(s, b));
  } while (a[0] * b[1] - a[1] * b[0] === 0 || c.some((x) => Math.abs(x) > (stufe === 'schwer' ? 20 : 9)));
  const abh = stufe === 'schwer' || Math.random() < 0.5, t = c[2];
  if (!abh) c[2] += nichtNull(-3, 3);
  const zeile = (i) => gl([a[i], b[i]], ['r', 's'], c[i]);
  const lgs = `\\(\\text{I: } ${zeile(0)}\\),\\quad \\(\\text{II: } ${zeile(1)}\\)`;
  const rsSchritt = zahlSchritt({ id: 'rs', titel: 'Erste zwei Zeilen lösen', frage: 'Setze \\(r \\cdot \\vec{a} + s \\cdot \\vec{b} = \\vec{c}\\) an und löse die ersten beiden Zeilen.', felder: [{ label: 'r =', soll: r }, { label: 's =', soll: s }], tipps: [lgs, 'Eine Variable eliminieren (Additions- oder Einsetzungsverfahren).', `Um \\(s\\) zu eliminieren: Gleichung I mit \\(${k(b[1])}\\) und Gleichung II mit \\(${k(b[0])}\\) multiplizieren und dann voneinander subtrahieren (bei \\(0\\) als Faktor stattdessen direkt nach \\(r\\) auflösen).`], loesung: `\\(r = ${r},\\ s = ${s}\\)`, falsch: r !== s ? [{ werte: [s, r], hinweis: '\\(r\\) und \\(s\\) vertauscht: \\(r\\) gehört zu \\(\\vec{a}\\), \\(s\\) zu \\(\\vec{b}\\).' }] : [] });
  const ctex = stufe === 'schwer' ? [c[0], c[1], 't'] : c;
  const ziel = `\\vec{c} = \\begin{pmatrix} ${ctex.join(' \\\\ ')} \\end{pmatrix}`;
  if (stufe === 'schwer') {
    return mitRaum(folge({
      text: 'Bestimme \\(t\\) so, dass die drei Vektoren linear abhängig sind (in einer Ebene liegen).', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`, ziel],
      schritte: [rsSchritt,
        zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Welchen Wert muss \\(t\\) haben, damit auch die dritte Zeile stimmt?', felder: [{ label: 't =', soll: t }], tipps: ['Die dritte Zeile muss mit denselben \\(r\\) und \\(s\\) gelten wie die ersten beiden: \\(t = r \\cdot a_3 + s \\cdot b_3\\).', `\\(t = ${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])}\\) – Vorzeichen beachten.`], loesung: `\\(t = ${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])} = ${t}\\)`,
          falsch: [...fa(t, r * a[2] - s * b[2], 'Vorzeichen: \\(s\\) wird mit seinem Vorzeichen eingesetzt: \\(r \\cdot a_3 + s \\cdot b_3\\).'), ...fa(t, r * b[2] + s * a[2], '\\(r\\) gehört zu \\(\\vec{a}\\) und \\(s\\) zu \\(\\vec{b}\\): \\(r \\cdot a_3 + s \\cdot b_3\\).')] }),
        auswahlSchritt({ id: 'u', titel: 'Andere Werte', frage: 'Was gilt für alle anderen Werte von \\(t\\)?', optionen: [{ id: 'un', text: 'Die Vektoren sind linear unabhängig.' }, { id: 'ab', text: 'Die Vektoren sind ebenfalls linear abhängig.' }], soll: 'un', tipps: ['Dann passt die dritte Zeile nicht zu \\(r\\) und \\(s\\).', 'Nur für genau einen Wert von \\(t\\) ist \\(\\vec{c}\\) aus \\(\\vec{a}\\) und \\(\\vec{b}\\) kombinierbar. Überlege, was für jeden anderen Wert gilt.'], hinweise: { ab: 'Die Vektoren sind nur für den einen Wert von \\(t\\) aus dem letzten Schritt abhängig. Für jeden anderen Wert passt die dritte Zeile nicht.' }, loesung: `Für \\(t \\ne ${t}\\) gibt es kein passendes \\(r, s\\) – linear unabhängig.` }),
      ],
    }), [a, b, (g) => (g.has('t') ? [c[0], c[1], t] : null)], ['a', 'b', 'c']);
  }
  return mitRaum(folge({
    text: 'Untersuche, ob die drei Vektoren linear abhängig sind.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`, ziel],
    schritte: [rsSchritt,
      zahlSchritt({ id: 'p', titel: 'Probe in der dritten Zeile', frage: 'Setze \\(r\\) und \\(s\\) in die dritte Zeile ein. Welcher Wert ergibt sich?', felder: [{ label: 'r \\cdot a_3 + s \\cdot b_3 =', soll: t }], tipps: ['Die dritten Koordinaten von \\(\\vec{a}\\) und \\(\\vec{b}\\) mit \\(r\\) und \\(s\\) aus dem letzten Schritt verrechnen: \\(r \\cdot a_3 + s \\cdot b_3\\).', `\\(${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])}\\) – achte auf die Vorzeichen bei negativen Faktoren.`], loesung: `\\(${r} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])} = ${t}\\)`,
    falsch: [...fa(t, c[2], 'Das ist \\(c_3\\) aus der Angabe. Gesucht ist, was \\(r \\cdot a_3 + s \\cdot b_3\\) ergibt – erst dann vergleichst du.'), ...fa(t, r * a[2] - s * b[2], 'Vorzeichen: Es heißt \\(r \\cdot a_3 + s \\cdot b_3\\), mit dem Wert von \\(s\\) samt Vorzeichen.'), ...fa(t, r * b[2] + s * a[2], '\\(r\\) gehört zu \\(\\vec{a}\\) und \\(s\\) zu \\(\\vec{b}\\): \\(r \\cdot a_3 + s \\cdot b_3\\).')] }),
      auswahlSchritt({ id: 'u', titel: 'Entscheidung', frage: `Vergleiche mit \\(c_3 = ${c[2]}\\).`, optionen: URTEIL, soll: abh ? 'ab' : 'un', tipps: ['Stimmt die dritte Zeile, ist \\(\\vec{c}\\) eine Linearkombination von \\(\\vec{a}\\) und \\(\\vec{b}\\).', 'Dass \\(\\vec{a}\\) und \\(\\vec{b}\\) nicht parallel sind, genügt nicht: Entscheidend ist, ob der Wert aus dem letzten Schritt mit \\(c_3\\) übereinstimmt (gleich: abhängig, verschieden: unabhängig).'],
        hinweise: abh ? { un: `Die dritte Zeile stimmt (\\(${t} = ${c[2]}\\)): \\(\\vec{c}\\) lässt sich aus \\(\\vec{a}\\) und \\(\\vec{b}\\) kombinieren, also linear abhängig.` } : { ab: `Die dritte Zeile stimmt nicht (\\(${t} \\ne ${c[2]}\\)): \\(\\vec{c}\\) ist keine Linearkombination von \\(\\vec{a}\\) und \\(\\vec{b}\\), also linear unabhängig.` },
        loesung: abh ? `\\(\\vec{c} = ${r}\\vec{a} ${s < 0 ? '-' : '+'} ${Math.abs(s)}\\vec{b}\\) – linear abhängig.` : `\\(${t} \\ne ${c[2]}\\) – kein passendes \\(r, s\\): linear unabhängig.` }),
    ],
  }), [a, b, c], ['a', 'b', 'c']);
}

// Parameter: leicht ein Wert, mittel zwei unbekannte Koordinaten, schwer drei Vektoren
function zweiParameter(stufe = 'leicht') {
  if (stufe === 'schwer') return drei('schwer');
  if (stufe === 'mittel') {
    let a, kk;
    do { a = vec().map((x) => 2 * x); kk = wahl([1.5, -1.5, -0.5, 2.5]); } while (!a[1] || !a[2]);
    const b = mal(kk, a), u = b[2];
    return mitRaum(folge({
      text: 'Bestimme \\(s\\) und \\(t\\) so, dass die Vektoren linear abhängig sind.', tex: [`\\vec{a} = \\begin{pmatrix} ${a[0]} \\\\ ${a[1]} \\\\ s \\end{pmatrix}`, `\\vec{b} = \\begin{pmatrix} ${dezTex(b[0], 3)} \\\\ t \\\\ ${dezTex(u, 3)} \\end{pmatrix}`],
      schritte: [
        zahlSchritt({ id: 'k', titel: 'Faktor', frage: 'Bestimme \\(k\\) mit \\(\\vec{b} = k \\cdot \\vec{a}\\).', felder: [{ label: 'k =', soll: kk }], tipps: ['Welche Koordinate ist in beiden Vektoren bekannt?', `\\(${dezTex(b[0], 3)} = k \\cdot ${k(a[0])}\\)`], loesung: `\\(k = \\frac{${dezTex(b[0], 3)}}{${a[0]}} = ${dezTex(kk, 3)}\\)`, falsch: [{ werte: [a[0] / b[0]], hinweis: 'Umgekehrt: \\(k = \\frac{b_1}{a_1}\\).' }] }),
        zahlSchritt({ id: 'st', titel: 'Parameter', frage: 'Wie groß sind \\(s\\) und \\(t\\)?', felder: [{ label: 's =', soll: a[2] }, { label: 't =', soll: b[1] }], tipps: ['In jeder Zeile gilt \\(b_i = k \\cdot a_i\\). Einmal ist \\(a_i\\) unbekannt, einmal \\(b_i\\).', `\\(t = k \\cdot ${k(a[1])}\\) und \\(${dezTex(u, 3)} = k \\cdot s\\)`], loesung: `\\(s = ${dezTex(u, 3)} : ${k(kk)} = ${a[2]},\\quad t = ${k(kk)} \\cdot ${k(a[1])} = ${dezTex(b[1], 3)}\\)` }),
      ],
    }), [a, (g) => (g.has('st') ? b : null)], ['a', 'b']);
  }
  const a = vec(), kk = wahl([2, 3, -2, -3]), t = kk * a[1];
  return mitRaum(folge({
    text: 'Bestimme \\(t\\) so, dass die Vektoren linear abhängig (parallel) sind.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = \\begin{pmatrix} ${kk * a[0]} \\\\ t \\\\ ${kk * a[2]} \\end{pmatrix}`],
    schritte: [
      zahlSchritt({ id: 'k', titel: 'Faktor', frage: 'Bestimme den Faktor \\(k\\) mit \\(\\vec{b} = k \\cdot \\vec{a}\\) aus der ersten Koordinate.', felder: [{ label: 'k =', soll: kk }], tipps: [`\\(${kk * a[0]} = k \\cdot ${k(a[0])}\\)`, `Teile \\(${kk * a[0]}\\) durch \\(${k(a[0])}\\), um \\(k\\) zu erhalten.`], loesung: `\\(k = ${kk}\\)`, falsch: [...fa(kk, kk * a[0] - a[0], '\\(k\\) ist ein Faktor (Quotient), keine Differenz der Koordinaten.')] }),
      zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Wie groß muss \\(t\\) sein?', felder: [{ label: 't =', soll: t }], tipps: ['Die zweite Koordinate von \\(\\vec{b}\\) ist \\(t = k \\cdot a_2\\), mit demselben \\(k\\) wie in den anderen Koordinaten.', `\\(t = ${kk} \\cdot ${k(a[1])}\\)`, 'Prüfe auch die dritte Koordinate.'], loesung: `\\(t = ${kk} \\cdot ${k(a[1])} = ${t}\\)`,
        falsch: [...fa(t, a[1], '\\(t\\) ist die zweite Koordinate von \\(\\vec{b}\\) und damit \\(k \\cdot a_2\\), nicht einfach \\(a_2\\).'), ...fa(t, kk * a[2], 'Das ist \\(k \\cdot a_3\\). \\(t\\) steht in der zweiten Zeile, also \\(k \\cdot a_2\\).'), ...fa(t, kk + a[1], '\\(k\\) ist ein Faktor: \\(t = k \\cdot a_2\\), nicht \\(k + a_2\\).')] }),
    ],
  }), [a, (g) => (g.has('t') ? mal(kk, a) : null)], ['a', 'b']);
}

export const arten = [
  { id: 'zwei', titel: 'Zwei Vektoren' },
  { id: 'drei', titel: 'Drei Vektoren' },
  { id: 'parameter', titel: 'Mit Parameter' },
];
const ARTEN = { zwei, drei: (stufe) => (stufe === 'schwer' && Math.random() < 0.5 ? drei3() : drei(stufe)), parameter: zweiParameter };
// schwer ohne Parameter: unabhängig oder abhängig mit halben Faktoren
function drei3() {
  let a, b, c;
  const abh = Math.random() < 0.5, r = wahl([-1.5, -0.5, 0.5, 1.5]), s = wahl([-1.5, -0.5, 0.5, 1.5]);
  do { a = vec().map((x) => 2 * x); b = vec().map((x) => 2 * x); c = add(mal(r, a), mal(s, b)); if (!abh) c[2] += wahl([-2, -1, 1, 2]); } while (a[0] * b[1] - a[1] * b[0] === 0 || c.some((x) => Math.abs(x) > 20));
  const t = r * a[2] + s * b[2];
  return mitRaum(folge({
    text: 'Untersuche, ob die drei Vektoren linear abhängig sind.', tex: [`\\vec{a} = ${vt(a)}`, `\\vec{b} = ${vt(b)}`, `\\vec{c} = ${vt(c)}`],
    schritte: [
      zahlSchritt({ id: 'rs', titel: 'Erste zwei Zeilen lösen', frage: 'Setze \\(r \\cdot \\vec{a} + s \\cdot \\vec{b} = \\vec{c}\\) an und löse die ersten beiden Zeilen (Brüche sind möglich).', felder: [{ label: 'r =', soll: r }, { label: 's =', soll: s }], tipps: [`\\(\\text{I: } ${gl([a[0], b[0]], ['r', 's'], c[0])}\\),\\quad \\(\\text{II: } ${gl([a[1], b[1]], ['r', 's'], c[1])}\\)`, 'Eliminiere eine Unbekannte mit dem Additionsverfahren.'], loesung: `\\(r = ${dezTex(r)},\\ s = ${dezTex(s)}\\)` }),
      auswahlSchritt({ id: 'u', titel: 'Entscheidung', frage: 'Prüfe die dritte Zeile. Was folgt?', optionen: URTEIL, soll: abh ? 'ab' : 'un', tipps: ['Berechne \\(r \\cdot a_3 + s \\cdot b_3\\) und vergleiche mit \\(c_3\\).', `\\(${k(r)} \\cdot ${k(a[2])} + ${k(s)} \\cdot ${k(b[2])}\\) mit \\(c_3 = ${c[2]}\\) vergleichen.`], loesung: abh ? `\\(${dezTex(t)} = ${c[2]}\\): linear abhängig.` : `\\(${dezTex(t)} \\neq ${c[2]}\\): linear unabhängig.` }),
    ],
  }), [a, b, c], ['a', 'b', 'c']);
}
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (ARTEN[art]) return ARTEN[art](stufe);
  if (stufe === 'leicht') return zwei('leicht');
  if (stufe === 'mittel') return wahl([() => drei('mittel'), () => zwei('mittel')])();
  return wahl([() => drei('schwer'), () => zweiParameter('mittel')])();
}
