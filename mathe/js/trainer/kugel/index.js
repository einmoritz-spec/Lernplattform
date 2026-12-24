// Trainer: Kugeln – Gleichung, Lage von Punkten, Tangentialebene

import { wahl, zufall, mischen, nichtNull } from '../gemeinsam.js';
import * as H from '../vektoren/hilfe.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Kugeln im Raum';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const ohne = (liste, soll) => liste.filter((f) => f.werte.every((v) => Number.isFinite(v)) && !f.werte.every((v, i) => Math.abs(v - soll[i]) < 0.02));
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;
// Klammer (x - m)^2; bei m = 0 nur x^2
const kl = (m, x) => (m === 0 ? `${x}^2` : `(${x} ${m < 0 ? '+' : '-'} ${Math.abs(m)})^2`);
const kug = (M, r2) => `${kl(M[0], 'x')} + ${kl(M[1], 'y')} + ${kl(M[2], 'z')} = ${r2}`;
// Beiwert 1 ohne "1", Vorzeichen als Rechenzeichen: "x + 2y - 2z"
const ebene = (n) => n.map((v, i) => `${i === 0 ? (v < 0 ? '-' : '') : v < 0 ? ' - ' : ' + '}${Math.abs(v) === 1 ? '' : Math.abs(v)}${'xyz'[i]}`).join('');
// Punkte auf Kugeln mit ganzzahligem Radius: Quadrupel (a, b, c, r) mit a² + b² + c² = r²
const QU = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [1, 4, 8, 9], [4, 4, 7, 9], [3, 4, 12, 13], [2, 6, 9, 11], [6, 6, 7, 11], [2, 3, 6, 7], [1, 2, 2, 3]];
const QN = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [1, 2, 2, 3], [2, 3, 6, 7]];
const LAGE = { auf: 'auf der Kugel', in: 'innerhalb der Kugel', aus: 'außerhalb der Kugel' };

