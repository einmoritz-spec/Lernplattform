// Text zum Korrigieren senden und Korrektur zurückschicken – alles steckt komprimiert im Link (kein Server)
import { el, esc, icon, toast } from '../util.js';
import { openOverlay, closeOverlay } from '../shell.js';

const b64url = bytes => { let s = ''; for(const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function pipe(bytes, stream){ return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }

export async function pack(o){ return b64url(await pipe(new TextEncoder().encode(JSON.stringify(o)), new CompressionStream('deflate-raw'))); }
export async function unpack(code){ return JSON.parse(new TextDecoder().decode(await pipe(unb64(code), new DecompressionStream('deflate-raw')))); }
const base = () => (window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname); // in der Windows-App die Website

// Schüler → Korrektur:  { v, id, ti (Titel), ta (Aufgabe), tx (Text), d (Zeit) }
export async function sendLink(entry){
  return base() + '#/korrektur/' + await pack({ v: 1, id: entry.id, ti: entry.title || '', ta: entry.task || '', tx: entry.text, d: Date.now() });
}
// Korrektur → Schüler:  marks als [start, ende, art, besser, kommentar, regel]
export async function feedbackLink(o){
  return base() + '#/rueckmeldung/' + await pack({ v: 1, id: o.id, ti: o.title, ta: o.task, tx: o.text, m: o.marks.map(m => [m.s, m.e, m.c, m.fix || '', m.note || '', m.r || '']), c: o.comment || '', d: Date.now() });
}

// Link teilen: auf dem Handy über das Teilen-Menü, sonst Fenster mit Link zum Kopieren
export async function shareLink(url, title){
  if(navigator.share && matchMedia('(pointer:coarse)').matches){
    try { await navigator.share({ title, url }); return; } catch(e){ if(e.name === 'AbortError') return; }
  }
  const d = openOverlay(`<div class="dialog share-dialog"><div class="dialog-head"><h3>${esc(title)}</h3><button class="icon-btn plain" data-x aria-label="Schließen">${icon('x')}</button></div>
    <div class="dialog-body pad"><div class="transfer-link"><input readonly value="${esc(url)}"><button class="btn" data-copy>${icon('cards')} Kopieren</button></div></div></div>`);
  const inp = d.querySelector('input');
  d.addEventListener('click', async e => {
    if(e.target.closest('[data-x]')) closeOverlay();
    if(e.target.closest('[data-copy]')){
      try { await navigator.clipboard.writeText(url); } catch { inp.select(); document.execCommand('copy'); }
      toast('Link kopiert'); closeOverlay();
    }
  });
  document.getElementById('overlay').addEventListener('click', e => { if(e.target.id === 'overlay') closeOverlay(); }, { once: true });
  inp.select();
}
