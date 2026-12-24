/* Server und Verschlüsselung von „Meine Schüler“: node schueler/test/server_test.mjs */
import assert from 'node:assert/strict';
import * as K from '../../gemeinsam/fortschritt-kern.js';
import { aufraeumen } from '../../schueler-sync/worker.js';
import { neuerServer } from './d1.mjs';
const TAG = 864e5, S = neuerServer(await K.sha('EINRICHTEN'));
globalThis.fetch = (u, o) => S.fetch(u, { ...o, cache: undefined, keepalive: undefined, ...(o.body ? { duplex: 'half' } : {}) });
let n = 0; const fall = async (name, fn) => { try { await fn(); n++; console.log('✓', name); } catch (x) { console.error('✗', name, '\n ', x.message); process.exitCode = 1; } };
const L = K.neueId(), LT = K.neueId();
const konto = async (code, id = L) => K.ruf('POST', '/l', { json: { id, tok: await K.sha(LT), schloss: '{}', code } });
const lade = async (raum, schl) => { const code = K.neuerCode(), e = await K.ausCode(code), g = K.neueId(), tok = K.neueId();
  const paket = K.b64u(await K.verpacken(e.schl, 'e:' + e.id, { raum, geraet: g, tok, schl }));
  const r = await K.ruf('POST', `/l/${L}/raum/${raum}/einladung`, { tok: LT, json: { id: e.id, geraet: g, tok: await K.sha(tok), paket } }); return { code, g, tok, e, r }; };
const A = K.neueId(), B = K.neueId(), SA = K.b64u(K.zufall(32));
let a, b;
await fall('Konto nur mit Einrichtungs-Code und nur einmal', async () => {
  assert.equal((await konto('falsch')).status, 403); assert.equal((await konto('EINRICHTEN')).status, 200); assert.equal((await konto('EINRICHTEN', K.neueId())).status, 409); });
await fall('Räume nur mit Lehrer-Token', async () => {
  assert.equal((await K.ruf('POST', `/l/${L}/raum`, { json: { id: A } })).status, 401);
  assert.equal((await K.ruf('POST', `/l/${L}/raum`, { tok: 'x', json: { id: A } })).status, 401);
  for (const r of [A, B]) assert.equal((await K.ruf('POST', `/l/${L}/raum`, { tok: LT, json: { id: r } })).status, 200); });
await fall('Einladung: Paket lässt sich mit dem Code öffnen, Abbruch verbraucht ihn nicht, Bestätigen schon', async () => {
  a = await lade(A, SA); assert.equal(a.r.status, 200);
  for (let i = 0; i < 2; i++) { const e = await K.ausCode(K.codeSchoen(a.code).toLowerCase()), r = await K.ruf('GET', '/e/' + e.id); assert.equal((await K.auspacken(e.schl, 'e:' + e.id, K.vonB64u(r.daten.paket))).schl, SA); }
  assert.equal((await K.ruf('POST', `/e/${a.e.id}/ok`, { tok: 'falsch' })).status, 401);
  assert.equal((await K.ruf('POST', `/e/${a.e.id}/ok`, { tok: a.tok, json: { tok: await K.sha(a.tok) } })).status, 200);
  assert.equal((await K.ruf('GET', '/e/' + a.e.id)).status, 404); assert.equal((await K.ruf('POST', `/e/${a.e.id}/ok`, { tok: a.tok })).status, 404); });
await fall('Neue Einladung macht die alte ungültig, nach sieben Tagen ist sie abgelaufen', async () => {
  const alt = await lade(B, SA); b = await lade(B, SA); assert.equal((await K.ruf('GET', '/e/' + alt.e.id)).status, 404); assert.equal((await K.ruf('GET', '/e/' + b.e.id)).status, 200);
  S.zeit = 8 * TAG; assert.equal((await K.ruf('GET', '/e/' + b.e.id)).status, 404); S.zeit = 0; assert.equal((await K.ruf('POST', `/e/${b.e.id}/ok`, { tok: b.tok, json: { tok: await K.sha(b.tok) } })).status, 200); });
