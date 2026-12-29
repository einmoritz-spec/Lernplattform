// Gemeinsame App für Physik, Biologie und Chemie. Aufruf im Fach: starte(fach). Aufbau von fach: ../ANLEITUNG.md
import { $, $$, txt, esc, icon, setzeFachText, flash, mische } from './kern.js';
import { Speicher, GUT, tagNr } from './speicher.js';
import { ARTEN } from './arten.js';
import { teilHtml, belebe, versuchHtml, module } from './teile.js';
import { STUFEN, ziehe, aufgabeZeigen, runde, auswertung } from './uebung.js';
import { blattSeite } from './blatt.js';
import { arbeitSeite } from './arbeit.js';

let F, S, arten, ansicht, aufraeumen = null, lauf = 0;
const themen = () => F.themen, thema = (id) => F.themen.find((t) => t.id === id);
const bereich = (t) => F.bereiche.find((b) => b.id === t.bereich);
const stufe = (id) => F.stufen.find((s) => s.id === id);
const meineStufe = () => F.stufen.find((s) => s.klassen.includes(S.klasse)) || F.stufen[0];
const farbe = (t) => bereich(t)?.farbe || F.farbe;
const vorrat = {};
const lade = async (t) => (vorrat[t.id] ||= (await t.laden()).default);
const themenDer = (s) => F.stufen.find((x) => x.id === s) && F.bereiche.map((b) => ({ b, l: F.themen.filter((t) => t.stufe === s && t.bereich === b.id) })).filter((x) => x.l.length);
const WZ = () => F.werkzeugeTitel || 'Werkzeuge';
const ea = (t) => (t.ea ? '<em class="ea" title="erhöhtes Anforderungsniveau">eA</em>' : '');

/* ---------- Kopf ---------- */
function kopf(r) {
  const da = F.stufen.filter((s) => F.themen.some((t) => t.stufe === s.id));
  $('#reiter').innerHTML = da.map((s) => `<a href="#/k/${s.id}" class="${s.id === r.stufe ? 'aktiv' : ''}"${s.id === r.stufe ? ' aria-current="page"' : ''}><span class="kl-wort">Klasse&nbsp;</span>${esc(s.titel)}</a>`).join('') + (F.werkzeuge?.length ? `<a href="#/werkzeuge" class="${r.seite.startsWith('werkzeug') ? 'aktiv' : ''}"><span class="wz-lang">${WZ()}</span>${icon('werkzeug', 'wz-kurz')}</a>` : '');
  $('#kopf').classList.toggle('durchsichtig', r.seite === 'start');
  $('#klasseNr').textContent = S.klasse;
}

/* ---------- Startseite ---------- */
function themaKarte(t) {
  const n = S.stand(t.id);
  return `<a class="thema-karte2${t.bild ? ' mit-bild' : ''}" href="#/t/${t.id}" style="--farbe:${farbe(t)}">${t.bild ? `<img class="tk-bild" src="${esc(t.bild)}" alt="" width="60" height="60" loading="lazy" decoding="async">` : ''}<span class="tk-titel">${txt(t.titel)}${ea(t)}</span><span class="tk-text">${txt(t.inhalte)}</span>${n ? `<span class="tk-stand">${icon('ok')}${n} ${n === 1 ? 'Runde' : 'Runden'} geschafft</span>` : ''}</a>`;
}
const gruppen = (s) => themenDer(s).map(({ b, l }) => `<section class="gruppe" style="--farbe:${b.farbe || F.farbe}"><h2>${txt(b.titel)}</h2><div class="themen-raster">${l.map(themaKarte).join('')}</div></section>`).join('');

