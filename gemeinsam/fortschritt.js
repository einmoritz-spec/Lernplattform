// „Mit Lehrer verbinden“: meldet auf Wunsch, was in Mathe und Englisch geübt wurde, verschlüsselt an die Seite „Meine Schüler“ (schueler/).
// Ohne Verbindung wird nichts mitgeschrieben. Einbinden vor den App-Skripten: <script type="module" src="../gemeinsam/fortschritt.js"></script>
// Schnittstelle window.LPMelden (nach dem Laden Ereignis „lp-melden-bereit“):
//   eintrag({ i, x, u, t, th, st, z, d, n, ok, fertig, h, f, art })  anlegen oder den Eintrag mit derselben Kennung i ersetzen
//     x Fach · u Übung · t Titel · th Thema · st Stufe · z Beginn (ms) · d Übungszeit (s) · n/ok Teilaufgaben/richtig · fertig
//     h { tipps, muster, loesung } · f [{ q Frage, e Eingabe, r richtige Lösung }] · art 'aufgabe' | 'arbeit' | 'nachhilfe' …
//   stand(fach, () => daten)      Lernstand des Fachs, wird bei jeder Meldung frisch geholt
//   fruehere(fach, () => [...])   Einträge von vor dem Verbinden (nur, wenn der Schüler sie mitschicken will)
import { ausCode, auspacken, codeGueltig, codeNormal, codeSchoen, neueId, ruf, sha, vonB64u, verpacken } from './fortschritt-kern.js';

const K = 'lernplattform:melden', KO = K + '.offen', KZ = K + '.zeit', KE = K + '.ende', LINK = '#verbinden=';
const TAG = 864e5, EINZELN = 90, PAUSE = 15000, GRENZE = 900_000, FAECHER = { mathe: 'Mathe', englisch: 'Englisch' };
const lies = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const setze = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const konf = () => lies(K);
const an = () => !!konf()?.geraet;
// Gemeldet werden nur die Fächer aus der Einladung (Einladungen ohne Angabe stammen aus der Zeit, als es nur Mathe gab)
const faecher = (c = konf()) => { const l = (Array.isArray(c?.faecher) ? c.faecher : []).filter((x) => Object.hasOwn(FAECHER, x)); return l.length ? l : ['mathe']; };
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* ---------- Protokoll (IndexedDB): e Einträge, w Wochensummen, s Lernstand je Fach ---------- */
let dbP = null;
const oeffneDb = () => dbP ||= new Promise((ok, fehl) => {
  const r = indexedDB.open('lernplattform-fortschritt', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('e', { keyPath: 'i' }); r.result.createObjectStore('w', { keyPath: 'k' }); r.result.createObjectStore('s', { keyPath: 'x' }); };
  r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); dbP = null; }; ok(r.result); };
  r.onerror = () => { dbP = null; fehl(r.error); };
});
async function tx(namen, modus, fn) {
  const t = (await oeffneDb()).transaction(namen, modus), hol = (q) => new Promise((ok, fehl) => { q.onsuccess = () => ok(q.result); q.onerror = () => fehl(q.error); });
  const fertig = new Promise((ok, fehl) => { t.oncomplete = ok; t.onerror = t.onabort = () => fehl(t.error); });
  const r = await fn((n) => t.objectStore(n), hol); await fertig; return r;
}
const leeren = () => tx(['e', 'w', 's'], 'readwrite', (s) => { for (const n of ['e', 'w', 's']) s(n).clear(); });

