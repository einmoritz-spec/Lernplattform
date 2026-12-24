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
  // schwer: oft gespiegelt, also sqrt(c − x) bzw. log(c − x): der Graph läuft nach links
  const s = stufe === 'schwer' && Math.random() < 0.6 ? -1 : 1;
  const b = wahl([2, 10, Math.E]);
  const lg = (x) => (b === Math.E ? Math.log(x) : Math.log(x) / Math.log(b));
  const bTex = b === Math.E ? '\\ln' : b === 10 ? '\\lg' : '\\log_2';
  // d so wählen, dass eine Nullstelle mit „schöner“ Lage existiert; u = Argument an der Nullstelle
  let d, u;
  if (log) { const k = wahl(b === 2 ? [1, 2, 3, -1] : [1, 2, -1]); d = -a * k; u = b ** k; }
  else { const r = wahl([1, 2, 3]); d = -a * r; u = r * r; }
  if (stufe === 'leicht' && Math.random() < 0.4) { d = 0; u = log ? 1 : 0; }
  const nst = c + s * u;
  const arg = (x) => s * (x - c);
  const f = log ? (x) => (arg(x) > 0 ? a * lg(arg(x)) + d : NaN) : (x) => (arg(x) >= 0 ? a * Math.sqrt(arg(x)) + d : NaN);
  const innen = s === 1 ? (c === 0 ? 'x' : `x ${c > 0 ? '-' : '+'} ${Math.abs(c)}`) : (c === 0 ? '-x' : `${c} - x`);
  const ende = d ? (d > 0 ? ` + ${z(d)}` : ` - ${z(-d)}`) : '';
  const tex = `f(x) = ${fak(a)}${a !== 1 && a !== -1 ? '\\cdot ' : ''}${log ? `${bTex}\\left(${innen}\\right)` : `\\sqrt{${innen}}`}${ende}`;
  const rel = s === 1 ? { echt: '>', gleich: '\\ge', gegen: '\\le' } : { echt: '<', gleich: '\\le', gegen: '\\ge' };
  const DEF = [
    { id: 'ge', text: `\\(x ${rel.gleich} ${c}\\)` }, { id: 'gt', text: `\\(x ${rel.echt} ${c}\\)` },
    { id: 'le', text: `\\(x ${rel.gegen} ${c}\\)` }, { id: 'R', text: '\\(x \\in \\mathbb{R}\\)' },
  ];
  const sch = [
    auswahlSchritt({ id: 'def', titel: 'Definitionsbereich', frage: 'Für welche \\(x\\) ist \\(f\\) definiert?', optionen: DEF, soll: log ? 'gt' : 'ge',
      tipps: [log ? 'Der Logarithmus ist nur für positive Zahlen definiert: Das Argument muss größer als 0 sein.' : 'Unter der Wurzel darf nichts Negatives stehen.', `Löse \\(${innen} ${log ? '>' : '\\ge'} 0\\) nach \\(x\\).${s === -1 ? ' Beim Teilen durch \\(-1\\) dreht sich das Zeichen um.' : ''}`],
      hinweise: { [log ? 'ge' : 'gt']: log ? '\\(\\log(0)\\) gibt es nicht – die Grenze selbst gehört nicht dazu.' : '\\(\\sqrt{0} = 0\\) ist erlaubt – die Grenze gehört dazu.', le: 'Andersherum: Setze eine Zahl aus deinem Bereich ein und prüfe das Vorzeichen des Arguments.', R: log ? 'Negative Zahlen und 0 darf man nicht logarithmieren.' : 'Aus negativen Zahlen kann man keine (reelle) Wurzel ziehen.' },
      loesung: `\\(${innen} ${log ? '>' : '\\ge'} 0\\), also \\(D = \\{x \\mid x ${log ? rel.echt : rel.gleich} ${c}\\}\\)` }),
  ];
  if (log) sch.push(zahlSchritt({ id: 'asym', titel: 'Senkrechte Asymptote', frage: 'Bei welcher Stelle hat der Graph eine senkrechte Asymptote?', felder: [{ label: 'x =', soll: c }],
    tipps: ['Dort, wo das Argument des Logarithmus null wird.', `Löse \\(${innen} = 0\\).`], falsch: c ? [{ werte: [-c], hinweis: `Vorzeichen: \\(${innen} = 0\\) ergibt \\(x = ${c}\\).` }, ...(d !== c && d !== -c ? [{ werte: [d], hinweis: 'Die Zahl am Ende verschiebt nach oben/unten – die senkrechte Asymptote hängt nur vom Argument ab.' }] : [])] : [], loesung: `\\(${innen} = 0 \\Rightarrow x = ${c}\\)` }));
  else sch.push(zahlSchritt({ id: 'start', titel: 'Randpunkt', frage: 'In welchem Punkt beginnt der Graph?', felder: [{ label: 'x =', soll: c }, { label: 'y =', soll: d }],
    tipps: ['Wo das Argument der Wurzel null ist, ist die Wurzel null.', `\\(${innen} = 0\\) ergibt \\(x\\); dann ist \\(y\\) nur noch die Zahl am Ende.`], falsch: c ? [{ werte: [-c, d], hinweis: `Vorzeichen: \\(${innen} = 0\\) ergibt \\(x = ${c}\\).` }] : [], loesung: `\\(R(${c} \\mid ${z(d)})\\)` }));
  const hatNst = Number.isFinite(f(nst)) && Math.abs(f(nst)) < 1e-9;
  if (hatNst) {
    const glatt = Math.abs(nst * 100 - Math.round(nst * 100)) < 1e-9;
    const kern = log ? `${bTex}\\left(${innen}\\right)` : `\\sqrt{${innen}}`;
    const nachArg = d === 0 ? `${kern} = 0` : `${kern} = ${z(-d / a)}`;
    const uTex = log && b === Math.E && u !== 1 ? (u > 1 ? (u > 3 ? '\\mathrm{e}^2' : '\\mathrm{e}') : '\\mathrm{e}^{-1}') : z(u, 3);
    sch.push(zahlSchritt({ id: 'nst', titel: 'Nullstelle', frage: `Berechne die Nullstelle${glatt ? '' : ' (auf zwei Nachkommastellen)'}.`, felder: [{ label: glatt ? 'x_0 =' : 'x_0 \\approx', soll: nst }], tol: 0.006,
      tipps: [`Setze \\(f(x) = 0\\) und stelle zuerst \\(${kern}\\) allein.`, log ? `Aus \\(${nachArg}\\) folgt \\(${innen} = ${b === Math.E ? '\\mathrm{e}' : b}^{${z(-d / a)}}\\).` : `Aus \\(${nachArg}\\) folgt durch Quadrieren \\(${innen} = ${z(u)}\\).`],
      falsch: [{ werte: [u], hinweis: `Das ist der Wert des Arguments. Löse noch \\(${innen} = \\ldots\\) nach \\(x\\) auf.` }].filter(() => Math.abs(u - nst) > 0.02),
      loesung: `\\(${nachArg} \\Rightarrow ${innen} = ${uTex} \\Rightarrow x_0 ${glatt ? '=' : '\\approx'} ${z(+nst.toFixed(glatt ? 3 : 2))}\\)` }));
  }
  if (stufe !== 'leicht') {
    // x so, dass der Funktionswert ohne Runden angegeben werden kann
    const [u1, u1Tex] = log ? (b === 2 ? wahl([[2, ''], [4, ''], [8, '']]) : b === 10 ? wahl([[10, ''], [100, '']]) : [Math.E ** 2, '\\mathrm{e}^2']) : wahl([[4, ''], [9, ''], [16, '']]);
    const x1 = c + s * u1;
    const xTex = u1Tex ? (s === 1 ? `${u1Tex}${c ? (c > 0 ? ` + ${c}` : ` - ${-c}`) : ''}` : `${c === 0 ? '-' : `${c} - `}${u1Tex}`) : z(x1);
    const yRichtig = f(x1);
    const liegt = Math.random() < 0.5;
    const yP = liegt ? yRichtig : yRichtig + wahl([1, -1, 2]);
    const yT = z(+yP.toFixed(3));
    sch.push(auswahlSchritt({ id: 'probe', titel: 'Punktprobe', frage: `Liegt \\(P\\left(${xTex} \\mid ${yT}\\right)\\) auf dem Graphen?`,
      optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: liegt ? 'ja' : 'nein',
      tipps: [`Berechne \\(f\\left(${xTex}\\right)\\) und vergleiche.`, 'Stimmt der berechnete Wert mit der y-Koordinate von \\(P\\) überein, liegt \\(P\\) auf dem Graphen.'], loesung: `\\(f\\left(${xTex}\\right) = ${z(+yRichtig.toFixed(3))}\\) – ${liegt ? 'P liegt auf dem Graphen' : 'P liegt nicht auf dem Graphen'}.` }));
  }
  if (stufe === 'schwer') {
    // Gleichung f(x) = w rückwärts lösen
    // nicht f(x) = 0: Das wäre noch einmal die Nullstelle
    const k = wahl((log ? (b === 10 ? [1, 2] : [2, 3]) : [2, 4, 5]).filter((v) => Math.abs(a * v + d) > 1e-9));
    const w = a * k + d, uw = log ? b ** k : k * k, xw = c + s * uw;
    if (!(log && b === Math.E)) {
      const kern = log ? `${bTex}\\left(${innen}\\right)` : `\\sqrt{${innen}}`;
      sch.push(zahlSchritt({ id: 'gl', titel: 'Gleichung lösen', frage: `Für welches \\(x\\) gilt \\(f(x) = ${z(w)}\\)?`, felder: [{ label: 'x =', soll: xw }], tol: 0.006,
        tipps: [`Setze den Term gleich \\(${z(w)}\\) und stelle \\(${kern}\\) allein.`, log ? `\\(${kern} = ${k}\\), also \\(${innen} = ${b}^{${k}}\\).` : `\\(${kern} = ${k}\\), jetzt quadrieren.`],
        falsch: [{ werte: [uw], hinweis: `Das ist der Wert von \\(${innen}\\). Löse noch nach \\(x\\) auf.` }].filter(() => Math.abs(uw - xw) > 0.02),
        loesung: `\\(${kern} = ${k} \\Rightarrow ${innen} = ${uw} \\Rightarrow x = ${z(xw)}\\)` }));
    }
  }
  return folge({ text: `Untersuche die ${log ? 'Logarithmus' : 'Wurzel'}funktion.`, tex,
    grafik: { funktionen: [], einheiten: { x: 12, y: 10 }, mitte: { x: c + 4 * s, y: d } }, schritte: sch,
    grafikNach: (sid) => (sid === 'def' ? { funktionen: [{ f, farbe: FARBEN[0] }] } : null) });
}