export const arten = [
  { id: 'punkt', titel: 'Punkt und Kugel (M und r)' },
  { id: 'gleichung', titel: 'Punkt und Kugelgleichung' },
  { id: 'ebene', titel: 'Kugel und Ebene' },
];
export function neueAufgabe(stufeWahl, aart) {
  const [typ, stufe] = H.waehle(stufeWahl, aart, arten, ['punkt', 'gleichung', 'ebene']);
  const M = [zufall(-3, 3), zufall(-3, 3), zufall(-3, 3)];
  const q = wahl(QU), r = q[3], d = mischen(q.slice(0, 3)).map((v) => v * wahl([1, -1]));
  const P = M.map((m, i) => m + d[i]);
  if (typ === 'punkt' && stufe === 'mittel') return abstandLage(M);
  if (typ === 'punkt' && stufe === 'schwer') return fehlendeKoordinate(M, r, d);
  if (typ === 'gleichung' && stufe === 'leicht') return ablesen(M);
  if (typ === 'gleichung' && stufe === 'schwer') return ergaenzen(M);
  if (typ === 'ebene' && stufe === 'leicht') return achsenEbene(M);
  if (typ === 'punkt') {
    // Q liegt auf, in oder außerhalb – immer genau auf einer Koordinatenachse neben M
    const kl0 = wahl([2, 3, 4, 5, 6, 7, 8]), lage = wahl(['auf', 'auf', 'in', 'aus']);
    const rr = wahl([true, false]) ? kl0 : zufall(2, 8);
    const ab = lage === 'auf' ? rr : lage === 'in' ? zufall(1, rr - 1) : rr + zufall(1, 4);
    const ach = zufall(0, 2), vor = wahl([1, -1]);
    const u = [0, 0, 0]; u[ach] = vor * ab;
    const Q = M.map((m, i) => m + u[i]);
    const ra = rr;
    return folge({ text: wahl(['Eine Kugel hat den Mittelpunkt \\(M\\) und den Radius \\(r\\).', 'Gegeben ist eine Kugel mit Mittelpunkt \\(M\\) und Radius \\(r\\).']), tex: `M(${M.join(' \\mid ')}),\\quad r = ${ra}`, schritte: [
      zahlSchritt({ id: 'r', titel: 'Radiusquadrat', frage: 'Wie lautet die Kugelgleichung \\((x - m_1)^2 + (y - m_2)^2 + (z - m_3)^2 = r^2\\)? Gib \\(r^2\\) an.', felder: [{ label: 'r^2 =', soll: ra * ra }], tipps: ['Rechts steht das Quadrat des Radius.', `Der Radius ist \\(r = ${ra}\\). Quadrieren heißt: \\(r \\cdot r\\).`], loesung: `\\(${kug(M, ra * ra)}\\)`, falsch: ohne([{ werte: [ra], hinweis: 'Das ist der Radius \\(r\\). In der Kugelgleichung steht rechts \\(r^2\\).' }, { werte: [2 * ra], hinweis: 'Quadrieren ist nicht verdoppeln: \\(r^2 = r \\cdot r\\), nicht \\(2r\\).' }], [ra * ra]) }),
      auswahlSchritt({ id: 'l', titel: 'Lage', frage: `Wo liegt \\(Q(${Q.join(' \\mid ')})\\) in Bezug auf die Kugel?`, optionen: [{ id: 'auf', text: 'auf der Kugel' }, { id: 'in', text: 'innerhalb' }, { id: 'aus', text: 'außerhalb' }], soll: lage, tipps: ['Abstand \\(|MQ|\\) mit dem Radius vergleichen.', `\\(\\overrightarrow{MQ} = Q - M = ${vt(Q.map((v, i) => v - M[i]))}\\). Wie lang ist dieser Vektor im Vergleich zu \\(r = ${ra}\\)?`], loesung: `\\(|MQ| = ${ab}\\ ${lage === 'auf' ? '=' : lage === 'in' ? '<' : '>'}\\ r = ${ra}\\) – ${LAGE[lage]}`, hinweise: { auf: 'Auf der Kugel läge \\(Q\\) nur, wenn \\(|MQ|\\) genau gleich \\(r\\) wäre. Berechne \\(|MQ|\\) und vergleiche.', in: 'Innerhalb läge \\(Q\\) nur, wenn \\(|MQ|\\) kleiner als \\(r\\) wäre. Berechne \\(|MQ|\\) und vergleiche.', aus: 'Außerhalb läge \\(Q\\) nur, wenn \\(|MQ|\\) größer als \\(r\\) wäre. Berechne \\(|MQ|\\) und vergleiche.' } }),
    ] });
  }
  if (typ === 'gleichung') {
    const lage = wahl(['auf', 'in', 'aus']);
    let R = r, Q = P;
    if (lage !== 'auf') {
      R = zufall(3, 9);
      let t = 0;
      do { Q = M.map((m) => m + zufall(-R, R)); const e = Q.reduce((sm, v, i) => sm + (v - M[i]) ** 2, 0); if (lage === 'in' ? e < R * R : e > R * R) break; } while (++t < 200);
      if (t >= 200) Q = lage === 'in' ? M.map((m, i) => m + [1, 0, 0][i]) : M.map((m, i) => m + [0, 0, R + 1][i]);
    }
    const dist2 = Q.reduce((sm, v, i) => sm + (v - M[i]) ** 2, 0);
    return folge({ text: `Die Kugel \\(K\\) hat die Gleichung \\(${kug(M, R * R)}\\).`, tex: `Q(${Q.join(' \\mid ')})`, schritte: [
      zahlSchritt({ id: 'd', titel: 'Abstand', frage: 'Berechne \\(|MQ|^2 = (x_Q - m_1)^2 + (y_Q - m_2)^2 + (z_Q - m_3)^2\\).', felder: [{ label: '|MQ|^2 =', soll: dist2 }], tipps: ['Koordinatenweise Differenz, quadrieren, addieren.', `Aus der Gleichung: \\(M(${M.join(' \\mid ')})\\) (Vorzeichen in den Klammern umkehren). Dann \\(Q - M = ${vt(Q.map((v, i) => v - M[i]))}\\) – jede Koordinate quadrieren.`], loesung: `\\(|MQ|^2 = ${dist2}\\)`, falsch: ohne([
      { werte: [Math.sqrt(dist2)], hinweis: 'Das ist \\(|MQ|\\) – gefragt ist das Quadrat \\(|MQ|^2\\), also ohne die Wurzel.' },
      { werte: [Q.reduce((sm, v, i) => sm + (v + M[i]) ** 2, 0)], hinweis: 'Der Mittelpunkt hat die umgekehrten Vorzeichen der Zahlen in den Klammern: \\((x + 2)^2\\) gehört zu \\(m_1 = -2\\).' },
      { werte: [Q.reduce((sm, v, i) => sm + (v - M[i]), 0)], hinweis: 'Jede Differenz muss quadriert werden, bevor du addierst.' },
      { werte: [Q.reduce((sm, v, i) => sm + Math.abs(v - M[i]), 0)], hinweis: 'Jede Differenz muss quadriert werden, bevor du addierst.' },
      { werte: [R * R], hinweis: 'Das ist \\(r^2\\) der Kugel. Gesucht ist das Abstandsquadrat von \\(Q\\) zu \\(M\\).' },
    ], [dist2]) }),
      auswahlSchritt({ id: 'l', titel: 'Lage', frage: `Vergleiche mit \\(r^2 = ${R * R}\\): Wo liegt \\(Q\\)?`, optionen: [{ id: 'auf', text: 'auf der Kugel' }, { id: 'in', text: 'innerhalb' }, { id: 'aus', text: 'außerhalb' }], soll: dist2 === R * R ? 'auf' : dist2 < R * R ? 'in' : 'aus', tipps: ['\\(|MQ|^2 = r^2\\): auf; kleiner: innerhalb; größer: außerhalb.', `Vergleiche \\(|MQ|^2\\) aus dem ersten Schritt mit \\(r^2 = ${R * R}\\) (nicht mit \\(r = ${R}\\)).`], loesung: dist2 === R * R ? 'Auf der Kugel.' : dist2 < R * R ? 'Innerhalb der Kugel.' : 'Außerhalb der Kugel.', hinweise: { auf: 'Auf der Kugel liegt \\(Q\\) nur, wenn \\(|MQ|^2\\) genau gleich \\(r^2\\) ist.', in: 'Innerhalb heißt \\(|MQ|^2 < r^2\\): \\(Q\\) ist dann näher an \\(M\\) als der Radius.', aus: 'Außerhalb heißt \\(|MQ|^2 > r^2\\): \\(Q\\) ist dann weiter von \\(M\\) entfernt als der Radius.' } }),
    ] });
  }
  // schwer: drei Varianten – Tangentialebene (Kugel als Gleichung oder mit M und r) oder Berührt die Ebene die Kugel?
  const art = stufe === 'schwer' ? wahl(['gleichung', 'mr', 'schnitt']) : 'ebene';
  if (art === 'schnitt') return schnittkreis(M);
  if (art === 'ebene') {
    const qn = wahl(QN), n = mischen(qn.slice(0, 3)).map((v) => v * wahl([1, -1])), N = qn[3];
    const R = zufall(2, 8), lg = wahl(['auf', 'in', 'aus']);
    const t = lg === 'auf' ? R : lg === 'in' ? zufall(0, R - 1) : R + zufall(1, 3);
    const nm = n.reduce((sm, v, i) => sm + v * M[i], 0), vorz = wahl([1, -1]), c = nm - vorz * t * N;
    const ab = Math.abs(nm - c) / N; // = t
    const lageSoll = lg === 'auf' ? 'beruehrt' : lg === 'in' ? 'schneidet' : 'meidet';
    const wnm = n.map((v, i) => `${kk(v)} \\cdot ${kk(M[i])}`).join(' + ');
    return folge({ text: 'Eine Kugel \\(K\\) und eine Ebene \\(E\\) sind gegeben. Untersuche, wie \\(E\\) zur Kugel liegt.', tex: [`K\\colon\\ ${kug(M, R * R)}`, `E\\colon\\ ${ebene(n)} = ${c}`], schritte: [
      zahlSchritt({ id: 'd', titel: 'Abstand von M zur Ebene', frage: 'Berechne den Abstand \\(d\\) des Mittelpunkts \\(M\\) von der Ebene \\(E\\).', felder: [{ label: 'd =', soll: ab }], tipps: ['\\(d = \\frac{|n_1 m_1 + n_2 m_2 + n_3 m_3 - c|}{|\\vec{n}|}\\) (Hessesche Abstandsformel).', `Mittelpunkt ablesen: \\(M(${M.join(' \\mid ')})\\). Im Zähler: \\(|${wnm} - ${kk(c)}|\\). Im Nenner: \\(|\\vec{n}| = \\sqrt{${n.map((v) => `${kk(v)}^2`).join(' + ')}}\\).`], loesung: `\\(d = \\frac{|${nm} - ${kk(c)}|}{${N}} = ${ab}\\)`, falsch: ohne([
        { werte: [Math.abs(nm - c)], hinweis: 'Du musst den Zähler noch durch die Länge des Normalenvektors \\(|\\vec{n}|\\) teilen.' },
        { werte: [Math.abs(nm - c) / (N * N)], hinweis: 'Im Nenner steht die Länge \\(|\\vec{n}|\\) (mit Wurzel), nicht ihr Quadrat.' },
        { werte: [Math.abs(nm + c) / N], hinweis: 'Im Zähler wird \\(c\\) abgezogen: \\(n_1 m_1 + n_2 m_2 + n_3 m_3 - c\\).' },
        { werte: [Math.abs(c) / N], hinweis: 'Setze die Koordinaten von \\(M\\) in die linke Seite der Ebenengleichung ein und ziehe dann \\(c\\) ab.' },
      ], [ab]) }),
      auswahlSchritt({ id: 'l', titel: 'Lage', frage: `Vergleiche \\(d\\) mit dem Radius \\(r = ${R}\\): Wie liegt \\(E\\) zur Kugel?`, optionen: [{ id: 'beruehrt', text: 'Ebene berührt die Kugel (Tangentialebene)' }, { id: 'schneidet', text: 'Ebene schneidet die Kugel' }, { id: 'meidet', text: 'Ebene und Kugel haben keinen gemeinsamen Punkt' }], soll: lageSoll, tipps: ['\\(d = r\\): berührt; \\(d < r\\): schneidet; \\(d > r\\): kein gemeinsamer Punkt.', `Der Radius ergibt sich aus \\(r^2 = ${R * R}\\).`], loesung: `\\(d = ${ab}\\ ${lg === 'auf' ? '=' : lg === 'in' ? '<' : '>'}\\ r = ${R}\\)`, hinweise: { beruehrt: 'Berührt würde sie nur, wenn \\(d\\) genau gleich \\(r\\) wäre.', schneidet: 'Geschnitten würde sie nur, wenn \\(d\\) kleiner als \\(r\\) wäre.', meidet: 'Ohne gemeinsamen Punkt wäre sie nur, wenn \\(d\\) größer als \\(r\\) wäre.' } }),
    ] });
  }
  const dd = d.reduce((sm, v, i) => sm + v * P[i], 0);
  const kopf = art === 'gleichung'
    ? { text: wahl(['Bestimme die Tangentialebene \\(T\\) der Kugel im Punkt \\(P\\) (Koordinatenform \\(ax + by + cz = d\\)).', 'Die Kugel \\(K\\) wird im Punkt \\(P\\) von der Ebene \\(T\\) berührt. Bestimme \\(T\\) in Koordinatenform \\(ax + by + cz = d\\).']), tex: [`K\\colon\\ ${kug(M, r * r)}`, `P(${P.join(' \\mid ')})`] }
    : { text: wahl(['Der Punkt \\(P\\) liegt auf der Kugel mit Mittelpunkt \\(M\\) und Radius \\(r\\). Bestimme die Tangentialebene \\(T\\) in \\(P\\) (Koordinatenform \\(ax + by + cz = d\\)).', 'Eine Kugel hat den Mittelpunkt \\(M\\) und den Radius \\(r\\). Stelle die Gleichung der Tangentialebene \\(T\\) im Kugelpunkt \\(P\\) auf (Koordinatenform).']), tex: [`M(${M.join(' \\mid ')}),\\quad r = ${r}`, `P(${P.join(' \\mid ')})`] };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a)), g = d.reduce((a, b) => gcd(a, b));
  return folge({ ...kopf, schritte: [
    zahlSchritt({ id: 'n', titel: 'Normalenvektor', frage: 'Der Berührradius \\(\\overrightarrow{MP}\\) steht senkrecht auf \\(T\\). Berechne ihn.', felder: [{ label: 'n_1 =', soll: d[0] }, { label: 'n_2 =', soll: d[1] }, { label: 'n_3 =', soll: d[2] }], tipps: ['\\(\\overrightarrow{MP} = P - M\\)', `\\(\\overrightarrow{MP} = ${vt(P)} - ${vt(M)}\\) – koordinatenweise subtrahieren.`], loesung: `\\(\\vec{n} = ${vt(d)}\\)`, falsch: ohne([
      { werte: d.map((x) => -x), hinweis: '„Spitze minus Fuß“: \\(\\overrightarrow{MP} = P - M\\), nicht \\(M - P\\).' },
      { werte: P, hinweis: 'Das sind die Koordinaten von \\(P\\) (Ortsvektor). Der Berührradius ist der Verbindungsvektor \\(P - M\\).' },
      { werte: M, hinweis: 'Das sind die Koordinaten von \\(M\\). Der Berührradius ist der Verbindungsvektor \\(P - M\\).' },
      { werte: P.map((x, i) => x + M[i]), hinweis: 'Beim Verbindungsvektor wird subtrahiert, nicht addiert: \\(P - M\\).' },
      ...(g > 1 ? [{ werte: d.map((x) => x / g), hinweis: 'Gefragt ist der Berührradius \\(\\overrightarrow{MP}\\) selbst, nicht ein gekürztes Vielfaches davon.' }] : []),
    ], d) }),
    zahlSchritt({ id: 'c', titel: 'Konstante', frage: `\\(T\\colon\\ ${ebene(d)} = c\\). Setze \\(P\\) ein und berechne \\(c\\).`, felder: [{ label: 'c =', soll: dd }], tipps: ['\\(c = \\vec{n} \\cdot \\vec{p}\\) (Skalarprodukt mit dem Ortsvektor von \\(P\\)).', `\\(c = ${kk(d[0])} \\cdot ${kk(P[0])} + ${kk(d[1])} \\cdot ${kk(P[1])} + ${kk(d[2])} \\cdot ${kk(P[2])}\\) – \\(T\\) geht durch \\(P\\), nicht durch \\(M\\).`], falsch: ohne([
      { werte: [d.reduce((sm, v, i) => sm + v * M[i], 0)], hinweis: 'Das ist \\(\\vec{n} \\cdot \\vec{m}\\). Die Tangentialebene geht aber durch \\(P\\): setze die Koordinaten von \\(P\\) ein.' },
      { werte: [r * r], hinweis: '\\(r^2\\) steht in der Kugelgleichung. Bei der Ebene ergibt sich \\(c\\) aus dem Einsetzen von \\(P\\) in die linke Seite.' },
    ], [dd]), loesung: `\\(c = ${kk(d[0])} \\cdot ${kk(P[0])} + ${kk(d[1])} \\cdot ${kk(P[1])} + ${kk(d[2])} \\cdot ${kk(P[2])} = ${dd}\\)` }),
  ] });
}

