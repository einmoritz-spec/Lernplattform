// Textaufgaben: Trigonometrie im Gelände

import { wahl, zufall, ausVorlagen, artenAusKarte } from '../textaufgaben/gemeinsam.js';
import { nt, nk, sachSchritt as Z } from '../koerper/teil.js';
import * as B from './bilder.js';

export const titel = 'Textaufgaben';
export const stufen = ['leicht', 'mittel', 'schwer'];
const rad = (g) => (g * Math.PI) / 180, grad = (r) => (r * 180) / Math.PI;
const tan = (w) => Math.tan(rad(w)), sin = (w) => Math.sin(rad(w)), cos = (w) => Math.cos(rad(w));
const M = 'm';
const zahl = (titel, frage, sym, einheit, soll, weg, tipps, falsch = []) => Z({ titel, frage, sym, einheit, soll, weg, tipps, falsch });

// ---------- Höhe bestimmen ----------
const DINGE = [['ein Turm', 'der Turm', 'des Turms'], ['ein Baum', 'der Baum', 'des Baums'], ['ein Schornstein', 'der Schornstein', 'des Schornsteins'], ['ein Kirchturm', 'der Kirchturm', 'des Kirchturms']];
function turm(stufe) {
  const [ein, der] = wahl(DINGE), baum = ein === 'ein Baum';
  const e = baum ? wahl([10, 12, 15, 18, 20]) : wahl([30, 40, 50, 60, 80]), w = wahl([28, 32, 35, 38, 42, 46, 50, 55]);
  const wer = wahl(['Mira', 'Jonas', 'Elif', 'Ben', 'Sofia']);
  if (stufe === 'leicht') {
    const h = e * tan(w);
    return { text: `${wer} steht ${e} m entfernt von ${ein.replace('ein ', 'einem ')}. Vom Boden aus sieht man die Spitze unter einem Höhenwinkel von ${w}°.${B.hoehe({ e, h, te: `${e} m`, th: 'h = ?', tw: `${w}°` })}`,
      teile: [zahl('Höhe', `Wie hoch ist ${der}?`, 'h', M, h, `${e} \\cdot \\tan(${w}^\\circ)`, ['Gegenkathete gesucht, Ankathete bekannt: Tangens.', `\\(\\tan(${w}^\\circ) = \\frac{h}{${e}}\\)`])] };
  }
  const a = wahl([1.5, 1.6, 1.7]), h = e * tan(w) + a;
  if (stufe === 'mittel') {
    return { text: `${wer} steht ${e} m entfernt von ${ein.replace('ein ', 'einem ')} und peilt die Spitze unter einem Höhenwinkel von ${w}° an. Die Augenhöhe ist ${nk(a)} m.${B.hoehe({ e, h, a, te: `${e} m`, th: 'h = ?', ta: `${nk(a)} m`, tw: `${w}°` })}`,
      teile: [
        zahl('Höhe', `Wie hoch ist ${der}?`, 'h', M, h, `${e} \\cdot \\tan(${w}^\\circ) + ${nt(a)}`, ['Gegenkathete gesucht, Ankathete bekannt: Tangens.', 'Zum Schluss die Augenhöhe addieren.'], [[h - a, 'Fast. Die Augenhöhe fehlt noch.']]),
        zahl('Sichtlinie', 'Wie weit ist die Spitze vom Auge entfernt (Luftlinie)?', 's', M, e / cos(w), `\\frac{${e}}{\\cos(${w}^\\circ)}`, ['Die Sichtlinie ist die Hypotenuse.', 'Ankathete bekannt: Kosinus.'], [[e * cos(w), 'Die Hypotenuse ist länger als die Ankathete: teilen.']]),
      ] };
  }
  // Höhe bekannt, zweiter Standort gesucht
  const H = Math.round(h), w1 = grad(Math.atan((H - a) / e)), w2 = wahl([20, 25, 60]), e2 = (H - a) / tan(w2);
  return { text: `${der[0].toUpperCase()}${der.slice(1)} ist ${H} m hoch. ${wer} (Augenhöhe ${nk(a)} m) steht ${e} m davon entfernt.${B.hoehe({ e, h: H, a, te: `${e} m`, th: `${H} m`, ta: `${nk(a)} m`, tw: 'α' })}`,
    teile: [
      zahl('Höhenwinkel', 'Unter welchem Höhenwinkel sieht man die Spitze (in Grad)?', '\\alpha', '°', w1, `\\tan^{-1}\\left(\\frac{${H} - ${nt(a)}}{${e}}\\right)`, ['Gegenkathete ist die Höhe über den Augen.', 'Umkehrfunktion des Tangens.'], [[grad(Math.atan(H / e)), 'Zieh zuerst die Augenhöhe von der Höhe ab.']]),
      zahl('Neuer Standort', `Wie weit muss man entfernt stehen, damit der Höhenwinkel ${w2}° beträgt?`, 'e', M, e2, `\\frac{${H} - ${nt(a)}}{\\tan(${w2}^\\circ)}`, ['Gleiches Dreieck, jetzt ist die Ankathete gesucht.', 'Die Gegenkathete bleibt gleich.']),
    ] };
}
function leuchtturm(stufe) {
  const h = wahl([24, 30, 36, 45, 60]), w = wahl([6, 8, 10, 12, 15]), e = h / tan(w);
  const [turmName, ziel] = wahl([['einem Leuchtturm', 'ein Boot'], ['einer Klippe', 'eine Boje'], ['einem Aussichtsturm am See', 'ein Kanu']]);
  const bild = (th, te, tw) => B.hoehe({ e, h, th, te, tw, label: 'Blick von der Spitze nach unten zum Wasser' });
  const info = `Von ${turmName} (Augenhöhe ${h} m über dem Wasser) sieht man ${ziel} unter einem Tiefenwinkel von ${w}°.`;
  const q = zahl('Entfernung', `Wie weit ist ${ziel.replace('ein ', 'das ').replace('eine ', 'die ')} vom Fuß entfernt?`, 'e', M, e, `\\frac{${h}}{\\tan(${w}^\\circ)}`, ['Der Tiefenwinkel ist so groß wie der Höhenwinkel vom Wasser aus (Wechselwinkel).', `\\(\\tan(${w}^\\circ) = \\frac{${h}}{e}\\)`], [[h * tan(w), 'Hier ist die Ankathete gesucht: teilen, nicht malnehmen.']]);
  const skizze = bild(`${h} m`, 'e = ?', `${w}°`);
  if (stufe === 'leicht') return { text: `${info}${skizze}`, teile: [q] };
  const w2 = w + wahl([4, 6, 8]), e2 = h / tan(w2);
  if (stufe === 'mittel') return { text: `${info}${skizze}`, teile: [q, zahl('Sichtlinie', 'Wie lang ist die Sichtlinie?', 's', M, h / sin(w), `\\frac{${h}}{\\sin(${w}^\\circ)}`, ['Die Sichtlinie ist die Hypotenuse.', 'Gegenkathete bekannt: Sinus.'])] };
  const t = wahl([30, 40, 60]);
  return { text: `${info} ${t} Sekunden später ist der Tiefenwinkel ${w2}°. Es fährt direkt auf den Fuß zu.${skizze}`, teile: [
    q,
    zahl('Gefahrene Strecke', `Wie weit ist es in den ${t} Sekunden gefahren?`, 's', M, e - e2, `${nt(e)} - \\frac{${h}}{\\tan(${w2}^\\circ)}`, ['Berechne die neue Entfernung zum Fuß.', 'Dann die Differenz der beiden Entfernungen.']),
    zahl('Geschwindigkeit', 'Wie schnell fährt es in m/s?', 'v', 'm/s', (e - e2) / t, `\\frac{${nt(e - e2)}}{${t}}`, ['Geschwindigkeit = Strecke durch Zeit.']),
  ] };
}

