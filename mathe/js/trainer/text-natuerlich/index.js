// Textaufgaben mit natürlichen Zahlen (Klasse 5): mehrschrittig, Aufteilen mit Rest, überflüssige Angaben, Überschlag
import { zahlSchritt, auswahlSchritt, ausVorlagen, artenAusKarte, wahl, zufall } from '../textaufgaben/gemeinsam.js';

export const titel = 'Textaufgaben mit natürlichen Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const tx = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
const fz = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const glatt = (v) => String(v).replace(/\\,/g, '').replace(/(?<![\d,])\d{1,3}(?:[ \u00a0\u2009\u202f.]\d{3})+(?!\d)/g, (m) => m.replace(/\D/g, ''));
const Z = (titelS, frage, soll, einheit, tipps, loesung, falsch = []) => {
  const s = zahlSchritt({ id: 'x', titel: titelS, frage, felder: [{ label: '=', soll, nach: einheit ? `\\text{ ${einheit}}` : '' }], tipps, loesung, falsch: falsch.filter((f) => f.werte[0] !== soll) });
  const p = s.pruefe;
  s.pruefe = (w, c) => p({ v0: glatt(w.v0) }, c);
  return s;
};
const W = (titelS, frage, optionen, soll, tipps, loesung) => auswahlSchritt({ id: 'x', titel: titelS, frage, optionen: optionen.map((t) => ({ id: t, text: t })), soll, tipps, loesung });
const JN = ['Ja, das Geld reicht.', 'Nein, das Geld reicht nicht.'];
const NAMEN = ['Amira', 'Theo', 'Hanna', 'Luis', 'Zoe', 'Can'];

