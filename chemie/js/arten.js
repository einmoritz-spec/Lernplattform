// Eigene Übungsarten der Chemie: Formel schreiben, Gleichung ausgleichen, ganze Gleichung aufstellen, Begriff eingeben. Aufbau: gemeinsam/nawi/js/arten.js
import { $, $$ } from '../../gemeinsam/nawi/js/kern.js';
import { vergleiche, leseFormel, formelText, glaetten } from './kern/formel.js';
import { schreibe, schreibfeld } from './kern/schreiben.js';
import { element } from './kern/elemente.js';
import { leseGleichung, pruefeGleichung } from './kern/gleichung.js';
import { chemie, text } from './schrift.js';
const linie = '<p class="bl-antwort">Antwort: <i></i></p>';

// Android setzt Wörter erst am Ende zusammen: bis dahin zeigt die Vorschau die fertige Schreibweise
const feldHtml = (art, name, platz) => `<input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-tastatur="${art}" enterkeyhint="done" aria-label="${name}" placeholder="${platz}">`;

// Mit der eigenen Bildschirmtastatur hilft ein anderer Hinweis als an echten Tasten
const tippHinweis = (t) => (window.Bildschirmtastatur?.verfuegbar && window.Bildschirmtastatur.einstellungen().an ? 'Lange drücken zeigt verwandte Elemente und weitere Ladungen.' : t);

const formel = {
  baue(el, a, melde) {
    const soll = a.formel.split('|');
    el.innerHTML = `<div class="ue-zahl ch-eingabe">${feldHtml('formel', 'Formel', 'Formel')}</div><p class="ue-hinweis">${tippHinweis('Einfach tippen: Aus H2O wird H₂O, aus Mg2+ wird Mg²⁺.')}</p>`;
    const e = $('input', el);
    schreibfeld(e, { danach: () => { e.classList.remove('falsch'); melde(); } });
    return {
      feld: e, bereit: () => e.value.trim() !== '',
      pruefe() {
        const r = soll.map((s) => vergleiche(e.value, s)), ok = r.includes('gleich'); e.classList.toggle('falsch', !ok);
        if (ok) return { ok };
        if (r.every((x) => x === 'unlesbar')) return { ok: false, unlesbar: true, hinweis: 'Diese Formel ist nicht lesbar. Achte auf Groß- und Kleinschreibung der Symbole.' };
        if (r.includes('reihenfolge')) return { ok: false, halb: true, hinweis: 'Die Atome stimmen. Prüfe die übliche Schreibweise und Reihenfolge.' };
        if (r.includes('ladung')) return { ok: false, halb: true, hinweis: leseFormel(soll[0]).ladung ? 'Die Atome stimmen. Prüfe die Ladung.' : 'Die Atome stimmen. Der Stoff ist nach außen ungeladen.' };
        return { ok: false, hinweis: '' };
      },
      zeige() { e.value = formelText(soll[0]); e.classList.remove('falsch'); }, sperre() { e.disabled = true; },
    };
  },
  druck: () => linie, loesung: (a) => chemie(a.formel.split('|')[0]),
};

// Rückmeldung zu den Anzahlen, wenn alle Formeln stimmen
const bilanz = (g) => {
  const p = pruefeGleichung(g);
  if (p.kleinste) return { ok: true };
  if (p.ausgeglichen) return { ok: false, halb: true, hinweis: 'Ausgeglichen, aber es geht mit kleineren Zahlen.' };
  const s = p.tabelle.find((x) => x.links !== x.rechts);
  return { ok: false, hinweis: s ? `Zähle ${s.symbol} nach: links ${s.links}, rechts ${s.rechts}.` : `Die Ladung stimmt noch nicht: links ${p.ladung[0]}, rechts ${p.ladung[1]}.`.replace(/-/g, '−') };
};