const OPT = [{ id: 'auf', text: 'auf der Kugel' }, { id: 'in', text: 'innerhalb' }, { id: 'aus', text: 'außerhalb' }];
const lageVon = (e, q) => (e === q ? 'auf' : e < q ? 'in' : 'aus');
const radius = (R, frage = 'Wie groß ist der Radius?') => zahlSchritt({ id: 'rad', titel: 'Radius', frage, felder: [{ label: 'r =', soll: R }], tipps: ['Rechts in der Gleichung steht \\(r^2\\).', `\\(r = \\sqrt{${R * R}}\\)`], loesung: `\\(r = ${R}\\)`, falsch: ohne([{ werte: [R * R], hinweis: 'Noch die Wurzel ziehen.' }], [R]) });
const mitte = (M, gl) => zahlSchritt({ id: 'M', titel: 'Mittelpunkt', frage: 'Gib den Mittelpunkt \\(M\\) an.', felder: M.map((m, i) => ({ label: `m_${i + 1} =`, soll: m })), tipps: ['Vergleiche mit \\((x - m_1)^2 + (y - m_2)^2 + (z - m_3)^2 = r^2\\).', 'Das Vorzeichen in der Klammer ist das Gegenteil der Koordinate.'], loesung: `\\(M(${M.join(' \\mid ')})\\)`, falsch: ohne([{ werte: M.map((m) => -m + 0), hinweis: 'Die Vorzeichen sind umgekehrt: \\((x + 2)^2\\) gehört zu \\(m_1 = -2\\).' }], M) });

