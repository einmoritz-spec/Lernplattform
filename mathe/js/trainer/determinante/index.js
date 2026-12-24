// Trainer: Flächen mit der 2×2-Determinante
import { zufall, nichtNull, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Fläche mit Determinante';
export const stufen = ['leicht', 'mittel', 'schwer'];
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;
const k = (v) => (v < 0 ? `(${v})` : `${v}`);
const det = (u, v) => u[0] * v[1] - u[1] * v[0];
const zahl = (v) => String(v).replace('.', '{,}');
const rechnung = (u, v) => `${k(u[0])} \\cdot ${k(v[1])} - ${k(u[1])} \\cdot ${k(v[0])}`;
const P = (n, p) => `${n}(${p[0]}\\mid ${p[1]})`;
const minus = (b, a) => [b[0] - a[0], b[1] - a[1]];
const ohne = (liste, soll) => liste.filter((f) => Math.abs(f.werte[0] - soll) > 0.02);

const paar = (lo, hi, pruef = () => true) => { let u, v; do { u = [zufall(lo, hi), zufall(lo, hi)]; v = [zufall(lo, hi), zufall(lo, hi)]; } while (det(u, v) === 0 || !pruef(u, v)); return [u, v]; };
const detSchritt = (u, v, id = 'd', titel = 'Determinante', label = 'D =') => zahlSchritt({ id, titel, frage: `Berechne \\(D = \\det\\!\\left(${vt(u)}, ${vt(v)}\\right)\\).`, felder: [{ label, soll: det(u, v) }],
  tipps: ['\\(D = u_1 \\cdot v_2 - u_2 \\cdot v_1\\)', `\\(${rechnung(u, v)}\\)`], loesung: `\\(D = ${rechnung(u, v)} = ${det(u, v)}\\)`,
  falsch: ohne([{ werte: [u[0] * v[1] + u[1] * v[0]], hinweis: 'Die beiden Produkte werden subtrahiert, nicht addiert.' }, { werte: [-det(u, v)], hinweis: 'Das Vorzeichen ist vertauscht: erst \\(u_1 v_2\\), dann \\(u_2 v_1\\) abziehen.' }], det(u, v)) });
const dreh = (d) => auswahlSchritt({ id: 'o', titel: 'Drehsinn', frage: 'Wie dreht man von \\(\\vec{u}\\) zu \\(\\vec{v}\\) auf kürzestem Weg?', optionen: [{ id: 'g', text: 'gegen den Uhrzeigersinn' }, { id: 'u', text: 'im Uhrzeigersinn' }], soll: d > 0 ? 'g' : 'u', tipps: ['\\(D > 0\\): gegen den Uhrzeigersinn, \\(D < 0\\): im Uhrzeigersinn.', `Hier ist \\(D = ${d}\\).`], loesung: `\\(D = ${d} ${d > 0 ? '>' : '<'} 0\\), also ${d > 0 ? 'gegen den' : 'im'} Uhrzeigersinn.` });
const flaeche = (d, faktor, frage, id = 'a') => zahlSchritt({ id, titel: 'Flächeninhalt', frage, felder: [{ label: 'A =', soll: Math.abs(d) * faktor }],
  tipps: faktor === 1 ? ['Die Parallelogrammfläche ist der Betrag der Determinante.', 'Eine Fläche ist nie negativ.'] : ['Das Dreieck ist halb so groß wie das Parallelogramm.', `\\(A = \\frac{1}{2} \\cdot |${d}|\\)`],
  falsch: ohne([{ werte: [Math.abs(d) * (faktor === 1 ? 0.5 : 1)], hinweis: faktor === 1 ? 'Das ist das Dreieck. Gefragt ist das Parallelogramm.' : 'Das ist das Parallelogramm. Das Dreieck ist die Hälfte.' }], Math.abs(d) * faktor),
  loesung: `\\(A = ${faktor === 1 ? '' : '\\frac{1}{2} \\cdot '}|${d}| = ${zahl(Math.abs(d) * faktor)}\\) FE` });
const vektorSchritt = (namen, vs, punkte, tex) => zahlSchritt({ id: 'v', titel: 'Seitenvektoren', frage: `Bestimme ${namen.map((n) => `\\(\\overrightarrow{${n}}\\)`).join(' und ')}.`,
  felder: vs.flatMap((v, j) => v.map((x, i) => ({ label: `${namen[j]}_${i + 1} =`, soll: x }))), tipps: ['Endpunkt minus Anfangspunkt.', tex], loesung: namen.map((n, j) => `\\(\\overrightarrow{${n}} = ${vt(vs[j])}\\)`).join(', ') });

function drehsinn(stufe) {
  if (stufe !== 'schwer') {
    const [u, v] = stufe === 'leicht' ? paar(0, 6) : paar(-6, 6, (a, b) => [...a, ...b].filter((x) => x < 0).length >= 2);
    return folge({ text: 'Berechne die Determinante und bestimme den Drehsinn.', tex: `\\vec{u} = ${vt(u)},\\quad \\vec{v} = ${vt(v)}`, schritte: [detSchritt(u, v), dreh(det(u, v))] });
  }
  // schwer: rückwärts – t so, dass die Vektoren parallel sind, dann Vorzeichen für ein anderes t
  const u = [nichtNull(-4, 4), nichtNull(-4, 4)], f = wahl([2, 3, -2, -3]), v0 = f * u[0], t = f * u[1], t2 = t + wahl([-3, -2, -1, 1, 2, 3]);
  const d2 = det(u, [v0, t2]);
  return folge({ text: 'In einem Vektor steckt ein Parameter \\(t\\).', tex: `\\vec{u} = ${vt(u)},\\quad \\vec{v} = ${vt([v0, 't'])}`, schritte: [
    zahlSchritt({ id: 't', titel: 'Parallele Vektoren', frage: 'Für welches \\(t\\) ist die Determinante 0 (die Vektoren sind dann parallel)?', felder: [{ label: 't =', soll: t }], tipps: ['Stelle \\(D\\) mit \\(t\\) auf und setze \\(D = 0\\).', `\\(${k(u[0])} \\cdot t - ${k(u[1])} \\cdot ${k(v0)} = 0\\)`], loesung: `\\(${k(u[0])} \\cdot t = ${u[1] * v0} \\Rightarrow t = ${t}\\)`, falsch: ohne([{ werte: [-t], hinweis: 'Achte beim Umstellen auf das Vorzeichen.' }], t) }),
    zahlSchritt({ id: 'd', titel: 'Determinante', frage: `Berechne \\(D\\) für \\(t = ${t2}\\).`, felder: [{ label: 'D =', soll: d2 }], tipps: ['Setze \\(t\\) ein und rechne \\(u_1 v_2 - u_2 v_1\\).', `\\(${rechnung(u, [v0, t2])}\\)`], loesung: `\\(D = ${rechnung(u, [v0, t2])} = ${d2}\\)` }),
    { ...dreh(d2) },
  ] });
}

function inhalt(stufe) {
  if (stufe === 'leicht') {
    const [u, v] = paar(0, 7, (a, b) => det(a, b) > 0);
    return folge({ text: 'Die Vektoren spannen ein Parallelogramm auf. Berechne seine Fläche.', tex: `\\vec{u} = ${vt(u)},\\quad \\vec{v} = ${vt(v)}`, schritte: [detSchritt(u, v), flaeche(det(u, v), 1, 'Wie groß ist die Fläche (in FE)?')] });
  }
  if (stufe === 'mittel') {
    const [u, v] = paar(-5, 6);
    return folge({ text: 'Die Vektoren spannen ein Dreieck auf. Berechne seine Fläche.', tex: `\\vec{u} = ${vt(u)},\\quad \\vec{v} = ${vt(v)}`, schritte: [detSchritt(u, v), flaeche(det(u, v), 0.5, 'Wie groß ist die Dreiecksfläche (in FE)?')] });
  }
  // schwer: Fläche gegeben, Parameter gesucht
  const a = zufall(2, 6), b = nichtNull(-4, 4), c = nichtNull(-4, 4), t = zufall(1, 6);
  const d = a * t - b * c, F = Math.abs(d);
  if (F === 0) return inhalt(stufe);
  const t2 = (b * c - d) / a;
  const bruchSoll = Math.abs(t2 - Math.round(t2)) < 1e-9 ? '' : ' Gib Brüche oder zwei Nachkommastellen an.';
  return folge({ text: `Das von \\(\\vec{u}\\) und \\(\\vec{v}\\) aufgespannte Parallelogramm soll den Flächeninhalt \\(${F}\\) FE haben.`, tex: `\\vec{u} = ${vt([a, b])},\\quad \\vec{v} = ${vt([c, 't'])}`, schritte: [
    zahlSchritt({ id: 'c0', titel: 'Determinante aufstellen', frage: 'Es ist \\(D(t) = a \\cdot t + n\\). Bestimme \\(a\\) und \\(n\\).', felder: [{ label: 'a =', soll: a }, { label: 'n =', soll: -b * c }], tipps: ['\\(D = u_1 v_2 - u_2 v_1\\) mit \\(v_2 = t\\).', `\\(D = ${a} \\cdot t - ${k(b)} \\cdot ${k(c)}\\)`], loesung: `\\(D(t) = ${a}t ${-b * c < 0 ? '-' : '+'} ${Math.abs(b * c)}\\)` }),
    zahlSchritt({ id: 't', titel: 'Beide Lösungen', frage: `Löse \\(|D(t)| = ${F}\\). Gib zuerst die größere Lösung an.${bruchSoll}`, felder: [{ label: 't_1 =', soll: Math.max(t, t2) }, { label: 't_2 =', soll: Math.min(t, t2) }], tipps: [`Der Betrag liefert zwei Gleichungen: \\(D(t) = ${F}\\) und \\(D(t) = ${-F}\\).`, `\\(${a}t ${-b * c < 0 ? '-' : '+'} ${Math.abs(b * c)} = \\pm ${F}\\)`], loesung: `\\(t_1 = ${H(Math.max(t, t2), a)},\\ t_2 = ${H(Math.min(t, t2), a)}\\)` }),
  ] });
}
// Zahl als ganze Zahl oder Bruch mit Nenner n
function H(x, n) {
  const g = (p, q) => (q ? g(q, p % q) : Math.abs(p));
  const z = Math.round(x * n), t = g(z, n) || 1;
  return n / t === 1 ? `${z / t}` : `${z < 0 ? '-' : ''}\\frac{${Math.abs(z / t)}}{${n / t}}`;
}

function punkte(stufe) {
  if (stufe === 'leicht') {
    const [u, v] = paar(-2, 6);
    const A = [0, 0], d = det(u, v);
    return folge({ text: 'Berechne die Fläche des Dreiecks \\(OBC\\).', tex: `${P('O', A)},\\quad ${P('B', u)},\\quad ${P('C', v)}`, schritte: [detSchritt(u, v), flaeche(d, 0.5, 'Wie groß ist die Dreiecksfläche (in FE)?')] });
  }
  if (stufe === 'mittel') {
    let A, B, C;
    do { A = [zufall(-3, 5), zufall(-3, 5)]; B = [zufall(-3, 6), zufall(-3, 6)]; C = [zufall(-3, 6), zufall(-3, 6)]; } while (det(minus(B, A), minus(C, A)) === 0 || (!A[0] && !A[1]));
    const u = minus(B, A), v = minus(C, A);
    return folge({ text: 'Berechne die Fläche des Dreiecks.', tex: `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('C', C)}`, schritte: [
      vektorSchritt(['AB', 'AC'], [u, v], null, `\\(AB_1 = ${B[0]} - ${k(A[0])}\\), \\(AC_1 = ${C[0]} - ${k(A[0])}\\) usw.`), detSchritt(u, v), flaeche(det(u, v), 0.5, 'Wie groß ist die Dreiecksfläche (in FE)?')] });
  }
  // schwer: konvexes Viereck in zwei Dreiecke zerlegen
  const A = [zufall(-3, 0), zufall(-3, 0)];
  const B = [zufall(3, 6), zufall(-3, 0)], C = [zufall(3, 6), zufall(3, 6)], D = [zufall(-3, 0), zufall(3, 6)];
  const u = minus(B, A), v = minus(C, A), w = minus(D, A), d1 = det(u, v), d2 = det(v, w), F = (d1 + d2) / 2;
  return folge({ text: 'Berechne die Fläche des Vierecks \\(ABCD\\). Zerlege es an der Diagonale \\(\\overline{AC}\\).', tex: `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('C', C)},\\quad ${P('D', D)}`, schritte: [
    vektorSchritt(['AB', 'AC', 'AD'], [u, v, w], null, 'Alle drei Vektoren starten in \\(A\\).'),
    detSchritt(u, v, 'd1', 'Dreieck ABC', 'D_1 ='), detSchritt(v, w, 'd2', 'Dreieck ACD', 'D_2 ='),
    zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Wie groß ist die Vierecksfläche (in FE)?', felder: [{ label: 'A =', soll: F }], tipps: ['Addiere die beiden Dreiecksflächen.', `\\(\\frac{1}{2}|${d1}| + \\frac{1}{2}|${d2}|\\)`], falsch: ohne([{ werte: [2 * F], hinweis: 'Jede Determinante liefert ein Parallelogramm. Noch halbieren.' }], F), loesung: `\\(A = \\frac{1}{2}(|${d1}| + |${d2}|) = ${zahl(F)}\\) FE` }),
  ] });
}

export const arten = [
  { id: 'drehsinn', titel: 'Determinante und Drehsinn' },
  { id: 'flaeche', titel: 'Flächeninhalt' },
  { id: 'punkte', titel: 'Fläche aus Eckpunkten' },
];
const BAU = { drehsinn, flaeche: inhalt, punkte };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  return BAU[art] ? BAU[art](stufe) : BAU[arten[['leicht', 'mittel', 'schwer'].indexOf(stufe)]?.id || 'flaeche'](stufe);
}
