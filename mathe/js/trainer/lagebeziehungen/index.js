// Trainer: Lagebeziehungen Gerade–Gerade und Gerade–Ebene

import { zahlWert, zahlGleich, dezTex, mischen } from '../gemeinsam.js';
import { merke } from '../../core/diagnose.js';
import { R, wahl, zufall, zv, zvNicht0, parallel, vTex, pTex, gTex, koordTex, punktFeld, liesPunkt, gleich, jaNein } from '../raum-gemeinsam.js';

export const titel = 'Lagebeziehungen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
// "3 + 2t" bzw. "3 - 2t"
const mitT = (a, b) => `${a} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}t`;
const BLAU = '#2563eb', ROT = '#e11d48', TUERKIS = '#0891b2', DUNKEL = '#0f172a';

// leicht: kleine Zahlen und Nullen in den Richtungsvektoren; schwer: größere Werte und Parameter
const passt = (stufe, v, w, t, s) => {
  const nullen = v.filter((x) => !x).length + w.filter((x) => !x).length;
  if (stufe === 'leicht') return nullen >= 2 && [...v, ...w].every((x) => Math.abs(x) <= 2) && (t === undefined || (Math.abs(t) <= 2 && Math.abs(s) <= 2));
  if (stufe === 'schwer') return nullen <= 1;
  return nullen <= 2;
};

function geradeGerade(stufe) {
  const art = wahl(['schneiden', 'schneiden', 'windschief', 'windschief', 'parallel', 'identisch']);
  for (;;) {
    const v = zvNicht0(-3, 3);
    let w, p, q, S = null, t0, s0;
    if (art === 'schneiden' || art === 'windschief') {
      w = zvNicht0(-3, 3);
      if (parallel(v, w)) continue;
      S = zv(-3, 3);
      const par = stufe === 'leicht' ? [1, 2, -1] : stufe === 'schwer' ? [-3, -2, 2, 3, -4, 4] : [-2, -1, 1, 2];
      t0 = wahl(par); s0 = wahl(par);
      if (!passt(stufe, v, w, t0, s0)) continue;
      p = R.sub(S, R.mal(v, t0)); q = R.sub(S, R.mal(w, s0));
      if (art === 'windschief') {
        q = R.add(q, zvNicht0(-2, 2));
        if (Math.abs(R.skalar(R.sub(q, p), R.kreuz(v, w))) < 1e-9) continue;
        S = null;
      }
    } else {
      w = R.mal(v, wahl(stufe === 'leicht' ? [-1, 2] : stufe === 'schwer' ? [-3, -2, 3] : [-2, -1, 2]));
      if (!passt(stufe, v, v)) continue;
      p = zv(-3, 3);
      q = R.add(p, R.mal(v, wahl([-2, -1, 1, 2])));
      if (art === 'parallel') { const o = zvNicht0(-2, 2); if (parallel(o, v)) continue; q = R.add(q, o); }
    }
    if ([...p, ...q].some((x) => Math.abs(x) > (stufe === 'schwer' ? 12 : 8))) continue;
    return { art, g: { p, v }, h: { p: q, v: w }, S, t0, s0 };
  }
}

function geradeEbene(stufe) {
  const art = wahl(['schneiden', 'schneiden', 'schneiden', 'parallel', 'liegt']);
  for (;;) {
    const n = zvNicht0(-3, 3);
    const nn = n.filter((x) => x).length;
    // leicht: eine Koordinate fehlt in der Ebenengleichung; schwer: alle drei kommen vor
    if (stufe === 'leicht' ? nn !== 2 || n.some((x) => Math.abs(x) > 2) : stufe === 'schwer' ? nn !== 3 : nn < 2) continue;
    let v, p, d, S = null, t0 = null;
    if (art === 'schneiden') {
      v = zvNicht0(-3, 3);
      if (Math.abs(R.skalar(n, v)) < 1e-9) continue;
      S = zv(-3, 3); t0 = wahl([-2, -1, 1, 2, 3]);
      p = R.sub(S, R.mal(v, t0)); d = R.skalar(n, S);
    } else {
      v = R.kuerzeVektor(R.kreuz(n, zvNicht0(-2, 2)));
      if (R.istNull(v) || v.some((x) => Math.abs(x) > 5)) continue;
      p = zv(-3, 3); d = R.skalar(n, p) + (art === 'parallel' ? wahl([-3, -2, 2, 3, 4]) : 0);
    }
    if (p.some((x) => Math.abs(x) > 8) || Math.abs(d) > 20) continue;
    return { art, g: { p, v }, n, d, S, t0 };
  }
}