// punkt mittel: schräg liegender Punkt
function abstandLage(M) {
  const R = zufall(3, 9), lage = wahl(['auf', 'in', 'aus']);
  const q = wahl(QU.filter((x) => x[3] <= 11)), D = mischen(q.slice(0, 3)).map((v) => v * wahl([1, -1]));
  const ra = lage === 'auf' ? q[3] : lage === 'in' ? q[3] + zufall(1, 3) : Math.max(1, q[3] - zufall(1, 2));
  const Q = M.map((m, i) => m + D[i]);
  return folge({ text: 'Eine Kugel hat den Mittelpunkt \\(M\\) und den Radius \\(r\\).', tex: [`M(${M.join(' \\mid ')}),\\quad r = ${ra}`, `Q(${Q.join(' \\mid ')})`], schritte: [
    zahlSchritt({ id: 'd', titel: 'Abstand', frage: 'Berechne den Abstand \\(|MQ|\\).', felder: [{ label: '|MQ| =', soll: q[3] }], tipps: ['\\(|MQ|\\) ist die Länge des Vektors \\(Q - M\\).', `\\(\\overrightarrow{MQ} = ${vt(D)}\\)`], loesung: `\\(|MQ| = \\sqrt{${D.map((v) => `${kk(v)}^2`).join(' + ')}} = ${q[3]}\\)`, falsch: ohne([{ werte: [q[3] ** 2], hinweis: 'Noch die Wurzel ziehen.' }], [q[3]]) }),
    auswahlSchritt({ id: 'l', titel: 'Lage', frage: `Wo liegt \\(Q\\)? Vergleiche mit \\(r = ${ra}\\).`, optionen: OPT, soll: lageVon(q[3], ra), tipps: ['Gleich: auf der Kugel. Kleiner: innerhalb. Größer: außerhalb.', `\\(|MQ|\\) mit \\(${ra}\\) vergleichen.`], loesung: `\\(Q\\) liegt ${LAGE[lageVon(q[3], ra)]}.` }),
  ] });
}

