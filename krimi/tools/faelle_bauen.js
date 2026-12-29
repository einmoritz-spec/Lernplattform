// Baut leichte Fälle (Stufe 1 und 2) aus den Geschichten in tools/geschichten.txt und schreibt sie nach js/faelle.js.
// Aufruf: node krimi/tools/faelle_bauen.js           ergänzt alle Geschichten, die noch keinen Fall haben
//         node krimi/tools/faelle_bauen.js eis brille  würfelt diese Fälle neu
//         node krimi/tools/faelle_bauen.js --texte     trägt Figuren und Texte aller Geschichten in die vorhandenen Fälle ein, ohne neu zu würfeln
//         node krimi/tools/faelle_bauen.js --raeume    nennt Fälle, in deren Plan ein Raum oder Gegenstand der Geschichte fehlt
// Wer mitspielt, steht in der Geschichte. Die Figuren gehören zum Ort (Listen am Ende von js/leute-orte.js).
// Die Weltreise steht in geschichten_reise.txt. Dort ist die gesuchte Figur immer jemand aus der Reisegruppe (Le.REISENDE), nur in der Antarktis auch jemand von der Station.
// Die 14 von Hand gebauten Fälle stehen in geschichten_hand.txt. Sie werden nie neu gewürfelt.
// Die Fälle für Lagebeziehungen stehen in geschichten_lage.txt. Ihre Hinweise bestehen vor allem aus Lagewörtern (LAGEWOERTER in js/kern.js).
// Jeder Fall ist mit dem Prüfprogramm des Bausteins gewürfelt und gemessen. Danach: node krimi/tools/faelle_test.js, und ansehen.
const fs = require('fs'), path = require('path'), wo = (d) => path.join(__dirname, d);
const P = require('../../grundschule/js/blatt/krimi-pruefen.js'), V = require('../../grundschule/js/blatt/krimi-vorlagen.js');
const DATEI = wo('../js/faelle.js'), FAELLE = require(DATEI), neu = process.argv.slice(2), Le = require('../js/leute.js');
const Kern = require('../js/kern.js'), PAAR = { über: {}, hinter: { text: { ueber: 'hinter', unter: 'vor' } } };
const lies = (d) => fs.readFileSync(wo(d), 'utf8').split('\n').filter((z) => z.trim() && z[0] != '#').map((z) => z.split('|').map((t) => t.trim()));
const zeilen = [...lies('geschichten.txt'), ...lies('geschichten_reise.txt'), ...lies('geschichten_lage.txt').map(([paar, ...z]) => Object.assign(z, { woerter: { ...Kern.LAGEWOERTER, ...PAAR[paar] } }))];

// Figuren der Geschichte („ada bruno* cem“, * = gesucht) und Räume („Küche, +Garten“: in der Küche liegt das Gesuchte, der Garten kommt vor, „!huhn“: der Gegenstand steht im Plan)
const besetzung = (z) => { const l = z[6].split(/\s+/), leute = l.map((q) => q.replace('*', '')); return { leute, taeter: leute[l.findIndex((q) => q.endsWith('*'))] }; };
const orte = (z) => { const l = (z[7] || '').split(',').map((q) => q.trim()).filter(Boolean); return { bei: l.find((q) => !/^[+!]/.test(q)), da: l.filter((q) => q[0] != '!').map((q) => q.replace(/^\+/, '')), sachen: l.filter((q) => q[0] == '!').map((q) => q.slice(1)) }; };
const HAND = lies('geschichten_hand.txt');

