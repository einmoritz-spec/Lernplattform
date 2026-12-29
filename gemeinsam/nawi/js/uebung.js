// Eine Runde Aufgaben: prüfen, Hinweis, zweiter Versuch, Lösung, Auswertung
import { $, txt, icon, mische } from './kern.js';
import { fertig } from './arten.js';
import { bildHtml } from './bild.js';
import { GUT } from './speicher.js';

export const STUFEN = { leicht: 'Leicht', mittel: 'Mittel', schwer: 'Schwer' };
export const RUNDE = 6;
// n Aufgaben aus einem Vorrat: feste höchstens einmal, Generatoren (Funktionen) auch mehrmals
export function ziehe(vorrat, n = RUNDE) {
  const l = mische(vorrat), gen = vorrat.filter((a) => typeof a === 'function'), aus = l.slice(0, n);
  while (gen.length && aus.length < n) aus.push(gen[aus.length % gen.length]);
  const da = new Set(), neu = (x) => { const k = JSON.stringify(x); return !da.has(k) && da.add(k); };
  return aus.map((a) => { if (typeof a !== 'function') return a; let x = a(); for (let i = 0; i < 12 && !neu(x); i++) x = a(); return x; }); // dieselbe Aufgabe nicht zweimal
}
export const loesungsweg = (a) => `${a.weg?.length ? `<ol class="ue-weg">${a.weg.map((w) => `<li>${txt(w)}</li>`).join('')}</ol>` : ''}${a.erkl ? `<p>${txt(a.erkl)}</p>` : ''}`;

// Eine einzelne Aufgabe. fertigMit(ohneHilfe) nach der Lösung
export function aufgabeZeigen(el, roh, arten, { kopf = '', knopf = 'Weiter', nach, klein = false } = {}) {
  const a = fertig(roh, arten), A = arten[a.art];
  el.innerHTML = `<div class="aufgabe-karte${klein ? ' klein' : ''}">${kopf}<div class="ue-frage">${txt(a.frage)}</div>${a.bild ? bildHtml(a.bild) : ''}<div class="ue-feld"></div>
    <div class="ue-rueck" role="status" hidden></div>
    <div class="ue-knoepfe"><button type="button" class="knopf haupt" data-u="pruefen">${A.selbst ? 'Musterlösung zeigen' : 'Prüfen'}</button><span></span>${a.tipp ? `<button type="button" class="knopf still" data-u="tipp">${icon('tipp')}Tipp</button>` : ''}${A.selbst ? '' : `<button type="button" class="knopf still" data-u="loesung">${icon('auge')}Lösung</button>`}</div></div>`;
  const rueck = $('.ue-rueck', el), haupt = $('[data-u="pruefen"]', el);
  let versuche = 0, hilfe = false, phase = 'offen';
  const u = A.baue($('.ue-feld', el), a, () => { if (phase === 'offen') haupt.disabled = !u.bereit(); if (rueck.classList.contains('falsch')) rueck.hidden = true; });
  haupt.disabled = !u.bereit();
  const zeig = (kl, html) => { rueck.className = `ue-rueck ${kl}`; rueck.innerHTML = html; rueck.hidden = false; };
  const ende = (ok, text) => {
    phase = 'fertig'; u.sperre(); el.querySelectorAll('[data-u="tipp"],[data-u="loesung"]').forEach((k) => k.remove());
    zeig(ok ? 'richtig' : 'gezeigt', `<b>${!ok && !loesungsweg(a) ? 'Das ist die Lösung.' : text}</b>${loesungsweg(a)}`);
    haupt.disabled = false; haupt.innerHTML = `${knopf}${icon('pfeil')}`; if (klein) haupt.hidden = true; else haupt.focus({ preventScroll: true });
    if (!klein) rueck.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    ergebnis = ok && versuche === 1 && !hilfe; if (klein) nach?.(ergebnis);
  };
  let ergebnis = false;
  const pruefen = () => {
    if (phase === 'fertig') { nach?.(ergebnis); return; }
    if (!u.bereit()) return;
    if (A.selbst && phase === 'offen') { phase = 'muster'; u.muster(); haupt.textContent = 'Fertig verglichen'; haupt.disabled = false; return; }
    const r = u.pruefe();
    if (r.unlesbar) { zeig('falsch', `<span>${txt(r.hinweis)}</span>`); return; }
    versuche++;
    if (r.ok) return ende(true, A.selbst ? 'Gut verglichen.' : versuche === 1 && !hilfe ? 'Richtig!' : 'Jetzt stimmt es.');
    if (A.selbst) return ende(false, 'Lies die Musterlösung noch einmal in Ruhe.');
    if (versuche >= 3) { u.zeige(); return ende(false, 'So ist es richtig:'); }
    zeig('falsch', `<b>${r.halb ? 'Fast.' : 'Noch nicht richtig.'}</b><span>${txt(r.hinweis || (versuche === 1 && a.tipp ? '' : 'Versuch es noch einmal.'))}${versuche > 1 && a.tipp && !hilfe ? ` ${txt(a.tipp)}` : ''}</span>`);
  };
  haupt.onclick = pruefen;
  const tipp = $('[data-u="tipp"]', el), loes = $('[data-u="loesung"]', el);
  if (tipp) tipp.onclick = () => { hilfe = true; zeig('tipp', `<b>Tipp</b><span>${txt(a.tipp)}</span>`); tipp.disabled = true; };
  if (loes) loes.onclick = () => { hilfe = true; versuche++; u.zeige(); ende(false, 'So geht es:'); };
  el.onkeydown = (e) => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); pruefen(); } };
  if (!klein && u.feld && matchMedia('(pointer: fine)').matches) u.feld.focus({ preventScroll: true });
  return a;
}

// Eine Runde: aufgaben = [{ a, von? }]; fertig(anteil, ergebnisse)
export function runde(el, aufgaben, arten, { aufgabeFertig, ende }) {
  let i = 0; const erg = [];
  const punkte = () => `<div class="ue-stand" aria-label="Aufgabe ${i + 1} von ${aufgaben.length}">${aufgaben.map((_, j) => `<i class="${j < i ? (erg[j] ? 'ok' : 'nein') : j === i ? 'jetzt' : ''}"></i>`).join('')}<span>${i + 1} von ${aufgaben.length}</span></div>`;
  const los = () => {
    aufgabeZeigen(el, aufgaben[i].a, arten, { kopf: `${punkte()}${aufgaben[i].von ? `<p class="ue-von">${txt(aufgaben[i].von)}</p>` : ''}`, knopf: i < aufgaben.length - 1 ? 'Weiter' : 'Auswertung', nach: (ok) => { erg.push(ok); aufgabeFertig?.(ok, aufgaben[i]); i++; if (i < aufgaben.length) { los(); scrollTo(0, 0); } else ende(erg.filter(Boolean).length / erg.length, erg); } });
  };
  los();
}
export function auswertung(anteil, erg, knoepfe) {
  const n = erg.filter(Boolean).length, gut = anteil >= GUT;
  return `<div class="aufgabe-karte ue-ende"><div class="ue-ring" style="--p:${anteil}"><b>${n}/${erg.length}</b></div><h2>${anteil === 1 ? 'Alles richtig' : gut ? 'Geschafft' : anteil >= 0.5 ? 'Schon viel richtig' : 'Das braucht noch Übung'}</h2><p>${gut ? 'Beim ersten Versuch und ohne Hilfe gelöst.' : 'Gezählt wird, was beim ersten Versuch ohne Hilfe stimmt. Morgen kommt die Übung zur Wiederholung.'}</p><div class="ue-ende-knoepfe">${knoepfe}</div></div>`;
}
