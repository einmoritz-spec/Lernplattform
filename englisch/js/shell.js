// Rahmen der App: Kopfzeile, Unterleiste, Seitenleiste, Tastenkürzel, Suche, Einstellungen, Übersetzungs-Popup
import { $, $$, el, esc, icon, gradeLabel, toast, tts } from './util.js';
import { manifest, entries, load, href } from './data.js';
import { store } from './store.js';
import { translate, translateIn } from './dictionary.js';

let nav = { tab: null, area: null, entry: null };
let sideState = null;

// ------------------------------------------------------------------ Kopfzeile & Unterleiste
// Symbole der Reiter (nur auf dem Handy sichtbar, dort als Leiste unten)
const TAB_ICONS = { grammatik: 'blocks', wortschatz: 'cards', lesen: 'book', hoeren: 'speaker', schreiben: 'pen', training: 'spark' };
export function renderTabs(activeTab){
  $('#tabs').innerHTML = manifest.tabs.map(t =>
    `<a class="tab ${t.id === activeTab ? 'active' : ''}" href="#/${t.id}"><svg class="tab-ic" aria-hidden="true"><use href="#i-${TAB_ICONS[t.id] || 'book'}"/></svg><span>${esc(t.title)}</span></a>`).join('');
}
export function renderSubbar(tab, activeArea){
  const t = manifest.tabs.find(x => x.id === tab);
  const sb = $('#subbar');
  sb.classList.remove('open');
  sb.innerHTML = t ? t.areas.map(a =>
    `<a class="sub ${a.id === activeArea ? 'active' : ''}" href="#/${tab}/${a.id}">${esc(a.title)}</a>`).join('')
    // Handy: nur der aktive Unterbereich in einer Zeile, Pfeil klappt die Liste auf
    + (t.areas.length > 1 ? `<button type="button" class="sub-pick" aria-label="Unterbereiche zeigen" aria-expanded="false"><svg aria-hidden="true"><use href="#i-cdown"/></svg></button>` : '') : '';
  const pick = sb.querySelector('.sub-pick');
  const mobil = () => window.matchMedia('(max-width:560px)').matches;
  const umschalten = () => { const open = sb.classList.toggle('open'); if(pick) pick.setAttribute('aria-expanded', open); };
  if(pick) pick.addEventListener('click', umschalten);
  // Handy: Klick auf die ganze aktive Zeile klappt die Auswahl auf/zu (statt nur auf den Pfeil)
  const aktiv = sb.querySelector('.sub.active');
  if(aktiv && pick) aktiv.addEventListener('click', e => { if(mobil() && !sb.classList.contains('all')){ e.preventDefault(); umschalten(); } });
  fitSubbar();
  // Auswahl eines anderen Bereichs schließt die Liste
  sb.querySelectorAll('.sub:not(.active)').forEach(a => a.addEventListener('click', () => sb.classList.remove('open')));
}
// Handy/kleines Tablet: alle Unterbereiche sichtbar, wenn sie in höchstens zwei Zeilen passen – sonst Pfeil-Auswahl
function fitSubbar(){
  const sb = $('#subbar');
  sb.classList.remove('all');
  if(!window.matchMedia('(max-width:700px)').matches || sb.querySelectorAll('.sub').length < 2) return;
  sb.classList.add('all');
  if(sb.offsetHeight > 96) sb.classList.remove('all');
}
let fitT = 0;
window.addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(fitSubbar, 120); });
// Unterleiste kann auf schmalen Bildschirmen umbrechen: echte Höhe als --sub übernehmen
let subObs = null;
function watchSubbar(){
  if(subObs || !window.ResizeObserver) return;
  const sb = $('#subbar');
  subObs = new ResizeObserver(() => {
    const h = sb.offsetHeight;
    if(h) document.documentElement.style.setProperty('--sub', h + 'px');
  });
  subObs.observe(sb);
}
export function setNav(n){
  watchSubbar();
  nav = n;
  document.body.classList.toggle('home', !n.tab && !n.page);
  document.body.classList.toggle('no-sub', !n.tab);
  renderTabs(n.tab);
  renderSubbar(n.tab, n.area);
  $$('.tool').forEach(t => t.classList.toggle('active', !!n.page && t.getAttribute('href') === '#/' + n.page));
}

// ------------------------------------------------------------------ Seitenleiste
// Lange Titel nur bis zum Doppelpunkt; „A – B“ wird zweizeilig (B klein und grau)
function sideTitle(t){
  t = String(t).split(':')[0];
  const m = t.split(/\s[–—]\s/);
  return m.length > 1 ? `${esc(m[0])}<small style="display:block;color:var(--faint);font-size:12px">${esc(m.slice(1).join(' '))}</small>` : esc(t);
}
// items: [{key, title, grade, href, active, done, subs:[{title, href, active, done, anchor}]}]
export function renderSidebar(items){
  sideState = items;
  document.body.classList.remove('side-rail');
  const side = $('#sidebar');
  document.body.classList.toggle('has-side', !!(items && items.length));
  if(!items || !items.length){ side.innerHTML = ''; return; }
  const tick = `<svg class="done"><use href="#i-check"/></svg>`;
  const klasse = store.settings().klasse;
  side.innerHTML = items.map((it, i) => `
    <a class="side-item ${it.active ? 'active' : ''} ${klasse && it.grade > klasse ? 'later' : ''}" href="${it.href}">${sideTitle(it.title)}${
      it.done ? tick : (it.grade ? `<span class="grade">${gradeLabel(it.grade)}</span>` : '')}</a>
    ${i === 0 ? `<button class="side-collapse" title="Seitenleiste einklappen">${icon('chev')}</button>` : ''}
    ${it.active && it.subs && it.subs.length ? `<div class="side-subs">${it.subs.map(s =>
      `<a class="side-sub ${s.active ? 'active' : ''}" href="${s.href}" ${s.anchor ? `data-anchor="${s.anchor}"` : ''}>${esc(s.title)}${s.done ? '<svg class="done"><use href="#i-check"/></svg>' : ''}</a>`).join('')}</div>` : ''}`).join('');
  const first = side.querySelector('.side-item');
  if(first){ first.style.position = 'relative'; }
  side.querySelector('.side-collapse').style.top = (first.offsetTop + 4) + 'px';
  const act = side.querySelector('.side-item.active');
  const actSub = side.querySelector('.side-sub.active');
  if(actSub && side.scrollWidth > side.clientWidth + 2){
    // Handy: Abschnitte als wischbare Zeile – aktiven Abschnitt mittig zeigen
    side.scrollLeft = actSub.offsetLeft - (side.clientWidth - actSub.offsetWidth) / 2;
  } else if(act){
    const r = act.getBoundingClientRect(), s = side.getBoundingClientRect();
    if(r.top < s.top || r.bottom > s.bottom) act.scrollIntoView({ block: 'nearest' });
  }
}
// ganz schmale Leiste nur mit Symbolen (z. B. Tagesmix)
export function renderRail(items){
  sideState = null;
  const side = $('#sidebar');
  document.body.classList.add('has-side', 'side-rail');
  side.innerHTML = items.map(it => `<a class="rail-btn${it.active ? ' active' : ''}" href="${it.href}" data-tip="${esc(it.tip)}" aria-label="${esc(it.tip)}">${icon(it.icon)}${it.badge ? `<i>${it.badge}</i>` : ''}</a>`).join('');
}
export function refreshSidebar(fn){ if(sideState) renderSidebar(fn(sideState)); }

