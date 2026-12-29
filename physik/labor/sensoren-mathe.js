// Messen mit dem Handy: die Rechnung. Nur reine Funktionen, ohne Seite und Geräte (mit Node prüfbar).
export const G = 9.81, TAU = 2 * Math.PI;

/* ---------- FFT (Radix 2, an Ort und Stelle) ---------- */
export function fft(re, im, rueck = false) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j |= b;
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
  }
  for (let l = 2; l <= n; l <<= 1) {
    const w = (rueck ? TAU : -TAU) / l, cr = Math.cos(w), ci = Math.sin(w), h = l >> 1;
    for (let i = 0; i < n; i += l) {
      let ar = 1, ai = 0;
      for (let k = i; k < i + h; k++) {
        const br = re[k + h] * ar - im[k + h] * ai, bi = re[k + h] * ai + im[k + h] * ar;
        re[k + h] = re[k] - br; im[k + h] = im[k] - bi; re[k] += br; im[k] += bi;
        const t = ar * cr - ai * ci; ai = ar * ci + ai * cr; ar = t;
      }
    }
  }
}

/* ---------- Grundfrequenz nach McLeod (MPM): normierte Differenzfunktion, über die FFT ---------- */
export function nsdf(x) {
  const n = x.length; let N = 1; while (N < 2 * n) N <<= 1;
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let i = 0; i < n; i++) re[i] = x[i];
  fft(re, im);
  for (let i = 0; i < N; i++) { re[i] = re[i] * re[i] + im[i] * im[i]; im[i] = 0; }
  fft(re, im, true);
  const out = new Float64Array(n >> 1);
  let m = 0; for (let i = 0; i < n; i++) m += 2 * x[i] * x[i];
  for (let t = 0; t < out.length; t++) {
    out[t] = m > 1e-12 ? (2 * re[t]) / N / m : 0;
    m -= x[t] * x[t] + x[n - 1 - t] * x[n - 1 - t];
  }
  return out;
}
const scheitel = (a, i) => { // Parabel durch drei Punkte: Lage und Höhe des Scheitels
  const l = a[i - 1], m = a[i], r = a[i + 1], d = l - 2 * m + r, v = d ? (0.5 * (l - r)) / d : 0;
  return [i + v, m - 0.25 * (l - r) * v];
};
// Periode in Abtastschritten. null, wenn das Signal keine klare Periode hat.
export function periode(x, { min = 2, max = x.length / 2, klar = 0.8, anteil = 0.9 } = {}) {
  let mit = 0; for (const v of x) mit += v; mit /= x.length;
  const y = Float64Array.from(x, (v) => v - mit), f = nsdf(y), ende = Math.min(f.length - 1, Math.ceil(max) + 1);
  const gipfel = []; let i = 1;
  while (i < ende && f[i] > 0) i++; // der Berg bei null zählt nicht
  while (i < ende) {
    while (i < ende && f[i] <= 0) i++;
    let best = -1; while (i < ende && f[i] > 0) { if (f[i] >= f[i - 1] && f[i] >= f[i + 1] && (best < 0 || f[i] > f[best])) best = i; i++; }
    if (best >= min) gipfel.push(scheitel(f, best));
  }
  if (!gipfel.length) return null;
  const hoch = Math.max(...gipfel.map((g) => g[1])), erster = gipfel.find((g) => g[1] >= anteil * hoch);
  if (!erster || erster[1] < klar) return null;
  // Genauer: auch den weit entfernten k-ten Gipfel suchen und durch k teilen
  let T = erster[0];
  for (const k of [2, 4, 8, 16, 32]) {
    const soll = T * k; if (soll > f.length - 3) break;
    let j = Math.round(soll); const w = Math.max(1, Math.round(T * 0.2));
    for (let q = j - w; q <= j + w; q++) if (q > 0 && q < f.length - 1 && f[q] > f[j]) j = q;
    if (f[j] < klar * 0.8 || !(f[j] >= f[j - 1] && f[j] >= f[j + 1])) break;
    T = scheitel(f, j)[0] / k;
  }
  return { T, klar: Math.min(1, erster[1]) };
}
export function grundton(x, sr, { fmin = 40, fmax = 5000, leise = 0.004 } = {}) {
  if (effektiv(x) < leise) return null;
  const p = periode(x, { min: sr / fmax, max: sr / fmin });
  if (!p) return null;
  const f = sr / p.T;
  return f >= fmin && f <= fmax ? { f, klar: p.klar } : null;
}