function start() {
  const st = meineStufe(), f = S.faellig().map(([t, u, s]) => ({ t: thema(t), u, s })).filter((x) => x.t), letzt = S.zuletzt && thema(S.zuletzt), erst = F.themen.find((t) => t.stufe === st.id);
  const held = f.length ? { href: `#/ueben/${f[0].t.id}/${f[0].u}/${f[0].s}`, art: 'Wiederholung fällig', t: f[0].t.titel, i: f.length > 1 ? `und ${f.length - 1} weitere` : STUFEN[f[0].s], k: 'Jetzt üben' }
    : letzt ? { href: `#/t/${letzt.id}/ueben`, art: 'Weitermachen', t: letzt.titel, i: letzt.inhalte, k: 'Weiter üben' }
      : erst && { href: `#/t/${erst.id}`, art: 'Los geht’s', t: erst.titel, i: erst.inhalte, k: 'Thema öffnen' };
  const wo = S.woche(), sum = wo.reduce((a, t) => a + (t.w || 0), 0), kl = (w) => (w == null ? 'zukunft' : !w ? 'leer' : w < 5 ? 'w1' : w < 12 ? 'w2' : 'w3');
  ansicht.innerHTML = `<div class="start"><div class="start-kopf"><div><p>${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p><h1>Heute dran</h1></div><button type="button" class="start-suche" data-suche>${icon('suche')}<span>Thema suchen</span><kbd>F</kbd></button></div>
    <section class="start-raster">${held ? `<a class="held-karte" href="${held.href}"><span class="hk-art">${held.art}</span><h2>${txt(held.t)}</h2><p>${txt(held.i)}</p><span class="hk-knopf">${held.k}${icon('pfeil')}</span></a>` : ''}
      <a class="woche-karte" href="#/lernstand"><span class="hk-art">Diese Woche</span><span class="wk-tage">${wo.map((t) => `<span class="${kl(t.w)}${t.heute ? ' heute' : ''}"><i></i>${t.n}</span>`).join('')}</span><b>${sum ? `${sum} ${sum === 1 ? 'Aufgabe' : 'Aufgaben'}` : 'Noch nichts geübt'}</b><span class="wk-link">Lernstand ansehen →</span></a></section>
    <a class="fit" href="#/fit">${icon('misch')}<span><b>Fit bleiben</b><small>8 gemischte Aufgaben aus Klasse ${esc(st.titel)}</small></span>${icon('pfeil')}</a>
    <div class="mehr-raster">${[['#/arbeit', 'arbeit', 'Probearbeit', 'Mit Uhr, Punkten und Note'], ...(F.simulationen ? [['#/simulationen', 'regler', 'Simulationen', F.simulationen.text]] : []), ...(F.werkzeuge?.length ? [['#/werkzeuge', 'versuch', WZ(), F.werkzeugeText || F.werkzeuge.slice(0, 3).map((w) => w.titel).join(', ')]] : [])].map(([h, ic, n, x]) => `<a href="${h}">${icon(ic)}<span><b>${txt(n)}</b><small>${txt(x)}</small></span></a>`).join('')}</div>
    <h2 class="start-h">Klasse ${esc(st.titel)}</h2>${gruppen(st.id)}
    ${F.themen.some((t) => t.stufe !== st.id) ? '<h2 class="start-h">Andere Klassen</h2>' : ''}<div class="klassen-raster">${F.stufen.filter((s) => s !== st).map((s) => { const n = F.themen.filter((t) => t.stufe === s.id).length; return n ? `<a href="#/k/${s.id}"><b>Klasse ${esc(s.titel)}</b><span>${n} ${n === 1 ? 'Thema' : 'Themen'}</span></a>` : ''; }).join('')}</div></div>`;
}
function stufenSeite(id) { ansicht.innerHTML = `<div class="seite"><h1 class="gross">Klasse ${esc(stufe(id).titel)}</h1>${gruppen(id)}</div>`; }