export const arten = [
  { id: 'gg', titel: 'Gerade und Gerade' },
  { id: 'ge', titel: 'Gerade und Ebene' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(['gg', 'ge']);
  const typ = art === 'gg' || art === 'ge' ? art : stufe === 'leicht' ? 'gg' : stufe === 'mittel' ? 'ge' : wahl(['gg', 'ge']);
  return typ === 'gg' ? aufgabeGG(stufe) : aufgabeGE(stufe);
}

function lageSchritt(optionen, soll, loesText, hinweise = {}, tipp2 = '') {
  return {
    id: 'lage', titel: 'Ergebnis',
    frage: 'Wie liegen die Objekte zueinander?',
    eingabe: { art: 'auswahl', optionen },
    pruefe: (w) => (w === soll ? { ok: true, wert: w } : { ok: false, hinweis: `${hinweise[w] || ''} Gleiche das mit deinen Ergebnissen aus den Schritten davor ab.`.trim() }),
    tipps: ['Schau auf die Schritte davor.', tipp2 || 'Fasse die Ergebnisse der Schritte davor zusammen.'],
    loesung: loesText, loesungWert: soll, zusammenfassung: () => loesText,
  };
}

function winkelSchritt(soll, formelTex, ebene = false) {
  return {
    id: 'winkel', titel: 'Schnittwinkel', _soll: [soll],
    frage: 'Berechne den Schnittwinkel (in Grad).',
    eingabe: { art: 'felder', felder: [{ name: 'w', label: '\\alpha \\approx' }] },
    pruefe: (w) => {
      const v = zahlWert(w.w);
      if (Math.abs(v - soll) <= 0.11) return { ok: true };
      if (Math.abs(v - (90 - soll)) <= 0.11) return { ok: false, hinweis: ebene ? 'Bei Gerade und Ebene: \\(\\sin\\), nicht \\(\\cos\\) – der Normalenvektor steht senkrecht auf der Ebene.' : 'Das ist der Ergänzungswinkel. Bei zwei Geraden wird mit \\(\\cos\\) gerechnet, nicht mit \\(\\sin\\).' };
      if (Math.abs(v - (180 - soll)) <= 0.11) return { ok: false, hinweis: 'Betrag im Zähler – der Schnittwinkel ist höchstens 90°.' };
      if (Math.abs(v - (soll * Math.PI) / 180) <= 0.011) return { ok: false, hinweis: 'Das ist das Bogenmaß. Stelle den Taschenrechner auf Grad (DEG) und rechne neu.' };
      merke({ art: 'zahl', a: v, b: soll });
      return { ok: false, hinweis: `\\(${formelTex}\\)` };
    },
    tipps: [`\\(${formelTex}\\)`, ebene ? 'Zähler: Skalarprodukt \\(\\vec{n} \\cdot \\vec{v}\\) aus dem ersten Schritt (mit Betragsstrichen), Nenner: beide Längen. Dann \\(\\sin^{-1}\\) (Taschenrechner in DEG).' : 'Zähler: Skalarprodukt der Richtungsvektoren (mit Betragsstrichen), Nenner: beide Längen. Dann \\(\\cos^{-1}\\) (Taschenrechner in DEG).'],
    loesung: `\\(\\alpha \\approx ${dezTex(soll, 1)}^\\circ\\)`, loesungWert: true, zusammenfassung: () => `\\(\\alpha \\approx ${dezTex(soll, 1)}^\\circ\\)`,
  };
}

function aufgabeGG(stufe) {
  const A = geradeGerade(stufe), { g, h, art } = A;
  const fertig = [], gezeigt = new Set();
  const LAGEN = { schneiden: 'schneiden sich', windschief: 'windschief', parallel: 'echt parallel', identisch: 'identisch' };
  const winkel = art === 'schneiden' ? R.winkel(g.v, h.v) > 90 ? 180 - R.winkel(g.v, h.v) : R.winkel(g.v, h.v) : 0;

  const S = {
    par: () => ({
      id: 'par', titel: 'Richtungsvektoren',
      frage: 'Sind die Richtungsvektoren Vielfache voneinander?',
      eingabe: { art: 'auswahl', optionen: jaNein },
      pruefe: (w) => {
        const soll = parallel(g.v, h.v) ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: soll === 'ja' ? 'Es gibt ein \\(k\\) mit \\(\\vec{w} = k \\cdot \\vec{v}\\), das in allen drei Koordinaten passt – rechne jede Koordinate einzeln nach (auch Minuszeichen und Nullen beachten).' : 'Ein \\(k\\), das nur in zwei Koordinaten passt, reicht nicht: Es muss für alle drei Koordinaten dasselbe sein.' };
      },
      tipps: ['Teile die Koordinaten durcheinander: Kommt jedes Mal dieselbe Zahl heraus?', `Gibt es ein \\(k\\) mit \\(${h.v[0]} = k \\cdot ${kk(g.v[0])}\\), \\(${h.v[1]} = k \\cdot ${kk(g.v[1])}\\) und \\(${h.v[2]} = k \\cdot ${kk(g.v[2])}\\) zugleich?`],
      loesung: parallel(g.v, h.v) ? `ja: \\(${vTex(h.v)} = ${R.zahl(h.v.find((x) => x) / g.v[h.v.findIndex((x) => x)]).replace('−', '-')} \\cdot ${vTex(g.v)}\\)` : 'nein – die Geraden sind nicht parallel',
      loesungWert: parallel(g.v, h.v) ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? 'Richtungsvektoren sind Vielfache → parallel oder identisch' : 'nicht parallel → schneiden oder windschief'),
    }),
    probe: () => ({
      id: 'probe', titel: 'Punktprobe',
      frage: `Liegt der Stützpunkt \\(${pTex(h.p, 'Q')}\\) von \\(h\\) auf \\(g\\)?`,
      eingabe: { art: 'auswahl', optionen: jaNein },
      pruefe: (w) => {
        const soll = art === 'identisch' ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: w === 'ja' ? 'Es reicht nicht, dass eine Zeile aufgeht: Rechne alle drei Zeilen einzeln nach. Sobald ein anderes \\(t\\) herauskommt, liegt \\(Q\\) nicht auf \\(g\\).' : 'Rechne jede Zeile einzeln nach \\(t\\) auf. Kommt überall dasselbe \\(t\\) heraus, liegt \\(Q\\) auf \\(g\\) – und die Geraden sind identisch.' };
      },
      tipps: [`\\(${vTex(h.p)} = ${vTex(g.p)} + t \\cdot ${vTex(g.v)}\\)`, `Erste Zeile: \\(${h.p[0]} = ${g.p[0]} + t \\cdot ${kk(g.v[0])}\\), danach zweite und dritte Zeile mit demselben Vorgehen.`],
      loesung: art === 'identisch' ? 'ja – in allen Zeilen dasselbe \\(t\\)' : 'nein – Widerspruch', loesungWert: art === 'identisch' ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? '\\(Q \\in g\\)' : '\\(Q \\notin g\\)'),
    }),
    lgs: () => ({
      id: 'lgs', titel: 'Gleichsetzen',
      frage: 'Setze \\(g\\) und \\(h\\) gleich. Hat das Gleichungssystem für \\(t\\) und \\(s\\) eine Lösung?',
      eingabe: { art: 'auswahl', optionen: [{ id: 'ja', text: 'ja, eine Lösung' }, { id: 'nein', text: 'nein, Widerspruch' }] },
      pruefe: (w) => {
        const soll = art === 'schneiden' ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: w === 'ja' ? 'Zwei Zeilen liefern \\(t\\) und \\(s\\) – aber erst die dritte Zeile entscheidet: Geht sie nicht auf, ist das System unlösbar.' : 'Auch negative oder gebrochene Werte für \\(t\\) und \\(s\\) sind gültige Lösungen. Löse zwei Zeilen und mach die Probe in der dritten.' };
      },
      tipps: [`\\(${vTex(g.p)} + t \\cdot ${vTex(g.v)} = ${vTex(h.p)} + s \\cdot ${vTex(h.v)}\\)`, 'Zwei Zeilen lösen, dritte Zeile zur Probe.'],
      loesung: art === 'schneiden' ? `ja: \\(t = ${A.t0},\\ s = ${A.s0}\\)` : 'nein – die dritte Zeile ergibt einen Widerspruch', loesungWert: art === 'schneiden' ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? 'LGS lösbar → Schnittpunkt' : 'LGS unlösbar → windschief'),
    }),
    ts: () => ({ _soll: [A.t0, A.s0],
      id: 'ts', titel: 'Parameter',
      frage: 'Gib die Lösung des Gleichungssystems an.',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', vorschau: false }, { name: 's', label: 's =', vorschau: false }] },
      pruefe: (w) => {
        const tOk = zahlGleich(w.t, A.t0), sOk = zahlGleich(w.s, A.s0);
        if (tOk && sOk) return { ok: true };
        if (A.t0 !== A.s0 && zahlGleich(w.t, A.s0) && zahlGleich(w.s, A.t0)) return { ok: false, hinweis: '\\(t\\) und \\(s\\) sind vertauscht: \\(t\\) gehört zu \\(g\\), \\(s\\) zu \\(h\\).' };
        if (tOk && zahlGleich(w.s, -A.s0)) return { ok: false, hinweis: '\\(t\\) stimmt. Bei \\(s\\) ist das Vorzeichen falsch: Beim Gleichsetzen steht \\(s \\cdot \\vec{w}\\) auf der anderen Seite, also \\(t \\vec{v} - s \\vec{w} = \\vec{q} - \\vec{p}\\).' };
        if (sOk && zahlGleich(w.t, -A.t0)) return { ok: false, hinweis: '\\(s\\) stimmt. Bei \\(t\\) ist das Vorzeichen falsch – prüfe das Umstellen der Gleichungen.' };
        if (tOk) return { ok: false, hinweis: '\\(t\\) stimmt, \\(s\\) noch nicht. Setze \\(t\\) in eine Zeile ein und löse nach \\(s\\).' };
        if (sOk) return { ok: false, hinweis: '\\(s\\) stimmt, \\(t\\) noch nicht. Setze \\(s\\) in eine Zeile ein und löse nach \\(t\\).' };
        merke({ art: 'zahl', a: zahlWert(w.t), b: A.t0, wo: 't =' });
        return { ok: false, hinweis: 'Zwei Zeilen nach \\(t\\) und \\(s\\) auflösen.' };
      },
      tipps: ['Additionsverfahren mit zwei Zeilen.', `Zeile 1: \\(${g.v[0]} \\cdot t - ${kk(h.v[0])} \\cdot s = ${h.p[0] - g.p[0]}\\), Zeile 2: \\(${g.v[1]} \\cdot t - ${kk(h.v[1])} \\cdot s = ${h.p[1] - g.p[1]}\\). Eliminiere eine Unbekannte.`],
      loesung: `\\(t = ${A.t0},\\ s = ${A.s0}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${A.t0},\\ s = ${A.s0}\\)`,
    }),
    S: () => ({ _soll: A.S,
      id: 'S', titel: 'Schnittpunkt',
      frage: 'Setze \\(t\\) in \\(g\\) ein.',
      eingabe: punktFeld('S'),
      pruefe: (w) => {
        const Pt = liesPunkt(w);
        if (gleich(Pt, A.S)) return { ok: true };
        if (gleich(Pt, R.add(g.p, R.mal(g.v, A.s0)))) return { ok: false, hinweis: 'In \\(g\\) wird der Parameter \\(t\\) eingesetzt, nicht \\(s\\). (Alternativ \\(s\\) in \\(h\\).)' };
        if (gleich(Pt, R.add(h.p, R.mal(h.v, A.t0)))) return { ok: false, hinweis: 'In \\(h\\) wird der Parameter \\(s\\) eingesetzt, nicht \\(t\\). (Alternativ \\(t\\) in \\(g\\).)' };
        if (gleich(Pt, R.sub(g.p, R.mal(g.v, A.t0)))) return { ok: false, hinweis: 'Das Vorzeichen von \\(t\\) stimmt nicht: Setze genau den berechneten Wert ein.' };
        if (gleich(Pt, g.p)) return { ok: false, hinweis: 'Das ist der Stützpunkt von \\(g\\) (\\(t = 0\\)). Setze den berechneten Wert für \\(t\\) ein.' };
        return { ok: false, hinweis: `\\(\\vec{OS} = ${vTex(g.p)} + ${kk(A.t0)} \\cdot ${vTex(g.v)}\\)` };
      },
      tipps: [`\\(t = ${A.t0}\\) in \\(g\\) einsetzen.`, `Koordinate für Koordinate: \\(x_S = ${g.p[0]} + ${kk(A.t0)} \\cdot ${kk(g.v[0])}\\), dann \\(y_S\\) und \\(z_S\\). Zur Probe auch \\(s\\) in \\(h\\) einsetzen.`],
      loesung: `\\(${pTex(A.S, 'S')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${pTex(A.S, 'S')}\\)`,
    }),
    winkel: () => winkelSchritt(winkel, '\\cos\\alpha = \\frac{|\\vec{v} \\cdot \\vec{w}|}{|\\vec{v}| \\cdot |\\vec{w}|}'),
    lage: () => lageSchritt(Object.entries(LAGEN).map(([id, text]) => ({ id, text })), art, `\\(g\\) und \\(h\\) sind ${LAGEN[art]}.`, { schneiden: 'Schneiden heißt: Die Richtungsvektoren sind keine Vielfachen und das Gleichungssystem hat genau eine Lösung.', windschief: 'Windschief heißt: Die Richtungsvektoren sind keine Vielfachen und das Gleichungssystem ist unlösbar (kein gemeinsamer Punkt).', parallel: 'Echt parallel heißt: Die Richtungsvektoren sind Vielfache und der Stützpunkt der einen Geraden liegt nicht auf der anderen.', identisch: 'Identisch heißt: Die Richtungsvektoren sind Vielfache und der Stützpunkt der einen Geraden liegt auch auf der anderen.' }, 'Vielfache Richtungsvektoren: ja führt zu parallel oder identisch (Punktprobe entscheidet), nein zu schneiden oder windschief (Gleichungssystem entscheidet).'),
  };

  const reihe = (c) => {
    const r = ['par'];
    const a = c.antworten;
    if (!a.par) return r;
    if (a.par === 'ja') r.push('probe');
    else { r.push('lgs'); if (a.lgs === 'ja') r.push('ts', 'S', ...(stufe === 'schwer' ? ['winkel'] : [])); }
    if (a.par === 'ja' ? a.probe : a.lgs) r.push('lage');
    return r;
  };

  const bild = () => [
    { art: 'gerade', ...g, farbe: BLAU, name: 'g' },
    { art: 'gerade', ...h, farbe: ROT, name: 'h' },
    ...(gezeigt.has('S') && A.S ? [{ art: 'punkt', p: A.S, farbe: DUNKEL, name: 'S' }] : []),
    ...(gezeigt.has('probe') ? [{ art: 'punkt', p: h.p, farbe: ROT, name: 'Q' }] : []),
  ];

  return {
    text: 'Untersuche die gegenseitige Lage der Geraden.',
    tex: [gTex(g, 'g', 't'), gTex(h, 'h', 's')],
    grafik: null, werte: { typ: 'gg', ...A, winkel },
    raum: { objekte: bild(), bereich: 6 },
    nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    naechster(c) {
      const id = reihe(c).find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

function aufgabeGE(stufe) {
  const A = geradeEbene(stufe), { g, n, d, art } = A;
  const nv = R.skalar(n, g.v), np = R.skalar(n, g.p);
  const fertig = [], gezeigt = new Set();
  const LAGEN = { schneiden: 'schneidet die Ebene', parallel: 'ist echt parallel zur Ebene', liegt: 'liegt in der Ebene' };
  const winkel = art === 'schneiden' ? (Math.asin(Math.min(1, Math.abs(nv) / (R.betrag(n) * R.betrag(g.v)))) * 180) / Math.PI : 0;

  const S = {
    nv: () => ({ _soll: [nv],
      id: 'nv', titel: 'Normalenvektor mal Richtungsvektor',
      frage: 'Berechne \\(\\vec{n} \\cdot \\vec{v}\\). Ist es 0, steht \\(\\vec{v}\\) senkrecht auf \\(\\vec{n}\\) – die Gerade ist dann parallel zur Ebene.',
      eingabe: { art: 'felder', felder: [{ name: 's', label: '\\vec{n} \\cdot \\vec{v} =', vorschau: false }] },
      pruefe: (w) => {
        if (zahlGleich(w.s, nv)) return { ok: true };
        if (np !== nv && zahlGleich(w.s, np)) return { ok: false, hinweis: 'Das ist \\(\\vec{n} \\cdot \\vec{p}\\) mit dem Stützpunkt. Für die Lage braucht man \\(\\vec{n} \\cdot \\vec{v}\\) mit dem Richtungsvektor.' };
        if (zahlGleich(w.s, np - d) && np - d !== nv) return { ok: false, hinweis: 'Hier ist das Skalarprodukt \\(\\vec{n} \\cdot \\vec{v}\\) gefragt – nicht die Punktprobe mit \\(\\vec{p}\\).' };
        merke({ art: 'zahl', a: zahlWert(w.s), b: nv });
        return { ok: false, hinweis: `Der Normalenvektor ist \\(${vTex(n)}\\) – die Zahlen vor \\(x, y, z\\).` };
      },
      tipps: [`\\(\\vec{n} = ${vTex(n)}\\) (Koeffizienten der Koordinatenform)`, `\\(${n[0]} \\cdot ${kk(g.v[0])} + ${kk(n[1])} \\cdot ${kk(g.v[1])} + ${kk(n[2])} \\cdot ${kk(g.v[2])}\\)`],
      loesung: `\\(${vTex(n)} \\cdot ${vTex(g.v)} = ${nv}\\)`, loesungWert: true, zusammenfassung: () => `\\(\\vec{n} \\cdot \\vec{v} = ${nv}\\)`,
    }),
    probe: () => ({
      id: 'probe', titel: 'Punktprobe',
      frage: `Liegt der Stützpunkt \\(${pTex(g.p, 'P')}\\) in \\(E\\)?`,
      eingabe: { art: 'auswahl', optionen: jaNein },
      pruefe: (w) => {
        const soll = art === 'liegt' ? 'ja' : 'nein';
        return w === soll ? { ok: true, wert: w } : { ok: false, hinweis: w === 'ja' ? `\\(\\vec{n} \\cdot \\vec{v} = 0\\) sagt nur, dass \\(g\\) parallel zur Ebene verläuft. Ob \\(g\\) in der Ebene liegt, zeigt erst die Punktprobe: links kommt \\(${np}\\) heraus.` : `Setze \\(P\\) in die Ebenengleichung ein: links kommt \\(${np}\\) heraus. Stimmt das mit der rechten Seite überein, liegt \\(P\\) in \\(E\\) – und mit \\(\\vec{n} \\cdot \\vec{v} = 0\\) die ganze Gerade.` };
      },
      tipps: ['Koordinaten von \\(P\\) in die Ebenengleichung einsetzen.', `Rechne \\(${n[0]} \\cdot ${kk(g.p[0])} + ${kk(n[1])} \\cdot ${kk(g.p[1])} + ${kk(n[2])} \\cdot ${kk(g.p[2])}\\) und vergleiche mit \\(${d}\\).`],
      loesung: `\\(${np} ${np === d ? '=' : '\\neq'} ${d}\\) – ${art === 'liegt' ? 'ja' : 'nein'}`, loesungWert: art === 'liegt' ? 'ja' : 'nein',
      zusammenfassung: (w) => (w === 'ja' ? '\\(P \\in E\\)' : '\\(P \\notin E\\)'),
    }),
    t: () => ({ _soll: [A.t0],
      id: 't', titel: 'Einsetzen',
      frage: 'Setze die Gerade in die Ebenengleichung ein und löse nach \\(t\\).',
      eingabe: { art: 'felder', felder: [{ name: 't', label: 't =', vorschau: false }] },
      pruefe: (w) => {
        if (zahlGleich(w.t, A.t0)) return { ok: true };
        if (zahlGleich(w.t, -A.t0)) return { ok: false, hinweis: `Vorzeichenfehler beim Umstellen: Aus \\(${mitT(np, nv)} = ${d}\\) folgt erst \\(${kk(nv)}t = ${d} - ${kk(np)}\\), dann geteilt durch \\(${nv}\\).` };
        if (zahlGleich(w.t, d - np)) return { ok: false, hinweis: `Noch durch den Faktor \\(${nv}\\) vor \\(t\\) teilen.` };
        merke({ art: 'zahl', a: zahlWert(w.t), b: A.t0 });
        return { ok: false, hinweis: `Du erhältst \\(${mitT(np, nv)} = ${d}\\).` };
      },
      tipps: [`\\(x = ${mitT(g.p[0], g.v[0]).replace(/ [+-] 0?t$/, (m) => (g.v[0] ? m : ''))}\\) usw. in \\(${koordTex(n, d)}\\) einsetzen.`, `\\(${mitT(np, nv)} = ${d}\\)`],
      loesung: `\\(${mitT(np, nv)} = ${d} \\Rightarrow t = ${A.t0}\\)`, loesungWert: true, zusammenfassung: () => `\\(t = ${A.t0}\\)`,
    }),
    S: () => ({ _soll: A.S,
      id: 'S', titel: 'Durchstoßpunkt',
      frage: 'Setze \\(t\\) in die Gerade ein.',
      eingabe: punktFeld('S'),
      pruefe: (w) => {
        const Pt = liesPunkt(w);
        if (gleich(Pt, A.S)) return { ok: true };
        if (gleich(Pt, g.p)) return { ok: false, hinweis: 'Das ist der Stützpunkt von \\(g\\) (\\(t = 0\\)). Setze den berechneten Wert für \\(t\\) ein.' };
        if (gleich(Pt, R.sub(g.p, R.mal(g.v, A.t0)))) return { ok: false, hinweis: 'Das Vorzeichen von \\(t\\) stimmt nicht: Setze genau den berechneten Wert ein.' };
        return { ok: false, hinweis: `\\(\\vec{OS} = ${vTex(g.p)} + ${kk(A.t0)} \\cdot ${vTex(g.v)}\\)` };
      },
      tipps: [`\\(t = ${A.t0}\\) einsetzen.`, `Koordinate für Koordinate: \\(x_S = ${g.p[0]} + ${kk(A.t0)} \\cdot ${kk(g.v[0])}\\), dann \\(y_S\\) und \\(z_S\\). Probe: \\(S\\) erfüllt die Ebenengleichung.`],
      loesung: `\\(${pTex(A.S, 'S')}\\)`, loesungWert: true, zusammenfassung: () => `\\(${pTex(A.S, 'S')}\\)`,
    }),
    winkel: () => winkelSchritt(winkel, '\\sin\\alpha = \\frac{|\\vec{n} \\cdot \\vec{v}|}{|\\vec{n}| \\cdot |\\vec{v}|}', true),
    lage: () => lageSchritt(Object.entries(LAGEN).map(([id, text]) => ({ id, text: `\\(g\\) ${text}` })), art, `\\(g\\) ${LAGEN[art]}.`, { schneiden: 'Die Gerade schneidet die Ebene, wenn \\(\\vec{n} \\cdot \\vec{v} \\neq 0\\) ist (genau ein Schnittpunkt).', parallel: 'Echt parallel heißt: \\(\\vec{n} \\cdot \\vec{v} = 0\\) und der Stützpunkt liegt nicht in \\(E\\).', liegt: 'Liegt in der Ebene heißt: \\(\\vec{n} \\cdot \\vec{v} = 0\\) und der Stützpunkt liegt in \\(E\\).' }, '\\(\\vec{n} \\cdot \\vec{v} \\neq 0\\): Schnittpunkt. \\(\\vec{n} \\cdot \\vec{v} = 0\\): Die Punktprobe entscheidet zwischen parallel und liegt in der Ebene.'),
  };

  const reihe = (c) => {
    const a = c.antworten;
    const r = ['nv'];
    if (!('nv' in a)) return r;
    if (Math.abs(nv) < 1e-9) { r.push('probe'); if (a.probe) r.push('lage'); }
    else r.push('t', 'S', ...(stufe === 'schwer' ? ['winkel'] : []), 'lage');
    return r;
  };

  const bild = () => [
    { art: 'ebene', n, d, farbe: TUERKIS, name: 'E' },
    { art: 'gerade', ...g, farbe: BLAU, name: 'g' },
    ...(gezeigt.has('S') && A.S ? [{ art: 'punkt', p: A.S, farbe: DUNKEL, name: 'S' }] : []),
    ...(gezeigt.has('probe') ? [{ art: 'punkt', p: g.p, farbe: BLAU, name: 'P' }] : []),
  ];

  return {
    text: 'Untersuche die Lage der Geraden zur Ebene.',
    tex: [gTex(g), `E\\colon\\ ${koordTex(n, d)}`],
    grafik: null, werte: { typ: 'ge', ...A, nv, winkel },
    raum: { objekte: bild(), bereich: 6 },
    nachSchritt: (sid) => { gezeigt.add(sid); return { raum: bild() }; },
    naechster(c) {
      const id = reihe(c).find((x) => !fertig.includes(x));
      if (!id) return null;
      fertig.push(id);
      return S[id]();
    },
  };
}

export { mischen, zufall };
