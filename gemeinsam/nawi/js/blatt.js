// Arbeitsblatt zum Drucken aus den Übungen eines Themas, mit Lösungen auf einer eigenen Seite
import { $, $$, txt, esc, icon } from './kern.js';
import { bildHtml } from './bild.js';
import { fertig } from './arten.js';
import { STUFEN, ziehe, loesungsweg } from './uebung.js';

export function blattSeite(el, thema, inhalt, arten, fach) {
  const w = { ueb: new Set(inhalt.uebungen.map((u) => u.id)), stufe: 'mittel', n: 6, los: true };
  let auf = [];
  const wuerfeln = () => {
    const l = inhalt.uebungen.filter((u) => w.ueb.has(u.id) && u[w.stufe]?.length), je = Math.ceil(w.n / Math.max(1, l.length));
    auf = l.flatMap((u) => ziehe(u[w.stufe], je)).slice(0, w.n).map((a) => fertig(a, arten));
  };
  const seite = () => `<div class="bl-seite"><header><h1>${txt(thema.titel)}</h1><p><span>Name: <i></i></span><span>Datum: <i></i></span></p></header>
    ${auf.length ? `<ol class="bl-aufgaben">${auf.map((a) => `<li><div>${txt(a.frage)}</div>${a.bild ? bildHtml(a.bild, { druck: true }) : ''}${arten[a.art].druck(a)}</li>`).join('')}</ol>` : '<p>Wähle links mindestens eine Übung.</p>'}</div>
    ${w.los && auf.length ? `<div class="bl-seite bl-loesungen"><header><h1>Lösungen: ${txt(thema.titel)}</h1></header><ol class="bl-aufgaben">${auf.map((a) => `<li><b>${arten[a.art].loesung(a)}</b>${loesungsweg(a)}</li>`).join('')}</ol></div>` : ''}`;
  const zeig = () => { $('.bl-vorschau', el).innerHTML = seite(); };
  el.innerHTML = `<div class="seite blatt"><aside class="bl-leiste"><a class="zurueck" href="#/t/${thema.id}/ueben">${icon('zurueck')}${txt(thema.titel)}</a><h1>Arbeitsblatt</h1>
    <h3>Übungen</h3>${inhalt.uebungen.map((u) => `<label class="bl-haken"><input type="checkbox" value="${esc(u.id)}" checked><span>${txt(u.titel)}</span></label>`).join('')}
    <h3>Stufe</h3><div class="stufen" data-b="stufe">${Object.entries(STUFEN).map(([k, n]) => `<button type="button" data-k="${k}" class="${k === w.stufe ? 'aktiv' : ''}">${n}</button>`).join('')}</div>
    <h3>Aufgaben</h3><div class="stufen" data-b="n">${[4, 6, 8, 10].map((n) => `<button type="button" data-k="${n}" class="${n === w.n ? 'aktiv' : ''}">${n}</button>`).join('')}</div>
    <label class="bl-haken"><input type="checkbox" data-los checked><span>Lösungen mitdrucken</span></label>
    <button type="button" class="knopf leise" data-neu>${icon('misch')}Andere Aufgaben</button><button type="button" class="knopf haupt" data-druck>${icon('drucken')}Drucken</button></aside><div class="bl-vorschau"></div></div>`;
  wuerfeln(); zeig();
  $$('.bl-haken input[value]', el).forEach((x) => { x.onchange = () => { if (x.checked) w.ueb.add(x.value); else w.ueb.delete(x.value); wuerfeln(); zeig(); }; });
  $('[data-los]', el).onchange = (e) => { w.los = e.target.checked; zeig(); };
  $$('[data-b] button', el).forEach((k) => { k.onclick = () => { const b = k.parentElement.dataset.b; w[b] = b === 'n' ? +k.dataset.k : k.dataset.k; $$('button', k.parentElement).forEach((x) => x.classList.toggle('aktiv', x === k)); wuerfeln(); zeig(); }; });
  $('[data-neu]', el).onclick = () => { wuerfeln(); zeig(); };
  $('[data-druck]', el).onclick = () => print();
}
