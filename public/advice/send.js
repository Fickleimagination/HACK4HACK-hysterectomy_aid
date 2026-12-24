import { button, el, show } from '../voice/ui.js';
import { adviceClips } from '../content/advice-audio.js';
import { hearButton } from '../safety/speak.js';
import { QUESTIONS, WORDS } from './sentences.js';

// "Send these questions": opens her own SMS app or WhatsApp with the three questions filled in.
// This app sends and saves nothing. She picks who gets it and presses send herself.
// Only the questions go in: never the reason, her age, a diagnosis or an ICMR rule.
// DRAFT: no speaker has checked the Hindi and Marathi.
const w = (en, hi, mr) => ({ en, hi, mr });
export const SEND = {
  open: w('Send these questions', 'ये सवाल भेजें', 'हे प्रश्न पाठवा'),
  title: w('Others may see this message', 'यह मैसेज दूसरे लोग देख सकते हैं', 'हा मेसेज इतर लोक पाहू शकतात'),
  body: w(
    'It stays on your phone and on the other person’s phone. Your family may see it. You choose who gets it, and you press send.',
    'यह आपके फ़ोन में और सामने वाले के फ़ोन में रहेगा। घर के लोग इसे देख सकते हैं। किसे भेजना है, यह आप चुनेंगी, और भेजने का बटन आप ही दबाएँगी।',
    'हा तुमच्या फोनमध्ये आणि समोरच्या व्यक्तीच्या फोनमध्ये राहील. घरचे लोक तो पाहू शकतात. कोणाला पाठवायचा, हे तुम्ही ठरवाल, आणि पाठवण्याचं बटण तुम्हीच दाबाल.'),
  sms: w('Send by SMS', 'SMS से भेजें', 'SMS ने पाठवा'),
  whatsapp: w('Send by WhatsApp', 'WhatsApp से भेजें', 'WhatsApp वर पाठवा'),
  cost: w('An SMS may cost money.', 'SMS के पैसे लग सकते हैं।', 'SMS साठी पैसे लागू शकतात.')
};

export function messageText(questionIds, lang) {
  return [WORDS.doctor_title[lang] + ':', ...questionIds.map((id, i) => (i + 1) + '. ' + QUESTIONS[id][lang])].join('\n');
}

// No phone number in either link. iPhones need the extra "&".
export function smsLink(words, isIphone) {
  return 'sms:?' + (isIphone ? '&' : '') + 'body=' + encodeURIComponent(words);
}

// Not https://wa.me: without WhatsApp that opens a web page, which leaves her questions in the browser history.
export function whatsappLink(words) {
  return 'whatsapp://send?text=' + encodeURIComponent(words);
}

// Shows the warning first, with the exact message, then the two buttons.
export function showSend(questionIds, lang, back) {
  const words = messageText(questionIds, lang);
  const isIphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
  show(lang, '', [
    el('div', '🔒', { className: 'icon' }),
    el('h1', SEND.title[lang]),
    el('p', SEND.body[lang]),
    hearButton(lang, SEND.title[lang] + '. ' + SEND.body[lang],
      adviceClips(['send_title', 'send_body'], lang, { send_title: SEND.title[lang], send_body: SEND.body[lang] })),
    el('p', words, { style: 'white-space:pre-line;text-align:left;background:#e3f0ee;border-radius:12px;padding:12px;font-size:16px' }),
    el('a', SEND.sms[lang], { className: 'call', href: smsLink(words, isIphone), style: 'background:#0d5257;color:#fff' }),
    el('a', SEND.whatsapp[lang], { className: 'call', href: whatsappLink(words) }),
    el('p', SEND.cost[lang], { className: 'small' }),
    button('← ' + WORDS.back[lang], 'plain', back)
  ]);
}
