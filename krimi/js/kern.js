// Regeln der Krimi-Rätsel: Felder, Dinge und Hinweissätze. Läuft auch in Node (tools/).
// Ein Hinweis ist [Art, Angabe …]. „neben“ heißt: direkt links, rechts, darüber oder darunter, im selben Raum.
// Ein Fall kann eigene Wörter haben: woerter: { neben: 'seite', an: [Art …], text: { ueber: 'hinter' } }
//   neben 'seite': nur links oder rechts. an: Arten, aus denen Hinweise gewürfelt und vorgeschlagen werden. text: anderer Wortlaut. Ohne woerter gilt alles wie immer.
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
  // Liegt dx Felder weiter rechts und dy Felder weiter unten so ein Ding, im selben Raum und nicht das, auf dem man selbst ist?
  const bei = (k, dx, dy, a) => { const [x, y] = xy(k), q = (x + dx) + ',' + (y + dy); return raum[q] == raum[k] && ding[q]?.art == a && ding[q].nr != ding[k]?.nr; };
  const rund = f.woerter?.neben == 'seite' ? [[1, 0], [-1, 0]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const p = { n, raum, ding, frei, um, bei, neben: (k, a) => rund.some(([dx, dy]) => bei(k, dx, dy, a)) };
  merk.set(f, p); return p;
}
const xy = (k) => k.split(',').map(Number);
// Hinweise über ein Feld allein, über zwei Figuren und über alle
const EINS = {
  in: (p, k, a) => p.raum[k] == a, nichtin: (p, k, a) => p.raum[k] != a, in2: (p, k, a, c) => p.raum[k] == a || p.raum[k] == c,
  auf: (p, k, a) => p.ding[k]?.art == a, ganzlinks: (p, k, a) => p.ding[k]?.art == a && p.ding[k].links, neben: (p, k, a) => p.neben(k, a), nichtneben: (p, k, a) => !p.neben(k, a),
  reihe: (p, k, a) => xy(k)[1] == a, spalte: (p, k, a) => xy(k)[0] == a, nur: (p, k, a) => p.ding[k]?.art == a,
  reihemit: (p, k, a) => Object.keys(p.ding).some((q) => xy(q)[1] == xy(k)[1] && p.ding[q].art == a),
  ohnewand: (p, k) => p.um(k).every((q) => p.raum[q] == p.raum[k]),
  // Lagewörter: immer das Feld direkt am Ding
  linksneben: (p, k, a) => p.bei(k, 1, 0, a), rechtsneben: (p, k, a) => p.bei(k, -1, 0, a), ueber: (p, k, a) => p.bei(k, 0, 1, a), unter: (p, k, a) => p.bei(k, 0, -1, a),
  zwischen: (p, k, a, c) => [[1, 0], [0, 1]].some(([x, y]) => p.bei(k, x, y, a) && p.bei(k, -x, -y, c) || p.bei(k, x, y, c) && p.bei(k, -x, -y, a)),
  ganz: (p, k, a) => { const [x, y] = xy(k); return { oben: y == 0, unten: y == p.n - 1, links: x == 0, rechts: x == p.n - 1 }[a]; },
  aussen: (p, k) => amRand(p, k), innen: (p, k) => !amRand(p, k),
  feld: (p, k, a) => k == a   // nur als feste Angabe (f.regeln), nicht als Hinweis
};
const amRand = (p, k) => xy(k).some((v) => v == 0 || v == p.n - 1);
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
/* ---------- Wörter der Hinweise: [Art, Gruppe, Name, mögliche Wortlaute]. Der erste gilt, wenn der Fall nichts anderes sagt ---------- */
const WOERTER = [
  ['auf', 'Am Gegenstand', 'auf'], ['neben', 'Am Gegenstand', 'neben', ['neben', 'direkt neben']], ['linksneben', 'Am Gegenstand', 'links neben', ['links neben', 'links von', 'direkt links neben']], ['rechtsneben', 'Am Gegenstand', 'rechts neben', ['rechts neben', 'rechts von', 'direkt rechts neben']],
  ['ueber', 'Am Gegenstand', 'über', ['über', 'direkt über', 'oberhalb von', 'hinter']], ['unter', 'Am Gegenstand', 'unter', ['unter', 'direkt unter', 'unterhalb von', 'vor']], ['zwischen', 'Am Gegenstand', 'zwischen'], ['nichtneben', 'Am Gegenstand', 'nicht neben'], ['ganzlinks', 'Am Gegenstand', 'ganz links auf'], ['nur', 'Am Gegenstand', 'nur … auf'],
  ['ganz', 'Auf dem Plan', 'ganz oben, unten, links, rechts'], ['aussen', 'Auf dem Plan', 'außen', ['außen', 'am Rand']], ['innen', 'Auf dem Plan', 'innen', ['innen', 'nicht am Rand']], ['reihe', 'Auf dem Plan', 'in der ersten Reihe'], ['spalte', 'Auf dem Plan', 'in der ersten Spalte'], ['reihemit', 'Auf dem Plan', 'Gegenstand in der Reihe'],
  ['links', 'Zu anderen Figuren', 'weiter links als', ['weiter links als', 'links von']], ['rechts', 'Zu anderen Figuren', 'weiter rechts als', ['weiter rechts als', 'rechts von']], ['oben', 'Zu anderen Figuren', 'weiter oben als', ['weiter oben als', 'oberhalb von', 'höher als']], ['unten', 'Zu anderen Figuren', 'weiter unten als', ['weiter unten als', 'unterhalb von', 'tiefer als']], ['reihen', 'Zu anderen Figuren', 'zwei Reihen weiter oben'], ['spalten', 'Zu anderen Figuren', 'zwei Spalten weiter links'],
  ['in', 'Im Raum', 'im Raum'], ['in2', 'Im Raum', 'im einen oder anderen Raum'], ['nichtin', 'Im Raum', 'nicht im Raum'], ['mit', 'Im Raum', 'im selben Raum wie'], ['ohne', 'Im Raum', 'nicht im selben Raum'], ['allein', 'Im Raum', 'sonst niemand im Raum'], ['ohnewand', 'Im Raum', 'nicht neben einer Wand']
].map(([k, g, n, t]) => ({ k, g, n, t }));
const LAGE = new Set(['linksneben', 'rechtsneben', 'ueber', 'unter', 'zwischen', 'ganz', 'aussen', 'innen']), NORMAL = WOERTER.map((w) => w.k).filter((k) => !LAGE.has(k)), WORT = Object.fromEntries(WOERTER.filter((w) => w.t).map((w) => [w.k, w.t[0]]));
// Für Lagebeziehungen in Klasse 1 und 2: „neben“ nur links und rechts, dazu alle Lagewörter, nichts zum Zählen
const LAGEWOERTER = { neben: 'seite', an: ['in', 'auf', 'neben', 'linksneben', 'rechtsneben', 'ueber', 'unter', 'zwischen', 'ganz', 'links', 'rechts', 'oben', 'unten'] };
const an = (f) => f.woerter?.an || NORMAL, wort = (f, k) => k == 'nichtneben' ? 'nicht ' + wort(f, 'neben') : f.woerter?.text?.[k] || WORT[k] || WOERTER.find((w) => w.k == k)?.n;
/* Was die benutzten Wörter genau heißen. arten = Arten der Hinweise auf dem Blatt */
function erklaere(f, arten) {
  const da = new Set(arten), l = [], reihe = (w) => w.map((k, i) => b(i ? wort(f, k) : gross(wort(f, k)))).join(', ').replace(/, ([^,]*)$/, ' und $1');
  if (da.has('neben') || da.has('nichtneben')) l.push(`${b(gross(wort(f, 'neben')))} heißt: ${f.woerter?.neben == 'seite' ? 'direkt links oder rechts' : 'direkt links, rechts, darüber oder darunter'} und im selben Raum.`);
  const tief = ['ueber', 'unter'].filter((k) => da.has(k) && /^(hinter|vor)$/.test(wort(f, k))), nah = ['linksneben', 'rechtsneben', 'ueber', 'unter', 'zwischen'].filter((k) => da.has(k) && !tief.includes(k));
  for (const k of tief) l.push(`${b(gross(wort(f, k)))} heißt: auf dem Feld direkt ${k == 'ueber' ? 'darüber' : 'darunter'}.`);
  if (nah.length) l.push(`${reihe(nah)} ${nah.length > 1 ? 'heißen' : 'heißt'}: auf dem Feld direkt daran.`);
  return l.join(' ');
}
/* Kleines Bild zu einem Wort, 60 × 60: gelb = hier war die Figur, Kasten = Gegenstand, Ring = andere Figur */
function zeichen(k, { seite, wo, sw } = {}) {
  const M3 = [1, 1], T = { auf: [[M3], [M3]], ganzlinks: [[[0, 1]], [[0, 1, 3]]], neben: [seite ? [[0, 1], [2, 1]] : [[0, 1], [2, 1], [1, 0], [1, 2]], [M3]], linksneben: [[[0, 1]], [M3]], rechtsneben: [[[2, 1]], [M3]], ueber: [[[1, 0]], [M3]], unter: [[[1, 2]], [M3]], zwischen: [[M3], [[0, 1], [2, 1]]],
    nichtneben: [seite ? [[0, 0], [1, 0], [2, 0], [0, 2], [1, 2], [2, 2]] : [[0, 0], [2, 0], [0, 2], [2, 2]], [M3]], aussen: [[[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2]]], innen: [[M3]], reihe: [[[0, 0], [1, 0], [2, 0]]], spalte: [[[0, 0], [0, 1], [0, 2]]],
    ganz: [{ oben: [[0, 0], [1, 0], [2, 0]], unten: [[0, 2], [1, 2], [2, 2]], links: [[0, 0], [0, 1], [0, 2]], rechts: [[2, 0], [2, 1], [2, 2]] }[wo || 'oben']], links: [[[0, 0], [0, 1], [0, 2]], [], M3], rechts: [[[2, 0], [2, 1], [2, 2]], [], M3], oben: [[[0, 0], [1, 0], [2, 0]], [], M3], unten: [[[0, 2], [1, 2], [2, 2]], [], M3] }[k];
  if (!T) return ''; const [hier, dinge = [], figur] = T, c = '#2b2030';
  return `<rect x="1.5" y="1.5" width="57" height="57" rx="5" fill="#fff"/>${hier.map(([x, y]) => `<rect x="${1.5 + x * 19}" y="${1.5 + y * 19}" width="19" height="19" fill="${sw ? '#cfcfcf' : '#f7cf57'}"/>`).join('')}<path d="M20.5 1.500v57M39.5 1.500v57M1.5 20.500h57M1.5 39.500h57" stroke="${c}" stroke-opacity=".35" stroke-width="1.2"/>`
    + dinge.map(([x, y, w = 1]) => `<rect x="${5 + x * 19}" y="${5 + y * 19}" width="${w * 19 - 7}" height="12" rx="2.5" fill="${sw ? '#fff' : '#b5703f'}" stroke="${c}" stroke-width="1.8"/>`).join('') + (figur ? `<circle cx="30" cy="30" r="6" fill="#fff" stroke="${c}" stroke-width="2.4"/>` : '')
    + (hier.length < 3 || k == 'neben' ? hier.map(([x, y]) => `<circle cx="${11 + x * 19}" cy="${11 + y * 19}" r="${k == 'auf' || k == 'ganzlinks' ? 3.6 : 4.6}" fill="${c}"/>`).join('') : '') + `<rect x="1.5" y="1.5" width="57" height="57" rx="5" fill="none" stroke="${c}" stroke-width="2.6"/>`;
}
/* ---------- Fälle, in denen ein Hinweis zwei Lesarten hat ----------
   f.wisch: ein Wort ist verwischt. { wer, nr: welcher Hinweis, wort: [zwei Wörter], hinweis: [zwei Hinweise], ende: was man noch lesen kann, gilt }
   f.kopfueber: eine der beiden Figuren hing kopfüber, bei ihr sind oben und unten vertauscht. { leute: [zwei Figuren], gilt }
   Eine Lesart: { hinweise, saetze (für die Tipps), frage, also (was folgt, wenn sie stimmt) }. sicher: die Hinweise, die in jedem Fall gelten */
