// Klassenarbeiten: Konfigurator, Vorschau, Arbeit, Auswertung (Router-Einstieg)

import { icon } from '../ui/icons.js';
import { jgTitel } from '../daten.js';
import { mitFormeln } from '../ui/formel.js';
import { plane, zuCode, ausCode, baue, DAUER, NIVEAU, STANDARD } from './zusammenstellen.js';
import { hatArbeit, katalog, TYPEN, istKurz, lieseKurzId, kurzId, unterthemen } from './bausteine.js';
import { arbeitAnsicht, texZeilen, zeigeGrafik, zeigeBalken } from './ansicht.js';
import { auswertung } from './auswertung.js';
import { druckSeite } from './druck.js';
import { istPruefung, gewertet, TITEL } from '../pruefung/form.js';
import { pruefungStart } from '../pruefung/index.js';

const OPT = {
  d: [[30, '30 min'], [45, '45 min'], [90, '90 min']],
  n: Object.entries(NIVEAU).map(([k, v]) => [k, v.titel]),
  h: [['tr', 'Taschenrechner erlaubt'], ['teilA', 'Teil A ohne Rechner'], ['ohne', 'Ganz ohne']],
  m: [['arbeit', 'Klassenarbeit'], ['ueben', 'Übungsmodus']],
};
const seg = (name, wert) => `<div class="segment arb-seg" data-f="${name}">${OPT[name].map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(wert) ? 'aktiv' : ''}">${t}</button>`).join('')}</div>`;

// Rückgabe: Aufräum-Funktion
export async function arbeitSeite(host, teile, ktx) {
  const { speicher, sichern } = ktx;
  speicher.arbeiten ||= { konfig: { ...STANDARD } };
  const [a, b] = teile;
  if (!a || a === 't') return konfigurator(host, ktx, a === 't' ? b : null);
  if (a === 'ergebnis') {
    const e = speicher.verlauf.find((x) => x.eid === b && x.art === 'arbeit');
    const arbeit = e && ausCode(e.code);
    if (!arbeit) { location.replace('#/arbeit'); return null; }
    const gebaut = await baue(arbeit).catch(() => null);
    if (!gebaut) return kaputt(host);
    const g = gewertet(gebaut, e.antworten, e.wahl);
    auswertung(host, g.b, { ...e, antworten: g.antworten }, ktx);
    return null;
  }
  const arbeit = ausCode(a);
  const gebaut = arbeit && await baue(arbeit).catch(() => null);
  if (!gebaut) return kaputt(host);
  if (b === 'start') {
    let l = speicher.arbeiten.laufend;
    // eine andere angefangene Arbeit nicht stillschweigend überschreiben: erst fragen (Vorschau)
    if (l && l.code !== a && hatAntworten(l)) { location.replace(`#/arbeit/${a}`); return null; }
    if (!l || l.code !== a) l = speicher.arbeiten.laufend = { code: a, start: Date.now(), antworten: {}, ...(gebaut.x ? { pruefung: gebaut.x } : {}) };
    sichern();
    return arbeitAnsicht(host, gebaut, ktx, { code: a, laufend: l });
  }
  if (b === 'druck') return druckSeite(host, gebaut, a);
  if (istPruefung(gebaut)) { pruefungStart(host, gebaut, a, ktx, laufendHTML, laufendKnoepfe); startKnopf(host, a, ktx); return null; }
  return vorschau(host, gebaut, a, ktx);
}