// ---------- Mehrschrittig rechnen ----------
const RECHNEN = {
  leicht: [
    () => { const n = zufall(3, 8), p = zufall(3, 9), geld = Math.ceil((n * p + zufall(3, 20)) / 10) * 10, name = wahl(NAMEN); return { text: `${name} kauft ${n} Hefte zu je ${p} € und bezahlt mit ${geld} €.`, teile: [
      Z('Preis', 'Wie viel kosten die Hefte zusammen?', n * p, '€', ['Anzahl mal Einzelpreis.'], `\\(${n} \\cdot ${p} = ${n * p}\\) €`),
      Z('Rückgeld', 'Wie viel Geld gibt es zurück?', geld - n * p, '€', ['Gegeben minus Preis.'], `\\(${geld} - ${n * p} = ${geld - n * p}\\) €`),
    ] }; },
    () => { const a = zufall(12, 30), b = zufall(12, 30), g = wahl([2, 3, 4, 5]), sum = a + b, rest = (g - (sum % g)) % g, c = b + rest; return { text: `Aus der Klasse 5a kommen ${a} Kinder zum Sportfest, aus der 5b ${c} Kinder. Alle werden in ${g} gleich große Mannschaften eingeteilt.`, teile: [
      Z('Alle Kinder', 'Wie viele Kinder sind es zusammen?', a + c, '', ['Addiere beide Klassen.'], `\\(${a} + ${c} = ${a + c}\\)`),
      Z('Mannschaft', 'Wie viele Kinder sind in jeder Mannschaft?', (a + c) / g, 'Kinder', ['Verteile alle Kinder gleichmäßig.'], `\\(${a + c} : ${g} = ${(a + c) / g}\\)`),
    ] }; },
  ],
  mittel: [
    () => { const k = zufall(24, 31), bus = zufall(9, 16) * 20, eintritt = zufall(5, 9), kasse = zufall(3, 9) * 10; const ges = bus + k * eintritt - kasse; const jedes = Math.ceil(ges / k); const g2 = jedes * k; return { text: `Eine Klasse mit ${k} Kindern fährt ins Museum. Der Bus kostet ${bus} €, der Eintritt ${eintritt} € je Kind. Aus der Klassenkasse kommen ${kasse} € dazu.`, teile: [
      Z('Gesamtkosten', 'Wie viel kosten Bus und Eintritt zusammen?', bus + k * eintritt, '€', ['Zuerst den Eintritt für alle Kinder berechnen.'], `\\(${bus} + ${k} \\cdot ${eintritt} = ${bus + k * eintritt}\\) €`, [{ werte: [bus + eintritt], hinweis: 'Den Eintritt bezahlt jedes Kind.' }]),
      Z('Noch offen', 'Wie viel müssen die Kinder zusammen noch bezahlen?', ges, '€', ['Ziehe den Betrag aus der Klassenkasse ab.'], `\\(${bus + k * eintritt} - ${kasse} = ${ges}\\) €`),
      Z('Beitrag', 'Jedes Kind zahlt gleich viel in vollen Euro. Wie viel muss jedes mindestens zahlen, damit das Geld reicht?', jedes, '€', ['Teile den offenen Betrag durch die Anzahl der Kinder.', 'Bleibt ein Rest, muss jedes Kind einen Euro mehr zahlen.'], `\\(${ges} : ${k}\\) ergibt aufgerundet \\(${jedes}\\) € (zusammen ${g2} €).`),
    ] }; },
    () => { const kisten = zufall(12, 30), je = wahl([12, 20, 24]), tage = zufall(3, 6), proTag = zufall(20, Math.floor((kisten * je) / tage) - 5); return { text: `Ein Hofladen erhält ${kisten} Kisten mit je ${je} Flaschen Saft. Er verkauft ${tage} Tage lang jeden Tag ${proTag} Flaschen.`, teile: [
      Z('Geliefert', 'Wie viele Flaschen wurden geliefert?', kisten * je, 'Flaschen', ['Kisten mal Flaschen je Kiste.'], `\\(${kisten} \\cdot ${je} = ${kisten * je}\\)`),
      Z('Übrig', 'Wie viele Flaschen sind nach dieser Zeit noch da?', kisten * je - tage * proTag, 'Flaschen', ['Berechne zuerst, wie viele verkauft wurden.'], `\\(${kisten * je} - ${tage} \\cdot ${proTag} = ${kisten * je - tage * proTag}\\)`),
    ] }; },
  ],
  schwer: [
    () => { const erw = zufall(2, 3), kind = zufall(3, 4), pe = zufall(12, 18), pk = zufall(6, 9), fam = erw * pe + kind * pk, karte = fam - zufall(3, 12); return { text: `${erw} Erwachsene und ${kind} Kinder gehen in den Zoo. Erwachsene zahlen ${pe} €, Kinder ${pk} €. Eine Gruppenkarte für alle kostet ${karte} €.`, teile: [
      Z('Einzelkarten', 'Wie viel kosten die Einzelkarten zusammen?', fam, '€', ['Erwachsene und Kinder getrennt berechnen, dann addieren.'], `\\(${erw} \\cdot ${pe} + ${kind} \\cdot ${pk} = ${fam}\\) €`),
      Z('Ersparnis', 'Wie viel spart die Gruppe mit der Gruppenkarte?', fam - karte, '€', ['Unterschied der beiden Preise.'], `\\(${fam} - ${karte} = ${fam - karte}\\) €`),
      Z('Fünf Besuche', 'Wie viel spart die Gruppe bei 5 Besuchen mit Gruppenkarten insgesamt?', 5 * (fam - karte), '€', ['Die Ersparnis fällt bei jedem Besuch an.'], `\\(5 \\cdot ${fam - karte} = ${5 * (fam - karte)}\\) €`),
    ] }; },
    () => { const klein = zufall(120, 260), mehr = zufall(25, 90), ges = 3 * klein + mehr; return { text: `Drei Klassenstufen sammeln zusammen ${tx(ges)} Kronkorken. Die 5. und die 6. Klassen haben gleich viele gesammelt, die 7. Klassen ${mehr} mehr als die 5. Klassen.`, teile: [
      Z('Fünfte Klassen', 'Wie viele Kronkorken haben die 5. Klassen gesammelt?', klein, '', ['Ziehe zuerst das „Mehr“ der 7. Klassen ab.', 'Dann sind drei gleich große Teile übrig.'], `\\((${fz(ges)} - ${mehr}) : 3 = ${klein}\\)`, [{ werte: [Math.round(ges / 3)], hinweis: 'Die drei Anteile sind nicht gleich groß. Ziehe erst den Überschuss ab.' }]),
      Z('Siebte Klassen', 'Wie viele haben die 7. Klassen gesammelt?', klein + mehr, '', ['Die 5. Klassen plus der Unterschied.'], `\\(${klein} + ${mehr} = ${klein + mehr}\\)`),
    ] }; },
  ],
};

