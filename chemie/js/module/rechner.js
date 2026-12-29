// Formel- und Gleichungsrechner: molare Masse mit Anteilen, Umrechnen von m, n, V und N, Gleichungen ausgleichen und Umsätze berechnen
import { $, $$ } from './hilfen.js';
import { element } from '../kern/elemente.js';
import { leseFormel, formelHtml, formelMasse, glaetten } from '../kern/formel.js';
import { leseGleichung, gleicheAus } from '../kern/gleichung.js';
import { schreibe, schreibfeld } from '../kern/schreiben.js';
import { ergebnis, zahlOderRechnung, schoen } from '../../../gemeinsam/nawi/js/rechnen.js';

const VM = 24.5, NA = 6.022e23; // molares Volumen in l/mol bei 25 °C und 1013 hPa, Teilchen je mol
const GASE = new Set('H2 O2 N2 Cl2 F2 O3 CO CO2 NH3 CH4 C2H6 C3H8 C4H10 C2H4 C3H6 C2H2 SO2 NO NO2 N2O HCl HBr H2S He Ne Ar Kr Xe'.split(' '));
const istGas = (f) => GASE.has(glaetten(f));
const zwei = (x) => x.toFixed(2).replace('.', ',');
const BEISPIELE = ['H2SO4', 'CuSO4·5H2O', 'C8H18 + O2 -> CO2 + H2O', 'Fe2O3 + CO -> Fe + CO2', 'Zn + H^+ -> Zn^2+ + H2'];
const elemente = (seite) => new Set(seite.flatMap((x) => Object.keys(leseFormel(x.f).atome)));

/** Text → { leer } | { fehler } | { art: 'formel', f } | { art: 'gleichung', g } mit den kleinsten ganzen Zahlen */
export function deute(t) {
  if (!t.trim()) return { leer: true };
  if (!/→|⇌/.test(t)) {
    const f = t.trim(), a = leseFormel(f);
    if (a && Object.keys(a.atome).length) return { art: 'formel', f };
    return { fehler: / \+/.test(t) ? 'Jetzt fehlt noch der Pfeil → und die rechte Seite.' : 'Diese Formel ist nicht lesbar. Achte auf große und kleine Buchstaben.' };
  }
  const g = leseGleichung(t.trim());
  if (!g) return { fehler: 'Schreibe auf beiden Seiten vollständige Formeln.' };
  const n = gleicheAus(g);
  if (!n) {
    const l = elemente(g.links), r = elemente(g.rechts), fehlt = [...l].find((s) => !r.has(s)) || [...r].find((s) => !l.has(s));
    return { fehler: fehlt ? `${element(fehlt).name} kommt nur auf einer Seite vor. So lässt sich die Gleichung nicht ausgleichen.` : 'Für diese Stoffe gibt es keine eindeutige Lösung.' };
  }
  [...g.links, ...g.rechts].forEach((x, i) => { x.n = n[i]; });
  return { art: 'gleichung', g };
}

