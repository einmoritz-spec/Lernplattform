// Trainer: Wurzel- und Logarithmusfunktionen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { z, fak, folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Wurzel- und Logarithmusfunktionen';
export const stufen = ['leicht', 'mittel', 'schwer'];

export const arten = [
  { id: 'wurzel', titel: 'Wurzelfunktionen' },
  { id: 'log', titel: 'Logarithmusfunktionen' },
];

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const zufallLog = stufe === 'leicht' ? Math.random() < 0.3 : Math.random() < 0.55;
  const log = art === 'log' ? true : art === 'wurzel' ? false : zufallLog;
  const c = zufall(-3, 3);
  const a = wahl(stufe === 'leicht' ? [1, 2] : [1, 2, -1, 3, 0.5]);
  const b = wahl([2, 10, Math.E]);
  const lg = (x) => (b === Math.E ? Math.log(x) : Math.log(x) / Math.log(b));
  const bTex = b === Math.E ? '\\ln' : b === 10 ? '\\lg' : '\\log_2';
  // d so wählen, dass eine Nullstelle mit „schöner“ Lage existiert
  let d, nst;
  if (log) { const k = wahl(b === 2 ? [1, 2, 3, -1] : [1, 2, -1]); d = -a * k; nst = c + b ** k; }
  else { const r = wahl([1, 2, 3]); d = -a * r; nst = c + r * r; if (a < 0) { d = Math.abs(a) * r; } }
  if (stufe === 'leicht' && Math.random() < 0.4) { d = 0; nst = log ? c + 1 : c; }
  const f = log ? (x) => (x > c ? a * lg(x - c) + d : NaN) : (x) => (x >= c ? a * Math.sqrt(x - c) + d : NaN);
  const innen = c === 0 ? 'x' : `x ${c > 0 ? '-' : '+'} ${Math.abs(c)}`;
  const tex = `f(x) = ${fak(a)}${a !== 1 && a !== -1 ? '\\cdot ' : ''}${log ? `${bTex}\\left(${innen}\\right)` : `\\sqrt{${innen}}`}${d ? (d > 0 ? ` + ${z(d)}` : ` - ${z(-d)}`) : ''}`;
  const DEF = [
    { id: 'ge', text: `\\(x \\ge ${c}\\)` }, { id: 'gt', text: `\\(x > ${c}\\)` },
    { id: 'le', text: `\\(x \\le ${c}\\)` }, { id: 'R', text: '\\(x \\in \\mathbb{R}\\)' },
  ];
  const sch = [
    auswahlSchritt({ id: 'def', titel: 'Definitionsbereich', frage: 'Für welche \\(x\\) ist \\(f\\) definiert?', optionen: DEF, soll: log ? 'gt' : 'ge',
      tipps: [log ? 'Der Logarithmus ist nur für positive Zahlen definiert: \\(x - c > 0\\).' : 'Unter der Wurzel darf nichts Negatives stehen: \\(x - c \\ge 0\\).', `Was in der Klammer steht, ist \\(${innen}\\). Setze es ${log ? '> 0' : '≥ 0'} und löse nach \\(x\\).`],
      hinweise: { [log ? 'ge' : 'gt']: log ? '\\(\\log(0)\\) gibt es nicht – die Grenze selbst gehört nicht dazu.' : '\\(\\sqrt{0} = 0\\) ist erlaubt – die Grenze gehört dazu.', le: 'Andersherum: Das Argument muss größer werden, nicht kleiner.', R: log ? 'Negative Zahlen und 0 darf man nicht logarithmieren.' : 'Aus negativen Zahlen kann man keine (reelle) Wurzel ziehen.' },
      loesung: `\\(D = \\{x \\mid x ${log ? '>' : '\\ge'} ${c}\\}\\)` }),
  ];
  if (log) sch.push(zahlSchritt({ id: 'asym', titel: 'Senkrechte Asymptote', frage: 'Bei welcher Stelle hat der Graph eine senkrechte Asymptote?', felder: [{ label: 'x =', soll: c }],
    tipps: ['Dort, wo das Argument des Logarithmus null wird.', `\\(${innen} = 0\\) lösen.`], falsch: c ? [{ werte: [-c], hinweis: `Vorzeichen: \\(${innen} = 0\\) ergibt \\(x = ${c}\\).` }, ...(d !== c && d !== -c ? [{ werte: [d], hinweis: 'Die Zahl am Ende verschiebt nach oben/unten – die senkrechte Asymptote hängt nur vom Argument ab.' }] : [])] : [], loesung: `\\(x = ${c}\\)` }));
  else sch.push(zahlSchritt({ id: 'start', titel: 'Randpunkt', frage: 'In welchem Punkt beginnt der Graph?', felder: [{ label: 'x =', soll: c }, { label: 'y =', soll: d }],
    tipps: ['Wo das Argument der Wurzel null ist, ist die Wurzel null.', `\\(${innen} = 0\\) ergibt \\(x\\); dann ist \\(y\\) nur noch die Zahl am Ende.`], falsch: c ? [{ werte: [-c, d], hinweis: `Vorzeichen: \\(${innen} = 0\\) ergibt \\(x = ${c}\\).` }] : [], loesung: `\\(R(${c} \\mid ${z(d)})\\)` }));
  const hatNst = Number.isFinite(f(nst)) && Math.abs(f(nst)) < 1e-9;
  if (hatNst) sch.push(zahlSchritt({ id: 'nst', titel: 'Nullstelle', frage: 'Berechne die Nullstelle.', felder: [{ label: 'x_0 =', soll: nst }], tol: 0.006,
    tipps: [`\\(f(x) = 0\\) setzen und ${log ? 'mit der Umkehrung (Potenz) auflösen' : 'quadrieren'}.`, log ? `Erst \\(${bTex}(${innen})\\) allein stellen, dann \\(${b === Math.E ? '\\mathrm{e}' : b}^{\\ldots}\\) auf beiden Seiten.` : `Erst \\(\\sqrt{${innen}}\\) allein stellen, dann quadrieren und nach \\(x\\) auflösen.`],
    falsch: [{ werte: [nst - c], hinweis: `Fast – vergiss am Ende das \\(${c > 0 ? '+' : '−'} ${Math.abs(c)}\\) aus der Klammer nicht.` }].filter(() => c !== 0),
    loesung: `\\(x_0 = ${z(+nst.toFixed(3))}\\)` }));
  if (stufe !== 'leicht') {
    const x1 = log ? c + wahl(b === 2 ? [2, 4, 8] : b === 10 ? [10, 100] : [1, Math.E ** 2]) : c + wahl([4, 9, 16]);
    const yRichtig = f(x1);
    const liegt = Math.random() < 0.5;
    const yP = liegt ? yRichtig : yRichtig + wahl([1, -1, 2]);
    sch.push(auswahlSchritt({ id: 'probe', titel: 'Punktprobe', frage: `Liegt \\(P(${z(+x1.toFixed(3))} \\mid ${z(+yP.toFixed(3))})\\) auf dem Graphen?`,
      optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: liegt ? 'ja' : 'nein',
      tipps: [`Berechne \\(f(${z(+x1.toFixed(3))})\\) und vergleiche.`, 'Stimmt der berechnete Wert mit der y-Koordinate von \\(P\\) überein, liegt \\(P\\) auf dem Graphen.'], loesung: `\\(f(${z(+x1.toFixed(3))}) = ${z(+yRichtig.toFixed(3))}\\) – ${liegt ? 'P liegt auf dem Graphen' : 'P liegt nicht auf dem Graphen'}.` }));
  }
  return folge({ text: `Untersuche die ${log ? 'Logarithmus' : 'Wurzel'}funktion.`, tex,
    grafik: { funktionen: [], einheiten: { x: 12, y: 10 }, mitte: { x: c + 4, y: d } }, schritte: sch,
    grafikNach: (sid) => (sid === 'def' ? { funktionen: [{ f, farbe: FARBEN[0] }, ...(log ? [] : [])] } : null) });
}