// ---------- Aufteilen mit Rest ----------
const VERTEILEN = {
  leicht: [
    () => { const je = zufall(4, 8), q = zufall(5, 12), r = zufall(1, je - 1), n = je * q + r, name = wahl(NAMEN); return { text: `${name} verpackt ${n} Muffins in Schachteln. In jede Schachtel passen ${je} Stück.`, teile: [
      Z('Volle Schachteln', 'Wie viele Schachteln werden ganz voll?', q, '', [`Wie oft passt ${je} in ${n}?`], `\\(${n} : ${je} = ${q}\\) Rest \\(${r}\\)`),
      Z('Rest', 'Wie viele Muffins bleiben übrig?', r, '', ['Ziehe die verpackten Muffins von allen ab.'], `\\(${n} - ${q} \\cdot ${je} = ${r}\\)`),
    ] }; },
    () => { const je = zufall(4, 6), q = zufall(5, 9), r = zufall(1, je - 1), n = je * q + r; return { text: `${n} Kinder wollen Boot fahren. In ein Boot passen ${je} Kinder.`, teile: [
      Z('Volle Boote', 'Wie viele Boote werden ganz voll?', q, '', [`Teile ${n} durch ${je}.`], `\\(${n} : ${je} = ${q}\\) Rest \\(${r}\\)`),
      Z('Boote insgesamt', 'Alle Kinder sollen fahren. Wie viele Boote braucht man?', q + 1, '', ['Die übrigen Kinder brauchen auch ein Boot.'], `\\(${q} + 1 = ${q + 1}\\)`, [{ werte: [q], hinweis: `Dann bleiben ${r} Kinder am Steg.` }]),
    ] }; },
  ],
  mittel: [
    () => { const sitze = wahl([48, 52, 55]), busse = zufall(3, 6), rest = zufall(5, sitze - 5), n = busse * sitze + rest; return { text: `Bei einem Schulausflug fahren ${n} Personen mit Bussen. Jeder Bus hat ${sitze} Sitzplätze.`, teile: [
      Z('Busse', 'Wie viele Busse müssen mindestens bestellt werden?', busse + 1, '', ['Teile die Personen durch die Sitzplätze.', 'Niemand darf zurückbleiben.'], `\\(${n} : ${sitze} = ${busse}\\) Rest \\(${rest}\\), also \\(${busse + 1}\\) Busse.`, [{ werte: [busse], hinweis: 'Der Rest braucht auch noch einen Bus.' }]),
      Z('Freie Plätze', 'Wie viele Sitzplätze bleiben dann frei?', sitze - rest, '', ['Alle Plätze aller Busse minus Personen.'], `\\(${busse + 1} \\cdot ${sitze} - ${n} = ${sitze - rest}\\)`),
    ] }; },
    () => { const je = wahl([6, 10]), preis = zufall(2, 4), q = zufall(14, 40), r = zufall(1, je - 1), n = je * q + r; return { text: `Auf einem Hof wurden ${n} Eier gesammelt. Sie werden in Schachteln zu je ${je} Stück verpackt. Eine volle Schachtel kostet ${preis} €. Nur volle Schachteln werden verkauft.`, teile: [
      Z('Schachteln', 'Wie viele volle Schachteln gibt es?', q, '', ['Teile und lass den Rest weg.'], `\\(${n} : ${je} = ${q}\\) Rest \\(${r}\\)`),
      Z('Einnahmen', 'Wie viel Geld wird eingenommen, wenn alle vollen Schachteln verkauft werden?', q * preis, '€', ['Anzahl mal Preis.'], `\\(${q} \\cdot ${preis} = ${q * preis}\\) €`),
    ] }; },
  ],
  schwer: [
    () => { const tisch = wahl([6, 8]), voll = zufall(9, 18), r = zufall(1, tisch - 1), g = voll * tisch + r, kanne = wahl([4, 5]); return { text: `Zu einem Fest kommen ${g} Gäste. An jedem Tisch sitzen höchstens ${tisch} Personen. Auf jeden Tisch kommen 2 Krüge Saft. In jeden Krug passen ${kanne} Gläser Saft, und eine Flasche reicht für 5 Gläser.`, teile: [
      Z('Tische', 'Wie viele Tische braucht man mindestens?', voll + 1, '', ['Alle Gäste brauchen einen Platz.'], `\\(${g} : ${tisch} = ${voll}\\) Rest \\(${r}\\), also \\(${voll + 1}\\) Tische.`),
      Z('Gläser', 'Wie viele Gläser Saft braucht man, um alle Krüge einmal zu füllen?', (voll + 1) * 2 * kanne, '', ['Erst die Krüge zählen, dann die Gläser je Krug.'], `\\(${voll + 1} \\cdot 2 \\cdot ${kanne} = ${(voll + 1) * 2 * kanne}\\)`),
      Z('Flaschen', 'Wie viele Flaschen muss man mindestens kaufen?', Math.ceil(((voll + 1) * 2 * kanne) / 5), '', ['Teile durch 5 und runde auf.'], `\\(${(voll + 1) * 2 * kanne} : 5\\), aufgerundet \\(${Math.ceil(((voll + 1) * 2 * kanne) / 5)}\\).`),
    ] }; },
    () => { const tag = wahl([['Montag', 0], ['Dienstag', 1], ['Freitag', 4]]); const n = zufall(30, 200), W7 = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'], ziel = W7[(tag[1] + n) % 7]; return { text: `Heute ist ${tag[0]}. In ${n} Tagen beginnt ein großes Turnier.`, teile: [
      Z('Ganze Wochen', 'Wie viele ganze Wochen sind das?', Math.floor(n / 7), '', ['Eine Woche hat 7 Tage.'], `\\(${n} : 7 = ${Math.floor(n / 7)}\\) Rest \\(${n % 7}\\)`),
      W('Wochentag', 'An welchem Wochentag beginnt das Turnier?', W7, ziel, ['Nach ganzen Wochen ist wieder derselbe Wochentag.', 'Zähle nur noch die übrigen Tage weiter.'], `${tag[0]} und ${n % 7} Tage weiter ist ${ziel}.`),
    ] }; },
  ],
};

