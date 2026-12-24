// Verschlüsselung und Server-Zugang für „Meine Schüler“ – gebraucht vom Schülergerät (fortschritt.js) und der Lehrerseite (schueler/).
export const SERVER = 'https://lernplattform-schueler.einmoritz.workers.dev';
const RUNDEN = 600000, ZEICHEN = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // ohne I, L, O, 0, 1
const text = new TextEncoder(), klar = new TextDecoder();

export const zufall = (n) => crypto.getRandomValues(new Uint8Array(n));
export const b64u = (u) => { let t = ''; for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const vonB64u = (t) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const hex = (u) => [...u].map((b) => b.toString(16).padStart(2, '0')).join('');
export const sha = async (t) => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', text.encode(t))));
export const neueId = () => b64u(zufall(18));

/* Code mit gleich wahrscheinlichen Zeichen: 12 Zeichen ≈ 59 Bit */
export function neuerCode(n = 12) { let c = ''; while (c.length < n) for (const b of zufall(n * 2)) if (b < 248 && c.length < n) c += ZEICHEN[b % 31]; return c; }
export const codeNormal = (t) => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export const codeSchoen = (c) => c.match(/.{1,4}/g)?.join('-') || '';
export const codeGueltig = (c) => c.length === 12 && [...c].every((z) => ZEICHEN.includes(z));

async function strecken(geheim, salz) {
  const roh = await crypto.subtle.importKey('raw', text.encode(geheim), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salz, iterations: RUNDEN, hash: 'SHA-256' }, roh, 512));
}
/* Aus dem Einladungs-Code: Kennung der Einladung (für den Server) und Schlüssel des Pakets (nie an den Server) */
export async function ausCode(code) { const b = await strecken(codeNormal(code), text.encode('lernplattform-schueler|einladung|v1')); return { id: b64u(b.slice(0, 24)), schl: b64u(b.slice(32)) }; }
export const ausPasswort = async (pw, salz) => b64u((await strecken(pw.normalize('NFC'), vonB64u(salz))).slice(0, 32));

const alsSchluessel = (s, wozu) => crypto.subtle.importKey('raw', vonB64u(s), 'AES-GCM', false, [wozu]);
const strom = async (d, S) => new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
/* zweck bindet den Block an seinen Platz: ein vertauschter Block lässt sich nicht öffnen */
export async function verpacken(schl, zweck, obj) {
  const iv = zufall(12), k = await alsSchluessel(schl, 'encrypt');
  const g = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: text.encode(zweck) }, k, await strom(JSON.stringify(obj), CompressionStream)));
  const a = new Uint8Array(12 + g.length); a.set(iv); a.set(g, 12); return a;
}
export async function auspacken(schl, zweck, bytes) {
  const k = await alsSchluessel(schl, 'decrypt');
  const d = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12), additionalData: text.encode(zweck) }, k, bytes.slice(12));
  return JSON.parse(klar.decode(await strom(d, DecompressionStream)));
}

/* → { status, daten (JSON oder Uint8Array), rev }; wirft nur ohne Verbindung */
export async function ruf(methode, pfad, { tok, json, block, keepalive } = {}) {
  const r = await fetch(SERVER + pfad, { method: methode, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: !!keepalive,
    headers: { ...(tok ? { Authorization: 'Bearer ' + tok } : {}), ...(json ? { 'Content-Type': 'application/json' } : {}) }, body: json ? JSON.stringify(json) : block });
  const roh = r.headers.get('Content-Type') === 'application/octet-stream';
  return { status: r.status, ok: r.ok, rev: +r.headers.get('X-Rev') || 0, daten: r.status === 204 ? null : roh ? new Uint8Array(await r.arrayBuffer()) : await r.json().catch(() => null) };
}
