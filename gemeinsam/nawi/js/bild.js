// Bilder mit Quelle und Punkten. bild: { svg } oder { src }, dazu alt, breit (px), hell (helle Fläche im dunklen Design),
//   quelle: { titel, urheber, lizenz, url } (Pflicht bei src), unterschrift
import { esc, txt } from './kern.js';

export function quelleHtml(q) {
  if (!q) return '';
  const link = (t) => (/^https:\/\//.test(q.url || '') ? `<a href="${esc(q.url)}" target="_blank" rel="noopener">${t}</a>` : t);
  return `<small class="bild-quelle">${link(esc(q.titel))}${q.urheber ? `, ${esc(q.urheber)}` : ''}${q.lizenz ? `, ${esc(q.lizenz)}` : ''}${q.aenderung ? `, ${esc(q.aenderung)}` : ''}</small>`;
}
export function bildHtml(b, { punkte = null, druck = false } = {}) {
  if (!b) return '';
  if (typeof b === 'string') b = { svg: b };
  const P = punkte || [];
  return `<figure class="bild${b.hell || (b.src && b.hell !== false) ? ' hell' : ''}"${b.breit ? ` style="max-width:${+b.breit}px"` : ''}>
    <div class="bild-flaeche">${b.svg || `<img src="${esc(b.src)}" alt="${esc(b.alt || '')}"${druck ? '' : ' loading="lazy"'}>`}${P.map((p, i) => `<button type="button" class="bild-punkt" data-i="${i}" style="left:${+p.x}%;top:${+p.y}%" aria-label="Punkt ${p.nr || i + 1}">${p.nr || i + 1}</button>`).join('')}</div>
    ${b.unterschrift ? `<figcaption>${txt(b.unterschrift)}</figcaption>` : ''}${quelleHtml(b.quelle)}</figure>`;
}