const kaputt = (host) => {
  host.innerHTML = `<section class="arb arb-konfig"><header class="arb-leiste"><h1>Klassenarbeit</h1></header>
    <div class="arb-karte-gross"><p class="arb-text">Diese Arbeit lässt sich nicht öffnen. Der Link ist unvollständig oder veraltet.</p><a class="knopf haupt gross" href="#/arbeit">Neue Klassenarbeit erstellen</a></div></section>`;
  return null;
};
const hatAntworten = (l) => Object.keys(l?.antworten || {}).length > 0;
const seit = (ms) => new Date(ms).toLocaleString('de-DE', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

// Hinweis auf eine angefangene Arbeit mit „Weiterschreiben“ und „Verwerfen“
const laufendHTML = (l) => `<div class="arb-laufend"><span><b>Du hast eine angefangene ${TITEL[l.pruefung] || 'Arbeit'}.</b><small>Begonnen am ${seit(l.start)} Uhr. ${Object.keys(l.antworten || {}).length} ${Object.keys(l.antworten || {}).length === 1 ? 'Antwort ist' : 'Antworten sind'} gespeichert.</small></span>
  <a class="knopf haupt" href="#/arbeit/${l.code}/start">${icon('play')}Weiterschreiben</a><button type="button" class="knopf" data-verwerfen>Verwerfen</button></div>`;
function laufendKnoepfe(host, { speicher, sichern }) {
  const bt = host.querySelector('[data-verwerfen]'); if (!bt) return;
  bt.onclick = () => {
    if (!bt.dataset.sicher) { bt.dataset.sicher = '1'; bt.textContent = 'Wirklich verwerfen?'; return; }
    delete speicher.arbeiten.laufend; sichern(); bt.closest('.arb-laufend').remove();
    const start = host.querySelector('#arbStart'); if (start) start.innerHTML = `${icon('play')}Starten`;
  };
}

// ---------- Konfigurator ----------
function konfigurator(host, ktx, vorThema) {
  const { speicher, sichern, alleThemen, BEREICHE } = ktx;
  const k = speicher.arbeiten.konfig = { ...STANDARD, ...speicher.arbeiten.konfig };
  if (vorThema && hatArbeit(vorThema)) k.themen = [vorThema];
  k.themen = (k.themen || []).filter(hatArbeit);
  const themen = alleThemen().filter((t) => hatArbeit(t.id));
  k.teile ||= {};
  const kurzTitel = (x) => x.replace(/\s+[–-]\s+.*$/, '');
  const unter = (t) => {
    const namen = Object.fromEntries(t.module.filter((m) => m.id).map((m) => [m.id, kurzTitel(m.titel)]));
    return unterthemen(t.id).map((id) => [id, namen[id] || (id.startsWith('text-') ? 'Textaufgaben' : id)]);
  };
  const teileHTML = (t) => {
    const u = unter(t);
    if (u.length < 2) return '';
    const wahl = k.teile[t.id];
    return `<div class="arb-unter" data-t="${t.id}" ${k.themen.includes(t.id) ? '' : 'hidden'}><button type="button" data-u="*" class="alle${wahl ? '' : ' an'}">Alle</button>${u.map(([id, titel]) => `<button type="button" data-u="${id}" class="${wahl?.includes(id) ? 'an' : ''}">${titel}</button>`).join('')}</div>`;
  };
  host.innerHTML = `<section class="arb arb-konfig">
    <header class="arb-leiste"><h1>Klassenarbeit erstellen</h1></header>
    ${speicher.arbeiten.laufend ? laufendHTML(speicher.arbeiten.laufend) : ''}
    <div class="arb-karte-gross">
      <h2>Themen</h2>
      <label class="arb-suche">${icon('suche')}<input type="search" placeholder="Thema suchen …" id="arbSuche"></label>
      <div class="arb-themen" id="arbThemen">${BEREICHE.map((b) => {
        const ts = themen.filter((t) => t.bereich === b.id);
        if (!ts.length) return '';
        return `<details class="arb-gruppe" style="--farbe:${b.farbe}"><summary><i></i>${b.titel}<small data-z="${b.id}"></small></summary>
          ${ts.map((t) => `<label class="arb-thema" data-q="${(t.titel + ' ' + t.inhalte).toLowerCase()}"><input type="checkbox" value="${t.id}" ${k.themen.includes(t.id) ? 'checked' : ''}><span><b>${t.titel}</b><small>Klasse ${jgTitel(t.jahrgang)}</small></span></label>${teileHTML(t)}`).join('')}</details>`;
      }).join('')}</div>
      <div class="arb-reihen">
        <div><h3>Dauer</h3>${seg('d', k.d)}</div>
        <div><h3>Niveau</h3>${seg('n', k.n)}</div>
        <div><h3>Hilfsmittel</h3>${seg('h', k.h)}</div>
        <div><h3>Ablauf</h3>${seg('m', k.m)}</div>
      </div>
      <button class="knopf haupt gross" id="arbBauen">${icon('liste')}Zusammenstellen</button>
      <p class="arb-hinweis" id="arbHinweis">Wähle mindestens ein Thema.</p>
    </div>
  </section>`;
  laufendKnoepfe(host, ktx);
  const zaehle = () => {
    k.themen = [...host.querySelectorAll('#arbThemen input:checked')].map((i) => i.value);
    host.querySelectorAll('[data-z]').forEach((s) => { const n = s.closest('details').querySelectorAll('input:checked').length; s.textContent = n ? `${n} gewählt` : ''; });
    host.querySelector('#arbBauen').disabled = !k.themen.length;
    host.querySelector('#arbHinweis').hidden = !!k.themen.length;
    host.querySelectorAll('.arb-unter').forEach((d) => { d.hidden = !k.themen.includes(d.dataset.t); });
    sichern();
  };
  host.querySelector('#arbThemen').addEventListener('click', (e) => {
    const bt = e.target.closest('[data-u]'); if (!bt) return;
    const box = bt.parentElement, t = box.dataset.t;
    const alleK = box.querySelector('[data-u="*"]');
    const einz = [...box.querySelectorAll('[data-u]:not([data-u="*"])')];
    if (bt === alleK) einz.forEach((x) => x.classList.remove('an'));
    else bt.classList.toggle('an');
    let wahl = einz.filter((x) => x.classList.contains('an')).map((x) => x.dataset.u);
    if (wahl.length === einz.length) { einz.forEach((x) => x.classList.remove('an')); wahl = []; }
    alleK.classList.toggle('an', !wahl.length);
    if (wahl.length) k.teile[t] = wahl; else delete k.teile[t];
    sichern();
  });
  host.querySelectorAll('.arb-gruppe').forEach((d) => { if (d.querySelector('input:checked')) d.open = true; });
  zaehle();
  host.querySelector('#arbThemen').addEventListener('change', zaehle);
  host.querySelector('#arbSuche').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    host.querySelectorAll('.arb-thema').forEach((l) => { l.hidden = !!q && !l.dataset.q.includes(q); const tb = l.nextElementSibling; if (tb?.classList.contains('arb-unter')) tb.style.display = l.hidden ? 'none' : ''; });
    host.querySelectorAll('.arb-gruppe').forEach((d) => { const sicht = [...d.querySelectorAll('.arb-thema')].some((l) => !l.hidden); d.hidden = !sicht; if (q && sicht) d.open = true; });
  });
  host.querySelectorAll('.arb-seg').forEach((s) => s.addEventListener('click', (e) => {
    const bt = e.target.closest('[data-v]'); if (!bt) return;
    const n = s.dataset.f; k[n] = n === 'd' ? +bt.dataset.v : bt.dataset.v; sichern();
    s.querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('aktiv', x === bt));
  }));
  if (vorThema) {
    // „Teste dich“: das gewählte Thema in der Liste sichtbar machen
    const box = host.querySelector('#arbThemen'), el = box.querySelector(`input[value="${vorThema}"]`)?.closest('label');
    if (el) requestAnimationFrame(() => { box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - 48; });
  }
  host.querySelector('#arbBauen').onclick = async (ev) => {
    const bt = ev.currentTarget; bt.disabled = true; bt.textContent = 'Wird zusammengestellt …';
    const arbeit = await plane({ themen: k.themen, teile: Object.fromEntries(Object.entries(k.teile || {}).filter(([t]) => k.themen.includes(t))), d: k.d, n: k.n, h: k.h, m: k.m });
    location.hash = `#/arbeit/${zuCode(arbeit)}`;
  };
  return null;
}

