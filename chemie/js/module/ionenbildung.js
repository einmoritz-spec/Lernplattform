// Aus Atomen werden Ionen: Außenelektronen wandern vom Metall- zum Nichtmetallatom
import { $, segment, binde } from './hilfen.js';
import { element } from '../kern/elemente.js';
import { schalenBild } from './schalenmodell.js';
import { formelHtml } from '../kern/formel.js';

const PAARE = { NaCl: ['Na', 1, 'Cl', 1, 'Natriumchlorid'], MgO: ['Mg', 1, 'O', 1, 'Magnesiumoxid'], MgCl2: ['Mg', 1, 'Cl', 2, 'Magnesiumchlorid'], Na2O: ['Na', 2, 'O', 1, 'Natriumoxid'], CaF2: ['Ca', 1, 'F', 2, 'Calciumfluorid'], Al2O3: ['Al', 2, 'O', 3, 'Aluminiumoxid'] };
const LAD = { Na: 1, Mg: 2, Ca: 2, Al: 3, Cl: -1, F: -1, O: -2 };
export function zeige(el, { start = 'NaCl' } = {}) {
  let f = start, fertig = false;
  el.innerHTML = `<div class="cm cm-ion"><div class="cm-steuer">${segment('f', Object.keys(PAARE).map((x) => [x, formelHtml(x)]), f, 'Salz')}</div><div class="ion-reihe"></div><p class="cm-satz" aria-live="polite"></p><div class="cm-steuer"><button type="button" class="cm-knopf" data-los></button></div></div>`;
  const malen = () => {
    const [m, a, n, b, name] = PAARE[f], q = LAD[m], p = -LAD[n];
    const teil = (s) => `<figure>${schalenBild(element(s).z, { ladung: fertig ? LAD[s] : 0, groesse: a + b > 3 ? 108 : 150 })}<figcaption>${formelHtml(`${s}${fertig ? `^${Math.abs(LAD[s]) > 1 ? Math.abs(LAD[s]) : ''}${LAD[s] > 0 ? '+' : '-'}` : ''}`)}</figcaption></figure>`;
    $('.ion-reihe', el).innerHTML = `<div>${Array(a).fill(teil(m)).join('')}</div><span class="ion-pfeil" aria-hidden="true">${fertig ? '' : `${a * q} e⁻ →`}</span><div>${Array(b).fill(teil(n)).join('')}</div>`;
    const el2 = (k) => `${k} ${k === 1 ? 'Elektron' : 'Elektronen'}`;
    $('.cm-satz', el).innerHTML = fertig ? `Abgegeben und aufgenommen wurden gleich viele Elektronen, zusammen ${a * q}. Alle Ionen haben eine volle Außenschale. Formel: <b>${formelHtml(f)}</b>, ${name}.` : `Ein ${element(m).name}-Atom gibt ${el2(q)} ab, ein ${element(n).name}-Atom nimmt ${el2(p)} auf.`;
    $('[data-los]', el).textContent = fertig ? 'Zurück zu den Atomen' : 'Elektronen übertragen';
  };
  const klick = (e) => { if (e.target.closest('[data-los]')) { fertig = !fertig; malen(); } };
  el.addEventListener('click', klick); malen();
  const weg = binde(el, { seg: { f: (v) => { f = v; fertig = false; malen(); } } });
  return () => { weg(); el.removeEventListener('click', klick); };
}