function applyCollapse(){ document.body.classList.toggle('side-collapsed', !!store.settings().sideCollapsed); }

// ------------------------------------------------------------------ Tastenkürzel
function typing(e){ const t = e.target; return t.matches && t.matches('input, textarea, select, [contenteditable]'); }
// Übergeordnete Seite für Zurück/Esc (gemeinsam/zurueck.js): Übung → Bereich → Startseite
if(window.LP_ZURUECK) LP_ZURUECK.eltern = () => {
  const [a, b, c, d] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if(!a) return '#/';
  if(manifest.tabs.some(t => t.id === a)){
    if(d) return `#/${a}/${b}/${c}`;
    if(c) return `#/${a}/${b}`;
    return '#/';
  }
  if(a === 'vokabeltest' || a === 'verbformen') return '#/wortliste';
  if(a === 'korrektur' || a === 'rueckmeldung') return '#/schreibheft';
  if(b && ['karteikarten', 'schreibheft', 'lernpfad'].includes(a)) return `#/${a}`;
  return '#/';
};
function step(list, current, dir){
  if(!list.length) return null;
  const i = list.indexOf(current);
  return list[Math.max(0, Math.min(list.length - 1, (i < 0 ? (dir > 0 ? -1 : list.length) : i) + dir))];
}
function onKey(e){
  if(e.key === 'Tab'){ haltFokus(e); return; }
  if((e.key === '<' || e.key === '>') && !typing(e) && !e.ctrlKey && !e.metaKey && !e.altKey && document.querySelector('.side-collapse')){
    e.preventDefault(); store.set('sideCollapsed', !store.settings().sideCollapsed); applyCollapse(); return;
  }
  if(e.key === 'Escape'){
    if($('.top-menu')){ closeMenu(); return; }
    if(!$('#popover').hidden){ $('#popover').hidden = true; return; }
    if(!$('#overlay').hidden){ closeOverlay(); return; }
    if(typing(e) && !window.LP_ZURUECK?.aktiv){ e.target.blur(); return; }
    if(window.LP_ZURUECK){ LP_ZURUECK.seiteZurueck(); return; }
    if(history.state && history.state.idx > 0) history.back();
    else if(location.hash && location.hash !== '#/'){
      // keine Vorgeschichte in der App: eine Ebene nach oben
      const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
      location.hash = '#/' + parts.slice(0, parts.length > 3 ? 3 : 0).join('/');
    }
    return;
  }
  if(typing(e) || e.altKey || e.metaKey) return;
  if(!$('#overlay').hidden || $('.top-menu')) return;
  const k = e.key;
  // während einer Prüfung nicht aus Versehen mit den Pfeilen wegspringen
  if(k.startsWith('Arrow') && document.querySelector('.exam-bar[data-run]')) return;
  if(e.ctrlKey && (k === 'ArrowLeft' || k === 'ArrowRight')){
    const ids = manifest.tabs.map(t => t.id);
    const next = step(ids, nav.tab, k === 'ArrowRight' ? 1 : -1);
    if(next){ e.preventDefault(); location.hash = '#/' + next; }
    return;
  }
  if(e.ctrlKey) return;
  if((k === 'ArrowLeft' || k === 'ArrowRight') && nav.tab){
    const ids = manifest.tabs.find(t => t.id === nav.tab).areas.map(a => a.id);
    const next = step(ids, nav.area, k === 'ArrowRight' ? 1 : -1);
    if(next && next !== nav.area){ e.preventDefault(); location.hash = `#/${nav.tab}/${next}`; }
    return;
  }
  if(k === 'ArrowUp' || k === 'ArrowDown'){
    // Seitenleiste oder – auf Themenseiten – die Format-Leiste unter dem Titel
    const subs = sideState && sideState.length ? $$('.side-sub') : $$('.fmt-bar .fmt');
    if(subs.length){
      const cur = subs.find(x => x.classList.contains('active')) || null;
      const next = step(subs, cur, k === 'ArrowDown' ? 1 : -1);
      if(next && next !== cur){ e.preventDefault(); next.click(); }
    }
    return;
  }
  if(k === 'h' || k === 'H'){ document.body.classList.toggle('no-head'); return; }
  if(k === '<' || k === '>'){ if(sideState){ store.set('sideCollapsed', !store.settings().sideCollapsed); applyCollapse(); } return; }
  if(k === 'f' || k === 'F'){ e.preventDefault(); openSearch(); return; }
}

