// Trainer: Abstände im Raum (Punkt–Ebene, Punkt–Gerade, windschiefe Geraden)

import { zahlWert, zahlGleich, dezTex, nichtNull } from '../gemeinsam.js';
import * as H from '../vektoren/hilfe.js';
import { merke } from '../../core/diagnose.js';
import { R, wahl, zufall, zv, zvNicht0, parallel, vTex, pTex, gTex, koordTex, punktFeld, liesPunkt, liesVektor, gleich, pruefeVektor } from '../raum-gemeinsam.js';

export const titel = 'Abstände';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Normalenvektoren mit ganzzahligem Betrag
const NORMALEN = [[1, 2, 2, 3], [2, 1, 2, 3], [2, 2, 1, 3], [2, 3, 6, 7], [6, 2, 3, 7], [3, 6, 2, 7], [1, 4, 8, 9], [4, 4, 7, 9], [8, 1, 4, 9], [0, 3, 4, 5], [4, 0, 3, 5], [3, 4, 0, 5], [0, 0, 1, 1]];
const wurzelTex = (q) => { const r = Math.sqrt(q); return Math.abs(r - Math.round(r)) < 1e-9 ? `${Math.round(r)}` : `\\sqrt{${q}} \\approx ${dezTex(r, 2)}`; };
const abstFeld = { art: 'felder', felder: [{ name: 'd', label: 'd \\approx', vorschau: false }] };
const rund = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-7 ? '' : ' Runde auf zwei Nachkommastellen.');
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const nahe = (e, s) => { const v = zahlWert(e); return Number.isFinite(v) && Math.abs(v - s) <= 0.011; };

export const arten = [
  { id: 'punktebene', titel: 'Punkt – Ebene' },
  { id: 'punktgerade', titel: 'Punkt – Gerade' },
  { id: 'windschief', titel: 'Windschiefe Geraden' },
  { id: 'parallel', titel: 'Parallele Ebenen und Geraden' },
  { id: 'geradeebene', titel: 'Gerade parallel zur Ebene' },
];
export function neueAufgabe(stufe, art) {
  // ohne Art: je Stufe eine der drei Grundaufgaben
  const ohne = !arten.some((x) => x.id === art) && art !== 'mix';
  const [a, st] = H.waehle(stufe, art, arten, ['punktebene', 'punktgerade', 'windschief']);
  if (a === 'punktebene') return punktEbene(st);
  if (a === 'punktgerade') return punktGerade(st);
  if (a === 'windschief') return windschief(ohne ? 'mittel' : st);
  if (a === 'parallel') return parallele(st);
  return geradeParallel(st);
}

const BLAU = '#2563eb', ROT = '#e11d48', TUERKIS = '#0891b2', DUNKEL = '#0f172a', GRUEN = '#0d9488';