// ---------- Steigung ----------
function rampe(stufe) {
  const [ding, ein] = wahl([['Rampe', 'Eine'], ['Auffahrt', 'Eine'], ['Laderampe', 'Eine']]);
  const hh = wahl([0.3, 0.45, 0.6, 0.8]), l = wahl([4, 5, 6, 8]), bb = Math.sqrt(l * l - hh * hh);
  const w = grad(Math.asin(hh / l)), p = (hh / bb) * 100;
  const skizze = B.schraeg({ b: 5, h: 1.3, th: `${nk(hh)} m`, tl: `${l} m`, tw: 'α', label: 'Rampe als rechtwinkliges Dreieck, nicht maßstäblich' });
  const q = zahl('Steigungswinkel', 'Wie groß ist der Steigungswinkel (in Grad)?', '\\alpha', '°', w, `\\sin^{-1}\\left(\\frac{${nt(hh)}}{${l}}\\right)`, [`Die ${ding} ist die Hypotenuse, die Höhe die Gegenkathete.`, 'Sinus, dann die Umkehrfunktion.']);
  const text = `${ein} ${ding} ist ${l} m lang und überwindet ${nk(hh)} m Höhenunterschied. (Skizze nicht maßstäblich.)${skizze}`;
  if (stufe === 'leicht') return { text, teile: [q] };
  const prozent = zahl('Steigung in Prozent', 'Wie groß ist die Steigung in Prozent?', 'p', '%', p, `\\tan(${nt(w)}^\\circ) \\cdot 100\\,\\%`, ['Steigung ist Höhe durch waagrechte Strecke, also \\(\\tan\\alpha\\).', 'Die waagrechte Strecke ist nicht die Länge der Schräge.'], [[(hh / l) * 100, 'Du hast durch die schräge Länge geteilt. Nimm die waagrechte Strecke.']]);
  if (stufe === 'mittel') return { text, teile: [q, prozent] };
  const max = 6, lmin = hh / Math.sin(Math.atan(max / 100));
  return { text: `${text}Für Rollstühle darf die Steigung höchstens ${max} % betragen.`, teile: [prozent, zahl('Neue Länge', `Wie lang muss die ${ding} bei genau ${max} % mindestens sein?`, 'l', M, lmin, `\\frac{${nt(hh)}}{\\sin(\\tan^{-1}(0{,}06))}`, ['Erst den Winkel zu 6 % bestimmen: \\(\\alpha = \\tan^{-1}(0{,}06)\\).', 'Dann mit dem Sinus die schräge Länge.'])] };
}
function strasse(stufe) {
  const p = wahl([8, 10, 12, 15, 18]), s = wahl([200, 350, 500, 800, 1200]), w = grad(Math.atan(p / 100));
  const was = wahl(['Eine Straße', 'Eine Bergstraße', 'Ein Radweg']);
  const skizze = B.schraeg({ b: 5, h: 1.3, th: 'h', tl: stufe === 'leicht' ? '' : `${s} m`, tw: 'α', label: 'Steigung als rechtwinkliges Dreieck, nicht maßstäblich' });
  const q = zahl('Winkel', 'Wie groß ist der Steigungswinkel (in Grad)?', '\\alpha', '°', w, `\\tan^{-1}(${nt(p / 100)})`, [`${p} % Steigung: ${p} m Höhe auf 100 m waagrecht.`, '\\(\\tan\\alpha = \\frac{p}{100}\\)']);
  if (stufe === 'leicht') return { text: `${was} hat ${p} % Steigung. (Skizze nicht maßstäblich.)${skizze}`, teile: [q] };
  const h = zahl('Höhengewinn', `Wie viele Höhenmeter gewinnt man auf ${s} m Fahrstrecke?`, 'h', M, s * sin(w), `${s} \\cdot \\sin(${nt(w)}^\\circ)`, ['Die Fahrstrecke ist die Hypotenuse.', 'Rechne mit dem ungerundeten Winkel weiter.'], [[(s * p) / 100, `${p} % bezieht sich auf die waagrechte Strecke, nicht auf die Fahrstrecke.`]]);
  const text = `${was} hat ${p} % Steigung. Man fährt ${s} m. (Skizze nicht maßstäblich.)${skizze}`;
  if (stufe === 'mittel') return { text, teile: [q, h] };
  return { text, teile: [q, h, zahl('Auf der Karte', 'Wie lang ist die Strecke waagrecht gemessen (wie auf der Karte)?', 'x', M, s * cos(w), `${s} \\cdot \\cos(${nt(w)}^\\circ)`, ['Gesucht ist die Ankathete.'])] };
}

