// Rechenkern des Ökosystem-Sandkastens: Gras, Hasen und Füchse als einzelne Tiere. Läuft ohne Browser, Zufall mit Startzahl
export const DT = 0.1, ZELLE = 20, FACH = 60;
export const JAHR = 12; // so viele Sekunden Modellzeit sind ein Jahr
export const BODEN = { wiese: 0.45, schnee: 0.97, dunkel: 0.05 };
export const GENE = { fell: [0, 1], tempo: [0.5, 1.9], sicht: [30, 130] };

export const M = {
  grasWuchs: 0.056, fressRate: 0.55, naehrwert: 17,
  hMax: 100, hGrund: 1.25, hLauf: 1.55, hSicht: 0.006, hTempo: 34, hReif: 9, hPause: 6, hAlter: 75, hWurf: 62, hKosten: 28, hChance: 0.28,
  fMax: 160, fGrund: 1.6, fLauf: 1.3, fTempo: 60, fBummel: 26, fSicht: 141, fReif: 20, fPause: 16, fAlter: 150, fWurf: 112, fKosten: 62, fBeute: 57, fHunger: 113, fChance: 0.12,
  revier: 164, revierMax: 2, hetze: 3.2, ruhe: 4, mutation: 0.035, enge: 1.7, sprint: 60, steil: 0.6, sockel: 0.16, kontrast: 1.2, wahl: 4, zuzug: 0.05,
};

export const BEISPIELE = {
  raeuber: { name: 'Räuber und Beute', satz: 'Mehr Hasen, mehr Füchse, dann weniger Hasen. Beide Bestände schwingen, die Füchse folgen den Hasen.', boden: 'wiese', hasen: 110, fuechse: 9, merkmal: 'fell', werte: { revier: 92, revierMax: 4, enge: 3.7, fBeute: 68, fHunger: 114, fGrund: 2, fKosten: 50, fPause: 12.4, fChance: 0.18, grasWuchs: 0.05, hChance: 0.38, zuzug: 0.12 } },
  ohne: { name: 'Ohne Füchse', satz: 'Zwölf Hasen, keine Feinde. Ihre Zahl wächst, bis das nachwachsende Gras nur noch für so viele reicht.', boden: 'wiese', hasen: 12, fuechse: 0, merkmal: 'tempo' },
  schnee: { name: 'Schneefeld', satz: 'Braune Hasen im Schnee fallen auf. Hellere werden seltener gefressen und bekommen mehr Junge.', boden: 'schnee', hasen: 120, fuechse: 6, werte: { revier: 215, mutation: 0.05 }, merkmal: 'fell', tempo: 4, fell: [0.36, 0.1] },
  hals: { name: 'Flaschenhals', satz: 'Gleich überleben nur sechs zufällige Hasen ein Unwetter. Vergleiche die Vielfalt vorher und nachher.', boden: 'wiese', hasen: 130, fuechse: 0, merkmal: 'fell', fell: 'bunt', werte: { mutation: 0.008 }, unwetter: 30, tempo: 4 },
  schnell: { name: 'Schnelle Hasen', satz: 'Viele Füchse jagen langsame Hasen. Schnelle entkommen öfter, brauchen aber mehr Futter.', boden: 'wiese', hasen: 130, fuechse: 8, werte: { revier: 200, mutation: 0.055, steil: 1, sprint: 66, hLauf: 1.2, hetze: 3.8 }, merkmal: 'tempo', tempoGen: [0.8, 0.1], tempo: 4 },
};

