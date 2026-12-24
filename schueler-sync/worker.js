// Speicher für „Meine Schüler“ (Cloudflare Worker „lernplattform-schueler“ + D1 mit Standort EU).
// Der Server kennt weder Namen noch Inhalte: Schlüsselbund, Einladungen und Meldungen kommen verschlüsselt an.
//   Lehrer  l/<id>    Schlüsselbund (Namen, Raumschlüssel), Räume, Einladungen, Geräte – Token des Lehrers
//   Schüler g/<id>    ein Block je Gerät, nur schreiben und löschen – Token des Geräts
//   e/<id>            Einladung: verschlüsseltes Paket; verbraucht erst, wenn das Gerät den Empfang bestätigt
//   k/<code>          Kopplung eines weiteren Lehrergeräts (10 Min.), verrät nur die Lehrer-Kennung
// Gespeichert sind von Tokens nur die SHA-256-Werte. IP-Adressen werden nicht gespeichert (Ratelimit-Bindung).
const ERLAUBT = /^(https:\/\/einmoritz-spec\.github\.io|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?|app:\/\/[\w.-]+)$/;
const TAG = 864e5, MAX_BLOCK = 1_000_000, MAX_TEXT = 8_000, EINLADUNG = 7 * TAG, KOPPLUNG = 6e5, STILL = 183 * TAG;
const MAX_RAEUME = 200, MAX_GERAETE = 8;
const ID = /^[A-Za-z0-9_-]{16,64}$/, HASH = /^[0-9a-f]{64}$/;
const ZEICHEN = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const gleich = (a, b) => { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };
const neuerCode = () => { let c = ''; while (c.length < 6) for (const b of crypto.getRandomValues(new Uint8Array(12))) if (b < 248 && c.length < 6) c += ZEICHEN[b % 31]; return c; };

class Fehler extends Error { constructor(status, text) { super(text); this.status = status; } }
const wirf = (status, text) => { throw new Fehler(status, text); };