// ---------- Leiter und Drachen ----------
function leiter(stufe) {
  const l = wahl([4, 5, 6, 7, 8]), w = wahl([65, 68, 70, 72, 75]);
  const h = l * sin(w), a = l * cos(w);
  const skizze = (th, tb, tl, tw) => B.schraeg({ b: a, h, th, tb, tl, tw, label: 'Leiter an einer Wand' });
  const wer = wahl(['Herr Yilmaz', 'Frau Seidel', 'Die Malerin']);
  if (stufe === 'schwer') {
    const hz = wahl([3.5, 4, 4.5, 5, 5.5]), lz = hz / sin(w), fuss = hz / tan(w);
    return { text: `${wer} will mit einer Leiter eine Stelle in ${nk(hz)} m Höhe erreichen. Die Leiter soll mit dem Boden einen Winkel von ${w}° bilden.${B.schraeg({ b: fuss, h: hz, th: `${nk(hz)} m`, tl: 'l = ?', tb: 'a = ?', tw: `${w}°`, label: 'Leiter an einer Wand' })}`, teile: [
      zahl('Leiterlänge', 'Wie lang muss die Leiter sein?', 'l', M, lz, `\\frac{${nt(hz)}}{\\sin(${w}^\\circ)}`, ['Die Höhe ist die Gegenkathete, gesucht ist die Hypotenuse.', 'Nach \\(l\\) umstellen: durch den Sinus teilen.']),
      zahl('Fußabstand', 'Wie weit steht der Fuß von der Wand entfernt?', 'a', M, fuss, `\\frac{${nt(hz)}}{\\tan(${w}^\\circ)}`, ['Ankathete gesucht, Gegenkathete bekannt.']),
    ] };
  }
  const text = `${wer} lehnt eine ${l} m lange Leiter an eine Wand. Sie bildet mit dem Boden einen Winkel von ${w}°.${skizze('h', 'a', `${l} m`, `${w}°`)}`;
  const q = zahl('Höhe an der Wand', 'Wie hoch reicht die Leiter?', 'h', M, h, `${l} \\cdot \\sin(${w}^\\circ)`, ['Die Höhe liegt dem Winkel gegenüber, die Leiter ist die Hypotenuse.', 'Sinus verwenden.'], [[a, 'Das ist der Abstand zur Wand. Für die Höhe nimm den Sinus.']]);
  if (stufe === 'leicht') return { text, teile: [q] };
  return { text, teile: [q, zahl('Abstand zur Wand', 'Wie weit steht der Fuß von der Wand entfernt?', 'a', M, a, `${l} \\cdot \\cos(${w}^\\circ)`, ['Der Abstand ist die Ankathete.', 'Kosinus verwenden.'])] };
}
function drachen(stufe) {
  const l = wahl([30, 40, 50, 60, 80]), w = wahl([35, 40, 48, 55, 62]), a = wahl([1.2, 1.4, 1.5]);
  const h = l * sin(w);
  const wer = wahl(['Leni', 'Can', 'Paula', 'David']);
  const skizze = B.schraeg({ b: l * cos(w), h, th: 'h', tl: `${l} m`, tw: `${w}°`, label: 'Drachenschnur als Hypotenuse' });
  const text = `${wer} lässt einen Drachen steigen. Die straffe Schnur ist ${l} m lang und bildet mit der Waagrechten einen Winkel von ${w}°.`;
  const q = zahl('Höhe über der Hand', 'Wie hoch fliegt der Drachen über der Hand?', 'h', M, h, `${l} \\cdot \\sin(${w}^\\circ)`, ['Die Schnur ist die Hypotenuse.', 'Gegenkathete gesucht: Sinus.']);
  if (stufe === 'leicht') return { text: text + skizze, teile: [q] };
  if (stufe === 'mittel') return { text: `${text} Die Hand ist ${nk(a)} m über dem Boden.${skizze}`, teile: [q, zahl('Höhe über dem Boden', 'Wie hoch ist der Drachen über dem Boden?', 'H', M, h + a, `${nt(h)} + ${nt(a)}`, ['Die Höhe der Hand kommt dazu.'])] };
  const w2 = w + wahl([8, 12, 15]);
  return { text: `${text} Dann frischt der Wind auf und der Winkel wird ${w2}°. Die Schnur bleibt gleich lang.${skizze}`, teile: [
    zahl('Höhengewinn', 'Um wie viel steigt der Drachen?', '\\Delta h', M, l * (sin(w2) - sin(w)), `${l} \\cdot \\sin(${w2}^\\circ) - ${l} \\cdot \\sin(${w}^\\circ)`, ['Berechne beide Höhen mit dem Sinus.', 'Dann die Differenz.'], [[l * sin(w2 - w), 'Berechne beide Höhen einzeln. Der Sinus der Winkeldifferenz hilft nicht.']]),
  ] };
}

