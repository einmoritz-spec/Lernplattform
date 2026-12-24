// Trainer: Quadratische Gleichungen lösen – Methode wählen, Zwischenschritte, Lösungsmenge.

import { FARBEN } from '../../ui/grafik.js';
import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { loesePolynom, pq as pqFormel } from '../../core/loesen.js';
import { leseZahl, gleicheZahl, gleichwertig, vergleicheMengen } from '../../core/vergleich.js';
import { einlesen } from '../../core/ausdruck.js';
import { erzeuge } from './generator.js';
import { anzahlAufgabe } from './anzahl.js';

export const titel = 'Quadratische Gleichungen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const T = (b) => Bruch.von(b).tex();
const menge = (l, v = 'x') => (l.length ? `\\(\\mathbb{L} = \\{${l.map((z) => z.tex()).join(';\\ ')}\\}\\)` : '\\(\\mathbb{L} = \\{\\,\\}\\)');
const zahlGleich = (eingabe, soll) => { const r = leseZahl(eingabe); return !r.fehler && gleicheZahl(r.wert, Bruch.von(soll).wert); };
const zahlWert = (eingabe) => { const r = leseZahl(eingabe); return r.fehler ? NaN : r.wert; };

const METHODEN = {
  wurzel: 'Nach \\(x^2\\) umstellen und Wurzel ziehen',
  ausklammern: '\\(x\\) ausklammern',
  pq: 'pq-Formel',
  abc: 'abc-Formel',
  substitution: 'Substitution \\(z = x^2\\)',
};

function passendeMethoden(p) {
  if (p.grad === 4) return ['substitution'];
  const b0 = p.koef(1).null, c0 = p.koef(0).null;
  if (b0 && c0) return ['wurzel', 'ausklammern', 'pq', 'abc'];
  if (b0) return ['wurzel', 'pq', 'abc'];
  if (c0) return ['ausklammern', 'pq', 'abc'];
  return ['pq', 'abc'];
}

function warumNicht(m, p) {
  if (p.grad === 4) return 'Hier kommt \\(x^4\\) vor. Die Formeln gelten nur für \\(x^2\\) – ersetze \\(x^2\\) durch \\(z\\).';
  if (m === 'wurzel') return 'Wurzel ziehen geht nur, wenn kein \\(x\\)-Glied (ohne Hochzahl) vorkommt.';
  if (m === 'ausklammern') return 'Ausklammern hilft nur, wenn jeder Summand ein \\(x\\) enthält – hier gibt es eine Zahl ohne \\(x\\).';
  if (m === 'substitution') return 'Substitution braucht \\(x^4\\) und \\(x^2\\). Hier reicht eine Lösungsformel.';
  return 'Diese Methode passt hier nicht.';
}

// Lösungsmenge prüfen mit typischen Fehlern
function pruefeMenge(antwort, loes, extra = () => null) {
  if (antwort.keine) return loes.length ? { ok: false, hinweis: 'Es gibt Lösungen – schau noch einmal nach.' } : { ok: true };
  if (!loes.length) return { ok: false, hinweis: 'Wenn unter der Wurzel etwas Negatives steht, gibt es keine Lösung.' };
  const e = extra(antwort.werte);
  if (e) return { ok: false, hinweis: e };
  const r = vergleicheMengen(antwort.werte, loes);
  if (r.ok) return { ok: true, hinweis: r.gerundet ? `Gerundet richtig. Exakt: ${menge(loes)}` : null };
  return r;
}

