// Trainer: Übergänge und Markow-Ketten
import { wahl } from '../gemeinsam.js';
import { zahl, auswahlSchritt, folge, zt } from '../binomial/hilfe.js';

export const titel = 'Übergangsmatrizen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const vek = (l) => `\\begin{pmatrix} ${l.map((v) => zt(v)).join(' \\\\ ')} \\end{pmatrix}`;
const mat = (M) => `\\begin{pmatrix} ${M.map((z) => z.map((v) => zt(v)).join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const mal = (M, x) => M.map((z) => r6(z.reduce((s, m, j) => s + m * x[j], 0)));
const prz = (v) => `${Math.round(v * 100)} %`;
const TOL = 1.01e-4;

const SZ = [
  { a: 'A', b: 'B', lang: ['Markt A', 'Markt B'], wer: 'Kundinnen und Kunden', takt: 'Woche', kopf: 'Kundinnen und Kunden kaufen jede Woche in einem der Supermärkte \\(A\\) oder \\(B\\) ein.' },
  { a: 'S', b: 'R', lang: ['Sonne', 'Regen'], wer: 'Tage', takt: 'Tag', kopf: 'In einem Modell wechselt das Wetter von Tag zu Tag zwischen Sonne (\\(S\\)) und Regen (\\(R\\)).' },
  { a: 'F', b: 'H', lang: ['Fußball', 'Handball'], wer: 'Mitglieder', takt: 'Monat', kopf: 'Die Mitglieder eines Vereins wählen jeden Monat Fußball (\\(F\\)) oder Handball (\\(H\\)).' },
  { a: 'M', b: 'K', lang: ['Mensa', 'Kiosk'], wer: 'Schülerinnen und Schüler', takt: 'Tag', kopf: 'Mittags gehen die Kinder einer Schule entweder in die Mensa (\\(M\\)) oder zum Kiosk (\\(K\\)).' },
];
const DREI = [
  { n: ['A', 'B', 'C'], kopf: 'Drei Carsharing-Stationen \\(A\\), \\(B\\), \\(C\\): Jedes Auto wird einmal am Tag ausgeliehen und an einer der Stationen zurückgegeben.', von: 'der Autos von' },
  { n: ['X', 'Y', 'Z'], kopf: 'Drei Leihradstationen \\(X\\), \\(Y\\), \\(Z\\): Jedes Rad wird einmal am Tag ausgeliehen und an einer der Stationen zurückgegeben.', von: 'der Räder von' },
];

// Übergangsdiagramm für zwei Zustände
function diagramm(s, p, q) {
  const polygone = [], texte = [];
  // Die Grafik schließt jeden Linienzug: deshalb denselben Weg zurücklaufen, sonst entsteht eine Sehne
  const linie = (punkte, farbe = '#64748b', breite = 1.8) => polygone.push({ punkte: [...punkte, ...punkte.slice(1, -1).reverse()], farbe, fuellen: false, breite });
  const kreis = (x) => linie(Array.from({ length: 41 }, (_, i) => [x + 1.2 * Math.cos((i / 40) * 2 * Math.PI), 1.2 * Math.sin((i / 40) * 2 * Math.PI)]), '#2563eb', 2.2);
  const pfeil = (pts) => {
    linie(pts);
    const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1], w = Math.atan2(y2 - y1, x2 - x1);
    linie([[x2 - 0.45 * Math.cos(w - 0.45), y2 - 0.45 * Math.sin(w - 0.45)], [x2, y2], [x2 - 0.45 * Math.cos(w + 0.45), y2 - 0.45 * Math.sin(w + 0.45)]]);
  };
  const bogen = (x0, x1, y0, h) => Array.from({ length: 17 }, (_, i) => { const t = i / 16; return [x0 + (x1 - x0) * t, y0 + h * 4 * t * (1 - t)]; });
  const schleife = (x, seite) => Array.from({ length: 33 }, (_, i) => { const w = (seite > 0 ? -2.45 : 0.69) + (i / 32) * 4.9; return [x + seite * 1.75 + 1.0 * Math.cos(w), 1.0 * Math.sin(w)]; });
  kreis(-3); kreis(3);
  texte.push({ x: -3, y: 0, text: s.a, farbe: '#0f172a', size: 18 }, { x: 3, y: 0, text: s.b, farbe: '#0f172a', size: 18 });
  pfeil(bogen(-2.1, 2.1, 0.9, 1.1)); pfeil(bogen(2.1, -2.1, -0.9, -1.1));
  pfeil(schleife(-3, -1)); pfeil(schleife(3, 1));
  const t = (x, y, v) => texte.push({ x, y, text: zt(v).replace('{,}', ','), farbe: '#0f172a', size: 14 });
  t(0, 2.55, p); t(0, -2.55, q); t(-6.3, 0, r6(1 - p)); t(6.3, 0, r6(1 - q));
  return { polygone, texte, raster: false, funktionen: [], mitte: { x: 0, y: 0 }, einheiten: { x: 15, y: 7 } };
}

const spaltenFalsch = (M, x) => [[M.map((_, j) => r6(M.reduce((s, z, i) => s + z[j] * x[i], 0))), 'Du hast die Spalten mit dem Vektor malgenommen. Es heißt: Zeile mal Vektor.'], [x, 'Das ist noch der Startvektor.']];
// spaltenweise: vier Felder in einer Zeile passen nicht auf schmale Bildschirme
const sMatrix = (s, M) => [0, 1].map((j) => {
  const von = j ? s.b : s.a;
  return zahl({
    id: `m${j + 1}`, titel: `${j + 1}. Spalte der Matrix`, frage: `Gib die ${j + 1}. Spalte der Übergangsmatrix an (von \\(${von}\\): oben nach \\(${s.a}\\), unten nach \\(${s.b}\\)).`,
    felder: [{ label: `m_{1${j + 1}} =`, soll: M[0][j] }, { label: `m_{2${j + 1}} =`, soll: M[1][j] }], tol: TOL,
    tipps: ['In jeder Spalte stehen die Anteile, die von einem Zustand aus verteilt werden. Jede Spalte ergibt 1.', `Oben steht, welcher Anteil von \\(${von}\\) nach \\(${s.a}\\) geht.`],
    falsch: [[[M[j][0], M[j][1]], 'Das ist eine Zeile der Matrix. In der Spalte stehen die Anteile, die von einem Zustand ausgehen.'], [[M[1][j], M[0][j]], 'Oben und unten sind vertauscht.']],
    loesung: j ? `\\(M = ${mat(M)}\\)` : `Spalte 1: \\(${vek([M[0][0], M[1][0]])}\\)`,
  });
});
const sSchritt = (id, titel, M, x, namen, { frage, faktor = '' } = {}) => {
  const y = mal(M, x);
  return zahl({
    id, titel, frage: frage || 'Berechne die nächste Verteilung.',
    felder: namen.map((n, i) => ({ label: `${n} =`, soll: y[i] })), tol: TOL,
    tipps: ['Matrix mal Vektor: Zeile mal Spalte.', `Erste Zeile: \\(${M[0].map((m, j) => `${zt(m)} \\cdot ${zt(x[j])}`).join(' + ')}\\)${faktor}`],
    falsch: spaltenFalsch(M, x), loesung: `\\(${mat(M)} \\cdot ${vek(x)} = ${vek(y)}\\)`,
  });
};

const ART = {
  matrix(stufe) {
    if (stufe === 'schwer') {
      const d = wahl(DREI);
      const zeile = () => wahl([[0.1, 0.2], [0.2, 0.3], [0.3, 0.1], [0.2, 0.2], [0.4, 0.1], [0.1, 0.5], [0.25, 0.15]]);
      const w = [zeile(), zeile(), zeile()];
      // Spalte j: Anteile, die von j zu den beiden anderen wechseln
      const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      for (let j = 0; j < 3; j++) { const [i1, i2] = [0, 1, 2].filter((i) => i !== j); M[i1][j] = w[j][0]; M[i2][j] = w[j][1]; M[j][j] = r6(1 - w[j][0] - w[j][1]); }
      const N = wahl([[40, 40, 20], [50, 30, 20], [100, 60, 40], [60, 60, 80]]);
      const satz = [0, 1, 2].map((j) => `Von \\(${d.n[j]}\\) gehen ${[0, 1, 2].filter((i) => i !== j).map((i) => `${prz(M[i][j])} nach \\(${d.n[i]}\\)`).join(' und ')}, der Rest bleibt.`).join(' ');
      const y = mal(M, N);
      return folge({ text: `${d.kopf} ${satz}`, schritte: [
        zahl({ id: 'diag', titel: 'Hauptdiagonale', frage: 'Welche Anteile bleiben? Gib die Diagonale der Übergangsmatrix an.', felder: [0, 1, 2].map((i) => ({ label: `m_{${i + 1}${i + 1}} =`, soll: M[i][i] })), tol: TOL, tipps: ['Jede Spalte der Matrix ergibt 1.', 'Ziehe von 1 die beiden Anteile ab, die die Station verlassen.'], loesung: `\\(M = ${mat(M)}\\)` }),
        zahl({ id: 'x1', titel: 'Ein Tag später', frage: `Morgens stehen ${N[0]} bei \\(${d.n[0]}\\), ${N[1]} bei \\(${d.n[1]}\\) und ${N[2]} bei \\(${d.n[2]}\\). Wie viele sind es am nächsten Morgen jeweils im Mittel?`, felder: d.n.map((n, i) => ({ label: `${n} =`, soll: y[i] })), tol: 0.0051, tipps: ['Matrix mal Bestandsvektor.', `Station \\(${d.n[0]}\\): \\(${M[0].map((m, j) => `${zt(m)} \\cdot ${N[j]}`).join(' + ')}\\)`], falsch: spaltenFalsch(M, N), loesung: `\\(${mat(M)} \\cdot ${vek(N)} = ${vek(y)}\\)` }),
      ] });
    }
    const s = wahl(SZ), p = wahl([0.1, 0.2, 0.3, 0.4]), q = wahl([0.1, 0.2, 0.3, 0.5].filter((v) => v !== p));
    const M = [[r6(1 - p), q], [p, r6(1 - q)]];
    if (stufe === 'leicht') {
      const x0 = wahl([[0.5, 0.5], [0.6, 0.4], [0.8, 0.2], [0.3, 0.7]]);
      return folge({ text: `${s.kopf} Von \\(${s.a}\\) wechseln ${prz(p)} zu \\(${s.b}\\), von \\(${s.b}\\) wechseln ${prz(q)} zu \\(${s.a}\\).`, schritte: [
        ...sMatrix(s, M),
        sSchritt('x', 'Nächster Schritt', M, x0, [`${s.a}_1`, `${s.b}_1`], { frage: `Anfangs gilt \\(\\vec{x}_0 = ${vek(x0)}\\). Berechne die Verteilung nach einem Schritt.` }),
      ] });
    }
    const x0 = wahl([[600, 400], [300, 700], [500, 500], [800, 200], [200, 300]]);
    return folge({ text: `Das Diagramm zeigt, mit welchen Anteilen zwischen \\(${s.a}\\) (${s.lang[0]}) und \\(${s.b}\\) (${s.lang[1]}) pro ${s.takt} gewechselt wird.`, grafik: diagramm(s, p, q), schritte: [
      ...sMatrix(s, M),
      sSchritt('x', 'Anzahlen', M, x0, [`${s.a}_1`, `${s.b}_1`], { frage: `Anfangs sind es ${x0[0]} bei \\(${s.a}\\) und ${x0[1]} bei \\(${s.b}\\). Wie viele sind es im Mittel nach einem Schritt?` }),
    ] });
  },

  schritte(stufe) {
    const s = wahl(SZ), p = wahl([0.1, 0.2, 0.3, 0.4]), q = wahl([0.1, 0.2, 0.3, 0.5]);
    const M = [[r6(1 - p), q], [p, r6(1 - q)]];
    const namen = (k) => [`${s.a}_${k}`, `${s.b}_${k}`];
    const kopf = `${s.kopf} Die Übergangsmatrix ist \\(M = ${mat(M)}\\) (Reihenfolge \\(${s.a}\\), \\(${s.b}\\)).`;
    if (stufe === 'leicht') {
      const x0 = wahl([[1000, 0], [0, 1000], [500, 500], [800, 200]]), x1 = mal(M, x0);
      return folge({ text: `${kopf} Am Anfang sind es ${x0[0]} bei \\(${s.a}\\) und ${x0[1]} bei \\(${s.b}\\).`, schritte: [
        sSchritt('x1', 'Nach einem Schritt', M, x0, namen(1), { frage: 'Wie viele sind es im Mittel nach einem Schritt?' }),
        sSchritt('x2', 'Nach zwei Schritten', M, x1, namen(2), { frage: 'Und nach zwei Schritten? (zwei Nachkommastellen)' }),
      ] });
    }
    const x0 = wahl([[0.5, 0.5], [0.6, 0.4], [0.8, 0.2], [1, 0], [0.3, 0.7]]), x1 = mal(M, x0), x2 = mal(M, x1);
    if (stufe === 'mittel') return folge({ text: kopf, tex: `\\vec{x}_0 = ${vek(x0)}`, schritte: [
      sSchritt('x1', 'Nach einem Schritt', M, x0, namen(1), { frage: 'Berechne \\(\\vec{x}_1 = M \\cdot \\vec{x}_0\\) (vier Nachkommastellen).' }),
      sSchritt('x2', 'Nach zwei Schritten', M, x1, namen(2), { frage: 'Berechne \\(\\vec{x}_2 = M \\cdot \\vec{x}_1\\) (vier Nachkommastellen).' }),
    ] });
    return folge({ text: `${kopf} Nach einem Schritt ist die Verteilung \\(\\vec{x}_1\\) bekannt.`, tex: `\\vec{x}_1 = ${vek(x1)}`, schritte: [
      zahl({ id: 'x0', titel: 'Rückwärts', frage: 'Wie war die Verteilung \\(\\vec{x}_0\\) davor?', felder: namen(0).map((n, i) => ({ label: `${n} =`, soll: x0[i] })), tol: TOL, tipps: ['Setze \\(\\vec{x}_0 = (a;\\ b)\\) mit \\(a + b = 1\\) in \\(M \\cdot \\vec{x}_0 = \\vec{x}_1\\) ein.', `Erste Zeile: \\(${zt(M[0][0])} \\cdot a + ${zt(M[0][1])} \\cdot (1 - a) = ${zt(x1[0])}\\)`], falsch: [[mal(M, x1), 'Das ist ein Schritt vorwärts. Gesucht ist die Verteilung davor.']], loesung: `\\(${zt(M[0][0])}a + ${zt(M[0][1])}(1-a) = ${zt(x1[0])} \\Rightarrow a = ${zt(x0[0])},\\; b = ${zt(x0[1])}\\)` }),
      sSchritt('x2', 'Ein Schritt weiter', M, x1, namen(2), { frage: 'Berechne \\(\\vec{x}_2\\) (vier Nachkommastellen).' }),
    ] });
  },

  stabil(stufe) {
    const s = wahl(SZ);
    if (stufe === 'leicht') {
      const [p, q] = wahl([[0.1, 0.3], [0.2, 0.3], [0.1, 0.4], [0.2, 0.2], [0.3, 0.2], [0.4, 0.1]]);
      const M = [[r6(1 - p), q], [p, r6(1 - q)]];
      const st = [r6(q / (p + q)), r6(p / (p + q))];
      const ja = Math.random() < 0.5;
      const x = ja && Math.abs(st[0] * 100 - Math.round(st[0] * 100)) < 1e-6 ? st : wahl([[0.5, 0.5], [0.3, 0.7], [0.9, 0.1]].filter((v) => Math.abs(v[0] - st[0]) > 0.05));
      const y = mal(M, x), stabil = Math.abs(y[0] - x[0]) < 1e-9;
      return folge({ text: `${s.kopf} Die Übergangsmatrix ist \\(M = ${mat(M)}\\).`, tex: `\\vec{x} = ${vek(x)}`, schritte: [
        sSchritt('mx', 'Ein Schritt', M, x, [s.a, s.b], { frage: 'Berechne \\(M \\cdot \\vec{x}\\) (vier Nachkommastellen).' }),
        auswahlSchritt({ id: 'st', titel: 'Stabil?', frage: 'Ist \\(\\vec{x}\\) eine stabile (stationäre) Verteilung?', optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: stabil ? 'ja' : 'nein', tipps: ['Stabil heißt: Nach einem Schritt ändert sich nichts.', 'Vergleiche \\(M \\cdot \\vec{x}\\) mit \\(\\vec{x}\\).'], loesung: stabil ? '\\(M\\vec{x} = \\vec{x}\\), also stabil.' : '\\(M\\vec{x} \\neq \\vec{x}\\), also nicht stabil.' }),
      ] });
    }
    if (stufe === 'mittel') {
      const p = wahl([0.1, 0.2, 0.3, 0.4]), q = wahl([0.1, 0.2, 0.3, 0.5]);
      const M = [[r6(1 - p), q], [p, r6(1 - q)]];
      const st = q / (p + q);
      return folge({ text: `${s.kopf} Die Übergangsmatrix ist \\(M = ${mat(M)}\\).`, schritte: [
        zahl({ id: 'g', titel: 'Gleichgewicht ansetzen', frage: `Im Gleichgewicht gilt \\(M\\vec{x} = \\vec{x}\\) mit \\(\\vec{x} = (a;\\ b)\\). Aus der ersten Zeile folgt \\(${zt(p)}\\,a = ${zt(q)}\\,b\\). Wie groß ist \\(a : b\\)? (Bruch oder zwei Nachkommastellen)`, felder: [{ label: 'a : b =', soll: q / p }], falsch: [[p / q, 'Das Verhältnis ist umgekehrt.'], [1, 'Im Gleichgewicht müssen die Anteile nicht gleich groß sein.']], tipps: ['Teile beide Seiten durch \\(b\\) und durch den Faktor vor \\(a\\).', `\\(a = \\frac{${zt(q)}}{${zt(p)}} \\cdot b\\)`], loesung: `\\(a : b = ${zt(q)} : ${zt(p)}\\)` }),
        zahl({ id: 's', titel: 'Stabile Verteilung', frage: 'Bestimme mit \\(a + b = 1\\) die stabile Verteilung (vier Nachkommastellen).', felder: [{ label: 'a =', soll: st }, { label: 'b =', soll: 1 - st }], tol: TOL, falsch: [[[1 - st, st], 'Die beiden Anteile sind vertauscht.'], [[0.5, 0.5], 'Im Gleichgewicht müssen die Anteile nicht gleich groß sein.']], tipps: ['Setze \\(b = 1 - a\\) in die Gleichung ein.', `\\(a = \\frac{${zt(q)}}{${zt(p)} + ${zt(q)}}\\)`], loesung: `\\(a = \\frac{${zt(q)}}{${zt(r6(p + q))}} \\approx ${zt(st)},\\quad b \\approx ${zt(1 - st)}\\)` }),
      ] });
    }
    const [p, a, q] = wahl([[0.2, 0.6, 0.3], [0.1, 0.75, 0.3], [0.1, 0.8, 0.4], [0.3, 0.4, 0.2], [0.2, 0.75, 0.6], [0.15, 0.8, 0.6], [0.4, 0.6, 0.6], [0.3, 0.25, 0.1]]);
    const N = wahl([400, 1000, 2000, 6000]);
    return folge({ text: `${s.kopf} Von \\(${s.a}\\) wechseln pro ${s.takt} ${prz(p)} zu \\(${s.b}\\). Auf lange Sicht stellt sich ein, dass ${prz(a)} bei \\(${s.a}\\) sind.`, schritte: [
      zahl({ id: 'q', titel: 'Unbekannte Wechselquote', frage: `Welcher Anteil wechselt jedes Mal von \\(${s.b}\\) zu \\(${s.a}\\)? (als Dezimalzahl oder in Prozent)`, felder: [{ label: 'q =', soll: q }], tol: TOL, prozent: true, tipps: ['In der stabilen Verteilung wechseln in beide Richtungen gleich viele.', `\\(${zt(a)} \\cdot ${zt(p)} = ${zt(r6(1 - a))} \\cdot q\\)`], falsch: [[p * (1 - a) / a, 'Die Anteile sind vertauscht: Der Anteil bei \\(' + s.a + '\\) gehört zu \\(p\\).']], loesung: `\\(q = \\frac{${zt(a)} \\cdot ${zt(p)}}{${zt(r6(1 - a))}} = ${zt(q)}\\)` }),
      zahl({ id: 'n', titel: 'Wechsel im Gleichgewicht', frage: `Insgesamt sind es ${N}. Wie viele wechseln im Gleichgewicht pro ${s.takt} von \\(${s.a}\\) nach \\(${s.b}\\)?`, felder: [{ label: '\\text{Anzahl} =', soll: r6(N * a * p) }], tol: 0.0051, tipps: [`Zuerst: Wie viele sind bei \\(${s.a}\\)?`, `\\(${N} \\cdot ${zt(a)}\\), davon der Anteil \\(${zt(p)}\\).`], falsch: [[N * p, 'Nur die, die gerade bei der ersten Wahl sind, können von dort wechseln.']], loesung: `\\(${N} \\cdot ${zt(a)} \\cdot ${zt(p)} = ${zt(r6(N * a * p))}\\)` }),
    ] });
  },
};

export const arten = [
  { id: 'matrix', titel: 'Übergangsmatrix aufstellen' },
  { id: 'schritte', titel: 'Verteilung nach Schritten' },
  { id: 'stabil', titel: 'Stabile Verteilung' },
];
export function neueAufgabe(stufe, art) {
  return (ART[art] || ART[wahl(Object.keys(ART))])(stufe);
}
