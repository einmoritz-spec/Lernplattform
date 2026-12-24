// Trainer: Differentialgleichungen des Wachstums
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Differentialgleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const anders = (liste, soll, tol) => liste.filter((e) => e.werte.every((v) => Number.isFinite(v)) && !e.werte.every((v, i) => Math.abs(v - soll[i]) < tol));
const z = (v, n = 2) => String(+v.toFixed(n)).replace('.', '{,}');

export const arten = [
  { id: 'wachstum', titel: 'Exponentielles Wachstum' },
  { id: 'zerfall', titel: 'Zerfall und Halbwertszeit' },
  { id: 'beschraenkt', titel: 'Beschränktes Wachstum' },
];

const gl = (v, n = 2) => `${Math.abs(v - +v.toFixed(n)) < 1e-9 ? '=' : '\\approx'} ${z(v, n)}`;
// Toleranz für Rechnungen mit einem auf vier Stellen gerundeten k
const spiel = (...werte) => Math.max(0.011, ...werte.map((v) => Math.abs(v - werte[0]) + 0.006));

function loesungWaehlen(c, k) {
  return auswahlSchritt({ id: 'l', titel: 'Lösung', frage: 'Welche Funktion löst die Differentialgleichung mit diesem Anfangswert?', optionen: mischen([{ id: 'e', text: `\\(f(t) = ${c} \\cdot e^{${z(k)}t}\\)` }, { id: 'l', text: `\\(f(t) = ${c} ${k < 0 ? '-' : '+'} ${z(Math.abs(k))}t\\)` }, { id: 'n', text: `\\(f(t) = e^{${z(k)}t} + ${c - 1}\\)` }, { id: 'q', text: `\\(f(t) = ${c} \\cdot e^{${z(-k)}t}\\)` }]), soll: 'e', tipps: ['\\(f\' = k \\cdot f\\) heißt: Die Änderung ist proportional zum Bestand – exponentielles Wachstum oder Zerfall.', `Mach die Probe: Leite ab und prüfe, ob \\(f'(t)\\) gleich \\(${z(k)} \\cdot f(t)\\) ist. Prüfe außerdem \\(f(0) = ${c}\\).`],
    hinweise: { l: `Hier ist \\(f'(t) = ${z(k)}\\) konstant (lineares Wachstum). Die Änderung soll aber proportional zu \\(f(t)\\) sein.`, n: `\\(f(0) = ${c}\\) stimmt zwar, aber durch den Summanden gilt \\(f' = k \\cdot f\\) nicht mehr.`, q: 'Leite ab: Der Faktor vor \\(t\\) im Exponenten kommt nach vorne. Das Vorzeichen muss zu \\(k\\) passen.' }, loesung: `\\(f(t) = ${c}\\, e^{${z(k)}t}\\), denn \\(f'(t) = ${z(k)} \\cdot ${c}\\,e^{${z(k)}t} = ${z(k)} f(t)\\) und \\(f(0) = ${c}\\).` });
}

const wertSchritt = (c, k, t) => {
  const w = c * Math.exp(k * t);
  return zahlSchritt({ id: 'w', titel: 'Wert berechnen', frage: `Berechne \\(f(${t})\\) (auf zwei Nachkommastellen).`, felder: [{ label: `f(${t}) =`, soll: +w.toFixed(2) }], tipps: ['Setze \\(t\\) in die Lösungsfunktion ein. Rechne zuerst den Exponenten \\(k \\cdot t\\) aus.', `\\(${c} \\cdot e^{${z(k * t)}}\\)`], loesung: `\\(f(${t}) = ${c}\\,e^{${z(k * t)}} ${gl(w)}\\)`,
    falsch: anders([{ werte: [c + c * k * t], hinweis: 'So rechnet man bei linearem Wachstum. Hier ist es exponentiell: \\(f(t) = c \\cdot e^{kt}\\).' }, { werte: [c * Math.exp(k)], hinweis: 'Im Exponenten steht \\(k \\cdot t\\), nicht nur \\(k\\).' }, { werte: [Math.exp(k * t)], hinweis: 'Der Anfangswert \\(c\\) wird noch als Faktor davorgesetzt.' }, { werte: [c * Math.exp(t)], hinweis: 'Im Exponenten fehlt der Faktor \\(k\\): \\(e^{k \\cdot t}\\).' }], [+w.toFixed(2)], 0.05) });
};