function ablauf(reihe, S, rest) {
  // fertige Schritte dürfen auch direkt übergeben werden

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

function punktEbene(stufe) {
  const [a, b, c, l] = wahl(stufe === 'leicht' ? [[0, 3, 4, 5], [4, 0, 3, 5], [3, 4, 0, 5], [0, 0, 1, 1], [1, 2, 2, 3], [2, 1, 2, 3]] : NORMALEN);
  const n = [a, b, c].map((x) => x * wahl([1, -1]));
  const P = zv(-4, 4), Q = zv(-2, 2);
  const d0 = R.skalar(n, Q);
  const zaehler = R.skalar(n, P) - d0;
  // leicht: der Abstand ist eine ganze Zahl
  if (Math.abs(zaehler) < 1e-9 || (stufe === 'leicht' && zaehler % l !== 0)) return punktEbene(stufe);
  const dist = Math.abs(R.skalar(n, P) - d0) / l;
  const F = R.sub(P, R.mal(n, (R.skalar(n, P) - d0) / (l * l)));
  const S = {
    betrag: () => ({ _soll: [l],
      id: 'betrag', titel: 'Länge des Normalenvektors',
      frage: 'Berechne \\(|\\vec{n}|\\).',
      eingabe: { art: 'felder', felder: [{ name: 'b', label: '|\\vec{n}| =', vorschau: false }] },
      pruefe: (w) => {
        if (nahe(w.b, l)) return { ok: true };
        if (nahe(w.b, l * l)) return { ok: false, hinweis: 'Noch die Wurzel ziehen.' };
        const summe = n.reduce((x, y) => x + Math.abs(y), 0);
        if (nahe(w.b, summe)) return { ok: false, hinweis: 'Die Länge ist nicht die Summe der Koordinaten: Erst jede Koordinate quadrieren, addieren und dann die Wurzel ziehen.' };
        if (nahe(w.b, Math.sqrt(summe))) return { ok: false, hinweis: 'Die Koordinaten müssen vor dem Addieren quadriert werden: \\(n_1^2 + n_2^2 + n_3^2\\).' };
        merke({ art: 'zahl', a: zahlWert(w.b), b: l });
        return { ok: false, hinweis: '\\(|\\vec{n}| = \\sqrt{n_1^2 + n_2^2 + n_3^2}\\)' };
      },
      tipps: [`\\(\\vec{n} = ${vTex(n)}\\)`, `\\(|\\vec{n}| = \\sqrt{${kk(n[0])}^2 + ${kk(n[1])}^2 + ${kk(n[2])}^2}\\)`],
      loesung: `\\(|\\vec{n}| = \\sqrt{${l * l}} = ${l}\\)`, loesungWert: true, zusammenfassung: () => `\\(|\\vec{n}| = ${l}\\)`,
    }),
    d: () => ({ _soll: [dist],
      id: 'd', titel: 'Abstand',
      frage: `Setze \\(P\\) in die Hessesche Normalform ein und berechne den Abstand.${rund(dist)}`,
      eingabe: abstFeld,
      pruefe: (w) => {
        if (nahe(w.d, dist)) return { ok: true };
        if (nahe(w.d, -dist)) return { ok: false, hinweis: 'Abstände sind nie negativ – Betrag.' };
        if (nahe(w.d, Math.abs(R.skalar(n, P) - d0))) return { ok: false, hinweis: 'Noch durch \\(|\\vec{n}|\\) teilen.' };
        if (d0 !== 0 && nahe(w.d, Math.abs(R.skalar(n, P)) / l)) return { ok: false, hinweis: 'Die rechte Seite \\(d\\) der Ebenengleichung fehlt: Im Zähler steht \\(\\vec{n} \\cdot \\vec{p} - d\\).' };
        if (d0 !== 0 && nahe(w.d, Math.abs(R.skalar(n, P) + d0) / l)) return { ok: false, hinweis: 'Vorzeichenfehler im Zähler: \\(d\\) wird subtrahiert (\\(\\vec{n} \\cdot \\vec{p} - d\\)); steht \\(d\\) negativ, wird daraus ein Plus.' };
        if (l !== 1 && nahe(w.d, Math.abs(R.skalar(n, P) - d0) / (l * l))) return { ok: false, hinweis: 'Im Nenner steht \\(|\\vec{n}|\\), nicht \\(|\\vec{n}|^2\\).' };
        merke({ art: 'zahl', a: zahlWert(w.d), b: dist });
        return { ok: false, hinweis: '\\(d = \\frac{|n_1 p_1 + n_2 p_2 + n_3 p_3 - d|}{|\\vec{n}|}\\)' };
      },
      tipps: ['\\(d = \\frac{|\\vec{n} \\cdot \\vec{p} - d|}{|\\vec{n}|}\\)', `\\(d = \\frac{|${R.skalar(n, P)} - ${d0 < 0 ? `(${d0})` : d0}|}{${l}}\\)`],
      loesung: `\\(d = \\frac{|${R.skalar(n, P)} - ${d0 < 0 ? `(${d0})` : d0}|}{${l}} ${R.ungefaehr(dist)} ${dezTex(dist, 2)}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(d ${R.ungefaehr(dist)} ${dezTex(dist, 2)}\\)`,
    }),
    e2: () => H.zweiZahlen({ id: 'e2', titel: 'Parallelebenen', frage: `Zwei Ebenen \\(${H.linear(n)} = e\\) sind parallel zu \\(E\\) und haben von \\(E\\) den Abstand \\(2\\). Bestimme beide Werte für \\(e\\).`, namen: ['e_1', 'e_2'], soll: [d0 + 2 * l, d0 - 2 * l],
      tipps: ['Gleiche Normalenvektoren: Der Abstand ist \\(\\frac{|e - d|}{|\\vec{n}|}\\).', `\\(\\frac{|e - ${kk(d0)}|}{${l}} = 2\\)`], loesung: `\\(|e - ${kk(d0)}| = ${2 * l} \\Rightarrow e_1 = ${d0 + 2 * l},\\ e_2 = ${d0 - 2 * l}\\)` }),
  };
  return ablauf(stufe === 'schwer' ? ['betrag', 'd', 'e2'] : ['betrag', 'd'], S, (gezeigt) => {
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

function punktGerade(stufe) {
  for (;;) {
    const v = zvNicht0(-2, 2), p = zv(-3, 3), t0 = wahl(stufe === 'leicht' ? [1, 2] : [-2, -1, 1, 2]);
    // leicht: die Gerade verläuft parallel zu einer Koordinatenachse
    if (stufe === 'leicht' && v.filter((x) => !x).length !== 2) continue;
    const F = R.add(p, R.mal(v, t0));
    const u = R.kuerzeVektor(R.kreuz(v, zvNicht0(-2, 2)));
    if (R.istNull(u) || u.some((x) => Math.abs(x) > 4)) continue;
    const P = R.add(F, u);
    if ([...P, ...F].some((x) => Math.abs(x) > 6)) continue;
    const dist = R.betrag(u), g = { p, v };
    const PF = R.sub(F, P);
    const S = {
      t: () => ({ _soll: [t0],
        id: 't', titel: 'Lotfußpunkt bestimmen',
        frage: 'Der Lotfußpunkt \\(F\\) liegt auf \\(g\\), und \\(\\overrightarrow{PF}\\) steht senkrecht auf \\(\\vec{v}\\). Bestimme \\(t\\) aus \\(\\overrightarrow{PF} \\cdot \\vec{v} = 0\\).',
        eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', vorschau: false }] },
        pruefe: (w) => {
          if (zahlGleich(w.t, t0)) return { ok: true };
          const sk = R.skalar(R.sub(p, P), v), vv = R.skalar(v, v);
          if (zahlGleich(w.t, -t0)) return { ok: false, hinweis: `Vorzeichenfehler beim Umstellen: Aus \\(${sk} + ${vv === 1 ? '' : vv}t = 0\\) folgt \\(t = -\\frac{${sk}}{${vv}}\\).` };
          if (zahlGleich(w.t, -sk)) return { ok: false, hinweis: 'Noch durch \\(\\vec{v} \\cdot \\vec{v}\\) teilen – das \\(t\\) steht im Skalarprodukt mit \\(\\vec{v}\\) vor dem Vektor \\(\\vec{v}\\).' };
          if (zahlGleich(w.t, -sk / R.betrag(v))) return { ok: false, hinweis: 'Im Nenner steht \\(\\vec{v} \\cdot \\vec{v} = |\\vec{v}|^2\\), nicht \\(|\\vec{v}|\\).' };
          merke({ art: 'zahl', a: zahlWert(w.t), b: t0 });
          return { ok: false, hinweis: '\\(\\overrightarrow{PF} = \\vec{p} + t\\vec{v} - \\vec{P}\\), dann Skalarprodukt mit \\(\\vec{v}\\) gleich 0 setzen.' };
        },
        tipps: [`\\(\\overrightarrow{PF} = ${vTex(R.sub(p, P))} + t \\cdot ${vTex(v)}\\)`, `\\(${R.skalar(R.sub(p, P), v)} + ${R.skalar(v, v) === 1 ? '' : R.skalar(v, v)}t = 0\\)`],
        loesung: `\\(${R.skalar(R.sub(p, P), v)} + ${R.skalar(v, v) === 1 ? '' : R.skalar(v, v)}t = 0 \\Rightarrow t = ${t0}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${t0}\\)`,
      }),
      F: () => ({ _soll: F,
        id: 'F', titel: 'Lotfußpunkt',
        frage: 'Setze \\(t\\) in \\(g\\) ein.',
        eingabe: punktFeld('F'),
        pruefe: (w) => {
          const Pt = liesPunkt(w);
          if (gleich(Pt, F)) return { ok: true };
          if (gleich(Pt, p)) return { ok: false, hinweis: 'Das ist der Stützpunkt von \\(g\\) (\\(t = 0\\)). Setze den berechneten Wert für \\(t\\) ein.' };
          if (gleich(Pt, R.sub(p, R.mal(v, t0)))) return { ok: false, hinweis: 'Das Vorzeichen von \\(t\\) stimmt nicht: Setze genau den Wert aus dem ersten Schritt ein.' };
          if (gleich(Pt, P)) return { ok: false, hinweis: 'Das ist der Punkt \\(P\\). Der Lotfußpunkt \\(F\\) liegt auf \\(g\\).' };
          return { ok: false, hinweis: `\\(\\vec{OF} = ${vTex(p)} + ${kk(t0)} \\cdot ${vTex(v)}\\)` };
        },
        tipps: [`\\(t = ${t0}\\) einsetzen.`, `Rechne Koordinate für Koordinate: \\(x_F = ${p[0]} + ${kk(t0)} \\cdot ${kk(v[0])}\\), dann \\(y_F\\) und \\(z_F\\).`],
        loesung: `\\(${pTex(F, 'F')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${pTex(F, 'F')}\\)`,
      }),
      d: () => ({ _soll: [dist],
        id: 'd', titel: 'Abstand',
        frage: `Der Abstand ist die Länge von \\(\\overrightarrow{PF}\\).${rund(dist)}`,
        eingabe: abstFeld,
        pruefe: (w) => {
          if (nahe(w.d, dist)) return { ok: true };
          if (nahe(w.d, dist * dist)) return { ok: false, hinweis: 'Noch die Wurzel ziehen.' };
          if (nahe(w.d, PF.reduce((x, y) => x + Math.abs(y), 0))) return { ok: false, hinweis: 'Die Länge ist nicht die Summe der Koordinaten: quadrieren, addieren, Wurzel ziehen.' };
          if (nahe(w.d, R.betrag(v))) return { ok: false, hinweis: 'Das ist die Länge des Richtungsvektors \\(\\vec{v}\\). Gesucht ist die Länge von \\(\\overrightarrow{PF}\\).' };
          if (nahe(w.d, Math.abs(t0))) return { ok: false, hinweis: 'Das ist der Parameter \\(t\\), keine Länge. Der Abstand ist \\(|\\overrightarrow{PF}|\\).' };
          merke({ art: 'zahl', a: zahlWert(w.d), b: dist });
          return { ok: false, hinweis: '\\(d = |\\overrightarrow{PF}|\\)' };
        },
        tipps: [`\\(\\overrightarrow{PF} = ${vTex(PF)}\\)`, `\\(d = \\sqrt{${kk(PF[0])}^2 + ${kk(PF[1])}^2 + ${kk(PF[2])}^2}\\)`],
        loesung: `\\(d = ${wurzelTex(Math.round(dist * dist))}\\)`, loesungWert: true, zusammenfassung: () => `\\(d = ${wurzelTex(Math.round(dist * dist))}\\)`,
      }),
      A: () => {
        const A = R.betrag(v) * dist / 2;
        return H.zahl({ id: 'A', titel: 'Dreiecksfläche', frage: `\\(${pTex(p, 'Q')}\\) und \\(${pTex(R.add(p, v), 'R')}\\) liegen auf \\(g\\). Wie groß ist der Flächeninhalt des Dreiecks \\(PQR\\)?${rund(A)}`, label: 'A =', soll: A,
          tipps: ['Nimm \\(\\overline{QR}\\) als Grundseite. Wie hoch ist dann das Dreieck?', `Die Höhe ist der eben berechnete Abstand: \\(A = \\frac{1}{2} \\cdot |\\overrightarrow{QR}| \\cdot d\\) mit \\(|\\overrightarrow{QR}| = ${wurzelTex(R.skalar(v, v))}\\).`], loesung: `\\(A = \\frac{1}{2} \\cdot |\\overrightarrow{QR}| \\cdot d \\approx ${dezTex(A, 2)}\\)` });
      },
    };
    return ablauf(stufe === 'schwer' ? ['t', 'F', 'd', 'A'] : ['t', 'F', 'd'], S, (gezeigt) => {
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

function windschief(stufe) {
  for (;;) {
    const v = zvNicht0(-2, 2), w = zvNicht0(-2, 2);
    if (parallel(v, w)) continue;
    // leicht: beide Richtungsvektoren haben zwei Nullen (parallel zu Achsen)
    if (stufe === 'leicht' && (v.filter((x) => !x).length !== 2 || w.filter((x) => !x).length !== 2)) continue;
    const p = zv(-3, 3);
    // schwer: q so wählen, dass die Fußpunkte des gemeinsamen Lots ganzzahlige Parameter haben
    const t0 = wahl([-2, -1, 1, 2]), s0 = wahl([-2, -1, 1, 2]);
    const q = stufe === 'schwer' ? R.sub(R.add(R.add(p, R.mal(v, t0)), R.mal(R.kuerzeVektor(R.kreuz(v, w)), wahl([-1, 1]))), R.mal(w, s0)) : zv(-3, 3);
    if (q.some((x) => Math.abs(x) > 9)) continue;
    const n = R.kreuz(v, w), sp = R.skalar(R.sub(q, p), n);
    if (Math.abs(sp) < 1e-9 || n.some((x) => Math.abs(x) > 8)) continue;
    const dist = Math.abs(sp) / R.betrag(n);
    const g = { p, v }, h = { p: q, v: w };
    const S = {
      n: () => ({ _soll: n,
        id: 'n', titel: 'Gemeinsamer Normalenvektor',
        frage: 'Bestimme einen Vektor, der auf beiden Richtungsvektoren senkrecht steht.',
        eingabe: { art: 'vektoren', vektoren: [{ name: 'n', label: '\\vec{n} =' }] },
        pruefe: (a) => {
          const ist = liesVektor(a, 'n');
          const r = pruefeVektor(ist, n, { vielfach: true });
          if (r.ok || ist.some((x) => !Number.isFinite(x)) || R.istNull(ist)) return r;
          if (parallel(ist, [n[0], -n[1], n[2]])) return { ok: false, hinweis: 'Die mittlere Koordinate des Kreuzprodukts hat das falsche Vorzeichen: \\(n_2 = v_3 w_1 - v_1 w_3\\).' };
          if (parallel(ist, v) || parallel(ist, w)) return { ok: false, hinweis: 'Das ist ein Richtungsvektor der Geraden. Der gemeinsame Normalenvektor steht senkrecht auf beiden.' };
          if (gleich(ist, v.map((x, i) => x * w[i]))) return { ok: false, hinweis: 'Das Kreuzprodukt ist nicht das Produkt der Koordinaten – jede Koordinate ist eine Differenz zweier Produkte.' };
          const s1 = R.skalar(ist, v), s2 = R.skalar(ist, w);
          if (s1 && s2) return { ok: false, hinweis: 'Dieser Vektor steht auf keinem der beiden Richtungsvektoren senkrecht (Skalarprodukt prüfen).' };
          if (s1 || s2) return { ok: false, hinweis: `Er steht nur auf ${s1 ? '\\(\\vec{w}\\)' : '\\(\\vec{v}\\)'} senkrecht, nicht auf beiden.` };
          return r;
        },
        tipps: ['Vektorprodukt \\(\\vec{v} \\times \\vec{w}\\)', `Erste Koordinate: \\(n_1 = ${kk(v[1])} \\cdot ${kk(w[2])} - ${kk(v[2])} \\cdot ${kk(w[1])}\\), dann zyklisch weiter.`, 'Probe: Skalarprodukt mit beiden ist 0.'],
        loesung: `\\(\\vec{n} = \\vec{v} \\times \\vec{w} = ${vTex(n)}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\vec{n} = ${vTex(n)}\\)`,
      }),
      d: () => ({ _soll: [dist],
        id: 'd', titel: 'Abstand',
        frage: `Projiziere \\(\\overrightarrow{PQ}\\) auf \\(\\vec{n}\\) und berechne den Abstand.${rund(dist)}`,
        eingabe: abstFeld,
        pruefe: (a) => {
          if (nahe(a.d, dist)) return { ok: true };
          if (nahe(a.d, Math.abs(sp))) return { ok: false, hinweis: 'Noch durch \\(|\\vec{n}|\\) teilen.' };
          if (nahe(a.d, -dist)) return { ok: false, hinweis: 'Abstände sind nie negativ – Betrag.' };
          if (nahe(a.d, Math.abs(sp) / R.skalar(n, n))) return { ok: false, hinweis: 'Im Nenner steht \\(|\\vec{n}|\\), nicht \\(|\\vec{n}|^2\\).' };
          if (nahe(a.d, R.betrag(R.sub(q, p)))) return { ok: false, hinweis: 'Das ist die Länge von \\(\\overrightarrow{PQ}\\). Der Abstand ist nur der Anteil von \\(\\overrightarrow{PQ}\\) in Richtung \\(\\vec{n}\\): Skalarprodukt mit \\(\\vec{n}\\) durch \\(|\\vec{n}|\\).' };
          merke({ art: 'zahl', a: zahlWert(a.d), b: dist });
          return { ok: false, hinweis: '\\(d = \\frac{|\\overrightarrow{PQ} \\cdot \\vec{n}|}{|\\vec{n}|}\\)' };
        },
        tipps: ['\\(d = \\frac{|\\overrightarrow{PQ} \\cdot \\vec{n}|}{|\\vec{n}|}\\)', `\\(\\overrightarrow{PQ} = ${vTex(R.sub(q, p))}\\)`],
        loesung: `\\(d = \\frac{|${sp}|}{${wurzelTex(R.skalar(n, n)).split(' ')[0]}} \\approx ${dezTex(dist, 2)}\\)`, loesungWert: true,
        zusammenfassung: () => `\\(d \\approx ${dezTex(dist, 2)}\\)`,
      }),
      st: () => H.schritt({ id: 'st', titel: 'Fußpunkte des gemeinsamen Lots', frage: 'Wo ist der Abstand am kleinsten? Bestimme die Parameter \\(t\\) und \\(s\\) der beiden Lotfußpunkte \\(F \\in g\\), \\(G \\in h\\).', felder: [{ label: 't =', soll: t0 }, { label: 's =', soll: s0 }],
        tipps: ['\\(\\overrightarrow{FG}\\) steht senkrecht auf beiden Richtungsvektoren.', 'Stelle \\(\\overrightarrow{FG}\\) mit \\(t\\) und \\(s\\) auf und löse \\(\\overrightarrow{FG} \\cdot \\vec{v} = 0\\), \\(\\overrightarrow{FG} \\cdot \\vec{w} = 0\\).'], loesung: `\\(t = ${t0},\\ s = ${s0}\\), also \\(${pTex(R.add(p, R.mal(v, t0)), 'F')}\\), \\(${pTex(R.add(q, R.mal(w, s0)), 'G')}\\)`, falsch: [{ werte: [s0, t0], hinweis: '\\(t\\) gehört zu \\(g\\), \\(s\\) zu \\(h\\).' }] }),
    };
    return ablauf(stufe === 'schwer' ? ['n', 'd', 'st'] : ['n', 'd'], S, () => ({
      text: 'Die Geraden sind windschief. Berechne ihren Abstand.', tex: [gTex(g, 'g', 't'), gTex(h, 'h', 's')],
      grafik: null, werte: { art: 'ww', n, dist, sp },
      raum: { objekte: [{ art: 'gerade', ...g, farbe: BLAU, name: 'g' }, { art: 'gerade', ...h, farbe: GRUEN, name: 'h' }, { art: 'punkt', p, farbe: BLAU, name: 'P' }, { art: 'punkt', p: q, farbe: GRUEN, name: 'Q' }], bereich: 6 },
    }));
  }
}

const zuEbene = (n, d0) => `${H.linear(n)} = ${d0}`;
const abstand = (soll, tipps, loesung, falsch = []) => H.zahl({ id: 'd', titel: 'Abstand', frage: `Wie groß ist der Abstand?${rund(soll)}`, label: 'd =', soll, tipps, loesung, falsch });
const laengeN = (n, l) => H.zahl({ id: 'betrag', titel: 'Länge des Normalenvektors', frage: 'Berechne \\(|\\vec{n}|\\) für den Normalenvektor von \\(E\\).', label: '|\\vec{n}| =', soll: l, tipps: [`\\(\\vec{n} = ${vTex(n)}\\)`, `\\(\\sqrt{${H.quadrate(n)}}\\)`], loesung: `\\(|\\vec{n}| = ${l}\\)`, falsch: [{ werte: [l * l], hinweis: 'Noch die Wurzel ziehen.' }] });
const normale = () => { const [a, b, c, l] = wahl(NORMALEN.slice(0, 9)); return { n: [a, b, c].map((x) => x * wahl([1, -1]) + 0), l }; };

function parallele(stufe) {
  if (stufe === 'schwer') {
    // zwei parallele Geraden: Abstand über den Lotfußpunkt
    let v, p, u, t0, q;
    do {
      v = zvNicht0(-2, 2); p = zv(-3, 3); t0 = wahl([-2, -1, 1, 2]);
      u = R.kuerzeVektor(R.kreuz(v, zvNicht0(-2, 2))); q = R.sub(R.add(p, u), R.mal(v, t0));
    } while (R.istNull(u) || u.some((x) => Math.abs(x) > 4) || q.some((x) => Math.abs(x) > 9));
    const k = wahl([1, -1, 2]), h = { p: q, v: R.mal(v, k) }, dist = R.betrag(u), F = R.add(q, R.mal(v, t0));
    // Lotfußpunkt von P (Stützpunkt von g) auf h
    return H.aufgabe({ text: 'Die Geraden \\(g\\) und \\(h\\) sind parallel. Berechne ihren Abstand.', tex: [gTex({ p, v }, 'g', 't'), gTex(h, 'h', 's')],
      schritte: [
        H.zahl({ id: 's', titel: 'Lotfußpunkt', frage: `Suche auf \\(h\\) den Punkt \\(F\\), der dem Stützpunkt \\(${pTex(p, 'P')}\\) von \\(g\\) am nächsten liegt. Welches \\(s\\) gehört zu ihm?`, label: 's =', soll: t0 / k,
          tipps: ['\\(\\overrightarrow{PF}\\) steht senkrecht auf dem Richtungsvektor.', `\\(\\overrightarrow{PF} = ${vTex(R.sub(q, p))} + s \\cdot ${vTex(h.v)}\\), dann Skalarprodukt mit \\(${vTex(h.v)}\\) gleich 0.`], loesung: `\\(${R.skalar(R.sub(q, p), h.v)} + ${R.skalar(h.v, h.v) === 1 ? "" : R.skalar(h.v, h.v)}s = 0 \\Rightarrow s = ${dezTex(t0 / k, 3)}\\)` }),
        H.punkt({ id: 'F', titel: 'Punkt', frage: 'Bestimme \\(F\\).', soll: F, tipps: ['Setze \\(s\\) in \\(h\\) ein.', `\\(${vTex(q)} ${t0 / k < 0 ? "-" : "+"} ${dezTex(Math.abs(t0 / k), 3)} \\cdot ${vTex(h.v)}\\)`], loesung: `\\(${pTex(F, 'F')}\\)` }),
        abstand(dist, [`Der Abstand ist \\(|\\overrightarrow{PF}|\\).`, `\\(\\overrightarrow{PF} = ${vTex(u)}\\)`], `\\(d = |\\overrightarrow{PF}| = ${wurzelTex(Math.round(dist * dist))}\\)`),
      ], objekte: [H.oGerade(p, v, 'g'), H.oGerade(q, h.v, 'h', GRUEN), H.oPunkt(p, 'P'), H.oPunkt(F, 'F', ROT, 'F'), H.oStrecke(p, F, ROT, 'd')], bereich: 7 });
  }
  const { n, l } = normale();
  const d1 = zufall(-6, 9);
  let diff; do diff = stufe === 'leicht' ? l * wahl([-3, -2, -1, 1, 2, 3]) : nichtNull(-9, 9); while (stufe !== 'leicht' && diff % l === 0 && l > 1);
  const d2 = d1 + diff, dist = Math.abs(diff) / l, k = stufe === 'leicht' ? 1 : wahl([2, 3, -1, -2]);
  const n2 = n.map((x) => k * x + 0);
  const f = H.linear(n2) + ` = ${k * d2}`;
  const schritte = [laengeN(n, l)];
  if (stufe === 'mittel') schritte.unshift(H.zahl({ id: 'k', titel: 'Gleiche linke Seite', frage: 'Forme die Gleichung von \\(F\\) so um, dass links dasselbe steht wie bei \\(E\\). Welche Zahl steht dann rechts?', label: '\\text{rechte Seite} =', soll: d2, tipps: ['Die Koeffizienten von \\(F\\) sind ein Vielfaches der Koeffizienten von \\(E\\).', `Teile die ganze Gleichung durch \\(${k}\\).`], loesung: `\\(${zuEbene(n, d2)}\\)`, falsch: [{ werte: [k * d2], hinweis: 'Auch die rechte Seite muss geteilt werden.' }] }));
  schritte.push(abstand(dist, ['Bei gleicher linker Seite gilt \\(d = \\frac{|d_2 - d_1|}{|\\vec{n}|}\\).', `\\(d = \\frac{|${d2} - ${kk(d1)}|}{${l}}\\)`], `\\(d = \\frac{|${d2} - ${kk(d1)}|}{${l}} ${R.ungefaehr(dist)} ${dezTex(dist, 2)}\\)`, [{ werte: [Math.abs(diff)], hinweis: 'Noch durch \\(|\\vec{n}|\\) teilen.' }]));
  return H.aufgabe({ text: 'Die Ebenen \\(E\\) und \\(F\\) sind parallel. Berechne ihren Abstand.', tex: [`E\\colon\\ ${zuEbene(n, d1)}`, `F\\colon\\ ${f}`], schritte,
    objekte: [H.oEbene(n, d1, 'E'), H.oEbene(n, d2, 'F', H.LILA)], bereich: 7 });
}

function geradeParallel(stufe) {
  const { n, l } = normale();
  let v, A, P, d0, abw;
  do {
    v = R.kuerzeVektor(R.kreuz(n, zvNicht0(-2, 2)));
    A = zv(-2, 2); P = zv(-4, 4); d0 = R.skalar(n, A); abw = R.skalar(n, P) - d0;
  } while (R.istNull(v) || v.some((x) => Math.abs(x) > 9) || !abw || (stufe === 'leicht' && abw % l !== 0) || (stufe === 'schwer' && !(n[2] && v[2])));
  const dist = Math.abs(abw) / l, g = { p: P, v };
  const dS = abstand(dist, ['Alle Punkte von \\(g\\) sind gleich weit von \\(E\\) entfernt. Nimm den Stützpunkt.', `\\(d = \\frac{|\\vec{n} \\cdot \\vec{p} - d_0|}{|\\vec{n}|} = \\frac{|${R.skalar(n, P)} - ${kk(d0)}|}{${l}}\\)`], `\\(d = \\frac{|${R.skalar(n, P)} - ${kk(d0)}|}{${l}} ${R.ungefaehr(dist)} ${dezTex(dist, 2)}\\)`, [{ werte: [Math.abs(abw)], hinweis: 'Noch durch \\(|\\vec{n}|\\) teilen.' }]);
  const obj = [H.oEbene(n, d0, 'E'), H.oGerade(P, v, 'g'), H.oPunkt(P, 'P')];
  const nv = H.zahl({ id: 'nv', titel: 'Parallel?', frage: 'Berechne \\(\\vec{n} \\cdot \\vec{v}\\).', label: '\\vec{n} \\cdot \\vec{v} =', soll: 0, tipps: ['\\(\\vec{n}\\): Koeffizienten der Koordinatenform, \\(\\vec{v}\\): Richtungsvektor.', `\\(${H.rechnung(n, v)}\\)`], loesung: `\\(${H.rechnung(n, v)} = 0\\): \\(g\\) ist parallel zu \\(E\\).` });
  if (stufe === 'leicht') {
    return H.aufgabe({ text: 'Zeige, dass \\(g\\) parallel zu \\(E\\) ist, und berechne den Abstand.', tex: [gTex(g), `E\\colon\\ ${zuEbene(n, d0)}`], schritte: [nv, laengeN(n, l), dS], objekte: obj, bereich: 7 });
  }
  if (stufe === 'mittel') {
    let u, w;
    do { u = R.kuerzeVektor(R.kreuz(n, zvNicht0(-2, 2))); w = R.kuerzeVektor(R.kreuz(n, zvNicht0(-2, 2))); } while (R.istNull(u) || R.istNull(w) || parallel(u, w) || [...u, ...w].some((x) => Math.abs(x) > 9));
    return H.aufgabe({ text: 'Die Gerade \\(g\\) ist parallel zur Ebene \\(E\\). Berechne den Abstand.', tex: [gTex(g), `E\\colon\\ \\vec{x} = ${vTex(A)} + r \\cdot ${vTex(u)} + s \\cdot ${vTex(w)}`],
      schritte: [
        H.vektoren({ id: 'n', titel: 'Normalenvektor', frage: 'Bestimme einen Normalenvektor von \\(E\\).', namen: [['n', '\\vec{n} =']], soll: [n], pruefe: (x) => (!R.istNull(x) && parallel(x, n) ? true : 'Ein Normalenvektor steht senkrecht auf beiden Spannvektoren.'), tipps: ['Vektorprodukt der Spannvektoren.', `\\(${vTex(u)} \\times ${vTex(w)}\\)`], loesung: `\\(\\vec{n} = ${vTex(n)}\\) (oder ein Vielfaches)` }),
        H.zahl({ id: 'k', titel: 'Koordinatenform', frage: `\\(E\\colon\\ ${H.linear(n)} = d_0\\). Bestimme \\(d_0\\).`, label: 'd_0 =', soll: d0, tipps: ['Setze den Stützpunkt der Ebene ein.', `\\(${H.rechnung(n, A)}\\)`], loesung: `\\(d_0 = ${d0}\\)` }),
        dS,
      ], objekte: obj, bereich: 7 });
  }
  return H.aufgabe({ text: 'Bestimme \\(a\\) so, dass \\(g\\) parallel zu \\(E\\) ist. Berechne dann den Abstand.', tex: [`g\\colon\\ \\vec{x} = ${vTex(P)} + t \\cdot \\begin{pmatrix} ${v[0]} \\\\ ${v[1]} \\\\ a \\end{pmatrix}`, `E\\colon\\ ${zuEbene(n, d0)}`],
    schritte: [
      H.zahl({ id: 'a', titel: 'Parameter', frage: 'Welchen Wert muss \\(a\\) haben?', label: 'a =', soll: v[2], tipps: ['Parallel heißt: Der Richtungsvektor steht senkrecht auf \\(\\vec{n}\\).', `\\(${kk(n[0])} \\cdot ${kk(v[0])} + ${kk(n[1])} \\cdot ${kk(v[1])} + ${kk(n[2])} \\cdot a = 0\\)`], loesung: `\\(a = ${v[2]}\\)` }),
      laengeN(n, l), dS,
    ], objekte: [H.oEbene(n, d0, 'E'), H.oPunkt(P, 'P'), H.oGerade(P, v, 'g', BLAU, 'a')], bereich: 7 });
}

export { zufall };
