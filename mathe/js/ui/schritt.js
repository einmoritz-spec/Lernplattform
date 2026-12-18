// Schritt-Aufgaben: Jede Aufgabe besteht aus Schritten, die nacheinander geprüft werden.
// Ein Trainer liefert eine Aufgabe mit  naechster(ctx) → Schritt | null.

import { baueEingabe } from './eingaben.js';
import { einlesen, tex } from '../core/ausdruck.js';
import { formel, mitFormeln } from './formel.js';
import { icon } from './icons.js';
import { beginne as diagnoseStart, ende as diagnoseEnde } from '../core/diagnose.js';
import { passendePunkte } from './passend.js';

// Letzte Tippstufe „Ansatz“: die Musterlösung bis vor das Endergebnis (z. B. „D = 3 · 2 − 1 · 4 = …“).
// Nur bei genau einem Formelblock mit einer Rechnung davor, damit nichts verraten oder zerschnitten wird.
export function ansatzTipp(loesung) {
  if (typeof loesung !== 'string') return null;
  const m = /^\\\((.*)\\\)$/s.exec(loesung.trim());
  if (!m || /\\\(|\\\)/.test(m[1])) return null;
  const t = m[1];
  let tiefe = 0, letzte = -1, rel = '=';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === '{') tiefe++; else if (c === '}') tiefe--;
    else if (tiefe === 0 && c === '=' && t[i - 1] !== '\\') { letzte = i; rel = '='; }
    else if (tiefe === 0 && t.startsWith('\\approx', i)) { letzte = i; rel = '\\approx'; }
  }
  if (letzte < 0) return null;
  const vor = t.slice(0, letzte).trim();
  const nach = t.slice(letzte + rel.length).trim();
  if (!/=/.test(vor) || !/[+\-]|\\cdot|\\frac|\\sqrt|\^|\//.test(vor.slice(vor.indexOf('=') + 1)) || /\\Rightarrow|\\quad|,/.test(nach.replace(/\{,\}/g, '')) || nach.length > 40) return null;
  return `Ansatz: \\(${vor} ${rel} \\ldots\\)`;
}

const INDEX = '₁₂₃₄₅₆₇₈₉';

export class SchrittAnsicht {
  constructor(huelle, { onGrafik, onFertig, onProtokoll, loeserLink = null, erklaerung = null, titel = '', mitLeiste = true } = {}) {
    this.loeserLink = loeserLink;
    this.mitLeiste = mitLeiste;
    this.huelle = huelle;
    this.onProtokoll = onProtokoll;
    this.erklaerung = erklaerung;
    this.titel = titel;
    this.onGrafik = onGrafik;
    this.onFertig = onFertig;
  }

  // rueckblick: gespeichertes Protokoll – alle Schritte werden mit Lösung und den damaligen Eingaben gezeigt
  starte(aufgabe, { rueckblick = null } = {}) {
    this.aufgabe = aufgabe;
    this.ctx = { antworten: {}, tipps: 0, aufgedeckt: 0, nr: 0 };
    this.rueckblick = rueckblick;
    this.muster = !!rueckblick;
    this.prot = { schritte: {}, reihenfolge: [], muster: false, fertig: false };
    this.huelle.innerHTML = `
      <div class="hilfe-leiste"${this.mitLeiste ? '' : ' hidden'}>
        ${this.erklaerung ? `<button class="hilfe-knopf" data-h="wie">${icon('buch')}<span>Anleitung</span></button>` : ''}
        ${rueckblick ? '' : `<button class="hilfe-knopf" data-h="muster">${icon('liste')}<span>Musterlösung</span></button>`}
      </div>
      <div class="aufgabe">
        <span class="aufgabe-label">Aufgabe</span>
        <div class="aufgabe-text">${mitFormeln(aufgabe.text)}</div>
        ${Array.isArray(aufgabe.tex) ? `<div class="aufgabe-formel mehrere">${aufgabe.tex.map((t) => `<span>${formel(t, { block: true })}</span>`).join('')}</div>` : aufgabe.tex ? `<div class="aufgabe-formel">${formel(aufgabe.tex, { block: true })}</div>` : ''}
      </div>
      <ol class="schritte"></ol>`;
    this.liste = this.huelle.querySelector('.schritte');
    this.huelle.querySelector('.hilfe-leiste').addEventListener('click', (e) => {
      const h = e.target.closest('[data-h]')?.dataset.h;
      if (h === 'wie') this.zeigeErklaerung();
      if (h === 'muster') this.musterloesung();
    });
    this.weiter();
  }

