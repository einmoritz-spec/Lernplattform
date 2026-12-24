// Text zum Korrigieren senden und Korrektur zurückschicken – alles steckt komprimiert im Link (kein Server)
import { el, esc, icon, toast } from '../util.js';
import { openOverlay, closeOverlay } from '../shell.js';
import { store } from '../store.js';
import { unpack } from './eingaben.js';
export { unpack };

const b64url = bytes => { let s = ''; for(const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
async function pipe(bytes, stream){ return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }

export async function pack(o){ return b64url(await pipe(new TextEncoder().encode(JSON.stringify(o)), new CompressionStream('deflate-raw'))); }
const base = () => (window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname); // in der Windows-App die Website

// Schüler → Korrektur:  { v, id, ti (Titel), ta (Aufgabe), tx (Text), n (Name, freiwillig), d (Zeit) }
export async function sendLink(entry, name){
  return base() + '#/korrektur/' + await pack({ v: 1, id: entry.id, ti: entry.title || '', ta: entry.task || '', tx: entry.text, ...(name ? { n: name } : {}), d: Date.now() });
}

const NOPACK = 'Der Link konnte nicht erstellt werden. Bitte aktualisiere deinen Browser.';
const head = title => `<div class="dialog-head"><h3>${esc(title)}</h3><button class="icon-btn plain" data-x aria-label="Schließen">${icon('x')}</button></div>`;
function dialog(html){
  const d = openOverlay(`<div class="dialog share-dialog">${html}</div>`);
  d.addEventListener('click', e => { if(e.target.closest('[data-x]')) closeOverlay(); });
  document.getElementById('overlay').addEventListener('click', e => { if(e.target.id === 'overlay') closeOverlay(); }, { once: true });
  return d;
}

// „Senden“: vorher freiwillig den Namen eintragen (wird für das nächste Mal gemerkt)
export function sendDialog(entry){
  const d = dialog(`${head('Text senden')}
    <form class="dialog-body pad"><p class="share-info">Schick den Link deiner Lehrkraft. Die Korrektur kommt als Link zurück – öffne ihn auf diesem Gerät.</p>
      <label class="share-name">Dein Name (freiwillig)<input class="field" data-name data-tastatur="de" maxlength="40" autocomplete="off" value="${esc(store.settings().name || '')}"></label>
      <button class="btn" type="submit">${icon('send')} Link erstellen</button></form>`);
  d.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    const name = d.querySelector('[data-name]').value.trim().slice(0, 40);
    if(name !== (store.settings().name || '')) store.set('name', name);
    let url; try { url = await sendLink(entry, name); } catch { toast(NOPACK); return; }
    closeOverlay();
    shareLink(url, 'Text senden', 'Schick diesen Link deiner Lehrkraft.');
  });
}
// Korrektur → Schüler:  marks als [start, ende, art, besser, kommentar, regel]
export async function feedbackLink(o){
  return base() + '#/rueckmeldung/' + await pack({ v: 1, id: o.id, ti: o.title, ta: o.task, tx: o.text, m: o.marks.map(m => [m.s, m.e, m.c, m.fix || '', m.note || '', m.r || '']), c: o.comment || '', d: Date.now() });
}

// Link teilen: auf dem Handy über das Teilen-Menü, sonst Fenster mit Link zum Kopieren
export async function shareLink(url, title, info){
  if(navigator.share && matchMedia('(pointer:coarse)').matches){
    try { await navigator.share({ title, url }); return; } catch(e){ if(e.name === 'AbortError') return; }
  }
  const d = dialog(`${head(title)}
    <div class="dialog-body pad">${info ? `<p class="share-info">${esc(info)}</p>` : ''}<div class="transfer-link"><input readonly value="${esc(url)}"><button class="btn" data-copy>${icon('cards')} Kopieren</button></div></div>`);
  const inp = d.querySelector('input');
  d.addEventListener('click', async e => {
    if(e.target.closest('[data-copy]')){
      try { await navigator.clipboard.writeText(url); } catch { inp.select(); document.execCommand('copy'); }
      toast('Link kopiert'); closeOverlay();
    }
  });
  inp.select();
}
