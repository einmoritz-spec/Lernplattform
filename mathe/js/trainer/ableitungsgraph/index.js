// Trainer: Graph und Ableitungsgraph
import { wahl, mischen, zahlWert, dezTex } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { graph, FAMILIEN, verschieden, andereSteigung } from './bilder.js';

export const titel = 'Graph und Ableitungsgraph';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'graphwaehlen', titel: 'Vom Graphen von f zu f′' },
  { id: 'rueckwaerts', titel: 'Vom Graphen von f′ zu f' },
  { id: 'aussagen', titel: 'Aussagen über f aus dem Graphen von f′' },
];

const FAM = { leicht: ['gerade', 'parabel', 'parabel'], mittel: ['kubisch'], schwer: ['sattel', 'vierten', 'sinus'] };
const BUCHSTABEN = ['A', 'B', 'C', 'D'];
const t = (v) => (Number.isInteger(v) ? String(v) : dezTex(v, 2));
const bild = (f, name, farbe) => graph(f, name, farbe, 240);
const ziehe = (stufe) => FAMILIEN[wahl(FAM[stufe])]();
const ganz = (liste) => liste.filter((v) => Number.isInteger(v));

// richtiger Graph und drei deutlich verschiedene falsche
function auswahlGraphen(richtig, kandidaten, passt) {
  const gewaehlt = [{ f: richtig, ok: true }];
  for (const k of mischen(kandidaten)) {
    if (gewaehlt.length === 4) break;
    if (passt(k.f) && gewaehlt.every((g) => verschieden(g.f, k.f))) gewaehlt.push(k);
  }
  if (gewaehlt.length < 4) return null;
  const liste = mischen(gewaehlt);
  return {
    optionen: liste.map((g, i) => ({ id: BUCHSTABEN[i], text: `<b>${BUCHSTABEN[i]}</b>${graph(g.f, `Graph ${BUCHSTABEN[i]}`)}` })),
    soll: BUCHSTABEN[liste.findIndex((g) => g.ok)],
    hinweise: Object.fromEntries(liste.map((g, i) => [BUCHSTABEN[i], g.hinweis]).filter((e) => e[1])),
    liste,
  };
}

const vorzeichenReihen = (A) => {
  const xs = mischen([-3, -2, -1, 0, 1, 2, 3].filter((x) => Math.abs(A.df(x)) > 0.2 && Math.abs(A.f(x)) <= 4)).slice(0, 2).sort((a, b) => a - b);
  if (xs.length < 2) return null;
  return reihenSchritt({
    id: 'vz', titel: 'Vorzeichen der Steigung', frage: 'Ist die Ableitung an diesen Stellen positiv oder negativ?',
    reihen: xs.map((x) => ({
      label: `\\(f'(${x})\\)`, soll: A.df(x) > 0 ? 'p' : 'n',
      optionen: [{ id: 'p', text: 'positiv' }, { id: 'n', text: 'negativ' }],
      hinweis: `Schau bei \\(x = ${x}\\): Geht der Graph von \\(f\\) dort bergauf oder bergab?`,
    })),
    tipps: ['Die Ableitung ist die Steigung des Graphen.', 'Bergauf: positiv. Bergab: negativ.'],
    loesung: xs.map((x) => `\\(f'(${x}) ${A.df(x) > 0 ? '> 0' : '< 0'}\\), denn der Graph ${A.df(x) > 0 ? 'steigt' : 'fällt'}`).join('; '),
  });
};

// Stellen mit waagerechter Tangente (kommaweise in Feldern)
const stellenSchritt = (id, titelText, frage, werte, tipps, loesung) => zahlSchritt({
  id, titel: titelText, frage,
  felder: werte.map((v, i) => ({ label: werte.length === 1 ? 'x =' : `x_${i + 1} =`, soll: v })),
  tol: 0.2, tipps, loesung,
});