/* ---------- Thema ---------- */
const TEILE = [['', 'Erklärung', 'buch'], ['versuche', 'Versuche', 'versuch'], ['ueben', 'Üben', 'stift'], ['merken', 'Merken', 'merken']];
async function themaSeite(id, teil, nr) {
  const t = thema(id), I = await lade(t); if (nr !== lauf) return;
  const hat = { '': I.abschnitte?.length, versuche: I.versuche?.length, ueben: I.uebungen?.length, merken: I.merken?.length };
  if (!hat[teil]) teil = '';
  const gl = F.themen.filter((x) => x.stufe === t.stufe), geordnet = themenDer(t.stufe).flatMap((x) => x.l), i = geordnet.indexOf(t), vor = geordnet[i - 1], nach = geordnet[i + 1];
  let inhalt = '', teile = [];
  if (teil === '') {
    inhalt = `<div class="th-spalten"><div class="th-text">${I.einstieg ? `<p class="th-einstieg">${txt(I.einstieg)}</p>` : ''}${I.abschnitte.map((a, j) => `<section class="karte-weiss" id="a${j}"><h2>${txt(a.titel)}</h2>${a.teile.map(teilHtml).join('')}</section>`).join('')}
      ${hat.ueben ? `<a class="fit th-los" href="#/t/${id}/ueben">${icon('stift')}<span><b>Jetzt üben</b><small>${I.uebungen.map((u) => txt(u.titel)).join(', ')}</small></span>${icon('pfeil')}</a>` : ''}${laborLinks(id)}
      ${I.quellen?.length ? `<p class="th-quellen">Quellen: ${I.quellen.map((q) => (q.url ? `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.titel)}</a>` : esc(q.titel))).join('; ')}</p>` : ''}</div>
      <nav class="th-inhalt" aria-label="Abschnitte"><b>Auf dieser Seite</b>${I.abschnitte.map((a, j) => `<button type="button" data-ab="${j}">${txt(a.titel)}</button>`).join('')}</nav></div>`;
    teile = I.abschnitte.flatMap((a) => a.teile);
  } else if (teil === 'versuche') { inhalt = `<div class="th-text">${I.versuche.map(versuchHtml).join('')}</div>`; teile = I.versuche.flatMap((v) => [...(v.teile || []), ...[v.auswertung || []].flat()]); }
  else if (teil === 'ueben') inhalt = `<div class="uebungen">${I.uebungen.map((u) => `<div class="uebung-karte"><div><b>${txt(u.titel)}</b><span>${txt(u.text || '')}</span></div><div class="stufen">${Object.entries(STUFEN).filter(([s]) => u[s]?.length).map(([s, n]) => `<a href="#/ueben/${id}/${u.id}/${s}">${S.geschafft(id, u.id, s) ? icon('ok') : ''}${n}</a>`).join('')}</div></div>`).join('')}</div>
      <a class="blatt-link" href="#/blatt/${id}">${icon('drucken')}<span><b>Arbeitsblatt drucken</b><small>Aufgaben zusammenstellen, mit Lösungen</small></span>${icon('pfeil')}</a>`;
  else { inhalt = `<div class="merk-raster">${I.merken.map((m) => `<article class="karte-weiss merk"><h2>${txt(m.titel)}</h2>${(m.teile || [m.text]).map(teilHtml).join('')}</article>`).join('')}</div>`; teile = I.merken.flatMap((m) => m.teile || []); }
  ansicht.innerHTML = `<div class="seite thema"><a class="zurueck" href="#/k/${t.stufe}">${icon('zurueck')}Klasse ${esc(stufe(t.stufe).titel)} · ${txt(bereich(t).titel)}</a><h1 class="gross">${txt(t.titel)}${ea(t)}</h1><p class="th-unter">${txt(t.inhalte)}</p>
    <nav class="th-reiter" aria-label="Bereiche des Themas">${TEILE.filter(([k]) => hat[k]).map(([k, n, ic]) => `<a href="#/t/${id}${k ? '/' + k : ''}" class="${k === teil ? 'aktiv' : ''}"${k === teil ? ' aria-current="page"' : ''}>${icon(ic)}${n}</a>`).join('')}</nav>${inhalt}
    ${gl.length > 1 ? `<nav class="th-weiter" aria-label="Nachbarthemen">${vor ? `<a href="#/t/${vor.id}">${icon('zurueck')}<span><small>Davor</small>${txt(vor.titel)}</span></a>` : '<i></i>'}${nach ? `<a href="#/t/${nach.id}"><span><small>Danach</small>${txt(nach.titel)}</span>${icon('pfeil')}</a>` : ''}</nav>` : ''}</div>`;
  $$('[data-ab]').forEach((k) => { k.onclick = () => $(`#a${k.dataset.ab}`).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  aufraeumen = belebe(ansicht, teile, F, (el, q) => aufgabeZeigen(el, q.aufgabe || q, arten, { klein: true, kopf: `<p class="ue-von">${q.titel || 'Kurz überlegt'}</p>` }));
}

/* ---------- Üben ---------- */
const leiste = (zurueck, oben, titel, rechts = '') => `<header class="ue-leiste"><a class="ue-zurueck" href="${zurueck}" aria-label="Zurück">${icon('zurueck')}</a><div><small>${oben}</small><b>${titel}</b></div>${rechts}</header>`;
async function uebenSeite(id, uid, st, nr) {
  const t = thema(id), I = await lade(t); if (nr !== lauf) return;
  const u = I.uebungen.find((x) => x.id === uid); if (!u) { location.replace(`#/t/${id}/ueben`); return; }
  if (!u[st]?.length) st = Object.keys(STUFEN).find((s) => u[s]?.length);
  ansicht.innerHTML = `<div class="ueben" style="--farbe:${farbe(t)}">${leiste(`#/t/${id}/ueben`, txt(t.titel), txt(u.titel), `<div class="stufen">${Object.entries(STUFEN).filter(([s]) => u[s]?.length).map(([s, n]) => `<a href="#/ueben/${id}/${uid}/${s}" class="${s === st ? 'aktiv' : ''}">${n}</a>`).join('')}</div>`)}<div class="ue-raum"></div></div>`;
  const el = $('.ue-raum');
  runde(el, ziehe(u[st]).map((a) => ({ a })), arten, { aufgabeFertig: () => S.aufgabe(), ende: (p, erg) => {
    S.runde(`${id}/${uid}/${st}`, p);
    const folge = { leicht: 'mittel', mittel: 'schwer' }[st], hoeher = p >= GUT && folge && u[folge]?.length;
    el.innerHTML = auswertung(p, erg, `${hoeher ? `<a class="knopf haupt" href="#/ueben/${id}/${uid}/${folge}">Weiter mit ${STUFEN[folge]}${icon('pfeil')}</a>` : ''}<button type="button" class="knopf ${hoeher ? 'leise' : 'haupt'}" data-nochmal>${icon('nochmal')}Neue Runde</button><a class="knopf leise" href="#/t/${id}">Erklärung lesen</a>`);
    $('[data-nochmal]', el).onclick = () => zeige();
  } });
}
async function fitSeite(nr) {
  const st = meineStufe(), alle = F.themen.filter((t) => t.stufe === st.id), geuebt = alle.filter((t) => Object.keys(S.erg).some((k) => k.startsWith(t.id + '/')));
  const l = (geuebt.length >= 3 ? [...mische(geuebt).slice(0, 5), ...mische(alle.filter((t) => !geuebt.includes(t))).slice(0, 3)] : mische(alle).slice(0, 8));
  const I = await Promise.all(l.map(lade)); if (nr !== lauf) return;
  const auf = Array.from({ length: 8 }, (_, i) => { const j = i % l.length, u = mische(I[j].uebungen || [])[0]; if (!u) return null; const s = u.mittel?.length && Math.random() < 0.6 ? 'mittel' : u.leicht?.length ? 'leicht' : 'schwer'; return { a: ziehe(u[s], 1)[0], von: l[j].titel }; }).filter(Boolean);
  ansicht.innerHTML = `<div class="ueben">${leiste('#/', `Klasse ${esc(st.titel)}`, 'Fit bleiben')}<div class="ue-raum"></div></div>`;
  const el = $('.ue-raum');
  if (!auf.length) { el.innerHTML = '<p class="leer">Für diese Klasse gibt es noch keine Aufgaben.</p>'; return; }
  runde(el, auf, arten, { aufgabeFertig: () => S.aufgabe(), ende: (p, erg) => { el.innerHTML = auswertung(p, erg, `<button type="button" class="knopf haupt" data-nochmal>${icon('nochmal')}Neue Runde</button><a class="knopf leise" href="#/">Startseite</a>`).replace(' Morgen kommt die Übung zur Wiederholung.', ''); $('[data-nochmal]', el).onclick = () => zeige(); } });
}

/* ---------- Lernstand, Werkzeuge ---------- */
function lernstand() {
  const da = F.themen.map((t) => ({ t, e: Object.entries(S.erg).filter(([k]) => k.startsWith(t.id + '/')) })).filter((x) => x.e.length);
  ansicht.innerHTML = `<div class="seite"><h1 class="gross">Lernstand</h1>${da.length ? `<div class="ls-liste">${da.map(({ t, e }) => { const ok = e.filter(([, x]) => x.best >= GUT).length, f = e.some(([, x]) => x.f != null && x.f <= tagNr()); return `<a href="#/t/${t.id}/ueben" style="--farbe:${farbe(t)}"><span><b>${txt(t.titel)}</b><small>Klasse ${esc(stufe(t.stufe).titel)}${f ? ' · Wiederholung fällig' : ''}</small></span><span class="ls-balken"><i style="width:${Math.round((100 * e.reduce((a, [, x]) => a + x.best, 0)) / e.length)}%"></i></span><em>${ok} von ${e.length} geübten Stufen geschafft</em></a>`; }).join('')}</div><button type="button" class="knopf leise ls-weg" data-leeren>Lernstand löschen</button>` : '<p class="leer">Hier erscheint, was du geübt hast.</p><a class="knopf haupt" href="#/">Thema aussuchen</a>'}</div>`;
  const k = $('[data-leeren]'); let sicher = false;
  if (k) k.onclick = () => { if (!sicher) { sicher = true; k.textContent = 'Wirklich alles löschen?'; k.classList.add('gefahr'); return; } S.leeren(); flash('Lernstand gelöscht'); lernstand(); };
}
const werkzeuge = () => { ansicht.innerHTML = `<div class="seite"><h1 class="gross">${WZ()}</h1><div class="themen-raster${F.werkzeuge.some((w) => w.bild) ? ' bild-raster' : ''}">${F.werkzeuge.map((w) => `<a class="thema-karte2" href="#/werkzeug/${w.id}" style="--farbe:${w.farbe || F.farbe}">${w.bild ? `<img src="${esc(w.bild)}" alt="" loading="lazy" width="640" height="400">` : ''}<span class="tk-titel">${txt(w.titel)}</span><span class="tk-text">${txt(w.text || '')}</span></a>`).join('')}</div></div>`; };
/* Werkzeuge, die zu einem Thema passen: w.themen = { thema: 'Beschriftung des Knopfs, der gleich gedrückt wird' } */
const laborLinks = (id) => { const l = (F.werkzeuge || []).filter((w) => w.themen && id in w.themen); return l.length ? `<div class="th-labor">${l.map((w) => `<a href="#/werkzeug/${w.id}${w.themen[id] ? `/${encodeURIComponent(w.themen[id])}` : ''}">${w.bild ? `<img src="${esc(w.bild)}" alt="" loading="lazy">` : ''}<span><small>${WZ()}</small><b>${txt(w.titel)}</b></span></a>`).join('')}</div>` : ''; };
async function werkzeug(id, nr, start) {
  const w = F.werkzeuge.find((x) => x.id === id), m = await w.laden(); if (nr !== lauf) return;
  ansicht.innerHTML = `<div class="seite werkzeug-seite"><a class="zurueck" href="#/werkzeuge">${icon('zurueck')}${WZ()}</a><h1 class="gross">${txt(w.titel)}</h1><div class="werkzeug-feld"></div></div>`;
  const r = await m.default($('.werkzeug-feld'), w); aufraeumen = typeof r === 'function' ? r : r?.weg || null;
  if (start) $$('.werkzeug-feld button').find((k) => k.textContent.trim() === start)?.click();
}

/* ---------- Simulationen: fach.simulationen = { text, laden } → Liste [{ t: Thema, n: Nummer im Thema, titel }] aus gemeinsam/tools/sim_liste.js ---------- */
let simListe, simFilter = null;
const simBild = (x) => `bilder/sim/${x.t}-${x.n}.webp`;
async function simulationen(nr) {
  simListe ||= (await F.simulationen.laden()).default; if (nr !== lauf) return;
  simFilter ??= meineStufe().id;
  const dran = F.stufen.map((s) => ({ s, l: simListe.filter((x) => thema(x.t)?.stufe === s.id) })).filter((x) => x.l.length);
  const zeig = () => { const l = dran.filter((x) => simFilter === 'alle' || x.s.id === simFilter).flatMap((x) => themenDer(x.s.id).flatMap(({ l: th }) => th.flatMap((t) => x.l.filter((y) => y.t === t.id)))); $('.sim-raster').innerHTML = l.map((x) => `<a class="thema-karte2" href="#/sim/${x.t}/${x.n}" style="--farbe:${farbe(thema(x.t))}"><img src="${simBild(x)}" alt="" loading="lazy" width="480" height="300"><span class="tk-titel">${txt(x.titel)}</span><span class="tk-text">${txt(thema(x.t).titel)}</span></a>`).join(''); $$('[data-sf]').forEach((k) => k.classList.toggle('aktiv', k.dataset.sf === simFilter)); };
  ansicht.innerHTML = `<div class="seite"><h1 class="gross">Simulationen</h1><p class="th-unter">${simListe.length} Versuche zum Verstellen, auch im Vollbild für die Tafel.</p><div class="stufen sim-filter">${dran.map((x) => `<button type="button" data-sf="${x.s.id}">${esc(x.s.titel)}</button>`).join('')}<button type="button" data-sf="alle">Alle</button></div><div class="themen-raster bild-raster sim-raster"></div></div>`;
  $$('[data-sf]').forEach((k) => { k.onclick = () => { simFilter = k.dataset.sf; zeig(); }; }); zeig();
}
async function simSeite(id, n, nr) {
  const t = thema(id), I = await lade(t); simListe ||= (await F.simulationen.laden()).default; if (nr !== lauf) return;
  const m = module(I)[n]; if (!m) { location.replace('#/simulationen'); return; }
  const l = simListe.filter((x) => thema(x.t)?.stufe === t.stufe), i = l.findIndex((x) => x.t === id && x.n === n), vor = l[i - 1], nach = l[i + 1];
  ansicht.innerHTML = `<div class="seite sim-seite" style="--farbe:${farbe(t)}"><a class="zurueck" href="#/simulationen">${icon('zurueck')}Simulationen</a><div class="karte-weiss">${teilHtml(m)}</div><a class="blatt-link" href="#/t/${id}">${icon('buch')}<span><b>${txt(t.titel)}</b><small>Erklärung, Versuche und Übungen zum Thema</small></span>${icon('pfeil')}</a>
    <nav class="th-weiter" aria-label="Weitere Simulationen">${vor ? `<a href="#/sim/${vor.t}/${vor.n}">${icon('zurueck')}<span><small>Davor</small>${txt(vor.titel)}</span></a>` : '<i></i>'}${nach ? `<a href="#/sim/${nach.t}/${nach.n}"><span><small>Danach</small>${txt(nach.titel)}</span>${icon('pfeil')}</a>` : ''}</nav></div>`;
  aufraeumen = belebe(ansicht, [m], F, () => {});
}
function arbeit() {
  const st = meineStufe(), geuebt = [...new Set(Object.keys(S.erg).map((k) => k.split('/')[0]))].filter((id) => thema(id)?.stufe === st.id);
  aufraeumen = arbeitSeite(ansicht, { F, S, arten, lade, gruppen: themenDer, start: { stufe: st.id, themen: geuebt } });
}

/* ---------- Wege ---------- */
function lies() {
  const [a, b, c, d] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (a === 'k' && stufe(b)) return { seite: 'stufe', stufe: b };
  if (a === 't' && thema(b)) return { seite: 'thema', id: b, teil: TEILE.some(([k]) => k === c) ? c : '', stufe: thema(b).stufe };
  if (a === 'ueben' && thema(b)) return { seite: 'ueben', id: b, uid: c, st: STUFEN[d] ? d : 'mittel', stufe: thema(b).stufe };
  if (a === 'blatt' && thema(b)) return { seite: 'blatt', id: b, stufe: thema(b).stufe };
  if (a === 'fit') return { seite: 'fit' };
  if (a === 'arbeit') return { seite: 'arbeit' };
  if (a === 'simulationen' && F.simulationen) return { seite: 'simulationen' };
  if (a === 'sim' && F.simulationen && thema(b)) return { seite: 'sim', id: b, n: +c || 0, stufe: thema(b).stufe };
  if (a === 'lernstand') return { seite: 'lernstand' };
  if (a === 'werkzeuge' && F.werkzeuge?.length) return { seite: 'werkzeuge' };
  if (a === 'werkzeug' && F.werkzeuge?.some((w) => w.id === b)) return { seite: 'werkzeug', id: b, start: c && decodeURIComponent(c) };
  return { seite: 'start' };
}
const eltern = (r = lies()) => ({ stufe: '#/', thema: `#/k/${r.stufe}`, ueben: `#/t/${r.id}/ueben`, blatt: `#/t/${r.id}/ueben`, werkzeug: '#/werkzeuge', sim: '#/simulationen' }[r.seite] || '#/');
let letzte = '';
async function zeige() {
  const nr = ++lauf, r = lies();
  if (nr > 1) window.Laden?.an(); // beim Start ist er schon an
  if (aufraeumen) { try { aufraeumen(); } catch (e) { console.error(e); } aufraeumen = null; }
  document.body.dataset.seite = r.seite; kopf(r);
  try {
    if (r.seite === 'start') start();
    if (r.seite === 'stufe') stufenSeite(r.stufe);
    if (r.seite === 'thema') await themaSeite(r.id, r.teil, nr);
    if (r.seite === 'ueben') await uebenSeite(r.id, r.uid, r.st, nr);
    if (r.seite === 'blatt') { const I = await lade(thema(r.id)); if (nr === lauf) blattSeite(ansicht, thema(r.id), I, arten, F); }
    if (r.seite === 'fit') await fitSeite(nr);
    if (r.seite === 'arbeit') arbeit();
    if (r.seite === 'simulationen') await simulationen(nr);
    if (r.seite === 'sim') await simSeite(r.id, r.n, nr);
    if (r.seite === 'lernstand') lernstand();
    if (r.seite === 'werkzeuge') werkzeuge();
    if (r.seite === 'werkzeug') await werkzeug(r.id, nr, r.start);
  } catch (e) { console.error(e); if (nr === lauf) ansicht.innerHTML = '<div class="seite"><h1 class="gross">Das hat nicht geklappt</h1><p>Die Seite konnte nicht geladen werden. Prüfe die Verbindung und lade sie neu.</p><button type="button" class="knopf haupt" onclick="location.reload()">Neu laden</button></div>'; }
  finally { window.Laden?.aus(); }
  if (nr !== lauf) return;
  // Beim Wechsel zwischen den Reitern eines Themas bleibt man an der Reiterleiste
  const reiter = r.seite === 'thema' && letzte === r.id ? $('.th-reiter') : null, oben = reiter ? Math.min(scrollY, Math.max(0, reiter.offsetTop - 70)) : 0;
  scrollTo(0, oben); letzte = r.seite === 'thema' ? r.id : '';
  const ti = r.id && r.seite !== 'werkzeug' ? thema(r.id).titel : r.stufe ? `Klasse ${stufe(r.stufe).titel}` : ''; document.title = ti ? `${ti.replace(/<[^>]*>|\$/g, '')} · ${F.name}` : F.name;
}

/* ---------- Suche, Menü, Tasten ---------- */
function suche() {
  const o = $('#suche'), f = $('#sucheEingabe'), aus = $('#sucheErgebnis'); let l = [], i = 0;
  const glatt = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
  const los = () => {
    const w = glatt(f.value).split(/\s+/).filter(Boolean);
    const ding = [...F.themen.map((t) => ({ href: `#/t/${t.id}`, t: t.titel, u: `Klasse ${stufe(t.stufe).titel} · ${bereich(t).titel}`, h: glatt(`${t.titel} ${t.inhalte} ${t.stichworte || ''} ${bereich(t).titel}`), k: glatt(t.titel), f: farbe(t) })), ...(F.werkzeuge || []).map((x) => ({ href: `#/werkzeug/${x.id}`, t: x.titel, u: 'Werkzeug', h: glatt(`${x.titel} ${x.text || ''}`), k: glatt(x.titel), f: F.farbe })), ...(w.length ? sims.map((x) => ({ href: `#/sim/${x.t}/${x.n}`, t: x.titel, u: `Simulation · ${thema(x.t)?.titel || ''}`, h: glatt(`${x.titel} ${thema(x.t)?.titel || ''} simulation`), k: glatt(x.titel), f: F.farbe })) : [])];
    l = (w.length ? ding.filter((d) => w.every((x) => d.h.includes(x))).sort((a, b) => w.every((x) => b.k.includes(x)) - w.every((x) => a.k.includes(x))) : ding.filter((d) => d.u.startsWith(`Klasse ${meineStufe().titel} `))).slice(0, 12); i = 0;
    aus.innerHTML = l.length ? l.map((d, j) => `<a href="${d.href}" class="${j ? '' : 'gewaehlt'}" style="--farbe:${d.f}"><b>${txt(d.t)}</b><span>${txt(d.u)}</span></a>`).join('') : '<p class="leer">Kein Thema gefunden. Versuche ein anderes Wort.</p>';
  };
  let sims = [];
  const auf = () => { if (F.simulationen && !sims.length) F.simulationen.laden().then((m) => { sims = m.default; if (f.value) los(); }, () => {}); o.hidden = false; f.value = ''; los(); f.focus(); };
  f.oninput = los;
  f.onkeydown = (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); i = Math.max(0, Math.min(l.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))); $$('a', aus).forEach((a, j) => { a.classList.toggle('gewaehlt', i === j); if (i === j) a.scrollIntoView({ block: 'nearest' }); }); } if (e.key === 'Enter' && l[i]) { o.hidden = true; location.hash = l[i].href; } };
  o.onclick = (e) => { if (e.target === o || e.target.closest('a')) o.hidden = true; };
  return auf;
}
function bedienung() {
  const auf = suche(), menue = $('#werkzeugMenue'), km = $('#knopfMenue'), kw = $('#klasseWahl'), kk = $('#knopfKlasse');
  const an = (el, k) => { const r = k.getBoundingClientRect(); el.style.top = `${r.bottom + 6}px`; el.style.right = `${Math.max(8, innerWidth - r.right)}px`; el.hidden = false; };
  const zu = () => { menue.hidden = true; km.setAttribute('aria-expanded', 'false'); km.classList.remove('offen'); };
  $('#menueFach').innerHTML = (F.werkzeuge || []).map((w) => `<a href="#/werkzeug/${w.id}">${icon(w.icon || 'werkzeug')}${txt(w.titel)}</a>`).join('');
  km.onclick = () => { if (!menue.hidden) return zu(); an(menue, km); km.setAttribute('aria-expanded', 'true'); km.classList.add('offen'); };
  menue.addEventListener('click', (e) => { if (e.target.closest('a, button')) zu(); }, true);
  kk.onclick = () => { if (!kw.hidden) { kw.hidden = true; return; } kw.innerHTML = F.stufen.flatMap((s) => s.klassen).map((k) => `<button type="button" data-k="${k}" class="${k === S.klasse ? 'aktiv' : ''}">${k}</button>`).join(''); an(kw, kk); };
  kw.onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; S.klasse = +b.dataset.k; S.gewaehlt = true; S.sichern(); kw.hidden = true; $('#klasseNr').textContent = S.klasse; if (['start', 'stufe'].includes(lies().seite)) { if (lies().seite === 'stufe') location.hash = `#/k/${meineStufe().id}`; else zeige(); } };
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#werkzeugMenue, #knopfMenue')) zu(); if (!e.target.closest('#klasseWahl, #knopfKlasse')) kw.hidden = true; });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-suche]')) auf(); });
  $('#knopfSuche').onclick = auf;
  const stil = { akzent: 'var(--fach)', flaeche: 'var(--hell)' };
  $('#knopfSichern').onclick = () => window.LernplattformSicherung?.oeffnen(stil);
  $('#knopfTeilen').onclick = () => window.LernplattformTeilen?.oeffnen(stil);
  const kt = $('#knopfTastatur'), kb = window.Bildschirmtastatur;
  if (kb?.verfuegbar) { const z = () => { $('.wz-an', kt).textContent = kb.einstellungen().an ? 'an' : 'aus'; }; kt.hidden = false; z(); kt.onclick = () => { kb.setze('an', !kb.einstellungen().an); z(); }; }
  document.addEventListener('keydown', (e) => {
    const tippt = e.target.closest?.('input, textarea, select');
    if (e.key === 'Escape') {
      if (!$('#suche').hidden) { $('#suche').hidden = true; return; } if (!kw.hidden) { kw.hidden = true; return; } if (!menue.hidden) { zu(); return; }
      if (tippt && !window.LP_ZURUECK?.aktiv) { e.target.blur(); return; }
      if (window.LP_ZURUECK) LP_ZURUECK.seiteZurueck(); return;
    }
    if (tippt || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'f') { e.preventDefault(); auf(); }
  });
}

export async function starte(fach) {
  F = fach; ansicht = $('#ansicht'); S = new Speicher(F); arten = { ...ARTEN, ...(F.arten || {}) };
  setzeFachText(F.text);
  document.documentElement.style.setProperty('--fach', F.farbe);
  if (window.LP_ZURUECK) LP_ZURUECK.eltern = () => eltern();
  bedienung();
  addEventListener('hashchange', zeige);
  await zeige();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(() => {});
}
