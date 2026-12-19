// Trainer: Vektorrechnung im Raum (Klasse 10)

import { zufall, zahlWert, zahlGleich, dezTex, artZweig } from '../gemeinsam.js';

export const titel = 'Vektorrechnung';
export const stufen = ['leicht', 'mittel', 'schwer'];

const sub = (p, q) => p.map((v, i) => v - q[i]);
const skalar = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const kreuz = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const betrag = (u) => Math.sqrt(skalar(u, u));
const vecTex = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;
const pktTex = (n, p) => `${n}\\left(${p.join(' \\mid ')}\\right)`;
const wurzelTex = (q) => {
  // √q teilweise radizieren
  let a = 1, b = q;
  for (let k = Math.floor(Math.sqrt(q)); k > 1; k--) if (q % (k * k) === 0) { a = k; b = q / (k * k); break; }
  if (b === 1) return `${a}`;
  return `${a > 1 ? a : ''}\\sqrt{${b}} \\approx ${dezTex(Math.sqrt(q), 2)}`;
};
const halbTex = (v) => (Number.isInteger(v) ? `${v}` : dezTex(v, 1));

const vecFeld = (pre) => ({ art: 'felder', kompakt: true, felder: ['1', '2', '3'].map((i) => ({ name: `v${i}`, label: i === '1' ? pre : '', vorschau: false })) });
const liesVec = (w) => ['v1', 'v2', 'v3'].map((k) => zahlWert(w[k]));

function vecSchritt(id, titel, frage, soll, name, falsch) {
  return {
    id, titel, frage,
    eingabe: vecFeld(`\\vec{${name}} =`),
    pruefe: (w) => {
      const v = liesVec(w);
      if (v.some((x) => !Number.isFinite(x))) return { ok: false, hinweis: 'Alle drei Koordinaten eintragen.' };
      if (v.every((x, i) => Math.abs(x - soll[i]) < 1e-9)) return { ok: true };
      const f = falsch?.(v);
      if (f) return { ok: false, hinweis: f };
      const falschI = [0, 1, 2].filter((i) => Math.abs(v[i] - soll[i]) > 1e-9);
      const vz = falschI.every((i) => Math.abs(v[i] + soll[i]) < 1e-9);
      const wo = falschI.map((i) => `${i + 1}.`).join(' und ');
      return { ok: false, hinweis: `Die ${wo} Koordinate stimm${falschI.length === 1 ? 't' : 'en'} noch nicht${vz ? ' – das Vorzeichen ist falsch' : ''}.` };
    },
    loesung: `\\(\\vec{${name}} = ${vecTex(soll)}\\)`, loesungWert: true,
    zusammenfassung: () => `\\(\\vec{${name}} = ${vecTex(soll)}\\)`,
  };
}

