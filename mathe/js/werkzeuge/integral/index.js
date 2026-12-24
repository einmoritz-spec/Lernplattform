// Werkzeug: Integralrechner – Stammfunktion, bestimmtes Integral und Flächeninhalt

import { Bruch } from '../../core/bruch.js';
import { Polynom } from '../../core/polynom.js';
import { lies, dezTex, schritteHtml, ergebnisHtml, grafikSvg, reelleNullstellen, ohneKopf, esc } from '../gemeinsam.js';
import { poly } from '../terme/index.js';
import { formel } from '../../ui/formel.js';
import { icon } from '../../ui/icons.js';

const kl = (b) => (b.vz < 0 ? `\\left(${b.tex()}\\right)` : b.tex());

export const stammfunktion = (p) => new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);

// Potenzregel Glied für Glied
function potenzregel(p) {
  const teile = [];
  for (let i = p.k.length - 1; i >= 0; i--) {
    const c = p.k[i];
    if (c.null && p.k.length > 1) continue;
    const alt = i === 0 ? c.tex() : `${c.eq(1) ? '' : c.eq(-1) ? '-' : c.tex()}x${i === 1 ? '' : `^{${i}}`}`;
    const f = new Polynom([...Array(i + 1).fill(0), c.div(i + 1)]);
    teile.push(`\\int ${alt}\\,dx = ${f.tex()}`);
  }
  return teile;
}

const bruchGl = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : dezTex(x, 3));

