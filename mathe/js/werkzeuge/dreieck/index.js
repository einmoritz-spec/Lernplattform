// Werkzeug: Dreiecksrechner – Sinus- und Kosinussatz mit Rechenweg und Skizze

import { icon } from '../../ui/icons.js';
import { lies, dezTex, dezText, schritteHtml } from '../gemeinsam.js';

const SEITE = ['a', 'b', 'c'];
const WIN = ['\\alpha', '\\beta', '\\gamma'];
const WIN_Z = ['α', 'β', 'γ'];
const rad = (d) => (d * Math.PI) / 180;
const grad = (r) => (r * 180) / Math.PI;
// kleine Werte mit mehr Stellen, sonst stünde dort 0
const stellen = (x) => (x !== 0 && Math.abs(x) < 1 ? 4 : 2);
const S = (x) => dezTex(x, stellen(x));
const SIN = (w) => `\\sin(${S(w)}^\\circ)`;
const COS = (w) => `\\cos(${S(w)}^\\circ)`;
const TOL = 1e-9;

// Aus drei Angaben alle sechs Größen bestimmen. Rückgabe: { fehler } oder { loesungen: [{ s, w, schritte }] }
export function loese(s0, w0) {
  const nS = s0.filter((x) => x != null).length, nW = w0.filter((x) => x != null).length;
  if (s0.some((x) => x != null && !(x > 0)) || w0.some((x) => x != null && !(x > 0 && x < 180))) return { fehler: 'Seiten müssen positiv sein, Winkel zwischen 0° und 180° liegen.' };
  if (nS === 0 && nW > 0) return { fehler: 'Mit Winkeln allein ist die Größe nicht festgelegt – gib mindestens eine Seite an.' };
  if (nS + nW < 3) return { fehler: 'Gib mindestens drei Werte ein, darunter mindestens eine Seite.' };

  const s = s0.slice(), w = w0.slice();
  const schritte = [];
  const gegeben = [s0.map((x) => x != null), w0.map((x) => x != null)];

  const kosSeite = (m, i, j) => { // Seite m aus Seiten i, j und eingeschlossenem Winkel m
    const [x, y, z] = [SEITE[m], SEITE[i], SEITE[j]];
    const v = s[i] ** 2 + s[j] ** 2 - 2 * s[i] * s[j] * Math.cos(rad(w[m]));
    s[m] = Math.sqrt(v);
    schritte.push({ titel: `Kosinussatz: Seite ${x}`, text: `Zwei Seiten und der eingeschlossene Winkel sind bekannt.`, tex: `\\begin{aligned}${x}^2 &= ${y}^2 + ${z}^2 - 2\\,${y}${z}\\cos${WIN[m]}\\\\ &= ${S(s[i])}^2 + ${S(s[j])}^2 - 2 \\cdot ${S(s[i])} \\cdot ${S(s[j])} \\cdot ${COS(w[m])}\\\\ &\\approx ${S(v)}\\\\ ${x} &\\approx ${S(s[m])}\\end{aligned}` });
  };
  const kosWinkel = (m) => { // Winkel m aus drei Seiten
    const i = (m + 1) % 3, j = (m + 2) % 3;
    const [x, y, z] = [SEITE[m], SEITE[i], SEITE[j]];
    const c = (s[i] ** 2 + s[j] ** 2 - s[m] ** 2) / (2 * s[i] * s[j]);
    w[m] = grad(Math.acos(Math.max(-1, Math.min(1, c))));
    schritte.push({ titel: `Kosinussatz: Winkel ${WIN_Z[m]}`, tex: `\\begin{aligned}\\cos${WIN[m]} &= \\frac{${y}^2 + ${z}^2 - ${x}^2}{2\\,${y}${z}} = \\frac{${S(s[i])}^2 + ${S(s[j])}^2 - ${S(s[m])}^2}{2 \\cdot ${S(s[i])} \\cdot ${S(s[j])}}\\\\ &\\approx ${dezTex(c, 4)}\\\\ ${WIN[m]} &\\approx ${S(w[m])}^\\circ\\end{aligned}` });
  };
  const summe = (m) => {
    const [i, j] = [0, 1, 2].filter((k) => k !== m);
    w[m] = 180 - w[i] - w[j];
    schritte.push({ titel: `Winkelsumme: ${WIN_Z[m]}`, text: 'Die Winkel im Dreieck ergeben zusammen 180°.', tex: `\\begin{aligned}${WIN[m]} &= 180^\\circ - ${WIN[i]} - ${WIN[j]}\\\\ &= 180^\\circ - ${S(w[i])}^\\circ - ${S(w[j])}^\\circ = ${S(w[m])}^\\circ\\end{aligned}` });
  };
  const sinSeite = (m, k) => { // Seite m aus Seite k über den Sinussatz
    const [x, y] = [SEITE[m], SEITE[k]];
    s[m] = (s[k] * Math.sin(rad(w[m]))) / Math.sin(rad(w[k]));
    schritte.push({ titel: `Sinussatz: Seite ${x}`, tex: `\\frac{${x}}{\\sin${WIN[m]}} = \\frac{${y}}{\\sin${WIN[k]}} \\;\\Rightarrow\\; ${x} = ${y} \\cdot \\frac{\\sin${WIN[m]}}{\\sin${WIN[k]}} = ${S(s[k])} \\cdot \\frac{${SIN(w[m])}}{${SIN(w[k])}} \\approx ${S(s[m])}` });
  };
  const fertig = (extra = []) => ({ loesungen: [{ s: s.slice(), w: w.slice(), schritte: schritte.concat(extra), gegeben }] });

  // ---- mindestens zwei Winkel: Winkelsumme, dann Sinussatz ----
  if (nW >= 2) {
    if (nW === 3 && Math.abs(w[0] + w[1] + w[2] - 180) > 0.05) return { fehler: 'Die drei Winkel ergeben zusammen nicht 180°.' };
    if (nW === 2) { const m = w.findIndex((x) => x == null); if (w[(m + 1) % 3] + w[(m + 2) % 3] >= 180) return { fehler: 'Die beiden Winkel ergeben zusammen mindestens 180° – das ist kein Dreieck.' }; summe(m); }
    const ref = s.findIndex((x) => x != null);
    for (let m = 0; m < 3; m++) {
      if (s[m] == null) sinSeite(m, ref);
      else if (m !== ref && Math.abs(s[m] - (s[ref] * Math.sin(rad(w[m]))) / Math.sin(rad(w[ref]))) > 0.01 * s[m]) return { fehler: 'Die Angaben passen nicht zusammen (Sinussatz verletzt).' };
    }
    return fertig();
  }

  // ---- drei Seiten ----
  if (nS === 3) {
    if (!(s[0] + s[1] > s[2] && s[0] + s[2] > s[1] && s[1] + s[2] > s[0])) return { fehler: 'Kein Dreieck: Zwei Seiten müssen zusammen immer länger sein als die dritte.' };
    kosWinkel(0); kosWinkel(1); summe(2);
    const bekannt = w0.findIndex((x) => x != null);
    if (bekannt >= 0 && Math.abs(w[bekannt] - w0[bekannt]) > 0.1) return { fehler: `Der angegebene Winkel ${WIN_Z[bekannt]} passt nicht zu den drei Seiten.` };
    return fertig();
  }

  // ---- zwei Seiten und ein Winkel ----
  const m = s.findIndex((x) => x == null);
  const [i, j] = [0, 1, 2].filter((k) => k !== m);
  if (w[m] != null) { // eingeschlossener Winkel (SWS)
    kosSeite(m, i, j);
    kosWinkel(i);
    summe(j);
    return fertig();
  }
  // Winkel liegt gegenüber einer bekannten Seite (SsW)
  const k = w.findIndex((x) => x != null), l = k === i ? j : i; // k: Seite und Winkel bekannt, l: andere bekannte Seite
  const sinL = (s[l] * Math.sin(rad(w[k]))) / s[k];
  if (sinL > 1 + TOL) return { fehler: `Kein Dreieck: ${SEITE[l]} ist zu lang – der Sinus müsste größer als 1 sein.` };
  const w1 = grad(Math.asin(Math.min(1, sinL)));
  const kandidaten = Math.abs(sinL - 1) < TOL ? [90] : [w1, 180 - w1];
  const gueltig = kandidaten.filter((x) => w[k] + x < 180 - 1e-9);
  if (!gueltig.length) return { fehler: 'Mit diesen Werten gibt es kein Dreieck.' };
  const kopf = { titel: `Sinussatz: Winkel ${WIN_Z[l]}`, tex: `\\begin{aligned}\\frac{\\sin${WIN[l]}}{${SEITE[l]}} &= \\frac{\\sin${WIN[k]}}{${SEITE[k]}} \\;\\Rightarrow\\; \\sin${WIN[l]} = ${SEITE[l]} \\cdot \\frac{\\sin${WIN[k]}}{${SEITE[k]}} = ${S(s[l])} \\cdot \\frac{${SIN(w[k])}}{${S(s[k])}} \\approx ${dezTex(sinL, 4)}\\end{aligned}` };
  const loesungen = gueltig.map((wl, idx) => {
    const sc = [], ss = s.slice(), ww = w.slice();
    ww[l] = wl;
    sc.push({ ...kopf, text: gueltig.length > 1 ? `Der Sinus hat zwei passende Winkel: ${dezText(w1)}° und ${dezText(180 - w1)}°. Beide ergeben ein Dreieck – das ist der mehrdeutige Fall (Lösung ${idx + 1} von 2).` : undefined, tex: `${kopf.tex.slice(0, -'\\end{aligned}'.length)}\\\\ ${WIN[l]} ${gueltig.length > 1 ? (idx ? `= 180^\\circ - ${S(w1)}^\\circ` : '') : ''} \\approx ${S(wl)}^\\circ\\end{aligned}` });
    ww[m] = 180 - ww[k] - ww[l];
    sc.push({ titel: `Winkelsumme: ${WIN_Z[m]}`, text: 'Die Winkel im Dreieck ergeben zusammen 180°.', tex: `\\begin{aligned}${WIN[m]} &= 180^\\circ - ${S(ww[k])}^\\circ - ${S(ww[l])}^\\circ\\\\ &= ${S(ww[m])}^\\circ\\end{aligned}` });
    ss[m] = (ss[k] * Math.sin(rad(ww[m]))) / Math.sin(rad(ww[k]));
    sc.push({ titel: `Sinussatz: Seite ${SEITE[m]}`, tex: `${SEITE[m]} = ${SEITE[k]} \\cdot \\frac{\\sin${WIN[m]}}{\\sin${WIN[k]}} = ${S(ss[k])} \\cdot \\frac{${SIN(ww[m])}}{${SIN(ww[k])}} \\approx ${S(ss[m])}` });
    return { s: ss, w: ww, schritte: sc, gegeben };
  });
  return { loesungen };
}