const gleichung = {
  baue(el, a, melde) {
    const G = leseGleichung(a.gleichung), alle = [...G.links, ...G.rechts]; let nr = 0;
    const teil = (x) => `<span class="ch-teil"><input type="text" inputmode="numeric" maxlength="2" autocomplete="off" data-tastatur="anzahl" enterkeyhint="${nr < alle.length - 1 ? 'next' : 'done'}" aria-label="Zahl vor ${x.f}" data-n="${nr++}">${chemie(x.f)}</span>`;
    el.innerHTML = `<div class="ch-ausgleich" data-tastatur-gruppe>${G.links.map(teil).join('<b>+</b>')}<b>→</b>${G.rechts.map(teil).join('<b>+</b>')}</div><p class="ue-hinweis">Ein leeres Feld zählt als 1.</p>`;
    const e = $$('input', el); let an = false;
    e.forEach((x, i) => {
      x.oninput = () => { an = true; x.classList.remove('falsch'); melde(); };
      // Bildschirmtastatur: Weiter springt ins nächste Feld, erst im letzten wird geprüft
      x.onkeydown = (ev) => { if (ev.key === 'Enter' && !ev.isTrusted && e[i + 1]) { ev.preventDefault(); ev.stopPropagation(); e[i + 1].focus(); e[i + 1].select(); } };
    });
    const wert = (x) => (x.value.trim() === '' ? 1 : /^\d+$/.test(x.value.trim()) ? +x.value : NaN);
    return {
      feld: e[0], bereit: () => an,
      pruefe() {
        const w = e.map(wert), f = w.map((x) => !(x > 0)); e.forEach((x, i) => x.classList.toggle('falsch', f[i]));
        if (f.some(Boolean)) return { ok: false, unlesbar: true, hinweis: 'Setze nur ganze Zahlen ab 1 ein.' };
        return bilanz({ links: G.links.map((x, i) => ({ f: x.f, n: w[i] })), rechts: G.rechts.map((x, i) => ({ f: x.f, n: w[G.links.length + i] })) });
      },
      zeige() { an = true; e.forEach((x, i) => { x.value = alle[i].n; x.classList.remove('falsch'); }); }, sperre() { e.forEach((x) => { x.disabled = true; }); },
    };
  },
  druck: (a) => { const G = leseGleichung(a.gleichung), t = (x) => `<span class="ch-teil"><i class="ch-luecke"></i>${chemie(x.f)}</span>`; return `<div class="ch-ausgleich">${G.links.map(t).join('<b>+</b>')}<b>→</b>${G.rechts.map(t).join('<b>+</b>')}</div>`; },
  loesung: (a) => chemie(a.gleichung),
};

