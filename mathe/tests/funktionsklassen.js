// Prüft die neuen Funktionsklassen-Trainer: jede Musterantwort muss akzeptiert werden
import { termPasst } from '../js/trainer/funktionsklassen/gemeinsam.js';
let fehler = 0, n = 0;
for (const id of ['potenzfunktionen', 'exponentialfunktionen', 'sinusfunktionen', 'umkehrfunktion', 'wurzel-log-funktionen']) {
  const m = await import(`../js/trainer/${id}/index.js`);
  for (const art of [undefined, ...(m.arten || []).map((x) => x.id)]) for (const s of m.stufen) for (let i = 0; i < (art ? 80 : 300); i++) {
    const a = m.neueAufgabe(s, art); const ctx = { antworten: {} }; let st;
    while ((st = a.naechster(ctx))) {
      n++;
      let ant;
      if (st._f) { ant = { t: st._plain }; if (!termPasst(st._plain, st._f, st._xs).ok) { fehler++; if (fehler < 8) console.log('✗ Musterterm passt nicht', id, s, st.id, st._plain); break; } }
      else if (Array.isArray(st._soll)) ant = Object.fromEntries(st._soll.map((v, k) => [`v${k}`, String(+v.toFixed(6)).replace('.', ',')]));
      else ant = st._soll;
      const r = st.pruefe(ant, ctx);
      if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', id, s, st.id, JSON.stringify(ant), r.hinweis); break; }
      for (const t of [st.frage, st.loesung, ...(st.tipps || [])]) if (/NaN|undefined|Infinity/.test(String(t))) { fehler++; if (fehler < 8) console.log('✗ Text', id, s, st.id, t); }
      ctx.antworten[st.id] = st.loesungWert; a.nachSchritt?.(st.id);
    }
    if (/NaN|undefined/.test(a.text + a.tex)) { fehler++; console.log('✗ Aufgabe', id, a.tex); }
  }
}
console.log(fehler ? `Funktionsklassen: ${fehler} Fehler` : `Funktionsklassen: alles richtig (${n} Schritte)`);
