// Bausteine der Erklärung: macht aus den Einträgen in abschnitte[].teile HTML und hängt Module ein
import { $, $$, txt, esc, formel, icon } from './kern.js';
import { bildHtml, quelleHtml } from './bild.js';

// 3D-Modelle der Grundschule: Name → [Ordner, Funktion, Stylesheet]
const MODELLE = { auge: ['auge', 'auge', 'zerleg'], ohr: ['ohr', 'ohr', 'zerleg'], koerper: ['koerper', 'koerper', 'zerleg'], zahn: ['zahn', 'zahn', 'zerleg'], bluete: ['bluete', 'bluete', 'zerleg'], dampfmaschine: ['dampfmaschine', 'dampfmaschine', 'zerleg'], bohne: ['bohne', 'bohne', 'bohne'], 'erde-mond': ['erde-mond', 'erdeMond', 'erde-mond'], berge: ['berge', 'berge', 'berge'] };
export const MODELL_NAMEN = Object.keys(MODELLE);

export function teilHtml(t) {
  if (typeof t === 'string') return /^\s*<(ul|ol|table|p|h3|div)\b/.test(t) ? txt(t) : `<p>${txt(t)}</p>`;
  switch (t.art) {
    case 'merke': return `<div class="t-merke"><b>${esc(t.titel || 'Merke')}</b><p>${String(t.text).split('\n').map(txt).join('<br>')}</p></div>`;
    case 'formel': return `<div class="t-formel"><div class="t-tex">${formel(t.tex, true)}</div>${t.groessen ? `<dl>${t.groessen.map(([s, n, e]) => `<div><dt>${txt(`$${s}$`)}</dt><dd>${txt(n)}${e ? ` <i>in ${txt(e)}</i>` : ''}</dd></div>`).join('')}</dl>` : ''}${t.text ? `<p>${txt(t.text)}</p>` : ''}</div>`;
    case 'bild': return bildHtml(t);
    case 'punkte': return `<div class="t-punkte" data-punkte>${bildHtml(t, { punkte: t.punkte })}<div class="t-punkt-text" aria-live="polite"><span>Tippe auf einen Punkt.</span></div></div>`;
    case 'liste': return `<${t.nummern ? 'ol' : 'ul'} class="t-liste">${t.punkte.map((p) => `<li>${txt(p)}</li>`).join('')}</${t.nummern ? 'ol' : 'ul'}>`;
    case 'tabelle': return `<div class="t-tabelle"><table>${t.titel ? `<caption>${txt(t.titel)}</caption>` : ''}${t.kopf ? `<thead><tr>${t.kopf.map((k) => `<th>${txt(k)}</th>`).join('')}</tr></thead>` : ''}<tbody>${t.zeilen.map((z) => `<tr>${z.map((x, i) => (i ? `<td>${txt(x)}</td>` : `<th scope="row">${txt(x)}</th>`)).join('')}</tr>`).join('')}</tbody></table>${quelleHtml(t.quelle)}</div>`;
    case 'beispiel': return `<details class="t-beispiel"><summary><span><b>Beispiel</b>${txt(t.aufgabe)}</span>${icon('runter')}</summary><ol>${t.schritte.map((s) => `<li>${txt(s)}</li>`).join('')}</ol></details>`;
    case 'irrtum': return `<div class="t-irrtum"><p><b>Häufiger Irrtum</b>${txt(t.falsch)}</p><p><b>Richtig ist</b>${txt(t.richtig)}</p></div>`;
    case 'mehr': return `<details class="t-mehr"><summary><span>${txt(t.titel)}</span>${icon('runter')}</summary><div>${t.teile.map(teilHtml).join('')}</div></details>`;
    case 'frage': return `<div class="t-frage" data-frage></div>`;
    case 'modul': return `<div class="t-modul" data-modul="${esc(t.id || '')}">${t.titel ? `<h3>${txt(t.titel)}</h3>` : ''}${t.text ? `<p>${txt(t.text)}</p>` : ''}<div class="t-modul-feld"></div></div>`;
    case 'modell': return `<div class="t-modul t-modell" data-modell="${esc(t.id)}">${t.titel ? `<h3>${txt(t.titel)}</h3>` : ''}<div class="t-modell-feld"><img src="../grundschule/modelle/${esc(MODELLE[t.id]?.[0])}/vorschau.webp" alt="" loading="lazy"><button type="button" class="knopf haupt">${icon('raum')}In 3D öffnen</button></div></div>`;
    default: throw new Error(`Unbekannter Baustein: ${t.art}`);
  }
}
// alle Einträge flach, in derselben Reihenfolge wie im HTML
export const flach = (teile) => teile.flatMap((t) => (t.art === 'mehr' ? [t, ...flach(t.teile)] : [t]));

