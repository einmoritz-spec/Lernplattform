// Schlüsselbund der Lehrerseite: Namen, Raumschlüssel und Stunden. Liegt verschlüsselt auf dem Server, offen nur im Arbeitsspeicher.
// Ein zufälliger Hauptschlüssel m öffnet alles; er selbst liegt zweimal verschlossen im „Schloss“: mit dem Passwort und mit dem Ersatzschlüssel.
// Aus dem Ersatzschlüssel (24 Zeichen) folgt auch die Kennung des Kontos: Er allein genügt auf einem neuen Gerät.
import { ausCode, ausPasswort, auspacken, b64u, codeNormal, neueId, neuerCode, ruf, sha, verpacken, vonB64u, zufall } from '../../gemeinsam/fortschritt-kern.js';

const K = 'lernplattform:melden-lehrer';
export const kennung = () => { try { return localStorage.getItem(K) || ''; } catch { return ''; } };
const merken = (id) => { try { localStorage.setItem(K, id); } catch { /* dann beim nächsten Mal wieder mit Code */ } };
export const vergessen = () => { try { localStorage.removeItem(K); } catch { /* egal */ } };
export class Meldung extends Error { }
const nein = (t) => { throw new Meldung(t); };
export const MIN_PW = 10;

let S = null; // { id, m, tok, enc, bund, rev }
export const offen = () => !!S;
export const bund = () => S.bund;
export const sperren = () => { S = null; bloecke.clear(); };

async function gerufen(...a) {
  let r; try { r = await ruf(...a); } catch { nein(navigator.onLine ? 'Der Server ist gerade nicht erreichbar.' : 'Keine Internetverbindung.'); }
  if (r.status === 429) nein('Zu viele Versuche. Bitte eine Minute warten.');
  if (r.status >= 500) nein('Der Server antwortet gerade nicht. Bitte später noch einmal.');
  return r;
}
async function schluesselAus(m) { // Token für den Server und Schlüssel des Bunds: aus dem einen folgt der andere nicht
  const roh = await crypto.subtle.importKey('raw', vonB64u(m), 'HKDF', false, ['deriveBits']);
  const teil = async (info) => b64u(new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(), info: new TextEncoder().encode(info) }, roh, 256)));
  return { tok: await teil('zugang'), enc: await teil('bund') };
}
const mitPasswort = async (id, m, pw) => { const salz = b64u(zufall(16)); return { salz, p: b64u(await verpacken(await ausPasswort(pw, salz), 'schloss:p:' + id, { m })) }; };

/* Konto einrichten → Ersatzschlüssel (nur jetzt sichtbar). Geht eine Antwort verloren, macht der nächste Versuch mit demselben Konto weiter */
let versuch = null;
export async function einrichten(code, name, pw) {
  if (!versuch) { const ersatz = neuerCode(24), m = b64u(zufall(32)); versuch = { ersatz, m, ...(await ausCode(ersatz)), s: await schluesselAus(m) }; }
  const { ersatz, id, schl, m, s } = versuch;
  const schloss = { v: 1, ...(await mitPasswort(id, m, pw)), e: b64u(await verpacken(schl, 'schloss:e:' + id, { m })) };
  const r = await gerufen('POST', '/l', { json: { id, tok: await sha(s.tok), schloss: JSON.stringify(schloss), code: codeNormal(code) } });
  if (r.status === 403) nein('Der Einrichtungs-Code stimmt nicht.');
  const meins = r.status === 409 && (await gerufen('GET', '/l/' + id, { tok: s.tok })).ok;
  if (r.status === 409 && !meins) nein('„Meine Schüler“ ist schon eingerichtet. Verbinde dieses Gerät mit einem Code oder dem Ersatzschlüssel.');
  if (!r.ok && !meins) nein('Einrichten hat nicht geklappt.');
  S = { id, m, ...s, bund: { v: 1, name, s: [] }, rev: 0 }; merken(id);
  if (meins) await passwort(pw);
  // Das Konto steht: Der Ersatzschlüssel muss jetzt gezeigt werden, auch wenn nur der Name nicht ankam
  for (let i = 0; i < 3; i++) try { await aendern((b) => { b.name = name; }); break; } catch { /* Name lässt sich in den Einstellungen nachtragen */ }
  versuch = null; return ersatz;
}
async function schlossHolen(id) { const r = await gerufen('GET', `/l/${id}/schloss`); if (r.status === 404) nein('Dieses Konto gibt es nicht.'); if (!r.ok) nein('Anmelden hat nicht geklappt.'); return JSON.parse(r.daten.schloss); }
async function auf(id, m) { const s = { id, m, ...(await schluesselAus(m)) }; Object.assign(s, await laden(s)); S = s; merken(id); }
export async function oeffnen(pw, id = kennung()) {
  const s = await schlossHolen(id); let o;
  try { o = await auspacken(await ausPasswort(pw, s.salz), 'schloss:p:' + id, vonB64u(s.p)); } catch { nein('Das Passwort stimmt nicht.'); }
  await auf(id, o.m);
}
export async function mitErsatz(ersatz, pwNeu) {
  if (codeNormal(ersatz).length !== 24) nein('Der Ersatzschlüssel hat 24 Zeichen.');
  const { id, schl } = await ausCode(ersatz), s = await schlossHolen(id).catch((x) => nein(x.message === 'Dieses Konto gibt es nicht.' ? 'Der Ersatzschlüssel stimmt nicht.' : x.message));
  let o; try { o = await auspacken(schl, 'schloss:e:' + id, vonB64u(s.e)); } catch { nein('Der Ersatzschlüssel stimmt nicht.'); }
  await auf(id, o.m); await passwort(pwNeu);
}
export async function passwort(pw) {
  const alt = await schlossHolen(S.id), r = await gerufen('PUT', `/l/${S.id}/schloss`, { tok: S.tok, json: { schloss: JSON.stringify({ ...alt, ...(await mitPasswort(S.id, S.m, pw)) }) } });
  if (!r.ok) nein('Das Passwort konnte nicht geändert werden.');
}
export async function kontoZuCode(code) { const r = await gerufen('GET', '/k/' + encodeURIComponent(codeNormal(code))); return r.ok ? r.daten.id : nein('Der Code stimmt nicht oder ist abgelaufen.'); }
export async function kopplung() { const r = await gerufen('POST', `/l/${S.id}/code`, { tok: S.tok }); return r.ok ? r.daten : nein('Der Code konnte nicht erzeugt werden.'); }

