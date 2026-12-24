// Trainer: Punkte und Geraden – Punktprobe, parallele und senkrechte Gerade
import { zufall, wahl, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';
import { Bruch } from '../../core/bruch.js';

export const titel = 'Punkt und Gerade';
export const stufen = ['leicht', 'mittel', 'schwer'];

export const arten = [
  { id: 'punktprobe', titel: 'Punktprobe' },
  { id: 'parallele', titel: 'Parallele durch einen Punkt' },
  { id: 'senkrechte', titel: 'Senkrechte durch einen Punkt' },
];

const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const B = (z, n = 1) => new Bruch(z, n);
const kl = (b) => (b.wert < 0 ? `\\left(${b.tex()}\\right)` : b.tex());
const rhs = (m, n) => {
  if (m.null) return n.tex();
  const t = m.eq(1) ? 'x' : m.eq(-1) ? '-x' : `${m.tex()}x`;
  return n.null ? t : `${t} ${n.wert < 0 ? '-' : '+'} ${n.abs().tex()}`;
};
const PJ = [{ id: 'j', text: 'ja, \\(P\\) liegt auf \\(g\\)' }, { id: 'n', text: 'nein' }];
const pt = (name, x, y) => `${name}(${x} \\mid ${y})`;

const gleichung = (m, n, name) => ({ ...termSchritt({ id: 'f', titel: 'Gleichung', frage: `Gib die Gleichung von \\(${name}\\) an.`, label: 'y =', f: (x) => m.wert * x + n.wert, xs: stellen(-5, 5), tipps: ['\\(y = mx + b\\)'], loesung: `\\(${name}:\\ y = ${rhs(m, n)}\\)` }), _term: `(${m.wert})*x+(${n.wert})`, _plain: `(${m.wert})*x+(${n.wert})`, _soll: { t: `(${m.wert})*x+(${n.wert})` } });
const bSchritt = (m, px, py) => {
  const b = py.sub(m.mul(px));
  return zs({ id: 'b', titel: 'y-Achsenabschnitt', frage: 'Setze \\(P\\) ein und bestimme \\(b\\).', felder: [{ label: 'b =', soll: b.wert }], tipps: [`\\(${py.tex()} = ${m.tex()} \\cdot ${kl(px)} + b\\)`, 'Stelle nach \\(b\\) um.'], loesung: `\\(${py.tex()} = ${m.tex()} \\cdot ${kl(px)} + b \\Rightarrow b = ${b.tex()}\\)`, falsch: [{ werte: [py.wert + m.wert * px.wert], hinweis: 'Beim Umstellen wird \\(m \\cdot x\\) subtrahiert.' }] });
};

function punktprobe(stufe) {
  if (stufe === 'leicht') {
    const m = nichtNull(-4, 4), b = nichtNull(-6, 6), px = nichtNull(-4, 5), auf = Math.random() < 0.5;
    const yg = m * px + b, py = auf ? yg : yg + nichtNull(-3, 3);
    return folge({ text: 'Liegt der Punkt \\(P\\) auf der Geraden \\(g\\)?', tex: `g:\\ y = ${rhs(B(m), B(b))},\\qquad ${pt('P', px, py)}`, schritte: [
      zs({ id: 'y', titel: 'y-Wert der Geraden', frage: `Setze \\(x = ${px}\\) in die Geradengleichung ein.`, felder: [{ label: 'y =', soll: yg }], tipps: ['Setze die x-Koordinate von \\(P\\) ein.'], loesung: `\\(y = ${m} \\cdot ${kl(B(px))} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${yg}\\)` }),
      auswahlSchritt({ id: 'j', titel: 'Punktprobe', frage: 'Stimmt der Wert mit der y-Koordinate von \\(P\\) überein?', optionen: PJ, soll: auf ? 'j' : 'n', tipps: [`Vergleiche dein Ergebnis mit \\(${py}\\).`], loesung: auf ? `\\(${yg} = ${py}\\): \\(P\\) liegt auf \\(g\\).` : `\\(${yg} \\neq ${py}\\): \\(P\\) liegt nicht auf \\(g\\).` }),
    ] });
  }
  if (stufe === 'mittel') {
    const [z, q] = wahl([[1, 2], [-1, 2], [3, 2], [-2, 3], [2, 3], [-3, 4], [2, 1], [-3, 1]]);
    const m = B(z, q), b = B(nichtNull(-5, 5)), x1 = B(q * nichtNull(-3, 3)), y1 = m.mul(x1).add(b), x2 = B(q * nichtNull(-4, 4)), y2 = m.mul(x2).add(b);
    return folge({ text: 'Die Punkte \\(P\\) und \\(Q\\) liegen auf \\(g\\). Ergänze die fehlenden Koordinaten.', tex: `g:\\ y = ${rhs(m, b)},\\qquad P(${x1.tex()} \\mid y_P),\\qquad Q(x_Q \\mid ${y2.tex()})`, schritte: [
      zs({ id: 'y', titel: 'y-Koordinate', frage: 'Bestimme \\(y_P\\).', felder: [{ label: 'y_P =', soll: y1.wert }], tipps: [`Setze \\(x = ${x1.tex()}\\) ein.`], loesung: `\\(y_P = ${m.tex()} \\cdot ${kl(x1)} ${b.wert < 0 ? '-' : '+'} ${b.abs().tex()} = ${y1.tex()}\\)` }),
      zs({ id: 'x', titel: 'x-Koordinate', frage: 'Bestimme \\(x_Q\\).', felder: [{ label: 'x_Q =', soll: x2.wert }], tipps: ['Jetzt ist \\(y\\) bekannt. Löse die Gleichung nach \\(x\\).', `\\(${y2.tex()} = ${rhs(m, b)}\\)`], loesung: `\\(${y2.tex()} = ${rhs(m, b)} \\Rightarrow x_Q = ${x2.tex()}\\)` }),
    ] });
  }
  // schwer: Parameter, damit ein Punkt auf der Geraden liegt
  const m = nichtNull(-4, 4), b = nichtNull(-6, 6), px = nichtNull(-4, 4), k = wahl([-3, -2, 2, 3]), qx = nichtNull(-4, 4), m2 = nichtNull(-5, 5);
  const py = m * px + b, qy = m2 * qx + k;
  return folge({ text: 'Bestimme die fehlenden Zahlen so, dass der Punkt jeweils auf der Geraden liegt.', tex: [`g:\\ y = ${m === 1 ? '' : m === -1 ? '-' : m}x + b,\\quad ${pt('P', px, py)}`, `h:\\ y = mx ${k < 0 ? '-' : '+'} ${Math.abs(k)},\\quad ${pt('Q', qx, qy)}`], schritte: [
    zs({ id: 'b', titel: 'Achsenabschnitt von g', frage: 'Bestimme \\(b\\).', felder: [{ label: 'b =', soll: b }], tipps: ['Setze \\(x\\) und \\(y\\) von \\(P\\) ein.'], loesung: `\\(${py} = ${m} \\cdot ${kl(B(px))} + b \\Rightarrow b = ${b}\\)` }),
    zs({ id: 'm', titel: 'Steigung von h', frage: 'Bestimme \\(m\\).', felder: [{ label: 'm =', soll: m2 }], tipps: ['Setze \\(Q\\) ein und löse nach \\(m\\).', `\\(${qy} = m \\cdot ${kl(B(qx))} ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\)`], loesung: `\\(m \\cdot ${kl(B(qx))} = ${qy - k} \\Rightarrow m = ${m2}\\)` }),
  ] });
}

function parallele(stufe) {
  if (stufe !== 'schwer') {
    const m = stufe === 'leicht' ? B(nichtNull(-3, 3)) : B(...wahl([[-3, 1], [-2, 1], [2, 1], [3, 1], [1, 2], [-1, 2], [3, 2], [-2, 3]]));
    const b = B(nichtNull(-5, 5));
    const px = stufe === 'leicht' ? B(zufall(1, 3)) : B(m.n * nichtNull(-2, 2) + (m.n === 1 ? 0 : 1)), py = B(zufall(-6, 7)), bn = py.sub(m.mul(px));
    if (bn.eq(b)) return parallele(stufe);
    return folge({ text: 'Bestimme die Gleichung der Parallelen \\(h\\) zu \\(g\\) durch \\(P\\).', tex: `g:\\ y = ${rhs(m, b)},\\qquad P(${px.tex()}\\mid ${py.tex()})`, schritte: [
      zs({ id: 'm', titel: 'Steigung', frage: 'Welche Steigung hat die Parallele?', felder: [{ label: 'm =', soll: m.wert }], tipps: ['Parallele Geraden haben dieselbe Steigung.'], loesung: `\\(m = ${m.tex()}\\)` }),
      bSchritt(m, px, py),
      ...(stufe === 'mittel' ? [gleichung(m, bn, 'h')] : []),
    ] });
  }
  const m = B(nichtNull(-4, 4)), k = wahl([2, 3, -1]), b = nichtNull(-5, 5), px = B(nichtNull(-4, 4)), py = B(zufall(-5, 5)), bn = py.sub(m.mul(px));
  if (bn.eq(b)) return parallele(stufe);
  const a = -m.wert * k;
  return folge({ text: 'Bestimme die Gleichung der Parallelen \\(h\\) zu \\(g\\) durch \\(P\\).', tex: `g:\\ ${a === 1 ? '' : a === -1 ? '-' : a}x ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}y = ${k * b},\\qquad P(${px.tex()}\\mid ${py.tex()})`, schritte: [
    zs({ id: 'm', titel: 'Steigung von g', frage: 'Welche Steigung hat \\(g\\)?', felder: [{ label: 'm =', soll: m.wert }], tipps: ['Stelle die Gleichung zuerst nach \\(y\\) um.'], loesung: `\\(y = ${rhs(m, B(b))}\\), also \\(m = ${m.tex()}\\)`, falsch: [{ werte: [a], hinweis: 'Die Zahl vor \\(x\\) ist erst dann die Steigung, wenn \\(y\\) allein steht.' }] }),
    bSchritt(m, px, py),
    gleichung(m, bn, 'h'),
  ] });
}

function senkrechte(stufe) {
  const [z, q] = stufe === 'leicht' ? wahl([[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1]])
    : stufe === 'mittel' ? wahl([[1, 2], [-1, 2], [4, 1], [-4, 1], [5, 1], [-5, 1], [1, 3], [-1, 3], [2, 1], [-2, 1]])
      : wahl([[2, 3], [-2, 3], [3, 4], [-3, 4], [3, 2], [-3, 2], [4, 3], [-4, 3], [2, 5], [-5, 2]]);
  const m = B(z, q), b = B(nichtNull(-4, 4)), mn = B(-1).div(m);
  const mSchritt = zs({ id: 'm', titel: 'Steigung der Senkrechten', frage: `Welche Steigung hat \\(h\\)?${mn.istGanz?.() ? '' : ' Brüche darfst du als Bruch eingeben.'}`, felder: [{ label: 'm_h =', soll: mn.wert }], tipps: ['Senkrechte Geraden: \\(m_g \\cdot m_h = -1\\).', 'Kehrwert bilden und Vorzeichen drehen.'], loesung: `\\(m_h = -\\frac{1}{m_g} = ${mn.tex()}\\)`, falsch: [{ werte: [m.wert], hinweis: 'Das ist die Steigung von \\(g\\) selbst.' }, { werte: [-m.wert], hinweis: 'Du musst auch den Kehrwert bilden.' }, { werte: [1 / m.wert], hinweis: 'Das Vorzeichen muss sich auch umdrehen.' }] });
  if (stufe !== 'schwer') {
    const px = stufe === 'leicht' ? B(z * nichtNull(-2, 2)) : B(zufall(-4, 5)), py = B(zufall(-6, 7)), bn = py.sub(mn.mul(px));
    return folge({ text: 'Die Gerade \\(h\\) steht senkrecht auf \\(g\\) und geht durch \\(P\\). Bestimme ihre Gleichung.', tex: `g:\\ y = ${rhs(m, b)},\\qquad P(${px.tex()}\\mid ${py.tex()})`, schritte: [mSchritt, bSchritt(mn, px, py), ...(stufe === 'mittel' ? [gleichung(mn, bn, 'h')] : [])] });
  }
  // schwer: Lotfußpunkt
  const fx = B(q * nichtNull(-2, 2)), fy = m.mul(fx).add(b), t = wahl([-1, 1]);
  const px = fx.sub(t * z), py = fy.add(t * q), bn = py.sub(mn.mul(px));
  const abstand = Math.hypot(z, q);
  return folge({ text: 'Fälle das Lot von \\(P\\) auf \\(g\\): Bestimme die Senkrechte \\(h\\) durch \\(P\\) und ihren Schnittpunkt \\(F\\) mit \\(g\\).', tex: `g:\\ y = ${rhs(m, b)},\\qquad P(${px.tex()}\\mid ${py.tex()})`, schritte: [
    mSchritt, bSchritt(mn, px, py),
    zs({ id: 's', titel: 'Lotfußpunkt', frage: 'Berechne den Schnittpunkt \\(F\\) von \\(g\\) und \\(h\\).', felder: [{ label: 'x_F =', soll: fx.wert }, { label: 'y_F =', soll: fy.wert }], tipps: ['Setze die beiden Geradenterme gleich.', `\\(${rhs(m, b)} = ${rhs(mn, bn)}\\)`], loesung: `\\(${rhs(m, b)} = ${rhs(mn, bn)} \\Rightarrow F(${fx.tex()} \\mid ${fy.tex()})\\)` }),
    zs({ id: 'd', titel: 'Abstand', frage: 'Wie weit ist \\(P\\) von \\(g\\) entfernt? Runde auf zwei Nachkommastellen.', felder: [{ label: 'd \\approx', soll: Math.round(abstand * 100) / 100 }], tol: 0.006, tipps: ['Der Abstand ist die Länge der Strecke \\(PF\\).', 'Nutze den Satz des Pythagoras.'], loesung: `\\(d = \\sqrt{(${fx.sub(px).tex()})^2 + (${fy.sub(py).tex()})^2} = \\sqrt{${z * z + q * q}} \\approx ${String(Math.round(abstand * 100) / 100).replace('.', '{,}')}\\)` }),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'punktprobe', mittel: 'parallele', schwer: 'senkrechte' }[stufe];
  return { punktprobe, parallele, senkrechte }[art](stufe);
}