export function rechne(modus, rohF, rohG, rohA, rohB) {
  const { p: f } = poly(ohneKopf(rohF));
  if (f.grad > 8) throw new Error('Der Grad ist zu groß (höchstens 8).');
  const F = stammfunktion(f);
  const schritte = [];
  schritte.push({ titel: 'Funktion', tex: `f(x) = ${f.tex()}` });
  schritte.push({
    titel: 'Potenzregel',
    text: 'Jeden Summanden einzeln: $\\int x^n\\,dx = \\tfrac{1}{n+1}x^{n+1}$',
    tex: potenzregel(f).map((t) => t).join(' \\\\ '),
  });
  const FC = `F(x) = ${F.tex()} + C`;
  if (modus === 'stamm') {
    schritte.push({ titel: 'Stammfunktion', tex: FC });
    return { schritte, art: 'eindeutig', text: 'Stammfunktion', tex: `\\int \\left(${f.tex()}\\right)dx = ${F.tex()} + C`, f, F };
  }
  const grenze = (t) => (String(t).trim() ? lies(t) : null);
  const a = grenze(rohA), b = grenze(rohB);
  const fehler = (text, feld) => Object.assign(new Error(text), { feld });
  if (!a) throw fehler('Bitte die untere Grenze als Zahl eingeben.', 'a');
  if (!b) throw fehler('Bitte die obere Grenze als Zahl eingeben.', 'b');
  if (a.eq(b)) throw fehler('Die Grenzen müssen verschieden sein.', 'b');
  let h = f, G = null;
  if (modus === 'flaeche' && String(rohG).trim()) {
    try { G = poly(ohneKopf(rohG)).p; } catch (e) { throw Object.assign(e, { feld: 'g' }); }
    h = f.sub(G);
    schritte.push({ titel: 'Differenzfunktion', text: 'Fläche zwischen den Graphen: $d(x) = f(x) - g(x)$', tex: `d(x) = \\left(${f.tex()}\\right) - \\left(${G.tex()}\\right) = ${h.tex()}` });
    schritte.push({ titel: 'Stammfunktion von d', tex: `D(x) = ${stammfunktion(h).tex()}` });
  } else if (modus === 'flaeche') {
    schritte.push({ titel: 'Stammfunktion', tex: FC });
  } else schritte.push({ titel: 'Stammfunktion', tex: FC });
  const H = stammfunktion(h);
  const lo = a.wert < b.wert ? a : b, hi = a.wert < b.wert ? b : a;
  const Hn = modus === 'flaeche' && G ? 'D' : 'F';
  const einsetzen = (x) => H.wertExakt(x);
  if (modus === 'bestimmt') {
    const Fb = einsetzen(b), Fa = einsetzen(a);
    const erg = Fb.sub(Fa);
    schritte.push({ titel: 'Grenzen einsetzen', tex: `\\int_{${a.tex()}}^{${b.tex()}} f(x)\\,dx = F(${b.tex()}) - F(${a.tex()}) = ${kl(Fb)} - ${kl(Fa)}` });
    schritte.push({ titel: 'Ergebnis', tex: `= ${erg.tex()}${erg.ganz ? '' : ` \\approx ${dezTex(erg.wert, 3)}`}` });
    return { schritte, art: 'eindeutig', text: 'Bestimmtes Integral', tex: `\\int_{${a.tex()}}^{${b.tex()}} \\left(${f.tex()}\\right)dx = ${erg.tex()}${erg.ganz ? '' : ` \\approx ${dezTex(erg.wert, 3)}`}`, f, F, a, b, wert: erg, lo, hi };
  }
  // Fläche: an Nullstellen von h im Intervall teilen
  const nst = reelleNullstellen(h).map((x) => x.wert).filter((x) => x > lo.wert + 1e-9 && x < hi.wert - 1e-9).sort((u, v) => u - v);
  const alsBruch = (x) => { for (let n = 1; n <= 360; n++) if (Math.abs(x * n - Math.round(x * n)) < 1e-7) return new Bruch(Math.round(x * n), n); return null; };
  const grenzen = [lo.wert, ...nst, hi.wert];
  const exaktGr = grenzen.map(alsBruch);
  const exakt = exaktGr.every(Boolean);
  const vx = (i) => (exakt ? exaktGr[i].tex() : dezTex(grenzen[i], 3));
  const stuecke = [];
  let sum = exakt ? new Bruch(0) : 0;
  for (let i = 0; i < grenzen.length - 1; i++) {
    const w = exakt ? H.wertExakt(exaktGr[i + 1]).sub(H.wertExakt(exaktGr[i])) : H.wert(grenzen[i + 1]) - H.wert(grenzen[i]);
    stuecke.push({ u: grenzen[i], v: grenzen[i + 1], w, i });
    sum = exakt ? sum.add(w.abs()) : sum + Math.abs(w);
  }
  const wz = (w) => (exakt ? w.tex() : dezTex(w, 3));
  const neg = (w) => (exakt ? w.vz < 0 : w < 0);
  const betrag = (w) => (exakt ? w.abs() : Math.abs(w));
  if (nst.length) {
    schritte.push({ titel: 'Nullstellen im Intervall', text: 'Zwischen den Nullstellen getrennt rechnen, damit sich Flächen über und unter der Achse nicht aufheben.', tex: nst.map((x, i) => `x_{${i + 1}} ${exakt ? '=' : '\\approx'} ${exakt ? exaktGr[i + 1].tex() : dezTex(x, 3)}`).join(',\\; ') });
  } else {
    schritte.push({ titel: 'Nullstellen im Intervall', text: `Im Intervall wechselt ${G ? '$d$' : '$f$'} das Vorzeichen nicht – ein Integral genügt.` });
  }
  stuecke.forEach((s) => {
    schritte.push({
      titel: stuecke.length > 1 ? `Teilfläche ${s.i + 1}` : 'Integral',
      text: neg(s.w) ? 'Negativer Wert: die Fläche liegt unter der Achse, es zählt der Betrag.' : undefined,
      tex: `\\int_{${vx(s.i)}}^{${vx(s.i + 1)}} ${G ? 'd' : 'f'}(x)\\,dx = ${wz(s.w)}${neg(s.w) ? ` \\Rightarrow ${wz(betrag(s.w))}` : ''}`,
    });
  });
  const sumTex = exakt ? sum.tex() : dezTex(sum, 3);
  const naeh = exakt && !sum.ganz ? ` \\approx ${dezTex(sum.wert, 3)}` : '';
  const erg = `${exakt ? '=' : '\\approx'} ${sumTex}${naeh}\\ \\text{FE}`;
  if (stuecke.length > 1) schritte.push({ titel: 'Beträge addieren', tex: `A = ${stuecke.map((s) => wz(betrag(s.w))).join(' + ')} ${erg}` });
  const sw = exakt ? sum.wert : sum;
  return { schritte, art: 'eindeutig', text: 'Flächeninhalt', tex: `A ${erg}`, f, G, F, a, b, lo, hi, wert: sw, stuecke, h };
}

