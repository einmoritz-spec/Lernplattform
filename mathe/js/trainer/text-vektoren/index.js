// Textaufgaben: Vektoren im Raum (Drohne, Flugzeug, Dach, Schatten, Zelt)

import { zahlSchritt as Z, wahl, zufall, zt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const sub = (a, b) => a.map((x, i) => x - b[i]);
const add = (a, b) => a.map((x, i) => x + b[i]);
const mul = (k, a) => a.map((x) => k * x);
const betrag = (a) => Math.hypot(...a);
const skalar = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const grad = (a, b) => (Math.acos(skalar(a, b) / (betrag(a) * betrag(b))) * 180) / Math.PI;
const pkt = (n, p) => `${n}\\left(${p.map((x) => zt(x)).join(' \\mid ')}\\right)`;
const vek = (v) => `\\begin{pmatrix} ${v.map((x) => zt(x)).join(' \\\\ ')} \\end{pmatrix}`;
const fa = (soll, v, hinweis) => (Math.abs(v - soll) > 0.02 ? [{ werte: [v], hinweis }] : []);
const fa3 = (soll, v, hinweis) => (v.some((x, i) => Math.abs(x - soll[i]) > 0.02) ? [{ werte: v, hinweis }] : []);
const pk = (x) => (x < 0 ? `(${zt(x)})` : zt(x));
const nz = (lo, hi) => { let x = 0; while (!x) x = zufall(lo, hi); return x; };

// Schritt mit drei Koordinaten
const drei = (titel, frage, namen, soll, tipps, loesung, nach = '', falsch = []) =>
  Z({ titel, frage, felder: soll.map((s, i) => ({ label: `${namen[i]} =`, soll: s, nach })), tipps, loesung, falsch });
const eins = (titel, frage, label, soll, tipps, loesung, nach = '', falsch = []) => Z({ titel, frage, felder: [{ label, soll, nach }], tipps, loesung, falsch });

function drohne() {
  const A = [zufall(0, 20), zufall(0, 20), zufall(0, 5)];
  const B = add(A, [nz(-40, 40), nz(-40, 40), zufall(10, 30)]);
  const AB = sub(B, A), d = betrag(AB), M = mul(0.5, add(A, B));
  return {
    text: `Eine Drohne startet im Punkt \\(${pkt('A', A)}\\) und soll ein Paket zum Punkt \\(${pkt('B', B)}\\) bringen (Angaben in Metern).`,
    raum: (g) => [{ art: 'punkt', p: A, name: 'A', farbe: '#0f172a' }, { art: 'punkt', p: B, name: 'B', farbe: '#0f172a' }, ...(g.has('t0') ? [{ art: 'vektor', von: A, v: AB, farbe: '#2563eb', name: 'AB' }] : []), ...(g.has('t2') ? [{ art: 'punkt', p: M, name: 'M', farbe: '#0d9488' }] : [])],
    teile: [
      drei('Flugvektor', 'Gib den Vektor \\(\\overrightarrow{AB}\\) an, um den die Drohne verschoben wird.', ['v_1', 'v_2', 'v_3'], AB, ['„Spitze minus Fuß“: \\(\\overrightarrow{AB} = B - A\\)', `Koordinatenweise rechnen, z. B. die erste: \\(${zt(B[0])} - ${pk(A[0])}\\).`], `\\(\\overrightarrow{AB} = ${vek(AB)}\\)`, '', [{ werte: sub(A, B), hinweis: 'Falsche Richtung: Ziel minus Start rechnen.' }, ...fa3(AB, add(A, B), 'Für den Verbindungsvektor wird subtrahiert (Ziel minus Start), nicht addiert.')]),
      eins('Flugstrecke', 'Wie lang ist die direkte Flugstrecke? (zwei Nachkommastellen)', 'd \\approx', d, ['\\(|\\vec v| = \\sqrt{v_1^2 + v_2^2 + v_3^2}\\)', `Setze die Koordinaten von \\(\\overrightarrow{AB}\\) ein: \\(\\sqrt{${AB.map((x) => `${x < 0 ? `(${x})` : x}^2`).join(' + ')}}\\) – alle drei Koordinaten, auch die Höhe.`], `\\(d = \\sqrt{${AB.map((x) => `${x < 0 ? `(${x})` : x}^2`).join(' + ')}} \\approx ${zt(d)}\\text{ m}\\)`, '\\text{ m}',
        [...fa(d, d * d, 'Das ist die Summe der Quadrate – noch die Wurzel ziehen.'), ...fa(d, Math.hypot(AB[0], AB[1]), 'Das ist nur die Strecke am Boden. Die Drohne steigt auch: die dritte Koordinate gehört in die Rechnung.'), ...fa(d, AB.reduce((s, x) => s + Math.abs(x), 0), 'Der Betrag eines Vektors ist keine Summe der Koordinaten: quadrieren, addieren, Wurzel ziehen.')]),
      drei('Zwischenstopp', 'Auf halber Strecke soll die Drohne kurz anhalten. Wo ist das?', ['x', 'y', 'z'], M, ['Mittelpunkt: \\(M = \\frac{1}{2}(A + B)\\)', `Rechne jede Koordinate einzeln, z. B. \\(x = \\frac{${zt(A[0])} + ${pk(B[0])}}{2}\\).`], `\\(${pkt('M', M)}\\)`, '', [...fa3(M, add(A, B), 'Das ist die Summe der Ortsvektoren – noch durch 2 teilen.'), ...fa3(M, mul(0.5, AB), 'Das ist der halbe Flugvektor, also ein Vektor, kein Punkt. Der Mittelpunkt ist \\(\\frac{1}{2}(A + B)\\) (oder \\(A + \\frac{1}{2}\\overrightarrow{AB}\\)).')]),
    ],
  };
}

function flugzeug() {
  const P = [zufall(-10, 10), zufall(-10, 10), 0];
  const v = [nz(-8, 8), nz(-8, 8), wahl([0.2, 0.25, 0.4, 0.5])];
  const t = wahl([3, 4, 5, 6]), h = wahl([4, 5, 6, 8]);
  const Pt = add(P, mul(t, v)), th = h / v[2], kmh = betrag(v) * 60;
  return {
    text: `Ein Flugzeug hebt im Punkt \\(${pkt('P', P)}\\) ab und fliegt geradlinig. Pro Minute ändert sich seine Position um \\(\\vec v = ${vek(v)}\\) (Angaben in km).`,
    raum: (g) => [{ art: 'punkt', p: P, name: 'P', farbe: '#0f172a' }, { art: 'gerade', p: P, v, farbe: '#2563eb' }, ...(g.has('t0') ? [{ art: 'punkt', p: Pt, name: 'Q', farbe: '#e11d48' }] : [])],
    teile: [
      drei('Position', `Wo befindet sich das Flugzeug nach ${t} Minuten?`, ['x', 'y', 'z'], Pt, [`\\(\\vec x = \\vec p + t \\cdot \\vec v\\) mit \\(t = ${t}\\)`, `Rechne koordinatenweise, z. B. \\(x = ${zt(P[0])} + ${t} \\cdot ${pk(v[0])}\\).`], `\\(${pkt('Q', Pt)}\\)`, '', [...fa3(Pt, add(P, v), `Das ist die Position nach nur einer Minute. Der Vektor \\(\\vec v\\) gilt pro Minute – also mit \\(t = ${t}\\) multiplizieren.`), ...fa3(Pt, mul(t, v), 'Das ist nur die zurückgelegte Strecke. Die Position ist Startpunkt plus \\(t \\cdot \\vec v\\).')]),
      eins('Reiseflughöhe', `Nach wie vielen Minuten erreicht es eine Höhe von ${h} km?`, 't =', th, [`Nur die dritte Koordinate betrachten: \\(${zt(v[2])} \\cdot t = ${h}\\)`, 'Löse die Gleichung nach \\(t\\): Die Höhe wird durch den Anstieg pro Minute geteilt.'], `\\(t = ${h} : ${zt(v[2])} = ${zt(th)}\\text{ min}\\)`, '\\text{ min}', [...fa(th, h * v[2], 'Multipliziert statt dividiert: Gesucht ist, wie oft der Anstieg pro Minute in die Höhe passt.')]),
      eins('Geschwindigkeit', 'Wie schnell ist das Flugzeug in km/h? (zwei Nachkommastellen)', 'v \\approx', kmh, ['Länge des Vektors = km pro Minute, dann mal 60.', `Erst \\(|\\vec v| = \\sqrt{${v.map((x) => `${pk(x)}^2`).join(' + ')}}\\) berechnen, dann mit 60 multiplizieren.`], `\\(|\\vec v| \\approx ${zt(betrag(v), 4)}\\,\\tfrac{\\text{km}}{\\text{min}} \\Rightarrow v \\approx ${zt(kmh)}\\,\\tfrac{\\text{km}}{\\text{h}}\\)`, '\\text{ km/h}',
        [{ werte: [betrag(v)], hinweis: 'Das ist die Geschwindigkeit pro Minute – noch in km/h umrechnen.' }, ...fa(kmh, betrag(v) / 60, 'Falsch herum umgerechnet: Eine Stunde hat 60 Minuten, also mit 60 multiplizieren.'), ...fa(kmh, Math.hypot(v[0], v[1]) * 60, 'Die Steigung (dritte Koordinate) gehört zur Geschwindigkeit dazu – die Länge des ganzen Vektors nehmen.')]),
    ],
  };
}

function dach() {
  const b = wahl([8, 10, 12]), l = wahl([10, 12, 14]), hw = wahl([3, 4, 5]), hf = hw + wahl([2, 3, 4]);
  const T = [0, 0, hw], F = [0, b / 2, hf], T2 = [l, 0, hw];
  const s = sub(F, T), lang = betrag(s), neig = grad(s, [0, 1, 0]);
  return {
    text: `Ein Haus mit Satteldach ist ${l} m lang und ${b} m breit. Die Traufe (unterer Dachrand) liegt bei \\(${pkt('T', T)}\\), der First beginnt bei \\(${pkt('F', F)}\\) (Angaben in m).`,
    raum: (g) => {
      const T3 = [0, b, hw], F2 = [l, b / 2, hf], T4 = [l, b, hw], st = (p, q) => ({ art: 'strecke', a: p, b: q, farbe: '#64748b' });
      return [{ art: 'dreieck', ecken: [T, F, T3], farbe: '#e11d48' }, { art: 'dreieck', ecken: [T2, F2, T4], farbe: '#e11d48' },
        st(T, T2), st(F, F2), st(T3, T4), ...[[0, 0], [0, b], [l, 0], [l, b]].map(([x, y]) => st([x, y, 0], [x, y, hw])),
        ...(g.has('t0') ? [{ art: 'vektor', von: T, v: s, farbe: '#2563eb', name: 'TF' }] : []), { art: 'punkt', p: T, name: 'T', farbe: '#0f172a' }, { art: 'punkt', p: F, name: 'F', farbe: '#0f172a' }];
    },
    teile: [
      eins('Sparrenlänge', 'Wie lang ist ein Dachsparren von der Traufe bis zum First? (zwei Nachkommastellen)', 's \\approx', lang, ['Länge von \\(\\overrightarrow{TF}\\)', `Bilde \\(\\overrightarrow{TF} = F - T = ${vek(s)}\\) und davon den Betrag (alle drei Koordinaten).`], `\\(\\overrightarrow{TF} = ${vek(s)},\\ |\\overrightarrow{TF}| \\approx ${zt(lang)}\\text{ m}\\)`, '\\text{ m}', [...fa(lang, b / 2, 'Das ist nur die waagerechte Strecke. Der Sparren steigt auch an: die Höhe gehört in die Rechnung.'), ...fa(lang, hf - hw, 'Das ist nur der Höhenunterschied. Der Sparren verläuft schräg: Breite und Höhe zusammen.'), ...fa(lang, b / 2 + (hf - hw), 'Die Längen werden nicht addiert, sondern mit dem Satz des Pythagoras (Betrag) zusammengesetzt.')]),
      eins('Dachneigung', 'Wie groß ist die Dachneigung (Winkel zwischen Sparren und Waagerechter)? (zwei Nachkommastellen)', '\\alpha \\approx', neig, ['Winkel zwischen \\(\\overrightarrow{TF}\\) und der waagerechten Richtung \\((0 \\mid 1 \\mid 0)\\): \\(\\cos\\alpha = \\frac{\\vec a \\cdot \\vec b}{|\\vec a| \\cdot |\\vec b|}\\)', `Hier ist \\(\\vec a = \\overrightarrow{TF} = ${vek(s)}\\) und \\(\\vec b = (0 \\mid 1 \\mid 0)\\). Zum Schluss mit \\(\\cos^{-1}\\) den Winkel bestimmen (Taschenrechner auf Grad).`],
        `\\(\\cos\\alpha = \\frac{${zt(b / 2)}}{${zt(lang)}} \\Rightarrow \\alpha \\approx ${zt(neig)}^\\circ\\)`, '^\\circ', [{ werte: [90 - neig], hinweis: 'Das ist der Winkel zur Senkrechten.' }, ...fa(neig, 90, 'Das wäre der Winkel zur Hausrichtung (x-Achse). Gemeint ist die Querrichtung \\((0 \\mid 1 \\mid 0)\\), in der der Sparren ansteigt.'), ...fa(neig, (neig * Math.PI) / 180, 'Der Taschenrechner steht auf Bogenmaß (RAD). Auf Grad (DEG) umstellen.')]),
      eins('Dachfläche', 'Wie groß ist eine Dachseite? (zwei Nachkommastellen)', 'A \\approx', lang * l, ['Rechteck: Sparrenlänge mal Hauslänge.', `Nimm die Sparrenlänge aus a) und multipliziere mit der Hauslänge \\(${l}\\text{ m}\\).`], `\\(A \\approx ${zt(lang)} \\cdot ${l} = ${zt(lang * l)}\\text{ m}^2\\)`, '\\text{ m}^2', [...fa(lang * l, b * l, 'Das ist die Grundfläche des Hauses. Das Dach ist geneigt und deshalb größer: Sparrenlänge statt Breite nehmen.'), ...fa(lang * l, 2 * lang * l, 'Das sind beide Dachseiten. Gefragt ist eine Dachseite.')]),
    ],
  };
}

function schatten() {
  const F = [zufall(-5, 5), zufall(-5, 5), 0], h = wahl([6, 8, 10, 12]);
  const S = add(F, [0, 0, h]);
  const v = [nz(-4, 4), nz(-4, 4), -wahl([2, 4, 5])];
  const t = -h / v[2], P = add(S, mul(t, v)), lang = betrag(sub(P, F));
  return {
    text: `Ein ${h} m hoher Fahnenmast steht senkrecht im Punkt \\(${pkt('F', F)}\\) auf ebenem Boden (\\(z = 0\\)). Die Sonnenstrahlen fallen in Richtung \\(\\vec v = ${vek(v)}\\) ein.`,
    raum: (g) => [{ art: 'strecke', a: F, b: S, farbe: '#334155' }, { art: 'punkt', p: F, name: 'F', farbe: '#0f172a' }, ...(g.has('t0') ? [{ art: 'punkt', p: S, name: 'S', farbe: '#0f172a' }] : []), ...(g.has('t1') ? [{ art: 'vektor', von: S, v: mul(t, v), farbe: '#d97706' }, { art: 'punkt', p: P, name: 'P', farbe: '#e11d48' }] : []), ...(g.has('t2') ? [{ art: 'strecke', a: F, b: P, gestrichelt: true, farbe: '#94a3b8' }] : [])],
    teile: [
      drei('Mastspitze', 'Welche Koordinaten hat die Mastspitze \\(S\\)?', ['x', 'y', 'z'], S, ['Vom Fußpunkt aus senkrecht nach oben.', `Die Spitze liegt genau über \\(F\\): \\(x\\) und \\(y\\) bleiben gleich. Wie verändert sich \\(z\\) bei ${h} m Höhe?`], `\\(${pkt('S', S)}\\)`, '', [...fa3(S, F, 'Das ist der Fußpunkt am Boden. Die Spitze liegt um die Masthöhe höher.')]),
      drei('Schattenpunkt', 'Wo trifft der Schatten der Mastspitze auf den Boden?', ['x', 'y', 'z'], P, [`Gerade \\(\\vec x = \\vec s + t \\vec v\\); die dritte Koordinate muss 0 sein: \\(${h} ${v[2]}t = 0\\)`, `Löse nach \\(t\\) auf und setze es in \\(x\\) und \\(y\\) ein, z. B. \\(x = ${zt(S[0])} + t \\cdot ${pk(v[0])}\\).`], `\\(t = ${zt(t)} \\Rightarrow ${pkt('P', P)}\\)`, '', [...fa3(P, add(S, v), 'Das ist der Strahl nach nur einem Schritt (\\(t = 1\\)). \\(t\\) muss so gewählt werden, dass \\(z = 0\\) wird.'), ...fa3(P, add(S, mul(-t, v)), 'Vorzeichen von \\(t\\): Der Strahl läuft nach unten, \\(t\\) ist positiv und wird zu \\(\\vec s\\) addiert.'), ...fa3(P, F, 'Das ist der Fußpunkt. Der Schatten der Spitze liegt entlang der Strahlrichtung versetzt.')]),
      eins('Schattenlänge', 'Wie lang ist der Schatten des Mastes? (zwei Nachkommastellen)', 'l \\approx', lang, ['Abstand vom Fußpunkt \\(F\\) zum Schattenpunkt \\(P\\).', 'Bilde \\(\\overrightarrow{FP} = P - F\\); beide Punkte liegen auf dem Boden, die dritte Koordinate ist 0.'], `\\(l = |\\overrightarrow{FP}| \\approx ${zt(lang)}\\text{ m}\\)`, '\\text{ m}', [...fa(lang, betrag(mul(t, v)), 'Das ist die Länge des Lichtstrahls von der Spitze zum Boden. Der Schatten liegt am Boden: Abstand von \\(F\\) zu \\(P\\).'), ...fa(lang, Math.hypot(v[0], v[1]), 'Das ist nur die Richtung pro Schritt. Es fehlt der Faktor \\(t\\), mit dem der Strahl den Boden erreicht.')]),
    ],
  };
}

function zweiFlugzeuge() {
  const A = [0, 0, wahl([8, 9, 10])], u = [wahl([6, 8, 10]), nz(-3, 3), 0];
  const B = [zufall(20, 40), zufall(-30, -10), wahl([10, 11, 12])], w = [nz(-6, 2), wahl([6, 8, 10]), 0];
  const t = wahl([2, 3]);
  const d0 = betrag(sub(B, A)), dt = betrag(sub(add(B, mul(t, w)), add(A, mul(t, u)))), win = grad(u, w);
  return {
    text: `Die Fluglotsin beobachtet zwei Flugzeuge. Flugzeug 1 ist im Punkt \\(${pkt('A', A)}\\) und fliegt pro Minute um \\(\\vec u = ${vek(u)}\\), Flugzeug 2 ist im Punkt \\(${pkt('B', B)}\\) und fliegt pro Minute um \\(\\vec w = ${vek(w)}\\) (Angaben in km).`,
    raum: [{ art: 'gerade', p: A, v: u, farbe: '#2563eb' }, { art: 'gerade', p: B, v: w, farbe: '#e11d48' }, { art: 'punkt', p: A, name: 'A', farbe: '#2563eb' }, { art: 'punkt', p: B, name: 'B', farbe: '#e11d48' }],
    teile: [
      eins('Abstand jetzt', 'Wie weit sind die Flugzeuge gerade voneinander entfernt? (zwei Nachkommastellen)', 'd \\approx', d0, ['\\(d = |\\overrightarrow{AB}|\\)', `Bilde \\(\\overrightarrow{AB} = B - A = ${vek(sub(B, A))}\\) und davon den Betrag.`], `\\(d = |${vek(sub(B, A))}| \\approx ${zt(d0)}\\text{ km}\\)`, '\\text{ km}', [...fa(d0, d0 * d0, 'Das ist die Summe der Quadrate – noch die Wurzel ziehen.'), ...fa(d0, Math.hypot(B[0] - A[0], B[1] - A[1]), 'Das ist nur der Abstand am Boden (von oben gesehen). Der Höhenunterschied gehört in die Rechnung.')]),
      eins('Abstand später', `Wie weit sind sie nach ${t} Minuten voneinander entfernt? (zwei Nachkommastellen)`, 'd \\approx', dt, [`Beide Positionen nach ${t} Minuten berechnen, dann den Abstand.`, `\\(A' = A + ${t} \\cdot \\vec u\\) und \\(B' = B + ${t} \\cdot \\vec w\\); dann \\(|\\overrightarrow{A'B'}|\\) bilden.`],
        `\\(A' = ${pkt('', add(A, mul(t, u)))},\\ B' = ${pkt('', add(B, mul(t, w)))},\\ d \\approx ${zt(dt)}\\text{ km}\\)`, '\\text{ km}', [...fa(dt, d0, `Das ist der Abstand zu Beginn. Nach ${t} Minuten haben sich beide Flugzeuge bewegt.`), ...fa(dt, betrag(sub(add(B, mul(t, w)), A)), 'Nur Flugzeug 2 wurde bewegt. Beide Flugzeuge fliegen weiter und ändern ihre Position.'), ...fa(dt, betrag(sub(B, add(A, mul(t, u)))), 'Nur Flugzeug 1 wurde bewegt. Beide Flugzeuge fliegen weiter und ändern ihre Position.')]),
      eins('Kurswinkel', 'Unter welchem Winkel kreuzen sich die Flugrichtungen? (zwei Nachkommastellen)', '\\alpha \\approx', win, ['\\(\\cos\\alpha = \\frac{\\vec u \\cdot \\vec w}{|\\vec u| \\cdot |\\vec w|}\\)', `Zähler: \\(\\vec u \\cdot \\vec w = ${u.map((x, i) => `${pk(x)} \\cdot ${pk(w[i])}`).join(' + ')}\\). Nenner: die beiden Beträge multiplizieren. Dann \\(\\cos^{-1}\\).`], `\\(\\cos\\alpha = \\frac{${skalar(u, w)}}{${zt(betrag(u))} \\cdot ${zt(betrag(w))}} \\Rightarrow \\alpha \\approx ${zt(win)}^\\circ\\)`, '^\\circ', [...fa(win, 180 - win, 'Das ist der Nebenwinkel (der Winkel zwischen \\(\\vec u\\) und \\(-\\vec w\\)). Gefragt ist der Winkel zwischen den Richtungen \\(\\vec u\\) und \\(\\vec w\\) selbst.'), ...fa(win, 90 - win, 'Das ist der Komplementwinkel (Sinus statt Kosinus). Beim Skalarprodukt gehört der Kosinus zum Winkel.'), ...fa(win, (win * Math.PI) / 180, 'Der Taschenrechner steht auf Bogenmaß (RAD). Auf Grad (DEG) umstellen.')]),
    ],
  };
}

function zelt() {
  const a = wahl([2, 3, 4]), h = wahl([2, 3, 4]);
  const E = [[0, 0, 0], [2 * a, 0, 0], [2 * a, 2 * a, 0], [0, 2 * a, 0]], S = [a, a, h];
  const k = sub(S, E[0]), kl = betrag(k), win = grad(k, [a, a, 0]), V = (4 * a * a * h) / 3;
  return {
    text: `Ein Zelt hat die Form einer Pyramide mit quadratischer Grundfläche. Die Ecken des Bodens sind \\(${pkt('A', E[0])}\\), \\(${pkt('B', E[1])}\\), \\(${pkt('C', E[2])}\\), \\(${pkt('D', E[3])}\\), die Spitze ist \\(${pkt('S', S)}\\) (Angaben in m).`,
    raum: [{ art: 'dreieck', ecken: [E[0], E[1], S], farbe: '#16a34a' }, { art: 'dreieck', ecken: [E[1], E[2], S], farbe: '#16a34a' }, { art: 'dreieck', ecken: [E[2], E[3], S], farbe: '#16a34a' }, { art: 'dreieck', ecken: [E[3], E[0], S], farbe: '#16a34a' }, { art: 'punkt', p: S, name: 'S', farbe: '#0f172a' }, { art: 'punkt', p: E[0], name: 'A', farbe: '#0f172a' }],
    teile: [
      eins('Zeltstange', 'Wie lang ist eine Kante von einer Bodenecke zur Spitze? (zwei Nachkommastellen)', 'k \\approx', kl, ['Länge von \\(\\overrightarrow{AS}\\)', `Bilde \\(\\overrightarrow{AS} = S - A = ${vek(k)}\\) und davon den Betrag.`], `\\(\\overrightarrow{AS} = ${vek(k)},\\ |\\overrightarrow{AS}| \\approx ${zt(kl)}\\text{ m}\\)`, '\\text{ m}', [...fa(kl, betrag([a, a, 0]), 'Das ist nur die waagerechte Strecke vom Eckpunkt bis unter die Spitze. Die Höhe der Spitze gehört in die Rechnung.'), ...fa(kl, h, 'Das ist nur die Höhe des Zeltes. Die Kante verläuft schräg vom Boden zur Spitze.')]),
      eins('Neigung der Kante', 'Unter welchem Winkel steigt die Kante gegenüber dem Boden an? (zwei Nachkommastellen)', '\\alpha \\approx', win, ['Winkel zwischen \\(\\overrightarrow{AS}\\) und seinem „Schatten“ auf dem Boden \\((' + `${a} \\mid ${a} \\mid 0` + ')\\)', `Mit \\(\\overrightarrow{AS} = ${vek(k)}\\): \\(\\cos\\alpha = \\frac{\\overrightarrow{AS} \\cdot \\vec b}{|\\overrightarrow{AS}| \\cdot |\\vec b|}\\) mit \\(\\vec b = (${a} \\mid ${a} \\mid 0)\\).`], `\\(\\alpha \\approx ${zt(win)}^\\circ\\)`, '^\\circ', [{ werte: [90 - win], hinweis: 'Das ist der Winkel zur Senkrechten.' }, ...fa(win, (win * Math.PI) / 180, 'Der Taschenrechner steht auf Bogenmaß (RAD). Auf Grad (DEG) umstellen.')]),
      eins('Luftraum', 'Wie viel Luft ist im Zelt? (zwei Nachkommastellen)', 'V \\approx', V, ['\\(V = \\frac13 G h\\)', `Die Grundfläche ist ein Quadrat mit der Seitenlänge \\(|\\overrightarrow{AB}|\\) (von \\(A\\) bis \\(B\\)), die Höhe ist die \\(z\\)-Koordinate der Spitze \\(S\\).`], `\\(V = \\tfrac13 \\cdot ${2 * a}^2 \\cdot ${h} \\approx ${zt(V)}\\text{ m}^3\\)`, '\\text{ m}^3', [...fa(V, 3 * V, 'Der Faktor \\(\\frac13\\) der Pyramide fehlt: \\(V = \\frac13 G h\\).'), ...fa(V, (a * a * h) / 3, `Die Seitenlänge des Quadrats ist \\(${2 * a}\\text{ m}\\) (von \\(A\\) bis \\(B\\)), nicht \\(${a}\\text{ m}\\).`)]),
    ],
  };
}

const VORLAGEN = { leicht: [drohne, flugzeug], mittel: [flugzeug, dach, drohne, zelt], schwer: [schatten, zweiFlugzeuge, dach, zelt] };
const KARTE = artenAusKarte([{ id: 'drohne', titel: 'Drohnenflug', g: drohne }, { id: 'flugzeug', titel: 'Flugbahnen', g: [flugzeug, zweiFlugzeuge] }, { id: 'dach', titel: 'Dachflächen', g: dach }, { id: 'zelt', titel: 'Zelt', g: zelt }, { id: 'schatten', titel: 'Schatten', g: schatten }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