export function kenngroessen(s, w) {
  const umfang = s[0] + s[1] + s[2];
  const flaeche = 0.5 * s[1] * s[2] * Math.sin(rad(w[0]));
  const gl = (x, y) => Math.abs(x - y) < 1e-9 * Math.max(x, y, 1);
  const art = [];
  const gross = Math.max(...w);
  art.push(Math.abs(gross - 90) < 0.005 ? 'rechtwinklig' : gross > 90 ? 'stumpfwinklig' : 'spitzwinklig');
  if (gl(s[0], s[1]) && gl(s[1], s[2])) art.push('gleichseitig'); else if (gl(s[0], s[1]) || gl(s[1], s[2]) || gl(s[0], s[2])) art.push('gleichschenklig');
  return { umfang, flaeche, art: art.join(', ') };
}

// ---------- Skizze ----------
function skizze(s, w, gegeben) {
  const Wd = 520, Hd = 300, R = 44;
  const [a, b, c] = s;
  const P = { A: [0, 0], B: [c, 0], C: [b * Math.cos(rad(w[0])), b * Math.sin(rad(w[0]))] };
  const xs = Object.values(P).map((p) => p[0]), ys = Object.values(P).map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y1 = Math.max(...ys);
  const k = Math.min((Wd - 2 * R) / (x1 - x0 || 1), (Hd - 2 * R) / (y1 || 1));
  const offx = (Wd - k * (x1 - x0)) / 2, offy = (Hd - k * y1) / 2;
  const T = ([x, y]) => [offx + (x - x0) * k, Hd - offy - y * k];
  const [A, B, C] = [P.A, P.B, P.C].map(T);
  const Z = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const norm = ([x, y]) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const farbe = (g) => (g ? '#2563eb' : '#334155');
  const ecken = [[A, 'A', 0, B, C], [B, 'B', 1, C, A], [C, 'C', 2, A, B]];
  let svg = `<path d="M${A} L${B} L${C} Z" fill="#eef4ff" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>`;
  for (const [V, name, idx, N1, N2] of ecken) {
    const e1 = norm([N1[0] - V[0], N1[1] - V[1]]), e2 = norm([N2[0] - V[0], N2[1] - V[1]]);
    const r = 24, p1 = [V[0] + e1[0] * r, V[1] + e1[1] * r], p2 = [V[0] + e2[0] * r, V[1] + e2[1] * r];
    const kreuz = e1[0] * e2[1] - e1[1] * e2[0];
    svg += Math.abs(w[idx] - 90) < 0.005
      ? `<path d="M${p1} L${p1[0] + e2[0] * r},${p1[1] + e2[1] * r} L${p2}" fill="none" stroke="${farbe(gegeben[1][idx])}" stroke-width="1.8"/>`
      : `<path d="M${p1} A${r} ${r} 0 0 ${kreuz > 0 ? 1 : 0} ${p2}" fill="none" stroke="${farbe(gegeben[1][idx])}" stroke-width="1.8"/>`;
    const inn = norm([Z[0] - V[0], Z[1] - V[1]]);
    svg += `<text x="${V[0] + inn[0] * 68}" y="${V[1] + inn[1] * 68 + 4}" text-anchor="middle" class="wl" fill="${farbe(gegeben[1][idx])}">${WIN_Z[idx]} = ${dezText(w[idx], 1)}°</text>`;
    const aus = norm([V[0] - Z[0], V[1] - Z[1]]);
    svg += `<text x="${V[0] + aus[0] * 15}" y="${V[1] + aus[1] * 15 + 5}" text-anchor="middle" class="ev">${name}</text>`;
  }
  const kante = (U, V, name, idx) => {
    const M = [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2], aus = norm([M[0] - Z[0], M[1] - Z[1]]);
    return `<text x="${M[0] + aus[0] * 22}" y="${M[1] + aus[1] * 22 + 4}" text-anchor="middle" class="sl" fill="${farbe(gegeben[0][idx])}">${name} = ${dezText(s[idx], stellen(s[idx]))}</text>`;
  };
  svg += kante(B, C, 'a', 0) + kante(A, C, 'b', 1) + kante(A, B, 'c', 2);
  return `<svg viewBox="0 0 ${Wd} ${Hd}" class="rw-skizze" role="img" aria-label="Skizze des Dreiecks">${svg}</svg>`;
}

