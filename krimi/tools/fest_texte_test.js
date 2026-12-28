// Prüft die Texte der Weihnachtskampagne ohne Browser: node krimi/tools/fest_texte_test.js
const Leute = require('../js/leute.js'); require('../js/fest-leute.js'); require('../js/zeichnen.js'); require('../js/fest-orte.js');
const T = require('../js/fest-texte.js'), F = require('../js/fest-faelle.js'), B = require('../js/fest-bilder.js'), Kern = require('../js/kern.js');
let schlecht = 0; const pruefe = (was, l) => { if (l.length) schlecht++; console.log((l.length ? 'FEHLER ' : 'ok     ') + was + (l.length ? ' ' + l.join('; ') : '')); }, alle = Object.entries(T.faelle).flatMap(([id, t]) => ['vor', 'nach'].flatMap((k) => t[k].map((s, i) => [`${id}-${k} ${i}`, s])));
pruefe('kein Schritt ist länger als 175 Zeichen', alle.filter(([, s]) => s.t?.length > 175).map(([w]) => w));
pruefe('jede Figur gibt es', alle.filter(([, s]) => s.w && !(Leute.L[s.w] && s.w in T.wer)).map(([w, s]) => w + s.w));
pruefe('jede Frage hat genau eine richtige Antwort', alle.filter(([, s]) => s.frage && s.wahl && s.wahl.filter((w) => w[2]).length != 1).map(([w]) => w));
pruefe('Notizbuch, Titel und Regel sind da', Object.entries(T.faelle).filter(([, t]) => !t.titel || !t.ein || !t.uhr || !t.fertig || !t.spruch).map(([id]) => id));
if (F.length) {
  const f = Object.fromEntries(F.map((q) => [q.id, q])), raum = (q) => q.raeume[Kern.plan(q).raum[String(q.loesung['?'])]].name;
  pruefe('die fünf Räume stimmen mit den Plänen', Object.entries(T.raeume).filter(([id, r]) => raum(f[id]) != r).map(([id, r]) => `${id}: ${r}, im Plan ${raum(f[id])}`));
  pruefe('die Räume ergeben das Lösungswort', Object.values(T.raeume).map((r) => r[0]).join('') == 'DANKE' ? [] : ['nein']);
  pruefe('wer beim Paket war, stimmt mit den Plänen', T.faelle.fest7.nach.find((s) => s.reihe).reihe.filter((r) => f[r.fall].taeter != r.wer).map((r) => r.fall));
}
if (B) { const K = ['anhaenger', 'oben', 'socken', 'buch', 'frei', ...T.unten.map((u) => 'unten_' + u[0]), ...Object.values(T.faelle).map((t) => t.spur?.[0]).filter(Boolean)];
  pruefe('jedes Bild gibt es', [...new Set(alle.map(([, s]) => s.b).filter((b) => b && !B.namen.includes(b)))]); pruefe('jedes kleine Bild gibt es', K.filter((k) => { try { return !B.klein(k); } catch { return true; } })); }
process.exit(schlecht ? 1 : 0);