// punkt schwer: Koordinate so bestimmen, dass Q auf der Kugel liegt
function fehlendeKoordinate(M, r, d) {
  const i = zufall(0, 2), k = Math.abs(d[i]) || 0;
  const Q = M.map((m, j) => (j === i ? 't' : m + d[j]));
  const rest = r * r - k * k;
  return folge({ text: 'Für welche Werte von \\(t\\) liegt \\(Q\\) auf der Kugel?', tex: [`K\\colon\\ ${kug(M, r * r)}`, `Q(${Q.join(' \\mid ')})`], schritte: [
    zahlSchritt({ id: 'c', titel: 'Einsetzen', frage: `Setze \\(Q\\) ein. Es bleibt \\((t ${M[i] < 0 ? '+' : '-'} ${Math.abs(M[i])})^2 = c\\). Bestimme \\(c\\).`, felder: [{ label: 'c =', soll: k * k }], tipps: ['Die beiden bekannten Koordinaten liefern Zahlen. Bringe sie auf die rechte Seite.', `Rechne \\(c = ${r * r}\\) minus die beiden bekannten Quadrate, hier zusammen \\(${rest}\\).`], loesung: `\\(c = ${r * r} - ${rest} = ${k * k}\\)` }),
    zahlSchritt({ id: 't', titel: 'Lösungen', frage: 'Gib beide Werte für \\(t\\) an, zuerst den größeren.', felder: [{ label: 't_1 =', soll: M[i] + k }, { label: 't_2 =', soll: M[i] - k }], tipps: ['Beim Wurzelziehen gibt es zwei Vorzeichen.', `\\(t ${M[i] < 0 ? '+' : '-'} ${Math.abs(M[i])} = \\pm ${k}\\)`], loesung: `\\(t_1 = ${M[i] + k},\\ t_2 = ${M[i] - k}\\)` }),
  ] });
}

