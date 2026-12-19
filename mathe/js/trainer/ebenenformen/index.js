// Trainer: Ebenenformen umwandeln (Parameterform, drei Punkte, Koordinatenform, Spurpunkte)

import { zahlGleich, zahlWert, artZweig } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';
import { R, wahl, zufall, zv, zvNicht0, parallel, vTex, pTex, koordTex, liesVektor, gleich, pruefeVektor, koordFeld, pruefeKoord } from '../raum-gemeinsam.js';

export const titel = 'Ebenenformen umwandeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

const TUERKIS = '#0891b2', DUNKEL = '#0f172a', BLAU = '#2563eb', ROT = '#e11d48', LILA = '#7c3aed';
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const co = (v) => (v === 1 ? '' : v === -1 ? '-' : `${v}`);
const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
const kgv = (a, b) => Math.abs(a * b) / ggt(a, b);

function ablauf(reihe, S, info) {
  const fertig = [], gezeigt = new Set();
  const bild = () => info.bild(gezeigt);
  return {
    ...info.kopf, grafik: null,
    raum: { objekte: bild(), bereich: info.bereich || 6 },
    nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    naechster() {
      const id = reihe.find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

const nSchritt = (u, v, n) => ({
  id: 'n', titel: 'Normalenvektor',
  frage: 'Bestimme einen Normalenvektor – er steht senkrecht auf beiden Spannvektoren.',
  eingabe: { art: 'vektoren', vektoren: [{ name: 'n', label: '\\vec{n} =' }] },
  pruefe: (a) => {
    const ist = liesVektor(a, 'n');
    const r = pruefeVektor(ist, n, { vielfach: true });
    if (r.ok || ist.some((x) => !Number.isFinite(x))) return r;
    const k = R.kreuz(u, v);
    if (!R.istNull(ist) && parallel(ist, [k[0], -k[1], k[2]])) return { ok: false, hinweis: 'Die mittlere Koordinate des Kreuzprodukts hat das falsche Vorzeichen: \\(n_2 = u_3 v_1 - u_1 v_3\\).' };
    if (gleich(ist, u.map((x, i) => x * v[i]))) return { ok: false, hinweis: 'Das Kreuzprodukt ist nicht das Produkt der Koordinaten – jede Koordinate ist eine Differenz zweier Produkte.' };
    if (!R.istNull(ist) && (parallel(ist, u) || parallel(ist, v))) return { ok: false, hinweis: 'Das ist ein Spannvektor – er liegt in der Ebene. Der Normalenvektor steht senkrecht dazu.' };
    if (!R.istNull(ist) && Math.abs(R.skalar(ist, n)) < 1e-9) return { ok: false, hinweis: 'Dieser Vektor liegt in der Ebene (er lässt sich aus \\(\\vec{u}\\) und \\(\\vec{v}\\) kombinieren). Der Normalenvektor steht senkrecht zu beiden.' };
    const s1 = R.skalar(ist, u), s2 = R.skalar(ist, v);
    return { ok: false, hinweis: s1 && s2 ? 'Der Vektor steht auf keinem der beiden senkrecht.' : `Er steht nur auf ${s1 ? '\\(\\vec{v}\\)' : '\\(\\vec{u}\\)'} senkrecht.` };
  },
  tipps: ['Vektorprodukt \\(\\vec{u} \\times \\vec{v}\\)', '\\(\\begin{pmatrix} u_2v_3 - u_3v_2 \\\\ u_3v_1 - u_1v_3 \\\\ u_1v_2 - u_2v_1 \\end{pmatrix}\\)', `Erste Koordinate: \\(n_1 = ${kk(u[1])} \\cdot ${kk(v[2])} - ${kk(u[2])} \\cdot ${kk(v[1])}\\), dann zyklisch weiter.`],
  loesung: `\\(\\vec{u} \\times \\vec{v} = ${vTex(R.kreuz(u, v))}${R.betrag(R.sub(R.kreuz(u, v), n)) > 1e-9 ? ` \\;\\Rightarrow\\; \\vec{n} = ${vTex(n)}` : ''}\\)`,
  loesungWert: true, zusammenfassung: () => `\\(\\vec{n} = ${vTex(n)}\\)`,
});

const kSchritt = (n, d, A) => ({
  id: 'koord', titel: 'Koordinatenform',
  frage: `Stelle die Koordinatenform auf. Setze dazu \\(${pTex(A, 'A')}\\) ein.`,
  eingabe: koordFeld(),
  pruefe: (w) => pruefeKoord(w, n, d),
  tipps: ['\\(n_1 x + n_2 y + n_3 z = d\\)', `\\(d = \\vec{n} \\cdot \\vec{a} = ${n[0]} \\cdot ${kk(A[0])} + ${kk(n[1])} \\cdot ${kk(A[1])} + ${kk(n[2])} \\cdot ${kk(A[2])}\\) (mit \\(\\vec{n} = ${vTex(n)}\\))`],
  loesung: `\\(E\\colon\\ ${koordTex(n, d)}\\)`, loesungWert: true, zusammenfassung: () => `\\(E\\colon\\ ${koordTex(n, d)}\\)`,
});

export const arten = [
  { id: 'parameter', titel: 'Parameterform → Koordinatenform' },
  { id: 'dreipunkte', titel: 'Ebene durch drei Punkte' },
  { id: 'spurpunkte', titel: 'Spurpunkte' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { parameter: 'leicht', dreipunkte: 'mittel', spurpunkte: 'schwer' }, stufe));
  if (stufe === 'schwer') return spurpunkte();
  for (;;) {
    const A = zv(-3, 3);
    let u = zvNicht0(-3, 3), v = zvNicht0(-3, 3);
    if (parallel(u, v)) continue;
    const n = R.kuerzeVektor(R.kreuz(u, v));
    if (n.some((x) => Math.abs(x) > 9)) continue;
    const d = R.skalar(n, A);
    const B = R.add(A, u), C = R.add(A, v);
    if ([...B, ...C].some((x) => Math.abs(x) > 6)) continue;
    const S = {
      uv: () => ({
        id: 'uv', titel: 'Spannvektoren',
        frage: 'Bestimme zwei Spannvektoren der Ebene.',
        eingabe: { art: 'vektoren', vektoren: [{ name: 'u', label: '\\vec{u} = \\overrightarrow{AB} =' }, { name: 'v', label: '\\vec{v} = \\overrightarrow{AC} =' }] },
        pruefe: (a) => {
          if (!gleich(u, B) && gleich(liesVektor(a, 'u'), B)) return { ok: false, hinweis: 'Das sind die Koordinaten von \\(B\\). Der Spannvektor ist der Verbindungsvektor \\(B - A\\).' };
          if (!gleich(v, C) && gleich(liesVektor(a, 'v'), C)) return { ok: false, hinweis: 'Das sind die Koordinaten von \\(C\\). Der Spannvektor ist der Verbindungsvektor \\(C - A\\).' };
          const r1 = pruefeVektor(liesVektor(a, 'u'), u, { gegen: 'Spitze minus Fuß: \\(B - A\\).' });
          if (!r1.ok) return { ok: false, hinweis: `\\(\\overrightarrow{AB}\\): ${r1.hinweis}` };
          const r2 = pruefeVektor(liesVektor(a, 'v'), v, { gegen: 'Spitze minus Fuß: \\(C - A\\).' });
          return r2.ok ? r2 : { ok: false, hinweis: `\\(\\overrightarrow{AC}\\): ${r2.hinweis}` };
        },
        tipps: ['\\(\\overrightarrow{AB} = B - A\\)', `\\(\\overrightarrow{AB} = ${vTex(B)} - ${vTex(A)}\\), entsprechend \\(\\overrightarrow{AC} = C - A\\).`],
        loesung: `\\(\\vec{u} = ${vTex(u)},\\ \\vec{v} = ${vTex(v)}\\)`, loesungWert: true, zusammenfassung: () => `\\(E\\colon\\ \\vec{x} = ${vTex(A)} + r ${vTex(u)} + s ${vTex(v)}\\)`,
      }),
      n: () => nSchritt(u, v, n),
      koord: () => kSchritt(n, d, A),
    };
    const reihe = stufe === 'leicht' ? ['n', 'koord'] : ['uv', 'n', 'koord'];
    return ablauf(reihe, S, {
      kopf: {
        text: stufe === 'leicht' ? 'Wandle die Ebene in Koordinatenform um.' : 'Bestimme die Koordinatenform der Ebene durch die drei Punkte.',
        tex: stufe === 'leicht' ? `E\\colon\\ \\vec{x} = ${vTex(A)} + r \\cdot ${vTex(u)} + s \\cdot ${vTex(v)}` : [pTex(A, 'A'), pTex(B, 'B'), pTex(C, 'C')],
        werte: { A, u, v, n, d },
      },
      bild: (g) => [
        ...(g.has('koord') ? [{ art: 'ebene', n, d, farbe: TUERKIS, name: 'E' }] : []),
        { art: 'punkt', p: A, farbe: DUNKEL, name: 'A' },
        ...(stufe === 'leicht' ? [{ art: 'vektor', von: A, v: u, farbe: BLAU, name: 'u' }, { art: 'vektor', von: A, v, farbe: ROT, name: 'v' }]
          : [{ art: 'punkt', p: B, farbe: DUNKEL, name: 'B' }, { art: 'punkt', p: C, farbe: DUNKEL, name: 'C' }, ...(g.has('uv') ? [{ art: 'vektor', von: A, v: u, farbe: BLAU }, { art: 'vektor', von: A, v, farbe: ROT }] : [])]),
        ...(g.has('n') ? [{ art: 'vektor', von: A, v: R.mal(n, 2.5 / R.betrag(n)), farbe: LILA, name: 'n' }] : []),
      ],
    });
  }
}

function spurpunkte() {
  const a = wahl([-6, -4, -3, -2, 2, 3, 4, 6]), b = wahl([-6, -4, -3, -2, 2, 3, 4, 6]), c = wahl([-6, -4, -3, -2, 2, 3, 4, 6]);
  const L = kgv(kgv(a, b), c);
  const n = [L / a, L / b, L / c], d = L;
  const g = Math.abs([...n, d].reduce((x, y) => ggt(x, y), 0)) || 1;
  const nn = n.map((x) => x / g), dd = d / g;
  const achsen = [['x', a, [a, 0, 0]], ['y', b, [0, b, 0]], ['z', c, [0, 0, c]]];
  const S = {
    sp: () => ({
      id: 'sp', titel: 'Spurpunkte',
      frage: 'Wo schneidet die Ebene die Koordinatenachsen? Setze jeweils zwei Koordinaten 0.',
      eingabe: { art: 'felder', felder: achsen.map(([x]) => ({ name: x, label: `S_${x}\\colon\\ ${x} =`, vorschau: false })) },
      pruefe: (w) => {
        const falsch = achsen.filter(([x, wert]) => !zahlGleich(w[x], wert)).map(([x]) => x);
        if (falsch.length) {
          const f = falsch[0], idx = 'xyz'.indexOf(f), val = zahlWert(w[f]), c = nn[idx];
          if (Math.abs(c) !== 1 && Math.abs(val - dd) < 0.011) return { ok: false, hinweis: `\\(S_${f}\\): Das ist die rechte Seite. Noch durch den Koeffizienten \\(${c}\\) teilen.` };
          if (Math.abs(c) !== 1 && Math.abs(val - c) < 0.011) return { ok: false, hinweis: `\\(S_${f}\\): Das ist der Koeffizient. Gesucht ist die Lösung von \\(${co(c)}${f} = ${dd}\\).` };
          const wert = achsen[idx][1];
          const andere = achsen.filter(([x]) => x !== f).some(([, wv]) => Math.abs(val - wv) < 0.011);
          if (andere) return { ok: false, hinweis: `\\(S_${f}\\): Das ist der Wert einer anderen Achse. Für \\(S_${f}\\) setzt du die anderen beiden Koordinaten 0 und löst nach \\(${f}\\).` };
          merke({ art: 'zahl', a: val, b: wert });
        }
        return falsch.length ? { ok: false, hinweis: `\\(S_${falsch[0]}\\): Setze die anderen beiden Koordinaten 0 und löse nach \\(${falsch[0]}\\).` } : { ok: true };
      },
      tipps: [`Für \\(S_x\\): \\(y = z = 0 \\Rightarrow ${co(nn[0])}x = ${dd}\\)`, `Entsprechend \\(S_y\\): \\(${co(nn[1])}y = ${dd}\\) und \\(S_z\\): \\(${co(nn[2])}z = ${dd}\\) – jeweils durch den Koeffizienten teilen.`],
      loesung: `\\(${achsen.map(([x, , p]) => pTex(p, `S_${x}`)).join(',\\ ')}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${achsen.map(([x, , p]) => pTex(p, `S_${x}`)).join(',\\ ')}\\)`,
    }),
    n: () => ({
      id: 'n', titel: 'Normalenvektor ablesen',
      frage: 'Lies einen Normalenvektor ab.',
      eingabe: { art: 'vektoren', vektoren: [{ name: 'n', label: '\\vec{n} =' }] },
      pruefe: (w) => pruefeVektor(liesVektor(w, 'n'), nn, { vielfach: true }),
      tipps: ['Die Zahlen vor \\(x, y, z\\).', `In \\(${koordTex(nn, dd)}\\) gehört jeder Koeffizient zu einer Variablen: ohne Zahl davor steht eine 1, mit Minus davor eine −1. Die rechte Seite gehört nicht zu \\(\\vec{n}\\).`],
      loesung: `\\(\\vec{n} = ${vTex(nn)}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\vec{n} = ${vTex(nn)}\\)`,
    }),
  };
  return ablauf(['n', 'sp'], S, {
    kopf: { text: 'Bestimme Normalenvektor und Spurpunkte der Ebene.', tex: `E\\colon\\ ${koordTex(nn, dd)}`, werte: { n: nn, d: dd, achsen } },
    bild: (gz) => [
      ...(gz.has('sp') ? [{ art: 'dreieck', ecken: achsen.map((x) => x[2]), farbe: LILA }] : [{ art: 'ebene', n: nn, d: dd, farbe: TUERKIS, name: 'E' }]),
      ...(gz.has('sp') ? achsen.map(([x, , p]) => ({ art: 'punkt', p, farbe: DUNKEL, name: `S${x}`, lot: false })) : []),
    ],
    bereich: 7,
  });
}

export { zufall };