// ---------- Entfernungen ----------
function see(stufe) {
  if (stufe === 'leicht') {
    const c = wahl([20, 30, 40, 50, 60]), al = wahl([35, 40, 52, 58, 64]), breit = c * tan(al);
    const was = wahl(['eines Flusses', 'eines Kanals', 'eines Sees']);
    return { text: `Um die Breite ${was} zu bestimmen, peilt man von \\(A\\) senkrecht hinüber zu einem Baum \\(C\\). Dann geht man ${c} m am Ufer entlang bis \\(B\\) und sieht den Baum unter ${al}° zur Uferlinie. Der Winkel bei \\(A\\) ist 90°.${B.uferWsw({ c, al: 90, be: al, tc: `${c} m`, tal: '90°', tbe: `${al}°` })}`,
      teile: [zahl('Breite', 'Wie breit ist es von \\(A\\) bis zum Baum?', 'b', M, breit, `${c} \\cdot \\tan(${al}^\\circ)`, ['Bei \\(A\\) ist ein rechter Winkel.', 'Gegenkathete gesucht, Ankathete bekannt: Tangens.'])] };
  }
  if (stufe === 'mittel') {
    const a = wahl([300, 400, 500, 620]), b = wahl([250, 350, 450]), g = wahl([55, 65, 75, 110]);
    const c = Math.sqrt(a * a + b * b - 2 * a * b * cos(g));
    const was = wahl([['die Länge eines Sees', 'den Uferpunkten'], ['die Länge eines geplanten Tunnels', 'den Eingängen'], ['die Länge einer geplanten Hängebrücke', 'den Ankerpunkten']]);
    return { text: `Gesucht ist ${was[0]}. Von einem Punkt \\(C\\) aus misst man die Entfernungen zu ${was[1]} \\(A\\) und \\(B\\): \\(\\overline{CB} = ${a}\\) m und \\(\\overline{CA} = ${b}\\) m. Der Winkel bei \\(C\\) ist ${g}°.${B.uferSws({ a, b, g, ta: `${a} m`, tb: `${b} m`, tc: '?', tg: `${g}°` })}`,
      teile: [zahl('Entfernung AB', 'Wie weit sind \\(A\\) und \\(B\\) voneinander entfernt?', '\\overline{AB}', M, c, `\\sqrt{${a}^2 + ${b}^2 - 2 \\cdot ${a} \\cdot ${b} \\cdot \\cos(${g}^\\circ)}`, ['Zwei Seiten und der eingeschlossene Winkel: Kosinussatz.', '\\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\)'])] };
  }
  const c = wahl([80, 100, 120, 150, 200]), al = zufall(45, 75), be = zufall(40, 70), g = 180 - al - be;
  const b = (c * sin(be)) / sin(g), h = b * sin(al);
  return { text: `Ein Fels \\(C\\) steht am anderen Ufer. Man misst eine Standlinie \\(\\overline{AB} = ${c}\\) m und die Winkel \\(\\alpha = ${al}^\\circ\\) bei \\(A\\) und \\(\\beta = ${be}^\\circ\\) bei \\(B\\).${B.uferWsw({ c, al, be, tc: `${c} m`, tal: `${al}°`, tbe: `${be}°`, th: 'x' })}`,
    teile: [
      zahl('Strecke AC', 'Wie weit ist der Fels von \\(A\\) entfernt?', '\\overline{AC}', M, b, `\\frac{${c} \\cdot \\sin(${be}^\\circ)}{\\sin(${g}^\\circ)}`, ['Bestimme zuerst den dritten Winkel bei \\(C\\).', 'Dann der Sinussatz.']),
      zahl('Breite', 'Wie breit ist der Fluss, also wie lang ist \\(x\\)?', 'x', M, h, `${nt(b)} \\cdot \\sin(${al}^\\circ)`, ['\\(x\\) steht senkrecht auf der Standlinie.', 'Im rechtwinkligen Teildreieck ist \\(\\overline{AC}\\) die Hypotenuse.']),
    ] };
}

