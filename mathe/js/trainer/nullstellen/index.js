// Trainer: Nullstellen ganzrationaler Funktionen bestimmen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { loesePolynom, pq } from '../../core/loesen.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, mischen, T, zahlGleich, zahlWert, termGleich, alsFn, mengeTex, pruefeMenge } from '../gemeinsam.js';

const alsSicher = (e) => { const f = alsFn(e); return (x) => { try { return f(x); } catch { return NaN; } }; };

export const titel = 'Nullstellen bestimmen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const lin = (r) => new Polynom([Bruch.von(r).neg(), 1]);
const X = new Polynom([0, 1]);
const produktVon = (...f) => f.reduce((p, q) => p.mal(q), new Polynom([1]));

const METHODEN = {
  nullprodukt: 'Satz vom Nullprodukt',
  ausklammern: '\\(x\\) bzw. \\(x^2\\) ausklammern',
  formel: 'Lösungsformel (pq oder abc)',
  substitution: 'Substitution \\(z = x^2\\)',
  division: 'Nullstelle raten + Polynomdivision',
};

const TYPEN = {
  leicht: ['produkt', 'quadratisch', 'ausklammern2', 'produkt'],
  mittel: ['ausklammern2', 'ausklammern3', 'biquadratisch', 'quadratisch', 'produkt'],
  schwer: ['division', 'division', 'biquadratisch', 'ausklammern3', 'x2klammer'],
};

const ART_TYPEN = {
  nullprodukt: ['produkt'],
  formel: ['quadratisch'],
  ausklammern: ['ausklammern2', 'ausklammern3', 'x2klammer'],
  substitution: ['biquadratisch'],
  division: ['division'],
};
export const arten = [
  { id: 'nullprodukt', titel: 'Satz vom Nullprodukt' },
  { id: 'formel', titel: 'Quadratische Gleichungen (pq/abc)' },
  { id: 'ausklammern', titel: 'Ausklammern' },
  { id: 'substitution', titel: 'Substitution' },
  { id: 'division', titel: 'Polynomdivision' },
];

const wurzelQuadrat = (spanne) => {
  let p, q;
  do { p = zufall(-spanne, spanne); q = zufall(-8, 4); } while (p * p / 4 - q <= 0 || Number.isInteger(Math.sqrt(p * p / 4 - q) * 2));
  return new Polynom([q, p, 1]);
};
const zweiGanz = (ohne = []) => { let r1, r2; do { r1 = nichtNull(-6, 6); r2 = nichtNull(-6, 6); } while (r1 === r2 || ohne.includes(r1) || ohne.includes(r2)); return [r1, r2]; };
const vorfaktor = (a) => (a === 1 ? '' : a === -1 ? '-' : T(a));
const klammern = (f) => `\\left(${f.tex()}\\right)`;

function produktAufgabe(stufe) {
  const a = stufe === 'leicht' ? wahl([1, 1, 2, -1]) : wahl([2, -1, 3, -2, 0.5]);
  if (stufe === 'schwer') {
    // Faktoren vom Typ (mx − n), (x² − c) und (x² + c), der nie 0 wird
    const m = wahl([2, 3, 4, 5]), n = nichtNull(-9, 9), c = wahl([4, 9, 16, 25, 2, 5]), d = zufall(1, 9);
    const lm = new Polynom([-n, m]), quad = new Polynom([-c, 0, 1]), nie = new Polynom([d, 0, 1]);
    const mitX = wahl([true, false]);
    const faktoren = [...(mitX ? [X] : []), lm, quad, nie];
    const tex = `${mitX ? 'x' : ''}${mischen([lm, quad, nie]).map(klammern).join('')}`;
    return { typ: 'produkt', poly: produktVon(...faktoren), tex, methoden: ['nullprodukt'] };
  }
  const r = zweiGanz();
  if (stufe === 'mittel') {
    let r3; do { r3 = nichtNull(-6, 6); } while (r.includes(r3));
    r.push(Math.random() < 0.6 ? 0 : r3);
  }
  const faktoren = r.map((x) => (x === 0 ? X : lin(x)));
  const tex = `${vorfaktor(a)}${r.includes(0) ? 'x' : ''}${faktoren.filter((f, i) => r[i] !== 0).map(klammern).join('')}`;
  return { typ: 'produkt', poly: produktVon(...faktoren).mal(a), tex, methoden: ['nullprodukt'] };
}

