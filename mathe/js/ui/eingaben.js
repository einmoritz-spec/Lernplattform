// Eingabe-Bauer für Schritte: Felder, Auswahl, Mengen, Punkte, Reihen, Tabellen, Vektoren.
// Gibt eine Funktion zurück, die die vollständige Antwort liefert (oder null, wenn etwas fehlt).
// li: Element mit Klasse „aktiv“, solange die Eingabe bedienbar ist.

import { feld } from './eingabe.js';
import { formel, mitFormeln } from './formel.js';
import { icon } from './icons.js';

// Länge des sichtbaren Textes ohne Formeln und Bilder (lange Antworten stehen am Handy untereinander)
const textLaenge = (t) => String(t).replace(/\\\(.*?\\\)/g, '').replace(/<(svg|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, '').trim().length;

// „y-Achse“ nicht am Bindestrich umbrechen
const zusammen = (t) => String(t).replace(/(^|[\s(„])([a-zA-Z])-(?=[A-ZÄÖÜa-zäöü]{3})/g, '$1$2\u2011');

export function baueEingabe(s, ein, li) {
  const e = s.eingabe;
  if (e.art === 'auswahl') {
    ein.innerHTML = `<div class="auswahl${e.optionen.some((o) => textLaenge(o.text) > 26) ? ' lang' : ''}">${e.optionen.map((o) => `<button class="option" data-opt="${o.id}">${mitFormeln(zusammen(o.text))}</button>`).join('')}</div>`;
    // Passt eine Formel nicht in ihr Kästchen, stehen die Antworten untereinander (schmale Spalten, Handy)
    const feld = ein.querySelector('.auswahl');
    const breitPruefen = () => { if (feld.querySelector('.katex') && [...feld.children].some((k) => k.scrollWidth > k.clientWidth + 1)) feld.classList.add('eine-spalte'); };
    breitPruefen(); requestAnimationFrame(breitPruefen);
    return () => null;
  }
  if (e.art === 'felder') {
    const zeile = document.createElement('div');
    zeile.className = 'felder' + (e.kompakt ? ' kompakt' : '');
    e.felder.forEach((f) => zeile.append(feld({ ...f, formel: true })));
    ein.append(zeile);
    return () => {
      const w = {};
      for (const f of e.felder) {
        const v = zeile.querySelector(`[name="${f.name}"]`).value.trim();
        if (!v) { zeile.querySelector(`[name="${f.name}"]`).focus(); return null; }
        w[f.name] = v;
      }
      return w;
    };
  }
  if (e.art === 'menge') {
    const v = e.v || 'x';
    const box = document.createElement('div');
    box.className = 'menge';
    box.innerHTML = `<div class="menge-felder"></div>
      <div class="menge-knoepfe">
        <button type="button" class="knopf mini" data-m="plus">${icon('plus')}<span>Lösung</span></button>
        <button type="button" class="knopf mini" data-m="minus">${icon('minus')}</button>
        <button type="button" class="knopf mini schalter" data-m="keine">keine Lösung</button>
      </div>`;
    const felder = box.querySelector('.menge-felder');
    const neu = () => {
      const n = felder.children.length;
      if (n >= 9) return;
      felder.append(feld({ name: `l${n}`, label: `${v}_{${n + 1}} =`, formel: true }));
    };
    neu(); neu();
    box.addEventListener('click', (ev) => {
      const m = ev.target.closest('[data-m]')?.dataset.m;
      if (m === 'plus') { neu(); felder.lastElementChild.querySelector('input').focus(); }
      if (m === 'minus' && felder.children.length > 1) felder.lastElementChild.remove();
      if (m === 'keine') { box.classList.toggle('leer'); ev.target.closest('[data-m]').classList.toggle('an'); }
    });
    ein.append(box);
    return () => {
      if (box.classList.contains('leer')) return { keine: true, werte: [] };
      const werte = [...felder.querySelectorAll('input')].map((i) => i.value.trim()).filter(Boolean);
      if (!werte.length) { felder.querySelector('input').focus(); return null; }
      return { keine: false, werte };
    };
  }
  if (e.art === 'punkte') {
    const box = document.createElement('div');
    box.className = 'menge';
    const name = e.name || 'P';
    box.innerHTML = `<div class="punkt-felder"></div>
      <div class="menge-knoepfe">
        <button type="button" class="knopf mini" data-m="plus">${icon('plus')}<span>Punkt</span></button>
        <button type="button" class="knopf mini" data-m="minus">${icon('minus')}</button>
        <button type="button" class="knopf mini schalter" data-m="keine">keiner</button>
      </div>`;
    const felder = box.querySelector('.punkt-felder');
    const neu = () => {
      const n = felder.children.length;
      if (n >= 6) return;
      const z = document.createElement('div');
      z.className = 'punkt-zeile';
      z.innerHTML = `<span class="feld-label">${formel(`${name}_{${n + 1}}\\left(\\right.`)}</span>`;
      z.append(feld({ name: `x${n}`, platzhalter: 'x', vorschau: false, formel: true }));
      z.insertAdjacentHTML('beforeend', `<span class="feld-label">${formel('\\mid')}</span>`);
      z.append(feld({ name: `y${n}`, platzhalter: 'y', vorschau: false, formel: true }));
      z.insertAdjacentHTML('beforeend', `<span class="feld-label">${formel('\\left.\\right)')}</span>`);
      felder.append(z);
    };
    for (let i = 0; i < (e.start ?? 1); i++) neu();
    box.addEventListener('click', (ev) => {
      const m = ev.target.closest('[data-m]')?.dataset.m;
      if (m === 'plus') { neu(); felder.lastElementChild.querySelector('input').focus(); }
      if (m === 'minus' && felder.children.length > 1) felder.lastElementChild.remove();
      if (m === 'keine') { box.classList.toggle('leer'); ev.target.closest('[data-m]').classList.toggle('an'); }
    });
    ein.append(box);
    return () => {
      if (box.classList.contains('leer')) return { keine: true, punkte: [] };
      const punkte = [...felder.children].map((z) => ({ x: z.querySelectorAll('input')[0].value.trim(), y: z.querySelectorAll('input')[1].value.trim() })).filter((p) => p.x || p.y);
      if (!punkte.length) { felder.querySelector('input').focus(); return null; }
      return { keine: false, punkte };
    };
  }
  if (e.art === 'reihen') {
    const box = document.createElement('div');
    box.className = 'reihen';
    const wahl = {};
    box.innerHTML = e.reihen.map((r, i) => `<div class="reihe"><span class="reihe-label">${mitFormeln(r.label)}</span>
      <div class="reihe-knoepfe">${r.optionen.map((o) => `<button type="button" data-r="${i}" data-v="${o.id}">${mitFormeln(o.text)}</button>`).join('')}</div></div>`).join('');
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-r]');
      if (!b || !li.classList.contains('aktiv')) return;
      wahl[b.dataset.r] = b.dataset.v;
      b.closest('.reihe').classList.remove('fehlt');
      box.querySelectorAll(`[data-r="${b.dataset.r}"]`).forEach((x) => x.classList.toggle('gewaehlt', x === b));
    });
    ein.append(box);
    return () => {
      if (Object.keys(wahl).length < e.reihen.length) {
        // zeigen, wo noch eine Antwort fehlt
        const zeilen = [...box.querySelectorAll('.reihe')], offen = zeilen.filter((_, i) => !(i in wahl));
        zeilen.forEach((z) => z.classList.remove('fehlt')); void box.offsetWidth;
        offen.forEach((z) => z.classList.add('fehlt'));
        offen[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return null;
      }
      return { ...wahl };
    };
  }
  if (e.art === 'ziehen') return ziehEingabe(e, ein, li);
  if (e.art === 'tabelle') {
    // Vierfeldertafel u. Ä.: e.zeilen, e.spalten (Beschriftungen), e.fest { 'r0c1': 'Text' }
    const box = document.createElement('div');
    box.className = 'tab-eingabe';
    const fest = e.fest || {};
    let html = `<table><thead><tr><th></th>${e.spalten.map((x) => `<th>${mitFormeln(x)}</th>`).join('')}</tr></thead><tbody>`;
    e.zeilen.forEach((z, r) => {
      html += `<tr><th>${mitFormeln(z)}</th>`;
      e.spalten.forEach((_, c) => {
        const k = `r${r}c${c}`;
        html += `<td>${k in fest ? `<span class="tab-fest">${mitFormeln(fest[k])}</span>` : `<input type="text" name="${k}" autocomplete="off" inputmode="decimal">`}</td>`;
      });
      html += '</tr>';
    });
    box.innerHTML = html + '</tbody></table>';
    box.querySelectorAll('input').forEach((i) => i.addEventListener('input', () => i.classList.remove('falsch')));
    ein.append(box);
    return () => {
      const w = {};
      for (const i of box.querySelectorAll('input')) { if (!i.value.trim()) { i.focus(); return null; } w[i.name] = i.value.trim(); }
      return w;
    };
  }
  if (e.art === 'vektoren') {
    // ein oder mehrere Spaltenvektoren: e.vektoren = [{ name, label }]
    const box = document.createElement('div');
    box.className = 'vek-eingabe';
    box.innerHTML = e.vektoren.map((v) => `<div class="vek"><span class="feld-label">${formel(v.label)}</span><span class="vek-klammer"><input name="${v.name}0" autocomplete="off"><input name="${v.name}1" autocomplete="off"><input name="${v.name}2" autocomplete="off"></span></div>`).join('');
    ein.append(box);
    return () => {
      const w = {};
      for (const i of box.querySelectorAll('input')) { if (!i.value.trim()) { i.focus(); return null; } w[i.name] = i.value.trim(); }
      return w;
    };
  }
  return () => null;
}

// ---------- Teilantworten für Klassenarbeiten ----------
// Lesen auch unvollständige Eingaben (Teilpunkte); null, wenn nichts eingegeben ist.
export function leseTeil(e, ein) {
  if (e.art === 'auswahl') return ein.querySelector('.option.gewaehlt')?.dataset.opt ?? null;
  if (e.art === 'reihen') {
    const w = {};
    ein.querySelectorAll('.reihe-knoepfe .gewaehlt').forEach((b) => { w[b.dataset.r] = b.dataset.v; });
    return Object.keys(w).length ? w : null;
  }
  if (e.art === 'menge') {
    const box = ein.querySelector('.menge');
    if (box.classList.contains('leer')) return { keine: true, werte: [] };
    const werte = [...box.querySelectorAll('.menge-felder input')].map((i) => i.value.trim()).filter(Boolean);
    return werte.length ? { keine: false, werte } : null;
  }
  if (e.art === 'punkte') {
    const box = ein.querySelector('.menge');
    if (box.classList.contains('leer')) return { keine: true, punkte: [] };
    const punkte = [...box.querySelectorAll('.punkt-zeile')].map((z) => ({ x: z.querySelectorAll('input')[0].value.trim(), y: z.querySelectorAll('input')[1].value.trim() })).filter((p) => p.x || p.y);
    return punkte.length ? { keine: false, punkte } : null;
  }
  // felder, tabelle, vektoren: Name → Wert
  const w = {};
  ein.querySelectorAll('input[name]').forEach((i) => { if (i.value.trim()) w[i.name] = i.value.trim(); });
  return Object.keys(w).length ? w : null;
}

export function setzeTeil(e, ein, a) {
  if (a == null) return;
  if (e.art === 'auswahl') { ein.querySelector(`.option[data-opt="${a}"]`)?.classList.add('gewaehlt'); return; }
  if (e.art === 'reihen') {
    for (const [r, v] of Object.entries(a)) ein.querySelector(`[data-r="${r}"][data-v="${v}"]`)?.classList.add('gewaehlt');
    return;
  }
  if (e.art === 'menge' || e.art === 'punkte') {
    const box = ein.querySelector('.menge');
    if (a.keine) { box.classList.add('leer'); box.querySelector('[data-m="keine"]')?.classList.add('an'); return; }
    const liste = e.art === 'menge' ? a.werte : a.punkte;
    const zeilen = () => box.querySelectorAll(e.art === 'menge' ? '.menge-felder input' : '.punkt-zeile');
    while (zeilen().length < liste.length) box.querySelector('[data-m="plus"]').click();
    const z = [...zeilen()];
    liste.forEach((v, i) => {
      if (e.art === 'menge') z[i].value = v;
      else { const inp = z[i].querySelectorAll('input'); inp[0].value = v.x || ''; inp[1].value = v.y || ''; }
    });
    return;
  }
  for (const [n, v] of Object.entries(a)) { const i = ein.querySelector(`input[name="${n}"]`); if (i) i.value = v; }
}

// ---------- Ziehen: Karten per Drag & Drop (oder Antippen) in Bereiche eines Bildes legen ----------
// e.bild: SVG mit viewBox; e.bereiche: [{ id, cx, cy, rx, ry }] vom innersten zum äußersten; e.karten: [{ id, text }]
function ziehEingabe(e, ein, li) {
  const box = document.createElement('div');
  box.className = `zieh${e.einrasten ? ' zieh-raster' : ''}`;
  box.innerHTML = `<div class="zieh-feld">${e.bild}</div><div class="zieh-ablage">${e.karten.map((k) => `<button type="button" class="zieh-karte" data-karte="${k.id}">${mitFormeln(k.text)}</button>`).join('')}</div>`;
  ein.append(box);
  const feld = box.querySelector('.zieh-feld'), ablage = box.querySelector('.zieh-ablage'), svg = feld.querySelector('svg');
  const wahl = {};
  let gewaehlt = null;
  const bereichBei = (cx, cy) => {
    const p = svg.createSVGPoint(); p.x = cx; p.y = cy;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    const b = e.bereiche.find((r) => ((q.x - r.cx) / r.rx) ** 2 + ((q.y - r.cy) / r.ry) ** 2 <= 1);
    return b ? b.id : null;
  };
  // Einrasten: Karten mittig über ihren Platz setzen, mehrere im selben Platz übereinander
  const ordne = () => {
    const r = feld.getBoundingClientRect(), m = svg.getScreenCTM(), stapel = {};
    for (const k of feld.querySelectorAll('.zieh-karte')) {
      const b = e.bereiche.find((x) => x.id === wahl[k.dataset.karte]); if (!b) continue;
      const j = (stapel[b.id] = (stapel[b.id] ?? -1) + 1), p = svg.createSVGPoint(); p.x = b.cx; p.y = b.platzY ?? b.cy;
      const q = p.matrixTransform(m), w = k.offsetWidth, h = k.offsetHeight;
      k.style.left = `${((q.x - r.left - w / 2) / r.width) * 100}%`;
      k.style.top = `${((q.y - r.top - h / 2 - j * (h + 4)) / r.height) * 100}%`;
    }
    svg.querySelectorAll('[data-bereich]').forEach((g) => g.classList.toggle('belegt', Object.values(wahl).includes(g.dataset.bereich)));
  };
  const ziel = (id) => svg.querySelectorAll('[data-bereich]').forEach((g) => g.classList.toggle('ziel', g.dataset.bereich === id));
  const ablegen = (k, cx, cy) => {
    k.classList.remove('falsch');
    const b = bereichBei(cx, cy);
    if (!b) { delete wahl[k.dataset.karte]; k.style.left = k.style.top = ''; ablage.append(k); if (e.einrasten) ordne(); return; }
    wahl[k.dataset.karte] = b;
    if (e.einrasten) { feld.append(k); ordne(); return; }
    const r = feld.getBoundingClientRect();
    feld.append(k);
    const w = k.offsetWidth, h = k.offsetHeight;
    // Nicht auf andere Karten legen: nächste freie Stelle im selben Bereich suchen
    const andere = [...feld.querySelectorAll('.zieh-karte')].filter((x) => x !== k).map((x) => x.getBoundingClientRect());
    const frei = (x, y) => !andere.some((o) => x - w / 2 < o.right + 3 && x + w / 2 > o.left - 3 && y - h / 2 < o.bottom + 3 && y + h / 2 > o.top - 3);
    let px = cx, py = cy;
    suche: for (let ring = 1; ring < 9 && !frei(px, py); ring++) {
      for (let i = 0; i < 8 * ring; i++) {
        const t = (i / (8 * ring)) * 2 * Math.PI, x = cx + Math.cos(t) * ring * w * 0.6, y = cy + Math.sin(t) * ring * (h + 4);
        if (x - w / 2 >= r.left && x + w / 2 <= r.right && y - h / 2 >= r.top && y + h / 2 <= r.bottom && bereichBei(x, y) === b && frei(x, y)) { px = x; py = y; break suche; }
      }
    }
    k.style.left = `${Math.min(Math.max(px - r.left - w / 2, 0), r.width - w) / r.width * 100}%`;
    k.style.top = `${Math.min(Math.max(py - r.top - h / 2, 0), r.height - h) / r.height * 100}%`;
  };
  const waehle = (k) => { gewaehlt?.classList.remove('gewaehlt'); gewaehlt = k && k !== gewaehlt ? k : null; gewaehlt?.classList.add('gewaehlt'); box.classList.toggle('waehlt', !!gewaehlt); };
  box.addEventListener('pointerdown', (ev) => {
    const k = ev.target.closest('.zieh-karte');
    if (!k || !li.classList.contains('aktiv')) return;
    ev.preventDefault();
    // Karte gewählt und auf eine andere Karte im Bild getippt: dort ablegen
    if (gewaehlt && gewaehlt !== k && k.parentElement === feld) { const g = gewaehlt; waehle(null); ablegen(g, ev.clientX, ev.clientY); return; }
    const sx = ev.clientX, sy = ev.clientY, r0 = k.getBoundingClientRect();
    let zieht = false;
    const geist = k.cloneNode(true);
    const bewege = (m) => {
      if (!zieht && Math.hypot(m.clientX - sx, m.clientY - sy) < 6) return;
      if (!zieht) { zieht = true; geist.classList.add('zieh-geist'); geist.style.width = `${r0.width}px`; document.body.append(geist); k.classList.add('unterwegs'); }
      geist.style.transform = `translate(${m.clientX - sx + r0.left}px, ${m.clientY - sy + r0.top}px)`;
      ziel(bereichBei(m.clientX - sx + r0.left + r0.width / 2, m.clientY - sy + r0.top + r0.height / 2));
    };
    const los = (u) => {
      window.removeEventListener('pointermove', bewege); window.removeEventListener('pointerup', los); window.removeEventListener('pointercancel', los);
      k.classList.remove('unterwegs'); geist.remove(); ziel(null);
      if (zieht) { waehle(null); ablegen(k, u.clientX - sx + r0.left + r0.width / 2, u.clientY - sy + r0.top + r0.height / 2); } else waehle(k);
    };
    window.addEventListener('pointermove', bewege); window.addEventListener('pointerup', los); window.addEventListener('pointercancel', los);
  });
  // Antippen: erst Karte, dann Stelle im Bild
  feld.addEventListener('click', (ev) => {
    if (!gewaehlt || ev.target.closest('.zieh-karte') || !li.classList.contains('aktiv')) return;
    const k = gewaehlt; waehle(null); ablegen(k, ev.clientX, ev.clientY);
  });
  if (e.einrasten) { const beiGroesse = () => (box.isConnected ? ordne() : window.removeEventListener('resize', beiGroesse)); window.addEventListener('resize', beiGroesse); }
  li._markiere = (falsche = []) => box.querySelectorAll('.zieh-karte').forEach((k) => k.classList.toggle('falsch', falsche.includes(k.dataset.karte)));
  return () => {
    if (Object.keys(wahl).length < e.karten.length) { ablage.classList.remove('wackeln'); void ablage.offsetWidth; ablage.classList.add('wackeln'); return null; }
    return { ...wahl };
  };
}
