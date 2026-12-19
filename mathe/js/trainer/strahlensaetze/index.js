// Trainer: Strahlensätze

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlWert, dezTex, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Strahlensätze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const d = (v) => String(+v.toFixed(2)).replace('.', ',');
const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.011; };

function figur(stufe) {
  const a = zufall(2, 6), k = wahl([1.5, 2, 2.5, 3]), c = zufall(2, 7), p = zufall(2, 5);
  const L = { SA: a, SB: a * k, SAs: c, SBs: c * k, AAs: p, BBs: p * k, AB: a * (k - 1), AsBs: c * (k - 1) };
  let gegeben, gesucht, satzTipp, formel;
  if (stufe === 'leicht') { gegeben = ['SA', 'SB', 'SAs']; gesucht = 'SBs'; satzTipp = '1. Strahlensatz: \\(\\frac{SB\'}{SA\'} = \\frac{SB}{SA}\\)'; formel = `SB' = ${a * k} \\cdot \\frac{${c}}{${a}}`.replace(`${a * k}`, d(a * k)); }
  else if (stufe === 'mittel') { gegeben = ['SA', 'SB', 'AAs']; gesucht = 'BBs'; satzTipp = '2. Strahlensatz: \\(\\frac{BB\'}{AA\'} = \\frac{SB}{SA}\\)'; formel = `BB' = ${p} \\cdot \\frac{${d(a * k)}}{${a}}`; }
  else { gegeben = ['SA', 'AB', 'SAs']; gesucht = 'AsBs'; satzTipp = '1. Strahlensatz mit Abschnitten: \\(\\frac{A\'B\'}{SA\'} = \\frac{AB}{SA}\\)'; formel = `A'B' = ${c} \\cdot \\frac{${d(a * (k - 1))}}{${a}}`; }
  const NAME = { SA: 'SA', SB: 'SB', SAs: "SA'", SBs: "SB'", AAs: "AA'", BBs: "BB'", AB: 'AB', AsBs: "A'B'" };

  // Zeichnung: Strahlen von S, Längen maßstäblich zu den Zahlen
  const r1 = [Math.cos(0.38), Math.sin(0.38)], r2 = [Math.cos(-0.32), Math.sin(-0.32)];
  const f = 9 / Math.max(a * k, c * k);
  const P = (r, l) => [r[0] * l * f, r[1] * l * f];
  const S = [0, 0], A = P(r1, a), Bp = P(r1, a * k), As = P(r2, c), Bs = P(r2, c * k);
  const ende1 = P(r1, a * k * 1.15), ende2 = P(r2, c * k * 1.15);
  const mitte = (u, v, dy = 0.5) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2 + dy];
  const auf = (u, v, t, dy) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t + dy];
  const pos = { SA: mitte(S, A), SB: auf(S, Bp, 0.8, 0.75), SAs: mitte(S, As, -0.55), SBs: auf(S, Bs, 0.8, -0.8), AAs: [A[0] + 0.55, (A[1] + As[1]) / 2], BBs: [Bp[0] + 0.6, (Bp[1] + Bs[1]) / 2], AB: mitte(A, Bp), AsBs: mitte(As, Bs, -0.55) };
  const gez = new Set();
  const bild = () => ({
    raster: false, funktionen: [],
    polygone: [
      { punkte: [S, ende1], farbe: '#475569', fuellen: false, breite: 1.8 },
      { punkte: [S, ende2], farbe: '#475569', fuellen: false, breite: 1.8 },
      { punkte: [A, As], farbe: FARBEN[0], fuellen: false, breite: 2.4 },
      { punkte: [Bp, Bs], farbe: FARBEN[0], fuellen: false, breite: 2.4 },
    ],
    texte: [
      ...[['S', S, -0.5, 0], ['A', A, 0, 0.55], ['B', Bp, 0, 0.6], ["A'", As, 0, -0.6], ["B'", Bs, 0, -0.6]].map(([t, q, dx, dy]) => ({ x: q[0] + dx, y: q[1] + dy, text: t, farbe: '#0f172a', size: 14 })),
      ...gegeben.map((g) => ({ x: pos[g][0], y: pos[g][1], text: `${NAME[g]} = ${d(L[g])}`, farbe: FARBEN[0], size: 13 })),
      { x: pos[gesucht][0], y: pos[gesucht][1], text: gez.has('x') ? `${NAME[gesucht]} = ${d(L[gesucht])}` : `${NAME[gesucht]} = ?`, farbe: FARBEN[1], size: 13 },
    ],
    punkte: [S, A, Bp, As, Bs].map((q) => ({ x: q[0], y: q[1], farbe: '#0f172a', r: 3.5 })),
  });

  const fertig = [];
  const S2 = {
    satz: () => ({
      id: 'satz', titel: 'Welcher Ansatz?', _soll: 'r',
      frage: 'Welches Verhältnis passt? (Die Geraden \\(AA\'\\) und \\(BB\'\\) sind parallel.)',
      eingabe: { art: 'auswahl', optionen: mischen([
        { id: 'r', text: stufe === 'leicht' ? "\\(\\frac{SB'}{SA'} = \\frac{SB}{SA}\\)" : stufe === 'mittel' ? "\\(\\frac{BB'}{AA'} = \\frac{SB}{SA}\\)" : "\\(\\frac{A'B'}{SA'} = \\frac{AB}{SA}\\)" },
        { id: 'f1', text: stufe === 'leicht' ? "\\(\\frac{SB'}{SA'} = \\frac{SA}{SB}\\)" : stufe === 'mittel' ? "\\(\\frac{BB'}{AA'} = \\frac{AB}{SA}\\)" : "\\(\\frac{A'B'}{SA'} = \\frac{SA}{AB}\\)" },
        { id: 'f2', text: stufe === 'leicht' ? "\\(\\frac{SB'}{SB} = \\frac{SA}{SA'}\\)" : stufe === 'mittel' ? "\\(\\frac{BB'}{SB} = \\frac{SA}{AA'}\\)" : "\\(\\frac{A'B'}{AB} = \\frac{SA}{SA'}\\)" },
      ]) },
      pruefe: (w) => (w === 'r' ? { ok: true, wert: w } : { ok: false, hinweis: stufe === 'mittel' ? 'Beim 2. Strahlensatz: Parallelenabschnitte verhalten sich wie die zugehörigen Strahlabschnitte ab \\(S\\).' : 'Gleiche Lage auf beiden Strahlen: Zähler zu Zähler, Nenner zu Nenner.' }),
      tipps: [satzTipp],
      loesung: satzTipp, loesungWert: 'r', zusammenfassung: () => satzTipp,
    }),
    x: () => ({
      id: 'x', titel: `Länge ${NAME[gesucht]}`, _antwort: { x: String(+L[gesucht].toFixed(4)).replace('.', ',') },
      frage: `Berechne \\(${NAME[gesucht]}\\) (in cm).`,
      eingabe: { art: 'felder', felder: [{ name: 'x', label: `${NAME[gesucht]} =`, nach: '\\text{ cm}', vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.x, L[gesucht])) return { ok: true };
        const falsch = stufe === 'schwer' ? c * k : stufe === 'leicht' ? (c * a) / (a * k) : (p * a) / (a * k);
        if (nahe(w.x, falsch)) return { ok: false, hinweis: stufe === 'schwer' ? "Das ist \\(SB'\\) – gesucht ist nur der Abschnitt \\(A'B'\\)." : 'Verhältnis umgedreht – das Ergebnis muss größer sein.' };
        return { ok: false, hinweis: 'Verhältnisgleichung nach der gesuchten Länge auflösen.' };
      },
      tipps: [`\\(${formel}\\)`],
      loesung: `\\(${formel} = ${dezTex(L[gesucht], 2)}\\text{ cm}\\)`, loesungWert: true, zusammenfassung: () => `\\(${NAME[gesucht]} = ${dezTex(L[gesucht], 2)}\\text{ cm}\\)`,
    }),
  };
  return {
    text: 'Die Geraden \\(AA\'\\) und \\(BB\'\\) sind parallel (Skizze nicht maßstäblich).', tex: gegeben.map((g) => `${NAME[g]} = ${d(L[g]).replace(',', '{,}')}\\,\\text{cm}`),
    grafik: { ...bild(), mitte: { x: 5, y: 0 }, einheiten: { x: 13, y: 11 } }, werte: { L, gesucht },
    nachSchritt: (sid) => { gez.add(sid); const x = bild(); return { texte: x.texte }; },
    naechster() { const id = ['satz', 'x'].find((q) => !fertig.includes(q)); if (!id) return null; fertig.push(id); return S2[id](); },
  };
}