async function laden(s) {
  const r = await gerufen('GET', '/l/' + s.id, { tok: s.tok }); if (!r.ok) nein('Anmelden hat nicht geklappt.');
  return { bund: r.daten ? await auspacken(s.enc, 'l:' + s.id, r.daten) : { v: 1, name: '', s: [] }, rev: r.rev };
}
async function schreiben() {
  const r = await gerufen('PUT', `/l/${S.id}?von=${S.rev}`, { tok: S.tok, block: await verpacken(S.enc, 'l:' + S.id, S.bund) });
  if (r.status === 409) return false;
  if (!r.ok) nein('Speichern hat nicht geklappt.'); S.rev = r.daten.rev; return true;
}
/* Änderung am frischen Stand ausführen, damit zwei Lehrergeräte sich nicht überschreiben */
export async function aendern(fn) {
  for (let i = 0; i < 4; i++) { Object.assign(S, await laden(S)); fn(S.bund); if (await schreiben()) return; }
  nein('Speichern hat nicht geklappt. Bitte noch einmal versuchen.');
}

/* ---------- Schüler ---------- */
export async function neuerSchueler({ name, klasse, faecher }) {
  const raum = neueId(), schl = b64u(zufall(32));
  const r = await gerufen('POST', `/l/${S.id}/raum`, { tok: S.tok, json: { id: raum } }); if (!r.ok) nein('Anlegen hat nicht geklappt.');
  // erst wenn der Name im Bund steht, gibt es den Schüler; sonst den leeren Raum wieder entfernen
  try { await aendern((b) => { b.s.push({ id: raum, schl, name, klasse, faecher, stunden: [], seit: Date.now() }); }); } catch (x) { await ruf('DELETE', `/l/${S.id}/raum/${raum}`, { tok: S.tok }).catch(() => { }); throw x; }
  return raum;
}
export async function einladen(raum) {
  const k = S.bund.s.find((x) => x.id === raum), code = neuerCode(12), e = await ausCode(code), geraet = neueId(), tok = neueId();
  const paket = b64u(await verpacken(e.schl, 'e:' + e.id, { geraet, tok, schl: k.schl, von: S.bund.name, faecher: k.faecher }));
  const los = async () => gerufen('POST', `/l/${S.id}/raum/${raum}/einladung`, { tok: S.tok, json: { id: e.id, geraet, tok: await sha(tok), paket } });
  let r = await los();
  // nach einem halben Jahr Ruhe hat der Server den Raum gelöscht: neu anlegen, Name und Stunden stehen im Bund
  if (r.status === 404) { await gerufen('POST', `/l/${S.id}/raum`, { tok: S.tok, json: { id: raum } }); r = await los(); }
  if (r.status === 409) nein('Es sind schon acht Geräte verbunden. Entferne zuerst eines.');
  return r.ok ? { code, bis: r.daten.bis } : nein('Die Einladung konnte nicht erstellt werden.');
}
export async function schuelerLoeschen(raum) {
  const r = await gerufen('DELETE', `/l/${S.id}/raum/${raum}`, { tok: S.tok }); if (!r.ok && r.status !== 404) nein('Löschen hat nicht geklappt.'); // 404: schon abgelaufen
  await aendern((b) => { b.s = b.s.filter((x) => x.id !== raum); });
}
export async function geraetLoeschen(id) { const r = await gerufen('DELETE', `/l/${S.id}/geraet/${id}`, { tok: S.tok }); if (!r.ok && r.status !== 404) nein('Entfernen hat nicht geklappt.'); bloecke.delete(id); }

/* Meldungen aller Schüler; schon geladene Blöcke werden nicht noch einmal geholt */
const bloecke = new Map();
export async function meldungen() {
  const [r, neu] = await Promise.all([gerufen('GET', `/l/${S.id}/stand`, { tok: S.tok }), laden(S)]); if (!r.ok) nein('Laden hat nicht geklappt.');
  Object.assign(S, neu);
  const { geraete, einladungen } = r.daten, erg = new Map(S.bund.s.map((s) => [s.id, { geraete: [], bloecke: [], einladung: einladungen.find((e) => e.raum === s.id)?.ablauf || 0, kaputt: 0 }]));
  const los = geraete.filter((g) => erg.has(g.raum));
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let g; (g = los.shift());) {
      const z = erg.get(g.raum); z.geraete.push(g); if (!g.rev) continue;
      let b = bloecke.get(g.id);
      if (b?.rev !== g.rev) {
        const d = await gerufen('GET', `/l/${S.id}/geraet/${g.id}`, { tok: S.tok }); if (!d.ok || !d.daten) continue; // inzwischen getrennt
       
        try { b = { rev: d.rev, d: await auspacken(S.bund.s.find((s) => s.id === g.raum).schl, 'g:' + g.id, d.daten) }; bloecke.set(g.id, b); } catch { z.kaputt++; continue; }
      }
      z.bloecke.push(b.d);
    }
  }));
  return erg;
}
