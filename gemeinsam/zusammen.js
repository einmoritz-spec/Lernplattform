// Datenschutznetz gegen Datenverlust – muss vor sync.js und den App-Skripten geladen werden.
//   Zusammen.mischen   – 3-Wege-Mischen zweier Stände (Sync, zwei offene Fenster): Listen mit id werden Eintrag für Eintrag
//                        zusammengeführt, Objekte Feld für Feld. Stunden, Einheiten und Zettel bleiben als Ganzes (ATOM);
//                        wurden sie auf beiden Seiten geändert, gilt die neuere Fassung, die andere meldet „verlierer“.
//   Zusammen.ablage    – Speicher eines Werkzeugs (localStorage): schreibt nie blind über Änderungen eines anderen Fensters.
//   Zusammen.basis     – der zuletzt gemeinsame Stand für den Sync (eigene IndexedDB, bleibt auf dem Gerät).
//   Speicherwache      – schlägt Speichern fehl (Speicher voll …), erscheint ein Hinweis; es wird von selbst erneut versucht.
(() => {
  'use strict';
  const PRAEFIXE = ['gsp.', 'mathe:', 'lae.', 'physik:', 'biologie:', 'chemie:', 'lernplattform:'];
  const S = Storage.prototype, setRoh = S.setItem;

  /* ---------- Mischen ---------- */
  const ATOM = { 'gsp.planungen': 'stunde', 'gsp.einheiten': 'einheit', 'gsp.zettel': 'zettel', 'lernplattform:zettelFest': 'zettel' };
  const MENGEN = new Set(['ids', 'gezogen', 'stunden']); // Felder mit Listen aus ids: Reihenfolge zweitrangig, Einträge zählen
  const txt = (v) => JSON.stringify(v);
  const gleich = (a, b) => a === b || txt(a) === txt(b);
  const istObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const mitId = (a) => a.every((x) => istObj(x) && x.id != null) && new Set(a.map((x) => x.id)).size === a.length;
  const texte = (a) => a.every((x) => typeof x === 'string') && new Set(a).size === a.length;

  /* Reihenfolge: die der Seite, die umsortiert hat (sonst lokal); neue Einträge der anderen Seite hinter ihren Vorgänger */
  function reihenfolge(l, f, b, bleibt) {
    const gem = (a, c) => a.filter((x) => c.includes(x));
    const lWieB = gleich(gem(l, b), gem(b, l)), [vorn, hinten] = lWieB && b.length ? [f, l] : [l, f];
    const erg = vorn.filter((x) => bleibt.has(x));
    hinten.forEach((x, i) => {
      if (!bleibt.has(x) || erg.includes(x)) return;
      let p = -1; for (let j = i - 1; j >= 0 && p < 0; j--) p = erg.indexOf(hinten[j]);
      erg.splice(i === 0 ? 0 : p < 0 ? erg.length : p + 1, 0, x);
    });
    return erg;
  }

  // o: { vor: 'lokal' | 'fern', atom: Art der Einträge oder '', verlierer(art, eintrag) }
  function mischen(l, f, b, o = {}, feld = '', oben = true) {
    if (gleich(l, f)) return l;
    if (gleich(l, b)) return f;
    if (gleich(f, b)) return l;
    if (l === undefined) return f; // hier gelöscht, dort geändert: behalten
    if (f === undefined) return l;
    if (Array.isArray(l) && Array.isArray(f)) {
      const bb = Array.isArray(b) ? b : [];
      if (mitId(l) && mitId(f) && mitId(bb)) {
        const m = (a) => new Map(a.map((x) => [x.id, x])), L = m(l), F = m(f), B = m(bb), erg = new Map();
        for (const id of new Set([...L.keys(), ...F.keys()])) {
          const v = oben && o.atom ? ganz(L.get(id), F.get(id), B.get(id), o) : mischen(L.get(id), F.get(id), B.get(id), o, '', false);
          if (v !== undefined) erg.set(id, v);
        }
        return reihenfolge([...L.keys()], [...F.keys()], [...B.keys()], erg).map((id) => erg.get(id));
      }
      if ((oben || MENGEN.has(feld)) && texte(l) && texte(f) && texte(bb)) {
        const bleibt = new Set([...l, ...f].filter((x) => bb.includes(x) ? l.includes(x) && f.includes(x) : true));
        return reihenfolge(l, f, bb, bleibt);
      }
    } else if (istObj(l) && istObj(f)) {
      const bb = istObj(b) ? b : {}, erg = {};
      for (const k of new Set([...Object.keys(l), ...Object.keys(f)])) {
        const v = mischen(l[k], f[k], bb[k], o, k, false); if (v !== undefined) erg[k] = v;
      }
      return erg;
    }
    return o.vor === 'fern' ? f : l;
  }
  /* ein Eintrag als Ganzes: bei Änderungen auf beiden Seiten gilt der neuere */
  function ganz(l, f, b, o) {
    if (gleich(l, f)) return l;
    if (gleich(l, b)) return f;
    if (gleich(f, b)) return l;
    if (l === undefined) return f;
    if (f === undefined) return l;
    const tl = +l.geaendert || 0, tf = +f.geaendert || 0, fern = tl === tf ? o.vor === 'fern' : tf > tl;
    const [g, v] = fern ? [f, l] : [l, f];
    if (gleich({ ...g, geaendert: 0 }, { ...v, geaendert: 0 })) return g;
    const erg = Array.isArray(l.stunden) && Array.isArray(f.stunden) ? { ...g, stunden: mischen(l.stunden, f.stunden, b?.stunden, {}, 'stunden', false) } : g;
    o.verlierer?.(o.atom, v);
    return erg;
  }
  /* zwei gespeicherte Texte (JSON) eines Schlüssels */
  function mischenText(key, l, f, b, o = {}) {
    if (l === f || f === b) return l;
    if (l === b) return f;
    let L, F, B; try { L = JSON.parse(l); F = JSON.parse(f); } catch { return l === undefined ? f : f === undefined ? l : o.vor === 'fern' ? f : l; }
    try { B = b == null ? undefined : JSON.parse(b); } catch { B = undefined; }
    const v = mischen(L, F, B, { ...o, atom: ATOM[key] || '' });
    return gleich(v, L) ? l : gleich(v, F) ? f : txt(v);
  }

  /* neuen Stand in vorhandene Objekte eintragen – offene Editoren behalten ihre Verweise */
  function einarbeiten(ziel, neu) {
    if (Array.isArray(ziel) && Array.isArray(neu)) {
      const alt = new Map(ziel.filter((x) => istObj(x) && x.id != null).map((x) => [x.id, x]));
      ziel.splice(0, ziel.length, ...neu.map((n) => (istObj(n) && alt.has(n.id) ? einarbeiten(alt.get(n.id), n) : n)));
    } else if (istObj(ziel) && istObj(neu)) {
      for (const k of Object.keys(ziel)) if (!(k in neu)) delete ziel[k];
      for (const [k, v] of Object.entries(neu)) ziel[k] = (istObj(ziel[k]) && istObj(v)) || (Array.isArray(ziel[k]) && Array.isArray(v)) ? einarbeiten(ziel[k], v) : v;
    }
    return ziel;
  }

  /* ---------- Ablage eines Werkzeugs ---------- */
  const ablagen = new Map();
  const geprueft = (key, t) => window.LPPruefen?.text(key, t) ?? t; // Daten von außen (gemeinsam/pruefen.js)
  const lies = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const schreibe = (key, t) => { try { localStorage.setItem(key, t); return true; } catch { return false; } }; // Fehler meldet die Speicherwache
  // holen(): das lebende Objekt; neu(): nach Änderungen von außen (anderes Fenster, Papierkorb);
  // setzen(wert): nur nötig, wenn holen() eine Kopie liefert
  function ablage(key, holen, neu, setzen) {
    let mein = txt(holen()), roh = lies(key);
    const merken = () => { mein = txt(holen()); roh = lies(key); };
    const uebernehmen = (t) => { try { const e = einarbeiten(holen(), JSON.parse(geprueft(key, t))); setzen?.(e); } catch { return; } merken(); neu?.(); };
    const a = {
      sichern() {
        const jetzt = txt(holen()), da = lies(key);
        if (jetzt === mein) { if (da !== roh && da != null) uebernehmen(da); return; } // hier nichts geändert → nie zurückschreiben
        if (da === roh || da == null) { if (schreibe(key, jetzt)) merken(); return; }
        const erg = mischenText(key, jetzt, da, mein, { vor: 'lokal', verlierer: (art, e) => window.Papierkorb?.fassung(art, e) });
        if (!schreibe(key, erg)) return;
        if (erg !== jetzt) uebernehmen(erg); else merken();
      },
      abgleichen() { a.sichern(); },
      jetzt: () => txt(holen()),
    };
    ablagen.set(key, a);
    return a;
  }
  addEventListener('storage', (e) => { if (e.key && e.newValue != null) ablagen.get(e.key)?.abgleichen(); });
  /* von außen ändern (Papierkorb): erst alles Offene sichern, dann schreiben, dann den Werkzeugen melden */
  function aendern(key, leer, fn) {
    ablagen.get(key)?.sichern();
    let d; try { d = JSON.parse(lies(key)); } catch { d = null; }
    const ok = schreibe(key, geprueft(key, txt(fn(d ?? leer))));
    ablagen.get(key)?.abgleichen();
    return ok;
  }
  const alleSichern = () => ablagen.forEach((a) => a.sichern());

  /* ---------- Gemeinsamer Stand für den Sync ---------- */
  const BDB = 'lernplattform-sync';
  const bdb = () => new Promise((ok, fehl) => { const r = indexedDB.open(BDB, 1); r.onupgradeneeded = () => r.result.createObjectStore('basis'); r.onsuccess = () => ok(r.result); r.onerror = () => fehl(r.error); });
  const mitBasis = async (modus, fn) => { const d = await bdb(); try { return await new Promise((ok, fehl) => { const t = d.transaction('basis', modus), r = fn(t.objectStore('basis')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => fehl(t.error); }); } finally { d.close(); } };
  const basis = {
    lesen: () => mitBasis('readonly', (s) => s.get('ls')).catch(() => null),
    schreiben: (items) => mitBasis('readwrite', (s) => s.put(items, 'ls')).catch(() => {}),
    leeren: () => mitBasis('readwrite', (s) => s.clear()).catch(() => {}),
  };

  /* ---------- Speicherwache ---------- */
  const offen = new Map(); // was noch nicht gespeichert werden konnte: Name → erneut versuchen
  const werte = new Map(); // localStorage ohne Ablage: der Wert, der nicht mehr hineinpasste
  /* Stand im Arbeitsspeicher, der nicht gespeichert werden konnte (für die Sicherungsdatei) */
  const ungespeichert = () => Object.fromEntries([...offen.keys()].filter((n) => n.startsWith('ls:')).map((n) => { const k = n.slice(3), a = ablagen.get(k); return [k, a ? a.jetzt() : werte.get(k)]; }).filter(([, v]) => v != null));
  let tafel = null, uhr = 0;
  const CSS = `.spw{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2500;display:flex;align-items:center;gap:10px;width:max-content;max-width:calc(100vw - 20px);box-sizing:border-box;min-height:46px;padding:7px 8px 7px 16px;border-radius:16px;background:#b3261e;color:#fff;font-size:14px;line-height:1.3;font-weight:600;box-shadow:0 10px 32px rgba(0,0,0,.28)}
.spw svg{width:19px;height:19px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.spw button{font:inherit;height:34px;padding:0 13px;border:0;border-radius:11px;background:#fff;color:#8c1d18;cursor:pointer;white-space:nowrap}
@media print{.spw{display:none}}`;
  function zeigen() {
    if (tafel || !document.body) return;
    if (!document.getElementById('spw-css')) { const s = document.createElement('style'); s.id = 'spw-css'; s.textContent = CSS; document.head.append(s); }
    tafel = document.createElement('div'); tafel.className = 'spw'; tafel.setAttribute('role', 'alert');
    tafel.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 4 2.8 20h18.4z"/><path d="M12 10v4.5M12 17.3v.2"/></svg><span>Nicht gespeichert – Speicher voll?</span><button type="button">Als Datei sichern</button>';
    tafel.querySelector('button').onclick = () => window.LernplattformSicherung?.oeffnen({ akzent: 'var(--akzent)', flaeche: 'var(--flaeche)' });
    document.body.append(tafel);
  }
  function fehler(name, nochmal) {
    offen.set(name, nochmal); zeigen();
    clearTimeout(uhr); uhr = setTimeout(versuchen, 10000);
  }
  function ok(name) { if (offen.delete(name) && !offen.size) { clearTimeout(uhr); tafel?.remove(); tafel = null; } }
  async function versuchen() {
    for (const [name, fn] of [...offen]) { try { if (await fn()) ok(name); } catch { /* bleibt offen */ } }
    if (offen.size) { clearTimeout(uhr); uhr = setTimeout(versuchen, 10000); }
  }
  const zaehlt = (k) => typeof k === 'string' && PRAEFIXE.some((p) => k.startsWith(p));
  S.setItem = function (k, v) {
    if (this !== window.localStorage || !zaehlt(k)) return setRoh.call(this, k, v);
    try { setRoh.call(this, k, v); ok('ls:' + k); } catch (x) {
      const vorher = lies(k), a = ablagen.get(k);
      werte.set(k, String(v));
      fehler('ls:' + k, () => {
        if (a) { a.sichern(); return !offen.has('ls:' + k); } // schreibt den jetzigen Stand (und meldet sich selbst ab)
        if (lies(k) !== vorher) return true;                   // inzwischen neu geschrieben
        try { setRoh.call(localStorage, k, v); return true; } catch { return false; }
      });
      throw x;
    }
  };
  /* Browser bitten, die Daten nicht von selbst zu löschen (Chrome, Samsung, Safari: ohne Rückfrage) */
  if (!/firefox/i.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {});

  window.Zusammen = { setRoh: (k, v) => setRoh.call(localStorage, k, v), mischen, mischenText, einarbeiten, ablage, aendern, alleSichern, basis, ATOM, BDB, ungespeichert };
  window.Speicherwache = { fehler, ok, versuchen, offen: () => [...offen.keys()] };
})();
