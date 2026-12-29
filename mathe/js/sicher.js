// Fremde Daten entschärfen: Gespeichertes kann aus einer geladenen Sicherung stammen und wird später als HTML gezeigt.
// Normale Eingaben und Aufgabentexte bleiben unverändert.

const GEFAHR = /<\s*\/?\s*(script|img|image|svg|math|iframe|object|embed|video|audio|input|button|form|style|link|meta|base|body|details|select|textarea|marquee|template)\b|\bon[a-z]{3,}\s*=|javascript\s*:/i;
export const gefaehrlich = (s) => typeof s === 'string' && GEFAHR.test(s.replace(/[\u0000-\u001f]/g, ' ')) || /j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i.test(s);

// Zeichen, die in HTML etwas bedeuten, maskieren
export const maskiert = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Alle Texte eines gespeicherten Standes durchgehen; Verdächtiges wird geleert, gefährliche Schlüssel fallen weg
export function entschaerfe(x) {
  if (Array.isArray(x)) { for (let i = 0; i < x.length; i++) x[i] = entschaerfe(x[i]); return x; }
  if (x && typeof x === 'object') {
    for (const k of Object.keys(x)) { if (gefaehrlich(k)) delete x[k]; else x[k] = entschaerfe(x[k]); }
    return x;
  }
  return gefaehrlich(x) ? '' : x;
}

export const STUFEN = ['leicht', 'mittel', 'schwer'];
export const stufeOk = (s) => (STUFEN.includes(s) ? s : 'mittel');

// Stand der App nach dem Laden: Texte entschärfen, Klasse und Stufen auf bekannte Werte bringen
export function pruefeSpeicher(sp) {
  if (!sp || typeof sp !== 'object' || Array.isArray(sp)) return {};
  entschaerfe(sp);
  if (sp.schulform !== 'real') delete sp.schulform;
  if (sp.klasse != null) { const k = Math.round(+sp.klasse); sp.klasse = k >= 5 && k <= (sp.schulform ? 10 : 12) ? k : 10; }
  if (sp.stufen && typeof sp.stufen === 'object') for (const k of Object.keys(sp.stufen)) sp.stufen[k] = stufeOk(sp.stufen[k]);
  if (sp.fortschritt && typeof sp.fortschritt === 'object') for (const f of Object.values(sp.fortschritt)) if (f && typeof f === 'object') { f.geloest = +f.geloest || 0; f.ohneHilfe = +f.ohneHilfe || 0; }
  if (Array.isArray(sp.verlauf)) sp.verlauf = sp.verlauf.filter((e) => e && typeof e === 'object').map((e) => {
    e.eid = String(e.eid ?? '').replace(/[^\w-]/g, '');
    if (e.stufe != null) e.stufe = stufeOk(e.stufe);
    for (const k of ['p', 'max', 'prozent', 'zeit', 'ende', 'dauer']) if (e[k] != null) e[k] = +e[k] || 0;
    return e;
  });
  return sp;
}
