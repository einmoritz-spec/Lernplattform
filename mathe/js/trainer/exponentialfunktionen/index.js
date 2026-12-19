// Trainer: Exponentialfunktionen f(x) = c·aˣ (+ d)

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, dezTex } from '../gemeinsam.js';
import { z, fakMal, folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Exponentialfunktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const VERLAUF = [
  { id: 'wachsend', text: 'streng monoton wachsend' },
  { id: 'fallend', text: 'streng monoton fallend' },
  { id: 'konstant', text: 'konstant' },
];

export const arten = [
  { id: 'eigenschaften', titel: 'Eigenschaften am Term ablesen' },
  { id: 'aufstellen', titel: 'Funktionsterm aufstellen' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'eigenschaften') return eigenschaften(stufe);
  if (art === 'aufstellen') return aufstellen(stufe === 'leicht' ? 'mittel' : stufe);
  if (art === 'mix') return Math.random() < 0.5 ? eigenschaften(stufe) : aufstellen(stufe === 'leicht' ? 'mittel' : stufe);
  return (stufe === 'leicht' || Math.random() < 0.5) ? eigenschaften(stufe) : aufstellen(stufe);
}

// Term gegeben: Eigenschaften bestimmen
function eigenschaften(stufe) {
  const a = wahl(stufe === 'leicht' ? [2, 3, 4, 5, 10, 0.5] : [2, 3, 1.5, 0.5, 0.8, 4]);
  const c = wahl(stufe === 'leicht' ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 5, -1, -2]);
  const d = stufe === 'schwer' ? wahl([-3, -2, -1, 1, 2, 4]) : 0;
  const f = (x) => c * a ** x + d;
  const tex = `f(x) = ${fakMal(c)}${z(a)}^{x}${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}`;
  const wachsend = (a > 1) === (c > 0);
  const sch = [
    zahlSchritt({ id: 'y', titel: 'Schnittpunkt mit der y-Achse', frage: 'Berechne \\(f(0)\\).', felder: [{ label: 'f(0) =', soll: c + d }],
      tipps: ['\\(a^0 = 1\\) für jede Basis.', `\\(f(0) = ${z(c)} \\cdot ${z(a)}^{0}${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}\\)`],
      falsch: [
        ...(d ? [{ werte: [c], hinweis: `Die Verschiebung \\(${d > 0 ? `+ ${d}` : `- ${-d}`}\\) gehört auch dazu.` }, { werte: [d], hinweis: '\\(a^0\\) ist 1, nicht 0 – der Faktor \\(c\\) bleibt stehen.' }] : [{ werte: [0], hinweis: '\\(a^0\\) ist 1, nicht 0.' }]),
        ...(a !== 1 ? [{ werte: [c * a + d], hinweis: '\\(a^0 = 1\\), nicht \\(a\\).' }] : []),
      ], loesung: `\\(f(0) = ${z(c)} \\cdot 1${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''} = ${z(c + d)} \\Rightarrow S_y(0 \\mid ${z(c + d)})\\)` }),
    auswahlSchritt({ id: 'mono', titel: 'Monotonie', frage: 'Wie verläuft der Graph?', optionen: VERLAUF, soll: wachsend ? 'wachsend' : 'fallend',
      tipps: [`Basis \\(a = ${z(a)}\\) ist ${a > 1 ? 'größer' : 'kleiner'} als 1${c < 0 ? ', aber der Vorfaktor ist negativ (Spiegelung an der x-Achse)' : ''}.`, 'Setze zwei Werte ein, z. B. \\(f(0)\\) und \\(f(1)\\), und vergleiche.'],
      hinweise: { konstant: 'Konstant wäre der Graph nur bei der Basis \\(a = 1\\).', [wachsend ? 'fallend' : 'wachsend']: c < 0 ? 'Der negative Vorfaktor spiegelt den Graphen an der x-Achse – das kehrt die Richtung um.' : `Bei \\(a ${a > 1 ? '> 1' : '< 1'}\\) wird \\(a^x\\) mit wachsendem \\(x\\) ${a > 1 ? 'größer' : 'kleiner'}.` },
      loesung: `${wachsend ? 'wachsend' : 'fallend'}: \\(a ${a > 1 ? '>' : '<'} 1\\)${c < 0 ? ' und \\(c < 0\\) kehrt das um' : ''}` }),
    zahlSchritt({ id: 'asym', titel: 'Waagerechte Asymptote', frage: 'Der Graph nähert sich einer waagerechten Geraden \\(y = k\\). Bestimme \\(k\\).', felder: [{ label: 'k =', soll: d }],
      tipps: ['\\(a^x\\) geht auf einer Seite gegen 0 – übrig bleibt die Verschiebung.', `Setze ein sehr ${a > 1 ? 'kleines' : 'großes'} \\(x\\) ein: \\(${z(c)} \\cdot ${z(a)}^{x}\\) ist dann fast 0.`],
      falsch: [...(c !== d ? [{ werte: [c], hinweis: 'Der Faktor \\(c\\) streckt den Graphen nur – die Asymptote verschiebt sich mit dem Summanden am Ende.' }] : []), ...(d ? [{ werte: [0], hinweis: `Ohne Verschiebung wäre es \\(y = 0\\) – hier wird alles um \\(${d}\\) verschoben.` }] : [])],
      loesung: `\\(y = ${z(d)}\\)` }),
  ];
  const x1 = zufall(2, 3);
  sch.push(zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(f(${x1})\\) und \\(f(-1)\\).`,
    felder: [{ label: `f(${x1}) =`, soll: f(x1) }, { label: 'f(-1) =', soll: f(-1) }], tol: 0.006,
    tipps: [`\\(${z(a)}^{-1} = \\frac{1}{${z(a)}}\\)`, `Erst die Potenz, dann mal \\(${z(c)}\\): \\(f(${x1}) = ${z(c)} \\cdot ${z(a)}^{${x1}}${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}\\)`],
    falsch: [{ werte: [f(x1), -c * a + d], hinweis: 'Ein negativer Exponent macht nichts negativ: \\(a^{-1} = \\frac{1}{a}\\).' }, ...(c !== 1 ? [{ werte: [(c * a) ** x1 + d, f(-1)], hinweis: `Erst die Potenz \\(${z(a)}^{${x1}}\\), dann mal \\(${z(c)}\\) – nicht \\((${z(c)} \\cdot ${z(a)})^{${x1}}\\).` }] : [])],
    loesung: `\\(f(${x1}) = ${dezTex(f(x1), 3)},\\quad f(-1) = ${dezTex(f(-1), 3)}\\)` }));
  if (stufe !== 'leicht' && d === 0 && c > 0) {
    const verd = a > 1;
    const t = Math.log(verd ? 2 : 0.5) / Math.log(a);
    sch.push(zahlSchritt({ id: 'zeit', titel: verd ? 'Verdopplung' : 'Halbierung',
      frage: `Um wie viel muss \\(x\\) wachsen, damit sich der Funktionswert ${verd ? 'verdoppelt' : 'halbiert'}? (auf zwei Nachkommastellen)`,
      felder: [{ label: '\\Delta x \\approx', soll: t }], tol: 0.011,
      tipps: [`\\(${z(a)}^{\\Delta x} = ${verd ? 2 : '0{,}5'}\\)`, `\\(\\Delta x = \\dfrac{\\ln(${verd ? 2 : '0{,}5'})}{\\ln(${z(a)})}\\)`],
      loesung: `\\(\\Delta x = \\dfrac{\\ln(${verd ? 2 : '0{,}5'})}{\\ln(${z(a)})} \\approx ${dezTex(t, 2)}\\)` }));
  }
  return folge({ text: 'Untersuche die Exponentialfunktion.', tex, grafik: { funktionen: [], einheiten: { x: 10, y: 9 }, mitte: { x: 0, y: d + 1 } }, schritte: sch,
    grafikNach: (sid) => (sid === 'mono' ? { funktionen: [{ f, farbe: FARBEN[0] }, ...(d ? [] : [])] } : sid === 'asym' ? { funktionen: [{ f, farbe: FARBEN[0] }, { f: () => d, farbe: '#94a3b8', gestrichelt: true }] } : null) });
}

// Punkte gegeben: Gleichung aufstellen
function aufstellen(stufe) {
  const a = wahl([2, 3, 1.5, 0.5, 0.25, 4]);
  const c = wahl([1, 2, 3, 4, 0.5]);
  const f = (x) => c * a ** x;
  let x1, x2;
  if (stufe === 'mittel') { x1 = 0; x2 = wahl([1, 2]); } else { x1 = wahl([-1, 1]); x2 = x1 + wahl([2, 3]); }
  const P = { x: x1, y: f(x1) }, Q = { x: x2, y: f(x2) };
  const tex = `P(${z(P.x)} \\mid ${z(P.y)}),\\quad Q(${z(Q.x)} \\mid ${z(Q.y)})`;
  const sch = [
    zahlSchritt({ id: 'a', titel: 'Wachstumsfaktor', frage: `Ansatz \\(f(x) = c \\cdot a^x\\). Teile die beiden Gleichungen durcheinander und bestimme \\(a\\).`,
      felder: [{ label: 'a =', soll: a }],
      tipps: [`\\(\\dfrac{f(${x2})}{f(${x1})} = a^{${x2 - x1}} = \\dfrac{${z(Q.y)}}{${z(P.y)}}\\)`, `Dann die ${x2 - x1 === 1 ? '' : `${x2 - x1}. `}Wurzel ziehen.`],
      falsch: [...(x2 - x1 > 1 ? [{ werte: [Q.y / P.y], hinweis: `Das ist \\(a^{${x2 - x1}}\\) – jetzt noch die ${x2 - x1}. Wurzel ziehen.` }] : []), { werte: [Q.y - P.y], hinweis: 'Bei Exponentialfunktionen werden die Funktionswerte geteilt, nicht abgezogen.' }],
      loesung: `\\(a^{${x2 - x1}} = ${z(Q.y / P.y)} \\Rightarrow a = ${z(a)}\\)` }),
    zahlSchritt({ id: 'c', titel: 'Anfangswert', frage: 'Bestimme \\(c\\).', felder: [{ label: 'c =', soll: c }],
      tipps: [x1 === 0 ? 'Bei \\(x = 0\\) ist \\(f(0) = c\\).' : `\\(${z(P.y)} = c \\cdot ${z(a)}^{${x1}}\\) nach \\(c\\) auflösen.`, ...(x1 === 0 ? [] : [`Durch \\(${z(a)}^{${x1}} = ${z(a ** x1)}\\) teilen.`])],
      falsch: x1 === 0 ? [] : [{ werte: [P.y], hinweis: `\\(P\\) liegt bei \\(x = ${x1}\\), nicht bei 0 – \\(c\\) ist der Wert bei \\(x = 0\\).` }, { werte: [P.y * a ** x1], hinweis: `Beim Auflösen durch \\(${z(a)}^{${x1}}\\) teilen, nicht damit malnehmen.` }],
      loesung: `\\(c = ${z(c)}\\)` }),
    termSchritt({ id: 'term', titel: 'Funktionsgleichung', frage: 'Gib die Funktionsgleichung an.', f, xs: stellen(-2, 3), plain: `${c}*${a}^x`,
      tipps: ['\\(f(x) = c \\cdot a^x\\)', `Setze die gefundenen Werte ein: \\(c = ${z(c)}\\), \\(a = ${z(a)}\\).`],
      falsch: [{ f: (x) => a * c ** x, hinweis: '\\(c\\) und \\(a\\) vertauscht: \\(c\\) steht vorne als Faktor, \\(a\\) ist die Basis.' }],
      loesung: `\\(f(x) = ${fakMal(c)}${z(a)}^{x}\\)` }),
  ];
  if (stufe === 'schwer') {
    const y = wahl([10, 20, 50, 100].filter((v) => Math.abs(Math.log(v / c) / Math.log(a)) < 12));
    const x = Math.log(y / c) / Math.log(a);
    sch.push(zahlSchritt({ id: 'x', titel: 'Stelle zu einem Wert', frage: `Für welches \\(x\\) gilt \\(f(x) = ${y}\\)? (zwei Nachkommastellen)`, felder: [{ label: 'x \\approx', soll: x }],
      tipps: [`\\(${z(a)}^x = ${z(y / c)}\\)`, 'Logarithmieren: \\(x = \\dfrac{\\ln(\\ldots)}{\\ln(a)}\\)'], loesung: `\\(x = \\dfrac{\\ln(${z(y / c)})}{\\ln(${z(a)})} \\approx ${dezTex(x, 2)}\\)` }));
  }
  return folge({ text: 'Der Graph einer Exponentialfunktion \\(f(x) = c \\cdot a^x\\) verläuft durch die Punkte', tex,
    grafik: { funktionen: [], punkte: [{ ...P, farbe: '#0f172a', label: 'P' }, { ...Q, farbe: '#0f172a', label: 'Q' }], einheiten: { x: 10, y: Math.max(8, Math.abs(Q.y - P.y) * 1.6) }, mitte: { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 } },
    schritte: sch, grafikNach: (sid) => (sid === 'term' ? { funktionen: [{ f, farbe: FARBEN[0] }] } : null) });
}
