// Labor „Mikroskop“: echte Präparate verschieben, scharf stellen, beleuchten, vermessen und Strukturen suchen
import { labor, $, $$, de, icon, chips, setzeChip, seg, setzeSeg, regler, knopf, vollKnopf, setze, aufgaben, esc } from './rahmen.js';
import { PRAEPARATE } from './mikroskop-praeparate.js';

const STUFEN = [1, 2.1, 4]; // Vergrößerung gegenüber der kleinsten Stufe
const SCHAERFENTIEFE = [0.09, 0.045, 0.02]; // so weit darf der Trieb daneben liegen, bis es sichtbar unscharf wird
const CSS = `
.mk-raster { display: grid; grid-template-columns: minmax(0, 1fr) 300px; }
.mk-buehne { background: #07090d; display: grid; place-items: center; height: min(62vh, 580px); min-height: 320px; }
.mk-feld { position: relative; border-radius: 50%; overflow: hidden; background: #f4f4ee; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }
.mk-feld:active { cursor: grabbing; } .mk-feld.miss, .mk-feld.miss:active { cursor: crosshair; }
.mk-feld:focus-visible { outline: 3px solid #7ea6ff; outline-offset: 3px; }
.mk-feld canvas { position: absolute; inset: 0; height: 100%; }
.mk-feld::after { content: ''; position: absolute; inset: 0; border-radius: 50%; box-shadow: inset 0 0 34px 8px rgba(0, 0, 0, .5); pointer-events: none; }
.mk-stab { position: absolute; left: 12px; bottom: 10px; color: #e5e9f2; font-size: 13px; font-weight: 650; pointer-events: none; }
.mk-stab i { display: block; height: 7px; margin-bottom: 3px; border: 2px solid currentColor; border-top: 0; }
.mk-wo { position: absolute; right: 10px; bottom: 10px; width: 76px; border: 1.5px solid rgba(255, 255, 255, .55); border-radius: 5px; overflow: hidden; pointer-events: none; }
.mk-wo img { display: block; width: 100%; opacity: .8; } .mk-wo i { position: absolute; border: 2px solid #ffb020; border-radius: 50%; box-shadow: 0 0 0 1px rgba(0, 0, 0, .5); }
.mk-buehne .lb-rund { position: absolute; right: 8px; top: 8px; color: #e5e9f2; background: rgba(255, 255, 255, .1); }
.mk-pult { display: flex; flex-direction: column; gap: 10px; padding: 14px; border-left: 1px solid var(--linie); }
.mk-pult .lb-seg { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); } .mk-pult .lb-seg button { padding: 0 4px; min-height: 44px; }
.mk-pult h3 { margin: 0 0 4px; font-size: 13.5px; }
.mk-pult .lb-regler { padding: 0; } .mk-pult .lb-regler label { flex-basis: 120px; } .mk-pult .lb-regler b { display: none; }
.mk-tisch { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.mk-tisch button { display: grid; place-items: center; height: 44px; border: 0; border-radius: 11px; background: var(--hell); color: var(--text); }
.mk-tisch .ic { width: 20px; height: 20px; }
.mk-suche { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 10px 14px; border-top: 1px solid var(--linie); min-height: 64px; }
.mk-suche > b { margin-right: 4px; }
.mk-suche button { display: inline-flex; align-items: center; gap: 7px; min-height: 44px; padding: 0 14px; border: 1.5px solid var(--linie-stark); border-radius: 12px; background: var(--flaeche); color: var(--text); font-weight: 600; font-size: 14px; }
.mk-suche button[aria-pressed="true"] { border-color: var(--fach); box-shadow: inset 0 0 0 1px var(--fach); }
.mk-suche button.da { color: var(--z-gruen); border-color: var(--z-gruen); } .mk-suche button .ic { width: 16px; height: 16px; }
.mk-sag { margin: 0; padding: 0 14px 12px; min-height: 34px; font-size: 14.5px; }
@media (max-width: 760px) {
  .mk-raster { display: contents; } .mk-suche { order: 1; border-top: 0; } .mk-sag { order: 2; } .mk-pult { order: 3; } .lb-voll .mk-buehne { flex: none; }
  .mk-buehne { height: min(100vw, 56vh); }
  .mk-pult { border-left: 0; border-top: 1px solid var(--linie); padding: 10px 12px; }
}
.lb-voll .mk-raster { flex: 1; min-height: 0; } @media (min-width: 761px) { .lb-voll .mk-buehne { height: auto; } }
`;

