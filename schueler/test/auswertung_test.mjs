/* node schueler/test/auswertung_test.mjs */
import assert from 'node:assert/strict';
import { ampel, frueher, quote, sauber, seit, uebersicht, zusammen } from '../js/auswertung.js';
const J = new Date(2026, 11, 24, 18).getTime(), T = 864e5;
const x = (o) => ({ i: Math.random().toString(36), x: 'mathe', u: 'vieta', t: 'Satz von Vieta', z: J - T, d: 60, fertig: true, ...o });
let n = 0; const fall = (name, fn) => { try { fn(); n++; console.log('✓', name); } catch (e) { console.error('✗', name, e.message); process.exitCode = 1; } };
fall('fremde Daten: falsche Typen und fremde Felder stören nicht', () => {
  for (const d of [null, 5, 'x', { e: 'x' }, { e: [null, 3, { x: 'mathe', f: 'x', n: 'viele', z: {}, t: { a: 1 } }] }]) uebersicht(zusammen([d], J), J);
  const s = sauber({ e: [{ x: 'mathe', t: 't'.repeat(999), ok: 9, n: 3, z: J + 9 * T, boese: 1 }, { x: 'andere' }], w: [{ x: 'mathe', wo: '<b>' }] }, J);
  assert.equal(s.e.length, 1); assert.equal(s.w.length, 0); assert.equal(s.e[0].t.length, 120); assert.equal(s.e[0].ok, 3); assert.equal(s.e[0].z, J); assert.ok(!('boese' in s.e[0])); });
fall('zwei Geräte: derselbe Eintrag zählt einmal', () => assert.equal(zusammen([{ e: [x({ i: 'a' })] }, { e: [x({ i: 'a' }), x({ i: 'b' })] }], J).e.length, 2));
fall('Quote und Ampel', () => { const q = (o) => quote(sauber({ e: [x(o)] }, J).e[0]); assert.equal(q({}), 1); assert.equal(q({ f: [{ e: '3' }] }), 0); assert.equal(q({ h: { tipps: 1 } }), 0); assert.equal(q({ n: 4, ok: 3 }), .75); assert.equal(q({ fertig: false }), null);
  assert.deepEqual([null, .2, .5, .8].map(ampel), ['grau', 'rot', 'gelb', 'gruen']); });
fall('Übersicht: Balken, Woche und was nicht sitzt', () => { const u = uebersicht(zusammen([{ e: [x({ z: J }), x({ z: J - 6 * T, f: [{ e: '1' }] }), x({ z: J - 7 * T, f: [{ e: '1' }] }), x({ z: J - 20 * T, u: 'alt' })] }], J), J);
  assert.equal(u.tage[13], 1); assert.equal(u.tage[7], 1); assert.equal(u.tage[6], 1); assert.equal(u.woche, 2); assert.equal(u.letzte, J); assert.deepEqual(u.hakt.map((t) => t.u), ['vieta']); });
fall('Seit der letzten Stunde: nur Neues, mit Gründen und Beispielen', () => { const s = seit(zusammen([{ e: [x({ z: J - 9 * T }), x({ f: [{ q: 'x²', e: '-2', r: '2' }] }), x({ h: { muster: true } }), x({ fertig: false }), x({ u: 'gut', t: 'Gut' })] }], J), J - 3 * T);
  assert.equal(s.n, 2); assert.equal(s.tage, 1); assert.equal(s.sek, 240); assert.equal(s.hakt.length, 1); assert.deepEqual(s.hakt[0].gruende, ['1 von 3 mit Fehlern', 'Lösung 1-mal geöffnet', '1-mal abgebrochen']); assert.equal(s.hakt[0].beispiele[0].r, '2'); });
fall('Früher: Wochen werden je Übung summiert', () => { const w = (wo, ok) => ({ x: 'mathe', u: 'a', t: 'A', wo, a: 2, n: 2, ok }); const l = frueher(zusammen([{ w: [w('2026-09-07', 1), w('2026-09-14', 2)] }], J)); assert.equal(l.length, 1); assert.equal(l[0].a, 4); assert.equal(l[0].ok, 3); assert.equal(l[0].wo, '2026-09-14'); });
fall('Leer', () => { const u = uebersicht(zusammen([], J), J); assert.equal(u.letzte, 0); assert.equal(seit(zusammen([], J), 0).ohneHilfe, null); });
console.log(n, 'bestanden');
