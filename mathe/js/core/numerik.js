// Numerische Ableitungen und Merkmale (Extrem- und Wendestellen)

export function derivative(f) {
  return (x) => {
    const h = 1e-5 * Math.max(1, Math.abs(x));
    return (f(x + h) - f(x - h)) / (2 * h);
  };
}

export function secondDerivative(f) {
  return (x) => {
    const h = 1e-3 * Math.max(1, Math.abs(x));
    return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
  };
}

// Vorzeichenwechsel eingrenzen
function halbiere(fn, lo, hi, flo) {
  for (let k = 0; k < 60; k++) {
    const mid = (lo + hi) / 2, fm = fn(mid);
    if (!Number.isFinite(fm)) break;
    if (fm === 0) return mid;
    if (flo * fm < 0) hi = mid; else { lo = mid; flo = fm; }
  }
  return (lo + hi) / 2;
}

// Berührstelle: kleinster Betrag zwischen lo und hi
function tiefsteStelle(fn, lo, hi) {
  for (let k = 0; k < 90; k++) {
    const d = (hi - lo) / 3;
    if (Math.abs(fn(lo + d)) < Math.abs(fn(hi - d))) hi -= d; else lo += d;
  }
  return (lo + hi) / 2;
}

// Nullstelle am Rand des Definitionsbereichs, z. B. √(x − 1) bei 1
function randNullstelle(fn, innen, aussen) {
  for (let k = 0; k < 60; k++) {
    const mid = (innen + aussen) / 2;
    if (Number.isFinite(fn(mid))) innen = mid; else aussen = mid;
  }
  const glatt = +innen.toFixed(6);
  const r = Math.abs(glatt - innen) < 1e-9 ? glatt : innen;
  return Math.abs(fn(r)) < 1e-4 ? r : null;
}

export function findRoots(fn, a, b, samples = 600) {
  const roots = [];
  const step = (b - a) / samples;
  const xs = [], ys = [];
  for (let i = 0; i <= samples; i++) { xs.push(a + i * step); ys.push(fn(a + i * step)); }
  const klein = (y) => Math.abs(y) < 1e-9;
  let nullen = 0;
  for (let i = 0; i <= samples; i++) {
    const y = ys[i];
    if (Number.isFinite(y) && klein(y)) {
      // zusammenhängende Werte nahe 0 sind eine Stelle
      let j = i, exakt = 0;
      while (j <= samples && Number.isFinite(ys[j]) && klein(ys[j])) { if (ys[j] === 0) exakt++; j++; }
      const laenge = j - i;
      nullen += laenge;
      if (!(laenge > 3 && exakt === laenge)) {
        if (i > 0 && j <= samples && ys[i - 1] * ys[j] < 0) roots.push(halbiere(fn, xs[i - 1], xs[j], ys[i - 1]));
        else if (laenge === 1) roots.push(xs[i]);
        else roots.push(exakt ? xs[i + Math.floor((laenge - 1) / 2)] : +tiefsteStelle(fn, xs[i], xs[j - 1]).toFixed(9) + 0);
      }
      i = j - 1;
      continue;
    }
    if (!i) continue;
    const py = ys[i - 1];
    if (Number.isFinite(py) !== Number.isFinite(y)) {
      const r = Number.isFinite(y) ? randNullstelle(fn, xs[i], xs[i - 1]) : randNullstelle(fn, xs[i - 1], xs[i]);
      if (r !== null) roots.push(r);
      continue;
    }
    if (!Number.isFinite(y) || klein(py)) continue;
    if (py * y < 0) {
      const r = halbiere(fn, xs[i - 1], xs[i], py);
      // Sprung- und Polstellen (z. B. tan, 1/x) aussortieren
      const w = Math.abs(fn(r));
      if (w < 1e-6 || w < 1e-3 * Math.min(Math.abs(py), Math.abs(y))) roots.push(r);
    } else if (i > 1 && Math.abs(py) <= Math.abs(ys[i - 2]) && Math.abs(py) < Math.abs(y) && py * ys[i - 2] > 0) {
      const r = tiefsteStelle(fn, xs[i - 2], xs[i]);
      if (klein(fn(r))) roots.push(r);
    }
  }
  if (nullen > samples * 0.3) return []; // Funktion praktisch konstant 0
  roots.sort((p, q) => p - q);
  const abstand = Math.min(0.02, 2 * step);
  const unique = [];
  for (const r of roots) if (!unique.length || r - unique[unique.length - 1] > abstand) unique.push(r);
  return unique;
}

