/* Ablauf und Zahlen zum Magnetfeld-Modell, ohne Grafik. Vorbild ist der Sturm vom 17. März 2015 („St. Patrick’s Day“, Wu u. a. 2016).
   T = Stunden seit dem Ausbruch am 15. März 2015 um 3 Uhr MEZ (2 Uhr UT). Längen in Erdradien, +X zeigt zur Sonne. */
export const RAD = Math.PI / 180, ENDE = 72, STOSS = 50.75;          // Stoßfront erreicht die Erde am 17. März um 4:45 UT
export const SONNE_X = 51, SONNE_R = 12.6, O = .33;                   // Sonne viel näher und kleiner; O = Maßstab des Magnetfelds, damit die Erde groß genug ist
export const klemm = (x, a, b) => Math.min(Math.max(x, a), b), misch = (a, b, t) => a + (b - a) * t, weich = (a, b, x) => { const t = klemm((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/* stückweise gerade Kurve durch [x, y]-Punkte */
export const kurve = (p, x) => { if (x <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (x <= p[i][0]) return misch(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p[p.length - 1][1]; };

/* Regler (0 bis 1) → T: die Reise geht schnell, das Auftreffen langsam */
const ACHSE = [[0, 0], [.07, 3], [.3, 50.7], [.42, 50.95], [.52, 58], [.72, 64], [1, ENDE]];
export const zeitBei = u => kurve(ACHSE, u), reglerBei = t => kurve(ACHSE.map(([a, b]) => [b, a]), t);
/* Vorderkante der Sonnenwolke: bis kurz vor der Erde im verkürzten Abstand, dann in echtem Tempo (600 km/s = 339 Erdradien je Stunde) */
const NAH = STOSS - 10 / 339;
export const front = t => t <= NAH ? misch(SONNE_X - SONNE_R, 20, t / NAH) : 20 - (t - NAH) * 339;
/* Zustand des Magnetfelds, 0 = ruhig bis 3 = Hauptteil des Sturms (Zustände aus tools/modell_magnetfeld.py), nach dem Verlauf des Dst-Werts:
   zusammengedrückt, −80 nT gegen 10 Uhr UT, kurze Erholung, −223 nT spät am Abend */
export const zustand = t => kurve([[STOSS - .01, 0], [STOSS + .06, 1], [54, 1.3], [56, 2.2], [57.8, 1.7], [60.5, 2.6], [64, 3], [ENDE, 2.8]], t);
export const kpBei = t => kurve([[STOSS, 2], [51.3, 4.7], [54, 5.3], [57, 6.4], [60, 7.6], [64, 8], [ENDE, 7.7]], t);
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

/* Ein Strom des Sonnenwinds von der Sonne um das Magnetfeld herum, rundum gleich: Punkte [x, Abstand von der Achse, Laufzeit, Hitze].
   b = Abstand von der Achse vor dem Magnetfeld. Zwischen Stoßwelle und Magnetopause bleibt der Fluss erhalten: ρ² = ρm² + (b/ρs)² (ρs² − ρm²). Gerechnet für r0 = 10, das Bild streckt */
export function strom(b, punkte = 72) {
  const rand = (x, r0, a) => { if (x >= r0) return 0; let u = 0, o = 3.1; for (let i = 0; i < 40; i++) { const t = (u + o) / 2; if (r0 * (2 / (1 + Math.cos(t))) ** a * Math.cos(t) > x) u = t; else o = t; } return r0 * (2 / (1 + Math.cos(u))) ** a * Math.sin(u); };
  const w0 = b / 18 * .8, xs = SONNE_X - SONNE_R * Math.cos(w0), rs = SONNE_R * Math.sin(w0), N = 900, HINTEN = -62, weg = []; let t = 0, x0 = xs, r0 = rs;
  for (let i = 0; i <= N; i++) {
    const x = misch(xs, HINTEN, i / N), s = rand(x, 10 * GRENZE.stoss, GRENZE.stossA), m = rand(x, 10, .57), frei = misch(rs, b, 1 - (1 - klemm((xs - x) / (xs - 13), 0, 1)) ** 1.7), drin = s > frei, r = drin ? Math.sqrt(m * m + (b / s) ** 2 * (s * s - m * m)) : frei, w = Math.atan2(r, x);
    t += Math.hypot(x - x0, r - r0) / (drin ? misch(.35, .92, weich(0, 2, w)) : 1); x0 = x; r0 = r; weg.push([x, r, t, drin ? 1 - .75 * weich(.2, 2.1, w) : 0]);
  }
  /* gleich lange Stücke, damit enge Bögen rund bleiben */
  const l = [0]; for (let i = 1; i <= N; i++) l.push(l[i - 1] + Math.hypot(weg[i][0] - weg[i - 1][0], weg[i][1] - weg[i - 1][1]) * (Math.abs(weg[i][0]) < 16 ? 3 : 1)); let k = 0;
  return Array.from({ length: punkte }, (_, i) => { const z = i / (punkte - 1) * l[N]; while (k < N - 1 && l[k + 1] < z) k++; const f = klemm((z - l[k]) / (l[k + 1] - l[k]), 0, 1); return weg[k].map((v, n) => misch(v, weg[k + 1][n], f)); });
}
/* Teilsturm: Der Schweif wird gedehnt, dann reißen die Feldlinien und schnappen zurück. dehnung 0 bis 1, schub = Teilchen, die danach zur Erde fliegen */
export const TAKT = 11;
export function teilsturm(t) { const p = ((t % TAKT) + TAKT) % TAKT / TAKT; return { p, dehnung: p < .62 ? weich(0, .62, p) : 1 - weich(.62, .7, p), schub: p < .62 ? .25 * (1 - p / .62) : Math.exp(-(((p - .74) / .14) ** 2)), riss: Math.exp(-(((p - .64) / .035) ** 2)) }; }

/* Text unter dem Bild und Uhrzeit */
export const SATZ = t => t < 4 ? "Die Sonne schleudert eine riesige Wolke ins All" : t < NAH ? "Die Wolke fliegt zur Erde, etwa zwei Tage lang" : t < 51.3 ? "Das Magnetfeld schützt die Erde wie ein Schild" : t < 58 ? "Die meisten Teilchen fliegen außen vorbei" : t < 65 ? "Einige Teilchen flitzen von hinten zu den Polen" : "Dort bringen sie die Luft zum Leuchten: Polarlicht";
export function uhr(t, genau = 5) { const m = Math.round((3 + t) * 60 / genau) * genau, tag = Math.floor(m / 1440); return `${15 + tag}. März 2015, ${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")} Uhr`; }