const BEISPIELE = [
  () => { const a = 4 + Math.random() * 8, b = 4 + Math.random() * 8, c = Math.abs(a - b) + 1 + Math.random() * (Math.min(a + b, 18) - Math.abs(a - b) - 1.5); return { s: [a, b, c], w: [] }; },
  () => ({ s: [4 + Math.random() * 8, 4 + Math.random() * 8, null], w: [null, null, 25 + Math.random() * 110] }),
  () => ({ s: [null, null, 4 + Math.random() * 8], w: [25 + Math.random() * 50, 25 + Math.random() * 60, null] }),
  () => { const b = 5 + Math.random() * 6; return { s: [b + 1 + Math.random() * 4, b, null], w: [30 + Math.random() * 50, null, null] }; },
];
const rund = (x, st) => String(Math.round(x * 10 ** st) / 10 ** st).replace('.', ',');

export function dreieckWerkzeug(huelle, { speicher, sichern }) {
  const z = speicher.dreieckZustand || (speicher.dreieckZustand = { s: ['5', '7', ''], w: ['', '', '60'] });
  let wahl = 0;
  huelle.innerHTML = `<section class="rw">
    <div class="rw-eingabe">
      <div class="rw-kopf"><h1>Dreiecksrechner</h1>
        <button class="ul-knopf" id="dBsp">${icon('zufall')}<span>Beispiel</span></button>
        <button class="ul-knopf" id="dLeer">${icon('reset')}<span>Leeren</span></button>
      </div>
      <div class="rw-gruppe"><b>Seiten</b><div>${SEITE.map((n, i) => `<label><span class="rw-var">${n}</span><input data-art="s" data-i="${i}" inputmode="decimal" autocomplete="off"></label>`).join('')}</div></div>
      <div class="rw-gruppe"><b>Winkel</b><div>${WIN_Z.map((n, i) => `<label><span class="rw-var">${n}</span><input data-art="w" data-i="${i}" inputmode="decimal" autocomplete="off"><span class="rw-op">°</span></label>`).join('')}</div></div>
      <p class="rw-hinweis">Mindestens drei Werte, davon eine Seite. α liegt gegenüber a, β gegenüber b, γ gegenüber c.</p>
    </div>
    <div class="rw-weg" id="dWeg"></div>
  </section>`;
  const felder = [...huelle.querySelectorAll('input')];
  const weg = huelle.querySelector('#dWeg');
  const feld = (art, i) => felder.find((f) => f.dataset.art === art && +f.dataset.i === i);
  const fuelle = () => { felder.forEach((f) => { f.value = z[f.dataset.art][+f.dataset.i]; }); wahl = 0; rechne(); };
  const rechne = () => {
    sichern();
    let fehlerFeld = false;
    const lesen = (art) => z[art].map((t, i) => {
      if (!String(t).trim()) { feld(art, i).classList.remove('fehler'); return null; }
      const b = lies(String(t).replace(/°/g, '')); const v = b && b.wert;
      feld(art, i).classList.toggle('fehler', !(v > 0)); if (!(v > 0)) fehlerFeld = true;
      return v > 0 ? v : null;
    });
    const s = lesen('s'), w = lesen('w');
    if (fehlerFeld) { weg.innerHTML = '<p class="rw-leer">Bitte nur positive Zahlen eingeben.</p>'; return; }
    if (s.every((x) => x == null) && w.every((x) => x == null)) { weg.innerHTML = '<p class="rw-leer">Gib mindestens drei Werte ein.</p>'; return; }
    const r = loese(s, w);
    if (r.fehler) { weg.innerHTML = `<p class="rw-leer">${r.fehler}</p>`; return; }
    wahl = Math.min(wahl, r.loesungen.length - 1);
    const L = r.loesungen[wahl], k = kenngroessen(L.s, L.w);
    const zelle = (n, wert, einheit, ist) => `<div class="rw-wert ${ist ? 'gegeben' : ''}"><span>${n}</span><b>${wert}${einheit}</b><i>${ist ? 'gegeben' : 'berechnet'}</i></div>`;
    weg.innerHTML = `${r.loesungen.length > 1 ? `<div class="segment rw-wahl">${r.loesungen.map((_, i) => `<button data-l="${i}" class="${i === wahl ? 'aktiv' : ''}">Lösung ${i + 1}</button>`).join('')}</div><p class="rw-hinweis rw-mehr">Zwei Dreiecke passen zu diesen Angaben (Seite-Seite-Winkel mit der kürzeren Seite gegenüber dem Winkel).</p>` : ''}
      <div class="rw-bild">${skizze(L.s, L.w, L.gegeben)}</div>
      <div class="rw-werte">${SEITE.map((n, i) => zelle(n, dezText(L.s[i], stellen(L.s[i])), '', L.gegeben[0][i])).join('')}${WIN_Z.map((n, i) => zelle(n, dezText(L.w[i], 2), '°', L.gegeben[1][i])).join('')}</div>
      <div class="rw-kenn"><div><span>Umfang</span><b>u = ${dezText(k.umfang, stellen(k.umfang))}</b></div><div><span>Flächeninhalt</span><b>A = ${dezText(k.flaeche, stellen(k.flaeche))}</b></div><div><span>Art</span><b>${k.art}</b></div></div>
      ${schritteHtml(L.schritte)}`;
  };
  felder.forEach((f) => f.addEventListener('input', () => { z[f.dataset.art][+f.dataset.i] = f.value; wahl = 0; rechne(); }));
  weg.addEventListener('click', (e) => { const b = e.target.closest('[data-l]'); if (b) { wahl = +b.dataset.l; rechne(); } });
  huelle.querySelector('#dLeer').onclick = () => { z.s = ['', '', '']; z.w = ['', '', '']; fuelle(); felder[0].focus(); };
  huelle.querySelector('#dBsp').onclick = () => {
    const bsp = BEISPIELE[Math.floor(Math.random() * BEISPIELE.length)]();
    z.s = [0, 1, 2].map((i) => (bsp.s[i] == null ? '' : rund(bsp.s[i], 1)));
    z.w = [0, 1, 2].map((i) => (bsp.w[i] == null ? '' : rund(bsp.w[i], 1)));
    fuelle();
  };
  fuelle();
  return () => {};
}
