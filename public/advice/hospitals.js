import { button, el, show } from '../voice/ui.js';
import { adviceClips } from '../content/advice-audio.js';
import { hearButton } from '../safety/speak.js';
import { HOSPITALS, LIST_URL, nearest, NO_KM, TALUKAS } from './hospital-list.js';
import { STEPS, WORDS } from './sentences.js';

// "Government hospitals near me": she taps her taluka and sees three to call for a second opinion.
// Works offline. Her taluka and the hospital she rules out are never saved, sent or put in the case file.
// DRAFT: no speaker has checked the Hindi and Marathi.
const w = (en, hi, mr) => ({ en, hi, mr });
export const NEAR = {
  open: w('Government hospitals near me', 'मेरे पास के सरकारी अस्पताल', 'माझ्या जवळचे सरकारी दवाखाने'),
  pick: w('Which taluka are you in now?', 'आप अभी किस तालुका में हैं?', 'तुम्ही आत्ता कोणत्या तालुक्यात आहात?'),
  only: w('This list is only for Beed district.', 'यह सूची सिर्फ़ बीड ज़िले की है।', 'ही यादी फक्त बीड जिल्ह्याची आहे.'),
  other: w('I am somewhere else', 'मैं कहीं और हूँ', 'मी दुसरीकडे आहे'),
  ask_asha: w(
    'Ask an ASHA worker where the nearest government hospital is.',
    'आशा कार्यकर्ता से पूछिए कि सबसे नज़दीकी सरकारी अस्पताल कहाँ है।',
    'सर्वात जवळचा सरकारी दवाखाना कुठे आहे, ते आशा ताईंना विचारा.'),
  call_first: w(
    'Call before you go. Ask which day a gynaecologist is there.',
    'जाने से पहले फ़ोन कीजिए। पूछिए कि स्त्री रोग विशेषज्ञ किस दिन मिलेंगे।',
    'जाण्याआधी फोन करा. स्त्रीरोगतज्ज्ञ कोणत्या दिवशी असतात, ते विचारा.'),
  far: w('{town} to this hospital: about {km} km by road', '{town} से इस अस्पताल तक: सड़क से लगभग {km} किलोमीटर', '{town} ते हा दवाखाना: रस्त्याने सुमारे {km} किलोमीटर'),
  here: w('In {town} town', '{town} शहर में', '{town} शहरात'),
  // Tapping it takes this hospital off the list and shows the next one.
  advised: w('Told to have the operation here? Show another', 'यहीं ऑपरेशन के लिए कहा गया था? दूसरा दिखाइए', 'इथेच ऑपरेशन सांगितलं होतं? दुसरा दाखवा'),
  call_list: w('The call will show in your phone’s call list.', 'यह कॉल आपके फ़ोन की कॉल लिस्ट में दिखेगी।', 'हा कॉल तुमच्या फोनच्या कॉल लिस्टमध्ये दिसेल.'),
  source: w('Source: Beed district government, 24 December 2026', 'स्रोत: बीड ज़िला प्रशासन, 24 दिसंबर 2026', 'स्रोत: बीड जिल्हा प्रशासन, 24 डिसेंबर 2026')
};

// Recordings of lines (n_), taluka names (t_) and hospital names (h_), or null if one is missing.
// The distances have no recording, so they are only on the screen.
function clips(ids, lang) {
  const words = {};
  ids.forEach(id => {
    const name = id.slice(2);
    if (id.startsWith('n_')) words[id] = NEAR[name][lang];
    if (id.startsWith('t_')) words[id] = TALUKAS[name][lang];
    if (id.startsWith('h_')) words[id] = HOSPITALS[name].name[lang];
  });
  return adviceClips(ids, lang, words);
}

export function showHospitals(lang, back) {
  show(lang, '', [
    el('div', '🏥', { className: 'icon' }),
    el('h1', NEAR.pick[lang]),
    el('p', NEAR.only[lang]),
    hearButton(lang, [NEAR.pick[lang], NEAR.only[lang], ...Object.values(TALUKAS).map(name => name[lang])].join('. '),
      clips(['n_pick', 'n_only', ...Object.keys(TALUKAS).map(id => 't_' + id)], lang)),
    ...Object.keys(TALUKAS).map(id => {
      const one = button(TALUKAS[id][lang], 'plain', () => showList(id, lang, [], back));
      one.style.gridColumn = 'auto';
      return one;
    }),
    button(NEAR.other[lang], 'plain', () => elsewhere(lang, back)),
    button('← ' + WORDS.back[lang], 'link', back)
  ]);
}

function elsewhere(lang, back) {
  show(lang, '', [
    el('div', '🧑‍⚕️', { className: 'icon' }),
    el('h1', NEAR.ask_asha[lang]),
    el('p', NEAR.only[lang]),
    hearButton(lang, NEAR.ask_asha[lang] + ' ' + NEAR.only[lang], clips(['n_ask_asha', 'n_only'], lang)),
    button('← ' + WORDS.back[lang], 'plain', () => showHospitals(lang, back))
  ]);
}

function howFar({ km }, taluka, lang) {
  const town = TALUKAS[taluka][lang];
  if (km === 0) return NEAR.here[lang].replace('{town}', town);
  if (NO_KM.includes(taluka)) return '';
  return NEAR.far[lang].replace('{town}', town).replace('{km}', km < 10 ? km : Math.round(km / 5) * 5);
}

function showList(taluka, lang, ruledOut, back) {
  const found = nearest(taluka, ruledOut);
  const cards = found.map(one => {
    const { name, phone } = HOSPITALS[one.id];
    const far = howFar(one, taluka, lang);
    const card = el('div', '', { style: 'border:2px solid #d3e2e0;border-radius:16px;padding:12px' });
    card.append(
      el('div', name[lang], { style: 'font-weight:bold;font-size:20px' }),
      ...(far ? [el('div', far, { className: 'small', style: 'margin:4px 0' })] : []),
      el('a', '📞 ' + phone, { className: 'call', href: 'tel:' + phone.replace('-', ''), style: 'margin-top:8px' }),
      button(NEAR.advised[lang], 'link', () => showList(taluka, lang, ruledOut.concat(one.id), back))
    );
    return card;
  });
  // The phone numbers are not read out.
  const words = [NEAR.call_first[lang], ...found.map(one => [HOSPITALS[one.id].name[lang], howFar(one, taluka, lang)].filter(Boolean).join(', ')),
    STEPS.p_questions[lang], NEAR.call_list[lang]];
  show(lang, '', [
    el('div', '🏥', { className: 'icon' }),
    el('h1', NEAR.call_first[lang]),
    hearButton(lang, words.join('. ').replace(/([.।])\. /g, '$1 '),
      clips(['n_call_first', ...found.map(one => 'h_' + one.id), 'p_questions', 'n_call_list'], lang)),
    ...cards,
    el('p', STEPS.p_questions[lang]),
    el('p', NEAR.call_list[lang], { className: 'small' }),
    el('a', NEAR.source[lang], { href: LIST_URL, target: '_blank', rel: 'noopener noreferrer', className: 'small' }),
    button('← ' + WORDS.back[lang], 'plain', () => showHospitals(lang, back))
  ]);
}
