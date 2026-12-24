// Trainer: Funktionsklassen – Funktionsterm aus dem Graphen ablesen (Parameter erkennen)

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlGleich, zahlWert, dezTex } from '../gemeinsam.js';
import { einlesen, auswerten } from '../../core/ausdruck.js';
import { merke } from '../../core/diagnose.js';

export const titel = 'Parameter erkennen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const KLASSEN = {
  quadratisch: { text: '\\(x^2\\)', name: 'Parabel' },
  kubisch: { text: '\\(x^3\\)', name: 'kubische Potenzfunktion' },
  wurzel: { text: '\\(\\sqrt{x}\\)', name: 'Wurzelfunktion' },
  exp: { text: '\\(b^x\\)', name: 'Exponentialfunktion' },
  sin: { text: '\\(\\sin(x)\\)', name: 'Sinusfunktion' },
  log: { text: '\\(\\log_2(x)\\)', name: 'Logarithmusfunktion' },
};

const zahl = (v) => (Number.isInteger(v) ? String(v) : dezTex(v));
const vz = (v, mitPlus = true) => (v < 0 ? ` - ${zahl(-v)}` : mitPlus ? ` + ${zahl(v)}` : zahl(v));
const faktor = (a) => (a === 1 ? '' : a === -1 ? '-' : zahl(a));
const verschiebung = (c) => (c === 0 ? 'x' : `x${vz(-c)}`);
const klammer = (c) => (c === 0 ? 'x' : `\\left(x${vz(-c)}\\right)`);
const plusD = (d) => (d === 0 ? '' : vz(d));

const STUFEN = {
  leicht: ['quadratisch', 'quadratisch', 'wurzel', 'exp'],
  mittel: ['quadratisch', 'kubisch', 'wurzel', 'exp', 'exp', 'log'],
  schwer: ['quadratisch', 'kubisch', 'exp', 'sin', 'sin', 'log', 'wurzel'],
};

function erzeuge(stufe, art) {
  const k = ARTKLASSEN[art] ? art : wahl(STUFEN[stufe]);
  const leicht = stufe === 'leicht';
  const c = leicht && Math.random() < 0.5 ? 0 : stufe === 'schwer' ? wahl([-3, -2, -1, 1, 2, 3]) : zufall(-3, 3);
  const d = stufe === 'schwer' ? wahl([-3, -2, -1, 1, 2, 3]) : zufall(-3, 3);
  let a = leicht ? 1 : wahl(stufe === 'schwer' ? [1, 2, -1, -2, 0.5, -0.5, 3] : [1, 2, -1, 0.5, 2]);
  const g = { klasse: k, a, c, d };

  if (k === 'quadratisch' || k === 'kubisch') {
    const n = k === 'quadratisch' ? 2 : 3;
    g.f = (x) => a * (x - c) ** n + d;
    g.tex = `f(x) = ${faktor(a)}${klammer(c)}^${n}${plusD(d)}`;
    g.punkte = [{ x: c, y: d }, { x: c + 1, y: d + a }, { x: c - 1, y: d + a * (-1) ** n }];
  } else if (k === 'wurzel') {
    if (a < 0 && stufe !== 'schwer') a = Math.abs(a);
    g.a = a;
    g.f = (x) => (x >= c ? a * Math.sqrt(x - c) + d : NaN);
    g.tex = `f(x) = ${faktor(a)}\\sqrt{${verschiebung(c)}}${plusD(d)}`;
    g.punkte = [{ x: c, y: d }, { x: c + 1, y: d + a }, { x: c + 4, y: d + 2 * a }];
  } else if (k === 'exp') {
    const b = leicht ? 2 : wahl([2, 3, 0.5, 2]);
    g.b = b;
    if (Math.abs(a) === 0.5) a = stufe === 'schwer' ? -1 : 1;
    // f(-1), f(0), f(1) sollen im Bild bleiben
    while (Math.abs(a) * Math.max(b, 1 / b) > 6) a = Math.sign(a);
    g.a = a;
    g.f = (x) => a * b ** x + d;
    g.tex = `f(x) = ${faktor(a)}${a === 1 || a === -1 ? '' : '\\cdot '}${b === 0.5 ? '0{,}5' : b}^{x}${plusD(d)}`;
    g.punkte = [{ x: 0, y: a + d }, { x: 1, y: a * b + d }, { x: -1, y: a / b + d }];
  } else if (k === 'sin') {
    // leicht: nur Streckung; mittel: mit Mittellinie; schwer: zusätzlich Verschiebung in x-Richtung
    const b = wahl(leicht ? [1, 2] : [1, 2, Math.PI / 2, Math.PI]);
    const aa = wahl(leicht ? [1, 2, 3] : [1, 2, 3, 1.5]);
    const cc = stufe === 'mittel' || leicht ? 0 : b >= Math.PI / 2 ? wahl([-1, 1]) : wahl([Math.PI / 2, -Math.PI / 2]);
    Object.assign(g, { a: aa, b, c: cc, d: leicht ? 0 : stufe === 'mittel' ? wahl([-1, 1, 2]) : zufall(-1, 2) });
    const T = (2 * Math.PI) / b;
    g.T = T;
    g.f = (x) => g.a * Math.sin(b * (x - g.c)) + g.d;
    const bTex = b === 1 ? '' : b === 2 ? '2' : b === Math.PI ? '\\pi ' : '\\tfrac{\\pi}{2}';
    const cTex = g.c === 0 ? 'x' : Math.abs(g.c) === Math.PI / 2 ? `x ${g.c > 0 ? '-' : '+'} \\tfrac{\\pi}{2}` : `x${vz(-g.c)}`;
    g.tex = `f(x) = ${faktor(g.a)}\\sin\\left(${bTex}${b === 1 || g.c === 0 ? cTex : `\\left(${cTex}\\right)`}\\right)${plusD(g.d)}`;
    g.punkte = [{ x: g.c, y: g.d }, { x: g.c + T / 4, y: g.d + g.a }, { x: g.c + (3 * T) / 4, y: g.d - g.a }];
  } else {
    // log2
    g.f = (x) => (x > c ? a * Math.log2(x - c) + d : NaN);
    g.tex = `f(x) = ${faktor(a)}${a === 1 || a === -1 ? '' : '\\cdot '}\\log_2\\left(${verschiebung(c)}\\right)${plusD(d)}`;
    g.punkte = [{ x: c + 1, y: d }, { x: c + 2, y: d + a }, { x: c + 4, y: d + 2 * a }];
  }
  return g;
}

