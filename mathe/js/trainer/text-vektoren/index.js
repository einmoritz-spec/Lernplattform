// Textaufgaben: Vektoren im Raum (Drohne, Flugzeug, Dach, Schatten, Zelt)

import { zahlSchritt as Z, wahl, zufall, zt, r, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';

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
const eins = (titel, frage, label, soll, tipps, loesung, nach = '', falsch = [], tol) => Z({ titel, frage, felder: [{ label, soll, nach }], tipps, loesung, falsch, tol });
// Wer mit gerundeten Zwischenergebnissen weiterrechnet, soll trotzdem richtig liegen
const WINKEL_TOL = 0.1;
const gerundetTol = (faktor) => 0.011 + 0.005 * faktor;

function drohne(stufe) {
  const seil = wahl([true, false]);
  const A = [zufall(0, 20), zufall(0, 20), zufall(0, 5)];
  // leicht: ganzzahlige Länge
  const AB = stufe === 'leicht' ? wahl([[20, 10, 20], [12, 4, 3], [30, 20, 60], [40, 40, 20], [24, 32, 30], [18, 6, 27]]).map((x, i) => (i < 2 ? x * wahl([1, -1]) : x)) : [nz(-40, 40), nz(-40, 40), zufall(10, 30)];
  const B = add(A, AB), d = betrag(AB), M = mul(0.5, add(A, B));
  const tempo = wahl([4, 5, 8]), steig = (Math.asin(AB[2] / d) * 180) / Math.PI;
  const v = {
    text: seil ? `Das Tragseil einer Seilbahn verläuft geradlinig von der Talstation \\(${pkt('A', A)}\\) zur Bergstation \\(${pkt('B', B)}\\) (Angaben in Metern).` : `Eine Drohne startet im Punkt \\(${pkt('A', A)}\\) und soll ein Paket zum Punkt \\(${pkt('B', B)}\\) bringen (Angaben in Metern).`,
    raum: (g) => [{ art: 'punkt', p: A, name: 'A', farbe: '#0f172a' }, { art: 'punkt', p: B, name: 'B', farbe: '#0f172a' }, ...(g.has('t0') ? [{ art: 'vektor', von: A, v: AB, farbe: '#2563eb', name: 'AB' }] : []), ...(g.has('t2') ? [{ art: 'punkt', p: M, name: 'M', farbe: '#0d9488' }] : [])],
    teile: [
      drei('Richtungsvektor', `Gib den Vektor \\(\\overrightarrow{AB}\\) ${seil ? 'von der Tal- zur Bergstation' : 'vom Start zum Ziel'} an.`, ['v_1', 'v_2', 'v_3'], AB, ['„Spitze minus Fuß“: \\(\\overrightarrow{AB} = B - A\\)', `Koordinatenweise rechnen, z. B. die erste: \\(${zt(B[0])} - ${pk(A[0])}\\).`], `\\(\\overrightarrow{AB} = ${vek(AB)}\\)`, '', [{ werte: sub(A, B), hinweis: 'Falsche Richtung: Ziel minus Start rechnen.' }, ...fa3(AB, add(A, B), 'Für den Verbindungsvektor wird subtrahiert (Ziel minus Start), nicht addiert.')]),
      eins('Länge', `Wie lang ist ${seil ? 'das Seil' : 'die direkte Flugstrecke'}?${stufe === 'leicht' ? '' : ' (zwei Nachkommastellen)'}`, stufe === 'leicht' ? 'd =' : 'd \\approx', d, ['\\(|\\vec v| = \\sqrt{v_1^2 + v_2^2 + v_3^2}\\)', `Setze die Koordinaten von \\(\\overrightarrow{AB}\\) ein: \\(\\sqrt{${AB.map((x) => `${x < 0 ? `(${x})` : x}^2`).join(' + ')}}\\) – alle drei Koordinaten, auch die Höhe.`], `\\(d = \\sqrt{${AB.map((x) => `${x < 0 ? `(${x})` : x}^2`).join(' + ')}} ${stufe === 'leicht' ? '=' : '\\approx'} ${zt(d)}\\text{ m}\\)`, '\\text{ m}',
        [...fa(d, d * d, 'Das ist die Summe der Quadrate – noch die Wurzel ziehen.'), ...fa(d, Math.hypot(AB[0], AB[1]), 'Das ist nur die Strecke am Boden. Die Drohne steigt auch: die dritte Koordinate gehört in die Rechnung.'), ...fa(d, AB.reduce((s, x) => s + Math.abs(x), 0), 'Der Betrag eines Vektors ist keine Summe der Koordinaten: quadrieren, addieren, Wurzel ziehen.')]),
      drei('Mitte', seil ? 'In der Mitte des Seils steht eine Stütze. An welchem Punkt berührt sie das Seil?' : 'Auf halber Strecke soll die Drohne kurz anhalten. Wo ist das?', ['x', 'y', 'z'], M, ['Mittelpunkt: \\(M = \\frac{1}{2}(A + B)\\)', `Rechne jede Koordinate einzeln, z. B. \\(x = \\frac{${zt(A[0])} + ${pk(B[0])}}{2}\\).`], `\\(${pkt('M', M)}\\)`, '', [...fa3(M, add(A, B), 'Das ist die Summe der Ortsvektoren – noch durch 2 teilen.'), ...fa3(M, mul(0.5, AB), 'Das ist der halbe Flugvektor, also ein Vektor, kein Punkt. Der Mittelpunkt ist \\(\\frac{1}{2}(A + B)\\) (oder \\(A + \\frac{1}{2}\\overrightarrow{AB}\\)).')]),
    ],
  };
  if (stufe === 'leicht') v.teile = v.teile.slice(0, 2);
  if (stufe === 'schwer') v.teile.push(
    eins('Steigungswinkel', `Unter welchem Winkel ${seil ? 'steigt das Seil' : 'steigt die Drohne'} gegenüber der Waagerechten? (zwei Nachkommastellen)`, '\\alpha \\approx', steig, ['Vergleiche den Höhenunterschied mit der Länge aus b).', `\\(\\sin\\alpha = \\frac{v_3}{|\\vec v|}\\)`], `\\(\\sin\\alpha = \\frac{${AB[2]}}{${zt(d)}} \\Rightarrow \\alpha \\approx ${zt(steig)}^\\circ\\)`, '^\\circ', [{ werte: [90 - steig], hinweis: 'Das ist der Winkel zur Senkrechten.' }], WINKEL_TOL),
    eins('Fahrzeit', `${seil ? 'Die Kabine fährt' : 'Die Drohne fliegt'} mit \\(${tempo}\\,\\tfrac{\\text{m}}{\\text{s}}\\). Wie viele Sekunden braucht ${seil ? 'sie' : 'sie'} für die ganze Strecke? (zwei Nachkommastellen)`, 't \\approx', d / tempo, ['Zeit = Weg durch Geschwindigkeit.', `\\(t = ${zt(d)} : ${tempo}\\)`], `\\(t = \\frac{${zt(d)}}{${tempo}} \\approx ${zt(d / tempo)}\\text{ s}\\)`, '\\text{ s}', fa(d / tempo, d * tempo, 'Hier musst du teilen, nicht malnehmen.')));
  return v;
}

function flugzeug(stufe) {
  if (stufe === 'schwer' && wahl([true, false])) return zweiFlugzeuge();
  const boot = wahl([true, false]);
  const P = [zufall(-10, 10), zufall(-10, 10), 0];
  const v = [nz(-8, 8), nz(-8, 8), wahl([0.2, 0.25, 0.4, 0.5]) * (boot ? -1 : 1)];
  if (boot) { v[0] = nz(-3, 3) / 5; v[1] = nz(-3, 3) / 5; v[2] = -wahl([0.02, 0.04, 0.05]); }
  const t = wahl([3, 4, 5, 6]), h = boot ? wahl([0.2, 0.4, 0.6]) : wahl([4, 5, 6, 8]);
  const Pt = add(P, mul(t, v)).map((x) => r(x, 4)), th = h / Math.abs(v[2]), kmh = betrag(v) * 60;
  const Ding = boot ? 'das U-Boot' : 'das Flugzeug';
  const erg = {
    text: boot ? `Ein U-Boot taucht im Punkt \\(${pkt('P', P)}\\) von der Wasseroberfläche ab und fährt geradlinig. Pro Minute ändert sich seine Position um \\(\\vec v = ${vek(v)}\\) (Angaben in km).` : `Ein Flugzeug hebt im Punkt \\(${pkt('P', P)}\\) ab und fliegt geradlinig. Pro Minute ändert sich seine Position um \\(\\vec v = ${vek(v)}\\) (Angaben in km).`,
    raum: (g) => [{ art: 'punkt', p: P, name: 'P', farbe: '#0f172a' }, { art: 'gerade', p: P, v, farbe: '#2563eb' }, ...(g.has('t0') ? [{ art: 'punkt', p: Pt, name: 'Q', farbe: '#e11d48' }] : [])],
    teile: [
      drei('Position', `Wo befindet sich ${Ding} nach ${t} Minuten?`, ['x', 'y', 'z'], Pt, [`\\(\\vec x = \\vec p + t \\cdot \\vec v\\) mit \\(t = ${t}\\)`, `Rechne koordinatenweise, z. B. \\(x = ${zt(P[0])} + ${t} \\cdot ${pk(v[0])}\\).`], `\\(${pkt('Q', Pt)}\\)`, '', [...fa3(Pt, add(P, v), `Das ist die Position nach nur einer Minute. Der Vektor \\(\\vec v\\) gilt pro Minute – also mit \\(t = ${t}\\) multiplizieren.`), ...fa3(Pt, mul(t, v), 'Das ist nur die zurückgelegte Strecke. Die Position ist Startpunkt plus \\(t \\cdot \\vec v\\).')]),
      eins(boot ? 'Tauchtiefe' : 'Reiseflughöhe', boot ? `Nach wie vielen Minuten ist es ${zt(h).replace('{,}', ',')} km tief?` : `Nach wie vielen Minuten erreicht es eine Höhe von ${h} km?`, 't =', th, [`Nur die dritte Koordinate betrachten: \\(${zt(v[2])} \\cdot t = ${zt(boot ? -h : h)}\\)`, 'Löse die Gleichung nach \\(t\\): Teile durch die Änderung pro Minute.'], `\\(t = ${zt(h)} : ${zt(Math.abs(v[2]))} = ${zt(th)}\\text{ min}\\)`, '\\text{ min}', [...fa(th, h * Math.abs(v[2]), 'Multipliziert statt dividiert: Gesucht ist, wie oft die Änderung pro Minute hineinpasst.')]),
      eins('Geschwindigkeit', `Wie schnell ist ${Ding} in km/h? (zwei Nachkommastellen)`, 'v \\approx', kmh, ['Länge des Vektors = km pro Minute, dann mal 60.', `Erst \\(|\\vec v| = \\sqrt{${v.map((x) => `${pk(x)}^2`).join(' + ')}}\\) berechnen, dann mit 60 multiplizieren.`], `\\(|\\vec v| \\approx ${zt(betrag(v), 4)}\\,\\tfrac{\\text{km}}{\\text{min}} \\Rightarrow v \\approx ${zt(kmh)}\\,\\tfrac{\\text{km}}{\\text{h}}\\)`, '\\text{ km/h}',
        [{ werte: [betrag(v)], hinweis: 'Das ist die Geschwindigkeit pro Minute – noch in km/h umrechnen.' }, ...fa(kmh, betrag(v) / 60, 'Falsch herum umgerechnet: Eine Stunde hat 60 Minuten, also mit 60 multiplizieren.'), ...fa(kmh, Math.hypot(v[0], v[1]) * 60, 'Die Steigung (dritte Koordinate) gehört zur Geschwindigkeit dazu – die Länge des ganzen Vektors nehmen.')]),
    ],
  };
  if (stufe === 'leicht') erg.teile = erg.teile.slice(0, 2);
  if (stufe === 'schwer') {
    const s = betrag(mul(t, v));
    erg.teile.push(eins('Zurückgelegter Weg', `Wie weit ist ${Ding} nach ${t} Minuten geradlinig gekommen? (zwei Nachkommastellen)`, 's \\approx', s, ['Länge des Weges = Zeit mal Länge des Vektors.', `\\(s = ${t} \\cdot |\\vec v|\\)`], `\\(s = ${t} \\cdot |\\vec v| \\approx ${zt(s)}\\text{ km}\\)`, '\\text{ km}', fa(s, betrag(v), 'Das ist der Weg in nur einer Minute.')));
  }
  return erg;
}

function dach(stufe) {
  const [haus, klein] = wahl([['Ein Haus', false], ['Eine Scheune', false], ['Ein Gartenhaus', true]]);
  const b = klein ? wahl([3, 4, 5]) : wahl([8, 10, 12]), l = klein ? wahl([4, 5, 6]) : wahl([10, 12, 14]), hw = klein ? 2 : wahl([3, 4, 5]), hf = hw + (klein ? wahl([1, 1.5, 2]) : wahl([2, 3, 4]));
  const ziegel = wahl([10, 12, 15]);
  const T = [0, 0, hw], F = [0, b / 2, hf], T2 = [l, 0, hw];
  const s = sub(F, T), lang = betrag(s), neig = grad(s, [0, 1, 0]);
  const erg = {
    text: `${haus} mit Satteldach ist ${l} m lang und ${b} m breit. Die Traufe (unterer Dachrand) liegt bei \\(${pkt('T', T)}\\), der First beginnt bei \\(${pkt('F', F)}\\) (Angaben in m).`,
    raum: (g) => {
      const T3 = [0, b, hw], F2 = [l, b / 2, hf], T4 = [l, b, hw], st = (p, q) => ({ art: 'strecke', a: p, b: q, farbe: '#64748b' });
      return [{ art: 'dreieck', ecken: [T, F, T3], farbe: '#e11d48' }, { art: 'dreieck', ecken: [T2, F2, T4], farbe: '#e11d48' },
        st(T, T2), st(F, F2), st(T3, T4), ...[[0, 0], [0, b], [l, 0], [l, b]].map(([x, y]) => st([x, y, 0], [x, y, hw])),
        ...(g.has('t0') ? [{ art: 'vektor', von: T, v: s, farbe: '#2563eb', name: 'TF' }] : []), { art: 'punkt', p: T, name: 'T', farbe: '#0f172a' }, { art: 'punkt', p: F, name: 'F', farbe: '#0f172a' }];
    },
    teile: [
      eins('Sparrenlänge', 'Wie lang ist ein Dachsparren von der Traufe bis zum First? (zwei Nachkommastellen)', 's \\approx', lang, ['Länge von \\(\\overrightarrow{TF}\\)', `Bilde \\(\\overrightarrow{TF} = F - T = ${vek(s)}\\) und davon den Betrag (alle drei Koordinaten).`], `\\(\\overrightarrow{TF} = ${vek(s)},\\ |\\overrightarrow{TF}| \\approx ${zt(lang)}\\text{ m}\\)`, '\\text{ m}', [...fa(lang, b / 2, 'Das ist nur die waagerechte Strecke. Der Sparren steigt auch an: die Höhe gehört in die Rechnung.'), ...fa(lang, hf - hw, 'Das ist nur der Höhenunterschied. Der Sparren verläuft schräg: Breite und Höhe zusammen.'), ...fa(lang, b / 2 + (hf - hw), 'Die Längen werden nicht addiert, sondern mit dem Satz des Pythagoras (Betrag) zusammengesetzt.')]),
      eins('Dachneigung', 'Wie groß ist die Dachneigung (Winkel zwischen Sparren und Waagerechter)? (zwei Nachkommastellen)', '\\alpha \\approx', neig, ['Winkel zwischen \\(\\overrightarrow{TF}\\) und der waagerechten Richtung \\((0 \\mid 1 \\mid 0)\\): \\(\\cos\\alpha = \\frac{\\vec a \\cdot \\vec b}{|\\vec a| \\cdot |\\vec b|}\\)', `Hier ist \\(\\vec a = \\overrightarrow{TF} = ${vek(s)}\\) und \\(\\vec b = (0 \\mid 1 \\mid 0)\\). Zum Schluss mit \\(\\cos^{-1}\\) den Winkel bestimmen (Taschenrechner auf Grad).`],
        `\\(\\cos\\alpha = \\frac{${zt(b / 2)}}{${zt(lang)}} \\Rightarrow \\alpha \\approx ${zt(neig)}^\\circ\\)`, '^\\circ', [{ werte: [90 - neig], hinweis: 'Das ist der Winkel zur Senkrechten.' }, ...fa(neig, 90, 'Das wäre der Winkel zur Hausrichtung (x-Achse). Gemeint ist die Querrichtung \\((0 \\mid 1 \\mid 0)\\), in der der Sparren ansteigt.'), ...fa(neig, (neig * Math.PI) / 180, 'Der Taschenrechner steht auf Bogenmaß (RAD). Auf Grad (DEG) umstellen.')], WINKEL_TOL),
      eins('Dachfläche', 'Wie groß ist eine Dachseite? (zwei Nachkommastellen)', 'A \\approx', lang * l, ['Rechteck: Sparrenlänge mal Hauslänge.', `Nimm die Sparrenlänge aus a) und multipliziere mit der Hauslänge \\(${l}\\text{ m}\\).`], `\\(A \\approx ${zt(lang, 4)} \\cdot ${l} \\approx ${zt(lang * l)}\\text{ m}^2\\)`, '\\text{ m}^2', [...fa(lang * l, b * l, 'Das ist die Grundfläche des Hauses. Das Dach ist geneigt und deshalb größer: Sparrenlänge statt Breite nehmen.'), ...fa(lang * l, 2 * lang * l, 'Das sind beide Dachseiten. Gefragt ist eine Dachseite.')], gerundetTol(l)),
    ],
  };
  if (stufe === 'leicht') erg.teile = [erg.teile[0], { ...erg.teile[2], frage: 'Wie groß ist eine Dachseite? (zwei Nachkommastellen)' }];
  if (stufe === 'schwer') {
    const n = Math.ceil(2 * lang * l * ziegel - 1e-9);
    erg.teile.push(eins('Dachziegel', `Pro Quadratmeter braucht man ${ziegel} Ziegel. Wie viele Ziegel braucht man mindestens für beide Dachseiten? Rechne mit dem ungerundeten Flächeninhalt.`, 'n =', n, ['Erst die Fläche beider Seiten, dann mal Ziegel pro m².', 'Es gibt nur ganze Ziegel. Runde am Ende auf.'], `\\(2 \\cdot ${zt(lang * l, 4)} \\cdot ${ziegel} \\approx ${zt(2 * lang * l * ziegel)} \\Rightarrow n = ${n}\\)`, '', fa(n, Math.ceil(lang * l * ziegel), 'Das reicht nur für eine Dachseite.')));
  }
  return erg;
}

function schatten(stufe) {
  const [mast, Teil, ding] = wahl([['Fahnenmast', 'Mastspitze', 'Mastes'], ['Laternenpfahl', 'Spitze', 'Pfahls'], ['Antennenmast', 'Spitze', 'Mastes']]);
  const F = [zufall(-5, 5), zufall(-5, 5), 0], h = wahl([6, 8, 10, 12]);
  const S = add(F, [0, 0, h]);
  const v = [nz(-4, 4), nz(-4, 4), -wahl([2, 4, 5])];
  const t = -h / v[2], P = add(S, mul(t, v)), lang = betrag(sub(P, F));
  const hoehe = (Math.atan(-v[2] / Math.hypot(v[0], v[1])) * 180) / Math.PI;
  const erg = {
    text: `Ein ${h} m hoher ${mast} steht senkrecht im Punkt \\(${pkt('F', F)}\\) auf ebenem Boden (\\(z = 0\\)). Die Sonnenstrahlen fallen in Richtung \\(\\vec v = ${vek(v)}\\) ein.`,
    raum: (g) => [{ art: 'strecke', a: F, b: S, farbe: '#334155' }, { art: 'punkt', p: F, name: 'F', farbe: '#0f172a' }, ...(g.has('t0') ? [{ art: 'punkt', p: S, name: 'S', farbe: '#0f172a' }] : []), ...(g.has('t1') ? [{ art: 'vektor', von: S, v: mul(t, v), farbe: '#d97706' }, { art: 'punkt', p: P, name: 'P', farbe: '#e11d48' }] : []), ...(g.has('t2') ? [{ art: 'strecke', a: F, b: P, gestrichelt: true, farbe: '#94a3b8' }] : [])],
    teile: [
      drei(Teil, `Welche Koordinaten hat die Spitze \\(S\\) des ${ding}?`, ['x', 'y', 'z'], S, ['Vom Fußpunkt aus senkrecht nach oben.', `Die Spitze liegt genau über \\(F\\): \\(x\\) und \\(y\\) bleiben gleich. Wie verändert sich \\(z\\) bei ${h} m Höhe?`], `\\(${pkt('S', S)}\\)`, '', [...fa3(S, F, 'Das ist der Fußpunkt am Boden. Die Spitze liegt um die Masthöhe höher.')]),
      drei('Schattenpunkt', 'Wo trifft der Schatten der Spitze auf den Boden?', ['x', 'y', 'z'], P, [`Gerade \\(\\vec x = \\vec s + t \\vec v\\); die dritte Koordinate muss 0 sein: \\(${h} ${v[2]}t = 0\\)`, `Löse nach \\(t\\) auf und setze es in \\(x\\) und \\(y\\) ein, z. B. \\(x = ${zt(S[0])} + t \\cdot ${pk(v[0])}\\).`], `\\(t = ${zt(t)} \\Rightarrow ${pkt('P', P)}\\)`, '', [...fa3(P, add(S, v), 'Das ist der Strahl nach nur einem Schritt (\\(t = 1\\)). \\(t\\) muss so gewählt werden, dass \\(z = 0\\) wird.'), ...fa3(P, add(S, mul(-t, v)), 'Vorzeichen von \\(t\\): Der Strahl läuft nach unten, \\(t\\) ist positiv und wird zu \\(\\vec s\\) addiert.'), ...fa3(P, F, 'Das ist der Fußpunkt. Der Schatten der Spitze liegt entlang der Strahlrichtung versetzt.')]),
      eins('Schattenlänge', `Wie lang ist der Schatten des ${ding}? (zwei Nachkommastellen)`, 'l \\approx', lang, ['Abstand vom Fußpunkt \\(F\\) zum Schattenpunkt \\(P\\).', 'Bilde \\(\\overrightarrow{FP} = P - F\\); beide Punkte liegen auf dem Boden, die dritte Koordinate ist 0.'], `\\(l = |\\overrightarrow{FP}| \\approx ${zt(lang)}\\text{ m}\\)`, '\\text{ m}', [...fa(lang, betrag(mul(t, v)), 'Das ist die Länge des Lichtstrahls von der Spitze zum Boden. Der Schatten liegt am Boden: Abstand von \\(F\\) zu \\(P\\).'), ...fa(lang, Math.hypot(v[0], v[1]), 'Das ist nur die Richtung pro Schritt. Es fehlt der Faktor \\(t\\), mit dem der Strahl den Boden erreicht.')]),
    ],
  };
  if (stufe === 'leicht') erg.teile = erg.teile.slice(0, 2);
  if (stufe === 'schwer') erg.teile.push(eins('Sonnenhöhe', 'Unter welchem Winkel treffen die Sonnenstrahlen auf den Boden? (zwei Nachkommastellen)', '\\alpha \\approx', hoehe, ['Rechtwinkliges Dreieck aus Höhe und Schatten.', `\\(\\tan\\alpha = \\frac{${h}}{l}\\)`], `\\(\\tan\\alpha = \\frac{${h}}{${zt(lang)}} \\Rightarrow \\alpha \\approx ${zt(hoehe)}^\\circ\\)`, '^\\circ', [{ werte: [90 - hoehe], hinweis: 'Das ist der Winkel zur Senkrechten.' }], WINKEL_TOL));
  return erg;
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
      eins('Kurswinkel', 'Unter welchem Winkel kreuzen sich die Flugrichtungen? (zwei Nachkommastellen)', '\\alpha \\approx', win, ['\\(\\cos\\alpha = \\frac{\\vec u \\cdot \\vec w}{|\\vec u| \\cdot |\\vec w|}\\)', `Zähler: \\(\\vec u \\cdot \\vec w = ${u.map((x, i) => `${pk(x)} \\cdot ${pk(w[i])}`).join(' + ')}\\). Nenner: die beiden Beträge multiplizieren. Dann \\(\\cos^{-1}\\).`], `\\(\\cos\\alpha = \\frac{${skalar(u, w)}}{${zt(betrag(u))} \\cdot ${zt(betrag(w))}} \\Rightarrow \\alpha \\approx ${zt(win)}^\\circ\\)`, '^\\circ', [...fa(win, 180 - win, 'Das ist der Nebenwinkel (der Winkel zwischen \\(\\vec u\\) und \\(-\\vec w\\)). Gefragt ist der Winkel zwischen den Richtungen \\(\\vec u\\) und \\(\\vec w\\) selbst.'), ...fa(win, 90 - win, 'Das ist der Komplementwinkel (Sinus statt Kosinus). Beim Skalarprodukt gehört der Kosinus zum Winkel.'), ...fa(win, (win * Math.PI) / 180, 'Der Taschenrechner steht auf Bogenmaß (RAD). Auf Grad (DEG) umstellen.')], WINKEL_TOL),
    ],
  };
}