function ablesen(M) {
  const R = zufall(2, 9);
  return folge({ text: 'Lies Mittelpunkt und Radius der Kugel ab.', tex: `K\\colon\\ ${kug(M, R * R)}`, schritte: [mitte(M), radius(R)] });
}

// gleichung schwer: quadratische Ergänzung im Raum
function ergaenzen(M0) {
  const M = M0.map((m) => m || nichtNull(-3, 3)), R = zufall(2, 7);
  const F = M.reduce((s, m) => s + m * m, 0) - R * R;
  const lin = M.map((m, i) => ` ${-2 * m < 0 ? '-' : '+'} ${Math.abs(2 * m)}${'xyz'[i]}`).join('');
  return folge({ text: 'Bestimme Mittelpunkt und Radius der Kugel.', tex: `K\\colon\\ x^2 + y^2 + z^2${lin}${F ? ` ${F < 0 ? '-' : '+'} ${Math.abs(F)}` : ''} = 0`, schritte: [
    { ...mitte(M), frage: 'Ergänze quadratisch in \\(x\\), \\(y\\) und \\(z\\). Wo liegt der Mittelpunkt?', tipps: ['Fasse die Terme zu jeder Variablen zusammen und ergänze quadratisch.', `\\(x^2 ${-2 * M[0] < 0 ? '-' : '+'} ${Math.abs(2 * M[0])}x = (x ${-M[0] < 0 ? '-' : '+'} ${Math.abs(M[0])})^2 - ${M[0] * M[0]}\\)`] },
    { ...radius(R), tipps: ['Die ergänzten Quadrate wandern mit der Zahl auf die rechte Seite.', `\\(r^2 = ${M.map((m) => m * m).join(' + ')} - ${kk(F)}\\)`] },
  ] });
}

