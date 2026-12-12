// Trainer: Funktionsklassen – Funktionsterm aus dem Graphen ablesen (Parameter erkennen)

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, zahlGleich, zahlWert, dezTex } from '../gemeinsam.js';
import { einlesen, auswerten } from '../../core/ausdruck.js';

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

function erzeuge(stufe) {
  const k = wahl(STUFEN[stufe]);
  const leicht = stufe === 'leicht';
  const c = leicht && Math.random() < 0.5 ? 0 : zufall(-3, 3);
  const d = zufall(-3, 3);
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
    if (Math.abs(a) === 0.5) a = 1;
    g.a = a;
    g.f = (x) => a * b ** x + d;
    g.tex = `f(x) = ${faktor(a)}${a === 1 || a === -1 ? '' : '\\cdot '}${b === 0.5 ? '0{,}5' : b}^{x}${plusD(d)}`;
    g.punkte = [{ x: 0, y: a + d }, { x: 1, y: a * b + d }, { x: -1, y: a / b + d }];
  } else if (k === 'sin') {
    const b = wahl([1, 2, Math.PI / 2, Math.PI]);
    const aa = wahl([1, 2, 3, 1.5]);
    const cc = b >= Math.PI / 2 ? zufall(-1, 1) : wahl([0, Math.PI / 2, -Math.PI / 2, 0]);
    Object.assign(g, { a: aa, b, c: cc, d: zufall(-1, 2) });
    const T = (2 * Math.PI) / b;
    g.T = T;
    g.f = (x) => g.a * Math.sin(b * (x - g.c)) + g.d;
    const bTex = b === 1 ? '' : b === 2 ? '2' : b === Math.PI ? '\\pi' : '\\tfrac{\\pi}{2}';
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

export function neueAufgabe(stufe) {
  const g = erzeuge(stufe);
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
      tipps: ['Achte auf Symmetrie, Asymptoten und Wiederholungen.'],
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
          return { ok: false, hinweis: `Der ${wo} liegt bei \\((c \\mid d)\\).` };
        },
        tipps: [`Der ${wo} der Grundfunktion liegt bei \\((0 \\mid 0)\\).`, `Hier liegt er bei \\((${zahl(g.c)} \\mid ${zahl(g.d)})\\).`],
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
        : { ok: false, hinweis: 'Zähle die Kästchen vom markierten Punkt aus.' }),
      tipps: [`Ohne Streckung ginge es genau 1 nach oben. Ist es mehr, ist \\(|a| > 1\\).`],
      loesung: `\\(a = ${zahl(g.a)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(a = ${zahl(g.a)}\\)`,
    }),

    // Exponentialfunktion
    asymptote: () => ({
      id: 'd', titel: 'Asymptote',
      frage: 'Welcher waagerechten Linie \\(y = d\\) nähert sich der Graph?',
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd =' }] },
      pruefe: (w) => (zahlGleich(w.d, g.d) ? { ok: true } : { ok: false, hinweis: 'Schau, wohin der Graph auf der flachen Seite läuft.' }),
      tipps: ['Bei \\(b^x\\) allein ist die Asymptote die x-Achse (\\(y = 0\\)).'],
      loesung: `\\(y = ${zahl(g.d)}\\)`, loesungWert: true,
      zusammenfassung: () => `Asymptote \\(y = ${zahl(g.d)}\\)`,
    }),
    expA: () => ({
      id: 'a', titel: 'Startwert',
      frage: `Lies \\(f(0)\\) ab. Dann ist \\(a = f(0) - d\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }] },
      pruefe: (w) => (zahlGleich(w.a, g.a) ? { ok: true }
        : zahlGleich(w.a, g.a + g.d) ? { ok: false, hinweis: 'Das ist \\(f(0)\\). Ziehe noch \\(d\\) ab.' }
        : { ok: false, hinweis: '\\(f(0) = a \\cdot b^0 + d = a + d\\).' }),
      tipps: [`\\(f(0) = ${zahl(g.a + g.d)}\\)`],
      loesung: `\\(a = ${zahl(g.a + g.d)} - (${zahl(g.d)}) = ${zahl(g.a)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(a = ${zahl(g.a)}\\)`,
    }),
    expB: () => ({
      id: 'b', titel: 'Wachstumsfaktor',
      frage: 'Gehe 1 nach rechts: Mit welchem Faktor \\(b\\) wird der Abstand zur Asymptote multipliziert?',
      eingabe: { art: 'felder', felder: [{ name: 'b', label: 'b =' }] },
      pruefe: (w) => (zahlGleich(w.b, g.b) ? { ok: true }
        : zahlGleich(w.b, 1 / g.b) ? { ok: false, hinweis: 'Andersherum: von \\(x = 0\\) nach \\(x = 1\\).' }
        : { ok: false, hinweis: '\\(b = \\dfrac{f(1) - d}{f(0) - d}\\)' }),
      tipps: [`\\(f(1) - d = ${zahl(g.a * g.b)}\\), \\(f(0) - d = ${zahl(g.a)}\\)`],
      loesung: `\\(b = ${zahl(g.b)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(b = ${zahl(g.b)}\\)`,
    }),

    // Sinus
    mittellinie: () => ({
      id: 'd', titel: 'Mittellinie',
      frage: 'Um welche waagerechte Linie \\(y = d\\) schwingt der Graph?',
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd =' }] },
      pruefe: (w) => (zahlGleich(w.d, g.d) ? { ok: true } : { ok: false, hinweis: 'Mitte zwischen höchstem und tiefstem Wert.' }),
      tipps: [`Hochpunkte bei \\(y = ${zahl(g.d + g.a)}\\), Tiefpunkte bei \\(y = ${zahl(g.d - g.a)}\\).`],
      loesung: `\\(d = ${zahl(g.d)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(d = ${zahl(g.d)}\\)`,
    }),
    amplitude: () => ({
      id: 'a', titel: 'Amplitude',
      frage: 'Wie weit geht der Graph über die Mittellinie hinaus? Das ist \\(a\\).',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }] },
      pruefe: (w) => (zahlGleich(w.a, g.a) ? { ok: true }
        : zahlGleich(w.a, 2 * g.a) ? { ok: false, hinweis: 'Das ist der ganze Abstand von unten nach oben – nimm die Hälfte.' }
        : { ok: false, hinweis: 'Abstand vom Hochpunkt zur Mittellinie.' }),
      tipps: ['\\(a = \\frac{y_{max} - y_{min}}{2}\\)'],
      loesung: `\\(a = ${zahl(g.a)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(a = ${zahl(g.a)}\\)`,
    }),
    periode: () => ({
      id: 'b', titel: 'Periode',
      frage: 'Nach welcher Länge \\(T\\) wiederholt sich der Graph? Daraus folgt \\(b = \\frac{2\\pi}{T}\\). Gib \\(b\\) an.',
      eingabe: { art: 'felder', felder: [{ name: 'b', label: 'b =' }] },
      pruefe: (w) => (zahlGleich(w.b, g.b, 1e-6) ? { ok: true }
        : zahlGleich(w.b, g.T, 1e-6) ? { ok: false, hinweis: 'Das ist die Periode \\(T\\). Gesucht ist \\(b = \\frac{2\\pi}{T}\\).' }
        : { ok: false, hinweis: 'Miss von einem Hochpunkt zum nächsten. Du kannst \\(\\pi\\) eintippen.' }),
      tipps: [`\\(T = ${piText(g.T)}\\)`],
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
        return { ok: false, hinweis: 'Suche eine Stelle, an der der Graph die Mittellinie von unten nach oben kreuzt.' };
      },
      tipps: ['\\(\\sin(x)\\) beginnt bei \\(x = 0\\) auf der Mittellinie und steigt.'],
      loesung: `\\(c = ${piText(g.c)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(c = ${piText(g.c)}\\)`,
    }),

    // Logarithmus
    logAsymptote: () => ({
      id: 'c', titel: 'Senkrechte Asymptote',
      frage: 'Welcher senkrechten Linie \\(x = c\\) nähert sich der Graph?',
      eingabe: { art: 'felder', felder: [{ name: 'c', label: 'c =' }] },
      pruefe: (w) => (zahlGleich(w.c, g.c) ? { ok: true } : { ok: false, hinweis: 'Links davon gibt es keinen Graphen.' }),
      tipps: ['Bei \\(\\log_2(x)\\) ist es die y-Achse \\(x = 0\\).'],
      loesung: `\\(x = ${zahl(g.c)}\\)`, loesungWert: true,
      zusammenfassung: () => `Asymptote \\(x = ${zahl(g.c)}\\)`,
    }),
    logD: () => ({
      id: 'd', titel: 'Verschiebung nach oben',
      frage: `Lies \\(f(${zahl(g.c + 1)})\\) ab – eine Einheit rechts der Asymptote. Das ist \\(d\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'd', label: 'd =' }] },
      pruefe: (w) => (zahlGleich(w.d, g.d) ? { ok: true } : { ok: false, hinweis: '\\(\\log_2(1) = 0\\), also ist dort \\(f = d\\).' }),
      tipps: ['\\(\\log_2(1) = 0\\)'],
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
      tipps: ['Grundform: \\(f(x) = a \\cdot g(x - c) + d\\)'],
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

  const sichtbarePunkte = g.punkte.map((p) => ({ ...p, farbe: '#0f172a', r: 4.5 }));
  return {
    g,
    text: 'Bestimme den Funktionsterm des Graphen.',
    tex: null,
    grafik: {
      funktionen: [{ f: g.f, farbe: FARBEN[0] }],
      punkte: sichtbarePunkte,
      mitte: { x: k === 'sin' ? g.c + g.T / 2 : k === 'exp' ? 0 : g.c + (k === 'wurzel' || k === 'log' ? 3 : 0), y: g.d },
      einheiten: k === 'sin' ? { x: Math.max(10, g.T * 1.6), y: 8 } : { x: 11, y: 9 },
    },
    naechster() {
      const n = reihenfolge.find((x) => !fertig.includes(x));
      if (!n) return null;
      fertig.push(n);
      return S[n]();
    },
  };
}

// Term prüfen: an vielen Stellen im Definitionsbereich vergleichen
function pruefeTerm(ein, g) {
  let baum;
  try { baum = einlesen(ein); } catch (e) { return { ok: false, hinweis: e.message }; }
  let geprueft = 0;
  for (let i = 0; i < 30; i++) {
    const x = g.c + 0.3 + i * 0.37;
    const soll = g.f(x);
    if (!Number.isFinite(soll)) continue;
    let ist;
    try { ist = auswerten(baum, { x }); } catch { return { ok: false, hinweis: 'Im Term darf nur \\(x\\) als Variable vorkommen.' }; }
    if (!Number.isFinite(ist) || Math.abs(ist - soll) > 1e-6 * Math.max(1, Math.abs(soll))) {
      return { ok: false, hinweis: 'Der Graph deines Terms passt noch nicht. Prüfe Vorzeichen und Klammern.' };
    }
    geprueft++;
  }
  return geprueft > 5 ? { ok: true } : { ok: false, hinweis: 'Der Term ist nicht lesbar.' };
}