  // Merkkasten „Anleitung“ als Fenster
  zeigeErklaerung() {
    const e = this.erklaerung;
    document.querySelector('.erklaer-fenster')?.remove();
    const f = document.createElement('div');
    f.className = 'erklaer-fenster';
    f.innerHTML = `<div class="erklaer-karte" role="dialog" aria-label="Erklärung">
      <div class="erklaer-kopf">${icon('buch')}<b>${this.titel || 'So geht’s'}</b><button class="symbol" data-x aria-label="Schließen">${icon('close')}</button></div>
      ${e.bild ? `<div class="erklaer-bild">${e.bild}</div>` : ''}
      <ul>${e.punkte.map((p) => `<li>${mitFormeln(p)}</li>`).join('')}</ul>
      ${e.beispiel ? `<div class="erklaer-beispiel"><span>Beispiel</span>${mitFormeln(e.beispiel)}</div>` : ''}
    </div>`;
    document.body.append(f);
    const zu = () => { f.remove(); document.removeEventListener('keydown', taste, true); };
    const taste = (ev) => { if (ev.key === 'Escape') { ev.stopImmediatePropagation(); ev.preventDefault(); zu(); } };
    f.addEventListener('click', (ev) => { if (ev.target === f || ev.target.closest('[data-x]')) zu(); });
    document.addEventListener('keydown', taste, true);
  }

  // Alle restlichen Schritte mit Erklärung aufdecken
  musterloesung() {
    if (this.muster) return;
    this.muster = true;
    this.prot.muster = true; this.melde();
    const aktiv = this.liste.querySelector('.schritt.aktiv');
    aktiv?._aufdecken?.();
  }

  // Erklärung eines Schritts. „Erklären“ (während des Rechnens) wiederholt nie die Tipps, sondern erklärt das Verfahren;
  // „Warum?“ (gelöster Schritt) zeigt zusätzlich das Vorgehen aus den Tipps.
  erklaerBlock(s, mitErgebnis, aktiv = false, gesehen = []) {
    const teile = [];
    if (s.erklaerung) teile.push(`<p>${mitFormeln(s.erklaerung)}</p>`);
    if (!aktiv && s.tipps?.length) teile.push(`<ol>${s.tipps.map((t) => `<li>${mitFormeln(t)}</li>`).join('')}</ol>`);
    const e = this.erklaerung;
    if (e && !s.erklaerung && aktiv) {
      // So geht’s passend zum Schritt: zuerst die Regeln dieses Schritts (ohne schon gezeigte Tipps und ohne „Ansatz“),
      // die allgemeinen Merkpunkte des Themas aufklappbar darunter – passende zuerst
      const eigene = (s.tipps || []).filter((t) => !t.startsWith('Ansatz:') && !gesehen.includes(t)).slice(0, 2);
      const wahl = passendePunkte(e.punkte, s);
      const reihe = wahl ? [...wahl.passend, ...wahl.rest] : e.punkte.map((_, i) => i);
      const thema = `<ul>${reihe.map((i) => `<li${wahl?.passend.includes(i) ? ' class="passend"' : ''}>${mitFormeln(e.punkte[i])}</li>`).join('')}</ul>${e.beispiel ? `<div class="erklaer-beispiel"><span>Beispiel</span>${mitFormeln(e.beispiel)}</div>` : ''}`;
      teile.push(`<div class="erklaer-thema"><span>So geht’s</span>${eigene.length ? `<ul class="erklaer-schritt">${eigene.map((t) => `<li>${mitFormeln(t)}</li>`).join('')}</ul><details class="erklaer-mehr"><summary>Alle Regeln zum Thema</summary>${thema}</details>` : thema}</div>`);
    } else if (e && !s.erklaerung && !s.tipps?.length) teile.push(`<div class="erklaer-thema"><span>So geht’s</span><ul>${e.punkte.map((q) => `<li>${mitFormeln(q)}</li>`).join('')}</ul>${e.beispiel ? `<div class="erklaer-beispiel"><span>Beispiel</span>${mitFormeln(e.beispiel)}</div>` : ''}</div>`);
    if (mitErgebnis) teile.push(`<div class="erklaer-ergebnis"><span>Ergebnis</span>${mitFormeln(s.loesung)}</div>`);
    return `<div class="erklaer-block"><div class="erklaer-frage">${mitFormeln(s.frage || '')}</div>${teile.join('') || '<p>Direkt aus der Aufgabe.</p>'}</div>`;
  }

