// Bestimmungsschlüssel für sieben heimische Bäume: Foto ansehen, Fragen beantworten
import { bild } from '../helfer.js';
import { mische } from '../../gemeinsam/nawi/js/kern.js';
const A = {
  1: ['Hat der Zweig Nadeln oder flache Blätter?', 'Nadeln', 2, 'Blätter', 3],
  2: ['Sitzen die Nadeln einzeln oder zu zweit?', 'einzeln', 'fichte', 'immer zu zweit', 'kiefer'],
  3: ['Ist das Blatt tief eingebuchtet?', 'ja, mit Buchten oder Lappen', 4, 'nein', 5],
  4: ['Wie sehen die Lappen aus?', 'spitz, wie eine Hand', 'ahorn', 'rund', 'eiche'],
  5: ['Wie ist der Blattrand?', 'glatt oder nur leicht gewellt', 'buche', 'deutlich gesägt', 6],
  6: ['Welche Form hat das Blatt?', 'herzförmig', 'linde', 'dreieckig bis rautenförmig', 'birke'],
};
const N = { fichte: ['Fichte', 'Nadeln einzeln, spitz und rundherum am Zweig'], kiefer: ['Kiefer', 'lange Nadeln, immer zu zweit'], ahorn: ['Spitzahorn', 'fünf bis sieben spitze Lappen'], eiche: ['Eiche', 'runde Buchten'], buche: ['Rotbuche', 'eiförmig, Rand glatt bis wellig, jung mit feinen Härchen'], linde: ['Linde', 'herzförmig, Rand gesägt'], birke: ['Birke', 'dreieckig bis rautenförmig, Rand doppelt gesägt'] };
export default (el) => {
  let folge = mische(Object.keys(N)), i = 0, f = 1, weg = [];
  const box = document.createElement('div'); el.append(box);
  const male = () => {
    const wer = folge[i], b = bild('f-' + wer), ende = typeof f === 'string', ok = f === wer;
    box.innerHTML = `<div style="display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));align-items:start">
      <figure style="margin:0"><img src="${b.src}" alt="Zweig eines Baumes zum Bestimmen" style="width:100%;height:260px;object-fit:cover;border-radius:10px;display:block"><figcaption style="font-size:12px;color:var(--grau);margin-top:4px">Foto: <a href="${b.quelle.url}" target="_blank" rel="noopener" style="color:inherit">${b.quelle.urheber}</a>, ${b.quelle.lizenz}</figcaption></figure>
      <div>${weg.map((w) => `<p style="margin:0 0 4px;color:var(--grau);font-size:14px">${w}</p>`).join('')}
      ${ende ? `<p style="margin:8px 0"><b>${ok ? `Richtig, das ist die ${N[wer][0] === 'Spitzahorn' ? 'Art Spitzahorn' : N[wer][0]}.` : `Du bist bei ${N[f][0]} gelandet. Das passt noch nicht.`}</b><br>${ok ? `Kennzeichen: ${N[wer][1]}.` : 'Schau dir das Foto noch einmal genau an.'}</p><button type="button" class="knopf haupt" data-n="${ok ? 'weiter' : 'neu'}">${ok ? 'Nächster Baum' : 'Noch einmal'}</button>`
      : `<p style="margin:8px 0 10px"><b>${A[f][0]}</b></p><div style="display:grid;gap:8px"><button type="button" class="knopf leise" data-a="0">${A[f][1]}</button><button type="button" class="knopf leise" data-a="1">${A[f][3]}</button></div>`}</div></div>`;
  };
  const klick = (e) => {
    const k = e.target.closest('button'); if (!k) return;
    if (k.dataset.a) { const r = +k.dataset.a * 2; weg.push(`${A[f][0]} <b>${A[f][1 + r]}</b>`); f = A[f][2 + r]; }
    else { if (k.dataset.n === 'weiter' && ++i >= folge.length) { folge = mische(folge); i = 0; } f = 1; weg = []; }
    male(); box.querySelector('button')?.focus({ preventScroll: true });
  };
  box.addEventListener('click', klick); male();
  return () => box.remove();
};