// Ist f an der Stelle x definiert und ohne Sprung?
export function stetigBei(f, x) {
  const y = f(x), h = 1e-7 * Math.max(1, Math.abs(x));
  return Number.isFinite(y) && [f(x - h), f(x + h)].every((w) => Math.abs(w - y) < 1e-3 * (1 + Math.abs(y)));
}

// Liegt zwischen a und b eine Polstelle oder eine Definitionslücke ohne Grenzwert?
export function hatLuecke(f, a, b, n = 2000) {
  const h = (b - a) / n;
  if (!(h > 0)) return false;
  const wert = (x) => {
    const y = f(x);
    if (Number.isFinite(y)) return y;
    // behebbare Lücke: nah daneben gibt es einen Grenzwert
    const d = x >= b ? -1 : 1, nah = f(x + d * 1e-12 * (b - a)), fern = f(x + d * 1e-6 * (b - a));
    return Math.abs(nah - fern) < 1e-2 * (1 + Math.abs(fern)) ? nah : NaN;
  };
  const ys = [];
  for (let i = 0; i <= n; i++) { const y = wert(i === n ? b : a + i * h); if (!Number.isFinite(y)) return true; ys.push(y); }
  for (let i = 1; i <= n; i++) {
    const x0 = a + (i - 1) * h, x1 = a + i * h;
    if (ys[i - 1] * ys[i] < 0 && Math.abs(f(halbiere(f, x0, x1, ys[i - 1]))) > 1e6) return true;
    if (i < n && Math.abs(ys[i]) > Math.abs(ys[i - 1]) && Math.abs(ys[i]) >= Math.abs(ys[i + 1])) {
      let lo = x0, hi = x1 + h;
      for (let k = 0; k < 90; k++) { const d = (hi - lo) / 3; if (Math.abs(f(lo + d)) > Math.abs(f(hi - d))) hi -= d; else lo += d; }
      const spitze = Math.abs(f((lo + hi) / 2));
      if (!(spitze < 1e7)) return true;
    }
  }
  return false;
}

export function analyze(f, xMin, xMax) {
  const fp = derivative(f);
  const fpp = secondDerivative(f);
  const span = xMax - xMin;
  const d = Math.max(0.01, span * 0.003);

  const extrema = [];
  for (const x of findRoots(fp, xMin, xMax)) {
    const l = fp(x - d), r = fp(x + d);
    const y = f(x);
    if (!Number.isFinite(y)) continue;
    if (l > 1e-7 && r < -1e-7) extrema.push({ x, y, type: 'HP' });
    else if (l < -1e-7 && r > 1e-7) extrema.push({ x, y, type: 'TP' });
    else if (Math.abs(l) > 1e-7 && Math.abs(r) > 1e-7) extrema.push({ x, y, type: 'SP' });
  }

  const inflections = [];
  for (const x of findRoots(fpp, xMin, xMax)) {
    const l = fpp(x - d * 2), r = fpp(x + d * 2);
    if (Math.abs(l) > 1e-3 && Math.abs(r) > 1e-3 && l * r < 0) {
      const y = f(x);
      if (Number.isFinite(y)) inflections.push({ x, y, slope: fp(x) });
    }
  }

  return { extrema, inflections };
}