/* ---------- Pegel und Töne ---------- */
export function effektiv(x) { let m = 0; for (const v of x) m += v; m /= x.length || 1; let s = 0; for (const v of x) s += (v - m) * (v - m); return Math.sqrt(s / (x.length || 1)); }
// relativ zum Vollausschlag des Geräts, nicht geeicht: ein Sinus mit Spitze 1 liegt bei −3 dB
export const pegel = (x) => Math.max(-100, 20 * Math.log10(effektiv(x) || 1e-9));
const NAMEN = ['c', 'cis', 'd', 'es', 'e', 'f', 'fis', 'g', 'gis', 'a', 'b', 'h'];
export const frequenz = (midi, a = 440) => a * 2 ** ((midi - 69) / 12);
// deutsche Schreibweise: ₁A, A, a, a′, a″
export function ton(midi) {
  const okt = Math.floor(midi / 12) - 1, n = NAMEN[((midi % 12) + 12) % 12], gr = n[0].toUpperCase() + n.slice(1);
  if (okt >= 3) return n + ['', '′', '″', '‴', '⁗', '⁗′', '⁗″'][Math.min(9, okt) - 3];
  return (okt === 2 ? '' : okt === 1 ? '₁' : '₂') + gr;
}
export function note(f, a = 440) { const x = 69 + 12 * Math.log2(f / a), midi = Math.round(x); return { midi, name: ton(midi), cent: 100 * (x - midi), soll: frequenz(midi, a) }; }

/* ---------- Spektrum ---------- */
// Hann-Fenster; 0 dB = Sinus mit Spitze 1
export function spektrum(x) {
  const n = x.length, re = new Float64Array(n), im = new Float64Array(n);
  for (let i = 0; i < n; i++) re[i] = x[i] * (0.5 - 0.5 * Math.cos((TAU * i) / n));
  fft(re, im);
  const db = new Float32Array(n >> 1);
  for (let i = 0; i < db.length; i++) db[i] = 20 * Math.log10((4 * Math.hypot(re[i], im[i])) / n + 1e-9);
  return db;
}
export function spitzen(db, sr, { anzahl = 4, ab = -60, unter = 36 } = {}) {
  const n = db.length * 2, alle = [];
  let hoch = -200; for (let i = 3; i < db.length - 1; i++) hoch = Math.max(hoch, db[i]);
  for (let i = 3; i < db.length - 2; i++) {
    if (db[i] < Math.max(ab, hoch - unter) || !(db[i] > db[i - 1] && db[i] >= db[i + 1] && db[i] > db[i - 2] && db[i] > db[i + 2])) continue;
    const [k, h] = scheitel(db, i); alle.push({ f: (k * sr) / n, db: h });
  }
  return alle.sort((a, b) => b.db - a.db).slice(0, anzahl).sort((a, b) => a.f - b.f);
}

/* ---------- Trigger: letzte steigende Flanke, nach der noch ein ganzes Fenster passt ---------- */
export function trigger(x, laenge, stufe = 0, hys = 0.01) {
  let scharf = false, treffer = null;
  const ende = x.length - laenge, start = Math.max(1, Math.floor(ende - Math.max(laenge * 2, 4096)));
  for (let i = start; i <= ende; i++) {
    if (x[i] < stufe - hys) scharf = true;
    else if (scharf && x[i] >= stufe) { treffer = i - 1 + (stufe - x[i - 1]) / (x[i] - x[i - 1] || 1); scharf = false; }
  }
  return treffer;
}