// ---------- Überflüssige Angaben ----------
const unnoetig = (frage, optionen, soll, warum) => W('Überflüssig', frage || 'Welche Angabe brauchst du zum Rechnen <b>nicht</b>?', optionen, soll, ['Lies die Frage: Was ist gesucht? Welche Zahlen gehören dazu?'], warum);
const ANGABEN = {
  leicht: [
    () => { const n = zufall(3, 8), p = zufall(2, 6), alter = zufall(10, 12), name = wahl(NAMEN); return { text: `${name} ist ${alter} Jahre alt und kauft ${n} Brötchen-Tüten zu je ${p} €. Wie viel kostet der Einkauf?`, teile: [
      unnoetig(null, ['das Alter', 'die Anzahl der Tüten', 'den Preis je Tüte'], 'das Alter', 'Das Alter hat mit dem Preis nichts zu tun.'),
      Z('Rechnen', 'Wie viel kostet der Einkauf?', n * p, '€', ['Anzahl mal Preis.'], `\\(${n} \\cdot ${p} = ${n * p}\\) €`),
    ] }; },
    () => { const s = zufall(120, 300), g = zufall(20, 90), h = zufall(5, 20); return { text: `Ein Buch hat ${s} Seiten und wiegt ${h * 30} Gramm. ${wahl(NAMEN)} hat schon ${g} Seiten gelesen. Wie viele Seiten fehlen noch?`, teile: [
      unnoetig(null, ['das Gewicht', 'die Seitenzahl des Buches', 'die gelesenen Seiten'], 'das Gewicht', 'Das Gewicht spielt für die Seiten keine Rolle.'),
      Z('Rechnen', 'Wie viele Seiten fehlen noch?', s - g, 'Seiten', ['Alle Seiten minus gelesene Seiten.'], `\\(${s} - ${g} = ${s - g}\\)`),
    ] }; },
  ],
  mittel: [
    () => { const t = zufall(3, 5), km = zufall(3, 9), w = zufall(5, 12), bj = zufall(2015, 2022); return { text: `Frau Aydın fährt an ${t} Tagen je Woche mit dem Rad zur Arbeit, ein Weg ist ${km} km lang. Ihr Rad stammt aus dem Jahr ${bj}. Wie viele Kilometer fährt sie in ${w} Wochen, wenn sie immer hin und zurück fährt?`, teile: [
      unnoetig(null, ['das Baujahr des Rads', 'die Länge eines Wegs', 'die Anzahl der Wochen'], 'das Baujahr des Rads', 'Das Baujahr ändert die Strecke nicht.'),
      Z('Eine Woche', 'Wie viele Kilometer fährt sie in einer Woche?', 2 * km * t, 'km', ['Hin und zurück sind zwei Wege.'], `\\(${t} \\cdot 2 \\cdot ${km} = ${2 * km * t}\\) km`, [{ werte: [km * t], hinweis: 'Sie fährt auch wieder zurück.' }]),
      Z('Alle Wochen', `Wie viele Kilometer sind es in ${w} Wochen?`, 2 * km * t * w, 'km', ['Wochenstrecke mal Anzahl der Wochen.'], `\\(${2 * km * t} \\cdot ${w} = ${2 * km * t * w}\\) km`),
    ] }; },
    () => { const reihen = zufall(12, 25), je = zufall(14, 28), besetzt = zufall(100, reihen * je - 20), dauer = zufall(90, 140); return { text: `Ein Kino hat ${reihen} Reihen mit je ${je} Plätzen. Der Film dauert ${dauer} Minuten. ${besetzt} Plätze sind verkauft. Wie viele Plätze sind noch frei?`, teile: [
      unnoetig(null, ['die Filmdauer', 'die Zahl der Reihen', 'die verkauften Plätze'], 'die Filmdauer', 'Wie lange der Film läuft, ändert nichts an den Plätzen.'),
      Z('Alle Plätze', 'Wie viele Plätze hat das Kino?', reihen * je, '', ['Reihen mal Plätze je Reihe.'], `\\(${reihen} \\cdot ${je} = ${fz(reihen * je)}\\)`),
      Z('Frei', 'Wie viele Plätze sind noch frei?', reihen * je - besetzt, '', ['Alle minus verkaufte.'], `\\(${fz(reihen * je)} - ${besetzt} = ${reihen * je - besetzt}\\)`),
    ] }; },
  ],
  schwer: [
    () => { const a = zufall(3, 6), p = zufall(7, 12), b = zufall(2, 5), q = zufall(3, 6); return { text: `Im Bastelladen kostet eine Leinwand ${p} € und ein Pinsel ${q} €. Der Laden hat seit 8 Jahren geöffnet. Für die Kunst-AG werden ${a} Leinwände und ${b} Pinsel gekauft.`, teile: [
      W('Fehlende Angabe', 'Welche Frage kann man mit diesen Angaben <b>nicht</b> beantworten?', ['Wie teuer ist der Einkauf?', 'Wie viel kosten die Leinwände?', 'Wie viele Kinder sind in der AG?'], 'Wie viele Kinder sind in der AG?', ['Suche zu jeder Frage die nötigen Zahlen im Text.'], 'Über die Anzahl der Kinder steht nichts im Text.'),
      Z('Einkauf', 'Wie teuer ist der Einkauf?', a * p + b * q, '€', ['Leinwände und Pinsel getrennt berechnen.', 'Die 8 Jahre brauchst du nicht.'], `\\(${a} \\cdot ${p} + ${b} \\cdot ${q} = ${a * p + b * q}\\) €`),
    ] }; },
    () => { const s = zufall(3, 6), l = wahl([25, 50]), b = zufall(8, 20), tage = zufall(3, 5), temp = zufall(22, 28); return { text: `${wahl(NAMEN)} trainiert ${tage}-mal in der Woche. Jedes Mal stehen ${b} Bahnen auf dem Plan, in einem ${l}-m-Becken mit ${s} Startblöcken. Das Wasser hat ${temp} °C.`, teile: [
      W('Nötige Angaben', 'Welche Angaben braucht man für die Strecke in einer Woche?', ['Trainingstage, Bahnen, Beckenlänge', 'Trainingstage, Startblöcke, Beckenlänge', 'Bahnen, Beckenlänge, Wassertemperatur'], 'Trainingstage, Bahnen, Beckenlänge', ['Was bestimmt, wie weit jemand schwimmt?'], 'Startblöcke und Temperatur ändern die Strecke nicht.'),
      Z('Strecke', 'Wie viele Meter sind es in einer Woche?', tage * b * l, 'm', ['Erst die Strecke eines Trainings.'], `\\(${tage} \\cdot ${b} \\cdot ${l} = ${fz(tage * b * l)}\\) m`),
    ] }; },
  ],
};