function wurf(z) {
  const [id, ort, n, stufe, fein, ding, , , ...text] = z, { woerter } = z, { leute, taeter } = besetzung(z), { bei, da, sachen } = orte(z), [titel, ein, der, dem, tat, spruch] = text;
  const O = V.ORTE[ort], r = V.raetsel(ort, +n, +stufe, +fein, { zeit: 2500, woerter, wunsch: (f) => {
    const im = (q) => f.karte[f.loesung[q][1]][f.loesung[q][0]], namen = Object.values(f.raeume).map((q) => q.name);
    if (da.some((q) => !namen.includes(q)) || sachen.some((q) => !f.dinge.some((d) => d[0] == q)) || bei && f.raeume[im('?')].name != bei) return false;
    // Die gesuchte Figur kommt in den Raum mit dem Gesuchten, die anderen der Reihe nach auf die übrigen Plätze
    const platz = f.personen.map((q) => f.loesung[q]), i = f.personen.findIndex((q) => im(q) == im('?')), j = leute.indexOf(taeter), ziel = f.loesung['?']; [platz[i], platz[j]] = [platz[j], platz[i]];
    f.personen = [...leute]; f.loesung = { ...Object.fromEntries(leute.map((q, k) => [q, platz[k]])), '?': ziel }; f.wer = Object.fromEntries(leute.map((q) => [q, V.figur(q)])); f.hinweise = Object.fromEntries(leute.map((q) => [q, []]));
    return true;
  } });
  if (!r?.genau || P.weg(r.fall).zuletzt != '?' || r.fall.personen.some((q) => r.fall.hinweise[q].some((e) => /^(reihen|spalten)$/.test(e.h[0]) && Math.abs(e.h[2]) > 2))) return null;
  const f = r.fall, h = f.personen.flatMap((q) => f.hinweise[q].map((e) => e.h)), arten = new Set(h.map((e) => e[0])), sorten = new Set(f.dinge.map((d) => d[0]));
  const je = Object.values(f.hinweise).map((l) => l.length), klein = Object.keys(f.raeume).map((k) => f.karte.join('').split(k).length - 1);
  const note = arten.size * 1.2 + sorten.size * .35 - h.filter((e) => /^(reihe|spalte)$/.test(e[0])).length * .9 - Math.max(...je) * .8 - (Math.min(...klein) < 3 ? 1.5 : 0) - (h.length - new Set(h.map(String)).size);
  // Lagebeziehungen: mindestens vier verschiedene Lagewörter (4 × 4: drei), jede Figur höchstens zwei Hinweise, viel Abwechslung
  const nah = h.filter((e) => /^(linksneben|rechtsneben|ueber|unter|zwischen)$/.test(e[0])), lage = new Set(h.map((e) => e[0]).filter((k) => k != 'in' && k != 'auf'));
  if (woerter && (lage.size < Math.min(4, n - 1) || nah.length < Math.max(2, n - 3) || h.filter((e) => e[0] == 'ganz').length > 1 || h.filter((e) => e[0] == 'in').length > 1)) return null;
  if (woerter && !woerter.text && h.some((e) => e[0] == 'unter' && /tisch|stuhl|hocker|bank|bett|baum|schirm|lampe/.test(e[1]))) return null;   // „unter dem Tisch“ wäre zweideutig
  const extra = woerter ? lage.size * 1.5 + nah.length + (h.some((e) => e[0] == 'zwischen') ? 2.5 : 0) + (h.some((e) => e[0] == 'ueber') && h.some((e) => e[0] == 'unter') ? 1.5 : 0) : 0;
  return { note: note + extra, fall: { id, titel: V.mitOrt(ort, titel), stufe: r.stufe, fein: r.fein, ...(woerter ? { lage: 1, woerter: f.woerter } : {}), art: O.n, welt: O.welt, ein, ding, der, dem, tat, taeter, spruch, karte: f.karte, raeume: f.raeume, tueren: f.tueren, fenster: f.fenster, dinge: f.dinge, personen: f.personen, hinweise: Object.fromEntries(f.personen.map((q) => [q, f.hinweise[q].map((e) => e.h)])), spuren: [], loesung: f.loesung } };
}