async function bearbeite(req, env, jetzt) {
  const db = env.DB, url = new URL(req.url), weg = url.pathname.split('/').slice(1), m = req.method;
  const frage = (sql, ...w) => db.prepare(sql).bind(...w);
  const bremse = async () => { if (env.GRENZE && !(await env.GRENZE.limit({ key: req.headers.get('CF-Connecting-IP') || '?' })).success) wirf(429, 'zu oft'); };
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/, '');
  const passt = async (hash) => { if (!token || !gleich(await sha(token), hash)) { await bremse(); wirf(401, 'Zugang'); } };
  const block = async () => {
    if (+req.headers.get('Content-Length') > MAX_BLOCK) wirf(413, 'Größe');
    const d = new Uint8Array(await req.arrayBuffer());
    if (!d.length || d.length > MAX_BLOCK) wirf(413, 'Größe');
    return d;
  };
  const json = async () => {
    const t = await req.text(); if (t.length > MAX_TEXT) wirf(413, 'Größe');
    let o; try { o = JSON.parse(t); } catch { wirf(400, 'Format'); }
    return o && typeof o === 'object' ? o : wirf(400, 'Format');
  };
  const roh = (d) => new Uint8Array(d);

  /* ---------- Schülergerät ---------- */
  if (weg[0] === 'g' && weg.length === 2 && ID.test(weg[1])) {
    const g = await frage('SELECT raum, tok, rev FROM geraet WHERE id = ?', weg[1]).first();
    if (!g) { await bremse(); wirf(410, 'beendet'); } // vom Lehrer gelöscht oder abgelaufen: das Gerät trennt sich
    await passt(g.tok);
    if (m === 'PUT') {
      const d = await block();
      await db.batch([
        frage('UPDATE geraet SET daten = ?, rev = rev + 1, geaendert = ? WHERE id = ?', d, jetzt, weg[1]),
        frage('UPDATE raum SET kontakt = ? WHERE id = ?', jetzt, g.raum)]);
      return { rev: g.rev + 1 };
    }
    if (m === 'DELETE') { await frage('DELETE FROM geraet WHERE id = ?', weg[1]).run(); return { ok: true }; }
    wirf(405, 'Methode');
  }

  /* ---------- Einladung einlösen ---------- */
  if (weg[0] === 'e' && ID.test(weg[1] || '')) {
    await bremse();
    const e = await frage('SELECT raum, geraet, tok, paket FROM einladung WHERE id = ? AND ablauf > ?', weg[1], jetzt).first();
    if (m === 'GET' && weg.length === 2) return e ? { paket: e.paket } : wirf(404, 'Code');
    if (m === 'POST' && weg[2] === 'ok') {
      if (!e) wirf(404, 'Code');
      await passt(e.tok);
      // Das Gerät bringt ein eigenes Token mit: Wer denselben Link auch geöffnet hat, kommt damit nicht an dieses Gerät
      const { tok } = await json(); if (!HASH.test(tok || '')) wirf(400, 'Format');
      // Einladung und Gerät in einem Schritt: zwei gleichzeitige Bestätigungen legen nur ein Gerät an
      const [neu] = await db.batch([
        frage('INSERT OR IGNORE INTO geraet (id, raum, tok, daten, rev, angelegt, geaendert) SELECT geraet, raum, ?, NULL, 0, ?, ? FROM einladung WHERE id = ?', tok, jetzt, jetzt, weg[1]),
        frage('DELETE FROM einladung WHERE id = ?', weg[1]),
        frage('UPDATE raum SET kontakt = ? WHERE id = ?', jetzt, e.raum)]);
      return neu.meta.changes === 1 ? { ok: true } : wirf(404, 'Code');
    }
    wirf(405, 'Methode');
  }

  /* ---------- weiteres Lehrergerät ---------- */
  if (weg[0] === 'k' && m === 'GET') {
    await bremse();
    const k = await frage('SELECT lehrer FROM kopplung WHERE code = ? AND ablauf > ?', weg[1] || '', jetzt).first();
    return k ? { id: k.lehrer } : wirf(404, 'Code');
  }

  if (weg[0] !== 'l') wirf(404, 'unbekannt');
  /* ---------- Lehrerkonto anlegen: nur mit Einrichtungs-Code und nur, solange es keines gibt ---------- */
  if (weg.length === 1) {
    if (m !== 'POST') wirf(405, 'Methode');
    await bremse();
    const { id, tok, schloss, code } = await json();
    if (!HASH.test(env.EINRICHTUNG || '') || !gleich(await sha(String(code || '')), env.EINRICHTUNG)) wirf(403, 'Einrichtungs-Code');
    if (!ID.test(id || '') || !HASH.test(tok || '') || typeof schloss !== 'string') wirf(400, 'Format');
    const r = await frage('INSERT INTO lehrer (id, tok, schloss, daten, rev, angelegt, geaendert) SELECT ?, ?, ?, NULL, 0, ?, ? WHERE NOT EXISTS (SELECT 1 FROM lehrer)', id, tok, schloss, jetzt, jetzt).run();
    return r.meta.changes === 1 ? { ok: true } : wirf(409, 'schon eingerichtet');
  }
  const id = weg[1], art = weg[2] || '', ziel = weg[3];
  if (!ID.test(id)) wirf(404, 'unbekannt');
  const l = await frage('SELECT tok, schloss, rev FROM lehrer WHERE id = ?', id).first();
  if (!l) { await bremse(); wirf(404, 'unbekannt'); }
  // Das Schloss (Hauptschlüssel, verschlossen mit Passwort bzw. Ersatzschlüssel) braucht ein Gerät vor der Anmeldung
  if (art === 'schloss' && m === 'GET') { await bremse(); return { schloss: l.schloss }; }
  await passt(l.tok);

  if (!art && m === 'GET') {
    const z = await frage('SELECT daten, rev FROM lehrer WHERE id = ?', id).first();
    return new Response(z.daten ? roh(z.daten) : null, { status: z.daten ? 200 : 204, headers: { 'X-Rev': String(z.rev) } });
  }
  if (!art && m === 'PUT') {
    const von = Number(url.searchParams.get('von')), d = await block();
    const r = await frage('UPDATE lehrer SET daten = ?, rev = rev + 1, geaendert = ? WHERE id = ? AND rev = ?', d, jetzt, id, von).run();
    return r.meta.changes === 1 ? { rev: von + 1 } : wirf(409, 'veraltet');
  }
  if (art === 'schloss' && m === 'PUT') {
    const { schloss } = await json(); if (typeof schloss !== 'string') wirf(400, 'Format');
    await frage('UPDATE lehrer SET schloss = ?, geaendert = ? WHERE id = ?', schloss, jetzt, id).run();
    return { ok: true };
  }
  if (art === 'code' && m === 'POST') {
    const code = neuerCode();
    await db.batch([frage('DELETE FROM kopplung WHERE lehrer = ? OR ablauf < ?', id, jetzt), frage('INSERT INTO kopplung (code, lehrer, ablauf) VALUES (?, ?, ?)', code, id, jetzt + KOPPLUNG)]);
    return { code, bis: jetzt + KOPPLUNG };
  }
  if (art === 'stand' && m === 'GET') {
    const [r, g, e] = await db.batch([
      frage('SELECT id, kontakt FROM raum WHERE lehrer = ?', id),
      frage('SELECT g.id, g.raum, g.rev, g.angelegt, g.geaendert FROM geraet g JOIN raum r ON r.id = g.raum WHERE r.lehrer = ? ORDER BY g.angelegt', id),
      frage('SELECT e.raum, e.ablauf FROM einladung e JOIN raum r ON r.id = e.raum WHERE r.lehrer = ? AND e.ablauf > ?', id, jetzt)]);
    return { raeume: r.results, geraete: g.results, einladungen: e.results };
  }
  if (art === 'geraet' && ID.test(ziel || '')) {
    const g = await frage('SELECT g.daten, g.rev FROM geraet g JOIN raum r ON r.id = g.raum WHERE g.id = ? AND r.lehrer = ?', ziel, id).first();
    if (!g) wirf(404, 'unbekannt');
    if (m === 'GET') return new Response(g.daten ? roh(g.daten) : null, { status: g.daten ? 200 : 204, headers: { 'X-Rev': String(g.rev) } });
    if (m === 'DELETE') { await frage('DELETE FROM geraet WHERE id = ?', ziel).run(); return { ok: true }; }
    wirf(405, 'Methode');
  }
  if (art === 'raum') {
    if (!ziel && m === 'POST') {
      const { id: raum } = await json(); if (!ID.test(raum || '')) wirf(400, 'Format');
      if ((await frage('SELECT COUNT(*) AS n FROM raum WHERE lehrer = ?', id).first()).n >= MAX_RAEUME) wirf(409, 'zu viele');
      const r = await frage('INSERT OR IGNORE INTO raum (id, lehrer, angelegt, kontakt) VALUES (?, ?, ?, ?)', raum, id, jetzt, jetzt).run();
      return r.meta.changes === 1 ? { ok: true } : wirf(409, 'vergeben');
    }
    if (!ID.test(ziel || '') || !(await frage('SELECT 1 AS da FROM raum WHERE id = ? AND lehrer = ?', ziel, id).first())) wirf(404, 'unbekannt');
    if (weg[4] === 'einladung' && m === 'POST') {
      const { id: ein, geraet, tok, paket } = await json();
      if (!ID.test(ein || '') || !ID.test(geraet || '') || !HASH.test(tok || '') || typeof paket !== 'string') wirf(400, 'Format');
      if ((await frage('SELECT COUNT(*) AS n FROM geraet WHERE raum = ?', ziel).first()).n >= MAX_GERAETE) wirf(409, 'zu viele');
      // je Schüler eine offene Einladung: eine neue macht die alte ungültig
      await db.batch([frage('DELETE FROM einladung WHERE raum = ?', ziel), frage('INSERT INTO einladung (id, raum, geraet, tok, paket, ablauf) VALUES (?, ?, ?, ?, ?, ?)', ein, ziel, geraet, tok, paket, jetzt + EINLADUNG)]);
      return { bis: jetzt + EINLADUNG };
    }
    if (weg[4] === 'einladung' && m === 'DELETE') { await frage('DELETE FROM einladung WHERE raum = ?', ziel).run(); return { ok: true }; }
    if (weg.length === 4 && m === 'DELETE') {
      await db.batch([frage('DELETE FROM geraet WHERE raum = ?', ziel), frage('DELETE FROM einladung WHERE raum = ?', ziel), frage('DELETE FROM raum WHERE id = ?', ziel)]);
      return { ok: true };
    }
  }
  wirf(404, 'unbekannt');
}

