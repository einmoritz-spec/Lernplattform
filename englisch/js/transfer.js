// Auf ein anderes Gerät übertragen: Stand komprimiert in einen Link packen (QR-Code), dort zusammenführen
import qrcode from './vendor/qrcode.js';
import { unpack, cleanTransfer } from './write/eingaben.js';
import { splitDe } from './util.js';
import { keyOf } from './mistakes.js';

const P = 'lae.';
const read = (k, d) => { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { window.dispatchEvent(new CustomEvent('speicher-voll')); } };
const get = (o, k) => Object.hasOwn(o, k) ? o[k] : undefined;
// weitere Bedeutungen anhängen (wie beim Sammeln in der Wortliste), keine geht verloren
function joinDe(old, neu){
  if(!old) return neu;
  const parts = s => splitDe(String(s).toLowerCase());
  const has = parts(old);
  const more = splitDe(String(neu), ';').filter(x => !parts(x).every(y => has.includes(y)));
  return more.length ? [old, ...more].join('; ') : old;
}

const b64 = bytes => { let s = ''; for(const b of bytes) s += String.fromCharCode(b); return btoa(s); };
const b64url = bytes => b64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function pipe(bytes, stream){ return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }

// kompakte Form: Fortschritt als [best, total, done]
function payload(full){
  const p = read('progress', {}), prog = {};
  for(const k in p) prog[k] = [p[k].best || 0, p[k].total || 0, p[k].done ? 1 : 0];
  const s = read('settings', {});
  return { v: 1, p: prog, w: read('words', []).map(w => [w.en, w.de, w.source || '', ...(w.forms ? [w.forms.past, w.forms.pp] : [])]), l: read('leitner', {}), d: read('dict', {}),
    s: read('speed', {}), k: s.klasse || null, x: Object.keys(read('manual', {})), ...(full ? { m: read('mistakes', []), b: read('blitz', {}) } : {}) };
}
// Link enthält immer alles; der QR-Code nur, solange er noch gut lesbar ist
// (sonst ohne Fehlerliste und Blitz-Statistik bzw. gar nicht)
const QR_MAX = 1800;
async function encode(full){
  const bytes = await pipe(new TextEncoder().encode(JSON.stringify(payload(full))), new CompressionStream('deflate-raw'));
  return (window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname) + '#/uebertragen/' + b64url(bytes); // in der Windows-App die Website
}
export async function makeLink(){
  const link = await encode(true);
  let qrLink = link, qrFull = true;
  if(link.length > QR_MAX){ qrLink = await encode(false); qrFull = false; }
  return { link, qrFull, qr: qrLink.length <= QR_MAX ? qrSvg(qrLink) : null };
}
function qrSvg(text){
  const q = qrcode(0, 'L'); q.addData(text, 'Byte'); q.make();
  const n = q.getModuleCount(), cell = 4, m = 4 * cell, size = n * cell + 2 * m;
  let d = '';
  for(let r = 0; r < n; r++) for(let c = 0; c < n; c++) if(q.isDark(r, c)) d += `M${m + c * cell} ${m + r * cell}h${cell}v${cell}h-${cell}z`;
  return `<svg class="qr" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
export async function readLink(code){ return cleanTransfer(await unpack(code)); }
export function summary(o){ return { exercises: Object.values(o.p).filter(x => x[2]).length, words: o.w.length, mistakes: o.m ? o.m.length : null }; }

// zusammenführen: bester Stand gewinnt, nichts geht verloren
export function merge(o){
  const p = read('progress', {});
  for(const k in o.p){
    const [best, total, done] = o.p[k], cur = get(p, k) || {};
    p[k] = { best: Math.max(cur.best || 0, best), total: Math.max(cur.total || 0, total), done: !!cur.done || !!done, t: cur.t || Date.now() };
  }
  write('progress', p);
  const words = read('words', []), have = new Map(words.map(w => [String(w.en).toLowerCase(), w]));
  o.w.forEach(([en, de, source, past, pp]) => {
    const forms = past ? { forms: { past, pp } } : {};
    const w = have.get(en.toLowerCase());
    if(!w){ const neu = { en, de, source, date: '', ...forms }; words.push(neu); have.set(en.toLowerCase(), neu); }
    else { w.de = joinDe(w.de, de); if(past && !w.forms) w.forms = forms.forms; }
  });
  write('words', words);
  const l = read('leitner', {}); for(const k in o.l) l[k] = Math.max(get(l, k) || 1, o.l[k]); write('leitner', l);
  const d = read('dict', {}); for(const k in o.d) d[k] = joinDe(get(d, k), o.d[k]); write('dict', d);
  const sp = read('speed', {}); for(const k in o.s) sp[k] = Math.max(get(sp, k) || 0, o.s[k]); write('speed', sp);
  // Blitz-Statistik: Runden beider Geräte zusammen, jede nur einmal
  const b = read('blitz', {});
  for(const k in o.b){
    const runs = new Map([...(get(b, k) || []), ...o.b[k]].map(r => [`${r.t}/${r.ok}/${r.bad}`, r]));
    b[k] = [...runs.values()].sort((x, y) => x.t - y.t).slice(-200);
  }
  write('blitz', b);
  if(o.m){ const m = read('mistakes', []), key = x => keyOf(x.f, x.it), ks = new Set(m.map(key)); o.m.forEach(x => { if(!ks.has(key(x))){ m.push(x); ks.add(key(x)); } }); write('mistakes', m.slice(0, 300)); }
  if(o.x){ const x = read('manual', {}); o.x.forEach(k => x[k] = true); write('manual', x); }
  const s = read('settings', {}); if(!s.klasse && o.k){ s.klasse = o.k; write('settings', s); }
}