/* ---------- Signale berechnen (Beispiele und Tongenerator) ---------- */
export const FORMEN = { sinus: 'Sinus', rechteck: 'Rechteck', dreieck: 'Dreieck', saege: 'Sägezahn' };
// Stärke des n-ten Obertons (Fourierreihe). Sinusanteile, Vorzeichen zählt
export function obertoene(form, anzahl = 40) {
  if (Array.isArray(form)) return form;
  if (form === 'sinus') return [1];
  return Array.from({ length: anzahl }, (_, i) => { const n = i + 1; return form === 'saege' ? (n % 2 ? 1 : -1) / n : form === 'rechteck' ? (n % 2 ? 1 / n : 0) : n % 2 ? (n % 4 === 1 ? 1 : -1) / (n * n) : 0; });
}
export function tabelle(form, f = 200, grenze = 20000, N = 2048) {
  const h = obertoene(form).slice(0, Math.max(1, Math.floor(grenze / f))), t = new Float32Array(N + 1);
  let max = 0;
  for (let i = 0; i <= N; i++) { let v = 0; for (let k = 0; k < h.length; k++) if (h[k]) v += h[k] * Math.sin((TAU * (k + 1) * i) / N); t[i] = v; max = Math.max(max, Math.abs(v)); }
  for (let i = 0; i <= N; i++) t[i] /= max || 1;
  return t;
}
// sig = { toene: [{ f, form, amp }], rausch }; t0 = Zeit des ersten Werts in Sekunden
const lager = new Map();
export function erzeuge(sig, sr, n, t0 = 0, out = new Float32Array(n)) {
  out.fill(0);
  for (const q of sig.toene) {
    const key = `${q.form}|${Math.min(40, Math.floor(20000 / q.f))}`;
    let tab = lager.get(key); if (!tab) { if (lager.size > 60) lager.clear(); lager.set(key, (tab = tabelle(q.form, q.f, Math.min(20000, sr / 2)))); }
    const N = tab.length - 1; let p = ((q.f * t0) % 1) * N; const d = (q.f / sr) * N;
    for (let i = 0; i < n; i++) { const k = p | 0; out[i] += q.amp * (tab[k] + (tab[k + 1] - tab[k]) * (p - k)); p += d; if (p >= N) p -= N * Math.floor(p / N); }
  }
  if (sig.rausch) { let s = (Math.floor(t0 * sr) % 2147483646) + 1; for (let i = 0; i < n; i++) { s = (s * 48271) % 2147483647; out[i] += sig.rausch * (s / 1073741823 - 1); } }
  return out;
}

/* ---------- Bewegung ---------- */
// ungleiche Zeitstempel → gleiche Schritte (linear dazwischen)
export function gleichmaessig(t, y, hz) {
  if (t.length < 2) return [];
  const n = Math.floor((t[t.length - 1] - t[0]) * hz) + 1, out = new Array(n);
  for (let i = 0, j = 0; i < n; i++) {
    const s = t[0] + i / hz; while (j < t.length - 2 && t[j + 1] < s) j++;
    const d = t[j + 1] - t[j]; out[i] = d > 0 ? y[j] + (y[j + 1] - y[j]) * Math.min(1, Math.max(0, (s - t[j]) / d)) : y[j];
  }
  return out;
}
export const betrag = (d) => d.ax.map((x, i) => Math.hypot(x, d.ay[i], d.az[i]));
const streuung = (l) => effektiv(l);
/* Pendel: Die Drehrate schwingt mit T. Der Betrag der Beschleunigung dagegen wird zweimal je Schwingung groß
   (in beiden Umkehrpunkten klein, beide Male in der Mitte groß), seine Periode ist T/2. */
