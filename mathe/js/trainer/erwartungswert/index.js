// Trainer: Zufallsgrößen – Verteilung, Erwartungswert, Varianz, Standardabweichung

import { Bruch } from '../../core/bruch.js';
import { wahl, zufall, mischen, T, zahlWert, dezTex } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';

export const titel = 'Erwartungswert';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = (z, n = 1) => new Bruch(z, n);
const summe = (l) => l.reduce((s, b) => s.add(b), B(0));
const wertTex = (b) => (b.n === 1 ? T(b) : Number.isInteger(+(b.wert * 100).toFixed(9)) ? `${T(b)} = ${dezTex(b.wert, 2)}` : `${T(b)} \\approx ${dezTex(b.wert, 2)}`);
const nahe = (e, soll, tol = 0.006) => { const v = zahlWert(e); const ok = Number.isFinite(v) && Math.abs(v - soll) <= tol; if (!ok && Number.isFinite(v)) merke({ art: 'zahl', a: v, b: soll }); return ok; };
const euro = (b) => `${dezTex(b.wert, 2)}\\,€`;

const tabelleTex = (xs, ps, name = 'x') => `\\begin{array}{c|${'c'.repeat(xs.length)}} ${name} & ${xs.map(T).join(' & ')} \\\\ \\hline P(X = ${name}) & ${ps.map((p) => (p ? T(p) : '?')).join(' & ')} \\end{array}`;

