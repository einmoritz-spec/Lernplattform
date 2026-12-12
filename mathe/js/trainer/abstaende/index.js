// Trainer: Abstände im Raum (Punkt–Ebene, Punkt–Gerade, windschiefe Geraden)

import { zahlWert, zahlGleich, dezTex } from '../gemeinsam.js';
import { R, wahl, zufall, zv, zvNicht0, parallel, vTex, pTex, gTex, koordTex, punktFeld, liesPunkt, liesVektor, gleich, pruefeVektor } from '../raum-gemeinsam.js';

export const titel = 'Abstände';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Normalenvektoren mit ganzzahligem Betrag
const NORMALEN = [[1, 2, 2, 3], [2, 1, 2, 3], [2, 2, 1, 3], [2, 3, 6, 7], [6, 2, 3, 7], [3, 6, 2, 7], [1, 4, 8, 9], [4, 4, 7, 9], [8, 1, 4, 9], [0, 3, 4, 5], [4, 0, 3, 5], [3, 4, 0, 5], [0, 0, 1, 1]];
const wurzelTex = (q) => { const r = Math.sqrt(q); return Math.abs(r - Math.round(r)) < 1e-9 ? `${Math.round(r)}` : `\\sqrt{${q}} \\approx ${dezTex(r, 2)}`; };
const abstFeld = { art: 'felder', felder: [{ name: 'd', label: 'd \\approx', vorschau: false }] };
const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.011; };

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') return punktEbene();
  if (stufe === 'mittel') return punktGerade();
  return windschief();
}

const BLAU = '#2563eb', ROT = '#e11d48', TUERKIS = '#0891b2', DUNKEL = '#0f172a', GRUEN = '#0d9488';