// ---------- Oberfläche ----------
const MODI = [['stamm', 'Stammfunktion'], ['bestimmt', 'Bestimmtes Integral'], ['flaeche', 'Fläche']];
const BSP = [
  ['x^2 - 4', '', '-3', '3'], ['0.5x^3 - 2x', '', '-2', '2'], ['-x^2 + 4x', '', '0', '4'],
  ['x^3 - 3x', '', '-2', '2'], ['-x^2 + 6x', 'x', '0', '5'], ['3x^2 - 2x + 1', '', '1', '3'],
];

export function integralWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.integralZustand || (speicher.integralZustand = { modus: 'flaeche', f: 'x^2 - 4', g: '', a: '-3', b: '3' });
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Integralrechner</h1>
        <div class="segment" id="iM">${MODI.map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('')}</div>
        <button class="ul-knopf" id="iBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="iLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-felderliste">
        <label class="rw-feld"><span>f(x)</span><div><input id="if" autocomplete="off" spellcheck="false"></div></label>
        <label class="rw-feld" id="iGw"><span>g(x) (optional)</span><div><input id="ig" autocomplete="off" spellcheck="false" placeholder="leer = x-Achse"></div></label>
        <div class="rw-zeile" id="iGr"><label class="rw-feld"><span>untere Grenze</span><div><input id="ia" inputmode="decimal" autocomplete="off"></div></label><label class="rw-feld"><span>obere Grenze</span><div><input id="ib" inputmode="decimal" autocomplete="off"></div></label></div>
      </div>
      <p class="rw-hinweis">Ganzrationale Funktionen, z. B. 2x^3 − x + 4.</p>
    </div>
    <div class="rw-weg" id="iWeg"></div>
  </section>`;
  const q = (s) => huelle.querySelector(s);
  const el = { f: q('#if'), g: q('#ig'), a: q('#ia'), b: q('#ib') };
  const weg = q('#iWeg');
  const rechneNeu = () => {
    q('#iM').querySelectorAll('button').forEach((b) => b.classList.toggle('aktiv', b.dataset.m === z.modus));
    q('#iGw').style.display = z.modus === 'flaeche' ? '' : 'none';
    q('#iGr').style.display = z.modus === 'stamm' ? 'none' : '';
    Object.values(el).forEach((e) => e.classList.remove('fehler'));
    sichern();
    try {
      const r = rechne(z.modus, z.f, z.g, z.a, z.b);
      let bild = '';
      if (z.modus !== 'stamm') {
        const fn = (x) => r.f.wert(x) - (r.G ? r.G.wert(x) : 0);
        const pad = Math.max(1, (r.hi.wert - r.lo.wert) * 0.25);
        const fg = r.G ? (x) => r.f.wert(x) : null;
        bild = `<div class="rw-bild">${grafikSvg(r.G ? (x) => r.f.wert(x) : (x) => r.f.wert(x), { x0: r.lo.wert - pad, x1: r.hi.wert + pad, flaeche: r.G ? null : { a: r.lo.wert, b: r.hi.wert } })}</div>`;
        if (r.G) bild = `<div class="rw-bild">${grafikSvg(fn, { x0: r.lo.wert - pad, x1: r.hi.wert + pad, flaeche: { a: r.lo.wert, b: r.hi.wert } })}<p class="rw-hinweis" style="text-align:center">Gezeigt: d(x) = f(x) − g(x)</p></div>`;
      }
      weg.innerHTML = `${bild}${schritteHtml(r.schritte)}${ergebnisHtml(r.art, r.text, r.tex)}`;
    } catch (e) {
      el[e.feld || 'f'].classList.add('fehler');
      weg.innerHTML = `<p class="rw-leer">${esc(e.message)}</p>`;
    }
  };
  const fuelle = () => { for (const k of ['f', 'g', 'a', 'b']) el[k].value = z[k]; rechneNeu(); };
  for (const k of ['f', 'g', 'a', 'b']) el[k].addEventListener('input', () => { z[k] = el[k].value; rechneNeu(); });
  q('#iM').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { z.modus = b.dataset.m; rechneNeu(); } });
  q('#iLeer').onclick = () => { z.f = z.g = z.a = z.b = ''; fuelle(); el.f.focus(); };
  q('#iBsp').onclick = () => { const b = BSP[Math.floor(Math.random() * BSP.length)]; [z.f, z.g, z.a, z.b] = b; if (z.modus !== 'flaeche') z.g = ''; fuelle(); };
  fuelle();
  return () => {};
}
