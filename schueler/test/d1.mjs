// D1 im Kleinen für die Tests: dieselben Aufrufe wie Cloudflare, dahinter SQLite im Arbeitsspeicher
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../../schueler-sync/worker.js';
export function neueDb() {
  const db = new DatabaseSync(':memory:'); db.exec(readFileSync(new URL('../../schueler-sync/schema.sql', import.meta.url), 'utf8'));
  const wert = (x) => (x && Object.values(x).some((v) => v instanceof Uint8Array) ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, v instanceof Uint8Array ? [...v] : v])) : x); // D1 liefert BLOBs als Zahlenliste
  const satz = (sql, w = []) => ({
    bind: (...a) => satz(sql, a),
    first: async () => wert(db.prepare(sql).get(...w)) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...w).map((x) => wert({ ...x })) }),
    run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...w).changes) } }),
    lauf() { return /^\s*SELECT/i.test(sql) ? this.all() : this.run(); },
  });
  return { roh: db, prepare: (s) => satz(s), batch: async (l) => { db.exec('BEGIN'); try { const r = []; for (const s of l) r.push(await s.lauf()); db.exec('COMMIT'); return r; } catch (x) { db.exec('ROLLBACK'); throw x; } } };
}
export function neuerServer(einrichtungHash) {
  const s = { zeit: 0, db: neueDb(), sperre: false };
  const env = { DB: s.db, EINRICHTUNG: einrichtungHash, JETZT: () => Date.now() + s.zeit, GRENZE: { limit: async () => ({ success: !s.sperre }) } };
  s.fetch = (url, opt) => worker.fetch(new Request(url, opt), env);
  return s;
}
