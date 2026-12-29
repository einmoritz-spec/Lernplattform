// Galvanische Zelle aus zwei Halbzellen, auf Wunsch mit Konzentrationen (Nernst)
import { $, regler, binde, setzeAus, zahl, farbe, schleife, ruhig } from './hilfen.js';
import { POTENTIALE, paar, nernst } from '../kern/redox.js';
import { formelHtml, formelText } from '../kern/formel.js';
const LOE = { Cu: '#5aa9e6', Ni: '#7cc48f', Fe: '#c9dcb4' };
export function zeige(el, { links = 'Zn', rechts = 'Cu', mitNernst = false } = {}) {
  let c1 = 0, c2 = 0, um = 0;
  const wahl = (n, a) => `<label class="cm-auswahl"><span>${n}</span><select data-w="${n}">${POTENTIALE.map((p) => `<option value="${p.m}"${p.m === a ? ' selected' : ''}>${p.name} (${zahl(p.e, 2)} V)</option>`).join('')}</select></label>`;
  el.innerHTML = `<div class="cm cm-galv"><div class="cm-steuer">${wahl('Linke Halbzelle', links)}${wahl('Rechte Halbzelle', rechts)}</div><div class="cm-bild"></div><div class="galv-text" aria-live="polite"></div>${mitNernst ? `<div class="cm-steuer">${regler('c1', { min: -4, max: 0, schritt: .5, wert: 0, name: 'Konzentration links' })}${regler('c2', { min: -4, max: 0, schritt: .5, wert: 0, name: 'Konzentration rechts' })}</div>` : ''}</div>`;
  let vorz = 0;
  const malen = () => {
    const a = paar(links), b = paar(rechts), ea = nernst(a, 10 ** c1), eb = nernst(b, 10 ** c2), d = eb - ea, du = Math.abs(d);
    vorz = du < .0005 ? 0 : Math.sign(d);
    const an = vorz >= 0 ? a : b, ka = vorz >= 0 ? b : a, kgv = (an.z * ka.z) / (an.z === ka.z ? an.z : an.z % ka.z === 0 ? ka.z : ka.z % an.z === 0 ? an.z : 1), na = kgv / an.z, nk = kgv / ka.z;
    const zelle = (x, p, rolle) => `<rect class="loes" x="${x}" y="150" width="130" height="86" rx="4" fill="${LOE[p.m] || '#cfe3f3'}"/><path class="glas" d="M${x} 122V230q0 8 8 8h114q8 0 8-8V122"/><rect x="${x + 53}" y="82" width="24" height="128" rx="2" fill="${farbe(p.m)}" stroke="rgba(15,23,42,.3)"/><text class="inglas" x="${x + 65}" y="150" text-anchor="middle">${p.m}</text><text class="inloes" x="${x + 24}" y="226" text-anchor="middle">${formelText(p.ion)}</text><text x="${x + 65}" y="258" text-anchor="middle">${rolle}</text>`;
    const r = (l) => (!vorz ? '' : (l ? vorz > 0 : vorz < 0) ? 'Anode (−), Oxidation' : 'Kathode (+), Reduktion');
    $('.cm-bild', el).innerHTML = `<svg class="galv" viewBox="0 0 400 268" role="img" aria-label="Zwei Halbzellen mit Spannungsmesser"><path class="draht" d="M95 82V36H162M238 36H305V82"/><path class="bruecke" d="M140 196V112q0-10 10-10h100q10 0 10 10v84"/>${zelle(30, a, r(true))}${zelle(240, b, r(false))}<circle class="messer" cx="200" cy="38" r="37"/><text class="volt" x="200" y="44" text-anchor="middle">${zahl(du, 2)} V</text><text x="200" y="120" text-anchor="middle">Salzbrücke</text><g data-e></g></svg>`;
    $('.galv-text', el).innerHTML = !vorz ? '<p>Beide Halbzellen haben dasselbe Potential. Es fließt kein Strom.</p>' : `<dl><div><dt>Anode</dt><dd>${formelHtml(an.m)} → ${formelHtml(an.ion)} + ${an.z > 1 ? `${an.z} ` : ''}e<sup>−</sup></dd></div><div><dt>Kathode</dt><dd>${formelHtml(ka.ion)} + ${ka.z > 1 ? `${ka.z} ` : ''}e<sup>−</sup> → ${formelHtml(ka.m)}</dd></div>${links === rechts ? '' : `<div><dt>Gesamt</dt><dd>${na > 1 ? `${na} ` : ''}${an.m} + ${nk > 1 ? `${nk} ` : ''}${formelHtml(ka.ion)} → ${na > 1 ? `${na} ` : ''}${formelHtml(an.ion)} + ${nk > 1 ? `${nk} ` : ''}${ka.m}</dd></div>`}<div><dt>Zellspannung</dt><dd>${zahl(Math.max(ea, eb), 2)} V − (${zahl(Math.min(ea, eb), 2)} V) = ${zahl(du, 2)} V</dd></div></dl>`;
    if (mitNernst) for (const [k, c] of [['c1', c1], ['c2', c2]]) setzeAus(el, k, `${(10 ** c).toLocaleString('de-DE', { maximumSignificantDigits: 2 })} mol/l`);
  };
  const stopp = ruhig() ? () => {} : schleife(el, (dt) => {
    um = (um + dt * .12 * vorz + 1) % 1; const g = $('[data-e]', el); if (!g) return;
    const pf = [[95, 82], [95, 36], [305, 36], [305, 82]], l = [46, 210, 46], ges = 302;
    g.innerHTML = vorz ? Array.from({ length: 6 }, (_, i) => { let s = ((um + i / 6) % 1) * ges, k = 0; while (s > l[k]) s -= l[k++]; const t = s / l[k], x = pf[k][0] + (pf[k + 1][0] - pf[k][0]) * t, y = pf[k][1] + (pf[k + 1][1] - pf[k][1]) * t; return x > 162 && x < 238 ? '' : `<circle class="elektron" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>`; }).join('') : '';
  });
  const wechsel = (e) => { const w = e.target.dataset?.w; if (!w) return; if (w[0] === 'L') links = e.target.value; else rechts = e.target.value; malen(); };
  el.addEventListener('change', wechsel); malen();
  const weg = binde(el, { reg: { c1: (v) => { c1 = v; malen(); }, c2: (v) => { c2 = v; malen(); } } });
  return () => { stopp(); weg(); el.removeEventListener('change', wechsel); };
}