// Starten: eine andere angefangene Arbeit nur nach Rückfrage verwerfen
function startKnopf(host, code, { speicher, sichern }) {
  host.querySelector('#arbStart').onclick = (e) => {
    const alt = speicher.arbeiten.laufend;
    if (!alt || alt.code === code || !hatAntworten(alt)) return;
    e.preventDefault();
    const bt = e.currentTarget;
    if (!bt.dataset.sicher) { bt.dataset.sicher = '1'; bt.textContent = 'Alte Arbeit verwerfen und starten?'; return; }
    delete speicher.arbeiten.laufend; sichern();
    location.hash = `#/arbeit/${code}/start`;
  };
}

// ---------- Vorschau ----------
function vorschau(host, b, code, ktx) {
  const { flash, speicher, sichern } = ktx;
  const l = speicher.arbeiten.laufend;
  const diese = l?.code === code;
  const zuKurz = b.aufgaben.reduce((s, a) => s + a.pt, 0) < DAUER[b.d].pt * 0.7;
  const umbauen = (p) => { location.hash = `#/arbeit/${zuCode({ ...b, p })}`; };
  const titelVon = (a) => (a.typ === 'kurz' ? 'Kurzaufgaben' : `${TYPEN[a.typ]}`);
  const gesamt = b.aufgaben.reduce((s, a) => s + a.pt, 0);
  host.innerHTML = `<section class="arb arb-vorschau">
    <header class="arb-leiste"><a class="zurueck" href="#/arbeit">${icon('zurueck')}Einstellungen</a><h1>Vorschau</h1>
      <span class="arb-pt">${gesamt} Punkte · ${b.d} min · ${NIVEAU[b.n]?.titel || ''}</span></header>
    ${l && !diese ? laufendHTML(l) : ''}
    ${zuKurz ? `<p class="arb-hinweis warn">Für ${b.d} Minuten gibt es zu dieser Auswahl nicht genug Aufgaben. Wähle mehr Themen oder eine kürzere Dauer.</p>` : ''}
    <div class="arb-vliste">${b.aufgaben.map((a, i) => `<article class="arb-vkarte">
      <header><b>Aufgabe ${i + 1}</b><span class="arb-typ">${titelVon(a)}</span><span class="arb-p">${a.pt} P</span>
        <span class="arb-vwerk">
          <button data-akt="neu" data-i="${i}" data-tip="Neu würfeln" aria-label="Neu würfeln">${icon('shuffle')}</button>
          ${a.typ !== 'kurz' ? `<button data-akt="tausch" data-i="${i}" data-tip="Andere Aufgabe" aria-label="Andere Aufgabe">${icon('reset')}</button>
          <button data-akt="weg" data-i="${i}" data-tip="Entfernen" aria-label="Entfernen">${icon('close')}</button>` : ''}
        </span></header>
      <div class="arb-vtext">${a.grafik || a.balken || a.raum ? `<div class="arb-vbild" id="vb${i}"></div>` : ''}${a.typ === 'kurz' ? `<ol>${a.teile.map((t) => `<li>${mitFormeln(t.step.frage)}</li>`).join('')}</ol>` : `<p>${mitFormeln(a.text || '')}</p>${texZeilen(a.tex)}<ul class="arb-vteile">${a.teile.map((t) => `<li>${mitFormeln(t.step.frage)}<em>${t.p} P</em>${t.step.eingabe.reihen ? `<div class="arb-vreihen">${t.step.eingabe.reihen.map((r) => `<div>${mitFormeln(r.label)}</div>`).join('')}</div>` : ''}</li>`).join('')}</ul>`}</div>
    </article>`).join('')}</div>
    <div class="arb-aktionen">
      <a class="knopf haupt gross" id="arbStart" href="#/arbeit/${code}/start">${icon('play')}${diese ? 'Weiterschreiben' : 'Starten'}</a>
      <a class="knopf" href="#/arbeit/${code}/druck">${icon('tabelle')}Drucken</a>
      <button class="knopf" id="arbTeilen">${icon('share')}Link kopieren</button>
      <button class="knopf" id="arbNeuAlles">${icon('reset')}Neu zusammenstellen</button>
    </div>
  </section>`;
  laufendKnoepfe(host, ktx);
  startKnopf(host, code, ktx);
  b.aufgaben.forEach((a, i) => {
    const h = host.querySelector(`#vb${i}`); if (!h) return;
    if (a.grafik) zeigeGrafik(h, a.grafik);
    else if (a.balken) zeigeBalken(h, a.balken);
    else if (a.raum) import('../ui/raum.js').then(({ Raum3D }) => new Raum3D(h).setze(a.raum.objekte, { bereich: a.raum.bereich })).catch(() => {});
  });
  host.querySelector('.arb-vliste').addEventListener('click', async (e) => {
    const bt = e.target.closest('[data-akt]'); if (!bt) return;
    const i = +bt.dataset.i, p = b.p.map((x) => [...x]);
    if (bt.dataset.akt === 'neu') p[i][1] = Math.floor(Math.random() * 2 ** 31);
    if (bt.dataset.akt === 'weg') { if (p.length < 3) { flash('Mindestens zwei Aufgaben nötig'); return; } p.splice(i, 1); }
    if (bt.dataset.akt === 'tausch') {
      const kat = await katalog(b.themen, b.teile || {});
      const typ = b.aufgaben[i].typ;
      const frei = kat.filter((x) => x.typ === typ && !p.some((q) => q[0] === x.id));
      const alt = frei.length ? frei : kat.filter((x) => x.typ === typ && x.id !== p[i][0]);
      if (!alt.length) { flash('Keine andere Aufgabe dieser Art'); return; }
      p[i] = [alt[Math.floor(Math.random() * alt.length)].id, Math.floor(Math.random() * 2 ** 31)];
    }
    umbauen(p);
  });
  host.querySelector('#arbTeilen').onclick = async () => {
    const url = location.href.replace(/\/start$/, '');
    try { await navigator.clipboard.writeText(url); flash('Link kopiert'); } catch { prompt('Link kopieren:', url); }
  };
  host.querySelector('#arbNeuAlles').onclick = async (ev) => {
    ev.currentTarget.disabled = true;
    const neu = await plane({ themen: b.themen, teile: b.teile, d: b.d, n: b.n, h: b.h, m: b.m });
    location.hash = `#/arbeit/${zuCode(neu)}`;
  };
  return null;
}
void istKurz; void lieseKurzId; void kurzId; void DAUER;