function erzeuge(stufe, art) {
  const typ = wahl(ART_TYPEN[art] || TYPEN[stufe]);
  const leicht = stufe === 'leicht', schwer = stufe === 'schwer';
  const a = leicht ? 1 : schwer ? wahl([-1, 0.5, -0.5, 3, -2, 0.25]) : wahl([1, 2, -1, 3, -2]);
  if (typ === 'produkt') return produktAufgabe(stufe);
  if (typ === 'quadratisch') {
    if (schwer) {
      const fall = wahl(['wurzel', 'wurzel', 'doppelt', 'keine']);
      let poly;
      if (fall === 'wurzel') poly = wurzelQuadrat(8);
      else if (fall === 'doppelt') { const r = nichtNull(-7, 7); poly = produktVon(lin(r), lin(r)); }
      else { const h = zufall(-4, 4); poly = new Polynom([h * h + zufall(1, 6), -2 * h, 1]); }
      return { typ, poly: poly.mal(a), methoden: ['formel'] };
    }
    const [r1, r2] = zweiGanz();
    return { typ, poly: produktVon(lin(r1), lin(r2)).mal(leicht ? 1 : wahl([2, -1, 3, -2])), methoden: ['formel'] };
  }
  if (typ === 'ausklammern2') {
    const r = nichtNull(leicht ? -8 : -6, leicht ? 8 : 6), k = leicht ? 1 : wahl([1, 2]);
    return { typ, poly: produktVon(X.hoch(k), lin(r)).mal(leicht ? wahl([1, 1, 2, -1, 3]) : a), methoden: ['ausklammern'], k };
  }
  if (typ === 'ausklammern3') {
    const innen = schwer ? wurzelQuadrat(6) : produktVon(...zweiGanz().map(lin));
    return { typ, poly: produktVon(X, innen).mal(a), methoden: ['ausklammern'], k: 1 };
  }
  if (typ === 'x2klammer') {
    const innen = schwer && Math.random() < 0.4 ? wurzelQuadrat(6) : produktVon(...zweiGanz().map(lin));
    return { typ, poly: produktVon(X.hoch(2), innen).mal(leicht ? 1 : a), methoden: ['ausklammern'], k: 2 };
  }
  if (typ === 'biquadratisch') {
    // leicht: zwei Quadratzahlen; mittel: ein z negativ oder null Lösungen; schwer: Vorfaktor und krumme Wurzeln
    const z1 = wahl(leicht ? [1, 4, 9, 16, 25] : [1, 4, 9, 16]);
    const z2 = wahl(leicht ? [4, 9, 16, 25, 36] : schwer ? [2, 3, 5, 6, 7, -2, -3] : [-1, -4, -9, -16, 4, 25]);
    if (z1 === z2) return erzeuge(stufe, art);
    return { typ, poly: produktVon(new Polynom([-z1, 0, 1]), new Polynom([-z2, 0, 1])).mal(leicht ? 1 : schwer ? wahl([2, -1, 0.5, -2, 3]) : wahl([1, 1, 2, -1])), methoden: ['substitution'] };
  }
  // division: kubisch mit ganzzahliger Nullstelle, Rest quadratisch
  const r0 = wahl(leicht ? [1, -1, 2] : [1, -1, 2, -2, 3, -3]);
  let rest;
  if (leicht || (!schwer && Math.random() < 0.6)) rest = produktVon(...zweiGanz([r0]).map(lin));
  else if (schwer && Math.random() < 0.3) { let r; do r = nichtNull(-5, 5); while (r === r0); rest = produktVon(lin(r), lin(r)); }
  else { do rest = wurzelQuadrat(5); while (Math.abs(rest.wert(r0)) < 1e-9); }
  return { typ, poly: produktVon(lin(r0), rest).mal(leicht ? 1 : schwer ? wahl([2, -1, -2, 3]) : wahl([1, 1, 2, -1])), methoden: ['division'] };
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(ART_TYPEN));
  const g = erzeuge(stufe, art);
  const p = g.poly;
  const loes = loesePolynom(p).loesungen;
  const fTex = g.tex || p.tex();
  const fertig = [];

  const nach = (sid) => (sid === 'L' ? { funktionen: [{ f: (x) => p.wert(x), farbe: FARBEN[0] }], kreuze: loes.map((z) => ({ x: z.wert, y: 0 })) } : null);

  const S = {
    methode: () => ({
      id: 'methode', titel: 'Methode wählen',
      frage: 'Setze \\(f(x) = 0\\). Wie gehst du vor?',
      eingabe: { art: 'auswahl', optionen: Object.entries(METHODEN).map(([id, text]) => ({ id, text })) },
      pruefe: (m) => {
        if (g.methoden.includes(m)) return { ok: true, wert: m };
        const warum = {
          nullprodukt: 'Der Satz vom Nullprodukt hilft, wenn \\(f\\) schon als Produkt dasteht.',
          ausklammern: g.typ === 'division' || g.typ === 'quadratisch' || g.typ === 'biquadratisch' ? 'Es gibt eine Zahl ohne \\(x\\) – ausklammern geht nicht.' : g.typ === 'produkt' ? '\\(f\\) steht schon als Produkt da – der Satz vom Nullprodukt reicht.' : 'Hier kommt man so nicht weiter.',
          formel: p.grad > 2 ? 'Die Formeln gelten nur für quadratische Gleichungen. Hier ist der Grad höher.' : g.typ === 'ausklammern2' ? 'Es geht einfacher: Jeder Summand enthält \\(x\\) – ausklammern.' : 'Hier geht es einfacher.',
          substitution: 'Substitution braucht nur \\(x^4\\), \\(x^2\\) und eine Zahl.',
          division: 'Raten und Dividieren braucht man nur, wenn nichts anderes hilft.',
        }[m];
        return { ok: false, hinweis: warum };
      },
      tipps: ['Steht \\(f\\) als Produkt da? Hat jeder Summand ein \\(x\\)? Gibt es nur \\(x^4\\) und \\(x^2\\)?',
        `Bei deiner Aufgabe: ${g.tex ? '\\(f\\) steht schon in Klammern, ' : ''}Grad ${p.grad}, ${p.koef(0).null ? 'jeder Summand enthält \\(x\\)' : 'es gibt eine Zahl ohne \\(x\\)'}, ${p.k.every((c, i) => i % 2 === 0 || c.null) && p.grad >= 4 ? 'nur gerade Exponenten' : 'nicht nur gerade Exponenten'}.`],
      loesung: METHODEN[g.methoden[0]], loesungWert: g.methoden[0],
      zusammenfassung: (m) => METHODEN[m],
    }),

    klammer: () => {
      const innen = new Polynom(p.k.slice(g.k));
      const vor = g.k === 1 ? 'x' : 'x^2';
      return {
        id: 'klammer', titel: 'Ausklammern',
        frage: `\\(${p.tex()} = ${vor} \\cdot \\left(\\;\\ldots\\;\\right)\\)`,
        eingabe: { art: 'felder', felder: [{ name: 't', label: `${vor} \\cdot (`, breit: true, platzhalter: 'Term' }] },
        pruefe: (w) => {
          if (termGleich(`${g.k === 1 ? 'x' : 'x^2'}*(${w.t})`, p.toString())) return { ok: true };
          if (g.k === 2 && termGleich(`x*(${w.t})`, p.toString())) return { ok: false, hinweis: 'Du kannst sogar \\(x^2\\) ausklammern.' };
          if (termGleich(w.t, p.toString())) return { ok: false, hinweis: `Das ist noch das ganze \\(f\\). Beim Ausklammern teilst du jeden Summanden durch \\(${vor}\\).` };
          const gw = alsSicher(w.t);
          // Nur ein Summand falsch? Differenz ist ein einzelnes Glied c·x^j
          const xsw = [1, 2, 3];
          const diff = xsw.map((x) => (x ** g.k) * gw(x) - p.wert(x));
          if (diff.every((v) => Number.isFinite(v) && Math.abs(v) > 1e-9)) {
            const j = Math.log(diff[1] / diff[0]) / Math.log(2);
            if (Math.abs(j - Math.round(j)) < 1e-6 && Math.abs(diff[2] / diff[0] - 3 ** Math.round(j)) < 1e-6) return { ok: false, hinweis: `Fast: Nur ein Summand stimmt noch nicht. Beim Teilen durch \\(${vor}\\) sinkt jeder Exponent um ${g.k}.` };
          }
          return { ok: false, hinweis: `Jeder Summand enthält \\(${vor}\\): Teile jeden Summanden durch \\(${vor}\\).` };
        },
        tipps: [`Jeder Summand enthält \\(${vor}\\): Teile jeden Summanden durch \\(${vor}\\).`, `Beim Teilen sinkt jeder Exponent um ${g.k}. Zum Beispiel wird \\(${p.leit.eq(1) ? '' : p.leit.eq(-1) ? '-' : T(p.leit)}x^{${p.grad}}\\) zu \\(${p.leit.eq(1) ? '' : p.leit.eq(-1) ? '-' : T(p.leit)}${p.grad - g.k === 1 ? 'x' : `x^{${p.grad - g.k}}`}\\).`],
        loesung: `\\(${vor}\\left(${innen.tex()}\\right) = 0\\)`, loesungWert: true,
        zusammenfassung: () => `\\(${vor}\\left(${innen.tex()}\\right) = 0\\)`,
      };
    },

    pq: () => {
      // pq für den quadratischen Rest (nach Ausklammern / Division / direkt)
      const rest = g.typ === 'quadratisch' ? p : g.typ === 'division' ? g.quotient : new Polynom(p.k.slice(g.k || 0));
      const n = rest.normiert();
      if (rest.grad < 2) return null;
      const PQ_REGEL = 'In \\(x^2 + px + q = 0\\) steht vor \\(x^2\\) keine Zahl. \\(p\\) gehört zu \\(x\\), \\(q\\) ist die Zahl ohne \\(x\\) – jeweils mit Vorzeichen.';
      return {
        id: 'pq', titel: 'Normalform',
        frage: `Bringe \\(${rest.tex()} = 0\\) auf die Form \\(x^2 + px + q = 0\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'p', label: 'p =' }, { name: 'q', label: 'q =' }] },
        pruefe: (w) => {
          if (zahlGleich(w.p, n.koef(1)) && zahlGleich(w.q, n.koef(0))) return { ok: true };
          if (!rest.leit.eq(1) && zahlGleich(w.p, rest.koef(1)) && zahlGleich(w.q, rest.koef(0))) return { ok: false, hinweis: `Teile zuerst durch \\(${T(rest.leit)}\\).` };
          if (zahlGleich(w.p, n.koef(0)) && zahlGleich(w.q, n.koef(1)) && !n.koef(0).eq(n.koef(1))) return { ok: false, hinweis: '\\(p\\) und \\(q\\) sind vertauscht: \\(p\\) gehört zu \\(x\\), \\(q\\) ist die Zahl ohne \\(x\\).' };
          if (!rest.leit.eq(1)) {
            if (zahlGleich(w.p, n.koef(1)) && zahlGleich(w.q, rest.koef(0))) return { ok: false, hinweis: 'Du musst alle Glieder durch die Zahl vor \\(x^2\\) teilen – auch die Zahl ohne \\(x\\).' };
            if (zahlGleich(w.q, n.koef(0)) && zahlGleich(w.p, rest.koef(1))) return { ok: false, hinweis: 'Du musst alle Glieder durch die Zahl vor \\(x^2\\) teilen – auch das Glied mit \\(x\\).' };
          }
          return { ok: false, hinweis: PQ_REGEL };
        },
        tipps: [PQ_REGEL,
          rest.leit.eq(1) ? `Hier steht vor \\(x^2\\) schon keine Zahl (\\(a = 1\\)): Du kannst \\(p\\) und \\(q\\) direkt aus \\(${rest.tex()}\\) ablesen.` : `Vor \\(x^2\\) steht \\(${T(rest.leit)}\\): Teile alle Glieder von \\(${rest.tex()} = 0\\) durch \\(${T(rest.leit)}\\).`],
        loesung: `\\(p = ${T(n.koef(1))},\\; q = ${T(n.koef(0))}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(p = ${T(n.koef(1))},\\; q = ${T(n.koef(0))}\\)`,
      };
    },

    zgl: () => {
      const n = p.normiert();
      const zl = pq(n.koef(2), n.koef(0)).loesungen;
      return {
        id: 'zl', titel: 'Substituieren und lösen',
        frage: `Mit \\(z = x^2\\): \\(z^2 ${n.koef(2).vz < 0 ? '-' : '+'} ${T(n.koef(2).abs())}z ${n.koef(0).vz < 0 ? '-' : '+'} ${T(n.koef(0).abs())} = 0\\). Löse nach \\(z\\).`,
        eingabe: { art: 'menge', v: 'z' },
        pruefe: (w) => pruefeMenge(w, zl, (werte) => {
          const v = werte.map(zahlWert).filter(Number.isFinite);
          const wz = zl.map((z) => z.wert);
          const richtig = v.length === wz.length && wz.every((z) => v.some((x) => Math.abs(x - z) < 1e-9));
          if (!richtig && v.length && v.every((x) => wz.some((z) => z > 0 && Math.abs(Math.abs(x) - Math.sqrt(z)) < 1e-6 && Math.abs(x - z) > 1e-9))) return 'Das sind schon \\(x\\)-Werte. Hier suchst du erst \\(z\\); die Rückrechnung \\(x = \\pm\\sqrt{z}\\) kommt im nächsten Schritt.';
          return null;
        }),
        tipps: ['pq-Formel mit \\(z\\) statt \\(x\\): \\(z^2\\) ist das „Quadrat“, \\(z\\) die „Unbekannte“.',
          `Hier ist \\(p = ${T(n.koef(2))}\\) und \\(q = ${T(n.koef(0))}\\): Setze in \\(z = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}\\) ein.`],
        loesung: `\\(z \\in \\{${zl.map((z) => z.tex()).join(';\\ ')}\\}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(z \\in \\{${zl.map((z) => z.tex()).join(';\\ ')}\\}\\)`,
      };
    },

    raten: () => ({
      id: 'raten', titel: 'Nullstelle raten',
      frage: 'Probiere kleine ganze Zahlen (Teiler der Zahl ohne \\(x\\)): Für welches \\(x_0\\) ist \\(f(x_0) = 0\\)?',
      eingabe: { art: 'felder', felder: [{ name: 'x0', label: 'x_0 =' }] },
      pruefe: (w) => {
        const v = zahlWert(w.x0);
        if (!Number.isFinite(v)) return { ok: false, hinweis: 'Bitte eine Zahl eingeben.' };
        const b = Bruch.ausDezimal(v);
        if (p.wertExakt(b).null) { g.x0 = b; g.quotient = p.teileDurchLinear(b).q; return { ok: true, wert: b }; }
        const c0 = p.koef(0);
        if (c0.ganz && !c0.null && !(b.ganz && b.wert !== 0 && c0.wert % b.wert === 0)) return { ok: false, hinweis: `Eine ganzzahlige Nullstelle muss die Zahl ohne \\(x\\) teilen (hier \\(${T(c0)}\\)). \\(${T(b)}\\) tut das nicht.` };
        return { ok: false, hinweis: `\\(f(${T(b)}) = ${T(p.wertExakt(b))} \\neq 0\\). Probiere \\(\\pm 1, \\pm 2, \\pm 3\\).` };
      },
      tipps: ['Setze \\(1, -1, 2, -2, \\ldots\\) ein. Ganzzahlige Nullstellen sind Teiler der Zahl ohne \\(x\\).',
        (() => {
          const c = p.koef(0);
          if (!c.ganz || c.null) return 'Probiere kleine ganze Zahlen und prüfe \\(f(x_0) = 0\\).';
          const t = []; for (let d = 1; d <= Math.min(6, Math.abs(c.wert)); d++) if (c.wert % d === 0) t.push(d, -d);
          return `Die Zahl ohne \\(x\\) ist \\(${T(c)}\\). Kleine Teiler zum Ausprobieren: \\(${t.join(', ')}\\). Setze sie der Reihe nach ein.`;
        })()],
      loesung: (() => { const r = loes.find((z) => z.rational && z.r.ganz) || loes[0]; return `\\(x_0 = ${r.tex()}\\)`; })(),
      get loesungWert() { const r = loes.find((z) => z.rational && z.r.ganz) || loes[0]; g.x0 = r.r; g.quotient = p.teileDurchLinear(r.r).q; return r.r; },
      zusammenfassung: (b) => `\\(x_0 = ${T(b)}\\)`,
    }),

    division: () => {
      const DIV_REGEL = 'Teile jeweils das höchste Glied durch \\(x\\), multipliziere das Ergebnis mit dem ganzen Teiler zurück und ziehe ab (alle Glieder!). Wiederholen, bis der Rest 0 ist.';
      return {
      id: 'div', titel: 'Polynomdivision',
      frage: `\\(\\left(${p.tex()}\\right) : \\left(${lin(g.x0).tex()}\\right) = \\;?\\)`,
      eingabe: { art: 'felder', felder: [{ name: 't', label: '=', breit: true, platzhalter: 'Term' }] },
      pruefe: (w) => {
        if (termGleich(w.t, g.quotient.toString())) return { ok: true };
        if (termGleich(w.t, p.toString())) return { ok: false, hinweis: 'Das ist noch \\(f\\) selbst. Das Ergebnis der Division hat einen Grad weniger.' };
        if (termGleich(w.t, p.teileDurchLinear(g.x0.neg()).q.toString())) return { ok: false, hinweis: `Du teilst durch \\(\\left(${lin(g.x0).tex()}\\right)\\) – das Vorzeichen von \\(x_0\\) hast du beim Rechnen vertauscht.` };
        const gw = alsSicher(w.t), a = gw(200), b = g.quotient.wert(200);
        if (Number.isFinite(a) && Math.abs(a / b - 1) < 0.05) return { ok: false, hinweis: 'Das höchste Glied stimmt. Der Fehler passiert meist beim Abziehen: Beim Subtrahieren wechselt jedes Vorzeichen.' };
        return { ok: false, hinweis: DIV_REGEL };
      },
      tipps: [DIV_REGEL,
        `Das Ergebnis hat Grad ${p.grad - 1} und beginnt mit \\(${p.leit.eq(1) ? '' : p.leit.eq(-1) ? '-' : T(p.leit)}x^{${p.grad - 1}}\\). Der erste Schritt ist also \\(${p.leit.eq(1) ? '' : p.leit.eq(-1) ? '-' : T(p.leit)}x^{${p.grad}} : x\\).`],
      loesung: `\\(${g.quotient.tex()}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(f(x) = \\left(${lin(g.x0).tex()}\\right)\\left(${g.quotient.tex()}\\right)\\)`,
};
    },

    L: (ctx) => ({
      id: 'L', titel: 'Alle Nullstellen',
      frage: 'Gib alle Nullstellen von \\(f\\) an.',
      eingabe: { art: 'menge', v: 'x' },
      pruefe: (w) => pruefeMenge(w, loes, (werte) => {
        const v = werte.map(zahlWert);
        const m = ctx.antworten.methode;
        if ((m === 'ausklammern' || g.typ === 'produkt') && loes.some((z) => z.wert === 0) && !v.some((x) => Math.abs(x) < 1e-12)) return 'Satz vom Nullprodukt: Auch \\(x = 0\\) ist eine Nullstelle.';
        if (m === 'division' && g.x0 && !v.some((x) => Math.abs(x - g.x0.wert) < 1e-9)) return `Die geratene Nullstelle \\(x_0 = ${T(g.x0)}\\) gehört auch dazu.`;
        if (m === 'substitution' && loes.length > v.length && v.every((x) => loes.some((z) => Math.abs(z.wert - x) < 1e-9))) return 'Aus \\(x^2 = z\\) folgt \\(x = \\pm\\sqrt{z}\\) – denk an beide Vorzeichen.';
        if (g.typ === 'biquadratisch' && v.some((x) => !loes.some((z) => Math.abs(z.wert - x) < 1e-9))) {
          const zl = pq(p.normiert().koef(2), p.normiert().koef(0)).loesungen;
          if (zl.some((z) => z.wert < 0)) return 'Aus \\(x^2 = z\\) mit negativem \\(z\\) gibt es keine Lösung – das Quadrat einer Zahl ist nie negativ.';
          if (zl.some((z) => v.some((x) => Math.abs(x - z.wert) < 1e-9))) return 'Das sind noch die \\(z\\)-Werte. Für \\(x\\) musst du \\(x = \\pm\\sqrt{z}\\) ausrechnen.';
        }
        return null;
      }),
      tipps: ['Jeder Faktor, der 0 werden kann, liefert Nullstellen.',
        { nullprodukt: 'Setze jeden Faktor einzeln gleich 0 und löse. Auch ein einzelnes \\(x\\) als Faktor liefert \\(x = 0\\).', ausklammern: 'Setze jeden Faktor einzeln gleich 0: den ausgeklammerten Faktor und den Rest in der Klammer. Vergiss \\(x = 0\\) nicht.', formel: 'Setze \\(p\\) und \\(q\\) in die pq-Formel ein. Ist der Radikand negativ, gibt es keine Lösung.', substitution: 'Zu jedem \\(z \\geq 0\\) gehören zwei Lösungen \\(x = \\pm\\sqrt{z}\\); für \\(z < 0\\) gibt es keine.', division: 'Löse die restliche quadratische Gleichung und nimm die geratene Nullstelle \\(x_0\\) dazu.' }[ctx.antworten.methode] || 'Doppelte Nullstellen nur einmal angeben.'],
      loesung: mengeTex(loes), loesungWert: true, zusammenfassung: () => mengeTex(loes),
    }),
  };

  const reihe = (ctx) => {
    const r = ['methode'];
    const m = ctx.antworten.methode;
    if (!m) return r;
    if (m === 'ausklammern') { r.push('klammer'); if (p.grad - g.k === 2) r.push('pq'); }
    if (m === 'formel') r.push('pq');
    if (m === 'substitution') r.push('zgl');
    if (m === 'division') r.push('raten', 'division', 'pq');
    r.push('L');
    return r;
  };

  const xs = loes.map((z) => z.wert);
  const mitte = xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 0;
  // krumme Lösungen: sagen, wie gerundet wird (Wurzelschreibweise geht immer)
  const krumm = loes.some((z) => !z.rational);
  return {
    text: krumm ? 'Bestimme die Nullstellen. Gib krumme Werte exakt mit Wurzel oder auf drei Nachkommastellen an.' : 'Bestimme die Nullstellen.', tex: `f(x) = ${fTex}`, poly: p, loesungen: loes, typ: g.typ, g,
    // Der Graph erscheint erst nach dem letzten Schritt, sonst liest man die Nullstellen einfach ab.
    grafik: { funktionen: [], mitte: { x: Math.max(-4, Math.min(4, mitte)), y: 0 }, einheiten: { x: 12, y: 10 } },
    nachSchritt: nach,
    naechster(ctx) {
      for (const n of reihe(ctx)) {
        if (fertig.includes(n)) continue;
        fertig.push(n);
        const s = S[n](ctx);
        if (s) return s;
      }
      return null;
    },
  };
}
