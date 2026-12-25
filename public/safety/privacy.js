import { aloneWords, languageClips, LANGUAGE_LINES } from '../content/screen-audio.js';
import { button, el, show } from '../voice/ui.js';
import { hearButton } from './speak.js';
import { t } from './wording.js';

// All three languages at once, since she has not chosen yet. Calls done('en' | 'hi' | 'mr').
// Our recordings read it. If one can't be loaded, the phone reads all three lines. Many phones have no
// Marathi voice, so a Hindi voice may say that line: its words are the same in Hindi.
export function chooseLanguage(done) {
  show('en', '', [
    el('div', '🌐', { className: 'icon' }),
    el('h1', 'Language · भाषा'),
    hearButton('en', LANGUAGE_LINES.map(([lang, line]) => lang === 'mr' ? [lang, line, 'hi'] : [lang, line]), languageClips()),
    button('English', '', () => done('en')),
    button('हिन्दी', '', () => done('hi')),
    button('मराठी', '', () => done('mr'))
  ]);
}

// "Are you alone?" Sound only if she taps, and it reads only the question, its answers and which button is which. Calls done(true or false): only Yes is true. The caller keeps the
// answer in memory only; it never goes in the case file.
export function start(lang, done) {
  show(lang, '', [
    el('p', t('privacy_note', lang), { className: 'small' }),
    el('div', '🔒', { className: 'icon' }),
    el('h1', t('alone_q', lang)),
    hearButton(lang, aloneWords(lang), ['alone']),
    button('🧍‍♀️ ' + t('alone_yes', lang), '', () => done(true)),
    button('👥 ' + t('alone_no', lang), 'plain', () => done(false)),
    button(t('skip', lang), 'link', () => done(false))
  ]);
}
