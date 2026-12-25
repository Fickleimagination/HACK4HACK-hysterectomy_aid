// DRAFT wording for Read's screens, in English, Hindi and Marathi. No speaker has checked it and
// nobody has compared it with the medical sources by eye. Edit the words here only; screens use the IDs.
const w = (en, hi, mr) => ({ en, hi, mr });

export const W = {
  start_again: w('Start again', 'फिर से शुरू करें', 'पुन्हा सुरू करा'),
  exit: w('Exit', 'बाहर निकलें', 'बाहेर पडा'),
  choose_language: w('Choose your language', 'अपनी भाषा चुनिए', 'तुमची भाषा निवडा'),

  privacy_note: w(
    'Test app. Use made-up details only. Nothing is saved. “Exit” clears everything.',
    'यह जाँच के लिए ऐप है। सिर्फ़ बनावटी जानकारी दीजिए। कुछ भी सेव नहीं होता। “बाहर निकलें” दबाने पर सब मिट जाता है।',
    'हे चाचणीसाठी ॲप आहे. फक्त बनावट माहिती द्या. काहीही साठवलं जात नाही. “बाहेर पडा” दाबल्यावर सर्व पुसलं जातं.'),
  alone_q: w('Are you alone right now?', 'क्या आप अभी अकेली हैं?', 'तुम्ही आत्ता एकट्या आहात का?'),
  alone_yes: w('Yes, I am alone', 'हाँ, मैं अकेली हूँ', 'होय, मी एकटी आहे'),
  skip: w('Skip', 'छोड़ें', 'वगळा'),
  alone_no: w('No, someone is with me', 'नहीं, कोई मेरे साथ है', 'नाही, कोणी माझ्यासोबत आहे'),

  // Spoken only: on "Are you alone?" each right after its answer, and on the pressure screen right after its question. Same words as the recorded button guide (content/audio/<language>/buttons.mp3).
  alone_yes_button: w('Press the yellow button for yes.', 'हाँ के लिए पीला बटन दबाइए।', 'होय असेल तर पिवळं बटण दाबा.'),
  alone_no_button: w('The green button for no.', 'नहीं के लिए हरा बटन दबाइए।', 'नाही असेल तर हिरवं बटण दाबा.'),
  not_sure_button: w('The question mark if you are not sure.', 'पता न हो, तो सवाल के निशान वाला बटन दबाइए।', 'माहीत नसेल तर प्रश्नचिन्ह असलेलं बटण दाबा.'),
  // Spoken only, last on "Are you alone?".
  alone_skip: w('Or press Skip if you don’t want to answer.', 'या अगर जवाब नहीं देना चाहतीं, तो छोड़ें दबाइए।', 'किंवा उत्तर द्यायचं नसेल, तर वगळा दाबा.'),

  pressure_title: w('Is anyone forcing you?', 'क्या कोई आप पर ज़बरदस्ती कर रहा है?', 'कोणी तुमच्यावर जबरदस्ती करत आहे का?'),
  pressure_body: w('This is your decision. You can ask for time.', 'यह फ़ैसला आपका है। आप समय माँग सकती हैं।', 'हा निर्णय तुमचा आहे. तुम्ही वेळ मागू शकता.'),
  call_181: w('181 Women helpline', '181 महिला हेल्पलाइन', '181 महिला हेल्पलाइन'),
  call_112: w('112 Emergency', '112 आपातकाल', '112 आणीबाणी'),
  call_15100: w('15100 Free legal help', '15100 मुफ़्त कानूनी मदद', '15100 मोफत कायदेशीर मदत'),
  call_list_note: w('Calls stay in your phone’s call list.', 'कॉल आपके फ़ोन की कॉल सूची में रहते हैं।', 'कॉल तुमच्या फोनच्या कॉल यादीत राहतात.'),
  pressure_saved: w('Nothing here is saved or sent.', 'यहाँ का कुछ भी सेव या भेजा नहीं जाता।', 'इथलं काहीही साठवलं किंवा पाठवलं जात नाही.'),
  tap_to_hear: w('Tap to hear', 'सुनने के लिए दबाइए', 'ऐकण्यासाठी दाबा'),
  go_on: w('Continue', 'आगे बढ़ें', 'पुढे जा'),

  sample_label: w('SAMPLE', 'नमूना (SAMPLE)', 'नमुना (SAMPLE)'),
  photo_title: w('Take a photo of your paper', 'अपने कागज़ की फ़ोटो लीजिए', 'तुमच्या कागदाचा फोटो घ्या'),
  photo_note: w(
    'Your photo is not read, sent or saved. Any photo shows the same made-up result.',
    'आपकी फ़ोटो पढ़ी, भेजी या सेव नहीं होती। किसी भी फ़ोटो पर वही बनावटी नतीजा दिखेगा।',
    'तुमचा फोटो वाचला, पाठवला किंवा साठवला जात नाही. कोणत्याही फोटोवर तोच बनावट निकाल दिसेल.'),
  photo_privacy: w(
    'Your photo is sent to Google to be read. Use made-up papers only. This app does not save it. If you tap to hear a detail, its words may go to Sarvam.',
    'आपकी फ़ोटो पढ़ने के लिए Google को भेजी जाती है। सिर्फ़ बनावटी कागज़ इस्तेमाल कीजिए। यह ऐप इसे सेव नहीं करता। कोई जानकारी सुनने के लिए दबाने पर, उसके शब्द Sarvam को भेजे जा सकते हैं।',
    'तुमचा फोटो वाचण्यासाठी Google ला पाठवला जातो. फक्त बनावट कागद वापरा. हे ॲप तो साठवत नाही. एखादी माहिती ऐकण्यासाठी दाबल्यावर, तिचे शब्द Sarvam ला पाठवले जाऊ शकतात.'),
  photo_tip: w('Hold the phone close. Fit the whole paper in the photo.', 'फ़ोन पास लाइए। पूरा कागज़ फ़ोटो में आना चाहिए।', 'फोन जवळ आणा. पूर्ण कागद फोटोत आला पाहिजे.'),
  can_read_q: w('Is the paper the right way up, and not blurry?', 'क्या कागज़ सीधा है, और धुँधला नहीं है?', 'कागद सरळ आहे का, आणि अस्पष्ट नाही ना?'),
  turn: w('Turn', 'घुमाएँ', 'फिरवा'),
  use_photo: w('Use this photo', 'यह फ़ोटो इस्तेमाल करें', 'हा फोटो वापरा'),
  another_page_q: w('Do you have another page?', 'क्या आपके पास एक और पन्ना है?', 'तुमच्याकडे आणखी एक पान आहे का?'),
  paper_wait: w('Please wait. Reading your paper…', 'रुकिए। आपका कागज़ पढ़ रहे हैं…', 'थांबा. तुमचा कागद वाचत आहोत…'),
  try_again: w('That did not work. Please try again.', 'अभी नहीं हो पाया। फिर से कोशिश कीजिए।', 'आत्ता झालं नाही. पुन्हा प्रयत्न करा.'),
  take_photo: w('Take a photo', 'फ़ोटो लें', 'फोटो घ्या'),
  no_paper: w('I have no paper', 'मेरे पास कागज़ नहीं है', 'माझ्याकडे कागद नाही'),
  result_note: w('Made-up result, not from your photo.', 'बनावटी नतीजा, आपकी फ़ोटो से नहीं।', 'बनावट निकाल, तुमच्या फोटोतून नाही.'),

  is_right: w('Is this right?', 'क्या यह सही है?', 'हे बरोबर आहे का?'),
  yes: w('Yes', 'हाँ', 'होय'),
  no: w('No', 'नहीं', 'नाही'),
  age: w('Age', 'उम्र', 'वय'),
  reason: w('Reason for the operation', 'ऑपरेशन की वजह', 'ऑपरेशनचं कारण'),
  symptoms: w('Problems', 'तकलीफ़', 'त्रास'),
  treatments_tried: w('Treatment so far', 'अब तक का इलाज', 'आतापर्यंतचे उपचार'),
  size_cm: w('Size written on the paper', 'कागज़ पर लिखा आकार', 'कागदावर लिहिलेला आकार'),
  size_weeks: w('Size written on the paper, in weeks', 'कागज़ पर लिखा आकार, हफ़्तों में', 'कागदावर लिहिलेला आकार, आठवड्यांत'),
  hb: w('Blood (Hb)', 'खून (Hb)', 'रक्त (Hb)'),
  years: w('years', 'साल', 'वर्षे'),
  weeks: w('weeks', 'हफ़्ते', 'आठवडे'),
  none: w('none', 'कुछ नहीं', 'काहीही नाही'),
  failed: w('did not help', 'फ़ायदा नहीं हुआ', 'फायदा झाला नाही'),
  helped: w('helped', 'फ़ायदा हुआ', 'फायदा झाला'),
  unknown: w('result not known', 'नतीजा पता नहीं', 'निकाल माहीत नाही'),

  new_photo_q: w('Some things were not clear. Take a new photo?', 'कुछ बातें साफ़ नहीं पढ़ी गईं। नई फ़ोटो लें?', 'काही गोष्टी नीट वाचता आल्या नाहीत. नवीन फोटो घ्याल का?'),
  new_photo: w('Take a new photo', 'नई फ़ोटो लें', 'नवीन फोटो घ्या'),
  health_worker: w('Please ask a health worker (ASHA or ANM) to read your paper with you.', 'कृपया आशा दीदी या नर्स से अपना कागज़ पढ़वाइए।', 'कृपया आशाताई किंवा नर्सकडून तुमचा कागद वाचून घ्या.'),

  advice_title: w('Sample advice', 'नमूना सलाह', 'नमुना सल्ला'),
  advice_note: w(
    'Real sentences come from the Guide part. These are only the ID names.',
    'असली वाक्य Guide वाले हिस्से से आएँगे। ये सिर्फ़ ID के नाम हैं।',
    'खरी वाक्यं Guide भागातून येतील. ही फक्त ID ची नावं आहेत.'),
  sentences: w('Sentences', 'वाक्य', 'वाक्यं'),
  questions: w('Questions', 'सवाल', 'प्रश्न'),
  ask_doctor: w('Ask a doctor these questions.', 'डॉक्टर से ये सवाल पूछिए।', 'डॉक्टरांना हे प्रश्न विचारा.'),
  open_again: w(
    'You can open this again any time you are alone.',
    'जब भी आप अकेली हों, इसे फिर से खोल सकती हैं।',
    'तुम्ही एकट्या असाल तेव्हा हे पुन्हा उघडू शकता.')
};

export const t = (id, lang) => W[id][lang] || W[id].en;