// ebene leicht: Ebene parallel zu einer Koordinatenebene
function achsenEbene(M) {
  const i = zufall(0, 2), R = zufall(2, 8), lg = wahl(['auf', 'in', 'aus']);
  const t = lg === 'auf' ? R : lg === 'in' ? zufall(0, R - 1) : R + zufall(1, 3), c = M[i] + wahl([1, -1]) * t;
  const x = 'xyz'[i];
  return folge({ text: 'Untersuche, wie die Ebene \\(E\\) zur Kugel liegt.', tex: [`K\\colon\\ ${kug(M, R * R)}`, `E\\colon\\ ${x} = ${c}`], schritte: [
    zahlSchritt({ id: 'd', titel: 'Abstand', frage: 'Wie weit ist der Mittelpunkt \\(M\\) von \\(E\\) entfernt?', felder: [{ label: 'd =', soll: t }], tipps: [`\\(E\\) enthält alle Punkte mit \\(${x} = ${c}\\).`, `Vergleiche die ${x}-Koordinate von \\(M\\) mit \\(${c}\\).`], loesung: `\\(d = |${M[i]} - ${kk(c)}| = ${t}\\)` }),
    auswahlSchritt({ id: 'l', titel: 'Lage', frage: `Vergleiche mit \\(r = ${R}\\).`, optionen: [{ id: 'auf', text: 'E berührt die Kugel' }, { id: 'in', text: 'E schneidet die Kugel' }, { id: 'aus', text: 'kein gemeinsamer Punkt' }], soll: lg, tipps: ['\\(d = r\\): berührt, \\(d < r\\): schneidet, \\(d > r\\): kein Punkt.', `\\(d = ${t}\\), \\(r = ${R}\\)`], loesung: `\\(d = ${t}\\ ${lg === 'auf' ? '=' : lg === 'in' ? '<' : '>'}\\ r = ${R}\\)` }),
  ] });
}

