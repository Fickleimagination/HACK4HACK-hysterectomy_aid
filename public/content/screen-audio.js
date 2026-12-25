// Recordings for the paper, safety and microphone screens: content/audio/<language>/screens/<id>.mp3.
// Same voice as the danger questions.
import { W } from '../safety/wording.js';
import { AUDIO, LABELS, TEXT } from './listen.js';

// Whole sentences, with the exact words recorded. If the words in safety/wording.js or TEXT in listen.js differ, the
// recording is not used, so she never hears something other than what is on the screen.
const SENTENCES = {
  en: {
    pressure_title: 'Is anyone forcing you?',
    pressure_body: 'This is your decision. You can ask for time.',
    photo_title: 'Take a photo of your paper',
    photo_tip: 'Hold the phone close. Fit the whole paper in the photo.',
    can_read_q: 'Is the paper the right way up, and not blurry?',
    try_again: 'That did not work. Please try again.',
    another_page_q: 'Do you have another page?',
    new_photo_q: 'Some things were not clear. Take a new photo?',
    health_worker: 'Please ask a health worker (ASHA or ANM) to read your paper with you.',
    is_right: 'Is this right?',
    voice_ask: 'Press the button and say: your age, why the doctor advised the operation, what problems you have, and what treatment you had.',
    voice_privacy: 'This app is still being tested. Do not say a real patient’s name or details. Your voice goes to outside AI companies.',
    not_clear: 'That was not clear. Can you say it again?',
    no_mic: 'The microphone is not working. Please allow the microphone on your phone.'
  },
  hi: {
    pressure_title: 'क्या कोई आप पर ज़बरदस्ती कर रहा है?',
    pressure_body: 'यह फ़ैसला आपका है। आप समय माँग सकती हैं।',
    photo_title: 'अपने कागज़ की फ़ोटो लीजिए',
    photo_tip: 'फ़ोन पास लाइए। पूरा कागज़ फ़ोटो में आना चाहिए।',
    can_read_q: 'क्या कागज़ सीधा है, और धुँधला नहीं है?',
    try_again: 'अभी नहीं हो पाया। फिर से कोशिश कीजिए।',
    another_page_q: 'क्या आपके पास एक और पन्ना है?',
    new_photo_q: 'कुछ बातें साफ़ नहीं पढ़ी गईं। नई फ़ोटो लें?',
    health_worker: 'कृपया आशा दीदी या नर्स से अपना कागज़ पढ़वाइए।',
    is_right: 'क्या यह सही है?',
    voice_ask: 'बटन दबाकर बोलिए: आपकी उम्र, डॉक्टर ने ऑपरेशन की क्या वजह बताई, क्या तकलीफ़ है, और क्या इलाज हुआ।',
    voice_privacy: 'यह अभी जाँच के लिए बना ऐप है। असली मरीज़ की बात या नाम न बोलें। आवाज़ बाहर की AI कंपनियों को जाती है।',
    not_clear: 'साफ़ समझ नहीं आया। क्या आप फिर से बोलेंगी?',
    no_mic: 'माइक नहीं चल रहा। फ़ोन में माइक की अनुमति दीजिए।'
  },
  mr: {
    pressure_title: 'कोणी तुमच्यावर जबरदस्ती करत आहे का?',
    pressure_body: 'हा निर्णय तुमचा आहे. तुम्ही वेळ मागू शकता.',
    photo_title: 'तुमच्या कागदाचा फोटो घ्या',
    photo_tip: 'फोन जवळ आणा. पूर्ण कागद फोटोत आला पाहिजे.',
    can_read_q: 'कागद सरळ आहे का, आणि अस्पष्ट नाही ना?',
    try_again: 'आत्ता झालं नाही. पुन्हा प्रयत्न करा.',
    another_page_q: 'तुमच्याकडे आणखी एक पान आहे का?',
    new_photo_q: 'काही गोष्टी नीट वाचता आल्या नाहीत. नवीन फोटो घ्याल का?',
    health_worker: 'कृपया आशाताई किंवा नर्सकडून तुमचा कागद वाचून घ्या.',
    is_right: 'हे बरोबर आहे का?',
    voice_ask: 'बटण दाबून बोला: तुमचं वय, डॉक्टरांनी ऑपरेशनचं काय कारण सांगितलं, काय त्रास आहे, आणि काय उपचार झाले.',
    voice_privacy: 'हे ॲप सध्या चाचणीसाठी आहे. खऱ्या रुग्णाची माहिती किंवा नाव बोलू नका. आवाज बाहेरच्या AI कंपन्यांकडे जातो.',
    not_clear: 'नीट समजलं नाही. पुन्हा बोलाल का?',
    no_mic: 'माइक चालत नाही. फोनमध्ये माइकची परवानगी द्या.'
  }
};