function zelt(stufe) {
  const [was, gross] = wahl([['Ein Zelt', 1], ['Ein Pavillondach', 1], ['Eine Glaspyramide', 3]]);
  const a = gross * zufall(1, 4), c = gross * zufall(1, 4), h = gross * zufall(2, 5);
  const E = [[0, 0, 0], [2 * a, 0, 0], [2 * a, 2 * c, 0], [0, 2 * c, 0]], S = [a, c, h];
  const k = sub(S, E[0]), kl = betrag(k), win = grad(k, [a, c, 0]), V = (4 * a * c * h) / 3;
  const hs = Math.hypot(c, h), seite = a * hs;
  const erg = {
    text: `${was} hat die Form einer Pyramide mit ${a === c ? 'quadratischer' : 'rechteckiger'} Grundfläche. Die Ecken des Bodens sind \\(${pkt('A', E[0])}\\), \\(${pkt('B', E[1])}\\), \\(${pkt('C', E[2])}\\), \\(${pkt('D', E[3])}\\), die Spitze ist \\(${pkt('S', S)}\\) (Angaben in m).`,
    raum: [{ art: 'dreieck', ecken: [E[0], E[1], S], farbe: '#16a34a' }, { art: 'dreieck', ecken: [E[1], E[2], S], farbe: '#16a34a' }, { art: 'dreieck', ecken: [E[2], E[3], S], farbe: '#16a34a' }, { art: 'dreieck', ecken: [E[3], E[0], S], farbe: '#16a34a' }, { art: 'punkt', p: S, name: 'S', farbe: '#0f172a' }, { art: 'punkt', p: E[0], name: 'A', farbe: '#0f172a' }],
    teile: [
      eins('Zeltstange', 'Wie lang ist eine Kante von einer Bodenecke zur Spitze? (zwei Nachkommastellen)', 'k \\approx', kl, ['Länge von \\(\\overrightarrow{AS}\\)', `Bilde \\(\\overrightarrow{AS} = S - A = ${vek(k)}\\) und davon den Betrag.`], `\\(\\overrightarrow{AS} = ${vek(k)},\\ |\\overrightarrow{AS}| \\approx ${zt(kl)}\\text{ m}\\)`, '\\text{ m}', [...fa(kl, betrag([a, c, 0]), 'Das ist nur die waagerechte Strecke vom Eckpunkt bis unter die Spitze. Die Höhe der Spitze gehört in die Rechnung.'), ...fa(kl, h, 'Das ist nur die Höhe des Zeltes. Die Kante verläuft schräg vom Boden zur Spitze.')]),
      eins('Neigung der Kante', 'Unter welchem Winkel steigt die Kante gegenüber dem Boden an? (zwei Nachkommastellen)', '\\alpha \\approx', win, ['Winkel zwischen \\(\\overrightarrow{AS}\\) und seinem „Schatten“ auf dem Boden \\((' + `${a} \\mid ${c} \\mid 0` + ')\\)', `Mit \\(\\overrightarrow{AS} = ${vek(k)}\\): \\(\\cos\\alpha = \\frac{\\overrightarrow{AS} \\cdot \\vec b}{|\\overrightarrow{AS}| \\cdot |\\vec b|}\\) mit \\(\\vec b = (${a} \\mid ${c} \\mid 0)\\).`], `\\(\\alpha \\approx ${zt(win)}^\\circ\\)`, '^\\circ', [{ werte: [90 - win], hinweis: 'Das ist der Winkel zur Senkrechten.' }, ...fa(win, (win * Math.PI) / 180, 'Der Taschenrechner steht auf Bogenmaß (RAD). Auf Grad (DEG) umstellen.')], WINKEL_TOL),
      eins('Luftraum', 'Wie viel Luft ist im Zelt? (zwei Nachkommastellen)', 'V \\approx', V, ['\\(V = \\frac13 G h\\)', `Die Grundfläche ist ein ${a === c ? 'Quadrat' : 'Rechteck'} mit den Seiten \\(\\overline{AB}\\) und \\(\\overline{AD}\\), die Höhe ist die \\(z\\)-Koordinate der Spitze \\(S\\).`], `\\(V = \\tfrac13 \\cdot ${2 * a} \\cdot ${2 * c} \\cdot ${h} \\approx ${zt(V)}\\text{ m}^3\\)`, '\\text{ m}^3', [...fa(V, 3 * V, 'Der Faktor \\(\\frac13\\) der Pyramide fehlt: \\(V = \\frac13 G h\\).'), ...fa(V, (a * c * h) / 3, `Die Seiten sind \\(${2 * a}\\text{ m}\\) und \\(${2 * c}\\text{ m}\\) lang. Du hast nur die halben Längen benutzt.`)]),
    ],
  };
  if (stufe === 'leicht') erg.teile = [erg.teile[0], erg.teile[2]];
  if (stufe === 'schwer') erg.teile.push(eins('Seitenfläche', 'Wie groß ist die dreieckige Seitenfläche \\(ABS\\)? (zwei Nachkommastellen)', 'A \\approx', seite, ['Dreieck: halbe Grundseite mal Höhe. Die Höhe läuft von \\(S\\) zur Mitte \\(M\\) von \\(\\overline{AB}\\).', `\\(M(${a} \\mid 0 \\mid 0)\\), also \\(h_s = |\\overrightarrow{MS}|\\).`], `\\(h_s = |${vek([0, c, h])}| \\approx ${zt(hs)},\\ A = \\tfrac12 \\cdot ${2 * a} \\cdot h_s \\approx ${zt(seite)}\\text{ m}^2\\)`, '\\text{ m}^2', fa(seite, a * h, 'Die Höhe im Dreieck verläuft schräg. Die Höhe der Pyramide ist kürzer.'), gerundetTol(a)));
  return erg;
}

const nur = (stufe, ...gs) => gs.map((g) => () => g(stufe));
const VORLAGEN = { leicht: nur('leicht', drohne, flugzeug), mittel: nur('mittel', flugzeug, dach, drohne, zelt), schwer: nur('schwer', schatten, flugzeug, dach, zelt, drohne) };
const KARTE = artenAusKarte([{ id: 'drohne', titel: 'Drohnenflug', g: drohne }, { id: 'flugzeug', titel: 'Flugbahnen', g: flugzeug }, { id: 'dach', titel: 'Dachflächen', g: dach }, { id: 'zelt', titel: 'Zelt', g: zelt }, { id: 'schatten', titel: 'Schatten', g: schatten }], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