  // Protokoll je Schritt: Eingabe, Fehlversuche, Tipps, Erklärung, aufgedeckt
  ps(s) {
    if (!this.prot.schritte[s.id]) { this.prot.schritte[s.id] = { titel: s.titel, fehl: [], tipps: 0 }; this.prot.reihenfolge.push(s.id); }
    return this.prot.schritte[s.id];
  }
  melde() {
    if (this.rueckblick) return;
    this.prot.tipps = this.ctx.tipps; this.prot.aufgedeckt = this.ctx.aufgedeckt;
    this.onProtokoll?.(this.prot);
  }

  // Eine gespeicherte Eingabe wieder als Formel darstellen
  eingabeHtml(s, a) {
    if (a == null) return '';
    const t = (v) => { const w = String(v ?? '').trim(); try { return formel(tex(einlesen(w))); } catch { return `<code>${w.replace(/[<>&]/g, '')}</code>`; } };
    const e = s.eingabe;
    if (e.art === 'ziehen') return e.karten.map((k) => `<span class="ein-teil">${mitFormeln(k.text)} → ${mitFormeln(e.namen?.[a[k.id]] || '–')}</span>`).join('');
    if (e.art === 'auswahl') { const o = e.optionen.find((x) => String(x.id) === String(a)); return o ? mitFormeln(o.text) : t(a); }
    if (e.art === 'felder') return e.felder.map((f) => `<span class="ein-teil">${f.label ? formel(f.label) : ''} ${t(a[f.name])} ${f.nach ? formel(f.nach) : ''}</span>`).join('');
    if (e.art === 'menge') return a.keine ? '<span class="ein-teil">keine Lösung</span>' : a.werte.map((w, i) => `<span class="ein-teil">${formel(`${e.v || 'x'}_{${i + 1}} =`)} ${t(w)}</span>`).join('');
    if (e.art === 'punkte') return a.keine ? '<span class="ein-teil">keiner</span>' : a.punkte.map((p, i) => `<span class="ein-teil">${formel(`${e.name || 'P'}_{${i + 1}}`)}(${t(p.x)} | ${t(p.y)})</span>`).join('');
    if (e.art === 'reihen') return e.reihen.map((r, i) => { const o = r.optionen.find((x) => String(x.id) === String(a[i])); return `<span class="ein-teil">${mitFormeln(r.label)}: ${o ? mitFormeln(o.text) : '–'}</span>`; }).join('');
    if (e.art === 'tabelle') return `<table class="ein-tab"><tr><th></th>${e.spalten.map((x) => `<th>${mitFormeln(x)}</th>`).join('')}</tr>${e.zeilen.map((z, r) => `<tr><th>${mitFormeln(z)}</th>${e.spalten.map((_, c) => { const k = `r${r}c${c}`; return `<td>${(e.fest || {})[k] != null ? mitFormeln(e.fest[k]) : t(a[k])}</td>`; }).join('')}</tr>`).join('')}</table>`;
    if (e.art === 'vektoren') return e.vektoren.map((v) => `<span class="ein-teil">${formel(`${v.label} \begin{pmatrix}${[0, 1, 2].map((i) => { try { return tex(einlesen(a[v.name + i])); } catch { return a[v.name + i]; } }).join('\\\\')}\end{pmatrix}`)}</span>`).join('');
    return t(typeof a === 'object' ? JSON.stringify(a) : a);
  }