function graphWaehlen(stufe) {
  for (;;) {
    const A = ziehe(stufe);
    const kand = [
      { f: A.f, hinweis: 'Das ist der Graph von \\(f\\) selbst. Gesucht ist der Graph seiner Steigung.' },
      { f: (x) => -A.df(x), hinweis: 'Vorzeichen vertauscht: Wo \\(f\\) steigt, liegt \\(f\'\\) über der x-Achse.' },
      { f: (x) => A.df(x) + 2, hinweis: 'Die Nullstellen von \\(f\'\\) liegen genau dort, wo \\(f\\) eine waagerechte Tangente hat.' },
      { f: (x) => A.df(x) - 2, hinweis: 'Die Nullstellen von \\(f\'\\) liegen genau dort, wo \\(f\\) eine waagerechte Tangente hat.' },
      { f: (x) => A.df(x - 1.5), hinweis: 'Dieser Graph ist verschoben. Vergleiche die Stellen mit Steigung 0.' },
      { f: (x) => A.df(-x), hinweis: 'Dieser Graph ist gespiegelt. Prüfe links und rechts, ob \\(f\\) steigt oder fällt.' },
      { f: A.ddf, hinweis: 'Das sieht nach der zweiten Ableitung aus. Vergleiche die Stellen mit Steigung 0.' },
    ];
    if (A.art === 'gerade') kand.push({ f: () => A.f(0), hinweis: 'Das ist der y-Achsenabschnitt als waagerechte Gerade. Gefragt ist die Steigung.' });
    const W = auswahlGraphen(A.df, kand, (g) => verschieden(g, A.df));
    if (!W) continue;
    const wahlSchritt = auswahlSchritt({
      id: 'wahl', titel: 'Ableitungsgraph', frage: 'Welcher Graph zeigt \\(f\'\\)?',
      optionen: W.optionen, soll: W.soll, hinweise: W.hinweise,
      tipps: ['Wo \\(f\\) steigt, ist \\(f\'\\) positiv. Wo \\(f\\) eine waagerechte Tangente hat, ist \\(f\'\\) null.', 'Suche zuerst die Nullstellen von \\(f\'\\), dann das Vorzeichen dazwischen.'],
      loesung: `Graph ${W.soll}: Er ist positiv, wo \\(f\\) steigt, und negativ, wo \\(f\\) fällt.`,
    });
    let erster;
    if (stufe === 'leicht') erster = vorzeichenReihen(A);
    else if (stufe === 'mittel') erster = stellenSchritt('nst', 'Waagerechte Tangenten', 'An welchen Stellen hat \\(f\\) eine waagerechte Tangente? Lies ab.', A.nst, ['Suche Hoch- und Tiefpunkte.', 'Gesucht sind die x-Werte, nicht die y-Werte.'], `\\(x_1 = ${A.nst[0]},\\ x_2 = ${A.nst[1]}\\)`);
    let zweiter = null;
    if (stufe === 'schwer') {
      const anzahl = A.ws.filter((w) => Math.abs(w) <= 3.5).length;
      erster = vorzeichenReihen(A);
      zweiter = zahlSchritt({
        id: 'wende', titel: 'Extremstellen von f′', frage: 'Wie viele Extremstellen hat \\(f\'\\) im Bereich von −3,5 bis 3,5?',
        felder: [{ label: '\\text{Anzahl} =', soll: anzahl }],
        tipps: ['Extremstellen von \\(f\'\\) sind Wendestellen von \\(f\\).', 'Zähle, wie oft der Graph von \\(f\\) seine Krümmung wechselt.'],
        loesung: `\\(${anzahl}\\): So viele Wendestellen hat \\(f\\) in diesem Bereich.`,
      });
    }
    if (!erster) continue;
    return folge({ text: `Gegeben ist der Graph von \\(f\\). Untersuche seine Steigung.${bild(A.f, 'Graph von f')}`, schritte: [erster, wahlSchritt, ...(zweiter ? [zweiter] : [])] });
  }
}

