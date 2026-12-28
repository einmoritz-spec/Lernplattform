// Baut leichte Fälle (Stufe 1 und 2) aus den Geschichten in tools/geschichten.txt und schreibt sie nach js/faelle.js.
// Aufruf: node krimi/tools/faelle_bauen.js           ergänzt alle Geschichten, die noch keinen Fall haben
//         node krimi/tools/faelle_bauen.js eis brille  würfelt diese Fälle neu
// Die Weltreise steht in geschichten_reise.txt. Dort reist überall dieselbe bunt gemischte Gruppe mit, ohne Tiere und Verkleidungen (REISENDE).
// Die Fälle für Lagebeziehungen stehen in geschichten_lage.txt. Ihre Hinweise bestehen vor allem aus Lagewörtern (LAGEWOERTER in js/kern.js).
// Jeder Fall ist mit dem Prüfprogramm des Bausteins gewürfelt und gemessen. Danach: node krimi/tools/faelle_test.js, und ansehen.
const fs = require('fs'), path = require('path'), wo = (d) => path.join(__dirname, d);
const P = require('../../grundschule/js/blatt/krimi-pruefen.js'), V = require('../../grundschule/js/blatt/krimi-vorlagen.js');
const DATEI = wo('../js/faelle.js'), FAELLE = require(DATEI), neu = process.argv.slice(2);
const Kern = require('../js/kern.js'), PAAR = { über: {}, hinter: { text: { ueber: 'hinter', unter: 'vor' } } };
const lies = (d) => fs.readFileSync(wo(d), 'utf8').split('\n').filter((z) => z.trim() && z[0] != '#').map((z) => z.split('|').map((t) => t.trim()));
const zeilen = [...lies('geschichten.txt'), ...lies('geschichten_reise.txt'), ...lies('geschichten_lage.txt').map(([paar, ...z]) => Object.assign(z, { woerter: { ...Kern.LAGEWOERTER, ...PAAR[paar] } }))];

const REISENDE = 'ada alma aki bela berta bruno bo cem carla chiara curt dario doris dilan elif edda emil finn fatou fred greta hanna hugo'.split(' '), REISE = Object.keys(V.ORTE).filter((k) => V.ORTE[k].reise);

