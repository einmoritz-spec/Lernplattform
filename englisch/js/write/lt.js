// Online-Prüfung über LanguageTool (kostenlose öffentliche Schnittstelle, funktioniert ohne eigenen Server).
// Liefert dieselbe Form wie die eigenen Regeln; Hinweise auf Deutsch. Ohne Internet: null.
const API = 'https://api.languagetool.org/v2/check';

const CAT = {
  TYPOS: ['rechtschreibung', 'Rechtschreibung', 'Dieses Wort ist vermutlich falsch geschrieben. Wenn es ein Name ist, stimmt es vielleicht trotzdem.'],
  CASING: ['rechtschreibung', 'Groß- und Kleinschreibung', 'Hier stimmt die Groß- oder Kleinschreibung nicht.'],
  GRAMMAR: ['grammatik', 'Grammatik', 'Hier stimmt grammatisch etwas nicht – schau dir Verbform, Artikel und Satzbau an.'],
  CONFUSED_WORDS: ['wortwahl', 'Verwechslung', 'Hier wurde wahrscheinlich ein ähnlich klingendes Wort verwechselt (z. B. their/there, its/it\'s, then/than).'],
  COLLOCATIONS: ['wortwahl', 'Wortverbindung', 'Diese Wörter passen im Englischen nicht gut zusammen.'],
  PUNCTUATION: ['zeichen', 'Zeichensetzung', 'Hier fehlt ein Satzzeichen oder es steht eines zu viel.'],
  REDUNDANCY: ['stil', 'Doppelt gemoppelt', 'Hier wird etwas doppelt gesagt.'],
  STYLE: ['stil', 'Stil', 'Das geht eleganter.'],
  SEMANTICS: ['wortwahl', 'Bedeutung', 'Prüfe, ob das inhaltlich stimmt.'],
  MISC: ['grammatik', 'Prüfen', 'Schau dir diese Stelle noch einmal an.']
};
// genauere deutsche Erklärungen für häufige Regeln
const RULES = [
  [/HE_VERB_AGR|NON3PRS_VERB|PERS_PRONOUN_AGREEMENT|SINGULAR_VERB|PLURAL_VERB|AGREEMENT/, 'grammatik', 'Verbform', 'Subjekt und Verb passen nicht zusammen. Denk an das -s bei he, she, it.', '#/grammatik/zeiten/simple-present'],
  [/EN_A_VS_AN/, 'grammatik', 'Artikel', 'Vor einem Vokal-Laut heißt es „an“, sonst „a“.', '#/grammatik/satzbau/artikel-plural'],
  [/UPPERCASE_SENTENCE_START/, 'rechtschreibung', 'Satzanfang', 'Am Satzanfang schreibt man groß.'],
  [/I_LOWERCASE/, 'rechtschreibung', 'Großschreibung', '„I“ (ich) schreibt man immer groß.'],
  [/IT_IS|ITS_IT_?S|IT_S_ITS/, 'wortwahl', 'its oder it\'s?', '„it\'s“ = it is, „its“ = sein/ihr (besitzanzeigend).'],
  [/THEIR|THERE|THEY_RE/, 'wortwahl', 'their, there oder they\'re?', 'their = ihr (besitzanzeigend), there = dort, they\'re = they are.'],
  [/THAN_THEN|THEN_THAN/, 'wortwahl', 'than oder then?', '„than“ beim Vergleich (bigger than), „then“ = dann.'],
  [/YOUR_YOU_RE|YOU_RE_YOUR/, 'wortwahl', 'your oder you\'re?', 'your = dein/euer, you\'re = you are.'],
  [/DID_BASEFORM|DID_PAST|BASE_FORM/, 'grammatik', 'Verbform', 'Nach did/didn\'t steht das Verb in der Grundform.', '#/grammatik/zeiten/simple-past'],
  [/MORFOLOGIK|SPELLING/, 'rechtschreibung', 'Rechtschreibung', 'Dieses Wort ist vermutlich falsch geschrieben. Wenn es ein Name ist, stimmt es vielleicht trotzdem.'],
  [/COMMA/, 'zeichen', 'Komma', 'Prüfe das Komma an dieser Stelle.'],
  [/ENGLISH_WORD_REPEAT|WORD_REPEAT/, 'rechtschreibung', 'Doppeltes Wort', 'Hier steht ein Wort doppelt.'],
  [/PRP_|PREPOSITION/, 'grammatik', 'Präposition', 'Prüfe die Präposition (in, on, at, to …).', '#/grammatik/satzbau/praepositionen'],
  [/TENSE|PAST/, 'grammatik', 'Zeitform', 'Prüfe die Zeitform des Verbs.', '#/grammatik/zeiten/simple-past']
];
// nicht melden: Typografie (Anführungszeichen, Leerzeichen), US/GB-Schreibung, reine Stilvorlieben
const SKIP = /WHITESPACE|EN_QUOTES|DASH_RULE|TYPOGRAPHY|ELLIPSIS|AMERICAN|BRITISH|EN_GB_SIMPLE_REPLACE|OXFORD|PASSIVE|SENTENCE_FRAGMENT|EXCLAMATION|ARROWS|MULTIPLICATION|PLUS_MINUS|CURRENCY|SPACE_BEFORE_PARENTHESIS/;

export async function checkOnline(text){
  if(!navigator.onLine || text.trim().length < 3) return null;
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const body = new URLSearchParams({ text, language: 'en-GB', motherTongue: 'de', level: 'default' });
    const r = await fetch(API, { method: 'POST', body, signal: ctrl.signal, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    if(!r.ok) return null;
    const j = await r.json();
    return (j.matches || []).filter(m => !SKIP.test(m.rule.id) && !SKIP.test(m.rule.category.id)).map(m => {
      const c = CAT[m.rule.category.id] || CAT[m.rule.issueType === 'misspelling' ? 'TYPOS' : 'MISC'] || CAT.MISC;
      const sp = RULES.find(([re]) => re.test(m.rule.id));
      return { s: m.offset, e: m.offset + m.length, cat: sp ? sp[1] : c[0], rule: 'lt-' + (sp ? sp[2] : c[1]), title: sp ? sp[2] : c[1], tip: sp ? sp[3] : c[2],
        fix: (m.replacements || []).slice(0, 3).map(x => x.value), link: sp && sp[4], src: 'online' };
    });
  } catch { return null; }
  finally { clearTimeout(timer); }
}