// ---------- Überschlag ----------
const reicht = (ja, warum, tipp) => W('Entscheiden', 'Reicht das Geld?', JN, JN[ja ? 0 : 1], [tipp], warum);
const UEBER = {
  leicht: [
    () => { const ps = [zufall(2, 8), zufall(2, 8), zufall(2, 8)].map((x) => x * 10 - 1 - zufall(0, 1)), auf = ps.map((x) => Math.ceil(x / 10) * 10), u = auf.reduce((a, b) => a + b, 0), ja = Math.random() < 0.5, geld = ja ? u + wahl([0, 10]) : u - wahl([20, 30]); return { text: `Ein Einkauf besteht aus drei Dingen für ${ps.join(' €, ')} €. Dabei sind ${geld} €.`, teile: [
      Z('Überschlag', 'Runde jeden Preis auf den nächsten vollen Zehner auf und addiere.', u, '€', ['Aufrunden, damit das Geld sicher reicht.'], `\\(${auf.join(' + ')} = ${u}\\) €`),
      reicht(ja, ja ? `Ja: sogar aufgerundet sind es nur ${u} €.` : `Nein: genau sind es ${ps.reduce((a, b) => a + b, 0)} €.`, 'Die echten Preise sind nur wenig kleiner als die gerundeten.'),
    ] }; },
    () => { const n = zufall(18, 32), p = zufall(3, 6), rn = Math.round(n / 10) * 10; return { text: `Für ein Fest werden ${n} Lampions zu je ${p} € bestellt.`, teile: [
      Z('Überschlag', `Runde die Anzahl auf Zehner und überschlage den Preis.`, rn * p, '€', ['Runde nur die Anzahl, dann malnehmen.'], `\\(${rn} \\cdot ${p} = ${rn * p}\\) €`),
      Z('Genau', 'Wie viel kosten die Lampions genau?', n * p, '€', ['Rechne ohne zu runden.'], `\\(${n} \\cdot ${p} = ${n * p}\\) €`),
    ] }; },
  ],
  mittel: [
    () => { const n = zufall(21, 48), p = zufall(2, 9) * 100 - wahl([1, 2, 3, 5]), rn = Math.ceil(n / 10) * 10, rp = Math.ceil(p / 100) * 100, genau = n * p, u = rn * rp, ja = Math.random() < 0.5, geld = ja ? Math.ceil((u + 100) / 500) * 500 : Math.floor((genau - 100) / 500) * 500; return { text: `Eine Schule möchte ${n} neue Tische zu je ${p} € kaufen. Im Haushalt stehen ${tx(geld)} € bereit.`, teile: [
      Z('Überschlag', 'Runde die Anzahl auf den nächsten Zehner auf und den Preis auf den nächsten Hunderter auf. Berechne.', u, '€', ['Beide Zahlen aufrunden, dann malnehmen.'], `\\(${rn} \\cdot ${rp} = ${fz(u)}\\) €`),
      Z('Genau', 'Berechne den genauen Preis.', genau, '€', ['Du kannst mit dem gerundeten Preis rechnen und den Unterschied wieder abziehen.'], `\\(${n} \\cdot ${p} = ${fz(genau)}\\) €`),
      reicht(ja, `${ja ? 'Ja' : 'Nein'}: ${tx(genau)} € ${ja ? 'sind weniger als' : 'sind mehr als'} ${tx(geld)} €.`, 'Vergleiche den genauen Preis mit dem Geld.'),
    ] }; },
    () => { const tage = zufall(28, 31), je = zufall(180, 420), u = 30 * Math.round(je / 100) * 100; return { text: `Eine Bäckerei verkauft jeden Tag etwa ${je} Brötchen, einen Monat lang an ${tage} Tagen.`, teile: [
      Z('Überschlag', 'Überschlage: Rechne mit 30 Tagen und runde die Brötchenzahl auf Hunderter.', u, 'Brötchen', ['30 mal die gerundete Zahl.'], `\\(30 \\cdot ${Math.round(je / 100) * 100} = ${fz(u)}\\)`),
      Z('Genau', 'Wie viele Brötchen sind es, wenn jeden Tag genau diese Zahl verkauft wird?', tage * je, 'Brötchen', ['Tage mal Brötchen je Tag.'], `\\(${tage} \\cdot ${je} = ${fz(tage * je)}\\)`),
    ] }; },
  ],
  schwer: [
    () => { const a = zufall(2, 9) * 1000 + zufall(1, 9) * 100 + zufall(11, 89), b = zufall(2, 9) * 1000 + zufall(1, 9) * 100 + zufall(11, 89), c = zufall(2, 9) * 1000 + zufall(1, 9) * 100 + zufall(11, 89), r = (x) => Math.round(x / 1000) * 1000, ab = (x) => Math.floor(x / 1000) * 1000, s = a + b + c, grenze = Math.floor((s - 1) / 1000) * 1000; return { text: `Ein Stadion meldet an drei Spieltagen ${tx(a)}, ${tx(b)} und ${tx(c)} Zuschauer. Der Verein wirbt: „Mehr als ${tx(grenze)} Zuschauer!“`, teile: [
      Z('Runden', 'Runde jede Zahl auf Tausender und addiere.', r(a) + r(b) + r(c), '', ['Die Hunderterziffer entscheidet.'], `\\(${fz(r(a))} + ${fz(r(b))} + ${fz(r(c))} = ${fz(r(a) + r(b) + r(c))}\\)`),
      Z('Abrunden', 'Runde nun jede Zahl auf Tausender <b>ab</b> und addiere.', ab(a) + ab(b) + ab(c), '', ['Lass bei jeder Zahl Hunderter, Zehner und Einer weg.'], `\\(${fz(ab(a))} + ${fz(ab(b))} + ${fz(ab(c))} = ${fz(ab(a) + ab(b) + ab(c))}\\)`),
      Z('Genau', 'Um wie viele Zuschauer liegt die genaue Summe über der Zahl aus der Werbung?', s - grenze, '', ['Berechne zuerst die genaue Summe.'], `\\(${fz(s)} - ${fz(grenze)} = ${s - grenze}\\)`),
    ] }; },
    () => { const n = zufall(195, 405), k = wahl([19, 21, 29, 31, 39]), u = Math.round(n / 100) * 100 * Math.round(k / 10) * 10, genau = n * k, falsch = genau * 10 + zufall(1, 9) * 10; return { text: `Für ${n} Kisten mit je ${k} Äpfeln hat ${wahl(NAMEN)} ausgerechnet: ${tx(falsch)} Äpfel.`, teile: [
      Z('Überschlag', 'Überschlage das Ergebnis: Runde die Kisten auf Hunderter und die Äpfel auf Zehner.', u, '', ['Runde, dann malnehmen.'], `\\(${Math.round(n / 100) * 100} \\cdot ${Math.round(k / 10) * 10} = ${fz(u)}\\)`),
      W('Prüfen', 'Kann das Ergebnis stimmen?', ['Nein, es ist viel zu groß.', 'Ja, es passt zum Überschlag.', 'Nein, es ist viel zu klein.'], 'Nein, es ist viel zu groß.', ['Vergleiche die Anzahl der Stellen.'], `Nein. Der Überschlag ist etwa ${tx(u)}, das Ergebnis ist rund zehnmal so groß.`),
      Z('Richtig rechnen', 'Wie viele Äpfel sind es wirklich?', genau, '', ['Rechne schriftlich.'], `\\(${n} \\cdot ${k} = ${fz(genau)}\\)`),
    ] }; },
  ],
};

const KARTE = [['rechnen', 'Mehrschrittige Aufgaben', RECHNEN], ['verteilen', 'Aufteilen mit Rest', VERTEILEN], ['angaben', 'Welche Angaben brauchst du?', ANGABEN], ['ueberschlag', 'Überschlagen und entscheiden', UEBER]];
const bauen = (V, stufe) => ausVorlagen(V, stufe);
const VORLAGEN = Object.fromEntries(stufen.map((s) => [s, KARTE.flatMap(([, , g]) => g[s])]));
export const { arten, neueAufgabe } = artenAusKarte(KARTE.map(([id, titelS, g]) => ({ id, titel: titelS, g: g.leicht.map((_, i) => (stufe) => (g[stufe] || g.mittel)[i]()) })), VORLAGEN, bauen);