// Nach dem Einsetzen: Punkte, Fragen, Module, 3D. Gibt eine Aufräumfunktion zurück.
export function belebe(el, teile, fach, frage) {
  const weg = [], l = flach(teile); let zu = false;
  const nimm = (art) => l.filter((t) => t.art === art);
  const P = nimm('punkte'), Q = nimm('frage'), M = nimm('modul'), D = nimm('modell');
  $$('[data-punkte]', el).forEach((b, i) => {
    const kn = $$('.bild-punkt', b), feld = $('.t-punkt-text', b);
    kn.forEach((k, j) => { k.onclick = () => { kn.forEach((x) => x.classList.toggle('offen', x === k)); const p = P[i].punkte[j]; feld.innerHTML = `<b>${j + 1}. ${txt(p.name)}</b><span>${txt(p.text || '')}</span>`; }; });
  });
  $$('[data-frage]', el).forEach((b, i) => frage(b, Q[i]));
  const einhaengen = async (i, b) => {
    const t = M[i], feld = $('.t-modul-feld', b);
    try {
      const m = await (t.laden || fach.module[t.id])(); if (zu) return;
      const r = await m.default(feld, t); const f = typeof r === 'function' ? r : r?.weg;
      if (f) { if (zu) f(); else weg.push(f); }
    } catch (e) { console.error(e); feld.innerHTML = '<p class="leer">Das konnte nicht geladen werden. Lade die Seite neu.</p>'; }
  };
  // Module erst laden, wenn sie in die Nähe kommen
  const mb = $$('[data-modul]', el), io = new IntersectionObserver((x) => x.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); einhaengen(mb.indexOf(e.target), e.target); } }), { rootMargin: '500px' });
  mb.forEach((b) => io.observe(b)); weg.push(() => io.disconnect());
  $$('[data-modell]', el).forEach((b, i) => {
    $('button', b).onclick = async () => {
      const [ordner, name, css] = MODELLE[D[i].id], feld = $('.t-modell-feld', b), basis = new URL('../../../grundschule/modelle/', import.meta.url).href;
      const href = `${basis}${css}/${css}.css`; if (!$(`link[href="${href}"]`)) document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="${href}">`);
      feld.innerHTML = ''; feld.classList.add('offen');
      const m = await import(`${basis}${ordner}/${ordner}.js`); if (zu) return;
      const r = m[name](feld, { stand: D[i].stand || null }); weg.push(() => r?.weg?.());
    };
  });
  return () => { zu = true; weg.forEach((f) => { try { f(); } catch (e) { console.error(e); } }); };
}

// Alle Simulationen eines Themas (für die Seite „Simulationen“), Reihenfolge wie im Text
export const module = (I) => flach([...I.abschnitte.flatMap((a) => a.teile), ...(I.versuche || []).flatMap((v) => v.teile || [])]).filter((t) => t.art === 'modul');

export const versuchHtml = (v, i) => `<article class="karte-weiss versuch"><header><span class="versuch-nr">Versuch ${i + 1}</span><h2>${txt(v.titel)}</h2>${v.frage ? `<p>${txt(v.frage)}</p>` : ''}</header>
  ${v.sicherheit ? `<p class="t-warnung">${icon('warnung')}<span>${txt(v.sicherheit)}</span></p>` : ''}
  <div class="versuch-spalten"><section><h3>Material</h3><ul>${v.material.map((m) => `<li>${txt(m)}</li>`).join('')}</ul></section><section><h3>Durchführung</h3><ol>${v.schritte.map((m) => `<li>${txt(m)}</li>`).join('')}</ol></section></div>
  ${v.bild ? bildHtml(v.bild) : ''}${(v.teile || []).map(teilHtml).join('')}
  ${v.beobachtung ? `<details class="t-mehr"><summary><span>Beobachtung</span>${icon('runter')}</summary><div><p>${txt(v.beobachtung)}</p></div></details>` : ''}
  ${v.auswertung ? `<details class="t-mehr"><summary><span>Auswertung</span>${icon('runter')}</summary><div>${[v.auswertung].flat().map(teilHtml).join('')}</div></details>` : ''}</article>`;
