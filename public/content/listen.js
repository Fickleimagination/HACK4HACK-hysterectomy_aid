// DRAFT wording. No Hindi or Marathi speaker has checked it, and nobody has yet
// compared it with the medical sources by eye. Edit the words here only; the screens use the IDs.

// Asked in this order, most urgent first.
export const QUESTIONS = [
  { code: 'soaking_pads', icon: '🩸',
    hi: 'क्या दो घंटे से ज़्यादा समय से, हर घंटे एक पैड या कपड़ा खून से पूरा भीग रहा है?',
    mr: 'दोन तासांपेक्षा जास्त वेळ, दर तासाला एक पॅड किंवा कापड रक्ताने पूर्ण भिजत आहे का?' },
  { code: 'severe_pain', icon: '⚡',
    hi: 'क्या पेट के निचले हिस्से में बहुत तेज़ दर्द है, जो सहा नहीं जा रहा?',
    mr: 'ओटीपोटात खूप जोरात, सहन न होणारं दुखत आहे का?' },
  { code: 'cannot_pass_urine', icon: '🚫🚽',
    hi: 'क्या पेशाब लगने पर भी पेशाब नहीं हो पा रहा है?',
    mr: 'लघवी लागली तरी लघवी होत नाही, असं होत आहे का?' },
  { code: 'bleeding_after_menopause', icon: '📅🩸',
    hi: 'क्या माहवारी हमेशा के लिए बंद होने के बाद फिर से खून आया है?',
    mr: 'मासिक पाळी कायमची बंद झाल्यानंतर पुन्हा रक्त गेलं आहे का?' },
  { code: 'bleeding_after_sex', icon: '👫🩸',
    hi: 'क्या शारीरिक संबंध के बाद खून आता है?',
    mr: 'शारीरिक संबंधानंतर रक्त जातं का?' },
  { code: 'discharge', icon: '💧',
    hi: 'क्या सफेद पानी पहले से ज़्यादा आ रहा है, या उसमें बदबू है?',
    mr: 'अंगावरून पांढरं पाणी नेहमीपेक्षा जास्त जातं का, किंवा त्याला घाण वास येतो का?' },
  { code: 'possible_pregnancy', icon: '🤰',
    hi: 'क्या आप गर्भवती हो सकती हैं?',
    mr: 'तुम्ही गरोदर असण्याची शक्यता आहे का?' }
];

// Short names, for "why you are seeing this" and for reading her answers back.
export const LABELS = {
  soaking_pads: { hi: 'बहुत ज़्यादा खून बहना', mr: 'खूप जास्त रक्तस्राव', source: 'ICMR, Mayo Clinic' },
  hb_below_7: { hi: 'खून की कमी: Hb 7 से कम', mr: 'रक्त कमी: Hb 7 पेक्षा कमी', source: 'ICMR' },
  severe_pain: { hi: 'बहुत तेज़ दर्द', mr: 'खूप तीव्र वेदना', source: 'ICMR' },
  cannot_pass_urine: { hi: 'पेशाब न हो पाना', mr: 'लघवी न होणे', source: 'ICMR' },
  bleeding_after_menopause: { hi: 'माहवारी बंद होने के बाद खून', mr: 'पाळी बंद झाल्यानंतर रक्त', source: 'WHO' },
  bleeding_after_sex: { hi: 'शारीरिक संबंध के बाद खून', mr: 'शारीरिक संबंधानंतर रक्त', source: 'WHO' },
  // No source is recorded in the team plan for this one yet.
  possible_cancer: { hi: 'कैंसर की जाँच की बात', mr: 'कर्करोगाच्या तपासणीची बाब', source: '' },
  heavy_bleeding: { hi: 'ज़्यादा खून आना', mr: 'जास्त रक्त जाणे' },
  irregular_bleeding: { hi: 'बिना समय के खून आना', mr: 'अनियमित रक्त जाणे' },
  white_discharge: { hi: 'सफेद पानी', mr: 'पांढरं पाणी' },
  pain: { hi: 'दर्द', mr: 'दुखणे' },
  other: { hi: 'दूसरी तकलीफ़', mr: 'इतर त्रास' },
  tablets: { hi: 'गोलियाँ', mr: 'गोळ्या' }
};

