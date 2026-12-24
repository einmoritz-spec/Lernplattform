// Trainer: Maßstab – Karte, Wirklichkeit, Maßstab bestimmen und gezeichnete Pläne
import { d, dt, teil, mehrTeil, baue, wahl, zufall, svg } from '../bruchrechnen/teile.js';

export const titel = 'Maßstab';
export const stufen = ['leicht', 'mittel', 'schwer'];
export const arten = [
  { id: 'wirklichkeit', titel: 'Karte → Wirklichkeit' },
  { id: 'karte', titel: 'Wirklichkeit → Karte' },
  { id: 'bestimmen', titel: 'Maßstab bestimmen' },
  { id: 'plan', titel: 'Plan lesen (mit Zeichnung)' },
];

const mz = (m) => `1\u00a0:\u00a0${dt(m)}`;
const r6 = (v) => +v.toFixed(6);
const inE = (cm, e) => r6(e === 'km' ? cm / 100000 : e === 'm' ? cm / 100 : cm);
const ETEX = (e) => `\\text{ ${e}}`;

// Karte → Wirklichkeit
function wirklich(M, k, e, was) {
  const cm = r6(k * M), soll = inE(cm, e);
  return teil({ titel: 'Wirklichkeit', frage: `${was} im Maßstab ${mz(M)} ist eine Strecke ${dt(k)} cm lang. Wie lang ist sie in Wirklichkeit?`, einheit: ETEX(e), soll, form: 'zahl',
    tipps: [`1 cm im Plan sind ${dt(M)} cm in Wirklichkeit.`, `Rechne \\(${d(k)} \\cdot ${d(M)}\\) und wandle dann in ${e} um.`],
    loesung: `${d(k)} \\cdot ${d(M)} = ${d(cm)}\\text{ cm} = ${d(soll)}\\text{ ${e}}` });
}
// Wirklichkeit → Karte
function karte(M, wert, e, was) {
  const cm = r6(wert * (e === 'km' ? 100000 : e === 'm' ? 100 : 1)), soll = r6(cm / M);
  return teil({ titel: 'Karte', frage: `${was} hat den Maßstab ${mz(M)}. Wie lang zeichnet man ${dt(wert)} ${e}?`, einheit: ETEX('cm'), soll, form: 'zahl',
    tipps: [`Wandle zuerst ${dt(wert)} ${e} in cm um.`, `Teile dann durch die Maßstabszahl \\(${d(M)}\\).`],
    loesung: `${d(wert)}\\text{ ${e}} = ${d(cm)}\\text{ cm}, \\quad ${d(cm)} : ${d(M)} = ${d(soll)}\\text{ cm}` });
}