export const arten = [
  { id: 'abstand', titel: 'Länge und Mittelpunkt' },
  { id: 'winkel', titel: 'Dreieck: Skalarprodukt und Winkel' },
  { id: 'flaeche', titel: 'Dreieck: Flächeninhalt' },
];
export function neueAufgabe(stufe, aart) {
  ({ stufe } = artZweig(aart, { abstand: 'leicht', winkel: 'mittel', flaeche: 'schwer' }, stufe));
  let A, B, C, AB, AC;
  for (;;) {
    A = [zufall(-4, 4), zufall(-4, 4), zufall(-3, 3)];
    B = [zufall(-4, 5), zufall(-4, 5), zufall(-3, 4)];
    C = [zufall(-4, 5), zufall(-4, 5), zufall(-3, 4)];
    AB = sub(B, A); AC = sub(C, A);
    if (betrag(AB) < 2 || betrag(AC) < 2) continue;
    if (kreuz(AB, AC).every((x) => x === 0)) continue;
    if (stufe !== 'leicht' && Math.abs(skalar(AB, AC)) > 40) continue;
    break;
  }
  const M = A.map((v, i) => (v + B[i]) / 2);
  const s = skalar(AB, AC), lAB = betrag(AB), lAC = betrag(AC);
  const winkel = (Math.acos(s / (lAB * lAC)) * 180) / Math.PI;
  const n = kreuz(AB, AC), flaeche = betrag(n) / 2;
  const fertig = [];

  const S = {
    AB: () => ({
      ...vecSchritt('AB', 'Verbindungsvektor', 'Berechne den Vektor von \\(A\\) nach \\(B\\).', AB, 'AB',
        (v) => (v.every((x, i) => x === -AB[i]) ? '„Spitze minus Fuß“: \\(\\vec{AB} = B - A\\).' : v.every((x, i) => x === A[i] + B[i]) ? 'Beim Verbindungsvektor wird subtrahiert, nicht addiert: \\(B - A\\).' : null)),
      tipps: ['\\(\\vec{AB} = \\vec{OB} - \\vec{OA}\\), koordinatenweise.', `\\(${B.map((b, i) => `${b} - ${A[i] < 0 ? `(${A[i]})` : A[i]}`).join(',\\quad ')}\\)`],
    }),
    AC: () => ({
      ...vecSchritt('AC', 'Zweiter Vektor', 'Berechne den Vektor von \\(A\\) nach \\(C\\).', AC, 'AC',
        (v) => (v.every((x, i) => x === -AC[i]) ? 'Spitze minus Fuß: \\(C - A\\).' : v.every((x, i) => x === A[i] + C[i]) ? 'Beim Verbindungsvektor wird subtrahiert, nicht addiert: \\(C - A\\).' : null)),
      tipps: ['\\(\\vec{AC} = C - A\\)', `\\(${C.map((c, i) => `${c} - ${A[i] < 0 ? `(${A[i]})` : A[i]}`).join(',\\quad ')}\\)`],
    }),
    laenge: () => ({
      id: 'laenge', titel: 'Länge',
      frage: 'Wie lang ist die Strecke \\(\\overline{AB}\\)?',
      eingabe: { art: 'felder', felder: [{ name: 'l', label: '|\\vec{AB}| =' }] },
      pruefe: (w) => {
        const v = zahlWert(w.l);
        if (Math.abs(v - lAB) < 0.006 || Math.abs(v * v - lAB * lAB) < 1e-6) return { ok: true };
        if (Math.abs(v - lAB * lAB) < 1e-6) return { ok: false, hinweis: 'Noch die Wurzel ziehen.' };
        return { ok: false, hinweis: '\\(|\\vec{v}| = \\sqrt{v_1^2 + v_2^2 + v_3^2}\\)' };
      },
      tipps: ['\\(|\\vec{v}| = \\sqrt{v_1^2 + v_2^2 + v_3^2}\\)', `\\(\\sqrt{${AB.map((x) => (x < 0 ? `(${x})^2` : `${x}^2`)).join(' + ')}}\\)`],
      loesung: `\\(|\\vec{AB}| = ${wurzelTex(lAB * lAB)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(|\\vec{AB}| = ${wurzelTex(Math.round(lAB * lAB))}\\)`,
    }),
    mitte: () => ({
      ...vecSchritt('mitte', 'Mittelpunkt', 'Bestimme den Mittelpunkt \\(M\\) der Strecke \\(\\overline{AB}\\) (Ortsvektor).', M, 'OM',
        (v) => (v.every((x, i) => Math.abs(x - AB[i] / 2) < 1e-9) ? 'Das ist der halbe Verbindungsvektor. Noch \\(A\\) dazu: \\(\\vec{OM} = \\vec{OA} + \\frac{1}{2}\\vec{AB}\\).' : null)),
      tipps: ['\\(M = \\frac{1}{2}(A + B)\\)', `Koordinatenweise: \\(\\frac{${A[0]} + ${B[0] < 0 ? `(${B[0]})` : B[0]}}{2}\\) usw.`],
      loesung: `\\(${pktTex('M', M.map(halbTex))}\\)`,
      zusammenfassung: () => `\\(${pktTex('M', M.map(halbTex))}\\)`,
    }),
    skalar: () => ({
      id: 'skalar', titel: 'Skalarprodukt',
      frage: 'Berechne \\(\\vec{AB} \\cdot \\vec{AC}\\).',
      eingabe: { art: 'felder', felder: [{ name: 's', label: '\\vec{AB} \\cdot \\vec{AC} =' }] },
      pruefe: (w) => {
        if (zahlGleich(w.s, s)) return { ok: true };
        if (zahlGleich(w.s, AB.reduce((t, x, i) => t + x + AC[i], 0))) return { ok: false, hinweis: 'Die Koordinaten werden paarweise multipliziert, nicht addiert.' };
        return { ok: false, hinweis: 'Koordinatenweise multiplizieren und alles addieren.' };
      },
      tipps: ['\\(a_1 b_1 + a_2 b_2 + a_3 b_3\\)', `\\(${AB.map((x, i) => `${x < 0 ? `(${x})` : x} \\cdot ${AC[i] < 0 ? `(${AC[i]})` : AC[i]}`).join(' + ')}\\)`],
      loesung: `\\(${AB.map((x, i) => `${x < 0 ? `(${x})` : x} \\cdot ${AC[i] < 0 ? `(${AC[i]})` : AC[i]}`).join(' + ')} = ${s}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(\\vec{AB} \\cdot \\vec{AC} = ${s}${s === 0 ? '\\ \\Rightarrow\\ \\text{orthogonal}' : ''}\\)`,
    }),
    winkel: () => ({
      id: 'winkel', titel: 'Winkel',
      frage: 'Wie groß ist der Winkel \\(\\alpha\\) bei \\(A\\) im Dreieck \\(ABC\\) (in Grad)?',
      eingabe: { art: 'felder', felder: [{ name: 'w', label: '\\alpha \\approx' }] },
      pruefe: (w) => {
        const v = zahlWert(w.w);
        if (Math.abs(v - winkel) <= 0.11) return { ok: true };
        if (Math.abs(v - (180 - winkel)) <= 0.11) return { ok: false, hinweis: 'Vorzeichen des Skalarprodukts beachten.' };
        if (Math.abs(v - (winkel * Math.PI) / 180) < 0.01) return { ok: false, hinweis: 'Das ist das Bogenmaß – der Taschenrechner muss auf DEG stehen.' };
        return { ok: false, hinweis: '\\(\\cos\\alpha = \\frac{\\vec{AB} \\cdot \\vec{AC}}{|\\vec{AB}| \\cdot |\\vec{AC}|}\\)' };
      },
      tipps: ['\\(\\cos\\alpha = \\frac{\\vec{AB} \\cdot \\vec{AC}}{|\\vec{AB}| \\cdot |\\vec{AC}|}\\)', `\\(|\\vec{AC}| = ${wurzelTex(Math.round(lAC * lAC))}\\)`],
      loesung: `\\(\\alpha \\approx ${dezTex(winkel, 1)}^\\circ\\)`, loesungWert: true,
      zusammenfassung: () => `\\(\\alpha \\approx ${dezTex(winkel, 1)}^\\circ\\)`,
    }),
    kreuz: () => ({
      ...vecSchritt('kreuz', 'Vektorprodukt', 'Berechne \\(\\vec{n} = \\vec{AB} \\times \\vec{AC}\\).', n, 'n',
        (v) => (v.every((x, i) => x === -n[i]) ? 'Reihenfolge vertauscht – das gibt den Gegenvektor.' : skalar(v, AB) === 0 && skalar(v, AC) === 0 ? 'Senkrecht ist er – aber nicht genau \\(\\vec{AB} \\times \\vec{AC}\\).' : null)),
      tipps: ['\\(\\begin{pmatrix} a_2b_3 - a_3b_2 \\\\ a_3b_1 - a_1b_3 \\\\ a_1b_2 - a_2b_1 \\end{pmatrix}\\)', 'Probe: \\(\\vec{n}\\) steht senkrecht auf beiden – Skalarprodukt 0.'],
    }),
    flaeche: () => ({
      id: 'flaeche', titel: 'Flächeninhalt',
      frage: 'Wie groß ist der Flächeninhalt des Dreiecks \\(ABC\\)?',
      eingabe: { art: 'felder', felder: [{ name: 'A', label: 'A \\approx' }] },
      pruefe: (w) => {
        const v = zahlWert(w.A);
        if (Math.abs(v - flaeche) < 0.011) return { ok: true };
        if (Math.abs(v - 2 * flaeche) < 0.011) return { ok: false, hinweis: 'Das ist das Parallelogramm – das Dreieck ist halb so groß.' };
        return { ok: false, hinweis: '\\(A = \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}|\\)' };
      },
      tipps: ['\\(A = \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}|\\)', `Erst die Länge von \\(\\vec{n} = ${vecTex(n)}\\) berechnen, dann halbieren.`],
      loesung: `\\(A \\approx ${dezTex(flaeche, 2)}\\)`, loesungWert: true, zusammenfassung: () => `\\(A \\approx ${dezTex(flaeche, 2)}\\)`,
    }),
  };

  // 3D-Bild: wächst mit den Schritten
  const gezeigt = new Set();
  const nKurz = n.map((x) => (x * 3) / Math.hypot(...n));
  const bild = () => [
    ...(gezeigt.has('flaeche') ? [{ art: 'dreieck', ecken: [A, B, C], farbe: '#7c3aed' }] : []),
    { art: 'punkt', p: A, farbe: '#0f172a', name: 'A' }, { art: 'punkt', p: B, farbe: '#0f172a', name: 'B' },
    ...(stufe === 'leicht' ? [] : [{ art: 'punkt', p: C, farbe: '#0f172a', name: 'C' }]),
    ...(gezeigt.has('AB') ? [{ art: 'vektor', von: A, v: AB, farbe: '#2563eb', name: 'AB' }] : []),
    ...(gezeigt.has('AC') ? [{ art: 'vektor', von: A, v: AC, farbe: '#e11d48', name: 'AC' }] : []),
    ...(gezeigt.has('mitte') ? [{ art: 'punkt', p: M, farbe: '#0d9488', name: 'M' }] : []),
    ...(gezeigt.has('kreuz') ? [{ art: 'vektor', von: A, v: nKurz, farbe: '#d97706', name: 'n' }] : []),
  ];

  const reihe = stufe === 'leicht' ? ['AB', 'laenge', 'mitte'] : stufe === 'mittel' ? ['AB', 'AC', 'laenge', 'skalar', 'winkel'] : ['AB', 'AC', 'skalar', 'winkel', 'kreuz', 'flaeche'];
  return {
    text: stufe === 'leicht' ? 'Gegeben sind zwei Punkte.' : 'Gegeben ist das Dreieck \\(ABC\\).',
    tex: [pktTex('A', A), pktTex('B', B), ...(stufe === 'leicht' ? [] : [pktTex('C', C)])],
    grafik: null, werte: { A, B, C, AB, AC, M, s, lAB, winkel, n, flaeche },
    raum: { objekte: bild() },
    nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
