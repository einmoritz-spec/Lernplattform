// Regeln der Krimi-Rätsel: Felder, Dinge und Hinweissätze. Läuft auch in Node (tools/).
// Ein Hinweis ist [Art, Angabe …]. „neben“ heißt: direkt links, rechts, darüber oder darunter, im selben Raum.
const Kern = (() => {
const M = (typeof Krimi != 'undefined' ? Krimi : require('./zeichnen.js')).M;
// Satzteile je Ding: Verb, „auf einem …“, „neben einem …“, Mehrzahl gibt es nicht
const DING = {
  stuhl: ['saß', 'auf einem', 'Stuhl', 'neben einem'], hocker: ['saß', 'auf einem', 'Hocker', 'neben einem'], sessel: ['saß', 'auf einem', 'Sessel', 'neben einem'],
  sofa: ['saß', 'auf einem', 'Sofa', 'neben einem'], bank: ['saß', 'auf einer', 'Bank', 'neben einer'], bett: ['lag', 'auf einem', 'Bett', 'neben einem'],
  wanne: ['war', 'in der', 'Badewanne', 'neben der'], teppich: ['war', 'auf einem', 'Teppich', 'neben einem'], matte: ['war', 'auf einer', 'Matte', 'neben einer'],
  pfuetze: ['war', 'in einer', 'Pfütze', 'neben einer'], matratze: ['lag', 'auf einer', 'Matratze', 'neben einer'], schlafsack: ['lag', 'auf einem', 'Schlafsack', 'neben einem'],
  kissen: ['saß', 'auf einem', 'Kissen', 'neben einem'], liege: ['lag', 'auf einer', 'Liege', 'neben einer'], reifen: ['saß', 'auf einem', 'Schwimmreifen', 'neben einem'],
  fass: ['saß', 'auf einem', 'Fass', 'neben einem'], strohballen: ['saß', 'auf einem', 'Strohballen', 'neben einem'], podest: ['stand', 'auf einem', 'Podest', 'neben einem'],
  boot: ['saß', 'in einem', 'Boot', 'neben einem'], stamm: ['saß', 'auf einem', 'Baumstamm', 'neben einem'], decke: ['saß', 'auf einer', 'Picknickdecke', 'neben einer'],
  tisch: ['', '', 'Tisch', 'neben einem'], regal: ['', '', 'Regal', 'neben einem'], pflanze: ['', '', 'Pflanze', 'neben einer'], herd: ['', '', 'Herd', 'neben dem'],
  baum: ['', '', 'Baum', 'neben einem'], kiste: ['', '', 'Kiste', 'neben einer'], mast: ['', '', 'Mast', 'neben einem'], kanone: ['', '', 'Kanone', 'neben einer'],
  schrank: ['', '', 'Schrank', 'neben einem'], vitrine: ['', '', 'Vitrine', 'neben einer'], gerippe: ['', '', 'Gerippe', 'neben einem'], ruestung: ['', '', 'Rüstung', 'neben einer'],
  spind: ['', '', 'Spind', 'neben einem'], schirm: ['', '', 'Sonnenschirm', 'neben einem'], garderobe: ['', '', 'Garderobe', 'neben einer'], popcorn: ['', '', 'Popcornmaschine', 'neben einer'],
  kaefig: ['', '', 'Käfig', 'neben einem'], tanne: ['', '', 'Tanne', 'neben einer'], busch: ['', '', 'Busch', 'neben einem'], stein: ['', '', 'Fels', 'neben einem'],
  feuer: ['', '', 'Lagerfeuer', 'neben dem'], schilf: ['', '', 'Schilf', 'neben dem'], ranzen: ['', '', 'Schulranzen', 'neben einem'], spielkiste: ['', '', 'Spielkiste', 'neben einer'],
  globus: ['', '', 'Globus', 'neben dem'], tafel: ['', '', 'Tafel', 'neben der'],
  klo: ['saß', 'auf dem', 'Klo', 'neben dem'], waschbecken: ['', '', 'Waschbecken', 'neben einem'], kuehlschrank: ['', '', 'Kühlschrank', 'neben dem'], spuele: ['', '', 'Spüle', 'neben der'],
  fernseher: ['', '', 'Fernseher', 'neben dem'], stehlampe: ['', '', 'Stehlampe', 'neben einer'], kommode: ['', '', 'Kommode', 'neben einer'], schreibtisch: ['', '', 'Schreibtisch', 'neben einem'],
  klavier: ['', '', 'Klavier', 'neben dem'], beet: ['', '', 'Blumenbeet', 'neben einem'], amphore: ['', '', 'Vase', 'neben einer'], absperrung: ['', '', 'Absperrseil', 'neben einem'], katze: ['saß', 'bei der', 'Katze', 'neben der']
};
// Neue Gegenstände bringen ihre Satzteile selbst mit (vorrat-*.js): wo: [Verb, „auf einem …“, Wort, „neben einem …“, 'n' = das]
for (const k in M) if (M[k].wo && !M[k].kl) DING[k] ||= M[k].wo;
const NEUTRAL = /^(Sofa|Bett|Kissen|Fass|Podest|Boot|Regal|Gerippe|Schilf|Lagerfeuer|Klo|Waschbecken|Klavier|Blumenbeet|Absperrseil)$/;
const wen = ([, , n, neben, g]) => neben.endsWith('einer') ? 'eine' : neben.endsWith('einem') ? ((g == 'n' || NEUTRAL.test(n)) ? 'ein' : 'einen') : neben.endsWith('der') ? 'die' : (g == 'n' || NEUTRAL.test(n)) ? 'das' : 'den';
const ZAHL = ['', 'eine', 'zwei', 'drei', 'vier'], ORD = ['ersten', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten', 'siebten', 'achten', 'neunten'];
const art = (n) => M[n].kl || n, gross = (t) => t[0].toUpperCase() + t.slice(1), b = (t) => `<b>${t}</b>`;

// Plan auswerten: Räume, Dinge und freie Felder. Feld = 'x,y' ab 0
const merk = new WeakMap();
function plan(f) {
  if (merk.has(f)) return merk.get(f);
  const n = f.karte.length, raum = {}, ding = {}, frei = [];
  f.karte.forEach((z, y) => [...z].forEach((k, x) => { if (k != '.') raum[x + ',' + y] = k; }));
  f.dinge.forEach(([name, x, y, q = {}], nr) => { for (let i = 0; i < (q.w || M[name].w || 1); i++) for (let j = 0; j < (q.h || M[name].h || 1); j++) ding[(x + i) + ',' + (y + j)] = { name, art: art(name), nr, frei: !!M[name].s, links: i == 0 }; });
  for (const k in raum) if (!ding[k] || ding[k].frei) frei.push(k);
  const um = (k) => { const [x, y] = k.split(',').map(Number); return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].map((a) => a + ''); };
  const p = { n, raum, ding, frei, um, neben: (k, a) => um(k).some((q) => raum[q] == raum[k] && ding[q]?.art == a && ding[q].nr != ding[k]?.nr) };
  merk.set(f, p); return p;
}
const xy = (k) => k.split(',').map(Number);
// Hinweise über ein Feld allein, über zwei Figuren und über alle
const EINS = {
  in: (p, k, a) => p.raum[k] == a, nichtin: (p, k, a) => p.raum[k] != a, in2: (p, k, a, c) => p.raum[k] == a || p.raum[k] == c,
  auf: (p, k, a) => p.ding[k]?.art == a, ganzlinks: (p, k, a) => p.ding[k]?.art == a && p.ding[k].links, neben: (p, k, a) => p.neben(k, a), nichtneben: (p, k, a) => !p.neben(k, a),
  reihe: (p, k, a) => xy(k)[1] == a, spalte: (p, k, a) => xy(k)[0] == a, nur: (p, k, a) => p.ding[k]?.art == a,
  reihemit: (p, k, a) => Object.keys(p.ding).some((q) => xy(q)[1] == xy(k)[1] && p.ding[q].art == a),
  ohnewand: (p, k) => p.um(k).every((q) => p.raum[q] == p.raum[k])
};
const ZWEI = {
  mit: (p, k, q) => p.raum[k] == p.raum[q], ohne: (p, k, q) => p.raum[k] != p.raum[q],
  oben: (p, k, q) => xy(k)[1] < xy(q)[1], unten: (p, k, q) => xy(k)[1] > xy(q)[1], links: (p, k, q) => xy(k)[0] < xy(q)[0], rechts: (p, k, q) => xy(k)[0] > xy(q)[0],
  reihen: (p, k, q, d) => xy(k)[1] - xy(q)[1] == d, spalten: (p, k, q, d) => xy(k)[0] - xy(q)[0] == d
};
const ALLE = {
  allein: (p, s, wer) => Object.keys(s).every((o) => o == wer || o == '?' || p.raum[s[o]] != p.raum[s[wer]]),
  nur: (p, s, wer, a) => Object.keys(s).every((o) => o == wer || o == '?' || p.ding[s[o]]?.art != a),
  zahl: (p, s, _, a, d) => Object.keys(s).filter((o) => o != '?' && p.raum[s[o]] == a).length == d,
  kinder: (p, s, _, a, d, kind) => Object.keys(s).filter((o) => o != '?' && kind(o) && p.raum[s[o]] == a).length == d
};
// Satz zu einem Hinweis. wer = Name der Figur
function satz(f, wer, h, namen) {
  const [k, a, c] = h, r = f.raeume, d = DING[a], nm = (id) => namen(id), n = f.karte.length;
  switch (k) {
    case 'in': return `${wer} war ${b(r[a].in)}.`;
    case 'nichtin': return `${wer} war ${b('nicht ' + r[a].in)}.`;
    case 'in2': return `${wer} war ${b(r[a].in)} oder ${b(r[c].in)}.`;
    case 'auf': return `${wer} ${d[0]} ${d[1]} ${b(d[2])}.`;
    case 'ganzlinks': return `${wer} ${d[0]} ${b('ganz links')} ${f.dinge.filter((q) => art(q[0]) == a).length > 1 ? d[1] : d[1].replace('einem', 'dem').replace('einer', 'der').replace('in dem', 'im')} ${b(d[2])}.`;
    case 'nur': return `${b('Nur')} ${wer} ${d[0]} ${d[1]} ${b(d[2])}.`;
    case 'neben': return `${wer} war ${b('neben')} ${d[3].slice(6)} ${b(d[2])}.`;
    case 'nichtneben': return `${wer} war ${b('nicht neben')} ${d[3].slice(6)} ${b(d[2])}.`;
    case 'reihe': return `${wer} war in der ${b((a == n - 1 ? 'letzten' : ORD[a]) + ' Reihe')}.`;
    case 'spalte': return `${wer} war in der ${b((a == n - 1 ? 'letzten' : ORD[a]) + ' Spalte')}.`;
    case 'reihemit': return `In der ${b('Reihe')} von ${wer} gab es ${wen(d)} ${b(d[2])}.`;
    case 'ohnewand': return `${wer} war ${b('nicht neben einer Wand')}.`;
    case 'allein': return `Bei ${wer} war ${b('sonst niemand')} im Raum.`;
    case 'mit': return `${wer} und ${nm(a)} waren im ${b('selben Raum')}.`;
    case 'ohne': return `${wer} und ${nm(a)} waren ${b('nicht im selben Raum')}.`;
    case 'oben': case 'unten': case 'links': case 'rechts': return `${wer} war ${b('weiter ' + k)} als ${nm(a)}.`;
    case 'reihen': return `${wer} war genau ${b(`${ZAHL[Math.abs(c)]} Reihe${Math.abs(c) > 1 ? 'n' : ''} weiter ${c < 0 ? 'oben' : 'unten'}`)} als ${nm(a)}.`;
    case 'spalten': return `${wer} war genau ${b(`${ZAHL[Math.abs(c)]} Spalte${Math.abs(c) > 1 ? 'n' : ''} weiter ${c < 0 ? 'links' : 'rechts'}`)} als ${nm(a)}.`;
    case 'zahl': return `${gross(r[a].in)} ${c == 0 ? 'war niemand' : c == 1 ? 'war genau eine Figur' : `waren genau ${ZAHL[c]} Figuren`}.`;
    case 'kinder': return `${gross(r[a].in)} ${c == 0 ? 'war kein Kind' : c == 1 ? 'war genau ein Kind' : `waren genau ${ZAHL[c]} Kinder`}.`;
  }
}
// In einem Flunker-Fall sprechen die Figuren selbst
const ich = (f, h, namen) => `„${satz(f, 'Ich', h, namen)}“`;
return { plan, satz, ich, DING, EINS, ZWEI, ALLE, art };
})();
if (typeof module != 'undefined') module.exports = Kern;
