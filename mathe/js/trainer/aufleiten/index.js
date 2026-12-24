// Trainer: Grafisches Aufleiten – vom Graphen von f auf Eigenschaften der Stammfunktion F schließen

import { Polynom } from '../../core/polynom.js';
import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, mischen, mengeTex, pruefeMenge, zahlWert } from '../gemeinsam.js';
import { auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Grafisches Aufleiten';
export const stufen = ['leicht', 'mittel', 'schwer'];

const stamm = (p) => new Polynom([0, ...p.k.map((c, i) => c.div(i + 1))]);
const ausNullstellen = (k, ns) => ns.reduce((p, z) => p.mal(new Polynom([-z, 1])), new Polynom([1])).mal(Bruch.ausDezimal(k));
const B = (v) => Bruch.ausDezimal(v);
const liste = (l) => l.map((x) => `\\(x = ${x}\\)`).join(' und ');

function mengenSchritt({ id, titel, frage, soll, extra = () => null, tipps, loesung }) {
  const l = soll.map(B);
  return {
    id, titel, frage, _antwort: { keine: !soll.length, werte: soll.map(String) },
    eingabe: { art: 'menge', variable: 'x' },
    pruefe: (w) => {
      const h = !w.keine && extra((w.werte || []).map(zahlWert));
      return h ? { ok: false, hinweis: h } : pruefeMenge(w, l);
    },
    tipps, loesung: loesung || mengeTex(l), loesungWert: true, zusammenfassung: () => loesung || mengeTex(l),
  };
}

// Extremstellen von F = Nullstellen von f mit Vorzeichenwechsel; doppelte = Stellen, an denen f nur berührt
function exSchritt({ ex, doppelte = [], andere = [] }) {
  return mengenSchritt({
    id: 'ex', titel: 'Extremstellen von F', frage: 'An welchen Stellen hat \\(F\\) Extremstellen? Lies am Graphen von \\(f = F\'\\) ab.', soll: ex,
    extra: (v) => {
      if (v.some((u) => doppelte.some((d) => Math.abs(u - d) < 1e-6))) return 'An einer dieser Stellen berührt \\(f\\) die x-Achse nur. Dort gibt es keinen Vorzeichenwechsel, also kein Extremum von \\(F\\).';
      if (v.some((u) => andere.some((d) => Math.abs(u - d) < 1e-6))) return 'Dort hat \\(f\\) selbst einen Hoch- oder Tiefpunkt. Extremstellen von \\(F\\) sind die Nullstellen von \\(f\\).';
      return null;
    },
    tipps: ['Extremstellen von \\(F\\) sind die Nullstellen von \\(f\\) mit Vorzeichenwechsel.', 'Suche die Stellen, an denen der Graph von \\(f\\) die x-Achse schneidet. Berührt er sie nur, zählt die Stelle nicht.'],
  });
}

function artSchritt(f, ex) {
  const art = (x) => (f.wert(x - 0.01) > 0 ? 'hoch' : 'tief');
  const s = reihenSchritt({
    id: 'art', titel: 'Hoch- oder Tiefpunkt?', frage: 'Was hat \\(F\\) an diesen Stellen: einen Hochpunkt oder einen Tiefpunkt?',
    reihen: ex.map((x) => ({ label: `\\(x = ${x}\\)`, optionen: [{ id: 'hoch', text: 'Hochpunkt' }, { id: 'tief', text: 'Tiefpunkt' }], soll: art(x), hinweis: `Schau bei \\(x = ${x}\\): Ist \\(f\\) links davon positiv, steigt \\(F\\) dort erst.` })),
    tipps: ['Wo \\(f\\) oberhalb der x-Achse liegt, steigt \\(F\\).', 'Prüfe links und rechts jeder Stelle das Vorzeichen von \\(f\\). Steigt \\(F\\) erst und fällt dann, ist es ein Hochpunkt.'],
    loesung: ex.map((x) => `\\(x = ${x}\\): ${art(x) === 'hoch' ? 'Hochpunkt' : 'Tiefpunkt'}`).join(', '),
  });
  return s;
}

function wpSchritt(wp, ex) {
  return mengenSchritt({
    id: 'wp', titel: 'Wendestellen von F', frage: wp.length > 1 ? 'Wo hat \\(F\\) Wendestellen?' : 'Wo hat \\(F\\) eine Wendestelle?', soll: wp,
    extra: (v) => (v.some((u) => ex.some((e) => Math.abs(u - e) < 1e-6 && !wp.some((w) => Math.abs(w - e) < 1e-6))) ? 'Das ist eine Extremstelle von \\(F\\). Wendestellen von \\(F\\) liegen dort, wo \\(f\\) einen Hoch- oder Tiefpunkt hat.' : null),
    tipps: ['Wendestellen von \\(F\\) sind die Extremstellen von \\(f\\).', 'Suche die Hoch- und Tiefpunkte des Graphen von \\(f\\). Gefragt sind nur ihre x-Werte.'],
  });
}

function aussagen(pool) {
  const l = mischen(pool).slice(0, 3);
  return reihenSchritt({
    id: 'aus', titel: 'Wahr oder falsch?', frage: 'Beurteile die Aussagen über \\(F\\).',
    reihen: l.map(([t, w, h]) => ({ label: t, optionen: [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }], soll: w ? 'w' : 'f', hinweis: h })),
    tipps: ['Der Graph zeigt die Steigung von \\(F\\), nicht die Höhe von \\(F\\).', 'Vorzeichen von \\(f\\): Steigen oder Fallen von \\(F\\). Steigen oder Fallen von \\(f\\): Links- oder Rechtskurve von \\(F\\).'],
    loesung: l.map(([t, w, h]) => `${t} ${w ? 'Wahr' : 'Falsch'}. ${h}`).join(' '),
  });
}