// ebene schwer: Schnittkreis
function schnittkreis(M) {
  const [a, b, c, N] = wahl(QN), n = mischen([a, b, c]).map((v) => v * wahl([1, -1]));
  const [d, rs, R] = wahl([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]), s = wahl([1, -1]);
  const nm = n.reduce((sm, v, i) => sm + v * M[i], 0), e = nm - s * d * N;
  const F = M.map((m, i) => m - (s * d * n[i]) / N);
  const bruchM = F.map((x) => String(+x.toFixed(4)));
  return folge({ text: 'Die Ebene \\(E\\) schneidet die Kugel in einem Kreis. Bestimme dessen Radius.', tex: [`K\\colon\\ ${kug(M, R * R)}`, `E\\colon\\ ${ebene(n)} = ${e}`], schritte: [
    zahlSchritt({ id: 'd', titel: 'Abstand von M zu E', frage: 'Wie weit ist der Mittelpunkt von der Ebene entfernt?', felder: [{ label: 'd =', soll: d }], tipps: ['Hessesche Abstandsformel.', `\\(d = \\frac{|${nm} - ${kk(e)}|}{${N}}\\)`], loesung: `\\(d = \\frac{|${nm} - ${kk(e)}|}{${N}} = ${d}\\)` }),
    zahlSchritt({ id: 'rs', titel: 'Radius des Schnittkreises', frage: 'Wie groß ist der Radius \\(r_s\\) des Schnittkreises?', felder: [{ label: 'r_s =', soll: rs }], tipps: ['Mittelpunkt der Kugel, Mittelpunkt des Kreises und ein Kreispunkt bilden ein rechtwinkliges Dreieck.', `\\(r_s = \\sqrt{r^2 - d^2} = \\sqrt{${R * R} - ${d * d}}\\)`], falsch: ohne([{ werte: [R - d], hinweis: 'Nimm den Satz des Pythagoras, nicht die Differenz.' }, { werte: [rs * rs], hinweis: 'Noch die Wurzel ziehen.' }], [rs]), loesung: `\\(r_s = \\sqrt{${R * R} - ${d * d}} = ${rs}\\). Der Mittelpunkt des Kreises ist der Fußpunkt des Lots von \\(M\\) auf \\(E\\)${bruchM.every((x) => x.length < 6) ? `: \\((${bruchM.map((x) => x.replace('.', '{,}')).join(' \\mid ')})\\)` : ''}.` }),
  ] });
}
