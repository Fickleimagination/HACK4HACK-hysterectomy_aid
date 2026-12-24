// DRAFT wording in English, Hindi and Marathi. Except where noted, no speaker has checked it, and nobody has yet
// compared it with the medical sources by eye. Edit the words here only; the screens use the IDs.

// Recorded sentences: content/audio/<language>/<id>.mp3, all in one voice (Sarvam bulbul:v3, "kavitha").
// Speakers checked the Hindi and Marathi wording of these sentences on 24 Dec 2026.
// If the words change, make the recording again. Each file has one second of quiet before every sentence.
// 'buttons' plays after each question: which button means yes, no and not sure. If the colours or
// signs of those buttons change, it must be recorded again.
const RECORDED = ['soaking_pads', 'severe_pain', 'cannot_pass_urine', 'bleeding_after_menopause',
  'bleeding_after_sex', 'discharge', 'possible_pregnancy', 'go_now', 'see_doctor_soon', 'buttons'];
export const AUDIO = { en: RECORDED, hi: RECORDED, mr: RECORDED };

export const LANGS = ['en', 'hi', 'mr'];

// Asked in this order, most urgent first.
export const QUESTIONS = [
  { code: 'soaking_pads', icon: '🩸',
    en: 'Has blood been soaking a full pad or cloth every hour, for more than two hours?',
    hi: 'क्या दो घंटे से ज़्यादा समय से, हर घंटे एक पैड या कपड़ा खून से पूरा भीग रहा है?',
    mr: 'दोन तासांपेक्षा जास्त वेळ, दर तासाला एक पॅड किंवा कापड रक्ताने पूर्ण भिजत आहे का?' },
  { code: 'severe_pain', icon: '⚡',
    en: 'Do you have very strong pain in your lower belly that you cannot bear?',
    hi: 'क्या पेट के निचले हिस्से में बहुत तेज़ दर्द है, जो सहा नहीं जा रहा?',
    mr: 'ओटीपोटात खूप जोरात, सहन न होणारं दुखत आहे का?' },
  { code: 'cannot_pass_urine', icon: '🚫🚽',
    en: 'Do you need to pass urine, but it will not come out?',
    hi: 'क्या आपको पेशाब लगता है, लेकिन पेशाब निकल नहीं रहा?',
    mr: 'लघवी लागली तरी लघवी होत नाही, असं होत आहे का?' },
  { code: 'bleeding_after_menopause', icon: '📅🩸',
    en: 'Have you bled again after your periods had stopped for good?',
    hi: 'क्या माहवारी हमेशा के लिए बंद होने के बाद फिर से खून आया है?',
    mr: 'मासिक पाळी कायमची बंद झाल्यानंतर पुन्हा रक्त गेलं आहे का?' },
  { code: 'bleeding_after_sex', icon: '👫🩸',
    en: 'Do you bleed after sex?',
    hi: 'क्या शारीरिक संबंध के बाद खून आता है?',
    mr: 'शारीरिक संबंधानंतर रक्त जातं का?' },
  { code: 'discharge', icon: '💧',
    en: 'Do you have more white discharge than usual, or does it smell bad?',
    hi: 'क्या माहवारी की जगह से सफेद पानी पहले से ज़्यादा आ रहा है, या उसमें बदबू है?',
    mr: 'मासिक पाळीच्या जागेतून पांढरं पाणी नेहमीपेक्षा जास्त जातं का, किंवा त्याला घाण वास येतो का?' },
  { code: 'possible_pregnancy', icon: '🤰',
    en: 'Could you be pregnant?',
    hi: 'क्या आप गर्भवती हो सकती हैं?',
    mr: 'तुम्ही गरोदर असण्याची शक्यता आहे का?' }
];

