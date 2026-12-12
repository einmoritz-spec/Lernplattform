import * as K from '../js/trainer/klasse56.js';
let fehler = 0, n = 0;
const frac = (x) => { for (let d = 1; d <= 2000; d++) if (Math.abs(x * d - Math.round(x * d)) < 1e-9) return `${Math.round(x * d)}/${d}`; return String(x).replace('.', ','); };
const namen = ['rechenregeln', 'teilbarkeit', 'ggtkgv', 'umkehraufgabe', 'bruchrechnen', 'bruchdezimal', 'einheiten', 'massstab', 'dezimal', 'dreisatz', 'flaechen56', 'winkelbeziehungen', 'vierecke', 'kenngroessen'];
for (const name of namen) for (const stufe of ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 300; i++) {
  const a = K[name](stufe); const ctx = { antworten: {} }; let s, j = 0;
  while ((s = a.naechster(ctx))) {
    n++;
    const t = a.werte.teile[j++];
    const antw = t.art === 'auswahl' ? t._soll : t.art === 'pf' ? { v: t._pf } : { v: frac(t._wert) };
    const r = s.pruefe(antw, ctx);
    if (!r.ok) { fehler++; if (fehler < 10) console.log('✗', name, stufe, t.tex || t.titel, JSON.stringify(antw), r.hinweis); break; }
    if (t.art === 'zahl' && !Number.isFinite(t._wert)) { fehler++; console.log('NaN', name, t.tex); }
  }
}
console.log(fehler ? `Klasse 5/6: ${fehler} Fehler` : `Klasse 5/6: alles richtig (${n} Teilaufgaben)`);
if (fehler) process.exitCode = 1;
