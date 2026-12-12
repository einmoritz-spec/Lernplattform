// Grafik-Werkzeug: Funktionen mit Parametern, Merkmale per Klick, Tangenten, Flächen, Punkte, Stift.

import { Grafik, FARBEN } from '../../ui/grafik.js';
import { KATEGORIEN_2D, zufallsFunktion } from '../zufall.js';
import { zufallsMenue } from '../../ui/zufallsmenue.js';
import { icon } from '../../ui/icons.js';
import { formel } from '../../ui/formel.js';
import { feld } from '../../ui/eingabe.js';
import { einlesen, tex } from '../../core/ausdruck.js';
import { Kurve, schnittpunkte, parameterVon } from '../../core/kurve.js';
import { leer, neueFunktion, neueId, NAMEN_P, alsLink, ausLink, ergaenzen } from './zustand.js';

const WERKZEUGE = [
  { id: 'bewegen', icon: 'hand', tip: 'Bewegen' },
  { id: 'punkt', icon: 'punkt', tip: 'Punkt' },
  { id: 'ns', icon: 'zero', tip: 'Nullstellen' },
  { id: 'ex', icon: 'extrema', tip: 'Extrempunkte' },
  { id: 'wp', icon: 'inflection', tip: 'Wendepunkte' },
  { id: 'schnitt', icon: 'schnitt', tip: 'Schnittpunkte' },
  { id: 'tangente', icon: 'tangent', tip: 'Tangente' },
  { id: 'flaeche', icon: 'flaeche', tip: 'Fläche / Integral' },
  { id: 'stift', icon: 'pencil', tip: 'Stift' },
  { id: 'radierer', icon: 'eraser', tip: 'Radierer' },
];
const HINWEIS = {
  ns: 'Graph anklicken', ex: 'Graph anklicken', wp: 'Graph anklicken', tangente: 'Auf den Graphen tippen und ziehen',
  flaeche: 'Graph anklicken', schnitt: 'Ersten Graphen anklicken', schnitt2: 'Zweiten Graphen anklicken',
};
const TIEF = '₀₁₂₃₄₅₆₇₈₉';
const tief = (n) => String(n).split('').map((d) => TIEF[d]).join('');
const nameMitIndex = (b, i, n) => (n > 1 ? `${b}${tief(i + 1)}` : b);
const texIndex = (b, i, n) => (n > 1 ? `${b}_{${i + 1}}` : b);
const runden = (v, s = 0.5) => Math.round(v / s) * s;