export default (el) => labor(el, CSS, (box, ctx) => {
  const ids = Object.keys(PRAEPARATE), S = { id: ids[0], stufe: 0, x: 0.5, y: 0.5, grob: 0.5, fein: 0, licht: 0.6, blende: 0.5, miss: false, strecke: null, ziel: null, da: new Set(), zeigen: false };
  box.innerHTML = `${chips(PRAEPARATE, S.id)}
  <div class="lb-haupt">
    <div class="mk-raster">
      <div class="lb-buehne mk-buehne">
        <div class="mk-feld" tabindex="0" role="application"><canvas class="mk-bild"></canvas><canvas class="mk-drauf"></canvas></div>
        <div class="mk-stab" hidden><i></i><span></span></div>
        <div class="mk-wo" aria-hidden="true"><img alt=""><i></i></div>${vollKnopf()}
      </div>
      <div class="mk-pult">
        <div><h3>Vergrößerung</h3>${seg('stufe', { 0: 'schwach', 1: 'mittel', 2: 'stark' }, '0')}</div>
        <div class="lb-regler">${regler('grob', 'Grobtrieb', 0, 1, 0.005, 0.5)}${regler('fein', 'Feintrieb', -0.08, 0.08, 0.001, 0)}${regler('licht', 'Licht', 0, 1, 0.01, 0.6)}${regler('blende', 'Blende', 0, 1, 0.01, 0.5)}</div>
        <div><h3>Objektträger schieben</h3><div class="mk-tisch">${[['links', 'nach links', '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>'], ['hoch', 'nach oben', '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>'], ['runter', 'nach unten', '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>'], ['rechts', 'nach rechts', '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>']].map(([k, n, p]) => `<button type="button" data-tisch="${k}" aria-label="Objektträger ${n}" title="Objektträger ${n}">${icon(p)}</button>`).join('')}</div>
        <p class="lb-klein">Im Mikroskop wandert das Bild genau andersherum.</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${knopf('miss', 'Messen', 'leise', 'aria-pressed="false"')}${knopf('zeigen', 'Beschriften', 'leise', 'aria-pressed="false"')}</div>
      </div>
    </div>
    <div class="mk-suche"></div>
    <p class="mk-sag" role="status"></p>
  </div>
  <div class="lb-zwei"><div class="lb-karte mk-text"></div><div class="mk-auf"></div></div>
  <p class="lb-quelle"></p>`;
  const buehne = $('.mk-buehne', box), feld = $('.mk-feld', box), cv = $('.mk-bild', box), cd = $('.mk-drauf', box), stab = $('.mk-stab', box), wo = $('.mk-wo', box);
  const geloest = aufgaben($('.mk-auf', box), [
    { id: 'mk-scharf', text: 'Stell ein Präparat bei starker Vergrößerung scharf.', nach: 'Je stärker die Vergrößerung, desto dünner die scharfe Schicht.' },
    { id: 'mk-suche', text: 'Finde in einem Präparat alle gesuchten Strukturen.', nach: 'Erst schwach vergrößern und Überblick gewinnen, dann genauer hinsehen.' },
    { id: 'mk-lang', text: 'Miss, wie lang das Pantoffeltierchen ist.', nach: 'Rund 200 µm, also 0,2 mm.' },
  ]);
  const sag = (t) => { $('.mk-sag', box).textContent = t || ''; };
  let P, bild = null, D = 0, neu = true, weg = false, bewegt = false;
  const abw = () => Math.abs(S.grob + S.fein - P.fokus);
  const scharf = () => abw() < SCHAERFENTIEFE[S.stufe] * 0.6;
  // sichtbarer Durchmesser in Bildpixeln; bei der schwachen Stufe passt das Feld gerade ins Bild
  const sicht = () => (Math.min(P.b, P.h) * 0.98) / STUFEN[S.stufe];
  function klemme() {
    const r = sicht() / 2;
    // Foto mit rundem Rand: das Feld bleibt im Kreis
    if (P.rund) { const m = Math.max(0, 0.492 - r / P.b), l = Math.hypot(S.x - 0.5, S.y - 0.5); if (l > m) { S.x = 0.5 + ((S.x - 0.5) * m) / l; S.y = 0.5 + ((S.y - 0.5) * m) / l; } neu = true; return; }
    S.x = Math.min(1 - r / P.b, Math.max(r / P.b, S.x)); S.y = Math.min(1 - r / P.h, Math.max(r / P.h, S.y)); neu = true; }

  function male() {
    neu = false; if (!D) return;
    const d = Math.min(2, devicePixelRatio || 1), n = Math.round(D * d), v = sicht(), f = n / v;
    for (const c of [cv, cd]) if (c.width !== n) c.width = c.height = n;
    const x = cv.getContext('2d'); x.fillStyle = '#f4f4ee'; x.fillRect(0, 0, n, n); x.imageSmoothingQuality = 'high';
    if (bild) x.drawImage(bild, S.x * P.b - v / 2, S.y * P.h - v / 2, v, v, 0, 0, n, n);
    const u = Math.max(0, abw() - SCHAERFENTIEFE[S.stufe] * 0.45), blur = Math.min(60, u * 130 * STUFEN[S.stufe]) * (0.55 + 0.9 * S.blende);
    // Offene Blende: hell und flach. Enge Blende: dunkler, mehr Kontrast
    const hell = (0.12 + 1.47 * S.licht) * (0.62 + 0.76 * S.blende) * [1, 0.94, 0.86][S.stufe];
    cv.style.filter = `blur(${blur.toFixed(2)}px) brightness(${hell.toFixed(3)}) contrast(${(1.28 - 0.56 * S.blende).toFixed(3)})`;
    const g = cd.getContext('2d'); g.clearRect(0, 0, n, n); g.scale(1, 1);
    const pos = (px, py) => [(px * P.b - S.x * P.b) * f + n / 2, (py * P.h - S.y * P.h) * f + n / 2];
    const schilder = [];
    const marke = (t, X, Y, farbe) => {
      g.font = `650 ${13 * d}px Inter, sans-serif`; const w = g.measureText(t).width + 14 * d, h = 24 * d, r = 9 * d;
      // Schild in Richtung Mitte, damit es im runden Feld bleibt
      const L = X > n / 2 ? X - r - 6 * d - w : X + r + 6 * d; if (schilder.some(([a, b, c]) => L < b + 4 * d && L + w > a - 4 * d && Math.abs(Y - c) < h + 2 * d)) return; schilder.push([Math.min(L, X - r), Math.max(L + w, X + r), Y]);
      g.lineWidth = 2.5 * d; g.strokeStyle = '#fff'; g.beginPath(); g.arc(X, Y, r, 0, 7); g.stroke(); g.lineWidth = 1.2 * d; g.strokeStyle = '#0f172a'; g.beginPath(); g.arc(X, Y, r + 1.8 * d, 0, 7); g.stroke();
      g.fillStyle = farbe; g.beginPath(); g.roundRect(L, Y - h / 2, w, h, 7 * d); g.fill(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(t, L + 7 * d, Y + d);
    };
    for (const s of P.suche) if (S.zeigen || S.da.has(s.name)) for (const [px, py] of S.da.has(s.name) && s.fund ? [s.fund] : s.orte.slice(0, 3)) { const [X, Y] = pos(px, py); if (Math.hypot(X - n / 2, Y - n / 2) < n / 2 - 10 * d) marke(s.name, X, Y, S.da.has(s.name) ? '#15803d' : '#0f172a'); }
    if (S.strecke) {
      const [a, b] = S.strecke.map((p) => pos(...p)), l = Math.hypot((S.strecke[1][0] - S.strecke[0][0]) * P.b, (S.strecke[1][1] - S.strecke[0][1]) * P.h) * P.um;
      for (const [w, c] of [[5, '#fff'], [2.5, '#b91c1c']]) { g.lineWidth = w * d; g.strokeStyle = c; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
      const t = `${de(l, l < 20 ? 1 : 0)} µm`; g.font = `700 ${14 * d}px Inter, sans-serif`; const w = g.measureText(t).width + 14 * d, mx = (a[0] + b[0]) / 2 - w / 2, my = Math.min(a[1], b[1]) - 32 * d; g.fillStyle = '#b91c1c'; g.beginPath(); g.roundRect(mx, my, w, 24 * d, 7 * d); g.fill(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(t, mx + 7 * d, my + 13 * d);
    }
    stab.hidden = !P.um;
    if (P.um) { const je = (D / v) / P.um, l = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].filter((q) => q * je < 96).at(-1) || 1; $('i', stab).style.width = `${l * je}px`; setze($('span', stab), `${l} µm`); }
    const k = $('i', wo), q = 76 / P.b, r = v * q; Object.assign(k.style, { width: `${r}px`, height: `${r}px`, left: `${S.x * 76 - r / 2}px`, top: `${S.y * P.h * q - r / 2}px` });
    if (S.stufe === 2 && scharf() && bewegt && bild) geloest('mk-scharf');
  }
  function suche() {
    setze($('.mk-suche', box), `<b>Suche:</b>${P.suche.map((s) => `<button type="button" data-ziel="${esc(s.name)}" class="${S.da.has(s.name) ? 'da' : ''}" aria-pressed="${S.ziel === s.name}">${S.da.has(s.name) ? icon('ok') : ''}${esc(s.name)}</button>`).join('')}`);
  }
  function lade(id) {
    S.id = id; P = PRAEPARATE[id]; bild = null; bewegt = false;
    Object.assign(S, { stufe: 0, x: P.start || 0.5, y: 0.5, grob: Math.max(0.05, P.fokus - 0.16), fein: 0, licht: 0.6, blende: 0.5, miss: false, strecke: null, ziel: P.suche[0].name, da: new Set(), zeigen: false });
    for (const s of P.suche) s.fund = null;
    for (const r of ['grob', 'fein', 'licht', 'blende']) $(`[data-r="${r}"]`, box).value = S[r];
    setzeChip(box, id); setzeSeg(box, 'stufe', '0'); suche(); knoepfe();
    setze($('.mk-text', box), `<h3>${P.name}</h3><p>${P.text}</p><p class="lb-klein">Färbung: ${P.farbe}.${P.um ? '' : ' Zu diesem Foto ist kein Maßstab angegeben, deshalb lässt es sich nicht vermessen.'}${P.umText ? ` ${P.umText}` : ''}</p>`);
    setze($('.lb-quelle', box), `Foto: ${esc(P.quelle.autor)}, <a href="${P.quelle.seite}" target="_blank" rel="noopener">Wikimedia Commons</a>, <a href="${P.quelle.lurl}" target="_blank" rel="noopener">${esc(P.quelle.lizenz)}</a>${P.quelle.zusatz || ', verkleinert'}. Unschärfe und Licht sind nachgebildet.`);
    feld.setAttribute('aria-label', `Blick ins Mikroskop: ${P.name}. Ziehen oder Pfeiltasten verschieben das Bild, Plus und Minus vergrößern.`);
    sag('Das Bild ist noch unscharf. Dreh zuerst am Grobtrieb.');
    const b = new Image(); b.onload = () => { if (!weg && S.id === id) { bild = b; neu = true; } }; b.onerror = () => { if (S.id === id) sag('Das Bild konnte nicht geladen werden.'); };
    b.src = new URL(`../bilder/labor/${P.datei}`, import.meta.url).href; $('img', wo).src = b.src;
    klemme();
  }
  function knoepfe() {
    for (const a of ['miss', 'zeigen']) { const k = $(`[data-a="${a}"]`, box); k.setAttribute('aria-pressed', S[a]); k.classList.toggle('haupt', S[a]); k.classList.toggle('leise', !S[a]); }
    $('[data-a="miss"]', box).hidden = !P.um; feld.classList.toggle('miss', S.miss); neu = true;
  }
  function stufe(n) {
    n = Math.max(0, Math.min(2, n)); if (n === S.stufe) return;
    S.stufe = n; setzeSeg(box, 'stufe', String(n)); klemme();
    sag(scharf() ? '' : 'Beim Wechsel stimmt die Schärfe nicht mehr ganz. Dreh vorsichtig am Feintrieb.');
  }
  const punkt = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); punkt.canvas.width = punkt.canvas.height = 5;
  function trifft(s, px, py) {
    const X = px * P.b, Y = py * P.h, mind = (16 / D) * sicht();
    if (s.farbe && bild) {
      punkt.drawImage(bild, X - 2.5, Y - 2.5, 5, 5, 0, 0, 5, 5); const d = punkt.getImageData(0, 0, 5, 5).data; let n = 0;
      for (let i = 0; i < 100; i += 4) if (s.farbe(d[i], d[i + 1], d[i + 2])) n++;
      if (n > 9 && !P.suche.some((q) => q !== s && !q.farbe && !q.linie && q.orte.some(([a, b, r]) => Math.hypot(X - a * P.b, Y - b * P.h) < r * P.b))) return true;
    }
    for (const l of s.linie || []) for (let i = 1; i < l.length; i++) {
      const [ax, ay, bx, by] = [l[i - 1][0] * P.b, l[i - 1][1] * P.h, l[i][0] * P.b, l[i][1] * P.h], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((X - ax) * dx + (Y - ay) * dy) / (dx * dx + dy * dy)));
      if (Math.hypot(X - ax - t * dx, Y - ay - t * dy) < s.r * P.b) return true;
    }
    return s.orte.some(([a, b, r]) => Math.hypot(X - a * P.b, Y - b * P.h) < Math.max(mind, r * P.b));
  }
  // Tippen: liegt dort die gesuchte Struktur?
  function tippe(px, py) {
    const s = P.suche.find((q) => q.name === S.ziel); if (!s || S.da.has(s.name)) return;
    if (abw() > SCHAERFENTIEFE[S.stufe] * 1.6) { sag('Stell erst scharf, dann such weiter.'); return; }
    if (!trifft(s, px, py)) { sag(`Hier ist kein markierter Fund. ${s.tipp}`); return; }
    s.fund = [px, py]; S.da.add(s.name); sag(`${s.name} gefunden. ${s.text}`);
    S.ziel = P.suche.find((q) => !S.da.has(q.name))?.name || null; if (!S.ziel && !S.zeigen) geloest('mk-suche');
    suche(); neu = true;
  }
  const ort = (e) => { const r = feld.getBoundingClientRect(), v = sicht(); return [S.x + (((e.clientX - r.left) / r.width - 0.5) * v) / P.b, S.y + (((e.clientY - r.top) / r.height - 0.5) * v) / P.h]; };
  const finger = new Map(); let start = null, weit = 0;
  const runter = (e) => { feld.setPointerCapture(e.pointerId); finger.set(e.pointerId, [e.clientX, e.clientY]); weit = 0; start = finger.size === 2 ? { ab: abstand(), s: S.stufe } : null; if (S.miss && finger.size === 1) { const o = ort(e); S.strecke = [o, o]; neu = true; } };
  const abstand = () => { const [a, b] = [...finger.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const zieh = (e) => {
    const v = finger.get(e.pointerId); if (!v) return; const dx = e.clientX - v[0], dy = e.clientY - v[1]; finger.set(e.pointerId, [e.clientX, e.clientY]); weit += Math.hypot(dx, dy);
    if (finger.size === 2) { const q = abstand() / start.ab; if (q > 1.5 || q < 0.67) { stufe(S.stufe + (q > 1 ? 1 : -1)); start.ab = abstand(); } return; }
    if (S.miss) { S.strecke[1] = ort(e); neu = true; return; }
    S.x -= (dx / D) * sicht() / P.b; S.y -= (dy / D) * sicht() / P.h; klemme();
  };
  const hoch = (e) => {
    if (!finger.delete(e.pointerId) || finger.size) return;
    if (S.miss) {
      const [a, b] = S.strecke, l = Math.hypot((b[0] - a[0]) * P.b, (b[1] - a[1]) * P.h) * P.um;
      if (weit < 5) { S.strecke = null; neu = true; } else if (S.id === 'pantoffel' && l > 170 && l < 230 && scharf() && [a, b].every((p) => p[0] > 0.13 && p[0] < 0.63)) geloest('mk-lang');
      return;
    }
    if (weit < 7 && e.type === 'pointerup' && !start) tippe(...ort(e));
  };
  const rad = (e) => { e.preventDefault(); const g = $('[data-r="fein"]', box); S.fein = Math.max(-0.08, Math.min(0.08, S.fein + Math.sign(e.deltaY) * 0.004)); g.value = S.fein; bewegt = true; neu = true; };
  const schieb = (k, s = 1) => { const w = (sicht() * 0.14 * s); S.x += (k === 'links' ? w : k === 'rechts' ? -w : 0) / P.b; S.y += (k === 'hoch' ? w : k === 'runter' ? -w : 0) / P.h; klemme(); };
  feld.addEventListener('pointerdown', runter); feld.addEventListener('pointermove', zieh); feld.addEventListener('pointerup', hoch); feld.addEventListener('pointercancel', hoch); feld.addEventListener('wheel', rad, { passive: false });
  box.addEventListener('input', (e) => {
    const r = e.target.dataset.r; if (!r) return; S[r] = +e.target.value; neu = true;
    if (r === 'grob' || r === 'fein') { bewegt = true; sag(scharf() ? 'Scharf.' : abw() < 0.08 ? 'Fast. Jetzt mit dem Feintrieb.' : ''); }
  });
  box.addEventListener('click', (e) => {
    const k = e.target.closest('button'); if (!k) return;
    if (k.dataset.bsp) lade(k.dataset.bsp); else if (k.dataset.k) stufe(+k.dataset.k); else if (k.dataset.tisch) schieb(k.dataset.tisch);
    else if (k.dataset.ziel) { S.ziel = k.dataset.ziel; const s = P.suche.find((q) => q.name === S.ziel); sag(S.da.has(S.ziel) ? s.text : `${s.tipp} Tippe im Bild darauf.`); suche(); }
    else if (k.dataset.a === 'miss') { S.miss = !S.miss; S.strecke = null; sag(S.miss ? 'Zieh im Bild eine Strecke.' : ''); knoepfe(); }
    else if (k.dataset.a === 'zeigen') { S.zeigen = !S.zeigen; knoepfe(); }
  });
  const groesse = () => { const v = $('.lb-voll', box); D = Math.floor(Math.min(buehne.clientWidth, buehne.clientHeight) - (v ? 28 : 24)); feld.style.width = feld.style.height = `${D}px`; neu = true; };
  lade(S.id); groesse(); const ro = new ResizeObserver(groesse); ro.observe(buehne);
  return {
    takt() { if (neu) male(); }, groesse,
    taste(e) {
      const p = { ArrowLeft: 'rechts', ArrowRight: 'links', ArrowUp: 'runter', ArrowDown: 'hoch' }[e.key];
      if (p && document.activeElement === feld) { schieb(p, 0.6); return true; }
      if (e.key === '+' || e.key === '-') { stufe(S.stufe + (e.key === '+' ? 1 : -1)); return true; }
      return false;
    },
    weg() { weg = true; ro.disconnect(); },
  };
});
