import { button, el, show } from '../voice/ui.js';
import { hearButton } from './speak.js';
import { t } from './wording.js';

// All three languages at once, since she has not chosen yet. Calls done('en' | 'hi' | 'mr').
// Many phones have no Marathi voice. A Hindi voice may say this one line, because its words are the same in Hindi.
export function chooseLanguage(done) {
  show('en', '', [
    el('div', '🌐', { className: 'icon' }),
    el('h1', 'Language · भाषा'),
    hearButton('en', [['en', 'Language. English.'], ['hi', 'भाषा। हिन्दी।'], ['mr', 'भाषा. मराठी.', 'hi']]),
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
    hearButton(lang, t('alone_q', lang) + ' ' + ['alone_yes', 'alone_no', 'skip'].map(id => t(id, lang)).join('. ') + '. ' + t('alone_buttons', lang)),
    button('🧍‍♀️ ' + t('alone_yes', lang), '', () => done(true)),
    button('👥 ' + t('alone_no', lang), 'plain', () => done(false)),
    button(t('skip', lang), 'link', () => done(false))
  ]);
}