const flaecheAusPlan = () => {
  const M = wahl([100, 200, 500]), a = zufall(3, 9), b = zufall(2, 6), A = (a * M / 100) * (b * M / 100);
  return teil({ titel: 'Fläche in Wirklichkeit', frage: `Auf einem Plan im Maßstab ${mz(M)} ist ein Grundstück ein Rechteck mit ${a} cm und ${b} cm. Wie groß ist es in Wirklichkeit?`, einheit: '\\text{ m}^2', soll: A, form: 'zahl',
    tipps: ['Rechne zuerst beide Seiten in die Wirklichkeit um, dann die Fläche.', `\\(${a} \\cdot ${M}\\) cm \\(= ${d(a * M / 100)}\\) m`], loesung: `${d(a * M / 100)}\\text{ m} \\cdot ${d(b * M / 100)}\\text{ m} = ${d(A)}\\text{ m}^2`,
    falsch: [{ wert: (a * b * M) / 100, hinweis: 'Beide Seitenlängen müssen umgerechnet werden.' }] });
};
const lupe = () => {
  const [tier, mm] = wahl([['Eine Ameise', 6], ['Ein Marienkäfer', 8], ['Ein Floh', 3], ['Eine Biene', 14]]), v = wahl([5, 10, 20]), bild = r6(mm * v / 10);
  return teil({ titel: 'Vergrößerung', frage: `Im Biobuch ist ${tier.charAt(0).toLowerCase() + tier.slice(1)} im Maßstab ${v} : 1 abgebildet. Das Bild ist ${dt(bild)} cm lang. Wie lang ist das Tier wirklich?`, einheit: '\\text{ mm}', soll: mm, form: 'zahl',
    tipps: [`${v} : 1 heißt: Das Bild ist ${v}-mal so groß wie das Tier.`, `\\(${d(bild)}\\) cm \\(= ${d(bild * 10)}\\) mm`], loesung: `${d(bild * 10)}\\text{ mm} : ${v} = ${mm}\\text{ mm}`, falsch: [{ wert: r6(bild * 10 * v), hinweis: 'Das Tier ist kleiner als sein Bild: teilen.' }] });
};
const bildGross = () => {
  const [ding, mm] = wahl([['Eine Schraube', 12], ['Ein Sandkorn', 2], ['Ein Samenkorn', 4], ['Ein Uhrenzahnrad', 7]]), v = wahl([5, 10, 15, 20]);
  return teil({ titel: 'Vergrößert zeichnen', frage: `${ding} ist ${mm} mm lang. Wie lang ist die Zeichnung im Maßstab ${v} : 1?`, einheit: '\\text{ cm}', soll: r6(mm * v / 10), form: 'zahl',
    tipps: [`${v} : 1 bedeutet ${v}-fache Größe.`, 'Am Ende mm in cm umrechnen.'], loesung: `${mm}\\text{ mm} \\cdot ${v} = ${mm * v}\\text{ mm} = ${d(mm * v / 10)}\\text{ cm}` });
};
const modell = () => {
  const [ding, m] = wahl([['Ein Auto', 4.3], ['Ein Lastwagen', 8.6], ['Eine Lokomotive', 17.4], ['Ein Flugzeug', 38]]), M = wahl([10, 20, 40, 50].filter((x) => Math.abs(m * 100 / x * 10 - Math.round(m * 100 / x * 10)) < 1e-9));
  return teil({ titel: 'Modellbau', frage: `${ding} ist ${dt(m)} m lang. Wie lang wird ein Modell im Maßstab 1\u00a0:\u00a0${M}?`, einheit: '\\text{ cm}', soll: r6(m * 100 / M), form: 'zahl',
    tipps: ['Wandle die wirkliche Länge in cm um.', `Teile durch ${M}.`], loesung: `${d(m * 100)}\\text{ cm} : ${M} = ${d(m * 100 / M)}\\text{ cm}` });
};

