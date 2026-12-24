import { button, el, langOf, show } from '../voice/ui.js';
import { hearButton } from './speak.js';
import { t } from './wording.js';

// Fixed screen. No network, nothing saved, nothing sent, and the case file is not touched.
// No sound until she taps "Tap to hear".
export function start(caseFile, done) {
  const lang = langOf(caseFile);
  show(lang, '', [
    el('div', '🤝', { className: 'icon' }),
    el('h1', t('pressure_title', lang)),
    el('p', t('pressure_body', lang)),
    hearButton(lang, t('pressure_title', lang) + ' ' + t('pressure_body', lang), ['pressure']),
    el('a', '📞 ' + t('call_181', lang), { className: 'call', href: 'tel:181' }),
    el('a', '📞 ' + t('call_112', lang), { className: 'call', href: 'tel:112' }),
    el('a', '📞 ' + t('call_15100', lang), { className: 'call', href: 'tel:15100' }),
    el('p', t('call_list_note', lang), { className: 'small' }),
    el('p', t('pressure_saved', lang), { className: 'small' }),
    button(t('go_on', lang), '', () => done(caseFile))
  ]);
}
