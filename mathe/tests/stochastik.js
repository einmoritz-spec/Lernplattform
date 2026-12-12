// Neue Stochastik-Trainer: Musterantworten werden akzeptiert, keine kaputten Texte
let fehler = 0, n = 0;
const zahl = (v) => (Math.abs(v) < 1e-3 && v !== 0 ? `1/${Math.round(1 / v)}` : String(+v.toFixed(9)).replace('.', ','));
for (const id of ['diagramme', 'haeufigkeiten', 'kombinatorik', 'streuung', 'beurteilende-statistik', 'text-stochastik', 'text-binomial']) {
  const m = await import(`../js/trainer/${id}/index.js`);
  for (const s of m.stufen) for (let i = 0; i < 300; i++) {
    const a = m.neueAufgabe(s); const ctx = { antworten: {} }; let st;
    if (/NaN|undefined|Infinity/.test(a.text + JSON.stringify(a.tex))) { fehler++; if (fehler < 10) console.log('✗ Text', id, a.text); }
    while ((st = a.naechster(ctx))) {
      n++;
      const ant = Array.isArray(st._soll) ? Object.fromEntries(st._soll.map((v, k) => [`v${k}`, zahl(v)])) : st._soll;
      const r = st.pruefe(ant, ctx);
      if (!r.ok) { fehler++; if (fehler < 10) console.log('✗', id, s, st.titel, JSON.stringify(ant), r.hinweis); break; }
      if (/NaN|undefined|Infinity/.test(st.frage + st.loesung + (st.tipps || []).join(''))) { fehler++; if (fehler < 10) console.log('✗ Text', id, st.titel); }
      ctx.antworten[st.id] = st.loesungWert;
    }
  }
}
console.log(fehler ? `Stochastik: ${fehler} Fehler` : `Stochastik: alles richtig (${n} Schritte)`);
