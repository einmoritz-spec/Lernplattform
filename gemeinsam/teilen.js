// Teilen der Lernplattform – gleicher Dialog in Mathe, Englisch und Grundschule.
// Link wahlweise nur für das aktuelle Fach (?nur=<fach>, andere Fächer auf dem Empfänger-Gerät gesperrt)
// oder für die ganze Lernplattform. Beide Links öffnen das aktuelle Fach als Startseite.
// Gesperrtes Gerät: „Ganze Lernplattform“ und das Aufheben der Sperre brauchen den Code (steht nirgends in der App).
// Die Sperre selbst setzt und prüft gemeinsam/fachwahl.js.
(() => {
  'use strict';
  const SPERRE = 'lernplattform:nur';
  const CODE = '0000';
  const PAGES = 'https://einmoritz-spec.github.io/Lernplattform/';
  const HIER = document.currentScript?.src || location.href;
  const CSS_URL = new URL('teilen.css', HIER).href;
  const QR_URL = new URL('../grundschule/js/blatt/qrcode-lib.js', HIER).href;
  const NAMEN = { mathe: 'Mathe', englisch: 'Englisch', physik: 'Physik', biologie: 'Biologie', chemie: 'Chemie', grundschule: 'Grundschule' };

  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fachJetzt = () => window.LernplattformFachwahl?.fach || (location.pathname.match(/\/(mathe|englisch|physik|biologie|chemie|grundschule)\//) || [])[1] || 'mathe';
  const logos = () => Object.fromEntries((window.LernplattformFachwahl?.faecher || []).map((x) => [x.id, x.logo]));
  const sperre = () => { try { const f = localStorage.getItem(SPERRE) || ''; return NAMEN[f] ? f : ''; } catch { return ''; } };
  const setzeSperre = (f) => { try { f ? localStorage.setItem(SPERRE, f) : localStorage.removeItem(SPERRE); } catch { /* privat */ } dispatchEvent(new Event('lernplattform-sperre')); };
  // Adresse der Plattform: online die eigene, in der Windows-App (app://) und aus Dateien die GitHub-Pages-Adresse
  const basis = () => /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/[^/]*\/[^/]*$/, '') : PAGES;

  const IK = {
    zu: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    kopie: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    senden: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
    schloss: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>',
  };

  let ov = null, wahl = 'fach', frei = false, nachCode = null, qrLaden = null;

  function css() {
    if (document.getElementById('lpt-css')) return;
    const l = document.createElement('link'); l.id = 'lpt-css'; l.rel = 'stylesheet'; l.href = CSS_URL; document.head.append(l);
  }
  const qrLib = () => typeof qrcode === 'function' ? Promise.resolve() : (qrLaden ||= new Promise((ok) => { const s = document.createElement('script'); s.src = QR_URL; s.onload = s.onerror = ok; document.head.append(s); }));
  function qrSvg(text) {
    try {
      const q = qrcode(0, 'L'); q.addData(text, 'Byte'); q.make();
      const n = q.getModuleCount(); let d = '';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
      return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
    } catch { return ''; }
  }

  const link = () => basis() + fachJetzt() + '/' + (wahl === 'fach' ? '?nur=' + fachJetzt() : '');

  function schliessen() { if (ov) { ov.remove(); ov = null; removeEventListener('keydown', taste, true); } }
  function taste(e) {
    if (e.key !== 'Escape') return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (nachCode) { nachCode = null; zeichnen(); return; }
    schliessen();
  }

  function oeffnen(opt = {}) {
    css(); schliessen();
    wahl = 'fach'; frei = !sperre(); nachCode = null;
    ov = document.createElement('div'); ov.className = 'lpt-ov';
    if (opt.akzent) ov.style.setProperty('--lpt-a', opt.akzent);
    if (opt.akzentText) ov.style.setProperty('--lpt-at', opt.akzentText);
    if (opt.flaeche) ov.style.setProperty('--lpt-f', opt.flaeche);
    ov.innerHTML = '<div class="lpt-box" role="dialog" aria-label="Teilen"></div>';
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) schliessen(); });
    addEventListener('keydown', taste, true);
    document.body.append(ov);
    zeichnen();
  }

  function zeichnen() {
    const box = ov?.querySelector('.lpt-box'); if (!box) return;
    const f = fachJetzt(), L = logos(), gesperrt = sperre(), zu = !frei;
    const url = link();
    box.innerHTML = `<div class="lpt-kopf"><h2>Teilen</h2><button class="lpt-zu" data-t="zu" aria-label="Schließen">${IK.zu}</button></div>
      <div class="lpt-wahl">
        <button data-w="fach" class="${wahl === 'fach' ? 'an' : ''}"><span class="lpt-logos">${L[f] || ''}</span><b>Nur ${esc(NAMEN[f])}</b><small>Andere Fächer gesperrt</small></button>
        <button data-w="alles" class="${wahl === 'alles' ? 'an' : ''}${zu ? ' zu' : ''}"><span class="lpt-logos viele">${Object.values(L).join('')}</span><b>Ganze Lernplattform</b><small>Alle Fächer</small>${zu ? `<i class="lpt-schloss">${IK.schloss}</i>` : ''}</button>
      </div>
      ${nachCode ? `<div class="lpt-code"><input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="Code" aria-label="Code"><button class="lpt-k" data-t="abbr">Abbrechen</button></div>` : `
      <div class="lpt-teilen">
        <div class="lpt-qr"></div>
        <div class="lpt-rechts">
          <div class="lpt-url" title="${esc(url)}">${esc(url.replace(/^https?:\/\//, ''))}</div>
          <div class="lpt-knoepfe"><button class="lpt-k lpt-p" data-t="kopieren">${IK.kopie}<span>Link kopieren</span></button>${navigator.share ? `<button class="lpt-k" data-t="senden">${IK.senden}<span>Senden</span></button>` : ''}</div>
        </div>
      </div>`}
      <div class="lpt-geraet"><span>Dieses Gerät nur für ${esc(NAMEN[f])}</span><label class="lpt-schalter"><input type="checkbox" data-t="geraet"${gesperrt ? ' checked' : ''}><i></i></label></div>`;

    box.querySelectorAll('[data-w]').forEach((b) => b.onclick = () => {
      if (b.dataset.w === 'alles' && !frei) { nachCode = () => { wahl = 'alles'; }; zeichnen(); return; }
      wahl = b.dataset.w; nachCode = null; zeichnen();
    });
    box.querySelector('[data-t="zu"]').onclick = schliessen;
    const g = box.querySelector('[data-t="geraet"]');
    g.onchange = () => {
      if (g.checked) { setzeSperre(f); frei = false; if (wahl === 'alles') wahl = 'fach'; zeichnen(); return; }
      if (!frei) { g.checked = true; nachCode = () => setzeSperre(''); zeichnen(); return; }
      setzeSperre(''); zeichnen();
    };

    if (nachCode) {
      const i = box.querySelector('.lpt-code input');
      box.querySelector('[data-t="abbr"]').onclick = () => { nachCode = null; zeichnen(); };
      i.oninput = () => {
        i.value = i.value.replace(/\D/g, '').slice(0, 4);
        if (i.value.length < 4) return;
        if (i.value === CODE) { frei = true; const t = nachCode; nachCode = null; t(); zeichnen(); return; }
        i.value = ''; i.classList.remove('falsch'); void i.offsetWidth; i.classList.add('falsch');
      };
      setTimeout(() => i.focus(), 30);
      return;
    }

    const kop = box.querySelector('[data-t="kopieren"]');
    kop.onclick = async () => {
      try { await navigator.clipboard.writeText(url); }
      catch { const t = document.createElement('textarea'); t.value = url; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch { /* egal */ } t.remove(); }
      kop.innerHTML = `${IK.ok}<span>Kopiert</span>`; kop.classList.add('fertig');
      clearTimeout(kop.t); kop.t = setTimeout(() => { if (kop.isConnected) { kop.innerHTML = `${IK.kopie}<span>Link kopieren</span>`; kop.classList.remove('fertig'); } }, 1600);
    };
    const s = box.querySelector('[data-t="senden"]');
    if (s) s.onclick = () => navigator.share({ title: wahl === 'fach' ? NAMEN[f] : 'Lernplattform', url }).catch(() => {});
    qrLib().then(() => { const q = box.querySelector('.lpt-qr'); if (q && link() === url) q.innerHTML = typeof qrcode === 'function' ? qrSvg(url) : ''; });
  }

  /* Ein einzelnes Werkzeug teilen (z. B. Arbeitsblatt-Tool): gleiche Optik, Wahl zwischen Varianten, QR-Code, Kopieren, Senden.
     wahl: [{ id, titel, klein, icon }] · link(id) → Promise<URL> · Der Link öffnet nur dieses Werkzeug, auch auf gesperrten Geräten. */
  const QR_MAX = 1800; // länger: Link geht, der QR-Code wäre zu dicht zum Scannen
  function werkzeug(opt) {
    css(); schliessen();
    let id = opt.start || opt.wahl[0].id, url = '', lauf = 0;
    ov = document.createElement('div'); ov.className = 'lpt-ov';
    if (opt.akzent) ov.style.setProperty('--lpt-a', opt.akzent);
    if (opt.akzentText) ov.style.setProperty('--lpt-at', opt.akzentText);
    if (opt.flaeche) ov.style.setProperty('--lpt-f', opt.flaeche);
    ov.innerHTML = `<div class="lpt-box" role="dialog" aria-label="Teilen"><div class="lpt-kopf"><h2>${esc(opt.titel || 'Teilen')}</h2><button class="lpt-zu" data-t="zu" aria-label="Schließen">${IK.zu}</button></div>
      <div class="lpt-wahl">${opt.wahl.map((w) => `<button data-w="${esc(w.id)}">${w.icon ? `<span class="lpt-ik">${w.icon}</span>` : ''}<b>${esc(w.titel)}</b><small>${esc(w.klein || '')}</small></button>`).join('')}</div>
      <div class="lpt-teilen"><button class="lpt-qr" data-t="gross" aria-label="QR-Code groß zeigen" title="Groß zeigen"></button><div class="lpt-rechts"><div class="lpt-url"></div>
        <div class="lpt-knoepfe"><button class="lpt-k lpt-p" data-t="kopieren">${IK.kopie}<span>Link kopieren</span></button>${navigator.share ? `<button class="lpt-k" data-t="senden">${IK.senden}<span>Senden</span></button>` : ''}</div></div></div></div>`;
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) schliessen(); });
    addEventListener('keydown', taste, true);
    document.body.append(ov);
    const box = ov.querySelector('.lpt-box'), qr = box.querySelector('.lpt-qr'), zeile = box.querySelector('.lpt-url');
    const knoepfe = () => box.querySelectorAll('[data-t="kopieren"], [data-t="senden"]');
    async function neu() {
      const meins = ++lauf; url = '';
      box.querySelectorAll('[data-w]').forEach((b) => b.classList.toggle('an', b.dataset.w === id));
      knoepfe().forEach((b) => { b.disabled = true; }); qr.innerHTML = ''; qr.classList.remove('lang'); zeile.textContent = '';
      let u; try { u = await opt.link(id); } catch { u = ''; }
      if (meins !== lauf || !u) return;
      await qrLib(); if (meins !== lauf) return;
      url = u; knoepfe().forEach((b) => { b.disabled = false; });
      zeile.textContent = u.replace(/^https?:\/\//, '').replace(/(#\/[^/]+\/teilen\/).{12,}$/, '$1…'); zeile.title = u;
      if (u.length <= QR_MAX && typeof qrcode === 'function') qr.innerHTML = qrSvg(u);
      else { qr.classList.add('lang'); qr.innerHTML = `<span>Zu groß für einen QR-Code – Link schicken</span>`; }
    }
    box.addEventListener('click', async (e) => {
      const w = e.target.closest('[data-w]'); if (w) { if (w.dataset.w !== id) { id = w.dataset.w; neu(); } return; }
      const t = e.target.closest('[data-t]')?.dataset.t;
      if (t === 'zu') { schliessen(); return; }
      if (t === 'gross') { if (qr.querySelector('svg')) ov.classList.toggle('gross'); return; } // groß, damit eine ganze Klasse ihn von der Tafel scannen kann
      if (!url) return;
      if (t === 'kopieren') {
        const kop = e.target.closest('[data-t]');
        try { await navigator.clipboard.writeText(url); }
        catch { const ta = document.createElement('textarea'); ta.value = url; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch { /* egal */ } ta.remove(); }
        kop.innerHTML = `${IK.ok}<span>Kopiert</span>`; kop.classList.add('fertig');
        clearTimeout(kop.t); kop.t = setTimeout(() => { if (kop.isConnected) { kop.innerHTML = `${IK.kopie}<span>Link kopieren</span>`; kop.classList.remove('fertig'); } }, 1600);
      }
      if (t === 'senden') navigator.share({ title: opt.titelSenden || opt.titel || 'Teilen', url }).catch(() => {});
    });
    neu();
  }

  window.LernplattformTeilen = { oeffnen, werkzeug, schliessen, sperre };
})();
