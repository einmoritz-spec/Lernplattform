import { arten as ARTEN, neueAufgabe } from '../js/trainer/quadratische-gleichungen/index.js';
import { Polynom } from '../js/core/polynom.js';
import { pq } from '../js/core/loesen.js';
let fehler = 0, n = 0;
const txt = (z) => z.text().replace(/−/g, '-');
for (const art of [undefined, ...ARTEN.map((x) => x.id), 'mix']) for (const stufe of ['leicht', 'mittel', 'schwer']) {
  for (let i = 0; i < (art ? 80 : 700); i++) {
    const a = neueAufgabe(stufe, art);
    if (!a.poly) continue; // Anzahl der Lösungen: tests/muster.js
    const p = a.poly, norm = p.normiert();
    // jede passende Methode einmal durchspielen
    const methoden = ['wurzel', 'ausklammern', 'pq', 'abc', 'substitution'];
    for (const m of methoden) {
      const neu = { ...a };
      // frische Aufgabe mit gleichem Polynom: neueAufgabe ist zufällig – daher Schritte direkt aus a nur einmal nutzbar
    }
    const ctx = { antworten: {} };
    let s, schritte = 0;
    while ((s = a.naechster(ctx))) {
      n++; schritte++;
      let antwort;
      if (s.id === 'umstellen') antwort = { a: p.koef(2).toString(), b: p.koef(1).toString(), c: p.koef(0).toString() };
      else if (s.id === 'methode') {
        const ok = s.eingabe.optionen.map((o) => o.id).filter((id) => s.pruefe(id, ctx).ok);
        if (!ok.length) { fehler++; console.log('keine Methode', p.text()); break; }
        antwort = ok[Math.floor(Math.random() * ok.length)];
      }
      else if (s.id === 'xquadrat') antwort = { k: p.koef(0).neg().div(p.koef(2)).toString() };
      else if (s.id === 'klammer') antwort = { t: new Polynom(p.k.slice(1)).toString() };
      else if (s.id === 'pq') antwort = { p: norm.koef(1).toString(), q: norm.koef(0).toString() };
      else if (s.id === 'abc') antwort = { a: p.koef(2).toString(), b: p.koef(1).toString(), c: p.koef(0).toString() };
      else if (s.id === 'D') antwort = { D: (ctx.antworten.pq ? ctx.antworten.pq.p.div(2).pow(2).sub(ctx.antworten.pq.q) : ctx.antworten.abc.b.pow(2).sub(ctx.antworten.abc.a.mul(ctx.antworten.abc.c).mul(4))).toString() };
      else if (s.id === 'z') { antwort = { p: norm.koef(2).toString(), q: norm.koef(0).toString() }; }
      else if (s.id === 'zl') { const zl = pq(norm.koef(2), norm.koef(0)).loesungen; antwort = zl.length ? { keine: false, werte: zl.map(txt) } : { keine: true, werte: [] }; }
      else if (s.id === 'L') antwort = a.loesungen.length ? { keine: false, werte: a.loesungen.map(txt) } : { keine: true, werte: [] };
      const r = s.pruefe(antwort, ctx);
      if (!r.ok) { fehler++; if (fehler < 8) console.log('✗', stufe, a.tex, s.id, JSON.stringify(antwort), r.hinweis); break; }
      ctx.antworten[s.id] = r.wert ?? antwort;
      if (schritte > 8) { fehler++; console.log('zu viele Schritte'); break; }
    }
    // Kontrolle: Lösungen erfüllen die Gleichung
    for (const z of a.loesungen) if (Math.abs(p.wert(z.wert)) > 1e-7) { fehler++; console.log('falsche Lösung', p.text(), z.text()); }
  }
}
console.log(fehler ? `Quadratisch: ${fehler} Fehler` : `Quadratisch: alles richtig (${n} Schritte geprüft)`);
process.exitCode = fehler ? 1 : 0;
