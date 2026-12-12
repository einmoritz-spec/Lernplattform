// Trainer: Ebenenformen umwandeln (Parameterform, drei Punkte, Koordinatenform, Spurpunkte)

import { zahlGleich } from '../gemeinsam.js';
import { R, wahl, zufall, zv, zvNicht0, parallel, vTex, pTex, koordTex, liesVektor, pruefeVektor, koordFeld, pruefeKoord } from '../raum-gemeinsam.js';

export const titel = 'Ebenenformen umwandeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

const TUERKIS = '#0891b2', DUNKEL = '#0f172a', BLAU = '#2563eb', ROT = '#e11d48', LILA = '#7c3aed';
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
    const s1 = R.skalar(ist, u), s2 = R.skalar(ist, v);
    return { ok: false, hinweis: s1 && s2 ? 'Der Vektor steht auf keinem der beiden senkrecht.' : `Er steht nur auf ${s1 ? '\\(\\vec{v}\\)' : '\\(\\vec{u}\\)'} senkrecht.` };
  },
  tipps: ['Vektorprodukt \\(\\vec{u} \\times \\vec{v}\\)', '\\(\\begin{pmatrix} u_2v_3 - u_3v_2 \\\\ u_3v_1 - u_1v_3 \\\\ u_1v_2 - u_2v_1 \\end{pmatrix}\\)'],
  loesung: `\\(\\vec{u} \\times \\vec{v} = ${vTex(R.kreuz(u, v))}${R.betrag(R.sub(R.kreuz(u, v), n)) > 1e-9 ? ` \\;\\Rightarrow\\; \\vec{n} = ${vTex(n)}` : ''}\\)`,
  loesungWert: true, zusammenfassung: () => `\\(\\vec{n} = ${vTex(n)}\\)`,
});

const kSchritt = (n, d, A) => ({
  id: 'koord', titel: 'Koordinatenform',
  frage: `Stelle die Koordinatenform auf. Setze dazu \\(${pTex(A, 'A')}\\) ein.`,
  eingabe: koordFeld(),
  pruefe: (w) => pruefeKoord(w, n, d),
  tipps: ['\\(n_1 x + n_2 y + n_3 z = d\\)', `\\(d = \\vec{n} \\cdot \\vec{a} = ${d}\\)`],
  loesung: `\\(E\\colon\\ ${koordTex(n, d)}\\)`, loesungWert: true, zusammenfassung: () => `\\(E\\colon\\ ${koordTex(n, d)}\\)`,
});

export function neueAufgabe(stufe) {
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
          const r1 = pruefeVektor(liesVektor(a, 'u'), u, { gegen: 'Spitze minus Fuß: \\(B - A\\).' });
          if (!r1.ok) return { ok: false, hinweis: `\\(\\overrightarrow{AB}\\): ${r1.hinweis}` };
          const r2 = pruefeVektor(liesVektor(a, 'v'), v, { gegen: 'Spitze minus Fuß: \\(C - A\\).' });
          return r2.ok ? r2 : { ok: false, hinweis: `\\(\\overrightarrow{AC}\\): ${r2.hinweis}` };
        },
        tipps: ['\\(\\overrightarrow{AB} = B - A\\)'],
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
        return falsch.length ? { ok: false, hinweis: `\\(S_${falsch[0]}\\): Setze die anderen beiden Koordinaten 0 und löse nach \\(${falsch[0]}\\).` } : { ok: true };
      },
      tipps: [`Für \\(S_x\\): \\(y = z = 0 \\Rightarrow ${nn[0]}x = ${dd}\\)`],
      loesung: `\\(${achsen.map(([x, , p]) => pTex(p, `S_${x}`)).join(',\\ ')}\\)`, loesungWert: true,
      zusammenfassung: () => `\\(${achsen.map(([x, , p]) => pTex(p, `S_${x}`)).join(',\\ ')}\\)`,
    }),
    n: () => ({
      id: 'n', titel: 'Normalenvektor ablesen',
      frage: 'Lies einen Normalenvektor ab.',
      eingabe: { art: 'vektoren', vektoren: [{ name: 'n', label: '\\vec{n} =' }] },
      pruefe: (w) => pruefeVektor(liesVektor(w, 'n'), nn, { vielfach: true }),
      tipps: ['Die Zahlen vor \\(x, y, z\\).'],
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