const montag = (z) => { const d = new Date(z); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/* Einträge, die älter als so viele Tage sind, zu Wochensummen je Übung zusammenfassen */
const verdichten = (tage) => tx(['e', 'w'], 'readwrite', async (s, hol) => {
  const alt = (await hol(s('e').getAll())).filter((x) => x.z < Date.now() - tage * TAG);
  for (const x of alt) {
    const k = `${montag(x.z)}|${x.x}|${x.u}`, w = await hol(s('w').get(k)) || { k, wo: montag(x.z), x: x.x, u: x.u, t: x.t, th: x.th, a: 0, n: 0, ok: 0, d: 0 };
    w.a++; w.n += x.n || 1; w.ok += x.n ? x.ok || 0 : x.fertig && !x.f?.length && !x.h ? 1 : 0; w.d += x.d || 0;
    s('w').put(w); s('e').delete(x.i);
  }
});

/* ---------- Mitschreiben ---------- */
let reihe = Promise.resolve(), uhr = 0;
const staende = {}, davor = {};
const spaeter = (ms = PAUSE) => { clearTimeout(uhr); uhr = setTimeout(melden, ms); };
const offen = () => setze(KO, Date.now() + Math.random());
const kurz = (v, n) => { if (v == null) return undefined; const t = String(v); if (t.length <= n) return t; const k = t.slice(0, n), i = k.lastIndexOf('\\('); return (i > k.lastIndexOf('\\)') ? k.slice(0, i) : k).trimEnd() + ' …'; }; // Formeln \( … \) nicht mittendrin kappen
function form(o) {
  const x = { i: String(o.i), x: o.x, u: kurz(o.u, 120), t: kurz(o.t, 120), th: kurz(o.th, 120), st: kurz(o.st, 20), art: o.art || 'aufgabe', z: o.z || Date.now(), d: Math.round(o.d || 0), n: o.n || 0, ok: o.ok || 0, fertig: !!o.fertig };
  if (o.h && Object.values(o.h).some(Boolean)) x.h = o.h;
  if (o.f?.length) x.f = o.f.slice(0, 8).map((y) => ({ q: kurz(y.q, 400), e: kurz(y.e, 300), r: kurz(y.r, 300) }));
  return x;
}
function eintrag(o) {
  if (!an() || !faecher().includes(o?.x) || !o.i) return;
  const x = form(o);
  reihe = reihe.then(() => tx('e', 'readwrite', (s) => { s('e').put(x); })).then(() => { offen(); spaeter(); }).catch(() => { });
}

/* ---------- Melden ---------- */
let zustand = '';
const setzeZustand = (z) => { zustand = z; dispatchEvent(new Event('lp-melden')); };
async function inhalt() {
  for (const [x, fn] of Object.entries(staende)) { if (!faecher().includes(x)) continue; let d; try { d = await fn(); } catch { continue; } if (d) await tx('s', 'readwrite', (s) => { s('s').put({ x, d }); }); }
  return tx(['e', 'w', 's'], 'readonly', async (s, hol) => { const [e, w, st] = await Promise.all(['e', 'w', 's'].map((n) => hol(s(n).getAll()))); return { v: 1, zeit: Date.now(), e, w, s: Object.fromEntries(st.map((y) => [y.x, y.d])) }; });
}
async function meldenJetzt(knapp) {
  await reihe; await endeNachholen();
  const c = konf(), marke = lies(KO);
  if (!c?.geraet || !marke) return;
  if (!navigator.onLine) { setzeZustand('offline'); return; }
  try {
    let block;
    for (const tage of [EINZELN, 45, 21, 7, 1, -1]) { await verdichten(tage); block = await verpacken(c.schl, 'g:' + c.geraet, await inhalt()); if (block.length <= GRENZE) break; }
    const r = await ruf('PUT', '/g/' + c.geraet, { tok: c.tok, block, keepalive: knapp && block.length < 60000 });
    if (konf()?.geraet !== c.geraet) return; // inzwischen getrennt
    if (r.status === 410 || r.status === 401) { setze(K, null); setze(KO, null); setze(KZ, null); await leeren(); setzeZustand('beendet'); meldung('Die Verbindung zu deinem Lehrer wurde beendet.'); return; }
    if (!r.ok) throw new Error('Server ' + r.status);
    setze(KZ, Date.now()); if (lies(KO) === marke) setze(KO, null); else spaeter();
    setzeZustand('ok');
  } catch { setzeZustand(navigator.onLine ? 'fehler' : 'offline'); spaeter(120000); }
}
// ein Fenster nach dem anderen: zwei offene Fenster teilen sich Protokoll und Verbindung
const melden = (knapp = false) => { clearTimeout(uhr); return navigator.locks ? navigator.locks.request('lp-melden', () => meldenJetzt(knapp)) : meldenJetzt(knapp); };

/* ---------- Verbinden und Trennen ---------- */
async function pruefen(code) { // → Paket oder Meldungstext; verbraucht die Einladung nicht
  const c = codeNormal(code); if (!codeGueltig(c)) return 'Der Code hat 12 Zeichen. Bitte noch einmal prüfen.';
  try {
    const e = await ausCode(c), r = await ruf('GET', '/e/' + e.id);
    if (r.status === 429) return 'Zu viele Versuche. Bitte warte eine Minute.';
    if (r.status === 404) return 'Der Code stimmt nicht, ist abgelaufen oder wurde schon benutzt.';
    if (!r.ok) return 'Der Server antwortet gerade nicht. Bitte später noch einmal.';
    return { ...(await auspacken(e.schl, 'e:' + e.id, vonB64u(r.daten.paket))), e: e.id };
  } catch { return navigator.onLine ? 'Der Server ist gerade nicht erreichbar.' : 'Keine Internetverbindung.'; }
}
async function verbinden(p, mitFrueher) {
  p.eigen ||= neueId(); // eigenes Token dieses Geräts, bleibt bei einem zweiten Versuch gleich
  let r = null; try { r = await ruf('POST', `/e/${p.e}/ok`, { tok: p.tok, json: { tok: await sha(p.eigen) } }); } catch { /* Antwort verloren: unten nachsehen */ }
  // Kam nur die Antwort nicht an, gibt es das Gerät schon: ein erster leerer Block zeigt es
  if (!r || r.status === 404) { const leer = await verpacken(p.schl, 'g:' + p.geraet, { v: 1, zeit: Date.now(), e: [], w: [], s: {} }); r = await ruf('PUT', '/g/' + p.geraet, { tok: p.eigen, block: leer }).catch(() => null); }
  if (r?.status === 429) return 'Zu viele Versuche. Bitte warte eine Minute.';
  if (r?.status >= 500) return 'Der Server antwortet gerade nicht. Bitte später noch einmal.';
  if (!r?.ok) return r ? 'Der Code wurde inzwischen benutzt oder ist abgelaufen.' : 'Keine Verbindung. Bitte noch einmal versuchen.';
  await leeren();
  if (!setze(K, { geraet: p.geraet, tok: p.eigen, schl: p.schl, von: p.von, faecher: faecher(p), seit: Date.now(), ...(mitFrueher ? { davor: faecher(p) } : {}) })) { await ruf('DELETE', '/g/' + p.geraet, { tok: p.eigen }).catch(() => { }); return 'Der Speicher dieses Browsers ist voll oder gesperrt.'; }
  for (const x of Object.keys(davor)) await frueheres(x);
  offen(); await melden(); return '';
}
/* Früheres eines Fachs mitschicken. Ist das Fach gerade nicht offen, passiert es beim nächsten Öffnen dort (Merker „davor“) */
async function frueheres(x) {
  const c = konf(); if (!c?.davor?.includes(x) || !davor[x]) return;
  setze(K, { ...c, davor: c.davor.filter((y) => y !== x) });
  try { for (const o of await davor[x]()) eintrag({ ...o, x }); } catch { /* ohne Früheres weiter */ }
}
async function endeNachholen() {
  const l = lies(KE); if (!l?.length || !navigator.onLine) return;
  const rest = []; for (const g of l) { const r = await ruf('DELETE', '/g/' + g.geraet, { tok: g.tok }).catch(() => null); if (!r || r.status >= 500 || r.status === 429) rest.push(g); }
  setze(KE, rest.length ? rest : null);
}
async function trennen() {
  const c = konf(); if (!c) return;
  setze(KE, [...(lies(KE) || []), { geraet: c.geraet, tok: c.tok }]); setze(K, null); setze(KO, null); setze(KZ, null); clearTimeout(uhr);
  await leeren().catch(() => { }); await endeNachholen(); setzeZustand('');
}

/* ---------- Oberfläche ---------- */
function css() { if (document.getElementById('lpm-css')) return; const l = document.createElement('link'); l.id = 'lpm-css'; l.rel = 'stylesheet'; l.href = new URL('fortschritt.css', import.meta.url).href; document.head.append(l); }
function meldung(t) { css(); const d = document.createElement('div'); d.className = 'lpm-toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 5000); }
let ov = null, vorher = null, laeuft = false; // laeuft: Verbinden lässt sich nicht mehr abbrechen, also auch nicht wegklicken
function schliessen() { if (!ov || laeuft) return; ov.remove(); ov = null; removeEventListener('keydown', taste, true); vorher?.focus?.(); }
function taste(e) {
  if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); schliessen(); return; }
  if (e.key !== 'Tab') return;
  const l = [...ov.querySelectorAll('button:not(:disabled),input')], i = l.indexOf(document.activeElement);
  if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0]?.focus(); }
}
function kasten(html) {
  css();
  if (!ov) { vorher = document.activeElement; ov = document.createElement('div'); ov.className = 'lpm-ov'; ov.innerHTML = '<div class="lpm-box" role="dialog" aria-modal="true" aria-label="Mit Lehrer verbinden"></div>'; addEventListener('keydown', taste, true); document.body.append(ov); }
  const b = ov.firstElementChild; b.innerHTML = html;
  b.querySelectorAll('[data-m="zu"]').forEach((k) => { k.onclick = schliessen; });
  (b.querySelector('input:not([type=checkbox])') || b.querySelector('.lpm-haupt'))?.focus({ preventScroll: true }); // am Handy zuerst lesen, nicht zum Knopf springen
  return b;
}
const LISTE = (c) => `<div class="lpm-karte"><h3>Das wird übertragen</h3><ul><li>welche Aufgaben in ${faecher(c).map((x) => FAECHER[x]).join(' und ')} du wann und wie lange geübt hast</li><li>falsche Antworten, Tipps und geöffnete Lösungen</li><li>Klassenarbeiten und Prüfungen aus der App</li></ul></div>
  <div class="lpm-karte"><h3>Das bleibt bei dir</h3><ul><li>eigene Texte, Zettel und Notizen</li><li>deine Wortliste und Einstellungen</li></ul></div>`;