// Short names, for "why you are seeing this" and for reading her answers back.
export const LABELS = {
  soaking_pads: { en: 'very heavy bleeding', hi: 'बहुत ज़्यादा खून बहना', mr: 'खूप जास्त रक्तस्राव', source: 'ICMR, Mayo Clinic' },
  hb_below_7: { en: 'low blood: Hb below 7', hi: 'खून की कमी: Hb 7 से कम', mr: 'रक्त कमी: Hb 7 पेक्षा कमी', source: 'ICMR' },
  severe_pain: { en: 'very strong pain', hi: 'बहुत तेज़ दर्द', mr: 'खूप तीव्र वेदना', source: 'ICMR' },
  cannot_pass_urine: { en: 'cannot pass urine', hi: 'पेशाब न हो पाना', mr: 'लघवी न होणे', source: 'ICMR' },
  bleeding_after_menopause: { en: 'bleeding after periods stopped', hi: 'माहवारी बंद होने के बाद खून', mr: 'पाळी बंद झाल्यानंतर रक्त', source: 'WHO' },
  bleeding_after_sex: { en: 'bleeding after sex', hi: 'शारीरिक संबंध के बाद खून', mr: 'शारीरिक संबंधानंतर रक्त', source: 'WHO' },
  // No source is recorded in the team plan for this one yet.
  possible_cancer: { en: 'cancer or a cancer test was mentioned', hi: 'कैंसर की जाँच की बात', mr: 'कर्करोगाच्या तपासणीची बाब', source: '' },
  heavy_bleeding: { en: 'heavy bleeding', hi: 'ज़्यादा खून आना', mr: 'जास्त रक्त जाणे' },
  irregular_bleeding: { en: 'bleeding at odd times', hi: 'बिना समय के खून आना', mr: 'अनियमित रक्त जाणे' },
  white_discharge: { en: 'white discharge', hi: 'सफेद पानी', mr: 'पांढरं पाणी' },
  pain: { en: 'pain', hi: 'दर्द', mr: 'दुखणे' },
  other: { en: 'another problem', hi: 'दूसरी तकलीफ़', mr: 'इतर त्रास' },
  tablets: { en: 'tablets', hi: 'गोलियाँ', mr: 'गोळ्या' }
};