export function grafikWerkzeug(huelle, { speicher, sichern, flash }) {
  let z = ausLink(location.hash) || (speicher.grafikZustand ? ergaenzen(speicher.grafikZustand) : leer());
  let werkzeug = 'bewegen';
  let schnittWahl = null;
  let kurven = new Map();          // id → { kurve } | { fehler }
  let animation = null;

  huelle.innerHTML = `<section class="werkzeug">
    <aside class="werkzeug-liste">
      <div class="g-kopf">
        <button class="symbol" data-g="tabelle" data-tip="Wertetabelle" aria-label="Wertetabelle">${icon('tabelle')}</button>
        <button class="symbol" data-g="teilen" data-tip="Als Link teilen" aria-label="Teilen">${icon('share')}</button>
        <button class="symbol" data-g="neu" data-tip="Alles leeren" aria-label="Leeren">${icon('reset')}</button>
      </div>
      <div class="g-funktionen"></div>
      <div class="g-plus-zeile"><button class="knopf leise g-plus" data-g="plus">${icon('plus')}<span>Funktion</span></button><button class="knopf leise g-plus" data-g="zufall" data-tip="Zufällige Funktion einer Kategorie">${icon('zufall')}<span>Zufall</span></button></div>
      <div class="g-parameter"></div>
      <div class="g-objekte"></div>
      <div class="g-tabelle" hidden></div>
    </aside>
    <div class="werkzeug-flaeche">
      <div class="g-werkzeuge">${WERKZEUGE.map((w) => `<button data-w="${w.id}" data-tip="${w.tip}" aria-label="${w.tip}">${icon(w.icon)}</button>`).join('')}</div>
      <div class="g-hinweis" hidden></div>
      <div class="g-flaeche"></div>
    </div>
  </section>`;
  const $ = (s) => huelle.querySelector(s);

  // ---------- Berechnung ----------
  function berechne() {
    kurven = new Map();
    const werte = Object.fromEntries(Object.entries(z.parameter).map(([k, v]) => [k, v.wert]));
    for (const f of z.funktionen) {
      if (!f.term.trim()) continue;
      try {
        const baum = einlesen(f.term);
        kurven.set(f.id, { kurve: new Kurve(baum, werte), baum });
      } catch (e) { kurven.set(f.id, { fehler: e.message }); }
    }
  }
  const kurveVon = (id) => kurven.get(id)?.kurve;
  const sichtbar = () => z.funktionen.filter((f) => f.an && kurveVon(f.id));

  // ---------- Zeichnen ----------
  const ansicht = () => g.view;
  const merkmale = (f) => {
    const k = kurveVon(f.id), b = ansicht();
    const ber = { xMin: b.xMin, xMax: b.xMax };
    const imBild = (p) => p.x >= b.xMin - 1e-9 && p.x <= b.xMax + 1e-9;
    return {
      ns: f.ns ? k.nullstellen(ber) : [],
      ex: f.ex ? k.extrema(ber) : [],
      wp: f.wp ? k.wendepunkte(ber) : [],
      imBild,
    };
  };

  function zeichneVorher(p) {
    const { ctx } = p;
    // Flächen
    for (const fl of z.flaechen) {
      const f = z.funktionen.find((x) => x.id === fl.f);
      const k = kurveVon(fl.f);
      if (!f || !k || !f.an) continue;
      const a = Math.min(fl.a, fl.b), b = Math.max(fl.a, fl.b);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p.px(a), p.py(0));
      const n = 200;
      for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; const y = k.f(x); ctx.lineTo(p.px(x), p.py(Number.isFinite(y) ? Math.max(-1e4, Math.min(1e4, y)) : 0)); }
      ctx.lineTo(p.px(b), p.py(0));
      ctx.closePath();
      ctx.fillStyle = f.farbe; ctx.globalAlpha = 0.16; ctx.fill();
      ctx.restore();
    }
    // Ableitungsgraphen gestrichelt
    for (const f of sichtbar()) {
      if (!f.abl) continue;
      ctx.save(); ctx.setLineDash([7, 6]);
      p.curve(kurveVon(f.id).fp, f.farbe, 2, 0.75);
      ctx.restore();
    }
  }

  function linie(p, m, n, farbe, senkrecht = null) {
    const { ctx } = p;
    ctx.save();
    ctx.strokeStyle = farbe; ctx.lineWidth = 2; ctx.globalAlpha = 0.9;
    ctx.beginPath();
    if (senkrecht !== null) { ctx.moveTo(p.px(senkrecht), 0); ctx.lineTo(p.px(senkrecht), p.h); }
    else { const v = ansicht(); ctx.moveTo(p.px(v.xMin), p.py(m * v.xMin + n)); ctx.lineTo(p.px(v.xMax), p.py(m * v.xMax + n)); }
    ctx.stroke();
    ctx.restore();
  }

  function zeichneNachher(p) {
    for (const t of z.tangenten) {
      const f = z.funktionen.find((x) => x.id === t.f), k = kurveVon(t.f);
      if (!f || !k || !f.an) continue;
      const g1 = t.art === 'normale' ? k.normale(t.x0) : k.tangente(t.x0);
      linie(p, g1.m, g1.n, '#7c3aed', g1.senkrecht ? t.x0 : null);
    }
    p.strokes(z.striche, '#1e293b', 3);
  }

  function zeichneOben(p) {
    for (const f of sichtbar()) {
      const m = merkmale(f);
      const marke = (liste, buchst, farbe) => {
        const nb = liste.filter(m.imBild);
        nb.forEach((q, i) => {
          if (!Number.isFinite(q.y)) return;
          p.point(q.x, q.y, farbe, 5);
          const b = buchst === 'EX' ? q.art[0] : buchst === 'WP' && q.art === 'SP' ? 'SP' : buchst;
          const gleiche = nb.filter((r) => (buchst === 'EX' ? r.art === q.art : true));
          const idx = gleiche.indexOf(q);
          p.label(nameMitIndex(b, idx, gleiche.length), q.x, q.y, farbe, { align: 'left', base: 'bottom', dx: 7, dy: -5 });
        });
      };
      marke(m.ns, 'N', '#e11d48');
      marke(m.ex, 'EX', f.farbe);
      marke(m.wp, 'WP', '#7c3aed');
    }
    // Schnittpunkte
    let si = 0;
    const alle = [];
    for (const s of z.schnitte) {
      const k1 = kurveVon(s.f), k2 = kurveVon(s.g);
      const f1 = z.funktionen.find((x) => x.id === s.f), f2 = z.funktionen.find((x) => x.id === s.g);
      if (!k1 || !k2 || !f1?.an || !f2?.an) continue;
      alle.push(...schnittpunkte(k1, k2, ansicht()));
    }
    const sb = alle.filter((q) => q.x >= ansicht().xMin && q.x <= ansicht().xMax);
    for (const q of sb) { p.point(q.x, q.y, '#0f172a', 5); p.label(nameMitIndex('S', si++, sb.length), q.x, q.y, '#0f172a', { align: 'left', base: 'bottom', dx: 7, dy: -5 }); }
    // Tangentenpunkte
    for (const t of z.tangenten) {
      const k = kurveVon(t.f); if (!k) continue;
      p.point(t.x0, k.f(t.x0), '#7c3aed', 6);
    }
    // Flächengrenzen
    for (const fl of z.flaechen) {
      const f = z.funktionen.find((x) => x.id === fl.f);
      if (!f?.an) continue;
      for (const x of [fl.a, fl.b]) {
        p.dashedV(x, p.py(0), p.py(kurveVon(fl.f)?.f(x) ?? 0), f.farbe, 0.6);
        p.point(x, 0, f.farbe, 6);
      }
    }
    // Punkte
    z.punkte.forEach((q) => {
      const k = q.auf && kurveVon(q.auf);
      const y = k ? k.f(q.x) : q.y;
      p.point(q.x, y, '#0f172a', 5.5);
      p.label(q.name, q.x, y, '#0f172a', { align: 'left', base: 'bottom', dx: 7, dy: -5 });
    });
    // gewählter Graph beim Schnittpunkt-Werkzeug
    if (schnittWahl) {
      const f = z.funktionen.find((x) => x.id === schnittWahl);
      const k = kurveVon(schnittWahl);
      if (f && k) { p.ctx.save(); p.ctx.globalAlpha = 0.25; p.curve(k.f, f.farbe, 9); p.ctx.restore(); }
    }
    setTimeout(listeErgebnisse, 0);
  }

  // ---------- Treffer ----------
  function naechsteKurve(q, max = 16) {
    let best = null;
    for (const f of sichtbar()) {
      const k = kurveVon(f.id);
      for (let dx = -6; dx <= 6; dx += 2) {
        const x = g.ebene.toMath(q.x + dx, q.y).x;
        const y = k.f(x);
        if (!Number.isFinite(y)) continue;
        const d = Math.hypot(dx, g.ebene.py(y) - q.y);
        if (d < max && (!best || d < best.d)) best = { f, k, d, x };
      }
    }
    if (!best && sichtbar().length === 1 && ['ns', 'ex', 'wp', 'flaeche'].includes(werkzeug)) {
      const f = sichtbar()[0];
      return { f, k: kurveVon(f.id), d: 99, x: g.ebene.toMath(q.x, q.y).x };
    }
    return best;
  }

  const nahe = (q, x, y, r = 14) => Math.hypot(g.ebene.px(x) - q.x, g.ebene.py(y) - q.y) < r;

  // Rasten: Raster (½) und Merkmale der Kurve
  function rasteX(qx, k) {
    const x = g.ebene.toMath(qx, 0).x;
    if (k) {
      const b = ansicht();
      const kand = [...k.nullstellen(b), ...k.extrema(b), ...k.wendepunkte(b)].map((p) => p.x);
      for (const c of kand) if (Math.abs(g.ebene.px(c) - qx) < 9) return c;
    }
    const r = runden(x);
    return Math.abs(g.ebene.px(r) - qx) < 7 ? r : +x.toFixed(2);
  }

  // ---------- Zeiger ----------
  let zug = null;
  const zeiger = {
    down(q) {
      const m = g.ebene.toMath(q.x, q.y);
      if (werkzeug === 'bewegen') {
        for (const pt of z.punkte) {
          const k = pt.auf && kurveVon(pt.auf);
          if (nahe(q, pt.x, k ? k.f(pt.x) : pt.y)) { zug = { art: 'punkt', pt }; return true; }
        }
        for (const t of z.tangenten) { const k = kurveVon(t.f); if (k && nahe(q, t.x0, k.f(t.x0))) { zug = { art: 'tangente', t }; return true; } }
        for (const fl of z.flaechen) for (const s of ['a', 'b']) if (nahe(q, fl[s], 0)) { zug = { art: 'grenze', fl, s }; return true; }
        return false;
      }
      if (werkzeug === 'punkt') {
        const t = naechsteKurve(q, 12);
        const pt = { id: neueId(), name: freierName(), x: t ? rasteX(q.x, t.k) : rasteFrei(m.x, q.x, 'x'), y: t ? 0 : rasteFrei(m.y, q.y, 'y'), auf: t ? t.f.id : null };
        z.punkte.push(pt);
        zug = { art: 'punkt', pt };
        aendern();
        return true;
      }
      if (['ns', 'ex', 'wp'].includes(werkzeug)) {
        const t = naechsteKurve(q);
        if (t) { t.f[werkzeug] = !t.f[werkzeug]; aendern(true); }
        return true;
      }
      if (werkzeug === 'schnitt') {
        const t = naechsteKurve(q);
        if (!t) return true;
        if (!schnittWahl) { schnittWahl = t.f.id; hinweis(HINWEIS.schnitt2); }
        else if (schnittWahl !== t.f.id) {
          if (!z.schnitte.some((s) => (s.f === schnittWahl && s.g === t.f.id) || (s.g === schnittWahl && s.f === t.f.id))) z.schnitte.push({ f: schnittWahl, g: t.f.id });
          schnittWahl = null; hinweis(HINWEIS.schnitt);
          aendern(true);
        }
        return true;
      }
      if (werkzeug === 'tangente') {
        const t = naechsteKurve(q);
        if (!t) return true;
        const tg = { id: neueId(), f: t.f.id, x0: rasteX(q.x, null), art: 'tangente' };
        z.tangenten.push(tg);
        zug = { art: 'tangente', t: tg };
        aendern(true);
        return true;
      }
      if (werkzeug === 'flaeche') {
        const t = naechsteKurve(q);
        if (!t) return true;
        // zwischen den benachbarten Nullstellen, sonst ±1
        const ns = t.k.nullstellen(ansicht()).map((p) => p.x);
        const links = ns.filter((x) => x <= t.x).pop(), rechts = ns.find((x) => x > t.x);
        const a = links ?? runden(t.x) - 1, b = rechts ?? runden(t.x) + 1;
        z.flaechen.push({ id: neueId(), f: t.f.id, a: +a.toFixed(6), b: +b.toFixed(6) });
        aendern(true);
        return true;
      }
      if (werkzeug === 'stift') {
        const s = [m];
        z.striche.push(s);
        zug = { art: 'strich', s };
        return true;
      }
      if (werkzeug === 'radierer') { radiere(q); zug = { art: 'radieren' }; return true; }
      return false;
    },
    move(q) {
      if (!zug) return;
      const m = g.ebene.toMath(q.x, q.y);
      if (zug.art === 'punkt') {
        const k = zug.pt.auf && kurveVon(zug.pt.auf);
        zug.pt.x = k ? rasteX(q.x, k) : rasteFrei(m.x, q.x, 'x');
        if (!k) zug.pt.y = rasteFrei(m.y, q.y, 'y');
      }
      if (zug.art === 'tangente') zug.t.x0 = rasteX(q.x, null);
      if (zug.art === 'grenze') zug.fl[zug.s] = rasteX(q.x, kurveVon(zug.fl.f));
      if (zug.art === 'strich') {
        const l = zug.s[zug.s.length - 1];
        if (Math.hypot(g.ebene.px(l.x) - q.x, g.ebene.py(l.y) - q.y) > 1.5) zug.s.push(m);
      }
      if (zug.art === 'radieren') radiere(q);
      listeErgebnisse();
    },
    up() { if (zug) { zug = null; speichern(); } },
    abbruch() { if (zug?.art === 'strich') z.striche.pop(); zug = null; },
    hover(q) {
      const c = g.canvas;
      if (werkzeug === 'bewegen') {
        const greifbar = z.punkte.some((pt) => { const k = pt.auf && kurveVon(pt.auf); return nahe(q, pt.x, k ? k.f(pt.x) : pt.y); })
          || z.tangenten.some((t) => { const k = kurveVon(t.f); return k && nahe(q, t.x0, k.f(t.x0)); })
          || z.flaechen.some((fl) => nahe(q, fl.a, 0) || nahe(q, fl.b, 0));
        c.style.cursor = greifbar ? 'pointer' : '';
      } else if (['ns', 'ex', 'wp', 'schnitt', 'tangente', 'flaeche'].includes(werkzeug)) {
        c.style.cursor = naechsteKurve(q) ? 'pointer' : 'default';
      }
    },
  };

  function rasteFrei(v, pix, achse) {
    const r = runden(v);
    const pr = achse === 'x' ? g.ebene.px(r) : g.ebene.py(r);
    return Math.abs(pr - pix) < 8 ? r : +v.toFixed(2);
  }
  function freierName() {
    const genutzt = new Set(z.punkte.map((p) => p.name));
    return NAMEN_P.find((n) => !genutzt.has(n)) || `P${z.punkte.length + 1}`;
  }
  function radiere(q) {
    const vorher = z.striche.length;
    z.striche = z.striche.filter((s) => !s.some((p) => Math.hypot(g.ebene.px(p.x) - q.x, g.ebene.py(p.y) - q.y) < 14));
    if (z.striche.length !== vorher) g.neu();
  }

  const g = new Grafik($('.g-flaeche'), { zeiger, extra: { vorher: zeichneVorher, nachher: zeichneNachher, oben: zeichneOben } });

  // ---------- Liste ----------
  function baueFunktionen() {
    const box = $('.g-funktionen');
    box.innerHTML = '';
    z.funktionen.forEach((f) => {
      const zeile = document.createElement('div');
      zeile.className = 'g-f' + (f.an ? '' : ' aus');
      zeile.style.setProperty('--farbe', f.farbe);
      zeile.dataset.id = f.id;
      const fe = feld({ name: f.id, label: `${f.name}(x) =`, breit: true, vorschau: false });
      fe.querySelector('input').value = f.term;
      zeile.innerHTML = `<div class="g-f-zeile"><button class="f-punkt" data-a="an" aria-label="Ein/aus"></button><span class="g-f-feld"></span><button class="f-weg" data-a="weg" aria-label="Entfernen" data-tip="Entfernen">${icon('close')}</button></div>
        <div class="g-f-chips">
          ${[['ns', 'Nullstellen'], ['ex', 'Extrema'], ['wp', 'Wendepunkte'], ['abl', `${f.name}′`]].map(([k, t]) => `<button class="g-chip${f[k] ? ' an' : ''}" data-a="${k}">${t}</button>`).join('')}
        </div>
        <div class="g-f-erg"></div>
        <div class="g-f-fehler"></div>`;
      zeile.querySelector('.g-f-feld').append(fe);
      fe.querySelector('input').addEventListener('input', (e) => { f.term = e.target.value; aendern(true, false); });
      zeile.addEventListener('click', (e) => {
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (!a) return;
        if (a === 'an') f.an = !f.an;
        else if (a === 'weg') {
          z.funktionen = z.funktionen.filter((x) => x !== f);
          for (const k of ['tangenten', 'flaechen']) z[k] = z[k].filter((o) => o.f !== f.id);
          z.schnitte = z.schnitte.filter((s) => s.f !== f.id && s.g !== f.id);
          z.punkte = z.punkte.filter((p) => p.auf !== f.id);
        } else f[a] = !f[a];
        aendern(true);
      });
      box.append(zeile);
    });
  }

  function baueParameter() {
    const genutzt = new Set();
    for (const f of z.funktionen) { try { parameterVon(einlesen(f.term)).forEach((p) => genutzt.add(p)); } catch { /* Tippfehler */ } }
    for (const p of genutzt) z.parameter[p] ||= { wert: 1, min: -5, max: 5, schritt: 0.1 };
    const box = $('.g-parameter');
    const vorhanden = [...box.querySelectorAll('[data-p]')].map((e) => e.dataset.p).join();
    const soll = [...genutzt].sort();
    if (vorhanden === soll.join()) return;
    box.innerHTML = soll.map((p) => {
      const r = z.parameter[p];
      return `<div class="regler" data-p="${p}">
        <span class="regler-name">${formel(p)}</span>
        <input type="range" min="${r.min}" max="${r.max}" step="${r.schritt}" value="${r.wert}" aria-label="${p}">
        <input type="text" class="regler-wert" value="${String(r.wert).replace('.', ',')}" inputmode="decimal" aria-label="Wert von ${p}">
        <button class="regler-play" aria-label="Abspielen" data-tip="Abspielen">${icon('play')}</button>
      </div>`;
    }).join('');
    box.querySelectorAll('.regler').forEach((el) => {
      const p = el.dataset.p, r = z.parameter[p];
      const range = el.querySelector('[type=range]'), wert = el.querySelector('.regler-wert');
      range.addEventListener('input', () => { r.wert = +range.value; wert.value = String(r.wert).replace('.', ','); aendern(false); });
      wert.addEventListener('change', () => {
        const v = parseFloat(wert.value.replace(',', '.'));
        if (!Number.isFinite(v)) return;
        r.wert = v;
        if (v < r.min) { r.min = Math.floor(v); range.min = r.min; }
        if (v > r.max) { r.max = Math.ceil(v); range.max = r.max; }
        range.value = v;
        aendern(false);
      });
      el.querySelector('.regler-play').onclick = (e) => spielen(p, e.currentTarget);
    });
  }

  function spielen(p, knopf) {
    if (animation?.p === p) { cancelAnimationFrame(animation.id); animation = null; knopf.innerHTML = icon('play'); return; }
    if (animation) { cancelAnimationFrame(animation.id); huelle.querySelectorAll('.regler-play').forEach((b) => { b.innerHTML = icon('play'); }); }
    knopf.innerHTML = icon('pause');
    const r = z.parameter[p];
    let richtung = 1;
    const el = huelle.querySelector(`[data-p="${p}"]`);
    const schritt = () => {
      r.wert = +(r.wert + richtung * r.schritt).toFixed(4);
      if (r.wert >= r.max || r.wert <= r.min) { richtung *= -1; r.wert = Math.max(r.min, Math.min(r.max, r.wert)); }
      el.querySelector('[type=range]').value = r.wert;
      el.querySelector('.regler-wert').value = String(r.wert).replace('.', ',');
      berechne(); g.setze({ funktionen: sichtbar().map((f) => ({ f: kurveVon(f.id).f, farbe: f.farbe })) });
      animation = { p, id: requestAnimationFrame(() => setTimeout(schritt, 40)) };
    };
    schritt();
  }

  let letzteErg = '';
  function listeErgebnisse() {
    const html = [];
    for (const f of z.funktionen) {
      const zeile = huelle.querySelector(`.g-f[data-id="${f.id}"]`);
      if (!zeile) continue;
      const e = kurven.get(f.id);
      zeile.classList.toggle('fehler', !!e?.fehler);
      zeile.querySelector('.g-f-fehler').textContent = e?.fehler || '';
      const box = zeile.querySelector('.g-f-erg');
      if (!e?.kurve || !f.an) { if (box.innerHTML) box.innerHTML = ''; continue; }
      const m = merkmale(f);
      const zeilen = [];
      const pkt = (n, q) => `${n}\\left(${q.xTex} \\mid ${q.yTex}\\right)`;
      if (f.ns) zeilen.push(m.ns.length ? m.ns.map((q, i) => pkt(texIndex('N', i, m.ns.length), q)) : ['\\text{keine Nullstellen}']);
      if (f.ex) {
        const hp = m.ex.filter((q) => q.art === 'HP'), tp = m.ex.filter((q) => q.art === 'TP');
        zeilen.push(m.ex.length ? [...hp.map((q, i) => pkt(texIndex('H', i, hp.length), q)), ...tp.map((q, i) => pkt(texIndex('T', i, tp.length), q))] : ['\\text{keine Extrempunkte}']);
      }
      if (f.wp) zeilen.push(m.wp.length ? m.wp.map((q, i) => pkt(q.art === 'SP' ? 'SP' : texIndex('W', i, m.wp.length), q)) : ['\\text{keine Wendepunkte}']);
      if (f.abl && e.kurve.poly) zeilen.push([`${f.name}'(x) = ${e.kurve.poly.ableitung().tex()}`]);
      const neu = zeilen.map((z1) => `<div class="g-pkte">${z1.map((t) => `<span>${formel(t)}</span>`).join('')}</div>`).join('');
      html.push(neu);
      if (box.dataset.s !== neu) { box.innerHTML = neu; box.dataset.s = neu; }
    }
    // Objekte
    const ob = [];
    const fName = (id) => z.funktionen.find((f) => f.id === id)?.name || '?';
    z.punkte.forEach((pt) => {
      const k = pt.auf && kurveVon(pt.auf);
      const y = k ? k.f(pt.x) : pt.y;
      ob.push({ id: pt.id, art: 'punkte', tex: `${pt.name}\\left(${zahl(pt.x)} \\mid ${zahl(y)}\\right)` });
    });
    z.tangenten.forEach((t, i) => {
      const k = kurveVon(t.f); if (!k) return;
      const gl = t.art === 'normale' ? k.normale(t.x0) : k.tangente(t.x0);
      ob.push({ id: t.id, art: 'tangenten', tex: `${t.art === 'normale' ? 'n' : 't'}_{${fName(t.f)}}\\colon\\; ${gl.tex}`, extra: `<button class="g-chip${t.art === 'normale' ? ' an' : ''}" data-normale="${t.id}">Normale</button>` });
    });
    z.flaechen.forEach((fl) => {
      const k = kurveVon(fl.f); if (!k) return;
      const a = Math.min(fl.a, fl.b), b = Math.max(fl.a, fl.b);
      const I = k.integral(a, b);
      // Flächeninhalt zwischen Graph und x-Achse (Beträge), wenn er vom Integral abweicht
      let A = 0, neg = false; const N = 2000, h = (b - a) / N;
      for (let i = 0; i < N; i++) { const y = k.f(a + (i + 0.5) * h); if (Number.isFinite(y)) { A += Math.abs(y) * h; if (y < -1e-12) neg = true; } }
      ob.push({ id: fl.id, art: 'flaechen', tex: `\\int_{${zahl(a)}}^{${zahl(b)}} ${fName(fl.f)}(x)\\,\\mathrm{d}x ${I.tex.startsWith('\\approx') ? '' : '= '}${I.tex}${neg ? `\\qquad A \\approx ${zahl(+A.toFixed(3))}` : ''}` });
    });
    z.schnitte.forEach((s, i) => {
      const k1 = kurveVon(s.f), k2 = kurveVon(s.g); if (!k1 || !k2) return;
      const sp = schnittpunkte(k1, k2, ansicht());
      const kopf = `<span>${formel(`${fName(s.f)} \\cap ${fName(s.g)}\\colon`)}</span>`;
      const pk = sp.length ? sp.map((q, j) => `<span>${formel(`S_{${j + 1}}\\left(${q.xTex} \\mid ${q.yTex}\\right)`)}</span>`).join('') : `<span>${formel('\\text{keine}')}</span>`;
      ob.push({ id: `s${i}`, art: 'schnitte', idx: i, html: `<div class="g-pkte">${kopf}${pk}</div>` });
    });
    const obHtml = ob.map((o) => `<div class="g-obj">${o.html || `<span>${formel(o.tex)}</span>`}${o.extra || ''}<button class="f-weg" data-weg="${o.art}:${o.idx ?? o.id}" aria-label="Entfernen">${icon('close')}</button></div>`).join('');
    const ziel = $('.g-objekte');
    if (!ziel) return;
    if (ziel.dataset.s !== obHtml) { ziel.innerHTML = obHtml; ziel.dataset.s = obHtml; }
    if (!$('.g-tabelle').hidden) tabelle();
    letzteErg = html.join('');
  }

  const zahl = (v) => {
    const r = Math.round(v * 100) / 100;
    return String(Math.abs(r) < 1e-9 ? 0 : r).replace('.', '{,}');
  };

  $('.g-objekte').addEventListener('click', (e) => {
    const n = e.target.closest('[data-normale]');
    if (n) { const t = z.tangenten.find((x) => x.id === n.dataset.normale); t.art = t.art === 'normale' ? 'tangente' : 'normale'; aendern(true); return; }
    const w = e.target.closest('[data-weg]');
    if (!w) return;
    const [art, id] = w.dataset.weg.split(':');
    if (art === 'schnitte') z.schnitte.splice(+id, 1);
    else z[art] = z[art].filter((o) => o.id !== id);
    aendern(true);
  });

  // ---------- Wertetabelle ----------
  let tStart = -3, tSchritt = 1;
  function tabelle() {
    const box = $('.g-tabelle');
    const fs = sichtbar();
    const kopf = `<div class="t-einst"><label>Start <input data-t="start" value="${String(tStart).replace('.', ',')}" inputmode="decimal"></label><label>Schritt <input data-t="schritt" value="${String(tSchritt).replace('.', ',')}" inputmode="decimal"></label></div>`;
    const zeilen = Array.from({ length: 11 }, (_, i) => +(tStart + i * tSchritt).toFixed(6));
    const t = `<table><thead><tr><th>${formel('x')}</th>${fs.map((f) => `<th style="color:${f.farbe}">${formel(`${f.name}(x)`)}</th>`).join('')}</tr></thead>
      <tbody>${zeilen.map((x) => `<tr><td>${zahlText(x)}</td>${fs.map((f) => `<td>${zahlText(kurveVon(f.id).f(x))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const neu = kopf + t;
    if (box.dataset.s === neu) return;
    const aktiv = document.activeElement?.dataset?.t;
    box.innerHTML = neu; box.dataset.s = neu;
    if (aktiv) { const el = box.querySelector(`[data-t="${aktiv}"]`); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }
  const zahlText = (v) => (Number.isFinite(v) ? String(+v.toFixed(3)).replace('.', ',').replace('-', '−') : '—');
  $('.g-tabelle').addEventListener('input', (e) => {
    const v = parseFloat(e.target.value.replace(',', '.'));
    if (!Number.isFinite(v)) return;
    if (e.target.dataset.t === 'start') tStart = v;
    if (e.target.dataset.t === 'schritt' && v > 0) tSchritt = v;
    tabelle();
  });

  // ---------- Werkzeuge ----------
  function setzeWerkzeug(w) {
    werkzeug = w;
    schnittWahl = null;
    huelle.querySelectorAll('[data-w]').forEach((b) => b.classList.toggle('aktiv', b.dataset.w === w));
    hinweis(HINWEIS[w]);
    g.canvas.style.cursor = w === 'stift' ? 'crosshair' : w === 'radierer' ? 'cell' : '';
    g.neu();
  }
  function hinweis(t) { const h = $('.g-hinweis'); h.hidden = !t; h.textContent = t || ''; }

  huelle.querySelector('.g-werkzeuge').addEventListener('click', (e) => { const b = e.target.closest('[data-w]'); if (b) setzeWerkzeug(b.dataset.w); });
  huelle.querySelector('.werkzeug-liste').addEventListener('click', async (e) => {
    const a = e.target.closest('[data-g]')?.dataset.g;
    if (a === 'plus') { z.funktionen.push(neueFunktion(z.funktionen.length)); aendern(true); huelle.querySelector('.g-f:last-child input').focus(); }
    if (a === 'zufall') {
      zufallsMenue(e.target.closest('[data-g]'), KATEGORIEN_2D, (id) => {
        const leer = z.funktionen.find((f) => !f.term.trim());
        if (leer) leer.term = zufallsFunktion(id); else z.funktionen.push(neueFunktion(z.funktionen.length, zufallsFunktion(id)));
        aendern(true);
      });
    }
    if (a === 'tabelle') { const t = $('.g-tabelle'); t.hidden = !t.hidden; e.target.closest('[data-g]').classList.toggle('an', !t.hidden); if (!t.hidden) tabelle(); }
    if (a === 'neu') { z = { ...leer(), funktionen: [neueFunktion(0, '')], parameter: {} }; aendern(true); }
    if (a === 'teilen') {
      const link = alsLink(z);
      try {
        if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: 'Grafik', url: link });
        else { await navigator.clipboard.writeText(link); flash('Link kopiert'); }
      } catch { /* abgebrochen */ }
    }
  });

  // ---------- Ablauf ----------
  let speicherTimer = 0;
  function speichern() {
    clearTimeout(speicherTimer);
    speicherTimer = setTimeout(() => { speicher.grafikZustand = z; sichern(); }, 300);
  }
  function aendern(listeNeu = false, funktionenNeu = true) {
    berechne();
    g.setze({ funktionen: sichtbar().map((f) => ({ f: kurveVon(f.id).f, farbe: f.farbe })) });
    if (listeNeu && funktionenNeu) baueFunktionen();
    baueParameter();
    g.neu();
    speichern();
  }

  const taste = (e) => {
    if (e.target.closest('input')) return;
    if (e.key === 'Escape') setzeWerkzeug('bewegen');
  };
  document.addEventListener('keydown', taste);

  baueFunktionen();
  aendern(false);
  setzeWerkzeug('bewegen');
  if (/[?&]d=/.test(location.hash)) history.replaceState(null, '', '#/werkzeug/grafik');

  return () => { document.removeEventListener('keydown', taste); if (animation) cancelAnimationFrame(animation.id); if (speicherTimer) { clearTimeout(speicherTimer); speicher.grafikZustand = z; sichern(); } };
}