// Maßstab bestimmen
const bestimme = (k, wert, e, was) => {
  const cm = r6(wert * (e === 'km' ? 100000 : 100)), M = r6(cm / k), wo = /karte/i.test(was) ? 'auf der Karte' : 'im Plan';
  return teil({ titel: 'Maßstab bestimmen', frage: `${was}: ${dt(k)} cm ${wo} sind ${dt(wert)} ${e} in Wirklichkeit. Gib die Maßstabszahl an.`, label: '1 :', soll: M, form: 'zahl',
    tipps: [`Wandle ${dt(wert)} ${e} in cm um.`, `Wie viele cm in Wirklichkeit gehören zu 1 cm ${wo}? Teile durch \\(${d(k)}\\).`],
    loesung: `${d(wert)}\\text{ ${e}} = ${d(cm)}\\text{ cm}, \\quad ${d(cm)} : ${d(k)} = ${d(M)} \\;\\Rightarrow\\; 1 : ${d(M)}` });
};
const bestimmeUndNutze = () => {
  const M = wahl([20000, 25000, 40000, 50000]), k = wahl([4, 6, 8]), km = r6(k * M / 100000), k2 = zufall(2, 6) * 2 + 1, km2 = r6(k2 * M / 100000);
  return mehrTeil({ titel: 'Erst den Maßstab', frage: `Auf einer Wanderkarte sind ${k} cm in Wirklichkeit ${dt(km)} km. Welche Maßstabszahl hat die Karte, und wie lang ist in Wirklichkeit ein Weg, der auf der Karte ${k2} cm misst?`,
    felder: [{ label: '1 :', soll: M }, { label: '\\text{Weg} =', nach: '\\text{ km}', soll: km2 }],
    tipps: ['Bestimme zuerst, wie viele cm in Wirklichkeit 1 cm auf der Karte sind.', `\\(${d(km)}\\) km \\(= ${d(km * 100000)}\\) cm`], loesung: `${d(km * 100000)} : ${k} = ${d(M)}, \\quad ${k2} \\cdot ${d(M)}\\text{ cm} = ${d(km2)}\\text{ km}` });
};
const bestimmeBild = () => {
  const v = wahl([4, 8, 12, 25]), mm = wahl([2, 3, 5, 6]);
  return teil({ titel: 'Vergrößerung bestimmen', frage: `Ein ${mm} mm langes Insekt ist auf einem Foto ${dt(mm * v / 10)} cm lang. Wie stark ist es vergrößert? Ergänze den Maßstab ? : 1.`, label: '? =', einheit: ' : 1', soll: v, form: 'zahl',
    tipps: ['Beide Längen in mm angeben.', 'Wie oft passt das Tier in sein Bild?'], loesung: `${mm * v}\\text{ mm} : ${mm}\\text{ mm} = ${v} \\;\\Rightarrow\\; ${v} : 1` });
};

