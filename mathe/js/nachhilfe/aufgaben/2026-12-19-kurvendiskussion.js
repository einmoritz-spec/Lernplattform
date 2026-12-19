// Nachhilfe 19.12.2026 – Nr. 8a (Foto aus der Nachhilfe; Aufgabenstellung auf dem Foto nicht zu sehen)
import { Z, T, A, M } from '../schritte.js';

const e = (x) => 0.25 * x ** 3 - 1.5 * x ** 2 + 3 * x + 5;

export default {
  id: '2026-12-19-kurvendiskussion',
  datum: '2026-12-19',
  titel: 'Kurvendiskussion',
  quelle: 'Nr. 8',
  aufgaben: [
    {
      nr: '8a', titel: 'Extrem- und Wendepunkte', kurz: 'e(x) = ¼x³ − ³⁄₂x² + 3x + 5',
      text: 'Untersuche die Funktion \\(e(x) = \\frac{1}{4}x^3 - \\frac{3}{2}x^2 + 3x + 5\\) auf Extrem- und Wendepunkte.',
      buchstaben: false,
      anleitung: {
        punkte: [
          'Extrempunkte: \\(e\'(x) = 0\\) lösen (notwendige Bedingung).',
          'Kandidaten in \\(e\'\'\\) einsetzen: \\(e\'\'<0\\) Hochpunkt, \\(e\'\'>0\\) Tiefpunkt. Bei \\(e\'\'=0\\) den Vorzeichenwechsel von \\(e\'\\) prüfen.',
          'Wendepunkte: \\(e\'\'(x) = 0\\) lösen und mit \\(e\'\'\'(x) \\neq 0\\) bestätigen.',
          'y-Werte immer in der Ausgangsfunktion \\(e\\) berechnen.',
        ],
        beispiel: '\\(f(x)=x^3-3x\\): \\(f\'(x)=3x^2-3=0 \\Rightarrow x=\\pm1\\); \\(f\'\'(x)=6x\\), \\(f\'\'(1)=6>0\\) → Tiefpunkt \\(T(1\\mid-2)\\).',
      },
      grafikNachher: {
        funktionen: [e],
        punkte: [{ x: 2, y: 7, farbe: '#0f172a', r: 5, label: 'S(2 | 7)' }],
        einheiten: { x: 10, y: 14 }, mitte: { x: 2, y: 6 },
      },
      teile: [
        T({
          titel: 'Erste Ableitung', frage: 'Bilde die erste Ableitung.', label: "e'(x) =",
          f: (x) => 0.75 * x ** 2 - 3 * x + 3, plain: '0.75*x^2-3*x+3',
          tipps: ['Potenzregel: \\((x^n)\' = n \\cdot x^{n-1}\\), die Konstante \\(5\\) fällt weg.', '\\(\\frac{1}{4} \\cdot 3x^2 = \\frac{3}{4}x^2\\) und \\(\\frac{3}{2} \\cdot 2x = 3x\\).'],
          loesung: "\\(e'(x) = \\frac{3}{4}x^2 - 3x + 3\\)",
        }),
        M({
          titel: "Nullstellen von e'", frage: "Löse \\(e'(x) = 0\\).", soll: [2],
          tipps: ['Teile durch \\(\\frac{3}{4}\\): \\(x^2 - 4x + 4 = 0\\).', 'pq-Formel mit \\(p = -4\\), \\(q = 4\\) – oder binomische Formel: \\((x-2)^2 = 0\\).'],
          loesung: "\\(\\frac{3}{4}x^2 - 3x + 3 = 0 \\;\\big|\\, : \\tfrac{3}{4} \\;\\Rightarrow\\; x^2 - 4x + 4 = 0 \\;\\Rightarrow\\; x_{1,2} = 2 \\pm \\sqrt{4 - 4} = 2\\), also \\(\\mathbb{L} = \\{2\\}\\) (doppelte Nullstelle)",
        }),
        T({
          titel: 'Zweite Ableitung', frage: 'Bilde die zweite Ableitung.', label: "e''(x) =",
          f: (x) => 1.5 * x - 3, plain: '1.5*x-3',
          tipps: ["Leite \\(e'(x) = \\frac{3}{4}x^2 - 3x + 3\\) noch einmal ab."],
          loesung: "\\(e''(x) = \\frac{3}{2}x - 3\\)",
        }),
        Z({
          titel: "Hinreichende Bedingung", frage: "Setze \\(x = 2\\) in \\(e''\\) ein.", felder: [{ label: "e''(2) =", soll: 0 }],
          tipps: ['\\(\\frac{3}{2} \\cdot 2 - 3\\)'],
          loesung: "\\(e''(2) = \\frac{3}{2} \\cdot 2 - 3 = 0\\) – damit ist noch keine Entscheidung möglich.",
        }),
        A({
          titel: 'Extrempunkt?', frage: "Hat \\(e\\) bei \\(x = 2\\) einen Extrempunkt? Prüfe den Vorzeichenwechsel von \\(e'\\).",
          optionen: [{ id: 'hp', text: 'Hochpunkt' }, { id: 'tp', text: 'Tiefpunkt' }, { id: 'kein', text: 'kein Extrempunkt' }], soll: 'kein',
          tipps: ["Setze Werte links und rechts von 2 in \\(e'\\) ein, z. B. \\(e'(1)\\) und \\(e'(3)\\).", "\\(e'(x) = \\frac{3}{4}(x-2)^2\\) ist nie negativ."],
          loesung: "\\(e'(1) = 0{,}75 > 0\\) und \\(e'(3) = 0{,}75 > 0\\): kein Vorzeichenwechsel, also <b>kein Extrempunkt</b>. Der Graph steigt überall (bei \\(x=2\\) nur kurz waagerecht).",
        }),
        Z({
          titel: 'Wendepunkt', frage: "Löse \\(e''(x) = 0\\), prüfe mit \\(e'''\\) und berechne den Wendepunkt.",
          felder: [{ label: 'x_W =', soll: 2 }, { label: 'y_W =', soll: 7 }],
          tipps: ["\\(\\frac{3}{2}x - 3 = 0 \\Rightarrow x = 2\\); \\(e'''(x) = \\frac{3}{2} \\neq 0\\).", 'y-Wert in der Ausgangsfunktion: \\(e(2) = \\frac{1}{4} \\cdot 8 - \\frac{3}{2} \\cdot 4 + 6 + 5\\).'],
          loesung: "\\(e''(x) = 0 \\Rightarrow x = 2\\), \\(e'''(2) = \\frac{3}{2} \\neq 0\\); \\(e(2) = 2 - 6 + 6 + 5 = 7\\), also \\(W(2 \\mid 7)\\)",
        }),
        A({
          titel: 'Art des Wendepunkts', frage: 'Was für ein Punkt ist \\(W(2 \\mid 7)\\)?',
          optionen: [{ id: 'sattel', text: 'Sattelpunkt (Wendepunkt mit waagerechter Tangente)' }, { id: 'schraeg', text: 'Wendepunkt mit schräger Tangente' }], soll: 'sattel',
          tipps: ["Was gilt für \\(e'(2)\\)?"],
          loesung: "Da auch \\(e'(2) = 0\\) ist, hat \\(e\\) dort eine waagerechte Tangente: \\(S(2 \\mid 7)\\) ist ein <b>Sattelpunkt</b>.",
        }),
      ],
    },
  ],
};
