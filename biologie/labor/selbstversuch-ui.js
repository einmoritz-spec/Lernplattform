// Selbstversuche: Aussehen, Statistik, Diagramme und leiser Ton
import { de } from './rahmen.js';

export const CSS = `
.sv.lb .lb-chips button, .sv.lb .lb-seg button { min-height: 44px; }
.sv input[type="range"] { height: 44px; }
.sv-ziel { flex: 1; min-width: 0; margin: 0; padding-left: 4px; font-size: 15.5px; font-weight: 650; line-height: 1.35; }
.sv .lb-buehne { height: 420px; background: var(--flaeche); }
.sv .lb-voll .lb-buehne { height: auto; }
.sv-sag { min-height: 46px; margin: 0; padding: 11px 16px; border-top: 1px solid var(--linie); font-size: 15px; line-height: 1.6; text-align: center; }
.sv .lb-leiste { justify-content: center; min-height: 61px; } .sv .lb-leiste:empty, .sv .lb-regler:empty { display: none; }
.sv .lb-regler { border-top: 1px solid var(--linie); padding-top: 10px; }
.sv-feld { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; width: 100%; padding: 16px; text-align: center; user-select: none; -webkit-user-select: none; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.sv-feld[role="button"] { cursor: pointer; }
.sv-feld:focus-visible, .sv-puls:focus-visible { outline: 3px solid var(--fach); outline-offset: -5px; }
.sv-kreis { display: grid; place-items: center; width: 176px; height: 176px; border: 3px dashed var(--linie-stark); border-radius: 50%; }
.sv-kreis svg { width: 64px; height: 64px; color: var(--grau); }
.sv-kreis.an { border: 0; background: #f59e0b; } .sv-kreis.links { border: 0; background: #2f7bf6; }
.sv-kreis.rechts { border: 0; border-radius: 26px; background: #f0761f; }
.sv-kreis.zahl { border: 0; background: var(--hell); }
.sv-kreis b { font-size: 46px; line-height: 1; font-variant-numeric: tabular-nums; } .sv-kreis small { display: block; margin-top: 4px; font-size: 15px; color: var(--grau); }
.sv-ruf { min-height: 28px; font-size: 19px; font-weight: 700; }
.sv-stand { display: flex; gap: 8px; } .sv-stand i { width: 11px; height: 11px; border: 2px solid var(--linie-stark); border-radius: 50%; } .sv-stand i.ok { border-color: var(--fach); background: var(--fach); }
.sv-paar { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; max-width: 560px; }
.sv-paar button { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 68px; border: 2px solid var(--linie-stark); border-radius: 16px; background: var(--flaeche); color: var(--text); font-size: 16px; font-weight: 700; touch-action: manipulation; }
.sv-paar i { width: 26px; height: 26px; border-radius: 50%; background: #2f7bf6; } .sv-paar button + button i { border-radius: 5px; background: #f0761f; }
.sv .sv-canvas { position: absolute; inset: 0; height: 100%; touch-action: manipulation; }
.sv-stroop { background: #1a2130; color: #dfe5f0; }
.sv-wort { min-height: 1.2em; font-size: clamp(56px, 13vw, 104px); font-weight: 800; line-height: 1.2; letter-spacing: .02em; }
.sv-stroop .sv-ruf { font-size: 17px; font-weight: 600; min-height: 26px; } .sv-stroop .sv-stand { font-size: 15px; color: #a9b4c8; }
.sv-farben { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; width: 100%; max-width: 480px; }
.sv-farben button { min-height: 66px; border: 3px solid transparent; border-radius: 16px; color: #101623; font-size: 23px; font-weight: 800; touch-action: manipulation; }
.sv-farben button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
.sv-puls { display: grid; place-items: center; align-content: center; gap: 2px; width: 168px; height: 168px; border: 0; border-radius: 50%; background: color-mix(in srgb, var(--z-rot) 14%, var(--flaeche)); color: var(--z-rot); cursor: pointer; touch-action: manipulation; }
.sv-puls svg { width: 74px; height: 74px; } .sv-puls span { font-size: 15px; font-weight: 700; color: var(--text); }
.sv-puls.schlag svg { transform: scale(1.14); } .sv-puls svg { transition: transform .12s; }
.sv-freq { font-size: 16px; color: var(--grau); font-variant-numeric: tabular-nums; } .sv-freq b { margin-right: 6px; font-size: 40px; line-height: 1.1; color: var(--text); }
.sv-balken { display: flex; align-items: flex-end; justify-content: center; gap: 5px; width: 100%; height: 74px; } .sv-balken i { flex: 0 1 13px; min-width: 3px; border-radius: 4px 4px 0 0; background: var(--z-rot); }
.sv-frage { max-width: 460px; margin: 0; font-size: 18px; line-height: 1.5; } .sv-frage small { display: block; margin-top: 10px; font-size: 14.5px; color: var(--grau); }
.sv-zeit { position: absolute; left: 0; bottom: 0; height: 6px; background: var(--fach); }
.sv-nb { position: absolute; inset: 0; background: #e7e7e7; } .sv-nb svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.sv-diag svg { display: block; width: 100%; overflow: visible; } .sv-diag text { font-size: 12.5px; fill: var(--grau); font-variant-numeric: tabular-nums; } .sv-diag .st { font-size: 14.5px; font-weight: 700; fill: var(--text); }
.sv-befund { margin: 10px 0 0; } .sv-befund p { margin: 6px 0; }
.sv-leer { margin: 0; color: var(--grau); }
.sv details { margin-top: 12px; padding: 0; border-top: 1px solid var(--linie); } .sv summary { display: flex; align-items: center; justify-content: space-between; min-height: 48px; padding: 0; font-weight: 700; cursor: pointer; list-style: none; } .sv summary::-webkit-details-marker { display: none; }
.sv summary::after { content: ""; width: 9px; height: 9px; margin-right: 6px; border: solid var(--grau); border-width: 0 2px 2px 0; transform: rotate(45deg); } .sv details[open] summary::after { transform: rotate(-135deg); }
.sv details p { margin: 0 0 10px; }
.sv-farbpaare { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 6px 14px; margin: 10px 0 0; padding: 0; list-style: none; font-size: 14px; } .sv-farbpaare li { display: flex; align-items: center; gap: 6px; } .sv-farbpaare i { flex: none; width: 24px; height: 24px; border-radius: 6px; }
.sv-privat { margin: 14px 2px 0; font-size: 13.5px; color: var(--grau); }
@media (max-width: 560px) { .sv [data-o="auge"] { width: 100%; } .sv .lb-buehne { height: 390px; } .sv .lb-karte { padding: 14px; } .sv .lb-leiste .lb-seg { display: flex; width: 100%; } .sv .lb-leiste .lb-seg button { flex: 1; padding: 0 6px; } }
@media (prefers-reduced-motion: reduce) { .sv-puls svg { transition: none; } .sv-puls.schlag svg { transform: none; } }
`;

