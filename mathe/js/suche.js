// Suche über Übungen, Themen, Werkzeuge und Bereiche – mit Wortstämmen, Tippfehlern und Synonymen

export const norm = (s) => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[̀-ͯ]/g, '');
const woerter = (s) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);

// Schülerwörter → Begriffe, die in den Daten vorkommen
const SYNONYME = {
  stochastik: ['wahrscheinlichkeit', 'zufall', 'zufallsgroesse', 'statistik', 'binomialverteilung', 'erwartungswert', 'haeufigkeit', 'kombinatorik', 'baumdiagramm', 'normalverteilung'],
  statistik: ['daten', 'haeufigkeit', 'mittelwert', 'median', 'streuung', 'kenngroessen', 'diagramm', 'boxplot'],
  wahrscheinlichkeitsrechnung: ['wahrscheinlichkeit', 'zufall', 'baumdiagramm'],
  zufall: ['wahrscheinlichkeit', 'zufallsversuch', 'zufallsgroesse'],
  ableiten: ['ableitung', 'ableiten', 'differentialrechnung', 'tangente'],
  ableitung: ['ableiten', 'differentialrechnung', 'tangente'],
  differenzieren: ['ableiten', 'ableitung', 'differentialrechnung'],
  analysis: ['differentialrechnung', 'integralrechnung', 'kurvendiskussion', 'funktion'],
  aufleiten: ['stammfunktion', 'integral', 'integralrechnung'],
  integrieren: ['integral', 'stammfunktion', 'integralrechnung'],
  extrem: ['extrema', 'extremwertaufgaben', 'kurvendiskussion'],
  extremstelle: ['extrema', 'extremwert', 'kurvendiskussion'],
  hochpunkt: ['extrema', 'kurvendiskussion'],
  tiefpunkt: ['extrema', 'kurvendiskussion'],
  wendepunkt: ['wendepunkte', 'kurvendiskussion'],
  geometrie: ['raum', 'flaeche', 'dreieck', 'viereck', 'kreis', 'koerper', 'winkel'],
  pq: ['quadratische', 'loesungsformel'],
  mitternachtsformel: ['quadratische', 'loesungsformel'],
  abc: ['quadratische', 'loesungsformel'],
  parabel: ['quadratische', 'parabeln'],
  trigonometrie: ['sinus', 'kosinus', 'tangens', 'trigonometrie'],
  sin: ['sinus', 'trigonometrie', 'sinusfunktionen'],
  cos: ['kosinus', 'trigonometrie'],
  tan: ['tangens', 'trigonometrie'],
  lgs: ['lineare', 'gleichungssysteme', 'gauss'],
  gauss: ['gleichungssysteme', 'gauss'],
  matrix: ['matrizen', 'matrizenrechner', 'gleichungssysteme'],
  vektor: ['vektoren', 'vektorrechnung', 'geraden', 'ebenen'],
  gerade: ['lineare', 'geraden', 'geradengleichung'],
  prozente: ['prozentrechnung', 'prozent'],
  zins: ['prozentrechnung', 'zinsen'],
  dreisatz: ['proportionalitaet', 'dreisatz'],
  bruch: ['brueche', 'bruchrechnen', 'bruchterm'],
  brueche: ['bruch', 'bruchrechnen'],
  term: ['terme', 'variablen', 'gleichungen'],
  terme: ['term', 'variablen', 'vereinfachen'],
  gleichung: ['gleichungen', 'loeser', 'umformen'],
  umformen: ['gleichungen', 'loeser', 'formeln'],
  loesen: ['gleichungen', 'loeser'],
  rechner: ['taschenrechner'],
  log: ['logarithmus', 'logarithmen'],
  potenz: ['potenzen', 'potenzfunktionen'],
  wurzel: ['wurzeln', 'wurzelfunktionen'],
  exponential: ['exponentialfunktionen', 'wachstum'],
  wachstum: ['exponentialfunktionen', 'wachstum'],
  pythagoras: ['pythagoras', 'satzgruppe'],
  volumen: ['koerper', 'volumen'],
  flaecheninhalt: ['flaeche', 'flaechen'],
  klausur: ['klassenarbeit'],
  test: ['klassenarbeit'],
  pruefung: ['klassenarbeit'],
  arbeit: ['klassenarbeit'],
  plotter: ['grafik'],
  zeichnen: ['grafik'],
  graph: ['grafik', 'funktion'],
};