// ---------- Sachaufgaben ----------
function sach(stufe) {
  const typ = wahl(stufe === 'leicht' ? ['schatten', 'schatten', 'stab'] : ['schatten', 'stab', 'fluss']);
  if (typ === 'schatten') {
    const g = wahl([1.6, 1.7, 1.8]), sg = wahl([1.2, 2, 2.4, 3]), k = wahl([5, 6, 8, 10, 12]);
    const sb = +(sg * k).toFixed(2), hb = +(g * k).toFixed(2);
    return folge({ text: `Ein ${d(g)} m großer Mensch wirft einen ${d(sg)} m langen Schatten. Zur selben Zeit ist der Schatten eines Baumes ${d(sb)} m lang.`, tex: null, schritte: [
      auswahlSchritt({ id: 'ans', titel: 'Ansatz', frage: 'Welche Verhältnisgleichung passt (h: Baumhöhe)?', optionen: mischen([{ id: 'r', text: `\\(\\frac{h}{${dezTex(g, 2)}} = \\frac{${dezTex(sb, 2)}}{${dezTex(sg, 2)}}\\)` }, { id: 'f1', text: `\\(\\frac{h}{${dezTex(g, 2)}} = \\frac{${dezTex(sg, 2)}}{${dezTex(sb, 2)}}\\)` }, { id: 'f2', text: `\\(\\frac{h}{${dezTex(sb, 2)}} = \\frac{${dezTex(sg, 2)}}{${dezTex(g, 2)}}\\)` }]), soll: 'r',
        tipps: ['Die Sonnenstrahlen sind parallel: Höhen verhalten sich wie die Schattenlängen.'], loesung: `\\(\\frac{h}{${dezTex(g, 2)}} = \\frac{${dezTex(sb, 2)}}{${dezTex(sg, 2)}}\\) (2. Strahlensatz)` }),
      zahlSchritt({ id: 'h', titel: 'Baumhöhe', frage: 'Wie hoch ist der Baum?', felder: [{ label: 'h =', soll: hb, nach: '\\text{ m}' }], tipps: [`\\(h = ${dezTex(g, 2)} \\cdot \\frac{${dezTex(sb, 2)}}{${dezTex(sg, 2)}}\\)`], loesung: `\\(h = ${dezTex(hb, 2)}\\text{ m}\\)`,
        falsch: [{ werte: [+(g * sg / sb).toFixed(4)], hinweis: 'Verhältnis umgedreht – der Baum muss größer sein als der Mensch.' }] }),
    ] });
  }
  if (typ === 'stab') {
    const arm = wahl([0.6, 0.65, 0.7]), stab = wahl([0.3, 0.35, 0.4]), weg = wahl([20, 30, 40, 50]);
    const h = +(stab * weg / arm).toFixed(2);
    return folge({ text: `Mit dem Försterdreieck wird eine Baumhöhe geschätzt: Ein Stab der Länge ${d(stab)} m wird mit ausgestrecktem Arm (${d(arm)} m vom Auge) senkrecht gehalten. Er deckt den Baum genau ab, wenn man ${weg} m vom Baum entfernt steht.`, tex: null, schritte: [
      auswahlSchritt({ id: 'ans', titel: 'Ansatz', frage: 'Welche Gleichung passt (h: Baumhöhe)?', optionen: mischen([{ id: 'r', text: `\\(\\frac{h}{${dezTex(stab, 2)}} = \\frac{${weg}}{${dezTex(arm, 2)}}\\)` }, { id: 'f1', text: `\\(\\frac{h}{${dezTex(arm, 2)}} = \\frac{${weg}}{${dezTex(stab, 2)}}\\)` }, { id: 'f2', text: `\\(\\frac{h}{${weg}} = \\frac{${dezTex(arm, 2)}}{${dezTex(stab, 2)}}\\)` }]), soll: 'r',
        tipps: ['Das Auge ist das Zentrum S. Stab und Baum sind parallel.', 'Höhe zu Höhe wie Entfernung zu Entfernung.'], loesung: `\\(\\frac{h}{${dezTex(stab, 2)}} = \\frac{${weg}}{${dezTex(arm, 2)}}\\)` }),
      zahlSchritt({ id: 'h', titel: 'Baumhöhe', frage: 'Wie hoch ist der Baum ungefähr? (zwei Nachkommastellen)', felder: [{ label: 'h \\approx', soll: h, nach: '\\text{ m}' }], tipps: [`\\(h = ${dezTex(stab, 2)} \\cdot \\frac{${weg}}{${dezTex(arm, 2)}}\\)`], loesung: `\\(h \\approx ${dezTex(h, 2)}\\text{ m}\\)` }),
    ] });
  }
  const a = wahl([4, 5, 6]), b = wahl([6, 8, 10]), c = wahl([10, 12, 15]);
  const x = +(b * c / a).toFixed(2);
  return folge({ text: `Um die Breite \\(x\\) eines Flusses zu bestimmen, wird am Ufer gemessen: Zwei parallele Peilstrecken sind ${a} m und ${c} m lang; die kürzere liegt ${b} m vom Peilpunkt S entfernt, die längere genau am gegenüberliegenden Ufer. Die Flussbreite ist der Abstand zwischen den beiden Parallelen.`, tex: null, schritte: [
    zahlSchritt({ id: 'ges', titel: 'Entfernung zur längeren Strecke', frage: 'Wie weit ist die längere Peilstrecke von S entfernt? (zwei Nachkommastellen)', felder: [{ label: 'e \\approx', soll: x, nach: '\\text{ m}' }], tipps: [`2. Strahlensatz: \\(\\frac{e}{${b}} = \\frac{${c}}{${a}}\\)`], loesung: `\\(e = ${b} \\cdot \\frac{${c}}{${a}} \\approx ${dezTex(x, 2)}\\text{ m}\\)` }),
    zahlSchritt({ id: 'x', titel: 'Flussbreite', frage: 'Wie breit ist der Fluss? (zwei Nachkommastellen)', felder: [{ label: 'x \\approx', soll: +(x - b).toFixed(2), nach: '\\text{ m}' }], tipps: ['Von der Gesamtentfernung den Abstand bis zur kürzeren Strecke abziehen.'], loesung: `\\(x = ${dezTex(x, 2)} - ${b} \\approx ${dezTex(x - b, 2)}\\text{ m}\\)` }),
  ] });
}

export const arten = [
  { id: 'erster', titel: '1. Strahlensatz' },
  { id: 'zweiter', titel: '2. Strahlensatz' },
  { id: 'abschnitte', titel: 'Abschnitte auf den Strahlen' },
  { id: 'sach', titel: 'Sachaufgaben (Schatten, Försterdreieck)' },
];
const ARTSTUFE = { erster: 'leicht', zweiter: 'mittel', abschnitte: 'schwer' };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'sach') return sach(stufe);
  return figur(ARTSTUFE[art] || stufe);
}