export function zufall(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const klemm = (x, a, b) => (x < a ? a : x > b ? b : x);

export class Oekosystem {
  constructor({ breite = 960, hoehe = 560, saat = 1, bsp = 'raeuber' } = {}) {
    this.B = breite; this.H = hoehe; this.r = zufall(saat);
    this.sp = Math.round(breite / ZELLE); this.ze = Math.round(hoehe / ZELLE);
    this.gras = new Float32Array(this.sp * this.ze); this.sperre = new Uint8Array(this.sp * this.ze); // 1 Wasser, 2 Fels
    this.fs = Math.ceil(breite / FACH); this.fz = Math.ceil(hoehe / FACH); this.kopf = new Int32Array(this.fs * this.fz);
    this.hasen = []; this.fuechse = []; this.t = 0; this.schritt = 0; this.nr = 0; this.ereignisse = [];
    this.gefressen = 0; this.verhungert = 0; this.geburten = 0;
    const b = BEISPIELE[bsp]; this.bsp = b; this.boden = b.boden; this.p = { ...M, ...b.werte }; this.mut = this.p.mutation;
    this.landschaft();
    for (let i = 0; i < this.gras.length; i++) this.gras[i] = this.sperre[i] ? 0 : 0.55 + 0.4 * this.r();
    for (let i = 0; i < b.hasen; i++) this.setze('hase', ...this.frei(), true);
    for (let i = 0; i < b.fuechse; i++) this.setze('fuchs', ...this.frei(), true);
    this.faecher();
  }
  n() { return Math.sqrt(-2 * Math.log(1 - this.r())) * Math.cos(6.2831853 * this.r()); }
  zelle(x, y) { return klemm((y / ZELLE) | 0, 0, this.ze - 1) * this.sp + klemm((x / ZELLE) | 0, 0, this.sp - 1); }
  frei() { let x, y, i = 0; do { x = 20 + this.r() * (this.B - 40); y = 20 + this.r() * (this.H - 40); } while (this.sperre[this.zelle(x, y)] && i++ < 200); return [x, y]; }
  landschaft() { // ein Teich und ein paar Felsen
    const { r, sp, ze } = this, tx = sp * (0.22 + r() * 0.12), ty = ze * (0.62 + r() * 0.1);
    for (let y = 0; y < ze; y++) for (let x = 0; x < sp; x++) { const w = Math.atan2(y - ty, x - tx), d = Math.hypot((x - tx) / 1.45, y - ty); if (d < 2.7 + 0.5 * Math.sin(w * 3 + 1) + 0.3 * Math.sin(w * 2)) this.sperre[y * sp + x] = 1; }
    for (const [u, v] of [[0.76, 0.26], [0.795, 0.29], [0.62, 0.78], [0.12, 0.17]]) { const i = Math.round(v * ze) * sp + Math.round(u * sp); if (!this.sperre[i]) this.sperre[i] = 2; }
  }
  gene() {
    const b = this.bsp, f = b.fell, z = b.tempoGen || [1, 0.12];
    return { fell: f === 'bunt' ? this.r() : klemm((f ? f[0] : 0.45) + this.n() * (f ? f[1] : 0.16), 0, 1), tempo: klemm(z[0] + this.n() * z[1], ...GENE.tempo), sicht: klemm(75 + this.n() * 12, ...GENE.sicht) };
  }
  setze(art, x, y, start = false) {
    const h = art === 'hase', a = { art, id: ++this.nr, x, y, px: x, py: y, w: this.r() * 6.283, soll: 0, v: 0, lauf: this.r() * 6, alter: start ? this.r() * (h ? 45 : 80) : h ? this.p.hReif : this.p.fReif, e: h ? 45 + this.r() * 30 : 75 + this.r() * 45, gen: 1, warte: this.r() * (h ? this.p.hPause : this.p.fPause), max: (h ? this.p.hAlter : this.p.fAlter) * (0.75 + 0.5 * this.r()), tut: 'sucht', zeit: 0, ziel: null, next: -1, kinder: 0, lebt: true };
    a.soll = a.w; if (h) a.g = this.gene();
    (h ? this.hasen : this.fuechse).push(a); return a;
  }
  faecher() { const k = this.kopf; k.fill(-1); this.hasen.forEach((a, i) => { const f = klemm((a.y / FACH) | 0, 0, this.fz - 1) * this.fs + klemm((a.x / FACH) | 0, 0, this.fs - 1); a.next = k[f]; k[f] = i; }); }
  gehe(a, v, dt) { // gleiten an Hindernissen und am Rand
    let d = a.soll - a.w; d = Math.atan2(Math.sin(d), Math.cos(d)); a.w += klemm(d, -9 * dt, 9 * dt); a.v = v;
    const nx = a.x + Math.cos(a.w) * v * dt, ny = a.y + Math.sin(a.w) * v * dt, drin = this.sperre[this.zelle(a.x, a.y)], R = 8;
    const okx = nx > R && nx < this.B - R && (drin || !this.sperre[this.zelle(nx, a.y)]), x2 = okx ? nx : a.x, oky = ny > R && ny < this.H - R && (drin || !this.sperre[this.zelle(x2, ny)]);
    a.x = klemm(x2, R, this.B - R); if (oky) a.y = ny; a.y = klemm(a.y, R, this.H - R);
    if (!okx || !oky) { a.stoss = (a.stoss || 0) + 1; if (a.stoss > 2) { a.soll = a.w + (a.id % 2 ? 1 : -1) * (0.8 + this.r()); a.umweg = 0.5; a.stoss = 0; } } else a.stoss = 0;
    if (a.umweg > 0) a.umweg -= dt;
    a.lauf += v * dt;
  }
  tick(dt = DT) {
    const { r, gras, sperre } = this; this.t += dt; this.schritt++;
    if (this.bsp.unwetter && this.t >= this.bsp.unwetter && !this.unw) this.unwetter();
    // Gras wächst aus den Wurzeln nach, umso langsamer, je dichter es steht. Jede Zelle jeden fünften Schritt
    for (let i = this.schritt % 5; i < gras.length; i += 5) if (!sperre[i]) { const g = gras[i]; gras[i] = Math.min(1, g + dt * 5 * this.p.grasWuchs * (1 - g) * (0.35 + g)); } else gras[i] = 0;
    const H = this.hasen, F = this.fuechse, neu = [];
    for (let i = 0; i < H.length; i++) {
      const a = H[i], g = a.g; a.px = a.x; a.py = a.y; a.alter += dt; a.warte -= dt;
      if ((this.schritt + a.id) % 3 === 0) this.hDenke(a);
      const z = this.zelle(a.x, a.y); let v = 0;
      if (a.tut === 'flieht') v = this.p.sprint * (1 - this.p.steil + this.p.steil * g.tempo);
      else if (a.tut === 'frisst') { const m = Math.min(gras[z], this.p.fressRate * dt * (0.25 + gras[z])); gras[z] -= m; a.e = Math.min(this.p.hMax, a.e + m * this.p.naehrwert); a.v = 0; }
      else if (a.tut === 'sucht') v = this.p.hTempo * g.tempo;
      if (v) this.gehe(a, v, dt);
      for (let j = a.next, n = 0; j >= 0 && n < 5 && H[j]; j = H[j].next, n++) { const o = H[j], dx = a.x - o.x, dy = a.y - o.y, d = Math.abs(dx) + Math.abs(dy); if (d < 17) { const s = 7 * dt / (d + 1), x = klemm(a.x + dx * s, 8, this.B - 8), y = klemm(a.y + dy * s, 8, this.H - 8); if (!sperre[this.zelle(x, y)]) { a.x = x; a.y = y; } } } // etwas Abstand halten
      a.e -= dt * (this.p.hGrund + this.p.hSicht * (g.sicht - 40) + (v ? this.p.hLauf * g.tempo * g.tempo * (a.tut === 'flieht' ? 1.6 : 1) : 0.35 * g.tempo * g.tempo));
      if (a.e <= 0 || a.alter > a.max) { a.lebt = false; a.ende = a.e <= 0 ? 'verhungert' : 'an Altersschwäche gestorben'; if (a.e <= 0) this.verhungert++; continue; }
      if (a.warte <= 0 && a.alter > this.p.hReif && a.e > this.p.hWurf && r() < this.p.hChance * dt * (a.e - this.p.hWurf) / 20 * this.platz(a) && H.length + neu.length < 520) { const p = this.partner(a, H); if (p) { this.wurf(a, p, neu); } }
    }
    for (let i = 0; i < F.length; i++) this.fuchs(F[i], dt, neu);
    if (this.bsp.fuechse && F.length && F.length < 4 && H.length > 40 && r() < this.p.zuzug * dt) { const f = this.setze('fuchs', r() < 0.5 ? 12 : this.B - 12, 30 + r() * (this.H - 60)); neu.push(this.fuechse.pop()); f.alter = this.p.fReif; } // selten wandert ein Fuchs zu
    this.hasen = H.filter((a) => a.lebt); this.fuechse = F.filter((a) => a.lebt);
    for (const k of neu) (k.art === 'hase' ? this.hasen : this.fuechse).push(k);
    this.faecher();
  }
  platz(a) { // je enger es ist, desto weniger Junge
    const x = klemm((a.x / FACH) | 0, 0, this.fs - 1), y = klemm((a.y / FACH) | 0, 0, this.fz - 1); let n = 0, f = 0;
    for (let v = Math.max(0, y - 1); v <= Math.min(this.fz - 1, y + 1); v++) for (let u = Math.max(0, x - 1); u <= Math.min(this.fs - 1, x + 1); u++) { f++; for (let i = this.kopf[v * this.fs + u]; i >= 0; i = this.hasen[i]?.next ?? -1) n++; }
    return Math.max(0, 1 - n / f / this.p.enge);
  }
  partner(a, L) { let b = null, d = 1e9; for (const o of L) if (o !== a && o.lebt && o.alter > (a.art === 'hase' ? this.p.hReif : this.p.fReif)) { const q = (o.x - a.x) ** 2 + (o.y - a.y) ** 2; if (q < d) { d = q; b = o; } } return b; }
  kind(a, b) {
    const k = { ...a, id: ++this.nr, alter: 0, gen: Math.max(a.gen, b.gen) + 1, w: this.r() * 6.283, warte: 0, zeit: 0, ziel: null, kinder: 0, tut: 'sucht', e: a.art === 'hase' ? 32 : 65, max: (a.art === 'hase' ? this.p.hAlter : this.p.fAlter) * (0.75 + 0.5 * this.r()) };
    k.x = klemm(a.x + (this.r() - 0.5) * 30, 10, this.B - 10); k.y = klemm(a.y + (this.r() - 0.5) * 30, 10, this.H - 10); if (this.sperre[this.zelle(k.x, k.y)]) { k.x = a.x; k.y = a.y; }
    k.soll = k.w; k.px = k.x; k.py = k.y;
    if (a.g) { k.g = {}; for (const [n, [u, o]] of Object.entries(GENE)) k.g[n] = klemm((this.r() < 0.5 ? a : b).g[n] + this.n() * this.mut * (o - u), u, o); } // je Merkmal der Wert eines Elternteils, dazu kleine Mutation
    return k;
  }
  wurf(a, p, neu) { const n = this.r() < 0.45 ? 2 : 1; for (let i = 0; i < n; i++) { neu.push(this.kind(a, p)); a.e -= this.p.hKosten; } a.kinder += n; p.kinder += n; a.warte = this.p.hPause; this.geburten += n; }
  hDenke(a) {
    let fx = 0, fy = 0, nah = 0; const s = a.g.sicht;
    for (const f of this.fuechse) { const dx = a.x - f.x, dy = a.y - f.y, q = dx * dx + dy * dy; if (q < s * s && (f.tut === 'jagt' || q < s * s * 0.3)) { const g = 1 / (q + 20); fx += dx * g; fy += dy * g; nah++; } }
    if (nah) { a.tut = 'flieht'; if (!(a.umweg > 0)) a.soll = Math.atan2(fy, fx) + (this.r() - 0.5) * 0.5; return; }
    const g = this.gras[this.zelle(a.x, a.y)];
    if (a.e > this.p.hMax * 0.96) { a.tut = 'ruht'; return; }
    if (g > (a.tut === 'frisst' ? 0.12 : 0.3)) { a.tut = 'frisst'; return; }
    a.tut = 'sucht'; if (a.umweg > 0) return;
    const cx = (a.x / ZELLE) | 0, cy = (a.y / ZELLE) | 0; let best = 0.16, bx = 0, by = 0;
    const R = Math.max(2, Math.round(s / 30));
    for (let k = 0; k < 8; k++) { const x = cx + Math.round((this.r() * 2 - 1) * R), y = cy + Math.round((this.r() * 2 - 1) * R); if (x < 0 || y < 0 || x >= this.sp || y >= this.ze) continue; const w = this.gras[y * this.sp + x] - 0.05 * Math.hypot(x - cx, y - cy); if (w > best) { best = w; bx = x; by = y; } }
    if (best > 0.16 && (bx !== cx || by !== cy)) a.soll = Math.atan2((by + 0.5) * ZELLE - a.y, (bx + 0.5) * ZELLE - a.x); else a.soll += (this.r() - 0.5) * 1.2;
  }
  auffaellig(a) { return klemm(this.p.sockel + this.p.kontrast * Math.abs(a.g.fell - BODEN[this.boden]), 0, 1); } // je größer der Unterschied zum Boden, desto weiter sichtbar
  fuchs(a, dt, neu) {
    a.px = a.x; a.py = a.y; a.alter += dt; a.warte -= dt; a.zeit -= dt;
    let v = 0;
    if (a.tut === 'ruht') { if (a.zeit <= 0) a.tut = 'sucht'; }
    else if (a.tut === 'jagt') {
      const z = a.ziel;
      if (!z?.lebt || a.zeit <= 0) { a.tut = 'ruht'; a.zeit = z?.lebt ? this.p.ruhe : 0.5; a.ziel = null; }
      else { const dx = z.x - a.x, dy = z.y - a.y; if (!(a.umweg > 0)) a.soll = Math.atan2(dy, dx); v = this.p.fTempo * 1.12;
        if (dx * dx + dy * dy < 110) { z.lebt = false; z.ende = 'vom Fuchs gefressen'; this.gefressen++; a.e = Math.min(this.p.fMax, a.e + this.p.fBeute); a.tut = 'ruht'; a.zeit = 3; a.ziel = null; this.ereignisse.push({ x: z.x, y: z.y, t: this.t }); } }
    }
    if (a.tut === 'sucht') {
      v = this.p.fBummel; if ((this.schritt + a.id) % 4 === 0 && !(a.umweg > 0)) { a.soll += (this.r() - 0.5) * 0.8; if (a.e < this.p.fHunger) { const z = this.beute(a); if (z) { a.tut = 'jagt'; a.ziel = z; a.zeit = this.p.hetze; } } }
    }
    if (v) this.gehe(a, v, dt); else a.v = 0;
    a.e -= dt * (this.p.fGrund + (v > 40 ? this.p.fLauf * 1.6 : v ? this.p.fLauf * 0.5 : 0));
    if (a.e <= 0 || a.alter > a.max) { a.lebt = false; a.ende = a.e <= 0 ? 'verhungert' : 'an Altersschwäche gestorben'; return; }
    if (a.warte <= 0 && a.alter > this.p.fReif && a.e > this.p.fWurf && this.r() < this.p.fChance * dt * 2) {
      let n = 0; for (const f of this.fuechse) if (f !== a && Math.hypot(f.x - a.x, f.y - a.y) < (this.p.revier)) n++;
      const p = n < this.p.revierMax && this.partner(a, this.fuechse); a.warte = 2;
      if (p) { neu.push(this.kind(a, p)); a.e -= this.p.fKosten; a.kinder++; p.kinder++; a.warte = this.p.fPause; }
    }
  }
  beute(a) {
    const S = this.p.fSicht, x0 = klemm(((a.x - S) / FACH) | 0, 0, this.fs - 1), x1 = klemm(((a.x + S) / FACH) | 0, 0, this.fs - 1), y0 = klemm(((a.y - S) / FACH) | 0, 0, this.fz - 1), y1 = klemm(((a.y + S) / FACH) | 0, 0, this.fz - 1);
    let b = null, bd = 1e9;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) for (let i = this.kopf[y * this.fs + x]; i >= 0; i = this.hasen[i].next) { const h = this.hasen[i], v = this.auffaellig(h), d = Math.hypot(h.x - a.x, h.y - a.y); if (h.lebt && d < S * v && d / v ** this.p.wahl < bd) { bd = d / v ** this.p.wahl; b = h; } } // nah und auffällig wird zuerst gejagt
    return b;
  }
  unwetter(rest = 6) { this.unw = this.t; const L = this.hasen; for (let i = L.length - 1; i > 0; i--) { const j = (this.r() * (i + 1)) | 0; [L[i], L[j]] = [L[j], L[i]]; } for (const a of L.splice(rest)) { a.lebt = false; a.ende = 'im Unwetter umgekommen'; } for (const a of L) { a.alter = Math.min(a.alter, 20); a.e = Math.max(a.e, 60); } this.faecher(); }
  mittel(m) { const L = this.hasen; if (!L.length) return [0, 0]; let s = 0, q = 0; for (const a of L) s += a.g[m]; s /= L.length; for (const a of L) q += (a.g[m] - s) ** 2; return [s, Math.sqrt(q / L.length)]; }
  grasAnteil() { let s = 0, n = 0; for (let i = 0; i < this.gras.length; i++) if (!this.sperre[i]) { s += this.gras[i]; n++; } return n ? s / n : 0; }
}
