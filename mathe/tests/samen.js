import { readFileSync } from 'node:fs';
import { aufgabeMitSamen } from '../js/core/samen.js';
const quelle = readFileSync(new URL('../js/daten.js', import.meta.url), 'utf8');
const ids = [...quelle.matchAll(/'?([\w-]+)'?: \(\) => import\('\.\/(trainer\/[^']+)'\)/g)];
let fehler = 0, n = 0;
const bild = (a) => {
  const ctx = { antworten: {}, nr: 0 }, teile = [JSON.stringify([a.text, a.tex])];
  let s, k = 0;
  while ((s = a.naechster(ctx)) && k++ < 40) {
    ctx.nr++;
    teile.push(JSON.stringify([s.id, s.titel, s.frage, s.loesung, s.eingabe?.optionen?.map((o) => o.id + o.text)]));
    ctx.antworten[s.id] = s.loesungWert;
    a.nachSchritt?.(s.id, ctx);
  }
  return teile.join('|');
};
for (const [, id, pfad] of ids) {
  const tr = await import(`../js/${pfad}`);
  for (const stufe of tr.stufen || ['leicht', 'mittel', 'schwer']) for (let i = 0; i < 15; i++) {
    const samen = 1000 + i * 7777;
    let b1, b2;
    try { b1 = bild(aufgabeMitSamen(() => tr.neueAufgabe(stufe), samen)); b2 = bild(aufgabeMitSamen(() => tr.neueAufgabe(stufe), samen)); }
    catch (e) { fehler++; console.log('✗', id, stufe, e.message); break; }
    n++;
    if (b1 !== b2) { fehler++; if (fehler < 8) console.log('✗ nicht reproduzierbar:', id, stufe); break; }
  }
}
console.log(fehler ? `Samen: ${fehler} Fehler` : `Samen: alle ${ids.length} Trainer reproduzierbar (${n} Aufgaben)`);
