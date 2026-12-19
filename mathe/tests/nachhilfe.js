// Nachhilfe-Aufgaben: jede Musterantwort muss akzeptiert werden, keine kaputten Texte, eindeutige Kennungen
import { SAMMLUNGEN } from '../js/nachhilfe/aufgaben/index.js';
import { baue } from '../js/nachhilfe/schritte.js';
let fehler = 0, n = 0;
const kaputt = (t) => /NaN|undefined|Infinity|\[object/.test(String(t ?? ''));
const ids = new Set();
for (const laden of SAMMLUNGEN) {
  const s = (await laden()).default;
  if (!s?.id || ids.has(s.id)) { fehler++; console.log('✗ Sammlung ohne/doppelte id', s?.id); }
  ids.add(s.id);
  const nrn = new Set();
  for (const d of s.aufgaben) {
    if (nrn.has(String(d.nr))) { fehler++; console.log('✗ doppelte Nummer', s.id, d.nr); }
    nrn.add(String(d.nr));
    if (kaputt(d.text) || kaputt(d.titel)) { fehler++; console.log('✗ Text', s.id, d.nr); }
    const a = baue(d), ctx = { antworten: {} };
    let st;
    while ((st = a.naechster(ctx))) {
      n++;
      const ant = st._f ? { t: st._plain } : st._menge ? { werte: st._menge.map((v) => String(v).replace('.', ',')) } : Array.isArray(st._soll) ? Object.fromEntries(st._soll.map((v, k) => [`v${k}`, String(+v.toFixed(6)).replace('.', ',')])) : st._selbst ? 'ok' : st._soll;
      if (st._f && !st._plain) { fehler++; console.log('✗ Term ohne plain', s.id, d.nr, st.titel); continue; }
      const r = st.pruefe(ant, ctx);
      if (!r.ok) { fehler++; console.log('✗', s.id, d.nr, st.titel, JSON.stringify(ant), r.hinweis); }
      for (const t of [st.frage, st.loesung, ...(st.tipps || [])]) if (kaputt(t)) { fehler++; console.log('✗ Text', s.id, d.nr, st.titel, t); }
      if (!st.loesung) { fehler++; console.log('✗ ohne Lösung', s.id, d.nr, st.titel); }
      ctx.antworten[st.id] = st.loesungWert;
      if (a.nachSchritt) a.nachSchritt(st.id, ctx);
    }
  }
}
console.log(fehler ? `Nachhilfe: ${fehler} Fehler` : `Nachhilfe: alles richtig (${SAMMLUNGEN.length} Sammlungen, ${n} Teilaufgaben)`);
if (fehler) process.exitCode = 1;
