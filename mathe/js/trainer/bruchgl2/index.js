// Trainer: Bruchgleichungen, die auf quadratische Gleichungen führen
import { zufall, nichtNull, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { polyTex } from '../poly.js';

export const titel = 'Bruchgleichungen (quadratisch)';
export const stufen = ['leicht', 'mittel', 'schwer'];
const nenner = (m) => (m === 0 ? 'x' : `x ${m < 0 ? '+' : '-'} ${Math.abs(m)}`);
const bruch = (z, n) => `\\frac{${z}}{${n}}`;
const MULT = 'Multipliziere mit dem Nenner und bringe alles auf eine Seite.';
const term = (a, n, erst) => `${erst ? (a < 0 ? '-' : '') : (a < 0 ? '- ' : '+ ')}${bruch(Math.abs(a), n)}`;
const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const mengeT = (l) => `\\mathbb{L} = \\{${l.join(';\\ ')}\\}`;
const gl = (p, q) => `${polyTex([1, p, q])} = 0`;

export const arten = [
  { id: 'x', titel: 'Mit x multiplizieren' },
  { id: 'nenner', titel: 'Mit dem Nenner multiplizieren' },
  { id: 'hauptnenner', titel: 'Mit dem Hauptnenner multiplizieren' },
];

const pqSchritt = (titelT, frage, p, q, tipps, loesung) => zs({ id: 'pq', titel: titelT, frage, felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps, loesung });
const loesen = (x1, x2, zusatz = '', extra = []) => zs({ id: 'l', titel: 'Quadratische Gleichung lösen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: x1 }, { label: 'x_2 =', soll: x2 }], tipps: ['pq-Formel oder Satz von Vieta.', ...extra], loesung: `\\(x_1 = ${x1}\\), \\(x_2 = ${x2}\\)${zusatz}` });
const defSchritt = (m, extraNull = false) => auswahlSchritt({
  id: 'd', titel: 'Definitionsmenge', frage: extraNull ? 'Welche Werte sind ausgeschlossen?' : 'Welcher Wert ist ausgeschlossen?',
  optionen: extraNull
    ? [{ id: 'a', text: `\\(x \\neq 0\\) und \\(x \\neq ${m}\\)` }, { id: 'b', text: 'nur \\(x \\neq 0\\)' }, { id: 'c', text: `nur \\(x \\neq ${m}\\)` }, { id: 'd', text: `\\(x \\neq 0\\) und \\(x \\neq ${-m}\\)` }]
    : [...new Set([m, -m, m + 1, 0])].sort((a, b) => a - b).map((w) => ({ id: String(w), text: `\\(x \\neq ${w}\\)` })),
  soll: extraNull ? 'a' : String(m), tipps: ['Kein Nenner darf 0 werden.'],
  loesung: extraNull ? `\\(x \\neq 0\\) und \\(${nenner(m)} \\neq 0\\), also \\(x \\neq ${m}\\).` : `\\(${nenner(m)} = 0\\) für \\(x = ${m}\\), also \\(x \\neq ${m}\\).`,
});

function mitX(stufe) {
  if (stufe !== 'schwer') {
    let r1, r2;
    if (stufe === 'leicht') do { r1 = zufall(1, 8); r2 = zufall(1, 8); } while (r1 >= r2);
    else do { r1 = nichtNull(-7, 7); r2 = nichtNull(-7, 7); } while (r1 >= r2 || r1 === -r2 || r1 > 0);
    const b = r1 + r2, a = r1 * r2;
    return folge({ text: 'Löse die Gleichung (\\(x \\neq 0\\)).', tex: `x ${a < 0 ? '- ' : '+ '}${bruch(Math.abs(a), 'x')} = ${b}`, schritte: [
      pqSchritt('Mit x multiplizieren', 'Multipliziere mit \\(x\\) und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).', -b, a, [MULT, 'Jedes Glied wird mit \\(x\\) multipliziert, auch die rechte Seite.'], `\\(x^2 ${a < 0 ? '-' : '+'} ${Math.abs(a)} = ${Math.abs(b) === 1 ? (b < 0 ? '-' : '') : b}x \\Rightarrow ${gl(-b, a)}\\)`),
      loesen(r1, r2, `, beide ungleich 0, also \\(${mengeT([r1, r2])}\\)`),
    ] });
  }
  // schwer: x² vorne mit Faktor, eine Lösung ist ein Bruch: n·x + c/x = −b
  const n = wahl([2, 3, 4]); let z; do z = nichtNull(-7, 7); while (z % n === 0 || (n === 4 && z % 2 === 0));
  const r = nichtNull(-5, 5), b = -(z + r * n), c = z * r;
  const x1 = Math.min(z / n, r), x2 = Math.max(z / n, r);
  const bt = (v) => (Number.isInteger(v) ? String(v) : `${v < 0 ? '-' : ''}\\frac{${Math.abs(z)}}{${n}}`);
  return folge({ text: 'Löse die Gleichung (\\(x \\neq 0\\)). Brüche darfst du als Bruch eingeben.', tex: `${n}x ${c < 0 ? '-' : '+'} ${bruch(Math.abs(c), 'x')} = ${-b}`, schritte: [
    zs({ id: 'pq', titel: 'Mit x multiplizieren', frage: `Multipliziere mit \\(x\\) und bringe alles auf eine Seite: \\(${n}x^2 + bx + c = 0\\).`, felder: [{ label: 'b =', soll: b }, { label: 'c =', soll: c }], tipps: [MULT, 'Jedes Glied wird mit \\(x\\) multipliziert.'], loesung: `\\(${polyTex([n, b, c])} = 0\\)` }),
    zs({ id: 'l', titel: 'Lösen', frage: 'Bestimme beide Lösungen (\\(x_1 < x_2\\)).', felder: [{ label: 'x_1 =', soll: x1 }, { label: 'x_2 =', soll: x2 }], tipps: [`Teile durch \\(${n}\\), dann pq-Formel.`, 'Oder benutze die abc-Formel.'], loesung: `\\(x_1 = ${bt(x1)}\\), \\(x_2 = ${bt(x2)}\\)` }),
  ] });
}

function mitNenner(stufe) {
  if (stufe === 'leicht') {
    // k/(x − m) = x
    let m, r1, r2;
    do { r1 = nichtNull(-5, 8); r2 = nichtNull(-5, 8); m = r1 + r2; } while (r1 >= r2 || m === 0 || Math.abs(m) > 8 || -r1 * r2 <= 0);
    const k = -r1 * r2, nen = nenner(m);
    return folge({ text: 'Löse die Gleichung.', tex: `${bruch(k, nen)} = x`, schritte: [
      defSchritt(m),
      pqSchritt('Mit dem Nenner multiplizieren', `Multipliziere mit \\(${nen}\\) und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).`, -m, -k, [MULT, `\\(${k} = x \\cdot (${nen})\\)`], `\\(${k} = x^2 ${m < 0 ? '+' : '-'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}x \\Rightarrow ${gl(-m, -k)}\\)`),
      loesen(r1, r2, `, keine ist \\(${m}\\), also \\(${mengeT([r1, r2])}\\)`),
    ] });
  }
  if (stufe === 'mittel') {
    // k/(x − m) = x + n
    let m, r1, r2, n, k;
    do {
      m = nichtNull(-4, 5); r1 = zufall(-5, 6); r2 = zufall(-5, 6);
      n = m - (r1 + r2); k = -r1 * r2 - m * n;
    } while (r1 >= r2 || r1 === m || r2 === m || k === 0 || n === 0 || Math.abs(k) > 30 || Math.abs(n) > 9);
    const p = n - m, q = -m * n - k, nen = nenner(m);
    return folge({ text: 'Löse die Gleichung.', tex: `${bruch(k, nen)} = x ${n < 0 ? '-' : '+'} ${Math.abs(n)}`, schritte: [
      defSchritt(m),
      pqSchritt('Mit dem Nenner multiplizieren', `Multipliziere mit \\(${nen}\\) und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).`, p, q, [MULT, `Multipliziere \\((x ${n < 0 ? '-' : '+'} ${Math.abs(n)})(${nen})\\) aus.`], `\\(${k} = ${polyTex([1, p, -m * n])} \\Rightarrow ${gl(p, q)}\\)`),
      loesen(r1, r2, `, keine ist \\(${m}\\), also \\(${mengeT([r1, r2])}\\)`, [`Prüfe, ob eine Lösung gleich \\(${m}\\) ist.`]),
    ] });
  }
  // schwer: eine der beiden Lösungen liegt in der Definitionslücke
  let m, r;
  do { m = nichtNull(-6, 6); r = nichtNull(-6, 6); } while (r === m || r === -m);
  const k = m + r, l = -m * r, nen = nenner(m);
  const [x1, x2] = [m, r].sort((a, b) => a - b);
  return folge({ text: 'Löse die Gleichung. Achte auf die Definitionsmenge.', tex: `${bruch('x^2', nen)} = ${bruch(`${k === 1 ? '' : k === -1 ? '-' : k}x ${l < 0 ? '-' : '+'} ${Math.abs(l)}`, nen)}`, schritte: [
    defSchritt(m),
    pqSchritt('Mit dem Nenner multiplizieren', `Multipliziere mit \\(${nen}\\) und bringe alles auf eine Seite: \\(x^2 + px + q = 0\\).`, -k, -l, [MULT, 'Beide Zähler bleiben stehen, die Nenner fallen weg.'], `\\(${gl(-k, -l)}\\)`),
    loesen(x1, x2, ''),
    auswahlSchritt({ id: 'e', titel: 'Lösungsmenge', frage: 'Wie lautet die Lösungsmenge?', optionen: [{ id: 'b', text: `\\(${mengeT([x1, x2])}\\)` }, { id: 'r', text: `\\(${mengeT([r])}\\)` }, { id: 'm', text: `\\(${mengeT([m])}\\)` }, { id: 'k', text: '\\(\\mathbb{L} = \\{\\,\\}\\)' }], soll: 'r', tipps: ['Gehört jede Lösung zur Definitionsmenge?'], loesung: `\\(x = ${m}\\) ist ausgeschlossen, also \\(${mengeT([r])}\\).` }),
  ] });
}

// Lösungen der Form x² + px + q = 0 ganzzahlig machen
function wurzelnVon(p, q) {
  const d = p * p - 4 * q, w = Math.round(Math.sqrt(d));
  return d > 0 && w * w === d && (-p + w) % 2 === 0 ? [(-p - w) / 2, (-p + w) / 2] : null;
}

function mitHauptnenner(stufe) {
  // A/x + B/(x − m) = c
  const c = stufe === 'schwer' ? wahl([2, 3, -1]) : 1;
  let A, B, m, x, p, q, k = 0;
  do {
    if (stufe === 'leicht') { A = zufall(1, 8); B = zufall(1, 8); m = zufall(1, 8); }
    else { A = nichtNull(-8, 8); B = nichtNull(-8, 8); m = nichtNull(-5, 5); }
    // A(x − m) + Bx = c·x(x − m)
    p = -(c * m + A + B) / c; q = (A * m) / c;
    x = Number.isInteger(p) && Number.isInteger(q) && A + B !== 0 ? wurzelnVon(p, q) : null;
  } while ((!x || (stufe === 'leicht' && x[0] < 0)) && ++k < 5000);
  if (!x) return mitHauptnenner(stufe);
  const [x1, x2] = x, nen = nenner(m);
  const cT = c === 1 ? '' : c === -1 ? '-' : c;
  return folge({ text: 'Löse die Gleichung.', tex: `${term(A, 'x', true)} ${term(B, nen, false)} = ${c}`, schritte: [
    defSchritt(m, true),
    pqSchritt('Mit dem Hauptnenner multiplizieren', `Multipliziere mit \\(x(${nen})\\), ordne und bringe auf die Form \\(x^2 + px + q = 0\\).`, p, q, ['Der Hauptnenner ist das Produkt beider Nenner.', `\\(${A}(${nen}) ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}x = ${cT}x(${nen})\\)`, ...(c === 1 ? [] : [`Teile zum Schluss durch \\(${c}\\).`])], `\\(${A}(${nen}) ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}x = ${cT}x(${nen}) \\Rightarrow ${gl(p, q)}\\)`),
    loesen(x1, x2, `, beide erlaubt, \\(${mengeT([x1, x2])}\\)`, ['Liegt eine Lösung in einer Definitionslücke?']),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'x', mittel: 'nenner', schwer: 'hauptnenner' }[stufe];
  return { x: mitX, nenner: mitNenner, hauptnenner: mitHauptnenner }[art](stufe);
}