// leicht: Lösung wählen und einsetzen; mittel: dazu Verdopplungs-/Halbierungszeit; schwer: k aus zwei Messwerten
function wachstum(stufe) {
  if (stufe === 'schwer') {
    const c = wahl([200, 500, 800, 1500]), t1 = wahl([3, 4, 5, 6]), k0 = wahl([0.08, 0.12, 0.15, 0.18, -0.15]), w1 = Math.round(c * Math.exp(k0 * t1));
    const k = Math.log(w1 / c) / t1, k4 = +k.toFixed(4), t2 = t1 + zufall(2, 6), w2 = c * Math.exp(k * t2);
    const sache = k0 > 0 ? wahl([['Eine Bakterienkultur wächst exponentiell.', 'Bakterien', 'Stunden'], ['Eine Algenfläche wächst exponentiell.', 'm²', 'Tagen']]) : ['Der Bestand eines Insektenvolks nimmt exponentiell ab.', 'Tiere', 'Wochen'];
    return folge({ text: `${sache[0]} Zu Beginn sind es ${c} ${sache[1]}, nach ${t1} ${sache[2]} ${w1} ${sache[1]}. Es gilt \\(f'(t) = k \\cdot f(t)\\) (\\(t\\) in ${sache[2]}).`, schritte: [
      zahlSchritt({ id: 'kw', titel: 'Konstante k bestimmen', frage: 'Bestimme \\(k\\) (auf vier Nachkommastellen).', felder: [{ label: 'k =', soll: k4 }], tol: 0.00011, tipps: ['Die Lösung ist \\(f(t) = c \\cdot e^{kt}\\). Setze den zweiten Messwert ein.', `\\(${c} \\cdot e^{${t1}k} = ${w1}\\): erst durch \\(${c}\\) teilen, dann den natürlichen Logarithmus bilden.`], loesung: `\\(k = \\frac{\\ln\\left(\\frac{${w1}}{${c}}\\right)}{${t1}} ${gl(k, 4)}\\)`,
        falsch: anders([{ werte: [(w1 - c) / t1], hinweis: 'Das ist die mittlere Änderung pro Zeiteinheit (lineares Wachstum). Gesucht ist \\(k\\) im Exponenten.' }, { werte: [w1 / c / t1], hinweis: 'Vor dem Teilen durch die Zeit musst du den Logarithmus bilden.' }, { werte: [Math.log10(w1 / c) / t1], hinweis: 'Zu \\(e\\) passt \\(\\ln\\), nicht \\(\\lg\\).' }], [k4], 0.001) }),
      zahlSchritt({ id: 'w', titel: 'Prognose', frage: `Wie groß ist der Bestand nach ${t2} ${sache[2]}? (auf ganze Zahlen gerundet)`, felder: [{ label: `f(${t2}) \\approx`, soll: Math.round(w2) }], tol: Math.max(1, Math.abs(c * Math.exp(k4 * t2) - w2) + 1), tipps: ['Setze \\(t\\) in \\(f(t) = c \\cdot e^{kt}\\) ein.', `\\(${c} \\cdot e^{${z(k4, 4)} \\cdot ${t2}}\\)`], loesung: `\\(f(${t2}) = ${c} \\cdot e^{${z(k4, 4)} \\cdot ${t2}} \\approx ${Math.round(w2)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const k = wahl([0.05, 0.08, 0.12, 0.2, -0.1, -0.05, -0.25]), c = wahl([40, 60, 250, 400]), t = zufall(3, 12);
    const faktor = k > 0 ? 2 : 0.5, T = Math.log(faktor) / k;
    return folge({ text: `Eine Größe \\(f(t)\\) erfüllt die Differentialgleichung mit dem Anfangswert \\(f(0) = ${c}\\).`, tex: `f'(t) = ${z(k)} \\cdot f(t)`, schritte: [
      loesungWaehlen(c, k), wertSchritt(c, k, t),
      zahlSchritt({ id: 'tz', titel: k > 0 ? 'Verdopplungszeit' : 'Halbwertszeit', frage: `Zu welchem Zeitpunkt \\(t\\) ist \\(f(t) = ${c * faktor}\\)? (auf zwei Nachkommastellen)`, felder: [{ label: 't =', soll: +T.toFixed(2) }], tipps: [`Setze \\(${c} \\cdot e^{${z(k)}t} = ${c * faktor}\\) und teile zuerst durch \\(${c}\\).`, `\\(e^{${z(k)}t} = ${z(faktor)}\\): Bilde auf beiden Seiten \\(\\ln\\).`], loesung: `\\(t = \\frac{\\ln(${z(faktor)})}{${z(k)}} ${gl(T)}\\)`,
        falsch: anders([{ werte: [Math.log(c * faktor) / k], hinweis: `Teile zuerst durch den Anfangswert \\(${c}\\), dann logarithmiere.` }, { werte: [(c * faktor - c) / (c * k)], hinweis: 'Das Wachstum ist nicht linear. Löse die Exponentialgleichung mit dem Logarithmus.' }], [+T.toFixed(2)], 0.05) }),
    ] });
  }
  const k = wahl([0.05, 0.1, 0.2, -0.1, -0.05, 0.15]), c = wahl([50, 100, 200, 500]), t = zufall(2, 10);
  return folge({ text: `Eine Größe \\(f(t)\\) erfüllt die Differentialgleichung mit dem Anfangswert \\(f(0) = ${c}\\).`, tex: `f'(t) = ${z(k)} \\cdot f(t)`, schritte: [loesungWaehlen(c, k), wertSchritt(c, k, t)] });
}

const STOFFE = [['Jod-131', 8, 'Tage', 'Tagen'], ['Cäsium-137', 30, 'Jahre', 'Jahren'], ['Radon-222', 3.8, 'Tage', 'Tagen'], ['Strontium-90', 29, 'Jahre', 'Jahren'], ['Technetium-99m', 6, 'Stunden', 'Stunden'], ['Phosphor-32', 14, 'Tage', 'Tagen']];

// leicht: ganze Halbwertszeiten; mittel: beliebige Zeit; schwer: rückwärts nach der Zeit
function zerfall(stufe) {
  const [name, T, , dat] = wahl(STOFFE), c = wahl([80, 100, 400, 1000]), k = Math.log(2) / T;
  const stellen = 4;
  const ks = +k.toFixed(stellen);
  const halb = stufe === 'leicht' ? wahl([2, 3]) : wahl([1.5, 2.5, 0.5, 3.5]);
  const zeit = +(T * halb).toFixed(2), w = c * 0.5 ** halb;
  const kSchritt = zahlSchritt({ id: 'k', titel: 'Zerfallskonstante', frage: `Bestimme \\(k\\) aus \\(e^{-kT} = \\frac{1}{2}\\) (auf ${stellen} Nachkommastellen).`, felder: [{ label: 'k =', soll: ks }], tol: 0.6 * 10 ** -stellen, tipps: ['Nach der Halbwertszeit \\(T\\) ist nur noch die Hälfte da: \\(e^{-kT} = \\frac{1}{2}\\). Auf beiden Seiten den natürlichen Logarithmus bilden.', `\\(-k \\cdot ${z(T)} = \\ln\\left(\\frac{1}{2}\\right)\\) – nach \\(k\\) auflösen.`], loesung: `\\(k = \\frac{\\ln 2}{${z(T)}} \\approx ${z(k, stellen)}\\)`,
    falsch: anders([{ werte: [0.5 / T], hinweis: 'Aus \\(e^{-kT} = \\frac{1}{2}\\) folgt nicht \\(kT = \\frac{1}{2}\\): Du musst den Logarithmus anwenden.' }, { werte: [Math.log10(2) / T], hinweis: 'Zu \\(e\\) passt der natürliche Logarithmus \\(\\ln\\), nicht \\(\\lg\\).' }, { werte: [1 / T], hinweis: 'Nach \\(T\\) ist noch die Hälfte da, nicht nichts: \\(e^{-kT} = \\frac{1}{2}\\).' }, { werte: [Math.log(2) * T], hinweis: 'Es wird durch \\(T\\) geteilt: \\(kT = \\ln 2\\).' }], [ks], 2 * 10 ** -stellen) });
  const text = `${name} hat die Halbwertszeit ${String(T).replace('.', ',')} ${dat === 'Stunden' ? 'Stunden' : dat.slice(0, -1)}. Anfangs sind ${c} mg vorhanden. Es gilt \\(m'(t) = -k \\cdot m(t)\\) (\\(t\\) in ${dat}).`;
  if (stufe === 'schwer') {
    const rest = wahl([5, 10, 15, 30]), anteil = rest / 100, tz = Math.log(1 / anteil) / k;
    return folge({ text, schritte: [kSchritt,
      zahlSchritt({ id: 'tz', titel: 'Zeit bestimmen', frage: `Nach welcher Zeit sind nur noch ${rest} % der Anfangsmenge vorhanden? (auf eine Nachkommastelle)`, felder: [{ label: 't \\approx', soll: +tz.toFixed(1), nach: `\\text{ ${dat === 'Stunden' ? 'h' : dat.startsWith('Tag') ? 'd' : 'a'}}` }], tol: Math.max(0.06, Math.abs(Math.log(1 / anteil) / ks - tz) + 0.06), tipps: [`Gesucht ist \\(t\\) mit \\(m(t) = ${z(anteil)} \\cdot ${c}\\). Der Anfangswert kürzt sich weg.`, `\\(e^{-kt} = ${z(anteil)}\\): Logarithmieren und durch \\(-k\\) teilen.`], loesung: `\\(t = \\frac{\\ln(${z(anteil)})}{-k} \\approx ${z(tz, 1)}\\)`,
        falsch: anders([{ werte: [Math.log(1 / (1 - anteil)) / k], hinweis: `Es sollen noch ${rest} % übrig sein, nicht ${rest} % zerfallen sein.` }, { werte: [(1 - anteil) * 2 * T], hinweis: 'Der Zerfall ist nicht linear.' }], [+tz.toFixed(1)], 0.5) }),
    ] });
  }
  const zk = c * Math.exp(-ks * zeit);
  return folge({ text, schritte: [kSchritt,
    zahlSchritt({ id: 'm', titel: 'Restmenge', frage: `Wie viel ist nach ${String(zeit).replace('.', ',')} ${dat} noch vorhanden? (in mg, auf zwei Nachkommastellen)`, felder: [{ label: 'm =', soll: +w.toFixed(2), nach: '\\text{ mg}' }], tol: spiel(w, zk), tipps: [`\\(m(t) = ${c}\\, e^{-kt}\\)`, `Oder mit Halbwertszeiten: Wie oft passt \\(${z(T)}\\) in \\(${z(zeit)}\\)?`], loesung: `\\(m = ${c} \\cdot 0{,}5^{${z(halb, 1)}} ${gl(w)}\\)`,
      falsch: anders([{ werte: [c * Math.exp(k * zeit)], hinweis: 'Das wäre Wachstum. Beim Zerfall steht im Exponenten ein Minus: \\(e^{-kt}\\).' }, { werte: [c - (c / 2) * halb], hinweis: 'Der Zerfall ist nicht linear: Es wird immer die Hälfte des Restes abgebaut.' }, { werte: [c / 2], hinweis: 'Das ist die Menge nach genau einer Halbwertszeit.' }], [+w.toFixed(2)], 0.5) }),
  ] });
}

// leicht: S und c, ein Wert; mittel: dazu ein Zeitpunkt; schwer: k aus einem Messwert
function beschraenkt(stufe) {
  const kaffee = Math.random() < 0.6;
  const S = kaffee ? wahl([18, 20, 22, 25]) : wahl([100, 120, 150]), f0 = kaffee ? wahl([75, 80, 85, 90]) : wahl([10, 20, 25]);
  const k = wahl([0.1, 0.2, 0.3]), einheit = kaffee ? 'Minuten' : 'Wochen';
  const t = zufall(3, 10), w = S - (S - f0) * Math.exp(-k * t);
  const sache = kaffee ? `Ein Getränk mit ${f0} °C kühlt in einem Raum mit ${S} °C ab.` : `Eine Pflanze ist ${f0} cm hoch und wächst höchstens bis ${S} cm.`;
  const gleichung = `f(t) = ${S} ${S - f0 < 0 ? '+' : '-'} ${Math.abs(S - f0)}\\,e^{-k t}`;
  if (stufe === 'schwer') {
    const t1 = wahl([4, 5, 6, 8]), k0 = wahl([0.08, 0.12, 0.15, 0.25]), w1 = Math.round(S - (S - f0) * Math.exp(-k0 * t1));
    const kk = Math.log((S - f0) / (S - w1)) / t1, k4 = +kk.toFixed(4), t2 = t1 + zufall(3, 9), w2 = S - (S - f0) * Math.exp(-kk * t2), w2k = S - (S - f0) * Math.exp(-k4 * t2);
    return folge({ text: `${sache} Nach ${t1} ${einheit} ${kaffee ? `sind es noch ${w1} °C` : `ist sie ${w1} cm hoch`}. Es gilt \\(f'(t) = k \\cdot \\big(${S} - f(t)\\big)\\).`, tex: gleichung, schritte: [
      zahlSchritt({ id: 'kw', titel: 'Konstante k bestimmen', frage: 'Bestimme \\(k\\) (auf vier Nachkommastellen).', felder: [{ label: 'k =', soll: k4 }], tol: 0.00011, tipps: [`Setze \\(t = ${t1}\\) und \\(f(t) = ${w1}\\) in die Lösungsfunktion ein.`, `\\(e^{-${t1}k} = \\frac{${Math.abs(S - w1)}}{${Math.abs(S - f0)}}\\), dann logarithmieren.`], loesung: `\\(k = -\\frac{1}{${t1}}\\ln\\frac{${Math.abs(S - w1)}}{${Math.abs(S - f0)}} ${gl(kk, 4)}\\)`,
        falsch: anders([{ werte: [-kk], hinweis: 'Vorzeichen: Im Exponenten steht \\(-kt\\), also ist \\(k\\) positiv.' }, { werte: [Math.log(w1 / f0) / t1], hinweis: 'Hier ist das Wachstum beschränkt. Forme erst nach \\(e^{-kt}\\) um, bevor du logarithmierst.' }], [k4], 0.001) }),
      zahlSchritt({ id: 'w', titel: 'Prognose', frage: `Welcher Wert ist nach ${t2} ${einheit} zu erwarten? (auf eine Nachkommastelle)`, felder: [{ label: `f(${t2}) \\approx`, soll: +w2.toFixed(1) }], tol: Math.max(0.06, Math.abs(w2k - w2) + 0.06), tipps: ['Setze \\(k\\) und die neue Zeit in die Lösungsfunktion ein.', `\\(${S} ${S - f0 < 0 ? '+' : '-'} ${Math.abs(S - f0)} \\cdot e^{-${z(k4, 4)} \\cdot ${t2}}\\)`], loesung: `\\(f(${t2}) \\approx ${z(w2, 1)}\\)` }),
    ] });
  }
  const ziel = kaffee ? S + wahl([5, 10, 15]) : S - wahl([10, 20]);
  const tz = Math.log((S - f0) / (S - ziel)) / k;
  const schritte = [
    zahlSchritt({ id: 'a', titel: 'Lösung aufstellen', frage: `Die Lösung hat die Form \\(f(t) = S - c\\,e^{-${z(k)}t}\\). Bestimme \\(S\\) und \\(c\\).`, felder: [{ label: 'S =', soll: S }, { label: 'c =', soll: S - f0 }], tipps: ['\\(S\\) ist die Schranke, der Wert, dem sich \\(f\\) nähert.', `\\(S\\) steht in der Differentialgleichung. Für \\(t = 0\\) gilt \\(f(0) = S - c = ${f0}\\).`], loesung: `\\(f(t) = ${S} ${S - f0 < 0 ? '+' : '-'} ${Math.abs(S - f0)}\\,e^{-${z(k)}t}\\)`,
      falsch: anders([{ werte: [S, f0 - S], hinweis: 'Das Vorzeichen stimmt nicht: Aus \\(f(0) = S - c\\) folgt \\(c = S - f(0)\\).' }, { werte: [S, f0], hinweis: 'Der Anfangswert ist \\(f(0) = S - c\\), nicht \\(c\\) selbst.' }, { werte: [f0, S - f0], hinweis: 'Die Schranke \\(S\\) steht in der Differentialgleichung. Der Anfangswert ist nicht die Schranke.' }, { werte: [S - f0, S], hinweis: 'Die beiden Werte sind vertauscht: erst \\(S\\), dann \\(c\\).' }], [S, S - f0], 1e-6) }),
    zahlSchritt({ id: 'w', titel: 'Wert', frage: `Berechne \\(f(${t})\\) (auf zwei Nachkommastellen).`, felder: [{ label: `f(${t}) =`, soll: +w.toFixed(2) }], tol: 0.011, tipps: ['Setze \\(t\\) in die Lösungsfunktion aus Schritt 1 ein. Rechne zuerst den Exponenten aus.', `\\(f(${t}) = ${S} ${S - f0 < 0 ? '+' : '-'} ${Math.abs(S - f0)} \\cdot e^{-${z(k)} \\cdot ${t}}\\)`], loesung: `\\(f(${t}) ${gl(w)}\\)`,
      falsch: anders([{ werte: [S - (S - f0) * Math.exp(k * t)], hinweis: 'Im Exponenten steht \\(-k \\cdot t\\), also ein Minus.' }, { werte: [f0 * Math.exp(-k * t)], hinweis: 'Es klingt nicht \\(f(0)\\) ab, sondern der Abstand zur Schranke \\(S\\).' }, { werte: [(S - f0) * Math.exp(-k * t)], hinweis: 'Das ist nur der Abstandsterm \\(c\\,e^{-kt}\\). Er wird noch von \\(S\\) abgezogen.' }], [+w.toFixed(2)], 0.05) }),
  ];
  if (stufe !== 'leicht') schritte.push(zahlSchritt({ id: 't', titel: 'Zeitpunkt', frage: `Wann ist \\(f(t) = ${ziel}\\)? (auf zwei Nachkommastellen)`, felder: [{ label: 't =', soll: +tz.toFixed(2) }], tol: 0.011, tipps: [`Setze \\(f(t) = ${ziel}\\), stelle nach \\(e^{-${z(k)}t}\\) um und bilde dann auf beiden Seiten den natürlichen Logarithmus.`, `\\(e^{-${z(k)}t} = \\frac{${Math.abs(S - ziel)}}{${Math.abs(S - f0)}}\\), dann logarithmieren.`], falsch: anders([{ werte: [Math.log10((S - f0) / (S - ziel)) / k], hinweis: 'Zu \\(e\\) passt der natürliche Logarithmus \\(\\ln\\), nicht \\(\\lg\\).' }, { werte: [(S - f0) / (S - ziel) / k], hinweis: 'Du musst erst den Logarithmus anwenden.' }, { werte: [Math.log((S - f0) / (S - ziel))], hinweis: 'Du musst noch durch \\(k\\) teilen.' }, { werte: [Math.log((S - ziel) / (S - f0)) / k], hinweis: 'Prüfe das Vorzeichen: Aus \\(e^{-kt} = q\\) folgt \\(t = -\\frac{\\ln q}{k}\\).' }], [+tz.toFixed(2)], 0.05), loesung: `\\(t = \\frac{1}{${z(k)}}\\ln\\frac{${Math.abs(S - f0)}}{${Math.abs(S - ziel)}} \\approx ${z(tz)}\\)` }));
  return folge({ text: `${sache} Die Zeit \\(t\\) wird in ${einheit} gemessen.`, tex: `f'(t) = ${z(k)} \\cdot \\big(${S} - f(t)\\big),\\quad f(0) = ${f0}`, schritte });
}

const ARTEN = { wachstum, zerfall, beschraenkt };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(ARTEN));
  // ohne gewählte Art: jede Stufe steht für ein Wachstumsmodell
  if (!ARTEN[art]) art = { leicht: 'wachstum', mittel: 'zerfall', schwer: 'beschraenkt' }[stufe] || 'zerfall';
  return ARTEN[art](stufe || 'mittel');
}