/* täglich: abgelaufene Einladungen und Codes, Geräte und Räume ohne Meldung seit einem halben Jahr */
export async function aufraeumen(db, jetzt = Date.now()) {
  const alt = jetzt - STILL;
  await db.batch([
    db.prepare('DELETE FROM einladung WHERE ablauf < ?').bind(jetzt),
    db.prepare('DELETE FROM kopplung WHERE ablauf < ?').bind(jetzt),
    db.prepare('DELETE FROM geraet WHERE geaendert < ?').bind(alt),
    db.prepare('DELETE FROM raum WHERE kontakt < ? AND id NOT IN (SELECT raum FROM geraet) AND id NOT IN (SELECT raum FROM einladung)').bind(alt)]);
}

export default {
  async fetch(req, env) {
    const herkunft = req.headers.get('Origin') || '';
    const kopf = { 'Cache-Control': 'no-store', Vary: 'Origin', 'X-Content-Type-Options': 'nosniff' };
    if (ERLAUBT.test(herkunft)) Object.assign(kopf, { 'Access-Control-Allow-Origin': herkunft, 'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE', 'Access-Control-Allow-Headers': 'Authorization,Content-Type', 'Access-Control-Expose-Headers': 'X-Rev', 'Access-Control-Max-Age': '86400' });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: kopf });
    const alsJson = (o, status) => new Response(JSON.stringify(o), { status, headers: { ...kopf, 'Content-Type': 'application/json' } });
    try {
      const a = await bearbeite(req, env, env.JETZT?.() ?? Date.now()); // JETZT nur in Tests
      if (!(a instanceof Response)) return alsJson(a, 200);
      const h = new Headers(kopf); for (const [k, v] of a.headers) h.set(k, v); h.set('Content-Type', 'application/octet-stream');
      return new Response(a.body, { status: a.status, headers: h });
    } catch (x) {
      if (x instanceof Fehler) return alsJson({ fehler: x.message }, x.status);
      return alsJson({ fehler: 'Server' }, 500);
    }
  },
  scheduled: (_, env, ctx) => ctx.waitUntil(aufraeumen(env.DB)),
};
