import { button, el, langOf, show, text } from '../voice/ui.js';
import { hearButton } from './speak.js';
import { t } from './wording.js';

// Bhavyaa confirmed the Hindi and Marathi wording on 24 Dec 2026, the Marathi with a speaker.
// If any words change, make content/audio/<language>/screens/help.mp3 again.
const HELP = {
  title: { en: 'Who can help you?', hi: 'आपकी मदद कौन कर सकता है?', mr: 'तुम्हाला कोण मदत करू शकेल?' },
  lines: [
    { number: '181',
      who: { en: 'Women’s help', hi: 'महिला मदद', mr: 'महिला मदत' },
      when: { en: 'Someone is hurting or pressuring you', hi: 'कोई सता रहा है या दबाव डाल रहा है', mr: 'कोणी त्रास देत आहे किंवा दबाव टाकत आहे' } },
    { number: '112',
      who: { en: 'Police or ambulance', hi: 'पुलिस या एम्बुलेंस', mr: 'पोलीस किंवा रुग्णवाहिका' },
      when: { en: 'You are in danger now', hi: 'अभी खतरा है', mr: 'आत्ता धोका आहे' } },
    { number: '15100',
      who: { en: 'Free lawyer', hi: 'मुफ़्त वकील', mr: 'मोफत वकील' },
      when: { en: 'You want to know your rights', hi: 'अपने अधिकार जानने हैं', mr: 'तुमचे हक्क जाणून घ्यायचे आहेत' } }
  ],
  no_need: { en: 'I don’t need help now, continue', hi: 'अभी मदद नहीं चाहिए, आगे बढ़ें', mr: 'आत्ता मदत नको, पुढे जा' }
};

// Two fixed screens. No network, nothing saved, nothing sent, and the case file is not touched:
// her answer only decides which screen comes next. No sound until she taps "Tap to hear".
export function start(caseFile, done) {
  const lang = langOf(caseFile);
  const goOn = () => done(caseFile);
  show(lang, '', [
    el('div', '🤝', { className: 'icon' }),
    el('h1', t('pressure_title', lang)),
    el('p', t('pressure_body', lang)),
    // The question, then which button is which, then the rest. The recording has the same order.
    hearButton(lang, ['pressure_title', 'alone_yes_button', 'alone_no_button', 'not_sure_button', 'pressure_body'].map(id => t(id, lang)).join(' '), ['pressure']),
    button('✅ ' + t('yes', lang), '', () => help(lang, goOn)),
    button('❌ ' + t('no', lang), '', goOn),
    button('❓ ' + text('not_sure', lang), 'plain', () => help(lang, goOn))
  ]);
}

function help(lang, goOn) {
  const digits = number => number.split('').join(' '); // so "181" is read as it is dialled
  const spoken = [HELP.title[lang],
    ...HELP.lines.map(line => digits(line.number) + '. ' + line.who[lang] + '. ' + line.when[lang] + '.'),
    HELP.no_need[lang] + '.'].join(' ');
  show(lang, '', [
    el('div', '🤝', { className: 'icon' }),
    el('h1', HELP.title[lang]),
    hearButton(lang, spoken, ['help']),
    ...HELP.lines.map(line => {
      const link = el('a', '📞 ' + line.number + ' ' + line.who[lang], { className: 'call', href: 'tel:' + line.number });
      link.lastChild.append(el('small', line.when[lang], { style: 'display:block;font-size:15px;font-weight:400;line-height:1.3' }));
      return link;
    }),
    el('p', t('call_list_note', lang) + ' ' + t('pressure_saved', lang), { className: 'small' }),
    button(HELP.no_need[lang], '', goOn)
  ]);
}
