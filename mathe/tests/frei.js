// „Frei lösen“ und „Wozu dieser Schritt?“: Für jede Übung mit FREI-Eintrag lassen sich die Ergebnisse
// mit dem Stand der Musterlösung prüfen; jeder Schritt hat eine Wozu-Erklärung (außer reine Textaufgaben).
import { mitSamen } from '../js/core/samen.js';
import { simuliere } from '../js/ui/schritt.js';
import { FREI, WOZU, wozuVon } from '../js/trainer/wozu.js';
import { texZuEingabe } from '../js/core/texzueingabe.js';
let ausLoesung = 0;

let fehler = 0, n = 0;
const melde = (...x) => { fehler++; if (fehler < 15) console.log('✗', ...x); };
const fmt = (v) => { v = +v; if (Math.abs(v - +v.toFixed(5)) < 1e-12) return String(+v.toFixed(5)).replace('.', ','); for (let d = 2; d <= 5000; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return `${Math.round(v * d)}/${d}`; return String(+v.toFixed(5)).replace('.', ','); };
const fehlend = new Set();

for (const id of Object.keys(FREI)) {
  const mod = await import(`../js/trainer/${id}/index.js`);
  for (const art of (mod.arten || [{ id: undefined }]).map((a) => a.id)) for (const stufe of mod.stufen) for (let i = 0; i < 25; i++) {
    const weg = mitSamen(900 + i, () => simuliere(mod.neueAufgabe(stufe, art)));
    if (!weg?.length) { melde(id, art, stufe, 'Simulation leer'); continue; }
    const ids = weg.map((w) => w.s.id);
    for (const w of weg) if (!id.startsWith('text-') && !wozuVon(id, w.s.id, ids)) fehlend.add(`${id}:${w.s.id}`);
    const cfg = FREI[id];
    let teile = weg.filter((w) => cfg.ids === '*' || cfg.ids.includes(w.s.id));
    if (!teile.length) { melde(id, art, stufe, 'keine Ergebnisse im freien Modus', ids.join(',')); teile = [weg.at(-1)]; }
    for (const w of teile) {
      n++;
      const ctx = { ...w.ctx, antworten: { ...w.ctx.antworten } };
      // Die Musterlösung des Schritts als Eingabe: zuerst die vom Trainer hinterlegte Antwort
      const s = w.s; const e = s.eingabe;
      let a = s._antwort ?? (e.art === 'auswahl' || e.art === 'reihen' ? s._soll : s._plain ? { t: s._plain } : s._term ? { t: s._term } : Array.isArray(s._soll) && e.art === 'felder' ? Object.fromEntries(e.felder.map((f, k) => [f.name, fmt(s._soll[k])])) : null);
      if (a == null && e.art === 'felder' && e.felder.length === 1 && typeof s.loesung === 'string') {
        const m = /^\\\((.*)\\\)$/s.exec(s.loesung.trim());
        const rechts = m && !/\\\(|\\Rightarrow|\\approx|,\\/.test(m[1]) ? m[1].split('=').pop() : null;
        const t = rechts && texZuEingabe(rechts);
        if (t) { a = { [e.felder[0].name]: t }; ausLoesung++; }
      }
      if (a == null) continue; // Mengen/Punkte prüft tests/neue-trainer.js
      const r = s.pruefe(a, ctx);
      if (!r.ok) melde(id, art, stufe, s.id, JSON.stringify(a), r.hinweis);
    }
  }
}
for (const t of Object.keys(WOZU)) if (!FREI[t]) melde('WOZU ohne FREI', t);
if (fehlend.size) melde('Wozu fehlt:', [...fehlend].join(' '));
console.log(fehler ? `Frei lösen/Wozu: ${fehler} Fehler` : `Frei lösen/Wozu: alles richtig (${n} Ergebnisse, ${ausLoesung} aus der Musterlösung eingegeben)`);
if (fehler) process.exitCode = 1;
