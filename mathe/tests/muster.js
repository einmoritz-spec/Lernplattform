// Jede Übung, jede Aufgabenart, jede Stufe: Musterantwort zählt, Texte sind sauber, gleicher Samen = gleiche Aufgabe,
// und die drei Stufen einer Aufgabenart unterscheiden sich.
// Aufruf für einzelne Übungen: NUR=pythagoras,kreis node tests/muster.js
import { readFileSync } from 'node:fs';
import { mitSamen } from '../js/core/samen.js';
import { musterAntwort } from './antwort.js';
const quelle = readFileSync(new URL('../js/daten.js', import.meta.url), 'utf8');
const IDS = [...quelle.matchAll(/'?([\w-]+)'?: \(\) => import\('\.\/(trainer\/[^']+)'\)/g)].map((m) => m[1]).filter((x) => !process.env.NUR || process.env.NUR.split(',').includes(x));
// Übungen mit eigener Eingabeform, die ihre eigenen Tests haben
const EIGEN = new Set([]);
let fehler = 0, n = 0;
const ohne = new Set(), melde = (...x) => { fehler++; if (fehler < +(process.env.MAX || 40)) console.log('✗', ...x); };
const kaputt = (s) => /NaN|undefined|Infinity|\[object|\$\{|\\pi[a-z]|x = x =/.test(String(s ?? ''));
const roh = (s) => String(s ?? '').replace(/<svg[\s\S]*?<\/svg>/g, (b) => b.slice(-600));
// Zeichnung: jeder Punkt braucht zwei endliche Zahlen, sonst bricht das Zeichnen im Browser ab
const endlich = (...v) => v.every((x) => Number.isFinite(x));
function bildOk(wo, wann, g) {
  if (!g) return;
  for (const p of g.polygone || []) if (!p.punkte?.every((q) => Array.isArray(q) && endlich(q[0], q[1]))) melde(wo, wann, 'Zeichnung: Vieleck mit ungültigem Punkt');
  for (const p of [...(g.punkte || []), ...(g.texte || [])]) if (!endlich(p.x, p.y)) melde(wo, wann, 'Zeichnung: Punkt ohne Koordinaten');
  for (const f of g.funktionen || []) if (typeof f.f !== 'function') melde(wo, wann, 'Zeichnung: Funktion fehlt');
  for (const f of g.flaechen || []) if (!endlich(f.a, f.b)) melde(wo, wann, 'Zeichnung: Fläche ohne Grenzen');
}

for (const id of IDS) {
  const mod = await import(`../js/trainer/${id}/index.js`);
  for (const art of [undefined, 'mix', ...(mod.arten || []).map((x) => x.id)]) {
    const je = {};
    for (const stufe of mod.stufen) {
      je[stufe] = new Set();
      for (let i = 0; i < 25; i++) {
        const mache = () => mitSamen(4000 + i * 31, () => mod.neueAufgabe(stufe, art));
        const a = mache(), wo = `${id}/${art}/${stufe}/${4000 + i * 31}`;
        if (JSON.stringify([a.text, a.tex]) !== JSON.stringify((({ text, tex }) => [text, tex])(mache()))) melde(wo, 'nicht reproduzierbar');
        if (kaputt(a.text) || kaputt(JSON.stringify(a.tex))) melde(wo, 'Aufgabentext', roh(a.text), a.tex);
        bildOk(wo, 'Aufgabe', a.grafik);
        const ctx = { antworten: {}, nr: 0 }, teile = [roh(a.text), JSON.stringify(a.tex)];
        let s, k = 0;
        while ((s = a.naechster(ctx))) {
          n++;
          if (++k > 30) { melde(wo, 'endet nicht'); break; }
          teile.push(roh(s.frage) + roh(s.loesung) + (s.eingabe.felder || []).map((f) => f.label).join());
          if (!s.tipps?.length || !s.loesung) melde(wo, s.id, 'Tipp oder Lösung fehlt');
          if ([s.frage, s.loesung, ...(s.tipps || []), JSON.stringify(s.eingabe)].some(kaputt)) melde(wo, s.id, 'Text', roh([s.frage, s.loesung, ...(s.tipps || [])].find(kaputt)).slice(0, 160));
          const w = EIGEN.has(id) ? undefined : musterAntwort(s, a, ctx);
          if (w === undefined) ohne.add(`${id}:${s.id}`);
          else { let r; try { r = s.pruefe(w, ctx); } catch (err) { r = { ok: false, hinweis: err.message }; } if (!r.ok) { melde(wo, s.id, JSON.stringify(w).slice(0, 120), r.hinweis); break; } ctx.antworten[s.id] = r.wert ?? s.loesungWert; }
          if (w === undefined) ctx.antworten[s.id] = s.loesungWert;
          ctx.nr++;
          bildOk(wo, s.id, a.nachSchritt?.(s.id, ctx));
        }
        je[stufe].add(teile.join('|'));
      }
    }
    if (art && art !== 'mix') for (const [p, q] of [['leicht', 'mittel'], ['mittel', 'schwer']]) {
      const gleich = [...je[p]].filter((x) => je[q].has(x)).length / Math.min(je[p].size, je[q].size);
      if (gleich > 0.6) melde(`${id}/${art}`, `Stufen ${p} und ${q} liefern dieselben Aufgaben`);
    }
  }
}
if (process.env.OHNE) console.log('Ohne Musterantwort:', [...ohne].join(' '));
console.log(fehler ? `Musterantworten: ${fehler} Fehler` : `Musterantworten: alles richtig (${IDS.length} Übungen, ${n} Schritte)`);
if (fehler) process.exitCode = 1;
