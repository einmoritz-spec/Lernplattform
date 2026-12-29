// Eingangsprüfung für Daten, die nicht hier entstanden sind: Teilen-Links, geladene Dateien, Sicherungen, Geräteabgleich.
// Muss vor zusammen.js geladen werden. Eigene Texte bleiben, wie sie sind; geprüft werden Kennungen, Zahlen, Farben und Adressen.
//   LPPruefen.wert(schluessel, wert)  – geprüfte Kopie des Inhalts eines Speicher-Schlüssels (Aufbau: SCHEMA)
//   LPPruefen.text(schluessel, json)  – dasselbe für den gespeicherten Text (unverändert, wenn nichts zu tun ist)
//   LPPruefen.blatt(d)                – Arbeitsblatt (Aufbau, Kennungen, Maße); wirft, wenn es keines ist
//   LPPruefen.inhalt(v)             – einzelner Teil eines Blatts, z. B. eine Formatdatei
//   LPPruefen.svg(s)                  – gezeichnetes Blatt: nur bekannte Zeichen-Elemente
//   LPPruefen.sicherung(d)            – ganze Sicherungsdatei
// Kommt ein Feld dazu, in dem Freitext steht, gehört es in TEXT; neue Zahlenfelder in ZAHL.
(() => {
  'use strict';
  const istObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const ERSATZ = { '"': '”', "'": '’', '<': '‹', '>': '›', '`': '’' };
  const zahm = (s) => s.replace(/["'<>`]/g, (c) => ERSATZ[c]);
  /* sieht ein Text nach Auszeichnung statt nach Text aus? („3 < 5“ und „"Hallo"“ nicht) */
  const AUSZEICHNUNG = /<[/!?]?[a-z!?][^\s<>]*[\s>/]|\bon[a-z]{3,}\s*=|["']\s*>/i;
  const lose = (s) => (AUSZEICHNUNG.test(s) ? zahm(s) : s);
  // eslint-disable-next-line no-control-regex
  const nackt = (s) => s.replace(/[\u0000-\u0020\u007f-\u009f\u200b-\u200f\u2028\u2029\ufeff]/g, '').toLowerCase();
  /* Adressen: alles außer ausführbaren (Bilder als data: sind erlaubt) */
  function adresse(s) {
    if (typeof s !== 'string') return '';
    const n = nackt(s), art = /^([a-z][a-z0-9+.-]*):/.exec(n)?.[1];
    if (n.startsWith('data:image/')) return s;
    return art === 'data' || /script$/.test(art || '') ? '' : s.replace(/["<>`]/g, (c) => encodeURIComponent(c));
  }
  const farbe = (s) => (/^(#[0-9a-f]{3,8}|[a-z-]{1,30}|(rgb|hsl)a?\([\d\s.,%/]+\)|var\(--[\w-]+\))$/i.test(s) ? s : '');
  const GEFAEHRLICH = new Set(['__proto__', 'constructor', 'prototype']);

  /* Freitext: wird überall maskiert angezeigt und bleibt Zeichen für Zeichen erhalten */
  const TEXT = new Set(['titel', 'name', 'text', 't', 'lehrer', 'kinder', 'ort', 'kommentar', 'kommentarAp', 'material', 'notizen', 'notiz', 'sachanalyse', 'lernvoraussetzungen',
    'ziele', 'grobziel', 'grobziel2', 'kinderziel', 'phase', 'auftrag', 'methoden', 'zeitraum', 'leitidee', 'koepfe', 'kal', 'sachTeile', 'heute', 'ich', 'erT', 'kb', 'pk', 'amk', 'v', 'r', 'd']);
  /* ganze Bereiche aus Freitext */
  const TEXTBAUM = new Set(['werte', 'dida', 'blick', 'teile', 'diff', 'termine']);
  /* Kennungen und Auswahlwerte: landen in Attributen und Klassen (alles Übrige, was weder hier noch in TEXT steht, wird nur bei Auszeichnung geändert) */
  const KENNUNG = ['id', 'ids', 'typ', 'art', 'fach', 'thema', 'klasse', 'kl', 'einheit', 'stunden', 'soz', 'tz', 'jg', 'stufe', 'beginn', 'datum', 'vorlage', 'woche'];
  const KENNUNG_KLASSE = ['aktiv', 'a', 'b', 'g', 'gr', 'gruppen', 'tafel', 'felder', 'raster', 'zeiten', 'plan', 'fest', 'wer', 'gezogen', 'verlauf', 'von', 'bis', 'werkzeug', 's', 'w'];
  const ZAHL = { dauer: [0, 1440], min: [0, 1440], tage: [0, 400], std: [0, 30], rot: [-360, 360], x: [-1e5, 1e5], y: [-1e5, 1e5], h: [-1e5, 1e5], wochen: [0, 60], geaendert: [0, 1e14], at: [0, 1e14] };
  const ADRESSE = new Set(['src', 'link', 'href', 'url', 'bild', 'ref', 'h_']);
  const FARBE = new Set(['farbe', 'ton']);
  const LISTEN = new Set(['ziele', 'phasen', 'medien', 'methoden', 'soz', 'karten', 'vorher', 'stunden', 'zieleMeta', 'klassen', 'plaene', 'tische', 'spalten', 'regeln', 'teams', 'gruppen', 'gezogen', 'koepfe', 'felder']);

  function zahl(v, [lo, hi]) {
    if (v == null || v === '' || typeof v === 'boolean') return v;
    if (typeof v === 'object') return v; // z. B. „tage“ als Verzeichnis nach Datum
    if (typeof v === 'number') return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : 0;
    return /^\s*-?\d+([.,]\d+)?\s*$/.test(v) ? v : Math.max(lo, Math.min(hi, parseFloat(v) || 0));
  }
  function rein(v, feld, o, tief = 0) {
    if (tief > 60) return null;
    if (typeof v === 'string') {
      if (o.text.has(feld)) return v;
      if (o.adresse.has(feld)) return adresse(v);
      if (o.farbe.has(feld)) return farbe(v);
      if (o.zahl[feld]) return zahl(v, o.zahl[feld]);
      return o.kennung.has(feld) ? zahm(v) : lose(v);
    }
    if (typeof v === 'number') return o.zahl[feld] && !o.text.has(feld) ? zahl(v, o.zahl[feld]) : v;
    if (Array.isArray(v)) return v.map((x) => rein(x, feld, o, tief + 1));
    if (!istObj(v)) return v ?? null;
    if (Object.getPrototypeOf(v) !== Object.prototype) return v; // Blob, Datum …
    const erg = {}, baum = o.baum.has(feld);
    for (const [k0, w] of Object.entries(v)) {
      if (GEFAEHRLICH.has(k0)) continue;
      const k = zahm(k0), unter = baum && !istObj(w) && !Array.isArray(w) ? 't' : baum ? feld : istObj(v) && /^(\d|[^a-z])/i.test(k0) ? feld : k;
      if (o.listen && LISTEN.has(k) && w != null && !Array.isArray(w) && !istObj(w) && !o.text.has(k)) { erg[k] = []; continue; }
      erg[k] = rein(w, unter, o, tief + 1);
    }
    return erg;
  }
  const regel = (extra = {}) => ({
    listen: true,
    text: new Set([...TEXT, ...(extra.text || [])].filter((k) => !extra.keinText?.includes(k))), kennung: new Set(extra.nurKennung || [...KENNUNG, ...(extra.kennung || [])]),
    baum: extra.baum ? new Set(extra.baum) : TEXTBAUM, zahl: { ...ZAHL, ...(extra.zahl || {}) }, adresse: ADRESSE, farbe: FARBE,
  });
  const PLANUNG = regel(), KLASSEN = regel({ kennung: KENNUNG_KLASSE, keinText: ['v', 'r', 'd', 'kinder', 't', 'heute'], baum: [] }), ZETTEL = regel({ nurKennung: ['id'], zahl: { c: [0, 20], w: [0, 5000] } });
  const SCHEMA = {
    'gsp.planungen': PLANUNG, 'gsp.einheiten': PLANUNG, 'gsp.planung.klassen': KLASSEN, 'gsp.klassenwerkzeuge': KLASSEN, 'gsp.jahresplaene': PLANUNG,
    'gsp.start': KLASSEN, 'gsp.tafel.bilder': KLASSEN, 'gsp.tafelstift': KLASSEN, 'gsp.merk': KLASSEN, 'gsp.gcal': KLASSEN, 'gsp.ref': PLANUNG,
    'gsp.zettel': ZETTEL, 'lernplattform:zettelFest': ZETTEL, 'mathe:zettel': ZETTEL, 'lae.zettel': ZETTEL, 'physik:zettel': ZETTEL, 'biologie:zettel': ZETTEL, 'chemie:zettel': ZETTEL,
  };
  const wert = (key, v) => (SCHEMA[key] ? rein(v, '', SCHEMA[key]) : v);
  /* nichts Auffälliges im Text: gar nicht erst zerlegen */
  const AUFFAELLIG = /[<>'`]|\\"|\\u00|[a-z][a-z0-9+.-]*:(?!\/\/)[^"\d\s,[{]/i;
  function text(key, t) {
    if (!SCHEMA[key] || typeof t !== 'string' || !AUFFAELLIG.test(t)) return t;
    let v; try { v = JSON.parse(t); } catch { return t; }
    const neu = JSON.stringify(wert(key, v));
    return neu === JSON.stringify(v) ? t : neu;
  }

  /* ---------- Arbeitsblätter ---------- */
  const uid = () => Math.random().toString(36).slice(2, 10);
  const KEN = /^[\w-]{1,80}$/;
  const grenze = (o, k, lo, hi) => { if (o[k] == null || o[k] === '') return; const n = +o[k]; if (!Number.isFinite(n)) delete o[k]; else if (n < lo || n > hi || typeof o[k] !== 'number') o[k] = Math.max(lo, Math.min(hi, n)); };
  const BLATT = { ...regel(), listen: false, text: new Set(), kennung: new Set(['id', 'typ']), baum: new Set(), zahl: {}, adresse: new Set(['src', 'href']), farbe: new Set() };
  /* Aufbau: Kennungen und Maße (auch für Gespeichertes; ändert d nur, wenn etwas nicht stimmt) */
  function blattAufbau(d) {
    if (!istObj(d)) throw new Error('kein Arbeitsblatt');
    if (!istObj(d.s)) d.s = {};
    d.bs = (Array.isArray(d.bs) ? d.bs : []).filter((b) => istObj(b) && typeof b.typ === 'string');
    d.frei = (Array.isArray(d.frei) ? d.frei : []).filter(istObj);
    for (const x of [d, ...d.bs, ...d.frei]) if (x.id != null && !KEN.test(x.id)) x.id = uid();
    for (const b of d.bs) if (!/^[\w-]+$/.test(b.typ)) b.typ = zahm(b.typ).replace(/\s/g, '');
    grenze(d.s, 'groesse', 5, 72); grenze(d.s, 'rand', 0, 60); grenze(d.s, 'heft', 0, 60);
    for (const f of [...d.frei, ...d.bs.map((b) => b.frei).filter(istObj)]) { for (const k of ['x', 'y']) grenze(f, k, -2000, 2000); grenze(f, 'w', 0, 2000); grenze(f, 'ratio', .01, 100); grenze(f, 'seite', 0, 200); }
    return d;
  }
  function blatt(d) {
    if (!istObj(d) || !Array.isArray(d.bs) || !istObj(d.s)) throw new Error('kein Arbeitsblatt');
    const n = blattAufbau(rein(d, '', BLATT));
    if (n.name != null) n.name = String(n.name);
    return n;
  }

  /* ---------- Gezeichnetes (SVG) ---------- */
  const EL = new Set(['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'image', 'use', 'defs', 'clipPath', 'mask', 'pattern', 'marker', 'symbol',
    'linearGradient', 'radialGradient', 'stop', 'title', 'desc']);
  const TAG = /<(\/?)([a-zA-Z][\w-]*)((?:\s+[\w:.-]+="[^"<]*"|\s+[\w:.-]+='[^'<]*')*)\s*\/?>|</g;
  const HEIKEL = /\son|(?:href|src)\s*=\s*["']\s*(?!data:image\/)[^"'#]{0,40}(?::|&)/i;
  const ATTR = /\s+([\w:.-]+)=("[^"<]*"|'[^'<]*')/g;
  function svg(s) {
    if (typeof s !== 'string' || !s.includes('<')) return s;
    return s.replace(TAG, (g, zu, name, at) => {
      if (!name || !EL.has(name)) return '&lt;' + g.slice(1);
      if (!at || !HEIKEL.test(at)) return g;
      return `<${name}${at.replace(ATTR, (a, n, w) => (/^on/i.test(n) || (/(^|:)(href|src)$/i.test(n) && !adresse(w.slice(1, -1).replace(/&(#|colon|tab|newline)/gi, 'x-:'))) ? '' : a))}${/\/>$/.test(g) ? '/' : ''}>`;
    });
  }

  /* ---------- Sicherungsdatei ---------- */
  const NICHT_LADEN = new Set(['gsp-vorschau', 'lernplattform-sync', 'lernplattform-fortschritt']); // gehören dem Gerät
  const lesen = (w) => { if (typeof w === 'string') return w; return w == null ? null : JSON.stringify(w); };
  function sicherung(d) {
    const ls = {};
    for (const [k, v] of Object.entries(istObj(d.localStorage) ? d.localStorage : {})) { const t = lesen(v); if (t != null) ls[k] = text(k, t); }
    const dbs = (Array.isArray(d.indexedDB) ? d.indexedDB : []).filter((x) => istObj(x) && !NICHT_LADEN.has(x.name)).map((x) => (x.name !== 'gsp-arbeitsblatt' ? x : { ...x,
      speicher: x.speicher.map((s) => ({ ...s, eintraege: s.eintraege.map((e) => { try { return { ...e, w: s.name === 'blaetter' ? blatt(e.w) : rein(e.w, '', BLATT) }; } catch { return null; } }).filter(Boolean) })) }));
    return { ...d, localStorage: ls, indexedDB: dbs };
  }

  /* Beim Start: was über Abgleich oder eine ältere Fassung schon im Speicher liegt */
  for (const k of Object.keys(SCHEMA)) {
    try { const t = localStorage.getItem(k), n = t && text(k, t); if (n !== t) localStorage.setItem(k, n); } catch { /* Speicher gesperrt oder voll */ }
  }

  window.LPPruefen = { wert, text, blatt, inhalt: (v) => rein(v, '', BLATT), blattAufbau, svg, sicherung, adresse, zahm, SCHEMA };
})();