// ---------- gezeichneter Plan ----------
const SZENEN = [
  { was: 'Wohnung', raeume: ['Wohnen', 'Küche', 'Bad', 'Zimmer'], artikel: { Wohnen: 'das Wohnzimmer', Küche: 'die Küche', Bad: 'das Bad', Zimmer: 'das Zimmer' }, ganz: 'die ganze Wohnung' },
  { was: 'Schulgarten', raeume: ['Wiese', 'Beete', 'Teich', 'Platz'], artikel: { Wiese: 'die Wiese', Beete: 'das Beetfeld', Teich: 'der Teichbereich', Platz: 'der Sitzplatz' }, ganz: 'der ganze Schulgarten' },
];
const FARB = ['#dbeafe', '#dcfce7', '#fef9c3', '#fce7f3'];
function plan(beschriftet) {
  const S = wahl(SZENEN), W = zufall(8, 10), H = zufall(6, 7), a = zufall(3, W - 3), b = zufall(2, H - 2), c = zufall(2, H - 2);
  const r = [[0, 0, a, b], [0, b, a, H - b], [a, 0, W - a, c], [a, c, W - a, H - c]].map(([x, y, w, h], i) => ({ x, y, w, h, name: S.raeume[i] }));
  const Z = 32, x0 = beschriftet ? 40 : 6, y0 = beschriftet ? 24 : 6;
  const X = (v) => x0 + v * Z, Y = (v) => y0 + v * Z;
  let o = r.map((q, i) => `<rect x="${X(q.x)}" y="${Y(q.y)}" width="${q.w * Z}" height="${q.h * Z}" fill="${FARB[i]}"/>`).join('');
  for (let i = 0; i <= W; i++) o += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(H)}" stroke="#94a3b8" stroke-width="0.7"/>`;
  for (let i = 0; i <= H; i++) o += `<line x1="${X(0)}" y1="${Y(i)}" x2="${X(W)}" y2="${Y(i)}" stroke="#94a3b8" stroke-width="0.7"/>`;
  o += r.map((q) => `<rect x="${X(q.x)}" y="${Y(q.y)}" width="${q.w * Z}" height="${q.h * Z}" fill="none" stroke="#0f172a" stroke-width="2.5"/><text x="${X(q.x + q.w / 2)}" y="${Y(q.y + q.h / 2) + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a" stroke="#ffffff" stroke-width="3" paint-order="stroke">${q.name}</text>`).join('');
  if (beschriftet) {
    const txt = (x, y, t, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" fill="#1d4ed8"${extra}>${t}</text>`;
    const links = (q) => { const y = Y(q.y + q.h / 2); return txt(x0 - 10, y, `${q.h} cm`, ` transform="rotate(-90 ${x0 - 10} ${y})"`); };
    const rechts = (q) => { const y = Y(q.y + q.h / 2); return txt(X(W) + 16, y, `${q.h} cm`, ` transform="rotate(-90 ${X(W) + 16} ${y})"`); };
    o += txt(X(a / 2), y0 - 8, `${a} cm`) + txt(X(a + (W - a) / 2), y0 - 8, `${W - a} cm`) + links(r[0]) + links(r[1]) + rechts(r[2]) + rechts(r[3]);
  }
  const bild = svg(x0 + W * Z + (beschriftet ? 30 : 6), y0 + H * Z + 6, o, `Plan: ${S.was} mit vier Teilflächen auf Kästchenraster`, 440);
  return { S, W, H, r, bild: `${bild}${beschriftet ? '' : 'Ein Kästchen ist im Plan 1 cm lang. '}` };
}
const seite = () => (Math.random() < 0.5 ? ['w', 'breit (von links nach rechts)'] : ['h', 'lang (von oben nach unten)']);
const planSeite = (beschriftet, Ms) => () => {
  const p = plan(beschriftet), M = wahl(Ms), q = wahl(p.r), [k, wort] = seite(), soll = r6(q[k] * M / 100);
  return teil({ titel: `${p.S.was}: ${q.name}`, frage: `${p.bild}Der Plan hat den Maßstab 1\u00a0:\u00a0${M}. Wie ${k === 'w' ? 'breit' : 'lang'} ist ${p.S.artikel[q.name]} in Wirklichkeit ${k === 'w' ? '(von links nach rechts)' : '(von oben nach unten)'}?`, einheit: '\\text{ m}', soll, form: 'zahl',
    tipps: [beschriftet ? 'Lies die passende Zahl am Rand des Plans ab.' : 'Zähle die Kästchen an dieser Seite.', `1 cm im Plan sind ${d(M / 100).replace('{,}', ',')} m in Wirklichkeit.`], loesung: `${q[k]} \\cdot ${M}\\text{ cm} = ${d(q[k] * M)}\\text{ cm} = ${d(soll)}\\text{ m}` });
};
const planFlaeche = () => {
  const p = plan(false), M = wahl([100, 200]), q = wahl(p.r), a = q.w * M / 100, b = q.h * M / 100;
  return teil({ titel: `${p.S.was}: Fläche`, frage: `${p.bild}Maßstab 1\u00a0:\u00a0${M}. Wie groß ist die Fläche „${q.name}“ in Wirklichkeit?`, einheit: '\\text{ m}^2', soll: a * b, form: 'zahl',
    tipps: ['Zähle die Kästchen für Breite und Länge und rechne beide in Meter um.', 'Dann: Fläche = Länge mal Breite.'], loesung: `${d(a)}\\text{ m} \\cdot ${d(b)}\\text{ m} = ${d(a * b)}\\text{ m}^2`,
    falsch: [{ wert: q.w * q.h, hinweis: 'Das ist die Fläche auf dem Plan in cm². Rechne erst in die Wirklichkeit um.' }] });
};
const planUmfang = () => {
  const p = plan(false), M = wahl([50, 100, 200]), u = 2 * (p.W + p.H), soll = r6(u * M / 100);
  return teil({ titel: `${p.S.was}: Umfang`, frage: `${p.bild}Maßstab 1\u00a0:\u00a0${M}. Wie groß ist in Wirklichkeit der Umfang um ${p.S.ganz === 'der ganze Schulgarten' ? 'den ganzen Schulgarten' : 'die ganze Wohnung'}?`, einheit: '\\text{ m}', soll, form: 'zahl',
    tipps: ['Zähle die Kästchen außen herum.', 'Rechne den Umfang dann in die Wirklichkeit um.'], loesung: `u = 2 \\cdot (${p.W} + ${p.H})\\text{ cm} = ${u}\\text{ cm}, \\quad ${u} \\cdot ${M}\\text{ cm} = ${d(soll)}\\text{ m}` });
};
const planMassstab = () => {
  const p = plan(false), M = wahl([50, 100, 200, 250]), m = r6(p.W * M / 100);
  return teil({ titel: `${p.S.was}: Maßstab`, frage: `${p.bild}In Wirklichkeit ist ${p.S.ganz} ${dt(m)} m breit (von links nach rechts). Welche Maßstabszahl hat der Plan?`, label: '1 :', soll: M, form: 'zahl',
    tipps: ['Zähle, wie viele cm die Breite im Plan hat.', 'Rechne die wirkliche Breite in cm um und teile.'], loesung: `${d(m * 100)}\\text{ cm} : ${p.W}\\text{ cm} = ${M} \\;\\Rightarrow\\; 1 : ${M}` });
};