const OU = { oben: 'unten', unten: 'oben', ueber: 'unter', unter: 'ueber' };
const kopfueber = ([k, a, c], n) => OU[k] ? [OU[k], a] : k == 'ganz' && OU[a] ? [k, OU[a]] : k == 'reihe' ? [k, n - 1 - a] : k == 'reihen' ? [k, a, -c] : [k, a, c].filter((v) => v !== undefined);
const lesbar = new WeakMap();
function lesarten(f) {
  if (!f.wisch && !f.kopfueber) return null; if (lesbar.has(f)) return lesbar.get(f);
  const L = [], n = f.karte.length, H = f.hinweise, w = f.wisch, u = f.kopfueber, gleich = (a, c) => a + '' == c + ''; let sicher;
  if (w) { sicher = { ...H, [w.wer]: H[w.wer].filter((_, i) => i != w.nr) };
    w.hinweis.forEach((h, i) => L.push({ hinweise: { ...H, [w.wer]: H[w.wer].map((o, j) => j == w.nr ? h : o) }, saetze: {}, frage: (nm) => `wenn bei ${b(nm(w.wer))} „${w.wort[i]}“ steht`, also: (nm) => `Bei ${b(nm(w.wer))} heißt es also „${w.wort[i]}“.` })); }
  else { sicher = { ...H }; for (const q of u.leute) sicher[q] = H[q].filter((h) => gleich(kopfueber(h, n), h));
    for (const q of u.leute) L.push({ hinweise: { ...H, [q]: H[q].map((h) => kopfueber(h, n)) }, kopf: q, frage: (nm) => `wenn ${b(nm(q))} kopfüber hing`, also: (nm) => `${b(nm(q))} hing also kopfüber.`,
      saetze: { [q]: H[q].map((h) => gleich(kopfueber(h, n), h) ? null : (nm) => satz(f, nm(q), kopfueber(h, n), nm).replace(/ war /, ' hing kopfüber und war also ')) } }); }
  const aus = { L, sicher, gilt: (w || u).gilt }; lesbar.set(f, aus); return aus;
}
// Satz zu einem Hinweis. wer = Name der Figur
function satz(f, wer, h, namen) {
  if (f.fahrplan) { const [k, a, c] = h, { nach, zeiten } = f.fahrplan, t = { in: () => b(nach[a]), nichtin: () => b('nicht ' + nach[a]), in2: () => `${b(nach[a])} oder ${b(nach[c])}`, spalte: () => `um ${b(zeiten[a].replace(/^\S+ /, ''))}`, links: () => `${b('vor')} ${namen(a)} los`, rechts: () => `${b('nach')} ${namen(a)} los` }[k]; return `${wer} fährt ${t()}.`; }
  const [k, a, c] = h, r = f.raeume, d = DING[a], nm = (id) => namen(id), n = f.karte.length;
  switch (k) {
    case 'in': return `${wer} war ${b(r[a].in)}.`;
    case 'nichtin': return `${wer} war ${b('nicht ' + r[a].in)}.`;
    case 'in2': return `${wer} war ${b(r[a].in)} oder ${b(r[c].in)}.`;
    case 'auf': return `${wer} ${d[0]} ${d[1]} ${b(d[2])}.`;
    case 'ganzlinks': return `${wer} ${d[0]} ${b('ganz links')} ${f.dinge.filter((q) => art(q[0]) == a).length > 1 ? d[1] : d[1].replace('einem', 'dem').replace('einer', 'der').replace('in dem', 'im')} ${b(d[2])}.`;
    case 'nur': return `${b('Nur')} ${wer} ${d[0]} ${d[1]} ${b(d[2])}.`;
    case 'neben': case 'nichtneben': case 'linksneben': case 'rechtsneben': case 'ueber': case 'unter': return `${wer} war ${b(wort(f, k))} ${d[3].slice(6)} ${b(d[2])}.`;
    case 'zwischen': return `${wer} war ${b('zwischen')} ${d[3].slice(6)} ${b(d[2])} und ${DING[c][3].slice(6)} ${b(DING[c][2])}.`;
    case 'ganz': return `${wer} war ${b('ganz ' + a)}.`;
    case 'aussen': case 'innen': return `${wer} war ${b(wort(f, k))}.`;
    case 'reihe': return `${wer} war in der ${b((a == n - 1 ? 'letzten' : ORD[a]) + ' Reihe')}.`;
    case 'spalte': return `${wer} war in der ${b((a == n - 1 ? 'letzten' : ORD[a]) + ' Spalte')}.`;
    case 'reihemit': return `In der ${b('Reihe')} von ${wer} gab es ${wen(d)} ${b(d[2])}.`;
    case 'ohnewand': return `${wer} war ${b('nicht neben einer Wand')}.`;
    case 'allein': return `Bei ${wer} war ${b('sonst niemand')} im Raum.`;
    case 'mit': return `${wer} und ${nm(a)} waren im ${b('selben Raum')}.`;
    case 'ohne': return `${wer} und ${nm(a)} waren ${b('nicht im selben Raum')}.`;
    case 'oben': case 'unten': case 'links': case 'rechts': { const w = wort(f, k), i = w.lastIndexOf(' '), t = /^(als|von)$/.test(w.slice(i + 1)); return `${wer} war ${b(t ? w.slice(0, i) : w)}${t ? w.slice(i) : ''} ${nm(a)}.`; }
    case 'reihen': return `${wer} war genau ${b(`${ZAHL[Math.abs(c)]} Reihe${Math.abs(c) > 1 ? 'n' : ''} weiter ${c < 0 ? 'oben' : 'unten'}`)} als ${nm(a)}.`;
    case 'spalten': return `${wer} war genau ${b(`${ZAHL[Math.abs(c)]} Spalte${Math.abs(c) > 1 ? 'n' : ''} weiter ${c < 0 ? 'links' : 'rechts'}`)} als ${nm(a)}.`;
    case 'zahl': return `${gross(r[a].in)} ${c == 0 ? 'war niemand' : c == 1 ? 'war genau eine Figur' : `waren genau ${ZAHL[c]} Figuren`}.`;
    case 'kinder': return `${gross(r[a].in)} ${c == 0 ? 'war kein Kind' : c == 1 ? 'war genau ein Kind' : `waren genau ${ZAHL[c]} Kinder`}.`;
  }
}
// In einem Flunker-Fall sprechen die Figuren selbst
const ich = (f, h, namen) => `„${satz(f, 'Ich', h, namen)}“`;
return { plan, satz, lesarten, kopfueber, ich, DING, EINS, ZWEI, ALLE, art, WOERTER, LAGE, LAGEWOERTER, NORMAL, an, wort, erklaere, zeichen };
})();
if (typeof module != 'undefined') module.exports = Kern;
