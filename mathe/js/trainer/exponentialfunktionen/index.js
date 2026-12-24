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
  { id: 'ebasis', titel: 'Basis e: Umschreiben a^x = e^(kx)' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'eigenschaften') return eigenschaften(stufe);
  if (art === 'aufstellen') return aufstellen(stufe);
  if (art === 'ebasis') return ebasis(stufe);
  const r = Math.random();
  if (stufe === 'leicht') return r < 0.6 ? eigenschaften(stufe) : aufstellen(stufe);
  return r < 0.4 ? eigenschaften(stufe) : r < 0.75 ? aufstellen(stufe) : ebasis(stufe);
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
      tipps: ['\\(a^0 = 1\\) für jede Basis.', `\\(f(0) = ${fakMal(c)}${z(a)}^{0}${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}\\)`],
      falsch: [
        ...(d ? [{ werte: [c], hinweis: `Die Verschiebung \\(${d > 0 ? `+ ${d}` : `- ${-d}`}\\) gehört auch dazu.` }, { werte: [d], hinweis: '\\(a^0\\) ist 1, nicht 0 – der Faktor \\(c\\) bleibt stehen.' }] : [{ werte: [0], hinweis: '\\(a^0\\) ist 1, nicht 0.' }]),
        ...(a !== 1 ? [{ werte: [c * a + d], hinweis: '\\(a^0 = 1\\), nicht \\(a\\).' }] : []),
      ], loesung: `\\(f(0) = ${c === 1 ? '' : c === -1 ? '-' : `${z(c)} \\cdot `}1${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}${Math.abs(c) === 1 && !d ? '' : ` = ${z(c + d)}`} \\Rightarrow S_y(0 \\mid ${z(c + d)})\\)` }),
    auswahlSchritt({ id: 'mono', titel: 'Monotonie', frage: 'Wie verläuft der Graph?', optionen: VERLAUF, soll: wachsend ? 'wachsend' : 'fallend',
      tipps: [`Basis \\(a = ${z(a)}\\) ist ${a > 1 ? 'größer' : 'kleiner'} als 1${c < 0 ? ', aber der Vorfaktor ist negativ (Spiegelung an der x-Achse)' : ''}.`, 'Setze zwei Werte ein, z. B. \\(f(0)\\) und \\(f(1)\\), und vergleiche.'],
      hinweise: { konstant: 'Konstant wäre der Graph nur bei der Basis \\(a = 1\\).', [wachsend ? 'fallend' : 'wachsend']: c < 0 ? 'Der negative Vorfaktor spiegelt den Graphen an der x-Achse – das kehrt die Richtung um.' : `Bei \\(a ${a > 1 ? '> 1' : '< 1'}\\) wird \\(a^x\\) mit wachsendem \\(x\\) ${a > 1 ? 'größer' : 'kleiner'}.` },
      loesung: `${wachsend ? 'wachsend' : 'fallend'}: \\(a ${a > 1 ? '>' : '<'} 1\\)${c < 0 ? ' und \\(c < 0\\) kehrt das um' : ''}` }),
    zahlSchritt({ id: 'asym', titel: 'Waagerechte Asymptote', frage: 'Der Graph nähert sich einer waagerechten Geraden \\(y = k\\). Bestimme \\(k\\).', felder: [{ label: 'k =', soll: d }],
      tipps: ['\\(a^x\\) geht auf einer Seite gegen 0 – übrig bleibt die Verschiebung.', `Setze ein sehr ${a > 1 ? 'kleines' : 'großes'} \\(x\\) ein: \\(${fakMal(c)}${z(a)}^{x}\\) ist dann fast 0.`],
      falsch: [...(c !== d ? [{ werte: [c], hinweis: 'Der Faktor \\(c\\) streckt den Graphen nur – die Asymptote verschiebt sich mit dem Summanden am Ende.' }] : []), ...(d ? [{ werte: [0], hinweis: `Ohne Verschiebung wäre es \\(y = 0\\) – hier wird alles um \\(${d}\\) verschoben.` }] : [])],
      loesung: `\\(y = ${z(d)}\\)` }),
  ];
  const x1 = zufall(2, 3);
  sch.push(zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(f(${x1})\\) und \\(f(-1)\\)${[f(x1), f(-1)].some((v) => Math.abs(v * 100 - Math.round(v * 100)) > 1e-7) ? ' (als Bruch oder auf zwei Nachkommastellen)' : ''}.`,
    felder: [{ label: `f(${x1}) =`, soll: f(x1) }, { label: 'f(-1) =', soll: f(-1) }], tol: 0.006,
    tipps: [`\\(${z(a)}^{-1} = \\frac{1}{${z(a)}}\\)`, `${c === 1 ? 'Erst die Potenz' : `Erst die Potenz, dann mal \\(${z(c)}\\)`}: \\(f(${x1}) = ${fakMal(c)}${z(a)}^{${x1}}${d ? (d > 0 ? ` + ${d}` : ` - ${-d}`) : ''}\\)`],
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
  // leicht: x = 0 und x = 1, ganze Zahlen; mittel: zwei Schritte Abstand; schwer: kein Punkt bei x = 0
  const a = wahl(stufe === 'leicht' ? [2, 3, 4, 5] : stufe === 'mittel' ? [2, 3, 1.5, 0.5] : [2, 3, 1.5, 0.5, 0.25, 4]);
  const c = wahl(stufe === 'leicht' ? [1, 2, 3, 4, 5] : stufe === 'mittel' ? [2, 4, 8, 10] : [1, 2, 3, 4, 0.5]);
  const f = (x) => c * a ** x;
  let x1, x2;
  if (stufe === 'leicht') { x1 = 0; x2 = 1; } else if (stufe === 'mittel') { x1 = 0; x2 = wahl([2, 3]); } else { x1 = wahl([-1, 1, 2]); x2 = x1 + wahl([2, 3]); }
  const P = { x: x1, y: f(x1) }, Q = { x: x2, y: f(x2) };
  const zg = (v) => z(v, 6); // alle Werte sind endliche Dezimalzahlen
  const tex = `P(${z(P.x)} \\mid ${zg(P.y)}),\\quad Q(${z(Q.x)} \\mid ${zg(Q.y)})`;
  const sch = [
    zahlSchritt({ id: 'a', titel: 'Wachstumsfaktor', frage: x1 === 0 && x2 === 1 ? 'Ansatz \\(f(x) = c \\cdot a^x\\). Mit welchem Faktor wächst oder fällt der Wert, wenn \\(x\\) um 1 wächst? Bestimme \\(a\\).' : `Ansatz \\(f(x) = c \\cdot a^x\\). Teile die beiden Gleichungen durcheinander und bestimme \\(a\\).`,
      felder: [{ label: 'a =', soll: a }],
      tipps: [`\\(\\dfrac{f(${x2})}{f(${x1})} = a^{${x2 - x1}} = \\dfrac{${zg(Q.y)}}{${zg(P.y)}}\\)`, x2 - x1 === 1 ? 'Teile den zweiten y-Wert durch den ersten.' : `Berechne den Quotienten und ziehe dann die ${x2 - x1}. Wurzel.`],
      falsch: [...(x2 - x1 > 1 ? [{ werte: [Q.y / P.y], hinweis: `Das ist \\(a^{${x2 - x1}}\\) – jetzt noch die ${x2 - x1}. Wurzel ziehen.` }] : []), { werte: [Q.y - P.y], hinweis: 'Bei Exponentialfunktionen werden die Funktionswerte geteilt, nicht abgezogen.' }],
      loesung: x2 - x1 === 1 ? `\\(a = \\dfrac{${zg(Q.y)}}{${zg(P.y)}} = ${z(a)}\\)` : `\\(a^{${x2 - x1}} = \\dfrac{${zg(Q.y)}}{${zg(P.y)}} = ${zg(Q.y / P.y)} \\Rightarrow a = ${z(a)}\\)` }),
    zahlSchritt({ id: 'c', titel: 'Anfangswert', frage: 'Bestimme \\(c\\).', felder: [{ label: 'c =', soll: c }],
      tipps: [x1 === 0 ? 'Bei \\(x = 0\\) ist \\(f(0) = c\\).' : `\\(${zg(P.y)} = c \\cdot ${z(a)}^{${x1}}\\) nach \\(c\\) auflösen.`, ...(x1 === 0 ? [] : [`Durch \\(${z(a)}^{${x1}} = ${zg(a ** x1)}\\) teilen.`])],
      falsch: x1 === 0 ? [] : [{ werte: [P.y], hinweis: `\\(P\\) liegt bei \\(x = ${x1}\\), nicht bei 0 – \\(c\\) ist der Wert bei \\(x = 0\\).` }, { werte: [P.y * a ** x1], hinweis: `Beim Auflösen durch \\(${z(a)}^{${x1}}\\) teilen, nicht damit malnehmen.` }],
      loesung: x1 === 0 ? `\\(c = f(0) = ${z(c)}\\)` : `\\(c = \\dfrac{${zg(P.y)}}{${z(a)}^{${x1}}} = ${z(c)}\\)` }),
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

// große Zahlen mit schmalem Abstand
const gross = (v, n) => dezTex(v, n).replace(/^(-?\d{2,})(\d{3})(?=\{,\}|$)/, '$1\\,$2');

// ---------- Natürliche Exponentialfunktion: a^x = e^{kx} ----------
const E_TEX = '\\mathrm{e}';
function ebasis(stufe) {
  if (stufe === 'leicht') {
    const a = wahl([2, 3, 5, 10, 0.5, 0.8, 1.2, 4]), k = Math.log(a);
    return folge({
      text: 'Schreibe die Funktion mit der Basis \\(\\mathrm{e}\\) in der Form \\(f(x) = \\mathrm{e}^{kx}\\).', tex: `f(x) = ${z(a)}^{x}`,
      schritte: [
        zahlSchritt({ id: 'k', titel: 'Exponent k', frage: 'Bestimme \\(k\\) (auf drei Nachkommastellen oder exakt, z. B. ln(7)).', felder: [{ label: 'k \\approx', soll: k }], tol: 0.0006,
          tipps: [`Es gilt \\(a = ${E_TEX}^{\\ln a}\\).`, `\\(${z(a)}^x = \\left(${E_TEX}^{\\ln ${z(a)}}\\right)^x\\), also \\(k = \\ln(${z(a)})\\).`],
          falsch: [{ werte: [a], hinweis: 'Mit \\(k = a\\) wäre die Basis \\(\\mathrm{e}^a\\). Gesucht ist die Zahl \\(k\\) mit \\(\\mathrm{e}^k = a\\).' }],
          loesung: `\\(k = \\ln(${z(a)}) \\approx ${dezTex(k, 3)}\\), also \\(f(x) = ${E_TEX}^{\\ln(${z(a)}) \\cdot x}\\)` }),
        auswahlSchritt({ id: 'mono', titel: 'Vorzeichen von k', frage: 'Was sagt \\(k\\) über den Graphen?', soll: k > 0 ? 'wachsend' : 'fallend',
          optionen: [{ id: 'wachsend', text: '\\(k > 0\\): streng monoton wachsend' }, { id: 'fallend', text: '\\(k < 0\\): streng monoton fallend' }],
          tipps: [`Ist \\(${z(a)}\\) größer oder kleiner als 1?`], loesung: `\\(k ${k > 0 ? '>' : '<'} 0\\), weil \\(a ${a > 1 ? '>' : '<'} 1\\): ${k > 0 ? 'wachsend' : 'fallend'}` }),
      ],
    });
  }
  if (stufe === 'mittel') {
    if (Math.random() < 0.5) {
      const c = wahl([2, 3, 5, 10, 50, 200]), a = wahl([2, 3, 0.5, 0.7, 1.05, 1.5]), k = Math.log(a), t = wahl([2, 3, 4, 5]), w = c * a ** t;
      const term = `${z(c)} \\cdot ${z(a)}^{x}`;
      return folge({
        text: 'Schreibe die Funktion mit der Basis \\(\\mathrm{e}\\).', tex: `f(x) = ${term}`,
        schritte: [
          termSchritt({ id: 'term', titel: 'Term mit Basis e', frage: 'Gib \\(f(x)\\) in der Form \\(c \\cdot \\mathrm{e}^{kx}\\) an. Du darfst \\(\\ln\\) stehen lassen.', f: (x) => c * a ** x, xs: stellen(-2, 3), plain: `${c}*e^(ln(${a})*x)`,
            tipps: [`\\(a^x = ${E_TEX}^{x \\cdot \\ln a}\\). Der Faktor \\(c\\) bleibt stehen.`, `\\(k = \\ln(${z(a)})\\)`],
            falsch: [{ f: (x) => c * Math.exp(a * x), hinweis: 'Im Exponenten steht \\(\\ln a\\), nicht \\(a\\) selbst.' }, { f: (x) => Math.exp(Math.log(c * a) * x), hinweis: 'Der Faktor \\(c\\) gehört nicht in die Potenz.' }],
            loesung: `\\(f(x) = ${z(c)} \\cdot ${E_TEX}^{\\ln(${z(a)}) \\cdot x} \\approx ${z(c)} \\cdot ${E_TEX}^{${dezTex(k, 4)}\\,x}\\)` }),
          zahlSchritt({ id: 'wert', titel: 'Funktionswert', frage: `Berechne \\(f(${t})\\) (auf zwei Nachkommastellen).`, felder: [{ label: `f(${t}) \\approx`, soll: +w.toFixed(4) }], tol: 0.006,
            tipps: ['Beide Schreibweisen liefern denselben Wert. Nimm die bequemere.', `\\(f(${t}) = ${z(c)} \\cdot ${z(a)}^{${t}}\\)`], loesung: `\\(f(${t}) = ${z(c)} \\cdot ${z(a)}^{${t}} \\approx ${gross(w, 2)}\\)` }),
        ],
      });
    }
    const k = wahl([0.1, 0.2, 0.5, -0.1, -0.2, -0.5, 0.3, -0.3]), c = wahl([3, 5, 20, 100]), a = Math.exp(k), p = (a - 1) * 100;
    return folge({
      text: 'Die Funktion ist mit der Basis \\(\\mathrm{e}\\) gegeben. Schreibe sie in der Form \\(f(x) = c \\cdot a^x\\).', tex: `f(x) = ${c} \\cdot ${E_TEX}^{${z(k)}x}`,
      schritte: [
        zahlSchritt({ id: 'a', titel: 'Basis a', frage: 'Bestimme \\(a\\) (auf vier Nachkommastellen).', felder: [{ label: 'a \\approx', soll: +a.toFixed(4) }], tol: 0.0006,
          tipps: [`\\(${E_TEX}^{${z(k)}x} = \\left(${E_TEX}^{${z(k)}}\\right)^x\\)`, `\\(a = ${E_TEX}^{${z(k)}}\\). Nutze die Taste \\(${E_TEX}^x\\) am Taschenrechner.`],
          falsch: [{ werte: [1 + k], hinweis: '\\(a\\) ist nicht \\(1 + k\\), sondern \\(\\mathrm{e}^k\\). Für kleine \\(k\\) liegen beide nah beieinander.' }],
          loesung: `\\(a = ${E_TEX}^{${z(k)}} \\approx ${dezTex(a, 4)}\\)` }),
        zahlSchritt({ id: 'p', titel: 'Änderung in Prozent', frage: `Um wie viel Prozent ${k > 0 ? 'wächst' : 'sinkt'} \\(f(x)\\), wenn \\(x\\) um 1 größer wird? (auf eine Nachkommastelle)`, felder: [{ label: 'p \\approx', soll: +Math.abs(p).toFixed(1), nach: '\\,\\%' }], tol: 0.06,
          tipps: ['Vergleiche \\(a\\) mit 1, also mit 100 %.', `\\(a \\approx ${dezTex(a, 4)}\\). Wie weit ist das von 1 entfernt?`],
          falsch: [{ werte: [a * 100], hinweis: 'Das ist der neue Wert in Prozent. Gesucht ist die Änderung gegenüber 100 %.' }, { werte: [Math.abs(k) * 100], hinweis: '\\(k\\) ist nicht die prozentuale Änderung pro Schritt. Rechne mit \\(a = \\mathrm{e}^k\\).' }],
          loesung: `\\(p = |${dezTex(a, 4)} - 1| \\cdot 100 \\approx ${dezTex(Math.abs(p), 1)}\\,\\%\\)` }),
      ],
    });
  }
  // schwer: k aus zwei Angaben, dann die Stelle zu einem Wert
  const c = wahl([2, 5, 10, 40, 100]), q = wahl([3, 4, 5, 0.5, 0.25, 0.2]), t1 = wahl([2, 3, 4, 5]);
  const y1 = c * q, k = Math.log(q) / t1, ziel = q > 1 ? 10 : 0.1, tz = Math.log(ziel) / k;
  return folge({
    text: `Der Graph von \\(f(x) = c \\cdot \\mathrm{e}^{kx}\\) verläuft durch \\(P(0 \\mid ${z(c)})\\) und \\(Q(${t1} \\mid ${z(y1)})\\).`, tex: null,
    grafik: { funktionen: [], punkte: [], einheiten: { x: 2.6 * t1, y: 1.6 * Math.max(c, y1), frei: true }, mitte: { x: t1 / 2, y: Math.max(c, y1) / 2 } },
    grafikNach: (sid) => (sid === 'term' ? { funktionen: [{ f: (x) => c * Math.exp(k * x), farbe: FARBEN[0] }], punkte: [{ x: 0, y: c, farbe: '#0f172a', label: 'P' }, { x: t1, y: y1, farbe: '#0f172a', label: 'Q' }] } : null),
    schritte: [
      zahlSchritt({ id: 'k', titel: 'Exponent k', frage: 'Bestimme \\(k\\) (auf vier Nachkommastellen oder exakt).', felder: [{ label: 'k \\approx', soll: k }], tol: 0.00006,
        tipps: [`\\(c\\) kennst du aus \\(P\\). Setze dann \\(Q\\) ein: \\(${z(y1)} = ${z(c)} \\cdot ${E_TEX}^{${t1}k}\\).`, `\\(${E_TEX}^{${t1}k} = ${z(q)}\\). Logarithmiere auf beiden Seiten.`],
        falsch: [{ werte: [Math.log(q)], hinweis: `Teile noch durch \\(${t1}\\).` }, { werte: [Math.log(y1) / t1], hinweis: `Teile zuerst durch \\(c = ${z(c)}\\), dann logarithmiere.` }],
        loesung: `\\(k = \\dfrac{\\ln(${z(q)})}{${t1}} \\approx ${dezTex(k, 4)}\\)` }),
      termSchritt({ id: 'term', titel: 'Funktionsterm', frage: 'Gib den Funktionsterm an. Nutze \\(\\ln\\) für den genauen Wert.', f: (x) => c * Math.exp(k * x), xs: stellen(0, t1), plain: `${c}*e^(ln(${q})/${t1}*x)`,
        tipps: ['\\(f(x) = c \\cdot \\mathrm{e}^{kx}\\)', `\\(k = \\ln(${z(q)}) : ${t1}\\)`], loesung: `\\(f(x) = ${z(c)} \\cdot ${E_TEX}^{\\frac{\\ln(${z(q)})}{${t1}} x}\\)` }),
      zahlSchritt({ id: 'x', titel: 'Stelle zu einem Wert', frage: `An welcher Stelle ist \\(f(x) = ${z(c * ziel)}\\)? (auf zwei Nachkommastellen)`, felder: [{ label: 'x \\approx', soll: tz }], tol: 0.006,
        tipps: [`\\(${z(c)} \\cdot ${E_TEX}^{kx} = ${z(c * ziel)}\\), also \\(${E_TEX}^{kx} = ${z(ziel)}\\).`, `\\(x = \\dfrac{\\ln(${z(ziel)})}{k}\\). Rechne mit dem genauen \\(k\\).`],
        loesung: `\\(x = \\dfrac{\\ln(${z(ziel)})}{k} \\approx ${dezTex(tz, 2)}\\)` }),
    ],
  });
}
