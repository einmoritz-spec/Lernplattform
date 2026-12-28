// Prüft die Kampagne ohne Browser: node krimi/tools/nacht_test.js [bild.png zeigt alle Pläne mit Lösung]
// Genau eine Lösung je Fall, Tipps ohne Raten, und alles, was die Geschichte behauptet, stimmt mit den Plänen überein.
const Krimi = require('../js/zeichnen.js'), Leute = require('../js/leute.js'); require('../js/nacht-vorrat.js');
const F = require('../js/nacht-faelle.js'), Kern = require('../js/kern.js'), Tipps = require('../js/tipps.js'), { loesungen, suche, taeter } = require('./loeser.js'), NACHT = (() => { try { return require('../js/nacht-texte.js'); } catch { return null; } })();
let schlecht = 0; const pruefe = (was, ok, mehr = '') => { if (!ok) schlecht++; console.log((ok ? 'ok     ' : 'FEHLER ') + was + (ok ? '' : ' ' + mehr)); }, key = String, f = Object.fromEntries(F.map((q) => [q.id, q])), bloss = (t) => t.replace(/<\/?b>/g, '');
const NEBEN = { nacht2: 'backofen', nacht3: 'schminktisch', nacht4: 'lukas', nacht5: 'dampflok', nacht6: 'gepaeckwaage', nacht7: 'speisetisch', nacht8: 'lesetisch' };
pruefe('zehn Fälle', F.length == 10);
for (const q of F) {
  const p = Kern.plan(q), L = loesungen(q), m = [], n = q.karte.length;
  if (L.length != 1) m.push(L.length + ' Lösungen'); else if (Object.keys(L[0]).some((w) => L[0][w] != key(q.loesung[w]))) m.push('gespeicherte Lösung falsch');
  if (taeter(q, Object.fromEntries(Object.entries(q.loesung).map(([k, v]) => [k, key(v)]))) != q.taeter) m.push('falsche gesuchte Figur');
  if (q.personen.length != n - 1 || q.personen.some((w, i) => Leute.L[w].n[0] != 'ABCDEFGH'[i])) m.push('Figuren nicht lückenlos ab A');
  const da = {}; for (const [d, x, y] of q.dinge) for (let i = 0; i < (Krimi.M[d].w || 1); i++) for (let j = 0; j < (Krimi.M[d].h || 1); j++) { const k = key([x + i, y + j]); if (da[k]) m.push('doppelt belegt ' + k); da[k] = d; if (p.raum[k] != p.raum[key([x, y])]) m.push(d + ' steht in zwei Räumen'); }
  const t = Tipps.weg(q); if (t.length != n || t.some((s) => s.geraten)) m.push('Tipps müssen raten'); for (const s of t) for (const e of s.stufen) if (bloss(e.text).length > 200 || /undefined/.test(e.text)) m.push('Tipp: ' + bloss(e.text));
  if (!q.dinge.some((d) => d[0] == 'kakaowagen')) m.push('kein Kakaowagen'); if (q.personen[0] != 'alma') m.push('Alma fehlt');
  if (NEBEN[q.id] && !p.neben(key(q.loesung.alma), NEBEN[q.id])) m.push('Alma steht nicht neben ' + NEBEN[q.id]);
  if (NACHT) { const e = NACHT.faelle[q.id]; if (!e?.titel || !e.ein) m.push('Texte fehlen'); }
  pruefe(q.id, !m.length, m.join('; '));
}
const { nacht1: a, nacht9: b } = f;
pruefe('Fall 1 und 9: derselbe Plan', ['karte', 'dinge', 'raeume', 'personen', 'tueren'].every((k) => JSON.stringify(a[k]) == JSON.stringify(b[k])) && key(a.loesung['?']) == key(b.loesung['?']));
pruefe('Fall 1 und 9: nur Almas Karte ist anders', ['bartolo', 'conrad', 'dario'].every((q) => JSON.stringify(a.hinweise[q]) == JSON.stringify(b.hinweise[q])) && a.hinweise.alma + '' == 'auf,bank' && Kern.plan(b).ding[key(b.loesung.alma)]?.art != 'bank');
pruefe('Caruso ist in Fall 2 bei Alma', Kern.plan(f.nacht2).raum[key(f.nacht2.loesung.caruso)] == Kern.plan(f.nacht2).raum[key(f.nacht2.loesung.alma)]);
const immer = Leute.L && Object.keys(Leute.L).filter((q) => F.every((x) => x.personen.includes(q))), ding = [...new Set(F.flatMap((x) => x.dinge.map((d) => d[0])))].filter((d) => F.every((x) => x.dinge.some((e) => e[0] == d)));
pruefe('nur Alma ist in jedem Fall dabei', immer + '' == 'alma', immer + ''); pruefe('nur der Kakaowagen steht in jedem Plan', ding + '' == 'kakaowagen', ding + '');
if (process.argv[2]) (async () => { const { chromium } = require('playwright'), br = await chromium.launch(), s = await br.newPage({ viewport: { width: 1500, height: 800 } }); await s.setContent(`<style>body{margin:8px;background:#ddd;font:13px Andika,sans-serif;display:flex;flex-wrap:wrap;gap:12px}div{width:360px}svg{width:100%;height:auto}</style>` + F.map((q) => `<div>${Krimi.plan(q, { figuren: Object.entries(q.loesung).map(([w, [x, y]]) => [w, x, y, { c: '#223', g: '#fff', inhalt: w == '?' ? undefined : `<g transform="translate(0 6) scale(.68)">${Leute.kopf(w)}</g>` }]) })}<b>${q.id}</b> ${q.stufe}.${q.fein || 0}<br>${q.personen.map((w) => q.hinweise[w].map((h) => Kern.satz(q, Leute.L[w].n, h, (i) => Leute.L[i].n)).join(' ')).join('<br>')}<br>${(q.spuren || []).map((h) => Kern.satz(q, Leute.L[h.at(-1)].n, h.slice(0, -1), (i) => Leute.L[i].n)).join(' ')}</div>`).join('')); await s.screenshot({ path: process.argv[2], fullPage: true }); await br.close(); })();
if (NACHT) { const B = require('../js/nacht-bilder.js').namen, fehl = []; for (const [id, t] of Object.entries(NACHT.faelle)) for (const s of [...t.vor, ...t.nach]) { if (s.b && !B.includes(s.b)) fehl.push('Bild ' + s.b); if (s.w && !Leute.L[s.w]) fehl.push('Figur ' + s.w); if (s.t && s.t.length > 175) fehl.push(id + ' zu lang: ' + s.t); if (s.wahl && s.wahl.filter((w) => w[2]).length != 1) fehl.push(id + ' Frage ohne genau eine richtige Antwort'); }
  for (const [id, t] of Object.entries(NACHT.faelle)) if (t.kram?.[4] && !t.vor.some((s) => s.w == 'alma' && s.t.replace(/[.?!]/g, '').includes(t.kram[4].replace(/[.?!]/g, '')))) fehl.push(id + ': Alma hat das nicht gesagt'); pruefe('Texte und Bilder passen zusammen', !fehl.length, fehl.join('; ')); }
process.on('exit', () => { process.exitCode = schlecht ? 1 : 0; });