export const TEXT = {
  yes: { hi: 'हाँ', mr: 'होय' },
  no: { hi: 'नहीं', mr: 'नाही' },
  not_sure: { hi: 'पता नहीं', mr: 'माहीत नाही' },
  back: { hi: 'पीछे', mr: 'मागे' },
  wrong_button: { hi: 'गलत बटन दब गया, पीछे जाएँ', mr: 'चुकीचं बटण दाबलं, मागे जा' },

  go_now_title: { hi: 'अभी अस्पताल जाइए', mr: 'आत्ता लगेच दवाखान्यात जा' },
  go_now_body: { hi: 'यह खतरे का निशान है। देर न करें। सबसे नज़दीकी अस्पताल जाइए।',
                 mr: 'हे धोक्याचं लक्षण आहे. उशीर करू नका. सर्वात जवळच्या दवाखान्यात जा.' },
  see_doctor_soon_title: { hi: 'जल्द से जल्द डॉक्टर को दिखाइए', mr: 'शक्य तितक्या लवकर डॉक्टरांना दाखवा' },
  see_doctor_soon_body: { hi: 'इसकी डॉक्टर से जाँच ज़रूरी है। देर न करें।',
                          mr: 'याची डॉक्टरांकडून तपासणी गरजेची आहे. उशीर करू नका.' },
  why: { hi: 'वजह', mr: 'कारण' },
  source: { hi: 'स्रोत', mr: 'स्रोत' },
  take_papers: { hi: 'अपने कागज़ साथ ले जाइए।', mr: 'तुमचे कागद सोबत घेऊन जा.' },
  call_112: { hi: '112 पर फ़ोन करें', mr: '112 वर फोन करा' },
  call_note: { hi: 'यह नंबर आपके फ़ोन की कॉल सूची में दिखेगा।', mr: 'हा नंबर तुमच्या फोनच्या कॉल यादीत दिसेल.' },

  voice_ask: { hi: 'बटन दबाकर बोलिए: आपकी उम्र, डॉक्टर ने ऑपरेशन की क्या वजह बताई, क्या तकलीफ़ है, और क्या इलाज हुआ।',
               mr: 'बटण दाबून बोला: तुमचं वय, डॉक्टरांनी ऑपरेशनचं काय कारण सांगितलं, काय त्रास आहे, आणि काय उपचार झाले.' },
  speak: { hi: 'बोलिए', mr: 'बोला' },
  stop: { hi: 'हो गया', mr: 'झालं' },
  listening: { hi: 'सुन रहे हैं…', mr: 'ऐकत आहोत…' },
  skip: { hi: 'बोलना नहीं है', mr: 'बोलायचं नाही' },
  is_right: { hi: 'क्या यह सही है?', mr: 'हे बरोबर आहे का?' },
  sample: { hi: 'नमूना जवाब। आपकी आवाज़ रिकॉर्ड नहीं हो रही।', mr: 'नमुना उत्तर. तुमचा आवाज रेकॉर्ड होत नाही.' },
  age: { hi: 'उम्र', mr: 'वय' },
  reason: { hi: 'ऑपरेशन की वजह', mr: 'ऑपरेशनचं कारण' },
  symptoms: { hi: 'तकलीफ़', mr: 'त्रास' },
  treatments_tried: { hi: 'अब तक का इलाज', mr: 'आतापर्यंतचे उपचार' },
  years: { hi: 'साल', mr: 'वर्षे' },
  none: { hi: 'कुछ नहीं', mr: 'काहीही नाही' }
};