// Stimmen Suchwort und Wort überein? 1 = genau/Anfang, .8 = gleicher Stamm, .6 = Tippfehler, 0 = nein
function passt(t, w) {
  if (w.startsWith(t)) return t.length >= 2 || w === t ? 1 : 0;
  if (t.length >= 4 && w.includes(t)) return 0.85; // „wahrscheinlichkeit“ in „bedingtewahrscheinlichkeit“
  let p = 0;
  while (p < t.length && p < w.length && t[p] === w[p]) p++;
  if (p >= Math.max(4, Math.min(t.length, w.length) - 2)) return 0.8;
  if (t.length >= 5 && naheGleich(t, w.slice(0, t.length + 1))) return 0.6;
  return 0;
}
// Levenshtein ≤ 1 (auch auf einem Wortanfang)
function naheGleich(a, b) {
  if (Math.abs(a.length - b.length) > 1) b = b.slice(0, a.length);
  let i = 0, j = 0, fehler = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++fehler > 1) return false;
    if (a.length > b.length) i++; else if (b.length > a.length) j++; else if (a[i + 1] === b[j] && a[i] === b[j + 1]) { i += 2; j += 2; } else { i++; j++; }
  }
  return fehler + (a.length - i) + (b.length - j) <= 1;
}

const FELDER = [['titel', 10], ['thema', 5], ['inhalte', 3], ['stich', 4]];
function wertung(doc, t, streng = false) {
  let best = 0;
  for (const [f, g] of FELDER) for (const w of doc.w[f]) { const p = streng ? (w.startsWith(t) ? 1 : 0) : passt(t, w); if (p) best = Math.max(best, p * g); }
  return best;
}

export function sucheIndex({ themen, bereiche, jahrgaenge, werkzeuge, extra, istFertig, kurz = {} }) {
  const docs = [];
  const add = (d) => docs.push({ ...d, w: Object.fromEntries(FELDER.map(([f]) => [f, woerter(d[f] || '')])) });
  const kl = (t) => `Klasse ${jahrgaenge.find((j) => j.id === t.jahrgang).titel}`;
  const wzGesehen = new Set();
  for (const t of themen) {
    const b = bereiche.find((x) => x.id === t.bereich);
    add({ art: 'thema', titel: t.titel, inhalte: t.inhalte, stich: `${b.titel} ${t.module.map((m) => m.titel).join(' ')}`, href: `#/t/${t.id}`, unter: `${kl(t)} · ${b.kurz}`, farbe: b.farbe, jg: t.jahrgang });
    for (const m of t.module) {
      if (istFertig(m)) add({ art: 'uebung', titel: m.titel, thema: t.titel, inhalte: kurz[m.id] || '', stich: b.titel, href: `#/ueben/${m.id}`, unter: `${t.titel} · ${kl(t)}`, farbe: b.farbe, jg: t.jahrgang });
      else if (werkzeuge[m.titel] && !wzGesehen.has(werkzeuge[m.titel].href)) {
        const wz = werkzeuge[m.titel]; wzGesehen.add(wz.href);
        add({ art: 'werkzeug', titel: wz.text, thema: m.titel, inhalte: '', stich: `rechner werkzeug ${t.titel}`, href: wz.href, icon: wz.icon, unter: 'Werkzeug' });
      }
    }
  }
  for (const e of extra) if (!wzGesehen.has(e.href)) { wzGesehen.add(e.href); add({ art: 'werkzeug', unter: 'Werkzeug', inhalte: '', ...e }); }
  for (const b of bereiche) add({ art: 'bereich', titel: b.titel, stich: b.kurz, href: `#/b/${b.id}`, unter: `Bereich · Klasse 5–${jahrgaenge.at(-1).klassen.at(-1)}`, farbe: b.farbe });
  return docs;
}

const ART_BONUS = { uebung: 1.5, werkzeug: 1.4, thema: 1.2, bereich: 0.5 };
export function finde(docs, q, jahrgang) {
  const tok = woerter(q).filter((t) => t.length >= 2 || /\d/.test(t));
  if (!tok.length) return [];
  const punkte = (doc, streng) => {
    let s = 0;
    for (const t of tok) {
      let v = wertung(doc, t);
      const syn = SYNONYME[t] || Object.entries(SYNONYME).find(([k]) => t.length >= 4 && passt(t, k) >= 0.8)?.[1];
      if (syn) for (const x of syn) v = Math.max(v, wertung(doc, x, true) * 0.6);
      if (!v && streng) return 0;
      s += v;
    }
    return s;
  };
  let treffer = docs.map((d) => ({ d, s: punkte(d, true) })).filter((x) => x.s > 0);
  if (!treffer.length && tok.length > 1) treffer = docs.map((d) => ({ d, s: punkte(d, false) })).filter((x) => x.s > 0);
  for (const x of treffer) x.s = x.s * (ART_BONUS[x.d.art] || 1) + (x.d.jg === jahrgang ? 2 : 0);
  return treffer.sort((a, b) => b.s - a.s).map((x) => x.d);
}
