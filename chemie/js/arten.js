// Eigene Übungsarten der Chemie: Formel schreiben, Gleichung ausgleichen, Begriff eingeben. Aufbau: gemeinsam/nawi/js/arten.js
import { $, $$ } from '../../gemeinsam/nawi/js/kern.js';
import { vergleiche, formelHtml } from './kern/formel.js';
import { leseGleichung, pruefeGleichung } from './kern/gleichung.js';
import { chemie } from './schrift.js';
const linie = '<p class="bl-antwort">Antwort: <i></i></p>';

const formel = {
  baue(el, a, melde) {
    const soll = a.formel.split('|');
    el.innerHTML = '<div class="ue-zahl ch-eingabe"><input type="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" aria-label="Formel" placeholder="z. B. CO2"><output class="ch-vorschau" aria-live="polite"></output></div><p class="ue-hinweis">Tiefgestellte Zahlen einfach mitschreiben. Ladungen mit ^, etwa Mg^2+.</p>';
    const e = $('input', el), v = $('output', el), zeig = () => { v.innerHTML = e.value.trim() ? formelHtml(e.value) : ''; };
    e.oninput = () => { e.classList.remove('falsch'); zeig(); melde(); };
    return {
      feld: e, bereit: () => e.value.trim() !== '',
      pruefe() {
        const r = soll.map((s) => vergleiche(e.value, s)), ok = r.includes('gleich'); e.classList.toggle('falsch', !ok);
        if (ok) return { ok };
        if (r.every((x) => x === 'unlesbar')) return { ok: false, unlesbar: true, hinweis: 'Diese Formel ist nicht lesbar. Achte auf Groß- und Kleinschreibung der Symbole.' };
        if (r.includes('reihenfolge')) return { ok: false, halb: true, hinweis: 'Die Atome stimmen. Prüfe die übliche Schreibweise und Reihenfolge.' };
        if (r.includes('ladung')) return { ok: false, halb: true, hinweis: 'Die Atome stimmen. Prüfe die Ladung.' };
        return { ok: false, hinweis: '' };
      },
      zeige() { e.value = soll[0]; e.classList.remove('falsch'); zeig(); }, sperre() { e.disabled = true; },
    };
  },
  druck: () => linie, loesung: (a) => chemie(a.formel.split('|')[0]),
};

const gleichung = {
  baue(el, a, melde) {
    const G = leseGleichung(a.gleichung), alle = [...G.links, ...G.rechts]; let nr = 0;
    const teil = (x) => `<span class="ch-teil"><input type="text" inputmode="numeric" maxlength="2" autocomplete="off" data-tastatur="ziffern" aria-label="Zahl vor ${x.f}" data-n="${nr++}">${chemie(x.f)}</span>`;
    el.innerHTML = `<div class="ch-ausgleich">${G.links.map(teil).join('<b>+</b>')}<b>→</b>${G.rechts.map(teil).join('<b>+</b>')}</div><p class="ue-hinweis">Ein leeres Feld zählt als 1.</p>`;
    const e = $$('input', el); let an = false;
    e.forEach((x) => { x.oninput = () => { an = true; x.classList.remove('falsch'); melde(); }; });
    const wert = (x) => (x.value.trim() === '' ? 1 : /^\d+$/.test(x.value.trim()) ? +x.value : NaN);
    return {
      feld: e[0], bereit: () => an,
      pruefe() {
        const w = e.map(wert), f = w.map((x) => !(x > 0)); e.forEach((x, i) => x.classList.toggle('falsch', f[i]));
        if (f.some(Boolean)) return { ok: false, unlesbar: true, hinweis: 'Setze nur ganze Zahlen ab 1 ein.' };
        const p = pruefeGleichung({ links: G.links.map((x, i) => ({ f: x.f, n: w[i] })), rechts: G.rechts.map((x, i) => ({ f: x.f, n: w[G.links.length + i] })) });
        if (p.kleinste) return { ok: true };
        if (p.ausgeglichen) return { ok: false, halb: true, hinweis: 'Ausgeglichen, aber es geht mit kleineren Zahlen.' };
        const s = p.tabelle.find((x) => x.links !== x.rechts);
        return { ok: false, hinweis: s ? `Zähle ${s.symbol} nach: links ${s.links}, rechts ${s.rechts}.` : `Die Ladung stimmt noch nicht: links ${p.ladung[0]}, rechts ${p.ladung[1]}.`.replace(/-/g, '−') };
      },
      zeige() { an = true; e.forEach((x, i) => { x.value = alle[i].n; x.classList.remove('falsch'); }); }, sperre() { e.forEach((x) => { x.disabled = true; }); },
    };
  },
  druck: (a) => { const G = leseGleichung(a.gleichung), t = (x) => `<span class="ch-teil"><i class="ch-luecke"></i>${chemie(x.f)}</span>`; return `<div class="ch-ausgleich">${G.links.map(t).join('<b>+</b>')}<b>→</b>${G.rechts.map(t).join('<b>+</b>')}</div>`; },
  loesung: (a) => chemie(a.gleichung),
};

const norm = (t) => t.toLowerCase().normalize('NFC').replace(/[\s-]/g, '');
const wort = {
  baue(el, a, melde) {
    el.innerHTML = '<div class="ue-zahl ch-eingabe"><input type="text" autocomplete="off" spellcheck="false" aria-label="Antwort" placeholder="Begriff"></div>';
    const e = $('input', el); e.oninput = () => { e.classList.remove('falsch'); melde(); };
    return { feld: e, bereit: () => e.value.trim() !== '', pruefe() { const ok = a.woerter.some((x) => norm(x) === norm(e.value)); e.classList.toggle('falsch', !ok); return { ok, hinweis: '' }; }, zeige() { e.value = a.woerter[0]; e.classList.remove('falsch'); }, sperre() { e.disabled = true; } };
  },
  druck: () => linie, loesung: (a) => a.woerter[0],
};
export const arten = { formel, gleichung, wort };