export function pendel(d, quelle = 'auto', hz = 50) {
  if (d.t.length < 20) return null;
  const achsen = ['rx', 'ry', 'rz'].filter((k) => d[k]?.length === d.t.length);
  const dreh = achsen.length ? achsen.map((k) => d[k]).sort((a, b) => streuung(b) - streuung(a))[0] : null;
  const nimmDreh = quelle === 'dreh' || (quelle === 'auto' && dreh && streuung(dreh) > 4);
  if (nimmDreh && !dreh) return null;
  const roh = nimmDreh ? dreh : betrag(d);
  if (streuung(roh) < (nimmDreh ? 1 : 0.015)) return null;
  const y = gleichmaessig(d.t, roh, hz);
  const p = periode(y, { min: 0.12 * hz, max: 8 * hz, klar: 0.5, anteil: 0.8 });
  if (!p) return null;
  const Ts = p.T / hz, T = nimmDreh ? Ts : 2 * Ts;
  let spitze = 0;
  if (nimmDreh) { const mit = y.reduce((a, b) => a + b, 0) / y.length, s = y.map((v) => Math.abs(v - mit)).sort((a, b) => a - b); spitze = s[Math.floor(s.length * 0.97)]; }
  const winkel = nimmDreh ? Math.min(1.2, ((spitze * Math.PI) / 180) * (T / TAU)) : 0; // Auslenkung in rad
  return { T, signal: nimmDreh ? 'dreh' : 'betrag', periodeSignal: Ts, winkel, klar: p.klar };
}
export const winkelfaktor = (a) => 1 + (a * a) / 16 + (11 * a ** 4) / 3072;
export const gAusPendel = (L, T, a = 0) => (TAU / (T / winkelfaktor(a))) ** 2 * L;
export const laengeAusPendel = (T, a = 0, g = G) => g * (T / winkelfaktor(a) / TAU) ** 2;
// längstes Stück, in dem der Sensor fast nichts spürt
export function freierFall(t, a, grenze = 2.5) {
  let best = null, von = null;
  for (let i = 0; i <= t.length; i++) {
    if (i < t.length && a[i] < grenze) { if (von === null) von = i; continue; }
    if (von !== null) { const dauer = t[Math.min(i, t.length - 1)] - t[von]; if (dauer >= 0.12 && (!best || dauer > best.dauer)) best = { von: t[von], dauer, hoehe: (G * dauer * dauer) / 2 }; von = null; }
  }
  return best;
}
export function kennzahlen(t, a, von, bis) {
  const l = []; for (let i = 0; i < t.length; i++) if (t[i] >= von - 1e-9 && t[i] <= bis + 1e-9) l.push(a[i]);
  if (!l.length) return null;
  return { mittel: l.reduce((s, v) => s + v, 0) / l.length, max: Math.max(...l), min: Math.min(...l), n: l.length };
}
// für deutsche Tabellenprogramme: Semikolon und Dezimalkomma
export function csv(d) {
  const z = (v) => (Number.isFinite(v) ? v.toFixed(4).replace('.', ',') : '');
  const dreh = d.rx?.length === d.t.length;
  const a = betrag(d);
  return ['t in s;ax in m/s²;ay in m/s²;az in m/s²;Betrag in m/s²' + (dreh ? ';Drehrate alpha in °/s;Drehrate beta in °/s;Drehrate gamma in °/s' : ''),
    ...d.t.map((t, i) => [t, d.ax[i], d.ay[i], d.az[i], a[i], ...(dreh ? [d.rx[i], d.ry[i], d.rz[i]] : [])].map(z).join(';'))].join('\r\n');
}
// Beispielaufnahmen, aus den Formeln berechnet (mit etwas Sensorrauschen)
export function beispielBewegung(id, hz = 50) {
  const d = { hz, t: [], ax: [], ay: [], az: [], rx: [], ry: [], rz: [] };
  let s = 7; const r = () => { s = (s * 48271) % 2147483647; return s / 1073741823 - 1; };
  const dauer = { pendel: 10, fall: 5, aufzug: 14, feder: 12, gehen: 10 }[id];
  for (let i = 0; i <= dauer * hz; i++) {
    const t = i / hz; let x = 0.03 * r(), y = 0.03 * r(), z = 0.03 * r(), w = 0.3 * r();
    if (id === 'pendel') {
      const L = 0.6, a0 = (14 * Math.PI) / 180, T = TAU * Math.sqrt(L / G) * winkelfaktor(a0), o = TAU / T;
      const th = a0 * Math.cos(o * t), om = -a0 * o * Math.sin(o * t);
      y += G * Math.cos(th) + L * om * om; w += (om * 180) / Math.PI;
    } else if (id === 'fall') {
      const von = 1.8, bis = von + 0.45;
      if (t < von) z += G; else if (t < bis) z += 0.08; else z += G + 28 * Math.exp(-(t - bis) * 14) * Math.cos((t - bis) * 38);
    } else if (id === 'aufzug') {
      const stufe = (a, b) => Math.max(0, Math.min(1, (t - a) / 0.5, (b - t) / 0.5));
      z += G + 1.2 * stufe(2, 4.5) - 1.2 * stufe(9, 11.5);
    } else if (id === 'feder') {
      z += G + 3.2 * Math.exp(-t / 14) * Math.cos(TAU * 1.25 * t);
    } else {
      const p = TAU * 1.8 * t;
      z += G + 2.6 * Math.sin(p) + 1.1 * Math.sin(2 * p + 0.6); x += 0.9 * Math.sin(p / 2); y += 0.7 * Math.sin(p + 1.3);
    }
    d.t.push(t); d.ax.push(x); d.ay.push(y); d.az.push(z); d.rx.push(0.3 * r()); d.ry.push(0.3 * r()); d.rz.push(w);
  }
  return d;
}