const JS = (v) => JSON.stringify(v).replace(/"((?:[^"\\]|\\.)*)"/g, (g, t) => `'${t.replace(/\\"/g, '"').replace(/'/g, "\\'")}'`).replace(/'([A-Za-z]\w*)':/g, '$1:');
const schreibe = (f) => ` { ${['id', 'titel', 'stufe', 'fein', 'lage', 'art', 'welt'].filter((k) => k in f).map((k) => `${k}: ${JS(f[k])}`).join(', ')},\n  ein: ${JS(f.ein)},\n  ${['ding', 'der', 'dem', 'tat', 'taeter', 'spruch'].map((k) => `${k}: ${JS(f[k])}`).join(', ')},\n${f.woerter ? `  woerter: ${JS(f.woerter)},\n` : ''}${['karte', 'raeume', 'tueren', 'fenster', 'dinge', 'personen', 'rollen', 'hinweise', 'spuren', 'schilder', 'luege', 'loesung'].filter((k) => k in f).map((k) => `  ${k}: ${JS(f[k])}`).join(',\n')} }`;

// Figuren und Texte nachtragen: Die Hinweise bleiben, nur wer mitspielt und was erzählt wird, kommt neu aus der Geschichte
function nachtrag(f, z) {
  const { leute, taeter } = besetzung(z), [, ort, , , , ding, , , titel, ein, der, dem, tat, spruch] = z, neu = Object.fromEntries(f.personen.map((q, i) => [q, leute[i]])), um = (q) => neu[q] ?? q;
  if (leute.length != f.personen.length || leute.indexOf(taeter) != f.personen.indexOf(f.taeter)) return `✗ ${f.id}: andere Figur gesucht, bitte neu würfeln`;
  return { ...f, titel: V.mitOrt(ort, titel), ein, ding, der, dem, tat, taeter, spruch, personen: leute, hinweise: Object.fromEntries(f.personen.map((q) => [um(q), f.hinweise[q].map((h) => h.map(um))])), spuren: f.spuren.map((h) => h.map(um)), loesung: Object.fromEntries(Object.entries(f.loesung).map(([q, k]) => [um(q), k])) };
}

let text = fs.readFileSync(DATEI, 'utf8');
if (neu[0] == '--raeume') { for (const z of zeilen) { const f = FAELLE.find((q) => q.id == z[0]), l = Object.values(f?.raeume || {}).map((q) => q.name), { bei, da, sachen } = orte(z), [x, y] = f?.loesung['?'] || []; const fehlt = [...da.filter((q) => !l.includes(q)), ...sachen.filter((q) => !f?.dinge.some((d) => d[0] == q))]; if (f && (fehlt.length || bei && f.raeume[f.karte[y][x]].name != bei)) console.log(z[0], fehlt.join(', ') || 'liegt nicht hier: ' + bei); } process.exit(); }
if (neu[0] == '--texte') {
  for (const z of [...zeilen, ...HAND]) { const f = FAELLE.find((q) => q.id == z[0]); if (!f) continue; const g = nachtrag(f, z); if (typeof g == 'string') { console.log(g); continue; } const a = text.indexOf(`\n { id: '${z[0]}',`), e = text.indexOf(' }', text.indexOf('\n  loesung:', a)) + 2; text = text.slice(0, a + 1) + schreibe(g) + text.slice(e); }
  fs.writeFileSync(DATEI, text); process.exit();
}
for (const z of zeilen) {
  const alt = FAELLE.find((f) => f.id == z[0]); if (alt && !neu.includes(z[0])) continue;
  let best = null; for (let i = 0, t = Date.now(); i < 14 && Date.now() - t < 25000 || !best && i < 60; i++) { const w = wurf(z); if (w && (!best || w.note > best.note)) best = w; }
  if (!best) { console.log('✗', z[0], 'nichts gefunden'); continue; }
  const a = text.indexOf(`\n { id: '${z[0]}',`), s = schreibe(best.fall);
  if (a < 0) { const e = text.lastIndexOf('\n];'); text = text.slice(0, e).replace(/,?\s*$/, ',\n') + s + text.slice(e); }
  else { const e = text.indexOf(' }', text.indexOf('\n  loesung:', a)) + 2; text = text.slice(0, a + 1) + s + text.slice(e); }
  fs.writeFileSync(DATEI, text);
  console.log('✓', z[0], `${best.fall.karte.length} × ${best.fall.karte.length}, Stufe ${best.fall.stufe}.${best.fall.fein}`);
}
