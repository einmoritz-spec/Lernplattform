/* Rechnet jede Reaktionsgleichung der Themen nach und prüft Formeln, Einstellungen der Modelle und Bilder.
     node chemie/tests/inhalt.js */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { leseGleichung, pruefeGleichung } from '../js/kern/gleichung.js';
import { leseFormel, vergleiche } from '../js/kern/formel.js';
import { BILDER } from '../bilder.js';
import fach from '../fach.js';
const HIER = new URL('../', import.meta.url), nein = (wo, was) => { fehler++; console.log(`✗ ${wo}: ${was}`); };
let fehler = 0, gl = 0, fo = 0; const benutzt = new Set();
// Im Text darf vereinfacht stehen, was sich nicht zählen lässt: Polymere und Reste
const offen = (t) => /(^|[\s(+])n\s|\)n|CnH|R\d?\b|·|…|Me|HA|\bB\b|…/.test(t);
const pruefe = (wo, t, streng) => {
  let p; try { p = pruefeGleichung(leseGleichung(t)); } catch { p = null; }
  gl++;
  if (!p) nein(wo, `nicht lesbar: ${t}`);
  else if (!p.ausgeglichen) nein(wo, `nicht ausgeglichen: ${t}  ${JSON.stringify(p.tabelle?.filter((x) => x.links !== x.rechts))} ${p.ladung}`);
  else if (streng && !p.kleinste) nein(wo, `kleinere Zahlen möglich: ${t}`);
};
for (const d of readdirSync(new URL('themen/', HIER))) {
  const s = readFileSync(new URL(`themen/${d}`, HIER), 'utf8');
  for (const [, t] of s.matchAll(/\{([^{}$]*->[^{}]*)\}/g)) if (!offen(t) && !/^ wert:/.test(t)) pruefe(d, t.replaceAll('\\n', ' '));
}
const lauf = (x, f) => { if (typeof x === 'function') { for (let i = 0; i < 40; i++) f(x()); } else f(x); };
for (const t of fach.themen) {
  const T = (await t.laden()).default;
  for (const u of T.uebungen) for (const st of ['leicht', 'mittel', 'schwer']) for (const a of [u[st] || []].flat()) lauf(a, (y) => {
    if (y.gleichung) pruefe(t.id, y.gleichung, true);
    if (y.formel) for (const g of y.formel.split('|')) { fo++; if (!leseFormel(g) || vergleiche(g, g) !== 'gleich') nein(t.id, `Formel nicht lesbar: ${g}`); }
  });
}
for (const d of readdirSync(new URL('themen/', HIER))) for (const [, n] of readFileSync(new URL(`themen/${d}`, HIER), 'utf8').matchAll(/bild: \[?'([a-z]+)'/g)) benutzt.add(n);
for (const [n, b] of Object.entries(BILDER)) {
  if (!benutzt.has(n)) nein('bilder.js', `${n} wird nicht gebraucht`);
  if (!b.src) continue;
  if (!existsSync(new URL(b.src, HIER))) nein('bilder.js', `${b.src} fehlt`); else if (statSync(new URL(b.src, HIER)).size > 210e3) nein('bilder.js', `${b.src} ist zu groß`);
  for (const k of ['titel', 'urheber', 'lizenz', 'url']) if (!b.quelle?.[k]) nein('bilder.js', `${n} ohne ${k}`);
}
for (const n of benutzt) if (!BILDER[n]) nein('bilder.js', `${n} fehlt`);
console.log(`${gl} Gleichungen und ${fo} Formeln geprüft, ${Object.keys(BILDER).length} Bilder, ${fehler} Fehler`);
process.exit(fehler ? 1 : 0);