export function zeige(el, { wert = 'H2SO4' } = {}) {
  el.innerHTML = `<div class="cm fr"><input class="fr-ein" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" data-tastatur="gleichung" data-tastatur-gruppe aria-label="Formel oder Gleichung" placeholder="Formel oder Gleichung">
    <div class="fr-bsp">${BEISPIELE.map((b, i) => `<button type="button" data-b="${i}">${schreibe(b, true)}</button>`).join('')}</div><div class="fr-aus"></div></div>`;
  const e = $('.fr-ein', el), aus = $('.fr-aus', el);
  let stoffe = []; // { f, n (Zahl in der Gleichung), M }
  const JE = { m: (s) => s.M, n: () => 1, V: () => VM, N: () => NA };
  const feld = (i, g, name, einheit) => `<label class="fr-feld"><span>${name}</span><input type="text" inputmode="decimal" autocomplete="off" data-tastatur="rechnen" enterkeyhint="done" data-i="${i}" data-g="${g}">${einheit ? `<i>${einheit}</i>` : ''}</label>`;
  const felder = (s, i) => (s.M ? feld(i, 'm', 'Masse', 'g') : '') + feld(i, 'n', 'Stoffmenge', 'mol') + (istGas(s.f) ? feld(i, 'V', 'Volumen', 'l') : '');
  const gasSatz = () => (stoffe.some((s) => istGas(s.f)) ? `<p class="fr-text">Gasvolumen mit 24,5 l/mol bei 25 °C und 1013 hPa.</p>` : '');
  // Ein Feld gibt den Umsatz vor, alle anderen folgen
  const setze = (umsatz, ausser) => $$('.fr-feld input', aus).forEach((x) => {
    if (x === ausser) return;
    const s = stoffe[+x.dataset.i];
    x.value = Number.isFinite(umsatz) ? ergebnis(umsatz * s.n * JE[x.dataset.g](s)).replace(' · ', '·') : '';
  });
  const formel = (f) => {
    const a = leseFormel(f), M = formelMasse(f), t = Object.entries(a.atome).map(([s, k]) => ({ s, k, e: element(s), m: k * element(s).masse }));
    stoffe = [{ f, n: 1, M }];
    aus.innerHTML = `<div class="fr-kopf"><b>${formelHtml(f)}</b><span>Molare Masse <strong>${zwei(M)} g/mol</strong></span></div>
      <div class="fr-balken" aria-hidden="true">${t.map((x) => `<i class="a-${x.e.art}" style="flex:${x.m}">${x.m / M > .07 ? x.s : ''}</i>`).join('')}</div>
      <div class="fr-rolle"><table><thead><tr><th>Element</th><th>Anzahl</th><th>g/mol</th><th>zusammen</th><th>Anteil</th></tr></thead><tbody>${t.map((x) => `<tr><td><b>${x.s}</b> <span>${x.e.name}</span></td><td>${x.k}</td><td>${zwei(x.e.masse)}</td><td>${zwei(x.m)}</td><td>${((x.m / M) * 100).toFixed(1).replace('.', ',')} %</td></tr>`).join('')}</tbody></table></div>
      <h4>Umrechnen</h4><div class="fr-felder" data-tastatur-gruppe>${felder(stoffe[0], 0)}${feld(0, 'N', 'Teilchen', '')}</div>${gasSatz()}`;
  };
  const gleichung = (g) => {
    stoffe = [...g.links, ...g.rechts].map((x) => ({ ...x, M: formelMasse(x.f) }));
    const teil = (x) => `<span>${x.n > 1 ? `<em>${x.n}</em> ` : ''}${x.f === 'e⁻' ? 'e<sup>−</sup>' : formelHtml(x.f)}</span>`, k = g.links.length;
    const karte = (s, i) => `<div class="fr-stoff"><p><b>${teil(s)}</b>${s.M ? `<span>${zwei(s.M)} g/mol</span>` : ''}</p>${felder(s, i)}</div>`;
    aus.innerHTML = `<div class="fr-gl">${g.links.map(teil).join(' + ')} → ${g.rechts.map(teil).join(' + ')}</div>
      <h4>Umsatz berechnen</h4><p class="fr-text">Ändere einen Wert, alle anderen rechnen mit.</p>
      <div class="fr-tafel" data-tastatur-gruppe><div>${stoffe.slice(0, k).map(karte).join('')}</div><span class="fr-pfeil" aria-hidden="true">→</span><div>${stoffe.slice(k).map((s, i) => karte(s, i + k)).join('')}</div></div>${gasSatz()}`;
  };
  const malen = () => {
    const d = deute(e.value);
    if (d.leer) aus.innerHTML = '';
    else if (d.fehler) aus.innerHTML = `<p class="fr-fehler" role="status">${d.fehler}</p>`;
    else { if (d.art === 'formel') formel(d.f); else gleichung(d.g); setze(1); }
  };
  const ein = (ev) => {
    const x = ev.target; if (!x.dataset.g) return;
    const v = schoen(x.value); if (v !== x.value && !ev.isComposing) x.value = v;
    const s = stoffe[+x.dataset.i], w = zahlOderRechnung(x.value);
    setze(w >= 0 ? w / JE[x.dataset.g](s) / s.n : NaN, x);
  };
  const klick = (ev) => { const b = ev.target.closest('[data-b]'); if (b) { e.value = schreibe(BEISPIELE[+b.dataset.b], true); malen(); } };
  const enter = (ev) => { if (ev.key === 'Enter' && ev.target.matches('input')) { ev.preventDefault(); ev.target.blur(); } };
  schreibfeld(e, { gleichung: true, danach: malen });
  aus.addEventListener('input', ein); el.addEventListener('click', klick); el.addEventListener('keydown', enter);
  e.value = schreibe(wert, true); malen();
  return () => { el.removeEventListener('click', klick); el.removeEventListener('keydown', enter); };
}
