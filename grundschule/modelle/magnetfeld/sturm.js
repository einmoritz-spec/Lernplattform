/* Ablauf und Zahlen zum Magnetfeld-Modell, ohne Grafik. Vorbild ist der Sturm vom 17. März 2015 („St. Patrick’s Day“, Wu u. a. 2016).
   T = Stunden seit dem Ausbruch am 15. März 2015 um 3 Uhr MEZ (2 Uhr UT). Längen in Erdradien, +X zeigt zur Sonne. */
export const RAD = Math.PI / 180, ENDE = 72, STOSS = 50.75;          // Stoßfront erreicht die Erde am 17. März um 4:45 UT
export const SONNE_X = 150, SONNE_R = 22;                            // Sonne viel näher und kleiner gezeichnet
export const klemm = (x, a, b) => Math.min(Math.max(x, a), b), misch = (a, b, t) => a + (b - a) * t, weich = (a, b, x) => { const t = klemm((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/* stückweise gerade Kurve durch [x, y]-Punkte */
export const kurve = (p, x) => { if (x <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) return misch(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p[p.length - 1][1]; };

/* Regler (0 bis 1) → T: die Reise geht schnell, das Auftreffen langsam */
const ACHSE = [[0, 0], [.06, 3], [.27, 50.55], [.36, 50.98], [.5, 58], [.7, 64], [1, ENDE]];
export const zeitBei = u => kurve(ACHSE, u), reglerBei = t => kurve(ACHSE.map(([a, b]) => [b, a]), t);
/* Vorderkante der Sonnenwolke: bis kurz vor der Erde im verkürzten Abstand, dann in echtem Tempo (600 km/s = 339 Erdradien je Stunde) */
const NAH = STOSS - 35 / 339;
export const front = t => t <= NAH ? misch(SONNE_X - SONNE_R, 45, t / NAH) : 45 - (t - NAH) * 339;
/* Zustand des Magnetfelds, 0 = ruhig bis 3 = Hauptteil des Sturms (Zustände aus tools/modell_magnetfeld.py), nach dem Verlauf des Dst-Werts:
   zusammengedrückt, −80 nT gegen 10 Uhr UT, kurze Erholung, −223 nT spät am Abend */
export const zustand = t => kurve([[STOSS - .01, 0], [STOSS + .06, 1], [54, 1.3], [56, 2.2], [57.8, 1.7], [60.5, 2.6], [64, 3], [ENDE, 2.8]], t);
export const kpBei = t => kurve([[STOSS, 2], [51.3, 4.7], [54, 5.3], [57, 6.4], [60, 7.6], [64, 8], [ENDE, 7.7]], t);
/* Sonnenwind hinter der Stoßfront: erst dicht und verwirbelt, dann die Wolke selbst (ab 10:36 UT) */
export const dichteBei = t => t < STOSS - .3 ? .3 : kurve([[56, 1], [57.5, .72], [ENDE, .62]], t);
export const tempoBei = t => kurve([[STOSS - .1, 1], [STOSS + .1, 1.45]], t);
export const zustandKp = s => kurve([[0, 2], [1, 5], [2, 6.8], [3, 8]], s);

/* Magnetopause und Bugstoßwelle als r = r0 · (2 / (1 + cos θ))^α (Form nach Shue u. a. 1998), an die gerechneten Feldlinien angepasst */
export const GRENZE = { r0: [11.4, 8.9, 8.9, 8.8], a: [.55, .58, .58, .58], stoss: 1.3, stossA: .82 };
export const grenzeBei = s => { const i = klemm(Math.floor(s), 0, 2), f = klemm(s - i, 0, 1); return { r0: misch(GRENZE.r0[i], GRENZE.r0[i + 1], f), a: misch(GRENZE.a[i], GRENZE.a[i + 1], f) }; };

/* Polarlichtoval nach Starkov, zitiert in Sigernes u. a. 2011: Abstand vom magnetischen Pol in Grad, je Rand und Ortszeit.
   Zeilen: A0, A1, α1, A2, α2, A3, α3; Spalten: Potenzen von log10|AL| */
const OVAL = [
  [[-.07, 24.54, -12.53, 2.15], [-10.06, 19.83, -9.33, 1.24], [-6.61, 10.17, -5.8, 1.19], [-4.44, 7.47, -3.01, .25], [6.37, -1.1, .34, -.38], [-3.77, 7.9, -4.73, .91], [-4.48, 10.16, -5.87, .98]],
  [[1.61, 23.21, -10.97, 2.03], [-9.59, 17.78, -7.2, .96], [-2.22, 1.5, -.58, .08], [-12.07, 17.49, -7.96, 1.15], [-23.98, 42.79, -26.96, 5.56], [-6.56, 11.44, -6.73, 1.31], [-20.07, 36.67, -24.2, 5.11]],
  [[3.44, 29.77, -16.38, 3.35], [-2.41, 7.89, -4.32, .87], [-1.68, -2.48, 1.58, -.28], [-.74, 3.94, -3.09, .72], [8.69, -20.73, 13.03, -2.14], [-2.12, 3.24, -1.67, .31], [8.61, -5.34, -1.36, .76]]];
export function ovalWerte(kp) { const l = Math.log10(18 - 12.3 * kp + 27.2 * kp * kp - 2 * kp ** 3); return OVAL.map(r => r.map(([a, b, c, d]) => a + b * l + c * l * l + d * l ** 3)); }
export const ovalRand = (w, mlt) => w[0] + w[1] * Math.cos(15 * RAD * (mlt + w[2])) + w[3] * Math.cos(15 * RAD * (2 * mlt + w[4])) + w[5] * Math.cos(15 * RAD * (3 * mlt + w[6]));

/* Bahnen des Sonnenwinds um das Magnetfeld, rundum gleich: je Abstand b von der Achse eine Zeile, je Zeitschritt [x, ρ, Hitze, gültig].
   Zwischen Stoßwelle und Magnetopause bleibt der Fluss erhalten: ρ² = ρm² + (b/ρs)² (ρs² − ρm²). Gerechnet für r0 = 10, das Bild streckt sie. */
export const BAHNEN = 96, SCHRITTE = 256, B_WEIT = 42, X_VORN = 60, X_HINTEN = -80, DAUER = 210;   // Zeit in Erdradien bei freiem Sonnenwind
export function windBahnen() {
  const N = 4200, dx = (X_VORN - X_HINTEN) / N, rand = (r0, a) => { const f = new Float32Array(N + 1); let i = 0; for (let k = 0; k < 40000 && i <= N; k++) { const t = k / 40000 * 3.05, r = r0 * (2 / (1 + Math.cos(t))) ** a, x = r * Math.cos(t), y = r * Math.sin(t); while (i <= N && X_VORN - i * dx >= x) { f[i] = k ? y : 0; i++; } } while (i <= N) { f[i] = f[i - 1]; i++; } return f; };
  const pause = rand(10, .57), stoss = rand(10 * GRENZE.stoss, GRENZE.stossA), aus = new Float32Array(BAHNEN * SCHRITTE * 4);
  for (let z = 0; z < BAHNEN; z++) {
    const b = Math.sqrt((z + .5) / BAHNEN) * B_WEIT; let t = 0, k = 0, x0 = X_VORN, r0 = b;
    for (let i = 0; i <= N && k < SCHRITTE; i++) {
      const x = X_VORN - i * dx, s = stoss[i], m = pause[i], drin = s > b, r = drin ? Math.sqrt(m * m + (b / s) ** 2 * (s * s - m * m)) : b, w = Math.atan2(r, x);
      const v = drin ? misch(.24, .92, weich(0, 2, w)) : 1; t += Math.hypot(x - x0, r - r0) / v; x0 = x; r0 = r;
      while (k < SCHRITTE && k / (SCHRITTE - 1) * DAUER <= t) { aus.set([x, r, drin ? 1 - .75 * weich(.2, 2.1, w) : 0, 1], (z * SCHRITTE + k) * 4); k++; }
    }
    for (; k < SCHRITTE; k++) aus.set([X_HINTEN, r0, 0, 0], (z * SCHRITTE + k) * 4);
  }
  return aus;
}
/* Teilsturm: Der Schweif wird gedehnt, dann reißen die Feldlinien und schnappen zurück. dehnung 0 bis 1, schub = Teilchen, die danach zur Erde fliegen */
export const TAKT = 11;
export function teilsturm(t) { const p = ((t % TAKT) + TAKT) % TAKT / TAKT; return { p, dehnung: p < .62 ? weich(0, .62, p) : 1 - weich(.62, .7, p), schub: p < .62 ? .25 * (1 - p / .62) : Math.exp(-(((p - .74) / .14) ** 2)), riss: Math.exp(-(((p - .64) / .035) ** 2)) }; }

/* Text unter dem Bild und Uhrzeit */
export const SATZ = t => t < 3 ? "Ausbruch auf der Sonne" : t < NAH ? "Unterwegs zur Erde" : t < 51.1 ? "Der Sturm trifft auf das Magnetfeld" : t < 58 ? "Das Magnetfeld lenkt ihn um die Erde" : t < 65 ? "Hinter der Erde reißen Feldlinien und verbinden sich neu" : "Teilchen rasen in die Luft: Polarlicht";
export function uhr(t, genau = 5) { const m = Math.round((3 + t) * 60 / genau) * genau, tag = Math.floor(m / 1440); return `${15 + tag}. März 2015, ${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")} Uhr`; }