// Short pieces that read a value back. Change the words in wording.js or LABELS in listen.js, and
// these must be recorded again, or the language taken out of PIECES.
const VALUES = new Set([
  'age', 'reason', 'symptoms', 'treatments_tried', 'size_cm', 'size_weeks', 'hb',
  'none', 'r_failed', 'r_helped', 'r_unknown', 'u_years', 'u_weeks', 'u_cm', 'u_hb', 'point',
  ...Object.keys(LABELS).map(code => 'v_' + code)
]);
for (let n = 0; n <= 100; n++) VALUES.add('n' + n);
const PIECES = { en: VALUES };

// The first two screens. The language page plays all three clips, one after the other.
const LANGUAGE = { en: 'Language. English.', hi: 'भाषा। हिन्दी।', mr: 'भाषा. मराठी.' };
const ALONE = {
  en: 'Are you alone right now? Yes, I am alone. Press the yellow button for yes. No, someone is with me. The green button for no. Or press Skip if you don’t want to answer.',
  hi: 'क्या आप अभी अकेली हैं? हाँ, मैं अकेली हूँ. हाँ के लिए पीला बटन दबाइए। नहीं, कोई मेरे साथ है. नहीं के लिए हरा बटन दबाइए। या अगर जवाब नहीं देना चाहतीं, तो छोड़ें दबाइए।',
  mr: 'तुम्ही आत्ता एकट्या आहात का? होय, मी एकटी आहे. होय असेल तर पिवळं बटण दाबा. नाही, कोणी माझ्यासोबत आहे. नाही असेल तर हिरवं बटण दाबा. किंवा उत्तर द्यायचं नसेल, तर वगळा दाबा.'
};
export const LANGUAGE_LINES = Object.entries(LANGUAGE);

// Everything read on "Are you alone?": the question, each answer with the colour of its button, then Skip.
export const aloneWords = lang => `${W.alone_q[lang]} ${W.alone_yes[lang]}. ${W.alone_yes_button[lang]} ${W.alone_no[lang]}. ${W.alone_no_button[lang]} ${W.alone_skip[lang]}`;

// The helplines after "Is anyone forcing you?". The words are in safety/pressure.js.
const HELP = ['en', 'hi', 'mr'];

// A language or a clip that is not here uses the phone's own voice.
function isRecorded(id, lang) {
  if (PIECES[lang] && PIECES[lang].has(id)) return true;
  const sentences = SENTENCES[lang] || {};
  const same = name => sentences[name] !== undefined && sentences[name] === (W[name] || TEXT[name])[lang];
  if (id === 'alone') return ALONE[lang] === aloneWords(lang);
  if (id === 'help') return HELP.includes(lang);
  if (id === 'buttons') return AUDIO[lang].includes(id); // the button guide the danger questions use
  if (id !== 'pressure' && !W[id] && !TEXT[id]) return false;
  return id === 'pressure' ? same('pressure_title') && same('pressure_body') : same(id);
}

export const screenAudioPath = (id, lang) => '/content/audio/' + lang + (id === 'buttons' ? '/' : '/screens/') + id + '.mp3';

export const languageClips = () => Object.keys(LANGUAGE).map(lang => screenAudioPath('language', lang));

// All or nothing: the files for these ids in order, or null if even one has no recording.
// Ids that are already files, from advice-audio.js, stay as they are.
export function screenClips(ids, lang) {
  if (ids && ids.length && ids.every(id => id.startsWith('/content/'))) return ids;
  return ids && ids.length && ids.every(id => isRecorded(id, lang)) ? ids.map(id => screenAudioPath(id, lang)) : null;
}

const UNIT = { age: 'u_years', size_weeks: 'u_weeks', size_cm: 'u_cm', hb: 'u_hb' };

// The ids that read back one value from her paper: its name, the value, "Is this right?".
// Null if any part of the value can't be said exactly, so a part is never left out.
export function readBackIds(name, value) {
  const said = valueIds(name, value);
  return said && [name, ...said, 'is_right'];
}

function valueIds(name, value) {
  if (UNIT[name]) {
    const parts = /^(\d{1,3})(?:\.(\d))?$/.exec(String(value));
    return parts && ['n' + parts[1], ...(parts[2] ? ['point', 'n' + parts[2]] : []), UNIT[name]];
  }
  const label = code => 'v_' + String(code).toLowerCase().replace(/ /g, '_');
  if (name === 'reason') return [label(value)];
  if (!Array.isArray(value)) return null;
  if (!value.length) return ['none'];
  if (name === 'symptoms') return value.map(label);
  if (name === 'treatments_tried') return value.flatMap(item => [label(item.name), 'r_' + item.result]);
  return null;
}
