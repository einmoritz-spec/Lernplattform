// Jede Formel in Fragen, Tipps, Lösungen und Optionen muss KaTeX ohne Fehler setzen können.
import { readFileSync } from 'node:fs';
import { mitSamen } from '../js/core/samen.js';
import { TRAINER } from '../js/daten.js';
// katex.min.js ist ein Browser-Skript (kein ES-Modul)
const modul = { exports: {} };
new Function('module', 'exports', readFileSync(new URL('../vendor/katex/katex.min.js', import.meta.url), 'utf8'))(modul, modul.exports);
const katex = modul.exports.default ?? modul.exports;
const N = +(process.env.N || 12);
const ids = process.env.NUR ? process.env.NUR.split(',') : Object.keys(TRAINER);
const [teil, von] = (process.env.TEIL || '0/1').split('/').map(Number);
const gesehen = new Set(), gemeldet = new Set();
let n = 0, fehler = 0;
const melde = (wo, was, txt) => { fehler++; const k = `${wo}|${was}`; if (!gemeldet.has(k)) { gemeldet.add(k); console.log('✗', wo, was, String(txt).slice(0, 220)); } };
const setze = (wo, tex) => {
  if (tex == null || tex === '' || gesehen.has(tex)) return;
  gesehen.add(tex); n++;
  try { katex.renderToString(String(tex), { throwOnError: true, strict: false }); } catch (e) { melde(wo, 'KaTeX', `${e.message} :: ${tex}`); }
};
const text = (wo, t) => {
  if (!t) return;
  // wie mitFormeln: \( … \) kürzeste Treffer; was übrig bleibt, darf kein TeX mehr sein
  const rest = String(t).replace(/\\\((.+?)\\\)/g, (_, f) => { setze(wo, f); return ' '; }).replace(/<svg[\s\S]*?<\/svg>/g, ' ');
  if (/\\[a-zA-Z()]|\{,\}/.test(rest)) melde(wo, 'TeX im Klartext', rest.trim());
};
for (const id of ids.filter((_, i) => i % von === teil)) {
  const m = await import(`../js/trainer/${id}/index.js`);
  for (const art of (m.arten?.length ? m.arten.map((a) => a.id) : [undefined])) for (const st of m.stufen) for (let i = 0; i < N; i++) {
    const wo = `${id}/${st}${art ? `/${art}` : ''}`;
    const a = mitSamen(9000 + i, () => m.neueAufgabe(st, art));
    text(wo, a.text); [].concat(a.tex ?? []).forEach((t) => setze(wo, t));
    const ctx = { antworten: {}, nr: 0 };
    let s, k = 0;
    while ((s = a.naechster(ctx)) && k++ < 40) {
      ctx.nr++;
      text(wo, s.titel); text(wo, s.frage); text(wo, s.loesung); s.tipps?.forEach((t) => text(wo, t));
      if (s.tex) [].concat(s.tex).forEach((t) => setze(wo, t));
      const e = s.eingabe;
      e.felder?.forEach((f) => { setze(wo, f.label); setze(wo, f.nach); });
      e.optionen?.forEach((o) => text(wo, o.text));
      e.reihen?.forEach((r) => { text(wo, r.label); r.optionen?.forEach((o) => text(wo, o.text)); });
      ctx.antworten[s.id] = s.loesungWert;
      a.nachSchritt?.(s.id, ctx);
    }
  }
}
console.log(fehler ? `Formeln: ${fehler} Fehler` : `Formeln: alles richtig (${n} verschiedene Formeln)`);
if (fehler) process.exitCode = 1;
