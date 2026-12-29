// Seite „Meine Schüler“: Anmelden, Übersicht, Schülerseite, Einladen. Daten und Schlüssel: bund.js, Rechnen: auswertung.js.
// Alles, was von Schülergeräten kommt, läuft durch esc().
import { codeSchoen } from '../../gemeinsam/fortschritt-kern.js';
import * as B from './bund.js';
import { ampel, frueher, seit, tagNr, uebersicht, zusammen } from './auswertung.js';

const $ = (s, w = document) => w.querySelector(s), haupt = $('#haupt'), dlg = $('#dialog');
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const FACH = { mathe: 'Mathe', englisch: 'Englisch' }, RUHE = 10 * 60e3;
let daten = null, zeitraum = 'stunde', holt = false;

/* ---------- Texte ---------- */
const uhr = (z) => new Date(z).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const tag = (z) => new Date(z).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
function wann(z) { if (!z) return 'noch nichts'; const d = tagNr(Date.now()) - tagNr(z); return d <= 0 ? 'heute, ' + uhr(z) : d === 1 ? 'gestern, ' + uhr(z) : d < 14 ? `vor ${d} Tagen` : 'am ' + tag(z); }
const dauer = (s) => { const m = Math.round(s / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
const zahl = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;
const proz = (q) => (q == null ? '–' : Math.round(q * 100) + ' %');
const beschr = (s) => [s.klasse && 'Klasse ' + s.klasse, s.faecher.map((f) => FACH[f]).join(', ')].filter(Boolean).join(' · ');
let toastUhr = 0;
function toast(t) { $('#toast').textContent = t; clearTimeout(toastUhr); toastUhr = setTimeout(() => { $('#toast').textContent = ''; }, 5000); }
function balken(tage) {
  const max = Math.max(4, ...tage), l = tage.map((n, i) => { const h = n ? Math.max(4, Math.round(n / max * 36)) : 2; return `<rect${n ? '' : ' class="null"'} x="${i * 15}" y="${38 - h}" width="12" height="${h}" rx="1.5"/>`; });
  return `<svg class="balken" viewBox="0 0 210 38" role="img" aria-label="Aufgaben je Tag, letzte 14 Tage: ${tage.join(', ')}">${l.join('')}</svg>`;
}

// Texte aus Mathe enthalten Formeln in \( … \): erst alles als Text einsetzen, dann zeichnet KaTeX nur diese Stellen
const mf = (t) => `<span class="mf">${esc(t)}</span>`;
function formeln(w) {
  for (const n of w.querySelectorAll('.mf')) {
    const teile = n.textContent.split(/\\\((.+?)\\\)/s); if (teile.length < 2) continue;
    n.replaceChildren(...teile.map((t, i) => { if (i % 2 === 0) return t; const s = document.createElement('span'); try { window.katex.render(t, s, { trust: false, strict: 'ignore', maxSize: 10, maxExpand: 100 }); } catch { s.textContent = t; } return s; }));
  }
}

/* ---------- Anmelden ---------- */
const pwFelder = (neu) => `<label>${neu}<input type="password" name="pw" autocomplete="new-password" minlength="${B.MIN_PW}" required></label><label>Passwort wiederholen<input type="password" name="pw2" autocomplete="new-password" required></label>`;
const KONTO = '<input type="text" name="username" autocomplete="username" value="Meine Schüler" hidden>';
const seite = (titel, text, form, felder, knopf, auch = '') => { haupt.innerHTML = `<div class="karte schmal"><h1>${titel}</h1>${text ? `<p class="leise">${text}</p>` : ''}<form data-f="${form}">${KONTO}${felder}<p class="fehler" role="alert"></p><button class="haupt">${knopf}</button></form>${auch ? `<div class="auch">${auch}</div>` : ''}</div>`; $('input:not([hidden])', haupt)?.focus(); };
const link = (a, t) => `<button class="link" data-a="${a}">${t}</button>`;
const START = {
  passwort: () => seite('Anmelden', 'Die Daten deiner Schüler sind verschlüsselt. Dein Passwort öffnet sie auf diesem Gerät.', 'passwort', '<label>Passwort<input type="password" name="pw" autocomplete="current-password" required></label>', 'Öffnen', link('ersatz', 'Passwort vergessen? Ersatzschlüssel nutzen') + link('fremd', 'Dieses Gerät abmelden')),
  neu: () => seite('Meine Schüler', 'Sieh, was deine Schüler in Mathe und Englisch geübt haben und wo es hakt.', 'einrichten', `<label>Einrichtungs-Code<input name="code" autocomplete="off" spellcheck="false" required></label><label>Dein Name, wie ihn Schüler sehen<input name="name" autocomplete="name" maxlength="60" required></label>${pwFelder(`Neues Passwort (mindestens ${B.MIN_PW} Zeichen)`)}`, 'Einrichten', link('geraet', 'Schon eingerichtet? Dieses Gerät verbinden') + link('ersatz', 'Mit Ersatzschlüssel anmelden')),
  geraet: () => seite('Gerät verbinden', 'Öffne „Meine Schüler“ auf einem Gerät, das schon verbunden ist. Unter Einstellungen gibt es dort den Code.', 'geraet', '<label>Code<input name="code" autocomplete="off" spellcheck="false" required></label><label>Passwort<input type="password" name="pw" autocomplete="current-password" required></label>', 'Verbinden', link('start', 'Zurück')),
  ersatz: () => seite('Ersatzschlüssel nutzen', 'Danach gilt das neue Passwort auf allen Geräten.', 'ersatz', `<label>Ersatzschlüssel (24 Zeichen)<input name="code" autocomplete="off" spellcheck="false" required></label>${pwFelder(`Neues Passwort (mindestens ${B.MIN_PW} Zeichen)`)}`, 'Anmelden', link('start', 'Zurück')),
};
const start = () => { $('#kopfnav').hidden = true; START[B.kennung() ? 'passwort' : 'neu'](); };
function pwPruefen(f) { if (f.pw.length < B.MIN_PW) throw new B.Meldung(`Das Passwort braucht mindestens ${B.MIN_PW} Zeichen.`); if (f.pw !== f.pw2) throw new B.Meldung('Die beiden Passwörter sind verschieden.'); }
async function drin() { $('#kopfnav').hidden = false; haupt.innerHTML = '<p role="status">Wird geladen …</p>'; await holen(); }
function sperren() { B.sperren(); daten = null; if (dlg.open) dlg.close(); dlg.innerHTML = ''; start(); }

/* ---------- Übersicht ---------- */
async function holen(leise) {
  if (holt) return; holt = true;
  try {
    const roh = await B.meldungen(); if (!B.offen()) return;
    daten = new Map([...roh].map(([id, z]) => [id, { ...z, ...zusammen(z.bloecke) }]));
    if (!leise || !dlg.open) zeigen();
  } catch (x) { if (B.offen()) { toast(textVon(x)); if (!daten) haupt.innerHTML = `<div class="karte schmal"><h1>Keine Verbindung</h1><p>${esc(textVon(x))}</p><button class="haupt" data-a="neuladen">Noch einmal versuchen</button></div>`; } } finally { holt = false; }
}
const schueler = () => B.bund().s, dazu = (id) => daten.get(id) || { geraete: [], e: [], w: [], zeit: 0, einladung: 0, kaputt: 0 };
function zeigen(fokus) {
  if (!B.offen() || !daten) return;
  const id = location.hash.match(/^#\/s\/([\w-]+)$/)?.[1], s = id && schueler().find((x) => x.id === id);
  if (s) { schuelerSeite(s); standLink(s.id, dazu(s.id).s?.mathe); } else liste();
  formeln(haupt);
  document.title = s ? `${s.name} · Meine Schüler` : 'Meine Schüler';
  if (fokus) { haupt.focus({ preventScroll: true }); scrollTo(0, 0); }
}
function liste() {
  const l = schueler().map((s) => ({ s, z: dazu(s.id) })).map((x) => ({ ...x, u: uebersicht(x.z) })).sort((a, b) => b.u.letzte - a.u.letzte || a.s.name.localeCompare(b.s.name, 'de'));
  const zeile = ({ s, z, u }) => {
    const verbunden = z.geraete.length > 0, status = verbunden ? wann(u.letzte) : z.einladung > Date.now() ? 'eingeladen bis ' + tag(z.einladung) : 'nicht verbunden';
    return `<li><a class="zeile" href="#/s/${esc(s.id)}"><span><b>${esc(s.name)}</b><span class="leise">${esc(beschr(s))}</span></span><span><b>${u.woche ? zahl(u.woche, 'Aufgabe', 'Aufgaben') : 'nichts'}</b><span class="leise">${status}</span></span>${balken(u.tage)}<span class="chips">${u.hakt.slice(0, 3).map((t) => `<span class="chip"><span class="punkt ${ampel(t.q)}"></span>${mf(t.t)}</span>`).join('')}</span><i aria-hidden="true">›</i></a></li>`;
  };
  haupt.innerHTML = `<div class="oben"><div><h1>Meine Schüler</h1><p class="leise">Letzte 7 Tage</p></div><button class="haupt" data-a="neu">Schüler einladen</button></div>${l.length
    ? `<ul class="liste">${l.map(zeile).join('')}</ul><p class="klein">Balken: Aufgaben je Tag, letzte 14 Tage. Rot und Gelb: Themen, die gerade nicht sitzen.</p>`
    : '<div class="karte"><h2>Noch keine Schüler</h2><p>Lade jemanden ein. Danach siehst du hier, was geübt wurde und wo es hakt.</p></div>'}`;
}

/* ---------- Schülerseite ---------- */
const heuteStart = () => new Date().setHours(0, 0, 0, 0);
function abWann(s) { // die Stunde von heute zählt noch nicht: Man schaut meist kurz vor oder in der Stunde nach
  if (zeitraum !== 'stunde') return { ab: Date.now() - +zeitraum * 864e5, t: `Letzte ${zeitraum} Tage` };
  const l = s.stunden.filter((z) => z < heuteStart()).at(-1); return l ? { ab: l, t: `Seit der letzten Stunde am ${tag(l)}` } : { ab: 0, t: 'Bisher' };
}
function schuelerSeite(s) {
  const z = dazu(s.id), { ab, t } = abWann(s), a = seit(z, ab), heute = s.stunden.some((x) => x >= heuteStart());
  const wahl = [['stunde', 'Seit letzter Stunde'], ['7', '7 Tage'], ['28', '28 Tage']].map(([w, n]) => `<button data-a="zeitraum" data-w="${w}" aria-pressed="${w === zeitraum}">${n}</button>`).join('');
  const mitSt = (x) => mf(x.t) + (x.st ? ' · ' + esc(x.st) : '');
  const hakt = a.hakt.map((x) => `<li><b>${mitSt(x)}</b><div class="leise">${esc(x.gruende.join(', '))}</div>${x.beispiele.map((f) => `<p class="beispiel">${f.q ? `<span>${mf(f.q)}</span>` : ''}<span class="falsch">eingegeben: ${mf(f.e)}</span>${f.r ? `<span class="richtig">richtig: ${mf(f.r)}</span>` : ''}</p>`).join('')}</li>`).join('');
  const alt = frueher(z).map((x) => `<li class="kopfz"><span></span><span><b>${mf(x.t)}</b><span class="leise">${FACH[x.x]} · ${zahl(x.a, 'Aufgabe', 'Aufgaben')}, zuletzt in der Woche ab ${tag(x.wo + 'T12:00')}</span></span><strong>${proz(x.n ? x.ok / x.n : null)} richtig</strong></li>`).join('');
  const geuebt = a.themen.map((x) => `<li class="kopfz"><span class="punkt ${ampel(x.q)}"></span><span><b>${mf(x.t)}</b><span class="leise">${s.faecher.length > 1 ? FACH[x.x] + ' · ' : ''}${zahl(x.l.length, 'Aufgabe', 'Aufgaben')}</span></span><strong>${x.q == null ? 'nicht beendet' : proz(x.q) + (x.l.some((y) => y.n) ? ' richtig' : ' selbst gelöst')}</strong></li>`).join('');
  haupt.innerHTML = `<a class="zurueck" href="#/">‹ Alle Schüler</a>
  <div class="oben"><div><h1>${esc(s.name)}</h1><p class="leise">${esc(beschr(s))}${z.zeit ? ` · zuletzt gemeldet ${wann(z.zeit)}` : ''}</p></div>
    <div class="reihe">${z.s?.mathe ? '<a class="knopf" id="stand" target="_blank" rel="noopener" hidden>Ganzer Lernstand</a>' : ''}<button data-a="bearbeiten">Bearbeiten</button><button class="${heute ? '' : 'haupt'}" data-a="stunde">${heute ? '✓ Stunde heute abgehakt' : 'Stunde heute abhaken'}</button></div></div>
  ${z.kaputt ? '<p class="hinweis">Die Meldung eines Geräts lässt sich nicht lesen. Entferne das Gerät und lade es neu ein.</p>' : ''}
  ${z.geraete.length ? '' : `<p class="hinweis">${z.einladung > Date.now() ? `Die Einladung ist noch offen und gilt bis ${tag(z.einladung)}.` : 'Noch kein Gerät verbunden. Erstelle unten eine neue Einladung.'}</p>`}
  <div class="oben"><h2>${t}</h2><div class="wahl" role="group" aria-label="Zeitraum">${wahl}</div></div>
  <dl class="zahlen"><div><dt>${a.n === 1 ? 'Aufgabe' : 'Aufgaben'} gelöst</dt><dd>${a.n}</dd></div><div><dt>ohne Hilfe</dt><dd>${proz(a.ohneHilfe)}</dd></div><div><dt>geübt</dt><dd>${dauer(a.sek)}</dd></div><div><dt>${a.tage === 1 ? 'Tag' : 'Tage'} aktiv</dt><dd>${a.tage}</dd></div></dl>
  <div class="zwei"><section class="karte"><h2>Daran hakt es</h2>${hakt ? `<ul class="eintraege">${hakt}</ul>` : `<p class="leise abschnitt">${a.themen.length ? 'Nichts Auffälliges in diesem Zeitraum.' : 'In diesem Zeitraum wurde nichts geübt.'}</p>`}</section>
  <section class="karte"><h2>Geübt</h2>${geuebt ? `<ul class="eintraege">${geuebt}</ul>` : '<p class="leise abschnitt">Noch nichts.</p>'}</section></div>
  ${alt ? `<details class="karte abschnitt"><summary><h2>Früher geübt</h2></summary><ul class="eintraege">${alt}</ul></details>` : ''}
  <section class="karte abschnitt"><h2>Verbundene Geräte</h2><ul class="eintraege">${z.geraete.map((g, i) => `<li class="kopfz"><span></span><span><b>Gerät ${i + 1}</b><span class="leise">verbunden seit ${tag(g.angelegt)}, letzte Meldung ${g.rev ? wann(g.geaendert) : 'steht noch aus'}</span></span><button class="weg" data-a="geraetweg" data-g="${esc(g.id)}">Entfernen</button></li>`).join('')}</ul>
  <div class="reihe"><button data-a="einladen">Gerät einladen</button></div><p class="klein abschnitt">Meldet sich ein halbes Jahr kein Gerät, werden die Daten automatisch gelöscht.</p></section>`;
}
// Lernstand in Mathe öffnen: derselbe Link wie beim Teilen dort (Daten nur hinter dem #, Mathe säubert sie beim Öffnen)
async function standLink(id, d) {
  if (!d) return;
  try { const { kodiere } = await import('../../mathe/js/lernstand.js'), a = $('#stand'), h = new URL(`../mathe/#/stand/${await kodiere(d)}`, document.baseURI).href; if (a && dieser()?.id === id) { a.href = h; a.hidden = false; } } catch { /* dann ohne Knopf */ }
}
const dieser = () => { const id = location.hash.slice(4); return schueler().find((s) => s.id === id); };

/* ---------- Dialoge ---------- */
function dialog(html) { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); $('input:not([hidden]):not([type=checkbox])', dlg)?.focus(); }
const zuKnopf = (t = 'Abbrechen') => `<button type="button" data-a="zu">${t}</button>`;
const formular = (titel, form, felder, knopf, extra = '') => dialog(`<h2 id="dtitel">${titel}</h2><form data-f="${form}">${felder}<p class="fehler" role="alert"></p><div class="knoepfe">${extra}${zuKnopf()}<button class="haupt">${knopf}</button></div></form>`);
const schuelerFelder = (s = { name: '', klasse: '', faecher: ['mathe', 'englisch'] }) => `<label>Name oder Kürzel<input name="name" maxlength="60" autocomplete="off" required value="${esc(s.name)}"></label>
  <label>Klasse<select name="klasse"><option value="">keine Angabe</option>${[5, 6, 7, 8, 9, 10, 11, 12, 13].map((k) => `<option${String(k) === s.klasse ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
  <fieldset><legend>Fächer</legend>${Object.entries(FACH).map(([f, n]) => `<label class="haken"><input type="checkbox" name="faecher" value="${f}"${s.faecher.includes(f) ? ' checked' : ''}>${n}</label>`).join('')}</fieldset>${s.id ? '<p class="klein">Ein neues Fach wird erst gemeldet, wenn du das Gerät neu einlädst.</p>' : ''}`;
function einladungsLink(s, code) { const f = s.faecher[0] || 'mathe', u = new URL(`../${f}/`, document.baseURI); if (s.faecher.length === 1) u.searchParams.set('nur', f); u.hash = 'verbinden=' + code; return u.href; }
function qr(t) {
  const q = window.qrcode(0, 'M'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="QR-Code mit dem Einladungslink" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}"/></svg>`;
}
async function einladen(id) {
  const s = schueler().find((x) => x.id === id), { code, bis } = await B.einladen(id), l = einladungsLink(s, code);
  if (daten.has(id)) daten.get(id).einladung = bis; zeigen();
  dialog(`<h2 id="dtitel">Einladung für ${esc(s.name)}</h2><p>Schick den Link oder lass den QR-Code scannen. Die Einladung gilt für ein Gerät bis ${tag(bis)}.</p>${qr(l)}<p class="code">${codeSchoen(code)}</p>
    <p class="klein">Der Link öffnet das Fach und fragt, ob verbunden werden soll. Auf iPhone und iPad mit installierter App den Code dort eingeben. Bei unter 16-Jährigen brauchst du das Ja der Eltern.</p>
    <div class="knoepfe">${zuKnopf('Fertig')}${navigator.share ? `<button data-a="teilen" data-l="${esc(l)}">Teilen</button>` : ''}<button class="haupt" data-a="kopieren" data-l="${esc(l)}">Link kopieren</button></div>`);
}
const ersatzZeigen = (e) => { dlg.dataset.fest = '1'; dialog(`<h2 id="dtitel">Dein Ersatzschlüssel</h2><p>Schreib ihn auf oder speichere ihn im Passwortmanager. Ohne Passwort und Ersatzschlüssel kann niemand die Daten wieder öffnen. Er wird nur jetzt gezeigt.</p><p class="code">${codeSchoen(e)}</p><div class="knoepfe"><button data-a="kopieren" data-l="${codeSchoen(e)}">Kopieren</button><button class="haupt" data-a="zu">Ich habe ihn notiert</button></div>`); };

/* ---------- Aktionen ---------- */
const AKTION = {
  start, geraet: START.geraet, ersatz: START.ersatz, sperren, zu: () => { delete dlg.dataset.fest; dlg.close(); }, neuladen: () => holen(),
  fremd() { if (confirmText(this, 'Wirklich abmelden? Danach brauchst du einen Code oder den Ersatzschlüssel.')) { B.vergessen(); start(); } },
  neu: () => formular('Schüler einladen', 'neu', schuelerFelder(), 'Einladung erstellen'),
  einladen: () => einladen(dieser().id),
  bearbeiten: () => formular('Bearbeiten', 'bearbeiten', schuelerFelder(dieser()), 'Speichern', '<button type="button" class="weg" data-a="loeschen">Schüler löschen</button>'),
  async loeschen() { const s = dieser(); if (!confirmText(this, 'Wirklich alles löschen?')) return; await B.schuelerLoeschen(s.id); daten.delete(s.id); dlg.close(); location.hash = '#/'; zeigen(); toast(`${s.name} und alle Daten sind gelöscht.`); },
  async geraetweg() { if (!confirmText(this, 'Wirklich entfernen?')) return; await B.geraetLoeschen(this.dataset.g); await holen(); toast('Das Gerät ist entfernt, seine Daten sind gelöscht.'); },
  zeitraum() { zeitraum = this.dataset.w; zeigen(); $(`[data-w="${zeitraum}"]`)?.focus(); },
  async stunde() { const id = dieser().id, h = heuteStart(); await B.aendern((b) => { const s = b.s.find((x) => x.id === id); if (s) s.stunden = s.stunden.some((z) => z >= h) ? s.stunden.filter((z) => z < h) : [...s.stunden, Date.now()].slice(-200); }); zeigen(); $('[data-a=stunde]')?.focus(); },
  async kopieren() { try { await navigator.clipboard.writeText(this.dataset.l); this.textContent = 'Kopiert'; } catch { this.textContent = 'Bitte von Hand kopieren'; } },
  async teilen() { try { await navigator.share({ url: this.dataset.l }); } catch { /* abgebrochen */ } },
  einstellungen: () => dialog(`<h2 id="dtitel">Einstellungen</h2><form data-f="name"><label>Dein Name, wie ihn Schüler sehen<input name="name" maxlength="60" required value="${esc(B.bund().name)}"></label><p class="fehler" role="alert"></p><button>Name speichern</button></form>
    <button type="button" class="dk-zeile" data-dunkel role="switch" aria-checked="${!!window.Dunkel?.an()}">Dunkles Design<i class="dk-schalter"></i></button>
    <div class="auch">${link('kopplung', 'Weiteres Gerät verbinden')}${link('pwneu', 'Passwort ändern')}</div><div class="knoepfe">${zuKnopf('Fertig')}</div>`),
  async kopplung() { const k = await B.kopplung(); dialog(`<h2 id="dtitel">Weiteres Gerät verbinden</h2><p>Öffne „Meine Schüler“ auf dem anderen Gerät, wähle „Dieses Gerät verbinden“ und gib diesen Code und dein Passwort ein. Er gilt bis ${uhr(k.bis)} Uhr.</p><p class="code">${esc(codeSchoen(k.code))}</p><div class="knoepfe">${zuKnopf('Fertig')}</div>`); },
  pwneu: () => formular('Passwort ändern', 'pwneu', KONTO + pwFelder(`Neues Passwort (mindestens ${B.MIN_PW} Zeichen)`), 'Ändern'),
};
const FORM = {
  async passwort(f) { await B.oeffnen(f.pw); await drin(); },
  async einrichten(f) { pwPruefen(f); const e = await B.einrichten(f.code, f.name.trim(), f.pw); await drin(); ersatzZeigen(e); },
  async geraet(f) { await B.oeffnen(f.pw, await B.kontoZuCode(f.code)); await drin(); },
  async ersatz(f) { pwPruefen(f); await B.mitErsatz(f.code, f.pw); await drin(); },
  async neu(f) { const s = angaben(f), id = await B.neuerSchueler(s); await holen(); await einladen(id); },
  async bearbeiten(f) { const id = dieser().id, n = angaben(f); await B.aendern((b) => { const s = b.s.find((x) => x.id === id); if (s) Object.assign(s, n); }); dlg.close(); zeigen(); },
  async name(f) { const n = f.name.trim(); if (!n) throw new B.Meldung('Bitte einen Namen eingeben.'); await B.aendern((b) => { b.name = n; }); dlg.close(); toast('Gespeichert. Der neue Name gilt für neue Einladungen.'); },
  async pwneu(f) { pwPruefen(f); await B.passwort(f.pw); dlg.close(); toast('Das Passwort ist geändert und gilt auf allen Geräten.'); },
};
function angaben(f) { const name = f.name.trim(), faecher = [].concat(f.faecher || []); if (!name) throw new B.Meldung('Bitte einen Namen eingeben.'); if (!faecher.length) throw new B.Meldung('Bitte mindestens ein Fach wählen.'); return { name, klasse: f.klasse, faecher }; }
function confirmText(k, t) { if (k.dataset.sicher) return true; k.dataset.sicher = '1'; k.textContent = t; return false; }
const textVon = (x) => { if (x instanceof B.Meldung) return x.message; console.error(x); return 'Das hat nicht geklappt. Bitte noch einmal versuchen.'; };

document.addEventListener('click', async (e) => {
  const k = e.target.closest('[data-a]'); if (!k || k.disabled) return;
  try { k.disabled = true; await AKTION[k.dataset.a].call(k); } catch (x) { toast(textVon(x)); } finally { k.disabled = false; }
});
document.addEventListener('submit', async (e) => {
  e.preventDefault(); const f = e.target, k = $('button.haupt,button:not([type=button])', f), werte = {};
  for (const [n, v] of new FormData(f)) werte[n] = n === 'faecher' ? [...(werte[n] || []), v] : v;
  $('.fehler', f).textContent = ''; k.disabled = true;
  try { await FORM[f.dataset.f](werte); } catch (x) { $('.fehler', f).textContent = textVon(x); } finally { k.disabled = false; }
});
// Der Ersatzschlüssel wird nur einmal gezeigt: nicht aus Versehen mit Esc schließen
dlg.addEventListener('cancel', (e) => { if (dlg.dataset.fest) e.preventDefault(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && dlg.dataset.fest) e.preventDefault(); }, true);
addEventListener('hashchange', () => { zeitraum = 'stunde'; zeigen(true); });

/* Nach zehn Minuten ohne Bedienung sperren; beim Zurückkommen neu laden */
let zuletzt = Date.now();
for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(e, () => { zuletzt = Date.now(); }, { passive: true });
const ruhe = () => { if (B.offen() && !dlg.dataset.fest && Date.now() - zuletzt > RUHE) { sperren(); return true; } return false; };
setInterval(ruhe, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !ruhe() && B.offen() && daten) holen(true); });
start();