export const arten = [
  { id: 'rein', titel: 'Reinquadratisch' },
  { id: 'ausklammern', titel: 'Ausklammern' },
  { id: 'normal', titel: 'Normalform (pq-Formel)' },
  { id: 'allgemein', titel: 'Allgemeine Form (abc-Formel)' },
  { id: 'umstellen', titel: 'Erst umstellen' },
  { id: 'biquadratisch', titel: 'Biquadratisch (Substitution)' },
  { id: 'anzahl', titel: 'Anzahl der Lösungen und Parameter' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = arten[Math.floor(Math.random() * arten.length)].id;
  if (art === 'anzahl') return anzahlAufgabe(stufe);
  const { typ, poly, links, rechts } = erzeuge(stufe, art);
  const p = poly;                         // Gleichung p(x) = 0
  const loes = loesePolynom(p).loesungen;
  const a = p.leit;
  const norm = p.normiert();
  const methoden = passendeMethoden(p);
  const geordnet = typ === 'umstellen';

  const schritte = {
    umstellen: () => ({
      id: 'umstellen',
      titel: 'Ordnen',
      frage: 'Bringe alles auf eine Seite: \\(a x^2 + b x + c = 0\\).',
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }, { name: 'b', label: 'b =' }, { name: 'c', label: 'c =' }] },
      pruefe: (w) => {
        const v = ['a', 'b', 'c'].map((k) => zahlWert(w[k]));
        if (v.some(Number.isNaN)) return { ok: false, hinweis: 'Bitte nur Zahlen eintragen.' };
        const s = [p.koef(2), p.koef(1), p.koef(0)].map((c) => c.wert);
        const f = v[0] / s[0];
        if (v[0] !== 0 && v.every((x, i) => gleicheZahl(x, s[i] * f))) return { ok: true };
        if (gleicheZahl(v[0], s[0]) && !gleicheZahl(v[2], s[2])) return { ok: false, hinweis: 'Prüfe c: Wenn eine Zahl die Seite wechselt, ändert sich ihr Vorzeichen.' };
        return { ok: false, hinweis: 'Multipliziere Klammern aus und bringe alle Glieder nach links. Beim Seitenwechsel ändert sich das Vorzeichen.' };
      },
      tipps: ['Rechne auf beiden Seiten dasselbe, bis rechts \\(0\\) steht.', `Sortiere nach \\(x^2\\), \\(x\\) und Zahl.`],
      loesung: `\\(${p.tex()} = 0\\)`,
      loesungWert: true,
      zusammenfassung: () => `\\(${p.tex()} = 0\\)`,
    }),

    methode: () => ({
      id: 'methode',
      titel: 'Methode wählen',
      frage: `Wie löst du \\(${p.tex()} = 0\\) am besten?`,
      eingabe: { art: 'auswahl', optionen: Object.entries(METHODEN).map(([id, text]) => ({ id, text })) },
      pruefe: (m) => {
        if (!methoden.includes(m)) return { ok: false, hinweis: warumNicht(m, p) };
        const best = methoden[0];
        return { ok: true, wert: m, hinweis: m !== best && (best === 'wurzel' || best === 'ausklammern') ? `Geht – schneller wäre: ${METHODEN[best]}.` : null };
      },
      tipps: [
        'Schau, welche Glieder vorkommen: \\(x^2\\)? \\(x\\)? eine Zahl ohne \\(x\\)?',
        'Fehlt das \\(x\\)-Glied → Wurzel ziehen. Fehlt die Zahl → ausklammern. Sonst → Lösungsformel.',
      ],
      loesung: METHODEN[methoden[0]],
      loesungWert: methoden[0],
      zusammenfassung: (m) => METHODEN[m],
    }),

    // --- Wurzel ziehen ---
    xquadrat: () => {
      const k = p.koef(0).neg().div(p.koef(2));
      return {
        id: 'xquadrat',
        titel: 'Nach x² umstellen',
        frage: `\\(${p.tex()} = 0 \\;\\Rightarrow\\; x^2 = \\;?\\)`,
        eingabe: { art: 'felder', felder: [{ name: 'k', label: 'x^2 =' }] },
        pruefe: (w) => (zahlGleich(w.k, k) ? { ok: true }
          : zahlGleich(w.k, k.neg()) ? { ok: false, hinweis: 'Vorzeichen: Die Zahl wechselt die Seite.' }
          : { ok: false, hinweis: `Bringe die Zahl auf die andere Seite und teile durch \\(${T(p.koef(2))}\\).` }),
        tipps: [`Bringe \\(${T(p.koef(0))}\\) auf die rechte Seite.`, `Teile dann durch \\(${T(p.koef(2))}\\).`],
        loesung: `\\(x^2 = ${T(k)}\\)`,
        loesungWert: true,
        zusammenfassung: () => `\\(x^2 = ${T(k)}\\)`,
      };
    },

    // --- Ausklammern ---
    klammer: () => {
      const innen = new Polynom(p.k.slice(1), 'x');
      return {
        id: 'klammer',
        titel: 'x ausklammern',
        frage: `\\(${p.tex()} = x \\cdot \\left(\\;\\ldots\\;\\right)\\) – was steht in der Klammer?`,
        eingabe: { art: 'felder', felder: [{ name: 't', label: 'x \\cdot (', platzhalter: 'Term', breit: true }] },
        pruefe: (w) => {
          try {
            if (gleichwertig(`x*(${w.t})`, p.toString())) return { ok: true };
            if (gleichwertig(w.t, p.toString())) return { ok: false, hinweis: 'Teile jeden Summanden durch \\(x\\).' };
          } catch { /* unten */ }
          return { ok: false, hinweis: 'Teile jeden Summanden durch \\(x\\): Aus \\(x^2\\) wird \\(x\\), aus \\(x\\) wird \\(1\\).' };
        },
        tipps: ['Jeder Summand enthält ein \\(x\\). Teile jeden Summanden durch \\(x\\).'],
        loesung: `\\(x\\left(${innen.tex()}\\right) = 0\\)`,
        loesungWert: true,
        zusammenfassung: () => `\\(x\\left(${innen.tex()}\\right) = 0\\)`,
      };
    },

    // --- pq-Formel ---
    pq: () => ({
      id: 'pq',
      titel: a.eq(1) ? 'p und q ablesen' : 'Normalform: durch a teilen',
      frage: a.eq(1)
        ? `Lies aus \\(x^2 + p x + q = 0\\) die Werte ab.`
        : `Teile durch \\(${T(a)}\\), damit vor \\(x^2\\) eine \\(1\\) steht. Wie lauten \\(p\\) und \\(q\\)?`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: 'p =' }, { name: 'q', label: 'q =' }] },
      pruefe: (w) => {
        const P = norm.koef(1), Q = norm.koef(0);
        if (zahlGleich(w.p, P) && zahlGleich(w.q, Q)) return { ok: true, wert: { p: P, q: Q } };
        if (!a.eq(1) && zahlGleich(w.p, p.koef(1)) && zahlGleich(w.q, p.koef(0))) return { ok: false, hinweis: `Teile zuerst die ganze Gleichung durch \\(${T(a)}\\).` };
        if (zahlGleich(w.p, P.neg()) || zahlGleich(w.q, Q.neg())) return { ok: false, hinweis: 'Achte auf das Vorzeichen: \\(p\\) und \\(q\\) werden mit ihrem Vorzeichen abgelesen.' };
        return { ok: false, hinweis: '\\(p\\) ist die Zahl vor \\(x\\), \\(q\\) die Zahl ohne \\(x\\).' };
      },
      tipps: [
        a.eq(1) ? 'Vergleiche mit \\(x^2 + p x + q = 0\\).' : `Teile jedes Glied durch \\(${T(a)}\\).`,
        `Normalform: \\(${norm.tex()} = 0\\)`,
      ],
      loesung: `\\(p = ${T(norm.koef(1))},\\; q = ${T(norm.koef(0))}\\)`,
      loesungWert: { p: norm.koef(1), q: norm.koef(0) },
      zusammenfassung: (w) => `\\(p = ${T(w.p)},\\; q = ${T(w.q)}\\)`,
    }),

    diskriminantePQ: (ctx) => {
      const { p: P, q: Q } = ctx.antworten.pq;
      const D = P.div(2).pow(2).sub(Q);
      return {
        id: 'D',
        titel: 'Unter der Wurzel',
        frage: `Berechne \\(D = \\left(\\frac{p}{2}\\right)^2 - q\\).`,
        eingabe: { art: 'felder', felder: [{ name: 'D', label: 'D =' }] },
        pruefe: (w) => {
          if (zahlGleich(w.D, D)) return { ok: true, wert: D, hinweis: D.vz < 0 ? 'D ist negativ – die Wurzel gibt es nicht.' : D.null ? 'D = 0 – es gibt genau eine Lösung.' : null };
          if (zahlGleich(w.D, P.pow(2).sub(Q))) return { ok: false, hinweis: 'Erst \\(p\\) halbieren, dann quadrieren.' };
          if (zahlGleich(w.D, P.div(2).pow(2).add(Q))) return { ok: false, hinweis: 'Es heißt \\(- q\\). Achte auf das Vorzeichen von \\(q\\).' };
          if (zahlGleich(w.D, P.div(2).mul(2).sub(Q)) || zahlGleich(w.D, P.div(2).sub(Q))) return { ok: false, hinweis: '\\(\\frac{p}{2}\\) wird quadriert.' };
          return { ok: false, hinweis: `Setze ein: \\(\\left(\\frac{${T(P)}}{2}\\right)^2 - \\left(${T(Q)}\\right)\\)` };
        },
        tipps: [`\\(\\frac{p}{2} = ${T(P.div(2))}\\)`, `\\(\\left(${T(P.div(2))}\\right)^2 = ${T(P.div(2).pow(2))}\\)`],
        loesung: `\\(D = ${T(D)}\\)`,
        loesungWert: D,
        zusammenfassung: (d) => `\\(D = ${T(d)}\\)`,
      };
    },

    // --- abc-Formel ---
    abc: () => ({
      id: 'abc',
      titel: 'a, b und c ablesen',
      frage: `Lies aus \\(${p.tex()} = 0\\) die Werte ab.`,
      eingabe: { art: 'felder', felder: [{ name: 'a', label: 'a =' }, { name: 'b', label: 'b =' }, { name: 'c', label: 'c =' }] },
      pruefe: (w) => {
        const soll = [p.koef(2), p.koef(1), p.koef(0)];
        const ist = ['a', 'b', 'c'].map((k) => w[k]);
        if (ist.every((v, i) => zahlGleich(v, soll[i]))) return { ok: true, wert: { a: soll[0], b: soll[1], c: soll[2] } };
        if (ist.some((v, i) => zahlGleich(v, soll[i].neg()) && !soll[i].null)) return { ok: false, hinweis: 'Das Vorzeichen gehört zur Zahl dazu.' };
        return { ok: false, hinweis: '\\(a\\) steht vor \\(x^2\\), \\(b\\) vor \\(x\\), \\(c\\) ist die Zahl ohne \\(x\\).' };
      },
      tipps: ['Vergleiche mit \\(a x^2 + b x + c = 0\\).'],
      loesung: `\\(a = ${T(p.koef(2))},\\; b = ${T(p.koef(1))},\\; c = ${T(p.koef(0))}\\)`,
      loesungWert: { a: p.koef(2), b: p.koef(1), c: p.koef(0) },
      zusammenfassung: (w) => `\\(a = ${T(w.a)},\\; b = ${T(w.b)},\\; c = ${T(w.c)}\\)`,
    }),

    diskriminanteABC: (ctx) => {
      const { a: A, b: Bk, c: C } = ctx.antworten.abc;
      const D = Bk.pow(2).sub(A.mul(C).mul(4));
      return {
        id: 'D',
        titel: 'Diskriminante',
        frage: 'Berechne \\(D = b^2 - 4ac\\).',
        eingabe: { art: 'felder', felder: [{ name: 'D', label: 'D =' }] },
        pruefe: (w) => {
          if (zahlGleich(w.D, D)) return { ok: true, wert: D, hinweis: D.vz < 0 ? 'D ist negativ – keine Lösung.' : D.null ? 'D = 0 – genau eine Lösung.' : null };
          if (zahlGleich(w.D, Bk.pow(2).add(A.mul(C).mul(4)))) return { ok: false, hinweis: 'Achte auf die Vorzeichen von \\(a\\) und \\(c\\): \\(-4ac\\).' };
          if (zahlGleich(w.D, Bk.neg().pow(2).neg().sub(A.mul(C).mul(4)))) return { ok: false, hinweis: '\\(b^2\\) ist nie negativ.' };
          return { ok: false, hinweis: `Setze ein: \\(\\left(${T(Bk)}\\right)^2 - 4 \\cdot ${T(A)} \\cdot \\left(${T(C)}\\right)\\)` };
        },
        tipps: [`\\(b^2 = ${T(Bk.pow(2))}\\)`, `\\(4ac = ${T(A.mul(C).mul(4))}\\)`],
        loesung: `\\(D = ${T(D)}\\)`,
        loesungWert: D,
        zusammenfassung: (d) => `\\(D = ${T(d)}\\)`,
      };
    },

    // --- Substitution ---
    zGleichung: () => {
      const zq = new Polynom([norm.koef(0), norm.koef(2), 1], 'z');
      return {
        id: 'z',
        titel: 'Substituieren',
        frage: 'Ersetze \\(x^2\\) durch \\(z\\) und bringe auf Normalform \\(z^2 + p z + q = 0\\).',
        eingabe: { art: 'felder', felder: [{ name: 'p', label: 'p =' }, { name: 'q', label: 'q =' }] },
        pruefe: (w) => (zahlGleich(w.p, zq.koef(1)) && zahlGleich(w.q, zq.koef(0)) ? { ok: true }
          : { ok: false, hinweis: `Aus \\(x^4\\) wird \\(z^2\\), aus \\(x^2\\) wird \\(z\\).${a.eq(1) ? '' : ` Teile durch \\(${T(a)}\\).`}` }),
        tipps: ['\\(x^4 = (x^2)^2 = z^2\\)', `\\(${zq.tex()} = 0\\)`],
        loesung: `\\(${zq.tex()} = 0\\)`,
        loesungWert: true,
        zusammenfassung: () => `\\(${zq.tex()} = 0\\)`,
      };
    },

    zLoesungen: () => {
      const zl = pqFormel(norm.koef(2), norm.koef(0)).loesungen;
      return {
        id: 'zl',
        titel: 'Gleichung für z lösen',
        frage: 'Löse mit der pq-Formel nach \\(z\\).',
        eingabe: { art: 'menge', v: 'z' },
        pruefe: (w) => pruefeMenge(w, zl),
        tipps: ['\\(z_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}\\)'],
        loesung: menge(zl).replace(/L/, 'L_z'),
        loesungWert: true,
        zusammenfassung: () => `\\(z \\in \\{${zl.map((z) => z.tex()).join(';\\ ')}\\}\\)`,
      };
    },

    loesungen: (ctx) => {
      const m = ctx.antworten.methode;
      const tipps = {
        wurzel: ['Aus \\(x^2 = k\\) folgt \\(x = \\sqrt{k}\\) oder \\(x = -\\sqrt{k}\\).', 'Ist \\(k\\) negativ, gibt es keine Lösung.'],
        ausklammern: ['Satz vom Nullprodukt: Ein Produkt ist 0, wenn ein Faktor 0 ist.', 'Also \\(x = 0\\) oder die Klammer ist 0.'],
        pq: ['\\(x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{D}\\)', 'Ist \\(D < 0\\), gibt es keine Lösung; bei \\(D = 0\\) genau eine.'],
        abc: ['\\(x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}\\)', 'Ist \\(D < 0\\), gibt es keine Lösung; bei \\(D = 0\\) genau eine.'],
        substitution: ['Rücksubstitution: \\(x^2 = z\\) für jede Lösung \\(z\\).', 'Aus negativem \\(z\\) folgt keine Lösung; aus \\(z > 0\\) folgen zwei: \\(\\pm\\sqrt{z}\\).'],
      }[m];
      const extra = (werte) => {
        const v = werte.map(zahlWert);
        if (m === 'ausklammern' && !v.some((x) => Math.abs(x) < 1e-12) && loes.some((z) => z.wert === 0)) return 'Satz vom Nullprodukt: Auch \\(x = 0\\) ist eine Lösung.';
        if ((m === 'wurzel' || m === 'substitution') && loes.length > v.length && v.every((x) => loes.some((z) => gleicheZahl(z.wert, x)))) return 'Denk an die negative Wurzel: \\(x = \\pm\\sqrt{\\ldots}\\)';
        return null;
      };
      return {
        id: 'L',
        titel: m === 'substitution' ? 'Rücksubstitution' : 'Lösungen',
        frage: m === 'pq' ? 'Berechne \\(x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{D}\\).'
          : m === 'abc' ? 'Berechne \\(x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}\\).'
          : m === 'substitution' ? 'Löse \\(x^2 = z\\) für jedes \\(z\\).'
          : 'Gib alle Lösungen an. Wurzeln darfst du stehen lassen, z. B. √3.',
        eingabe: { art: 'menge', v: 'x' },
        pruefe: (w) => pruefeMenge(w, loes, extra),
        tipps,
        loesung: menge(loes),
        loesungWert: true,
        zusammenfassung: () => menge(loes),
      };
    },
  };

  const reihenfolge = (ctx) => {
    const r = [];
    if (geordnet) r.push('umstellen');
    r.push('methode');
    const m = ctx.antworten.methode;
    if (!m) return r;
    if (m === 'wurzel') r.push('xquadrat');
    if (m === 'ausklammern') r.push('klammer');
    if (m === 'pq') r.push('pq', 'diskriminantePQ');
    if (m === 'abc') r.push('abc', 'diskriminanteABC');
    if (m === 'substitution') r.push('zGleichung', 'zLoesungen');
    r.push('loesungen');
    return r;
  };

  const erledigt = [];
  return {
    text: 'Löse die Gleichung.',
    tex: `${links} = ${rechts}`,
    poly: p,
    loesungen: loes,
    // Der Graph erscheint erst nach dem letzten Schritt, sonst liest man die Lösungen einfach ab.
    grafik: { funktionen: [], mitte: scheitelMitte(p) },
    nachSchritt: (sid) => (sid === 'L' ? { funktionen: [{ f: (x) => p.wert(x), farbe: FARBEN[0] }], kreuze: loes.map((z) => ({ x: z.wert, y: 0 })) } : null),
    naechster(ctx) {
      const r = reihenfolge(ctx);
      const nr = r.find((k) => !erledigt.includes(k));
      if (!nr) return null;
      erledigt.push(nr);
      return schritte[nr](ctx);
    },
  };
}

function scheitelMitte(p) {
  if (p.grad === 2) {
    const xs = -p.koef(1).wert / (2 * p.koef(2).wert);
    const ys = p.wert(xs);
    // Nullstellen im Blick behalten: liegen sie vor, x-Achse mittig
    const hatLoesungen = ys * p.koef(2).wert <= 0;
    return { x: Math.max(-6, Math.min(6, xs)), y: hatLoesungen ? 0 : Math.max(-3, Math.min(3, ys / 2)) };
  }
  return { x: 0, y: 0 };
}

export { einlesen };