const ARTKLASSEN = { quadratisch: 'Quadratische Funktionen', kubisch: 'Kubische Funktionen', wurzel: 'Wurzelfunktionen', exp: 'Exponentialfunktionen', log: 'Logarithmusfunktionen', sin: 'Sinusfunktionen' };
export const arten = Object.entries(ARTKLASSEN).map(([id, titel]) => ({ id, titel }));
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(ARTKLASSEN));
  const g = erzeuge(stufe, art);
  const k = g.klasse;
  const fertig = [];
  const optionen = Object.entries(KLASSEN).map(([id, v]) => ({ id, text: v.text }));
  const piText = (v) => {
    const q = v / Math.PI;
    if (Math.abs(q - Math.round(q * 2) / 2) < 1e-9 && q !== 0) return `${q === 1 ? '' : q === -1 ? '-' : q === 0.5 ? '\\tfrac{1}{2}' : q === -0.5 ? '-\\tfrac{1}{2}' : zahl(q)}\\pi`;
    return zahl(v);
  };

  const S = {
    klasse: () => ({
      id: 'klasse', titel: 'Grundfunktion erkennen',
      frage: 'Welche Grundfunktion steckt in dem Graphen?',
      eingabe: { art: 'auswahl', optionen },
      pruefe: (v) => (v === k ? { ok: true } : { ok: false, hinweis: {
        quadratisch: 'Eine Parabel ist symmetrisch zu einer senkrechten Achse.',
        kubisch: 'Eine kubische Funktion hat einen Wendepunkt in der Mitte und geht von unten nach oben (oder umgekehrt).',
        wurzel: 'Eine Wurzelfunktion beginnt an einem Punkt und wächst immer langsamer.',
        exp: 'Eine Exponentialfunktion nähert sich auf einer Seite einer waagerechten Linie (Asymptote).',
        sin: 'Eine Sinusfunktion wiederholt sich (Wellenform).',
        log: 'Eine Logarithmusfunktion hat eine senkrechte Asymptote und wächst immer langsamer.',
      }[v] }),
      tipps: ['Achte auf Symmetrie, Asymptoten und Wiederholungen.', {
        quadratisch: 'Frage dich: Gibt es einen tiefsten oder höchsten Punkt, und ist der Graph links und rechts davon spiegelbildlich?',
        kubisch: 'Frage dich: Geht der Graph auf der einen Seite nach oben, auf der anderen nach unten, mit einer flachen Stelle in der Mitte?',
        wurzel: 'Frage dich: Beginnt der Graph an einem Punkt und gibt es links davon gar keinen Graphen?',
        exp: 'Frage dich: Nähert sich der Graph auf einer Seite einer waagerechten Linie, ohne sie zu berühren, und steigt auf der anderen Seite immer steiler?',
        sin: 'Frage dich: Wiederholt sich das Muster immer wieder, mit gleich hohen Hoch- und Tiefpunkten?',
        log: 'Frage dich: Gibt es eine senkrechte Linie, der sich der Graph nähert, und wächst er danach immer langsamer?',
      }[k]],
      loesung: `${KLASSEN[k].name}: ${KLASSEN[k].text}`, loesungWert: k,
      zusammenfassung: () => `${KLASSEN[k].name}: ${KLASSEN[k].text}`,
    }),

    // Verschiebung (Potenz, Wurzel)
    verschiebung: () => {
      const wo = k === 'wurzel' ? 'Anfangspunkt' : k === 'kubisch' ? 'Wendepunkt (Symmetriezentrum)' : 'Scheitelpunkt';
      return {
        id: 'cd', titel: 'Verschiebung ablesen',
        frage: `Lies den ${wo} ab. Um wie viel ist der Graph nach rechts (\\(c\\)) und nach oben (\\(d\\)) verschoben?`,
        eingabe: { art: 'felder', felder: [{ name: 'c', label: 'c =' }, { name: 'd', label: 'd =' }] },
        pruefe: (w) => {
          if (zahlGleich(w.c, g.c) && zahlGleich(w.d, g.d)) return { ok: true };
          if (zahlGleich(w.c, -g.c) && zahlGleich(w.d, g.d)) return { ok: false, hinweis: 'Vorzeichen von \\(c\\): Nach rechts verschoben heißt \\(x - c\\) mit positivem \\(c\\).' };
          if (zahlGleich(w.c, g.d) && zahlGleich(w.d, g.c)) return { ok: false, hinweis: '\\(c\\) ist die Verschiebung nach rechts (x), \\(d\\) nach oben (y).' };
          if (zahlGleich(w.c, g.c) && zahlGleich(w.d, -g.d)) return { ok: false, hinweis: '\\(d\\) ist die Höhe des Punktes über der x-Achse: Liegt er darunter, ist \\(d\\) negativ.' };
          if (zahlGleich(w.c, g.c) || zahlGleich(w.d, g.d)) return { ok: false, hinweis: `Ein Wert stimmt schon: ${zahlGleich(w.c, g.c) ? '\\(c\\)' : '\\(d\\)'}. Lies den anderen am Graphen ab.` };
          return { ok: false, hinweis: `Der ${wo} liegt bei \\((c \\mid d)\\).` };
        },
        tipps: [`Der ${wo} der Grundfunktion liegt bei \\((0 \\mid 0)\\).`, `Lies beim ${wo} die x-Koordinate (\\(c\\)) und die y-Koordinate (\\(d\\)) ab.`],
        loesung: `\\(c = ${zahl(g.c)},\\; d = ${zahl(g.d)}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(c = ${zahl(g.c)},\\; d = ${zahl(g.d)}\\)`,
      };
    },

    streckung: () => ({
      id: 'a', titel: 'Streckfaktor',
      frage: k === 'wurzel'
        ? `Gehe vom Anfangspunkt 1 nach rechts: Um wie viel steigt (oder fällt) der Graph? Das ist \\(a\\).`
        : k === 'log'
          ? `Verdopple den Abstand zur Asymptote (von \\(x = ${zahl(g.c + 1)}\\) nach \\(x = ${zahl(g.c + 2)}\\)): Um wie viel ändert sich \\(y\\)? Das ist \\(a\\).`
          : `Gehe vom ${k === 'kubisch' ? 'Wendepunkt' : 'Scheitelpunkt'} 1 nach rechts: Um wie viel geht der Graph nach oben oder unten? Das ist \\(a\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }] },
      pruefe: (w) => (zahlGleich(w.a, g.a) ? { ok: true }
        : zahlGleich(w.a, -g.a) ? { ok: false, hinweis: 'Achte auf das Vorzeichen: Geht der Graph nach unten, ist \\(a\\) negativ.' }
        : g.d !== 0 && zahlGleich(w.a, g.d + g.a) ? { ok: false, hinweis: 'Das ist die Höhe über der x-Achse. Gefragt ist die Änderung gegenüber dem Anfangs-, Scheitel- bzw. Ausgangspunkt.' }
        : (k === 'wurzel' || k === 'log') && zahlGleich(w.a, 2 * g.a) ? { ok: false, hinweis: 'Das ist die Änderung über zu viele Schritte. Gehe nur einen Schritt vom Ausgangspunkt aus bzw. verdopple den Abstand genau einmal.' }
        : k === 'quadratisch' && zahlGleich(w.a, 4 * g.a) ? { ok: false, hinweis: 'Das ist die Höhe nach 2 Schritten. Eine Parabel steigt nicht gleichmäßig – gehe genau 1 nach rechts.' }
        : k === 'kubisch' && zahlGleich(w.a, 8 * g.a) ? { ok: false, hinweis: 'Das ist die Höhe nach 2 Schritten. Der Graph steigt nicht gleichmäßig – gehe genau 1 nach rechts.' }
        : { ok: false, hinweis: 'Zähle die Kästchen vom Ausgangspunkt aus.' }),
      tipps: [`Ohne Streckung ginge es genau 1 nach oben. Ist es mehr, ist \\(|a| > 1\\).`, k === 'log' ? `Bei \\(x = ${zahl(g.c + 1)}\\) liegt der Graph bei \\(y = ${zahl(g.d)}\\). Lies die Höhe bei \\(x = ${zahl(g.c + 2)}\\) ab – der Unterschied ist \\(a\\).` : `Der Ausgangspunkt liegt bei \\((${zahl(g.c)} \\mid ${zahl(g.d)})\\). Lies die Höhe bei \\(x = ${zahl(g.c + 1)}\\) ab – der Unterschied zu \\(y = ${zahl(g.d)}\\) ist \\(a\\).`],
      loesung: `\\(a = ${zahl(g.a)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(a = ${zahl(g.a)}\\)`,
    }),

    // Exponentialfunktion
    asymptote: () => ({
      id: 'd', titel: 'Asymptote',
      frage: 'Welcher waagerechten Linie \\(y = d\\) nähert sich der Graph?',
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd =' }] },
      pruefe: (w) => (zahlGleich(w.d, g.d) ? { ok: true }
        : zahlGleich(w.d, g.a + g.d) ? { ok: false, hinweis: 'Das ist der Schnittpunkt mit der y-Achse (\\(f(0)\\)). Die Asymptote ist die Linie, der sich der Graph nur nähert.' }
        : { ok: false, hinweis: 'Schau, wohin der Graph auf der flachen Seite läuft.' }),
      tipps: ['Bei \\(b^x\\) allein ist die Asymptote die x-Achse (\\(y = 0\\)).', 'Gehe in Gedanken weit nach links: In welcher Höhe läuft der Graph dort fast waagerecht entlang? Diese Höhe ist \\(d\\).'],
      loesung: `\\(y = ${zahl(g.d)}\\)`, loesungWert: true,
      zusammenfassung: () => `Asymptote \\(y = ${zahl(g.d)}\\)`,
    }),
    expA: () => ({
      id: 'a', titel: 'Startwert',
      frage: `Lies \\(f(0)\\) ab. Dann ist \\(a = f(0) - d\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }] },
      pruefe: (w) => (zahlGleich(w.a, g.a) ? { ok: true }
        : zahlGleich(w.a, g.a + g.d) ? { ok: false, hinweis: 'Das ist \\(f(0)\\). Ziehe noch \\(d\\) ab.' }
        : g.d !== 0 && zahlGleich(w.a, g.a + 2 * g.d) ? { ok: false, hinweis: 'Du musst \\(d\\) abziehen, nicht addieren: \\(a = f(0) - d\\).' }
        : { ok: false, hinweis: '\\(f(0) = a \\cdot b^0 + d = a + d\\).' }),
      tipps: ['\\(f(0) = a \\cdot b^0 + d = a + d\\), also \\(a = f(0) - d\\).', `\\(f(0) = ${zahl(g.a + g.d)}\\) und \\(d = ${zahl(g.d)}\\) kennst du schon.`],
      loesung: `\\(a = ${zahl(g.a + g.d)} - (${zahl(g.d)}) = ${zahl(g.a)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(a = ${zahl(g.a)}\\)`,
    }),
    expB: () => ({
      id: 'b', titel: 'Wachstumsfaktor',
      frage: 'Gehe 1 nach rechts: Mit welchem Faktor \\(b\\) wird der Abstand zur Asymptote multipliziert?',
      eingabe: { art: 'felder', felder: [{ name: 'b', label: 'b =' }] },
      pruefe: (w) => (zahlGleich(w.b, g.b) ? { ok: true }
        : zahlGleich(w.b, 1 / g.b) ? { ok: false, hinweis: 'Andersherum: von \\(x = 0\\) nach \\(x = 1\\).' }
        : g.d !== 0 && zahlGleich(w.b, (g.a * g.b + g.d) / (g.a + g.d)) ? { ok: false, hinweis: 'Ziehe zuerst \\(d\\) ab: Der Faktor gilt für den Abstand zur Asymptote, nicht für die Höhe über der x-Achse.' }
        : zahlGleich(w.b, g.a * (g.b - 1)) ? { ok: false, hinweis: 'Bei einer Exponentialfunktion wird multipliziert, nicht addiert: Teile die beiden Abstände, statt sie zu subtrahieren.' }
        : zahlGleich(w.b, g.b - 1) ? { ok: false, hinweis: 'Das ist der Zuwachs. \\(b\\) ist der Faktor: Die neue Größe ist das \\(b\\)-Fache der alten, also \\(b = 1 + \\) Zuwachs.' }
        : { ok: false, hinweis: '\\(b = \\dfrac{f(1) - d}{f(0) - d}\\)' }),
      tipps: ['Gehe von \\(x = 0\\) nach \\(x = 1\\): Wie ändert sich der Abstand zur Asymptote? Der Faktor dieser Änderung ist \\(b\\).', `Lies \\(f(1)\\) am Graphen ab und berechne den Abstand zur Asymptote \\(y = ${zahl(g.d)}\\). Teile ihn durch den Abstand bei \\(x = 0\\).`],
      loesung: `\\(b = ${zahl(g.b)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(b = ${zahl(g.b)}\\)`,
    }),

    // Sinus
    mittellinie: () => ({
      id: 'd', titel: 'Mittellinie',
      frage: 'Um welche waagerechte Linie \\(y = d\\) schwingt der Graph?',
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd =' }] },
      pruefe: (w) => (zahlGleich(w.d, g.d) ? { ok: true }
        : zahlGleich(w.d, g.d + g.a) || zahlGleich(w.d, g.d - g.a) ? { ok: false, hinweis: 'Das ist die Höhe eines Hoch- bzw. Tiefpunkts. Die Mittellinie liegt genau zwischen beiden.' }
        : g.d !== 0 && zahlGleich(w.d, g.a) ? { ok: false, hinweis: 'Das ist der Abstand von der Mittellinie (Amplitude), nicht ihre Höhe. Gesucht ist, bei welchem \\(y\\) die Mittellinie verläuft.' }
        : { ok: false, hinweis: 'Mitte zwischen höchstem und tiefstem Wert.' }),
      tipps: ['\\(d = \\frac{y_{max} + y_{min}}{2}\\): die Mitte zwischen höchstem und tiefstem Wert.', `Hochpunkte bei \\(y = ${zahl(g.d + g.a)}\\), Tiefpunkte bei \\(y = ${zahl(g.d - g.a)}\\).`],
      loesung: `\\(d = ${zahl(g.d)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(d = ${zahl(g.d)}\\)`,
    }),
    amplitude: () => ({
      id: 'a', titel: 'Amplitude',
      frage: 'Wie weit geht der Graph über die Mittellinie hinaus? Das ist \\(a\\).',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }] },
      pruefe: (w) => (zahlGleich(w.a, g.a) ? { ok: true }
        : zahlGleich(w.a, 2 * g.a) ? { ok: false, hinweis: 'Das ist der ganze Abstand von unten nach oben – nimm die Hälfte.' }
        : g.d !== 0 && zahlGleich(w.a, g.d + g.a) ? { ok: false, hinweis: 'Das ist die Höhe des Hochpunkts über der x-Achse. Gefragt ist der Abstand zur Mittellinie.' }
        : { ok: false, hinweis: 'Abstand vom Hochpunkt zur Mittellinie.' }),
      tipps: ['\\(a = \\frac{y_{max} - y_{min}}{2}\\)', `Die Mittellinie liegt bei \\(y = ${zahl(g.d)}\\). Miss von dort senkrecht bis zum höchsten Punkt.`],
      loesung: `\\(a = ${zahl(g.a)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(a = ${zahl(g.a)}\\)`,
    }),
    periode: () => ({
      id: 'b', titel: 'Periode',
      frage: 'Nach welcher Länge \\(T\\) wiederholt sich der Graph? Daraus folgt \\(b = \\frac{2\\pi}{T}\\). Gib \\(b\\) an.',
      eingabe: { art: 'felder', felder: [{ name: 'b', label: 'b =' }] },
      pruefe: (w) => (zahlGleich(w.b, g.b, 1e-6) ? { ok: true }
        : zahlGleich(w.b, g.T, 1e-6) ? { ok: false, hinweis: 'Das ist die Periode \\(T\\). Gesucht ist \\(b = \\frac{2\\pi}{T}\\).' }
        : zahlGleich(w.b, 2 * g.b, 1e-6) ? { ok: false, hinweis: 'Das gehört zur halben Periode. Die Periode ist der Abstand von Hochpunkt zu Hochpunkt, nicht zum Tiefpunkt.' }
        : zahlGleich(w.b, g.b / 2, 1e-6) ? { ok: false, hinweis: 'Das gehört zur doppelten Periode. Die Periode reicht von Hochpunkt zum nächsten Hochpunkt.' }
        : zahlGleich(w.b, 1 / g.T, 1e-6) || zahlGleich(w.b, 2 * Math.PI * g.T, 1e-6) ? { ok: false, hinweis: 'Die Formel lautet \\(b = \\frac{2\\pi}{T}\\): \\(2\\pi\\) geteilt durch die Periode.' }
        : { ok: false, hinweis: 'Miss von einem Hochpunkt zum nächsten. Du kannst \\(\\pi\\) eintippen.' }),
      tipps: ['\\(T\\) ist der Abstand zweier benachbarter Hochpunkte, danach \\(b = \\frac{2\\pi}{T}\\).', `\\(T = ${piText(g.T)}\\)`],
      loesung: `\\(T = ${piText(g.T)} \\Rightarrow b = ${piText(g.b)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(b = ${piText(g.b)}\\)`,
    }),
    phase: () => ({
      id: 'c', titel: 'Verschiebung',
      frage: 'Wo schneidet der Graph die Mittellinie steigend? Das ist die Verschiebung \\(c\\) nach rechts.',
      eingabe: { art: 'felder', felder: [{ name: 'c', label: 'c =' }] },
      pruefe: (w) => {
        const v = zahlWert(w.c);
        if (!Number.isFinite(v)) return { ok: false, hinweis: 'Bitte eine Zahl eingeben (auch π geht).' };
        const r = ((v - g.c) / g.T) % 1;
        if (Math.abs(r) < 1e-6 || Math.abs(Math.abs(r) - 1) < 1e-6) return { ok: true };
        const bei = (z) => { const q = (v - z) / g.T; return Math.abs(q - Math.round(q)) < 1e-6; };
        if (bei(g.c + g.T / 4)) return { ok: false, hinweis: 'Das ist die Stelle eines Hochpunkts. Gesucht ist die Stelle auf der Mittellinie, an der der Graph nach oben geht.' };
        if (bei(g.c + g.T / 2)) return { ok: false, hinweis: 'Dort kreuzt der Graph die Mittellinie fallend, also von oben nach unten. Gesucht ist die steigende Stelle.' };
        if (bei(g.c + (3 * g.T) / 4)) return { ok: false, hinweis: 'Das ist die Stelle eines Tiefpunkts. Gesucht ist die Stelle auf der Mittellinie, an der der Graph nach oben geht.' };
        if (g.c !== 0 && bei(-g.c)) return { ok: false, hinweis: 'Vorzeichen prüfen: Liegt die Stelle rechts von der y-Achse, ist \\(c\\) positiv, links davon negativ.' };
        return { ok: false, hinweis: 'Suche eine Stelle, an der der Graph die Mittellinie von unten nach oben kreuzt.' };
      },
      tipps: ['\\(\\sin(x)\\) beginnt bei \\(x = 0\\) auf der Mittellinie und steigt.', `Die Mittellinie ist \\(y = ${zahl(g.d)}\\). Suche eine Stelle auf dieser Höhe, an der der Graph nach oben geht – ihre \\(x\\)-Koordinate ist \\(c\\).`],
      loesung: `\\(c = ${piText(g.c)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(c = ${piText(g.c)}\\)`,
    }),

    // Logarithmus
    logAsymptote: () => ({
      id: 'c', titel: 'Senkrechte Asymptote',
      frage: 'Welcher senkrechten Linie \\(x = c\\) nähert sich der Graph?',
      eingabe: { art: 'felder', felder: [{ name: 'c', label: 'c =' }] },
      pruefe: (w) => (zahlGleich(w.c, g.c) ? { ok: true }
        : zahlGleich(w.c, g.c + 1) ? { ok: false, hinweis: 'Das ist nicht die Asymptote. Sie liegt links davon, dort, wo der Graph aufhört.' }
        : g.c !== g.d && zahlGleich(w.c, g.d) ? { ok: false, hinweis: 'Das ist eine Höhe (\\(y\\)). Die senkrechte Asymptote ist eine Stelle auf der \\(x\\)-Achse.' }
        : { ok: false, hinweis: 'Links davon gibt es keinen Graphen.' }),
      tipps: ['Bei \\(\\log_2(x)\\) ist es die y-Achse \\(x = 0\\).', 'Der Graph ist nur rechts von einer senkrechten Linie definiert. Bei welchem \\(x\\) hört er nach links auf, ohne die Linie je zu berühren?'],
      loesung: `\\(x = ${zahl(g.c)}\\)`, loesungWert: true,
      zusammenfassung: () => `Asymptote \\(x = ${zahl(g.c)}\\)`,
    }),
    logD: () => ({
      id: 'd', titel: 'Verschiebung nach oben',
      frage: `Lies \\(f(${zahl(g.c + 1)})\\) ab – eine Einheit rechts der Asymptote. Das ist \\(d\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd =' }] },
      pruefe: (w) => (zahlGleich(w.d, g.d) ? { ok: true }
        : g.a !== 0 && zahlGleich(w.d, g.d + g.a) ? { ok: false, hinweis: `Das ist die Höhe bei \\(x = ${zahl(g.c + 2)}\\). Gemeint ist die Stelle \\(x = ${zahl(g.c + 1)}\\), einen Schritt rechts der Asymptote.` }
        : g.c !== 0 && Number.isFinite(g.f(1)) && zahlGleich(w.d, g.f(1)) ? { ok: false, hinweis: `Du hast bei \\(x = 1\\) abgelesen. Gemeint ist \\(x = ${zahl(g.c + 1)}\\), eine Einheit rechts der Asymptote.` }
        : { ok: false, hinweis: '\\(\\log_2(1) = 0\\), also ist dort \\(f = d\\).' }),
      tipps: ['\\(\\log_2(1) = 0\\)', `Gehe bei \\(x = ${zahl(g.c + 1)}\\) senkrecht zum Graphen und lies die \\(y\\)-Koordinate ab.`],
      loesung: `\\(d = ${zahl(g.d)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(d = ${zahl(g.d)}\\)`,
    }),

    term: () => ({
      id: 'term', titel: 'Funktionsterm',
      frage: 'Setze alles zusammen: Wie lautet \\(f(x)\\)?',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 'f(x) =', breit: true, platzhalter: 'Term' }] },
      pruefe: (w) => {
        // log₂ als ln(…)/ln(2) lesen
        const ein = w.t.replace(/log_?\{?2\}?\s*\(|log₂\s*\(|ld\s*\(/gi, '(1/ln(2))*ln(');
        return pruefeTerm(ein, g);
      },
      tipps: ['Grundform: \\(f(x) = a \\cdot g(x - c) + d\\)', `Du hast bestimmt: ${paramText(g, piText)}. Setze sie ein; in der Klammer steht \\(x - c\\), das Vorzeichen von \\(c\\) wird also umgekehrt.`],
      loesung: `\\(${g.tex}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${g.tex}\\)`,
    }),
  };

  const reihenfolge = {
    quadratisch: ['klasse', 'verschiebung', 'streckung', 'term'],
    kubisch: ['klasse', 'verschiebung', 'streckung', 'term'],
    wurzel: ['klasse', 'verschiebung', 'streckung', 'term'],
    exp: ['klasse', 'asymptote', 'expA', 'expB', 'term'],
    sin: ['klasse', 'mittellinie', 'amplitude', 'periode', 'phase', 'term'],
    log: ['klasse', 'logAsymptote', 'logD', 'streckung', 'term'],
  }[k];

  // Ausschnitt so wählen, dass alle Ablesepunkte zu sehen sind
  const ys = g.punkte.slice(0, k === 'wurzel' || k === 'log' ? 2 : 3).map((p) => p.y).concat(g.d);
  const yLo = Math.min(...ys), yHi = Math.max(...ys);
  const sichtbarePunkte = g.punkte.map((p) => ({ ...p, farbe: '#0f172a', r: 4.5 }));
  return {
    g,
    text: 'Bestimme den Funktionsterm des Graphen.',
    tex: null,
    grafik: {
      funktionen: [{ f: g.f, farbe: FARBEN[0] }],
      punkte: [],
      mitte: { x: k === 'sin' ? g.c + g.T / 2 : k === 'exp' ? 0 : g.c + (k === 'wurzel' || k === 'log' ? 3 : 0), y: k === 'sin' ? g.d : (yLo + yHi) / 2 },
      einheiten: k === 'sin' ? { x: Math.max(10, g.T * 1.6), y: Math.max(8, 2 * g.a + 3) } : { x: 11, y: Math.max(9, yHi - yLo + 3) },
    },
    // Die Markierungen (Scheitel, Asymptoten-Punkte …) würden die gesuchten Werte verraten: erst nach dem letzten Schritt
    nachSchritt: (sid) => (sid === 'term' ? { punkte: sichtbarePunkte } : null),
    naechster() {
      const n = reihenfolge.find((x) => !fertig.includes(x));
      if (!n) return null;
      fertig.push(n);
      return S[n]();
    },
  };
}

const paramText = (g, piText) => {
  const k = g.klasse;
  if (k === 'exp') return `\\(a = ${zahl(g.a)},\\; b = ${zahl(g.b)},\\; d = ${zahl(g.d)}\\)`;
  if (k === 'sin') return `\\(a = ${zahl(g.a)},\\; b = ${piText(g.b)},\\; c = ${piText(g.c)},\\; d = ${zahl(g.d)}\\)`;
  return `\\(a = ${zahl(g.a)},\\; c = ${zahl(g.c)},\\; d = ${zahl(g.d)}\\)`;
};

// typische Fehlversuche beim Zusammensetzen: { f, hinweis }
function fehlTerme(g) {
  const { a, c, d, klasse: k } = g;
  const L = [];
  const vorz = (f, h) => L.push({ f, hinweis: h });
  const VZ = 'Das Vorzeichen von \\(c\\) ist vertauscht: Nach rechts verschoben heißt \\(x - c\\) in der Klammer.';
  if (k === 'quadratisch' || k === 'kubisch') {
    const n = k === 'quadratisch' ? 2 : 3;
    if (c !== 0) vorz((x) => a * (x + c) ** n + d, VZ);
    if (d !== 0) { vorz((x) => a * (x - c) ** n, 'Die Verschiebung nach oben \\(d\\) fehlt: Sie wird hinter der Potenz addiert.'); vorz((x) => a * (x - c + d) ** n, '\\(d\\) gehört nicht in die Klammer: Die Verschiebung nach oben wird hinter der Potenz addiert.'); }
    if (a !== 1) { vorz((x) => (x - c) ** n + d, 'Der Streckfaktor \\(a\\) fehlt vor der Klammer.'); vorz((x) => (a * (x - c)) ** n + d, 'Der Faktor \\(a\\) steht vor der Potenz, nicht in der Klammer: erst potenzieren, dann mit \\(a\\) multiplizieren.'); }
  } else if (k === 'wurzel') {
    if (c !== 0) vorz((x) => a * Math.sqrt(x + c) + d, VZ);
    if (d !== 0) { vorz((x) => a * Math.sqrt(x - c), 'Die Verschiebung nach oben \\(d\\) fehlt: Sie wird hinter der Wurzel addiert.'); vorz((x) => a * Math.sqrt(x - c + d), '\\(d\\) gehört nicht unter die Wurzel: Die Verschiebung nach oben wird hinter der Wurzel addiert.'); }
    if (a !== 1) vorz((x) => Math.sqrt(x - c) + d, 'Der Streckfaktor \\(a\\) fehlt vor der Wurzel.');
  } else if (k === 'exp') {
    const b = g.b;
    if (d !== 0) vorz((x) => a * b ** x, 'Die Verschiebung nach oben \\(d\\) (die Asymptote) fehlt.');
    if (a !== 1) { vorz((x) => b ** x + d, 'Der Faktor \\(a\\) fehlt vor der Potenz.'); vorz((x) => (a * b) ** x + d, '\\(a\\) steht vor der Potenz, nicht in der Basis: \\(a \\cdot b^x\\), nicht \\((ab)^x\\).'); }
    vorz((x) => a * b * x + d, 'Bei einer Exponentialfunktion steht \\(x\\) im Exponenten: \\(b^x\\), nicht \\(b \\cdot x\\).');
  } else if (k === 'sin') {
    const b = g.b;
    if (c !== 0) { vorz((x) => a * Math.sin(b * (x + c)) + d, VZ); vorz((x) => a * Math.sin(b * x - c) + d, 'Die Verschiebung \\(c\\) gehört in die Klammer mit \\(x\\): \\(\\sin(b \\cdot (x - c))\\), nicht \\(\\sin(bx - c)\\).'); }
    if (d !== 0) vorz((x) => a * Math.sin(b * (x - c)), 'Die Verschiebung nach oben \\(d\\) (die Mittellinie) fehlt.');
    if (b !== g.T) vorz((x) => a * Math.sin(g.T * (x - c)) + d, 'In den Term kommt \\(b = \\frac{2\\pi}{T}\\), nicht die Periode \\(T\\) selbst.');
    if (b !== 1) vorz((x) => a * Math.sin(x - c) + d, 'Der Faktor \\(b\\) vor \\(x\\) im Sinus fehlt.');
    if (a !== 1) vorz((x) => Math.sin(b * (x - c)) + d, 'Die Amplitude \\(a\\) fehlt vor dem Sinus.');
  } else {
    if (c !== 0) vorz((x) => a * Math.log2(x + c) + d, VZ);
    if (d !== 0) { vorz((x) => a * Math.log2(x - c), 'Die Verschiebung nach oben \\(d\\) fehlt: Sie wird hinter dem Logarithmus addiert.'); vorz((x) => a * Math.log2(x - c + d), '\\(d\\) gehört nicht in das Argument: Die Verschiebung nach oben wird hinter dem Logarithmus addiert.'); }
    if (a !== 1) vorz((x) => Math.log2(x - c) + d, 'Der Streckfaktor \\(a\\) fehlt vor dem Logarithmus.');
  }
  return L;
}

const stellenFuer = (g) => Array.from({ length: 30 }, (_, i) => g.c + 0.3 + i * 0.37);

// Term an vielen Stellen mit f vergleichen (nur Stellen, an denen f definiert ist)
function passt(baum, f, xs) {
  let geprueft = 0;
  for (const x of xs) {
    const soll = f(x);
    if (!Number.isFinite(soll)) continue;
    let ist;
    try { ist = auswerten(baum, { x }); } catch { return false; }
    if (!Number.isFinite(ist) || Math.abs(ist - soll) > 1e-6 * Math.max(1, Math.abs(soll))) return false;
    geprueft++;
  }
  return geprueft > 5;
}

// Term prüfen: an vielen Stellen im Definitionsbereich vergleichen
function pruefeTerm(ein, g) {
  let baum;
  try { baum = einlesen(ein); } catch (e) { return { ok: false, hinweis: e.message }; }
  const xs = stellenFuer(g);
  let geprueft = 0;
  for (const x of xs) {
    const soll = g.f(x);
    if (!Number.isFinite(soll)) continue;
    try { auswerten(baum, { x }); } catch { return { ok: false, hinweis: 'Im Term darf nur \\(x\\) als Variable vorkommen.' }; }
    geprueft++;
  }
  if (passt(baum, g.f, xs)) return { ok: true };
  if (geprueft <= 5) return { ok: false, hinweis: 'Der Term ist nicht lesbar.' };
  for (const fe of fehlTerme(g)) if (passt(baum, fe.f, xs)) return { ok: false, hinweis: fe.hinweis };
  merke({ art: 'term', a: (w) => auswerten(baum, w), b: (w) => g.f(w.x), vars: ['x'], xs: xs.filter((x) => Number.isFinite(g.f(x))) });
  return { ok: false, hinweis: 'Der Graph deines Terms passt noch nicht. Prüfe Vorzeichen und Klammern.' };
}
