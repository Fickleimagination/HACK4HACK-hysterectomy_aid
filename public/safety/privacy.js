import { button, el, show } from '../voice/ui.js';
import { t } from './wording.js';

// All three languages at once, since she has not chosen yet. Calls done('en' | 'hi' | 'mr').
export function chooseLanguage(done) {
  show('en', '', [
    el('div', '🌐', { className: 'icon' }),
    el('h1', 'Language · भाषा · भाषा'),
    button('English', '', () => done('en')),
    button('हिन्दी', '', () => done('hi')),
    button('मराठी', '', () => done('mr'))
  ]);
}

// "Are you alone?" No sound. Calls done(true or false): only Yes is true. The caller keeps the
// answer in memory only; it never goes in the case file.
export function start(lang, done) {
  show(lang, '', [
    el('p', t('privacy_note', lang), { className: 'small' }),
    el('div', '🔒', { className: 'icon' }),
    el('h1', t('alone_q', lang)),
    button('🧍‍♀️ ' + t('alone_yes', lang), '', () => done(true)),
    button('👥 ' + t('alone_no', lang), 'plain', () => done(false)),
    button(t('skip', lang), 'link', () => done(false))
  ]);
}