await fall('Meldung kommt beim Lehrer an, fremdes Gerät kommt nicht heran', async () => {
  const block = await K.verpacken(SA, 'g:' + a.g, { v: 1, e: [{ t: 'Übung' }] });
  assert.equal((await K.ruf('PUT', '/g/' + a.g, { tok: b.tok, block })).status, 401); assert.equal((await K.ruf('PUT', '/g/' + a.g, { tok: a.tok, block })).status, 200);
  assert.equal((await K.ruf('GET', '/g/' + a.g, { tok: a.tok })).status, 405); assert.equal((await K.ruf('DELETE', '/g/' + a.g, { tok: b.tok })).status, 401);
  assert.equal((await K.ruf('GET', `/l/${L}/geraet/${a.g}`, { tok: a.tok })).status, 401);
  const r = await K.ruf('GET', `/l/${L}/geraet/${a.g}`, { tok: LT }); assert.equal(r.rev, 1); assert.equal((await K.auspacken(SA, 'g:' + a.g, r.daten)).e[0].t, 'Übung');
  await assert.rejects(K.auspacken(SA, 'g:' + b.g, r.daten)); });
await fall('Zu große Meldung wird abgelehnt', async () => assert.equal((await K.ruf('PUT', '/g/' + a.g, { tok: a.tok, block: new Uint8Array(1_000_001) })).status, 413));
await fall('Schlüsselbund: veralteter Stand überschreibt nichts', async () => {
  const d = new Uint8Array([1, 2, 3]); assert.equal((await K.ruf('PUT', `/l/${L}?von=0`, { tok: LT, block: d })).status, 200); assert.equal((await K.ruf('PUT', `/l/${L}?von=0`, { tok: LT, block: d })).status, 409);
  const r = await K.ruf('GET', '/l/' + L, { tok: LT }); assert.deepEqual([...r.daten], [1, 2, 3]); assert.equal(r.rev, 1); });
await fall('Kopplungs-Code gilt zehn Minuten', async () => {
  const { daten } = await K.ruf('POST', `/l/${L}/code`, { tok: LT }); assert.equal((await K.ruf('GET', '/k/' + daten.code)).daten.id, L); S.zeit = 11 * 6e4; assert.equal((await K.ruf('GET', '/k/' + daten.code)).status, 404); S.zeit = 0; });
await fall('Zu viele Versuche werden gebremst', async () => { S.sperre = true; assert.equal((await K.ruf('GET', '/e/' + K.neueId())).status, 429); assert.equal((await K.ruf('GET', '/l/' + L, { tok: 'x' })).status, 429); assert.equal((await K.ruf('GET', '/l/' + L, { tok: LT })).status, 200); S.sperre = false; });
await fall('Nur erlaubte Herkunft', async () => { const h = async (o) => (await S.fetch(K.SERVER + '/x', { method: 'OPTIONS', headers: { Origin: o } })).headers.get('Access-Control-Allow-Origin'); assert.equal(await h('https://boese.example'), null); assert.equal(await h('https://einmoritz-spec.github.io'), 'https://einmoritz-spec.github.io'); });
await fall('Trennen und Löschen: das Gerät erfährt „beendet“', async () => {
  assert.equal((await K.ruf('DELETE', '/g/' + a.g, { tok: a.tok, json: { tok: await K.sha(a.tok) } })).status, 200); assert.equal((await K.ruf('PUT', '/g/' + a.g, { tok: a.tok, block: new Uint8Array(3) })).status, 410);
  assert.equal((await K.ruf('DELETE', `/l/${L}/raum/${B}`, { tok: LT })).status, 200); assert.equal((await K.ruf('PUT', '/g/' + b.g, { tok: b.tok, block: new Uint8Array(3) })).status, 410); });
await fall('Aufräumen nach einem halben Jahr ohne Meldung, vorher nicht', async () => {
  const zahl = (t) => S.db.roh.prepare('SELECT COUNT(*) AS n FROM ' + t).get().n; const c = await lade(A, SA); await K.ruf('POST', `/e/${c.e.id}/ok`, { tok: c.tok, json: { tok: await K.sha(c.tok) } });
  await aufraeumen(S.db, Date.now() + 180 * TAG); assert.equal(zahl('geraet'), 1); await aufraeumen(S.db, Date.now() + 190 * TAG); assert.equal(zahl('geraet') + zahl('raum') + zahl('einladung') + zahl('kopplung'), 0); });
await fall('In der Datenbank steht nichts Lesbares', () => assert.ok(!JSON.stringify(S.db.roh.prepare('SELECT * FROM lehrer').all()).includes(LT)));
console.log(n, 'bestanden');
