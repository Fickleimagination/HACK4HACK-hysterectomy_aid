import { button, el, langOf, show } from '../voice/ui.js';
import { t } from './wording.js';

const VOICE_LANG = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' };

// Fixed screen. No network, nothing saved, nothing sent, and the case file is not touched.
// No sound until she taps "Tap to hear". The phone's own voice reads it, so nothing is downloaded.
export function start(caseFile, done) {
  const lang = langOf(caseFile);
  const canSpeak = 'speechSynthesis' in window;
  const stop = () => { if (canSpeak) speechSynthesis.cancel(); };
  const hear = () => {
    stop();
    const line = new SpeechSynthesisUtterance(t('pressure_title', lang) + ' ' + t('pressure_body', lang));
    line.lang = VOICE_LANG[lang];
    speechSynthesis.speak(line);
  };
  show(lang, '', [
    el('div', '🤝', { className: 'icon' }),
    el('h1', t('pressure_title', lang)),
    el('p', t('pressure_body', lang)),
    ...(canSpeak ? [button('🔊 ' + t('tap_to_hear', lang), 'plain', hear)] : []),
    el('a', '📞 ' + t('call_181', lang), { className: 'call', href: 'tel:181' }),
    el('a', '📞 ' + t('call_112', lang), { className: 'call', href: 'tel:112' }),
    el('a', '📞 ' + t('call_15100', lang), { className: 'call', href: 'tel:15100' }),
    el('p', t('call_list_note', lang), { className: 'small' }),
    el('p', t('pressure_saved', lang), { className: 'small' }),
    button(t('go_on', lang), '', () => { stop(); done(caseFile); })
  ]);
}