// iPhone und iPad: Safari und die installierte App haben getrennte Speicher
const iosBrowser = () => (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) && !navigator.standalone;

function codeAnsicht(text = '', fehler = '') {
  const b = kasten(`<h2>Mit Lehrer verbinden</h2><p>Gib den Code aus deiner Einladung ein.</p>
    <input class="lpm-code" type="text" data-tastatur="aus" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="ABCD-EFGH-JKMN" aria-label="Code" value="${esc(text)}">
    <p class="lpm-fehler" role="alert">${esc(fehler)}</p><div class="lpm-knoepfe"><button data-m="zu">Abbrechen</button><button class="lpm-haupt" data-m="ok">Weiter</button></div>`);
  const ein = b.querySelector('.lpm-code'), los = () => einladung(ein.value);
  ein.oninput = () => { if (ein.selectionStart === ein.value.length) ein.value = codeSchoen(codeNormal(ein.value).slice(0, 12)); };
  ein.onkeydown = (e) => { if (e.key === 'Enter') los(); }; b.querySelector('[data-m="ok"]').onclick = los;
}
async function einladung(code) {
  if (an()) { zustandAnsicht('Dieses Gerät ist schon verbunden. Trenne zuerst die alte Verbindung.'); return; }
  kasten('<h2>Mit Lehrer verbinden</h2><p role="status">Die Einladung wird geprüft …</p>');
  const p = await pruefen(code); if (!ov) return;
  if (typeof p === 'string') { codeAnsicht(codeSchoen(codeNormal(code).slice(0, 12)), p); return; }
  const wer = esc(p.von || 'deinem Lehrer');
  const b = kasten(`<h2>Mit ${wer} verbinden</h2><p>${esc(p.von || 'Dein Lehrer')} sieht dann, was du geübt hast, und kann die nächste Stunde darauf abstimmen.</p>
    ${iosBrowser() ? `<p class="lpm-hinweis">Übst du in der App vom Home-Bildschirm? Dann verbinde dort: Einstellungen oder Menü öffnen, „Mit Lehrer verbinden“ und diesen Code eingeben: <b class="lpm-ganz">${esc(codeSchoen(codeNormal(code)))}</b></p>` : ''}
    ${LISTE(p)}${Object.keys(davor).length ? '<label class="lpm-haken"><input type="checkbox"><span>Auch schicken, was ich bisher geübt habe</span></label>' : ''}
    <p class="lpm-klein">Bist du unter 16, frag vorher deine Eltern. Trennen kannst du jederzeit, dann werden die Daten vom Server gelöscht.</p>
    <p class="lpm-fehler" role="alert"></p><div class="lpm-knoepfe"><button data-m="zu">Nicht verbinden</button><button class="lpm-haupt" data-m="ok">Verbinden</button></div>`);
  const ok = b.querySelector('[data-m="ok"]');
  ok.onclick = async () => {
    const zu = b.querySelector('[data-m="zu"]'); laeuft = ok.disabled = zu.disabled = true; ok.textContent = 'Wird verbunden …';
    const f = await verbinden(p, !!b.querySelector('input:checked')).catch(() => 'Das hat nicht geklappt. Bitte noch einmal versuchen.');
    laeuft = zu.disabled = false;
    if (!f) { if (ov) zustandAnsicht(); return; }
    b.querySelector('.lpm-fehler').textContent = f; ok.disabled = false; ok.textContent = 'Verbinden';
  };
}
const wann = () => { const t = lies(KZ); return t ? new Date(t).toLocaleString('de-DE', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) + ' Uhr' : 'noch nie'; };
function zustandAnsicht(hinweis = '') {
  const c = konf(); if (!c) { codeAnsicht(); return; }
  const b = kasten(`<h2>Verbunden mit ${esc(c.von || 'deinem Lehrer')}</h2>${hinweis ? `<p class="lpm-hinweis">${esc(hinweis)}</p>` : ''}
    <p>Zuletzt gemeldet: ${esc(wann())}${lies(KO) ? '. Neues wird geschickt, sobald du online bist.' : ''}</p>${LISTE(c)}
    <div class="lpm-knoepfe"><button class="lpm-weg" data-m="weg">Verbindung trennen</button><button class="lpm-haupt" data-m="zu">Fertig</button></div>`);
  b.querySelector('[data-m="weg"]').onclick = async (e) => {
    const k = e.currentTarget; if (!k.dataset.sicher) { k.dataset.sicher = '1'; k.textContent = 'Wirklich trennen und Daten löschen?'; return; }
    k.disabled = true; await trennen(); schliessen(); meldung(lies(KE) ? 'Getrennt. Die Daten werden gelöscht, sobald du online bist.' : 'Getrennt. Die Daten auf dem Server sind gelöscht.');
  };
}
const oeffnen = () => (an() ? zustandAnsicht() : codeAnsicht());

/* ---------- Start ---------- */
function ausAdresse() {
  if (!location.hash.startsWith(LINK)) return;
  const code = location.hash.slice(LINK.length); history.replaceState(history.state, '', location.pathname + location.search + '#/'); // Code nicht im Verlauf lassen
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => einladung(code), { once: true }); else einladung(code);
}
window.LPMelden = { an, eintrag, oeffnen, melden: () => melden(), trennen, stand: (x, fn) => { staende[x] = fn; }, fruehere: (x, fn) => { davor[x] = fn; frueheres(x); }, von: () => konf()?.von || '', zustand: () => zustand };
dispatchEvent(new Event('lp-melden-bereit'));
addEventListener('hashchange', (e) => { if (location.hash.startsWith(LINK)) { e.stopImmediatePropagation(); ausAdresse(); } }, true);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && an() && lies(KO)) melden(true); });
addEventListener('online', () => { if (lies(KO) || lies(KE)) melden(); });
if (lies(KO) || lies(KE)) spaeter(3000);
ausAdresse();