export const median = (l) => { const s = [...l].sort((a, b) => a - b), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };
export const mittel = (l) => l.reduce((a, b) => a + b, 0) / l.length;
// Zeitpunkt des Tippens aus dem Ereignis, damit Wartezeiten im Browser nicht mitzählen
export const zeitpunkt = (e) => { const j = performance.now(); return e && Math.abs(j - e.timeStamp) < 2000 ? e.timeStamp : j; };
export const stand = (n, von) => Array.from({ length: von }, (_, i) => `<i class="${i < n ? 'ok' : ''}"></i>`).join('');

const stufe = (spanne, n) => { const r = spanne / n, p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= r); };
const farbe = (f) => (f.startsWith('--') ? `var(${f})` : f);

// Punktdiagramm: je Zeile ein Name, alle Einzelwerte und der Median als Strich
export function punkte(host, zeilen, { einheit = 'ms', achse = 'Zeit', stellen = 0, min = 0, mind = 400 } = {}) {
  const B = Math.max(260, host.clientWidth), L = 104, R = 18, Z = 54, H = zeilen.length * Z + 42, max = Math.max(mind, ...zeilen.flatMap((z) => z.werte)) * 1.04;
  const X = (v) => L + ((v - min) / (max - min)) * (B - L - R), s = stufe(max - min, B < 420 ? 3 : 6); let t = '';
  for (let v = Math.ceil(min / s) * s; v <= max; v += s) t += `<path d="M${X(v)} 4V${H - 38}" style="stroke:var(--linie)"/><text x="${X(v)}" y="${H - 21}" text-anchor="middle">${de(v, s % 1 ? 1 : 0)}</text>`;
  zeilen.forEach((z, i) => {
    const y = i * Z + 28, m = median(z.werte), f = farbe(z.farbe);
    t += `<text class="st" x="0" y="${y - 3}">${z.name}</text><text x="0" y="${y + 15}">${z.werte.length ? `Median ${de(m, stellen)}` : 'noch offen'}</text>`;
    if (!z.werte.length) return;
    t += z.werte.map((v, k) => `<circle cx="${X(v)}" cy="${y + ((k * 7) % 5 - 2) * 3}" r="5.500" style="fill:${f};fill-opacity:.55;stroke:${f}"/>`).join('') + `<path d="M${X(m)} ${y - 19}V${y + 19}" stroke-width="3.500" stroke-linecap="round" style="stroke:var(--text)"/>`;
  });
  t += `<text x="${B - R}" y="${H - 3}" text-anchor="end">${achse} in ${einheit}</text>`;
  const text = zeilen.filter((z) => z.werte.length).map((z) => `${z.name}: Median ${de(median(z.werte), stellen)} ${einheit}, Einzelwerte ${z.werte.map((v) => de(v, stellen)).join('; ')}`).join('. ');
  host.innerHTML = `<svg viewBox="0 0 ${B} ${H}" height="${H}" role="img" aria-label="Punktdiagramm. ${text}">${t}</svg>`;
}

