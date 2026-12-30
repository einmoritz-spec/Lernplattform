// Fach-Auswahl der Lernplattform: kleiner Pfeil neben dem Logo, öffnet die Liste der Fächer.
// Einbinden: <script src="../gemeinsam/fachwahl.js" data-fach="mathe" defer></script>
// Das Logo-Element im Kopf trägt das Attribut data-fachwahl.
// Freigabe: Ein geteilter Link mit ?nur=<fach> gibt dieses Gerät nur für ein Fach frei (localStorage „lernplattform:nur“).
// Andere Fächer leiten dann auf dieses Fach um, der Pfeil zum Fachwechsel fehlt. Aufheben nur im Teilen-Dialog mit Code.
(() => {
  const FAECHER = [
    { id: 'mathe', name: 'Mathe', logo: `<svg viewBox="0 0 32 32" style="stroke:none"><rect width="32" height="32" rx="9" fill="#0f172a"/><path d="M6.00 24.00C6.65 18.03 7.29 14.60 7.94 12.67C8.47 11.06 9.01 10.50 9.55 10.50C10.41 10.50 11.27 11.91 12.13 13.31C13.42 15.42 14.71 17.36 16.00 17.36C17.29 17.36 18.58 15.42 19.87 13.31C20.73 11.91 21.59 10.50 22.45 10.50C22.99 10.50 23.53 11.06 24.06 12.67C24.71 14.60 25.35 18.03 26.00 24.00" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="17.36" r="2.2" fill="#38bdf8"/></svg>` },
    { id: 'englisch', name: 'Englisch', logo: `<svg viewBox="0 0 64 64" style="stroke:none"><path d="M10 6h44a6 6 0 0 1 6 6v30a6 6 0 0 1-6 6H26l-12 10V48h-4a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#e8493a"/><text x="32" y="36" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="24" fill="#fff">EN</text></svg>` },
    { id: 'physik', name: 'Physik', logo: `<svg viewBox="0 0 32 32" style="stroke:none"><rect width="32" height="32" rx="9" fill="#4f46e5"/><g fill="none" stroke="#fff" stroke-width="2"><ellipse cx="16" cy="16" rx="11" ry="4.6" transform="rotate(35 16 16)"/><ellipse cx="16" cy="16" rx="11" ry="4.6" transform="rotate(-35 16 16)"/></g><circle cx="16" cy="16" r="2.6" fill="#fde047"/></svg>` },
    { id: 'biologie', name: 'Biologie', logo: `<svg viewBox="0 0 32 32" style="stroke:none"><rect width="32" height="32" rx="9" fill="#15803d"/><path d="M25.5 6.5C14 6 6.5 10.5 6.5 18c0 4.2 3 7 7 7C21.5 25 26 17.5 25.5 6.5z" fill="#fff"/><path d="M6 27.5C9 21 13.5 16.5 19.5 13" fill="none" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/></svg>` },
    { id: 'chemie', name: 'Chemie', logo: `<svg viewBox="0 0 32 32" style="stroke:none"><rect width="32" height="32" rx="9" fill="#c2410c"/><path d="M13 6.5v6.800L7.2 23a2.2 2.2 0 0 0 1.9 3.300h13.800a2.2 2.2 0 0 0 1.9-3.300L19 13.300V6.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M11.2 6h9.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M11 20h10l2.3 3.900H8.700z" fill="#fde047"/></svg>` },
    { id: 'grundschule', name: 'Grundschule', logo: `<svg viewBox="0 0 32 32" style="stroke:none"><rect width="32" height="32" rx="9" fill="#2d6cdf"/><g transform="rotate(45 16 16)"><rect x="13" y="5" width="6" height="16" rx="1" fill="#fff"/><rect x="13" y="5" width="6" height="3.2" rx="1" fill="#f6c445"/><path d="M13 21h6l-3 5.5z" fill="#fff"/><path d="M15 24.2h2l-1 1.9z" fill="#0f172a"/></g></svg>` },
  ].filter((x) => !x.bald || x.id === document.currentScript?.dataset.fach); // bald: noch nicht fertig, fehlt in der Liste
  const skript = document.currentScript;
  const fach = skript?.dataset.fach;
  const SPERRE = 'lernplattform:nur';
  const istFach = (f) => FAECHER.some((x) => x.id === f);
  const sperre = () => { try { const f = localStorage.getItem(SPERRE) || ''; return istFach(f) ? f : ''; } catch { return ''; } };

  // Freigabe-Link: Fach merken und ?nur= aus der Adresse nehmen
  const q = new URLSearchParams(location.search);
  if (q.has('nur')) {
    const n = q.get('nur');
    if (istFach(n)) try { localStorage.setItem(SPERRE, n); } catch { /* privat */ }
    q.delete('nur');
    const rest = q.toString();
    history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
  }
  // Einzelwerkzeuge: Links, die nur ein Werkzeug oder eine geteilte Ansicht öffnen (Tafeltool, Arbeitsblatt-Tool,
  // geteiltes Blatt, Lernstand, Text zum Korrigieren …). Sie öffnen auch auf Geräten, die für ein anderes Fach gesperrt sind.
  // Wer so hereinkommt, bleibt im Werkzeug: jeder andere Weg in dieses Fach führt wieder zum freigegebenen Fach.
  // Neues einzeln teilbares Werkzeug → hier eintragen.
  const EINZEL = {
    grundschule: (h) => q.has('tafel') || q.has('arbeitsblatt') || q.has('planung') || /^#\/arbeitsblatt\/teilen\//.test(h) || (() => { try { return sessionStorage.getItem('gsp.nurArbeitsblatt') === '1'; } catch { return false; } })(),
    mathe: (h) => /^#\/stand\//.test(h),
    englisch: (h) => /^#\/(korrektur|rueckmeldung)\//.test(h),
  };
  const einzeltool = () => !!EINZEL[fach]?.(location.hash);
  // Gesperrt auf ein anderes Fach: dorthin
  const nur = sperre();
  if (nur && fach && nur !== fach && !einzeltool()) {
    document.documentElement.style.visibility = 'hidden';
    location.replace('../' + nur + '/');
    return;
  }
  addEventListener('hashchange', () => { const n = sperre(); if (n && n !== fach && !einzeltool()) location.replace('../' + n + '/'); });
  if (!einzeltool()) try { localStorage.setItem('lernplattform:fach', fach); } catch { /* privat */ }
  // Als App installieren: Im HTML stehen Manifest, Symbol und Name der ganzen Lernplattform. Ist das Gerät nur für ein Fach frei
  // oder kennt es nur ein geteiltes Einzelwerkzeug, gelten die des Fachs (data-nur-fach).
  const eigenesGeraet = () => { try { return !!localStorage.getItem('lernplattform:fach'); } catch { return false; } };
  const appAngaben = () => {
    const nurFach = !!sperre() || (einzeltool() && !eigenesGeraet());
    document.head.querySelectorAll('[data-nur-fach]').forEach((el) => {
      const feld = el.tagName === 'META' ? 'content' : 'href';
      el.dataset.ganz ??= el.getAttribute(feld);
      const wert = nurFach ? el.dataset.nurFach : el.dataset.ganz;
      if (el.getAttribute(feld) !== wert) el.setAttribute(feld, wert);
    });
  };
  appAngaben();
  addEventListener('lernplattform-sperre', appAngaben);
  addEventListener('storage', (e) => { if (e.key === SPERRE) appAngaben(); });
  // Adresse dieses Fachs für geteilte Links: online die eigene, in der Windows-App (app://) und aus Dateien die Website –
  // sonst zeigen Link und QR-Code auf eine Adresse, die nur auf diesem Rechner geht.
  const PAGES = 'https://einmoritz-spec.github.io/Lernplattform/';
  const adresse = () => /^https?:$/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, '') : PAGES + fach + '/';
  window.LernplattformFachwahl = { fach, faecher: FAECHER, sperre, einzeltool, adresse };

  const los = () => {
    const logo = document.querySelector('[data-fachwahl]');
    if (!logo) return;
    logo.classList.add('fw-marke');

    const huelle = document.createElement('div');
    huelle.className = 'fw-wahl';
    logo.replaceWith(huelle);
    huelle.append(logo);
    const knopf = document.createElement('button');
    knopf.className = 'fw-knopf';
    knopf.type = 'button';
    knopf.setAttribute('aria-label', 'Fach wechseln');
    knopf.setAttribute('aria-haspopup', 'true');
    knopf.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg>';
    huelle.append(knopf);
    const pfeil = () => { knopf.hidden = !!sperre(); };
    pfeil();
    addEventListener('lernplattform-sperre', () => { pfeil(); zu(); });
    addEventListener('storage', (e) => { if (e.key === SPERRE) { if (sperre() && sperre() !== fach && !einzeltool()) location.replace('../' + sperre() + '/'); else pfeil(); } });

    const menue = document.createElement('nav');
    menue.className = 'fw-menue';
    menue.hidden = true;
    menue.innerHTML = FAECHER.map((x) => `<a href="../${x.id}/"${x.id === fach ? ' class="aktiv" aria-current="page"' : ''}>${x.logo}<span>${x.name}</span></a>`).join('');
    document.body.append(menue);
    // Fachwechsel ersetzt die Seite: Zurück im neuen Fach führt zu dessen Startseite und schließt dann die App
    menue.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.classList.contains('aktiv')) return;
      e.preventDefault();
      if (window.LP_ZURUECK) LP_ZURUECK.wechseln(a.href); else location.replace(a.href);
    });

    const zu = () => { menue.hidden = true; knopf.classList.remove('offen'); };
    knopf.addEventListener('click', (e) => {
      e.stopPropagation();
      if (sperre()) return;
      if (!menue.hidden) { zu(); return; }
      const r = huelle.getBoundingClientRect();
      menue.style.left = `${Math.max(8, r.left)}px`;
      menue.style.top = `${r.bottom + 6}px`;
      menue.hidden = false; knopf.classList.add('offen');
    });
    menue.addEventListener('click', (e) => { if (e.target.closest('a.aktiv')) { e.preventDefault(); zu(); } });
    document.addEventListener('pointerdown', (e) => { if (!menue.hidden && !e.target.closest('.fw-menue, .fw-knopf')) zu(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menue.hidden) { e.stopImmediatePropagation(); zu(); } }, true);
    addEventListener('resize', zu);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