// api/voice_words.json holds a copy of LABELS and of the words around her answers (age to unknown). If you change
// one, change both: when they differ, her details are read by the phone's own voice.
export const TEXT = {
  hear: { en: 'Tap to hear', hi: 'सुनने के लिए दबाइए', mr: 'ऐकण्यासाठी दाबा' },
  yes: { en: 'Yes', hi: 'हाँ', mr: 'होय' },
  no: { en: 'No', hi: 'नहीं', mr: 'नाही' },
  not_sure: { en: 'Not sure', hi: 'पता नहीं', mr: 'माहीत नाही' },
  back: { en: 'Back', hi: 'पीछे', mr: 'मागे' },
  wrong_button: { en: 'I pressed the wrong button, go back', hi: 'गलत बटन दब गया, पीछे जाएँ', mr: 'चुकीचं बटण दाबलं, मागे जा' },

  go_now_title: { en: 'Go to a hospital now', hi: 'अभी अस्पताल जाइए', mr: 'आत्ता लगेच दवाखान्यात जा' },
  go_now_body: { en: 'This is a danger sign. Do not delay. Go to the nearest hospital.', hi: 'यह खतरे का निशान है। देर न करें। सबसे नज़दीकी अस्पताल जाइए।',
                 mr: 'हे धोक्याचं लक्षण आहे. उशीर करू नका. सर्वात जवळच्या दवाखान्यात जा.' },
  see_doctor_soon_title: { en: 'See a doctor as soon as you can', hi: 'जल्द से जल्द डॉक्टर को दिखाइए', mr: 'शक्य तितक्या लवकर डॉक्टरांना दाखवा' },
  see_doctor_soon_body: { en: 'A doctor needs to check this. Do not delay.', hi: 'इसकी डॉक्टर से जाँच ज़रूरी है। देर न करें।',
                          mr: 'याची डॉक्टरांकडून तपासणी गरजेची आहे. उशीर करू नका.' },
  why: { en: 'Why', hi: 'वजह', mr: 'कारण' },
  source: { en: 'Source', hi: 'स्रोत', mr: 'स्रोत' },
  take_papers: { en: 'Take your papers with you.', hi: 'अपने कागज़ साथ ले जाइए।', mr: 'तुमचे कागद सोबत घेऊन जा.' },
  call_112: { en: 'Call 112', hi: '112 पर फ़ोन करें', mr: '112 वर फोन करा' },
  call_note: { en: 'This number will show in your phone’s call list.', hi: 'यह नंबर आपके फ़ोन की कॉल सूची में दिखेगा।', mr: 'हा नंबर तुमच्या फोनच्या कॉल यादीत दिसेल.' },

  voice_ask: { en: 'Press the button and say: your age, why the doctor advised the operation, what problems you have, and what treatment you had.', hi: 'बटन दबाकर बोलिए: आपकी उम्र, डॉक्टर ने ऑपरेशन की क्या वजह बताई, क्या तकलीफ़ है, और क्या इलाज हुआ।',
               mr: 'बटण दाबून बोला: तुमचं वय, डॉक्टरांनी ऑपरेशनचं काय कारण सांगितलं, काय त्रास आहे, आणि काय उपचार झाले.' },
  speak: { en: 'Speak', hi: 'बोलिए', mr: 'बोला' },
  record_again: { en: 'Record again', hi: 'फिर से रिकॉर्ड करें', mr: 'पुन्हा रेकॉर्ड करा' },
  stop: { en: 'Done', hi: 'हो गया', mr: 'झालं' },
  listening: { en: 'Listening…', hi: 'सुन रहे हैं…', mr: 'ऐकत आहोत…' },
  voice_privacy: { en: 'This app is still being tested. Do not say a real patient’s name or details. Your voice goes to outside AI companies.', hi: 'यह अभी जाँच के लिए बना ऐप है। असली मरीज़ की बात या नाम न बोलें। आवाज़ बाहर की AI कंपनियों को जाती है।',
                   mr: 'हे अॅप सध्या चाचणीसाठी आहे. खऱ्या रुग्णाची माहिती किंवा नाव बोलू नका. आवाज बाहेरच्या AI कंपन्यांकडे जातो.' },
  wait: { en: 'Please wait…', hi: 'रुकिए, समझ रहे हैं…', mr: 'थांबा, समजून घेत आहोत…' },
  no_mic: { en: 'The microphone is not working. Please allow the microphone on your phone.', hi: 'माइक नहीं चल रहा। फ़ोन में माइक की अनुमति दीजिए।', mr: 'माइक चालत नाही. फोनमध्ये माइकची परवानगी द्या.' },
  try_again: { en: 'That did not work. Please try again.', hi: 'अभी नहीं हो पाया। फिर से कोशिश कीजिए।', mr: 'आत्ता झालं नाही. पुन्हा प्रयत्न करा.' },
  not_clear: { en: 'That was not clear. Can you say it again?', hi: 'साफ़ समझ नहीं आया। क्या आप फिर से बोलेंगी?', mr: 'नीट समजलं नाही. पुन्हा बोलाल का?' },
  go_on: { en: 'Continue', hi: 'आगे बढ़ें', mr: 'पुढे जा' },
  skip: { en: 'I do not want to speak', hi: 'बोलना नहीं है', mr: 'बोलायचं नाही' },
  is_right: { en: 'Is this right?', hi: 'क्या यह सही है?', mr: 'हे बरोबर आहे का?' },
  sample: { en: 'Sample answer. Your voice is not being recorded.', hi: 'नमूना जवाब। आपकी आवाज़ रिकॉर्ड नहीं हो रही।', mr: 'नमुना उत्तर. तुमचा आवाज रेकॉर्ड होत नाही.' },
  age: { en: 'Age', hi: 'उम्र', mr: 'वय' },
  reason: { en: 'Reason for the operation', hi: 'ऑपरेशन की वजह', mr: 'ऑपरेशनचं कारण' },
  symptoms: { en: 'Problems', hi: 'तकलीफ़', mr: 'त्रास' },
  treatments_tried: { en: 'Treatment so far', hi: 'अब तक का इलाज', mr: 'आतापर्यंतचे उपचार' },
  years: { en: 'years', hi: 'साल', mr: 'वर्षे' },
  none: { en: 'none', hi: 'कुछ नहीं', mr: 'काहीही नाही' },
  failed: { en: 'did not help', hi: 'फ़ायदा नहीं हुआ', mr: 'फायदा झाला नाही' },
  helped: { en: 'helped', hi: 'फ़ायदा हुआ', mr: 'फायदा झाला' },
  unknown: { en: 'result not known', hi: 'नतीजा पता नहीं', mr: 'निकाल माहीत नाही' }
};