const vorzeichenwechsel = (df, s) => { const l = df(s - 0.3), r = df(s + 0.3); return l > 0 && r < 0 ? 'hp' : l < 0 && r > 0 ? 'tp' : 'sp'; };
const PUNKT = { hp: 'Hochpunkt', tp: 'Tiefpunkt', sp: 'Sattelpunkt' };

function rueckwaerts(stufe) {
  for (;;) {
    const A = FAMILIEN[wahl(stufe === 'leicht' ? ['parabel'] : FAM[stufe])]();
    const kand = [
      { f: (x) => -A.f(x), hinweis: 'Hier ist alles gespiegelt: Wo \\(f\'\\) positiv ist, muss \\(f\\) steigen.' },
      { f: A.df, hinweis: 'Das ist der Graph von \\(f\'\\) selbst.' },
      { f: (x) => A.f(x - 1.5), hinweis: 'Die Extremstellen von \\(f\\) müssen bei den Nullstellen von \\(f\'\\) liegen.' },
      { f: (x) => A.f(x + 1.5), hinweis: 'Die Extremstellen von \\(f\\) müssen bei den Nullstellen von \\(f\'\\) liegen.' },
      { f: (x) => A.f(-x), hinweis: 'Prüfe links und rechts: Das Vorzeichen von \\(f\'\\) sagt, ob \\(f\\) steigt oder fällt.' },
      { f: A.ddf, hinweis: 'Das ist die Ableitung von \\(f\'\\). Du suchst die andere Richtung.' },
    ];
    const W = auswahlGraphen(A.f, kand, (g) => andereSteigung(g, A.f));
    if (!W) continue;
    const wahlSchritt = auswahlSchritt({
      id: 'wahl', titel: 'Graph von f', frage: 'Welcher Graph kann zu \\(f\\) gehören?',
      optionen: W.optionen, soll: W.soll, hinweise: W.hinweise,
      tipps: ['Wo \\(f\'\\) positiv ist, steigt \\(f\\). Wo \\(f\'\\) negativ ist, fällt \\(f\\).', 'Bei den Nullstellen von \\(f\'\\) hat \\(f\\) eine waagerechte Tangente.'],
      loesung: `Graph ${W.soll}: Er steigt, wo \\(f'\\) positiv ist. Seine waagerechten Tangenten liegen bei den Nullstellen von \\(f'\\). Die Höhe des Graphen ist durch \\(f'\\) nicht festgelegt.`,
    });
    let schritte;
    const nstSichtbar = A.nst.filter((s) => Math.abs(s) <= 3);
    if (stufe === 'schwer') {
      const ws = A.ws.filter((w) => Math.abs(w) <= 3.5);
      schritte = [wahlSchritt, zahlSchritt({
        id: 'wende', titel: 'Wendestellen', frage: 'Wie viele Wendestellen hat \\(f\\) im Bereich von −3,5 bis 3,5?',
        felder: [{ label: '\\text{Anzahl} =', soll: ws.length }],
        tipps: ['Wendestellen von \\(f\\) sind Extremstellen von \\(f\'\\).', 'Zähle die Hoch- und Tiefpunkte im Graphen von \\(f\'\\).'],
        loesung: `\\(${ws.length}\\): So viele Extrempunkte hat der Graph von \\(f'\\) in diesem Bereich.`,
      })];
    } else {
      schritte = [reihenSchritt({
        id: 'art', titel: 'Extrempunkte von f', frage: 'Was hat \\(f\\) an den Nullstellen von \\(f\'\\)?',
        reihen: nstSichtbar.map((s) => ({
          label: `\\(x = ${t(s)}\\)`, soll: vorzeichenwechsel(A.df, s),
          optionen: ['hp', 'tp', 'sp'].map((id) => ({ id, text: PUNKT[id] })),
          hinweis: `Welches Vorzeichen hat \\(f'\\) links und rechts von \\(x = ${t(s)}\\)?`,
        })),
        tipps: ['Wechsel von \\(+\\) nach \\(-\\): Hochpunkt. Von \\(-\\) nach \\(+\\): Tiefpunkt.', 'Lies ab, ob \\(f\'\\) über oder unter der x-Achse liegt.'],
        loesung: nstSichtbar.map((s) => `\\(x = ${t(s)}\\): ${PUNKT[vorzeichenwechsel(A.df, s)]}`).join(', '),
      }), wahlSchritt];
    }
    return folge({ text: `Gegeben ist der Graph der Ableitung \\(f'\\). Wie sieht \\(f\\) aus?${bild(A.df, 'Graph der Ableitung', '#7c3aed')}`, schritte });
  }
}