function bau(art, stufe) {
  let f, p, q, ex, schritte, doppelt = false, wp = [];
  const k = wahl([1, -1, 0.5, -0.5]);
  const linear = () => { p = zufall(-3, 3); f = ausNullstellen(wahl([1, -1, 2, -2, 0.5, -0.5]), [p]); q = p; ex = [p]; };
  const parabel = () => { do { p = zufall(-4, 2); q = p + zufall(2, 5); } while (q > 4); f = ausNullstellen(k, [p, q]); ex = [p, q]; wp = [(p + q) / 2]; };
  const monoWahl = (x0) => auswahlSchritt({
    id: 'mono', titel: 'Monotonie von F', frage: `Wie verhält sich \\(F\\) für \\(x > ${x0}\\)?`,
    optionen: [{ id: 'steigt', text: '\\(F\\) steigt' }, { id: 'faellt', text: '\\(F\\) fällt' }], soll: f.wert(x0 + 0.5) > 0 ? 'steigt' : 'faellt',
    tipps: ['Ist \\(f > 0\\), steigt \\(F\\).', `Liegt der Graph von \\(f\\) rechts von \\(x = ${x0}\\) über oder unter der x-Achse?`],
    loesung: f.wert(x0 + 0.5) > 0 ? '\\(f > 0\\), also steigt \\(F\\).' : '\\(f < 0\\), also fällt \\(F\\).',
    hinweise: { steigt: 'Entscheidend ist nicht, ob \\(f\\) steigt, sondern ob \\(f\\) über der x-Achse liegt.', faellt: 'Entscheidend ist nicht, ob \\(f\\) fällt, sondern ob \\(f\\) unter der x-Achse liegt.' },
  });

  if (art === 'extrema') {
    if (stufe === 'leicht') { linear(); schritte = [exSchritt({ ex }), artSchritt(f, ex)]; }
    else if (stufe === 'mittel') { parabel(); schritte = [exSchritt({ ex, andere: wp }), artSchritt(f, ex)]; }
    else if (Math.random() < 0.5) {
      p = zufall(-4, -1); const m = p + 2; q = m + 2;
      f = ausNullstellen(wahl([0.5, -0.5]), [p, m, q]); ex = [p, m, q];
      schritte = [exSchritt({ ex }), artSchritt(f, ex)];
    } else {
      // doppelte Nullstelle: Sattelpunkt von F
      const d = zufall(-3, 2), e = d + wahl([-3, -2, 2, 3]);
      f = ausNullstellen(wahl([0.5, -0.5]), [d, d, e]); ex = [e]; doppelt = true; p = d; q = e;
      schritte = [exSchritt({ ex, doppelte: [d] }), artSchritt(f, ex), auswahlSchritt({
        id: 'sattel', titel: 'Die andere Nullstelle', frage: `Auch bei \\(x = ${d}\\) ist \\(f(x) = 0\\). Was hat \\(F\\) dort?`,
        optionen: [{ id: 'sattel', text: 'einen Sattelpunkt' }, { id: 'hoch', text: 'einen Hochpunkt' }, { id: 'tief', text: 'einen Tiefpunkt' }], soll: 'sattel',
        tipps: ['Wechselt \\(f\\) dort das Vorzeichen?', 'Die Tangente an \\(F\\) ist dort waagerecht, aber \\(F\\) steigt (oder fällt) auf beiden Seiten.'],
        loesung: 'Kein Vorzeichenwechsel und waagerechte Tangente: Sattelpunkt.' })];
    }
  } else if (art === 'wende') {
    if (stufe === 'leicht') {
      parabel();
      const links = f.wert(wp[0] + 1) > f.wert(wp[0] + 0.5);
      schritte = [wpSchritt(wp, ex), auswahlSchritt({
        id: 'kr', titel: 'Krümmung', frage: `Welche Krümmung hat der Graph von \\(F\\) rechts von der Wendestelle?`,
        optionen: [{ id: 'links', text: 'Linkskurve' }, { id: 'rechts', text: 'Rechtskurve' }], soll: links ? 'links' : 'rechts',
        tipps: ['\\(F\'\' = f\'\\)', 'Steigt \\(f\\), nimmt die Steigung von \\(F\\) zu: Linkskurve. Fällt \\(f\\), ist es eine Rechtskurve.'],
        loesung: links ? '\\(f\\) steigt dort, also Linkskurve.' : '\\(f\\) fällt dort, also Rechtskurve.' })];
    } else if (stufe === 'mittel') { parabel(); schritte = [exSchritt({ ex, andere: wp }), artSchritt(f, ex), wpSchritt(wp, ex)]; }
    else {
      // f = k (x-d)² (x-e) mit |e-d| = 3: Extremstellen von f bei d und d ± 2
      const d = zufall(-2, 1), e = d + wahl([-3, 3]);
      f = ausNullstellen(wahl([0.5, -0.5]), [d, d, e]); ex = [e]; doppelt = true; p = d; q = e; wp = [d, d + (2 * (e - d)) / 3].sort((u, v) => u - v);
      schritte = [exSchritt({ ex, doppelte: [d], andere: [wp[1]] }), artSchritt(f, ex), wpSchritt(wp, ex), auswahlSchritt({
        id: 'sattel', titel: 'Besonderer Punkt', frage: `Was hat \\(F\\) an der Stelle \\(x = ${d}\\)?`,
        optionen: [{ id: 'sattel', text: 'einen Sattelpunkt' }, { id: 'hoch', text: 'einen Hochpunkt' }, { id: 'tief', text: 'einen Tiefpunkt' }, { id: 'nichts', text: 'nur eine Nullstelle' }], soll: 'sattel',
        tipps: ['Dort ist \\(f = 0\\) und \\(f\\) hat ein Extremum.', 'Waagerechte Tangente und Wendestelle zugleich: Wie heißt so ein Punkt?'],
        loesung: 'Waagerechte Tangente an einer Wendestelle: Sattelpunkt. Die Höhe von \\(F\\) sieht man am Graphen von \\(f\\) nicht.' })];
    }
  } else {
    if (stufe === 'leicht') {
      linear();
      const steigtRechts = f.wert(p + 1) > 0;
      schritte = [monoWahl(p), auswahlSchritt({
        id: 'art', titel: 'Extrempunkt', frage: `Was folgt daraus für die Stelle \\(x = ${p}\\)?`,
        optionen: [{ id: 'hoch', text: '\\(F\\) hat dort einen Hochpunkt' }, { id: 'tief', text: '\\(F\\) hat dort einen Tiefpunkt' }], soll: steigtRechts ? 'tief' : 'hoch',
        tipps: ['Vergleiche, was \\(F\\) links und rechts der Stelle tut.', 'Erst fallen, dann steigen: Tiefpunkt. Erst steigen, dann fallen: Hochpunkt.'],
        loesung: steigtRechts ? 'Erst fällt \\(F\\), dann steigt \\(F\\): Tiefpunkt.' : 'Erst steigt \\(F\\), dann fällt \\(F\\): Hochpunkt.' })];
    } else if (stufe === 'mittel') {
      parabel();
      const innenSteigt = f.wert((p + q) / 2) > 0;
      schritte = [auswahlSchritt({
        id: 'int', titel: 'Wo fällt F?', frage: 'Auf welchem Bereich fällt \\(F\\)?',
        optionen: [{ id: 'innen', text: `zwischen \\(${p}\\) und \\(${q}\\)` }, { id: 'aussen', text: `für \\(x < ${p}\\) und für \\(x > ${q}\\)` }, { id: 'links', text: `für \\(x < ${(p + q) / 2}\\)`.replace('.', '{,}') }, { id: 'rechts', text: `für \\(x > ${(p + q) / 2}\\)`.replace('.', '{,}') }],
        soll: innenSteigt ? 'aussen' : 'innen',
        tipps: ['\\(F\\) fällt, wo \\(f\\) negativ ist.', 'Suche den Bereich, in dem der Graph von \\(f\\) unter der x-Achse verläuft.'],
        loesung: innenSteigt ? `Unter der x-Achse liegt \\(f\\) für \\(x < ${p}\\) und \\(x > ${q}\\).` : `Unter der x-Achse liegt \\(f\\) zwischen \\(${p}\\) und \\(${q}\\).`,
        hinweise: { links: 'Du hast das Fallen von \\(f\\) betrachtet. Es zählt das Vorzeichen von \\(f\\).', rechts: 'Du hast das Fallen von \\(f\\) betrachtet. Es zählt das Vorzeichen von \\(f\\).' } }),
      artSchritt(f, ex)];
    } else {
      parabel();
      const m = (p + q) / 2, mt = String(m).replace('.', '{,}'), innenPos = f.wert(m) > 0;
      schritte = [auswahlSchritt({
        id: 'vgl', titel: 'Funktionswerte vergleichen', frage: `Welcher Wert ist größer: \\(F(${p})\\) oder \\(F(${q})\\)?`,
        optionen: [{ id: 'p', text: `\\(F(${p})\\)` }, { id: 'q', text: `\\(F(${q})\\)` }, { id: 'gleich', text: 'beide gleich groß' }], soll: innenPos ? 'q' : 'p',
        tipps: ['Was tut \\(F\\) zwischen diesen beiden Stellen?', `\\(F(${q}) - F(${p}) = \\int_{${p}}^{${q}} f(x)\\,dx\\). Welches Vorzeichen hat das Integral?`],
        loesung: innenPos ? `Zwischen \\(${p}\\) und \\(${q}\\) ist \\(f > 0\\), \\(F\\) steigt: \\(F(${q}) > F(${p})\\).` : `Zwischen \\(${p}\\) und \\(${q}\\) ist \\(f < 0\\), \\(F\\) fällt: \\(F(${p}) > F(${q})\\).` }),
      aussagen([
        [`Bei \\(x = ${mt}\\) hat \\(F\\) eine Wendestelle.`, true, 'Dort hat \\(f\\) sein Extremum.'],
        [`Bei \\(x = ${mt}\\) hat \\(F\\) eine Extremstelle.`, false, 'Dort ist \\(f\\) nicht 0.'],
        [`Bei \\(x = ${mt}\\) ist der Graph von \\(F\\) ${innenPos ? 'am steilsten ansteigend (im Bereich zwischen den Extremstellen)' : 'am steilsten fallend (im Bereich zwischen den Extremstellen)'}.`, true, 'Dort ist der Betrag von \\(f\\) zwischen den Nullstellen am größten.'],
        [`\\(F(${p}) = 0\\)`, false, `Aus \\(f(${p}) = 0\\) folgt nur eine waagerechte Tangente. Die Höhe von \\(F\\) hängt von der Konstanten ab.`],
        ['Es gibt nur eine Stammfunktion zu diesem \\(f\\).', false, 'Jede Verschiebung in y-Richtung ist auch eine Stammfunktion.'],
        [`\\(F\\) ist zwischen \\(${p}\\) und \\(${q}\\) streng monoton ${innenPos ? 'wachsend' : 'fallend'}.`, true, 'Dort hat \\(f\\) ein festes Vorzeichen.'],
        ['Der Graph von \\(F\\) ist im ganzen Bereich linksgekrümmt.', false, 'Die Krümmung wechselt am Scheitel von \\(f\\).'],
      ])];
    }
  }

  const F = stamm(f), C = -F.wert((p + q) / 2);
  const gez = new Set();
  const bild = () => ({
    funktionen: [{ f: (x) => f.wert(x), farbe: FARBEN[0] }, ...(schritte.every((s) => gez.has(s.id)) ? [{ f: (x) => F.wert(x) + C, farbe: FARBEN[1], gestrichelt: true }] : [])],
    kreuze: gez.has('ex') ? ex.map((x) => ({ x, y: 0 })) : [],
  });
  const fertig = [];
  return {
    text: 'Abgebildet ist der Graph von \\(f\\). \\(F\\) ist eine Stammfunktion von \\(f\\), also \\(F\' = f\\).', tex: null,
    grafik: { ...bild(), mitte: { x: ex.length > 1 ? (ex[0] + ex[ex.length - 1]) / 2 : (p + q) / 2, y: 0 }, einheiten: { x: 12, y: 10 } },
    werte: { f, ex, wp, doppelt, p, q },
    nachSchritt: (sid) => { gez.add(sid); return bild(); },
    naechster() { const s = schritte.find((x) => !fertig.includes(x.id)); if (!s) return null; fertig.push(s.id); return s; },
  };
}

export const arten = [
  { id: 'extrema', titel: 'Extremstellen der Stammfunktion' },
  { id: 'wende', titel: 'Wendestellen und Krümmung' },
  { id: 'monotonie', titel: 'Monotonie und Werte von F' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix' || !arten.some((a) => a.id === art)) art = wahl(arten).id;
  return bau(art, stufe);
}