function szenario(stufe) {
  if (stufe === 'leicht') {
    const xs = mischen([0, 1, 2, 3, 4, 5, 10]).slice(0, 4).sort((a, b) => a - b).map((x) => B(x));
    let ps;
    do { const r = [zufall(1, 5), zufall(1, 5), zufall(1, 5)]; const rest = 10 - r.reduce((a, b) => a + b, 0); ps = [...r, rest].map((z) => B(z, 10)); } while (ps[3].wert <= 0);
    const fehlt = zufall(0, 3);
    return { art: 'tabelle', xs, ps, fehlt, text: 'Die Tabelle zeigt die Wahrscheinlichkeitsverteilung einer Zufallsgröße \\(X\\). Ein Wert fehlt.' };
  }
  if (stufe === 'mittel') {
    const n = wahl([6, 8, 10, 12]);
    const k1 = 1, k2 = zufall(2, Math.floor(n / 3));
    const a1 = wahl([5, 10, 20]), a2 = wahl([1, 2]);
    const einsatz = wahl([1, 2]);
    const xs = [B(a1 - einsatz), B(a2 - einsatz), B(-einsatz)];
    const ps = [B(k1, n), B(k2, n), B(n - k1 - k2, n)];
    return {
      art: 'rad', xs, ps, einsatz, a1, a2,
      text: `Ein Glücksrad hat ${n} gleich große Felder: ${k1} Feld zahlt ${a1} €, ${k2} Felder zahlen ${a2} €, der Rest zahlt nichts. Ein Spiel kostet ${einsatz} € Einsatz. \\(X\\) ist der Gewinn (Auszahlung minus Einsatz).`,
    };
  }
  const r = zufall(2, 5), b = zufall(2, 5), N = r + b;
  const ps = [B(b * (b - 1), N * (N - 1)), B(2 * r * b, N * (N - 1)), B(r * (r - 1), N * (N - 1))];
  return { art: 'urne', xs: [B(0), B(1), B(2)], ps, text: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Es werden zwei Kugeln ohne Zurücklegen gezogen. \\(X\\) ist die Anzahl der roten Kugeln.` };
}

export function neueAufgabe(stufe) {
  const Sz = szenario(stufe), { xs, ps } = Sz;
  const E = summe(xs.map((x, i) => x.mul(ps[i])));
  const Var = summe(xs.map((x, i) => x.sub(E).mul(x.sub(E)).mul(ps[i])));
  const sigma = Math.sqrt(Var.wert);
  const fertig = [];
  const listeTex = xs.map((x, i) => `P(X = ${T(x)}) = ${T(ps[i])}`).join(',\\quad ');
  const ETex = xs.map((x, i) => `${x.wert < 0 ? `(${T(x)})` : T(x)} \\cdot ${T(ps[i])}`).join(' + ');

  const S = {
    fehlt: () => ({
      id: 'fehlt', titel: 'Fehlende Wahrscheinlichkeit',
      frage: `Bestimme \\(P(X = ${T(xs[Sz.fehlt])})\\).`,
      eingabe: { art: 'felder', felder: [{ name: 'p', label: `P(X = ${T(xs[Sz.fehlt])}) =` }] },
      pruefe: (w) => {
        if (nahe(w.p, ps[Sz.fehlt].wert, 1e-9)) return { ok: true };
        if (Math.abs(zahlWert(w.p) - (1 - ps[Sz.fehlt].wert)) < 1e-9) return { ok: false, hinweis: 'Das ist die Summe der anderen Wahrscheinlichkeiten – die fehlende ist 1 minus diese Summe.' };
        return { ok: false, hinweis: 'Alle Wahrscheinlichkeiten zusammen ergeben 1.' };
      },
      tipps: ['\\(\\sum P(X = x_i) = 1\\)', `\\(1 - (${ps.filter((_, i) => i !== Sz.fehlt).map(T).join(' + ')})\\)`],
      loesung: `\\(P(X = ${T(xs[Sz.fehlt])}) = ${T(ps[Sz.fehlt])}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(P(X = ${T(xs[Sz.fehlt])}) = ${T(ps[Sz.fehlt])}\\)`,
    }),
    vert: () => ({
      id: 'vert', titel: 'Wahrscheinlichkeitsverteilung',
      frage: Sz.art === 'urne' ? 'Gib die Wahrscheinlichkeiten an (als Bruch).' : 'Welche Werte nimmt \\(X\\) mit welcher Wahrscheinlichkeit an?',
      eingabe: { art: 'felder', felder: xs.map((x, i) => ({ name: `p${i}`, label: `P(X = ${T(x)}) =`, vorschau: false })) },
      pruefe: (w) => {
        const falsch = xs.map((x, i) => (nahe(w[`p${i}`], ps[i].wert, 1e-4) ? null : T(x))).filter(Boolean);
        if (!falsch.length) return { ok: true };
        const vs = xs.map((_, i) => zahlWert(w[`p${i}`]));
        if (Sz.art === 'urne' && Math.abs(vs[1] - ps[1].wert / 2) < 1e-4) return { ok: false, hinweis: 'Für \\(X = 1\\) gibt es zwei Pfade: rot–blau und blau–rot.' };
        if (Sz.art === 'urne') return { ok: false, hinweis: 'Ohne Zurücklegen: Beim zweiten Zug ist eine Kugel weniger in der Urne.' };
        if (Math.abs(vs.reduce((a, b) => a + b, 0) - 1) > 1e-4) return { ok: false, hinweis: 'Die Summe muss 1 ergeben.' };
        return { ok: false, hinweis: `\\(P(X = ${falsch[0]})\\) stimmt noch nicht.` };
      },
      tipps: Sz.art === 'urne' ? ['Baumdiagramm mit zwei Stufen zeichnen.', 'Pfadregel: entlang des Pfades multiplizieren, Pfade addieren.'] : ['Anzahl der passenden Felder durch Anzahl aller Felder.', 'Gewinn = Auszahlung − Einsatz.'],
      loesung: `\\(${listeTex}\\)`, loesungWert: true, zusammenfassung: () => `\\(${listeTex}\\)`,
    }),
    E: () => ({
      id: 'E', titel: 'Erwartungswert',
      frage: 'Berechne den Erwartungswert \\(E(X)\\).',
      eingabe: { art: 'felder', felder: [{ name: 'e', label: 'E(X) =' }] },
      pruefe: (w) => {
        if (nahe(w.e, E.wert, Math.max(0.006, 1e-9))) return { ok: true };
        const mittel = summe(xs).div(xs.length).wert;
        if (nahe(w.e, mittel, 1e-6)) return { ok: false, hinweis: 'Nicht einfach den Mittelwert der Werte – jeder Wert zählt mit seiner Wahrscheinlichkeit.' };
        const betrag = summe(xs.map((x, i) => B(Math.abs(x.wert)).mul(ps[i]))).wert;
        if (xs.some((x) => x.wert < 0) && nahe(w.e, betrag, 0.006)) return { ok: false, hinweis: 'Ein Verlust ist ein negativer Gewinn – diese Werte zählen mit Minus.' };
        if (Sz.art === 'rad' && nahe(w.e, E.wert + Sz.einsatz, 0.006)) return { ok: false, hinweis: `Das ist die erwartete Auszahlung. \\(X\\) ist der Gewinn – davon geht noch der Einsatz von ${Sz.einsatz} € ab.` };
        return { ok: false, hinweis: '\\(E(X) = \\sum x_i \\cdot P(X = x_i)\\)' };
      },
      tipps: ['\\(E(X) = x_1 \\cdot p_1 + x_2 \\cdot p_2 + \\dots\\)', `\\(${ETex}\\)`],
      loesung: `\\(E(X) = ${ETex} = ${wertTex(E)}\\)`, loesungWert: true, zusammenfassung: () => `\\(E(X) = ${wertTex(E)}\\)`,
    }),
    fair: () => ({
      id: 'fair', titel: 'Faires Spiel?',
      frage: 'Wie ist das Spiel zu bewerten?',
      eingabe: { art: 'auswahl', optionen: [{ id: 'fair', text: 'fair' }, { id: 'spieler', text: 'günstig für den Spieler' }, { id: 'betreiber', text: 'günstig für den Betreiber' }] },
      pruefe: (w) => {
        const soll = E.null ? 'fair' : E.wert > 0 ? 'spieler' : 'betreiber';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: 'Schau auf das Vorzeichen von \\(E(X)\\): Gewinn aus Sicht des Spielers.' };
      },
      tipps: ['Fair heißt \\(E(X) = 0\\).', '\\(E(X) > 0\\): Der Spieler gewinnt im Mittel. \\(E(X) < 0\\): Der Betreiber gewinnt im Mittel.'],
      loesung: E.null ? 'fair' : E.wert > 0 ? 'günstig für den Spieler' : 'günstig für den Betreiber', loesungWert: E.null ? 'fair' : E.wert > 0 ? 'spieler' : 'betreiber',
      zusammenfassung: () => (E.null ? 'fair' : E.wert > 0 ? 'günstig für den Spieler' : `günstig für den Betreiber (im Mittel \\(${euro(E.neg())}\\) Verlust pro Spiel)`),
    }),
    einsatz: () => {
      const fair = B(Sz.einsatz).add(E);
      return {
        id: 'einsatz', titel: 'Fairer Einsatz',
        frage: 'Wie hoch müsste der Einsatz sein, damit das Spiel fair ist?',
        eingabe: { art: 'felder', felder: [{ name: 'e', label: 'Einsatz =', nach: '€' }] },
        pruefe: (w) => {
          if (nahe(w.e, fair.wert)) return { ok: true };
          if (Math.abs(zahlWert(w.e) - E.wert) < 0.006) return { ok: false, hinweis: 'Das ist der erwartete Gewinn. Fair ist der Einsatz, der der erwarteten Auszahlung entspricht.' };
          return { ok: false, hinweis: 'Fair: Einsatz = erwartete Auszahlung.' };
        },
        tipps: ['Erwartete Auszahlung berechnen – ohne Einsatz.', `Erwartete Auszahlung \\(= E(X) + ${Sz.einsatz}\\,€\\) (der bisherige Einsatz wurde ja abgezogen).`],
        loesung: `\\(${euro(fair)}\\)`, loesungWert: true, zusammenfassung: () => `fairer Einsatz \\(${euro(fair)}\\)`,
      };
    },
    V: () => ({
      id: 'V', titel: 'Varianz und Standardabweichung',
      frage: 'Berechne \\(V(X)\\) und \\(\\sigma\\).',
      eingabe: { art: 'felder', felder: [{ name: 'v', label: 'V(X) =' }, { name: 's', label: '\\sigma \\approx' }] },
      pruefe: (w) => {
        if (!nahe(w.v, Var.wert, 0.006)) {
          if (nahe(w.v, sigma, 0.006)) return { ok: false, hinweis: 'Das ist schon \\(\\sigma\\). Die Varianz ist \\(\\sigma^2\\).' };
          const ohne = summe(xs.map((x, i) => x.mul(x).mul(ps[i]))).wert;
          if (nahe(w.v, ohne, 0.006)) return { ok: false, hinweis: 'Das ist \\(E(X^2)\\). Davon noch \\(E(X)^2\\) abziehen.' };
          if (nahe(w.v, summe(xs.map((x, i) => x.sub(E).mul(ps[i]))).wert, 0.006)) return { ok: false, hinweis: 'Die Abweichungen \\(x_i - E(X)\\) werden quadriert – sonst heben sie sich auf.' };
          return { ok: false, hinweis: '\\(V(X) = \\sum (x_i - E(X))^2 \\cdot P(X = x_i)\\)' };
        }
        if (!nahe(w.s, sigma, 0.006)) return { ok: false, hinweis: '\\(\\sigma = \\sqrt{V(X)}\\)' };
        return { ok: true };
      },
      tipps: ['\\(V(X) = \\sum (x_i - E(X))^2 \\cdot p_i\\)', 'oder kürzer: \\(V(X) = E(X^2) - E(X)^2\\)', '\\(\\sigma = \\sqrt{V(X)}\\)'],
      loesung: `\\(V(X) = ${wertTex(Var)},\\quad \\sigma \\approx ${dezTex(sigma, 2)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(V(X) = ${wertTex(Var)},\\quad \\sigma \\approx ${dezTex(sigma, 2)}\\)`,
    }),
  };

  const reihe = stufe === 'leicht' ? ['fehlt', 'E', 'V'] : stufe === 'mittel' ? ['vert', 'E', 'fair', 'einsatz'] : ['vert', 'E', 'V'];
  const anzeigePs = Sz.art === 'tabelle' ? ps.map((p, i) => (i === Sz.fehlt ? null : p)) : null;

  return {
    text: Sz.text,
    tex: anzeigePs ? tabelleTex(xs, anzeigePs) : null,
    grafik: null, werte: { xs, ps, E, Var, sigma, Sz },
    naechster() {
      const id = reihe.find((r) => !fertig.includes(r));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}
