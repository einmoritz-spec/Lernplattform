// Trainer: Nullstellen ganzrationaler Funktionen bestimmen

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { loesePolynom, pq } from '../../core/loesen.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, T, zahlGleich, zahlWert, termGleich, mengeTex, pruefeMenge } from '../gemeinsam.js';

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

function erzeuge(stufe) {
  const typ = wahl(TYPEN[stufe]);
  const a = stufe === 'leicht' ? wahl([1, 1, 2, -1]) : wahl([1, 2, -1, 0.5, 3, -2]);
  const ganz = () => nichtNull(-5, 5);
  if (typ === 'produkt') {
    let r = [ganz(), ganz(), stufe === 'leicht' ? null : ganz()].filter((x) => x !== null);
    r = [...new Set(r)];
    if (Math.random() < 0.4) r[0] = 0;
    const faktoren = r.map((x) => (x === 0 ? X : lin(x)));
    const poly = produktVon(...faktoren).mal(a);
    const tex = `${a === 1 ? '' : a === -1 ? '-' : T(a)}${faktoren.map((f, i) => (r[i] === 0 ? 'x' : `\\left(${f.tex()}\\right)`)).join('')}`;
    return { typ, poly, tex, methoden: ['nullprodukt'] };
  }
  if (typ === 'quadratisch') {
    const fall = wahl(['ganz', 'ganz', 'wurzel']);
    let poly;
    if (fall === 'ganz') { let r1, r2; do { r1 = ganz(); r2 = ganz(); } while (r1 === r2); poly = produktVon(lin(r1), lin(r2)).mal(a); }
    else { let p, q; do { p = zufall(-6, 6); q = zufall(-8, 4); } while (p * p / 4 - q <= 0 || Number.isInteger(Math.sqrt(p * p / 4 - q) * 2)); poly = new Polynom([q, p, 1]).mal(a); }
    return { typ, poly, methoden: ['formel'] };
  }
  if (typ === 'ausklammern2') {
    // a x² + b x  oder  a x³ + b x²
    const r = ganz(), k = wahl([1, 2]);
    const poly = produktVon(X.hoch(k), lin(r)).mal(a);
    return { typ, poly, methoden: ['ausklammern'], k };
  }
  if (typ === 'ausklammern3') {
    // x(ax² + bx + c)
    let r1, r2; do { r1 = ganz(); r2 = ganz(); } while (r1 === r2);
    const innen = Math.random() < 0.3 ? (() => { let p, q; do { p = zufall(-6, 6); q = zufall(-6, 4); } while (p * p / 4 - q <= 0 || Number.isInteger(Math.sqrt(p * p / 4 - q) * 2)); return new Polynom([q, p, 1]); })() : produktVon(lin(r1), lin(r2));
    return { typ, poly: produktVon(X, innen).mal(a), methoden: ['ausklammern'], k: 1 };
  }
  if (typ === 'x2klammer') {
    let r1, r2; do { r1 = ganz(); r2 = ganz(); } while (r1 === r2);
    return { typ, poly: produktVon(X.hoch(2), lin(r1), lin(r2)).mal(a), methoden: ['ausklammern'], k: 2 };
  }
  if (typ === 'biquadratisch') {
    const z1 = wahl([1, 4, 9]), z2 = wahl([4, 9, 16, -1, -4, 2]);
    if (z1 === z2) return erzeuge(stufe);
    return { typ, poly: produktVon(new Polynom([-z1, 0, 1]), new Polynom([-z2, 0, 1])).mal(wahl([1, 1, 2, -1])), methoden: ['substitution'] };
  }
  // division: kubisch mit ganzzahliger Nullstelle, Rest quadratisch
  const r0 = wahl([1, -1, 2, -2, 3]);
  let rest;
  if (Math.random() < 0.5) { let r1, r2; do { r1 = ganz(); r2 = ganz(); } while (r1 === r2 || r1 === r0 || r2 === r0); rest = produktVon(lin(r1), lin(r2)); }
  else { let p, q; do { p = zufall(-5, 5); q = zufall(-6, 4); } while (p * p / 4 - q <= 0 || Number.isInteger(Math.sqrt(p * p / 4 - q) * 2) || Math.abs(r0 * r0 + p * r0 + q) < 1e-9); rest = new Polynom([q, p, 1]); }
  return { typ, poly: produktVon(lin(r0), rest).mal(wahl([1, 1, 2, -1])), methoden: ['division'] };
}