function wurf(z) {
  const [id, ort, n, stufe, fein, ding, taeter, raum = '', ...text] = z, { woerter } = z;
  // Fehlt die Geschichte, gilt die, die der Gegenstand im Vorrat mitbringt
  const o = V.OPFER.find((q) => q.ding == ding), [titel, ein, der, dem, tat, spruch] = text.length ? text : [o.titel, o.ein, o.der, o.dem, o.tat, o.spruch], O = V.ORTE[ort], r = V.raetsel(ort, +n, +stufe, +fein, { zeit: 1500, woerter, wunsch: (f) => {
    // Die gesuchte Figur kommt in den Raum mit dem Gesuchten: mit der tauschen, die dort steht
    const im = (q) => f.karte[f.loesung[q][1]][f.loesung[q][0]];
    if (raum && f.raeume[im('?')].name != raum) return false;
    const tausche = (alt, neu) => { f.personen[f.personen.indexOf(alt)] = neu; f.loesung[neu] = f.loesung[alt]; f.wer[neu] = V.figur(neu); delete f.loesung[alt]; delete f.wer[alt]; f.hinweise = {}; for (const q of f.personen) f.hinweise[q] = []; };
    if (REISE.includes(ort)) for (const q of [...f.personen]) if (!REISENDE.includes(q)) { const l = REISENDE.filter((k) => k[0] == q[0]); tausche(q, l[Math.floor(Math.random() * l.length)]); }
    const da = f.personen.find((q) => im(q) == im('?')), b = f.personen.find((q) => V.figur(q).n[0] == V.figur(taeter).n[0]); if (!b) throw Error(id + ': zu wenige Figuren für ' + taeter);
    [f.loesung[da], f.loesung[b]] = [f.loesung[b], f.loesung[da]];
    if (b != taeter) tausche(b, taeter);
    return true;
  } });
  if (!r?.genau || P.weg(r.fall).zuletzt != '?' || r.fall.personen.some((q) => r.fall.hinweise[q].some((e) => /^(reihen|spalten)$/.test(e.h[0]) && Math.abs(e.h[2]) > 2))) return null;
  const f = r.fall, h = f.personen.flatMap((q) => f.hinweise[q].map((e) => e.h)), arten = new Set(h.map((e) => e[0])), sorten = new Set(f.dinge.map((d) => d[0]));
  const je = Object.values(f.hinweise).map((l) => l.length), klein = Object.keys(f.raeume).map((k) => f.karte.join('').split(k).length - 1);
  const note = arten.size * 1.2 + sorten.size * .35 - h.filter((e) => /^(reihe|spalte)$/.test(e[0])).length * .9 - Math.max(...je) * .8 - (Math.min(...klein) < 3 ? 1.5 : 0) - (h.length - new Set(h.map(String)).size);
  // Lagebeziehungen: mindestens vier verschiedene Lagewörter (4 × 4: drei), jede Figur höchstens zwei Hinweise, viel Abwechslung
  const nah = h.filter((e) => /^(linksneben|rechtsneben|ueber|unter|zwischen)$/.test(e[0])), lage = new Set(h.map((e) => e[0]).filter((k) => k != 'in' && k != 'auf'));
  if (woerter && (lage.size < Math.min(4, n - 1) || nah.length < Math.max(2, n - 3) || h.filter((e) => e[0] == 'ganz').length > 1 || h.filter((e) => e[0] == 'in').length > 1)) return null;
  const extra = woerter ? lage.size * 1.5 + nah.length + (h.some((e) => e[0] == 'zwischen') ? 2.5 : 0) + (h.some((e) => e[0] == 'ueber') && h.some((e) => e[0] == 'unter') ? 1.5 : 0) : 0;
  return { note: note + extra, fall: { id, titel, stufe: r.stufe, fein: r.fein, ...(woerter ? { lage: 1, woerter: f.woerter } : {}), art: O.n, welt: O.welt, ein, ding, der, dem, tat, taeter, spruch, karte: f.karte, raeume: f.raeume, tueren: f.tueren, fenster: f.fenster, dinge: f.dinge, personen: f.personen, hinweise: Object.fromEntries(f.personen.map((q) => [q, f.hinweise[q].map((e) => e.h)])), spuren: [], loesung: f.loesung } };
}

const JS = (v) => JSON.stringify(v).replace(/"((?:[^"\\]|\\.)*)"/g, (g, t) => `'${t.replace(/\\"/g, '"').replace(/'/g, "\\'")}'`).replace(/'([A-Za-z]\w*)':/g, '$1:');
const schreibe = (f) => ` { ${['id', 'titel', 'stufe', 'fein', 'lage', 'art', 'welt'].filter((k) => k in f).map((k) => `${k}: ${JS(f[k])}`).join(', ')},\n  ein: ${JS(f.ein)},\n  ${['ding', 'der', 'dem', 'tat', 'taeter', 'spruch'].map((k) => `${k}: ${JS(f[k])}`).join(', ')},\n${f.woerter ? `  woerter: ${JS(f.woerter)},\n` : ''}${['karte', 'raeume', 'tueren', 'fenster', 'dinge', 'personen', 'hinweise', 'spuren', 'loesung'].map((k) => `  ${k}: ${JS(f[k])}`).join(',\n')} }`;

let text = fs.readFileSync(DATEI, 'utf8');
for (const z of zeilen) {
  const alt = FAELLE.find((f) => f.id == z[0]); if (alt && !neu.includes(z[0])) continue;
  let best = null; for (let i = 0, t = Date.now(); i < 14 && Date.now() - t < 20000 || !best && i < 40; i++) { const w = wurf(z); if (w && (!best || w.note > best.note)) best = w; }
  if (!best) { console.log('✗', z[0], 'nichts gefunden'); continue; }
  const a = text.indexOf(`\n { id: '${z[0]}',`), s = schreibe(best.fall);
  if (a < 0) { const e = text.lastIndexOf('\n];'); text = text.slice(0, e).replace(/,?\s*$/, ',\n') + s + text.slice(e); }
  else { const e = text.indexOf(' }', text.indexOf('\n  loesung:', a)) + 2; text = text.slice(0, a + 1) + s + text.slice(e); }
  fs.writeFileSync(DATEI, text);
  console.log('✓', z[0], `${best.fall.karte.length} × ${best.fall.karte.length}, Stufe ${best.fall.stufe}.${best.fall.fein}`);
}