  // Block „Deine Rechnung“ im Rückblick
  rueckblickHtml(s) {
    const p = this.rueckblick.schritte?.[s.id];
    if (!p) return `<div class="rb rb-offen">${icon('minus')}<span>nicht bearbeitet</span></div>`;
    const teile = [];
    if (p.fehl?.length) teile.push(`<div class="rb rb-fehl">${icon('close')}<span class="rb-label">${p.fehl.length === 1 ? 'Fehlversuch' : `${p.fehl.length} Fehlversuche`}</span><span class="rb-werte">${p.fehl.map((f) => `<span class="rb-wert">${this.eingabeHtml(s, f)}</span>`).join('')}</span></div>`);
    if (p.eingabe != null) teile.push(`<div class="rb rb-ok">${icon('check')}<span class="rb-label">Deine Eingabe</span><span class="rb-werte"><span class="rb-wert">${this.eingabeHtml(s, p.eingabe)}</span></span></div>`);
    else if (p.aufgedeckt) teile.push(`<div class="rb rb-auf">${icon('liste')}<span class="rb-label">${this.rueckblick.muster ? 'per Musterlösung aufgedeckt' : 'Lösung aufgedeckt'}</span></div>`);
    else teile.push(`<div class="rb rb-offen">${icon('minus')}<span>hier aufgehört</span></div>`);
    const hilfen = [p.tipps ? `${p.tipps} ${p.tipps === 1 ? 'Tipp' : 'Tipps'}` : '', p.erklaert ? 'Erklärung gelesen' : ''].filter(Boolean);
    if (hilfen.length) teile.push(`<div class="rb rb-hilfe">${icon('tipp')}<span>${hilfen.join(' · ')}</span></div>`);
    return `<div class="rb-block">${teile.join('')}</div>`;
  }

  weiter() {
    const s = this.aufgabe.naechster(this.ctx);
    if (!s) { this.fertig(); return; }
    this.ctx.nr++;
    this.zeigeSchritt(s);
  }