const KARTEN = ['Auf einem Stadtplan', 'Auf einer Wanderkarte', 'Auf einer Radkarte'];
const V = {
  wirklichkeit: {
    leicht: [() => wirklich(100, zufall(2, 15), 'm', 'Auf einem Bauplan'), () => wirklich(1000, zufall(2, 12), 'm', 'Auf einem Lageplan')],
    mittel: [() => wirklich(wahl([25000, 50000]), zufall(3, 24) / 2, 'km', wahl(KARTEN)), () => wirklich(wahl([100000, 200000]), zufall(3, 19) / 2, 'km', 'Auf einer Straßenkarte'), () => wirklich(50, wahl([3.4, 6.8, 7.6, 12.4, 8.2]), 'm', 'Auf einer Bauzeichnung')],
    schwer: [flaecheAusPlan, lupe, flaecheAusPlan],
  },
  karte: {
    leicht: [() => karte(100, zufall(3, 14), 'm', 'Ein Zimmerplan'), () => karte(1000, zufall(2, 20) * 10, 'm', 'Ein Lageplan')],
    mittel: [() => karte(wahl([25000, 50000]), zufall(1, 9), 'km', 'Eine Wanderkarte'), () => karte(200000, zufall(5, 40), 'km', 'Eine Straßenkarte'), () => karte(50, wahl([2.5, 3.2, 4.8, 1.75]), 'm', 'Eine Bauzeichnung')],
    schwer: [modell, bildGross],
  },
  bestimmen: {
    leicht: [() => { const m = wahl([1, 2, 5, 10, 50]); return bestimme(1, m, 'm', 'Ein Plan'); }, () => bestimme(1, wahl([0.5, 1, 2, 5]), 'km', 'Eine Karte')],
    mittel: [() => { const M = wahl([25000, 50000, 100000]), k = wahl([4, 6, 8, 12]); return bestimme(k, r6(k * M / 100000), 'km', 'Eine Wanderkarte'); }, () => { const M = wahl([50, 200, 500]), k = zufall(3, 8); return bestimme(k, r6(k * M / 100), 'm', 'Eine Bauzeichnung'); }],
    schwer: [bestimmeUndNutze, bestimmeBild],
  },
  plan: {
    leicht: [planSeite(true, [100]), planSeite(true, [100, 200])],
    mittel: [planSeite(false, [50, 100, 200]), planSeite(false, [250, 500]), planUmfang],
    schwer: [planFlaeche, planMassstab],
  },
};

export function neueAufgabe(stufe, art) {
  return baue(V, stufe, art, { n: art === 'plan' ? 2 : 3, text: (a) => (a === 'plan' ? 'Lies die Längen aus dem Plan.' : 'Rechne mit dem Maßstab.') });
}
export const massstab = Object.assign(neueAufgabe, { arten });
