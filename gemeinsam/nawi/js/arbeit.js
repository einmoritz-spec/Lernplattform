// Probearbeit: Themen aussuchen, alle Aufgaben ohne Rückmeldung bearbeiten, dann abgeben. Punkte, Note, Auswertung je Thema.
import { $, $$, txt, esc, icon, mische } from './kern.js';
import { bildHtml } from './bild.js';
import { fertig } from './arten.js';
import { ziehe, loesungsweg } from './uebung.js';

const PUNKTE = { leicht: 1, mittel: 2, schwer: 3 };
const MISCHUNG = { grund: ['Grundlagen', ['leicht', 'leicht', 'mittel']], arbeit: ['Wie in der Arbeit', ['leicht', 'mittel', 'mittel', 'schwer']], schwer: ['Anspruchsvoll', ['mittel', 'schwer', 'schwer']] };
const NOTEN = [[92, '1', 'sehr gut'], [77, '2', 'gut'], [60, '3', 'befriedigend'], [45, '4', 'ausreichend'], [20, '5', 'mangelhaft'], [0, '6', 'ungenügend']];
const OBERSTUFE = [95, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 40, 33, 27, 20]; // Prozent für 15 bis 1 Punkte
export function note(p, oben) { if (!oben) { const [, n, w] = NOTEN.find(([g]) => p >= g); return { kurz: n, lang: w }; } const i = OBERSTUFE.findIndex((g) => p >= g); return { kurz: String(i < 0 ? 0 : 15 - i), lang: 'Notenpunkte' }; }
const zeit = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function arbeitSeite(el, { F, S, arten, lade, start, gruppen }) {
  const w = { stufe: start.stufe, themen: new Set(start.themen), n: 8, mix: 'arbeit', uhr: true };
  let takt = 0, tot = false;
  const weg = () => { tot = true; clearInterval(takt); removeEventListener('beforeunload', warnen); };
  const warnen = (e) => { e.preventDefault(); e.returnValue = ''; };

  function wahl() {
    const gr = gruppen(w.stufe);
    el.innerHTML = `<div class="seite pa"><h1 class="gross">Probearbeit</h1><p class="th-unter">Alle Aufgaben am Stück, Rückmeldung erst nach der Abgabe.</p>
      <div class="pa-spalten"><section class="karte-weiss"><div class="pa-kopf"><h2>Themen</h2><div class="stufen" data-p="stufe">${F.stufen.filter((s) => F.themen.some((t) => t.stufe === s.id)).map((s) => `<button type="button" data-k="${s.id}" class="${s.id === w.stufe ? 'aktiv' : ''}">${esc(s.titel)}</button>`).join('')}</div></div>
        ${gr.map(({ b, l }) => `<div class="pa-gruppe" style="--farbe:${b.farbe || F.farbe}"><button type="button" data-alle="${b.id}">${txt(b.titel)}</button><div>${l.map((t) => `<button type="button" class="pa-thema${w.themen.has(t.id) ? ' an' : ''}" data-t="${t.id}" aria-pressed="${w.themen.has(t.id)}">${txt(t.titel)}</button>`).join('')}</div></div>`).join('')}</section>
      <aside class="karte-weiss pa-start"><h3>Aufgaben</h3><div class="stufen" data-p="n">${[5, 8, 12, 16].map((n) => `<button type="button" data-k="${n}" class="${n === w.n ? 'aktiv' : ''}">${n}</button>`).join('')}</div>
        <h3>Schwierigkeit</h3><div class="stufen pa-mix" data-p="mix">${Object.entries(MISCHUNG).map(([k, [n]]) => `<button type="button" data-k="${k}" class="${k === w.mix ? 'aktiv' : ''}">${n}</button>`).join('')}</div>
        <label class="sim-schalter"><input type="checkbox" data-uhr ${w.uhr ? 'checked' : ''}><span>Mit Zeitvorgabe</span></label>
        <button type="button" class="knopf haupt" data-los ${w.themen.size ? '' : 'disabled'}>Arbeit beginnen</button><p>${w.themen.size ? `${w.themen.size} ${w.themen.size === 1 ? 'Thema' : 'Themen'}, ${w.uhr ? `${minuten()} Minuten` : 'ohne Uhr'}` : 'Wähle mindestens ein Thema.'}</p></aside></div></div>`;
    $$('[data-p] button', el).forEach((k) => { k.onclick = () => { const p = k.parentElement.dataset.p; if (p === 'stufe' && w.stufe !== k.dataset.k) w.themen.clear(); w[p] = p === 'n' ? +k.dataset.k : k.dataset.k; wahl(); }; });
    $$('[data-t]', el).forEach((k) => { k.onclick = () => { if (!w.themen.delete(k.dataset.t)) w.themen.add(k.dataset.t); wahl(); }; });
    $$('[data-alle]', el).forEach((k) => { k.onclick = () => { const l = gr.find((g) => g.b.id === k.dataset.alle).l, alle = l.every((t) => w.themen.has(t.id)); l.forEach((t) => (alle ? w.themen.delete(t.id) : w.themen.add(t.id))); wahl(); }; });
    $('[data-uhr]', el).onchange = (e) => { w.uhr = e.target.checked; wahl(); };
    $('[data-los]', el).onclick = los;
  }
  const minuten = () => Math.round((w.n * { grund: 1.5, arbeit: 2.5, schwer: 3.5 }[w.mix]) / 5) * 5 || 5;

  async function los() {
    const T = mische(F.themen.filter((t) => w.themen.has(t.id))), I = await Promise.all(T.map(lade)); if (tot) return;
    const auf = [], schon = new Set(), stufen = MISCHUNG[w.mix][1];
    for (let i = 0; i < w.n * 12 && auf.length < w.n; i++) {
      const j = i % T.length, ziel = stufen[auf.length % stufen.length], us = mische(I[j].uebungen.filter((u) => u[ziel]?.length)); if (!us.length) continue;
      const a = fertig(ziehe(us[0][ziel], 1)[0], arten), k = `${a.frage}${JSON.stringify([a.gegeben, a.wert, a.richtig, a.paare, a.gruppen, a.folge])}`;
      if (arten[a.art].selbst || schon.has(k)) continue; schon.add(k); auf.push({ a, t: T[j], p: PUNKTE[ziel] });
    }
    auf.sort((a, b) => a.p - b.p); addEventListener('beforeunload', warnen);
    let i = 0; const von = Date.now(), dauer = w.uhr ? minuten() * 60 : 0, max = auf.reduce((s, x) => s + x.p, 0);
    el.innerHTML = `<div class="ueben pa-lauf"><header class="ue-leiste"><div><small>Probearbeit</small><b data-nr></b></div><span class="pa-uhr" data-zeit></span><button type="button" class="knopf leise" data-ab>Abgeben</button></header><nav class="pa-nummern" aria-label="Aufgaben">${auf.map((_, j) => `<button type="button" data-j="${j}">${j + 1}</button>`).join('')}</nav><div class="aufgabe-karte" data-feld></div><div class="ue-knoepfe"><button type="button" class="knopf leise" data-vor>${icon('zurueck')}Zurück</button><span></span><button type="button" class="knopf haupt" data-weiter></button></div></div>`;
    for (const x of auf) { x.el = document.createElement('div'); x.el.innerHTML = `<p class="ue-von">${txt(x.t.titel)} · ${x.p} ${x.p === 1 ? 'Punkt' : 'Punkte'}</p><div class="ue-frage">${txt(x.a.frage)}</div>${x.a.bild ? bildHtml(x.a.bild) : ''}<div class="ue-feld"></div>`; x.u = arten[x.a.art].baue($('.ue-feld', x.el), x.a, () => stand()); }
    const stand = () => $$('[data-j]', el).forEach((k, j) => { k.className = j === i ? 'jetzt' : ''; if (auf[j].u?.bereit() && auf[j].da) k.classList.add('da'); if (j === i) k.setAttribute('aria-current', 'step'); else k.removeAttribute('aria-current'); });
    const zeig = (j) => { i = j; auf[i].da = true; $('[data-feld]', el).replaceChildren(auf[i].el); $('[data-nr]', el).textContent = `Aufgabe ${i + 1} von ${auf.length}`; $('[data-vor]', el).disabled = !i; $('[data-weiter]', el).innerHTML = i < auf.length - 1 ? `Weiter${icon('pfeil')}` : 'Abgeben'; stand(); scrollTo(0, 0); if (auf[i].u.feld && matchMedia('(pointer: fine)').matches) auf[i].u.feld.focus({ preventScroll: true }); };
    const uhr = () => { const s = (Date.now() - von) / 1000, z = $('[data-zeit]', el); if (!z) return; z.textContent = dauer ? zeit(Math.max(0, dauer - s)) : zeit(s); z.classList.toggle('knapp', !!dauer && dauer - s < 60); if (dauer && s >= dauer) ergebnis('Die Zeit ist um.'); };
    let sicher = false; const ab = (k) => { const offen = auf.filter((x) => !(x.da && x.u.bereit())).length; if (offen && !sicher) { sicher = true; k.textContent = `${offen} noch offen. Trotzdem abgeben?`; setTimeout(() => { sicher = false; if (k.isConnected) { if (k.dataset.ab !== undefined) k.textContent = 'Abgeben'; else if (i === auf.length - 1) k.textContent = 'Abgeben'; } }, 4000); return; } ergebnis(); };
    $$('[data-j]', el).forEach((k) => { k.onclick = () => zeig(+k.dataset.j); });
    $('[data-vor]', el).onclick = () => zeig(i - 1); $('[data-ab]', el).onclick = (e) => ab(e.currentTarget);
    $('[data-weiter]', el).onclick = (e) => (i < auf.length - 1 ? zeig(i + 1) : ab(e.currentTarget));
    el.onkeydown = (e) => { if (e.key === 'Enter' && e.target.matches('input') && i < auf.length - 1) { e.preventDefault(); zeig(i + 1); } };
    zeig(0); uhr(); takt = setInterval(uhr, 500);

    function ergebnis(vorab = '') {
      clearInterval(takt); removeEventListener('beforeunload', warnen); el.onkeydown = null; const s = (Date.now() - von) / 1000;
      for (const x of auf) { const da = x.da && x.u.bereit(); let r = { ok: false }; if (da) { try { r = x.u.pruefe(); } catch (e) { console.error(e); } } x.ok = r.ok; x.offen = !da; x.hin = da && !r.ok ? r.hinweis : ''; x.u.sperre(); S.aufgabe(); }
      const p = auf.filter((x) => x.ok).reduce((a, x) => a + x.p, 0), pr = max ? Math.round((100 * p) / max) : 0, oben = Math.max(...F.stufen.find((q) => q.id === w.stufe).klassen) > 10, n = note(pr, oben);
      const je = T.map((t) => { const l = auf.filter((x) => x.t === t); return { t, p: l.filter((x) => x.ok).reduce((a, x) => a + x.p, 0), m: l.reduce((a, x) => a + x.p, 0) }; }).filter((x) => x.m).sort((a, b) => a.p / a.m - b.p / b.m);
      el.innerHTML = `<div class="ueben pa-ende"><div class="aufgabe-karte ue-ende"><p class="pa-vorab">${vorab}</p><div class="ue-ring" style="--p:${p / max}"><b>${n.kurz}</b></div><h2>${p} von ${max} Punkten</h2><p>${esc(n.lang)}, ${pr} %, ${zeit(s)} Minuten. Der Notenschlüssel ist eine Orientierung, deine Lehrkraft kann anders bewerten.</p><div class="ue-ende-knoepfe"><button type="button" class="knopf haupt" data-neu>${icon('nochmal')}Neue Arbeit</button><button type="button" class="knopf leise" data-wahl>Themen ändern</button></div></div>
        <h2>Nach Themen</h2><div class="ls-liste">${je.map((x) => `<a href="#/t/${x.t.id}${x.p < x.m ? '/ueben' : ''}" style="--farbe:var(--fach)"><span><b>${txt(x.t.titel)}</b><small>${x.p === x.m ? 'sitzt' : 'weiter üben'}</small></span><span class="ls-balken"><i style="width:${(100 * x.p) / x.m}%"></i></span><em>${x.p} von ${x.m} Punkten</em></a>`).join('')}</div>
        <h2>Alle Aufgaben</h2><div class="pa-loesungen"></div></div>`;
      const L = $('.pa-loesungen', el);
      auf.forEach((x, j) => { const d = document.createElement('details'); d.className = `t-mehr ${x.ok ? 'pa-ok' : 'pa-nein'}`; d.innerHTML = `<summary><span>${icon(x.ok ? 'ok' : 'zu')}Aufgabe ${j + 1} · ${txt(x.t.titel)}</span><em>${x.ok ? x.p : 0}/${x.p}</em>${icon('runter')}</summary><div></div>`; const f = d.lastElementChild; $('.ue-von', x.el)?.remove(); f.append(x.el); f.insertAdjacentHTML('beforeend', `<div class="ue-rueck ${x.ok ? 'richtig' : 'gezeigt'}">${x.offen ? '<b>Nicht bearbeitet.</b>' : ''}${x.hin ? `<p>${txt(x.hin)}</p>` : ''}<p><b>Lösung:</b> ${arten[x.a.art].loesung(x.a)}</p>${loesungsweg(x.a)}</div>`); L.append(d); });
      $('[data-neu]', el).onclick = los; $('[data-wahl]', el).onclick = wahl; scrollTo(0, 0);
    }
  }
  wahl();
  return weg;
}