  zeigeSchritt(s) {
    const li = document.createElement('li');
    li.className = 'schritt aktiv';
    li.innerHTML = `
      <div class="schritt-kopf"><span class="schritt-nr">${this.ctx.nr}</span><span class="schritt-titel">${s.titel}</span></div>
      <div class="schritt-frage">${mitFormeln(s.frage)}</div>
      <div class="schritt-eingabe"></div>
      <div class="schritt-rueck" hidden></div>
      <div class="schritt-tipps"></div>
      <div class="schritt-knoepfe">
        ${s.eingabe.art !== 'auswahl' ? `<button class="knopf haupt" data-a="pruefen">${icon('check')}<span>Prüfen</span></button>` : ''}
        <span class="neben-knoepfe">
          ${s.tipps?.length ? `<button class="sk" data-a="tipp">${icon('tipp')}<span>Tipp</span></button>` : ''}
          <button class="sk" data-a="erklaeren">${icon('frage')}<span>Erklären</span></button>
          <button class="sk" data-a="loesung">${icon('eye')}<span>Lösung</span></button>
        </span>
      </div>
      <div class="schritt-erklaerung" hidden></div>`;
    this.liste.append(li);
    // „Im Löser“: nur, wenn der Löser diese Aufgabe kann
    if (this.loeserLink && !this.rueckblick) {
      const aufg = this.aufgabe;
      this.loeserLink(s, aufg).then((ziel) => {
        if (!ziel || aufg !== this.aufgabe || !li.classList.contains('aktiv')) return;
        const b = document.createElement('button');
        b.className = 'sk'; b.dataset.a = 'loeser';
        b.innerHTML = `${icon('loeser')}<span>Im Löser</span>`;
        b.addEventListener('click', ziel);
        li.querySelector('.neben-knoepfe').append(b);
      }).catch(() => {});
    }
    const ein = li.querySelector('.schritt-eingabe');
    const holen = this.baueEingabe(s, ein, li);
    let tippNr = 0;
    const gezeigt = new Set();
    // Gibt es nur wenige Tipps, kommt als letzte Stufe der Rechenansatz aus der Musterlösung dazu
    const ansatz = ansatzTipp(s.loesung);
    if (ansatz && s.tipps && !s.tipps.some((t) => t.includes(ansatz.slice(9, 30)))) s.tipps = [...s.tipps, ansatz];   // Hinweise, die schon als Rückmeldung dastanden – der Tipp-Knopf wiederholt sie nicht

    const pruefen = (antwort = holen()) => {
      if (antwort == null) return;
      diagnoseStart();
      const r = s.pruefe(antwort, this.ctx);
      const diag = diagnoseEnde();
      const rueck = li.querySelector('.schritt-rueck');
      rueck.hidden = false;
      if (r.ok) {
        this.ps(s).eingabe = antwort;
        this.ctx.antworten[s.id] = r.wert ?? antwort;
        this.abschliessen(li, s, r.hinweis ? `<span class="nebenbei">${mitFormeln(r.hinweis)}</span>` : '', false);
      } else {
        const p = this.ps(s); if (p.fehl.length < 6) p.fehl.push(antwort); this.melde();
        li._markiere?.(r.falsche || []);
        rueck.className = 'schritt-rueck falsch';
        // Erkannter Fehler (Vorzeichen, Faktor, Komma …) zuerst; die allgemeine Regel darunter, damit der Tipp nicht nur wiederholt wird
        const allgemein = !r.hinweis || (s.tipps || []).includes(r.hinweis);
        const text = diag && allgemein ? `${diag}${r.hinweis ? `<small class="rueck-regel">${r.hinweis}</small>` : ''}` : r.hinweis || 'Das stimmt noch nicht.';
        if (r.hinweis) gezeigt.add(r.hinweis);
        rueck.innerHTML = `${icon('close')}<span>${mitFormeln(text)}</span>`;
        li.classList.remove('wackeln'); void li.offsetWidth; li.classList.add('wackeln');
      }
    };

    li.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (a === 'pruefen') pruefen();
      if (a === 'tipp') {
        while (tippNr < s.tipps.length && gezeigt.has(s.tipps[tippNr])) tippNr++;
        if (tippNr >= s.tipps.length) {
          // kein neuer Tipp mehr: gleich die Erklärung zeigen
          const box = li.querySelector('.schritt-erklaerung');
          if (box.hidden) li.querySelector('[data-a="erklaeren"]')?.click();
          e.target.closest('[data-a]').disabled = true;
          return;
        }
        if (tippNr < s.tipps.length) {
          const t = document.createElement('div');
          t.className = 'tipp';
          t.innerHTML = `${icon('tipp')}<span>${mitFormeln(s.tipps[tippNr])}</span>`;
          li.querySelector('.schritt-tipps').append(t);
          tippNr++; this.ctx.tipps++; this.ps(s).tipps++; this.melde();
        }
        if (tippNr >= s.tipps.length) e.target.closest('[data-a]').disabled = true;
      }
      if (a === 'erklaeren') {
        const box = li.querySelector('.schritt-erklaerung');
        if (box.hidden) { box.innerHTML = this.erklaerBlock({ ...s, frage: '' }, false, true, [...s.tipps.slice(0, tippNr), ...gezeigt]); this.ctx.tipps += tippNr < (s.tipps?.length || 0) ? 1 : 0; this.ps(s).erklaert = true; this.melde(); }
        box.hidden = !box.hidden;
      }
      if (a === 'loesung') aufdecken();
      const opt = e.target.closest('[data-opt]');
      if (opt && li.classList.contains('aktiv')) {
        li.querySelectorAll('[data-opt]').forEach((b) => b.classList.remove('gewaehlt', 'falsch'));
        opt.classList.add('gewaehlt');
        const r = s.pruefe(opt.dataset.opt, this.ctx);
        if (!r.ok) opt.classList.add('falsch');
        pruefen(opt.dataset.opt);
      }
    });
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); pruefen(); } });
    const aufdecken = () => {
      this.ctx.aufgedeckt++;
      if (!this.rueckblick) this.ps(s).aufgedeckt = true;
      this.ctx.antworten[s.id] = s.loesungWert;
      this.abschliessen(li, s, '', true);
    };
    li._aufdecken = aufdecken;
    if (this.muster) { aufdecken(); return; }
    setTimeout(() => {
      li.querySelector('input')?.focus({ preventScroll: true });
      li.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  baueEingabe(s, ein, li) { return baueEingabe(s, ein, li); }

  abschliessen(li, s, extra, aufgedeckt) {
    li.classList.remove('aktiv');
    const rb = this.rueckblick;
    const rbp = rb?.schritte?.[s.id];
    li.classList.add(rb ? (rbp?.eingabe != null ? (rbp.fehl?.length || rbp.tipps ? 'geloest mit-hilfe' : 'geloest') : 'aufgedeckt') : aufgedeckt ? 'aufgedeckt' : 'geloest');
    const zus = s.zusammenfassung ? s.zusammenfassung(this.ctx.antworten[s.id], this.ctx) : '';
    li.innerHTML = `
      <div class="schritt-kopf"><span class="schritt-nr">${aufgedeckt ? this.ctx.nr : icon('check')}</span><span class="schritt-titel">${s.titel}</span>
        <button class="warum" data-w aria-label="Erklärung">${icon('frage')}<span>Warum?</span></button></div>
      ${rb ? `<div class="schritt-frage klein">${mitFormeln(s.frage || '')}</div>${this.rueckblickHtml(s)}<div class="rb-loesung"><span>Lösung</span>${mitFormeln(s.loesung)}</div>` : `<div class="schritt-ergebnis">${mitFormeln(aufgedeckt ? s.loesung : zus)} ${extra}</div>`}
      <div class="schritt-erklaerung" ${this.muster && !rb ? '' : 'hidden'}>${this.erklaerBlock(s, false)}</div>`;
    li.querySelector('[data-w]').addEventListener('click', () => { const b = li.querySelector('.schritt-erklaerung'); b.hidden = !b.hidden; });
    if (rb) li.querySelector('.schritt-nr').innerHTML = rbp?.eingabe != null ? icon('check') : String(this.ctx.nr);
    if (!aufgedeckt || !this.muster || !rb) this.melde();
    this.onGrafik?.(s, this.ctx);
    this.weiter();
  }

  fertig() {
    if (this.rueckblick) {
      const box = document.createElement('div');
      box.className = 'fertig rueck';
      box.innerHTML = `<div class="fertig-text"><b>Selbst nochmal probieren?</b><span>Dieselbe Aufgabe oder eine neue derselben Art.</span></div>
        <div class="fertig-knoepfe"><button class="knopf leise" data-a="aehnlich">${icon('shuffle')}<span>Neue Aufgabe</span></button><button class="knopf haupt" data-a="nochmal">${icon('nochmal')}<span>Nochmal rechnen</span></button></div>`;
      box.addEventListener('click', (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) this.onFertig?.({ [a]: true }); });
      this.huelle.append(box);
      return;
    }
    this.prot.fertig = true; this.melde();
    const { tipps, aufgedeckt } = this.ctx;
    const ohne = !tipps && !aufgedeckt;
    const box = document.createElement('div');
    box.className = 'fertig' + (ohne ? ' perfekt' : '');
    box.innerHTML = `<span class="fertig-icon">${icon('check')}</span><div class="fertig-text"><b>${ohne ? 'Geschafft – ganz ohne Hilfe.' : 'Geschafft.'}</b>
      <span>${ohne ? 'Alle Schritte selbst gelöst.' : [tipps ? `${tipps} ${tipps === 1 ? 'Hilfe' : 'Hilfen'}` : '', aufgedeckt ? `${aufgedeckt} ${aufgedeckt === 1 ? 'Schritt' : 'Schritte'} aufgedeckt` : ''].filter(Boolean).join(' · ')}</span></div>
      <div class="fertig-knoepfe">${ohne ? '' : `<button class="knopf leise" data-a="nochmal">${icon('nochmal')}<span>Nochmal selbst</span></button>`}<button class="knopf haupt" data-a="neu"><span>Nächste Aufgabe</span>${icon('pfeil')}</button></div>`;
    box.querySelector('[data-a="neu"]').onclick = () => this.onFertig?.({ ohneHilfe: ohne });
    box.querySelector('[data-a="nochmal"]')?.addEventListener('click', () => this.onFertig?.({ nochmal: true }));
    this.huelle.append(box);
    setTimeout(() => { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); box.querySelector('button').focus({ preventScroll: true }); }, 60);
    this.onFertig?.({ ohneHilfe: ohne, nurMelden: true });
  }
}

export const index = (n) => INDEX[n] || String(n + 1);
