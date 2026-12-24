// Textaufgaben zu Brüchen: Anteile, Reste, Rezepte, Bruch von einem Bruch
import { zahlSchritt, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import { B, bt, gem, gemTex, mitGem, d, dt, ggt, wahl, zufall, mischen, svg, streifenSvg, bruchSchritt, exaktSchritt } from '../bruchrechnen/teile.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];

const zs = exaktSchritt;
// „: 1 ·“ und „· 1“ weglassen
const ohneEins = (t) => t.replace(/ : 1 \\cdot /g, ' \\cdot ').replace(/ \\cdot 1(?![\d{,])/g, '');
const zahl = (id, titel_, frage, soll, tipps, loesung, nach = '', extra = {}) => zs({ id, titel: titel_, frage, felder: [{ label: '=', soll, nach: nach ? `\\text{ ${nach}}` : '' }], tipps: tipps.map(ohneEins), loesung: ohneEins(loesung), ...extra });
const bruch = (id, titel_, frage, soll, tipps, loesung, extra = {}) => bruchSchritt({ id, titel: titel_, frage, soll, tipps, loesung, ...extra });
const name2 = () => mischen(['Lena', 'Tarek', 'Sofia', 'Ben', 'Amira', 'Jakob', 'Elif', 'Paul']).slice(0, 2);
const teilerfremd = (n) => { let z; do z = zufall(1, n - 1); while (ggt(z, n) > 1); return z; };
// zwei Stammbrüche oder echte Brüche, deren Summe kleiner als 1 ist
const zweiAnteile = (ns) => { let a, b; do { const n = wahl(ns), m = wahl(ns); a = [teilerfremd(n), n]; b = [teilerfremd(m), m]; } while (a[1] === b[1] || a[0] / a[1] + b[0] / b[1] >= 0.95); return [a, b]; };
const kgv = (a, b) => (a * b) / ggt(a, b);

// ---------- Anteile ----------
function schulweg(stufe) {
  const [ort, a1, a2, a3] = wahl([['In der Klasse 6b', 'kommen mit dem Bus', 'kommen mit dem Rad', 'gehen zu Fuß'], ['Im Sportverein', 'spielen Fußball', 'turnen', 'schwimmen']]);
  if (stufe === 'leicht') {
    const n = wahl([4, 5, 6, 7, 8]), z = teilerfremd(n), g = n * zufall(3, 6);
    return { text: `${ort} sind ${g} Kinder. \\(${bt(z, n)}\\) von ihnen ${a1}.`, teile: [
      zahl('a', 'Anzahl', `Wie viele Kinder ${a1}?`, (g / n) * z, [`Wie viele Kinder sind \\(${bt(1, n)}\\) von ${g}?`, `Rechne \\(${g} : ${n}\\) und dann mal \\(${z}\\).`], `\\(${g} : ${n} \\cdot ${z} = ${(g / n) * z}\\)`),
      zahl('b', 'Die anderen', 'Wie viele Kinder sind es nicht?', g - (g / n) * z, ['Ziehe von allen Kindern ab.'], `\\(${g} - ${(g / n) * z} = ${g - (g / n) * z}\\)`),
    ] };
  }
  if (stufe === 'mittel') {
    const [a, b] = zweiAnteile([3, 4, 5, 6, 8]), h = kgv(a[1], b[1]), g = h * (h < 10 ? 4 : h < 16 ? 2 : 1);
    const x = (g / a[1]) * a[0], y = (g / b[1]) * b[0], r = B(g - x - y, g);
    return { text: `${ort} sind ${g} Kinder. \\(${bt(a[0], a[1])}\\) ${a1}, \\(${bt(b[0], b[1])}\\) ${a2}, alle anderen ${a3}.`, teile: [
      zs({ id: 'a', titel: 'Beide Gruppen', frage: `Wie viele Kinder ${a1}, wie viele ${a2}?`, felder: [{ label: '1.\\ \\text{Gruppe} =', soll: x }, { label: '2.\\ \\text{Gruppe} =', soll: y }], tipps: ['Berechne jeden Anteil von allen Kindern.', ohneEins(`\\(${g} : ${a[1]} \\cdot ${a[0]}\\)`)], loesung: ohneEins(`\\(${g} : ${a[1]} \\cdot ${a[0]} = ${x}\\) und \\(${g} : ${b[1]} \\cdot ${b[0]} = ${y}\\)`) }),
      bruch('b', 'Anteil der Übrigen', `Welcher Anteil der Kinder ${a3 === 'gehen zu Fuß' ? 'geht zu Fuß' : 'schwimmt'}? Gib ihn gekürzt an.`, r, ['Wie viele Kinder bleiben übrig?', `Teile diese Zahl durch ${g} und kürze.`], `\\(${g} - ${x} - ${y} = ${g - x - y}\\), also \\(${bt(g - x - y, g)}${r.n !== g ? ` = ${r.tex()}` : ''}\\)`),
    ] };
  }
  const n = wahl([5, 7, 8, 9]), z = wahl([2, 3, 4].filter((v) => ggt(v, n) === 1)), e = wahl([4, 6]), g = n * e, m = wahl([2, 3, 4, 6].filter((v) => g % v === 0 && v !== n));
  const zahlSatz = a1.startsWith('spielen') ? `spielen ${z * e} Kinder Fußball` : `kommen ${z * e} Kinder mit dem Bus`;
  return { text: `${ort} ${zahlSatz}. Das sind \\(${bt(z, n)}\\) aller Kinder dort.`, teile: [
    zahl('a', 'Alle Kinder', 'Wie viele Kinder sind es insgesamt?', g, [`${z * e} Kinder sind \\(${z}\\) von \\(${n}\\) gleichen Teilen. Wie groß ist ein Teil?`, `\\(${z * e} : ${z} = ${e}\\)`], `\\(${z * e} : ${z} \\cdot ${n} = ${g}\\)`),
    zahl('b', 'Ein anderer Anteil', `\\(${bt(1, m)}\\) aller Kinder dort haben ein Haustier. Wie viele Kinder sind das?`, g / m, ['Jetzt kennst du alle Kinder.', 'Teile die Gesamtzahl durch den Nenner.'], `\\(${g} : ${m} = ${g / m}\\)`),
  ] };
}
function beet(stufe) {
  const wo = wahl(['Ein Schulgarten', 'Ein Gemüsefeld']);
  if (stufe === 'leicht') {
    const n = wahl([3, 4, 5, 6, 8]), g = n * zufall(3, 9);
    let z; do z = teilerfremd(n); while (z === 1); // sonst wäre b) dieselbe Frage wie a)
    return { text: `${wo} ist ${g} m² groß. Auf \\(${bt(z, n)}\\) der Fläche wachsen Kartoffeln.${streifenSvg(n, z, { aria: 'Feld als Streifen aus gleich großen Teilen, ein Anteil gefärbt' })}`, teile: [
      zahl('a', 'Ein Streifen', 'Wie groß ist ein Teil des Streifens?', g / n, ['Alle Teile zusammen sind die ganze Fläche.'], `\\(${g} : ${n} = ${g / n}\\) m²`, 'm²'),
      zahl('b', 'Kartoffeln', 'Auf wie vielen Quadratmetern wachsen Kartoffeln?', (g / n) * z, [`Es sind \\(${z}\\) Teile.`], `\\(${g / n} \\cdot ${z} = ${(g / n) * z}\\) m²`, 'm²'),
    ] };
  }
  if (stufe === 'mittel') {
    const [a, b] = zweiAnteile([3, 4, 5, 6]), h = kgv(a[1], b[1]), g = h * zufall(2, 5), sum = B(a[0], a[1]).add(B(b[0], b[1])), r = B(1).sub(sum);
    return { text: `${wo} ist ${g} m² groß. Auf \\(${bt(a[0], a[1])}\\) wachsen Tomaten, auf \\(${bt(b[0], b[1])}\\) Bohnen. Der Rest ist Rasen.`, teile: [
      bruch('a', 'Gemüse zusammen', 'Welcher Anteil ist mit Gemüse bepflanzt?', sum, ['Addiere die beiden Anteile.', `Mache gleichnamig. Der Hauptnenner ist \\(${h}\\).`], `\\(${bt(a[0], a[1])} + ${bt(b[0], b[1])} = ${sum.tex()}\\)`),
      bruch('b', 'Rasen', 'Welcher Anteil ist Rasen?', r, ['Das Ganze ist 1.'], `\\(1 - ${sum.tex()} = ${r.tex()}\\)`),
      zahl('c', 'Rasenfläche', 'Wie viele Quadratmeter Rasen sind es?', (g / r.n) * r.z, [`Berechne \\(${r.tex()}\\) von ${g} m².`], `\\(${g} : ${r.n} \\cdot ${r.z} = ${(g / r.n) * r.z}\\) m²`, 'm²'),
    ] };
  }
  const n = wahl([4, 5, 6, 8]), z = teilerfremd(n), rest = (n - z) * 2 * zufall(2, 6), g = (rest / (n - z)) * n, teil_ = g - rest, m = wahl([2, 3, 4, 5, 6, 8].filter((v) => teil_ % v === 0));
  const s = teil_ / (m || 1);
  return { text: `Auf \\(${bt(z, n)}\\) von ${wo === 'Ein Schulgarten' ? 'einem Schulgarten' : 'einem Gemüsefeld'} wachsen Blumen. Ohne Blumen bleiben ${rest} m² übrig.`, teile: [
    zahl('a', 'Ganze Fläche', 'Wie groß ist die ganze Fläche?', g, [`Welchem Anteil entsprechen die ${rest} m²?`, `Es sind \\(${bt(n - z, n)}\\) der Fläche.`], `\\(${rest} : ${n - z} \\cdot ${n} = ${g}\\) m²`, 'm²'),
    zahl('b', 'Blumen', 'Auf wie vielen Quadratmetern wachsen Blumen?', teil_, ['Ganze Fläche minus Rest.'], `\\(${g} - ${rest} = ${teil_}\\) m²`, 'm²'),
    bruch('c', 'Eine Sorte', `${s} m² davon sind Rosen. Welcher Anteil der ganzen Fläche ist das?`, B(s, g), ['Teile die Rosenfläche durch die ganze Fläche.', 'Kürze den Bruch.'], `\\(${bt(s, g)}${B(s, g).n !== g ? ` = ${B(s, g).tex()}` : ''}\\)`),
  ] };
}

// ---------- Reste ----------
function taschengeld(stufe) {
  const [wer] = name2();
  if (stufe === 'leicht') {
    const n = wahl([3, 4, 5, 6]), e = zufall(3, 8), g = n * e;
    return { text: `${wer} hat ${g} € und gibt \\(${bt(1, n)}\\) davon für ein Kinoticket aus.`, teile: [
      zahl('a', 'Preis', 'Wie teuer war das Ticket?', e, [`Teile ${g} € in \\(${n}\\) gleiche Teile.`], `\\(${g} : ${n} = ${e}\\) €`, '€'),
      zahl('b', 'Rest', 'Wie viel Geld bleibt?', g - e, ['Ziehe den Preis ab.'], `\\(${g} - ${e} = ${g - e}\\) €`, '€'),
    ] };
  }
  const n = wahl([3, 4, 5]), m = wahl([2, 3, 4]), rest1 = m * (n - 1) * zufall(2, 6), g = (rest1 / (n - 1)) * n, aus1 = g - rest1, aus2 = rest1 / m, ende = rest1 - aus2;
  if (stufe === 'mittel') {
    return { text: `${wer} hat ${g} €. Zuerst gibt ${wer} \\(${bt(1, n)}\\) für ein Buch aus, danach \\(${bt(1, m)}\\) vom Rest für einen Ball.`, teile: [
      zahl('a', 'Nach dem Buch', 'Wie viel Geld ist nach dem Buch noch da?', rest1, ['Berechne erst den Preis des Buches.', `\\(${g} : ${n} = ${aus1}\\)`], `\\(${g} - ${aus1} = ${rest1}\\) €`, '€'),
      zahl('b', 'Ball', 'Was kostet der Ball?', aus2, ['„Vom Rest“ heißt: nicht vom ganzen Geld.'], `\\(${rest1} : ${m} = ${aus2}\\) €`, '€', { falsch: [{ werte: [g / m], hinweis: 'Rechne mit dem Rest, nicht mit dem ganzen Geld.' }] }),
      bruch('c', 'Am Ende', 'Welcher Anteil vom ganzen Geld ist am Ende noch da?', B(ende, g), ['Berechne zuerst den Betrag, der übrig ist.', `Es sind ${ende} € von ${g} €.`], `\\(${bt(ende, g)} = ${B(ende, g).tex()}\\)`),
    ] };
  }
  return { text: `${wer} gibt zuerst \\(${bt(1, n)}\\) des Geldes für ein Buch aus und danach \\(${bt(1, m)}\\) vom Rest für einen Ball. Am Ende hat ${wer} noch ${ende} €.`, teile: [
    zahl('a', 'Vor dem Ball', 'Wie viel Geld war vor dem Kauf des Balls noch da?', rest1, ['Rechne rückwärts und beginne beim letzten Einkauf.', `Die ${ende} € sind \\(${bt(m - 1, m)}\\) von diesem Betrag.`], `\\(${ende} : ${m - 1} \\cdot ${m} = ${rest1}\\) €`, '€'),
    zahl('b', 'Anfang', 'Wie viel Geld war es am Anfang?', g, [`Die ${rest1} € sind \\(${bt(n - 1, n)}\\) vom ganzen Geld.`], `\\(${rest1} : ${n - 1} \\cdot ${n} = ${g}\\) €`, '€'),
  ] };
}
function pizza(stufe) {
  const [a, b] = name2(), was = wahl(['Pizza', 'Quiche', 'Apfelkuchen']), die = was === 'Apfelkuchen' ? 'Ein Apfelkuchen' : `Eine ${was}`;
  if (stufe === 'leicht') {
    const n = wahl([8, 10, 12]), x = zufall(2, 4), y = zufall(1, 3), r = B(n - x - y, n);
    return { text: `${die} ist in ${n} gleiche Stücke geschnitten. ${a} isst ${x} Stücke, ${b} isst ${y === 1 ? 'ein Stück' : `${y} Stücke`}.${streifenSvg(n, [], { aria: `Streifen aus ${n} gleichen Stücken` })}`, teile: [
      bruch('a', 'Gegessen', 'Welcher Anteil wurde zusammen gegessen? Gib ihn gekürzt an.', B(x + y, n), ['Zähle die gegessenen Stücke zusammen.', `Setze die Zahl über den Nenner \\(${n}\\).`], `\\(${bt(x, n)} + ${bt(y, n)} = ${bt(x + y, n)}${B(x + y, n).n !== n ? ` = ${B(x + y, n).tex()}` : ''}\\)`),
      bruch('b', 'Rest', 'Welcher Anteil ist noch da?', r, ['Das Ganze minus der gegessene Anteil.'], `\\(1 - ${B(x + y, n).tex()} = ${r.tex()}\\)`),
    ] };
  }
  if (stufe === 'mittel') {
    const [p, q] = wahl([[[1, 4], [1, 3]], [[1, 3], [1, 6]], [[1, 2], [1, 8]], [[1, 4], [2, 5]], [[3, 8], [1, 4]], [[1, 6], [1, 4]]]);
    const s = B(p[0], p[1]).add(B(q[0], q[1])), r = B(1).sub(s), h = kgv(p[1], q[1]), st = h * 2;
    return { text: `${die} wird geteilt: ${a} isst \\(${bt(p[0], p[1])}\\), ${b} isst \\(${bt(q[0], q[1])}\\).`, teile: [
      bruch('a', 'Rest', 'Welcher Anteil ist noch übrig?', r, ['Wie viel haben beide zusammen gegessen?', `Hauptnenner ist \\(${h}\\).`], `\\(1 - (${bt(p[0], p[1])} + ${bt(q[0], q[1])}) = 1 - ${s.tex()} = ${r.tex()}\\)`),
      zahl('b', 'In Stücken', `Angenommen, vorher waren es ${st} gleich große Stücke. Wie viele Stücke sind noch da?`, (st / r.n) * r.z, [`Berechne \\(${r.tex()}\\) von ${st}.`], `\\(${st} : ${r.n} \\cdot ${r.z} = ${(st / r.n) * r.z}\\)`, 'Stücke'),
    ] };
  }
  const n = wahl([3, 4, 5, 6]), m = wahl([2, 3, 4]), r1 = B(n - 1, n), t = r1.div(m), ende = r1.sub(t);
  return { text: `${was === 'Apfelkuchen' ? 'Von einem Apfelkuchen' : `Von einer ${was}`} isst ${a} zuerst \\(${bt(1, n)}\\). Dann isst ${b} \\(${bt(1, m)}\\) vom Rest.`, teile: [
    bruch('a', `Anteil von ${b}`, `Welchen Anteil vom Ganzen isst ${b}?`, t, [`Nach ${a} bleiben \\(${r1.tex()}\\). Davon nimmst du \\(${bt(1, m)}\\).`, `Rechne \\(${bt(1, m)} \\cdot ${r1.tex()}\\).`], `\\(${bt(1, m)} \\cdot ${r1.tex()} = ${t.tex()}\\)`, { falsch: [{ wert: 1 / m, hinweis: 'Der Bruch bezieht sich auf den Rest, nicht auf das Ganze.' }] }),
    bruch('b', 'Übrig', 'Welcher Anteil vom Ganzen bleibt übrig?', ende, ['Ziehe vom Rest den zweiten Anteil ab.'], `\\(${r1.tex()} - ${t.tex()} = ${ende.tex()}\\)`),
  ] };
}

// ---------- Rezepte ----------
function pfannkuchen(stufe) {
  const [was, milch, mehl] = wahl([['Pfannkuchen', [1, 2], 250], ['Waffeln', [1, 4], 300], ['Crêpes', [3, 4], 200]]), m = B(milch[0], milch[1]);
  const basis = `Für ${was} braucht man bei 4 Personen \\(${bt(milch[0], milch[1])}\\) l Milch und ${mehl} g Mehl.`;
  if (stufe === 'leicht') {
    const p = wahl([8, 12]), f = p / 4;
    return { text: `${basis} Gekocht wird für ${p} Personen.`, teile: [
      zahl('a', 'Mehl', 'Wie viel Mehl braucht man?', mehl * f, [`Wie oft passen 4 Personen in ${p}?`], `\\(${mehl} \\cdot ${f} = ${mehl * f}\\) g`, 'g'),
      bruch('b', 'Milch', 'Wie viel Milch braucht man?', m.mul(f), ['Nimm auch die Milch mal dieselbe Zahl.'], `\\(${bt(milch[0], milch[1])} \\cdot ${f} = ${mitGem(m.mul(f))}\\) l`, { einheit: '\\text{ l}' }),
    ] };
  }
  if (stufe === 'mittel') {
    const p = wahl([6, 10]), f = B(p, 4);
    return { text: `${basis} Gekocht wird für ${p} Personen.`, teile: [
      zahl('a', 'Mehl', 'Wie viel Mehl braucht man?', (mehl * p) / 4, ['Berechne zuerst die Menge für 2 Personen oder für 1 Person.', `\\(${mehl} : 4 = ${d(mehl / 4)}\\) g je Person`], `\\(${mehl} : 4 \\cdot ${p} = ${d((mehl * p) / 4)}\\) g`, 'g'),
      bruch('b', 'Milch', 'Wie viel Milch braucht man?', m.mul(f), [`Die Mengen werden \\(${f.tex()}\\)-mal so groß.`, `Rechne \\(${bt(milch[0], milch[1])} \\cdot ${f.tex()}\\).`], `\\(${bt(milch[0], milch[1])} \\cdot ${f.tex()} = ${mitGem(m.mul(f))}\\) l`, { einheit: '\\text{ l}' }),
    ] };
  }
  const liter = wahl([2, 3]), mal = B(liter).div(m), k = zufall(2, 7);
  const vorrat = mehl * k, persMehl = 4 * k, persMilch = mal.wert * 4, pers = Math.floor(Math.min(persMehl, persMilch) + 1e-9);
  return { text: `${basis} In der Küche sind ${liter} l Milch und ${dt(vorrat)} g Mehl.`, teile: [
    zahl('a', 'Reichweite der Milch', 'Für wie viele Personen reicht die Milch?', Math.floor(persMilch + 1e-9), [`Wie oft passt \\(${bt(milch[0], milch[1])}\\) l in ${liter} l?`, 'Jedes Mal reicht es für 4 Personen. Runde auf ganze Personen ab.'], `\\(${liter} : ${bt(milch[0], milch[1])} = ${mitGem(mal)}\\), mal 4: \\(${Number.isInteger(+persMilch.toFixed(6)) ? '=' : '\\approx'} ${d(+persMilch.toFixed(2))}\\)`, 'Personen'),
    zahl('b', 'Beide Zutaten', 'Für wie viele Personen kann man wirklich kochen?', pers, ['Berechne auch, wie weit das Mehl reicht.', 'Die Zutat, die zuerst ausgeht, entscheidet.'], `Mehl reicht für ${persMehl} Personen, also höchstens ${pers} Personen.`, 'Personen'),
  ] };
}
function bowle(stufe) {
  const anlass = wahl(['Für das Klassenfest', 'Für einen Geburtstag']);
  let s, w, ges; // schwer nicht genau 1 l, sonst ist der Saftanteil schon die Saftmenge
  do { s = B(...wahl([[3, 4], [3, 2], [5, 4]])); w = B(...wahl([[1, 2], [3, 4], [1, 4]])); ges = s.add(w); } while (stufe === 'schwer' && ges.wert === 1);
  const menge = (x) => (x.wert > 1 ? gemTex(x) : x.tex());
  const text = `${anlass} werden \\(${menge(s)}\\) l Apfelsaft und \\(${menge(w)}\\) l Sprudel gemischt.`;
  const gesamt = bruch('a', 'Menge', 'Wie viel Liter Schorle entstehen?', ges, ['Addiere die beiden Mengen.', 'Mache die Brüche gleichnamig.'], `\\(${s.tex()} + ${w.tex()} = ${mitGem(ges)}\\) l`, { einheit: '\\text{ l}' });
  if (stufe === 'leicht') {
    const k = wahl([2, 4]);
    return { text, teile: [gesamt, bruch('b', 'Doppelte Menge', `Wie viel Liter sind es, wenn man die ${k}-fache Menge mischt?`, ges.mul(k), ['Nimm die Gesamtmenge mal die Zahl.'], `\\(${ges.tex()} \\cdot ${k} = ${mitGem(ges.mul(k))}\\) l`, { einheit: '\\text{ l}' })] };
  }
  const glas = wahl([[1, 5], [1, 4], [1, 8]]), voll = Math.floor(ges.div(B(...glas)).wert + 1e-9);
  if (stufe === 'mittel') {
    return { text, teile: [gesamt, zahl('b', 'Gläser', `Wie viele Gläser zu \\(${bt(...glas)}\\) l kann man ganz füllen?`, voll, ['Wie oft passt ein Glas in die Gesamtmenge?', 'Dividiere und runde auf ganze Gläser ab.'], `\\(${ges.tex()} : ${bt(...glas)} = ${mitGem(ges.div(B(...glas)))}\\), also ${voll} volle Gläser`, 'Gläser')] };
  }
  const anteil = s.div(ges), neu = wahl([3, 6]);
  return { text, teile: [
    gesamt,
    bruch('b', 'Saftanteil', 'Welcher Anteil der Schorle ist Saft?', anteil, ['Anteil = Saftmenge : Gesamtmenge.', `Rechne \\(${s.tex()} : ${ges.tex()}\\).`], `\\(${s.tex()} : ${ges.tex()} = ${anteil.tex()}\\)`),
    bruch('c', 'Größere Menge', `Es sollen ${neu} l Schorle im gleichen Verhältnis werden. Wie viel Liter Saft braucht man? (Bruch oder gemischte Zahl)`, anteil.mul(neu), ['Der Anteil von Saft bleibt gleich.'], `\\(${anteil.tex()} \\cdot ${neu} = ${mitGem(anteil.mul(neu))}\\) l`, { einheit: '\\text{ l}' }),
  ] };
}

// ---------- Bruch von einem Bruch ----------
// Rechteck: a Spalten von n, davon (in den gefärbten Spalten) b Zeilen von m doppelt gefärbt
function rechteck(z, n, y, m, doppelt) {
  const W = 300, H = 150, w = W / n, h = H / m;
  let o = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < (doppelt ? m : 1); j++) {
    const farbe = i < z ? (doppelt && j < y ? '#1d4ed8' : '#bfdbfe') : '#ffffff';
    o += `<rect x="${Math.round((2 + i * w) * 10) / 10}" y="${Math.round((2 + j * h) * 10) / 10}" width="${Math.round(w * 10) / 10}" height="${doppelt ? Math.round(h * 10) / 10 : H}" fill="${farbe}" stroke="#334155" stroke-width="1.5"/>`;
  }
  return svg(W + 4, H + 4, o, doppelt ? 'Rechteck mit Spalten und Zeilen: ein Teil der gefärbten Spalten ist dunkler gefärbt' : 'Rechteck in gleich breiten Spalten, ein Teil davon gefärbt', 330);
}
const vonBruch = (stufe) => {
  if (stufe === 'leicht') { const n = wahl([2, 3, 4]), m = wahl([2, 3, 4, 5]); return [[1, n], [1, m]]; }
  const n = wahl([3, 4, 5]), m = wahl([3, 4, 5]);
  let z = teilerfremd(n), y = teilerfremd(m);
  if (z === 1 && y === 1) z = n - 1;
  return [[z, n], [y, m]];
};
function wiese(stufe) {
  const [p, q] = vonBruch(stufe), r = B(p[0], p[1]).mul(B(q[0], q[1])), g = p[1] * q[1] * zufall(2, 6);
  const [ort, erst, dann] = wahl([['Ein Park', 'Wiese', 'mit Blumen bepflanzt'], ['Ein Schulhof', 'Sportfläche', 'ein Basketballfeld'], ['Ein Garten', 'Rasen', 'mit Klee bewachsen']]);
  const anteil = bruch('a', 'Anteil am Ganzen', 'Welcher Anteil der ganzen Fläche ist das?', r, [`Du suchst \\(${bt(q[0], q[1])}\\) von \\(${bt(p[0], p[1])}\\).`, '„Von“ heißt bei Brüchen: multiplizieren.'], `\\(${bt(q[0], q[1])} \\cdot ${bt(p[0], p[1])} = ${r.tex()}\\)${rechteck(p[0], p[1], q[0], q[1], true)}`, { falsch: [{ wert: p[0] / p[1] + q[0] / q[1], hinweis: '„Davon“ heißt multiplizieren, nicht addieren.' }] });
  if (stufe !== 'schwer') {
    return { text: `${ort}: \\(${bt(p[0], p[1])}\\) der Fläche sind ${erst}. Davon sind \\(${bt(q[0], q[1])}\\) ${dann}. Insgesamt sind es ${g} m².${rechteck(p[0], p[1], q[0], q[1], false)}`, teile: [
      anteil,
      zahl('b', 'In Quadratmetern', 'Wie viele Quadratmeter sind das?', (g / r.n) * r.z, [`Berechne \\(${r.tex()}\\) von ${g} m².`], `\\(${g} : ${r.n} \\cdot ${r.z} = ${(g / r.n) * r.z}\\) m²`, 'm²'),
    ] };
  }
  const x = (g / r.n) * r.z, haupt = (g / p[1]) * p[0];
  return { text: `${ort}: \\(${bt(p[0], p[1])}\\) der Fläche sind ${erst}. Davon sind \\(${bt(q[0], q[1])}\\) ${dann}, das sind ${x} m².`, teile: [
    anteil,
    zahl('b', 'Ganze Fläche', 'Wie groß ist die ganze Fläche?', g, [`Die ${x} m² sind \\(${r.tex()}\\) der ganzen Fläche.`, `Teile durch ${r.z} und nimm mal ${r.n}.`], `\\(${x} : ${r.z} \\cdot ${r.n} = ${g}\\) m²`, 'm²'),
    zahl('c', 'Der übrige Teil', `Ein Teil der Fläche „${erst}“ gehört nicht dazu. Wie viele Quadratmeter sind das?`, haupt - x, ['Berechne zuerst die ganze Fläche des ersten Anteils.'], `\\(${haupt} - ${x} = ${haupt - x}\\) m²`, 'm²'),
  ] };
}
function verein(stufe) {
  const [p, q] = vonBruch(stufe), r = B(p[0], p[1]).mul(B(q[0], q[1])), g = p[1] * q[1] * zufall(3, 8);
  const [wo, alle, erst, dann, beides] = wahl([['Im Turnverein', 'Mitglieder', 'Kinder', 'Mädchen', 'Kinder und zugleich Mädchen'], ['In der Bücherei', 'Bücher', 'Romane', 'Krimis', 'Romane und zugleich Krimis'], ['Im Tierheim', 'Tiere', 'Katzen', 'jünger als ein Jahr', 'Katzen, die jünger als ein Jahr sind']]);
  const ist = `sind ${dann}`;
  const x = (g / r.n) * r.z, erste = (g / p[1]) * p[0];
  const anteil = bruch('a', 'Anteil an allen', `Welcher Anteil aller ${alle} sind ${beides}?`, r, ['„Davon“ heißt: multiplizieren.', `\\(${bt(q[0], q[1])} \\cdot ${bt(p[0], p[1])}\\)`], `\\(${bt(q[0], q[1])} \\cdot ${bt(p[0], p[1])} = ${r.tex()}\\)`);
  if (stufe !== 'schwer') {
    return { text: `${wo} sind \\(${bt(p[0], p[1])}\\) aller ${alle} ${erst}. \\(${bt(q[0], q[1])}\\) davon ${ist}.`, teile: [
      anteil,
      zahl('b', 'Anzahl', `Insgesamt sind es ${g} ${alle}. Wie viele sind das?`, x, [`Berechne \\(${r.tex()}\\) von ${g}.`], `\\(${g} : ${r.n} \\cdot ${r.z} = ${x}\\)`),
    ] };
  }
  return { text: `${wo} gibt es ${g} ${alle}. \\(${bt(p[0], p[1])}\\) davon sind ${erst}. Unter den ${erst === 'Kinder' ? 'Kindern' : erst === 'Romane' ? 'Romanen' : 'Katzen'} ${x === 1 ? 'ist' : 'sind'} ${x} ${dann}.`, teile: [
    zahl('a', erst, `Wie viele ${alle} sind ${erst}?`, erste, [`Berechne \\(${bt(p[0], p[1])}\\) von ${g}.`], `\\(${g} : ${p[1]} \\cdot ${p[0]} = ${erste}\\)`),
    bruch('b', 'Anteil in der Gruppe', `Welcher Anteil der ${erst} ${ist}?`, B(x, erste), ['Jetzt ist das Ganze nur diese Gruppe.', `Rechne ${x} durch ${erste} und kürze.`], `\\(${bt(x, erste)}${B(x, erste).n !== erste ? ` = ${B(x, erste).tex()}` : ''}\\)`),
    bruch('c', 'Anteil an allen', `Welcher Anteil aller ${alle} sind ${beides}?`, B(x, g), ['Jetzt ist das Ganze wieder alles.'], `\\(${bt(x, g)}${B(x, g).n !== g ? ` = ${B(x, g).tex()}` : ''}\\)`),
  ] };
}

const KARTE = [
  { id: 'anteile', titel: 'Anteile bestimmen', g: [schulweg, beet] },
  { id: 'rest', titel: 'Was bleibt übrig?', g: [taschengeld, pizza] },
  { id: 'rezept', titel: 'Rezepte und Getränke', g: [pfannkuchen, bowle] },
  { id: 'bruchvonbruch', titel: 'Bruch von einem Bruch', g: [wiese, verein] },
];
const VORLAGEN = Object.fromEntries(stufen.map((s) => [s, KARTE.flatMap((k) => k.g.map((g) => () => g(s)))]));
export const { arten, neueAufgabe } = artenAusKarte(KARTE, VORLAGEN, ausVorlagen);