const PRUEF = (von, bis) => Array.from({ length: 21 }, (_, i) => von + 0.05 + ((bis - von - 0.1) * i) / 20);
function kandidaten(A, stufe) {
  const liste = [];
  const neu = (typ, text, wahr, grund) => liste.push({ typ, text, wahr, grund });
  for (let a = -3; a <= 2; a++) {
    const w = PRUEF(a, a + 1).map(A.df);
    const s = w.every((v) => v > 0.05) ? 1 : w.every((v) => v < -0.05) ? -1 : 0;
    if (!s) continue;
    const I = `[${a};\\,${a + 1}]`;
    for (const wie of [1, -1]) neu('mono', `\\(f\\) ist im Intervall \\(${I}\\) streng monoton ${wie > 0 ? 'steigend' : 'fallend'}.`, s === wie, `\\(f'\\) ist dort ${s > 0 ? 'positiv' : 'negativ'}.`);
    neu('werte', `Es gilt \\(f(${a + 1}) > f(${a})\\).`, s > 0, `\\(f'\\) ist zwischen \\(${a}\\) und \\(${a + 1}\\) ${s > 0 ? 'positiv, also wächst' : 'negativ, also fällt'} \\(f\\).`);
  }
  for (let s = -3; s <= 3; s++) {
    const v = A.df(s), nst = Math.abs(v) < 1e-9, art = nst ? vorzeichenwechsel(A.df, s) : null;
    const grund = !nst ? `\\(f'(${s}) \\neq 0\\).` : art === 'sp' ? `\\(f'(${s}) = 0\\), aber ohne Vorzeichenwechsel.` : `\\(f'\\) wechselt dort das Vorzeichen von ${art === 'hp' ? '+ nach −' : '− nach +'}.`;
    if (nst || Math.abs(s) <= 2) for (const p of ['hp', 'tp']) neu('extrem', `Der Graph von \\(f\\) hat bei \\(x = ${s}\\) einen ${PUNKT[p]}.`, art === p, grund);
    if (stufe === 'schwer' && nst) neu('sattel', `Der Graph von \\(f\\) hat bei \\(x = ${s}\\) einen Sattelpunkt.`, art === 'sp', grund);
    if (stufe !== 'leicht' && Math.abs(s) <= 2) {
      const l = A.ddf(s - 0.3), r = A.ddf(s + 0.3), ws = Math.abs(A.ddf(s)) < 1e-9 && l * r < 0;
      const flach = !A.ws.some((w) => Math.abs(w - s) > 1e-9 && Math.abs(w - s) < 0.5);
      if (flach) neu('wende', `Der Graph von \\(f\\) hat bei \\(x = ${s}\\) eine Wendestelle.`, ws, ws ? '\\(f\'\\) hat dort einen Extrempunkt.' : '\\(f\'\\) hat dort keinen Extrempunkt.');
    }
    if (Math.abs(v - Math.round(v)) < 1e-9 && Math.abs(v) <= 3 && !nst) {
      neu('steig', `Die Tangente an den Graphen von \\(f\\) bei \\(x = ${s}\\) hat die Steigung \\(${Math.round(v)}\\).`, true, `\\(f'(${s}) = ${Math.round(v)}\\).`);
      neu('steig', `Die Tangente an den Graphen von \\(f\\) bei \\(x = ${s}\\) hat die Steigung \\(${-Math.round(v)}\\).`, false, `Es ist \\(f'(${s}) = ${Math.round(v)}\\).`);
    }
  }
  if (stufe === 'schwer') for (let a = -3; a <= 2; a++) {
    const w = PRUEF(a, a + 1).map(A.ddf);
    const s = w.every((v) => v > 0.05) ? 1 : w.every((v) => v < -0.05) ? -1 : 0;
    if (s) for (const wie of [1, -1]) neu('kruemm', `Der Graph von \\(f\\) ist im Intervall \\([${a};\\,${a + 1}]\\) ${wie > 0 ? 'linksgekrümmt' : 'rechtsgekrümmt'}.`, s === wie, `\\(f'\\) ${s > 0 ? 'steigt' : 'fällt'} dort.`);
  }
  return liste;
}

