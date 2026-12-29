// Lernstand eines Fachs auf diesem Gerät: „physik:v1“, „biologie:v1“, „chemie:v1“
export const tagNr = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
const ABSTAND = [1, 3, 7, 14];   // Tage bis zur nächsten Wiederholung
export const GUT = 0.8;          // ab hier gilt eine Runde als geschafft

const istObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const zahl = (x, a, b) => (Number.isFinite(+x) ? Math.min(b, Math.max(a, +x)) : a);

export class Speicher {
  constructor(fach) {
    this.name = `${fach.id}:v1`;
    let d = {}; try { d = JSON.parse(localStorage.getItem(this.name)) || {}; } catch { /* leer oder kaputt: neu anfangen */ }
    if (!istObj(d)) d = {};
    const klassen = fach.stufen.flatMap((s) => s.klassen);
    this.klasse = klassen.includes(d.klasse) ? d.klasse : fach.klasse || klassen[0];
    this.gewaehlt = d.gewaehlt === true;
    // erg['thema/uebung/stufe'] = { n: Runden, best: Anteil, z: Zeit, s: Wiederholungsschritt, f: fällig am Tag }
    this.erg = {};
    for (const [k, e] of Object.entries(istObj(d.erg) ? d.erg : {})) if (/^[\w-]+\/[\w-]+\/(leicht|mittel|schwer)$/.test(k) && istObj(e)) this.erg[k] = { n: zahl(e.n, 0, 1e6), best: zahl(e.best, 0, 1), z: zahl(e.z, 0, 1e14), s: zahl(e.s, 0, 4), f: e.f == null ? null : zahl(e.f, 0, 1e6) };
    this.tage = {};
    for (const [k, n] of Object.entries(istObj(d.tage) ? d.tage : {})) if (/^\d+$/.test(k)) this.tage[k] = zahl(n, 0, 1e5);
    this.zuletzt = typeof d.zuletzt === 'string' && /^[\w-]+$/.test(d.zuletzt) ? d.zuletzt : null;
  }
  sichern() {
    const { klasse, gewaehlt, erg, tage, zuletzt } = this;
    try { localStorage.setItem(this.name, JSON.stringify({ klasse, gewaehlt, erg, tage, zuletzt })); } catch { /* privater Modus */ }
  }
  aufgabe() { const t = tagNr(); this.tage[t] = (this.tage[t] || 0) + 1; for (const k of Object.keys(this.tage)) if (+k < t - 60) delete this.tage[k]; this.sichern(); }
  runde(schluessel, anteil) {
    const e = (this.erg[schluessel] ||= { n: 0, best: 0, z: 0, s: 0, f: null }), heute = tagNr();
    e.n++; e.z = Date.now(); e.best = Math.max(e.best, anteil);
    if (anteil < GUT) { e.s = 0; e.f = heute + 1; }
    else if (e.f != null && e.f <= heute) { e.s++; e.f = e.s < ABSTAND.length ? heute + ABSTAND[e.s] : null; }
    this.zuletzt = schluessel.split('/')[0];
    this.sichern();
  }
  faellig() { const h = tagNr(); return Object.entries(this.erg).filter(([, e]) => e.f != null && e.f <= h && e.f > h - 21).sort((a, b) => a[1].f - b[1].f).map(([k]) => k.split('/')); }
  geschafft(thema, uebung, stufe) { return (this.erg[`${thema}/${uebung}/${stufe}`]?.best ?? 0) >= GUT; }
  // Anzahl geschaffter Stufen eines Themas
  stand(thema) { return Object.entries(this.erg).filter(([k, e]) => k.startsWith(thema + '/') && e.best >= GUT).length; }
  woche() { const t = tagNr(), wt = (new Date().getDay() + 6) % 7; return ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((n, i) => ({ n, w: i <= wt ? this.tage[t - wt + i] || 0 : null, heute: i === wt })); }
  leeren() { this.erg = {}; this.tage = {}; this.zuletzt = null; this.sichern(); }
}