export function neueAufgabe(stufe) {
  const g = erzeuge(stufe);
  const p = g.poly;
  const loes = loesePolynom(p).loesungen;
  const fTex = g.tex || p.tex();
  const fertig = [];

  const nach = (sid) => (['L'].includes(sid) ? { kreuze: loes.map((z) => ({ x: z.wert, y: 0 })) } : null);

  const S = {
    methode: () => ({
      id: 'methode', titel: 'Methode wählen',
      frage: 'Setze \\(f(x) = 0\\). Wie gehst du vor?',
      eingabe: { art: 'auswahl', optionen: Object.entries(METHODEN).map(([id, text]) => ({ id, text })) },
      pruefe: (m) => {
        if (g.methoden.includes(m)) return { ok: true, wert: m };
        const warum = {
          nullprodukt: 'Der Satz vom Nullprodukt hilft, wenn \\(f\\) schon als Produkt dasteht.',
          ausklammern: g.typ === 'division' || g.typ === 'quadratisch' ? 'Es gibt eine Zahl ohne \\(x\\) – ausklammern geht nicht.' : 'Hier kommt man so nicht weiter.',
          formel: p.grad > 2 ? 'Die Formeln gelten nur für quadratische Gleichungen. Hier ist der Grad höher.' : 'Hier geht es einfacher.',
          substitution: 'Substitution braucht nur \\(x^4\\), \\(x^2\\) und eine Zahl.',
          division: 'Raten und Dividieren braucht man nur, wenn nichts anderes hilft.',
        }[m];
        return { ok: false, hinweis: warum };
      },
      tipps: ['Steht \\(f\\) als Produkt da? Hat jeder Summand ein \\(x\\)? Gibt es nur \\(x^4\\) und \\(x^2\\)?'],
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
          return { ok: false, hinweis: `Teile jeden Summanden durch \\(${vor}\\).` };
        },
        tipps: [`Jeder Summand enthält \\(${vor}\\).`],
        loesung: `\\(${vor}\\left(${innen.tex()}\\right) = 0\\)`, loesungWert: true,
        zusammenfassung: () => `\\(${vor}\\left(${innen.tex()}\\right) = 0\\)`,
      };
    },

    pq: () => {
      // pq für den quadratischen Rest (nach Ausklammern / Division / direkt)
      const rest = g.typ === 'quadratisch' ? p : g.typ === 'division' ? g.quotient : new Polynom(p.k.slice(g.k || 0));
      const n = rest.normiert();
      if (rest.grad < 2) return null;
      return {
        id: 'pq', titel: 'Normalform',
        frage: `Bringe \\(${rest.tex()} = 0\\) auf die Form \\(x^2 + px + q = 0\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'p', label: 'p =' }, { name: 'q', label: 'q =' }] },
        pruefe: (w) => {
          if (zahlGleich(w.p, n.koef(1)) && zahlGleich(w.q, n.koef(0))) return { ok: true };
          if (!rest.leit.eq(1) && zahlGleich(w.p, rest.koef(1)) && zahlGleich(w.q, rest.koef(0))) return { ok: false, hinweis: `Teile zuerst durch \\(${T(rest.leit)}\\).` };
          return { ok: false, hinweis: '\\(p\\) ist die Zahl vor \\(x\\), \\(q\\) die Zahl ohne \\(x\\) – mit Vorzeichen.' };
        },
        tipps: [`\\(${n.tex()} = 0\\)`],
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
        pruefe: (w) => pruefeMenge(w, zl),
        tipps: ['pq-Formel mit \\(z\\) statt \\(x\\).'],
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
        return { ok: false, hinweis: `\\(f(${T(b)}) = ${T(p.wertExakt(b))} \\neq 0\\). Probiere \\(\\pm 1, \\pm 2, \\pm 3\\).` };
      },
      tipps: ['Setze \\(1, -1, 2, -2, \\ldots\\) ein.'],
      loesung: (() => { const r = loes.find((z) => z.rational && z.r.ganz) || loes[0]; return `\\(x_0 = ${r.tex()}\\)`; })(),
      get loesungWert() { const r = loes.find((z) => z.rational && z.r.ganz) || loes[0]; g.x0 = r.r; g.quotient = p.teileDurchLinear(r.r).q; return r.r; },
      zusammenfassung: (b) => `\\(x_0 = ${T(b)}\\)`,
    }),

    division: () => ({
      id: 'div', titel: 'Polynomdivision',
      frage: `\\(\\left(${p.tex()}\\right) : \\left(${lin(g.x0).tex()}\\right) = \\;?\\)`,
      eingabe: { art: 'felder', felder: [{ name: 't', label: '=', breit: true, platzhalter: 'Term' }] },
      pruefe: (w) => (termGleich(w.t, g.quotient.toString()) ? { ok: true } : { ok: false, hinweis: 'Teile schrittweise: erst das höchste Glied, dann zurückmultiplizieren und abziehen.' }),
      tipps: [`Das Ergebnis hat Grad ${p.grad - 1} und beginnt mit \\(${T(p.leit)}x^{${p.grad - 1}}\\).`],
      loesung: `\\(${g.quotient.tex()}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(f(x) = \\left(${lin(g.x0).tex()}\\right)\\left(${g.quotient.tex()}\\right)\\)`,
    }),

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
        return null;
      }),
      tipps: ['Jeder Faktor, der 0 werden kann, liefert Nullstellen.', 'Doppelte Nullstellen nur einmal angeben.'],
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
  return {
    text: 'Bestimme die Nullstellen.', tex: `f(x) = ${fTex}`, poly: p, loesungen: loes, typ: g.typ, g,
    grafik: { f: (x) => p.wert(x), mitte: { x: Math.max(-4, Math.min(4, mitte)), y: 0 }, einheiten: { x: 12, y: 10 } },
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