function aussagen(stufe) {
  const n = { leicht: 3, mittel: 4, schwer: 5 }[stufe];
  for (;;) {
    const A = ziehe(stufe);
    const alle = mischen(kandidaten(A, stufe));
    const gewaehlt = [];
    const soll = mischen(Array.from({ length: n }, (_, i) => i % 2 === 0));
    for (const wahr of soll) {
      const zahlTyp = (typ) => gewaehlt.filter((g) => g.typ === typ).length;
      const passende = alle.filter((k) => k.wahr === wahr && !gewaehlt.some((g) => g.text === k.text || (g.typ === k.typ && g.text.match(/x = -?\d|\[-?\d/)?.[0] === k.text.match(/x = -?\d|\[-?\d/)?.[0])));
      passende.sort((a, b) => zahlTyp(a.typ) - zahlTyp(b.typ));
      if (passende[0]) gewaehlt.push(passende[0]);
    }
    if (gewaehlt.length < n) continue;
    const anzahl = A.nst.filter((s) => Math.abs(s) <= 3.5 && vorzeichenwechsel(A.df, s) !== 'sp').length;
    return folge({
      text: `Gegeben ist der Graph der Ableitung \\(f'\\). Prüfe die Aussagen über \\(f\\).${bild(A.df, 'Graph der Ableitung', '#7c3aed')}`,
      schritte: [
        zahlSchritt({
          id: 'anzahl', titel: 'Extremstellen', frage: 'Wie viele Extremstellen hat \\(f\\) im Bereich von −3,5 bis 3,5?',
          felder: [{ label: '\\text{Anzahl} =', soll: anzahl }],
          tipps: ['An einer Extremstelle ist \\(f\'(x) = 0\\) und \\(f\'\\) wechselt das Vorzeichen.', 'Zähle, wie oft der Graph von \\(f\'\\) die x-Achse wirklich überquert.'],
          loesung: `\\(${anzahl}\\): So oft überquert der Graph von \\(f'\\) dort die x-Achse.`,
        }),
        reihenSchritt({
          id: 'aussagen', titel: 'Wahr oder falsch', frage: 'Entscheide für jede Aussage.',
          reihen: gewaehlt.map((g) => ({ label: g.text, soll: g.wahr ? 'w' : 'f', optionen: [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }], hinweis: `Prüfe noch einmal: „${g.text}“ Schau, was \\(f'\\) dort macht.` })),
          tipps: ['Der Graph zeigt die Steigung von \\(f\\), nicht die Höhe.', '\\(f\'\\) positiv heißt: \\(f\\) steigt. \\(f\'\\) steigt heißt: \\(f\\) ist linksgekrümmt.'],
          loesung: gewaehlt.map((g, i) => `${i + 1}. ${g.wahr ? 'wahr' : 'falsch'}: ${g.grund}`).join('<br>'),
        }),
      ],
    });
  }
}

const BAU = { graphwaehlen: graphWaehlen, rueckwaerts, aussagen };
export function neueAufgabe(stufe, art) {
  if (art === 'mix' || !BAU[art]) art = wahl(arten).id;
  return BAU[art](stufen.includes(stufe) ? stufe : 'mittel');
}