function ablauf(reihe, S, rest) {
  const fertig = [], gezeigt = new Set();
  return {
    ...rest(gezeigt),
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

function punktEbene() {
  const [a, b, c, l] = wahl(NORMALEN);
  const n = [a, b, c].map((x) => x * wahl([1, -1]));
  const P = zv(-4, 4), Q = zv(-2, 2);
  const d0 = R.skalar(n, Q);
  if (Math.abs(R.skalar(n, P) - d0) < 1e-9) return punktEbene();
  const dist = Math.abs(R.skalar(n, P) - d0) / l;
  const F = R.sub(P, R.mal(n, (R.skalar(n, P) - d0) / (l * l)));
  const S = {
    betrag: () => ({
      id: 'betrag', titel: 'Länge des Normalenvektors',
      frage: 'Berechne \\(|\\vec{n}|\\).',
      eingabe: { art: 'felder', felder: [{ name: 'b', label: '|\\vec{n}| =', vorschau: false }] },
      pruefe: (w) => (nahe(w.b, l) ? { ok: true } : nahe(w.b, l * l) ? { ok: false, hinweis: 'Noch die Wurzel ziehen.' } : { ok: false, hinweis: '\\(|\\vec{n}| = \\sqrt{n_1^2 + n_2^2 + n_3^2}\\)' }),
      tipps: [`\\(\\vec{n} = ${vTex(n)}\\)`, '\\(\\sqrt{n_1^2 + n_2^2 + n_3^2}\\)'],
      loesung: `\\(|\\vec{n}| = \\sqrt{${l * l}} = ${l}\\)`, loesungWert: true, zusammenfassung: () => `\\(|\\vec{n}| = ${l}\\)`,
    }),
    d: () => ({
      id: 'd', titel: 'Abstand',
      frage: 'Setze \\(P\\) in die Hessesche Normalform ein.',
      eingabe: abstFeld,
      pruefe: (w) => {
        if (nahe(w.d, dist)) return { ok: true };
        if (nahe(w.d, -dist)) return { ok: false, hinweis: 'Abstände sind nie negativ – Betrag.' };
        if (nahe(w.d, Math.abs(R.skalar(n, P) - d0))) return { ok: false, hinweis: 'Noch durch \\(|\\vec{n}|\\) teilen.' };
        return { ok: false, hinweis: '\\(d = \\frac{|n_1 p_1 + n_2 p_2 + n_3 p_3 - d|}{|\\vec{n}|}\\)' };
      },
      tipps: ['\\(d = \\frac{|\\vec{n} \\cdot \\vec{p} - d|}{|\\vec{n}|}\\)', `\\(d = \\frac{|${R.skalar(n, P)} - ${d0 < 0 ? `(${d0})` : d0}|}{${l}}\\)`],
      loesung: `\\(d = \\frac{|${R.skalar(n, P)} - ${d0 < 0 ? `(${d0})` : d0}|}{${l}} ${R.ungefaehr(dist)} ${dezTex(dist, 2)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(d ${R.ungefaehr(dist)} ${dezTex(dist, 2)}\\)`,
    }),
  };
  return ablauf(['betrag', 'd'], S, (gezeigt) => {
    const bild = () => [
      { art: 'ebene', n, d: d0, farbe: TUERKIS, name: 'E' },
      { art: 'punkt', p: P, farbe: DUNKEL, name: 'P' },
      ...(gezeigt.has('d') ? [{ art: 'strecke', a: P, b: F, farbe: ROT, gestrichelt: true }, { art: 'punkt', p: F, farbe: ROT, name: 'F', klein: true, lot: false }] : []),
    ];
    return {
      text: 'Berechne den Abstand des Punktes von der Ebene.', tex: [pTex(P, 'P'), `E\\colon\\ ${koordTex(n, d0)}`],
      grafik: null, werte: { art: 'pe', n, P, d0, l, dist },
      raum: { objekte: bild(), bereich: 6 }, nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    };
  });
}

function punktGerade() {
  for (;;) {
    const v = zvNicht0(-2, 2), p = zv(-3, 3), t0 = wahl([-2, -1, 1, 2]);
    const F = R.add(p, R.mal(v, t0));
    const u = R.kuerzeVektor(R.kreuz(v, zvNicht0(-2, 2)));
    if (R.istNull(u) || u.some((x) => Math.abs(x) > 4)) continue;
    const P = R.add(F, u);
    if ([...P, ...F].some((x) => Math.abs(x) > 6)) continue;
    const dist = R.betrag(u), g = { p, v };
    const PF = R.sub(F, P);
    const S = {
      t: () => ({
        id: 't', titel: 'Lotfußpunkt bestimmen',
        frage: 'Der Lotfußpunkt \\(F\\) liegt auf \\(g\\), und \\(\\overrightarrow{PF}\\) steht senkrecht auf \\(\\vec{v}\\). Bestimme \\(t\\) aus \\(\\overrightarrow{PF} \\cdot \\vec{v} = 0\\).',
        eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', vorschau: false }] },
        pruefe: (w) => (zahlGleich(w.t, t0) ? { ok: true } : { ok: false, hinweis: '\\(\\overrightarrow{PF} = \\vec{p} + t\\vec{v} - \\vec{P}\\), dann Skalarprodukt mit \\(\\vec{v}\\) gleich 0 setzen.' }),
        tipps: [`\\(\\overrightarrow{PF} = ${vTex(R.sub(p, P))} + t \\cdot ${vTex(v)}\\)`, `\\(${R.skalar(R.sub(p, P), v)} + ${R.skalar(v, v)}t = 0\\)`],
        loesung: `\\(${R.skalar(R.sub(p, P), v)} + ${R.skalar(v, v)}t = 0 \\Rightarrow t = ${t0}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${t0}\\)`,
      }),
      F: () => ({
        id: 'F', titel: 'Lotfußpunkt',
        frage: 'Setze \\(t\\) in \\(g\\) ein.',
        eingabe: punktFeld('F'),
        pruefe: (w) => (gleich(liesPunkt(w), F) ? { ok: true } : { ok: false, hinweis: `\\(\\vec{OF} = ${vTex(p)} + ${t0} \\cdot ${vTex(v)}\\)` }),
        tipps: [`\\(t = ${t0}\\) einsetzen.`],
        loesung: `\\(${pTex(F, 'F')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${pTex(F, 'F')}\\)`,
      }),
      d: () => ({
        id: 'd', titel: 'Abstand',
        frage: 'Der Abstand ist die Länge von \\(\\overrightarrow{PF}\\).',
        eingabe: abstFeld,
        pruefe: (w) => (nahe(w.d, dist) ? { ok: true } : nahe(w.d, dist * dist) ? { ok: false, hinweis: 'Noch die Wurzel ziehen.' } : { ok: false, hinweis: '\\(d = |\\overrightarrow{PF}|\\)' }),
        tipps: [`\\(\\overrightarrow{PF} = ${vTex(PF)}\\)`],
        loesung: `\\(d = ${wurzelTex(Math.round(dist * dist))}\\)`, loesungWert: true, zusammenfassung: () => `\\(d = ${wurzelTex(Math.round(dist * dist))}\\)`,
      }),
    };
    return ablauf(['t', 'F', 'd'], S, (gezeigt) => {
      const bild = () => [
        { art: 'gerade', ...g, farbe: BLAU, name: 'g' },
        { art: 'punkt', p: P, farbe: DUNKEL, name: 'P' },
        ...(gezeigt.has('F') ? [{ art: 'punkt', p: F, farbe: ROT, name: 'F', lot: false }] : []),
        ...(gezeigt.has('d') ? [{ art: 'strecke', a: P, b: F, farbe: ROT, gestrichelt: true }] : []),
      ];
      return {
        text: 'Berechne den Abstand des Punktes von der Geraden.', tex: [pTex(P, 'P'), gTex(g)],
        grafik: null, werte: { art: 'pg', t0, F, dist },
        raum: { objekte: bild(), bereich: 6 }, nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
      };
    });
  }
}

function windschief() {
  for (;;) {
    const v = zvNicht0(-2, 2), w = zvNicht0(-2, 2);
    if (parallel(v, w)) continue;
    const p = zv(-3, 3), q = zv(-3, 3);
    const n = R.kreuz(v, w), sp = R.skalar(R.sub(q, p), n);
    if (Math.abs(sp) < 1e-9 || n.some((x) => Math.abs(x) > 8)) continue;
    const dist = Math.abs(sp) / R.betrag(n);
    const g = { p, v }, h = { p: q, v: w };
    const S = {
      n: () => ({
        id: 'n', titel: 'Gemeinsamer Normalenvektor',
        frage: 'Bestimme einen Vektor, der auf beiden Richtungsvektoren senkrecht steht.',
        eingabe: { art: 'vektoren', vektoren: [{ name: 'n', label: '\\vec{n} =' }] },
        pruefe: (a) => pruefeVektor(liesVektor(a, 'n'), n, { vielfach: true }),
        tipps: ['Vektorprodukt \\(\\vec{v} \\times \\vec{w}\\)', 'Probe: Skalarprodukt mit beiden ist 0.'],
        loesung: `\\(\\vec{n} = \\vec{v} \\times \\vec{w} = ${vTex(n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\vec{n} = ${vTex(n)}\\)`,
      }),
      d: () => ({
        id: 'd', titel: 'Abstand',
        frage: 'Projiziere \\(\\overrightarrow{PQ}\\) auf \\(\\vec{n}\\).',
        eingabe: abstFeld,
        pruefe: (a) => (nahe(a.d, dist) ? { ok: true } : nahe(a.d, Math.abs(sp)) ? { ok: false, hinweis: 'Noch durch \\(|\\vec{n}|\\) teilen.' } : { ok: false, hinweis: '\\(d = \\frac{|\\overrightarrow{PQ} \\cdot \\vec{n}|}{|\\vec{n}|}\\)' }),
        tipps: ['\\(d = \\frac{|\\overrightarrow{PQ} \\cdot \\vec{n}|}{|\\vec{n}|}\\)', `\\(\\overrightarrow{PQ} = ${vTex(R.sub(q, p))}\\)`],
        loesung: `\\(d = \\frac{|${sp}|}{${wurzelTex(R.skalar(n, n)).split(' ')[0]}} \\approx ${dezTex(dist, 2)}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(d \\approx ${dezTex(dist, 2)}\\)`,
      }),
    };
    return ablauf(['n', 'd'], S, () => ({
      text: 'Die Geraden sind windschief. Berechne ihren Abstand.', tex: [gTex(g, 'g', 't'), gTex(h, 'h', 's')],
      grafik: null, werte: { art: 'ww', n, dist, sp },
      raum: { objekte: [{ art: 'gerade', ...g, farbe: BLAU, name: 'g' }, { art: 'gerade', ...h, farbe: GRUEN, name: 'h' }, { art: 'punkt', p, farbe: BLAU, name: 'P' }, { art: 'punkt', p: q, farbe: GRUEN, name: 'Q' }], bereich: 6 },
    }));
  }
}

export { zufall };