/* ---------- Neigung und Reibung ---------- */
// (x, y, z): zeigt nach oben, Geräteachsen. flach: Gesamtneigung; kante: Drehung in der Bildschirmebene
export function neigung(x, y, z) {
  const g = Math.hypot(x, y, z) || 1, ux = x / g, uy = y / g, uz = z / g, grad = 180 / Math.PI;
  return { ux, uy, uz, gesamt: Math.acos(Math.min(1, Math.abs(uz))) * grad, quer: Math.asin(ux) * grad, laengs: Math.asin(uy) * grad, kante: Math.atan2(ux, uy) * grad };
}
export const mu = (grad) => Math.tan((grad * Math.PI) / 180);
export const reibwinkel = (m) => (Math.atan(m) * 180) / Math.PI;
export const rutschBeschleunigung = (grad, gleit) => { const a = (grad * Math.PI) / 180; return Math.max(0, G * (Math.sin(a) - gleit * Math.cos(a))); };
export function mittelStreu(l) {
  const n = l.length; if (!n) return null;
  const m = l.reduce((a, b) => a + b, 0) / n;
  return { m, s: n > 1 ? Math.sqrt(l.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)) : 0, n };
}

/* ---------- Klatschen und Schall ---------- */
// Auslöser mit Schwelle und Sperrzeit; liefert die Zeitpunkte (s) auf den Abtastwert genau
export function ausloeser(sr, schwelle = 0.3, sperre = 0.2) {
  let zuletzt = -1e9;
  return {
    set(s, p) { schwelle = s; sperre = p; },
    block(x, t0) { const l = []; for (let i = 0; i < x.length; i++) if (Math.abs(x[i]) >= schwelle) { const t = t0 + i / sr; if (t - zuletzt >= sperre) l.push(t); if (t - zuletzt >= sperre) zuletzt = t; } return l; },
  };
}
export const schallEcho = (abstand, dt) => (dt > 0 ? (2 * abstand) / dt : NaN);
export const schallZwei = (abstand, dtA, dtB) => (Math.abs(dtA - dtB) > 0 ? (2 * abstand) / Math.abs(dtA - dtB) : NaN);
export const schallTheorie = (grad) => 331.3 * Math.sqrt(1 + grad / 273.15);
export function uhrzeit(s) {
  const c = Math.floor(Math.max(0, s) * 100 + 1e-6), m = Math.floor(c / 6000), sek = Math.floor(c / 100) % 60;
  return `${m}:${String(sek).padStart(2, '0')},${String(c % 100).padStart(2, '0')}`;
}