// ------------------------------------------------------------------ Overlay
const FOKUS = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea';
let davor = null, antwort = null, klasseOffen = null;
function antworte(ja){ const a = antwort; antwort = null; a?.(ja); }
export function openOverlay(html){
  const o = $('#overlay');
  antworte(false);
  if(o.hidden) davor = document.activeElement;
  o.innerHTML = html; o.hidden = false;
  o.querySelector(FOKUS)?.focus({ preventScroll: true });
  return o.firstElementChild;
}
export function closeOverlay(){
  const o = $('#overlay');
  if(o.hidden) return;
  o.hidden = true; o.innerHTML = '';
  if(davor?.isConnected && davor !== document.body) davor.focus({ preventScroll: true });
  davor = null;
  antworte(false);
  // Klasse in den Einstellungen geändert: wirkt erst jetzt
  const h = klasseOffen; klasseOffen = null;
  if(h !== null && h === location.hash) klasseNeu();
}
// Tab bleibt im offenen Fenster bzw. Menü
function haltFokus(e){
  const box = !$('#overlay').hidden ? $('#overlay') : $('.top-menu');
  if(!box) return;
  const f = $$(FOKUS, box).filter(x => x.getClientRects().length);
  if(!f.length) return;
  const i = f.indexOf(document.activeElement);
  if(e.shiftKey ? i <= 0 : i < 0 || i === f.length - 1){ e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
}
// Rückfrage im Stil der App (statt confirm()): true nur bei Tipp auf „ja“
export function fragen(text, ja = 'Ja', nein = 'Abbrechen'){
  return new Promise(res => {
    const box = openOverlay(`<div class="dialog frage" role="alertdialog" aria-label="Rückfrage"><div class="dialog-body pad">
      <p>${esc(text)}</p><div class="frage-knoepfe"><button class="btn ghost" data-nein>${esc(nein)}</button><button class="btn red" data-ja>${esc(ja)}</button></div></div></div>`);
    antwort = res;
    const auf = Date.now();
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if(!b || Date.now() - auf < 350) return;
      antworte(b.hasAttribute('data-ja')); closeOverlay();
    });
  });
}

// ------------------------------------------------------------------ Klasse wählen
// Seite an die neue Klasse anpassen – aber nie, wenn dort schon etwas eingetragen oder angetippt ist
function klasseNeu(){
  const m = $('#main');
  if(m.dataset.benutzt || m.querySelector('.opt.sel, .exam-bar[data-run]') || $$('input.blank, textarea', m).some(x => x.value.trim())) return;
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
const benutzt = e => { const m = e.target.closest?.('#main'); if(m && (e.type === 'input' || e.target.closest('.card button, .opt, [draggable="true"]'))) m.dataset.benutzt = '1'; };
document.addEventListener('input', benutzt, true);
document.addEventListener('click', benutzt, true);
// „In welcher Klasse bist du?“ (Startseite und Tagesmix, solange keine gewählt ist)
export function klassenWahl(){
  const box = el(`<div class="klassenfrage"><p>In welcher Klasse bist du?</p>
    <div>${[5, 6, 7, 8, 9, 10, 11, 12].map(k => `<button type="button" data-k="${k}" aria-label="Klasse ${k}">${k}</button>`).join('')}</div></div>`);
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if(!b) return;
    store.set('klasse', +b.dataset.k); showKlasse();
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
  return box;
}

// ------------------------------------------------------------------ Suche
let index = null;
async function buildIndex(){
  // fertiger Index aus data/suche.json (wird beim Erzeugen der Daten gebaut)
  const docs = await load('suche.json');
  return docs.map(d => ({ title: d.t, where: d.w, link: '#/' + d.k, text: d.x, hay: (d.t + ' ' + d.x).toLowerCase() }));
}
function snippet(text, q){
  const i = text.toLowerCase().indexOf(q);
  if(i < 0) return '';
  const s = Math.max(0, i - 50), part = text.slice(s, i + q.length + 70);
  const j = part.toLowerCase().indexOf(q);
  return (s ? '… ' : '') + esc(part.slice(0, j)) + '<mark>' + esc(part.slice(j, j + q.length)) + '</mark>' + esc(part.slice(j + q.length)) + ' …';
}
export async function openSearch(){
  const box = openOverlay(`<div class="dialog" role="dialog" aria-label="Suche">
    <div class="dialog-head">${icon('search')}<input type="search" placeholder="Thema, Wort oder Satz suchen …" autocomplete="off"></div>
    <div class="dialog-body"><p class="empty">Durchsucht alle Themen, Übungen und Texte.</p></div></div>`);
  const input = box.querySelector('input'), body = box.querySelector('.dialog-body');
  let cur = 0, hits = [];
  input.focus();
  if(!index){ body.innerHTML = '<p class="empty">Inhalte werden geladen …</p>'; 
    try { index = await buildIndex(); } catch { body.innerHTML = '<p class="empty">Die Suche konnte nicht geladen werden. Prüfe deine Internetverbindung und öffne sie noch einmal.</p>'; return; }
    body.innerHTML = '<p class="empty">Durchsucht alle Themen, Übungen und Texte.</p>'; }
  const run = () => {
    const q = input.value.trim().toLowerCase();
    if(q.length < 2){ hits = []; body.innerHTML = '<p class="empty">Durchsucht alle Themen, Übungen und Texte.</p>'; return; }
    const terms = q.split(/\s+/);
    hits = index.filter(d => terms.every(t => d.hay.includes(t)))
      .map(d => ({ d, score: (d.title.toLowerCase().includes(q) ? 0 : 1) }))
      .sort((a, b) => a.score - b.score).slice(0, 40).map(x => x.d);
    cur = 0;
    body.innerHTML = hits.length ? hits.map((h, i) => `<a class="result-item ${i === 0 ? 'cur' : ''}" href="${h.link}">
        <b>${esc(h.title)}</b><small>${esc(h.where)}</small>${h.title.toLowerCase().includes(q) ? '' : `<span class="snip">${snippet(h.text, terms[0])}</span>`}</a>`).join('')
      : `<p class="empty">Nichts gefunden für „${esc(input.value)}“.</p>`;
  };
  input.addEventListener('input', run);
  if(input.value) run();   // schon während des Ladens getippt
  input.addEventListener('keydown', e => {
    const items = $$('.result-item', body);
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      e.preventDefault(); cur = Math.max(0, Math.min(items.length - 1, cur + (e.key === 'ArrowDown' ? 1 : -1)));
      items.forEach((x, i) => x.classList.toggle('cur', i === cur)); items[cur]?.scrollIntoView({ block: 'nearest' });
    }
    if(e.key === 'Enter' && items[cur]){ e.preventDefault(); location.hash = items[cur].getAttribute('href'); closeOverlay(); }
  });
  body.addEventListener('click', e => { if(e.target.closest('.result-item')) closeOverlay(); });
}

