// Alle Textaufgaben-Trainer: Musterantworten müssen akzeptiert werden, keine kaputten Texte
let fehler = 0, n = 0;
const IDS = ['text-funktionsklassen', 'text-lineare-funktionen', 'text-quadratisch', 'text-lgs', 'text-differential', 'text-integral', 'text-trigonometrie', 'text-gleichungen', 'text-koerper', 'text-prozent', 'text-vektoren'];
for (const id of IDS) {
  const m = await import(`../js/trainer/${id}/index.js`);
  for (const s of m.stufen) for (let i = 0; i < 300; i++) {
    const a = m.neueAufgabe(s); const ctx = { antworten: {} }; let st;
    if (/NaN|undefined|Infinity/.test(a.text + JSON.stringify(a.tex))) { fehler++; if (fehler < 10) console.log('✗ Text', id, s, a.text); }
    while ((st = a.naechster(ctx))) {
      n++;
      const ant = st._f ? { t: st._plain } : Array.isArray(st._soll) ? Object.fromEntries(st._soll.map((v, k) => [`v${k}`, String(+v.toFixed(6)).replace('.', ',')])) : st._soll;
      const r = st.pruefe(ant, ctx);
      if (!r.ok) { fehler++; if (fehler < 10) console.log('✗', id, s, st.titel, JSON.stringify(ant), r.hinweis); break; }
      for (const t of [st.frage, st.loesung, ...(st.tipps || [])]) if (/NaN|undefined|Infinity/.test(String(t))) { fehler++; if (fehler < 10) console.log('✗ Text', id, s, st.titel, t); }
      if (Array.isArray(st._soll) && st._soll.some((v) => !Number.isFinite(v))) { fehler++; console.log('✗ Soll', id, st.titel); }
      ctx.antworten[st.id] = st.loesungWert;
    }
  }
}
console.log(fehler ? `Textaufgaben: ${fehler} Fehler` : `Textaufgaben: alles richtig (${IDS.length} Trainer, ${n} Teilaufgaben)`);