// Ganze Gleichung selbst aufstellen. Reihenfolge der Stoffe ist gleich, bei organischen Stoffen zählt auch die Summenformel.
const PAARE = new Set(['H', 'N', 'O', 'F', 'Cl', 'Br', 'I']);
const passt = (x, s) => { const r = vergleiche(x, s); return r === 'gleich' || (r === 'reihenfolge' && /C/.test(s) && /H/.test(s)); };
export function pruefeReaktion(text, soll) {
  const S = typeof soll === 'string' ? leseGleichung(soll) : soll, g = leseGleichung(text), un = (hinweis) => ({ ok: false, unlesbar: true, hinweis });
  if (!g) {
    const seiten = String(text).split(/→|⇌|->|<=>/);
    if (seiten.length < 2 || seiten.some((x) => !x.trim())) return un('Schreibe beide Seiten auf, dazwischen steht der Reaktionspfeil →.');
    if (seiten.length > 2) return un('Eine Gleichung hat nur einen Reaktionspfeil.');
    const x = seiten.join(' + ').split(/\s\+\s/).map((q) => q.trim().replace(/^\d+\s*/, '')).find((q) => !q || !leseFormel(q));
    return un(x ? `„${x.replace(/[<>&{}$]/g, '')}“ ist keine lesbare Formel. Achte auf große und kleine Buchstaben.` : 'Zwischen zwei Pluszeichen fehlt ein Stoff.');
  }
  for (const [seite, wo] of [['links', 'links'], ['rechts', 'rechts']]) {
    const da = g[seite].map((x) => x.f), soll_ = S[seite].map((x) => x.f), andere = S[seite === 'links' ? 'rechts' : 'links'].map((x) => x.f);
    for (const x of da) {
      if (soll_.some((s) => passt(x, s))) continue;
      const a = leseFormel(x), k = Object.keys(a.atome);
      if (andere.some((s) => passt(x, s))) return { ok: false, hinweis: `{${roh(x)}} gehört auf die andere Seite.` };
      if (k.length === 1 && a.atome[k[0]] === 1 && !a.ladung && PAARE.has(k[0]) && soll_.some((s) => vergleiche(s, `${k[0]}2`) === 'gleich')) return { ok: false, halb: true, hinweis: `${element(k[0]).name} besteht als Stoff aus Molekülen mit zwei Atomen.` };
      if (soll_.some((s) => vergleiche(x, s) === 'reihenfolge')) return { ok: false, halb: true, hinweis: `Bei {${roh(x)}} stimmen die Atome. Prüfe die übliche Schreibweise.` };
      if (soll_.some((s) => vergleiche(x, s) === 'ladung')) return { ok: false, halb: true, hinweis: `Prüfe die Ladung bei {${roh(x)}}.` };
      return { ok: false, hinweis: `{${roh(x)}} passt hier ${wo} nicht. Prüfe die Formel und die beteiligten Stoffe.` };
    }
    if (soll_.some((s) => !da.some((x) => passt(x, s)))) return { ok: false, halb: true, hinweis: `Auf der ${wo === 'links' ? 'linken' : 'rechten'} Seite fehlt noch ein Stoff.` };
    if (da.length > soll_.length) return { ok: false, halb: true, hinweis: 'Fasse gleiche Stoffe zusammen.' };
  }
  return bilanz(g);
}
const roh = (f) => glaetten(f);
const reaktion = {
  baue(el, a, melde) {
    el.innerHTML = `<div class="ue-zahl ch-eingabe breit">${feldHtml('gleichung', 'Reaktionsgleichung', 'Ausgangsstoffe → Produkte')}</div><p class="ue-hinweis">${tippHinweis('Einfach tippen: Aus 2H2+O2-&gt;2H2O wird 2 H₂ + O₂ → 2 H₂O.')}</p>`;
    const e = $('input', el);
    schreibfeld(e, { gleichung: true, danach: () => { e.classList.remove('falsch'); melde(); } });
    return {
      feld: e, bereit: () => e.value.trim() !== '',
      pruefe() { const r = pruefeReaktion(e.value, a.gleichung); e.classList.toggle('falsch', !r.ok); return { ...r, hinweis: r.hinweis && text(r.hinweis) }; },
      zeige() { e.value = schreibe(a.gleichung, true); e.classList.remove('falsch'); }, sperre() { e.disabled = true; },
    };
  },
  druck: () => linie, loesung: (a) => chemie(a.gleichung),
};

const norm = (t) => t.toLowerCase().normalize('NFC').replace(/[\s-]/g, '');
const wort = {
  baue(el, a, melde) {
    el.innerHTML = '<div class="ue-zahl ch-eingabe"><input type="text" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Antwort" placeholder="Begriff"></div>';
    const e = $('input', el); e.oninput = () => { e.classList.remove('falsch'); melde(); };
    return { feld: e, bereit: () => e.value.trim() !== '', pruefe() { const ok = a.woerter.some((x) => norm(x) === norm(e.value)); e.classList.toggle('falsch', !ok); return { ok, hinweis: '' }; }, zeige() { e.value = a.woerter[0]; e.classList.remove('falsch'); }, sperre() { e.disabled = true; } };
  },
  druck: () => linie, loesung: (a) => a.woerter[0],
};
export const arten = { formel, gleichung, reaktion, wort };