// ------------------------------------------------------------------ Einstellungen
// Bildschirmtastatur (gemeinsam/tastatur.js): an/aus, Aussehen, Größe, Großbuchstabe am Satzanfang, Vibration
function tastaturZeilen(){
  const T = window.Bildschirmtastatur; if(!T) return '';
  const e = T.einstellungen(), weg = e.an ? '' : ' hidden';
  const anAus = (k, on) => `<select data-tk="${k}"><option value="1"${on ? ' selected' : ''}>An</option><option value="0"${on ? '' : ' selected'}>Aus</option></select>`;
  const wahl = (k, liste) => `<select data-tk="${k}">${liste.map(([v, n]) => `<option value="${v}"${e[k] === v ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
  return `<div class="setting"><label>Bildschirmtastatur<small>Eigene Tastatur statt der Tastatur des Geräts</small></label>${anAus('an', e.an)}</div>
      <div class="setting" data-tk-mehr${weg}><label>Aussehen der Tastatur</label>${wahl('aussehen', [['hell', 'Hell'], ['navy', 'Dunkelblau']])}</div>
      <div class="setting" data-tk-mehr${weg}><label>Größe der Tastatur</label>${wahl('groesse', [['klein', 'Klein'], ['mittel', 'Mittel'], ['gross', 'Groß']])}</div>
      <div class="setting" data-tk-mehr${weg}><label>Großbuchstabe am Satzanfang<small>beim freien Schreiben</small></label>${anAus('gross', e.gross)}</div>
      ${T.kannVibrieren ? `<div class="setting" data-tk-mehr${weg}><label>Vibration beim Tippen</label>${anAus('vibration', e.vibration)}</div>` : ''}`;
}
function tastaturSchalter(box){
  box.querySelectorAll('[data-tk]').forEach(sel => sel.addEventListener('change', () => {
    const k = sel.dataset.tk, v = k === 'aussehen' || k === 'groesse' ? sel.value : sel.value === '1';
    window.Bildschirmtastatur.setze(k, v);
    if(k === 'an') box.querySelectorAll('[data-tk-mehr]').forEach(r => { r.hidden = !v; });
  }));
}
function openSettings(){
  const s = store.settings();
  const voices = tts.voices();
  const box = openOverlay(`<div class="dialog" role="dialog" aria-label="Einstellungen">
    <div class="dialog-head"><h3>Einstellungen</h3><button class="icon-btn" data-close>${icon('x')}</button></div>
    <div class="dialog-body pad">
      <div class="setting"><label>Sprache der Oberfläche<small>Menüs, Überschriften und Aufgabenstellungen – Erklärungen bleiben deutsch</small></label>
        <select data-lang data-keep-de><option value="de" ${s.lang !== 'en' ? 'selected' : ''}>Deutsch</option><option value="en" ${s.lang === 'en' ? 'selected' : ''}>English</option></select></div>
      <div class="setting"><label>Meine Klasse<small>Tagesmix und Prüfungen passen sich an, spätere Themen werden blasser</small></label>
        <select data-klasse><option value="">keine Auswahl</option>${[5, 6, 7, 8, 9, 10, 11, 12].map(k => `<option value="${k}" ${k === s.klasse ? 'selected' : ''}>Klasse ${k}</option>`).join('')}</select></div>
      <div class="setting"><label>Stimme</label>
        <select data-voice><option value="">automatisch (beste Stimme)</option>${voices.map(v => `<option value="${esc(v.name)}" ${v.name === s.voice ? 'selected' : ''}>${esc(v.name.replace(/^Microsoft /, '').replace(/ - English.*$/, ''))} · ${esc(v.lang)}${tts.isNatural(v) ? ' · natürlich' : ''}</option>`).join('')}</select></div>
      ${!voices.length ? `<p class="instruction" style="margin:-6px 0 10px;font-size:13px">Auf diesem Gerät gibt es keine englische Stimme. Vorlesen und Diktate brauchen eine – sie lässt sich in den Einstellungen des Geräts laden (Sprachausgabe, Englisch).</p>` : ''}
      ${voices.length && !tts.isNatural(voices[0]) ? `<p class="instruction" style="margin:-6px 0 10px;font-size:13px">Auf diesem Gerät gibt es nur einfache Stimmen. Natürlicher klingt es in Microsoft Edge oder mit einer „Premium“-Stimme (Mac/iPhone: Einstellungen › Bedienungshilfen › Gesprochene Inhalte › Stimmen › Englisch).</p>` : ''}
      <div class="setting"><label>Sprechtempo</label>
        <span><input type="range" min="0.6" max="1.2" step="0.05" value="${s.rate || 1}" data-rate> <button class="btn ghost small" data-test>${icon('speaker')} Test</button></span></div>
      ${tastaturZeilen()}
      <div class="setting"><label>Teilen<small>Link zu Englisch oder zur ganzen Lernplattform</small></label>
        <button class="btn ghost small" data-teilen>${icon('share')} Teilen</button></div>
      <div class="setting"><label>Daten sichern<small>Fortschritt, Wortliste und Karteikarten als Datei</small></label>
        <button class="btn ghost small" data-sichern>${icon('down')} Sichern &amp; Laden</button></div>
      <div class="setting"><label>Auf anderes Gerät<small>Stand per QR-Code oder Link übertragen</small></label>
        <button class="btn ghost small" data-transfer>${icon('up')} Übertragen</button></div>
      <div class="setting"><label>Fortschritt zurücksetzen<small>Wortliste, Karteikarten und Texte bleiben erhalten</small></label>
        <button class="btn ghost small" data-reset>${icon('trash')} Zurücksetzen</button></div>
      <div class="setting"><label>Tastenkürzel</label>
        <small style="text-align:right;color:var(--muted);line-height:1.7">←/→ Unterbereich · ↑/↓ Seitenleiste · Strg+←/→ Bereich<br>F Suche · H Kopfzeile aus/ein · &lt; Seitenleiste ein/aus · Esc zurück · Rechtsklick oder langes Drücken auf ein Wort = Übersetzung + Wortliste</small></div>
    </div></div>`);
  box.addEventListener('click', e => {
    if(e.target.closest('[data-close]')) closeOverlay();
    if(e.target.closest('[data-test]')) tts.speak('Hello! This is how I sound. Do you like my voice?');
    if(e.target.closest('[data-sichern]')){ closeOverlay(); window.LernplattformSicherung?.oeffnen({ akzent: '#ffc845', akzentText: '#1b1f27', flaeche: '#f4f2ec', nurFach: true }); }
    if(e.target.closest('[data-transfer]')) openTransfer();
    if(e.target.closest('[data-teilen]')){ closeOverlay(); window.LernplattformTeilen?.oeffnen({ akzent: '#ffc845', akzentText: '#1b1f27', flaeche: '#f4f2ec' }); }
    if(e.target.closest('[data-reset]')) fragen('Fortschritt, Häkchen, Fehlerliste, Tagesmix und Blitzrunden wirklich löschen? Wortliste, Karteikarten und Texte bleiben.', 'Löschen', 'Abbrechen')
      .then(ja => { if(ja){ store.resetProgress(); toast('Fortschritt zurückgesetzt'); window.dispatchEvent(new HashChangeEvent('hashchange')); } });
  });
  // Sprache wechseln: neu laden, damit Inhalte und Oberfläche einheitlich in der neuen Sprache kommen
  box.querySelector('[data-lang]').addEventListener('change', e => { store.set('lang', e.target.value); location.reload(); });
  box.querySelector('[data-voice]').addEventListener('change', e => { store.set('voice', e.target.value); tts.resetVoices(); });
  box.querySelector('[data-klasse]').addEventListener('change', e => { store.set('klasse', +e.target.value || null); showKlasse(); klasseOffen = location.hash; });
  box.querySelector('[data-rate]').addEventListener('change', e => store.set('rate', +e.target.value));
  tastaturSchalter(box);
}

// ------------------------------------------------------------------ Auf anderes Gerät übertragen
async function openTransfer(){
  const { makeLink } = await import('./transfer.js');
  const { link, qrFull, qr } = await makeLink();
  const box = openOverlay(`<div class="dialog transfer" role="dialog" aria-label="Übertragen">
    <div class="dialog-head"><h3>Auf anderes Gerät übertragen</h3><button class="icon-btn" data-close>${icon('x')}</button></div>
    <div class="dialog-body pad">
      ${qr ? `<div class="qr-box">${qr}</div><p class="instruction" style="text-align:center;margin:8px 0 14px">Mit der Handykamera scannen</p>` : ''}
      <div class="transfer-link"><input class="field" readonly value="${esc(link)}"><button class="btn small" data-copy>Link kopieren</button>${navigator.share ? '<button class="btn ghost small" data-share>Teilen</button>' : ''}</div>
      <p class="instruction" style="margin:12px 0 0;font-size:13px">Fortschritt, Wortliste, Karteikarten und Fehlerliste werden auf dem anderen Gerät zusammengeführt, nichts wird überschrieben.${qr && !qrFull ? ' Der QR-Code enthält alles außer Fehlerliste und Blitzrunden – die kommen nur per Link mit.' : ''}${!qr ? ' Für einen QR-Code ist der Stand zu groß – schick dir den Link.' : ''}</p>
    </div></div>`);
  box.addEventListener('click', async e => {
    if(e.target.closest('[data-close]')) closeOverlay();
    if(e.target.closest('[data-copy]')){ try { await navigator.clipboard.writeText(link); toast('Link kopiert'); } catch { box.querySelector('input').select(); } }
    if(e.target.closest('[data-share]')) navigator.share({ title: 'Englisch – Lernstand', url: link }).catch(() => {});
  });
}

// ------------------------------------------------------------------ Übersetzung per Rechtsklick
// Wort an einer Bildschirmposition finden – funktioniert in jedem Text der Seite (Übungen, Knöpfe, Tabellen …)
const WORD = /[A-Za-z’'\-]/;
const GERMAN = /[äöüßÄÖÜ]|\b(der|das|und|ist|nicht|mit|ein|eine|zu|den|dem|für|im|auf|oder|wenn|sich|auch|noch|wird|werden|sind|bei|nach|vom|zum|zur|Satz|Wörter|Lösung|Runde|Neu)\b/;
function wordAt(x, y){
  let node, off;
  if(document.caretPositionFromPoint){ const p = document.caretPositionFromPoint(x, y); if(!p) return null; node = p.offsetNode; off = p.offset; }
  else if(document.caretRangeFromPoint){ const r = document.caretRangeFromPoint(x, y); if(!r) return null; node = r.startContainer; off = r.startOffset; }
  if(!node || node.nodeType !== 3) return null;
  const el = node.parentElement;
  if(!el || el.closest('input, textarea, select, #popover, .dialog-head, #lpt-tastatur, .lpt-chip, .gloss')) return null;
  const t = node.textContent;
  let i = off, j = off;
  while(i > 0 && WORD.test(t[i - 1])) i--;
  while(j < t.length && WORD.test(t[j])) j++;
  let word = t.slice(i, j).replace(/^['’\-]+|['’\-]+$/g, '');
  if(word.length < 2 || !/[a-z]/i.test(word)) return null;
  // Ist die Stelle wirklich getroffen? (sonst liefert der Browser das nächstgelegene Wort)
  const range = document.createRange(); range.setStart(node, i); range.setEnd(node, j);
  const rect = range.getBoundingClientRect();
  if(x < rect.left - 4 || x > rect.right + 4 || y < rect.top - 4 || y > rect.bottom + 4) return null;
  return { word: word.replace(/’/g, "'"), rect, german: GERMAN.test(t), before: t.slice(Math.max(0, i - 60), i), after: t.slice(j, j + 40), node, end: j };
}

function placePopover(pop, rect){
  pop.hidden = false;
  const x = Math.min(window.scrollX + rect.left, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12);
  pop.style.left = Math.max(8, x) + 'px';
  // unten kein Platz (auch wegen der Reiterleiste am Handy): über dem Wort zeigen
  const leiste = $('#tabs').getBoundingClientRect(), unten = leiste.top > innerHeight / 2 && leiste.height ? leiste.top : innerHeight;
  const oben = rect.bottom + 6 + pop.offsetHeight > unten - 6 && rect.top - pop.offsetHeight - 6 > 0;
  pop.style.top = (window.scrollY + (oben ? rect.top - pop.offsetHeight - 6 : rect.bottom + 6)) + 'px';
}

// Übersetzung klein und grau in Klammern hinter das Wort setzen – nur in Lesetext (Aufgabenstellungen,
// Sätze, Texte), nie in Antwortfeldern, Auswahlknöpfen, Wortkärtchen oder Abfragen, wo sie die Lösung verraten würde.
// Der Text selbst bleibt unverändert: Klammer und Bedeutung kommen per CSS (::before/::after), damit Prüfungen,
// die textContent lesen, nichts merken.
const KEIN_GLOSS = 'button, label, a, [draggable="true"], [contenteditable], [data-vok-en], .opt, .tok, .chip, .sp, .seq, .mbtn, .vt-q, .fm-q, .solution, .sample, .diff, .page-head';
function glossErlaubt(hit){
  if(/^#\/(wortliste|karteikarten)/.test(location.hash)) return false;
  const el = hit.node?.parentElement;
  return !!el && el.isConnected && !!el.closest('#main') && !el.closest(KEIN_GLOSS);
}
function setGloss(hit, en, de, undo){
  if(!glossErlaubt(hit)) return;
  const { node, end } = hit;
  const kurz = String(de).split(/\s*;\s*/)[0];
  // gleiche Stelle schon übersetzt? dann nur aktualisieren
  const next = end >= node.textContent.length ? node.nextSibling : null;
  if(next?.classList?.contains('gloss')){ next.dataset.de = kurz; return; }
  const rest = end < node.textContent.length ? node.splitText(end) : null;
  const g = document.createElement('span');
  g.className = 'gloss'; g.dataset.de = kurz; g.dataset.en = en;
  // steht das Wort selbst schon in Klammern (z. B. „(play)“ als Verb-Hinweis), keine zweite Klammer
  // (das Wort kann in einem eigenen <span> stehen – darum den Text des ganzen Absatzes ansehen)
  const block = node.parentElement.closest('p, li, td, th, div') || node.parentElement;
  const r1 = document.createRange(); r1.setStart(block, 0); r1.setEnd(node, end);
  const r2 = document.createRange(); r2.setStart(node, end); r2.setEnd(block, block.childNodes.length);
  const davor = r1.toString(), danach = r2.toString();
  if(davor.lastIndexOf('(') > davor.lastIndexOf(')') && /^[^()]*\)/.test(danach)) g.classList.add('ohne-klammer');
  node.parentNode.insertBefore(g, rest || node.nextSibling);
  if(!undo) return;
  // Rückgängig-Pfeil steht hinter der Klammer, nicht darin
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'gloss-x'; b.dataset.en = en; b.setAttribute('aria-label', `„${en}“ wieder aus der Wortliste nehmen`); b.dataset.tip = 'Rückgängig';
  if(!g.classList.contains('ohne-klammer')){ g.after(b); return; }
  // Wort steht in fremder Klammer („(play · spielen)“): Pfeil hinter deren „)“
  const w = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  w.currentNode = rest || g; let t = rest || w.nextNode();
  while(t && t.textContent.indexOf(')') < 0) t = w.nextNode();
  if(!t){ g.after(b); return; }
  const k = t.textContent.indexOf(')') + 1;
  const hinten = k < t.textContent.length ? t.splitText(k) : null;
  t.parentNode.insertBefore(b, hinten || t.nextSibling);
}
function removeGloss(en){
  $$('.gloss, .gloss-x').forEach(g => { if(g.dataset.en === en){ const eltern = g.parentNode; g.remove(); eltern?.normalize(); } });
}
document.addEventListener('click', e => {
  const x = e.target.closest('.gloss-x');
  if(!x) return;
  e.preventDefault(); e.stopPropagation();
  const en = x.dataset.en;
  store.removeWord(en); removeGloss(en); $('#popover').hidden = true; toast(`„${en}“ aus der Wortliste genommen`);
}, true);

// Übersetzung zeigen und das Wort gleich in die Wortliste übernehmen
function showPopover(hit){
  const { word, rect } = hit;
  const pop = $('#popover');
  const t = translateIn(word, hit.before, hit.after) || translate(word);
  const source = document.querySelector('.page-head h1')?.textContent || document.title.replace(/ · Englisch$/, '');
  if(t){
    const res = store.addWord(t.lemma, t.de, source), added = res === true;
    setGloss(hit, t.lemma, t.de, added);
    pop.innerHTML = `<div class="en">${esc(t.lemma)}</div><div class="de">${esc(t.de)}</div>
      <div class="row"><span class="pop-note">${icon('check')} ${added ? 'in der Wortliste' : res === 'merged' ? 'Bedeutung in der Wortliste ergänzt' : 'steht schon in der Wortliste'}</span>
      ${added ? `<button class="btn ghost small" data-undo>Rückgängig</button>` : ''}<button class="btn ghost small" data-say title="Vorlesen">${icon('speaker')}</button></div>`;
    pop.onclick = e => {
      if(e.target.closest('[data-say]')) tts.speak(t.lemma);
      if(e.target.closest('[data-undo]')){ store.removeWord(t.lemma); removeGloss(t.lemma); pop.hidden = true; toast(`„${t.lemma}“ entfernt`); }
    };
  } else {
    pop.innerHTML = `<div class="en">${esc(word.toLowerCase())}</div><div style="font-size:13px;color:#c9ccd3">Noch keine Übersetzung – selbst eintragen:</div>
      <input data-de data-tastatur="de" placeholder="Deutsche Bedeutung"><div class="row"><button class="btn small" data-save>${icon('plus')} Speichern</button><button class="btn ghost small" data-say>${icon('speaker')}</button></div>`;
    pop.onclick = e => {
      if(e.target.closest('[data-say]')) tts.speak(word);
      if(e.target.closest('[data-save]')){
        const de = pop.querySelector('[data-de]').value.trim();
        if(!de) return;
        const en = word.toLowerCase();
        store.addDict(en, de); const neu = store.addWord(en, de, source) === true; setGloss(hit, en, de, neu); toast(`„${en}“ in der Wortliste`); pop.hidden = true;
      }
    };
  }
  placePopover(pop, rect);
  const inp = pop.querySelector('[data-de]');
  if(inp){ inp.focus({ preventScroll: true }); inp.addEventListener('keydown', e => { if(e.key === 'Enter') pop.querySelector('[data-save]').click(); }); }
}
// Rechtsklick / langes Drücken: nur englische Wörter; deutsche Texte behalten das normale Menü
// Wörter, die klein geschrieben auch deutsch sind – in deutschem Text nie als Englisch behandeln
const AUCH_DEUTSCH = new Set(['die', 'will', 'also', 'war', 'man', 'hat', 'bin', 'in', 'an', 'so', 'was', 'fast', 'bald', 'arm', 'rot', 'hell', 'best', 'still', 'um', 'am', 'her', 'kind', 'gift', 'rock', 'mist', 'hand', 'art', 'alt', 'bis']);
function lookupAt(x, y){
  const el = document.elementFromPoint(x, y);
  // Deutsche Vokabel in einer Vokabelübung (z. B. „(Zahn)“): das englische Wort dazu in die Wortliste
  const vok = el?.closest('[data-vok-en]');
  if(vok){
    const de = vok.dataset.vokDe || '', t = (el.closest('.w') || el).textContent.trim().toLowerCase();
    const teile = de.toLowerCase().split(/[\s,;/()]+/).filter(Boolean);
    if('vokGanz' in vok.dataset || teile.includes(t)){ showVokabel(vok.dataset.vokEn, de, (el.closest('.w') || vok).getBoundingClientRect()); return true; }
  }
  const hit = wordAt(x, y);
  if(!hit) return false;
  // In deutschem Text (Erklärungen, Aufgabenstellungen) nur englische Wörter: markierte Beispiele
  // oder klein geschriebene Wörter, die das Wörterbuch kennt und die nicht auch deutsch sind (z. B. „studying“)
  if(hit.german){
    const markiert = el && el.closest('em, mark, i, .w, code, .opt, .tok, .chip, .sig span');
    const englisch = /^[a-z]/.test(hit.word) && !AUCH_DEUTSCH.has(hit.word.toLowerCase()) && translate(hit.word);
    if(!markiert && !englisch) return false;
  }
  showPopover(hit);
  return true;
}
// Vokabel mit bekannter Bedeutung direkt übernehmen
function showVokabel(en, de, rect){
  const pop = $('#popover');
  const source = document.querySelector('.page-head h1')?.textContent || document.title.replace(/ · Englisch$/, '');
  const res = store.addWord(en, de, source), added = res === true;
  // Das englische Wort ist hier die Lösung der Aufgabe – darum nur das deutsche zeigen
  pop.innerHTML = `<div class="en">${esc(de)}</div>
    <div class="row"><span class="pop-note">${icon('check')} ${added ? 'in der Wortliste' : res === 'merged' ? 'Bedeutung in der Wortliste ergänzt' : 'steht schon in der Wortliste'}</span>
    ${added ? `<button class="btn ghost small" data-undo>Rückgängig</button>` : ''}</div>`;
  pop.onclick = e => {
    if(e.target.closest('[data-undo]')){ store.removeWord(en); pop.hidden = true; toast(`„${de}“ entfernt`); }
  };
  placePopover(pop, rect);
}

// ------------------------------------------------------------------ Menü oben rechts (alle Werkzeuge)
export function showKlasse(){
  const k = store.settings().klasse, b = $('.menu-kl');
  if(b){ b.textContent = k ? `Kl. ${k}` : ''; b.hidden = !k; }
}
const MENU = [
  { act: 'search', icon: 'search', title: 'Suchen', key: 'F' },
  { href: '#/trainer', icon: 'spark', title: 'Trainer', sub: 'immer neue Aufgaben' },
  { href: '#/wortliste', icon: 'list', title: 'Wortliste', count: () => store.words().length },
  { href: '#/karteikarten', icon: 'cards', title: 'Karteikarten' },
  { href: '#/schreibheft', icon: 'notebook', title: 'Schreibheft', count: () => { try { return JSON.parse(localStorage.getItem('lae.texts') || '[]').length; } catch { return 0; } } },
  { href: '#/statistik', icon: 'chart', title: 'Fortschritt' },
  { act: 'zettelListe', svg: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>', title: 'Notizen', count: () => window.Zettel?.anzahl() || '', neben: { act: 'zettel', tip: 'Notiz anheften', svg: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/></svg>' } },
  { dunkel: true, svg: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>', title: 'Dunkles Design' },
  { act: 'settings', icon: 'gear', title: 'Einstellungen' },
  { act: 'teilen', icon: 'share', title: 'Teilen' },
  { act: 'sichern', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/></svg>', title: 'Sichern & Laden' },
  { act: 'lehrer', svg: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.4-3.4 2.7-5.2 6-5.2s5.6 1.8 6 5.2M18 8v6M15 11h6"/></svg>', title: 'Mit Lehrer verbinden' }
];
function closeMenu(){
  const m = $('.top-menu'), drin = m?.contains(document.activeElement);
  m?.remove(); $('.tool-menu')?.setAttribute('aria-expanded', 'false');
  if(drin) $('.tool-menu')?.focus({ preventScroll: true });
}
function openMenu(){
  if($('.top-menu')){ closeMenu(); return; }
  const k = store.settings().klasse, btn = $('.tool-menu'), r = btn.getBoundingClientRect();
  const m = document.createElement('div');
  m.className = 'top-menu';
  m.innerHTML = `<div class="tm-items">${MENU.map(it => {
      const inner = `<span class="tm-ic">${it.svg || icon(it.icon)}</span><span class="tm-t">${esc(it.title)}${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</span>${it.key ? `<kbd>${it.key}</kbd>` : (it.count && it.count()) ? `<em>${it.count()}</em>` : ''}`;
      if(it.neben) return `<div class="tm-zeile"><button class="tm-item" data-act="${it.act}">${inner}</button><button class="tm-neben" data-act="${it.neben.act}" data-tip="${esc(it.neben.tip)}" aria-label="${esc(it.neben.tip)}">${it.neben.svg}</button></div>`;
      if(it.dunkel) return `<button class="tm-item" data-dunkel role="switch" aria-checked="${!!window.Dunkel?.an()}">${inner}<i class="dk-schalter"></i></button>`;
      return it.href ? `<a class="tm-item${location.hash.startsWith(it.href) ? ' on' : ''}" href="${it.href}">${inner}</a>` : `<button class="tm-item" data-act="${it.act}">${inner}</button>`;
    }).join('')}</div>
    <div class="tm-kl"><small>Meine Klasse</small><div>${[5, 6, 7, 8, 9, 10, 11, 12].map(n => `<button data-k="${n}" class="${n === k ? 'on' : ''}">${n}</button>`).join('')}</div></div>`;
  m.style.top = (r.bottom + 8) + 'px'; m.style.right = Math.max(8, document.documentElement.clientWidth - r.right) + 'px';
  m.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if(b){ store.set('klasse', store.settings().klasse === +b.dataset.k ? null : +b.dataset.k); showKlasse(); closeMenu(); klasseNeu(); return; }
    const a = e.target.closest('[data-act]');
    if(a){ closeMenu(); const w = a.dataset.act; if(w === 'zettel'){ setTimeout(() => window.Zettel?.start()); return; } if(w === 'zettelListe'){ setTimeout(() => window.Zettel?.sammlung()); return; } if(w === 'lehrer'){ window.LPMelden?.oeffnen(); return; } w === 'search' ? openSearch() : w === 'teilen' ? window.LernplattformTeilen?.oeffnen({ akzent: '#ffc845', akzentText: '#1b1f27', flaeche: '#f4f2ec' }) : w === 'sichern' ? window.LernplattformSicherung?.oeffnen({ akzent: '#ffc845', akzentText: '#1b1f27', flaeche: '#f4f2ec' }) : openSettings(); return; }
    if(e.target.closest('a')) closeMenu();
  });
  document.body.append(m);
  btn.setAttribute('aria-expanded', 'true');
  m.querySelector('.tm-item').focus({ preventScroll: true });
}

// ------------------------------------------------------------------ Start
export function initShell(){
  applyCollapse();
  window.addEventListener('hashchange', closeMenu);
  showKlasse();
  document.addEventListener('keydown', onKey);
  document.addEventListener('click', e => {
    if(e.target.closest('[data-tool="menu"]')){ openMenu(); return; }
    if(!e.target.closest('.top-menu')) closeMenu();
    if(e.target.closest('.side-collapse')){ store.set('sideCollapsed', true); applyCollapse(); }
    if(e.target.closest('#sidebar-open')){ store.set('sideCollapsed', false); applyCollapse(); }
    const a = e.target.closest('.side-sub[data-anchor]');
    if(a){ e.preventDefault(); document.getElementById(a.dataset.anchor)?.dispatchEvent(new CustomEvent('showround')); (document.getElementById(a.dataset.anchor)?.closest('.ex-group') || document.getElementById(a.dataset.anchor))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      $$('.side-sub').forEach(x => x.classList.toggle('active', x === a)); }
    if(!e.target.closest('#popover')) $('#popover').hidden = true;
  });
  $('#overlay').addEventListener('mousedown', e => { if(e.target.id === 'overlay') closeOverlay(); });
  document.addEventListener('contextmenu', e => {
    if(Date.now() - lastPress < 800){ e.preventDefault(); return; }
    if(lookupAt(e.clientX, e.clientY)){ e.preventDefault(); lastPress = Date.now(); clearTimeout(timer); }
  });
  // langes Drücken auf Touch-Geräten (iOS kennt kein contextmenu-Ereignis)
  let timer = null, start = null;
  document.addEventListener('touchstart', e => {
    if(e.touches.length !== 1) return;
    const t = e.touches[0]; start = { x: t.clientX, y: t.clientY };
    clearTimeout(timer);
    timer = setTimeout(() => { if(Date.now() - lastPress < 800) return; if(lookupAt(start.x, start.y)){ lastPress = Date.now(); window.getSelection()?.removeAllRanges(); } }, 550);
  }, { passive: true });
  document.addEventListener('touchmove', e => { const t = e.touches[0]; if(start && Math.hypot(t.clientX - start.x, t.clientY - start.y) > 10) clearTimeout(timer); }, { passive: true });
  document.addEventListener('touchcancel', () => clearTimeout(timer));
  document.addEventListener('touchend', e => { clearTimeout(timer); if(Date.now() - lastPress < 800) e.preventDefault(); });
}
let lastPress = 0;