// Pulskurve über die Erholungszeit
export function kurve(host, { punkte: p, ruhe, bsp }) {
  const B = Math.max(260, host.clientWidth), H = 236, L = 38, R = 12, U = 196, werte = [...p.map((q) => q.f), ruhe || 70], von = Math.floor((Math.min(...werte) - 12) / 20) * 20, bis = Math.max(von + 60, Math.ceil((Math.max(...werte) + 6) / 20) * 20);
  const X = (t) => L + (t / 120) * (B - L - R), Y = (f) => U - ((f - von) / (bis - von)) * (U - 14), f = bsp ? 'var(--z-violett)' : 'var(--z-rot)'; let t = '';
  for (let v = von; v <= bis; v += 20) t += `<path d="M${L} ${Y(v)}H${B - R}" style="stroke:var(--linie)"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  for (let s = 0; s <= 120; s += 30) t += `<text x="${X(s)}" y="${U + 18}" text-anchor="middle">${s}</text>`;
  if (ruhe) t += `<path d="M${L} ${Y(ruhe)}H${B - R}" stroke-dasharray="6 5" stroke-width="2" style="stroke:var(--z-tuerkis)"/><text x="${B - R}" y="${Y(ruhe) + 17}" text-anchor="end">in Ruhe ${Math.round(ruhe)}</text>`;
  t += `<path d="${p.map((q, i) => `${i ? 'L' : 'M'}${X(q.t)} ${Y(q.f)}`).join('')}" fill="none" stroke-width="2.500" stroke-linejoin="round" style="stroke:${f}"/>${p.map((q) => `<circle cx="${X(q.t)}" cy="${Y(q.f)}" r="5" style="fill:${f}"/>`).join('')}`;
  t += `<text x="${B - R}" y="${H - 4}" text-anchor="end">Zeit nach den Kniebeugen in s</text>`;
  host.innerHTML = `<p class="lb-klein">Schläge pro Minute${bsp ? '. Beispiel, berechnet' : ''}</p><svg viewBox="0 0 ${B} ${H}" height="${H}" role="img" aria-label="Pulskurve. ${p.map((q) => `Nach ${q.t} s: ${Math.round(q.f)}`).join(', ')}">${t}</svg>`;
}

// Leiser Ton. piep() gibt den Zeitpunkt zurück, zu dem er zu hören ist
export function ton() {
  let ac = null;
  return {
    async auf() { try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') await Promise.race([ac.resume(), new Promise((r) => setTimeout(r, 600))]); return ac?.state === 'running'; } catch { return false; } },
    piep() {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + 0.03;
      o.frequency.value = 660; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.004); g.gain.setValueAtTime(0.12, t + 0.14); g.gain.linearRampToValueAtTime(0, t + 0.18);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.2);
      return performance.now() + 30 + ((ac.baseLatency || 0) + (ac.outputLatency || 0)) * 1000;
    },
    zu() { ac?.close().catch(() => {}); ac = null; },
  };
}
