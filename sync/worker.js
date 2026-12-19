// Sync-Speicher der Lernplattform (Cloudflare Worker „lernplattform-sync“ + D1 „lernplattform-sync“).
// Speichert je „Raum“ (= ein Satz gekoppelter Geräte) nur einen verschlüsselten Datenblock. Entschlüsseln kann ihn
// nur, wer das Sync-Passwort kennt – der Server sieht nie Inhalte, nur Größe und Versionsnummer.
// Zugriff: Bearer-Token (aus dem Passwort abgeleitet); gespeichert ist nur dessen SHA-256.
// Kopplung: ein verbundenes Gerät holt einen 6-stelligen Code (POST /r/<raum>/code), das neue Gerät tippt ihn ein (GET /k/<code>, max. 10 Versuche je Minute und IP).
// Konflikte: PUT nur mit ?von=<rev>, sonst 409 – der Client holt dann den neuen Stand, gleicht ab und versucht es neu.
const TEIL = 1_000_000, MAX = 40_000_000;
const KOPF = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Authorization,Content-Type', 'Access-Control-Expose-Headers': 'X-Rev', 'Cache-Control': 'no-store' };
const antwort = (body, status = 200, extra = {}) => new Response(body == null ? null : typeof body === 'string' || body instanceof ArrayBuffer || body instanceof Uint8Array ? body : JSON.stringify(body), { status, headers: { ...KOPF, ...extra } });
const hex = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const ZEICHEN = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', GUELTIG = 10 * 60_000;
const neuerCode = () => { const z = crypto.getRandomValues(new Uint8Array(6)); return [...z].map((b) => ZEICHEN[b % ZEICHEN.length]).join(''); };
const gleich = (a, b) => { if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0; };

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return antwort(null, 204);
    const url = new URL(req.url);
    // Kopplungs-Code (6 Zeichen, 10 Min. gültig): verrät nur, welcher Raum gemeint ist – entschlüsseln kann man ohne Sync-Passwort nichts.
    const k = url.pathname.match(/^\/k\/([A-Z0-9]{6})$/);
    if (k && req.method === 'GET') {
      const ip = req.headers.get('CF-Connecting-IP') || '?', min = Math.floor(Date.now() / 60_000);
      await env.DB.prepare('INSERT INTO versuch (ip, minute, n) VALUES (?, ?, 1) ON CONFLICT(ip, minute) DO UPDATE SET n = n + 1').bind(ip, min).run();
      const v = await env.DB.prepare('SELECT n FROM versuch WHERE ip = ? AND minute = ?').bind(ip, min).first();
      if (v.n > 10) return antwort({ fehler: 'zu viele Versuche' }, 429);
      const e = await env.DB.prepare('SELECT raum, salz FROM kopplung WHERE code = ? AND ablauf > ?').bind(k[1], Date.now()).first();
      return e ? antwort(e) : antwort({ fehler: 'Code' }, 404);
    }
    const m = url.pathname.match(/^\/r\/([A-Za-z0-9_-]{16,64})(\/code)?$/);
    if (!m) return antwort({ fehler: 'unbekannt' }, 404);
    const id = m[1], db = env.DB;
    if (req.method === 'POST' && !m[2]) {
      const { tok } = await req.json().catch(() => ({}));
      if (!/^[0-9a-f]{64}$/.test(tok || '')) return antwort({ fehler: 'tok' }, 400);
      const r = await db.prepare("INSERT OR IGNORE INTO raum (id, tok, rev, ver, groesse, angelegt, geaendert) VALUES (?, ?, 0, '', 0, ?, ?)").bind(id, tok, Date.now(), Date.now()).run();
      return antwort({ ok: r.meta.changes === 1 }, r.meta.changes === 1 ? 201 : 409);
    }
    const raum = await db.prepare('SELECT tok, rev, ver, groesse FROM raum WHERE id = ?').bind(id).first();
    if (!raum) return antwort({ fehler: 'kein Raum' }, 404);
    const t = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/, '');
    if (!t || !gleich(await hex(t), raum.tok)) return antwort({ fehler: 'Zugang' }, 401);

    if (m[2] && req.method === 'POST') {
      const { salz } = await req.json().catch(() => ({}));
      if (!/^[A-Za-z0-9_-]{16,32}$/.test(salz || '')) return antwort({ fehler: 'salz' }, 400);
      await db.prepare('DELETE FROM kopplung WHERE ablauf < ?').bind(Date.now()).run();
      for (let i = 0; i < 5; i++) {
        const code = neuerCode(), r = await db.prepare('INSERT OR IGNORE INTO kopplung (code, raum, salz, ablauf) VALUES (?, ?, ?, ?)').bind(code, id, salz, Date.now() + GUELTIG).run();
        if (r.meta.changes === 1) return antwort({ code, gueltig: GUELTIG });
      }
      return antwort({ fehler: 'kein Code' }, 503);
    }
    if (req.method === 'GET') {
      const seit = Number(url.searchParams.get('seit') ?? -1);
      if (raum.rev === seit || !raum.ver) return antwort(null, 204, { 'X-Rev': String(raum.rev) });
      const { results } = await db.prepare('SELECT daten FROM teil WHERE raum = ? AND ver = ? ORDER BY nr').bind(id, raum.ver).all();
      const teile = results.map((x) => new Uint8Array(x.daten)), alles = new Uint8Array(teile.reduce((n, x) => n + x.length, 0));
      let o = 0; for (const x of teile) { alles.set(x, o); o += x.length; }
      return antwort(alles, 200, { 'X-Rev': String(raum.rev), 'Content-Type': 'application/octet-stream' });
    }
    if (req.method === 'PUT') {
      const von = Number(url.searchParams.get('von'));
      if (von !== raum.rev) return antwort({ rev: raum.rev }, 409, { 'X-Rev': String(raum.rev) });
      const daten = new Uint8Array(await req.arrayBuffer());
      if (!daten.length || daten.length > MAX) return antwort({ fehler: 'Größe' }, 413);
      const ver = crypto.randomUUID(), schritte = [];
      for (let i = 0, nr = 0; i < daten.length; i += TEIL, nr++) schritte.push(db.prepare('INSERT INTO teil (raum, ver, nr, daten) VALUES (?, ?, ?, ?)').bind(id, ver, nr, daten.subarray(i, i + TEIL)));
      await db.batch(schritte);
      const r = await db.prepare('UPDATE raum SET rev = rev + 1, ver = ?, groesse = ?, geaendert = ? WHERE id = ? AND rev = ?').bind(ver, daten.length, Date.now(), id, von).run();
      if (r.meta.changes !== 1) { await db.prepare('DELETE FROM teil WHERE raum = ? AND ver = ?').bind(id, ver).run(); const n = await db.prepare('SELECT rev FROM raum WHERE id = ?').bind(id).first(); return antwort({ rev: n?.rev }, 409, { 'X-Rev': String(n?.rev) }); }
      await db.prepare('DELETE FROM teil WHERE raum = ? AND ver != ?').bind(id, ver).run();
      return antwort({ rev: von + 1 }, 200, { 'X-Rev': String(von + 1) });
    }
    if (req.method === 'DELETE') {
      await db.batch([db.prepare('DELETE FROM teil WHERE raum = ?').bind(id), db.prepare('DELETE FROM raum WHERE id = ?').bind(id), db.prepare('DELETE FROM kopplung WHERE raum = ?').bind(id)]);
      return antwort({ ok: true });
    }
    return antwort({ fehler: 'Methode' }, 405);
  },
};