// ---------- zwei Standorte ----------
const HOCH = [['ein Turm', 'Turm', 'des Turms'], ['ein Felsen', 'Felsen', 'des Felsens'], ['ein Windrad (bis zur Nabe)', 'Windrad', 'des Windrads'], ['ein Sendemast', 'Mast', 'des Masts']];
function winkelPaar() {
  for (;;) {
    const al = zufall(22, 38), be = al + zufall(10, 24), d = wahl([20, 25, 30, 40, 50, 60]);
    const h = d / (1 / tan(al) - 1 / tan(be));
    if (h >= 15 && h <= 140) return { al, be, d, h };
  }
}
function zweiStandorte(stufe) {
  const [, , des] = wahl(HOCH), wer = wahl(['Eine Vermesserin', 'Ein Förster', 'Die Klasse 9b', 'Ein Geologe']);
  if (stufe === 'leicht') {
    const x = wahl([30, 40, 50, 60]), al = wahl([30, 35, 40, 45]), d = wahl([15, 20, 30]), h = x * tan(al), be = grad(Math.atan(h / (x + d)));
    return { text: `Gesucht ist die Höhe ${des}. Vom Punkt \\(B\\), ${x} m vom Fuß entfernt, sieht man die Spitze unter ${al}°. Der Punkt \\(A\\) liegt ${d} m weiter weg auf derselben Geraden.${B.zweiOrte({ alpha: be, beta: al, h, td: `${d} m`, th: 'h', tw1: 'α', tw2: `${al}°` })}`, teile: [
      zahl('Höhe', `Wie groß ist die Höhe ${des}?`, 'h', M, h, `${x} \\cdot \\tan(${al}^\\circ)`, ['Rechtwinkliges Dreieck aus \\(B\\), Fußpunkt und Spitze.', 'Tangens.']),
      zahl('Winkel in A', 'Unter welchem Höhenwinkel sieht man die Spitze von \\(A\\) aus (in Grad)?', '\\alpha', '°', be, `\\tan^{-1}\\left(\\frac{${nt(h)}}{${x + d}}\\right)`, [`\\(A\\) ist \\(${x} + ${d}\\) m vom Fuß entfernt.`, 'Umkehrfunktion des Tangens.']),
    ] };
  }
  const { al, be, d, h } = winkelPaar();
  if (stufe === 'mittel') {
    const bs = (d * sin(al)) / sin(be - al);
    return { text: `${wer} bestimmt die Höhe ${des}, ohne den Fuß zu erreichen. Von \\(A\\) sieht man die Spitze \\(S\\) unter ${al}°. ${d} m näher, in \\(B\\), sind es ${be}°.${B.zweiOrte({ alpha: al, beta: be, h, td: `${d} m`, th: 'h = ?', tw1: `${al}°`, tw2: `${be}°` })}`, teile: [
      zahl('Winkel bei S', 'Wie groß ist der Winkel \\(\\sigma\\) im Dreieck \\(ABS\\) bei \\(S\\)?', '\\sigma', '°', be - al, `${be}^\\circ - ${al}^\\circ`, ['Der Winkel bei \\(B\\) im Dreieck \\(ABS\\) ist der Nebenwinkel \\(180^\\circ - \\beta\\).', 'Winkelsumme im Dreieck.']),
      zahl('Strecke BS', 'Wie lang ist die Sichtlinie \\(\\overline{BS}\\)?', '\\overline{BS}', M, bs, `\\frac{${d} \\cdot \\sin(${al}^\\circ)}{\\sin(${be - al}^\\circ)}`, ['Sinussatz im Dreieck \\(ABS\\).', `Der Seite \\(\\overline{AB}\\) liegt \\(\\sigma\\) gegenüber, der Seite \\(\\overline{BS}\\) der Winkel \\(${al}^\\circ\\).`]),
      zahl('Höhe', 'Wie groß ist die Höhe \\(h\\)?', 'h', M, h, `${nt(bs)} \\cdot \\sin(${be}^\\circ)`, ['Rechtwinkliges Dreieck mit Hypotenuse \\(\\overline{BS}\\).', 'Sinus.']),
    ] };
  }
  if (wahl([true, false])) {
    // gegenüberliegende Seiten
    const a1 = zufall(25, 50), b1 = zufall(25, 60), dd = wahl([80, 100, 120, 150]), hh = dd / (1 / tan(a1) + 1 / tan(b1));
    return { text: `Zwei Personen stehen auf gegenüberliegenden Seiten ${des}, ${dd} m voneinander entfernt, mit dem Fuß auf einer Geraden dazwischen. Sie sehen die Spitze unter ${a1}° (in \\(A\\)) und ${b1}° (in \\(B\\)).${B.zweiOrte({ alpha: a1, beta: b1, h: hh, gegenueber: true, td: `${dd} m`, th: 'h = ?', tw1: `${a1}°`, tw2: `${b1}°` })}`, teile: [
      zahl('Höhe', 'Wie groß ist die Höhe \\(h\\)?', 'h', M, hh, `\\frac{${dd}}{\\frac{1}{\\tan(${a1}^\\circ)} + \\frac{1}{\\tan(${b1}^\\circ)}}`, ['Die beiden Abstände zum Fuß sind \\(\\frac{h}{\\tan\\alpha}\\) und \\(\\frac{h}{\\tan\\beta}\\).', `Zusammen ergeben sie ${dd} m. Nach \\(h\\) auflösen.`]),
      zahl('Abstand von A', 'Wie weit ist \\(A\\) vom Fußpunkt entfernt?', 'x', M, hh / tan(a1), `\\frac{${nt(hh)}}{\\tan(${a1}^\\circ)}`, ['Rechtwinkliges Dreieck auf der Seite von \\(A\\).']),
    ] };
  }
  return { text: `${wer} bestimmt die Höhe ${des}, ohne den Fuß zu erreichen. Von \\(A\\) sieht man die Spitze unter ${al}°. ${d} m näher, in \\(B\\), sind es ${be}°.${B.zweiOrte({ alpha: al, beta: be, h, td: `${d} m`, th: 'h = ?', tw1: `${al}°`, tw2: `${be}°` })}`, teile: [
    zahl('Höhe', 'Wie groß ist die Höhe \\(h\\)?', 'h', M, h, `\\frac{${d}}{\\frac{1}{\\tan(${al}^\\circ)} - \\frac{1}{\\tan(${be}^\\circ)}}`, ['Nenne \\(x\\) den Abstand von \\(B\\) zum Fuß. Dann gilt \\(h = x \\tan\\beta\\) und \\(h = (x + d) \\tan\\alpha\\).', 'Alternativ: erst \\(\\overline{BS}\\) mit dem Sinussatz.']),
    zahl('Abstand zum Fuß', 'Wie weit ist \\(B\\) noch vom Fuß entfernt?', 'x', M, h / tan(be), `\\frac{${nt(h)}}{\\tan(${be}^\\circ)}`, ['Rechtwinkliges Dreieck in \\(B\\).']),
  ] };
}

const G = (f) => Object.fromEntries(stufen.map((s) => [s, f.map((g) => () => g(s))]));
const VORLAGEN = G([turm, leuchtturm, rampe, strasse, leiter, drachen, see, zweiStandorte]);
const KARTE = artenAusKarte([
  { id: 'turm', titel: 'Höhe bestimmen', g: [turm, leuchtturm] },
  { id: 'steigung', titel: 'Steigung und Rampe', g: [rampe, strasse] },
  { id: 'leiter', titel: 'Leiter und Drachen', g: [leiter, drachen] },
  { id: 'entfernung', titel: 'Entfernungen im Gelände', g: see },
  { id: 'zweistandorte', titel: 'Höhenwinkel von zwei Standorten', g: zweiStandorte },
], VORLAGEN);
export const arten = KARTE.arten;
export const neueAufgabe = KARTE.neueAufgabe;
